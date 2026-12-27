// Un tracé, c'est { d, fond, trait, large, bouts, tirets, voile } : un chemin SVG à remplir, à suivre, ou les deux. `bouts` : la forme des bouts du trait, 'round' ou 'square' (sinon, coupés net). Tout le relief du jeu est fait de listes de tracés.
// À l'écran, elles deviennent du SVG ; sur l'image du podium, de la peinture sur un canevas.
export const enSVG = (l) => l.map((t) => `<path d="${t.d}" fill="${t.fond || 'none'}"${t.trait ? ` stroke="${t.trait}" stroke-width="${t.large}" stroke-linejoin="round"${t.bouts ? ` stroke-linecap="${t.bouts}"` : ''}${t.tirets ? ` stroke-dasharray="${t.tirets}"` : ''}` : ''}${t.voile ? ` opacity="${t.voile}"` : ''}/>`).join('');
export function surCanevas(c, l) {
  c.save(); c.lineJoin = 'round';
  for (const t of l) { const p = new Path2D(t.d); c.globalAlpha = t.voile || 1; if (t.fond) { c.fillStyle = t.fond; c.fill(p); } if (t.trait) { c.strokeStyle = t.trait; c.lineWidth = t.large; c.setLineDash(t.tirets ? t.tirets.split(' ').map(Number) : []); c.stroke(p); } }
  c.restore();
}
// Un calque : un dessin refait à chaque image. Ses chemins servent d'une fois sur l'autre, et l'on ne touche qu'à ce qui a changé.
// `ordre` : les tracés arrivent rangés du fond vers nous, et ceux d'un même rang ne se recouvrent pas. Un chemin reste donc à son rang et garde sa couleur : le plus souvent, seule sa forme change.
export function calque(svg) {
  let rangs = []; let nes = 0; const regler = (c, nom, valeur) => { if (c[nom] !== valeur) { c[nom] = valeur; c.el.setAttribute(nom, valeur); } };
  const naitre = (r) => { const c = { el: document.createElementNS('http://www.w3.org/2000/svg', 'path') }; let suivant = null; for (let i = rangs.indexOf(r) + 1; i < rangs.length && !suivant; i++) suivant = rangs[i].chemins[0]?.el; svg.insertBefore(c.el, suivant || null); r.chemins.push(c); nes++; return c; };
  return (l) => {
    // Trop de chemins endormis : on repart de zéro.
    if (nes > 2 * l.length + 300) { svg.textContent = ''; rangs = []; nes = 0; }
    let k = 0;
    for (let i = 0; i < l.length;) {
      const ordre = l[i].ordre ?? i; let j = i + 1; while (j < l.length && l[j].ordre === ordre) j++;
      while (k < rangs.length && rangs[k].ordre < ordre) { for (const c of rangs[k].chemins) regler(c, 'd', ''); k++; } if (rangs[k]?.ordre !== ordre) rangs.splice(k, 0, { ordre, chemins: [] }); const r = rangs[k++];
      const libres = r.chemins.slice(); const prendre = (t, c) => { regler(c, 'd', t.d); regler(c, 'fill', t.fond || 'none'); regler(c, 'stroke', t.trait || 'none'); if (t.trait) regler(c, 'stroke-width', t.large); if (t.bouts) regler(c, 'stroke-linecap', t.bouts); }; const reste = [];
      for (; i < j; i++) { const t = l[i]; const n = libres.findIndex((c) => c.fill === (t.fond || 'none') && c.stroke === (t.trait || 'none')); if (n < 0) reste.push(t); else prendre(t, libres.splice(n, 1)[0]); }
      for (const t of reste) prendre(t, libres.pop() || naitre(r)); for (const c of libres) regler(c, 'd', '');
    }
    for (; k < rangs.length; k++) for (const c of rangs[k].chemins) regler(c, 'd', '');
  };
}

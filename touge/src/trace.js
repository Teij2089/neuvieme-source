// Un tracé, c'est { d, fond, trait, large, tirets, voile } : un chemin SVG à remplir, à suivre, ou les deux. Tout le relief du jeu est fait de listes de tracés.
// À l'écran, elles deviennent du SVG ; sur l'image du podium, de la peinture sur un canevas.
export const enSVG = (l) => l.map((t) => `<path d="${t.d}" fill="${t.fond || 'none'}"${t.trait ? ` stroke="${t.trait}" stroke-width="${t.large}" stroke-linejoin="round"${t.tirets ? ` stroke-dasharray="${t.tirets}"` : ''}` : ''}${t.voile ? ` opacity="${t.voile}"` : ''}/>`).join('');
export function surCanevas(c, l) {
  c.save(); c.lineJoin = 'round';
  for (const t of l) { const p = new Path2D(t.d); c.globalAlpha = t.voile || 1; if (t.fond) { c.fillStyle = t.fond; c.fill(p); } if (t.trait) { c.strokeStyle = t.trait; c.lineWidth = t.large; c.setLineDash(t.tirets ? t.tirets.split(' ').map(Number) : []); c.stroke(p); } }
  c.restore();
}
// Un calque : un dessin refait à chaque image. Ses chemins servent d'une fois sur l'autre, et l'on ne touche qu'à ce qui a changé.
export function calque(svg) {
  const chemins = []; let n = 0; const regler = (c, nom, valeur) => { if (c[nom] !== valeur) { c[nom] = valeur; c.el.setAttribute(nom, valeur); } };
  return (l) => {
    l.forEach((t, i) => { let c = chemins[i]; if (!c) { c = chemins[i] = { el: document.createElementNS('http://www.w3.org/2000/svg', 'path') }; svg.appendChild(c.el); } regler(c, 'd', t.d); regler(c, 'fill', t.fond || 'none'); regler(c, 'stroke', t.trait || 'none'); if (t.trait) regler(c, 'stroke-width', t.large); });
    for (let i = l.length; i < n; i++) regler(chemins[i], 'd', ''); n = l.length;
  };
}

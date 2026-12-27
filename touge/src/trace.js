// Un tracé, c'est { d, fond, trait, large, tirets, voile } : un chemin SVG à remplir, à suivre, ou les deux. Tout le relief du jeu est fait de listes de tracés.
// À l'écran, elles deviennent du SVG ; sur l'image du podium, de la peinture sur un canevas.
export const enSVG = (l) => l.map((t) => `<path d="${t.d}" fill="${t.fond || 'none'}"${t.trait ? ` stroke="${t.trait}" stroke-width="${t.large}" stroke-linejoin="round"${t.tirets ? ` stroke-dasharray="${t.tirets}"` : ''}` : ''}${t.voile ? ` opacity="${t.voile}"` : ''}/>`).join('');
export function surCanevas(c, l) {
  c.save(); c.lineJoin = 'round';
  for (const t of l) { const p = new Path2D(t.d); c.globalAlpha = t.voile || 1; if (t.fond) { c.fillStyle = t.fond; c.fill(p); } if (t.trait) { c.strokeStyle = t.trait; c.lineWidth = t.large; c.setLineDash(t.tirets ? t.tirets.split(' ').map(Number) : []); c.stroke(p); } }
  c.restore();
}

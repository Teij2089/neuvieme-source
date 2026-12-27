// Transforme une silhouette (donnees/silhouettes.js, en mètres) en tracés SVG. Les mêmes tracés servent à l'écran et à l'image du podium.
// Repère des tracés : 100 unités par mètre, le sol à y = 0, vers le haut en négatif.
import { SILHOUETTES } from '../donnees/silhouettes.js';
import { voitureDe } from './jeu.js';

const U = 100; const n = (x) => Math.round(x * 10) / 10;
const cercle = (x, h, r) => `M${n((x - r) * U)} ${n(-h * U)}a${n(r * U)} ${n(r * U)} 0 1 0 ${n(2 * r * U)} 0a${n(r * U)} ${n(r * U)} 0 1 0 ${n(-2 * r * U)} 0Z`;
// Le passage de roue : la partie d'un disque qui dépasse au-dessus du bas de caisse.
const BAS = 0.21; const arche = ([x, h], r) => { const l = Math.sqrt(Math.max(0, r * r - (h - BAS) ** 2)); return `M${n((x - l) * U)} ${n(-BAS * U)}A${n(r * U)} ${n(r * U)} 0 1 1 ${n((x + l) * U)} ${n(-BAS * U)}Z`; };
function polygone(points) {
  const P = points.map(([x, h, r = 0]) => [x * U, -h * U, r * U]); let d = '';
  P.forEach(([x, y, r], i) => {
    const vers = (q) => { const l = Math.hypot(q[0] - x, q[1] - y) || 1; const t = Math.min(r, l / 2) / l; return `${n(x + (q[0] - x) * t)} ${n(y + (q[1] - y) * t)}`; };
    const avant = vers(P[(i + P.length - 1) % P.length]); const apres = vers(P[(i + 1) % P.length]);
    d += `${i ? 'L' : 'M'}${avant}${r ? `Q${n(x)} ${n(y)} ${apres}` : ''}`;
  });
  return d + 'Z';
}
const forme = (f) => (typeof f[0] === 'number' ? cercle(...f) : polygone(f));
const formes = (l) => (l || []).map(forme).join('');
const ligne = (l) => 'M' + l.map(([x, h]) => `${n(x * U)} ${n(-h * U)}`).join('L');

const faits = {};
// { boite: { x, y, l, h }, contour, pieces: [{ genre, d }] } : à peindre dans l'ordre. genre : la couleur à employer, voir COULEURS.
export function dessin(id) {
  const v = voitureDe(id); const cle = v.silhouette || v.id; if (faits[cle]) return faits[cle];
  const s = SILHOUETTES[cle]; const pieces = []; const poser = (genre, d) => { if (d) pieces.push({ genre, d }); };
  const [ar, av] = s.roues; const caisse = polygone(s.caisse); const passage = 0.05; const deux = (f) => f(ar) + f(av);
  poser('caisse', formes(s.aileron)); if (s.casque) { poser('caisse', cercle(...s.casque)); poser('bord', cercle(...s.casque)); poser('noir', polygone([[s.casque[0] + 0.02, s.casque[1] + 0.05, 0.02], [s.casque[0] + 0.16, s.casque[1] + 0.05, 0.02], [s.casque[0] + 0.15, s.casque[1] - 0.05, 0.02], [s.casque[0] + 0.02, s.casque[1] - 0.05, 0.02]])); }
  poser('caisse', caisse); if (s.bas) poser('noir', polygone(couper(s.caisse, (h) => h <= s.bas, s.bas))); if (s.toit) poser(s.toit[1], polygone(couper(s.caisse, (h) => h >= s.toit[0], s.toit[0])));
  if (s.arches) poser('noir', deux((r) => arche(r, r[1] + passage + s.arches)));
  poser('vitre', formes(s.vitres)); for (const f of s.plus || []) { poser('caisse', forme(f)); poser('bord', forme(f)); }
  poser('noir', formes(s.noir)); poser('blanc', formes(s.blanc)); poser('rouge', formes(s.rouge));
  if (s.feu) poser('feu', forme(s.feu)); if (s.phare) { poser('phare', forme(s.phare)); poser('bord', forme(s.phare)); }
  poser('trait', (s.traits || []).map(ligne).join(''));
  if (!s.arches) poser('ombre', deux((r) => arche(r, r[1] + passage)));
  poser('pneu', deux(([x, r]) => cercle(x, r, r))); poser(s.jantes === 'or' ? 'or' : 'jante', deux(([x, r]) => cercle(x, r, r * 0.6))); poser('pneu', deux(([x, r]) => cercle(x, r, r * 0.2)));
  const xs = []; const hs = []; const voir = (f) => { if (typeof f[0] === 'number') { xs.push(f[0] - f[2], f[0] + f[2]); hs.push(f[1] + f[2]); } else for (const [x, h] of f) { xs.push(x); hs.push(h); } };
  voir(s.caisse); for (const l of [s.aileron, s.plus, s.noir, s.blanc, s.vitres, s.casque && [s.casque]]) (l || []).forEach(voir);
  const x = Math.min(...xs) * U - 6; const haut = Math.max(...hs) * U + 6;
  return (faits[cle] = { boite: { x: n(x), y: n(-haut), l: n(Math.max(...xs) * U + 6 - x), h: n(haut + 5) }, contour: formes(s.aileron) + caisse + formes(s.plus) + deux(([x, r]) => cercle(x, r, r)) + (s.casque ? cercle(...s.casque) : ''), pieces });
}
// La partie de la caisse d'un côté d'une hauteur h : pour les peintures deux tons et les toits de couleur.
function couper(points, garder, h) {
  const l = []; points.forEach((p, i) => {
    const q = points[(i + 1) % points.length]; if (garder(p[1])) l.push(p);
    if (garder(p[1]) !== garder(q[1])) l.push([p[0] + ((q[0] - p[0]) * (h - p[1])) / (q[1] - p[1]), h, 0]);
  });
  return l;
}
export const COULEURS = { noir: '#17191d', blanc: '#dfe3e8', vitre: '#17191d', phare: '#fff1c2', feu: '#c81d25', rouge: '#e0242b', pneu: '#17191d', jante: '#d5d8dc', or: '#e0b13a', ombre: 'rgba(0,0,0,.45)', trait: 'rgba(0,0,0,.34)', bord: 'rgba(0,0,0,.28)' };

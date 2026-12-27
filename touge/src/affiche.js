// L'affiche du jeu : la montagne en entier, sa route qui s'enroule jusqu'au sommet, et trois voitures dessus. À l'accueil, la première est celle du joueur ; la même scène fait l'image de partage du lien (outils/icones.mjs).
import { COULEURS_JOUEURS } from './couleurs.js';
import { capDe, montagne, place, projeter } from './montagne.js';
import { FIN, dessiner } from './relief.js';
import { enSVG } from './trace.js';
import { PLONGEE, peindre } from './voiture.js';

export const LACETS = { id: 'lacets', paysage: 'alpage', trace: 'DCEDSEDC', noms: {}, nuit: null };
const L = 400; const H = 440; const vues = {};
const arrondi = (x) => Math.round(x * 100) / 100;

// Rend { l, h, svg } : la taille du dessin et ce qu'il contient. `places` : où en est chaque voiture dans la course (montagne.js) ; `phi` : de quel côté on regarde la montagne ; `metre` : son échelle ; `cx`, `cime` : où se dresse le sommet ; `brume` : l'ovale où la vallée se perd dans la brume (son centre, sa largeur, sa hauteur), pour que le titre s'y lise sans rien derrière.
export function affiche(voiture, couleur, { places = [10.1, 8.7, 12.7], phi = 0.76, metre = 8, cx = 288, cime = 30, brume = [60, 14, 262, 118] } = {}) {
  const M = montagne(LACETS); const V = { phi, h0: M.H, m: metre, cx, cy: cime + 7.6 * metre, l: L, h: H }; const pr = projeter(V);
  const calques = (vues[[phi, metre, cx, cime]] ||= (() => { const D = dessiner(M, V); return Object.fromEntries(['arriere', 'avant', 'pic', 'foule', 'arche'].map((x) => [x, `<g transform="scale(${1 / FIN})">${enSVG(D[x])}</g>`])); })());
  const autos = [[voiture, couleur], [voiture === 'soupape' ? 'kaiju' : 'soupape', couleur === 2 ? 0 : 2], [voiture === 'poneys' ? 'cuppa' : 'poneys', couleur === 4 ? 1 : 4]].map(([v, c], i) => {
    const o = place(M, places[i], i % 2 ? 0.95 : 0.5); const [x, y, k, F] = pr(o.x, o.y, o.h); return { F, haut: o.haut, svg: `<g transform="translate(${arrondi(x)} ${arrondi(y)}) scale(${arrondi(k) / 100})">${enSVG(peindre(v, COULEURS_JOUEURS[c].fond, [Math.round(capDe(V, o)), PLONGEE]).traces)}</g>` };
  }).sort((a, b) => a.F - b.F); const garder = (f) => autos.filter(f).map((a) => a.svg).join('');
  const voile = `<radialGradient id="brume" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${brume[0]} ${brume[1]}) scale(${brume[2]} ${brume[3]})"><stop offset=".68" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="titre" maskUnits="userSpaceOnUse" x="0" y="0" width="${L}" height="${H}"><path d="M0 0H${L}V${H}H0Z" fill="url(#brume)"/></mask>`;
  return { l: L, h: H, svg: `${voile}<g mask="url(#titre)">${calques.arriere}</g>` + garder((a) => a.F < 0 && !a.haut) + calques.avant + garder((a) => a.haut && a.F < 0) + calques.pic + calques.foule + garder((a) => a.haut && a.F >= 0) + garder((a) => a.F >= 0 && !a.haut) + calques.arche };
}

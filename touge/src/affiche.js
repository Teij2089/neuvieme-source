// L'affiche du jeu : un bout de col en lacets et trois voitures qui grimpent. À l'accueil, la première est celle du joueur ; la même scène fait l'image de partage du lien (outils/icones.mjs).
import { COULEURS_JOUEURS } from './couleurs.js';
import { geometrie } from './piste.js';
import { terrain } from './terrain.js';
import { enSVG } from './trace.js';
import { PLONGEE, peindre } from './voiture.js';

export const LACETS = { id: 'lacets', paysage: 'alpage', trace: ['C', 'D', 'E'], nuit: null };
const g = geometrie(LACETS, 400, 88, 17.5); let pente = null;

// Rend { l, h, svg } : la taille du dessin et ce qu'il contient, à partir du haut de la route. `places` : la case de chaque voiture.
export function affiche(voiture, couleur, places = [3.4, 1.9, 0.4]) {
  const haut = g.y(2) - 78; pente ||= enSVG(terrain(g, LACETS).fond);
  const autos = [[voiture, couleur], [voiture === 'soupape' ? 'kaiju' : 'soupape', couleur === 2 ? 0 : 2], [voiture === 'poneys' ? 'cuppa' : 'poneys', couleur === 4 ? 1 : 4]];
  const poser = ([v, c], i) => { const l = g.lieu(places[i]); return `<g transform="translate(${l.x} ${l.y - haut}) scale(${g.metre / 100})">${enSVG(peindre(v, COULEURS_JOUEURS[c].fond, [Math.round(l.cap), PLONGEE]).traces)}</g>`; };
  return { l: 400, h: 312, svg: `<g transform="translate(0 ${-haut})">${pente}</g>${autos.map(poser).join('')}` };
}

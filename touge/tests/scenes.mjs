// Des moments de course tout prêts, pour regarder un écran précis sans jouer jusque-là.
import * as J from '../src/jeu.js';

export const cartes = (l) => Object.fromEntries(Object.entries(l).map(([n, id]) => [J.cleT(n), id])); // { 6: 'gravier' } → { t6: 'gravier' }
// Une course en solo contre trois fantômes. `pos` : où sont les quatre voitures, le joueur d'abord. Rend une fonction : l'heure de départ est celle de l'appel.
export const course = ({ col, pos, etat = {}, pilotes = {}, voiture = 'tanuki0tv' }) => () => {
  const joueurs = { moi: { nom: 'Léa', couleur: 0, voiture, arrivee: 1 }, f1: { nom: 'Mamie Klaxon', fantome: 'sage', couleur: 1, voiture: 'cuppa0dr', arrivee: 2 }, f2: { nom: 'Kenji Minuit', fantome: 'malin', couleur: 2, voiture: 'soupape0tr', arrivee: 3 }, f3: { nom: 'Dédé Dérapage', fantome: 'fonceur', couleur: 4, voiture: 'poneys0dv', arrivee: 4 } };
  const s = { solo: 'course', cree: Date.now(), reglages: { col }, joueurs, presence: { moi: { c: { ici: true } } }, etat: { phase: 'salon', partie: 0, tour: 0 }, choix: {}, cotes: {} };
  s.etat = { ...J.nouvelleCourse(s, Date.now()), intro: 0, tour: 6, ...etat }; Object.keys(joueurs).forEach((id, i) => { Object.assign(s.etat.pilotes[id], { pos: pos[i] }, pilotes[id]); }); return s;
};

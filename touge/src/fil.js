// LE FIL : comment une salle voyage dans la base. Les règles publiées (base/regles.json) n'acceptent que des formes précises, écrites avant le mode police, le drift et les douze couleurs.
// Plutôt que d'y toucher, ce que ces formes ne prévoyaient pas s'y range autrement, ici et nulle part ailleurs. Le reste du jeu ne voit que la salle décrite en haut de jeu.js.
//
//   dans le jeu                         dans la base
//   couleur 0 à 11                      couleur 0 à 5 ; la seconde moitié du nuancier change la lettre de l'autocollant, dans le mot de la voiture (a…r devient s…9)
//   reglages.police: true               reglages.col: 'galibier0p'
//   etat.police: 'jab12cd3'             etat.col: 'galibier0jab12cd3'
//   allure 'drift'                      allure 'raccourci', sur une épingle : il n'y a jamais de vrai raccourci dans une épingle
//   evite 'terrain' (les 4x4)           evite 'allure', pour une carte qui ne regarde pas l'allure
import { IMPREVU, colDe, cleTour, tronconDe } from './jeu.js';

const MOITIE = 6; const LETTRES = 'abcdefghijklmnopqrstuvwxyz0123456789'; const MOT = /^([a-z]+0[a-z]{2})([a-z0-9])?([a-z0-9]*)$/;
const decaler = (x, n) => LETTRES[LETTRES.indexOf(x) + n];

export function versJoueur(j) {
  const [, tete, lettre = 'a', plaque] = MOT.exec(j.voiture) || []; const haut = j.couleur >= MOITIE;
  return { ...j, couleur: j.couleur % MOITIE, voiture: tete && haut ? tete + decaler(lettre, 18) + plaque : j.voiture };
}
export function depuisJoueur(j) {
  const [, tete, lettre, plaque] = MOT.exec(j?.voiture) || []; if (!lettre || LETTRES.indexOf(lettre) < 18) return j;
  const x = decaler(lettre, -18); return { ...j, couleur: j.couleur + MOITIE, voiture: x === 'a' && !plaque ? tete : tete + x + plaque };
}
const chaque = (o, f) => o && Object.fromEntries(Object.entries(o).map(([k, x]) => [k, f(x, k)]));
export const depuisJoueurs = (l) => chaque(l, depuisJoueur);
export const versJoueurs = (l) => chaque(l, versJoueur);

export const versReglages = ({ col, police }) => ({ col: police ? `${col}0p` : col });
const depuisReglages = (r) => { const [col, p] = String(r?.col || '').split('0'); return { col, ...(p === 'p' ? { police: true } : {}) }; };

export const versChoix = (c) => (c.allure === 'drift' ? { ...c, allure: 'raccourci' } : c);
const depuisAllure = (allure, col, pos) => (allure === 'raccourci' && pos != null && tronconDe(col, pos).cle === 'epingle' ? 'drift' : allure);

export function versEtat({ police, ...e }) {
  return { ...e, ...(e.col ? { col: police ? `${e.col}0${police}` : e.col } : {}), ...(e.recit ? { recit: chaque(e.recit, (r) => versChoix(r.evite === 'terrain' ? { ...r, evite: 'allure' } : r)) } : {}) };
}
function depuisEtat(e) {
  if (!e?.col) return e; const i = e.col.indexOf('0'); const col = i < 0 ? e.col : e.col.slice(0, i); const la = colDe(col);
  const recit = chaque(e.recit, (r) => ({ ...r, ...(r.allure ? { allure: depuisAllure(r.allure, la, r.de) } : {}), ...(r.evite === 'allure' && !IMPREVU[r.imprevu]?.si ? { evite: 'terrain' } : {}) }));
  return { ...e, col, ...(i < 0 ? {} : { police: e.col.slice(i + 1) }), ...(recit ? { recit } : {}) };
}
// Toute la salle, telle que la base la donne, remise dans la forme du jeu.
export function depuisSalle(s) {
  if (!s?.etat) return s; const etat = depuisEtat(s.etat); const col = colDe(etat.col); const cle = cleTour(etat);
  // Un choix se lit là où était la voiture en le faisant : sa case du moment, ou celle d'où elle est partie si le tour est déjà joué.
  const case_ = (id) => (etat.phase === 'choix' ? etat.pilotes?.[id]?.pos : etat.recit?.[id]?.de); const choix = s.choix?.[cle] && { ...s.choix, [cle]: chaque(s.choix[cle], (c, id) => ({ ...c, allure: depuisAllure(c.allure, col, case_(id)) })) };
  return { ...s, etat, reglages: depuisReglages(s.reglages), ...(s.joueurs ? { joueurs: depuisJoueurs(s.joueurs) } : {}), ...(choix ? { choix } : {}) };
}

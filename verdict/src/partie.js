// Le chef d'orchestre : ce que ce téléphone sait de la partie, ce que le joueur peut faire, et le battement qui fait avancer le jeu.
import { useEffect, useState } from 'preact/hooks';
import * as B from './base.js';
import * as J from './jeu.js';
import { memoire, onglet } from './memoire.js';
import * as Sons from './sons.js';
import { nettoyerPseudo } from './textes.js';

// L'état de ce téléphone. salle : undefined tant qu'elle charge. coupure : depuis quand la connexion est perdue (0 : tout va bien).
export const M = { code: null, id: null, salle: undefined, occupe: false, coupure: 0, panne: null, message: null, dialogue: null, autrePlace: null, objection: null };
const noter = (e) => console.warn('Le Verdict :', e?.message || e); // un refus de la base (le tour vient de changer, la salle vient de fermer) ne dérange pas le joueur
const abonnes = new Set(); const maj = () => abonnes.forEach((f) => f({}));
export function useJeu() { const [, f] = useState(); useEffect(() => { abonnes.add(f); return () => abonnes.delete(f); }, []); return M; }

// ---------- Messages ----------
const RAISONS = {
  reseau: 'Pas de connexion au jeu. Vérifie ton réseau et réessaie.', absente: null, fermee: null, // ces deux-là ont leur propre écran
  inconnue: 'Cette salle n’existe pas, ou plus. Vérifie le code.', pleine: `La salle est pleine\u00a0: ${J.MAX_JOUEURS} joueurs au maximum.`, pseudo: 'Ce pseudo est déjà pris dans cette salle. Choisis-en un autre.'
};
let effacer = 0;
export function dire(texte, duree = 4500) { M.message = texte; clearTimeout(effacer); effacer = setTimeout(() => { M.message = null; maj(); }, duree); maj(); }
export function dialogue(d) { M.dialogue = d; maj(); }
// Une action à la fois : un double tap ne fait rien de plus.
async function tenter(f) {
  if (M.occupe) return; M.occupe = true; maj();
  try { await f(); M.panne = null; } catch (e) {
    const code = e instanceof B.Refus ? e.code : /permission/i.test(e.message) ? 'fermee' : 'reseau';
    if (code === 'absente' || code === 'fermee') M.panne = code; else dire(RAISONS[code]);
  } finally { M.occupe = false; maj(); }
}

// ---------- Entrer, sortir ----------
export const profil = () => memoire.lire('profil') || {};
export const codeAdresse = () => (location.hash.slice(1).toUpperCase().match(/^[A-Z]{4}$/) || [null])[0];
export const lienSalle = () => location.origin + location.pathname + (B.emulateur() ? location.search : '') + '#' + M.code;
// La dernière salle de ce téléphone, si elle a une chance d'être encore ouverte.
export function dernierePlace() { const p = memoire.lire('place'); return p && Date.now() - p.quand < B.VIE ? p : null; }

let couper = null; let signal = null; let premier = true; let fermeture = 0;
const ouvrir = () => { clearTimeout(fermeture); return B.ouvrirBase(); };
export const creer = (nom, couleur, manches) => tenter(async () => {
  nom = nettoyerPseudo(nom); await ouvrir(); const { code, id } = await B.creerSalle(nom, couleur, manches); memoire.ecrire('profil', { nom, couleur }); suivre(code); prendrePlace(id);
});
export const chercher = (code) => tenter(async () => { await ouvrir(); suivre(code); });
export const rejoindre = (nom, couleur, place = null) => tenter(async () => {
  nom = nettoyerPseudo(nom); const id = await B.rejoindre(M.code, M.salle, { nom, couleur, place }); memoire.ecrire('profil', { nom, couleur }); prendrePlace(id);
});
export const reprendrePlace = () => tenter(async () => { const { id, nom, couleur } = M.autrePlace; prendrePlace(await B.rejoindre(M.code, M.salle, { nom, couleur, place: id })); });

function suivre(code) {
  oublier(); M.code = code; premier = true; if (codeAdresse() !== code) history.pushState(null, '', location.pathname + location.search + '#' + code);
  couper = B.suivreSalle(code, surSalle, () => sortir(RAISONS.inconnue)); maj();
}
function prendrePlace(id) {
  M.id = id; M.autrePlace = null; const p = { code: M.code, id, quand: Date.now() }; onglet.ecrire('place', p); memoire.ecrire('place', p);
  signal?.(); signal = B.seSignaler(M.code, id); garderAllume(); maj();
}
function surSalle(s) {
  const avant = M.salle; M.salle = s;
  if (!s) { if (premier || !M.id) return sortir(RAISONS.inconnue); return sortir('La salle est fermée. Merci d’avoir joué\u00a0!'); }
  if (s.expire < B.serveur()) return expirer();
  const moi = (id) => id && s.joueurs?.[id] && !s.joueurs[id].parti;
  if (premier && !M.id) {
    // Page rechargée : on reprend sa place. Même téléphone mais autre onglet, encore ouvert : on demande.
    const ici = onglet.lire('place'); const tel = memoire.lire('place');
    if (ici?.code === M.code && moi(ici.id)) prendrePlace(ici.id);
    else if (tel?.code === M.code && moi(tel.id)) { if (s.presence?.[tel.id]?.c) M.autrePlace = { id: tel.id, ...s.joueurs[tel.id] }; else prendrePlace(tel.id); }
  } else if (M.id && avant && moiDans(avant) && !moi(M.id)) { quitterPlace(); dire('Tu n’es plus dans la salle. Tu peux y entrer à nouveau.'); }
  premier = false;
  if (avant && cleEcran(avant.etat) !== cleEcran(s.etat) && M.dialogue && M.dialogue !== 'quitter') M.dialogue = null;
  if (avant && avant.etat.phase !== s.etat.phase && typeof scrollTo === 'function') scrollTo(0, 0);
  if (avant) annoncer(avant, s);
  maj(); battre();
}
const moiDans = (s) => !!s.joueurs?.[M.id] && !s.joueurs[M.id].parti;
// Un menu ouvert se referme quand on change de manche, pas à chaque étape du procès.
export const cleEcran = (e) => `${['salon', 'podium'].includes(e.phase) ? e.phase : 'proces'}-${e.partie}-${e.manche}`;
// Le téléphone vibre quand c'est à son joueur d'agir ; « Objection ! » et le verdict se voient et s'entendent partout.
let calmer = 0;
function annoncer(avant, s) {
  const e = s.etat; const o = s.objection; if (!M.id) return;
  if (o && J.objectionsDe(s) && o.quand !== avant.objection?.quand) {
    M.objection = { n: o.n, quand: o.quand }; Sons.objection(); vibrer([90, 60, 90, 60, 260]); clearTimeout(calmer); calmer = setTimeout(() => { M.objection = null; maj(); }, 2400);
  }
  if (avant.etat.coup === e.coup && avant.etat.partie === e.partie) return;
  if (e.phase === 'verdict' && avant.etat.phase === 'vote') Sons.marteau();
  const aMoi = (x) => J.attendu(x) === M.id || (x.phase === 'vote' && x.table.includes(M.id)); if (e.table && aMoi(e) && !(avant.etat.table && aMoi(avant.etat) && avant.etat.phase === e.phase)) vibrer(120);
}
const vibrer = (x) => { try { navigator.vibrate?.(x); } catch { /* pas de vibreur */ } };
function quitterPlace() { signal?.(); signal = null; M.id = null; onglet.ecrire('place', null); }
function oublier() { couper?.(); couper = null; signal?.(); signal = null; Object.assign(M, { code: null, id: null, salle: undefined, autrePlace: null, dialogue: null }); }
export function sortir(message) {
  if (message && memoire.lire('place')?.code === M.code) memoire.ecrire('place', null); // la salle n'est plus là : inutile de proposer d'y revenir
  oublier(); if (location.hash) history.replaceState(null, '', location.pathname + location.search); if (message) dire(message);
  clearTimeout(fermeture); fermeture = setTimeout(B.fermerBase, 2500); maj(); // la base gratuite n'accepte que cent téléphones à la fois : on libère la place
}
function expirer() { const c = M.code; sortir('Il ne se passait plus rien\u00a0: la salle a été fermée.'); B.supprimerSalle(c).catch(noter); }
export const quitter = () => tenter(async () => {
  const { code, id, salle } = M; memoire.ecrire('place', null); onglet.ecrire('place', null); sortir();
  if (id) await Promise.race([B.quitter(code, id, salle).catch(noter), new Promise((r) => setTimeout(r, 1200))]);
});

// ---------- Jouer ----------
// Ce que l'écran affiche, calculé d'un bloc.
export function situation() {
  const s = M.salle; const t = B.serveur(); const e = s.etat; const hote = J.hote(s, t);
  return { s, t, e, hote, jeSuisHote: hote === M.id, joueurs: J.actifs(s), role: e.table ? J.roleDe(e, M.id) : null, attendu: e.table ? J.attendu(e) : null, voix: J.votesDe(s), objections: J.objectionsDe(s) };
}
const passer = (suite) => tenter(async () => { if (suite) await B.avancer(M.code, M.salle.etat, suite); });
const assis = () => J.actifs(M.salle).map((j) => j.id);
export const regler = (reglages) => { B.regler(M.code, reglages).catch(noter); };
export const lancer = () => passer(J.nouvellePartie(M.salle.etat, assis(), M.salle.reglages.manches, B.HORLOGE)); // aussi pour la revanche
export const retourSalon = () => passer(J.retourSalon(M.salle.etat, B.HORLOGE));
export const retirer = (id) => { dialogue(null); B.retirer(M.code, id, M.salle.etat.phase !== 'salon').catch(noter); };
export const ouvrirAudience = () => passer(J.ouvrirAudience(M.salle.etat, M.id, B.HORLOGE));
export const jouerCarte = (carte) => passer(J.jouerCarte(M.salle.etat, M.id, carte, B.HORLOGE));
export const conclure = () => passer(J.conclure(M.salle.etat, M.id, B.HORLOGE));
export const appeler = (temoin) => passer(J.appeler(M.salle.etat, M.id, temoin, B.HORLOGE));
export const temoigner = (presente) => passer(J.temoigner(M.salle.etat, M.id, presente, B.HORLOGE));
export const cloreTemoignages = () => passer(J.cloreTemoignages(M.salle.etat, M.id, B.HORLOGE));
export const procesSuivant = () => passer(J.procesSuivant(M.salle.etat, assis(), B.HORLOGE));
// Un vote refusé : le sablier s'est vidé pendant le geste. L'écran du verdict arrive, il n'y a rien à dire.
export const voter = (v) => tenter(async () => { await B.voter(M.code, M.salle.etat, M.id, v).catch(noter); });
export const objecter = () => tenter(async () => { if (J.objectionPossible(M.salle, M.id)) await B.objecter(M.code, M.salle.etat).catch(noter); });

// ---------- Le battement ----------
// Quatre fois par seconde, et à chaque nouvelle : est-ce que la partie doit avancer toute seule (sablier vide, tous les votes reçus, joueur parti) ?
// `du` et `depuis` mesurent des durées sur ce téléphone : son horloge peut être mal réglée, peu importe.
let du = 0; let enVol = false; let depuis = 0;
function battre() {
  const s = M.salle; if (!s || !M.id || !s.joueurs?.[M.id]) return; const t = B.serveur(); const e = s.etat;
  if (s.expire < t) return expirer();
  // Après une coupure, on attend quatre secondes que l'état se remette à jour avant de décider quoi que ce soit.
  if (!B.connecte() || Date.now() - depuis < 4000 || enVol) return;
  const suite = J.suivante(s, t, B.HORLOGE); if (!suite) { du = 0; return; } du ||= Date.now();
  // L'hôte d'abord ; les autres ne prennent le relais que s'il ne réagit pas.
  if (Date.now() - du < 700 * Math.max(0, J.presents(s, t).findIndex((j) => j.id === M.id))) return;
  enVol = true; B.avancer(M.code, e, suite).catch(noter).finally(() => { enVol = false; du = 0; });
}

export function demarrer() {
  B.surConnexion((oui) => { M.coupure = oui ? 0 : Date.now(); if (oui) depuis = Date.now(); maj(); });
  setInterval(battre, 250); document.addEventListener('click', () => { garderAllume(); Sons.reveiller(); });
  let cache = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cache = Date.now(); return; }
    if (M.code && cache && Date.now() - cache > 15000) B.reconnecter(); garderAllume(); battre();
  });
  // Le bouton « retour » du téléphone ne fait pas sortir de la partie par accident ; un nouveau lien ouvre l'autre salle.
  addEventListener('popstate', () => {
    const c = codeAdresse(); if (c === M.code) return;
    if (c) chercher(c); else if (M.id) { history.pushState(null, '', location.pathname + location.search + '#' + M.code); dialogue('quitter'); } else if (M.code) sortir();
  });
  const c = codeAdresse(); if (c) chercher(c);
}

// L'écran reste allumé pendant la partie, quand le téléphone le permet.
let verrou = null;
export async function garderAllume() {
  const voulu = !!M.id && !document.hidden; if (!voulu || (verrou && !verrou.released) || !navigator.wakeLock) return;
  try { verrou = await navigator.wakeLock.request('screen'); } catch { /* refusé : tant pis */ }
}

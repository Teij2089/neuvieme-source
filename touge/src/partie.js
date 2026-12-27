// Le chef d'orchestre : ce que ce téléphone sait de la course, ce que le joueur peut faire, et le battement qui fait avancer le jeu.
// Une course en solo suit le même chemin qu'une course à plusieurs. Seule différence : sa salle est rangée dans le téléphone au lieu de la base.
import { useEffect, useState } from 'preact/hooks';
import { COLS } from '../donnees/cols.js';
import { FANTOMES, GOMMES, JOUEURS_MAX, JOUEURS_MIN, REGLAGES } from '../donnees/reglages.js';
import { MYSTERE, VOITURES } from '../donnees/voitures.js';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import * as B from './base.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import * as J from './jeu.js';
import { memoire, onglet } from './memoire.js';
import * as P from './progression.js';
import { nettoyerPseudo } from './textes.js';

// L'état de ce téléphone.
//   vue, but : l'écran hors course (accueil, code, pseudo, solo, garage, deco, depart) et ce qu'on est en train de faire (creer, rejoindre, solo, changer)
//   code, id : la salle et le joueur de ce téléphone ; salle : undefined tant qu'elle charge ; solo : true si la salle est dans le téléphone
//   police   : le mode police est-il demandé pour la partie qu'on prépare ? Non, tant qu'on ne l'a pas allumé
//   coupure  : depuis quand la connexion est perdue (0 : tout va bien)
export const M = { vue: 'accueil', but: null, code: null, id: null, salle: undefined, solo: false, occupe: false, coupure: 0, panne: null, message: null, dialogue: null, autrePlace: null, turbo: false, police: false };
const noter = (e) => console.warn('Touge :', e?.message || e); // un refus de la base (le tour vient de finir, la salle vient de fermer) ne dérange pas le joueur
const abonnes = new Set(); export const maj = () => abonnes.forEach((f) => f({}));
export function useJeu() { const [, f] = useState(); useEffect(() => { abonnes.add(f); return () => abonnes.delete(f); }, []); return M; }

// ---------- Messages ----------
const RAISONS = {
  reseau: 'Pas de connexion au jeu. Vérifie ton réseau et réessaie.', absente: null, fermee: null, // ces deux-là ont leur propre écran
  inconnue: 'Cette partie n’existe pas, ou plus. Vérifie le code.', pleine: `La partie est pleine\u00a0: ${JOUEURS_MAX} joueurs au maximum.`, pseudo: 'Ce pseudo est déjà pris dans cette partie. Choisis-en un autre.'
};
let effacer = 0;
export function dire(texte) { M.message = texte; clearTimeout(effacer); effacer = setTimeout(() => { M.message = null; maj(); }, 4500); maj(); }
export function dialogue(d) { M.dialogue = d; maj(); }
// Une action à la fois : un double tap ne fait rien de plus.
async function tenter(f) {
  if (M.occupe) return; M.occupe = true; maj();
  try { await f(); M.panne = null; } catch (e) {
    const code = e instanceof B.Refus ? e.code : /permission/i.test(e.message) ? 'fermee' : 'reseau'; if (code === 'reseau') noter(e);
    if (code === 'absente' || code === 'fermee') M.panne = code; else dire(RAISONS[code]); if (code === 'pseudo') M.vue = 'pseudo';
  } finally { M.occupe = false; maj(); }
}

// ---------- D'un écran à l'autre ----------
// Chaque écran hors course est une étape de l'historique : le bouton « retour » du téléphone fait ce qu'on attend de lui.
const ici = (diese = '') => location.pathname + location.search + (diese && '#' + diese);
// Un code n'a que des consonnes : « #solo », l'adresse d'une course en solo, n'en est pas un.
const CODE = new RegExp(`^[${B.LETTRES}]{4}$`); export const codeAdresse = () => (location.hash.slice(1).toUpperCase().match(CODE) || [null])[0];
const lieu = () => (M.solo ? 'solo' : M.code || '');
const enPlace = () => !!M.id && !!M.salle?.joueurs?.[M.id];
const enHaut = () => { if (typeof scrollTo === 'function') scrollTo(0, 0); };
export function aller(vue, but = M.but) { Object.assign(M, { vue, but, dialogue: null }); history.pushState({ vue, but }, '', ici(lieu())); maj(); enHaut(); }
export function retour() { if (history.state?.vue) history.back(); else sortir(); }
const installerDans = (diese) => { Object.assign(M, { vue: null, but: null }); history.replaceState(null, '', ici(diese)); enHaut(); };

// ---------- Le joueur ----------
const auHasard = (l) => l[Math.floor(Math.random() * l.length)];
// Ce que ce téléphone a choisi la dernière fois : pseudo, couleur, voiture, pneus, réglage. La première fois, la voiture et la couleur sont tirées au hasard : tout le monde n'arrive pas avec la même.
const tirage = { couleur: Math.floor(Math.random() * COULEURS_JOUEURS.length), voiture: auHasard(VOITURES).id };
export function profil() {
  const p = memoire.lire('profil') || {}; const parmi = (liste, x) => (Object.keys(liste).includes(x) ? x : Object.keys(liste)[0]);
  return { nom: p.nom || '', couleur: COULEURS_JOUEURS[p.couleur] ? p.couleur : tirage.couleur, autocollant: AUTOCOLLANTS.some((a) => a.id === p.autocollant) ? p.autocollant : null, plaque: J.nettoyerPlaque(p.plaque), voiture: VOITURES.some((v) => v.id === p.voiture) || (p.voiture === MYSTERE.id && P.mystereOuvert()) ? p.voiture : tirage.voiture, gomme: parmi(GOMMES, p.gomme), reglage: parmi(REGLAGES, p.reglage) };
}
export const garderProfil = (plus) => memoire.ecrire('profil', { ...profil(), ...plus });
// Le pilote tel qu'il entre dans une salle : sa voiture y est déjà chaussée et réglée.
const pilote = () => { const p = profil(); return { nom: nettoyerPseudo(p.nom), couleur: p.couleur, voiture: J.preparer(p) }; };

// ---------- Entrer, sortir ----------
export const lienSalle = () => location.origin + location.pathname + (B.emulateur() ? location.search : '') + '#' + M.code;
// La dernière partie de ce téléphone, si elle a une chance d'être encore ouverte.
export function dernierePlace() { const p = memoire.lire('place'); return p && Date.now() - p.quand < B.VIE ? p : null; }
// La course en solo rangée dans ce téléphone, si le jeu connaît toujours son col et sa voiture ; et la même, seulement si elle n'est pas finie.
const soloRange = () => { const s = memoire.lire('course'); return s?.etat && J.voitureDe(s.joueurs?.moi?.voiture) && COLS.some((c) => c.id === s.etat.col) ? s : null; };
export const soloEnCours = () => { const s = soloRange(); return s?.etat.phase === 'podium' ? null : s; };

let couper = null; let signal = null; let premier = true; let fermeture = 0;
const ouvrir = () => { clearTimeout(fermeture); return B.ouvrirBase(); };
export const creer = () => tenter(async () => {
  await ouvrir(); const { code, id } = await B.creerSalle(pilote(), { col: P.colChoisi(), police: M.police }); suivre(code); prendrePlace(id);
});
export const chercher = (code) => tenter(async () => {
  await ouvrir(); suivre(code); Object.assign(M, { vue: 'pseudo', but: 'rejoindre' }); if (codeAdresse() !== code) history.pushState({ vue: 'pseudo', but: 'rejoindre' }, '', ici(code));
});
export const rejoindre = (place = null) => tenter(async () => { prendrePlace(await B.rejoindre(M.code, M.salle, { ...pilote(), place })); });
export const reprendrePlace = () => tenter(async () => { const { id, ...j } = M.autrePlace; prendrePlace(await B.rejoindre(M.code, M.salle, { ...j, place: id })); });
// Au salon : une autre voiture, une autre couleur, d'autres pneus. On part de ce qu'on a choisi pour cette partie.
export function retourGarage() { const { couleur, voiture } = M.salle.joueurs[M.id]; const { id, gomme, reglage, autocollant, plaque } = J.voitureDe(voiture); garderProfil({ couleur, voiture: id, gomme, reglage, autocollant, plaque }); aller('garage', 'changer'); }
export const changerVoiture = () => tenter(async () => { await B.rejoindre(M.code, M.salle, { ...pilote(), nom: M.salle.joueurs[M.id].nom, place: M.id }); history.go(-3); }); // retour au salon, par-dessus le garage et la décoration

function suivre(code) { oublier(); M.code = code; premier = true; couper = B.suivreSalle(code, surSalle, () => sortir(RAISONS.inconnue)); maj(); }
function prendrePlace(id) {
  M.id = id; M.autrePlace = null; const p = { code: M.code, id, quand: Date.now() }; onglet.ecrire('place', p); memoire.ecrire('place', p);
  signal?.(); signal = B.seSignaler(M.code, id); installerDans(M.code); garderAllume(); maj();
}
function surSalle(s) {
  const avant = M.salle; M.salle = s;
  if (!s) { if (premier || !M.id) return sortir(RAISONS.inconnue); return sortir('La partie est fermée. Merci d’avoir roulé\u00a0!'); }
  if (s.expire < B.serveur()) return expirer();
  const la = (id) => id && s.joueurs?.[id] && !s.joueurs[id].parti;
  if (premier && !M.id) {
    // Page rechargée : on reprend sa place. Même téléphone mais autre onglet, encore ouvert : on demande.
    const place = onglet.lire('place'); const tel = memoire.lire('place');
    if (place?.code === M.code && la(place.id)) prendrePlace(place.id);
    else if (tel?.code === M.code && la(tel.id)) { if (s.presence?.[tel.id]?.c) M.autrePlace = { id: tel.id, ...s.joueurs[tel.id] }; else prendrePlace(tel.id); }
  } else if (M.id && avant?.joueurs?.[M.id] && !avant.joueurs[M.id].parti && !la(M.id)) { quitterPlace(); Object.assign(M, { vue: 'pseudo', but: 'rejoindre' }); dire('Tu n’es plus dans la partie. Tu peux y entrer à nouveau.'); }
  premier = false; surEtat(avant?.etat, s.etat); maj(); battre();
}
// Un nouvel état : on ferme ce qui n'a plus lieu d'être, et on retient le résultat de la course.
export const cleEcran = (e) => `${e.phase}-${e.partie}-${e.tour}`;
function surEtat(avant, e) {
  if (avant && cleEcran(avant) === cleEcran(e)) return;
  M.turbo = false; if (avant && M.dialogue && !/^(quitter|menu|regles|envies)/.test(M.dialogue)) M.dialogue = null;
  if (['garage', 'deco', 'depart'].includes(M.vue) && e.phase !== 'salon') M.vue = null;
  if (e.phase === 'podium' && M.id) P.retenirCourse(M.salle, M.id, `${M.code || 'solo'}-${M.salle.cree}-${e.partie}`);
  if (avant && avant.phase !== e.phase && (e.phase === 'podium' || e.phase === 'salon')) enHaut();
}
function quitterPlace() { signal?.(); signal = null; M.id = null; onglet.ecrire('place', null); }
function oublier() { couper?.(); couper = null; signal?.(); signal = null; Object.assign(M, { code: null, id: null, salle: undefined, solo: false, autrePlace: null, dialogue: null, turbo: false }); }
export function sortir(message) {
  if (typeof message === 'string' && memoire.lire('place')?.code === M.code) memoire.ecrire('place', null); // la salle n'est plus là : inutile de proposer d'y revenir
  oublier(); Object.assign(M, { vue: 'accueil', but: null, panne: null }); history.replaceState(null, '', ici()); if (typeof message === 'string') dire(message);
  clearTimeout(fermeture); fermeture = setTimeout(B.fermerBase, 2500); maj(); enHaut(); // la base n'accepte qu'un nombre limité de téléphones à la fois : on libère la place
}
function expirer() { const c = M.code; sortir('Il ne se passait plus rien\u00a0: la partie a été fermée.'); B.supprimerSalle(c).catch(noter); }
export const quitter = () => tenter(async () => {
  const { code, id, salle, solo } = M; if (solo) { memoire.ecrire('course', null); sortir(); return; }
  memoire.ecrire('place', null); onglet.ecrire('place', null); sortir();
  if (id) await Promise.race([B.quitter(code, id, salle).catch(noter), new Promise((r) => setTimeout(r, 1200))]);
});

// ---------- En solo ----------
// mode : 'course' contre les fantômes, ou 'chrono' contre son propre record.
export function lancerSolo() {
  const { mode, col } = P.choixSolo(); const p = pilote(); const joueurs = { moi: { ...p, nom: p.nom || 'Moi', arrivee: 1 } };
  if (mode === 'course') {
    const couleurs = J.melanger(COULEURS_JOUEURS.map((_, i) => i).filter((i) => i !== p.couleur));
    J.tirerFantomes(FANTOMES, [p.voiture]).forEach((f, i) => { joueurs[`f${i + 1}`] = { ...f, couleur: couleurs[i], arrivee: 2 + i }; });
  }
  const s = { solo: mode, cree: Date.now(), reglages: { col, police: mode === 'course' && M.police }, joueurs, presence: { moi: { c: { ici: true } } }, etat: { phase: 'salon', partie: 0, tour: 0, debut: 0 }, choix: {}, cotes: {} };
  s.etat = J.nouvelleCourse(s, Date.now()); jouerSolo(s);
}
export const reprendreSolo = () => { const s = soloRange(); if (s) jouerSolo({ ...s, etat: { ...s.etat, debut: Date.now() - (s.etat.intro || 0) - (s.etat.phase === 'recit' ? s.etat.duree : 0) } }); };
function jouerSolo(s) { oublier(); Object.assign(M, { solo: true, id: 'moi', salle: s }); if (location.hash === '#solo') installerDans('solo'); else { history.pushState(null, '', ici('solo')); Object.assign(M, { vue: null, but: null }); enHaut(); } rangerSolo(); garderAllume(); maj(); }
const rangerSolo = () => memoire.ecrire('course', M.salle);
function avancerSolo(suite) { const avant = M.salle.etat; M.salle = { ...M.salle, etat: suite }; surEtat(avant, suite); rangerSolo(); maj(); }

// ---------- Jouer ----------
// Ce que l'écran affiche, calculé d'un bloc.
export const heure = () => (M.solo ? Date.now() : B.serveur());
export function situation() {
  const s = M.salle; const t = heure(); const e = s.etat; const hote = J.hote(s, t);
  return { s, t, e, hote, jeSuisHote: hote === M.id, moi: s.joueurs[M.id], joueurs: J.actifs(s), presents: J.presents(s, t), col: J.colDe(e.phase === 'salon' ? s.reglages.col : e.col), pilote: e.pilotes?.[M.id] || null, cle: J.cleTour(e) };
}
const passer = (suite) => (M.solo ? suite && avancerSolo(suite) : tenter(async () => { if (suite) await B.avancer(M.code, M.salle.etat, suite); }));
const horloge = () => (M.solo ? Date.now() : B.HORLOGE);
export const lancer = () => passer((M.solo || J.presents(M.salle, heure()).length >= JOUEURS_MIN) && J.nouvelleCourse(M.salle, horloge())); // aussi pour la revanche
export const retourSalon = () => passer(J.retourSalon(M.salle.etat, horloge()));
export const regler = (plus) => { B.regler(M.code, { ...M.salle.reglages, ...plus }).catch(noter); if (plus.col) P.garderCol(plus.col); };
export const retirer = (id) => { dialogue(null); B.retirer(M.code, id, M.salle.etat.phase !== 'salon').catch(noter); };

export function basculerTurbo() { M.turbo = !M.turbo; maj(); }
export function choisir(allure) {
  const { s, e, cle } = situation(); if (e.phase !== 'choix' || !J.doitChoisir(s, M.id)) return; const choix = { allure, turbo: (M.turbo && allure !== 'raccourci' && e.pilotes[M.id].turbos > 0) || null };
  if (M.solo) { M.salle = { ...s, choix: { [cle]: { [M.id]: choix } } }; maj(); battre(); } else B.choisir(M.code, cle, M.id, choix).catch(noter);
}
export function prendreCote(cote) {
  const { s, e, cle } = situation(); if (e.phase !== 'duel' || !J.enDuel(e, M.id)) return;
  if (M.solo) { M.salle = { ...s, cotes: { [cle]: { [M.id]: cote } } }; maj(); battre(); } else B.prendreCote(M.code, cle, M.id, cote).catch(noter);
}
// En solo, un tap passe le récit : personne d'autre n'est en train de le lire.
export function passerRecit() { const e = M.salle?.etat; if (M.solo && (e.phase === 'recit' || e.phase === 'verdict') && Date.now() - e.debut > 700) { M.salle = { ...M.salle, etat: { ...e, debut: Date.now() - e.duree } }; battre(); } }

// ---------- Le battement ----------
// Quatre fois par seconde, et à chaque nouvelle : est-ce que la course doit avancer toute seule ?
// `du` et `depuis` mesurent des durées sur ce téléphone : son horloge peut être mal réglée, peu importe.
let du = 0; let enVol = false; let depuis = 0;
function battre() {
  const s = M.salle; if (!s || !enPlace()) return; const t = heure(); const e = s.etat;
  if (M.solo) { const suite = J.suivante(s, t, t); if (suite) avancerSolo(suite); return; }
  if (s.expire < t) return expirer();
  // Après une coupure, on laisse aux autres quatre secondes pour revenir avant de décider qu'ils sont partis.
  if (!B.connecte() || Date.now() - depuis < 4000 || enVol) return;
  const suite = J.suivante(s, t, B.HORLOGE); if (!suite) { du = 0; return; } du ||= Date.now();
  // L'hôte d'abord ; les autres ne prennent le relais que s'il ne réagit pas.
  if (Date.now() - du < 700 * Math.max(0, J.presents(s, t).findIndex((j) => j.id === M.id))) return;
  enVol = true; B.avancer(M.code, e, suite).catch(noter).finally(() => { enVol = false; du = 0; });
}

export function demarrer() {
  // La route a changé fin décembre 2026 : on monte, puis on redescend. Une course rangée avant ne se reprend pas, un record d'avant ne se compare pas. Les cols ouverts restent ouverts.
  if (memoire.lire('route') !== 2) { memoire.ecrire('course', null); memoire.ecrire('records', null); memoire.ecrire('route', 2); }
  B.surConnexion((oui) => { M.coupure = oui ? 0 : Date.now(); if (oui) depuis = Date.now(); maj(); });
  setInterval(battre, 250); document.addEventListener('click', garderAllume);
  let cache = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cache = Date.now(); return; }
    if (M.code && cache && Date.now() - cache > 15000) B.reconnecter(); garderAllume(); battre();
  });
  addEventListener('popstate', (ev) => {
    const c = codeAdresse(); const vue = ev.state?.vue || null; const but = ev.state?.but || null; const diese = location.hash.slice(1);
    if (enPlace() || M.solo) { // en course ou au salon, « retour » ne fait pas sortir par accident
      if (diese === lieu() && (!vue || (but === 'changer' && M.salle.etat.phase === 'salon'))) { Object.assign(M, { vue, but }); maj(); return; }
      if (c && c !== M.code) { chercher(c); return; }
      history.pushState(null, '', ici(lieu())); M.vue = null; dialogue('quitter'); return;
    }
    if (c) { if (c === M.code) { Object.assign(M, { vue: vue || 'pseudo', but: 'rejoindre' }); maj(); } else chercher(c); return; }
    if (M.code) { oublier(); fermeture = setTimeout(B.fermerBase, 2500); }
    Object.assign(M, { vue: vue || 'accueil', but, panne: null }); maj(); enHaut();
  });
  const c = codeAdresse();
  if (c) chercher(c); else if (location.hash === '#solo' && soloRange()) reprendreSolo(); else if (history.state?.vue && !location.hash) Object.assign(M, { vue: history.state.vue, but: history.state.but });
  else if (location.hash) history.replaceState(null, '', ici());
}

// L'écran reste allumé pendant la course, quand le téléphone le permet.
let verrou = null;
export async function garderAllume() {
  const voulu = !!M.id && !document.hidden; if (!voulu || (verrou && !verrou.released) || !navigator.wakeLock) return;
  try { verrou = await navigator.wakeLock.request('screen'); } catch { /* refusé : tant pis */ }
}

// Le temps réel : une salle est un petit arbre dans la Realtime Database, sous verdict/salles/CODE.
// Chaque téléphone écoute toute la salle et n'écrit que son morceau. verdict/activite/CODE rappelle quand la salle expire.
import { initializeApp } from 'firebase/app';
import {
  child, get, getDatabase, goOffline, goOnline, limitToFirst, onDisconnect, onValue, orderByValue, push, query, ref, remove, runTransaction, serverTimestamp, set, update
} from 'firebase/database';
import { BASES, CONFIG, RACINE } from './config.js';
import { MANCHES_DEFAUT, MAX_JOUEURS, OBJECTIONS, cle, estPresent, ranger, relire } from './jeu.js';
import { memoire } from './memoire.js';
import { memePseudo } from './textes.js';

export const VIE = 2 * 3600e3; // une salle où il ne se passe rien pendant deux heures est supprimée
export const VIE_FIN = 30 * 60e3; // et une demi-heure après le podium
export const LETTRES = 'BCDFGHJKLMNPRSTVXZ'; // sans voyelles ni lettres ambiguës : aucun code ne forme un mot
export const HORLOGE = serverTimestamp(); // l'heure du serveur, écrite par le serveur

// Refus attendus, à expliquer au joueur : reseau, absente, fermee, inconnue, pleine, pseudo.
export class Refus extends Error { constructor(code) { super(code); this.code = code; } }

let db = null; let decalage = 0; let enLigne = false; const veilleurs = new Set();
const noeud = (chemin) => ref(db, `${RACINE}/${chemin}`);
const auHasard = (alphabet, n) => Array.from(crypto.getRandomValues(new Uint32Array(n)), (x) => alphabet[x % alphabet.length]).join('');

export const serveur = () => Date.now() + decalage; // même heure sur tous les téléphones, quelle que soit leur horloge
export const connecte = () => enLigne;
export function surConnexion(f) { veilleurs.add(f); return () => veilleurs.delete(f); }

// ---------- Trouver la base ----------
const adresse = (base, chemin) => { const u = new URL(base); return `${u.origin}/${RACINE}/${chemin}.json${u.search}`; };
async function sonder(base) {
  const stop = new AbortController(); const minuterie = setTimeout(() => stop.abort(), 8000); const demander = (mode) => fetch(adresse(base, 'ouvert'), { mode, cache: 'no-store', signal: stop.signal });
  try {
    const { ok, status } = await demander('cors');
    return ok ? 'ok' : status === 401 || status === 403 ? 'fermee' : status === 404 ? 'absente' : 'reseau';
  } catch {
    // Réponse illisible. Soit le réseau manque, soit l'adresse répond sans l'autorisation (CORS) qu'une vraie base donne toujours aux navigateurs : on redemande sans chercher à lire.
    return await demander('no-cors').then(() => 'absente', () => 'reseau');
  } finally { clearTimeout(minuterie); }
}
// La première base qui répond ; sinon, la raison la plus parlante : règles pas publiées, base pas créée, ou pas de réseau.
export async function trouverBase(bases = BASES) {
  const avis = [];
  try { return await Promise.any(bases.map(async (b) => { const r = await sonder(b); avis.push(r); if (r !== 'ok') throw new Refus(r); return b; })); } catch { /* aucune ne convient */ }
  throw new Refus(avis.includes('fermee') ? 'fermee' : avis.includes('absente') ? 'absente' : 'reseau');
}
// Sur la machine de développement seulement : ?emulateur=9000
export function emulateur() {
  if (typeof location === 'undefined' || !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return null;
  const port = new URLSearchParams(location.search).get('emulateur');
  return /^\d{2,5}$/.test(port || '') ? `http://127.0.0.1:${port}?ns=liste-courses-867a9-default-rtdb` : null;
}

export async function ouvrirBase(imposee = emulateur()) {
  if (!db) {
    const connue = memoire.lire('base'); const base = imposee || (BASES.includes(connue) ? connue : await trouverBase());
    if (!imposee) memoire.ecrire('base', base);
    db = getDatabase(initializeApp({ ...CONFIG, databaseURL: base }), base);
    onValue(ref(db, '.info/serverTimeOffset'), (s) => { decalage = s.val() || 0; });
    onValue(ref(db, '.info/connected'), (s) => { enLigne = !!s.val(); veilleurs.forEach((f) => f(enLigne)); });
  } else goOnline(db);
  if (enLigne) return;
  await new Promise((ok, non) => {
    const minuterie = setTimeout(async () => { stop(); if (!imposee) memoire.ecrire('base', null); non(await trouverBase(imposee ? [imposee] : BASES).then(() => new Refus('reseau'), (e) => e)); }, 12000);
    const stop = surConnexion((oui) => { if (oui) { clearTimeout(minuterie); stop(); ok(); } });
  });
}
export const fermerBase = () => { if (db) goOffline(db); };
// Au réveil d'un téléphone, la connexion peut être morte sans le savoir : on en refait une neuve.
export const reconnecter = () => { if (db) { goOffline(db); goOnline(db); } };

// ---------- Salles ----------
const salleNeuve = (id, joueur, expire, manches) => ({
  cree: HORLOGE, expire, reglages: { manches }, etat: { phase: 'salon', partie: 0, manche: 0, coup: 0, debut: HORLOGE }, joueurs: { [id]: joueur }
});
const nouveauCode = () => { for (;;) { const c = auHasard(LETTRES, 4); if (!/FDP|NTM|PTN|KKK|SS|TG|PD/.test(c)) return c; } };
export async function creerSalle(nom, couleur, manches = MANCHES_DEFAUT) {
  for (let essai = 1; ; essai++) {
    const code = nouveauCode(); const id = 'j' + auHasard('abcdefghijklmnopqrstuvwxyz0123456789', 7); const expire = serveur() + VIE;
    try {
      if ((await get(noeud(`salles/${code}/cree`))).exists()) continue; // déjà pris : un autre
      await update(ref(db, RACINE), { [`salles/${code}`]: salleNeuve(id, { nom, couleur, arrivee: HORLOGE }, expire, manches), [`activite/${code}`]: expire });
      balayer().catch(() => {});
      return { code, id };
    } catch (e) { if (essai >= 4) throw /permission/i.test(e.message) ? new Refus('fermee') : e; }
  }
}
export const suivreSalle = (code, f, erreur) => onValue(noeud('salles/' + code), (s) => { const v = s.val(); f(v && { ...v, etat: relire(v.etat) }); }, erreur);

// Entrer dans une salle. `place` : le joueur que ce téléphone était déjà dans cette salle.
// Un pseudo déjà pris est refusé, sauf si son téléphone a disparu : c'est la même personne qui revient, elle reprend sa place et ses points.
export async function rejoindre(code, salle, { nom, couleur, place }) {
  let id = null; let refus = null; const neuf = 'j' + auHasard('abcdefghijklmnopqrstuvwxyz0123456789', 7);
  const r = await runTransaction(noeud(`salles/${code}/joueurs`), (liste) => {
    id = refus = null; if (!liste) { refus = 'inconnue'; return undefined; }
    const tous = Object.entries(liste); const pris = (x) => !liste[x].parti && estPresent(salle, x, serveur());
    const meme = tous.find(([x, j]) => x !== place && memePseudo(j.nom, nom) && !j.parti) || tous.find(([x, j]) => x !== place && memePseudo(j.nom, nom));
    if (place && liste[place]) { if (meme && !meme[1].parti) { refus = 'pseudo'; return undefined; } id = place; } else if (meme) { if (pris(meme[0])) { refus = 'pseudo'; return undefined; } id = meme[0]; } else id = neuf;
    const autres = tous.filter(([x, j]) => x !== id && !j.parti);
    if (autres.length >= MAX_JOUEURS) { refus = 'pleine'; return undefined; }
    const prises = new Set(autres.map(([, j]) => j.couleur));
    const c = prises.has(couleur) ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].find((x) => !prises.has(x)) : couleur;
    return { ...liste, [id]: { nom, couleur: c, arrivee: liste[id]?.arrivee || HORLOGE } };
  }, { applyLocally: false });
  if (refus || !r.committed) throw new Refus(refus || 'inconnue');
  prolonger(code); return id;
}

// Dire « je suis là » : la base efface elle-même la connexion quand le téléphone disparaît, et note l'heure.
export function seSignaler(code, id) {
  const moi = noeud(`salles/${code}/presence/${id}`); let connexion = null; let fini = false;
  const stop = onValue(ref(db, '.info/connected'), (s) => {
    if (!s.val() || fini) return;
    const c = connexion = push(child(moi, 'c'));
    onDisconnect(c).remove(); onDisconnect(child(moi, 'vu')).set(HORLOGE); set(c, true).catch(() => { /* salle fermée entre-temps */ });
  });
  return async () => { fini = true; stop(); if (connexion) { onDisconnect(connexion).cancel(); onDisconnect(child(moi, 'vu')).cancel(); await remove(moi).catch(() => {}); } };
}

// Le nombre de manches, choisi à la création ; l'hôte peut encore le changer au salon.
export const regler = (code, reglages) => { prolonger(code); return set(noeud(`salles/${code}/reglages`), reglages); };
export function prolonger(code, duree = VIE) {
  const expire = serveur() + duree;
  return update(ref(db, RACINE), { [`salles/${code}/expire`]: expire, [`activite/${code}`]: expire }).catch(() => {});
}

// Jouer un coup. Plusieurs téléphones peuvent écrire en même temps : un seul gagne, car la suite ne s'écrit que si la partie en est toujours au même coup.
export async function avancer(code, depuis, suite) {
  const r = await runTransaction(noeud(`salles/${code}/etat`), (e) => (e && e.phase === depuis.phase && e.partie === depuis.partie && e.coup === depuis.coup ? ranger(suite) : undefined), { applyLocally: false });
  if (r.committed) prolonger(code, suite.phase === 'podium' ? VIE_FIN : VIE);
  return r.committed;
}

// Voter : une seule fois par manche, et seulement pendant le vote (les règles de la base y veillent).
export const voter = (code, e, id, v) => set(noeud(`salles/${code}/votes/${id}`), { cle: cle(e), v });
// « Objection ! » : tous les téléphones écoutent ce nœud. Le juge n'y a droit que deux fois par manche.
export async function objecter(code, e) {
  const r = await runTransaction(noeud(`salles/${code}/objection`), (o) => { const n = o?.cle === cle(e) ? o.n + 1 : 1; return n > OBJECTIONS ? undefined : { cle: cle(e), n, quand: HORLOGE }; }, { applyLocally: false });
  return r.committed;
}

// ---------- Partir, nettoyer ----------
export const supprimerSalle = (code) => update(ref(db, RACINE), { [`salles/${code}`]: null, [`activite/${code}`]: null });
// Au salon, un joueur qui part disparaît. En cours de partie, son nom reste jusqu'à la fin : il peut revenir.
export const retirer = (code, id, enJeu) => (enJeu ? set(noeud(`salles/${code}/joueurs/${id}/parti`), true) : remove(noeud(`salles/${code}/joueurs/${id}`))).then(() => remove(noeud(`salles/${code}/presence/${id}`)));
export async function quitter(code, id, salle) {
  const reste = Object.entries(salle?.joueurs || {}).some(([x, j]) => x !== id && !j.parti);
  if (reste) return retirer(code, id, salle.etat.phase !== 'salon');
  await remove(noeud(`salles/${code}/joueurs`)); await supprimerSalle(code); // le dernier éteint la lumière
}
// Chaque nouvelle salle fait le ménage des anciennes : la base ne montre qu'une salle à la fois, celle qui expire la première.
export async function balayer(max = 40) {
  for (let n = 0; n < max; n++) {
    const s = await get(query(noeud('activite'), orderByValue(), limitToFirst(1))); const [[code, expire] = []] = Object.entries(s.val() || {});
    if (!code || expire > serveur() - 2000) return n;
    await supprimerSalle(code);
  }
  return max;
}

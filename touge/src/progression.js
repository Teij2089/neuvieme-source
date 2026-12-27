// La progression : courses gagnées, cols débloqués, records. Tout reste dans le téléphone du joueur, rien ne part dans la base.
import { COLS } from '../donnees/cols.js';
import { classement, colDe, ligne } from './jeu.js';
import { memoire } from './memoire.js';

export const victoires = () => memoire.lire('victoires') || 0;
export const ouvert = (col, n = victoires()) => n >= col.victoires;
// Les cols où l'on a gagné au moins une fois : quand ils y sont tous, la voiture mystère s'ouvre, et elle le reste.
export const colsGagnes = () => (memoire.lire('gagnes') || []).filter((id) => COLS.some((c) => c.id === id));
export const mystereOuvert = () => memoire.lire('mystere') === true;
export const records = () => memoire.lire('records') || {}; // { galibier: { tours: 17, voiture: 'tanuki' } }

// Ce que le joueur a coupé dans les réglages. Au départ, tout est allumé.
export const envies = () => ({ vibration: true, bulles: true, ...memoire.lire('envies') });
export const garderEnvies = (plus) => memoire.ecrire('envies', { ...envies(), ...plus });

// Le dernier col choisi, s'il est ouvert ; sinon, le plus haut de ceux qui le sont.
export function colChoisi() { const c = COLS.find((x) => x.id === memoire.lire('col')); return (c && ouvert(c) ? c : COLS[0]).id; }
export const garderCol = (id) => memoire.ecrire('col', id);
export const choixSolo = () => ({ mode: memoire.lire('mode') === 'chrono' ? 'chrono' : 'course', col: colChoisi() });
export const garderMode = (mode) => memoire.ecrire('mode', mode);

// À l'arrivée : une victoire de plus ? un col débloqué ? un record battu ? `cle` évite de compter deux fois la même course si la page se recharge.
export function retenirCourse(salle, moi, cle) {
  const deja = memoire.lire('bilan'); if (deja?.cle === cle) return deja;
  const l = classement(salle); const j = l.find((x) => x.id === moi); if (!j) return null;
  const bilan = { cle, rang: j.rang }; const avant = victoires();
  if (salle.solo !== 'chrono' && j.gagne && Object.keys(salle.etat.pilotes).length > 1) {
    memoire.ecrire('victoires', avant + 1); bilan.victoire = avant + 1;
    const nouveau = COLS.find((c) => !ouvert(c, avant) && ouvert(c, avant + 1)); if (nouveau) bilan.debloque = nouveau.id;
    const cols = [...new Set([...colsGagnes(), salle.etat.col])]; memoire.ecrire('gagnes', cols); if (!mystereOuvert() && COLS.every((c) => cols.includes(c.id))) { memoire.ecrire('mystere', true); bilan.mystere = true; }
  }
  if (j.fini && !salle.etat.police && j.pos >= ligne(colDe(salle.etat.col))) { // en mode police, on ne part pas de la grille : pas de record. Sinon, seul un pilote qui a franchi la ligne a un temps
    const r = records(); const ancien = r[salle.etat.col]?.tours || null; bilan.tours = j.fini; bilan.ancien = ancien;
    if (!ancien || j.fini < ancien) { memoire.ecrire('records', { ...r, [salle.etat.col]: { tours: j.fini, voiture: j.voiture } }); bilan.record = true; }
  }
  memoire.ecrire('bilan', bilan); return bilan;
}
export const bilan = (cle) => { const b = memoire.lire('bilan'); return b?.cle === cle ? b : null; };

// Textes saisis par les joueurs : compter les mots, mettre en forme, comparer deux pseudos.

export const MAX_MOTS = 12;
export const MAX_LETTRES = 140;
export const MAX_PSEUDO = 14;

// Un mot, c'est ce qui se trouve entre deux espaces : « l'oreille » compte pour un, comme dans les cartes officielles.
// La ponctuation toute seule (« ! », « : ») ne compte pas.
export function compterMots(texte) {
  return String(texte || '').split(/\s+/).filter((m) => /[\p{L}\p{N}]/u.test(m)).length;
}

export const nettoyer = (texte) => String(texte || '').replace(/\s+/g, ' ').trim();

// Peut-on envoyer cette définition ? Entre 1 et 12 mots.
export function definitionValable(texte) {
  const t = nettoyer(texte); const n = compterMots(t);
  return n >= 1 && n <= MAX_MOTS && t.length <= MAX_LETTRES;
}

// Même présentation pour toutes les définitions, officielle comprise : majuscule au début, point à la fin, mêmes apostrophes.
// Sans cela, une majuscule oubliée suffirait à trahir une fausse définition.
export function mettreEnForme(texte) {
  let t = nettoyer(texte).replace(/['’‘´`]/g, '’').replace(/\.{3,}/g, '…');
  t = t.replace(/^([«"“(\s]*)(\p{Ll})/u, (_, avant, l) => avant + l.toLocaleUpperCase('fr'));
  t = t.replace(/\s*([!?;:»])/g, (_, s) => '\u00a0' + s).replace(/«\s*/g, '«\u00a0').replace(/([!?])\u00a0(?=[!?])/g, '$1');
  if (/[\p{L}\p{N})»"”%€]$/u.test(t)) t += '.';
  return t.trim();
}

const sansAccent = (s) => nettoyer(s).normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr');
export const memePseudo = (a, b) => sansAccent(a) === sansAccent(b);
export const memeTexte = (a, b) => { const mots = (s) => sansAccent(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean).join(' '); return mots(a) === mots(b); };
export const nettoyerPseudo = (s) => [...nettoyer(s)].slice(0, MAX_PSEUDO).join('').trim();
export const initiale = (nom) => ([...nettoyer(nom)][0] || '?').toLocaleUpperCase('fr');

// « Léa », « Léa et Tom », « Léa, Tom et Zoé »
export function enumerer(noms) {
  if (noms.length < 2) return noms.join('');
  return noms.slice(0, -1).join(', ') + ' et ' + noms[noms.length - 1];
}
export const pluriel = (n, mot, mots = mot + 's') => `${n}\u00a0${n > 1 ? mots : mot}`;

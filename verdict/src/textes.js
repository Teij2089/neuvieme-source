// Les pseudos et les petites phrases.

export const MAX_PSEUDO = 14;

export const nettoyer = (texte) => String(texte || '').replace(/\s+/g, ' ').trim();

const sansAccent = (s) => nettoyer(s).normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr');
export const memePseudo = (a, b) => sansAccent(a) === sansAccent(b);
export const nettoyerPseudo = (s) => [...nettoyer(s)].slice(0, MAX_PSEUDO).join('').trim();
export const initiale = (nom) => ([...nettoyer(nom)][0] || '?').toLocaleUpperCase('fr');

// « Léa », « Léa et Tom », « Léa, Tom et Zoé »
export function enumerer(noms) {
  if (noms.length < 2) return noms.join('');
  return noms.slice(0, -1).join(', ') + ' et ' + noms[noms.length - 1];
}
export const pluriel = (n, mot, mots = mot + 's') => `${n}\u00a0${n > 1 ? mots : mot}`;

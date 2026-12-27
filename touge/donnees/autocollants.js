// LES AUTOCOLLANTS qu'on peut coller sur sa voiture. Un seul à la fois, posé sur le capot et sur les deux flancs. Pour l'œil seulement.
//
// Pour en ajouter un, copier une ligne et changer :
//   id     : un mot sans accent ni espace, unique
//   nom    : son nom, 14 lettres au plus
//   lettre : une seule lettre, de b à r, différente des autres. Elle voyage avec le nom de la voiture : ne plus la changer ensuite
//   traces : les formes, du dessous au dessus, dans un carré de 24 sur 24. { d: le tracé, fond: la couleur }. Lignes droites et courbes C, en coordonnées absolues : M L C Z seulement
export const AUTOCOLLANTS = [
  { id: 'eclair', nom: 'Éclair', lettre: 'b', traces: [{ d: 'M14 1L4 14L11 14L9 23L20 9L13 9Z', fond: '#ffd21f' }] },
  { id: 'etoile', nom: 'Étoile', lettre: 'c', traces: [{ d: 'M12 1L15 9L23.5 9.300L16.800 14.500L19.200 22.800L12 18L4.800 22.800L7.200 14.500L0.500 9.300L9 9Z', fond: '#ffffff' }] },
  { id: 'flammes', nom: 'Flammes', lettre: 'd', traces: [{ d: 'M0 22C0 12 6 13 5 4C10 8 9 12 11 12C13 10 12 6 14 1C19 7 16 13 19 13C21 12 21 10 22 8C25 14 24 22 20 22Z', fond: '#ff7a1a' }, { d: 'M4 22C4 16 8 17 8 13C11 15 10 18 13 17C15 15 14 13 15 11C19 15 19 22 16 22Z', fond: '#ffd21f' }] },
  { id: 'damier', nom: 'Damier', lettre: 'e', traces: [{ d: 'M1 3L23 3L23 21L1 21Z', fond: '#ffffff' }, { d: 'M1 3L6.500 3L6.500 9L1 9ZM12 3L17.500 3L17.500 9L12 9ZM6.500 9L12 9L12 15L6.500 15ZM17.500 9L23 9L23 15L17.500 15ZM1 15L6.500 15L6.500 21L1 21ZM12 15L17.500 15L17.500 21L12 21Z', fond: '#17191d' }] },
  { id: 'coeur', nom: 'Cœur', lettre: 'f', traces: [{ d: 'M12 22C-2 12 1 2 7 2C10 2 12 5 12 7C12 5 14 2 17 2C23 2 26 12 12 22Z', fond: '#ff4f7b' }] },
  { id: 'sourire', nom: 'Sourire', lettre: 'g', traces: [{ d: 'M12 1C27 1 27 23 12 23C-3 23 -3 1 12 1Z', fond: '#ffd21f' }, { d: 'M7 7L10 7L10 11L7 11ZM14 7L17 7L17 11L14 11ZM5 14L19 14C17 21 7 21 5 14Z', fond: '#17191d' }] },
  { id: 'sommet', nom: 'Sommet', lettre: 'h', traces: [{ d: 'M12 0C28 0 28 24 12 24C-4 24 -4 0 12 0Z', fond: '#ffffff' }, { d: 'M2 19L9 6L13.500 12L16.500 9L22 19Z', fond: '#2f6fb5' }, { d: 'M9 6L11.600 9.500L9.800 11.500L8.500 10L6.800 10.500Z', fond: '#ffffff' }] },
  { id: 'griffes', nom: 'Griffes', lettre: 'i', traces: [{ d: 'M7 1L9 2L4 22L2 23ZM14 1L16 2L11 22L9 23ZM21 1L23 2L18 22L16 23Z', fond: '#17191d' }] },
  { id: 'patte', nom: 'Patte', lettre: 'j', traces: [{ d: 'M12 11C17 11 21 21 16 22C13 22 11 22 8 22C3 21 7 11 12 11ZM2 7C6 5 8 13 5 13C2 13 0 9 2 7ZM22 7C18 5 16 13 19 13C22 13 24 9 22 7ZM8 1C12 1 11 9 9 9C6 9 5 2 8 1ZM16 1C12 1 13 9 15 9C18 9 19 2 16 1Z', fond: '#ffffff' }] },
  { id: 'soleil', nom: 'Soleil levant', lettre: 'k', traces: [{ d: 'M1 3L23 3L23 21L1 21Z', fond: '#ffffff' }, { d: 'M12 5.500C20.500 5.500 20.500 18.500 12 18.500C3.500 18.500 3.500 5.500 12 5.500Z', fond: '#e5352c' }] },
  { id: 'fantome', nom: 'Fantôme', lettre: 'l', traces: [{ d: 'M3 23L3 11C3 -2 21 -2 21 11L21 23L17 19L14 23L12 20L10 23L7 19Z', fond: '#ffffff' }, { d: 'M7 8L10 8L10 13L7 13ZM14 8L17 8L17 13L14 13Z', fond: '#17191d' }] }
];

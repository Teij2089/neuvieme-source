// L'équipage de l'Alcyon, en figurines : la même définition sert partout
// (bureau, téléphone, plateforme, reconstitution, film, portraits). Aucun texte d'enquête ici : ce fichier est public.
const B = { base: 'round', baseColor: '#6d7b86' }; // socle d'acier peint : on est en mer
export const GENS = {
  s1: { ...B, coat: '#c8562a', hair: 'bob', hairC: '#8b8d92', skin: 'rose', legs: '#27313f', scarf: '#22344f', glasses: '#2b2b2e', prop: 'folder' },
  s2: { ...B, coat: '#2c4a72', hair: 'short', hairC: '#8c857a', skin: 'clair', moustache: '#8c857a', hat: 'cap', hatC: '#1f3350', legs: '#2a2f38', scarf: '#a83a2c', prop: 'keys', build: 1.12 },
  s3: { ...B, coat: '#edf1ee', coat2: '#2f8f86', hair: 'updo', hairC: '#17110e', skin: 'brun', legs: '#2f5f66', scarf: '#e3a72f', prop: 'bag' },
  s4: { ...B, coat: '#d9a51e', hair: 'short', hairC: '#33261c', skin: 'clair', beard: '#33261c', hat: 'beanie', hatC: '#35604a', legs: '#39424c', scarf: '#35604a', build: 1.24 },
  s5: { ...B, coat: '#7fa6bd', hair: 'braid', hairC: '#dcab4a', skin: 'rose', skirt: true, apron: '#f6f3ea', scarf: '#c8453a', boots: '#b98a4f' },
  s6: { ...B, coat: '#3f7a72', hair: 'curly', hairC: '#b0502a', skin: 'pale', legs: '#33415a', scarf: '#efe6d2', glasses: '#7a4a2a', short: true },
  s7: { ...B, coat: '#e9e5da', coat2: '#3f9a78', hair: 'messy', hairC: '#1b1512', skin: 'mat', legs: '#d9d4c6', prop: 'brush', scarf: '#3f9a78', short: true, build: 0.94 },
  abel: { ...B, coat: '#ecc02c', hair: 'crown', hairC: '#efeae0', skin: 'rose', beard: '#efeae0', legs: '#23262b', boots: '#141414', scarf: '#23324a', prop: 'lantern' },
  prigent: { base: 'square', baseColor: '#6d7b86', coat: '#27374f', hair: 'short', hairC: '#c69a58', skin: 'rose', hat: 'cap', hatC: '#27374f', scarf: '#e9e4da', build: 0.96 },
  vauthier: { base: 'square', coat: '#1f2d46', hair: 'updo', hairC: '#7a4a2a', skin: 'clair', scarf: '#1f2d46' },
  malzac: { base: 'round', coat: '#dfe8ea', coat2: '#3d6d72', hair: 'crown', hairC: '#8d8d88', skin: 'clair', glasses: '#333', beard: '#a5a198', build: 1.1 },
  dargent: { base: 'round', coat: '#eef2f2', coat2: '#2f5f86', hair: 'bun', hairC: '#2a1c14', skin: 'brun', glasses: '#2f5f86' },
  marzin: { ...B, coat: '#1d2b40', hair: 'crown', hairC: '#d8d4ca', skin: 'rose', beard: '#d8d4ca', hat: 'cap', hatC: '#101a2a', prop: 'cane', build: 1.08 },
  delobel: { base: 'square', coat: '#4a4f58', hair: 'short', hairC: '#6b5a48', skin: 'pale', glasses: '#8a8f98', scarf: '#8fa3b8', prop: 'folder' },
  mariepaule: { base: 'round', coat: '#8a5a86', hair: 'bun', hairC: '#a49c90', skin: 'clair', skirt: true, scarf: '#efe2c8', apron: '#f2ead8' },
  ange: { base: 'round', coat: '#8c3b2a', hair: 'short', hairC: '#1b1512', skin: 'mat', beard: '#1b1512', scarf: '#d8c79a' },
  jelena: { base: 'round', coat: '#e07a9a', hair: 'braid', hairC: '#4a3524', skin: 'clair', short: true, legs: '#4a5f8a', scarf: '#f4d35e' },
  plouvier: { base: 'square', coat: '#17171b', hair: 'crown', hairC: '#c9c4ba', skin: 'clair', glasses: '#c79a3c', scarf: '#f4f1ea', build: 1.12 },
  maubert: { base: 'round', coat: '#2f6f86', hair: 'bob', hairC: '#6a3a22', skin: 'mat', scarf: '#f0ede4' },
  delattre: { base: 'round', coat: '#7a5a3a', hair: 'crown', hairC: '#dcd8ce', skin: 'clair', glasses: '#4a3a2a', apron: '#5a4330', moustache: '#dcd8ce' },
  lestienne: { base: 'round', coat: '#2f6b62', hair: 'updo', hairC: '#8a4a2a', skin: 'rose', scarf: '#f0d9a0', apron: '#33434a', prop: 'keys' },
  pilote: { base: 'square', coat: '#c8502a', hair: 'short', hairC: '#3a2a20', skin: 'mat', glasses: '#1c2226', scarf: '#22303c', prop: 'folder' },
  procureur: { base: 'square', coat: '#2a2430', hair: 'short', hairC: '#3a3a3c', skin: 'brun', glasses: '#222', scarf: '#e9e4da' }
};

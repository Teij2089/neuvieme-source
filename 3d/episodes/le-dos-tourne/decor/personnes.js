// Les gens du Comptoir Saint-Éloi, en figurines : la même définition sert partout
// (bureau, téléphone, maquette, reconstitution, film, portraits). Aucun texte d'enquête ici : ce fichier est public.
const B = { base: 'round', baseColor: '#b98d45' }; // socle de laiton : on est à la banque
export const GENS = {
  s1: { ...B, coat: '#6d2a46', hair: 'updo', hairC: '#5a3524', skin: 'clair', skirt: true, scarf: '#efe2c8', prop: 'folder' },
  s2: { ...B, coat: '#5d7148', coat2: '#3f4f31', hair: 'crown', hairC: '#c9c2b4', skin: 'rose', moustache: '#c9c2b4', glasses: '#7a4a22', legs: '#4a4238', scarf: '#c89a3a', build: 1.13 },
  s3: { ...B, coat: '#8f969c', coat2: '#5f666c', hair: 'curly', hairC: '#15110e', skin: 'brun', legs: '#2d5f9a', scarf: '#2d6fb5', prop: 'camera', build: 0.93 },
  s4: { ...B, coat: '#33547e', hair: 'messy', hairC: '#2a1f18', skin: 'mat', beard: '#2a1f18', apron: '#7a5633', legs: '#3a3f48', prop: 'keys', build: 1.06 },
  s5: { ...B, coat: '#9a86b8', hair: 'bun', hairC: '#f0ece4', skin: 'pale', glasses: '#8a8f98', skirt: true, scarf: '#f3e3a6', prop: 'cane', build: 0.9 },
  s6: { ...B, coat: '#d9603f', hair: 'long', hairC: '#1a1310', skin: 'mat', skirt: true, scarf: '#f2e6cf' },
  s7: { ...B, coat: '#59606b', coat2: '#2e333b', hair: 'short', hairC: '#6b4a30', skin: 'pale', legs: '#2e333b', scarf: '#7fa6c8', prop: 'bag', build: 0.95 },
  edmee: { ...B, coat: '#1f6b57', coat2: '#134437', hair: 'bob', hairC: '#cfcac0', skin: 'rose', glasses: '#c8332e', skirt: true, scarf: '#efe2c8', prop: 'keys' },
  lafourcade: { base: 'square', baseColor: '#b98d45', coat: '#27374f', hair: 'braid', hairC: '#a5582c', skin: 'rose', hat: 'cap', hatC: '#27374f', scarf: '#e9e4da', prop: 'folder', build: 1.02 },
  vauthier: { base: 'square', coat: '#1f2d46', hair: 'updo', hairC: '#7a4a2a', skin: 'clair', scarf: '#1f2d46' },
  malzac: { base: 'round', coat: '#dfe8ea', coat2: '#3d6d72', hair: 'crown', hairC: '#8d8d88', skin: 'clair', glasses: '#333', beard: '#a5a198', build: 1.1 },
  dargent: { base: 'round', coat: '#eef2f2', coat2: '#2f5f86', hair: 'bun', hairC: '#2a1c14', skin: 'brun', glasses: '#2f5f86' },
  maubert: { base: 'round', coat: '#2f6f86', hair: 'bob', hairC: '#6a3a22', skin: 'mat', scarf: '#f0ede4' },
  procureur: { base: 'square', coat: '#2a2430', hair: 'short', hairC: '#3a3a3c', skin: 'brun', glasses: '#222', scarf: '#e9e4da' },
  berthier: { base: 'square', coat: '#17171b', hair: 'crown', hairC: '#8a6a4a', skin: 'rose', moustache: '#8a6a4a', scarf: '#f4f1ea', prop: 'folder', build: 1.1 },
  aissata: { base: 'round', coat: '#e0a52e', hair: 'updo', hairC: '#17110e', skin: 'brun', scarf: '#2f6f62', short: true, legs: '#2f3f5a' },
  lucienne: { base: 'round', coat: '#a14a3a', hair: 'bun', hairC: '#a49c90', skin: 'mat', skirt: true, apron: '#f2ead8', scarf: '#d8c79a' },
  pauline: { base: 'round', coat: '#4f8f86', hair: 'bob', hairC: '#7a4a2a', skin: 'rose', scarf: '#f4d9a0', short: true, legs: '#3a4a66' },
  gaston: { base: 'round', coat: '#2b2b30', hair: 'short', hairC: '#7a746a', skin: 'mat', moustache: '#7a746a', apron: '#f4f1ea', build: 1.16 },
  santos: { base: 'round', coat: '#7a6a3a', hair: 'messy', hairC: '#4a3524', skin: 'clair', glasses: '#2b2b2e', scarf: '#b8442e', prop: 'camera' },
  lilas: { base: 'round', coat: '#7fae5a', hair: 'long', hairC: '#c98a3a', skin: 'pale', apron: '#3f6f52', skirt: true },
  samir: { base: 'round', coat: '#2f8fb5', hair: 'short', hairC: '#17110e', skin: 'brun', beard: '#17110e', hat: 'beanie', hatC: '#e0a52e', legs: '#3a4a66' },
  kenza: { base: 'round', coat: '#eef2f2', coat2: '#8fb5c8', hair: 'braid', hairC: '#1f1612', skin: 'mat', legs: '#8fb5c8', short: true },
  valois: { base: 'round', coat: '#f2efe6', hair: 'updo', hairC: '#b0502a', skin: 'rose', apron: '#e9dcc0', scarf: '#c8553a', build: 1.08 },
  suzanne: { base: 'round', coat: '#4a4f8a', hair: 'bob', hairC: '#e9e5dc', skin: 'pale', glasses: '#c79a3c', skirt: true, prop: 'cane' },
  rossignol: { base: 'round', coat: '#6d2a46', hair: 'bun', hairC: '#e9e5dc', skin: 'clair', glasses: '#c79a3c', skirt: true, scarf: '#d8c7d8', prop: 'cane' },
  haddou: { base: 'round', coat: '#3f7fa6', hair: 'short', hairC: '#1f1a17', skin: 'mat', glasses: '#c79a3c', beard: '#1f1a17', legs: '#33404f' },
  vanier: { base: 'round', coat: '#7c4f34', hair: 'crown', hairC: '#d8d2c6', skin: 'clair', glasses: '#c79a3c', apron: '#3f4a55', build: 1.05 }
};

// Les gens du château de Vireval, en figurines : la même définition sert partout
// (bureau, téléphone, maquette, reconstitution, film, portraits). « plus » : le morceau de costume ajouté dans les décors.
// Aucun texte d'enquête ici : ce fichier est public.
const B = { base: 'hex', baseColor: '#8f8574' }; // socle de pierre : on est au château
export const GENS = {
  s1: { ...B, coat: '#8a2233', coat2: '#d9b25f', hair: 'short', hairC: '#6b4a30', skin: 'clair', beard: '#6b4a30', legs: '#3a2a3a', scarf: '#efe2c8', button: '#f0c860', build: 1.04, plus: 'couronne' },
  s2: { ...B, coat: '#4f7a4a', coat2: '#2f4f2f', hair: 'braid', hairC: '#c98a3a', skin: 'pale', legs: '#5a4632', gloves: '#7a4a24', scarf: '#d8c79a', short: true, build: 0.92, plus: 'gant' },
  s3: { ...B, coat: '#4a4f58', coat2: '#2e3238', hair: 'curly', hairC: '#17110e', skin: 'brun', apron: '#7a4e2c', legs: '#3a3530', scarf: '#d9603f', build: 1.05 },
  s4: { ...B, coat: '#23262c', coat2: '#8f969c', hair: 'short', hairC: '#2a1f18', skin: 'mat', legs: '#23262c', button: '#c9ced2', build: 1.14 },
  s5: { ...B, coat: '#2f6f86', coat2: '#1d4656', hair: 'messy', hairC: '#3a2a20', skin: 'rose', legs: '#4a4238', scarf: '#e0b04a', build: 1.02, plus: 'capuche' },
  s6: { ...B, coat: '#7b4a8f', coat2: '#4d2c5c', hair: 'updo', hairC: '#b9b2a6', skin: 'clair', glasses: '#c79a3c', skirt: true, scarf: '#f0e6cf', plus: 'hennin' },
  s7: { ...B, coat: '#7a6248', coat2: '#4f3f2e', hair: 'crown', hairC: '#d8d2c6', skin: 'mat', skirt: true, build: 1.06, plus: 'bure' },
  aliette: { ...B, coat: '#c9812f', coat2: '#8a5218', hair: 'bob', hairC: '#e2ddd2', skin: 'rose', skirt: true, scarf: '#2f6f62', prop: 'lantern', build: 0.94 },
  chevalier: { base: 'hex', baseColor: '#8f8574', coat: '#a9b1b6', coat2: '#7d868c', hair: 'bald', skin: '#a9b1b6', legs: '#8f979c', boots: '#6f777c', gloves: '#8f979c', button: '#e9eef0', build: 1.16, plus: 'heaume' },
  quillard: { base: 'square', baseColor: '#8f8574', coat: '#c8332e', coat2: '#e0b04a', hair: 'bob', hairC: '#3a2a20', skin: 'rose', legs: '#2f7a4a', short: true, button: '#f0c860', build: 1.02, plus: 'grelots' },
  vauthier: { base: 'square', coat: '#1f2d46', hair: 'updo', hairC: '#7a4a2a', skin: 'clair', scarf: '#1f2d46' },
  malzac: { base: 'round', coat: '#dfe8ea', coat2: '#3d6d72', hair: 'crown', hairC: '#8d8d88', skin: 'clair', glasses: '#333', beard: '#a5a198', build: 1.1 },
  dargent: { base: 'round', coat: '#eef2f2', coat2: '#2f5f86', hair: 'bun', hairC: '#2a1c14', skin: 'brun', glasses: '#2f5f86' },
  maubert: { base: 'round', coat: '#2f6f86', hair: 'bob', hairC: '#6a3a22', skin: 'mat', scarf: '#f0ede4' },
  procureur: { base: 'square', coat: '#2a2430', hair: 'short', hairC: '#3a3a3c', skin: 'brun', glasses: '#222', scarf: '#e9e4da' },
  garance: { base: 'square', coat: '#17171b', hair: 'messy', hairC: '#c9c2b4', skin: 'pale', glasses: '#7a4a22', scarf: '#f4f1ea', prop: 'folder', build: 0.96 },
  violette: { base: 'round', coat: '#8f6fc0', hair: 'braid', hairC: '#7a4a2a', skin: 'rose', skirt: true, ribbon: '#f7f3e6', build: 0.86 },
  perrin: { base: 'round', coat: '#5a7fa8', hair: 'long', hairC: '#7a4a2a', skin: 'rose', skirt: true, scarf: '#efe2c8' },
  lou: { base: 'round', coat: '#e0a52e', hair: 'short', hairC: '#17110e', skin: 'brun', legs: '#33404f', short: true, prop: 'camera', build: 0.95 },
  coste: { base: 'round', coat: '#f2efe6', coat2: '#c8332e', hair: 'bun', hairC: '#5a3524', skin: 'mat', skirt: true, prop: 'bag' },
  melanie: { base: 'round', coat: '#4f9a9a', hair: 'bob', hairC: '#2a1f18', skin: 'mat', short: true, legs: '#2f3f5a' },
  kessler: { base: 'round', coat: '#33302c', hair: 'short', hairC: '#d8d2c6', skin: 'pale', scarf: '#6d2a46', legs: '#33302c' },
  odile: { base: 'round', coat: '#a86a7a', hair: 'bob', hairC: '#d8d2c6', skin: 'rose', glasses: '#8a8f98', skirt: true, scarf: '#efe2c8' },
  brule: { base: 'round', coat: '#e07a2f', coat2: '#efe6d2', hair: 'updo', hairC: '#1f1612', skin: 'brun', legs: '#33404f', build: 1.06 }
};

// Merlevent, en données : relief, rues, maisons, lieux. En mètres réels ; x vers l'est, z vers le sud, y en hauteur.
// Aucune image ici : la maquette (ville.js), le plan du dossier (illus.mjs) et les tests lisent les mêmes nombres.
export const K = 1 / 50; // échelle de la maquette
export const D2R = Math.PI / 180; export const clamp = (x, a, b) => Math.min(b, Math.max(a, x)); export const lerp = (a, b, t) => a + (b - a) * t; export const sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hash(i, j), hash(i + 1, j), a), lerp(hash(i, j + 1), hash(i + 1, j + 1), a), b); };

export const W = 150, H = 100; // la table : 3 m × 2 m
export const CAMERA = [72, 30.4, -44.9]; export const TOWER = [2, 22.5, -18];
// Relief : ville basse au sud, place de l'église au milieu, ville haute au nord, piton du belvédère au nord-est.
const PROF = [[50, 0.4], [44, 0.6], [36, 0.8], [28, 2.2], [18, 5.2], [8, 7.8], [-2, 9.4], [-12, 10], [-26, 10.4], [-36, 12.2], [-50, 15]];
export function relief(x, z) {
  let y = PROF[PROF.length - 1][1]; for (let i = 0; i < PROF.length - 1; i++) { const [a, ya] = PROF[i], [b, yb] = PROF[i + 1]; if (z <= a && z >= b) { const t = (a - z) / (a - b); y = lerp(ya, yb, t * t * (3 - 2 * t) * 0.6 + t * 0.4); break; } } if (z > 50) y = 0.4;
  y += 2.2 * sst(-44, -72, x) * sst(20, -30, z); y += 1.6 * sst(34, 70, x) * sst(40, -10, z);
  return y;
}
// Sur la table, le belvédère a été rapproché : un piton au coin nord-est. (SITE.piton = false : le vrai bourg, sans lui.)
export const SITE = { piton: true };
export const ground = (x, z) => (SITE.piton ? lerp(relief(x, z), 29, sst(1.5, 0.72, Math.hypot((x - 76) / 13.5, (z + 48) / 13))) : relief(x, z));
const flat = [[2, -5, 17, 8], [-9, -18, 15, 7], [-44, -20, 13, 8]]; // places planes
export function ht(x, z) { let y = ground(x, z); for (const [cx, cz, rx, rz] of flat) { const d = Math.max(Math.abs(x - cx) / rx, Math.abs(z - cz) / rz); y = lerp(ground(cx, cz), y, sst(0.8, 1.35, d)); } return y; }

// Rues : [points], largeur
export const STREETS = [
  [[[-60, 36], [-38, 36], [-14, 36], [12, 35.5], [34, 33]], 5.4], // rue Basse
  [[[16, 34], [16.5, 22], [16, 10], [15.5, 0], [12, -6]], 4.6], // rue du Puits
  [[[-14, 35], [-17, 24], [-15, 13], [-14, 3], [-8, -5]], 4.2], // Grande-Rue
  [[[-14, -6], [-28, -11], [-36, -12], [-52, -13], [-64, -24]], 3.8], // rue de l'École et chemin des Essarts
  [[[12, -7], [20, -12], [32, -20], [46, -27], [58, -34], [66, -40]], 3.4], // route du Belvédère
  [[[36, 26], [36.5, 14], [35.5, 4], [32, -6], [22, -11]], 2.6], // venelle derrière l'atelier
  [[[-14, -10], [-20, -22], [-25, -28]], 2.6] // montée du cimetière
];
const segD = (px, pz, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1]; const t = clamp(((px - a[0]) * vx + (pz - a[1]) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(px - a[0] - vx * t, pz - a[1] - vz * t); };
export function street(x, z) { let m = 9; for (const [pts, w] of STREETS) for (let i = 0; i < pts.length - 1; i++) m = Math.min(m, segD(x, z, pts[i], pts[i + 1]) - w / 2); const px = Math.max(Math.abs(x - 2) - 14, Math.abs(z + 4) - 6.5); return Math.min(m, px); }

// Bâtiments : id, x, z, largeur (façade), profondeur, étages, orientation (° : 0 = façade au sud), murs, toit, options
export const P = ['#e8dcc4', '#dcc9a8', '#e3cfc0', '#d8d3c4', '#c9b79a', '#e6d6b4', '#d4bfa8', '#cfd0c6']; export const R = ['#8a4a34', '#7d4230', '#94543a', '#6f4a3c', '#85523c', '#5e5550']; const S = ['#4f6d5e', '#7a3a33', '#46607a', '#8a7142', '#5d5a52', '#6d7f56'];
export const HOUSES = [
  { id: 'mairie', x: -25, z: -4, w: 12, d: 10, f: 3, r: 90, wall: '#e9e0cc', roof: '#5b6067', hip: 1, flag: 1, lit: 0 },
  { id: 'cafe', x: -4, z: 9.5, w: 10, d: 8, f: 2, r: 180, wall: '#d9b98c', roof: R[0], shop: '#7a2f2a', awn: '#9c3b34', lit: 2 },
  { id: 'pharmacie', x: 8.4, z: 20.4, w: 8, d: 7, f: 2, r: 90, wall: '#e4e0d2', roof: R[1], shop: '#2f6b4a', cross: 1, lit: 0 },
  { id: 'naima', x: 8, z: 4.6, w: 7, d: 6.4, f: 2, r: 90, wall: '#e2c7b4', roof: R[2], sh: '#46607a', lit: 1, mina: 1 },
  { id: 'ecole', x: -44, z: -20, w: 18, d: 8, f: 1, r: 0, wall: '#ddc9a0', roof: '#7a5140', bell: 1, lit: 1, tall: 1 },
  { id: 'genevieve', x: -42, z: 4, w: 9, d: 7, f: 2, r: 60, wall: '#dfd6c6', roof: R[5], sh: '#5b2a35', lit: 0 },
  { id: 'lambert', x: 52, z: 10, w: 8, d: 7, f: 2, r: -90, wall: '#d6cbb2', roof: R[3], sh: '#5d5a52', lit: 0 },
  { id: 'fulbert', x: 24, z: -21, w: 6, d: 5.6, f: 1, r: 20, wall: '#e6d9bf', roof: R[4], sh: '#6d7f56', lit: 1 },
  { id: 'ernest', x: -60, z: 20, w: 12, d: 9, f: 3, r: 70, wall: '#c9c6bd', roof: '#6b6a66', hip: 1, lit: 1, plain: 1 },
  { id: 'ferme', x: -66, z: -34, w: 13, d: 7, f: 1, r: 25, wall: '#cbb893', roof: '#6f5a48', lit: 1, barn: 1 },
  // Rue Basse, côté impair : les six maisons du dossier
  { id: 'n1', x: -51, z: 42.4, w: 7, d: 6, f: 2, r: 180, wall: P[1], roof: R[0], sh: S[1], lit: 0, no: 1 },
  { id: 'n3', x: -40.6, z: 42.4, w: 8.5, d: 6, f: 2, r: 180, wall: P[3], roof: R[3], sh: S[2], lit: 0, no: 3 },
  { id: 'n5', x: -30.6, z: 42.4, w: 6.3, d: 6, f: 2, r: 180, wall: P[4], roof: R[2], sh: S[3], lit: 0, no: 5 },
  { id: 'n7', x: -21, z: 42.4, w: 8, d: 6, f: 2, r: 180, wall: '#d99a5b', roof: '#a3452e', sh: '#2e6f86', lit: 4, no: 7 },
  { id: 'n9', x: -9.4, z: 42.4, w: 10, d: 6, f: 2, r: 180, wall: P[0], roof: R[1], sh: S[0], lit: 0, no: 9 },
  { id: 'n11', x: 1.2, z: 42.4, w: 5.7, d: 6, f: 2, r: 180, wall: P[6], roof: R[4], sh: S[5], lit: 0, no: 11 }
];
// Maisons sans histoire (elles en ont une, mais pas ici)
const FILL = [[-52, 29.6, 8, 6, 2, 0], [-41, 29.2, 7, 6, 2, 0], [-30, 28.6, 8, 6.5, 2, 4], [-26, 17, 7, 6.5, 2, 82], [-25, 8, 7, 6, 2, 88], [-50, 13, 7.5, 6, 2, 18], [-7, 29, 5.5, 4.6, 1, 0], [4, 27, 8, 6.4, 2, 0], [25, 27.5, 7.6, 6.4, 2, 180], [27, 18, 7, 6, 2, -90], [46, 25, 8, 7, 2, -80], [45, -4, 7, 6.4, 2, -110], [56, -6, 7, 6, 1, -120], [62, 24, 8, 7, 2, -90], [60, 40, 9, 7, 2, 180], [44, 40.5, 8, 6.5, 2, 180], [20, 42, 7.5, 6, 2, 180], [31, 42, 7, 6, 2, 180], [-62, 4, 8, 7, 2, 75], [-54, -4, 7, 6.4, 2, 10], [-60, -14, 7, 6, 1, 20], [-32, -31, 6.4, 6, 1, 50], [-8, -35, 7.4, 6.4, 1, 10], [5, -37, 7, 6, 1, 0], [18, -34, 7.4, 6.2, 1, -8], [32, -38, 7, 6, 1, -14], [34, -8, 6.4, 6, 1, -66], [-47, -38, 8, 6.4, 1, 24], [70, 8, 7.4, 6.4, 1, -90], [-70, 38, 7, 6.4, 2, 90]];
FILL.forEach(([x, z, w, d, f, r], i) => HOUSES.push({ id: 'h' + i, x, z, w, d, f, r, wall: P[i % P.length], roof: R[(i * 3 + 1) % R.length], sh: S[(i * 5) % S.length], lit: [0, 1, 0, 2, 1, 0, 1][i % 7], fill: 1 }));

export const SNOWZ = 14; // limite de la neige tamisée : tout ce qui est au sud est resté nu
export const PLACES = {
  belvedere: [69.6, -42.4], eglise: [2, -9.4], cimetiere: [-26, -32.4], ecole: [-41, -13.6], atelier: [16.6, 6.6], cour: [31.7, 5.5], pharmacie: [13.6, 17.6], cafe: [-4, 3.6], mairie: [-17, -3.6], ferme: [-60.6, -28.6], naima: [12.6, 3], n7: [-21, 37.6], genevieve: [-37.6, 7], lambert: [46.4, 9.6], ernest: [-54, 22], fulbert: [21, -17], place: [6, -2], barriere: [27, -17.2]
};

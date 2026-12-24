// Merlevent au cinquantième. Tout est écrit en mètres réels, puis réduit : une seule ville pour la maquette de l'atelier,
// la carte, la marche, la reconstitution, le film et la photo. x vers l'est, z vers le sud, y en hauteur.
import * as THREE from 'three';
const N = window.NS3D;
export const K = 1 / 50; // échelle de la maquette
const D2R = Math.PI / 180; const clamp = (x, a, b) => Math.min(b, Math.max(a, x)); const lerp = (a, b, t) => a + (b - a) * t; const sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hash(i, j), hash(i + 1, j), a), lerp(hash(i, j + 1), hash(i + 1, j + 1), a), b); };

export const W = 150, H = 100; // la table : 3 m × 2 m
export const CAMERA = [72, 30.4, -44.9]; export const TOWER = [2, 22.5, -18];
// Relief : ville basse au sud, place de l'église au milieu, ville haute au nord, piton du belvédère au nord-est.
const PROF = [[50, 0.4], [44, 0.6], [36, 0.8], [28, 2.2], [18, 5.2], [8, 7.8], [-2, 9.4], [-12, 10], [-26, 10.4], [-36, 12.2], [-50, 15]];
export function ground(x, z) {
  let y = PROF[PROF.length - 1][1]; for (let i = 0; i < PROF.length - 1; i++) { const [a, ya] = PROF[i], [b, yb] = PROF[i + 1]; if (z <= a && z >= b) { const t = (a - z) / (a - b); y = lerp(ya, yb, t * t * (3 - 2 * t) * 0.6 + t * 0.4); break; } } if (z > 50) y = 0.4;
  y += 2.2 * sst(-44, -72, x) * sst(20, -30, z); y += 1.6 * sst(34, 70, x) * sst(40, -10, z);
  const d = Math.hypot((x - 76) / 13.5, (z + 48) / 13); y = lerp(y, 29, sst(1.5, 0.72, d)); return y;
}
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
const P = ['#e8dcc4', '#dcc9a8', '#e3cfc0', '#d8d3c4', '#c9b79a', '#e6d6b4', '#d4bfa8', '#cfd0c6']; const R = ['#8a4a34', '#7d4230', '#94543a', '#6f4a3c', '#85523c', '#5e5550']; const S = ['#4f6d5e', '#7a3a33', '#46607a', '#8a7142', '#5d5a52', '#6d7f56'];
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
const FILL = [[-52, 29.6, 8, 6, 2, 0], [-41, 29.2, 7, 6, 2, 0], [-30, 28.6, 8, 6.5, 2, 4], [-26, 17, 7, 6.5, 2, 82], [-25, 8, 7, 6, 2, 88], [-6, 20.5, 7.5, 6, 2, -92], [-7, 29, 5.5, 4.6, 1, 0], [4, 27, 8, 6.4, 2, 0], [25, 27.5, 7.6, 6.4, 2, 180], [27, 18, 7, 6, 2, -90], [46, 25, 8, 7, 2, -80], [45, -4, 7, 6.4, 2, -110], [56, -6, 7, 6, 1, -120], [62, 24, 8, 7, 2, -90], [60, 40, 9, 7, 2, 180], [44, 40.5, 8, 6.5, 2, 180], [20, 42, 7.5, 6, 2, 180], [31, 42, 7, 6, 2, 180], [-62, 4, 8, 7, 2, 75], [-54, -4, 7, 6.4, 2, 10], [-60, -14, 7, 6, 1, 20], [-32, -31, 6.4, 6, 1, 50], [-8, -35, 7.4, 6.4, 1, 10], [5, -37, 7, 6, 1, 0], [18, -34, 7.4, 6.2, 1, -8], [32, -38, 7, 6, 1, -14], [34, -8, 6.4, 6, 1, -66], [-47, -38, 8, 6.4, 1, 24], [70, 8, 7.4, 6.4, 1, -90], [-70, 38, 7, 6.4, 2, 90]];
FILL.forEach(([x, z, w, d, f, r], i) => HOUSES.push({ id: 'h' + i, x, z, w, d, f, r, wall: P[i % P.length], roof: R[(i * 3 + 1) % R.length], sh: S[(i * 5) % S.length], lit: [0, 1, 0, 2, 1, 0, 1][i % 7], fill: 1 }));

export const SNOWZ = 14; // limite de la neige tamisée : tout ce qui est au sud est resté nu
export const PLACES = {
  belvedere: [69.6, -42.4], eglise: [2, -9.4], cimetiere: [-26, -32.4], ecole: [-41, -13.6], atelier: [16.6, 6.6], cour: [31.7, 5.5], pharmacie: [13.6, 17.6], cafe: [-4, 3.6], mairie: [-17, -3.6], ferme: [-60.6, -28.6], naima: [12.6, 3], n7: [-21, 37.6], genevieve: [-37.6, 7], lambert: [46.4, 9.6], ernest: [-54, 22], fulbert: [21, -17], place: [6, -2], barriere: [27, -17.2]
};
const FLOOR = 2.9;

export function house(b, o, st) {
  const y = Math.min(ht(o.x, o.z), ht(o.x - 2, o.z - 2) + 1); const h = o.f * FLOOR + (o.tall ? 1.4 : 0) + 0.3; const snow = o.z < st.snowZ; const rh = o.hip ? Math.min(o.w, o.d) * 0.3 : o.d * 0.42; const low = !!o.fill;
  b.at([o.x, y, o.z], o.r, () => {
    b.box('plaster', [o.w, h + 4, o.d], { at: [0, h / 2 - 2, 0], color: o.wall, bevel: 0.05, uv: 12, vary: 0.08 });
    b.box('ministone', [o.w + 0.16, 3.4, o.d + 0.16], { at: [0, -1.25, 0], color: '#a39a8a', bevel: 0.05 });
    if (!o.hip) { b.extrude('plaster', [[-o.d / 2, 0], [o.d / 2, 0], [0, rh]], o.w - 0.02, { at: [-o.w / 2 + 0.01, h, 0], rot: [0, 90, 0], color: o.wall, uv: 12 });
      const L = Math.hypot(o.d / 2 + 0.5, rh * (1 + 1 / o.d)) ; const a = Math.atan2(rh, o.d / 2) / D2R; for (const s of [-1, 1]) { b.box('tiles', [o.w + 0.9, 0.22, L], { at: [0, h + rh / 2 - 0.12, s * (o.d / 4 + 0.13)], rot: [s * a, 0, 0], color: o.roof, bevel: 0.05, vary: 0.12 }); if (snow) b.box('powder', [o.w + 0.72, 0.34, L * 0.95], { at: [0, h + rh / 2 + 0.12, s * (o.d / 4 + 0.09)], rot: [s * a, 0, 0], color: '#f3f6fb', bevel: 0.14 }); }
      b.cyl('tiles', 0.16, 0.16, o.w + 0.9, { at: [0, h + rh + 0.03, 0], rot: [0, 0, 90], color: o.roof, seg: 8 }); if (snow) b.cyl('powder', 0.24, 0.24, o.w + 0.72, { at: [0, h + rh + 0.12, 0], rot: [0, 0, 90], color: '#f3f6fb', seg: 8 });
    } else { const c = o.roof; const g = (m, k, up, col) => { const g3 = new THREE.CylinderGeometry(0.34, Math.SQRT1_2, 1, 4, 1); g3.rotateY(Math.PI / 4); b.geo(m, g3.toNonIndexed ? flatGeo(g3) : g3, { at: [0, h + rh / 2 + up, 0], scale: [(o.w + 0.9) * k, rh, (o.d + 0.9) * k], color: col }); }; g('tiles', 1, 0, c); if (snow) g('powder', 0.96, 0.24, '#f3f6fb'); b.box('plaster', [o.w + 0.5, 0.34, o.d + 0.5], { at: [0, h, 0], color: '#cfc6b2', bevel: 0.05 }); }
    // Cheminée
    if (!o.plain) { const cx = o.w * (hash(o.x, o.z) > 0.5 ? 0.3 : -0.3); b.box('ministone', [0.9, rh * 0.7 + 1.5, 0.9], { at: [cx, h + rh * 0.62, -o.d * 0.14], color: '#9d7d68', bevel: 0.04 }); b.box('ministone', [1.12, 0.2, 1.12], { at: [cx, h + rh * 0.97 + 0.74, -o.d * 0.14], color: '#7f6a5c', bevel: 0.03 }); if (snow) b.box('powder', [1.04, 0.24, 1.04], { at: [cx, h + rh * 0.97 + 0.95, -o.d * 0.14], color: '#f3f6fb', bevel: 0.09 }); }
    // Fenêtres, volets, porte
    const zf = o.d / 2; const n = Math.max(2, Math.round(o.w / 2.9)); let k = 0; const lits = o.lit || 0; const sh = o.sh;
    const win = (x, yy, z, ry, on, big) => b.at([x, yy, z], ry, () => { const ww = big ? 1.5 : 0.98, wh = big ? 1.7 : 1.36; b.box('satin', [ww + 0.24, wh + 0.24, 0.1], { at: [0, 0, 0.02], color: '#efe9dc', bevel: 0 }); b.quad(on ? 'glow' : 'gloss', ww, wh, { at: [0, 0, 0.078], color: on ? (typeof on === 'string' ? on : '#ffbe62') : '#26303a' }); b.box('satin', [0.07, wh, 0.04], { at: [0, 0, 0.09], color: '#efe9dc', bevel: 0 }); b.box('satin', [ww, 0.07, 0.04], { at: [0, wh * 0.12, 0.09], color: '#efe9dc', bevel: 0 }); if (sh && !low) for (const s of [-1, 1]) b.box('satin', [0.52, wh + 0.12, 0.08], { at: [s * (ww / 2 + 0.4), 0, 0.07], color: sh, bevel: 0 }); if (snow) b.box('powder', [ww + 0.34, 0.13, 0.26], { at: [0, -wh / 2 - 0.09, 0.12], color: '#f3f6fb', bevel: 0 }); });
    for (let f = 0; f < o.f; f++) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (o.w / n); const yy = 1.62 + f * FLOOR + (o.tall ? 0.4 : 0); if (f === 0 && i === Math.floor(n / 2) && !o.shop) { b.box('satin', [1.16, 2.24, 0.12], { at: [x, 1.12, zf + 0.03], color: o.sh || '#5a4632', bevel: 0.03 }); b.box('ministone', [1.7, 0.2, 0.8], { at: [x, 0.06, zf + 0.4], color: '#b3a998', bevel: 0.03 }); b.ball('brass', 0.07, { at: [x + 0.4, 1.06, zf + 0.12], color: '#e2b75e', seg: 6 }); continue; } if (o.shop && f === 0) continue; const on = o.mina && f === 1 && i === n - 1 ? '#ffe2a0' : k < lits; k++; win(x, yy, zf, 0, on, o.tall); }
    for (let f = 0; f < o.f; f++) { const yy = 1.62 + f * FLOOR + (o.tall ? 0.4 : 0); if (!low) win(o.w / 2, yy, 0, 90, false); if (!low || f === 0) win(-o.w / 2, yy, o.d * 0.1, -90, f === 0 && lits > 1); if (f > 0 || !low) win(o.w * 0.2, yy, -zf, 180, lits > 2); }
    if (o.shop) { b.box('satin', [o.w * 0.94, 2.6, 0.16], { at: [0, 1.3, zf + 0.03], color: o.shop, bevel: 0.03 }); b.quad(lits > 1 ? 'glow' : 'gloss', o.w * 0.52, 1.6, { at: [-o.w * 0.14, 1.32, zf + 0.125], color: lits > 1 ? '#ffc675' : '#222a30' }); b.quad(lits > 1 ? 'glow' : 'gloss', 0.9, 2.0, { at: [o.w * 0.3, 1.1, zf + 0.125], color: lits > 1 ? '#f0a850' : '#1c2328' }); b.box('satin', [o.w * 0.9, 0.5, 0.1], { at: [0, 2.42, zf + 0.14], color: new THREE.Color(o.shop).multiplyScalar(1.35).getStyle(), bevel: 0.02 }); }
    if (o.awn) b.box('fabric', [o.w * 0.8, 0.08, 1.5], { at: [0, 2.5, zf + 0.84], rot: [16, 0, 0], color: o.awn, bevel: 0.02 }); if (o.awn && snow) b.box('powder', [o.w * 0.78, 0.16, 1.4], { at: [0, 2.62, zf + 0.84], rot: [16, 0, 0], color: '#f3f6fb', bevel: 0.06 });
    if (o.cross) { b.box('satin', [0.2, 1.1, 0.36], { at: [o.w / 2 - 0.5, 3.4, zf + 0.5], color: '#2f8a55', bevel: 0.03 }); b.box('satin', [0.2, 0.36, 1.1], { at: [o.w / 2 - 0.5, 3.4, zf + 0.5], color: '#2f8a55', bevel: 0.03 }); b.box('plastic', [0.26, 0.2, 0.5], { at: [-o.w / 2 + 0.5, 3.2, zf + 0.3], rot: [20, 0, 0], color: '#e9e9e6', bevel: 0.03 }); }
    if (o.flag) { b.cyl('steel', 0.05, 0.05, 3, { at: [0, FLOOR + 1.9, zf + 0.7], rot: [42, 0, 0], color: '#ccc', seg: 6 }); [['#2a4a9c', -0.36], ['#f2efe6', 0], ['#b92f33', 0.36]].forEach(([c, dx]) => b.box('fabric', [0.05, 1.0, 0.36], { at: [0, FLOOR + 2.3, zf + 1.3 + dx], color: c, bevel: 0 })); b.box('plaster', [o.w * 0.5, 1.3, 0.5], { at: [0, h + 0.75, zf - 0.1], color: '#d9cfb8', bevel: 0.05 }); }
    if (o.bell) { b.box('ministone', [1.5, 1.7, 1.2], { at: [0, h + rh + 0.4, 0], color: '#c9b88f', bevel: 0.04 }); b.cyl('brass', 0.14, 0.34, 0.5, { at: [0, h + rh + 1.6, 0], color: '#c89a4a', seg: 10 }); b.box('satin', [1.7, 0.2, 1.4], { at: [0, h + rh + 2.2, 0], color: '#6f4a3c', bevel: 0.04 }); for (const s of [-1, 1]) b.box('satin', [0.14, 1, 0.14], { at: [s * 0.6, h + rh + 1.7, 0], color: '#6f4a3c', bevel: 0 }); }
    if (o.no) b.box('gloss', [0.62, 0.5, 0.06], { at: [o.w / 2 - 0.7, 2.6, zf + 0.06], color: o.id === 'n7' ? '#1f3f7a' : '#3a4a6a', bevel: 0.02 });
    if (o.barn) b.at([o.w * 0.5 + 3, 0, -1], 90, () => { b.box('wood', [6.4, 7, 5.4], { at: [0, -0.3, 0], color: '#6d5238', bevel: 0.05, uv: 4 }); for (const s of [-1, 1]) { b.box('tiles', [7.2, 0.22, 3.6], { at: [0, 4.0, s * 1.5], rot: [s * 36, 0, 0], color: '#5f4c3e', bevel: 0.05 }); if (snow) b.box('powder', [7, 0.32, 3.4], { at: [0, 4.22, s * 1.48], rot: [s * 36, 0, 0], color: '#f3f6fb', bevel: 0.12 }); } });
  });
  return { y, h, rh };
}
function flatGeo(g) { const f = g.toNonIndexed(); f.computeVertexNormals(); return f; }

// L'église : nef, chœur, clocher de 24 m avec horloge et coq
export function church(b, st, o = {}) {
  const y = ht(-9, -18); const snow = -18 < st.snowZ; const wall = '#d8cdb6', roof = '#5d5148';
  b.at([0, y, 0], 0, () => {
    b.box('ministone', [18, 12, 9], { at: [-9.6, 1.4, -18], color: wall, bevel: 0.06 }); const h = 7.4, rh = 5.2; b.extrude('ministone', [[-4.5, 0], [4.5, 0], [0, rh]], 18, { at: [-18.6, h, -18], rot: [0, 90, 0], color: wall }); const a = Math.atan2(rh, 4.5) / D2R, L = Math.hypot(5.1, 5.9);
    for (const s of [-1, 1]) { b.box('tiles', [18.8, 0.26, L], { at: [-9.6, h + rh / 2 - 0.2, -18 + s * 2.42], rot: [s * a, 0, 0], color: roof, bevel: 0.05 }); if (snow) b.box('powder', [18.6, 0.36, L * 0.95], { at: [-9.6, h + rh / 2 + 0.06, -18 + s * 2.4], rot: [s * a, 0, 0], color: '#f3f6fb', bevel: 0.14 }); for (let i = 0; i < 4; i++) { const x = -16 + i * 4.2; b.box('ministone', [0.9, 6.6, 1.3], { at: [x + 2.1, 2.6, -18 + s * 5], color: '#cbbfa6', bevel: 0.05 }); b.at([x, 4, -18 + s * 4.53], s < 0 ? 180 : 0, () => { b.extrude(o.lit ? 'glow' : 'gloss', arch(1.1, 3.4), 0.05, { at: [0, -1.7, 0], color: o.lit ? '#ffcf86' : '#2b3444' }); for (const e of [-0.28, 0.28]) b.box('satin', [0.05, 3, 0.05], { at: [e, -0.2, 0.07], color: '#4b4a48', bevel: 0 }); }); } }
    b.lathe('ministone', [[4.3, 0], [4.3, 6.6], [0.05, 9.6]], { at: [-18.6, 0, -18], arc: 180, rot: [0, 180, 0], color: wall, seg: 10 }); if (snow) b.lathe('powder', [[4.55, 6.5], [0.05, 9.95]], { at: [-18.6, 0, -18], arc: 180, rot: [0, 180, 0], color: '#f3f6fb', seg: 10 });
    // Clocher
    b.at([2, 0, -18], 0, () => {
      b.box('ministone', [5.6, 18, 5.6], { at: [0, 6, 0], color: wall, bevel: 0.08 }); b.box('ministone', [6.1, 0.4, 6.1], { at: [0, 9.2, 0], color: '#c4b89e', bevel: 0.05 }); b.box('ministone', [6.1, 0.45, 6.1], { at: [0, 15.1, 0], color: '#c4b89e', bevel: 0.05 });
      for (let i = 0; i < 4; i++) b.at([0, 0, 0], i * 90, () => { b.extrude(o.lit ? 'glow' : 'matte', arch(1.5, 3.2), 0.06, { at: [0, 11.4, 2.79], color: o.lit ? '#ffb765' : '#15171c' }); for (let k = 0; k < 5; k++) b.box('satin', [1.5, 0.1, 0.24], { at: [0, 11.7 + k * 0.52, 2.86], rot: [36, 0, 0], color: '#6b5a48', bevel: 0 }); if (i !== 3) { b.cyl(o.lit ? 'glow' : 'satin', 1.24, 1.24, 0.14, { at: [0, 7.4, 2.83], rot: [90, 0, 0], color: o.lit ? '#fff0cf' : o.dim ? '#1d1f24' : '#ece4d2', seg: 24 }); b.ring('satin', 1.24, 0.1, { at: [0, 7.4, 2.9], color: '#3b3228', seg: 26, rows: 5 }); for (let t = 0; t < 12; t++) b.box('satin', [0.07, t % 3 ? 0.17 : 0.3, 0.05], { at: [Math.sin(t * 30 * D2R) * 1.02, 7.4 + Math.cos(t * 30 * D2R) * 1.02, 2.93], rot: [0, 0, -t * 30], color: '#241d17', bevel: 0 }); const [hh, mm] = o.clock || [22, 45]; const ah = ((hh % 12) + mm / 60) * 30, am = mm * 6; b.at([0, 7.4, 2.95], [0, 0, -ah], () => b.box('satin', [0.13, 0.66, 0.05], { at: [0, 0.27, 0], color: '#171310', bevel: 0 })); b.at([0, 7.4, 2.98], [0, 0, -am], () => b.box('satin', [0.085, 0.98, 0.05], { at: [0, 0.43, 0], color: '#171310', bevel: 0 })); } });
      b.at([0, 0, 0], 90, () => { b.box('varnish', [1.9, 3.1, 0.2], { at: [0, 1.55, 2.86], color: '#4b2f1f', bevel: 0.04 }); b.ring('ministone', 1.06, 0.18, { at: [0, 3.0, 2.86], arc: 180, color: '#c4b89e', seg: 12, rows: 5 }); });
      const sp = new THREE.CylinderGeometry(0.06, 4.15, 7.6, 4, 1); sp.rotateY(Math.PI / 4); const g = flatGeo(sp); b.geo('tiles', g, { at: [0, 19.1, 0], color: '#54606b' }); if (snow) { const s2 = new THREE.CylinderGeometry(0.1, 3.5, 6.2, 4, 1); s2.rotateY(Math.PI / 4); b.geo('powder', flatGeo(s2), { at: [0.06, 19.75, -0.16], color: '#eef2f8' }); }
      const tilt = o.bent ? 24 : 0; b.cyl('iron', 0.05, 0.07, 1.4, { at: [0, 23.4, 0], color: '#333', seg: 6 }); b.at([0, 23.9, 0], [0, 35, tilt], () => { b.box('iron', [1.1, 0.06, 0.06], { at: [0, -0.32, 0], color: '#333', bevel: 0 }); b.box('iron', [0.06, 0.06, 1.1], { at: [0, -0.32, 0], color: '#333', bevel: 0 }); b.extrude('brass', [[-0.62, 0.0], [-0.3, 0.14], [0, 0.1], [0.26, 0.42], [0.4, 0.52], [0.52, 0.4], [0.42, 0.3], [0.36, 0.0], [0.1, -0.16], [-0.24, -0.1], [-0.58, 0.32], [-0.72, 0.26]], 0.06, { at: [0, 0.16, -0.03], color: '#d8a748' }); });
    });
    // Parvis et croix
    b.box('ministone', [4.6, 0.3, 4.8], { at: [6.6, 0.02, -18], color: '#a8a090', bevel: 0.04 });
  });
}
const arch = (w, h) => { const p = [[-w / 2, 0], [w / 2, 0], [w / 2, h - w / 2]]; for (let i = 1; i < 6; i++) { const a = (i / 6) * Math.PI; p.push([Math.cos(a) * w / 2, h - w / 2 + Math.sin(a) * w / 2]); } p.push([-w / 2, h - w / 2]); return p; };

// L'atelier dans la maquette : une verrière, une vitrine, et dedans une ville encore plus petite.
export function workshop(b, st) {
  const x = 24, z = 5, y = ht(x, z); const snow = z < st.snowZ; const w = 11, d = 9.4, h = 3.9; const wall = '#b9ab8e';
  b.at([x, y, z], 0, () => {
    b.box('ministone', [w + 0.2, 3.4, d + 0.2], { at: [0, -1.4, 0], color: '#a39a8a', bevel: 0.05 }); b.box('wood', [w, 0.2, d], { at: [0, 0.36, 0], color: '#8a6a48', bevel: 0, uv: 4 });
    b.box('plaster', [w, h, 0.3], { at: [0, h / 2 + 0.3, -d / 2 + 0.15], color: wall, bevel: 0.04, uv: 12 }); b.box('plaster', [w, h, 0.3], { at: [0, h / 2 + 0.3, d / 2 - 0.15], color: wall, bevel: 0.04, uv: 12 }); b.box('plaster', [0.3, h, d], { at: [w / 2 - 0.15, h / 2 + 0.3, 0], color: wall, bevel: 0.04, uv: 12 });
    // Façade ouest : la grande vitrine éclairée
    b.box('plaster', [0.3, 1.0, d], { at: [-w / 2 + 0.15, 0.8, 0], color: '#355a52', bevel: 0.04 }); b.box('plaster', [0.3, 0.6, d], { at: [-w / 2 + 0.15, h, 0], color: '#355a52', bevel: 0.04 }); for (const s of [-1, -0.34, 0.34, 1]) b.box('satin', [0.34, h, 0.3], { at: [-w / 2 + 0.16, h / 2 + 0.3, s * (d / 2 - 0.16)], color: '#2b4a44', bevel: 0.03 }); b.box('glow', [0.04, 2.4, d - 0.7], { at: [-w / 2 + 0.3, 2.4, 0], color: '#a86f34', bevel: 0 });
    // La ville dans la ville
    b.box('wood', [6, 0.16, 4], { at: [0, 1.7, 0], color: '#7a5636', bevel: 0.03, uv: 4 }); for (const a of [-1, 1]) for (const c of [-1, 1]) b.box('wood', [0.2, 1.4, 0.2], { at: [a * 2.7, 0.98, c * 1.7], color: '#5f432b', bevel: 0.02 }); for (let i = 0; i < 26; i++) { const px = (hash(i, 3) - 0.5) * 5.2, pz = (hash(i, 9) - 0.5) * 3.4; b.box('plaster', [0.34, 0.24, 0.26], { at: [px, 1.9, pz], rot: [0, hash(i, 5) * 90, 0], color: P[i % 8], bevel: 0 }); b.cyl('tiles', 0.01, 0.24, 0.16, { at: [px, 2.09, pz], color: R[i % 6], seg: 4 }); } b.box('plaster', [0.12, 0.7, 0.12], { at: [0.08, 2.1, -0.7], color: '#e8dcc4', bevel: 0 });
    b.ball('glow', 0.26, { at: [0.4, 3.5, 0.2], color: '#ffd58e', seg: 8 });
    // Verrière
    const rh = 2.0; const a = Math.atan2(rh, d / 2) / D2R, L = Math.hypot(d / 2 + 0.3, rh); for (const s of [-1, 1]) { const mid = [0, h + 0.3 + rh / 2, s * (d / 4)]; if (s > 0) { b.box('tiles', [w + 0.5, 0.2, L], { at: mid, rot: [a, 0, 0], color: '#6a5a50', bevel: 0.04 }); if (snow) b.box('powder', [w + 0.3, 0.3, L * 0.94], { at: [0, mid[1] + 0.24, mid[2]], rot: [a, 0, 0], color: '#f3f6fb', bevel: 0.1 }); } else { for (let i = 0; i <= 6; i++) b.box('iron', [0.14, 0.16, L], { at: [-w / 2 + (i * w) / 6, mid[1], mid[2]], rot: [-a, 0, 0], color: '#2b2e30', bevel: 0 }); for (const k of [-0.48, 0, 0.48]) b.box('iron', [w, 0.14, 0.14], { at: [0, mid[1] - k * rh, mid[2] - k * (d / 2)], color: '#2b2e30', bevel: 0 }); b.box('glass', [w, 0.05, L], { at: mid, rot: [-a, 0, 0], color: '#ffe0b0', bevel: 0 }); } } b.extrude('plaster', [[-d / 2, 0], [d / 2, 0], [0, rh]], 0.28, { at: [w / 2 - 0.29, h + 0.3, 0], rot: [0, 90, 0], color: wall, uv: 12 }); b.extrude('plaster', [[-d / 2, 0], [d / 2, 0], [0, rh]], 0.28, { at: [-w / 2, h + 0.3, 0], rot: [0, 90, 0], color: '#355a52', uv: 12 });
    // Cour : porte, mur, remise
    b.box('satin', [0.14, 2.2, 1.2], { at: [w / 2 + 0.02, 1.4, 0.4], color: '#2f6d6a', bevel: 0.03 }); b.box('ministone', [0.9, 0.2, 1.7], { at: [w / 2 + 0.5, 0.24, 0.4], color: '#b3a998', bevel: 0.03 }); b.box('ministone', [5.6, 2.0, 0.4], { at: [w / 2 + 2.8, 0.8, -d / 2 + 0.2], color: '#a79c88', bevel: 0.05 }); b.box('ministone', [5.6, 2.0, 0.4], { at: [w / 2 + 2.8, 0.8, d / 2 - 0.2], color: '#a79c88', bevel: 0.05 }); b.box('wood', [2.6, 2.6, 2.2], { at: [w / 2 + 1.7, 1.1, d / 2 - 1.6], color: '#75593c', bevel: 0.04, uv: 4 }); b.box('tiles', [3, 0.16, 2.8], { at: [w / 2 + 1.7, 2.5, d / 2 - 1.6], rot: [9, 0, 0], color: '#5b4c42', bevel: 0.03 }); if (snow) b.box('powder', [2.9, 0.26, 2.7], { at: [w / 2 + 1.7, 2.7, d / 2 - 1.6], rot: [9, 0, 0], color: '#f3f6fb', bevel: 0.1 });
  });
}

function terrain(b, st) {
  const nx = st.low ? 75 : 120, nz = st.low ? 50 : 80; const g = new THREE.PlaneGeometry(W, H, nx, nz); g.rotateX(-Math.PI / 2); const p = g.attributes.position, col = new Float32Array(p.count * 3); const c = new THREE.Color(), s = new THREE.Color('#eef2f7'), road = new THREE.Color('#8b8478'), grass = new THREE.Color('#6d7350'), rock = new THREE.Color('#8f877a'), dirt = new THREE.Color('#8e7f66');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i); const d = street(x, z); const n = vn(x * 0.16, z * 0.16), m = vn(x * 0.6 + 9, z * 0.6); let y = ht(x, z) + (d > 0.4 ? (n - 0.5) * 0.7 * Math.min(1, d / 3) : -0.1); const sl = Math.hypot(ht(x + 1, z) - ht(x - 1, z), ht(x, z + 1) - ht(x, z - 1)) / 2;
    const edge = sst(st.snowZ + 1.8, st.snowZ - 2.6, z + (n - 0.5) * 5 + (m - 0.5) * 2.4); c.copy(grass).lerp(dirt, n * 0.7).lerp(rock, sst(0.55, 1.0, sl)); if (d < 0.5) c.lerp(road, sst(0.5, -0.2, d)); c.multiplyScalar(0.88 + m * 0.24); if (edge > 0) { const k = edge * (d < 0 ? 0.97 : 1) * (sl > 1.1 ? 0.55 : 1); c.lerp(s, k); y += 0.24 * k; } p.setY(i, y); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); b.geo('powder', g, {});
  // Tranche du socle, peinte en brun comme un plan-relief
  const side = (pts) => { const pos = [], idx = []; pts.forEach(([x, z], i) => { pos.push(x, ht(x, z) + 0.1, z, x, -1.6, z); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k, k - 1, k + 1); } }); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); const uv = []; for (let i = 0; i < pos.length; i += 3) uv.push((pos[i] + pos[i + 2]), pos[i + 1]); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); b.geo('wood', q, { color: '#6b4c31' }); };
  const line = (a, c2, n = 40) => Array.from({ length: n + 1 }, (_, i) => [lerp(a[0], c2[0], i / n), lerp(a[1], c2[1], i / n)]); const X = W / 2, Z = H / 2; side(line([-X, Z], [X, Z])); side(line([X, Z], [X, -Z])); side(line([X, -Z], [-X, -Z])); side(line([-X, -Z], [-X, Z]));
}
function tree(b, x, z, h, snow, bare) { const y = ht(x, z) - 0.2; const t = '#4a3a2c'; if (bare) { b.cyl('wood', 0.12, 0.24, h * 0.5, { at: [x, y + h * 0.25, z], color: t, seg: 5 }); for (let i = 0; i < 5; i++) { const a = i * 72 + x * 40; b.at([x, y + h * 0.42 + i * 0.12, z], [0, a, 0], () => b.cyl('wood', 0.03, 0.1, h * 0.5, { at: [0, h * 0.2, h * 0.12], rot: [30, 0, 0], color: t, seg: 4 })); } return; } b.cyl('wood', 0.16, 0.22, 1.2, { at: [x, y + 0.6, z], color: t, seg: 5 }); for (let i = 0; i < 3; i++) { const r = h * (0.27 - i * 0.07), yy = y + 1 + h * (0.2 + i * 0.25); b.cyl('wool', 0.05, r, h * 0.42, { at: [x, yy, z], color: ['#2f4a38', '#34533e', '#3b5c45'][i], seg: 7, rot: [0, i * 24, 0] }); if (snow) b.cyl('powder', 0.04, r * 0.86, h * 0.3, { at: [x, yy + h * 0.075, z], color: '#eef3f9', seg: 7, rot: [0, i * 24, 0] }); } }
export const LAMPS = [[-46, 33.4], [-26, 33.4], [-4, 33.2], [18.6, 31.4], [19, 21], [13.2, 9.6], [18.4, -1], [-10.8, 0.8], [-12.4, 14], [-18.6, 25], [-13, -10.4], [9, -11.6], [-32, -9.4], [-48, -10.8], [28, -14.6], [-1, 2.2], [32, 31]];
function lamp(b, x, z, on) { const y = ht(x, z); b.cyl('iron', 0.07, 0.12, 3.6, { at: [x, y + 1.8, z], color: '#2c302f', seg: 6 }); b.cyl('iron', 0.3, 0.1, 0.24, { at: [x, y + 4.12, z], color: '#2c302f', seg: 6 }); b.ball(on ? 'glow' : 'satin', 0.27, { at: [x, y + 3.8, z], color: on ? '#ffd48a' : '#d8d3c6', seg: 8 }); }

// Halos de lumière posés au sol : un dégradé additionné, sans coût de lampe.
let HALO = null; export function halo(x, z, r, color, a = 0.5, lift = 0.35) { if (!HALO) HALO = N.canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: HALO, color, transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); m.rotation.x = -Math.PI / 2; m.position.set(x, ht(x, z) + lift, z); m.userData.ghost = true; m.renderOrder = 3; return m; }

/* La ville entière. st : { snowZ : neige jusqu'à cette ligne, lamps, church:{lit,clock,bent}, no7, figures:{id:[x,z,angle]}, defs, marks, low } */
export function town(st = {}) {
  st = { snowZ: SNOWZ, lamps: true, church: {}, no7: true, ...st }; const G = new THREE.Group(); const real = new THREE.Group(); G.add(real); const b = new N.Builder({ uv: K });
  terrain(b, st); for (const o of HOUSES) if (o.id !== 'n7' || st.no7) house(b, o, st); if (st.church !== false) church(b, st, st.church); workshop(b, st);
  // Terrain vague à la place du n° 7 (ville vraie, après la démolition)
  if (!st.no7) { for (let i = 0; i < 22; i++) b.box('ministone', [0.5 + hash(i, 1) * 0.9, 0.4, 0.5 + hash(i, 2) * 0.7], { at: [-21 + (hash(i, 3) - 0.5) * 7, ht(-21, 42) + 0.1, 42.4 + (hash(i, 4) - 0.5) * 5], rot: [hash(i, 5) * 40, hash(i, 6) * 90, 0], color: '#9a8f80', bevel: 0.05 }); }
  LAMPS.forEach(([x, z]) => lamp(b, x, z, st.lamps));
  // Lavoir, fontaine, monument, cimetière, belvédère
  b.at([-11.5, ht(-11.5, 29.6), 30.4], 0, () => { b.box('ministone', [5, 1.2, 3.4], { at: [0, 0.2, 0], color: '#a79c88', bevel: 0.05 }); b.box('gloss', [4, 0.1, 2.4], { at: [0, 0.78, 0], color: '#3e5560', bevel: 0 }); for (const s of [-1, 1]) for (const t of [-1, 1]) b.box('wood', [0.2, 2.2, 0.2], { at: [s * 2.3, 1.7, t * 1.5], color: '#5f452d', bevel: 0 }); for (const s of [-1, 1]) b.box('tiles', [5.8, 0.16, 2.3], { at: [0, 3.1, s * 0.95], rot: [s * 26, 0, 0], color: '#7d4b38', bevel: 0.03 }); });
  b.at([4, ht(4, -3), -3], 0, () => { b.cyl('ministone', 1.9, 2.0, 0.8, { at: [0, 0.4, 0], color: '#a79c88', seg: 12 }); b.cyl('ice', 1.6, 1.6, 0.1, { at: [0, 0.8, 0], color: '#bcd6e8', seg: 12 }); b.cyl('ministone', 0.24, 0.34, 2.2, { at: [0, 1.4, 0], color: '#9b907c', seg: 8 }); b.ball('ministone', 0.36, { at: [0, 2.7, 0], color: '#9b907c', seg: 8 }); if (st.snowZ > -3) b.ball('powder', 0.36, { at: [0, 2.86, 0], color: '#f3f6fb', seg: 8 }); });
  b.at([-26, ht(-26, -37), -37.4], 0, () => { const w = 13, d = 7.6; for (const [x, z, a, c] of [[0, -d / 2, w, 0.4], [-w / 2, 0, 0.4, d], [w / 2, 0, 0.4, d], [-4, d / 2, 5, 0.4], [4, d / 2, 5, 0.4]]) b.box('ministone', [a, 2.4, c], { at: [x, 0, z], color: '#a79c88', bevel: 0.05 }); for (let i = 0; i < 15; i++) { const x = -5 + (i % 5) * 2.5, z = -2.2 + Math.floor(i / 5) * 2.1; if (i % 3) { b.box('ministone', [0.8, 1.2, 0.24], { at: [x, 0.7, z], color: '#8f8a80', bevel: 0.08 }); } else { b.box('iron', [0.12, 1.5, 0.12], { at: [x, 0.8, z], color: '#33302c', bevel: 0 }); b.box('iron', [0.7, 0.12, 0.12], { at: [x, 1.15, z], color: '#33302c', bevel: 0 }); } b.box('ministone', [0.9, 0.2, 1.4], { at: [x, 0.16, z + 0.8], color: '#a29b8d', bevel: 0.04 }); } });
  b.at([0, 0, 0], 0, () => { const y = ht(70, -43); for (let i = 0; i < 9; i++) { const a = (150 + i * 14) * D2R; const x = 74.5 + Math.cos(a) * 9.4, z = -47.4 + -Math.sin(a) * -9.4; if (Math.abs(x) < 74.6 && Math.abs(z) < 49.6) { b.box('ministone', [0.36, 1.1, 0.36], { at: [x, ht(x, z) + 0.5, z], color: '#a79c88', bevel: 0.03 }); } } b.box('wood', [2.2, 0.16, 0.7], { at: [71.5, y + 0.6, -48], rot: [0, 30, 0], color: '#7a5a3a', bevel: 0.03 }); b.box('wood', [0.16, 2.2, 0.16], { at: [66.4, ht(66.4, -46) + 1, -46.6], color: '#5f452d', bevel: 0 }); b.box('wood', [1.9, 0.6, 0.12], { at: [66.4, ht(66.4, -46) + 1.8, -46.5], rot: [0, 16, 0], color: '#8a6a45', bevel: 0.02 }); });
  // Barrière de la route du Belvédère
  b.at([30, ht(30, -18.6), -18.8], -35, () => { b.box('satin', [0.3, 1.2, 0.3], { at: [-2, 0.6, 0], color: '#d8d3c6', bevel: 0.02 }); for (let i = 0; i < 5; i++) b.box('satin', [0.9, 0.16, 0.1], { at: [-1.5 + i * 0.9, 1.05, 0], color: i % 2 ? '#e9e4d8' : '#b3382f', bevel: 0 }); });
  // Arbres
  const T = [[-70, -8, 7], [-72, 10, 6], [-68, -46, 8], [-56, -44, 7], [-52, -46, 6], [-38, -45, 7], [-14, -46, 8], [-2, -46, 6], [12, -46, 7], [24, -46, 8], [40, -46, 7], [48, -40, 6], [54, -46, 5], [60, -24, 6], [66, -20, 7], [70, -10, 6], [72, 20, 6], [70, 34, 7], [52, 32, 6], [38, 12, 5], [40, 0, 5.4], [-34, 14, 5], [-34, 20, 6], [-70, 24, 6], [-14, -42, 5], [58, 2, 5]]; T.forEach(([x, z, h]) => tree(b, x, z, h, z < st.snowZ)); [[-8, 1.5, 6], [12, 1.5, 6], [-10, -11.4, 5.4], [-48, -8.4, 5], [22, 36.8, 5], [-34, 32, 5]].forEach(([x, z, h]) => tree(b, x, z, h, false, true));
  if (st.extra) st.extra(b); real.add(b.build({ name: 'ville' })); real.scale.setScalar(K);
  // Halos
  const hal = new THREE.Group(); hal.name = 'halos'; if (st.lamps) LAMPS.forEach(([x, z]) => hal.add(halo(x, z, 6.4, '#ffb35c', st.haloA ?? 0.42))); hal.add(halo(15.8, 5, 7, '#ffb35c', (st.haloA ?? 0.42) * 0.9)); if (st.no7) hal.add(halo(-21, 37.2, 4.2, '#ffae50', (st.haloA ?? 0.42) * 0.9)); hal.add(halo(-4, 3.4, 5, '#ffae50', (st.haloA ?? 0.42) * 0.8)); real.add(hal);
  // Figurines : 3,4 cm
  const figs = {}; for (const [id, [x, z, a = 0, y = null]] of Object.entries(st.figures || {})) { const f = N.miniFigure((st.defs || {})[id] || {}, (id === 'mina' ? 1.25 : 1.72) * (st.big || 1)); f.position.set(x, (y ?? ht(x, z)) + (z < st.snowZ ? 0.18 : 0), z); f.rotation.y = a * D2R; f.userData.id = id; real.add(f); figs[id] = f; }
  G.userData = { real, figs, halos: hal, ht }; return G;
}
export const at = (x, z, up = 0) => [x * K, (ht(x, z) + up) * K, z * K];
// L'église seule (pour l'allumer et l'éteindre pendant le film)
export function churchOnly(o = {}) { const b = new N.Builder({ uv: K }); church(b, { snowZ: SNOWZ, ...o }, o); const g = b.build({ name: 'eglise' }); g.scale.setScalar(K); return g; }

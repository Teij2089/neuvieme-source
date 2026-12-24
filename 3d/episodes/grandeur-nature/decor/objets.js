// Les preuves à prendre en main. Mêmes matières et mêmes mesures que dans les décors.
// Ce fichier est public : les inscriptions à lire (nombres, noms, dates) sont ajoutées par les données chiffrées de l'épisode.
import * as THREE from 'three';
import * as V from './ville.js';
import { stepladder } from './atelier.js';
import { GENS } from './personnes.js';
const N = window.NS3D; const K = V.K;

// ---------- La petite église, démontée de la table avec la boîte de son horloge ----------
export function eglise() {
  const root = new THREE.Group(); const g = V.churchOnly({ bent: true, lit: false, clock: [22, 45] }); g.position.set(7 * K, -V.ht(-9, -18) * K, 18 * K); root.add(g);
  const b = new N.Builder(); b.box('powder', [0.69, 0.008, 0.262], { at: [0, -0.001, 0], color: '#f3f6fb', bevel: 0.0035 }); b.box('varnish', [0.7, 0.014, 0.272], { at: [0, -0.011, 0], color: '#7d5130', bevel: 0.004 }); b.box('varnish', [0.68, 0.082, 0.25], { at: [0, -0.058, 0], color: '#8a5c38', bevel: 0.006 }); b.box('wood', [0.666, 0.005, 0.236], { at: [0, -0.1, 0], color: '#b08a5c', bevel: 0.001 });
  for (const x of [-1, 1]) for (const z of [-1, 1]) { b.cyl('brass', 0.0058, 0.0058, 0.003, { at: [x * 0.312, -0.103, z * 0.1], color: '#d9b25f', seg: 14 }); b.box('flat', [0.009, 0.0006, 0.0014], { at: [x * 0.312, -0.1047, z * 0.1], rot: [0, 30 * x * z, 0], color: '#5a4420', bevel: 0 }); }
  // Dessous : un bouton de cuivre dans sa cuvette, poli par l'usage
  b.lathe('brass', [[0.02, 0], [0.02, 0.0035], [0.015, 0.0045], [0.0125, 0.002], [0.0001, 0.002]], { at: [0.05, -0.1026, 0.03], rot: [180, 0, 0], color: '#a57f3c', seg: 30 }); b.ball('brass', 0.0095, { at: [0.05, -0.105, 0.03], scale: [1, 0.55, 1], color: '#ffdf92', seg: 20 });
  // Le fil rouge, déchiré ; ses brins de cuivre
  const f = [[0.18, -0.055, -0.124], [0.181, -0.062, -0.146], [0.196, -0.078, -0.166], [0.222, -0.0935, -0.172], [0.252, -0.0975, -0.162]]; b.cyl('brass', 0.007, 0.007, 0.004, { at: [0.18, -0.055, -0.1255], rot: [90, 0, 0], color: '#caa35a', seg: 16 }); b.tube('rubber', f, 0.0034, { color: '#b3382f', steps: 26 });
  for (let i = 0; i < 5; i++) { const a = i * 1.26; b.tube('brass', [[0.251, -0.0975, -0.162], [0.26, -0.0972 + Math.cos(a) * 0.002, -0.1585 + Math.sin(a) * 0.002], [0.268, -0.096 + Math.cos(a) * 0.005, -0.155 + Math.sin(a) * 0.006]], 0.0005, { color: '#e2975a', steps: 6, seg: 4 }); }
  // Au bout du coq : une goutte brune
  b.ball('gloss', 0.0016, { at: COQ, color: '#4d1410', scale: [1, 1.25, 1], seg: 10 }); root.add(b.build({ name: 'socle' })); return root;
}
// Pointe du bec, dans le repère de l'objet (coq tordu de 24°, tourné de 35°).
const COQ = (() => { const t = (24 * Math.PI) / 180, y = (35 * Math.PI) / 180; const x0 = 0.52, y0 = 0.56; const x1 = x0 * Math.cos(t) - y0 * Math.sin(t), y1 = x0 * Math.sin(t) + y0 * Math.cos(t); return [(9 + x1 * Math.cos(y)) * K, (23.9 + y1) * K, -x1 * Math.sin(y) * K]; })();

// ---------- La maison du 7 : le haut se soulève comme un couvercle ----------
export function maison7() {
  const W = 8, D = 6, H = 2.9, T = 0.24; const wall = '#d99a5b', roof = '#a3452e', sh = '#2e6f86', iv = '#efe9dc', oak = '#c39a62', cream = '#ead9b4'; const zf = D / 2;
  const mur = (b, w, h, holes, at, ry, c = wall, t = T) => b.at(at, ry, () => b.extrude('plaster', [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], t, { holes: holes.map(([x, y, a, e]) => [[x - a / 2, y], [x - a / 2, y + e], [x + a / 2, y + e], [x + a / 2, y]]), color: c, uv: 12 }));
  const fen = (b, at, ry, on) => b.at(at, ry, () => { const w = 1, h = 1.36; for (const s of [-1, 1]) { b.box('satin', [0.1, h + 0.2, 0.16], { at: [s * (w / 2 + 0.02), h / 2, 0], color: iv, bevel: 0.01 }); b.box('satin', [w + 0.2, 0.1, 0.16], { at: [0, h / 2 + s * (h / 2 + 0.02), 0], color: iv, bevel: 0.01 }); b.at([s * (w / 2 + 0.42), h / 2, 0.1], s * 7, () => { b.box('satin', [0.6, h + 0.16, 0.07], { color: sh, bevel: 0.015 }); for (const y of [-0.4, 0, 0.4]) b.box('satin', [0.5, 0.06, 0.03], { at: [0, y, 0.045], color: '#255c70', bevel: 0.005 }); }); } b.box('satin', [0.06, h, 0.06], { at: [0, h / 2, 0], color: iv, bevel: 0 }); b.box('satin', [w, 0.05, 0.06], { at: [0, h * 0.62, 0], color: iv, bevel: 0 }); b.box('ministone', [w + 0.4, 0.12, 0.34], { at: [0, -0.1, 0.06], color: '#c9bda4', bevel: 0.02 }); b.quad('glass', w, h, { at: [0, h / 2, 0.01], color: on ? '#ffd9a0' : '#cfe2ee' }); });
  const F0 = [[-2.6, 0.95, 1, 1.36], [0, 0, 1.16, 2.24], [2.6, 0.95, 1, 1.36]], F1 = [[-2.6, 0.8, 1, 1.36], [0, 0.8, 1, 1.36], [2.6, 0.8, 1, 1.36]], S0 = [[0.6, 0.95, 1, 1.36]], B0 = [[2.6, 0.95, 1, 1.36]];
  const b = new N.Builder({ uv: K });
  // Socle, plancher, seuil
  b.box('ministone', [W + 1, 0.7, D + 1.5], { at: [0, -0.42, 0.25], color: '#a39a8a', bevel: 0.06 }); b.box('wood', [W + 0.6, 0.16, D + 1.1], { at: [0, -0.84, 0.25], color: '#7a5736', bevel: 0.04 }); b.box('planks', [W - 0.3, 0.1, D - 0.3], { at: [0, -0.03, 0], color: '#b98a58', bevel: 0, uv: 4 }); b.box('ministone', [1.8, 0.16, 0.8], { at: [0, 0.0, zf + 0.42], color: '#b8ad9a', bevel: 0.03 });
  // Murs du bas, dehors puis dedans
  mur(b, W, H, F0, [0, 0, zf - T], 0); mur(b, W, H, B0, [0, 0, -zf + T], 180); mur(b, D - 2 * T, H, S0, [W / 2 - T, 0, 0], 90); mur(b, D - 2 * T, H, S0.map(([x, ...r]) => [-x, ...r]), [-W / 2 + T, 0, 0], -90);
  mur(b, W - 2 * T, H - 0.02, F0, [0, 0, zf - T - 0.03], 0, cream, 0.03); mur(b, W - 2 * T, H - 0.02, B0, [0, 0, -zf + T + 0.03], 180, cream, 0.03); mur(b, D - 2 * T, H - 0.02, S0, [W / 2 - T - 0.03, 0, 0], 90, cream, 0.03); mur(b, D - 2 * T, H - 0.02, S0.map(([x, ...r]) => [-x, ...r]), [-W / 2 + T + 0.03, 0, 0], -90, cream, 0.03);
  for (const [x] of [F0[0], F0[2]]) fen(b, [x, 0.95, zf - 0.04], 0, x < 0); fen(b, [-2.6, 0.95, -zf + 0.04], 180); fen(b, [W / 2 - 0.04, 0.95, -0.6], 90); fen(b, [-W / 2 + 0.04, 0.95, -0.6], -90);
  // La porte n'est plus là : il l'a emportée. Restent les gonds.
  for (const s of [-1, 1]) b.box('satin', [0.12, 2.34, 0.3], { at: [s * 0.64, 1.17, zf - 0.1], color: iv, bevel: 0.02 }); b.box('satin', [1.4, 0.12, 0.3], { at: [0, 2.32, zf - 0.1], color: iv, bevel: 0.02 }); for (const y of [0.5, 1.8]) b.cyl('iron', 0.04, 0.04, 0.16, { at: [-0.56, y, zf + 0.05], color: '#2f3335', seg: 8 });
  b.box('gloss', [0.6, 0.5, 0.05], { at: [1.12, 1.95, zf + 0.03], color: '#1f3f7a', bevel: 0.02 });
  // L'escalier d'Ernest : quinze marches, leur nez arrondi, une rampe à petits barreaux
  const n = 15, x0 = -2.5, tr = 0.27, ri = H / n, zs = -zf + T + 0.62; for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * tr, y = (i + 1) * ri; b.box('wood', [tr + 0.05, 0.055, 1.02], { at: [x, y - 0.028, zs], color: oak, bevel: 0.014, vary: 0.1 }); if (i > 0) b.cyl('wood', 0.018, 0.018, 0.86, { at: [x - 0.02, y + 0.43, zs + 0.46], color: '#d8b27a', seg: 6 }); }
  const LL = n * tr, a = (Math.atan2(H, LL) * 180) / Math.PI, len = Math.hypot(LL, H); for (const s of [-1, 1]) b.box('wood', [len, 0.24, 0.06], { at: [x0 + LL / 2, H / 2 - 0.12, zs + s * 0.49], rot: [0, 0, a], color: '#a87b46', bevel: 0.012 }); b.box('wood', [len - 0.3, 0.075, 0.075], { at: [x0 + LL / 2 + 0.06, H / 2 + 0.92, zs + 0.46], rot: [0, 0, a], color: '#8f6236', bevel: 0.03 }); b.box('wood', [0.13, 1.2, 0.13], { at: [x0 + 0.02, 0.6, zs + 0.46], color: '#8f6236', bevel: 0.02 }); b.ball('varnish', 0.1, { at: [x0 + 0.02, 1.28, zs + 0.46], color: '#a8713c', seg: 14 });
  // La cuisine : la lampe, la table, deux chaises, l'évier, le poêle, un buffet
  b.cyl('iron', 0.012, 0.012, 0.9, { at: [-2.5, H - 0.5, 1.2], color: '#2f3335', seg: 6 }); b.lathe('enamel', [[0.04, 0.2], [0.09, 0.17], [0.34, 0], [0.33, -0.01], [0.08, 0.15], [0.03, 0.18]], { at: [-2.5, H - 1.12, 1.2], color: '#3c7a5a', seg: 20 }); b.ball('glow', 0.12, { at: [-2.5, H - 1.12, 1.2], color: '#ffd08a', seg: 14 });
  b.box('wood', [1.5, 0.08, 0.95], { at: [-2.35, 0.76, 1.15], color: '#b47f48', bevel: 0.02 }); for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('wood', [0.08, 0.74, 0.08], { at: [-2.35 + x * 0.66, 0.37, 1.15 + z * 0.38], color: '#a06f3c', bevel: 0.01 }); for (const s of [-1, 1]) b.at([-2.35 + s * 1.05, 0, 1.15], s > 0 ? -90 : 90, () => { b.box('wood', [0.44, 0.05, 0.42], { at: [0, 0.46, 0], color: '#9c6a38', bevel: 0.01 }); b.box('wood', [0.44, 0.5, 0.04], { at: [0, 0.76, -0.2], color: '#9c6a38', bevel: 0.01 }); for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('wood', [0.045, 0.46, 0.045], { at: [x * 0.18, 0.23, z * 0.17], color: '#8a5c30', bevel: 0 }); }); for (const x of [-2.6, -2.1]) b.cyl('enamel', 0.07, 0.05, 0.11, { at: [x, 0.86, 1.15], color: x < -2.3 ? '#efe6d2' : '#6f86a8', seg: 12 });
  b.box('satin', [0.62, 0.86, 2.0], { at: [-W / 2 + T + 0.38, 0.43, -0.7], color: '#dfe5dc', bevel: 0.02 }); b.box('ministone', [0.68, 0.07, 2.08], { at: [-W / 2 + T + 0.38, 0.89, -0.7], color: '#8d9490', bevel: 0.01 }); b.box('iron', [0.8, 1.0, 0.7], { at: [3.1, 0.5, 1.7], color: '#2b2f31', bevel: 0.04 }); b.box('glow', [0.34, 0.24, 0.02], { at: [3.1, 0.5, 1.34], color: '#c2571c', bevel: 0 }); b.cyl('iron', 0.09, 0.09, H - 1, { at: [3.1, 1 + (H - 1) / 2, 1.8], color: '#2b2f31', seg: 12 });
  b.box('varnish', [0.5, 1.9, 1.5], { at: [3.4, 0.95, -0.9], color: '#7d5130', bevel: 0.02 }); for (let i = 0; i < 4; i++) b.box('enamel', [0.05, 0.28, 0.28], { at: [3.12, 1.45, -1.4 + i * 0.33], color: ['#6f86a8', '#efe6d2', '#a3452e', '#efe6d2'][i], bevel: 0.01 }); b.box('wool', [2.1, 0.03, 1.3], { at: [0.9, 0.03, 0.9], color: '#8d3a34', bevel: 0.01 }); b.box('wool', [1.8, 0.032, 1.0], { at: [0.9, 0.034, 0.9], color: '#d8b27a', bevel: 0.01 });
  const bas = b.build({ name: 'bas' });
  // Le haut : l'étage, le toit, la cheminée. L'origine est la charnière, sur l'arête arrière.
  const u = new N.Builder({ uv: K }); const P = (x, y, z) => [x, y, z + zf]; const h1 = 2.75, rh = D * 0.42;
  u.box('planks', [W - 0.02, 0.1, D - 0.02], { at: P(0, 0.05, 0), color: '#a5794a', bevel: 0, uv: 4 }); mur(u, W, h1, F1, P(0, 0, zf - T), 0); mur(u, W, h1, [[-2.6, 0.8, 1, 1.36], [2.6, 0.8, 1, 1.36]], P(0, 0, -zf + T), 180); mur(u, D - 2 * T, h1, S0, P(W / 2 - T, 0, 0), 90); mur(u, D - 2 * T, h1, S0.map(([x, ...r]) => [-x, ...r]), P(-W / 2 + T, 0, 0), -90);
  for (let i = 0; i < 7; i++) u.box('wood', [0.16, 0.14, D - 0.7], { at: P(-3.3 + i * 1.1, -0.06, 0), color: '#7a5230', bevel: 0.02 });
  for (const [x] of F1) fen(u, P(x, 0.8, zf - 0.04), 0); for (const x of [-2.6, 2.6]) fen(u, P(x, 0.8, -zf + 0.04), 180); fen(u, P(W / 2 - 0.04, 0.95, -0.6), 90); fen(u, P(-W / 2 + 0.04, 0.95, -0.6), -90); u.box('satin', [W + 0.14, 0.16, D + 0.14], { at: P(0, 0.02, 0), color: '#c98a4c', bevel: 0.03 });
  for (const s of [-1, 1]) u.at(P(s * (W / 2 - T / 2), h1, 0), 90, () => u.extrude('plaster', [[-zf, 0], [zf, 0], [0, rh]], T, { at: [0, 0, -T / 2], color: wall, uv: 12 }));
  const sl = Math.hypot(zf + 0.5, rh * (1 + 1 / D)), ang = (Math.atan2(rh, zf) * 180) / Math.PI; for (const s of [-1, 1]) { u.box('tiles', [W + 0.9, 0.2, sl], { at: P(0, h1 + rh / 2 - 0.1, s * (D / 4 + 0.13)), rot: [s * ang, 0, 0], color: roof, bevel: 0.04, vary: 0.1 }); u.box('wood', [W + 0.94, 0.2, 0.1], { at: P(0, h1 - 0.3, s * (zf + 0.46)), color: '#7a5736', bevel: 0.02 }); } u.cyl('tiles', 0.15, 0.15, W + 0.92, { at: P(0, h1 + rh + 0.05, 0), rot: [0, 0, 90], color: '#8f3b27', seg: 10 });
  u.box('ministone', [0.9, 2.2, 0.8], { at: P(2.3, h1 + rh * 0.8, -0.7), color: '#9d7d68', bevel: 0.04 }); u.box('ministone', [1.12, 0.18, 1.02], { at: P(2.3, h1 + rh * 0.8 + 1.15, -0.7), color: '#7f6a5c', bevel: 0.03 }); for (const s of [-1, 1]) u.cyl('tiles', 0.13, 0.16, 0.36, { at: P(2.3 + s * 0.22, h1 + rh * 0.8 + 1.4, -0.7), color: '#a55a3c', seg: 10 });
  const toit = u.build({ name: 'toit' }); const root = new THREE.Group(); bas.scale.setScalar(K); toit.scale.setScalar(K); toit.position.set(0, H * K, -zf * K); root.add(bas, toit);
  const l = new THREE.PointLight('#ffb765', 0.0105, 0.34, 2); l.position.set(-2.5 * K, 1.55 * K, 1.2 * K); root.add(l); return { root, groups: { toit } };
}

// ---------- La petite femme cassée ----------
const S0 = 0.029;
export function figurine0() {
  const root = new THREE.Group(); const f = N.figure(GENS.blanche, {}); f.scale.setScalar(S0); const hd = f.userData.head; f.remove(hd); root.add(f);
  const c = new N.Builder(); [['#c4413d', -24, 8], ['#3b62a8', 14, -14], ['#8d9296', 40, 20]].forEach(([col, a, t]) => c.at([0, 0.035, -0.152], [t, 0, a], () => { c.cyl('varnish', 0.0075, 0.0075, 0.17, { color: col, seg: 8 }); c.cyl('wood', 0.001, 0.0075, 0.02, { at: [0, 0.095, 0], color: '#e6c79a', seg: 8 }); })); c.cyl('wood', 0.045, 0.045, 0.006, { at: [0, -0.112, 0], color: '#e3c594', seg: 16 }); hd.add(c.build());
  hd.scale.setScalar(S0); hd.position.set(0.0122, 0.0038, 0.0052); hd.rotation.set(-0.55, 0.62, -0.95, 'YXZ'); root.add(hd);
  // Le cou à vif ; la colle ; une peluche de laine
  const b = new N.Builder(); b.at([0, 0, 0], 0, () => { b.lathe('wood', [[0.001, 0.822], [0.018, 0.826], [0.034, 0.818], [0.045, 0.806], [0.046, 0.79]], { color: '#e3c594', seg: 14 }); b.ball('gloss', 0.03, { at: [-0.17, 0.076, 0.15], scale: [1.5, 0.3, 1], color: '#e9dcb8', seg: 12 }); for (let i = 0; i < 7; i++) { const a = i * 0.9; b.tube('wool', [[-0.17, 0.082, 0.15], [-0.19 - Math.cos(a) * 0.03, 0.1 + (i % 3) * 0.02, 0.17 + Math.sin(a) * 0.03], [-0.21 + Math.sin(a * 2) * 0.05, 0.12 + (i % 2) * 0.03, 0.19 + Math.cos(a) * 0.05], [-0.2 + Math.cos(a * 3) * 0.05, 0.09 + (i % 4) * 0.02, 0.2 + Math.sin(a * 2) * 0.05]], 0.0042, { color: '#e0a32e', steps: 14, seg: 5 }); } }, S0); root.add(b.build({ name: 'restes' })); return root;
}

// ---------- L'escabeau de bois ----------
export function escabeau() {
  const b = new N.Builder(); stepladder(b, { alu: false, strap: '#5d7a4a' }); for (const s of [-1, 1]) for (const z of [-0.292, 0.234]) { b.cyl('brass', 0.0085, 0.0085, 0.004, { at: [s * 0.198, 0.62, z], rot: [0, 0, 90], color: '#e2b75e', seg: 14 }); }
  for (let i = 1; i <= 5; i++) { const y = i * 0.29; b.box('powder', [0.3 - (i % 2) * 0.07, 0.004, 0.03], { at: [(i % 2 ? -1 : 1) * 0.04, y - 0.015, 0.36 - y * Math.tan((12 * Math.PI) / 180) - 0.028], color: '#eef2f8', bevel: 0.001 }); }
  // Pieds : rainures à la main, puis rayures fraîches, claires, toutes dans le même sens
  for (const s of [-1, 1]) for (const [z, d] of [[0.36, 0.07], [-0.42, 0.045]]) { for (let i = 0; i < 4; i++) b.box('flat', [0.03, 0.002, 0.003], { at: [s * 0.226, 0.0012, z - d / 2 + 0.012 + (i * d) / 4.4], color: '#5a3d22', bevel: 0 }); for (let i = 0; i < 3; i++) b.box('flat', [0.0022, 0.0026, d * 0.9], { at: [s * 0.226 - 0.009 + i * 0.008, 0.0009, z], rot: [0, 6, 0], color: '#f0d9b0', bevel: 0 }); }
  return b.build({ name: 'escabeau' });
}

// ---------- La figurine au manteau bleu ----------
const S16 = 0.034;
export function figurine16() {
  const root = new THREE.Group(); const f = N.figure(GENS.s5, {}); f.scale.setScalar(S16); root.add(f); const b = new N.Builder();
  b.at([0, 0, 0], 0, () => { for (const [x, z, r, c] of [[0, 0, 0.13, 0.05], [0.09, 0.07, 0.07, 0.04], [-0.1, -0.05, 0.08, 0.045], [0.02, -0.12, 0.06, 0.035], [-0.06, 0.1, 0.055, 0.03]]) b.ball('powder', r, { at: [x, 0.001, z], scale: [1, c, 1], color: '#f3f6fb', seg: 16 }); b.at([0.092, 0.452, 0.108], [-10, 26, 9], () => { b.box('paper', [0.062, 0.07, 0.006], { color: '#f6efdd', bevel: 0.001 }); b.extrude('paper', [[-0.031, 0], [0.031, 0], [0, -0.032]], 0.002, { at: [0, 0.035, 0.0032], color: '#e6d9ba' }); }); }, S16); root.add(b.build({ name: 'neige' })); return root;
}

// ---------- L'appareil photo ----------
export function appareil() {
  const b = new N.Builder({ uv: 2 }); const noir = '#1d1e20', gris = '#2c2e31'; const cx = 0.012;
  const rr = (w, h, r) => { const p = []; for (const [x, y, a] of [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]]) for (let i = 0; i <= 5; i++) { const t = ((a + i * 18) * Math.PI) / 180; p.push([x + Math.cos(t) * r, y + Math.sin(t) * r]); } return p; }; const rond = (r, n = 40) => [...Array(n)].map((_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r]);
  b.box('plastic', [0.142, 0.084, 0.03], { at: [0, 0, -0.013], color: noir, bevel: 0.007 }); b.extrude('plastic', rr(0.14, 0.08, 0.009), 0.022, { holes: [rond(0.0272)], at: [0, 0, 0.001], color: noir }); b.extrude('leather', rr(0.134, 0.05, 0.004), 0.0012, { holes: [rond(0.0335)], at: [0, -0.008, 0.0228], color: '#3a332c' });
  b.capsule('leather', 0.012, 0.045, { at: [-0.059, -0.006, 0.022], scale: [1.05, 1, 1.25], color: '#2f2a26', seg: 18 }); b.box('satin', [0.14, 0.014, 0.042], { at: [0, 0.043, -0.002], color: gris, bevel: 0.006 }); b.extrude('satin', [[-0.029, 0], [0.029, 0], [0.018, 0.021], [-0.018, 0.021]], 0.036, { at: [cx, 0.046, -0.02], color: gris, bevel: 0.0022 }); b.box('steel', [0.021, 0.0024, 0.02], { at: [cx, 0.0705, -0.004], color: '#b9bec2', bevel: 0.0006 }); b.box('plastic', [0.03, 0.018, 0.008], { at: [cx, 0.056, -0.028], color: '#101113', bevel: 0.004 });
  for (const [x, r, h] of [[-0.046, 0.0105, 0.009], [0.056, 0.0095, 0.008]]) { b.cyl('steel', r, r, h, { at: [x, 0.0535, -0.004], color: '#8f959a', seg: 30 }); for (let i = 0; i < 20; i++) b.box('steel', [0.0011, h * 0.8, 0.0011], { at: [x + Math.cos(i * 0.314) * r, 0.0535, -0.004 + Math.sin(i * 0.314) * r], color: '#5d6266', bevel: 0 }); } b.cyl('steel', 0.0052, 0.0052, 0.007, { at: [-0.06, 0.052, 0.013], color: '#d9dde0', seg: 20 }); b.ball('gloss', 0.0022, { at: [-0.033, 0.0505, 0.012], color: '#a52a22', seg: 10 });
  // Baïonnette, chambre noire, capteur et ses poussières
  b.ring('steel', 0.0298, 0.0024, { at: [cx, 0, 0.0235], color: '#d5dade', seg: 48 }); b.cyl('matte', 0.027, 0.027, 0.0205, { at: [cx, 0, 0.0128], rot: [90, 0, 0], open: true, color: '#0b0b0c', seg: 40, scale: [-1, 1, 1] }); b.box('matte', [0.056, 0.056, 0.001], { at: [cx, 0, 0.0024], color: '#0d0d0f', bevel: 0 }); b.box('gloss', [0.038, 0.0255, 0.0012], { at: [cx, 0, 0.0034], color: '#33507e', bevel: 0.0004 }); for (const s of [-1, 1]) b.box('brass', [0.04, 0.0012, 0.0006], { at: [cx, s * 0.0148, 0.0034], color: '#d9b25f', bevel: 0 });
  for (const [x, y, r] of [[-0.0132, -0.0062, 0.00062], [-0.0098, -0.0091, 0.0005], [-0.0148, -0.0102, 0.00056]]) b.ball('wool', r, { at: [cx + x, y, 0.0042], color: '#17130f', seg: 8 });
  // Dos : écran, boutons ; dessous : pas de vis et plaquette
  b.box('gloss', [0.074, 0.05, 0.002], { at: [-0.012, -0.007, -0.0285], color: '#0c1118', bevel: 0.001 }); for (let i = 0; i < 4; i++) b.cyl('rubber', 0.0042, 0.0042, 0.003, { at: [0.046, 0.017 - i * 0.0135, -0.0285], rot: [90, 0, 0], color: '#3a3d41', seg: 14 }); b.cyl('steel', 0.0085, 0.0085, 0.0014, { at: [cx, -0.0425, -0.006], color: '#a9aeb2', seg: 24 }); b.cyl('flat', 0.0034, 0.0034, 0.0016, { at: [cx, -0.0428, -0.006], color: '#141414', seg: 16 }); b.box('brass', [0.044, 0.0012, 0.017], { at: [-0.038, -0.0424, -0.006], color: '#d9b96c', bevel: 0.0005 });
  // Courroie de cuir, passée dans ses deux anneaux
  for (const s of [-1, 1]) b.ring('steel', 0.0045, 0.0009, { at: [s * 0.0735, 0.036, -0.004], rot: [0, 90, 0], color: '#cfd4d8', seg: 14, rows: 5 }); b.tube('leather', [[-0.0745, 0.032, -0.004], [-0.092, 0.004, -0.02], [-0.088, -0.034, -0.05], [-0.03, -0.0405, -0.082], [0.045, -0.0405, -0.08], [0.092, -0.034, -0.05], [0.094, 0.004, -0.02], [0.0745, 0.032, -0.004]], 0.0036, { color: '#7a4a2a', steps: 60, seg: 6 });
  const corps = b.build({ name: 'corps' });
  // L'objectif : il se dévisse et vient se poser à côté
  const o = new N.Builder({ uv: 2 }); const cy = (m, r1, r2, h, z, c, seg = 44) => o.cyl(m, r1, r2, h, { at: [0, 0, z + h / 2], rot: [90, 0, 0], color: c, seg }); cy('steel', 0.0305, 0.0305, 0.004, 0, '#c4c9cd'); cy('satin', 0.0335, 0.0325, 0.011, 0.004, '#232527'); cy('satin', 0.0345, 0.0345, 0.012, 0.015, '#2f3134'); cy('rubber', 0.0365, 0.0365, 0.017, 0.027, '#191a1b'); for (let i = 0; i < 44; i++) { const a = (i / 44) * Math.PI * 2; o.box('rubber', [0.0021, 0.0016, 0.0155], { at: [Math.cos(a) * 0.0366, Math.sin(a) * 0.0366, 0.0355], rot: [0, 0, (a * 180) / Math.PI - 90], color: '#26282a', bevel: 0 }); }
  cy('satin', 0.0345, 0.0355, 0.008, 0.044, '#232527'); o.ring('satin', 0.0305, 0.0038, { at: [0, 0, 0.052], color: '#1b1c1e', seg: 48 }); o.cyl('matte', 0.0285, 0.0205, 0.012, { at: [0, 0, 0.0465], rot: [90, 0, 0], open: true, color: '#101113', seg: 40, scale: [-1, 1, 1] }); o.ball('gloss', 0.021, { at: [0, 0, 0.034], scale: [1, 1, 0.42], color: '#26375c', seg: 32 }); o.ring('satin', 0.034, 0.0008, { at: [0, 0, 0.0268], color: '#c8963e', seg: 48, rows: 5 });
  const objectif = o.build({ name: 'objectif' }); objectif.position.set(cx, 0, 0.0245); const root = new THREE.Group(); root.add(corps, objectif); return { root, groups: { objectif } };
}
for (const [k, f] of Object.entries({ eglise, maison7, figurine0, escabeau, figurine16, appareil })) N.define('objet-' + k, f);

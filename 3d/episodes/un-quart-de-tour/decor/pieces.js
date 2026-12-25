// Pièces communes aux décors de l'Alcyon, à l'échelle un : une unité = un mètre.
// Plaques, rambardes, lampes, casque, mer, pluie, et les postures des figurines. Aucun texte d'enquête ici : ce fichier est public.
import * as THREE from 'three';
import { hash, vn, D2R, clamp } from './alcyon.js';
const N = window.NS3D;

export const T = { vert: '#3b7058', frais: '#43a27e', jaune: '#e2b02c', minium: '#8e4532', acier: '#66747c', sombre: '#2a3338', mur: '#bfc7c5', neuf: '#b9c4c9', orange: '#d9591f', sel: '#eef2ef', rouille: ['#7b4c31', '#8b5a39', '#6d432d', '#946340'] };
export const rouille = (n) => T.rouille[Math.floor(hash(n, 3) * 4)];

// Une plaque : un mètre sur un mètre. Les barres porteuses vont d'une poutre à l'autre (selon z) ; tournée d'un quart, elles ne reposent plus sur rien.
export function plaque(b, o = {}) {
  const c = o.color || T.rouille[0], m = o.neuf ? 'steel' : 'iron'; b.at(o.at || [0, 0, 0], o.quart ? 90 : 0, () => {
    for (let i = 0; i < 22; i++) b.box(m, [0.006, 0.03, 0.984], { at: [-0.4725 + i * 0.045, -0.016, 0], color: c, bevel: 0, vary: o.neuf ? 0.04 : 0.24 });
    for (let i = 0; i < 9; i++) b.box(m, [0.984, 0.007, 0.006], { at: [0, -0.0042, -0.44 + i * 0.11], color: c, bevel: 0, vary: 0.1 });
    for (const s of [-1, 1]) { b.box(m, [0.008, 0.034, 0.992], { at: [s * 0.492, -0.017, 0], color: c, bevel: 0 }); b.box(m, [0.992, 0.034, 0.008], { at: [0, -0.017, s * 0.492], color: c, bevel: 0 }); }
  });
}
// Vue de loin, la même plaque est une image à trous : ni scintillement, ni milliers de barreaux.
export function grille() {
  return N.canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#fff'; for (let i = 0; i < 22; i++) { c.globalAlpha = 0.92; c.fillRect((0.0275 + i * 0.045) * w - 2.8, 0, 5.6, h); } c.globalAlpha = 1; for (let i = 0; i < 9; i++) c.fillRect(0, (0.06 + i * 0.11) * h - 1.6, w, 3.2); c.fillRect(0, 0, w, 5); c.fillRect(0, h - 5, w, 5); c.fillRect(0, 0, 5, h); c.fillRect(w - 5, 0, 5, h); });
}
// list : [x, z, couleur, quart de tour ?] ; toutes les plaques lointaines en un seul maillage
export function plaquesLoin(list, y) {
  const G = list.map(([x, z, c, q]) => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); if (q) g.rotateY(Math.PI / 2); g.translate(x, y, z); const k = new THREE.Color(c), a = new Float32Array(12); for (let i = 0; i < 4; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; });
  const m = new THREE.Mesh(N.BGU.mergeGeometries(G, false), new THREE.MeshStandardMaterial({ map: grille(), transparent: true, alphaTest: 0.12, vertexColors: true, roughness: 0.72, metalness: 0.35, side: THREE.DoubleSide })); m.userData.own = true; m.receiveShadow = true; m.castShadow = false; m.renderOrder = 1; return m;
}
// Le rond poli par le pied : il ne brille que sur les barres.
export function rond(o = {}) {
  const t = N.canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.save(); c.beginPath(); c.ellipse(w / 2, h / 2, w * 0.47, h * 0.49, 0, 0, 7); c.clip(); const g = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2); g.addColorStop(0, '#ffffff'); g.addColorStop(0.72, '#f2f5f5'); g.addColorStop(1, 'rgba(226,232,232,.1)'); c.fillStyle = g; const s = o.d || 0.3, p = 0.045 / s; for (let i = -9; i < 10; i++) c.fillRect((0.5 + (i + 0.5) * p) * w - (0.0042 / s) * w, 0, (0.0084 / s) * w, h); for (let i = -4; i < 5; i++) c.fillRect(0, (0.5 + i * (0.11 / s)) * h - (0.004 / s) * h, w, (0.008 / s) * h); c.restore(); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(o.d || 0.3, o.d || 0.3), new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.16, metalness: 0.75, emissive: '#dfe9ea', emissiveIntensity: 0.16, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.userData.own = true; m.userData.ghost = true; m.renderOrder = 2; return m;
}
// Quatre attaches par plaque, au bout des barres porteuses.
export const COINS = [[-0.36, -0.462], [0.36, -0.462], [0.36, 0.462], [-0.36, 0.462]];
export function attaches(b, x, y, z, o = {}) {
  const c = o.neuf ? '#eef3f5' : '#55331f', m = o.neuf ? 'steel' : 'iron';
  for (const [dx, dz] of COINS) b.at([x + dx, y, z + dz], 0, () => { b.box(m, [0.07, 0.009, 0.034], { at: [0, 0.006, 0], color: c, bevel: 0.002 }); b.cyl(m, 0.0115, 0.0115, 0.013, { at: [0, 0.016, 0], color: c, seg: 6 }); b.cyl(m, 0.005, 0.005, 0.1, { at: [0, -0.03, 0], color: c, seg: 6 }); b.box(m, [0.056, 0.007, 0.03], { at: [0, -0.062, 0], color: c, bevel: 0.001 }); });
}
// Rambarde droite, selon x : montants, main courante, lisse du milieu.
export function garde(b, x0, x1, y, z, o = {}) {
  const c = o.color || T.vert, m = o.mat || 'satin', L = x1 - x0, n = Math.max(1, Math.round(L / (o.pas || 1.5))), cx = (x0 + x1) / 2;
  for (let i = o.debut ? 1 : 0; i <= n - (o.fin ? 1 : 0); i++) b.cyl(m, 0.02, 0.022, 1.08, { at: [x0 + (L * i) / n, y + 0.54, z], color: c, seg: 8, vary: 0.05 });
  b.cyl(m, 0.025, 0.025, L, { at: [cx, y + 1.1, z], rot: [0, 0, 90], color: c, seg: 9 }); b.cyl(m, 0.017, 0.017, L, { at: [cx, y + 0.57, z], rot: [0, 0, 90], color: c, seg: 8 });
  if (o.plinthe) b.box(m, [L, 0.1, 0.008], { at: [cx, y + 0.06, z], color: c, bevel: 0 });
}
// Applique de coursive : hublot de verre dans sa cage. Allumée ou non : c'est la lumière qui change, pas la lampe.
export function applique(b, lum, x, y, z) {
  b.box('enamel', [0.2, 0.12, 0.09], { at: [x, y, z - 0.05], color: '#3d464b', bevel: 0.03 }); lum.ball('glow', 0.08, { at: [x, y, z + 0.005], scale: [1, 0.62, 0.7], color: '#ffd89a', seg: 14, rows: 9 });
  for (const s of [-1, 0, 1]) b.ring('iron', 0.074, 0.0045, { at: [x + s * 0.04, y, z + 0.004], rot: [0, 90, 0], color: '#2b3236', seg: 14, rows: 5, scale: [0.9, 0.72, 1] });
}
// Halo de lampe : une image douce, toujours tournée vers la caméra.
let HALO = null; const haloTex = () => HALO || (HALO = N.canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.16, 'rgba(255,255,255,.42)'); g.addColorStop(0.45, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }));
export function halos(list) { const G = new THREE.Group(); for (const [p, s, c, a] of list) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: c, transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.set(...p); m.scale.set(s, s, 1); m.userData.ghost = true; m.renderOrder = 6; G.add(m); } G.userData.ghost = true; return G; }

// Le casque : coque, visière, petite lampe devant, jugulaire. Posé : origine au milieu du bord ; « pend » : jugulaire vers le haut.
export function casque(b, o = {}) {
  const c = o.color || T.jaune; b.lathe('gloss', [[0.116, 0], [0.118, 0.012], [0.112, 0.05], [0.094, 0.096], [0.056, 0.132], [0.02, 0.146], [0.001, 0.148]], { scale: [1, 1, 1.2], color: c, seg: o.seg || 26 }); b.extrude('gloss', [[-0.09, 0], [-0.062, 0.05], [0, 0.066], [0.062, 0.05], [0.09, 0]], 0.008, { at: [0, 0.012, 0.118], rot: [96, 0, 0], color: c, bevel: 0.002 });
  for (const x of [-0.034, 0, 0.034]) b.tube('gloss', [[x, 0.09, 0.112], [x * 0.8, 0.143, 0.045], [x * 0.8, 0.146, -0.03], [x, 0.09, -0.112]], 0.0068, { color: c, steps: 14, seg: 6 }); b.lathe('satin', [[0.106, 0.002], [0.1, 0.046], [0.082, 0.09], [0.04, 0.12], [0.001, 0.126]], { scale: [1, 1, 1.2], color: '#d8cfb8', seg: 20 });
  b.box('plastic', [0.052, 0.036, 0.03], { at: [0, 0.074, 0.137], color: '#23282b', bevel: 0.006 }); b.cyl(o.allume ? 'glow' : 'gloss', 0.0145, 0.0145, 0.005, { at: [0, 0.074, 0.154], rot: [90, 0, 0], color: o.allume ? '#fff3cf' : '#5f686b', seg: 16 });
  if (o.sangle !== false) { const s = o.pend ? [[-0.112, 0.01, 0], [-0.1, 0.1, -0.06], [-0.04, 0.23, -0.085], [0, 0.27, -0.088], [0.04, 0.23, -0.085], [0.1, 0.1, -0.06], [0.112, 0.01, 0]] : [[-0.112, 0.006, 0.02], [-0.085, -0.05, 0.06], [0, -0.085, 0.085], [0.085, -0.05, 0.06], [0.112, 0.006, 0.02]]; b.tube('leather', s, 0.0055, { color: '#2a2521', steps: 26, seg: 6 }); }
}
// Pot de peinture : quinze kilos, une coulure, un pinceau en travers.
export function pot(b, x, y, z, o = {}) { b.at([x, y, z], o.r || 20, () => { b.cyl('steel', 0.135, 0.13, 0.27, { at: [0, 0.135, 0], color: '#c5cdd0', seg: 26 }); b.cyl('paper', 0.1365, 0.1325, 0.15, { at: [0, 0.13, 0], color: '#e8eee6', seg: 26, open: true }); b.box('paint', [0.13, 0.08, 0.004], { at: [0, 0.13, 0.133], color: T.frais, bevel: 0 }); b.ring('steel', 0.136, 0.006, { at: [0, 0.27, 0], rot: [90, 0, 0], color: '#dfe5e7', seg: 26, rows: 6 }); b.cyl('gloss', 0.128, 0.128, 0.004, { at: [0, 0.25, 0], color: T.frais, seg: 24 }); for (const [a, l] of [[30, 0.13], [70, 0.07], [200, 0.1], [310, 0.16]]) b.capsule('gloss', 0.008, l, { at: [Math.sin(a * D2R) * 0.136, 0.262 - l / 2, Math.cos(a * D2R) * 0.136], color: T.frais, seg: 7, rows: 3 }); b.ring('iron', 0.13, 0.0035, { at: [0, 0.255, 0.02], rot: [-52, 0, 0], arc: 180, color: '#7a8488', seg: 22, rows: 5 }); b.box('varnish', [0.026, 0.014, 0.2], { at: [0.02, 0.284, 0.02], rot: [0, 34, 0], color: '#c79a5a', bevel: 0.004 }); b.box('fabric', [0.05, 0.018, 0.07], { at: [0.095, 0.284, 0.13], rot: [0, 34, 0], color: T.frais, bevel: 0.004 }); }); }
// Barre d'un point à un autre.
export function barre(b, a, c, r, color, o = {}) { const p = new THREE.Vector3(...a), d = new THREE.Vector3(...c).sub(p), L = d.length(); const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), 'YXZ'); b.cyl(o.mat || 'enamel', o.r2 ?? r, r, L, { at: p.addScaledVector(d, 0.5).toArray(), rot: [e.x / D2R, e.y / D2R, e.z / D2R], color, seg: o.seg || 14, open: !!o.open }); }
// Boîte grise, voyant vert : une borne de ronde.
export function borne(b, x, y, z, ry, n) { b.at([x, y, z], ry, () => { b.cyl('iron', 0.028, 0.032, 1.02, { at: [0, 0.51, -0.03], color: T.sombre, seg: 10 }); b.box('enamel', [0.24, 0.32, 0.11], { at: [0, 1.16, 0], color: '#8d989c', bevel: 0.016 }); b.box('gloss', [0.17, 0.085, 0.008], { at: [0, 1.225, 0.055], color: '#10201a', bevel: 0.002 }); b.ball('glow', 0.013, { at: [0.08, 1.07, 0.056], color: '#6dff9a', seg: 12 }); b.box('plastic', [0.09, 0.055, 0.006], { at: [-0.02, 1.085, 0.055], color: '#2b3236', bevel: 0.004 }); }); void n; }
// Escalier de bord, en volées : de y0 à y1, dans une cage de dx sur dz.
export function escalier(b, x, z, y0, y1, o = {}) {
  const dx = o.dx || 1, dz = o.dz || 3.2, c = o.color || T.acier; const vol = Math.max(1, Math.round((y1 - y0) / 2.7)), H = (y1 - y0) / vol, n = 11; const pente = Math.atan2(H, dz - 0.9) / D2R, L = Math.hypot(H, dz - 0.9);
  for (let v = 0; v < vol; v++) { const s = v % 2 ? -1 : 1, y = y0 + v * H, px = x + (v % 2 ? dx / 2 + 0.06 : -dx / 2 - 0.06); for (let i = 0; i < n; i++) b.box('iron', [dx, 0.025, 0.24], { at: [px, y + (H * (i + 1)) / n, z + s * (-(dz - 0.9) / 2 + ((dz - 0.9) * (i + 0.5)) / n)], color: c, bevel: 0, vary: 0.12 }); for (const e of [-1, 1]) { b.box('iron', [0.03, 0.18, L], { at: [px + e * (dx / 2), y + H / 2, z], rot: [-s * pente, 0, 0], color: c, bevel: 0 }); b.cyl('satin', 0.018, 0.018, L, { at: [px + e * (dx / 2), y + H / 2 + 0.95, z], rot: [90 - s * pente, 0, 0], color: T.vert, seg: 7 }); for (const k of [-0.42, 0, 0.42]) b.cyl('satin', 0.014, 0.014, 0.92, { at: [px + e * (dx / 2), y + H / 2 + s * k * H + 0.46, z + k * (dz - 0.9)], color: T.vert, seg: 6 }); } b.box('iron', [2 * dx + 0.2, 0.04, 0.72], { at: [x, y + H, z + s * (dz / 2 - 0.2)], color: c, bevel: 0 }); }
}

// ---------- La mer, la nuit : des vagues qui bougent, de l'écume, et rien au-delà ----------
let RIDES = null; // deux images qui se répètent : le relief des rides, et les stries de l'écume
function rides() {
  if (RIDES) return RIDES; const S = 256; const grain = (k, n) => { const L = new Float32Array(k * k); for (let i = 0; i < L.length; i++) L[i] = hash(i, n); return (u, v) => { const x = u * k, y = v * k, i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const q = (a, b) => L[((b % k) + k) % k * k + (((a % k) + k) % k)]; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; }; };
  const O = [5, 9, 17, 33, 61].map((k, i) => [grain(k, 41 + i), 1 / (1 + i * 0.75)]), W = grain(4, 51), E = [grain(14, 52), grain(41, 53)]; const H = new Float32Array(S * S), F = new Float32Array(S * S); let lo = 1e9, hi = -1e9;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x / S + (W(x / S, y / S) - 0.5) * 0.12, v = y / S; let h = 0; for (const [g, k] of O) h += k * (1 - Math.abs(2 * g(u, v) - 1)); H[y * S + x] = h; lo = Math.min(lo, h); hi = Math.max(hi, h); F[y * S + x] = E[0](u, v) * 0.6 + E[1](u, v) * 0.4; } for (let i = 0; i < H.length; i++) H[i] = (H[i] - lo) / (hi - lo);
  const toile = (f) => N.canvasTex(S, S, (c) => { const im = c.createImageData(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) f(im.data, (y * S + x) * 4, x, y); c.putImageData(im, 0, 0); }, { repeat: true }); const at = (x, y) => H[((y + S) % S) * S + ((x + S) % S)];
  const relief = toile((d, i, x, y) => { let nx = (at(x - 1, y) - at(x + 1, y)) * 5, ny = (at(x, y + 1) - at(x, y - 1)) * 5; const k = 1 / Math.sqrt(nx * nx + ny * ny + 1); d[i] = nx * k * 127 + 128; d[i + 1] = ny * k * 127 + 128; d[i + 2] = k * 127 + 128; d[i + 3] = 255; }); relief.colorSpace = THREE.NoColorSpace;
  const stries = toile((d, i, x, y) => { const v = 78 + 177 * clamp((F[y * S + x] - 0.34) * 2.3 + (at(x, y) - 0.5) * 0.5, 0, 1); d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }); return (RIDES = { relief, stries });
}
export function mer(o = {}) {
  const w = o.w || 90, d = o.d || 60, nx = o.nx || 64, nz = o.nz || 42, H = o.h || 1.1, cx = o.x || 0, cz = o.z || 0, pas = o.pas || 24; const g = new THREE.PlaneGeometry(w, d, nx, nz); g.rotateX(-Math.PI / 2); g.translate(cx, 0, cz); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / pas, (uv.getY(i) * d) / pas); const P = g.attributes.position, C = new Float32Array(P.count * 3); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); const K = P.array.slice(), k0 = (o.echelle || 1);
  const c0 = new THREE.Color(o.c0 || '#0b2430'), c1 = new THREE.Color(o.c1 || '#2f6573'), c2 = new THREE.Color(o.ecume || '#dfecea'), cf = new THREE.Color(o.fond || '#05080d'), c = new THREE.Color(); const f = (x, z, t) => Math.sin(x * 0.21 + t * 0.8 + z * 0.09) * 0.5 + Math.sin(z * 0.33 - t * 1.05 + x * 0.12) * 0.34 + Math.sin((x + z) * 0.52 + t * 1.5) * 0.16 + Math.sin(x * 0.93 - z * 0.71 + t * 2.1) * 0.09; const piles = o.piles || []; const R = rides(); const relief = R.relief.clone(), stries = R.stries.clone(); relief.needsUpdate = stries.needsUpdate = true;
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, map: stries, normalMap: relief, normalScale: new THREE.Vector2(o.rides ?? 0.7, o.rides ?? 0.7), roughness: o.rug ?? 0.26, metalness: 0.05, envMapIntensity: o.env ?? 0.28 })); m.userData.own = true; m.receiveShadow = true;
  const bouge = (t) => {
    relief.offset.set(t * 0.012, -t * 0.02); stries.offset.set(t * 0.006, -t * 0.012);
    for (let i = 0; i < P.count; i++) {
      const x = K[i * 3] / k0, z = K[i * 3 + 2] / k0, bord = o.plat ? 1 : 1 - clamp((Math.hypot((K[i * 3] - cx) / (w / 2), (K[i * 3 + 2] - cz) / (d / 2)) - 0.5) / 0.5, 0, 1); const y = f(x, z, t) * H; P.array[i * 3 + 1] = y; let e = clamp((y / H - 0.4) * 2 + (vn(x * 0.9 + t * 0.35, z * 0.9 - t * 0.2) - 0.5) * 1.2, 0, 1); for (const [a, b, r] of piles) { const q = Math.hypot(x - a, z - b) - r; if (q < 2.4) e = Math.max(e, clamp(1 - q / 2.4, 0, 1) * (0.55 + 0.45 * vn(x * 1.3 - t, z * 1.3 + t * 0.7))); }
      c.copy(c0).lerp(c1, clamp(0.5 + y / H / 1.5, 0, 1)).lerp(c2, e * 0.9); if (!o.plat) c.lerp(cf, 1 - bord * bord * (3 - 2 * bord)); C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b;
    } P.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals();
  }; bouge(o.t0 || 0); return { mesh: m, bouge };
}
// Pluie et embruns, penchés par le vent
export function pluie(o = {}) {
  const n = o.n || 260, [bx, by, bz] = o.boite || [44, 44, 18], [cx, cy, cz] = o.centre || [0, 20, 4], l = o.l || 0.9, vent = o.vent ?? 0.55; const p = new Float32Array(n * 6); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: o.color || '#a9c4d6', transparent: true, opacity: o.a ?? 0.3, depthWrite: false })); m.userData.ghost = true; m.userData.own = true; m.frustumCulled = false; m.renderOrder = 4;
  const bouge = (t) => { for (let i = 0; i < n; i++) { const y = by * (1 - ((hash(i, 1) + t * (0.55 + hash(i, 4) * 0.35)) % 1)), x = ((hash(i, 2) * bx - vent * (by - y)) % bx + bx) % bx; const X = cx - bx / 2 + x, Y = cy - by / 2 + y, Z = cz - bz / 2 + hash(i, 3) * bz; p.set([X, Y, Z, X + vent * l, Y + l, Z], i * 6); } g.attributes.position.needsUpdate = true; }; bouge(0); return { mesh: m, bouge };
}
// Ciel de tempête : un dégradé, des nuages bas, une lueur
export function ciel(o = {}) {
  const [a, b, c0] = o.teintes || ['#0a1018', '#1c2b3a', '#05080d']; return N.canvasTex(512, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(0.62, b); g.addColorStop(1, c0); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const x = hash(i, 11) * w, y = hash(i, 12) * h * 0.8, r = 40 + hash(i, 13) * 110; const q = c.createRadialGradient(x, y, 0, x, y, r); const k = i % 3 ? `rgba(120,146,166,${0.05 + hash(i, 14) * 0.06})` : `rgba(4,7,11,${0.14 + hash(i, 15) * 0.14})`; q.addColorStop(0, k); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.save(); c.translate(0, y * 0.6); c.scale(1, 0.4); c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); } });
}
// Écriture peinte, posée à fleur d'une surface : { p, n, u, size, text, … } comme une inscription d'objet
export const ecrit = (scene, list) => { const G = new THREE.Group(); for (const d of list) { const m = N.decal(d); if (d.k) m.matrix.multiply(new THREE.Matrix4().makeRotationZ(d.k * D2R)); G.add(m); } scene.add(G); return G; };

// ---------- Des figurines qui savent s'agenouiller ----------
// La tête vient de la figurine du bureau ; le corps est plié ici. pose : 'debout' | 'genou' | 'quatre' | 'pas' ; o : { harnais, casque: 'eteint'|'allume', capuche }
const membre = (b, c, r, pts, m = 'paint') => b.tube(m, pts, r, { color: c, steps: pts.length * 5, seg: 10, tension: 0.35 });
const TAILLE = { s1: 1.66, s2: 1.76, s3: 1.68, s4: 1.88, s5: 1.62, s6: 1.64, s7: 1.72, abel: 1.7, prigent: 1.74 };
export function gens(id, pose = 'debout', o = {}) {
  const f = { ...N.gens[id], prop: o.prop === undefined ? null : o.prop }, G = new THREE.Group(), taille = TAILLE[id] || 1.7; const debout = N.figure(f, { base: false, live: true }); const tete = debout.userData.head;
  if (pose === 'debout') { G.add(debout); G.userData = { ...debout.userData, tete }; }
  else {
    const b = new N.Builder({ uv: 0.12 }), c = f.coat, l = f.legs || '#3a3530', bo = f.boots || '#2b2119', W = f.build || 1, peau = f.gloves || { clair: '#e9bf9f', rose: '#e8b497', mat: '#c98f66', brun: '#8d5a3a', pale: '#efcdb4' }[f.skin] || '#e9bf9f'; const sac = (at, rot) => b.lathe('paint', [[0.02, -0.2], [0.12, -0.2], [0.137, -0.16], [0.13, -0.05], [0.142, 0.06], [0.15, 0.13], [0.128, 0.195], [0.075, 0.235], [0.02, 0.245]], { at, rot, seg: 24, scale: [W * 1.06, 1, W * 0.8], color: c }); const botte = (at, rot) => b.ball('satin', 0.062, { at, rot, scale: [0.95, 0.72, 1.5], color: bo, seg: 12 }); const main = (at) => b.ball('satin', 0.037, { at, color: peau, seg: 12 });
    if (pose === 'genou') { // à genoux, le buste droit ; une main devant
      sac([0, 0.42, 0], [6, 0, 0]); for (const s of [-1, 1]) { membre(b, l, 0.054 * W, [[s * 0.07, 0.24, 0], [s * 0.08, 0.13, 0.07], [s * 0.085, 0.055, 0.13]]); membre(b, l, 0.048 * W, [[s * 0.085, 0.052, 0.13], [s * 0.08, 0.05, 0.0], [s * 0.075, 0.05, -0.1]]); botte([s * 0.075, 0.05, -0.16], [70, 0, 0]); }
      const d = o.tend || 0.24; membre(b, c, 0.042, [[0.15 * W, 0.58, 0.02], [0.2 * W, 0.47, 0.12], [0.12, 0.46, d]]); main([0.105, 0.462, d + 0.03]); membre(b, c, 0.042, [[-0.15 * W, 0.58, 0.02], [-0.19 * W, 0.45, 0.05], [-0.12, 0.34, 0.13]]); main([-0.1, 0.325, 0.15]); tete.position.set(0, 0.79, 0.03); tete.rotation.set(0.12, 0, 0);
    } else if (pose === 'quatre') { // à quatre pattes : les mains comptent les plaques
      sac([0, 0.335, 0.06], [72, 0, 0]); for (const s of [-1, 1]) { membre(b, l, 0.054 * W, [[s * 0.07, 0.29, -0.13], [s * 0.08, 0.16, -0.12], [s * 0.085, 0.055, -0.1]]); membre(b, l, 0.048 * W, [[s * 0.085, 0.052, -0.1], [s * 0.08, 0.05, -0.2], [s * 0.075, 0.05, -0.3]]); botte([s * 0.075, 0.05, -0.36], [70, 0, 0]); membre(b, c, 0.042, [[s * 0.14 * W, 0.35, 0.2], [s * 0.15 * W, 0.2, 0.27], [s * 0.11, 0.06, 0.33]]); main([s * 0.105, 0.034, 0.35]); }
      tete.position.set(0, 0.45, 0.4); tete.rotation.set(0.22, 0, 0);
    } else { // 'pas' : un pied en l'air, prêt à taper
      sac([0, 0.52, 0], [-3, 0, 0]); membre(b, l, 0.054 * W, [[-0.068, 0.33, 0], [-0.068, 0.18, 0], [-0.068, 0.05, 0]]); botte([-0.07, 0.036, 0.028], [0, 0, 0]); membre(b, l, 0.054 * W, [[0.068, 0.33, 0], [0.075, 0.3, 0.13], [0.075, 0.18, 0.15], [0.075, 0.12, 0.13]]); botte([0.075, 0.095, 0.17], [-14, 0, 0]);
      for (const s of [-1, 1]) { membre(b, c, 0.044, [[s * 0.145 * W, 0.655, 0], [s * 0.26, 0.6, 0.02], [s * 0.36, 0.63, 0.05]]); main([s * 0.385, 0.635, 0.055]); } tete.position.set(0, 0.875, 0); tete.rotation.set(-0.1, 0, 0);
    }
    const corps = b.build(); G.add(corps, tete); if (f.scarf) { const e = new N.Builder(); e.ring('wool', 0.082, 0.03, { rot: [90, 0, 0], scale: [1.06, 0.92, 1], color: f.scarf, rows: 8, seg: 18 }); const g = e.build(); g.position.copy(tete.position).add(new THREE.Vector3(0, pose === 'quatre' ? -0.085 : -0.14, pose === 'quatre' ? -0.1 : -0.012)); if (pose === 'quatre') g.rotation.x = 1.1; G.add(g); } G.userData = { tete };
  }
  if (o.casque) { const h = new N.Builder(); h.at([0, 0.052, -0.006], [-6, 0, 0], () => casque(h, { sangle: false, allume: o.casque === 'allume' }), [1.24, 1.1, 1.12]); tete.add(h.build()); }
  if (o.harnais) { const h = new N.Builder(); const y = pose === 'debout' || pose === 'pas' ? 0.56 : 0.44; if (pose === 'quatre') { h.at([0, 0.335, 0.06], [72, 0, 0], () => { for (const s of [-1, 1]) h.tube('fabric', [[s * 0.06, -0.12, -0.118], [s * 0.075, 0.08, -0.135], [s * 0.07, 0.19, -0.05], [s * 0.075, 0.1, 0.12]], 0.013, { color: T.orange, steps: 18, seg: 6 }); h.lathe('fabric', [[0.142, -0.09], [0.15, -0.075], [0.142, -0.06]], { scale: [1.06, 1, 0.8], color: T.orange, seg: 24 }); h.ring('steel', 0.024, 0.005, { at: [0, 0.03, -0.14], color: '#dfe6e8', seg: 14, rows: 6 }); }); } else { for (const s of [-1, 1]) h.tube('fabric', [[s * 0.075, y - 0.13, 0.112], [s * 0.08, y + 0.06, 0.122], [s * 0.075, y + 0.13, 0.03], [s * 0.06, y + 0.04, -0.118], [s * 0.05, y - 0.13, -0.11]], 0.013, { color: T.orange, steps: 24, seg: 6 }); h.lathe('fabric', [[0.144, y - 0.13], [0.152, y - 0.115], [0.144, y - 0.1]], { scale: [1.06, 1, 0.82], color: T.orange, seg: 24 }); h.ring('steel', 0.024, 0.005, { at: [0, y + 0.02, -0.13], color: '#dfe6e8', seg: 14, rows: 6 }); } G.add(h.build()); }
  G.scale.setScalar(taille); G.traverse((x) => { if (x.isMesh) x.castShadow = true; }); return G;
}
// Place une figurine : { x, z, y, a (cap, en degrés : 0 = vers le large), lean, tip, arm: [épaule x, épaule z, coude x, coude z] }
export function placer(g, v) { g.position.set(v.x || 0, v.y || 0, v.z || 0); g.rotation.set((v.lean || 0) * D2R, (v.a || 0) * D2R, (v.tip || 0) * D2R, 'YXZ'); const u = g.userData; if (v.tete && u.tete) u.tete.rotation.set((v.tete[0] || 0) * D2R, (v.tete[1] || 0) * D2R, 0); if (v.arm && u.arm) { u.arm.rotation.set(v.arm[0] * D2R, 0, v.arm[1] * D2R); u.fore.rotation.set(v.arm[2] * D2R, 0, (v.arm[3] || 0) * D2R); } return g; }

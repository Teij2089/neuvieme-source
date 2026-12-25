// Le couloir de ronde : trente mètres de marbre autour de la salle forte, et une grande glace à chaque coin.
// Scène que l'on observe en tournant autour, et décor du film. Les glaces reflètent pour de vrai.
// Ce que l'on lit et ce que l'on en déduit est au dossier, chiffré : ici, il n'y a que des volumes.
import * as THREE from 'three';
import * as P from './pieces.js';
import { LARGE, HAUT, CARREAU, AXE, BLOC, MURS, GLACE, COINS, PORTE, CAMERA, LOGE, SAS, TRAPPE, CONDUIT, PLAQUES, CORPS, FENDU, BATTANT } from './banque.js';
const N = window.NS3D; const { T, D2R, hash, lerp } = P; const Bz = BLOC.z, Bx = BLOC.x, Mx = MURS.x, Mz = MURS.z;
export const JEU = 0.034; // la glace pivote à trois centimètres du bloc

// Une glace de coin, sur son gond : renvoie le groupe et l'angle où elle est en place
export function glaceDeCoin(c, o = {}) {
  const g = [c.gond[0], c.gond[1] + c.sz * JEU], dx = c.libre[0] - g[0], dz = c.libre[1] - g[1]; const a = Math.atan2(-dz, dx); const face = Math.sin(a) * -c.sx + Math.cos(a) * -c.sz > 0 ? 1 : -1; const G = P.battant({ face, l: GLACE - 0.03, ...o }); G.position.set(g[0], 0.004, g[1]); G.rotation.y = a; G.userData.place = a; G.userData.travers = c.sx < 0 ? 0 : Math.PI; return G;
}
export function rabattre(G, k) { let d = G.userData.travers - G.userData.place; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; G.rotation.y = G.userData.place + d * k; }
// La petite mécanique de laiton, accrochée entre la glace et le mur : une boîte, un cadran, un pêne
export function mouvement(b) { b.box('brass', [0.084, 0.104, 0.036], { color: T.vif, bevel: 0.004 }); b.cyl('enamel', 0.034, 0.034, 0.004, { at: [0, 0.008, 0.019], rot: [90, 0, 0], color: '#f7f4ea', seg: 24 }); b.box('matte', [0.0035, 0.026, 0.002], { at: [0, 0.02, 0.0225], color: '#1c1a18', bevel: 0 }); b.box('steel', [0.02, 0.016, 0.014], { at: [0.05, 0.01, 0], color: '#d5dde0', bevel: 0.002 }); }

// Une silhouette à la craie, vue de dessus : les pieds à gauche, la tête à droite. Tremblée, faite d'un seul tour et demi.
const craie = () => N.canvasTex(1024, 512, (c, w, h) => {
  const Pt = [[0.055, 0.4], [0.06, 0.33], [0.12, 0.33], [0.16, 0.4], [0.27, 0.38], [0.33, 0.3], [0.5, 0.27], [0.62, 0.17], [0.72, 0.19], [0.79, 0.27], [0.825, 0.4], [0.85, 0.36], [0.92, 0.34], [0.97, 0.41], [0.98, 0.5], [0.97, 0.59], [0.92, 0.66], [0.85, 0.64], [0.825, 0.6], [0.79, 0.73], [0.72, 0.81], [0.62, 0.83], [0.5, 0.73], [0.33, 0.7], [0.27, 0.62], [0.16, 0.6], [0.12, 0.67], [0.06, 0.67], [0.055, 0.6], [0.075, 0.5]];
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; for (let pass = 0; pass < 7; pass++) { c.strokeStyle = `rgba(44,92,172,${0.3 + 0.1 * (pass % 3)})`; c.lineWidth = 13 - pass; c.beginPath(); Pt.forEach(([x, y], i) => { const X = x * w + (hash(i, pass) - 0.5) * 9, Y = y * h + (hash(i, pass + 9) - 0.5) * 9, q = Pt[(i + 1) % Pt.length], mx = (x + q[0]) / 2 * w, my = (y + q[1]) / 2 * h; if (!i) c.moveTo(X, Y); c.quadraticCurveTo(X, Y, mx, my); }); c.closePath(); c.stroke(); }
  c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(0,0,0,${0.25 + hash(i, 5) * 0.5})`; c.fillRect(hash(i, 1) * w, hash(i, 2) * h, 1 + hash(i, 3) * 3, 1 + hash(i, 4) * 2); } c.restore();
});
// Une trace de cuir : grise, plus forte au départ, avec des manques
const cuir = () => N.canvasTex(512, 64, (c, w, h) => { for (let i = 0; i < 260; i++) { const x = hash(i, 11) * w, l = 20 + hash(i, 12) * 110, y = h * (0.25 + hash(i, 13) * 0.5); c.strokeStyle = `rgba(58,54,52,${(0.1 + hash(i, 14) * 0.34) * (1 - 0.45 * (x / w))})`; c.lineWidth = 1 + hash(i, 15) * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(Math.min(w - 4, x + l), y + (hash(i, 16) - 0.5) * 6); c.stroke(); } });
// Une étoile dans un carreau
export const etoile = () => N.canvasTex(256, 256, (c, w, h) => { const o = [w * 0.44, h * 0.55]; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { let a = (i / 9) * 6.283 + hash(i, 21) * 0.4, x = o[0], y = o[1]; const L = 80 + hash(i, 22) * 70; for (let k = 0; k < 6; k++) { const x2 = x + Math.cos(a) * (L / 6), y2 = y + Math.sin(a) * (L / 6); for (const [col, lw, d] of [['rgba(255,255,255,.8)', 2.2, 2], ['rgba(16,14,14,.95)', 4.6 - k * 0.6, 0]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(x + d, y + d); c.lineTo(x2 + d, y2 + d); c.stroke(); } x = x2; y = y2; a += (hash(i * 7 + k, 23) - 0.5) * 0.9; } } c.fillStyle = 'rgba(16,14,14,.9)'; c.beginPath(); c.arc(o[0], o[1], 7, 0, 7); c.fill(); });

// ---------- Le bureau d'Edmée, dans sa niche : origine au milieu de l'ouverture, au sol ; le fond est vers +z ----------
export function niche(b, lum, o = {}) {
  const D = LOGE.d, yb = 0.75, zb = D - 0.36;
  b.box('varnish', [1.62, 0.045, 0.62], { at: [0, yb, zb], color: '#5d3620', bevel: 0.012 }); b.box('leather', [0.92, 0.004, 0.42], { at: [-0.06, yb + 0.0235, zb - 0.02], color: '#2f5a48', bevel: 0.002 });
  for (const s of [-1, 1]) { b.box('varnish', [0.4, 0.66, 0.54], { at: [s * 0.59, 0.4, zb], color: '#6b4026', bevel: 0.01 }); b.box('varnish', [0.43, 0.07, 0.57], { at: [s * 0.59, 0.035, zb], color: '#4a2a18', bevel: 0.008 }); for (let i = 0; i < 3; i++) { const y = 0.19 + i * 0.205; b.box('varnish', [0.34, 0.18, 0.014], { at: [s * 0.59, y, zb - 0.275], color: '#7b4b2c', bevel: 0.005 }); b.ball('brass', 0.013, { at: [s * 0.59, y, zb - 0.293], color: T.vif, seg: 12 }); } }
  // La lampe verte
  b.at([-0.52, yb + 0.022, zb + 0.06], 12, () => { b.lathe('brass', [[0.001, 0.03], [0.02, 0.026], [0.078, 0.02], [0.085, 0]], { color: T.laiton, seg: 24 }); b.tube('brass', [[0, 0.02, 0], [0, 0.2, 0.01], [0, 0.33, -0.02], [0, 0.345, -0.07]], 0.0085, { color: T.vif, steps: 20, seg: 8 }); b.cyl('gloss', 0.066, 0.066, 0.25, { at: [0, 0.325, -0.075], rot: [0, 0, 90], arc: 180, open: true, color: '#1d6b45', seg: 16 }); for (const s of [-1, 1]) b.cyl('gloss', 0.066, 0.066, 0.004, { at: [s * 0.125, 0.325, -0.075], rot: [0, 0, 90], arc: 180, color: '#1a5c3b', seg: 16 }); });
  lum.at([-0.52, yb + 0.022, zb + 0.06], 12, () => lum.capsule('glow', 0.014, 0.17, { at: [0, 0.328, -0.075], rot: [0, 0, 90], color: '#fff1cf', seg: 8 }));
  // Un bloc de tout petits papiers, un crayon rouge, une boîte de pastilles
  b.box('card', [0.085, 0.004, 0.066], { at: [-0.03, yb + 0.0275, zb - 0.05], rot: [0, -8, 0], color: '#8a6d45', bevel: 0.001 }); for (let i = 0; i < 7; i++) b.box('paper', [0.082, 0.0026, 0.062], { at: [-0.03 + (hash(i, 31) - 0.5) * 0.004, yb + 0.031 + i * 0.0027, zb - 0.05], rot: [0, -8 + (hash(i, 32) - 0.5) * 7, 0], color: '#f7f1df', bevel: 0.0005 }); b.box('paper', [0.082, 0.0022, 0.062], { at: [0.12, yb + 0.027, zb - 0.12], rot: [0, 17, 0], color: '#f7f1df', bevel: 0.0005 });
  b.cyl('satin', 0.0042, 0.0042, 0.15, { at: [0.09, yb + 0.03, zb - 0.03], rot: [90, 62, 0], color: '#b3262b', seg: 6 }); b.cyl('enamel', 0.032, 0.032, 0.018, { at: [-0.25, yb + 0.034, zb + 0.13], color: '#d8ecdf', seg: 22 });
  // Le tube : il descend du plafond, et il s'ouvre au-dessus du bureau
  b.cyl('brass', 0.036, 0.036, HAUT - 1.32, { at: [0.5, (HAUT + 1.32) / 2, D - 0.075], color: T.laiton, seg: 20 }); for (const y of [1.55, 2.3]) b.cyl('brass', 0.045, 0.045, 0.035, { at: [0.5, y, D - 0.075], color: T.vif, seg: 20 });
  b.lathe('brass', [[0.036, 0.16], [0.038, 0.09], [0.058, 0.03], [0.086, 0], [0.081, -0.002], [0.05, 0.03], [0.032, 0.09], [0.031, 0.16]], { at: [0.5, 1.17, D - 0.105], rot: [24, 0, 0], color: T.vif, seg: 28 }); b.cyl('matte', 0.06, 0.06, 0.003, { at: [0.5, 1.2, D - 0.09], rot: [24, 0, 0], color: '#0c0a08', seg: 20 });
  b.at([0.5, 1.155, D - 0.19], [-72, 0, 0], () => { b.cyl('brass', 0.084, 0.084, 0.007, { at: [0, 0, -0.084], color: T.vif, seg: 28 }); b.cyl('leather', 0.062, 0.062, 0.004, { at: [0, -0.005, -0.084], color: '#4a2f1c', seg: 24 }); b.cyl('brass', 0.007, 0.007, 0.06, { rot: [0, 0, 90], color: T.laiton, seg: 8 }); });
  // La chaise, tournée vers le mur
  if (!o.sansChaise) b.at([-0.02, 0, zb - 0.62], o.chaise || 4, () => chaise(b));
}
// Une chaise de bois, dossier vers −z, l'assise à 45 cm ; un coussin de velours aplati par les années
export function chaise(b, o = {}) {
  const c = o.color || '#7a4a2a'; b.box('varnish', [0.42, 0.03, 0.4], { at: [0, 0.435, 0], color: c, bevel: 0.012 }); b.box('fabric', [0.36, 0.03, 0.34], { at: [0, 0.462, 0.005], color: o.coussin || '#8c2f3a', bevel: 0.014 });
  for (const x of [-1, 1]) { b.cyl('varnish', 0.018, 0.014, 0.43, { at: [x * 0.18, 0.215, 0.17], color: c, seg: 10 }); b.cyl('varnish', 0.016, 0.018, 0.92, { at: [x * 0.185, 0.46, -0.185], rot: [-4, 0, 0], color: c, seg: 10 }); b.cyl('varnish', 0.009, 0.009, 0.35, { at: [x * 0.18, 0.17, -0.005], rot: [90, 0, 0], color: c, seg: 8 }); }
  for (const [y, h] of [[0.86, 0.085], [0.66, 0.05]]) b.box('varnish', [0.36, h, 0.018], { at: [0, y, -0.212 - (y - 0.66) * 0.07], color: c, bevel: 0.006 }); for (let i = 0; i < 4; i++) b.cyl('varnish', 0.007, 0.007, 0.34, { at: [-0.12 + i * 0.08, 0.63, -0.202], rot: [-4, 0, 0], color: c, seg: 6 });
}
// La mallette de l'horloger, ouverte ; vide : le creux du milieu
export function mallette(b, o = {}) {
  const W = 0.46, L = 0.32, h = 0.085; b.box('leather', [W, h, L], { at: [0, h / 2, 0], color: '#5a3420', bevel: 0.012 }); b.box('rubber', [W - 0.035, 0.006, L - 0.035], { at: [0, h + 0.001, 0], color: '#3b3d42', bevel: 0.002 });
  b.at([0, h, -L / 2 + 0.004], [-104, 0, 0], () => { b.box('leather', [W, 0.05, L], { at: [0, 0.028, L / 2], color: '#5a3420', bevel: 0.012 }); b.box('fabric', [W - 0.04, 0.004, L - 0.04], { at: [0, 0.0015, L / 2], color: '#7a2a30', bevel: 0.001 }); }); for (const s of [-1, 1]) b.box('brass', [0.034, 0.028, 0.008], { at: [s * 0.14, h - 0.018, L / 2 + 0.003], color: T.vif, bevel: 0.002 });
  b.at([0, h + 0.0045, 0], 0, () => {
    const creux = (x, z, w, l, r = 0) => b.box('matte', [w, 0.001, l], { at: [x, 0.0002, z], rot: [0, r, 0], color: '#121215', bevel: 0 });
    for (let i = 0; i < 3; i++) { const x = -0.185 + i * 0.034; creux(x, 0.0, 0.026, 0.25); b.cyl('steel', 0.0035, 0.0028, 0.12, { at: [x, 0.006, -0.05], rot: [90, 0, 0], color: '#dfe6e8', seg: 8 }); b.capsule('varnish', 0.0095, 0.066, { at: [x, 0.008, 0.055], rot: [90, 0, 0], color: ['#b3392c', '#c89a3a', '#2f6a86'][i], seg: 10 }); }
    creux(-0.075, 0.005, 0.045, 0.2); for (const s of [-1, 1]) { b.capsule('rubber', 0.006, 0.09, { at: [-0.075 + s * 0.011, 0.007, 0.05], rot: [90, s * 7, 0], color: '#b3392c', seg: 8 }); b.box('steel', [0.008, 0.01, 0.055], { at: [-0.075 + s * 0.0045, 0.006, -0.05], rot: [0, -s * 4, 0], color: '#cfd7da', bevel: 0.002 }); }
    creux(0.15, -0.065, 0.075, 0.12); b.lathe('brass', [[0.001, 0.05], [0.004, 0.046], [0.005, 0.03], [0.022, 0.02], [0.026, 0.012], [0.026, 0]], { at: [0.15, 0.006, -0.08], color: T.vif, seg: 18 }); b.tube('brass', [[0.15, 0.03, -0.075], [0.152, 0.04, -0.03], [0.156, 0.022, -0.012]], 0.0026, { color: T.laiton, steps: 10, seg: 6 });
    creux(0.15, 0.07, 0.1, 0.075); b.box('fabric', [0.092, 0.004, 0.068], { at: [0.15, 0.002, 0.07], color: '#c9b184', bevel: 0.001 }); for (let i = 0; i < (o.cles ?? 3); i++) { const x = 0.124 + i * 0.026; b.cyl('brass', 0.0036, 0.0036, 0.036, { at: [x, 0.008, 0.074], rot: [90, 0, 0], color: T.vif, seg: 8 }); b.ring('brass', 0.0075, 0.0024, { at: [x, 0.008, 0.05], rot: [90, 0, 0], color: T.vif, seg: 14, rows: 5 }); }
    // Un creux au milieu : quelque chose de carré, gros comme le poing
    if (o.plein) b.at([0.03, 0.012, 0.0], [-90, 0, 0], () => mouvement(b)); else { b.box('matte', [0.1, 0.002, 0.122], { at: [0.035, 0.0005, 0.0], color: '#08080a', bevel: 0 }); for (const [x, z, w, l] of [[0.035, -0.062, 0.104, 0.004], [0.035, 0.062, 0.104, 0.004], [-0.0165, 0, 0.004, 0.126], [0.0865, 0, 0.004, 0.126]]) b.box('rubber', [w, 0.004, l], { at: [x, 0.0012, z], color: '#5a5d63', bevel: 0.001 }); }
  });
}
// Contrepoids, chaîne et poulie, derrière une glace (écrit pour le coin nord-ouest ; les autres sont en miroir)
function contrepoids(b) { const x = -Mx + 0.36, z = -Mz + 0.36; b.box('iron', [0.5, 0.05, 0.05], { at: [x, HAUT - 0.06, z], rot: [0, 45, 0], color: '#3b3f44', bevel: 0.006 }); b.at([x, HAUT - 0.2, z], 45, () => { b.cyl('satin', 0.085, 0.085, 0.032, { rot: [90, 0, 0], color: '#7d868b', seg: 24 }); b.ring('gloss', 0.082, 0.013, { color: '#8a5a1c', seg: 26, rows: 7 }); b.cyl('steel', 0.016, 0.016, 0.09, { rot: [90, 0, 0], color: '#c4cdd1', seg: 12 }); for (const s of [-1, 1]) b.box('iron', [0.045, 0.17, 0.01], { at: [0, 0.05, s * 0.03], color: '#3b3f44', bevel: 0.002 }); });
  P.chaine(b, x - 0.055, 0.92, HAUT - 0.2, z + 0.055); P.barre(b, [x + 0.055, HAUT - 0.2, z - 0.055], [-(Mx + Bx) / 2 - 0.1, HAUT - 0.13, -(Mz + Bz) / 2 - 0.1], 0.006, '#3d3f42', { mat: 'iron', seg: 6 });
  b.lathe('satin', [[0.001, 0.44], [0.03, 0.42], [0.105, 0.4], [0.115, 0.36], [0.115, 0.02], [0.1, 0]], { at: [x - 0.055, 0.46, z + 0.055], color: '#8b9499', seg: 24 }); b.ring('iron', 0.026, 0.008, { at: [x - 0.055, 0.915, z + 0.055], color: '#3b3f44', seg: 16, rows: 6 }); for (let i = 0; i < 5; i++) b.ball('gloss', 0.012 + hash(i, 41) * 0.012, { at: [x + (hash(i, 42) - 0.5) * 0.1, 0.0, z + (hash(i, 43) - 0.5) * 0.1], scale: [1, 0.3, 1], color: '#8a5a1c', seg: 10 }); }

export function couloir(p = {}) {
  const scene = new THREE.Scene(), jour = p.when === 'jour'; const b = new P.Tour(), lum = new P.Tour(), murs = {}, glaces = [], bat = {}; const HL = []; // halos
  const own = (g, m, at, rot = [0, 0, 0], par = scene) => { const q = new THREE.Mesh(g, m); q.position.set(...at); q.rotation.set(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R, 'YXZ'); q.userData.own = true; q.receiveShadow = true; par.add(q); return q; };

  // ---------- Le socle et le sol ----------
  const socle = (x, z, w, d) => { b.box('granit', [w, 0.34, d], { at: [x, -0.2, z], color: '#4b4d54', bevel: 0.05 }); b.box('brass', [w + 0.04, 0.03, d + 0.04], { at: [x, -0.1, z], color: T.laiton, bevel: 0.01 }); }; socle(0, 0, 2 * Mx + 0.9, 2 * Mz + 0.9); socle(0, Mz + LOGE.d / 2, LOGE.w + 0.9, LOGE.d + 0.9); socle(Mx + SAS.d / 2, 0, SAS.d + 0.9, SAS.w + 0.8);
  { // le sol : deux bandes de marbre clair, un filet noir le long des murs, et au milieu la ligne de carreaux
    const dalle = (x, z, w, d) => b.box('marbre', [w - 0.004, 0.02, d - 0.004], { at: [x, -0.0085, z], color: '#e9dfca', bevel: 0.0015, vary: 0.045 }); const c = CARREAU / 2, e = LARGE / 2, m = (c + e) / 2, l = e - c;
    for (const sz of [-1, 1]) { for (let i = 0; i < 10; i++) dalle(lerp(-Mx, Mx, (i + 0.5) / 10), sz * (AXE.z + m), 2 * Mx / 10, l); for (let i = 0; i < 8; i++) dalle(lerp(-Bx - l, Bx + l, (i + 0.5) / 8), sz * (AXE.z - m), 2 * (Bx + l) / 8, l); }
    for (const sx of [-1, 1]) { for (let i = 0; i < 6; i++) dalle(sx * (AXE.x + m), lerp(-AXE.z - c, AXE.z + c, (i + 0.5) / 6), l, 2 * (AXE.z + c) / 6); for (let i = 0; i < 5; i++) dalle(sx * (AXE.x - m), lerp(-Bz, Bz, (i + 0.5) / 5), l, 2 * Bz / 5); }
    for (const s of [-1, 1]) { P.carreaux(b, -AXE.x, 19, s * AXE.z, 0); for (let i = 1; i < 12; i++) b.box(i % 2 ? 'noir' : 'marbre', [CARREAU - 0.008, 0.02, CARREAU - 0.008], { at: [s * AXE.x, -0.0075, -AXE.z + CARREAU * i], color: i % 2 ? '#3a3a42' : '#fbf7ee', bevel: 0.002, vary: 0.07 }); }
    for (const s of [-1, 1]) { b.box('noir', [2 * Mx, 0.021, 0.05], { at: [0, -0.0075, s * (Mz - 0.045)], color: '#3f3f47', bevel: 0 }); b.box('noir', [0.05, 0.021, 2 * Mz], { at: [s * (Mx - 0.045), -0.0075, 0], color: '#3f3f47', bevel: 0 }); }
  }
  const etl = P.image(etoile(), 0.49, 0.49, [FENDU[0], 0.0035, FENDU[1]], [-90, 0, 0], { alpha: true }); scene.add(etl);

  // ---------- La salle forte, vue du dehors ----------
  b.at([0, 0, Bz], 0, () => { const L = Bx - 1.36; for (const s of [-1, 1]) b.at([s * (1.36 + L / 2), 0, 0], 0, () => P.pan(b, L)); const k = 40; b.extrude('marbre', [[-1.36, 0], [1.36, 0], [1.36, HAUT], [-1.36, HAUT]], 0.2, { at: [0, 0, -0.2], color: T.ivoire, holes: [Array.from({ length: k }, (_, i) => { const a = (-i / k) * Math.PI * 2; return [Math.cos(a) * (PORTE.r + 0.05), PORTE.y + Math.sin(a) * (PORTE.r + 0.05)]; })] }); });
  b.at([0, 0, -Bz], 180, () => P.pan(b, 2 * Bx)); b.at([-Bx, 0, 0], -90, () => P.pan(b, 2 * Bz)); b.at([Bx, 0, 0], 90, () => P.pan(b, 2 * Bz)); for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('brass', [0.03, HAUT, 0.03], { at: [x * (Bx - 0.004), HAUT / 2, z * (Bz - 0.004)], color: T.laiton, bevel: 0.006 });
  { // le dessus, coupé net : du marbre, un demi-mètre de béton, une peau d'acier
    b.box('marbre', [2 * Bx, 0.03, 2 * Bz], { at: [0, HAUT - 0.012, 0], color: '#d9cdb4', bevel: 0.004 }); b.box('granit', [2 * Bx - 0.36, 0.034, 2 * Bz - 0.36], { at: [0, HAUT, 0], color: '#8b8d92', bevel: 0.004 }); b.box('iron', [2 * Bx - 0.76, 0.05, 2 * Bz - 0.76], { at: [0, HAUT + 0.004, 0], color: '#3f464c', bevel: 0.008 });
    for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) b.box('steel', [0.9, 0.018, 0.82], { at: [-2.82 + i * 0.94, HAUT + 0.036, -1.29 + j * 0.86], color: '#6d787f', bevel: 0.012, vary: 0.12 }); for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) b.ball('steel', 0.022, { at: [-3.29 + i * 0.94, HAUT + 0.03, -1.72 + j * 0.86], scale: [1, 0.6, 1], color: '#aab4b9', seg: 8, rows: 5 });
  }
  // Quatre montants de marbre, un par glace ; un crochet de laiton sur chacun
  for (const c of COINS) b.at([0, 0, 0], 0, () => { const x = -3.05; b.box('marbre', [0.15, HAUT, 0.1], { at: [x, HAUT / 2, -Bz - 0.048], color: '#f6efe0', bevel: 0.01 }); b.box('noir', [0.18, 0.15, 0.13], { at: [x, 0.075, -Bz - 0.05], color: '#43434b', bevel: 0.006 }); b.box('brass', [0.07, 0.1, 0.012], { at: [x + 0.29, 1.2, -Bz - 0.012], color: T.vif, bevel: 0.004 }); b.tube('brass', [[x + 0.29, 1.21, -Bz - 0.02], [x + 0.29, 1.2, -Bz - 0.06], [x + 0.29, 1.165, -Bz - 0.075], [x + 0.29, 1.15, -Bz - 0.05]], 0.0065, { color: T.laiton, steps: 14, seg: 7 }); contrepoids(b); }, [-c.sx, 1, -c.sz]);
  const porte = P.porteForte({ ouverte: p.porte || 0 }); porte.position.set(PORTE.x, PORTE.y, Bz); scene.add(porte); b.cyl('steel', PORTE.r + 0.05, PORTE.r + 0.05, 0.7, { at: [PORTE.x, PORTE.y, Bz - 0.35], rot: [90, 0, 0], open: true, color: '#59636a', seg: 48 });
  { const fond = N.canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5c676d'; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) { c.fillStyle = `hsl(200 ${8 + hash(x, y) * 4}% ${46 + hash(x, y + 9) * 9}%)`; c.fillRect(x * 42.6 + 3, y * 32 + 3, 37, 26); c.fillStyle = '#d9b75f'; c.beginPath(); c.arc(x * 42.6 + 32, y * 32 + 16, 3, 0, 7); c.fill(); } }); own(new THREE.CircleGeometry(PORTE.r, 40), N.picMat(fond, { emissive: '#ffe2b0', emissiveMap: fond, emissiveIntensity: 0.55 }), [PORTE.x, PORTE.y, Bz - 0.69]); }
  // La caméra, au-dessus de la porte, l'œil vers l'ouest
  b.at([CAMERA.x, CAMERA.y, Bz], 0, () => { b.box('enamel', [0.09, 0.09, 0.02], { at: [0, 0.05, 0.01], color: '#c9ced0', bevel: 0.005 }); b.tube('enamel', [[0, 0.05, 0.02], [0, 0.05, 0.22], [0, 0.01, CAMERA.z - Bz]], 0.013, { color: '#c9ced0', steps: 14, seg: 8 }); b.at([0, -0.02, CAMERA.z - Bz], -90, () => { b.box('enamel', [0.1, 0.085, 0.2], { color: '#dfe3e4', bevel: 0.018 }); b.cyl('gloss', 0.036, 0.04, 0.05, { at: [0, -0.002, 0.118], rot: [90, 0, 0], color: '#16181a', seg: 22 }); b.cyl('gloss', 0.027, 0.027, 0.004, { at: [0, -0.002, 0.1435], rot: [90, 0, 0], color: '#2a3a4a', seg: 20 }); }); });
  const voyant = new P.Tour(); voyant.ball('glow', 0.0075, { at: [CAMERA.x - 0.147, CAMERA.y - 0.022, CAMERA.z], color: '#ff2a1c', seg: 10 }); const rouge = new THREE.Group(); rouge.add(voyant.build(), P.halos([[[CAMERA.x - 0.16, CAMERA.y - 0.022, CAMERA.z], 0.2, '#ff3a26', 0.75]])); scene.add(rouge);

  // La trappe de secours et la bouche d'aération, côté nord
  b.at([0, 0, -Bz], 180, () => {
    b.at([-TRAPPE.x, 0, 0], 0, () => { const w = TRAPPE.w; b.box('iron', [w + 0.12, w + 0.075, 0.05], { at: [0, (w + 0.075) / 2, 0.02], color: '#4f585e', bevel: 0.008 }); b.box('enamel', [w, w, 0.05], { at: [0, w / 2 + 0.014, 0.034], color: '#7f8f8c', bevel: 0.012 }); for (const y of [0.11, 0.36]) b.cyl('steel', 0.017, 0.017, 0.075, { at: [w / 2 + 0.022, y, 0.062], color: '#c4cdd1', seg: 14 });
      b.at([-0.1, 0.3, 0.06], 0, () => { b.box('steel', [0.17, 0.062, 0.014], { color: '#cfd7da', bevel: 0.004 }); for (let i = 0; i < 4; i++) { b.box('matte', [0.029, 0.038, 0.004], { at: [-0.057 + i * 0.038, 0, 0.007], color: '#1b1e21', bevel: 0.001 }); b.cyl('brass', 0.0045, 0.0045, 0.012, { at: [-0.057 + i * 0.038, -0.026, 0.009], rot: [90, 0, 0], color: T.vif, seg: 8 }); } }); b.lathe('brass', [[0.001, 0.05], [0.026, 0.048], [0.031, 0.036], [0.028, 0.018], [0.034, 0]], { at: [-0.13, 0.17, 0.06], rot: [90, 0, 0], color: T.vif, seg: 24 }); b.box('steel', [0.012, 0.04, 0.004], { at: [-0.146, 0.178, 0.109], rot: [0, 0, 16], color: '#eef3f4', bevel: 0.001 }); });
    b.at([-CONDUIT.x, CONDUIT.y, 0], 0, () => { const { w, h } = CONDUIT; b.box('matte', [w, h, 0.012], { at: [0, 0, 0.004], color: '#0d0e10', bevel: 0 }); for (const s of [-1, 1]) { b.box('steel', [w + 0.06, 0.034, 0.024], { at: [0, s * (h / 2 + 0.012), 0.014], color: '#b7c1c5', bevel: 0.004 }); b.box('steel', [0.034, h, 0.024], { at: [s * (w / 2 + 0.012), 0, 0.014], color: '#b7c1c5', bevel: 0.004 }); } for (let i = 0; i < 8; i++) b.box('steel', [w, 0.007, 0.03], { at: [0, -h / 2 + 0.03 + i * ((h - 0.05) / 7), 0.014], rot: [34, 0, 0], color: '#9aa5aa', bevel: 0.001 }); for (const [x, y] of [[-1, 1], [1, -1]]) { b.cyl('brass', 0.012, 0.013, 0.008, { at: [x * (w / 2 + 0.013), y * (h / 2 + 0.012), 0.029], rot: [90, 0, 0], color: T.vif, seg: 14 }); b.box('matte', [0.019, 0.003, 0.002], { at: [x * (w / 2 + 0.013), y * (h / 2 + 0.012), 0.0335], rot: [0, 0, 31 * x], color: '#3a2c12', bevel: 0 }); } for (const [x, y] of [[1, 1], [-1, -1]]) b.cyl('matte', 0.006, 0.006, 0.003, { at: [x * (w / 2 + 0.013), y * (h / 2 + 0.012), 0.027], rot: [90, 0, 0], color: '#15120e', seg: 10 }); });
  });

  // ---------- Les murs du dehors : celui qui gêne s'efface ----------
  const mur = (key, f) => { const w = new P.Tour(); f(w); const g = new THREE.Group(); g.add(P.batir(w)); murs[key] = g; scene.add(g); };
  const ap = (w, at, rot, l = lum) => { P.applique(w, l, at, rot); const a = rot * D2R; HL.push([[at[0] + Math.sin(a) * 0.14, at[1] + 0.05, at[2] + Math.cos(a) * 0.14], 0.62, '#ffd79a', 0.42]); }; const lampes = { n: new P.Tour(), s: new P.Tour(), e: new P.Tour(), o: new P.Tour() };
  mur('n', (w) => { w.at([0, 0, -Mz], 0, () => P.pan(w, 2 * Mx + 0.4)); for (const x of [-1.9, 1.9]) P.applique(w, lampes.n, [x, 1.82, -Mz], 0); });
  mur('o', (w) => { w.at([-Mx, 0, 0], 90, () => P.pan(w, 2 * Mz)); for (const z of [-1.1, 1.1]) P.applique(w, lampes.o, [-Mx, 1.82, z], 90); });
  mur('e', (w) => {
    const L = Mz - SAS.w / 2; for (const s of [-1, 1]) w.at([Mx, 0, s * (SAS.w / 2 + L / 2)], -90, () => P.pan(w, L)); w.at([Mx, 2.12, 0], -90, () => w.box('marbre', [SAS.w, HAUT - 2.12, 0.2], { at: [0, (HAUT - 2.12) / 2, -0.1], color: T.ivoire, bevel: 0.003 })); for (const z of [-1.5, 1.5]) P.applique(w, lampes.e, [Mx, 1.82, z], -90);
    // Le sas : deux portes de verre, un lecteur de badges, un tapis
    w.at([Mx, 0, 0], -90, () => { const W = SAS.w, D = SAS.d; for (const s of [-1, 1]) { w.box('steel', [0.07, 2.12, 0.24], { at: [s * (W / 2 - 0.02), 1.06, -0.1], color: '#aab4b9', bevel: 0.01 }); w.box('steel', [0.05, 2.12, D], { at: [s * (W / 2 + 0.02), 1.06, -D / 2 - 0.1], color: '#8d979c', bevel: 0.006, noShadow: true }); w.box('steel', [0.07, 2.12, 0.1], { at: [s * (W / 2 - 0.02), 1.06, -D - 0.1], color: '#aab4b9', bevel: 0.01 }); } w.box('steel', [W, 0.09, 0.24], { at: [0, 2.09, -0.1], color: '#aab4b9', bevel: 0.01 }); w.box('steel', [W, 0.09, 0.1], { at: [0, 2.09, -D - 0.1], color: '#aab4b9', bevel: 0.01 }); w.box('rubber', [W - 0.1, 0.012, D], { at: [0, 0.004, -D / 2 - 0.1], color: '#3a4a4e', bevel: 0.002 });
      for (const z of [-0.1, -D - 0.1]) { w.box('glass', [W - 0.1, 2.02, 0.016], { at: [0, 1.03, z], color: '#a9cdd0', bevel: 0.002 }); w.box('brass', [0.03, 0.42, 0.04], { at: [W / 2 - 0.16, 1.05, z + 0.03], color: T.vif, bevel: 0.01 }); }
      w.box('plastic', [0.1, 0.16, 0.03], { at: [W / 2 + 0.17, 1.18, 0.014], color: '#22262a', bevel: 0.01 }); lampes.e.at([Mx, 0, 0], -90, () => { lampes.e.box('glow', [0.05, 0.008, 0.003], { at: [W / 2 + 0.17, 1.225, 0.031], color: '#5dff9a', bevel: 0 }); }); });
  });
  mur('s', (w) => {
    const L = Mx - LOGE.w / 2; for (const s of [-1, 1]) { w.at([s * (LOGE.w / 2 + L / 2 + 0.1), 0, Mz], 180, () => P.pan(w, L + 0.2)); w.at([s * LOGE.w / 2, 0, Mz + LOGE.d / 2 + 0.1], s * -90, () => P.pan(w, LOGE.d + 0.2, { mat: 'varnish', color: '#7a4a2c', nu: true, e: 0.1 })); w.box('brass', [0.04, HAUT, 0.04], { at: [s * LOGE.w / 2, HAUT / 2, Mz - 0.004], color: T.laiton, bevel: 0.008 }); } 
    w.at([0, 0, Mz + LOGE.d], 180, () => { P.pan(w, LOGE.w, { mat: 'varnish', color: '#7a4a2c', nu: true, e: 0.12 }); w.box('varnish', [LOGE.w, 0.07, 0.04], { at: [0, 1.02, 0.02], color: '#5d3620', bevel: 0.01 }); }); for (const x of [-3.1, 3.1]) P.applique(w, lampes.s, [x, 1.82, Mz], 180);
  });
  const linteau = new THREE.Group(); { const w = new P.Tour(); w.at([0, 2.3, Mz], 180, () => w.box('marbre', [LOGE.w, HAUT - 2.3, 0.2], { at: [0, (HAUT - 2.3) / 2, -0.1], color: T.ivoire, bevel: 0.003 })); linteau.add(P.batir(w)); murs.s.add(linteau); }
  for (const k of Object.keys(lampes)) murs[k].add(lampes[k].build());
  for (const [x, y, z, r] of [[-2.35, 1.82, Bz, 0], [2.35, 1.82, Bz, 0], [-2.1, 1.82, -Bz, 180], [2.35, 1.82, -Bz, 180], [-Bx, 1.82, -1.15, -90], [Bx, 1.82, -1.15, 90]]) ap(b, [x, y, z], r);
  // Un bourrelet de laiton au ras du sol dit où passe le mur, quand le mur n'y est plus
  for (const s of [-1, 1]) { b.box('granit', [0.2, 0.05, 2 * Mz + 0.4], { at: [s * (Mx + 0.1), 0.018, 0], color: '#6a6c72', bevel: 0.01 }); b.box('brass', [0.03, 0.012, 2 * Mz + 0.4], { at: [s * (Mx + 0.1), 0.046, 0], color: T.laiton, bevel: 0.003 }); } b.box('granit', [2 * Mx, 0.05, 0.2], { at: [0, 0.018, -Mz - 0.1], color: '#6a6c72', bevel: 0.01 }); b.box('brass', [2 * Mx, 0.012, 0.03], { at: [0, 0.046, -Mz - 0.1], color: T.laiton, bevel: 0.003 });
  for (const s of [-1, 1]) { b.box('granit', [Mx - LOGE.w / 2, 0.05, 0.2], { at: [s * (Mx + LOGE.w / 2) / 2, 0.018, Mz + 0.1], color: '#6a6c72', bevel: 0.01 }); b.box('brass', [Mx - LOGE.w / 2, 0.012, 0.03], { at: [s * (Mx + LOGE.w / 2) / 2, 0.046, Mz + 0.1], color: T.laiton, bevel: 0.003 }); }
  b.box('planks', [LOGE.w + 0.1, 0.03, LOGE.d + 0.1], { at: [0, -0.008, Mz + LOGE.d / 2 + 0.02], color: '#9a6a40', bevel: 0.004 }); b.at([0, 0, Mz], 0, () => niche(b, lum, { chaise: p.chaise }));
  // Mot après mot, au plafond
  const mots = {}; for (const [m, [x, z]] of Object.entries(PLAQUES)) { const e = P.email(m, { barre: LARGE }); e.position.set(x, 2.26, z); if (Math.abs(z) > Bz) e.rotation.y = Math.PI / 2; scene.add(e); mots[m] = e; }

  // ---------- Les quatre glaces, et la rayure que chacune a faite au sol ----------
  for (const c of COINS) { const G = glaceDeCoin(c); bat[c.id] = G; glaces.push(G.userData.reflet); scene.add(G); }
  { const r = new P.Tour(); for (const c of COINS) r.at([0, 0, 0], 0, () => { for (const [d, w, col] of [[0, 0.012, '#5a4b3b'], [0.0095, 0.006, '#fffdf6'], [-0.022, 0.003, '#94846e']]) r.geo('satin', new THREE.RingGeometry(GLACE - 0.05 + d - w / 2, GLACE - 0.05 + d + w / 2, 60, 1, 0.012, Math.PI / 4 - 0.024), { at: [-Mx, 0.0042, -Bz - JEU], rot: [-90, 0, 0], color: col, noShadow: true }); }, [-c.sx, 1, -c.sz]); scene.add(r.build({ cast: false })); }

  // ---------- Ce que la brigadière a trouvé, vendredi : la craie, les traits, la mallette ----------
  const mal = new P.Tour(); mal.at([0.98, 0.006, Mz + 0.36], -152, () => mallette(mal, { plein: p.plein })); scene.add(mal.build());
  if (jour) {
    scene.add(P.image(craie(), 1.86, 0.93, [(CORPS.x0 + CORPS.x1) / 2, 0.0045, CORPS.z], [-90, 0, 0], { alpha: true })); for (const s of [-1, 1]) scene.add(P.image(cuir(), 1.02, 0.05, [CORPS.x0 - 0.5, 0.004, CORPS.z + s * 0.055], [-90, 0, 0], { alpha: true }));
    // Quatre petits chevalets jaunes, numérotés
    const t = N.canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#f2c230'; c.fillRect(0, 0, w, h); c.fillStyle = '#1c1a18'; c.font = '600 52px Oswald, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < 4; i++) c.fillText(String(i + 1), 32 + i * 64, 35); }); const mt = N.picMat(t, { side: THREE.DoubleSide });
    [[-1.02, -3.42, 20], [-4.02, -2.62, -34], [1.52, -2.62, 168], [1.12, 4.42, 200]].forEach(([x, z, a], i) => { for (const s of [1, -1]) { const g = new THREE.PlaneGeometry(0.12, 0.15), u = g.attributes.uv; for (let k = 0; k < 4; k++) u.setX(k, (u.getX(k) + i) / 4); const m = own(g, mt, [0, 0, 0]); m.castShadow = true; const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = a * D2R; m.position.set(0, 0.07, s * 0.034); m.rotation.set(-s * 24 * D2R, s < 0 ? Math.PI : 0, 0, 'YXZ'); if (s < 0) m.rotation.x = -24 * D2R; else m.rotation.x = -24 * D2R; G.add(m); scene.add(G); } });
  }

  // ---------- Le plafond : le plancher de verre du hall. On ne le voit que d'en bas. ----------
  const plafond = new THREE.Group(); { const c = new P.Tour(); for (const s of [-1, 1]) { c.box('dalle', [2 * Mx, 0.03, LARGE], { at: [0, HAUT + 0.02, s * AXE.z], color: '#f4fbf2', bevel: 0 }); c.box('dalle', [LARGE, 0.03, 2 * Bz], { at: [s * AXE.x, HAUT + 0.02, 0], color: '#f4fbf2', bevel: 0 }); for (let i = 0; i <= 10; i++) c.box('iron', [0.035, 0.05, LARGE], { at: [-Mx + (2 * Mx * i) / 10, HAUT - 0.01, s * AXE.z], color: '#3b4a44', bevel: 0.004 }); for (let i = 0; i <= 4; i++) c.box('iron', [LARGE, 0.05, 0.035], { at: [s * AXE.x, HAUT - 0.01, -Bz + (2 * Bz * i) / 4], color: '#3b4a44', bevel: 0.004 }); for (const d of [-0.27, 0.27]) c.box('iron', [2 * Mx, 0.04, 0.025], { at: [0, HAUT - 0.005, s * (AXE.z + d)], color: '#3b4a44', bevel: 0.003 }); } c.box('plaster', [LOGE.w, 0.04, LOGE.d], { at: [0, HAUT + 0.02, Mz + LOGE.d / 2], color: '#e6dcc6', bevel: 0 }); const g = P.batir(c, { cast: false }); plafond.add(g); plafond.visible = false; scene.add(plafond); }

  scene.add(P.batir(b, { name: 'couloir' }), lum.build({ name: 'lampes' })); const hal = P.halos(HL); scene.add(hal);
  // ---------- Lumière : le hall, au-dessus, et les appliques ----------
  const hemi = new THREE.HemisphereLight('#fff3dc', '#6a5844', 1.05); scene.add(hemi); const cle = new THREE.DirectionalLight('#ffeccd', 1.75); cle.position.set(-3.4, 11, 4.6); cle.target.position.set(0, 0, 0.3); cle.castShadow = true; cle.shadow.mapSize.set(1536, 1536); Object.assign(cle.shadow.camera, { left: -6.6, right: 6.6, top: 5.6, bottom: -5.6, near: 1, far: 20 }); cle.shadow.radius = 4; cle.shadow.bias = -0.0006; cle.shadow.normalBias = 0.02; scene.add(cle, cle.target);
  const pt = (c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.7); l.position.set(x, y, z); scene.add(l); return l; }; const pts = [pt('#ffd59a', 5.5, 7.5, 0, 1.95, -AXE.z), pt('#ffd59a', 4.6, 6.5, -AXE.x, 1.95, 0.2), pt('#ffd59a', 4.6, 6.5, AXE.x, 1.95, 0.2), pt('#ffd59a', 5, 6.5, 0, 1.95, AXE.z + 0.3)];
  const lv = new THREE.PointLight('#ffe9b8', 1.5, 1.6, 1.6); lv.position.set(-0.52, 1.02, Mz + LOGE.d - 0.42); scene.add(lv);

  // ---------- Ce qui bouge dans le film ----------
  let gens = null; const mv = new THREE.Group(); { const q = new P.Tour(); q.at([-3.0, 1.18, -Bz - 0.12], 0, () => mouvement(q)); mv.add(q.build()); mv.visible = false; scene.add(mv); }
  const etat = (a = {}) => { rabattre(bat.no, a.rabat || 0); mv.visible = !!a.mouvement; const o = a.porte || 0; porte.userData.battant.rotation.y = -o * 112 * D2R; const m = !!a.matin; hemi.intensity = m ? 1.5 : 1.05; hemi.color.set(m ? '#fff6e6' : '#fff3dc'); cle.intensity = m ? 2.5 : 1.75; };
  const shot = (a = {}, S) => { if (gens) { gens.traverse((x) => { if (x.isMesh && x.geometry) x.geometry.dispose(); }); scene.remove(gens); } gens = P.troupe(scene, a.gens, { corps: { ...CORPS, z: CORPS.z } }); etat(a); if (S && S.invalidate) S.invalidate(true); };
  if (p.gens || p.rabat || p.porte) shot(p);

  // ---------- La caméra bouge : murs, plafond, glaces ----------
  const cles = Object.keys(murs); const vus = {}; const tous = () => { for (const k of cles) { vus[k] = murs[k].visible; murs[k].visible = true; } }, remet = () => { for (const k of cles) murs[k].visible = vus[k]; };
  const before = (cam, S) => { const q = cam.position; const dedans = q.y < HAUT; murs.n.visible = q.z > -Mz; murs.s.visible = q.z < Mz + (dedans && Math.abs(q.x) < LOGE.w / 2 ? LOGE.d : 0); murs.e.visible = q.x < Mx; murs.o.visible = q.x > -Mx; linteau.visible = dedans; plafond.visible = dedans && Math.abs(q.x) < Mx && q.z > -Mz && q.z < Mz + LOGE.d; hal.visible = true; P.refleter(scene, glaces, cam, S, tous, remet, dedans); };
  const vue = { target: [0, 0.55, 0.3], yaw: -28, pitch: 50, fit: [13.6, 11], fov: 34, pitchR: [6, 84], zoomR: [0.09, 1.2], pan: [4.6, 1.3, 4.2] };
  const E = (x, z) => [x, 0.02, z];
  return { scene, before, shot, bat, glaces, etat, mots, env: 'warm', envI: 0.62, exposure: 1.02, bg: '#0b0a0b', view: vue, viewLow: { ...vue, yaw: -24, pitch: 40 }, dispose: () => P.lacher(glaces),
    anchors: {
      contour: { p: E((CORPS.x0 + CORPS.x1) / 2, CORPS.z), n: [0.1, 1, -0.62], fit: [2.4, 2] }, traits: { p: E(CORPS.x0 - 0.55, CORPS.z), n: [0.62, 1, -0.3], fit: [1.7, 1.4] }, porteforte: { p: [0.1, PORTE.y, Bz + 0.16], n: [-0.46, 0.3, 1], fit: [2.9, 2.6] }, camera: { p: [CAMERA.x - 0.05, CAMERA.y, CAMERA.z], n: [-0.62, 0.3, 0.72], fit: [0.8, 0.7] },
      glace: { p: [-AXE.x + 0.05, 1.35, AXE.z - 0.05], n: [1, 0.34, 0.1], fit: [2.7, 2.9] }, dos: { p: [Mx - 0.36, 1.45, -Mz + 0.36], n: [0.9, 0.62, -0.62], fit: [2, 2.9] }, rayure: { p: E(3.55, AXE.z), n: [-0.62, 1, -0.12], fit: [2.4, 2] }, plaque: { p: [0, 2.26, -AXE.z], n: [0.72, 0.55, -0.6], fit: [1.5, 1.2] },
      carreaux: { p: E(-AXE.x, 0.35), n: [-0.55, 1, 0.12], fit: [2.4, 3] }, bureau: { p: [0, 0.92, Mz + 0.8], n: [-0.22, 0.9, -0.5], fit: [2.1, 1.9] }, mallette: { p: [0.98, 0.12, Mz + 0.36], n: [0.12, 1, 0.5], fit: [0.9, 0.8] }, trappe: { p: [TRAPPE.x, 0.27, -Bz - 0.08], n: [0.2, 0.42, -1], fit: [1, 0.9] }, conduit: { p: [CONDUIT.x, CONDUIT.y, -Bz - 0.04], n: [0.1, 0.4, -1], fit: [1.1, 0.9] }
    } };
}

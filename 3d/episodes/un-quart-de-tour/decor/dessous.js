// Sous la coursive, à la torche : ce que voit quelqu'un qui est couché sur le dos, sur le pont inférieur.
// Le plancher est dressé face à la caméra : les numéros montent de gauche à droite, la mer est en bas, le mur en haut ; ce qui pend vient vers vous.
// Les numéros, la date et les mots peints viennent des données de l'épisode (chiffrées) : ce fichier est public.
import * as THREE from 'three';
import { NIVEAUX as Y, AXE, BORDS, hash, D2R } from './alcyon.js';
import * as P from './pieces.js';
const N = window.NS3D; const T = P.T; const V = THREE.Vector3; const S = 0.42;
const ZC = (BORDS.coursive[0] + BORDS.coursive[1]) / 2, YC = Y.coursive, X0 = AXE(16), Y0 = YC - 0.034;
const W = (x, y, z) => [-(x - X0) * S, -(z - ZC) * S, -(y - Y0) * S]; // de la face nord (en mètres) au plancher dressé

export function dessous(p = {}) {
  const scene = new THREE.Scene(); scene.background = P.ciel({ teintes: ['#04060a', '#070c13', '#030407'] }); const nums = p.numeros || []; const mots = [];
  const root = new THREE.Group(); root.matrixAutoUpdate = false; root.matrix.makeBasis(new V(-S, 0, 0), new V(0, 0, -S), new V(0, -S, 0)).setPosition(X0 * S, ZC * S, Y0 * S); scene.add(root);
  const b = new N.Builder(), fin = new N.Builder(), a = new N.Builder({ uv: 2 }); const PL = []; for (let n = 9; n <= 23; n++) PL.push(n);

  // ---------- Quinze plaques vues par-dessous, leurs attaches, leurs numéros ----------
  const neuve = nums.findIndex((x) => String(x).length > 2) + 12;
  for (const n of PL) {
    const x = AXE(n), neuf = n === neuve, c = neuf ? T.neuf : P.rouille(n); P.plaque(b, { at: [x, YC, ZC], color: c, neuf });
    P.COINS.forEach(([dx, dz], i) => { const m = neuf ? 'satin' : 'iron', k = neuf ? '#cfdade' : ['#5a3520', '#4c2c1b', '#64402a'][(n + i) % 3]; const inv = neuf && i === 2; b.at([x + dx, YC - 0.043, ZC + dz], inv ? 180 : 0, () => { b.box(m, [0.115, 0.011, 0.052], { color: k, bevel: 0.003 }); b.box(m, [0.02, 0.02, 0.052], { at: [-0.048, 0.012, 0], color: k, bevel: 0.002 }); b.cyl(m, 0.017, 0.017, 0.013, { at: [0.012, -0.012, 0], color: k, seg: 6 }); b.cyl(m, 0.0085, 0.0085, 0.05, { at: [0.012, -0.024, 0], color: k, seg: 9 }); if (!neuf) for (let j = 0; j < 5; j++) b.ball('stone', 0.008 + hash(j, n + i) * 0.008, { at: [(hash(j, 3 + i) - 0.5) * 0.09, -0.008, (hash(j, 7 + n) - 0.5) * 0.04], scale: [1, 0.6, 1], color: '#7d4a2b', seg: 6, rows: 4 }); });
      if (neuf) b.at([x + dx, YC - 0.0492, ZC + dz], inv ? 180 : 0, () => b.extrude('matte', [[-0.0045, 0.019], [-0.0045, -0.004], [-0.0125, -0.004], [0, -0.0205], [0.0125, -0.004], [0.0045, -0.004], [0.0045, 0.019]], 0.0012, { at: [-0.026, 0, 0], rot: [90, 0, 0], color: '#16232c', bevel: 0 })); });
    const t = nums[n - 12]; if (t) { const q = [x - 0.12 + (hash(n, 5) - 0.5) * 0.06, YC - 0.037, ZC + (n === 19 ? 0.32 : 0.1)]; b.box(neuf ? 'steel' : 'iron', [0.44, 0.006, n === 19 ? 0.21 : 0.25], { at: q, color: neuf ? '#cdd8dd' : '#6a4a35', bevel: 0.002 }); numero(scene, W(q[0], q[1] - 0.0036, q[2]), [0.44 * S, (n === 19 ? 0.21 : 0.25) * S], String(t), neuf, n); }
  }
  // ---------- Deux poutres, des entretoises, un tuyau, les rambardes ----------
  for (const z of [BORDS.coursive[0] + 0.03, BORDS.coursive[1] - 0.03]) b.box('satin', [16, 0.17, 0.07], { at: [X0, YC - 0.12, z], color: T.vert, bevel: 0.006, seg: [12, 1, 1] }); b.box('satin', [3, 0.172, 0.072], { at: [1.5, YC - 0.12, BORDS.coursive[0] + 0.031], color: T.frais, bevel: 0.006 });
  for (const x of [9, 5, 0, -5]) { b.box('satin', [0.1, 0.12, 1.0], { at: [x, YC - 0.12, ZC], color: '#30584a', bevel: 0.004 }); for (const z of [-1.5, -2.7]) b.cyl('satin', 0.034, 0.034, 7.6, { at: [x, YC + 3.6, z], color: '#3d5c53', seg: 8 }); }
  b.cyl('enamel', 0.12, 0.12, 17, { at: [X0, YC - 0.42, -3.46], rot: [0, 0, 90], color: '#5d7078', seg: 18 }); for (const x of [8.2, 4.6, 0.4, -3.2]) b.cyl('iron', 0.17, 0.17, 0.08, { at: [x, YC - 0.42, -3.46], rot: [0, 0, 90], color: '#3b474c', seg: 18 }); b.cyl('enamel', 0.07, 0.07, 17, { at: [X0, YC - 0.3, -3.72], rot: [0, 0, 90], color: '#8a5236', seg: 14 });
  for (const n of [9, 10, 11, 12]) b.cyl('enamel', 0.095, 0.095, 12, { at: [AXE(n), YC + 4, -3.2], color: ['#66747c', '#50646c', '#8a5236', '#56705f'][n - 9], seg: 12 });
  for (const z of [BORDS.coursive[0] + 0.05, BORDS.coursive[1] - 0.05]) { const mer = z > ZC; P.garde(fin, -6, 0, YC, z, { fin: 1, pas: 2 }); P.garde(fin, 3, 11, YC, z, { debut: 1, pas: 2 }); P.garde(fin, 0, 3, YC, z, { pas: 3, color: mer ? T.frais : T.vert, mat: mer ? 'gloss' : 'satin' }); }
  { const q = b; for (let i = 0; i < 4; i++) { const L = 0.1 - Math.abs(i - 1.4) * 0.017, x = 1.45 + i * 0.026; q.capsule('steel', 0.0082, L * 0.6, { at: [x, YC - 0.2045, -1.57], rot: [90, 0, 0], scale: [1, 1, 0.22], color: '#f4f8f8', seg: 10, rows: 4 }); } }
  // Huit mètres plus haut : le ventre du pont principal, sa bordure, la nuit
  b.box('matte', [40, 0.2, 9], { at: [X0, Y.pont, -4.6], color: '#141c21', bevel: 0 }); for (let x = -12; x <= 18; x += 3) b.box('iron', [0.24, 0.6, 9], { at: [x, Y.pont - 0.4, -4.6], color: '#2a353b', bevel: 0 }); b.box('enamel', [40, 0.7, 0.14], { at: [X0, Y.pont - 0.4, -0.05], color: '#6d3426', bevel: 0 }); for (const [z, r, c] of [[-4.2, 0.32, '#5a6b72'], [-5.2, 0.2, '#7c4a34'], [-3.6, 0.13, '#7d8a5c']]) b.cyl('enamel', r, r, 40, { at: [X0, Y.pont - 2 - r, z], rot: [0, 0, 90], color: c, seg: 14 });

  // ---------- La plaque d'à côté : deux paires de marques ----------
  { const x = AXE(15); for (const s of [-1, 1]) { b.box('steel', [0.94, 0.003, 0.034], { at: [x, YC - 0.0355, ZC + s * 0.462], color: '#7a6350', bevel: 0 }); b.box('steel', [0.036, 0.003, 0.9], { at: [x + s * 0.452, YC - 0.0357, ZC], color: '#dfe7e8', bevel: 0 }); for (let i = 0; i < 7; i++) b.box('steel', [0.05 + hash(i, 5) * 0.03, 0.002, 0.004], { at: [x + s * 0.44, YC - 0.037, ZC - 0.38 + i * 0.125], rot: [0, 8 * s, 0], color: '#f1f6f6', bevel: 0 }); } }
  // ---------- Deux gouttes ----------
  for (const [n, dx, l] of [[16, -0.2, 0.15], [18, 0.08, 0.12]]) { const x = AXE(n) + dx, z = -1.72; b.tube('gloss', [[x, YC + 0.004, z], [x + 0.004, YC - 0.03, z + 0.002], [x, YC - 0.07 - l * 0.4, z], [x + 0.002, YC - 0.07 - l, z]], 0.0125, { color: T.frais, steps: 14, seg: 9 }); b.ball('gloss', 0.026, { at: [x + 0.002, YC - 0.078 - l, z], scale: [1, 1.35, 1], color: T.frais, seg: 14 }); b.box('gloss', [0.1, 0.004, 0.07], { at: [x, YC - 0.034, z], color: T.frais, bevel: 0.001 }); }
  // ---------- Sous la 19, une tôle de raccord ----------
  { const q = AXE(19) - 0.02, zc = ZC - 0.15; b.box('iron', [0.98, 0.006, 0.6], { at: [q, YC - 0.0375, zc], color: '#66747c', bevel: 0.002 }); for (const [dx, dz] of [[-0.45, -0.26], [0.45, -0.26], [0.45, 0.26], [-0.45, 0.26]]) b.ball('iron', 0.014, { at: [q + dx, YC - 0.041, zc + dz], scale: [1, 0.5, 1], color: '#48545a', seg: 9, rows: 6 }); (p.mots || []).forEach((t, i) => mots.push({ p: [W(q, 0, 0)[0], W(0, 0, zc)[1] + (i ? -0.066 : 0.036), W(0, YC - 0.0408, 0)[2]], n: [0, 0, 1], u: [0, 1, 0], size: [0.38, i ? 0.07 : 0.13], text: i ? t : t.replace(/^(\S+ \S+) (.*)$/, '$1\n$2').split('\n'), color: i ? '#eef0ea' : '#58cf9f', font: 'Caveat, cursive', weight: 700, k: i ? 2 : -4 })); }

  root.add(b.build({ name: 'dessous' })); const gf = fin.build({ name: 'rambardes' }); gf.traverse((x) => { x.userData.ghost = true; }); root.add(gf);

  // ---------- La lampe changée : verre blanc, une date sur le couvercle ----------
  const L = W(3.1, YC - 0.1, -2.98); lampe(a, L, true); lampe(a, W(-0.9, YC - 0.1, -2.98), false); lampe(a, W(7.1, YC - 0.1, -2.98), false);
  if (p.date) mots.push({ p: [L[0] + 0.002, L[1] - 0.0455, L[2] + 0.0815], n: [0, -0.02, 1], u: [0, 1, 0], size: [0.12, 0.042], text: p.date, color: '#1f2d57', font: 'Caveat, cursive', weight: 700, k: -7 });
  // ---------- La boîte aimantée, entrouverte, et son carnet ----------
  const B = W(AXE(12) + 0.2, YC - 0.05, ZC - 0.2); a.at(B, [0, 0, 3], () => { a.box('iron', [0.17, 0.115, 0.004], { at: [0, 0, -0.012], color: '#8d3b2c', bevel: 0.001 }); for (const [x, y, w, h] of [[0, 0.057, 0.17, 0.004], [0, -0.057, 0.17, 0.004], [0.084, 0, 0.004, 0.115], [-0.084, 0, 0.004, 0.115]]) a.box('enamel', [w, h, 0.036], { at: [x, y, 0.006], color: '#a5432f', bevel: 0.001 }); a.box('leather', [0.142, 0.092, 0.018], { at: [0, 0, 0.0], color: '#23324a', bevel: 0.004 }); a.box('paper', [0.136, 0.086, 0.014], { at: [0.003, 0, 0.0005], color: '#efe6cf', bevel: 0.001 }); a.box('paper', [0.1, 0.034, 0.0012], { at: [0, 0.01, 0.0095], color: '#f4ecd6', bevel: 0 }); a.at([0, 0.059, 0.024], [-64, 0, 0], () => { a.box('enamel', [0.174, 0.118, 0.005], { at: [0, 0.058, 0], color: '#b34a34', bevel: 0.002 }); a.box('enamel', [0.1, 0.05, 0.002], { at: [0, 0.058, -0.003], color: '#e8c56a', bevel: 0.001 }); }); }); if (p.carnet) mots.push({ p: [B[0], B[1] + 0.01, B[2] + 0.0103], n: [0, 0, 1], u: [0, 1, 0], size: [0.092, 0.03], text: p.carnet, color: '#27355c', font: 'Caveat, cursive', weight: 700, k: 3 });
  a.box('steel', [0.06, 0.02, 0.008], { at: [B[0], B[1], B[2] - 0.018], color: '#9aa5a9', bevel: 0.002 }); scene.add(a.build({ name: 'pendus' }));
  // ---------- Le fil : pris dans un boulon, il danse ----------
  const F0 = W(AXE(18) - 0.348, YC - 0.075, ZC + 0.462), fil = new THREE.Group(); fil.position.set(...F0); { const q = new N.Builder({ uv: 4 }); q.tube('fabric', [[0, 0, 0], [0.004, -0.004, 0.012], [-0.006, 0.002, 0.03], [0.006, -0.008, 0.052], [-0.002, 0.004, 0.074], [0.008, -0.004, 0.092]], 0.0016, { color: '#ff7a24', steps: 40, seg: 6 }); q.ring('fabric', 0.0066, 0.0015, { at: [0, 0, 0.001], color: '#ff7a24', seg: 14, rows: 5 }); for (let i = 0; i < 4; i++) q.tube('fabric', [[0.008, -0.004, 0.092], [0.008 + (i - 1.5) * 0.004, -0.004 + (i % 2) * 0.004, 0.1], [0.008 + (i - 1.5) * 0.008, -0.002 + (i % 2) * 0.006, 0.106]], 0.0006, { color: '#ff9a4e', steps: 6, seg: 4 }); fil.add(q.build()); } scene.add(fil);
  P.ecrit(scene, mots);

  // ---------- La nuit autour : la pluie qui tombe vers vous, côté mer ----------
  const n = 90, pos = new Float32Array(n * 6), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pluie = new THREE.LineSegments(pg, new THREE.LineBasicMaterial({ color: '#5f7688', transparent: true, opacity: 0.4, depthWrite: false })); pluie.userData.ghost = pluie.userData.own = true; pluie.frustumCulled = false; scene.add(pluie);
  const update = (t) => { for (let i = 0; i < n; i++) { const z = -3.4 + 4.6 * ((hash(i, 1) + t * (0.6 + hash(i, 4) * 0.4)) % 1), x = (hash(i, 2) - 0.5) * 6.4, y = -0.95 - hash(i, 3) * 1.6 + 0.05 * z; pos.set([x, y, z, x + 0.012, y + 0.004, z - 0.13], i * 6); } pg.attributes.position.needsUpdate = true; fil.rotation.x = 0.34 * Math.sin(t * 2.7) + 0.14 * Math.sin(t * 6.1); fil.rotation.y = 0.4 * Math.sin(t * 2.1 + 1); }; update(0);
  scene.add(new THREE.HemisphereLight('#46618c', '#1c2630', 1.05)); const lamp = new THREE.SpotLight('#fff1d6', 9, 6, 0.3, 0.62, 1.8); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.radius = 2.5; lamp.shadow.bias = -0.002; lamp.shadow.normalBias = 0.006; lamp.shadow.camera.near = 0.05; lamp.position.set(0, 0, 2.2); scene.add(lamp, lamp.target);
  const aim = new V(0, 0, 0); const before = (cam) => { lamp.position.copy(cam.position).add(new V(0.09, -0.07, 0).applyQuaternion(cam.quaternion)); lamp.target.position.copy(aim); lamp.target.updateMatrixWorld(); const d = Math.max(0.12, lamp.position.distanceTo(aim)); const loin = Math.max(0, Math.min(1, (d - 0.9) / 0.5)); lamp.intensity = Math.min(46, (2.9 + 7 * loin) * Math.pow(d, 1.8)); lamp.angle = Math.min(0.72, Math.max(0.3, 0.32 / d)); };
  const pt = (x, y, z, o = {}) => ({ p: W(x, y, z), n: [0, 0, 1], ...o });
  return { scene, update, before, lamp, aim, env: 'night', envI: 0.07, exposure: 1.2, bg: '#040507', look: { yaw: 9, pitch: 8, side: 1.46 }, torch: [0.42, 0.45],
    view: { target: [0, 0.01, 0], yaw: 0, pitch: 3, fit: [1.24, 1.12], fov: 50, yawR: [-30, 30], pitchR: [-14, 18], zoomR: [0.55, 1.4], pan: [2, 0.3, 0.4] },
    anchors: {
      numero: pt(AXE(17) - 0.12, YC - 0.045, ZC + 0.1, { n: [0.05, 0.1, 1], dist: 0.62 }), attaches: pt(AXE(17) + 0.34, YC - 0.075, ZC - 0.44, { n: [-0.12, -0.42, 1], dist: 0.4 }), envers: pt(AXE(17) + 0.36, YC - 0.075, ZC + 0.45, { n: [-0.1, 0.4, 1], dist: 0.26 }), goutte: pt(AXE(16) - 0.2, YC - 0.25, -1.72, { n: [-0.35, 0.3, 1], dist: 0.6 }),
      fil: { p: [F0[0], F0[1], F0[2] + 0.045], n: [0.55, 0.32, 1], dist: 0.27 }, quinze: pt(AXE(15) + 0.12, YC - 0.045, ZC - 0.16, { n: [0.03, 0.05, 1], dist: 0.86 }), lampe: { p: [L[0], L[1] - 0.03, L[2] + 0.09], n: [0.05, -0.12, 1], dist: 0.42 }, boite: { p: [B[0], B[1], B[2] + 0.03], n: [0.1, -0.16, 1], dist: 0.44 }, graffiti: pt(AXE(19) - 0.02, YC - 0.05, ZC - 0.1, { n: [0, 0.05, 1], dist: 0.66 })
    } };
}

// Applique étanche, vue de dessous : hublot, cage, couvercle. Neuve : le verre est blanc.
function lampe(b, [x, y, z], neuve) {
  b.at([x, y, z], 0, () => { b.box('enamel', [0.17, 0.12, 0.05], { at: [0, 0, 0.0], color: '#59666b', bevel: 0.016 }); b.ball('gloss', 0.062, { at: [0, 0.014, 0.024], scale: [1.12, 0.68, 0.7], color: neuve ? '#fbfdfd' : '#8d8257', seg: 22 }); b.ring('steel', 0.066, 0.006, { at: [0, 0.014, 0.028], scale: [1.12, 0.72, 1], color: neuve ? '#d5dde0' : '#6d5c45', seg: 26, rows: 6 }); for (const s of [-1, 0, 1]) b.tube('iron', [[s * 0.034, 0.06, 0.03], [s * 0.034, 0.05, 0.062], [s * 0.034, 0.014, 0.072], [s * 0.034, -0.022, 0.062], [s * 0.034, -0.032, 0.03]], 0.0026, { color: neuve ? '#8c989c' : '#5c4632', steps: 16, seg: 6 }); b.box('enamel', [0.14, 0.05, 0.03], { at: [0, -0.046, 0.064], color: neuve ? '#eef1ec' : '#7d745c', bevel: 0.006 }); b.tube('rubber', [[-0.08, 0.02, -0.01], [-0.16, 0.03, -0.02], [-0.3, 0.012, -0.03], [-0.6, 0.02, -0.03]], 0.006, { color: '#1d2326', steps: 18, seg: 6 }); });
}
// Un numéro au pochoir. Ancien : mangé par le sel et la rouille ; neuf : net, et l'air de rien.
function numero(scene, at, [w, h], texte, neuf, n) {
  const t = N.canvasTex(512, 292, (c, Wd, Hd) => { c.save(); c.clearRect(0, 0, Wd, Hd); c.font = '600 236px Oswald, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = neuf ? '#14212a' : '#e9e2d2'; c.fillText(texte, Wd / 2, Hd / 2 + 12, Wd * 0.86); c.globalCompositeOperation = 'destination-out'; c.fillRect(0, Hd / 2 - 4, Wd, neuf ? 9 : 8); const k = neuf ? 26 : 620; for (let i = 0; i < k; i++) { c.fillStyle = `rgba(0,0,0,${0.35 + hash(i, n) * 0.6})`; c.beginPath(); c.arc(hash(i, n + 40) * Wd, hash(i, n + 80) * Hd, 1 + hash(i, n + 120) ** 3 * (neuf ? 4 : 19), 0, 7); c.fill(); } c.restore(); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), N.picMat(t, { transparent: true, depthWrite: false, roughness: neuf ? 0.4 : 0.9, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(...at); m.userData.own = m.userData.ghost = true; m.renderOrder = 2; scene.add(m); void D2R; return m;
}

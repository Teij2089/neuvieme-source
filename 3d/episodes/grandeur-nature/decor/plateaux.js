// Les plateaux de l'épisode : l'atelier (jour ou nuit), la ville (carte, marche, reconstitution), la maquette à photographier, le film.
// Chaque plateau donne sa vue et ses points d'ancrage, sous des noms neutres. Aucun texte d'enquête ici : ce fichier est public.
import * as THREE from 'three';
import * as V from './ville.js';
import { room, onModel, TABLE, RX, RZ } from './atelier.js';
import { GENS } from './personnes.js';
const N = window.NS3D; const D2R = Math.PI / 180;

// Les figurines telles qu'on les trouve sur la table. « cour » : la version de 22 h 35.
const POSEES = { s4: [2.6, -8.8, 10], s1: [-26, -32.2, 160], s3: [-41, -13.4, 0], s6: [-60.4, -28.4, 60], s7: [16.4, 7.4, 90], s2: [13.8, 17.8, 200], mina: [12.4, 3, 90] };
const table = (o = {}) => ({ church: { lit: !!o.lit, clock: o.clock || [22, 45], bent: !!o.bent }, figures: { ...POSEES, ...(o.soir ? { s5: [31.7, 5.5, -90] } : { s5: [69.6, -42.4, 200, true] }) }, defs: GENS });

// ---------- L'atelier ----------
export function atelier(p = {}) {
  const night = p.when === 'nuit'; const w = room({ when: night ? 'nuit' : 'jour', town: table(night ? { lit: true, clock: [22, 39], soir: true } : { bent: true }) });
  w.view = { target: [0.3, 0.62, -0.75], yaw: night ? 26 : 170, pitch: night ? 36 : 41, fit: [4.5, 3.8], fov: 34, pitchR: [5, 78], zoomR: [0.13, 1.5], pan: [2.9, 0.9, 2.4] };
  const cour = onModel(...V.PLACES.cour, 0.6);
  w.anchors = night ? {
    marche: { p: [0.06, 1.2, -1.5], n: [0.25, 0.4, 1], dist: 1.9 }, tamis: { p: [0.02, 1.72, -1.78], n: [0.2, 0.8, 1], dist: 0.9 },
    clocher: { p: [V.TOWER[0] * V.K, TABLE + 0.42, V.TOWER[2] * V.K + 0.06], n: [0.35, 0.25, 1], dist: 0.62 }, patere: { p: [RX - 0.2, 1.25, -1.41], n: [-1, 0.15, 0.15], dist: 1.2 },
    the: { p: [-2.62, 0.62, -0.28], n: [0.8, 0.9, 0.5], dist: 0.62 }, cour: { p: [cour[0], cour[1] + 0.02, cour[2]], n: [0.9, 0.75, 0.35], dist: 0.2, cone: -0.2, skin: 0.03 }, lampe: { p: [-3.42, 1.36, 0.04], n: [1, -0.24, 0.06], dist: 1.02, cone: -0.4 }
  } : {
    marche: { p: [0.72, 0.36, -1.74], n: [0.75, 1, 0.02], dist: 1.35, cone: -0.1 }, pieds: { p: [0.03, 0.02, -1.7], n: [-0.7, 1, -0.02], dist: 1.45, skin: 0.08, cone: -0.1 },
    presse: { p: [1.9, 0.53, -2.05], n: [-1, 0.62, 0.42], dist: 0.72 }, fil: { p: [0.17, TABLE + 0.3, -0.92], n: [0.3, 0.9, -0.62], dist: 0.42, cone: -0.35, skin: 0.09 },
    the: { p: [-2.62, 0.62, -0.28], n: [0.8, 0.9, 0.5], dist: 0.62 }, balai: { p: [3.2, 0.24, 1.35], n: [-1, 0.6, 0.25], dist: 0.95 },
    neige: { p: onModel(-24, 14, 5), n: [-0.1, 0.75, 1], dist: 1.05 }, cour: { p: [cour[0], cour[1], cour[2]], n: [0.7, 1, 0.35], dist: 0.17, cone: -0.2, skin: 0.03 },
    tiroir: { p: [-0.14, 1.1, -2.34], n: [0.14, 1.3, 1], dist: 0.56 }, lampe: { p: [-3.42, 1.36, 0.04], n: [1, -0.24, 0.06], dist: 1.02, cone: -0.4 }, porte: { p: [RX - 0.02, 1.03, -0.25], n: [-1, 0.2, -0.25], dist: 0.55 }
  };
  return w;
}

// ---------- La ville sur sa table : carte, marche, reconstitution ----------
const nuitBleue = (scene, k = 1) => { scene.add(new THREE.HemisphereLight('#9fb8e6', '#4a3423', 0.75 * k)); const key = new THREE.DirectionalLight('#bcd0f6', 1.55 * k); key.position.set(-1.5, 2.7, -1.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -2, right: 2, top: 1.5, bottom: -1.5, near: 0.5, far: 7 }); key.shadow.radius = 3; key.shadow.bias = -0.0008; key.shadow.normalBias = 0.004; scene.add(key); return key; };
const vers = (y, p) => { const a = (y * Math.PI) / 180, b = (p * Math.PI) / 180; return [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)]; };
const HAUT = { belvedere: 0.05, eglise: 0.12, cimetiere: 0.1, ecole: 0.24, atelier: 0.17, pharmacie: 0.17, cafe: 0.17, mairie: 0.26, ferme: 0.2, naima: 0.17, n7: 0.17, genevieve: 0.18, lambert: 0.18, ernest: 0.24, fulbert: 0.14, place: 0.08, barriere: 0.08 };
// D'où regarder chaque lieu sans qu'un toit le cache : [lacet, hauteur, distance]
const ANGLE = { cimetiere: [120, 36], cafe: [62, 36], n7: [104, 38], lambert: [300, 38], place: [104, 36, 0.9], ernest: [62, 40], eglise: [34, 34, 1.0], barriere: [48, 40], cour: [62, 40], belvedere: [48, 27, 0.9] };
export function ville(p = {}) {
  const scene = new THREE.Scene(); const T = V.town({ no7: p.no7 !== false, lamps: true, haloA: 0.4, church: { lit: p.eglise !== false, clock: p.clock || [13, 0] }, snowZ: p.neige === false ? V.SNOWZ : 60, lits: p.lits }); scene.add(T);
  const b = new N.Builder(); b.box('varnish', [3.2, 0.06, 2.2], { at: [0, -0.075, 0], color: '#6d4427', bevel: 0.014, seg: [10, 1, 7] }); b.box('varnish', [3.18, 0.05, 0.05], { at: [0, -0.03, 1.05], color: '#83532f', bevel: 0.012 }); b.box('varnish', [3.18, 0.05, 0.05], { at: [0, -0.03, -1.05], color: '#83532f', bevel: 0.012 }); for (const s of [-1, 1]) b.box('varnish', [0.05, 0.05, 2.1], { at: [s * 1.57, -0.03, 0], color: '#83532f', bevel: 0.012 }); scene.add(b.build({ name: 'plateau', cast: false }));
  nuitBleue(scene); const w = new THREE.PointLight('#ffb766', 0.7, 2.4, 2); w.position.set(0.5, 0.9, 0.7); scene.add(w);
  const anchors = {}; for (const [k, [x, z]] of Object.entries(V.PLACES)) { const a = V.at(x, z, 0.1); const up = HAUT[k] || 0.14; anchors[k] = { p: [a[0], a[1] + 0.03, a[2]], pin: [a[0], a[1] + up + 0.03, a[2]], pawn: V.at(x, z, 0.1), n: vers(...(ANGLE[k] || [24, 40])), dist: (ANGLE[k] || [])[2] || 0.78 }; }
  return { scene, anchors, pawn: 0.085, env: 'night', envI: 0.42, exposure: 1.18, bg: '#0a0f1a', town: T,
    view: { target: [-0.02, 0.1, -0.07], yaw: 86, pitch: 58, fit: [2.62, 3.0], fov: 30, pitchR: [18, 84], zoomR: [0.24, 1.12], pan: [1.4, 0.1, 0.9] }, viewWide: { target: [0, 0.16, 0.02], yaw: -8, pitch: 44, fit: [3.3, 2.5], fov: 30, pitchR: [18, 84], zoomR: [0.24, 1.12], pan: [1.4, 0.1, 0.9] } };
}

// ---------- La maquette dans l'état de cette nuit-là : c'est elle qu'on photographie ----------
const SOMBRE = '#070a12';
export function maquette(p = {}) {
  const scene = new THREE.Scene(); const T = V.town({ no7: true, lamps: true, haloA: 0.46, church: { lit: false, clock: [22, 45], bent: false }, figures: p.figures === false ? {} : { ...POSEES, ...(p.soir ? { s5: [31.7, 5.5, -90] } : {}) }, defs: GENS }); scene.add(T);
  scene.background = N.canvasTex(8, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d294a'); g.addColorStop(0.45, '#38486e'); g.addColorStop(1, '#0a0f1c'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const b = new N.Builder(); b.box('varnish', [3.2, 0.06, 2.2], { at: [0, -0.075, 0], color: '#3a2415', bevel: 0.014 }); scene.add(b.build({ name: 'plateau', cast: false })); nuitBleue(scene, 0.62); const w = new THREE.PointLight('#ffb766', 0.55, 2.2, 2); w.position.set(0.5, 0.9, 0.7); scene.add(w);
  // L'axe de l'appareil : posé au ras du belvédère, tourné vers la ville basse.
  const C = V.CAMERA.map((v) => v * V.K); const t = V.TOWER.map((v) => v * V.K); const d = new THREE.Vector3(t[0] - C[0], 0, t[2] - C[2]).applyAxisAngle(new THREE.Vector3(0, 1, 0), 10.5 * D2R); d.y = -0.10; d.normalize(); const L = 1.4; const T0 = [C[0] + d.x * L, C[1] + d.y * L, C[2] + d.z * L]; const back = d.clone().negate();
  const photo = { target: T0, yaw: Math.atan2(back.x, back.z) / D2R, pitch: Math.asin(back.y) / D2R, dist: L, fov: 27, ratio: 1.5 };
  return { scene, photo, env: 'night', envI: 0.3, exposure: 1.18, bg: SOMBRE, view: { target: T0, yaw: photo.yaw - 128, pitch: 34, fit: [3.1, 2.2], fov: 27, zoomR: [0.2, 2.4], pitchR: [1, 62] }, anchors: { angle: { p: T0, n: [0, 0, 1], dist: L } } };
}

// ---------- Le film : l'atelier de nuit, avec des figurines grandeur nature ----------
const TAILLE = { s5: 1.76, blanche: 1.58, s3: 1.64, s4: 1.72, s6: 1.66, s7: 1.74, s1: 1.66, s2: 1.72, mina: 1.2 };
export function film(p = {}) {
  const w = room({ when: 'nuit', town: { ...table({ soir: true }), church: false }, film: true }); const G = {}; const place = (id, [x, z, a = 0, y = 0, tip = 0, o = {}]) => { let g = G[id]; if (!g) { g = G[id] = N.figure(GENS[id], { base: false, live: true }); g.scale.setScalar(TAILLE[id] || 1.7); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); w.scene.add(g); } g.visible = true; g.position.set(x, y, z); g.rotation.set((o.lean || 0) * D2R, a * D2R, tip * D2R, 'YXZ'); N.pose(g, 0); if (o.arm && g.userData.arm) { const [ax, az, fx, fz] = o.arm; g.userData.arm.rotation.set(ax * D2R, 0, az * D2R); g.userData.fore.rotation.set(fx * D2R, 0, fz * D2R); } };
  // shot : ce que montre le plan. gens : { id: [x, z, angle, hauteur, inclinaison, { lean, arm: [épaule x, épaule z, coude x, coude z] }] } ; eglise : allumée ou non ; escabeau : 'debout' | 'tombé' | 'alu'
  w.shot = (a) => { for (const g of Object.values(G)) g.visible = false; for (const [id, v] of Object.entries(a.gens || {})) place(id, v); w.etat(a); }; w.etat({});
  w.view = { target: [0.1, 1.0, -0.6], yaw: 24, pitch: 20, fit: [3.4, 2.9], fov: 34, pitchR: [2, 78], zoomR: [0.12, 1.6], pan: [3, 1.2, 2.6] }; w.anchors = {}; void p; return w;
}
N.define('atelier', atelier); N.define('ville', ville); N.define('maquette', maquette); N.define('film', film);
void RX; void RZ;

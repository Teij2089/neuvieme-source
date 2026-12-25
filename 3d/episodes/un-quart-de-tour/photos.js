// Les photos du dossier, prises dans les décors de l'épisode (voir 3d/src/studio/photos.mjs).
// Exécuté dans une page avec N (bibliothèque 3D), THREE, stage et wait. Chaque prise : { w, h, q, go(), post(ctx, W, H) }.
const { P, K, PHOTO, NIVEAUX: Y, AXE, hash, modele } = N.alcyon; const RAD = Math.PI / 180; const X17 = AXE(17), YC = Y.coursive, YP = Y.pont;
const cam = (p, t, fov, near) => { stage.free = (c) => { c.position.set(...p); c.up.set(0, 1, 0); c.lookAt(...t); c.fov = fov; c.clearViewOffset(); }; stage.rig.dist = near || 0.1; stage.lim.dist = [0.001, 199]; };
const dirCam = (target, yaw, pitch, dist, fov) => { const y = yaw * RAD, p = pitch * RAD; cam([target[0] + dist * Math.cos(p) * Math.sin(y), target[1] + dist * Math.sin(p), target[2] + dist * Math.cos(p) * Math.cos(y)], target, fov, dist); };
const open = (k, make) => stage.open('photo-' + k, make);
const vignette = (x, W, H, a = 0.4) => { const g = x.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); x.fillStyle = g; x.fillRect(0, 0, W, H); };
const bruit = (x, W, H, a = 10, s = 5) => { const d = x.getImageData(0, 0, W, H); let r = s * 7919 + 1; for (let i = 0; i < d.data.length; i += 4) { r = (r * 16807) % 2147483647; const n = (r / 2147483647 - 0.5) * a; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } x.putImageData(d, 0, 0); };
// Net au milieu, flou autour : un gros plan
const loupe = (x, W, H, c, u, v, r, flou) => { const t = document.createElement('canvas'); t.width = W; t.height = H; const y = t.getContext('2d'); y.filter = `blur(${flou}px)`; y.drawImage(c, 0, 0); y.filter = 'none'; y.globalCompositeOperation = 'destination-in'; const g = y.createRadialGradient(W * u, H * v, H * r, W * u, H * v, H * r * 2.1); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); y.fillStyle = g; y.fillRect(0, 0, W, H); x.drawImage(t, 0, 0); };
const flash = (x, W, H, k = 0.55) => { x.save(); x.globalCompositeOperation = 'soft-light'; const g = x.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.5, W * 0.6); g.addColorStop(0, `rgba(255,255,255,${k})`); g.addColorStop(1, 'rgba(20,24,40,.6)'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); };
// L'éclair de l'appareil : une lampe à côté de l'objectif
const eclair = (w, p, t, i = 30, o = {}) => { const l = new THREE.SpotLight(o.c || '#f3f7ff', i, o.d || 14, o.a || 0.75, 0.6, 1.5); l.position.set(p[0] + (o.dx ?? 0.18), p[1] + (o.dy ?? 0.22), p[2]); l.target.position.set(...t); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.01; l.shadow.radius = 3; l.shadow.camera.near = 0.1; w.scene.add(l, l.target); return w; };

// ---------- Objets, sur la table du laboratoire ou de l'atelier ----------
const objet = (name, o = {}) => async () => {
  const w = open('o-' + name + (o.k || ''), () => { const W = N.viewer({ model: N.sets['objet-' + name](o.props || {}), view: o.v, opens: o.opens || null, back: o.back || '#7b8587' }); if (o.table) { W.scene.children.filter((x) => x.userData.ghost && x.isGroup).forEach((x) => { x.children[0].visible = false; }); const b = new N.Builder({ uv: 2 }); b.box('steel', [1.5, 0.03, 1.1], { at: [W.center[0], -0.0156, W.center[2]], color: '#b4bfc4', bevel: 0.006 }); W.scene.add(b.build()); } if (o.add) o.add(W); return W; }); if (o.opens) w.setOpen(1);
  stage.view({ ...w.view, yaw: o.v[0], pitch: o.v[1] }); const t = o.t || w.center; dirCam(t, o.v[0], o.v[1], o.d || stage.rig.dist * (o.z || 1), o.fov || 30);
};
const ACCIDENT = 'JOURS SANS ACCIDENT', PLAQUE = { p: [0, 0.066, 0.049], n: [0, 0, 1], size: [0.54, 0.05], text: ACCIDENT, color: '#f3ead2' };
// Au dos : une date et un nombre par soir, du 14 octobre (0) au 8 décembre (55)
const CRAIE = Array.from({ length: 7 }, (_, k) => ({ g: 'dos', plat: true, p: [0.312 - k * 0.0828, 0.163, 0.004], n: [0, 0, 1], u: [0, -1, 0], size: [0.071, 0.258], fs: 0.072, color: '#eef1ee', font: 'Caveat, cursive', weight: 700, text: Array.from({ length: 8 }, (_, i) => { const n = k * 8 + i, d = new Date(Date.UTC(2033, 9, 14 + n)); return `${d.getUTCDate()} ${['oct.', 'nov.', 'déc.'][d.getUTCMonth() - 9]} : ${n}`; }) }));

// ---------- Du sel sur une épaule, et jusqu'au coude ----------
const sel = (scene, [x, z, a], s, W = 1.12, taille = 1.76) => {
  const b = new N.Builder(), pts = [[s * 0.145 * W, 0.655, 0], [s * (0.145 * W + 0.03), 0.59, 0.004], [s * (0.145 * W + 0.045), 0.53, 0.01], [s * (0.145 * W + 0.042), 0.46, 0.028]], r0 = 0.0472;
  b.ball('powder', r0 * 1.045, { at: pts[0], rot: [8, 0, -s * 34], cap: 96, color: '#f4f8f6', seg: 26 });
  for (let i = 0; i < 620; i++) { const t = hash(i, 1) ** 1.5 * 2.7, k = Math.min(2, Math.floor(t)), f = t - k, c = [0, 1, 2].map((j) => pts[k][j] * (1 - f) + pts[k + 1][j] * f); const u = (hash(i, 2) - 0.32) * 2.6, v = (hash(i, 3) - 0.38) * 2.6; const n = [s * Math.cos(u) * Math.cos(v * 0.6), Math.max(-0.1, Math.sin(u) * 0.9 + 0.4), Math.sin(v)], L = Math.hypot(...n), q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...n).normalize()), 'YXZ'); b.ball('powder', 0.0035 + hash(i, 4) ** 3 * 0.01, { at: c.map((w, j) => w + (n[j] / L) * r0 * 1.02), rot: [q.x / RAD, q.y / RAD, q.z / RAD], scale: [1.25, 0.35, 1.25], color: '#f4f8f6', seg: 7, rows: 4 }); }
  const g = b.build(); g.scale.setScalar(taille); g.position.set(x, 0, z); g.rotation.y = a * RAD; scene.add(g);
};

// ---------- L'Alcyon, de jour, en été ----------
function grandJour() {
  const scene = new THREE.Scene(); const HZ = '#c3d3da'; const m = modele({ toits: true, fond: HZ, eau: { c0: '#37606a', c1: '#6f9aa0', fond: HZ, w: 620, d: 620, nx: 150, nz: 150, h: 0.75, ecume: '#ffffff', env: 0.3, rug: 0.34 } }); m.root.traverse((x) => { if (x.isPoints || x.isLineSegments) x.visible = false; }); scene.add(m.root); m.update(4.2);
  scene.background = N.canvasTex(1536, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h * 0.72); g.addColorStop(0, '#6f9fc6'); g.addColorStop(0.72, '#b4cddb'); g.addColorStop(1, HZ); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = hash(i, 5) * w, y = h * (0.08 + hash(i, 6) * 0.5), r = 50 + hash(i, 7) * 170, q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,255,255,${0.12 + hash(i, 8) * 0.34})`); q.addColorStop(1, 'rgba(255,255,255,0)'); c.save(); c.translate(0, y * 0.68); c.scale(1, 0.32); c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); } });
  scene.add(new THREE.HemisphereLight('#dcebf6', '#5d7478', 1.7)); const sun = new THREE.DirectionalLight('#fff1d6', 3.1); sun.position.set(-1.9, 2.6, -1.3); sun.target.position.set(0, 0.6, 0); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -1.2, right: 1.2, top: 1.3, bottom: -1.1, near: 0.4, far: 6 }); sun.shadow.radius = 2.5; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.003; scene.add(sun, sun.target);
  return { scene, env: 'neutral', envI: 0.5, exposure: 1.0, bg: HZ, view: { target: [0, 0.7, 0], yaw: 0, pitch: 10, dist: 2, fov: 40 } };
}
const vue = (a, b, fov, near) => cam(a.map((v) => v * K), b.map((v) => v * K), fov, near || 0.5); // en mètres réels, autour de la maquette

const portraitDe = (id, tone, yaw) => ({ w: 400, h: 440, q: 0.82, max: 400, go: async () => { const w = open('p-' + id, () => N.call([N.gens[id]], { tone, turn: yaw })); stage.view({ ...w.view, target: [0, 0.8, 0], fit: [0.54, 0.6], pitch: 3 }); }, post: (x, W, H) => vignette(x, W, H, 0.35) });
const GROUPE = { s1: [-0.42, -1.42, 14], s3: [0.14, -1.72, 6], s5: [1.36, -1.74, -6], s7: [1.88, -1.5, -10], s2: [2.46, -1.16, -14] };

return {
  'photo-groupe': { w: 1200, h: 800, q: 0.84, max: 1200, go: async () => { open('groupe', () => { const w = N.sets.refectoire({ compteur: '1999', plaque: ACCIDENT, gateau: true, gens: GROUPE }); sel(w.scene, GROUPE.s2, 1); w.exposure = 1.04; return w; }); cam([0.92, 2.02, 2.24], [0.98, 1.1, -1.0], 52, 1.2); }, post: (x, W, H) => { vignette(x, W, H, 0.3); bruit(x, W, H, 8); } },
  'alcyon-jour': { w: 1200, h: 800, q: 0.82, max: 1100, go: async () => { open('jour', grandJour); vue([-74, 7, -92], [3, 38, 0], 40); }, post: (x, W, H) => { vignette(x, W, H, 0.16); bruit(x, W, H, 7); } },
  'casque-lisse': { go: async () => { const p = [1.16, YP + 1.6, 0.16], t = [2.16, YP + 0.92, 0.0]; open('lisse', () => eclair(N.sets.coursive({}), p, t, 5)); cam(p, t, 48, 1.2); }, post: (x, W, H) => { flash(x, W, H, 0.4); vignette(x, W, H, 0.5); bruit(x, W, H, 9); } },
  'casque-sangle': { go: objet('casque', { v: [30, 36], t: [0.002, 0.0105, 0.232], d: 0.098, fov: 32 }), post: (x, W, H, c) => { loupe(x, W, H, c, 0.5, 0.5, 0.3, 5); vignette(x, W, H, 0.4); bruit(x, W, H, 7); } },
  'photo-grive': { w: 1200, h: 800, q: 0.84, max: 1200, go: async () => { const w = open('grive', () => N.sets.plateforme({ vue: 'grue', nord: false, grive: true })); w.update(2.6); stage.view({ target: PHOTO.target, yaw: PHOTO.yaw, pitch: PHOTO.pitch, dist: PHOTO.dist, fov: PHOTO.fov, pitchR: [-89, 89] }); }, post: (x, W, H) => { vignette(x, W, H, 0.3); bruit(x, W, H, 9); } },
  harnais: { go: objet('harnais', { v: [20, 52], z: 0.96, table: true, props: { ecrits: [{ p: [0, 0.05, -0.146], n: [0, 1, 0.02], size: [0.17, 0.046], text: 'VISITEUR N° 3', fs: 0.6, bg: '#f4efe2', color: '#7d2408' }, { p: [0.1255, 0.043, 0.1565], n: [0, 1, 0.02], size: [0.0255, 0.0165], text: ['SCELLÉ', '3 NOV.'], fs: 0.46, color: '#1d2326', haut: 0.004 }] } }), post: (x, W, H) => { flash(x, W, H, 0.3); vignette(x, W, H, 0.35); } },
  'rambarde-rayure': { go: async () => { const p = [X17 + 0.5, YC + 1.52, -1.33], t = [X17 - 0.02, YC + 1.09, -1.56]; open('rayure', () => N.sets.coursive({})); cam(p, t, 46, 0.6); }, post: (x, W, H) => { flash(x, W, H, 0.4); vignette(x, W, H, 0.45); bruit(x, W, H, 8); } },
  'compteur-face': { go: async () => { open('face', () => N.sets.refectoire({ compteur: '2000', plaque: ACCIDENT, gateau: true })); cam([0.5, 1.66, -1.12], [0.76, 1.7, -2.4], 46, 1); }, post: (x, W, H) => { flash(x, W, H, 0.3); vignette(x, W, H, 0.4); bruit(x, W, H, 7); } },
  'compteur-dos': { go: objet('compteur', { v: [183, 58], opens: { g: 'dos', rot: [-93, 0, 0] }, t: [0.02, 0.05, -0.15], d: 1.12, table: true, props: { nombre: '2000', ecrits: [PLAQUE, ...CRAIE] } }), post: (x, W, H) => { flash(x, W, H, 0.3); vignette(x, W, H, 0.35); } },
  'tv-1': { w: 960, h: 540, go: async () => { const w = open('large', () => { const v = N.sets.plateforme({ vue: 'grue' }); v.exposure = 1.5; return v; }); w.update(7.4); vue([-66, 5, -88], [4, 37, 0], 44); }, post: (x, W, H) => { vignette(x, W, H, 0.4); bruit(x, W, H, 14); } },
  'tv-2': { w: 960, h: 540, go: async () => { const p = [X17 + 1.7, YC + 1.5, -3.3], t = [X17 - 0.1, YC - 0.35, -1.75]; const w = open('claire', () => eclair(N.sets.coursive({}), p, t, 16, { c: '#fff0d8' })); w.update(3.1); cam(p, t, 50, 1.4); }, post: (x, W, H) => { vignette(x, W, H, 0.4); bruit(x, W, H, 12); } },
  'portrait-hermance': portraitDe('s1', 'cold', -0.2), 'portrait-blaise': portraitDe('s2', 'night', 0.2), 'portrait-oumou': portraitDe('s3', 'lab', -0.2), 'portrait-mirko': portraitDe('s4', 'cold', 0.2),
  'portrait-dagny': portraitDe('s5', 'warm', -0.2), 'portrait-katell': portraitDe('s6', 'office', 0.2), 'portrait-celian': portraitDe('s7', 'lab', -0.2)
};

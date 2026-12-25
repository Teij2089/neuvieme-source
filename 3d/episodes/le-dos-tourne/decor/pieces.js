// Pièces communes aux décors du Comptoir, à l'échelle un : une unité = un mètre.
// Marbre, laiton, glaces qui reflètent vraiment, porte forte, casiers, tube, et les postures des figurines.
// Aucun texte d'enquête ici : ce fichier est public.
import * as THREE from 'three';
import { LARGE, HAUT, CARREAU, GLACE, PERLE, PORTE, BLOC, BATTANT } from './banque.js';
const N = window.NS3D; const V = THREE.Vector3;

export const D2R = Math.PI / 180; export const clamp = (x, a, b) => Math.min(b, Math.max(a, x)); export const lerp = (a, b, t) => a + (b - a) * t;
export const hash = (x, y = 0) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const T = { ivoire: '#efe6d4', creme: '#d8cbb0', gris: '#a9a49b', granit: '#77787c', noir: '#26262b', laiton: '#c79f49', vif: '#e6c471', acier: '#98a2a7', sombre: '#3a4247', bois: '#6d4527', acajou: '#7c3f24', vert: '#1f6b57', cuir: '#8c2f2a', email: '#f4f1e6', bleu: '#1f3f86', lampe: '#ffdca0', craie: '#f4f2ea' };

// ---------- Marbre : des veines qui se répètent sans couture ----------
function veines(fond, veine, nuage, n, seed) {
  const S = 512; return N.canvasTex(S, S, (c) => {
    c.fillStyle = fond; c.fillRect(0, 0, S, S);
    for (let i = 0; i < 34; i++) { const x = hash(i, seed) * S, y = hash(i, seed + 1) * S, r = 50 + hash(i, seed + 2) * 120; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); g.addColorStop(0, nuage); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
    c.lineCap = 'round'; c.strokeStyle = veine;
    for (let i = 0; i < n; i++) {
      let x = hash(i, seed + 5) * S, y = hash(i, seed + 6) * S, a = 0.6 + hash(i, seed + 7) * 0.7; const pts = [[x, y]]; const L = 9 + Math.floor(hash(i, seed + 8) * 12);
      for (let k = 0; k < L; k++) { a += (hash(i * 31 + k, seed + 9) - 0.5) * 1.1; x += Math.cos(a) * 30; y += Math.sin(a) * 30; pts.push([x, y]); }
      const w = 0.6 + hash(i, seed + 10) * 2.2; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { c.beginPath(); c.globalAlpha = 0.16 + hash(i, seed + 11) * 0.4; c.lineWidth = w; pts.forEach(([p, q], k) => (k ? c.lineTo(p + dx, q + dy) : c.moveTo(p + dx, q + dy))); c.stroke(); c.globalAlpha *= 0.4; c.lineWidth = w * 4.5; c.stroke(); }
    } c.globalAlpha = 1;
  }, { repeat: true });
}
// Un tour à bois qui ne se trompe pas de sens : le profil peut être donné de haut en bas ou de bas en haut.
export class Tour extends N.Builder { lathe(m, pts, o) { const q = [[0, pts[0][1]], ...pts, [0, pts[pts.length - 1][1]]]; let a = 0; for (let i = 1; i < q.length; i++) a += q[i - 1][0] * q[i][1] - q[i][0] * q[i - 1][1]; return super.lathe(m, a < 0 ? [...pts].reverse() : pts, o); } }
let MATS = null; // matières propres à la banque : partagées par tous les décors, jamais libérées
export function mats() {
  if (MATS) return MATS; const tuile = (t, m) => { t.repeat.set(1 / m, 1 / m); return t; }; const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const perle = N.canvasTex(32, 32, (c, w, h) => { c.fillStyle = '#5c431a'; c.fillRect(0, 0, w, h); const g = c.createRadialGradient(w * 0.42, h * 0.36, 1, w / 2, h / 2, w * 0.5); g.addColorStop(0, '#fffbe6'); g.addColorStop(0.35, '#f0d088'); g.addColorStop(0.8, '#9a7630'); g.addColorStop(1, '#4a3512'); c.fillStyle = g; c.beginPath(); c.arc(w / 2, h / 2, w * 0.48, 0, 7); c.fill(); }, { repeat: true });
  const verre = N.canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#dfe9e4'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.moveTo(0, i * 32); c.lineTo(w, i * 32); c.stroke(); } }, { repeat: true });
  return (MATS = {
    marbre: std({ map: tuile(veines('#f1ebdf', '#8d8576', 'rgba(196,184,160,.16)', 13, 3), 1.7), roughness: 0.3, metalness: 0, envMapIntensity: 0.9 }),
    noir: std({ map: tuile(veines('#d9d7d8', '#fbfaf6', 'rgba(60,58,66,.2)', 9, 40), 0.9), roughness: 0.2, metalness: 0, envMapIntensity: 1.1 }),
    granit: std({ map: tuile(N.canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#c9c9cb'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const k = hash(i, 71); c.fillStyle = k > 0.66 ? 'rgba(40,42,48,.5)' : k > 0.33 ? 'rgba(255,255,255,.55)' : 'rgba(150,140,136,.6)'; const r = 0.6 + hash(i, 72) * 1.9; c.fillRect(hash(i, 73) * w, hash(i, 74) * h, r, r); } }, { repeat: true }), 0.6), roughness: 0.42, envMapIntensity: 0.8 }),
    perles: std({ map: perle, roughness: 0.28, metalness: 0.75, envMapIntensity: 1.3 }),
    acier: (() => { const m = N.mat('steel').clone(); m.metalness = 0.42; m.roughness = 0.46; return m; })(),
    dalle: std({ map: tuile(verre, 1), roughness: 0.24, emissive: '#cfe2d6', emissiveIntensity: 0.22 })
  });
}
export const batir = (b, o = {}) => b.build({ ...o, mats: mats() });

// Baguette de laiton perlée, verticale : une image de perle tous les onze millimètres. Origine en bas.
export function baguette(b, h, o = {}) { const w = o.w || 0.026, g = N.softBox(w, h, o.e || 0.05, 0.004); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + p.getZ(i)) / (PERLE * 2), p.getY(i) / (PERLE * 2)); b.geo('perles', g, { at: [0, h / 2, 0], color: o.color || '#ffffff' }); }

// ---------- Glace : dessinée depuis l'autre côté du miroir, à chaque mouvement de la caméra ----------
// Un seul rebond : dans une glace, les autres glaces sont d'argent terni. Tout est gardé en lumière brute ; la teinte se règle à l'affichage.
const ARGENT = () => new THREE.MeshStandardMaterial({ color: '#cfc9b8', roughness: 0.42, metalness: 0.55, envMapIntensity: 1.1 });
function toile() {
  const rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 0 }); rt.texture.generateMipmaps = false; const tm = new THREE.Matrix4();
  const m = new THREE.ShaderMaterial({ uniforms: { t: { value: rt.texture }, tm: { value: tm }, vide: { value: 1 } },
    vertexShader: 'uniform mat4 tm; varying vec4 q; varying vec2 v; void main(){ v = uv; q = tm * vec4(position,1.); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform sampler2D t; uniform float vide; varying vec4 q; varying vec2 v; void main(){ vec3 c = texture2DProj(t,q).rgb; vec2 d = min(v,1.-v); float b = smoothstep(0.,.02,min(d.x,d.y)); c = c*vec3(.9,.95,.93)*mix(.72,1.,b) + vec3(.004,.007,.006); gl_FragColor = vec4(mix(c, vec3(.2,.23,.23), vide), 1.); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }' });
  return { rt, tm, m };
}
export function reflet(w, h) { const q = toile(); const g = new THREE.Mesh(new THREE.PlaneGeometry(w, h), q.m); g.userData.own = true; g.userData.glace = { ...q, w, h, argent: ARGENT() }; g.castShadow = false; return g; }
const _r = { p: new V(), c: new V(), n: new V(), v: new V(), l: new V(), t: new V(), R: new THREE.Matrix4(), pl: new THREE.Plane(), k: new THREE.Vector4(), q: new THREE.Vector4(), a: new V(), fr: new THREE.Frustum(), pm: new THREE.Matrix4() }; const CAMS = [new THREE.PerspectiveCamera(), new THREE.PerspectiveCamera()];
const vues = (cam, glaces, sauf) => { const u = _r, l = []; u.fr.setFromProjectionMatrix(u.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); u.c.setFromMatrixPosition(cam.matrixWorld); for (const g of glaces) { if (g === sauf || !g.visible || !g.parent) continue; u.p.setFromMatrixPosition(g.matrixWorld); u.R.extractRotation(g.matrixWorld); u.n.set(0, 0, 1).applyMatrix4(u.R); if (u.v.subVectors(u.p, u.c).dot(u.n) <= -0.02 && u.fr.intersectsObject(g)) l.push(g); } return l; };
// L'œil, de l'autre côté de la glace : place la caméra « c » et prépare la matrice qui colle l'image sur la glace.
function derriere(g, cam, c, tm) {
  const u = _r; u.p.setFromMatrixPosition(g.matrixWorld); u.c.setFromMatrixPosition(cam.matrixWorld); u.R.extractRotation(g.matrixWorld); u.n.set(0, 0, 1).applyMatrix4(u.R); u.v.subVectors(u.p, u.c); u.v.reflect(u.n).negate().add(u.p); u.R.extractRotation(cam.matrixWorld); u.l.set(0, 0, -1).applyMatrix4(u.R).add(u.c); u.t.subVectors(u.p, u.l).reflect(u.n).negate().add(u.p);
  c.position.copy(u.v); c.up.set(0, 1, 0).applyMatrix4(u.R).reflect(u.n); c.lookAt(u.t); c.near = cam.near; c.far = cam.far; c.updateMatrixWorld(); c.projectionMatrix.copy(cam.userData.nue || cam.projectionMatrix); (c.userData.nue = c.userData.nue || new THREE.Matrix4()).copy(c.projectionMatrix);
  tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse).multiply(g.matrixWorld);
  // Le plan de coupe suit la glace : ce qui est derrière elle ne se reflète pas.
  u.pl.setFromNormalAndCoplanarPoint(u.n, u.p).applyMatrix4(c.matrixWorldInverse); u.k.set(u.pl.normal.x, u.pl.normal.y, u.pl.normal.z, u.pl.constant); const e = c.projectionMatrix.elements; u.q.set((Math.sign(u.k.x) + e[8]) / e[0], (Math.sign(u.k.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); u.k.multiplyScalar(2 / u.k.dot(u.q)); e[2] = u.k.x; e[6] = u.k.y; e[10] = u.k.z + 1 - 0.003; e[14] = u.k.w;
}
// Où la glace tombe dans l'image : on ne remplit que cette part-là. Dans le miroir la gauche est à droite : on garde la même largeur des deux côtés.
function cadre(g, cam, rt, W, H) {
  const u = _r, q = g.userData.glace, pm = cam.userData.nue || cam.projectionMatrix; let x0 = 1, x1 = 0, y0 = 1, y1 = 0; for (const sx of [-1, 1]) for (const sy of [-1, 1]) { u.a.set((sx * q.w) / 2, (sy * q.h) / 2, 0).applyMatrix4(g.matrixWorld); u.k.set(u.a.x, u.a.y, u.a.z, 1).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(pm); if (u.k.w <= 0.01) { rt.scissor.set(0, 0, W, H); return; } const X = u.k.x / u.k.w / 2 + 0.5, Y = u.k.y / u.k.w / 2 + 0.5; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
  const X0 = clamp(Math.min(x0, 1 - x1) - 0.01, 0, 1), X1 = clamp(Math.max(x1, 1 - x0) + 0.01, 0, 1), Y0 = clamp(y0 - 0.01, 0, 1), Y1 = clamp(y1 + 0.01, 0, 1); rt.scissor.set(Math.floor(X0 * W), Math.floor(Y0 * H), Math.max(1, Math.ceil((X1 - X0) * W)), Math.max(1, Math.ceil((Y1 - Y0) * H)));
}
// Met à jour les glaces que l'on voit. avant() : rend visibles les murs qui s'effacent pour l'œil ; apres() : les remet comme ils étaient.
// deux : une glace vue dans une glace reflète aussi (à hauteur d'homme, dans le couloir) ; au-delà, c'est de l'argent terni.
export function refleter(scene, glaces, cam, S, avant, apres, deux) {
  const R = S && S.renderer; if (!R) return; cam.updateMatrixWorld(); for (const g of glaces) g.updateWorldMatrix(true, false); const l = vues(cam, glaces, null); if (!l.length) return; avant && avant(); const mat = glaces.map((g) => g.material); const terne = () => glaces.forEach((g) => { g.material = g.userData.glace.argent; });
  const a = S.area ? S.area() : { w: 400, h: 400 }; const k = Math.min(1, 1100 / Math.max(a.w, a.h)) * Math.min(1.6, S.ratio || 1); const W = Math.max(16, Math.round(a.w * k)), H = Math.max(16, Math.round(a.h * k)); const old = R.getRenderTarget();
  const passe = (g, c, d) => { if (d.rt.width !== W || d.rt.height !== H) d.rt.setSize(W, H); d.rt.scissorTest = true; R.setRenderTarget(d.rt); R.clear(); R.render(scene, c); d.m.uniforms.vide.value = 0; };
  for (const g of l) {
    const q = g.userData.glace, c = CAMS[0]; terne(); derriere(g, cam, c, q.tm); cadre(g, cam, q.rt, W, H); const p1 = c.projectionMatrix.clone();
    if (deux) { c.projectionMatrix.copy(c.userData.nue); const l2 = vues(c, glaces, g).slice(0, 2); for (const h of l2) { const d = h.userData.glace.second || (h.userData.glace.second = toile()); terne(); derriere(h, c, CAMS[1], d.tm); d.rt.scissor.set(0, 0, W, H); d.rt.scissorTest = true; passe(h, CAMS[1], d); } terne(); for (const h of l2) h.material = h.userData.glace.second.m; c.projectionMatrix.copy(p1); }
    passe(g, c, q);
  }
  R.setRenderTarget(old); glaces.forEach((g, i) => { g.material = mat[i]; }); apres && apres();
}
export const lacher = (glaces) => glaces.forEach((g) => { const q = g.userData.glace; q.rt.dispose(); q.argent.dispose(); if (q.second) { q.second.rt.dispose(); q.second.m.dispose(); } });

// Une grande glace montée sur ses gonds. Origine : le gond, au sol ; le battant part vers +x ; côté qui reflète : +z (face = 1) ou −z.
export function battant(o = {}) {
  const L = o.l || GLACE, h = o.h || HAUT, f = o.face || 1, G = new THREE.Group(); const b = new Tour();
  b.box('varnish', [L - 0.02, h - 0.03, 0.022], { at: [L / 2, h / 2, -f * 0.014], color: '#93653c', bevel: 0.002 });
  for (const y of [0.03, h - 0.03]) b.box('brass', [L, 0.05, BATTANT], { at: [L / 2, y, 0], color: T.laiton, bevel: 0.006 });
  for (const y of [0.55, 1.3, 2.05]) b.box('varnish', [L - 0.1, 0.09, 0.018], { at: [L / 2, y, -f * 0.032], color: '#7d5230', bevel: 0.004 });
  b.at([0.016, 0, 0], 0, () => baguette(b, h, { w: 0.032, e: BATTANT + 0.006 })); b.at([L - 0.016, 0, 0], 0, () => baguette(b, h, { w: 0.032, e: BATTANT + 0.006 }));
  for (const y of [0.2, h - 0.2]) b.cyl('brass', 0.022, 0.022, 0.17, { at: [0, y, 0], color: T.vif, seg: 14 });
  // L'anneau du crochet : on peut le défaire des deux côtés
  for (const s of [-1, 1]) { b.cyl('brass', 0.026, 0.026, 0.012, { at: [L - 0.085, 1.16, s * 0.03], rot: [90, 0, 0], color: T.vif, seg: 18 }); b.ring('brass', 0.026, 0.0055, { at: [L - 0.085, 1.13, s * 0.043], color: T.laiton, seg: 18, rows: 7 }); }
  G.add(batir(b)); const r = reflet(L - 0.07, h - 0.1); r.position.set(L / 2, h / 2, f * 0.006); if (f < 0) r.rotation.y = Math.PI; G.add(r); G.userData.reflet = r; return G;
}

// ---------- Plaques, lampes, chaînes ----------
// Un mot sur de l'émail, écrit des deux côtés, pendu à une barre de laiton en travers du couloir.
export function email(mot, o = {}) {
  const w = o.w || 0.78, h = o.h || 0.25, G = new THREE.Group(), b = new Tour(); b.box('enamel', [w, h, 0.016], { color: T.email, bevel: 0.006 });
  for (const s of [-1, 1]) { b.box('brass', [0.008, o.pend || 0.12, 0.008], { at: [s * w * 0.4, h / 2 + (o.pend || 0.12) / 2, 0], color: T.laiton, bevel: 0 }); }
  if (o.barre) b.cyl('brass', 0.014, 0.014, o.barre, { at: [0, h / 2 + (o.pend || 0.12), 0], rot: [0, 0, 90], color: T.laiton, seg: 10 }); G.add(b.build());
  const t = N.canvasTex(512, Math.round((512 * h) / w), (c, W, H) => { c.fillStyle = '#f7f4ea'; c.fillRect(0, 0, W, H); c.strokeStyle = T.bleu; c.lineWidth = 9; c.strokeRect(13, 13, W - 26, H - 26); c.fillStyle = T.bleu; c.font = `600 ${Math.round(H * 0.66)}px Oswald, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(mot, W / 2, H * 0.54, W * 0.84); for (const [x, y] of [[26, 26], [W - 26, 26], [26, H - 26], [W - 26, H - 26]]) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fillStyle = '#b7a77a'; c.fill(); } });
  for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.014, h - 0.014), N.picMat(t, { roughness: 0.3, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: o.lueur ?? 0.1 })); m.position.z = s * 0.0088; if (s < 0) m.rotation.y = Math.PI; m.userData.own = true; G.add(m); } return G;
}
// Applique : une coupe de verre dépoli sur un bras de laiton. Dos au mur, face à +z.
export function applique(b, lum, at, rot = 0, o = {}) {
  b.at(at, rot, () => { b.box('brass', [0.1, 0.2, 0.018], { at: [0, 0, 0.009], color: T.laiton, bevel: 0.006 }); b.tube('brass', [[0, -0.03, 0.01], [0, -0.07, 0.07], [0, -0.03, 0.12]], 0.0095, { color: T.vif, steps: 12, seg: 7 }); b.lathe('brass', [[0.012, -0.04], [0.045, -0.02], [0.05, -0.004]], { at: [0, 0, 0.12], color: T.laiton, seg: 18 }); });
  lum.at(at, rot, () => lum.lathe('glow', [[0.012, -0.012], [0.052, 0.004], [0.074, 0.05], [0.07, 0.092], [0.042, 0.122], [0.001, 0.13]], { at: [0, 0, 0.12], color: o.color || '#ffe6b8', seg: 18 }));
}
let HALO = null; export const haloTex = () => HALO || (HALO = N.canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.16, 'rgba(255,255,255,.36)'); g.addColorStop(0.45, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }));
export function halos(list) { const G = new THREE.Group(); for (const [p, s, c, a] of list) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: c, transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.set(...p); m.scale.set(s, s, 1); m.userData.ghost = true; m.renderOrder = 6; G.add(m); } G.userData.ghost = true; return G; }
export function barre(b, a, c, r, color, o = {}) { const p = new V(...a), d = new V(...c).sub(p), L = d.length(); const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.clone().normalize()), 'YXZ'); b.cyl(o.mat || 'brass', o.r2 ?? r, r, L, { at: p.addScaledVector(d, 0.5).toArray(), rot: [e.x / D2R, e.y / D2R, e.z / D2R], color, seg: o.seg || 10 }); }
export function chaine(b, x, y0, y1, z, o = {}) { const n = Math.max(2, Math.round(Math.abs(y1 - y0) / 0.045)); for (let i = 0; i < n; i++) b.ring('iron', 0.017, 0.0042, { at: [x, lerp(y0, y1, (i + 0.5) / n), z], rot: [0, i % 2 ? 90 : 0, 0], scale: [0.72, 1.35, 1], color: o.color || '#6d7378', seg: 8, rows: 4 }); }
export const ecrit = (par, list) => { const G = new THREE.Group(); for (const d of list || []) { const m = N.decal(d); if (d.k) m.matrix.multiply(new THREE.Matrix4().makeRotationZ(d.k * D2R)); G.add(m); } par.add(G); return G; };
// Une image posée à plat sur une surface (toile dessinée ici, sans rien à lire)
export function image(tex, w, h, p, rot = [0, 0, 0], o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), N.picMat(tex, { transparent: !!o.alpha, depthWrite: !o.alpha, polygonOffset: true, polygonOffsetFactor: o.f ?? -2, ...(o.mat || {}) })); m.position.set(...p); m.rotation.set(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R, 'YXZ'); m.userData.own = true; m.userData.ghost = !o.solide; m.receiveShadow = true; m.renderOrder = o.ordre || 2; return m; }

// ---------- Murs et sol du couloir ----------
// Un pan de mur, face à +z, centré sur x ; plinthe noire, filet de laiton, joints entre les plaques.
export function pan(b, len, o = {}) {
  const h = o.h || HAUT, e = o.e || 0.2, m = o.mat || 'marbre', c = o.color || T.ivoire, n = Math.max(1, Math.round(len / 1.05)); const l = len / n;
  for (let i = 0; i < n; i++) { const x = -len / 2 + l * (i + 0.5); if (o.trou && Math.abs(x - o.trou[0]) < o.trou[1]) continue; b.box(m, [l - 0.005, h, e], { at: [x, h / 2, -e / 2], color: c, bevel: 0.003, vary: 0.05, seg: [1, 3, 1] }); }
  if (o.nu) return; b.box('noir', [len, 0.15, 0.022], { at: [0, 0.075, 0.008], color: '#43434b', bevel: 0.004 }); if (h > 1.2) { b.box('brass', [len, 0.018, 0.012], { at: [0, 1.02, 0.004], color: T.laiton, bevel: 0.003 }); b.box('brass', [len, 0.018, 0.012], { at: [0, h - 0.16, 0.004], color: T.laiton, bevel: 0.003 }); }
}
// La ligne de carreaux, noir, blanc, noir, blanc, le long de x ; i0 : rang du premier
export function carreaux(b, x0, n, z, i0, o = {}) { for (let i = 0; i < n; i++) b.box((i0 + i) % 2 ? 'noir' : 'marbre', [CARREAU - 0.008, 0.02, CARREAU - 0.008], { at: [x0 + CARREAU * i, -0.0075, z], rot: o.rot, color: (i0 + i) % 2 ? '#3a3a42' : '#fbf7ee', bevel: 0.002, vary: 0.07 }); }

// ---------- La porte forte ----------
// Vue du couloir : origine au milieu du disque, face à +z. Le battant est un groupe à part, sur sa charnière, à gauche.
export function porteForte(o = {}) {
  const r = PORTE.r, G = new THREE.Group(), fixe = new Tour(), b = new Tour(), k = o.ouverte || 0;
  fixe.lathe('acier', [[r + 0.02, -0.05], [r + 0.02, 0.05], [r + 0.05, 0.075], [r + 0.13, 0.075], [r + 0.16, 0.045], [r + 0.16, -0.05]], { rot: [90, 0, 0], color: '#aab4b9', seg: 64 });
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; fixe.ball('steel', 0.016, { at: [Math.cos(a) * (r + 0.09), Math.sin(a) * (r + 0.09), 0.076], scale: [1, 1, 0.55], color: '#d5dde0', seg: 10, rows: 6 }); }
  for (const y of [-0.52, 0.52]) { fixe.cyl('steel', 0.075, 0.075, 0.34, { at: [-r - 0.1, y, 0.11], color: '#7d888e', seg: 20 }); for (const s of [-1, 1]) fixe.cyl('steel', 0.082, 0.082, 0.02, { at: [-r - 0.1, y + s * 0.16, 0.11], color: '#c4cdd1', seg: 20 }); }
  // Le battant : des cercles en escalier, un volant, deux cadrans, une plaque de laiton
  const ox = r + 0.1; b.at([ox, 0, -0.05], 0, () => {
    b.lathe('acier', [[0.001, -0.3], [r - 0.16, -0.3], [r - 0.16, -0.2], [r - 0.08, -0.2], [r - 0.08, -0.1], [r, -0.1], [r, 0.03], [r - 0.03, 0.06], [r - 0.12, 0.06], [r - 0.14, 0.045], [0.001, 0.045]], { rot: [90, 0, 0], color: '#dfe6e9', seg: 64 });
    b.lathe('brass', [[r - 0.17, 0.045], [r - 0.165, 0.055], [r - 0.15, 0.055], [r - 0.145, 0.045]], { rot: [90, 0, 0], color: T.laiton, seg: 72 });
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2 + 0.17; b.cyl('steel', 0.026, 0.026, 0.024, { at: [Math.cos(a) * (r - 0.075), Math.sin(a) * (r - 0.075), 0.066], rot: [90, 0, 0], color: '#c9d2d6', seg: 12 }); }
    b.at([0.1, 0, 0.05], 0, () => { b.lathe('steel', [[0.001, 0.15], [0.05, 0.145], [0.075, 0.1], [0.075, 0]], { rot: [90, 0, 0], color: '#c9d2d6', seg: 28 }); b.ring('steel', 0.27, 0.019, { at: [0, 0, 0.115], color: '#e2e9ec', seg: 48, rows: 10 }); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + 0.31; barre(b, [Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0.1], [Math.cos(a) * 0.26, Math.sin(a) * 0.26, 0.115], 0.015, '#d5dde0', { mat: 'steel' }); b.ball('gloss', 0.031, { at: [Math.cos(a) * 0.335, Math.sin(a) * 0.335, 0.115], color: '#22252a', seg: 14 }); barre(b, [Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0.115], [Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.115], 0.012, '#d5dde0', { mat: 'steel' }); } });
    for (const [x, y] of [[-0.5, 0.24], [-0.5, -0.24]]) b.at([x, y, 0.045], 0, () => { b.lathe('steel', [[0.001, 0.05], [0.055, 0.05], [0.066, 0.03], [0.105, 0.02], [0.112, 0]], { rot: [90, 0, 0], color: '#d5dde0', seg: 32 }); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; b.box('matte', [0.0035, i % 4 ? 0.012 : 0.022, 0.002], { at: [Math.sin(a) * 0.086, Math.cos(a) * 0.086, 0.0255], rot: [0, 0, -a / D2R], color: '#2a2e33', bevel: 0 }); } });
    b.box('brass', [0.34, 0.11, 0.01], { at: [0.1, 0.56, 0.05], color: T.vif, bevel: 0.004 });
    // Les verrous, sur le chant ; ils ne dépassent que si la porte est ouverte
    if (k) for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; b.cyl('steel', 0.034, 0.034, 0.1, { at: [Math.cos(a) * (r - 0.13), Math.sin(a) * (r - 0.13), -0.15], rot: [0, 0, a / D2R - 90], color: '#e2e9ec', seg: 14 }); }
  });
  const bat = new THREE.Group(); bat.add(batir(b)); if (o.devise) ecrit(bat, [{ p: [ox + 0.1, 0.56, 0.0052], n: [0, 0, 1], size: [0.32, 0.09], text: o.devise, color: '#3b2a12', font: 'Oswald, sans-serif', weight: 600 }]); bat.position.set(-ox, 0, 0.05); bat.rotation.y = -k * 118 * D2R; G.add(batir(fixe), bat); G.userData.battant = bat; return G;
}

// ---------- Des figurines qui savent s'asseoir, courir et s'agenouiller ----------
// La tête vient de la figurine du bureau ; le corps est plié ici. o : { tenue: { coat, … }, prop }
const membre = (b, c, r, pts, m = 'paint') => b.tube(m, pts, r, { color: c, steps: pts.length * 5, seg: 10, tension: 0.35 });
const TAILLE = { s1: 1.66, s2: 1.72, s3: 1.68, s4: 1.76, s5: 1.52, s6: 1.62, s7: 1.74, edmee: 1.6, lafourcade: 1.7, gaston: 1.72 };
export const GRIS = { coat: '#8f969c', coat2: '#5f666c', short: false, scarf: null, apron: null }; // la blouse du guichet 3
export const PULL = { coat: '#d8c9a4', coat2: '#a8946a', short: true }; // sans la blouse
const PEAU = { clair: '#e9bf9f', rose: '#e8b497', mat: '#c98f66', brun: '#8d5a3a', pale: '#efcdb4' };
export function gens(id, pose = 'debout', o = {}) {
  const f = { ...N.gens[id], prop: o.prop === undefined ? null : o.prop, ...(o.tenue || {}) }, G = new THREE.Group(), taille = TAILLE[id] || 1.68; const debout = N.figure(f, { base: false, live: true }); const tete = debout.userData.head;
  if (pose === 'debout' || pose === 'couchee') { G.add(debout); G.userData = { ...debout.userData, tete }; }
  else {
    const b = new Tour({ uv: 0.12 }), c = f.coat, W = f.build || 1, l = f.skirt ? c : f.legs || '#3a3530', bo = f.boots || '#2b2119', peau = PEAU[f.skin] || PEAU.clair;
    const sac = (at, rot, bas = -0.2) => b.lathe('paint', [[0.02, bas], [0.12, bas], [0.137, bas + 0.04], [0.13, -0.05], [0.142, 0.06], [0.15, 0.13], [0.128, 0.195], [0.075, 0.235], [0.02, 0.245]], { at, rot, seg: 24, scale: [W * 1.06, 1, W * 0.8], color: c }); const botte = (at, rot) => b.ball('satin', 0.062, { at, rot, scale: [0.95, 0.72, 1.5], color: bo, seg: 12 }); const main = (at) => b.ball('satin', 0.037, { at, color: peau, seg: 12 });
    if (pose === 'genou') { // à genoux, le buste droit, les deux mains devant
      sac([0, 0.42, 0], [8, 0, 0]); for (const s of [-1, 1]) { membre(b, l, 0.054 * W, [[s * 0.07, 0.24, 0], [s * 0.08, 0.13, 0.07], [s * 0.085, 0.055, 0.13]]); membre(b, l, 0.048 * W, [[s * 0.085, 0.052, 0.13], [s * 0.08, 0.05, 0.0], [s * 0.075, 0.05, -0.1]]); botte([s * 0.075, 0.05, -0.16], [70, 0, 0]); }
      const d = o.tend || 0.26, y = o.bas || 0.46; for (const s of [-1, 1]) { membre(b, c, 0.042, [[s * 0.15 * W, 0.58, 0.02], [s * 0.2 * W, 0.5 + (y - 0.46) * 0.5, 0.12], [s * 0.1, y, d]]); main([s * 0.085, y, d + 0.035]); } tete.position.set(0, 0.79, 0.04); tete.rotation.set(0.16, 0, 0);
    } else if (pose === 'assis') { // assis, les mains sur les genoux ; l'assise est à 45 cm
      const y = 0.45 / taille; sac([0, y + 0.23, 0], [-4, 0, 0]); for (const s of [-1, 1]) { membre(b, l, 0.06 * W, [[s * 0.07, y + 0.045, 0.02], [s * 0.078, y + 0.05, 0.15], [s * 0.08, y + 0.03, 0.27]]); membre(b, f.skirt ? c : l, 0.05 * W, [[s * 0.08, y + 0.02, 0.28], [s * 0.078, y * 0.55, 0.3], [s * 0.076, 0.06, 0.29]]); botte([s * 0.076, 0.036, 0.325], [0, 0, 0]); }
      if (f.skirt) b.box('paint', [0.25, 0.07, 0.3], { at: [0, y + 0.05, 0.14], color: c, bevel: 0.034 }); for (const s of o.leve ? [-1] : [-1, 1]) { membre(b, c, 0.042, [[s * 0.15 * W, y + 0.39, 0.0], [s * 0.2 * W, y + 0.24, 0.07], [s * 0.09, y + 0.13, 0.2]]); main([s * 0.08, y + 0.125, 0.235]); } if (o.leve) { membre(b, c, 0.042, [[0.15 * W, y + 0.39, 0.0], [0.24 * W, y + 0.29, 0.12], [0.17, y + 0.4, 0.26]]); main([0.16, y + 0.42, 0.29]); } tete.position.set(0, y + 0.605, 0.005);
    } else { // 'court' : un pied loin devant, l'autre loin derrière
      sac([0, 0.53, 0.02], [11, 0, 0]); membre(b, l, 0.055 * W, [[-0.068, 0.35, 0.02], [-0.07, 0.29, 0.16], [-0.07, 0.17, 0.21]]); botte([-0.07, 0.1, 0.24], [-16, 0, 0]); membre(b, l, 0.055 * W, [[0.068, 0.35, 0], [0.07, 0.24, -0.12], [0.072, 0.2, -0.26]]); botte([0.072, 0.21, -0.33], [62, 0, 0]);
      for (const s of [-1, 1]) { membre(b, c, 0.044, [[s * 0.145 * W, 0.67, 0.05], [s * 0.22, 0.56, 0.05 - s * 0.12], [s * 0.17, 0.6, 0.12 + s * 0.16]]); main([s * 0.16, 0.615, 0.13 + s * 0.2]); } tete.position.set(0, 0.88, 0.09); tete.rotation.set(-0.05, 0, 0);
    }
    G.add(b.build(), tete); if (f.scarf) { const e = new Tour(); e.ring('wool', 0.082, 0.03, { rot: [90, 0, 0], scale: [1.06, 0.92, 1], color: f.scarf, rows: 8, seg: 18 }); const g = e.build(); g.position.copy(tete.position).add(new V(0, -0.14, -0.012)); G.add(g); } G.userData = { tete };
  }
  G.scale.setScalar(taille); G.traverse((x) => { if (x.isMesh) x.castShadow = true; }); return G;
}
// Place une figurine : { x, z, y, a (cap, en degrés : 0 = vers le sud), lean, tip, tete, arm: [épaule x, épaule z, coude x, coude z] }
export function placer(g, v) { g.position.set(v.x || 0, v.y || 0, v.z || 0); g.rotation.set((v.lean || 0) * D2R, (v.a || 0) * D2R, (v.tip || 0) * D2R, 'YXZ'); const u = g.userData; if (v.tete && u.tete) u.tete.rotation.set((v.tete[0] || 0) * D2R, (v.tete[1] || 0) * D2R, 0); if (v.arm && u.arm) { u.arm.rotation.set(v.arm[0] * D2R, 0, v.arm[1] * D2R); u.fore.rotation.set(v.arm[2] * D2R, 0, (v.arm[3] || 0) * D2R); } return g; }
// Pose les personnages d'un plan de film : { nom: { x, z, a, pose, assis, court, gris, sansBlouse, … } }
export function troupe(scene, l, o = {}) {
  const G = new THREE.Group(); for (const [id, v] of Object.entries(l || {})) {
    const pose = v.couchee ? 'couchee' : v.assis ? 'assis' : v.court ? 'court' : v.pose || 'debout'; const g = gens(id, pose, { tenue: v.gris ? GRIS : v.sansBlouse ? PULL : null, leve: v.assis && v.arm, tend: v.tend, bas: v.bas });
    if (v.couchee) { const c = o.corps; const t = g.scale.x; g.rotation.set(-Math.PI / 2, 0, -Math.PI / 2, 'YXZ'); g.rotation.set(0, 0, 0); g.matrixAutoUpdate = false; g.matrix.makeBasis(new V(0, 0, 1), new V(1, 0, 0), new V(0, 1, 0)).scale(new V(t, t, t)).setPosition(c.x0 + 0.02, 0.135, c.z); const u = g.userData; if (u.arm) { u.arm.rotation.set(-0.35, 0, -0.42); u.fore.rotation.set(-0.7, 0, -1.25); } } else placer(g, { ...v, y: v.haut ? o.haut : v.echelle ? o.echelle : v.y || 0 }); G.add(g);
  }
  // À partir de cinq personnes, les petites pièces (yeux, boutons, verres) ne portent plus d'ombre : personne ne la voit, et le téléphone respire
  if (G.children.length > 4) G.traverse((x) => { if (x.isMesh && (x.geometry.index || x.geometry.attributes.position).count < 2400) x.castShadow = false; });
  scene.add(G); return G;
}

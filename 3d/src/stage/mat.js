// Matières : textures de matière (tex/*.webp), relief recalculé au chargement, reflets d'ambiance.
// La teinte d'un objet est portée par ses sommets : tout ce qui partage une matière se dessine en un seul appel.
import * as THREE from 'three';

const BASE = (() => { const s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^/]*$/, '') : 'lib/'; })();
const VER = (() => { const s = document.currentScript && document.currentScript.src; const m = s && s.match(/[?&]v=([^&]+)/); return m ? '?v=' + m[1] : ''; })();
const IMG = new Map(); const TEX = new Map(); const MAT = new Map();
export const loading = new Set(); let onLoad = () => {};
export const whenLoaded = (f) => { onLoad = f; };

function image(name) {
  if (!IMG.has(name)) IMG.set(name, new Promise((res) => {
    const im = new Image(); loading.add(name); im.decoding = 'async';
    im.onload = () => { loading.delete(name); res(im); onLoad(); }; im.onerror = () => { loading.delete(name); res(null); onLoad(); };
    im.src = `${BASE}tex/${name}.webp${VER}`;
  }));
  return IMG.get(name);
}
// Relief : la clarté de la texture donne la hauteur, la pente donne la normale.
function normalCanvas(im, size, force) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0, size, size);
  const src = cx.getImageData(0, 0, size, size); const H = new Float32Array(size * size); for (let i = 0; i < H.length; i++) H[i] = (src.data[i * 4] * 0.4 + src.data[i * 4 + 1] * 0.4 + src.data[i * 4 + 2] * 0.2) / 255;
  const o = src.data; const m = size - 1;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const l = H[y * size + ((x - 1) & m)], r = H[y * size + ((x + 1) & m)], u = H[((y - 1) & m) * size + x], d = H[((y + 1) & m) * size + x];
    let nx = (l - r) * force, ny = (d - u) * force; const k = 1 / Math.sqrt(nx * nx + ny * ny + 1); nx *= k; ny *= k; const i = (y * size + x) * 4;
    o[i] = nx * 127 + 128; o[i + 1] = ny * 127 + 128; o[i + 2] = k * 127 + 128; o[i + 3] = 255;
  }
  cx.putImageData(src, 0, 0); return cv;
}
function wrap(t, tile) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (tile) t.repeat.set(1 / tile, 1 / tile); return t; }
// Texture de couleur ou de relief. « tile » : côté du motif, en mètres (les UV des volumes sont en mètres).
export function tex(name, tile, kind = 'map', force = 3) {
  const k = `${name}|${tile}|${kind}`; if (TEX.has(k)) return TEX.get(k);
  const ph = document.createElement('canvas'); ph.width = ph.height = 2; const c = ph.getContext('2d'); c.fillStyle = kind === 'map' ? '#d8d2c8' : '#8080ff'; c.fillRect(0, 0, 2, 2);
  const t = wrap(new THREE.CanvasTexture(ph), tile); if (kind === 'map') t.colorSpace = THREE.SRGBColorSpace; TEX.set(k, t);
  image(name).then((im) => { if (!im) return; t.dispose(); t.image = kind === 'map' ? im : normalCanvas(im, Math.min(512, im.naturalWidth), force); t.needsUpdate = true; onLoad(); });
  return t;
}
// Polices des étiquettes peintes : une toile dessinée avant leur arrivée est repeinte dès qu'elles sont là.
const POLICES = ['400 32px Caveat', '700 32px Caveat', '400 32px Oswald', '600 32px Oswald', '400 32px Inter', '600 32px Inter', '400 32px "Special Elite"', '400 32px "Courier Prime"', '700 32px "Courier Prime"', '400 32px "Libre Baskerville"', '700 32px "Libre Baskerville"'];
let early = null; // toiles peintes avant l'arrivée des polices ; false : elles sont là
function police(t) {
  if (early === false) return; if (early) return void early.add(t);
  early = new Set([t]); if (!document.fonts || !document.fonts.load) return void (early = false); loading.add('polices');
  Promise.all(POLICES.map((f) => document.fonts.load(f).catch(() => null))).then(() => { const l = early; early = false; loading.delete('polices'); l.forEach((x) => x.userData.redraw(x.userData.last)); onLoad(); });
}
// Texture dessinée à la volée (étiquettes, papiers, façades…)
export function canvasTex(w, h, draw, o = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'); draw(cx, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.userData = { last: draw, redraw(f) { t.userData.last = f || draw; cx.clearRect(0, 0, w, h); t.userData.last(cx, w, h); t.needsUpdate = true; } };
  police(t); return t;
}

// Catalogue : [texture, côté du motif (m), rugosité, métal, force du relief, réglages]
const DEF = {
  wood: ['wood', 0.9, 0.62, 0, 0.55], varnish: ['wood', 0.9, 0.34, 0, 0.3, { envMapIntensity: 1.25 }], planks: ['planks', 1.05, 0.66, 0, 0.8], plaster: ['plaster', 1.6, 0.94, 0, 0.5],
  paper: ['paper', 0.32, 0.92, 0, 0.18], card: ['paper', 0.2, 0.86, 0, 0.35], cork: ['cork', 0.42, 0.96, 0, 1.1], fabric: ['fabric', 0.09, 0.95, 0, 0.9], wool: ['fabric', 0.045, 1, 0, 1.3], leather: ['leather', 0.3, 0.52, 0, 0.5],
  stone: ['stone', 1.5, 0.95, 0, 1.4], ministone: ['stone', 0.16, 0.95, 0, 1.0], tiles: ['tiles', 0.13, 0.84, 0, 1.4], snow: ['snow', 0.35, 0.86, 0, 0.35], powder: ['snow', 0.12, 0.96, 0, 0.5],
  steel: ['metal', 0.5, 0.36, 0.92, 0.14], iron: ['metal', 0.5, 0.58, 0.7, 0.5], brass: ['metal', 0.4, 0.3, 1, 0.12], enamel: ['metal', 0.7, 0.28, 0.05, 0.1, { envMapIntensity: 1.2 }],
  plastic: [null, 0, 0.42, 0], gloss: [null, 0, 0.16, 0], matte: [null, 0, 0.9, 0], satin: [null, 0, 0.5, 0], rubber: [null, 0, 0.82, 0],
  paint: ['paper', 0.14, 0.5, 0, 0.16], // bois peint des figurines
  glass: [null, 0, 0.06, 0, 0, { transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 1.6 }], ice: [null, 0, 0.12, 0, 0, { transparent: true, opacity: 0.34, depthWrite: false }]
};
export function mat(name) {
  if (MAT.has(name)) return MAT.get(name);
  let m;
  if (name === 'glow') m = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  else if (name === 'flat') m = new THREE.MeshBasicMaterial({ vertexColors: true });
  else {
    const d = DEF[name]; if (!d) throw new Error('Matière inconnue : ' + name); const [tx, tile, rough, metal, force, more] = d;
    m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal || 0, ...(more || {}) });
    if (tx) { m.map = tex(tx, tile); if (force) { m.normalMap = tex(tx, tile, 'normal', 3); m.normalScale.set(force, force); } }
  }
  m.name = name; MAT.set(name, m); return m;
}
// Matière à image : étiquette, page, façade. Non partagée.
export function picMat(texture, o = {}) { const { basic, ...r } = o; return basic ? new THREE.MeshBasicMaterial({ map: texture, ...r }) : new THREE.MeshStandardMaterial({ map: texture, roughness: 0.9, metalness: 0, ...r }); }

// Reflets d'ambiance : une petite pièce éclairée, convertie en carte de réflexion (une seule fois par ambiance).
const ENV = new Map();
export function environment(renderer, kind = 'warm') {
  if (ENV.has(kind)) return ENV.get(kind);
  const P = { warm: ['#1b130c', '#ffb469', 7, '#41597d', 2.2], day: ['#3a3a3c', '#fff2dc', 5, '#cfe0f5', 5], night: ['#0b0f18', '#ffb469', 3, '#3d5a86', 2.6], neutral: ['#2c2b2a', '#fff4e2', 7, '#d8e4f2', 4] }[kind] || null;
  const [wall, k1, i1, k2, i2] = P || ['#222', '#fff', 5, '#bcd', 3];
  const s = new THREE.Scene(); const box = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), new THREE.MeshBasicMaterial({ color: wall, side: THREE.BackSide })); s.add(box);
  const pan = (c, i, w, h, x, y, z, rx, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); s.add(m); };
  pan(k1, i1, 2.6, 2.6, -1.6, 2.9, -0.8, Math.PI / 2, 0); pan(k1, i1 * 0.4, 1.2, 1.8, -4.9, 0.8, 1.5, 0, Math.PI / 2); pan(k2, i2, 2.4, 2.8, 4.9, 0.9, -1.4, 0, -Math.PI / 2); pan(k2, i2 * 0.5, 3.2, 1.6, 0.6, 1.2, 4.9, 0, Math.PI);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(wall).multiplyScalar(0.7) })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2.9; s.add(floor);
  const g = new THREE.PMREMGenerator(renderer); const t = g.fromScene(s, 0.045).texture; g.dispose(); s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); ENV.set(kind, t); return t;
}
// Après une panne de la carte graphique, les reflets calculés sur elle sont à refaire.
export function dropEnv() { ENV.forEach((t) => t.dispose()); ENV.clear(); }

// Le visage de l'autre, au bout du fil : une ou deux figurines en buste, vivantes (elles hochent la tête, parlent, s'agitent).
import * as THREE from 'three';
import { canvasTex } from './mat.js';
import { figure, pose } from './figures.js';

const h1 = (i) => { const s = Math.sin(i * 12.9898 + 3.1) * 43758.5453; return s - Math.floor(s); }; const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const TONE = { warm: ['#6a4630', '#1c1310', '#ffc58a'], cold: ['#33506b', '#0d131b', '#a9cdf5'], office: ['#5a5140', '#16140f', '#ffe2ae'], lab: ['#4b6f6a', '#0f1716', '#d5f2ea'], night: ['#28345a', '#0a0d17', '#b9c8ff'] };
export function call(figs, o = {}) {
  const scene = new THREE.Scene(); const two = figs.length > 1; const [c1, c2, bk] = TONE[o.tone] || TONE.warm; const L = [];
  const bg = canvasTex(512, 256, (c, w, h) => { const g = c.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.5, w * 0.62); g.addColorStop(0, c1); g.addColorStop(1, c2); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.globalAlpha = 0.05 + h1(i) * 0.12; c.fillStyle = bk; c.beginPath(); c.arc(h1(i + 40) * w, h1(i + 80) * h * 0.9, 6 + h1(i + 120) * 17, 0, 7); c.fill(); } c.globalAlpha = 1; if (two) { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(w / 2 - 2, 0, 4, h); } });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.3), new THREE.MeshBasicMaterial({ map: bg })); wall.position.set(0, 0.9, -1.1); wall.userData.own = true; scene.add(wall);
  figs.forEach((f, i) => { const g = figure({ ...f, prop: null }, { live: true, base: false }); g.position.set(two ? (i ? 0.37 : -0.37) : 0, 0, 0); g.rotation.y = two ? (i ? -0.42 : 0.42) : (o.turn ?? -0.16); g.traverse((x) => { if (x.isMesh) x.castShadow = true; }); g.userData.pick = 'fig' + i; scene.add(g); L.push({ g, talk: 0, on: false, tell: 0, stress: 0, y0: g.userData.head.position.y, r0: g.rotation.y, gy: g.userData.glasses ? g.userData.glasses.position.y : 0, seed: i * 7.3 }); });
  scene.add(new THREE.HemisphereLight('#dbe6f5', '#4a3020', 0.7)); const key = new THREE.SpotLight('#ffe4c2', 9, 6, 0.6, 0.8, 2); key.position.set(-0.9, 1.75, 1.6); key.target.position.set(0, 0.8, 0); key.castShadow = true; key.shadow.mapSize.set(768, 768); key.shadow.radius = 4; key.shadow.bias = -0.0008; key.shadow.normalBias = 0.01; key.shadow.camera.near = 0.4; scene.add(key, key.target); const rim = new THREE.DirectionalLight(bk, 1.6); rim.position.set(1.2, 1.4, -1.2); rim.target.position.set(0, 0.8, 0); scene.add(rim, rim.target); const red = new THREE.PointLight('#ff4a34', 0, 3, 2); red.position.set(0.6, 0.5, 0.8); scene.add(red);
  let last = 0; const W = {
    scene, figs: L, talk(i, on) { L.forEach((p, k) => { p.on = on && (i == null || i === k); }); }, stress(i, k) { if (L[i]) L[i].stress = clamp(k, 0, 1); },
    // Tic : la main monte aux lunettes et les remet en place.
    tell(i = 0) { if (L[i] && L[i].tell <= 0) L[i].tell = 2.1; },
    busy() { return L.some((p) => p.on || p.tell > 0); },
    update(t) {
      const dt = Math.min(0.1, last ? t - last : 0.04); last = t;
      for (const p of L) {
        p.talk += ((p.on ? 1 : 0) - p.talk) * Math.min(1, dt * 6); const s = t + p.seed; const h = p.g.userData.head; const j = p.stress;
        h.rotation.x = Math.sin(s * 1.3) * 0.02 + p.talk * (Math.sin(s * 9.2) * 0.045 + Math.sin(s * 5.1) * 0.03) + j * 0.06; h.rotation.y = Math.sin(s * 0.7) * 0.09 + p.talk * Math.sin(s * 2.3) * 0.07 + j * Math.sin(s * 23) * 0.012; h.rotation.z = Math.sin(s * 0.9) * 0.025 + p.talk * Math.sin(s * 3.7) * 0.02; h.position.y = p.y0 + Math.sin(s * 1.7) * 0.003 + p.talk * Math.abs(Math.sin(s * 9.2)) * 0.006; p.g.rotation.y = p.r0 + Math.sin(s * 0.5) * 0.03 + j * Math.sin(s * 19) * 0.006;
        if (p.tell > 0) { p.tell = Math.max(0, p.tell - dt); const u = 1 - p.tell / 2.1; const k = u < 0.3 ? u / 0.3 : u > 0.72 ? (1 - u) / 0.28 : 1; const e = k * k * (3 - 2 * k); pose(p.g, e); if (p.g.userData.glasses) p.g.userData.glasses.position.y = p.gy - (u < 0.36 ? Math.min(1, u / 0.25) * 0.012 : u < 0.52 ? (1 - (u - 0.36) / 0.16) * 0.012 : 0); } else pose(p.g, p.talk * 0.12 * (0.5 + 0.5 * Math.sin(s * 1.9)));
      }
      red.intensity = Math.max(...L.map((p) => p.stress)) * 1.9;
    },
    env: 'warm', envI: 0.55, exposure: 1.1, bg: c2, view: { target: [0, 0.77, 0], yaw: 0, pitch: 3, fit: two ? [1.36, 0.62] : [0.62, 0.56], fov: 26, yawR: [-32, 32], pitchR: [-8, 20], zoomR: [0.7, 1.35] }
  }; return W;
}

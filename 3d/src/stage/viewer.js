// Un objet en main : posé sur un tapis de cuir, éclairé comme chez un photographe, tournable dans tous les sens (dessous compris).
import * as THREE from 'three';
import { mat, picMat, canvasTex } from './mat.js';
import { Builder, D2R } from './builder.js';
import { contact } from './desk.js';

const V = THREE.Vector3;
// Fond : dégradé peint sur une grande sphère, plus clair derrière l'objet.
export function backdrop(a = '#3b332c', b = '#0d0c0c', r = 14, bas = b) {
  const t = canvasTex(8, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, b); g.addColorStop(0.46, a); g.addColorStop(0.56, a); g.addColorStop(1, bas); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, depthWrite: false })); m.userData.ghost = true; m.userData.own = true; return m;
}
// Pièces simples décrites par les données : { box | cyl | lathe | ball | ring | plate | capsule | tube, at, rot, color, mat, bevel, g }
export function partsGroup(parts) {
  const by = new Map(); for (const p of parts || []) { const k = p.g || ''; if (!by.has(k)) by.set(k, new Builder({ uv: p.uv || 1 })); const b = by.get(k); const m = p.mat || 'satin'; const o = { at: p.at, rot: p.rot, color: p.color, bevel: p.bevel, seg: p.seg, scale: p.scale };
    switch (p.s) {
      case 'box': b.box(m, p.size, { ...o, seg: 1 }); break; case 'cyl': b.cyl(m, p.r2 ?? p.r, p.r, p.h, o); break; case 'lathe': b.lathe(m, p.pts, o); break; case 'ball': b.ball(m, p.r, o); break;
      case 'ring': b.ring(m, p.r, p.t, { ...o, arc: p.arc }); break; case 'capsule': b.capsule(m, p.r, p.h, o); break; case 'tube': b.tube(m, p.pts, p.r, { ...o, steps: p.steps, seg: p.seg }); break; case 'plate': b.extrude(m, p.poly, p.d, o); break; default: throw new Error('Pièce inconnue : ' + p.s); } }
  const root = new THREE.Group(); const groups = {}; for (const [k, b] of by) { const g = b.build({ name: k || 'objet' }); root.add(g); if (k) groups[k] = g; } return { root, groups };
}
// Marques et inscriptions : petites plaques dessinées, posées à fleur de l'objet.
export function decal(d) {
  const [w, h] = d.size || [0.04, 0.02]; const px = 512 / Math.max(w, h); const t = canvasTex(Math.max(16, Math.round(w * px)), Math.max(16, Math.round(h * px)), (c, W, H) => {
    c.clearRect(0, 0, W, H); if (d.bg) { c.fillStyle = d.bg; c.fillRect(0, 0, W, H); } c.fillStyle = d.color || '#2a221b'; c.strokeStyle = d.color || '#2a221b'; c.lineCap = 'round';
    if (d.path) { c.save(); c.scale(W / 100, H / 100); c.lineWidth = d.w || 4; const p = new Path2D(d.path); if (d.fill !== false) c.fill(p); if (d.stroke) c.stroke(p); c.restore(); }
    if (d.text) { const rows = [].concat(d.text); const fs = d.fs ? d.fs * H : (H / rows.length) * 0.72; c.font = `${d.weight || 600} ${fs}px ${d.font || 'Oswald, sans-serif'}`; c.textAlign = 'center'; c.textBaseline = 'middle'; rows.forEach((r, i) => c.fillText(r, W / 2, (H * (i + 0.5)) / rows.length, W * 0.96)); }
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), picMat(t, { transparent: true, roughness: d.rough ?? 0.8, metalness: d.metal || 0, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false, side: d.both ? THREE.DoubleSide : THREE.FrontSide })); m.userData.own = true; m.userData.ghost = true; m.renderOrder = 3;
  const n = new V(...(d.n || [0, 0, 1])).normalize(); const up = new V(...(d.u || (Math.abs(n.y) > 0.9 ? [0, 0, -1] : [0, 1, 0]))); const x = new V().crossVectors(up, n).normalize(); const y = new V().crossVectors(n, x); m.matrixAutoUpdate = false; m.matrix.makeBasis(x, y, n).setPosition(new V(...d.p).addScaledVector(n, 0.0004)); return m;
}
export function viewer(o = {}) {
  const scene = new THREE.Scene(); const M = o.model || partsGroup(o.parts); const obj = M.root || M; const groups = M.groups || {}; const hold = new THREE.Group(); hold.add(obj); (o.decals || []).forEach((d) => { const m = decal(d); (d.g && groups[d.g] ? groups[d.g] : obj).add(m); }); scene.add(hold);
  const bb = new THREE.Box3().setFromObject(hold); const c = bb.getCenter(new V()), sz = bb.getSize(new V()); const R = Math.max(0.01, sz.length() / 2); const y0 = bb.min.y;
  const bd = backdrop(o.back || '#46392e', '#0c0b0b', R * 30, '#2b231d'); bd.position.copy(c); scene.add(bd);
  const b = new Builder({ uv: 0.6 / Math.max(0.2, R) }); b.cyl('leather', R * 2.3, R * 2.34, R * 0.05, { at: [c.x, y0 - R * 0.027, c.z], color: '#3b4a40', seg: 72 }); b.ring('brass', R * 2.3, R * 0.012, { at: [c.x, y0 - R * 0.004, c.z], rot: [90, 0, 0], color: '#b08d4a', seg: 90, rows: 6 }); const mt = b.build({ cast: false }); const sh = contact(sz.x * 1.9 + R * 0.3, sz.z * 1.9 + R * 0.3, 0.55); sh.position.set(c.x, y0 + R * 0.002, c.z); const ground = new THREE.Group(); ground.add(mt, sh); ground.userData.ghost = true; ground.traverse((x) => { x.userData.ghost = true; }); scene.add(ground);
  scene.add(new THREE.HemisphereLight('#e4ebf6', '#5a4330', 1.15)); const key = new THREE.SpotLight('#ffe3bd', 5.2 * R * R * 9, R * 16, 0.55, 0.7, 2); key.position.set(c.x - R * 2.2, c.y + R * 3.4, c.z + R * 2.6); key.target.position.copy(c); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 4; key.shadow.camera.near = R * 0.5; key.shadow.camera.far = R * 12; key.shadow.bias = -0.0008; key.shadow.normalBias = R * 0.012; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight('#9cc0ff', 0.9); rim.position.set(c.x + R * 2, c.y + R * 0.8, c.z - R * 2.6); rim.target.position.copy(c); const low = new THREE.DirectionalLight('#ffd9a8', 1.05); low.position.set(c.x, c.y - R * 3, c.z + R); low.target.position.copy(c); scene.add(rim, rim.target, low, low.target);
  let k = 0; const op = o.opens && groups[o.opens.g]; const home = op ? { p: op.position.clone(), r: op.rotation.clone() } : null; const setOpen = (x) => { if (!op) return; k = x; const m = o.opens.move || [0, 0, 0], r = o.opens.rot || [0, 0, 0]; op.position.set(home.p.x + m[0] * x, home.p.y + m[1] * x, home.p.z + m[2] * x); op.rotation.set(home.r.x + r[0] * D2R * x, home.r.y + r[1] * D2R * x, home.r.z + r[2] * D2R * x); };
  const before = (cam) => { ground.visible = cam.position.y > y0 + R * 0.04; };
  const [yaw, pitch] = o.view || [25, 18]; void mat;
  return { scene, before, setOpen, get openK() { return k; }, R, center: [c.x, c.y, c.z], env: 'neutral', envI: 0.95, exposure: 1.16, bg: '#0c0b0b', view: { target: [c.x, c.y, c.z], yaw, pitch, fit: [Math.max(sz.x, sz.z) * 1.5 + R * 0.3, sz.y * 1.45 + R * 0.35], fov: 30, pitchR: [-88, 88], zoomR: [0.24, 1.3], pan: [sz.x * 0.4, sz.y * 0.45, sz.z * 0.4] } };
}

// Atelier de volumes : on empile des pièces simples, tout est fusionné par matière à la fin.
// Longueurs en mètres ; UV en mètres (densité de texture constante) ; le fil du bois suit la plus grande longueur.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat } from './mat.js';

const V = THREE.Vector3; const C = new THREE.Color(); const M = new THREE.Matrix4(); const Q = new THREE.Quaternion(); const E = new THREE.Euler();
const D2R = Math.PI / 180;

// Boîte aux arêtes adoucies : 44 triangles, reflets d'arête réalistes.
export function softBox(w, h, d, bevel = 0, seg = 1, ox = 0, oy = 0) {
  const S = [w / 2, h / 2, d / 2]; const b = Math.min(bevel, S[0] * 0.98, S[1] * 0.98, S[2] * 0.98); const L = [w, h, d]; const g = L.indexOf(Math.max(...L));
  const pos = [], nor = [], uv = [], idx = [];
  const uvOf = (ax, p) => { const o = [0, 1, 2].filter((i) => i !== ax); const [u, v] = o[1] === g ? [o[1], o[0]] : [o[0], o[1]]; return [p[u] + ox, p[v] + oy]; };
  const vert = (p, n, ax) => { pos.push(...p); nor.push(...n); uv.push(...uvOf(ax, p)); return pos.length / 3 - 1; };
  const F = {}; // coins de chaque face
  for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) {
    const [i, j] = [0, 1, 2].filter((k) => k !== ax); const n = [0, 0, 0]; n[ax] = s; const N = Array.isArray(seg) ? seg : [seg, seg, seg]; const ni = N[i], nj = N[j]; const grid = [];
    for (let a = 0; a <= ni; a++) for (let c = 0; c <= nj; c++) { const p = [0, 0, 0]; p[ax] = s * S[ax]; p[i] = -S[i] + b + ((S[i] - b) * 2 * a) / ni; p[j] = -S[j] + b + ((S[j] - b) * 2 * c) / nj; grid.push(vert(p, n, ax)); }
    const at = (a, c) => grid[a * (nj + 1) + c]; const flip = (ax === 1) !== (s < 0);
    for (let a = 0; a < ni; a++) for (let c = 0; c < nj; c++) { const q = [at(a, c), at(a + 1, c), at(a + 1, c + 1), at(a, c + 1)]; if (flip) q.reverse(); idx.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
    for (const si of [-1, 1]) for (const sj of [-1, 1]) { const sg = [0, 0, 0]; sg[ax] = s; sg[i] = si; sg[j] = sj; F[`${ax}|${sg.join(',')}`] = at(si < 0 ? 0 : ni, sj < 0 ? 0 : nj); }
  }
  if (b > 0) {
    const tri = (a, c, e) => { const p = (k) => new V(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]); const A = p(a), n = p(c).sub(A).cross(p(e).sub(A)); const m = p(a).add(p(c)).add(p(e)); if (n.dot(m) < 0) idx.push(a, e, c); else idx.push(a, c, e); };
    for (let e = 0; e < 3; e++) { const [i, j] = [0, 1, 2].filter((k) => k !== e); for (const si of [-1, 1]) for (const sj of [-1, 1]) { const mk = (se) => { const s = [0, 0, 0]; s[e] = se; s[i] = si; s[j] = sj; return s.join(','); }; const a = F[`${i}|${mk(-1)}`], c = F[`${i}|${mk(1)}`], d2 = F[`${j}|${mk(1)}`], f = F[`${j}|${mk(-1)}`]; tri(a, c, d2); tri(a, d2, f); } }
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const k = [x, y, z].join(','); tri(F['0|' + k], F['1|' + k], F['2|' + k]); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); return geo;
}
const scaleUv = (g, u, v, ou = 0, ov = 0) => { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * u + ou, a.getY(i) * v + ov); return g; };

export class Builder {
  constructor(o = {}) { this.parts = new Map(); this.stack = [new THREE.Matrix4()]; this.n = 1; this.uvk = o.uv || 1; this.tris = 0; }
  get top() { return this.stack[this.stack.length - 1]; }
  // Repère local : b.at([x,y,z], rotY°, (b) => …)
  at(p, rot, f, scale) {
    const r = Array.isArray(rot) ? rot : [0, rot || 0, 0]; E.set(r[0] * D2R, r[1] * D2R, r[2] * D2R, 'YXZ'); const s = scale || 1;
    const m = new THREE.Matrix4().compose(new V(...p), Q.setFromEuler(E).clone(), new V(...(Array.isArray(s) ? s : [s, s, s])));
    this.stack.push(this.top.clone().multiply(m)); try { f(this); } finally { this.stack.pop(); } return this;
  }
  rand() { this.n = (this.n * 16807) % 2147483647; return (this.n & 0xfffff) / 0xfffff; }
  geo(name, g, o = {}) {
    if (!g.index) { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); }
    const s = o.scale ? (Array.isArray(o.scale) ? o.scale : [o.scale, o.scale, o.scale]) : [1, 1, 1]; const r = o.rot || [0, 0, 0]; E.set(r[0] * D2R, r[1] * D2R, r[2] * D2R, o.order || 'YXZ');
    M.compose(new V(...(o.at || [0, 0, 0])), Q.setFromEuler(E), new V(...s)); M.premultiply(this.top); g.applyMatrix4(M); if (M.determinant() < 0) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } }
    const n = g.attributes.position.count; const col = new Float32Array(n * 3); const vary = o.vary ? 1 + (this.rand() - 0.5) * o.vary : 1; C.set(o.color || '#ffffff');
    if (!g.attributes.color) { for (let i = 0; i < n; i++) { col[i * 3] = C.r * vary; col[i * 3 + 1] = C.g * vary; col[i * 3 + 2] = C.b * vary; } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
    else { const a = g.attributes.color; for (let i = 0; i < n; i++) a.setXYZ(i, a.getX(i) * C.r * vary, a.getY(i) * C.g * vary, a.getZ(i) * C.b * vary); }
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    const key = name + (o.noShadow ? '~' : '') + (o.layer ? '#' + o.layer : ''); if (!this.parts.has(key)) this.parts.set(key, []); this.parts.get(key).push(g); this.tris += g.index.count / 3; return this;
  }
  box(name, size, o = {}) { const [w, h, d] = size; const bv = o.bevel ?? Math.min(0.004, Math.min(w, h, d) * 0.22); const g = softBox(w, h, d, bv, o.seg || 1, this.rand() * 3, this.rand() * 3); const k = (o.uv || 1) * this.uvk; if (k !== 1) scaleUv(g, k, k); return this.geo(name, g, o); }
  cyl(name, r1, r2, h, o = {}) { const n = o.seg || 24; const g = new THREE.CylinderGeometry(r1, r2, h, n, o.hs || 1, !!o.open, 0, (o.arc || 360) * D2R); const k = (o.uv || 1) * this.uvk; scaleUv(g, Math.PI * 2 * Math.max(r1, r2) * k, h * k, this.rand(), this.rand()); return this.geo(name, g, o); }
  lathe(name, pts, o = {}) { const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), o.seg || 28, 0, (o.arc || 360) * D2R); const R = Math.max(...pts.map((p) => p[0])); const len = pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0); const k = (o.uv || 1) * this.uvk; scaleUv(g, Math.PI * 2 * R * k, len * k, this.rand(), 0); return this.geo(name, g, o); }
  ball(name, r, o = {}) { const g = new THREE.SphereGeometry(r, o.seg || 20, o.rows || Math.round((o.seg || 20) * 0.65), 0, Math.PI * 2, 0, (o.cap || 180) * D2R); const k = (o.uv || 1) * this.uvk; scaleUv(g, Math.PI * 2 * r * k, Math.PI * r * k); return this.geo(name, g, o); }
  ring(name, r, t, o = {}) { const g = new THREE.TorusGeometry(r, t, o.rows || 8, o.seg || 28, (o.arc || 360) * D2R); const k = (o.uv || 1) * this.uvk; scaleUv(g, Math.PI * 2 * r * k, Math.PI * 2 * t * k); return this.geo(name, g, o); }
  capsule(name, r, h, o = {}) { const g = new THREE.CapsuleGeometry(r, h, o.rows || 4, o.seg || 12); const k = (o.uv || 1) * this.uvk; scaleUv(g, Math.PI * 2 * r * k, (h + Math.PI * r) * k); return this.geo(name, g, o); }
  tube(name, pts, r, o = {}) { const c = new THREE.CatmullRomCurve3(pts.map((p) => new V(...p)), !!o.closed, 'catmullrom', o.tension ?? 0.5); const g = new THREE.TubeGeometry(c, o.steps || pts.length * 6, r, o.seg || 7, !!o.closed); const k = (o.uv || 1) * this.uvk; scaleUv(g, c.getLength() * k, Math.PI * 2 * r * k); return this.geo(name, g, o); }
  // Rectangle posé (normale +Z par défaut)
  quad(name, w, h, o = {}) { const g = new THREE.PlaneGeometry(w, h, o.seg ? o.seg[0] : 1, o.seg ? o.seg[1] : 1); const k = (o.uv || 1) * this.uvk; if (!o.uv01) scaleUv(g, w * k, h * k, o.uo || 0, o.vo || 0); return this.geo(name, g, o); }
  // Contour [x,y]… extrudé selon Z
  extrude(name, pts, depth, o = {}) { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); for (const h of o.holes || []) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 1, curveSegments: 6 }); const k = (o.uv || 1) * this.uvk; if (k !== 1) scaleUv(g, k, k); return this.geo(name, g, o); }
  // Fusionne : un maillage par matière.
  build(o = {}) {
    const G = new THREE.Group(); G.name = o.name || '';
    for (const [key, list] of this.parts) {
      const name = key.replace(/[~#].*$/, ''); const g = list.length > 1 ? mergeGeometries(list, false) : list[0]; if (!g) throw new Error('Fusion impossible : ' + key);
      list.forEach((x) => { if (x !== g) x.dispose(); }); const m = new THREE.Mesh(g, (o.mats && o.mats[name]) || mat(name)); m.name = key;
      const clear = ['glass', 'ice', 'glow', 'flat'].includes(name); m.castShadow = !clear && !key.includes('~') && o.cast !== false; m.receiveShadow = !clear && o.receive !== false; if (name === 'glass' || name === 'ice') m.renderOrder = 5;
      G.add(m);
    }
    this.parts.clear(); return G;
  }
}
export { V, D2R };

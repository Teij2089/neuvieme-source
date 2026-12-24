// Les personnages : des figurines de bois peint, taillées par la même main que la maquette.
// Une figurine mesure 1 unité de haut (sans socle) ; on la met à l'échelle du décor (3,4 cm dans la maquette au 1/50).
import * as THREE from 'three';
import { Builder } from './builder.js';
import { mat } from './mat.js';

const D2R = Math.PI / 180;
const SKIN = { clair: '#e9bf9f', rose: '#e8b497', mat: '#c98f66', brun: '#8d5a3a', pale: '#efcdb4' };

// Tête : couleurs de sommets (joues roses, front plus clair) pour un visage peint à la main.
function headGeo(r, skin, blush) {
  const g = new THREE.SphereGeometry(r, 30, 22); g.scale(0.93, 1.07, 0.95); const p = g.attributes.position; const a = new Float32Array(p.count * 3); const c = new THREE.Color(skin), b = new THREE.Color(blush), t = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; const d = Math.min(Math.hypot(x - 0.5, y + 0.2, z - 0.72), Math.hypot(x + 0.5, y + 0.2, z - 0.72)); const k = Math.max(0, 1 - d / 0.42); const nose = Math.max(0, 1 - Math.hypot(x, y + 0.08, z - 0.95) / 0.26); t.copy(c).lerp(b, Math.min(0.75, k * k * 0.85 + nose * 0.3)); const sh = 1 - Math.max(0, -y - 0.35) * 0.22; a[i * 3] = t.r * sh; a[i * 3 + 1] = t.g * sh; a[i * 3 + 2] = t.b * sh; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
function shell(r, from, to, o = {}) { // calotte de cheveux : portion de sphère un peu plus grande que la tête
  const g = new THREE.SphereGeometry(r, 26, 14, (o.a0 ?? 0) * D2R, (o.a1 ?? 360) * D2R, from * D2R, (to - from) * D2R); g.scale(o.sx || 0.97, o.sy || 1.1, o.sz || 1); if (o.tilt) g.rotateX(o.tilt * D2R); return g;
}

export const BASES = { round: 28, square: 4, hex: 6 };
export function baseShape(b, kind, r, h, o = {}) { const n = BASES[kind] || 28; const k = kind === 'square' ? Math.SQRT2 * 0.92 : 1; b.cyl(o.mat || 'wood', r * k * 0.97, r * k, h, { seg: n, at: [0, h / 2, 0], rot: [0, kind === 'square' ? 45 : kind === 'hex' ? 30 : 0, 0], color: o.color || '#a9794a', uv: 6 }); }

// Corps, tête et bras séparés : la tête hoche, un bras se lève.
export function figure(f = {}, o = {}) {
  const G = new THREE.Group(); const skin = SKIN[f.skin] || f.skin || SKIN.clair; const blush = f.blush || (f.skin === 'brun' ? '#7a3f2c' : f.skin === 'mat' ? '#b8694c' : '#dd8a72'); const W = f.build || 1; const coat = f.coat || '#4a5568'; const coat2 = f.coat2 || new THREE.Color(coat).multiplyScalar(0.72).getStyle(); const legs = f.legs || '#3a3530'; const boots = f.boots || '#2b2119';
  const low = !!o.low; const S = low ? 0.55 : 1; const sg = (n) => Math.max(6, Math.round(n * S));
  const b = new Builder({ uv: 0.12 }); const bh = o.base === false ? 0 : 0.075;
  if (bh) baseShape(b, f.base || 'round', f.baseR || 0.24, bh, { color: f.baseColor || '#b08455' });
  b.at([0, bh, 0], 0, () => {
    const skirt = f.skirt; if (!skirt) for (const s of [-1, 1]) { b.cyl('paint', 0.058 * W, 0.05 * W, 0.26, { at: [s * 0.068 * W, 0.17, 0], color: legs, seg: sg(12) }); }
    for (const s of [-1, 1]) b.ball('satin', 0.062, { at: [s * 0.07 * W, 0.035, 0.028], scale: [0.95, 0.72, 1.5], color: boots, seg: sg(12) });
    // Manteau : profil tourné, aplati d'avant en arrière
    const hem = skirt ? 0.08 : f.short ? 0.32 : 0.2; const flare = skirt ? 0.2 : f.short ? 0.135 : 0.158;
    b.lathe('paint', [[0.02, hem], [flare * 0.94, hem], [flare, hem + 0.02], [flare * 0.95, 0.36], [0.138, 0.46], [0.142, 0.56], [0.15, 0.63], [0.128, 0.695], [0.075, 0.735], [0.02, 0.745]], { seg: sg(26), scale: [W * 1.06, 1, W * 0.8], color: coat });
    if (!low) { b.box('paint', [0.012, 0.44 - (hem - 0.2), 0.012], { at: [0.006, (0.68 + hem) / 2, 0.118 * W], rot: [-3, 0, 0], color: coat2, bevel: 0.003 }); for (let i = 0; i < 3; i++) b.ball('satin', 0.0115, { at: [0.027, 0.6 - i * 0.09, 0.119 * W - i * 0.001 + (i === 2 ? 0.004 : 0)], color: f.button || '#d9c48f', seg: 8 }); for (const s of [-1, 1]) b.box('paint', [0.06, 0.012, 0.014], { at: [s * 0.078 * W, 0.42, 0.102 * W], rot: [0, s * 24, 0], color: coat2, bevel: 0.003 }); }
    if (f.apron) { const q = [[flare + 0.004, hem + 0.05], [flare * 0.95 + 0.007, 0.36], [0.146, 0.46], [0.15, 0.56]]; b.lathe('paint', q, { arc: 92, rot: [0, -46, 0], seg: sg(14), scale: [W * 1.06, 1, W * 0.8], color: f.apron }); b.lathe('paint', [[0.147, 0.455], [0.153, 0.462], [0.153, 0.484], [0.147, 0.49]], { arc: 360, seg: sg(26), scale: [W * 1.06, 1, W * 0.8], color: new THREE.Color(f.apron).multiplyScalar(0.86).getStyle() }); if (!low) for (const x of [-0.045, 0.045]) b.box('paint', [0.05, 0.05, 0.005], { at: [x * 1.2, 0.33, (flare * 0.97 + 0.004) * 0.8 * W], rot: [-4, x * 420, 0], color: new THREE.Color(f.apron).multiplyScalar(0.92).getStyle(), bevel: 0.002 }); }
    if (f.sash) b.at([0, 0, 0], 0, () => { [['#23418f', -0.013], ['#f1ece0', 0], ['#b3262b', 0.013]].forEach(([c, dx]) => b.tube('satin', [[-0.15 * W + dx, 0.66, 0.05], [-0.05 + dx, 0.6, 0.118 * W], [0.06 + dx, 0.48, 0.124 * W], [0.14 * W + dx, 0.36, 0.07]], 0.0085, { color: c, steps: 14, seg: 5 })); });
    if (f.scarf) { b.ring('wool', 0.082, 0.032, { uv01: 1, at: [0, 0.735, 0.004], rot: [90, 0, 0], scale: [1.06, 0.92, 1], color: f.scarf, rows: sg(9), seg: sg(20) }); if (!low) { b.box('wool', [0.058, 0.2, 0.022], { at: [0.052, 0.63, 0.122 * W], rot: [-6, 8, 5], color: f.scarf, bevel: 0.009 }); if (f.scarf2) for (const y of [0.56, 0.6]) b.box('wool', [0.06, 0.012, 0.025], { at: [0.05, y, 0.125 * W], rot: [-6, 8, 5], color: f.scarf2, bevel: 0.003 }); } }
    else b.cyl('satin', 0.045, 0.052, 0.08, { at: [0, 0.75, 0], color: skin, seg: sg(12) });
    const arm = (s, bend = 0) => { const y0 = 0.655, x0 = 0.145 * W; b.ball('paint', 0.0445 * (W * 0.5 + 0.5), { at: [s * x0, y0, 0], color: coat, seg: sg(12) }); b.tube('paint', [[s * x0, y0, 0], [s * (x0 + 0.045), 0.53, 0.01 + bend * 0.3], [s * (x0 + 0.03 - bend * 0.35), 0.4 + bend * 0.5, 0.05 + bend]], 0.044 * (W * 0.5 + 0.5), { color: coat, steps: low ? 5 : 9, seg: sg(10) }); b.ball('satin', 0.037, { at: [s * (x0 + 0.028 - bend * 0.35), 0.375 + bend * 0.5, 0.056 + bend], color: f.gloves || skin, seg: sg(12) }); };
    arm(-1, f.hold ? 0.07 : 0); if (o.arm === false || low || !o.live) arm(1, f.hold2 ? 0.07 : 0);
    // Accessoires, tenus ou portés
    const P = f.prop; const hx = -(0.145 * W + 0.026), hy = 0.36, hz = 0.07;
    if (P === 'bag') { b.box('leather', [0.15, 0.11, 0.07], { at: [hx - 0.02, hy - 0.1, hz], color: '#6b3b22', bevel: 0.018 }); b.ring('leather', 0.036, 0.007, { at: [hx - 0.02, hy - 0.035, hz], color: '#4a2716', arc: 180, seg: 12, rows: 5 }); b.box('satin', [0.046, 0.012, 0.004], { at: [hx - 0.02, hy - 0.1, hz + 0.037], color: '#f3efe6', bevel: 0 }); b.box('satin', [0.012, 0.046, 0.004], { at: [hx - 0.02, hy - 0.1, hz + 0.037], color: '#f3efe6', bevel: 0 }); }
    if (P === 'cane') { b.cyl('varnish', 0.0095, 0.008, 0.43, { at: [hx - 0.012, hy - 0.17, hz + 0.012], color: '#5b3a20', seg: 8 }); b.ring('varnish', 0.024, 0.0085, { at: [hx - 0.012, hy + 0.045, hz + 0.036], rot: [0, 90, 0], arc: 180, color: '#5b3a20', seg: 10, rows: 6 }); }
    if (P === 'lantern') { b.cyl('iron', 0.03, 0.036, 0.012, { at: [hx, hy - 0.13, hz + 0.01], color: '#2b2a28', seg: 10 }); b.cyl('glow', 0.024, 0.024, 0.055, { at: [hx, hy - 0.095, hz + 0.01], color: '#ffc873', seg: 10 }); b.cyl('iron', 0.008, 0.034, 0.024, { at: [hx, hy - 0.056, hz + 0.01], color: '#2b2a28', seg: 10 }); b.ring('iron', 0.018, 0.0035, { at: [hx, hy - 0.036, hz + 0.01], color: '#2b2a28', seg: 12, rows: 5 }); }
    if (P === 'folder') { b.box('card', [0.02, 0.15, 0.2], { at: [hx - 0.018, hy + 0.04, hz + 0.02], rot: [8, 0, 0], color: '#c49a5c', bevel: 0.003 }); b.box('paper', [0.012, 0.142, 0.19], { at: [hx - 0.018, hy + 0.05, hz + 0.024], rot: [8, 0, 0], color: '#f4efe2', bevel: 0.002 }); }
    if (P === 'camera') { b.box('plastic', [0.084, 0.058, 0.036], { at: [0, 0.545, 0.142 * W], color: '#201f1f', bevel: 0.007 }); b.cyl('gloss', 0.022, 0.024, 0.036, { at: [0, 0.543, 0.17 * W], rot: [90, 0, 0], color: '#141414', seg: 14 }); b.cyl('gloss', 0.015, 0.015, 0.004, { at: [0, 0.543, 0.191 * W], rot: [90, 0, 0], color: '#3d5a86', seg: 12 }); for (const s of [-1, 1]) b.tube('leather', [[s * 0.04, 0.57, 0.13], [s * 0.095, 0.68, 0.09], [s * 0.062, 0.75, 0.01]], 0.005, { color: '#3a2c20', steps: 8, seg: 5 }); }
    if (P === 'roll') b.cyl('paper', 0.02, 0.02, 0.24, { at: [hx - 0.01, hy + 0.02, hz + 0.02], rot: [68, 0, 6], color: '#efe8d6', seg: 12 });
    if (P === 'plane') { b.box('varnish', [0.034, 0.034, 0.15], { at: [hx - 0.008, hy - 0.02, hz + 0.03], color: '#b98a4f', bevel: 0.006 }); }
    if (P === 'keys') { b.ring('brass', 0.022, 0.004, { at: [hx - 0.01, hy - 0.05, hz + 0.02], color: '#d9b25f', seg: 14, rows: 5 }); for (const s of [-1, 0, 1]) b.box('brass', [0.007, 0.05, 0.004], { at: [hx - 0.01 + s * 0.012, hy - 0.092, hz + 0.02], rot: [0, 0, s * 14], color: '#d9b25f', bevel: 0.001 }); }
    if (P === 'brush') { b.cyl('varnish', 0.0055, 0.004, 0.17, { at: [hx - 0.004, hy + 0.05, hz + 0.036], rot: [28, 0, 0], color: '#c79a5a', seg: 8 }); b.cyl('fabric', 0.009, 0.001, 0.03, { at: [hx - 0.004, hy + 0.142, hz + 0.086], rot: [28, 0, 0], color: '#b7343b', seg: 8 }); }
  });
  const body = b.build(); G.add(body); G.userData.body = body;

  // Tête
  const h = new Builder({ uv: 0.12 }); const R = 0.128; const HC = f.hairC || '#5b4632';
  h.geo('satin', headGeo(R, skin, blush), {});
  h.ball('satin', 0.0255, { at: [0, -0.012, R * 0.93], scale: [0.85, 1.02, 1.1], color: new THREE.Color(skin).lerp(new THREE.Color(blush), 0.38).getStyle(), seg: sg(14) });
  for (const s of [-1, 1]) {
    h.ball('gloss', 0.0148, { at: [s * 0.043, 0.026, R * 0.862], scale: [0.86, 1.22, 0.55], color: f.eyes || '#1d1713', seg: sg(12) });
    if (!low) { h.ball('glow', 0.0038, { at: [s * 0.043 + 0.0045, 0.0335, R * 0.862 + 0.0076], color: '#fff6e6', seg: 6 }); h.capsule('satin', 0.0055, 0.024, { at: [s * 0.045, 0.066, R * 0.835], rot: [0, 0, 90 + s * (f.brow ?? -8)], color: f.browC || new THREE.Color(HC).multiplyScalar(0.8).getStyle(), seg: 6, rows: 3 }); }
    h.ball('satin', 0.026, { at: [s * R * 0.9, 0.0, -0.004], scale: [0.45, 1, 0.8], color: skin, seg: sg(10) });
  }
  if (!low && !f.beard) h.tube('satin', [[-0.026, -0.053, R * 0.815], [0, -0.0605 - (f.smile ?? 0.004), R * 0.833], [0.026, -0.053, R * 0.815]], 0.0042, { color: '#8a3b31', steps: 8, seg: 5 });
  const hair = (g, c = HC) => h.geo('paint', g, { color: c });
  switch (f.hair) {
    case 'bob': hair(shell(R * 1.1, 0, 70, { sy: 1.12, tilt: -13 })); hair(shell(R * 1.12, 30, 122, { a0: 168, a1: 204, sy: 1.1, sx: 1 })); for (const s of [-1, 1]) h.ball('paint', 0.052, { at: [s * R * 0.92, -0.028, 0.012], scale: [0.6, 1.5, 1.05], color: HC, seg: sg(14) }); break;
    case 'long': hair(shell(R * 1.09, 0, 72, { sy: 1.12, tilt: -14 })); h.lathe('paint', [[0.02, -0.2], [0.094, -0.2], [0.126, -0.08], [0.132, 0.03], [0.1, 0.09]], { scale: [1.02, 1, 0.8], at: [0, 0, -0.03], color: HC, seg: sg(20) }); break;
    case 'braid': hair(shell(R * 1.09, 0, 80, { sy: 1.1, tilt: -26 })); hair(shell(R * 1.09, 40, 112, { a0: 175, a1: 190, sy: 1.08 })); for (let i = 0; i < 5; i++) h.ball('paint', 0.034 - i * 0.003, { at: [0.09 + i * 0.006, -0.07 - i * 0.045, 0.045 + i * 0.008], scale: [1, 1.15, 0.9], color: HC, seg: sg(10) }); h.ring('satin', 0.02, 0.007, { at: [0.117, -0.262, 0.08], rot: [90, 0, 0], color: f.ribbon || '#c4413d', seg: 10, rows: 5 }); break;
    case 'updo': hair(shell(R * 1.09, 0, 82, { sy: 1.1, tilt: -28 })); hair(shell(R * 1.08, 40, 104, { a0: 180, a1: 180, sy: 1.06 })); h.ball('paint', 0.062, { at: [0, R * 0.98, -0.052], scale: [1, 0.86, 1], color: HC, seg: sg(16) }); break;
    case 'bun': hair(shell(R * 1.085, 0, 80, { sy: 1.09, tilt: -30 })); hair(shell(R * 1.08, 40, 108, { a0: 180, a1: 180, sy: 1.06 })); h.ball('paint', 0.058, { at: [0, 0.03, -R * 1.18], color: HC, seg: sg(16) }); break;
    case 'curly': for (let i = 0; i < (low ? 16 : 44); i++) { const a = i * 2.39996, k = i / (low ? 16 : 44); const th = 8 + k * 92; const x = Math.sin(th * D2R) * Math.cos(a), z = Math.sin(th * D2R) * Math.sin(a), y = Math.cos(th * D2R); if (z > 0.42 && y < 0.52) continue; h.ball('paint', 0.034, { at: [x * R * 1.02, y * R * 1.12 + 0.006, z * R * 1.0], color: HC, vary: 0.22, seg: 8, rows: 6 }); } break;
    case 'crown': hair(shell(R * 1.075, 62, 112, { a0: 172, a1: 196, sy: 1.05 })); break; // couronne de cheveux, crâne nu
    case 'bald': break;
    case 'messy': hair(shell(R * 1.07, 0, 70, { sy: 1.12, tilt: -22 })); hair(shell(R * 1.07, 40, 102, { a0: 178, a1: 184, sy: 1.06 })); for (let i = 0; i < 9; i++) { const a = i * 2.4; h.cyl('paint', 0.001, 0.022, 0.05, { at: [Math.cos(a) * 0.058, R * 1.08 + (i % 3) * 0.006, Math.sin(a) * 0.05 - 0.012], rot: [Math.sin(a) * 42, 0, -Math.cos(a) * 42], color: HC, seg: 6 }); } break;
    default: hair(shell(R * 1.07, 0, 76, { sy: 1.09, sx: 0.915, sz: 0.97, tilt: -24 })); hair(shell(R * 1.065, 40, 102, { a0: 178, a1: 184, sy: 1.05, sx: 0.915, sz: 0.97 })); for (const s of [-1, 1]) h.ball('paint', 0.034, { at: [s * R * 0.865, 0.03, 0.018], scale: [0.4, 1.35, 0.85], color: HC, seg: sg(12) });
  }
  if (f.beard) { const g = new THREE.SphereGeometry(R * 1.05, 24, 14, 200 * D2R, 140 * D2R, 88 * D2R, 72 * D2R); g.scale(0.95, 1.2, 1.04); h.geo('wool', g, { color: f.beard, at: [0, 0.006, 0.004] }); for (const s of [-1, 1]) h.capsule('wool', 0.014, 0.034, { at: [s * 0.024, -0.043, R * 0.9], rot: [0, s * 12, 90 + s * 20], color: f.beard, seg: 8 }); }
  if (f.moustache) for (const s of [-1, 1]) h.capsule('wool', 0.0125, 0.036, { at: [s * 0.024, -0.04, R * 0.89], rot: [0, s * 12, 90 + s * 16], color: f.moustache, seg: 8 });
  const HT = f.hatC || '#7b2f2a';
  if (f.hat === 'beanie') { h.lathe('wool', [[0.139, 0.036], [0.141, 0.062], [0.134, 0.11], [0.104, 0.165], [0.05, 0.196], [0.001, 0.203]], { color: HT, seg: sg(24), rot: [-10, 0, 0] }); h.ring('wool', 0.132, 0.019, { at: [0, 0.052, -0.008], rot: [80, 0, 0], color: new THREE.Color(HT).multiplyScalar(0.82).getStyle(), rows: 8, seg: sg(26) }); if (f.pom !== false) h.ball('wool', 0.036, { at: [0, 0.212, -0.034], color: f.pom || '#efe6d2', seg: sg(12) }); }
  if (f.hat === 'beret') h.ball('wool', 0.15, { at: [0.022, 0.094, -0.02], scale: [1.05, 0.4, 1.04], rot: [-10, 0, -12], color: HT, seg: sg(24) });
  if (f.hat === 'cap') { h.lathe('fabric', [[0.137, 0.05], [0.141, 0.08], [0.128, 0.135], [0.06, 0.168], [0.001, 0.172]], { color: HT, seg: sg(24), rot: [-6, 0, 0] }); h.extrude('fabric', [[-0.105, 0], [-0.08, 0.075], [0, 0.102], [0.08, 0.075], [0.105, 0]], 0.012, { at: [0, 0.062, 0.088], rot: [78, 0, 0], color: new THREE.Color(HT).multiplyScalar(0.8).getStyle() }); }
  if (f.hat === 'felt') { h.lathe('fabric', [[0.215, 0.062], [0.215, 0.07], [0.13, 0.078], [0.122, 0.165], [0.095, 0.19], [0.03, 0.18], [0.001, 0.178]], { color: HT, seg: sg(28), rot: [-7, 0, 0] }); h.cyl('satin', 0.131, 0.133, 0.026, { at: [0, 0.094, -0.012], rot: [-7, 0, 0], open: true, color: '#1f1b18', seg: sg(26) }); }
  const body2 = h.build(); const head = new THREE.Group(); head.add(body2); head.position.y = bh + 0.875; G.add(head); G.userData.head = head;
  if (f.glasses) { const g = new Builder(); for (const s of [-1, 1]) { g.ring('gloss', 0.031, 0.0042, { at: [s * 0.045, 0.025, R * 0.965], rot: [0, s * 12, 0], color: f.glasses === true ? '#2a2320' : f.glasses, rows: 6, seg: sg(22) }); if (!low) g.tube('gloss', [[s * 0.075, 0.03, R * 0.93], [s * 0.112, 0.026, 0.05], [s * R * 0.93, 0.014, -0.01]], 0.003, { color: f.glasses === true ? '#2a2320' : f.glasses, steps: 6, seg: 5 }); } g.tube('gloss', [[-0.016, 0.03, R * 1.0], [0, 0.036, R * 1.03], [0.016, 0.03, R * 1.0]], 0.0036, { color: f.glasses === true ? '#2a2320' : f.glasses, steps: 5, seg: 5 }); const gg = g.build(); head.add(gg); G.userData.glasses = gg; }
  // Bras vivant : pour remonter ses lunettes, montrer, hausser les épaules.
  if (o.live && !low && o.arm !== false) { const a = new Builder({ uv: 0.12 }); a.capsule('paint', 0.044 * (W * 0.5 + 0.5), 0.13, { at: [0, -0.075, 0], color: coat }); const up = new THREE.Group(); up.add(a.build()); const a2 = new Builder({ uv: 0.12 }); a2.capsule('paint', 0.0405 * (W * 0.5 + 0.5), 0.12, { at: [0, -0.07, 0], color: coat }); a2.ball('satin', 0.039, { at: [0, -0.158, 0], color: f.gloves || skin, seg: 14 }); const fore = new THREE.Group(); fore.add(a2.build()); fore.position.y = -0.155; up.add(fore); up.position.set(0.158 * W, bh + 0.655, 0); G.add(up); G.userData.arm = up; G.userData.fore = fore; pose(G, 0); }
  G.userData.fig = f; G.userData.bh = bh; return G;
}
// k = 0 : bras le long du corps ; k = 1 : la main au visage (il remonte ses lunettes).
export function pose(G, k) { const a = G.userData.arm, f = G.userData.fore; if (!a) return; const m = (x, y) => x + (y - x) * k; a.rotation.set(m(-0.16, -0.62) , 0, m(0.2, 0.5)); f.rotation.set(m(-0.3, -2.12), 0, m(-0.12, -0.92)); }

// Figurine par défaut, pour un personnage que l'épisode n'a pas décrit.
const SPARE = [['#5b6a7d', 'short', '#4b3a2b', 'clair'], ['#7b2f3a', 'bob', '#1d1613', 'mat'], ['#4e6a4c', 'crown', '#b8b2a6', 'rose'], ['#c98a3a', 'braid', '#7a4526', 'pale'], ['#33506b', 'messy', '#2a211a', 'brun'], ['#6a4f7d', 'updo', '#c9c2b8', 'rose'], ['#8a5a33', 'short', '#8d8478', 'clair'], ['#3a6a6a', 'long', '#5a3a22', 'mat']];
export const figFor = (i = 0) => { const [coat, hair, hairC, skin] = SPARE[((i % SPARE.length) + SPARE.length) % SPARE.length]; return { base: 'round', coat, hair, hairC, skin, scarf: SPARE[(i + 3) % SPARE.length][0] }; };

// Version légère, d'un seul tenant, pour peupler la maquette.
export function miniFigure(f, scale) { const g = figure(f, { low: true }); g.scale.setScalar(scale); g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } }); return g; }
void mat;

// Textures de matière, dessinées par calcul (bruits périodiques) : elles se répètent sans couture.
// Elles sont presque neutres : la teinte vient des couleurs de sommets, le relief est recalculé au chargement (stage/mat.js).
// Rendues une fois pour toutes par « npm run textures:3d » dans 3d/src/stage/tex/*.webp.
const TAU = Math.PI * 2;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// Bruit de valeur périodique (px × py cellules)
function noise(seed, px, py) {
  const r = rng(seed); const g = new Float32Array(px * py); for (let i = 0; i < g.length; i++) g[i] = r();
  const at = (x, y) => g[(((y % py) + py) % py) * px + (((x % px) + px) % px)];
  return (u, v) => { const x = u * px, y = v * py; const xi = Math.floor(x), yi = Math.floor(y); const fx = x - xi, fy = y - yi; const a = fx * fx * (3 - 2 * fx), b = fy * fy * (3 - 2 * fy);
    return mix(mix(at(xi, yi), at(xi + 1, yi), a), mix(at(xi, yi + 1), at(xi + 1, yi + 1), a), b); };
}
function fbm(seed, px, py, oct = 4, gain = 0.5) { const ns = Array.from({ length: oct }, (_, i) => noise(seed + i * 101, px << i, py << i)); let tot = 0; for (let i = 0, a = 1; i < oct; i++, a *= gain) tot += a; return (u, v) => { let s = 0, a = 1; for (const n of ns) { s += a * n(u, v); a *= gain; } return s / tot; }; }
// Cellules (Worley) périodiques : renvoie [distance au plus proche, au deuxième, numéro de cellule]
function cells(seed, n, m = n, jit = 1) {
  const r = rng(seed); const P = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) P.push([(i + 0.5 + (r() - 0.5) * jit) / n, (j + 0.5 + (r() - 0.5) * jit) / m, r()]);
  return (u, v) => { u -= Math.floor(u); v -= Math.floor(v); const ci = Math.floor(u * n), cj = Math.floor(v * m); let d1 = 9, d2 = 9, id = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = ci + di, jj = cj + dj; const p = P[(((jj % m) + m) % m) * n + (((ii % n) + n) % n)]; const wx = Math.floor(ii / n), wy = Math.floor(jj / m); const dx = (p[0] + wx - u) * n, dy = (p[1] + wy - v) * m; const d = Math.hypot(dx, dy); if (d < d1) { d2 = d1; d1 = d; id = p[2]; } else if (d < d2) d2 = d; }
    return [d1, d2, id]; };
}
const col = (r, g, b) => [r, g, b];
const lerp3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

const GEN = {
  // Bois raboté : veines longues, cernes, quelques nœuds. Fil dans le sens U.
  wood: { size: 1024, make() {
    const warp = fbm(11, 2, 5, 4), fine = fbm(23, 6, 180, 2), pore = fbm(31, 24, 420, 2), tone = fbm(41, 2, 4, 3); const r = rng(5);
    const knots = Array.from({ length: 3 }, () => [r(), r(), 0.018 + r() * 0.02]);
    return (u, v) => {
      let k = 0, dist = 0; for (const [ku, kv, kr] of knots) { let dx = Math.abs(u - ku); dx = Math.min(dx, 1 - dx); let dy = Math.abs(v - kv); dy = Math.min(dy, 1 - dy); const d = Math.hypot(dx * 0.42, dy) / kr; k = Math.max(k, smooth(1.2, 0.55, d)); dist += Math.exp(-d * d * 0.16) * 0.12; }
      const w = v * 9 + warp(u, v) * 2.4 + dist * 7; const ring = 0.5 + 0.5 * Math.cos(w * TAU * 0.9); const g = Math.pow(ring, 2.2);
      const f = fine(u, v), p = smooth(0.62, 0.8, pore(u, v));
      let t = 0.35 + 0.34 * g + 0.26 * (f - 0.5) + 0.24 * (tone(u, v) - 0.5); t = clamp(t);
      let c = lerp3([0.94, 0.86, 0.75], [0.66, 0.53, 0.4], t); const dark = 1 - p * 0.2 - k * 0.3; c = c.map((x) => x * dark); return c;
    };
  } },
  // Plancher : cinq lames par motif, joints sombres, usure.
  planks: { size: 1024, make() {
    const W = 5; const warp = fbm(61, 2, 20, 3), fine = fbm(67, 5, 220, 2), wear = fbm(71, 5, 5, 4), r = rng(77); const B = Array.from({ length: W }, () => ({ off: r(), tone: r(), cut: r(), s: r() * 40 }));
    return (u, v) => {
      const b = Math.floor(v * W); const P = B[b]; const vv = v * W - b; const uu = u + P.off; const edge = Math.min(vv, 1 - vv); let du = Math.abs(((u - P.cut) % 1 + 1) % 1); du = Math.min(du, 1 - du);
      const gap = Math.max(smooth(0.022, 0.006, edge), smooth(0.0028, 0.0009, du)); const nail = smooth(0.0042, 0.002, Math.hypot(du - 0.012, (Math.abs(vv - 0.5) - 0.28) * 0.2));
      const w = vv * 2.6 + warp(uu, v) * 3 + P.s; const g = Math.pow(0.5 + 0.5 * Math.cos(w * TAU), 2); const we = wear(u, v);
      const t = clamp(0.28 + 0.3 * g + 0.3 * (fine(uu, v) - 0.5) + 0.36 * (P.tone - 0.5) + 0.3 * (we - 0.5)); let c = lerp3([0.9, 0.82, 0.72], [0.58, 0.47, 0.37], t);
      const bevel = 1 - smooth(0.09, 0.0, edge) * 0.16; const d = bevel * (1 - gap * 0.82) * (1 - nail * 0.6); return c.map((x) => x * d);
    };
  } },
  // Enduit à la chaux : grands nuages, grain fin, traces de lisseuse.
  plaster: { size: 512, make() { const big = fbm(81, 3, 3, 4), fine = fbm(83, 48, 48, 3), trow = fbm(87, 6, 14, 3); const cr = cells(89, 5, 5);
    return (u, v) => { const x = 0.84 + 0.13 * (big(u, v) - 0.5) + 0.16 * (fine(u, v) - 0.5) + 0.1 * (trow(u + big(u, v) * 0.06, v) - 0.5); const [a, b] = cr(u + (big(u, v) - 0.5) * 0.1, v + (fine(u, v) - 0.5) * 0.02); const crack = smooth(0.018, 0.0, b - a) * smooth(0.52, 0.62, big(v, u)) * 0.24; const y = clamp(x - crack); return [y, y * 0.985, y * 0.955]; }; } },
  // Papier et carton : fibres légères.
  paper: { size: 512, make() { const a = fbm(91, 6, 6, 4), f = fbm(93, 90, 90, 2), h = fbm(95, 120, 18, 2), r = rng(97); const spots = Array.from({ length: 60 }, () => [r(), r(), 0.0012 + r() * 0.0022]);
    return (u, v) => { let x = 0.93 + 0.07 * (a(u, v) - 0.5) + 0.07 * (f(u, v) - 0.5) + 0.05 * (h(u, v) - 0.5); for (const [su, sv, s] of spots) { const d = Math.hypot(u - su, v - sv); if (d < s * 1.6) x -= 0.09 * smooth(s * 1.6, s * 0.5, d); } x = clamp(x); return [x, x * 0.992, x * 0.97]; }; } },
  // Liège du tableau
  cork: { size: 512, make() { const c = cells(101, 34, 34), d = cells(103, 15, 15), f = fbm(107, 40, 40, 3), b = fbm(109, 4, 4, 3);
    return (u, v) => { const [a1, a2, id] = c(u, v); const [b1, b2, id2] = d(u + 0.01 * f(u, v), v); let t = 0.62 + 0.26 * (id - 0.5) + 0.22 * (f(u, v) - 0.5) + 0.14 * (b(u, v) - 0.5) - 0.18 * smooth(0.16, 0.0, a2 - a1); const dark = id2 > 0.8 ? smooth(0.42, 0.2, b1) * 0.42 : 0; t = clamp(t - dark); return lerp3([0.36, 0.22, 0.12], [0.93, 0.74, 0.52], t); }; } },
  // Métal peint ou brossé : rayures fines, points d'usure.
  metal: { size: 512, make() { const s1 = fbm(121, 4, 260, 2), s2 = fbm(123, 200, 6, 2), b = fbm(127, 5, 5, 4), c = cells(129, 22, 22);
    return (u, v) => { const [d, , id] = c(u, v); const pit = id > 0.86 ? smooth(0.16, 0.05, d) * 0.3 : 0; const x = clamp(0.8 + 0.12 * (s1(u, v) - 0.5) + 0.06 * (s2(u, v) - 0.5) + 0.2 * (b(u, v) - 0.5) - pit); return [x, x, x]; }; } },
  // Tissage
  fabric: { size: 256, make() { const f = fbm(131, 32, 32, 2), b = fbm(133, 4, 4, 3); const N = 32;
    return (u, v) => { const x = u * N, y = v * N; const i = Math.floor(x), j = Math.floor(y); const over = (i + j) % 2 === 0; const a = Math.abs((over ? x - i : y - j) - 0.5) * 2; const e = Math.abs((over ? y - j : x - i) - 0.5) * 2; let t = (1 - a * a) * 0.72 + (1 - e * e * e) * 0.28; t = 0.55 + 0.42 * t + 0.12 * (f(u, v) - 0.5) + 0.1 * (b(u, v) - 0.5); t = clamp(t); return [t, t, t]; }; } },
  // Moellons jointoyés
  stone: { size: 512, make() { const c = cells(141, 7, 10, 0.78), f = fbm(143, 24, 24, 4), b = fbm(147, 5, 5, 3);
    return (u, v) => { const [a, b2, id] = c(u + (f(u, v) - 0.5) * 0.03, v + (f(v, u) - 0.5) * 0.02); const j = smooth(0.13, 0.03, b2 - a); let t = 0.7 + 0.3 * (id - 0.5) + 0.3 * (f(u, v) - 0.5) + 0.12 * (b(u, v) - 0.5); t = mix(t, 0.9, j * 0.55) * (1 - j * 0.24); t = clamp(t); return [t, t * 0.965, t * 0.9]; }; } },
  // Petites tuiles plates (10 × 12 par motif)
  tiles: { size: 512, make() { const r = rng(151); const N = 10, M = 12; const T = Array.from({ length: N * M }, () => r()); const f = fbm(153, 30, 30, 3);
    return (u, v) => { const j = Math.floor(v * M); const x = u * N + (j % 2) * 0.5; const i = ((Math.floor(x) % N) + N) % N; const fx = x - Math.floor(x), fy = v * M - j; const id = T[j * N + i]; const gap = Math.max(smooth(0.09, 0.02, Math.min(fx, 1 - fx)), smooth(0.2, 0.0, fy) * 0.95); const round = smooth(0.62, 1.0, fy) * 0.0; let t = 0.74 + 0.32 * (id - 0.5) + 0.2 * (f(u, v) - 0.5) + 0.16 * (fy - 0.5); t = clamp(t * (1 - gap * 0.62) - round); return [t, t * 0.97, t * 0.94]; }; } },
  // Neige tassée
  snow: { size: 256, make() { const a = fbm(161, 5, 5, 4), f = fbm(163, 60, 60, 2); return (u, v) => { const x = clamp(0.93 + 0.1 * (a(u, v) - 0.5) + 0.1 * (f(u, v) - 0.5)); return [x * 0.985, x * 0.995, x]; }; } },
  // Cuir du sous-main
  leather: { size: 512, make() { const c = cells(171, 46, 46), b = fbm(173, 4, 4, 4), f = fbm(177, 60, 60, 2);
    return (u, v) => { const [a, a2] = c(u, v); const t = clamp(0.62 + 0.3 * smooth(0.0, 0.22, a2 - a) * 0.8 - 0.08 + 0.2 * (b(u, v) - 0.5) + 0.08 * (f(u, v) - 0.5)); return [t, t, t]; }; } }
};

export function names() { return Object.keys(GEN); }
export function draw(name) {
  const g = GEN[name]; const n = g.size; const f = g.make(); const cv = document.createElement('canvas'); cv.width = cv.height = n; const cx = cv.getContext('2d'); const im = cx.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = f((x + 0.5) / n, (y + 0.5) / n); const i = (y * n + x) * 4; im.data[i] = clamp(c[0]) * 255; im.data[i + 1] = clamp(c[1]) * 255; im.data[i + 2] = clamp(c[2]) * 255; im.data[i + 3] = 255; }
  cx.putImageData(im, 0, 0); return cv;
}
void col;

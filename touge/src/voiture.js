// Une voiture en volume, vue sous l'angle qu'on veut, à partir de sa silhouette (donnees/silhouettes.js, en mètres).
// Chaque contour de profil est étiré en largeur. On garde les faces tournées vers nous, plus ou moins claires selon la lumière, et on les peint de la plus lointaine à la plus proche.
// Le résultat est une liste de tracés. Les mêmes servent à l'écran (SVG), à l'image du podium (canevas) et aux icônes.
// Repère des tracés : 100 unités par mètre ; (0, 0) est le point du sol au milieu de la voiture ; vers le haut en négatif.
import { SILHOUETTES } from '../donnees/silhouettes.js';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { ENGINS } from '../donnees/engins.js';
import { voitureDe } from './jeu.js';
import { ecrire } from './lettres.js';

const { abs, atan2, cos, hypot, max, min, sin, PI } = Math; const RAD = PI / 180; const U = 100;

// Les angles de vue : [cap, plongée], en degrés.
//   cap     : vers où roule la voiture. 0 : vers la droite ; 90 : elle s'éloigne ; 180 : vers la gauche ; négatif : elle vient vers nous
//   plongée : de combien on la regarde d'en haut
export const PLONGEE = 28; export const GARAGE = [-33, 17]; export const ROUTE = [24, PLONGEE];

// ---------- Couleurs ----------
const NOIR = '#1b1e23'; const VITRE = '#1d2530'; const CIEL = '#a9c0d3'; const TEINTES = { noir: NOIR, blanc: '#eceef0', rouge: '#e0242b', or: '#d9a72c', chrome: '#c9ced4' };
const rvb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const melange = (a, b, t) => { const [x, y] = [rvb(a), rvb(b)]; return `#${x.map((v, i) => Math.round(v + (y[i] - v) * max(0, min(1, t))).toString(16).padStart(2, '0')).join('')}`; };
// La même couleur, plus à l'ombre (clarté < 1) ou plus au soleil (> 1).
export const eclairer = (c, clarte) => (clarte < 1 ? melange(c, '#12152b', (1 - clarte) * 0.95) : melange(c, '#fffaf0', (clarte - 1) * 1.6));

// ---------- Contours ----------
// Remplace chaque angle arrondi par quelques petits segments.
function aplatir(points) {
  const l = []; const N = points.length;
  points.forEach(([x, h, r = 0], i) => {
    const vers = (q) => { const d = hypot(q[0] - x, q[1] - h) || 1; const t = min(r, d / 2) / d; return [x + (q[0] - x) * t, h + (q[1] - h) * t]; };
    const n = r > 0.15 ? 6 : r > 0.05 ? 3 : r ? 2 : 0; if (!n) { l.push([x, h]); return; }
    const a = vers(points[(i + N - 1) % N]); const b = vers(points[(i + 1) % N]);
    for (let k = 0; k <= n; k++) { const t = k / n; const u = 1 - t; l.push([u * u * a[0] + 2 * u * t * x + t * t * b[0], u * u * a[1] + 2 * u * t * h + t * t * b[1]]); }
  });
  return l;
}
// La partie d'un contour où f(x, h) est négatif ou nul.
function garder(points, f) {
  const l = [];
  points.forEach((p, i) => { const q = points[(i + 1) % points.length]; const [a, b] = [f(...p), f(...q)]; if (a <= 0) l.push(p); if (a * b < 0) { const t = a / (a - b); l.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } });
  return l;
}
// Pose un dessin plat (des M, L, C et Z, en coordonnées absolues) sur la voiture : `f` dit où va chaque point.
const decalquer = (d, f) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, u, v) => f(Number(u), Number(v)).map((z) => Math.round(z * 10) / 10).join(' '));
const bornes = (l, i) => { const v = l.map((p) => p[i]); return [min(...v), max(...v)]; };

// ---------- La caméra ----------
function camera(cap, plongee) {
  // Une voiture qui roule vers la gauche est le reflet d'une voiture qui roule vers la droite ; seule la lumière ne se retourne pas.
  const miroir = cos(cap * RAD) < 0 ? -1 : 1; const c = (miroir < 0 ? 180 - cap : cap) * RAD; const [sc, cc, sp, cp] = [sin(c), cos(c), sin(plongee * RAD), cos(plongee * RAD)];
  return {
    arriere: sc > 0, miroir, // on voit l'arrière ; sinon, l'avant
    lire: sc * miroir > 0 ? -1 : 1, // dans quel sens va y quand on lit de gauche à droite
    point: (x, y, h) => [miroir * (x * cc - y * sc) * U, -((x * sc + y * cc) * sp + h * cp) * U],
    loin: (x) => x * sc,
    vue: (nx, ny, nh) => nh * sp - (nx * sc + ny * cc) * cp,
    // Le soleil est haut, à gauche : le dessus est clair, ce qui regarde à droite est dans l'ombre.
    clarte: (nx, ny, nh) => 0.83 + 0.25 * max(0, nh) - 0.2 * miroir * (nx * cc - ny * sc) + 0.03 * (nx * sc + ny * cc)
  };
}

// { boite: { x, y, l, h }, ombre, pieces } ; une pièce : { d, c, b } une face, c 'caisse' ou une couleur, b sa clarté ; { d, v } un voile ; { d, t, l } un trait.
const faits = {};
// Ce qu'une voiture porte : son autocollant, sa plaque, et ses phares, levés ou non quand ils sont escamotables.
function dessin(id, [cap, plongee], phares) {
  if (ENGINS[id]) return (faits[`${id}|${cap}|${plongee}`] ||= construire(ENGINS[id], cap, plongee, {}));
  const v = voitureDe(id); const modele = v.silhouette || v.id; const leves = !v.escamotables || phares; const cle = `${modele}|${cap}|${plongee}|${v.autocollant}|${v.plaque}|${leves}`;
  return (faits[cle] ||= construire(SILHOUETTES[modele], cap, plongee, { autocollant: AUTOCOLLANTS.find((a) => a.id === v.autocollant), texte: v.plaque, leves }));
}
function construire(s, cap, plongee, { autocollant, texte, leves }) {
  const cam = camera(cap, plongee); const boite = [1e9, 1e9, -1e9, -1e9]; const pieces = []; const poser = (...l) => pieces.push(...l);
  const caisse = aplatir(s.caisse); const [x0, x1] = bornes(caisse, 0); const centre = (x0 + x1) / 2;
  const P = (x, y, h) => { const p = cam.point(x - centre, y, h); boite[0] = min(boite[0], p[0]); boite[1] = min(boite[1], p[1]); boite[2] = max(boite[2], p[0]); boite[3] = max(boite[3], p[1]); return p; };
  const n = (z) => Math.round(z * 10) / 10; const suite = (l) => l.map((p) => `${n(p[0])} ${n(p[1])}`).join('L'); const plein = (l) => `M${suite(l)}Z`; const ligne = (l) => `M${suite(l)}`;
  // Un disque, d'après son centre et deux rayons perpendiculaires, déjà projetés.
  const rond = (o, a, b) => { const k = 0.5523; const [u, w] = [[a[0] - o[0], a[1] - o[1]], [b[0] - o[0], b[1] - o[1]]]; const q = (i, j) => `${n(o[0] + u[0] * i + w[0] * j)} ${n(o[1] + u[1] * i + w[1] * j)}`; return `M${q(1, 0)}C${q(1, k)} ${q(k, 1)} ${q(0, 1)}C${q(-k, 1)} ${q(-1, k)} ${q(-1, 0)}C${q(-1, -k)} ${q(-k, -1)} ${q(0, -1)}C${q(k, -1)} ${q(1, -k)} ${q(1, 0)}Z`; };

  // ---------- Le volume ----------
  const faite = bornes(caisse, 1)[1]; const W = (s.largeur || 1.7) / 2; const coins = s.coins ?? 0.1; const fuite = 0.25 + coins * 1.6; const saillie = s.saillie ?? 0.12;
  const ceinture = s.ceinture ?? (s.cabriolet ? faite : bornes(s.vitres.flat(), 1)[0] - 0.01); const toit = W * (s.toit ?? 0.76);
  // Jusqu'où va la carrosserie de chaque côté : elle se resserre aux deux bouts, un peu vers le bas, et beaucoup vers le toit.
  const bout = (x) => coins * max(0, 1 - (x - x0) / fuite, 1 - (x1 - x) / fuite); const large = (x, h) => W - bout(x) - max(0, 0.34 - h) * 0.3;
  const cabine = (x, h) => { const k = (h - ceinture) / (faite - ceinture || 1); return (W - 0.05) * (1 - k) + toit * k - bout(x) * 0.6; }; const demi = (x, h) => (h > ceinture ? cabine(x, h) : large(x, h));
  // Où sont la face avant (sens 1) et la face arrière (-1) à une hauteur donnée.
  const pied = { 1: min(...caisse.filter((p) => p[0] > x1 - 0.3).map((p) => p[1])) + 1e-3, [-1]: min(...caisse.filter((p) => p[0] < x0 + 0.3).map((p) => p[1])) + 1e-3 };
  const xFace = (sens, haut) => { const h = max(haut, pied[sens]); let x = null; caisse.forEach((p, i) => { const q = caisse[(i + 1) % caisse.length]; if ((p[1] - h) * (q[1] - h) <= 0 && p[1] !== q[1]) { const z = p[0] + ((q[0] - p[0]) * (h - p[1])) / (q[1] - p[1]); if (x === null || (z - x) * sens > 0) x = z; } }); return x ?? (sens > 0 ? x1 : x0); };
  // La hauteur du dessus de la caisse à l'endroit x, sans l'habitacle.
  const dessusEn = (x) => { let h = 0; caisse.forEach((p, i) => { const q = caisse[(i + 1) % caisse.length]; if ((p[0] - x) * (q[0] - x) <= 0 && p[0] !== q[0]) h = max(h, p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])); }); return min(h, ceinture); };

  // Un contour étiré en largeur : ses bandes visibles, chacune avec sa clarté. Les petits segments de même pente se rassemblent.
  function bandes(contour, pres, loin) {
    const l = []; let g = null;
    contour.forEach((p, i) => {
      const q = contour[(i + 1) % contour.length]; const d = hypot(q[0] - p[0], q[1] - p[1]); if (d < 1e-4) return; const [nx, nh] = [(p[1] - q[1]) / d, (q[0] - p[0]) / d];
      if (cam.vue(nx, 0, nh) < 0.02) { g = null; return; } const pente = atan2(nh, nx);
      if (g && abs(pente - g.pente) < 0.13) g.points.push(q); else l.push((g = { pente, points: [p, q], nx, nh }));
    });
    return l.map((b) => ({ nh: b.nh, x: bornes(b.points, 0), h: bornes(b.points, 1)[1], b: cam.clarte(b.nx, 0, b.nh), points: b.points, d: plein([...b.points.map(([x, h]) => P(x, pres(x, h), h)), ...[...b.points].reverse().map(([x, h]) => P(x, loin(x, h), h))]) }));
  }
  const flanc = (incline = 0, tourne = 0) => cam.clarte(tourne, -1, incline); // la clarté du côté tourné vers nous
  const parDistance = (a, b) => cam.loin(b.x[0] + b.x[1]) - cam.loin(a.x[0] + a.x[1]);
  // Une pièce simple, de y0 (vers nous) à y1 : ses bandes, puis son bout.
  const bloc = (forme, y0, y1, c, clair = 0) => { const f = aplatir(forme); return [...bandes(f, () => y0, () => y1).sort(parDistance).map((b) => ({ d: b.d, c, b: b.b + clair })), { d: plein(f.map(([x, h]) => P(x, y0, h))), c, b: flanc() + clair }]; };

  // ---------- Les dessus : capot, vitres, toit, coffre ----------
  const teinteA = (h) => (s.haut && h >= s.haut[0] ? TEINTES[s.haut[1]] : s.bas && h < s.bas ? NOIR : 'caisse');
  const corps = garder(caisse, (x, h) => h - ceinture); const habitacle = faite > ceinture + 0.02 ? garder(caisse, (x, h) => ceinture - h) : [];
  const dessus = bandes(corps, (x, h) => -large(x, h), large).map((b) => ({ ...b, plateau: habitacle.length > 0 && b.points.every((p) => abs(p[1] - ceinture) < 1e-6) }));
  const couches = [...dessus.filter((b) => !b.plateau), ...bandes(habitacle, (x, h) => -cabine(x, h), cabine).map((b) => ({ ...b, cabine: true }))].map((b) => ({ ...b, pieces: [{ d: b.d, c: teinteA((b.points[0][1] + b.points[b.points.length - 1][1]) / 2), b: b.b }] })).sort(parDistance);
  // Pose quelque chose sur la carrosserie, à l'endroit x : juste après la bande qui le porte.
  function surLeDessus(l, x) { let i = -1; let h = -1; couches.forEach((b, k) => { if (b.x[0] <= x && b.x[1] >= x && b.h >= h) { i = k; h = b.h; } }); if (i < 0) i = cam.arriere === x < centre ? couches.length - 1 : 0; couches[i].pieces.push(...l); }
  // Le pare-brise et la lunette : la partie en pente du contour, de chaque côté du toit.
  const glaces = {};
  function verre(sens) {
    const reglage = sens > 0 ? s.parebrise : s.lunette; const [bas, haut] = reglage || [ceinture + 0.05, faite - 0.07]; const bords = sens > 0 ? [...habitacle].reverse() : habitacle; const l = [];
    for (let i = 0; i < bords.length - 1; i++) { const [p, q] = [bords[i], bords[i + 1]]; if (abs(q[1] - p[1]) < abs(q[0] - p[0]) * 0.2 && p[1] > bas) break; const g = garder(garder([p, q, q], (x, h) => bas - h), (x, h) => h - haut); if (g.length > 1) l.push(g[0], g[1]); if (q[1] > haut) break; }
    if (l.length < 2) return; const [a, b] = [l[0], l[l.length - 1]]; glaces[sens] = [a, b]; const d = hypot(b[0] - a[0], b[1] - a[1]); const [nx, nh] = [(sens * (b[1] - a[1])) / d, abs(b[0] - a[0]) / d]; if (cam.vue(nx, 0, nh) < 0.03) { glaces[sens] = null; return; }
    const bord = ([x, h]) => cabine(x, h) - 0.09; const eclat = (y) => plein([P(a[0], y, a[1]), P(a[0], y + 0.17, a[1]), P(b[0], y + 0.42, b[1]), P(b[0], y + 0.25, b[1])]);
    const posees = [{ d: plein([...l.map((p) => P(p[0], -bord(p), p[1])), ...[...l].reverse().map((p) => P(p[0], bord(p), p[1]))]), c: melange(VITRE, CIEL, 0.08 + 0.42 * nh), b: 1 }, { d: eclat(-0.42) + eclat(-0.12), v: 'rgba(255,255,255,.26)' }];
    // À poser après toutes les bandes de l'habitacle qu'il recouvre.
    const milieu = (a[0] + b[0]) / 2; let i = -1; couches.forEach((c, k) => { if (c.cabine && c.x[1] >= min(a[0], b[0]) - 0.01 && c.x[0] <= max(a[0], b[0]) + 0.01 && (sens > 0 ? c.x[1] > milieu : c.x[0] < milieu)) i = k; }); if (i < 0) surLeDessus(posees, milieu); else couches[i].pieces.push(...posees);
  }
  if (!s.cabriolet) { verre(1); verre(-1); }
  if (s.bandes) for (const b of couches) if (b.nh > 0.45) b.pieces.splice(1, 0, { l: 3.4, d: s.bandes.l.map(([y0, y1]) => plein([...b.points.map(([x, h]) => P(x, y0, h)), ...[...b.points].reverse().map(([x, h]) => P(x, y1, h))])).join(''), c: TEINTES[s.bandes.c], b: b.b });

  // ---------- Ce qui dépasse du dessus ----------
  const milieuDe = (f) => { const [a, b] = bornes(f, 0); return (a + b) / 2; };
  // La face avant d'une pièce du capot : la bouche de la prise d'air, ou le phare qui se lève.
  const devantDe = (f, y0, y1, c) => { const [a, b] = f.slice(-2); return cam.arriere ? [] : [{ d: plein([P(a[0] + 0.01, y0, a[1] - 0.03), P(a[0] + 0.01, y1, a[1] - 0.03), P(b[0] + 0.01, y1, b[1] + 0.03), P(b[0] + 0.01, y0, b[1] + 0.03)]), c, b: 1 }]; };
  if (s.prise) surLeDessus([...bloc(s.prise, -0.3, 0.3, 'caisse'), ...devantDe(s.prise, -0.26, 0.26, NOIR)], milieuDe(s.prise));
  if (s.escamotables && !leves) for (const y of [0.34, -0.62]) { const [a, b] = bornes(s.escamotables, 0); surLeDessus([{ d: plein([[a, y], [b, y], [b, y + 0.28], [a, y + 0.28]].map(([x, z]) => P(x, z, dessusEn(x) + 0.004))), t: 'rgba(10,12,24,.5)', l: 2 }], (a + b) / 2); }
  if (s.escamotables && leves) for (const y of [0.32, -0.64]) surLeDessus([...bloc(s.escamotables, y, y + 0.32, 'caisse'), ...devantDe(s.escamotables, y + 0.03, y + 0.29, '#fff3cf')], milieuDe(s.escamotables));
  if (s.benne) { const [a, b] = s.benne; const l = W - 0.13; const fond = (x, y, h = 0) => P(x, y, dessusEn(x) + 0.004 - h); const la = (a + b) / 2; surLeDessus([{ d: plein([fond(a, -l), fond(b, -l), fond(b, l), fond(a, l)]), c: '#22252c', b: 1 }, { d: plein([fond(a, l), fond(b, l), fond(b, l, 0.1), fond(a, l, 0.1)]), c: '#3a3f49', b: 1 }], la); }
  if (autocollant) { // sur le capot : le haut du dessin est toujours loin de nous
    const debut = Math.max(...habitacle.map((p) => p[0]), s.cabriolet ? s.cabriolet.parebrise[0][0] : 0); const T = min(0.72, x1 - debut - 0.42); const la = (debut + x1) / 2 - 0.04;
    if (T > 0.2) surLeDessus(autocollant.traces.map((t) => ({ d: decalquer(t.d, (u, v) => { const x = la + (cam.arriere ? -1 : 1) * (v - 12) * (T / 24); return P(x, cam.lire * (u - 12) * (T / 24), dessusEn(x) + 0.012); }), c: t.fond, b: 1, l: 0.4 })), la);
  }
  if (s.cabriolet) {
    const { parebrise: [bas, haut], capote, siege, casque } = s.cabriolet; const fond = [bornes(capote, 0)[1] - 0.05, bas[0] - 0.04]; surLeDessus([{ d: plein([[fond[0], -W * 0.74], [fond[1], -W * 0.74], [fond[1], W * 0.74], [fond[0], W * 0.74]].map(([x, y]) => P(x, y, dessusEn(x) + 0.004))), c: '#2a2e36', b: 1 }], milieuDe(siege)); surLeDessus(bloc(capote, -W * 0.78, W * 0.78, NOIR, 0.1), milieuDe(capote));
    const pilote = [{ d: rond(P(casque[0], -0.36, casque[1]), P(casque[0] + casque[2] * cos(cap * RAD), -0.36, casque[1]), P(casque[0], -0.36, casque[1] + casque[2])), c: '#f2f3f4', b: 1 }, { d: plein([[-0.04, 0.06], [0.14, 0.05], [0.15, -0.05], [-0.02, -0.05]].map(([a, h]) => P(casque[0] + a, -0.46, casque[1] + h))), c: NOIR, b: 1 }];
    const sieges = [0.36, -0.36].flatMap((y) => [...bloc(siege, y - 0.2, y + 0.2, NOIR, 0.16), ...(y < 0 ? pilote : [])]); const l = W * 0.76; const cadre = [P(bas[0], -l, bas[1]), P(haut[0], -l * 0.86, haut[1]), P(haut[0], l * 0.86, haut[1]), P(bas[0], l, bas[1])]; const vitre = [{ d: plein(cadre), v: 'rgba(150,178,200,.62)' }, { d: ligne(cadre), t: NOIR, l: 5 }];
    surLeDessus(cam.arriere ? [...vitre, ...sieges] : [...sieges, ...vitre], milieuDe(siege));
  }
  if (s.aileron) { // d'abord les pieds, puis les planches
    const planche = (f) => { const [a, b] = bornes(f, 1); return b - a < 0.13; }; const x = max(milieuDe(s.aileron[0]), x0 + 0.02);
    for (const f of s.aileron) if (!planche(f)) surLeDessus([...bloc(f, W * 0.55, W * 0.62, 'caisse', -0.1), ...bloc(f, -W * 0.62, -W * 0.55, 'caisse', -0.1)], x);
    for (const f of [...s.aileron].reverse()) if (planche(f)) surLeDessus(bloc(f, -W * 0.93, W * 0.93, 'caisse'), x);
  }

  // ---------- Dessous, roues du fond, ailes du fond ----------
  const deborde = (x) => ((s.ailes || []).some((f) => { const [a, b] = bornes(f, 0); return x > a && x < b; }) ? saillie : 0);
  const disque = (x, y, h, r) => rond(P(x, y, h), P(x + r, y, h), P(x, y, h + r));
  const aile = (cote) => (s.ailes || []).flatMap((f) => bloc(f, cote > 0 ? W - 0.24 : -W - saillie, cote > 0 ? W + saillie : -W + 0.28, 'caisse'));
  poser({ d: plein([[x0 + 0.25, -W + 0.1], [x1 - 0.25, -W + 0.1], [x1 - 0.25, W - 0.1], [x0 + 0.25, W - 0.1]].map(([x, y]) => P(x, y, 0.16))), c: '#0d0f12', b: 1 });
  poser({ d: s.roues.map(([x, r]) => disque(x, W + deborde(x) - 0.02, r, r) + disque(x, W + deborde(x) - 0.22, r, r)).join(''), c: '#14161a', b: 1 }, ...aile(1));

  // ---------- La carrosserie ----------
  poser(...dessus.filter((b) => b.plateau).map((b) => ({ d: b.d, c: 'caisse', b: b.b - 0.12 }))); for (const c of couches) poser(...c.pieces);
  if (s.galerie) for (const y of [0.88, -0.88]) poser({ d: ligne(s.galerie.map(([x, h]) => P(x, y * toit, h))), t: NOIR, l: 4.5 });
  const cote = (x, h, e = 0.004) => P(x, -demi(x, h) - e, h); const surCote = (f) => plein(aplatir(f).map(([x, h]) => cote(x, h)));
  // Le flanc, en trois pans : les deux bouts tournent un peu. Puis l'habitacle, qui penche vers l'intérieur.
  const pan = (l, b, c = 'caisse') => { if (l.length > 2) poser({ d: plein(l.map(([x, h]) => P(x, -demi(x, h), h))), c, b }); }; const tour = (coins / fuite) * 1.6;
  pan(corps, flanc()); pan(garder(corps, (x) => x - x0 - fuite), flanc(0, -tour)); pan(garder(corps, (x) => x1 - fuite - x), flanc(0, tour)); if (s.bas) pan(garder(corps, (x, h) => h - s.bas), flanc(), NOIR);
  if (habitacle.length) { const b = flanc((W - 0.05 - toit) / (faite - ceinture)); const l = habitacle.map(([x, h]) => [x, max(h, ceinture + 1e-5)]); pan(l, b); if (s.haut) pan(garder(l, (x, h) => s.haut[0] - h), b + 0.02, TEINTES[s.haut[1]]); }
  // Le reflet du ciel court sous les vitres ; le bas de caisse est dans l'ombre.
  const xs = Array.from({ length: 15 }, (_, i) => x0 + 0.14 + ((x1 - x0 - 0.36) * i) / 14); poser({ d: plein([...xs.map((x) => cote(x, dessusEn(x) - 0.035)), ...[...xs].reverse().map((x) => cote(x, dessusEn(x) - 0.035 - 0.085 * min(1, (x - x0) / 0.5, (x1 - x) / 0.6)))]), v: 'rgba(255,255,255,.3)' });
  const bas = garder(corps, (x, h) => h - 0.36); if (bas.length > 2) poser({ d: plein(bas.map(([x, h]) => cote(x, h))), v: 'rgba(12,15,32,.26)' });

  // ---------- Les détails du flanc ----------
  if (!s.cabriolet) for (const f of s.vitres) {
    const v = aplatir(f); poser({ d: plein(v.map(([x, h]) => cote(x, h))), c: melange(VITRE, CIEL, 0.16), b: 1 }); const [a, b] = bornes(v, 0); const base = bornes(v, 1)[0];
    for (const [i, l] of [[0.34, 0.16], [0.66, 0.06]]) { const x = a + (b - a) * i; const e = garder(garder(v, (z, h) => x + (h - base) * 0.7 - z), (z, h) => z - x - l - (h - base) * 0.7); if (e.length > 2) poser({ d: plein(e.map(([z, h]) => cote(z, h, 0.006))), v: 'rgba(255,255,255,.3)' }); }
  }
  for (const cle of ['noir', 'blanc', 'rouge']) if (s[cle]) poser({ d: s[cle].map(surCote).join(''), c: TEINTES[cle], b: cle === 'noir' ? 1 : flanc() + 0.08 });
  if (s.traits) poser({ d: s.traits.map((l) => ligne(l.map(([x, h]) => cote(x, h)))).join(''), t: 'rgba(10,12,24,.42)', l: 2.2 });
  if (s.marchepied) poser(...bloc([[s.marchepied[0], 0.27], [s.marchepied[0], 0.33], [s.marchepied[1], 0.33], [s.marchepied[1], 0.27]], -W - saillie, -W + 0.04, NOIR, 0.12));
  poser(...aile(-1)); if (s.ouie) poser({ d: plein(aplatir(s.ouie).map(([x, h]) => P(x, -W - saillie - 0.005, h))), c: NOIR, b: 1 });
  // Les passages de roue, puis les roues.
  const arche = (x, r, y, large2) => plein(garder(Array.from({ length: 25 }, (_, i) => { const a = (PI * (i - 3)) / 18; return [x + large2 * cos(a), r + large2 * sin(a)]; }), (_, h) => 0.2 - h).map(([a, h]) => P(a, y - 0.004, h)));
  for (const [x, r] of s.roues) {
    const y = -(deborde(x) ? W + saillie : large(x, r)); if (s.arches) poser({ d: arche(x, r, y, r + 0.05 + s.arches), c: NOIR, b: 1.06 }); poser({ d: arche(x, r, y, r + 0.045), c: '#0d0f12', b: 1 });
    poser({ d: disque(x, y + 0.2, r, r) + disque(x, y + 0.03, r, r), c: '#1a1c21', b: 1 }, { d: disque(x, y + 0.03, r, r * 0.68), c: s.jantes === 'or' ? TEINTES.or : s.jantes === 'chrome' ? '#eef1f4' : '#cfd4d9', b: s.jantes === 'or' ? 1 : flanc() + 0.12 });
    if (s.jantes === 'tole') poser({ d: disque(x, y + 0.02, r, r * 0.36), c: '#ffffff', b: flanc() + 0.14 }); // un enjoliveur
    else poser({ d: Array.from({ length: 5 }, (_, i) => { const a = (i * 72 + 18) * RAD; const p = (k, da) => P(x + r * k * cos(a + da), y + 0.028, r + r * k * sin(a + da)); return plein([p(0.2, 0), p(0.58, 0.42), p(0.62, 0), p(0.58, -0.42)]); }).join(''), c: '#23262c', b: 1 });
  }

  if (autocollant) { // sur la portière, entre les deux roues
    const [[a, r], [b]] = s.roues; const haut = min(ceinture, dessusEn((a + b) / 2)) - 0.09; const T = min(0.62, haut - 0.34); const [la, h] = [(a + r + b) / 2 - 0.05, haut - T / 2];
    poser(...autocollant.traces.map((t) => ({ d: decalquer(t.d, (u, v) => cote(la + cam.miroir * (u - 12) * (T / 24), h - (v - 12) * (T / 24), 0.008)), c: t.fond, b: 1, l: 0.4 })));
  }

  // ---------- Le visage, ou le dos ----------
  const sens = cam.arriere ? -1 : 1; const f = (cam.arriere ? s.arriere : s.avant) || {}; const feu = cam.arriere ? s.feu : s.phare; const [lumiere, eclat] = cam.arriere ? ['#d01f27', '#ff8a7a'] : ['#fff3cf', '#ffffff'];
  const surFace = (l, e = 0.006) => plein(l.map(([y, h]) => P(xFace(sens, h) + sens * e, y, h))); const cadre = ([y, bas, haut], e) => surFace([[-y, bas], [-y, haut], [y, haut], [y, bas]], e); const bord = (h) => large(xFace(sens, h), h);
  const deuxRonds = (y, h, r, e, x = xFace(sens, h)) => [y, -y].map((z) => rond(P(x + sens * e, z, h), P(x + sens * e, z + r, h), P(x + sens * e, z, h + r))).join('');
  const parechoc = s.parechocs?.formes[cam.arriere ? 0 : 1]; if (parechoc) poser(...bloc(parechoc, -W + 0.02, W - 0.02, TEINTES[s.parechocs.c], s.parechocs.c === 'noir' ? 0.2 : 0));
  if (f.grille) poser({ d: cadre(f.grille), c: TEINTES[f.grille[3] || 'noir'], b: 1 }); for (const g of f.grilles || []) poser({ d: surFace(g, 0.01), c: NOIR, b: 1 }); if (f.bouche) poser({ d: cadre(f.bouche), c: '#14161a', b: 1 });
  if (f.lisere) poser({ d: cadre(f.lisere), t: TEINTES.rouge, l: 3 });
  if (feu && typeof feu[0] === 'number') { // des feux ronds
    const [x, h, r] = feu; const surAile = s.ailes && !f.y; const y1 = f.y ?? (surAile ? W + saillie - r - 0.05 : bord(h) - r - 0.04); const place = surAile || f.y ? x : undefined; const tous = (rayon, e, monte = 0) => Array.from({ length: f.n || 1 }, (_, i) => deuxRonds(y1 - i * (f.ecart ?? r * 2.25), h + monte, rayon, e, place)).join('');
    poser({ d: tous(r * 1.16, 0.006), c: cam.arriere ? '#2a0d12' : '#8d949c', b: 1 }, { d: tous(r, 0.014), c: lumiere, b: 1, feu: true }, { d: tous(r * 0.42, 0.016, r * 0.28), c: eclat, b: 1, feu: true });
  } else if (feu) { // des feux qui tournent sur le côté : une partie sur la face, une partie sur le flanc
    const [bas, haut] = bornes(aplatir(feu).sort((a, b) => (b[0] - a[0]) * sens).slice(0, 6), 1); const L = f.l ?? 0.4; const milieu = (bas + haut) / 2;
    if (f.barre) poser({ d: cadre([bord(milieu) - L + 0.02, bas + 0.02, haut - 0.015]), c: f.barre === true ? '#8c1219' : TEINTES[f.barre], b: 1 });
    poser({ d: [1, -1].map((k) => surFace([[k * bord(bas), bas], [k * bord(haut), haut], [k * (bord(haut) - L), haut - 0.015], [k * (bord(bas) - L), bas + 0.02]])).join('') + surCote(feu), c: lumiere, b: 1, feu: true });
    poser({ d: [1, -1].map((k) => { const y = bord(haut) - 0.03; return surFace([[k * y, milieu], [k * y, haut - 0.015], [k * (y - L * 0.5), haut - 0.02], [k * (y - L * 0.5), milieu]], 0.01); }).join(''), c: eclat, b: 1, feu: true });
    for (let i = 1; i < (f.barres || 0); i++) poser({ d: [1, -1].map((k) => { const y = bord(milieu) - (L * i) / f.barres; return surFace([[k * y - 0.018, bas], [k * y - 0.018, haut], [k * y + 0.018, haut], [k * y + 0.018, bas]], 0.012); }).join(''), c: 'caisse', b: 0.8 });
  }
  for (const [y, h, r, c = '#ffffff'] of f.ronds || []) poser({ d: deuxRonds(y, h, r * 1.15, 0.01), c: '#23262c', b: 1 }, { d: deuxRonds(y, h, r, 0.016), c, b: 1 });
  if (f.badge) { const [h, c] = f.badge; poser({ d: surFace([[-0.055, h - 0.035], [-0.055, h + 0.035], [0.055, h + 0.035], [0.055, h - 0.035]], 0.014), c: TEINTES[c], b: 1 }); }
  if (s.secours && cam.arriere) { const r = s.roues[0][1] * 0.92; const x = xFace(-1, 0.95) - 0.1; const roue = (e, k) => rond(P(x - e, 0, 0.95), P(x - e, r * k, 0.95), P(x - e, 0, 0.95 + r * k)); poser({ d: roue(-0.1, 1) + roue(0, 1), c: '#1a1c21', b: 1 }, { d: roue(0.004, 0.62), c: '#cfd4d9', b: 1 }, { d: roue(0.008, 0.2), c: '#23262c', b: 1 }); }
  if (f.plaque !== null || texte) {
    const h = max(f.plaque ?? (cam.arriere ? 0.5 : 0.36), pied[sens] + (texte ? 0.1 : 0)); const devant = parechoc && h < bornes(parechoc, 1)[1] ? bornes(parechoc, 0)[cam.arriere ? 0 : 1] : null; // sur le pare-chocs s'il est à cette hauteur
    const plaque = (y, d, e) => plein([[-y, h - d], [-y, h + d], [y, h + d], [y, h - d]].map(([a, b]) => P((devant ?? xFace(sens, b)) + sens * e, a, b))); if (texte) { // la plaque du pilote, un peu plus grande que les autres
      const T = 0.018; const n0 = texte.length * 5 - 1; const x = devant ?? xFace(sens, h); poser({ d: plein([[-0.31, -0.08], [-0.31, 0.08], [0.31, 0.08], [0.31, -0.08]].map(([y, z]) => P(x + sens * 0.02, y, h + z))), c: '#f4f5f2', b: 1 });
      poser({ d: ecrire(texte).map((l) => ligne(l.map(([u, v]) => P(x + sens * 0.024, cam.lire * (u - n0 / 2) * T, h + (3 - v) * T)))).join(''), t: '#17191d', l: 2.1 });
    } else poser({ d: plaque(0.25, 0.055, 0.01), c: '#f4f5f2', b: 1 }, { d: plaque(0.18, 0.02, 0.014), c: '#3a3f47', b: 1 });
  }
  if (cam.arriere && f.pots !== null) for (const y of f.pots || [-0.5]) for (const [r, e, c] of [[0.055, 0.03, TEINTES.chrome], [0.035, 0.034, '#0d0f12']]) { const x = xFace(-1, 0.25) - e; poser({ d: rond(P(x, y, 0.25), P(x, y + r, 0.25), P(x, y, 0.25 + r)), c, b: 1 }); }
  // Le rétroviseur, tout devant.
  { const [x, h] = s.retro || [bornes(s.vitres.flat(), 0)[1] - 0.2, ceinture + 0.03]; poser(...bloc([[x - 0.02, h, 0.02], [x, h + 0.12, 0.03], [x + 0.12, h + 0.1, 0.03], [x + 0.12, h, 0.02]], -W - 0.15, -W + 0.03, 'caisse', 0.02)); }

  // L'ombre au sol, vers la droite : le soleil est à gauche.
  const sol = (k, e) => plein([[x0 - e, -W - e], [x1 + e, -W - e], [x1 + e, W + e], [x0 - e, W + e]].map(([x, y]) => { const p = cam.point((x - centre) * 0.97, y, 0); return [p[0] + k * U, p[1] + k * 12]; }));
  // ---------- Ce qui bouge pendant la course ----------
  // Des repères pour les effets de la piste (effets.js) : la sortie d'échappement, les roues, le toit, les vitres à essuyer, et la saleté qui monte sur la carrosserie.
  const bord0 = (x) => -(deborde(x) ? W + saillie : W) - 0.02; const r1 = (p) => p.map(Math.round); const vitre = (sens) => {
    const l = s.cabriolet ? (sens > 0 ? s.cabriolet.parebrise : null) : glaces[sens]; if (!l) return null; const [[xa, ha], [xb, hb]] = l; const lg = (x, h) => (s.cabriolet ? W * 0.7 : cabine(x, h) - 0.12);
    const pt = (t, y) => { const [x, h] = [xa + (xb - xa) * t, ha + (hb - ha) * t]; return r1(P(x + sens * 0.02, y * lg(x, h), h + 0.02)); }; return [-0.75, 0.12].map((y) => ({ pivot: pt(0.02, y), bouts: [pt(0.12, y + 0.72), pt(0.85, y + 0.5), pt(0.92, y + 0.1)] }));
  };
  const flaque = (k) => { const xs2 = Array.from({ length: 23 }, (_, i) => x0 + 0.06 + ((x1 - x0 - 0.12) * i) / 22); return plein([...xs2.map((x) => cote(x, 0.2, 0.012)), ...[...xs2].reverse().map((x, i) => cote(x, 0.2 + min(k * (0.62 + 0.38 * sin(i * 2.3) * cos(i * 0.9)), max(0.02, dessusEn(x) - 0.3)), 0.012))]); };
  const face = (k) => surFace([[-bord(0.3) + 0.03, 0.2], ...Array.from({ length: 9 }, (_, i) => { const y = -1 + i / 4; return [y * (bord(0.4) - 0.04), 0.2 + k * (0.7 + 0.3 * sin(i * 2.7))]; }), [bord(0.3) - 0.03, 0.2]], 0.02);
  const eclats = Array.from({ length: 16 }, (_, i) => { const x = x0 + 0.35 + ((i * 0.618) % 1) * (x1 - x0 - 0.7); const h = 0.34 + ((i * 0.377) % 1) * max(0.05, dessusEn(x) - 0.46); const t = 0.025 + 0.02 * ((i * 0.71) % 1); return plein([[x - t * 1.6, h], [x, h + t], [x + t * 1.3, h + t * 0.3], [x + t * 0.4, h - t]].map(([a, b]) => cote(a, b, 0.012))); }).join('');
  const sommet = [...caisse].sort((a, b) => b[1] - a[1])[0]; const xt = s.cabriolet ? s.cabriolet.parebrise[1][0] : habitacle.filter((p) => p[1] > faite - 0.06).reduce((t, p, _, l) => t + p[0] / l.length, 0) || sommet[0]; const ht = s.cabriolet ? s.cabriolet.parebrise[1][1] : faite;
  const barre = (y0, y1, h0, h1) => bloc([[xt - 0.13, ht + h0, 0.02], [xt - 0.11, ht + h1, 0.03], [xt + 0.11, ht + h1, 0.03], [xt + 0.13, ht + h0, 0.02]], y0, y1, NOIR).map((x) => x.d).join('');
  const pots = (s.arriere?.pots || [-0.5]).map((y) => r1(P(xFace(-1, 0.25) - 0.05, y, 0.25)));
  const reperes = {
    pots, recul: [0, 1].map((i) => Math.round(P(x0 - 1, 0, 0.3)[i] - P(x0, 0, 0.3)[i])), courant: !!s.courant, roues: s.roues.map(([x, r]) => r1(P(x, bord0(x), r * 0.3))), traces: [-1, 1].map((k) => r1(P(s.roues[0][0], k * (W - 0.12), 0))), moyeux: s.roues.map(([x, r]) => [...r1(P(x, bord0(x), r)), Math.round(r * U)]), toit: r1(P(xt, 0, ht + 0.1)),
    essuie: vitre(cam.arriere ? -1 : 1), boue: [0.16, 0.34, 0.55].map((k) => flaque(k) + face(k * 0.9)), eclats, gyro: { socle: barre(-toit * 0.72, toit * 0.72, 0, 0.05), a: barre(0.03, toit * 0.68, 0.05, 0.17), b: barre(-toit * 0.68, -0.03, 0.05, 0.17) }
  };
  const ombre = [...(s.lueur ? [{ d: sol(0, 0.34), v: `${s.lueur}44` }, { d: sol(0, 0.16), v: `${s.lueur}88` }] : []), { d: sol(0.2, 0.06), v: 'rgba(10,14,30,.16)' }, { d: sol(0.1, -0.02), v: 'rgba(10,14,30,.26)' }];
  return { boite: { x: n(boite[0]) - 6, y: n(boite[1]) - 6, l: n(boite[2] - boite[0]) + 12, h: n(boite[3] - boite[1]) + 12 }, ombre, pieces, reperes };
}

// Une voiture prête à peindre : { boite, traces }. Un tracé : { d, fond } à remplir, { d, trait, large } à suivre, ou les deux : un fin trait de la même couleur cache les jointures entre deux faces.
// nuit : la carrosserie s'assombrit, les feux restent allumés.
const peintes = {};
// phares : allumés. Ils le sont toujours la nuit ; dans un tunnel aussi. Les phares escamotables ne se lèvent qu'à ce moment-là.
export function peindre(id, couleur, vue = GARAGE, nuit = false, phares = nuit) {
  const cle = `${id}|${couleur}|${vue}|${nuit}|${phares}`; if (peintes[cle]) return peintes[cle]; const { boite, ombre, pieces, reperes } = dessin(id, vue, phares); const teinter = (c, feu) => (nuit && !feu ? melange(c, '#0d1430', 0.46) : c);
  const finir = (x) => { if (x.t) return { d: x.d, trait: x.t[0] === '#' ? teinter(x.t) : x.t, large: x.l }; if (x.v) return { d: x.d, fond: x.v }; const c = teinter(eclairer(x.c === 'caisse' ? couleur : x.c, x.b), x.feu); return { d: x.d, fond: c, trait: c, large: x.l || 1.6 }; };
  return (peintes[cle] = { boite, reperes, traces: [...ombre, ...pieces].map(finir) });
}
// Les phares sur la route, la nuit : un cône de lumière posé au sol devant la voiture, dans le même repère que ses tracés.
export function faisceau(cap) {
  const cam = camera(cap, PLONGEE); const p = (x, y) => cam.point(x, y, 0.02).map(Math.round); const [a, b, c, d] = [p(1.6, 0.6), p(7.4, 2.1), p(7.4, -2.1), p(1.6, -0.6)]; const milieu = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
  return { d: `M${a.join(' ')}L${b.join(' ')}L${c.join(' ')}L${d.join(' ')}Z`, de: milieu(a, d), a: milieu(b, c) };
}

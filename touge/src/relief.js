// Le dessin de la montagne, vue d'un côté puis de l'autre. Rien que des tracés, refaits à chaque image quand la vue tourne.
// On peint du fond vers nous, tranche par tranche. Dans une tranche : la pente d'abord, puis les murs, la route, et enfin ce qui est posé au bord (bord.js).
// Le soleil suit la caméra : il est toujours haut, à gauche. Ce qui regarde à droite est dans l'ombre.
import { paysageDe } from '../donnees/paysages.js';
import { border } from './bord.js';
import { etape, hasard } from './decor.js';
import { PIC, PLACE, PLONGEE, TOUR, W, bords, borner, projeter, vuDeFace } from './montagne.js';
import { eclairer, melange } from './voiture.js';

const { abs, cos, floor, hypot, max, min, round, sin } = Math;
const PIERRE = '#bdb5a6'; const BITUME = '#646a74'; const LIGNES = '#e3e5e8'; const PARAPET = '#e3ded3'; const NEIGE = '#f3f7fc'; const NOIR = '#0c1334'; const OMBRE = 'rgba(22,38,40,.2)';
const SOLEIL = [-0.7, 0.3, 0.65]; // vers la droite, vers nous, vers le haut
const TRANCHE = 3; const PLATEAU = 1.5; const rang = (F) => (F < 0 ? -1 - floor(-F / 6) : F < 6 ? floor(F / TRANCHE) : 1 + floor(F / 6)); const VALLEE = 52; export const FOULE_SOMMET = 1000; export const ARCHE = 1001; const MONTE = Math.tan(PLONGEE); // l'épaisseur d'une tranche (le double loin du sommet, où rien ne se chevauche d'aussi près) ; le rang du sommet parmi elles ; la tranche d'un point ; le rayon de la vallée ; ce qui passe devant les voitures : le public du sommet, le portique du départ
// Les tracés sont en dixièmes de pixel, sans virgule : dix fois par image, c'est autant de temps gagné sur un vieux téléphone. Le cadre SVG les ramène à la bonne taille.
export const FIN = 10; export const f = (z) => round(z * FIN); export const point = (q) => `${round(q[0] * FIN)} ${round(q[1] * FIN)}`;
export const trait = (l) => { let s = 'M' + point(l[0]); for (let i = 1; i < l.length; i++) s += 'L' + point(l[i]); return s; }; export const plein = (l) => trait(l) + 'Z'; export const ruban = (a, b) => { let s = trait(a); for (let i = b.length - 1; i >= 0; i--) s += 'L' + point(b[i]); return s + 'Z'; };

// Rend cinq calques, du fond vers nous : `arriere` (les voitures de derrière la montagne passent entre lui et le suivant), `avant`, puis `pic`, le rocher du sommet, `foule`, le public qui se tient devant lui, et `arche`, le portique du départ : on passe dessous.
// Et aussi `bas`, à quelle hauteur de l'écran s'arrête la vallée, et `cache`, qui dit si un point du monde est caché par la montagne.
// V : la vue (cadrer). nuit : de 0 (plein jour) à 1. ciel, force : ce qui tombe ('pluie' ou 'neige'), et avec quelle force, de 0 à 1.
// cibles : les cases peintes, { de, a, moitie, fond, cadre }, en places de la course (montagne.js, bords).
// passages : les voitures qui roulent, { x, y, f }, que le public salue ; temps : l'horloge de ses sauts, en secondes.
export function dessiner(M, V, { nuit = 0, ciel = null, force = 0, passages = [], temps = 0, cibles = [] } = {}) {
  const { P, col } = M; const pay = paysageDe(col); const pr = projeter(V); const [cp, sp] = [cos(V.phi), sin(V.phi)]; const m = V.m;
  const clarte = ([x, y, z]) => (x * cp - y * sp) * SOLEIL[0] + (y * cp + x * sp) * SOLEIL[1] + z * SOLEIL[2]; const voir = (q) => pr(q[0], q[1], q[2]);
  const dehors = (l, marge = 8) => { let [a, b, c, d] = [1e9, -1e9, 1e9, -1e9]; for (const q of l) { a = min(a, q[0]); b = max(b, q[0]); c = min(c, q[1]); d = max(d, q[1]); } return b < -marge || a > V.l + marge || d < -marge || c > V.h + marge; };

  // Derrière la montagne ? On remonte vers la caméra : si le sol passe plus haut que notre regard, on ne voit rien. À peu près, et `marge` mètres au-dessus.
  const derriere = (x, y, h, marge) => { const F = y * cp + x * sp; if (F > -3) return false; for (let k = 0.3; k < 1.3; k += 0.22) { const d = -F * k; if (M.sol(x + sp * d, y + cp * d) > h + d * MONTE + marge) return true; } return false; };

  // Les tracés d'une même tranche et d'une même couleur n'en font qu'un.
  const lots = new Map(); const poser = (k, couche, d, fond, bord, large) => { const cle = `${k}|${couche}|${fond}|${bord}|${large}`; const lot = lots.get(cle); if (lot) lot.d += d; else lots.set(cle, { k, couche, d, fond, bord, large }); };
  // La nuit assombrit tout, sauf les lumières (une couleur qui commence par « ! »). La pluie ternit, la neige blanchit.
  const obscur = nuit * (pay.nuit ? 0.3 : 0.62); const teindre = (c) => (!c || c[0] === 'r' ? c : c[0] === '!' ? c.slice(1) : obscur ? melange(c, NOIR, obscur) : c);
  const mouille = ciel === 'pluie' ? force : 0; const gele = ciel === 'neige' ? force : 0; const ternir = (c, k = 1) => (mouille ? melange(c, '#5d6b7c', 0.26 * mouille * k) : gele ? melange(c, '#eef3f9', 0.4 * gele * k) : c);
  // Plus on monte, plus la vallée s'éloigne dans la brume.
  const loin = borner(V.h0 / 34, 0, 0.7); const brumeux = (c, h) => melange(c, pay.brume, borner((V.h0 - h) / 30, 0, 0.42)); const bitume = mouille ? melange(BITUME, '#3d4654', 0.6 * mouille) : gele ? melange(BITUME, '#dfe6ee', 0.42 * gele) : BITUME;

  // ---------- La vallée ----------
  const rond = (r, h, n = 44) => Array.from({ length: n }, (_, i) => pr(r * sin((i * TOUR) / n), r * cos((i * TOUR) / n), h)); const disque = rond(VALLEE, -0.05); const sol = ternir(melange(eclairer(pay.pente[0], 1.06), pay.brume, 0.12 + loin));
  poser(-99, 0, plein(disque), sol); for (const c of M.champs) poser(-98, c.clair ? 1 : 0, plein(c.pts.map(([x, y]) => pr(x, y, -0.04))), eclairer(sol, c.clair ? 1.07 : 0.95)); let bas = 1e9; for (const q of disque) bas = min(bas, q[1]);

  // ---------- La pente ----------
  const vus = M.V.map(voir); const textes = []; const total = M.H + 1; const faces = []; const seuil = (pay.neige < 1 ? pay.neige : 1.15) - 0.5 * gele; const pente = new Map();
  for (const t of M.F) {
    if (vuDeFace(V, t.n) < 0.004) continue; let [x0, x1, y0, y1] = [1e9, -1e9, 1e9, -1e9]; for (const k of t.f) { const q = vus[k]; x0 = min(x0, q[0]); x1 = max(x1, q[0]); y0 = min(y0, q[1]); y1 = max(y1, q[1]); } if (x1 < -8 || x0 > V.l + 8 || y1 < -8 || y0 > V.h + 8 || derriere(t.x, t.y, t.h, 1.5)) continue;
    const F = t.y * cp + t.x * sp; faces.push([F, t.f, x0, x1, y0, y1]); const z = borner(t.h / total, 0, 0.999); const blanc = z > seuil + 0.05 * sin(3 * t.a + 1) + 0.03 * sin(7 * t.a) + (t.d - 0.5) * 0.05 ? 1 : 0; const e = round(z * 5); const n = round((clarte(t.n) + (t.d - 0.5) * 0.15) * 4); const cle = (((rang(F) + 40) * 8 + e) * 32 + n + 16) * 2 + blanc;
    let lot = pente.get(cle); if (!lot) { const c = ternir(eclairer(brumeux(blanc ? NEIGE : etape(pay.pente, e / 5), (e / 5) * total), (blanc ? 0.7 : 0.64) + (n / 4) * (blanc ? 0.42 : 0.52)), 0.8); pente.set(cle, (lot = { k: rang(F), couche: 0, d: '', fond: c, bord: c, large: 0.9 })); }
    let d = ''; for (const k of t.f) d += (d ? 'L' : 'M') + (textes[k] ??= point(vus[k])); lot.d += d + 'Z';
  }

  // ---------- La route ----------
  // Chaque point de la route, sur l'écran : ses deux bords, le pied de son mur, ses lignes blanches et son milieu. Au sommet (`haut`), elle se peint avec la place.
  const pts = P.slice(0, M.bout + 1).map((p) => { const en = (v) => pr(p.x - p.ty * v, p.y + p.tx * v, p.h); return { p, haut: p.a >= M.aH, e: voir(p.e), i: voir(p.i), b: voir(p.b), le: en(0.88 * W), li: en(-0.88 * W), c: en(0) }; });
  const bouts = []; let bout = null; let vu = true; for (let i = 0; i + 1 < pts.length; i++) { const [q, r] = [pts[i], pts[i + 1]]; if (i % 3 === 0) { const s = pts[min(pts.length - 1, i + 2)].p; vu = q.haut || !derriere(q.p.x, q.p.y, q.p.h, 0.8) || !derriere(s.x, s.y, s.h, 0.8); } if (!vu) { bout = null; continue; } const k = q.haut ? max(PLATEAU, rang((q.c[3] + r.c[3]) / 2)) : rang((q.c[3] + r.c[3]) / 2); if (bout?.k !== k) bouts.push((bout = { k, l: [q], i })); bout.l.push(r); }
  const pose = M.tJ - 0.3; const routes = [];
  for (const { k, l, i: debut } of bouts) {
    if (dehors(l.map((q) => q.c), 5 * m)) continue; const c = k === PLATEAU ? 11 : 1; let lignes = ''; const passe = l.filter((q) => q.p.t < M.tJ + 0.1);
    for (let i = 0; i + 1 < l.length; i++) {
      const [q, r] = [l[i], l[i + 1]]; const { t } = q.p; routes.push([(q.c[3] + r.c[3]) / 2, [q.e, r.e, r.i, q.i], q.p.h]);
      if ((debut + i) % 3 === 0 && t < pose) lignes += trait([q.c, r.c]); if ((debut + i) % 4 === 0 && t < pose) lignes += trait([q.e, [q.e[0], q.e[1] - 0.5 * q.e[2]]]); if (t > -0.01 && t < pose && abs(t - round(t)) < 0.01) lignes += trait([q.li, q.le]);
      if (q.p.mur < 0.03 && r.p.mur < 0.03) continue; if ((r.e[0] - q.e[0]) * (q.b[1] - q.e[1]) - (r.e[1] - q.e[1]) * (q.b[0] - q.e[0]) <= 0) continue; // ce mur regarde de l'autre côté
      const pierre = ternir(eclairer(PIERRE, 0.8 + (round(clarte([-q.p.ty, q.p.tx, 0]) * 3.5) / 3.5) * 0.42), 0.6); poser(k, c + 1, plein([q.e, r.e, r.b, q.b]), pierre, pierre, 0.7);
      const [a, b] = [q, r].map((z) => 0.75 * m * min(1, z.p.h / 2)); if (a > 0.5) poser(k === PLATEAU ? k : rang(pr(q.p.x - q.p.ty * (W + 2.4), q.p.y + q.p.tx * (W + 2.4), 0)[3]), c, plein([q.b, r.b, [r.b[0] + b * 0.4, r.b[1] + b], [q.b[0] + a * 0.4, q.b[1] + a]]), OMBRE);
    }
    const [dedans, bord] = [l.filter((q) => q.p.t < M.tJ - 0.05), passe.map((q) => [q.e[0], q.e[1] + 0.8])]; poser(k, c + 2, ruban(l.map((q) => q.e), l.map((q) => q.i)), bitume, bitume, 0.8);
    if (bord.length > 1) poser(k, c + 3, trait(bord), null, PARAPET, 2.2); if (dedans.length > 1) lignes += trait(dedans.map((q) => q.li)) + trait(dedans.map((q) => q.le)); if (lignes) poser(k, c + 4, lignes, null, LIGNES, 1.2);
  }

  // Où mènerait chaque choix : la case est peinte sur la route, dans un cadre. Chaque morceau va dans la tranche de la route qui le porte, pour n'être recouvert par aucune autre.
  const axe = (p) => { const q = M.lieu(p <= M.fin ? p : 2 * M.fin - p); return pr(q.x, q.y, q.h)[3]; };
  for (const c of cibles) {
    const n = 8; const suite = (retrait) => { const z = retrait / M.L0; return Array.from({ length: n + 1 }, (_, i) => { const p = c.de + z + ((c.a - c.de - 2 * z) * i) / n; const b = bords(M, p, c.moitie, retrait); return { p, haut: b.haut || b.h > M.H - 0.05, q: b.bords.map(([x, y]) => pr(x, y, b.h)) }; }); }; const [contour, dedans] = [suite(0), suite(0.2)];
    for (let i = 0; i < n; i++) {
      const [a, b, u, w] = [contour[i].q, contour[i + 1].q, dedans[i].q, dedans[i + 1].q]; const k = contour[i].haut ? max(PLATEAU, rang(a[0][3] / 2 + a[1][3] / 2 + W + 0.3)) : rang(max(axe(contour[i].p), axe(contour[i + 1].p)) + 0.3); const couche = k === PLATEAU ? 17.5 : 5.25; poser(k, couche, plein([u[0], w[0], w[1], u[1]]), c.fond, c.fond, 0.6);
      poser(k, couche + 0.01, plein([a[0], b[0], w[0], u[0]]) + plein([a[1], b[1], w[1], u[1]]) + (i ? '' : plein([a[0], a[1], u[1], u[0]])) + (i < n - 1 ? '' : plein([b[0], b[1], w[1], w[0]])), c.cadre, c.cadre, 0.6);
    }
  }

  // ---------- Le sommet : un replat, la place où l'on fait demi-tour ----------
  const cote = ternir(pay.neige < 1 ? '#eef3f8' : eclairer(etape(pay.pente, 1), 1.1)); poser(PLATEAU, 10, plein(rond(M.plateau, M.H, 40)), cote, cote, 1); poser(PLATEAU, 16, plein(rond(PLACE, M.H, 40)), bitume, bitume, 0.8);
  { const j = M.lieu(M.tJ); const l = Array.from({ length: 60 }, (_, i) => { const a = (i * TOUR) / 60; return [PLACE * 0.95 * sin(a), PLACE * 0.95 * cos(a)]; }); const libre = (q) => hypot(q[0] - j.x, q[1] - j.y) > W + 0.2; const d = l.findIndex((q, i) => libre(q) && !libre(l[(i + 59) % 60])); poser(PLATEAU, 17, trait([...l.slice(d), ...l.slice(0, d)].filter(libre).map(([x, y]) => pr(x, y, M.H))), null, LIGNES, 1.2); }

  // ---------- Les arbres, et tout ce qui borde la route ----------
  for (const t of M.arbres) {
    if (!t.bas && t.h / M.H > pay.arbres) continue; const p = pr(t.x, t.y, t.h); if (dehors([p], 3 * m) || derriere(t.x, t.y, t.h, 2.6)) continue; const [g, d] = ARBRES[pay.genre](p[0], p[1], t.haut * p[2]); const couleurs = pay.feuillage[floor(t.c * pay.feuillage.length)];
    [g, d].forEach((trace, i) => poser(rang(p[3]), 7 + i / 10, trace, ternir(melange(couleurs[i], pay.brume, loin * 0.3), 0.7)));
  }
  border(M, V, { pr, rang, poser, clarte, dehors, derriere, nuit, pay, passages, temps, teinte: ternir });

  // ---------- Du fond vers nous ----------
  const l = [...pente.values(), ...lots.values()].sort((a, b) => a.k - b.k || a.couche - b.couche); const traces = (garder) => l.filter(garder).map((t) => ({ d: t.d, fond: teindre(t.fond), trait: teindre(t.bord), large: t.large && t.large * FIN }));
  // Un point du monde est-il caché ? Oui, si une pente ou une route plus proche de nous passe devant lui.
  const replat = rond(M.plateau, M.H, 24); const pointe = [pr(-PIC * cp, PIC * sp, M.H), pr(PIC * cp, -PIC * sp, M.H), pr(0, 0, M.H + 6.6)]; // le sommet et son rocher
  const cache = (x, y, h) => { const [X, Y, , F] = pr(x, y, h); if (h < M.H - 1 && F < 0 && (dansPolygone(X, Y, replat) || dansPolygone(X, Y, pointe))) return true; return faces.some(([G, q, x0, x1, y0, y1]) => G > F + 1.6 && X > x0 && X < x1 && Y > y0 && Y < y1 && dansPolygone(X, Y, q.map((k) => vus[k]))) || routes.some(([G, q, haut]) => G > F + 1.6 && haut > h + 1 && dansPolygone(X, Y, q)); };
  return { arriere: traces((t) => t.k < 0), avant: traces((t) => t.k >= 0 && t.k < FOULE_SOMMET), pic: pic(M, V, pr, clarte, pay, ternir).map((t) => ({ ...t, fond: teindre(t.fond), trait: teindre(t.trait), large: t.large && t.large * FIN })), foule: traces((t) => t.k === FOULE_SOMMET), arche: traces((t) => t.k === ARCHE), bas, cache };
}
function dansPolygone(x, y, l) { let dans = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const [a, b, c, d] = [l[i][0], l[i][1], l[j][0], l[j][1]]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) dans = !dans; } return dans; }
const ARBRES = {
  sapin: (x, y, h) => { const cote = (s) => [[0.1, 0.27, 0.5], [0.33, 0.22, 0.44], [0.56, 0.16, 0.44]].map(([b, l, t]) => plein([[x, y - h * b + h * 0.035], [x + s * h * l, y - h * b], [x, y - h * (b + t)]])).join(''); return [cote(-1), cote(1)]; },
  erable: (x, y, h) => { const boule = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r * 0.86)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r * 0.86)} 0 1 0 ${f(-2 * r)} 0z`; return [boule(x - h * 0.1, y - h * 0.62, h * 0.24) + boule(x - h * 0.16, y - h * 0.42, h * 0.16), boule(x + h * 0.1, y - h * 0.42, h * 0.27) + boule(x - h * 0.05, y - h * 0.54, h * 0.29)]; }
};

// Le rocher du sommet et son drapeau : les voitures passent derrière.
const pics = {}; const RONDS = 9;
function tailler(M) {
  const alea = hasard(M.col.id + 'pic'); const T = []; const rangs = [[PIC, 0], [PIC * 0.84, 1.5], [PIC * 0.6, 3.3], [PIC * 0.3, 5.1]].map(([r, h], j) => Array.from({ length: RONDS }, (_, i) => { const a = ((i + (j % 2) / 2) * TOUR) / RONDS; const k = 1 + (alea() - 0.5) * (j ? 0.42 : 0.16); return [r * k * sin(a) + j * 0.14, r * k * cos(a) - j * 0.05, M.H + h + (j ? (alea() - 0.5) * 0.9 : 0)]; }));
  const cime = [0.45, -0.1, M.H + 6.6]; for (let j = 0; j < 3; j++) for (let i = 0; i < RONDS; i++) { const [a, b, c, d] = [rangs[j][i], rangs[j][(i + 1) % RONDS], rangs[j + 1][i], rangs[j + 1][(i + 1) % RONDS]]; T.push(...(j % 2 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]])); } for (let i = 0; i < RONDS; i++) T.push([rangs[3][i], rangs[3][(i + 1) % RONDS], cime]);
  return { cime, faces: T.map((t) => { const [p, q, r] = t; const [u, w] = [q, r].map((z) => z.map((x, i) => x - p[i])); const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const k = -hypot(...n); const h = (p[2] + q[2] + r[2]) / 3 - M.H; return { t, n: n.map((z) => z / k), h, d: alea() }; }) };
}
function pic(M, V, pr, clarte, pay, temps) {
  const { cime, faces } = (pics[M.col.id] ||= tailler(M)); const l = {}; const roche = melange('#a39c90', etape(pay.pente, 1), 0.3);
  for (const { t, n, h, d } of faces) { if (vuDeFace(V, n) < 0) continue; const c = temps(eclairer(pay.neige < 1 && h > 1.9 + d ? NEIGE : roche, 0.64 + clarte(n) * 0.52), 0.8); l[c] = (l[c] || '') + plein(t.map((z) => pr(...z))); }
  const [b, c] = [pr(...cime), pr(cime[0], cime[1], cime[2] + 2)]; const k = c[2]; return [...Object.entries(l).map(([z, d]) => ({ d, fond: z, trait: z, large: 0.8 })), { d: trait([b, c]), trait: '#3c3f45', large: 1.6 }, { d: plein([c, [c[0] + 1.4 * k, c[1] + 0.42 * k], [c[0], c[1] + 0.85 * k]]), fond: '#d92b22' }];
}

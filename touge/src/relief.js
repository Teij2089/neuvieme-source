// Le dessin de la montagne, vue d'un côté puis de l'autre. Rien que des tracés, refaits à chaque image quand la vue tourne.
// On peint du fond vers nous, tranche par tranche. Dans une tranche : la pente d'abord, puis les murs, la route, et enfin ce qui est posé au bord (bord.js).
// Le soleil suit la caméra : il est toujours haut, à gauche. Ce qui regarde à droite est dans l'ombre.
import { paysageDe } from '../donnees/paysages.js';
import { border } from './bord.js';
import { etape, hasard } from './decor.js';
import { PIC, PLACE, PLONGEE, TOUR, W, bords, borner, projeter, regarder } from './montagne.js';
import { eclairer, melange } from './voiture.js';

const { abs, cos, floor, hypot, max, min, round, sin } = Math;
const PIERRE = '#bdb5a6'; const BITUME = '#646a74'; const LIGNES = '#e3e5e8'; const PARAPET = '#e3ded3'; const NEIGE = '#f3f7fc'; const NOIR = '#0c1334'; const OMBRE = 'rgba(22,38,40,.2)';
const SOLEIL = [-0.7, 0.3, 0.65]; // vers la droite, vers nous, vers le haut
const PLATEAU = 1.5; const rang = (F) => (F < 0 ? -1 - floor(-F / 6) : F < 6 ? floor(F / 3) : 2 + floor((F - 6) / 12)); const VALLEE = 52; export const FOULE_SOMMET = 1000; export const ARCHE = 1001; const MONTE = Math.tan(PLONGEE); // le rang du sommet parmi les tranches ; la tranche d'un point : fines autour du sommet, épaisses là où rien ne se chevauche d'aussi près, moins il y en a, plus c'est fluide ; le rayon de la vallée ; ce qui passe devant les voitures : le public du sommet, le portique du départ
// Les tracés sont en dixièmes de pixel, sans virgule, et chaque point est donné par rapport au précédent : des nombres courts, donc moins à écrire pour nous et moins à lire pour le navigateur, à chaque image. Le cadre SVG les ramène à la bonne taille.
export const FIN = 10; export const f = (z) => round(z * FIN);
// Une ligne qui suit les points de `l`, puis revient par ceux de `retour` ; une forme pleine ; un ruban entre deux lignes.
export function trait(l, retour) {
  let x = round(l[0][0] * FIN); let y = round(l[0][1] * FIN); const d = 'M' + x + ' ' + y + 'l'; let s = ''; const vers = (q) => { const a = round(q[0] * FIN); const b = round(q[1] * FIN); if (a === x && b === y) return; s += (a - x) + ' ' + (b - y) + ' '; x = a; y = b; };
  for (let i = 1; i < l.length; i++) vers(l[i]); if (retour) for (let i = retour.length - 1; i >= 0; i--) vers(retour[i]); return s && d + s;
}
export const ruban = (a, b) => { const d = trait(a, b); return d && d + 'z'; }; export const plein = (l) => ruban(l);

// Les couleurs : la même sert des centaines de fois par image. On ne la mélange qu'une fois, tant que l'heure, le ciel et l'altitude ne changent pas.
const palette = { quand: null, faites: new Map() }; const nuance = (cle, faire) => { let c = palette.faites.get(cle); if (c === undefined) palette.faites.set(cle, (c = faire())); return c; };

// Rend cinq calques, du fond vers nous : `arriere` (les voitures de derrière la montagne passent entre lui et le suivant), `avant`, puis `pic`, le rocher du sommet, `foule`, le public qui se tient devant lui, et `arche`, le portique du départ : on passe dessous.
// Et aussi `bas`, à quelle hauteur de l'écran s'arrête la vallée, `cache`, qui dit si un point du monde est caché par la montagne, et `gens`, la place que prend chaque spectateur sur l'écran.
// V : la vue (cadrer). nuit : de 0 (plein jour) à 1. ciel, force : ce qui tombe ('pluie' ou 'neige'), et avec quelle force, de 0 à 1.
// cibles : les cases peintes, { de, a, moitie, fond, cadre }, en places de la course (montagne.js, bords).
// plus : les effets posés dans le décor (piste.jsx) : traces, des lignes de gomme { l, k } ; feux, les flammes qui éclairent les tunnels ; bottes, celles qui volent ; secoues, les sapins qui ont lâché leur neige ; radars et eclairs.
// passages : les voitures qui roulent, { x, y, f }, que le public salue ; temps : l'horloge de ses sauts, en secondes.
export function dessiner(M, V, { nuit = 0, ciel = null, force = 0, passages = [], temps = 0, cibles = [], plus = {} } = {}) {
  const { P, col } = M; const pay = paysageDe(col); const pr = projeter(V); const face = regarder(V); const cp = cos(V.phi); const sp = sin(V.phi); const { m } = V;
  const clarte = ([x, y, z]) => (x * cp - y * sp) * SOLEIL[0] + (y * cp + x * sp) * SOLEIL[1] + z * SOLEIL[2]; const voir = (q) => pr(q[0], q[1], q[2]); const pres = (x, y) => y * cp + x * sp; // la proximité d'un point (montagne.js, projeter)
  const dehors = (l, marge = 8) => { let a = 1e9; let b = -1e9; let c = 1e9; let d = -1e9; for (const q of l) { a = min(a, q[0]); b = max(b, q[0]); c = min(c, q[1]); d = max(d, q[1]); } return b < -marge || a > V.l + marge || d < -marge || c > V.h + marge; };

  // Derrière la montagne ? On remonte vers la caméra : si le sol passe plus haut que notre regard, on ne voit rien. À peu près, et `marge` mètres au-dessus.
  const derriere = (x, y, h, marge) => { const F = pres(x, y); if (F > -3) return false; for (let k = 0.3; k < 1.3; k += 0.22) { const d = -F * k; if (M.sol(x + sp * d, y + cp * d) > h + d * MONTE + marge) return true; } return false; };

  // Les tracés d'une même tranche et d'une même couleur n'en font qu'un.
  const lots = new Map(); const poser = (k, couche, d, fond, bord = null, large = 0, bouts = '') => { if (!d) return; const cle = k * 100 + couche; const c = fond || bord; let la = lots.get(cle); if (!la) lots.set(cle, (la = [])); for (const t of la) if (t.c === c) { t.d += d; return; } la.push({ c, k, couche, d, fond, bord, large, bouts }); };
  // La nuit assombrit tout, sauf les lumières (une couleur qui commence par « ! »). La pluie ternit, la neige blanchit.
  const h0 = round(V.h0 * 4) / 4; const quand = [col.id, nuit, ciel, force, h0].join(); if (palette.quand !== quand) { palette.quand = quand; palette.faites.clear(); }
  const obscur = nuit * (pay.nuit ? 0.3 : 0.62); const teindre = (c) => (!c || c[0] === 'r' ? c : c[0] === '!' ? c.slice(1) : obscur ? nuance('nuit' + c, () => melange(c, NOIR, obscur)) : c);
  const mouille = ciel === 'pluie' ? force : 0; const gele = ciel === 'neige' ? force : 0; const ternir = (c, k = 1) => (mouille ? melange(c, '#5d6b7c', 0.26 * mouille * k) : gele ? melange(c, '#eef3f9', 0.4 * gele * k) : c);
  // Une couleur plus ou moins au soleil, puis ternie par le temps qu'il fait. `clair` va de cran en cran : deux faces presque pareilles ne font qu'un tracé.
  const peinte = (c, clair, k = 1, crans = 8) => { const z = round(clair * crans); return nuance(`${c}${z}/${crans}${k}`, () => ternir(eclairer(c, z / crans), k)); };
  // Plus on monte, plus la vallée s'éloigne dans la brume.
  const loin = borner(h0 / 34, 0, 0.7); const brumeux = (c, h) => melange(c, pay.brume, borner((h0 - h) / 30, 0, 0.42)); const bitume = mouille ? melange(BITUME, '#3d4654', 0.6 * mouille) : gele ? melange(BITUME, '#dfe6ee', 0.42 * gele) : BITUME;

  // ---------- La vallée ----------
  const rond = (r, h, n = 44) => Array.from({ length: n }, (_, i) => pr(r * sin((i * TOUR) / n), r * cos((i * TOUR) / n), h)); const disque = rond(VALLEE, -0.05); const sol = nuance('vallée', () => ternir(melange(eclairer(pay.pente[0], 1.06), pay.brume, 0.12 + loin)));
  poser(-99, 0, plein(disque), sol); for (const c of M.champs) poser(-98, c.clair ? 1 : 0, plein(c.pts.map(([x, y]) => pr(x, y, -0.04))), peinte(sol, c.clair ? 1.07 : 0.95, 0, 100)); let bas = 1e9; for (const q of disque) bas = min(bas, q[1]);

  // ---------- La pente ----------
  // Un sommet n'est mis sur l'écran que si une facette tournée vers nous s'en sert.
  const nv = M.V.length; const vx = new Float64Array(nv); const vy = new Float64Array(nv); const vus = new Uint8Array(nv); const faces = []; const pente = new Map(); const total = M.H + 1; const seuil = (pay.neige < 1 ? pay.neige : 1.15) - 0.5 * gele;
  for (const t of M.F) {
    const devant = face(t.n); if (devant < 0.004) continue; let x0 = 1e9; let x1 = -1e9; let y0 = 1e9; let y1 = -1e9;
    for (const k of t.f) { if (!vus[k]) { const q = voir(M.V[k]); vx[k] = q[0]; vy[k] = q[1]; vus[k] = 1; } const x = vx[k]; const y = vy[k]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < -8 || x0 > V.l + 8 || y1 < -8 || y0 > V.h + 8 || derriere(t.x, t.y, t.h, 1.5)) continue;
    const F = pres(t.x, t.y); faces.push({ F, f: t.f, x0, x1, y0, y1 }); const z = borner(t.h / total, 0, 0.999); const blanc = z > seuil + t.lisiere ? 1 : 0; const e = round(z * 4); const n = round((clarte(t.n) * min(1, devant * 4) + (t.d - 0.5) * 0.15) * 3); const teinte = (e * 32 + n + 16) * 2 + blanc; const k = rang(F); const cle = (k + 40) * 1024 + teinte;
    let lot = pente.get(cle); if (!lot) { const c = nuance(teinte, () => ternir(eclairer(brumeux(blanc ? NEIGE : etape(pay.pente, e / 4), (e / 4) * total), (blanc ? 0.7 : 0.64) + (n / 3) * (blanc ? 0.42 : 0.52)), 0.8)); pente.set(cle, (lot = { k, couche: 0, d: '', fond: c, bord: c, large: 0.9 })); }
    let x = round(vx[t.f[0]] * FIN); let y = round(vy[t.f[0]] * FIN); let d = 'M' + x + ' ' + y + 'l'; for (let i = 1; i < t.f.length; i++) { const a = round(vx[t.f[i]] * FIN); const b = round(vy[t.f[i]] * FIN); d += (a - x) + ' ' + (b - y) + ' '; x = a; y = b; } lot.d += d + 'z';
  }

  // ---------- La route ----------
  // Chaque point de la route, sur l'écran : ses deux bords, le pied de son mur, ses lignes blanches et son milieu. Au sommet (`haut`), elle se peint avec la place.
  const entre = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k]; const pts = [];
  const viser = (i) => { if (!pts[i]) { const p = P[i]; const e = voir(p.e); const d = voir(p.i); pts[i] = { p, haut: p.a >= M.aH, e, i: d, b: voir(p.b), le: entre(e, d, 0.06), li: entre(e, d, 0.94), c: entre(e, d, 0.5) }; } return pts[i]; };
  const cachee = (i) => { const p = P[min(M.bout, i)]; return p.a < M.aH && derriere(p.x, p.y, p.h, 0.8); };
  const bouts = []; let bout = null; let vu = true;
  for (let i = 0; i < M.bout; i++) { if (P[i].tiret) { let j = i + 1; while (j < M.bout && !P[j].tiret) j++; vu = !cachee(i) || !cachee(j); } if (!vu) { bout = null; continue; } const q = viser(i); const r = viser(i + 1); const F = rang((q.c[3] + r.c[3]) / 2); const k = q.haut ? max(PLATEAU, F) : F; if (bout?.k !== k) bouts.push((bout = { k, l: [q] })); bout.l.push(r); }
  const pose = M.tJ - 0.3; const routes = []; const enTravers = ({ p: { t }, li, le }) => (t > -0.01 && t < pose && abs(t - round(t)) < 0.01 ? trait([li, le]) : ''); // la ligne blanche entre deux tronçons
  for (const { k, l } of bouts) {
    if (dehors(l.map((q) => q.c), 5 * m)) continue; const c = k === PLATEAU ? 11 : 1; let lignes = ''; const passe = l.filter((q) => q.p.t < M.tJ + 0.1);
    // Le mur et son ombre au sol, par morceaux de même couleur.
    let mur = null; let ombre = null; const finir = () => { if (mur) poser(k, c + 1, ruban(mur.h, mur.b), mur.c, mur.c, 0.7); mur = null; }; const lever = () => { if (ombre) poser(ombre.k, c, ruban(ombre.h, ombre.b), OMBRE); ombre = null; };
    for (let i = 0; i + 1 < l.length; i++) {
      const q = l[i]; const r = l[i + 1]; const { t } = q.p; routes.push({ F: (q.c[3] + r.c[3]) / 2, q: [q.e, r.e, r.i, q.i], h: q.p.h });
      if (q.p.tiret && t < pose) { lignes += trait([q.c, voir(q.p.tiret)]) + enTravers(q); if (q.p.piquet) lignes += `M${f(q.e[0])} ${f(q.e[1])}v${f(-0.5 * q.e[2])}`; }
      if ((q.p.mur < 0.03 && r.p.mur < 0.03) || (r.e[0] - q.e[0]) * (q.b[1] - q.e[1]) - (r.e[1] - q.e[1]) * (q.b[0] - q.e[0]) <= 0) { finir(); lever(); continue; } // pas de mur, ou un mur qui regarde de l'autre côté
      const pierre = peinte(PIERRE, 0.8 + clarte([-q.p.ty, q.p.tx, 0]) * 0.42, 0.6, 6); if (mur?.c !== pierre) { finir(); mur = { c: pierre, h: [q.e], b: [q.b] }; } mur.h.push(r.e); mur.b.push(r.b); routes[routes.length - 1].q = [q.e, q.b, r.b, r.e, r.i, q.i]; // le mur cache, lui aussi
      const au = (z) => { const a = 0.75 * m * min(1, z.p.h / 2); return [z.b[0] + a * 0.4, z.b[1] + a]; }; const kO = k === PLATEAU ? k : rang(pres(q.p.x - q.p.ty * (W + 2.4), q.p.y + q.p.tx * (W + 2.4))); if (ombre?.k !== kO) { lever(); ombre = { k: kO, h: [q.b], b: [au(q)] }; } ombre.h.push(r.b); ombre.b.push(au(r));
    }
    finir(); lever(); lignes += enTravers(l[l.length - 1]); // le morceau suivant est peut-être peint avant celui-ci, qui en recouvrirait la moitié
    const dedans = l.filter((q) => q.p.t < M.tJ - 0.05); const bord = passe.map((q) => [q.e[0], q.e[1] + 0.8]); poser(k, c + 2, ruban(l.map((q) => q.e), l.map((q) => q.i)), bitume, bitume, 0.8);
    if (bord.length > 1) poser(k, c + 3, trait(bord), null, PARAPET, 2.2, 'square'); if (dedans.length > 1) lignes += trait(dedans.map((q) => q.li)) + trait(dedans.map((q) => q.le)); poser(k, c + 4, lignes, null, LIGNES, 1.2, 'square');
  }

  // Les traces de gomme : chaque bout va dans la tranche de la route qui le porte. Elles pâlissent de cran en cran.
  for (const { l, k } of plus.traces || []) for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [l[i], l[i + 1]]; if (derriere(a[0], a[1], a[2], 0.8)) continue; const q = voir(a); const F = rang(q[3] + 0.8); poser(a[2] > M.H - 0.05 ? max(PLATEAU, F) : F, a[2] > M.H - 0.05 ? 17.4 : 5.2, trait([q, voir(b)]), null, `rgba(18,20,26,${k * 0.15})`, 0.2 * q[2], 'round'); }

  // Où mènerait chaque choix : la case est peinte sur la route, dans un cadre. Chaque morceau va dans la tranche de la route qui le porte, pour n'être recouvert par aucune autre.
  const axe = (p) => { const q = M.lieu(p <= M.fin ? p : 2 * M.fin - p); return pres(q.x, q.y); };
  for (const c of cibles) {
    const n = 8; const suite = (retrait) => { const z = retrait / M.L0; return Array.from({ length: n + 1 }, (_, i) => { const p = c.de + z + ((c.a - c.de - 2 * z) * i) / n; const b = bords(M, p, c.moitie, retrait); return { p, haut: b.haut || b.h > M.H - 0.05, q: b.bords.map(([x, y]) => pr(x, y, b.h)) }; }); }; const [contour, dedans] = [suite(0), suite(0.2)];
    for (let i = 0; i < n; i++) {
      const [a, b, u, w] = [contour[i].q, contour[i + 1].q, dedans[i].q, dedans[i + 1].q]; const k = contour[i].haut ? max(PLATEAU, rang(a[0][3] / 2 + a[1][3] / 2 + W + 0.3)) : rang(max(axe(contour[i].p), axe(contour[i + 1].p)) + 0.3); const couche = k === PLATEAU ? 17.5 : 5.25; poser(k, couche, plein([u[0], w[0], w[1], u[1]]), c.fond, c.fond, 0.6);
      poser(k, couche + 0.01, plein([a[0], b[0], w[0], u[0]]) + plein([a[1], b[1], w[1], u[1]]) + (i ? '' : plein([a[0], a[1], u[1], u[0]])) + (i < n - 1 ? '' : plein([b[0], b[1], w[1], w[0]])), c.cadre, c.cadre, 0.6);
    }
  }

  // ---------- Le sommet : un replat, la place où l'on fait demi-tour ----------
  const cote = nuance('replat', () => ternir(pay.neige < 1 ? '#eef3f8' : eclairer(etape(pay.pente, 1), 1.1))); poser(PLATEAU, 10, plein(rond(M.plateau, M.H, 36)), cote, cote, 1); poser(PLATEAU, 16, plein(rond(PLACE, M.H, 36)), bitume, bitume, 0.8);
  { const j = M.lieu(M.tJ); const l = Array.from({ length: 60 }, (_, i) => { const a = (i * TOUR) / 60; return [PLACE * 0.95 * sin(a), PLACE * 0.95 * cos(a)]; }); const libre = (q) => hypot(q[0] - j.x, q[1] - j.y) > W + 0.2; const d = l.findIndex((q, i) => libre(q) && !libre(l[(i + 59) % 60])); poser(PLATEAU, 17, trait([...l.slice(d), ...l.slice(0, d)].filter(libre).map(([x, y]) => pr(x, y, M.H))), null, LIGNES, 1.2); }

  // ---------- Les arbres, et tout ce qui borde la route ----------
  for (const [n, t] of M.arbres.entries()) {
    if (!t.bas && t.h / M.H > pay.arbres) continue; const p = pr(t.x, t.y, t.h); if (dehors([p], 3 * m) || derriere(t.x, t.y, t.h, 2.6)) continue; const formes = arbre(pay.genre, t.haut * p[2]); const i = floor(t.c * pay.feuillage.length); const k = rang(p[3]); const x = f(p[0]); const y = f(p[1]);
    for (let j = 0; j < 2; j++) poser(k, 7 + j / 10, formes[j](x, y), nuance(`arbre${i}${j}`, () => ternir(melange(pay.feuillage[i][j], pay.brume, loin * 0.3), 0.7)));
    if (enneige(M, t, gele) && !plus.secoues?.has(n)) poser(k, 7.3, BONNET(t.haut * p[2])(x, y), '#f7fafd');
  }
  const gens = []; border(M, V, { pr, rang, poser, face, clarte, dehors, derriere, nuit, pay, passages, temps, peinte, gens, plus, tombe: mouille || gele });

  // ---------- Du fond vers nous ----------
  const l = [...pente.values()]; for (const la of lots.values()) l.push(...la); for (const t of l) t.ordre = t.k * 100 + t.couche; l.sort((a, b) => a.ordre - b.ordre);
  const calques = { arriere: [], avant: [], foule: [], arche: [] }; for (const t of l) calques[t.k < 0 ? 'arriere' : t.k < FOULE_SOMMET ? 'avant' : t.k === ARCHE ? 'arche' : 'foule'].push({ ordre: t.ordre, d: t.d, fond: teindre(t.fond), trait: teindre(t.bord), large: t.large && f(t.large), bouts: t.bouts });
  // Un point du monde est-il caché ? Oui, si une pente ou une route plus proche de nous passe devant lui.
  let sommet = null; const auSommet = () => (sommet ||= [rond(M.plateau, M.H, 24), [pr(-PIC * cp, PIC * sp, M.H), pr(PIC * cp, -PIC * sp, M.H), pr(0, 0, M.H + 6.6)]]); // le replat et son rocher
  const cache = (x, y, h) => {
    const [X, Y, , F] = pr(x, y, h); if (h < M.H - 1 && F < 0 && auSommet().some((q) => dansPolygone(X, Y, q))) return true;
    return faces.some((g) => g.F > F + 1.6 && X > g.x0 && X < g.x1 && Y > g.y0 && Y < g.y1 && dansPolygone(X, Y, g.f.map((k) => [vx[k], vy[k]]))) || routes.some((g) => g.F > F + 1.6 && g.h > h + 1 && dansPolygone(X, Y, g.q));
  };
  return { ...calques, pic: pic(M, V, { pr, face, clarte, pay, peinte }).map((t) => ({ ...t, fond: teindre(t.fond), trait: teindre(t.trait), large: t.large && t.large * FIN })), bas, cache, gens };
}
function dansPolygone(x, y, l) { let dans = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const [a, b, c, d] = [l[i][0], l[i][1], l[j][0], l[j][1]]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) dans = !dans; } return dans; }
// Les arbres : la moitié au soleil, puis la moitié à l'ombre. Chaque taille n'est dessinée qu'une fois, au demi-pixel près ; il ne reste qu'à la poser à sa place.
const ARBRES = {
  sapin: (h) => [-1, 1].map((s) => { const l = [[0, 0.065], [0.27, 0.1], [0.12, 0.33], [0.22, 0.33], [0.09, 0.56], [0.16, 0.56], [0, 1]].map(([u, v]) => [f(s * u * h), f(-v * h)]); const suite = l.slice(1).map((q, i) => `${q[0] - l[i][0]} ${q[1] - l[i][1]}`).join(' '); return (x, y) => `M${x} ${y + l[0][1]}l${suite}z`; }),
  erable: (h) => [[[-0.1, 0.62, 0.24], [-0.16, 0.42, 0.16]], [[0.1, 0.42, 0.27], [-0.05, 0.54, 0.29]]].map((boules) => { const l = boules.map(([u, v, r]) => { const [R, r2] = [f(r * h), f(r * h * 0.86)]; return [f(u * h - r * h), f(-v * h), `a${R} ${r2} 0 1 0 ${2 * R} 0a${R} ${r2} 0 1 0 ${-2 * R} 0z`]; }); return (x, y) => l.map(([u, v, d]) => `M${x + u} ${y + v}${d}`).join(''); })
};
// Un sapin garde de la neige près des sommets enneigés, et partout tant qu'il neige.
export const enneige = (M, t, gele = 0) => { const pay = paysageDe(M.col); return pay.genre === 'sapin' && (gele > 0.5 || (pay.neige < 1 && !t.bas && t.h / M.H > pay.neige - 0.34 && t.h / M.H <= pay.arbres)); };
const bonnets = {}; const BONNET = (h) => (bonnets[round(h * 2)] ||= (() => { const z = round(h * 2) / 2; const bout = (l) => { const q = l.map(([u, v]) => [f(u * z), f(-v * z)]); return (x, y) => `M${x + q[0][0]} ${y + q[0][1]}l${q.slice(1).map((c, i) => `${c[0] - q[i][0]} ${c[1] - q[i][1]}`).join(' ')}z`; }; const l = [[[0, 1.01], [-0.1, 0.72], [-0.03, 0.77], [0.04, 0.7], [0.1, 0.75]], [[-0.1, 0.56], [-0.2, 0.38], [-0.1, 0.43], [0, 0.36], [0.09, 0.44], [0.2, 0.38], [0.1, 0.56], [0, 0.5]]].map(bout); return (x, y) => l.map((g) => g(x, y)).join(''); })());
const plantes = {}; const arbre = (genre, h) => { const z = round(h * 2); return ((plantes[genre] ||= [])[z] ||= ARBRES[genre](z / 2)); };

// Le rocher du sommet et son drapeau : les voitures passent derrière.
const pics = {}; const RONDS = 9;
function tailler(M) {
  const alea = hasard(M.col.id + 'pic'); const T = []; const rangs = [[PIC, 0], [PIC * 0.84, 1.5], [PIC * 0.6, 3.3], [PIC * 0.3, 5.1]].map(([r, h], j) => Array.from({ length: RONDS }, (_, i) => { const a = ((i + (j % 2) / 2) * TOUR) / RONDS; const k = 1 + (alea() - 0.5) * (j ? 0.42 : 0.16); return [r * k * sin(a) + j * 0.14, r * k * cos(a) - j * 0.05, M.H + h + (j ? (alea() - 0.5) * 0.9 : 0)]; }));
  const cime = [0.45, -0.1, M.H + 6.6]; for (let j = 0; j < 3; j++) for (let i = 0; i < RONDS; i++) { const [a, b, c, d] = [rangs[j][i], rangs[j][(i + 1) % RONDS], rangs[j + 1][i], rangs[j + 1][(i + 1) % RONDS]]; T.push(...(j % 2 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]])); } for (let i = 0; i < RONDS; i++) T.push([rangs[3][i], rangs[3][(i + 1) % RONDS], cime]);
  return { cime, faces: T.map((t) => { const [p, q, r] = t; const [u, w] = [q, r].map((z) => z.map((x, i) => x - p[i])); const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const k = -hypot(...n); const h = (p[2] + q[2] + r[2]) / 3 - M.H; return { t, n: n.map((z) => z / k), h, d: alea() }; }) };
}
function pic(M, V, { pr, face, clarte, pay, peinte }) {
  const { cime, faces } = (pics[M.col.id] ||= tailler(M)); const l = {}; const roche = nuance('roche', () => melange('#a39c90', etape(pay.pente, 1), 0.3));
  for (const { t, n, h, d } of faces) { if (face(n) < 0) continue; const c = peinte(pay.neige < 1 && h > 1.9 + d ? NEIGE : roche, 0.64 + clarte(n) * 0.52, 0.8, 24); l[c] = (l[c] || '') + plein(t.map((z) => pr(...z))); }
  const [b, c] = [pr(...cime), pr(cime[0], cime[1], cime[2] + 2)]; const k = c[2]; return [...Object.entries(l).map(([z, d]) => ({ d, fond: z, trait: z, large: 0.8 })), { d: trait([b, c]), trait: '#3c3f45', large: 1.6 }, { d: plein([c, [c[0] + 1.4 * k, c[1] + 0.42 * k], [c[0], c[1] + 0.85 * k]]), fond: '#d92b22' }];
}

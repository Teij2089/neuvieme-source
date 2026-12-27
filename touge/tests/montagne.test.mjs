// La montagne en volume, sans navigateur : la route en spirale, les voitures dessus, la caméra qui tourne autour, et le dessin.
import assert from 'node:assert/strict';
import test from 'node:test';
import { COLS } from '../donnees/cols.js';
import { FOULE } from '../donnees/public.js';
import * as J from '../src/jeu.js';
import { W, bords, cadrer, capDe, montagne, place, projeter, ranger } from '../src/montagne.js';
import { dessiner } from '../src/relief.js';

const { PI, abs, atan2, ceil, hypot } = Math; const CALQUES = ['arriere', 'avant', 'pic', 'foule', 'arche']; const tout = (D) => CALQUES.flatMap((c) => D[c]);
const COLS_EN_RELIEF = COLS.map((c) => { const col = J.colDe(c.id); return { nom: c.nom, col, M: montagne(col), fin: 2 * J.longueur(col) }; });
// La place de la montagne sur chaque écran (tailles.test.mjs) : largeur, hauteur, ce que la barre du haut en recouvre, ce que le tableau de bord en recouvre.
const CADRES = [[320, 252, 76, 15], [360, 308, 84, 15], [375, 301, 84, 15], [390, 401, 94, 15], [412, 576, 94, 15], [440, 520, 94, 15], [464, 340, 0, 0], [483, 360, 0, 0], [540, 843, 94, 15], [540, 387, 94, 15]];
const ecart = (a, b) => hypot(a.x - b.x, a.y - b.y);

test('une seule route, qui monte en spirale du pied au sommet sans jamais redescendre ni se toucher', () => {
  for (const { nom, M } of COLS_EN_RELIEF) {
    assert.equal(M.lieu(0).h, 0, `${nom} : elle part du pied`); assert.ok(abs(M.lieu(M.fin).h - M.H) < 0.01, `${nom} : elle arrive au sommet`); assert.ok(M.lieu(M.fin).a > 1.7 * 2 * PI, `${nom} : elle doit faire le tour de la montagne`); const l = []; for (let t = 0; t <= M.fin; t += 0.1) l.push(M.lieu(t));
    l.forEach((p, i) => { if (!i) return; assert.ok(p.h >= l[i - 1].h - 1e-9, `${nom} : elle redescend à la case ${p.t.toFixed(1)}`); assert.ok(p.a > l[i - 1].a, `${nom} : elle revient en arrière à la case ${p.t.toFixed(1)}`); });
    for (const p of l) for (const q of l) if (q.a - p.a > PI) assert.ok(ecart(p, q) > 2 * W + 0.3, `${nom} : les cases ${p.t.toFixed(1)} et ${q.t.toFixed(1)} se touchent`);
  }
});
test('on redescend par la même route, dans l’autre sens, sur l’autre voie', () => {
  for (const { nom, M, fin } of COLS_EN_RELIEF) {
    for (let p = 0.25; p < M.tJ - 0.8; p += 0.5) { const [monte, descend] = [place(M, p, 0), place(M, fin - p, 0)]; assert.ok(ecart(monte, descend) < 0.01 && monte.h === descend.h, `${nom} : la case ${p} n’est pas au même endroit dans les deux sens`); assert.ok(monte.tx * descend.tx + monte.ty * descend.ty < -0.99, 'le nez de l’autre côté'); assert.ok(ecart(place(M, p), place(M, fin - p)) > 1.8, `${nom} : deux voitures qui se croisent à la case ${p} se touchent`); }
    let avant = place(M, -1); for (let p = -1; p <= fin + 1; p += 0.05) { const q = place(M, p); assert.ok(hypot(ecart(q, avant), q.h - avant.h) < 1, `${nom} : la voiture saute à la case ${p.toFixed(2)}`); avant = q; }
  }
});
test('à six au même endroit, chaque voiture a sa place', () => {
  for (const { nom, M, fin } of COLS_EN_RELIEF) for (let n = 2; n <= 6; n++) for (let pos = 0; pos <= fin + 1; pos++) {
    const l = Object.values(ranger(M, Array.from({ length: n }, (_, i) => [`j${i}`, pos]))); const la = l.map((x) => place(M, x.p, x.voie)); assert.equal(l.length, n);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) assert.ok(ecart(la[i], la[j]) > 1.9, `${nom}, à ${n} sur la case ${pos} : deux voitures se touchent`);
  }
});
test('la vue suit la voiture : elle est toujours à l’écran, avec la route devant elle', () => {
  let hors = 0; let total = 0;
  for (const { nom, M, fin } of COLS_EN_RELIEF) for (const [l, h, haut, bas] of CADRES) for (let pos = 0; pos <= fin + 1; pos++) {
    const r = ranger(M, [['moi', pos]]).moi; const V = cadrer(M, { l, h, haut, p: r.p }); const pr = projeter(V); const la = place(M, r.p, r.voie); const [x, y, metre] = pr(la.x, la.y, la.h); const qui = `${nom}, ${l} × ${h}, case ${pos}`;
    assert.ok(x > 0.05 * l && x < 0.95 * l && y - 1.6 * metre > haut && y < h - bas, `${qui} : ma voiture n’est pas visible`);
    for (const n of [1, 2, 3]) if (pos + n <= fin + 1) { const b = place(M, pos + n - 0.5, 0); const [X, Y] = pr(b.x, b.y, b.h); total++; if (X < 0 || X > l || Y < haut || Y > h - bas) hors++; }
    // On monte vers la droite de l'écran, on redescend vers la gauche (dans une épingle, la voiture va et vient).
    if (pos > 2 && pos < fin - 2 && abs(pos - fin / 2) > 5 && J.tronconDe(M.col, pos).cle !== 'epingle') assert.ok(pos < fin / 2 ? abs(capDe(V, la)) < 90 : abs(capDe(V, la)) > 90, `${qui} : la voiture roule à l’envers`);
  }
  assert.ok(hors < total / 200, `${hors} cases sur ${total}, là où mène une allure, sont hors de l’écran`);
});
test('quand la course avance, la vue tourne autour de la montagne, toujours dans le même sens, puis revient', () => {
  for (const { nom, M, fin } of COLS_EN_RELIEF) {
    const tour = Array.from({ length: fin + 1 }, (_, p) => cadrer(M, { l: 390, h: 401, haut: 94, p })); const [monte, descend] = [tour.slice(0, fin / 2 - 1), tour.slice(fin / 2 + 2)]; const va = (l, sens) => l.every((v, i) => !i || sens * (v.phi - l[i - 1].phi) > 0);
    assert.ok(va(monte, 1), `${nom} : la vue recule en montant`); assert.ok(va(descend, -1), `${nom} : la vue recule en descendant`); assert.ok(monte[monte.length - 1].phi - monte[0].phi > 1.5 * 2 * PI, `${nom} : la vue doit faire le tour de la montagne`); assert.ok(tour[fin / 2].h0 > 0.95 * M.H && tour[0].h0 === 0 && tour[fin].h0 === 0, `${nom} : elle monte et redescend avec la voiture`);
  }
});
test('le dessin : juste, léger, et le même sur tous les téléphones', () => {
  for (const { nom, M, fin } of COLS_EN_RELIEF) for (const [i, [l, h, haut]] of CADRES.entries()) for (let p = i % 4; p <= fin; p += 7) {
    const V = cadrer(M, { l, h, haut, p }); const o = [{}, { nuit: 1 }, { ciel: 'pluie', force: 1 }, { ciel: 'neige', force: 0.5, nuit: 0.5 }][(i + p) % 4]; const D = dessiner(M, V, o); const traces = tout(D); const qui = `${nom}, ${l} × ${h}, case ${p}`; let poids = 0;
    for (const t of traces) { poids += t.d.length; assert.ok(t.d && !/NaN|undefined|Infinity|e[+-]/.test(t.d), `${qui} : tracé cassé ${t.d.slice(0, 60)}`); for (const c of [t.fond, t.trait]) if (c) assert.match(c, /^(#[0-9a-f]{6}|rgba?\([\d.,]+\))$/, `${qui} : couleur ${c}`); assert.ok(t.fond || t.trait, `${qui} : un tracé sans couleur`); assert.ok(!t.trait || t.large > 0, `${qui} : un trait sans épaisseur`); }
    assert.ok(traces.length > 60 && traces.length < 420, `${qui} : ${traces.length} tracés`); assert.ok(poids < 80000, `${qui} : ${ceil(poids / 1000)} Ko`); assert.deepEqual(tout(dessiner(M, V, o)), traces, `${qui} : deux fois la même vue, deux dessins différents`); for (const c of CALQUES) assert.ok(D[c].every((t, k) => !k || !(t.ordre < D[c][k - 1].ordre)), `${qui} : les tracés ne vont pas du fond vers nous`);
  }
});
test('nuit, pluie et neige changent les couleurs, pas le dessin', () => {
  const { M } = COLS_EN_RELIEF[1]; const V = cadrer(M, { l: 390, h: 401, haut: 94, p: 8 }); const couleurs = (o) => new Set(tout(dessiner(M, V, o)).flatMap((t) => [t.fond, t.trait]).filter((c) => c?.[0] === '#')); const clarte = (o) => { const l = [...couleurs(o)].map((c) => parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16)); return l.reduce((a, b) => a + b, 0) / l.length; };
  const jour = clarte({}); assert.ok(clarte({ nuit: 1 }) < 0.7 * jour, 'la nuit assombrit'); assert.ok(clarte({ ciel: 'pluie', force: 1 }) < jour, 'la pluie ternit'); assert.ok(clarte({ ciel: 'neige', force: 1 }) > jour, 'la neige blanchit'); assert.deepEqual(couleurs({ ciel: 'pluie', force: 0 }), couleurs({}), 'sans rien qui tombe, rien ne change');
});
test('les cases peintes suivent la route, sur la voie où l’on roule', () => {
  for (const { nom, M, fin } of COLS_EN_RELIEF) for (let p = 0.1; p < fin; p += 0.3) { const milieu = place(M, p); const { bords: [g, d] } = bords(M, p, true); const large = hypot(g[0] - d[0], g[1] - d[1]); assert.ok(large > 1.4 && large < 2 * W, `${nom} : case ${p.toFixed(1)} large de ${large.toFixed(1)} m`); assert.ok(ecart(milieu, { x: (g[0] + d[0]) / 2, y: (g[1] + d[1]) / 2 }) < 1.2, `${nom} : peinte à côté de la voie à la case ${p.toFixed(1)}`); }
});
test('le public attend dans les épingles et aux endroits connus, et salue les voitures', () => {
  assert.ok(Object.values(FOULE).every((n) => n > 5 && n <= 30), 'assez de monde, mais pas trop : chacun se dessine à chaque image');
  for (const { nom, col, M } of COLS_EN_RELIEF) for (let n = 1; n <= M.N; n++) {
    if (col.trace[n - 1] !== 'E' && (!col.noms?.[n] || col.trace[n - 1] === 'T')) continue; const p = 2 * n - 1; const V = cadrer(M, { l: 390, h: 401, haut: 94, p }); const la = place(M, p); const poids = (passages, temps = 1) => tout(dessiner(M, V, { passages, temps })).reduce((s, t) => s + t.d.length, 0);
    const calme = poids([]); assert.ok(poids([{ x: la.x, y: la.y, f: 1 }]) > calme + 80, `${nom}, tronçon ${n} : personne ne lève les bras`); assert.equal(poids([{ x: la.x, y: la.y, f: 0 }]), calme, 'une voiture arrêtée ne fait pas sauter la foule'); assert.equal(poids([{ x: 300, y: 300, f: 1 }]), calme, 'une voiture au loin non plus');
  }
});
test('derrière la montagne, une voiture est cachée ; devant, on la voit', () => {
  for (const { nom, M } of COLS_EN_RELIEF) for (let p = 2; p < M.tJ - 2; p += 1.5) {
    const V = cadrer(M, { l: 390, h: 401, haut: 94, p }); const { cache } = dessiner(M, V); const la = place(M, p); assert.equal(cache(la.x, la.y, la.h + 0.7), false, `${nom} : la voiture suivie est cachée à la case ${p}`);
    const dos = cadrer(M, { l: 390, h: 401, haut: 94, p, tourne: atan2(la.x, la.y) + PI - V.phi }); if (la.h < M.H - 5) assert.equal(dessiner(M, dos).cache(la.x, la.y, la.h + 0.7), true, `${nom} : on voit à travers la montagne à la case ${p}`);
  }
});

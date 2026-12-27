// Les effets, sans navigateur : ce qui s'allume, quand, et combien. Aucun ne touche aux règles : ils ne font que regarder la course.
import assert from 'node:assert/strict';
import test from 'node:test';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { COLS } from '../donnees/cols.js';
import { ENGINS } from '../donnees/engins.js';
import { PANCARTES } from '../donnees/pancartes.js';
import { paysageDe } from '../donnees/paysages.js';
import { ESCAMOTABLES, MYSTERE, VOITURES } from '../donnees/voitures.js';
import * as F from '../src/effets.js';
import * as J from '../src/jeu.js';
import { ecrire } from '../src/lettres.js';
import { cadrer, montagne, place } from '../src/montagne.js';
import { dessiner, enneige } from '../src/relief.js';
import { bottesDe } from '../src/bord.js';
import { peindre } from '../src/voiture.js';

const col = J.colDe('galibier'); const e = (plus) => ({ phase: 'recit', partie: 1, tour: 5, duree: 9000, imprevus: {}, ...plus }); const scene = (r, z, ms = (z - 1) * 1350, plus) => F.jeuDeScene(e(plus), col, 'moi', r, z, ms); const zs = Array.from({ length: 40 }, (_, i) => (i + 0.5) / 40); const max = (r, cle, plus) => Math.max(...zs.map((z) => scene(r, z, undefined, plus)[cle]));
const sain = (s, quoi) => assert.ok(!/NaN|undefined|Infinity/.test(s), `${quoi} : tracé cassé`);

test('chaque allure a ses effets, et eux seuls', () => {
  const [calme, normal, attaque, drift] = ['prudent', 'normal', 'attaque', 'drift'].map((allure) => ({ allure, de: 5, vers: 8 }));
  for (const r of [calme, normal]) for (const c of ['feu', 'derive', 'souffle', 'patine', 'pets']) assert.equal(max(r, c), 0, `${r.allure}, ${c}`);
  assert.ok(max(attaque, 'feu') > 0.9 && max(drift, 'feu') > 0.9, 'des flammes en Attaque et en Drift'); assert.equal(max(attaque, 'derive'), 0); assert.ok(max(drift, 'derive') > 0.9);
  assert.ok(max({ ...normal, turbo: true }, 'souffle') > 0.9); assert.ok(max(normal, 'patine', { tour: 1 }) > 0, 'au départ, les pneus fument');
  const bas = { allure: 'normal', de: 33, vers: 35 }; assert.equal(max(bas, 'pets'), 1, 'en descente, l’échappement pétarade'); assert.equal(max({ ...bas, allure: 'prudent' }, 'pets'), 0); assert.equal(scene(bas, 1.2, 270).freins, 1, 'après une longue descente, les freins fument'); assert.equal(scene(bas, 3, 2700).freins, 0, 'puis refroidissent'); assert.equal(scene({ ...bas, de: 5, vers: 7 }, 1.2, 270).freins, 0);
  assert.deepEqual(new Set(Object.values(scene({ issue: 'stand' }, 0.5))), new Set([0]), 'au stand, rien');
});
test('les bulles restent rares : une au plus par tour, et courte', () => {
  let n = 0; for (let tour = 1; tour <= 30; tour++) { const r = Object.fromEntries(['a', 'b', 'c', 'd'].map((id) => [id, { allure: 'attaque', de: 3, vers: 6 }])); if (F.bulleDuTour({ tour, recit: r }, 'a')) n++; } assert.ok(n >= 8 && n <= 12, `${n} bulles en trente tours d’Attaque`);
  assert.deepEqual(F.bulleDuTour({ tour: 1, recit: { moi: { allure: 'drift' }, f1: { allure: 'normal', turbo: true } } }, 'moi'), { id: 'moi', texte: 'SCRIII' }); assert.equal(F.bulleDuTour({ tour: 1, recit: { moi: { allure: 'prudent' } } }, 'moi'), null); assert.ok(F.BULLE < 1000);
});
test('les pancartes : celles de la liste, jamais deux fois la même, au bord des virages, et les mêmes chez tout le monde', () => {
  const vues = new Set();
  for (const c of COLS) for (let g = 0; g < 40; g++) { const k = J.colDe(c.id); const p = F.tirerPancartes(k, `${g}`); const l = Object.values(p); assert.deepEqual(F.tirerPancartes(k, `${g}`), p); assert.equal(new Set(l).size, l.length); for (const [n, x] of Object.entries(p)) { vues.add(x); assert.ok(k.trace[n - 1] === 'E' || k.noms[n], `${c.id}, borne ${n}`); } }
  assert.deepEqual([...vues].sort(), [...PANCARTES].sort(), 'toutes finissent par sortir');
});
test('la voiture se salit peu à peu, de ce que le col et la météo lui jettent', () => {
  for (const c of COLS) { const k = J.colDe(c.id); let avant = 0; for (let p = 0; p <= J.ligne(k); p++) { const n = F.salete(e(), k, paysageDe(k), p)?.n || 0; assert.ok(n >= avant); avant = n; } assert.equal(avant, 3); assert.equal(F.salete(e(), k, paysageDe(k), 0), null); }
  const de = (t0, tour) => F.salete(e({ imprevus: { t0 }, tour }), col, paysageDe(col), 30).couleur; assert.notEqual(de('neige4a7', 6), de('averse4a7', 6)); assert.equal(de('averse4a7', 3), paysageDe(col).terre, 'pas de boue avant la pluie');
});
test('la dépanneuse arrive, remorque, repart, et la voiture finit sur la route', () => {
  let avant = F.depanner(-100); assert.equal(avant.visible, false); for (let t = -100; t < 6000; t += 20) { const d = F.depanner(t); assert.ok(d.dehors >= 0 && d.dehors <= 1); assert.ok(Math.abs(d.dehors - avant.dehors) < 0.12, `la voiture saute à ${t}`); if (d.visible && avant.visible) assert.ok(Math.abs(d.devant - avant.devant) < 1.5, `la dépanneuse saute à ${t}`); avant = d; } assert.equal(avant.dehors, 0); assert.equal(avant.visible, false);
});
test('le donut : seulement à la toute fin du dernier récit', () => {
  const x = e({ duree: 9000 }); assert.equal(F.donut(x, 0), 0); assert.equal(F.donut(x, 9000 - J.DONUT - 10), 0); assert.equal(F.donut(x, 9000), 1); assert.equal(F.donut({ ...x, phase: 'choix' }, 9000), 0);
});
test('chaque voiture se dessine, avec ou sans décoration, et seuls les phares escamotables se lèvent', () => {
  for (const v of [...VOITURES, MYSTERE]) for (const cap of [-150, -90, 0, 33, 90, 180]) {
    const mot = J.preparer({ voiture: v.id, gomme: 'dure', reglage: 'tenue', autocollant: AUTOCOLLANTS[Math.abs(cap) % AUTOCOLLANTS.length].id, plaque: 'TOFU86' }); assert.match(mot, /^[a-z0-9]{2,20}$/, 'ce que la base accepte'); const vues = [[false, false], [false, true], [true, true]].map(([nuit, phares]) => peindre(mot, '#e5352b', [cap, 28], nuit, phares)); for (const x of vues) sain(x.traces.map((t) => t.d).join(), `${v.id} à ${cap}°`);
    const forme = (x) => x.traces.map((t) => t.d).join(); if (Math.abs(cap) < 60) assert.equal(forme(vues[0]) !== forme(vues[1]), ESCAMOTABLES.includes(v.id), `${v.id} : phares`); const { reperes } = vues[1]; for (const o of [{ sale: { n: 3, couleur: '#888888' }, essuie: true, gyro: 'police' }]) sain(F.parer(reperes, o), v.id); const f = F.animer(reperes, cap > 0, { feu: 1, pets: 1, souffle: 1, sombre: true }, 1234); assert.ok((f.dessus + f.dessous).length > 100); sain(f.dessus + f.dessous, v.id);
  }
  for (const id of Object.keys(ENGINS)) sain(peindre(id, ENGINS[id].peinture, [40, 28]).traces.map((t) => t.d).join(), id); for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') assert.ok(ecrire(c).length, `la lettre ${c} manque sur la plaque`);
});
test('le décor : traces, flammes, bottes et radars se dessinent, et tout reste léger', () => {
  for (const c of COLS) {
    const k = J.colDe(c.id); const M = montagne(k); const p = 2 * k.trace.indexOf('E') + 1; const V = cadrer(M, { l: 390, h: 401, haut: 94, p }); const la = place(M, p); const bottes = bottesDe(M); assert.ok(bottes.length > 3, `${c.id} : pas de bottes de paille`); const net = (o) => { const D = dessiner(M, V, o); return ['arriere', 'avant', 'pic', 'foule', 'arche'].flatMap((x) => D[x]).map((t) => t.d).join(); }; const nu = net({});
    const plus = { traces: [{ l: [[la.x, la.y, la.h], [la.x + 1, la.y, la.h], [la.x + 2, la.y + 1, la.h]], k: 3 }], feux: [{ x: la.x, y: la.y, f: 1, c: '255,140,48' }], radars: [{ x: la.x, y: la.y, h: la.h, eclair: 1 }] }; const plein = net({ plus }); sain(plein, c.id); assert.ok(plein.length > nu.length && plein.length < nu.length + 4000, `${c.id} : ${plein.length - nu.length}`);
    for (const z of [0, 0.4, 1]) sain(net({ plus: { bottes: new Map(bottes.map((b) => [b.cle, z])) } }), c.id); const parapluies = (ciel) => net({ ciel, force: 1 }).length; assert.ok(parapluies('pluie') > nu.length + 200, `${c.id} : pas de parapluies`); assert.equal(net({ ciel: 'pluie', force: 0 }).length, nu.length, 'ils se rangent quand ça s’arrête');
  }
  const M = montagne(col); const blancs = M.arbres.map((a, i) => [i, a]).filter(([, a]) => enneige(M, a, 0)); assert.ok(blancs.length, 'des sapins enneigés au Galibier'); const D = (o) => { let n = 0; for (let p = 1; p < 40; p += 4) { const d = dessiner(M, cadrer(M, { l: 390, h: 401, haut: 94, p }), o); n += d.arriere.length + d.avant.length; } return n; }; assert.ok(D({ plus: { secoues: new Set(blancs.map(([i]) => i)) } }) < D({}), 'un sapin secoué perd sa neige');
});

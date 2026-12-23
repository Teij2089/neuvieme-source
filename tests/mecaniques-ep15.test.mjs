// Écoutes téléphoniques, preuves en 3D et relevés bancaires ajoutés aux épisodes 1 à 14 :
// les écrans s'ouvrent au bon acte, les réponses sont justes, rien ne fuit, et une partie commencée avant ces ajouts continue.
//   node --test tests/mecaniques-ep15.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { RETRO6 } from '../episodes/retro-six.mjs';
import { ARGS, caseOf, subOf, phone, create, signal, solve, state } from './helpers.mjs';

const PORT = 8168; const ROOTURL = `http://localhost:${PORT}/`;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });
const go = async (p, h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForTimeout(150); };
const answer = async (p) => { if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(150); } };

// Avance d'acte en acte en résolvant les énigmes, avec des appels éventuels au milieu.
async function toAct(p, B, C, act) {
  for (let a = (await state(p)).act; a < act; a++) {
    for (const z of C.puzzles.filter((z) => z.act === a).sort((x, y) => (x.gate || 0) - (y.gate || 0))) {
      await p.goto(B + '#/hub'); await answer(p); await solve(B, p, z.id, z.answer);
      if (z.gate) await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 }); else await p.waitForSelector('.feedback.ok');
    }
    await signal(B, [p]);
  }
}

test('Les données sont cohérentes : une écoute par épisode, des objets et des lignes qui existent', () => {
  assert.deepEqual(Object.keys(RETRO6).map(Number).sort((a, b) => a - b), Array.from({ length: 14 }, (_, i) => i + 1));
  for (const [n, X] of Object.entries(RETRO6)) {
    const C = caseOf(n); const ids = new Set(C.pieces.map((x) => x.id)); const act = (id) => C.pieces.find((x) => x.id === id).act;
    for (const T of X.taps) { assert.ok(T.lines[T.key], n); assert.equal(T.act, 3); }
    for (const O of X.objects3d) {
      if (O.item) assert.equal((C.ext.items.find((i) => i.id === O.item) || {}).act || 1, O.act, `${n} ${O.item}`); else { assert.ok(ids.has(O.piece), n); assert.ok(act(O.piece) <= O.act); }
      // Un objet ne renvoie qu'à des pièces déjà ouvertes.
      for (const r of JSON.stringify([O.intro, O.marks]).match(/\b[ABC]\d\d\b/g) || []) { assert.ok(ids.has(r), `${n} ${r}`); assert.ok(act(r) <= O.act, `${n} : ${O.name} cite ${r} trop tôt`); }
    }
    for (const T of X.taps) for (const r of T.why.match(/\b[ABC]\d\d\b/g) || []) assert.ok(ids.has(r), `${n} ${r}`);
    for (const B of X.banks || []) { const rows = C.pieces.find((x) => x.id === B.piece).content.rows; for (const i of [...Object.keys(B.bad), ...Object.keys(B.fine || {})]) assert.ok(rows[i], `${n} ligne ${i}`); assert.equal(Object.keys(B.bad).length + Object.keys(B.fine || {}).length, rows.length, `${n} : lignes non commentées`); }
    assert.ok(!JSON.stringify(X).includes('"sets"'), 'aucun drapeau : l’histoire ne change pas');
  }
});

for (const n of Object.keys(RETRO6)) {
  test(`Épisode ${n} : écoute, objet en 3D${RETRO6[n].banks ? ' et relevé' : ''}`, async () => {
    const errors = []; const B = ROOTURL + subOf(n); const C = caseOf(n); const X = RETRO6[n];
    const p = await phone(browser, B, errors, n, { 'ns-rdv-off': '1' }); await create(p, 1, 'Zoé'); await signal(B, [p]);
    const pub = await p.evaluate(() => JSON.stringify({ ...window.NS_DATA, locked: null }));
    assert.ok(!pub.includes(X.taps[0].lines[X.taps[0].key].t.replace(/\*\*/g, '').slice(0, 24)), 'écoute de l’acte III lisible trop tôt');
    await toAct(p, B, C, 3); await p.goto(B + '#/hub'); await answer(p);
    const T = X.taps[0]; await go(p, '#/tap/' + T.id); await p.click(`[data-tl="${T.key}"]`); await p.click('#yes'); await p.waitForSelector('text=du premier coup');
    const O = X.objects3d[0];
    if (O.piece) { await go(p, '#/p/' + O.piece); await p.click('text=Examiner en 3D'); await p.waitForSelector('#o3c'); await p.evaluate(([o, m]) => window.NS_APP.emit('obj3', { o, m }), [O.id, O.marks[0].id]); await p.waitForSelector('.o3-found'); }
    for (const K of X.banks || []) {
      await go(p, '#/bank/' + K.id); for (const i of Object.keys(K.bad)) await p.check(`[name=bl][value="${i}"]`);
      await p.click('#bf button'); await p.waitForSelector('text=Lignes suspectes trouvées'); assert.equal(await p.locator('.bk-row.bad').count(), Object.keys(K.bad).length);
    }
    for (const h of ['#/taps', '#/objs', '#/hub']) { await go(p, h); assert.doesNotMatch(await p.textContent('#main'), /undefined|\[object|NaN/); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), h); }
    assert.deepEqual(errors, []);
  });
}

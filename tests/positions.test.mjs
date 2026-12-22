// Examen du corps et reconstitution jouée : chaque bouton, lieu et pion est à sa place sur l'image, et chaque « + » se touche.
//   SHOTS=dossier node --test tests/positions.test.mjs   (garde aussi des captures)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { EPISODES } from '../src/build/lib.mjs';
import { ARGS, caseOf, subOf, phone, create, signal } from './helpers.mjs';

const PORT = 8154; const ROOTURL = `http://localhost:${PORT}/`;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

// Écart (en px) entre le centre de chaque élément et le point prévu par les données.
const gaps = (p, sel, pts) => p.$$eval(sel, (els, pts) => els.map((el, i) => {
  const s = el.closest('.stage'); const r = s.getBoundingClientRect(); const b = el.getBoundingClientRect(); const q = pts[i];
  return Math.hypot(b.x + b.width / 2 - (r.x + s.clientLeft + q[0] * s.clientWidth), b.y + b.height / 2 - (r.y + s.clientTop + q[1] * s.clientHeight));
}), pts);
const shot = async (p, sel, name) => { if (process.env.SHOTS) await p.locator(sel).screenshot({ path: `${process.env.SHOTS}/${name}.png` }); };

for (const { num } of EPISODES) {
  test(`Épisode ${num} : boutons d’examen et plan de la reconstitution bien placés`, async () => {
    const errors = []; const BASE = ROOTURL + subOf(num); const C = caseOf(num);
    const p = await phone(browser, BASE, errors, 'p', { 'ns-rdv-off': '1' });
    await create(p, 1, 'Lina'); await signal(BASE, [p]);
    for (const act of [1, 2]) { // on franchit les actes I et II pour que tout soit ouvert
      const gate = C.puzzles.find((z) => z.act === act && z.gate);
      await p.evaluate(([z, ans, g]) => window.NS_APP.emit('solve', { z, ans, gate: g }), [gate.id, gate.answer.toLowerCase().replace(/[^a-z0-9,]/g, ''), gate.gate]);
      await p.waitForFunction((n) => window.NS_APP.G.act === n, act + 1); await signal(BASE, [p]);
    }
    const D = await p.evaluate(() => ({ au: window.NS_APP.X('autopsy'), reco: window.NS_APP.recoData() || null }));
    assert.ok(D.au.length, 'au moins un examen du corps');
    for (const A of D.au) {
      await p.goto(BASE + '#/autopsy/' + A.id); await p.waitForSelector('.au-zone');
      const g = await gaps(p, '.au-zone', A.zones.map((z) => [z.x / A.w, z.y / A.h]));
      assert.equal(g.length, A.zones.length); g.forEach((d, i) => assert.ok(d < 1.5, `${A.id}/${A.zones[i].id} : décalé de ${Math.round(d)} px`));
      await shot(p, '.au-stage', `ep${num}-${A.id}`);
      for (const z of A.zones) {
        await p.click(`.au-zone[data-z="${z.id}"]`, { timeout: 5000 });
        if (await p.locator('#dlg[open] #yes').count()) await p.click('#yes');
        await p.waitForSelector(`.au-zone.done[data-z="${z.id}"]`); await p.waitForSelector('#aures');
      }
    }
    if (D.reco) {
      const R = D.reco; const w = R.w || 1000; const h = R.h || 640;
      await p.evaluate((R) => { for (const c of R.cast) for (const s of R.slots) window.NS_APP.emit('rset', { c: c.id, s, v: R.places[0].id }); }, R);
      await p.goto(BASE + '#/reco'); await p.waitForSelector('.rplace');
      const g = await gaps(p, '.rplace', R.places.map((q) => [q.x / w, q.y / h]));
      assert.equal(g.length, R.places.length); g.forEach((d, i) => assert.ok(d < 1.5, `reconstitution/${R.places[i].id} : décalé de ${Math.round(d)} px`));
      await p.click('#rplay'); await p.waitForSelector('.rtok');
      const t = await gaps(p, '.rtok', R.cast.map(() => [R.places[0].x / w, R.places[0].y / h]));
      assert.equal(t.length, R.cast.length); assert.ok(t.every((d) => d < 60), 'pions autour de leur lieu : ' + t.map(Math.round));
      await shot(p, '.reco-stage', `ep${num}-reco`);
    }
    assert.deepEqual(errors, []);
  });
}

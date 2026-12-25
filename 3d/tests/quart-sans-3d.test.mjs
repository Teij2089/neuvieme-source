// « Un quart de tour » sur un téléphone qui ne sait pas afficher la 3D : tout reste jouable, en listes.
//   node --test 3d/tests/quart-sans-3d.test.mjs
import { test, before, after } from 'node:test';

process.env.NS3D_EP = 'un-quart-de-tour'; const { assert, serve3, launch, phone, create, signal, state, text, clean, go } = await import('./helpers.mjs'); const { acte1, acte2, acte3, finale } = await import('./quart.mjs');
let S, browser;
before(async () => { S = await serve3(); browser = await launch({ gl: false }); });
after(async () => { await browser.close(); await S.close(); });

test('« Un quart de tour » sans 3D : partie complète en listes', async (t) => {
  const errors = []; const p = await phone(browser, S.ep, errors, 'solo', { clock: '2033-12-09T04:00:00' }); p.flat = true; assert.equal(await p.evaluate(() => window.NS_APP.ui3.ok), false);
  await create(p, 1, 'Camille'); await signal([p]); assert.equal((await state(p)).act, 1); assert.match(await text(p), /Objectifs/);
  await t.test('Acte I', async () => { await acte1(p); assert.deepEqual(errors, []); });
  await t.test('Acte II', async () => { await acte2(p); assert.deepEqual(errors, []); });
  await t.test('Acte III', async () => { await acte3(p); assert.deepEqual(errors, []); });
  await t.test('Accusation, procès, épilogue, film', async () => { await finale(p); assert.deepEqual(errors, []); });
  await go(p, '#/settings'); await clean(p, 'réglages');
});

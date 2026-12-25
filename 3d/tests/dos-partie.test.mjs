// Partie solo complète du « Dos tourné », en 3D : chaque mécanique est jouée à l'écran, du doigt.
//   node --test 3d/tests/dos-partie.test.mjs        (compter quelques minutes : la carte graphique du test est logicielle)
import { test, before, after } from 'node:test';

process.env.NS3D_EP = 'le-dos-tourne'; const { EP, assert, serve3, launch, phone, create, signal, state } = await import('./helpers.mjs'); const { acte1, acte2, acte3, finale } = await import('./dos.mjs');
let S, browser;
before(async () => { assert.equal(EP.slug, 'le-dos-tourne'); S = await serve3(); browser = await launch(); });
after(async () => { await browser.close(); await S.close(); });

test('« Le dos tourné », partie solo complète en 3D : trois actes, toutes les mécaniques, accusation, procès et film', async (t) => {
  const errors = []; const p = await phone(browser, S.ep, errors, 'solo', { clock: '2034-12-01T04:00:00' });
  await create(p, 1, 'Camille'); await signal([p]); assert.equal((await state(p)).act, 1);
  await t.test('Acte I', async () => { await acte1(p); assert.deepEqual(errors, []); });
  await t.test('Acte II', async () => { await acte2(p); assert.deepEqual(errors, []); });
  await t.test('Acte III', async () => { await acte3(p); assert.deepEqual(errors, []); });
  await t.test('Accusation, procès, épilogue, film', async () => { await finale(p); assert.deepEqual(errors, []); });
});

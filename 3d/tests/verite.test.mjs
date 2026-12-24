// Une équipe bloquée à l'acte III peut abandonner et se faire raconter la vérité ; avant l'acte III, rien ne la donne.
//   node --test 3d/tests/verite.test.mjs
import { test, before, after } from 'node:test';
import { assert, C, serve3, launch, phone, go, text, hash, create, link, signal, solved, tapEl, yes, settle } from './helpers.mjs';

let S, browser;
before(async () => { S = await serve3(); browser = await launch(); });
after(async () => { await browser.close(); await S.close(); });

const plat = (s) => s.replace(/<[^>]+>|\*\*/g, '').replace(/[\s\u00a0\u202f]+/g, ' ').trim(); const clef = plat(C.solution.summary).slice(0, 60);

test('Abandonner à deux : fermé aux actes I et II, puis la vérité se raconte sur les deux téléphones, film compris', async () => {
  const errors = []; const a = await phone(browser, S.ep, errors, 'Camille', {}), b = await phone(browser, S.ep, errors, 'Tom', { w: 360, h: 640 });
  await create(a, 2, 'Camille', 'A'); await link(a, b, S.ep, 'Tom', 'B'); await signal([a, b]);
  const ferme = async () => { for (const h of ['#/truth', '#/epilogue']) { await go(a, h); await a.waitForTimeout(150); assert.equal(await a.locator('#trgo').count(), 0); assert.ok(!plat(await text(a)).includes(clef), h + ' ne raconte rien'); } };
  await ferme(); await solved(a, 'acte2'); await signal([a, b]); await ferme(); await solved(a, 'acte3'); await signal([a, b]);
  // Acte III : on prévient, on confirme, et l'épilogue s'ouvre.
  await go(a, '#/truth'); await a.waitForSelector('#trgo', { state: 'attached' }); assert.match(await text(a), /abandonnez l’enquête/); await tapEl(a, '#trgo'); assert.match(await text(a, '#dlg'), /toute l’équipe/); await yes(a); await a.waitForFunction(() => location.hash === '#/epilogue'); await settle(a);
  // Le coéquipier y a droit aussi, sans code à recopier, même après un rechargement.
  await b.waitForFunction(() => window.NS_APP.G.truth); await b.reload(); await b.waitForFunction(() => window.NS_APP && window.NS_APP.G.truth && window.NS_APP.L.epi);
  for (const p of [a, b]) { await go(p, '#/epilogue'); assert.ok(plat(await text(p)).includes(clef), p.label + ' : la vérité est racontée'); await go(p, '#/film'); await settle(p); assert.equal(await p.evaluate(() => window.NS3D.stage.ok), true); assert.ok(plat(await text(p)).length > 20); }
  assert.notEqual(await hash(b), ''); assert.deepEqual(errors, []);
});

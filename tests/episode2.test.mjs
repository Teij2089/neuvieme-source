// Tests de bout en bout de l'épisode 2, « La Servante », et de la cohabitation des deux épisodes.
//   npm run test:ep2
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8133; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'la-servante/';
const C = caseOf('2'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
const ans = (id) => C.puzzles.find((z) => z.id === id).answer;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

test('Choix de l’enquête à l’accueil, parties séparées entre les deux épisodes', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /La Servante/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/la-servante/'));
  assert.match(await p.title(), /^La Servante/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  // Retour à l'épisode 1 : aucune partie en cours ; la partie de l'épisode 2 est intacte.
  await p.goto(ROOTURL); await p.waitForSelector('text=Créer une partie');
  assert.equal(await p.evaluate(() => window.NS_APP.GAME.gid || null), null);
  await p.goto(BASE); await p.waitForFunction(() => !!window.NS_APP.GAME.gid);
  assert.equal((await state(p)).act, 1);
  const keys = await p.evaluate(() => Object.keys(localStorage).sort());
  assert.ok(keys.includes('ls-game-v1') && !keys.includes('ns-game-v1'), keys.join());
  assert.deepEqual(errors, []);
});

test('Solo : partie complète de « La Servante », téléphone et ordinateur déchiffrés, aveu, accusation, épilogue', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'solo', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  await p.goto(BASE + '#/p/A01'); await p.waitForSelector('.paper-wrap'); await p.waitForSelector('.pnav');
  await solve(BASE, p, 'tablette', '1987'); await p.waitForSelector('.feedback.bad');
  for (const act of [1, 2, 3]) {
    for (const z of C.puzzles.filter((x) => x.act === act)) {
      await solve(BASE, p, z.id, z.answer);
      if (z.gate) { await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 }); await signal(BASE, [p]); }
      else await p.waitForSelector('.feedback.ok', { timeout: 15000 });
    }
  }
  const s = await state(p); assert.equal(s.act, 3); assert.equal(s.solved.length, C.puzzles.length);
  await p.goto(BASE + '#/tablet'); await p.waitForSelector('text=Gilles A.');
  await p.goto(BASE + '#/mail'); await p.waitForSelector('text=Déclaration de paternité');
  // Interrogatoire du suspect principal : une question, une réponse.
  await p.goto(BASE + '#/i/arbogast'); await p.locator('[data-q]').first().click(); await p.waitForSelector('.bubble.them');
  await p.reload(); await p.waitForSelector('#main h1');
  assert.equal((await state(p)).solved.length, C.puzzles.length);
  await accuse(BASE, p, { ...RIGHT, qui: 'malo' }); await p.waitForSelector('text=Accusation rejetée');
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  const score = +(await p.locator('.score').innerText()).match(/\d+/)[0];
  assert.equal(score, 100 - C.hintCosts.wrongAccusationPenalty);
  await p.click('text=Lire l’épilogue'); await p.waitForSelector('text=Épilogue');   assert.deepEqual(errors, []);
});

test('2 joueurs reliés : téléphone ouvert par l’un visible chez l’autre, pièce transmise, enveloppe 2 ensemble', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina', 'A'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solve(BASE, B, 'tablette', ans('tablette'));
  await A.goto(BASE + '#/tablet'); await A.waitForSelector('text=Gilles A.', { timeout: 15000 });
  // A02 est au dossier B : A la demande, B la transmet depuis l'onglet Équipe.
  await A.goto(BASE + '#/p/A02'); await A.click('#req');
  await B.goto(BASE + '#/team'); await B.click('[data-give="A02"]', { timeout: 15000 });
  await A.waitForSelector('.paper-wrap', { timeout: 15000 });
  await B.goto(BASE + '#/hub'); // l'onglet Équipe reste accessible pendant l'attente : on se place sur l'accueil
  for (const z of ['deplace', 'contra']) { await solve(BASE, A, z, ans(z)); await A.waitForSelector('.feedback.ok', { timeout: 15000 }); }
  await solve(BASE, A, 'acte2', ans('acte2'));
  await B.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  await signal(BASE, [A, B]);
  assert.equal((await state(B)).act, 2); assert.equal((await state(A)).act, 2);
  assert.deepEqual(errors, []);
});

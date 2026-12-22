// Tests de bout en bout de l'épisode 7, « Vin d'honneur » : accueil à sept enquêtes, sauvegarde propre,
// partie solo complète (réalité augmentée, appel du chef, test ADN, plan 3D, lampe torche,
// reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep7
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8145; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'vin-d-honneur/';
const C = caseOf('7'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
const ans = (id) => C.puzzles.find((z) => z.id === id).answer;
const MIN = 60000;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

async function clockPhone(errors, label) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('ns-rdv-off', '1'); localStorage.setItem('ns-access-v1', '{"all":1}'); });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label} : ${e.message}`));
  await page.clock.install({ time: new Date('2027-10-31T14:00:00') });
  await page.goto(BASE);
  return page;
}
const G = (p, fn, a) => p.evaluate(fn, a);
const emit = (p, k, d) => p.evaluate(([k, d]) => window.NS_APP.emit(k, d), [k, d]);
const flag = (p, f) => p.evaluate((f) => window.NS_APP.hasFlag(f), f);
const go = async (p, h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForTimeout(150); };
const tick = async (p, ms) => { await p.clock.runFor(ms); await p.waitForTimeout(80); };
const solveAll = async (p, ids) => { for (const z of ids) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); } };
const gate = async (p, id) => { await solve(BASE, p, id, ans(id)); await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 }); };

test('Accueil : sept enquêtes au choix, l’épisode 7 a sa propre sauvegarde et son numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  const home = await p.textContent('.episodes');
  for (const t of [/La Neuvième Source/, /La Servante/, /Le Dernier Ferry/, /La Nuit des Automates/, /Hors antenne/, /Neige noire/, /Vin d’honneur/]) assert.match(home, t);
  await p.getByRole('link', { name: /Vin d’honneur/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/vin-d-honneur/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('vh-game-v1') && !keys.includes('nn-game-v1'), keys.join());
  assert.deepEqual(errors, []);
});

test('Solo complet : réalité augmentée, appel du chef, lampe torche, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '14:00');
  // Réalité augmentée de la galerie de l'Horloge.
  await go(p, '#/ar/galerie'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'galerie', h: h.id });
  assert.equal(await flag(p, 'second_rond'), true);
  assert.equal(await G(p, () => !!window.NS_APP.G.items.telephone), true, 'téléphone sous scellé');
  await solveAll(p, ['montre', 'chute', 'montreal']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Appel de la capitaine : deux bonnes réponses, puis une mauvaise.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  for (const o of [0, 0, 1]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  assert.equal(await flag(p, 'maxence_libre'), true); assert.equal(await flag(p, 'requisition_aurelien'), false);
  // Lampe torche dans l'escalier à vis : la seconde flûte, sans laquelle le test ADN est impossible.
  await go(p, '#/dna'); assert.equal(await p.locator('[data-dna]:not([disabled])').count(), 0, 'pas de test sans prélèvement');
  await go(p, '#/scene/escalier'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'escalier'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.escalier || {})).sort(), S.hot.map((h) => h.id).sort());
  assert.equal(await G(p, () => !!window.NS_APP.G.items.flute2), true);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="aurelien"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_aurelien'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_aurelien'), true);
  // Plan 3D : seule la clé de famille évite la cour.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  assert.match(await p.textContent('#main'), /fumeurs/);
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('maxence', 'salle', 'galerie', true), /Aucun passage/);
  assert.match(await tryRoute('aurelien', 'salle', 'galerie', true), /Passage possible/);
  assert.match(await tryRoute('solene', 'regie', 'galerie', false), /Passage possible/);
  assert.equal(await flag(p, 'plan_chapelle'), true); assert.equal(await flag(p, 'plan_maxence'), true);
  await solveAll(p, ['borne', 'photomaton', 'alibi']); await gate(p, 'sursis');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes), en temps universel.
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await p.click('[data-wm="aurelien"][data-to="galerie"]');
  await step(11); await emit(p, 'wmove', { c: 'aurelien', to: 'salle' });          // 00 h 41
  await step(6); await emit(p, 'wmove', { c: 'aurelien', to: 'regie' });           // 00 h 47
  await step(11); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_aurelien'), true);
  // Aveu en direct.
  for (let i = 0; i < 30 && !(await p.isVisible('#ring')); i++) await tick(p, 10000);
  await p.click('#rgOk'); await p.waitForFunction(() => location.hash === '#/crack/aurelien'); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'B07'], [1, 'adn_aurelien'], [2, 'C11']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'aurelien_aveu'), true);
  await solveAll(p, ['complice', 'etiquette', 'mobile']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, test ADN partagé, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['montre', 'chute', 'montreal']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'find', { sc: 'escalier', h: 'flute' });
  await emit(A, 'dna', { s: 'aurelien' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await solveAll(A, ['borne', 'photomaton', 'alibi']); await gate(A, 'sursis');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="aurelien"]', bid);
  await A.selectOption('[data-wc="solene"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="solene"]');
  assert.equal(await A.locator('[data-wm="aurelien"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="aurelien"]', { timeout: 15000 });
  await B.click('[data-wm="aurelien"][data-to="chapelle"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.aurelien.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

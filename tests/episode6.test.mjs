// Tests de bout en bout de l'épisode 6, « Neige noire » : accueil à six enquêtes, sauvegarde propre,
// partie solo complète (réalité augmentée, appel du chef, test ADN, plan 3D, lampe torche,
// reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep6
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8144; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'neige-noire/';
const C = caseOf('6'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2027-02-14T14:00:00') });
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

test('Accueil : six enquêtes au choix, l’épisode 6 a sa propre sauvegarde et son numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  const home = await p.textContent('.episodes');
  for (const t of [/La Neuvième Source/, /La Servante/, /Le Dernier Ferry/, /La Nuit des Automates/, /Hors antenne/, /Neige noire/]) assert.match(home, t);
  await p.getByRole('link', { name: /Neige noire/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/neige-noire/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('nn-game-v1') && !keys.includes('ha-game-v1'), keys.join());
  assert.deepEqual(errors, []);
});

test('Solo complet : réalité augmentée, appel du chef, test ADN, plan 3D, lampe torche, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '14:00');
  // Réalité augmentée du local à skis.
  await go(p, '#/ar/skis'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'skis', h: h.id });
  assert.equal(await flag(p, 'crochet_vide'), true);
  assert.equal(await G(p, () => !!window.NS_APP.G.items.sonnaille), true, 'sonnaille sous scellé');
  await solveAll(p, ['message', 'arme', 'saisonnier']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Appel du chef : une bonne réponse par question.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  for (const o of [0, 0, 1]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  assert.equal(await flag(p, 'lucas_libre'), true); assert.equal(await flag(p, 'requisition_claire'), false);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="claire"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_claire'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_claire'), true);
  // Plan 3D : de jour, impossible de descendre sans être vu ; dans le noir, possible.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  assert.match(await p.textContent('#main'), /sans être vu|veilleur/);
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('claire', 'bureau', 'skis', true), /Aucun passage/);
  assert.match(await tryRoute('claire_noir', 'bureau', 'skis', true), /Passage possible/);
  assert.match(await tryRoute('lucas', 'cuisine', 'skis', false), /Aucun passage/);
  assert.equal(await flag(p, 'plan_noir'), true); assert.equal(await flag(p, 'plan_lucas'), true);
  // Lampe torche dans l'escalier de service : la boucle d'oreille.
  await go(p, '#/scene/escalier'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'escalier'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.escalier || {})).sort(), S.hot.map((h) => h.id).sort());
  assert.equal(await G(p, () => !!window.NS_APP.G.items.perle), true);
  await solveAll(p, ['manuel', 'coffre', 'alibi']); await gate(p, 'panne');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await p.click('[data-wm="claire"][data-to="escalier"]'); await emit(p, 'wmove', { c: 'bruno', to: 'atelier' });
  await step(5); await emit(p, 'wmove', { c: 'claire', to: 'skis' });              // 22 h 49
  await step(2); await emit(p, 'wmove', { c: 'bruno', to: 'groupe' });             // 22 h 51
  await step(1); await emit(p, 'wmove', { c: 'claire', to: 'bar' });               // 22 h 52
  await step(21); await emit(p, 'wmove', { c: 'bruno', to: 'atelier' });           // 23 h 13
  await step(2); await emit(p, 'wmove', { c: 'bruno', to: 'bureau' });             // 23 h 15
  await step(9); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_claire'), true); assert.equal(await flag(p, 'walk_bruno'), true);
  // Aveu en direct.
  for (let i = 0; i < 30 && !(await p.isVisible('#ring')); i++) await tick(p, 10000);
  await p.click('#rgOk'); await p.waitForFunction(() => location.hash === '#/crack/claire'); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'C13'], [1, 'adn_claire'], [2, 'C02']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'claire_aveu'), true);
  await solveAll(p, ['complice', 'signature', 'mobile']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, test ADN partagé, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await emit(A, 'arfind', { ar: 'skis', h: 'sonnaille' });
  await solveAll(A, ['message', 'arme', 'saisonnier']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'dna', { s: 'claire' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await solveAll(A, ['manuel', 'coffre', 'alibi']); await gate(A, 'panne');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="claire"]', bid);
  await A.selectOption('[data-wc="bruno"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="bruno"]');
  assert.equal(await A.locator('[data-wm="claire"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="claire"]', { timeout: 15000 });
  await B.click('[data-wm="claire"][data-to="escalier"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.claire.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

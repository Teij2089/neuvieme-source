// Tests de bout en bout de l'épisode 8, « Cent jours de nuit » : accueil, cadenas et code d'accès, sauvegarde propre,
// partie solo complète (réalité augmentée, appel du chef, test ADN, plan 3D, lampe torche,
// reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep8
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8148; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'cent-jours-de-nuit/';
const C = caseOf('8'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2027-06-22T14:00:00') });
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


test('Accueil : l’épisode 8 est au choix, avec sa propre sauvegarde et le numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /Cent jours de nuit/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/cent-jours-de-nuit/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('cj-game-v1') && !keys.includes('nn-game-v1'), keys.join());
  assert.deepEqual(errors, []);
});

// Les vrais codes ne sont pas dans le dépôt : le test remplace, dans la page servie, les empreintes par celles de codes de test.
const T_CODE = 'ESSAI-1234', T_OTHER = 'AUTRE-5678', T_MASTER = 'PASSE-99887766';
async function lockedPhone(errors, url) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => localStorage.setItem('ns-rdv-off', '1'));
  await ctx.route('**/data.js*', async (r) => {
    const res = await r.fetch(); const D = JSON.parse((await res.text()).replace(/^window\.NS_DATA=/, '').replace(/;\s*$/, ''));
    const h = (c) => crypto.pbkdf2Sync(c.replace(/[^A-Z0-9]/g, ''), D.access.salt, D.access.iter, 32, 'sha256').toString('hex');
    for (const k of Object.keys(D.access.episodes)) assert.match(D.access.episodes[k], /^[0-9a-f]{64}$/);
    assert.ok(D.access.episodes['8'] && D.access.master, 'empreinte de l’épisode 8 et du code maître publiées');
    D.access.episodes['8'] = h(T_CODE); D.access.episodes['5'] = h(T_OTHER); D.access.master = h(T_MASTER);
    await r.fulfill({ response: res, body: `window.NS_DATA=${JSON.stringify(D)};` });
  });
  const p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(e.message)); await p.goto(url); return p;
}
const enter = async (p, code) => { await p.fill('#acc', code); await p.click('#accf button'); await p.waitForFunction(() => { const m = document.querySelector('#accmsg'); return !m || (m.textContent && m.textContent !== 'Vérification…'); }, null, { timeout: 15000 }); };

test('Code d’accès : cadenas, mauvais code, code d’une autre enquête, bon code, lien direct', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE + '#/setup');
  await p.waitForSelector('#acc');
  assert.equal(await p.locator('text=Créer une partie').count(), 0);
  await enter(p, 'ESSAI-0000'); assert.match(await p.textContent('#accmsg'), /ne marche pas/);
  await enter(p, T_OTHER); assert.match(await p.textContent('#accmsg'), /autre enquête.*Hors antenne/s);
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('8')), false);
  await enter(p, 'essai 1234'); await p.waitForSelector('text=Combien d’enquêteurs ?'); // l'écran visé par le lien s'ouvre
  await p.goto(BASE); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('#acc');
  const h = await p.textContent('.episodes'); assert.match(h, /Cent jours de nuit/);
  assert.match(await p.textContent('.episodes .current'), /Neige noire[^]*🔒/);
  assert.deepEqual(errors, []);
});

test('Code maître : il ouvre l’épisode 8 et les autres', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE);
  await p.waitForSelector('#acc'); await enter(p, T_MASTER.toLowerCase()); await p.waitForSelector('text=Créer une partie');
  for (const s of ['', 'neige-noire/', 'cent-jours-de-nuit/']) { await p.goto(ROOTURL + s); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Solo complet : réalité augmentée, appel de la capitaine, lampe torche, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '14:00');
  // Réalité augmentée du mât n° 8.
  await go(p, '#/ar/mat8'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'mat8', h: h.id });
  assert.equal(await flag(p, 'mousqueton_nu'), true);
  assert.equal(await G(p, () => !!window.NS_APP.G.items.montre && !!window.NS_APP.G.items.pince), true, 'montre et pince sous scellé');
  await solveAll(p, ['message', 'fil', 'satellite']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Appel de la capitaine : la bonne réponse, la libération de Théo, puis une demande sur la mauvaise personne.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  for (const o of [0, 0, 1]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  assert.equal(await flag(p, 'theo_libre'), true); assert.equal(await flag(p, 'dossier_judith'), false);
  // Pas de test ADN avant d'avoir fouillé la carothèque.
  await go(p, '#/dna'); assert.match(await p.textContent('#main'), /fouillez la carothèque/);
  // Lampe torche dans la carothèque : la carotte et la peau du loquet.
  await go(p, '#/scene/carotheque'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'carotheque'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.carotheque || {})).sort(), S.hot.map((h) => h.id).sort());
  assert.equal(await G(p, () => !!window.NS_APP.G.items.peau && !!window.NS_APP.G.items.carotte), true);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="judith"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_judith'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_judith'), true);
  // Plan 3D : Judith et Denis passent sans être vus ; Théo n'a pas la clé.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('judith', 'labo', 'carotheque', true), /Passage possible/);
  assert.match(await tryRoute('denis', 'carotheque', 'dehors', true), /Passage possible/);
  assert.match(await tryRoute('theo', 'salle', 'carotheque', false), /Aucun passage/);
  assert.equal(await flag(p, 'plan_rampe'), true); assert.equal(await flag(p, 'plan_theo'), true);
  await solveAll(p, ['arme', 'trajet', 'alibi']); await gate(p, 'lieu');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await p.click('[data-wm="judith"][data-to="carotheque"]');
  await step(16); await emit(p, 'wmove', { c: 'judith', to: 'labo' });              // 21 h 36
  await step(9); await emit(p, 'wmove', { c: 'judith', to: 'salle' });              // 21 h 45
  await step(5); await emit(p, 'wmove', { c: 'denis', to: 'carotheque' });          // 21 h 50
  await step(9.5); await emit(p, 'wmove', { c: 'denis', to: 'dehors' });            // 21 h 59
  await step(17.5); await emit(p, 'wmove', { c: 'denis', to: 'centrale' });         // 22 h 17
  await step(19); await emit(p, 'wmove', { c: 'denis', to: 'garage' });             // 22 h 36
  await step(10); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_judith'), true); assert.equal(await flag(p, 'walk_denis'), true);
  // Aveu en direct.
  for (let i = 0; i < 30 && !(await p.isVisible('#ring')); i++) await tick(p, 10000);
  await p.click('#rgOk'); await p.waitForFunction(() => location.hash === '#/crack/judith'); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'B04'], [1, 'adn_judith'], [2, 'C02']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'judith_aveu'), true);
  await solveAll(p, ['complice', 'jumelles', 'mobile']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Toutes les pièces, scènes et interrogatoires s’affichent sans « undefined »', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'u', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Zoé'); await signal(BASE, [p]);
  await solveAll(p, ['message', 'fil', 'satellite']); await gate(p, 'heure'); await signal(BASE, [p]);
  await solveAll(p, ['arme', 'trajet', 'alibi']); await gate(p, 'lieu'); await signal(BASE, [p]);
  const pages = [...C.pieces.map((x) => '#/p/' + x.id), ...C.suspects.flatMap((s) => ['#/s/' + s.id, '#/i/' + s.id]), ...C.ext.map.places.map((x) => '#/place/' + x.id), ...C.puzzles.map((z) => '#/z/' + z.id),
    '#/map', '#/role', '#/phone', '#/items', '#/frise', '#/carnet', '#/board', '#/news/2', '#/news/3', '#/rules', '#/dna', '#/plan3d', '#/walk', '#/accuse', '#/scene/centrale', '#/scene/atelier', '#/autopsy/au1', '#/confront/pince'];
  for (const h of pages) { await go(p, h); const t = await p.textContent('#main'); assert.doesNotMatch(t, /undefined|\[object|NaN/, h); assert.ok(t.trim().length > 20, h + ' : page vide'); }
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, test ADN partagé, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['message', 'fil', 'satellite']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'find', { sc: 'carotheque', h: 'peau' });
  await emit(A, 'dna', { s: 'judith' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await solveAll(A, ['arme', 'trajet', 'alibi']); await gate(A, 'lieu');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="judith"]', bid);
  await A.selectOption('[data-wc="denis"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="denis"]');
  assert.equal(await A.locator('[data-wm="judith"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="judith"]', { timeout: 15000 });
  await B.click('[data-wm="judith"][data-to="labo"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.judith.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

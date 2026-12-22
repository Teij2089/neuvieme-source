// Tests de bout en bout de l'épisode 9, « Sous silence » : accueil, cadenas et code d'accès, sauvegarde propre,
// partie solo complète (réalité augmentée, appel du chef, test ADN, plan 3D, lampe torche,
// reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep9
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8150; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'sous-silence/';
const C = caseOf('9'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2028-02-11T14:00:00') });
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


test('Accueil : l’épisode 9 est au choix, avec sa propre sauvegarde et le numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /Sous silence/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/sous-silence/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('ss-game-v1') && !keys.includes('nn-game-v1'), keys.join());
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
    assert.ok(D.access.episodes['9'] && D.access.master, 'empreinte de l’épisode 9 et du code maître publiées');
    D.access.episodes['9'] = h(T_CODE); D.access.episodes['5'] = h(T_OTHER); D.access.master = h(T_MASTER);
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
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('9')), false);
  await enter(p, 'essai 1234'); await p.waitForSelector('text=Combien d’enquêteurs ?'); // l'écran visé par le lien s'ouvre
  await p.goto(BASE); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('#acc');
  const h = await p.textContent('.episodes'); assert.match(h, /Sous silence/);
  assert.match(await p.textContent('.episodes .current'), /Neige noire[^]*🔒/);
  assert.deepEqual(errors, []);
});

test('Code maître : il ouvre l’épisode 9 et les autres', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE);
  await p.waitForSelector('#acc'); await enter(p, T_MASTER.toLowerCase()); await p.waitForSelector('text=Créer une partie');
  for (const s of ['', 'neige-noire/', 'cent-jours-de-nuit/', 'sous-silence/']) { await p.goto(ROOTURL + s); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Solo complet : réalité augmentée, appel de la major, lampe torche, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '14:00');
  // Réalité augmentée du poste torpilles.
  await go(p, '#/ar/torpilles'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'torpilles', h: h.id });
  assert.equal(await flag(p, 'vis_barrage'), true);
  assert.equal(await G(p, () => !!window.NS_APP.G.items.vareuse && !!window.NS_APP.G.items.trousseau), true, 'vareuse et trousseau sous scellé');
  await solveAll(p, ['ronde', 'vis', 'caisson']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Appel de la major : la bonne réponse, la libération d’Elouan, puis une demande sur la mauvaise personne.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  for (const o of [0, 0, 1]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  assert.equal(await flag(p, 'elouan_libre'), true); assert.equal(await flag(p, 'dossier_gauthier'), false);
  // Pas de test ADN avant d'avoir fouillé le local du sas.
  await go(p, '#/dna'); assert.match(await p.textContent('#main'), /fouillez le local du sas/);
  // Lampe torche dans le local du sas : le gobelet et le plomb.
  await go(p, '#/scene/sas'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'sas'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.sas || {})).sort(), S.hot.map((h) => h.id).sort());
  assert.equal(await G(p, () => !!window.NS_APP.G.items.mug && !!window.NS_APP.G.items.plomb), true);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="gauthier"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_gauthier'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_gauthier'), true);
  // Plan 3D : Vauquelin et Falcoz passent sans être vus ; Elouan n'a pas la clé.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('gauthier', 'carre', 'sas', true), /Passage possible/);
  assert.match(await tryRoute('regis', 'elec', 'torpilles', true), /Passage possible/);
  assert.match(await tryRoute('elouan', 'poste', 'sas', false), /Aucun passage/);
  assert.equal(await flag(p, 'plan_soute'), true); assert.equal(await flag(p, 'plan_elouan'), true);
  await solveAll(p, ['arme', 'trajet', 'alibi']); await gate(p, 'lieu');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await p.click('[data-wm="gauthier"][data-to="sas"]');
  await step(12.5); await emit(p, 'wmove', { c: 'regis', to: 'sas' });              // 22 h 12
  await step(2); await emit(p, 'wmove', { c: 'gauthier', to: 'carre' });            // 22 h 14
  await step(1.5); await emit(p, 'wmove', { c: 'regis', to: 'torpilles' });         // 22 h 16 (échelle + soute : 16 min)
  await step(4.2); await emit(p, 'wmove', { c: 'gauthier', to: 'gaz' });            // 22 h 20
  await step(4); await emit(p, 'wmove', { c: 'gauthier', to: 'magasin' });          // 22 h 24
  await step(12); await emit(p, 'wmove', { c: 'regis', to: 'elec' });               // 22 h 36
  await step(16); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_gauthier'), true); assert.equal(await flag(p, 'walk_regis'), true);
  // Aveu en direct.
  for (let i = 0; i < 30 && !(await p.isVisible('#ring')); i++) await tick(p, 10000);
  await p.click('#rgOk'); await p.waitForFunction(() => location.hash === '#/crack/gauthier'); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'B04'], [1, 'adn_gauthier'], [2, 'C02']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'gauthier_aveu'), true);
  await solveAll(p, ['complice', 'lettres', 'mobile']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Toutes les pièces, scènes et interrogatoires s’affichent sans « undefined »', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'u', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Zoé'); await signal(BASE, [p]);
  await solveAll(p, ['ronde', 'vis', 'caisson']); await gate(p, 'heure'); await signal(BASE, [p]);
  await solveAll(p, ['arme', 'trajet', 'alibi']); await gate(p, 'lieu'); await signal(BASE, [p]);
  const pages = [...C.pieces.map((x) => '#/p/' + x.id), ...C.suspects.flatMap((s) => ['#/s/' + s.id, '#/i/' + s.id]), ...C.ext.map.places.map((x) => '#/place/' + x.id), ...C.puzzles.map((z) => '#/z/' + z.id),
    '#/map', '#/role', '#/phone', '#/items', '#/frise', '#/carnet', '#/board', '#/news/2', '#/news/3', '#/rules', '#/dna', '#/plan3d', '#/walk', '#/accuse', '#/scene/elec', '#/scene/soute', '#/autopsy/au1', '#/confront/ronde'];
  for (const h of pages) { await go(p, h); const t = await p.textContent('#main'); assert.doesNotMatch(t, /undefined|\[object|NaN/, h); assert.ok(t.trim().length > 20, h + ' : page vide'); }
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, test ADN partagé, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['ronde', 'vis', 'caisson']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'find', { sc: 'sas', h: 'gobelet' });
  await emit(A, 'dna', { s: 'gauthier' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await solveAll(A, ['arme', 'trajet', 'alibi']); await gate(A, 'lieu');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="gauthier"]', bid);
  await A.selectOption('[data-wc="regis"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="regis"]');
  assert.equal(await A.locator('[data-wm="gauthier"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="gauthier"]', { timeout: 15000 });
  await B.click('[data-wm="gauthier"][data-to="sas"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.gauthier.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

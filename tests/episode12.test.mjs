// Tests de bout en bout de l'épisode 12, « Le sens de la marche » : accueil, cadenas et code d'accès, sauvegarde propre,
// partie solo complète (réalité augmentée, appel de la capitaine, lampe torche, fouille minutée, test ADN, plan 3D,
// reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep12
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8155; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'le-sens-de-la-marche/';
const C = caseOf('12'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2029-02-10T03:00:00') });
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


test('Accueil : l’épisode 12 est au choix, avec sa propre sauvegarde et le numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /Le sens de la marche/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/le-sens-de-la-marche/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('sm-game-v1') && !keys.includes('mm-game-v1'), keys.join());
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
    assert.ok(D.access.episodes['12'] && D.access.master, 'empreinte de l’épisode 12 et du code maître publiées');
    D.access.episodes['12'] = h(T_CODE); D.access.episodes['5'] = h(T_OTHER); D.access.master = h(T_MASTER);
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
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('12')), false);
  await enter(p, 'essai 1234'); await p.waitForSelector('text=Combien d’enquêteurs ?'); // l'écran visé par le lien s'ouvre
  await p.goto(BASE); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('#acc');
  const h = await p.textContent('.episodes'); assert.match(h, /Le sens de la marche/);
  assert.match(await p.textContent('.episodes .current'), /Neige noire[^]*🔒/);
  assert.deepEqual(errors, []);
});

test('Code maître : il ouvre l’épisode 12 et les autres', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE);
  await p.waitForSelector('#acc'); await enter(p, T_MASTER.toLowerCase()); await p.waitForSelector('text=Créer une partie');
  for (const s of ['', 'neige-noire/', 'cent-jours-de-nuit/', 'sous-silence/', 'la-cloche-a-menti/', 'minuit-n-aura-pas-lieu/', 'le-sens-de-la-marche/']) { await p.goto(ROOTURL + s); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Solo complet : appel de la capitaine, réalité augmentée, lampe torche, fouille minutée, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '03:00');
  await solveAll(p, ['feutre', 'traces', 'cirage']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Appel de la capitaine : la bonne heure, la libération d'Ilan, puis une demande sur la mauvaise personne.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  for (const o of [0, 1, 1]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  assert.equal(await flag(p, 'chef_heure'), true); assert.equal(await flag(p, 'ilan_libre'), true); assert.equal(await flag(p, 'dossier_1999'), false);
  // Réalité augmentée : le train tel qu'il était à 1 h 40.
  await go(p, '#/ar/train'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'train', h: h.id });
  for (const f of ['ar_bonhomme', 'ar_cabine7', 'ar_lanterne', 'ar_traces', 'ar_corps']) assert.equal(await flag(p, f), true, f);
  // Pas de test ADN avant d'avoir fouillé le fourgon.
  await go(p, '#/dna'); assert.match(await p.textContent('#main'), /fouillez le fourgon/);
  // Lampe torche dans le fourgon : le marteau et les bottes.
  await go(p, '#/scene/fourgon'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'fourgon'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.fourgon || {})).sort(), S.hot.map((h) => h.id).sort());
  assert.equal(await G(p, () => !!window.NS_APP.G.items.marteau && !!window.NS_APP.G.items.bottes), true);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="alban"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_alban'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_alban'), true);
  // Plan 3D : Alban passe sans témoin ; Delphine passe forcément devant le bar ; Ilan ne peut pas sortir.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('alban', 'cab7', 'fourgon', true), /Passage possible/);
  assert.match(await tryRoute('delphine', 'service', 'fourgon', true), /Aucun passage/);
  assert.match(await tryRoute('delphine', 'service', 'fourgon', false), /Passage possible/);
  assert.match(await tryRoute('ilan', 'comp4', 'voie', false), /Aucun passage/);
  for (const f of ['plan_alban', 'plan_delphine', 'plan_ilan']) assert.equal(await flag(p, f), true, f);
  // Le talus ne s'ouvre qu'après l'énigme du recul, et la fouille est minutée.
  await go(p, '#/place/talus'); assert.match(await p.textContent('#main'), /Pas d’un mètre/);
  await solveAll(p, ['arme', 'avant', 'recul']);
  await go(p, '#/place/talus'); assert.doesNotMatch(await p.textContent('#main'), /résolvez l’énigme/);
  await go(p, '#/scene/talus'); assert.match(await p.textContent('#main'), /cinq minutes|5 minutes/);
  await gate(p, 'lieu');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await step(0.5); await emit(p, 'wmove', { c: 'alban', to: 'fourgon' });         // 0 h 40 → 0 h 43
  await step(9.7); await emit(p, 'wmove', { c: 'delphine', to: 'fourgon' });      // 0 h 50 → 0 h 57
  await step(14); await emit(p, 'wmove', { c: 'delphine', to: 'service' });       // 1 h 04 → 1 h 11
  await step(19.8); await emit(p, 'wmove', { c: 'alban', to: 'sapin' });          // 1 h 24 → 1 h 30, chargé
  await step(8.5); await emit(p, 'wmove', { c: 'alban', to: 'cabines' });         // 1 h 32 → 1 h 38
  await step(14); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_alban'), true); assert.equal(await flag(p, 'walk_delphine'), true);
  // Aveu en direct.
  for (let i = 0; i < 30 && !(await p.isVisible('#ring')); i++) await tick(p, 10000);
  await p.click('#rgOk'); await p.waitForFunction(() => location.hash === '#/crack/alban'); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'A09'], [1, 'adn_alban'], [2, 'C04']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'alban_aveu'), true);
  await solveAll(p, ['reveils', 'complice', 'mobile']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Le chrono finit à 7 h, et le train repart', async () => {
  const errors = []; const p = await clockPhone(errors, 'chrono');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  await p.clock.fastForward(245 * MIN); await tick(p, 2000);
  const c = await G(p, () => window.NS_APP.chrono()); assert.match(c.clock, /^07:0\d$/);
  assert.match(await p.textContent('body'), /Le train est reparti|7 h/);
  assert.deepEqual(errors, []);
});

test('Toutes les pièces, scènes et interrogatoires s’affichent sans « undefined »', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'u', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Zoé'); await signal(BASE, [p]);
  await solveAll(p, ['feutre', 'traces', 'cirage']); await gate(p, 'heure'); await signal(BASE, [p]);
  await solveAll(p, ['arme', 'avant', 'recul']); await gate(p, 'lieu'); await signal(BASE, [p]);
  const pages = [...C.pieces.map((x) => '#/p/' + x.id), ...C.suspects.flatMap((s) => ['#/s/' + s.id, '#/i/' + s.id]), ...C.ext.map.places.map((x) => '#/place/' + x.id), ...C.puzzles.map((z) => '#/z/' + z.id),
    '#/map', '#/role', '#/phone', '#/items', '#/frise', '#/carnet', '#/board', '#/news/2', '#/news/3', '#/rules', '#/dna', '#/plan3d', '#/walk', '#/accuse', '#/scene/bureau', '#/scene/talus', '#/autopsy/au1', '#/confront/secousse', '#/ar/train', '#/chief/rapport'];
  for (const h of pages) { await go(p, h); const t = await p.textContent('#main'); assert.doesNotMatch(t, /undefined|\[object|NaN/, h); assert.ok(t.trim().length > 20, h + ' : page vide'); }
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, test ADN partagé, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['feutre', 'traces', 'cirage']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'find', { sc: 'fourgon', h: 'bottes' });
  await emit(A, 'dna', { s: 'alban' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await solveAll(A, ['arme', 'avant', 'recul']); await gate(A, 'lieu');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="alban"]', bid);
  await A.selectOption('[data-wc="delphine"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="delphine"]');
  assert.equal(await A.locator('[data-wm="alban"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="alban"]', { timeout: 15000 });
  await B.click('[data-wm="alban"][data-to="fourgon"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.alban.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

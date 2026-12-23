// Tests de bout en bout de l'épisode 13, « Un souffle de trop » : accueil, cadenas et code d'accès, sauvegarde propre,
// partie solo complète (appel de Céleste, réalité augmentée, fouille à la lampe, sortie minutée sur la Lune, test ADN, plan 3D,
// reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep13
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8156; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'un-souffle-de-trop/';
const C = caseOf('13'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2042-01-22T14:00:00') });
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

test('Accueil : l’épisode 13 est au choix, avec sa propre sauvegarde et le numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /Un souffle de trop/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/un-souffle-de-trop/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('us-game-v1') && !keys.includes('sm-game-v1'), keys.join());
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
    assert.ok(D.access.episodes['13'] && D.access.master, 'empreinte de l’épisode 13 et du code maître publiées');
    D.access.episodes['13'] = h(T_CODE); D.access.episodes['5'] = h(T_OTHER); D.access.master = h(T_MASTER);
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
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('13')), false);
  await enter(p, 'essai 1234'); await p.waitForSelector('text=Combien d’enquêteurs ?'); // l'écran visé par le lien s'ouvre
  await p.goto(BASE); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('#acc');
  const h = await p.textContent('.episodes'); assert.match(h, /Un souffle de trop/);
  assert.match(await p.textContent('.episodes .current'), /Neige noire[^]*🔒/);
  assert.deepEqual(errors, []);
});

test('Code maître : il ouvre l’épisode 13 et tous les autres', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE);
  await p.waitForSelector('#acc'); await enter(p, T_MASTER.toLowerCase()); await p.waitForSelector('text=Créer une partie');
  const all = await p.evaluate(() => window.NS_DATA.episodes.map((e) => new URL(e.href, location.href).href));
  assert.equal(all.length, 14); assert.equal(new Set(all).size, 14);
  for (const u of all) { await p.goto(u); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Solo complet : appel de Céleste, réalité augmentée, lampe, sortie sur la Lune, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '14:00');
  await solveAll(p, ['verrou', 'cri', 'onze']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Point d'étape : la bonne heure, le cri mal expliqué, puis la défense de Milan.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  for (const o of [1, 1, 1]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  assert.equal(await flag(p, 'chef_heure'), true); assert.equal(await flag(p, 'milan_libre'), true); assert.equal(await flag(p, 'chef_cri'), false);
  // Réalité augmentée : la serre telle qu'elle était à 22 h 50.
  await go(p, '#/ar/serre'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'serre', h: h.id });
  for (const f of ['ar_vide', 'ar_iris', 'ar_scaphandre', 'ar_ruche', 'ar_ballon', 'ar_tasses', 'ar_silhouette']) assert.equal(await flag(p, f), true, f);
  // Pas de test ADN avant d'avoir fouillé la réserve, et pas de réserve avant d'avoir trouvé qui y respire.
  await go(p, '#/dna'); assert.match(await p.textContent('#main'), /fouillez la réserve/);
  await go(p, '#/place/reserve'); assert.match(await p.textContent('#main'), /les bras en croix/);
  await go(p, '#/place/dehors'); assert.match(await p.textContent('#main'), /On ne gaspille pas une bouteille/);
  await solveAll(p, ['module', 'poule', 'abeilles']);
  await go(p, '#/place/reserve'); assert.doesNotMatch(await p.textContent('#main'), /les bras en croix/);
  // Lampe torche dans la réserve : la poule, son nid et le mouchoir.
  await go(p, '#/scene/reserve'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'reserve'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.reserve || {})).sort(), S.hot.map((h) => h.id).sort());
  assert.equal(await G(p, () => !!window.NS_APP.G.items.mouchoir), true);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="ulysse"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_ulysse'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_ulysse'), true);
  // Plan 3D : Ulysse passe sans témoin ; Gustave traverse forcément le carré ; Milan et Apolline n'ont pas la clé.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('ulysse', 'commande', 'couloir', true), /Passage possible/);
  assert.match(await tryRoute('ulysse', 'serre', 'sas', true), /Passage possible/);
  assert.match(await tryRoute('gustave', 'infirmerie', 'couloir', true), /Aucun passage/);
  assert.match(await tryRoute('gustave', 'infirmerie', 'couloir', false), /Passage possible/);
  assert.match(await tryRoute('milan', 'vestiaire', 'couloir', false), /Aucun passage/);
  assert.match(await tryRoute('apolline', 'radio', 'sas', false), /Aucun passage/);
  for (const f of ['plan_ulysse', 'plan_corps', 'plan_gustave', 'plan_milan', 'plan_apolline']) assert.equal(await flag(p, f), true, f);
  // Sortie sur la Lune : ouverte par l'énigme de la serre, et limitée à cinq minutes d'air.
  await go(p, '#/place/dehors'); assert.doesNotMatch(await p.textContent('#main'), /On ne gaspille pas une bouteille/);
  await go(p, '#/scene/dehors'); assert.match(await p.textContent('#main'), /cinq minutes|5 minutes/);
  await gate(p, 'voix');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await step(1); await emit(p, 'wmove', { c: 'ulysse', to: 'couloir' });          // 22 h 31 → 22 h 34
  await step(21.5); await emit(p, 'wmove', { c: 'ulysse', to: 'serre' });         // 22 h 52 → 22 h 53
  await step(2.4); await emit(p, 'wmove', { c: 'ulysse', to: 'sas' });            // 22 h 55 → 22 h 57
  await step(8.8); await emit(p, 'wmove', { c: 'ulysse', to: 'commande' });       // 23 h 04 → 23 h 08
  await step(14); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_ulysse'), true);
  // Aveu en direct.
  const onCrack = () => p.evaluate(() => location.hash === '#/crack/ulysse');
  for (let i = 0; i < 40 && !(await onCrack()); i++) { if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(200); } else await tick(p, 10000); } // la Terre appelle d'abord
  assert.equal(await onCrack(), true); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'C06'], [1, 'A09'], [2, 'C07']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'ulysse_aveu'), true);
  await solveAll(p, ['laine', 'huit', 'photo']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Le chrono finit à 18 h, et la porte du refuge se ferme', async () => {
  const errors = []; const p = await clockPhone(errors, 'chrono');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  await p.clock.fastForward(245 * MIN); await tick(p, 2000);
  const c = await G(p, () => window.NS_APP.chrono()); assert.match(c.clock, /^18:0\d$/);
  assert.match(await p.textContent('body'), /La porte est fermée|18 h/);
  assert.deepEqual(errors, []);
});

test('Toutes les pièces, scènes et interrogatoires s’affichent sans « undefined », et se lisent sur un petit écran', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'u', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Zoé'); await signal(BASE, [p]);
  await solveAll(p, ['verrou', 'cri', 'onze']); await gate(p, 'heure'); await signal(BASE, [p]);
  await solveAll(p, ['module', 'poule', 'abeilles']); await gate(p, 'voix'); await signal(BASE, [p]);
  const pages = [...C.pieces.map((x) => '#/p/' + x.id), ...C.suspects.flatMap((s) => ['#/s/' + s.id, '#/i/' + s.id]), ...C.ext.map.places.map((x) => '#/place/' + x.id), ...C.puzzles.map((z) => '#/z/' + z.id),
    '#/map', '#/role', '#/phone', '#/items', '#/frise', '#/carnet', '#/board', '#/news/2', '#/news/3', '#/rules', '#/dna', '#/plan3d', '#/walk', '#/accuse', '#/scene/bureau', '#/scene/reserve', '#/scene/dehors', '#/autopsy/au1', '#/confront/dames', '#/confront/voix', '#/ar/serre', '#/chief/rapport', '#/crack/ulysse'];
  for (const h of pages) { await go(p, h); const t = await p.textContent('#main'); assert.doesNotMatch(t, /undefined|\[object|NaN/, h); assert.ok(t.trim().length > 20, h + ' : page vide'); }
  // Petit écran : repères de la carte lisibles, note au crayon sur fond clair, code morse jamais coupé en fin de ligne.
  await go(p, '#/map');
  assert.deepEqual(await p.evaluate(() => {
    const boxes = [...document.querySelectorAll('.mapbox .mpin')].flatMap((pin) => ['.mdot', '.mlab'].map((c) => ({ pin, c: pin.getAttribute('aria-label') + ' ' + c, r: pin.querySelector(c).getBoundingClientRect() })));
    return boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => a.pin !== b.pin && Math.min(a.r.right, b.r.right) - Math.max(a.r.x, b.r.x) > 6 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.y, b.r.y) > 6).map((b) => a.c + ' × ' + b.c));
  }), [], 'repères de la carte superposés');
  await go(p, '#/p/B13'); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.clip-note')).backgroundColor), 'rgb(253, 252, 248)');
  for (const id of ['A11', 'C04']) assert.doesNotMatch(JSON.stringify(C.pieces.find((x) => x.id === id).content), /[·−]{2}/, id + ' : morse sécable');
  assert.deepEqual(errors, []);
});

test('Avant l’acte III, rien ne dit que la voix de la Terre est fausse', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'v', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Noé'); await signal(BASE, [p]);
  const pub = await p.evaluate(() => JSON.stringify({ ...window.NS_DATA, locked: null }));
  for (const w of ['Cigogne', 'pas de Céleste', 'BONJOUR PETIT', 'débranché', 'tilleul et maintenant une ruche']) assert.ok(!pub.includes(w), w);
  await go(p, '#/phone'); assert.doesNotMatch(await p.textContent('#main'), /Cigogne|38 45/);
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, test ADN partagé, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['verrou', 'cri', 'onze']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'find', { sc: 'reserve', h: 'nid' });
  await emit(A, 'dna', { s: 'ulysse' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await solveAll(A, ['module', 'poule', 'abeilles']); await gate(A, 'voix');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="ulysse"]', bid);
  await A.selectOption('[data-wc="wanda"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="wanda"]');
  assert.equal(await A.locator('[data-wm="ulysse"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="ulysse"]', { timeout: 15000 });
  await B.click('[data-wm="ulysse"][data-to="couloir"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.ulysse.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

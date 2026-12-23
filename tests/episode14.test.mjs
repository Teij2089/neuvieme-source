// Tests de bout en bout de l'épisode 14, « En double aveugle » : accueil, cadenas et code d'accès, sauvegarde propre,
// partie solo complète (appel de la procureure, réalité augmentée, fouille à la lampe, zone minutée, test ADN, plan 3D,
// reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep14
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8161; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'en-double-aveugle/';
const C = caseOf('14'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2030-11-15T02:00:00') });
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

test('Accueil : l’épisode 14 est au choix, avec sa propre sauvegarde et le numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /En double aveugle/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/en-double-aveugle/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('da-game-v1') && !keys.includes('sm-game-v1'), keys.join());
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
    assert.ok(D.access.episodes['14'] && D.access.master, 'empreinte de l’épisode 14 et du code maître publiées');
    D.access.episodes['14'] = h(T_CODE); D.access.episodes['5'] = h(T_OTHER); D.access.master = h(T_MASTER);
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
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('14')), false);
  await enter(p, 'essai 1234'); await p.waitForSelector('text=Combien d’enquêteurs ?'); // l'écran visé par le lien s'ouvre
  await p.goto(BASE); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('#acc');
  const h = await p.textContent('.episodes'); assert.match(h, /En double aveugle/);
  assert.match(await p.textContent('.episodes .current'), /Neige noire[^]*🔒/);
  assert.deepEqual(errors, []);
});

test('Code maître : il ouvre l’épisode 14 et tous les autres', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE);
  await p.waitForSelector('#acc'); await enter(p, T_MASTER.toLowerCase()); await p.waitForSelector('text=Créer une partie');
  const all = await p.evaluate(() => window.NS_DATA.episodes.map((e) => new URL(e.href, location.href).href));
  assert.equal(all.length, 14); assert.equal(new Set(all).size, 14);
  for (const u of all) { await p.goto(u); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Solo complet : appel de la procureure, réalité augmentée, lampe, zone minutée, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '02:00');
  await solveAll(p, ['details', 'chaud', 'blouses']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Point d'étape : la bonne heure, la chaleur mal expliquée, puis la défense de Sacha.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  for (const o of [1, 1, 1]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  assert.equal(await flag(p, 'chef_heure'), true); assert.equal(await flag(p, 'sacha_libre'), true); assert.equal(await flag(p, 'chef_chaleur'), false);
  // Réalité augmentée : la salle de préparation telle qu'elle était à 23 h.
  await go(p, '#/ar/preparation'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'preparation', h: h.id });
  for (const f of ['ar_tiroir', 'ar_silhouette', 'ar_badge', 'ar_tube', 'ar_congel', 'ar_hublot', 'ar_mur']) assert.equal(await flag(p, f), true, f);
  // Pas de test ADN sans le masque ; pas de zone stérile ni de lampe avant les énigmes qui les ouvrent.
  await go(p, '#/dna'); assert.match(await p.textContent('#main'), /fouillez la zone stérile/);
  await go(p, '#/place/grille'); assert.match(await p.textContent('#main'), /vous ne savez pas encore quoi chercher/);
  await go(p, '#/place/preparation'); assert.match(await p.textContent('#main'), /La zone stérile est condamnée/);
  await solveAll(p, ['arme', 'passe', 'vu']);
  await go(p, '#/place/grille'); assert.doesNotMatch(await p.textContent('#main'), /vous ne savez pas encore quoi chercher/);
  // Lampe torche au sous-sol, sous la grille : la seringue et l'ancien plomb.
  await go(p, '#/scene/grille'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'grille'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.grille || {})).sort(), S.hot.map((h) => h.id).sort());
  for (const i of ['seringue', 'plomb']) assert.equal(await G(p, (i) => !!window.NS_APP.G.items[i], i), true, i);
  // Zone stérile : cinq minutes d'air propre, et le masque dans la poubelle du sas.
  await go(p, '#/place/preparation'); assert.doesNotMatch(await p.textContent('#main'), /La zone stérile est condamnée/);
  await go(p, '#/scene/zone'); assert.match(await p.textContent('#main'), /cinq minutes|5 minutes/);
  await emit(p, 'search', { sc: 'zone' }); await emit(p, 'find', { sc: 'zone', h: 'poubelle' }); assert.equal(await G(p, () => !!window.NS_APP.G.items.masque), true);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="quentin"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_quentin'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_quentin'), true);
  // Plan 3D : seul le docteur va du couloir arrière à la zone sans être filmé.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('quentin', 'medecin', 'preparation', true), /Passage possible/);
  assert.match(await tryRoute('felicie', 'direction', 'couloir', true), /Aucun passage/);
  assert.match(await tryRoute('sacha', 'quai', 'preparation', true), /Aucun passage/);
  assert.match(await tryRoute('sacha', 'quai', 'preparation', false), /Passage possible/);
  assert.match(await tryRoute('noemie', 'reception', 'preparation', true), /Aucun passage/);
  assert.match(await tryRoute('tancrede', 'donnees', 'sas', false), /Aucun passage/);
  for (const f of ['plan_quentin', 'plan_felicie', 'plan_sacha', 'plan_tiroir', 'plan_tancrede']) assert.equal(await flag(p, f), true, f);
  await gate(p, 'secours');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await step(2); await emit(p, 'wmove', { c: 'quentin', to: 'sas' });              // 22 h 38 → 22 h 40
  await step(4); await emit(p, 'wmove', { c: 'quentin', to: 'preparation' });      // 22 h 42 → 22 h 44
  await step(20.3); await emit(p, 'wmove', { c: 'quentin', to: 'sas' });           // 23 h 02 → 23 h 03
  await step(2.4); await emit(p, 'wmove', { c: 'quentin', to: 'medecin' });        // 23 h 05 → 23 h 07
  await step(14); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_quentin'), true);
  // Aveu en direct.
  const onCrack = () => p.evaluate(() => location.hash === '#/crack/quentin');
  for (let i = 0; i < 40 && !(await onCrack()); i++) { if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(200); } else await tick(p, 10000); }
  assert.equal(await onCrack(), true); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'C13'], [1, 'C07'], [2, 'C08']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'quentin_aveu'), true);
  await solveAll(p, ['courbes', 'plaque', 'sortie']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Le chrono finit à 6 h, et les portes s’ouvrent', async () => {
  const errors = []; const p = await clockPhone(errors, 'chrono');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  await p.clock.fastForward(245 * MIN); await tick(p, 2000);
  const c = await G(p, () => window.NS_APP.chrono()); assert.match(c.clock, /^0?6:0\d$/);
  assert.match(await p.textContent('body'), /Les portes sont ouvertes/);
  assert.deepEqual(errors, []);
});

test('Toutes les pièces, scènes et interrogatoires s’affichent sans « undefined », et se lisent sur un petit écran', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'u', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Zoé'); await signal(BASE, [p]);
  await solveAll(p, ['details', 'chaud', 'blouses']); await gate(p, 'heure'); await signal(BASE, [p]);
  await solveAll(p, ['arme', 'passe', 'vu']); await gate(p, 'secours'); await signal(BASE, [p]);
  const pages = [...C.pieces.map((x) => '#/p/' + x.id), ...C.suspects.flatMap((s) => ['#/s/' + s.id, '#/i/' + s.id]), ...C.ext.map.places.map((x) => '#/place/' + x.id), ...C.puzzles.map((z) => '#/z/' + z.id),
    '#/map', '#/role', '#/phone', '#/items', '#/frise', '#/carnet', '#/board', '#/news/2', '#/news/3', '#/rules', '#/dna', '#/plan3d', '#/walk', '#/accuse', '#/scene/bureau', '#/scene/grille', '#/scene/zone', '#/autopsy/au1', '#/confront/bonsoir', '#/confront/service', '#/ar/preparation', '#/chief/rapport', '#/crack/quentin'];
  for (const h of pages) { await go(p, h); const t = await p.textContent('#main'); assert.doesNotMatch(t, /undefined|\[object|NaN/, h); assert.ok(t.trim().length > 20, h + ' : page vide'); }
  // Petit écran : repères de la carte lisibles, note au crayon sur fond clair, code de la plaque jamais coupé en fin de ligne.
  await go(p, '#/map');
  assert.deepEqual(await p.evaluate(() => {
    const boxes = [...document.querySelectorAll('.mapbox .mpin')].flatMap((pin) => ['.mdot', '.mlab'].map((c) => ({ pin, c: pin.getAttribute('aria-label') + ' ' + c, r: pin.querySelector(c).getBoundingClientRect() })));
    return boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => a.pin !== b.pin && Math.min(a.r.right, b.r.right) - Math.max(a.r.x, b.r.x) > 6 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.y, b.r.y) > 6).map((b) => a.c + ' × ' + b.c));
  }), [], 'repères de la carte superposés');
  await go(p, '#/p/B13'); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.clip-note')).backgroundColor), 'rgb(253, 252, 248)');
  assert.doesNotMatch(JSON.stringify(C.pieces.find((x) => x.id === 'C04').content), /\b[ABC] \d/, 'C04 : code sécable');
  assert.deepEqual(errors, []);
});

test('Avant l’acte III, rien ne dit qui est la malade 117, ni qu’elle va bien', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'v', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Noé'); await signal(BASE, [p]);
  const pub = await p.evaluate(() => JSON.stringify({ ...window.NS_DATA, locked: null }));
  for (const w of ['Ysé', 'Aumont', 'YSE VA', 'à dimanche, papa', 'vingt-huit minutes']) assert.ok(!pub.includes(w), w);
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, test ADN partagé, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['details', 'chaud', 'blouses']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'search', { sc: 'zone' }); await emit(A, 'find', { sc: 'zone', h: 'poubelle' });
  await emit(A, 'dna', { s: 'quentin' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await solveAll(A, ['arme', 'passe', 'vu']); await gate(A, 'secours');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="quentin"]', bid);
  await A.selectOption('[data-wc="felicie"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="felicie"]');
  assert.equal(await A.locator('[data-wm="quentin"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="quentin"]', { timeout: 15000 });
  await B.click('[data-wm="quentin"][data-to="couloir"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.quentin.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

// Tests de bout en bout de l'épisode 16, « La Dame du pont huit » : accueil, cadenas et code d'accès, sauvegarde propre,
// partie solo complète (appel de la commandante, écoutes téléphoniques, preuves en 3D, relevé bancaire, réalité augmentée, fouille à la lampe,
// perquisition minutée, test ADN, plan 3D, reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep16
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8169; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'la-dame-du-pont-huit/';
const C = caseOf('16'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2032-04-18T06:00:00') });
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

test('Accueil : l’épisode 16 est au choix, avec sa propre sauvegarde et le numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /La Dame du pont huit/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/la-dame-du-pont-huit/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('dp-game-v1') && !keys.includes('ps-game-v1'), keys.join());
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
    assert.ok(D.access.episodes['16'] && D.access.master, 'empreinte de l’épisode 16 et du code maître publiées');
    D.access.episodes['16'] = h(T_CODE); D.access.episodes['5'] = h(T_OTHER); D.access.master = h(T_MASTER);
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
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('16')), false);
  await enter(p, 'essai 1234'); await p.waitForSelector('text=Combien d’enquêteurs ?'); // l'écran visé par le lien s'ouvre
  await p.goto(BASE); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('#acc');
  const h = await p.textContent('.episodes'); assert.match(h, /La Dame du pont huit/);
  assert.match(await p.textContent('.episodes .current'), /Neige noire[^]*🔒/);
  assert.deepEqual(errors, []);
});

test('Code maître : il ouvre l’épisode 16 et tous les autres', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE);
  await p.waitForSelector('#acc'); await enter(p, T_MASTER.toLowerCase()); await p.waitForSelector('text=Créer une partie');
  const all = await p.evaluate(() => window.NS_DATA.episodes.map((e) => new URL(e.href, location.href).href));
  assert.equal(all.length, 17); assert.equal(new Set(all).size, 17);
  for (const u of all) { await p.goto(u); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Solo complet : écoutes, preuves en 3D, relevé bancaire, appel de la commandante, réalité augmentée, lampe, perquisition, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  const tap = (i) => C.ext.taps[i]; const answered = async (sel) => { await p.click(sel); await p.click('#yes'); await p.waitForTimeout(150); };
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '06:00');
  // Écoute n° 1 : une mauvaise phrase, puis la bonne. Les écoutes suivantes ne sont pas encore là.
  await go(p, '#/taps'); assert.equal(await p.locator('a[href^="#/tap/"]').count(), 1);
  await go(p, '#/tap/ecoute1'); await answered('[data-tl="0"]'); assert.match(await p.textContent('#main'), /ne nous apprend rien/);
  assert.equal(await p.isDisabled('[data-tl="0"]'), true);
  await answered(`[data-tl="${tap(0).key}"]`); assert.match(await p.textContent('#main'), /Phrase relevée par vous/);
  assert.equal(await p.locator('[data-tl]').count(), 0);
  // Le numéro de porte ne s'examine en 3D qu'une fois trouvé ; pas de relevé avant l'acte III.
  await go(p, '#/obj3d/numero'); assert.equal(await G(p, () => location.hash), '#/objs');
  await go(p, '#/bank/mornay'); assert.equal(await G(p, () => location.hash), '#/hub');
  await solveAll(p, ['details', 'fenetre', 'marches']); await gate(p, 'cabine');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Point d'étape : la cabine et le lieu justes, et Nilo libéré.
  const good = C.ext.chief[0].questions.map((q) => q.opts.findIndex((o) => o.ok));
  await tick(p, 4.2 * MIN); 
  for (let i = 0; i < 6 && !(await G(p, () => location.hash === '#/chief/rapport')); i++) { if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(200); } else await tick(p, 20000); if (await G(p, () => location.hash.startsWith('#/autopsy'))) await go(p, '#/hub'); }
  await p.waitForSelector('[data-rep]');
  for (const o of good) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  for (const f of ['chef_cabine', 'chef_canot', 'nilo_libre']) assert.equal(await flag(p, f), true, f);
  // Réalité augmentée : la 712, telle qu'elle était à 23 h 40.
  await go(p, '#/ar/c712'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'c712', h: h.id });
  for (const f of ['ar_fenetre', 'ar_plateau', 'ar_dame', 'ar_pastilles', 'ar_porte', 'ar_tapis']) assert.equal(await flag(p, f), true, f);
  await go(p, '#/dna'); assert.match(await p.textContent('#main'), /fouillez sous la bâche/);
  await solveAll(p, ['cause', 'canot', 'endormie']);
  // Lampe torche sous la bâche du canot : l'ongle et la boîte de biscuits.
  await go(p, '#/scene/canot'); assert.equal(await p.locator('#torch').count(), 0, 'il faut la petite clé du bureau');
  await emit(p, 'exam', { au: 'au1', z: 'poche' }); assert.equal(await G(p, () => !!window.NS_APP.G.items.cle), true);
  await go(p, '#/map'); await go(p, '#/scene/canot'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'canot'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.canot || {})).sort(), S.hot.map((h) => h.id).sort());
  for (const i of ['ongle', 'biscuits']) assert.equal(await p.evaluate((i) => !!window.NS_APP.G.items[i], i), true, i);
  // La boîte en 3D : une écriture est au dos du couvercle, il faut la tourner et s'approcher.
  await go(p, '#/obj3d/biscuits'); await p.waitForSelector('#o3c');
  assert.equal(await p.isHidden('[data-m="dos"]'), true, 'le dos est caché');
  for (let i = 0; i < 20 && await p.isHidden('[data-m="dos"]'); i++) { if (i === 8) await p.click('[data-o="+"]'); await p.click('[data-o="r"]'); await tick(p, 40); }
  await p.click('[data-m="dos"]'); await tick(p, 100);
  assert.equal(await flag(p, 'biscuits_suivant'), true); assert.match(await p.textContent('.o3-found'), /Derrière le couvercle/);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="cordelia"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_cordelia'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_cordelia'), true);
  // Plan 3D : seuls ceux qui ont un passe ouvrent les cabines.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('cordelia', 'salon', 'canot', true), /Passage possible/);
  assert.match(await tryRoute('cordelia', 'canot', 'c812', true), /Passage possible/);
  assert.match(await tryRoute('nilo', 'office', 'canot', true), /Passage possible/);
  assert.match(await tryRoute('ludmila', 'loge', 'c712', true), /Aucun passage/);
  assert.match(await tryRoute('aymeric', 'c814', 'c812', true), /Aucun passage/);
  assert.match(await tryRoute('ursule', 'machines', 'canot', false), /Aucun passage/);
  for (const f of ['plan_cordelia', 'plan_retour', 'plan_nilo', 'plan_ludmila', 'plan_aymeric']) assert.equal(await flag(p, f), true, f);
  await gate(p, 'loch');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Relevé bancaire : une lecture trop large, puis les six lignes ; le total suit les cases cochées.
  const B = C.ext.banks[0]; const bad = Object.keys(B.bad).map(Number);
  await go(p, '#/bank/mornay'); await p.check('[name=bl][value="0"]'); await p.check('[name=bl][value="1"]');
  assert.match(await p.textContent('#bsum'), /2 lignes cochées · total : 10 100,00 €/);
  await p.click('#bf button'); await p.waitForSelector('text=Pas encore'); assert.match(await p.textContent('#main'), /1 bonne ligne sur 6, et 1 de trop/);
  await p.uncheck('[name=bl][value="0"]'); for (const i of bad) await p.check(`[name=bl][value="${i}"]`);
  await p.click('#bf button'); await p.waitForSelector('text=Lignes suspectes trouvées'); assert.equal(await p.locator('.bk-row.bad').count(), 6);
  // Les trois écoutes sont là ; la tirelire se retourne.
  await go(p, '#/taps'); assert.equal(await p.locator('a[href^="#/tap/"]').count(), 3);
  await go(p, '#/tap/ecoute3'); await answered(`[data-tl="${tap(2).key}"]`); assert.match(await p.textContent('#main'), /du premier coup/);
  for (const m of ['etiquette', 'fente', 'dessous']) await emit(p, 'obj3', { o: 'tirelire', m });
  assert.equal(await flag(p, 'tirelire_sait'), true); await go(p, '#/objs'); assert.match(await p.textContent('#main'), /Complet/);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await step(0.3); await emit(p, 'wmove', { c: 'cordelia', to: 'canot' });       // 22 h 36 → 22 h 39
  await step(14.9); await emit(p, 'wmove', { c: 'cordelia', to: 'salon' });      // 22 h 51 → 22 h 54
  await step(15); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_cordelia'), true);
  // Aveu en direct.
  const onCrack = () => p.evaluate(() => location.hash === '#/crack/cordelia');
  for (let i = 0; i < 40 && !(await onCrack()); i++) { if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(200); } else await tick(p, 10000); }
  assert.equal(await onCrack(), true); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'C06'], [1, 'C05'], [2, 'C03']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'cordelia_aveu'), true);
  await solveAll(p, ['service', 'secret', 'nom']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Le chrono finit à 10 h, quand la passerelle descend', async () => {
  const errors = []; const p = await clockPhone(errors, 'chrono');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  await p.clock.fastForward(245 * MIN); await tick(p, 2000);
  const c = await G(p, () => window.NS_APP.chrono()); assert.match(c.clock, /^10:0\d$/);
  assert.match(await p.textContent('body'), /La passerelle est descendue/);
  assert.deepEqual(errors, []);
});

test('Toutes les pièces, scènes et interrogatoires s’affichent sans « undefined », et se lisent sur un petit écran', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'u', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Zoé'); await signal(BASE, [p]);
  await solveAll(p, ['details', 'fenetre', 'marches']); await gate(p, 'cabine'); await signal(BASE, [p]);
  await solveAll(p, ['cause', 'canot', 'endormie']); await gate(p, 'loch'); await signal(BASE, [p]);
  const pages = [...C.pieces.map((x) => '#/p/' + x.id), ...C.suspects.flatMap((s) => ['#/s/' + s.id, '#/i/' + s.id]), ...C.ext.map.places.map((x) => '#/place/' + x.id), ...C.puzzles.map((z) => '#/z/' + z.id),
    '#/map', '#/role', '#/phone', '#/items', '#/frise', '#/carnet', '#/board', '#/news/2', '#/news/3', '#/rules', '#/dna', '#/plan3d', '#/walk', '#/accuse', '#/scene/cabine', '#/scene/canot', '#/scene/bureau', '#/autopsy/au1', '#/confront/vitesse', '#/confront/farce', '#/ar/c712', '#/chief/rapport', '#/crack/cordelia',
    '#/taps', '#/tap/ecoute1', '#/tap/ecoute2', '#/tap/ecoute3', '#/objs', '#/obj3d/tirelire', '#/bank/mornay'];
  for (const h of pages) { await go(p, h); const t = await p.textContent('#main'); assert.doesNotMatch(t, /undefined|\[object|NaN/, h); assert.ok(t.trim().length > 20, h + ' : page vide');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), h + ' : déborde de l’écran'); }
  // Petit écran : repères de la carte lisibles.
  await go(p, '#/map');
  assert.deepEqual(await p.evaluate(() => {
    const boxes = [...document.querySelectorAll('.mapbox .mpin')].flatMap((pin) => ['.mdot', '.mlab'].map((c) => ({ pin, c: pin.getAttribute('aria-label') + ' ' + c, r: pin.querySelector(c).getBoundingClientRect() })));
    return boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => a.pin !== b.pin && Math.min(a.r.right, b.r.right) - Math.max(a.r.x, b.r.x) > 6 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.y, b.r.y) > 6).map((b) => a.c + ' × ' + b.c));
  }), [], 'repères de la carte superposés');
  assert.deepEqual(errors, []);
});

test('Au début, rien ne dit que quelqu’un jouait l’endormie, ni qui est derrière Embruns Conseil', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'v', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Noé'); await signal(BASE, [p]);
  const pub = await p.evaluate(() => JSON.stringify({ ...window.NS_DATA, locked: null }));
  for (const w of ['Embruns', 'Les Paillettes', 'tirelire', 'Mets-toi dans le lit', 'La cabine 712']) assert.ok(!pub.includes(w), w);
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, écoute, objet 3D et relevé partagés, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['details', 'fenetre', 'marches']); await gate(A, 'cabine');
  await signal(BASE, [A, B]);
  await emit(A, 'search', { sc: 'canot' }); await emit(A, 'find', { sc: 'canot', h: 'ongle' }); await emit(A, 'find', { sc: 'canot', h: 'biscuits' });
  await emit(A, 'dna', { s: 'cordelia' }); await emit(A, 'obj3', { o: 'biscuits', m: 'dos' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await B.goto(BASE + '#/obj3d/biscuits'); await B.waitForSelector('.o3-found >> text=Derrière le couvercle', { timeout: 15000 });
  // L'écoute part d'une pièce : seul celui qui la tient peut l'analyser ; le résultat arrive chez les deux.
  const holds = async (q) => { await q.goto(BASE + '#/tap/ecoute1'); await q.waitForTimeout(300); return (await q.locator('[data-tl]').count()) > 0; };
  const [ha, hb] = [await holds(A), await holds(B)]; assert.equal(ha !== hb, true, 'une seule des deux personnes tient A07');
  const H = ha ? A : B, O = ha ? B : A; await H.click(`[data-tl="${C.ext.taps[0].key}"]`); await H.click('#yes');
  await O.waitForFunction(() => (window.NS_APP.G.taps.ecoute1 || {}).ok, null, { timeout: 15000 });
  await solveAll(A, ['cause', 'canot', 'endormie']); await gate(A, 'loch');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  await emit(B, 'bank', { b: 'mornay', sel: Object.keys(C.ext.banks[0].bad).map(Number) });
  await A.waitForFunction(() => (window.NS_APP.G.banks.mornay || {}).ok, null, { timeout: 15000 });
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="cordelia"]', bid);
  await A.selectOption('[data-wc="ludmila"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="ludmila"]');
  assert.equal(await A.locator('[data-wm="cordelia"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="cordelia"]', { timeout: 15000 });
  await B.click('[data-wm="cordelia"][data-to="escalier"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.cordelia.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

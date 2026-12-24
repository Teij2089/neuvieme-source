// Tests de bout en bout de l'épisode 15, « Personne n’a sonné » : accueil, cadenas et code d'accès, sauvegarde propre,
// partie solo complète (appel de la juge, écoutes téléphoniques, preuves en 3D, relevé bancaire, réalité augmentée, fouille à la lampe,
// perquisition minutée, test ADN, plan 3D, reconstitution aux téléphones, aveu en direct, accusation) et partie à deux.
//   npm run test:ep15
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8167; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'personne-n-a-sonne/';
const C = caseOf('15'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2031-12-12T04:00:00') });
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

test('Accueil : l’épisode 15 est au choix, avec sa propre sauvegarde et le numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  await p.getByRole('link', { name: /Personne n’a sonné/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/personne-n-a-sonne/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('ps-game-v1') && !keys.includes('da-game-v1'), keys.join());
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
    assert.ok(D.access.episodes['15'] && D.access.master, 'empreinte de l’épisode 15 et du code maître publiées');
    D.access.episodes['15'] = h(T_CODE); D.access.episodes['5'] = h(T_OTHER); D.access.master = h(T_MASTER);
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
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('15')), false);
  await enter(p, 'essai 1234'); await p.waitForSelector('text=Combien d’enquêteurs ?'); // l'écran visé par le lien s'ouvre
  await p.goto(BASE); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('#acc');
  const h = await p.textContent('.episodes'); assert.match(h, /Personne n’a sonné/);
  assert.match(await p.textContent('.episodes .current'), /Neige noire[^]*🔒/);
  assert.deepEqual(errors, []);
});

test('Code maître : il ouvre l’épisode 15 et tous les autres', async () => {
  const errors = []; const p = await lockedPhone(errors, BASE);
  await p.waitForSelector('#acc'); await enter(p, T_MASTER.toLowerCase()); await p.waitForSelector('text=Créer une partie');
  const all = await p.evaluate(() => window.NS_DATA.episodes.map((e) => new URL(e.href, location.href).href));
  assert.equal(all.length, 16); assert.equal(new Set(all).size, 16);
  for (const u of all) { await p.goto(u); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Solo complet : écoutes, preuves en 3D, relevé bancaire, appel de la juge, réalité augmentée, lampe, perquisition, test ADN, plan 3D, reconstitution, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  const tap = (i) => C.ext.taps[i]; const answered = async (sel) => { await p.click(sel); await p.click('#yes'); await p.waitForTimeout(150); };
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  assert.equal((await G(p, () => window.NS_APP.chrono())).clock, '04:00');
  // Écoute n° 1 : une mauvaise phrase, puis la bonne. Les écoutes suivantes ne sont pas encore là.
  await go(p, '#/taps'); assert.equal(await p.locator('a[href^="#/tap/"]').count(), 1);
  await go(p, '#/tap/ecoute1'); await answered('[data-tl="0"]'); assert.match(await p.textContent('#main'), /ne nous apprend rien/);
  assert.equal(await p.isDisabled('[data-tl="0"]'), true);
  await answered(`[data-tl="${tap(0).key}"]`); assert.match(await p.textContent('#main'), /Phrase relevée par vous/);
  assert.equal(await p.locator('[data-tl]').count(), 0);
  // La vieille clé ne s'examine en 3D qu'une fois trouvée ; ni relevé ni tableau avant l'acte III.
  await go(p, '#/obj3d/cle'); assert.equal(await G(p, () => location.hash), '#/objs');
  await go(p, '#/bank/lannoy'); assert.equal(await G(p, () => location.hash), '#/hub');
  await solveAll(p, ['details', 'balance', 'lit']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // Point d'étape : l'heure et le lieu justes, et la voiture renvoyée.
  const good = C.ext.chief[0].questions.map((q) => q.opts.findIndex((o) => o.ok));
  await tick(p, 4.2 * MIN); 
  for (let i = 0; i < 6 && !(await G(p, () => location.hash === '#/chief/rapport')); i++) { if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(200); } else await tick(p, 20000); if (await G(p, () => location.hash.startsWith('#/autopsy'))) await go(p, '#/hub'); }
  await p.waitForSelector('[data-rep]');
  for (const o of good) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  for (const f of ['chef_heure', 'chef_lieu', 'leila_libre']) assert.equal(await flag(p, f), true, f);
  // Réalité augmentée : la pièce sans numéro, telle qu'elle était à 1 h 47.
  await go(p, '#/ar/lingerie'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'lingerie', h: h.id });
  for (const f of ['ar_tableau', 'ar_robe', 'ar_pompe', 'ar_carton', 'ar_radiateur', 'ar_silhouette']) assert.equal(await flag(p, f), true, f);
  await go(p, '#/dna'); assert.match(await p.textContent('#main'), /fouillez le bas de la trappe/);
  await solveAll(p, ['arme', 'chambre', 'relais']);
  // Lampe torche au bas de la trappe à linge : la sonnette.
  await go(p, '#/scene/gaine'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'gaine'); const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) { await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h); await tick(p, 1200); }
  assert.deepEqual(Object.keys(await G(p, () => window.NS_APP.G.finds.gaine || {})).sort(), S.hot.map((h) => h.id).sort());
  assert.equal(await G(p, () => !!window.NS_APP.G.items.poire), true);
  // La sonnette en 3D : la molette est au dos, il faut la tourner et s'approcher.
  await go(p, '#/obj3d/poire'); await p.waitForSelector('#o3c');
  assert.equal(await p.isHidden('[data-m="molette"]'), true, 'le dos est caché');
  for (let i = 0; i < 20 && await p.isHidden('[data-m="molette"]'); i++) { if (i === 8) await p.click('[data-o="+"]'); await p.click('[data-o="r"]'); await tick(p, 40); }
  await p.click('[data-m="molette"]'); await tick(p, 100);
  assert.equal(await flag(p, 'poire_molette'), true); assert.match(await p.textContent('.o3-found'), /La molette/);
  // Test ADN unique, résultat après le délai.
  await go(p, '#/dna'); await p.click('[data-dna="thibaud"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_thibaud'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_thibaud'), true);
  // Plan 3D : seuls ceux qui ont une clé entrent dans la pièce sans numéro.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('thibaud', 'atelier', 'lingerie', true), /Passage possible/);
  assert.match(await tryRoute('sidonie', 'buanderie', 'lingerie', true), /Passage possible/);
  assert.match(await tryRoute('leila', 'poste', 'lingerie', true), /Aucun passage/);
  assert.match(await tryRoute('berenice', 'bureau', 'lingerie', true), /Aucun passage/);
  assert.match(await tryRoute('jocelyn', 'terrasse', 'lingerie', false), /Aucun passage/);
  for (const f of ['plan_thibaud', 'plan_sidonie', 'plan_leila', 'plan_berenice', 'plan_jocelyn']) assert.equal(await flag(p, f), true, f);
  await gate(p, 'poire');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // Relevé bancaire : une lecture trop large, puis les six lignes ; le total suit les cases cochées.
  const B = C.ext.banks[0]; const bad = Object.keys(B.bad).map(Number);
  await go(p, '#/bank/lannoy'); await p.check('[name=bl][value="0"]'); await p.check('[name=bl][value="1"]');
  assert.match(await p.textContent('#bsum'), /2 lignes cochées · total : 3 040,00 €/);
  await p.click('#bf button'); await p.waitForSelector('text=Pas encore'); assert.match(await p.textContent('#main'), /1 bonne ligne sur 6, et 1 de trop/);
  await p.uncheck('[name=bl][value="0"]'); for (const i of bad) await p.check(`[name=bl][value="${i}"]`);
  await p.click('#bf button'); await p.waitForSelector('text=Lignes suspectes trouvées'); assert.equal(await p.locator('.bk-row.bad').count(), 6);
  // Les trois écoutes sont là ; le tableau de 1962 se retourne.
  await go(p, '#/taps'); assert.equal(await p.locator('a[href^="#/tap/"]').count(), 3);
  await go(p, '#/tap/ecoute3'); await answered(`[data-tl="${tap(2).key}"]`); assert.match(await p.textContent('#main'), /du premier coup/);
  for (const m of ['devant', 'fil', 'mots']) await emit(p, 'obj3', { o: 'tableau', m });
  assert.equal(await flag(p, 'tableau_fil'), true); await go(p, '#/objs'); assert.match(await p.textContent('#main'), /Complet/);
  // Reconstitution aux téléphones (1 min de l'histoire = W.scale secondes).
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (m) => tick(p, m * W.scale * 1000);
  await step(0.3); await emit(p, 'wmove', { c: 'thibaud', to: 'lingerie' });       // 1 h 36 → 1 h 41
  await step(12.3); await emit(p, 'wmove', { c: 'thibaud', to: 'chambre12' });     // 1 h 48 → 1 h 50
  await step(9); await emit(p, 'wmove', { c: 'thibaud', to: 'atelier' });          // 1 h 58 → 2 h 03
  await step(18); await go(p, '#/hub'); await go(p, '#/walk');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_thibaud'), true);
  // Aveu en direct.
  const onCrack = () => p.evaluate(() => location.hash === '#/crack/thibaud');
  for (let i = 0; i < 40 && !(await onCrack()); i++) { if (await p.isVisible('#ring')) { await p.click('#rgOk'); await p.waitForTimeout(200); } else await tick(p, 10000); }
  assert.equal(await onCrack(), true); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  for (const [i, proof] of [[0, 'C06'], [1, 'C03'], [2, 'C07']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'thibaud_aveu'), true);
  await solveAll(p, ['releve', 'fil', 'nom']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Le chrono finit à 8 h, quand l’équipe de jour arrive', async () => {
  const errors = []; const p = await clockPhone(errors, 'chrono');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  await p.clock.fastForward(245 * MIN); await tick(p, 2000);
  const c = await G(p, () => window.NS_APP.chrono()); assert.match(c.clock, /^0?8:0\d$/);
  assert.match(await p.textContent('body'), /L’équipe de jour est arrivée/);
  assert.deepEqual(errors, []);
});

test('Toutes les pièces, scènes et interrogatoires s’affichent sans « undefined », et se lisent sur un petit écran', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'u', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Zoé'); await signal(BASE, [p]);
  await solveAll(p, ['details', 'balance', 'lit']); await gate(p, 'heure'); await signal(BASE, [p]);
  await solveAll(p, ['arme', 'chambre', 'relais']); await gate(p, 'poire'); await signal(BASE, [p]);
  const pages = [...C.pieces.map((x) => '#/p/' + x.id), ...C.suspects.flatMap((s) => ['#/s/' + s.id, '#/i/' + s.id]), ...C.ext.map.places.map((x) => '#/place/' + x.id), ...C.puzzles.map((z) => '#/z/' + z.id),
    '#/map', '#/role', '#/phone', '#/items', '#/frise', '#/carnet', '#/board', '#/news/2', '#/news/3', '#/rules', '#/dna', '#/plan3d', '#/walk', '#/accuse', '#/scene/chambre', '#/scene/gaine', '#/scene/atelier', '#/autopsy/au1', '#/confront/neuf', '#/confront/signature', '#/ar/lingerie', '#/chief/rapport', '#/crack/thibaud',
    '#/taps', '#/tap/ecoute1', '#/tap/ecoute2', '#/tap/ecoute3', '#/objs', '#/obj3d/tableau', '#/bank/lannoy'];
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

test('Avant l’acte III, rien ne dit que la sonnette du 13 n’a jamais été branchée, ni qui est derrière Carillon Services', async () => {
  const errors = []; const p = await phone(browser, BASE, errors, 'v', { 'ns-rdv-off': '1' });
  await create(p, 1, 'Noé'); await signal(BASE, [p]);
  const pub = await p.evaluate(() => JSON.stringify({ ...window.NS_DATA, locked: null }));
  for (const w of ['jamais été branché', 'Carillon', 'Acacias', 'Pas moi', 'Tableau de 1962']) assert.ok(!pub.includes(w), w);
  assert.deepEqual(errors, []);
});

test('2 joueurs : pièces réparties, écoute, objet 3D et relevé partagés, chacun déplace son personnage', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await solveAll(A, ['details', 'balance', 'lit']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'search', { sc: 'gaine' }); await emit(A, 'find', { sc: 'gaine', h: 'poire' });
  await emit(A, 'dna', { s: 'thibaud' }); await emit(A, 'obj3', { o: 'poire', m: 'molette' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  await B.goto(BASE + '#/obj3d/poire'); await B.waitForSelector('.o3-found >> text=La molette', { timeout: 15000 });
  // L'écoute part d'une pièce : seul celui qui la tient peut l'analyser ; le résultat arrive chez les deux.
  const holds = async (q) => { await q.goto(BASE + '#/tap/ecoute1'); await q.waitForTimeout(300); return (await q.locator('[data-tl]').count()) > 0; };
  const [ha, hb] = [await holds(A), await holds(B)]; assert.equal(ha !== hb, true, 'une seule des deux personnes tient A07');
  const H = ha ? A : B, O = ha ? B : A; await H.click(`[data-tl="${C.ext.taps[0].key}"]`); await H.click('#yes');
  await O.waitForFunction(() => (window.NS_APP.G.taps.ecoute1 || {}).ok, null, { timeout: 15000 });
  await solveAll(A, ['arme', 'chambre', 'relais']); await gate(A, 'poire');
  await signal(BASE, [A, B]); assert.equal((await state(B)).act, 3);
  await emit(B, 'bank', { b: 'lannoy', sel: Object.keys(C.ext.banks[0].bad).map(Number) });
  await A.waitForFunction(() => (window.NS_APP.G.banks.lannoy || {}).ok, null, { timeout: 15000 });
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="thibaud"]', bid);
  await A.selectOption('[data-wc="leila"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="leila"]');
  assert.equal(await A.locator('[data-wm="thibaud"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="thibaud"]', { timeout: 15000 });
  await B.click('[data-wm="thibaud"][data-to="couloir"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.thibaud.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

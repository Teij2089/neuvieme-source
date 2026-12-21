// Tests de bout en bout de l'épisode 5, « Hors antenne » : les 7 nouvelles idées en situation réelle.
// L'horloge du navigateur est simulée (Playwright clock) : délai du test ADN, appel du commissariat,
// reconstitution en accéléré, interrogatoire vidéo minuté, faisceau de la lampe torche.
//   npm run test:ep5
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8142; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'hors-antenne/';
const C = caseOf('5'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
const ans = (id) => C.puzzles.find((z) => z.id === id).answer;
const MIN = 60000;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

async function clockPhone(errors, label, init = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(BASE).origin });
  await ctx.addInitScript((kv) => { for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, { 'ns-rdv-off': '1', 'ns-access-v1': '{"all":1}', ...init });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label} : ${e.message}`));
  await page.clock.install({ time: new Date('2026-11-21T14:00:00') });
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

test('Accueil : cinq enquêtes au choix, l’épisode 5 a sa propre sauvegarde et son numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  const home = await p.textContent('.episodes');
  for (const t of [/La Neuvième Source/, /La Servante/, /Le Dernier Ferry/, /La Nuit des Automates/, /Hors antenne/]) assert.match(home, t);
  await p.getByRole('link', { name: /Hors antenne/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/hors-antenne/'));
  assert.match(await p.textContent('#main'), /5\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('ha-game-v1') && !keys.includes('na-game-v1'), keys.join());
  assert.deepEqual(errors, []);
});

test('Solo complet : réalité augmentée, test ADN unique, appel du chef, plan 3D, lampe torche, reconstitution aux téléphones, aveu en direct, accusation', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const c = await G(p, () => window.NS_APP.chrono()); assert.equal(c.clock, '14:00');
  // 2. Réalité augmentée : la vue s'ouvre, le curseur mêle aujourd'hui et la nuit du crime ; les détails relevés donnent faits et scellés.
  await go(p, '#/ar/archives'); await p.waitForSelector('#arv'); await p.waitForSelector('#arthen');
  await p.fill('#armix', '100'); await p.dispatchEvent('#armix', 'input');
  await p.click('#arR'); await p.click('#arL');
  for (const h of C.ext.ar[0].hot) await emit(p, 'arfind', { ar: 'archives', h: h.id });
  assert.equal(await flag(p, 'deux_tasses'), true); assert.equal(await G(p, () => !!window.NS_APP.G.items.statuette), true, 'statuette mise sous scellé');
  await go(p, '#/hub'); assert.match(await p.textContent('#main'), /6\/6 détails de la nuit relevés/);
  await solveAll(p, ['voix', 'arme', 'garnier']); await gate(p, 'heure');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // 4. Appel du commissariat : le chef appelle en pleine partie ; chaque réponse a une conséquence.
  await tick(p, 4.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/chief/rapport'); await p.waitForSelector('[data-rep]');
  const sm0 = await G(p, () => window.NS_APP.storyMin());
  for (const o of [0, 1, 0]) { await p.click(`[data-rep="${o}"]`); await p.click('#yes'); await p.waitForTimeout(150); }
  const ch = await G(p, () => ({ n: Object.keys(window.NS_APP.G.chiefAns.rapport).length, gain: window.NS_APP.G.chiefGain, pts: window.NS_APP.G.penaltyPts }));
  assert.deepEqual([ch.n, ch.gain], [3, 6]); assert.ok(ch.pts >= 2, 'mauvaise réponse pénalisée');
  assert.equal(await flag(p, 'requisition_castaing'), true); assert.equal(await flag(p, 'garnier_libre'), false);
  assert.ok((await G(p, () => window.NS_APP.storyMin())) - sm0 <= -9, 'bonne réponse : délai accordé (+10 min)');
  // 1. Test ADN express : un seul, choix du suspect, résultat après un vrai délai.
  await go(p, '#/dna'); await p.click('[data-dna="castaing"]'); await p.click('#yes'); await p.waitForSelector('text=Analyse en cours');
  assert.equal(await p.locator('[data-dna]').count(), 0, 'pas de deuxième test');
  await emit(p, 'dna', { s: 'garnier' }); assert.equal(await G(p, () => window.NS_APP.G.dna.s), 'castaing');
  assert.equal(await flag(p, 'adn_castaing'), false);
  await tick(p, C.ext.dna[0].delay * MIN - 30000); assert.equal(await flag(p, 'adn_castaing'), false, 'pas avant le délai');
  await tick(p, 40000); assert.equal(await flag(p, 'adn_castaing'), true);
  await go(p, '#/hub'); await go(p, '#/dna'); await p.waitForSelector('.dna-res .labres');
  // 3. Plan du bâtiment en 3D : on tourne, puis on teste qui pouvait passer où.
  await go(p, '#/plan3d'); await p.waitForSelector('.p3-scene'); await p.click('#p3r'); await p.click('#p3t');
  const tryRoute = async (who, from, to, avoid) => {
    await p.selectOption('#p3who', who); await p.selectOption('#p3from', from); await p.selectOption('#p3to', to);
    if (avoid) await p.check('#p3av'); else await p.uncheck('#p3av');
    await p.click('#p3go'); await p.waitForSelector('#p3res'); return p.textContent('#p3res');
  };
  assert.match(await tryRoute('castaing', 'impasse', 'archives', true), /Aucun passage/);
  assert.match(await tryRoute('castaing_aide', 'impasse', 'archives', true), /Passage possible/);
  assert.match(await tryRoute('castaing', 'archives', 'impasse', true), /Passage possible/);
  assert.equal(await flag(p, 'plan_secours'), true); assert.equal(await flag(p, 'plan_seul'), true);
  // 7. Fouille à la lampe torche : le palier est noir, seul le faisceau révèle les indices.
  await go(p, '#/scene/palier'); await p.waitForSelector('#torch');
  const S = C.ext.scenes.find((s) => s.id === 'palier');
  const box = await p.locator('#torch').boundingBox();
  for (const h of S.hot) {
    await p.mouse.move(box.x + box.width * h.x / S.w, box.y + box.height * h.y / S.h);
    await tick(p, 1200);
  }
  const F = await G(p, () => window.NS_APP.G.finds.palier || {});
  assert.deepEqual(Object.keys(F).sort(), S.hot.map((h) => h.id).sort(), 'tous les indices trouvés dans le faisceau');
  assert.equal(await G(p, () => !!window.NS_APP.G.items.bouton), true);
  await solveAll(p, ['insertion', 'valade', 'brasserie']); await gate(p, 'entree');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  // 5. Reconstitution avec les téléphones : l'horloge tourne en accéléré, chaque trajet prend son temps.
  await go(p, '#/walk'); await p.click('#wgo'); await p.waitForSelector('[data-wm]');
  const W = C.ext.walk[0]; const step = (min) => tick(p, min * W.scale * 1000);
  await p.click('[data-wm="castaing"][data-to="archives"]'); await emit(p, 'wmove', { c: 'brunel', to: 'palier' });
  await p.waitForSelector('text=En route');
  await step(5); await emit(p, 'wmove', { c: 'brunel', to: 'prog' });                // 23 h 03
  await step(5); await emit(p, 'wmove', { c: 'castaing', to: 'prog' });              // 23 h 08
  await step(11); await emit(p, 'wmove', { c: 'castaing', to: 'brasserie' });        // 23 h 19
  await step(12); await go(p, '#/hub'); await go(p, '#/walk'); await p.waitForSelector('text=Verdict');
  await p.waitForFunction(() => window.NS_APP.G.walk && window.NS_APP.G.walk.ended);
  assert.equal(await flag(p, 'walk_castaing'), true); assert.equal(await flag(p, 'walk_brunel'), true);
  assert.match(await p.textContent('#main'), /il faut 2 minutes pour monter/);
  // 6. Suspect qui craque en direct : trop tôt il se ferme, la bonne preuve au bon moment le fait vaciller.
  for (let i = 0; i < 20 && !(await p.isVisible('#ring')); i++) await tick(p, 10000);
  assert.match(await p.textContent('#ring'), /Salle d’audition/); await p.click('#rgOk');
  await p.waitForFunction(() => location.hash === '#/crack/castaing'); await p.waitForSelector('#ctalk');
  const K = C.ext.crack[0];
  await p.click('#ctalk'); await tick(p, 1000); await p.click('[data-cp="C11"]'); await p.waitForTimeout(100);
  assert.equal(await G(p, () => window.NS_APP.G.crack.castaing.miss), 1, 'interruption trop tôt');
  for (const [i, proof] of [[0, 'C11'], [1, 'adn_castaing'], [2, 'C01']]) {
    await p.click('#ctalk'); await tick(p, (K.steps[i].pre + 2) * 1000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150);
  }
  await p.waitForSelector('text=Aveu'); assert.equal(await flag(p, 'castaing_aveu'), true);
  // Accusation.
  await solveAll(p, ['complice', 'virements', 'mobile']);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  const score = await p.textContent('#main');
  assert.match(score, /test adn sur la bonne personne/i); assert.match(score, /rapport au commissariat/i); assert.match(score, /reconstitution avec les téléphones/i);
  assert.deepEqual(errors, []);
});

test('2 joueurs : le test ADN est unique pour l’équipe, chacun incarne son personnage sur son téléphone', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await emit(A, 'arfind', { ar: 'archives', h: 'socle' });
  await solveAll(A, ['voix', 'arme', 'garnier']); await gate(A, 'heure');
  await signal(BASE, [A, B]);
  await emit(A, 'dna', { s: 'castaing' });
  await B.goto(BASE + '#/dna'); await B.waitForSelector('text=Analyse en cours', { timeout: 15000 });
  assert.equal(await B.locator('[data-dna]').count(), 0);
  await solveAll(A, ['insertion', 'valade', 'brasserie']); await gate(A, 'entree');
  await signal(BASE, [A, B]);
  const bid = await B.evaluate(() => window.NS_APP.DEV.id);
  await A.goto(BASE + '#/walk'); await A.selectOption('[data-wc="castaing"]', bid);
  await A.selectOption('[data-wc="brunel"]', await A.evaluate(() => window.NS_APP.DEV.id));
  await A.click('#wgo'); await A.waitForSelector('[data-wm="brunel"]');
  assert.equal(await A.locator('[data-wm="castaing"]').count(), 0, 'A ne déplace pas le personnage de B');
  await B.goto(BASE + '#/walk'); await B.waitForSelector('[data-wm="castaing"]', { timeout: 15000 });
  assert.equal(await B.locator('[data-wm="brunel"]').count(), 0);
  await B.click('[data-wm="castaing"][data-to="palier"]');
  await A.waitForFunction(() => window.NS_APP.G.walk.pos.castaing.length === 2, null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('Épisodes précédents : l’appel du parquet, l’aveu en direct et la reconstitution aux téléphones arrivent sans changer l’histoire (épisode 3)', async () => {
  const errors = []; const B3 = ROOTURL + 'le-dernier-ferry/'; const C3 = caseOf('3'); const a3 = (id) => C3.puzzles.find((z) => z.id === id).answer;
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('ns-rdv-off', '1'); localStorage.setItem('ns-access-v1', '{"all":1}'); });
  const p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(e.message));
  await p.clock.install({ time: new Date('2027-01-16T14:00:00') }); await p.goto(B3);
  await create(p, 1, 'Noé'); await signal(B3, [p]);
  const run = async (ids) => { for (const z of ids) { await solve(B3, p, z, a3(z)); await p.waitForSelector('.feedback.ok, #rdy', { timeout: 15000 }); } };
  await run(['alarme', 'poignee', 'contra']); await solve(B3, p, 'thermo', a3('thermo')); await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  await signal(B3, [p]);
  await p.evaluate(() => { location.hash = '#/hub'; });
  for (let i = 0; i < 60 && !(await p.evaluate(() => window.NS_APP.myMessages().some((m) => m.id === 'chief_call'))); i++) await tick(p, 15000);
  await p.evaluate(() => { location.hash = '#/chief/rapport'; }); await p.waitForSelector('[data-rep]');
  for (let q = 0; q < 3; q++) { await p.click('[data-rep="0"]'); await p.click('#yes'); await p.waitForTimeout(120); }
  assert.equal(await p.evaluate(() => window.NS_APP.G.chiefGain), 6);
  await run(['angle', 'pesee', 'cartes']); await solve(B3, p, 'porte', a3('porte')); await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  await signal(B3, [p]);
  await p.evaluate(() => { location.hash = '#/walk'; }); await p.waitForSelector('#wgo');
  for (let i = 0; i < 60 && !(await p.evaluate(() => window.NS_APP.myMessages().some((m) => m.id === 'crack_call'))); i++) await tick(p, 15000);
  await p.evaluate(() => { location.hash = '#/crack/bourhis'; }); await p.waitForSelector('#ctalk');
  for (const proof of ['B07', 'C04', 'B02']) { await p.click('#ctalk'); await tick(p, 6000); await p.click(`[data-cp="${proof}"]`); await p.waitForTimeout(150); }
  await p.waitForSelector('text=Aveu'); assert.equal(await p.evaluate(() => window.NS_APP.G.crack.bourhis.done), true);
  assert.deepEqual(errors, []);
});

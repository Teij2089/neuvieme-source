// Tests de bout en bout de l'épisode 4, « La Nuit des Automates » : les 19 idées en situation réelle.
// L'horloge du navigateur est simulée (Playwright clock) pour tester chrono, messages, labo, déchiffrement et perquisition.
//   npm run test:ep4
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8140; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'la-nuit-des-automates/';
const C = caseOf('4'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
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
  await page.clock.install({ time: new Date('2027-02-21T14:00:00') });
  await page.goto(BASE);
  return page;
}
const G = (p, fn) => p.evaluate(fn);
const emit = (p, k, d) => p.evaluate(([k, d]) => window.NS_APP.emit(k, d), [k, d]);
const flag = (p, f) => p.evaluate((f) => window.NS_APP.hasFlag(f), f);
const go = async (p, h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForTimeout(150); };
const tick = async (p, ms) => { await p.clock.runFor(ms); await p.waitForTimeout(80); };
const okPress = async (p, conf, n) => { for (let i = 0; i < n; i++) { const r = await G(p, (id) => (window.NS_APP.G.conf[id] || {}).r || 0, conf.id); const opts = conf.rounds[r].opts; await p.click(`[data-press="${opts.findIndex((x) => x.ok)}"]`); await p.waitForTimeout(200); } };

test('Accueil : quatre enquêtes au choix, l’épisode 4 a sa propre sauvegarde et son numéro de version', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  const home = await p.textContent('.episodes');
  for (const t of [/La Neuvième Source/, /La Servante/, /Le Dernier Ferry/, /La Nuit des Automates/]) assert.match(home, t);
  await p.getByRole('link', { name: /La Nuit des Automates/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/la-nuit-des-automates/'));
  assert.match(await p.textContent('#main'), /\d+\.\d+\.\d+ \([0-9a-f]{7}\)/);
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('na-game-v1') && !keys.includes('df-game-v1'), keys.join());
  assert.deepEqual(errors, []);
});

test('Solo complet : chrono, téléphone, autopsie vidéo, zoom, labo, JT, deuxième corps, perquisition, carnet codé, confrontations, reconstitution, accusation, procès, film', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  // 2. Chrono : 14 h, 4 h avant le train de 18 h 04.
  let c = await G(p, () => window.NS_APP.chrono()); assert.equal(c.clock, '14:00'); assert.equal(Math.round(c.left), 240);
  // 3. Rôle : le numéro de Lison n'existe que dans l'information secrète de l'Enquêtrice de proximité.
  await go(p, '#/role'); await p.click('[data-rev="interrogatoire"]'); await p.waitForSelector('text=06 39 98 81 27');
  // 5. Téléphone : SMS de la régisseuse, appel de la procureure.
  await tick(p, 2.2 * MIN); await go(p, '#/phone'); await p.waitForSelector('text=Romane Thiébaut'); assert.match(await p.textContent('#main'), /à 15\s?h/u);
  await tick(p, 2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk'); await p.waitForSelector('#dlg >> text=Agnès Delvaux'); await p.keyboard.press('Escape');
  await go(p, '#/phone/dial'); await p.fill('#num', '06 39 98 81 27'); await p.click('#dialf button.primary');
  await p.waitForSelector('#dlg >> text=La tour, à la demie'); await p.keyboard.press('Escape');
  assert.equal(await flag(p, 'lison'), true);
  // 15. Autopsie en direct : l'appel vidéo sonne, quatre examens, le cinquième coûte du temps.
  await tick(p, 2 * MIN); await p.waitForSelector('#ring:not([hidden])'); assert.match(await p.textContent('#ring'), /Appel vidéo/);
  await p.click('#rgOk'); await p.waitForFunction(() => location.hash === '#/autopsy/au1'); await p.waitForSelector('.au-stage');
  for (const z of ['tete', 'joue', 'lividites', 'robe']) { await p.click(`.au-item[data-z="${z}"]`); await p.waitForSelector('#aures'); }
  assert.equal(await flag(p, 'joue_parquet'), true); assert.equal(await G(p, () => !!window.NS_APP.G.items.graisse), true, 'scellé de la robe confié');
  const sm1 = await G(p, () => window.NS_APP.storyMin());
  await p.click('.au-item[data-z="genoux"]'); await p.click('#yes'); await p.waitForSelector('#aures >> text=pas une ecchymose');
  assert.ok((await G(p, () => window.NS_APP.storyMin())) - sm1 >= 9.9, 'examen supplémentaire : −10 min');
  // 9. Labo : résultat après 5 minutes réelles.
  await go(p, '#/items'); await p.click('[data-lab="graisse"]'); await p.waitForSelector('text=Au labo');
  await tick(p, 5 * MIN + 2000); assert.equal(await flag(p, 'huile_horloge'), true);
  // 7. Photo de scène à zoomer : la poussière de la rampe ne se lit que de près.
  await go(p, '#/scene/escalier'); await p.waitForSelector('#stage');
  for (const h of ['rampe', 'trainees', 'porte']) await emit(p, 'find', { sc: 'escalier', h });
  assert.equal(await flag(p, 'trainees'), true);
  for (const z of ['memo', 'code', 'chute']) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); }
  await solve(BASE, p, 'tour', ans('tour')); await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  // 8. Journal télévisé : trier le vrai du faux.
  await go(p, '#/news/2'); await p.waitForSelector('.tv'); for (const i of [2, 4, 5]) await p.check(`input[name=cl][value="${i}"]`);
  await p.click('#nf button.primary'); await p.waitForSelector('text=du premier coup');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // 18. Deuxième corps : l'appel de la régisseuse, puis la comparaison qui se remplit.
  await tick(p, 1.2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk'); await p.waitForSelector('#dlg >> text=Fernand'); await p.keyboard.press('Escape');
  await go(p, '#/second'); await p.waitForSelector('table.second'); assert.match(await p.textContent('#main'), /Autopsie vidéo du gardien/);
  await tick(p, 4 * MIN); await go(p, '#/autopsy/au2'); for (const z of ['nuque', 'poche', 'mains2']) { await p.click(`.au-item[data-z="${z}"]`); await p.waitForSelector('#aures'); }
  await go(p, '#/second'); assert.doesNotMatch(await p.textContent('#main'), /Autopsie vidéo du gardien/);
  // 6. Carte : la loge s'ouvre avec le trousseau trouvé à l'IML ; l'atelier attend le mandat.
  await go(p, '#/place/loge'); assert.doesNotMatch(await p.textContent('#main'), /🔒/); await p.click('[data-act="maincourante"]'); await p.waitForSelector('#dlg >> text=camionnette bordeaux'); await p.keyboard.press('Escape');
  await go(p, '#/place/atelier'); assert.match(await p.textContent('#main'), /mandat/);
  await go(p, '#/scene/tour'); for (const h of ['cle', 'etiquette', 'limaille']) await emit(p, 'find', { sc: 'tour', h });
  assert.equal(await flag(p, 'decalage7'), true);
  await emit(p, 'lab', { item: 'cle' });
  for (const z of ['photo', 'atelier']) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); }
  // 12. Perquisition minutée de l'atelier.
  await go(p, '#/scene/atelier'); await p.click('#srch'); await p.waitForSelector('.searchbar');
  for (const h of ['carnet', 'maillet', 'gants']) await emit(p, 'find', { sc: 'atelier', h });
  await tick(p, 5 * MIN + 3000); await go(p, '#/scene/atelier'); await p.waitForSelector('text=La porte s’est refermée');
  await emit(p, 'lab', { item: 'maillet' }); await emit(p, 'lab', { item: 'gants' });
  // 16. Carnet codé : une page à la fois, et chaque page prend du temps.
  await go(p, '#/cipher/carnet'); await p.click('[data-dec="p1"]'); await p.click('#yes'); await p.waitForSelector('text=Déchiffrement en cours');
  assert.equal(await p.locator('[data-dec="p2"][disabled]').count(), 1, 'une page à la fois');
  assert.equal(await flag(p, 'carnet_copie'), false);
  await tick(p, 3 * MIN + 2000); await go(p, '#/cipher/carnet'); await p.waitForSelector('text=Original à Genève');
  assert.equal(await flag(p, 'carnet_copie'), true);
  for (const pg of ['p2', 'p3', 'p4']) { await emit(p, 'decode', { c: 'carnet', p: pg }); await tick(p, 3 * MIN + 2000); }
  await go(p, '#/cipher/carnet'); await p.waitForSelector('text=Ne pas revenir');
  // 13. Interrogatoire croisé (code 00).
  await go(p, '#/confront/code'); await okPress(p, C.ext.confront[0], 3);
  assert.equal(await flag(p, 'kessler_photo'), true);
  await tick(p, 4 * MIN); assert.equal(await flag(p, 'sang_maillet'), true, 'labo du maillet arrivé');
  for (const z of ['cle', 'deuxieme']) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); }
  await solve(BASE, p, 'sortie', ans('sortie')); await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  // 10. Frise de la soirée (acte II) : juste.
  const F = C.ext.frise; for (const pe of F.people) for (const sl of F.slots) await emit(p, 'fset', { p: pe.id, s: sl, v: F.cells[pe.id][sl].truth });
  await go(p, '#/news/3'); for (const i of [2, 3, 5]) await p.check(`input[name=cl][value="${i}"]`); await p.click('#nf button.primary'); await p.waitForSelector('text=du premier coup');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  for (const z of ['appel', 'arrivee']) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); }
  await go(p, '#/confront/antiquaire'); await okPress(p, C.ext.confront[1], 3); assert.equal(await flag(p, 'ambert_aveu'), true);
  // 17. Reconstitution jouée : une version physiquement impossible est signalée, puis la vraie tient.
  const Rc = C.ext.reco[0];
  await emit(p, 'rset', { c: 'ambert', s: '22:41', v: 'tour' }); await emit(p, 'rset', { c: 'ambert', s: '22:53', v: 'pontaurel' });
  await go(p, '#/reco'); await p.click('#rck'); await p.waitForSelector('text=Impossible physiquement');
  for (const ch of Rc.cast) for (const sl of Rc.slots) await emit(p, 'rset', { c: ch.id, s: sl, v: Rc.cells[ch.id][sl].truth });
  await go(p, '#/reco'); await p.click('#rplay'); await p.waitForSelector('.rtok'); await tick(p, 15000); await p.waitForSelector('text=Votre version tient');
  assert.equal(await G(p, () => window.NS_APP.recoReport(window.NS_APP.recoData()).truth), true);
  // 11. Carnet de théories.
  await go(p, '#/carnet'); await p.fill('#tht', 'Kessler a frappé dans la tour à 22 h 41, Ambert a aidé à minuit (C01, C02).'); await p.selectOption('#ths', 'kessler'); await p.click('#thf button'); await p.waitForSelector('text=Théories (1)');
  await p.click('[data-tv]');
  // Accusation avant le départ du train : le prénom du coupable s'affiche dans la question du complice.
  await go(p, '#/accuse'); await p.check('input[name=qui][value="kessler"]'); assert.match(await p.textContent('#af'), /Qui a aidé Bastien ensuite/); assert.match(await p.textContent('#af'), /Bastien a agi seul/);
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  // 19. Procès éclair : une mauvaise preuve, puis les bonnes.
  await p.click('text=Procès éclair'); await p.waitForSelector('.qlist');
  const T = C.ext.trial; const bad = T.rounds[0].opts.findIndex((o) => !o.ok); await p.click(`[data-pl="${bad}"]`); await p.waitForTimeout(150);
  for (let i = 0; i < T.rounds.length; i++) { const r = await G(p, () => window.NS_APP.G.trial.r); await p.click(`[data-pl="${T.rounds[r].opts.findIndex((o) => o.ok)}"]`); await p.waitForTimeout(150); }
  await p.waitForSelector('text=détention provisoire'); assert.equal(await G(p, () => window.NS_APP.G.trial.first), T.rounds.length - 1);
  // 14. Film : la nuit rejouée, avec les erreurs de l'équipe soulignées.
  await p.click('text=Voir la nuit rejouée'); await p.waitForSelector('.film-screen');
  let notes = ''; for (let i = 0; i < C.ext.replay.frames.length; i++) { notes += await p.textContent('#main'); if (i < C.ext.replay.frames.length - 1) { await p.click('#fnext'); await p.waitForTimeout(80); } }
  assert.match(notes, /Lison Ferrer avant son départ/); assert.match(notes, /Au procès, il vous a fallu 2 essais/); assert.match(notes, /Non relevé pendant la perquisition/);
  assert.match(notes, /avant le départ du train/);
  assert.deepEqual(errors, []);
});

test('La bénévole part en car si l’équipe traîne : messagerie, puis appel coûteux par la compagnie ; sans chrono elle reste joignable', async () => {
  const errors = []; const p = await clockPhone(errors, 'lent');
  await create(p, 1, 'Noé'); await signal(BASE, [p]);
  await tick(p, 61 * MIN);
  await go(p, '#/phone'); await p.waitForSelector('text=le car Sainte-Aurèle');
  await go(p, '#/phone/dial'); await p.fill('#num', '06 39 98 81 27'); await p.click('#dialf button.primary');
  await p.waitForSelector('#dlg >> text=Messagerie'); await p.keyboard.press('Escape');
  await go(p, '#/place/gare'); await p.click('[data-act="car_lison"]'); await p.click('#yes');
  await p.waitForSelector('#dlg >> text=route de Besançon'); await p.keyboard.press('Escape');
  assert.equal(await flag(p, 'lison_late'), true);
  const c = await G(p, () => window.NS_APP.chrono()); assert.ok(c.sm >= 75.9 && c.sm < 77.5, `minutes d’histoire ${c.sm}`);
  const q = await clockPhone(errors, 'sans-chrono');
  await q.getByRole('link', { name: 'Créer une partie' }).click(); await q.click('[data-n="1"]'); await q.fill('#nm', 'Zoé'); await q.uncheck('#chronoOpt');
  await q.getByRole('button', { name: 'Ouvrir le dossier' }).click(); await q.waitForSelector('#rdy'); await signal(BASE, [q]);
  await tick(q, 90 * MIN); await go(q, '#/phone/dial'); await q.fill('#num', '06 39 98 81 27'); await q.click('#dialf button.primary');
  await q.waitForSelector('#dlg >> text=La tour, à la demie');
  assert.deepEqual(errors, []);
});

test('Mémoire entre épisodes : la procureure connaît l’équipe du ferry, bonus de temps', async () => {
  const errors = []; const p = await clockPhone(errors, 'mem', { 'ns-memory-v1': JSON.stringify({ ep3: { played: true, solved: true, wrong: [] } }) });
  await p.getByRole('link', { name: 'Créer une partie' }).click(); await p.click('[data-n="1"]'); await p.fill('#nm', 'Ana');
  assert.equal(await p.$eval('#mem3', (s) => s.value), 'clean');
  await p.getByRole('button', { name: 'Ouvrir le dossier' }).click(); await p.waitForSelector('#rdy'); await signal(BASE, [p]);
  assert.equal(await G(p, () => window.NS_APP.G.chronoBonus), 10, 'bonus de 10 minutes');
  await tick(p, 4.5 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk'); await p.waitForSelector('#dlg >> text=le ferry de Port-Ennor'); await p.keyboard.press('Escape');
  assert.deepEqual(errors, []);
});

test('2 joueurs : secrets séparés, l’appel vidéo d’autopsie revient à la Légiste, reconstitution « qui joue qui »', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina', 'A'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await A.goto(BASE + '#/role'); await A.waitForSelector('text=Chef d’enquête'); await A.click('[data-rev="terrain"]'); await A.waitForSelector('text=pointure 44'); const ta = await A.textContent('#main');
  assert.match(ta, /pointure 44/); assert.doesNotMatch(ta, /renvoi d’appel actif/);
  await B.goto(BASE + '#/role'); await B.click('[data-rev="archives"]'); await B.waitForSelector('text=renvoi d’appel');
  // L'appel vidéo n'arrive qu'à la Légiste (joueur B) ; A doit agir à sa place s'il ouvre l'autopsie.
  await B.waitForFunction(() => window.NS_APP.myMessages().some((m) => m.id === 'au1_call'), null, { timeout: 420000 });
  assert.equal(await A.evaluate(() => window.NS_APP.myMessages().some((m) => m.id === 'au1_call')), false);
  await A.goto(BASE + '#/autopsy/au1'); await A.waitForSelector('.au-stage'); await A.click('.au-item[data-z="tete"]'); await A.waitForSelector('#dlg >> text=Légiste'); await A.keyboard.press('Escape');
  // Le téléphone de la Légiste sonne : elle décroche et arrive directement dans l'appel vidéo.
  await B.waitForSelector('#ring:not([hidden]) #rgOk', { timeout: 15000 }); await B.click('#rgOk'); await B.waitForSelector('.au-stage');
  await B.click('.au-item[data-z="tete"]'); await B.waitForSelector('#aures');
  await A.waitForFunction(() => window.NS_APP.hasFlag('plaie_ronde'), null, { timeout: 15000 });
  for (const z of ['memo', 'code', 'chute']) { await solve(BASE, A, z, ans(z)); await A.waitForSelector('.feedback.ok', { timeout: 15000 }); }
  await solve(BASE, B, 'tour', ans('tour')); await A.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  assert.deepEqual(errors, []);
});

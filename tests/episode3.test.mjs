// Tests de bout en bout de l'épisode 3, « Le Dernier Ferry » : les 14 améliorations en situation réelle.
// L'horloge du navigateur est simulée (Playwright clock) pour tester chrono, messages, labo et perquisition sans attendre.
//   npm run test:ep3
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, phone, create, link, signal, solve, state, accuse } from './helpers.mjs';

const PORT = 8135; const ROOTURL = `http://localhost:${PORT}/`; const BASE = ROOTURL + 'le-dernier-ferry/';
const C = caseOf('3'); const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
const ans = (id) => C.puzzles.find((z) => z.id === id).answer;
const MIN = 60000;
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

// Téléphone à horloge simulée.
async function clockPhone(errors, label, init = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(BASE).origin });
  await ctx.addInitScript((kv) => { for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, { 'ns-rdv-off': '1', 'ns-access-v1': '{"all":1}', ...init });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label} : ${e.message}`));
  await page.clock.install({ time: new Date('2027-01-16T14:00:00') });
  await page.goto(BASE);
  return page;
}
const G = (p, fn) => p.evaluate(fn);
const emit = (p, k, d) => p.evaluate(([k, d]) => window.NS_APP.emit(k, d), [k, d]);
const flag = (p, f) => p.evaluate((f) => window.NS_APP.hasFlag(f), f);
const go = async (p, h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForTimeout(150); };
const tick = async (p, ms) => { await p.clock.runFor(ms); await p.waitForTimeout(80); };

test('Accueil : trois enquêtes au choix, l’épisode 3 a sa propre sauvegarde', async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', { 'ns-rdv-off': '1' });
  await p.waitForSelector('text=Choisir l’enquête');
  const home = await p.textContent('.episodes');
  for (const t of [/La Neuvième Source/, /La Servante/, /Le Dernier Ferry/]) assert.match(home, t);
  await p.getByRole('link', { name: /Le Dernier Ferry/ }).click();
  await p.waitForFunction(() => location.pathname.endsWith('/le-dernier-ferry/'));
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  assert.ok(keys.includes('df-game-v1') && !keys.includes('ls-game-v1') && !keys.includes('ns-game-v1'), keys.join());
  assert.deepEqual(errors, []);
});

test('Solo complet : chrono, SMS, appel, carte, zoom, labo, JT, perquisition minutée, frise, confrontations, accusation, film', async () => {
  const errors = []; const p = await clockPhone(errors, 'solo');
  await create(p, 1, 'Camille');
  assert.equal(await G(p, () => window.NS_APP.G.chrono), true, 'chrono coché par défaut');
  await signal(BASE, [p]);
  // 2. Chrono : 15 h 30 au départ, 4 h avant le ferry.
  let c = await G(p, () => window.NS_APP.chrono()); assert.equal(c.clock, '15:30'); assert.equal(Math.round(c.left), 240);
  // 5. Vrai téléphone : SMS du matelot au bout de 2 minutes, puis appel de la procureure qui sonne.
  await tick(p, 2.2 * MIN);
  await go(p, '#/phone'); await p.waitForSelector('text=Tanguy Riou'); assert.match(await p.textContent('#main'), /On appareille à 16\s?h\s?20/u);
  await tick(p, 2 * MIN); await p.waitForSelector('#ring:not([hidden])'); await p.click('#rgOk'); await p.waitForSelector('#dlg >> text=Solenn Le Goff'); await p.keyboard.press('Escape');
  // Appel sortant au clavier : témoignage de Tanguy (avant son départ en mer).
  await go(p, '#/phone/dial'); await p.fill('#num', '06 39 98 61 14'); await p.click('#dialf button.primary');
  await p.waitForSelector('#dlg >> text=veste de quart orange'); await p.keyboard.press('Escape');
  assert.equal(await flag(p, 'tanguy'), true);
  // 1. Voix : message vocal d'Inès Varenne (sans mémoire : variante par défaut).
  await tick(p, 6 * MIN); await go(p, '#/phone'); await p.waitForSelector('text=Inès Varenne'); assert.match(await p.textContent('#main'), /Je m’appelle Inès Varenne/);
  assert.ok(await p.locator('[data-say]').count() >= 2, 'boutons d’écoute');
  // 6. Carte : IML réservé à la Légiste (solo : tous les rôles), prélèvement, entrepôt fermé.
  await go(p, '#/map'); await p.waitForSelector('.mpin');
  assert.ok(await p.locator('.mpin.lk').count() >= 3, 'lieux verrouillés');
  await go(p, '#/place/iml'); await p.click('#moveBtn'); await p.click('[data-sample="fibres"]');
  // 9. Labo : résultat après un vrai délai.
  await go(p, '#/items'); await p.click('[data-lab="fibres"]');
  await p.waitForSelector('text=Au labo'); assert.equal(await flag(p, 'fibres'), false);
  await tick(p, 5 * MIN + 2000); await go(p, '#/items'); await p.waitForSelector('text=Résultat du labo'); assert.equal(await flag(p, 'fibres'), true);
  // 7. Photo à zoomer : un détail ne se relève que de près.
  await go(p, '#/scene/cf2'); await p.waitForSelector('#stage');
  const box = await p.locator('#stage').boundingBox();
  await p.mouse.click(box.x + box.width * 176 / 1000, box.y + box.height * 598 / 640);
  await p.waitForSelector('text=Approchez-vous', { timeout: 3000 });
  assert.equal(await G(p, () => Object.keys(window.NS_APP.G.finds.cf2 || {}).length), 0);
  for (const h of ['vis', 'platine', 'etagere', 'thermo']) await emit(p, 'find', { sc: 'cf2', h });
  for (const z of ['alarme', 'poignee', 'contra']) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); }
  await solve(BASE, p, 'thermo', ans('thermo'));
  await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  // 8. Journal télévisé entre les enveloppes : trier le vrai du faux.
  await p.waitForSelector('.newslink'); await go(p, '#/news/2'); await p.waitForSelector('.tv');
  for (const i of [2, 4, 5]) await p.check(`input[name=cl][value="${i}"]`);
  await p.click('#nf button.primary'); await p.waitForSelector('text=du premier coup');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 2);
  // 12. Perquisition minutée : mandat (énigme « pesée »), 5 minutes, porte refermée, retour négocié.
  await go(p, '#/place/entrepot'); assert.match(await p.textContent('#main'), /mandat/);
  await solve(BASE, p, 'pesee', ans('pesee')); await p.waitForSelector('.feedback.ok');
  await go(p, '#/scene/entrepot'); await p.click('#srch'); await p.waitForSelector('.searchbar');
  for (const h of ['resa', 'gobelet', 'carnet', 'cle14']) await emit(p, 'find', { sc: 'entrepot', h });
  await tick(p, 5 * MIN + 3000); await go(p, '#/scene/entrepot'); await p.waitForSelector('text=La porte s’est refermée');
  await emit(p, 'find', { sc: 'entrepot', h: 'veste' });
  assert.equal(await G(p, () => !!(window.NS_APP.G.finds.entrepot || {}).veste), false, 'porte fermée : rien de plus');
  const smBefore = await G(p, () => window.NS_APP.storyMin());
  await p.click('#nego'); await p.click('#yes'); await p.waitForSelector('.searchbar');
  const smAfter = await G(p, () => window.NS_APP.storyMin());
  assert.ok(smAfter - smBefore >= 14.9, 'retour négocié : −15 min au chrono');
  await emit(p, 'find', { sc: 'entrepot', h: 'veste' });
  // Clé trouvée ailleurs → box 14 ouvert.
  await go(p, '#/place/box14'); assert.doesNotMatch(await p.textContent('#main'), /🔒/);
  await emit(p, 'find', { sc: 'bureau', h: 'pendule' }); await emit(p, 'find', { sc: 'bureau', h: 'verre' }); await emit(p, 'find', { sc: 'bureau', h: 'coin' });
  await emit(p, 'lab', { item: 'gobelet' }); await emit(p, 'lab', { item: 'trace' });
  // 10. Frise : un mensonge détecté, puis la frise juste.
  await emit(p, 'fset', { p: 'kerdraon', s: '22:15', v: 'criee' });
  await go(p, '#/frise'); await p.click('#frck'); await p.waitForSelector('td.fr-lie');
  const F = C.ext.frise;
  for (const pe of F.people) for (const sl of F.slots) await emit(p, 'fset', { p: pe.id, s: sl, v: F.cells[pe.id][sl].truth });
  // 13. Interrogatoire croisé : une mauvaise question, puis les bonnes.
  await go(p, '#/confront/gardien'); await p.click('[data-press="1"]'); await p.waitForSelector('text=Nadine');
  for (const o of [0, 1, 0]) { const r = await G(p, () => (window.NS_APP.G.conf.gardien || {}).r || 0); const opts = C.ext.confront[0].rounds[r].opts; await p.click(`[data-press="${opts.findIndex((x) => x.ok)}"]`); await p.waitForTimeout(200); }
  assert.equal(await flag(p, 'kangoo'), true); assert.equal(await flag(p, 'ledu_kangoo'), true);
  for (const z of ['angle', 'cartes']) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); }
  await solve(BASE, p, 'porte', ans('porte'));
  await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  await go(p, '#/news/3'); for (const i of [2, 4, 5]) await p.check(`input[name=cl][value="${i}"]`); await p.click('#nf button.primary'); await p.waitForSelector('text=du premier coup');
  await signal(BASE, [p]); assert.equal((await state(p)).act, 3);
  for (const z of ['appel', 'relais']) { await solve(BASE, p, z, ans(z)); await p.waitForSelector('.feedback.ok'); }
  await tick(p, 10 * MIN); assert.equal(await flag(p, 'adn_gobelet'), true, 'labo du gobelet arrivé');
  await solve(BASE, p, 'adn', ans('adn')); await p.waitForSelector('.feedback.ok');
  await go(p, '#/confront/peseur');
  for (let i = 0; i < 3; i++) { const r = await G(p, () => (window.NS_APP.G.conf.peseur || {}).r || 0); const opts = C.ext.confront[1].rounds[r].opts; await p.click(`[data-press="${opts.findIndex((x) => x.ok)}"]`); await p.waitForTimeout(200); }
  assert.equal(await flag(p, 'ledu_aveu'), true);
  // 11. Carnet : théorie juste dès l'acte III.
  await go(p, '#/carnet'); await p.fill('#tht', 'Bourhis l’a poussée contre le coffre, Le Du a maquillé (C01, C06).'); await p.selectOption('#ths', 'bourhis'); await p.click('#thf button'); await p.waitForSelector('text=Théories (1)');
  await p.click('[data-tv]');
  // Accusation avant le départ du ferry.
  await accuse(BASE, p, RIGHT); await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  const txt = await p.textContent('#main');
  assert.match(txt, /journal télévisé/i); assert.match(txt, /frise/i);
  // 14. Film : la nuit rejouée, avec les annotations de l'équipe.
  await p.click('text=Voir la nuit rejouée'); await p.waitForSelector('.film-screen');
  const frames = C.ext.replay.frames.length; let notes = '';
  for (let i = 0; i < frames; i++) { notes += await p.textContent('#main'); if (i < frames - 1) { await p.click('#fnext'); await p.waitForTimeout(80); } }
  assert.match(notes, /Non relevé pendant la perquisition|Vu juste/); assert.match(notes, /Tanguy Riou avant son départ/);
  assert.match(notes, /Avaient vu juste dans le carnet/);
  assert.match(notes, /avant le départ/);
  assert.deepEqual(errors, []);
});

test('Le témoin du quai part en mer si l’équipe traîne : messagerie, puis VHF coûteuse ; sans chrono il reste joignable', async () => {
  const errors = []; const p = await clockPhone(errors, 'lent');
  await create(p, 1, 'Noé'); await signal(BASE, [p]);
  await tick(p, 51 * MIN);
  await go(p, '#/phone'); await p.waitForSelector('text=vient d’appareiller');
  await go(p, '#/phone/dial'); await p.fill('#num', '06 39 98 61 14'); await p.click('#dialf button.primary');
  await p.waitForSelector('#dlg >> text=Messagerie'); await p.keyboard.press('Escape');
  await go(p, '#/place/quai'); assert.equal(await p.locator('[data-act="meet_tanguy"]').count(), 0);
  await go(p, '#/place/capitainerie'); await p.click('[data-act="vhf_tanguy"]'); await p.click('#yes');
  await p.waitForSelector('#dlg >> text=canal 16'); await p.keyboard.press('Escape');
  assert.equal(await flag(p, 'tanguy_vhf'), true);
  const c = await G(p, () => window.NS_APP.chrono()); assert.ok(c.sm >= 65.9 && c.sm < 67, `minutes d’histoire ${c.sm}`);
  // Pause : le chrono s'arrête pour tous.
  await go(p, '#/hub'); await p.click('#pauseBtn'); const s1 = (await G(p, () => window.NS_APP.chrono())).sm; await tick(p, 10 * MIN); const s2 = (await G(p, () => window.NS_APP.chrono())).sm;
  assert.ok(Math.abs(s2 - s1) < 0.01, 'pause');
  // Sans chrono.
  const q = await clockPhone(errors, 'sans-chrono');
  await q.getByRole('link', { name: 'Créer une partie' }).click(); await q.click('[data-n="1"]'); await q.fill('#nm', 'Zoé'); await q.uncheck('#chronoOpt');
  await q.getByRole('button', { name: 'Ouvrir le dossier' }).click(); await q.waitForSelector('#rdy'); await signal(BASE, [q]);
  await tick(q, 90 * MIN); await go(q, '#/place/quai'); assert.equal(await q.locator('[data-act="meet_tanguy"]').count(), 1);
  assert.equal(await G(q, () => window.NS_APP.chrono()), null);
  assert.deepEqual(errors, []);
});

test('Mémoire entre épisodes : Inès Varenne se souvient de l’enquête de Valmaure, pas de bonus de temps après une accusation rejetée', async () => {
  const errors = []; const p = await clockPhone(errors, 'mem', { 'ns-memory-v1': JSON.stringify({ ep1: { played: true, solved: true, wrong: [] }, ep2: { played: true, solved: true, wrong: ['ines'] } }) });
  await p.getByRole('link', { name: 'Créer une partie' }).click(); await p.click('[data-n="1"]'); await p.fill('#nm', 'Ana');
  assert.equal(await p.$eval('#mem2', (s) => s.value), 'wrong');
  await p.getByRole('button', { name: 'Ouvrir le dossier' }).click(); await p.waitForSelector('#rdy'); await signal(BASE, [p]);
  await tick(p, 10 * MIN); await go(p, '#/phone'); await p.waitForSelector('text=Inès Varenne');
  const t = await p.textContent('#main'); assert.match(t, /vous m’avez rendu justice/); assert.doesNotMatch(t, /accusée/); assert.match(t, /thermes de Vaulnay/);
  assert.equal(await G(p, () => window.NS_APP.G.chronoBonus), 0, 'pas de bonus : une accusation rejetée');
  assert.deepEqual(errors, []);
});

test('2 joueurs : rôles et secrets séparés, SMS réservé au bon rôle puis partagé, lieu réservé, enveloppe 2 ensemble', async () => {
  const errors = []; const init = { 'ns-rdv-off': '1' };
  const A = await phone(browser, BASE, errors, 'A', init); const B = await phone(browser, BASE, errors, 'B', init);
  await create(A, 2, 'Lina', 'A'); await link(BASE, A, B, 'Tom');
  await signal(BASE, [A, B]);
  await A.goto(BASE + '#/role'); await A.waitForSelector('text=Cheffe d’enquête'); assert.doesNotMatch(await A.textContent('#main'), /23,5 °C/);
  await B.goto(BASE + '#/role'); await B.click('[data-rev="scientifique"]'); await B.waitForSelector('text=23,5 °C');
  // Le SMS de Tanguy n'arrive qu'à l'Enquêteur de proximité (joueur A), jusqu'à ce qu'il le montre.
  await A.waitForFunction(() => window.NS_APP.messages().some((m) => m.id === 'tanguy_sms'), null, { timeout: 200000 });
  await B.goto(BASE + '#/phone'); assert.doesNotMatch(await B.textContent('#main'), /Tanguy Riou/);
  await A.goto(BASE + '#/phone'); await A.click('[data-share="tanguy_sms"]'); await A.click('#yes');
  await B.goto(BASE + '#/hub'); await B.goto(BASE + '#/phone'); await B.waitForSelector('text=Tanguy Riou', { timeout: 15000 });
  // L'IML est réservé à la Légiste (joueur B).
  await A.goto(BASE + '#/place/iml'); await A.waitForSelector('#lkOvr');
  await B.goto(BASE + '#/place/iml'); await B.waitForSelector('#moveBtn');
  for (const z of ['alarme', 'poignee', 'contra']) { await solve(BASE, A, z, ans(z)); await A.waitForSelector('.feedback.ok', { timeout: 15000 }); }
  await solve(BASE, B, 'thermo', ans('thermo'));
  await A.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  await signal(BASE, [A, B]);
  assert.equal((await state(A)).act, 2); assert.equal((await state(B)).act, 2);
  assert.deepEqual(errors, []);
});

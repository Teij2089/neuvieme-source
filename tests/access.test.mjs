// Codes d'accès par épisode : bon code, mauvais code, code d'une autre enquête, code maître,
// mémorisation après rechargement, lien direct (QR) qui reprend après le code, partie en cours jamais bloquée.
// Les codes en clair viennent de access-codes.local.json (non versionné) : sans ce fichier, le test est ignoré.
//   node --test tests/access.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { localCodes } from '../src/build/access-codes.mjs';
import { ARGS, phone, create, signal } from './helpers.mjs';

const PORT = 8143; const ROOTURL = `http://localhost:${PORT}/`;
const CODES = localCodes(); const skip = !CODES && 'access-codes.local.json absent';
const LOCKED = { 'ns-rdv-off': '1', 'ns-access-v1': null };
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

async function enter(p, code) { await p.fill('#acc', code); await p.click('#accf button'); await p.waitForFunction(() => { const m = document.querySelector('#accmsg'); return !m || (m.textContent && m.textContent !== 'Vérification…'); }, null, { timeout: 15000 }); }

test('Bon code, mauvais code, code d’une autre enquête, mémorisation après rechargement', { skip }, async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'p', LOCKED);
  await p.waitForSelector('text=Entre le code d’accès de ton kit pour débloquer cet épisode');
  assert.equal(await p.locator('text=Créer une partie').count(), 0, 'rien n’est accessible avant le code');
  assert.equal(await p.locator('.episodes [aria-label="verrouillée"]').count(), await p.locator('.episodes .item').count());
  assert.match(await p.textContent('#main'), /Version \d+\.\d+\.\d+/);
  await enter(p, 'SOURCE-0000'); assert.match(await p.textContent('#accmsg'), /ne marche pas/);
  await enter(p, CODES.episodes['3']); assert.match(await p.textContent('#accmsg'), /autre enquête.*Dernier Ferry/s);
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('1')), false);
  // Casse et tiret indifférents.
  await enter(p, ' ' + CODES.episodes['1'].toLowerCase().replace('-', '') + ' ');
  await p.waitForSelector('text=Créer une partie');
  assert.match(await p.textContent('.episodes'), /Le Dernier Ferry[^]*→/); // débloquée par le code précédent
  await p.reload(); await p.waitForSelector('text=Créer une partie');
  // Une autre enquête reste verrouillée.
  await p.goto(ROOTURL + 'la-servante/'); await p.waitForSelector('#acc');
  await p.goto(ROOTURL + 'le-dernier-ferry/'); await p.waitForSelector('text=Créer une partie');
  assert.deepEqual(errors, []);
});

test('Code maître : toutes les enquêtes débloquées', { skip }, async () => {
  const errors = []; const p = await phone(browser, ROOTURL + 'la-nuit-des-automates/', errors, 'm', LOCKED);
  await p.waitForSelector('#acc'); await enter(p, CODES.master.toLowerCase());
  await p.waitForSelector('text=Créer une partie');
  for (const s of ['', 'la-servante/', 'le-dernier-ferry/', 'hors-antenne/', 'neige-noire/', 'vin-d-honneur/']) { await p.goto(ROOTURL + s); await p.waitForSelector('text=Créer une partie'); }
  assert.deepEqual(errors, []);
});

test('Épisode 6 : son propre code, refusé ailleurs ; les codes des autres enquêtes ne l’ouvrent pas', { skip }, async () => {
  const errors = []; const p = await phone(browser, ROOTURL + 'neige-noire/', errors, 'n6', LOCKED);
  await p.waitForSelector('#acc');
  await enter(p, CODES.episodes['5']); assert.match(await p.textContent('#accmsg'), /autre enquête.*Hors antenne/s);
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('6')), false);
  await enter(p, CODES.episodes['6']); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'hors-antenne/'); await p.waitForSelector('text=Créer une partie'); // débloquée par le code précédent
  await p.goto(ROOTURL + 'la-servante/'); await p.waitForSelector('#acc');
  const q = await phone(browser, ROOTURL + 'la-servante/', errors, 'n6b', LOCKED);
  await q.waitForSelector('#acc'); await enter(q, CODES.episodes['6']); assert.match(await q.textContent('#accmsg'), /autre enquête.*Neige noire/s);
  assert.deepEqual(errors, []);
});

test('Épisode 7 : son propre code, refusé ailleurs ; les codes des autres enquêtes ne l’ouvrent pas', { skip }, async () => {
  const errors = []; const p = await phone(browser, ROOTURL + 'vin-d-honneur/', errors, 'n7', LOCKED);
  await p.waitForSelector('#acc');
  await enter(p, CODES.episodes['6']); assert.match(await p.textContent('#accmsg'), /autre enquête.*Neige noire/s);
  assert.equal(await p.evaluate(() => window.NS_APP.unlocked('7')), false);
  await enter(p, CODES.episodes['7']); await p.waitForSelector('text=Créer une partie');
  await p.goto(ROOTURL + 'neige-noire/'); await p.waitForSelector('text=Créer une partie'); // débloquée par le code précédent
  await p.goto(ROOTURL + 'la-servante/'); await p.waitForSelector('#acc');
  const q = await phone(browser, ROOTURL + 'la-servante/', errors, 'n7b', LOCKED);
  await q.waitForSelector('#acc'); await enter(q, CODES.episodes['7']); assert.match(await q.textContent('#accmsg'), /autre enquête.*Vin d’honneur/s);
  assert.deepEqual(errors, []);
});

test('Lien direct (QR) : le code est demandé, puis l’écran visé s’ouvre', { skip }, async () => {
  const errors = []; const p = await phone(browser, ROOTURL + 'hors-antenne/#/setup', errors, 'qr', LOCKED);
  await p.waitForSelector('#acc'); assert.equal(await p.evaluate(() => location.hash), '#/setup');
  await enter(p, CODES.episodes['5']); await p.waitForSelector('text=Combien d’enquêteurs ?');
  // Un coéquipier qui suit le lien d'invitation sur un téléphone neuf : code, puis la page pour rejoindre.
  const h = await phone(browser, ROOTURL + 'hors-antenne/', errors, 'h', { 'ns-rdv-off': '1' });
  await create(h, 2, 'Lina'); await h.goto(ROOTURL + 'hors-antenne/#/team'); await h.click('#inv'); await h.waitForSelector('.qrbox svg', { timeout: 15000 });
  await h.click('#cpy'); const invite = await h.evaluate(() => navigator.clipboard.readText());
  const g = await phone(browser, ROOTURL, errors, 'g', LOCKED);
  await g.goto(ROOTURL + 'hors-antenne/' + invite.slice(invite.indexOf('#/'))); await g.waitForSelector('#acc');
  await enter(g, CODES.episodes['5']); await g.waitForSelector('#nm');
  assert.deepEqual(errors, []);
});

test('Partie commencée sur un téléphone déjà débloqué : intacte après rechargement ; les autres enquêtes demandent leur code', { skip }, async () => {
  const errors = []; const B = ROOTURL + 'la-servante/';
  const p = await phone(browser, B, errors, 'enc', LOCKED);
  await p.waitForSelector('#acc'); await enter(p, CODES.episodes['2']); await p.waitForSelector('text=Créer une partie');
  await create(p, 1, 'Noé'); await signal(B, [p]);
  const before = await p.evaluate(() => localStorage.getItem('ls-game-v1'));
  await p.reload(); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 1);
  await p.goto(B + '#/hub'); await p.waitForSelector('#main .item', { timeout: 15000 });
  assert.equal(await p.locator('#acc').count(), 0);
  assert.equal(await p.evaluate(() => localStorage.getItem('ls-game-v1')), before);
  await p.goto(ROOTURL + 'le-dernier-ferry/'); await p.waitForSelector('#acc');
  assert.deepEqual(errors, []);
});

// Correctif : une sauvegarde d'avant les codes ne doit plus ouvrir l'épisode 1 (ni les autres) sans code.
const open = (p) => p.waitForFunction(() => !document.querySelector('#acc') && document.querySelector('.hero .stack'), null, { timeout: 15000 });
const oldSave = (t) => JSON.stringify({ gid: 'g1', log: [{ id: 'a:1', a: 'a', s: 1, t, lc: 1, k: 'noop', d: {} }], seq: 1, lc: 1 });
async function seeded(url, kv) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript((kv) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); } }, { 'ns-rdv-off': '1', ...kv });
  const p = await ctx.newPage(); await p.goto(url); return p;
}

test('Épisode 1 : verrouillé dans un contexte neuf, cadenas sur l’écran de choix des autres enquêtes', { skip }, async () => {
  const errors = []; const p = await phone(browser, ROOTURL, errors, 'e1', LOCKED);
  await p.waitForSelector('#acc'); assert.equal(await p.locator('text=enquête ouverte').count(), 0);
  assert.match(await p.textContent('.episodes .current'), /La Neuvième Source[^]*🔒/);
  await enter(p, CODES.episodes['4']); await p.goto(ROOTURL + 'la-nuit-des-automates/'); await p.waitForSelector('text=Créer une partie');
  assert.match(await p.textContent('.episodes'), /La Neuvième Source[^]*🔒/);
  await p.goto(ROOTURL + '#/setup'); await p.waitForSelector('#acc'); assert.equal(await p.evaluate(() => location.hash), '#/setup');
  await enter(p, CODES.episodes['1']); await p.waitForSelector('text=Combien d’enquêteurs ?');
  await p.goto(ROOTURL); await p.waitForSelector('text=Créer une partie'); assert.match(await p.textContent('.episodes .current'), /🔓/);
  assert.deepEqual(errors, []);
});

test('Ancienne sauvegarde de l’épisode 1 sans code : le code est demandé, puis la partie reprend intacte', { skip }, async () => {
  const save = oldSave(Date.parse('2026-12-10T20:00:00Z'));
  // Téléphone déjà marqué « débloqué » par l'ancienne règle (sauvegarde seule) : déblocage annulé.
  const p = await seeded(ROOTURL, { 'ns-game-v1': save, 'ns-access-v1': '{"1":1}' });
  await p.waitForSelector('#acc');
  assert.equal(await p.evaluate(() => localStorage.getItem('ns-game-v1')), save, 'sauvegarde intacte');
  await enter(p, CODES.episodes['1']); await open(p);
  await p.reload(); await open(p);
  assert.equal(await p.evaluate(() => localStorage.getItem('ns-game-v1')), save);
  // Le code maître ou une partie commencée après un vrai déblocage restent valables.
  const q = await seeded(ROOTURL, { 'ns-game-v1': save, 'ns-access-v1': '{"all":1}' }); await open(q);
  const r = await seeded(ROOTURL, { 'ns-game-v1': oldSave(Date.now()), 'ns-access-v1': '{"1":1}' }); await open(r);
  // Sauvegarde sans aucun déblocage : plus d'ouverture automatique.
  const t = await seeded(ROOTURL + 'la-servante/', { 'ls-game-v1': oldSave(Date.now()) }); await t.waitForSelector('#acc');
});

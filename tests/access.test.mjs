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
  assert.equal(await p.locator('.episodes [aria-label="verrouillée"]').count(), 4);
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
  for (const s of ['', 'la-servante/', 'le-dernier-ferry/', 'hors-antenne/']) { await p.goto(ROOTURL + s); await p.waitForSelector('text=Créer une partie'); }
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

test('Partie déjà en cours sur le téléphone : jamais bloquée, la sauvegarde est intacte', { skip }, async () => {
  const errors = []; const B = ROOTURL + 'la-servante/';
  const p = await phone(browser, B, errors, 'enc', LOCKED);
  await p.waitForSelector('#acc'); await enter(p, CODES.episodes['2']); await p.waitForSelector('text=Créer une partie');
  await create(p, 1, 'Noé'); await signal(B, [p]);
  const before = await p.evaluate(() => localStorage.getItem('ls-game-v1'));
  await p.evaluate(() => localStorage.removeItem('ns-access-v1')); // comme avant l'arrivée des codes
  await p.reload(); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 1);
  await p.goto(B + '#/hub'); await p.waitForSelector('#main .item', { timeout: 15000 });
  assert.equal(await p.locator('#acc').count(), 0);
  assert.equal(await p.evaluate(() => localStorage.getItem('ls-game-v1')), before);
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('ns-access-v1'))['2']), 1);
  // Les autres enquêtes, elles, demandent leur code.
  await p.goto(ROOTURL + 'le-dernier-ferry/'); await p.waitForSelector('#acc');
  assert.deepEqual(errors, []);
});

// Un deuxième épisode s'ajoute sans toucher au moteur : un dossier de plus, et l'application a deux cadenas, deux codes, deux sauvegardes.
//   node --test 3d/tests/episodes.test.mjs
import { test, before, after } from 'node:test';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import { assert, fs, path, DIR3, ROOT, PILOT, T, hashCode, serve3, launch, phone, go, text, hash, state, create, signal, settle, tapEl, clean, look } from './helpers.mjs';

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ns3d-ep-')); const EPS = path.join(TMP, 'episodes'), OUT = path.join(TMP, 'site/3d'); const ENV = { ...process.env, NS3D_EPISODES: EPS, OUT3D: OUT }; let S, browser;
const DEUX = { num: '2', slug: 'essai-deux', title: 'Essai numéro deux', subtitle: 'Une enquête de test', storage: 'ns3d-e2' };
before(async () => {
  // Le deuxième épisode est une copie du pilote, avec son nom, son dossier, sa sauvegarde et son code à lui.
  for (const s of [PILOT.slug, DEUX.slug]) fs.cpSync(PILOT.dir, path.join(EPS, s), { recursive: true });
  const f = (n) => path.join(EPS, DEUX.slug, n); const json = (n, cb) => { const x = JSON.parse(fs.readFileSync(f(n), 'utf8')); cb(x); fs.writeFileSync(f(n), JSON.stringify(x)); };
  json('episode.json', (e) => Object.assign(e, DEUX, { accessHash: hashCode(T.two) })); json('case.json', (c) => { c.meta.title = DEUX.title; c.ui.storage = DEUX.storage; c.ui.brand = ['Essai', 'deux']; }); fs.rmSync(f('make-case.mjs'));
  execFileSync(process.execPath, [path.join(DIR3, 'src/build/build.mjs')], { cwd: ROOT, env: ENV, stdio: 'pipe' });
  S = await serve3({ dir: path.join(TMP, 'site'), codes: true }); S.two = S.app + DEUX.slug + '/'; browser = await launch();
});
after(async () => { if (browser) await browser.close(); if (S) await S.close(); fs.rmSync(TMP, { recursive: true, force: true }); });

const code = async (p, c) => { await p.fill('#acc', c); await p.click('#accf button'); };
const cadenas = (p) => p.$$eval('.puces3 [data-i]', (l) => l.map((b) => b.textContent.trim()));
const reg = (p) => p.evaluate(() => localStorage.getItem('ns3d-access-v1'));

test('Deux cadenas : chaque code n’ouvre que son enquête, le code maître ouvre les deux', async () => {
  const errors = []; const p = await phone(browser, S.app, errors, 'téléphone', { open: false }); await p.waitForSelector('#acc'); assert.deepEqual(await cadenas(p), ['🔒', '🔒']); await clean(p);
  await code(p, T.two); await p.waitForSelector('#ouvrir'); assert.deepEqual(await cadenas(p), ['🔒', '🔓']); assert.match(await text(p, '.ep3 h1'), /Essai numéro deux/, 'l’écran montre l’enquête qui vient de s’ouvrir'); assert.equal(await reg(p), '{"2":1}');
  await tapEl(p, '.puces3 [data-i="0"]'); await p.waitForSelector('#acc'); assert.match(await text(p, '.ep3 h1'), /Grandeur nature/); await code(p, T.ep); await p.waitForSelector('#ouvrir'); assert.deepEqual(await cadenas(p), ['🔓', '🔓']);
  const q = await phone(browser, S.app, errors, 'autre', { open: false }); await q.waitForSelector('#acc'); await code(q, T.master); await q.waitForSelector('#ouvrir'); assert.deepEqual(await cadenas(q), ['🔓', '🔓']); assert.equal(await reg(q), '{"all":1}');
  // Le code d'une autre enquête, tapé sur la mauvaise porte, dit où aller.
  const r = await phone(browser, S.ep, errors, 'mauvaise porte', { open: false }); await r.waitForSelector('#acc'); await code(r, T.two); await r.waitForSelector('#accmsg a'); assert.match(await text(r, '#accmsg'), /débloque une autre enquête : Essai numéro deux/); await r.click('#accmsg a'); await r.waitForSelector('a[href="#/setup"]'); assert.ok(r.url().includes(`/${DEUX.slug}/`));
  assert.deepEqual(errors, []);
});

test('Deux sauvegardes, et une invitation mène toujours à la bonne enquête', async () => {
  const errors = []; const p = await phone(browser, S.ep, errors, 'Camille', {}); await create(p, 1, 'Camille'); await signal([p]); const un = await p.evaluate((k) => localStorage.getItem(k), PILOT.storage + '-game-v1');
  await p.goto(S.two); await p.waitForSelector('a[href="#/setup"]'); assert.equal(await p.evaluate(() => window.NS_APP.G.act), 0, 'l’autre enquête est neuve'); await create(p, 2, 'Camille', 'A'); await signal([p]); await go(p, '#/scene/atelier'); await look(p, 'the');
  assert.equal(await p.evaluate((k) => localStorage.getItem(k), PILOT.storage + '-game-v1'), un, 'la première partie n’a pas bougé');
  // Tom ouvre l'invitation depuis l'autre enquête : l'application le renvoie à la bonne adresse.
  await go(p, '#/team'); await tapEl(p, '#inv'); await p.waitForSelector('.qrbox svg', { state: 'attached' }); await tapEl(p, '#cpy'); await p.waitForTimeout(150); const inv = await p.evaluate(() => navigator.clipboard.readText()); assert.match(inv, /\/3d\/essai-deux\/#\/join\/NS3\./);
  const t = await phone(browser, S.ep + inv.slice(inv.indexOf('#/')), errors, 'Tom', {}); await t.waitForSelector('#autre3'); assert.match(await text(t), /mène à Essai numéro deux/); await t.click('#autre3'); await t.waitForSelector('#jf'); assert.ok(t.url().startsWith(S.two)); await t.fill('#nm', 'Tom'); await t.click('#jf button');
  await t.waitForSelector('#ansTxt', { state: 'attached' }); const a = await t.$eval('#ansTxt', (x) => x.value); await p.evaluate((v) => { document.querySelector('#ans-txt').value = v; }, a); await tapEl(p, '#ans [data-use]'); await p.waitForSelector('text=Téléphone relié'); await t.waitForSelector('#pf'); await t.check('input[name=pf][value="B"]'); await t.click('#pf button');
  await p.waitForFunction(() => Object.keys(window.NS_APP.G.players).length === 2); assert.equal((await state(t)).act, 1); assert.deepEqual(errors, []);
  // L'accueil de chaque enquête mène à l'autre.
  await t.goto(S.two + '#/'); await t.waitForSelector('.episodes'); assert.match(await text(t, '.episodes'), /Grandeur nature.*Essai numéro deux/s); await settle(t); await clean(t); assert.equal(await hash(t), '#/');
});

test('Le validateur contrôle les deux, et refuse un épisode qui prendrait la place d’un autre', () => {
  const run = () => { try { return execFileSync(process.execPath, [path.join(DIR3, 'src/build/validate.mjs')], { cwd: ROOT, env: ENV, stdio: 'pipe' }).toString(); } catch (e) { return `ÉCHEC\n${e.stdout}${e.stderr}`; } };
  const good = run(); assert.doesNotMatch(good, /ÉCHEC/, good.slice(-1500)); assert.match(good, /Grandeur nature/); assert.match(good, /Essai numéro deux/);
  const f = path.join(EPS, DEUX.slug, 'episode.json'); const e = fs.readFileSync(f, 'utf8'); fs.writeFileSync(f, JSON.stringify({ ...JSON.parse(e), storage: PILOT.storage })); assert.match(run(), /ÉCHEC/, 'même sauvegarde que le pilote'); fs.writeFileSync(f, e);
});

// Codes d'accès de l'application 3D : cadenas, code de l'épisode, code maître, registre du jeu d'origine seulement lu.
//   node --test 3d/tests/acces.test.mjs
import { test, before, after } from 'node:test';
import { execFileSync } from 'node:child_process';
import { assert, fs, path, ROOT, OUT3, DIR3, PILOT, EPISODES3, T, serve3, launch, phone, hash } from './helpers.mjs';

let S, browser;
before(async () => { S = await serve3({ codes: true }); browser = await launch(); });
after(async () => { await browser.close(); await S.close(); });

const reg = (p, k = 'ns3d-access-v1') => p.evaluate((x) => localStorage.getItem(x), k);
// Saisit un code et attend la réponse (le calcul de l'empreinte prend un instant).
const enter = async (p, code) => { await p.fill('#acc', code); await p.click('#accf button'); await p.waitForFunction(() => { const m = document.querySelector('#accmsg'); return !document.querySelector('#acc') || (m && m.textContent && m.textContent !== 'Vérification…'); }); };
const locked = (errors, url, o = {}) => phone(browser, url, errors, 'téléphone', { open: false, ...o });

test('Empreintes publiées : celles du dépôt, jamais un code', () => {
  const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'access.json'), 'utf8'));
  const list = JSON.parse(fs.readFileSync(path.join(OUT3, 'index.html'), 'utf8').match(/window\.NS3D_LIST=(\{.*?\});<\/script>/s)[1]);
  for (const e of EPISODES3) {
    const data = JSON.parse(fs.readFileSync(path.join(OUT3, e.slug, 'data.js'), 'utf8').replace(/^window\.NS_DATA=/, '').replace(/;\s*$/, ''));
    for (const X of [list.access, data.access]) {
      assert.deepEqual([X.salt, X.iter, X.master], [A.salt, A.iter, A.master], 'même sel, même calcul et même code maître que le jeu d’origine');
      assert.equal(X.episodes[e.num], e.accessHash); assert.match(e.accessHash, /^[0-9a-f]{64}$/);
    }
    assert.ok(!Object.values(A.episodes).includes(e.accessHash) && e.accessHash !== A.master, 'l’épisode a son propre code');
  }
});

test('Le code en clair n’est dans aucun fichier du dépôt', (t) => {
  const f = path.join(DIR3, 'access-codes.local.json'); if (!fs.existsSync(f)) return t.skip('codes en clair absents de cette machine : rien à comparer');
  assert.throws(() => execFileSync('git', ['ls-files', '--error-unmatch', '3d/access-codes.local.json'], { cwd: ROOT, stdio: 'pipe' }), 'le fichier des codes n’est pas suivi');
  const codes = Object.values(JSON.parse(fs.readFileSync(f, 'utf8'))).filter((x) => typeof x === 'string'); assert.ok(codes.length >= 1);
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, maxBuffer: 1e8 }).toString().split('\n').filter(Boolean); const bad = [];
  for (const x of files) { let b; try { b = fs.readFileSync(path.join(ROOT, x)).toString('latin1').toUpperCase(); } catch { continue; } for (const c of codes) for (const v of [c, c.replace('-', ''), c.replace('-', ' ')]) if (b.includes(v)) bad.push(x); }
  assert.deepEqual(bad, [], 'fichiers qui contiennent le code');
});

test('Écran de choix : cadenas fermé, mauvais code, bon code, cadenas ouvert et retenu', async () => {
  const errors = []; const p = await locked(errors, S.app);
  const lock = () => p.evaluate(() => { const a = document.querySelector('.ep3'); const r = a.querySelector('.cad3').getBoundingClientRect(); return { state: a.dataset.lock, icon: a.querySelector('.cad3').textContent, seen: r.width > 8 && r.top >= 0 && r.bottom <= innerHeight }; });
  assert.deepEqual(await lock(), { state: 'closed', icon: '🔒', seen: true }, 'le cadenas se voit sans faire défiler');
  assert.equal(await p.locator('#ouvrir').count(), 0, 'pas de bouton pour ouvrir'); assert.match(await p.textContent('.ep3 h1'), /Grandeur nature/);
  await enter(p, ''); assert.match(await p.textContent('#accmsg'), /Tape le code/);
  await enter(p, 'ESSAI-0000'); assert.match(await p.textContent('#accmsg'), /ne marche pas/);
  await enter(p, T.other); assert.match(await p.textContent('#accmsg'), /ne marche pas/, 'le code d’une enquête à dossier imprimé n’ouvre pas celle-ci');
  assert.equal(await reg(p), null); assert.equal((await lock()).state, 'closed');
  await enter(p, ' essai 1234 '); await p.waitForSelector('#ouvrir'); assert.deepEqual(await lock(), { state: 'open', icon: '🔓', seen: true });
  assert.equal(await reg(p), '{"1":1}'); assert.equal(await reg(p, 'ns-access-v1'), null, 'le registre du jeu d’origine n’est jamais écrit');
  await p.reload(); await p.waitForSelector('#ouvrir'); await p.click('#ouvrir'); await p.waitForSelector('a[href="#/setup"]'); assert.ok(p.url().includes('/' + PILOT.slug + '/'));
  assert.deepEqual(errors, []);
});

test('Lien direct vers l’épisode : le code est demandé, puis l’écran voulu s’ouvre', async () => {
  const errors = []; const p = await locked(errors, S.ep + '#/setup'); await p.waitForSelector('#acc'); assert.equal(await p.locator('[data-n]').count(), 0); assert.match(await p.textContent('#main'), /🔒/);
  await enter(p, 'FAUX-9999'); assert.match(await p.textContent('#accmsg'), /ne marche pas/); await enter(p, T.ep.toLowerCase().replace('-', '')); await p.waitForSelector('[data-n="1"]'); assert.equal(await hash(p), '#/setup');
  // Une page de jeu ne s'ouvre pas non plus sans code, et rien de l'enquête n'y est écrit.
  const q = await locked(errors, S.ep + '#/p/A01'); await q.waitForSelector('#acc'); assert.doesNotMatch(await q.textContent('#main'), /Merlevent est tombé/);
  assert.deepEqual(errors, []);
});

test('Invitation par QR code : l’invité entre d’abord son code, puis rejoint la partie', async () => {
  const errors = []; const host = await phone(browser, S.ep, errors, 'hôte'); await host.click('a[href="#/setup"]'); await host.click('[data-n="2"]'); await host.fill('#nm', 'Lina'); await host.click('#sf button.primary'); await host.waitForSelector('#rdy');
  await host.evaluate(() => { location.hash = '#/team'; }); await host.waitForSelector('#inv'); await host.click('#inv'); await host.waitForSelector('.qrbox svg'); await host.click('#cpy'); const inv = await host.evaluate(() => navigator.clipboard.readText());
  const p = await locked(errors, S.ep + inv.slice(inv.indexOf('#/'))); await p.waitForSelector('#acc'); await enter(p, T.ep); await p.waitForSelector('#jf'); assert.match(await p.textContent('#main'), /Invitation de Lina/); assert.deepEqual(errors, []);
});

test('Code maître : il ouvre tout ici, et celui déjà entré dans le jeu d’origine suffit', async () => {
  const errors = []; const p = await locked(errors, S.app); await enter(p, T.master.toLowerCase()); await p.waitForSelector('#ouvrir'); assert.equal(await reg(p), '{"all":1}'); assert.equal(await reg(p, 'ns-access-v1'), null);
  // Déjà débloqué par code maître dans « La Neuvième Source » : on lit ce registre, sans y toucher.
  const q = await locked(errors, S.root); await q.waitForSelector('#acc'); await enter(q, T.master); await q.waitForSelector('text=Créer une partie'); const was = await reg(q, 'ns-access-v1');
  await q.goto(S.app); await q.waitForSelector('#ouvrir'); await q.goto(S.ep); await q.waitForSelector('a[href="#/setup"]'); assert.equal(await reg(q, 'ns-access-v1'), was); assert.ok([null, '{}'].includes(await reg(q)), 'rien n’est recopié');
  // Un épisode débloqué dans le jeu d'origine n'ouvre pas la 3D ; la 3D débloquée n'ouvre pas le jeu d'origine.
  const r = await locked(errors, S.app, { init: { 'ns-access-v1': '{"1":1,"5":1}' } }); await r.waitForSelector('#acc'); await enter(r, T.ep); await r.waitForSelector('#ouvrir'); assert.equal(await reg(r, 'ns-access-v1'), '{"1":1,"5":1}');
  const u = await locked(errors, S.root, { init: { 'ns3d-access-v1': '{"all":1}' } }); await u.waitForSelector('#acc'); assert.deepEqual(errors, []);
});

// Le jeu d'origine et l'application 3D partagent le même site sans se toucher :
// parties, codes, mémoire, jeu hors ligne, invitations, fichiers publiés.
//   node --test 3d/tests/isolement.test.mjs
import { test, before, after } from 'node:test';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import { create as create0, signal as signal0 } from '../../tests/helpers.mjs';
import { assert, fs, path, ROOT, OUT3, DOCS, PILOT, T, serve3, launch, phone, go, text, state, create, signal, solved, look, tapEl, yes, settle, walkDir, sha } from './helpers.mjs';

let S, browser;
before(async () => { S = await serve3({ codes: true }); browser = await launch(); });
after(async () => { await browser.close(); await S.close(); });

const CINQ = 'hors-antenne/'; // une enquête à dossier imprimé, dont le code de test est T.other
// Une page du même site qui n'exécute aucun des deux jeux : on y relit le stockage du téléphone sans rien déranger.
const releve = async (p, mine) => { await p.goto(S.root + 'version.json'); return p.evaluate((m) => Object.fromEntries(Object.keys(localStorage).filter((k) => k !== 'test-init' && k.startsWith('ns3d-') === m).sort().map((k) => [k, localStorage.getItem(k)])), mine); };
const colle = async (p, id, t) => { await p.waitForSelector(`#${id}-txt`, { state: 'attached' }); await p.evaluate(([i, v]) => { document.querySelector(`#${i}-txt`).value = v; }, [id, t]); await tapEl(p, `#${id} [data-use]`); await p.waitForFunction((i) => { const f = document.querySelector(`#${i} [data-fb]`); return !f || f.textContent; }, id); return text(p, `#${id} [data-fb]`); };

test('Deux parties sur le même téléphone, une dans chaque jeu : aucune ne touche à l’autre', async () => {
  const errors = []; const p = await phone(browser, S.root + CINQ, errors, 'téléphone', { open: false, init: { 'ns-access-v1': '{"5":1}', 'ns-memory-v1': '{"ep3":{"t":1,"win":true}}' } });
  // Une partie commencée dans le jeu d'origine.
  await create0(p, 1, 'Camille'); await signal0(S.root + CINQ, [p]); await p.goto(S.root + CINQ + '#/p/A01'); await p.waitForSelector('.paper-wrap'); await p.goto(S.root + CINQ + '#/hub'); await p.waitForTimeout(300);
  const avant = await releve(p, false); assert.ok(Object.keys(avant).some((k) => /-game-v1$/.test(k)) && avant['ns-access-v1'] === '{"5":1}');
  // Une partie en 3D : code, scène, énigme, réglages, puis tout effacer.
  await p.goto(S.app); await p.waitForSelector('#acc'); await p.fill('#acc', T.ep); await p.click('#accf button'); await p.click('#ouvrir'); await create(p, 1, 'Camille'); await signal([p]);
  await go(p, '#/scene/atelier'); await look(p, 'the'); await solved(p, 'places'); assert.equal((await state(p)).solved.length, 1);
  await go(p, '#/settings'); await tapEl(p, '#reset'); await yes(p); await p.waitForFunction(() => !window.NS_APP.G.act);
  assert.deepEqual(await releve(p, false), avant, 'le jeu d’origine retrouve son stockage à l’octet près');
  // La partie d'origine reprend où elle en était ; le code de la 3D n'y ouvre rien.
  await p.goto(S.root + CINQ); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 1); await p.goto(S.root); await p.waitForSelector('#acc');
  // Et dans l'autre sens : effacer la partie d'origine laisse intacte une partie en 3D.
  await p.goto(S.ep); await create(p, 1, 'Camille'); await signal([p]); const jeu3 = await releve(p, true); assert.ok(jeu3[PILOT.storage + '-game-v1'].length > 100);
  await p.goto(S.root + CINQ + '#/settings'); await p.click('#reset'); await p.click('#yes'); await p.waitForFunction(() => !window.NS_APP.G.act);
  assert.deepEqual(await releve(p, true), jeu3, 'l’application 3D retrouve son stockage à l’octet près');
  assert.deepEqual(errors, []);
});

test('Hors ligne : chaque jeu rouvre sa propre page, quel que soit l’ordre des visites', async (t) => {
  const net = async (nom, ordre) => {
    const R = await serve3({ codes: true }); const errors = []; const p = await phone(browser, R.root + 'version.json', errors, nom, { sw: true, init: { 'ns-access-v1': '{"all":1}' } });
    const visite = { jeu: async () => { await p.goto(R.root); await tenu('/neuvieme-source/sw.js'); }, choix: async () => { await p.goto(R.app); await tenu('/3d/sw.js'); }, episode: async () => { await p.goto(R.ep); await tenu(`/3d/${PILOT.slug}/sw.js`); } };
    const tenu = (u) => p.waitForFunction((x) => navigator.serviceWorker.controller && navigator.serviceWorker.controller.scriptURL.endsWith(x), u, { timeout: 30000 });
    // Ce que le jeu d'origine garde sous sa propre adresse, et s'il a rangé des fichiers de la 3D.
    const garde = () => p.evaluate(async (root) => { const out = { page: '', intrus: [] }; for (const k of await caches.keys()) { if (!k.startsWith('neuvieme-source-')) continue; const c = await caches.open(k); const r = await c.match(root); out.page = r ? (await r.text()).includes('name="ns3d"') ? '3d' : 'origine' : 'vide'; out.intrus = (await c.keys()).map((q) => q.url).filter((q) => q.includes('/3d/')); } return out; }, R.root);
    for (const v of ordre) { await visite[v](); if (v !== 'jeu' && ordre.includes('jeu')) await p.waitForFunction(async (root) => { for (const k of await caches.keys()) if (k.startsWith('neuvieme-source-')) { const r = await (await caches.open(k)).match(root); if (r && (await r.text()).includes('name="ns3d"')) return false; } return true; }, R.root, { timeout: 5000, polling: 200 }); }
    assert.deepEqual(await garde(), { page: 'origine', intrus: [] }, 'le jeu d’origine garde sa page, et rien de la 3D');
    // Plus de réseau : les trois adresses s'ouvrent, chacune avec son jeu.
    R.down = true;
    await p.goto(R.root); await p.waitForSelector('#main a, #main button'); assert.deepEqual(await p.evaluate(() => [window.NS_DATA.meta.title, !!window.NS3D, !!document.querySelector('meta[name=ns3d]')]), ['La Neuvième Source', false, false]);
    await p.goto(R.app); await p.waitForSelector('.ep3'); await p.waitForFunction(() => window.NS3D.stage.ok && !window.NS3D.loading.size); assert.equal(await p.getAttribute('.ep3', 'data-lock'), 'open');
    await p.goto(R.ep); await create(p, 1, 'Camille'); await signal([p]); await go(p, '#/scene/atelier'); assert.match(await look(p, 'the'), /Deux tasses/); assert.equal(await p.evaluate(() => window.NS3D.stage.ok), true);
    await p.reload(); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 1); await settle(p); assert.deepEqual(errors, []); await p.context().close(); await R.close();
  };
  await Promise.all([['le jeu d’origine d’abord', ['jeu', 'choix', 'episode']], ['l’application 3D d’abord', ['choix', 'episode', 'jeu']], ['l’épisode tout de suite, puis retour', ['jeu', 'episode', 'jeu', 'choix']]].map(([nom, ordre]) => t.test(nom, () => net(nom, ordre))));
});

test('Invitations : celle d’un jeu n’ouvre jamais une partie dans l’autre', async () => {
  const errors = []; const copie = async (p) => { await p.waitForSelector('.qrbox svg', { state: 'attached' }); await tapEl(p, '#cpy'); await p.waitForTimeout(150); const l = await p.evaluate(() => navigator.clipboard.readText()); await tapEl(p, '[data-close]'); return l; };
  const a = await phone(browser, S.root + CINQ, errors, 'Nora', { init: { 'ns-access-v1': '{"all":1}' } }); await create0(a, 2, 'Nora'); await a.goto(S.root + CINQ + '#/team'); await a.click('#inv'); const origine = await copie(a); assert.match(origine, /\/hors-antenne\/#\/join\/NS1\./, 'le jeu d’origine invite comme avant');
  const b = await phone(browser, S.ep, errors, 'Camille', {}); await create(b, 2, 'Camille', 'A'); await go(b, '#/team'); await tapEl(b, '#inv'); const en3d = await copie(b); assert.match(en3d, /\/3d\/grandeur-nature\/#\/join\/NS3\./); assert.ok(!en3d.includes('NS1.'));
  for (const [r, id] of [['#/joinscan', 'js'], ['#/scan', 'sc']]) { await go(b, r); assert.match(await colle(b, id, origine), /jeu à dossier imprimé/); assert.equal((await state(b)).players, 1); }
  await a.goto(S.root + CINQ + '#/joinscan'); assert.match(await colle(a, 'js', en3d), /n’est pas une invitation/); assert.equal(await a.evaluate(() => Object.keys(window.NS_APP.G.players).length), 1);
  assert.deepEqual(errors, []);
});

test('Construire un jeu ne touche pas aux fichiers publiés de l’autre', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ns3d-iso-'));
  try {
    for (const f of ['src', 'episodes', 'case.json', 'access.json', 'episodes.json', 'package.json', '3d']) fs.cpSync(path.join(ROOT, f), path.join(tmp, f), { recursive: true, filter: (x) => !/access-codes\.local\.json$/.test(x) });
    fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(tmp, 'node_modules')); fs.cpSync(DOCS, path.join(tmp, 'docs'), { recursive: true });
    const img = (d, skip = null) => Object.fromEntries(walkDir(d).filter((f) => !skip || !path.relative(d, f).startsWith(skip)).map((f) => [path.relative(d, f), sha(fs.readFileSync(f))])); const docs = path.join(tmp, 'docs');
    // Le jeu d'origine se reconstruit : l'application 3D reste là, et son service worker ne la connaît pas.
    const a = img(path.join(docs, '3d')); assert.ok(Object.keys(a).length > 20); execFileSync(process.execPath, ['src/build/build.mjs'], { cwd: tmp, stdio: 'pipe' });
    assert.deepEqual(img(path.join(docs, '3d')), a, 'docs/3d intact'); assert.equal(fs.readFileSync(path.join(docs, 'sw.js'), 'utf8'), fs.readFileSync(path.join(DOCS, 'sw.js'), 'utf8'), 'le service worker du jeu d’origine est celui qui est publié'); assert.ok(!/3d\//.test(fs.readFileSync(path.join(docs, 'sw.js'), 'utf8')));
    // L'application 3D se reconstruit : rien d'autre que docs/3d n'est écrit, et le résultat est celui qui est publié.
    const b = img(docs, '3d' + path.sep); execFileSync(process.execPath, ['3d/src/build/build.mjs'], { cwd: tmp, stdio: 'pipe' });
    assert.deepEqual(img(docs, '3d' + path.sep), b, 'le reste de docs/ est intact'); assert.equal(fs.readFileSync(path.join(docs, '3d/version.json'), 'utf8'), fs.readFileSync(path.join(OUT3, 'version.json'), 'utf8'), 'docs/3d est à jour');
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

// Mises à jour de l'application 3D : une version neuve s'installe seule, la partie est conservée, et tout marche ensuite sans réseau.
//   node --test 3d/tests/mise-a-jour.test.mjs
import { test, before, after } from 'node:test';
import os from 'node:os';
import { assert, fs, path, OUT3, PILOT, serve3, launch, phone, go, text, create, signal, solved, look, settle, clean, walkDir, jusqua } from './helpers.mjs';

const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ns3d-maj-')); let S, browser;
before(async () => { fs.cpSync(OUT3, path.join(DIR, '3d'), { recursive: true }); S = await serve3({ dir: DIR }); browser = await launch(); });
after(async () => { await browser.close(); await S.close(); fs.rmSync(DIR, { recursive: true, force: true }); });

const enLigne = () => JSON.parse(fs.readFileSync(path.join(DIR, '3d/version.json'), 'utf8')).version;
// « Publier » : tous les fichiers portent le nouveau numéro, comme après une vraie construction.
const publie = (v) => { const old = enLigne(); let n = 0; for (const f of walkDir(path.join(DIR, '3d')).filter((x) => /\.(html|js|json)$/.test(x))) { const t = fs.readFileSync(f, 'utf8'); if (t.includes(old)) { fs.writeFileSync(f, t.replaceAll(old, v)); n++; } } assert.ok(n >= 7, 'fichiers qui portent la version : ' + n); };
const tenu = (p, u) => p.waitForFunction((x) => navigator.serviceWorker.controller && navigator.serviceWorker.controller.scriptURL.endsWith(x), u, { timeout: 30000 });
const caches3 = (p) => p.evaluate(async () => (await caches.keys()).sort());
// La nouvelle version a fini de remplacer l'ancienne : il ne reste que ses fichiers, et c'est elle qui répond.
// Si l'ancienne répondait encore à ce moment-là, le navigateur attend qu'elle se taise ; piloté par un test, il attendrait des minutes : on redemande donc le relais.
const installee = (p, k) => jusqua(p, async (x) => { const r = await navigator.serviceWorker.getRegistration(); if (r && r.waiting) r.waiting.postMessage('skipWaiting'); return (await caches.keys()).join() === x && !!r && !r.installing && !r.waiting && !!r.active && r.active.state === 'activated'; }, k);
const trouve = (p) => p.evaluate(() => Object.keys((window.NS_APP.G.finds || {}).atelier || {}));

test('Épisode : la nouvelle version arrive pendant qu’on observe la scène ; la partie reprend au même endroit, puis se joue sans réseau', async () => {
  const errors = []; const v1 = enLigne(), v2 = 'f00dcafe42', cache = `ns3d-${PILOT.slug}-`; const p = await phone(browser, S.ep, errors, 'Camille', { sw: true });
  await create(p, 1, 'Camille'); await signal([p]); await go(p, '#/scene/atelier'); await look(p, 'the'); assert.deepEqual(await trouve(p), ['the']); await tenu(p, `/${PILOT.slug}/sw.js`); assert.deepEqual(await caches3(p), [cache + v1]);
  publie(v2); await p.evaluate(() => { window.__avant = 1; window.dispatchEvent(new Event('online')); });
  await p.waitForSelector('#updbar:not([hidden])'); assert.match(await text(p, '#updbar'), /Nouvelle version .*f00dcaf.*Votre partie est conservée/); await clean(p);
  // Personne n'écrit : la page se recharge seule.
  await p.waitForFunction(() => window.__avant === undefined && window.NS_APP && window.NS_APP.G.act === 1 && window.NS_DATA.version === 'f00dcafe42', null, { timeout: 30000 }); await settle(p);
  assert.equal(await p.evaluate(() => location.hash), '#/scene/atelier'); assert.deepEqual(await trouve(p), ['the'], 'ce qui était trouvé le reste'); assert.equal(await p.evaluate(() => window.NS3D.stage.ok), true);
  assert.equal(await p.locator('#updbar:not([hidden])').count(), 0); await installee(p, cache + v2);
  await go(p, '#/settings'); assert.match(await text(p, '#main .vers'), /f00dcaf/);
  // Plus de réseau : tout est déjà sur le téléphone.
  S.down = true; await p.reload(); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.act === 1); await go(p, '#/scene/atelier'); assert.match(await look(p, 'marche'), /./); await solved(p, 'places');
  await p.reload(); await p.waitForFunction(() => window.NS_APP && window.NS_APP.G.solved && window.NS_APP.G.solved.places); await settle(p); assert.deepEqual((await trouve(p)).sort(), ['marche', 'the']); assert.equal(await p.locator('#updbar:not([hidden])').count(), 0);
  S.down = false; assert.deepEqual(errors, []); await p.context().close();
});

test('Écran de choix : la nouvelle version se charge seule, mais jamais pendant qu’on tape un code', async () => {
  const errors = []; const v = 'beefcafe07'; const p = await phone(browser, S.app, errors, 'Tom', { sw: true, open: false }); await p.waitForSelector('#acc'); await tenu(p, '/3d/sw.js'); await p.waitForTimeout(1800);
  publie(v); await p.fill('#acc', 'ESSAI'); await p.evaluate(() => { window.__avant = 1; document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(1200); assert.equal(await p.evaluate(() => window.__avant), 1, 'la page n’est pas rechargée sous les doigts'); assert.equal(await p.inputValue('#acc'), 'ESSAI', 'ce qui est tapé reste');
 
  await p.fill('#acc', ''); await p.evaluate(() => { document.activeElement.blur(); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForFunction(() => window.__avant === undefined && window.NS3D_LIST && window.NS3D_LIST.version === 'beefcafe07', null, { timeout: 20000 });
  await p.waitForFunction(() => /beefcaf/.test(document.querySelector('#liste').textContent)); await installee(p, 'ns3d-choix-' + v); assert.deepEqual(errors, []);
});

// Mise à jour en ligne : une nouvelle version publiée arrive sur le téléphone sans vider le cache,
// la partie en cours est conservée et le numéro de version affiché change.
//   node --test tests/update.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, ROOT, create, signal } from './helpers.mjs';

const PORT = 8139; const BASE = `http://localhost:${PORT}/`;
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'ns-upd-'));
let srv, browser;
before(async () => { fs.cpSync(path.join(ROOT, 'docs'), DIR, { recursive: true }); srv = await serve(PORT, DIR); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); fs.rmSync(DIR, { recursive: true, force: true }); });

// « Publier » une nouvelle version : tous les fichiers portent un nouveau numéro, comme après une vraie construction.
function publish(oldV, newV) {
  for (const f of ['index.html', 'data.js', 'sw.js', 'version.json']) {
    const p = path.join(DIR, f); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll(oldV, newV));
  }
}

test('Nouvelle version en ligne : installée seule, partie conservée, version visible', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('ns-rdv-off', '1'); localStorage.setItem('ns-access-v1', '{"all":1}'); });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(BASE);
  const v1 = JSON.parse(fs.readFileSync(path.join(DIR, 'version.json'), 'utf8')).version;
  await p.waitForSelector('#main .vers'); assert.match(await p.textContent('#main .vers'), new RegExp(v1.slice(0, 7)));
  await create(p, 1, 'Camille'); await signal(BASE, [p]);
  await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 10000 });
  // Hors mise à jour, la page est servie par le service worker (fonctionne hors ligne).
  const v2 = 'f00dcafe42';
  publish(v1, v2);
  await p.evaluate(() => { window.__avant = 1; window.dispatchEvent(new Event('online')); });
  await p.waitForSelector('#updbar:not([hidden])', { timeout: 10000 });
  assert.match(await p.textContent('#updbar'), /Nouvelle version .*f00dcaf/);
  // Rechargement automatique (personne n'écrit) : la nouvelle version tourne, la partie est toujours là.
  await p.waitForFunction(() => window.__avant === undefined && window.NS_APP && window.NS_APP.G.act, null, { timeout: 30000 });
  await p.evaluate(() => { location.hash = '#/settings'; }); await p.waitForSelector('#main .vers');
  assert.match(await p.textContent('#main .vers'), /f00dcaf/, 'nouvelle version affichée');
  assert.equal(await p.evaluate(() => window.__avant), undefined, 'la page a bien été rechargée');
  assert.match(await p.evaluate(() => document.querySelector('script[src^="app.js"]').src), /v=f00dcafe42/);
  assert.equal(await p.evaluate(() => window.NS_APP.G.act), 1, 'partie conservée');
  assert.equal(await p.locator('#updbar:not([hidden])').count(), 0, 'plus de bandeau une fois à jour');
  assert.deepEqual(errors, []);
});

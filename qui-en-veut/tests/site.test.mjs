// La page construite : elle correspond aux sources, marche sans réseau, et ne gêne pas le jeu d'enquête une fois publiée à côté.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { PUBLIE, construire } from '../construire.mjs';
import { DOCS, SITE, servir } from './serveur.mjs';

const lire = (f) => fs.readFileSync(path.join(SITE, f), 'utf8');
const jusqua = async (f, quoi) => { const fin = Date.now() + 20000; while (Date.now() < fin) { if (await f()) return; await new Promise((ok) => setTimeout(ok, 150)); } assert.fail(`jamais arrivé : ${quoi}`); };

for (const [nom, dossier] of [['site/', SITE], ['docs/qui-en-veut/', PUBLIE]]) test(`${nom} est exactement ce que donnent les sources`, async () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'qui-en-veut-')); await construire(d); assert.deepEqual(fs.readdirSync(dossier).sort(), fs.readdirSync(d).sort());
  for (const f of fs.readdirSync(d)) assert.ok(fs.readFileSync(path.join(d, f)).equals(fs.readFileSync(path.join(dossier, f))), `${f} n’est pas à jour : npm run build`); fs.rmSync(d, { recursive: true });
});
test('chaque fichier demandé existe et porte la même version', () => {
  const html = lire('index.html'); const version = html.match(/name="qui-en-veut" content="([0-9a-f]{10})"/)[1]; const demandes = [...html.matchAll(/(?:href|src)="([^"]+)"/g), ...lire('style.css').matchAll(/url\(["']?([^)"']+)["']?\)/g), ...lire('manifest.webmanifest').matchAll(/"src": "([^"]+)"/g)].map((m) => m[1]);
  assert.ok(demandes.length > 8); for (const u of demandes) { const [f, v] = u.split('?v='); assert.equal(v, version, u); assert.ok(fs.existsSync(path.join(SITE, f)), `${f} existe`); } for (const f of ['index.html', 'sw.js', 'style.css', 'manifest.webmanifest']) assert.ok(!/__[A-Z]+__/.test(lire(f)), f);
});
test('reconstruire le jeu d’enquête garde tous les jeux publiés à côté', () => {
  const [, liste = ''] = fs.readFileSync(path.join(DOCS, '..', 'src', 'build', 'build.mjs'), 'utf8').match(/^const APART = \[([^\]]*)\]/m) || [];
  for (const d of ['3d', 'mot-bidon', 'touge', 'cest-pour-ca', 'qui-en-veut']) { assert.ok(liste.includes(`'${d}'`), `« ${d} » doit rester dans la liste APART de src/build/build.mjs`); assert.ok(fs.existsSync(path.join(DOCS, d, 'index.html')), `docs/${d}/ est publié`); }
});
test('dans un navigateur : hors ligne, et sans prendre la place du jeu d’enquête', { timeout: 90000 }, async (t) => {
  const { chromium } = createRequire(import.meta.url)('playwright'); const site = await servir(); const nav = await chromium.launch(); t.after(async () => { await nav.close(); await site.arreter(); }); const contexte = await nav.newContext({ locale: 'fr-FR' }); const page = await contexte.newPage();
  await page.goto(site.racine); const enquete = await page.title(); assert.match(enquete, /Neuvième Source/); await jusqua(() => page.evaluate(() => !!navigator.serviceWorker.controller), 'le service worker du jeu d’enquête');
  const accueilRange = () => page.evaluate(async (r) => { const nom = (await caches.keys()).find((n) => n.startsWith('neuvieme-source-')); const x = nom && await (await caches.open(nom)).match(r); return x ? !(await x.text()).includes('name="qui-en-veut"') : false; }, site.racine); await jusqua(accueilRange, 'son accueil en cache');
  await page.goto(site.url); await page.waitForSelector('.accueil'); await page.waitForTimeout(2500); await jusqua(accueilRange, 'l’accueil du jeu d’enquête est rendu'); await jusqua(() => page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration('./'); return r?.scope.endsWith('/qui-en-veut/') && !!r.active; }), 'notre service worker');
  await contexte.setOffline(true); await page.goto(site.url); await page.getByRole('button', { name: 'Jouer' }).click(); await page.getByRole('button', { name: 'Distribuer les objets' }).click(); assert.match(await page.locator('h1').innerText(), /Joueur 1/); await page.goto(site.racine); assert.equal(await page.title(), enquete);
});

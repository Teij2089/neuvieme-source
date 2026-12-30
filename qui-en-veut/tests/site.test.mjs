// La page construite : elle correspond aux sources, marche sans réseau, et ne gêne pas le jeu d'enquête une fois publiée à côté.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { construire } from '../construire.mjs';
import { SITE, servir } from './serveur.mjs';

const lire = (f) => fs.readFileSync(path.join(SITE, f), 'utf8');
const jusqua = async (f, quoi) => { const fin = Date.now() + 20000; while (Date.now() < fin) { if (await f()) return; await new Promise((ok) => setTimeout(ok, 150)); } assert.fail(`jamais arrivé : ${quoi}`); };

test('site/ est exactement ce que donnent les sources', async () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'qui-en-veut-')); await construire(d); assert.deepEqual(fs.readdirSync(SITE).sort(), fs.readdirSync(d).sort());
  for (const f of fs.readdirSync(d)) assert.ok(fs.readFileSync(path.join(d, f)).equals(fs.readFileSync(path.join(SITE, f))), `${f} n’est pas à jour : npm run build`); fs.rmSync(d, { recursive: true });
});
test('chaque fichier demandé existe et porte la même version', () => {
  const html = lire('index.html'); const version = html.match(/name="qui-en-veut" content="([0-9a-f]{10})"/)[1]; const demandes = [...html.matchAll(/(?:href|src)="([^"]+)"/g), ...lire('style.css').matchAll(/url\(["']?([^)"']+)["']?\)/g), ...lire('manifest.webmanifest').matchAll(/"src": "([^"]+)"/g)].map((m) => m[1]);
  assert.ok(demandes.length > 8); for (const u of demandes) { const [f, v] = u.split('?v='); assert.equal(v, version, u); assert.ok(fs.existsSync(path.join(SITE, f)), `${f} existe`); } for (const f of ['index.html', 'sw.js', 'style.css', 'manifest.webmanifest']) assert.ok(!/__[A-Z]+__/.test(lire(f)), f);
});
test('dans un navigateur : hors ligne, et sans prendre la place du jeu d’enquête', { timeout: 90000 }, async (t) => {
  const { chromium } = createRequire(import.meta.url)('playwright'); const site = await servir(); const nav = await chromium.launch(); t.after(async () => { await nav.close(); await site.arreter(); }); const contexte = await nav.newContext({ locale: 'fr-FR' }); const page = await contexte.newPage();
  await page.goto(site.racine); const enquete = await page.title(); assert.match(enquete, /Neuvième Source/); await jusqua(() => page.evaluate(() => !!navigator.serviceWorker.controller), 'le service worker du jeu d’enquête');
  const accueilRange = () => page.evaluate(async (r) => { const nom = (await caches.keys()).find((n) => n.startsWith('neuvieme-source-')); const x = nom && await (await caches.open(nom)).match(r); return x ? !(await x.text()).includes('name="qui-en-veut"') : false; }, site.racine); await jusqua(accueilRange, 'son accueil en cache');
  await page.goto(site.url); await page.waitForSelector('.accueil'); await page.waitForTimeout(2500); await jusqua(accueilRange, 'l’accueil du jeu d’enquête est rendu'); await jusqua(() => page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration('./'); return r?.scope.endsWith('/qui-en-veut/') && !!r.active; }), 'notre service worker');
  await contexte.setOffline(true); await page.goto(site.url); await page.getByRole('button', { name: 'Jouer' }).click(); await page.getByRole('button', { name: 'Distribuer les objets' }).click(); assert.match(await page.locator('h1').innerText(), /Joueur 1/); await page.goto(site.racine); assert.equal(await page.title(), enquete);
});

// Le site publié : il correspond aux sources, il ne parle qu'à la base, et il ne gêne pas les autres jeux du dépôt.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { PUBLIE, acces, construire } from '../construire.mjs';
import { lireCartes } from '../outils/cartes.mjs';
import { codesEssai } from './codes.mjs';
import { lancerEmulateur } from './emulateur.mjs';
import { chromium } from './playwright.mjs';
import { DOCS, servir } from './serveur.mjs';
import { jusqua } from './table.mjs';

const lire = (f) => fs.readFileSync(path.join(PUBLIE, f), 'utf8');

test('docs/chef-de-rang/ est exactement ce que donnent les sources', async () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'chef-de-rang-')); await construire(d); assert.deepEqual(fs.readdirSync(PUBLIE).sort(), fs.readdirSync(d).sort());
  for (const f of fs.readdirSync(d)) assert.ok(fs.readFileSync(path.join(d, f)).equals(fs.readFileSync(path.join(PUBLIE, f))), `${f} n’est pas à jour : npm run build`); fs.rmSync(d, { recursive: true });
});
test('le jeu publié contient tout le paquet, et aucun code d’accès en clair', () => {
  const js = lire('app.js'); const { ingredients, menus } = lireCartes(); for (const c of [...ingredients, ...menus]) assert.ok(js.includes(c.nom), `${c.nom} est dans le jeu publié`);
  const { salt, iter, empreintes } = acces(); assert.equal(iter, 150000); assert.equal(empreintes.length, 2); for (const e of [salt, ...empreintes]) assert.ok(js.includes(e), 'les empreintes du code du jeu et du code maître'); for (const c of codesEssai().empreintes) assert.ok(!js.includes(c), 'pas les codes des tests');
  const secret = new URL('../access-codes.local.json', import.meta.url); if (fs.existsSync(secret)) { const [code] = Object.values(JSON.parse(fs.readFileSync(secret, 'utf8'))); for (const f of fs.readdirSync(PUBLIE)) assert.ok(!fs.readFileSync(path.join(PUBLIE, f), 'latin1').includes(code), `le code n’est pas dans ${f}`); }
});
test('chaque fichier demandé existe et porte la même version', () => {
  const html = lire('index.html'); const version = html.match(/name="chef-de-rang" content="([0-9a-f]{10})"/)[1]; const demandes = [...html.matchAll(/(?:href|src)="([^"]+)"/g), ...lire('style.css').matchAll(/url\(["']?([^)"']+)["']?\)/g), ...lire('manifest.webmanifest').matchAll(/"src": "([^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('data:'));
  assert.ok(demandes.length > 8); for (const u of demandes) { const [f, v] = u.split('?v='); assert.equal(v, version, u); assert.ok(fs.existsSync(path.join(PUBLIE, f)), `${f} existe`); } assert.ok(!/https?:\/\//.test(demandes.join(' ')), 'rien ne vient d’un autre site'); for (const f of ['index.html', 'sw.js', 'style.css', 'manifest.webmanifest']) assert.ok(!/__[A-Z]+__/.test(lire(f)), f);
});

test('reconstruire le jeu d’enquête garde le dossier publié du Chef de Rang', () => {
  const [, liste = ''] = fs.readFileSync(path.join(DOCS, '..', 'src', 'build', 'build.mjs'), 'utf8').match(/^const APART = \[([^\]]*)\]/m) || [];
  assert.ok(liste.includes("'chef-de-rang'"), 'src/build/build.mjs vide docs/ : « chef-de-rang » doit rester dans sa liste APART');
});

test('dans un navigateur : cohabitation avec le jeu d’enquête et le jeu 3D', { timeout: 100000 }, async (t) => {
  const [base, site, nav] = await Promise.all([lancerEmulateur(), servir({ racine: DOCS }), chromium.launch()]); t.after(async () => { await nav.close(); await Promise.all([site.arreter(), base.arreter()]); }); const racine = site.url.replace('chef-de-rang/', '');
  const ouvrir = (c) => c.addInitScript(() => localStorage.setItem('chefderang-acces', '1')); // un téléphone qui a déjà entré le code : les tests ne connaissent pas le vrai
  const contexte = await nav.newContext({ locale: 'fr-FR' }); await ouvrir(contexte); const page = await contexte.newPage(); const dehors = []; page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== new URL(site.url).origin) dehors.push(u.host + u.pathname); });
  const range = () => page.evaluate(async (r) => { const [nom] = (await caches.keys()).filter((n) => n.startsWith('neuvieme-source-')); const x = nom && await (await caches.open(nom)).match(r); return x ? (await x.text()).slice(0, 3000) : null; }, racine);

  await t.test('après une visite au jeu d’enquête, Le Chef de Rang s’ouvre et lui rend son accueil', async () => {
    await page.goto(racine); await page.evaluate(() => navigator.serviceWorker.ready); await jusqua(() => page.evaluate(() => !!navigator.serviceWorker.controller), 'le service worker du jeu d’enquête est en place', 20000); await jusqua(range, 'son cache', 20000); const avant = await range();
    await page.goto(`${site.url}?emulateur=${base.port}`); await page.waitForSelector('.accueil'); await jusqua(async () => { const x = await range(); return x && !x.includes('name="chef-de-rang"'); }, 'l’accueil du jeu d’enquête est rendu', 14000); assert.equal(await range(), avant);
    await jusqua(() => page.evaluate(async () => (await navigator.serviceWorker.getRegistration('./')).scope.endsWith('/chef-de-rang/')), 'notre service worker ne couvre que chef-de-rang/'); const noms = await page.evaluate(() => caches.keys()); assert.ok(noms.some((n) => n.startsWith('chef-de-rang-'))); assert.ok(noms.some((n) => n.startsWith('neuvieme-source-')), 'le cache du jeu d’enquête est toujours là');
  });
  await t.test('l’adresse tapée sans la barre finale mène au jeu, même chez qui a déjà le jeu d’enquête', async () => {
    const autre = await nav.newContext({ locale: 'fr-FR' }); const p = await autre.newPage(); await p.goto(racine + 'chef-de-rang'); await p.waitForSelector('#acces'); assert.equal(p.url(), site.url); await autre.close();
    const joueur = await nav.newContext({ locale: 'fr-FR' }); const q = await joueur.newPage(); await q.goto(racine); await jusqua(() => q.evaluate(() => !!navigator.serviceWorker.controller), 'le service worker du jeu d’enquête est en place', 20000); await q.goto(racine + 'chef-de-rang'); await q.waitForSelector('#acces'); assert.equal(q.url(), site.url); await joueur.close();
  });
  await t.test('les deux autres jeux s’ouvrent toujours, même hors ligne pour le jeu d’enquête', async () => {
    const titre = async (u) => { await page.goto(u); return page.title(); }; const enquete = await titre(racine); assert.match(enquete, /Neuvième Source/); await page.goto(site.url); await page.waitForSelector('.accueil');
    await contexte.setOffline(true); try { assert.equal(await titre(racine), enquete, 'hors ligne, le jeu d’enquête retrouve son accueil'); await page.goto(site.url); await page.waitForSelector('.accueil'); } finally { await contexte.setOffline(false); } // et l'accueil du Chef de Rang s'affiche aussi
    assert.match(await titre(racine + '3d/'), /Sous tous les angles/);
  });
  await t.test('Le Chef de Rang ne parle à personne d’autre que sa base', async () => {
    dehors.length = 0; await page.goto(`${site.url}?emulateur=${base.port}`); await page.getByRole('button', { name: 'Créer une partie' }).click(); await page.fill('#pseudo', 'Léa'); await page.getByRole('button', { name: 'Créer la salle' }).click(); await page.waitForSelector('.salon'); assert.deepEqual([...new Set(dehors)].filter((u) => !u.startsWith(`127.0.0.1:${base.port}/`)), []); assert.ok(dehors.every((u) => !/\.json$/.test(u) || u.includes('/chefderang/')));
    assert.deepEqual(Object.keys(await base.lire('')), ['chefderang'], 'dans la base, rien en dehors de chefderang/');
  });
  await t.test('sans base prête, le jeu dit quoi faire', async () => {
    const panne = await nav.newContext({ locale: 'fr-FR', serviceWorkers: 'block' }); await ouvrir(panne); const p = await panne.newPage(); let statut = 404; await p.route(/firebasedatabase\.app|firebaseio\.com/, (r) => r.fulfill({ status: statut, body: 'null' }));
    for (const [s, mots] of [[404, /est introuvable/], [401, /ses règles n’autorisent pas encore/]]) { statut = s; await p.goto(site.url); await p.getByRole('button', { name: 'Créer une partie' }).click(); await p.fill('#pseudo', 'Léa'); await p.getByRole('button', { name: 'Créer la salle' }).click(); await p.waitForSelector('.panne'); assert.match(await p.innerText('body'), mots); assert.equal(await p.getByRole('link', { name: 'chef-de-rang/README.md' }).getAttribute('href'), 'https://github.com/Teij2089/neuvieme-source/blob/main/chef-de-rang/README.md'); if (process.env.VUES) await p.screenshot({ path: `${process.env.VUES}/panne-${s}.png` }); }
    await p.unroute(/firebasedatabase\.app|firebaseio\.com/); await p.route(/firebasedatabase\.app|firebaseio\.com/, (r) => r.abort()); await p.goto(site.url); await p.getByRole('button', { name: 'Créer une partie' }).click(); await p.fill('#pseudo', 'Léa'); await p.getByRole('button', { name: 'Créer la salle' }).click(); await jusqua(async () => /Pas de connexion au jeu/.test(await p.innerText('body')), 'pas de réseau');
    // Une adresse qui répond, mais sans l'autorisation (CORS) que les navigateurs exigent : ce n'est pas une panne de réseau. (Playwright l'ajoute à ses fausses réponses : il faut un vrai serveur.)
    const sourd = http.createServer((q, r) => { r.writeHead(404).end('null'); }).listen(0, '127.0.0.1'); await new Promise((ok) => sourd.once('listening', ok));
    await p.goto(`${site.url}?emulateur=${sourd.address().port}`); await p.getByRole('button', { name: 'Créer une partie' }).click(); await p.fill('#pseudo', 'Léa'); await p.getByRole('button', { name: 'Créer la salle' }).click(); await p.waitForSelector('.panne', { timeout: 20000 }); assert.match(await p.innerText('body'), /est introuvable/);
    sourd.closeAllConnections(); sourd.close(); await panne.close();
  });
});

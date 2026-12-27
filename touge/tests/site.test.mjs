// Le site publié : il correspond aux sources, l'accueil du site y mène, et il ne gêne pas les autres jeux du dépôt.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { PUBLIE, construire } from '../construire.mjs';
import { lancerEmulateur } from './emulateur.mjs';
import { DOCS, servir } from './serveur.mjs';
import { jusqua } from './table.mjs';
import { navigateur } from './telephones.mjs';

const lire = (f) => fs.readFileSync(path.join(PUBLIE, f), 'utf8'); const page0 = () => fs.readFileSync(path.join(DOCS, 'index.html'), 'utf8');

test('docs/touge/ est exactement ce que donnent les sources', async () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'touge-')); await construire(d); assert.deepEqual(fs.readdirSync(PUBLIE).sort(), fs.readdirSync(d).sort());
  for (const f of fs.readdirSync(d)) assert.ok(fs.readFileSync(path.join(d, f)).equals(fs.readFileSync(path.join(PUBLIE, f))), `${f} n’est pas à jour : npm run build`); fs.rmSync(d, { recursive: true });
});
test('chaque fichier demandé existe et porte la même version', () => {
  const html = lire('index.html'); const version = html.match(/name="touge" content="([0-9a-f]{10})"/)[1]; const demandes = [...html.matchAll(/(?:href|src)="([^"]+)"/g), ...lire('style.css').matchAll(/url\(["']?([^)"']+)["']?\)/g), ...lire('manifest.webmanifest').matchAll(/"src": "([^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('data:'));
  assert.ok(demandes.length > 8); for (const u of demandes) { const [f, v] = u.split('?v='); assert.equal(v, version, u); assert.ok(fs.existsSync(path.join(PUBLIE, f)), `${f} existe`); } assert.ok(!/https?:\/\//.test(demandes.join(' ')), 'rien ne vient d’un autre site'); for (const f of ['index.html', 'sw.js', 'style.css', 'manifest.webmanifest']) assert.ok(!/__[A-Z]+__/.test(lire(f)), f);
  assert.ok(!/<audio|new Audio|AudioContext/.test(lire('app.js')), 'aucun son');
});
test('reconstruire le jeu d’enquête garde le dossier de Touge et le lien de l’accueil', () => {
  const source = fs.readFileSync(path.join(DOCS, '..', 'src', 'build', 'build.mjs'), 'utf8'); const [, liste = ''] = source.match(/^const APART = \[([^\]]*)\]/m) || []; for (const d of ['touge', 'mot-bidon', '3d']) { assert.ok(liste.includes(`'${d}'`), `« ${d} » doit rester dans la liste APART de src/build/build.mjs`); assert.ok(fs.existsSync(path.join(DOCS, d, 'index.html')), `docs/${d}/ est publié`); }
  const bloc = page0().match(/<template id="touge">[^]*?<\/script>\n/)?.[0]; assert.ok(bloc?.includes('href="touge/"'), 'le lien est dans docs/index.html'); assert.ok(source.includes(bloc), 'et le constructeur du site écrit exactement le même');
});

test('dans un navigateur', { concurrency: 2, timeout: 100000 }, async (t) => {
  const [base, site, nav] = await Promise.all([lancerEmulateur(), servir({ racine: DOCS }), navigateur()]); t.after(async () => { await nav.close(); await Promise.all([site.arreter(), base.arreter()]); }); const racine = site.accueil; const essais = [];
  const ouvrir = async (plus = {}) => { const c = await nav.newContext({ locale: 'fr-FR', viewport: { width: 390, height: 664 }, ...plus }); const p = await c.newPage(); p.setDefaultTimeout(15000); return [c, p]; };

  essais.push(t.test('l’accueil du site mène à Touge, et toutes les enquêtes y sont encore', async () => {
    for (const cle of [null, '{"all":1}']) {
      const [c, p] = await ouvrir({ serviceWorkers: 'block' }); const erreurs = []; p.on('pageerror', (e) => erreurs.push(String(e))); await c.addInitScript((k) => { localStorage.setItem('ns-rdv-off', '1'); if (k) localStorage.setItem('ns-access-v1', k); }, cle); await p.goto(racine); await p.waitForSelector('.episodes');
      const lien = p.locator('#main a[href="touge/"]'); assert.equal(await lien.count(), 1); const dossiers = await p.locator('.episodes a.item').evaluateAll((l) => l.map((a) => a.getAttribute('href'))); assert.ok(dossiers.length >= 16); for (const d of dossiers) assert.ok(fs.existsSync(path.join(DOCS, d, 'index.html')), d);
      await p.evaluate(() => { location.hash = '#/rules'; }); await p.evaluate(() => { location.hash = '#/'; }); await p.waitForSelector('.episodes'); assert.equal(await lien.count(), 1, 'toujours un seul lien au retour'); await lien.click(); await p.waitForSelector('.accueil'); assert.equal(p.url(), site.url); assert.deepEqual(erreurs, []); await c.close();
    }
    for (const d of fs.readdirSync(DOCS)) if (fs.existsSync(path.join(DOCS, d, 'index.html')) && d !== 'touge') assert.ok(!fs.readFileSync(path.join(DOCS, d, 'index.html'), 'utf8').includes('touge'), `docs/${d}/ n’a pas changé`);
  }));
  essais.push(t.test('après une visite aux autres jeux, chacun garde son accueil et son cache', async () => {
    const [c, p] = await ouvrir(); const range = () => p.evaluate(async (r) => { const [nom] = (await caches.keys()).filter((n) => n.startsWith('neuvieme-source-')); const x = nom && await (await caches.open(nom)).match(r); return x ? (await x.text()).slice(0, 3000) : null; }, racine);
    await p.goto(racine); await p.evaluate(() => navigator.serviceWorker.ready); await jusqua(() => p.evaluate(() => !!navigator.serviceWorker.controller), 'le service worker du jeu d’enquête est en place', 20000); await jusqua(range, 'son cache', 20000); const avant = await range(); const titre = await p.title();
    await p.goto(site.url); await p.waitForSelector('.accueil'); await jusqua(async () => { const x = await range(); return x && !x.includes('name="touge"'); }, 'l’accueil du jeu d’enquête est rendu', 14000); assert.equal(await range(), avant);
    await jusqua(() => p.evaluate(async () => (await navigator.serviceWorker.getRegistration('./')).scope.endsWith('/touge/')), 'notre service worker ne couvre que touge/'); await p.goto(racine + 'mot-bidon/'); await p.waitForSelector('.accueil'); assert.match(await p.title(), /Mot Bidon/);
    await p.goto(site.url); await p.waitForSelector('.accueil'); await jusqua(() => p.evaluate(async () => (await caches.keys()).some((n) => n.startsWith('touge-'))), 'notre cache'); await jusqua(() => p.evaluate(async () => { const l = await caches.keys(); return ['neuvieme-source-', 'mot-bidon-', 'touge-'].every((d) => l.some((n) => n.startsWith(d))); }), 'les trois caches cohabitent');
    // Sans réseau : l'enquête retrouve son accueil, et Touge se joue en solo.
    await jusqua(() => p.evaluate(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/touge/sw.js')), 'notre service worker répond'); await c.setOffline(true); await p.goto(racine); assert.equal(await p.title(), titre); await p.goto(site.url); await p.getByRole('button', { name: 'Solo' }).click(); for (const n of ['Choisir ma voiture', 'Prendre celle-ci', 'Continuer', 'Au départ']) await p.getByRole('button', { name: n }).click(); await p.waitForSelector('.allures'); await c.setOffline(false); await c.close();
  }));
  essais.push(t.test('l’adresse sans la barre finale mène au jeu, même chez qui a déjà le jeu d’enquête', async () => {
    const [c, p] = await ouvrir(); await p.goto(racine + 'touge'); await p.waitForSelector('.accueil'); assert.equal(p.url(), site.url); await c.close();
    const [d, q] = await ouvrir(); await q.goto(racine); await jusqua(() => q.evaluate(() => !!navigator.serviceWorker.controller), 'le service worker du jeu d’enquête', 20000); await q.goto(racine + 'touge'); await q.waitForSelector('.accueil'); assert.equal(q.url(), site.url); await d.close();
  }));
  essais.push(t.test('Touge ne parle à personne d’autre que sa base', async () => {
    const [c, p] = await ouvrir({ serviceWorkers: 'block' }); const dehors = []; p.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== new URL(site.url).origin) dehors.push(u.host + u.pathname); }); p.on('websocket', (w) => dehors.push(new URL(w.url()).host + '/'));
    await p.goto(`${site.url}?emulateur=${base.port}`); await p.getByRole('button', { name: 'Créer une partie' }).click(); assert.deepEqual(dehors, [], 'rien avant de jouer à plusieurs'); await p.fill('#pseudo', 'Léa'); for (const n of ['Choisir ma voiture', 'Prendre celle-ci', 'Continuer', 'Créer la partie']) await p.getByRole('button', { name: n }).click(); await p.waitForSelector('.salon');
    assert.ok(dehors.length > 0); assert.deepEqual([...new Set(dehors)].filter((u) => !u.startsWith(`127.0.0.1:${base.port}/`)), []); assert.deepEqual(Object.keys(await base.lire('')), ['touge'], 'dans la base, rien en dehors de touge/'); await c.close();
  }));
  essais.push(t.test('une nouvelle version arrive dès l’ouverture suivante', async () => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'touge-maj-')); fs.cpSync(PUBLIE, path.join(d, 'touge'), { recursive: true }); const s = await servir({ racine: d }); const [c, p] = await ouvrir();
    try {
      const version = lire('index.html').match(/name="touge" content="([0-9a-f]{10})"/)[1]; await p.goto(s.url); await jusqua(() => p.evaluate(() => navigator.serviceWorker.controller?.scriptURL), 'le service worker'); await p.reload(); await p.waitForSelector('.accueil');
      for (const f of ['index.html', 'style.css', 'sw.js', 'manifest.webmanifest']) fs.writeFileSync(path.join(d, 'touge', f), lire(f).replaceAll(version, 'abcdef0123')); fs.writeFileSync(path.join(d, 'touge', 'app.js'), lire('app.js') + ';document.documentElement.dataset.neuf="oui"');
      await p.reload(); await p.waitForSelector('.accueil'); assert.equal(await p.evaluate(() => document.documentElement.dataset.neuf), 'oui', 'le nouveau code tourne'); await jusqua(() => p.evaluate(async () => (await caches.keys()).join() === 'touge-abcdef0123'), 'l’ancienne copie est effacée');
    } finally { await c.close(); await s.arreter(); fs.rmSync(d, { recursive: true, force: true }); }
  }));
  await Promise.all(essais);
});

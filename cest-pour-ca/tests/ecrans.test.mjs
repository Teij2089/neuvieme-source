// De vraies parties dans un navigateur, sur des écrans de téléphone. VUES=dossier garde une photo de chaque écran.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import test, { describe } from 'node:test';
import { servir } from './serveur.mjs';

const { chromium } = createRequire(import.meta.url)('playwright'); const CARTES = JSON.parse(fs.readFileSync(new URL('../cartes.json', import.meta.url)));
const site = await servir(); const nav = await chromium.launch(); test.after(async () => { await nav.close(); await site.arreter(); });

async function telephone(largeur, hauteur) {
  const contexte = await nav.newContext({ viewport: { width: largeur, height: hauteur }, isMobile: largeur < 700, hasTouch: largeur < 700, locale: 'fr-FR', reducedMotion: 'reduce' }); const page = await contexte.newPage(); page.setDefaultTimeout(6000); const pannes = []; const dehors = [];
  page.on('pageerror', (e) => pannes.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') pannes.push(m.text()); }); page.on('request', (r) => { if (!r.url().startsWith(site.racine)) dehors.push(r.url()); });
  await page.goto(site.url); await page.evaluate(() => document.fonts.ready);
  const bouton = (nom) => page.getByRole('button', { name: nom }); const titre = () => page.locator('h1').innerText(); const partie = () => page.evaluate(() => JSON.parse(localStorage.getItem('cestpourca-partie')));
  // Rien ne dépasse, aucun texte n'est coupé, les boutons sont assez gros.
  const vue = async (nom) => {
    const pb = await page.evaluate(() => { const l = document.documentElement; const r = l.scrollWidth > l.clientWidth ? ['défile de côté'] : []; for (const e of document.querySelectorAll('h1, h1 .grand, h2, .texte, .nom, .bouton, .aide')) if (e.scrollWidth > e.clientWidth + 1) r.push(`« ${e.textContent} » dépasse`); for (const e of document.querySelectorAll('.nom, h1')) { if (/W{5}/.test(e.textContent)) continue; e.style.overflowWrap = 'normal'; if (e.scrollWidth > e.clientWidth + 1) r.push(`« ${e.textContent} » est coupé en plein mot`); e.style.overflowWrap = ''; } for (const e of document.querySelectorAll('button')) { const b = e.getBoundingClientRect(); if (b.height < 48 || b.width < 48) r.push(`« ${e.textContent || e.ariaLabel} » est trop petit`); } return r; });
    if (process.env.VUES) await page.screenshot({ path: `${process.env.VUES}/${nom}-${largeur}.png` }); assert.deepEqual(pb, [], `${nom} en ${largeur}`);
  };
  const inscrire = async (noms) => { await page.locator('.nombres label').getByText(String(noms.length), { exact: true }).click(); for (const [i, n] of noms.entries()) await page.fill(`#prenom-${i}`, n); };
  const detours = async (n) => { for (let i = 0; i < n; i++) { await bouton('Voir mon détour').click(); await bouton('Lancer les 30 secondes').click(); await bouton('J’ai ma phrase').click(); } };
  // choisir(prénom du votant, prénoms possibles) → les deux noms à toucher
  const voter = async (n, choisir) => { for (let i = 0; i < n; i++) { const qui = await page.locator('h1 b').innerText(); await bouton('Voter').click(); const l = await page.locator('.donner .nom').allInnerTexts(); assert.ok(!l.includes(qui), 'son propre nom est absent'); for (const c of choisir(qui, l)) await page.getByRole('button', { name: new RegExp(`^Donner un jeton à ${c}(,|$)`) }).click(); await bouton('Valider mon vote').click(); } };
  return { contexte, page, pannes, dehors, bouton, titre, partie, vue, inscrire, detours, voter };
}

describe('sur des téléphones simulés', { concurrency: 3 }, () => {
for (const [l, h] of [[320, 568], [390, 844], [1280, 720]]) test(`une partie entière avec départage, en ${l} × ${h}`, { timeout: 120000 }, async () => {
  const noms = ['Anne-Charlotte', 'Constantinople', 'Léa']; const t = await telephone(l, h); const { page, bouton, vue } = t; await vue('01-accueil');
  await bouton('Lire les règles').click(); await vue('02-regles'); await page.waitForTimeout(100); await page.keyboard.press('Escape'); await page.locator('.feuille').waitFor({ state: 'detached' }); await t.inscrire(noms); await bouton('Commencer la partie').click();
  const ordres = [];
  for (let m = 1; m <= 5; m++) {
    assert.match(await page.locator('.barre').innerText(), new RegExp(`Manche ${m} sur 5`)); assert.ok(CARTES.situations.includes(await page.locator('.situation .texte').innerText())); const chef = (await page.locator('.ligne .nom').innerText()).split('\n')[0].trim(); assert.equal(chef, noms[(m - 1) % 3]); if (m === 1) await vue('03-situation'); await bouton('Distribuer').click();
    if (m === 1) { await vue('04-passe'); assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgba(0, 0, 0, 0)', 'la page laisse voir la couleur du joueur'); assert.equal(await page.locator('.detour').count(), 0, 'rien de secret avant le tap'); await bouton('Voir mon détour').click(); assert.ok(CARTES.detours.includes(await page.locator('.detour .texte').innerText())); await vue('05-detour'); await bouton('Lancer').click(); await vue('06-minuteur'); await bouton('J’ai ma phrase').click(); await t.detours(2); } else await t.detours(3);
    ordres.push((await page.locator('.liste .nom').allInnerTexts()).map((x) => x.split('\n')[0].trim())); assert.equal(ordres.at(-1)[0], chef, 'le chef parle en premier'); if (m === 1) { await vue('07-lecture'); await page.locator('.revoir').first().click(); assert.equal(await page.locator('.feuille .detour').count(), 0); await bouton('Revoir mon détour').click(); await vue('08-oubli'); await bouton('Cacher mon détour').click(); await bouton('Mémo').click(); await vue('09-memo'); await bouton('Compris').click(); }
    await bouton('au vote').click();
    if (m === 1) { await vue('10-passe-vote'); await bouton('Voter').click(); assert.ok(await bouton('Valider').isDisabled()); await page.locator('.donner').first().click(); await page.locator('.donner').first().click(); assert.ok(await page.locator('.donner').first().isDisabled()); await vue('11-vote'); await page.getByRole('button', { name: /Reprendre un jeton/ }).click(); assert.ok(await bouton('Valider').isDisabled()); await page.locator('.donner').nth(1).click(); await bouton('Valider').click(); await t.voter(2, (_, c) => c); } else await t.voter(3, (_, c) => c); // un jeton à chacun des deux autres : égalité parfaite
    if (m < 5) { assert.deepEqual(await page.locator('.total').allInnerTexts().then((x) => x.map((y) => parseInt(y, 10))), [2 * m, 2 * m, 2 * m]); if (m === 1) await vue('12-scores'); await bouton(`Manche ${m + 1}`).click(); }
  }
  assert.match(await t.titre(), /Égalité/); await vue('13-egalite'); await bouton('départage').click(); assert.match(await page.locator('.barre').innerText(), /Départage/); await vue('14-departage'); await bouton('Distribuer').click(); await t.detours(3); await bouton('au vote').click();
  await t.voter(3, (qui, c) => (qui === noms[0] ? [c[0], c[0]] : [noms[0], noms[0]])); assert.match(await t.titre(), /Anne-Charlotte\s+gagne la partie/); await vue('15-victoire');
  await bouton('Rejouer ensemble').click(); assert.match(await page.locator('.barre').innerText(), /Manche 1 sur 5/); assert.deepEqual((await t.partie()).points, [0, 0, 0]); assert.deepEqual(t.pannes, []); assert.deepEqual(t.dehors, [], 'le jeu ne parle à aucun autre site'); await t.contexte.close();
});

test('le minuteur va au bout de ses 30 secondes et sonne', { timeout: 60000 }, async () => {
  const t = await telephone(390, 844); const { page, bouton } = t; await page.evaluate(() => { window.notes = 0; const s = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function (...a) { window.notes++; return s.apply(this, a); }; });
  await bouton('Commencer').click(); await bouton('Distribuer').click(); await bouton('Voir mon détour').click(); assert.equal((await t.partie()).fin, null, 'il ne démarre pas tout seul'); await bouton('Lancer').click(); const debut = Date.now(); await page.waitForTimeout(15000); await t.vue('16-mi-temps');
  await page.getByText('Temps écoulé').waitFor({ timeout: 20000 }); const duree = Date.now() - debut; assert.ok(duree > 29000 && duree < 32000, `${duree} ms`); assert.equal(await page.evaluate(() => window.notes), 3); await t.vue('17-temps-ecoule'); await bouton('Cacher mon détour').click(); assert.match(await t.titre(), /Joueur 2/); await t.contexte.close();
});

test('dix joueurs, prénoms en double, double tap, coupure et reprise', { timeout: 90000 }, async () => {
  const noms = ['Léa', 'Tom', 'Zoé', 'Papi Jacques', 'Mamie', 'Hugo', 'Inès', 'Karim', 'Léa', 'WWWWWWWWWWWWWW']; const t = await telephone(360, 640); const { page, bouton, vue } = t;
  await t.inscrire(noms); await bouton('Commencer').click(); assert.match(await page.locator('.erreur').innerText(), /deux « Léa »/); await page.fill('#prenom-8', 'Léa B.'); await bouton('Commencer').click(); await bouton('Distribuer').click(); await bouton('Voir mon détour').click(); await bouton('Lancer').click();
  await bouton('J’ai ma phrase').isEnabled(); await page.waitForTimeout(500); const b = await bouton('J’ai ma phrase').boundingBox(); await page.mouse.dblclick(b.x + b.width / 2, b.y + b.height / 2, { delay: 40 }); await page.waitForTimeout(100); assert.equal(await page.locator('.detour').count(), 0, 'un double tap n’ouvre pas la carte du suivant'); assert.match(await t.titre(), /Tom/);
  await bouton('Voir mon détour').click(); const carte = await page.locator('.detour .texte').innerText(); await page.reload(); await bouton('Reprendre la partie').click(); assert.match(await t.titre(), /Tom/); assert.equal(await page.locator('.detour').count(), 0); await bouton('Voir mon détour').click(); assert.equal(await page.locator('.detour .texte').innerText(), carte, 'même carte après la coupure'); await bouton('Lancer').click(); await bouton('J’ai ma phrase').click();
  await t.detours(8); await vue('18-lecture-dix'); await bouton('au vote').click(); await vue('18b-passe-long'); await t.voter(10, (_, c) => [c[0], c.at(-1)]); await vue('19-scores-dix'); assert.equal((await t.partie()).points.reduce((x, y) => x + y), 20);
  await bouton('Quitter la partie').click(); await page.getByRole('dialog').getByRole('button', { name: 'Quitter', exact: true }).click(); await vue('20-reprise'); assert.equal(await page.inputValue('#prenom-3'), 'Papi Jacques', 'les prénoms sont gardés'); assert.deepEqual(t.pannes, []); await t.contexte.close();
});

test('toutes les cartes tiennent sur le plus petit écran', { timeout: 60000 }, async () => {
  const t = await telephone(320, 568); await t.bouton('Commencer').click(); await t.bouton('Distribuer').click(); await t.bouton('Voir mon détour').click(); const long = [...CARTES.situations].sort((a, b) => b.length - a.length)[0];
  const trop = await t.page.evaluate(([l, s]) => { document.querySelector('.situation .texte').textContent = s; const e = document.querySelector('.detour .texte'); const pied = document.querySelector('footer .bouton'); return l.filter((d) => { e.textContent = d; return e.scrollWidth > e.clientWidth || e.getBoundingClientRect().bottom > pied.getBoundingClientRect().top; }); }, [CARTES.detours, long]);
  assert.deepEqual(trop, []); await t.contexte.close();
});
});

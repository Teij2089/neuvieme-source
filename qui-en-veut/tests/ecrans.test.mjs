// De vraies parties dans un navigateur, sur des écrans de téléphone. VUES=dossier garde une photo de chaque écran.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import test, { describe } from 'node:test';
import { pathToFileURL } from 'node:url';
import { SITE, servir } from './serveur.mjs';

const { chromium } = createRequire(import.meta.url)('playwright'); const CARTES = JSON.parse(fs.readFileSync(new URL('../cartes.json', import.meta.url)));
const site = await servir(); const nav = await chromium.launch(); test.after(async () => { await nav.close(); await site.arreter(); });

async function telephone(largeur, hauteur, url = site.url) {
  const contexte = await nav.newContext({ viewport: { width: largeur, height: hauteur }, isMobile: largeur < 700, hasTouch: largeur < 700, locale: 'fr-FR', reducedMotion: 'reduce' }); const page = await contexte.newPage(); page.setDefaultTimeout(6000); const pannes = []; const dehors = [];
  page.on('pageerror', (e) => pannes.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') pannes.push(m.text()); }); page.on('request', (r) => { if (!r.url().startsWith(url)) dehors.push(r.url()); });
  await page.goto(url); await page.evaluate(() => document.fonts.ready);
  const bouton = (nom) => page.getByRole('button', { name: nom }); 
  // Les boutons attendent un instant avant de répondre (voir Avancer) : on guette ce moment image par image, sans perdre de temps.
  const prets = () => page.waitForFunction(() => ![...document.querySelectorAll('.bouton:disabled')].some((b) => !b.classList.contains('inactif'))); const toucher = async (nom) => { await prets(); await page.getByRole('button', { name: nom, exact: true }).click(); };
  const titre = async () => (await page.locator('h1').innerText()).replace(/\s+/g, ' '); const partie = () => page.evaluate(() => JSON.parse(localStorage.getItem('quienveut-partie'))); const objets = () => page.locator('.objet .texte').allInnerTexts();
  // Rien ne dépasse, aucun texte n'est coupé, les boutons sont assez gros.
  const vue = async (nom) => {
    if (process.env.VUES) await page.screenshot({ path: `${process.env.VUES}/${nom}-${largeur}.png` });
    const pb = await page.evaluate(() => {
      const l = document.documentElement; const r = l.scrollWidth > l.clientWidth ? ['défile de côté'] : [];
      for (const e of document.querySelectorAll('h1, h1 .grand, h2, .texte, .nom, .bouton, .petit, .aide')) if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') r.push(`« ${e.textContent} » dépasse`);
      for (const e of document.querySelectorAll('.nom, h1')) { if (/W{5}/.test(e.textContent)) continue; e.style.overflowWrap = 'normal'; if (e.scrollWidth > e.clientWidth + 1) r.push(`« ${e.textContent} » est coupé en plein mot`); e.style.overflowWrap = ''; }
      for (const e of document.querySelectorAll('button')) { const b = e.getBoundingClientRect(); if (b.height < 48 || b.width < 48) r.push(`« ${e.textContent || e.ariaLabel} » est trop petit`); } return r;
    }); assert.deepEqual(pb, [], `${nom} en ${largeur}`);
  };
  const demarrer = async (noms, mode = 'Compétition') => { await toucher('Jouer'); await page.locator('.nombres label').getByText(String(noms.length), { exact: true }).click(); for (const [i, n] of noms.entries()) await page.fill(`#prenom-${i}`, n); await page.locator('.modes label').filter({ hasText: mode }).click(); await toucher('Distribuer les objets'); };
  // Un écran de passage : le bon prénom, et rien de secret dessus.
  const passage = async (nom) => { assert.equal(await titre(), `Passe le téléphone à ${nom}`); assert.deepEqual(await objets(), [], 'rien de secret sur l’écran de passage'); };
  const distribuer = async (noms) => { const mains = []; for (const n of noms) { await passage(n); await toucher('Voir ma main'); mains.push(await objets()); assert.equal(mains.at(-1).length, 5); await toucher('C’est vu'); } return mains; };
  const qui = (nom) => page.locator('.qui button').filter({ hasText: new RegExp(`^.${nom}(Hôte|$)`) }).click();
  // a propose sa carte n° i à b, qui rend sa carte n° k (ou refuse si k est null). Rend les deux objets.
  const echanger = async (a, b, i = 0, k = 0, photo = async () => {}) => {
    await toucher('Proposer un échange'); await photo('qui'); await qui(a); await passage(a); await photo('passe-offre'); await toucher('Choisir ma carte'); const offert = (await objets())[i]; await page.locator('.objet').nth(i).click(); await photo('offre'); await toucher('Offrir cet objet'); assert.ok(!(await page.locator('.qui .nom').allInnerTexts()).some((x) => x.startsWith(a)), 'pas d’échange avec soi-même'); await photo('a-qui'); await qui(b);
    await passage(b); await toucher('Voir l’offre'); const vus = await objets(); assert.equal(vus[0], offert); assert.equal(vus.length, 6, 'la carte offerte, et sa propre main'); const p = await partie(); const j = p.joueurs.indexOf(b); assert.deepEqual(vus.slice(1), p.mains[j].map((c) => CARTES.objets[c]), 'rien d’autre de la main du proposeur');
    if (k === null) { await toucher('Refuser'); return null; } const rendu = vus[1 + k]; await page.locator('.main .objet').nth(k).click(); await photo('reponse'); await toucher('Accepter et donner'); return { offert, rendu };
  };
  const vendre = async (nom, objet, valide, photo = async () => {}) => {
    await toucher('Vendu !'); await qui(nom); await passage(nom); await toucher('Choisir l’objet vendu'); await page.locator('.objet').filter({ hasText: objet }).first().click(); await photo('vendu'); await toucher('Poser cet objet'); assert.deepEqual(await objets(), [objet]); await photo('verdict'); await toucher(valide ? 'Vente valide' : 'Vente refusée');
    await passage(nom); await photo(valide ? 'passe-pioche' : 'passe-pioche-refus'); await toucher('Voir l’objet pioché'); assert.equal((await objets()).length, 5); await photo('pioche'); await toucher('C’est vu');
  };
  return { contexte, page, pannes, dehors, bouton, toucher, titre, partie, objets, vue, demarrer, passage, distribuer, qui, echanger, vendre };
}

describe('sur des téléphones simulés', { concurrency: 8 }, () => {
for (const [l, h] of [[320, 568], [390, 844], [1280, 720]]) test(`compétition : une partie entière avec départage, en ${l} × ${h}`, { timeout: 120000 }, async () => {
  const [A, B, C] = ['Anne-Charlotte', 'Constantinople', 'Léa']; const noms = [A, B, C]; const t = await telephone(l, h); const { page, bouton, toucher, vue } = t; const photo = (n) => (x) => vue(`${n}-${x}`);
  assert.equal(await t.titre(), 'Qui en veut ?'); assert.ok(await page.getByText("Le jeu où l'on chine, marchande et revend.", { exact: true }).isVisible()); await vue('01-accueil'); await toucher('Règles'); await vue('02-regles'); await toucher('Compris !'); await toucher('Guide de l’hôte'); await vue('03-guide'); await toucher('Compris !');
  await toucher('Jouer'); await vue('04-place'); await toucher('Accueil'); await t.demarrer(noms); await vue('05-passe-main'); await toucher('Voir ma main'); await vue('06-main'); await page.reload(); await toucher('Reprendre la partie'); await t.passage(A); await t.distribuer(noms);
  assert.match(await page.locator('.barre').innerText(), /Commande 1 sur 10/); assert.ok(CARTES.commandes.includes(await page.locator('.commande .texte').innerText())); await vue('07-commande'); await toucher('Commencer les échanges'); await vue('08-echanges');
  // Vendre sans avoir rien reçu : le téléphone le dit, sans pénalité.
  await toucher('Vendu !'); await t.qui(C); await toucher('Choisir l’objet vendu'); assert.equal(await t.titre(), "Tu n'as encore rien reçu en échange pendant cette commande"); assert.deepEqual(await t.objets(), []); await vue('09-rien-recu'); await toucher('Revenir aux échanges');
  await t.echanger(A, B, 1, null); assert.match(await page.locator('.nouvelle').innerText(), /Constantinople refuse/); await vue('10-refus');
  const x = await t.echanger(A, B, 0, 2, photo('11')); await vue('12-conclu'); await bouton(/vois ce que tu as reçu/).click(); await t.passage(A); await toucher('Voir ma main'); assert.equal(await page.locator('.objet.nouveau .texte').innerText(), x.rendu); assert.match(await page.locator('.objet.nouveau small').innerText(), /Reçu de Constantinople/); await vue('13-revoir'); await toucher('C’est vu');
  await t.vendre(A, x.rendu, false, photo('14')); assert.match(await page.locator('.barre').innerText(), /Commande 1 sur 10/); await toucher('Vendu !'); assert.ok(await page.locator('.qui button').first().isDisabled(), 'sa vente a été refusée'); await vue('15-qui-vend'); await page.keyboard.press('Escape');
  await t.vendre(B, x.offert, true, photo('16')); assert.deepEqual((await t.partie()).points, [0, 2, 0]); assert.match(await page.locator('.barre').innerText(), /Commande 2 sur 10/); await vue('17-commande-2');
  await toucher('Commencer les échanges'); const y = await t.echanger(C, A); await t.vendre(C, y.rendu, true);
  await bouton('Pause').click(); await vue('18-pause'); await toucher('Règles'); await toucher('Compris !'); assert.ok(await page.getByRole('dialog', { name: 'Pause' }).isVisible(), 'les règles ramènent à la pause'); await toucher('Continuer à jouer');
  for (let i = 3; i <= 10; i++) { assert.match(await page.locator('.barre').innerText(), new RegExp(`Commande ${i} sur 10`)); await toucher('Commencer les échanges'); await toucher('Personne ne peut vendre'); if (i === 3 || i === 10) await vue(`19-personne-${i}`); await toucher('Terminer cette commande'); }
  assert.match(await t.titre(), /Égalité/); await vue('20-egalite'); await toucher('Jouer un départage'); assert.match(await page.locator('.barre').innerText(), /Départage/); await vue('21-departage'); await toucher('Commencer les échanges'); const z = await t.echanger(B, A); await toucher('Vendu !'); assert.deepEqual(await page.locator('.qui button').evaluateAll((b) => b.map((e) => e.disabled)), [true, false, false], 'seuls les ex-æquo vendent'); await page.keyboard.press('Escape');
  await t.vendre(B, z.rendu, true); assert.match(await t.titre(), /Constantinople gagne la partie/); await vue('22-victoire'); await toucher('Rejouer ensemble'); await t.passage(A); assert.deepEqual((await t.partie()).points, [0, 0, 0]); assert.deepEqual(t.pannes, []); assert.deepEqual(t.dehors, [], 'le jeu ne parle à aucun autre site'); await t.contexte.close();
});

test('coopératif : six ventes, boutique de rêve', { timeout: 120000 }, async () => {
  const noms = ['Léa', 'Tom', 'Zoé']; const t = await telephone(390, 844); await t.demarrer(noms, 'Coopératif'); await t.distribuer(noms);
  for (let i = 1; i <= 6; i++) { assert.match(await t.page.locator('.barre').innerText(), new RegExp(`Commande ${i} sur 6`)); await t.toucher('Commencer les échanges'); const x = await t.echanger('Tom', 'Zoé'); await t.vendre('Tom', x.rendu, true); if (i === 2) { await t.bouton('Pause').click(); await t.vue('30-pause-equipe'); await t.toucher('Continuer à jouer'); } }
  assert.equal(await t.titre(), '12 points pour l’équipe Boutique de rêve'); await t.vue('31-boutique'); assert.deepEqual(t.pannes, []); await t.contexte.close();
});

test('victoire partagée quand les ex-æquo ne jouent pas le départage', { timeout: 60000 }, async () => {
  const noms = ['Léa', 'Tom', 'Zoé']; const t = await telephone(390, 844); await t.demarrer(noms); await t.distribuer(noms); for (let i = 0; i < 10; i++) { await t.toucher('Commencer les échanges'); await t.toucher('Personne ne peut vendre'); await t.toucher('Terminer cette commande'); }
  await t.toucher('Partager la victoire'); assert.equal(await t.titre(), 'Léa, Tom et Zoé se partagent la victoire !'); await t.vue('32-partage'); await t.toucher('Retour à l’accueil'); assert.equal(await t.bouton('Reprendre la partie').count(), 0); await t.contexte.close();
});

test('dix joueurs : prénoms en double, double tap, coupure en plein échange', { timeout: 90000 }, async () => {
  const noms = ['Léa', 'Tom', 'Zoé', 'Papi Jacques', 'Mamie', 'Hugo', 'Inès', 'Karim', 'Léa', 'WWWWWWWWWWWWWW']; const t = await telephone(360, 640); const { page, bouton, toucher } = t; await t.demarrer(noms); assert.match(await page.locator('.erreur').innerText(), /deux « Léa »/); await page.fill('#prenom-8', 'Léa B.'); noms[8] = 'Léa B.'; await toucher('Distribuer les objets');
  await toucher('Voir ma main'); await page.waitForTimeout(600); const b = await bouton('C’est vu').boundingBox(); await page.mouse.dblclick(b.x + b.width / 2, b.y + b.height / 2, { delay: 40 }); await page.waitForTimeout(100); await t.passage('Tom'); await t.distribuer(noms.slice(1)); assert.equal((await t.partie()).pioche.length, 10);
  await toucher('Commencer les échanges'); await toucher('Proposer un échange'); await t.vue('40-qui-dix'); await t.qui('Papi Jacques'); await toucher('Choisir ma carte'); await page.locator('.objet').first().click(); await toucher('Offrir cet objet'); await t.vue('41-a-qui-dix'); await t.qui('Mamie'); await toucher('Voir l’offre'); const avant = await t.objets();
  await page.reload(); await toucher('Reprendre la partie'); await t.passage('Mamie'); await toucher('Voir l’offre'); assert.deepEqual(await t.objets(), avant, 'même offre après la coupure'); await toucher('Refuser'); await bouton('Pause').click(); await t.vue('42-pause-dix'); await toucher('Quitter la partie'); assert.ok(await bouton('Reprendre la partie').isVisible()); assert.deepEqual(t.pannes, []); await t.contexte.close();
});

test('toutes les cartes tiennent sur le plus petit écran', { timeout: 60000 }, async () => {
  const noms = ['Léa', 'Tom', 'Zoé']; const t = await telephone(320, 568); await t.demarrer(noms); const trop = (sel, l) => t.page.evaluate(([s, textes]) => { const e = document.querySelector(s); const pied = document.querySelector('footer .bouton'); return textes.filter((x) => { e.textContent = x; e.style.overflowWrap = 'normal'; return e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > pied.getBoundingClientRect().top; }); }, [sel, l]);
  await t.distribuer(noms); assert.deepEqual(await trop('.commande .texte', CARTES.commandes), []); await t.toucher('Commencer les échanges'); assert.deepEqual(await trop('.commande .texte', CARTES.commandes), []);
  const x = await t.echanger('Léa', 'Tom'); await t.toucher('Vendu !'); await t.qui('Léa'); await t.toucher('Choisir l’objet vendu'); assert.deepEqual(await trop('.main .texte', CARTES.objets), []); await t.page.locator('.objet').click(); await t.toucher('Poser cet objet'); assert.ok(x); assert.deepEqual(await trop('.objet.grand .texte', CARTES.objets), []); await t.contexte.close();
});

test('la page ouverte comme un simple fichier, sans serveur', async () => { const url = pathToFileURL(path.join(SITE, 'index.html')).href; const t = await telephone(390, 844, url); await t.demarrer(['Léa', 'Tom', 'Zoé']); await t.passage('Léa'); assert.ok(await t.page.evaluate(() => document.fonts.check('16px Bricolage'))); assert.deepEqual(t.pannes, []); await t.contexte.close(); });
});

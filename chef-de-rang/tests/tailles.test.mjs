// La table pleine : dix joueurs, du tout petit téléphone à l'ordinateur. Rien ne dépasse, tout se lit.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { dresser, jusqua } from './table.mjs';

const TAILLES = [[320, 568], [360, 640], [768, 1024], [1280, 720]]; const NOMS = ['Anne-Charlotte', 'Constantinople', 'Papi Jacques', 'Léa', 'Tom', 'Zoé', 'Mamie Colette', 'Super Tom 2000', 'Inès', 'Hugo'];

test('dix joueurs, quatre tailles d’écran', { timeout: 110000 }, async (t) => {
  const table = await dresser(t, { vues: 'tailles' }); const deborde = []; const tels = [];
  for (let i = 0; i < 4; i++) tels.push(await table.tel(NOMS[i], { appareil: { viewport: { width: TAILLES[i][0], height: TAILLES[i][1] }, isMobile: i < 2, hasTouch: i < 2 } }));
  const vue = async (nom, l = tels, fullPage = true) => { for (const x of l) {
    const large = x.page.viewportSize().width; deborde.push(...(await x.page.evaluate(() => { const d = document.documentElement; const r = d.scrollWidth > d.clientWidth ? [`la page fait ${d.scrollWidth} de large : ${[...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > d.clientWidth + 1).slice(0, 4).map((e) => `${e.tagName}.${e.className}`).join(', ')}`] : []; for (const e of document.querySelectorAll('.nom, .bouton span, h1:not(.logo), h2, .carte b, .etiquette, .puce-code, .scores b')) if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') r.push(`« ${e.textContent} » est coupé`); return r; })).map((p) => `${nom}, ${large} : ${p}`)); await table.photo(x, `${nom}-${large}`, { fullPage });
  } };
  await vue('accueil'); const code = await tels[0].creer(0); for (let i = 1; i < 4; i++) await tels[i].rejoindre(code, i); await vue('salon'); await tels[0].bouton('Les règles').click(); await vue('regles', [tels[0]], false); await tels[0].bouton('Compris').click();

  // Six autres joueurs, ajoutés directement dans la base : ils comptent comme de vrais joueurs assis à la table.
  const S = `chefderang/salles/${code}`; for (let i = 4; i < 10; i++) { const id = 'j' + String.fromCharCode(97 + i).repeat(7); await table.base.ecrire(`${S}/joueurs/${id}`, { nom: NOMS[i], couleur: i, arrivee: Date.now() + i }); await table.base.ecrire(`${S}/presence/${id}`, { c: { x: true } }); }
  await jusqua(async () => (await tels[0].page.locator('.joueurs li').count()) === 10, 'dix joueurs'); const onze = await table.tel('Onze', { adresse: `${table.url}#${code}` }); await onze.page.waitForSelector('.salle-pleine'); await onze.contexte.close();
  await tels[0].page.locator('.choix-jeune button').first().click(); await tels[0].bouton('Lancer la partie').click(); await tels[0].bouton('Révéler le marché').click(); await tels[0].bouton(/Sens des aiguilles/).waitFor(); await vue('sens'); assert.equal(await tels[1].page.locator('.marche .carte').count(), 11);
  // Une situation chargée : menu de dégustation, garde-mangers pleins, noms les plus longs.
  const e = J.relire(await table.salle(code, 'etat')); const ids = e.table; ids.forEach((id, i) => { e.places[id].garde = e.pioche.splice(0, 5); e.places[id].points = 10 + i; }); const moi = ids[0];
  e.places[moi] = { ...e.places[moi], menu: 'M36', garde: ['I41', 'I38', 'I40', 'I64', 'I65', 'I70', 'I77'] }; e.phase = 'choix'; e.ordre = ids; e.tour = 0; e.coup += 1; e.coups = [{ j: moi, c: 'I77' }]; await table.base.ecrire(`${S}/etat`, J.ranger(e)); await tels[0].page.waitForSelector('.choix-cartes'); await vue('choix');
  const f = { ...e, phase: 'service', tour: 1, coup: e.coup + 1, coups: [{ j: moi, c: 'I77', m: 'M36', u: ['I41', 'I38', 'I64', 'I65', 'I70'] }] }; f.places[ids[1]].menu = 'M37'; await table.base.ecrire(`${S}/etat`, J.ranger(f)); await jusqua(async () => /À toi/.test(await tels[1].consigne()), 'au tour du deuxième'); await vue('service');
  for (const x of tels) { // aucun des 80 noms n'est coupé sur une grande carte, et l'annonce d'un menu servi ne cache pas les scores
    deborde.push(...await x.page.evaluate((noms) => { const b = document.querySelector('.marche .carte > b'); const avant = b.textContent; const r = noms.filter((n) => { b.textContent = n; return b.scrollWidth > b.clientWidth; }); b.textContent = avant; return r.map((n) => `« ${n} » dépasse, ${innerWidth}`); }, Object.values(J.INGREDIENTS).map((c) => c.nom)));
    const [scores, annonce] = [await x.page.locator('.scores').boundingBox(), await x.page.locator('.message p').boundingBox()]; assert.ok(annonce.y > scores.y + scores.height, 'les scores restent visibles');
  }
  await table.base.ecrire(`${S}/etat`, J.ranger({ ...f, phase: 'podium', coup: f.coup + 1, places: { ...f.places, [ids[8]]: { ...f.places[ids[8]], points: 19 } } })); for (const x of tels) await x.page.waitForSelector('.podium'); assert.match(await tels[0].texte(), /Égalité à 19\spoints/); await vue('podium');
  assert.deepEqual(deborde, []); assert.deepEqual(table.erreurs(), []);
});

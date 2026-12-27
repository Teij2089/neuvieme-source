// Des courses à plusieurs, jouées par de vrais navigateurs sur l'émulateur : chaque joueur a son téléphone.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { attendre, dresser, jusqua } from './table.mjs';
import { PIXEL } from './telephones.mjs';

const garde = (x, cle) => x.page.evaluate((k) => JSON.parse(localStorage.getItem('touge-' + k)), cle);
const id = (s, nom) => J.listeJoueurs(s).find((j) => j.nom === nom).id;

test('courses à plusieurs', { concurrency: 3 }, async (t) => {
  const essais = [];
  essais.push(t.test('à deux, de l’invitation au podium, puis la revanche', async (t) => {
    const T = await dresser(t, { vues: 'a-deux' }); const lea = await T.tel('Léa'); const code = await lea.creer('Yatota Tanuki 1600'); assert.match(code, /^[BCDFGHJKLMNPRSTVXZ]{4}$/); assert.equal(await lea.bouton('En attente d’un autre pilote').isDisabled(), true, 'seul, on ne part pas');
    const tom = await T.tel('Tom', { adresse: `${T.url}#${code}`, appareil: PIXEL }); await tom.page.waitForSelector('#pseudo'); assert.match(await tom.texte(), /Léa est déjà là/); await tom.profil('Entrer dans la partie', 'Citron Deux-Poneys'); assert.match(await tom.texte(), /C’est Léa qui donne le départ/);
    await jusqua(async () => /Tom[\s\S]*Citron Deux-Poneys/.test(await lea.texte()), 'Tom au paddock de Léa'); await T.photo(lea, 'paddock'); await lea.bouton('Au départ').click(); await Promise.all([lea, tom].map((x) => x.ecran('decompte')));
    // Tour 1 : on choisit en secret, puis tout se révèle d'un coup.
    await lea.jouer('Normal'); await lea.page.getByText('On attend Tom').waitFor(); assert.equal(await tom.page.locator('.recit, .choisie').count(), 0, 'rien ne trahit le choix de Léa'); await tom.jouer('Attaque', true); await Promise.all([lea, tom].map((x) => x.ecran('recit'))); const s = await T.salle(code); const [rl, rt] = ['Léa', 'Tom'].map((n) => s.etat.recit[id(s, n)]);
    assert.equal(rl.allure, 'normal'); assert.equal(rt.allure, 'attaque'); assert.equal(rt.turbo, true); assert.equal(s.etat.pilotes[id(s, 'Tom')].turbos, 1); assert.ok([2, 3].includes(rl.vers)); assert.ok(rt.issue === 'sortie' ? rt.vers === 0 : [5, 6].includes(rt.vers)); for (const x of [lea, tom]) assert.equal(await x.page.locator('.recit li').count(), 2); await T.photo(tom, 'recit', 1800);
    const e = await T.tourSuivant(code, 1); assert.equal(e.tour, 2); assert.equal(await tom.page.locator('.turbo small').innerText(), 'reste 1');
    // Le dernier tour.
    await T.placer(code, { Léa: { pos: 36 }, Tom: { pos: 30 } }, { imprevus: {}, raccourcis: {} }); await lea.jouer('Prudent'); await tom.jouer('Prudent'); await Promise.all([lea, tom].map((x) => x.ecran('podium', 25000))); assert.equal(await lea.titre(), 'Tu gagnes !'); assert.equal(await tom.titre(), 'Léa gagne !');
    assert.equal(await garde(lea, 'victoires'), 1); assert.equal(await garde(tom, 'victoires'), null); assert.match(await lea.texte(), /Nouveau col ouvert\s*Col du Galibier/); assert.equal((await garde(lea, 'records')).marmottes.tours, 2); await T.photo(lea, 'podium', 300); await T.photo(tom, 'podium-tom');
    await lea.page.reload(); await lea.ecran('podium'); assert.equal(await garde(lea, 'victoires'), 1, 'recharger la page ne compte pas deux victoires');
    await tom.bouton('Partager le podium').click(); await tom.page.waitForSelector('.apercu img'); assert.deepEqual(await tom.page.locator('.apercu img').evaluate(async (i) => { await i.decode(); return [i.naturalWidth, i.naturalHeight]; }), [1080, 1350]); const [image] = await Promise.all([tom.page.waitForEvent('download'), tom.page.getByText('Enregistrer l’image').click()]); assert.match(image.suggestedFilename(), /^touge-marmottes-\d{4}-\d\d-\d\d\.png$/); await T.photo(tom, 'image'); await tom.page.keyboard.press('Escape');
    await lea.bouton('Revanche').click(); await Promise.all([lea, tom].map((x) => x.ecran('course'))); const r = (await T.salle(code)).etat; assert.deepEqual([r.partie, r.tour, r.phase], [2, 1, 'choix']); assert.ok(Object.values(r.pilotes).every((p) => p.pos === 0 && p.turbos === 2)); assert.deepEqual(T.erreurs(), []);
  }));
  essais.push(t.test('le duel : chacun son côté, le perdant recule d’un tronçon', async (t) => {
    const T = await dresser(t, { vues: 'duel' }); const { code, hote: lea, autres: [tom, zoe], tous } = await T.partie(['Léa', 'Tom', 'Zoé'], ['Yatota Tanuki 1600', 'Yatota Soupape', 'Suzume Wasabi 660']); await lea.bouton('Au départ').click(); await lea.ecran('course');
    await T.placer(code, { Léa: { pos: 8 }, Tom: { pos: 8 }, Zoé: { pos: 2 } }, { imprevus: {}, raccourcis: {}, intro: 0 }); for (const x of tous) await x.jouer('Prudent');
    await Promise.all([lea, tom].map((x) => x.ecran('cotes'))); assert.match(await lea.texte(), /Prends le même côté que Tom/); assert.match(await tom.texte(), /Prends l’autre côté que Léa/); assert.match(await zoe.texte(), /Léa contre Tom|Tom contre Léa/); assert.equal(await zoe.page.locator('.cote').count(), 0, 'Zoé regarde'); await T.photo(lea, 'duel'); await lea.duel('Extérieur'); await tom.duel('Extérieur');
    await Promise.all(tous.map((x) => x.ecran('verdict'))); assert.match(await lea.texte(), /Duel gagné/); assert.match(await tom.texte(), /Duel perdu[\s\S]*tu recules/); await T.photo(tom, 'verdict'); const s = await T.salle(code); assert.equal(s.etat.pilotes[id(s, 'Léa')].pos, 9); assert.equal(s.etat.pilotes[id(s, 'Tom')].pos, 7);
    const e = await T.tourSuivant(code, 1); assert.equal(e.tour, 2); await T.placer(code, { Léa: { pos: 8 }, Tom: { pos: 8 } }); for (const x of tous) await x.jouer('Prudent'); await lea.duel('Intérieur'); await tom.duel('Extérieur'); await tom.page.getByText('Duel gagné').waitFor(); const f = await T.salle(code); assert.equal(f.etat.pilotes[id(f, 'Léa')].pos, 7, 'côtés différents : l’autre passe'); assert.deepEqual(T.erreurs(), []);
  }));
  essais.push(t.test('de nuit, au stand, par le raccourci, et avec un imprévu', async (t) => {
    const T = await dresser(t, { vues: 'nuit' }); const { code, hote: lea, autres: [tom] } = await T.partie(['Léa', 'Tom'], ['Bavar Drei Sport', 'Bavar Drei Sport']);
    await lea.page.locator('.col-choisi').click(); assert.equal(await lea.page.locator('.cols button', { hasText: 'Iseran' }).isDisabled(), true, 'col pas encore débloqué'); await lea.page.keyboard.press('Escape'); await lea.page.evaluate(() => localStorage.setItem('touge-victoires', '2')); await lea.page.locator('.col-choisi').click(); await lea.page.locator('.cols button', { hasText: 'Iseran' }).click(); await jusqua(async () => /Col de l’Iseran/.test(await tom.texte()), 'le col chez Tom');
    await lea.bouton('Au départ').click(); await lea.ecran('course'); await T.placer(code, { Léa: { pos: 11, pneus: 3 }, Tom: { pos: 9 } }, { imprevus: { t7: 'vent', t8: 'gravier' }, raccourcis: { t5: true }, intro: 0 }); await tom.page.waitForSelector('button.raccourci'); assert.equal(await lea.page.locator('.panneau.nocturne .cachee').count(), 6, 'tous les tronçons de nuit cachent leur jeu'); await T.photo(lea, 'nuit', 900); await T.photo(tom, 'raccourci');
    assert.match(await lea.page.locator('.allure.attaque').innerText(), /puis stand/); await lea.jouer('Prudent'); await tom.jouer('Raccourci'); await jusqua(async () => (await T.salle(code, 'etat/phase')) === 'recit', 'le récit'); const s = await T.salle(code); const r = s.etat.recit[id(s, 'Tom')]; assert.equal(r.allure, 'raccourci'); assert.ok(r.issue === 'perdu' ? r.vers === 9 : r.vers === 13, JSON.stringify(r));
    await attendre(2700); if (r.issue === 'perdu') assert.match(await tom.page.locator('.surprise').innerText(), /Perdu/); await T.photo(tom, 'apres-raccourci');
    await T.tourSuivant(code, 1); await T.placer(code, { Léa: { pos: 12, pneus: 3 }, Tom: { pos: 3 } }); await lea.jouer('Attaque'); await tom.jouer('Prudent'); await jusqua(async () => (await T.salle(code, 'etat/phase')) === 'recit', 'le récit'); assert.equal((await T.salle(code)).etat.pilotes[id(s, 'Léa')].stand, true); await T.tourSuivant(code, 2);
    await lea.page.getByText('Arrêt au stand').waitFor(); assert.equal(await lea.page.locator('.allure').count(), 0, 'au stand, rien à choisir'); await T.photo(lea, 'stand'); await tom.jouer('Prudent'); await T.tourSuivant(code, 3); await lea.page.waitForSelector('.allures'); assert.equal(await lea.page.locator('.jauge i:not(.oui)').count(), 0, 'pneus neufs et plein fait');
    // Un imprévu qui touche Tom : il est annoncé sur le bouton, puis en grand sur la piste.
    await T.placer(code, { Léa: { pos: 30 }, Tom: { pos: 1 } }, { imprevus: { t2: 'camion' } }); await tom.page.locator('.allure.normal .carte', { hasText: 'Recule' }).waitFor(); assert.equal(await tom.page.locator('.allure.prudent .carte').count(), 0); await lea.jouer('Prudent'); await tom.jouer('Normal'); await tom.page.locator('.surprise', { hasText: 'Camion en face' }).waitFor(); await T.photo(tom, 'imprevu', 300); const f = await T.salle(code); const c = f.etat.recit[id(f, 'Tom')]; assert.equal(c.imprevu, 'camion'); assert.equal(c.fin, c.vers - 2); assert.deepEqual(T.erreurs(), []);
  }));
  await Promise.all(essais);
});

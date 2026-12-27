// Sur la route, seul sur son téléphone : les choix d'avant le départ, les virages qui ont un nom, le sommet, la pluie et la neige.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { dresser, jusqua } from './table.mjs';

test('sur la route', { concurrency: 3 }, async (t) => {
  const T = await dresser(t, { vues: 'route', sansBase: true }); const essais = []; const tel = async (nom) => { const x = await T.tel(nom); await x.isoler(); return x; };
  // Le joueur est mis tout seul là où il faut ; ses adversaires attendent au stand, en bas.
  const seul = (pos, plus) => (e) => { Object.assign(e, { phase: 'choix', duels: null, recit: null, imprevus: {}, raccourcis: {}, ...plus }); e.pilotes.moi = { pos, pneus: 10, essence: 12, turbos: 2 }; for (const f of ['f1', 'f2', 'f3']) Object.assign(e.pilotes[f], { pos: 1, stand: true }); };
  const risque = async (x) => Number(/(\d+) %/.exec((await x.page.locator('.allure.attaque').innerText()).replace(/\u00a0/g, ' '))[1]); const calcul = (e, auto = 'drei0dr') => J.risque(e, 'moi', J.voitureDe(auto), 'attaque'); const etat = async (x) => (await x.garde('course')).etat;

  essais.push(t.test('avant le départ : les pneus et le réglage se choisissent, comptent en course, et se retiennent', async () => {
    const x = await tel('Nina'); const coches = async () => (await x.page.getByRole('radio', { checked: true }).allInnerTexts()).join(' '); const garage = async () => { await x.bouton('Choisir ma voiture').click(); await x.page.locator('.catalogue').getByRole('button', { name: 'Bavar Drei Sport' }).click(); await x.bouton('Prendre celle-ci').click(); await x.bouton('Continuer').click(); await x.page.waitForSelector('.depart'); };
    await x.bouton('Solo').click(); await garage(); const tenue = x.page.locator('.notes div', { hasText: 'Tenue de route' }); await x.page.getByRole('radio', { name: 'Vitesse de pointe' }).click(); assert.equal(await tenue.locator('.plus').count(), 0); await x.page.getByRole('radio', { name: 'Tenue de route' }).click(); assert.equal(await tenue.locator('.plus').count(), 1, 'le point du réglage se voit tout de suite'); assert.equal(await tenue.locator('.note').getAttribute('aria-label'), `${J.voitureDe('drei0dr').tenue}\u00a0points`);
    await x.page.getByRole('radio', { name: 'Durs' }).click(); assert.match(await coches(), /^Durs[\s\S]*Tenue de route/); await T.photo(x, 'avant-le-depart', 300); await x.page.goBack(); await x.page.waitForSelector('.deco'); await x.page.goBack(); await x.page.waitForSelector('.catalogue'); await x.bouton('Prendre celle-ci').click(); await x.bouton('Continuer').click(); await x.page.waitForSelector('.depart'); assert.match(await coches(), /^Durs[\s\S]*Tenue de route/, 'revenir en arrière ne perd rien'); await x.bouton('Au départ').click(); await x.ecran('allures');
    const s = await x.garde('course'); assert.equal(s.joueurs.moi.voiture, 'drei0dr'); assert.equal(await risque(x), calcul(s.etat), 'le bouton compte les pneus et le réglage'); assert.match(await x.page.locator('.allure.attaque .cout').innerText(), /−2/, 'les pneus durs s’usent moins'); assert.ok(Object.values(s.joueurs).every((j) => J.voitureDe(j.voiture).gomme && J.voitureDe(j.voiture).reglage), 'les fantômes ont choisi, eux aussi');
    await x.page.getByRole('button', { name: 'Menu' }).click(); await x.bouton('Quitter').click(); await x.page.getByRole('dialog').getByRole('button', { name: 'Quitter' }).click(); await x.bouton('Solo').click(); await garage(); assert.match(await coches(), /^Durs[\s\S]*Tenue de route/, 'le téléphone s’en souvient'); assert.deepEqual(x.dehors, []);
  }));
  essais.push(t.test('un virage qui a un nom, puis le sommet, où l’on fait demi-tour', async () => {
    const x = await tel('Hugo'); await x.bouton('Solo').click(); await x.garage('Au départ', 'Bavar Drei Sport', ['Durs', 'Tenue de route']); await x.ecran('course'); const nom = x.page.locator('.lieu-dit.grand'); const M = J.colDe('marmottes'); const [aller, retour] = [9, 27].map((p) => J.nomDuLieu(M, J.numero(p))); assert.ok(aller && retour, 'chaque épingle a son nom');
    await x.placer(seul(8, { tour: 4 })); assert.equal(await x.page.locator('.poteau .lieu-dit').count(), 2, 'un panneau à chaque endroit connu'); await x.jouer('Prudent'); await nom.filter({ hasText: aller }).waitFor(); await T.photo(x, 'virage-connu', 300); await x.passer(); await x.ecran('allures'); assert.equal(await nom.count(), 0); assert.match(await x.page.locator('.info').innerText(), new RegExp(aller), 'le nom reste sur le tableau de bord tant qu’on y est');
    await x.placer(seul(18, { tour: 9 })); await x.jouer('Prudent'); await nom.filter({ hasText: 'Le sommet' }).waitFor(); await T.photo(x, 'sommet', 300); await x.passer(); await x.ecran('allures'); assert.equal(J.descend(J.colDe('marmottes'), (await etat(x)).pilotes.moi.pos), true, 'la descente commence');
    await x.placer(seul(26, { tour: 13 })); await x.jouer('Prudent'); await nom.filter({ hasText: retour }).waitFor(); assert.deepEqual(x.dehors, []);
  }));
  essais.push(t.test('l’averse : annoncée, visible, plus risquée, puis finie', async () => {
    const x = await tel('Lola'); await x.bouton('Solo').click(); await x.garage('Au départ', 'Bavar Drei Sport', ['Durs', 'Tenue de route']); await x.ecran('course'); const panneau = x.page.locator('.surprise.meteo', { hasText: 'Averse' }); const etiquette = x.page.locator('.temps');
    await x.placer(seul(25, { tour: 12, imprevus: { t0: 'averse13a14' } })); assert.equal(await x.page.locator('.tombe').count(), 0); const sec = await risque(x); assert.equal(sec, calcul(await etat(x))); await x.jouer('Prudent'); await panneau.waitFor(); await x.page.locator('.tombe.pluie').waitFor(); await T.photo(x, 'averse', 700); await x.passer();
    await x.ecran('allures'); assert.match(await etiquette.innerText(), /Averse\s*encore 2 tours/); const e = await etat(x); assert.equal(e.tour, 13); assert.equal(await risque(x), calcul(e)); assert.equal(calcul(e), calcul({ ...e, tour: 12 }) + 10, 'sous la pluie, une Attaque risque plus');
    await x.jouer('Prudent'); await x.ecran('recit'); await x.passer(); await etiquette.filter({ hasText: 'dernier tour' }).waitFor(); await x.jouer('Prudent'); await x.ecran('recit'); await x.passer(); await jusqua(async () => (await etat(x)).tour === 15, 'le tour 15'); await x.ecran('allures'); assert.equal(await etiquette.count(), 0, 'le ciel se dégage'); assert.deepEqual(x.dehors, []);
  }));
  await Promise.all(essais); assert.deepEqual(T.erreurs(), []);
});

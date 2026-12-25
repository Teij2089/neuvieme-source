// La table pleine : dix joueurs, une manche entière avec les vraies animations, et un onzième à la porte.
import assert from 'node:assert/strict';
import test from 'node:test';
import { CARTES, dresser, jusqua } from './table.mjs';
import { PETIT } from './telephones.mjs';

const NOMS = ['Léa', 'Tom', 'Zoé', 'Papi Jacques', 'Mamie Colette', 'Super Tom 2000', 'Inès', 'Hugo', 'Anne-Charlotte', 'Bob'];
const DEFS = ['Sauce ratée que tout le monde trouve délicieuse par politesse', 'Bruit que fait un frigo quand il s’ennuie', 'Danse de famille interdite dans trois départements', 'Oncle qui raconte la même blague à chaque dessert', 'Pull tricoté par quelqu’un qui a changé d’avis en route', 'Silence gênant après une mauvaise blague', 'Animal qui dort debout pour impressionner les vaches', 'Petit chapeau que portent les moules quand il pleut', 'Chaussette partie vivre seule', 'Fromage assez fort pour ouvrir la porte tout seul'];

test('dix joueurs autour de la table', { timeout: 120000 }, async (t) => {
  const table = await dresser(t, { vues: 'dix' }); const { photo } = table; const tels = []; const sobre = { reducedMotion: 'reduce', deviceScaleFactor: 1 };
  tels.push(await table.tel(NOMS[0])); const code = await tels[0].creer(0); const lien = `${table.url}#${code}`;
  for (let i = 1; i < 10; i += 3) await Promise.all(NOMS.slice(i, i + 3).map(async (nom, k) => { const x = await table.tel(nom, { ...sobre, adresse: lien, ...(i + k === 5 ? { appareil: PETIT } : {}) }); tels[i + k] = x; await x.page.waitForSelector('#pseudo'); await x.profil('Entrer dans la salle', i + k); }));
  const [L] = tels; await jusqua(async () => (await L.page.locator('.joueurs li').count()) === 10, 'dix joueurs'); await photo(L, 'salon', 300, { fullPage: true });
  const onzieme = await table.tel('Onze', { ...sobre, adresse: lien }); await onzieme.page.waitForSelector('.salle-pleine'); assert.match(await onzieme.texte(), /La salle est pleine/); assert.equal(await onzieme.page.locator('#pseudo').count(), 0); await photo(onzieme, 'onzieme'); await onzieme.contexte.close();
  const couleurs = Object.values((await table.salle(code)).joueurs).map((j) => j.couleur); assert.equal(new Set(couleurs).size, 10, 'dix couleurs différentes');

  await L.bouton('Lancer la partie').click(); await Promise.all(tels.map((x) => x.ecran('ecriture'))); const e = await table.salle(code, 'etat'); const vraie = CARTES.find((c) => c.id === e.cartes[0]).definition.replace(/'/g, '’');
  await Promise.all(tels.slice(1).map((x, i) => x.ecrire(DEFS[i + 1]))); await photo(L, 'ecriture'); await L.ecrire(DEFS[0]); await Promise.all(tels.map((x) => x.ecran('vote'))); assert.equal(await L.page.locator('.definition').count(), 11); await photo(L, 'vote', 300, { fullPage: true });
  // Léa trouve ; les autres tombent dans le panneau du suivant, sauf Bob qui vote pour Léa. Tout le monde rit de Zoé, sauf Zoé, qui rit de Léa.
  await Promise.all(tels.map((x, i) => x.voter(i === 0 ? vraie : DEFS[(i + 1) % 10], i === 2 ? DEFS[0] : DEFS[2]))); await Promise.all(tels.map((x) => x.ecran('revelation')));
  await L.page.waitForSelector('.bilan', { timeout: 20000 }); await photo(L, 'revelation', 300, { fullPage: true }); assert.equal(await L.page.locator('.revelation .definition').count(), 10); assert.match(await L.page.locator('.bilan').innerText(), /\+3/); assert.match(await tels[2].page.locator('.bilan').innerText(), /\+2/, 'Zoé : un piège et la plus drôle');
  await L.bouton('Voir le classement').click(); await L.bouton('Manche suivante').waitFor(); await photo(L, 'classement', 700, { fullPage: true }); await photo(tels[5], 'classement-petit', 0, { fullPage: true });
  await jusqua(async () => (await L.page.locator('.lignes .score').allInnerTexts()).map(Number).sort((a, b) => b - a).join() === '3,2,1,1,1,1,1,1,1,0', 'dix scores');

  // On saute à la fin pour voir le podium et son image à dix.
  await table.base.modifier(`motbidon/salles/${code}/etat`, { phase: 'podium', manche: 4, debut: Date.now() }); await L.page.waitForSelector('.titres', { timeout: 15000 }); const titres = await L.page.locator('.titres > ul > li').evaluateAll((l) => l.map((li) => li.querySelectorAll('li').length)); assert.equal(titres.length, 10); assert.ok(titres.every((n) => n > 0), 'chacun repart avec un titre');
  await photo(L, 'podium', 0, { fullPage: true }); await L.bouton('Image du podium').click(); const [f] = await Promise.all([L.page.waitForEvent('download'), L.page.getByRole('link', { name: 'Enregistrer l’image' }).click()]); if (process.env.VUES) await f.saveAs(`${process.env.VUES}/dix/image.png`);
  assert.deepEqual(table.erreurs(), []);
});

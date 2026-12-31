// Ce qui arrive un vrai soir : une page rechargée, un téléphone coupé, quelqu'un qui part ou qui arrive en retard.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { dresser, jusqua } from './table.mjs';

test('les imprévus d’une soirée', { timeout: 100000 }, async (t) => {
  const table = await dresser(t, { vues: 'imprevus' }); const L = await table.tel('Léa'); const code = await L.creer(0); const lien = `${table.url}#${code}`; const lire = async () => J.relire(await table.salle(code, 'etat'));
  const tels = { Léa: L }; for (const [i, nom] of ['Tom', 'Zoé', 'Max'].entries()) { tels[nom] = await table.tel(nom, { adresse: lien, coupable: nom === 'Tom' }); await tels[nom].page.waitForSelector('#pseudo'); await tels[nom].profil('Entrer dans la salle', i + 1); }
  const { Tom, Zoé, Max } = tels; await L.page.locator('.choix-jeune button', { hasText: 'Léa' }).click(); await L.bouton('Lancer la partie').click(); await L.bouton('Révéler le marché').click(); await L.bouton(/Sens des aiguilles/).click();

  await t.test('recharger la page rend la place, le menu et le tour', async () => { const menu = await L.page.locator('.menu-secret h2').innerText(); await L.page.reload(); await L.page.locator('.menu-secret h2', { hasText: menu }).waitFor(); assert.match(await L.consigne(), /À toi/); await L.page.locator('.marche button').first().click(); });
  await t.test('un téléphone coupé : l’hôte peut débloquer la table, le joueur retrouve sa partie', async () => {
    await jusqua(async () => /À toi/.test(await Tom.consigne()), 'au tour de Tom'); Tom.couper(); await L.page.getByText('ne répond plus').waitFor({ timeout: 25000 }); assert.equal(await Zoé.bouton('Jouer ce coup à sa place').count(), 0, 'seul l’hôte débloque'); await table.photo(L, 'absent');
    await L.bouton('Jouer ce coup à sa place').click(); await jusqua(async () => /À toi/.test(await Zoé.consigne()), 'au tour de Zoé'); Tom.retablir(); await jusqua(async () => (await Tom.page.locator('.mon-garde .carte').count()) === 1, 'Tom est revenu, avec sa carte', 25000);
  });
  await t.test('arriver en pleine partie : on regarde, sans fausser le jeu', async () => {
    const R = tels.Rose = await table.tel('Rose', { adresse: lien }); await R.page.waitForSelector('#pseudo'); assert.match(await R.texte(), /La partie a commencé/); await R.profil('Entrer dans la salle', 5); assert.match(await R.texte(), /Tu regardes cette partie/); assert.equal(await R.page.locator('.menu-secret').count(), 0); assert.equal(await R.page.locator('.marche button').count(), 0); assert.equal((await lire()).table.length, 4);
  });
  await t.test('quitter en pleine manche : son coup se joue, puis sa place se libère', async () => {
    await Max.bouton('Menu').click(); await Max.bouton('Quitter la partie').click(); await Max.bouton('Quitter').click(); await Max.page.waitForSelector('.accueil'); await Zoé.page.locator('.marche button').first().click();
    const e = await jusqua(async () => { const x = await lire(); return x.table.length === 3 && x; }, 'la place de Max se libère'); assert.equal(e.phase, 'marche'); assert.equal(e.manche, 2); assert.equal(e.defausse.length, 2, 'la carte restante et celle de Max'); await L.page.locator('.scores li').nth(2).waitFor(); assert.equal(await L.page.locator('.scores li').count(), 3);
  });
  await t.test('à moins de trois joueurs, la partie s’arrête sur le classement', async () => {
    await L.bouton('Menu').click(); await L.bouton('Retirer Zoé').click(); await L.bouton('Retirer').click(); await L.page.waitForSelector('.podium'); assert.equal(await L.page.locator('.classement li').count(), 2); await Zoé.page.waitForSelector('#pseudo');
    await L.bouton('Revenir au salon').click(); await L.page.waitForSelector('.salon'); assert.equal(await L.page.locator('.joueurs li').count(), 3, 'Rose jouera la prochaine');
  });
  assert.deepEqual(table.erreurs().filter((e) => !/WebSocket|ERR_FAILED|unload is not allowed/.test(e)), []);
});

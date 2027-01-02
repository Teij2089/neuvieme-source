// Ce qui arrive un vrai soir : une page rechargée, un téléphone coupé, quelqu'un qui part ou qui arrive en retard, un juge endormi.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { dresser, jusqua } from './table.mjs';

test('les imprévus d’une soirée', { timeout: 110000 }, async (t) => {
  const table = await dresser(t, { vues: 'imprevus' }); const L = await table.tel('Léa'); const code = await L.creer(0); const lien = `${table.url}#${code}`; const lire = async () => J.relire(await table.salle(code, 'etat')); const phase = (p, plus = () => true, delai) => jusqua(async () => { const e = await lire(); return e.phase === p && plus(e) && e; }, `la phase ${p}`, delai);
  const tels = { Léa: L }; for (const [i, nom] of ['Tom', 'Zoé', 'Max'].entries()) { tels[nom] = await table.tel(nom, { adresse: lien, coupable: true }); await tels[nom].page.waitForSelector('#pseudo'); await tels[nom].profil('Entrer dans la salle', i + 1); }
  await L.bouton('Ouvrir le premier procès').click(); let e = await phase('lecture'); const noms = Object.fromEntries(Object.entries(await table.salle(code, 'joueurs')).map(([id, j]) => [id, j.nom])); const par = (id) => tels[noms[id]];
  const vieillir = async (s) => { const { debut } = await table.salle(code, 'etat'); await table.base.ecrire(`verdict/salles/${code}/etat/debut`, debut - s * 1000); }; // le temps passe plus vite : on recule l'heure du dernier coup

  await t.test('recharger la page rend la place, le rôle et l’étape', async () => { const juge = par(e.roles.juge); await juge.page.reload(); await juge.bouton('C’est lu, place au procureur').click(); await phase('accusation'); });
  await t.test('sablier vide : le jeu tire une carte à la place du procureur, et un téléphone coupé ne bloque personne', async () => {
    const p = [e.roles.procureur, e.roles.avocat].map(par).find((x) => x !== L); p.couper(); await vieillir(44); const f = await phase('accusation', (x) => x.jouees.charge); assert.ok(f.mains.charge.includes(f.jouees.charge)); await vieillir(60); await phase('defense'); // à quatre, aucun témoin
    p.retablir(); await p.page.locator('.consigne h1', { hasText: /défense|Défends/ }).waitFor({ timeout: 25000 }); await jusqua(async () => (await table.salle(code, `presence`))[Object.keys(noms).find((id) => noms[id] === p.nom)]?.c, 'de retour', 20000);
  });
  await t.test('arriver en plein procès : on regarde, puis on joue dès le suivant', async () => {
    const R = tels.Rose = await table.tel('Rose', { adresse: lien }); await R.page.waitForSelector('#pseudo'); assert.match(await R.texte(), /Un procès est en cours/); await R.profil('Entrer dans la salle', 5); assert.match(await R.texte(), /Tu regardes ce procès/); await vieillir(45); await phase('defense', (x) => x.jouees.defense); await vieillir(60); await phase('replique'); await vieillir(45); await phase('replique', (x) => x.jouees.repliques); await vieillir(60); await phase('vote');
    await L.page.locator('.urne').first().waitFor(); assert.equal(await R.page.locator('.urne').count(), 0, 'le spectateur ne vote pas'); await vieillir(30); const v = await phase('verdict'); assert.equal(v.verdict, 'acquitte', 'sans vote, le doute profite à l’accusé'); await L.page.getByText('pas voté').first().waitFor();
    await vieillir(45); e = await phase('lecture', (x) => x.manche === 2); assert.equal(e.table.length, 5); await R.page.locator('.mon-role').waitFor(); assert.equal(J.temoins(e).length, 1); for (const [id, nom] of Object.entries(await table.salle(code, 'joueurs'))) noms[id] = nom.nom;
  });
  await t.test('le juge quitte la partie : son rôle se joue tout seul, et il retrouve ses points s’il revient', async () => {
    const id = e.roles.juge; const juge = par(id); await juge.bouton('Menu').click(); await juge.bouton('Quitter la partie').click(); await juge.page.getByRole('button', { name: 'Quitter', exact: true }).click(); await juge.page.waitForSelector('.accueil'); const f = await phase('accusation'); assert.equal(f.points[id], e.points[id]); assert.ok((await table.salle(code, `joueurs/${id}`)).parti);
    await juge.rejoindre(code); await juge.page.locator('.mon-role', { hasText: 'le juge' }).waitFor(); assert.ok(!(await table.salle(code, `joueurs/${id}`)).parti);
  });
  await t.test('à moins de quatre joueurs, la partie s’arrête sur le classement', async () => {
    const hote = L; const autres = [tels.Tom, tels.Zoé]; // Léa est arrivée la première : l'hôte, c'est elle
    for (const x of autres) { await hote.bouton('Menu').click(); await hote.bouton(`Retirer ${x.nom}`).click(); await hote.page.getByRole('button', { name: 'Retirer', exact: true }).click(); await x.page.waitForSelector('#pseudo'); }
    for (;;) { const x = await lire(); if (x.phase === 'podium') break; await vieillir(60); await jusqua(async () => (await lire()).coup > x.coup, 'le procès avance'); } await hote.page.waitForSelector('.podium'); assert.equal(await hote.page.getByText('Il ne restait pas assez de joueurs').count(), 1); assert.equal(await hote.bouton('Rejouer').count(), 0);
    await hote.bouton('Revenir au salon').click(); await hote.page.waitForSelector('.salon'); assert.equal(await hote.page.locator('.joueurs li:not(.libre)').count(), 3);
  });
  await t.test('couper le son se retient', async () => { const x = L; await x.bouton('Menu').click(); await x.bouton('Couper le son').click(); await x.bouton('Remettre le son').waitFor(); assert.equal(await x.page.evaluate(() => localStorage.getItem('verdict-muet')), '1'); });
  assert.deepEqual(table.erreurs().filter((x) => !/WebSocket|ERR_FAILED|unload is not allowed/.test(x)), []);
});

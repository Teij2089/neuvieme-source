// Ce qui arrive en vrai dans une soirée : page rechargée, hôte parti, réseau coupé, retardataire, étourdi…
import assert from 'node:assert/strict';
import test from 'node:test';
import { CARTES, dresser, jusqua } from './table.mjs';

const vite = { reducedMotion: 'reduce' }; // sans animations, pour aller plus vite
const definition = (n) => `Définition inventée par ${n}`;
test('imprévus', async (t) => {
  const table = await dresser(t, { vues: 'imprevus' }); const { base, photo } = table;
  const salon = async (...noms) => { const l = []; for (const nom of noms) l.push(await table.tel(nom, vite)); const code = await l[0].creer(0); for (const x of l.slice(1)) await x.rejoindre(code); await jusqua(async () => (await l[0].page.locator('.joueurs li:not(.libre)').count()) === l.length); return [code, ...l]; };
  const lancee = async (...noms) => { const r = await salon(...noms); await r[1].bouton('Lancer la partie').click(); await Promise.all(r.slice(1).map((x) => x.ecran('ecriture'))); return r; };
  const vraie = async (code) => { const e = await table.salle(code, 'etat'); return CARTES.find((c) => c.id === e.cartes[e.manche - 1]).definition.replace(/'/g, '’'); };
  const reculer = async (code, ms) => { const e = await table.salle(code, 'etat'); await base.modifier(`motbidon/salles/${code}/etat`, { debut: e.debut - ms }); }; // fait passer le temps plus vite
  const finir = async (code) => { const e = await table.salle(code, 'etat'); await reculer(code, e.duree - 1200); }; // il reste un peu plus d'une seconde de chrono
  const liste = []; const cas = (nom, f) => { if (!process.env.CAS || nom.includes(process.env.CAS)) liste.push([nom, f]); }; // CAS=mot : ne joue que les cas dont le nom contient ce mot

  cas('page rechargée en pleine écriture : la place et le brouillon sont gardés', async () => {
    const [code, L, T, Z] = await lancee('Léa', 'Tom', 'Zoé'); await T.ecrire('Brouillon de Tom', false); await T.page.reload(); await T.ecran('ecriture'); assert.equal(await T.page.inputValue('#definition'), 'Brouillon de Tom'); await T.page.locator('.copie .bouton').click(); await T.page.waitForSelector('.envoyee');
    await T.bouton('Modifier ma définition').click(); await T.ecrire('Version corrigée de Tom'); await L.ecrire(definition('L')); await Z.ecrire(definition('Z')); await L.ecran('vote'); assert.equal(await L.page.locator('.definition', { hasText: 'Version corrigée de Tom' }).count(), 1);
    // Changer d'avis pendant le vote
    const v = await vraie(code); await T.voter(definition('L'), definition('L')); await T.bouton('Changer mes votes').click(); await T.page.locator('button.definition', { hasText: v }).click(); await T.page.locator('.vote .pied .bouton').click(); await T.page.getByRole('heading', { name: 'Et la plus drôle' }).waitFor(); await T.bouton('Revenir à la première question').click(); await T.voter(v, definition('Z'));
    const s = await table.salle(code); const id = Object.keys(s.joueurs).find((x) => s.joueurs[x].nom === 'Tom'); assert.equal(s.manches.p1m1.votes[id].vrai, 'officielle'); await T.page.reload(); await T.ecran('vote'); assert.match(await T.texte(), /A voté/);
  });
  cas('l’hôte disparaît : la partie continue, un autre prend le relais ; il revient et retrouve son rôle', async () => {
    const [code, L, T, Z] = await lancee('Léa', 'Tom', 'Zoé'); for (const x of [L, T, Z]) await x.ecrire(definition(x.nom)); await T.ecran('vote'); const v = await vraie(code); await L.page.close(); await T.voter(v, definition('Zoé')); await Z.voter(v, definition('Tom'));
    await T.ecran('revelation', 16000); await T.bouton('Voir le classement').waitFor(); assert.equal(await Z.bouton('Voir le classement').count(), 0); assert.match(await Z.texte(), /Tom passe à la suite/);
    L.page = await L.contexte.newPage(); await L.page.goto(`${table.url}#${code}`); await L.page.waitForSelector('.revelation'); await L.page.getByRole('button', { name: 'Voir le classement' }).waitFor(); await jusqua(async () => (await T.bouton('Voir le classement').count()) === 0, 'Tom rend la main');
  });
  cas('un retardataire entre en cours de partie, et joue tout de suite', async () => {
    const [code, L, T, Z] = await lancee('Léa', 'Tom', 'Zoé'); await L.ecrire(definition('Léa')); const M = await table.tel('Max', { ...vite, adresse: `${table.url}#${code}` }); await M.page.waitForSelector('#pseudo'); assert.match(await M.texte(), /La partie a commencé \(manche 1 sur 4\)/); assert.ok(await M.page.locator('.nuancier input').first().isDisabled(), 'couleur prise'); await M.profil('Entrer dans la salle');
    for (const x of [T, Z, M]) await x.ecrire(definition(x.nom)); for (const x of [L, T, Z, M]) await x.ecran('vote'); assert.equal(await M.page.locator('.definition').count(), 5); const v = await vraie(code); for (const x of [L, T, Z, M]) await x.voter(v, definition(x === L ? 'Max' : 'Léa'));
    await M.ecran('revelation'); assert.match(await M.page.locator('.bilan').innerText(), /\+2/); await photo(M, 'retardataire', 300);
  });
  cas('un joueur quitte puis revient avec le même pseudo : ses points l’attendent', async () => {
    const [code, L, T, Z] = await lancee('Léa', 'Tom', 'Zoé'); for (const x of [L, T, Z]) await x.ecrire(definition(x.nom)); for (const x of [L, T, Z]) await x.ecran('vote'); const v = await vraie(code); await Z.voter(v, definition('Tom')); await Z.bouton('Menu').click(); await photo(Z, 'menu', 400); await Z.bouton('Quitter la partie').click(); await photo(Z, 'quitter', 400); await Z.page.getByRole('button', { name: 'Quitter', exact: true }).click(); await Z.ecran('accueil');
    await L.voter(v, definition('Tom')); await T.voter(v, definition('Zoé')); await L.ecran('revelation'); await L.bouton('Voir le classement').click(); await L.ecran('classement'); assert.equal(await L.page.locator('.lignes li').count(), 2, 'Zoé n’est plus au classement');
    await Z.rejoindre(code); await Z.ecran('classement'); await jusqua(async () => (await L.page.locator('.lignes li').count()) === 3, 'Zoé est de retour'); assert.equal(await Z.page.locator('.lignes .moi .score').innerText(), '2');
  });
  cas('entrées refusées : code inconnu, pseudo pris, joueur retiré', async () => {
    const [code, L, T] = await salon('Léa', 'Tom'); const X = await table.tel('Léa', vite); await X.page.fill('#code', 'zzzz'); await X.bouton('Rejoindre').click(); await jusqua(async () => /n’existe pas/.test(await X.texte()), 'code inconnu'); await X.ecran('accueil'); await photo(X, 'code-inconnu', 300);
    await X.page.fill('#code', code.toLowerCase()); await X.bouton('Rejoindre').click(); await X.page.waitForSelector('#pseudo'); await X.page.fill('#pseudo', 'LEA'); await X.bouton('Entrer dans la salle').click(); await jusqua(async () => /déjà pris/.test(await X.texte()), 'pseudo pris'); await X.page.fill('#pseudo', 'Un pseudo beaucoup trop long'); assert.equal((await X.page.inputValue('#pseudo')).length <= 28, true);
    assert.ok(await L.page.locator('.salon .pied .bouton').isDisabled(), 'à deux, on ne lance pas'); await L.bouton('Retirer Tom').click(); await photo(L, 'retirer', 400); await L.page.getByRole('button', { name: 'Retirer', exact: true }).click(); await jusqua(async () => /Tu n’es plus dans la salle/.test(await T.texte()), 'Tom est prévenu'); await T.page.waitForSelector('#pseudo');
  });
  cas('deux onglets sur un téléphone : on choisit de reprendre sa place ou d’être un autre joueur', async () => {
    const [code, L] = await salon('Léa', 'Tom'); const p = await L.contexte.newPage(); await p.goto(`${table.url}#${code}`); await p.getByText('Ce téléphone joue déjà').waitFor(); if (process.env.VUES) await p.screenshot({ path: `${process.env.VUES}/imprevus/deux-onglets.png` });
    await p.getByRole('button', { name: 'Entrer comme un autre joueur' }).click(); await p.fill('#pseudo', 'Mamie'); await p.getByRole('button', { name: 'Entrer dans la salle' }).click(); await p.waitForSelector('.salon'); assert.equal(await p.locator('.joueurs li:not(.libre)').count(), 3); assert.equal(await p.locator('.joueurs .moi').locator('xpath=..').locator('.nom').innerText(), 'Mamie');
  });
  cas('réseau coupé : le joueur est prévenu, les autres avancent, il se raccroche', async () => {
    const L = await table.tel('Léa', vite); const T = await table.tel('Tom', vite); const code = await L.creer(0); await T.rejoindre(code); const Z = await table.tel('Zoé', { ...vite, coupable: true }); await Z.rejoindre(code); await L.bouton('Lancer la partie').click(); await Promise.all([L, T, Z].map((x) => x.ecran('ecriture')));
    Z.couper(); await L.ecrire(definition('Léa')); await T.ecrire(definition('Tom')); await jusqua(async () => /Connexion perdue/.test(await Z.texte()), 'Zoé est prévenue'); await photo(Z, 'coupure'); await L.ecran('vote', 16000); assert.equal(await L.page.locator('.definition').count(), 3, 'la partie n’attend pas Zoé au-delà de dix secondes');
    Z.retablir(); await Z.ecran('vote', 30000); assert.match(await Z.texte(), /Tu regardes cette manche/); await jusqua(async () => !/Connexion perdue/.test(await Z.texte()), 'le bandeau disparaît'); Z.erreurs.length = 0; // les échecs de connexion s'écrivent dans la console : c'est voulu
  });
  cas('fin du chrono : un brouillon valable part tout seul, un brouillon trop long passe', async () => {
    const [code, L, T, Z] = await lancee('Léa', 'Tom', 'Zoé'); await L.ecrire(definition('Léa')); await T.ecrire('Brouillon oublié de Tom', false); await Z.ecrire('un deux trois quatre cinq six sept huit neuf dix onze douze treize', false); await finir(code); await Promise.all([L, T, Z].map((x) => x.ecran('vote'))); assert.equal(await L.page.locator('.definition').count(), 3); assert.equal(await L.page.locator('.definition', { hasText: 'Brouillon oublié de Tom' }).count(), 1); assert.match(await Z.texte(), /Tu regardes cette manche/);
    // L'hôte peut clore le vote d'un étourdi, après une demi-minute
    await L.voter(await vraie(code), 'Brouillon oublié'); assert.equal(await L.bouton(/Ne pas attendre/).count(), 0); await reculer(code, 31000); await L.bouton('Ne pas attendre Tom').click(); await L.ecran('revelation');
    // Et si l'hôte oublie de passer à la suite, un autre peut le faire
    assert.equal(await T.bouton('Voir le classement').count(), 0); await reculer(code, 41000); await T.bouton('Voir le classement').click(); await L.ecran('classement');
  });
  cas('une seule définition, ou aucune : pas de vote, on passe à la révélation', async () => {
    const [code, L, T, Z] = await lancee('Léa', 'Tom', 'Zoé'); await L.ecrire(definition('Léa')); await finir(code); await T.ecran('revelation'); assert.match(await T.texte(), /Avec une seule définition inventée/); await photo(T, 'une-seule', 300); await L.bouton('Voir le classement').click(); await L.bouton('Manche suivante').click(); await Z.ecran('ecriture'); await finir(code); await Z.ecran('revelation'); assert.match(await Z.texte(), /Personne n’a envoyé de définition/); assert.match(await Z.texte(), /Définition officielle/);
    // Le vote ne dure jamais plus de deux minutes
    await L.bouton('Voir le classement').click(); await L.bouton('Manche suivante').click(); for (const x of [L, T, Z]) await x.ecrire(definition(x.nom)); await L.ecran('vote'); await finir(code); await L.ecran('revelation'); assert.match(await L.texte(), /Personne ne l’a trouvée/);
  });
  cas('salle abandonnée : elle se ferme et disparaît de la base', async () => {
    const [code, L, T] = await salon('Léa', 'Tom'); await base.modifier('motbidon', { [`salles/${code}/expire`]: Date.now() - 1000 }); for (const x of [L, T]) await jusqua(async () => /la salle a été fermée|La salle est fermée/.test(await x.texte()), 'chacun est prévenu'); await jusqua(async () => (await table.salle(code)) === null && !(await base.lire(`motbidon/activite/${code}`)), 'plus rien dans la base');
    const X = await table.tel('Zoé', { ...vite, adresse: `${table.url}#${code}` }); await jusqua(async () => /n’existe pas/.test(await X.texte()), 'vieux lien'); await X.ecran('accueil');
  });
  cas('l’hôte revient au salon, change les réglages et relance', async () => {
    const [code, L, T] = await lancee('Léa', 'Tom', 'Zoé'); const avant = (await table.salle(code, 'etat')).cartes; await L.bouton('Menu').click(); await L.bouton('Revenir au salon').click(); await L.bouton('Arrêter la partie').click(); await T.ecran('salon'); await L.page.getByRole('button', { name: '8', exact: true }).click(); await L.page.getByRole('button', { name: '90', exact: true }).click(); await jusqua(async () => (await T.texte()).includes('8\u00a0manches')); await L.bouton('Relancer une partie').click(); await T.ecran('ecriture'); const e = await table.salle(code, 'etat'); assert.equal(e.total, 8); assert.equal(e.duree, 90000); assert.equal(e.cartes.length, 8); assert.equal(e.cartes.filter((c) => avant.includes(c)).length, 0); assert.ok(e.eclair > 1 && e.eclair < 8);
    // Le bouton « retour » du téléphone demande confirmation au lieu de faire perdre la partie
    await T.page.goBack(); await T.page.getByRole('dialog', { name: /Quitter la partie/ }).waitFor(); await T.bouton('Annuler').click(); await T.ecran('ecriture');
  });
  // Trois tables à la fois, comme trois familles le même soir.
  await Promise.all([1, 2, 3].map(async () => { while (liste.length) { const [nom, f] = liste.shift(); await t.test(nom, { timeout: 90000 }, f); } }));
  await t.test('aucune erreur dans les navigateurs', () => assert.deepEqual(table.erreurs(), []));
});

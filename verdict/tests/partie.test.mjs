// Une partie complète, comme un soir : cinq téléphones, du code d'accès au classement, sans toucher à autre chose qu'aux écrans.
// Le site parle à l'émulateur, qui applique base/regles.json : la création est donc testée de bout en bout contre les règles du chemin verdict/.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { MAITRE } from './codes.mjs';
import { PETIT, dresser, jusqua } from './table.mjs';

test('une partie complète à cinq téléphones', { timeout: 150000 }, async (t) => {
  const table = await dresser(t, { vues: 'partie' }); const { photo } = table; const tels = []; let code; let L;
  // Espionne le son : combien d'oscillateurs ont joué.
  const ecouter = (x) => x.page.evaluate(() => { const o = AudioContext.prototype.createOscillator; window.sons = 0; AudioContext.prototype.createOscillator = function f() { window.sons++; return o.call(this); }; });

  await t.test('le code d’accès : refusé s’il est faux, demandé une seule fois', async () => {
    L = await table.tel('Léa', { debloque: false }); await photo(L, 'acces'); await L.debloquer('FAUX-1234'); await L.page.getByText('Ce code ne marche pas').waitFor(); assert.equal(await L.bouton('Créer une partie').count(), 0); assert.equal(await table.base.lire('verdict'), null);
    await L.debloquer(' tester 0001 '); await L.bouton('Créer une partie').waitFor(); await L.page.reload(); await L.bouton('Créer une partie').waitFor(); assert.equal(await L.page.locator('#acces').count(), 0); await photo(L, 'accueil');
  });
  await t.test('créer la partie, la rejoindre par code ou par lien', async () => {
    await L.bouton('Créer une partie').click(); assert.ok(await L.page.getByRole('radio', { name: '5', exact: true }).isChecked(), 'cinq manches par défaut'); await L.page.locator('.segments label', { hasText: /^3$/ }).click(); await photo(L, 'creation', { fullPage: true }); await L.profil('Créer la salle', 0);
    code = await L.page.locator('.bloc.code .tuiles').innerText().then((x) => x.replace(/\s/g, '')); assert.match(code, /^[A-Z]{4}$/); const s = await table.salle(code); assert.equal(s.reglages.manches, 3); assert.equal(s.etat.phase, 'salon'); assert.equal(Object.keys(s.joueurs).length, 1);
    tels.push(L); const T = await table.tel('Tom', { appareil: PETIT }); await T.rejoindre(code, 3); tels.push(T);
    const Z = await table.tel('Zoé', { adresse: `${table.url}#${code}`, debloque: false }); assert.match(await Z.texte(), new RegExp(`salle ${code}`)); await Z.debloquer(MAITRE); await Z.page.waitForSelector('#pseudo'); await Z.profil('Entrer dans la salle', 2); tels.push(Z); // le code maître ouvre aussi
    await L.bouton('Encore 1 joueur pour lancer').waitFor(); assert.ok(await L.bouton('Encore 1 joueur pour lancer').isDisabled()); for (const [i, nom] of ['Max', 'Rose'].entries()) { const x = await table.tel(nom, { adresse: `${table.url}#${code}` }); await x.page.waitForSelector('#pseudo'); await x.profil('Entrer dans la salle', 4 + i); tels.push(x); }
    await jusqua(async () => (await L.page.locator('.joueurs li:not(.libre)').count()) === 5, 'cinq joueurs'); assert.equal(await T.bouton('Ouvrir le premier procès').count(), 0, 'seul l’hôte lance'); await photo(L, 'salon', { fullPage: true }); await photo(T, 'salon-invite', { fullPage: true }); for (const x of tels) await ecouter(x); await L.bouton('Ouvrir le premier procès').click();
  });

  const lire = async () => J.relire(await table.salle(code, 'etat')); const noms = Object.fromEntries(Object.entries(await table.salle(code, 'joueurs')).map(([id, j]) => [id, j.nom])); const par = (id) => tels.find((x) => x.nom === noms[id]); const points = Object.fromEntries(Object.keys(noms).map((id) => [id, 0]));
  const phase = (p, plus = () => true) => jusqua(async () => { const e = await lire(); return e.phase === p && plus(e) && e; }, `la phase ${p}`); const carte = (x, c) => x.page.locator('.carte', { hasText: J.texteDe(c) }); const voir = (c, l = tels) => Promise.all(l.map((x) => carte(x, c).first().waitFor())); const cache = async (c, l) => { for (const x of l) assert.ok(!(await x.texte()).includes(J.texteDe(c)), `${x.nom} ne doit pas voir « ${J.texteDe(c)} »`); };
  const sablier = async () => { for (const x of tels) { const n = Number(await x.page.locator('.chrono b').innerText()); assert.ok(n > 0 && n <= 60, 'le sablier tourne'); } };

  async function proces(manche) {
    let e = await phase('lecture', (x) => x.manche === manche); const { accuse, juge, procureur, avocat } = Object.fromEntries(Object.entries(e.roles).map(([r, id]) => [r, par(id)])); const [idT] = J.temoins(e); const temoin = par(idT); const sauf = (...l) => tels.filter((x) => !l.includes(x)); const premier = manche === 1;
    await Promise.all(tels.map((x) => x.page.locator('.barre-titre', { hasText: `Procès ${manche} sur 3` }).waitFor()));
    for (const [x, mot] of [[accuse, 'l’accusé'], [juge, 'le juge'], [procureur, 'le procureur'], [avocat, 'l’avocat'], [temoin, 'témoin']]) await x.page.locator('.mon-role b', { hasText: mot }).waitFor(); await sablier();
    // Avant la lecture, seul le juge connaît l'affaire ; chacun ne voit que ses propres cartes.
    await juge.page.locator('.acte h2', { hasText: J.texteDe(e.affaire) }).waitFor(); await cache(e.affaire, sauf(juge)); await voir(e.preuves[idT], [temoin]); await cache(e.preuves[idT], sauf(temoin)); for (const c of e.mains.charge) await cache(c, sauf(procureur)); for (const c of e.mains.defense) await cache(c, sauf(avocat)); for (const c of e.mains.repliques) await cache(c, sauf(accuse));
    if (premier) { await photo(juge, 'lecture-juge', { fullPage: true }); await photo(accuse, 'lecture-accuse', { fullPage: true }); await photo(temoin, 'lecture-temoin', { fullPage: true }); }

    if (premier) {
      for (const n of [1, 2]) { await juge.bouton(/^Objection/).click(); await Promise.all(tels.map((x) => x.page.locator('.alerte').waitFor())); if (n === 1) await photo(avocat, 'objection'); for (const x of tels) { assert.ok(await x.page.evaluate(() => document.documentElement.classList.contains('secoue'))); await jusqua(() => x.page.evaluate((k) => window.sons >= k, n * 3), 'le son se joue'); } await Promise.all(tels.map((x) => x.page.locator('.alerte').waitFor({ state: 'detached' }))); }
      assert.ok(await juge.bouton('Plus d’objection pour ce procès').isDisabled()); for (const x of sauf(juge)) assert.equal(await x.bouton(/bjection/).count(), 0, 'réservé au juge');
    } else await jusqua(() => juge.bouton(/^Objection ! encore 2/).count(), 'le compte d’objections repart');

    await juge.bouton('C’est lu, place au procureur').click(); e = await phase('accusation'); await Promise.all(tels.map((x) => x.page.locator('.acte h2', { hasText: J.texteDe(e.affaire) }).waitFor()));
    const choisir = async (x, main, bouton, p) => { assert.ok(await x.bouton('Choisis une carte').isDisabled()); assert.equal(await x.page.locator('.choix .carte').count(), 3); await carte(x, main[1]).click(); if (premier) await photo(x, `choix-${p}`, { fullPage: true }); await cache(main[1], sauf(x)); await x.bouton(bouton).click(); await voir(main[1]); };
    await choisir(procureur, e.mains.charge, 'Jouer cet argument', 'accusation'); if (premier) await photo(juge, 'plaidoirie-juge', { fullPage: true }); await procureur.bouton('J’ai terminé').click();

    await phase('temoins'); assert.equal(await temoin.bouton('Présenter ma preuve').count(), 0, 'pas sans la parole'); if (premier) await photo(juge, 'temoins-juge', { fullPage: true }); await juge.page.locator('.appel', { hasText: noms[idT] }).click(); await temoin.bouton('Présenter ma preuve').waitFor(); if (premier) await photo(temoin, 'barre', { fullPage: true });
    const presente = manche !== 2; await temoin.bouton(presente ? 'Présenter ma preuve' : 'Je n’ai rien à dire').click(); if (presente) await voir(e.preuves[idT]); await juge.bouton('Place à la défense').click();

    await phase('defense'); if (!presente) await cache(e.preuves[idT], sauf(temoin)); await choisir(avocat, e.mains.defense, 'Jouer cet argument', 'defense'); await juge.bouton('Passer à la suite').click();
    await phase('replique'); await choisir(accuse, e.mains.repliques, 'Dire cette réplique', 'replique'); await accuse.bouton('J’ai terminé').click();

    await phase('vote'); if (premier) await photo(temoin, 'vote', { fullPage: true }); const coupables = manche === 2 ? [procureur] : [procureur, juge, temoin]; const derniere = temoin;
    for (const x of sauf(derniere)) await x.bouton(coupables.includes(x) ? 'Coupable' : 'Non coupable').and(x.page.locator('.urne').filter({ hasText: coupables.includes(x) ? /^Coupable/ : /^Non/ })).click(); await jusqua(async () => (await derniere.page.locator('.attendus .fini').count()) === 4, 'quatre votes reçus'); assert.equal((await lire()).phase, 'vote', 'on attend le dernier vote'); if (premier) await photo(juge, 'a-vote', { fullPage: true });
    await derniere.page.locator(`.urne.${coupables.includes(derniere) ? 'coupable' : 'non'}`).click(); e = await phase('verdict');
    const attendu = manche === 2 ? 'acquitte' : 'coupable'; assert.equal(e.verdict, attendu); const plus = (id, n) => { points[id] += n; }; if (attendu === 'coupable') plus(e.roles.procureur, 2); else { plus(e.roles.accuse, 2); plus(e.roles.avocat, 2); } if (presente) plus(idT, 1); assert.deepEqual(e.points, points);
    for (const x of tels) { await x.page.locator('.tampon h1', { hasText: attendu === 'coupable' ? 'Coupable' : 'Acquitté' }).waitFor(); for (const id of e.table) await x.page.locator('.marque li', { hasText: noms[id] }).locator('.total', { hasText: new RegExp(`^${points[id]}\\s`) }).waitFor(); } await photo(accuse, `verdict-${manche}`, { fullPage: true });
    await juge.bouton(manche === 3 ? 'Voir le classement final' : 'Procès suivant').click(); return e;
  }
  const faits = []; for (const m of [1, 2, 3]) await t.test(`procès ${m}, de l’acte d’accusation aux points`, async () => { faits.push(await proces(m)); });
  await t.test('le classement, la couronne, puis la revanche', async () => {
    assert.equal(new Set(faits.map((e) => e.roles.accuse)).size, 3, 'les rôles ont tourné'); const l = J.classement(await phase('podium')); const rois = l.filter((j) => j.rang === 1);
    for (const x of tels) { await x.page.waitForSelector('.podium'); assert.deepEqual((await x.page.locator('.classement .score').allInnerTexts()).map((y) => parseInt(y, 10)), l.map((j) => j.points)); assert.equal(await x.page.locator('.sacre .icone').count(), rois.length); } await photo(L, 'classement', { fullPage: true });
    assert.equal(await tels[1].bouton('Rejouer').count(), 0); await L.bouton('Rejouer').click(); await Promise.all(tels.map((x) => x.page.waitForSelector('.proces'))); const e = await lire(); assert.equal(e.partie, 2); assert.equal(e.manche, 1); assert.ok(Object.values(e.points).every((p) => p === 0)); assert.ok(!faits.some((f) => f.affaire === e.affaire), 'une nouvelle affaire');
  });
  assert.deepEqual(table.erreurs(), []);
});

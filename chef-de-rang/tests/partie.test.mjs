// Une partie complète, comme un soir : trois téléphones, du code d'accès au podium, puis la revanche.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { MAITRE } from './codes.mjs';
import { PETIT, dresser, jusqua } from './table.mjs';

test('une partie complète à trois téléphones', { timeout: 110000 }, async (t) => {
  const table = await dresser(t, { vues: 'partie' }); const { photo } = table; const tels = {}; let code;
  const L = tels.L = await table.tel('Léa', { debloque: false });

  await t.test('le code d’accès : refusé s’il est faux, demandé une seule fois', async () => {
    await photo(L, 'acces'); await L.debloquer('FAUX-1234'); await L.page.getByText('Ce code ne marche pas').waitFor(); assert.equal(await L.bouton('Créer une partie').count(), 0); assert.equal(await table.base.lire('chefderang'), null);
    await L.debloquer(' tester 0001 '); await L.bouton('Créer une partie').waitFor(); await L.page.reload(); await L.bouton('Créer une partie').waitFor(); assert.equal(await L.page.locator('#acces').count(), 0); await photo(L, 'accueil');
  });
  await t.test('créer la partie, la rejoindre par code ou par lien', async () => {
    code = await L.creer(0); assert.match(code, /^[A-Z]{4}$/); const T = tels.T = await table.tel('Tom', { appareil: PETIT }); await T.rejoindre(code, 3);
    const Z = tels.Z = await table.tel('Zoé', { adresse: `${table.url}#${code}`, debloque: false }); assert.match(await Z.texte(), new RegExp(`salle ${code}`)); await Z.debloquer(MAITRE); await Z.page.waitForSelector('#pseudo'); await Z.profil('Entrer dans la salle', 2); // le code maître marche aussi, et le lien s'ouvre juste après
    await jusqua(async () => (await L.page.locator('.joueurs li:not(.libre)').count()) === 3, 'trois joueurs'); assert.ok(await L.bouton('Désigne le plus jeune').isDisabled()); assert.equal(await T.page.locator('.choix-jeune').count(), 0, 'seul l’hôte désigne');
    await L.page.locator('.choix-jeune button', { hasText: 'Tom' }).click(); await L.bouton('Lancer la partie').waitFor(); await photo(L, 'salon', { fullPage: true }); await photo(T, 'salon-invite', { fullPage: true }); await L.bouton('Lancer la partie').click();
  });

  const { L: lea, T: tom, Z: zoe } = tels; const joueurs = [lea, tom, zoe]; const lire = async () => J.relire(await table.salle(code, 'etat')); const s = await table.salle(code, 'joueurs'); const parId = Object.fromEntries(Object.entries(s).map(([id, j]) => [id, joueurs.find((x) => x.nom === j.nom)]));
  const points = Object.fromEntries(Object.keys(s).map((id) => [id, 0])); const vu = { choix: 0, services: 0, pourboires: 0, gourmand: 0 };
  // Chaque téléphone montre son menu, jamais celui des autres ; tous montrent les mêmes scores, le même marché et tous les garde-mangers.
  const verifier = async (e) => {
    await Promise.all(Object.entries(parId).map(async ([id, x]) => {
      await jusqua(async () => (await x.page.locator('.scores b').allInnerTexts()).join() === e.table.map((k) => e.places[k].points).join() && (await x.page.locator('.barre-titre').innerText()) === `Manche ${e.manche}`, `${x.nom} : scores à jour`);
      const choix = e.phase === 'choix' && J.attendu(e) === id; if (!choix) { await x.page.locator('.menu-secret h2', { hasText: J.MENUS[e.places[id].menu].nom }).waitFor(); assert.deepEqual((await x.page.locator('.marche .carte > b').allInnerTexts()).sort(), (e.phase === 'marche' ? [] : e.marche).map((c) => J.INGREDIENTS[c].nom).sort()); }
      const html = await x.page.content(); const publics = e.coups.map((c) => c.m); for (const k of e.table) if (k !== id && !publics.includes(e.places[k].menu)) assert.ok(!html.includes(`>${J.MENUS[e.places[k].menu].nom}<`), 'le menu des autres reste secret');
      const gardes = await x.page.locator('.tablee .carte > b').allInnerTexts(); assert.deepEqual(gardes.sort(), e.table.flatMap((k) => e.places[k].garde).map((c) => J.INGREDIENTS[c].nom).sort(), 'tous les garde-mangers sont visibles');
    }));
  };
  await t.test('jouer jusqu’à la fin, en ne touchant que l’écran', async () => {
    let e = await jusqua(async () => { const x = await lire(); return x.places && x; }, 'la partie commence'); assert.equal(parId[e.chef].nom, 'Tom', 'le plus jeune est le premier chef de rang');
    const suivre = async () => { const { coup } = e; e = await jusqua(async () => { const x = await lire(); return x.coup > coup && x; }, 'le coup est joué'); };
    while (e.phase !== 'podium') {
      if (e.manche <= 3 || e.phase === 'choix') await verifier(e); const id = J.attendu(e); const x = parId[id]; const autres = joueurs.filter((y) => y !== x); const avant = e;
      if (e.phase === 'marche') { await x.bouton('Révéler le marché').waitFor(); for (const y of autres) await jusqua(async () => (await y.bouton('Révéler le marché').count()) === 0, 'seul le chef de rang révèle'); if (e.manche === 2) await photo(x, 'manche-suivante', { fullPage: true }); await x.bouton('Révéler le marché').click(); await suivre(); assert.equal(e.marche.length, 4); } else if (e.phase === 'sens') { if (e.manche === 2) { await photo(x, 'sens', { fullPage: true }); await photo(autres[0], 'sens-autre'); } await x.bouton(e.manche % 2 ? /Sens des aiguilles/ : /L’autre sens/).click(); await suivre(); assert.equal(e.sens, e.manche % 2 ? 'horaire' : 'antihoraire'); } else if (e.phase === 'service') {
        for (const y of autres) await jusqua(async () => (await y.page.locator('.marche button').count()) === 0, 'on ne touche le marché qu’à son tour');
        const a = J.compter(e.places[id].garde); const besoin = J.MENUS[e.places[id].menu].familles; const manque = e.marche.find((c) => (a[J.familleDe(c)] || 0) < (besoin[J.familleDe(c)] || 0)) || e.marche[0];
        if (e.manche === 3) await photo(x, 'service', { fullPage: true }); await x.page.locator('.marche button', { has: x.page.locator(`b:text-is("${J.INGREDIENTS[manque].nom}")`) }).click(); await suivre();
      } else {
        vu.choix++; await photo(x, 'choix', { fullPage: true }); const { familles } = J.MENUS[e.places[id].menu]; assert.equal(await x.bouton('Servir ce menu').count(), 0, 'il faut choisir'); assert.ok(await x.page.locator('.choix-cartes > .bouton').isDisabled());
        const l = J.cartesPossibles(e.places[id].menu, e.places[id].garde).reverse(); const n = J.compter(l); const prises = Object.entries(familles).flatMap(([f, k]) => l.filter((c) => J.familleDe(c) === f).slice(0, k)); for (const c of prises) if (n[J.familleDe(c)] > familles[J.familleDe(c)]) await x.page.locator('.choix-cartes .carte', { has: x.page.locator(`b:text-is("${J.INGREDIENTS[c].nom}")`) }).click();
        await x.bouton('Servir ce menu').click(); await suivre(); const servi = [...e.coups].reverse().find((c) => c.j === id); assert.deepEqual([...servi.u].sort(), [...prises].sort(), 'les cartes choisies sont celles qui partent'); assert.ok(!e.places[id].garde.some((c) => prises.includes(c)));
      }
      const servis = (y) => y.coups.filter((c) => c.m); if (avant.phase !== 'marche' && servis(e).length > servis(avant).length) {
        const c = servis(e).pop(); vu.services++; const { niveau } = J.MENUS[c.m]; if (niveau !== 'jour') vu.gourmand++; points[c.j] += { jour: 4, gourmand: 6, degustation: 8 }[niveau]; if (c.p) { vu.pourboires++; assert.equal(c.p, avant.chef); points[c.p] += 1; } for (const k of e.table) assert.equal(e.places[k].points, points[k]);
        for (const y of joueurs) await y.page.locator('.message', { hasText: J.MENUS[c.m].nom }).waitFor(); await photo(autres[0], 'menu-servi');
      }
    }
    assert.ok(vu.services >= 3 && vu.pourboires && vu.gourmand, JSON.stringify(vu)); assert.ok(Math.max(...Object.values(points)) >= 20);
  });
  await t.test('le podium, puis la revanche', async () => {
    const l = J.classement(await lire()); for (const x of joueurs) { await x.page.waitForSelector('.podium'); assert.deepEqual((await x.page.locator('.classement .score').allInnerTexts()).map((y) => parseInt(y, 10)), l.map((j) => j.points)); assert.match(await x.consigne(), x === parId[l[0].id] ? /Tu gagnes/ : new RegExp(`${parId[l[0].id].nom} gagne`)); }
    await photo(lea, 'podium', { fullPage: true }); await photo(tom, 'podium-petit'); assert.equal(await tom.bouton('Rejouer').count(), 0); await lea.bouton('Rejouer').click(); await Promise.all(joueurs.map((x) => x.page.waitForSelector('.table'))); const e = await lire(); assert.equal(e.partie, 2); assert.ok(Object.values(e.places).every((p) => p.points === 0 && !p.garde.length));
  });
  assert.deepEqual(table.erreurs(), []);
});

// La partie complète, comme un soir : trois téléphones, quatre manches, le podium, l'image, la revanche.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import jsqrModule from 'jsqr';
import { PNG } from 'pngjs';
import { PETIT } from './telephones.mjs';
import { CARTES, attendre, dresser, jusqua } from './table.mjs';

const lireQR = (png) => { const { data, width, height } = PNG.sync.read(png); return (jsqrModule.default || jsqrModule)(new Uint8ClampedArray(data), width, height)?.data; };
const V = 'V'; // la vraie définition
// Ce que chacun écrit et vote, manche par manche. Tom passe la troisième.
const PLAN = [
  { L: ['petit chapeau que portent les moules quand il pleut', V, 'T'], T: ['Sauce ratée que tout le monde trouve délicieuse par politesse', 'L', 'L'], Z: ['Danse de famille interdite dans trois départements', 'L', 'T'] },
  { L: ['Chaussette qui a décidé de vivre seule', 'T', 'Z'], T: ['outil pour visser les nuages', V, 'Z'], Z: ['Oncle qui raconte toujours la même blague au dessert !', V, V] },
  { L: ['Bruit que fait un frigo quand il s’ennuie', 'Z', 'Z'], T: null, Z: ['Fromage tellement fort qu’il ouvre la porte tout seul', V, 'L'] },
  { L: ['Pull tricoté par quelqu’un qui a changé d’avis', V, 'T'], T: ['Petit silence gênant après une mauvaise blague', V, 'L'], Z: ['Animal qui dort debout pour impressionner les vaches', 'L', 'T'] }
];
// Les règles d'Anthony, réécrites ici sans regarder le code du jeu : +2 la vraie, +1 par vote reçu, +1 la plus drôle, tout double à la dernière.
function compter(m) {
  const p = { L: 0, T: 0, Z: 0 }; const rires = { L: 0, T: 0, Z: 0, V: 0 };
  for (const [, vrai, drole] of Object.values(PLAN[m]).filter(Boolean).map((x) => [0, x[1], x[2]])) { if (vrai !== V) p[vrai] += 1; rires[drole] += 1; }
  for (const [k, x] of Object.entries(PLAN[m])) if (x && x[1] === V) p[k] += 2;
  const max = Math.max(...Object.values(rires)); for (const k of 'LTZ') if (rires[k] === max) p[k] += 1;
  return m === PLAN.length - 1 ? { L: p.L * 2, T: p.T * 2, Z: p.Z * 2 } : p;
}
const debut = (s) => s.toLocaleLowerCase('fr').slice(0, 14);

test('une partie complète à trois téléphones, puis la revanche', async (t) => {
  const table = await dresser(t, { vues: 'partie' }); const { base, photo } = table;
  const L = await table.tel('Léa', process.env.VUES ? {} : { reducedMotion: 'reduce' }); const T = await table.tel('Tom', { appareil: PETIT }); const tous = { L, T }; const code = await L.creer(0);
  const chacun = (f) => Promise.all(Object.entries(tous).map(([k, x]) => f(x, k)));

  await t.test('la salle a un code de 4 lettres et un QR code qui y mène', async () => {
    assert.match(code, /^[A-Z]{4}$/); await T.rejoindre(code, 3);
    const lien = lireQR(await L.page.locator('.vers-qr .qr').screenshot()); assert.equal(lien, `${table.url}#${code}`);
    tous.Z = await table.tel('Zoé', { adresse: lien }); await tous.Z.page.waitForSelector('#pseudo'); await tous.Z.profil('Entrer dans la salle', 2); // comme avec l'appareil photo : le lien ouvre directement la salle
    await chacun((x) => jusqua(async () => (await x.page.locator('.joueurs li:not(.libre)').count()) === 3, 'trois joueurs au salon')); await photo(L, 'salon');
  });
  await t.test('l’hôte règle la partie, les autres voient ses choix', async () => {
    assert.equal(await L.page.locator('.segments button[aria-pressed=true]').allInnerTexts().then((x) => x.join()), '60,4', 'réglages de départ');
    assert.equal(await tous.T.page.locator('.segments').count(), 0, 'seul l’hôte règle'); await L.page.getByRole('button', { name: '45' }).click();
    await jusqua(async () => (await T.texte()).includes('45\u00a0secondes'), 'le réglage arrive chez Tom'); await photo(T, 'salon-invite');
  });

  const mots = []; const eclairs = []; const total = { L: 0, T: 0, Z: 0 }; await L.bouton('Lancer la partie').click();
  for (let m = 0; m < 4; m++) {
    await t.test(`manche ${m + 1}`, async () => {
      const plan = PLAN[m]; await chacun((x) => x.ecran('annonce')); const annonces = await chacun((x) => x.texte()); const eclair = /Manche éclair/.test(annonces[0]); eclairs.push(eclair);
      for (const a of annonces) { assert.match(a, new RegExp(`Manche ${m + 1}\\s+sur 4`)); assert.equal(/Manche éclair/.test(a), eclair); assert.equal(/Manche finale/.test(a), m === 3); assert.ok(!CARTES.some((c) => a.includes(c.mot)), 'le mot reste caché pendant l’annonce'); }
      await photo(L, `m${m + 1}-annonce`, 400); await L.page.waitForSelector('.retourne.vu'); await photo(L, `m${m + 1}-mot`, 550);

      // Écriture
      const vus = await chacun((x) => x.page.locator('.ecriture .mot').innerText()); assert.equal(new Set(vus).size, 1, 'le même mot sur tous les téléphones'); const carte = CARTES.find((c) => c.mot === vus[0]); assert.ok(carte, 'un des 40 mots'); assert.ok(!mots.includes(carte.mot), 'jamais deux fois le même mot'); mots.push(carte.mot);
      assert.ok((await L.texte()).includes(carte.prononciation), 'la prononciation'); const chrono = Number(await L.page.locator('.chrono b').innerText()); const attendu = eclair ? 30 : 45; assert.ok(chrono <= attendu && chrono > attendu - 4, `chrono ${chrono} pour ${attendu}`);
      if (m === 0) {
        await L.ecrire('un deux trois quatre cinq six sept huit neuf dix onze douze treize', false); assert.match(await L.texte(), /13\s\/\s12 mots/); assert.ok(await L.page.locator('.copie .bouton').isDisabled(), 'envoi bloqué à 13 mots'); await L.page.press('#definition', 'Enter'); await photo(L, 'trop-de-mots');
        await L.page.waitForTimeout(300); assert.equal((await table.salle(code, 'manches')), null, 'rien n’est parti'); await L.page.fill('#definition', 'un deux trois quatre cinq six sept huit neuf dix onze douze'); assert.ok(await L.page.locator('.copie .bouton').isEnabled(), 'douze mots passent');
        await L.page.fill('#definition', carte.definition); await L.page.locator('.copie .bouton').click(); await jusqua(async () => (await L.texte()).includes('c’est la vraie définition'), 'recopier la vraie est refusé');
      }
      for (const [k, x] of Object.entries(tous)) if (plan[k]) { await x.ecrire(plan[k][0]); if (k === 'L') { await L.page.waitForSelector('.envoyee'); await photo(L, `m${m + 1}-envoyee`, 500); } }
      if (!plan.T) { const e = await table.salle(code, 'etat'); await base.modifier(`motbidon/salles/${code}/etat`, { debut: e.debut - e.duree + 6000 }); await jusqua(async () => (await T.page.locator('.chrono.presse').count()) === 1, 'le chrono presse'); await photo(T, 'chrono-presse'); } // on avance l'horloge : Tom n'écrira rien
      await chacun((x) => x.ecran('vote'));

      // Vote
      const vraie = carte.definition.replace(/'/g, '’'); const texte = (k) => (k === V ? vraie : new RegExp(debut(plan[k][0]).replace(/[!.]/g, '.'), 'i')); const lus = await chacun((x) => x.page.locator('.definition .texte').allInnerTexts());
      const propres = lus.map((l) => l.map((d) => d.split('\n')[0])); for (const l of propres) { assert.deepEqual(l, propres[0], 'le même ordre partout'); assert.equal(l.length, Object.values(plan).filter(Boolean).length + 1, 'toutes les définitions, plus la vraie'); for (const d of l) assert.match(d, /^\p{Lu}.*(\.|!)$/u, 'toutes présentées pareil'); }
      for (const nom of ['Léa', 'Tom', 'Zoé']) assert.ok(!(await L.page.locator('.definitions').innerHTML()).includes(nom), 'vote anonyme');
      await photo(L, `m${m + 1}-vote`, 300);
      for (const [k, x] of Object.entries(tous)) {
        if (!plan[k]) { assert.match(await x.texte(), /Tu regardes cette manche/); assert.equal(await x.page.locator('button.definition').count(), 0, 'pas de vote pour qui a passé'); await photo(x, 'passe'); continue; }
        assert.equal(await x.page.locator('.definition.mienne').count(), 1); assert.equal(await x.page.locator('button.definition').count(), propres[0].length - 1, 'impossible de voter pour la sienne');
        await x.voter(texte(plan[k][1]), texte(plan[k][2])); if (k === 'L') { await photo(L, `m${m + 1}-a-vote`, 300); }
      }

      // Révélation
      await chacun((x) => x.ecran('revelation')); await L.page.waitForSelector('.officielle'); assert.ok((await L.page.locator('.officielle').innerText()).includes(vraie)); await L.page.waitForSelector('.bilan', { timeout: 9000 });
      const noms = { L: 'Léa', T: 'Tom', Z: 'Zoé' }; const trouveurs = Object.keys(noms).filter((k) => plan[k]?.[1] === V); for (const k of trouveurs) assert.ok((await L.page.locator('.trouvee:not(.qui)').innerText()).includes(noms[k]), `${noms[k]} a trouvé`);
      const amuses = Object.keys(noms).filter((k) => plan[k]?.[2] === V); const rire = L.page.locator('.trouvee.qui'); assert.equal(await rire.count(), amuses.length ? 1 : 0); for (const k of amuses) assert.ok((await rire.innerText()).includes(noms[k]), 'qui a trouvé la vraie la plus drôle se voit aussi');
      for (const k of Object.keys(noms).filter((x) => plan[x])) {
        const bloc = await L.page.locator('.revelation .definition', { hasText: texte(k) }).innerText(); assert.ok(bloc.includes(noms[k]), 'l’auteur est dévoilé'); const victimes = Object.keys(noms).filter((x) => plan[x]?.[1] === k); const rieurs = Object.keys(noms).filter((x) => plan[x]?.[2] === k);
        assert.equal(/A piégé/.test(bloc), victimes.length > 0); for (const x of [...victimes, ...rieurs]) assert.ok(bloc.includes(noms[x]), 'on voit qui a voté quoi'); assert.equal(/A fait rire/.test(bloc), rieurs.length > 0);
      }
      const gain = compter(m); await photo(L, `m${m + 1}-revelation`); await L.page.locator('.bilan').scrollIntoViewIfNeeded(); await photo(L, `m${m + 1}-bilan`, 200);
      await chacun(async (x, k) => { const b = await x.page.waitForSelector('.bilan'); const bilan = await b.innerText(); if (!plan[k]) assert.match(bilan, /Tu passais cette manche/); else assert.ok(new RegExp(gain[k] ? `\\+${gain[k]}\\b` : 'Ta manche\\s+0').test(bilan), `${k} attend ${gain[k]} : ${bilan}`); });
      for (const k of 'LTZ') total[k] += gain[k];

      // Classement
      assert.equal(await T.bouton('Voir le classement').count(), 0, 'c’est l’hôte qui passe à la suite'); await L.bouton('Voir le classement').click(); await chacun((x) => x.ecran('classement')); await photo(L, `m${m + 1}-classement-avant`); await L.bouton(m === 3 ? 'Voir le podium' : 'Manche suivante').waitFor(); await photo(L, `m${m + 1}-classement`, 600);
      const attendus = Object.entries(total).map(([k, n]) => [noms[k], n]).sort((a, b) => b[1] - a[1]);
      await chacun(async (x) => { await jusqua(async () => (await x.page.locator('.lignes .score').allInnerTexts()).map(Number).sort((a, b) => b - a).join() === attendus.map((a) => a[1]).join(), 'scores posés'); await attendre(1100); const lignes = await x.page.locator('.lignes li').evaluateAll((l) => l.map((li) => [li.querySelector('.nom').textContent, Number(li.querySelector('.score').textContent), new DOMMatrix(getComputedStyle(li).transform).m42]).sort((a, b) => a[2] - b[2])); assert.deepEqual(lignes.map((l) => l[1]), attendus.map((a) => a[1]), 'classement trié'); for (const [nom, n] of attendus) assert.equal(lignes.find((l) => l[0] === nom)[1], n, `score de ${nom}`); });
      await L.bouton(m === 3 ? 'Voir le podium' : 'Manche suivante').click();
    });
  }

  await t.test('une seule manche éclair, jamais la première ni la dernière', () => { assert.equal(eclairs.filter(Boolean).length, 1); assert.equal(eclairs[0], false); assert.equal(eclairs[3], false); });
  await t.test('le podium, les titres et l’image', async () => {
    assert.deepEqual(total, { L: 11, T: 10, Z: 7 }, 'le total prévu à la main'); await chacun((x) => x.ecran('podium')); await photo(L, 'podium', 3300); await L.page.waitForSelector('.titres'); const texte = await L.texte(); assert.match(texte, /Léa l’emporte/);
    const fiche = async (nom) => L.page.locator('.titres > ul > li', { has: L.page.locator('.nom', { hasText: nom }) }).innerText(); assert.match(await fiche('Léa'), /11\spts[\s\S]*Champion du Mot Bidon[\s\S]*Meilleur bluffeur[\s\S]*Tombe dans tous les panneaux/); assert.match(await fiche('Tom'), /10\spts[\s\S]*Roi de la rigolade/); assert.match(await fiche('Zoé'), /7\spts[\s\S]*Tombe dans tous les panneaux/);
    await photo(L, 'podium-titres', 400, { fullPage: true });
    await L.bouton('Image du podium').click(); const [fichier] = await Promise.all([L.page.waitForEvent('download'), L.page.getByRole('link', { name: 'Enregistrer l’image' }).click()]); assert.match(fichier.suggestedFilename(), /^mot-bidon-podium-\d{4}-\d\d-\d\d\.png$/);
    const png = fs.readFileSync(await fichier.path()); const { width, height } = PNG.sync.read(png); assert.equal(width, 1080); assert.ok(height >= 1350); if (process.env.VUES) fs.writeFileSync(`${process.env.VUES}/partie/image-podium.png`, png); await photo(L, 'image'); await L.page.getByRole('button', { name: 'Fermer' }).click();
  });
  await t.test('la revanche en un tap : mêmes joueurs, nouveaux mots, scores à zéro', async () => {
    assert.equal(await T.bouton('Revanche').count(), 0, 'c’est l’hôte qui relance'); await L.bouton('Revanche').click(); await chacun((x) => x.ecran('annonce')); await chacun((x) => x.ecran('ecriture')); const { etat, joueurs } = await table.salle(code); assert.equal(Object.keys(joueurs).length, 3); assert.equal(etat.partie, 2); assert.equal(etat.manche, 1);
    const nouveaux = etat.cartes.map((id) => CARTES.find((c) => c.id === id).mot); assert.equal(nouveaux.filter((x) => mots.includes(x)).length, 0, 'que des mots nouveaux'); assert.deepEqual(new Set(await chacun((x) => x.page.locator('.mot').innerText())), new Set([nouveaux[0]]));
    await chacun((x, k) => x.ecrire(`Nouvelle définition de ${k}`)); await chacun((x) => x.ecran('vote')); const vraie = CARTES.find((c) => c.mot === nouveaux[0]).definition.replace(/'/g, '’'); await chacun((x, k) => x.voter(vraie, `Nouvelle définition de ${k === 'L' ? 'T' : 'L'}`)); await chacun((x) => x.ecran('revelation')); await L.bouton('Voir le classement').click({ timeout: 12000 });
    await jusqua(async () => (await L.page.locator('.lignes .score').allInnerTexts()).sort().join() === '2,2,3', 'on repart de zéro : 2, 2 et 3 points');
  });
  await t.test('aucune erreur dans les navigateurs', () => assert.deepEqual(table.erreurs(), []));
});

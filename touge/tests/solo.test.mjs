// Seul sur son téléphone : les fantômes, le contre-la-montre, et la progression gardée en mémoire. Sans base et sans réseau.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { attendre, dresser, jusqua } from './table.mjs';

const garde = (x, cle) => x.garde(cle); const placer = (x, f) => x.placer(f); const partir = async (x, voiture) => { await x.garage('Au départ', voiture); await x.ecran('course'); };

test('en solo', { concurrency: 3 }, async (t) => {
  const T = await dresser(t, { vues: 'solo', sansBase: true }); const essais = [];
  // Tout doit marcher en avion : la moindre demande hors du site est une faute.
  const tel = async (nom) => { const x = await T.tel(nom); await x.isoler(); return x; };

  essais.push(t.test('contre les fantômes : une victoire ouvre le col suivant', async () => {
    const x = await tel('Léa'); await x.bouton('Solo').click(); await x.ecran('solo'); assert.equal(await x.page.locator('.cols button:disabled').count(), 5, 'un seul col ouvert au début'); assert.match(await x.texte(), /Gagne encore 1 course pour l’ouvrir/); await partir(x, 'Mizuda Toupie R');
    let s = await garde(x, 'course'); const fantomes = Object.values(s.joueurs).filter((j) => j.fantome); assert.equal(fantomes.length, 3); assert.equal(new Set(Object.values(s.joueurs).map((j) => j.couleur)).size, 4); assert.equal(await x.page.locator('.voiture:not(.engin-route)').count(), 4);
    await x.jouer('Normal'); await x.ecran('recit'); assert.equal(await x.page.locator('.recit li').count(), 4, 'les fantômes ont choisi tout seuls'); await attendre(900); await x.page.locator('.tableau').click(); await jusqua(async () => (await garde(x, 'course')).etat.phase !== 'recit', 'un tap passe le récit', 2500); s = await garde(x, 'course'); assert.ok(s.etat.pilotes.moi.pos >= 0);
    await placer(x, (e) => { Object.assign(e, { phase: 'choix', tour: 14, duels: null, recit: null, imprevus: {}, raccourcis: {} }); e.pilotes.moi = { ...e.pilotes.moi, pos: 36, stand: null, limite: null }; for (const f of ['f1', 'f2', 'f3']) e.pilotes[f].pos = 20 + Number(f[1]) * 2; }); assert.match(await x.texte(), /Tour 14/, 'la course reprend après un rechargement'); await x.jouer('Prudent'); await x.ecran('recit'); await x.passer(); await x.ecran('podium'); assert.equal(await x.titre(), 'Tu gagnes !'); assert.match(await x.texte(), /Nouveau col ouvert Col du Galibier/); await T.photo(x, 'victoire', 300);
    assert.equal(await garde(x, 'victoires'), 1); await x.bouton('Autre col, autre voiture').click(); await x.ecran('solo'); assert.equal(await x.page.locator('.cols button:disabled').count(), 4); assert.match(await x.page.locator('.cols button').first().innerText(), /Record\s*14/); await x.page.locator('.cols button', { hasText: 'Galibier' }).click(); await partir(x); assert.equal(await x.page.locator('.nom-col').textContent(), 'Col du Galibier'); assert.deepEqual(x.dehors, []);
  }));
  essais.push(t.test('perdre n’ouvre rien', async () => {
    const x = await tel('Tom'); await x.bouton('Solo').click(); await partir(x); await x.ecran('allures'); await placer(x, (e) => { Object.assign(e, { imprevus: {}, raccourcis: {} }); e.pilotes.moi.pos = 3; for (const f of ['f1', 'f2', 'f3']) e.pilotes[f].pos = 36; /* tous les trois : une sortie de route ne les arrête pas tous */ }); await x.jouer('Prudent'); await x.ecran('recit'); await x.passer(); await x.ecran('podium'); assert.match(await x.titre(), / gagne !$/); assert.equal(await garde(x, 'victoires'), null); assert.equal(await garde(x, 'records'), null, 'sans passer la ligne, pas de temps'); assert.equal(await x.page.locator('.gain').count(), 0);
  }));
  essais.push(t.test('contre-la-montre : le record se garde, se bat, et ne se perd pas', async () => {
    const x = await tel('Zoé'); await x.bouton('Solo').click(); await x.bouton('Contre-la-montre').click(); await partir(x); assert.equal(await x.page.locator('.voiture:not(.engin-route)').count(), 1, 'seul sur la route'); await x.ecran('allures'); assert.match(await x.texte(), /Premier essai/); assert.equal(await x.page.locator('.chrono').count(), 0, 'aucune limite de temps');
    const finir = async (tour) => { await placer(x, (e) => { Object.assign(e, { tour, imprevus: {}, raccourcis: {} }); e.pilotes.moi.pos = 36; }); await x.jouer('Prudent'); await x.ecran('recit'); await x.passer(); await x.ecran('podium'); };
    await finir(16); assert.equal(await x.titre(), '16 tours'); assert.match(await x.texte(), /Premier record 16 tours/); assert.equal(await garde(x, 'victoires'), null, 'un contre-la-montre n’est pas une victoire'); await x.bouton('Battre mon record').click(); await x.ecran('allures'); assert.match(await x.texte(), /Record : 16 tours/); await finir(13); assert.match(await x.texte(), /Record battu 13 tours, contre 16 avant/); await T.photo(x, 'record', 300); await x.bouton('Battre mon record').click(); await x.ecran('allures'); await finir(15); assert.match(await x.texte(), /Ton record reste à 13 tours/); const r = await garde(x, 'records'); assert.equal(r.marmottes.tours, 13); assert.deepEqual(x.dehors, []);
  }));
  essais.push(t.test('l’ancienne route est oubliée une fois : ses records s’effacent, les cols ouverts restent', async () => {
    const x = await tel('Max'); await x.page.evaluate(() => { localStorage.clear(); localStorage.setItem('touge-victoires', '3'); localStorage.setItem('touge-records', '{"marmottes":{"tours":9,"voiture":"tanuki"}}'); localStorage.setItem('touge-course', '{"solo":"course","etat":{"phase":"choix","col":"marmottes"},"joueurs":{"moi":{"voiture":"tanuki"}}}'); }); await x.page.reload(); await x.ecran('accueil');
    assert.deepEqual([await garde(x, 'records'), await garde(x, 'course'), await garde(x, 'victoires')], [null, null, 3]); assert.equal(await x.page.getByText('Reprendre la course').count(), 0); await x.page.evaluate(() => localStorage.setItem('touge-records', '{"marmottes":{"tours":12,"voiture":"tanuki0tv"}}')); await x.page.reload(); await x.bouton('Solo').click(); assert.match(await x.page.locator('.cols button').first().innerText(), /Record\s*12/, 'une seule fois'); assert.equal(await x.page.locator('.cols button:disabled').count(), 2);
  }));
  essais.push(t.test('quitter, revenir, reprendre : la course attend', async () => {
    const x = await tel('Papi'); await x.bouton('Solo').click(); await partir(x); await x.jouer('Normal'); await x.page.goBack(); await x.page.getByRole('dialog', { name: 'Quitter la course' }).waitFor(); await x.bouton('Annuler').click(); await x.ecran('course'); await jusqua(async () => J.cleTour((await garde(x, 'course')).etat) !== 'p1t1', 'le tour 2', 20000).catch(() => {});
    await x.page.goto(new URL(T.url).href); await x.bouton('Reprendre la course en solo').click(); await x.ecran('course'); await x.page.getByRole('button', { name: 'Menu' }).click(); await x.bouton('Quitter').click(); await x.page.getByRole('dialog').getByRole('button', { name: 'Quitter' }).click(); await x.ecran('accueil'); assert.equal(await garde(x, 'course'), null); assert.equal(await x.page.getByText('Reprendre la course').count(), 0); assert.deepEqual(x.dehors, []);
  }));
  await Promise.all(essais); assert.deepEqual(T.erreurs(), []);
});

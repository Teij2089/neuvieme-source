// Premiers pas d'un nouveau joueur en 3D, sur un téléphone simulé : l'encadré « Comment jouer » juste après le code, « Commencer l'enquête »
// qui ouvre la scène, le bouton « ? » pendant la partie, le joueur qui revient, la partie en cours jamais remplacée.
//   npm run test:accueil
import { test, before, after } from 'node:test';
import { assert, C, EPISODES3, T, loadCase3, serve3, launch, phone, go, hash, text, create, signal, settle, spots, link } from './helpers.mjs';

let S, relief, plat; // deux navigateurs : l'un affiche la 3D, l'autre non (bien plus rapide, et tout y est en listes)
before(async () => { S = await serve3({ codes: true }); [relief, plat] = await Promise.all([launch(), launch({ gl: false })]); });
after(async () => { await Promise.all([relief.close(), plat.close()]); await S.close(); });

// La hauteur qui reste sous la barre d'adresse d'un iPhone 13.
const TEL = { w: 390, h: 664, open: false }; const CODES = Object.keys(T).filter((k) => k !== 'other' && k !== 'master').map((k) => T[k]); // dans l'ordre des épisodes
const enter = async (p, code) => { await p.fill('#acc', code); await p.tap('#accf button'); await p.waitForFunction(() => { const m = document.querySelector('#accmsg'); return !document.querySelector('#acc') || (m && m.textContent && m.textContent !== 'Vérification…'); }); };
const vue = (p, sel) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { entier: r.width > 0 && r.top >= document.querySelector('.topbar').getBoundingClientRect().bottom - 1 && r.bottom <= innerHeight + 1, haut: r.height }; }, sel);
const deborde = (p) => p.evaluate(() => Math.max(document.documentElement.scrollWidth, document.querySelector('.topbar').scrollWidth) - document.documentElement.clientWidth);
const lettres = (p, sel) => p.evaluate((s) => Math.min(...[...document.querySelectorAll(s)].filter((x) => x.textContent.trim()).map((x) => parseFloat(getComputedStyle(x).fontSize))), sel);
const partie = (p) => p.evaluate(() => { const { GAME, G } = window.NS_APP; return { gid: GAME.gid, log: GAME.log.map((e) => [e.k, e.d]), act: G.act }; });
const rien = async (p, ou) => assert.equal(await p.locator('#main .howto').count(), 0, ou + ' : pas d’encadré');
const aide = async (p, ou) => { await p.tap('#helpBtn'); await p.waitForSelector('#dlg[open] .howto'); const t = (await text(p, '#dlg .howto')).replace(/\s+/g, ' '); assert.ok((await deborde(p)) <= 0, ou); return t; };
const fermer = async (p) => { await p.tap('#helpOk'); await p.waitForFunction(() => !document.querySelector('#dlg').open); };
const scene1 = (c) => c.ext.scenes.find((s) => (s.act || 1) === 1 && !s.dark && !s.timed).id;

test('Nouveau joueur en 3D : code, encadré en 3 étapes, « Commencer l’enquête », la scène et ses points à toucher, « ? », retour', async () => {
  const errors = []; const p = await phone(relief, S.app, errors, 'neuf', TEL);
  await p.waitForSelector('#acc'); await rien(p, 'avant le code'); assert.match(await aide(p, 'avant le code'), /Observe la scène Tourne autour avec un doigt/); await fermer(p);
  await enter(p, T.ep); await p.waitForSelector('.ep3.first .howto'); await settle(p); await p.evaluate(() => document.fonts.ready);
  const t = (await text(p, '.howto')).replace(/\s+/g, ' '); for (const mot of ['Observe la scène Tourne autour avec un doigt. Touche les points.', 'Consulte les documents Dans « Dossier »', 'Accuse Quand tu sais qui a fait quoi', 'un ticket prouve 15 h, c’est un indice']) assert.ok(t.includes(mot), `« ${mot} » absent de « ${t} »`);
  for (const s of ['.howto', '#commencer']) assert.equal((await vue(p, s)).entier, true, s + ' se voit en entier sans faire défiler'); assert.ok((await vue(p, '#commencer')).haut >= 56, 'gros bouton'); assert.ok((await lettres(p, '.howto *, #commencer')) >= 16, 'pas de texte minuscule'); assert.ok((await deborde(p)) <= 0);
  await p.tap('#commencer'); await p.waitForFunction((h) => location.hash === h, '#/scene/' + scene1(C)); await settle(p); assert.equal(await p.evaluate(() => window.NS3D.stage.ok), true); assert.equal((await partie(p)).act, 1);
  // Des points brillent dans la scène, à portée de doigt : on ne se demande pas où toucher.
  const points = Object.keys(await spots(p)); assert.ok(points.length >= 2, 'points à toucher : ' + points); const avant = await partie(p);
  assert.match(await aide(p, 'dans la scène'), /Observe la scène Tourne autour/); assert.equal(await p.locator('#dlg details').count(), 1, 'l’introduction se lit ici'); await fermer(p); await settle(p);
  assert.equal(await hash(p), '#/scene/' + scene1(C)); assert.deepEqual(Object.keys(await spots(p)).sort(), points.sort(), 'la scène est restée telle quelle'); assert.deepEqual(await partie(p), avant); assert.ok((await deborde(p)) <= 0);
  // « Dossier », en bas, comme le dit l'encadré.
  await p.tap('#tabbar a[href="#/pieces"]'); await p.waitForSelector('#main a[href="#/p/A01"]', { state: 'attached' }); assert.equal(await hash(p), '#/pieces'); await settle(p); assert.ok((await text(p)).includes(C.pieces[0].title.replace(/<[^>]+>/g, '')), 'les documents');
  await p.goto(S.app); await p.waitForSelector('#ouvrir'); await rien(p, 'joueur qui revient'); assert.match(await text(p, '#ouvrir'), /Reprendre l’enquête/); assert.equal(await p.locator('#commencer').count(), 0);
  // Rien n'est écrit chez le jeu d'origine.
  const keys = await p.evaluate(() => Object.keys(localStorage)); assert.deepEqual(keys.filter((k) => !/^ns3d-|^ns-rdv-off$|^test-init$/.test(k)), []); assert.deepEqual(errors, []); await p.context().close();
});

test('Toutes les enquêtes en 3D : du code à la scène de l’acte I, et la même partie que par le formulaire', async () => {
  const errors = []; await Promise.all(EPISODES3.map(async (e, i) => {
    const c = loadCase3(e); const p = await phone(plat, S.app, errors, e.slug, TEL); await p.waitForSelector('#acc'); await enter(p, CODES[i]); await p.waitForSelector('.ep3.first .howto'); assert.match(await text(p, '.ep3 h1'), new RegExp(e.title)); await p.evaluate(() => document.fonts.ready);
    // Sans la 3D, on ne tourne autour de rien : la première étape le dit autrement.
    const t = await text(p, '.howto'); assert.match(t, /Choisis une zone/); assert.doesNotMatch(t, /Tourne autour/); for (const s of ['.howto', '#commencer']) assert.equal((await vue(p, s)).entier, true, `${e.slug} : ${s} se voit en entier`); assert.ok((await deborde(p)) <= 0, e.slug);
    await p.tap('#commencer'); await p.waitForFunction((h) => location.pathname.endsWith(h[0]) && location.hash === h[1], [`/${e.slug}/`, '#/scene/' + scene1(c)]); await p.waitForSelector('.zones3[open] [data-zn]'); const y = await partie(p); assert.equal(y.act, 1); assert.ok((await deborde(p)) <= 0, e.slug + ' : la scène déborde');
    const q = await phone(plat, S.app + e.slug + '/', errors, e.slug + ', formulaire', { ...TEL, open: true }); await create(q, 1, 'Enquêteur'); await signal([q]); const x = await partie(q); assert.deepEqual(y.log.slice(0, x.log.length), x.log, e.slug); assert.notEqual(x.gid, y.gid);
    await go(p, '#/hub'); assert.equal(await hash(p), '#/hub', 'le bureau s’ouvre sans redemander l’enveloppe'); await p.context().close(); await q.context().close();
  })); assert.deepEqual(errors, []);
});

test('Code tapé sur la page d’un épisode, petit téléphone : l’encadré est sur son accueil', async () => {
  const errors = []; const p = await phone(plat, S.ep, errors, 'page de l’épisode', { ...TEL, w: 360, h: 640 }); await p.waitForSelector('#acc'); await rien(p, 'avant le code'); await enter(p, T.ep); await p.waitForSelector('.hero.first .howto'); await p.evaluate(() => document.fonts.ready);
  assert.match(await text(p, '.howto'), /Choisis une zone.*Dossier/s); assert.equal((await vue(p, '.start')).entier, true); assert.ok((await deborde(p)) <= 0); assert.equal(await p.locator('a[href="#/setup"]').count(), 1, 'jouer à plusieurs reste possible');
  await p.tap('.start'); await p.waitForFunction((h) => location.hash === h, '#/scene/' + scene1(C)); await p.goBack(); await p.waitForSelector('text=Reprendre l’enquête'); await rien(p, 'retour à l’accueil'); assert.deepEqual(errors, []); await p.context().close();
});

test('Joueur qui revient : pas d’encadré imposé, le « ? » suffit ; une partie en cours n’est jamais remplacée', async () => {
  const errors = []; const p = await phone(plat, S.app, errors, 'revient', TEL); await enter(p, T.master); await p.waitForSelector('#commencer');
  // Code maître : une autre enquête se choisit d'un geste, avec le même départ.
  await p.tap('.puces3 button[data-i="1"]'); assert.match(await text(p, '.ep3 h1'), /Un quart de tour/); assert.equal(await p.locator('.ep3.first .howto').count(), 1); assert.match(await p.getAttribute('#commencer', 'href'), /un-quart-de-tour\/#\/debut$/);
  await p.reload(); await p.waitForSelector('#ouvrir'); await rien(p, 'code déjà entré'); assert.equal(await p.locator('#commencer').count(), 0); assert.match(await text(p, '#ouvrir'), /Ouvrir l’enquête/); assert.match(await aide(p, 'écran de choix'), /Consulte les documents/); await fermer(p);
  await p.tap('#ouvrir'); await p.waitForSelector('.hero .emblem, .hero .stack'); await rien(p, 'accueil de l’épisode'); await p.waitForSelector('.start');
  // Partie à deux déjà créée : « Commencer » y ramène, sans rien effacer.
  await create(p, 2, 'Lina'); const avant = await partie(p); assert.equal(avant.log[0][1].n, 2); await p.goto(S.ep + '#/debut'); await p.reload(); await p.waitForFunction(() => /^#\/(hub|signal)/.test(location.hash)); assert.deepEqual(await partie(p), avant);
  await p.goto(S.app); await p.waitForSelector('#ouvrir'); assert.match(await text(p, '#ouvrir'), /Reprendre l’enquête/); assert.deepEqual(errors, []); await p.context().close();
});

test('Écran de choix resté ouvert, ou rouvert par « Retour » : dès qu’une partie existe, l’encadré laisse la place à « Reprendre »', async () => {
  const errors = []; const p = await phone(relief, S.app, errors, 'choix', TEL); await enter(p, T.ep); await p.waitForSelector('#commencer'); await settle(p); const cadre = () => p.evaluate(() => { const r = document.querySelector('#scene3').getBoundingClientRect(); const i = window.NS3D.stage.area(); return { place: Math.round(r.height), vue: Math.round(i.h) }; }); const petit = await cadre();
  // Le téléphone a été rangé un instant : rien n'a changé, l'encadré reste.
  const revoir = () => p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); await revoir(); assert.equal(await p.locator('.ep3.first .howto').count(), 1);
  // La partie commence dans une autre page du même téléphone.
  const q = await p.context().newPage(); await q.goto(S.ep + '#/debut'); await q.waitForFunction(() => /#\/scene\//.test(location.hash)); await q.close();
  await revoir(); await p.waitForFunction(() => /Reprendre l’enquête/.test(document.querySelector('#ouvrir').textContent)); await rien(p, 'partie commencée'); assert.equal(await p.locator('#commencer').count(), 0); await settle(p); const grand = await cadre();
  assert.ok(grand.place > petit.place + 40 && grand.vue > petit.vue + 40, `la boule à neige reprend sa place : ${JSON.stringify([petit, grand])}`); assert.deepEqual(errors, []); await p.context().close();
});

test('Joueur invité par QR code : il entre le code, lit l’encadré sous le formulaire, et rejoint la partie', async () => {
  const errors = []; const host = await phone(plat, S.ep, errors, 'hôte', { ...TEL, open: true }); await create(host, 2, 'Lina'); const guest = await phone(plat, S.ep, errors, 'invité', TEL); const goto = guest.goto.bind(guest); let vu = null;
  // Même liaison que dans les autres tests ; à l'ouverture de l'invitation, le téléphone neuf demande d'abord le code.
  guest.goto = async (u) => { await goto(u); await guest.reload(); await enter(guest, T.ep); await guest.waitForSelector('#jf'); vu = await guest.evaluate(() => { const f = document.querySelector('#jf'), h = document.querySelector('#main .howto'); return h ? f.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING : 0; }); };
  await link(host, guest, S.ep, 'Tom'); assert.equal(vu, 4, 'l’encadré est sous le formulaire'); await guest.waitForFunction(() => Object.keys(window.NS_APP.G.players).length === 2); assert.equal((await partie(guest)).gid, (await partie(host)).gid); assert.deepEqual(errors, []);
});

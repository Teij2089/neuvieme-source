// Premiers pas d'un nouveau joueur, sur un téléphone simulé : l'encadré « Comment jouer » juste après le code, « Commencer l'enquête »,
// le bouton « ? » pendant la partie, le joueur qui revient, la partie en cours jamais remplacée.
//   npm run test:accueil
import crypto from 'node:crypto';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ARGS, caseOf, create, link, signal } from './helpers.mjs';

const PORT = 8171; const ROOTURL = `http://localhost:${PORT}/`; const EP2 = ROOTURL + 'la-servante/';
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ARGS }); });
after(async () => { await browser.close(); srv.close(); });

// Les vrais codes ne sont pas dans le dépôt : le test remplace, dans la page servie, les empreintes par celles de codes de test.
const T_EP1 = 'ESSAI-1234', T_EP2 = 'DEUXIEME-4321', T_MASTER = 'PASSE-99887766'; const done = new Map();
const hash = (A, c) => { const k = A.salt + A.iter + c; if (!done.has(k)) done.set(k, crypto.pbkdf2Sync(c.replace(/[^A-Z0-9]/g, ''), A.salt, A.iter, 32, 'sha256').toString('hex')); return done.get(k); };
// Un vrai téléphone : écran tactile, et la hauteur qui reste sous la barre d'adresse (390 × 664 pour un iPhone 13).
async function telephone(errors, url, { w = 390, h = 664, init = {} } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, locale: 'fr-FR', serviceWorkers: 'block' });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: ROOTURL });
  await ctx.addInitScript((kv) => { if (localStorage.getItem('test-init')) return; for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, { 'ns-rdv-off': '1', 'test-init': '1', ...init });
  await ctx.route('**/data.js*', async (r) => {
    const res = await r.fetch(); const D = JSON.parse((await res.text()).replace(/^window\.NS_DATA=/, '').replace(/;\s*$/, '')); const A = D.access;
    A.episodes['1'] = hash(A, T_EP1); A.episodes['2'] = hash(A, T_EP2); A.master = hash(A, T_MASTER); await r.fulfill({ response: res, body: `window.NS_DATA=${JSON.stringify(D)};` });
  });
  const p = await ctx.newPage(); p.setDefaultTimeout(15000); p.on('pageerror', (e) => errors.push(e.message)); await p.goto(url); return p;
}
const DEJA = { 'ns-access-v1': '{"all":1}' };
const enter = async (p, code) => { await p.fill('#acc', code); await p.tap('#accf button'); await p.waitForFunction(() => { const m = document.querySelector('#accmsg'); return !m || (m.textContent && m.textContent !== 'Vérification…'); }); };
const route = (p) => p.evaluate(() => location.hash); const vers = (p, h) => p.waitForFunction((x) => location.hash === x, h);
const partie = (p) => p.evaluate(() => { const { GAME, G } = window.NS_APP; return { gid: GAME.gid, log: GAME.log.map((e) => [e.k, e.d]), act: G.act }; });
const aller = async (p, h) => { await p.evaluate((x) => { location.hash = x; }, h); await vers(p, h); await p.waitForTimeout(80); };
// Ce que le joueur a sous les yeux, sans faire défiler.
const vue = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); const b = document.querySelector('.topbar').getBoundingClientRect(); return { entier: r.width > 0 && r.top >= b.bottom - 1 && r.bottom <= innerHeight + 1, haut: r.height, large: r.width }; }, sel);
// La largeur de l'écran est « clientWidth » : « innerWidth » grandit avec la page quand un téléphone dézoome pour tout montrer.
const deborde = (p) => p.evaluate(() => Math.max(document.documentElement.scrollWidth, document.querySelector('.topbar').scrollWidth) - document.documentElement.clientWidth);
const lettres = (p, sel) => p.evaluate((s) => Math.min(...[...document.querySelectorAll(s)].filter((x) => x.textContent.trim()).map((x) => parseFloat(getComputedStyle(x).fontSize))), sel);
const rien = async (p, ou) => assert.equal(await p.locator('#main .howto').count(), 0, ou + ' : pas d’encadré');

test('Nouveau joueur, sur toutes les enquêtes : code, encadré en 3 étapes, « Commencer l’enquête », premier document', async () => {
  const errors = []; const p = await telephone(errors, ROOTURL); const all = await p.evaluate(() => window.NS_DATA.episodes.map((e) => ({ num: e.num, title: e.title, url: new URL(e.href, location.href).href }))); assert.ok(all.length >= 17);
  for (const e of all) {
    await p.evaluate(() => { localStorage.clear(); localStorage.setItem('ns-rdv-off', '1'); localStorage.setItem('test-init', '1'); }); await p.goto(e.url);
    // Avant le code : ni encadré ni départ possible, mais le bouton « ? » répond déjà.
    await p.waitForSelector('#acc'); await rien(p, e.title); assert.equal(await p.locator('.start').count(), 0, e.title); assert.ok(await p.locator('#helpBtn').isVisible());
    await enter(p, T_MASTER); await p.waitForSelector('.hero.first .howto');
    assert.deepEqual(await p.locator('.howto li b').allTextContents(), ['Lis le dossier', 'Croise les indices', 'Accuse'], e.title);
    const t = (await p.textContent('.howto')).replace(/\s+/g, ' '); for (const mot of ['dates, noms, lieux, montants', 'accusation finale', 'un ticket prouve 15 h, c’est un indice']) assert.ok(t.includes(mot), `${e.title} : « ${mot} » absent de « ${t} »`);
    await p.evaluate(() => document.fonts.ready);
    for (const s of ['.howto', '.start']) assert.equal((await vue(p, s)).entier, true, `${e.title} : ${s} se voit en entier sans faire défiler`);
    assert.ok((await vue(p, '.start')).haut >= 56, 'gros bouton'); assert.ok((await lettres(p, '.howto *, .start')) >= 16, e.title + ' : pas de texte minuscule'); assert.ok((await deborde(p)) <= 0, e.title + ' : déborde');
    assert.equal(await p.locator('.start').count(), 1); assert.equal((await p.textContent('.start')).trim(), 'Commencer l’enquête');
    await p.tap('.start'); await vers(p, '#/p/A01'); await p.waitForSelector('.paper-wrap');
    const C = caseOf(e.num); const A01 = C.pieces.find((x) => x.id === 'A01'); assert.equal(C.pieces[0].id, 'A01'); assert.ok((await p.textContent('#main h1')).includes(A01.title.replace(/<[^>]+>/g, '')), `${e.title} : le premier document est ouvert`);
    assert.equal((await partie(p)).act, 1); assert.ok((await deborde(p)) <= 0, e.title + ' : le premier document déborde'); assert.doesNotMatch(await p.textContent('#main'), /undefined|\[object|NaN/);
  }
  assert.deepEqual(errors, []);
});

test('Petits téléphones : l’encadré se lit et « Commencer l’enquête » reste sous le pouce', async () => {
  const errors = []; for (const [w, h] of [[360, 640], [320, 568], [412, 732]]) {
    const p = await telephone(errors, ROOTURL, { w, h }); await enter(p, T_EP1); await p.waitForSelector('.first'); await p.evaluate(() => document.fonts.ready); const ou = `${w} × ${h}`;
    assert.equal((await vue(p, '.start')).entier, true, ou); assert.ok((await vue(p, '.start')).large > w * 0.8, ou); assert.ok((await deborde(p)) <= 0, ou); assert.ok((await lettres(p, '.howto *')) >= 16, ou);
    // Toutes les étapes sont visibles d'emblée ; l'exemple aussi, au besoin après un petit défilement.
    const li = await p.evaluate(() => document.querySelector('.howto ol').getBoundingClientRect().bottom <= document.querySelector('.start').getBoundingClientRect().top); assert.equal(li, true, ou + ' : les 3 étapes');
    await p.evaluate(() => document.querySelector('.solo').scrollIntoView({ block: 'end' })); assert.equal(await p.evaluate(() => document.querySelector('.ht-ex').getBoundingClientRect().bottom <= document.querySelector('.start').getBoundingClientRect().top + 1), true, ou + ' : l’exemple');
    await p.context().close();
  }
  assert.deepEqual(errors, []);
});

test('« ? » pendant la partie : le même encadré, l’introduction, et retour exactement où l’on était', async () => {
  const errors = []; const p = await telephone(errors, ROOTURL); await enter(p, T_EP1); await p.waitForSelector('.first'); const accueil = await p.innerHTML('.howto');
  await p.tap('.start'); await vers(p, '#/p/A01'); await p.waitForSelector('.paper-wrap'); const avant = await partie(p);
  const q = await p.evaluate(() => { const r = document.querySelector('#helpBtn').getBoundingClientRect(); return [r.width, r.height, r.right <= document.documentElement.clientWidth]; }); assert.ok(q[0] >= 42 && q[1] >= 42 && q[2], 'bouton « ? » facile à toucher : ' + q);
  await p.evaluate(() => scrollTo(0, 260)); await p.waitForTimeout(60); const y = await p.evaluate(() => scrollY);
  await p.tap('#helpBtn'); await p.waitForSelector('#dlg[open] .howto'); assert.equal(await p.innerHTML('#dlg .howto'), accueil, 'le même encadré'); assert.ok((await deborde(p)) <= 0);
  // L'introduction de l'affaire, passée par « Commencer », se lit ici.
  const C = caseOf('1'); await p.tap('#dlg summary'); assert.ok((await p.textContent('#dlg details')).replace(/\s+/g, ' ').includes(C.acts[0].intro.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').slice(0, 60)), 'introduction');
  await p.tap('#helpOk'); await p.waitForFunction(() => !document.querySelector('#dlg').open); assert.equal(await route(p), '#/p/A01'); assert.ok(Math.abs((await p.evaluate(() => scrollY)) - y) < 3, 'au même endroit du document'); assert.deepEqual(await partie(p), avant, 'rien d’écrit dans la partie');
  // Une réponse à moitié tapée n'est pas perdue.
  const z = C.puzzles.find((x) => x.act === 1 && x.type !== 'choice'); await aller(p, '#/z/' + z.id); await p.waitForSelector('#zf #ans'); await p.fill('#zf #ans', '12');
  await p.tap('#helpBtn'); await p.waitForSelector('#dlg[open] .howto'); await p.tap('#dlg [data-close]'); await p.waitForFunction(() => !document.querySelector('#dlg').open); await p.waitForTimeout(150); assert.equal(await p.inputValue('#zf #ans'), '12');
  // Sur chaque écran du jeu, le bouton est là et rien ne déborde.
  for (const h of ['#/hub', '#/pieces', '#/suspects', '#/puzzles', '#/board', '#/team', '#/rules', '#/settings', '#/']) { await aller(p, h); assert.ok(await p.locator('#helpBtn').isVisible(), h); assert.ok((await deborde(p)) <= 0, h + ' déborde'); if (h !== '#/rules') await rien(p, h); }
  assert.deepEqual(errors, []);
});

test('Joueur qui revient : pas d’encadré imposé, le « ? » suffit ; sa partie reprend', async () => {
  const errors = []; const p = await telephone(errors, ROOTURL); await enter(p, T_EP1); await p.waitForSelector('.first');
  // Revenu avant d'avoir commencé : l'accueil habituel, un seul départ évident, et « ? ».
  await p.reload(); await p.waitForSelector('.hero .emblem'); await rien(p, 'code déjà entré'); assert.equal(await p.locator('.start').count(), 1); assert.equal((await vue(p, '.start')).entier, true, '« Commencer l’enquête » se voit sans faire défiler');
  await p.tap('#helpBtn'); await p.waitForSelector('#dlg[open] .howto'); assert.equal(await p.locator('#dlg details').count(), 0, 'pas d’introduction avant de jouer'); await p.tap('#helpOk');
  await p.tap('.start'); await vers(p, '#/p/A01'); const avant = await partie(p);
  // « Retour » ramène à l'accueil, sans relancer ni redemander quoi que ce soit.
  await p.goBack(); await p.waitForSelector('text=Reprendre l’enquête'); await rien(p, 'retour'); assert.equal(await p.locator('.start').count(), 0); assert.deepEqual(await partie(p), avant);
  // Revenu un autre jour, partie en cours.
  await p.goto(ROOTURL); await p.reload(); await p.waitForSelector('text=Reprendre l’enquête'); await rien(p, 'partie en cours'); assert.deepEqual(await partie(p), avant); await p.getByRole('link', { name: 'Reprendre l’enquête' }).tap(); await vers(p, '#/hub');
  await p.tap('#helpBtn'); await p.waitForSelector('#dlg[open] .howto'); await p.tap('#helpOk'); assert.equal(await route(p), '#/hub');
  assert.deepEqual(errors, []);
});

test('Une partie en cours n’est jamais remplacée par « Commencer l’enquête »', async () => {
  const errors = []; const p = await telephone(errors, ROOTURL, { init: DEJA }); await create(p, 2, 'Lina'); const avant = await partie(p); assert.equal(avant.log[0][1].n, 2);
  await p.goto(ROOTURL + '#/debut'); await p.reload(); await p.waitForFunction(() => /^#\/(hub|signal)/.test(location.hash)); assert.deepEqual(await partie(p), avant); await aller(p, '#/'); assert.equal(await p.locator('.start').count(), 0);
  // Code oublié (registre effacé) puis entré à nouveau : la partie est toujours là, et passe avant l'encadré.
  await p.evaluate(() => localStorage.removeItem('ns-access-v1')); await p.reload(); await p.waitForSelector('#acc');
  await p.tap('#helpBtn'); await p.waitForSelector('#dlg[open] .howto'); assert.equal(await p.locator('#dlg details').count(), 0, 'sans le code, rien de l’affaire'); await p.tap('#helpOk'); await enter(p, T_EP1); await p.waitForSelector('text=Reprendre l’enquête'); await rien(p, 'partie retrouvée'); assert.deepEqual(await partie(p), avant);
  assert.deepEqual(errors, []);
});

test('« Commencer l’enquête » donne la même partie que le formulaire, réglages proposés d’office compris', async () => {
  const errors = []; for (const url of [ROOTURL, EP2, ROOTURL + 'hors-antenne/']) {
    const a = await telephone(errors, url, { init: DEJA }); await create(a, 1, 'Enquêteur'); await signal(url, [a]); const b = await telephone(errors, url, { init: DEJA }); await b.tap('.start'); await vers(b, '#/p/A01');
    const [x, y] = [await partie(a), await partie(b)]; assert.deepEqual(y.log.slice(0, x.log.length), x.log, url); assert.equal(y.act, x.act); assert.notEqual(x.gid, y.gid);
    // Le tableau de bord s'ouvre ensuite sans redemander l'enveloppe.
    await aller(b, '#/hub'); assert.equal(await route(b), '#/hub'); await a.context().close(); await b.context().close();
  }
  // Deux touches rapprochées : une seule partie.
  const p = await telephone(errors, ROOTURL, { init: DEJA }); await p.waitForSelector('.start'); await p.evaluate(() => { const a = document.querySelector('.start'); a.click(); a.click(); }); await vers(p, '#/p/A01'); await p.waitForTimeout(200); assert.equal((await partie(p)).log.filter(([k]) => k === 'setup').length, 1);
  assert.deepEqual(errors, []);
});

test('Code tapé sur la page d’une autre enquête : le lien proposé mène à l’encadré de la bonne', async () => {
  const errors = []; const p = await telephone(errors, ROOTURL); await enter(p, T_EP2); assert.match(await p.textContent('#accmsg'), /autre enquête.*La Servante/s);
  await p.tap('#accmsg a'); await p.waitForFunction(() => location.pathname.endsWith('/la-servante/')); await p.waitForSelector('.first .howto'); assert.equal(await route(p), '#/'); await p.tap('.start'); await vers(p, '#/p/A01');
  await p.goBack(); await p.waitForSelector('text=Reprendre l’enquête'); await rien(p, 'retour'); assert.deepEqual(errors, []);
});

test('Joueur invité par QR code : il entre le code, lit l’encadré sous le formulaire, et rejoint la partie', async () => {
  const errors = []; const host = await telephone(errors, ROOTURL, { init: DEJA }); await create(host, 2, 'Lina');
  const guest = await telephone(errors, ROOTURL); const goto = guest.goto.bind(guest); let vu = null;
  // Même liaison que dans les autres tests ; à l'ouverture de l'invitation, le téléphone neuf demande d'abord le code.
  guest.goto = async (u) => { await goto(u); await guest.reload(); await enter(guest, T_EP1); await guest.waitForSelector('#jf'); vu = await guest.evaluate(() => { const f = document.querySelector('#jf'), h = document.querySelector('#main .howto'); return h ? f.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING : 0; }); };
  await link(ROOTURL, host, guest, 'Tom'); assert.equal(vu, 4, 'l’encadré est sous le formulaire'); await guest.waitForFunction(() => Object.keys(window.NS_APP.G.players).length === 2); assert.equal((await partie(guest)).gid, (await partie(host)).gid);
  assert.deepEqual(errors, []);
});

test('Barre du haut : avec le bouton « ? », rien ne déborde en jeu, même sur les plus petits téléphones', async () => {
  const errors = []; const p = await telephone(errors, ROOTURL, { init: DEJA }); const longs = [];
  // En solo, puis à quatre dans deux enquêtes dont les noms de profil sont longs ; l'horloge tourne, et trois téléphones sont reliés (affichage ajouté à la main).
  for (const [url, n] of [[ROOTURL + 'hors-antenne/', 1], [ROOTURL + 'la-nuit-des-automates/', 4], [ROOTURL + 'le-dernier-ferry/', 4]]) {
    await p.goto(url); await create(p, n, 'Camille'); await p.evaluate(() => { window.NS_APP.emit('ready', { act: 1, force: true }); window.NS_APP.emit('go', { act: 1 }); }); await p.waitForFunction(() => /\d\d:\d\d/.test(document.querySelector('#chronoTop').textContent)); await p.evaluate(() => document.fonts.ready);
    for (const w of [320, 344, 360, 390]) {
      await p.setViewportSize({ width: w, height: 664 }); await p.waitForTimeout(40);
      const d = await p.evaluate((relie) => { if (relie && !document.querySelector('#actbadge .live')) document.querySelector('#chronoTop').insertAdjacentHTML('beforebegin', ' · <span class="live">● 3</span>'); const T = document.querySelector('.topbar'); const L = [...T.children].filter((e) => e.offsetWidth).map((e) => e.getBoundingClientRect()); let c = 0; for (let i = 1; i < L.length; i++) c = Math.max(c, Math.round(L[i - 1].right - L[i].left)); return Math.max(c, T.scrollWidth - document.documentElement.clientWidth); }, n > 1);
      if (d > 0) longs.push(`${url} à ${n}, ${w} px : ${d} px de trop`);
    }
  }
  assert.deepEqual(longs, []); assert.deepEqual(errors, []);
});

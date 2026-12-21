// Tests de bout en bout (Playwright + node:test) : partie solo complète, téléphones reliés (2, 3 et 4 joueurs),
// transmission de pièces, révélations simultanées, interrogatoire partagé, accusation commune, reprise après rechargement.
//   npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { serve } from '../src/build/serve.mjs';
import { chromium } from '../src/build/pw.mjs';
import { ROOT } from '../src/build/lib.mjs';

const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'case.json'), 'utf8'));
const PORT = 8123; const URL = `http://localhost:${PORT}/`;
const RIGHT = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
let srv, browser;
before(async () => { srv = await serve(PORT); browser = await chromium.launch({ args: ['--disable-features=WebRtcHideLocalIpsWithMdns'] }); });
after(async () => { await browser.close(); srv.close(); });

async function phone(errors, label) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: URL });
  await ctx.addInitScript(() => localStorage.setItem('ns-access-v1', '{"all":1}'));
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label} : ${e.message}`));
  await page.goto(URL);
  return page;
}
async function create(page, n, name, profile) {
  await page.getByRole('link', { name: 'Créer une partie' }).click();
  await page.click(`[data-n="${n}"]`);
  await page.fill('#nm', name);
  if (profile) await page.check(`input[name=pf][value="${profile}"]`);
  await page.getByRole('button', { name: 'Ouvrir le dossier' }).click();
  await page.waitForSelector('#rdy');
}
// Relie `guest` à la partie de `host` par les codes texte (équivalent des QR codes).
async function link(host, guest, name, profile) {
  await host.goto(URL + '#/team');
  await host.click('#inv');
  await host.waitForSelector('.qrbox svg', { timeout: 15000 });
  await host.click('#cpy');
  const invite = await host.evaluate(() => navigator.clipboard.readText());
  assert.match(invite, /#\/join\/NS1\./);
  await guest.goto(invite.replace(/^https?:\/\/[^/]+\//, URL));
  await guest.fill('#nm', name);
  await guest.click('#jf button');
  await guest.waitForSelector('#ansTxt', { state: 'attached', timeout: 15000 });
  const answer = await guest.$eval('#ansTxt', (t) => t.value);
  assert.match(answer, /^NA1\./);
  await host.fill('#ans-txt', answer);
  await host.click('#ans [data-use]');
  await host.waitForSelector('text=Téléphone relié', { timeout: 20000 });
  await host.click('#ok');
  if (profile === false) return; // déjà dans la partie : simple reconnexion
  await guest.waitForSelector('#pf', { timeout: 15000 });
  if (profile) await guest.check(`input[name=pf][value="${profile}"]`);
  await guest.click('#pf button');
}
// Signal commun : chacun se déclare prêt, puis tous commencent l'acte.
async function signal(pages) {
  for (const p of pages) { await p.goto(URL + '#/signal'); }
  for (const p of pages) { await p.click('#rdy'); }
  for (const p of pages) { await p.waitForSelector('#startAct', { timeout: 15000 }); }
  for (const p of pages) { await p.click('#startAct'); await p.waitForFunction(() => location.hash === '#/hub'); }
}
async function solve(page, id, answer) {
  await page.goto(URL + '#/z/' + id);
  await page.waitForSelector('#zf, .feedback.ok');
  if (await page.locator('#ans').count()) await page.fill('#ans', answer);
  else for (const a of answer.split(',')) await page.check(`input[name=a][value="${a}"]`);
  await page.click('#zf button');
}
const state = (page) => page.evaluate(() => { const G = window.NS_APP.G; return { act: G.act, solved: Object.keys(G.solved), players: Object.keys(G.players).length, final: !!G.final, accusations: G.accusations.length }; });
async function answerAccusation(page, ans) { await page.goto(URL + '#/accuse'); for (const [q, v] of Object.entries(ans)) await page.check(`input[name=${q}][value="${v}"]`); }
async function accuse(page, ans) {
  await answerAccusation(page, ans);
  await page.getByRole('button', { name: /Porter l’accusation/ }).click();
  await page.click('#yes');
}

test('Solo : partie complète, mauvaise réponse, verrous, mauvaise accusation, accusation juste, épilogue, reprise', async () => {
  const errors = []; const p = await phone(errors, 'solo');
  await create(p, 1, 'Camille');
  await signal([p]);
  await p.goto(URL + '#/p/A01'); await p.waitForSelector('.paper-wrap');
  // mauvaise réponse
  await solve(p, 'tablette', '1234');
  await p.waitForSelector('.feedback.bad');
  for (const act of [1, 2, 3]) {
    for (const z of C.puzzles.filter((x) => x.act === act)) {
      await solve(p, z.id, z.answer);
      if (z.gate) { await p.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 }); await signal([p]); }
      else await p.waitForSelector('.feedback.ok', { timeout: 15000 });
    }
  }
  let s = await state(p);
  assert.equal(s.act, 3); assert.equal(s.solved.length, C.puzzles.length);
  // tablette et messagerie déchiffrées
  await p.goto(URL + '#/tablet'); await p.waitForSelector('text=Antoine Fargeas');
  await p.goto(URL + '#/mail'); await p.waitForSelector('.item, .list');
  // indice
  // interrogatoire : question puis présentation d'une pièce
  await p.goto(URL + '#/i/paul');
  await p.locator('[data-q]').first().click();
  await p.waitForSelector('.bubble.them');
  // reprise après rechargement
  await p.reload(); await p.waitForSelector('#main h1');
  s = await state(p); assert.equal(s.solved.length, C.puzzles.length);
  // mauvaise accusation puis la bonne
  await accuse(p, { ...RIGHT, qui: 'paul' });
  await p.waitForSelector('text=Accusation rejetée');
  await accuse(p, RIGHT);
  await p.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  const score = +(await p.locator('.score').innerText()).match(/\d+/)[0];
  assert.equal(score, 100 - C.hintCosts.wrongAccusationPenalty);
  await p.click('text=Lire l’épilogue'); await p.waitForSelector('text=Épilogue');
  assert.deepEqual(errors, []);
});

test('2 joueurs reliés : invitation, profils, pièces transmises et montrées, révélation simultanée', async () => {
  const errors = []; const A = await phone(errors, 'A'); const B = await phone(errors, 'B');
  await create(A, 2, 'Lina', 'A');
  await link(A, B, 'Tom');
  assert.equal((await state(A)).players, 2); assert.equal((await state(B)).players, 2);
  await signal([A, B]);
  // la tablette ouverte par B l'est aussi chez A
  await solve(B, 'tablette', '2101');
  await A.goto(URL + '#/tablet'); await A.waitForSelector('text=Antoine Fargeas', { timeout: 15000 });
  // B demande A01 (dossier A), A la transmet depuis l'onglet Équipe
  await B.goto(URL + '#/p/A01'); await B.click('#req');
  await A.goto(URL + '#/team'); await A.click('[data-give="A01"]', { timeout: 15000 });
  await B.waitForSelector('.paper-wrap', { timeout: 15000 });
  // A montre A03 à toute l'équipe
  await A.goto(URL + '#/p/A03'); await A.click('#show'); await A.click('#yes');
  await B.goto(URL + '#/p/A03');
  await B.waitForSelector('.paper-wrap', { timeout: 15000 });
  // message dans le fil
  await B.goto(URL + '#/team'); await B.fill('#msg', 'Regarde A03, les empreintes !'); await B.click('#chatf button');
  await A.goto(URL + '#/team'); await A.waitForSelector('text=Regarde A03', { timeout: 15000 });
  // interrogatoire partagé
  await A.goto(URL + '#/i/juliette'); await A.locator('[data-q]').first().click();
  await B.goto(URL + '#/i/juliette'); await B.waitForSelector('.bubble.them', { timeout: 15000 });
  // verrou de l'acte I ouvert par A : B est redirigé vers le signal de l'enveloppe 2
  for (const z of ['heure', 'contra']) await solve(A, z, C.puzzles.find((x) => x.id === z).answer);
  await solve(A, 'acte2', '0225');
  await B.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 });
  await B.waitForSelector('text=Enveloppe 2');
  await signal([A, B]);
  assert.equal((await state(B)).act, 2);
  assert.deepEqual(errors, []);
});

test('3 joueurs en chaîne (relais), reconnexion après rechargement, accusation commune', async () => {
  const errors = []; const A = await phone(errors, 'A'); const B = await phone(errors, 'B'); const Cc = await phone(errors, 'C');
  await create(A, 3, 'Ana', 'terrain');
  await link(A, B, 'Bilal', 'scientifique');
  await link(B, Cc, 'Chloé', 'interrogatoire'); // C n'est relié qu'à B : les événements transitent par B
  for (const p of [A, B, Cc]) await p.waitForFunction(() => Object.keys(window.NS_APP.G.players).length === 3, null, { timeout: 15000 });
  await signal([A, B, Cc]);
  // A résout ; C (relayé par B) le voit
  await solve(A, 'tablette', '2101');
  await Cc.waitForFunction(() => !!window.NS_APP.G.solved.tablette, null, { timeout: 15000 });
  // avance rapide jusqu'à l'acte III par A
  for (const z of C.puzzles.filter((x) => x.act <= 2 && x.id !== 'tablette')) {
    await solve(A, z.id, z.answer);
    if (z.gate) { await A.waitForFunction(() => location.hash === '#/signal', null, { timeout: 15000 }); await signal([A, B, Cc]); }
    else await A.waitForSelector('.feedback.ok', { timeout: 15000 });
  }
  for (const p of [A, B, Cc]) assert.equal((await state(p)).act, 3);
  // C recharge : la partie est conservée, il se relie à nouveau à A
  await Cc.reload(); await Cc.waitForSelector('#main h1');
  assert.equal((await state(Cc)).act, 3);
  await link(A, Cc, 'Chloé', false);
  await Cc.waitForFunction(() => window.NS_APP.Net.peers.size >= 1, null, { timeout: 15000 });
  // propositions : chacun vote ; A porte l'accusation ; B et C voient le résultat
  await answerAccusation(B, RIGHT); await answerAccusation(Cc, RIGHT);
  await A.waitForFunction((n) => Object.keys(window.NS_APP.G.votes).length === n, 2, { timeout: 15000 });
  await answerAccusation(A, RIGHT);
  await A.waitForSelector('.pill.ok');
  await A.getByRole('button', { name: /Porter l’accusation/ }).click(); await A.click('#yes');
  await A.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  for (const p of [B, Cc]) await p.waitForFunction(() => !!window.NS_APP.G.final, null, { timeout: 15000 });
  await B.waitForSelector('text=Affaire résolue', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

test('4 joueurs : profils distincts, pièce d’un autre profil, consultation en l’absence du détenteur', async () => {
  const errors = []; const ps = []; for (const l of 'ABCD') ps.push(await phone(errors, l));
  const profs = ['terrain', 'scientifique', 'interrogatoire', 'archives'];
  await create(ps[0], 4, 'Ana', profs[0]);
  for (let i = 1; i < 4; i++) await link(ps[0], ps[i], 'Joueur' + i, profs[i]);
  for (const p of ps) await p.waitForFunction(() => Object.keys(window.NS_APP.G.players).length === 4, null, { timeout: 15000 });
  const got = await ps[3].evaluate(() => Object.values(window.NS_APP.G.players).map((p) => p.profile).sort());
  assert.deepEqual(got, [...profs].sort());
  await signal(ps);
  // A05 appartient aux Archives (joueur D) : le Terrain la demande, D la transmet depuis la pièce
  await ps[0].goto(URL + '#/p/A05'); await ps[0].click('#req');
  await ps[3].goto(URL + '#/p/A05'); await ps[3].waitForSelector('text=vous demande cette pièce', { timeout: 15000 });
  await ps[3].goto(URL + '#/team'); await ps[3].click('[data-give="A05"]', { timeout: 15000 });
  await ps[0].waitForSelector('.paper-wrap', { timeout: 15000 });
  // le Scientifique consulte A08 (Interrogatoire) sans attendre
  await ps[1].goto(URL + '#/p/A08'); await ps[1].click('#ovr'); await ps[1].click('#yes');
  await ps[1].waitForSelector('.paper-wrap', { timeout: 15000 });
  assert.deepEqual(errors, []);
});

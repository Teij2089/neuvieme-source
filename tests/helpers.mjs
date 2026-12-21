// Outils communs aux tests de bout en bout : téléphones simulés, création de partie, liaison par codes, signal, énigmes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, episode } from '../src/build/lib.mjs';

export const ARGS = ['--disable-features=WebRtcHideLocalIpsWithMdns'];
export function caseOf(key) { const e = episode(key); return JSON.parse(fs.readFileSync(e.caseFile, 'utf8')); }
export const subOf = (key) => episode(key).sub; // '' ou 'la-servante/'
export { ROOT, path };

// Un téléphone : contexte isolé (stockage local propre), taille mobile. `init` reçoit localStorage avant tout script.
export async function phone(browser, base, errors, label, init = {}) {
  // Codes d'accès : les tests de jeu partent d'un téléphone déjà débloqué (sauf `'ns-access-v1': null`, pour tester le verrou).
  init = { 'ns-access-v1': '{"all":1}', ...init }; if (init['ns-access-v1'] === null) delete init['ns-access-v1'];
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const origin = new URL(base).origin;
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
  if (Object.keys(init).length) await ctx.addInitScript((kv) => { for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, init);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label} : ${e.message}`));
  await page.goto(base);
  return page;
}
export async function create(page, n, name, profile) {
  await page.getByRole('link', { name: 'Créer une partie' }).click();
  await page.click(`[data-n="${n}"]`);
  await page.fill('#nm', name);
  if (profile) await page.check(`input[name=pf][value="${profile}"]`);
  await page.getByRole('button', { name: 'Ouvrir le dossier' }).click();
  await page.waitForSelector('#rdy');
}
export async function link(base, host, guest, name, profile) {
  await host.goto(base + '#/team');
  await host.click('#inv');
  await host.waitForSelector('.qrbox svg', { timeout: 15000 });
  await host.click('#cpy');
  const invite = await host.evaluate(() => navigator.clipboard.readText());
  assert.match(invite, /#\/join\/NS1\./);
  await guest.goto(base + invite.slice(invite.indexOf('#/')));
  await guest.fill('#nm', name);
  await guest.click('#jf button');
  await guest.waitForSelector('#ansTxt', { state: 'attached', timeout: 15000 });
  const answer = await guest.$eval('#ansTxt', (t) => t.value);
  await host.fill('#ans-txt', answer);
  await host.click('#ans [data-use]');
  await host.waitForSelector('text=Téléphone relié', { timeout: 20000 });
  await host.click('#ok');
  if (profile === false) return;
  await guest.waitForSelector('#pf', { timeout: 15000 });
  if (profile) await guest.check(`input[name=pf][value="${profile}"]`);
  await guest.click('#pf button');
}
export async function signal(base, pages) {
  for (const p of pages) await p.goto(base + '#/signal');
  for (const p of pages) await p.click('#rdy');
  for (const p of pages) await p.waitForSelector('#startAct', { timeout: 15000 });
  for (const p of pages) { await p.click('#startAct'); await p.waitForFunction(() => location.hash === '#/hub'); }
}
export async function solve(base, page, id, answer) {
  await page.goto(base + '#/z/' + id);
  await page.waitForSelector('#zf, .feedback.ok');
  if (await page.locator('#ans').count()) await page.fill('#ans', answer);
  else for (const a of answer.split(',')) await page.check(`input[name=a][value="${a}"]`);
  await page.click('#zf button');
}
export const state = (page) => page.evaluate(() => { const G = window.NS_APP.G; return { act: G.act, solved: Object.keys(G.solved), players: Object.keys(G.players).length, final: !!G.final }; });
export async function accuse(base, page, ans) {
  await page.goto(base + '#/accuse');
  for (const [q, v] of Object.entries(ans)) await page.check(`input[name=${q}][value="${v}"]`);
  await page.getByRole('button', { name: /Porter l’accusation/ }).click();
  await page.click('#yes');
}

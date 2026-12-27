// Des téléphones simulés : un navigateur Chromium, un profil séparé par joueur, et les gestes d'un joueur.
import { devices, chromium } from './playwright.mjs';

export const IPHONE = devices['iPhone 13']; export const PETIT = devices['iPhone SE']; export const PIXEL = devices['Pixel 7'];
export const navigateur = () => chromium.launch();

export async function telephone(nav, url, { nom, appareil = IPHONE, coupable = false, ...plus } = {}) {
  const { defaultBrowserType, ...reglages } = appareil; void defaultBrowserType;
  const contexte = await nav.newContext({ ...reglages, locale: 'fr-FR', serviceWorkers: 'block', ...plus }); const page = await contexte.newPage(); page.setDefaultTimeout(10000); const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  // Un téléphone « coupable » a un fil qu'on peut couper : la connexion à la base tombe, et ne se rétablit pas tant qu'on ne le veut pas.
  const fils = new Set(); let coupe = false;
  if (coupable) {
    await page.routeWebSocket(/\/\.ws\?/, (ici) => { if (coupe) { ici.close({ code: 4000 }); return; } const la = ici.connectToServer(); const fil = { ici, la }; fils.add(fil); la.onClose(() => { fils.delete(fil); ici.close({ code: 4000 }); }); ici.onClose(() => { fils.delete(fil); la.close(); }); });
    await page.route(/\/\.lp\?/, (r) => (coupe ? r.abort() : r.continue()));
  }
  await page.goto(url); const bouton = (n) => page.getByRole('button', { name: n });
  const T = {
    nom, page, contexte, erreurs, bouton,
    couper() { coupe = true; for (const { ici, la } of [...fils]) { la.close(); ici.close({ code: 4000 }); } }, retablir() { coupe = false; },
    texte: async () => (await page.innerText('body')).replace(/\u00a0/g, ' '), titre: async () => (await page.locator('h1').innerText()).replace(/\u00a0/g, ' '),
    ecran: (c, delai = 20000) => page.waitForSelector('.' + c, { timeout: delai }),
    // La voiture, puis les pneus et le réglage (`choix` : « Durs », « Tenue de route »…), puis le bouton de la fin.
    async garage(action, voiture, choix = []) { await bouton('Choisir ma voiture').click(); await page.waitForSelector('.garage'); if (voiture) await page.locator('.catalogue').getByRole('button', { name: voiture }).click(); await bouton('Prendre celle-ci').click(); await page.waitForSelector('.deco'); if (T.deco) await T.deco(); await bouton('Continuer').click(); await page.waitForSelector('.depart'); for (const c of choix) await page.getByRole('radio', { name: c }).click(); await bouton(action).click(); },
    async profil(action, voiture, choix) { await page.fill('#pseudo', nom); await T.garage(action, voiture, choix); await page.waitForSelector('.salon, .course, .podium, .annonce p'); },
    async creer(voiture, choix) { await bouton('Créer une partie').click(); await T.profil('Créer la partie', voiture, choix); return page.locator('.salon .plaque > b').innerText(); },
    async rejoindre(code, voiture, choix) { await bouton('Rejoindre').click(); await page.fill('#code', code); await bouton('Rejoindre').click(); await page.waitForSelector('#pseudo'); await T.profil('Entrer dans la partie', voiture, choix); },
    // Attend que ce soit à lui de jouer, puis choisit : Prudent, Normal, Attaque, Drift ou Raccourci, avec ou sans turbo.
    async jouer(allure, turbo = false) { await page.waitForSelector('.allures', { timeout: 25000 }); if (turbo) await page.locator('.turbo').click(); await page.locator(allure === 'Raccourci' ? 'button.raccourci' : `.allure.${allure.toLowerCase()}`).click(); },
    // Ce que le jeu garde dans le téléphone. `placer` change la course en solo rangée là, puis recharge la page : le jeu la reprend où elle en est.
    garde: (cle) => page.evaluate((k) => JSON.parse(localStorage.getItem('touge-' + k)), cle),
    async placer(f) { const s = await T.garde('course'); f(s.etat, s); await page.evaluate((v) => { localStorage.setItem('touge-course', v); Storage.prototype.setItem = () => { /* la page s'en va : elle n'écrit plus rien par-dessus */ }; }, JSON.stringify(s)); await page.reload(); await T.ecran('allures'); },
    // Coupe tout ce qui sort du site, et en garde la liste dans `dehors`.
    async isoler() { T.dehors = []; const ici = new URL(url).origin; await page.route((u) => !u.href.startsWith(ici) && !/^(blob|data):/.test(u.href), (r) => { T.dehors.push(r.request().url()); return r.abort(); }); },
    // En solo, un toucher passe le récit du tour.
    async passer() { const recit = page.locator('.tableau .recit'); while (await recit.count()) { await page.locator('.tableau').click({ timeout: 1000 }).catch(() => { /* il vient de finir */ }); await page.waitForTimeout(120); } },
    async duel(cote) { await page.waitForSelector('.cote', { timeout: 15000 }); await page.locator('.cote', { hasText: cote }).click(); }
  };
  return T;
}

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
    // Le pseudo, puis la voiture, puis le bouton de la fin.
    async profil(action, voiture) { await page.fill('#pseudo', nom); await bouton('Choisir ma voiture').click(); await page.waitForSelector('.garage'); if (voiture) await page.locator('.catalogue').getByRole('button', { name: voiture }).click(); await bouton(action).click(); await page.waitForSelector('.salon, .course, .podium, .annonce p'); },
    async creer(voiture) { await bouton('Créer une partie').click(); await T.profil('Créer la partie', voiture); return page.locator('.salon .plaque > b').innerText(); },
    async rejoindre(code, voiture) { await bouton('Rejoindre').click(); await page.fill('#code', code); await bouton('Rejoindre').click(); await page.waitForSelector('#pseudo'); await T.profil('Entrer dans la partie', voiture); },
    // Attend que ce soit à lui de jouer, puis choisit : Prudent, Normal, Attaque ou Raccourci, avec ou sans turbo.
    async jouer(allure, turbo = false) { await page.waitForSelector('.allures', { timeout: 25000 }); if (turbo) await page.locator('.turbo').click(); await page.locator(allure === 'Raccourci' ? 'button.raccourci' : `.allure.${allure.toLowerCase()}`).click(); },
    async duel(cote) { await page.waitForSelector('.cote', { timeout: 15000 }); await page.locator('.cote', { hasText: cote }).click(); }
  };
  return T;
}

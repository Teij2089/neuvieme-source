// Des téléphones simulés : un navigateur Chromium, un profil séparé par joueur, et les gestes d'un joueur.
import { devices, chromium } from './playwright.mjs';

export const IPHONE = devices['iPhone 13']; export const PETIT = devices['iPhone SE'];
export async function navigateur() { return chromium.launch(); }

export async function telephone(nav, url, { nom, appareil = IPHONE, coupable = false, ...plus } = {}) {
  const { defaultBrowserType, ...reglages } = appareil; void defaultBrowserType;
  const contexte = await nav.newContext({ ...reglages, locale: 'fr-FR', serviceWorkers: 'block', ...plus }); const page = await contexte.newPage(); const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  // Un téléphone « coupable » a un fil qu'on peut couper : la connexion à la base tombe, et ne se rétablit pas tant qu'on ne le veut pas.
  const fils = new Set(); let coupe = false;
  if (coupable) {
    await page.routeWebSocket(/\/\.ws\?/, (ici) => { if (coupe) { ici.close({ code: 4000 }); return; } const la = ici.connectToServer(); const fil = { ici, la }; fils.add(fil); la.onClose(() => { fils.delete(fil); ici.close({ code: 4000 }); }); ici.onClose(() => { fils.delete(fil); la.close(); }); });
    await page.route(/\/\.lp\?/, (r) => (coupe ? r.abort() : r.continue()));
  }
  await page.goto(url);
  const T = {
    nom, page, contexte, erreurs,
    couper() { coupe = true; for (const { ici, la } of [...fils]) { la.close(); ici.close({ code: 4000 }); } }, retablir() { coupe = false; },
    texte: () => page.innerText('body'),
    bouton: (n) => page.getByRole('button', { name: n }),
    async profil(action, couleur) { await page.fill('#pseudo', nom); if (couleur != null) await page.locator(`.nuancier label:nth-child(${couleur + 1})`).click(); await page.getByRole('button', { name: action }).click(); await page.waitForSelector('.salon, .annonce, .ecriture, .vote, .revelation, .classement, .podium'); },
    async creer(couleur) { await T.bouton('Créer une partie').click(); await T.profil('Créer la salle', couleur); return page.locator('.bloc.code .tuiles').innerText().then((t) => t.replace(/\s/g, '')); },
    async rejoindre(code, couleur) { await page.fill('#code', code); await T.bouton('Rejoindre').click(); await page.waitForSelector('#pseudo'); await T.profil('Entrer dans la salle', couleur); },
    async ecrire(t, envoyer = true) { await page.waitForSelector('#definition:enabled', { timeout: 15000 }); await page.fill('#definition', t); if (envoyer) await page.locator('.copie .bouton').click(); },
    // Vote pour la définition qui contient ce texte. `quoi` : vraie, puis drôle.
    async voter(vraie, drole) { for (const [n, t] of [['Laquelle est la vraie', vraie], ['Et la plus drôle', drole]]) { await page.getByRole('heading', { name: n }).waitFor({ timeout: 15000 }); await page.locator('button.definition', { hasText: t }).click(); await page.locator('.vote .pied .bouton').click(); } },
    ecran: (c, delai = 20000) => page.waitForSelector('.' + c, { timeout: delai })
  };
  return T;
}

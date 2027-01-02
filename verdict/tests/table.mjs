// Une table de jeu pour les tests : l'émulateur, le site, un navigateur, des téléphones simulés, et tout se range à la fin.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { construire } from '../construire.mjs';
import { CODE, codesEssai } from './codes.mjs';
import { lancerEmulateur } from './emulateur.mjs';
import { chromium, devices } from './playwright.mjs';
import { servir } from './serveur.mjs';

export const IPHONE = devices['iPhone 13']; export const PETIT = devices['iPhone SE'];
export const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
// Répète jusqu'à ce que ce soit vrai, dix secondes au plus.
export async function jusqua(f, quoi = 'condition', delai = 10000) { const fin = Date.now() + delai; for (;;) { const v = await f(); if (v) return v; if (Date.now() > fin) throw new Error('Toujours pas : ' + quoi); await attendre(50); } }

export async function dresser(t, { vues } = {}) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-')); await construire(path.join(racine, 'verdict'), codesEssai()); // les sources du moment, sans toucher à docs/
  const [base, site, nav] = await Promise.all([lancerEmulateur(), servir({ racine }), chromium.launch()]); const url = `${site.url}?emulateur=${base.port}`; const tels = []; let n = 0;
  t.after(async () => { await nav.close(); await Promise.all([site.arreter(), base.arreter()]); fs.rmSync(racine, { recursive: true, force: true }); });
  const dossier = process.env.VUES && path.join(process.env.VUES, vues); if (dossier) { fs.rmSync(dossier, { recursive: true, force: true }); fs.mkdirSync(dossier, { recursive: true }); }
  // Un téléphone par joueur, avec les gestes d'un joueur. `coupable` : sa connexion à la base peut être coupée.
  async function tel(nom, { appareil = IPHONE, adresse = url, debloque = true, coupable = false, ...plus } = {}) {
    const { defaultBrowserType, ...reglages } = appareil; void defaultBrowserType; const contexte = await nav.newContext({ ...reglages, locale: 'fr-FR', serviceWorkers: 'block', reducedMotion: 'reduce', ...plus }); const page = await contexte.newPage(); const erreurs = []; page.setDefaultTimeout(10000);
    page.on('pageerror', (e) => erreurs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
    const fils = new Set(); let coupe = false;
    if (coupable) {
      await page.routeWebSocket(/\/\.ws\?/, (ici) => { if (coupe) { ici.close({ code: 4000 }); return; } const la = ici.connectToServer(); const fil = { ici, la }; fils.add(fil); la.onClose(() => { fils.delete(fil); ici.close({ code: 4000 }); }); ici.onClose(() => { fils.delete(fil); la.close(); }); });
      await page.route(/\/\.lp\?/, (r) => (coupe ? r.abort() : r.continue()));
    }
    await page.goto(adresse);
    const T = {
      nom, page, contexte, erreurs, bouton: (x) => page.getByRole('button', { name: x }), texte: () => page.innerText('body'), consigne: () => page.innerText('.consigne h1'),
      couper() { coupe = true; for (const { ici, la } of [...fils]) { la.close(); ici.close({ code: 4000 }); } }, retablir() { coupe = false; },
      async debloquer(code = CODE) { await page.fill('#acces', code); await T.bouton('Débloquer le jeu').click(); },
      async profil(action, couleur) { await page.fill('#pseudo', nom); if (couleur != null) await page.locator(`.nuancier label:nth-child(${couleur + 1})`).click(); await T.bouton(action).click(); await page.waitForSelector('.salon, .proces, .podium'); },
      async creer(couleur) { await T.bouton('Créer une partie').click(); await T.profil('Créer la salle', couleur); return page.locator('.bloc.code .tuiles').innerText().then((x) => x.replace(/\s/g, '')); },
      async rejoindre(code, couleur) { await page.fill('#code', code); await T.bouton('Rejoindre').click(); await page.waitForSelector('#pseudo'); await T.profil('Entrer dans la salle', couleur); }
    };
    if (debloque) await T.debloquer(); tels.push(T); return T;
  }
  return {
    base, site, nav, url, tels, tel, salle: (code, quoi = '') => base.lire(`verdict/salles/${code}${quoi && '/' + quoi}`),
    // Avec VUES=dossier, garde une image de l'écran. Sinon, ne fait rien.
    photo: async (x, nom, plus = {}) => { if (!dossier) return; await attendre(150); await x.page.screenshot({ path: path.join(dossier, `${String(++n).padStart(2, '0')}-${nom}.png`), ...plus }); },
    erreurs: () => tels.flatMap((x) => x.erreurs.map((e) => `${x.nom} : ${e}`))
  };
}

// Une table de jeu pour les tests : l'émulateur, le site, un navigateur, et tout se range à la fin.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { construire } from '../construire.mjs';
import { lancerEmulateur } from './emulateur.mjs';
import { DOCS, servir } from './serveur.mjs';
import { navigateur, telephone } from './telephones.mjs';

export const CARTES = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'cartes.json'), 'utf8'));
export const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
// Répète jusqu'à ce que ce soit vrai, dix secondes au plus.
export async function jusqua(f, quoi = 'condition', delai = 10000) { const fin = Date.now() + delai; for (;;) { const v = await f(); if (v) return v; if (Date.now() > fin) throw new Error('Toujours pas : ' + quoi); await attendre(60); } }

export async function dresser(t, { vues } = {}) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'mot-bidon-')); await construire(path.join(racine, 'mot-bidon')); // les sources du moment, sans toucher à docs/
  const [base, site, nav] = await Promise.all([lancerEmulateur(), servir({ racine }), navigateur()]); const url = `${site.url}?emulateur=${base.port}`; const tels = []; let n = 0;
  t.after(async () => { await nav.close(); await Promise.all([site.arreter(), base.arreter()]); fs.rmSync(racine, { recursive: true, force: true }); });
  const dossier = process.env.VUES && path.join(process.env.VUES, vues || t.name.replace(/[^\p{L}\p{N}]+/gu, '-')); if (dossier) { fs.rmSync(dossier, { recursive: true, force: true }); fs.mkdirSync(dossier, { recursive: true }); }
  return {
    base, site, nav, url, tels, racine,
    async tel(nom, plus = {}) { const { adresse = url, ...reste } = plus; const x = await telephone(nav, adresse, { nom, ...reste }); tels.push(x); return x; },
    salle: (code, quoi = '') => base.lire(`motbidon/salles/${code}${quoi && '/' + quoi}`),
    // Avec VUES=dossier, garde une image de l'écran (après un temps de pose, pour laisser finir les animations). Sinon, ne fait rien.
    photo: async (x, nom, pose = 0, plus = {}) => { if (!dossier) return; if (pose) await attendre(pose); await x.page.screenshot({ path: path.join(dossier, `${String(++n).padStart(2, '0')}-${nom}.png`), ...plus }); },
    erreurs: () => tels.flatMap((x) => x.erreurs.map((e) => `${x.nom} : ${e}`))
  };
}
export { DOCS };

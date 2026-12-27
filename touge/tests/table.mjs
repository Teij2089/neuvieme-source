// Une course pour les tests : l'émulateur, le site, un navigateur, et tout se range à la fin.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { construire } from '../construire.mjs';
import { depuisSalle, versEtat } from '../src/fil.js';
import * as J from '../src/jeu.js';
import { lancerEmulateur } from './emulateur.mjs';
import { DOCS, servir } from './serveur.mjs';
import { navigateur, telephone } from './telephones.mjs';

export const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
// Répète jusqu'à ce que ce soit vrai, dix secondes au plus.
export async function jusqua(f, quoi = 'condition', delai = 10000) { const fin = Date.now() + delai; for (;;) { const v = await f(); if (v) return v; if (Date.now() > fin) throw new Error('Toujours pas : ' + quoi); await attendre(60); } }

export async function dresser(t, { vues, sansBase = false } = {}) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'touge-')); await construire(path.join(racine, 'touge')); // les sources du moment, sans toucher à docs/
  const [base, site, nav] = await Promise.all([sansBase ? null : lancerEmulateur(), servir({ racine }), navigateur()]); const url = base ? `${site.url}?emulateur=${base.port}` : site.url; const tels = []; let n = 0;
  t.after(async () => { await nav.close(); await Promise.all([site.arreter(), base?.arreter()]); fs.rmSync(racine, { recursive: true, force: true }); });
  const dossier = process.env.VUES && path.join(process.env.VUES, vues || t.name.replace(/[^\p{L}\p{N}]+/gu, '-')); if (dossier) { fs.rmSync(dossier, { recursive: true, force: true }); fs.mkdirSync(dossier, { recursive: true }); }
  const T = {
    base, site, nav, url, tels, racine,
    async tel(nom, plus = {}) { const { adresse = url, ...reste } = plus; const x = await telephone(nav, adresse, { nom, ...reste }); tels.push(x); return x; },
    // Une partie ouverte, avec tout le monde au paddock. Le premier nom est l'hôte.
    async partie(noms, voitures = []) { const [hote, ...autres] = await Promise.all(noms.map((x) => T.tel(x))); const code = await hote.creer(voitures[0]); for (const [i, x] of autres.entries()) await x.rejoindre(code, voitures[i + 1]); return { code, hote, autres, tous: [hote, ...autres] }; },
    // La salle entière est rendue dans la forme du jeu ; un morceau (`quoi`), tel que la base le garde (src/fil.js).
    salle: async (code, quoi = '') => { const x = await base.lire(`touge/salles/${code}${quoi && '/' + quoi}`); return quoi ? x : depuisSalle(x); },
    // Change la situation d'un ou plusieurs pilotes, en administrateur : { nom: { pos: 12, pneus: 3 } }. Rend l'état écrit.
    async placer(code, places, plus = {}) { const s = await T.salle(code); const pilotes = { ...s.etat.pilotes }; for (const [nom, x] of Object.entries(places)) { const id = J.listeJoueurs(s).find((j) => j.nom === nom).id; pilotes[id] = { ...pilotes[id], ...x }; } const etat = { ...s.etat, ...plus, pilotes }; await base.ecrire(`touge/salles/${code}/etat`, versEtat(etat)); return etat; },
    // Laisse passer le récit et règle les duels, jusqu'au prochain choix ou au podium. Rend l'état.
    async tourSuivant(code, tour, cote = 'Intérieur') {
      return jusqua(async () => {
        const e = await T.salle(code, 'etat'); if (e.phase === 'podium' || (e.phase === 'choix' && e.tour > tour)) return e;
        if (e.phase === 'duel') for (const x of tels) { const b = x.page.locator('.cote[aria-pressed=false]', { hasText: cote }); if (await b.count() && !(await x.page.locator('.cote.choisie').count())) await b.first().click({ timeout: 1000 }).catch(() => {}); }
        return null;
      }, `la fin du tour ${tour}`, 40000);
    },
    // Avec VUES=dossier, garde une image de l'écran (après un temps de pose, pour laisser finir les animations). Sinon, ne fait rien.
    photo: async (x, nom, pose = 0, plus = {}) => { if (!dossier) return; if (pose) await attendre(pose); await x.page.screenshot({ path: path.join(dossier, `${String(++n).padStart(2, '0')}-${nom}.png`), ...plus }); },
    erreurs: () => tels.flatMap((x) => x.erreurs.map((e) => `${x.nom} : ${e}`))
  };
  return T;
}
export { DOCS };

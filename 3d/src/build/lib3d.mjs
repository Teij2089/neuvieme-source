// Outils de construction de l'application 3D (« Sous tous les angles »).
// L'application 3D est séparée du jeu d'origine : ses épisodes vivent dans 3d/episodes/, sa sortie dans docs/3d/.
// Elle partage avec lui, en lecture seule : les fonctions de chiffrement, le rendu des documents et le moteur d'événements.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
export { puzzleHash, accHash, encrypt, decrypt, sha256, rmrf, mkdirp, KDF_ITER } from '../../../src/build/lib.mjs';

export const DIR3 = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const ROOT = path.resolve(DIR3, '..');
export const OUT3 = path.join(ROOT, 'docs', '3d');
export const APP = JSON.parse(fs.readFileSync(path.join(DIR3, 'app.json'), 'utf8'));

// Un épisode = un dossier 3d/episodes/<slug>/ avec son episode.json (num, slug, title, subtitle, storage, accessHash).
// NS3D_EPISODES : autre dossier d'épisodes (essais).
const EPDIR = process.env.NS3D_EPISODES || path.join(DIR3, 'episodes');
export const EPISODES3 = fs.readdirSync(EPDIR, { withFileTypes: true }).filter((d) => d.isDirectory())
  .map((d) => path.join(EPDIR, d.name, 'episode.json')).filter((f) => fs.existsSync(f))
  .map((f) => ({ ...JSON.parse(fs.readFileSync(f, 'utf8')), dir: path.dirname(f) })).sort((a, b) => a.num - b.num);

export function episode3(key) {
  const e = EPISODES3.find((x) => x.num === String(key) || x.slug === key);
  if (!e) throw new Error(`Épisode 3D inconnu : ${key} (choix : ${EPISODES3.map((x) => x.slug).join(', ')})`);
  return e;
}
export const loadCase3 = (ep) => JSON.parse(fs.readFileSync(path.join(ep.dir, 'case.json'), 'utf8'));

// Codes d'accès : même système que le jeu d'origine (même sel, même calcul, même code maître).
// On ne lit ici que des empreintes ; aucun code n'est écrit dans le dépôt.
export function loadAccess3() {
  const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'access.json'), 'utf8'));
  return { salt: A.salt, iter: A.iter, master: A.master, episodes: Object.fromEntries(EPISODES3.map((e) => [e.num, e.accessHash])) };
}
export const normCode = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export function hashCode(code) {
  const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'access.json'), 'utf8'));
  return crypto.pbkdf2Sync(normCode(code), A.salt, A.iter, 32, 'sha256').toString('hex');
}

export function readAll(files) { return files.map((f) => fs.readFileSync(f)); }
export const short = (...bufs) => { const h = crypto.createHash('sha256'); bufs.flat().forEach((b) => h.update(b)); return h.digest('hex').slice(0, 10); };

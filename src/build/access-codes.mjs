// Codes d'accès par épisode. Les codes en clair ne sont JAMAIS versionnés : ils vivent dans access-codes.local.json
// (ignoré par git). Ce script en tire access.json (versionné, public) : seulement des empreintes PBKDF2.
//   node src/build/access-codes.mjs          → (re)calcule access.json depuis access-codes.local.json
//   node src/build/access-codes.mjs --new    → tire de nouveaux codes (écrase le fichier local !)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT, EPISODES } from './lib.mjs';

export const LOCAL = path.join(ROOT, 'access-codes.local.json');
export const PUBLIC = path.join(ROOT, 'access.json');
export const ACCESS_SALT = 'ns-acces-v1';
export const ACCESS_ITER = 150000;
const WORDS = { 1: 'SOURCE', 2: 'SERVANTE', 3: 'FERRY', 4: 'AUTOMATE', 5: 'ANTENNE', 6: 'NEIGE', 7: 'CHATEAU' };
// Normalisation identique côté téléphone : majuscules, sans accents, sans espaces ni tirets.
export const normCode = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export const hashCode = (s) => crypto.pbkdf2Sync(normCode(s), ACCESS_SALT, ACCESS_ITER, 32, 'sha256').toString('hex');
export function localCodes() { try { return JSON.parse(fs.readFileSync(LOCAL, 'utf8')); } catch { return null; } }

if (import.meta.url === `file://${process.argv[1]}`) {
  let L = localCodes();
  if (process.argv.includes('--new') || !L) {
    const d = (n) => Array.from({ length: n }, () => crypto.randomInt(10)).join('');
    L = { episodes: Object.fromEntries(EPISODES.map((e) => [e.num, `${WORDS[e.num] || 'ENQUETE'}-${d(4)}`])), master: `MAITRE-${d(8)}` };
    fs.writeFileSync(LOCAL, JSON.stringify(L, null, 2) + '\n');
  }
  const out = { salt: ACCESS_SALT, iter: ACCESS_ITER, episodes: Object.fromEntries(Object.entries(L.episodes).map(([k, v]) => [k, hashCode(v)])), master: hashCode(L.master) };
  fs.writeFileSync(PUBLIC, JSON.stringify(out, null, 2) + '\n');
  console.log(`access.json : ${Object.keys(out.episodes).length} épisodes + code maître (empreintes seulement).`);
}

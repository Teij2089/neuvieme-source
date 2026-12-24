// Tire au sort le code d'accès d'un épisode 3D (forme MOT-1234). Même système que le jeu d'origine : même sel, même calcul.
//   node 3d/src/build/code.mjs <épisode>             tire un code, si l'épisode n'en a pas encore
//   node 3d/src/build/code.mjs <épisode> --nouveau   en tire un autre (l'ancien cessera de marcher)
//   … --mots=<fichier>                               prend le mot dans cette liste, gardée hors du dépôt
// Seule l'empreinte est écrite dans le dépôt (episode.json). Le code en clair va dans 3d/access-codes.local.json, jamais versionné.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DIR3, ROOT, EPISODES3, hashCode, normCode } from './lib3d.mjs';
import { EPISODES } from '../../../src/build/lib.mjs';

const LOCAL = path.join(DIR3, 'access-codes.local.json');
// Le mot : tiré d'une liste donnée par --mots (un mot par ligne, à ne jamais publier : elle aiderait à deviner le code),
// ou, sans liste, un mot inventé de trois syllabes, facile à dicter au téléphone. Aucun rapport avec l'intrigue.
const tire = (l) => l[crypto.randomInt(l.length)]; const arg = (k) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || '').slice(k.length + 3);
const MOTS = arg('mots') ? [...new Set(fs.readFileSync(arg('mots'), 'utf8').split(/\s+/).map(normCode).filter((m) => /^[A-Z]{5,9}$/.test(m)))] : null; if (MOTS && MOTS.length < 2000) { console.error(`Liste trop courte (${MOTS.length} mots) : 2 000 au moins, sinon le code se devine.`); process.exit(1); }
const mot = () => (MOTS ? tire(MOTS) : Array.from({ length: 3 }, () => tire([...'BDFGJLMNPRSTV']) + tire([...'AEIOU'])).join('') + tire(['', 'L', 'N', 'R', 'S']));

const slug = process.argv[2]; const file = slug && path.join(DIR3, 'episodes', slug, 'episode.json');
if (!slug || !fs.existsSync(file)) { console.error('Épisode introuvable. Usage : node 3d/src/build/code.mjs <épisode> [--nouveau]'); process.exit(1); }
const E = JSON.parse(fs.readFileSync(file, 'utf8')); const again = process.argv.includes('--nouveau');
if (E.accessHash && !again) { console.log(`« ${E.title} » a déjà un code. Ajoutez --nouveau pour le remplacer.`); process.exit(0); }
const pris = JSON.stringify([JSON.parse(fs.readFileSync(path.join(ROOT, 'access.json'), 'utf8')), EPISODES, EPISODES3]); // toutes les empreintes déjà prises, dans les deux jeux
let code, hash; do { code = `${mot()}-${String(crypto.randomInt(10000)).padStart(4, '0')}`; hash = hashCode(code); } while (pris.includes(hash) || /(\d)\1\1\1|1234|4321/.test(code));
E.accessHash = hash; fs.writeFileSync(file, JSON.stringify(E, null, 2) + '\n');
const L = fs.existsSync(LOCAL) ? JSON.parse(fs.readFileSync(LOCAL, 'utf8')) : {}; L[slug] = code; fs.writeFileSync(LOCAL, JSON.stringify(L, null, 2) + '\n', { mode: 0o600 });
console.log(`Empreinte écrite dans ${path.relative(ROOT, file)}. Le code (${normCode(code).length} signes) est dans ${path.relative(ROOT, LOCAL)}, hors du dépôt.`);

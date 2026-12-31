// Tire au sort le code d'accès du jeu (forme MOT-1234). Même système que les enquêtes du dépôt : même sel, même calcul, même code maître.
//   npm run code                 tire un code, si le jeu n'en a pas encore
//   npm run code -- --nouveau    en tire un autre (l'ancien ne débloquera plus de nouveau téléphone) ; relancer ensuite npm run build
// Seule l'empreinte va dans le dépôt (acces.json). Le code en clair va dans access-codes.local.json, jamais versionné.
import crypto from 'node:crypto';
import fs from 'node:fs';
import { normaliser } from '../src/acces.js';

const la = (f) => new URL('../' + f, import.meta.url); const { salt, iter } = JSON.parse(fs.readFileSync(la('../access.json'), 'utf8'));
if (fs.existsSync(la('acces.json')) && !process.argv.includes('--nouveau')) { console.log('Le jeu a déjà un code. Ajoute « -- --nouveau » pour le remplacer.'); process.exit(0); }
const tire = (l) => l[crypto.randomInt(l.length)]; const syllabe = () => tire([...'BDFGJLMNPRSTV']) + tire([...'AEIOU']);
let code; do code = `${syllabe()}${syllabe()}${syllabe()}${tire(['', 'L', 'N', 'R', 'S'])}-${String(crypto.randomInt(10000)).padStart(4, '0')}`; while (/(\d)\1\1\1|1234|4321/.test(code));
fs.writeFileSync(la('acces.json'), JSON.stringify({ empreinte: crypto.pbkdf2Sync(normaliser(code), salt, iter, 32, 'sha256').toString('hex') }, null, 2) + '\n');
fs.writeFileSync(la('access-codes.local.json'), JSON.stringify({ 'chef-de-rang': code }, null, 2) + '\n', { mode: 0o600 });
console.log('Empreinte écrite dans acces.json. Le code est dans access-codes.local.json, hors du dépôt.');

// Réunit les règles des quatre jeux qui partagent la base (Mot Bidon, Touge, Le Chef de Rang, Le Verdict) en un seul fichier, à coller tel quel dans la console Firebase.
//   npm run regles      écrit base/regles-completes.json, à relancer si les règles d'un des quatre jeux changent
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const depot = (f) => new URL('../../' + f, import.meta.url); const lire = (f) => JSON.parse(fs.readFileSync(depot(f), 'utf8')).rules;
export const COMPLETES = depot('chef-de-rang/base/regles-completes.json');
export function reunir() {
  const rules = { '.read': false, '.write': false };
  for (const [chemin, jeu] of [['motbidon', 'mot-bidon'], ['touge', 'touge'], ['chefderang', 'chef-de-rang'], ['verdict', 'verdict']]) rules[chemin] = lire(`${jeu}/base/regles.json`)[chemin];
  return JSON.stringify({ rules }, null, 2) + '\n';
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { fs.writeFileSync(COMPLETES, reunir()); console.log('base/regles-completes.json : les règles des quatre jeux.'); }

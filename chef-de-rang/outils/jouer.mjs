// Jouer sur cette machine, sans toucher à la vraie base :   npm start
// Lance l'émulateur de Realtime Database et un serveur local. Ouvre l'adresse affichée dans plusieurs onglets : un onglet, un joueur.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { construire } from '../construire.mjs';
import { CODE, codesEssai } from '../tests/codes.mjs';
import { lancerEmulateur } from '../tests/emulateur.mjs';
import { servir } from '../tests/serveur.mjs';

const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'chef-de-rang-')); await construire(path.join(racine, 'chef-de-rang'), codesEssai()); // docs/ n'est pas touché
const base = await lancerEmulateur({ port: Number(process.env.PORT_BASE) || 9000 }); const site = await servir({ racine, port: Number(process.env.PORT) || 8080 });
console.log(`Le Chef de Rang se joue ici : ${site.url}?emulateur=${base.port}   (Ctrl+C pour arrêter)\nCode d'accès, sur cette machine seulement : ${CODE}`);
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, async () => { await base.arreter(); process.exit(0); });

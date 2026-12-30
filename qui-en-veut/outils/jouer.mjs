// npm start : construit le jeu et l'ouvre sur l'ordinateur. Les téléphones du même Wi-Fi peuvent aussi l'ouvrir.
import os from 'node:os';
import { PUBLIE, construire } from '../construire.mjs';
import { servir } from '../tests/serveur.mjs';

const { version } = await construire(); await construire(PUBLIE); const site = await servir({ port: Number(process.env.PORT) || 8090, hote: '0.0.0.0' }); console.log(`Qui en veut ? ${version}\n  sur cet ordinateur : ${site.url}`);
for (const a of Object.values(os.networkInterfaces()).flat()) if (a.family === 'IPv4' && !a.internal) console.log(`  sur un téléphone   : ${site.url.replace('127.0.0.1', a.address)}`);

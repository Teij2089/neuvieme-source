// Jouer sur cette machine, sans toucher à la vraie base :   npm start
// Lance l'émulateur de Realtime Database et un serveur local. Ouvre l'adresse affichée dans plusieurs onglets : un onglet, un joueur.
import { construire } from '../construire.mjs';
import { lancerEmulateur } from '../tests/emulateur.mjs';
import { servir } from '../tests/serveur.mjs';

await construire(); const base = await lancerEmulateur({ port: Number(process.env.PORT_BASE) || 9000 }); const site = await servir({ port: Number(process.env.PORT) || 8080 });
console.log(`Mot Bidon ! se joue ici : ${site.url}?emulateur=${base.port}   (Ctrl+C pour arrêter)`);
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, async () => { await base.arreter(); process.exit(0); });

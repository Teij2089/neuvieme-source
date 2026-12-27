// L'émulateur officiel de Realtime Database, avec les vraies règles de base/regles.json.
// Le fichier .jar est rangé là où firebase-tools le range ; il est téléchargé chez Google s'il manque, et son empreinte est vérifiée.
import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const VERSION = '4.11.2';
const EMPREINTE = 'b70d99344caf17c98b6f910fa8f6edf32a7c016cb1035e8915f70d38901eb97f';
const NOM = `firebase-database-emulator-v${VERSION}.jar`;
const JAR = process.env.EMULATEUR_JAR || path.join(os.homedir(), '.cache/firebase/emulators', NOM);
export const REGLES = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'base', 'regles.json');
export const ESPACE = 'liste-courses-867a9-default-rtdb'; // même nom que la vraie base, mais tout reste sur cette machine

const empreinte = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
async function jar() {
  if (fs.existsSync(JAR) && empreinte(JAR) === EMPREINTE) return JAR;
  const r = await fetch(`https://storage.googleapis.com/firebase-preview-drop/emulator/${NOM}`);
  if (!r.ok) throw new Error('Émulateur introuvable : ' + r.status);
  const provisoire = `${JAR}.${process.pid}`; fs.mkdirSync(path.dirname(JAR), { recursive: true });
  fs.writeFileSync(provisoire, Buffer.from(await r.arrayBuffer()));
  if (empreinte(provisoire) !== EMPREINTE) { fs.rmSync(provisoire); throw new Error('Émulateur : empreinte inattendue'); }
  fs.renameSync(provisoire, JAR); // d'un coup : plusieurs tests peuvent le demander en même temps
  return JAR;
}
const portLibre = () => new Promise((ok) => { const s = net.createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)); }); });

export async function lancerEmulateur({ port, regles = REGLES } = {}) {
  port ||= await portLibre();
  const fichier = await jar();
  const enfant = spawn('java', ['-Duser.language=en', '-Djava.net.preferIPv4Stack=true', '-jar', fichier, '--host', '127.0.0.1', '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'] });
  let journal = ''; for (const f of [enfant.stdout, enfant.stderr]) f.on('data', (d) => { journal += d; });
  const base = `http://127.0.0.1:${port}`;
  const url = (chemin, plus = '') => `${base}/${chemin}.json?ns=${ESPACE}${plus}`;
  const patron = { Authorization: 'Bearer owner' }; // l'administrateur de l'émulateur : passe outre les règles
  for (let i = 0; ; i++) {
    try { if ((await fetch(url('.settings/rules'), { headers: patron })).ok) break; } catch { /* pas encore prêt */ }
    if (i > 250 || enfant.exitCode !== null) throw new Error('L’émulateur ne démarre pas :\n' + journal);
    await new Promise((r) => setTimeout(r, 100));
  }
  const envoyer = async (methode, chemin, v) => { const r = await fetch(url(chemin), { method: methode, headers: patron, body: JSON.stringify(v) }); if (!r.ok) throw new Error(await r.text()); return r.json(); };
  const E = {
    port, base, enfant, adresse: `${base}?ns=${ESPACE}`, journal: () => journal,
    async regler(texte) { const r = await fetch(url('.settings/rules'), { method: 'PUT', headers: patron, body: texte }); if (!r.ok) throw new Error('Règles refusées : ' + (await r.text())); },
    // En administrateur (sans règles) : pour préparer ou relire une situation.
    lire: async (chemin) => (await fetch(url(chemin), { headers: patron })).json(),
    ecrire: (chemin, v) => envoyer('PUT', chemin, v), modifier: (chemin, v) => envoyer('PATCH', chemin, v),
    // Comme un joueur (règles appliquées) : rend le code HTTP et la réponse.
    joueur: async (methode, chemin, v, plus = '') => { const r = await fetch(url(chemin, plus), { method: methode, body: v === undefined ? undefined : JSON.stringify(v) }); return { statut: r.status, corps: await r.json().catch(() => null) }; },
    vider: async () => { await fetch(url(''), { method: 'DELETE', headers: patron }); },
    arreter: () => new Promise((ok) => { enfant.once('exit', ok); enfant.kill(); })
  };
  await E.regler(fs.readFileSync(regles, 'utf8'));
  return E;
}

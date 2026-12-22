import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { normalizeAnswer } from '../render/typo.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const KDF_ITER = 100000;

// Épisodes : l'épisode 1 vit à la racine (docs/, print/), les suivants dans un sous-dossier (docs/<slug>/, print/<slug>/).
// L'épisode construit est choisi par la variable d'environnement EPISODE (numéro ou slug ; 1 par défaut).
// Un épisode peut aussi se déclarer lui-même dans episodes/<slug>/episode.json (mêmes champs, plus « accessHash »,
// l'empreinte de son code d'accès) : deux épisodes fabriqués en parallèle ne touchent alors pas au même fichier.
const SELF = fs.readdirSync(path.join(ROOT, 'episodes'), { withFileTypes: true }).filter((d) => d.isDirectory())
  .map((d) => path.join(ROOT, 'episodes', d.name, 'episode.json')).filter((f) => fs.existsSync(f)).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
export const EPISODES = JSON.parse(fs.readFileSync(path.join(ROOT, 'episodes.json'), 'utf8'));
for (const e of SELF) if (!EPISODES.some((x) => x.num === e.num)) EPISODES.push(e);
EPISODES.sort((a, b) => a.num - b.num);
// Empreintes des codes d'accès (jamais les codes) : access.json, complété par les épisodes déclarés à part.
export function loadAccess() {
  const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'access.json'), 'utf8'));
  return { ...A, episodes: { ...Object.fromEntries(SELF.filter((e) => e.accessHash).map((e) => [e.num, e.accessHash])), ...A.episodes } };
}
export function episode(key = process.env.EPISODE || '1') {
  const e = EPISODES.find((x) => x.num === String(key) || (x.slug && x.slug === key));
  if (!e) throw new Error(`Épisode inconnu : ${key} (choix : ${EPISODES.map((x) => x.num + (x.slug ? '/' + x.slug : '')).join(', ')})`);
  const sub = e.slug ? e.slug + '/' : '';
  return { ...e, sub, caseFile: path.join(ROOT, e.dir, 'case.json'), docs: path.join(ROOT, 'docs', e.slug), print: path.join(ROOT, 'print', e.slug), html: path.join(ROOT, 'build', 'print-html', e.slug || 'ep1') };
}
export const EP = episode();

export function loadCase(ep = EP) {
  return JSON.parse(fs.readFileSync(ep.caseFile, 'utf8'));
}

// Adresse publique de l'application de l'épisode (BASE_URL désigne la racine du site).
export function baseUrl(ep = EP) {
  let u = process.env.BASE_URL || 'http://localhost:8080/';
  if (!u.endsWith('/')) u += '/';
  return u + ep.sub;
}

export const sha256 = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
export const puzzleHash = (salt, id, answer) => sha256(`${salt}|${id}|${normalizeAnswer(answer)}`);
export const accHash = (salt, qid, choice) => sha256(`${salt}|acc|${qid}|${choice}`);

// AES-256-GCM, clé dérivée par PBKDF2-SHA256 (compatible WebCrypto : tag ajouté à la fin du chiffré)
export function encrypt(obj, password, saltStr) {
  const key = crypto.pbkdf2Sync(normalizeAnswer(password), saltStr, KDF_ITER, 32, 'sha256');
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final(), c.getAuthTag()]);
  return { s: saltStr, iv: iv.toString('base64'), ct: ct.toString('base64') };
}

export function decrypt(blob, password) {
  const key = crypto.pbkdf2Sync(normalizeAnswer(password), blob.s, KDF_ITER, 32, 'sha256');
  const buf = Buffer.from(blob.ct, 'base64');
  const d = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(blob.iv, 'base64'));
  d.setAuthTag(buf.subarray(buf.length - 16));
  return JSON.parse(Buffer.concat([d.update(buf.subarray(0, buf.length - 16)), d.final()]).toString('utf8'));
}

export function rmrf(p) { fs.rmSync(p, { recursive: true, force: true }); }
export function mkdirp(p) { fs.mkdirSync(p, { recursive: true }); }

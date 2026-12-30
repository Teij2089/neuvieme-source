// Un petit serveur de fichiers, avec les mêmes adresses que GitHub Pages : site/ est servi sous /neuvieme-source/qui-en-veut/, et docs/ (les autres jeux, lus seulement) à côté.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = path.dirname(fileURLToPath(import.meta.url)); export const SITE = path.join(ICI, '..', 'site'); export const DOCS = path.join(ICI, '..', '..', 'docs');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
export async function servir({ port = 0, hote = '127.0.0.1' } = {}) {
  const serveur = http.createServer((q, r) => {
    const chemin = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (!chemin.startsWith('/neuvieme-source/')) return r.writeHead(404).end();
    const [, notre, reste] = chemin.match(/^\/neuvieme-source(\/qui-en-veut(?=\/|$))?(.*)$/); const base = notre ? SITE : DOCS; let f = path.join(base, path.normalize(reste)); if (!f.startsWith(base)) return r.writeHead(404).end();
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!chemin.endsWith('/')) return r.writeHead(301, { location: chemin + '/' }).end(); f = path.join(f, 'index.html'); }
    if (!fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => serveur.listen(port, hote, ok)); const racine = `http://127.0.0.1:${serveur.address().port}/neuvieme-source/`;
  return { racine, url: racine + 'qui-en-veut/', arreter: () => new Promise((ok) => { serveur.closeAllConnections(); serveur.close(ok); }) };
}

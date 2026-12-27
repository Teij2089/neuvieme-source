// Un petit serveur qui imite GitHub Pages : docs/ publié sous /neuvieme-source/, avec dix minutes de cache comme en vrai.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DOCS = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'docs');
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8' };

export async function servir({ port = 0, racine = DOCS } = {}) {
  const demandes = [];
  const s = http.createServer((q, r) => {
    const { pathname } = new URL(q.url, 'http://x'); demandes.push(q.url);
    if (!pathname.startsWith('/neuvieme-source/')) { r.writeHead(404).end(); return; }
    let f = path.join(racine, path.normalize(decodeURIComponent(pathname.slice('/neuvieme-source/'.length)))); if (!f.startsWith(racine)) { r.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!pathname.endsWith('/')) { r.writeHead(301, { location: pathname + '/' }).end(); return; } f = path.join(f, 'index.html'); }
    if (!fs.existsSync(f)) { r.writeHead(404, { 'content-type': 'text/plain' }).end('404'); return; }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f).slice(1)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => s.listen(port, '127.0.0.1', ok)); const accueil = `http://127.0.0.1:${s.address().port}/neuvieme-source/`;
  return { port: s.address().port, demandes, accueil, url: accueil + 'touge/', arreter: () => new Promise((ok) => { s.closeAllConnections?.(); s.close(ok); }) };
}

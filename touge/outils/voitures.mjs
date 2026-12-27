// La planche de toutes les voitures, pour vérifier un dessin :   npm run voitures
// Écrit une page web et affiche son adresse ; elle s'ouvre dans n'importe quel navigateur.
import { writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PAYS, VOITURES } from '../donnees/voitures.js';
import { COULEURS_JOUEURS } from '../src/couleurs.js';
import { COULEURS, dessin } from '../src/voiture.js';

const svg = (id, fond, pxParMetre, contour) => {
  const { boite: b, contour: c, pieces } = dessin(id); const l = (b.l * pxParMetre) / 100;
  return `<svg width="${l.toFixed(1)}" height="${((b.h * pxParMetre) / 100).toFixed(1)}" viewBox="${b.x} ${b.y} ${b.l} ${b.h}">${contour ? `<path d="${c}" fill="${contour}" stroke="${contour}" stroke-width="22" stroke-linejoin="round"/>` : ''}${pieces.map((p) => (p.genre === 'trait' || p.genre === 'bord' ? `<path d="${p.d}" fill="none" stroke="${COULEURS[p.genre]}" stroke-width="2.4"/>` : `<path d="${p.d}" fill="${p.genre === 'caisse' ? fond : COULEURS[p.genre]}"/>`)).join('')}</svg>`;
};
const cartes = VOITURES.map((v, i) => { const c = COULEURS_JOUEURS[i % 6].fond; return `<div class="v">${svg(v.id, c, 62)}<b>${v.marque} ${v.modele}</b><small>${PAYS[v.pays]} · ${v.acceleration} ${v.tenue} ${v.freinage} · ${v.esprit}</small><div class="route">${[0, 2, 3].map((k) => svg(v.id, COULEURS_JOUEURS[(i + k) % 6].fond, 12, '#fff')).join('')}</div></div>`; }).join('');
const sortie = process.argv[2] || path.join(os.tmpdir(), 'touge-voitures.html');
writeFileSync(sortie, `<!doctype html><meta charset="utf-8"><title>Touge, toutes les voitures</title><style>body{font:14px system-ui;margin:16px;background:#f6f6f3;color:#17191d}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:18px}.v{display:grid;gap:4px;align-content:end}.route{display:flex;gap:14px;align-items:end;background:#43474e;padding:8px 10px;border-radius:8px}</style><main>${cartes}</main>`);
console.log(pathToFileURL(sortie).href);

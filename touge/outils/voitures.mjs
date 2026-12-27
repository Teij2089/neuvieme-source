// La planche de toutes les voitures, pour vérifier un dessin :   npm run voitures
// Écrit une page web et affiche son adresse ; elle s'ouvre dans n'importe quel navigateur. Chaque voiture y est de face, de dos (avec un autocollant et une plaque), puis comme sur la piste, de jour et de nuit.
import { writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { MYSTERE, PAYS, VOITURES } from '../donnees/voitures.js';
import { COULEURS_JOUEURS } from '../src/couleurs.js';
import { enSVG } from '../src/trace.js';
import { GARAGE, PLONGEE, ROUTE, peindre } from '../src/voiture.js';

const svg = (id, fond, metre, vue, nuit) => { const { boite: b, traces } = peindre(id, fond, vue, nuit); const k = metre / 100; return `<svg width="${(b.l * k).toFixed(1)}" height="${(b.h * k).toFixed(1)}" viewBox="${b.x} ${b.y} ${b.l} ${b.h}">${enSVG(traces)}</svg>`; };
const cartes = [...VOITURES, MYSTERE].map((v, i) => {
  const c = (k) => COULEURS_JOUEURS[(i + k) % 12].fond; const deco = `${v.id}0tv${AUTOCOLLANTS[i % AUTOCOLLANTS.length].lettre}touge${i % 10}`; // avec un autocollant et une plaque
  return `<div class="v"><div class="grand">${svg(v.id, c(0), 38, GARAGE)}${svg(deco, c(0), 38, [33, 17])}</div><b>${v.marque} ${v.modele}</b><small>${PAYS[v.pays]} · ${v.acceleration} ${v.tenue} ${v.freinage} · ${v.esprit}</small>
<div class="route">${svg(v.id, c(2), 14, ROUTE)}${svg(v.id, c(3), 14, [156, PLONGEE])}${svg(deco, c(4), 14, [90, PLONGEE])}</div><div class="route nuit">${svg(v.id, c(2), 14, ROUTE, true)}${svg(v.id, c(3), 14, [156, PLONGEE], true)}${svg(v.id, c(4), 14, [90, PLONGEE], true)}</div></div>`;
}).join('');
const sortie = process.argv[2] || path.join(os.tmpdir(), 'touge-voitures.html');
writeFileSync(sortie, `<!doctype html><meta charset="utf-8"><title>Touge, toutes les voitures</title><style>body{font:14px system-ui;margin:16px;background:#f6f6f3;color:#17191d}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:22px}.v{display:grid;gap:4px;align-content:end}.grand,.route{display:flex;gap:14px;align-items:end}.route{background:#646a74;padding:8px 10px;border-radius:8px}.nuit{background:#2a3146}</style><main>${cartes}</main>`);
console.log(pathToFileURL(sortie).href);

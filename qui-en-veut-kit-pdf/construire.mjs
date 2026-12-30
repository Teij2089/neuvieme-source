// Fabrique « Qui-en-veut-kit-a-imprimer.pdf » : 20 pages A4.   node construire.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { ICI, JEU, objets, commandes, regles, guide, reglesDor } from './textes.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
export const PDF = path.join(ICI, 'Qui-en-veut-kit-a-imprimer.pdf');
const police = fs.readFileSync(path.join(JEU, 'site/bricolage.woff2')).toString('base64');

// Espaces insécables, pour qu'aucune ligne ne commence par « ! », « ? », « : » ou « » ».
const typo = (h) => h.replace(/ ([!?:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const paquets = (l, n) => Array.from({ length: Math.ceil(l.length / n) }, (_, i) => l.slice(i * n, (i + 1) * n));
const section = ({ titre, corps }) => `<section><h2>${titre}</h2>${corps}</section>`;
const page = (classe, html) => `<div class="page ${classe}">${typo(html)}</div>`;
const planche = (sorte, entete) => (l) => page('planche', `<div class="grille">${l.map((t) => `<div class="carte ${sorte}"><div class="entete">${entete}</div><div class="texte"><span>${t}</span></div></div>`).join('')}</div>`);

const [avantOr, apresOr] = [regles.sections.slice(0, 5), regles.sections.slice(5)];
const point = (n, h) => `<li><b class="num">${n}</b><div>${h}</div></li>`;
const pages = [
  page('couverture', `<div class="etiquette"><h1>Qui en veut ?</h1></div>
    <p class="sous">Le jeu où l'on chine, marchande et revend.</p><p class="infos">3 à 10 joueurs — dès 8 ans — 15 à 20 minutes</p><p class="mention">Kit à imprimer</p>`),
  page('texte-page regles', `<h1>Les règles</h1>${regles.intro}${avantOr.map(section).join('')}`),
  page('texte-page regles', apresOr.map(section).join('')),
  page('texte-page guide', `<h1>Guide de l’hôte</h1>${guide.intro}
    <ol class="points">${guide.sections.slice(0, 4).map((s, i) => point(i + 1, `<h2>${s.titre}</h2>${s.corps}`)).join('')}</ol>
    <h2 class="titre-or">${guide.sections[4].titre}</h2><ol class="points or">${reglesDor.map((r, i) => point(i + 5, `<p>${r}</p>`)).join('')}</ol>`),
  ...paquets(objets, 6).map(planche('objet', 'OBJET')),
  ...paquets(commandes, 6).map(planche('commande', 'COMMANDE')),
  page('score', `<h1>Feuille de score</h1><table><colgroup><col class="c0">${'<col>'.repeat(10)}</colgroup>
    <thead><tr><th>Joueurs</th>${'<th></th>'.repeat(10)}</tr></thead>
    <tbody>${Array.from({ length: 10 }, (_, i) => `<tr><th>Commande ${i + 1}</th>${'<td></td>'.repeat(10)}</tr>`).join('')}</tbody>
    <tfoot><tr><th>Total</th>${'<td></td>'.repeat(10)}</tr></tfoot></table>`),
  page('memo-page', `<div class="memo"><div class="entete">MÉMO</div><ol class="points">${[
    'L’hôte lit la commande.', 'On marchande : un objet contre un objet.', 'Tu reçois le bon objet dans un échange ? Crie « Vendu ! »', 'Vente valide = 2 points, tu pioches.', 'L’hôte tranche les doutes.'
  ].map((t, i) => point(i + 1, `<p>${t}</p>`)).join('')}</ol><p class="rappel">Une vente sans échange ne compte pas</p></div>`)
];
if (pages.length !== 20) throw new Error(`${pages.length} pages au lieu de 20.`);

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Qui en veut ? Kit à imprimer</title><style>
@font-face { font-family: Bricolage; src: url(data:font/woff2;base64,${police}) format('woff2'); font-weight: 200 800; }
${fs.readFileSync(path.join(ICI, 'style.css'), 'utf8')}</style></head><body>${pages.join('\n')}</body></html>`;

const nav = await chromium.launch();
try {
  const p = await nav.newPage(); await p.emulateMedia({ media: 'print' }); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  // Une même taille pour toutes les cartes d'une sorte : la plus grande qui laisse chaque mot entier et chaque texte dans sa carte.
  const tailles = await p.evaluate(() => Object.fromEntries(['objet', 'commande'].map((sorte) => {
    const textes = [...document.querySelectorAll(`.${sorte} .texte`)]; let pt = 60;
    const tient = () => textes.every((t) => { const s = t.firstElementChild; return s.offsetWidth <= t.clientWidth && s.scrollWidth <= s.offsetWidth && s.offsetHeight <= t.clientHeight; });
    const regler = () => document.documentElement.style.setProperty(`--${sorte}`, `${pt}pt`);
    for (regler(); !tient(); regler()) { pt -= 0.5; if (pt < 24) throw new Error(`Texte trop long : ${sorte}`); }
    return [sorte, pt];
  })));
  const debords = await p.evaluate(() => [...document.querySelectorAll('.page')].flatMap((g, i) => {
    const r = g.getBoundingClientRect(); const mm = r.width / 210;
    return [...g.querySelectorAll('*')].some((e) => { const x = e.getBoundingClientRect(); return x.width && (x.left < r.left + 9.99 * mm || x.right > r.right - 9.99 * mm || x.top < r.top + 9.99 * mm || x.bottom > r.bottom - 9.99 * mm); }) ? [i + 1] : [];
  }));
  if (debords.length) throw new Error(`Marge de 1 cm non respectée, pages ${debords.join(', ')}.`);
  await p.pdf({ path: PDF, preferCSSPageSize: true, printBackground: true });
  console.log(`${path.basename(PDF)} : ${(fs.statSync(PDF).size / 1024).toFixed(0)} Ko. Objets en ${tailles.objet} pt, commandes en ${tailles.commande} pt.`);
} finally { await nav.close(); }

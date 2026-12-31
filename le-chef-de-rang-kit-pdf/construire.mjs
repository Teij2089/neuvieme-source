// Fabrique « Le-Chef-de-Rang-kit-a-imprimer.pdf » : 21 pages A4.   node construire.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { ICI, PDF, FAMILLES, NIVEAUX, MANCHES, ingredients, menus, regles, exemple, guide, memo } from './textes.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const police = fs.readFileSync(path.join(ICI, '../qui-en-veut/site/bricolage.woff2')).toString('base64');

// Apostrophes courbes, et espaces insécables devant la ponctuation double et entre un nombre et son mot.
const typo = (h) => h.replace(/'/g, '’').replace(/ ([!?:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(^|[\s(+>])(\d+) (?=\p{L})/gu, '$1$2\u00a0');
const page = (classe, html) => `<div class="page ${classe}">${html.replace(/>[^<]+</g, typo)}</div>`;
const paquets = (l, n) => Array.from({ length: Math.ceil(l.length / n) }, (_, i) => l.slice(i * n, (i + 1) * n));

// Un dessin par famille, dans la couleur de la famille.
const DESSINS = {
  F: '<path class="c" d="M32 20c-5-5-22-5-22 13 0 14 9 25 16 25 3 0 4-1 6-1s3 1 6 1c7 0 16-11 16-25 0-18-17-18-22-13z"/><path class="t" d="M32 20c0-6 1-10 4-14"/><path class="c" d="M36 14c3-7 10-9 16-8-1 6-8 10-16 8z"/>',
  L: '<path class="c p" d="M25 36c1 8 0 14-3 22h20c-3-8-4-14-3-22z"/><path class="c" d="M16 42a10 10 0 0 1-3-19 11 11 0 0 1 14-13 12 12 0 0 1 19 4 10 10 0 0 1 6 11 9 9 0 0 1-5 17c-4 0-6-2-7-4-2 3-5 4-8 4s-6-1-8-4c-2 3-5 4-8 4z"/><path class="t" d="M23 24c2-2 5-2 7 0M36 20c2-2 5-2 7 0M34 32c2-2 4-2 6 0"/>',
  P: '<path class="c p" d="M6 32 42 10c9 3 15 11 16 22z"/><path class="c" d="M6 32h52v20H6z"/><circle class="b" cx="19" cy="43" r="4.5"/><circle class="b" cx="37" cy="40" r="3.5"/><circle class="b" cx="48" cy="45" r="3"/>',
  S: '<path class="c p" d="M19 32 5 20c-1 8-1 16 0 24zM45 32l14-12c1 8 1 16 0 24z"/><circle class="c" cx="32" cy="32" r="15"/><path class="t" d="M26 19c6 7 6 19 0 26M37 18c7 8 7 20 0 28"/>',
  B: '<path class="t" d="M34 24 40 5h9"/><path class="c p" d="M14 16h36l-5 42H19z"/><path class="c" d="M15.5 28h33l-3.5 30H19z"/><path class="t" d="M26 37v12"/>'
};
const dessin = (f) => `<svg class="dessin ${f}" viewBox="0 0 64 64">${DESSINS[f]}</svg>`;
const pastille = (f) => `<i class="pastille ${f}">${f}</i>`;
// Dans cette police, « I » ressemble à « 1 » : le I des numéros I01 à I80 prend des empattements.
const numeroI = (t) => t.replace(/I(?=\d\d)/g, '<u>I</u>');
const terme = (t) => `<span class="terme">${t}</span>`;

const carteIngredient = (c) => `<div class="carte ingredient ${c.famille}"><div class="bande"><i>${c.famille}</i><b>${FAMILLES[c.famille].un}</b><em>${numeroI(c.numero)}</em></div><div class="nom"><span>${c.nom}</span></div>${dessin(c.famille)}</div>`;
const carteMenu = (m) => `<div class="carte menu ${m.niveau.cle}"><div class="bande"><b>${m.niveau.nom}</b><em>${m.numero}</em></div><div class="nom"><span>${m.nom}</span></div>
  <div class="pastilles">${m.familles.map(pastille).join('')}</div><p class="formule">${m.formule.split(' + ').map((t, i) => terme((i ? '+ ' : '') + t)).join(' ')}</p><p class="points"><b>${m.niveau.points}</b> points</p></div>`;
const planches = (cartes, rendu) => paquets(cartes, 9).map((l) => page('planche', `<div class="grille">${l.map(rendu).join('')}</div>`));

const puces = (l) => `<ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const phase = ({ titre, corps }, n) => `<section class="phase"><b class="num">${n}</b><div><h3>${titre}</h3><p>${corps}</p></div></section>`;
const section = ({ titre, corps }) => `<section><h2>${titre}</h2><p>${corps}</p></section>`;

// Dans l'exemple, la lettre de famille entre parenthèses devient une pastille de couleur.
const lettres = (t) => numeroI(t.replace(/(\S+) \(([FLPSB])\)([.,]?)/g, (_, mot, f, fin) => `<span class="terme">${mot}\u00a0${pastille(f)}${fin}</span>`).replace(/(I\d\d) /g, '$1\u00a0').replace(/(Scores [^.]+\.)/, '<b>$1</b>'));
const manche = (t) => {
  const [, titre, ordre, marche, suite] = t.match(/^(Manche \d+, chef .+?), (ordre .+?)\. (Marché : .+?\.) (.+)$/);
  return `<section class="manche"><h3>${titre}, <span>${ordre}.</span></h3><p class="marche">${lettres(marche)}</p><p>${lettres(suite)}</p></section>`;
};
const COUPURE = 7;

const etapes = (l, debut) => `<ol class="etapes">${l.map(([t, c], i) => `<li><b class="num">${i + debut}</b><p><b>${t}.</b> ${c}</p></li>`).join('')}</ol>`;
const colonnes = 10;
const pages = [
  page('couverture', `<div class="cloche"><div class="bouton"></div><div class="dome"><h1><span>Le Chef</span> <span>de Rang</span></h1></div><div class="plateau"></div></div>
    <p class="sous"><span>À chacun son menu.</span> <span>On se sert dans l'ordre… ou presque.</span></p><div class="frise">${Object.keys(FAMILLES).map(dessin).join('')}</div>
    <p class="infos">3 à 10 joueurs — dès 8 ans — 20 à 40 minutes</p><p class="mention">Kit à imprimer</p>`),
  page('texte-page regles', `<h1>Les règles</h1><p class="chapeau">${regles.pitch}</p><section><h2>Matériel</h2>${numeroI(puces(regles.materiel))}</section>
    <section><h2>Mise en place</h2>${puces(regles.miseEnPlace)}</section><h2>Déroulement d'une manche (4 phases)</h2>${regles.phases.slice(0, 3).map((p, i) => phase(p, i + 1)).join('')}`),
  page('texte-page regles', `${regles.phases.slice(3).map((p) => phase(p, 4)).join('')}${regles.suite.map(section).join('')}`),
  page('texte-page guide', `<h1>Guide de l'hôte</h1><p class="chapeau">${guide.intro}</p>
    <div class="deux"><section><h2>Avant la partie</h2>${etapes(guide.avant, 1)}</section><section><h2>Pendant la partie</h2>${etapes(guide.pendant, 5)}</section></div>
    <div class="memo"><div class="titre-memo">Mémo</div><div class="tables">
      <div><h3>Les 5 familles</h3>${Object.entries(FAMILLES).map(([f, n]) => `<p class="ligne">${dessin(f)}${pastille(f)}<span>${n.des}</span></p>`).join('')}</div>
      <div><h3>Les 3 niveaux de menus</h3>${NIVEAUX.map((n) => `<p class="ligne niveau ${n.cle}"><b>${n.nom}</b><span>${n.cartes} cartes</span><strong>${n.points} points</strong></p>`).join('')}
      <p class="pourboire">Pourboire du chef de rang : 1 point par menu servi par un autre joueur.</p></div></div>
      <h3>Une manche en 4 phases</h3><ol class="phases">${memo.map(([t, c], i) => `<li><b class="num">${i + 1}</b><p><b>${t}</b><br>${c}</p></li>`).join('')}</ol></div>`),
  page('texte-page exemple', `<h1>Exemple de partie</h1><div class="intro">${exemple.intro.map((t) => `<p>${t}</p>`).join('')}</div><div class="colonnes">${exemple.manches.slice(0, COUPURE).map(manche).join('')}</div>`),
  page('texte-page exemple', `<div class="colonnes">${exemple.manches.slice(COUPURE).map(manche).join('')}</div><section class="fin"><p>${exemple.fin}</p></section>`),
  page('score', `<h1>Feuille de score</h1><p class="aide">À photocopier. Une colonne par joueur. « Total » : tous les points gagnés depuis le début de la partie. Plus de ${MANCHES} manches ? Continuez sur une deuxième feuille.</p>
    <table><colgroup><col class="c0"><col class="c1">${'<col>'.repeat(colonnes)}</colgroup><thead><tr><th colspan="2">Joueurs</th>${'<th></th>'.repeat(colonnes)}</tr></thead>
    ${Array.from({ length: MANCHES }, (_, i) => `<tbody>${['Points de menu', 'Pourboires', 'Total'].map((l, j) => `<tr>${j ? '' : `<th rowspan="3" class="n"><small>Manche</small>${i + 1}</th>`}<th>${l}</th>${'<td></td>'.repeat(colonnes)}</tr>`).join('')}</tbody>`).join('')}
    <tfoot><tr><th colspan="2">Total final</th>${'<td></td>'.repeat(colonnes)}</tr></tfoot></table>`),
  ...planches(ingredients, carteIngredient),
  ...planches(menus, carteMenu)
];
if (pages.length !== 21) throw new Error(`${pages.length} pages au lieu de 21.`);

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Le Chef de Rang : kit à imprimer</title><style>
@font-face { font-family: Bricolage; src: url(data:font/woff2;base64,${police}) format('woff2'); font-weight: 200 800; }
${fs.readFileSync(path.join(ICI, 'style.css'), 'utf8')}</style></head><body>${pages.join('\n')}</body></html>`;

const nav = await chromium.launch();
try {
  const p = await nav.newPage(); await p.emulateMedia({ media: 'print' }); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  // Une même taille de nom pour toutes les cartes d'une sorte : la plus grande où chaque nom tient en deux lignes, sans mot coupé.
  const tailles = await p.evaluate(() => Object.fromEntries([['ingredient', 26], ['menu', 20]].map(([sorte, depart]) => {
    const noms = [...document.querySelectorAll(`.${sorte} .nom`)]; let pt = depart;
    const tient = () => noms.every((n) => { const s = n.firstElementChild; return s.scrollWidth <= n.clientWidth && s.offsetHeight <= n.clientHeight; });
    const regler = () => document.documentElement.style.setProperty(`--${sorte}`, `${pt}pt`);
    for (regler(); !tient(); regler()) { pt -= 0.25; if (pt < 13) throw new Error(`Nom trop long : ${sorte}`); }
    return [sorte, pt];
  })));
  // Rien ne sort des marges, rien ne déborde de sa carte, et toutes les cartes ont la même taille.
  const soucis = await p.evaluate(() => {
    const dehors = (e, r, m) => { const x = e.getBoundingClientRect(); return x.width && (x.left < r.left + m || x.right > r.right - m || x.top < r.top + m || x.bottom > r.bottom - m); };
    const l = [];
    document.querySelectorAll('.page').forEach((g, i) => { const r = g.getBoundingClientRect(); const e = [...g.querySelectorAll('*')].find((x) => dehors(x, r, 9.9 * r.width / 210)); if (e) l.push(`page ${i + 1} : marge de 1 cm (${e.className || e.tagName})`); });
    const cartes = [...document.querySelectorAll('.carte')];
    cartes.forEach((c) => { if ([...c.querySelectorAll('*')].some((x) => dehors(x, c.getBoundingClientRect(), -0.5))) l.push(`carte : ${c.textContent.trim()}`); });
    if (new Set(cartes.map((c) => { const r = c.getBoundingClientRect(); return `${r.width.toFixed(1)}x${r.height.toFixed(1)}`; })).size !== 1) l.push('cartes de tailles différentes');
    return l;
  });
  if (soucis.length) throw new Error(soucis.join('\n'));
  await p.pdf({ path: PDF, preferCSSPageSize: true, printBackground: true });
  console.log(`${path.basename(PDF)} : ${(fs.statSync(PDF).size / 1024).toFixed(0)} Ko. Ingrédients en ${tailles.ingredient} pt, menus en ${tailles.menu} pt.`);
} finally { await nav.close(); }

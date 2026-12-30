// Fabrique le kit à imprimer (24 pages A4) avec Chromium (Playwright).
//   npm run kit      les règles viennent de src/regles.jsx, les cartes de cartes.json
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const la = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), '..', ...p); const lire = (f) => fs.readFileSync(la(f), 'utf8');
const { chromium } = createRequire(import.meta.url)('playwright');
const SORTIE = la('kit/Cest-pour-ca_Kit-imprimable_A4.pdf'); const TOTAL = 24; const PAR_PAGE = 6;
const polices = [600, 700, 800, 900].map((g) => `@font-face{font-family:Overpass;font-weight:${g};src:url(data:font/woff2;base64,${fs.readFileSync(la(`node_modules/@fontsource/overpass/files/overpass-latin-${g}-normal.woff2`)).toString('base64')})}`).join('');
const trace = lire('src/elements.jsx').match(/TRACE = '([^']+)'/)[1]; const { situations, detours } = JSON.parse(lire('cartes.json'));
const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Les règles et la carte Mémo sont celles du jeu : on lit les composants de src/regles.jsx, sans recopier leur texte.
const { outputFiles } = await esbuild.build({ entryPoints: [la('src/regles.jsx')], bundle: true, write: false, format: 'esm', jsx: 'automatic', jsxImportSource: 'preact' });
const { Regles, Memo } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
function rendre(n) {
  if (n == null || typeof n === 'boolean') return ''; if (Array.isArray(n)) return n.map(rendre).join(''); if (typeof n !== 'object') return html(String(n));
  const { children, class: classe } = n.props; if (typeof n.type !== 'function') return `<${n.type}${classe ? ` class="${classe}"` : ''}>${rendre(children)}</${n.type}>`;
  if (n.props.onClick) return ''; // le bouton « Compris ! » n'a pas de sens sur papier
  return n.props.titre ? `<h1>${n.props.titre}</h1>${rendre(children)}` : rendre(n.type(n.props));
}
const regles = rendre(Regles({ fermer() {} })); const memo = rendre(Memo({ fermer() {} })); const coupure = regles.indexOf('<section><h3>Un exemple');
if (coupure < 0) throw new Error('Les règles ont changé : revoir la coupure entre les deux pages.');

// Le jeu n'a pas de guide du chef de table : celui-ci ne fait que citer ses phrases sur ce rôle. Une citation qui n'est plus dans la source arrête tout.
const nu = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
const citer = (source, phrase) => { const texte = source === 'regles' ? nu(regles) : lire(source); if (!texte.includes(nu(phrase))) throw new Error(`Citation absente de ${source} : ${phrase}`); return phrase; };
const or = regles.match(/<section class="or">.*?<\/section>/s)[0];
const guide = `<h1>Guide du chef de table</h1><section><h3>${citer('src/elements.jsx', 'Chef de table')}</h3><p>${citer('README.md', "Le chef de table de la première manche est le premier de la liste ; ensuite le rôle suit l'ordre des prénoms.")}</p></section>
<section><h3>${citer('regles', 'Une manche')}</h3><ul><li>${citer('regles', '<b>La situation.</b> Le chef de table lit la carte à voix haute. Elle est la même pour tous.')}</li><li>${citer('regles', '<b>La lecture.</b> Chacun dit sa phrase à voix haute, dans l’ordre affiché. Le chef de table parle en premier.')} ${citer('src/partie.jsx', 'On écoute, on rit, mais on ne commente pas avant le vote.')}</li><li>${citer('regles', '<b>Les points.</b> 1 jeton reçu = 1 point. Le rôle de chef passe au joueur suivant.')}</li></ul></section>
<section><h3>${citer('README.md', 'Égalité en tête après 5 manches')}</h3><p>${citer('README.md', 'Au choix : manche de départage, ou victoire partagée')}. ${citer('README.md', 'Seuls les ex-æquo inventent et reçoivent des points ; toute la table vote. Le chef est pris parmi eux.')}</p></section>${or}`;

const planches = (cartes, classe, nom) => {
  const n = Math.ceil(cartes.length / PAR_PAGE);
  return Array.from({ length: n }, (_, p) => ({ pied: `Cartes ${nom}, planche ${p + 1} sur ${n}`, corps: `<div class="planche">${cartes.slice(p * PAR_PAGE, (p + 1) * PAR_PAGE).map((c, i) => `<div class="carte ${classe}"><header><span>${nom}</span><small>${p * PAR_PAGE + i + 1}</small></header><p>${html(c)}</p></div>`).join('')}</div>` }));
};

const pages = [
  { classe: 'couverture', corps: `<h1>C’est<br>pour ça !</h1><svg viewBox="0 0 320 84"><path d="${trace}"/><path d="M282 31l14 9.500-9 14"/></svg><p class="sous">Le jeu des explications<br>les plus tordues</p>
<div class="panneau s"><small>Situation</small>${situations[3]}</div><div class="panneau d"><small>Détour</small>${detours[2]}</div><div class="infos"><span>3 à 10 joueurs</span><span>Dès 8 ans</span><span>15 à 30 minutes</span></div>` },
  { classe: 'texte', corps: regles.slice(0, coupure), pied: 'Règles, page 1 sur 2' }, { classe: 'texte', corps: regles.slice(coupure), pied: 'Règles, page 2 sur 2' }, { classe: 'texte guide', corps: guide, pied: 'Guide du chef de table' },
  ...planches(situations, 'situation', 'Situation'), ...planches(detours, 'detour', 'Détour'),
  { pied: 'Jetons de vote', corps: `<p class="titre">Jetons de vote</p><p class="note">Une ligne par joueur : 10 jetons, soit 2 par manche.</p><div class="jetons">${Array.from({ length: 100 }, (_, i) => `<div><i><small>joueur</small>${Math.floor(i / 10) + 1}</i></div>`).join('')}</div>` },
  { pied: 'Feuille de score', corps: `<p class="titre">Feuille de score</p><table><colgroup><col style="width:55mm"><col span="5" style="width:16.5mm"><col style="width:24mm"><col></colgroup><tr><th>Joueur</th>${[1, 2, 3, 4, 5].map((n) => `<th>Manche<br>${n}</th>`).join('')}<th>Départage</th><th>Total</th></tr>${Array.from({ length: 10 }, (_, i) => `<tr><td>${i + 1}</td>${'<td></td>'.repeat(7)}</tr>`).join('')}</table>` },
  { classe: 'pagememo', pied: 'Carte Mémo', corps: `<div class="memo">${memo}</div>` }
];
if (pages.length !== TOTAL) throw new Error(`${pages.length} pages au lieu de ${TOTAL}`);

const navigateur = await chromium.launch(); const page = await navigateur.newPage();
await page.setContent(`<!doctype html><html lang="fr"><title>C’est pour ça ! Kit à imprimer, A4</title><style>${polices}${lire('kit/kit.css')}</style>
${pages.map((p, i) => `<section class="page ${p.classe || ''}">${p.corps.replace(/ex-æquo/g, '<span class="uni">$&</span>')}${p.pied ? `<div class="pied"><span>C’est pour ça ! ${p.pied}</span><span>${i + 1}</span></div>` : ''}</section>`).join('')}</html>`);
await page.evaluate(() => document.fonts.ready); await page.emulateMedia({ media: 'print' });
// Rien ne doit dépasser : ni un mot d'une carte, ni un texte sur le pied de page, ni quoi que ce soit dans la marge de 1 cm.
const soucis = await page.evaluate(() => {
  const mm = 96 / 25.4; const l = []; const boite = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
  const depasse = (p) => { const t = boite(p); const c = p.parentElement.getBoundingClientRect(); const h = p.previousElementSibling.getBoundingClientRect(); return t.left < c.left + 5 * mm || t.right > c.right - 5 * mm || t.top < h.bottom + 2 * mm || t.bottom > c.bottom - 4 * mm; };
  for (const p of document.querySelectorAll('.carte p')) { if (depasse(p)) p.classList.add('long'); if (depasse(p)) l.push('carte : ' + p.textContent); } // les plus longues passent en plus petit
  document.querySelectorAll('.page').forEach((s, i) => {
    const c = s.getBoundingClientRect(); const pied = s.querySelector('.pied'); const bas = pied ? pied.getBoundingClientRect().top : c.bottom - 10 * mm;
    for (const e of s.querySelectorAll('*')) { const r = e.getBoundingClientRect(); const dansPied = e.closest('.pied'); if (r.left < c.left + 10 * mm - 1 || r.right > c.right - 10 * mm + 1 || r.top < c.top + 10 * mm - 1 || r.bottom > (dansPied ? c.bottom - 10 * mm : bas) + 1) l.push(`page ${i + 1} : ${e.tagName} ${e.textContent.slice(0, 40)}`); }
  });
  return l;
});
if (soucis.length) { await navigateur.close(); throw new Error('Ça dépasse :\n' + soucis.join('\n')); }
await page.pdf({ path: SORTIE, preferCSSPageSize: true, printBackground: true }); await navigateur.close();
console.log(`${path.relative(process.cwd(), SORTIE)} : ${pages.length} pages, ${Math.round(fs.statSync(SORTIE).size / 1024)} Ko`);

// Fabrique l'icône du jeu et l'image de partage à partir du logo (src/logo.js), avec Chromium (Playwright).
//   node outils/icones.mjs      à relancer seulement si le logo ou une voiture de l'image changent ; les images sont rangées dans public/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { COULEURS_JOUEURS } from '../src/couleurs.js';
import { ENCRE, logoSVG } from '../src/logo.js';
import { COULEURS, dessin } from '../src/voiture.js';

const la = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), '..', ...p); const { chromium } = createRequire(import.meta.url)('playwright');
const police = (nom, poids, f) => `@font-face{font-family:'${nom}';src:url(data:font/woff2;base64,${fs.readFileSync(la('node_modules', f)).toString('base64')});font-weight:${poids}}`;
fs.mkdirSync(la('public'), { recursive: true }); fs.writeFileSync(la('public/icone.svg'), logoSVG({ fond: ENCRE, rayon: 22.6, echelle: 0.84 }) + '\n');

const navigateur = await chromium.launch(); const page = await navigateur.newPage();
const photo = async (nom, w, h, corps, style = '') => {
  await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden}svg{display:block}${style}</style>${corps}`); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: la('public', nom), omitBackground: true });
};
for (const n of [192, 512]) await photo(`icone-${n}.png`, n, n, logoSVG({ fond: ENCRE, rayon: 22.6, echelle: 0.84, taille: n }));
// Sans coins ronds : iOS et Android découpent eux-mêmes. Android peut ne garder qu'un rond : le dessin s'y tient au large.
await photo('icone-180.png', 180, 180, logoSVG({ fond: ENCRE, echelle: 0.82, taille: 180 })); await photo('icone-pleine-512.png', 512, 512, logoSVG({ fond: ENCRE, echelle: 0.68, taille: 512 }));

// L'image qui s'affiche quand on envoie le lien du jeu dans une conversation : trois voitures dans les lacets.
const auto = (id, couleur, x, y, metre, sens = 1) => { const { boite: b, contour, pieces } = dessin(id); const k = metre / 100; return `<g transform="translate(${x} ${y}) scale(${sens * k} ${k}) translate(${-(b.x + b.l / 2)} 0)"><path d="${contour}" fill="#fff" stroke="#fff" stroke-width="${600 / metre}" stroke-linejoin="round"/>${pieces.map((p) => (p.genre === 'trait' || p.genre === 'bord' ? `<path d="${p.d}" fill="none" stroke="${COULEURS[p.genre]}" stroke-width="2.4"/>` : `<path d="${p.d}" fill="${p.genre === 'caisse' ? COULEURS_JOUEURS[couleur].fond : COULEURS[p.genre]}"/>`)).join('')}</g>`; };
const route = 'M560 548H1120a74 74 0 0 0 0-148H700a74 74 0 0 1 0-148H1120a74 74 0 0 0 0-148H640';
await photo('partage.png', 1200, 630, `<svg width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#dfe6d6"/><path d="${route}" fill="none" stroke="#fff" stroke-width="98" stroke-linecap="round"/><path d="${route}" fill="none" stroke="#474c54" stroke-width="86" stroke-linecap="round"/><path d="${route}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="22 26" opacity=".5"/>
${auto('kaiju', 0, 820, 572, 46)}${auto('poneys', 2, 940, 424, 46, -1)}${auto('soprano', 1, 860, 276, 46)}<rect width="560" height="630" fill="#f6f6f3"/><path d="M560 0v630" stroke="${ENCRE}" stroke-width="6"/></svg>
<div class="logo">${logoSVG({ taille: 250, bord: 4 })}</div><h1>Touge</h1><p>La course de col au tour par tour, chacun sur son téléphone.</p>`,
`${police('Barlow Condensed', 700, '@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2')}${police('Barlow', 500, '@fontsource/barlow/files/barlow-latin-500-normal.woff2')}
body{position:relative;color:${ENCRE}}.logo{position:absolute;left:22px;top:44px}h1{position:absolute;left:58px;top:290px;font:700 170px/1 'Barlow Condensed'}p{position:absolute;left:62px;top:490px;width:470px;font:500 34px/1.25 Barlow;text-wrap:balance}`);
await navigateur.close(); console.log('Icônes et image de partage rangées dans public/');

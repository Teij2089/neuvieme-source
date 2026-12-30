// Fabrique les icônes PNG et l'image de partage, avec Chromium (Playwright).
//   node outils/icones.mjs      à relancer seulement si le dessin change ; les images sont rangées dans public/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const la = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), '..', ...p);
const { chromium } = createRequire(import.meta.url)('playwright');
const svg = fs.readFileSync(la('public/icone.svg'), 'utf8'); const police = fs.readFileSync(la('node_modules/@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2')).toString('base64');
const trace = fs.readFileSync(la('src/elements.jsx'), 'utf8').match(/TRACE = '([^']+)'/)[1]; const { situations, detours } = JSON.parse(fs.readFileSync(la('cartes.json'), 'utf8'));

const navigateur = await chromium.launch(); const page = await navigateur.newPage();
const photo = async (nom, w, h, corps, style = '') => {
  await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden}svg{display:block}${style}</style>${corps}`); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: la('public', nom), omitBackground: true });
};
const taille = (s, n) => s.replace('<svg ', `<svg width="${n}" height="${n}" `); const pleine = svg.replace(' rx="116"', ''); // iOS et Android découpent eux-mêmes les coins
await photo('icone-192.png', 192, 192, taille(svg, 192)); await photo('icone-512.png', 512, 512, taille(svg, 512)); await photo('icone-180.png', 180, 180, taille(pleine, 180));
await photo('icone-pleine-512.png', 512, 512, taille(pleine, 512).replace('<g ', '<g transform="translate(51 51) scale(.8)" '));
await photo('partage.png', 1200, 630, `<h1>C’est<br>pour ça !</h1><svg width="470" viewBox="0 0 320 84" fill="none" stroke="#ffd21a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"><path d="${trace}"/><path d="M282 31l14 9.500-9 14"/></svg><p>Le jeu des explications<br>les plus tordues</p>
<div class="s"><small>Situation</small>${situations[3]}</div><div class="d"><small>Ton détour</small>${detours[2]}</div>`,
`@font-face{font-family:Overpass;src:url(data:font/woff2;base64,${police});font-weight:100 900}body{background:#fff;color:#15171c;font:900 60px/1.08 Overpass}
h1{position:absolute;left:64px;top:62px;font-size:138px;line-height:.86;letter-spacing:-.045em}svg{position:absolute;left:72px;top:330px}p{position:absolute;left:70px;top:486px;font:800 38px/1.2 Overpass}
div{position:absolute;left:706px;width:430px;padding:36px 38px 28px;border-radius:32px}div::before{content:'';position:absolute;inset:10px;border:4px solid;border-radius:24px}small{display:block;font:800 25px/1.4 Overpass}.s{top:58px;background:#1646c9;color:#fff}.d{top:350px;font-size:92px;background:#ffd21a;transform:rotate(-3deg)}`);
await navigateur.close(); console.log('Icônes et image de partage rangées dans public/');

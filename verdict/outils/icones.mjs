// Fabrique les icônes PNG et l'image de partage à partir de public/icone.svg, avec Chromium (Playwright).
//   node outils/icones.mjs      à relancer seulement si le dessin change ; les images sont rangées dans public/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const la = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), '..', ...p);
const { chromium } = createRequire(import.meta.url)('playwright');
const svg = fs.readFileSync(la('public/icone.svg'), 'utf8'); const b64 = (f) => fs.readFileSync(la(f)).toString('base64');
const police = (nom, f) => `@font-face{font-family:'${nom}';src:url(data:font/woff2;base64,${b64('node_modules/' + f)});font-weight:200 1000}`;

const navigateur = await chromium.launch(); const page = await navigateur.newPage();
const photo = async (nom, w, h, corps, style = '') => {
  await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden}svg{display:block}${style}</style>${corps}`); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: la('public', nom), omitBackground: true });
};
const taille = (n) => svg.replace('<svg ', `<svg width="${n}" height="${n}" `);
await photo('icone-192.png', 192, 192, taille(192)); await photo('icone-512.png', 512, 512, taille(512));
// Sans coins ronds : iOS et Android découpent eux-mêmes.
const pleine = (n) => svg.replace(' rx="116"', '').replace('<svg ', `<svg width="${n}" height="${n}" `);
await photo('icone-180.png', 180, 180, pleine(180));
await photo('icone-pleine-512.png', 512, 512, pleine(512).replace('<g stroke=', '<g transform="translate(46 46) scale(.82)" stroke='));

await photo('partage.png', 1200, 630, `<div class="fond"><div class="balance">${svg.replace('<svg ', '<svg width="330" height="330" ')}</div><h1><small>Le</small>Verdict</h1><p>Accusez n’importe quoi.<br>Plaidez n’importe comment.</p><small class="bas">De 4 à 10 joueurs, chacun sur son téléphone</small><b class="tampon">Coupable</b></div>`,
`${police('Abril Fatface', '@fontsource/abril-fatface/files/abril-fatface-latin-400-normal.woff2').replace('200 1000', '400')}${police('Nunito', '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2')}
.fond{position:relative;width:1200px;height:630px;background:radial-gradient(900px 600px at 78% 20%,#3b2d66,transparent),#1b1530;border:14px solid #e8b64a;color:#fbf1da;font:700 38px Nunito}
.balance{position:absolute;right:70px;top:60px}h1{position:absolute;left:66px;top:62px;font:400 158px/.95 'Abril Fatface'}h1 small{display:block;font-size:70px;color:#e8b64a}
p{position:absolute;left:72px;top:322px;line-height:1.35}.bas{position:absolute;left:72px;top:490px;font-size:28px;color:#c9bfe0}
.tampon{position:absolute;right:62px;top:432px;padding:8px 30px 16px;border:10px double #ff6a5e;border-radius:16px;color:#ff6a5e;font:400 78px/1 'Abril Fatface';transform:rotate(-7deg)}`);
await navigateur.close(); console.log('Icônes et image de partage rangées dans public/');

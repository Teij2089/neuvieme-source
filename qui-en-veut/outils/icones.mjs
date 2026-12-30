// Fabrique les icônes PNG et l'image de partage, avec Chromium (Playwright).
//   node outils/icones.mjs      à relancer seulement si le dessin change ; les images sont rangées dans public/
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const la = (...p) => path.join(path.dirname(fileURLToPath(import.meta.url)), '..', ...p);
const { chromium } = createRequire(import.meta.url)('playwright');
const svg = fs.readFileSync(la('public/icone.svg'), 'utf8'); const police = fs.readFileSync(la('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2')).toString('base64');
const { objets, commandes } = JSON.parse(fs.readFileSync(la('cartes.json'), 'utf8')); const css = fs.readFileSync(la('src/style.css'), 'utf8').replace(/@font-face[^}]+}/, '');

const navigateur = await chromium.launch(); const page = await navigateur.newPage();
const photo = async (nom, w, h, corps, style = '') => {
  await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>*{margin:0;box-sizing:border-box}svg{display:block}${style}body{width:${w}px;height:${h}px;min-height:0;overflow:hidden}</style>${corps}`); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: la('public', nom), omitBackground: true });
};
const taille = (s, n) => s.replace('<svg ', `<svg width="${n}" height="${n}" `); const pleine = svg.replace(' rx="116"', ''); // iOS et Android découpent eux-mêmes les coins
await photo('icone-192.png', 192, 192, taille(svg, 192)); await photo('icone-512.png', 512, 512, taille(svg, 512)); await photo('icone-180.png', 180, 180, taille(pleine, 180));
await photo('icone-pleine-512.png', 512, 512, taille(pleine, 512).replace(/(<path d="M200[^]*)<\/svg>/, '<g transform="translate(51 51) scale(.8)">$1</g></svg>'));
await photo('partage.png', 1200, 630, `<h1>Qui en<br>veut&nbsp;?</h1><p class="st">Le jeu où l'on chine,<br>marchande et revend.</p><div class="droite"><div class="commande"><p class="genre">Le client demande</p><p class="texte">${commandes[7]}</p></div><div class="objet grand">${objets[11]}</div></div>`,
`@font-face{font-family:Bricolage;src:url(data:font/woff2;base64,${police});font-weight:200 800}${css} h1{position:absolute;left:64px;top:74px;font-size:176px;line-height:.82;letter-spacing:-.06em}.st{position:absolute;left:72px;top:440px;font-size:42px;font-weight:700;line-height:1.15}.droite{position:absolute;left:660px;top:64px;width:480px}.commande{--dent:16px;padding:44px 30px 48px}.commande .genre{font-size:26px}.commande .texte{font-size:62px}.objet.grand{margin-top:-14px;height:150px;font-size:52px;transform:rotate(-4deg)}`);
await navigateur.close(); console.log('Icônes et image de partage rangées dans public/');

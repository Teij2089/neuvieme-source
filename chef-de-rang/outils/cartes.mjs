// Tire cartes.json de REGLES.md, le contenu validé : les textes ne sont jamais recopiés à la main.
//   npm run cartes      à relancer après une modification des listes de REGLES.md
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const la = (f) => new URL('../' + f, import.meta.url);
const LETTRE = { Fruit: 'F', Légume: 'L', Laitier: 'P', Sucrerie: 'S', Boisson: 'B' };

export function lireCartes(texte = fs.readFileSync(la('REGLES.md'), 'utf8')) {
  const ingredients = []; const menus = []; let niveau = null;
  for (const ligne of texte.split('\n')) {
    const famille = ligne.match(/^\p{L}+ \(([FLPSB])\) : (I\d\d .*)$/u);
    if (famille) for (const carte of famille[2].split(' · ')) ingredients.push({ id: carte.slice(0, 3), nom: carte.slice(4), famille: famille[1] });
    if (/^MENUS /.test(ligne)) niveau = /JOUR/.test(ligne) ? 'jour' : /GOURMANDS/.test(ligne) ? 'gourmand' : 'degustation';
    const menu = ligne.match(/^(M\d\d) (.+) : (.+)$/);
    if (menu) menus.push({ id: menu[1], nom: menu[2], niveau, familles: Object.fromEntries(menu[3].split(' + ').map((x) => { const [n, nom] = x.split(' '); return [LETTRE[nom.replace(/s$/, '')], Number(n)]; })) });
  }
  return { ingredients, menus };
}
export const ecrit = ({ ingredients, menus }) => `{\n  "ingredients": [\n${ingredients.map((c) => '    ' + JSON.stringify(c)).join(',\n')}\n  ],\n  "menus": [\n${menus.map((c) => '    ' + JSON.stringify(c)).join(',\n')}\n  ]\n}\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) { const c = lireCartes(); fs.writeFileSync(la('cartes.json'), ecrit(c)); console.log(`cartes.json : ${c.ingredients.length} ingrédients, ${c.menus.length} menus.`); }

// Les textes du kit, lus directement dans le jeu web (../qui-en-veut) : rien n'est recopié à la main.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ICI = path.dirname(fileURLToPath(import.meta.url));
export const JEU = path.join(ICI, '..', 'qui-en-veut');
const lire = (f) => fs.readFileSync(path.join(JEU, f), 'utf8');

export const { objets, commandes } = JSON.parse(lire('cartes.json'));
if (objets.length !== 60 || commandes.length !== 24) throw new Error(`Il faut 60 objets et 24 commandes, trouvé ${objets.length} et ${commandes.length}.`);

// Les seuls écarts avec le jeu web : les passages qui parlent du téléphone, absents du jeu papier. [texte du jeu, texte du kit]
export const RETOUCHES = {
  Regles: [[' Un seul téléphone, qu’on se passe.', '']],
  Guide: [
    [' Quand le téléphone n’est à personne, pose-le au milieu de la table.', ''],
    [' Le téléphone montre l’objet posé à toute la table.', ''],
    [' Le téléphone ne propose que ceux-là et rappelle qui l’a donné.', ''],
    ['Touche « Personne ne peut vendre » : on passe', 'On passe']
  ]
};

const source = lire('src/regles.jsx');
// Les nombres (points, cartes en main…) viennent de jeu.js, comme dans le jeu.
const jeu = await import('data:text/javascript;base64,' + Buffer.from(lire('src/jeu.js').replace(/^import CARTES .*$/m, 'const CARTES = {};')).toString('base64'));
const valeurs = (t) => t.replace(/\{([A-Za-z_.]+)\}/g, (_, c) => { const v = c.split('.').reduce((o, k) => o?.[k], jeu); if (v === undefined) throw new Error(`Valeur inconnue : ${c}`); return v; });
const extraire = (re, quoi) => { const m = source.match(re); if (!m) throw new Error(`Introuvable dans regles.jsx : ${quoi}`); return m[1]; };

const or = extraire(/const ReglesDor = \(\) => \(\s*([\s\S]*?)\n\);/, 'les règles d’or');
export const reglesDor = [...or.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1]);
if (reglesDor.length !== 4) throw new Error('Il faut 4 règles d’or.');

// Renvoie l'introduction et les sections { titre, corps } d'une feuille du jeu.
function feuille(nom) {
  let t = valeurs(extraire(new RegExp(`export const ${nom} = [^\\n]*\\n\\s*<Feuille[^\\n]*\\n([\\s\\S]*?)<Bouton`), nom).replace('<ReglesDor />', or));
  for (const [avant, apres] of RETOUCHES[nom]) {
    if (t.split(avant).length !== 2) throw new Error(`Le texte du jeu a changé, retouche à revoir : « ${avant} »`);
    t = t.replace(avant, apres);
  }
  if (/téléphone|écran|touche /i.test(t)) throw new Error(`${nom} : il reste une allusion au téléphone.`);
  const sections = [...t.matchAll(/<section[^>]*><h3>(.*?)<\/h3>([\s\S]*?)<\/section>/g)].map(([, titre, corps]) => ({ titre, corps: corps.trim() }));
  const intro = t.slice(0, t.indexOf('<section')).trim();
  const reste = t.replace(/<section[\s\S]*?<\/section>/g, '').replace(intro, '').trim();
  if (reste || /[{}]/.test(t)) throw new Error(`${nom} : texte non repris (${reste || 'accolades'}).`);
  return { intro, sections };
}
export const regles = feuille('Regles');
export const guide = feuille('Guide');
if (regles.sections.length !== 10 || guide.sections.length !== 5) throw new Error('Le découpage des règles ou du guide a changé.');

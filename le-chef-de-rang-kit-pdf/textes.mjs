// Lit contenu.md (règles, listes et exemple, tels que validés) et prépare les textes du kit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ICI = path.dirname(fileURLToPath(import.meta.url));
export const PDF = path.join(ICI, 'Le-Chef-de-Rang-kit-a-imprimer.pdf');
const brut = fs.readFileSync(path.join(ICI, 'contenu.md'), 'utf8');

// Les seuls écarts avec contenu.md : l'adaptation au papier, et trois intitulés de travail.
export const RETOUCHES = [
  ['et les aligne au centre.', 'et les aligne au centre de la table.'],
  ['le regarde et le garde secret.', 'le regarde et le garde caché devant lui.'],
  ['On y note après chaque manche les points', 'On y note au crayon, après chaque manche, les points'],
  ['Pitch : chacun a', 'Chacun a'],
  ['Note de solidité : 10 menus', 'BON À SAVOIR : 10 menus'],
  ['STRATÉGIE ET DÉDUCTION (ce qui donne la profondeur) :', 'STRATÉGIE ET DÉDUCTION :']
];
const texte = RETOUCHES.reduce((t, [avant, apres]) => {
  if (t.split(avant).length !== 2) throw new Error(`Retouche à revoir : « ${avant} »`);
  return t.replace(avant, apres);
}, brut);

export const FAMILLES = {
  F: { un: 'Fruit', des: 'Fruits' }, L: { un: 'Légume', des: 'Légumes' }, P: { un: 'Laitier', des: 'Laitiers' },
  S: { un: 'Sucrerie', des: 'Sucreries' }, B: { un: 'Boisson', des: 'Boissons' }
};
export const NIVEAUX = [
  { cle: 'jour', nom: 'Menu du jour', points: 4, cartes: 3, de: 1, a: 10 },
  { cle: 'gourmand', nom: 'Menu gourmand', points: 6, cartes: 4, de: 11, a: 25 },
  { cle: 'degustation', nom: 'Menu de dégustation', points: 8, cartes: 5, de: 26, a: 40 }
];
const lettre = (mot) => Object.keys(FAMILLES).find((f) => Object.values(FAMILLES[f]).includes(mot));

export const ingredients = [...texte.matchAll(/^\S+ \(([FLPSB])\) : (I\d\d .+)$/gm)].flatMap(([, famille, liste]) =>
  liste.split(' · ').map((x) => ({ numero: x.slice(0, 3), nom: x.slice(4), famille })));
export const menus = [...texte.matchAll(/^(M\d\d) (.+) : (.+)$/gm)].map(([, numero, nom, formule]) => ({
  numero, nom, formule, niveau: NIVEAUX.find((n) => +numero.slice(1) >= n.de && +numero.slice(1) <= n.a),
  familles: formule.split(' + ').flatMap((x) => { const [q, mot] = x.split(' '); return Array(+q).fill(lettre(mot)); })
}));

// Règles : du pitch jusqu'aux listes de cartes.
const lignes = texte.slice(texte.indexOf('Chacun a un menu secret'), texte.indexOf('INGRÉDIENTS (80)')).split('\n').map((l) => l.trim()).filter(Boolean);
const bloc = (debut) => { const l = lignes.find((x) => x.startsWith(debut)); if (!l) throw new Error(`Règle introuvable : ${debut}`); return l; };
const liste = (titre) => { const i = lignes.indexOf(titre) + 1; let j = i; while (lignes[j].startsWith('- ')) j++; return lignes.slice(i, j).map((l) => l.slice(2)); };
const apres = (debut) => { const c = bloc(debut).slice(debut.length).trim(); return c[0].toUpperCase() + c.slice(1); };
export const regles = {
  pitch: lignes[0], materiel: liste('MATÉRIEL'), miseEnPlace: liste('MISE EN PLACE'),
  phases: ['Phase 1, le marché.', 'Phase 2, le sens du service.', 'Phase 3, le service.', 'Phase 4, les menus servis.'].map((d) => ({ titre: d.slice(0, -1), corps: apres(d) })),
  suite: [['Pourboire', 'Pourboire :'], ['Fin de la manche', 'Fin de la manche :'], ['Défausse des ingrédients', 'DÉFAUSSE DES INGRÉDIENTS :'],
    ['Précision utile', 'PRÉCISION UTILE :'], ['Feuille de score', 'FEUILLE DE SCORE :'], ['Fin de partie', 'FIN DE PARTIE :'], ['Bon à savoir', 'BON À SAVOIR :'],
    ['Stratégie et déduction', 'STRATÉGIE ET DÉDUCTION :']].map(([titre, d]) => ({ titre, corps: apres(d) }))
};

const ex = texte.slice(texte.indexOf('## Exemple de partie')).split('\n').map((l) => l.trim()).filter(Boolean).slice(1);
export const exemple = { intro: ex.filter((l) => /^(3 joueurs|Menus de départ)/.test(l)), manches: ex.filter((l) => /^Manche \d/.test(l)), fin: ex.find((l) => l.startsWith('Fin :')) };

// Guide de l'hôte et mémo : écrits pour le kit, à partir des règles.
export const guide = {
  intro: 'L’hôte prépare la partie et tient la feuille de score. Il joue comme les autres.',
  avant: [
    ['Imprimer', 'Imprime en recto seul, à 100 % (« taille réelle »), si possible sur du papier épais : on ne doit pas lire un menu au travers.'],
    ['Découper', 'Coupe le long des pointillés : 80 cartes Ingrédient, 40 cartes Menu. Photocopie la feuille de score et prends un crayon.'],
    ['Installer', 'Pose les trois piles de menus et la pioche d’ingrédients, face cachée. Laisse la place d’une défausse à côté de chacune, et celle du marché au milieu.'],
    ['Distribuer', 'Donne un Menu du jour à chacun. Le plus jeune est le premier chef de rang.']
  ],
  pendant: [
    ['Le marché', 'Une carte de plus que de joueurs : 4 cartes à 3 joueurs, 11 cartes à 10 joueurs. Le dessin d’une carte indique sa famille, pas l’ingrédient.'],
    ['Un menu servi', 'Vérifie les cartes avec tout le monde, note les points, puis donne un menu du niveau suivant. Il ne pourra être servi qu’à la manche suivante.'],
    ['Les pourboires', '1 point au chef de rang pour chaque menu servi par un autre joueur, jamais pour le sien.'],
    ['La fin', 'On termine toujours la manche en cours. Ensuite, si quelqu’un a 20 points ou plus, la partie s’arrête.']
  ]
};
export const memo = [
  ['Le marché', 'Le chef de rang retourne une carte de plus que de joueurs.'],
  ['Le sens', 'Il choisit le sens du service. Il est servi en premier.'],
  ['Le service', 'Chacun prend une carte. Celle qui reste est défaussée.'],
  ['Les menus', 'Menu complet ? Sers-le, marque ses points, pioche le niveau suivant.']
];
export const MANCHES = 12;

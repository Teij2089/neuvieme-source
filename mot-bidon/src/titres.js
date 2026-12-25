// Les titres rigolos de fin de partie, calculés sur ce qui s'est vraiment passé.
import { OFFICIELLE, aEcrit, classement, listeJoueurs, mancheDe, pointsManche } from './jeu.js';
import { compterMots, pluriel } from './textes.js';

// Ce que chaque joueur a fait pendant la partie.
export function statistiques(salle) {
  const e = salle.etat; const st = {};
  const de = (id) => (st[id] ||= { recus: 0, pieges: 0, rires: 0, trouves: 0, ecrits: 0, mots: 0, passes: 0 });
  for (const id of Object.keys(salle.joueurs || {})) de(id);
  for (let m = 1; m <= e.manche; m++) {
    const manche = mancheDe(salle, m); const { pour, rires } = pointsManche(manche, false);
    for (const [id, x] of Object.entries(manche.textes)) {
      if (!aEcrit(x)) { de(id).passes++; continue; }
      const s = de(id); s.ecrits++; s.mots += compterMots(x.t); s.recus += pour[id].length; s.rires += rires[id].length;
    }
    for (const [id, v] of Object.entries(manche.votes)) { if (!aEcrit(manche.textes[id])) continue; if (v.vrai === OFFICIELLE) de(id).trouves++; else if (v.vrai) de(id).pieges++; }
  }
  return st;
}

const PREMIERS = [
  { cle: 'bluffeur', titre: 'Meilleur bluffeur', icone: 'masque', valeur: (s) => s.recus, detail: (s) => pluriel(s.recus, 'vote reçu', 'votes reçus') },
  { cle: 'panneaux', titre: 'Tombe dans tous les panneaux', icone: 'panneau', valeur: (s) => s.pieges, detail: (s) => pluriel(s.pieges, 'fausse définition gobée', 'fausses définitions gobées') },
  { cle: 'rigolade', titre: 'Roi de la rigolade', icone: 'rire', valeur: (s) => s.rires, detail: (s) => `${pluriel(s.rires, 'vote')} «\u00a0plus drôle\u00a0»` }
];
// Pour ceux qui n'ont encore rien : un titre mérité, s'ils sont vraiment en tête sur ce point.
// « ecart » : n'a de sens que si tout le monde n'est pas à égalité.
const SECONDS = [
  { cle: 'flair', titre: 'Flair de détective', icone: 'loupe', valeur: (s) => s.trouves, detail: (s) => `a démasqué ${pluriel(s.trouves, 'vraie définition', 'vraies définitions')}` },
  { cle: 'blanche', titre: 'Fan de la page blanche', icone: 'page', valeur: (s) => s.passes, detail: (s) => `${pluriel(s.passes, 'manche passée', 'manches passées')} à réfléchir` },
  { cle: 'bavard', titre: 'Moulin à paroles', icone: 'bulle', ecart: true, valeur: (s) => (s.ecrits ? s.mots / s.ecrits : 0), detail: (s) => `${pluriel(Math.round(s.mots / s.ecrits), 'mot')} par définition` },
  { cle: 'bref', titre: 'Avare de mots', icone: 'ciseaux', ecart: true, valeur: (s) => (s.ecrits ? 1 / (s.mots / s.ecrits) : 0), detail: (s) => `${pluriel(Math.round(s.mots / s.ecrits), 'mot')} par définition, pas un de plus` }
];
// Et pour finir, personne ne repart les mains vides.
const CONSOLATIONS = [
  ['Génie incompris', 'en avance sur son époque'], ['Force tranquille', 'attend son heure'], ['Dictionnaire sur pattes', 'mais pas la bonne édition'],
  ['Philosophe du canapé', 'a beaucoup réfléchi'], ['Graine de bluff', 'pousse doucement'], ['Mascotte de la soirée', 'le public est conquis'],
  ['Star de la revanche', 'c’est pour la prochaine'], ['Poésie pure', 'le jury n’était pas prêt'], ['Mystère total', 'personne n’a rien compris'], ['As de la table basse', 'moral intact']
];

// Rend { id: [{ cle, titre, icone, detail }] } : au moins un titre par joueur classé.
export function titres(salle, t) {
  const rang = classement(salle, t); const st = statistiques(salle); const r = Object.fromEntries(rang.map((j) => [j.id, []]));
  const donner = (id, { cle, titre, icone, detail }) => r[id].push({ cle, titre, icone, detail: detail(st[id]) });
  const meilleurs = (x) => {
    const v = rang.map((j) => x.valeur(st[j.id])); const max = Math.max(0, ...v);
    if (!max || (x.ecart && v.filter(Boolean).every((n) => n === max))) return [];
    return rang.filter((_, i) => v[i] === max);
  };
  for (const j of rang) if (j.rang === 1 && j.score > 0) r[j.id].push({ cle: 'champion', titre: 'Champion du Mot Bidon', icone: 'couronne', detail: pluriel(j.score, 'point') });
  // Jusqu'à trois ex æquo partagent un titre. Au-delà, il ne voudrait plus rien dire : le mieux classé le garde (ou le moins bien classé, pour les panneaux).
  for (const x of PREMIERS) { const l = meilleurs(x); for (const j of l.length > 3 ? [l[x.cle === 'panneaux' ? l.length - 1 : 0]] : l) donner(j.id, x); }
  for (const x of SECONDS) { const j = meilleurs(x).find((k) => !r[k.id].length); if (j) donner(j.id, x); }
  // Le choix varie d'une partie à l'autre, mais il est le même sur tous les téléphones : il ne dépend que des cartes et de l'ordre d'arrivée.
  const depart = [...Object.values(salle.etat.cartes || {}).join('')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  listeJoueurs(salle).forEach((j, i) => {
    if (!r[j.id] || r[j.id].length) return;
    const [titre, detail] = CONSOLATIONS[(depart + i) % CONSOLATIONS.length]; r[j.id].push({ cle: 'consolation', titre, icone: 'etoile', detail });
  });
  return r;
}

// Les règles du jeu, sans écran ni réseau. Tout se calcule à partir de la salle telle qu'elle est dans la base :
//
//   salle = {
//     cree, expire,
//     reglages: { chrono, manches },
//     joueurs:  { id: { nom, couleur, arrivee, parti? } },
//     presence: { id: { c: { connexion: true }, vu } },
//     etat:     { phase, partie, manche, total, chrono, eclair, cartes, vues, debut, intro, duree, ordre },
//     manches:  { p1m1: { textes: { id: { t, a } }, votes: { id: { vrai, drole } } } }
//   }
//
// L'état est un seul petit bloc : passer d'une phase à la suivante, c'est le remplacer d'un coup.
// Les points ne sont jamais stockés : chaque téléphone les recalcule à partir des définitions et des votes.

export const MIN_JOUEURS = 3;
export const MAX_JOUEURS = 10;
export const CHRONOS = [45, 60, 90];
export const CHRONO_DEFAUT = 60;
export const CHRONO_ECLAIR = 30;
export const MANCHES_MIN = 4;
export const MANCHES_MAX = 8;
export const MANCHES_DEFAUT = 4;
export const OFFICIELLE = 'officielle';

export const INTRO = 4000; // annonce de la manche, avant que le mot se retourne et que le chrono parte
export const VOTE = 120000; // le vote s'arrête dès que tout le monde a voté ; au pire, au bout de deux minutes
export const GRACE = 2500; // le temps qu'arrivent les définitions parties à la dernière seconde
export const ABSENCE = 10000; // un téléphone coupé depuis moins longtemps est encore attendu (page rechargée, réseau qui saute)

export const POINTS = { trouve: 2, bluff: 1, drole: 1 };

// ---------- Hasard ----------
export const alea = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
export function melanger(liste, hasard = alea) {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}
// Tire n cartes différentes. D'abord des mots jamais vus ; s'il n'en reste pas assez, les plus anciennement vus.
// `vues` va du plus ancien au plus récent.
export function tirerCartes(ids, vues, n, hasard = alea) {
  const dernier = new Map(vues.map((id, i) => [id, i]));
  const neuves = melanger(ids.filter((id) => !dernier.has(id)), hasard);
  const anciennes = ids.filter((id) => dernier.has(id)).sort((a, b) => dernier.get(a) - dernier.get(b));
  return melanger([...neuves, ...anciennes].slice(0, n), hasard);
}
// La manche éclair : jamais la première, jamais la dernière.
export const tirerEclair = (total, hasard = alea) => 2 + Math.floor(hasard() * (total - 2));

// ---------- Joueurs ----------
export const cleManche = (etat, manche = etat.manche) => `p${etat.partie}m${manche}`;
export const listeJoueurs = (salle) => Object.entries(salle?.joueurs || {}).map(([id, j]) => ({ id, ...j })).sort((a, b) => a.arrivee - b.arrivee || (a.id < b.id ? -1 : 1));
export const actifs = (salle) => listeJoueurs(salle).filter((j) => !j.parti);
export function estPresent(salle, id, t) {
  const p = salle?.presence?.[id] || {}; const j = salle?.joueurs?.[id];
  return !!j && (!!p.c || t - Math.max(p.vu || 0, j.arrivee || 0) < ABSENCE);
}
export const presents = (salle, t) => actifs(salle).filter((j) => estPresent(salle, j.id, t));
// L'hôte est le premier arrivé parmi les présents : si son téléphone lâche, le suivant prend le relais ; s'il revient, il retrouve sa place.
export const hote = (salle, t) => (presents(salle, t)[0] || actifs(salle)[0])?.id;

// ---------- Manches ----------
export const estEclair = (etat) => etat.manche > 0 && etat.manche === etat.eclair;
export const estFinale = (etat) => etat.manche > 0 && etat.manche === etat.total;
export const chronoManche = (etat) => (estEclair(etat) ? CHRONO_ECLAIR : etat.chrono);
export function mancheDe(salle, manche = salle.etat.manche) {
  const m = salle.manches?.[cleManche(salle.etat, manche)] || {};
  return { textes: m.textes || {}, votes: m.votes || {} };
}
export const aEcrit = (texte) => !!texte && texte.t.trim() !== '';
export const auteurs = (ordre) => (ordre || []).filter((x) => x !== OFFICIELLE);
export const finChrono = (etat) => etat.debut + (etat.intro || 0) + (etat.duree || 0);

const debutEcriture = (etat, manche, horloge) => {
  const e = { ...etat, phase: 'ecriture', manche, debut: horloge, intro: INTRO, ordre: null };
  return { ...e, duree: chronoManche(e) * 1000 };
};

// Nouvelle partie (ou revanche) : de nouveaux mots, une nouvelle manche éclair, les compteurs à zéro.
export function nouvellePartie(salle, ids, dejaVues, horloge, hasard = alea) {
  const { chrono, manches } = salle.reglages; const e = salle.etat;
  const vues = [...new Set([...dejaVues, ...Object.values(e.vues || {})].reverse())].reverse().filter((id) => ids.includes(id));
  const cartes = tirerCartes(ids, vues, manches, hasard);
  return debutEcriture({
    partie: e.partie + 1, total: manches, chrono, eclair: tirerEclair(manches, hasard),
    cartes, vues: [...vues.filter((id) => !cartes.includes(id)), ...cartes]
  }, 1, horloge);
}

// Ce que la partie doit faire toute seule à l'instant t, ou null s'il faut encore attendre.
// Chaque téléphone fait ce calcul ; le premier qui écrit la suite dans la base l'emporte, les autres s'effacent.
export function suivante(salle, t, horloge, hasard = alea) {
  const e = salle.etat; const { textes, votes } = mancheDe(salle);
  if (e.phase === 'ecriture') {
    if (t < e.debut + e.intro) return null;
    const la = presents(salle, t);
    const tous = la.length > 0 && la.every((j) => textes[j.id]);
    return tous || t >= finChrono(e) + GRACE ? apresEcriture(e, textes, horloge, hasard) : null;
  }
  if (e.phase === 'vote') {
    const tous = auteurs(e.ordre).filter((id) => estPresent(salle, id, t)).every((id) => votes[id]?.vrai && votes[id]?.drole);
    return tous || t >= finChrono(e) + GRACE ? cloreVote(e, horloge) : null;
  }
  return null;
}
function apresEcriture(e, textes, horloge, hasard) {
  const ecrits = Object.keys(textes).filter((id) => aEcrit(textes[id]));
  const ordre = melanger([OFFICIELLE, ...ecrits.sort()], hasard);
  // Avec moins de deux définitions, il n'y a rien à deviner : on passe tout de suite à la révélation.
  const vote = ecrits.length >= 2;
  return { ...e, phase: vote ? 'vote' : 'revelation', ordre, debut: horloge, intro: 0, duree: vote ? VOTE : 0 };
}
export const cloreVote = (e, horloge) => ({ ...e, phase: 'revelation', debut: horloge, intro: 0, duree: 0 });

// Les étapes que l'hôte fait passer d'un tap.
export function continuer(e, horloge) {
  if (e.phase === 'revelation') return { ...e, phase: 'classement', debut: horloge, intro: 0, duree: 0 };
  if (e.phase === 'classement') return e.manche < e.total ? debutEcriture(e, e.manche + 1, horloge) : { ...e, phase: 'podium', debut: horloge, intro: 0, duree: 0, ordre: null };
  return null;
}
export const retourSalon = (e, horloge) => ({ phase: 'salon', partie: e.partie, manche: 0, vues: e.vues || null, debut: horloge });

// ---------- Points ----------
// Les points d'une manche, joueur par joueur, et qui a voté quoi. Seuls votent ceux qui ont écrit : les autres passent la manche.
export function pointsManche({ textes, votes }, finale) {
  const double = finale ? 2 : 1; const joueurs = {}; const pour = {}; const rires = {};
  const j = (id) => (joueurs[id] ||= { trouve: 0, bluff: 0, drole: 0, total: 0 });
  for (const id of Object.keys(textes)) if (aEcrit(textes[id])) { pour[id] = []; rires[id] = []; j(id); }
  pour[OFFICIELLE] = []; rires[OFFICIELLE] = [];
  for (const [id, v] of Object.entries(votes)) {
    if (!aEcrit(textes[id])) continue;
    if (v.vrai && v.vrai !== id && pour[v.vrai]) { pour[v.vrai].push(id); if (v.vrai === OFFICIELLE) j(id).trouve = POINTS.trouve * double; else j(v.vrai).bluff += POINTS.bluff * double; }
    if (v.drole && v.drole !== id && rires[v.drole]) rires[v.drole].push(id);
  }
  // La plus drôle : le plus de voix. En cas d'égalité, chaque auteur marque. Si c'est l'officielle, personne ne marque.
  const max = Math.max(0, ...Object.values(rires).map((l) => l.length));
  const drolissimes = max ? Object.keys(rires).filter((id) => rires[id].length === max) : [];
  for (const id of drolissimes) if (id !== OFFICIELLE) j(id).drole = POINTS.drole * double;
  for (const p of Object.values(joueurs)) p.total = p.trouve + p.bluff + p.drole;
  return { joueurs, pour, rires, drolissimes };
}

// Les manches de la partie dont les points sont connus : la manche en cours compte dès la révélation.
export function manchesJouees(etat) {
  if (!etat || etat.phase === 'salon' || !etat.manche) return 0;
  return etat.phase === 'ecriture' || etat.phase === 'vote' ? etat.manche - 1 : etat.manche;
}
export function scores(salle, jusqua = manchesJouees(salle.etat)) {
  const s = {};
  for (let m = 1; m <= jusqua; m++) for (const [id, p] of Object.entries(pointsManche(mancheDe(salle, m), m === salle.etat.total).joueurs)) s[id] = (s[id] || 0) + p.total;
  return s;
}
// Un joueur compte au classement s'il est là, ou s'il a joué au moins une manche de la partie. Celui qui a quitté la salle n'y est plus.
export function classement(salle, t, jusqua = manchesJouees(salle.etat)) {
  const s = scores(salle, jusqua); const aJoue = new Set();
  for (let m = 1; m <= salle.etat.manche; m++) for (const [id, x] of Object.entries(mancheDe(salle, m).textes)) if (aEcrit(x)) aJoue.add(id);
  const l = actifs(salle).filter((j) => aJoue.has(j.id) || estPresent(salle, j.id, t)).map((j) => ({ ...j, score: s[j.id] || 0 }));
  l.sort((a, b) => b.score - a.score || a.arrivee - b.arrivee);
  l.forEach((j, i) => { j.rang = i && l[i - 1].score === j.score ? l[i - 1].rang : i + 1; });
  return l;
}

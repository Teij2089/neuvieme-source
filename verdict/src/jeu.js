// Les règles du jeu (voir README.md), sans écran ni réseau. Chaque coup est une fonction : l'état d'avant → l'état d'après, ou null si le coup est interdit.
//
//   etat = {
//     phase,                    salon | lecture | accusation | temoins | defense | replique | vote | verdict | podium
//     partie, manche, coup,     compteurs ; `coup` avance à chaque action : deux téléphones ne peuvent pas jouer le même coup
//     total,                    le nombre de manches de la partie
//     debut,                    l'heure du dernier coup : le sablier part de là
//     table: [id],              les joueurs, dans l'ordre où les rôles tournent
//     roles: { accuse, juge, procureur, avocat },   les autres joueurs de la table sont les témoins
//     affaire,                  la carte Accusation
//     mains: { charge, defense, repliques: [carte] },     trois cartes pour le procureur, l'avocat, l'accusé
//     jouees: { charge?, defense?, repliques? },          celle que chacun a jouée
//     preuves: { id: carte },   la preuve secrète de chaque témoin
//     barre,                    le témoin à qui le juge vient de donner la parole
//     presentees, muets: [id],  les témoins déjà passés : preuve présentée, ou silence
//     voix: { id: coupable | non },  le dépouillement ; verdict: coupable | acquitte
//     points: { id: n },        gardés aussi pour un joueur parti : il les retrouve s'il revient
//     pioches: { paquet: [carte] }   ce qui n'est pas encore sorti ; un paquet ne se remélange que quand il est vide
//   }
import CARTES from '../cartes.json' with { type: 'json' };

export { CARTES };
export const MIN_JOUEURS = 4;
export const MAX_JOUEURS = 10;
export const MANCHES_DEFAUT = 5;
export const MANCHES = [3, 4, 5, 6, 7, 8, 9, 10];
export const MAIN = 3; // cartes reçues par le procureur, l'avocat et l'accusé
export const POINTS = { acquitte: 2, condamne: 2, preuve: 1 };
export const OBJECTIONS = 2; // par manche
export const ABSENCE = 10000; // un téléphone coupé depuis moins longtemps est encore attendu (page rechargée, réseau qui saute)

export const PAQUETS = Object.keys(CARTES);
export const texteDe = (carte) => PAQUETS.map((p) => CARTES[p][carte]).find(Boolean);
export const ROLES = ['accuse', 'juge', 'procureur', 'avocat'];
// Les trois moments où un joueur choisit une carte parmi trois : son rôle, son paquet.
export const TIRADES = { accusation: { role: 'procureur', paquet: 'charge' }, defense: { role: 'avocat', paquet: 'defense' }, replique: { role: 'accuse', paquet: 'repliques' } };

// ---------- Hasard ----------
export const alea = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
export function melanger(liste, hasard = alea) {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}

// ---------- Une nouvelle manche ----------
// Les rôles se suivent autour de la table : accusé, juge, procureur, avocat, puis les témoins. À chaque manche, tout avance d'une place.
export function distribuerRoles(table, accuse) { const i = table.indexOf(accuse); return Object.fromEntries(ROLES.map((r, k) => [r, table[(i + k) % table.length]])); }
export const temoins = (e) => e.table.filter((id) => !Object.values(e.roles).includes(id));
export const roleDe = (e, id) => ROLES.find((r) => e.roles[r] === id) || (e.table.includes(id) ? 'temoin' : null);

function ouvrirProces(e, table, accuse, horloge, hasard) {
  const pioches = { ...e.pioches };
  const tirer = (paquet, n) => {
    let p = pioches[paquet] || []; const sorties = p.slice(0, n); p = p.slice(n);
    if (sorties.length < n) { p = melanger(Object.keys(CARTES[paquet]).filter((c) => !sorties.includes(c)), hasard); sorties.push(...p.splice(0, n - sorties.length)); }
    pioches[paquet] = p; return sorties;
  };
  const roles = distribuerRoles(table, accuse); const aLaBarre = table.filter((id) => !Object.values(roles).includes(id)); const preuves = tirer('preuves', aLaBarre.length);
  return {
    phase: 'lecture', partie: e.partie, manche: e.manche + 1, coup: e.coup + 1, total: e.total, debut: horloge, table, roles, affaire: tirer('accusations', 1)[0],
    mains: { charge: tirer('charge', MAIN), defense: tirer('defense', MAIN), repliques: tirer('repliques', MAIN) }, jouees: {}, preuves: Object.fromEntries(aLaBarre.map((id, i) => [id, preuves[i]])),
    barre: null, presentees: [], muets: [], voix: {}, verdict: null, points: Object.fromEntries([...new Set([...Object.keys(e.points), ...table])].map((id) => [id, e.points[id] || 0])), pioches
  };
}
// `avant` : l'état du salon ou du podium. Ses pioches servent encore : d'une partie à l'autre, les cartes déjà vues ne reviennent pas tout de suite.
export function nouvellePartie(avant, joueurs, total, horloge, hasard = alea) {
  if (!['salon', 'podium'].includes(avant.phase) || joueurs.length < MIN_JOUEURS || joueurs.length > MAX_JOUEURS || !MANCHES.includes(total)) return null;
  return ouvrirProces({ partie: avant.partie + 1, manche: 0, coup: 0, total, points: {}, pioches: avant.pioches || {} }, [...joueurs], joueurs[Math.floor(hasard() * joueurs.length)], horloge, hasard);
}
// Le procès suivant. `joueurs` : ceux qui sont dans la salle. Les partis laissent leur place, les retardataires s'assoient au bout de la table.
export function procesSuivant(e, joueurs, horloge, hasard = alea) {
  if (e.phase !== 'verdict') return null;
  const table = [...e.table.filter((id) => joueurs.includes(id)), ...joueurs.filter((id) => !e.table.includes(id))].slice(0, MAX_JOUEURS);
  if (e.manche >= e.total || table.length < MIN_JOUEURS) return avancer(e, { phase: 'podium' }, horloge);
  const i = e.table.indexOf(e.roles.accuse); const apres = [...e.table.slice(i + 1), ...e.table.slice(0, i + 1)].find((id) => table.includes(id));
  return ouvrirProces(e, table, apres || table[0], horloge, hasard);
}

const avancer = (e, plus, horloge) => ({ ...e, ...plus, coup: e.coup + 1, debut: horloge });
// Après la charge viennent les témoins, s'il y en a : à quatre joueurs, on passe directement à la défense.
const SUITE = { lecture: () => 'accusation', accusation: (e) => (temoins(e).length ? 'temoins' : 'defense'), temoins: () => 'defense', defense: () => 'replique', replique: () => 'vote' };
const passer = (e, horloge) => avancer(e, { phase: SUITE[e.phase](e), barre: null }, horloge);

// ---------- Le procès ----------
export const aJoue = (e) => e.phase in TIRADES && !!e.jouees[TIRADES[e.phase].paquet];
// Qui doit agir maintenant. Au vote, tout le monde : null.
export const attendu = (e) => (e.phase === 'lecture' ? e.roles.juge : e.phase === 'temoins' ? e.barre || e.roles.juge : e.phase in TIRADES ? e.roles[TIRADES[e.phase].role] : null);
export const ouvrirAudience = (e, id, horloge) => (e.phase === 'lecture' && id === e.roles.juge ? passer(e, horloge) : null);
export function jouerCarte(e, id, carte, horloge) {
  const t = TIRADES[e.phase]; if (!t || e.roles[t.role] !== id || aJoue(e) || !e.mains[t.paquet].includes(carte)) return null;
  return avancer(e, { jouees: { ...e.jouees, [t.paquet]: carte } }, horloge);
}
// La carte jouée, son joueur plaide à voix haute. Il rend la parole quand il veut ; le juge peut aussi la lui retirer.
export const conclure = (e, id, horloge) => (aJoue(e) && [attendu(e), e.roles.juge].includes(id) ? passer(e, horloge) : null);

export const aEntendre = (e) => temoins(e).filter((id) => !e.presentees.includes(id) && !e.muets.includes(id));
export const appeler = (e, id, temoin, horloge) => (e.phase === 'temoins' && id === e.roles.juge && !e.barre && aEntendre(e).includes(temoin) ? avancer(e, { barre: temoin }, horloge) : null);
export function temoigner(e, id, presente, horloge) {
  if (e.phase !== 'temoins' || !e.barre || e.barre !== id) return null; const liste = presente ? 'presentees' : 'muets';
  return avancer(e, { barre: null, [liste]: [...e[liste], id] }, horloge);
}
export const cloreTemoignages = (e, id, horloge) => (e.phase === 'temoins' && id === e.roles.juge && !e.barre ? passer(e, horloge) : null);

// ---------- Le vote ----------
// Égalité : la voix du juge l'emporte. S'il n'a pas voté, le doute profite à l'accusé.
export function depouiller(voix, juge) {
  const n = (v) => Object.values(voix).filter((x) => x === v).length; const [c, a] = [n('coupable'), n('non')];
  return c > a || (c === a && voix[juge] === 'coupable') ? 'coupable' : 'acquitte';
}
export const egalite = (e) => { const l = Object.values(e.voix); return l.length > 0 && l.filter((v) => v === 'coupable').length * 2 === l.length; };
// Ce que chacun gagne dans la manche jugée.
export function gains(e) {
  const g = {}; const plus = (id, n) => { g[id] = (g[id] || 0) + n; }; if (!e.verdict) return g;
  if (e.verdict === 'acquitte') { plus(e.roles.accuse, POINTS.acquitte); plus(e.roles.avocat, POINTS.acquitte); } else plus(e.roles.procureur, POINTS.condamne);
  for (const id of e.presentees) plus(id, POINTS.preuve); return g;
}
export function rendreVerdict(e, voix, horloge) {
  if (e.phase !== 'vote') return null;
  const comptees = Object.fromEntries(Object.entries(voix).filter(([id, v]) => e.table.includes(id) && ['coupable', 'non'].includes(v)));
  const f = avancer(e, { phase: 'verdict', voix: comptees, verdict: depouiller(comptees, e.roles.juge) }, horloge); const g = gains(f);
  return { ...f, points: Object.fromEntries(Object.entries(e.points).map(([id, n]) => [id, n + (g[id] || 0)])) };
}

// ---------- Le sablier ----------
const S = 1000;
export function duree(e) {
  if (e.phase in TIRADES) return aJoue(e) ? 60 * S : 45 * S;
  return { lecture: 60 * S, temoins: 40 * S, vote: 30 * S, verdict: 45 * S }[e.phase] || 0;
}
// Le sablier est vide : le jeu fait avancer l'audience tout seul, sans punir personne.
export function tempsEcoule(e, voix, joueurs, horloge, hasard = alea) {
  if (e.phase in TIRADES && !aJoue(e)) { const main = e.mains[TIRADES[e.phase].paquet]; return jouerCarte(e, attendu(e), main[Math.floor(hasard() * main.length)], horloge); }
  if (e.phase === 'temoins') { if (e.barre) return temoigner(e, e.barre, false, horloge); const [suivant] = aEntendre(e); return suivant ? appeler(e, e.roles.juge, suivant, horloge) : passer(e, horloge); }
  if (e.phase === 'vote') return rendreVerdict(e, voix, horloge);
  if (e.phase === 'verdict') return procesSuivant(e, joueurs, horloge, hasard);
  return e.phase in SUITE ? passer(e, horloge) : null;
}

// ---------- Fin de partie ----------
// Les ex æquo partagent leur rang, et la couronne s'ils sont en tête.
export function classement(e) {
  const l = e.table.map((id) => ({ id, points: e.points[id] || 0 })).sort((a, b) => b.points - a.points || e.table.indexOf(a.id) - e.table.indexOf(b.id));
  l.forEach((j, i) => { j.rang = i && l[i - 1].points === j.points ? l[i - 1].rang : i + 1; });
  return l;
}

// ---------- La salle ----------
export const listeJoueurs = (salle) => Object.entries(salle?.joueurs || {}).map(([id, j]) => ({ id, ...j })).sort((a, b) => a.arrivee - b.arrivee || (a.id < b.id ? -1 : 1));
export const actifs = (salle) => listeJoueurs(salle).filter((j) => !j.parti);
export function estPresent(salle, id, t) {
  const p = salle?.presence?.[id] || {}; const j = salle?.joueurs?.[id];
  return !!j && (!!p.c || t - Math.max(p.vu || 0, j.arrivee || 0) < ABSENCE);
}
export const presents = (salle, t) => actifs(salle).filter((j) => estPresent(salle, j.id, t));
// L'hôte est le premier arrivé parmi les présents : si son téléphone lâche, le suivant prend le relais ; s'il revient, il retrouve sa place.
export const hote = (salle, t) => (presents(salle, t)[0] || actifs(salle)[0])?.id;

// Les votes et les objections sont écrits à part, chacun avec le numéro de sa manche : ceux d'une manche passée ne comptent plus.
export const cle = (e) => e.partie * 100 + e.manche;
export const votesDe = (salle) => Object.fromEntries(Object.entries(salle.votes || {}).filter(([, v]) => v.cle === cle(salle.etat)).map(([id, v]) => [id, v.v]));
export const objectionsDe = (salle) => (salle.objection?.cle === cle(salle.etat) ? salle.objection.n : 0);
export const objectionPossible = (salle, id) => ['lecture', 'accusation', 'temoins', 'defense', 'replique', 'vote'].includes(salle.etat.phase) && salle.etat.roles.juge === id && objectionsDe(salle) < OBJECTIONS;

// Ce que la partie doit faire toute seule : fermer le vote quand tous ont voté, jouer pour ceux qui ont quitté la salle, et avancer quand le sablier est vide.
export function suivante(salle, t, horloge, hasard = alea) {
  const e = salle.etat; if (!e.table || e.phase === 'podium') return null;
  const assis = actifs(salle).map((j) => j.id); const voix = votesDe(salle); const parti = (id) => !assis.includes(id);
  const fini = e.phase === 'vote' && e.table.every((id) => voix[id] || parti(id));
  return fini || (attendu(e) && parti(attendu(e))) || t >= e.debut + duree(e) + 400 ? tempsEcoule(e, voix, assis, horloge, hasard) : null;
}

// ---------- L'état, tel qu'il est rangé dans la base ----------
// La base oublie les listes vides et les null : chaque liste y est un petit texte (« C01 C02 C03 »), relu ici.
const texte = (l) => (l?.length ? l.join(' ') : null); const liste = (s) => (s ? s.split(' ') : []); const chaque = (o, f) => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, f(v)]));
export function ranger(e) {
  if (!e.table) return { ...e, pioches: chaque(e.pioches, texte) };
  return { ...e, table: texte(e.table), mains: chaque(e.mains, texte), presentees: texte(e.presentees), muets: texte(e.muets), pioches: chaque(e.pioches, texte) };
}
export function relire(e) {
  if (!e) return e; const pioches = Object.fromEntries(PAQUETS.map((p) => [p, liste(e.pioches?.[p])])); if (!e.table) return { ...e, pioches };
  return { ...e, table: liste(e.table), mains: chaque(e.mains, liste), jouees: e.jouees || {}, preuves: e.preuves || {}, barre: e.barre || null, presentees: liste(e.presentees), muets: liste(e.muets), voix: e.voix || {}, verdict: e.verdict || null, pioches };
}
export const retourSalon = (e, horloge) => ({ phase: 'salon', partie: e.partie, manche: 0, coup: 0, debut: horloge, pioches: e.pioches || {} });

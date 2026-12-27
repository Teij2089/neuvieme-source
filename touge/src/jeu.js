// Les règles du jeu, sans écran ni réseau. Tout part de la salle telle qu'elle est dans la base (ou en mémoire, en solo) :
//
//   salle = {
//     cree, expire,
//     solo?,                                              'course' ou 'chrono' : salle rangée dans le téléphone, sans limite de temps
//     reglages: { col, police? },                         police : true pour jouer avec une voiture de police
//     joueurs:  { id: { nom, couleur, voiture, arrivee, parti?, fantome? } },   voiture : « tanuki0tv », la voiture et ses choix d'avant le départ (voir preparer)
//     presence: { id: { c: { connexion: true }, vu } },
//     etat:     { phase, partie, tour, col, police?, debut, intro, duree, imprevus, raccourcis, vus, pilotes, recit, duels },
//     choix:    { p1t1: { id: { allure, turbo } } },   allure : prudent, normal, attaque, drift ou raccourci
//     cotes:    { p1t1: { id: 'interieur' } }
//   }
// Dans la base, trois de ces choses s'écrivent autrement : voir fil.js.
//
// Une course : choix → recit → (duel → verdict) → choix → … → podium.
// L'état est un seul bloc : passer à la suite, c'est le remplacer d'un coup. Le téléphone qui le fait tire les hasards ; les autres affichent le résultat.
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { COLS } from '../donnees/cols.js';
import { EVENEMENTS, METEOS } from '../donnees/evenements.js';
import { FANTOMES_CONNUS, TEMPERAMENTS } from '../donnees/fantomes.js';
import * as R from '../donnees/reglages.js';
import { ESCAMOTABLES, MYSTERE, TOUT_TERRAIN, VOITURES } from '../donnees/voitures.js';

const { ALLURES, GOMMES, REGLAGES, TRONCONS } = R;
const COL = Object.fromEntries(COLS.map((c) => [c.id, { ...c, trace: c.trace.replace(/\s/g, '') }]));
const VOITURE = Object.fromEntries([...VOITURES, MYSTERE].map((v) => [v.id, { ...v, escamotables: ESCAMOTABLES.includes(v.id), toutTerrain: TOUT_TERRAIN.includes(v.id) }]));
export const IMPREVU = Object.fromEntries(EVENEMENTS.map((e) => [e.id, e]));
const METEO = Object.fromEntries(METEOS.map((m) => [m.id, m]));
export const colDe = (id) => COL[id] || COL[COLS[0].id];

// ---------- Les voitures, prêtes à partir ----------
// Avant le départ, un joueur choisit sa voiture, ses pneus et son réglage, et la décore. Tout tient en un mot, celui que la base garde : « tanuki0tv », c'est la Tanuki, pneus tendres, réglée pour la vitesse.
// Avec une décoration, une lettre pour l'autocollant (« a » : aucun) puis la plaque : « tanuki0tvbtofu86 », c'est la même avec un éclair, plaque TOFU86.
export const PLAQUE_MAX = 6;
export const nettoyerPlaque = (x) => String(x || '').normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, PLAQUE_MAX);
export function preparer({ voiture, gomme, reglage, autocollant, plaque }) {
  const l = AUTOCOLLANTS.find((a) => a.id === autocollant)?.lettre || 'a'; const p = nettoyerPlaque(plaque).toLowerCase();
  return `${voiture}0${GOMMES[gomme].lettre}${REGLAGES[reglage].lettre}${l !== 'a' || p ? l + p : ''}`;
}
const parLettre = (liste, lettre) => Object.keys(liste).find((cle) => liste[cle].lettre === lettre) || null;
const pretes = {};
// La voiture et ses points pour la course. Un nom de voiture tout seul donne la voiture du catalogue, sans pneus ni réglage choisis.
export function voitureDe(mot) {
  return (pretes[mot] ||= (() => {
    const [, id, g, l, a, p] = /^([a-z]+)(?:0([a-z])([a-z])(?:([a-z])([a-z0-9]*))?)?$/.exec(mot) || []; const v = VOITURE[id] || VOITURES[0]; const gomme = parLettre(GOMMES, g); const reglage = parLettre(REGLAGES, l); const plus = REGLAGES[reglage]?.points || {};
    return { ...v, gomme, reglage, autocollant: AUTOCOLLANTS.find((x) => x.lettre === a)?.id || null, plaque: (p || '').toUpperCase(), acceleration: v.acceleration + (plus.acceleration || 0), tenue: v.tenue + (plus.tenue || 0), freinage: v.freinage + (plus.freinage || 0) };
  })());
}

// ---------- Temps (millisecondes) ----------
export const INTRO = 3200; // « 3, 2, 1 » avant le premier tour
export const INTRO_POLICE = 5400; // … et le temps de lire qui est la police
export const RECIT = 2600; // les choix se révèlent, les voitures avancent…
export const RECIT_PILOTE = 450; // … plus le temps de lire ce qu'a fait chaque pilote…
export const RECIT_SURPRISE = 900; // … et chaque surprise : imprévu, sortie de route, raccourci perdu
export const RECIT_METEO = 1800; // la météo qui arrive, une fois par course : tout le monde doit pouvoir la lire
export const DONUT = 2600; // l'arrivée : le vainqueur fait un donut avant le podium
export const VERDICT = 3600; // qui a gagné le duel…
export const VERDICT_FANTOMES = 2200; // … plus court quand il ne concerne que des fantômes
export const PAUSE = 1800; // tour où personne n'a rien à choisir
export const GRACE = 2000; // le temps qu'arrivent les choix partis à la dernière seconde
export const ABSENCE = 10000; // un téléphone coupé depuis moins longtemps est encore attendu

// ---------- Hasard ----------
export const alea = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
export function melanger(liste, hasard = alea) {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}

// ---------- Le parcours ----------
// Une seule route, du pied au sommet : la course la monte, puis la redescend. On compte donc de deux façons :
//   le numéro : le tronçon de la course, de 1 à 2N, dans l'ordre où on le roule ;
//   la borne  : le tronçon de la route, de 1 (au pied) à N (au sommet). On y passe une fois en montant, une fois en descendant.
// Les imprévus, les raccourcis, la nuit et les noms tiennent à la route : ils vont par borne, les mêmes à l'aller et au retour.
// Une voiture est sur la case `pos`. 0 : la grille de départ. Chaque tronçon a deux cases ; après la dernière, elle a franchi la ligne, revenue au pied.
export const montee = (col) => col.trace.length; // les tronçons de la route
export const longueur = (col) => 2 * col.trace.length; // les tronçons de la course
export const ligne = (col) => longueur(col) * R.CASES + 1; // la case où la course est finie
export const cleT = (n) => `t${n}`; // « t7 » : la clé d'une borne dans la base, qui prendrait des numéros seuls pour un tableau
export const numero = (pos) => Math.max(0, Math.ceil(pos / R.CASES)); // de la case au numéro du tronçon (0 : la grille)
export const borne = (col, n) => (n <= montee(col) ? Math.max(0, n) : Math.max(0, longueur(col) + 1 - n)); // du numéro à la borne (0 : le pied du col, grille et arrivée)
export const descend = (col, pos) => pos > montee(col) * R.CASES;
// Le pied du col compte comme une ligne droite.
export const tronconNumero = (col, n) => TRONCONS[col.trace[borne(col, n) - 1] || 'D'];
export const tronconDe = (col, pos) => tronconNumero(col, numero(pos));
export const deNuit = (col, n) => !!col.nuit && borne(col, n) >= col.nuit[0] && borne(col, n) <= col.nuit[1];
export const nomDuLieu = (col, n) => col.noms?.[borne(col, n)] || null; // « Virage du Diable », pour les endroits connus
// La carte d'un tronçon, telle que les joueurs la voient : de nuit, elle reste cachée jusqu'à la première voiture qui s'y arrête.
export function carteVisible(etat, n) {
  const col = colDe(etat.col); const cle = cleT(borne(col, n)); const id = etat.imprevus?.[cle]; const cachee = deNuit(col, n) && !etat.vus?.[cle];
  return cachee ? 'cachee' : id ? IMPREVU[id] : null;
}
// Une carte agit sur une voiture qui arrive sur un nouveau tronçon. Le demi-tour du sommet n'en est pas un : on y change de sens sur place.
export const arriveSur = (col, de, vers) => { const [a, b] = [numero(de), numero(vers)]; return vers < ligne(col) && b !== a && !(a === montee(col) && b === a + 1); };
// La météo : un imprévu pour tout le monde. Elle est rangée avec les cartes, à la borne 0 : « averse5a9 », une averse du tour 5 au tour 9.
export function meteo(etat, tour = etat.tour) {
  const [, id, de, a] = /^([a-z]+)(\d+)a(\d+)$/.exec(etat.imprevus?.t0 || '') || [];
  return METEO[id] && tour >= de && tour <= a ? { ...METEO[id], reste: a - tour + 1 } : null;
}
export const meteoArrive = (etat) => (meteo(etat) ? null : meteo(etat, etat.tour + 1)); // celle qui commence au tour suivant : on l'annonce à la fin du récit

// Pourquoi une carte laisse passer une voiture arrivée à cette allure ; null si elle agit. Le gravier ne fait rien aux 4x4.
const evite = (x, allure, voiture) => (x.toutTerrain && voiture?.toutTerrain ? 'terrain' : !x.bon && allure === 'prudent' ? 'prudent' : x.si && x.si !== allure ? 'allure' : null);
// La carte qui agirait sur une voiture allant de la case `de` à la case `vers`, si on la connaît déjà.
export function carteAuBout(etat, de, vers, allure, voiture) {
  if (!arriveSur(colDe(etat.col), de, vers)) return null;
  const x = carteVisible(etat, numero(vers)); return x && x !== 'cachee' && !evite(x, allure, voiture) ? x : null;
}

// Pose les imprévus et les raccourcis au hasard sur la route, jamais deux choses sur le même tronçon, ni sur le premier.
export function poser(col, hasard = alea) {
  const n = montee(col); const libres = melanger(Array.from({ length: n - 1 }, (_, i) => i + 2), hasard);
  const raccourcis = {}; const imprevus = {}; const sacs = [];
  // Un raccourci ne saute pas le sommet ; tout près de l'arrivée, il ne servirait à rien ; deux de suite, non plus. Jamais dans une épingle : là, on drifte.
  const saut = R.RACCOURCI.troncons; for (const p of libres) { if (Object.keys(raccourcis).length >= col.raccourcis) break; if (p >= saut + 2 && p <= n - saut && col.trace[p - 1] !== 'E' && !raccourcis[cleT(p - 1)] && !raccourcis[cleT(p + 1)]) raccourcis[cleT(p)] = true; }
  for (const e of EVENEMENTS) for (let i = 0; i < (e.poids || 1); i++) sacs.push(e.id);
  const tirage = melanger(sacs, hasard); const deja = {};
  for (const p of libres.filter((x) => !raccourcis[cleT(x)]).slice(0, col.imprevus)) {
    const i = tirage.findIndex((id) => (deja[id] || 0) < 2); if (i < 0) break; // jamais plus de deux fois la même carte
    const [id] = tirage.splice(i, 1); deja[id] = (deja[id] || 0) + 1; imprevus[cleT(p)] = id;
  }
  const ciel = tirerMeteo(col, hasard); if (ciel) imprevus[cleT(0)] = ciel;
  return { imprevus, raccourcis };
}
function tirerMeteo(col, hasard) {
  const l = METEOS.filter((m) => col.meteo?.includes(m.id)); if (!l.length || hasard() * 100 >= R.METEO.chances) return null;
  const entre = ([a, b]) => a + Math.floor(hasard() * (b - a + 1)); const m = l[entre([0, l.length - 1])]; const debut = entre(R.METEO.debut); return `${m.id}${debut}a${debut + entre(m.duree) - 1}`;
}

// ---------- Joueurs ----------
export const cleTour = (etat) => `p${etat.partie}t${etat.tour}`;
export const listeJoueurs = (salle) => Object.entries(salle?.joueurs || {}).map(([id, j]) => ({ id, ...j })).sort((a, b) => a.arrivee - b.arrivee || (a.id < b.id ? -1 : 1));
export const actifs = (salle) => listeJoueurs(salle).filter((j) => !j.parti);
export function estPresent(salle, id, t) {
  const p = salle?.presence?.[id] || {}; const j = salle?.joueurs?.[id];
  return !!j && (!!j.fantome || !!p.c || t - Math.max(p.vu || 0, j.arrivee || 0) < ABSENCE);
}
export const presents = (salle, t) => actifs(salle).filter((j) => !j.fantome && estPresent(salle, j.id, t));
// L'hôte est le premier arrivé parmi les présents : si son téléphone lâche, le suivant prend le relais ; s'il revient, il retrouve sa place.
export const hote = (salle, t) => (presents(salle, t)[0] || actifs(salle)[0])?.id;
// En course, sur la piste : ceux qui ont pris le départ et ne sont pas partis.
export const enCourse = (salle) => actifs(salle).filter((j) => salle.etat.pilotes?.[j.id]);

// ---------- Ce qu'un pilote peut faire ----------
const borner = (x, min, max) => Math.min(max, Math.max(min, x));
const permise = (allure, limite) => !limite || (limite === 'prudent' ? allure === 'prudent' : !ALLURES[allure].danger);
// Chances sur 100 de sortir de la route.
export function risque(etat, id, voiture, allure) {
  if (allure === 'prudent') return 0;
  const p = etat.pilotes[id]; const t = tronconDe(colDe(etat.col), p.pos);
  const ciel = meteo(etat); const glisse = ciel && !(ciel.toutTerrain && voiture.toutTerrain) ? ciel.risque : 0; // la neige ne fait rien aux 4x4
  const danger = ALLURES[allure].danger ? borner(t.risque + (ALLURES[allure].risque || 0) - (voiture.tenue - 3) * R.TENUE + (GOMMES[voiture.gomme]?.risque || 0) + glisse, ALLURES[allure].plancher || R.RISQUE_MIN, R.RISQUE_MAX) : 0;
  return Math.min(R.RISQUE_MAX, danger + (p.risque || 0));
}
// Chances sur 100 d'avancer d'une case de plus, en Normal et en Attaque.
export const chancesElan = (troncon, voiture) => R.ELAN * (troncon.lance ? voiture.acceleration : voiture.freinage);
export function options(etat, id, voiture) {
  const p = etat.pilotes[id]; const col = colDe(etat.col); const t = tronconDe(col, p.pos); const usure = GOMMES[voiture.gomme]?.usure || {};
  return {
    troncon: t,
    allures: Object.keys(ALLURES).filter((cle) => !ALLURES[cle].sur || ALLURES[cle].sur === t.cle).map((cle) => ({ cle, ...ALLURES[cle], pneus: ALLURES[cle].pneus + (usure[cle] || 0), permise: permise(cle, p.limite), risque: risque(etat, id, voiture, cle) })),
    turbo: { reste: p.turbos || 0, bonus: t.lance ? R.BONUS_TURBO_LANCE : R.BONUS_TURBO },
    raccourci: !!etat.raccourcis?.[cleT(borne(col, numero(p.pos)))] && p.limite !== 'prudent',
    elan: chancesElan(t, voiture) + (etat.police === id ? R.POLICE.elan : 0)
  };
}

// ---------- Un tour de course ----------
const jauge = (x, max) => borner(x, 0, max);
// Joue le tour : `choix` = { id: { allure, turbo } }. Sans choix, la voiture roule en Normal.
export function jouerTour(salle, choix, hasard = alea) {
  const e = salle.etat; const col = colDe(e.col); const arrivee = ligne(col);
  const pilotes = {}; const recit = {}; const vus = { ...e.vus };
  for (const j of listeJoueurs(salle)) {
    const avant = e.pilotes?.[j.id]; if (!avant) continue;
    const p = { ...avant, risque: null, limite: null }; pilotes[j.id] = p; if (j.parti || p.fini) continue; // parti, ou rattrapé par la police
    const voiture = voitureDe(j.voiture); const o = options(e, j.id, voiture); const r = { de: p.pos, vers: p.pos, fin: p.pos }; recit[j.id] = r;
    if (p.stand) { Object.assign(p, { stand: null, pneus: R.PNEUS, essence: R.ESSENCE, stands: (p.stands || 0) + 1 }); r.issue = 'stand'; continue; }

    const c = choix?.[j.id]; r.auto = !c || null; let a = o.allures.find((x) => x.cle === c?.allure && x.permise); let n = 0;
    if (c?.allure === 'raccourci' && o.raccourci) {
      a = R.RACCOURCI; r.allure = 'raccourci'; if (hasard() < a.perdu) r.issue = 'perdu'; else n = a.troncons * R.CASES;
    } else {
      a ||= o.allures.find((x) => x.cle === 'normal' && x.permise) || o.allures[0]; r.allure = a.cle;
      if (c?.turbo && p.turbos > 0) { r.turbo = true; p.turbos -= 1; }
      if (hasard() * 100 < a.risque) { r.issue = 'sortie'; p.sorties = (p.sorties || 0) + 1; }
      else { n = a.avance + (r.turbo ? o.turbo.bonus : 0); if (a.elan && hasard() * 100 < o.elan) { n += 1; r.elan = true; } if (a.turbos) p.turbos = Math.min(R.TURBOS_MAX, p.turbos + a.turbos); }
    }
    p.pneus -= a.pneus; p.essence -= a.essence;
    if (n) {
      r.issue = 'ok'; p.pos = r.vers = r.fin = p.pos + n;
      const la = cleT(borne(col, numero(r.vers))); const id = arriveSur(col, r.de, r.vers) && e.imprevus?.[la];
      if (id) {
        const x = IMPREVU[id]; r.imprevu = id; r.evite = evite(x, r.allure, voiture);
        if (!r.evite) {
          const f = x.effet; p.pos = r.fin = Math.max(0, p.pos + (f.avance || 0));
          p.pneus += f.pneus || 0; p.essence += f.essence || 0; p.turbos = Math.min(R.TURBOS_MAX, p.turbos + (f.turbos || 0));
          if (f.risque) p.risque = f.risque; if (f.limite) p.limite = f.limite;
        }
      }
      if (r.vers < arrivee && deNuit(col, numero(r.vers))) vus[la] = true;
    }
    p.pneus = jauge(p.pneus, R.PNEUS); p.essence = jauge(p.essence, R.ESSENCE);
    if (p.pos >= arrivee) p.fini = e.tour; else if (!p.pneus || !p.essence) p.stand = true;
  }
  return { pilotes: rattraper(salle, pilotes), recit, vus };
}

// ---------- Le mode police ----------
// La police rattrape un fuyard quand elle finit un tour sur son tronçon, ou plus loin que lui : en le doublant, elle lui barre la route. Sa course à lui s'arrête là : `fini` garde le tour, et sa case reste avant la ligne.
// Comme pour un duel, ceux qui se croisent, l'un en montant, l'autre en descendant, ne se touchent pas : ils n'ont pas le même numéro de tronçon.
function rattraper(salle, pilotes) {
  const e = salle.etat; const p = pilotes[e.police]; if (!p || salle.joueurs[e.police]?.parti) return pilotes; const l = { ...pilotes };
  for (const [id, q] of Object.entries(l)) if (id !== e.police && !q.fini && !salle.joueurs[id]?.parti && numero(q.pos) <= numero(p.pos)) l[id] = { ...q, stand: null, fini: e.tour };
  return l;
}
const arrive = (e, id) => !!e.pilotes[id]?.fini && e.pilotes[id].pos >= ligne(colDe(e.col));
export const estAttrape = (e, id) => !!e.police && id !== e.police && !!e.pilotes?.[id]?.fini && !arrive(e, id);
export const fuyards = (salle) => enCourse(salle).filter((j) => j.id !== salle.etat.police && !estAttrape(salle.etat, j.id)); // ceux qui courent encore
// Qui est la police ? Tirée au sort, jamais deux fois de suite la même. Seul contre les fantômes, c'est le joueur une fois sur deux.
function tirerPolice(salle, l, hasard) {
  if (!salle.reglages.police || l.length < 2) return null; const libres = l.filter((j) => j.id !== salle.etat.police); const moi = libres.find((j) => !j.fantome);
  return (salle.solo && moi && libres.length > 1 ? (hasard() < 0.5 ? moi : melanger(libres.filter((j) => j !== moi), hasard)[0]) : melanger(libres, hasard)[0]).id;
}

// ---------- Les duels ----------
// Deux voitures sur le même tronçon à la fin du tour (même si l'une est à l'entrée et l'autre à la sortie), et dans le même sens : duel. Toujours à deux ; s'il y en a une troisième, elle regarde.
// Celle qui monte et celle qui redescend se croisent, sans duel : elles n'ont pas le même numéro de tronçon.
// `fort` tient le mieux la route : il gagne si les deux prennent le même côté. `autre` gagne si les côtés sont différents.
export function trouverDuels(salle, pilotes, hasard = alea) {
  const places = {}; const duels = [];
  for (const j of actifs(salle)) { const p = pilotes[j.id]; if (p && p.pos > 0 && !p.stand && !p.fini && j.id !== salle.etat.police) (places[numero(p.pos)] ||= []).push(j); }
  for (const [lieu, la] of Object.entries(places)) {
    const l = melanger(la, hasard);
    for (let i = 0; i + 1 < l.length; i += 2) {
      const [a, b] = [l[i], l[i + 1]]; const force = (j) => voitureDe(j.voiture).tenue * 100 + pilotes[j.id].pneus;
      const [fort, autre] = force(a) >= force(b) ? [a, b] : [b, a]; duels.push({ lieu: Number(lieu), fort: fort.id, autre: autre.id });
    }
  }
  return duels;
}
export const COTES = ['interieur', 'exterieur'];
export function jouerDuels(salle, cotes, hasard = alea) {
  const { etat } = salle; const pilotes = { ...etat.pilotes };
  const duels = Object.values(etat.duels || {}).map((d) => {
    const cote = (id) => (COTES.includes(cotes?.[id]) ? cotes[id] : COTES[hasard() < 0.5 ? 0 : 1]);
    const f = cote(d.fort); const a = cote(d.autre); const [gagnant, perdant] = f === a ? [d.fort, d.autre] : [d.autre, d.fort];
    pilotes[gagnant] = { ...pilotes[gagnant], duels: (pilotes[gagnant].duels || 0) + 1 };
    pilotes[perdant] = { ...pilotes[perdant], pos: Math.max(0, pilotes[perdant].pos - R.DUEL_RECUL * R.CASES) };
    return { ...d, coteFort: f, coteAutre: a, gagnant };
  });
  return { pilotes: rattraper(salle, pilotes), duels };
}

// ---------- Le déroulement ----------
const phase = (e, nom, horloge, duree, plus) => ({ ...e, phase: nom, debut: horloge, duree, ...plus });
export function nouvelleCourse(salle, horloge, hasard = alea) {
  const e = salle.etat; const col = colDe(salle.reglages.col); const pilotes = {}; const l = actifs(salle); const police = tirerPolice(salle, l, hasard);
  const avance = police ? R.POLICE.avance[Math.min(l.length - 1, R.POLICE.avance.length) - 1] : 0;
  for (const j of l) pilotes[j.id] = { pos: j.id === police ? 0 : avance, pneus: R.PNEUS, essence: R.ESSENCE, turbos: R.TURBOS };
  return { phase: 'choix', partie: e.partie + 1, tour: 1, col: col.id, police, debut: horloge, intro: police ? INTRO_POLICE : INTRO, duree: R.TEMPS_CHOIX * 1000, ...poser(col, hasard), pilotes };
}
const choixSuivant = (e, horloge) => phase(e, 'choix', horloge, R.TEMPS_CHOIX * 1000, { tour: e.tour + 1, intro: 0, duels: null });
export const finChrono = (e) => e.debut + (e.intro || 0) + (e.duree || 0);
const presse = (salle, t) => !salle.solo && t >= finChrono(salle.etat) + GRACE; // en solo, on prend son temps
// La course s'arrête quand une voiture passe la ligne. En mode police, aussi quand il ne reste plus personne à rattraper.
export const courseFinie = (salle) => Object.keys(salle.etat.pilotes || {}).some((id) => arrive(salle.etat, id)) || (!!salle.etat.police && !fuyards(salle).length);

// Qui doit encore choisir ? Un pilote au stand, ou parti, ne choisit pas.
export const doitChoisir = (salle, id) => !!salle.etat.pilotes?.[id] && !salle.etat.pilotes[id].stand && !salle.etat.pilotes[id].fini && !salle.joueurs[id]?.parti;
export const enDuel = (etat, id) => Object.values(etat.duels || {}).find((d) => d.fort === id || d.autre === id);
export function attendus(salle, t) {
  const e = salle.etat; const cle = cleTour(e); const la = presents(salle, t);
  if (e.phase === 'choix') return la.filter((j) => doitChoisir(salle, j.id) && !salle.choix?.[cle]?.[j.id]);
  if (e.phase === 'duel') return la.filter((j) => enDuel(e, j.id) && !salle.cotes?.[cle]?.[j.id]);
  return [];
}

// Ce que la course doit faire toute seule à l'instant t, ou null s'il faut encore attendre.
// Chaque téléphone fait ce calcul ; le premier qui écrit la suite dans la base l'emporte, les autres s'effacent.
export function suivante(salle, t, horloge, hasard = alea) {
  const e = salle.etat; const cle = cleTour(e); const depuis = t - e.debut - (e.intro || 0);
  if (e.phase === 'choix') {
    if (depuis < 0) return null;
    const personne = !presents(salle, t).some((j) => doitChoisir(salle, j.id)); // tout le monde au stand : on laisse le temps de le lire
    if (personne ? depuis < PAUSE : attendus(salle, t).length && !presse(salle, t)) return null;
    return apresChoix(salle, salle.choix?.[cle], horloge, hasard);
  }
  if (e.phase === 'recit') {
    if (depuis < e.duree) return null;
    if (courseFinie(salle)) return phase(e, 'podium', horloge, 0, { duels: null });
    return Object.keys(e.duels || {}).length ? phase(e, 'duel', horloge, R.TEMPS_DUEL * 1000) : choixSuivant(e, horloge);
  }
  if (e.phase === 'duel') {
    if (attendus(salle, t).length && !presse(salle, t)) return null;
    const humain = Object.values(e.duels || {}).some((d) => [d.fort, d.autre].some((id) => !salle.joueurs[id]?.fantome));
    return phase(e, 'verdict', horloge, humain ? VERDICT : VERDICT_FANTOMES, jouerDuels(salle, avecFantomes(salle, salle.cotes?.[cle], () => COTES[hasard() < 0.5 ? 0 : 1]), hasard));
  }
  if (e.phase === 'verdict') return depuis < e.duree ? null : courseFinie(salle) ? phase(e, 'podium', horloge, 0, { duels: null }) : choixSuivant(e, horloge);
  return null;
}
const avecFantomes = (salle, faits, f) => { const c = { ...faits }; for (const j of actifs(salle)) if (j.fantome && !c[j.id]) c[j.id] = f(j); return c; };
function apresChoix(salle, faits, horloge, hasard) {
  const e = salle.etat; const choix = avecFantomes(salle, faits, (j) => (doitChoisir(salle, j.id) ? choisirFantome(e, j.id, j, hasard) : null));
  const { pilotes, recit, vus } = jouerTour(salle, choix, hasard); const suite = { ...e, pilotes, recit, vus };
  const duels = courseFinie({ ...salle, etat: suite }) ? [] : trouverDuels(salle, pilotes, hasard);
  const l = Object.values(recit); const surprises = l.filter((r) => (r.imprevu && !r.evite) || r.issue === 'sortie' || r.issue === 'perdu').length;
  return phase(suite, 'recit', horloge, RECIT + l.length * RECIT_PILOTE + surprises * RECIT_SURPRISE + (meteoArrive(e) ? RECIT_METEO : 0) + (courseFinie({ ...salle, etat: suite }) ? DONUT : 0), { intro: 0, duels });
}
export const retourSalon = (e, horloge) => ({ phase: 'salon', partie: e.partie, tour: 0, col: e.col, police: e.police || null, debut: horloge }); // la police d’avant est retenue : ce sera quelqu’un d’autre

// ---------- Les fantômes ----------
export function choisirFantome(etat, id, joueur, hasard = alea) {
  const o = options(etat, id, voitureDe(joueur.voiture)); const p = etat.pilotes[id]; const T = TEMPERAMENTS[joueur.fantome] || TEMPERAMENTS.malin;
  if (o.raccourci && hasard() * 100 < T.raccourci) return { allure: 'raccourci' };
  if (o.allures.some((a) => a.cle === 'drift' && a.permise && p.pneus > a.pneus) && hasard() * 100 < T.drift) return { allure: 'drift' };
  const reste = ligne(colDe(etat.col)) - p.pos; const de = Object.fromEntries(o.allures.map((a) => [a.cle, a]));
  const humeur = (hasard() - 0.5) * 16; // ils n'attaquent pas toujours au même endroit
  const pneusCourts = p.pneus <= de.attaque.pneus && reste > ALLURES.attaque.avance;
  const allure = de.attaque.permise && !pneusCourts && de.attaque.risque <= T.risque + humeur ? 'attaque' : de.normal.permise && de.normal.risque <= T.risque + humeur + 8 ? 'normal' : 'prudent';
  const turbo = o.turbo.reste > 0 && allure !== 'prudent' && (o.troncon.lance || reste <= 6) && hasard() * 100 < T.turbo;
  return { allure, turbo: turbo || null };
}
export function tirerFantomes(n, voituresPrises, hasard = alea) {
  const l = melanger(FANTOMES_CONNUS, hasard); const choisis = []; const vus = new Set();
  for (const f of l) if (choisis.length < n && !vus.has(f.temperament)) { choisis.push(f); vus.add(f.temperament); }
  for (const f of l) if (choisis.length < n && !choisis.includes(f)) choisis.push(f);
  const prises = voituresPrises.map((v) => voitureDe(v).id); const autos = melanger(VOITURES.map((v) => v.id).filter((v) => !prises.includes(v)), hasard);
  const un = (liste) => melanger(Object.keys(liste), hasard)[0];
  return choisis.map((f, i) => ({ nom: f.nom, fantome: f.temperament, voiture: preparer({ voiture: autos[i % autos.length], gomme: un(GOMMES), reglage: un(REGLAGES) }) }));
}

// ---------- Le classement ----------
// Le plus loin d'abord ; en mode police, les vainqueurs avant les autres, et les fuyards rattrapés en dernier, celui qui a tenu le plus longtemps d'abord. `gagne` : ce pilote a gagné.
// En mode police, les fuyards encore libres gagnent tous dès que l'un d'eux passe la ligne ; la police gagne si elle les a tous rattrapés avant.
// À égalité, au sprint : la meilleure Accélération, puis les jauges les mieux remplies.
export function classement(salle) {
  const e = salle.etat; const l = enCourse(salle).map((j) => ({ ...j, ...e.pilotes[j.id] })); const auto = (j) => voitureDe(j.voiture);
  const chasse = e.police && l.some((j) => j.id === e.police); const evades = chasse && l.some((j) => j.id !== e.police && arrive(e, j.id));
  const camp = (j) => (!chasse ? 0 : estAttrape(e, j.id) ? 1000 - j.fini : j.id === e.police && e.phase === 'podium' && !evades ? -1 : j.id === e.police && evades ? 1 : 0); const ecart = (a, b) => camp(a) - camp(b) || b.pos - a.pos || auto(b).acceleration - auto(a).acceleration || (b.pneus + b.essence) - (a.pneus + a.essence);
  l.sort((a, b) => ecart(a, b) || a.arrivee - b.arrivee);
  l.forEach((j, i) => { j.rang = i && !ecart(l[i - 1], j) ? l[i - 1].rang : i + 1; j.gagne = chasse ? (evades ? camp(j) === 0 : j.id === e.police) : j.rang === 1; });
  return l;
}

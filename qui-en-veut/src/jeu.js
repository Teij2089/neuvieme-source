// Les règles du jeu, sans écran : une partie est un simple objet, chaque fonction rend la partie suivante.
// Un joueur est désigné par sa place dans la liste des prénoms ; une carte, par sa place dans cartes.json.
import CARTES from '../cartes.json';

export { CARTES };
export const MIN_JOUEURS = 3; export const MAX_JOUEURS = 10; export const MAX_PRENOM = 14;
export const MAIN = 5; export const POINTS = 2; export const HOTE = 0; // l'hôte est le premier de la liste
export const MODES = { competition: { nom: 'Compétition', commandes: 10 }, cooperatif: { nom: 'Coopératif', commandes: 6 } };

export function melanger(liste, alea = Math.random) {
  const l = [...liste]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l;
}
const paquet = (type, alea) => melanger(CARTES[type].map((_, i) => i), alea);
const exiger = (p, ...phases) => { if (!phases.includes(p.phase)) throw new Error(`Impossible pendant « ${p.phase} ».`); };
const tous = (p) => p.joueurs.map((_, i) => i);
const remplacer = (l, i, v) => l.map((x, k) => (k === i ? v : x));

// Les prénoms tels qu'ils seront affichés : une case vide devient « Joueur 3 ».
export const prenoms = (saisis) => saisis.map((n, i) => n.replace(/\s+/g, ' ').trim().slice(0, MAX_PRENOM).trim() || `Joueur ${i + 1}`);
// La place du premier prénom déjà pris par un joueur précédent, ou -1.
export function doublon(noms) { const l = noms.map((n) => n.toLocaleLowerCase('fr')); return l.findIndex((n, i) => l.indexOf(n) < i); }

/* ---------- Mise en place ---------- */
export function nouvellePartie(joueurs, { mode = 'competition', alea = Math.random } = {}) {
  if (joueurs.length < MIN_JOUEURS || joueurs.length > MAX_JOUEURS) throw new Error(`Il faut de ${MIN_JOUEURS} à ${MAX_JOUEURS} joueurs.`);
  if (!MODES[mode]) throw new Error('Mode inconnu.');
  const objets = paquet('objets', alea); const n = joueurs.length;
  const p = { joueurs, mode, mains: joueurs.map((_, i) => objets.slice(i * MAIN, (i + 1) * MAIN)), pioche: objets.slice(n * MAIN), ecartes: [], points: joueurs.map(() => 0), equipe: 0, numero: 0, departage: 0, partage: false, commandes: paquet('commandes', alea) };
  return { ...ouvrir(p, tous(p), alea), phase: 'passe-main', tour: 0 };
}

// Révèle une commande. vendeurs : ceux qui peuvent dire « Vendu ! » (tout le monde, sauf pendant un départage).
function ouvrir(p, vendeurs, alea) {
  const reste = p.commandes.length ? p.commandes : paquet('commandes', alea).filter((c) => c !== p.commande);
  return { ...p, commande: reste[0], commandes: reste.slice(1), vendeurs, recus: p.joueurs.map(() => []), refuses: [], echange: null, vente: null, regard: null, info: null, phase: 'commande' };
}

export const voirMain = (p) => { exiger(p, 'passe-main'); return { ...p, phase: 'main' }; };
export const mainVue = (p) => { exiger(p, 'main'); return p.tour + 1 < p.joueurs.length ? { ...p, phase: 'passe-main', tour: p.tour + 1 } : { ...p, phase: 'commande', tour: 0 }; };
export const commencerEchanges = (p) => { exiger(p, 'commande'); return { ...p, phase: 'echanges' }; };

/* ---------- Échanges : toujours un objet contre un objet ---------- */
export function proposer(p, de) { exiger(p, 'echanges'); if (!tous(p).includes(de)) throw new Error('Joueur inconnu.'); return { ...p, phase: 'passe-offre', echange: { de }, info: null }; }
export const ouvrirOffre = (p) => { exiger(p, 'passe-offre'); return { ...p, phase: 'offre' }; };
export function offrir(p, carte, a) {
  exiger(p, 'offre'); const { de } = p.echange;
  if (!p.mains[de].includes(carte)) throw new Error('Cette carte n’est pas dans sa main.');
  if (a === de || !tous(p).includes(a)) throw new Error('Il faut un autre joueur.');
  return { ...p, phase: 'passe-reponse', echange: { de, a, carte } };
}
export const ouvrirReponse = (p) => { exiger(p, 'passe-reponse'); return { ...p, phase: 'reponse' }; };
export const refuser = (p) => { exiger(p, 'reponse'); return { ...p, phase: 'echanges', echange: null, info: { type: 'refus', de: p.echange.de, a: p.echange.a } }; };
export function accepter(p, retour) {
  exiger(p, 'reponse'); const { de, a, carte } = p.echange;
  if (!p.mains[a].includes(retour)) throw new Error('Cette carte n’est pas dans sa main.');
  const troquer = (j, donnee, recue) => p.mains[j].map((c) => (c === donnee ? recue : c));
  // Un objet reçu puis redonné ne compte plus : on ne vend que ce qu'on a encore en main.
  const noter = (j, donnee, recue, venantDe) => [...p.recus[j].filter((r) => r.carte !== donnee), { carte: recue, de: venantDe }];
  return {
    ...p, phase: 'echanges', echange: null, info: { type: 'conclu', de, a },
    mains: remplacer(remplacer(p.mains, de, troquer(de, carte, retour)), a, troquer(a, retour, carte)),
    recus: remplacer(remplacer(p.recus, de, noter(de, carte, retour, a)), a, noter(a, retour, carte, de))
  };
}

/* ---------- « Vendu ! » ---------- */
export const peutVendre = (p, j) => p.vendeurs.includes(j) && !p.refuses.includes(j);
export function vendre(p, j) { exiger(p, 'echanges'); if (!peutVendre(p, j)) throw new Error('Ce joueur ne peut pas vendre pendant cette commande.'); return { ...p, phase: 'passe-vendu', vente: { joueur: j }, info: null }; }
export const ouvrirVente = (p) => { exiger(p, 'passe-vendu'); return { ...p, phase: 'vendu' }; };
export function poser(p, carte) {
  exiger(p, 'vendu'); const recu = p.recus[p.vente.joueur].find((r) => r.carte === carte);
  if (!recu) throw new Error('Cet objet n’a pas été reçu en échange pendant cette commande.');
  return { ...p, phase: 'verdict', vente: { joueur: p.vente.joueur, carte, de: recu.de } };
}
// La décision de l'hôte. Valide ou non, la carte posée est écartée et le joueur pioche.
export function juger(p, valide, alea = Math.random) {
  exiger(p, 'verdict'); const { joueur, carte } = p.vente;
  let { pioche } = p; let ecartes = [...p.ecartes, carte]; if (!pioche.length) { pioche = melanger(ecartes, alea); ecartes = []; }
  const gain = valide ? POINTS : 0; const coop = p.mode === 'cooperatif';
  return {
    ...p, phase: 'passe-pioche', pioche: pioche.slice(1), ecartes, mains: remplacer(p.mains, joueur, p.mains[joueur].map((c) => (c === carte ? pioche[0] : c))), recus: remplacer(p.recus, joueur, p.recus[joueur].filter((r) => r.carte !== carte)),
    points: coop ? p.points : remplacer(p.points, joueur, p.points[joueur] + gain), equipe: coop ? p.equipe + gain : p.equipe, refuses: valide ? p.refuses : [...p.refuses, joueur], vente: { ...p.vente, valide, piochee: pioche[0] }
  };
}
export const voirPioche = (p) => { exiger(p, 'passe-pioche'); return { ...p, phase: 'pioche' }; };
export function piocheVue(p, alea = Math.random) { exiger(p, 'pioche'); return p.vente.valide ? suivante(p, alea) : { ...p, phase: 'echanges', vente: null, info: { type: 'invalide', joueur: p.vente.joueur } }; }
export const personneNeVend = (p, alea = Math.random) => { exiger(p, 'echanges'); return suivante(p, alea); };

const totalCommandes = (p) => MODES[p.mode].commandes;
function suivante(p, alea) { return p.departage || p.numero + 1 >= totalCommandes(p) ? { ...p, phase: 'fin', echange: null, vente: null, info: null } : ouvrir({ ...p, numero: p.numero + 1 }, tous(p), alea); }

/* ---------- Revoir sa main, renoncer ---------- */
export function regarder(p, j) { exiger(p, 'echanges'); if (!tous(p).includes(j)) throw new Error('Joueur inconnu.'); return { ...p, phase: 'passe-regard', regard: j, info: null }; }
export const ouvrirRegard = (p) => { exiger(p, 'passe-regard'); return { ...p, phase: 'regard' }; };
// Retour à la commande sans rien changer : fausse manœuvre, échange abandonné, « Vendu ! » sans objet reçu, main refermée.
export const revenir = (p) => { exiger(p, 'passe-offre', 'offre', 'passe-reponse', 'passe-vendu', 'vendu', 'passe-regard', 'regard'); return { ...p, phase: 'echanges', echange: null, vente: null, regard: null }; };

/* ---------- Fin de partie ---------- */
export const meneurs = (p) => { const m = Math.max(...p.points); return tous(p).filter((i) => p.points[i] === m); };
export const classement = (p) => tous(p).map((id) => ({ id, nom: p.joueurs[id], points: p.points[id], rang: 1 + p.points.filter((x) => x > p.points[id]).length })).sort((a, b) => b.points - a.points || a.id - b.id);
export const egalite = (p) => p.phase === 'fin' && p.mode === 'competition' && !p.partage && meneurs(p).length > 1;
export const terminee = (p) => p.phase === 'fin' && !egalite(p);
// Mêmes règles pour une commande de plus, mais seuls les ex-æquo peuvent vendre. Personne ne vend : l'égalité demeure, on peut recommencer.
export function departager(p, alea = Math.random) { if (!egalite(p)) throw new Error('Il n’y a pas d’égalité.'); return ouvrir({ ...p, departage: p.departage + 1 }, meneurs(p), alea); }
export const partager = (p) => { if (!egalite(p)) throw new Error('Il n’y a pas d’égalité.'); return { ...p, partage: true }; };
export const verdictBoutique = (points) => (points >= 12 ? 'boutique de rêve' : points >= 10 ? 'boutique bien tenue' : 'la boutique doit encore travailler');
export const rejouer = (p, alea = Math.random) => nouvellePartie(p.joueurs, { mode: p.mode, alea });

/* ---------- Reprise après une coupure ---------- */
// Qui doit tenir le téléphone pendant cette phase, ou null si l'écran est pour tout le monde.
export function porteur(p) {
  switch (p.phase) {
    case 'passe-main': case 'main': return p.tour;
    case 'passe-offre': case 'offre': return p.echange.de;
    case 'passe-reponse': case 'reponse': return p.echange.a;
    case 'passe-vendu': case 'vendu': case 'passe-pioche': case 'pioche': return p.vente.joueur;
    case 'passe-regard': case 'regard': return p.regard;
    default: return null;
  }
}
// Une partie reprise ne montre jamais directement un écran secret : on repasse par « Passe le téléphone à… ».
export const reprendre = (p) => (['main', 'offre', 'reponse', 'vendu', 'pioche', 'regard'].includes(p.phase) ? { ...p, phase: `passe-${p.phase}` } : p);
// Ce qui a été relu dans la mémoire du téléphone est-il bien une partie, avec ses 60 objets ?
export function valable(p) {
  try {
    const n = p.joueurs.length; const cartes = [...p.mains.flat(), ...p.pioche, ...p.ecartes];
    return n >= MIN_JOUEURS && n <= MAX_JOUEURS && !!MODES[p.mode] && p.points.length === n && p.recus.length === n && p.mains.length === n && p.mains.every((m) => m.length === MAIN)
      && cartes.length === CARTES.objets.length && new Set(cartes).size === cartes.length && cartes.every((c) => c in CARTES.objets) && p.commande in CARTES.commandes && typeof p.phase === 'string' && porteur(p) !== undefined;
  } catch { return false; }
}

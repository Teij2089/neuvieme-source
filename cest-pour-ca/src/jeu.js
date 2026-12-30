// Les règles du jeu, sans écran : une partie est un simple objet, chaque fonction rend la partie suivante.
// Un joueur est désigné par sa place dans la liste des prénoms.
import CARTES from '../cartes.json';

export { CARTES };
export const MIN_JOUEURS = 3; export const MAX_JOUEURS = 10; export const MANCHES = 5; export const JETONS = 2; export const SECONDES = 30;
export const MAX_PRENOM = 14;

export function melanger(liste, alea = Math.random) {
  const l = [...liste]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l;
}
const paquet = (type, alea) => melanger(CARTES[type].map((_, i) => i), alea);
// Tire n cartes. Le paquet n'est remélangé que s'il est épuisé : cinq manches à dix joueurs et un départage n'y suffisent pas.
function tirer(pioche, type, n, alea) { const p = pioche.length >= n ? pioche : [...pioche, ...paquet(type, alea).filter((c) => !pioche.includes(c))]; return [p.slice(0, n), p.slice(n)]; }

// Les prénoms tels qu'ils seront affichés : une case vide devient « Joueur 3 ».
export const prenoms = (saisis) => saisis.map((n, i) => n.replace(/\s+/g, ' ').trim().slice(0, MAX_PRENOM).trim() || `Joueur ${i + 1}`);
// La place du premier prénom déjà pris par un joueur précédent, ou -1.
export function doublon(noms) { const l = noms.map((n) => n.toLocaleLowerCase('fr')); return l.findIndex((n, i) => l.indexOf(n) < i); }

export function nouvellePartie(joueurs, { chef = 0, alea = Math.random } = {}) {
  if (joueurs.length < MIN_JOUEURS || joueurs.length > MAX_JOUEURS) throw new Error(`Il faut de ${MIN_JOUEURS} à ${MAX_JOUEURS} joueurs.`);
  const tous = joueurs.map((_, i) => i);
  return ouvrir({ joueurs, points: tous.map(() => 0), manche: 0, departage: 0, chef: chef % joueurs.length, situations: paquet('situations', alea), pioche: paquet('detours', alea) }, tous, alea);
}

// Le tour de table commence toujours par le chef.
const tourDeTable = (p) => p.joueurs.map((_, i) => (p.chef + i) % p.joueurs.length);

function ouvrir(p, enJeu, alea) {
  const [[situation], situations] = tirer(p.situations, 'situations', 1, alea); const [mains, pioche] = tirer(p.pioche, 'detours', enJeu.length, alea);
  return { ...p, situation, situations, pioche, enJeu, ordre: tourDeTable(p).filter((i) => enJeu.includes(i)), detours: Object.fromEntries(enJeu.map((j, i) => [j, mains[i]])), votes: {}, gains: p.joueurs.map(() => 0), tour: 0, fin: null, phase: 'situation' };
}

const exiger = (p, ...phases) => { if (!phases.includes(p.phase)) throw new Error(`Impossible pendant « ${p.phase} ».`); };
export const votants = (p) => tourDeTable(p);
export const joueurActuel = (p) => (p.phase === 'passe-vote' || p.phase === 'vote' ? votants(p) : p.ordre)[p.tour];
export const candidats = (p, votant) => p.ordre.filter((j) => j !== votant);

export const distribuer = (p) => { exiger(p, 'situation'); return { ...p, phase: 'passe-detour', tour: 0, fin: null }; };
export const voirDetour = (p) => { exiger(p, 'passe-detour'); return { ...p, phase: 'detour' }; };
export const demarrerMinuteur = (p, maintenant) => { exiger(p, 'detour'); return p.fin ? p : { ...p, fin: maintenant + SECONDES * 1000 }; };
export const cacherDetour = (p) => { exiger(p, 'detour'); return p.tour + 1 < p.ordre.length ? { ...p, phase: 'passe-detour', tour: p.tour + 1, fin: null } : { ...p, phase: 'lecture', tour: 0, fin: null }; };
export const passerAuVote = (p) => { exiger(p, 'lecture'); return { ...p, phase: 'passe-vote', tour: 0 }; };
export const ouvrirVote = (p) => { exiger(p, 'passe-vote'); return { ...p, phase: 'vote' }; };

// choix : les joueurs qui reçoivent les jetons, un par jeton. Deux fois le même est permis, soi-même jamais.
export function voter(p, choix) {
  exiger(p, 'vote'); const votant = joueurActuel(p); const permis = candidats(p, votant);
  if (choix.length !== JETONS) throw new Error(`Il faut donner ses ${JETONS} jetons.`);
  if (choix.some((c) => !permis.includes(c))) throw new Error('Ce vote n’est pas permis.');
  const votes = { ...p.votes, [votant]: choix };
  if (p.tour + 1 < p.joueurs.length) return { ...p, votes, phase: 'passe-vote', tour: p.tour + 1 };
  const gains = p.joueurs.map((_, j) => Object.values(votes).flat().filter((c) => c === j).length);
  const q = { ...p, votes, gains, points: p.points.map((n, j) => n + gains[j]), tour: 0 };
  return { ...q, phase: q.manche + 1 < MANCHES ? 'scores' : 'fin' };
}

export const meneurs = (p) => { const m = Math.max(...p.points); return p.joueurs.map((_, i) => i).filter((i) => p.points[i] === m); };
export function classement(p) {
  const l = p.joueurs.map((nom, id) => ({ id, nom, points: p.points[id], gain: p.gains[id], rang: 1 + p.points.filter((x) => x > p.points[id]).length }));
  return l.sort((a, b) => b.points - a.points || a.id - b.id);
}

export const chefSuivant = (p, parmi = p.joueurs.map((_, i) => i)) => { let c = p.chef; do c = (c + 1) % p.joueurs.length; while (!parmi.includes(c)); return c; };
export const mancheSuivante = (p, alea = Math.random) => { exiger(p, 'scores'); return ouvrir({ ...p, manche: p.manche + 1, chef: chefSuivant(p) }, p.joueurs.map((_, i) => i), alea); };
// Le départage : seuls les ex-æquo inventent et reçoivent des points, tout le monde vote. Le chef est pris parmi eux, puisqu'il parle en premier.
export function departager(p, alea = Math.random) {
  exiger(p, 'fin'); const m = meneurs(p); if (m.length < 2) throw new Error('Il n’y a pas d’égalité.');
  return ouvrir({ ...p, departage: p.departage + 1, chef: chefSuivant(p, m) }, m, alea);
}
export const garderEgalite = (p) => { exiger(p, 'fin'); return { ...p, partage: true }; };
export const rejouer = (p, alea = Math.random) => nouvellePartie(p.joueurs, { chef: chefSuivant(p), alea });

// Une partie reprise après une coupure ne montre jamais directement un écran secret : on repasse par « Passe le téléphone à… ».
export const reprendre = (p) => ({ ...p, phase: { detour: 'passe-detour', vote: 'passe-vote' }[p.phase] || p.phase });
// Ce qui a été relu dans la mémoire du téléphone est-il bien une partie ?
export const valable = (p) => !!p && Array.isArray(p.joueurs) && p.joueurs.length >= MIN_JOUEURS && Array.isArray(p.points) && p.points.length === p.joueurs.length && Array.isArray(p.ordre) && !!CARTES.situations[p.situation] && typeof p.phase === 'string';

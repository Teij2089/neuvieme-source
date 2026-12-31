// « À tour de rôle » joué à l'écran, du premier appel au film final, avec les mêmes gestes que le pilote (pilote.mjs).
// Avant de charger ce fichier : process.env.NS3D_EP = 'a-tour-de-role'. « p.flat » : la même partie sur un téléphone sans 3D, en listes.
import { C, assert, go, hash, text, flags, solved, clean } from './helpers.mjs';
import * as P from './pilote.mjs';
import { lampe } from './dos.mjs'; // la fouille à la lampe d'un passage étroit : la même que dans le conduit

const X = C.ext;
const enigmes = async (p, l) => { for (const z of l) await solved(p, z); for (const z of l) { await go(p, '#/z/' + z); await clean(p, 'énigme ' + z); } };
const labo = (p, act) => P.lab(p, X.lab.filter((l) => l.act === act).map((l) => l.item));
const appels = async (p, l) => { for (const id of l) await P.dial(p, id); };

// ---------- Acte I : le haut de la tour, la lanterne, le rôle de 1384 ----------
export async function acte1(p) {
  await P.desk(p); await P.readPieces(p, 1); assert.match(await text(p, '#actbadge'), /Acte I/); await P.tools(p, 'Il y a une fenêtre de trop, à 21 h 43 (A08).');
  // La cave : seul le Chef d'équipe signe l'entrée. Seul, on a les quatre rôles : elle s'ouvre.
  await P.wiretap(p, 0); await P.visit(p, 1); await flags(p, ['flamme_penchee', 'poste_essai']); await P.observe(p, 'tour'); await P.doctor(p); for (const o of ['lanterne', 'rouleau']) await P.object(p, o);
  await labo(p, 1); await appels(p, ['chapelle', 'aliette', 'brule']); await flags(p, ['chapelle_soupe', 'aliette_repondeur', 'brule_duval']);
  await P.interview(p, 1); await P.mistake(p, 'compte'); await enigmes(p, ['compte', 'lame', 'bougie']); await P.porte(p, 'acte2', 2);
}

// ---------- Acte II : le second escalier, l'armure, la photo du rempart ----------
export async function acte2(p) {
  await P.journal(p, 2); await P.report(p); await P.readPieces(p, 2); await P.wiretap(p, 1);
  if (p.flat) await P.observe(p, 'passage'); else await lampe(p, 'passage'); await P.interview(p, 2);
  // Le rempart reste fermé tant que la photo n'a pas parlé ; ensuite, on refait la photo sur la maquette.
  await go(p, '#/scene/rempart'); assert.equal(await hash(p), '#/place/rempart'); await solved(p, 'photo'); await P.frame(p, 'rempart'); await P.visit(p, 2); await flags(p, ['boite_allumettes', 'lit_chapelle', 'berthe_refus']);
  for (const o of ['heaume', 'gantelet', 'panneau']) await P.object(p, o); await labo(p, 2);
  await appels(p, ['violette', 'melanie']); await flags(p, ['violette_genou', 'melanie_dos']);
  await P.curtain(p); await P.confront(p, 'dagues'); await P.confront(p, 'mur'); await P.decipher(p); await P.compare(p); await enigmes(p, ['gambison', 'chevaliers']); await P.interview(p, 2);
  // La roulotte est fermée, et le restera jusqu'à la bonne réponse de l'acte III.
  await go(p, '#/place/roulotte'); assert.match(await text(p), /une raison écrite/); await P.porte(p, 'acte3', 3);
}

// ---------- Acte III : la vraie dague, l'alibi qu'on éteint, la roulotte ----------
export async function acte3(p) {
  await P.journal(p, 3); await P.readPieces(p, 3); await P.wiretap(p, 2); await P.bank(p); await appels(p, ['coste', 'odile', 'prepaye']); await flags(p, ['coste_verre', 'odile_marches', 'prepaye_sonne']);
  await go(p, '#/place/roulotte'); assert.match(await text(p), /🔒/); await enigmes(p, ['regie', 'armure', 'avances']); await P.interview(p, 3); await P.visit(p, 3); await flags(p, ['premier_rayon', 'curseur_tache', 'voiture_grise', 'perron_traits']);
  await P.search(p, 'roulotte'); for (const o of ['dague', 'copie', 'besace']) await P.object(p, o); await labo(p, 3); await P.sequence(p); await P.interview(p, 3); await P.confront(p, 'armure');
  await P.floors(p); await P.timeline(p); await P.replay(p, 'cour'); await P.walk(p, [['come', 'double'], '21:44', ['come', 'chartrier'], ['tristan', 'secours'], '21:52', ['come', 'regie'], ['tristan', 'gardes']], /Impossible\. De la volière à la salle des gardes, il faut quatre minutes/);
  await P.crack(p); await P.complet(p);
}
export const finale = (p) => P.finale(p, 'amaury');
export { lampe };

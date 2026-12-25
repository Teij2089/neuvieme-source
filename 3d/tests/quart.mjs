// « Un quart de tour » joué à l'écran, du premier appel au film final, avec les mêmes gestes que le pilote (pilote.mjs).
// Avant de charger ce fichier : process.env.NS3D_EP = 'un-quart-de-tour'. « p.flat » : la même partie sur un téléphone sans 3D, en listes.
import { C, assert, go, hash, text, flag, flags, solved, clean } from './helpers.mjs';
import * as P from './pilote.mjs';

const X = C.ext;
const enigmes = async (p, l) => { for (const z of l) await solved(p, z); for (const z of l) { await go(p, '#/z/' + z); await clean(p, 'énigme ' + z); } };

// ---------- Acte I : la coursive, le casque, la chaussure ----------
export async function acte1(p) {
  await P.desk(p); await P.readPieces(p, 1); assert.match(await text(p, '#actbadge'), /Acte I/); await P.tools(p, 'La plaque 17 ne sonne pas juste (A08).');
  // Salle des machines : seul le Chef d'équipe signe l'entrée. Seul, on a les quatre rôles : elle s'ouvre.
  await P.wiretap(p, 0); await P.visit(p, 1); await flags(p, ['machines_groupe']); await P.observe(p, 'coursive'); await P.object(p, 'casque'); await P.doctor(p); await P.object(p, 'chaussure');
  await P.lab(p, X.lab.filter((l) => l.act === 1).map((l) => l.item)); for (const id of ['atelier', 'abel', 'cordonnier', 'pilote', 'ange']) await P.dial(p, id); await flags(p, ['atelier_sonne', 'abel_repondeur', 'cordonnier_dit', 'pilote_dit', 'ange_dit']);
  await P.interview(p, 1); await P.mistake(p, 'ronde'); await enigmes(p, ['ronde', 'sol', 'hauteur']); await P.porte(p, 'acte2', 2);
}

// ---------- Acte II : le dessous, la vraie plaque, la photo de la grue ----------
export async function acte2(p) {
  await P.journal(p, 2); await P.report(p); await P.readPieces(p, 2); await P.wiretap(p, 1);
  if (p.flat) await P.observe(p, 'dessous'); else await P.torch(p, 'dessous'); for (const o of ['plaque17', 'attache']) await P.object(p, o); await P.lab(p, X.lab.filter((l) => l.act === 2).map((l) => l.item));
  await P.dial(p, 'marzin'); await P.dial(p, 'lestienne'); await flags(p, ['marzin_dit', 'lestienne_sabots']);
  // La cabine de la grue reste fermée tant que la photo n'a pas parlé ; ensuite, on refait la photo sur la maquette.
  await go(p, '#/scene/grive'); assert.equal(await hash(p), '#/place/grue'); await solved(p, 'photo'); await P.frame(p, 'grive'); await P.interview(p, 2); await P.visit(p, 2); await flags(p, ['grive_miette', 'forage_crayon', 'dagny_fer']);
  await P.curtain(p); await P.confront(p, 'gobelets'); await P.confront(p, 'fauteuils'); await P.decipher(p); await P.compare(p); await enigmes(p, ['fausse', 'quart']); await P.interview(p, 2);
  // L'hélisurface est fermée, et le restera jusqu'à la bonne réponse de l'acte III.
  await go(p, '#/place/helisurface'); assert.match(await text(p), /Fermée depuis 2.h/); await P.porte(p, 'acte3', 3);
}

// ---------- Acte III : l'atelier, le harnais, la perche, le compteur ----------
export async function acte3(p) {
  await P.journal(p, 3); await P.readPieces(p, 3); await P.wiretap(p, 2); await P.bank(p); await P.dial(p, 'mariepaule'); await P.dial(p, 'prigent'); await P.dial(p, 'radio'); await flags(p, ['mariepaule_dit', 'prigent_traverse', 'katell_sel']);
  await P.search(p, 'atelier'); await enigmes(p, ['service', 'noir', 'compteur']); assert.equal(await flag(p, 'harnais_xl'), false); await P.visit(p, 3); await flags(p, ['armoire_ouverte', 'cle_essayee', 'pont_geste', 'helisurface_valise']);
  for (const o of ['harnais', 'perche', 'compteur']) await P.object(p, o); await P.lab(p, X.lab.filter((l) => l.act === 3).map((l) => l.item)); await P.sequence(p); await P.interview(p, 3); await P.confront(p, 'octobre');
  await P.floors(p); await P.timeline(p); await P.replay(p, 'atelier'); await P.walk(p, ['22:31', ['celian', 'borne3'], '22:52', ['blaise', 'coursive'], '22:57', ['blaise', 'atelier'], ['celian', 'coursive'], '23:04', ['blaise', 'pont']], /Impossible\. Il faut cinq minutes, en courant/);
  await P.crack(p); await P.complet(p);
}
export const finale = (p) => P.finale(p, 'celian');

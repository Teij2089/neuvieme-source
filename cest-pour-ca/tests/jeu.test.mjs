// Les cartes et les règles, sans écran.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

// jeu.js importe cartes.json : on le passe par esbuild, comme pour le site.
const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cest-pour-ca-')); await esbuild.build({ entryPoints: [fileURLToPath(new URL('../src/jeu.js', import.meta.url))], bundle: true, format: 'esm', outfile: path.join(d, 'jeu.mjs') });
const J = await import(pathToFileURL(path.join(d, 'jeu.mjs'))); fs.rmSync(d, { recursive: true });
const noms = (n) => Array.from({ length: n }, (_, i) => `J${i}`);
const preparer = (p) => { p = J.distribuer(p); while (p.phase === 'passe-detour') p = J.cacherDetour(J.demarrerMinuteur(J.voirDetour(p), 1000)); return J.passerAuVote(p); };
const voterTous = (p, choisir) => { while (p.phase === 'passe-vote') { p = J.ouvrirVote(p); const v = J.joueurActuel(p); p = J.voter(p, choisir(v, J.candidats(p, v))); } return p; };
const deux = (_, c) => [c[0], c[0]]; const hasard = (_, c) => [0, 0].map(() => c[Math.floor(Math.random() * c.length)]);

test('les 40 situations et les 60 détours sont ceux d’Anthony, au caractère près', () => {
  const { situations, detours } = J.CARTES; assert.equal(situations.length, 40); assert.equal(detours.length, 60); assert.equal(new Set(situations).size, 40); assert.equal(new Set(detours).size, 60);
  assert.equal(crypto.createHash('sha256').update(JSON.stringify([situations, detours])).digest('hex'), 'd2222f217ccb537e056ea64c765f2c923097311d706058d6a12d7e613179a15a', 'cartes modifiées : si c’est voulu, mettre à jour cette empreinte');
});
test('de 3 à 10 joueurs : cinq manches, aucune carte répétée, tous les jetons comptés', () => {
  for (let n = 3; n <= 10; n++) {
    let p = J.nouvellePartie(noms(n)); const situations = []; const detours = []; const chefs = [];
    for (let m = 0; m < 5; m++) {
      situations.push(p.situation); detours.push(...Object.values(p.detours)); chefs.push(p.chef); assert.equal(p.manche, m); assert.equal(p.ordre[0], p.chef, 'le chef parle en premier'); assert.deepEqual([...p.ordre].sort((a, b) => a - b), noms(n).map((_, i) => i));
      p = voterTous(preparer(p), hasard); assert.equal(p.points.reduce((a, b) => a + b), 2 * n * (m + 1)); assert.equal(p.phase, m < 4 ? 'scores' : 'fin'); if (m < 4) p = J.mancheSuivante(p);
    }
    assert.equal(new Set(situations).size, 5); assert.equal(new Set(detours).size, 5 * n); assert.deepEqual(chefs, [0, 1, 2, 3, 4].map((i) => i % n));
  }
  assert.throws(() => J.nouvellePartie(noms(2))); assert.throws(() => J.nouvellePartie(noms(11)));
});
test('le vote : deux jetons, au même ou à deux joueurs, jamais à soi', () => {
  let p = J.ouvrirVote(preparer(J.nouvellePartie(noms(4)))); const v = J.joueurActuel(p); assert.ok(!J.candidats(p, v).includes(v));
  assert.throws(() => J.voter(p, [v, 1])); assert.throws(() => J.voter(p, [1])); assert.throws(() => J.voter(p, [1, 2, 3])); assert.throws(() => J.voter(p, [1, 9]));
  p = J.voter(p, [1, 1]); p = J.voter(J.ouvrirVote(p), [2, 3]); p = J.voter(J.ouvrirVote(p), [1, 0]); p = J.voter(J.ouvrirVote(p), [1, 2]); assert.deepEqual(p.points, [1, 4, 2, 1]); assert.deepEqual(J.classement(p).map((l) => [l.id, l.rang]), [[1, 1], [2, 2], [0, 3], [3, 3]]);
});
test('le départage : seuls les ex-æquo jouent et marquent, tout le monde vote, autant de fois qu’il faut', () => {
  let p = { ...J.nouvellePartie(noms(5)), manche: 4 }; p = voterTous(preparer(p), hasard); p = { ...p, points: [7, 3, 9, 1, 9] }; assert.deepEqual(J.meneurs(p), [2, 4]); assert.throws(() => J.departager({ ...p, points: [7, 3, 9, 1, 8] }));
  const avant = p.situation; p = J.departager(p); assert.notEqual(p.situation, avant); assert.deepEqual([...p.ordre].sort(), [2, 4]); assert.equal(p.ordre[0], p.chef); assert.deepEqual(Object.keys(p.detours).sort(), ['2', '4']);
  const gagnant = voterTous(preparer(p), (v, c) => { assert.ok(c.every((x) => [2, 4].includes(x) && x !== v)); return v === 2 ? [4, 4] : [2, 2]; }); assert.deepEqual(gagnant.points, [7, 3, 17, 1, 11]); assert.equal(gagnant.phase, 'fin'); assert.deepEqual(J.meneurs(gagnant), [2]);
  let encore = voterTous(preparer(p), (v, c) => (c.length > 1 ? c : [c[0], c[0]])); assert.equal(J.meneurs(encore).length, 2); encore = J.departager(encore); assert.equal(encore.departage, 2);
  let dix = { ...J.nouvellePartie(noms(10)), manche: 4 }; for (let i = 0; i < 60; i++) { dix = voterTous(preparer(dix), hasard); dix = J.departager({ ...dix, points: dix.points.map(() => 5) }); assert.equal(new Set(Object.values(dix.detours)).size, 10); assert.ok(J.CARTES.situations[dix.situation]); } // même sans fin, les cartes ne manquent jamais
  assert.equal(J.garderEgalite({ ...p, phase: 'fin' }).partage, true);
});
test('le minuteur ne se relance pas, et une reprise ne montre jamais un écran secret', () => {
  let p = J.voirDetour(J.distribuer(J.nouvellePartie(noms(3)))); p = J.demarrerMinuteur(p, 1000); assert.equal(p.fin, 31000); assert.equal(J.demarrerMinuteur(p, 9000).fin, 31000);
  const r = J.reprendre(p); assert.equal(r.phase, 'passe-detour'); assert.equal(J.voirDetour(r).fin, 31000); assert.equal(J.reprendre({ ...p, phase: 'vote' }).phase, 'passe-vote'); assert.equal(J.reprendre({ ...p, phase: 'lecture' }).phase, 'lecture');
  assert.ok(J.valable(JSON.parse(JSON.stringify(p)))); for (const x of [null, {}, 3, { joueurs: [] }]) assert.ok(!J.valable(x));
});
test('les prénoms : cases vides, doublons, longueur', () => {
  assert.deepEqual(J.prenoms([' Léa ', '', 'Jean   Paul']), ['Léa', 'Joueur 2', 'Jean Paul']); assert.equal(J.doublon(['Léa', 'Tom', 'léa']), 2); assert.equal(J.doublon(['Léa', 'Tom', 'Zoé']), -1);
});
test('rejouer : mêmes joueurs, points à zéro, le rôle de chef continue de tourner', () => { const p = J.rejouer({ ...J.nouvellePartie(noms(6)), chef: 4 }); assert.equal(p.chef, 5); assert.deepEqual(p.points, [0, 0, 0, 0, 0, 0]); assert.equal(p.manche, 0); });

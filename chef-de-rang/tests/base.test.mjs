// La base de données : ce que les règles de sécurité laissent faire, et la vie d'une salle. Sans navigateur, sur l'émulateur officiel.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { COMPLETES, reunir } from '../outils/regles.mjs';
import * as B from '../src/base.js';
import * as J from '../src/jeu.js';
import { ESPACE, lancerEmulateur } from './emulateur.mjs';

const TS = { '.sv': 'timestamp' }; const attendre = (ms) => new Promise((r) => setTimeout(r, ms)); const ids = Array.from({ length: 10 }, (_, i) => 'j' + String.fromCharCode(97 + i).repeat(7)); const [L, T] = ids; const S = 'chefderang/salles/BCDF';
const E = await lancerEmulateur(); test.after(() => E.arreter());
const oui = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.equal(r.statut, 200, `${m} ${c} devrait passer : ${JSON.stringify(r.corps)} ${JSON.stringify(v)}`); return r.corps; };
const non = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.ok(r.statut === 401 || r.statut === 403, `${m} ${c} devrait être refusé : ${r.statut}`); };
const joueur = (nom, couleur) => ({ nom, couleur, arrivee: TS });
const salle = () => ({ cree: TS, expire: Date.now() + 7.2e6, etat: { phase: 'salon', partie: 0, manche: 0, coup: 0, debut: TS }, joueurs: { [L]: joueur('Léa', 0), [T]: joueur('Tom', 1) } });
const ouvrir = (code = 'BCDF') => E.joueur('PATCH', 'chefderang', { [`salles/${code}`]: salle(), [`activite/${code}`]: Date.now() + 7.2e6 });

test('règles : seul chefderang/ s’ouvre, et on ne peut pas y lister les salles', async () => {
  await E.vider(); await E.ecrire('courses', { secret: 1 }); await oui('GET', 'chefderang/ouvert');
  for (const c of ['', 'courses', 'chefderang', 'chefderang/salles', 'chefderang/activite']) await non('GET', c);
  await non('PUT', 'courses/x', 1); await non('PUT', 'chefderang/autre', 1); await non('DELETE', ''); await non('DELETE', 'chefderang');
});
test('règles : une salle se crée, ne s’écrase pas, ne se supprime que périmée ou vide', async () => {
  await E.vider(); assert.equal((await ouvrir()).statut, 200); assert.notEqual((await ouvrir()).statut, 200); assert.notEqual((await ouvrir('AEIO')).statut, 200); await non('DELETE', S);
  await oui('PATCH', 'chefderang', { 'salles/BCDF/expire': Date.now() - 5000, 'activite/BCDF': Date.now() - 5000 }); await oui('PATCH', 'chefderang', { 'salles/BCDF': null, 'activite/BCDF': null }); assert.equal(await E.lire('chefderang'), null);
  for (const [c, v] of [['/joueurs/' + L, joueur('Léa', 0)], ['/jeune', L], ['/etat', salle().etat]]) await non('PUT', S + c, v);
});
test('règles : les joueurs et la partie ont une forme imposée', async () => {
  await E.vider(); await ouvrir(); await non('PUT', S + '/joueurs/pirate', joueur('X', 1)); await non('PUT', S + '/joueurs/jccccccc', { ...joueur('X', 1), admin: true }); await oui('PUT', S + '/jeune', L); await non('PUT', S + '/jeune', 'moi');
  const e = J.reveler(J.nouvellePartie(ids, L, 1, TS), TS); await oui('PUT', S + '/etat', J.ranger(e));
  for (const plus of [{ phase: 'triche' }, { pioche: 'I01 X02' }, { pioche: 'I01,I02' }, { chef: 'moi' }, { sens: 'diagonale' }, { bonus: 1 }, { debut: Date.now() + 1e6 }, { coup: -1 }, { places: { [L]: { menu: 'I01', points: 0, servis: 0 } } }, { places: { [L]: { menu: 'M01', points: 0, servis: 0, triche: 1 } } }]) await non('PUT', S + '/etat', { ...J.ranger(e), ...plus });
});
test('règles : une partie entière à dix joueurs passe, coup par coup', async () => {
  await E.vider(); await ouvrir(); let e = J.nouvellePartie(ids, L, 1, TS); let n = 0;
  for (; e.phase !== 'podium'; n++) { await oui('PUT', S + '/etat', J.ranger(e)); assert.deepEqual({ ...J.relire(await E.lire(S + '/etat')), debut: 0 }, { ...e, debut: 0 }); e = J.jouerPour(e, TS); }
  await oui('PUT', S + '/etat', J.ranger(e)); assert.ok(n > 20);
});
test('le fichier à coller dans la console réunit les règles des quatre jeux, et l’émulateur l’accepte', async () => {
  assert.equal(fs.readFileSync(COMPLETES, 'utf8'), reunir(), 'une des quatre règles a changé : npm run regles'); await E.regler(reunir()); for (const c of ['motbidon', 'touge', 'chefderang', 'verdict']) await oui('GET', c + '/ouvert'); await non('GET', 'courses/ouvert');
});

test('une salle, de la création à la fermeture', { timeout: 20000 }, async (t) => { t.after(() => B.fermerBase());
  await E.vider(); await B.ouvrirBase(`http://127.0.0.1:${E.port}?ns=${ESPACE}`); const { code, id } = await B.creerSalle('Léa', 0); let s; const stop = B.suivreSalle(code, (x) => { s = x; }); const arreter = B.seSignaler(code, id);
  await attendre(300); const id2 = await B.rejoindre(code, s, { nom: 'Tom', couleur: 0 }); const id3 = await B.rejoindre(code, s, { nom: 'Zoé', couleur: 2 }); await attendre(200); assert.equal(s.joueurs[id2].couleur, 1, 'couleur prise : la suivante'); await assert.rejects(B.rejoindre(code, s, { nom: ' léa ', couleur: 3 }), { code: 'pseudo' });
  await B.designer(code, id2); await attendre(100); assert.equal(s.jeune, id2); const depart = s.etat;
  const essais = await Promise.all([1, 2, 3].map(() => B.avancer(code, depart, J.nouvellePartie([id, id2, id3], id2, 1, B.HORLOGE)))); assert.equal(essais.filter(Boolean).length, 1, 'trois départs en même temps : un seul compte'); await attendre(100); assert.equal(s.etat.chef, id2);
  await B.avancer(code, s.etat, J.reveler(s.etat, B.HORLOGE)); await attendre(100); await B.avancer(code, s.etat, J.choisirSens(s.etat, 'horaire', B.HORLOGE)); await attendre(100);
  const e = s.etat; const doubles = await Promise.all([0, 1].map((i) => B.avancer(code, e, J.prendre(e, id2, e.marche[i], B.HORLOGE)))); assert.equal(doubles.filter(Boolean).length, 1, 'un double tap ne prend qu’une carte'); await attendre(100); assert.equal(s.etat.places[id2].garde.length, 1);
  await arreter(); await B.quitter(code, id, s); await attendre(100); assert.equal(s.joueurs[id].parti, true); assert.equal(await B.rejoindre(code, s, { nom: 'LEA', couleur: 5 }), id, 'revenir avec le même pseudo rend la place'); await attendre(100);
  for (const x of [id, id2, id3]) { await B.quitter(code, x, s); await attendre(100); } assert.equal(await E.lire('chefderang/salles'), null, 'le dernier parti ferme la salle'); stop();
});

// La base de données : ce que les règles de sécurité laissent faire, et la vie d'une salle. Sans navigateur, sur l'émulateur officiel.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { COMPLETES, reunir } from '../../chef-de-rang/outils/regles.mjs';
import * as B from '../src/base.js';
import * as J from '../src/jeu.js';
import { ESPACE, lancerEmulateur } from './emulateur.mjs';

const TS = { '.sv': 'timestamp' }; const attendre = (ms) => new Promise((r) => setTimeout(r, ms)); const ids = Array.from({ length: 10 }, (_, i) => 'j' + String.fromCharCode(97 + i).repeat(7)); const [L, T] = ids; const S = 'verdict/salles/BCDF';
const E = await lancerEmulateur(); test.after(() => E.arreter());
const oui = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.equal(r.statut, 200, `${m} ${c} devrait passer : ${JSON.stringify(r.corps)} ${JSON.stringify(v)}`); return r.corps; };
const non = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.ok(r.statut === 401 || r.statut === 403, `${m} ${c} devrait être refusé : ${r.statut} ${JSON.stringify(v)}`); };
const joueur = (nom, couleur) => ({ nom, couleur, arrivee: TS }); const SALON = { phase: 'salon', partie: 0, manche: 0, coup: 0, debut: TS };
const salle = (plus = {}) => ({ cree: TS, expire: Date.now() + 7.2e6, reglages: { manches: 5 }, etat: SALON, joueurs: { [L]: joueur('Léa', 0), [T]: joueur('Tom', 1) }, ...plus });
const ouvrir = (code = 'BCDF', plus) => E.joueur('PATCH', 'verdict', { [`salles/${code}`]: salle(plus), [`activite/${code}`]: Date.now() + 7.2e6 });

test('règles : seul verdict/ s’ouvre, et on ne peut pas y lister les salles', async () => {
  await E.vider(); await E.ecrire('courses', { secret: 1 }); await oui('GET', 'verdict/ouvert');
  for (const c of ['', 'courses', 'verdict', 'verdict/salles', 'verdict/activite', 'motbidon/ouvert', 'chefderang/ouvert']) await non('GET', c);
  await non('PUT', 'courses/x', 1); await non('PUT', 'verdict/autre', 1); await non('PUT', 'motbidon/salles/BCDF', salle()); await non('DELETE', ''); await non('DELETE', 'verdict');
});
test('règles : une salle se crée, ne s’écrase pas, ne se supprime que périmée ou vide', async () => {
  await E.vider(); assert.equal((await ouvrir()).statut, 200); assert.notEqual((await ouvrir()).statut, 200); assert.notEqual((await ouvrir('AEIO')).statut, 200); await non('DELETE', S);
  for (const manches of [2, 11, 4.5, 'cinq']) assert.notEqual((await ouvrir('BCDG', { reglages: { manches } })).statut, 200, `${manches} manches`); assert.notEqual((await ouvrir('BCDG', { reglages: null })).statut, 200);
  await oui('PUT', S + '/reglages', { manches: 8 }); await non('DELETE', S + '/reglages');
  await oui('PATCH', 'verdict', { 'salles/BCDF/expire': Date.now() - 5000, 'activite/BCDF': Date.now() - 5000 }); await oui('PATCH', 'verdict', { 'salles/BCDF': null, 'activite/BCDF': null }); assert.equal(await E.lire('verdict'), null);
  for (const [c, v] of [['/joueurs/' + L, joueur('Léa', 0)], ['/reglages', { manches: 5 }], ['/etat', SALON], [`/votes/${L}`, { cle: 101, v: 'non' }], ['/objection', { cle: 101, n: 1, quand: TS }]]) await non('PUT', S + c, v);
});
test('règles : les joueurs et la partie ont une forme imposée', async () => {
  await E.vider(); await ouvrir(); await non('PUT', S + '/joueurs/pirate', joueur('X', 1)); await non('PUT', S + '/joueurs/jccccccc', { ...joueur('X', 1), admin: true });
  const e = J.ranger(J.nouvellePartie(J.relire(SALON), ids, 5, TS)); await oui('PUT', S + '/etat', e);
  for (const plus of [{ phase: 'triche' }, { affaire: 'C01' }, { affaire: 'coucou' }, { roles: { ...e.roles, juge: 'moi' } }, { roles: { juge: L } }, { mains: { ...e.mains, charge: 'C01 C02 C03 C04' } }, { mains: { ...e.mains, defense: 'C01' } }, { jouees: { autre: 'C01' } }, { preuves: { [L]: 'A01' } }, { voix: { [L]: 'peut-être' } }, { verdict: 'non' }, { points: { [L]: -1 } }, { bonus: 1 }, { debut: Date.now() + 1e6 }, { coup: -1 }, { pioches: { charge: 'D01' } }]) await non('PUT', S + '/etat', { ...e, ...plus });
});
test('règles : une partie entière à dix joueurs passe, coup par coup, et se relit telle quelle', async () => {
  await E.vider(); await ouvrir(); let e = J.nouvellePartie(J.relire(SALON), ids, 10, TS); let n = 0; const sans = (x) => ({ ...x, debut: 0 });
  for (;; n++) { await oui('PUT', S + '/etat', J.ranger(e)); assert.deepEqual(sans(J.relire(await E.lire(S + '/etat'))), sans(e)); if (e.phase === 'podium') break; e = e.phase === 'temoins' && e.barre ? J.temoigner(e, e.barre, n % 3 > 0, TS) : J.tempsEcoule(e, Object.fromEntries(ids.map((id, i) => [id, (i + n) % 2 ? 'non' : 'coupable'])), ids, TS); }
  assert.ok(n > 150); await oui('PUT', S + '/etat', J.ranger(J.retourSalon(e, TS)));
});
test('règles : on vote une seule fois, pendant le vote, et seulement si on est à la table', async () => {
  await E.vider(); await ouvrir(); const e = J.nouvellePartie(J.relire(SALON), ids.slice(0, 4), 5, TS); const V = `${S}/votes/`; const bon = { cle: J.cle(e), v: 'coupable' };
  await oui('PUT', S + '/etat', J.ranger(e)); await non('PUT', V + L, bon); await oui('PUT', S + '/etat', J.ranger({ ...e, phase: 'vote' })); await oui('PUT', V + L, bon); await non('PUT', V + L, { ...bon, v: 'non' }); await non('DELETE', V + L);
  await non('PUT', V + ids[5], bon); await non('PUT', V + T, { ...bon, cle: 102 }); await non('PUT', V + T, { ...bon, v: 'bof' }); await non('PUT', V + T, { ...bon, plus: 1 }); await non('PUT', S + '/votes', {});
  await oui('PUT', S + '/etat', J.ranger({ ...e, phase: 'verdict' })); await non('PUT', V + T, bon); await oui('PUT', S + '/etat', J.ranger({ ...e, phase: 'vote', manche: 2 })); await oui('PUT', V + L, { cle: 102, v: 'non' });
});
test('règles : deux objections par manche, pas une de plus', async () => {
  await E.vider(); await ouvrir(); const O = S + '/objection'; await non('PUT', O, { cle: 0, n: 1, quand: TS }); const e = J.nouvellePartie(J.relire(SALON), ids, 5, TS); await oui('PUT', S + '/etat', J.ranger(e));
  await non('PUT', O, { cle: 101, n: 2, quand: TS }); await non('PUT', O, { cle: 101, n: 1, quand: 5 }); await oui('PUT', O, { cle: 101, n: 1, quand: TS }); await non('PUT', O, { cle: 101, n: 1, quand: TS }); await oui('PUT', O, { cle: 101, n: 2, quand: TS }); await non('PUT', O, { cle: 101, n: 3, quand: TS }); await non('PUT', O, { cle: 101, n: 1, quand: TS }); await non('DELETE', O);
  await oui('PUT', S + '/etat', J.ranger({ ...e, manche: 2 })); await oui('PUT', O, { cle: 102, n: 1, quand: TS });
});
test('le fichier de règles du dépôt contient le bloc verdict à jour, à côté des trois autres jeux', async () => {
  const ecrit = fs.readFileSync(COMPLETES, 'utf8'); assert.equal(ecrit, reunir(), 'dans chef-de-rang/ : npm run regles'); assert.deepEqual(JSON.parse(ecrit).rules.verdict, JSON.parse(fs.readFileSync(new URL('../base/regles.json', import.meta.url), 'utf8')).rules.verdict);
  await E.regler(ecrit); for (const c of ['motbidon', 'touge', 'chefderang', 'verdict']) await oui('GET', c + '/ouvert'); await non('GET', 'courses/ouvert');
});

// À partir d'ici, l'émulateur applique le fichier de règles complet, celui qui sera publié.
test('une salle, de la création à la fermeture', { timeout: 30000 }, async (t) => { t.after(() => B.fermerBase());
  await E.vider(); await B.ouvrirBase(`http://127.0.0.1:${E.port}?ns=${ESPACE}`); const { code, id } = await B.creerSalle('Léa', 0, 3); let s; const stop = B.suivreSalle(code, (x) => { s = x; }); const arreter = B.seSignaler(code, id); const voir = async (f, quoi) => { for (let i = 0; i < 60; i++) { if (s && f(s)) return s; await attendre(50); } throw new Error('Toujours pas : ' + quoi); };
  await voir((x) => x.etat.phase === 'salon', 'la salle'); assert.match(code, /^[BCDFGHJKLMNPRSTVXZ]{4}$/); assert.equal(s.reglages.manches, 3); assert.deepEqual(Object.keys(await E.lire('verdict/salles')), [code]);
  const tous = [id]; for (const [i, nom] of ['Tom', 'Zoé', 'Max', 'Rose'].entries()) tous.push(await B.rejoindre(code, s, { nom, couleur: i ? i + 1 : 0 })); await voir((x) => Object.keys(x.joueurs).length === 5, 'cinq joueurs'); assert.equal(s.joueurs[tous[1]].couleur, 1, 'couleur prise : la suivante'); await assert.rejects(B.rejoindre(code, s, { nom: ' léa ', couleur: 3 }), { code: 'pseudo' });
  const depart = s.etat; const essais = await Promise.all([1, 2, 3].map(() => B.avancer(code, depart, J.nouvellePartie(depart, tous, 3, B.HORLOGE)))); assert.equal(essais.filter(Boolean).length, 1, 'trois départs en même temps : un seul compte'); await voir((x) => x.etat.phase === 'lecture', 'le procès');
  assert.deepEqual([await B.objecter(code, s.etat), await B.objecter(code, s.etat), await B.objecter(code, s.etat)], [true, true, false]); await voir((x) => J.objectionsDe(x) === 2, 'deux objections');
  const { juge, procureur } = s.etat.roles; await B.avancer(code, s.etat, J.ouvrirAudience(s.etat, juge, B.HORLOGE)); await voir((x) => x.etat.phase === 'accusation', 'l’accusation'); const e = s.etat; const doubles = await Promise.all([0, 1].map((i) => B.avancer(code, e, J.jouerCarte(e, procureur, e.mains.charge[i], B.HORLOGE)))); assert.equal(doubles.filter(Boolean).length, 1, 'un double tap ne joue qu’une carte');
  while (s.etat.phase !== 'vote') { const { coup } = s.etat; await B.avancer(code, s.etat, J.tempsEcoule(s.etat, {}, tous, B.HORLOGE)); await voir((x) => x.etat.coup > coup, 'le coup suivant'); }
  await Promise.all(tous.map((x, i) => B.voter(code, s.etat, x, i < 3 ? 'coupable' : 'non'))); await voir((x) => Object.keys(J.votesDe(x)).length === 5, 'cinq votes en même temps'); await B.avancer(code, s.etat, J.suivante(s, B.serveur(), B.HORLOGE)); await voir((x) => x.etat.verdict === 'coupable', 'le verdict'); assert.equal(s.etat.points[procureur], 2);
  await arreter(); await B.quitter(code, id, s); await voir((x) => x.joueurs[id].parti, 'Léa est partie'); assert.equal(await B.rejoindre(code, s, { nom: 'LEA', couleur: 5 }), id, 'revenir avec le même pseudo rend la place'); await voir((x) => !x.joueurs[id].parti, 'Léa est revenue');
  for (const x of tous) { await B.quitter(code, x, s); await attendre(100); } assert.equal(await E.lire('verdict/salles'), null, 'le dernier parti ferme la salle'); stop();
});

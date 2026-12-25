// La base de données : ce que les règles de sécurité laissent faire, et la vie d'une salle. Sans navigateur, sur l'émulateur officiel.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as B from '../src/base.js';
import * as J from '../src/jeu.js';
import { ESPACE, lancerEmulateur } from './emulateur.mjs';

const TS = { '.sv': 'timestamp' }; const attendre = (ms) => new Promise((r) => setTimeout(r, ms)); const L = 'jaaaaaaa'; const T = 'jbbbbbbb'; const S = 'motbidon/salles/BCDF';
const E = await lancerEmulateur(); test.after(() => E.arreter());
const oui = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.equal(r.statut, 200, `${m} ${c} devrait passer : ${JSON.stringify(r.corps)}`); return r.corps; };
const non = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.ok(r.statut === 401 || r.statut === 403, `${m} ${c} devrait être refusé : ${r.statut}`); };
const joueur = (nom, couleur) => ({ nom, couleur, arrivee: TS });
const salle = (plus = {}) => ({ cree: TS, expire: Date.now() + 7.2e6, reglages: { chrono: 60, manches: 4 }, etat: { phase: 'salon', partie: 0, manche: 0, debut: TS }, joueurs: { [L]: joueur('Léa', 0), [T]: joueur('Tom', 1) }, ...plus });
const etat = (plus) => ({ phase: 'ecriture', partie: 1, manche: 1, total: 4, chrono: 60, eclair: 2, cartes: ['M01', 'M02', 'M03', 'M04'], vues: ['M01'], debut: TS, intro: 4000, duree: 60000, ...plus });
const ouvrir = (code = 'BCDF', plus) => E.joueur('PATCH', 'motbidon', { [`salles/${code}`]: salle(plus), [`activite/${code}`]: Date.now() + 7.2e6 });

test('règles : seul motbidon/ existe, et on ne peut pas y lister les salles', async () => {
  await E.vider(); await E.ecrire('courses', { secret: 1 }); await oui('GET', 'motbidon/ouvert');
  for (const c of ['', 'courses', 'motbidon', 'motbidon/salles', 'motbidon/activite']) await non('GET', c);
  await non('PUT', 'courses/x', 1); await non('PUT', 'motbidon/autre', 1); await non('PUT', 'motbidon/ouvert', true); await non('DELETE', ''); await non('DELETE', 'motbidon'); assert.deepEqual(await E.lire('courses'), { secret: 1 });
});
test('règles : une salle se crée, ne s’écrase pas, ne se supprime que périmée ou vide', async () => {
  await E.vider(); assert.equal((await ouvrir()).statut, 200); assert.notEqual((await ouvrir()).statut, 200, 'une salle ouverte ne s’écrase pas'); assert.notEqual((await ouvrir('AEIO')).statut, 200, 'code hors alphabet');
  await non('PUT', 'motbidon/activite/GGGG', Date.now()); await non('DELETE', 'motbidon/activite/BCDF'); await oui('GET', S); await non('DELETE', S); await non('PUT', S + '/cree', 5); await non('PUT', S + '/expire', Date.now() + 9e7);
  await oui('PATCH', 'motbidon', { 'salles/BCDF/expire': Date.now() - 5000, 'activite/BCDF': Date.now() - 5000 }); await oui('PATCH', 'motbidon', { 'salles/BCDF': null, 'activite/BCDF': null }); assert.equal(await E.lire('motbidon'), null);
  for (const [c, v] of [['/joueurs/' + L, joueur('Léa', 0)], ['/presence/' + L, { c: { x: true } }], ['/etat', etat()], ['/reglages', { chrono: 45, manches: 5 }], ['/expire', Date.now()]]) await non('PUT', S + c, v); // rien ne ressuscite une salle supprimée
});
test('règles : les joueurs, les réglages et la partie ont une forme imposée', async () => {
  await E.vider(); await ouvrir(); await non('PUT', S + '/joueurs/pirate', joueur('X', 1)); await non('PUT', S + '/joueurs/jccccccc', { ...joueur('X', 1), admin: true }); await non('PUT', S + '/joueurs/jccccccc', joueur('X'.repeat(21), 1)); await non('PUT', S + '/joueurs/jccccccc', joueur('X', 12)); await non('PUT', S + '/joueurs/jccccccc', joueur('', 1));
  await oui('PUT', S + '/joueurs/jccccccc', joueur('Zoé', 2)); await oui('PUT', S + '/presence/jccccccc', { c: { x: true } }); await non('PUT', S + '/presence/jddddddd', { c: { x: true } });
  for (const chrono of [45, 60, 90]) for (const manches of [4, 8]) await oui('PUT', S + '/reglages', { chrono, manches }); for (const r of [{ chrono: 30, manches: 4 }, { chrono: 60, manches: 3 }, { chrono: 60, manches: 9 }, { chrono: 60, manches: 4.5 }]) await non('PUT', S + '/reglages', r);
  for (const e of [{ phase: 'triche' }, { cartes: ['X01'] }, { cartes: Array(9).fill('M01') }, { debut: Date.now() + 1e6 }, { duree: 1e7 }, { bonus: 1 }]) await non('PUT', S + '/etat', etat(e)); await oui('PUT', S + '/etat', etat());
});
test('règles : on n’écrit que pendant l’écriture, on ne vote que pendant le vote, jamais pour soi', async () => {
  await E.vider(); await ouvrir(); const m = S + '/manches/p1m1'; const texte = (t) => ({ t, a: TS }); await non('PUT', `${m}/textes/${L}`, texte('trop tôt')); await oui('PUT', S + '/etat', etat());
  await oui('PUT', `${m}/textes/${L}`, texte('bonjour')); await oui('PUT', `${m}/textes/${T}`, texte('')); await non('PUT', `${S}/manches/p1m2/textes/${L}`, texte('autre manche')); await non('PUT', `${m}/textes/${L}`, texte('x'.repeat(201))); await non('PUT', `${m}/votes/${T}/vrai`, 'officielle');
  await oui('PUT', S + '/etat', etat({ phase: 'vote', ordre: ['officielle', L], intro: 0 })); await non('PUT', `${m}/textes/${L}`, texte('je change après coup')); await non('PUT', `${m}/votes/${L}/vrai`, L); await non('PUT', `${m}/votes/${L}/drole`, L); await non('PUT', `${m}/votes/${L}/vrai`, 'jzzzzzzz'); await non('PUT', `${m}/votes/${L}/bonus`, 'officielle');
  await oui('PUT', `${m}/votes/${L}/vrai`, 'officielle'); await oui('PUT', `${m}/votes/${T}/vrai`, L); await oui('PUT', `${m}/votes/${T}/drole`, L); await oui('DELETE', `${m}/votes/${T}`); await oui('PUT', S + '/etat', etat({ phase: 'revelation', ordre: ['officielle', L], intro: 0, duree: 0 })); await non('PUT', `${m}/votes/${T}/vrai`, L);
});
test('règles : le ménage ne montre qu’une salle à la fois, la plus vieille', async () => {
  await E.vider(); await ouvrir('BBBB'); await ouvrir('CCCC'); await E.modifier('motbidon', { 'activite/CCCC': Date.now() - 1000 }); const q = (x) => oui('GET', 'motbidon/activite', undefined, x); const r = (x) => non('GET', 'motbidon/activite', undefined, x);
  assert.deepEqual(Object.keys(await q('&orderBy="$value"&limitToFirst=1')), ['CCCC']); await r('&orderBy="$value"&limitToFirst=2'); await r('&orderBy="$value"&limitToLast=1'); await r('&orderBy="$key"&limitToFirst=1');
});

test('une salle, de la création à la fermeture', async () => {
  await E.vider(); const t0 = Date.now(); await E.ecrire('motbidon', { activite: { BBBB: t0 - 9e6, CCCC: t0 - 5e6, DDDD: t0 + 5e6 }, salles: Object.fromEntries([['BBBB', -9e6], ['CCCC', -5e6], ['DDDD', 5e6]].map(([c, d]) => [c, { cree: 1, expire: t0 + d, joueurs: { [L]: { nom: 'X', couleur: 0, arrivee: 1 } } }])) });
  await B.ouvrirBase(`http://127.0.0.1:${E.port}?ns=${ESPACE}`); const { code, id } = await B.creerSalle('Léa', 0); assert.match(code, /^[BCDFGHJKLMNPRSTVXZ]{4}$/); let s; const stop = B.suivreSalle(code, (x) => { s = x; }); await attendre(300);
  assert.deepEqual(Object.keys(await E.lire('motbidon/salles')).sort(), [code, 'DDDD'].sort(), 'créer une salle efface les salles périmées, pas les autres'); assert.deepEqual(s.reglages, { chrono: 60, manches: 4 });
  const arreter = B.seSignaler(code, id); const id2 = await B.rejoindre(code, s, { nom: 'Tom', couleur: 0 }); await attendre(200); assert.equal(s.joueurs[id2].couleur, 1, 'couleur prise : la suivante'); assert.ok(J.estPresent(s, id, B.serveur()));
  await assert.rejects(B.rejoindre(code, s, { nom: ' léa ', couleur: 3 }), { code: 'pseudo' });
  const partie = J.nouvellePartie(s, ['M01', 'M02', 'M03', 'M04', 'M05'], [], B.HORLOGE); const essais = await Promise.all([1, 2, 3].map(() => B.avancer(code, s.etat, { ...partie }))); assert.equal(essais.filter(Boolean).length, 1, 'trois téléphones demandent la suite en même temps : un seul la donne');
  await attendre(100); await B.envoyer(code, 'p1m1', id, 'coucou'); await assert.rejects(B.voter(code, 'p1m1', id, 'vrai', 'officielle')); await arreter(); await attendre(100); assert.equal(s.presence, undefined);
  await B.quitter(code, id, s); await attendre(100); assert.equal(s.joueurs[id].parti, true, 'en pleine partie, le nom reste pour les scores'); assert.equal(await B.rejoindre(code, s, { nom: 'LEA', couleur: 5 }), id, 'revenir avec le même pseudo rend la place'); await attendre(100); assert.equal(s.joueurs[id].parti, undefined);
  await B.quitter(code, id, s); await attendre(100); await B.quitter(code, id2, s); await attendre(100); assert.deepEqual(Object.keys(await E.lire('motbidon/salles')), ['DDDD'], 'le dernier parti ferme la salle'); stop(); B.fermerBase();
});
test('trouver la base : les pannes ont chacune leur nom', async () => {
  const http = await import('node:http'); const faux = (statut) => new Promise((ok) => { const s = http.createServer((q, r) => { r.writeHead(statut).end('null'); }).listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}`, fermer: () => s.close() })); });
  const [ok, absente, fermee, malade] = await Promise.all([faux(200), faux(404), faux(401), faux(503)]); const muette = 'http://127.0.0.1:9'; // rien n'écoute ici
  assert.equal(await B.trouverBase([absente.url, ok.url]), ok.url); await assert.rejects(B.trouverBase([absente.url, muette]), { code: 'absente' }); await assert.rejects(B.trouverBase([absente.url, fermee.url]), { code: 'fermee' }); for (const l of [[muette], [malade.url]]) await assert.rejects(B.trouverBase(l), { code: 'reseau' }); for (const s of [ok, absente, fermee, malade]) s.fermer();
});

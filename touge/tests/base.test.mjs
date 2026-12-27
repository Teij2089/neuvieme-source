// La base de données : ce que les règles de sécurité laissent faire, et la vie d'une salle. Sans navigateur, sur l'émulateur officiel.
import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { COLS } from '../donnees/cols.js';
import { EVENEMENTS, METEOS } from '../donnees/evenements.js';
import { GOMMES, REGLAGES } from '../donnees/reglages.js';
import { VOITURES } from '../donnees/voitures.js';
import * as B from '../src/base.js';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { depuisSalle, versChoix, versEtat, versJoueur, versReglages } from '../src/fil.js';
import * as J from '../src/jeu.js';
import { lancerEmulateur } from './emulateur.mjs';

const TS = { '.sv': 'timestamp' }; const attendre = (ms) => new Promise((r) => setTimeout(r, ms)); const L = 'jaaaaaaa'; const T = 'jbbbbbbb'; const S = 'touge/salles/BCDF'; const VIE = 7.2e6;
const E = await lancerEmulateur(); test.after(() => E.arreter());
const oui = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.equal(r.statut, 200, `${m} ${c} ${JSON.stringify(v)} devrait passer : ${JSON.stringify(r.corps)}`); return r.corps; };
const non = async (m, c, v, plus) => { const r = await E.joueur(m, c, v, plus); assert.ok(r.statut === 401 || r.statut === 403, `${m} ${c} ${JSON.stringify(v)} devrait être refusé : ${r.statut}`); };
const joueur = (nom, couleur, voiture = 'tanuki') => ({ nom, couleur, voiture, arrivee: TS }); const pilote = (plus) => ({ pos: 3, pneus: 8, essence: 9, turbos: 2, ...plus });
const salle = (plus = {}) => ({ cree: TS, expire: Date.now() + VIE, reglages: { col: 'marmottes' }, etat: { phase: 'salon', partie: 0, tour: 0, debut: TS }, joueurs: { [L]: joueur('Léa', 0), [T]: joueur('Tom', 1) }, ...plus });
const etat = (plus) => ({ phase: 'choix', partie: 1, tour: 1, col: 'marmottes', debut: TS, intro: 3200, duree: 40000, imprevus: { t3: 'verglas' }, raccourcis: { t6: true }, pilotes: { [L]: pilote(), [T]: pilote() }, ...plus });
const ouvrir = (code = 'BCDF', plus) => E.joueur('PATCH', 'touge', { [`salles/${code}`]: salle(plus), [`activite/${code}`]: Date.now() + VIE });

test('règles : seul touge/ existe, et on ne peut pas y lister les salles', async () => {
  await E.vider(); await E.ecrire('courses', { secret: 1 }); await E.ecrire('motbidon', { ouvert: true }); await oui('GET', 'touge/ouvert');
  for (const c of ['', 'courses', 'motbidon', 'touge', 'touge/salles', 'touge/activite']) await non('GET', c);
  for (const c of ['courses/x', 'motbidon/x', 'touge/autre', 'touge/ouvert']) await non('PUT', c, 1); await non('DELETE', ''); await non('DELETE', 'touge'); assert.deepEqual(await E.lire('courses'), { secret: 1 });
});
test('règles : une salle se crée, ne s’écrase pas, ne se supprime que périmée ou vide', async () => {
  await E.vider(); assert.equal((await ouvrir()).statut, 200); assert.notEqual((await ouvrir()).statut, 200, 'une salle ouverte ne s’écrase pas'); assert.notEqual((await ouvrir('AEIO')).statut, 200, 'code hors alphabet'); assert.notEqual((await ouvrir('BBBB', { triche: 1 })).statut, 200);
  await non('PUT', 'touge/activite/GGGG', Date.now()); await non('DELETE', 'touge/activite/BCDF'); await oui('GET', S); await non('DELETE', S); await non('PUT', S + '/cree', 5); await non('PUT', S + '/expire', Date.now() + 9e7);
  await oui('PATCH', 'touge', { 'salles/BCDF/expire': Date.now() - 5000, 'activite/BCDF': Date.now() - 5000 }); await oui('PATCH', 'touge', { 'salles/BCDF': null, 'activite/BCDF': null }); assert.equal(await E.lire('touge'), null);
  for (const [c, v] of [['/joueurs/' + L, joueur('Léa', 0)], ['/presence/' + L, { c: { x: true } }], ['/etat', etat()], ['/reglages', { col: 'galibier' }], ['/expire', Date.now()]]) await non('PUT', S + c, v); // rien ne ressuscite une salle supprimée
});
test('règles : les joueurs, le col et la course ont une forme imposée', async () => {
  await E.vider(); await ouvrir(); await non('PUT', S + '/joueurs/pirate', joueur('X', 1)); const Z = S + '/joueurs/jccccccc';
  for (const j of [{ ...joueur('X', 1), admin: true }, joueur('X'.repeat(21), 1), joueur('', 1), joueur('X', 6), joueur('X', 1, 'Une Voiture !'), { nom: 'X', couleur: 1, arrivee: TS }]) await non('PUT', Z, j); await oui('PUT', Z, joueur('Zoé', 2)); await oui('PUT', S + '/presence/jccccccc', { c: { x: true } }); await non('PUT', S + '/presence/jddddddd', { c: { x: true } });
  for (const v of VOITURES) for (const mot of [v.id, ...Object.keys(GOMMES).flatMap((gomme) => Object.keys(REGLAGES).map((reglage) => J.preparer({ voiture: v.id, gomme, reglage })))]) await oui('PUT', Z + '/voiture', mot); for (const c of COLS) await oui('PUT', S + '/reglages', { col: c.id }); for (const r of [{}, { col: 5 }, { col: '../x' }, { col: 'galibier', bonus: 1 }]) await non('PUT', S + '/reglages', r);
  for (const e of [{ phase: 'triche' }, { tour: -1 }, { debut: Date.now() + 1e6 }, { duree: 1e7 }, { bonus: 1 }, { imprevus: { 3: 'verglas' } }, { raccourcis: { t6: 'oui' } }, { pilotes: { [L]: { pos: 1 } } }, { pilotes: { [L]: pilote({ pneus: 1000 }) } }, { pilotes: { [L]: pilote({ limite: 'attaque' }) } }, { duels: [{ lieu: 2, fort: 'moi', autre: T }] }]) await non('PUT', S + '/etat', etat(e));
  await oui('PUT', S + '/etat', etat({ imprevus: Object.fromEntries(EVENEMENTS.map((x, i) => [`t${i + 2}`, x.id])) })); for (const m of METEOS) await oui('PUT', S + '/etat', etat({ imprevus: { t0: `${m.id}10a15`, t3: 'verglas' } })); await non('DELETE', S + '/etat');
});
test('règles : on ne choisit que pendant le choix, on ne se bat que pendant le duel', async () => {
  await E.vider(); await ouvrir(); const c = (cle, id) => `${S}/choix/${cle}/${id}`; const d = (cle, id) => `${S}/cotes/${cle}/${id}`; await non('PUT', c('p1t1', L), { allure: 'normal' }); await oui('PUT', S + '/etat', etat());
  await oui('PUT', c('p1t1', L), { allure: 'normal' }); await oui('PUT', c('p1t1', L), { allure: 'attaque', turbo: true }); await oui('PUT', c('p1t1', T), { allure: 'raccourci' }); await non('PUT', c('p1t2', L), { allure: 'normal' }); await non('PUT', c('p1t1', 'jzzzzzzz'), { allure: 'normal' }); await non('PUT', c('p1t1', L), { allure: 'fusée' }); await non('PUT', c('p1t1', L), { allure: 'normal', turbo: 5 }); await non('PUT', c('p1t1', L), { allure: 'normal', x: 1 }); await non('PUT', d('p1t1', L), 'interieur');
  await oui('PUT', S + '/etat', etat({ phase: 'duel', intro: 0, duels: [{ lieu: 2, fort: L, autre: T }] })); await non('PUT', c('p1t1', L), { allure: 'normal' }); await oui('PUT', d('p1t1', L), 'interieur'); await oui('PUT', d('p1t1', T), 'exterieur'); await non('PUT', d('p1t1', T), 'milieu'); await non('PUT', d('p1t2', T), 'interieur');
});
test('règles : le ménage ne montre qu’une salle à la fois, la plus vieille', async () => {
  await E.vider(); await ouvrir('BBBB'); await ouvrir('CCCC'); await E.modifier('touge', { 'activite/CCCC': Date.now() - 1000 }); const q = (x) => oui('GET', 'touge/activite', undefined, x); const r = (x) => non('GET', 'touge/activite', undefined, x);
  assert.deepEqual(Object.keys(await q('&orderBy="$value"&limitToFirst=1')), ['CCCC']); await r('&orderBy="$value"&limitToFirst=2'); await r('&orderBy="$value"&limitToLast=1'); await r('&orderBy="$key"&limitToFirst=1');
});
// Le mode police, le Drift, les douze couleurs, l'autocollant et la plaque passent par les règles déjà publiées (voir src/fil.js) : ce qui est écrit doit être accepté, et ce qui revient doit être ce qu'on a envoyé.
test('règles : tout ce qu’une course écrit est accepté et revient intact, sur tous les cols, avec et sans police', async () => {
  let g = 11; const h = () => (g = (g * 48271) % 2147483647) / 2147483647; const ids = [L, T, 'jccccccc', 'jddddddd']; const vu = new Set(); const net = (x) => { const y = JSON.parse(JSON.stringify(x ?? {}), (k, v) => (v === null || (typeof v === 'object' && !Object.keys(v).length) ? undefined : v)); if (y) delete y.debut; return y; };
  await Promise.all(COLS.flatMap((c, n) => [false, true].map(async (police) => {
    const code = (police ? 'BCF' : 'BCD') + 'FGHJKL'[n]; const chemin = `touge/salles/${code}`; let s = { cree: 1, reglages: { col: c.id, ...(police ? { police } : {}) }, joueurs: Object.fromEntries(ids.map((id, i) => [id, { nom: 'J' + i, couleur: (n * 4 + i) % 12, voiture: J.preparer({ voiture: VOITURES[(n * 4 + i + (police ? 24 : 0)) % VOITURES.length].id, gomme: i % 2 ? 'tendre' : 'dure', reglage: i < 2 ? 'vitesse' : 'tenue', autocollant: i ? AUTOCOLLANTS[(n + i) % AUTOCOLLANTS.length].id : null, plaque: ['', 'AB1', 'WWWWWW', '86'][i] }), arrivee: i + 1 }])), presence: {}, etat: { phase: 'salon', partie: 0, tour: 0 } };
    await E.ecrire(chemin, { cree: 1, expire: Date.now() + VIE, reglages: { col: 'marmottes' }, etat: { phase: 'salon', partie: 0, tour: 0, debut: 1 } }); await oui('PUT', `${chemin}/reglages`, versReglages(s.reglages)); for (const id of ids) await oui('PUT', `${chemin}/joueurs/${id}`, versJoueur(s.joueurs[id]));
    let t = Date.now(); s.etat = J.nouvelleCourse(s, t, h);
    for (let i = 0; i < 300; i++) {
      await oui('PUT', `${chemin}/etat`, { ...versEtat(s.etat), debut: TS }); const cle = J.cleTour(s.etat);
      if (s.etat.phase === 'choix') { s.choix = { [cle]: {} }; for (const id of ids) if (J.doitChoisir(s, id)) { const p = s.etat.pilotes[id]; const drift = J.tronconDe(J.colDe(c.id), p.pos).cle === 'epingle' && h() < 0.7; s.choix[cle][id] = { allure: drift ? 'drift' : ['prudent', 'normal', 'attaque'][Math.floor(h() * 3)] }; await oui('PUT', `${chemin}/choix/${cle}/${id}`, versChoix(s.choix[cle][id])); } }
      const revenu = depuisSalle(await E.lire(chemin)); assert.deepEqual(net(revenu.etat), net(s.etat), `${code}, ${cle}, ${s.etat.phase}`); if (s.etat.phase === 'choix') assert.deepEqual(net(revenu.choix?.[cle]), net(s.choix[cle])); assert.deepEqual([revenu.joueurs, revenu.reglages], [s.joueurs, s.reglages]);
      vu.add(s.etat.phase); for (const r of Object.values(s.etat.recit || {})) { vu.add(r.allure); vu.add(r.evite); } if (s.etat.phase === 'podium') break; t += 1e6; s = { ...s, etat: { ...J.suivante(s, t, t, h) } };
    } assert.equal(s.etat.phase, 'podium', code);
  }))); for (const x of ['recit', 'drift', 'terrain', 'allure']) assert.ok(vu.has(x), `${x} n’est jamais passé`);
});

test('une salle, de la création à la fermeture', async () => {
  await E.vider(); const t0 = Date.now(); await E.ecrire('touge', { activite: { BBBB: t0 - 9e6, CCCC: t0 - 5e6, DDDD: t0 + 5e6 }, salles: Object.fromEntries([['BBBB', -9e6], ['CCCC', -5e6], ['DDDD', 5e6]].map(([c, d]) => [c, { cree: 1, expire: t0 + d, joueurs: { [L]: { nom: 'X', couleur: 0, voiture: 'wasabi', arrivee: 1 } } }])) });
  await B.ouvrirBase(E.adresse); const { code, id } = await B.creerSalle({ nom: 'Léa', couleur: 0, voiture: 'tanuki' }, { col: 'galibier', police: true }); assert.match(code, /^[BCDFGHJKLMNPRSTVXZ]{4}$/); let s; const stop = B.suivreSalle(code, (x) => { s = x; }); await attendre(300);
  assert.deepEqual(Object.keys(await E.lire('touge/salles')).sort(), [code, 'DDDD'].sort(), 'créer une salle efface les salles périmées, pas les autres'); assert.deepEqual(s.reglages, { col: 'galibier', police: true }); await B.regler(code, { col: 'turini', police: false }); await attendre(100); assert.deepEqual(s.reglages, { col: 'turini' }, 'l’interrupteur se rabaisse');
  const arreter = B.seSignaler(code, id); const id2 = await B.rejoindre(code, s, { nom: 'Tom', couleur: 0, voiture: 'mochi' }); await attendre(200); assert.equal(s.joueurs[id2].couleur, 1, 'couleur prise : la suivante'); assert.ok(J.estPresent(s, id, B.serveur()));
  await assert.rejects(B.rejoindre(code, s, { nom: ' léa ', couleur: 3, voiture: 'wasabi' }), { code: 'pseudo' }); await B.rejoindre(code, s, { nom: 'Tom', couleur: 4, voiture: 'rainette', place: id2 }); await attendre(100); assert.deepEqual([s.joueurs[id2].voiture, s.joueurs[id2].couleur], ['rainette', 4], 'au paddock, on peut changer de voiture'); await B.rejoindre(code, s, { nom: 'Tom', couleur: 4, voiture: 'rainette0dr', place: id2 }); await attendre(100); assert.equal(s.joueurs[id2].voiture, 'rainette0dr', 'ou de pneus');
  for (const [i, nom] of ['A', 'B', 'C', 'D'].entries()) await B.rejoindre(code, s, { nom, couleur: i, voiture: 'wasabi' }); await attendre(100); await assert.rejects(B.rejoindre(code, s, { nom: 'Sept', couleur: 0, voiture: 'wasabi' }), { code: 'pleine' }); assert.equal(new Set(Object.values(s.joueurs).map((j) => j.couleur)).size, 6, 'six joueurs, six couleurs'); for (const j of J.listeJoueurs(s).slice(2)) await B.retirer(code, j.id, false); await attendre(100);
  const course = J.nouvelleCourse(s, B.HORLOGE); const essais = await Promise.all([1, 2, 3].map(() => B.avancer(code, s.etat, { ...course }))); assert.equal(essais.filter(Boolean).length, 1, 'trois téléphones demandent la suite en même temps : un seul la donne');
  await attendre(100); await B.choisir(code, 'p1t1', id, { allure: 'attaque', turbo: true }); await assert.rejects(B.prendreCote(code, 'p1t1', id, 'interieur')); await B.rejoindre(code, s, { nom: 'Tom', couleur: 4, voiture: 'kaiju', place: id2 }); await attendre(100); assert.equal(s.joueurs[id2].voiture, 'rainette0dr', 'en pleine course, on garde sa voiture'); await arreter(); await attendre(100); assert.equal(s.presence, undefined);
  await B.quitter(code, id, s); await attendre(100); assert.equal(s.joueurs[id].parti, true, 'en pleine course, le nom reste'); assert.equal(await B.rejoindre(code, s, { nom: 'LEA', couleur: 5, voiture: 'wasabi' }), id, 'revenir avec le même pseudo rend la place'); await attendre(100); assert.equal(s.joueurs[id].parti, undefined); assert.equal(s.joueurs[id].voiture, 'tanuki');
  await B.quitter(code, id, s); await attendre(100); await B.quitter(code, id2, s); await attendre(100); assert.deepEqual(Object.keys(await E.lire('touge/salles')), ['DDDD'], 'le dernier parti ferme la salle'); stop(); B.fermerBase();
});
test('trouver la base : les pannes ont chacune leur nom', async () => {
  const faux = (statut, delai = 0) => new Promise((ok) => { const f = { vues: 0 }; const s = http.createServer((q, r) => { f.vues++; setTimeout(() => r.writeHead(statut).end('null'), delai); }).listen(0, '127.0.0.1', () => ok(Object.assign(f, { url: `http://127.0.0.1:${s.address().port}`, fermer: () => s.close() }))); });
  const [ok, lente, absente, fermee, malade] = await Promise.all([faux(200), faux(200, 300), faux(404), faux(401), faux(503)]); const muette = 'http://127.0.0.1:9'; // rien n'écoute ici
  // Deux bases ouvertes : chacun prend la première de la liste, même si l'autre répond plus vite, sans quoi deux amis pourraient se chercher sur deux bases différentes.
  assert.equal(await B.trouverBase([lente.url, ok.url]), lente.url); assert.equal(ok.vues, 0, 'la suivante n’est même pas dérangée'); assert.equal(await B.trouverBase([fermee.url, ok.url]), ok.url); await assert.rejects(B.trouverBase([muette, ok.url]), { code: 'reseau' }, 'sans réseau, on ne part pas jouer ailleurs');
  assert.equal(await B.trouverBase([absente.url, ok.url]), ok.url); await assert.rejects(B.trouverBase([absente.url, muette]), { code: 'absente' }); await assert.rejects(B.trouverBase([absente.url, fermee.url]), { code: 'fermee' }); for (const l of [[muette], [malade.url]]) await assert.rejects(B.trouverBase(l), { code: 'reseau' }); for (const s of [ok, lente, absente, fermee, malade]) s.fermer();
});

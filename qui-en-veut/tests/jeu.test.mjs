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
const d = fs.mkdtempSync(path.join(os.tmpdir(), 'qui-en-veut-')); await esbuild.build({ entryPoints: [fileURLToPath(new URL('../src/jeu.js', import.meta.url))], bundle: true, format: 'esm', outfile: path.join(d, 'jeu.mjs') });
const J = await import(pathToFileURL(path.join(d, 'jeu.mjs'))); fs.rmSync(d, { recursive: true });

const noms = (n) => Array.from({ length: n }, (_, i) => `J${i}`);
// Un hasard qu'on peut rejouer à l'identique.
const des = (graine) => () => { graine = (graine + 0x6d2b79f5) | 0; let t = Math.imul(graine ^ (graine >>> 15), 1 | graine); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const distribuer = (p) => { while (p.phase === 'passe-main') p = J.mainVue(J.voirMain(p)); return p; };
const enEchanges = (n, options) => J.commencerEchanges(distribuer(J.nouvellePartie(noms(n), options)));
const troc = (p, de, a, x = p.mains[de][0], y = p.mains[a][0]) => J.accepter(J.ouvrirReponse(J.offrir(J.ouvrirOffre(J.proposer(p, de)), x, a)), y);
const vente = (p, j, valide, alea, carte = p.recus[j].at(-1).carte) => J.piocheVue(J.voirPioche(J.juger(J.poser(J.ouvrirVente(J.vendre(p, j)), carte), valide, alea)), alea);
// Rien ne se perd, rien ne se crée : 60 objets différents, 5 par main.
const integre = (p) => { const l = [...p.mains.flat(), ...p.pioche, ...p.ecartes]; assert.equal(l.length, 60); assert.equal(new Set(l).size, 60); assert.ok(p.mains.every((m) => m.length === 5)); assert.ok(J.valable(JSON.parse(JSON.stringify(p)))); };
// Joue jusqu'à la fin. vendeur(p) : qui vend, ou null si personne ne vend.
const finir = (p, vendeur, alea) => { while (p.phase !== 'fin') { if (p.phase === 'commande') p = J.commencerEchanges(p); const j = vendeur(p); p = j === null ? J.personneNeVend(p, alea) : vente(troc(p, j, (j + 1) % p.joueurs.length), j, true, alea); integre(p); } return p; };

test('les 60 objets et les 24 commandes sont ceux fournis, au caractère près', () => {
  const { objets, commandes } = J.CARTES; assert.equal(objets.length, 60); assert.equal(new Set(objets).size, 60); assert.equal(commandes.length, 24); assert.equal(new Set(commandes).size, 24);
  assert.equal(crypto.createHash('sha256').update(JSON.stringify([objets, commandes])).digest('hex'), '932dd5e2b16e9a28f5834ad9cf4a9fc9af1607eaa01480b7ec1dd3c69df0885e', 'cartes modifiées : si c’est voulu, mettre à jour cette empreinte');
});

test('distribution : 5 objets chacun, le reste en pioche, chacun voit sa main à son tour', () => {
  for (let n = 3; n <= 10; n++) {
    let p = J.nouvellePartie(noms(n)); integre(p); assert.equal(p.pioche.length, 60 - 5 * n); assert.deepEqual(p.ecartes, []); assert.deepEqual(p.points, noms(n).map(() => 0));
    for (let i = 0; i < n; i++) { assert.equal(p.phase, 'passe-main'); assert.equal(J.porteur(p), i); p = J.voirMain(p); assert.equal(p.phase, 'main'); p = J.mainVue(p); }
    assert.equal(p.phase, 'commande'); assert.equal(J.porteur(p), null); assert.ok(J.CARTES.commandes[p.commande]);
  }
  assert.throws(() => J.nouvellePartie(noms(2))); assert.throws(() => J.nouvellePartie(noms(11))); assert.throws(() => J.nouvellePartie(noms(4), { mode: 'autre' }));
  assert.notDeepEqual(J.nouvellePartie(noms(4), { alea: des(1) }).mains, J.nouvellePartie(noms(4), { alea: des(2) }).mains);
});

test('un échange accepté : un objet contre un objet, et chacun a sa carte reçue notée', () => {
  const p = enEchanges(4); const [x, y] = [p.mains[1][2], p.mains[3][4]]; const q = troc(p, 1, 3, x, y); integre(q);
  assert.equal(q.phase, 'echanges'); assert.equal(q.mains[1][2], y); assert.equal(q.mains[3][4], x); assert.deepEqual(q.mains[0], p.mains[0]); assert.deepEqual(q.mains[2], p.mains[2]);
  assert.deepEqual(q.recus, [[], [{ carte: y, de: 3 }], [], [{ carte: x, de: 1 }]]); assert.deepEqual(p.recus, [[], [], [], []], 'la partie d’avant n’est pas modifiée');
});

test('un échange refusé ou abandonné ne change rien', () => {
  const p = enEchanges(4); const r = J.ouvrirReponse(J.offrir(J.ouvrirOffre(J.proposer(p, 0)), p.mains[0][0], 2)); assert.equal(J.porteur(r), 2);
  const q = J.refuser(r); assert.equal(q.phase, 'echanges'); assert.deepEqual(q.mains, p.mains); assert.deepEqual(q.recus, p.recus); assert.equal(q.echange, null);
  const abandon = J.revenir(J.offrir(J.ouvrirOffre(J.proposer(p, 0)), p.mains[0][0], 2)); assert.deepEqual(abandon.mains, p.mains); assert.equal(abandon.phase, 'echanges');
});

test('les échanges impossibles sont empêchés', () => {
  const p = enEchanges(4); const o = J.ouvrirOffre(J.proposer(p, 0));
  assert.throws(() => J.offrir(o, p.mains[1][0], 2), 'une carte d’un autre'); assert.throws(() => J.offrir(o, p.mains[0][0], 0), 'avec soi-même'); assert.throws(() => J.offrir(o, p.mains[0][0], 7));
  const r = J.ouvrirReponse(J.offrir(o, p.mains[0][0], 1)); assert.throws(() => J.accepter(r, p.mains[0][0])); assert.throws(() => J.accepter(r, undefined), 'rien en retour'); assert.throws(() => J.proposer({ ...p, phase: 'commande' }, 0), 'pas avant le début des échanges');
  const v = J.vendre(troc(p, 0, 1), 0); assert.throws(() => J.proposer(v, 2), 'on n’échange plus après « Vendu ! »'); assert.throws(() => J.proposer(J.ouvrirVente(v), 2));
});

test('les objets reçus : redonnés ils ne comptent plus, et la commande suivante repart à zéro', () => {
  let p = enEchanges(3); const [a, b, c] = p.mains.map((m) => m[0]); p = troc(p, 0, 1, a, b); p = troc(p, 0, 2, b, c); integre(p);
  assert.deepEqual(p.recus, [[{ carte: c, de: 2 }], [{ carte: a, de: 0 }], [{ carte: b, de: 0 }]], 'J0 a rendu b : il ne lui reste que c');
  p = troc(p, 0, 1, c, a); assert.deepEqual(p.recus[0], [{ carte: a, de: 1 }], 'son ancien objet, repris en échange, est bien un objet reçu');
  p = J.personneNeVend(p); assert.equal(p.numero, 1); assert.deepEqual(p.recus, [[], [], []]); assert.throws(() => J.poser(J.ouvrirVente(J.vendre(J.commencerEchanges(p), 0)), a), 'reçu pendant la commande d’avant');
});

test('« Vendu ! » : seulement un objet reçu en échange pendant cette commande', () => {
  const p = enEchanges(3); const v = J.ouvrirVente(J.vendre(p, 2)); assert.deepEqual(v.recus[2], []); for (const c of p.mains[2]) assert.throws(() => J.poser(v, c)); const retour = J.revenir(v); assert.deepEqual(retour.refuses, [], 'pas de pénalité'); assert.equal(retour.phase, 'echanges');
  const q = J.ouvrirVente(J.vendre(troc(p, 2, 0), 2)); for (const c of q.mains[2].slice(1)) assert.throws(() => J.poser(q, c)); const pose = J.poser(q, q.mains[2][0]); assert.equal(pose.phase, 'verdict'); assert.equal(pose.vente.de, 0); assert.deepEqual(pose.points, [0, 0, 0], 'rien avant la décision de l’hôte');
});

test('vente valide : 2 points, carte écartée, un objet pioché, commande suivante', () => {
  let p = troc(enEchanges(4), 1, 2); const carte = p.mains[1][0]; const dessus = p.pioche[0]; const avant = p.commande; p = J.juger(J.poser(J.ouvrirVente(J.vendre(p, 1)), carte), true); integre(p);
  assert.equal(p.phase, 'passe-pioche'); assert.equal(J.porteur(p), 1); assert.deepEqual(p.points, [0, 2, 0, 0]); assert.deepEqual(p.ecartes, [carte]); assert.equal(p.mains[1][0], dessus); assert.equal(p.vente.piochee, dessus); assert.equal(p.pioche.length, 39);
  p = J.piocheVue(J.voirPioche(p)); assert.equal(p.phase, 'commande'); assert.equal(p.numero, 1); assert.notEqual(p.commande, avant); assert.deepEqual(p.refuses, []);
});

test('vente refusée : carte écartée, un objet pioché, plus de vente pour lui mais les autres continuent', () => {
  let p = troc(enEchanges(4), 1, 2); const carte = p.mains[1][0]; const avant = p.commande; p = vente(p, 1, false); integre(p);
  assert.equal(p.phase, 'echanges'); assert.equal(p.commande, avant); assert.equal(p.numero, 0); assert.deepEqual(p.points, [0, 0, 0, 0]); assert.deepEqual(p.ecartes, [carte]); assert.ok(!J.peutVendre(p, 1)); assert.throws(() => J.vendre(p, 1)); assert.deepEqual(p.recus[1], [], 'l’objet pioché n’est pas un objet reçu en échange');
  p = troc(p, 1, 3); assert.throws(() => J.vendre(p, 1), 'même après un nouvel échange'); p = vente(p, 3, true); assert.deepEqual(p.points, [0, 0, 0, 2]); assert.ok(J.peutVendre(p, 1), 'à la commande suivante il peut vendre de nouveau');
});

test('pioche vide : les cartes écartées sont remélangées', () => {
  const alea = des(7); let p = enEchanges(10, { alea }); assert.equal(p.pioche.length, 10);
  for (let i = 0; i < 9; i++) { p = vente(troc(p, i, 9), i, false, alea); integre(p); } p = J.commencerEchanges(J.personneNeVend(p, alea)); p = vente(troc(p, 0, 1), 0, false, alea); assert.equal(p.pioche.length, 0); assert.equal(p.ecartes.length, 10);
  const ecartes = [...p.ecartes]; p = troc(p, 1, 2); const posee = p.recus[1].at(-1).carte; p = vente(p, 1, false, alea); integre(p); assert.deepEqual(p.ecartes, []); assert.equal(p.pioche.length, 10); const nouvelle = [...p.pioche, p.mains[1][0]]; assert.deepEqual(nouvelle.sort((a, b) => a - b), [...ecartes, posee].sort((a, b) => a - b));
});

test('« Personne ne peut vendre » : commande suivante, sans point ni pioche', () => { const p = troc(enEchanges(5), 0, 1); const q = J.personneNeVend(p); assert.equal(q.numero, 1); assert.equal(q.phase, 'commande'); assert.deepEqual(q.points, p.points); assert.deepEqual(q.mains, p.mains); assert.deepEqual(q.pioche, p.pioche); });

test('de 3 à 10 joueurs : 10 commandes différentes, scores et classement', () => {
  for (let n = 3; n <= 10; n++) {
    const alea = des(n); const vues = []; const p = finir(distribuer(J.nouvellePartie(noms(n), { alea })), (q) => { vues.push(q.commande); return q.numero < 4 ? 2 : q.numero < 7 ? 0 : q.numero === 7 ? 1 : null; }, alea);
    assert.equal(vues.length, 10); assert.equal(new Set(vues).size, 10); assert.deepEqual(p.points.slice(0, 3), [6, 2, 8]); assert.deepEqual(J.meneurs(p), [2]); assert.ok(J.terminee(p)); assert.ok(!J.egalite(p)); assert.throws(() => J.departager(p));
    assert.deepEqual(J.classement(p).slice(0, 3).map((l) => [l.id, l.points, l.rang]), [[2, 8, 1], [0, 6, 2], [1, 2, 3]]); if (n > 4) assert.deepEqual(J.classement(p).slice(3).map((l) => l.rang), noms(n - 3).map(() => 4), 'même total, même rang');
  }
});

test('départage : seuls les ex-æquo peuvent vendre, tout le monde peut échanger', () => {
  const p = finir(distribuer(J.nouvellePartie(noms(4))), (q) => (q.numero < 4 ? q.numero % 2 : null)); assert.deepEqual(p.points, [4, 4, 0, 0]); assert.ok(J.egalite(p)); assert.ok(!J.terminee(p));
  let q = J.commencerEchanges(J.departager(p)); assert.notEqual(q.commande, p.commande); assert.equal(q.departage, 1); assert.deepEqual([0, 1, 2, 3].map((j) => J.peutVendre(q, j)), [true, true, false, false]); q = troc(q, 2, 3); assert.throws(() => J.vendre(q, 2));
  const gagnee = vente(troc(q, 1, 2), 1, true); assert.equal(gagnee.phase, 'fin'); assert.deepEqual(gagnee.points, [4, 6, 0, 0]); assert.deepEqual(J.meneurs(gagnee), [1]); assert.ok(J.terminee(gagnee));
  const refusee = vente(troc(q, 1, 2), 1, false); assert.ok(!J.peutVendre(refusee, 1)); assert.ok(J.peutVendre(refusee, 0)); const nulle = J.personneNeVend(refusee); assert.ok(J.egalite(nulle)); assert.equal(J.departager(nulle).departage, 2);
  const partagee = J.partager(p); assert.ok(J.terminee(partagee)); assert.deepEqual(J.meneurs(partagee), [0, 1]); assert.throws(() => J.departager(partagee));
  let long = p; for (let i = 0; i < 60; i++) { const c = long.commande; long = J.departager(long); assert.notEqual(long.commande, c); assert.ok(J.CARTES.commandes[long.commande]); long = J.personneNeVend(J.commencerEchanges(long)); } // même sans fin, les commandes ne manquent jamais
});

test('mode coopératif : 6 commandes, points d’équipe, verdicts de la boutique', () => {
  for (const [ventes, points, verdict] of [[6, 12, 'boutique de rêve'], [5, 10, 'boutique bien tenue'], [4, 8, 'la boutique doit encore travailler'], [0, 0, 'la boutique doit encore travailler']]) {
    let n = 0; const p = finir(distribuer(J.nouvellePartie(noms(4), { mode: 'cooperatif' })), (q) => { n++; return q.numero < ventes ? q.numero % 4 : null; });
    assert.equal(n, 6); assert.equal(p.equipe, points); assert.deepEqual(p.points, [0, 0, 0, 0]); assert.equal(J.verdictBoutique(p.equipe), verdict); assert.ok(J.terminee(p)); assert.throws(() => J.departager(p), 'jamais de départage');
  }
  const p = vente(troc(enEchanges(3, { mode: 'cooperatif' }), 0, 1), 0, false); assert.equal(p.equipe, 0); assert.ok(!J.peutVendre(p, 0));
});

test('une reprise ne montre jamais un écran secret, et une mémoire abîmée est ignorée', () => {
  const m = J.voirMain(J.nouvellePartie(noms(3))); const p = enEchanges(3); const t = troc(p, 0, 1); const offre = J.ouvrirOffre(J.proposer(p, 0)); const v = J.ouvrirVente(J.vendre(t, 0));
  for (const s of [m, offre, J.ouvrirReponse(J.offrir(offre, p.mains[0][0], 1)), v, J.voirPioche(J.juger(J.poser(v, t.mains[0][0]), true)), J.ouvrirRegard(J.regarder(p, 2))]) { const r = J.reprendre(s); assert.equal(r.phase, `passe-${s.phase}`); assert.equal(J.porteur(r), J.porteur(s)); assert.deepEqual(r.mains, s.mains); assert.ok(J.valable(s)); }
  assert.equal(J.reprendre(p).phase, 'echanges'); for (const x of [null, {}, 3, { joueurs: [] }, { ...p, pioche: [] }, { ...p, commande: 99 }, { ...p, phase: 'offre' }]) assert.ok(!J.valable(x));
});

test('les prénoms : cases vides, doublons, longueur', () => { assert.deepEqual(J.prenoms([' Léa ', '', 'Jean   Paul']), ['Léa', 'Joueur 2', 'Jean Paul']); assert.equal(J.doublon(['Léa', 'Tom', 'léa']), 2); assert.equal(J.doublon(['Léa', 'Tom', 'Zoé']), -1); });
test('rejouer : mêmes joueurs, même mode, tout repart à zéro', () => { const p = J.rejouer({ ...enEchanges(6, { mode: 'cooperatif' }), equipe: 8, numero: 5 }); assert.equal(p.mode, 'cooperatif'); assert.equal(p.equipe, 0); assert.equal(p.numero, 0); assert.equal(p.phase, 'passe-main'); integre(p); });

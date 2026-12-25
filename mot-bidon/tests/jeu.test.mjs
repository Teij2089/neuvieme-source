// Les règles du jeu, sans écran ni réseau.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as J from '../src/jeu.js';
import { MAX_MOTS, compterMots, definitionValable, enumerer, memePseudo, mettreEnForme, nettoyerPseudo, pluriel } from '../src/textes.js';
import { statistiques, titres } from '../src/titres.js';

const CARTES = JSON.parse(fs.readFileSync(new URL('../cartes.json', import.meta.url), 'utf8'));
const IDS = CARTES.map((c) => c.id);
const [A, B, C, D, E] = ['jaaaaaaa', 'jbbbbbbb', 'jccccccc', 'jddddddd', 'jeeeeeee'];
const O = J.OFFICIELLE;
// Hasard reproductible.
const des = (graine) => () => { graine = (graine * 1103515245 + 12345) % 2147483648; return graine / 2147483648; };
const T0 = 1_800_000_000_000;
function salle(ids = [A, B, C], etat = {}, plus = {}) {
  return {
    cree: T0, expire: T0 + 1e7, reglages: { chrono: 60, manches: 4 },
    joueurs: Object.fromEntries(ids.map((id, i) => [id, { nom: 'Joueur ' + (i + 1), couleur: i, arrivee: T0 + i }])),
    presence: Object.fromEntries(ids.map((id) => [id, { c: { x: true } }])),
    etat: { phase: 'salon', partie: 0, manche: 0, debut: T0, ...etat }, manches: {}, ...plus
  };
}
const texte = (t) => ({ t, a: T0 });

test('Les 40 cartes : complètes, uniques, et chaque définition officielle respecte les 12 mots', () => {
  assert.equal(CARTES.length, 40);
  assert.deepEqual(IDS, Array.from({ length: 40 }, (_, i) => 'M' + String(i + 1).padStart(2, '0')));
  assert.equal(new Set(CARTES.map((c) => c.mot)).size, 40);
  for (const c of CARTES) {
    assert.deepEqual(Object.keys(c), ['id', 'mot', 'prononciation', 'definition']);
    assert.ok(definitionValable(c.definition), c.mot + ' : ' + c.definition);
  }
});

test('Compteur de mots : espaces, apostrophes, ponctuation seule', () => {
  const cas = { '': 0, '   ': 0, 'Chat': 1, "  l'oreille   gauche ": 2, 'Un chat ! Non : deux.': 4, 'arc-en-ciel': 1, '… ? !': 0, 'Le n° 5': 3, '😂 😂 rire': 1, 'ligne\nsuivante\tet fin': 4 };
  for (const [t, n] of Object.entries(cas)) assert.equal(compterMots(t), n, JSON.stringify(t));
  const douze = Array(12).fill('mot').join(' ');
  assert.equal(MAX_MOTS, 12);
  assert.ok(definitionValable(douze)); assert.ok(!definitionValable(douze + ' treize')); assert.ok(definitionValable(douze + ' !')); assert.ok(!definitionValable(' … ')); assert.ok(!definitionValable('a'.repeat(141)));
});

test('Mise en forme : rien dans la présentation ne distingue une fausse définition de la vraie', () => {
  assert.equal(mettreEnForme("  petit chat qui   n'aime pas l'eau "), 'Petit chat qui n’aime pas l’eau.');
  assert.equal(mettreEnForme('Émeu en pyjama...'), 'Émeu en pyjama…');
  assert.equal(mettreEnForme('écharpe qui parle !'), 'Écharpe qui parle\u00a0!');
  assert.equal(mettreEnForme('quoi ?!'), 'Quoi\u00a0?!');
  assert.equal(mettreEnForme('« truc » de grand-mère'), '«\u00a0Truc\u00a0» de grand-mère.');
  assert.equal(mettreEnForme('Bulle.'), 'Bulle.');
  for (const c of CARTES) { assert.equal(mettreEnForme(c.definition), c.definition.replaceAll("'", '’'), 'l’officielle ne change que ses apostrophes'); assert.equal(mettreEnForme(c.definition.toLowerCase().slice(0, -1)).length, c.definition.length); }
});

test('Pseudos et petites phrases', () => {
  assert.ok(memePseudo(' Léa', 'LEA ')); assert.ok(!memePseudo('Léa', 'Léo'));
  assert.equal(nettoyerPseudo('  Jean   Michel de la Tour '), 'Jean Michel de');
  assert.equal(enumerer([]), ''); assert.equal(enumerer(['Léa']), 'Léa'); assert.equal(enumerer(['Léa', 'Tom']), 'Léa et Tom'); assert.equal(enumerer(['Léa', 'Tom', 'Zoé']), 'Léa, Tom et Zoé');
  assert.equal(pluriel(1, 'point'), '1\u00a0point'); assert.equal(pluriel(3, 'point'), '3\u00a0points'); assert.equal(pluriel(0, 'point'), '0\u00a0point');
});

test('Tirage des cartes : jamais deux fois le même mot, les nouveaux mots d’abord', () => {
  for (let g = 1; g < 200; g++) {
    const c = J.tirerCartes(IDS, [], 8, des(g)); assert.equal(new Set(c).size, 8); assert.ok(c.every((id) => IDS.includes(id)));
    const vues = IDS.slice(0, 30); const d = J.tirerCartes(IDS, vues, 8, des(g)); assert.ok(d.every((id) => !vues.includes(id)), 'que des mots jamais vus');
  }
  // 35 mots vus, 8 à tirer : les 5 jamais vus, puis les 3 les plus anciens.
  const f = J.tirerCartes(IDS, IDS.slice(0, 35), 8, des(5)); assert.deepEqual([...f].sort(), ['M01', 'M02', 'M03', 'M36', 'M37', 'M38', 'M39', 'M40']);
  // Au hasard pour de bon : chaque carte sort en premier de temps en temps.
  assert.equal(new Set(Array.from({ length: 3000 }, () => J.tirerCartes(IDS, [], 4)[0])).size, 40);
});

test('Manche éclair : une seule, jamais la première ni la dernière, toutes les places possibles', () => {
  for (let total = 4; total <= 8; total++) {
    const vus = new Set(Array.from({ length: 600 }, () => J.tirerEclair(total)));
    assert.deepEqual([...vus].sort(), Array.from({ length: total - 2 }, (_, i) => i + 2), `${total} manches`);
  }
});

test('Nouvelle partie puis revanche : réglages repris, nouveaux mots à chaque fois', () => {
  let s = salle([A, B, C], {}, { reglages: { chrono: 90, manches: 8 } }); const vus = [];
  for (let p = 1; p <= 5; p++) {
    const e = J.nouvellePartie(s, IDS, [], T0, des(p)); s = { ...s, etat: e };
    assert.deepEqual([e.phase, e.partie, e.manche, e.total, e.chrono, e.duree, e.intro], ['ecriture', p, 1, 8, 90, 90000, J.INTRO]);
    assert.equal(e.cartes.length, 8); assert.ok(e.cartes.every((c) => !vus.includes(c)), 'aucun mot déjà joué'); vus.push(...e.cartes);
    assert.ok(e.eclair >= 2 && e.eclair <= 7);
  }
  assert.equal(new Set(vus).size, 40); // cinq parties de huit manches : tout le paquet y est passé
  const six = J.nouvellePartie(s, IDS, [], T0, des(9)); assert.deepEqual([...six.cartes].sort(), vus.slice(0, 8).sort(), 'ensuite, les mots les plus anciens reviennent');
  assert.equal(six.vues.length, 40); assert.deepEqual(six.vues.slice(-8), six.cartes);
  // Les mots déjà vus sur ce téléphone lors d'autres soirées passent après les autres.
  const autre = J.nouvellePartie(salle(), IDS, IDS.slice(0, 36), T0, des(2)); assert.deepEqual([...autre.cartes].sort(), ['M37', 'M38', 'M39', 'M40']);
  assert.ok(J.nouvellePartie(salle(), IDS, ['M99', 'M01'], T0).vues.every((id) => IDS.includes(id)), 'une carte retirée du jeu est oubliée');
});

test('Déroulé : écriture, vote, révélation, classement, manche suivante, podium', () => {
  let s = salle(); s.etat = J.nouvellePartie(s, IDS, [], T0, des(3)); s.etat.eclair = 2;
  const chrono = T0 + J.INTRO; const go = (e) => { s = { ...s, etat: e }; };
  for (let m = 1; m <= 4; m++) {
    const e = s.etat; assert.equal(e.phase, 'ecriture'); assert.equal(e.manche, m);
    assert.equal(e.duree, m === 2 ? 30000 : 60000, 'la manche éclair, et elle seule, tombe à 30 secondes'); assert.equal(J.estEclair(e), m === 2); assert.equal(J.estFinale(e), m === 4);
    s.manches[J.cleManche(e)] = { textes: { [A]: texte('un'), [B]: texte('deux') } };
    assert.equal(J.suivante(s, chrono + 1000, T0), null, 'on attend le troisième');
    s.manches[J.cleManche(e)].textes[C] = texte('trois');
    assert.equal(J.suivante(s, T0 + 10, T0), null, 'rien ne bouge pendant l’annonce');
    const v = J.suivante(s, chrono + 1000, T0, des(m)); assert.equal(v.phase, 'vote'); assert.deepEqual([...v.ordre].sort(), [A, B, C, O].sort()); go(v);
    s.manches[J.cleManche(v)].votes = { [A]: { vrai: O, drole: B }, [B]: { vrai: A, drole: A }, [C]: { vrai: O } };
    assert.equal(J.suivante(s, T0 + 1000, T0), null, 'il manque le vote « plus drôle » de C');
    s.manches[J.cleManche(v)].votes[C].drole = B;
    const r = J.suivante(s, T0 + 1000, T0); assert.equal(r.phase, 'revelation'); assert.deepEqual(r.ordre, v.ordre); go(r);
    assert.equal(J.suivante(s, T0 + 1e9, T0), null, 'la suite attend l’hôte');
    const c = J.continuer(r, T0); assert.equal(c.phase, 'classement'); go(c); go(J.continuer(c, T0));
  }
  assert.equal(s.etat.phase, 'podium'); assert.equal(J.continuer(s.etat, T0), null);
  // Par manche : A trouve (+2), reçoit le vote de B (+1) ; B est élu le plus drôle (+1) ; C trouve (+2). La dernière compte double.
  assert.deepEqual(J.scores(s), { [A]: 15, [B]: 5, [C]: 10 });
  assert.deepEqual(J.classement(s, T0).map((j) => [j.id, j.rang, j.score]), [[A, 1, 15], [C, 2, 10], [B, 3, 5]]);
  const lobby = J.retourSalon(s.etat, T0); assert.deepEqual([lobby.phase, lobby.partie, lobby.manche, lobby.vues.length], ['salon', 1, 0, 4]);
});

test('Fin du chrono : on ne coupe qu’après le délai de grâce, un retardataire passe la manche', () => {
  const s = salle([A, B, C, D]); s.etat = { ...J.nouvellePartie(s, IDS, [], T0, des(1)), eclair: 3 };
  s.manches.p1m1 = { textes: { [A]: texte('un'), [B]: texte('deux'), [C]: texte('') } };
  const fin = T0 + J.INTRO + 60000;
  assert.equal(J.suivante(s, fin + J.GRACE - 1, T0), null);
  const e = J.suivante(s, fin + J.GRACE, T0); assert.equal(e.phase, 'vote'); assert.deepEqual([...e.ordre].sort(), [A, B, O].sort(), 'ni C (rien écrit) ni D (rien envoyé)');
  // C et D passent la manche : on n'attend pas leur vote.
  s.etat = e; s.manches.p1m1.votes = { [A]: { vrai: O, drole: O }, [B]: { vrai: A, drole: A } };
  assert.equal(J.suivante(s, T0 + 5, T0).phase, 'revelation');
});

test('Moins de deux définitions : pas de vote possible, on révèle tout de suite', () => {
  for (const textes of [{ [A]: texte(''), [B]: texte(''), [C]: texte('') }, { [A]: texte('seul'), [B]: texte(''), [C]: texte('') }]) {
    const s = salle(); s.etat = J.nouvellePartie(s, IDS, [], T0, des(1)); s.manches.p1m1 = { textes };
    const e = J.suivante(s, T0 + J.INTRO, T0); assert.equal(e.phase, 'revelation'); assert.equal(e.ordre.length, 1 + Object.values(textes).filter(J.aEcrit).length);
    assert.deepEqual(J.scores({ ...s, etat: e }), textes[A].t ? { [A]: 0 } : {});
  }
});

test('Vote : fermeture au bout de deux minutes, ou par l’hôte', () => {
  const s = salle(); s.etat = J.nouvellePartie(s, IDS, [], T0, des(1)); s.manches.p1m1 = { textes: { [A]: texte('a'), [B]: texte('b'), [C]: texte('c') }, votes: { [A]: { vrai: O, drole: B } } };
  s.etat = J.suivante(s, T0 + J.INTRO, T0); assert.equal(s.etat.duree, 120000);
  assert.equal(J.suivante(s, T0 + 120000, T0), null); assert.equal(J.suivante(s, T0 + 120000 + J.GRACE, T0).phase, 'revelation');
  assert.equal(J.cloreVote(s.etat, T0).phase, 'revelation');
});

test('Téléphone coupé : attendu dix secondes, puis la partie continue sans lui', () => {
  const s = salle(); s.etat = J.nouvellePartie(s, IDS, [], T0, des(1)); const t = T0 + 20000;
  s.manches.p1m1 = { textes: { [A]: texte('a'), [B]: texte('b') } };
  s.presence[C] = { vu: t - 3000 }; assert.ok(J.estPresent(s, C, t)); assert.equal(J.suivante(s, t, T0), null, 'page rechargée : on l’attend');
  s.presence[C] = { vu: t - J.ABSENCE }; assert.ok(!J.estPresent(s, C, t)); assert.equal(J.suivante(s, t, T0).phase, 'vote');
  // Même chose pendant le vote.
  s.manches.p1m1.textes[C] = texte('c'); s.etat = J.suivante(s, t, T0); s.manches.p1m1.votes = { [A]: { vrai: O, drole: B }, [B]: { vrai: O, drole: A } };
  assert.equal(J.suivante(s, t, T0).phase, 'revelation');
  delete s.presence[C]; assert.ok(J.estPresent(s, C, T0 + 500), 'tout juste arrivé, pas encore signalé : il est là'); assert.ok(!J.estPresent(s, 'jinconnu', T0));
});

test('Hôte : le premier arrivé parmi les présents, sans rien écrire dans la base', () => {
  const s = salle(); const t = T0 + 60000; assert.equal(J.hote(s, t), A);
  s.presence[A] = { vu: t - 5000 }; assert.equal(J.hote(s, t), A, 'coupure brève : il garde la main');
  s.presence[A] = { vu: t - 11000 }; assert.equal(J.hote(s, t), B, 'parti pour de bon : au suivant');
  s.presence[A] = { c: { y: true } }; assert.equal(J.hote(s, t), A, 'revenu : il la retrouve');
  s.joueurs[A].parti = true; assert.equal(J.hote(s, t), B, 'il a quitté la salle');
  s.presence = {}; assert.equal(J.hote(s, t), B, 'plus personne en ligne : toujours un hôte désigné');
});

test('Points : +2 trouvé, +1 par vote reçu, +1 la plus drôle, le tout doublé à la fin', () => {
  const m = { textes: { [A]: texte('a'), [B]: texte('b'), [C]: texte('c'), [D]: texte('') }, votes: { [A]: { vrai: O, drole: C }, [B]: { vrai: A, drole: C }, [C]: { vrai: A, drole: B } } };
  const p = J.pointsManche(m, false);
  assert.deepEqual(p.joueurs[A], { trouve: 2, bluff: 2, drole: 0, total: 4 }); assert.deepEqual(p.joueurs[B], { trouve: 0, bluff: 0, drole: 0, total: 0 }); assert.deepEqual(p.joueurs[C], { trouve: 0, bluff: 0, drole: 1, total: 1 });
  assert.equal(p.joueurs[D], undefined, 'D a passé la manche'); assert.deepEqual(p.pour[A], [B, C]); assert.deepEqual(p.pour[O], [A]); assert.deepEqual(p.rires[C], [A, B]); assert.deepEqual(p.drolissimes, [C]);
  const f = J.pointsManche(m, true); for (const id of [A, B, C]) for (const k of ['trouve', 'bluff', 'drole', 'total']) assert.equal(f.joueurs[id][k], 2 * p.joueurs[id][k]);
});

test('La plus drôle : égalité partagée, officielle sans auteur, votes interdits ignorés', () => {
  const textes = { [A]: texte('a'), [B]: texte('b'), [C]: texte('c') };
  const egal = J.pointsManche({ textes, votes: { [A]: { drole: B }, [B]: { drole: C }, [C]: { drole: A } } }, false); assert.deepEqual([A, B, C].map((id) => egal.joueurs[id].drole), [1, 1, 1]);
  const off = J.pointsManche({ textes, votes: { [A]: { drole: O }, [B]: { drole: O }, [C]: { drole: A } } }, false); assert.deepEqual(off.drolissimes, [O]); assert.deepEqual([A, B, C].map((id) => off.joueurs[id].drole), [0, 0, 0]);
  const mixte = J.pointsManche({ textes, votes: { [A]: { drole: O }, [B]: { drole: A } } }, false); assert.equal(mixte.joueurs[A].drole, 1, 'à égalité avec l’officielle, le joueur marque quand même');
  const triche = J.pointsManche({ textes: { ...textes, [D]: texte('') }, votes: { [A]: { vrai: A, drole: A }, [D]: { vrai: O, drole: B }, [E]: { vrai: O, drole: B }, [B]: { vrai: E, drole: 'x' } } }, false);
  assert.deepEqual(Object.values(triche.joueurs).map((x) => x.total), [0, 0, 0], 'ni pour soi, ni quand on a passé la manche, ni pour rien'); assert.deepEqual(triche.drolissimes, []);
});

test('Classement : ex æquo, départs, absents qui n’ont pas joué, manche en cours', () => {
  const s = salle([A, B, C, D, E], { phase: 'vote', partie: 1, manche: 2, total: 4 }); const t = T0 + 1e6;
  s.manches = { p1m1: { textes: { [A]: texte('a'), [B]: texte('b'), [C]: texte('c') }, votes: { [A]: { vrai: O }, [B]: { vrai: O }, [C]: { vrai: O } } }, p1m2: { textes: { [A]: texte('a'), [B]: texte('b') }, votes: { [A]: { vrai: O } } } };
  s.joueurs[C].parti = true; s.presence[D] = { vu: T0 }; // D n'est jamais revenu et n'a rien joué ; E est là, sans avoir joué
  assert.deepEqual(J.classement(s, t).map((j) => [j.id, j.rang, j.score]), [[A, 1, 2], [B, 1, 2], [E, 3, 0]], 'la manche en cours de vote ne compte pas encore');
  s.etat.phase = 'revelation'; assert.deepEqual(J.classement(s, t).map((j) => [j.id, j.rang, j.score]), [[A, 1, 4], [B, 2, 2], [E, 3, 0]]);
  assert.deepEqual(J.classement(s, t, 1).map((j) => j.score), [2, 2, 0], 'classement d’avant la manche, pour l’animation');
});

test('Titres : ceux demandés vont aux bons joueurs, personne ne repart sans titre', () => {
  const s = salle([A, B, C, D, E], { phase: 'podium', partie: 1, manche: 4, total: 4, cartes: ['M01', 'M02', 'M03', 'M04'] }); s.manches = {};
  for (let m = 1; m <= 4; m++) s.manches['p1m' + m] = {
    textes: { [A]: texte('petit objet rond'), [B]: texte('drap'), [C]: texte('grand animal qui dort beaucoup trop le dimanche matin'), [D]: texte('truc bizarre'), [E]: texte(m === 1 ? 'machin' : '') },
    votes: { [A]: { vrai: O, drole: B }, [B]: { vrai: A, drole: A }, [C]: { vrai: A, drole: B }, [D]: { vrai: O, drole: B } }
  };
  const st = statistiques(s); assert.deepEqual(st[A], { recus: 8, pieges: 0, rires: 4, trouves: 4, ecrits: 4, mots: 12, passes: 0 }); assert.equal(st[E].passes, 3);
  const r = titres(s, T0); const noms = Object.fromEntries(Object.entries(r).map(([id, l]) => [id, l.map((x) => x.titre)]));
  assert.deepEqual(noms[A], ['Champion du Mot Bidon', 'Meilleur bluffeur']);
  assert.deepEqual(noms[B], ['Tombe dans tous les panneaux', 'Roi de la rigolade']);
  assert.deepEqual(noms[C], ['Tombe dans tous les panneaux'], 'ex æquo'); assert.deepEqual(noms[D], ['Flair de détective'], 'à égalité avec A, déjà titré'); assert.deepEqual(noms[E], ['Fan de la page blanche']);
  assert.equal(r[A][0].detail, '20\u00a0points', '4 points par manche (2 trouvés + 2 votes reçus), la dernière doublée'); assert.match(r[E][0].detail, /^3\u00a0manches passées/);
});

test('Titres : dix joueurs à égalité parfaite, un titre chacun, les mêmes sur tous les téléphones', () => {
  const ids = Array.from({ length: 10 }, (_, i) => 'jjoueur' + i); const s = salle(ids, { phase: 'podium', partie: 1, manche: 4, total: 4, cartes: ['M05', 'M06', 'M07', 'M08'] });
  for (let m = 1; m <= 4; m++) s.manches['p1m' + m] = { textes: Object.fromEntries(ids.map((id) => [id, texte('')])) };
  const r = titres(s, T0); assert.ok(ids.every((id) => r[id].length === 1)); assert.deepEqual(titres(structuredClone(s), T0 + 999999), r);
  assert.ok(!Object.values(r).flat().some((x) => x.cle === 'champion'), 'personne n’a marqué : pas de champion');
  assert.equal(new Set(Object.values(r).flat().map((x) => x.titre)).size, 10, 'tous différents');
});

test('Titres : partagés à trois au plus ; au-delà, un seul joueur les garde', () => {
  const ids = [A, B, C, D, E]; const s = salle(ids, { phase: 'podium', partie: 1, manche: 1, total: 4, cartes: ['M01', 'M02', 'M03', 'M04'] });
  // Chacun piège son voisin de gauche (cinq bluffeurs et cinq piégés à égalité) ; A, B et C font rire autant les uns que les autres.
  s.manches = { p1m1: { textes: Object.fromEntries(ids.map((id, i) => [id, texte('un deux trois'.slice(0, 2 + i * 2))])), votes: { [A]: { vrai: B, drole: B }, [B]: { vrai: C, drole: C }, [C]: { vrai: D, drole: A }, [D]: { vrai: E }, [E]: { vrai: A } } } };
  const r = titres(s, T0); const qui = (cle) => Object.keys(r).filter((id) => r[id].some((x) => x.cle === cle)); const rang = J.classement(s, T0);
  assert.deepEqual(qui('rigolade').sort(), [A, B, C].sort(), 'trois ex æquo partagent'); assert.deepEqual(qui('bluffeur'), [rang[0].id], 'le mieux classé des cinq'); assert.deepEqual(qui('panneaux'), [rang[4].id], 'le moins bien classé des cinq');
  assert.ok(ids.every((id) => r[id].length > 0));
});

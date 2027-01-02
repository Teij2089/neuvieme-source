// Les règles du jeu, sans écran ni réseau.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';

const H = 1000; const graine = (n) => () => { n = (n * 1103515245 + 12345) % 2 ** 31; return n / 2 ** 31; };
const ids = (n) => Array.from({ length: n }, (_, i) => 'j' + String.fromCharCode(97 + i).repeat(7));
const SALON = { phase: 'salon', partie: 0, manche: 0, coup: 0, debut: H };
const partie = (n = 6, total = 5, g = 1) => J.nouvellePartie(SALON, ids(n), total, H, graine(g));
const ok = (e, quoi) => { assert.ok(e, quoi); return e; };
// Joue un procès jusqu'au vote. `muets` : les témoins qui se taisent.
function plaider(e, muets = []) {
  const { accuse, juge, procureur, avocat } = e.roles; e = ok(J.ouvrirAudience(e, juge, H)); e = ok(J.jouerCarte(e, procureur, e.mains.charge[1], H)); e = ok(J.conclure(e, procureur, H));
  for (const id of J.temoins(e)) { e = ok(J.appeler(e, juge, id, H)); e = ok(J.temoigner(e, id, !muets.includes(id), H)); } if (e.phase === 'temoins') e = ok(J.cloreTemoignages(e, juge, H));
  e = ok(J.jouerCarte(e, avocat, e.mains.defense[0], H)); e = ok(J.conclure(e, juge, H), 'le juge peut reprendre la parole'); e = ok(J.jouerCarte(e, accuse, e.mains.repliques[2], H)); return ok(J.conclure(e, accuse, H));
}
const voter = (e, coupables) => Object.fromEntries(e.table.map((id) => [id, coupables.includes(id) ? 'coupable' : 'non']));

test('les cartes : assez de textes, tous différents, bien numérotés', () => {
  const n = Object.fromEntries(J.PAQUETS.map((p) => [p, Object.keys(J.CARTES[p]).length])); assert.ok(n.accusations >= 40); assert.ok(n.charge + n.defense >= 60); assert.ok(n.preuves >= 60); assert.ok(n.repliques >= 30);
  const textes = J.PAQUETS.flatMap((p) => Object.values(J.CARTES[p])); assert.equal(new Set(textes).size, textes.length); for (const t of textes) { assert.ok(t.length <= 110, t); assert.match(t, /[.?!»]$/, t); assert.ok(!/ [?!:»]|« /.test(t), `espace insécable : ${t}`); }
  for (const [p, l] of Object.entries({ accusations: 'A', charge: 'C', defense: 'D', preuves: 'P', repliques: 'R' })) assert.deepEqual(Object.keys(J.CARTES[p]), Array.from({ length: n[p] }, (_, i) => l + String(i + 1).padStart(2, '0')));
  for (const t of Object.values(J.CARTES.accusations)) assert.match(t, /^A /, 'se lit après « la cour reproche à… »');
  // Une partie de dix manches à dix joueurs ne montre jamais deux fois la même carte.
  assert.ok(n.preuves >= 60 && n.charge >= 30 && n.defense >= 30);
});

test('distribution : de 4 à 10 joueurs, quatre rôles distincts, trois cartes chacun, une preuve par témoin', () => {
  for (let n = 4; n <= 10; n++) {
    const e = partie(n, 5, n); const roles = Object.values(e.roles); assert.equal(new Set(roles).size, 4); assert.equal(e.phase, 'lecture'); assert.equal(e.manche, 1); assert.ok(J.CARTES.accusations[e.affaire]);
    for (const [p, l] of [['charge', 'C'], ['defense', 'D'], ['repliques', 'R']]) { assert.equal(new Set(e.mains[p]).size, 3); assert.ok(e.mains[p].every((c) => c[0] === l)); }
    assert.equal(J.temoins(e).length, n - 4); assert.deepEqual(Object.keys(e.preuves).sort(), J.temoins(e).sort()); assert.equal(new Set(Object.values(e.preuves)).size, n - 4); assert.ok(e.table.every((id) => e.points[id] === 0));
  }
  for (const n of [3, 11]) assert.equal(partie(n), null); for (const total of [2, 11, 4.5]) assert.equal(partie(6, total), null);
});

test('les rôles tournent : en autant de manches que de joueurs, chacun tient chaque rôle une fois', () => {
  for (const n of [4, 7, 10]) {
    let e = partie(n, 10); const vus = Object.fromEntries(J.ROLES.map((r) => [r, []])); for (let i = 0; i < n; i++) { for (const r of J.ROLES) vus[r].push(e.roles[r]); e = J.rendreVerdict(plaider(e), {}, H); if (i < n - 1) e = J.procesSuivant(e, e.table, H, graine(i)); }
    for (const r of J.ROLES) assert.equal(new Set(vus[r]).size, n, r);
  }
});

test('chacun à son tour : personne ne joue à la place d’un autre', () => {
  let e = partie(6); const { accuse, juge, procureur, avocat } = e.roles; const [t1, t2] = J.temoins(e);
  assert.equal(J.ouvrirAudience(e, accuse, H), null); assert.equal(J.jouerCarte(e, procureur, e.mains.charge[0], H), null); e = J.ouvrirAudience(e, juge, H); assert.equal(e.phase, 'accusation');
  assert.equal(J.jouerCarte(e, avocat, e.mains.charge[0], H), null); assert.equal(J.jouerCarte(e, procureur, e.mains.defense[0], H), null, 'pas une carte d’un autre'); assert.equal(J.conclure(e, procureur, H), null, 'il faut jouer une carte d’abord');
  e = J.jouerCarte(e, procureur, e.mains.charge[0], H); assert.equal(J.jouerCarte(e, procureur, e.mains.charge[1], H), null, 'une seule carte'); assert.equal(J.conclure(e, accuse, H), null); e = J.conclure(e, procureur, H); assert.equal(e.phase, 'temoins');
  assert.equal(J.temoigner(e, t1, true, H), null, 'pas sans la parole'); assert.equal(J.appeler(e, t1, t1, H), null); assert.equal(J.appeler(e, juge, accuse, H), null); e = J.appeler(e, juge, t1, H); assert.equal(J.temoigner(e, t2, true, H), null); assert.equal(J.appeler(e, juge, t2, H), null); assert.equal(J.cloreTemoignages(e, juge, H), null);
  e = J.temoigner(e, t1, true, H); assert.equal(J.appeler(e, juge, t1, H), null, 'un témoin ne passe qu’une fois'); e = J.cloreTemoignages(e, juge, H); assert.equal(e.phase, 'defense'); assert.deepEqual(e.presentees, [t1]);
});

test('les points : acquitté, condamné, preuves présentées', () => {
  const vote = plaider(partie(6)); const { accuse, juge, procureur, avocat } = vote.roles; const [t1, t2] = J.temoins(vote);
  const acquitte = J.rendreVerdict(vote, voter(vote, [procureur]), H); assert.equal(acquitte.verdict, 'acquitte'); assert.deepEqual(acquitte.points, { ...Object.fromEntries(vote.table.map((id) => [id, 0])), [accuse]: 2, [avocat]: 2, [t1]: 1, [t2]: 1 });
  const condamne = J.rendreVerdict(vote, voter(vote, [procureur, juge, t1, t2]), H); assert.equal(condamne.verdict, 'coupable'); assert.deepEqual(condamne.points, { ...Object.fromEntries(vote.table.map((id) => [id, 0])), [procureur]: 2, [t1]: 1, [t2]: 1 });
  const muet = plaider(partie(6), [t1]); assert.equal(J.rendreVerdict(muet, {}, H).points[t1], 0, 'un témoin muet ne marque rien');
  const suite = J.procesSuivant(condamne, condamne.table, H); assert.deepEqual(suite.points, condamne.points, 'les points se gardent d’une manche à l’autre'); assert.equal(J.rendreVerdict(partie(6), {}, H), null, 'pas de verdict avant le vote');
});

test('égalité : la voix du juge l’emporte ; sans elle, le doute profite à l’accusé', () => {
  const [a, b, c, d] = ids(4); assert.equal(J.depouiller({ [a]: 'non', [b]: 'coupable', [c]: 'coupable', [d]: 'non' }, b), 'coupable'); assert.equal(J.depouiller({ [a]: 'non', [b]: 'non', [c]: 'coupable', [d]: 'coupable' }, b), 'acquitte');
  assert.equal(J.depouiller({ [a]: 'non', [c]: 'coupable' }, b), 'acquitte'); assert.equal(J.depouiller({}, b), 'acquitte'); assert.equal(J.depouiller({ [b]: 'non', [c]: 'coupable', [d]: 'coupable' }, b), 'coupable', 'le juge ne renverse pas une majorité');
});

test('à quatre joueurs, pas de témoin : l’accusation mène à la défense', () => { let e = partie(4); e = J.ouvrirAudience(e, e.roles.juge, H); e = J.jouerCarte(e, e.roles.procureur, e.mains.charge[0], H); assert.equal(J.conclure(e, e.roles.procureur, H).phase, 'defense'); });

const salle = (e, plus = {}) => ({ etat: e, joueurs: Object.fromEntries(e.table.map((id, i) => [id, { nom: id, couleur: i, arrivee: i }])), presence: {}, ...plus });
test('le sablier : une partie sans personne aux commandes va jusqu’au bout', () => {
  for (const n of [4, 6, 10]) {
    let e = partie(n, 3); let t = 0; const phases = new Set(); for (let i = 0; e.phase !== 'podium'; i++) { assert.ok(i < 200); phases.add(e.phase); assert.ok(J.duree(e) >= 30000); e = { ...e, debut: t }; assert.equal(J.suivante(salle(e), t + J.duree(e) - 1, t), null, 'pas avant la fin'); t += J.duree(e) + 500; e = ok(J.suivante(salle(e), t, t)); }
    assert.equal(e.manche, 3); assert.equal(phases.size, n === 4 ? 6 : 7);
  }
});
test('le vote se ferme dès que tout le monde a voté ; les votes d’une autre manche ne comptent pas', () => {
  const e = { ...plaider(partie(5)), debut: 0 }; const votes = Object.fromEntries(e.table.map((id) => [id, { cle: J.cle(e), v: 'coupable' }])); const [un] = e.table;
  assert.equal(J.suivante(salle(e, { votes }), 1, 1).verdict, 'coupable'); assert.equal(J.suivante(salle(e, { votes: { ...votes, [un]: { cle: J.cle(e) - 1, v: 'coupable' } } }), 1, 1), null);
  const s = salle(e, { votes: { ...votes, [un]: null } }); delete s.votes[un]; s.joueurs[un].parti = true; assert.ok(J.suivante(s, 1, 1), 'on n’attend pas un joueur parti');
});
test('joueurs partis et retardataires : la table se refait entre deux procès', () => {
  const e = J.rendreVerdict(plaider(partie(6)), {}, H); const { accuse, juge } = e.roles; const nouveau = 'jzzzzzzz'; const assis = [...e.table.filter((id) => id !== juge), nouveau]; const f = J.procesSuivant(e, assis, H);
  assert.equal(f.table.at(-1), nouveau); assert.ok(!f.table.includes(juge)); assert.equal(f.points[nouveau], 0); assert.equal(f.points[accuse], 2); assert.equal(f.points[juge], 0, 'les points du joueur parti sont gardés'); assert.equal(f.roles.accuse, e.roles.procureur, 'le suivant encore assis');
  assert.equal(J.procesSuivant(e, e.table.slice(0, 3), H).phase, 'podium', 'à trois, la partie s’arrête'); const s = salle({ ...partie(6), debut: 0 }); s.joueurs[s.etat.roles.juge].parti = true; assert.equal(J.suivante(s, 1, 1).phase, 'accusation', 'le juge est parti : on n’attend pas');
});
test('les cartes ne se répètent pas dans une partie, même la plus longue', () => {
  let e = partie(10, 10); const vues = []; for (;;) { vues.push(e.affaire, ...Object.values(e.mains).flat(), ...Object.values(e.preuves)); e = J.procesSuivant(J.rendreVerdict(plaider(e), {}, H), e.table, H); if (e.phase === 'podium') break; } assert.equal(vues.length, 10 * 16); assert.equal(new Set(vues).size, vues.length);
  const r = J.nouvellePartie(e, e.table, 3, H); assert.equal(r.partie, 2); assert.ok(Object.values(r.points).every((p) => p === 0)); assert.ok(!vues.includes(r.affaire), 'la revanche continue les paquets');
  for (const m of Object.values(r.mains)) assert.equal(new Set(m).size, 3, 'paquet remélangé : pas de doublon en main');
});
test('objections : réservées au juge, deux par manche, jamais après le verdict', () => {
  const e = partie(6); const { juge, accuse } = e.roles; const avec = (n, c = J.cle(e)) => salle(e, { objection: { cle: c, n } }); assert.ok(J.objectionPossible(salle(e), juge)); assert.ok(!J.objectionPossible(salle(e), accuse)); assert.ok(J.objectionPossible(avec(1), juge)); assert.ok(!J.objectionPossible(avec(2), juge)); assert.ok(J.objectionPossible(avec(2, J.cle(e) - 1), juge), 'le compte repart à chaque manche');
  assert.ok(!J.objectionPossible(salle(J.rendreVerdict(plaider(e), {}, H)), juge));
});
test('classement : les ex æquo partagent leur rang', () => { const e = partie(5); const [a, b, c, d, f] = e.table; e.points = { [a]: 3, [b]: 5, [c]: 5, [d]: 0, [f]: 3 }; assert.deepEqual(J.classement(e).map((j) => [j.id, j.rang]), [[b, 1], [c, 1], [a, 3], [f, 3], [d, 5]]); });
test('l’état survit à la base : rangé puis relu, il est identique', () => {
  const nu = (e) => JSON.parse(JSON.stringify(e), (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).filter(([, x]) => x !== null)) : v)); for (const e of [partie(4), plaider(partie(10)), J.rendreVerdict(plaider(partie(7)), {}, H)]) assert.deepEqual(J.relire(nu(J.ranger(e))), e);
});

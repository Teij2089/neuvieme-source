// Les règles du jeu, sans écran ni réseau. Les attentes viennent de REGLES.md, pas du code.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import test from 'node:test';
import { ecrit, lireCartes } from '../outils/cartes.mjs';
import * as J from '../src/jeu.js';

const H = 1000; const graine = (n) => () => { n = (n * 1103515245 + 12345) % 2 ** 31; return n / 2 ** 31; };
const ids = (n) => Array.from({ length: n }, (_, i) => 'j' + String.fromCharCode(97 + i).repeat(7)); const [A, B, C, D] = ids(4);
const partie = (n = 3, g = 1) => J.nouvellePartie(ids(n), A, 1, H, graine(g));
// Une situation sur mesure : { A: ['M01', ['I01'], points] }. Les menus tenus et les cartes posées sortent des paquets.
function situation(places, { marche = [], chef = A, plus = {} } = {}) {
  const e = partie(Object.keys(places).length); const tenus = Object.values(places).map(([m]) => m); const poses = [...marche, ...Object.values(places).flatMap(([, g]) => g)];
  const cartes = lireCartes(); const paquet = (n) => ({ pioche: cartes.menus.filter((m) => m.niveau === n && !tenus.includes(m.id)).map((m) => m.id), defausse: [] });
  return { ...e, phase: 'sens', chef, marche, table: Object.keys(places), pioche: cartes.ingredients.map((c) => c.id).filter((c) => !poses.includes(c)), menus: { jour: paquet('jour'), gourmand: paquet('gourmand'), degustation: paquet('degustation') },
    places: Object.fromEntries(Object.entries(places).map(([id, [menu, garde, points = 0]]) => [id, { menu, garde, points, servis: 0 }])), ...plus };
}
const jouer = (e, sens, prises) => prises.reduce((x, [id, c]) => { const y = J.prendre(x, id, c, H); assert.ok(y, `${id} prend ${c}`); return y; }, J.choisirSens(e, sens, H));

test('le contenu : 80 ingrédients et 40 menus, tels que validés', () => {
  const { ingredients, menus } = lireCartes(); assert.equal(fs.readFileSync(new URL('../cartes.json', import.meta.url), 'utf8'), ecrit({ ingredients, menus }), 'cartes.json n’est pas à jour : npm run cartes');
  assert.equal(crypto.createHash('sha256').update(JSON.stringify([ingredients, menus])).digest('hex'), '3601b590e7a8ece45640308227f8d12d0e7713ab7029710e17db9c968bb931e5', 'contenu modifié : si c’est voulu, mettre à jour cette empreinte');
  assert.deepEqual(ingredients.map((c) => c.id), Array.from({ length: 80 }, (_, i) => `I${String(i + 1).padStart(2, '0')}`)); assert.deepEqual(menus.map((c) => c.id), Array.from({ length: 40 }, (_, i) => `M${String(i + 1).padStart(2, '0')}`));
  assert.equal(new Set(ingredients.map((c) => c.nom)).size, 80); assert.equal(new Set(menus.map((c) => c.nom)).size, 40); assert.equal(new Set(menus.map((m) => JSON.stringify(J.ORDRE_FAMILLES.map((f) => m.familles[f] || 0)))).size, 40, '40 combinaisons différentes');
  for (const f of 'FLPSB') { assert.equal(ingredients.filter((c) => c.famille === f).length, 16); assert.deepEqual(['jour', 'gourmand', 'degustation'].map((n) => menus.filter((m) => m.niveau === n && m.familles[f]).length), [6, 9, 9]); }
  for (const [n, nb, cases] of [['jour', 10, '1,1,1'], ['gourmand', 15, '1,1,2'], ['degustation', 15, '1,2,2']]) { const l = menus.filter((m) => m.niveau === n); assert.equal(l.length, nb); for (const m of l) assert.equal(Object.values(m.familles).sort().join(), cases, m.id); }
});

test('mise en place : un menu du jour différent pour chacun, garde-manger vide, le plus jeune commence', () => {
  for (let n = 3; n <= 10; n++) {
    const e = J.nouvellePartie(ids(n), ids(n)[n - 1], 1, H, graine(n)); const menus = Object.values(e.places).map((p) => p.menu);
    assert.equal(e.chef, ids(n)[n - 1]); assert.equal(new Set(menus).size, n); for (const m of menus) assert.equal(J.MENUS[m].niveau, 'jour'); assert.ok(Object.values(e.places).every((p) => !p.garde.length && p.points === 0));
    assert.deepEqual([e.menus.jour.pioche.length, e.menus.gourmand.pioche.length, e.menus.degustation.pioche.length], [10 - n, 15, 15]); for (const [niveau, { pioche }] of Object.entries(e.menus)) for (const m of pioche) assert.equal(J.MENUS[m].niveau, niveau, 'trois paquets séparés');
    assert.equal(new Set(e.pioche).size, 80); assert.equal(J.reveler(e, H).marche.length, n + 1, 'N+1 cartes au marché');
  }
  for (const n of [2, 11]) assert.equal(J.nouvellePartie(ids(n), A, 1, H), null, `${n} joueurs : refusé`); assert.equal(J.nouvellePartie(ids(3), 'jzzzzzzz', 1, H), null); assert.equal(J.nouvellePartie(ids(3), null, 1, H), null);
});

test('le chef de rang est servi en premier, dans les deux sens', () => {
  assert.deepEqual(J.ordreDeService([A, B, C, D], B, 'horaire'), [B, C, D, A]); assert.deepEqual(J.ordreDeService([A, B, C, D], B, 'antihoraire'), [B, A, D, C]);
  let e = J.reveler(partie(4), H); assert.equal(J.prendre(e, A, e.marche[0], H), null, 'pas de service avant le choix du sens'); assert.equal(J.choisirSens(e, 'diagonale', H), null);
  e = J.choisirSens(e, 'antihoraire', H); assert.deepEqual(e.ordre, [A, D, C, B]); assert.equal(J.attendu(e), A); assert.equal(J.prendre(e, B, e.marche[0], H), null, 'chacun son tour'); assert.equal(J.prendre(e, A, e.pioche[0], H), null, 'seulement une carte du marché');
  const c = e.marche[2]; const f = J.prendre(e, A, c, H); assert.deepEqual(f.places[A].garde, [c]); assert.ok(!f.marche.includes(c), 'la carte prise quitte le marché'); assert.equal(J.attendu(f), D); assert.equal(f.coup, e.coup + 1);
});

test('fin de manche : la carte restante est défaussée et le rôle passe au joueur suivant, dans le sens horaire', () => {
  for (const sens of ['horaire', 'antihoraire']) {
    let e = J.choisirSens(J.reveler(partie(3), H), sens, H); for (let i = 0; i < 3; i++) { assert.equal(e.phase, 'service'); e = J.prendre(e, J.attendu(e), e.marche[0], H); }
    assert.equal(e.phase, 'marche'); assert.equal(e.manche, 2); assert.equal(e.chef, B, 'toujours le suivant dans le sens des aiguilles d’une montre'); assert.deepEqual(e.defausse, [e.reste]); assert.deepEqual(e.marche, []); assert.equal(e.coups.length, 3);
  }
});

test('vérifier un menu, familles en double comprises', () => {
  assert.ok(J.estComplet('M01', ['I01', 'I17', 'I33'])); assert.ok(!J.estComplet('M01', ['I01', 'I02', 'I17']), 'deux Fruits ne remplacent pas un Laitier'); assert.ok(J.estComplet('M01', ['I01', 'I02', 'I17', 'I33', 'I80']), 'des cartes en trop ne gênent pas');
  assert.ok(!J.estComplet('M11', ['I17', 'I33', 'I49']), 'M11 : une seule Sucrerie sur deux'); assert.ok(J.estComplet('M11', ['I17', 'I33', 'I49', 'I50'])); assert.ok(!J.estComplet('M11', ['I17', 'I18', 'I33', 'I49']), 'deux Légumes ne remplacent pas deux Sucreries');
  assert.ok(!J.estComplet('M34', ['I01', 'I02', 'I17', 'I49'])); assert.ok(!J.estComplet('M34', ['I01', 'I17', 'I18', 'I49', 'I50'])); assert.ok(J.estComplet('M34', ['I01', 'I02', 'I17', 'I18', 'I49'])); assert.ok(!J.estComplet('M34', []));
});

test('servir est obligatoire et immédiat ; les autres cartes restent ; le menu suivant est d’un niveau au-dessus', () => {
  const e = situation({ [A]: ['M01', ['I01', 'I17', 'I49']], [B]: ['M02', []], [C]: ['M03', []] }, { marche: ['I33', 'I02', 'I03', 'I04'] }); const f = jouer(e, 'horaire', [[A, 'I33']]);
  assert.equal(f.phase, 'service'); assert.equal(J.attendu(f), B); assert.equal(f.places[A].points, 4, 'menu du jour : 4 points, sans pourboire pour son propre menu'); assert.deepEqual(f.places[A].garde, ['I49']); assert.deepEqual([...f.defausse].sort(), ['I01', 'I17', 'I33']); assert.deepEqual(f.menus.jour.defausse, ['M01']); assert.equal(J.MENUS[f.places[A].menu].niveau, 'gourmand');
  assert.deepEqual(f.coups, [{ j: A, c: 'I33', m: 'M01', u: ['I01', 'I17', 'I33'] }]);
});

test('le joueur choisit ses cartes quand il y a le choix', () => {
  const e = situation({ [A]: ['M01', ['I01', 'I02', 'I17']], [B]: ['M02', []], [C]: ['M03', []] }, { marche: ['I33', 'I03', 'I04', 'I05'] }); const f = jouer(e, 'horaire', [[A, 'I33']]);
  assert.equal(f.phase, 'choix'); assert.equal(J.attendu(f), A); assert.equal(f.places[A].points, 0); assert.equal(J.prendre(f, B, 'I03', H), null, 'les suivants attendent'); assert.equal(J.choisirCartes(f, B, ['I01', 'I17', 'I33'], H), null);
  for (const l of [[], ['I01', 'I17'], ['I01', 'I02', 'I17'], ['I01', 'I02', 'I17', 'I33'], ['I01', 'I01', 'I33'], ['I05', 'I17', 'I33']]) assert.equal(J.choisirCartes(f, A, l, H), null, `${l} : refusé`);
  const g = J.choisirCartes(f, A, ['I33', 'I02', 'I17'], H); assert.deepEqual(g.places[A].garde, ['I01']); assert.equal(g.places[A].points, 4); assert.equal(g.phase, 'service'); assert.equal(J.attendu(g), B);
  // Des cartes en trop, mais d'une famille que le menu ne demande pas : rien à choisir.
  assert.ok(!J.aLeChoix('M01', ['I01', 'I17', 'I33', 'I49', 'I50'])); assert.ok(J.aLeChoix('M11', ['I17', 'I33', 'I49', 'I50', 'I51']));
});

test('pourboire : +1 au chef de rang de la manche par menu servi par un autre, jamais pour le sien', () => {
  const e = situation({ [A]: ['M01', ['I01', 'I17']], [B]: ['M02', ['I02', 'I18']], [C]: ['M12', ['I03', 'I19', 'I20'], 2] }, { marche: ['I33', 'I49', 'I34', 'I80'], chef: B });
  const f = jouer(e, 'antihoraire', [[B, 'I49'], [A, 'I33'], [C, 'I34']]); assert.deepEqual(f.ordre, [B, A, C]); assert.deepEqual([A, B, C].map((x) => f.places[x].points), [4, 4 + 1 + 1, 2 + 6]); assert.deepEqual(f.coups.map((c) => c.p), [undefined, B, B]); assert.equal(f.chef, C, 'le pourboire va au chef de la manche, pas au suivant');
});

test('progression : jour (4) → gourmand (6) → dégustation (8) → dégustation', () => {
  for (const [menu, garde, prise, points, suivant] of [['M01', ['I01', 'I17'], 'I33', 4, 'gourmand'], ['M11', ['I17', 'I33', 'I49'], 'I50', 6, 'degustation'], ['M34', ['I01', 'I02', 'I17', 'I18'], 'I49', 8, 'degustation']]) {
    const f = jouer(situation({ [A]: [menu, garde], [B]: ['M02', []], [C]: ['M03', []] }, { marche: [prise, 'I80', 'I79', 'I78'] }), 'horaire', [[A, prise]]); assert.equal(f.places[A].points, points); assert.equal(J.MENUS[f.places[A].menu].niveau, suivant); assert.notEqual(f.places[A].menu, menu); assert.equal(f.places[A].servis, 1);
    assert.ok(f.menus[J.MENUS[menu].niveau].defausse.includes(menu), 'le menu servi va dans la défausse de son paquet');
  }
});

test('un seul service par manche : un nouveau menu déjà complet attend la manche suivante', () => {
  const e = situation({ [A]: ['M01', ['I01', 'I17', 'I18', 'I34', 'I49', 'I50']], [B]: ['M02', []], [C]: ['M03', []] }, { marche: ['I33', 'I65', 'I66', 'I67'] }); e.menus.gourmand.pioche = ['M11', ...e.menus.gourmand.pioche.filter((m) => m !== 'M11')];
  let f = jouer(e, 'horaire', [[A, 'I33']]); f = J.choisirCartes(f, A, ['I01', 'I17', 'I33'], H); assert.equal(f.places[A].menu, 'M11'); assert.ok(J.estComplet('M11', f.places[A].garde), 'déjà complet dès sa réception'); assert.equal(f.places[A].points, 4); assert.equal(J.attendu(f), B);
  f = J.prendre(J.prendre(f, B, 'I65', H), C, 'I66', H); assert.equal(f.phase, 'marche'); assert.equal(f.places[A].points, 4, 'toujours pas servi');
  f = { ...J.reveler(f, H), marche: ['I68', 'I69', 'I70', 'I71'] }; f = jouer(f, 'horaire', [[B, 'I68'], [C, 'I69'], [A, 'I70']]); assert.equal(f.places[A].points, 10, 'servi à la manche suivante, après avoir pris sa carte'); assert.equal(f.places[B].points, 1);
});

test('paquet de menus vide : sa défausse est mélangée pour le refaire', () => {
  const e = situation({ [A]: ['M34', ['I01', 'I02', 'I17', 'I18']], [B]: ['M02', []], [C]: ['M03', []] }, { marche: ['I49', 'I80', 'I79', 'I78'] }); e.menus.degustation = { pioche: [], defausse: ['M26', 'M27'] };
  const f = jouer(e, 'horaire', [[A, 'I49']]); const { pioche, defausse } = f.menus.degustation; assert.deepEqual(defausse, []); assert.deepEqual([f.places[A].menu, ...pioche].sort(), ['M26', 'M27', 'M34']);
});

test('pioche d’ingrédients vide : la défausse la refait, dès qu’elle est vide', () => {
  const e = { ...partie(3), pioche: ['I01', 'I02'], defausse: ['I03', 'I04', 'I05'] }; const f = J.reveler(e, H); assert.deepEqual(f.marche.slice(0, 2), ['I01', 'I02']); assert.equal(f.marche.length, 4); assert.equal(f.pioche.length, 1); assert.deepEqual(f.defausse, []); assert.equal(f.court, false); assert.deepEqual([...f.marche, ...f.pioche].sort(), ['I01', 'I02', 'I03', 'I04', 'I05']);
  const g = J.reveler({ ...partie(3), pioche: ['I01', 'I02', 'I03', 'I04'], defausse: ['I05'] }, H); assert.deepEqual([g.marche.length, g.pioche, g.defausse], [4, ['I05'], []], 'refaite aussitôt, même après la dernière carte révélée'); assert.equal(J.reveler({ ...partie(3), pioche: ['I01', 'I02', 'I03', 'I04'], defausse: [] }, H).court, false, 'juste assez');
});

test('marché incomplet : les derniers ne prennent rien, ne servent rien, et la partie s’arrête', () => {
  const e = { ...situation({ [A]: ['M01', [], 3], [B]: ['M02', ['I02', 'I18']], [C]: ['M06', ['I03', 'I50', 'I80'], 5] }, {}), phase: 'marche', pioche: ['I49'], defausse: ['I33'] }; const f = J.reveler(e, H); assert.equal(f.marche.length, 2); assert.equal(f.court, true);
  const g = jouer(f, 'horaire', [[A, 'I33'], [B, 'I49']]); assert.equal(g.phase, 'podium', 'arrêt même sans 20 points'); assert.deepEqual([A, B, C].map((x) => g.places[x].points), [4, 4, 5]); assert.equal(g.places[C].garde.length, 3, 'C avait son menu complet, mais n’a pas pris de carte : rien n’est servi'); assert.equal(g.reste, null); assert.equal(J.classement(g)[0].id, C);
  const juste = J.reveler({ ...e, pioche: ['I49', 'I33', 'I34'], defausse: [] }, H); const fin = jouer(juste, 'horaire', [[A, 'I33'], [B, 'I49'], [C, 'I34']]); assert.equal(fin.phase, 'podium', 'N cartes au lieu de N+1 : tous servis, puis arrêt');
  const rien = J.reveler({ ...e, pioche: [], defausse: [] }, H); assert.equal(rien.marche.length, 0); assert.equal(J.choisirSens(rien, 'horaire', H).phase, 'podium');
});

test('fin de partie : à 20 points, mais seulement à la fin de la manche', () => {
  const depart = (points) => situation({ [A]: ['M01', ['I01', 'I17'], points], [B]: ['M02', ['I02', 'I18'], 18], [C]: ['M03', []] }, { marche: ['I33', 'I49', 'I34', 'I35'] });
  let e = jouer(depart(16), 'horaire', [[A, 'I33']]); assert.equal(e.places[A].points, 20); assert.equal(e.phase, 'service', 'la manche se termine'); e = J.prendre(e, B, 'I49', H); assert.equal(e.places[B].points, 22, 'B dépasse A dans la même manche'); e = J.prendre(e, C, 'I34', H); assert.equal(e.phase, 'podium'); const l = J.classement(e); assert.deepEqual(l.map((j) => [j.id, j.points, j.rang]), [[B, 22, 1], [A, 21, 2], [C, 0, 3]]); assert.equal(J.departage(l), false); assert.deepEqual(e.defausse.includes('I35'), true);
  const f = jouer(situation({ [A]: ['M01', [], 19], [B]: ['M02', [], 0], [C]: ['M03', [], 0] }, { marche: ['I33', 'I49', 'I34', 'I35'] }), 'horaire', [[A, 'I33'], [B, 'I49'], [C, 'I34']]); assert.equal(f.phase, 'marche', '19 points : on continue');
  assert.equal(jouer(situation({ [A]: ['M01', [], 19], [B]: ['M02', ['I02', 'I18'], 0], [C]: ['M03', [], 0] }, { marche: ['I33', 'I49', 'I34', 'I35'] }), 'horaire', [[A, 'I33'], [B, 'I49'], [C, 'I34']]).phase, 'podium', 'le pourboire peut faire atteindre 20');
});

test('égalité en tête : le premier servi de la dernière manche l’emporte', () => {
  const fin = (sens, chef, points) => { const e = situation(Object.fromEntries([A, B, C, D].map((x, i) => [x, ['M0' + (i + 1), [], points[i]]])), { marche: ['I33', 'I34', 'I35', 'I36', 'I37'], chef }); return J.classement(jouer(e, sens, J.ordreDeService([A, B, C, D], chef, sens).map((x, i) => [x, 'I' + (33 + i)]))); };
  let l = fin('horaire', B, [20, 20, 5, 20]); assert.deepEqual(l.map((j) => j.id), [B, D, A, C], 'le chef de rang, à égalité, l’emporte'); assert.deepEqual(l.map((j) => j.rang), [1, 2, 2, 4], 'le départage ne vaut que pour la première place'); assert.ok(J.departage(l));
  assert.equal(fin('horaire', B, [20, 3, 5, 20])[0].id, D); assert.equal(fin('antihoraire', B, [20, 3, 5, 20])[0].id, A, 'l’autre sens change le vainqueur'); l = fin('horaire', A, [3, 7, 21, 7]); assert.deepEqual(l.map((j) => j.rang), [1, 2, 2, 4]); assert.equal(J.departage(l), false);
});

test('mille parties au hasard : aucune carte perdue, aucun coup bloqué, toutes les fins sont justes', () => {
  let courts = 0;
  for (let g = 1; g <= 1000; g++) {
    const n = 3 + (g % 8); const r = graine(g); let e = J.nouvellePartie(ids(n), ids(n)[g % n], 1, H, r); let coups = 0; const points = Object.fromEntries(ids(n).map((x) => [x, 0]));
    while (e.phase !== 'podium') {
      assert.ok(++coups < 5000, 'partie sans fin'); const avant = e; const id = J.attendu(e); const au = (l) => l[Math.floor(r() * l.length)];
      if (e.phase === 'marche') e = J.reveler(e, H, r); else if (e.phase === 'sens') e = J.choisirSens(e, au(['horaire', 'antihoraire']), H);
      else if (e.phase === 'service') e = g % 2 ? J.jouerPour(e, H, r) : J.prendre(e, id, au(e.marche), H, r); else { const p = e.places[id]; const besoin = { ...J.MENUS[p.menu].familles }; e = J.choisirCartes(e, id, J.melanger(p.garde, r).filter((c) => besoin[J.familleDe(c)]-- > 0), H, r); }
      assert.ok(e, `coup bloqué en phase ${avant.phase}`); assert.equal(e.coup, avant.coup + 1);
      const cartes = [...e.pioche, ...e.defausse, ...e.marche, ...Object.values(e.places).flatMap((p) => p.garde)]; assert.equal(cartes.length, 80); assert.equal(new Set(cartes).size, 80); const menus = [...Object.values(e.menus).flatMap((m) => [...m.pioche, ...m.defausse]), ...Object.values(e.places).map((p) => p.menu)]; assert.equal(new Set(menus).size, 40); assert.equal(menus.length, 40);
      assert.deepEqual(J.relire(JSON.parse(JSON.stringify(sansVide(J.ranger(e))))), e, 'aller et retour dans la base');
      if (e.phase === 'marche' || e.phase === 'podium') { for (const c of e.coups) if (c.m) { points[c.j] += { jour: 4, gourmand: 6, degustation: 8 }[J.MENUS[c.m].niveau]; if (c.j !== e.ordre[0]) points[e.ordre[0]] += 1; } for (const x of ids(n)) assert.equal(e.places[x].points, points[x], 'points recomptés à la main'); if (e.phase === 'marche') assert.ok(Math.max(...Object.values(points)) < 20); }
    }
    if (e.court) courts++; else assert.ok(Math.max(...Object.values(points)) >= 20);
  }
  assert.ok(courts > 0, 'le marché incomplet s’est présenté');
});
// Comme la base : les null et les objets vides disparaissent.
function sansVide(v) { if (v === null || typeof v !== 'object') return v; const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sansVide(x)]).filter(([, x]) => x !== null && x !== undefined)); return Object.keys(o).length ? o : null; }

test('un joueur part : son coup se joue tout seul, puis sa place se libère', () => {
  const joueurs = (partis) => Object.fromEntries(ids(4).map((id, i) => [id, { nom: id, couleur: i, arrivee: i, ...(partis.includes(id) && { parti: true }) }])); const place = (e, partis) => J.suivante({ etat: e, joueurs: joueurs(partis) }, H);
  let e = J.choisirSens(J.reveler(partie(4), H), 'horaire', H); assert.equal(place(e, [B]), null, 'pas encore son tour'); assert.equal(place(e, []), null); e = J.prendre(e, A, e.marche[0], H); e = place(e, [B]); assert.equal(J.attendu(e), C, 'le coup de B est joué'); assert.equal(e.table.length, 4);
  e = J.prendre(J.prendre(e, C, e.marche[0], H), D, e.marche[1], H); assert.equal(e.chef, B); const garde = e.places[B].garde; const f = place(e, [B]); assert.deepEqual(f.table, [A, C, D]); assert.equal(f.chef, C, 'le rôle passe au suivant'); assert.ok(garde.every((c) => f.defausse.includes(c))); assert.ok(f.menus.jour.defausse.includes(e.places[B].menu)); assert.equal(J.reveler(f, H).marche.length, 4);
  const g = place(e, [B, D]); assert.equal(g.phase, 'podium', 'à deux, la partie s’arrête'); assert.equal(J.classement(g).length, 2); assert.equal(place(e, ids(4)).phase, 'salon');
});

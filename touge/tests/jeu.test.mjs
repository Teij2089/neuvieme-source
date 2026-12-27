// Les règles du jeu, sans écran ni réseau.
import assert from 'node:assert/strict';
import test from 'node:test';
import { COLS } from '../donnees/cols.js';
import { METEOS } from '../donnees/evenements.js';
import * as R from '../donnees/reglages.js';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { ESCAMOTABLES, MYSTERE, TOUT_TERRAIN, VOITURES } from '../donnees/voitures.js';
import * as J from '../src/jeu.js';

// Un hasard qu'on choisit : rend les valeurs données une à une, puis la dernière. 0.99 : aucune sortie, aucun élan.
const des = (...l) => { let i = 0; return () => l[Math.min(i++, l.length - 1)]; }; const sans = () => 0.99;
const graine = (n) => () => (n = (n * 48271) % 2147483647) / 2147483647;
const LA = { c: { x: true } }; const T0 = 1e6;
// Une salle en course : { a: { pos, …, voiture } }.
function salle(pilotes, { col = 'marmottes', etat = {}, joueurs = {}, ...plus } = {}) {
  const ids = Object.keys(pilotes); const js = Object.fromEntries(ids.map((id, i) => [id, { nom: id.toUpperCase(), couleur: i, voiture: pilotes[id].voiture || 'drei', arrivee: i + 1, ...joueurs[id] }]));
  const p = Object.fromEntries(ids.map((id) => { const { voiture, ...x } = pilotes[id]; void voiture; return [id, { pos: 0, pneus: R.PNEUS, essence: R.ESSENCE, turbos: R.TURBOS, ...x }]; }));
  return { cree: 1, reglages: { col }, joueurs: js, presence: Object.fromEntries(ids.map((id) => [id, LA])), etat: { phase: 'choix', partie: 1, tour: 3, col, debut: T0, intro: 0, duree: 40000, imprevus: {}, raccourcis: {}, pilotes: p, ...etat }, ...plus };
}
const jouer = (s, choix, hasard = sans) => J.jouerTour(s, choix, hasard); const N = { allure: 'normal' }; const P = { allure: 'prudent' }; const A = { allure: 'attaque' }; const D = { allure: 'drift' };

test('la route : une seule, montée jusqu’au sommet puis redescendue', () => {
  for (const c of COLS) {
    const col = J.colDe(c.id); const N = J.montee(col); assert.equal(J.longueur(col), 2 * N); assert.equal(J.ligne(col), 4 * N + 1, `${c.nom} : deux cases par tronçon, puis la ligne`);
    for (let n = 1; n <= N; n++) { const retour = 2 * N + 1 - n; assert.equal(J.borne(col, n), n); assert.equal(J.borne(col, retour), n, `${c.nom} : la descente reprend les tronçons de la montée, en sens inverse`); assert.equal(J.tronconNumero(col, n), R.TRONCONS[col.trace[n - 1]]); for (const f of [J.tronconNumero, J.deNuit, J.nomDuLieu]) assert.equal(f(col, n), f(col, retour), 'le même virage, la même nuit et le même nom dans les deux sens'); }
    assert.equal(J.descend(col, 2 * N), false); assert.equal(J.descend(col, 2 * N + 1), true); assert.deepEqual([0, 4 * N + 1].map((p) => J.borne(col, J.numero(p))), [0, 0], 'on part du pied du col, et on y revient');
  }
});
test('allures : l’avance, l’usure et le risque de chacune', () => {
  const s = salle({ a: { pos: 3 }, b: { pos: 5 }, c: { pos: 7 } }); const { pilotes: p, recit: r } = jouer(s, { a: P, b: N, c: A });
  assert.deepEqual([p.a.pos, p.b.pos, p.c.pos], [4, 7, 10]); assert.deepEqual([p.a.pneus, p.b.pneus, p.c.pneus], [10, 9, 7]); assert.deepEqual([p.a.essence, p.b.essence, p.c.essence], [12, 11, 10]); assert.deepEqual(r.c, { de: 7, vers: 10, fin: 10, auto: null, allure: 'attaque', issue: 'ok' });
  const sortie = jouer(s, { a: P, b: N, c: A }, () => 0); assert.equal(sortie.recit.c.issue, 'sortie', 'au plus mauvais tirage, l’Attaque sort de la route'); assert.equal(sortie.pilotes.c.pos, 7, 'et la voiture reste sur place'); assert.equal(sortie.pilotes.c.pneus, 7, 'mais les pneus s’usent'); assert.equal(sortie.recit.a.issue, 'ok'); assert.equal(sortie.pilotes.a.pos, 4, 'Prudent : aucun hasard'); assert.equal(sortie.pilotes.b.pos, 8, 'Normal : au mieux, une case d’élan');
});
test('risque : le tronçon et la Tenue de route comptent', () => {
  const lieu = (lettre) => 2 * (J.colDe('irohazaka').trace.indexOf(lettre) + 1); const risque = (lettre, voiture) => { const s = salle({ a: { pos: lieu(lettre), voiture } }, { col: 'irohazaka' }); return J.risque(s.etat, 'a', J.voitureDe(voiture), 'attaque'); };
  const [d, c, v, e] = ['D', 'C', 'S', 'E'].map((x) => risque(x, 'drei')); assert.ok(d < c && c < v && v < e, 'une épingle est plus dangereuse qu’une ligne droite'); assert.equal(risque('E', 'tanuki'), e - 2 * R.TENUE); assert.equal(risque('E', 'zuffen'), e + 2 * R.TENUE); assert.equal(risque('D', 'tanuki'), R.RISQUE_MIN, 'jamais tout à fait sûr');
  const s = salle({ a: { pos: lieu('E'), risque: 20 } }, { col: 'irohazaka' }); const auto = J.voitureDe('drei'); assert.equal(J.risque(s.etat, 'a', auto, 'normal'), 20, 'verglas : même en Normal'); assert.equal(J.risque(s.etat, 'a', auto, 'prudent'), 0); assert.equal(J.risque(s.etat, 'a', auto, 'attaque'), e + 20);
});
test('élan : l’Accélération en ligne droite, le Freinage ailleurs', () => {
  const T = R.TRONCONS; assert.equal(J.chancesElan(T.D, J.voitureDe('soupape')), 50); assert.equal(J.chancesElan(T.T, J.voitureDe('soupape')), 50); assert.equal(J.chancesElan(T.E, J.voitureDe('soupape')), 20); assert.equal(J.chancesElan(T.E, J.voitureDe('bestiole')), 50);
  const s = salle({ a: { pos: 2 } }); const r = jouer(s, { a: A }, des(0.99, 0)).recit.a; assert.equal(r.elan, true); assert.equal(r.vers, 6, '3 cases et une d’élan');
});
test('pneus : tendres, ils collent et s’usent vite ; durs, c’est l’inverse', () => {
  const usure = (voiture, choix) => { const s = salle({ a: { pos: 7, voiture } }); return R.PNEUS - jouer(s, { a: choix }).pilotes.a.pneus; }; const risque = (voiture, allure) => { const s = salle({ a: { pos: 7, voiture } }); return J.risque(s.etat, 'a', J.voitureDe(voiture), allure); };
  assert.deepEqual(['drei0tr', 'drei', 'drei0dr'].map((v) => usure(v, A)), [4, 3, 2]); assert.ok(risque('drei0tv', 'attaque') < risque('drei', 'attaque') && risque('drei', 'attaque') < risque('drei0dv', 'attaque')); for (const v of ['drei0tv', 'drei0dv']) { assert.deepEqual([usure(v, P), usure(v, N)], [0, 1], 'ils ne comptent qu’en Attaque'); assert.deepEqual([risque(v, 'prudent'), risque(v, 'normal')], [0, 0]); }
  const s = salle({ a: { pos: 7, voiture: 'drei0tv', pneus: 4 }, b: { pos: 7, voiture: 'drei0dv', pneus: 4 } }); const { pilotes: p } = jouer(s, { a: A, b: A }); assert.equal(p.a.stand, true); assert.equal(p.b.stand, undefined, 'les durs repoussent le stand'); assert.deepEqual(['a', 'b'].map((id) => J.options(s.etat, id, J.voitureDe(s.joueurs[id].voiture)).allures[2].pneus), [4, 2], 'le bouton annonce la bonne usure');
});
test('réglage : un point de vitesse ou un point de tenue, pour toute la course', () => {
  const notes = (v) => { const { acceleration, tenue, freinage } = J.voitureDe(v); return [acceleration, tenue, freinage]; }; const [a, t, f] = notes('drei'); assert.deepEqual(notes('drei0dv'), [a + 1, t, f]); assert.deepEqual(notes('drei0dr'), [a, t + 1, f]); assert.equal(J.chancesElan(R.TRONCONS.D, J.voitureDe('soupape0tv')), 60, 'même la plus rapide y gagne');
  const s = (voiture) => salle({ a: { pos: 8, voiture } }, { col: 'irohazaka' }); const risque = (v) => J.risque(s(v).etat, 'a', J.voitureDe(v), 'attaque'); assert.equal(risque('drei0dv') - risque('drei0dr'), R.TENUE);
  const duel = salle({ a: { pos: 8, voiture: 'drei0dv' }, b: { pos: 7, voiture: 'drei0dr' } }); assert.equal(J.trouverDuels(duel, duel.etat.pilotes, sans)[0].fort, 'b', 'la tenue réglée compte en duel'); const fin = salle({ a: { pos: 37, voiture: 'drei0dr' }, b: { pos: 37, voiture: 'drei0dv' } }); assert.equal(J.classement(fin)[0].id, 'b', 'et la vitesse au sprint');
});
test('la voiture et ses choix voyagent en un seul mot', () => {
  for (const v of VOITURES) for (const gomme of Object.keys(R.GOMMES)) for (const reglage of Object.keys(R.REGLAGES)) { const mot = J.preparer({ voiture: v.id, gomme, reglage }); assert.match(mot, /^[a-z0-9]{2,20}$/, 'les règles de la base n’acceptent que ça'); const x = J.voitureDe(mot); assert.deepEqual([x.id, x.gomme, x.reglage], [v.id, gomme, reglage]); }
  const nue = J.voitureDe('tanuki'); assert.deepEqual([nue.id, nue.gomme, nue.reglage], ['tanuki', null, null], 'un vieux téléphone n’envoie que la voiture'); for (const mot of ['', 'inconnue', 'tanuki0zz', '0tv', undefined]) assert.ok(J.voitureDe(mot).modele, `« ${mot} » : une voiture quand même`);
});
test('turbo : deux par course, double en ligne droite', () => {
  const s = salle({ a: { pos: 2 }, b: { pos: 4 }, c: { pos: 2, turbos: 0 } }); assert.equal(J.tronconDe(J.colDe('marmottes'), 2).cle, 'droite'); assert.equal(J.tronconDe(J.colDe('marmottes'), 4).cle, 'courbe'); const { pilotes: p, recit: r } = jouer(s, { a: { ...N, turbo: true }, b: { ...N, turbo: true }, c: { ...N, turbo: true } });
  assert.equal(p.a.pos, 2 + 2 + R.BONUS_TURBO_LANCE); assert.equal(p.b.pos, 4 + 2 + R.BONUS_TURBO); assert.equal(p.a.turbos, 1); assert.equal(p.c.pos, 4, 'sans turbo en réserve, rien de plus'); assert.equal(r.c.turbo, undefined);
});
test('jauges : à zéro, un tour complet au stand, puis tout est neuf', () => {
  const s = salle({ a: { pos: 3, pneus: 3 }, b: { pos: 9, essence: 1 }, c: { pos: 13, pneus: 2 } }); const un = jouer(s, { a: A, b: N, c: P }); assert.equal(un.pilotes.a.pneus, 0); assert.equal(un.pilotes.a.stand, true); assert.equal(un.pilotes.b.stand, true); assert.equal(un.pilotes.c.stand, undefined);
  s.etat = { ...s.etat, tour: 4, pilotes: un.pilotes }; assert.equal(J.doitChoisir(s, 'a'), false); const deux = jouer(s, { a: A, b: N, c: P }); assert.equal(deux.recit.a.issue, 'stand'); assert.equal(deux.pilotes.a.pos, un.pilotes.a.pos, 'il n’avance pas'); assert.deepEqual([deux.pilotes.a.pneus, deux.pilotes.a.essence, deux.pilotes.a.stand, deux.pilotes.a.stands], [R.PNEUS, R.ESSENCE, null, 1]);
});
test('imprévus : ils agissent à l’arrivée sur le tronçon, une fois, et pas en Prudent', () => {
  const carte = (id, choix, plus = {}) => { const s = salle({ a: { pos: 4, pneus: 8, essence: 8, ...plus } }, { etat: { imprevus: { t3: id } } }); return jouer(s, { a: choix }); }; const pos = (x) => x.pilotes.a.pos;
  assert.equal(pos(carte('camion', N)), 4, 'recule d’un tronçon'); const evite = carte('camion', P); assert.equal(pos(evite), 5); assert.equal(evite.recit.a.evite, 'prudent'); assert.equal(pos(carte('radar', N)), 6, 'le radar ne prend que les voitures en Attaque'); assert.equal(carte('radar', N).recit.a.evite, 'allure');
  assert.equal(carte('gravier', N).pilotes.a.pneus, 8 - 1 - 4); assert.equal(carte('detour', N).pilotes.a.essence, 8 - 1 - 4); assert.equal(carte('verglas', N).pilotes.a.risque, 20); assert.equal(carte('brouillard', N).pilotes.a.limite, 'normal'); assert.equal(carte('moutons', N).pilotes.a.limite, 'prudent');
  assert.equal(pos(carte('vent', P)), 7, 'une bonne carte agit même en Prudent'); assert.equal(carte('public', P).pilotes.a.turbos, 3); assert.equal(carte('mecano', P, { pneus: 8 }).pilotes.a.pneus, R.PNEUS, 'une jauge ne déborde pas'); assert.equal(carte('gravier', N, { pneus: 3 }).pilotes.a.stand, true);
  const reste = salle({ a: { pos: 5 } }, { etat: { imprevus: { t3: 'camion' } } }); assert.equal(jouer(reste, { a: P }).recit.a.imprevu, undefined, 'déjà sur le tronçon : la carte ne rejoue pas'); const passe = salle({ a: { pos: 4 } }, { etat: { imprevus: { t3: 'camion' } } }); assert.equal(jouer(passe, { a: A }).pilotes.a.pos, 7, 'passer sans s’arrêter ne déclenche rien');
  const apres = salle({ a: { pos: 4, limite: 'prudent', risque: 20 } }); const r = jouer(apres, { a: A }); assert.equal(r.recit.a.allure, 'prudent', 'le troupeau impose Prudent'); assert.equal(r.pilotes.a.limite, null); assert.equal(r.pilotes.a.risque, null, 'l’effet ne dure qu’un tour');
});
test('la même carte attend à la montée et à la descente, mais pas au demi-tour du sommet', () => {
  const va = (de, choix, imprevus) => jouer(salle({ a: { pos: de } }, { etat: { imprevus } }), { a: choix }); const pos = (x) => x.pilotes.a.pos; // le Col des Marmottes : 9 tronçons, le sommet entre les cases 18 et 19
  assert.equal(pos(va(4, N, { t3: 'camion' })), 4); assert.equal(pos(va(30, N, { t3: 'camion' })), 30, 'en descendant, le tronçon 3 est aux cases 31 et 32'); assert.equal(pos(va(28, N, { t3: 'camion' })), 30, 'le tronçon d’avant, rien');
  assert.equal(pos(va(16, N, { t9: 'camion' })), 16, 'on arrive au sommet'); assert.equal(va(18, N, { t9: 'camion' }).recit.a.imprevu, undefined, 'on y fait demi-tour : la carte ne rejoue pas'); assert.equal(pos(va(16, A, { t9: 'camion' })), 17, 'du tronçon d’avant, d’un coup de l’autre côté : elle joue');
  const s = salle({ a: { pos: 27 } }, { etat: { raccourcis: { t5: true } } }); assert.equal(jouer(s, { a: { allure: 'raccourci' } }).pilotes.a.pos, 31, 'le raccourci aussi se prend dans les deux sens');
});
test('météo : elle s’annonce, la route glisse, puis le ciel se dégage', () => {
  for (const m of METEOS) {
    const s = salle({ a: { pos: 7 } }, { etat: { imprevus: { t0: `${m.id}5a7` } } }); const au = (tour) => ({ ...s.etat, tour }); const risque = (tour, allure) => J.risque(au(tour), 'a', J.voitureDe('drei'), allure);
    assert.deepEqual([3, 4, 5, 6, 7, 8].map((t) => J.meteo(au(t))?.reste || 0), [0, 0, 3, 2, 1, 0]); assert.deepEqual([3, 4, 5].map((t) => J.meteoArrive(au(t))?.id || null), [null, m.id, null], 'on la voit venir un tour avant');
    assert.equal(risque(5, 'attaque'), risque(4, 'attaque') + m.risque, 'une Attaque est plus risquée'); assert.deepEqual([risque(5, 'normal'), risque(5, 'prudent')], [0, 0], 'pas les autres allures'); assert.equal(risque(8, 'attaque'), risque(4, 'attaque'));
    assert.equal(J.carteVisible(au(5), 0) || null, null, 'ce n’est pas une carte posée sur la route'); s.choix = { p1t4: { a: N } }; const avec = J.suivante({ ...s, etat: au(4) }, T0, T0, sans); const sec = J.suivante({ ...s, etat: { ...au(4), imprevus: {} } }, T0, T0, sans); assert.equal(avec.duree - sec.duree, J.RECIT_METEO, 'le temps de lire l’annonce');
  }
  assert.equal(J.meteo({ tour: 5 }), null); for (const t0 of ['', 'verglas', 'grele5a9', 'averse']) assert.equal(J.meteo({ tour: 5, imprevus: { t0 } }), null, `« ${t0} » : il fait beau`);
});
test('le bouton annonce la même carte que celle qui agira', () => {
  const s = salle({ a: { pos: 4 } }, { etat: { imprevus: { t3: 'radar', t4: 'verglas' }, raccourcis: {} } }); const e = s.etat; assert.equal(J.carteAuBout(e, 4, 5, 'prudent'), null); assert.equal(J.carteAuBout(e, 4, 6, 'normal'), null); assert.equal(J.carteAuBout(e, 4, 7, 'attaque').id, 'verglas'); assert.equal(J.carteAuBout(e, 4, 6, 'attaque').id, 'radar'); assert.equal(J.carteAuBout(e, 5, 6, 'attaque'), null, 'même tronçon'); assert.equal(J.carteAuBout(e, 36, 39, 'attaque'), null, 'après l’arrivée');
  const nuit = salle({ a: { pos: 12 } }, { col: 'iseran', etat: { imprevus: { t7: 'verglas' } } }).etat; assert.equal(J.carteAuBout(nuit, 12, 14, 'normal'), null, 'la nuit, on ne sait pas'); assert.equal(J.carteAuBout({ ...nuit, vus: { t7: true } }, 12, 14, 'normal').id, 'verglas');
});
test('nuit : la carte reste cachée jusqu’à la première voiture qui s’y arrête', () => {
  const s = salle({ a: { pos: 12 } }, { col: 'iseran', etat: { imprevus: { t7: 'verglas', t3: 'gravier' } } }); assert.equal(J.carteVisible(s.etat, 7), 'cachee'); assert.equal(J.carteVisible(s.etat, 5), 'cachee', 'même un tronçon vide ne dit rien'); assert.equal(J.carteVisible(s.etat, 3).id, 'gravier'); const { vus } = jouer(s, { a: N }); assert.deepEqual(vus, { t7: true }); assert.equal(J.carteVisible({ ...s.etat, vus }, 7).id, 'verglas'); assert.equal(J.carteVisible({ ...s.etat, vus }, 23 - 7).id, 'verglas', 'connue à l’aller, connue au retour');
});
test('raccourci : deux tronçons d’un coup, ou un tour perdu une fois sur trois', () => {
  const s = salle({ a: { pos: 9 } }, { etat: { raccourcis: { t5: true } } }); const c = { a: { allure: 'raccourci' } }; assert.equal(jouer(s, c, des(0.34)).pilotes.a.pos, 13); const perdu = jouer(s, c, des(0.33)); assert.equal(perdu.pilotes.a.pos, 9); assert.equal(perdu.recit.a.issue, 'perdu');
  const h = graine(7); let n = 0; for (let i = 0; i < 6000; i++) if (jouer(s, c, h).recit.a.issue === 'perdu') n++; assert.ok(Math.abs(n / 6000 - 1 / 3) < 0.03, `perdu ${n} fois sur 6000`); assert.equal(jouer(salle({ a: { pos: 9 } }), c).recit.a.allure, 'normal', 'sans raccourci sur le tronçon, on roule en Normal');
});
test('drift : dans les épingles seulement, plus risqué que l’Attaque, et la foule offre un turbo', () => {
  const s = (pos, plus = {}) => salle({ a: { pos, ...plus } }, { col: 'irohazaka' }); const auto = J.voitureDe('drei'); const allures = (x) => J.options(x.etat, 'a', auto).allures.map((a) => a.cle); // tronçon 4 : l'Épingle des Érables ; tronçon 3 : une courbe
  assert.deepEqual(allures(s(8)), ['prudent', 'normal', 'attaque', 'drift']); assert.deepEqual(allures(s(6)), ['prudent', 'normal', 'attaque'], 'pas de drift dans une courbe'); assert.equal(jouer(s(6), { a: D }).recit.a.allure, 'normal', 'ni en trichant');
  for (const v of VOITURES) for (const gomme of ['t', 'd']) { const x = J.voitureDe(`${v.id}0${gomme}r`); assert.ok(J.risque(s(8).etat, 'a', x, 'drift') > J.risque(s(8).etat, 'a', x, 'attaque'), v.id); }
  const r = jouer(s(8), { a: D }); assert.equal(r.pilotes.a.pos, 8 + R.ALLURES.drift.avance); assert.equal(r.pilotes.a.turbos, R.TURBOS + 1); assert.equal(jouer(s(8, { turbos: R.TURBOS_MAX }), { a: D }).pilotes.a.turbos, R.TURBOS_MAX); const rate = jouer(s(8), { a: D }, () => 0); assert.deepEqual([rate.recit.a.issue, rate.pilotes.a.pos, rate.pilotes.a.turbos], ['sortie', 8, R.TURBOS], 'raté : ni avance, ni turbo');
  for (const limite of ['normal', 'prudent']) assert.equal(J.options(s(8, { limite }).etat, 'a', auto).allures[3].permise, false, 'le brouillard et les moutons l’interdisent aussi');
});
test('4x4 : ni le gravier ni la neige ne leur font quelque chose, le verglas si', () => {
  assert.equal(TOUT_TERRAIN.length, 4); assert.equal(ESCAMOTABLES.length, 4); for (const id of [...TOUT_TERRAIN, ...ESCAMOTABLES]) assert.ok(VOITURES.some((v) => v.id === id), id);
  const carte = (voiture, id) => jouer(salle({ a: { pos: 4, pneus: 8, voiture } }, { etat: { imprevus: { t3: id } } }), { a: N });
  for (const id of TOUT_TERRAIN) { const x = carte(id, 'gravier'); assert.equal(x.recit.a.evite, 'terrain'); assert.equal(x.pilotes.a.pneus, 7, 'seulement l’usure du tour'); assert.equal(carte(id, 'verglas').pilotes.a.risque, 20); }
  assert.equal(carte('drei', 'gravier').pilotes.a.pneus, 3); const ciel = (voiture, t0) => J.risque(salle({ a: { pos: 7 } }, { etat: { imprevus: { t0 } } }).etat, 'a', J.voitureDe(voiture), 'attaque'); assert.equal(ciel('baroudeur', 'neige1a9'), ciel('baroudeur', '')); assert.ok(ciel('baroudeur', 'averse1a9') > ciel('baroudeur', '')); assert.ok(ciel('drei', 'neige1a9') > ciel('drei', ''));
  const e = salle({ a: { pos: 4 } }, { etat: { imprevus: { t3: 'gravier' } } }).etat; assert.equal(J.carteAuBout(e, 4, 6, 'normal', J.voitureDe('gardien')), null, 'le bouton ne l’annonce pas'); assert.equal(J.carteAuBout(e, 4, 6, 'normal', J.voitureDe('drei')).id, 'gravier');
});
test('la décoration voyage avec la voiture : un autocollant et une plaque', () => {
  const p = { gomme: 'tendre', reglage: 'vitesse' }; assert.equal(J.preparer({ ...p, voiture: 'tanuki' }), 'tanuki0tv'); assert.equal(J.nettoyerPlaque(' tôfu-86 é! '), 'TOFU86');
  for (const v of [...VOITURES, MYSTERE]) for (const a of [null, ...AUTOCOLLANTS]) for (const plaque of ['', 'A', '4X4', 'TOFU86', 'trop long !']) { const mot = J.preparer({ ...p, voiture: v.id, autocollant: a?.id, plaque }); assert.match(mot, /^[a-z0-9]{2,20}$/); const x = J.voitureDe(mot); assert.deepEqual([x.id, x.gomme, x.reglage, x.autocollant, x.plaque], [v.id, 'tendre', 'vitesse', a?.id || null, J.nettoyerPlaque(plaque)]); }
});
test('police : tirée au sort, jamais deux fois de suite la même, et derrière les autres au départ', () => {
  const s = (ids, police, plus = {}) => { const x = salle(Object.fromEntries(ids.map((i) => [i, {}])), plus); return { ...x, reglages: { col: 'marmottes', police: true }, etat: { phase: 'salon', partie: 1, tour: 0, police } }; }; const vues = new Set(); const h = graine(5);
  for (let i = 0; i < 60; i++) { const e = J.nouvelleCourse(s(['a', 'b', 'c'], 'b'), T0, h); vues.add(e.police); assert.equal(e.pilotes[e.police].pos, 0); for (const [id, p] of Object.entries(e.pilotes)) if (id !== e.police) assert.equal(p.pos, R.POLICE.avance[1]); } assert.deepEqual([...vues].sort(), ['a', 'c']);
  assert.equal(J.nouvelleCourse({ ...s(['a', 'b']), reglages: { col: 'marmottes' } }, T0, h).police, null, 'sans le mode police, pas de police'); assert.equal(J.nouvelleCourse(s(['a']), T0, h).police, null, 'il faut quelqu’un à rattraper'); assert.equal(J.retourSalon({ partie: 1, col: 'marmottes', police: 'a' }, T0).police, 'a');
  let moi = 0; for (let i = 0; i < 400; i++) { const x = s(['a', 'b', 'c', 'd'], null, { solo: 'course', joueurs: { b: { fantome: 'sage' }, c: { fantome: 'malin' }, d: { fantome: 'fonceur' } } }); if (J.nouvelleCourse(x, T0, h).police === 'a') moi++; } assert.ok(Math.abs(moi - 200) < 40, `seul, une fois sur deux : ${moi}`);
});
test('police : elle rattrape sur le même tronçon, ou en doublant', () => {
  const chasse = (p, plus = {}) => salle(p, { etat: { police: 'p', ...plus } }); const prises = (s, c) => { const e = { ...s.etat, ...jouer(s, c) }; return Object.keys(e.pilotes).filter((id) => J.estAttrape(e, id)); };
  const s = chasse({ p: { pos: 5 }, a: { pos: 7 }, b: { pos: 5 }, c: { pos: 12 } }); assert.deepEqual(prises(s, { p: N, a: P, b: P, c: P }), ['a', 'b'], 'a : même tronçon ; b : doublé'); assert.deepEqual(prises(chasse({ p: { pos: 5 }, a: { pos: 9 } }), { p: N, a: P }), [], 'le tronçon d’après : pas encore'); assert.deepEqual(prises(chasse({ p: { pos: 8 }, a: { pos: 29 } }), { p: P, a: P }), [], 'ils se croisent sans se toucher');
  assert.equal(J.trouverDuels(chasse({ p: { pos: 5 }, a: { pos: 5 } }), { p: { pos: 5 }, a: { pos: 5 } }, sans).length, 0, 'la police ne se bat pas en duel'); const e = { ...s.etat, ...jouer(s, { p: N, a: P, b: P, c: P }) }; const apres = { ...s, etat: e }; assert.equal(J.doitChoisir(apres, 'a'), false, 'sa course est finie'); assert.equal(jouer({ ...apres, etat: { ...e, tour: 4 } }, { a: A, c: P }).recit.a, undefined);
  const plus = chasse({ p: { pos: 5 } }).etat; assert.equal(J.options(plus, 'p', J.voitureDe('drei')).elan, 30 + R.POLICE.elan); const d = chasse({ p: { pos: 6 }, a: { pos: 8, voiture: 'tanuki' }, b: { pos: 7, voiture: 'soupape' } }); const v = J.jouerDuels({ ...d, etat: { ...d.etat, duels: [{ lieu: 4, fort: 'a', autre: 'b' }] } }, { a: 'interieur', b: 'interieur' }); assert.ok(v.pilotes.b.fini, 'reculer après un duel peut livrer un fuyard'); assert.equal(v.pilotes.a.fini, undefined);
});
test('police : qui gagne', () => {
  const s = (p, plus) => salle(p, { etat: { police: 'p', phase: 'podium', tour: 9 }, ...plus }); const rangs = (x) => J.classement(x).map((j) => [j.id, !!j.gagne]);
  const tous = s({ p: { pos: 20 }, a: { pos: 20, fini: 9 }, b: { pos: 8, fini: 4 } }); assert.equal(J.courseFinie(tous), true); assert.deepEqual(rangs(tous), [['p', true], ['a', false], ['b', false]], 'tous rattrapés : la police gagne');
  const fuite = s({ p: { pos: 33 }, a: { pos: 37, fini: 9 }, b: { pos: 8, fini: 4 }, c: { pos: 35 } }); assert.equal(J.courseFinie(fuite), true); assert.deepEqual(rangs(fuite), [['a', true], ['c', true], ['p', false], ['b', false]], 'un fuyard passe la ligne : tous ceux qui sont encore libres gagnent');
  assert.equal(J.courseFinie(s({ p: { pos: 20 }, a: { pos: 20, fini: 9 }, b: { pos: 28 } })), false); assert.equal(J.courseFinie(s({ p: { pos: 20 }, a: { pos: 28 } }, { joueurs: { a: { parti: true } } })), true, 'plus personne à rattraper');
});
test('duel : même côté, la meilleure Tenue passe ; côtés différents, c’est l’autre', () => {
  const s = salle({ a: { pos: 8, voiture: 'tanuki' }, b: { pos: 7, voiture: 'soupape' }, c: { pos: 20 } }); const [d, ...reste] = J.trouverDuels(s, s.etat.pilotes, sans); assert.deepEqual(d, { lieu: 4, fort: 'a', autre: 'b' }); assert.equal(reste.length, 0); const etat = { ...s.etat, duels: [d] };
  const meme = J.jouerDuels({ ...s, etat }, { a: 'interieur', b: 'interieur' }); assert.equal(meme.duels[0].gagnant, 'a'); assert.deepEqual([meme.pilotes.a.pos, meme.pilotes.b.pos], [8, 5], 'le perdant recule d’un tronçon'); const autre = J.jouerDuels({ ...s, etat }, { a: 'interieur', b: 'exterieur' }); assert.equal(autre.duels[0].gagnant, 'b'); assert.deepEqual([autre.pilotes.a.pos, autre.pilotes.b.pos], [6, 7]);
  assert.ok(['a', 'b'].includes(J.jouerDuels({ ...s, etat }, {}, des(0.1, 0.9)).duels[0].gagnant), 'sans choix, le hasard décide'); const bas = salle({ a: { pos: 1 }, b: { pos: 2 } }); const x = J.jouerDuels({ ...bas, etat: { ...bas.etat, duels: J.trouverDuels(bas, bas.etat.pilotes, sans) } }, { a: 'interieur', b: 'interieur' }).pilotes; assert.ok(Math.min(x.a.pos, x.b.pos) === 0, 'on ne recule pas plus loin que la grille');
});
test('duel : jamais sur la grille, au stand ou après l’arrivée, et toujours à deux', () => {
  const duels = (p) => { const s = salle(p); return J.trouverDuels(s, s.etat.pilotes, graine(3)); }; assert.equal(duels({ a: { pos: 0 }, b: { pos: 0 } }).length, 0); assert.equal(duels({ a: { pos: 5, stand: true }, b: { pos: 5 } }).length, 0); assert.equal(duels({ a: { pos: 37, fini: 9 }, b: { pos: 37, fini: 9 } }).length, 0); assert.equal(duels({ a: { pos: 5 }, b: { pos: 6 }, c: { pos: 5 } }).length, 1); assert.equal(duels({ a: { pos: 5 }, b: { pos: 6 }, c: { pos: 5 }, d: { pos: 6 } }).length, 2); assert.equal(duels({ a: { pos: 8 }, b: { pos: 29 } }).length, 0, 'l’une monte, l’autre redescend : elles se croisent');
  const s = salle({ a: { pos: 5 }, b: { pos: 5 } }, { joueurs: { b: { parti: true } } }); assert.equal(J.trouverDuels(s, s.etat.pilotes, sans).length, 0, 'un joueur parti ne se bat plus');
});
test('le déroulement : tout le monde choisit, les choix se révèlent, on repart', () => {
  let s = salle({ a: { pos: 3 }, b: { pos: 10 } }); s.etat.intro = 3000; s.choix = { p1t3: { a: N, b: N } }; assert.equal(J.suivante(s, T0 + 1000, 'H', sans), null, 'pas pendant le « 3, 2, 1 »'); s.choix = { p1t3: { a: N } }; assert.equal(J.suivante(s, T0 + 5000, 'H', sans), null); assert.deepEqual(J.attendus(s, T0 + 5000).map((j) => j.id), ['b']);
  s.choix.p1t3.b = P; const e = J.suivante(s, T0 + 5000, T0 + 5000, sans); assert.equal(e.phase, 'recit'); assert.equal(e.tour, 3); assert.deepEqual(e.duels, []); s = { ...s, etat: e }; assert.equal(J.suivante(s, T0 + 5000 + e.duree - 1, 'H', sans), null); const f = J.suivante(s, T0 + 5000 + e.duree, 'H', sans); assert.equal(f.phase, 'choix'); assert.equal(f.tour, 4); assert.equal(f.debut, 'H');
});
test('le temps passe : sans choix, la voiture roule en Normal ; en solo, on attend', () => {
  const s = salle({ a: { pos: 3 }, b: { pos: 10 } }); s.choix = { p1t3: { a: P } }; const fin = J.finChrono(s.etat); assert.equal(J.suivante(s, fin + J.GRACE - 1, 'H', sans), null); const e = J.suivante(s, fin + J.GRACE, 'H', sans); assert.equal(e.recit.b.allure, 'normal'); assert.equal(e.recit.b.auto, true); assert.equal(J.suivante({ ...s, solo: 'course' }, fin + 1e7, 'H', sans), null);
  s.presence.b = { vu: T0 }; assert.equal(J.suivante(s, T0 + 5000, 'H', sans), null, 'un téléphone coupé est attendu dix secondes'); assert.equal(J.suivante(s, T0 + J.ABSENCE + 1, 'H', sans).phase, 'recit', 'puis la course continue sans lui');
});
test('un tour où personne ne choisit laisse le temps de le lire', () => { const s = salle({ a: { pos: 3, stand: true }, b: { pos: 9, stand: true } }); assert.equal(J.suivante(s, T0 + J.PAUSE - 1, 'H'), null); assert.equal(J.suivante(s, T0 + J.PAUSE, 'H').recit.a.issue, 'stand'); });
test('duel dans le déroulement : récit, duel, verdict, puis le tour suivant', () => {
  let s = salle({ a: { pos: 3, voiture: 'tanuki' }, b: { pos: 2, voiture: 'soupape' } }); s.choix = { p1t3: { a: P, b: N } }; const e = J.suivante(s, T0, T0, sans); assert.equal(e.duels.length, 1); s = { ...s, etat: e }; const d = J.suivante(s, T0 + e.duree, T0, sans); assert.equal(d.phase, 'duel'); s = { ...s, etat: d }; assert.equal(J.suivante(s, T0 + 100, 'H'), null); s.cotes = { p1t3: { a: 'interieur', b: 'interieur' } };
  const v = J.suivante(s, T0 + 100, T0, sans); assert.equal(v.phase, 'verdict'); assert.equal(v.duels[0].gagnant, 'a'); assert.equal(v.duree, J.VERDICT); assert.equal(J.suivante({ ...s, etat: v }, T0 + v.duree, T0, sans).phase, 'choix');
});
test('l’arrivée : la course finit au tour où une voiture passe la ligne', () => {
  const col = J.colDe('marmottes'); const L = J.ligne(col); assert.equal(L, 37); let s = salle({ a: { pos: 36, voiture: 'bestiole' }, b: { pos: 35, voiture: 'soupape' }, c: { pos: 30 } }); s.choix = { p1t3: { a: P, b: N, c: A } }; const e = J.suivante(s, T0, T0, sans); assert.equal(e.pilotes.a.fini, 3); assert.equal(e.pilotes.b.fini, 3); assert.equal(e.pilotes.c.fini, undefined); assert.deepEqual(e.duels, []); s = { ...s, etat: J.suivante({ ...s, etat: e }, T0 + e.duree, T0) }; assert.equal(s.etat.phase, 'podium');
  assert.deepEqual(J.classement(s).map((j) => [j.id, j.rang]), [['b', 1], ['a', 2], ['c', 3]], 'à égalité sur la ligne, la meilleure Accélération'); assert.equal(J.suivante(s, T0 + 1e9, 'H'), null, 'le podium reste affiché'); const eg = salle({ a: { pos: 37 }, b: { pos: 37 }, c: { pos: 30 } }); assert.deepEqual(J.classement(eg).map((j) => j.rang), [1, 1, 3], 'égalité parfaite : ex æquo');
});
test('l’hôte : le premier arrivé parmi les présents, et le relais quand il disparaît', () => {
  const s = salle({ a: {}, b: {}, c: {} }); assert.equal(J.hote(s, T0), 'a'); s.presence.a = { vu: T0 }; assert.equal(J.hote(s, T0 + 100), 'a'); assert.equal(J.hote(s, T0 + J.ABSENCE + 1), 'b'); s.joueurs.b.parti = true; assert.equal(J.hote(s, T0 + J.ABSENCE + 1), 'c'); s.joueurs.c.fantome = 'sage'; s.presence.a = LA; assert.equal(J.hote(s, T0), 'a');
});
test('le parcours se remplit au hasard, sans jamais deux choses au même endroit', () => {
  let ciels = 0; const vus = new Set();
  for (let g = 1; g <= 300; g++) for (const c of COLS) {
    const col = J.colDe(c.id); const N = J.montee(col); const { imprevus: tout, raccourcis } = J.poser(col, graine(g)); const { t0, ...imprevus } = tout; const i = Object.keys(imprevus); const r = Object.keys(raccourcis).map((k) => Number(k.slice(1))).sort((x, y) => x - y); assert.equal(i.length, c.imprevus, `${c.nom} : des cartes n’ont pas trouvé de place`); assert.equal(r.length, c.raccourcis); assert.ok(i.every((k) => !raccourcis[k] && k !== 't1' && Number(k.slice(1)) <= N));
    assert.ok(r.every((n, x) => n - R.RACCOURCI.troncons > 1 && n + R.RACCOURCI.troncons <= N && (!x || n - r[x - 1] > 1)), 'un raccourci ne saute ni le sommet, ni l’arrivée'); const nb = {}; for (const id of Object.values(imprevus)) { assert.ok(J.IMPREVU[id]); nb[id] = (nb[id] || 0) + 1; } assert.ok(Math.max(...Object.values(nb)) <= 2);
    if (!t0) continue; ciels++; const [, id, de, a] = /^([a-z]+)(\d+)a(\d+)$/.exec(t0); const m = METEOS.find((x) => x.id === id); vus.add(c.id + id); assert.match(t0, /^[a-z0-9]{2,20}$/); assert.ok(c.meteo.includes(id), `${c.nom} : pas de ${id} ici`); assert.ok(de >= R.METEO.debut[0] && de <= R.METEO.debut[1] && a - de + 1 >= m.duree[0] && a - de + 1 <= m.duree[1]);
  }
  assert.ok(Math.abs(ciels / (300 * COLS.length) - R.METEO.chances / 100) < 0.05, `${ciels} fois sur ${300 * COLS.length}`); assert.equal(vus.size, COLS.flatMap((c) => c.meteo).length, 'chaque col voit passer tous ses temps');
});
test('une course entière, du départ au podium, sur chaque col', () => {
  for (const c of COLS) for (let g = 1; g <= 25; g++) {
    const h = graine(g * 101); const s0 = { reglages: { col: c.id }, joueurs: {}, presence: {}, etat: { phase: 'salon', partie: 0, tour: 0 } }; J.tirerFantomes(4, [], h).forEach((f, i) => { s0.joueurs[`f${i}`] = { ...f, couleur: i, arrivee: i + 1 }; });
    let s = { ...s0, etat: J.nouvelleCourse(s0, 0, h) }; let t = 0; let n = 0; while (s.etat.phase !== 'podium') { t += 500; const e = J.suivante(s, t, t, h); if (e) { s = { ...s, etat: e }; assert.ok(++n < 400, 'la course ne finit pas'); for (const p of Object.values(e.pilotes)) assert.ok(p.pos >= 0 && p.pneus >= 0 && p.pneus <= R.PNEUS && p.essence >= 0 && p.essence <= R.ESSENCE && p.turbos >= 0 && p.turbos <= R.TURBOS_MAX); } }
    const l = J.classement(s); assert.equal(l[0].rang, 1); assert.ok(l[0].fini); assert.ok(s.etat.tour >= 8 && s.etat.tour <= 45, `${c.id} : ${s.etat.tour} tours`);
  }
});
test('fantômes : un de chaque tempérament, des voitures différentes, des choix permis', () => {
  for (let g = 1; g <= 50; g++) { const l = J.tirerFantomes(3, ['tanuki'], graine(g)); assert.equal(new Set(l.map((f) => f.fantome)).size, 3); assert.equal(new Set([...l.map((f) => J.voitureDe(f.voiture).id), 'tanuki']).size, 4); assert.ok(l.every((f) => J.voitureDe(f.voiture).gomme && J.voitureDe(f.voiture).reglage), 'eux aussi choisissent leurs pneus et leur réglage'); } assert.equal(new Set(J.tirerFantomes(3, ['tanuki0tv', 'drei0dr'], graine(4)).map((f) => J.voitureDe(f.voiture).id)).has('tanuki'), false);
  const s = salle({ a: { pos: 9, limite: 'prudent' }, b: { pos: 9, limite: 'normal' }, c: { pos: 9 } }, { etat: { raccourcis: { t5: true } } }); const h = graine(5); const vus = new Set();
  for (let i = 0; i < 400; i++) { assert.equal(J.choisirFantome(s.etat, 'a', { voiture: 'drei', fantome: 'fonceur' }, h).allure, 'prudent'); assert.notEqual(J.choisirFantome(s.etat, 'b', { voiture: 'drei', fantome: 'fonceur' }, h).allure, 'attaque'); vus.add(J.choisirFantome(s.etat, 'c', { voiture: 'drei', fantome: 'malin' }, h).allure); } assert.ok(vus.has('raccourci') && vus.size > 1);
});
test('chaque voiture du catalogue peut prendre la route, quels que soient ses pneus et son réglage', () => {
  for (const v of VOITURES) for (const plus of ['', ...Object.values(R.GOMMES).flatMap((g) => Object.values(R.REGLAGES).map((x) => `0${g.lettre}${x.lettre}`))]) {
    const voiture = v.id + plus; const s = salle({ a: { pos: 2, voiture } }); const o = J.options(s.etat, 'a', J.voitureDe(voiture)); assert.equal(o.allures.length, 3); assert.ok(o.allures.every((a) => a.permise)); assert.ok(o.elan >= 10 && o.elan <= 60); assert.ok(o.allures[2].risque >= R.RISQUE_MIN && o.allures[2].risque <= R.RISQUE_MAX);
  }
});

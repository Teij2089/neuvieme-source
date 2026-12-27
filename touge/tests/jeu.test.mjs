// Les règles du jeu, sans écran ni réseau.
import assert from 'node:assert/strict';
import test from 'node:test';
import { COLS } from '../donnees/cols.js';
import * as R from '../donnees/reglages.js';
import { VOITURES } from '../donnees/voitures.js';
import * as J from '../src/jeu.js';
import { echelle, geometrie, ranger } from '../src/piste.js';
import { terrain } from '../src/terrain.js';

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
const jouer = (s, choix, hasard = sans) => J.jouerTour(s, choix, hasard); const N = { allure: 'normal' }; const P = { allure: 'prudent' }; const A = { allure: 'attaque' };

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
test('le bouton annonce la même carte que celle qui agira', () => {
  const s = salle({ a: { pos: 4 } }, { etat: { imprevus: { t3: 'radar', t4: 'verglas' }, raccourcis: {} } }); const e = s.etat; assert.equal(J.carteAuBout(e, 4, 5, 'prudent'), null); assert.equal(J.carteAuBout(e, 4, 6, 'normal'), null); assert.equal(J.carteAuBout(e, 4, 7, 'attaque').id, 'verglas'); assert.equal(J.carteAuBout(e, 4, 6, 'attaque').id, 'radar'); assert.equal(J.carteAuBout(e, 5, 6, 'attaque'), null, 'même tronçon'); assert.equal(J.carteAuBout(e, 36, 39, 'attaque'), null, 'après l’arrivée');
  const nuit = salle({ a: { pos: 12 } }, { col: 'iseran', etat: { imprevus: { t7: 'verglas' } } }).etat; assert.equal(J.carteAuBout(nuit, 12, 14, 'normal'), null, 'la nuit, on ne sait pas'); assert.equal(J.carteAuBout({ ...nuit, vus: { t7: true } }, 12, 14, 'normal').id, 'verglas');
});
test('nuit : la carte reste cachée jusqu’à la première voiture qui s’y arrête', () => {
  const s = salle({ a: { pos: 12 } }, { col: 'iseran', etat: { imprevus: { t7: 'verglas', t3: 'gravier' } } }); assert.equal(J.carteVisible(s.etat, 7), 'cachee'); assert.equal(J.carteVisible(s.etat, 8), 'cachee', 'même un tronçon vide ne dit rien'); assert.equal(J.carteVisible(s.etat, 3).id, 'gravier'); const { vus } = jouer(s, { a: N }); assert.deepEqual(vus, { t7: true }); assert.equal(J.carteVisible({ ...s.etat, vus }, 7).id, 'verglas');
});
test('raccourci : deux tronçons d’un coup, ou un tour perdu une fois sur trois', () => {
  const s = salle({ a: { pos: 9 } }, { etat: { raccourcis: { t5: true } } }); const c = { a: { allure: 'raccourci' } }; assert.equal(jouer(s, c, des(0.34)).pilotes.a.pos, 13); const perdu = jouer(s, c, des(0.33)); assert.equal(perdu.pilotes.a.pos, 9); assert.equal(perdu.recit.a.issue, 'perdu');
  const h = graine(7); let n = 0; for (let i = 0; i < 6000; i++) if (jouer(s, c, h).recit.a.issue === 'perdu') n++; assert.ok(Math.abs(n / 6000 - 1 / 3) < 0.03, `perdu ${n} fois sur 6000`); assert.equal(jouer(salle({ a: { pos: 9 } }), c).recit.a.allure, 'normal', 'sans raccourci sur le tronçon, on roule en Normal');
});
test('duel : même côté, la meilleure Tenue passe ; côtés différents, c’est l’autre', () => {
  const s = salle({ a: { pos: 8, voiture: 'tanuki' }, b: { pos: 7, voiture: 'soupape' }, c: { pos: 20 } }); const [d, ...reste] = J.trouverDuels(s, s.etat.pilotes, sans); assert.deepEqual(d, { lieu: 4, fort: 'a', autre: 'b' }); assert.equal(reste.length, 0); const etat = { ...s.etat, duels: [d] };
  const meme = J.jouerDuels(etat, { a: 'interieur', b: 'interieur' }); assert.equal(meme.duels[0].gagnant, 'a'); assert.deepEqual([meme.pilotes.a.pos, meme.pilotes.b.pos], [8, 5], 'le perdant recule d’un tronçon'); const autre = J.jouerDuels(etat, { a: 'interieur', b: 'exterieur' }); assert.equal(autre.duels[0].gagnant, 'b'); assert.deepEqual([autre.pilotes.a.pos, autre.pilotes.b.pos], [6, 7]);
  assert.ok(['a', 'b'].includes(J.jouerDuels(etat, {}, des(0.1, 0.9)).duels[0].gagnant), 'sans choix, le hasard décide'); const bas = salle({ a: { pos: 1 }, b: { pos: 2 } }); const x = J.jouerDuels({ ...bas.etat, duels: J.trouverDuels(bas, bas.etat.pilotes, sans) }, { a: 'interieur', b: 'interieur' }).pilotes; assert.ok(Math.min(x.a.pos, x.b.pos) === 0, 'on ne recule pas plus loin que la grille');
});
test('duel : jamais sur la grille, au stand ou après l’arrivée, et toujours à deux', () => {
  const duels = (p) => { const s = salle(p); return J.trouverDuels(s, s.etat.pilotes, graine(3)); }; assert.equal(duels({ a: { pos: 0 }, b: { pos: 0 } }).length, 0); assert.equal(duels({ a: { pos: 5, stand: true }, b: { pos: 5 } }).length, 0); assert.equal(duels({ a: { pos: 37, fini: 9 }, b: { pos: 37, fini: 9 } }).length, 0); assert.equal(duels({ a: { pos: 5 }, b: { pos: 6 }, c: { pos: 5 } }).length, 1); assert.equal(duels({ a: { pos: 5 }, b: { pos: 6 }, c: { pos: 5 }, d: { pos: 6 } }).length, 2);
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
  for (let g = 1; g <= 300; g++) for (const c of COLS) {
    const col = J.colDe(c.id); const { imprevus, raccourcis } = J.poser(col, graine(g)); const i = Object.keys(imprevus); const r = Object.keys(raccourcis).map((k) => Number(k.slice(1))).sort((a, b) => a - b); assert.equal(i.length, c.imprevus); assert.equal(r.length, c.raccourcis); assert.ok(i.every((k) => !raccourcis[k] && k !== 't1')); assert.ok(r.every((n, x) => n > 1 && n <= J.longueur(col) - 3 && (!x || n - r[x - 1] > 1)));
    const nb = {}; for (const id of Object.values(imprevus)) { assert.ok(J.IMPREVU[id]); nb[id] = (nb[id] || 0) + 1; } assert.ok(Math.max(...Object.values(nb)) <= 2);
  }
});
test('une course entière, du départ au podium, sur chaque col', () => {
  for (const c of COLS) for (let g = 1; g <= 25; g++) {
    const h = graine(g * 101); const s0 = { reglages: { col: c.id }, joueurs: {}, presence: {}, etat: { phase: 'salon', partie: 0, tour: 0 } }; J.tirerFantomes(4, [], h).forEach((f, i) => { s0.joueurs[`f${i}`] = { ...f, couleur: i, arrivee: i + 1 }; });
    let s = { ...s0, etat: J.nouvelleCourse(s0, 0, h) }; let t = 0; let n = 0; while (s.etat.phase !== 'podium') { t += 500; const e = J.suivante(s, t, t, h); if (e) { s = { ...s, etat: e }; assert.ok(++n < 400, 'la course ne finit pas'); for (const p of Object.values(e.pilotes)) assert.ok(p.pos >= 0 && p.pneus >= 0 && p.pneus <= R.PNEUS && p.essence >= 0 && p.essence <= R.ESSENCE && p.turbos >= 0 && p.turbos <= R.TURBOS_MAX); } }
    const l = J.classement(s); assert.equal(l[0].rang, 1); assert.ok(l[0].fini); assert.ok(s.etat.tour >= 8 && s.etat.tour <= 45, `${c.id} : ${s.etat.tour} tours`);
  }
});
test('fantômes : un de chaque tempérament, des voitures différentes, des choix permis', () => {
  for (let g = 1; g <= 50; g++) { const l = J.tirerFantomes(3, ['tanuki'], graine(g)); assert.equal(new Set(l.map((f) => f.fantome)).size, 3); assert.equal(new Set([...l.map((f) => f.voiture), 'tanuki']).size, 4); }
  const s = salle({ a: { pos: 9, limite: 'prudent' }, b: { pos: 9, limite: 'normal' }, c: { pos: 9 } }, { etat: { raccourcis: { t5: true } } }); const h = graine(5); const vus = new Set();
  for (let i = 0; i < 400; i++) { assert.equal(J.choisirFantome(s.etat, 'a', { voiture: 'drei', fantome: 'fonceur' }, h).allure, 'prudent'); assert.notEqual(J.choisirFantome(s.etat, 'b', { voiture: 'drei', fantome: 'fonceur' }, h).allure, 'attaque'); vus.add(J.choisirFantome(s.etat, 'c', { voiture: 'drei', fantome: 'malin' }, h).allure); } assert.ok(vus.has('raccourci') && vus.size > 1);
});
const ECRANS = [[320, 454], [360, 560], [375, 553], [390, 664], [440, 783], [464, 340], [540, 1106]]; // la largeur de la piste, la hauteur de l'écran
test('la route : elle reste dans l’écran, monte toujours, et range les voitures côte à côte', () => {
  for (const [largeur, hauteur] of ECRANS) for (const c of COLS) {
    const { pas, metre } = echelle(largeur, hauteur); const col = J.colDe(c.id); const g = geometrie(col, largeur, pas, metre); const qui = `${c.id}, ${largeur} px`; let avant = Infinity; const fin = J.ligne(col);
    for (let p = 0; p <= fin; p += 0.05) { const l = g.lieu(p); assert.ok(l.x > g.W && l.x < largeur - g.W, `${qui} : la case ${p.toFixed(2)} sort de l’écran`); assert.ok(l.y > 0 && l.y < g.hauteur && Number.isFinite(l.cap)); assert.ok(l.y <= avant + 11, `${qui} : la route redescend à la case ${p.toFixed(2)}`); avant = Math.min(avant, l.y); }
    for (let n = 1; n <= g.N; n++) assert.ok(g.surRangee(n, 0.5).y < g.surRangee(n - 1, 0.5).y - pas * 0.8, `${qui} : le tronçon ${n} n’est pas plus haut que le précédent`);
    // Entre deux rangées, on voit toujours un peu de montagne : le mur du dessus ne mange pas la route du dessous.
    for (let n = 0; n <= g.N; n++) for (const u of [0.2, 0.35, 0.5, 0.65, 0.8]) assert.ok(g.ouvre(n, u) > 2, `${qui} : la rangée ${n} touche le mur suivant (${g.ouvre(n, u).toFixed(1)} px)`);
    // À six sur la même case, chacun a sa place, dans la case.
    for (const pos of [0, 5, fin]) { const e = Object.values(ranger(g, ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => [id, pos]), 4.4 * metre)); assert.equal(new Set(e.map((x) => `${Math.round(x.ecart)}|${x.voie}`)).size, 6); if (pos === 5) assert.ok(Math.max(...e.map((x) => Math.abs(x.ecart))) < g.largeurCase / 2, `${qui} : les voitures débordent de la case`); }
  }
});
test('le relief : un tracé juste pour chaque col, toujours le même, et pas trop lourd', () => {
  for (const [largeur, hauteur] of ECRANS) for (const c of COLS) {
    const { pas, metre } = echelle(largeur, hauteur); const col = J.colDe(c.id); const g = geometrie(col, largeur, pas, metre); const t = terrain(g, col); const tout = [...t.fond, ...t.lumieres, ...t.devant.flatMap((d) => d.traces)]; const texte = JSON.stringify(t); const qui = `${c.id}, ${largeur} px`;
    assert.equal(JSON.stringify(terrain(g, col)), texte, `${qui} : le décor doit être le même sur tous les téléphones`); for (const x of tout) assert.ok(!/NaN|undefined|Infinity/.test(x.d), `${qui} : tracé cassé`); assert.ok(texte.length < 600000, `${qui} : ${Math.round(texte.length / 1000)} Ko de dessin`);
    assert.equal(t.devant.length, 2 * [...col.trace].filter((x) => x === 'T').length, `${qui} : deux entrées par tunnel`); assert.equal(!!t.nuit, !!c.nuit); if (t.nuit) assert.ok(t.nuit.haut < g.y(c.nuit[1]) && t.nuit.bas > g.y(c.nuit[0]) - 30, `${qui} : la nuit ne couvre pas ses tronçons`);
  }
});
test('chaque voiture du catalogue peut prendre la route', () => { for (const v of VOITURES) { const s = salle({ a: { pos: 2, voiture: v.id } }); const o = J.options(s.etat, 'a', v); assert.equal(o.allures.length, 3); assert.ok(o.allures.every((a) => a.permise)); assert.ok(o.elan >= 10 && o.elan <= 50); } });

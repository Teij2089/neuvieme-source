// Le contenu du jeu : voitures, cols, paysages, imprévus, fantômes. Ces tests disent en clair ce qui cloche quand on ajoute quelque chose.
import assert from 'node:assert/strict';
import test from 'node:test';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { COLS } from '../donnees/cols.js';
import { EVENEMENTS, METEOS } from '../donnees/evenements.js';
import { FANTOMES_CONNUS, TEMPERAMENTS } from '../donnees/fantomes.js';
import { PANCARTES } from '../donnees/pancartes.js';
import { PAYSAGES } from '../donnees/paysages.js';
import { BARRIERES, FOULE, MAILLOTS, PANTALONS, TETES } from '../donnees/public.js';
import * as R from '../donnees/reglages.js';
import { SILHOUETTES } from '../donnees/silhouettes.js';
import { MYSTERE, MYSTERE_POINTS, PAYS, POINTS, VOITURES } from '../donnees/voitures.js';
import { COULEURS_JOUEURS } from '../src/couleurs.js';
import { montagnes } from '../src/horizon.js';
import { ICONES } from '../src/icones.js';
import { colDe, longueur, montee, poser } from '../src/jeu.js';
import { MAX_PSEUDO } from '../src/textes.js';
import { GARAGE, PLONGEE, ROUTE, peindre } from '../src/voiture.js';

const COULEUR = /^(#[0-9a-f]{6}|rgba\(\d+,\d+,\d+,[\d.]+\))$/; const CASSE = /NaN|undefined|Infinity|M *Z|MM/; // un tracé vide ou un calcul raté
const ID = /^[a-z0-9]{2,20}$/; const HEXA = /^#[0-9a-f]{6}$/; const uniques = (l) => new Set(l).size === l.length;
// Des noms déposés à ne jamais employer, seuls ou dans un nom plus long.
const REELLES = 'toyota nissan honda mazda subaru mitsubishi suzuki daihatsu lexus isuzu datsun bmw mercedes benz audi volkswagen porsche opel renault peugeot citroen alpine simca fiat lancia ferrari lamborghini maserati alfa abarth austin rover lotus jaguar triumph caterham bentley volvo saab ford chevrolet dodge pontiac cadillac tesla hyundai kia skoda seat dacia supra skyline silvia trueno levin corolla celica miata impreza lancer civic integra swift carrera golf coccinelle beetle quattro megane clio delta stratos integrale cinquecento elise exige mustang camaro corvette charger mini cooper polo scirocco kombi kafer scarab scarabee libelle libellule berlinette gordini kei alto cappuccino zen revo evo evolution hilux yaris piccola panda bento soprano baron lebaron croquet'.split(' ');
const mots = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/[^a-z0-9]+/);

test('voitures : un vrai catalogue, sans aucun nom réel', () => {
  assert.ok(VOITURES.length >= 12, 'au moins 12 voitures'); assert.ok(uniques(VOITURES.map((v) => v.id)), 'deux voitures ont le même id'); assert.ok(uniques(VOITURES.map((v) => v.marque + v.modele)), 'deux voitures ont le même nom');
  for (const v of VOITURES) {
    const qui = `${v.marque} ${v.modele}`; assert.match(v.id, /^[a-z]{2,10}$/, `${qui} : id de 2 à 10 lettres minuscules, sans accent, ni espace, ni chiffre`); assert.ok(PAYS[v.pays], `${qui} : pays inconnu « ${v.pays} »`);
    for (const k of ['acceleration', 'tenue', 'freinage']) assert.ok(Number.isInteger(v[k]) && v[k] >= 1 && v[k] <= 5, `${qui} : ${k} doit aller de 1 à 5`);
    assert.equal(v.acceleration + v.tenue + v.freinage, POINTS, `${qui} : la somme des trois notes doit faire ${POINTS}`); assert.ok(v.modele.length <= 15, `${qui} : modèle trop long`); assert.ok(v.esprit.length <= 34, `${qui} : esprit trop long (${v.esprit.length})`);
    assert.deepEqual(mots(`${qui} ${v.esprit}`).filter((m) => REELLES.includes(m)), [], `${qui} : ce nom appartient à une vraie marque`);
    assert.ok(SILHOUETTES[v.silhouette || v.id], `${qui} : dessin manquant dans silhouettes.js`);
  }
  assert.equal(MYSTERE.acceleration + MYSTERE.tenue + MYSTERE.freinage, MYSTERE_POINTS); assert.ok(MYSTERE_POINTS > POINTS && !VOITURES.some((v) => v.id === MYSTERE.id)); assert.match(MYSTERE.id, /^[a-z]{2,10}$/); assert.ok(MYSTERE.modele.length <= 15 && MYSTERE.esprit.length <= 34 && SILHOUETTES[MYSTERE.id]);
  for (const p of ['japon', 'allemagne', 'france']) assert.ok(VOITURES.some((v) => v.pays === p), `aucune voiture : ${p}`);
});
test('voitures : chacune a son volume, sous tous les angles, de jour comme de nuit', () => {
  for (const v of VOITURES) for (const vue of [GARAGE, ROUTE, [0, PLONGEE], [90, PLONGEE], [156, PLONGEE], [180, PLONGEE], [204, PLONGEE], [-24, PLONGEE], [66, PLONGEE], [114, PLONGEE]]) for (const nuit of [false, true]) {
    const { boite: b, traces } = peindre(v.id, '#e0322a', vue, nuit); const qui = `${v.id}, vue ${vue}${nuit ? ', de nuit' : ''}`; const large = Math.abs(Math.cos((vue[0] * Math.PI) / 180)) > 0.8;
    assert.ok(b.l > (large ? 270 : 150) && b.l < 660 && b.h > 110 && b.h < 400, `${qui} : ${Math.round(b.l)} × ${Math.round(b.h)} cm, est-ce bien en mètres ?`); assert.ok(traces.length > 25, `${qui} : il manque des morceaux`);
    for (const t of traces) { assert.ok(t.d && !CASSE.test(t.d), `${qui} : tracé cassé ${t.d.slice(0, 40)}`); for (const c of [t.fond, t.trait]) if (c) assert.match(c, COULEUR, `${qui} : couleur inconnue ${c}`); assert.ok(t.fond || t.trait, `${qui} : un tracé sans couleur`); }
  }
  // La lumière vient d'en haut à gauche : la même couleur doit donner au moins trois clartés, sinon la voiture est plate.
  for (const v of VOITURES) { const rouges = new Set(peindre(v.id, '#e0322a').traces.map((t) => t.fond).filter((c) => /^#[c-f]/.test(c || '') && parseInt(c.slice(3, 5), 16) < 120)); assert.ok(rouges.size >= 3, `${v.id} : pas de relief, ${[...rouges]}`); }
});
test('paysages : trois plans de montagnes, des couleurs justes', () => {
  for (const [nom, p] of Object.entries(PAYSAGES)) {
    for (const c of [...p.ciel, p.brume, ...p.pente, ...p.feuillage.flat(), ...p.plans.flatMap((q) => [q.clair, q.ombre])]) assert.match(c, /^#[0-9a-f]{6}$/, `${nom} : couleur ${c}`); assert.equal(p.ciel.length, 2); assert.ok(['sapin', 'erable'].includes(p.genre), `${nom} : genre d’arbre inconnu`); assert.ok(p.arbres >= 0 && p.arbres <= 1 && p.neige >= 0 && p.neige <= 1); assert.equal(p.plans.length, 3, `${nom} : il faut trois plans de montagnes`);
    // La vue tourne autour de la montagne : l'horizon défile sans fin, chaque crête doit se raccorder à elle-même.
    for (const { crete: l } of p.plans) { const k = l.length - 1; assert.equal(l[0][1], l[k][1], `${nom} : une crête finit à la hauteur où elle commence`); assert.ok(l[1][1] > l[0][1] && l[k][1] < l[k - 1][1], `${nom} : une crête commence en montant et finit en descendant`); }
    for (const q of p.plans) { assert.equal(q.crete[0][0], 0, `${nom} : une crête commence à x = 0`); assert.equal(q.crete[q.crete.length - 1][0], 400, `${nom} : une crête finit à x = 400`); assert.ok(q.crete.every(([x, h], i) => h >= 0 && h <= 100 && (!i || x > q.crete[i - 1][0])), `${nom} : crête en désordre`); assert.ok(montagnes(q, 390, 88).every((t) => !CASSE.test(t.d)), `${nom} : montagne cassée`); }
  }
});
test('cols : une route de 9 à 12 tronçons, montée puis descendue, et une progression sans trou', () => {
  assert.ok(uniques(COLS.map((c) => c.id))); assert.equal(COLS[0].victoires, 0, 'le premier col est ouvert à tous');
  COLS.forEach((c, i) => {
    const col = colDe(c.id); const N = montee(col); assert.match(c.id, /^[a-z]{2,11}$/, `${c.nom} : id de 11 lettres au plus`); assert.ok(N >= 9 && N <= 12, `${c.nom} : ${N} tronçons`); assert.ok(longueur(col) >= 18 && longueur(col) <= 24, `${c.nom} : la course fait ${longueur(col)} tronçons`); assert.match(c.trace, /^[DTCSE ]+$/, `${c.nom} : lettre inconnue dans le tracé`); assert.equal(col.trace[0], 'D', `${c.nom} : le départ se donne en ligne droite`); assert.notEqual(col.trace[N - 1], 'T', `${c.nom} : pas de tunnel au sommet`); assert.ok(PAYSAGES[c.paysage], `${c.nom} : paysage inconnu « ${c.paysage} »`);
    if (i) assert.ok(c.victoires > COLS[i - 1].victoires, `${c.nom} : doit demander plus de victoires que le précédent`);
    if (c.nuit) assert.ok(c.nuit[0] >= 1 && c.nuit[0] <= c.nuit[1] && c.nuit[1] <= N, `${c.nom} : nuit hors de la route`); assert.ok(c.raccourcis >= 1); assert.ok(c.imprevus + c.raccourcis < N - 1, `${c.nom} : trop de cartes pour la route`); for (let g = 0; g < 40; g++) { const { imprevus: { t0, ...cartes }, raccourcis } = poser(col); void t0; assert.deepEqual([Object.keys(cartes).length, Object.keys(raccourcis).length], [c.imprevus, c.raccourcis], `${c.nom} : pas de place pour toutes les cartes`); }
    assert.ok(c.meteo.every((id) => METEOS.some((m) => m.id === id)) && uniques(c.meteo), `${c.nom} : météo inconnue`);
    [...col.trace].forEach((l, n) => { if (l === 'E') assert.ok(c.noms[n + 1], `${c.nom} : l’épingle du tronçon ${n + 1} n’a pas de nom`); });
    const noms = Object.entries(c.noms); assert.ok(noms.length >= 2, `${c.nom} : il lui faut des endroits connus`); for (const [n, nom] of noms) { assert.ok(Number(n) >= 1 && Number(n) <= N, `${nom} : le tronçon ${n} n’existe pas`); assert.ok(nom.length <= 24, `${nom} : nom trop long`); assert.notEqual(col.trace[n - 1], 'T', `${nom} : dans un tunnel, pas de place pour le public`); }
  });
  assert.ok(uniques(COLS.flatMap((c) => [...Object.values(c.noms), ...(c.reserve || [])])), 'deux virages portent le même nom'); for (const nom of ['Galibier', 'Iseran', 'Tourmalet']) assert.ok(COLS.some((c) => c.nom.includes(nom)), nom); assert.ok(COLS.some((c) => c.nuit)); for (const t of Object.keys(R.TRONCONS)) assert.ok(COLS.some((c) => c.trace.includes(t)), `type de tronçon jamais utilisé : ${t}`);
});
test('imprévus : un dessin, un texte, un effet connu', () => {
  assert.ok(uniques(EVENEMENTS.map((e) => e.id))); assert.ok(EVENEMENTS.some((e) => e.bon) && EVENEMENTS.some((e) => !e.bon));
  for (const e of EVENEMENTS) {
    assert.match(e.id, ID); assert.ok(ICONES[e.icone], `${e.nom} : icône inconnue « ${e.icone} »`); assert.ok(e.nom.length <= 18 && e.court.length <= 13 && e.texte.length <= 70, `${e.nom} : texte trop long`);
    assert.ok(Object.keys(e.effet).length && Object.keys(e.effet).every((k) => ['avance', 'pneus', 'essence', 'turbos', 'risque', 'limite'].includes(k)), `${e.nom} : effet inconnu`); assert.ok(!e.si || R.ALLURES[e.si], `${e.nom} : allure inconnue`); if (e.effet.limite) assert.ok(['prudent', 'normal'].includes(e.effet.limite));
    for (const k of ['pneus', 'essence', 'risque']) if (e.effet[k]) assert.match(e.texte, new RegExp(`\\b${Math.abs(e.effet[k])}\\b`), `${e.nom} : le texte n’annonce pas le bon chiffre`);
  }
});
test('météo : un nom, un dessin, un risque annoncé, une durée', () => {
  assert.ok(uniques([...METEOS, ...EVENEMENTS].map((m) => m.id)), 'deux imprévus ont le même id');
  for (const m of METEOS) {
    assert.match(m.id, /^[a-z]{2,14}$/, `${m.nom} : id en lettres minuscules, sans chiffre`); assert.ok(ICONES[m.icone], `${m.nom} : icône inconnue « ${m.icone} »`); assert.ok(['pluie', 'neige'].includes(m.ciel), `${m.nom} : ciel inconnu`); assert.ok(m.nom.length <= 18 && m.texte.length <= 70, `${m.nom} : texte trop long`);
    assert.ok(m.risque > 0 && m.risque <= 30); assert.ok(m.texte.includes(`${m.risque} %`), `${m.nom} : le texte n’annonce pas le bon risque`); assert.ok(m.duree[0] >= 2 && m.duree[0] <= m.duree[1] && m.duree[1] <= 9, `${m.nom} : durée`); assert.ok(COLS.some((c) => c.meteo.includes(m.id)), `${m.nom} : ne tombe nulle part`);
  }
  assert.ok(R.METEO.chances >= 0 && R.METEO.chances <= 100 && R.METEO.debut[0] >= 2 && R.METEO.debut[0] <= R.METEO.debut[1], 'jamais dès le départ : il faut la voir venir');
});
test('pneus et réglages : deux choix clairs, et rien de gratuit', () => {
  for (const liste of [R.GOMMES, R.REGLAGES]) { assert.equal(Object.keys(liste).length, 2, 'un choix entre deux'); assert.ok(uniques(Object.values(liste).map((x) => x.lettre)), 'deux choix ont la même lettre'); for (const x of Object.values(liste)) { assert.match(x.lettre, /^[a-z]$/); assert.ok(x.nom.length <= 18 && x.texte.length <= 32, `${x.nom} : texte trop long (${x.texte.length})`); } }
  const { tendre, dure } = R.GOMMES; assert.ok(tendre.risque < 0 && dure.risque > 0, 'les tendres collent mieux'); assert.ok(tendre.usure.attaque > 0 && dure.usure.attaque < 0, 'mais s’usent plus vite'); for (const g of [tendre, dure]) { assert.match(g.bande, HEXA); for (const [a, k] of Object.entries(g.usure)) assert.ok(R.ALLURES[a].pneus + k > 0, `${g.nom} : ${a} doit user un peu`); }
  for (const x of Object.values(R.REGLAGES)) { assert.ok(ICONES[x.icone], `${x.nom} : icône inconnue`); assert.ok(Object.keys(x.points).length === 1 && Object.entries(x.points).every(([k, n]) => ['acceleration', 'tenue', 'freinage'].includes(k) && n === 1), `${x.nom} : un point, pas plus`); }
});
test('public : des couleurs, et assez de monde', () => {
  for (const c of [...MAILLOTS, ...TETES, PANTALONS, ...BARRIERES]) assert.match(c, HEXA); assert.ok(MAILLOTS.length > 2 && TETES.length > 1 && BARRIERES.length > 1); assert.deepEqual(Object.keys(FOULE).sort(), ['depart', 'endroit', 'epingle', 'sommet']);
});
test('pancartes et autocollants : lisibles, et sans doublon', () => {
  assert.equal(PANCARTES.length, 16); assert.ok(uniques(PANCARTES)); for (const p of PANCARTES) assert.ok(p.length <= 22 && p === p.toUpperCase(), p);
  assert.ok(AUTOCOLLANTS.length >= 6); for (const k of ['id', 'nom', 'lettre']) assert.ok(uniques(AUTOCOLLANTS.map((a) => a[k])), k);
  for (const a of AUTOCOLLANTS) { assert.match(a.id, ID); assert.match(a.lettre, /^[b-r]$/, a.nom); assert.ok(a.nom.length <= 14); for (const t of a.traces) { assert.match(t.fond, HEXA); assert.match(t.d, /^M[-\dMLCZ. ]+Z$/, a.nom); for (const x of t.d.match(/-?[\d.]+/g)) assert.ok(x >= -4 && x <= 28, `${a.nom} : ${x} sort du carré`); } }
});
test('réglages, fantômes, couleurs : rien ne manque', () => {
  const { prudent, normal, attaque } = R.ALLURES; assert.ok(prudent.avance < normal.avance && normal.avance < attaque.avance, 'plus on attaque, plus on avance'); assert.ok(attaque.pneus > normal.pneus && attaque.essence > normal.essence, 'l’Attaque use et consomme plus'); assert.ok(attaque.danger && !normal.danger && !prudent.danger);
  assert.equal(R.TURBOS, 2); assert.equal(R.RACCOURCI.troncons, 2); assert.equal(R.RACCOURCI.perdu, 1 / 3); assert.equal(R.DUEL_RECUL, 1); assert.deepEqual([R.JOUEURS_MIN, R.JOUEURS_MAX], [2, 6]);
  assert.equal(COULEURS_JOUEURS.length, 12, 'douze couleurs : la base ne peut pas en garder plus'); assert.ok(uniques(COULEURS_JOUEURS.map((c) => c.fond))); for (const t of Object.values(R.TRONCONS)) assert.ok(ICONES[t.cle], `icône de tronçon : ${t.cle}`);
  assert.ok(FANTOMES_CONNUS.length >= R.FANTOMES); for (const f of FANTOMES_CONNUS) { assert.ok(TEMPERAMENTS[f.temperament], f.nom); assert.ok(f.nom.length <= MAX_PSEUDO, `${f.nom} : nom trop long`); }
});

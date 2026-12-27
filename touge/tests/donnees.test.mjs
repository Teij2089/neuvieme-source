// Le contenu du jeu : voitures, cols, imprévus, fantômes. Ces tests disent en clair ce qui cloche quand on ajoute quelque chose.
import assert from 'node:assert/strict';
import test from 'node:test';
import { COLS } from '../donnees/cols.js';
import { EVENEMENTS } from '../donnees/evenements.js';
import { FANTOMES_CONNUS, TEMPERAMENTS } from '../donnees/fantomes.js';
import * as R from '../donnees/reglages.js';
import { SILHOUETTES } from '../donnees/silhouettes.js';
import { PAYS, POINTS, VOITURES } from '../donnees/voitures.js';
import { COULEURS_JOUEURS } from '../src/couleurs.js';
import { ICONES } from '../src/icones.js';
import { longueur, colDe } from '../src/jeu.js';
import { MAX_PSEUDO } from '../src/textes.js';
import { COULEURS, dessin } from '../src/voiture.js';

const ID = /^[a-z0-9]{2,20}$/; const uniques = (l) => new Set(l).size === l.length;
// Des noms déposés à ne jamais employer, seuls ou dans un nom plus long.
const REELLES = 'toyota nissan honda mazda subaru mitsubishi suzuki daihatsu lexus isuzu datsun bmw mercedes benz audi volkswagen porsche opel renault peugeot citroen alpine simca fiat lancia ferrari lamborghini maserati alfa abarth austin rover lotus jaguar triumph caterham bentley volvo saab ford chevrolet dodge pontiac cadillac tesla hyundai kia skoda seat dacia supra skyline silvia trueno levin corolla celica miata impreza lancer civic integra swift carrera golf coccinelle beetle quattro megane clio delta stratos integrale cinquecento elise exige mustang camaro corvette charger mini cooper polo scirocco kombi kafer scarab scarabee libelle libellule berlinette gordini kei alto cappuccino zen revo evo evolution hilux yaris piccola panda bento soprano baron lebaron croquet'.split(' ');
const mots = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/[^a-z0-9]+/);

test('voitures : un vrai catalogue, sans aucun nom réel', () => {
  assert.ok(VOITURES.length >= 12, 'au moins 12 voitures'); assert.ok(uniques(VOITURES.map((v) => v.id)), 'deux voitures ont le même id'); assert.ok(uniques(VOITURES.map((v) => v.marque + v.modele)), 'deux voitures ont le même nom');
  for (const v of VOITURES) {
    const qui = `${v.marque} ${v.modele}`; assert.match(v.id, ID, `${qui} : id en minuscules, sans accent ni espace`); assert.ok(PAYS[v.pays], `${qui} : pays inconnu « ${v.pays} »`);
    for (const k of ['acceleration', 'tenue', 'freinage']) assert.ok(Number.isInteger(v[k]) && v[k] >= 1 && v[k] <= 5, `${qui} : ${k} doit aller de 1 à 5`);
    assert.equal(v.acceleration + v.tenue + v.freinage, POINTS, `${qui} : la somme des trois notes doit faire ${POINTS}`); assert.ok(v.modele.length <= 15, `${qui} : modèle trop long`); assert.ok(v.esprit.length <= 34, `${qui} : esprit trop long (${v.esprit.length})`);
    assert.deepEqual(mots(`${qui} ${v.esprit}`).filter((m) => REELLES.includes(m)), [], `${qui} : ce nom appartient à une vraie marque`);
    assert.ok(SILHOUETTES[v.silhouette || v.id], `${qui} : dessin manquant dans silhouettes.js`);
  }
  for (const p of ['japon', 'allemagne', 'france']) assert.ok(VOITURES.some((v) => v.pays === p), `aucune voiture : ${p}`);
});
test('voitures : chaque dessin est complet et tient dans son cadre', () => {
  for (const v of VOITURES) {
    const { boite, contour, pieces } = dessin(v.id); assert.ok(contour && !/NaN|undefined|Infinity/.test(contour + pieces.map((p) => p.d).join('')), `${v.id} : tracé cassé`);
    assert.ok(boite.l > 250 && boite.l < 560 && boite.h > 100 && boite.h < 210, `${v.id} : ${Math.round(boite.l)} × ${Math.round(boite.h)} cm, est-ce bien en mètres ?`);
    for (const p of pieces) assert.ok(p.genre === 'caisse' || COULEURS[p.genre], `${v.id} : couleur inconnue ${p.genre}`); for (const g of ['caisse', 'vitre', 'pneu']) assert.ok(pieces.some((p) => p.genre === g) || (g === 'vitre' && SILHOUETTES[v.silhouette || v.id].casque), `${v.id} : il manque ${g}`);
  }
});
test('cols : de 18 à 24 tronçons, et une progression sans trou', () => {
  assert.ok(uniques(COLS.map((c) => c.id))); assert.equal(COLS[0].victoires, 0, 'le premier col est ouvert à tous');
  COLS.forEach((c, i) => {
    const n = longueur(colDe(c.id)); assert.match(c.id, ID); assert.ok(n >= 18 && n <= 24, `${c.nom} : ${n} tronçons`); assert.match(c.trace, /^[DTCSE ]+$/, `${c.nom} : lettre inconnue dans le tracé`);
    if (i) assert.ok(c.victoires > COLS[i - 1].victoires, `${c.nom} : doit demander plus de victoires que le précédent`);
    if (c.nuit) assert.ok(c.nuit[0] >= 1 && c.nuit[0] <= c.nuit[1] && c.nuit[1] <= n, `${c.nom} : nuit hors du parcours`); assert.ok(c.imprevus + c.raccourcis < n - 1, `${c.nom} : trop de cartes pour le parcours`); assert.ok(c.raccourcis >= 1);
  });
  for (const nom of ['Galibier', 'Iseran', 'Tourmalet']) assert.ok(COLS.some((c) => c.nom.includes(nom)), nom); assert.ok(COLS.some((c) => c.nuit)); for (const t of Object.keys(R.TRONCONS)) assert.ok(COLS.some((c) => c.trace.includes(t)), `type de tronçon jamais utilisé : ${t}`);
});
test('imprévus : un dessin, un texte, un effet connu', () => {
  assert.ok(uniques(EVENEMENTS.map((e) => e.id))); assert.ok(EVENEMENTS.some((e) => e.bon) && EVENEMENTS.some((e) => !e.bon));
  for (const e of EVENEMENTS) {
    assert.match(e.id, ID); assert.ok(ICONES[e.icone], `${e.nom} : icône inconnue « ${e.icone} »`); assert.ok(e.nom.length <= 18 && e.court.length <= 13 && e.texte.length <= 70, `${e.nom} : texte trop long`);
    assert.ok(Object.keys(e.effet).length && Object.keys(e.effet).every((k) => ['avance', 'pneus', 'essence', 'turbos', 'risque', 'limite'].includes(k)), `${e.nom} : effet inconnu`); assert.ok(!e.si || R.ALLURES[e.si], `${e.nom} : allure inconnue`); if (e.effet.limite) assert.ok(['prudent', 'normal'].includes(e.effet.limite));
  }
});
test('réglages, fantômes, couleurs : rien ne manque', () => {
  const { prudent, normal, attaque } = R.ALLURES; assert.ok(prudent.avance < normal.avance && normal.avance < attaque.avance, 'plus on attaque, plus on avance'); assert.ok(attaque.pneus > normal.pneus && attaque.essence > normal.essence, 'l’Attaque use et consomme plus'); assert.ok(attaque.danger && !normal.danger && !prudent.danger);
  assert.equal(R.TURBOS, 2); assert.equal(R.RACCOURCI.troncons, 2); assert.equal(R.RACCOURCI.perdu, 1 / 3); assert.equal(R.DUEL_RECUL, 1); assert.deepEqual([R.JOUEURS_MIN, R.JOUEURS_MAX], [2, 6]);
  assert.equal(COULEURS_JOUEURS.length, R.JOUEURS_MAX, 'une couleur par joueur'); for (const t of Object.values(R.TRONCONS)) assert.ok(ICONES[t.cle], `icône de tronçon : ${t.cle}`);
  assert.ok(FANTOMES_CONNUS.length >= R.FANTOMES); for (const f of FANTOMES_CONNUS) { assert.ok(TEMPERAMENTS[f.temperament], f.nom); assert.ok(f.nom.length <= MAX_PSEUDO, `${f.nom} : nom trop long`); }
});

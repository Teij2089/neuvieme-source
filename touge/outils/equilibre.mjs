// Mesure l'équilibre du jeu, avec les chiffres de donnees/reglages.js :   npm run equilibre
//   1. Le jeu parfait : le nombre moyen de tours qu'il faut à chaque voiture quand on choisit toujours le mieux (calcul exact, par beau temps), avec les pneus et le réglage qui lui vont le mieux.
//   2. Des courses entières entre pilotes simulés, sous la pluie et la neige quand il en tombe : durée, duels, stands, sorties, et chances de gagner de chaque voiture, de chaque choix de pneus et de réglage.
//   3. Le mode police : les chances de la police selon le nombre de pilotes.
// Moins d'une minute, sur tous les cœurs de la machine.
import os from 'node:os';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { COLS } from '../donnees/cols.js';
import { TEMPERAMENTS } from '../donnees/fantomes.js';
import * as R from '../donnees/reglages.js';
import { MYSTERE, VOITURES } from '../donnees/voitures.js';
import * as J from '../src/jeu.js';

// Un hasard qui donne toujours la même suite : deux mesures se comparent.
export function suite(graine) {
  let a = graine >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const CHOIX = [...Object.keys(R.ALLURES), 'raccourci']; const aZero = () => Object.fromEntries(CHOIX.map((k) => [k, 0]));

// ---------- 1. Le jeu parfait ----------
// Pour chaque situation d'un pilote seul en piste (case, jauges, turbos, gêne du tour), le nombre moyen de tours qu'il lui reste en jouant au mieux.
// Rend { tours } depuis le départ, et { part } : la part de chaque allure dans ces parties parfaites.
const GENES = [null, 'normal', 'prudent'].flatMap((limite) => [false, true].map((glisse) => ({ limite, risque: glisse ? Math.max(...Object.values(J.IMPREVU).map((x) => x.effet.risque || 0)) : 0 })));
const numeroGene = (limite, risque) => GENES.findIndex((g) => g.limite === (limite || null) && !!g.risque === !!risque);
const NP = R.PNEUS + 1; const NE = R.ESSENCE + 1; const NT = R.TURBOS_MAX + 1; const NG = GENES.length; const TAILLE = NP * NE * NT * NG;
const borne = (x, max) => (x < 0 ? 0 : x > max ? max : x); const cle = (pneus, essence, turbos, gene) => ((borne(pneus, R.PNEUS) * NE + borne(essence, R.ESSENCE)) * NT + turbos) * NG + gene;
export function parfait(colId, voiture, poses) {
  const col = J.colDe(colId); const arrivee = J.ligne(col); const V = Array.from({ length: arrivee }, () => new Float64Array(TAILLE)); const plein = (turbos) => cle(R.PNEUS, R.ESSENCE, turbos, 0);
  // Une issue : { p : sa probabilité, pos : la case (null : la ligne est franchie), dp, de : ce que deviennent les pneus et l'essence, turbos, gene }.
  const issue = (p, de, pos, c) => {
    if (pos >= arrivee) return { p, pos: null }; const x = J.arriveSur(col, de, pos) ? J.IMPREVU[poses.imprevus[J.cleT(J.borne(col, J.numero(pos)))]] : null;
    const f = !x || (x.toutTerrain && voiture.toutTerrain) || (!x.bon && c.allure === 'prudent') || (x.si && x.si !== c.allure) ? {} : x.effet; const fin = Math.max(0, pos + (f.avance || 0)); if (fin >= arrivee) return { p, pos: null };
    return { p, pos: fin, dp: (f.pneus || 0) - c.pneus, de: (f.essence || 0) - c.essence, turbos: Math.min(R.TURBOS_MAX, c.turbos + (c.offerts || 0) + (f.turbos || 0)), gene: numeroGene(f.limite, f.risque) };
  };
  const memo = {};
  const coupsDe = (pos, turbos, g) => (memo[[pos, turbos, g]] ||= (() => {
    const o = J.options({ col: colId, raccourcis: poses.raccourcis, pilotes: { x: { pos, turbos, ...GENES[g] } } }, 'x', voiture); const coups = [];
    for (const a of o.allures) if (a.permise) for (const turbo of turbos ? [0, 1] : [0]) coups.push({ allure: a.cle, n: a.avance + turbo * o.turbo.bonus, pneus: a.pneus, essence: a.essence, turbos: turbos - turbo, offerts: a.turbos, rate: a.risque / 100, elan: a.elan ? Math.min(100, o.elan) / 100 : 0 });
    if (o.raccourci) coups.push({ allure: 'raccourci', n: R.RACCOURCI.troncons * R.CASES, pneus: R.RACCOURCI.pneus, essence: R.RACCOURCI.essence, turbos, rate: R.RACCOURCI.perdu, elan: 0 });
    for (const c of coups) { c.issues = [issue((1 - c.rate) * (1 - c.elan), pos, pos + c.n, c)]; if (c.elan) c.issues.push(issue((1 - c.rate) * c.elan, pos, pos + c.n + 1, c)); if (c.rate) c.issues.push({ p: c.rate, pos, dp: -c.pneus, de: -c.essence, turbos: c.turbos, gene: 0 }); }
    return coups;
  })());
  const meilleur = (coups, pn, es) => { let v = Infinity; let quel = null; for (const c of coups) { let x = 1; for (const i of c.issues) if (i.pos !== null) x += i.p * V[i.pos][cle(pn + i.dp, es + i.de, i.turbos, i.gene)]; if (x < v) { v = x; quel = c; } } return { v, quel }; };
  // On ne recule jamais plus bas que sa case de départ : en partant de l'arrivée, chaque case ne dépend que d'elle-même et de celles déjà calculées.
  for (let pos = arrivee - 1; pos >= 0; pos--) {
    V[pos].fill((arrivee - pos) / 3 + 1);
    for (let passe = 0, ecart = 1; passe < 40 && ecart > 1e-3; passe++) {
      ecart = 0;
      for (let turbos = 0; turbos < NT; turbos++) for (let g = 0; g < NG; g++) {
        const coups = coupsDe(pos, turbos, g);
        for (let pn = 0; pn < NP; pn++) for (let es = 0; es < NE; es++) { const v = !pn || !es ? 1 + V[pos][plein(turbos)] : meilleur(coups, pn, es).v; const k = cle(pn, es, turbos, g); ecart = Math.max(ecart, Math.abs(V[pos][k] - v)); V[pos][k] = v; }
      }
    }
  }
  // On rejoue depuis le départ, en suivant toutes les issues à la fois, pour savoir quelles allures servent.
  const part = aZero(); let ici = new Map([[plein(R.TURBOS), 1]]);
  for (let tour = 0; tour < 60 && ici.size; tour++) {
    const apres = new Map(); const poser = (pos, k, p) => { const x = pos * TAILLE + k; apres.set(x, (apres.get(x) || 0) + p); };
    for (const [x, p] of ici) {
      if (p < 1e-6) continue; const pos = Math.floor(x / TAILLE); const r = x % TAILLE; const g = r % NG; const turbos = Math.floor(r / NG) % NT; const es = Math.floor(r / NG / NT) % NE; const pn = Math.floor(r / NG / NT / NE);
      if (!pn || !es) { poser(pos, plein(turbos), p); continue; }
      const { quel } = meilleur(coupsDe(pos, turbos, g), pn, es); part[quel.allure] += p; for (const i of quel.issues) if (i.pos !== null) poser(i.pos, cle(pn + i.dp, es + i.de, i.turbos, i.gene), p * i.p);
    }
    ici = apres;
  }
  const total = Object.values(part).reduce((x, y) => x + y, 0); for (const k of Object.keys(part)) part[k] /= total;
  return { tours: V[0][plein(R.TURBOS)], part };
}

// ---------- 2. Des courses entières ----------
// Ce que coûte ou rapporte une carte, en cases, à vue de nez.
const prixDe = (f) => (f.avance || 0) + (2.4 * (f.pneus || 0)) / R.PNEUS + (2.4 * (f.essence || 0)) / R.ESSENCE + 1.5 * (f.turbos || 0) - 0.025 * (f.risque || 0) - (f.limite === 'prudent' ? 1.3 : f.limite ? 0.5 : 0);
// Un joueur « normal » : il regarde où il va tomber, évite ce qu'il voit, attaque quand le risque lui paraît raisonnable, garde ses turbos pour les lignes droites.
export function joueurMoyen(etat, id, voiture, hasard) {
  const o = J.options(etat, id, voiture); const p = etat.pilotes[id]; const col = J.colDe(etat.col); const arrivee = J.ligne(col); let mieux = null;
  const gain = (pos, allure) => { // ce que vaut une case d'arrivée, en cases
    if (pos >= arrivee) return arrivee - p.pos + 1; const n = J.numero(pos); let g = pos - p.pos; if (!J.arriveSur(col, p.pos, pos)) return g;
    const x = J.carteVisible(etat, n); if (x === 'cachee') g -= allure === 'prudent' ? 0 : 0.4; else if (x && !(x.toutTerrain && voiture.toutTerrain) && (x.bon || (allure !== 'prudent' && (!x.si || x.si === allure)))) g += prixDe(x.effet);
    if (etat.raccourcis?.[J.cleT(J.borne(col, n))]) g += 0.6; if (J.tronconNumero(col, n).lance) g += 0.3; return g;
  };
  const essayer = (choix, n, chance, elan, pneus, essence, prix, plus = 0) => {
    const v = chance * ((1 - elan) * gain(p.pos + n, choix.allure) + elan * gain(p.pos + n + 1, choix.allure) + plus) - Math.max(pneus / R.PNEUS, essence / R.ESSENCE) * 2.4 - prix + (hasard() - 0.5);
    if (!mieux || v > mieux.v) mieux = { v, choix };
  };
  for (const a of o.allures) if (a.permise) {
    const offert = a.turbos && p.turbos < R.TURBOS_MAX ? 1.2 : 0; // un turbo de plus vaut un peu plus d'une case
    essayer({ allure: a.cle }, a.avance, 1 - a.risque / 100, a.elan ? o.elan / 100 : 0, a.pneus, a.essence, 0, offert);
    if (o.turbo.reste && (o.troncon.lance || arrivee - p.pos <= 8)) essayer({ allure: a.cle, turbo: true }, a.avance + o.turbo.bonus, 1 - a.risque / 100, a.elan ? o.elan / 100 : 0, a.pneus, a.essence, 1, offert);
  }
  if (o.raccourci) essayer({ allure: 'raccourci' }, R.RACCOURCI.troncons * R.CASES, 1 - R.RACCOURCI.perdu, 0, R.RACCOURCI.pneus, R.RACCOURCI.essence, 0);
  return mieux.choix;
}
// Joue une course jusqu'au podium. pilotes = [{ voiture, humain } ou { voiture, fantome }]. Rend le classement et ce qui s'est passé.
export function course(colId, pilotes, hasard, police = false) {
  const joueurs = Object.fromEntries(pilotes.map((p, i) => [`j${i}`, { nom: `J${i}`, voiture: p.voiture, arrivee: i, ...(p.fantome ? { fantome: p.fantome } : {}) }]));
  const salle = { reglages: { col: colId, police }, joueurs, presence: Object.fromEntries(Object.keys(joueurs).map((id) => [id, { c: { x: true } }])), etat: { phase: 'salon', partie: 0, tour: 0 } };
  let t = 0; salle.etat = J.nouvelleCourse(salle, t, hasard); const bilan = { duels: 0, toursDuel: 0, imprevus: 0, evites: 0, mouilles: 0, allures: aZero(), epingles: 0, mi: null };
  for (let garde = 0; garde < 1000 && salle.etat.phase !== 'podium'; garde++) {
    const e = salle.etat; t = J.finChrono(e) + J.GRACE + 1;
    if (e.phase === 'choix') { const c = {}; for (const [id, j] of Object.entries(joueurs)) if (!j.fantome && J.doitChoisir(salle, id)) c[id] = joueurMoyen(e, id, J.voitureDe(j.voiture), hasard); salle.choix = { [J.cleTour(e)]: c }; if (J.meteo(e)) bilan.mouilles++; }
    const s = J.suivante(salle, t, t, hasard); if (!s) continue; salle.etat = s;
    if (!bilan.mi) { const t2 = Object.entries(s.pilotes).sort((a, b) => b[1].pos - a[1].pos); if (t2[0][1].pos >= J.ligne(J.colDe(colId)) / 2) bilan.mi = t2[0][0]; }
    if (s.phase === 'recit') { bilan.duels += s.duels.length; if (s.duels.length) bilan.toursDuel++; for (const r of Object.values(s.recit)) { if (r.imprevu) { bilan.imprevus++; if (r.evite) bilan.evites++; } if (r.allure) { bilan.allures[r.allure]++; if (J.tronconDe(J.colDe(colId), r.de).cle === 'epingle') bilan.epingles++; } } }
  }
  const l = J.classement(salle); bilan.tours = salle.etat.tour; bilan.rangs = Object.fromEntries(l.map((j) => [j.id, j.rang])); bilan.pilotes = salle.etat.pilotes; bilan.police = salle.etat.police; bilan.gagne = Object.fromEntries(l.map((j) => [j.id, j.gagne])); bilan.pris = Object.keys(bilan.pilotes).filter((id) => J.estAttrape(salle.etat, id)).length; bilan.egaux = l.filter((j) => j.rang === 1).length > 1; bilan.ecart = l[0].pos - l[1].pos; bilan.dernier = l[0].pos - l.at(-1).pos; bilan.meneurGagne = bilan.rangs[bilan.mi] === 1; return bilan;
}

// ---------- Le partage du travail entre les cœurs, et l'affichage ----------
const POSES = 2; const COURSES = 4000; const CHASSES = 500; // tirages d'imprévus par col pour le jeu parfait ; courses simulées par col ; courses avec la police, par col et par nombre de pilotes
const PREPARATIONS = Object.keys(R.GOMMES).flatMap((gomme) => Object.keys(R.REGLAGES).map((reglage) => ({ gomme, reglage }))); const nomPrep = (p) => `${p.gomme}, ${p.reglage}`;
const compter = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
function travail({ quoi, colId, graine }) {
  const h = suite(graine);
  if (quoi === 'parfait') {
    const poses = Array.from({ length: POSES }, () => J.poser(J.colDe(colId), h)); const faits = {}; const part = {}; let n = 0;
    const jouer = (mot) => { const v = J.voitureDe(mot); return (faits[[v.acceleration, v.tenue, v.freinage, v.gomme, v.toutTerrain]] ||= (() => { const l = poses.map((p) => parfait(colId, v, p)); for (const r of l) for (const [k, x] of Object.entries(r.part)) compter(part, k, x); n += l.length; return l.reduce((x, r) => x + r.tours, 0) / POSES; })()); }; // mêmes notes, même résultat : inutile de refaire le calcul
    const tours = {}; const preps = {}; const mieux = {};
    tours[MYSTERE.id] = Math.min(...PREPARATIONS.map((p) => jouer(J.preparer({ voiture: MYSTERE.id, ...p }))));
    for (const v of VOITURES) { const l = PREPARATIONS.map((p) => jouer(J.preparer({ voiture: v.id, ...p }))); tours[v.id] = Math.min(...l); l.forEach((x, i) => compter(preps, nomPrep(PREPARATIONS[i]), x / VOITURES.length)); compter(mieux, nomPrep(PREPARATIONS[l.indexOf(tours[v.id])])); }
    for (const k of Object.keys(part)) part[k] /= n; return { quoi, colId, part, tours, preps, mieux };
  }
  const s = { quoi, colId, n: 0, tours: 0, liste: [], duels: 0, toursDuel: 0, ecart: 0, meneur: 0, stands: 0, sorties: 0, imprevus: 0, evites: 0, mouillees: 0, mouilles: 0, allures: aZero(), epingles: 0, chasses: {}, victoires: {}, departs: {}, egaux: 0, solo: 0, soloN: 0, fantomes: {}, fantomesN: {} };
  for (let i = 0; i < COURSES; i++) {
    const autos = J.melanger(VOITURES, h).slice(0, 4).map((v) => ({ id: v.id, ...PREPARATIONS[Math.floor(h() * PREPARATIONS.length)] })); const mots = autos.map(({ id, ...p }) => J.preparer({ voiture: id, ...p }));
    const b = course(colId, mots.map((voiture) => ({ voiture })), h); s.n++; s.tours += b.tours; s.liste.push(b.tours); s.duels += b.duels; s.imprevus += b.imprevus; s.evites += b.evites; s.egaux += b.egaux ? 1 : 0; s.toursDuel += b.toursDuel; s.ecart += b.ecart; s.meneur += b.meneurGagne ? 1 : 0; s.mouilles += b.mouilles; s.mouillees += b.mouilles ? 1 : 0;
    for (const k of Object.keys(s.allures)) s.allures[k] += b.allures[k]; s.epingles += b.epingles;
    autos.forEach((a, k) => { for (const x of [a.id, a.gomme, `r-${a.reglage}`, nomPrep(a)]) { compter(s.departs, x); if (b.rangs[`j${k}`] === 1) compter(s.victoires, x); } const p = b.pilotes[`j${k}`]; s.stands += p.stands || 0; s.sorties += p.sorties || 0; });
    if (i % 2) continue; const f = J.tirerFantomes(R.FANTOMES, [mots[0]], h); const c = course(colId, [{ voiture: mots[0] }, ...f], h); s.soloN++; if (c.rangs.j0 === 1) s.solo++;
    f.forEach((x, k) => { compter(s.fantomesN, x.fantome); if (c.rangs[`j${k + 1}`] === 1) compter(s.fantomes, x.fantome); });
  }
  for (let n = 2; n <= R.JOUEURS_MAX; n++) {
    const x = s.chasses[n] = { n: 0, police: 0, pris: 0, tours: 0 };
    for (let i = 0; i < CHASSES; i++) { const l = J.melanger(VOITURES, h).slice(0, n).map((v) => ({ voiture: J.preparer({ voiture: v.id, ...PREPARATIONS[Math.floor(h() * PREPARATIONS.length)] }) })); const b = course(colId, l, h, true); x.n++; x.police += b.gagne[b.police] ? 1 : 0; x.pris += b.pris; x.tours += b.tours; }
  }
  s.liste.sort((a, b) => a - b); s.liste = [0.05, 0.5, 0.95].map((q) => s.liste[Math.floor(q * s.liste.length)]); return s;
}
if (!isMainThread && workerData?.equilibre) parentPort.on('message', (m) => parentPort.postMessage(travail(m)));
else if (isMainThread && process.argv[1]?.endsWith('equilibre.mjs')) {
  const debut = Date.now(); const file = COLS.flatMap((c, i) => [{ quoi: 'parfait', colId: c.id, graine: 7 + i }, { quoi: 'courses', colId: c.id, graine: 70 + i }]).sort((a) => (a.quoi === 'parfait' ? -1 : 1)); const faits = [];
  await Promise.all(Array.from({ length: Math.min(file.length, os.availableParallelism()) }, () => new Promise((fini, rate) => {
    const w = new Worker(new URL(import.meta.url), { workerData: { equilibre: true } }); const suivant = () => { const m = file.shift(); if (m) w.postMessage(m); else { w.terminate(); fini(); } };
    w.on('message', (r) => { faits.push(r); suivant(); }); w.on('error', rate); suivant();
  })));
  const parCol = (quoi) => COLS.map((c) => faits.find((f) => f.quoi === quoi && f.colId === c.id)); const P = parCol('parfait'); const C = parCol('courses'); const col = (x) => String(x).padStart(12); const pct = (a, b) => `${((100 * a) / b).toFixed(0)} %`;
  const moyenne = (l) => l.reduce((a, b) => a + b, 0) / l.length; const total = (f) => C.reduce((s, c) => s + f(c), 0); const gagne = (k) => (100 * total((c) => c.victoires[k] || 0)) / total((c) => c.departs[k] || 0);
  const lignes = VOITURES.map((v) => ({ v, tours: P.map((p) => p.tours[v.id]), gagne: gagne(v.id) })).map((l) => ({ ...l, moyenne: moyenne(l.tours) })).sort((a, b) => a.moyenne - b.moyenne);
  console.log('1. Le jeu parfait : tours nécessaires à une voiture seule en piste, avec sa meilleure préparation\n' + 'Voiture (Acc. Tenue Frein.)'.padEnd(30) + COLS.map((c) => col(c.id)).join('') + col('moyenne') + col('gagne*'));
  for (const { v, tours, moyenne: m, gagne: g } of lignes) console.log(`${v.modele.slice(0, 20).padEnd(21)} ${v.acceleration} ${v.tenue} ${v.freinage}   ` + tours.map((x) => col(x.toFixed(2))).join('') + col(m.toFixed(2)) + col(`${g.toFixed(1)} %`));
  console.log(`${MYSTERE.modele.padEnd(21)} ${MYSTERE.acceleration} ${MYSTERE.tenue} ${MYSTERE.freinage}   ` + P.map((p) => col(p.tours[MYSTERE.id].toFixed(2))).join('') + col(moyenne(P.map((p) => p.tours[MYSTERE.id])).toFixed(2)) + '   (la voiture mystère)');
  console.log('allures utiles (P-N-A-D-R)'.padEnd(30) + P.map((p) => CHOIX.map((k) => (100 * p.part[k]).toFixed(0)).join('-')).map(col).join(''));
  const g = lignes.map((l) => l.gagne); console.log(`écart de la meilleure à la moins bonne : ${(lignes.at(-1).moyenne - lignes[0].moyenne).toFixed(2)} tour ; * victoires dans des courses à quatre joueurs moyens (25 % = équilibre) : de ${Math.min(...g).toFixed(1)} à ${Math.max(...g).toFixed(1)} %\n`);
  console.log('Pneus, réglage : tours (la meilleure pour … voitures sur ' + VOITURES.length + ')');
  for (const p of PREPARATIONS.map(nomPrep)) console.log(p.padEnd(30) + P.map((x) => col(`${x.preps[p].toFixed(2)} (${x.mieux[p] || 0})`)).join('') + col(moyenne(P.map((x) => x.preps[p])).toFixed(2)) + col(`${gagne(p).toFixed(1)} %`));
  console.log('\n' + '2. Des courses à quatre joueurs moyens'.padEnd(44) + COLS.map((c) => col(c.id)).join(''));
  const ligne = (nom, f) => console.log(nom.padEnd(44) + C.map((c) => col(f(c))).join('')); const parPilote = (c) => c.n * 4;
  ligne('tours par course', (c) => (c.tours / c.n).toFixed(1)); ligne('  de … à … (9 courses sur 10)', (c) => `${c.liste[0]}–${c.liste[2]}`); ligne('duels par course', (c) => (c.duels / c.n).toFixed(1)); ligne('stands par voiture', (c) => (c.stands / parPilote(c)).toFixed(1)); ligne('sorties de route par voiture', (c) => (c.sorties / parPilote(c)).toFixed(1));
  ligne('imprévus par voiture (dont évités)', (c) => `${(c.imprevus / parPilote(c)).toFixed(1)} (${(c.evites / parPilote(c)).toFixed(1)})`); ligne('courses où il pleut ou neige (tours)', (c) => `${pct(c.mouillees, c.n)} (${(c.mouilles / c.mouillees).toFixed(1)})`); const somme = (c) => Object.values(c.allures).reduce((a, b) => a + b, 0); for (const k of CHOIX) ligne(`choix ${k}`, (c) => pct(c.allures[k], somme(c))); ligne('  dans une épingle, on drifte', (c) => pct(c.allures.drift, c.epingles));
  for (const [k, x] of Object.entries(R.GOMMES)) ligne(`victoires en pneus ${x.nom.toLowerCase()}`, (c) => pct(c.victoires[k], c.departs[k])); for (const [k, x] of Object.entries(R.REGLAGES)) ligne(`victoires réglé pour la ${x.nom.toLowerCase()}`, (c) => pct(c.victoires[`r-${k}`], c.departs[`r-${k}`]));
  ligne('écart entre les deux premiers, en cases', (c) => (c.ecart / c.n).toFixed(1)); ligne('le meneur à mi-course gagne', (c) => pct(c.meneur, c.n)); ligne('premiers ex æquo', (c) => pct(c.egaux, c.n)); ligne(`un joueur moyen bat ${R.FANTOMES} fantômes`, (c) => pct(c.solo, c.soloN)); for (const t of Object.keys(TEMPERAMENTS)) ligne(`  victoires du fantôme ${t}`, (c) => pct(c.fantomes[t] || 0, c.fantomesN[t]));
  // Estimation : à quatre, le plus lent met une bonne quinzaine de secondes à choisir, et un duel se choisit en huit secondes.
  ligne('durée estimée à quatre, en minutes', (c) => (((c.tours / c.n) * (17 + (J.RECIT + 4 * J.RECIT_PILOTE + 2 * J.RECIT_SURPRISE) / 1000) + (c.toursDuel / c.n) * (8 + J.VERDICT / 1000)) / 60).toFixed(1));
  console.log('\n' + '3. Le mode police : la police gagne'.padEnd(44) + COLS.map((c) => col(c.id)).join('') + col('moyenne'));
  for (let n = 2; n <= R.JOUEURS_MAX; n++) { const t = (k) => total((c) => c.chasses[n][k]); console.log(`à ${n} pilotes (rattrapés ; tours)`.padEnd(44) + C.map((c) => { const x = c.chasses[n]; return col(`${pct(x.police, x.n)} (${(x.pris / x.n).toFixed(1)}; ${(x.tours / x.n).toFixed(0)})`); }).join(' ') + col(pct(t('police'), t('n')))); }
  console.log(`(${((Date.now() - debut) / 1000).toFixed(0)} s)`);
}

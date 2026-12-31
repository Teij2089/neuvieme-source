// Contrôles propres à « À tour de rôle » : chaque réponse est recalculée depuis le texte des pièces, et les faits (heures, marches,
// archères, poids, tailles, argent, trajets) sont comparés d'une pièce à l'autre, et à la maquette de la tour.
// Appelé par 3d/src/build/validate.mjs, après les contrôles communs à tous les épisodes.
import { HM, PAR_TOUR, VOLEE, HAUT, ARCHERES, FACES, LOGETTE, ym, az } from './decor/mesures.js';
import { DESCENDRE } from './src/ext.mjs';

export default function ({ C, X, P, ok, text, flat, digits, list, flags }) {
  const A = Object.fromEntries(C.puzzles.map((z) => [z.id, z.answer])); const accuse = Object.fromEntries(C.accusation.questions.map((q) => [q.id, q.answer]));
  const c = (id) => P[id].content; const table = (id, i = 0) => { const t = c(id).rows ? c(id) : c(id).sections ? c(id).sections.filter((s) => s.table)[i].table : c(id).table || c(id).check; return t.rows.map((r) => r.map(flat)); };
  const row = (id, re, i = 0) => table(id, i).find((r) => r.some((x) => re.test(x))) || []; const champ = (id, name) => flat((c(id).fields.find((f) => flat(f[0]).startsWith(name)) || [])[1]);
  const num = (s) => parseFloat(flat(s).replace(/[^\d,]/g, '').replace(',', '.')); const near = (a, b, e = 0.001) => Math.abs(a - b) < e;
  const hours = (s) => [...flat(s).matchAll(/(\d{1,2}) h ?(\d{2})?/g)].map((m) => +m[1] * 60 + +(m[2] || 0)); const hour = (s) => hours(s)[0]; const four = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}${String(t % 60).padStart(2, '0')}`;
  const objet = (id) => list('objects3d').find((o) => o.id === id); const ecrits = (id) => objet(id).props.ecrits.map((d) => [].concat(d.text || []).join(' ')).join(' | '); const same = (a, b) => [...a].sort().join() === [...b].sort().join();

  // ---------- La porte ----------
  const porte = table('A05').map(([h, qui, sens]) => ({ t: hour(h), qui, n: (/^ENTR/.test(sens) ? 1 : -1) * +digits(sens) })); const entre = (de, a) => porte.filter((q) => q.t > de && q.t <= a);
  const VIDE = hour('21 h 02'), RETOUR = porte.find((q) => /en courant/.test(q.qui)).t; const solde = (l) => l.reduce((s, q) => s + q.n, 0);
  ok(porte.every((q, i) => !i || q.t > porte[i - 1].t) && solde(porte.filter((q) => q.t <= VIDE)) === 0, 'A05 : à 21 h 02, la Vis est vide');
  const milieu = entre(VIDE, RETOUR - 1); ok(milieu.filter((q) => q.n > 0).length === 1 && milieu.filter((q) => q.n < 0).length === 2 && A.compte === 'ailleurs', 'Énigme « compte » : une entrée, deux sorties');
  ok(four(RETOUR) === '2146' && solde(porte) === 13 - 13 + 1 - 2 + 1 + 1 + 1 - 1 + 2, 'A05 : Aliette Sauvan entre à 21 h 46');

  // ---------- La tour ----------
  const [m84, m14] = [table('A07'), table('A11')]; const vu = (re) => num(m84.find((r) => re.test(r[0]))[1]), paye = (re) => num(m14.find((r) => re.test(r[1]))[2]);
  const marches = [paye(/marches/), vu(/Marches/)], fentes = [paye(/archières/), vu(/Archères/)];
  ok(`${marches[0] - marches[1]}${fentes[0] - fentes[1]}` === A.acte2, `Énigme « acte2 » : ${marches[0]} − ${marches[1]}, ${fentes[0]} − ${fentes[1]}`);
  ok(VOLEE.a.n === marches[1] && VOLEE.b.n === marches[0] - marches[1] && ARCHERES.length === fentes[0] && ARCHERES.filter((q) => q.v === 'a').length === fentes[1], 'Maquette : 72 et 84 marches, 24 archères, dont 12 sur le grand escalier');
  ok(near(HAUT, vu(/Hauteur/)) && near(HM * 100, vu(/Une marche/)) && near(ym('b', VOLEE.b.n), HAUT) && /tourne trois fois/.test(text('A07')) && VOLEE.a.n / PAR_TOUR === 3, 'Maquette : 13,68 m, trois tours, et les deux escaliers arrivent au même étage');
  ok(Math.abs(az(0) - 90) < 1 && az(VOLEE.a.n) === 90 && az(VOLEE.b.n) === 270, 'Maquette : le grand escalier arrive au sud, l’autre au nord');
  ok(LOGETTE.a === 12 && near(ym('a', 12), LOGETTE.y) && near(ym('b', LOGETTE.b), LOGETTE.y) && /douzième marche/.test(text('B01')), 'Maquette : la petite pièce est à la douzième marche');
  for (const f of Object.values(FACES)) { const l = ARCHERES.filter((q) => q.face === f); ok(l.length === 6 && l.every((q, i) => !i || q.v !== l[i - 1].v), `Maquette, face ${f} : six archères, une sur deux`); }
  const no = ARCHERES.filter((q) => q.face === 'no'); const lues = table('B04').map((r) => r.map(flat)); ok(lues.length === 6 && no.every((q, i) => (/grand/.test(lues[i][1]) ? 'a' : 'b') === q.v && (/illisible/.test(lues[i][2]) || +lues[i][2] === q.k)), 'B04 : la face nord-ouest de la maquette');
  ok(no[3].v === 'b' && String(no[3].k) === A.photo && no[1].k + PAR_TOUR === no[3].k && /quatrième/.test(c('B06').plates[1].alt) && /marche 57/i.test(JSON.stringify(c('B02'))), `Énigme « photo » : marche ${no[3].k}`);
  ok(/six marches/.test(X.scenes[0].hot.find((q) => q.id === 'lanterne5').text) && ARCHERES.filter((q) => q.v === 'a').every((q, i, l) => !i || q.k - l.filter((z) => z.k < q.k).at(-1)?.k === 6 || q.k === 3), 'Une archère toutes les six marches');

  // ---------- La bougie ----------
  const neuve = num(row('A09', /Bougie neuve/)[1]), reste = num(row('A09', /Ce qu’il en reste/)[1]), vitesse = num(row('A09', /Vitesse/)[1]); const MORT = hour('21 h 00') + ((neuve - reste) / vitesse) * 60;
  ok(four(MORT) === A.bougie && accuse.quand === `t${A.bougie}`, `Énigme « bougie » : ${four(MORT)}`); ok(MORT > RETOUR + 3 && hours(champ('A02', 'Heure du décès')).every((t, i) => (i ? MORT < t : MORT > t)), 'La mort : après l’arrivée d’Aliette Sauvan, et dans l’intervalle du légiste');
  ok(/Cent trois millimètres/.test(JSON.stringify(objet('lanterne').marks)) && /dix-sept/.test(JSON.stringify(objet('lanterne').marks)) && neuve - reste === 17, 'Lanterne en 3D : 103 millimètres');

  // ---------- Les lames ----------
  const VRAIE = 352; const lames = table('A13'); ok(lames.filter((r) => /Correspond/.test(r[3])).length === 1 && /Miséricorde/.test(lames.find((r) => /Correspond/.test(r[3]))[0]) && A.lame === 'vraie' && /352 grammes/.test(text('A14')), 'Énigme « lame » : une seule lame correspond');
  const poids = table('B03').map((r) => [+r[0], num(r[1])]); const legere = poids.filter(([, g]) => g < 400); ok(poids.length === 12 && legere.length === 1 && legere[0][1] === VRAIE && `${legere[0][0]}${legere[0][1]}` === A.acte3, `Énigme « acte3 » : piton ${legere[0]}, ${legere[0][1]} g`);
  ok(/C\. Lagarde/.test(champ('C03', 'Piton 7')) && four(hour(champ('C03', 'Piton 7'))) === '1805' && /Quatre cent dix grammes/i.test(text('C07')) && /352 grammes/.test(text('C02')), 'La dague du piton 7 : prise par Côme Lagarde à 18 h 05');
  ok(/\b7\b/.test(ecrits('dague')) && /T L/.test(ecrits('dague')) && /B\. C\. 13/.test(ecrits('copie')) && /T\. L\./.test(ecrits('panneau')) && /T L/.test(text('C09')), 'Preuves en 3D : numéro 7, T L, treizième copie'); ok(/156 marches/.test(ecrits('rouleau')) && /24 archières/.test(ecrits('rouleau')), 'Rouleau en 3D : les comptes de 1384');

  // ---------- Le Chevalier ----------
  const chev = table('B09').map((r) => [hour(r[0]), r[1]]); const plumet = (t) => { const l = chev.filter(([h, s]) => h <= t && /plumet arrive à [\d,]+/.test(s)).at(-1); return parseFloat(l[1].match(/à ([\d,]+) m/)[1].replace(',', '.')); };
  const PETIT = plumet(hour('21 h 55')), GRAND = plumet(hour('21 h 10')); ok(near(GRAND - PETIT, 0.16) && near(plumet(hour('22 h 14')), GRAND), 'B09 : seize centimètres de moins, puis plus rien');
  const dit = (re, de, a) => chev.some(([h, s]) => h >= de && h <= a && re.test(s)); const S40 = hour('21 h 40'), S12 = hour('22 h 12'); const vus = [['genou', dit(/genou en terre/, S40, S12)], ['oiseau', dit(/chouette/, S40, S12)], ['poing', dit(/poing gauche levé/, S40, S12)], ['taille', PETIT < GRAND]].filter(([, v]) => v).map(([k]) => k);
  ok(same(vus, A.chevaliers.split(',')), `Énigme « chevaliers » : ${vus.join(', ')}`);
  const tailles = table('C08').map((r) => ({ id: C.suspects.find((s) => s.name === r[0]).id, m: num(r[1]), p: num(r[2]) })); const T = Object.fromEntries(tailles.map((q) => [q.id, q])); const [bas, haut] = [1.66, 1.74]; ok(/de 1,66 m à 1,74 m/.test(text('C08')) && /du 37 au 39/.test(text('C08')), 'C08 : les mesures de l’armure');
  const vont = tailles.filter((q) => q.m >= bas && q.m <= haut && q.p >= 37 && q.p <= 39).map((q) => q.id); ok(same(vont, ['sidonie', 'edwige']) && /hennin/.test(row('C12', /Edwige/)[2]) && A.armure === 'sidonie' && C.accomplice === 'sidonie' && accuse.complice === 'sidonie', `Énigme « armure » : ${vont.join(', ')}, dont une à table`);
  ok(near(T.tristan.m - T.sidonie.m, GRAND - PETIT) && T.come.p === 43 && T.sidonie.p === 38 && /Pointure 43/.test(text('C01')), 'Tailles : l’écart des plumets est celui de Tristan Morvan et de Sidonie Maury ; les pas sont en 43 et en 38');
  ok(C.suspects.find((s) => s.name.startsWith('T') && s.name.includes(' M')).id === A.gambison && C.suspects.find((s) => s.id === 'tristan').age === 38 && /T\. M\., 38 ans, gambison/.test(text('B10')) && hour(row('B10', /T\. M\./)[0]) === hour('21 h 50'), 'Énigme « gambison » : T. M., 38 ans');

  // ---------- Les lumières ----------
  const eff = table('C06'); const auto = hour(eff.find((r) => /automatique activé/.test(r[0]))[1]), main = hour(eff.find((r) => /automatique arrêté/.test(r[0]))[1]); const seuls = eff.filter((r) => hour(r[1]) > auto && hour(r[1]) < main);
  ok(A.regie === 'voix' && four(auto) === '2136' && four(main) === '2206' && seuls.length >= 4 && seuls.every((r) => !/une main/.test(r[2]) && num(r[3]) === 0), 'Énigme « regie » : pendant trente minutes, aucun effet n’est lancé à la main'); ok(hour(eff.find((r) => /toit/.test(r[2]))[1]) === MORT && /toit/.test(text('B11')), 'Le mot « toit » tombe à 21 h 51');
  const pas = table('C13').map((r) => num(r[1])); ok(pas.reduce((s, x) => s + x, 0) === 12 && /Douze minutes/.test(text('C13')) && 12 < main - auto, 'C13 : douze minutes par le second escalier');

  // ---------- L'argent ----------
  const cpt = table('C04').map((r) => ({ op: r[2], d: r[3] ? num(r[3]) : 0, c: r[4] ? num(r[4]) : 0, s: num(r[5]) })); ok(cpt.every((q, i) => !i || near(q.s, cpt[i - 1].s - q.d + q.c)), 'C04 : le solde tombe juste, ligne après ligne');
  const K = cpt.map((q, i) => [q, i]).filter(([q]) => /K\. Conseil/.test(q.op)); ok(String(K.reduce((s, [q]) => s + q.c, 0)) === A.avances, `Énigme « avances » : ${A.avances} €`);
  const B = list('banks')[0]; ok(cpt.every((q, i) => (/K\. Conseil|Décors et Matières|Grillages/.test(q.op)) === (i in B.bad)), 'Relevé en main : les cinq lignes du vol');

  // ---------- Écoutes, carnet, trajets ----------
  const cle = (id) => { const t = list('taps').find((q) => q.id === id); return flat(c(t.piece).lines[t.key].t); }; ok(/goutte à goutte/.test(cle('ecoute1')) && /J’ai vu un heaume/.test(cle('ecoute2')) && /trois cent cinquante-deux/i.test(cle('ecoute3')), 'Écoutes : les trois phrases qui comptent');
  const carnet = list('cipher')[0]; ok(carnet.pages.every((p) => { const cl = DESCENDRE(p.cipher); return DESCENDRE(cl) === p.cipher.replace(/…/g, '').trim() && DESCENDRE(DESCENDRE(p.plain)).startsWith(cl); }) && objet('rouleau').marks.some((m) => m.sets.includes(carnet.key)) && /A devient Z/.test(ecrits('rouleau')), 'Carnet : chaque page se relit avec la règle écrite au dos du rouleau');
  ok(X.walk[0].travel.gardes.chartrier === 3 && X.walk[0].travel.salle.cave === 2 && X.walk[0].travel.gardes.secours === 3 && /3 min \(72 marches\)/.test(JSON.stringify(c('A04'))), 'Trajets : ceux du plan remis aux invités');
  const w = X.walk[0].travel; const par = (l) => l.slice(1).reduce((s, x, i) => s + w[l[i]][x], 0); ok(par(['regie', 'cave', 'double', 'chartrier']) === 6 && par(['chartrier', 'cave', 'regie']) === 6, 'Reconstitution : six minutes pour monter, six pour redescendre');
  const ancienne = ['tristan', 'amaury', 'edwige', 'barnabe', 'brune']; ok(ancienne.every((id) => table('C12').some((r) => C.suspects.find((s) => s.id === id).name === r[0])) && same(C.solution.eliminations.map((e) => e.suspect), [...ancienne, 'sidonie']), 'C12 : cinq suspects ailleurs à 21 h 51');
  ok(accuse.qui === 'come' && accuse.ou === 'second' && C.culprit === 'come' && flags.has('labo_gelatine'), 'Accusation : Côme Lagarde, par le second escalier');
}

// Contrôles propres à « Un quart de tour » : chaque réponse est recalculée depuis le texte des pièces, et les faits
// (heures, hauteurs, numéros de plaques, notes, argent, trajets, compte des jours) sont comparés d'une pièce à l'autre.
// Appelé par 3d/src/build/validate.mjs, après les contrôles communs à tous les épisodes.
import fs from 'node:fs';
import path from 'node:path';
import { OUT3 } from '../../src/build/lib3d.mjs';
import { NIVEAUX, PLAQUES, AXE, BORDS, GRUE } from './decor/alcyon.js';

export default function ({ C, X, P, ok, text, flat, min, digits, list, trip, ep, flags }) {
  const A = Object.fromEntries(C.puzzles.map((z) => [z.id, z.answer]));
  const c = (id) => P[id].content; const table = (id, i = 0) => { const t = c(id).rows ? c(id) : c(id).table || c(id).sections.filter((s) => s.table)[i].table; return t.rows.map((r) => r.map(flat)); };
  const ecrit = (id, re) => (list('objects3d').find((o) => o.id === id).props.ecrits || []).some((d) => re.test([].concat(d.text || d.lines || '').join(' ')));
  const row = (id, re, i = 0) => table(id, i).find((r) => r.some((x) => re.test(x))) || []; const field = (id, name) => flat((c(id).fields.find((f) => f[0].startsWith(name)) || [])[1]);
  const num = (s) => parseFloat(flat(s).replace(/[^\d,]/g, '').replace(',', '.')); const near = (a, b, e = 0.001) => Math.abs(a - b) < e;
  const hours = (s) => [...flat(s).matchAll(/(\d{1,2})(?::| h ?)(\d{2})/gi)].map((m) => +m[1] * 60 + +m[2]); const hour = (s) => hours(s)[0];
  const secs = (s) => { const [h, m, x] = flat(s).split(':').map((v) => parseFloat(v.replace(',', '.'))); return h * 3600 + m * 60 + (x || 0); };
  const four = (t) => `${String(Math.floor(t / 60) % 24).padStart(2, '0')}${String(t % 60).padStart(2, '0')}`; const who = (name) => (C.suspects.find((s) => flat(name).startsWith(s.name)) || {}).id;
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']; const day = (d, m, y) => Date.UTC(y, m - 1, d) / 864e5; const dayOf = (s) => { const m = flat(s).match(/(\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})/); return day(+m[1], MOIS.indexOf(m[2]) + 1, +m[3]); };

  // ---------- L'heure de la chute : une machine et un gâteau ----------
  const chocs = table('A09').map((r) => secs(r[0])); const plus = /il faut ajouter une heure/.test(text('A11')) ? 60 : 0; const FALL = Math.floor(chocs[0] / 60) + plus;
  const four0 = hour(text('A08').match(/À (\d+ h \d+), je le mets au four/)[0]), cuit = +text('A08').match(/(\d+) minutes/)[1];
  ok(plus === 60 && FALL === four0 + cuit && four(FALL) === A.acte2, `Énigme « acte2 » : capteur ${four(FALL)}, gâteau ${four(four0 + cuit)}`);
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer.includes(A.acte2), 'Accusation « quand »');
  // La hauteur : une seconde et demie, onze mètres, de la coursive au pont inférieur.
  const alt = Object.fromEntries([...text('A01').matchAll(/(pont inférieur|coursive|pont principal), (\d+) m\b/g)].map((m) => [m[1], +m[2]])); const temps = table('A09', 1).map((r) => [num(r[0]), num(r[1])]); const duree = +(chocs[1] - chocs[0]).toFixed(1);
  ok(temps.find(([, s]) => s === duree)[0] === +A.hauteur && alt.coursive - alt['pont inférieur'] === +A.hauteur, `Énigme « hauteur » : ${duree} s, ${alt.coursive - alt['pont inférieur']} m`);
  ok(temps.find(([m]) => m === alt['pont principal'] - alt['pont inférieur'])[1] === 2 && temps.every(([m, s]) => near(Math.sqrt((2 * m) / 9.81), s, 0.06)), 'Chute : la table du capteur est juste, et dix-neuf mètres demandent deux secondes');
  ok(chocs[2] - chocs[1] > 0 && chocs[2] - chocs[1] < 1, 'Troisième choc : la plaque rebondit juste après');
  ok(alt['pont inférieur'] === NIVEAUX.inferieur && alt.coursive === NIVEAUX.coursive && alt['pont principal'] === NIVEAUX.pont && NIVEAUX.passerelle === 38 && NIVEAUX.grue === 52, 'Maquette : les mêmes hauteurs que le rapport du gendarme');
  ok(/trente-huit mètres/.test(flat(C.places.find((p) => p.id === 'passerelle').desc)) && /Cinquante-deux mètres/.test(flat(C.places.find((p) => p.id === 'grue').desc)) && /52 m/.test(text('B12')), 'Lieux : passerelle et grue à la bonne hauteur');
  { // D'où peut-on tomber sur le pont inférieur, et d'où voit-on la plaque ?
    const sol = +A.sol; ok(BORDS.lisse > BORDS.inferieur && BORDS.coursive[0] < BORDS.inferieur && BORDS.coursive[1] < BORDS.coursive[0], 'Maquette : de la lisse jaune, on tombe dans l’eau ; de la coursive, sur le pont inférieur');
    const t = (GRUE[1] - NIVEAUX.pont) / (GRUE[1] - NIVEAUX.coursive); const z = GRUE[2] + t * ((BORDS.coursive[0] + BORDS.coursive[1]) / 2 - GRUE[2]); ok(z > BORDS.lisse && GRUE[1] === NIVEAUX.grue && /^Oui/.test(row('C08', /^La grue/)[1]) && /^Non/.test(row('C08', /^Les cabines/)[1]), `Maquette : la plaque ${sol} se voit de la grue, et pas des cabines`); }
  { // Rien ne donne ces réponses avant leur verrou.
    const spot = (o, act, re, at = '') => (typeof o === 'string' ? (re.test(flat(o)) ? [at] : []) : !o || typeof o !== 'object' || (!Array.isArray(o) && ((o.act || 0) > act || ((o.when || {}).act || 0) > act)) ? [] : Object.entries(o).flatMap(([k, v]) => (['answer', 'mustContain'].includes(k) ? [] : spot(v, act, re, `${at}.${k}`))));
    const bag = (act) => ({ actes: C.acts.slice(0, act), interrogatoires: C.interrogations, suspects: C.suspects.map((s) => [s.bio, s.motive, s.alibi]), victime: C.victim, lieux: C.places, pieces: C.pieces.map((p) => ({ act: p.act, title: p.title, content: p.content })), enigmes: C.puzzles.filter((z) => !z.gate).map((z) => ({ act: z.act, prompt: z.prompt, hints: z.hints, reward: z.reward, choices: z.choices })), ...Object.fromEntries(['roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'search', 'phone', 'taps', 'objects3d', 'news', 'confront', 'ar', 'plan3d', 'chief', 'dna', 'frise', 'walk', 'reco', 'cipher', 'second', 'banks', 'crack', 'chrono', 'memory'].map((k) => [k, X[k]])) });
    const early = (act, re, what, sauf = /$^/) => { const l = spot(bag(act), act, re).filter((x) => !sauf.test(x)); ok(!l.length, `${what} : écrit trop tôt (${l.slice(0, 4).join(' ; ')})`); };
    early(1, /22 h 47|22:47|\b2247\b/, 'Heure de la chute'); early(2, /\b151\b/, 'Numéro du dessous', /^\.scenes\.1\./); early(2, /(dix-huit|\b18) minutes/i, 'Minutes de trop'); early(2, /cinquante-six|\b56 jours/i, 'Vrai compte');
    early(2, /pour ne pas voir le vide|posée? les yeux fermés/i, 'Pourquoi éteindre');
    // La carte, les rôles et les contacts du premier acte sont publics, textes des actes suivants compris.
    const pub = flat(JSON.stringify([X.map, X.roles, X.voices, X.memory, X.chrono, list('contacts').filter((k) => (k.act || 1) === 1)])); ok(!/22 h 47|\b151\b|(dix-huit|\b18) minutes|cinquante-six|quart de tour de travers/.test(pub), 'Données publiques : aucune réponse');
  }

  // ---------- Les notes et les plaques ----------
  const notes = Object.fromEntries([...text('A13').matchAll(/La plaque (\d+) fait (do|mi|sol)/g)].map((m) => [m[2], +m[1]])); const dit = table('A06').map((r) => [who(r[0]), r[2]]);
  ok(String(notes.sol) === A.sol && notes.do < notes.mi && notes.mi < notes.sol && dit.filter(([, s]) => /^« Deux/.test(s)).map(([w]) => w).join() === 'hermance,oumou' && /Les trois/.test(dit.find(([w]) => w === C.culprit)[1]) && /manqué le sol/.test(dit.find(([w]) => w === 'dagny')[1]), 'Énigme « sol » : trois plaques, une note qui manque, un seul menteur');
  const hz = Object.fromEntries(table('B03').map((r) => [+r[0], [num(r[2]), num(r[3])]])); ok(Object.keys(hz).join() === Object.values(notes).join() && hz[13][0] === hz[13][1] && hz[15][0] === hz[15][1] && hz[17][0] === 392 && hz[17][1] === 370, 'Notes mesurées : seule la 17 est fausse');
  const juste = { do: 261.63, mi: 329.63, sol: 392 }; ok(table('B03').every((r) => near(juste[r[1]], num(r[2]), 1)) && near(369.99, hz[17][1], 1) && /fa dièse/.test(text('B03')), 'Notes : les fréquences sont celles du piano');
  const reg = table('B04').map((r) => [...digits(r[0].replace(/ à /, '-')).matchAll(/./g)] && r[0].match(/(\d+) à (\d+)/).slice(1).map(Number).concat(r[1])); const range = (n) => (reg.find(([a, b]) => n >= a && n <= b) || [])[2];
  ok(range(notes.sol) === 'Coursive nord' && range(+A.acte3) === 'Plancher de l’atelier de bord' && reg.at(-1)[1] === 160 && /Cent soixante plaques/.test(text('B04')) && /144 plaques/.test(text('A04')) && /trente-six par côté/.test(text('A04')) && PLAQUES === 36, `Énigme « acte3 » : la plaque ${A.acte3} vient de l’atelier`);
  const vus = list('scenes').find((s) => s.id === 'dessous').props.numeros; const k = vus.indexOf(A.acte3); ok(vus[k - 1] === '16' && vus[k + 1] === '18' && !vus.includes('17') && vus.every((n, i) => n === A.acte3 || +n === +vus[0] + i), 'Sous la coursive : 16, puis le numéro de trop, puis 18');
  const trou = list('scenes').find((s) => s.id === 'atelier').props.numeros.map(Number); ok(!trou.includes(+A.acte3) && trou.includes(+A.acte3 - 1) && trou.includes(+A.acte3 + 1) && trou.every((n) => range(n) === range(+A.acte3)), 'Atelier : il manque la bonne plaque au plancher');
  ok(AXE(1) > AXE(36) && near(AXE(1) - AXE(2), 1) && near(AXE(notes.sol), 1.5), 'Maquette : trente-six plaques d’un mètre, la 17 au milieu'); ok(/\b17\b/.test(text('B08')) && ecrit('plaque17', /^17$/), 'La plaque remontée du fond porte le numéro 17');
  { // Ce qui trahit la fausse plaque
    const l = []; if (hz[17][0] !== hz[17][1]) l.push('note'); if (/Pas de rouille/.test(row('B04', /145 à 160/)[2]) && /Rouille/.test(row('B04', /1 à 36/)[2])) l.push('rouille'); if (/au-dessus des plaques 16, 17 et 18/.test(text('A06')) && /une goutte de peinture verte, de la veille/.test(text('B08'))) l.push('goutte');
    const boite = c('B05').check.rows.map((r) => num(r[1])); if (boite[0] - boite[1] === 4 && /quatre attaches/.test(text('B04')) && /Aucune/.test(text('B08'))) l.push('attaches'); ok(l.sort().join() === A.fausse, `Énigme « fausse » : ${l.join()}`);
    ok(near(c('B05').lines.reduce((s, x) => s + num(x[1]), 0), num(c('B05').total)), 'B05 : total de la livraison'); }
  ok(/marques profondes et anciennes/.test(text('B08')) && /Celles-là sont toutes fraîches/.test(text('B08')) && /Tournée d’un quart de tour, elle entre quand même/.test(text('B04')) && A.quart === 'quart' && C.accusation.questions.find((q) => q.id === 'comment').answer === 'quart', 'Énigme « quart »');

  // ---------- La ronde ----------
  const ronde = table('A05'); const borne = (s) => +s.match(/borne (\d)/)[1]; const avant = ronde.map((r) => borne(r[1])), jeudi = ronde.map((r) => borne(r[2])), passe = ronde.map((r) => hour(r[2])); const LAST = passe.at(-1);
  ok(avant.join('') === '1234' && jeudi.join('') === '1432' && passe.every((t, i) => !i || t > passe[i - 1]) && A.ronde === 'deux', `Énigme « ronde » : ${avant.join('-')} puis ${jeudi.join('-')}`);
  const cadence = ronde.map((r) => hour(r[1])); ok(cadence[1] - cadence[0] >= 1.8 * (cadence[2] - cadence[1]) && /le double/.test(text('A05')) && passe[1] - passe[0] < cadence[1] - cadence[0], 'Ronde : le côté nord demande deux fois plus de temps, et le badge de jeudi ne le fait pas');
  const coin = Object.fromEntries(c('A04').table.rows.map((r) => [+digits(r[0]), flat(r[1])])); ok(/nord-ouest.*escalier A/.test(coin[1]) && /nord-est/.test(coin[2]) && /sud-est.*escalier B/.test(coin[3]) && /sud-ouest/.test(coin[4]), 'Bornes : une à chaque coin');
  ok(LAST - FALL === +A.service && /finit à la dernière/.test(row('C06', /en service|dernière/)[1] + row('C06', /finit/)[1]) && /18 minutes|Dix-huit minutes/.test(C.puzzles.find((z) => z.id === 'service').reward), `Énigme « service » : ${LAST - FALL} minutes`);
  ok(hour(c('A03').ref) === 23 * 60 + 31 && hour(table('A11').find((r) => /quelque chose de jaune/.test(r[1]))[0]) === hour(c('A03').ref), 'La Sterne : la même heure à la radio et dans le cahier');

  // ---------- Le noir ----------
  const noir = table('B09').filter((r) => /Circuit 4/.test(r[1])).map((r) => [secs(r[0]) / 60, /coupé/.test(r[1]), r[2]]); const [off1, on1, off2, on2] = noir.map((x) => x[0]);
  ok(noir.length === 4 && noir.every((x) => x[2] === 'à la main') && noir.map((x) => +x[1]).join('') === '1010' && Math.round(on1 - off1) === 17 && Math.round(on2 - off2) === 10, 'Coursive : deux coupures, à la main, dix-sept et dix minutes');
  const soin = hours(field('B10', 'Tous les soirs') + ' ' + field('B10', 'Jeudi 8') + ' 21 h 50'); ok(off1 > 21 * 60 + 50 && on1 < 22 * 60 + 10 && soin.includes(22 * 60 + 10), 'Premier noir : pendant que le rondier est à l’infirmerie'); ok(off2 > FALL && hour(c('B06').plates[0].caption) > off2 && hour(c('B06').plates[0].caption) < on2 && on2 < LAST, 'Second noir : la photo de la grive tombe dedans');
  ok(/dix heures moins dix/.test(text('A03')) && /onze heures moins dix/.test(text('A03')) && near(off1, 21 * 60 + 50, 5) && near(off2, 22 * 60 + 50, 5), 'La Sterne a vu les deux'); ok(A.noir === 'vide' && /Allumée, personne n’aurait rien remarqué/.test(text('C08')) && /une seule rayure, sans interruption/.test(text('C02')) && /C’est le vide, patron/.test(text('B14')), 'Énigme « noir »');
  ok(/2,40 m/.test(text('C08')) && /six mètres/.test(text('C10')), 'La perche : 2,40 m, et six mètres de la porte à la lisse');

  // ---------- Les alibis, à 22 h 52 min 40 s ----------
  const go = (() => { const E = C.travel.map((t) => [t.from, t.to, t.min]); const all = [...new Set(E.flatMap(([a, b]) => [a, b]))]; const d = Object.fromEntries(all.map((a) => [a, Object.fromEntries(all.map((b) => [b, a === b ? 0 : 99]))])); for (const [a, b, m] of E) d[a][b] = d[b][a] = m; for (const q of all) for (const i of all) for (const j of all) d[i][j] = Math.min(d[i][j], d[i][q] + d[q][j]); return (a, b) => d[a][b]; })();
  { const r = table('B13'); const out = r.find((x) => /HAUGEN entre/.test(x[1])); ok(hour(r[0][0]) < off2 && hour(r.at(-1)[0]) > off2 && /ne quitte pas l’image/.test(text('B13')) && hour(out[0]) <= off2 && off2 < hour(out[1]), 'Hermance Ryckewaert et Dagny Haugen : à l’image'); ok(hour(r.find((x) => /fauteuil de la radio est vide/.test(x[1]))[0]) < FALL && r.some((x) => hour(x[0]) === FALL && /regarde le plancher/.test(x[1])), 'La réunion : le fauteuil vide, et un silence à la minute de la chute'); }
  { const r = table('B11'); ok(hour(r[0][0].replace(/ min.*/, '')) < off2 && hour(r.at(-1)[0].replace(/ min.*/, '')) > off2 && /aucune coupure/.test(text('B11')) && /O\. CISSÉ/.test(r[0][1]) && /K\. A\./.test(r[0][1]), 'Oumou Cissé et Katell Abalain : à l’infirmerie'); }
  { const v = (re) => flat(c('B12').lines.find((l) => re.test(l[0]))[1]); const [up, down] = [hour(v(/occupé/)), hour(v(/libre/))]; ok(up < off1 && down > on2 && v(/Interruptions/) === '0' && num(flat(c('B12').pay[1])) > 45 && /45 NŒUDS/.test(text('B12')), 'Mirko Lazarevic : dans la grue');
    const nord = table('C10').map((r) => [hour(r[0]), hour(r[1])]); ok(nord[0][0] + go('pont', 'grue') === up && down + go('grue', 'pont') === nord[2][0] && nord[1][0] === FALL + 25 && nord[1][0] > on2 + go('atelier', 'pont') && nord.every(([a, b], i) => b > a && (!i || a > nord[i - 1][1])), 'Porte nord : le grutier monte, le casque sort, le grutier redescend'); }
  { const b3 = passe[2]; ok(jeudi[2] === 3 && b3 - off2 < 1 && go('atelier', 'borne3') === 5 && /cinq minutes, en courant/.test(text('C12')), 'Célian Ferracci : à cinq minutes de l’atelier'); }
  ok(table('C12').length === 7 && table('C12').filter((r) => /^Rien/.test(r[2])).length === 1 && who(table('C12').find((r) => /^Rien/.test(r[2]))[0]) === C.culprit && table('C11').length === 7 && table('C11').filter((r) => r[2] === 'Personne').map((r) => who(r[0])).join() === C.culprit, 'Une seule personne sans alibi, et seule devant le compteur');
  ok(off2 + go('atelier', 'coursive') + go('coursive', 'atelier') < on2 && go('atelier', 'pont') + on2 < 23 * 60 + 12 && 23 * 60 + 12 + go('pont', 'refectoire') <= 23 * 60 + 17, 'Blaise Deswarte : il a le temps de tout faire');

  // ---------- Le compte des jours ----------
  const REC = dayOf('8 décembre 2033'), OCT = dayOf(field('C03', 'Date')), OLD = dayOf(c('C13').ref); ok(REC - OLD === 1999 && REC + 1 - OLD === 2000 && /1999/.test(flat(c('A07').plates[0].alt)) && /1 999 à 2 000/.test(text('A10')), `Compteur : ${REC - OLD} jours le 8 décembre`);
  ok(REC - OCT === +text('C09').match(/8 déc\. : (\d+)/)[1] && String(REC + 1 - OCT) === A.compteur && /14 oct\. : 0/.test(text('C09')), `Énigme « compteur » : ${REC + 1 - OCT}`);
  const fin = dayOf(text('C07').match(/31 mars 2034/)[0]); ok(fin - (REC + 1) === 112 && C.solution.epilogue.some((e) => /Le compteur disait 112/.test(flat(e))) && C.meta.truthCode.endsWith('0112'), `Épilogue : le compteur s’arrête à ${fin - (REC + 1)}`);
  ok(dayOf(c('B01').lines.map((l) => flat(l.t)).join(' ').match(/30 novembre/)[0] + ' 2033') === dayOf(c('C07').date) && REC - dayOf(c('C07').date) === 8 && /depuis huit jours/.test(flat(C.solution.summary)), 'Fermeture : signée huit jours avant'); ok(near((REC + 1 - OCT) / 7, 8, 0.5) && /huit semaines environ/.test(text('B02')), 'Le genou : huit semaines');
  { const [d, m, y] = field('A02', 'Nom et prénom').match(/(\d\d)\/(\d\d)\/(\d{4})/).slice(1).map(Number); const age = 2033 - y - (m > 12 || (m === 12 && d > 8) ? 1 : 0); ok(age === C.victim.age && age === 63 && C.victim.born === `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`, `Âge de la victime : ${age}`); }
  { const [a, b] = hours(field('A02', 'Heure du décès')); ok(a < FALL && FALL < b, 'Heure du décès : la fourchette contient la chute'); }

  // ---------- L'argent ----------
  const bank = table('C04'); const bad = bank.map((r, i) => [i, r]).filter(([, r]) => /genou|Orthopédie|Kinésithérapie|KERMAREC/i.test(r[1])).map(([i]) => String(i)); ok(bad.join() === Object.keys(X.banks[0].bad).join() && bad.length === 6, `Relevé : lignes à cocher ${bad.join()}`);
  const solde = bank.reduce((s, r) => s - (r[2] ? num(r[2]) : 0) + (r[3] ? num(r[3]) : 0), num(c('C04').account.split('ancien solde')[1])); ok(near(solde, num(c('C04').footer.split('€')[0].split(':')[1]), 0.005), `Relevé : nouveau solde ${solde.toFixed(2)}`);
  ok(bank.every((r, i) => !i || r[0].split('/').reverse().join('') >= bank[i - 1][0].split('/').reverse().join('')) && bank[2][0] === '17/10' && /trois jours après/.test(X.banks[0].bad[2]) && /refusé/.test(bank[13][1]) && bank[13][0] === '07/12', 'Relevé : dates dans l’ordre, et un virement refusé la veille');

  // ---------- Trajets, frise, reconstitutions : une seule table ----------
  for (const [nom, F] of [['Marche', X.walk[0]], ['Reconstitution', X.reco[0]], ['Frise', X.frise]]) for (const a of F.places) for (const b of F.places) ok(trip(F.travel)(a.id, b.id) === go(a.id, b.id), `${nom} : trajet ${a.id} – ${b.id}`);
  { const lieu = { hermance: 'cabines', blaise: 'cabines', oumou: 'infirmerie', mirko: 'cabines', dagny: 'refectoire', katell: 'passerelle', celian: 'cabines' }; const ou = [[/Couchée|Dans mon lit|Dans ma cabine|la douche/, 'cabines'], [/À l’infirmerie/, 'infirmerie'], [/À la cuisine/, 'refectoire'], [/À la radio/, 'passerelle']];
    for (const r of table('A06')) { const w = who(r[0]); ok(ou.find(([re]) => re.test(r[1]))[1] === lieu[w] && X.frise.slots.every((s) => { const d = X.frise.cells[w][s].claim; return !d || (d.place === lieu[w] && d.src === 'A06'); }), `Frise : déclaration de ${w} conforme à A06`); }
    ok(X.frise.slots.every((s) => { const x = X.frise.cells.dagny[s]; return !x.claim || x.claim.place === x.truth; }) && X.frise.slots.every((s) => { const x = X.frise.cells.oumou[s]; return !x.claim || x.claim.place === x.truth; }), 'Frise : Dagny Haugen ne ment jamais, Oumou Cissé ne ment pas sur le lieu'); }
  ok(X.frise.slots.includes('22:47') && X.reco[0].slots.includes('22:47') && min('22:47') === FALL, 'Frise et reconstitution : la minute de la chute');

  // ---------- Écoutes, rôles, aveux, carnet, objets ----------
  for (const [id, re] of [['ecoute1', /trois quarts/], ['ecoute2', /signé la fermeture le 30 novembre/], ['ecoute3', /Il suffit d’éteindre/]]) { const t = X.taps.find((x) => x.id === id); ok(re.test(flat(P[t.piece].content.lines[t.key].t)), `Écoute ${id} : la phrase clé est la bonne`); }
  for (const [id, re] of [['terrain', /les yeux bandés/], ['scientifique', /quatrième bruit/], ['interrogatoire', /il touche sa casquette/], ['archives', /son épaule est toute blanche/]]) ok(re.test(flat(X.roles.list.find((r) => r.id === id).secret)) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('blaise_aveu')); ok(conf && conf.requires.flags.length >= 3 && X.crack[0].sets.includes('blaise_aveu'), 'Aveu du coupable : au moins trois preuves, ou l’interrogatoire filmé'); ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('celian_aveu')), 'Aveu du complice présent');
  ok(C.interrogations.blaise.nodes.concat(C.interrogations.blaise.presents).filter((n) => /visière/.test(n.a)).every((n) => n.tell) && C.interrogations.blaise.nodes.concat(C.interrogations.blaise.presents).filter((n) => n.tell).length >= 6, 'La visière : le geste du menteur est montré chaque fois qu’il est écrit');
  { const L = (s) => s.split('-').map((n) => String.fromCharCode(64 + +n)).join(''); const nu = (s) => flat(s).normalize('NFD').replace(/[^a-z ]/gi, '').toUpperCase(); for (const p of X.cipher[0].pages) { const mots = p.cipher.split('/').map((x) => x.trim()).filter((x) => /^\d/.test(x)).map(L).join(' '); ok(mots.length > 5 && nu(p.plain).includes(mots), `Carnet, ${p.id} : « ${mots} » se lit dans la page déchiffrée`); } }
  ok(ecrit('plaque17', /^17$/) && ecrit('compteur', /8 déc\. : 55/) && ecrit('compteur', /JOURS SANS ACCIDENT/) && ecrit('harnais', /VISITEUR N° 3/) && ecrit('perche', /2,40 m/) && ecrit('attache', /HAUT/), 'Objets 3D : les inscriptions disent la même chose que les pièces');
  { // Ces inscriptions arrivent par les données chiffrées : aucune ne doit rester dans decor.js, qui est public
    const f = path.join(process.env.OUT3D ? path.resolve(process.env.OUT3D) : OUT3, ep.slug, 'decor.js'), mots = new Set(); const prends = (v) => { if (typeof v === 'string') { if (v.length >= 8 && !/^#|sans-serif|cursive|^[a-z0-9-]+$/.test(v)) mots.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(prends); }; [...list('objects3d'), ...list('items'), ...list('scenes'), ...X.replay.frames.map((x) => x.shot)].forEach((o) => prends(o.props)); ok(mots.size > 30, 'Objets 3D : leurs inscriptions sont bien dans les données');
    if (fs.existsSync(f)) { const dec = fs.readFileSync(f, 'utf8'), fuites = [...mots].filter((m) => dec.includes(m)); ok(!fuites.length, `Décor : inscription lisible en clair « ${fuites.join(' » « ')} »`); } }
  ok(['deux_gobelets', 'goutte_absente', 'attaches_neuves', 'casque_cle'].every((f) => flags.has(f)), 'Confrontation, plaques et carnet : leurs découvertes existent');
  ok(X.plan3d[0].doors.filter((d) => d.cam).length === 1 && /note ses ouvertures/.test(text('C10')) && X.plan3d[0].rooms.find((r) => r.id === 'nord').blind, 'Plan : une seule porte laisse une trace, et personne ne voit la coursive nord');
  { // La chronologie du dossier suit les pièces
    const at = (re) => { const e = C.timeline.find((t) => re.test(t.what)); return e ? min(e.t.split(' ').at(-1)) : null; }; ok(at(/La chute d’Abel/) === FALL && at(/Première coupure/) === Math.floor(off1) && at(/Deuxième coupure/) === Math.floor(off2) && at(/porte du pont nord/) === 23 * 60 + 12 && at(/met le gâteau au four/) === four0 && at(/Borne 2/) === LAST && at(/passe à la borne 3/) === passe[2] && at(/photographie une grive/) === hour(c('B06').plates[0].caption), 'Chronologie du dossier'); }
  if (fs.existsSync(path.join(ep.dir, 'illus.mjs'))) ok(/plan/.test(fs.readFileSync(path.join(ep.dir, 'illus.mjs'), 'utf8')), 'Le plan de la coursive est dessiné');
}

// Contrôles propres à « Grandeur nature » : chaque réponse est recalculée depuis le texte des pièces, et les faits
// (heures, pointures, distances, surfaces, argent, trajets) sont comparés d'une pièce à l'autre.
// Appelé par 3d/src/build/validate.mjs, après les contrôles communs à tous les épisodes.
import fs from 'node:fs';
import path from 'node:path';
import { CAMERA, TOWER, K } from './decor/bourg.js';

export default function ({ C, X, P, ok, text, flat, min, digits, list, trip, ep }) {
  const A = Object.fromEntries(C.puzzles.map((z) => [z.id, z.answer]));
  const c = (id) => P[id].content; const rows = (id) => (c(id).rows || c(id).table.rows).map((r) => r.map(flat));
  const row = (id, re) => rows(id).find((r) => r.some((x) => re.test(x))) || [];
  const field = (id, name) => flat((c(id).fields.find((f) => f[0] === name) || [])[1]);
  const num = (s) => parseFloat(flat(s).replace(/[^\d,]/g, '').replace(',', '.'));
  const hours = (s) => [...flat(s).matchAll(/(\d{1,2})(?::| h ?)(\d{2})/gi)].map((m) => +m[1] * 60 + +m[2]); const hour = (s) => hours(s)[0];
  const four = (t) => `${String(Math.floor(t / 60) % 24).padStart(2, '0')}${String(t % 60).padStart(2, '0')}`;
  const who = (name) => (C.suspects.find((s) => flat(name).startsWith(s.name)) || {}).id;

  // ---------- L'heure de la chute : deux chemins, la même minute ----------
  const small = hour(c('A14').plates[0].caption), ahead = +text('A11').match(/avance de (\d+) minutes/)[1]; const FALL = small - ahead;
  const film = text('A08').match(/Film lancé à (\d+) h (\d+)\. Durée : (\d+) h (\d+)\. Une pause de (\d+) minutes/).slice(1).map(Number); const end = film[0] * 60 + film[1] + film[2] * 60 + film[3] + film[4];
  ok(FALL === end && four(FALL) === A.acte2, `Énigme « acte2 » : horloge ${four(FALL)}, film ${four(end)}`);
  ok(/à la minute près/.test(text('A11')) && /tout s’arrête au même instant/.test(text('A14')), 'La petite horloge suit la grande et s’arrête à la chute');
  ok(C.accusation.questions.find((q) => q.id === 'quand').answer.includes(A.acte2), 'Accusation « quand »');
  ok(rows('B09').some((r) => r[0].startsWith('22:41') && /petite lumière disparaît/.test(r[1])), 'Caméra : la lumière disparaît à 22 h 41');
  { // Rien ne donne cette heure, la distance ou la somme avant leur verrou.
    const spot = (o, act, re, at = '') => (typeof o === 'string' ? (re.test(flat(o)) ? [at] : []) : !o || typeof o !== 'object' || (!Array.isArray(o) && ((o.act || 0) > act || ((o.when || {}).act || 0) > act)) ? [] : Object.entries(o).flatMap(([k, v]) => (['answer', 'mustContain'].includes(k) ? [] : spot(v, act, re, `${at}.${k}`))));
    const bag = (act) => ({ actes: C.acts.slice(0, act), interrogatoires: C.interrogations, suspects: C.suspects.map((s) => [s.bio, s.motive, s.alibi]), pieces: C.pieces.map((p) => ({ act: p.act, title: p.title, content: p.content })), enigmes: C.puzzles.filter((z) => !z.gate).map((z) => ({ act: z.act, prompt: z.prompt, hints: z.hints, reward: z.reward, choices: z.choices })), ...Object.fromEntries(['roles', 'map', 'scenes', 'msgs', 'contacts', 'autopsy', 'items', 'lab', 'search', 'phone', 'taps', 'objects3d', 'news', 'confront', 'ar', 'plan3d', 'chief', 'dna', 'frise', 'walk', 'reco', 'cipher', 'second', 'banks', 'crack', 'chrono', 'memory'].map((k) => [k, X[k]])) });
    const early = (act, re, what) => { const l = spot(bag(act), act, re); ok(!l.length, `${what} : écrite trop tôt (${l.slice(0, 4).join(' ; ')})`); };
    early(1, /22 h 41|22:41|\b2241\b/, 'Heure de la chute'); early(2, /1 mètre 50|1,50? m\b|150 cent/, 'Distance de l’appareil'); early(2, /172 ?900|\b91 (m²|mètres)/, 'Somme volée');
    // La carte est publique, actes suivants compris.
    const map = JSON.stringify(X.map); ok(!/22 h 41|1 mètre 50|172 900|91 m/.test(flat(map)), 'Carte (publique) : aucune réponse');
  }

  // ---------- La neige et les traces ----------
  const snow = text('A09').match(/commence à (\d+ h \d+) et s’arrête à (\d+ h \d+)/).slice(1).map(hour); const [mm, per] = text('A09').match(/(\d+) millimètres toutes les (\d+) minutes/).slice(1).map(Number);
  const steps = c('A09').sections.find((s) => s.table).table.rows.map((r) => r.map(flat)).map(([dir, size, fresh]) => ({ in: /vers la porte/.test(dir), size: +size, at: num(fresh) ? snow[1] - (num(fresh) * per) / mm : null }));
  const st = (size, inn) => steps.find((s) => s.size === size && s.in === inn).at;
  ok(four(st(43, false)) === A.bottes && four(st(43, true)) === '2230' && four(st(38, true)) === '2315' && st(38, false) === null, `Énigme « bottes » : ${steps.map((s) => s.size + (s.in ? ' entre ' : ' sort ') + (s.at ? four(s.at) : 'après la neige')).join(', ')}`);
  const shoes = Object.fromEntries(c('A06').sections[0].table.rows.map((r) => [who(r[0]), +flat(r[2])])); const size = (n) => Object.keys(shoes).filter((k) => shoes[k] === n).sort().join();
  ok(Object.keys(shoes).length === 7 && size(43) === 'aime,ernest' && size(38) === 'genevieve,zelie', `Pointures : 43 = ${size(43)}, 38 = ${size(38)}`);

  // ---------- Les figurines et les déclarations ----------
  const spots = [['cimetiere', /cimetière/], ['belvedere', /belvédère/], ['ferme', /ferme/], ['ecole', /école/], ['eglise', /église/], ['cafe', /café/], ['vitrine', /vitrine/], ['rue', /rue du Puits/i], ['maison', /chez moi|au lit|couché|à la maison/i]]; const spotOf = (s) => (spots.find(([, re]) => re.test(flat(s))) || [])[0];
  const fig = Object.fromEntries(rows('A05').filter((r) => who(r[1])).map((r) => [who(r[1]), spotOf(r[2])])); const said = Object.fromEntries(c('A06').sections[0].table.rows.map((r) => [who(r[0]), spotOf(r[1])]));
  const same = Object.keys(said).filter((k) => fig[k] && fig[k] === said[k]).sort().join(); ok(Object.values(fig).filter(Boolean).length === 7 && Object.values(said).filter(Boolean).length === 7 && same === A.places, `Énigme « places » : ${same}`);
  const claim = { genevieve: 'genevieve', lambert: 'lambert', zelie: 'cafe', fulbert: 'eglise', aime: 'belvedere', naima: 'naima', ernest: 'ernest' };
  for (const [k, pl] of Object.entries(claim)) ok(X.frise.slots.every((s) => (X.frise.cells[k][s].claim || {}).place === pl), `Frise : déclaration de ${k} conforme à A06`);

  // ---------- La photo du soir ----------
  const SHOT = hour(c('A07').plates[0].caption); const alt = flat(c('A07').plates[0].alt);
  const wrong = []; if (/clocher sombre/.test(alt) && /Avant minuit, l’église reste allumée/.test(text('A11'))) wrong.push('eglise');
  if (/lampadaires allumés/.test(alt) && hour(text('B07').match(/lampadaires s’éteignent à [\d h]+/)[0]) < SHOT) wrong.push('lampes');
  if (/Mardi 11 janvier/.test(c('A10').date) && /démoli hier matin/.test(text('A10'))) wrong.push('sept');
  if (snow[0] <= SHOT && SHOT < snow[1]) wrong.push('flocons');
  ok(wrong.sort().join() === A.photo, `Énigme « photo » : ${wrong}`); ok(SHOT - FALL === 11 && /onze minutes après la chute/.test(C.puzzles.find((z) => z.id === 'acte3').reward) && FALL - st(43, true) === 11 && /depuis onze minutes/.test(C.puzzles.find((z) => z.id === 'acte2').reward), 'Onze minutes avant, onze minutes après');
  const focal = num(row('B13', /^Focale/)[1]), onImage = num(row('B13', /^Clocher/)[1]), model = +text('A13').match(/fait (\d+) centimètres/)[1]; ok((focal * model) / onImage === +A.acte3, `Énigme « acte3 » : ${(focal * model) / onImage} cm`);
  const test = text('B08').match(/Focale : (\d+) mm\. Le vrai clocher mesure (\d+) m\. Sur l’image, il fait ([\d,]+) mm/).slice(1).map(num); ok(Math.abs((test[0] * test[1]) / test[2] - 1400) < 15 && (focal * test[1]) / onImage === 75 && model * 50 === test[1] * 100, 'Note B08 : 1 400 m, 75 m, et un clocher de 24 m au cinquantième');
  ok(Math.abs(Math.hypot(...CAMERA.map((v, i) => v - TOWER[i])) * K * 100 - +A.acte3) < 2, 'Décor : le belvédère de la maquette est bien à 150 cm du clocher'); ok(num(row('B13', /^Mise en ligne/)[1].split('à ')[1]) && hour(row('B13', /^Mise en ligne/)[1]) - SHOT === 20, 'Photo publiée 20 minutes plus tard');
  ok(/1 400 mètres du clocher/.test(flat(C.places.find((p) => p.id === 'belvedere').desc)) && /24 mètres/.test(flat(C.places.find((p) => p.id === 'eglise').desc)), 'Lieux : clocher et belvédère');
  { // Les poussières : dessinées sur les photos 1, 3 et 4 (photos.js)
    const src = fs.readFileSync(path.join(ep.dir, 'photos.js'), 'utf8').split('\n'); const dusty = [1, 2, 3, 4, 5].filter((n) => /grains\(/.test(src.find((l) => l.trim().startsWith(`'poussiere-${n}'`)) || '')).map((n) => 'p' + n); ok(dusty.join() === A.poussiere, `Énigme « poussiere » : ${dusty}`); }

  // ---------- Le rond, la petite femme, la petite maison ----------
  const bare = +text('C08').match(/à six côtés, large de (\d+) millimètres/)[1]; const hex = rows('C03').filter((r) => r[2] === 'six côtés'); const fit = hex.filter((r) => num(r[3]) === bare);
  ok(hex.length === 2 && fit.length === 1 && who(fit[0][1]) === A.rond && A.rond === C.culprit, `Énigme « rond » : ${fit.map((r) => r[1])}`);
  ok(hex.every((r) => (C.suspects.find((s) => s.name === r[1]).fig || {}).base === 'hex') && C.suspects.filter((s) => (s.fig || {}).base === 'hex').length === 2, 'Figurines 3D : deux socles à six côtés, comme dans le registre');
  for (const [n, name] of rows('A05')) if (n !== '—' && n !== '25') ok((rows('C03').find((r) => r[0] === n) || [])[1]?.replace(/^F\. J\..*/, 'Fulbert Josse') === flat(name), `Figurine n° ${n} : même nom dans A05 et C03`);
  ok(num(c('B03').plates[0].caption) * 50 === 160 && /un mètre soixante/.test(text('B03')) && /Il ne manquait que vous/.test(text('B11')) && /C’était un cadeau/.test(text('A03')) && A.femme === 'cadeau' && A.geant === 'petite', 'Énigmes « femme » et « geant »');
  const deed = Object.fromEntries(rows('B04').map((r) => [r[0], num(r[2])])), price = +text('B04').match(/([\d ]+) € le mètre carré/)[1].replace(/\s/g, '');
  const real = Object.fromEntries(c('C05').lines.map(flat).map((l) => l.match(/^Le (\d+), .*? (\d+) m²/)).filter(Boolean).map((m) => [m[1], +m[2]])); const engraved = num(list('objects3d').find((o) => o.id === 'maison7').decals.find((d) => /m²/.test(d.text)).text[0]);
  ok(engraved === real[7] && String(engraved - deed[7]) === A.plancher, `Énigme « plancher » : ${engraved} − ${deed[7]}`);

  // ---------- L'argent ----------
  const nums = Object.keys(deed); ok(nums.length === 6 && nums.every((n) => real[n] > deed[n]), 'Six maisons, toutes rognées'); const gone = nums.reduce((s, n) => s + real[n] - deed[n], 0);
  ok(gone === 91 && String(gone * price) === A.metres, `Énigme « metres » : ${gone} m², ${gone * price} €`); for (const r of rows('B04')) ok(num(r[3]) === num(r[2]) * price, `B04, n° ${r[0]} : ${r[2]} à ${price} €`);
  const bank = rows('C04'); const got = bank.map((r, i) => [i, r]).filter(([, r]) => /Commune de Merlevent/.test(r[1])); ok(got.length === 6 && got.every(([, r]) => { const n = r[1].match(/n° (\d+)/)[1]; return num(r[3]) === (real[n] - deed[n]) * price; }), 'Relevé : chaque virement est la surface volée'); ok(got.map(([i]) => String(i)).join() === Object.keys(X.banks[0].bad).join(), 'Relevé : les lignes à cocher sont les six virements');
  for (const [i, r] of got) ok(flat(X.banks[0].bad[i]).replace(/\s/g, '').includes(String(num(r[3]))) || digits(X.banks[0].bad[i]).includes(String(num(r[3]))), `Relevé, ligne ${+i + 1} : montant expliqué`);
  const rent = c('C07').lines.reduce((s, l) => s + num(l[1]), 0); ok(rent === num(c('C07').total) && bank.filter((r) => /Tilleuls/.test(r[1])).length === 4 && bank.filter((r) => /Tilleuls/.test(r[1])).every((r) => num(r[2]) === rent), 'La chambre : même somme sur la facture et sur le relevé');
  for (const id of ['B05', 'B14']) ok(Math.abs(c(id).lines.reduce((s, l) => s + num(l[1]), 0) - num(c(id).total)) < 0.001, `${id} : total de la facture`);
  ok(bank.every((r, i) => !i || r[0].split('/').reverse().join('') >= bank[i - 1][0].split('/').reverse().join('')), 'Relevé : dates dans l’ordre'); ok(/chambre 14/.test(c('C04').account) && /chambre 14/.test(text('C06')) && /Renée CHASTAIN/.test(text('C06')) && /procuration : A\. Chastain/.test(text('C06')), 'La société mène à Aimé Chastain');

  // ---------- Les alibis, à 22 h 41 ----------
  const go = (to) => ({ belvedere: 25 }[to] ?? (to === 'naima' ? 2 : C.travel.find((t) => t.from === 'place' && t.to === to).min)); const direct = (a, b) => (C.travel.find((t) => t.from !== 'place' && [t.from, t.to].sort().join() === [a, b].sort().join()) || {}).min; const walkTo = (a, b) => (a === b ? 0 : direct(a, b) ?? (a === 'place' ? 0 : go(a)) + (b === 'place' ? 0 : go(b)));
  { const [a, d] = [hour(field('B10', 'Arrivée')), hour(field('B10', 'Départ'))]; ok(a < FALL && FALL < d && rows('C11').some((r) => /Essarts/.test(r[1]) && hour(r[0]) < d && /voiture de l’infirmière/.test(r[2])), 'Naïma Belhadj : à la ferme'); }
  { const m = text('B05').match(/21 janvier, (\d+ h \d+) — (\d+) min/); ok(hour(m[1]) < FALL && hour(m[1]) + +m[2] > FALL && /Il n’y a pas d’autre poste/.test(text('B05')), 'Fulbert Josse : au téléphone fixe'); }
  { const t = rows('C11').filter((r) => /elle lisait/i.test(r[2])).map((r) => hour(r[0])); ok(t.length === 2 && t[0] < FALL && t[1] > FALL && t[1] - t[0] < 2 * walkTo('cimetiere', 'atelier'), 'Geneviève Tournier : vue avant et après, sans le temps d’un aller-retour'); }
  { const t = rows('B09').filter((r) => /chapeau repasse/.test(r[1])).map((r) => hour(r[0])); ok(t.length === 2 && t[0] < FALL && t[1] > FALL && !steps.some((s) => s.size === shoes.lambert), 'Lambert Oudinot : filmé avant et après, aucune trace de 42'); }
  { const r = rows('B11'); const off = hour(r[0][0]), on = hour(r[1][0]); ok(off < FALL && on > FALL && on + walkTo('ecole', 'atelier') <= st(38, true) && /31 secondes/.test(r[2][1]) && /31 secondes/.test(text('A03')) && hour(r[2][0]) === hour(c('A03').ref) && st(38, true) + walkTo('atelier', 'ecole') < hour(r[2][0]), 'Zélie Mercadier : à l’école, puis à l’atelier, puis au téléphone'); }
  { const t = hours(row('C12', /^Ernest/)[2]); const seen = rows('B09').find((r) => /casquette touche/.test(r[1])); ok(t[0] < FALL && /minuit/.test(row('C12', /^Ernest/)[2]) && hour(seen[0]) === 22 * 60 + 20 && hour(rows('C11')[0][0]) === 22 * 60 + 25 && hour(rows('C11')[0][0]) + walkTo('n7', 'cafe') <= t[0], 'Ernest Perrodin : vitrine, rue Basse, café'); }
  { const key = rows('C10').map((r) => r[0]).filter((x) => /Vendredi/.test(x)).map(hour); ok(key[0] < st(43, true) && st(43, false) + walkTo('atelier', 'mairie') <= key[1] && key[1] <= hour(row('B13', /^Mise en ligne/)[1]), 'La clé : sortie avant 22 h 30, rendue après 23 h 03, avant la mise en ligne'); }
  ok(hour(rows('C11').find((r) => /Barrière/.test(r[1]))[0]) > SHOT && /toute lisse/.test(text('C11')) && /Toujours rien au belvédère/.test(text('C07')) && /tu n’as pas fait ta lampe/.test(text('C01')) && walkTo('atelier', 'belvedere') > SHOT - FALL, 'Personne au belvédère');
  ok(row('C12', /^Aimé/)[2].startsWith('Personne ne l’a vu') && rows('C12').length === 7, 'Une seule personne sans témoin'); ok(hours(text('A02')).includes(50) && Math.abs(FALL + 20 - 23 * 60) <= 5 && /vingtaine de minutes/.test(text('B02')) && /Vers 23 h/.test(text('A02')), 'Mort vers 23 h, vingt minutes après la chute');
  ok(hour(text('A01').match(/À 23 h 52/)[0]) === hour(rows('B09').at(-1)[0]) && hour(c('A05').title) === 45, 'Arrivée des gendarmes, puis relevé');
  { const born = field('A02', 'Nom et prénom').match(/(\d\d)\/(\d\d)\/(\d{4})/).slice(1).map(Number); const age = 2033 - born[2] - (born[1] > 1 || (born[1] === 1 && born[0] > 21) ? 1 : 0); ok(age === C.victim.age && age === 79, `Âge de la victime : ${age}`); }

  // ---------- Trajets : une seule table pour tout l'épisode ----------
  const planMin = (re) => +(row('A04', re)[1].match(/(\d+) min/) || [])[1]; ok(['eglise', 'mairie', 'cafe', 'pharmacie'].every((x) => go(x) === planMin(/^Église, mairie/)) && go('atelier') === planMin(/^Atelier/) && go('ecole') === planMin(/^École/) && go('n7') === planMin(/^Rue Basse/) && go('cimetiere') === planMin(/^Cimetière/) && go('ferme') === planMin(/^Ferme/) && go('belvedere') === planMin(/^Belvédère/), 'Plan A04 = trajets du dossier');
  for (const [k, F] of [['Marche', X.walk[0]], ['Reconstitution', X.reco[0]], ['Frise', X.frise]]) for (const a of F.places) for (const b of F.places) { const [x, y] = [a, b].map((p) => ({ rue: 'pharmacie' }[p.id] || p.id)); if ([x, y].every((p) => p === 'place' || p === 'belvedere' || p === 'naima' || C.travel.some((t) => t.from === 'place' && t.to === p))) ok(trip(F.travel)(a.id, b.id) === walkTo(x, y), `${k} : trajet ${a.id} – ${b.id} conforme au plan (${trip(F.travel)(a.id, b.id)} au lieu de ${walkTo(x, y)})`); }

  // ---------- Écoutes, rôles, aveux, objets ----------
  for (const [id, re] of [['ecoute1', /celui en bois/], ['ecoute2', /signé sans lire/], ['ecoute3', /tu n’as pas fait ta lampe/]]) { const t = X.taps.find((x) => x.id === id); ok(re.test(flat(P[t.piece].content.lines[t.key].t)), `Écoute ${id} : la phrase clé est la bonne`); }
  for (const [id, re] of [['terrain', /benne à gravats/], ['scientifique', /tache brune/], ['interrogatoire', /remonte ses lunettes/], ['archives', /mon volet est ouvert/]]) ok(re.test(flat(X.roles.list.find((r) => r.id === id).secret)) && !C.pieces.some((p) => re.test(text(p.id))), `Information secrète (${id}) : dans aucune pièce`);
  const conf = C.interrogations[C.culprit].nodes.find((n) => (n.sets || []).includes('aime_aveu')); ok(conf && conf.requires.flags.length >= 3 && X.crack[0].sets.includes('aime_aveu'), 'Aveu du coupable : au moins trois preuves, ou l’interrogatoire filmé'); ok(C.interrogations[C.accomplice].nodes.some((n) => (n.sets || []).includes('zelie_aveu')), 'Aveu du complice présent');
  const decal = (id, re) => list('objects3d').find((o) => o.id === id).decals.some((d) => re.test([].concat(d.text).join(' '))); ok(decal('appareil', /^1,5 m$/) && decal('appareil', /^50 mm$/) && decal('eglise', /1\/50 — 48 cm/) && decal('figurine0', /N° 0/) && decal('escabeau', /E\. P\./), 'Objets 3D : les inscriptions disent la même chose que les pièces');
  ok(X.plan3d[0].cams.length && X.plan3d[0].rooms.find((r) => r.id === 'venelle').blind && /Personne n’y passe, et aucune caméra ne la voit/.test(text('A04')) && /Elle ne voit pas la venelle/.test(text('B09')), 'La venelle n’est pas filmée');
  { // La chronologie du dossier suit les pièces
    const at = (re) => { const e = C.timeline.find((t) => re.test(t.what)); return e ? min(e.t.split(' ').at(-1)) : null; }; ok(at(/arrache le fil/) === FALL && at(/il prend « La photo du soir »/) === SHOT && at(/Il commence à neiger/) === snow[0] && at(/Il repart par la cour/) === st(43, false) && at(/Zélie Mercadier entre par la cour/) === st(38, true), 'Chronologie du dossier'); }
}

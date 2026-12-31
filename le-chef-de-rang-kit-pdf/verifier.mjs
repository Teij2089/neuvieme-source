// Relit le PDF fabriqué et le compare à contenu.md, puis rejoue l'exemple de partie.   node verifier.mjs   (il faut pdfinfo et pdftotext, du paquet poppler)
import { execFileSync } from 'node:child_process';
import { PDF, FAMILLES, NIVEAUX, MANCHES, ingredients, menus, regles, exemple, guide, memo } from './textes.mjs';

const infos = execFileSync('pdfinfo', ['-f', '1', '-l', '99', PDF], { encoding: 'utf8' });
const pages = execFileSync('pdftotext', ['-raw', PDF, '-'], { encoding: 'utf8' }).split('\f').slice(0, -1);
// Sans espaces ni coupures ; les lettres de famille entre parenthèses sont des pastilles dans le PDF.
const compact = (t) => t.replace(/\(([FLPSB])\)/g, '$1').replace(/’/g, "'").replace(/\s/g, '');
const lues = pages.map(compact);
let fautes = 0; const verifier = (ok, quoi) => { console.log(`${ok ? 'ok   ' : 'FAUX '} ${quoi}`); if (!ok) fautes++; };
const texte = (n, quoi, l) => { const m = l.filter((t) => !lues[n - 1].includes(compact(t))); verifier(!m.length, `page ${n} : ${quoi}${m.length ? ` ; manque ${JSON.stringify(m)}` : ''}`); };

verifier(/^Pages:\s+21$/m.test(infos) && pages.length === 21, '21 pages exactement');
verifier((infos.match(/size:\s+59[45](\.\d+)? x 84[12](\.\d+)? pts/g) || []).length === 21, 'toutes en A4 portrait');
const plat = (l) => l.flatMap((s) => (Array.isArray(s) ? s : [s.titre, s.corps]));
texte(1, 'couverture', ['Le Chef de Rang', "À chacun son menu. On se sert dans l'ordre… ou presque.", '3 à 10 joueurs — dès 8 ans — 20 à 40 minutes']);
texte(2, 'règles, début', [regles.pitch, ...regles.materiel, ...regles.miseEnPlace, ...plat(regles.phases.slice(0, 3))]);
texte(3, 'règles, fin', [...plat(regles.phases.slice(3)), ...plat(regles.suite)]);
texte(4, 'guide de l’hôte et mémo', [guide.intro, ...plat(guide.avant), ...plat(guide.pendant), ...plat(memo), ...Object.values(FAMILLES).map((f) => f.des), ...NIVEAUX.map((n) => `${n.nom} ${n.cartes} cartes ${n.points} points`)]);
texte(5, 'exemple, manches 1 à 7', [...exemple.intro, ...exemple.manches.slice(0, 7)]);
texte(6, 'exemple, manches 8 à 12 et fin', [...exemple.manches.slice(7), exemple.fin]);
texte(7, 'feuille de score', ['Joueurs', ...Array.from({ length: MANCHES }, (_, i) => `Manche ${i + 1} Points de menu Pourboires Total`), 'Total final']);

const cartes = (debut, sorte, liste, rendu) => {
  for (let i = 0; i < liste.length; i += 9) {
    const l = liste.slice(i, i + 9); const n = debut + i / 9;
    verifier(lues[n - 1] === compact(l.map(rendu).join('')), `page ${n} : ${sorte} ${l[0].numero} à ${l.at(-1).numero}, dans l’ordre, rien d’autre`);
  }
};
cartes(8, 'ingrédients', ingredients, (c) => `${c.famille} ${FAMILLES[c.famille].un} ${c.numero} ${c.nom}`);
cartes(17, 'menus', menus, (m) => `${m.niveau.nom} ${m.numero} ${m.nom} ${m.familles.join('')} ${m.formule} ${m.niveau.points} points`);
const suivis = (l, p, n) => l.length === n && l.every((c, i) => c.numero === `${p}${String(i + 1).padStart(2, '0')}`) && new Set(l.map((c) => c.nom)).size === n;
verifier(suivis(ingredients, 'I', 80) && Object.keys(FAMILLES).every((f) => ingredients.filter((c) => c.famille === f).length === 16), '80 ingrédients, I01 à I80, noms tous différents, 16 par famille');
verifier(suivis(menus, 'M', 40) && menus.every((m) => m.familles.length === m.niveau.cartes) && new Set(menus.map((m) => m.familles.join(''))).size === 40, '40 menus, M01 à M40, noms et combinaisons tous différents');
const interdits = pages.join(' ').normalize('NFC').match(/t[ée]l[ée]phone|[ée]cran|smartphone|\bappli(cation)?s?\b|code de (la )?partie/gi);
verifier(!interdits, `aucun mot « téléphone », « écran », « application » ni « code de partie »${interdits ? ` : ${interdits}` : ''}`);

// L'exemple, rejoué carte par carte avec les règles : ordre, marché, menus servis dès que possible, scores.
const joueurs = ['Léa', 'Karim', 'Tom']; const garde = { Léa: [], Karim: [], Tom: [] }; const score = { Léa: 0, Karim: 0, Tom: 0 };
const enMain = Object.fromEntries([...exemple.intro[1].matchAll(/(Léa|Karim|Tom) (M\d\d)/g)].map((m) => [m[1], m[2]]));
const carte = (n) => ingredients.find((c) => c.numero === n); const menu = (n) => menus.find((m) => m.numero === n);
const combien = (l, f) => l.filter((x) => x === f).length; const erreurs = []; const vues = new Set();
exemple.manches.forEach((t, i) => {
  const exiger = (ok, quoi) => { if (!ok) erreurs.push(`manche ${i + 1} : ${quoi}`); };
  const chef = t.match(/chef (\S+),/)[1]; const ordre = t.match(/ordre (.+?)\./)[1].split(' → ');
  exiger(chef === joueurs[i % 3] && ordre[0] === chef && new Set(ordre).size === 3, 'chef ou ordre');
  let marche = [...t.matchAll(/(I\d\d) ([^(;.]+?) \(([FLPSB])\)/g)].map(([, n, nom, f]) => { exiger(carte(n).nom === nom && carte(n).famille === f && !vues.has(n), n); vues.add(n); return n; });
  exiger(marche.length === 4, 'marché');
  const prises = [...t.matchAll(/(Léa|Karim|Tom) prend (I\d\d)/g)]; exiger(prises.map((p) => p[1]).join() === ordre.join(), 'ordre des prises');
  prises.forEach((p, k) => {
    const [, qui, n] = p; const suite = t.slice(p.index, prises[k + 1]?.index); exiger(marche.includes(n), `${n} hors du marché`);
    marche = marche.filter((x) => x !== n); garde[qui].push(carte(n));
    const m = menu(enMain[qui]); const complet = [...new Set(m.familles)].every((f) => combien(garde[qui].map((c) => c.famille), f) >= combien(m.familles, f));
    const servi = suite.match(/et sert (M\d\d) \((.+?)\) : \+(\d)/); exiger(complet === !!servi, `${qui} et ${m.numero}`);
    if (!servi) return;
    const utilisees = servi[2].split(' + ').map((nom) => garde[qui].find((c) => c.nom === nom)); garde[qui] = garde[qui].filter((c) => !utilisees.includes(c));
    exiger(servi[1] === m.numero && +servi[3] === m.niveau.points && utilisees.map((c) => c?.famille).sort().join('') === [...m.familles].sort().join(''), `menu ${m.numero}`);
    score[qui] += m.niveau.points; if (qui !== chef) score[chef]++;
    enMain[qui] = suite.match(/pioche (M\d\d)/)[1]; exiger(menu(enMain[qui]).niveau === (NIVEAUX[NIVEAUX.indexOf(m.niveau) + 1] || m.niveau), 'niveau suivant');
  });
  exiger(marche.join() === t.match(/Reste (I\d\d)/)[1], 'carte restante');
  const annonce = t.match(/Scores Léa (\d+), Karim (\d+), Tom (\d+)/); exiger(!annonce || annonce.slice(1).join() === Object.values(score).join(), 'scores');
});
verifier(!erreurs.length && Object.values(score).join() === '21,12,11', `exemple rejoué selon les règles : Léa ${score.Léa}, Karim ${score.Karim}, Tom ${score.Tom}${erreurs.length ? ` ; ${erreurs.join(' ; ')}` : ''}`);
console.log(fautes ? `${fautes} problème(s)` : 'Tout est bon.'); process.exit(fautes ? 1 : 0);

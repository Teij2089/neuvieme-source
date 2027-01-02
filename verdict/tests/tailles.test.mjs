// La table pleine : dix joueurs, du tout petit téléphone à l'ordinateur. Rien ne dépasse, tout se lit.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as J from '../src/jeu.js';
import { dresser, jusqua } from './table.mjs';

const TAILLES = [[320, 568], [360, 640], [768, 1024], [1280, 720]]; const NOMS = ['Anne-Charlotte', 'Constantinople', 'Papi Jacques', 'Léa', 'Tom', 'Zoé', 'Mamie Colette', 'Super Tom 2000', 'Inès', 'Hugo'];
const longue = (p) => Object.keys(J.CARTES[p]).sort((a, b) => J.CARTES[p][b].length - J.CARTES[p][a].length);

test('dix joueurs, quatre tailles d’écran', { timeout: 110000 }, async (t) => {
  const table = await dresser(t, { vues: 'tailles' }); const deborde = [];
  const tels = await Promise.all(TAILLES.map(([width, height], i) => table.tel(NOMS[i], { appareil: { viewport: { width, height }, isMobile: i < 2, hasTouch: i < 2 } })));
  const vue = (nom, l = tels, fullPage = true) => Promise.all(l.map(async (x) => {
    const large = x.page.viewportSize().width; deborde.push(...(await x.page.evaluate((voulu) => { const d = document.documentElement; const l = Math.max(d.scrollWidth, innerWidth); const r = l > voulu ? [`la page fait ${l} de large : ${[...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > voulu + 1).slice(0, 4).map((e) => `${e.tagName}.${e.className}`).join(', ')}`] : []; for (const e of document.querySelectorAll('.nom, .bouton span, h1:not(.logo), h2, .carte b, .acte h2, .urne, .etiquette, .puce-code, .voix span')) if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') r.push(`« ${e.textContent} » est coupé`); return r; }, large)).map((p) => `${nom}, ${large} : ${p}`)); await table.photo(x, `${nom}-${large}`, { fullPage });
  }));
  await vue('accueil'); const code = await tels[0].creer(0); for (let i = 1; i < 4; i++) await tels[i].rejoindre(code, i); await vue('salon'); await tels[0].bouton('Les règles').click(); await vue('regles', [tels[0]], false); await tels[0].bouton('Compris').click();

  // Six autres joueurs, ajoutés directement dans la base : ils comptent comme de vrais joueurs assis à la table.
  const S = `verdict/salles/${code}`; for (let i = 4; i < 10; i++) { const id = 'j' + String.fromCharCode(97 + i).repeat(7); await table.base.ecrire(`${S}/joueurs/${id}`, { nom: NOMS[i], couleur: i, arrivee: Date.now() + i }); await table.base.ecrire(`${S}/presence/${id}`, { c: { x: true } }); }
  await jusqua(async () => (await tels[0].page.locator('.joueurs li').count()) === 10, 'dix joueurs'); const onze = await table.tel('Onze', { adresse: `${table.url}#${code}` }); await onze.page.waitForSelector('.salle-pleine'); await onze.contexte.close();
  await tels[0].bouton('Ouvrir le premier procès').click(); await jusqua(async () => (await table.salle(code, 'etat/phase')) === 'lecture', 'le procès');
  // Les textes et les noms les plus longs, aux pires places ; chaque téléphone tient tour à tour chaque rôle.
  const e = J.relire(await table.salle(code, 'etat')); const ids = e.table; const mes = Object.entries(await table.salle(code, 'joueurs')).sort((a, b) => NOMS.indexOf(a[1].nom) - NOMS.indexOf(b[1].nom)).map(([id]) => id);
  const preuves = longue('preuves'); const mains = { charge: longue('charge').slice(0, 3), defense: longue('defense').slice(0, 3), repliques: longue('repliques').slice(0, 3) }; let coup = e.coup;
  const poser = async (phase, accuse, plus = {}) => { const roles = J.distribuerRoles(mes, accuse); const f = { ...e, table: mes, roles, affaire: longue('accusations')[0], mains, phase, coup: ++coup, debut: Date.now() + 1e5, ...plus }; f.preuves = Object.fromEntries(J.temoins(f).map((id, i) => [id, preuves[i]])); const g = typeof plus.fin === 'function' ? plus.fin(f) : f; delete g.fin; await table.base.ecrire(`${S}/etat`, J.ranger(g)); await Promise.all(tels.map((x) => x.page.waitForSelector(`.proces.${phase}, .${phase}`))); await Promise.all(tels.map((x) => x.page.waitForFunction((k) => document.querySelector('.mon-role, .tampon, .podium')?.textContent !== k, ''))); return g; };
  const tout = { charge: mains.charge[0], defense: mains.defense[0], repliques: mains.repliques[0] };
  for (const [i, accuse] of mes.slice(0, 4).entries()) { await poser('lecture', accuse); await vue(`lecture-${i}`); await poser('accusation', accuse); await vue(`accusation-${i}`); await poser('accusation', accuse, { jouees: { charge: tout.charge } }); await vue(`plaidoirie-${i}`); }
  const barre = await poser('temoins', mes[6], { jouees: { charge: tout.charge }, fin: (f) => ({ ...f, barre: mes[0] }) }); assert.equal(J.roleDe(barre, mes[0]), 'temoin'); await vue('barre'); await poser('temoins', mes[9], { jouees: { charge: tout.charge }, fin: (f) => ({ ...f, presentees: J.temoins(f).slice(0, 2) }) }); await vue('temoins');
  await poser('vote', mes[0], { jouees: tout, fin: (f) => ({ ...f, presentees: J.temoins(f) }) }); await vue('vote');
  await poser('verdict', mes[0], { jouees: tout, verdict: 'acquitte', voix: Object.fromEntries(mes.map((id, i) => [id, i % 2 ? 'non' : 'coupable'])), points: Object.fromEntries(mes.map((id, i) => [id, 10 + i])), fin: (f) => ({ ...f, presentees: J.temoins(f) }) }); await vue('verdict');
  await poser('podium', mes[0], { points: Object.fromEntries(mes.map((id, i) => [id, i < 3 ? 12 : 3])) }); assert.match(await tels[0].texte(), /gagnent ensemble/); await vue('podium'); assert.equal(ids.length, 10);
  assert.deepEqual(deborde, []); assert.deepEqual(table.erreurs(), []);
});

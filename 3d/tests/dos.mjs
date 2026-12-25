// « Le dos tourné » joué à l'écran, du premier appel au film final, avec les mêmes gestes que le pilote (pilote.mjs).
// Avant de charger ce fichier : process.env.NS3D_EP = 'le-dos-tourne'. « p.flat » : la même partie sur un téléphone sans 3D, en listes.
import { C, assert, go, hash, text, flag, flags, solved, clean, spots, finger, settle } from './helpers.mjs';
import * as P from './pilote.mjs';

const X = C.ext;
const enigmes = async (p, l) => { for (const z of l) await solved(p, z); for (const z of l) { await go(p, '#/z/' + z); await clean(p, 'énigme ' + z); } };
const labo = (p, act) => P.lab(p, X.lab.filter((l) => l.act === act).map((l) => l.item));

// La fouille à la lampe, par le conduit : la tête tourne loin à gauche et à droite. Le doigt se pose au milieu, puis suit le recoin jusqu'à ce qu'il se montre.
export async function lampe(p, id) {
  const s = X.scenes.find((x) => x.id === id); await go(p, '#/scene/' + id); const f = await finger(p); assert.equal(Object.keys(await spots(p)).length, 0, 'rien ne se montre dans le noir');
  const vus = () => p.evaluate((x) => Object.keys(window.NS_APP.G.finds[x] || {}), id), trouve = () => p.evaluate(() => !!window.NS3D.stage.focusId);
  const vers = (a) => p.evaluate((x) => { const g = window.NS3D.stage, A = g.area(), q = g.world.anchors[x].p, v = new window.NS3D.THREE.Vector3(...q).applyMatrix4(g.cam.matrixWorldInverse), [sx, sy] = v.z < -0.02 ? g.toScreen(q) : [v.x > 0 ? 1e4 : -1e4, A.y + A.h * 0.6]; return [Math.max(A.x + 10, Math.min(A.x + A.w - 10, sx)), Math.max(A.y + 10, Math.min(A.y + A.h - 10, sy))]; }, a);
  for (const h of s.hot) {
    if ((await vus()).includes(h.id)) continue; let at = await p.evaluate(() => { const A = window.NS3D.stage.area(); return [A.x + A.w / 2, A.y + A.h / 2]; }); await f.down(...at);
    for (let k = 0; k < 40 && !(await trouve()); k++) { const to = await vers(h.at || h.id); at = at.map((v, i) => v + (to[i] - v) * 0.4); await f.move(at[0] + (k % 2), at[1]); await p.waitForTimeout(130); }
    await f.up(); assert.ok(await trouve(), 'recoin introuvable à la lampe : ' + h.id); await p.waitForSelector('#cap3:not([hidden])'); await settle(p); await p.click('#capBack'); await settle(p);
  }
  assert.deepEqual((await vus()).sort(), s.hot.map((h) => h.id).sort(), 'tout a été trouvé à la lampe'); await flags(p, s.hot.flatMap((h) => h.sets || [])); await clean(p, 'fouille ' + id);
}

// ---------- Acte I : le couloir, la navette, le trousseau ----------
export async function acte1(p) {
  await P.desk(p); await P.readPieces(p, 1); assert.match(await text(p, '#actbadge'), /Acte I/); await P.tools(p, 'Il manque un mot sur l’écran, entre 18 h 56 et 20 h 10 (A05).');
  // Le balcon de l'enseigne : seul le Chef d'équipe signe l'entrée. Seul, on a les quatre rôles : il s'ouvre.
  await P.wiretap(p, 0); await P.visit(p, 1); await flags(p, ['enseigne_compte', 'etui_vide']); await P.object(p, 'navette'); await P.observe(p, 'couloir'); await P.doctor(p); await P.object(p, 'trousseau');
  await labo(p, 1); for (const id of ['comptoir', 'soussol', 'edmee', 'gaston']) await P.dial(p, id); await flags(p, ['hall_marguerite', 'edmee_repondeur']);
  await P.interview(p, 1); await P.mistake(p, 'badge'); await enigmes(p, ['homme', 'mot', 'badge']); await P.porte(p, 'acte2', 2);
}

// ---------- Acte II : le conduit, la blouse, la photo de la verrière ----------
export async function acte2(p) {
  await P.journal(p, 2); await P.report(p); await P.readPieces(p, 2); await P.wiretap(p, 1);
  if (p.flat) await P.observe(p, 'conduit'); else await lampe(p, 'conduit'); await P.interview(p, 2);
  // La passerelle de la verrière reste fermée tant que la photo n'a pas parlé ; ensuite, on refait la photo sur la maquette.
  await go(p, '#/scene/verriere'); assert.equal(await hash(p), '#/place/verriere'); await solved(p, 'photo'); await P.frame(p, 'verriere'); await P.visit(p, 2); await flags(p, ['verriere_echelle', 'station_ouverte', 'couloir_allongee']);
  for (const o of ['blouse', 'mouvement', 'lettre']) await P.object(p, o); await labo(p, 2);
  for (const id of ['vanier', 'haddou', 'benedicte', 'lucienne', 'courrier']) await P.dial(p, id); await flags(p, ['vanier_heure', 'haddou_rouges', 'benedicte_voix']);
  await P.curtain(p); await P.confront(p, 'billet'); await P.confront(p, 'couloir'); await P.decipher(p); await P.compare(p); await enigmes(p, ['collegue', 'miroir']); await P.interview(p, 2);
  // Le bureau des conseillers est fermé, et le restera jusqu'à la bonne réponse de l'acte III ; la salle des coffres attend sa combinaison.
  await go(p, '#/place/conseil'); assert.match(await text(p), /une raison écrite/); await go(p, '#/place/coffre'); assert.match(await text(p), /La porte de quatre tonnes/); await P.porte(p, 'acte3', 3);
}

// ---------- Acte III : la salle des coffres, le livret, la pendule ----------
export async function acte3(p) {
  await P.journal(p, 3); await P.readPieces(p, 3); await P.wiretap(p, 2); await P.bank(p); for (const id of ['pauline', 'augustin', 'lilas', 'commandante']) await P.dial(p, id);
  await P.search(p, 'coffre'); await go(p, '#/place/conseil'); assert.match(await text(p), /🔒/); await enigmes(p, ['pendule', 'casiers', 'compte']); await P.interview(p, 3); await P.visit(p, 3); await flags(p, ['tiroir_souvenirs', 'casier_7', 'sas_poids']);
  for (const o of ['porte88', 'cassette', 'glace']) await P.object(p, o); await labo(p, 3); await P.sequence(p); await P.interview(p, 3); await P.confront(p, 'blouse');
  await P.floors(p); await P.timeline(p); await P.replay(p, 'couloir'); await P.walk(p, [['augustin', 'couloir'], ['ismael', 'guichets'], '18:52', ['farah', 'verriere'], '18:56', ['augustin', 'coffre'], '19:02', ['augustin', 'couloir'], '19:08', ['augustin', 'guichets']], /Impossible\. Du couloir au hall, il faut cinq minutes/);
  await P.crack(p); await P.complet(p);
}
export const finale = (p) => P.finale(p, 'cyprien');
export { flag };

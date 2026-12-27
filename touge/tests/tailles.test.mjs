// Toutes les tailles d'écran, du plus petit téléphone à l'ordinateur : rien ne dépasse, rien ne se chevauche, chaque bouton se touche du pouce.
import assert from 'node:assert/strict';
import test from 'node:test';
import { cartes, course } from './scenes.mjs';
import { attendre, dresser, jusqua } from './table.mjs';

// Hauteurs utiles : ce qui reste entre les barres du navigateur (Safari sur iPhone, Chrome sur Android).
export const TAILLES = { 'iphone-se-1': [320, 454], 'petit-android': [360, 560], 'iphone-se': [375, 553], 'iphone-13': [390, 664], 'pixel-7': [412, 839], 'iphone-pro-max': [440, 783], couche: [844, 340], 'pixel-couche': [863, 360], tablette: [820, 1106], ordinateur: [1366, 650] };

// Ce qui cloche à l'écran, en clair. S'exécute dans la page.
function inspecter(plein) {
  const fautes = []; const vu = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.opacity !== '0'; }; const nom = (e) => `${e.className || e.tagName} « ${(e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').slice(0, 30)} »`;
  if (document.documentElement.scrollWidth > innerWidth + 1) fautes.push(`la page déborde en largeur : ${document.documentElement.scrollWidth} > ${innerWidth}`);
  const haut = document.querySelector('.feuille') || document; const boutons = [...haut.querySelectorAll('button, a.bouton')].filter(vu);
  for (const b of boutons) { const r = b.getBoundingClientRect(); if (Math.min(r.width, r.height) < 39.5) fautes.push(`trop petit pour un pouce : ${nom(b)} ${Math.round(r.width)}×${Math.round(r.height)}`); const l = [...b.querySelectorAll('b, strong, small, span')].filter((e) => vu(e) && !e.closest('.ok, .allure > .carte')).map((e) => e.getBoundingClientRect()); if (l.some((q) => q.left < r.left + 2 || q.right > r.right - 2)) fautes.push(`texte trop large : ${nom(b)}`); if (r.left < -1 || r.right > innerWidth + 1) fautes.push(`hors de l’écran : ${nom(b)}`); }
  for (const e of haut.querySelectorAll('small, p, b, span, h1, h2, h3, dt')) if (vu(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12) fautes.push(`texte minuscule : ${nom(e)}`);
  if (plein) { // la course tient dans l'écran, sans défiler
    const zones = ['.barre', '.profil', '.scene-piste', '.tableau'].map((c) => [c, document.querySelector(c).getBoundingClientRect()]); for (const [c, r] of zones) if (r.top < -1 || r.left < -1 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1) fautes.push(`${c} sort de l’écran : ${JSON.stringify(r)}`);
    zones.forEach(([a, r], i) => zones.slice(i + 1).forEach(([b, q]) => { if (r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1) fautes.push(`${a} et ${b} se chevauchent`); }));
    const piste = document.querySelector('.scene-piste').getBoundingClientRect(); if (piste.height < 155) fautes.push(`la piste n’a que ${Math.round(piste.height)} px de haut`); const t = document.querySelector('.tableau'); if (t.scrollHeight > t.clientHeight + 1) fautes.push(`le tableau de bord déborde : ${t.scrollHeight} > ${t.clientHeight}`);
    for (const b of [...document.querySelectorAll('.tableau button')].filter(vu)) { const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!b.contains(e)) fautes.push(`bouton recouvert : ${nom(b)}`); }
    const moi = document.querySelector('.voiture.moi .auto')?.getBoundingClientRect(); if (moi && (moi.top < piste.top || moi.bottom > piste.bottom)) fautes.push('ma voiture n’est pas visible');
  }
  return fautes;
}

const SCENES = {
  choix: course({ col: 'galibier', pos: [10, 13, 6, 12], etat: { tour: 12, imprevus: cartes({ 6: 'brouillard', 7: 'moutons', 8: 'mecano', 4: 'station' }), raccourcis: { t5: true } } }),
  nuit: course({ col: 'turini', pos: [13, 15, 17, 11], etat: { vus: { t8: true }, imprevus: cartes({ 8: 'rochers' }), raccourcis: {} }, pilotes: { moi: { pneus: 2, essence: 2, turbos: 0, risque: 20 } } }),
  duel: course({ col: 'galibier', pos: [9, 10, 13, 5], etat: { phase: 'duel', duels: [{ lieu: 5, fort: 'moi', autre: 'f1' }] } }),
  stand: course({ col: 'tourmalet', pos: [31, 33, 30, 28], pilotes: { moi: { stand: true, pneus: 0 } } }),
  arrivee: course({ col: 'galibier', pos: [36, 38, 33, 39], etat: { imprevus: {}, raccourcis: {} } }),
  podium: course({ col: 'galibier', pos: [41, 38, 41, 30], etat: { phase: 'podium', tour: 15 }, pilotes: { moi: { fini: 15 }, f2: { fini: 15 } } })
};
test('en solo, chaque écran à chaque taille', async (t) => {
  const T = await dresser(t, { sansBase: true, vues: 'tailles' }); const file = Object.entries(TAILLES); const fautes = [];
  await Promise.all([1, 2, 3].map(async () => { for (;;) {
    if (!file.length) return; const [taille, [width, height]] = file.shift(); const x = await T.tel(taille, { viewport: { width, height }, deviceScaleFactor: 1 }); const p = x.page; const voir = async (nom, plein) => { for (const f of await p.evaluate(`(${inspecter})(${!!plein})`)) fautes.push(`${taille}, ${nom} : ${f}`); await T.photo(x, `${taille}-${nom}`); };
    await voir('accueil'); if (!(await p.evaluate(() => [...document.querySelectorAll('.accueil .bouton')].every((b) => b.getBoundingClientRect().bottom <= innerHeight + 1)))) fautes.push(`${taille} : il faut défiler pour voir les trois boutons de l’accueil`); await x.bouton('Toutes les règles').click(); await p.waitForSelector('.feuille'); await voir('regles'); await p.keyboard.press('Escape'); await x.bouton('Rejoindre').click(); await voir('code'); await p.goBack(); await x.bouton('Solo').click(); await voir('solo'); await x.bouton('Choisir ma voiture').click(); await p.waitForSelector('.garage'); await attendre(350); await voir('garage');
    // Tout en bas du catalogue, la voiture choisie et ses notes se voient toujours, comme le bouton pour partir.
    await p.locator('.catalogue button').last().click(); await attendre(350); await voir('garage-en-bas'); for (const c of ['.vitrine .auto', '.vitrine h2', '.notes', '.pied .bouton']) { const b = await p.locator(c).boundingBox(); if (b.y < -1 || b.y + b.height > height + 1) fautes.push(`${taille} : ${c} hors de vue en bas du catalogue`); }
    for (const [nom, s] of Object.entries(SCENES)) { await p.evaluate((v) => { localStorage.setItem('touge-course', v); }, JSON.stringify(s())); await p.goto(T.url + '#solo'); await p.reload(); await p.waitForSelector(nom === 'podium' ? '.podium' : '.course .tableau'); await attendre(250); if (nom !== 'podium') await voir(nom, true); else await voir(nom); }
    await x.contexte.close();
  } })); assert.deepEqual(fautes, []); assert.deepEqual(T.erreurs(), []);
});
test('à six, le paddock et la course à chaque taille', async (t) => {
  const T = await dresser(t, { vues: 'tailles-a-six' }); const { code, hote: lea } = await T.partie(['Léa', 'Tom']); const s = await T.salle(code); const noms = ['Maximilien-Luc', 'Wwwwwwwwwwwwww', 'Zoé', 'Papi'];
  const plus = Object.fromEntries(noms.map((nom, i) => ['jaaaaaa' + i, { nom, couleur: 2 + i, voiture: ['quenotte', 'poneys', 'mustang', 'zuffen'][i], arrivee: Date.now() + i }])); const prises = new Set(Object.values(s.joueurs).map((j) => j.couleur)); const libres = [0, 1, 2, 3, 4, 5].filter((c) => !prises.has(c)); Object.values(plus).forEach((j, i) => { j.couleur = libres[i]; });
  await T.base.ecrire(`touge/salles/${code}/joueurs`, { ...s.joueurs, ...plus }); await T.base.ecrire(`touge/salles/${code}/presence`, { ...s.presence, ...Object.fromEntries(Object.keys(plus).map((k) => [k, { c: { x: true } }])) }); await jusqua(async () => (await lea.page.locator('.pilotes li').count()) === 6, 'six pilotes'); const fautes = [];
  const tour = async (nom, plein) => { for (const [taille, [width, height]] of Object.entries(TAILLES)) { await lea.page.setViewportSize({ width, height }); await attendre(350); for (const f of await lea.page.evaluate(`(${inspecter})(${!!plein})`)) fautes.push(`${taille}, ${nom} : ${f}`); await T.photo(lea, `${taille}-${nom}`); } };
  await tour('paddock'); await lea.page.getByRole('button', { name: 'Agrandir le QR code' }).click(); await tour('inviter'); await lea.page.keyboard.press('Escape'); await lea.bouton('Au départ').click(); await lea.ecran('course'); await T.placer(code, { Léa: { pos: 9 } }, { intro: 0, duree: 600000, raccourcis: { t5: true } }); await lea.page.waitForSelector('button.raccourci'); await tour('raccourci', true); await lea.jouer('Normal'); await tour('attente', true); assert.match(await lea.page.locator('.info').innerText(), /On attend/); assert.deepEqual(fautes, []); assert.deepEqual(T.erreurs(), []);
});

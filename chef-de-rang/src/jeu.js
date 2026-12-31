// Les règles du jeu (voir REGLES.md), sans écran ni réseau. Chaque coup est une fonction : l'état d'avant → l'état d'après, ou null si le coup est interdit.
//
//   etat = {
//     phase,                    salon | marche | sens | service | choix | podium
//     partie, manche, coup,     compteurs ; `coup` avance à chaque action : deux téléphones ne peuvent pas jouer le même coup
//     table: [id],              les joueurs, dans le sens des aiguilles d'une montre
//     chef,                     le chef de rang de la manche
//     sens, ordre: [id], tour,  le sens choisi, l'ordre de service (gardé jusqu'au choix suivant), et où on en est
//     court,                    vrai si le marché n'a pas pu être rempli : la partie s'arrête à la fin de cette manche
//     marche, pioche, defausse: [ingrédient],
//     menus: { jour | gourmand | degustation: { pioche: [menu], defausse: [menu] } },
//     places: { id: { menu, garde: [ingrédient], points, servis } },
//     coups: [{ j, c, m?, u?, p? }],   la manche en cours : qui a pris quoi, servi quel menu, avec quelles cartes, et à qui va le pourboire
//     reste                     la carte défaussée à la fin de la manche
//   }
import CARTES from '../cartes.json' with { type: 'json' };

export const MIN_JOUEURS = 3;
export const MAX_JOUEURS = 10;
export const BUT = 20; // points à atteindre pour que la partie s'arrête
export const POURBOIRE = 1;
export const ABSENCE = 10000; // un téléphone coupé depuis moins longtemps est encore attendu (page rechargée, réseau qui saute)

export const FAMILLES = {
  F: { un: 'Fruit', des: 'Fruits' }, L: { un: 'Légume', des: 'Légumes' }, P: { un: 'Laitier', des: 'Laitiers' }, S: { un: 'Sucrerie', des: 'Sucreries' }, B: { un: 'Boisson', des: 'Boissons' }
};
export const ORDRE_FAMILLES = Object.keys(FAMILLES);
export const NIVEAUX = {
  jour: { nom: 'Menu du jour', points: 4, suivant: 'gourmand' }, gourmand: { nom: 'Menu gourmand', points: 6, suivant: 'degustation' }, degustation: { nom: 'Menu de dégustation', points: 8, suivant: 'degustation' }
};
export const INGREDIENTS = Object.fromEntries(CARTES.ingredients.map((c) => [c.id, c]));
export const MENUS = Object.fromEntries(CARTES.menus.map((c) => [c.id, c]));
export const familleDe = (id) => INGREDIENTS[id].famille;
export const pointsDe = (menu) => NIVEAUX[MENUS[menu].niveau].points;

// ---------- Hasard ----------
export const alea = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
export function melanger(liste, hasard = alea) {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}

// ---------- Mise en place ----------
// `jeune` : le plus jeune joueur, premier chef de rang.
export function nouvellePartie(joueurs, jeune, partie, horloge, hasard = alea) {
  if (joueurs.length < MIN_JOUEURS || joueurs.length > MAX_JOUEURS || !joueurs.includes(jeune)) return null;
  const paquet = (niveau) => ({ pioche: melanger(CARTES.menus.filter((m) => m.niveau === niveau).map((m) => m.id), hasard), defausse: [] });
  const menus = { jour: paquet('jour'), gourmand: paquet('gourmand'), degustation: paquet('degustation') };
  const places = Object.fromEntries(joueurs.map((id) => [id, { menu: menus.jour.pioche.shift(), garde: [], points: 0, servis: 0 }]));
  return {
    phase: 'marche', partie, manche: 1, coup: 1, debut: horloge, table: [...joueurs], chef: jeune, sens: null, ordre: [], tour: 0, court: false,
    marche: [], pioche: melanger(Object.keys(INGREDIENTS), hasard), defausse: [], menus, places, coups: [], reste: null
  };
}

const avancer = (e, plus, horloge) => ({ ...e, ...plus, coup: e.coup + 1, debut: horloge });

// ---------- Phase 1 : le marché ----------
// N+1 cartes, révélées une par une. Dès que la pioche est vide, la défausse mélangée la remplace. Les deux vides : le marché reste incomplet.
export function reveler(e, horloge, hasard = alea) {
  if (e.phase !== 'marche') return null;
  let pioche = [...e.pioche]; let defausse = [...e.defausse]; const marche = [];
  const reconstituer = () => { if (!pioche.length && defausse.length) { pioche = melanger(defausse, hasard); defausse = []; } };
  reconstituer(); while (marche.length < e.table.length + 1 && pioche.length) { marche.push(pioche.shift()); reconstituer(); }
  return avancer(e, { phase: 'sens', marche, pioche, defausse, court: marche.length < e.table.length + 1, coups: [], reste: null }, horloge);
}

// ---------- Phase 2 : le sens du service ----------
// Le chef de rang est toujours servi en premier ; `table` est rangée dans le sens des aiguilles d'une montre.
export function ordreDeService(table, chef, sens) {
  const n = table.length; const i = table.indexOf(chef); const pas = sens === 'horaire' ? 1 : n - 1;
  return table.map((_, k) => table[(i + k * pas) % n]);
}
export function choisirSens(e, sens, horloge) {
  if (e.phase !== 'sens' || !['horaire', 'antihoraire'].includes(sens)) return null;
  const f = avancer(e, { phase: 'service', sens, ordre: ordreDeService(e.table, e.chef, sens), tour: 0 }, horloge);
  return f.marche.length ? f : finDeManche(f);
}

// ---------- Phase 3 : le service ----------
// Qui doit agir maintenant.
export const attendu = (e) => (e.phase === 'marche' || e.phase === 'sens' ? e.chef : e.phase === 'service' || e.phase === 'choix' ? e.ordre[e.tour] : null);
export function prendre(e, id, carte, horloge, hasard = alea) {
  if (e.phase !== 'service' || attendu(e) !== id || !e.marche.includes(carte)) return null;
  const place = { ...e.places[id], garde: [...e.places[id].garde, carte] };
  const f = avancer(e, { marche: e.marche.filter((c) => c !== carte), places: { ...e.places, [id]: place }, coups: [...e.coups, { j: id, c: carte }] }, horloge);
  // Le menu se vérifie ici, une seule fois par manche : un joueur ne peut donc servir qu'une fois.
  if (!estComplet(place.menu, place.garde)) return suite(f);
  return aLeChoix(place.menu, place.garde) ? { ...f, phase: 'choix' } : servir(f, id, cartesPossibles(place.menu, place.garde), hasard);
}

// ---------- Phase 4 : les menus servis ----------
export const compter = (cartes) => cartes.reduce((n, c) => { const f = familleDe(c); return { ...n, [f]: (n[f] || 0) + 1 }; }, {});
export function estComplet(menu, garde) { const n = compter(garde); return Object.entries(MENUS[menu].familles).every(([f, x]) => (n[f] || 0) >= x); }
// Les cartes du garde-manger qui peuvent entrer dans le menu, et s'il y en a plus que nécessaire.
export const cartesPossibles = (menu, garde) => garde.filter((c) => familleDe(c) in MENUS[menu].familles);
export const tailleMenu = (menu) => Object.values(MENUS[menu].familles).reduce((a, b) => a + b, 0);
export const aLeChoix = (menu, garde) => cartesPossibles(menu, garde).length > tailleMenu(menu);
// Ces cartes composent-elles exactement le menu ?
export function compositionJuste(menu, garde, cartes) {
  return new Set(cartes).size === cartes.length && cartes.every((c) => garde.includes(c)) && cartes.length === tailleMenu(menu) && estComplet(menu, cartes);
}
export function choisirCartes(e, id, cartes, horloge, hasard = alea) {
  if (e.phase !== 'choix' || attendu(e) !== id || !compositionJuste(e.places[id].menu, e.places[id].garde, cartes)) return null;
  return servir(avancer(e, { phase: 'service' }, horloge), id, cartes, hasard);
}
function servir(e, id, cartes, hasard) {
  const place = e.places[id]; const { niveau } = MENUS[place.menu]; const suivant = NIVEAUX[niveau].suivant;
  // Le menu servi va dans la défausse de son paquet, puis le nouveau se pioche dans le paquet du niveau suivant.
  const menus = { ...e.menus, [niveau]: { ...e.menus[niveau], defausse: [...e.menus[niveau].defausse, place.menu] } };
  let { pioche, defausse } = menus[suivant]; if (!pioche.length) { pioche = melanger(defausse, hasard); defausse = []; }
  menus[suivant] = { pioche: pioche.slice(1), defausse };
  const places = { ...e.places, [id]: { menu: pioche[0], garde: place.garde.filter((c) => !cartes.includes(c)), points: place.points + pointsDe(place.menu), servis: place.servis + 1 } };
  const pourboire = id !== e.chef; if (pourboire) places[e.chef] = { ...places[e.chef], points: places[e.chef].points + POURBOIRE };
  const dernier = { ...e.coups[e.coups.length - 1], m: place.menu, u: cartes, ...(pourboire && { p: e.chef }) };
  return suite({ ...e, menus, places, defausse: [...e.defausse, ...cartes], coups: [...e.coups.slice(0, -1), dernier] });
}

// Au suivant ; ou fin de la manche quand tout le monde est servi, ou que le marché incomplet est vide.
const suite = (e) => { const tour = e.tour + 1; return tour < e.ordre.length && e.marche.length ? { ...e, phase: 'service', tour } : finDeManche(e); };
function finDeManche(e) {
  const f = { ...e, tour: 0, marche: [], defausse: [...e.defausse, ...e.marche], reste: e.marche[0] || null };
  if (e.court || Object.values(e.places).some((p) => p.points >= BUT)) return { ...f, phase: 'podium' };
  return { ...f, phase: 'marche', manche: e.manche + 1, chef: e.table[(e.table.indexOf(e.chef) + 1) % e.table.length] };
}

// ---------- Fin de partie ----------
// À égalité au plus haut score, l'emporte celui qui a pris sa carte en premier à la dernière manche. Plus bas, les ex æquo partagent leur rang.
export function classement(e) {
  const tour = (id) => { const i = e.ordre.indexOf(id); return i < 0 ? e.ordre.length + e.table.indexOf(id) : i; };
  const l = e.table.map((id) => ({ id, ...e.places[id] })).sort((a, b) => b.points - a.points || tour(a.id) - tour(b.id));
  l.forEach((j, i) => { j.rang = i === 0 ? 1 : i > 1 && l[i - 1].points === j.points ? l[i - 1].rang : i + 1; });
  return l;
}
export const departage = (l) => l.length > 1 && l[0].points === l[1].points;

// ---------- Absents ----------
// Jouer le coup de quelqu'un qui n'est plus là : la première carte utile à son menu, sinon la première du marché.
export function jouerPour(e, horloge, hasard = alea) {
  const id = attendu(e); if (!id) return null; if (e.phase === 'marche') return reveler(e, horloge, hasard); if (e.phase === 'sens') return choisirSens(e, 'horaire', horloge);
  const { menu, garde } = e.places[id]; const besoin = { ...MENUS[menu].familles };
  if (e.phase === 'choix') return choisirCartes(e, id, garde.filter((c) => besoin[familleDe(c)]-- > 0), horloge, hasard);
  const a = compter(garde); return prendre(e, id, e.marche.find((c) => (a[familleDe(c)] || 0) < (besoin[familleDe(c)] || 0)) || e.marche[0], horloge, hasard);
}
// Entre deux manches, les places des joueurs partis se libèrent : leurs cartes vont aux défausses. À moins de trois, la partie s'arrête.
export function liberer(e, partis, horloge) {
  const sortants = e.table.filter((id) => partis.includes(id)); if (e.phase !== 'marche' || !sortants.length) return null;
  const table = e.table.filter((id) => !partis.includes(id)); if (!table.length) return retourSalon(e, horloge); const places = { ...e.places }; const menus = { ...e.menus }; let defausse = e.defausse;
  for (const id of sortants) { const { menu, garde } = places[id]; const { niveau } = MENUS[menu]; menus[niveau] = { ...menus[niveau], defausse: [...menus[niveau].defausse, menu] }; defausse = [...defausse, ...garde]; delete places[id]; }
  const chef = ordreDeService(e.table, e.chef, 'horaire').find((id) => table.includes(id)) || null; // le rôle passe au suivant encore assis
  return avancer(e, { phase: table.length < MIN_JOUEURS ? 'podium' : 'marche', table, places, menus, defausse, chef, ordre: e.ordre.filter((id) => table.includes(id)) }, horloge);
}

// ---------- La salle ----------
export const listeJoueurs = (salle) => Object.entries(salle?.joueurs || {}).map(([id, j]) => ({ id, ...j })).sort((a, b) => a.arrivee - b.arrivee || (a.id < b.id ? -1 : 1));
export const actifs = (salle) => listeJoueurs(salle).filter((j) => !j.parti);
export function estPresent(salle, id, t) {
  const p = salle?.presence?.[id] || {}; const j = salle?.joueurs?.[id];
  return !!j && (!!p.c || t - Math.max(p.vu || 0, j.arrivee || 0) < ABSENCE);
}
export const presents = (salle, t) => actifs(salle).filter((j) => estPresent(salle, j.id, t));
// L'hôte est le premier arrivé parmi les présents : si son téléphone lâche, le suivant prend le relais ; s'il revient, il retrouve sa place.
export const hote = (salle, t) => (presents(salle, t)[0] || actifs(salle)[0])?.id;

// Ce que la partie doit faire toute seule : libérer les places vides entre deux manches, et jouer pour ceux qui ont quitté la salle.
export function suivante(salle, horloge, hasard = alea) {
  const e = salle.etat; if (!e.places || e.phase === 'podium') return null;
  const partis = e.table.filter((id) => !salle.joueurs?.[id] || salle.joueurs[id].parti); if (!partis.length) return null;
  return liberer(e, partis, horloge) || (partis.includes(attendu(e)) ? jouerPour(e, horloge, hasard) : null);
}

// ---------- L'état, tel qu'il est rangé dans la base ----------
// La base oublie les listes vides et les null : chaque liste de cartes y est un petit texte (« I01 I02 »), relu ici.
const texte = (l) => (l.length ? l.join(' ') : null); const liste = (s) => (s ? s.split(' ') : []);
export function ranger(e) {
  if (!e.places) return e;
  return {
    ...e, court: e.court || null, table: texte(e.table), ordre: texte(e.ordre), marche: texte(e.marche), pioche: texte(e.pioche), defausse: texte(e.defausse),
    menus: Object.fromEntries(Object.entries(e.menus).map(([n, m]) => [n, { pioche: texte(m.pioche), defausse: texte(m.defausse) }])),
    places: Object.fromEntries(Object.entries(e.places).map(([id, p]) => [id, { ...p, garde: texte(p.garde) }])),
    coups: Object.fromEntries(e.coups.map((c, i) => ['c' + i, { ...c, u: c.u ? texte(c.u) : null }]))
  };
}
export function relire(e) {
  if (!e?.places) return e;
  return {
    ...e, court: !!e.court, sens: e.sens || null, reste: e.reste || null, table: liste(e.table), ordre: liste(e.ordre), marche: liste(e.marche), pioche: liste(e.pioche), defausse: liste(e.defausse),
    menus: Object.fromEntries(Object.keys(NIVEAUX).map((n) => [n, { pioche: liste(e.menus?.[n]?.pioche), defausse: liste(e.menus?.[n]?.defausse) }])),
    places: Object.fromEntries(Object.entries(e.places).map(([id, p]) => [id, { ...p, garde: liste(p.garde) }])),
    coups: Object.keys(e.coups || {}).sort((a, b) => a.slice(1) - b.slice(1)).map((k) => { const { u, ...c } = e.coups[k]; return u ? { ...c, u: liste(u) } : c; })
  };
}
export const retourSalon = (e, horloge) => ({ phase: 'salon', partie: e.partie, manche: 0, coup: 0, debut: horloge });

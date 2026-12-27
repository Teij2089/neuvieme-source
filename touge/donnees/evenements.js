// LES IMPRÉVUS : les cartes posées au hasard sur le parcours au début de chaque course.
// La carte agit sur la voiture qui s'arrête sur le tronçon à la fin de son tour (une seule fois, en y arrivant).
//
// Pour ajouter un imprévu, copier une ligne et changer :
//   id     : un mot sans accent ni espace, unique
//   nom    : le titre de la carte (18 lettres au plus)
//   court  : l'effet en un ou deux mots, affiché sur le bouton de l'allure qui y mène (13 lettres au plus)
//   texte  : l'effet en une phrase, affiché quand la carte se déclenche
//   icone  : un dessin de src/icones.js
//   effet  : ce qui arrive (un ou plusieurs) :
//              avance  : cases gagnées (+) ou perdues (-) ; un tronçon fait 2 cases
//              pneus   : crans de pneus gagnés (+) ou perdus (-)
//              essence : crans d'essence gagnés (+) ou perdus (-)
//              turbos  : turbos gagnés
//              risque  : au tour suivant, chances sur 100 de sortir de la route en plus, même en Normal
//              limite  : au tour suivant, allure la plus rapide permise ('prudent' ou 'normal')
//   si     : 'attaque' = la carte n'agit que sur une voiture arrivée en Attaque (facultatif)
//   bon    : true = bonne surprise. Les mauvaises ne touchent pas une voiture qui arrive en Prudent (facultatif)
//   poids  : plus il est grand, plus la carte sort souvent (1 si absent)

export const EVENEMENTS = [
  { id: 'verglas', nom: 'Verglas', court: 'Ça glisse', texte: 'Au prochain tour, 20 % de risque en plus, même en Normal.', icone: 'flocon', effet: { risque: 20 }, poids: 3 },
  { id: 'brouillard', nom: 'Brouillard', court: 'Pas d’Attaque', texte: 'Pas d’Attaque au prochain tour.', icone: 'brouillard', effet: { limite: 'normal' }, poids: 2 },
  { id: 'radar', nom: 'Radar', court: 'Recule', texte: 'Flashé en Attaque : recule d’un tronçon.', icone: 'radar', effet: { avance: -2 }, si: 'attaque', poids: 2 },
  { id: 'camion', nom: 'Camion en face', court: 'Recule', texte: 'Gros coup de frein : recule d’un tronçon.', icone: 'camion', effet: { avance: -2 }, poids: 3 },
  { id: 'gravier', nom: 'Gravier', court: 'Pneus −4', texte: 'Les pneus perdent 4 crans.', icone: 'gravier', effet: { pneus: -4 }, poids: 3 },
  { id: 'moutons', nom: 'Troupeau', court: 'Prudent forcé', texte: 'Des moutons sur la route : Prudent au prochain tour.', icone: 'mouton', effet: { limite: 'prudent' }, poids: 2 },
  { id: 'detour', nom: 'Travaux', court: 'Essence −4', texte: 'Moteur au ralenti : l’essence perd 4 crans.', icone: 'cone', effet: { essence: -4 }, poids: 2 },
  { id: 'rochers', nom: 'Chute de pierres', court: 'Recule', texte: 'La route est barrée : recule d’un tronçon.', icone: 'rochers', effet: { avance: -2 }, poids: 1 },
  { id: 'public', nom: 'Public en folie', court: 'Turbo +1', texte: 'La foule te pousse : un turbo de plus.', icone: 'turbo', effet: { turbos: 1 }, bon: true, poids: 2 },
  { id: 'vent', nom: 'Vent dans le dos', court: 'Avance', texte: 'Le vent te porte : avance d’un tronçon.', icone: 'vent', effet: { avance: 2 }, bon: true, poids: 2 },
  { id: 'mecano', nom: 'Mécano', court: 'Pneus +4', texte: 'Un coup de main au bord de la route : 4 crans de pneus.', icone: 'cle', effet: { pneus: 4 }, bon: true, poids: 1 },
  { id: 'station', nom: 'Station-service', court: 'Essence +4', texte: 'Un petit plein : 4 crans d’essence.', icone: 'pompe', effet: { essence: 4 }, bon: true, poids: 1 }
];

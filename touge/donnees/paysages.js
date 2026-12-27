// LES PAYSAGES : les couleurs et l'horizon de chaque col. Un col choisit le sien par son nom (`paysage`, dans cols.js) ; plusieurs cols peuvent partager le même.
//
//   ciel      : la couleur tout en haut, puis au ras des montagnes
//   brume     : la couleur où les lointains se fondent
//   plans     : les montagnes de l'horizon, de la plus lointaine à la plus proche. Pour chacune :
//                 crete : la ligne de crête, en points [x, h], dans un cadre de 400 de large sur 100 de haut. Elle commence en montant et finit en descendant, à la même hauteur : en course, elle se répète sans fin autour de la montagne
//                 clair : sa couleur face au soleil            ombre : l'autre face
//                 neige : la hauteur au-dessus de laquelle elle est blanche (facultatif)
//   pente     : la couleur du sol, du bas du col au sommet, en autant d'étapes qu'on veut
//   genre     : les arbres, 'sapin' ou 'erable'                feuillage : leurs couleurs, [clair, sombre], tirées au hasard
//   arbres    : jusqu'où ils poussent (0 : jamais, 1 : jusqu'en haut)
//   neige     : à partir d'où il y a des plaques de neige sur la pente (1 : jamais)
//   terre     : la couleur de la poussière que les voitures ramassent
//   nuit      : true si c'est un paysage de nuit : le texte du haut de l'écran passe en blanc, la lune se lève

export const PAYSAGES = {
  // Des pâturages, des sapins, un grand ciel.
  alpage: {
    ciel: ['#7fb6e2', '#d9eaf4'], brume: '#dfeaf0', pente: ['#93bd6e', '#a5c67c', '#b5cc8a'], genre: 'sapin', feuillage: [['#4f8a5b', '#356b4a'], ['#5a9562', '#3d734d']], terre: '#8a6f4d', arbres: 1, neige: 1,
    plans: [
      { clair: '#bccfe0', ombre: '#9db6cd', neige: 62, crete: [[0, 50], [26, 66], [52, 55], [92, 88], [120, 66], [146, 76], [186, 52], [226, 80], [258, 60], [302, 94], [340, 62], [368, 74], [400, 50]] },
      { clair: '#9dbcb4', ombre: '#7fa49d', crete: [[0, 34], [44, 58], [88, 36], [136, 54], [178, 32], [236, 52], [282, 34], [338, 60], [400, 34]] },
      { clair: '#8db884', ombre: '#73a171', crete: [[0, 26], [58, 38], [118, 22], [196, 36], [262, 20], [326, 36], [400, 26]] }
    ]
  },
  // Les grands cols des Alpes : l'herbe s'arrête, puis le caillou, puis la neige.
  alpes: {
    ciel: ['#5f9fd8', '#cfe3f1'], brume: '#d9e6ef', pente: ['#8fb76b', '#a8b877', '#b9ae8c', '#b3ada3', '#c9cacb'], genre: 'sapin', feuillage: [['#48805a', '#2f6146'], ['#4f8a5b', '#356b4a']], terre: '#b8ad9c', arbres: 0.5, neige: 0.62,
    plans: [
      { clair: '#c3d3e3', ombre: '#93aac4', neige: 46, crete: [[0, 58], [18, 76], [34, 62], [62, 98], [80, 74], [96, 82], [128, 56], [156, 90], [172, 78], [190, 94], [226, 58], [252, 78], [268, 66], [300, 100], [322, 72], [344, 84], [400, 58]] },
      { clair: '#a7b9c4', ombre: '#7d95a6', neige: 60, crete: [[0, 40], [38, 66], [62, 46], [104, 70], [140, 40], [198, 62], [232, 42], [276, 68], [316, 38], [358, 60], [400, 40]] },
      { clair: '#8fa992', ombre: '#728f7a', crete: [[0, 30], [50, 42], [108, 24], [176, 40], [250, 22], [318, 40], [400, 30]] }
    ]
  },
  // Les Pyrénées : des bosses vertes, de grandes dalles grises, un observatoire tout en haut d'un pic.
  pyrenees: {
    ciel: ['#6aa3cf', '#d7e5ec'], brume: '#dde7e9', pente: ['#7fae66', '#93b36f', '#a7b283', '#aba896'], genre: 'sapin', feuillage: [['#3f7852', '#2a5a41'], ['#4a855a', '#336648']], terre: '#8d7f6a', arbres: 0.62, neige: 1,
    plans: [
      { clair: '#b4c6d2', ombre: '#8ea6b7', neige: 78, crete: [[0, 48], [40, 70], [70, 58], [112, 82], [150, 54], [190, 66], [232, 60], [284, 96], [330, 58], [364, 72], [400, 48]] },
      { clair: '#93b09c', ombre: '#759685', crete: [[0, 36], [56, 60], [104, 40], [160, 56], [214, 34], [270, 54], [330, 36], [372, 52], [400, 36]] },
      { clair: '#7da772', ombre: '#668f62', crete: [[0, 28], [70, 40], [140, 22], [220, 38], [300, 22], [360, 36], [400, 28]] }
    ]
  },
  // Une nuit de rallye dans les sapins.
  nuit: {
    ciel: ['#0e1430', '#33457a'], brume: '#2c3a63', pente: ['#3f6250', '#46695a', '#51706a'], genre: 'sapin', feuillage: [['#2f5747', '#1f4037'], ['#35604c', '#25493d']], terre: '#6b5a45', arbres: 1, neige: 1, nuit: true,
    plans: [
      { clair: '#3d4f82', ombre: '#2e3d69', neige: 80, crete: [[0, 50], [40, 72], [78, 52], [124, 86], [160, 58], [204, 74], [246, 50], [296, 90], [334, 60], [366, 72], [400, 50]] },
      { clair: '#2d3d68', ombre: '#222f54', crete: [[0, 36], [50, 58], [96, 38], [150, 56], [206, 34], [262, 54], [312, 36], [360, 58], [400, 36]] },
      { clair: '#243454', ombre: '#1b2843', crete: [[0, 26], [64, 40], [130, 22], [204, 38], [276, 20], [340, 38], [400, 26]] }
    ]
  },
  // Le Japon en automne : les érables rougissent, un vieux volcan au fond.
  automne: {
    ciel: ['#86b4d6', '#f3e3d0'], brume: '#f0e4d6', pente: ['#9fae62', '#b0ab65', '#bba568', '#b79a66'], genre: 'erable', feuillage: [['#e2603a', '#b83f2c'], ['#eb9a34', '#c8742a'], ['#d8472f', '#a52f29'], ['#6f9a55', '#527a45']], terre: '#9a6b42', arbres: 1, neige: 1,
    plans: [
      { clair: '#b3bfd4', ombre: '#8f9fbc', neige: 74, crete: [[0, 42], [70, 50], [136, 60], [176, 82], [196, 94], [212, 94], [234, 80], [280, 58], [340, 48], [400, 42]] },
      { clair: '#c3a58e', ombre: '#a5866f', crete: [[0, 38], [46, 54], [94, 36], [150, 48], [208, 32], [264, 50], [316, 36], [366, 56], [400, 38]] },
      { clair: '#bd9462', ombre: '#9d774d', crete: [[0, 28], [62, 38], [128, 22], [202, 36], [272, 20], [336, 36], [400, 28]] }
    ]
  }
};
export const paysageDe = (col) => PAYSAGES[col?.paysage] || PAYSAGES.alpage;

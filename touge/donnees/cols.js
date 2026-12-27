// LES COLS, du plus facile au plus dur. L'ordre de la liste est celui où ils se débloquent.
//
// Pour ajouter un col, copier un bloc et changer :
//   id         : un mot sans accent ni espace, unique (il sert à retenir les records : ne plus le changer ensuite)
//   nom        : le nom affiché
//   lieu       : une ligne pour situer le col
//   victoires  : nombre de courses à gagner, en tout, pour le débloquer (0 = ouvert à tous)
//   paysage    : son décor, choisi dans paysages.js (les montagnes de l'horizon, la couleur de la pente, les arbres)
//   trace      : le parcours, du départ à l'arrivée. Une lettre par tronçon, de 18 à 24. Les espaces ne comptent pas.
//                  D ligne droite   T tunnel   C courbe   S virages   E épingle
//   nuit       : du tronçon numéro … au tronçon numéro … : on y roule aux phares, les imprévus restent cachés (null = jamais)
//   imprevus   : nombre de cartes posées au hasard sur le parcours
//   raccourcis : nombre de raccourcis, posés au hasard eux aussi
// Les noms sont ceux de vrais cols, les tracés sont inventés.

export const COLS = [
  { id: 'marmottes', nom: 'Col des Marmottes', lieu: 'Pour apprendre', victoires: 0, paysage: 'alpage',
    trace: 'D C D S D C E D T C D S D C E D C D', nuit: null, imprevus: 5, raccourcis: 1 },
  { id: 'galibier', nom: 'Col du Galibier', lieu: 'Alpes, 2 642 m', victoires: 1, paysage: 'alpes',
    trace: 'D C S D E C D T C D S E D C D S C E D C', nuit: [15, 18], imprevus: 7, raccourcis: 2 },
  { id: 'iseran', nom: 'Col de l’Iseran', lieu: 'Alpes, 2 764 m', victoires: 2, paysage: 'alpes',
    trace: 'D D C E S D T T D C E D S D C D E D D S C', nuit: [7, 12], imprevus: 7, raccourcis: 2 },
  { id: 'tourmalet', nom: 'Col du Tourmalet', lieu: 'Pyrénées, 2 115 m', victoires: 3, paysage: 'pyrenees',
    trace: 'D C E D C S D E C T T S C D E C D S E D C D', nuit: [16, 22], imprevus: 8, raccourcis: 2 },
  { id: 'turini', nom: 'Col de Turini', lieu: 'Alpes, tout de nuit', victoires: 4, paysage: 'nuit',
    trace: 'D S C E D C S D E C T D S C E D S E C D S E D', nuit: [1, 23], imprevus: 9, raccourcis: 2 },
  { id: 'irohazaka', nom: 'Irohazaka', lieu: 'Japon, tout en épingles', victoires: 5, paysage: 'automne',
    trace: 'D E C D E E S D T E C E D S E C D E E S D E C D', nuit: [9, 17], imprevus: 9, raccourcis: 2 }
];

// LES COLS, du plus facile au plus dur. L'ordre de la liste est celui où ils se débloquent.
//
// Un col, c'est une montagne et une seule route, qui s'enroule autour d'elle du pied jusqu'au sommet. La course la monte, puis la redescend.
// On ne décrit donc que la montée : les tronçons de la descente sont les mêmes, en sens inverse.
//
// Pour ajouter un col, copier un bloc et changer :
//   id         : un mot de 11 lettres au plus, sans accent, ni espace, ni chiffre, unique (il sert à retenir les records : ne plus le changer ensuite)
//   nom        : le nom affiché
//   lieu       : une ligne pour situer le col
//   victoires  : nombre de courses à gagner, en tout, pour le débloquer (0 = ouvert à tous)
//   paysage    : son décor, choisi dans paysages.js (les montagnes de l'horizon, la couleur de la pente, les arbres)
//   trace      : la route, du pied au sommet. Une lettre par tronçon, de 9 à 12 (la course en fait le double). Les espaces ne comptent pas.
//                  D ligne droite   T tunnel   C courbe   S virages   E épingle
//                Le premier est une ligne droite, celui du départ ; le dernier mène au demi-tour du sommet, il ne peut pas être un tunnel.
//   noms       : les endroits connus du col : le numéro du tronçon sur la route (1 au pied), puis son nom, 24 lettres au plus. Chaque épingle a le sien. Le nom s'affiche quand on y arrive ; un panneau et du public l'attendent au bord de la route
//   reserve    : (facultatif) des noms prêts pour les prochaines épingles, si la route s'allonge. Le jeu ne les montre pas
//   nuit       : du tronçon numéro … au tronçon numéro … de la route : on y roule aux phares, les imprévus restent cachés (null = jamais)
//   imprevus   : nombre de cartes posées au hasard sur la route
//   raccourcis : nombre de raccourcis, posés au hasard eux aussi
//   meteo      : le temps qu'il peut y faire pendant la course, choisi dans evenements.js (METEOS)
// Les noms des cols sont ceux de vrais cols ; les tracés et les noms des virages sont inventés.

export const COLS = [
  { id: 'marmottes', nom: 'Col des Marmottes', lieu: 'Pour apprendre', victoires: 0, paysage: 'alpage',
    trace: 'D C D S E D T C D', noms: { 5: 'Épingle du Pâtre', 8: 'Courbe des Terriers' }, reserve: ['Épingle de la Sieste'], nuit: null, imprevus: 3, raccourcis: 1, meteo: ['averse'] },
  { id: 'galibier', nom: 'Col du Galibier', lieu: 'Alpes, 2 642 m', victoires: 1, paysage: 'alpes',
    trace: 'D C E D S T D E C D', noms: { 3: 'Épingle du Télégraphe', 5: 'Lacets du Berger', 8: 'Lacet des Neiges' }, reserve: ['Épingle du Sommet'], nuit: [8, 10], imprevus: 4, raccourcis: 1, meteo: ['averse', 'neige'] },
  { id: 'iseran', nom: 'Col de l’Iseran', lieu: 'Alpes, 2 764 m', victoires: 2, paysage: 'alpes',
    trace: 'D D C E T T S D E C D', noms: { 4: 'Épingle du Glacier', 7: 'Gorge aux Loups', 9: 'Virage du Silence' }, reserve: ['Épingle des Nuages'], nuit: [4, 7], imprevus: 4, raccourcis: 1, meteo: ['neige', 'averse'] },
  { id: 'tourmalet', nom: 'Col du Tourmalet', lieu: 'Pyrénées, 2 115 m', victoires: 3, paysage: 'pyrenees',
    trace: 'D C E S D E T D S E C', noms: { 3: 'Épingle du Pic du Midi', 6: 'Lacet des Bergers', 10: 'Épingle de la Mongie' }, reserve: ['Coude des Étoiles'], nuit: [8, 11], imprevus: 5, raccourcis: 1, meteo: ['averse', 'neige'] },
  { id: 'turini', nom: 'Col de Turini', lieu: 'Alpes, tout de nuit', victoires: 4, paysage: 'nuit',
    trace: 'D S C E D S E T C E D S', noms: { 4: 'Épingle de la Nuit', 7: 'Lacet des Phares', 10: 'Épingle des Spectateurs' }, reserve: ['Virage des Fumigènes', 'Épingle du Petit Matin'], nuit: [1, 12], imprevus: 5, raccourcis: 1, meteo: ['neige', 'averse'] },
  { id: 'irohazaka', nom: 'Irohazaka', lieu: 'Japon, tout en épingles', victoires: 5, paysage: 'automne',
    trace: 'D E C E S E T E C E D E', noms: { 2: 'Épingle du Bambou', 4: 'Épingle des Érables', 6: 'Coude du Torii', 8: 'Épingle du Thé Vert', 10: 'Épingle des Singes', 12: 'Lacet du Dragon' }, reserve: ['Épingle du Soleil Levant', 'Épingle des Mille Feuilles'], nuit: [5, 9], imprevus: 5, raccourcis: 1, meteo: ['averse'] }
];

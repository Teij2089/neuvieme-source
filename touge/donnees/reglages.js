// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  LE TABLEAU DE BORD : tous les chiffres qui font l'équilibre du jeu.     ║
// ║  Changer un nombre ici suffit, puis `npm run equilibre` montre l'effet,  ║
// ║  `npm test` vérifie que tout tient debout, `npm run build` publie.       ║
// ╚══════════════════════════════════════════════════════════════════════════╝

export const JOUEURS_MIN = 2;
export const JOUEURS_MAX = 6;
export const FANTOMES = 3; // adversaires automatiques d'une course en solo

// ---------- La piste ----------
export const CASES = 2; // cases par tronçon : l'entrée et la sortie. Les voitures avancent de case en case

// ---------- Les allures ----------
// avance  : cases parcourues si tout va bien
// elan    : true = peut avancer d'une case de plus, selon les points de la voiture (voir ELAN)
// pneus, essence : crans consommés dans les jauges
// danger  : true = le danger du tronçon peut faire sortir de la route
// Le Drift ne se tente que dans les épingles (`sur`). risque : ce qu'il ajoute au danger de l'Attaque, en chances sur 100 ; plancher : même la voiture la plus collée à la route ne descend pas plus bas ; turbos : ce que la foule offre à celui qui le réussit.
export const ALLURES = {
  prudent: { nom: 'Prudent', avance: 1, elan: false, pneus: 0, essence: 0, danger: false },
  normal: { nom: 'Normal', avance: 2, elan: true, pneus: 1, essence: 1, danger: false },
  attaque: { nom: 'Attaque', avance: 3, elan: true, pneus: 3, essence: 2, danger: true },
  drift: { nom: 'Drift', avance: 4, elan: true, pneus: 4, essence: 2, danger: true, sur: 'epingle', risque: 15, plancher: 50, turbos: 1 }
};

// ---------- Les types de tronçons ----------
// La lettre sert à dessiner les cols (voir cols.js).
// risque : chances sur 100 de sortir de la route en Attaque, pour une voiture de Tenue de route moyenne (3)
// lance  : true = on y prend de la vitesse : le turbo y vaut plus, et c'est l'Accélération qui compte (ailleurs, le Freinage)
export const TRONCONS = {
  D: { cle: 'droite', nom: 'Ligne droite', risque: 10, lance: true },
  T: { cle: 'tunnel', nom: 'Tunnel', risque: 15, lance: true },
  C: { cle: 'courbe', nom: 'Courbe', risque: 25 },
  S: { cle: 'virages', nom: 'Virages', risque: 35 },
  E: { cle: 'epingle', nom: 'Épingle', risque: 45 }
};

// ---------- Ce que valent les points d'une voiture (notes de 1 à 5) ----------
// L'élan : les chances sur 100 d'avancer d'une case de plus, en Normal et en Attaque.
// C'est l'Accélération qui compte en ligne droite et en tunnel, le Freinage partout ailleurs (freiner tard, c'est aller plus vite dans les virages).
export const ELAN = 10; // chaque point donne 10 % de chances
export const TENUE = 5; // chaque point de Tenue de route au-dessus de 3 retire 5 % de risque ; en dessous, il les ajoute
export const RISQUE_MIN = 5; // une Attaque n'est jamais tout à fait sûre
export const RISQUE_MAX = 90;

// ---------- Les deux choix d'avant le départ ----------
// Les pneus. usure : crans de pneus en plus (ou en moins) pour une allure ; risque : chances sur 100 de sortir de la route en Attaque, en plus ou en moins ; bande : la couleur peinte sur le flanc du pneu.
// Le réglage. points : ce qu'il ajoute aux points de la voiture, pour la course ; icone : un dessin de src/icones.js.
// nom, texte : le bouton du garage, et ce qu'il change en 32 lettres au plus. lettre : une seule, différente dans chaque liste ; elle voyage avec le nom de la voiture, ne plus la changer ensuite.
export const GOMMES = {
  tendre: { lettre: 't', bande: '#e5352c', nom: 'Tendres', texte: 'Ils collent, mais s’usent vite', usure: { attaque: 1, drift: 1 }, risque: -8 },
  dure: { lettre: 'd', bande: '#ffffff', nom: 'Durs', texte: 'Ils durent, mais collent moins', usure: { attaque: -1, drift: -1 }, risque: 7 }
};
export const REGLAGES = {
  vitesse: { lettre: 'v', icone: 'droite', nom: 'Vitesse de pointe', texte: 'Plus vite en ligne droite', points: { acceleration: 1 } },
  tenue: { lettre: 'r', icone: 'virages', nom: 'Tenue de route', texte: 'Plus sûre dans les virages', points: { tenue: 1 } }
};

// ---------- La météo (les averses et la neige sont décrites dans evenements.js) ----------
// chances : chances sur 100 qu'il pleuve ou qu'il neige pendant une course ; debut : à quel tour, au plus tôt et au plus tard
export const METEO = { chances: 70, debut: [3, 9] };

// ---------- Les jauges ----------
export const PNEUS = 10; // crans d'une jauge pleine
export const ESSENCE = 12;

// ---------- Les coups de pouce ----------
export const TURBOS = 2; // par course
export const TURBOS_MAX = 3; // on peut en gagner un en chemin
export const BONUS_TURBO = 1; // cases de plus avec le turbo…
export const BONUS_TURBO_LANCE = 2; // … et en ligne droite ou en tunnel
// Le raccourci se prend à la place d'une allure. tronçons gagnés s'il réussit, chances de s'y perdre (le tour est perdu), crans consommés.
export const RACCOURCI = { nom: 'Raccourci', troncons: 2, perdu: 1 / 3, pneus: 1, essence: 1 };
export const DUEL_RECUL = 1; // TRONÇONS perdus par le perdant d'un duel

// ---------- Le mode police ----------
// Un pilote est la police, les autres sont les fuyards. Elle les rattrape en finissant un tour sur leur tronçon, ou plus loin qu'eux.
// avance : cases d'avance des fuyards au départ, selon leur nombre (un seul, deux, trois…) ; elan : chances sur 100 d'avancer d'une case de plus, en plus de celles de la voiture de police.
export const POLICE = { avance: [7, 6, 6, 6, 6], elan: 20 };

// ---------- Le rythme, en secondes ----------
export const TEMPS_CHOIX = 40; // pour choisir son allure ; ensuite la voiture roule en Normal
export const TEMPS_DUEL = 15; // pour choisir son côté ; ensuite le hasard décide

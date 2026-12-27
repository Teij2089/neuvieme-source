// LE CATALOGUE : toutes les voitures du garage, rangées par pays.
//
// Pour ajouter une voiture, copier une ligne et changer :
//   id           : un mot de 10 lettres au plus, sans accent ni espace, unique (il est gardé dans les parties en cours : ne plus le changer ensuite)
//   marque       : une marque INVENTÉE (jamais un nom réel)
//   modele       : un modèle inventé lui aussi, 15 lettres au plus. Le chercher sur Internet avec le mot « voiture » : beaucoup de jolis noms sont déjà pris
//   pays         : une clé de PAYS, ci-dessous
//   esprit       : la voiture en quelques mots, 34 lettres au plus
//   acceleration : de 1 à 5. Plus vite en ligne droite et en tunnel
//   tenue        : de 1 à 5. Moins de sorties de route
//   freinage     : de 1 à 5. Plus vite dans les courbes, les virages et les épingles
//   silhouette   : (facultatif) le dessin à utiliser, une clé de silhouettes.js. Sans cette ligne, c'est le dessin qui porte l'id de la voiture
//
// La somme des trois notes doit faire 9 : c'est ce qui rend toutes les voitures aussi fortes les unes que les autres.
// `npm test` le vérifie, `npm run equilibre` montre les chances de gagner de chacune.

export const PAYS = { japon: 'Japon', allemagne: 'Allemagne', france: 'France', italie: 'Italie', angleterre: 'Angleterre', suede: 'Suède', amerique: 'Amérique' };
export const POINTS = 9;

export const VOITURES = [
  { id: 'tanuki', marque: 'Yatota', modele: 'Tanuki 1600', pays: 'japon', esprit: 'Petite, légère, reine de la glisse', acceleration: 2, tenue: 5, freinage: 2 },
  { id: 'soupape', marque: 'Yatota', modele: 'Soupape', pays: 'japon', esprit: 'Le grand aileron des années 90', acceleration: 5, tenue: 2, freinage: 2 },
  { id: 'kaiju', marque: 'Nissaka', modele: 'Kaiju GT', pays: 'japon', esprit: 'Le monstre aux quatre feux ronds', acceleration: 4, tenue: 4, freinage: 1 },
  { id: 'kitsune', marque: 'Nissaka', modele: 'Kitsune S', pays: 'japon', esprit: 'Rusée, elle adore les travers', acceleration: 3, tenue: 4, freinage: 2 },
  { id: 'toupie', marque: 'Mizuda', modele: 'Toupie R', pays: 'japon', esprit: 'Toute en rondeurs, moteur rotatif', acceleration: 4, tenue: 3, freinage: 2 },
  { id: 'mochi', marque: 'Mizuda', modele: 'Mochi', pays: 'japon', esprit: 'Le petit cabriolet qui sourit', acceleration: 1, tenue: 4, freinage: 4 },
  { id: 'improviza', marque: 'Sumaru', modele: 'Improviza', pays: 'japon', esprit: 'Reine de rallye aux jantes dorées', acceleration: 3, tenue: 5, freinage: 1 },
  { id: 'lanceur', marque: 'Mitsubachi', modele: 'Lanceur 6', pays: 'japon', esprit: 'Une berline sage devenue fusée', acceleration: 5, tenue: 3, freinage: 1 },
  { id: 'civette', marque: 'Hanada', modele: 'Civette R', pays: 'japon', esprit: 'La citadine qui hurle en montant', acceleration: 3, tenue: 2, freinage: 4 },
  { id: 'wasabi', marque: 'Suzume', modele: 'Wasabi 660', pays: 'japon', esprit: 'Petite boîte carrée, mais ça pique', acceleration: 1, tenue: 3, freinage: 5 },

  { id: 'zuffen', marque: 'Zuffen', modele: '119 Carré', pays: 'allemagne', esprit: 'Yeux ronds et moteur dans le dos', acceleration: 4, tenue: 1, freinage: 4 },
  { id: 'drei', marque: 'Bavar', modele: 'Drei Sport', pays: 'allemagne', esprit: 'La berline carrée, bonne partout', acceleration: 3, tenue: 3, freinage: 3 },
  { id: 'notaire', marque: 'Sterngart', modele: 'Notaire 16', pays: 'allemagne', esprit: 'La berline de papa, plus l’aileron', acceleration: 2, tenue: 3, freinage: 4 },
  { id: 'quatuor', marque: 'Ingol', modele: 'Quatuor', pays: 'allemagne', esprit: 'Le break pressé, chien compris', acceleration: 4, tenue: 2, freinage: 3 },
  { id: 'petanque', marque: 'Wolken', modele: 'Pétanque GT', pays: 'allemagne', esprit: 'La compacte au liseré rouge', acceleration: 2, tenue: 4, freinage: 3 },
  { id: 'bestiole', marque: 'Wolken', modele: 'Bestiole', pays: 'allemagne', esprit: 'Ronde, increvable, adorée', acceleration: 2, tenue: 2, freinage: 5 },

  { id: 'dahu', marque: 'Alpage', modele: 'Dahu', pays: 'france', esprit: 'Basse comme une luge, née ici', acceleration: 1, tenue: 5, freinage: 3 },
  { id: 'cinqo', marque: 'Renard', modele: 'Cinqo Turbo', pays: 'france', esprit: 'Hanches énormes, turbo énorme', acceleration: 5, tenue: 1, freinage: 3 },
  { id: 'quenotte', marque: 'Lionceau', modele: 'Quenotte GT', pays: 'france', esprit: 'La petite qui mord les virages', acceleration: 3, tenue: 4, freinage: 2 },
  { id: 'poneys', marque: 'Citron', modele: 'Deux-Poneys', pays: 'france', esprit: 'Elle penche, mais elle passe', acceleration: 1, tenue: 4, freinage: 4 },

  { id: 'martello', marque: 'Lancetta', modele: 'Martello', pays: 'italie', esprit: 'Compacte carrée, reine des rallyes', acceleration: 4, tenue: 4, freinage: 1 },
  { id: 'ravioli', marque: 'Pasta', modele: 'Ravioli', pays: 'italie', esprit: 'Un pot de yaourt plein de courage', acceleration: 1, tenue: 3, freinage: 5 },
  { id: 'cuppa', marque: 'Mimi', modele: 'Cuppa S', pays: 'angleterre', esprit: 'Un kart avec un toit blanc', acceleration: 2, tenue: 5, freinage: 2 },
  { id: 'rainette', marque: 'Nénuphar', modele: 'Rainette', pays: 'angleterre', esprit: 'Presque rien, donc très vite', acceleration: 2, tenue: 4, freinage: 3 },
  { id: 'brique', marque: 'Björn', modele: 'Brique Turbo', pays: 'suede', esprit: 'Tracée à la règle, solide', acceleration: 3, tenue: 1, freinage: 5 },
  { id: 'mustard', marque: 'Fjord', modele: 'Mustard V8', pays: 'amerique', esprit: 'Long capot, gros bruit, tout droit', acceleration: 5, tenue: 1, freinage: 3 },

  // LES ANCIENNES (années 60-70) : légères et vives, leurs points forts sont réels.
  { id: 'vespera', marque: 'Vespera', modele: 'Sprint 1300', pays: 'italie', esprit: 'Légère comme une plume, vive', acceleration: 2, tenue: 4, freinage: 3 },
  { id: 'felina', marque: 'Felina', modele: 'Type F', pays: 'angleterre', esprit: 'Long capot, sourire de chat', acceleration: 4, tenue: 2, freinage: 3 },
  { id: 'pfeil', marque: 'Silber', modele: 'Pfeil 1600', pays: 'allemagne', esprit: 'Petit bijou poli comme un miroir', acceleration: 3, tenue: 3, freinage: 3 },
  { id: 'bleuette', marque: 'Bleuette', modele: 'Rallye 12', pays: 'france', esprit: 'La petite bleue des rallyes', acceleration: 3, tenue: 4, freinage: 2 },
  { id: 'zora', marque: 'Hinode', modele: 'Zora 240', pays: 'japon', esprit: 'Le coupé soleil levant des 70', acceleration: 4, tenue: 3, freinage: 2 },

  // LES JAPONAISES CULTES (années 90) : turbos, travers et phares qui se lèvent.
  { id: 'glisse', marque: 'Nissaka', modele: 'Glisse 180', pays: 'japon', esprit: 'Née pour traverser les épingles', acceleration: 3, tenue: 4, freinage: 2 },
  { id: 'milieu', marque: 'Yatota', modele: 'Milieu R', pays: 'japon', esprit: 'Moteur dans le dos, kart géant', acceleration: 3, tenue: 3, freinage: 3 },
  { id: 'senshi', marque: 'Hanada', modele: 'Senshi X', pays: 'japon', esprit: 'La supercar qui se conduit facile', acceleration: 4, tenue: 4, freinage: 1 },
  { id: 'trio', marque: 'Mitsubachi', modele: 'Trio 3000', pays: 'japon', esprit: 'Grosse, lourde, mais tout colle', acceleration: 4, tenue: 3, freinage: 2 },
  { id: 'celka', marque: 'Yatota', modele: 'Celka GT', pays: 'japon', esprit: 'Championne de rallye des années 90', acceleration: 3, tenue: 5, freinage: 1 },
  { id: 'cappu', marque: 'Suzume', modele: 'Cappu 660', pays: 'japon', esprit: 'Un expresso sur roues, toit ouvert', acceleration: 2, tenue: 4, freinage: 3 },

  // LES EUROPÉENNES (années 80-90) : petites bombes et grandes gueules.
  { id: 'mdrei', marque: 'Bavar', modele: 'M-Drei', pays: 'allemagne', esprit: 'Aileron fier, reine des circuits', acceleration: 3, tenue: 4, freinage: 2 },
  { id: 'clia', marque: 'Renard', modele: 'Clia Or', pays: 'france', esprit: 'Jantes dorées, cœur de championne', acceleration: 3, tenue: 3, freinage: 3 },
  { id: 'fauve', marque: 'Torino', modele: 'Coupé Fauve', pays: 'italie', esprit: 'Dessinée au couteau, turbo devant', acceleration: 4, tenue: 2, freinage: 3 },
  { id: 'foudre', marque: 'Nénuphar', modele: 'Foudre V8', pays: 'angleterre', esprit: 'La sportive en fibre et en éclairs', acceleration: 5, tenue: 2, freinage: 2 },
  { id: 'gripen', marque: 'Gripen', modele: 'Aero 900', pays: 'suede', esprit: 'Le turbo venu du froid, capot long', acceleration: 4, tenue: 2, freinage: 3 },

  // LES 4x4 ET PICK-UPS DE MONTAGNE : lents en ligne droite, mais rien ne les arrête.
  { id: 'montagnard', marque: 'Yatota', modele: 'Montagnard', pays: 'japon', esprit: 'Il grimpe partout, même sans route', acceleration: 1, tenue: 5, freinage: 3 },
  { id: 'baroudeur', marque: 'Farwest', modele: 'Baroudeur', pays: 'amerique', esprit: 'Toit ouvert, boue bienvenue', acceleration: 2, tenue: 5, freinage: 2 },
  { id: 'gardien', marque: 'Moorland', modele: 'Gardien 110', pays: 'angleterre', esprit: 'Le vieux gardien des cols', acceleration: 1, tenue: 4, freinage: 4 },
  { id: 'tonnerre', marque: 'Mustard', modele: 'Tonnerre XL', pays: 'amerique', esprit: 'Énorme, mais il saute les bosses', acceleration: 2, tenue: 4, freinage: 3 },

  // LES ÉLECTRIQUES : départs canon, mais lourdes dans les épingles.
  { id: 'silence', marque: 'Volta', modele: 'Silence S', pays: 'amerique', esprit: 'Zéro bruit, départ de fusée', acceleration: 5, tenue: 2, freinage: 2 },
  { id: 'voltige', marque: 'Zuffen', modele: 'Voltige Turbo', pays: 'allemagne', esprit: 'La fusée électrique des autobahns', acceleration: 5, tenue: 3, freinage: 1 },
  { id: 'eclair', marque: 'Alpage', modele: 'Éclair R5', pays: 'france', esprit: 'Petite fusée électrique des cols', acceleration: 5, tenue: 2, freinage: 2 }
];

// LA VOITURE MYSTÈRE : cachée au garage tant que son pilote n'a pas gagné sur tous les cols. Plus forte que les autres (MYSTERE_POINTS au lieu de POINTS) : c'est la récompense. Les fantômes ne la prennent jamais.
export const MYSTERE_POINTS = 12;
export const MYSTERE = { id: 'yokai', marque: 'Kumo', modele: 'Yokaï Zéro', pays: 'japon', esprit: 'On dit qu’elle roule toute seule', acceleration: 5, tenue: 4, freinage: 3, mystere: true };

// CE QUE CERTAINES ONT DE PARTICULIER. On y met l'id de la voiture.
export const ESCAMOTABLES = ['glisse', 'milieu', 'senshi', 'trio']; // leurs phares se lèvent la nuit et dans les tunnels, et se rabattent ensuite : pour l'œil seulement
export const TOUT_TERRAIN = ['montagnard', 'baroudeur', 'gardien', 'tonnerre']; // le gravier et la neige ne leur font rien (voir `toutTerrain` dans evenements.js)

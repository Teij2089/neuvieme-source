// LE CATALOGUE : toutes les voitures du garage, rangées par pays.
//
// Pour ajouter une voiture, copier une ligne et changer :
//   id           : un mot sans accent ni espace, unique (il est gardé dans les parties en cours : ne plus le changer ensuite)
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
  { id: 'mustard', marque: 'Fjord', modele: 'Mustard V8', pays: 'amerique', esprit: 'Long capot, gros bruit, tout droit', acceleration: 5, tenue: 1, freinage: 3 }
];

// Configuration web du projet Firebase « liste-courses-867a9 », la même que celle des autres applis du projet.
// Ces clés ne sont pas des mots de passe : toute application web montre les siennes. La protection vient des règles (base/regles.json).
export const CONFIG = {
  apiKey: 'AIzaSyCrqLB6FhRK38giwd6cuojrqZ_-dNsmnOM',
  authDomain: 'liste-courses-867a9.firebaseapp.com',
  projectId: 'liste-courses-867a9',
  storageBucket: 'liste-courses-867a9.firebasestorage.app',
  messagingSenderId: '144664971219',
  appId: '1:144664971219:web:af2af77ae39be39bd59126'
};

// Où vivent les parties à plusieurs (Belgique, europe-west1). Le jeu prend la première base ouverte de la liste, toujours dans cet ordre : tous les téléphones se retrouvent sur la même.
export const BASES = [
  // La base du projet, partagée avec Mot Bidon ! : chacun a son propre chemin et ses propres règles.
  'https://liste-courses-867a9-default-rtdb.europe-west1.firebasedatabase.app',
  // Gardée pour plus tard : une base rien qu'à Touge, qui n'existe pas encore. Le jour où elle est prête, la mettre en premier.
  'https://liste-courses-867a9-touge.europe-west1.firebasedatabase.app'
];

// Tout le jeu vit sous ce chemin. Rien d'autre n'est lu ni écrit.
export const RACINE = 'touge';

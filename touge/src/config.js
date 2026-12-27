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

// La base de Touge : une Realtime Database à part, rien qu'à lui, dans ce même projet (Belgique, europe-west1).
// S'il y en a plusieurs dans la liste, le jeu garde la première qui répond.
export const BASES = ['https://liste-courses-867a9-touge.europe-west1.firebasedatabase.app'];

// Tout le jeu vit sous ce chemin. Rien d'autre n'est lu ni écrit.
export const RACINE = 'touge';

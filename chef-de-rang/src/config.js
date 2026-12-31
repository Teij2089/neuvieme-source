// Configuration web du projet Firebase « liste-courses-867a9 », recopiée du dépôt heure-morte (docs/courses/firebase-config.js).
// Ces clés ne sont pas des mots de passe : toute application web montre les siennes. La protection vient des règles (base/regles.json).
export const CONFIG = {
  apiKey: 'AIzaSyCrqLB6FhRK38giwd6cuojrqZ_-dNsmnOM',
  authDomain: 'liste-courses-867a9.firebaseapp.com',
  projectId: 'liste-courses-867a9',
  storageBucket: 'liste-courses-867a9.firebasestorage.app',
  messagingSenderId: '144664971219',
  appId: '1:144664971219:web:af2af77ae39be39bd59126'
};

// Cette configuration ne donne pas l'adresse de la Realtime Database : les applis familiales utilisent Firestore, une autre base du même projet.
// L'adresse dépend de la région choisie à la création. Le jeu essaie les régions qui existent et garde celle qui répond.
const NOM = 'https://liste-courses-867a9-default-rtdb';
export const BASES = [`${NOM}.europe-west1.firebasedatabase.app`, `${NOM}.firebaseio.com`, `${NOM}.asia-southeast1.firebasedatabase.app`];

// Tout le jeu vit sous ce chemin. Rien d'autre n'est lu ni écrit.
export const RACINE = 'chefderang';

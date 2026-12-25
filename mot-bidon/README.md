# Mot Bidon !

Le jeu de soirée des définitions inventées, en version téléphone. Un mot qui n'existe pas s'affiche, chacun invente sa définition, et tout le monde essaie de retrouver la vraie. De 3 à 10 joueurs, dans la même pièce, chacun sur son téléphone. Gratuit, sans compte.

**Jouer : https://teij2089.github.io/neuvieme-source/mot-bidon/**

1. Un joueur touche « Créer une partie », choisit un pseudo et une couleur. Il reçoit un code de 4 lettres et un QR code.
2. Les autres scannent le QR code avec l'appareil photo, ou tapent le code sur la page du jeu.
3. À trois joueurs ou plus, l'hôte touche « Lancer la partie ».

## Avant la toute première partie : brancher la base (une seule fois)

Le jeu utilise une **Realtime Database** du projet Firebase `liste-courses-867a9`. Les applis familiales de ce projet utilisent une autre base, Firestore : leurs données et leurs règles ne sont pas concernées par ce qui suit.

1. **Créer la base.** Dans la [console Firebase](https://console.firebase.google.com/project/liste-courses-867a9/database), ouvrir « Realtime Database », puis « Créer une base de données ». Emplacement : Belgique (`europe-west1`). Mode : verrouillé.
2. **Publier les règles.** Onglet « Règles » : tout remplacer par le contenu de [`base/regles.json`](base/regles.json), puis « Publier ». Si une Realtime Database existait déjà avec d'autres règles, n'ajouter que le bloc `"motbidon": { … }` à côté des règles existantes.

Pour vérifier, toucher « Créer une partie » dans le jeu : si un code de salle s'affiche, tout est branché. Sinon, le jeu dit laquelle des deux étapes manque.

Aucune adresse n'est à recopier : le jeu essaie les trois régions possibles de Firebase et garde celle qui répond. La formule gratuite suffit : elle accepte 100 téléphones connectés à la fois.

## Les règles du jeu

- **Écriture** : 45, 60 ou 90 secondes, au choix de l'hôte, pour une définition de 12 mots au plus.
- **Vote** : les définitions des joueurs et l'officielle s'affichent mélangées, sans nom. Chacun désigne la vraie, puis la plus drôle, jamais la sienne.
- **Points** : +2 pour avoir trouvé l'officielle, +1 par vote reçu sur sa définition, +1 pour l'auteur de la plus drôle.
- **Manche éclair** : une par partie, tirée au sort, jamais la première ni la dernière. 30 secondes pour écrire.
- **Manche finale** : tous les points comptent double.
- **Fin** : podium, titres, image à partager, et revanche en un tap avec de nouveaux mots.

Les cas particuliers :

| Situation | Ce que fait le jeu |
|---|---|
| Le chrono se termine, une définition est écrite mais pas envoyée | Elle part toute seule si elle fait 12 mots ou moins |
| Rien d'écrit, ou plus de 12 mots | Le joueur passe la manche : ni vote, ni points |
| Une seule définition, ou aucune | Pas de vote, on va droit à la révélation |
| Une définition recopie l'officielle mot pour mot | Elle est refusée |
| Égalité pour la plus drôle | Chaque auteur marque son point |
| L'officielle est élue la plus drôle | Personne ne marque ce point |
| Un joueur ne vote pas | Le vote se ferme au bout de deux minutes ; l'hôte peut le clore après 30 secondes |
| Un téléphone se coupe | On l'attend 10 secondes, puis la partie continue ; il reprend sa place et ses points en revenant |
| L'hôte disparaît | Le joueur arrivé juste après prend le relais, jusqu'à son retour |
| Un joueur arrive en retard | Il peut entrer en pleine partie avec le code |

Une salle est supprimée quand le dernier joueur la quitte, une demi-heure après le podium, ou après deux heures sans activité. Si plus aucun téléphone n'est là pour le faire, c'est la création de la salle suivante qui efface les salles périmées.

## Changer les cartes

Les 40 cartes sont dans [`cartes.json`](cartes.json). Après une modification :

```bash
npm run build
```

Un identifiant de carte s'écrit `M` suivi de deux chiffres (les règles de la base le vérifient). Le test « les 40 cartes » compare le paquet à l'original : l'adapter si le changement est voulu.

## Travailler sur le jeu

Tout se passe dans ce dossier, qui a ses propres dépendances :

```bash
cd mot-bidon
```

```bash
npm install
```

| Commande | Effet |
|---|---|
| `npm run build` | Construit le site publié dans `docs/mot-bidon/` |
| `npm start` | Joue sur l'ordinateur avec une base locale ; ouvrir l'adresse affichée dans plusieurs onglets, un par joueur |
| `npm run test:rapide` | Teste les règles du jeu et celles de la base, en quelques secondes |
| `npm test` | Teste tout, avec des parties complètes sur des téléphones simulés, en deux minutes environ |

`npm start` et les tests ont besoin de Java 11 ou plus, pour l'émulateur officiel de Firebase, téléchargé au premier lancement. `npm test` a aussi besoin de Playwright et de son navigateur (`npm i --no-save playwright && npx playwright install chromium`). Aucun test ne touche à la vraie base.

| Dossier | Contenu |
|---|---|
| `src/jeu.js`, `src/titres.js`, `src/textes.js` | Les règles, les points et les titres, sans écran ni réseau |
| `src/base.js`, `src/partie.js` | Le temps réel, et ce qui fait avancer la partie |
| `src/*.jsx`, `src/style.css` | Les écrans |
| `base/regles.json` | Les règles de sécurité de la base |
| `outils/`, `tests/` | Le jeu en local, les icônes, les tests |

Aucun téléphone n'est le serveur. L'avancement de la partie tient dans un petit bloc de la base ; quand il est temps de passer à la suite, le premier téléphone qui l'écrit l'emporte. Chacun recalcule les points à partir des définitions et des votes.

## Attention : reconstruire le jeu d'enquête efface ce dossier publié

`npm run build` et `npm test`, lancés **à la racine du dépôt**, vident `docs/` et n'y gardent que les enquêtes et la 3D : `docs/mot-bidon/` disparaît. Deux solutions :

- relancer `npm run build` dans `mot-bidon/` juste après ;
- ou, une fois pour toutes, écrire `const APART = ['3d', 'mot-bidon'];` dans `src/build/build.mjs`.

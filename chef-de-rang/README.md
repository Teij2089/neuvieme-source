# Le Chef de Rang

À chacun son menu. On se sert dans l'ordre… ou presque. Un jeu de soirée de 3 à 10 joueurs, dès 8 ans, 20 à 40 minutes, chacun sur son téléphone.

**Jouer : https://teij2089.github.io/neuvieme-source/chef-de-rang/**

1. Chaque joueur entre une fois le code d'accès du jeu sur son téléphone.
2. Un joueur touche « Créer une partie » et reçoit un code de salle de 4 lettres et un QR code. Les autres tapent le code ou scannent le QR code.
3. L'hôte désigne le plus jeune, qui sera le premier chef de rang, puis touche « Lancer la partie ».

Les règles et les listes de cartes validées sont dans [`REGLES.md`](REGLES.md).

## Avant la toute première partie : publier les règles de la base (une seule fois)

Le jeu partage la Realtime Database du projet Firebase `liste-courses-867a9` avec Mot Bidon, Touge et Le Verdict. Il n'écrit que sous `chefderang/`. Tant que ce chemin n'est pas autorisé, « Créer une partie » affiche « Le jeu n'est pas encore branché ».

1. Ouvrir la [console Firebase](https://console.firebase.google.com/project/liste-courses-867a9/database), « Realtime Database », onglet « Règles ».
2. Tout remplacer par le contenu de [`base/regles-completes.json`](base/regles-completes.json), qui réunit les règles des quatre jeux (Le Verdict compris), puis « Publier ».

Si la console contient un autre bloc que `motbidon`, `touge`, `chefderang` et `verdict`, ne pas tout remplacer : ajouter seulement le bloc `"chefderang": { … }` de [`base/regles.json`](base/regles.json) à côté des autres.

## Le code d'accès

Même système que les enquêtes du dépôt : le code du jeu ou le code maître débloque le jeu, et le téléphone s'en souvient. Un téléphone où le code maître a déjà été entré pour une enquête est débloqué d'office. Le dépôt ne contient que des empreintes (`acces.json`) ; le code en clair reste dans `access-codes.local.json`, jamais versionné. Pour changer de code : `npm run code -- --nouveau`, puis `npm run build`.

C'est une barrière contre les curieux, pas un coffre-fort. De même, les menus secrets ne s'affichent que sur le téléphone de leur joueur, mais ils sont dans la salle partagée : quelqu'un qui sait fouiller la base pourrait les lire.

## Ce que le jeu décide quand les règles n'en parlent pas

| Situation | Ce que fait le jeu |
|---|---|
| L'ordre autour de la table | C'est l'ordre d'arrivée dans la salle, affiché au salon |
| Égalité ailleurs qu'en tête | Les joueurs partagent le même rang |
| Un téléphone ne répond plus | Après 10 secondes, l'hôte peut jouer ce coup à sa place ou retirer le joueur |
| Un joueur quitte la partie | Son coup de la manche se joue tout seul, puis sa place se libère et ses cartes vont aux défausses |
| Il reste moins de trois joueurs | La partie s'arrête sur le classement |
| Un joueur arrive en retard | Il regarde, et joue la partie suivante |

## Travailler sur le jeu

Tout se passe dans ce dossier, qui a ses propres dépendances (`npm install`).

| Commande | Effet |
|---|---|
| `npm run build` | Construit le site publié dans `docs/chef-de-rang/` |
| `npm start` | Joue sur l'ordinateur avec une base locale ; un onglet par joueur |
| `npm run test:rapide` | Teste les règles du jeu et celles de la base |
| `npm test` | Teste tout, avec des parties sur des téléphones simulés |
| `npm run cartes` | Refait `cartes.json` à partir de `REGLES.md` |
| `npm run regles` | Refait `base/regles-completes.json` à partir des règles des quatre jeux |

`npm start` et les tests ont besoin de Java 11 ou plus, pour l'émulateur officiel de Firebase. `npm test` a aussi besoin de Playwright et de son navigateur. Aucun test ne touche à la vraie base.

| Dossier | Contenu |
|---|---|
| `src/jeu.js` | Les règles, sans écran ni réseau : chaque coup est une fonction |
| `src/base.js`, `src/partie.js` | Le temps réel, et ce que le joueur peut faire |
| `src/acces.js` | Le code d'accès |
| `src/*.jsx`, `src/style.css` | Les écrans |
| `base/` | Les règles de sécurité de la base |

`chef-de-rang` doit rester dans la liste `APART` de `src/build/build.mjs` : sinon, reconstruire le jeu d'enquête effacerait `docs/chef-de-rang/`. Un test le vérifie.

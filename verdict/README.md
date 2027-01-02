# Le Verdict

Accusez n'importe quoi. Plaidez n'importe comment. Et votez ! Un tribunal loufoque de 4 à 10 joueurs, chacun sur son téléphone.

**Jouer : https://teij2089.github.io/neuvieme-source/verdict/**

1. Chaque joueur entre une fois le code d'accès sur son téléphone.
2. Un joueur touche « Créer une partie », choisit le nombre de manches (5 par défaut) et reçoit un code de salle de 4 lettres et un QR code. Les autres tapent le code ou scannent le QR code.
3. À partir de quatre joueurs, l'hôte touche « Ouvrir le premier procès ».

## Une manche

Les rôles tournent d'une place à chaque manche : accusé, juge, procureur, avocat de la défense ; les autres sont témoins. Un sablier limite chaque étape.

| Étape | Qui | Sablier |
|---|---|---|
| L'acte d'accusation | Le juge le lit à voix haute ; les autres ne le voient qu'après | 60 s |
| L'accusation | Le procureur joue un argument parmi trois, puis le plaide | 45 s, puis 60 s |
| Les témoins | Le juge donne la parole ; le témoin présente sa preuve secrète, ou se tait | 40 s par geste |
| La défense | L'avocat joue un argument parmi trois, puis le plaide | 45 s, puis 60 s |
| Le dernier mot | L'accusé choisit une réplique parmi trois | 45 s, puis 60 s |
| Le vote | Tout le monde, accusé compris : coupable ou non coupable | 30 s |
| Le verdict | Le dépouillement et les points | 45 s |

Acquitté : 2 points pour l'accusé et 2 pour l'avocat. Coupable : 2 points pour le procureur. Chaque témoin qui a présenté sa preuve : 1 point, quel que soit le verdict.

Le juge peut crier « Objection ! » deux fois par manche : tous les écrans tremblent, avec trois coups de marteau et une rumeur dans la salle. Le son se coupe dans le menu.

## Avant la toute première partie : publier les règles de la base (une seule fois)

Le jeu partage la Realtime Database du projet Firebase `liste-courses-867a9` avec Mot Bidon, Touge et Le Chef de Rang. Il n'écrit que sous `verdict/`. Tant que ce chemin n'est pas autorisé, « Créer une partie » affiche « Le jeu n'est pas encore branché ».

1. Ouvrir la [console Firebase](https://console.firebase.google.com/project/liste-courses-867a9/database), « Realtime Database », onglet « Règles ».
2. Ajouter le bloc `"verdict": { … }` de [`base/regles.json`](base/regles.json) à côté de `motbidon`, `touge` et `chefderang`, puis « Publier ». Ou tout remplacer par [`chef-de-rang/base/regles-completes.json`](../chef-de-rang/base/regles-completes.json), qui réunit les règles des quatre jeux, si la console ne contient aucun autre bloc.

## Le code d'accès

Le Verdict n'a pas de code à lui. Il s'ouvre avec le code du Chef de Rang ou avec le code maître des enquêtes, et le téléphone s'en souvient. Un téléphone où le code maître a déjà été entré est débloqué d'office. Le dépôt ne contient que des empreintes : `chef-de-rang/acces.json` et `access.json`. Si l'une des deux change, relancer `npm run build` ici aussi.

C'est une barrière contre les curieux, pas un coffre-fort. De même, chaque téléphone ne montre que les cartes de son joueur, mais toutes sont dans la salle partagée : quelqu'un qui sait fouiller la base pourrait les lire.

## Ce que le jeu décide quand la règle n'en parle pas

| Situation | Ce que fait le jeu |
|---|---|
| Égalité au vote | La voix du juge l'emporte. S'il n'a pas voté, le doute profite à l'accusé |
| Quatre joueurs | Il n'y a pas de témoin : on passe de l'accusation à la défense |
| Le sablier est vide | Le jeu avance : il tire une carte au hasard, appelle le témoin suivant, ou compte les votes reçus |
| Un joueur quitte la partie | Son rôle se joue tout seul, puis sa place se libère à la manche suivante. S'il revient avec le même pseudo, il retrouve ses points |
| Un joueur arrive en retard | Il regarde le procès en cours, et joue dès le suivant |
| Il reste moins de quatre joueurs | La partie s'arrête sur le classement à la fin du procès |
| Égalité au classement | Les joueurs partagent leur rang, et la couronne s'ils sont en tête |

## Travailler sur le jeu

Tout se passe dans ce dossier, qui a ses propres dépendances (`npm install`).

| Commande | Effet |
|---|---|
| `npm run build` | Construit le site publié dans `docs/verdict/` |
| `npm start` | Joue sur l'ordinateur avec une base locale ; un onglet par joueur |
| `npm run test:rapide` | Teste les règles du jeu et celles de la base |
| `npm test` | Teste tout, avec des parties sur des téléphones simulés |

`npm start` et les tests ont besoin de Java 11 ou plus, pour l'émulateur officiel de Firebase. `npm test` a aussi besoin de Playwright et de son navigateur. Aucun test ne touche à la vraie base.

| Dossier | Contenu |
|---|---|
| `cartes.json` | Les textes : accusations, arguments (charge et défense), preuves, répliques |
| `src/jeu.js` | Les règles, sans écran ni réseau : chaque coup est une fonction |
| `src/base.js`, `src/partie.js` | Le temps réel, et ce que le joueur peut faire |
| `src/sons.js` | Le marteau et la rumeur, fabriqués par le téléphone |
| `src/*.jsx`, `src/style.css` | Les écrans |
| `base/regles.json` | Les règles de sécurité de la base. Après une modification, lancer `npm run regles` dans `chef-de-rang/` |

`verdict` doit rester dans la liste `APART` de `src/build/build.mjs` : sinon, reconstruire le jeu d'enquête effacerait `docs/verdict/`. Un test le vérifie.

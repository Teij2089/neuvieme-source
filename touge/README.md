# Touge

La course de col au tour par tour, en version téléphone. À chaque tour, chacun choisit en secret son allure : Prudent, Normal ou Attaque. Le premier en haut du col gagne. De 2 à 6 joueurs, chacun sur son téléphone, ou seul contre des pilotes fantômes. Gratuit, sans compte, rien à installer.

Le col se regarde de haut et de biais, en relief : la route grimpe en lacets sur ses murs de pierre, les voitures ont du volume et tournent dans les épingles, les montagnes ferment l'horizon.

**Jouer : https://teij2089.github.io/neuvieme-source/touge/**

1. Un joueur touche « Créer une partie », choisit un pseudo et une voiture. Il reçoit un code de 4 lettres et un QR code.
2. Les autres scannent le QR code avec l'appareil photo, ou touchent « Rejoindre » et tapent le code.
3. À deux joueurs ou plus, l'hôte touche « Au départ ! ».

Le solo marche tout de suite, même sans réseau après une première visite. Le jeu à plusieurs a besoin de sa base de données : voir juste dessous.

## La base de données, à créer une seule fois

Touge a sa propre **Realtime Database**, à part, dans le projet Firebase `liste-courses-867a9` :

```
https://liste-courses-867a9-touge.europe-west1.firebasedatabase.app
```

Elle ne partage rien avec les autres applis du projet ni avec Mot Bidon ! : ni données, ni règles. Tant qu'elle n'existe pas, le jeu affiche « Le multijoueur n'est pas encore branché ».

1. **Passer le projet à la formule Blaze.** Firebase la demande pour avoir [plus d'une Realtime Database par projet](https://firebase.google.com/docs/database/usage/sharding). Il faut enregistrer un moyen de paiement, mais les quotas gratuits restent : 1 Go stocké et environ 10 Go téléchargés par mois ([tarifs](https://firebase.google.com/pricing)). Le jeu en est très loin : une course entière en utilise moins d'un mégaoctet, même à six.
2. **Créer la base.** Dans la [console Firebase](https://console.firebase.google.com/project/liste-courses-867a9/database), ouvrir « Realtime Database », onglet « Données ». Dans le menu déroulant, choisir « Créer une base de données » (« Create new database »). Référence : `liste-courses-867a9-touge`. Emplacement : Belgique (`europe-west1`), il ne se change plus ensuite. Mode : verrouillé.
3. **Publier les règles.** Choisir cette nouvelle base, onglet « Règles » : tout remplacer par le contenu de [`base/regles.json`](base/regles.json), puis « Publier ». Bien vérifier que c'est la base `…-touge` qui est affichée, pas celle de Mot Bidon !.

Pour vérifier, toucher « Créer une partie » dans le jeu : si un code s'affiche, tout est branché. Sinon, l'écran dit si c'est la base ou ses règles qui manquent. Depuis un ordinateur, `npm run essai` joue une vraie course à deux sur cette base, du code au podium.

Si la console impose une autre adresse, la recopier dans `BASES`, en haut de [`src/config.js`](src/config.js), puis lancer `npm run build`.

### Sans passer à Blaze : partager la base de Mot Bidon !

La formule gratuite ne permet qu'une Realtime Database par projet, et c'est celle de Mot Bidon !. Touge peut y vivre sous son propre chemin, `touge/`, sans toucher à `motbidon/`. C'est au propriétaire du projet d'en décider : les deux jeux se partagent alors les 100 connexions simultanées de la formule gratuite.

1. Dans la console, base existante, onglet « Règles » : ajouter le bloc `"touge": { … }` de [`base/regles.json`](base/regles.json) à côté du bloc `"motbidon": { … }`, sans rien changer d'autre, puis « Publier ».
2. Dans [`src/config.js`](src/config.js), ajouter à la liste `BASES` l'adresse de cette base : `https://liste-courses-867a9-default-rtdb.europe-west1.firebasedatabase.app`. Puis lancer `npm run build`.

## Les règles du jeu

Un col compte de 18 à 24 tronçons : lignes droites, tunnels, courbes, virages, épingles. Un tronçon fait deux cases. Tout le monde choisit son allure en même temps, sans voir celle des autres ; puis les choix se révèlent et les voitures avancent ensemble.

| Allure | Avance | Pneus | Essence | Risque |
|---|---|---|---|---|
| Prudent | 1 case | 0 | 0 | Aucun, et les pièges sont évités |
| Normal | 2 cases | −1 | −1 | Aucun, sauf après du verglas |
| Attaque | 3 cases | −3 | −2 | Sortie de route : de 10 % en ligne droite à 45 % en épingle. La voiture reste alors sur place |

- **Les points de la voiture** : 9 en tout, de 1 à 5 par note. Chaque point donne 10 % de chances d'avancer d'une case de plus, en Normal et en Attaque : l'**Accélération** en ligne droite et en tunnel, le **Freinage** partout ailleurs. Chaque point de **Tenue de route** retire 4 % de risque de sortie, et elle départage les duels.
- **Les jauges** : 10 crans de pneus, 12 d'essence. Quand l'une est vide, la voiture passe un tour entier au stand, et tout redevient plein.
- **Le turbo** : 2 par course, à ajouter à une allure. Il vaut 1 case de plus, et 2 en ligne droite ou en tunnel.
- **Les imprévus** : une carte agit sur la voiture qui s'arrête sur son tronçon. Les rouges sont des pièges (verglas, radar, camion en face, gravier, brouillard, troupeau, travaux, chute de pierres), les vertes aident (public en folie, vent dans le dos, mécano, station-service).
- **La nuit** : on roule aux phares. Un imprévu reste caché tant qu'aucune voiture ne s'est arrêtée sur son tronçon.
- **Le duel** : deux voitures finissent le tour sur le même tronçon ? Chacune choisit Intérieur ou Extérieur. Même côté : la meilleure Tenue de route passe. Côtés différents : c'est l'autre. Le perdant recule d'un tronçon.
- **Le raccourci** : proposé sur un ou deux tronçons par col, à la place d'une allure. Il fait gagner 2 tronçons, mais une fois sur trois on se perd et le tour est raté.
- **L'arrivée** : la course finit au tour où une voiture franchit la ligne. La plus avancée gagne ; à égalité, la meilleure Accélération, puis les jauges les mieux remplies.
- **Les cols** : un seul est ouvert au début. Chaque course gagnée, en solo ou à plusieurs, ouvre le suivant.
- **Le contre-la-montre** : en solo, seul sur la route, pour battre son record en nombre de tours.

Les cols débloqués et les records restent dans le téléphone du joueur. Rien de tout cela ne part dans la base.

Les cas particuliers :

| Situation | Ce que fait le jeu |
|---|---|
| Un joueur ne choisit pas son allure en 40 secondes | Sa voiture roule en Normal. En solo, il n'y a pas de limite de temps |
| Un joueur ne choisit pas son côté en 15 secondes | Le hasard choisit |
| Trois voitures ou plus sur le même tronçon | Les duels se jouent à deux, au hasard ; s'il reste une voiture seule, elle regarde |
| Une voiture qui doit passer au stand | Pas de duel pour elle |
| Le perdant d'un duel recule sur un tronçon occupé | Pas de second duel au même tour |
| Deux voitures de même Tenue de route en duel | Celle dont les pneus sont les moins usés a l'avantage |
| Deux voitures franchissent la ligne au même tour | Celle qui est allée le plus loin gagne |
| Un téléphone se coupe | On l'attend 10 secondes, puis sa voiture roule en Normal ; il retrouve sa place en revenant |
| L'hôte disparaît | Le joueur arrivé juste après prend le relais, jusqu'à son retour |
| Un joueur arrive en pleine course | Il regarde, et prend le départ de la suivante |
| Un joueur quitte la course | Sa voiture sort de la piste ; il peut revenir avec le même pseudo |

Une salle est supprimée quand le dernier joueur la quitte, une demi-heure après le podium, ou après deux heures sans activité. Si plus aucun téléphone n'est là pour le faire, c'est la création de la salle suivante qui efface les salles périmées.

## Ajouter du contenu

Tout le contenu est dans [`donnees/`](donnees), en listes simples, avec le mode d'emploi en haut de chaque fichier. Le moteur du jeu n'a pas à changer. Après chaque ajout :

```bash
npm run test:rapide
```

```bash
npm run build
```

Le premier dit en clair ce qui cloche (une note oubliée, un nom trop long, un nom de vraie marque…), le second publie dans `docs/touge/`.

### Une voiture

Dans [`donnees/voitures.js`](donnees/voitures.js), copier une ligne et la changer :

```js
{ id: 'yuzu', marque: 'Mizuda', modele: 'Yuzu GT', pays: 'japon', esprit: 'Petite, acide et pressée', acceleration: 4, tenue: 2, freinage: 3, silhouette: 'mochi' },
```

- `id` : un mot sans accent ni espace, différent des autres. Ne plus le changer ensuite.
- `marque` et `modele` : des noms **inventés**. Chercher le nom sur Internet avec le mot « voiture » avant de l'adopter : beaucoup sont déjà pris.
- Les trois notes vont de 1 à 5 et leur somme fait **9** : c'est ce qui rend toutes les voitures aussi fortes. `npm run equilibre` montre les chances de gagner de chacune.
- `silhouette` : le dessin à utiliser, ici celui de la Mochi. Sans cette ligne, le jeu cherche un dessin qui porte l'`id` de la voiture dans [`donnees/silhouettes.js`](donnees/silhouettes.js).

Un dessin, c'est le profil de la voiture, en mètres : la caisse, les vitres, les roues, puis ce qui lui donne son caractère (aileron, phares, élargisseurs, bandes…). Le jeu l'étire en largeur et en fait une voiture en volume, visible sous tous les angles, de jour comme de nuit. Pour en créer un, copier celui qui ressemble le plus et déplacer les points ; toutes les possibilités sont décrites en haut du fichier. `npm run voitures` montre chaque voiture de face, de dos et sur la piste.

### Un col

Dans [`donnees/cols.js`](donnees/cols.js), copier un bloc et le changer. L'ordre de la liste est celui où les cols se débloquent :

```js
{ id: 'ventoux', nom: 'Mont Ventoux', lieu: 'Provence, 1 910 m', victoires: 6, paysage: 'alpes',
  trace: 'D C S D E C D T C D S E D C D S C E D C', nuit: [15, 18], imprevus: 7, raccourcis: 2 },
```

- `trace` : une lettre par tronçon, de 18 à 24. `D` ligne droite, `T` tunnel, `C` courbe, `S` virages, `E` épingle.
- `victoires` : le nombre de courses à gagner pour l'ouvrir, plus que le col précédent.
- `paysage` : son décor, `alpage`, `alpes`, `pyrenees`, `nuit` ou `automne`.
- `nuit` : du tronçon numéro … au tronçon numéro …, ou `null`.
- `imprevus` et `raccourcis` : combien le jeu en pose au hasard à chaque course.

La route, ses murs, ses tunnels, les arbres et la neige se dessinent tout seuls à partir de `trace` et de `paysage`.

### Un paysage

[`donnees/paysages.js`](donnees/paysages.js) décrit les décors : le ciel, trois plans de montagnes avec leur ligne de crête, la couleur de la pente du bas jusqu'au sommet, les arbres et jusqu'où ils poussent, la neige. Copier un bloc, lui donner un nom, changer les couleurs et les crêtes, puis mettre ce nom dans le `paysage` d'un col.

### Un imprévu, un pilote fantôme

- [`donnees/evenements.js`](donnees/evenements.js) : une ligne par carte. Un effet peut faire avancer ou reculer, changer les jauges, donner un turbo, ajouter du risque ou limiter l'allure au tour suivant. L'icône se choisit dans [`src/icones.js`](src/icones.js).
- [`donnees/fantomes.js`](donnees/fantomes.js) : les pilotes du mode solo et leurs trois tempéraments (sage, malin, fonceur).

### Les chiffres du jeu

[`donnees/reglages.js`](donnees/reglages.js) rassemble tous les nombres : cases avancées, usure, risque de chaque type de tronçon, turbo, raccourci, chronos. Après un changement, `npm run equilibre` joue des milliers de courses en une minute et montre l'effet : nombre de tours, durée estimée, chances de gagner de chaque voiture, difficulté des fantômes.

## Travailler sur le jeu

Tout se passe dans ce dossier, qui a ses propres dépendances :

```bash
cd touge
```

```bash
npm install
```

| Commande | Effet |
|---|---|
| `npm run build` | Construit le site publié dans `docs/touge/` |
| `npm start` | Joue sur l'ordinateur avec une base locale ; ouvrir l'adresse affichée dans plusieurs onglets, un par joueur |
| `npm run equilibre` | Mesure l'équilibre du jeu, en une minute environ |
| `npm run voitures` | Affiche toutes les voitures sur une page, de face, de dos, de jour et de nuit |
| `npm run test:rapide` | Teste le contenu, les règles du jeu et celles de la base, en quelques secondes |
| `npm test` | Teste tout, avec des courses complètes sur des téléphones simulés, en une à deux minutes |
| `npm run essai` | Joue une vraie course à deux sur la **vraie** base, puis efface sa salle |

`npm start` et les tests ont besoin de Java 11 ou plus, pour l'émulateur officiel de Firebase, téléchargé au premier lancement. `npm test` et `npm run essai` ont aussi besoin de Playwright et de son navigateur (`npm i --no-save playwright && npx playwright install chromium`). `npm run essai` est la seule commande qui touche à la vraie base, et seulement sous `touge/`.

| Dossier | Contenu |
|---|---|
| `donnees/` | Les voitures, les cols, les paysages, les imprévus, les fantômes et tous les chiffres du jeu |
| `src/jeu.js` | Les règles, sans écran ni réseau |
| `src/base.js`, `src/partie.js` | Le temps réel, et ce qui fait avancer la course |
| `src/*.jsx`, `src/style.css` | Les écrans |
| `src/piste.js`, `src/terrain.js` | La route en lacets, puis la montagne autour : pente, murs, tunnels, arbres |
| `src/voiture.js` | Les voitures en volume |
| `src/horizon.js`, `src/affiche.js`, `src/logo.js` | Les montagnes au loin, l'affiche de l'accueil, la borne du logo |
| `base/regles.json` | Les règles de la base |
| `outils/`, `tests/` | Le jeu en local, l'équilibrage, les icônes, les tests |

Aucun téléphone n'est le serveur. L'état de la course tient dans un petit bloc de la base ; quand il est temps de passer à la suite, le premier téléphone qui l'écrit l'emporte, et les autres affichent son résultat. Le solo suit exactement le même chemin, mais sa salle est rangée dans le téléphone.

Toutes les images sont dessinées par le jeu, en SVG : aucune photo, aucun moteur 3D, rien à télécharger. Tout est vu sous le même angle, 22° au-dessus de la route, avec le même soleil en haut à gauche : `voiture.js`, `terrain.js` et `horizon.js` calculent des faces claires et des faces à l'ombre, puis les peignent de la plus lointaine à la plus proche. Le décor d'un col est tiré au hasard, mais toujours le même hasard : il est identique sur tous les téléphones.

Les marques et les modèles sont inventés ; les noms de cols sont réels, leurs tracés non.

## Vivre à côté des autres jeux

- Reconstruire le jeu d'enquête (`npm run build` ou `npm test`, à la racine du dépôt) vide `docs/`, sauf les dossiers de la liste `APART` dans `src/build/build.mjs`. `touge` est dans cette liste. Il ne faut pas l'en retirer : `docs/touge/` serait effacé à la construction suivante.
- Le lien vers Touge sur l'accueil du site vient du même fichier (constante `TOUGE`) : il est réécrit à chaque construction.

Un test vérifie les deux.

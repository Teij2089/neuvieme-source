# Touge

La course de col au tour par tour, en version téléphone. À chaque tour, chacun choisit en secret son allure : Prudent, Normal ou Attaque, et Drift dans les épingles. On monte au sommet, puis on redescend par la même route : le premier revenu en bas gagne. De 2 à 6 joueurs, chacun sur son téléphone, ou seul contre des pilotes fantômes. Gratuit, sans compte, rien à installer.

Chaque col est une montagne en relief. Une seule route l'entoure et grimpe en spirale, du pied au sommet. La vue tourne autour de la montagne avec la voiture ; un doigt qui glisse permet d'aller voir de l'autre côté.

**Jouer : https://teij2089.github.io/neuvieme-source/touge/**

1. Un joueur touche « Créer une partie », choisit un pseudo, une voiture, sa décoration, ses pneus et son réglage. Il reçoit un code de 4 lettres et un QR code.
2. Les autres scannent le QR code avec l'appareil photo, ou touchent « Rejoindre » et tapent le code.
3. À deux joueurs ou plus, l'hôte touche « Au départ ! ».

Le solo marche tout de suite, même sans réseau après une première visite. Le jeu à plusieurs passe par une base de données en ligne, déjà en place.

## La base de données

Tout est en place : rien à créer, rien à payer. Touge utilise la **Realtime Database** du projet Firebase `liste-courses-867a9`, en Belgique (`europe-west1`). Il la partage avec Mot Bidon ! :

```
https://liste-courses-867a9-default-rtdb.europe-west1.firebasedatabase.app
```

- **Chacun son coin.** Touge ne lit et n'écrit que sous `touge/`, Mot Bidon ! que sous `motbidon/`. Le reste de la base est fermé.
- **Les règles sont publiées.** Dans la console, le bloc `"touge"` de [`base/regles.json`](base/regles.json) est à côté du bloc `"motbidon"`, resté tel quel.
- **La formule gratuite de Firebase suffit** ([tarifs](https://firebase.google.com/pricing)). Elle accepte 100 téléphones connectés en même temps et environ 10 Go téléchargés par mois, pour les deux jeux réunis. Une course entière utilise moins d'un mégaoctet, même à six ; le solo, rien du tout.

Pour vérifier, toucher « Créer une partie » dans le jeu : si un code s'affiche, tout marche. Sinon, l'écran dit si c'est la base ou ses règles qui manquent. Depuis un ordinateur, `npm run essai` joue une vraie course à deux sur cette base, du code au podium, puis efface sa salle et contrôle que rien n'a été demandé en dehors de `touge/`. Dernier essai réussi : le 27 décembre 2026.

### Si les règles changent un jour

Modifier [`base/regles.json`](base/regles.json) ne change rien en ligne : il faut ensuite publier dans la [console Firebase](https://console.firebase.google.com/project/liste-courses-867a9/database), onglet « Règles ». Remplacer seulement le bloc `"touge": { … }`, laisser le bloc `"motbidon": { … }`, puis « Publier ». Les règles d'un jeu ne doivent jamais remplacer tout le contenu de l'onglet : l'autre jeu serait coupé de la base.

### Plus tard, une base rien qu'à Touge

Ce n'est pas nécessaire aujourd'hui. Si 100 téléphones ne suffisaient plus aux deux jeux, Touge pourrait avoir sa propre base, `liste-courses-867a9-touge`. Elle n'existe pas encore, mais son adresse est déjà dans la liste `BASES` de [`src/config.js`](src/config.js).

1. Passer le projet à la formule Blaze, avec un moyen de paiement : Firebase la demande pour avoir [plus d'une Realtime Database par projet](https://firebase.google.com/docs/database/usage/sharding).
2. Dans la console, créer la base `liste-courses-867a9-touge` en Belgique (`europe-west1`), en mode verrouillé, et y publier tout le contenu de [`base/regles.json`](base/regles.json).
3. Mettre son adresse en premier dans `BASES`, puis lancer `npm run build` et `npm run essai`.

Le jeu prend la première base ouverte de la liste, toujours dans le même ordre : c'est ce qui réunit tous les téléphones au même endroit.

## Les règles du jeu

Une course compte de 18 à 24 tronçons : lignes droites, tunnels, courbes, virages, épingles. La route du col en fait la moitié. On la monte, on fait demi-tour au sommet, puis on redescend les mêmes tronçons en sens inverse. Un tronçon fait deux cases. Tout le monde choisit son allure en même temps, sans voir celle des autres ; puis les choix se révèlent et les voitures avancent ensemble.

| Allure | Avance | Pneus | Essence | Risque |
|---|---|---|---|---|
| Prudent | 1 case | 0 | 0 | Aucun, et les pièges sont évités |
| Normal | 2 cases | −1 | −1 | Aucun, sauf après du verglas |
| Attaque | 3 cases | −2 ou −4, selon les pneus | −2 | Sortie de route : de 10 % en ligne droite à 45 % en épingle, à corriger selon la voiture, les pneus et la météo. La voiture reste alors sur place |
| Drift, dans une épingle seulement | 4 cases | −5 ou −3, selon les pneus | −2 | Bien plus que l'Attaque : la moitié du temps, on sort. Mais si l'on passe, le public offre un turbo |

- **Les points de la voiture** : 9 en tout, de 1 à 5 par note. Chaque point donne 10 % de chances d'avancer d'une case de plus, en Normal et en Attaque : l'**Accélération** en ligne droite et en tunnel, le **Freinage** partout ailleurs. Chaque point de **Tenue de route** retire 5 % de risque de sortie, et elle départage les duels.
- **Les pneus**, choisis avant le départ. Tendres : 8 % de risque en moins, mais une Attaque les use de 4 crans. Durs : 7 % de risque en plus, et 2 crans seulement.
- **Le réglage**, choisi avant le départ lui aussi : un point d'Accélération de plus (« Vitesse de pointe »), ou un point de Tenue de route de plus.
- **Les jauges** : 10 crans de pneus, 12 d'essence. Quand l'une est vide, la voiture passe un tour entier au stand, et tout redevient plein.
- **Le turbo** : 2 par course, à ajouter à une allure. Il vaut 1 case de plus, et 2 en ligne droite ou en tunnel.
- **Les imprévus** : une carte agit sur la voiture qui s'arrête sur son tronçon, à la montée comme à la descente. Les rouges sont des pièges (verglas, radar, camion en face, gravier, brouillard, troupeau, travaux, chute de pierres), les vertes aident (public en folie, vent dans le dos, mécano, station-service).
- **La météo** : dans sept courses sur dix, une averse ou de la neige tombe pendant 3 à 6 tours. Une Attaque risque alors 10 % de plus sous la pluie, 15 % sous la neige.
- **La nuit** : on roule aux phares. Un imprévu reste caché tant qu'aucune voiture ne s'est arrêtée sur son tronçon.
- **Le duel** : deux voitures qui roulent dans le même sens finissent le tour sur le même tronçon ? Chacune choisit Intérieur ou Extérieur. Même côté : la meilleure Tenue de route passe. Côtés différents : c'est l'autre. Le perdant recule d'un tronçon.
- **Le raccourci** : proposé sur un tronçon du col, à la montée et à la descente, à la place d'une allure. Il fait gagner 2 tronçons, mais une fois sur trois on se perd et le tour est raté.
- **Les 4x4 et les pick-ups** (Montagnard, Baroudeur, Gardien, Tonnerre) : le gravier ne leur fait rien, et la neige n'ajoute aucun risque.
- **Les endroits connus** : chaque épingle a un nom, et quelques virages aussi, affiché quand on y arrive. Le public s'y masse et salue les voitures. C'est de l'ambiance, sans effet sur la course.
- **L'arrivée** : la course finit au tour où une voiture revenue en bas franchit la ligne. La plus avancée gagne ; à égalité, la meilleure Accélération, puis les jauges les mieux remplies.
- **Les cols** : un seul est ouvert au début. Chaque course gagnée, en solo ou à plusieurs, ouvre le suivant.
- **La voiture mystère** : cachée dans le garage, elle s'ouvre quand on a gagné au moins une fois sur chaque col. Ses notes font 12 au lieu de 9.
- **Le contre-la-montre** : en solo, seul sur la route, pour battre son record en nombre de tours.

### Le mode police

Un interrupteur, éteint au départ, le propose à la création d'une partie, au paddock et en solo. Un pilote tiré au sort est la police ; à la revanche, c'est quelqu'un d'autre.

- Les fuyards partent 6 ou 7 cases devant. La police a 20 % de chances de plus d'avancer d'une case.
- **Rattrapé** : la police finit un tour sur le même tronçon qu'un fuyard, ou plus loin que lui. Sa course s'arrête là, et il regarde la suite.
- **La police gagne** si elle rattrape tout le monde. Dès qu'un fuyard passe la ligne, tous ceux qui courent encore gagnent.
- Pas de duel avec la police : la toucher, c'est être rattrapé. Une poursuite ne compte pas pour les records.

### Ce qui se voit et ne change rien

Flammes, fumée, traces de pneus, saleté, essuie-glaces, parapluies, neige qui tombe des sapins, bottes de paille, pancartes, dépanneuse, donut du vainqueur… : aucun effet n'agit sur la course. L'écran « Réglages », depuis l'accueil ou le menu, coupe la vibration sur le gravier et les bulles de bruitage. Un téléphone réglé pour réduire les animations n'en montre presque aucun.

Les cols débloqués, la voiture mystère, les réglages et les records restent dans le téléphone du joueur. Rien de tout cela ne part dans la base.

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

- `id` : un mot de 2 à 17 lettres, sans accent, espace ni chiffre, différent des autres. Ne plus le changer ensuite.
- `marque` et `modele` : des noms **inventés**. Chercher le nom sur Internet avec le mot « voiture » avant de l'adopter : beaucoup sont déjà pris.
- Les trois notes vont de 1 à 5 et leur somme fait **9** : c'est ce qui rend toutes les voitures aussi fortes. `npm run equilibre` montre les chances de gagner de chacune.
- `silhouette` : le dessin à utiliser, ici celui de la Mochi. Sans cette ligne, le jeu cherche un dessin qui porte l'`id` de la voiture dans [`donnees/silhouettes.js`](donnees/silhouettes.js).

Deux listes, dans le même fichier : `ESCAMOTABLES`, les voitures dont les phares se lèvent la nuit et dans les tunnels, et `TOUT_TERRAIN`, celles que le gravier et la neige ne gênent pas.

Un dessin, c'est le profil de la voiture, en mètres : la caisse, les vitres, les roues, puis ce qui lui donne son caractère (aileron, phares, élargisseurs, bandes…). Le jeu l'étire en largeur et en fait une voiture en volume, visible sous tous les angles, de jour comme de nuit. Pour en créer un, copier celui qui ressemble le plus et déplacer les points ; toutes les possibilités sont décrites en haut du fichier. `npm run voitures` montre chaque voiture de face, de dos et sur la piste.

### Un col

Dans [`donnees/cols.js`](donnees/cols.js), copier un bloc et le changer. L'ordre de la liste est celui où les cols se débloquent :

```js
{ id: 'ventoux', nom: 'Mont Ventoux', lieu: 'Provence, 1 910 m', victoires: 6, paysage: 'alpes',
  trace: 'D C S E D T C E D C', noms: { 4: 'Épingle du Mistral', 7: 'Coude des Cigales', 8: 'Lacet du Chalet' },
  nuit: [8, 10], imprevus: 4, raccourcis: 1, meteo: ['averse', 'neige'] },
```

- `trace` : la montée, une lettre par tronçon, de 9 à 12. `D` ligne droite, `T` tunnel, `C` courbe, `S` virages, `E` épingle. Elle commence par `D` et ne finit pas par `T`. La descente s'en déduit.
- `noms` : les endroits connus, avec le numéro de leur tronçon et un nom de 24 lettres au plus. Toutes les épingles en ont un ; jamais dans un tunnel. Le panneau et le public s'installent tout seuls.
- `victoires` : le nombre de courses à gagner pour l'ouvrir, plus que le col précédent.
- `paysage` : son décor, `alpage`, `alpes`, `pyrenees`, `nuit` ou `automne`.
- `nuit` : du tronçon numéro … au tronçon numéro …, ou `null`.
- `imprevus` et `raccourcis` : combien le jeu en pose au hasard à chaque course.
- `meteo` : ce qui peut y tomber, `averse`, `neige`, ou les deux.

La montagne, la route en spirale, ses murs, ses tunnels, les arbres et la neige se dessinent tout seuls à partir de `trace` et de `paysage`.

### Un paysage

[`donnees/paysages.js`](donnees/paysages.js) décrit les décors : le ciel, trois plans de montagnes avec leur ligne de crête, la couleur de la pente du bas jusqu'au sommet, les arbres et jusqu'où ils poussent, la neige. Copier un bloc, lui donner un nom, changer les couleurs et les crêtes, puis mettre ce nom dans le `paysage` d'un col. Une crête finit à la hauteur où elle commence : elle se répète autour de la montagne quand la vue tourne.

### Un imprévu, une météo, un pilote fantôme, le public

- [`donnees/evenements.js`](donnees/evenements.js) : une ligne par carte. Un effet peut faire avancer ou reculer, changer les jauges, donner un turbo, ajouter du risque ou limiter l'allure au tour suivant. L'icône se choisit dans [`src/icones.js`](src/icones.js). En bas du même fichier, la liste `METEOS` : ce qui tombe, le risque ajouté, la durée.
- [`donnees/pancartes.js`](donnees/pancartes.js) : ce que brandit le public. Une ligne par pancarte.
- [`donnees/autocollants.js`](donnees/autocollants.js) : les autocollants au choix, chacun en quelques tracés dans un carré de 24 sur 24.
- [`donnees/engins.js`](donnees/engins.js) : le camion et la dépanneuse, dessinés comme les voitures.
- [`donnees/fantomes.js`](donnees/fantomes.js) : les pilotes du mode solo et leurs trois tempéraments (sage, malin, fonceur).
- [`donnees/public.js`](donnees/public.js) : les couleurs des spectateurs et des barrières, et combien ils sont à chaque endroit.

### Les chiffres du jeu

[`donnees/reglages.js`](donnees/reglages.js) rassemble tous les nombres : cases avancées, usure, risque de chaque type de tronçon, pneus et réglages au choix, chances de pluie, turbo, raccourci, chronos. Après un changement, `npm run equilibre` joue des milliers de courses en une minute et montre l'effet : nombre de tours, durée estimée, chances de gagner de chaque voiture, difficulté des fantômes.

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
| `npm run test:rapide` | Teste le contenu, les règles du jeu, la montagne et les règles de la base, en une demi-minute |
| `npm test` | Teste tout, avec des courses complètes sur des téléphones simulés, en trois minutes environ |
| `npm run essai` | Joue une vraie course à deux sur la **vraie** base, puis efface sa salle ; `-- --police` pour une poursuite |

`npm start` et les tests ont besoin de Java 11 ou plus, pour l'émulateur officiel de Firebase, téléchargé au premier lancement. `npm test` et `npm run essai` ont aussi besoin de Playwright et de son navigateur (`npm i --no-save playwright && npx playwright install chromium`). `npm run essai` est la seule commande qui touche à la vraie base, et seulement sous `touge/`.

| Dossier | Contenu |
|---|---|
| `donnees/` | Les voitures, les cols, les paysages, les imprévus et la météo, le public et ses pancartes, les autocollants, les fantômes et tous les chiffres du jeu |
| `src/jeu.js` | Les règles, sans écran ni réseau |
| `src/fil.js` | Comment une salle s'écrit dans la base, dans les formes que ses règles acceptent |
| `src/base.js`, `src/partie.js` | Le temps réel, et ce qui fait avancer la course |
| `src/*.jsx`, `src/style.css` | Les écrans |
| `src/montagne.js` | La montagne et sa route en spirale, la place des voitures, la caméra : rien que des calculs |
| `src/relief.js`, `src/bord.js`, `src/trace.js` | Le dessin de la montagne, puis ce qui borde la route : public, tunnels, portique, village |
| `src/voiture.js`, `src/lettres.js` | Les voitures en volume, et les lettres de leur plaque |
| `src/effets.js` | Les effets : flammes, fumée, saleté, gyrophare, bulles, dépanneuse… et quand ils se montrent |
| `src/horizon.js`, `src/affiche.js`, `src/logo.js` | Les montagnes au loin, l'affiche de l'accueil, la borne du logo |
| `base/regles.json` | Les règles de la base |
| `outils/`, `tests/` | Le jeu en local, l'équilibrage, les icônes, les tests |

Aucun téléphone n'est le serveur. L'état de la course tient dans un petit bloc de la base ; quand il est temps de passer à la suite, le premier téléphone qui l'écrit l'emporte, et les autres affichent son résultat. Le solo suit exactement le même chemin, mais sa salle est rangée dans le téléphone.

La voiture, ses pneus et son réglage voyagent dans la base en un seul mot (`tanuki0tv` : la Tanuki, pneus tendres, réglage vitesse), et la météo est rangée avec les imprévus, au tronçon `t0` qui n'existe pas (`averse5a9` : une averse du tour 5 au tour 9). Un autocollant et une plaque allongent le mot (`tanuki0tvdtofu86`). Le mode police, le Drift et les six dernières couleurs n'étaient pas prévus par les règles publiées : [`src/fil.js`](src/fil.js) les range dans des formes qu'elles acceptent déjà. Il n'y a donc rien à republier.

Toutes les images sont dessinées par le jeu, en SVG : aucune photo, aucun moteur 3D, rien à télécharger. La montagne est un vrai volume : quand la vue tourne, `relief.js` la redessine à chaque image. En course, tout est vu sous le même angle, 28° au-dessus de la route, avec le même soleil en haut à gauche : `voiture.js`, `relief.js` et `horizon.js` calculent des faces claires et des faces à l'ombre, puis les peignent de la plus lointaine à la plus proche. Le décor d'un col est tiré au hasard, mais toujours le même hasard : il est identique sur tous les téléphones.

Les marques et les modèles sont inventés. Les noms de cols sont réels ; leurs tracés et les noms de leurs virages sont inventés.

## Vivre à côté des autres jeux

- Reconstruire le jeu d'enquête (`npm run build` ou `npm test`, à la racine du dépôt) vide `docs/`, sauf les dossiers de la liste `APART` dans `src/build/build.mjs`. `touge` est dans cette liste. Il ne faut pas l'en retirer : `docs/touge/` serait effacé à la construction suivante.
- Le lien vers Touge sur l'accueil du site vient du même fichier (constante `TOUGE`) : il est réécrit à chaque construction.

Un test vérifie les deux.

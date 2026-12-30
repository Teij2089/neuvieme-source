# Qui en veut ?

Le jeu où l'on chine, marchande et revend. Un client réclame un objet ; on marchande avec la table pour l'obtenir, puis on le vend le premier. De 3 à 10 joueurs, dès 8 ans, 10 commandes, 15 à 20 minutes.

Un seul téléphone, qu'on se passe. Gratuit, sans compte, sans serveur : rien ne quitte le téléphone. Une fois la page ouverte, le jeu marche aussi sans réseau.

La page prête à jouer est dans `site/`. On peut ouvrir `site/index.html` directement, ou copier le dossier tel quel sur n'importe quel hébergement. La même page est dans `docs/qui-en-veut/`, le dossier que sert GitHub Pages.

**Jouer : https://teij2089.github.io/neuvieme-source/qui-en-veut/** (en ligne une fois le jeu fusionné dans la branche publiée)

## Ce que fait le jeu dans les cas particuliers

| Situation | Ce que fait le jeu |
|---|---|
| Un objet reçu est redonné dans un autre échange | Il ne compte plus : on ne vend que ce qu'on a encore en main |
| Un joueur récupère en échange un objet qu'il avait au départ | C'est un objet reçu pendant cette commande : il peut le vendre |
| « Vendu ! » sans rien avoir reçu | Le téléphone le dit, et on revient aux échanges sans pénalité |
| Vente refusée | Le joueur ne peut plus vendre pendant cette commande, mais il peut encore échanger |
| Échange conclu | Un bouton permet à celui qui a proposé de voir, en secret, ce qu'il a reçu |
| On a oublié ses cartes | « Revoir ma main », pendant les échanges |
| Fausse manœuvre | L'échange ou la vente s'annule tant que rien n'est conclu |
| Pioche vide | Elle est refaite, au moment de piocher, avec toutes les cartes écartées, y compris celle qu'on vient de poser |
| Égalité en tête | Départage (tous peuvent échanger, seuls les ex-æquo vendent) ou victoire partagée. Si personne ne vend, on peut recommencer |
| Le téléphone se coupe, la page est rechargée | L'accueil propose « Reprendre la partie » ; un écran secret n'est jamais rouvert directement |
| Double tap sur « C'est vu » | Sans effet : la main du joueur suivant ne s'ouvre pas |

## Travailler sur le jeu

Tout se passe dans ce dossier, qui a ses propres dépendances :

```bash
cd qui-en-veut
```

```bash
npm install
```

| Commande | Effet |
|---|---|
| `npm run build` | Construit la page dans `site/` et dans `docs/qui-en-veut/` |
| `npm start` | Construit et sert le jeu sur l'ordinateur ; l'adresse pour un téléphone du même Wi-Fi est affichée |
| `npm run test:rapide` | Teste les cartes et les règles, en une seconde |
| `npm test` | Teste tout, avec des parties complètes sur des téléphones simulés (il faut Playwright et son navigateur) |

| Fichier | Contenu |
|---|---|
| `cartes.json` | Les 60 objets et les 24 commandes. Un test vérifie qu'ils n'ont pas bougé : l'adapter si le changement est voulu |
| `src/jeu.js` | Les règles, sans écran |
| `src/accueil.jsx`, `src/partie.jsx`, `src/regles.jsx`, `src/style.css` | Les écrans |
| `src/telephone.js`, `src/memoire.js` | Écran qui reste allumé ; partie en cours gardée dans le téléphone |
| `site/` | La page construite. Ne pas la modifier à la main |

## Vivre à côté des autres jeux

Reconstruire le jeu d'enquête vide `docs/`, sauf les dossiers de la liste `APART` dans `src/build/build.mjs`. `qui-en-veut` est dans cette liste : ne pas l'en retirer. Un test le vérifie.

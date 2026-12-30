# C’est pour ça !

Le jeu des explications les plus tordues. Une situation absurde est dévoilée, chacun tire en secret un « détour » et a 30 secondes pour inventer une explication d'une seule phrase qui contient ces mots. On vote avec des jetons. De 3 à 10 joueurs, dès 8 ans, 5 manches, 15 à 30 minutes.

Un seul téléphone, qu'on se passe. Gratuit, sans compte, sans base de données : rien ne quitte le téléphone. Une fois la page ouverte, le jeu marche aussi sans réseau.

**Jouer : https://teij2089.github.io/neuvieme-source/cest-pour-ca/** (en ligne une fois le jeu fusionné dans la branche publiée)

## Ce que fait le jeu dans les cas particuliers

| Situation | Ce que fait le jeu |
|---|---|
| Un prénom est laissé vide | Il devient « Joueur 3 » |
| Deux prénoms identiques | Le jeu demande d'en changer un |
| Quelqu'un a oublié son détour au moment de parler | Bouton « Oublié ? » à côté de son nom ; la carte ne s'affiche qu'après un second tap |
| Le téléphone se coupe, la page est rechargée | L'accueil propose « Reprendre la partie » ; un écran secret n'est jamais rouvert directement, et le minuteur ne repart pas de zéro |
| Double tap sur « cacher » | Sans effet : la carte du joueur suivant ne s'ouvre pas |
| Égalité en tête après 5 manches | Au choix : manche de départage, ou victoire partagée |
| Départage | Seuls les ex-æquo inventent et reçoivent des points ; toute la table vote. Le chef est pris parmi eux. Encore une égalité : on peut recommencer |

Le chef de table de la première manche est le premier de la liste ; ensuite le rôle suit l'ordre des prénoms. Une situation ne revient jamais dans une partie ; un détour non plus (à dix joueurs, un second départage peut en réutiliser).

## Travailler sur le jeu

Tout se passe dans ce dossier, qui a ses propres dépendances :

```bash
cd cest-pour-ca
```

```bash
npm install
```

| Commande | Effet |
|---|---|
| `npm run build` | Construit le site publié dans `docs/cest-pour-ca/` |
| `npm start` | Construit et ouvre le jeu sur l'ordinateur ; l'adresse pour un téléphone du même Wi-Fi est affichée |
| `npm run test:rapide` | Teste les cartes et les règles, en une seconde |
| `npm run kit` | Fabrique le kit à imprimer, 24 pages A4 : `kit/Cest-pour-ca_Kit-imprimable_A4.pdf` (il faut Playwright et son navigateur) |
| `npm test` | Teste tout, avec des parties complètes sur des téléphones simulés (il faut Playwright et son navigateur) |

| Fichier | Contenu |
|---|---|
| `cartes.json` | Les 40 situations et les 60 détours. Un test vérifie qu'ils n'ont pas bougé : l'adapter si le changement est voulu |
| `src/jeu.js` | Les règles, sans écran |
| `src/accueil.jsx`, `src/partie.jsx`, `src/regles.jsx`, `src/style.css` | Les écrans |
| `outils/kit.mjs`, `kit/kit.css` | Le kit à imprimer. Règles et cartes sont lues dans les sources du jeu ; les passages sur le téléphone y sont remplacés (liste `PAPIER`). Le guide du chef de table est dans le script |
| `src/telephone.js`, `src/memoire.js` | Carillon, vibration, écran allumé ; partie en cours gardée dans le téléphone |

## Vivre à côté des autres jeux

Reconstruire le jeu d'enquête vide `docs/`, sauf les dossiers de la liste `APART` dans `src/build/build.mjs`. `cest-pour-ca` est dans cette liste : ne pas l'en retirer. Un test le vérifie.

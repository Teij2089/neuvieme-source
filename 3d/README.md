# Sous tous les angles — les enquêtes en 3D

Application séparée de « La Neuvième Source », publiée sur le même site : https://teij2089.github.io/neuvieme-source/3d/

Même jeu (coopératif, 1 à 4 téléphones reliés par QR code, 3 actes, codes d'accès, toutes les mécaniques de la série), mais tout se passe en 3D : le bureau de chaque enquêteur, la scène de crime qu'on observe en tournant autour, les preuves qu'on prend en main. On observe, on ne marche pas.

| N° | Enquête | Adresse |
|---|---|---|
| 1 | **Grandeur nature** — Une enquête à Merlevent, haut Jura | https://teij2089.github.io/neuvieme-source/3d/grandeur-nature/ |
| 2 | **Un quart de tour** — Une enquête en mer du Nord, plateforme Alcyon | https://teij2089.github.io/neuvieme-source/3d/un-quart-de-tour/ |
| 3 | **Le dos tourné** — Une enquête à Corvanne, au Comptoir Saint-Éloi | https://teij2089.github.io/neuvieme-source/3d/le-dos-tourne/ |
| 4 | **À tour de rôle** — Une enquête au château de Vireval | https://teij2089.github.io/neuvieme-source/3d/a-tour-de-role/ |

## Ce qui est partagé avec le jeu d'origine, et ce qui ne l'est pas

Partagé, en lecture seule : le moteur (`src/app`, `src/render`), le chiffrement, `access.json` (même sel, même calcul, même code maître). `3d/src/build/engine.mjs` y applique une courte liste de réglages. Si le moteur d'origine change à l'un de ces endroits, la construction s'arrête et dit lequel.

Propre à la 3D :

- **fichiers** : sources dans `3d/`, site dans `docs/3d/`. `npm run build:3d` n'écrit nulle part ailleurs, et le jeu d'origine n'efface ni ne met en cache `docs/3d` ;
- **stockage du téléphone** : clés `ns3d-…`. Celles du jeu d'origine sont seulement lues (code maître déjà entré, mémoire de la série) ;
- **mode hors ligne** : un service worker par épisode, un pour l'écran de choix ;
- **invitations** : préfixe `NS3.`, avec le numéro de l'enquête. Un jeu n'ouvre jamais l'invitation de l'autre.

## Premiers pas d'un nouveau joueur

Même principe que dans le jeu d'origine (voir le `README.md` à la racine). Juste après le code, l'écran de choix montre l'encadré « Comment jouer » : observer la scène, consulter les documents, accuser. « Commencer l'enquête » lance une partie en solo et ouvre la scène de l'acte I ; les documents attendent dans « Dossier ». Le même encadré est derrière le bouton « ? », sur l'écran de choix et dans les épisodes. Un joueur qui revient n'a que ce bouton. Si le code est tapé sur la page d'un épisode, c'est l'accueil de l'épisode qui montre l'encadré.

Les textes sont dans `app.json` (`howto`). Sans la 3D, la première étape devient `flat` : choisir une zone dans la liste.

## Dossiers

```
3d/app.json                  nom et version de l'application, textes de « Comment jouer »
3d/episodes/<épisode>/       un épisode (voir plus bas)
3d/src/stage/                moteur 3D : scène, commandes au doigt, matières, figurines, bureau, appels, plan, mannequin
3d/src/app/                  écrans : bureau, scènes, objets, carte, téléphone, tableau ; écran de choix dans choice/
3d/src/build/                construction, validation, tirage des codes
3d/src/studio/               outils d'atelier : textures, photos du dossier prises dans les décors, aperçus
3d/tests/                    tests, dont la 3D sur téléphones simulés
```

## Commandes

```bash
npm run build:3d        # construit docs/3d/
npm run validate:3d     # construit, puis contrôle chaque épisode (cohérence, réponses recalculées, fuites)
npm run test:3d         # validation, puis tous les tests (environ 30 minutes)
npm run photos:3d       # refait les photos du dossier à partir des décors
npm run serve           # aperçu : http://localhost:8080/3d/
```

`npm test` lance les tests du jeu d'origine, puis ceux-ci.

## Ajouter un épisode

Même format que les épisodes à dossier imprimé (lire `EPISODES.md`) : 3 actes, environ 41 pièces, 11 énigmes, 7 suspects, toutes les mécaniques. Le moteur n'est pas à modifier : l'écran de choix, les cadenas et les adresses suivent les dossiers présents. Seule la miniature de la boule à neige se dessine dans `stage/shelf.js`. Partir du pilote, `3d/episodes/grandeur-nature/`, de `3d/episodes/un-quart-de-tour/` ou de `3d/episodes/le-dos-tourne/`.

1. **`episode.json`** : `num`, `slug`, `title`, `subtitle`, `storage` (`ns3d-…`, unique), `cover` (une fonction de `COVER`, dans `stage/shelf.js`), `players`, `duration`, `age`, `pitch`.
2. **`conception.md`** : l'histoire, la nuit minute par minute, la solution. À écrire d'abord. Une bonne enquête en 3D a un retournement qu'on ne peut voir qu'en tournant autour de quelque chose.
3. **`src/*.mjs`**, assemblés par `make-case.mjs` en `case.json` : pièces, énigmes, interrogatoires, `ext` (scènes, objets, écoutes, relevé, ADN…). Quatre réglages facultatifs, pour ce qui est propre à un décor ; sans eux, l'épisode garde ceux du pilote : `ui.globe` (la boule à neige posée sur le bureau, une clé de `COVER`), `ui.cale` (pour un décor haut : la maquette de la marche et de la reconstitution se cadre au-dessus des boutons au lieu de passer derrière eux ; le décor peut alors donner une vue `viewLow`, de plus près, pour la reconstitution sur un téléphone couché), `ext.second[].heading` (titre du tableau à deux colonnes), `frame.away` d'une scène à cadrer (phrase affichée quand on vise trop loin). L'acte I a besoin d'une scène ni sombre ni minutée : c'est elle que « Commencer l'enquête » ouvre en premier.
4. **`decor/index.js`** : les décors, déclarés par `NS3D.define('nom', (props) => monde)`. Fichier public : aucun texte d'enquête, aucun nom de coupable, aucune heure clé. Ce qui trahit passe par les données chiffrées (`props`, `decals`).
5. **`illus.mjs`**, **`photos.js`**, **`images/`** : dessins et photos des pièces.
6. **`validate.mjs`** : recalcule chaque réponse à partir du texte des pièces.
7. **Le code** : `node 3d/src/build/code.mjs <épisode>`. Seule l'empreinte va dans `episode.json`. Le code en clair reste dans `3d/access-codes.local.json`, jamais versionné, et n'est donné que dans le résumé final.
8. **Les tests** : les gestes communs à tous les épisodes sont dans `3d/tests/pilote.mjs` et `vues.mjs`. Un fichier de test choisit son épisode par `process.env.NS3D_EP`, avant de charger `helpers.mjs`. Exemples à copier : `quart.mjs` et les fichiers `quart-*.test.mjs`, ou `dos.mjs` et `dos-*.test.mjs`. Donner aussi au nouvel épisode un code d'essai, dans `T` et `swapOf` de `helpers.mjs` : les tests n'ont jamais besoin du vrai.

### Un décor

```js
import * as THREE from 'three'; const NS3D = window.NS3D;
export function cave(props) {
  const scene = new THREE.Scene(); const b = new NS3D.Builder();
  b.box('planks', [4, 0.05, 3], { at: [0, -0.025, 0], color: '#8a6a4c' });          // matières : stage/mat.js, formes : stage/builder.js
  b.box('varnish', [0.6, 0.4, 0.4], { at: [0.6, 0.2, -0.3], color: '#6d4427' });     // le coffre
  scene.add(b.build({ name: 'cave' }), new THREE.HemisphereLight('#9fb1c9', '#3a2819', 0.6));
  return {
    scene, env: 'day', exposure: 1.1, bg: '#0a0908',
    view: { target: [0, 0.6, 0], yaw: 20, pitch: 30, fit: [3, 2.4], pitchR: [8, 80], zoomR: [0.2, 1.4], pan: [1, 0.4, 0.8] }, // vue de départ et limites
    anchors: { coffre: { p: [0.6, 0.2, -0.3], n: [0, 0.4, 1], dist: 0.6 } },          // point, direction d'où le regarder, distance
  };
}
NS3D.define('cave', cave);
```

Chaque point d'une scène (`ext.scenes[].hot[].id`) porte le nom d'un ancrage du décor. L'exemple complet le plus court est `decor/dessous.js` (fouille à la lampe torche). Une unité vaut un mètre.

Trois pièges, déjà rencontrés :

- `yawR` se compte à partir de `yaw` (des écarts, pas des angles), `pitchR` est absolu ;
- dans une fouille à la lampe (`look: { yaw, pitch, side }`), `pitch` est négatif quand on regarde d'en haut, pour que le regard descende quand le doigt descend. Pour tourner loin la tête, `yaw` peut aller jusqu'à une soixantaine de degrés ;
- l'identifiant d'une action de lieu doit être unique dans tout l'épisode : le moteur retient « déjà fait » par ce seul nom.

Avant de publier, relire chaque texte d'observation devant sa vue 3D, sur un écran de téléphone : tout ce qui est écrit doit se voir. Puis relire tout le dossier d'une traite, en comparant les écrans entre eux : une position, une date ou une hauteur écrite à deux endroits finit par diverger. Ce qui se répète d'un écran à l'autre se vérifie dans `validate.mjs`.

### Ce que les tests exigent d'un décor

Sur un petit téléphone (360 × 640) : 160 000 triangles et 175 appels de dessin au plus, étiquettes lisibles qui ne se cachent pas, points d'au moins 34 px, tous atteignables au doigt. Au repos, rien n'est redessiné. Sans 3D (vieux téléphone, ou réglage « Sans 3D »), chaque écran reste jouable en liste.

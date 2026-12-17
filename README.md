# La Neuvième Source

Deux enquêtes indépendantes, avec la même application. On choisit l'enquête sur l'écran d'accueil.

| N° | Enquête | Adresse | Dossier à imprimer |
|---|---|---|---|
| 1 | **La Neuvième Source** — Les Grands Thermes de Vaulnay | https://teij2089.github.io/neuvieme-source/ | `print/` |
| 2 | **La Servante** — Une enquête au Théâtre de la Licorne | https://teij2089.github.io/neuvieme-source/la-servante/ | `print/la-servante/` |

Chaque dossier `print/…` contient un fichier `A_LIRE_IMPRESSION.md` : réglages de l'imprimante et préparation de la boîte.

## Enquête 2 — La Servante

Valmaure, nuit du 21 au 22 novembre 2026, après la première du « Roi d'hiver ». À l'aube, on retrouve le directeur du Théâtre de la Licorne au fond du dessous de scène, sous une trappe ouverte. Tout fait croire à une chute. Même format que l'enquête 1 : 1 à 4 joueurs, 3 h 30 à 4 h 30, 3 enveloppes, 49 pièces, 13 énigmes, 8 suspects. La conception complète (attention : elle donne la solution) se trouve dans `episodes/la-servante/conception.md`.

## Enquête 1 — La Neuvième Source

Jeu d'enquête policière coopératif, en français, de 1 à 4 joueurs, pour 3 h 30 à 4 h 30 et à partir de 14 ans.

Vaulnay-les-Bains, nuit de neige du 7 au 8 février 2026. À l'aube, on retrouve la directrice des Grands Thermes flottant tout habillée dans le Grand Bassin. La brigade conclut à un malaise. Le parquet vous confie le dossier.

Le jeu comprend :

- **un dossier imprimable** : 3 enveloppes, 49 pièces, du matériel à découper et un livret de solution ;
- **une application connectée**, installée sur le téléphone de chaque joueur. Les téléphones se relient entre eux par QR code, sans compte ni serveur.

## Ce que la liaison entre téléphones permet

- **Échanger les pièces.** Chaque joueur détient une partie du dossier selon son profil (▲ Terrain, ● Scientifique, ■ Interrogatoire, ◆ Archives). On demande une pièce à son détenteur, qui la **transmet** d'un geste ou la **montre** à toute l'équipe.
- **Recevoir les révélations en même temps.** Quand un joueur ouvre le verrou d'un acte, le signal apparaît sur tous les téléphones. Chacun se déclare prêt, puis un compte à rebours commun déclenche l'ouverture de l'enveloppe suivante.
- **Réfléchir ensemble.** Ces éléments sont partagés en direct :
  - les interrogatoires (on voit qui a posé quelle question) ;
  - les énigmes et les indices ;
  - le tableau d'enquête (fiches, fils, notes) ;
  - la grille d'analyse des suspects ;
  - un fil de discussion où les numéros de pièces sont cliquables.
- **Accuser en équipe.** Chacun fait sa proposition, visible par tous. L'accusation est portée au nom de l'équipe une fois que tout le monde est d'accord.

## Fonctionnement technique

Les téléphones communiquent directement entre eux en WebRTC. Pour une connexion fiable, mettez-les de préférence sur le même réseau Wi-Fi.

Chaque téléphone garde toute la partie en mémoire. **Si une liaison se coupe** (écran mis en veille, Wi-Fi qui saute), un bandeau « Reconnexion à … » s'affiche et les téléphones se reconnectent seuls :

- par un coéquipier encore relié, qui relaie la demande de reconnexion ;
- sinon, par un point de rendez-vous public (MQTT sur WebSocket, `broker.emqx.io` puis `broker.hivemq.com`), qui ne sert qu'à se retrouver. Les messages y sont chiffrés avec la clé de la partie ; le jeu lui-même ne passe jamais par ce serveur.

Dès le retour de la liaison, les téléphones échangent ce qui leur manque, et personne ne perd l'état de la partie. Une liaison silencieuse depuis plus de 15 s est considérée comme coupée. Le bouton « Relier un téléphone » reste disponible en dernier recours.

Les événements passent de proche en proche : il n'est pas nécessaire que chaque téléphone soit relié à tous les autres.

## Jouer

1. Imprimez les PDF du dossier `print/` (enquête 1) ou `print/la-servante/` (enquête 2) sur du A4, en recto seul, à 100 %.
2. Glissez chaque acte dans une enveloppe.
3. Un joueur scanne le QR code de la note de saisine et crée la partie.
4. Il relie les autres téléphones depuis **Équipe → Relier un téléphone**.

## Développement

```bash
npm install
npm run build:all                  # construit les deux enquêtes dans docs/ et docs/la-servante/
npm run validate                   # enquête 1 : ~1 750 contrôles de cohérence (calculs, horaires, alibis, répartition, fuites)
npm run validate:ep2               # enquête 2 : ~1 720 contrôles (recalcule chaque réponse à partir du texte des pièces)
npm test                           # tests de bout en bout : enquête 1, enquête 2, corrections (reconnexion, tableau, navigation)
npm run test:corrections           # coupure / reconnexion, légendes du tableau, précédent / suivant après transmission
BASE_URL=https://exemple/ npm run print            # PDF de l'enquête 1 dans print/
BASE_URL=https://exemple/ npm run print:ep2        # PDF de l'enquête 2 dans print/la-servante/
node src/build/check-print.mjs     # décode et vérifie chaque QR code des PDF (EPISODE=2 pour l'enquête 2)
npm run serve                      # aperçu sur http://localhost:8080/
```

Toutes les commandes du dossier `src/build/` choisissent l'enquête avec la variable `EPISODE` (`1` par défaut, `2` pour La Servante). Les enquêtes sont listées dans `episodes.json`.

`case.json` est la seule source de l'enquête 1. Pour l'enquête 2, les sources sont dans `episodes/la-servante/src/`, et `node episodes/la-servante/make-case.mjs` les assemble dans `episodes/la-servante/case.json`. L'application publiée se trouve dans `docs/` (GitHub Pages). Le contenu des actes II et III, de la tablette, de la messagerie et de l'épilogue y est chiffré en AES-GCM : on ne peut pas le lire avant d'avoir trouvé le code correspondant.

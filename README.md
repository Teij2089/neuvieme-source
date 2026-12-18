# La Neuvième Source

Trois enquêtes indépendantes, avec la même application. On choisit l'enquête sur l'écran d'accueil.

| N° | Enquête | Adresse | Dossier à imprimer |
|---|---|---|---|
| 1 | **La Neuvième Source** — Les Grands Thermes de Vaulnay | https://teij2089.github.io/neuvieme-source/ | `print/` |
| 2 | **La Servante** — Une enquête au Théâtre de la Licorne | https://teij2089.github.io/neuvieme-source/la-servante/ | `print/la-servante/` |
| 3 | **Le Dernier Ferry** — Une enquête à la criée de Port-Ennor | https://teij2089.github.io/neuvieme-source/le-dernier-ferry/ | `print/le-dernier-ferry/` |

Chaque dossier `print/…` contient un fichier `A_LIRE_IMPRESSION.md` : réglages de l'imprimante et préparation de la boîte.

## Enquête 3 — Le Dernier Ferry

Port-Ennor, port de pêche breton fictif, samedi 16 janvier 2027. La directrice de la criée a été retrouvée morte dans une chambre froide. L'enquête se joue en temps réel de 15 h 30 à 19 h 30 : le dernier ferry part à 19 h 30. Même format que les enquêtes 1 et 2 : 1 à 4 joueurs, 3 h 30 à 4 h, 3 enveloppes, jouable aussi sans imprimer. La conception complète (attention : elle donne la solution) se trouve dans `episodes/le-dernier-ferry/conception.md`.

Cette enquête utilise 14 mécaniques nouvelles :

1. des voix : interrogatoires audio et messages vocaux des suspects (synthèse vocale du téléphone) ;
2. un chrono de pression : 4 h avant le départ du ferry, avec une pause. Un témoin part en mer si l'équipe traîne ;
3. des rôles (Chef de terrain, Légiste, Proche d'un suspect, Archiviste), chacun avec un secret à dire à voix haute et un lieu ou un pouvoir réservé ;
4. une mémoire entre épisodes : les verdicts des enquêtes 1 et 2 jouées sur le même téléphone changent certains messages, et une enquête 2 sans faute donne du temps en plus ;
5. un vrai téléphone de service : SMS, appels entrants, messagerie vocale et clavier pour appeler ;
6. une carte des lieux : se déplacer, fouiller, et des lieux qui ne s'ouvrent qu'avec une clé, un mandat ou un rôle ;
7. des photos de scène à zoomer, avec des détails visibles seulement de près ;
8. un journal télévisé avant les enveloppes 2 et 3, avec des affirmations vraies et fausses à trier ;
9. un labo : on envoie un scellé, et le résultat arrive en 5 à 9 minutes réelles ;
10. une frise de la soirée : on place chacun à chaque heure, et le jeu dit si cela tient ou qui ment ;
11. un carnet de théories, votées par l'équipe, avec à la fin qui avait vu juste et depuis quand ;
12. une perquisition minutée : 5 minutes pour fouiller l'entrepôt, puis la porte se referme. Y retourner coûte 15 minutes de chrono ;
13. des interrogatoires croisés : deux suspects face à face, et l'équipe choisit la contradiction sur laquelle appuyer ;
14. un film final de ce qui s'est vraiment passé, avec les erreurs de l'équipe soulignées.

### Ce que les enquêtes 1 et 2 reçoivent de ces mécaniques

Les histoires, les pièces, les énigmes et les solutions des enquêtes 1 et 2 sont inchangées. On y ajoute seulement ce qui ne demande aucune pièce nouvelle :

- les voix (messages de la procureure, JT lu à voix haute) ;
- un chrono facultatif, décoché par défaut ;
- des rôles dont les secrets rappellent des pièces existantes ;
- la mémoire (l'enquête 2 se souvient de l'enquête 1) ;
- le téléphone de service ;
- une carte qui renvoie aux pièces de chaque lieu ;
- le JT à trier ;
- la frise ;
- le carnet de théories ;
- un interrogatoire croisé ;
- le film final.

Le labo, les photos à fouiller, la perquisition minutée, les lieux à clé et le témoin qui disparaît ne sont pas ajoutés. Ils demanderaient des indices nouveaux, et donc changeraient l'histoire.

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

1. Imprimez les PDF du dossier `print/` (enquête 1), `print/la-servante/` (enquête 2) ou `print/le-dernier-ferry/` (enquête 3) sur du A4, en recto seul, à 100 %.
2. Glissez chaque acte dans une enveloppe.
3. Un joueur scanne le QR code de la note de saisine et crée la partie.
4. Il relie les autres téléphones depuis **Équipe → Relier un téléphone**.

## Développement

```bash
npm install
npm run build:all                  # construit les trois enquêtes dans docs/, docs/la-servante/ et docs/le-dernier-ferry/
npm run validate                   # enquête 1 : ~1 750 contrôles de cohérence (calculs, horaires, alibis, répartition, fuites)
npm run validate:ep2               # enquête 2 : ~1 720 contrôles (recalcule chaque réponse à partir du texte des pièces)
npm run validate:ep3               # enquête 3 : ~1 690 contrôles (dont carte, labo, frise, JT, confrontations, film)
npm test                           # tests de bout en bout : enquêtes 1, 2 et 3, extensions des enquêtes 1 et 2, corrections
npm run test:ep3                   # enquête 3 : les 14 mécaniques, horloge simulée
npm run test:corrections           # coupure / reconnexion, légendes du tableau, précédent / suivant après transmission
BASE_URL=https://exemple/ npm run print            # PDF de l'enquête 1 dans print/
BASE_URL=https://exemple/ npm run print:ep2        # PDF de l'enquête 2 dans print/la-servante/
BASE_URL=https://exemple/ npm run print:ep3        # PDF de l'enquête 3 dans print/le-dernier-ferry/
BASE_URL=https://exemple/ node src/build/check-print.mjs   # décode et vérifie chaque QR code des PDF (EPISODE=2 ou 3)
npm run serve                      # aperçu sur http://localhost:8080/
```

Toutes les commandes du dossier `src/build/` choisissent l'enquête avec la variable `EPISODE` (`1` par défaut, `2` pour La Servante, `3` pour Le Dernier Ferry). Les enquêtes sont listées dans `episodes.json`.

`case.json` est la seule source de l'enquête 1. Pour l'enquête 2, les sources sont dans `episodes/la-servante/src/`, et `node episodes/la-servante/make-case.mjs` les assemble dans `episodes/la-servante/case.json`. L'enquête 3 suit le même principe avec `episodes/le-dernier-ferry/make-case.mjs`. Ses mécaniques nouvelles sont décrites dans `episodes/le-dernier-ferry/src/ext.mjs`. Celles des enquêtes 1 et 2 sont dans `episodes/neuvieme-source-ext.mjs` et `episodes/la-servante/ext.mjs` (champ `ext` de `episodes.json`). Le moteur commun est dans `src/app/features.js`. L'application publiée se trouve dans `docs/` (GitHub Pages). Le contenu des actes II et III, de la tablette, de la messagerie et de l'épilogue y est chiffré en AES-GCM : on ne peut pas le lire avant d'avoir trouvé le code correspondant.

# Le sens de la marche — conception (donne la solution)

Décor : le Nocturne, train de nuit n° 4099, bloqué par une congère en pleine forêt, nuit du vendredi 9 au samedi 10 février 2029. Quarante-trois passagers, aucune maison à moins de 25 km. L’enquête se joue de 3 h à 7 h, heure où le chasse-neige libère la voie.

## L’idée

Les traces dans la neige n’ont pas bougé : **c’est le train qui a reculé**, d’une voiture. Et le mort, retrouvé dehors, porte des chaussons secs. Honoré Arvieux, veilleur de nuit, a été frappé à bord, dans le fourgon, vingt-cinq minutes avant l’arrêt.

Trente ans plus tôt, c’est lui qui avait sauvé douze personnes d’une avalanche. Un autre a reçu la médaille : Alban Montclar, qui n’était même pas dans le train.

## Ce qui s’est passé

| Heure | Fait | Pièces |
|---|---|---|
| 1999, 23:31 | Alban descend téléphoner à Saint-Elme et rate le départ | C04 |
| 1999, 0:47 | Avalanche au PK 214, voiture 15, la dernière. Honoré sauve onze voyageurs et un bébé, Ilan. La mère, Nour Meskine, meurt | C01, C02 |
| 21:40 | Honoré cache Ilan dans la voiture 15, derrière le plomb n° 4471 | B04 |
| 0:11 → 0:39 | Sept paires de souliers, quatre minutes chacune | A08, A09, C05 |
| 0:41 | Il pose sa veste sur Clotilde, somnambule, puis passe la porte 14/15 | B06, C07, C12 |
| 0:43 | Alban le suit, en chaussettes | B06, C07 |
| 0:46 | Honoré ouvre la porte de côté pour jeter sa rose : l’alarme sonne | A07, C07 |
| **0:47** | Coup de marteau brise-vitre. La casquette et la rose tombent au PK 214 | A12, A14, B01, B08 |
| 0:50 → 0:57 | Delphine efface l’alarme, puis trouve Alban, qui dit « une secousse » | C07, C08 |
| 1:12 | Le train s’arrête | A14 |
| 1:25 → 1:34 | Alban porte le corps au grand sapin, avec les bottes du fourgon | A05, B09, C06, C07 |
| 1:56 → 1:58 | Sur ordre écrit de Delphine, le train recule de 26 m : la voiture 15 prend la place du fourgon devant les traces | B02, B12, C08 |
| 2:20, 2:35 | Le corps est trouvé, puis Ilan : il est accusé | A01, B04 |

Pente humaine : Alban allait dire non, un photographe a été plus rapide. Honoré ne voulait ni l’argent ni la médaille. « Demain, il faudra dire le nom » : il parlait de Nour, il manquait son nom sur la stèle (C09). Alban a cru qu’il parlait du sien.

Delphine a protégé un accident, quarante emplois et un train. Elle ne savait pas pour le marteau.

## Énigmes

| Acte | Énigme | Pièces | Réponse |
|---|---|---|---|
| I | Un pas dans la neige | A03, A08 | On l’a porté |
| I | Le sens des pas | A05, A03 | Chargé à l’aller, à vide au retour |
| I | Quatre minutes par paire | A08, A09 | 0 h 39 |
| I (verrou) | Une rose, une casquette | A12, A14 | 0 h 47 |
| II | La poussière | B01, B08, B09 | Marteau brise-vitre |
| II | Vers l’avant | B06, B10, A04 | Le fourgon |
| II | Pas d’un mètre | B02, B10, B12 | 26 m |
| II (verrou) | La bonne voiture | A05, B01, B02, B10 | Le fourgon |
| III | L’ordre des heures | B11, A08, C01 | MERCI HONORÉ |
| III | Trois bips | A07, B10, C07, C08 | Delphine Lachenal |
| III | Recomptez | C01, C02, C03, C04 | Il n’a sauvé personne |

## Pourquoi une seule solution

Le coup est porté dans le fourgon, à 0 h 47, train en marche. Il faut une clé pour y entrer, et il n’en existe que quatre (A06) : Honoré est la victime, Delphine est à la radio sur le poste fixe de la voiture 12 (A07), Gildas presse la pédale de la locomotive (B13). Il reste Alban, qui avait rendez-vous à 0 h 45, ment sur l’heure de ses souliers et fait sécher des chaussettes de la même laine que dans les bottes (C05, C06, test ADN).

Honoré n’a fait entrer personne d’autre : la porte 14/15 se verrouille derrière chacun, et elle s’ouvre à la clé deux fois avant le coup, à 0:41 et à 0:43 (C07). Les quatre autres suspects n’ont pas de clé, et chacun a son alibi : Ilan sous scellé (B04), Zacharie à sa caisse (C11), Hortense à sa sonnette (B03), Clotilde assise au bar, endormie (C12).

Complice : seule la cheffe de bord peut ordonner un recul (B10), l’ordre est signé (C08), l’alarme est effacée avec son code (C07).

## Petits secrets innocents

Ilan cherchait le nom de sa mère. Zacharie offre à boire, la nuit, à ceux qui pleurent. Hortense est l’une des onze. Gildas a reculé sans le dire au régulateur. Clotilde vend des matelas et marche en dormant. Les onze étaient à bord pour dire merci.

## Informations secrètes des rôles (dans aucune pièce)

- Chef de groupe : « Avec le bruit du train, il n’a rien dû entendre venir » — Alban sait qu’il roulait.
- Technicien : un pétale de rose blanche dans la manche d’Honoré.
- Confident : Ilan connaissait déjà la berceuse.
- Analyste : le sac de 1999, déposé aux objets trouvés pour son propriétaire.

## Technique

Illustrations : `src/render/illus-nocturne.mjs` (les points chauds suivent `src/ext.mjs`). En réalité augmentée, le sol est fixe et les voitures glissent de 600 px, une longueur. Sauvegarde : préfixe `sm`. Le validateur recalcule chaque réponse depuis le texte des pièces.

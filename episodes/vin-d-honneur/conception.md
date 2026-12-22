# Vin d’honneur — Un mariage au château de Malbrune

> Document de conception. **Il contient toute la solution.** Ne le lisez pas si vous voulez jouer.

Épisode 7 du jeu d’enquête coopératif. Même format que les épisodes 3 à 6 : 1 à 4 joueurs, téléphones reliés par QR code, 3 h 30 à 4 h, 14 ans et plus, trois actes, 40 pièces, 11 énigmes, 7 suspects, une accusation sur 100 points. Tout se joue en ligne ; les PDF restent une option papier.

## Le décor

Le château de Malbrune, domaine viticole sur une île de la Vernelle, près de Saint-Aubrac (lieux fictifs). Samedi 30 octobre 2027 : mariage de Diane de Malbrune et de Maxence Thibault. À 22 h 15, la crue ferme le seul pont : cent invités et le personnel sont bloqués. Dans la nuit, on passe à l’heure d’hiver : à 3 h, il est de nouveau 2 h (01:00 UTC). Enquête le dimanche 31, de 14 h à la réouverture du pont, à 18 h. Les joueurs sont la brigade de recherches de Rochebrac, arrivée par bateau.

Numéros fictifs : `06 39 98 …` (mobiles) et `03 53 48 …` (fixes). Préfixe de sauvegarde : `vh`. Le livret de règles n’imprime pas de code d’accès : il renvoie au guide de l’hôte du kit.

## Résumé

Aurélien de Malbrune, gérant du domaine et frère de la mariée, a poussé Armand Thévenet, expert en vins et parrain du marié, du haut de la galerie de l’Horloge. Il vendait de faux magnums « 1929 » ; Thévenet, qui avait certifié la seule bouteille d’origine, a reconnu le faux au vin d’honneur et lui laissait la nuit pour avouer avant de porter plainte le mardi. Sa compagne secrète, Solène Carpentier, organisatrice du mariage, a eu l’idée de la mise en scène : profiter de l’heure vécue deux fois pour faire croire que Thévenet était mort une heure plus tard.

- **Comment** : poussé en arrière par-dessus le parapet (A01, A03, B01).
- **Pourquoi** : les faux « 1929 » (C02, C11, C12), 216 000 € encaissés (B12, C01), la plainte annoncée (C04, B13).
- **Quand** : 00:40:22 UTC, soit 2 h 40 heure d’été, avant le changement d’heure. Le projecteur n° 3 est brisé par la chute (A14) ; la montre s’arrête à 2 h 40 (A12).
- **Où** : la galerie de l’Horloge.
- **Mise en scène** : faux SMS au marié, faux témoignage, téléphone reposé sur la galerie, alibi au photomaton pour le second 2 h 40.

## La nuit, minute par minute

| UTC | Heure affichée | Fait |
|---|---|---|
| 00:31:05 | 2 h 31 (été) | Thévenet entre dans la tour (A05, B02). La valse a commencé (B09). |
| 00:36:40 | 2 h 36 (été) | Aurélien arrive par la chapelle et passe au pied de l’escalier (A05). |
| 00:38 | 2 h 38 (été) | Toast d’Aurélien : absent (B06, B09). |
| **00:40:22** | **2 h 40 (été)** | **Chute (A14).** |
| 00:44:15 | 2 h 44 (été) | Aurélien ressort avec le téléphone (A05, B02) ; la seconde flûte est cachée dans l’escalier. |
| 00:46 | 2 h 46 (été) | Jaquette au vestiaire (C13). |
| 00:49:40 | 2 h 49 (été) | Il reparaît à l’image (B09). |
| 00:53:10 | 2 h 53 (été) | À la régie avec Solène (B02, B06). |
| 01:00 | 3 h → 2 h | Changement d’heure. |
| 01:12:30 | 2 h 12 (hiver) | SMS au marié depuis la régie (A09, B02, C06). |
| 01:20 – 01:25 | 2 h 20 (hiver) | Solène porte le téléphone à la galerie (A05, B02, C07). |
| 01:36 – 01:46 | 2 h 36 (hiver) | Le marié monte, ne trouve personne (A05). |
| 01:41 | 2 h 41 (hiver) | Aurélien au photomaton, bande n° 214 (B07). |
| 02:10 | 3 h 10 (hiver) | Le gardien découvre le corps (A13). |

## Les suspects

| Nom | Rôle | Vérité |
|---|---|---|
| Aurélien de Malbrune | Gérant, frère de la mariée | **Coupable** |
| Solène Carpentier | Organisatrice | **Complice** : à la régie avec le DJ au moment de la chute (A10), puis faux SMS et faux témoignage |
| Maxence Thibault | Marié, filleul | Valse filmée de 00:30:40 à 00:47:10 UTC (B09, A07). Il cache être monté une heure plus tard. |
| Diane de Malbrune | Mariée | Valse filmée (B09, A07). Elle cache la dispute. |
| Hugues de Malbrune | Châtelain | Au téléphone avec la préfecture de 00:28 à 00:47 UTC (B03). Il cache avoir vu les étiquettes. |
| Béatrice Thévenet | Épouse séparée | Photomaton, bande n° 189 à 02:41 (été) (B07). Elle cache un appel. |
| Gaspard Roussel | Gardien | Au pont de 00:25 à 00:58 UTC (B03). Aucun mensonge. |

## Chaîne de preuves

1. Acte I : la montre ne dit pas de quel 2 h 40 il s’agit (A12, A11) ; Thévenet a été poussé (A01, A03) ; à 20 h 40 à Montréal, les mariés valsent (A07) ; le projecteur date la chute à 00:40 UTC (A14) — verrou de l’acte II.
2. Acte II : le téléphone du mort arrive à la régie à 2 h 53 (été) (B02, B06) ; la bande d’Aurélien date du second 2 h 41 (B07) ; il manque son toast (B06, B09) ; on a fait vivre la victime une heure de trop — verrou de l’acte III. La seconde flûte se trouve à la lampe dans l’escalier à vis.
3. Acte III : les messages effacés et le témoin du porche désignent Solène (C03, C07) ; la chaux du parapet est sur la jaquette (C05, C09, C13) ; les « 1929 » sont faux (C02, C11, C12) ; l’argent est chez Aurélien (C01).

## Rôles (information orale propre à chaque profil)

- Chef de groupe (terrain) : Aurélien a troqué sa jaquette grise contre un blazer bleu.
- Légiste (scientifique) : un brin de laine grise sous l’ongle de la victime.
- Enquêtrice (interrogatoire) : Solène et Aurélien sont en couple en secret.
- Analyste (archives) : la porte de la chapelle s’est ouverte à 00 h 35 et 00 h 45 UTC.

## Mécaniques

Reprises de l’épisode 6 : test ADN unique (seconde flûte, 12 min), réalité augmentée de la galerie, plan 3D (sans la clé de famille, il faut traverser la cour sous les yeux des fumeurs), appel de la capitaine (trois questions), reconstitution aux téléphones en temps universel (Aurélien, Solène, Béatrice), aveu en direct d’Aurélien (trois mensonges : l’alibi, la tour, les vins), fouille à la lampe de l’escalier à vis, perquisition minutée de la réserve du chai, examen du corps en vidéo, confrontation Maxence / Solène, frise en UTC, JT de Vernelle TV, procès éclair, film final.

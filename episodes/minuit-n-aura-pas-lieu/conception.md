# Minuit n’aura pas lieu — conception (donne la solution)

Décor : réveillon masqué au palais Orphéa, à Saint-Ombre (ville fictive), dimanche 31 décembre 2028. L’enquête se joue de 20 h à minuit, heure où la juge rouvre les portes.

## L’idée

Neuf cents personnes ont vu un **costume**, pas un homme. La victime, Achille Beaudoin, muet en public, est morte depuis trente-six minutes quand la salle l’applaudit. Le tueur est sa « voix », Octave Delorme.

## Ce qui s’est passé

| Heure | Fait | Pièces |
|---|---|---|
| 2022–2027 | Octave invente six gagnants de la tombola et garde 6 × 60 000 € | C01, C02, C07 |
| 18:12, 18:16 | Achille, puis Octave, entrent sous la piste (discours à relire) | B02, C04 |
| **18:24** | Coup de clé à croissant. Le Rebours s’arrête à 5 h 36 de minuit, la planche 24 est devant le pilier | A12, A14, B09, B12 |
| 18:27 | Octave appelle Héloïse : « Achille a bu » | C03 |
| 18:32 | Héloïse prend le costume n° 2 | C06, C12 |
| 18:33 → 18:42 | La malle de Casimir porte le corps à la loge (121 = 43 + 78 kg) | B02, B11, A05, A08, A04 |
| 18:46 | Octave se fait soigner la main | C09 |
| 19:00 | Héloïse compte à la place du mort | A03, C06 |
| 19:14 | Octave lui ordonne de se taire | C03 |
| 19:20 | Casimir est trouvé près du corps | A01 |

Pente humaine : la première année, le vrai gagnant n’est jamais venu ; Octave a gardé l’argent « en attendant ». Achille ne soupçonnait pas Octave : il lui a demandé son aide.

## Énigmes

| Acte | Énigme | Pièces | Réponse |
|---|---|---|---|
| I | Pas un grain d’or | A09, A12 | Ce costume n’était pas en scène |
| I | Neuf | A03, A14 | Quelqu’un d’autre |
| I | L’arche graduée | A03, A05 | 13 |
| I (verrou) | Le Rebours | A12, A14 | 18 h 24 |
| II | Le croissant | B01, B08, B09 | Clé à croissant |
| II | Cent vingt et un kilos | B02, B11, A05 | 78 |
| II | La malle voyage | B02, A04, A08 | 18 h 42 |
| II (verrou) | La planche 24 | A12, B12, B09 | Dessous de piste |
| III | Les douze coups | B10, B12 | AUCUN GAGNANT |
| III | Sous le chapeau | A03, A05, C12, C06 | Héloïse Vautrin |
| III | Et le gagnant est… | C01, C02, C07, C04 | Gagnants inventés |

## Pourquoi une seule solution

Quatre clés du dessous de piste (A06) : Achille est la victime, Héloïse est en direct à la radio sur la ligne fixe de son bureau (A07), Idriss est attaché dans la coupole (B13). Il reste Octave, sans alibi (B04), blessé par l’engrenage (C09, test ADN), une chemise tachée de sciure rouge dans sa loge (C05). Casimir est filmé (B03), Solange est avec le régisseur (B04), Margot est sur chaque image (A08), Gaspard vend des billets (C08) ; aucun n’a la clé.

Complice : 1 m 93 − 22 cm = 1 m 71 (A03, A05, C12), longs cheveux roux (C06), clé de la réserve (A06), appel de 18:27 (C03).

## Petits secrets innocents

Casimir a les mains qui tremblent. Idriss prépare une demande en mariage. Solange croit perdre la mémoire. Le gâteau de Margot est en carton. Gaspard a acheté quarante billets.

## Informations secrètes des rôles (dans aucune pièce)

- Chef de groupe : Octave a parlé d’un « coup de clé » avant tout le monde.
- Technicien : une pastille pour la voix dans la bouche d’un muet.
- Confident : « Ce soir, j’ouvre la bouche. »
- Analyste : la visite d’Achille au commissariat.

## Technique

Illustrations : `src/render/illus-orphea.mjs` (les points chauds suivent `src/ext.mjs`). Sauvegarde : préfixe `mm`. Le validateur recalcule chaque réponse depuis le texte des pièces.

# Le Chef de Rang : le kit à imprimer

`Le-Chef-de-Rang-kit-a-imprimer.pdf` : 21 pages A4 à imprimer, découper et jouer.

| Pages | Contenu |
|---|---|
| 1 | Couverture |
| 2-3 | Règles |
| 4 | Guide de l'hôte et carte Mémo |
| 5-6 | Exemple de partie |
| 7 | Feuille de score à photocopier |
| 8-16 | 80 cartes Ingrédient |
| 17-21 | 40 cartes Menu |

À imprimer à 100 % (« taille réelle »), en recto seul. Les cartes font 63 × 88 mm, le format des pochettes de cartes à jouer.

## Refaire le PDF

Les règles, les listes et l'exemple sont dans `contenu.md`. Après une modification, relancer (il faut Playwright et Chromium, et poppler pour la vérification) :

```bash
node construire.mjs
```

```bash
node verifier.mjs
```

Les adaptations au papier sont dans `RETOUCHES`, en haut de `textes.mjs` ; le guide de l'hôte et le mémo sont à la fin du même fichier.

Police : Bricolage Grotesque, lue dans `../qui-en-veut/site/`, licence dans `../qui-en-veut/site/licences.txt`.

# Qui en veut ? Le kit à imprimer

`Qui-en-veut-kit-a-imprimer.pdf` : 20 pages A4 à imprimer, découper et jouer.

| Pages | Contenu |
|---|---|
| 1 | Couverture |
| 2-3 | Règles |
| 4 | Guide de l'hôte |
| 5-14 | 60 cartes Objet |
| 15-18 | 24 cartes Commande |
| 19 | Feuille de score |
| 20 | Carte Mémo |

À imprimer à 100 % (« taille réelle »), en recto seul.

## Refaire le PDF

Les cartes, les règles et le guide sont lus dans `../qui-en-veut/`. Si le jeu change, relancer (il faut Playwright et Chromium, et poppler pour la vérification) :

```bash
node construire.mjs
```

```bash
node verifier.mjs
```

Seuls les passages qui parlent du téléphone sont retirés. Leur liste est dans `RETOUCHES`, en haut de `textes.mjs`.

Police : Bricolage Grotesque, licence dans `../qui-en-veut/site/licences.txt`.

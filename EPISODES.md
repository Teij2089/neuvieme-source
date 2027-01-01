# Jeu d'enquête « La Neuvième Source » — Fichier de référence des épisodes

But de ce fichier : donner à Claude, en une seule lecture, tout ce qu'il doit savoir pour créer un nouvel épisode identique en qualité et en structure aux précédents, sans relire tout le dépôt. À mettre à jour après chaque nouvel épisode (nouvelle ligne dans le tableau, version, PR, tests).

Dépôt : Teij2089/neuvieme-source — Site en ligne : https://teij2089.github.io/neuvieme-source/

## Paramètres standard de chaque épisode (ne changent jamais)

- 1 à 4 enquêteurs, durée 3 h 30 à 4 h, 14 ans et plus.
- 3 actes, environ 40 pièces à conviction, 11 énigmes, 7 suspects.
- Une seule solution, entièrement déductible des pièces (pas de hasard, pas de connaissance extérieure).
- Jouable en ligne sans imprimer ; l'impression est une option.
- PDF d'impression générés dans print/<slug>/, complets, sans aucun « undefined ».
- QR codes présents et lisibles dans les PDF.
- Code d'accès propre à l'épisode, format MOT-1234 : seule l'empreinte (hash) va dans le dépôt ; le code en clair n'apparaît QUE dans le résumé final de la session Claude.
- Le code maître d'Anthony doit aussi débloquer le nouvel épisode.
- Ne jamais casser : codes existants, sauvegardes des joueurs, QR codes, liens directs, invitations, mises à jour automatiques.
- À chaque épisode : monter la version du jeu, lancer tous les tests (ils doivent passer), ouvrir une PR, résumé final court.
- Réponses courtes, pas de long résumé. Effort au maximum.

## Les 17 épisodes existants (au 24 décembre 2026)

| N° | Titre | Slug | Décor | Version |
|----|-------|------|-------|---------|
| 1 | La Neuvième Source | (racine) | Le mystère fondateur | — |
| 2 | La Servante | la-servante | Théâtre de la Licorne | — |
| 3 | Le Dernier Ferry | le-dernier-ferry | Criée de Port-Ennor, le ferry comme heure limite | — |
| 4 | La Nuit des Automates | la-nuit-des-automates | Automates et mécanismes | — |
| 5 | Hors antenne | hors-antenne | Studio radio/TV | — |
| 6 | Neige noire | neige-noire | Neige, huis clos hivernal | — |
| 7 | Vin d'honneur | vin-d-honneur | Mariage au château de Malbrune, inondation | 5.3.0 |
| 8 | Cent jours de nuit | cent-jours-de-nuit | Station antarctique Orsel | 5.4.0 |
| 9 | Sous silence | sous-silence | Sous-marin La Mélusine | 5.5.0 |
| 10 | La cloche a menti | la-cloche-a-menti | Monastère de Roquevent | 5.6.0 |
| 11 | Minuit n'aura pas lieu | minuit-n-aura-pas-lieu | Réveillon au palais Orphéa | 5.7.0 |
| 12 | Le sens de la marche | le-sens-de-la-marche | Train de nuit bloqué par la neige | 5.8.0 |
| 13 | Un souffle de trop | un-souffle-de-trop | Base lunaire, oxygène compté | 5.9.0 |
| 14 | En double aveugle | en-double-aveugle | Laboratoire pharmaceutique, zone stérile, essai clinique, badges | 5.10.0 |
| 15 | Personne n'a sonné | personne-n-a-sonne | Hôpital de nuit, sonnettes, chambre 13 disparue | 5.11.0 |
| 16 | La Dame du pont huit | la-dame-du-pont-huit | Paquebot de luxe en pleine mer, ponts jumeaux, canots, soirée de gala | 5.12.0 |
| 17 | Noyer le poisson | noyer-le-poisson | Aquarium géant, tunnel de verre, nuit en pyjama, bassin des marées, portes étanches fermées | 5.13.0 |

Structure type d'un épisode (calquée sur les précédents) : page verrouillée par le code d'accès, présentation du décor et de la victime, 3 actes qui débloquent progressivement pièces et interrogatoires, examens cliquables sur les pièces, carnet d'enquête partagé, accusation finale avec vote, révélation de la solution.

## Mécaniques générales ajoutées avec l'épisode 15 (v5.11.0)

- Écoutes téléphoniques (`ext.taps`) : on écoute un appel d'un suspect et on relève la phrase clé.
- Preuves en 3D (`ext.objects3d`) : l'objet se tourne et se zoome, les détails se relèvent dessus.
- Relevé bancaire (`ext.banks`) : on coche les lignes suspectes d'une pièce « relevé ».
- Épisodes 1 à 14 : contenus dans `episodes/retro-six.mjs`, sans changer ni l'histoire, ni la solution, ni les PDF. Écoute et objet 3D partout ; relevé dans les épisodes 3 à 10, ceux où une pièce bancaire s'y prête.
- Nouvel épisode : déclarer ces trois listes directement dans son `ext.mjs`.

## L'application 3D (dossier `3d/`, à part)

Une deuxième application, « Sous tous les angles », publiée sur le même site : https://teij2089.github.io/neuvieme-source/3d/. Mêmes règles et mêmes mécaniques que ci-dessus, tout en 3D (bureau de chaque joueur, scène de crime en vue orbitale, preuves à prendre en main). Elle ne partage avec le jeu d'origine que son moteur, lu sans être modifié, et le code maître.

| N° | Titre | Slug | Décor | Version |
|----|-------|------|-------|---------|
| 3D-1 | Grandeur nature | 3d/grandeur-nature | Atelier d'une vieille dame et sa ville miniature, bourg du haut Jura sous la neige | 3D 1.0.0 |
| 3D-2 | Un quart de tour | 3d/un-quart-de-tour | Plateforme pétrolière en mer du Nord, la nuit, dans la tempête | 3D 1.1.0 |
| 3D-3 | Le dos tourné | 3d/le-dos-tourne | Vieille banque de 1911 et sa salle des coffres, la nuit de sa fermeture, porte blindée à minuterie | 3D 1.2.0 |
| 3D-4 | À tour de rôle | 3d/a-tour-de-role | Château fort, la nuit d'une fête médiévale, pont-levis levé jusqu'au matin, grosse tour et escalier en vis | 3D 1.4.0 |

- Tout est dans `3d/` (sources) et `docs/3d/` (site). Un épisode 3D ne change rien au jeu d'origine : ni `episodes.json`, ni `access.json`, ni la version de `package.json`.
- Pas de dossier imprimé pour les épisodes 3D.
- Mode d'emploi complet : `3d/README.md`. Modèles à suivre : `3d/episodes/grandeur-nature/`, `3d/episodes/un-quart-de-tour/`, `3d/episodes/le-dos-tourne/` et `3d/episodes/a-tour-de-role/`.
- Consigne type : « Lis EPISODES.md et 3d/README.md. Crée l'épisode 3D N. Décor choisi par Anthony : [DÉCOR]. »

## Corrections déjà intégrées (ne pas régresser)

- Épisode 1 : une ancienne partie ne doit plus débloquer l'épisode sans code.
- Cases à cocher : un message entrant ne doit pas décocher les cases des joueurs (corrigé, PR #11, v5.4.1).
- Boutons d'examen « + » des pièces : doivent fonctionner sur tous les épisodes (corrigé, PR #14, v5.6.1).
- Nouveau joueur : juste après le code, l'encadré « Comment jouer » (3 étapes, un exemple) et le bouton « Commencer l'enquête », qui ouvre le premier document (A01), ou la scène de l'acte I dans les épisodes 3D. Le même encadré est derrière le bouton « ? », sur tous les écrans. Un joueur qui revient ne revoit pas l'encadré (v5.14.0, 3D 1.3.0). Pour un nouvel épisode : vérifier que l'exemple de l'encadré (parti à 14 h, ticket à 15 h) n'est ni un alibi ni une preuve de l'enquête.
- Générateur de PDF : garde anti-« undefined » en place (PR #10) ; notes sous certains tickets lisibles sur fond sombre (épisodes 3, 11, 12).

## Après la création d'un épisode (côté Aurum, pas Claude)

- Le code en clair du résumé final est rangé par Aurum dans le fichier des codes (hors dépôt, jamais en public).
- Aurum prépare le kit Etsy correspondant (ZIP de 7 PDF, environ 80 pages guide inclus, 5 visuels 2000×2000, code uniquement en page 2 du guide de l'hôte), le montre à Anthony, et ne publie qu'après sa validation du prix et du contenu.
- Prix actuels de la boutique SSECORP : 6 € l'enquête, Pack 5 à 20 €, Pack 10 à 30 € (ne pas changer sans l'accord d'Anthony).

## Consigne type pour un nouvel épisode (à envoyer à Claude)

« Lis d'abord le fichier de référence des épisodes (EPISODES.md dans le dépôt). Crée l'épisode N avec les paramètres standard du fichier. Décor choisi par Anthony : [DÉCOR]. [Consignes particulières éventuelles.] »

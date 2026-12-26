# Chasse-briques

Un outil qui repère les bonnes affaires LEGO sur Vinted France. Il regarde les pages publiques de
recherche, apprend le prix habituel de chaque set, et vous écrit une alerte quand une annonce est
nettement moins chère. Il n'achète rien, n'écrit à personne et ne se connecte à aucun compte.

- [À savoir avant de commencer](#à-savoir-avant-de-commencer)
- [Installer](#installer)
- [Lancer](#lancer)
- [Lire les alertes](#lire-les-alertes)
- [Noter ses achats et ses ventes](#noter-ses-achats-et-ses-ventes)
- [Régler](#régler)
- [Si Vinted refuse l'outil](#si-vinted-refuse-loutil)
- [Les fichiers](#les-fichiers)
- [En cas de souci](#en-cas-de-souci)
- [Ce que l'outil ne sait pas faire](#ce-que-loutil-ne-sait-pas-faire)

## À savoir avant de commencer

**Vinted interdit les outils automatiques.** Ses [conditions d'utilisation][cgu] n'autorisent ni robot
ni extraction de données sans son accord écrit, même pour lire. Celui-ci est lent, se présente sous son
vrai nom et s'arrête au premier refus, mais cela ne le rend pas autorisé. Le lancer est votre décision.
La commande `importer`, elle, se passe de robot : c'est vous qui ouvrez les pages
(voir [Si Vinted refuse l'outil](#si-vinted-refuse-loutil)).

**Il n'a pas encore vu le vrai site.** Il a été construit et testé sur de fausses pages, qui imitent
celles de Vinted. Commencez donc par `verifier`, expliqué plus bas.

**Les gains sont des estimations.** Le prix habituel est le prix *demandé* dans les annonces, pas le prix
payé. Vos ventes réelles, une fois notées, le corrigent.

**Acheter pour revendre régulièrement est une activité commerciale.** Elle se déclare, et Vinted réserve
alors la vente aux [comptes Pro][pro]. Le gain affiché ne compte pas vos cotisations, sauf si vous les
indiquez dans les réglages (`revente_pourcent`).

[cgu]: https://legal-assets.vinted.com/legal/terms/fr/fr-FR/terms-and-conditions-v13.pdf
[pro]: https://www.vinted.fr/help/1120
[micro]: https://www.economie.gouv.fr/entreprises/micro-entreprise-auto-entreprise-charges-sociales

## Installer

Il faut une machine Linux avec Python 3.9 ou plus récent. Rien d'autre à installer. Pour vérifier :

```bash
python3 --version
```

Décompressez l'archive, d'un double-clic ou avec cette commande, puis entrez dans le dossier :

```bash
python3 -m zipfile -e chasse-briques.zip .
```

```bash
cd chasse-briques
```

Créez vos réglages à partir de l'exemple :

```bash
cp configuration.exemple.ini configuration.ini
```

Voyez ce que l'outil sait faire, sur de fausses annonces et sans Internet (quelques secondes) :

```bash
python3 chasse.py demo
```

Le résultat est dans le dossier `demo`. Ouvrez surtout `demo/alertes.md`.

Si vous le souhaitez, lancez les tests. La dernière ligne doit dire `OK` :

```bash
python3 -m unittest
```

## Lancer

**1. Vérifier.** L'outil contrôle vos réglages, puis lit deux vraies pages Vinted (deux à cinq minutes) :

```bash
python3 chasse.py verifier
```

- « Tout se lit bien » : passez à la suite.
- « Vinted n'accepte pas l'outil » : voir [Si Vinted refuse l'outil](#si-vinted-refuse-loutil).
- « Lecture incomplète » ou « la page ne ressemble pas à ce qui est attendu » : la présentation du site a
  changé, la lecture est à réparer. Une copie des pages est gardée dans `donnees/pages_inattendues` : c'est
  elle qu'il faut pour réparer.

**2. Surveiller.** Dans un terminal, jusqu'à Ctrl+C :

```bash
python3 chasse.py surveiller
```

**3. Pour que tout tourne seul**, demandez plutôt à la machine de faire une tournée par heure. Tapez :

```bash
crontab -e
```

et ajoutez cette ligne, avec le bon chemin :

```
7 * * * * cd ~/chasse-briques && python3 chasse.py tournee > /dev/null
```

Pour tout arrêter, retirez cette ligne.

Une tournée dure une dizaine de minutes, parce que l'outil attend de 30 à 90 secondes entre deux pages.
Il lui faut environ une journée pour faire le tour de toutes vos recherches et connaître les prix, et une à
deux semaines pour estimer la vitesse de revente.

Pour savoir où il en est :

```bash
python3 chasse.py etat
```

## Lire les alertes

Elles sont dans `donnees/alertes.md`, les plus récentes en haut.

| Alerte | Ce que cela veut dire |
| --- | --- |
| BONNE AFFAIRE | un set au moins 30 % sous son prix habituel |
| LOT INTÉRESSANT | un lot au moins 30 % sous sa valeur à la pièce |
| VENDEUR QUI BRADE | au moins 4 annonces à bas prix du même vendeur en 48 heures ; elles sont toutes listées |
| ⚠ AVERTISSEMENT | le prix est tentant, mais il y a un drapeau rouge |
| SURVEILLANCE ARRÊTÉE | Vinted a refusé une page |

Chaque alerte pose le calcul :

```
Prix demandé                                   45,00 €
+ Frais Vinted (payés par l'acheteur)           2,95 €
+ Frais de port moyens                          4,50 €
+ Frais de revente estimés                      1,00 €
= Coût total                                   53,45 €
Prix de revente conseillé                      89,00 €
GAIN NET ESTIMÉ                               +35,55 €   (68 % de la mise)
```

**Le score**, sur 100, additionne trois notes, puis retire les risques :

| Critère | Points | Comment |
| --- | --- | --- |
| Prix | 50 | 25 points à −30 %, 50 points à −60 % ou mieux |
| Vitesse de revente | 25 | 25 points si la moitié des annonces partent en 3 jours, 0 à partir de 45 jours, 12 si on ne sait pas |
| État annoncé | 25 | de 25 points (neuf avec étiquette) à 5 (satisfaisant) |
| Risques | en moins | vendeur mal noté, pièces manquantes ou jaunies, annonce ancienne malgré son prix… |

En dessous de 50, pas d'alerte.

**Les drapeaux rouges** changent l'alerte en avertissement :

- vendeur inscrit depuis moins de 30 jours et sans aucun avis ;
- vendeur sans aucun avis dont l'ancienneté n'est pas affichée (Vinted la montre rarement) ;
- prix au moins 65 % sous le prix habituel ;
- texte qui propose de payer ou de discuter hors de Vinted ;
- set annoncé neuf, mais décrit comme incomplet ou abîmé ;
- numéro de set différent dans le titre et dans la description.

Pour chaque bonne affaire, une annonce de revente est préparée dans `donnees/brouillons`. Ce que l'outil
ne peut pas savoir reste entre crochets, à compléter une fois le colis ouvert.

## Noter ses achats et ses ventes

Chaque alerte de bonne affaire se termine par la commande à taper si vous l'achetez. Par exemple :

```bash
python3 chasse.py achat 990000000125
```

L'outil propose le prix et les frais qu'il connaît : Entrée pour accepter, ou tapez le vrai montant. Il
donne un numéro à l'achat. Quand c'est vendu :

```bash
python3 chasse.py vente 1
```

Dès la première vente, le prix de référence de ce set se rapproche du prix que vous avez vraiment obtenu.
À partir de cinq ventes, tous les prix conseillés en profitent.

Le bilan de la semaine passée s'écrit tout seul dans `donnees/bilans`. Pour voir celui de la semaine en
cours :

```bash
python3 chasse.py bilan
```

Les autres commandes :

| Commande | Ce qu'elle fait |
| --- | --- |
| `python3 chasse.py prix` | prix habituels de tous les sets connus |
| `python3 chasse.py prix 75192` | détail d'un set et ses annonces les moins chères |
| `python3 chasse.py brouillon 75192` | annonce de revente pour un set que vous avez déjà |
| `python3 chasse.py achats` | vos achats et ce qu'ils ont rapporté |
| `python3 chasse.py --help` | la liste complète |

## Régler

Tout se règle dans `configuration.ini`, où chaque ligne est expliquée. Les plus utiles :

| Vous voulez… | Changez… |
| --- | --- |
| suivre d'autres sets ou thèmes | les parties `[zone …]` |
| des affaires plus ou moins nettes | `seuil_affaire` (30 = 30 % sous le prix habituel) |
| moins d'alertes, mais meilleures | `seuil_alerte` (60 au lieu de 50) |
| un gain minimal | `gain_net_minimum` |
| un calcul plus juste | `port_moyen`, `revente_fixe`, et `revente_pourcent` (12,3 pour les [cotisations][micro] d'un micro-entrepreneur en 2026) |
| moins d'avertissements sur les débutants | `sans_avis_suffit = non` |
| mieux estimer le vrac | `prix_kilo`, `prix_figurine`, `prix_100_pieces` |

Les valeurs de `[lots]` sont des hypothèses de départ. Corrigez-les d'après ce que vous revendez vraiment.

Chaque recherche coûte une page, et l'outil s'en permet 150 par jour. Au-delà, il ne plante pas : il
espace ses passages. `verifier` vous dit combien vos zones en demandent.

Après un changement, relancez `verifier`, puis `surveiller` si vous l'utilisez (`tournee` relit les
réglages à chaque fois).

## Si Vinted refuse l'outil

Au premier refus ou contrôle anti-robot, l'outil s'arrête, l'écrit dans le journal et dans les alertes, et
ne demande plus rien pendant 24 heures. Avec la ligne `crontab`, il réessaie ensuite tout seul ; avec
`surveiller`, relancez-le. Après trois refus de suite, il attend votre décision :

```bash
python3 chasse.py reprendre
```

Il n'y a rien dans l'outil pour contourner un refus, et c'est voulu. S'il est refusé dès la première page,
il le sera sans doute toujours.

**L'autre solution : enregistrer vous-même des pages.** L'analyse, les prix et les alertes sont les mêmes.

1. Dans votre navigateur, faites une recherche sur vinted.fr, triée par « Le plus récent ».
2. Enregistrez la page avec Ctrl+S, au format « Page web complète », dans un dossier, par exemple `~/vinted`.
3. Donnez ce dossier à l'outil :

```bash
python3 chasse.py importer ~/vinted
```

Enregistrez aussi la page des annonces tentantes : elle contient les avis du vendeur, donc de quoi
déclencher un drapeau rouge. Pour qu'un set ait un prix habituel, il faut avoir importé au moins cinq
annonces de ce set, de vendeurs différents.

## Les fichiers

Tout ce que l'outil retient est dans `donnees` :

| Fichier | Contenu |
| --- | --- |
| `alertes.md` | les alertes ; vous pouvez l'annoter ou l'effacer, il en recommence un |
| `bilans/` | un bilan par semaine |
| `brouillons/` | les annonces de revente préparées |
| `journal.log` | tout ce que l'outil a fait, heure par heure |
| `chasse.db` | la base : annonces, prix, achats, ventes |
| `pages_inattendues/` | les pages que l'outil a mal lues |

Pour une sauvegarde, copiez `donnees` et `configuration.ini`. Pour installer une nouvelle version, remplacez
tout le reste et gardez ces deux-là.

## En cas de souci

| Message | Que faire |
| --- | --- |
| « Je ne trouve pas la configuration » | créez-la avec la commande `cp` affichée |
| « réglage inconnu, ignoré » | une faute de frappe dans `configuration.ini` ; l'outil propose le bon nom |
| « en pause jusqu'au… » | Vinted a refusé une page : attendez cette date (avec `surveiller`, relancez-le ensuite) |
| « la page ne ressemble pas à ce qui est attendu » | une fois de temps en temps, ce n'est rien ; à chaque page, la lecture est à réparer |
| « pas de réponse exploitable » | coupure d'Internet ou panne chez Vinted : la prochaine tournée réessaiera |
| « Une autre tournée est déjà en cours » | normal si `surveiller` et `crontab` tournent en même temps : gardez-en un seul |
| aucune alerte | regardez `etat` et `prix` : sans prix habituel, pas de bonne affaire. Suivez des sets, pas seulement des thèmes |

Le détail d'une erreur est toujours à la fin du journal :

```bash
tail -n 50 donnees/journal.log
```

## Ce que l'outil ne sait pas faire

- Reconnaître un set dont le numéro n'est pas dans le titre. Il ne regarde pas les photos.
- Voir plus de 96 annonces par recherche : il ne lit que la première page, la plus récente.
- Savoir si une annonce a été vendue ou seulement retirée. La vitesse de revente compte les deux, sauf quand le
  vendeur remet le même set en ligne dans les trois jours.
- Connaître le vrai prix d'un port : il prend une moyenne. Pour un très gros set, regardez le montant affiché.
- Repérer un vendeur malhonnête qui a de bons avis. Vérifiez toujours les photos avant d'acheter.

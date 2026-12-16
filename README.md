# La Neuvième Source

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

Chaque téléphone garde toute la partie en mémoire. Si une liaison se coupe, il suffit de relier les téléphones à nouveau : ils se resynchronisent.

Les événements passent de proche en proche : il n'est pas nécessaire que chaque téléphone soit relié à tous les autres.

## Jouer

1. Imprimez les PDF du dossier `print/` sur du A4, en recto seul.
2. Glissez chaque acte dans une enveloppe.
3. Un joueur scanne le QR code de la note de saisine et crée la partie.
4. Il relie les autres téléphones depuis **Équipe → Relier un téléphone**.

## Développement

```bash
npm install
npm run validate                   # build + 1 750 contrôles de cohérence (calculs, horaires, alibis, calendrier, répartition, fuites)
npm test                           # tests de bout en bout : solo complet, 2, 3 et 4 téléphones reliés
BASE_URL=https://exemple/ npm run print   # PDF dans print/
node src/build/check-print.mjs     # décode et vérifie chaque QR code des PDF
npm run serve                      # aperçu sur http://localhost:8080/
```

`case.json` est la seule source de l'affaire. L'application publiée se trouve dans `docs/` (GitHub Pages). Le contenu des actes II et III, de la tablette, de la messagerie et de l'épilogue y est chiffré en AES-GCM : on ne peut pas le lire avant d'avoir trouvé le code correspondant.

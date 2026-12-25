// Le dos tourné — enveloppe 2 : quatorze pièces.
const E2 = { where: 'Enveloppe 2.', unlockedBy: 'Énigme « L’heure du bonsoir » (fin de l’acte I).' };

export default [
  {
    id: 'B01', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'audio', title: 'Écoute n° 2 — l’horloger', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 2 — vendredi 1er décembre 2034, 5 h 05 — du 06 39 98 45 12 (R. Chabert) vers le 02 61 91 45 03 (L. Chabert)',
      lines: [
        { sp: 'Lucienne Chabert', t: 'Rodrigue ? Il est cinq heures. Qui est mort ?' },
        { sp: 'Rodrigue Chabert', t: 'Edmée, maman. … Ils m’ont fait signer un papier.' },
        { sp: 'Lucienne Chabert', t: 'Et tu l’as lu ?' },
        { sp: 'Rodrigue Chabert', t: 'Tu sais bien que non.' },
        { sp: 'Lucienne Chabert', t: 'Oh, mon grand. Qu’est-ce qu’il y avait, dessus ?' },
        { sp: 'Rodrigue Chabert', t: '**Que rien ne manque dans ma mallette. Il me manque un mouvement, maman. Celui de rechange. Et j’ai signé.**' },
        { sp: 'Lucienne Chabert', t: 'Dis-leur que tu ne sais pas lire. Ce n’est pas un crime.' },
        { sp: 'Rodrigue Chabert', t: 'Il n’y avait qu’Edmée qui le savait. Elle me lisait tout. Même… Enfin, tout. Maintenant, je ne sais même plus ce que j’ai dans ma poche.' }
      ],
      voices: { 'Lucienne Chabert': { pitch: 0.96, rate: 0.92 }, 'Rodrigue Chabert': { pitch: 0.8, rate: 0.95 } }
    },
    clue: { proves: 'Il manque un mouvement de minuterie dans la mallette restée au sous-sol. Rodrigue Chabert ne sait pas lire : il a signé sans comprendre. Et il a dans sa poche un billet que personne ne lui a lu.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B02', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’autopsie', support: 'Rapport du médecin légiste',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL', ref: 'Vendredi 1er décembre 2034, 5 h 15', title: 'EDMÉE ESCOFFIER, 62 ANS',
      sections: [
        { h: 'Deux chocs, un seul geste', p: ['À la tempe gauche, neuf marques rondes, l’une au-dessus de l’autre, espacées de **onze millimètres**. À la tempe droite, une arête de marbre, bien droite. Les deux chocs sont du même instant : sa tête était entre les deux. **C’est ce qui arrive à un doigt, dans une porte.**'] },
        { h: 'Pas à 20 h 10', p: ['Elle est restée couchée sur le dos, sans bouger, **pendant plus d’une heure**, avant qu’on la trouve. Le carrelage a laissé son dessin sur l’envers de sa manche.', 'Quelqu’un l’a tirée d’un mètre, en faisant attention. **Il lui a fermé les yeux, et il lui a remis ses lunettes.**'] },
        { h: 'La mort', p: ['Immédiate. Et elle souriait. Cela n’a pas sa place dans un rapport, alors je l’écris en petit.'] }
      ],
      sign: 'Dr H. Malzac'
    },
    clue: { proves: 'Elle est morte bien avant 20 h 10, la tête prise entre une arête de marbre et une rangée de perles, comme dans une porte. Celui qui l’a couchée là la connaissait, et il l’aimait bien.', excludes: 'Le malaise de 20 h 10, et l’alibi des sept témoins.', ...E2 }
  },
  {
    id: 'B03', act: 2, profile: 'scientifique', duo: 'B', type: 'table', title: 'Neuf perles', support: 'Mesures du laboratoire',
    content: {
      org: 'LABORATOIRE — MESURES', title: 'QU’EST-CE QUI A DES PERLES, DANS CETTE BANQUE ?', intro: 'Neuf marques rondes, espacées de onze millimètres. La brigadière Lafourcade a mesuré tout ce qui porte des perles de métal, avec la règle de M. Diop. Elle s’est perdue deux fois.',
      cols: ['Objet', 'Une perle tous les…'],
      rows: [['Rampe du grand escalier', '14 mm'], ['Cadre de la pendule', '8 mm'], ['Grille des guichets', '25 mm'], ['Collier de Mme Desormeaux', '7 mm'], ['**Tranche des grandes glaces du couloir**', '**11 mm**']],
      notes: ['La tranche, c’est la baguette de laiton qui finit le bord de la glace. **Les quatre glaces ont la même.** Le laboratoire ne peut pas dire laquelle.', 'Une glace accrochée à un mur ne frappe personne. Il faudrait qu’elle bouge.']
    },
    clue: { proves: 'Ce qui a frappé la tempe gauche, c’est le bord d’une des quatre grandes glaces du couloir.', excludes: 'Le pied-de-biche, le marteau, et tout ce que l’on imagine d’habitude.', ...E2 }
  },
  {
    id: 'B04', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'book', title: 'La notice des quatre glaces', support: 'Notice de 1911',
    content: {
      title: 'NOTICE DES QUATRE GLACES', edition: 'Maison Quintard, miroitiers — pour le Comptoir Saint-Éloi, 1911', intro: '« La maison qui n’a pas les moyens d’un gardien peut toujours en installer le reflet. »',
      cols: ['Article', 'Texte'],
      rows: [
        ['1', 'Posées en biais aux quatre coins, les glaces mènent le regard tout autour de la salle forte. De la porte, **le préposé voit les quatre côtés sans quitter sa chaise**. Tout au bout, il se voit lui-même, de dos.'],
        ['2', 'Chaque glace est montée **comme une porte**, sur des gonds. Rabattue, elle ferme le couloir : le regard ne tourne plus, il **revient sur ses pas**.'],
        ['3', 'Un contrepoids la ramène toujours en place, en quatre secondes, sans un bruit. Pour la garder rabattue, on passe le crochet. Il se défait **des deux côtés**.'],
        ['4', 'En cas d’alerte, rabattre les quatre glaces. Le voleur se trouve enfermé avec lui-même. L’effet est excellent.'],
        ['5', 'Salle forte : la combinaison de la trappe de secours est gravée **à l’intérieur**, sur une plaque, pour celui qui s’y laisserait enfermer.']
      ],
      footer: 'À la main, dans la marge : « Ne pas oublier de dire bonsoir. E. E., 2003. »'
    },
    clue: { proves: 'Les glaces s’ouvrent et se ferment comme des portes. Rabattue, une glace renvoie le regard d’où il vient : de la porte forte, on ne se voit plus de dos, on se voit de face.', excludes: 'L’idée que la caméra est tombée en panne.', ...E2 }
  },
  {
    id: 'B05', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'invoice', title: 'Quatre mouvements', support: 'Facture et vérification',
    content: {
      company: 'Horlogerie Vanier', addr: ['Rue du Cadran, Besançon', 'Tél. 03 53 01 58 14'], title: 'FACTURE', client: 'Comptoir Saint-Éloi, à M. R. Chabert',
      lines: [['Mouvements de minuterie pour porte forte, les quatre', '1 480,00'], ['Petites clés de remontage, carrées, les quatre', '32,00']], total: '1 512,00',
      notes: ['Livré le lundi 4 septembre 2034 : trois pour la porte forte, un de rechange.', '**Un mouvement ne compte que des heures entières, de 1 à 120.** À zéro, il retire son pêne tout seul. Il ne sonne pas.'],
      check: { title: 'Compté par la brigadière Lafourcade, vendredi, 5 h 20', cols: ['Où', 'Mouvements', 'Petites clés'], rows: [['Sur la porte forte', '3', '—'], ['Dans la mallette de M. Chabert', '**0**', '**3**'], ['Déclaré par M. Chabert', '« Rien ne manque. »', '—']] }
    },
    clue: { proves: 'Il manque un mouvement et une petite clé carrée. Un mouvement retient un pêne pendant un nombre entier d’heures, puis il le lâche, en silence.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B06', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'La photo de 19 h 07', support: 'Téléphone de Farah Nasri',
    content: {
      ref: 'Téléphone de Farah Nasri — jeudi 30 novembre 2034, 19 h 07',
      plates: [{ img: 'photo-verriere', alt: 'Vu de très haut, entre deux lustres, le sol sombre du hall. Au milieu, un grand rectangle de lumière. À trois de ses coins, un trait en biais ; au quatrième, un trait droit, et une ombre.', caption: '**19 h 07.** Jamais envoyée. **On voit le dessus des lustres.** Elle avait écrit : « On dirait une enveloppe », puis elle a effacé. Elle nous a dit qu’elle fermait des cartons aux archives. **Aux archives, il n’y a pas de fenêtre.**' }]
    },
    clue: { proves: 'À 19 h 07, vu d’en haut, l’une des quatre glaces du couloir n’est pas en biais comme les autres. Et derrière elle, il y a une ombre.', excludes: 'Farah Nasri, qui tient l’appareil.', ...E2 }
  },
  {
    id: 'B07', act: 2, profile: 'terrain', duo: 'A', type: 'courrier', title: 'Les casiers dormants', support: 'Lettre du groupe Proxima',
    content: {
      from: ['Groupe Proxima', 'Délégation aux fermetures', '01 99 00 82 00'], to: ['Comptoir Saint-Éloi', 'À tout le personnel'], place: 'Paris', date: 'le 16 novembre 2034', subject: 'Objet : ouverture des casiers',
      body: [
        'La salle des coffres compte 240 casiers. 214 clients viendront vider le leur le **vendredi 1er décembre, à partir de 8 h 30**.',
        'Restent 26 casiers dits « dormants » : leurs titulaires sont morts, sans héritier. Chacun contient de l’argent, dont la banque a gardé la liste. **M. Montfort les ouvrira le premier, à 8 h 30, devant un huissier, et il recomptera.**',
        'D’ici là, personne ne doit y toucher.',
        '(Au bas de la page, cinq paraphes, « lu et compris » : B. C., A. B., F. N., I. D., E. E.)'
      ],
      sign: 'C. Montfort'
    },
    clue: { proves: 'À 8 h 30, on allait recompter l’argent de vingt-six casiers que personne ne réclame. Tous les employés le savaient depuis le 16 novembre.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'La blouse grise', support: 'Rapport du laboratoire',
    content: {
      org: 'LABORATOIRE — TISSUS', ref: 'Blouse de M. Ismaël Diop. Examen à distance : la brigadière tient la loupe, nous tenons les conclusions', title: 'UNE BLOUSE, DEUX PORTEURS',
      sections: [
        { h: 'Comment on l’a retrouvée', p: ['Sur une chaise, au guichet 3, **pliée en quatre**, le badge sur le dessus. M. Diop reconnaît qu’il n’a jamais rien plié de sa vie.'] },
        { h: 'Ce qu’il y a dessus', p: ['Aux genoux, du ciment : il a rampé. Dans le dos, une longue trace de graisse noire, la même que celle du **contrepoids des glaces**. Sur la manche droite, de la limaille d’acier.'] },
        { h: 'Dans la poche droite', p: ['Une toute petite **clé carrée**. Elle n’ouvre aucune serrure du Comptoir. M. Diop ne l’a jamais vue.'] },
        { h: 'Au col', p: ['De la sueur, et un cheveu clair. M. Diop a les cheveux noirs. On garde cela au frais : le jour où vous aurez un nom, nous aurons une réponse.'] }
      ],
      sign: 'P. Dargent'
    },
    clue: { proves: 'Quelqu’un a porté cette blouse pour ramper et forcer du métal, le dos contre un contrepoids de glace. Il a oublié dans la poche la petite clé d’un mouvement de minuterie.', excludes: 'Ismaël Diop, comme deuxième porteur.', ...E2 }
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'cctv', title: 'Le compteur du tube', support: 'Journal de la soufflerie',
    content: {
      cam: 'TUBE PNEUMATIQUE — SOUFFLERIE', period: 'Jeudi 30 novembre 2034, de 17 h à 21 h', note: 'La soufflerie note l’heure, le trajet et le poids. **Elle ne lit pas les billets.** Une navette avec un billet pèse 90 grammes.',
      rows: [
        ['17:05:20', 'Du bureau de Mme Escoffier au guichet 3. 90 g.', 'monte'], ['17:40:10', '**Du guichet 3 à l’atelier de l’horloger. 90 g.**', 'descend'],
        ['18:34:05', 'Du bureau de Mme Escoffier au guichet 3. 90 g.', 'monte'], ['18:47:30', 'Du bureau de Mme Escoffier au guichet 3. 90 g.', 'monte'],
        ['18:56:20', 'Du bureau de Mme Escoffier au guichet 3. 90 g.', 'monte'], ['19:04:10', 'Du bureau de Mme Escoffier au guichet 3. 90 g.', 'monte'],
        ['**20:17:40**', '**Du bureau de Mme Escoffier aux archives, station condamnée. 460 g.**', 'monte']
      ]
    },
    clue: { proves: 'Edmée Escoffier a envoyé cinq billets, et on les a tous. À 20 h 17, elle est morte, et une sixième navette part de son bureau : lourde, et vers un endroit où personne ne regarde.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B10', act: 2, profile: 'interrogatoire', duo: 'A', type: 'form', title: 'Une nuit au coffre', support: 'Fiche d’incident, 2025',
    content: {
      org: 'COMPTOIR SAINT-ÉLOI — FICHE D’INCIDENT', ref: 'Nuit du mercredi 12 au jeudi 13 novembre 2025. Classée sans suite', hand: true,
      fields: [
        ['Ce qui s’est passé', 'Un employé est resté enfermé dans la salle forte, **de 18 h 30 à 8 h 30**. Il rangeait, derrière la porte. Elle s’est fermée. Il a crié : elle pèse quatre tonnes.'],
        ['Son nom', 'Il demande qu’on ne l’écrive pas. Il dit que les clients riraient.'],
        ['Sa nuit', '« J’ai regardé tourner les trois minuteries, par-derrière. C’est très beau. **Au matin, je savais les remonter.** »'],
        ['Pourquoi ne pas être sorti par la trappe ?', 'Il a répondu : « Quelle trappe ? » C’est curieux. La combinaison est gravée sous son nez.'],
        ['Dommages', 'Aucun. Il a froid, et il a manqué l’anniversaire de sa fille. **Vingt ans, hier soir.**'],
        ['Suite', 'Un café. On n’en parle plus. Je l’ai promis, et je tiens mes promesses, même celles-là.']
      ],
      sign: 'E. Escoffier'
    },
    clue: { proves: 'En 2025, un homme a passé une nuit entière dans la salle forte. Il sait remonter une minuterie. Il a menti sur la trappe. Et sa fille a eu vingt ans ce soir-là.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'A', type: 'table', title: 'Et je ne vous embrasse pas', support: 'Relevé du standard et répondeur du journal',
    content: {
      org: 'COMPTOIR SAINT-ÉLOI — TÉLÉPHONE DE LA DIRECTION', title: 'APPELS DU JEUDI 30 NOVEMBRE 2034', intro: 'Le répondeur du « Courrier de Corvanne » garde tous ses messages. Nous les avons écoutés.',
      cols: ['Heure', 'Vers', 'Message'],
      rows: [
        ['18 h 58', 'Le Courrier de Corvanne, 02 61 91 24 24', 'Personne ne parle. On s’éclaircit la voix.'],
        ['**19 h 02**', 'Le Courrier de Corvanne, 02 61 91 24 24', '« Ici **Mme veuve Rossignol, 84 ans**. Je suis très en colère, et je vais vous dire pourquoi. »'],
        ['**19 h 09**', '—', 'Fin du message. « Et je ne vous embrasse pas. »'],
        ['19 h 31', 'Groupe Proxima, 01 99 00 82 00', '« Bénédicte Castellan. Tout est prêt pour demain. »']
      ],
      notes: ['De 19 h 02 à 19 h 09, **la voix ne s’arrête pas une seconde**. Elle respire deux fois.', 'Il n’y a pas de Mme veuve Rossignol à Corvanne. Depuis juin, le journal a reçu onze appels et quarante et une lettres contre la fermeture. Pour les lettres, l’écriture change. Pour les appels, c’est toujours le même téléphone.']
    },
    clue: { proves: 'De 19 h 02 à 19 h 09, Bénédicte Castellan est à son bureau, au téléphone. Et les clients en colère, c’est elle.', excludes: 'Bénédicte Castellan.', ...E2 }
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'ticket', title: 'La lettre n° 6', support: 'Ticket de l’enseigne',
    content: {
      shop: 'ENSEIGNE LUMINEUSE', addr: ['Comptoir Saint-Éloi', 'Façade, place de l’Horloge'], dt: 'Jeudi 30 novembre 2034',
      lines: [['Allumée à', '16:57'], ['Lettres allumées', '17 sur 17'], ['Défaut, lettre n° 6', '19:08'], ['Cause', 'fil défait à la main'], ['Lettres allumées', '16 sur 17']],
      pay: ['Prochaine visite :', 'annulée, fermeture définitive'], footer: ['PRIÈRE DE NE PAS MONTER', 'SUR LES LETTRES'], note: '« Depuis la place, on lit : COMPT IR SAINT-ÉLOI. La lettre est dans la mallette de M. Montfort, dans un pull. Q. L. »'
    },
    clue: { proves: 'À 19 h 08, quelqu’un dévisse la sixième lettre de l’enseigne, sur le balcon. Elle est dans la mallette de Cyprien Montfort.', excludes: 'Cyprien Montfort.', ...E2 }
  },
  {
    id: 'B13', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Edmée Escoffier, année 2034', support: 'Dossier du personnel',
    content: {
      org: 'COMPTOIR SAINT-ÉLOI — PERSONNEL', title: 'MME E. ESCOFFIER, 2034', intro: 'Poste : préposée aux coffres, sous-sol. **Nombre de postes au sous-sol : un.** Il n’y en a jamais eu deux.',
      cols: ['Date', 'Ce qui est noté'],
      rows: [
        ['Vendredi 3 mars', '**Bras gauche cassé.** Un plâtre pour six semaines. Vient travailler quand même.'],
        ['Vendredi 9 juin', 'Soixante-deux ans. Un gâteau, dans la salle du personnel. Elle en descend une part au sous-sol.'],
        ['Lundi 26 juin', '**Nouvelles lunettes, rouges.** Remboursées à moitié.'],
        ['Du 31 juillet au 18 août', 'Congés, à La Baule. Personne ne la remplace.'],
        ['Jeudi 12 octobre', 'Rage de dents. Reste jusqu’à la fermeture.']
      ],
      notes: ['En 31 ans, aucun retard. Dans la case « Remarques », quelqu’un a écrit : « Parle toute seule. » Quelqu’un d’autre a ajouté : « Et alors ? »']
    },
    clue: { proves: 'Edmée Escoffier travaillait seule au sous-sol. Ses malheurs de l’année ont des dates : un plâtre, des lunettes, des vacances, une dent.', excludes: 'L’existence d’une deuxième préposée.', ...E2 }
  },
  {
    id: 'B14', act: 2, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'Elle a changé de lunettes', support: 'Boîte à biscuits de Farah Nasri',
    content: {
      ref: 'Boîte à biscuits de Farah Nasri. Billets d’Edmée Escoffier, année 2034',
      lines: [
        '« **3 mars.** La collègue aussi s’est cassé le bras. Le même que moi. Je ne lui en demandais pas tant.',
        '**9 juin.** C’est aussi son anniversaire. Je lui ai proposé la moitié de ma part de gâteau. Elle n’a rien dit, alors j’ai tout mangé.',
        '**26 juin.** Elle a changé de lunettes. De dos, on ne voit que les branches. Elles sont rouges. Cela lui va très bien.',
        '**21 août.** Rentrée de vacances. Elle est bronzée jusqu’à la nuque. Je ne lui demande pas où elle est allée : j’ai ma petite idée.',
        '**12 octobre.** Elle n’a pas ouvert la bouche de la journée. Moi non plus.',
        '**23 novembre.** Je lui ai demandé ce qu’elle ferait, après la fermeture. Elle avait l’air d’y réfléchir. »'
      ]
    },
    clue: { proves: 'Tout ce qui arrive à Edmée Escoffier arrive à la collègue, le même jour. On ne la voit que de dos.', excludes: 'Rien seul.', ...E2 }
  }
];

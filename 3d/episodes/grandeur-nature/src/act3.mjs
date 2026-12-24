// Grandeur nature — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Énigme « À quelle distance ? » résolue.') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'audio', title: 'Écoute n° 3 — la chambre 14', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 3 — samedi 22 janvier 2033, 15 h 20 — du 03 53 01 60 14 (résidence Les Tilleuls) vers le 06 39 98 16 43 (A. Chastain)',
      lines: [
        { sp: 'Renée Chastain', t: 'Aimé ? C’est maman.' },
        { sp: 'Aimé Chastain', t: 'Je travaille, maman.' },
        { sp: 'Renée Chastain', t: 'Tu as pleuré.' },
        { sp: 'Aimé Chastain', t: 'J’ai pris froid. Au belvédère.' },
        { sp: 'Renée Chastain', t: '**Justement. Hier, tu n’as pas fait ta lampe.** Tous les soirs, de là-haut, tu l’allumes trois fois pour moi. Hier, j’ai attendu. Rien.' },
        { sp: 'Aimé Chastain', t: 'Il neigeait. Tu n’as pas pu la voir.' },
        { sp: 'Renée Chastain', t: 'Il neigeait aussi le soir de ta naissance, et je t’ai très bien vu.' },
        { sp: 'Aimé Chastain', t: '[Il ne répond pas.]' },
        { sp: 'Renée Chastain', t: 'Elle est trop belle, cette chambre, tu sais. Je ne t’avais rien demandé, mon grand.' }
      ],
      voices: { 'Renée Chastain': { pitch: 1.12, rate: 0.84 }, 'Aimé Chastain': { pitch: 0.98, rate: 1 } }
    },
    clue: c3('Tous les soirs, Aimé Chastain fait signe à sa mère, du belvédère, avec sa lampe. Vendredi, il ne l’a pas fait : il n’y était pas.', 'L’alibi du belvédère.')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Trois grains de poussière', support: 'Planche du laboratoire',
    content: {
      ref: 'Une poussière collée au fond d’un appareil laisse une petite ombre, toujours au même endroit, sur toutes ses photos. C’est une signature.',
      plates: [
        { img: 'ciel', alt: 'Un coin de ciel sombre, très agrandi : trois petites taches forment un triangle.', caption: '**Le ciel de la photo du soir, agrandi.** En haut à droite : trois taches, en triangle.' },
        { img: 'poussiere-1', alt: 'La place de l’Église, un jour d’hiver.', caption: 'Photo **1**. La place de l’Église, au marché de Noël.' },
        { img: 'poussiere-2', alt: 'La mairie sous la neige.', caption: 'Photo **2**. La mairie, pour la carte de vœux.' },
        { img: 'poussiere-3', alt: 'La fontaine et les maisons du haut du bourg.', caption: 'Photo **3**. Le haut du bourg, à la première neige.' },
        { img: 'poussiere-4', alt: 'La rue Basse, avec ses maisons, avant les travaux.', caption: 'Photo **4**. La rue Basse, avant les travaux.' },
        { img: 'poussiere-5', alt: 'L’école et sa cour.', caption: 'Photo **5**. L’école, le jour de la rentrée.' }
      ]
    },
    clue: c3('Les photos 1, 3 et 4 portent les trois mêmes taches que la photo du soir : elles viennent du même appareil.', 'Les autres appareils de la commune.')
  },
  {
    id: 'C03', act: 3, profile: 'interrogatoire', duo: 'A', type: 'book', title: 'Le registre des figurines', support: 'Registre de Blanche Aubertin',
    content: {
      title: 'REGISTRE DES HABITANTS', edition: 'Maquette de Merlevent — tenu par B. Aubertin depuis 1993',
      intro: '« Un socle rond pour les gens d’ici. Un socle carré pour ceux qui mesurent. **Un socle à six côtés pour la mairie** : c’est plus stable, et ils en ont besoin. »',
      cols: ['N°', 'Habitant', 'Socle', 'Largeur'],
      rows: [
        ['1', 'F. J. — « On commence par le plus important. »', 'rond', '14 mm'],
        ['3', 'Lambert Oudinot', 'carré', '14 mm'],
        ['9', 'Geneviève Tournier', 'six côtés', '**18 mm**'],
        ['16', 'Aimé Chastain', 'six côtés', '**16 mm**'],
        ['21', 'Ernest Perrodin', 'rond', '14 mm'],
        ['24', 'Naïma Belhadj', 'rond', '14 mm'],
        ['25', 'Mina Belhadj', 'rond', '12 mm'],
        ['31', 'Zélie Mercadier', 'rond', '14 mm']
      ],
      footer: 'Dernière ligne du registre : « Moi ? Je n’ai pas le temps. »'
    },
    clue: c3('Deux figurines seulement ont un socle à six côtés : la maire (18 mm) et le secrétaire de mairie (16 mm).', 'Toutes les autres figurines, pour le rond nu à six côtés.')
  },
  {
    id: 'C04', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'bank', title: 'Le compte de Combe-Noire Études', support: 'Relevé de compte',
    content: {
      bank: 'BANQUE DES HAUTS PLATEAUX', title: 'RELEVÉ DE COMPTE — 1ER OCTOBRE 2032 AU 20 JANVIER 2033', holder: 'COMBE-NOIRE ÉTUDES', account: 'Études de sol — 8, allée des Tilleuls, chambre 14',
      cols: ['Date', 'Opération', 'Sortie (€)', 'Entrée (€)'],
      rows: [
        ['04/10/2032', 'Virement — Commune de Merlevent, « étude de sol, n° 1 »', '', '26 600,00'],
        ['05/10/2032', 'Résidence Les Tilleuls — chambre 14, vue montagne', '3 420,00', ''],
        ['18/10/2032', 'Virement — Commune de Merlevent, « étude de sol, n° 3 »', '', '30 400,00'],
        ['28/10/2032', 'Frais de tenue de compte', '9,00', ''],
        ['05/11/2032', 'Résidence Les Tilleuls — chambre 14, vue montagne', '3 420,00', ''],
        ['15/11/2032', 'Virement — Commune de Merlevent, « étude de sol, n° 5 »', '', '20 900,00'],
        ['29/11/2032', 'Virement — Commune de Merlevent, « étude de sol, n° 9 »', '', '43 700,00'],
        ['06/12/2032', 'Résidence Les Tilleuls — chambre 14, vue montagne', '3 420,00', ''],
        ['13/12/2032', 'Virement — Commune de Merlevent, « étude de sol, n° 11 »', '', '17 100,00'],
        ['20/12/2032', 'Perce-Neige, fleuriste — abonnement, tous les dimanches', '96,00', ''],
        ['05/01/2033', 'Résidence Les Tilleuls — chambre 14, vue montagne', '3 420,00', ''],
        ['10/01/2033', 'Virement — Commune de Merlevent, « étude de sol, n° 7 »', '', '34 200,00'],
        ['14/01/2033', 'Retrait d’espèces', '200,00', ''],
        ['17/01/2033', 'Jardinerie du Lac — un rosier', '18,50', '']
      ],
      footer: 'Aucune étude de sol n’a été déposée en mairie. Aucun salarié n’est déclaré.'
    },
    clue: c3('À chaque maison démolie, la commune verse une « étude de sol » à une société qui n’a jamais étudié aucun sol. Total : 172 900 €.', 'Une erreur de calcul : six virements, un par maison.')
  },
  {
    id: 'C05', act: 3, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'À chacun sa maison', support: 'Liste cachée sous la table',
    content: {
      ref: 'Enveloppe glissée sous le plateau de la maquette — écriture de Blanche Aubertin',
      lines: [
        'Pour dimanche, 11 h. À chacun sa maison, avec sa vraie surface.',
        'Le 1, Mme Cuenot : **84 m²**.',
        'Le 3, M. Thiévent : **102 m²**.',
        'Le 5, Mme Lachiche : **76 m²**.',
        'Le 7, Ernest : **96 m²**, sans compter l’escalier, qui est une œuvre d’art.',
        'Le 9, les Grosjean : **120 m²**.',
        'Le 11, Mlle Vuillemin : **68 m²**.',
        'Mesurées deux fois, au mètre, du temps où elles tenaient debout.',
        'Personne ne mesure sa maison. On l’aime, on ne la mesure pas. Alors je l’ai fait pour eux.'
      ]
    },
    clue: c3('Les vraies surfaces des six maisons. Comparées aux actes (B04) : 14, 16, 11, 18, 23 et 9 m² ont disparu, soit 91 m².', 'Des erreurs de mesure : il manque toujours quelque chose, jamais l’inverse.')
  },
  {
    id: 'C06', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'form', title: 'Qui est Combe-Noire Études ?', support: 'Extrait du registre des sociétés',
    content: {
      org: 'REGISTRE DES SOCIÉTÉS', ref: 'Extrait demandé le 22 janvier 2033',
      fields: [
        ['Nom', 'COMBE-NOIRE ÉTUDES'],
        ['Activité', 'Études de sol'],
        ['Créée le', '12 juillet 2032'],
        ['Adresse', '8, allée des Tilleuls, chambre 14'],
        ['Gérante', 'Mme Renée CHASTAIN, 90 ans'],
        ['Salariés', '0'],
        ['Signature', '« R. Chastain », **par procuration : A. Chastain, son fils**']
      ]
    },
    clue: c3('La société qui reçoit l’argent est au nom de Renée Chastain, 90 ans. C’est son fils Aimé qui signe.', 'Tous ceux qui n’ont pas la procuration.')
  },
  {
    id: 'C07', act: 3, profile: 'interrogatoire', duo: 'A', type: 'invoice', title: 'La chambre avec vue', support: 'Facture et cahier de nuit',
    content: {
      company: 'Résidence Les Tilleuls', addr: ['8, allée des Tilleuls', 'Tél. 03 53 01 60 90'], title: 'FACTURE DE JANVIER', client: 'Mme Renée Chastain, chambre 14',
      lines: [['Chambre, vue sur le belvédère', '2 980,00'], ['Repas, sans épinards', '440,00']], total: '3 420,00',
      notes: ['« Mme Chastain a changé de chambre en octobre. Avant, elle voyait le parking. »'],
      check: { title: 'Cahier de nuit — vendredi 21 janvier', cols: ['Heure', 'Note de la veilleuse'], rows: [
        ['22 h 15', 'Mme Chastain est à sa fenêtre. Elle attend la lampe de son fils.'],
        ['22 h 45', '**Toujours rien au belvédère. Pas une lumière.** On voit pourtant bien la montagne, malgré la neige.'],
        ['23 h 20', 'Elle ne veut pas se coucher. Elle a laissé sa lampe allumée, à elle. « Au cas où il aurait oublié la sienne. »']
      ] }
    },
    clue: c3('La chambre coûte 3 420 € par mois, depuis octobre. Et la veilleuse confirme : vendredi soir, il n’y avait personne au belvédère.', 'L’alibi du belvédère.')
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le rond à six côtés', support: 'Photos prises à la loupe',
    content: {
      ref: 'Maquette, vue de très près. Blanche Aubertin a neigé sur toute la moitié nord, en montant sur l’escabeau à 22 h 20.',
      plates: [
        { img: 'rond', alt: 'Une cour minuscule, toute blanche, avec une petite place nue à six côtés.', caption: 'La cour de l’atelier, dans la maquette. De la fausse neige partout. Sauf là : une place nue, **à six côtés, large de 16 millimètres**. Une figurine se trouvait ici pendant qu’il neigeait. On l’a reprise après.' },
        { img: 'figurine16', alt: 'Une figurine en manteau bleu, debout sur la neige du belvédère.', caption: 'Le belvédère de la maquette. **La figurine n° 16 est posée sur la neige.** Dessous, la couche est intacte : elle est arrivée après.' },
        { img: 'figurine9', alt: 'Une figurine au cimetière, prise dans la neige.', caption: 'Pour comparer, la figurine n° 9, au cimetière. Elle a de la neige **jusqu’aux chevilles**, comme toutes les autres.' }
      ]
    },
    clue: c3('À 22 h 30, Blanche Aubertin a posé la figurine de son visiteur devant l’atelier. Socle à six côtés, 16 mm. Ensuite, on l’a déplacée au belvédère.', 'La figurine de la maire, dont le socle fait 18 mm.')
  },
  {
    id: 'C09', act: 3, profile: 'terrain', duo: 'A', type: 'courrier', title: 'Le camion de 17 h', support: 'Demande de travaux',
    content: {
      from: ['Commune de Merlevent', 'Secrétariat'], to: ['Services techniques'], place: 'Merlevent', date: 'samedi 22 janvier 2033, 7 h 50', subject: 'Objet : camion',
      body: [
        'Merci d’envoyer le camion à l’atelier, 4, rue du Puits, **aujourd’hui à 17 h**. La maquette doit partir à la déchetterie. C’est urgent. C’est pour la sécurité du public.',
        'Il n’est pas utile de trier. **Il n’est pas utile de garder les petites maisons.**',
        'Au feutre, en travers de la page : « Je n’ai jamais demandé cela. Qui a demandé cela ? G. T., maire. »'
      ],
      sign: 'Pour la maire, A. Chastain'
    },
    clue: c3('Aimé Chastain a commandé le camion huit heures après la mort de Blanche Aubertin, sans prévenir la maire. Il insiste sur les petites maisons.', 'La maire, comme auteur de cette demande.')
  },
  {
    id: 'C10', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'Le tableau des clés', support: 'Compteur de l’armoire à clés',
    content: {
      org: 'MAIRIE DE MERLEVENT', title: 'ARMOIRE À CLÉS — CLÉ N° 12, « ATELIER, COUR »', intro: 'L’armoire compte ses clés toute seule. Elle dit quand. Elle ne dit pas qui.',
      cols: ['Moment', 'Clé n° 12'],
      rows: [
        ['Jeudi 20 janvier', 'en place'],
        ['Vendredi 21, 17:40', '**sortie**'],
        ['Vendredi 21, 23:09', '**rendue**'],
        ['Samedi 22, 13:00', 'en place']
      ],
      notes: ['Trois personnes ont le code de l’armoire : Mme Tournier, M. Chastain, M. Oudinot.', 'Il n’existe qu’une autre clé de la cour : celle de Zélie Mercadier.']
    },
    clue: c3('Quelqu’un de la mairie a pris la clé de la cour à 17 h 40, et l’a rendue à 23 h 09, neuf minutes après le départ des chaussures 43.', 'Ernest Perrodin : il n’a ni clé ni code.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'Le carnet du chasse-neige', support: 'Carnet de route de Corentin',
    content: {
      org: 'DÉNEIGEMENT — CORENTIN, ENGIN N° 2', title: 'CARNET DE ROUTE — NUIT DU 21 AU 22 JANVIER',
      cols: ['Heure', 'Lieu', 'Ce que j’ai vu'],
      rows: [
        ['22:25', 'Rue Basse', 'M. Perrodin, debout dans le trou du 7. Je lui ai laissé un tas de sel. On fait ce qu’on peut.'],
        ['22:40', 'Montée du cimetière', '**Mme la maire, sur un pliant, devant une tombe. Elle lisait à voix haute.** J’ai coupé le gyrophare.'],
        ['22:46', 'Je redescends', 'Elle lisait toujours. Il était question d’un rond-point.'],
        ['22:55', 'Barrière du Belvédère', '**Fermée. Derrière, la neige est toute lisse. Pas une roue, pas un pied.** Dommage de l’abîmer. J’ai fait demi-tour.'],
        ['23:10', 'Ferme des Essarts', 'La voiture de l’infirmière. Une fenêtre allumée.'],
        ['00:35', 'Route de la vallée', 'Je monte le docteur et le monsieur des photos. Le docteur a chanté.']
      ]
    },
    clue: c3('À 22 h 55, personne n’est passé derrière la barrière du Belvédère. À 22 h 40 et à 22 h 46, Geneviève Tournier est au cimetière.', 'Geneviève Tournier et Naïma Belhadj. Et l’alibi d’Aimé Chastain.')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Où étaient-ils à 22 h 41 ?', support: 'Vérification des alibis',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE MERLEVENT', title: 'VÉRIFICATIONS, SAMEDI 22 JANVIER, 15 H 30',
      cols: ['Qui', 'Où', 'Comment le sait-on ?'],
      rows: [
        ['Geneviève Tournier', 'Cimetière', 'Vue par Corentin. Le thermos est encore sur la tombe.'],
        ['Lambert Oudinot', 'Rue du Puits', 'Filmé juste avant, et juste après.'],
        ['Zélie Mercadier', 'École', 'Alarme remise à 23 h 06. Ses pas dans la cour sont de 23 h 15.'],
        ['Fulbert Josse', 'Sacristie', 'Au téléphone fixe. Mme Yvette confirme : « Il compte encore un peu fort. »'],
        ['Naïma Belhadj', 'Ferme des Essarts', 'M. et Mme Bouvet confirment. La vache aussi.'],
        ['Ernest Perrodin', 'Chez Josiane', '**De 22 h 31 à minuit.** Cinq témoins, trois tisanes, une partie de cartes perdue.'],
        ['Aimé Chastain', 'Au belvédère, dit-il', '**Personne ne l’a vu.** Il montre sa photo.']
      ],
      notes: ['Moi, à 22 h 41, je dormais. Je m’en veux un peu. N. Faivre']
    },
    clue: c3('À 22 h 41, six personnes sur sept ont un témoin. Il en reste une : Aimé Chastain.', 'Geneviève Tournier, Lambert Oudinot, Zélie Mercadier, Fulbert Josse, Naïma Belhadj, Ernest Perrodin.')
  },
  {
    id: 'C13', act: 3, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'Le tiroir n° 1', support: 'Lettre jamais envoyée',
    content: {
      ref: 'Meuble aux figurines, tiroir n° 1, le seul qui fermait à clé — lettre datée du vendredi 21 janvier 2033, 18 h',
      lines: [
        'Fulbert,',
        'Je vous ai fait le premier, en 1993. J’ai recommencé vos mains onze fois. Je ne vous l’ai jamais dit.',
        'Le soir, quand vous éteignez l’église deux fois, je sais bien que c’est pour vérifier l’ampoule. Moi, je fais comme si c’était pour moi.',
        '**Mardi, j’ai parlé à Aimé Chastain. Je lui ai dit : « Dis-le avant dimanche, et je t’aiderai. »** Il a remonté ses lunettes, et il a promis. C’est un bon garçon. À l’école, il écrivait déjà les lettres des autres.',
        'Dimanche, je rends les maisons. Il y aura du gâteau. Après le gâteau, si vous n’avez rien à remonter, je voudrais vous demander quelque chose.',
        'Je ne sais pas danser. Vous m’apprendriez ?',
        'B.'
      ]
    },
    clue: c3('Mardi 18 janvier, Blanche Aubertin a prévenu Aimé Chastain : il avait jusqu’à dimanche pour tout avouer.', 'Une découverte par hasard : Aimé Chastain savait ce qui l’attendait.')
  }
];

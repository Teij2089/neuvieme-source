// La Servante — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de découverte et de constatations', support: 'PV dactylographié du commissariat',
    content: {
      org: 'POLICE NATIONALE — COMMISSARIAT DE VALMAURE', ref: 'PV n° 2026/1874 — Procédure : découverte de cadavre', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Dimanche 22 novembre 2026'], ['Rédacteur', 'Lieutenant Marc Tessier, OPJ'], ['Lieu', 'Théâtre de la Licorne, place du Marché-aux-Grains']],
      paras: [
        'À 6 h 52, le centre d’information et de commandement reçoit l’appel de Mme Odile FERRAND, agente d’entretien, signalant un corps dans le dessous de scène du Théâtre de la Licorne. Nous arrivons sur place à 7 h 10. Le médecin de garde, le Dr Hervé BASTIDE, requis à 7 h 12, arrive à 7 h 25.',
        'Le théâtre est privé de courant : le tableau électrique général est sur la position « coupé ». Seuls les blocs de secours sont allumés. Sur le plateau, **la servante** (lampe sur pied qui reste allumée la nuit sur la scène) est couchée sur le plancher, **fiche débranchée**, à deux mètres de sa prise.',
        'La **trappe 3** (1,20 m × 0,80 m), au centre-avant du plateau, est **ouverte**. Le sol de béton du dessous de scène se trouve 3,50 m plus bas.',
        'Dans le dessous, à l’aplomb de la trappe, le corps d’un homme est allongé face contre le sol. Il est identifié par Mme FERRAND comme celui de M. Bertrand LESCURE, 63 ans, directeur du théâtre. Il porte un costume sombre et une chemise blanche. Un émetteur de micro HF, étiqueté « 4 », est fixé à sa ceinture, interrupteur sur « marche », pile vide. Son téléphone, verrouillé, est dans la poche intérieure de sa veste.',
        'Large plaie à l’arrière du crâne. Les cheveux et le col de chemise sont **raides de sang séché**. Sous la tête, sur le béton, **très peu de sang** : une seule tache, de la taille d’une main.',
        'Le dos de la veste est couvert d’une **poussière grise** et de **traînées de graisse noire**. Le sol du dessous est balayé et propre.',
        'À quarante centimètres de la tête, une bougie de cire blanche est posée debout sur le béton, au milieu d’une flaque de cire figée. Mme FERRAND déclare l’avoir soufflée à son arrivée. **Longueur restante mesurée : 12,5 cm.**',
        'La porte des artistes et la porte du quai de déchargement sont fermées à clé. Aucune effraction.',
        'Le corps est transporté à l’institut médico-légal de Montverne à 10 h 05.'
      ],
      sign: 'Lt M. Tessier'
    },
    clue: c1('Trappe 3 ouverte ; servante débranchée ; très peu de sang sous la tête, sang séché dans les cheveux ; graisse noire et poussière grise au dos ; bougie de 12,5 cm.', 'La chute accidentelle (avec A02).')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat de constat de décès', support: 'Formulaire médical rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Établi sur réquisition du commissariat de Valmaure', hand: true,
      fields: [
        ['Nom et prénom du défunt', 'LESCURE Bertrand, né le 14/06/1963'],
        ['Date et heure de l’examen', '22/11/2026 — 7 h 30'],
        ['Lieu', 'Dessous de scène, Théâtre de la Licorne, Valmaure'],
        ['Constatations', 'Plaie contuse occipitale large, **ayant abondamment saigné**. Sang coagulé et sec dans les cheveux et sur le col. Rigidité installée aux quatre membres.'],
        ['Heure estimée du décès', 'Entre 23 h le 21/11 et 3 h le 22/11 (rigidité, température)'],
        ['Cause apparente', 'Traumatisme crânien, probablement consécutif à une chute d’environ 3,5 m par la trappe ouverte.'],
        ['Obstacle médico-légal', 'OUI — autopsie à prévoir']
      ],
      sign: 'Dr Hervé Bastide', stamp: 'Dr H. BASTIDE — Médecine générale — 4, rue des Cordiers — Valmaure'
    },
    clue: c1('La plaie a abondamment saigné, mais pas sur le sol où gît le corps : il a saigné ailleurs. Décès entre 23 h et 3 h.', 'Rien seul ; avec A01, la thèse de la chute sur place.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'A', type: 'photo', title: 'Planche photographique de la scène', support: 'Planche photo de l’identité judiciaire',
    content: {
      ref: 'Planche n° 1 — Identité judiciaire de Montverne — 22/11/2026, 7 h 50',
      plates: [
        { ill: 'dessous', caption: 'Photo 1 — Le dessous de scène, à l’aplomb de la trappe 3 ouverte. Le corps est retiré ; sa position est marquée à la craie. Sous l’emplacement de la tête, **une seule petite tache de sang**.' },
        { ill: 'bougie', caption: 'Photo 2 — La bougie, soufflée par Mme Ferrand. Règle graduée : **12,5 cm**. Sous la base, l’étiquette de l’accessoiriste : « Licorne — 30 cm ».' },
        { ill: 'servante', caption: 'Photo 3 — La servante, couchée sur le plateau, sa fiche arrachée de la prise de sécurité. L’ampoule est intacte.' }
      ]
    },
    clue: c1('Peu de sang sous la tête ; bougie de 12,5 cm, neuve à l’origine (30 cm) ; servante débranchée volontairement.', 'La chute sur place.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'B', type: 'map', title: 'Plan du Théâtre de la Licorne et durées de trajet', support: 'Plan de sécurité annoté et tableau des trajets',
    content: {
      ref: 'Théâtre de la Licorne — plan de sécurité incendie, révision 2025',
      ill: 'licorneplan',
      notes: [
        'La nuit, on n’entre côté scène que par la **porte des artistes** (digicode, journal en A06).',
        'Les **portes de la façade** (hall et foyer) sont sous **alarme**, mise en service par le régisseur à la fermeture.',
        'La **porte du quai de déchargement**, à l’arrière côté jardin, ferme **à clé**, sans digicode ni alarme. Ses gonds sont réputés pour **grincer**.',
        'La **porte de communication** entre la salle et la scène se ferme au code ; elle est verrouillée après le discours du soir de première.',
        'La **régie** (console lumière) est au fond de la salle, au premier balcon.',
        'Cage de scène : **plateau**, **dessous** (3,50 m plus bas), **galerie de chargement** côté jardin (5 étages par l’escalier de fer) et **gril**.',
        'Exutoires de désenfumage du toit : commande électrique seulement, depuis le tableau de sécurité.'
      ],
      table: {
        cols: ['Trajet', 'Distance', 'Durée'],
        rows: [
          ['Foyer → galerie de chargement (porte de communication, escalier de service)', '—', '5 min à pied'],
          ['Régie → galerie de chargement (porte de communication, escalier de service)', '—', '4 min à pied'],
          ['Porte des artistes → galerie de chargement (escalier de fer)', '—', '3 min à pied'],
          ['Plateau → galerie de chargement (escalier de fer)', '—', '3 min à pied'],
          ['Théâtre → bar Le Cénacle', '300 m', '4 min à pied'],
          ['Théâtre → bar Le Moderne', '600 m', '7 min à pied'],
          ['Théâtre → hôtel du Lion d’Or', '450 m', '6 min à pied'],
          ['Bar Le Cénacle → hôtel du Lion d’Or', '300 m', '4 min à pied'],
          ['Théâtre → rue des Tanneurs', '3,1 km', '9 min en voiture'],
          ['Théâtre → villa Lescure, chemin des Clos', '2 km', '6 min en voiture'],
          ['Théâtre → péage de Montverne-Nord', '38 km', '30 min en voiture']
        ]
      }
    },
    clue: c1('Accès de nuit : porte des artistes (journal), façade (alarme), porte du quai (clé seule, grince). Toutes les durées de trajet.', '—')
  },
  {
    id: 'A05', act: 1, profile: 'scientifique', duo: 'A', type: 'form', title: 'Inventaire des scellés et des effets personnels', support: 'Formulaire de l’identité judiciaire',
    content: {
      org: 'IDENTITÉ JUDICIAIRE DE MONTVERNE — INVENTAIRE', ref: 'Affaire LESCURE — 22/11/2026',
      fields: [
        ['Scellé n° 1', 'Portefeuille : papiers d’identité, 85 €, carte bancaire. Dans un rabat, un post-it manuscrit : « Code : l’année où tout a brûlé, à l’envers. »'],
        ['Scellé n° 2', 'Trousseau de 4 clés : bureau de direction, régie, **porte du quai de déchargement**, villa.'],
        ['Scellé n° 3', 'Téléphone Orca 12, verrouillé par un code à 4 chiffres. Batterie : 9 %.'],
        ['Scellé n° 4', 'Émetteur de micro HF n° 4, avec son micro-cravate. Interrupteur sur « marche ». Pile vide.'],
        ['Scellé n° 5', 'Bougie de cire blanche, longueur restante 12,5 cm, étiquette « Licorne — 30 cm ».'],
        ['Scellé n° 6', 'Servante (lampe sur pied, ampoule de 100 W), fiche débranchée.'],
        ['Observations', 'Aucune allumette ni aucun briquet sur la victime, qui ne fumait pas.']
      ],
      sign: 'Brigadier-chef L. Aubry', stamp: 'IDENTITÉ JUDICIAIRE — MONTVERNE'
    },
    clue: c1('Règle du code du téléphone ; la clé du quai de la victime était sur elle ; pas d’allumettes sur la victime.', '—')
  },
  {
    id: 'A06', act: 1, profile: 'archives', trio: 'terrain', duo: 'B', type: 'table', title: 'Journal du digicode de la porte des artistes', support: 'Extraction de la centrale du digicode',
    content: {
      org: 'THÉÂTRE DE LA LICORNE — PORTE DES ARTISTES (digicode Accesia)', title: 'Journal du samedi 21/11 18:00 au dimanche 22/11 07:00',
      cols: ['Heure', 'Code', 'Événement'],
      rows: [
        ['18:02', 'Code 02 (R. Duroc)', 'Entrée'],
        ['18:10', 'Code 01 (B. Lescure)', 'Entrée'],
        ['18:21', 'Code 05 (M. Guérin)', 'Entrée'],
        ['18:26', 'Code 07 (Y. Tazi)', 'Entrée'],
        ['18:40', 'Code 04 (I. Varenne)', 'Entrée'],
        ['18:45', 'Code 03 (comédiens de la troupe)', 'Entrée'],
        ['23:12', '—', 'Sortie (bouton intérieur)'],
        ['23:16', '—', 'Sortie (bouton intérieur)'],
        ['23:22', 'Code 04 (I. Varenne)', 'Entrée'],
        ['23:24', '—', 'Sortie (bouton intérieur)'],
        ['23:31', 'Code 09 (invités de la première)', 'Entrée'],
        ['00:31', '—', 'Sortie (bouton intérieur)'],
        ['06:48', 'Code 08 (O. Ferrand)', 'Entrée']
      ],
      notes: [
        'Le **code 09** est le code des invités de la première, communiqué le soir même à M. Arbogast, M. Kerboul, Mme Sorel et Mme Lescure.',
        'Le journal n’enregistre ni le nombre de personnes qui passent, ni l’identité de qui sort.',
        'Après le discours, les comédiens et les invités sont sortis par le foyer et la façade.'
      ]
    },
    clue: c1('Inès revient à 23 h 22 ; un invité entre avec le code 09 à 23 h 31 ; dernière sortie à 0 h 31 ; aucune entrée ensuite avant 6 h 48.', '—')
  },
  {
    id: 'A07', act: 1, profile: 'scientifique', duo: 'B', type: 'table', title: 'Fiche de l’accessoiriste : les bougies du spectacle', support: 'Fiche technique et comptage du stock',
    content: {
      org: 'THÉÂTRE DE LA LICORNE — ACCESSOIRES (N. Pujol, accessoiriste)', title: '« Le Roi d’hiver » — acte III, scène 2 : « La veille du roi »',
      cols: ['Article', 'Valeur'],
      rows: [
        ['Bougie de cire blanche « Licorne », Ø 3 cm', 'Longueur neuve : **30 cm**'],
        ['Combustion mesurée en répétition (flamme libre, sans courant d’air)', '**3,5 cm par heure**, régulière du début à la fin'],
        ['Usage en scène', 'Six bougies allumées en coulisse à 22 h 20, soufflées au salut, jetées après le spectacle'],
        ['Boîte de bougies neuves, comptage du samedi 21/11 à 22 h 55', '12'],
        ['Boîte de bougies neuves, comptage de la police le dimanche 22/11 à 9 h 30', '11']
      ],
      notes: ['Les bougies du spectacle sont **neuves à chaque représentation** : on n’en garde jamais d’entamées.', 'La boîte est rangée dans la coulisse côté jardin, au pied de l’escalier de fer.']
    },
    clue: c1('Une bougie neuve de 30 cm a été prise après 22 h 55 ; elle brûle à 3,5 cm/h.', '—')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Odile Ferrand', support: 'Procès-verbal d’audition de témoin',
    content: {
      org: 'POLICE NATIONALE — COMMISSARIAT DE VALMAURE', ref: 'PV n° 2026/1875 — Audition de témoin', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Dimanche 22 novembre 2026, 8 h 15'], ['Témoin', 'Mme Odile FERRAND, 59 ans, agente d’entretien'], ['Enquêteur', 'Lt M. Tessier']],
      qa: [
        ['Racontez votre arrivée.', 'Je suis entrée par la porte des artistes à 6 h 48, avec mon code. Tout était noir. Pas la servante. En vingt-deux ans, je n’ai jamais vu la scène sans sa servante.'],
        ['Qu’avez-vous vu ?', 'Une lueur qui montait de la trappe 3, au milieu du plateau. Je suis descendue par l’escalier du dessous. Il était là, M. Lescure, la figure contre le sol. Et une bougie à côté de lui.'],
        ['Qu’avez-vous fait de la bougie ?', 'Je l’ai soufflée, j’ai eu peur du feu. J’ai regardé ma montre pour dire l’heure aux policiers : il était **6 h 50**. J’ai appelé avec le téléphone de la loge du concierge à 6 h 52.'],
        ['La trappe était-elle ouverte d’habitude ?', 'Jamais la nuit. Malo la verrouille après le spectacle, avec la clé carrée.'],
        ['Et la servante ?', 'Elle était couchée, débranchée. M. Lescure, jamais il ne l’aurait débranchée. Il disait : « Un théâtre sans servante, c’est une maison où on laisse entrer les morts. »']
      ],
      sign: 'Lu et approuvé — O. Ferrand'
    },
    clue: c1('La bougie a été soufflée à 6 h 50 ; la trappe 3 est normalement verrouillée la nuit ; Lescure n’aurait jamais débranché la servante.', '—')
  },
  {
    id: 'A09', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Claire Lescure', support: 'Procès-verbal d’audition',
    content: {
      org: 'POLICE NATIONALE — COMMISSARIAT DE VALMAURE', ref: 'PV n° 2026/1876 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Dimanche 22 novembre 2026, 8 h 40'], ['Personne entendue', 'Mme Claire LESCURE, 58 ans, restauratrice de tableaux, épouse de la victime'], ['Enquêteur', 'Lt M. Tessier']],
      qa: [
        ['Racontez-nous votre soirée.', 'J’ai assisté à la première, puis au discours de mon mari. Je suis partie vers 23 h 30 et je suis rentrée directement à la villa.'],
        ['Avez-vous eu des nouvelles de votre mari ensuite ?', 'Non. **Je n’ai plus eu aucune nouvelle de lui après le discours.** Ni appel, ni message.'],
        ['Comment allait votre couple ?', 'Mal. Il avait demandé le divorce au printemps. Nous vivions chacun de notre côté.'],
        ['Avait-il des soucis ?', 'Ces derniers jours, il parlait de « rendre à quelqu’un ce qui lui appartient ». Je n’ai pas cherché à comprendre.']
      ],
      sign: 'Lu et approuvé — C. Lescure'
    },
    clue: c1('Claire nie tout contact avec son mari après le discours.', '—')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Malo Guérin', support: 'Procès-verbal d’audition',
    content: {
      org: 'POLICE NATIONALE — COMMISSARIAT DE VALMAURE', ref: 'PV n° 2026/1877 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Dimanche 22 novembre 2026, 9 h 10'], ['Personne entendue', 'M. Malo GUÉRIN, 41 ans, machiniste-cintrier'], ['Enquêteur', 'Brigadier S. Kaci']],
      qa: [
        ['Votre soirée ?', 'Contrôle d’après-spectacle à 23 h : trappes verrouillées, porteuses vérifiées, j’ai signé la feuille. Je suis sorti avec Inès vers 23 h 15. Au coin de la rue, elle a dit qu’elle avait oublié quelque chose et elle est repartie. Je l’ai attendue en fumant, cinq minutes. Puis on est allés au Moderne jusqu’à la fermeture, à 2 h.'],
        ['La trappe 3 ?', 'Je l’ai verrouillée moi-même, avec la clé carrée. Il n’y en a que deux : la mienne et le double accroché au tableau de régie.'],
        ['Quelqu’un aurait-il pu entrer par l’arrière ?', 'Par le quai ? La porte du quai, si quelqu’un l’ouvre, tout le monde l’entend : **elle grince comme un âne, un long grincement aigu**, on l’entend jusqu’au gril.'],
        ['Vos rapports avec M. Lescure ?', 'Jamais eu de problème avec lui. Un patron exigeant, c’est tout.']
      ],
      sign: 'Lu et approuvé — M. Guérin'
    },
    clue: c1('La porte du quai grince d’un long grincement aigu ; la trappe 3 était verrouillée à 23 h ; Malo dit n’avoir aucun problème avec Lescure.', '—')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Gilles Arbogast', support: 'Procès-verbal d’audition',
    content: {
      org: 'POLICE NATIONALE — COMMISSARIAT DE VALMAURE', ref: 'PV n° 2026/1878 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Dimanche 22 novembre 2026, 9 h 30'], ['Personne entendue', 'M. Gilles ARBOGAST, 63 ans, auteur dramatique, domicilié à Montverne, descendu à l’hôtel du Lion d’Or'], ['Enquêteur', 'Lt M. Tessier']],
      qa: [
        ['Votre soirée après le discours ?', 'Le foyer, les invités, les félicitations. Je suis resté au foyer jusqu’à minuit et quart. Ensuite Le Cénacle avec Raphaël Duroc, et l’hôtel vers 1 h 15.'],
        ['Avez-vous parlé à Bertrand Lescure après son discours ?', '**Non, je ne lui ai pas parlé après son discours.** Tout le monde se l’arrachait.'],
        ['Comment avez-vous écrit cette pièce ?', 'En deux hivers, ici, à Valmaure. Un roi qui refuse de voir venir le printemps. Une pièce sur la vieillesse, je suppose.'],
        ['Que voulait-il dire par « ce texte a une histoire » ?', 'Bertrand adorait les mystères. Il voulait faire parler de la pièce avant Paris.']
      ],
      sign: 'Lu et approuvé — G. Arbogast'
    },
    clue: c1('Arbogast dit n’avoir pas parlé à Lescure après le discours et être resté au foyer jusqu’à 0 h 15.', '—')
  },
  {
    id: 'A12', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Inès Varenne', support: 'Procès-verbal d’audition',
    content: {
      org: 'POLICE NATIONALE — COMMISSARIAT DE VALMAURE', ref: 'PV n° 2026/1879 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Dimanche 22 novembre 2026, 10 h'], ['Personne entendue', 'Mme Inès VARENNE, 34 ans, comédienne'], ['Enquêteur', 'Brigadier S. Kaci']],
      qa: [
        ['Votre nuit ?', 'Je suis partie à 23 h 15 avec Malo, on est allés au Moderne. **Je ne suis jamais revenue au théâtre.**'],
        ['La reprise à Paris ?', 'On m’a remplacée. Je l’ai appris par mon agent, jeudi. Ça fait partie du métier, paraît-il.'],
        ['Que pensiez-vous de M. Lescure ?', 'Un grand metteur en scène. Un homme qui ne vous regarde plus le jour où il n’a plus besoin de vous.']
      ],
      sign: 'Lu et approuvé — I. Varenne'
    },
    clue: c1('Inès dit n’être jamais revenue au théâtre après 23 h 15.', '—')
  },
  {
    id: 'A13', act: 1, profile: 'archives', trio: 'scientifique', duo: 'B', type: 'press', title: 'Article : « La Licorne joue ce soir sa première la plus attendue »', support: 'Page du quotidien local',
    content: {
      masthead: 'L’Orbe républicaine', date: 'Samedi 21 novembre 2026', issue: 'N° 28 114 — 1,60 €', kicker: 'VALMAURE — THÉÂTRE',
      headline: '« Le Roi d’hiver » : la Licorne joue ce soir sa première la plus attendue',
      standfirst: 'Écrite par un enfant du pays, mise en scène par le directeur Bertrand Lescure, la pièce est déjà promise à une reprise parisienne. Le directeur promet « une histoire que personne ne connaît encore ».',
      photo: { ill: 'facadelicorne', caption: 'La façade de la Licorne, place du Marché-aux-Grains.' },
      byline: 'Par Lise Montel',
      paras: [
        'Un roi qui refuse de voir venir le printemps, sa fille Sélène, son fou Flavien, et un ambassadeur venu lui annoncer la fin de l’hiver : « Le Roi d’hiver », drame en vers de Gilles Arbogast, ancien secrétaire de la troupe devenu professeur de lettres, est créé ce soir à 20 h 30. Inès Varenne y joue Sélène ; Bertrand Lescure, qui signe la mise en scène, a lui-même joué dans la troupe dans les années 1980.',
        'Un théâtre parisien s’est déjà déclaré intéressé. « C’est la plus belle pièce que j’aie montée, confie Bertrand Lescure. Et ce texte a une histoire que personne ne connaît encore. »',
        'La soirée se poursuivra par une réception au foyer, offerte par la ville, en présence de Mathilde Sorel, adjointe à la culture, et de Stéphane Kerboul, président de l’association du théâtre.'
      ],
      sidebar: {
        h: 'La Licorne, du feu à la renaissance',
        paras: [
          'Inauguré en 1872, le Théâtre de la Licorne a connu son pire jour le mardi 3 mars 1987 : en pleine répétition, un incendie ravageait la scène et les loges. La troupe y perdait l’un des siens.',
          'Le théâtre rouvrait deux ans plus tard. De la charpente d’origine, seule une poutre, au gril, a résisté. Depuis, à chaque première, le directeur y monte pour la toucher : « pour lui dire merci ».',
          'Jean-Baptiste Corvin, souffleur de la maison pendant trente-six ans, en a reconstitué les archives.'
        ]
      }
    },
    clue: c1('Année de l’incendie (1987) : code du téléphone. Le rituel de la poutre, au gril. Les personnages de la pièce.', '—')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'phone', title: 'Téléphone de la victime (scellé n° 3)', support: 'Accès numérique : application, écran « Téléphone »',
    content: { ref: 'Scellé n° 3 — Téléphone Orca 12 — poche intérieure de la victime', screen: 'tablet', screenName: 'Téléphone', code: 'TELEPHONE', openLabel: 'le téléphone' },
    clue: c1('Appel de Gilles A. à 23 h 24 ; SMS à Claire à 23 h 38 et sa réponse à 23 h 40 ; « 23 h 35 : G. au gril » ; niveau +5 à 23 h 39, puis descente sans un pas à 1 h 48 et 1 h 49.', '—', 'Énigme « Le code du téléphone » (7891).')
  },
  {
    id: 'A15', act: 1, profile: 'archives', trio: 'interrogatoire', duo: 'A', type: 'table', title: 'Registre des clés et feuille de service de la première', support: 'Registre de la régie générale',
    content: {
      org: 'THÉÂTRE DE LA LICORNE — RÉGIE GÉNÉRALE', title: 'Registre des clés et codes sensibles (à jour au 21/11/2026)',
      cols: ['Clé ou code', 'Détenteurs'],
      rows: [
        ['Porte du quai de déchargement (clé de sûreté, **2 exemplaires**)', 'B. Lescure ; R. Duroc'],
        ['Porte de communication salle / scène (code régie)', 'R. Duroc ; B. Lescure'],
        ['Alarme de la façade (code)', 'R. Duroc ; B. Lescure'],
        ['Tableau électrique général (clé de commande)', 'R. Duroc'],
        ['Régie son (clé)', 'Y. Tazi'],
        ['Verrous des trappes (clé carrée, 2 exemplaires)', 'M. Guérin ; double accroché au tableau de régie']
      ],
      notes: [
        '**Feuille de service du samedi 21/11** — 19 h 15 : piles neuves dans les émetteurs HF (Y. Tazi). 20 h 30 : lever de rideau. 22 h 50 : rideau final. 23 h : contrôle d’après-spectacle (M. Guérin). 23 h 05 : discours du directeur. 23 h 15 : réception au foyer jusqu’à 0 h 15, porte de communication verrouillée. 0 h 30 : fermeture, alarme de la façade et coupure générale (R. Duroc).',
        'Aucune clé n’a été déclarée perdue ou copiée.'
      ]
    },
    clue: c1('Deux clés seulement pour la porte du quai : Lescure et Duroc. Horaires de la soirée.', '—')
  },
  {
    id: 'A16', act: 1, profile: 'scientifique', duo: 'B', type: 'audio', title: 'Discours de Bertrand Lescure sur scène (23 h 05)', support: 'Extrait de la captation sonore — transcription',
    content: {
      ref: 'Captation sonore de la soirée — extrait remis à la presse par Y. Tazi — discours du samedi 21/11 à 23:05 — durée 3:40',
      lines: [
        { sp: 'Bertrand Lescure', t: 'Merci. Merci à vous tous. Il y a trente-neuf ans, cette scène brûlait. Certains d’entre nous étaient là. L’un d’entre nous n’en est jamais sorti. Ce soir, comme à chaque première, je monterai tout à l’heure toucher la vieille poutre de 1872, là-haut, au gril.' },
        { sp: 'Bertrand Lescure', t: 'Ce texte a une histoire que vous ne connaissez pas encore. Lundi, à onze heures, je vous la raconterai. Je rendrai à quelqu’un ce qui lui appartient. Et maintenant, allez boire : le foyer est à vous. Raphaël, c’est toi qui fermes la boutique.' }
      ],
      voices: { 'Bertrand Lescure': { pitch: 0.85, rate: 0.95 } }
    },
    clue: c1('Lescure annonce qu’il monte au gril après la réception, et une révélation lundi à 11 h. L’incendie a eu lieu il y a trente-neuf ans.', '—'),
    redHerring: 'Laisse croire à une simple opération de communication.'
  }
];

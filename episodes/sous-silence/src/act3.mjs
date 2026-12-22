// Sous silence — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « Le panneau manquant »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'LA MÉLUSINE — ÉQUIPE D’ENQUÊTE DES PLONGEURS';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'bank', title: 'Relevé de compte d’Yvon Kerleau', support: 'Transmis par la gendarmerie',
    content: {
      bank: 'CRÉDIT DES GENS DE MER — ROSCARVEN', title: 'Relevé de compte — janvier et février 2028',
      holder: 'Titulaire : M. Yvon KERLEAU', account: 'Compte n° …4471',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['03/01', 'Solde de la Marine', '', '3 140,00'],
        ['05/01', 'Virement à Mme Jeanne MADEC', '**400,00**', ''],
        ['02/02', 'Solde de la Marine', '', '3 140,00'],
        ['05/02', 'Virement à Mme Jeanne MADEC', '**400,00**', '']
      ],
      handNote: '',
      footer: 'Virement permanent, chaque 5 du mois, depuis avril 2024. Libellé : « de la part d’un ami de Corentin ».'
    },
    clue: c3('Depuis avril 2024, un mois après la mort de Corentin, Kerleau verse en secret 400 € par mois à sa mère : il se sentait coupable.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'table', title: 'Le rapport et la bande', support: 'Archives de la base, 13 mars 2024',
    content: {
      org: 'ARCHIVES DE ROSCARVEN — MORT DU MATELOT CORENTIN MADEC', title: 'NUIT DU 13/03/2024 : LE RAPPORT ET LA BANDE DU SAS',
      intro: 'La bande était classée « illisible ». La section audio l’a relue cette nuit.',
      cols: ['Heure', 'Ce que dit le rapport', 'Ce que dit la bande'],
      rows: [
        ['23:38', 'Exercice terminé. Tous les plongeurs sont rentrés.', 'Voix de C. Madec : « Je suis dans le sas. J’attends l’ouverture. »'],
        ['23:41', 'C. Madec remonte sur le pont, **sans en avoir reçu l’ordre**.', 'Voix de R. Falcoz : « Sas vide. »'],
        ['23:42', 'Plongée ordonnée par l’officier de quart, G. Vauquelin.', 'Voix de G. Vauquelin : « On n’attend pas. Plongez. »'],
        ['23:43', 'C. Madec est emporté par une vague.', '**Des coups contre la porte du sas. Trois, puis trois.**']
      ],
      notes: ['Rapport signé par trois personnes.']
    },
    clue: c3('Le rapport de 2024 est faux. Corentin Madec était dans le sas quand Vauquelin a ordonné la plongée ; Falcoz avait annoncé « sas vide ».', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal complet des téléphones', support: 'Extraction de tous les postes',
    content: {
      org: 'TÉLÉPHONES INTÉRIEURS — LA MÉLUSINE', title: 'TOUS LES APPELS — 10/02/2028, 22 h – 23 h',
      intro: 'Sonneries coupées, voyants rouges.',
      cols: ['Heure', 'De', 'Vers', 'Durée'],
      rows: [
        ['22:07:40', '20 11 (central)', '20 24 (PC électrique)', '4:30'],
        ['22:12:30', '**20 31 (local du sas)**', '**20 24 (PC électrique)**', '0:20'],
        ['22:30:00', '20 11 (central)', '20 24 (PC électrique)', 'Sans réponse'],
        ['22:34:00', '20 11 (central)', '20 24 (PC électrique)', 'Sans réponse'],
        ['22:44:10', '20 11 (central)', '20 24 (PC électrique)', '0:20'],
        ['22:44:40', '**20 24 (PC électrique)**', '**20 14 (chambre du second)**', '0:05']
      ],
      notes: ['Les conversations ne sont pas enregistrées, seulement les appels.']
    },
    clue: c3('Deux minutes après le coup, quelqu’un appelle Falcoz depuis le local du sas. Une fois revenu, Falcoz appelle la chambre de Vauquelin.', 'Rien seul.')
  },
  {
    id: 'C04', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Lettre pour Elouan', support: 'Enveloppe fermée, bureau d’Yvon Kerleau',
    content: {
      from: ['Yvon KERLEAU', 'La Mélusine'],
      to: ['Elouan RIVOAL', 'À lui remettre à terre'],
      place: 'En mer', date: 'le 10 février 2028, 21 h',
      subject: 'Pour quand tu voudras bien me lire',
      body: [
        'Elouan,',
        'Tout à l’heure, tu m’as traité de lâche. Tu as raison. Ce qu’on a écrit sur ton frère est faux. Nous étions trois à signer. **J’ai été le premier à me taire, je serai le premier à parler.**',
        'Le message pour ta mère part cette nuit, à 2 h. **J’ai laissé au second jusque-là pour signer la vérité avec moi.** Je crois qu’il le fera. C’est un bon officier, il avait peur, comme moi.',
        'Tu lui ressembles beaucoup.'
      ],
      sign: 'Yvon'
    },
    clue: c3('Kerleau laissait à Vauquelin jusqu’à 2 h du matin pour dire la vérité avec lui. Trois hommes avaient signé le faux rapport.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Fouille de la chambre du second', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 4 — Chambre de Gauthier Vauquelin — 11/02/2028, 16 h 30',
      plates: [
        { ill: 'ss_chambre', params: { v: 1 }, caption: 'Photo 1 — Dans le tiroir du bureau : le message de Kerleau, imprimé. **La première lettre de chaque ligne est entourée au crayon rouge.**' },
        { ill: 'ss_chambre', params: { v: 2 }, caption: 'Photo 2 — Dans l’armoire : cinq chemises blanches numérotées de 1 à 6. **La n° 4 manque.**' }
      ]
    },
    clue: c3('Vauquelin avait compris le vrai sens du message de Kerleau. Sa chemise n° 4 a disparu.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'report', title: 'Expertise des micros du sonar', support: 'Section audio de la gendarmerie',
    content: {
      org: 'GENDARMERIE MARITIME — SECTION AUDIO', ref: 'Fichiers reçus par antenne', title: 'BRUITS INTERNES DE LA MÉLUSINE, 22 h – 23 h',
      sections: [
        { h: 'Bruit n° 1 — 22:10:42', p: ['Un choc sourd, puis un gobelet qui roule. Origine : **local du sas**. L’analyste sonar l’avait bien entendu.'] },
        { h: 'Bruit n° 2 — 22:36:20', p: ['Un poids posé doucement sur le plancher. Origine : **poste torpilles**.'] },
        { h: 'Bruit n° 3 — 22:47:15', p: ['Une pluie de petits objets métalliques, au poste torpilles : la boîte de vis. **Aucun bruit de chute d’un corps** pendant la plongée.'] }
      ],
      sign: 'Ingénieure T. Maréchal'
    },
    clue: c3('Le coup a lieu au local du sas à 22:10:42. Le corps est posé au poste torpilles à 22:36:20. Personne n’est tombé à 22 h 47. Arnoux avait bien entendu.', 'La chute.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'A', type: 'form', title: 'Décision de commandement', support: 'Message officiel de l’état-major',
    content: {
      org: 'ÉTAT-MAJOR — BUREAU DES OFFICIERS', ref: 'Décision du 24/01/2028',
      fields: [
        ['Officier', 'Capitaine de corvette Gauthier VAUQUELIN'],
        ['Décision', '**Prend le commandement de la Mélusine le 1er avril 2028.**'],
        ['Motif', 'Parcours exemplaire. Aucun incident reproché.'],
        ['Condition', '**Décision annulée si une faute grave est découverte avant cette date.**']
      ],
      sign: 'Amiral P. Hautecœur', stamp: 'État-major'
    },
    clue: c3('Vauquelin allait devenir commandant dans sept semaines. La découverte d’une faute grave annulait tout.', 'Rien.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Viviane Astier, commandante', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — vendredi 11/02/2028, 16 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Viviane ASTIER, 47 ans, commandante'], ['Enquêteur', 'Équipe de plongeurs']],
      qa: [
        ['Yvon Kerleau vous avait-il demandé quelque chose ?', '**Non. Rien du tout.** Il ne se plaignait jamais.'],
        ['Que savez-vous de la mort de Corentin Madec ?', 'Ce que dit le rapport. J’étais à terre cette semaine-là. Gauthier commandait le quart.'],
        ['Qui a eu l’idée de fouiller le vestiaire d’Elouan Rivoal ?', 'Gauthier. Il y est allé tout droit. J’ai trouvé cela efficace.'],
        ['Qui savait que Rivoal était le frère de Corentin ?', 'Gauthier, je suppose. Il lit tout le courrier.']
      ],
      sign: 'V. Astier'
    },
    clue: c3('Astier nie la demande d’entretien. C’est Vauquelin qui a fouillé tout droit le vestiaire de Rivoal, et il connaissait son identité par le courrier.', 'Rien.')
  },
  {
    id: 'C09', act: 3, profile: 'scientifique', duo: 'B', type: 'form', title: 'Registre de la buanderie', support: 'Page du 10 février',
    content: {
      org: 'BUANDERIE — LINGE EN ATTENTE', ref: 'Relevé du 11/02/2028, 6 h 30, avant la première machine',
      fields: [
        ['Sac n° 7', 'Torchons, cuisine. Déposé avant 21 h.'],
        ['Sac n° 8', '**Une chemise blanche d’officier, marquée « G. V. 4 »**. Déposée pendant le silence : le sac était vide à 21 h.'],
        ['Taches', 'Café **très sucré** : la manche colle. Fines gouttelettes jusqu’à l’épaule droite. Un point brun au poignet.'],
        ['Suite', 'Mise de côté, à la demande des plongeurs.']
      ],
      sign: 'Quartier-maître O. Sanz', stamp: 'Buanderie'
    },
    clue: c3('La chemise n° 4 de Gauthier Vauquelin, éclaboussée de café sucré, a été déposée à la buanderie pendant le silence, sur le trajet de la fausse ronde.', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Gauthier Vauquelin, commandant en second', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — vendredi 11/02/2028, 16 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Gauthier VAUQUELIN, 41 ans, commandant en second'], ['Enquêteur', 'Équipe de plongeurs']],
      qa: [
        ['Où étiez-vous à 22 h 10 ?', 'Dans ma chambre. **Je n’en ai pas bougé.** J’ai dû oublier le bouton. Je lisais.'],
        ['Avez-vous bu un café avec Yvon Kerleau ?', '**Je ne bois jamais de café le soir.** Demandez à n’importe qui.'],
        ['Pourquoi avoir bloqué son message à Mme Madec ?', 'Une banalité, mais le mot « silence » y était. L’exercice est secret.'],
        ['Et la mort de Corentin Madec ?', 'Une tragédie. Ce garçon est **sorti sur le pont sans ordre**. Tout est dans le rapport.']
      ],
      sign: 'G. Vauquelin'
    },
    clue: c3('Vauquelin nie avoir quitté sa chambre, nie avoir bu un café, et répète la version du faux rapport de 2024.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'B', type: 'table', title: 'Journal de la messagerie', support: 'Extraction du serveur du bord',
    content: {
      org: 'MESSAGERIE DU BORD', title: 'MESSAGE DE Y. KERLEAU À MME J. MADEC — SUIVI',
      cols: ['Heure', 'Compte', 'Action'],
      rows: [
        ['10/02, 20:10', 'KERLEAU', 'Message déposé, envoi prévu à 2 h'],
        ['10/02, 20:55', 'VAUQUELIN', 'Message ouvert'],
        ['10/02, 21:18', 'VAUQUELIN', 'Message ouvert de nouveau, **imprimé**'],
        ['10/02, 21:24', 'VAUQUELIN', '**Message bloqué**'],
        ['10/02, 23:40', 'VAUQUELIN', '**Message supprimé**']
      ],
      notes: ['Récupéré par votre équipe dans la corbeille du serveur.']
    },
    clue: c3('Vauquelin relit le message deux fois, l’imprime, le bloque avant le rendez-vous, puis le supprime après la mort de Kerleau.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Tensions des batteries', support: 'Feuille de R. Falcoz et enregistreur automatique',
    content: {
      org: 'PC ÉLECTRIQUE — BATTERIE PRINCIPALE', title: 'TENSION TOTALE, EN VOLTS — 10/02/2028',
      intro: 'À gauche, ce que Régis Falcoz a écrit à la main. À droite, ce que la machine a mesuré.',
      cols: ['Heure', 'Feuille de R. Falcoz', 'Enregistreur'],
      rows: [
        ['21:30', '50,3', '50,3'],
        ['22:00', '50,1', '50,1'],
        ['22:30', '**49,9**', '**47,2**'],
        ['23:00', '49,6', '49,6']
      ],
      notes: ['À 22:30, le bateau a démarré une pompe : la tension est tombée d’un coup pendant six minutes. Quelqu’un devant le tableau l’aurait vu.']
    },
    clue: c3('La mesure de 22 h 30 est inventée : Falcoz n’était pas devant son tableau.', 'Rien.')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'form', title: 'Feuille d’appel arrachée, mars 2024', support: 'Page cachée dans le coffre d’Yvon Kerleau',
    content: {
      org: 'FEUILLE D’APPEL — EXERCICE DE NUIT', ref: 'Mercredi 13 mars 2024, page arrachée du registre',
      fields: [
        ['Plongeurs rentrés', 'Trois sur quatre'],
        ['Manque', '**MADEC Corentin : dans le sas. Pas encore sorti.** Signalé au second à 23 h 40.'],
        ['Suite, d’une autre encre', 'G. V. demande de refaire la page : « Il était sur le pont. » R. F. d’accord. J’ai refait la page.'],
        ['Ont signé le rapport', 'G. VAUQUELIN, R. FALCOZ, Y. KERLEAU']
      ],
      sign: 'Y. Kerleau', stamp: 'Capitaine d’armes'
    },
    clue: c3('Kerleau avait prévenu Vauquelin que Corentin était dans le sas. Vauquelin et Falcoz lui ont fait réécrire la page. Les trois ont signé.', 'Rien.')
  }
];

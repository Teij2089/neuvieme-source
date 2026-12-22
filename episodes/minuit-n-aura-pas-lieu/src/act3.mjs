// Minuit n'aura pas lieu — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « La planche 24 »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'BRIGADE CRIMINELLE DE SAINT-OMBRE';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'bank', title: 'Relevé du compte « Tombola »', support: 'Transmis par la banque',
    content: {
      bank: 'BANQUE DU PORT — SAINT-OMBRE', title: 'Compte « Tombola des douze coups », 2023 à 2028',
      holder: 'Signature : Octave DELORME, trésorier bénévole', account: 'Opérations de janvier, chaque année',
      cols: ['Date', 'Opération', 'Débit', 'Vers le compte'],
      rows: [
        ['05/01/2023', 'Gros lot 2022', '60 000,00', '**…5512**'],
        ['04/01/2024', 'Gros lot 2023', '60 000,00', '**…5512**'],
        ['06/01/2025', 'Gros lot 2024', '60 000,00', '**…5512**'],
        ['05/01/2026', 'Gros lot 2025', '60 000,00', '**…5512**'],
        ['05/01/2027', 'Gros lot 2026', '60 000,00', '**…5512**'],
        ['04/01/2028', 'Gros lot 2027', '60 000,00', '**…5512**']
      ],
      handNote: '',
      footer: 'Réponse à votre demande : le compte …5512 n’a qu’un seul titulaire, M. Octave DELORME. Don au foyer des Tilleuls : 4 000 € par an.'
    },
    clue: c3('Six ans de suite, le gros lot est versé sur le même compte, celui d’Octave Delorme : 360 000 € en tout.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'table', title: 'Les six gagnants', support: 'Vérification faite ce soir auprès de l’état civil',
    content: {
      org: 'TOMBOLA DES DOUZE COUPS', title: 'QUI A GAGNÉ ? CE QUE DIT LA LISTE, CE QUE DIT L’ÉTAT CIVIL',
      cols: ['Année', 'Billet', 'Gagnant annoncé', 'État civil'],
      rows: [
        ['2022', '12 208', 'M. Justin Marivel', '**Inconnu**'],
        ['2023', '12 031', 'Mme Colette Dargent', '**Inconnue**'],
        ['2024', '12 377', 'M. Paulin Hauterive', '**Inconnu**'],
        ['2025', '12 119', 'Mme Irma Vasseline', '**Inconnue**'],
        ['2026', '12 290', 'M. Félix Bonaventure', '**Inconnu**'],
        ['2027', '12 154', 'Mme Rose Tournemain', '**Inconnue**']
      ],
      notes: ['Aucune de ces six personnes n’est née, ne vit, ni n’est morte nulle part.', 'Aucune n’est venue chercher son prix : « trop timide », d’après le trésorier.']
    },
    clue: c3('Les six derniers gagnants de la tombola n’existent pas. Leurs billets portent tous un numéro supérieur à 12 000.', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal des postes intérieurs', support: 'Extraction du standard',
    content: {
      org: 'TÉLÉPHONES INTÉRIEURS — ORPHÉA', title: 'APPELS ENTRE POSTES — 31/12/2028, 17 H 45 – 19 H 30',
      intro: 'Appels intérieurs seulement.',
      cols: ['Heure', 'De', 'Vers', 'Durée'],
      rows: [
        ['17:52:10', '71 06 (loge d’Achille Beaudoin)', '71 05 (loge d’Octave Delorme)', '1:10'],
        ['18:27:10', '**71 12 (dessous de piste)**', '**71 01 (bureau de la direction)**', '**0:40**'],
        ['19:14:00', '**71 08 (coulisses de la grande scène)**', '**71 01 (bureau de la direction)**', '0:20']
      ],
      notes: ['Les conversations ne sont pas enregistrées, seulement les appels.']
    },
    clue: c3('Achille appelle Octave avant le spectacle. Trois minutes après le coup, quelqu’un appelle la directrice depuis le dessous de piste. À 19:14, pendant la chanson enregistrée, on la rappelle des coulisses.', 'Rien seul.')
  },
  {
    id: 'C04', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Ce qu’il allait dire à minuit', support: 'Brouillon trouvé dans le casier d’Achille Beaudoin',
    content: {
      from: ['Achille', 'dit Monsieur Minuit'],
      to: ['Vous tous', 'À lire à minuit, si j’ose'],
      place: 'Saint-Ombre', date: 'le 31 décembre 2028',
      subject: 'Bonsoir. Je m’appelle Achille.',
      body: [
        'Vous ne connaissez pas ma voix. Moi non plus, pas très bien.',
        'J’ai grandi au foyer des Tilleuls. La tombola devait payer un toit aux enfants. Mais **les gagnants n’existent pas**. Je leur ai écrit. Quelqu’un change les papiers et garde l’argent. Je ne sais pas qui.',
        'Je tire le billet, et on le lit pour moi. Je n’ai jamais regardé. J’aurais dû.',
        'En marge, au crayon : « Trop long ? Faux ? **Demander à Octave de relire, à 18 h 15, sous la piste.** Il sait parler, lui. C’est mon ami. »'
      ],
      sign: 'Achille'
    },
    clue: c3('Achille allait révéler à minuit que les gagnants n’existent pas. Il ne savait pas qui volait. Il avait donné rendez-vous à Octave, à 18 h 15, sous la piste, pour relire son discours.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Fouille de la loge d’Octave Delorme', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 4 — Loge d’Octave Delorme — 31/12/2028, 22 h 40',
      plates: [
        { ill: 'or_fouille', params: { v: 1 }, caption: 'Photo 1 — Dans une boîte à chapeau : une chemise roulée en boule, tachée de cambouis et de **sciure rouge**, et une paire de gants blancs. **Il manque un morceau à la paume du gant droit.**' },
        { ill: 'or_fouille', params: { v: 2 }, caption: 'Photo 2 — Dans un tiroir : six reçus de gros lot, **six signatures différentes, une seule encre violette**. Et une page d’essai.' }
      ]
    },
    clue: c3('Octave a caché une chemise tachée de sciure rouge et un gant déchiré. Il a signé lui-même les reçus des six gagnants.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'report', title: 'Expertise des deux costumes', support: 'Laboratoire de Saint-Ombre',
    content: {
      org: 'LABORATOIRE DE POLICE', ref: 'Costumes de Monsieur Minuit, n° 1 et n° 2', title: 'EXPERTISE',
      sections: [
        { h: 'Costume n° 1, porté par la victime', p: ['Sciure rouge, cambouis. **Aucun confetti**, même dans les poches. **Il n’était pas en scène à 19 h.**'] },
        { h: 'Costume n° 2, saisi à la réserve à 22 h 10', p: ['Raccroché à l’envers sur son cintre. **214 confettis d’or.** L’œillet de soie manque. Dans le chapeau, **deux longs cheveux roux**. Du papier journal au bout des bottes : trop grandes.'] },
        { h: 'Pilier et planche 24', p: ['Même sang, une seule éclaboussure : celui d’Achille Beaudoin.'] }
      ],
      sign: 'Ingénieur T. Maréchal'
    },
    clue: c3('Le costume de secours était en scène à 19 h : couvert de confettis, avec deux longs cheveux roux dans le chapeau. Le costume de la victime n’y était pas.', 'La présence d’Achille en scène à 19 h.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'A', type: 'invoice', title: 'La facture de l’imprimeur', support: 'Facture annotée par l’imprimeur, ce soir',
    content: {
      company: 'IMPRIMERIE DES QUAIS', addr: ['12, quai aux Plumes', 'Saint-Ombre'],
      title: 'FACTURE N° 881 — 30/11/2028',
      lines: [['Billets de tombola, numérotés **de 1 à 12 000**', '540,00 €'], ['**Un billet de plus, hors série : n° 12 417**', '15,00 €']],
      total: '555,00 €',
      notes: ['Réponse de l’imprimeur, 31/12/2028, 22 h 25 : « Oui, un billet de plus. **M. Delorme en demande un chaque année, depuis 2022.** Il dit que c’est pour son album. »', '« Bonne année quand même. »']
    },
    clue: c3('Les billets vendus vont de 1 à 12 000. Chaque année, Octave fait imprimer un billet hors série : le numéro du faux gagnant.', 'Rien.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'B', type: 'ticket', title: 'Bande de caisse du guichet', support: 'Kiosque de Gaspard Vautrin',
    content: {
      shop: 'TOMBOLA DES DOUZE COUPS', addr: ['Guichet de l’esplanade', 'Vendeur : G. VAUTRIN'], dt: '31/12/2028 — extrait',
      lines: [['16:02:15 · 40 billets, carte G. VAUTRIN', '400,00'], ['18:21:40 · 2 billets', '20,00'], ['18:26:05 · 1 billet', '10,00'], ['18:31:20 · 5 billets', '50,00'], ['19:28:50 · Fermeture', '']],
      total: '', pay: ['Code du vendeur demandé', 'à chaque vente'], footer: ['Un seul vendeur ce soir', 'Bonne chance !'],
      note: 'Deux clients de 18:21 et de 18:26, retrouvés dans la salle, reconnaissent Gaspard Vautrin.'
    },
    clue: c3('Gaspard vend des billets au kiosque à 18:21:40 et à 18:26:05, à 8 minutes du dessous de piste. Il a acheté 40 billets pour lui-même.', 'Gaspard Vautrin.')
  },
  {
    id: 'C09', act: 3, profile: 'scientifique', duo: 'B', type: 'form', title: 'Registre du poste de secours', support: 'Page du 31 décembre',
    content: {
      org: 'POSTE DE SECOURS — REGISTRE', ref: 'Soin donné au couloir des loges',
      fields: [
        ['Patient', 'Octave Delorme, 61 ans. **18 h 46.**'],
        ['Blessure', 'Plaie à la paume droite. **Trois entailles régulières, comme des dents d’engrenage.**'],
        ['Remarque', 'Du **cambouis** dans la plaie. Il dit : « Un bouchon de champagne. »'],
        ['Soins', 'Lavage, bandage fin, sous un gant neuf. Il a demandé si ça se verrait de la salle.']
      ],
      sign: 'Inf. J. Moreau', stamp: 'Poste de secours — Orphéa'
    },
    clue: c3('À 18 h 46, Octave a une plaie faite par un engrenage, avec du cambouis. Il parle d’un bouchon de champagne, mais aucune bouteille n’est ouverte avant 20 h (A09).', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Octave Delorme, maître de cérémonie', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 31/12/2028, 22 h 50', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Octave DELORME, 61 ans, maître de cérémonie'], ['Enquêteur', 'Brigade criminelle']],
      qa: [
        ['Où étiez-vous à 18 h 24 ?', '**Dans ma loge. Je chauffais ma voix.** Des gammes, du miel, des gammes.'],
        ['Êtes-vous descendu sous la piste ?', '**Pas depuis des années.** C’est là qu’Achille a perdu son doigt. Je déteste cet endroit.'],
        ['Qui touche le gros lot de la tombola ?', '**Les gagnants, bien sûr.** Je leur envoie moi-même le chèque.'],
        ['Achille vous avait-il parlé d’un discours ?', 'Un discours ? Achille ? Voyons. Il n’avait rien à dire.']
      ],
      sign: 'O. Delorme'
    },
    clue: c3('Octave ment quatre fois : sur sa loge, sur le dessous de piste, sur les gagnants, sur le discours.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'B', type: 'table', title: 'Tablette d’Octave Delorme', support: 'Extraction de la mémoire',
    content: {
      org: 'TABLETTE DE SCÈNE — O. DELORME', title: 'FICHIERS RÉCUPÉRÉS DANS LA CORBEILLE',
      cols: ['Date et heure', 'Fichier', 'Contenu ou action'],
      rows: [
        ['28/12/2028, 21:40', 'annonce_minuit', '« Et le gagnant est… **Mme Berthe Lauzier, billet 12 417 !** Applaudissez-la ! »'],
        ['28/12/2028, 21:52', 'recu_lauzier', 'Reçu de 60 000 €, déjà signé'],
        ['31/12/2028, 19:34', 'les deux fichiers', '**Supprimés**']
      ],
      notes: ['Le tirage devait avoir lieu le 31 décembre, à minuit. **Le gagnant était écrit trois jours avant.**', 'La tablette s’ouvre avec l’empreinte d’Octave Delorme.']
    },
    clue: c3('Trois jours avant le tirage, Octave avait déjà écrit le nom et le numéro de la gagnante de 2028. Il a tout effacé après la découverte du corps.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Carnet de mesures de l’atelier', support: 'Tenu par Solange Mirabel',
    content: {
      org: 'ATELIER DE COUTURE', title: 'TAILLES DE LA MAISON, SANS CHAUSSURES NI CHAPEAU',
      intro: '« On peut mentir sur son âge, sur son poids, sur ses amours. Pas à mon mètre ruban. »',
      cols: ['Nom', 'Taille', 'Cheveux'],
      rows: [
        ['Casimir Lentz', '1 m 88', 'Aucun'],
        ['Achille Beaudoin', '1 m 84', 'Blancs, courts'],
        ['Octave Delorme', '1 m 79', 'Gris, courts'],
        ['Idriss Benhaddou', '1 m 76', 'Bruns, courts'],
        ['Gaspard Vautrin', '1 m 74', 'Roux, courts'],
        ['Héloïse Vautrin', '**1 m 71**', 'Roux, longs'],
        ['Margot Estève', '1 m 66', 'Bruns, longs'],
        ['Solange Mirabel', '1 m 58', 'Gris, courts']
      ],
      notes: ['Mesures prises le 4 décembre 2028.']
    },
    clue: c3('Sous un chapeau de 22 cm, une personne qui atteint 1 m 93 mesure 1 m 71 : c’est Héloïse Vautrin, et elle a de longs cheveux roux.', 'Tous sauf Héloïse Vautrin (pour le costume).')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'form', title: 'Page arrachée du carnet d’Achille', support: 'Retrouvée dans le cendrier d’Octave Delorme, à demi brûlée',
    content: {
      org: 'CARNET D’ACHILLE BEAUDOIN', ref: 'Page du lundi 18 décembre 2028', hand: true,
      fields: [
        ['Fait', 'Envoyé une carte de vœux aux six gagnants. Pour leur demander s’ils sont heureux.'],
        ['Reçu', '**Six cartes revenues.** « Inconnu à cette adresse. »'],
        ['Demandé à', 'La police. Ils m’ont dit de repasser.'],
        ['À faire', 'Le dire à tout le monde. Avec la bouche. **Demander à Octave de m’aider.**']
      ],
      sign: 'Achille', stamp: 'Loge 1'
    },
    clue: c3('Dès le 18 décembre, Achille savait que les gagnants n’existaient pas. Il voulait l’aide d’Octave, qui a arraché et brûlé la page.', 'Rien.')
  }
];

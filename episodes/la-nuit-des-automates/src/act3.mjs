// La Nuit des Automates — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « La sortie de la tour »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Relevé téléphonique de Bastien Kessler', support: 'Réquisition à l’opérateur — ligne 06 39 98 33 44',
    content: {
      org: 'OPÉRATEUR LYSTEL — RÉQUISITION JUDICIAIRE', title: 'Ligne 06 39 98 33 44 (Bastien Kessler) — 20 et 21 février 2027',
      intro: 'Relais « Sainte-Aurèle Centre » : couvre le musée, la place du Marché et la gare.',
      cols: ['Date', 'Heure', 'Type', 'Correspondant', 'Durée', 'Relais'],
      rows: [
        ['20/02', '22:52', 'Appel sortant', '03 53 48 51 07', '2 min 30', 'Sainte-Aurèle Centre'],
        ['20/02', '23:49', 'SMS reçu', '06 39 98 70 12', '—', 'Sainte-Aurèle Centre'],
        ['21/02', '10:12', 'Données (paiement en ligne)', 'sncf-voyageurs', '—', 'Sainte-Aurèle Centre'],
        ['21/02', '12:40', 'SMS reçu', '06 39 98 44 66', '—', 'Sainte-Aurèle Centre'],
        ['21/02', '12:41', 'SMS envoyé', '06 39 98 44 66', '—', 'Sainte-Aurèle Centre'],
        ['21/02', '14:28', 'SMS reçu', '06 39 98 44 66', '—', 'Sainte-Aurèle Centre']
      ]
    },
    clue: c3('Kessler appelle un fixe (03 53 48 51 07) à 22 h 52, quatre minutes après sa sortie de la tour ; il reçoit un SMS du 06 39 98 70 12 à 23 h 49 ; il échange avec le gardien le dimanche midi.', 'Rien seul.')
  },
  {
    id: 'C02', act: 3, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Ticket de péage de Pontaurel-Nord', support: 'Ticket retrouvé dans la camionnette (scellé C09)',
    content: {
      addr: ['AUTOROUTE A 39 — GARE DE PÉAGE', 'PONTAUREL-NORD'],
      lines: [['Date', '20/02/2027'], ['Heure', '23:31'], ['Classe', '2 (utilitaire)'], ['Sens', 'Vers Sainte-Aurèle']],
      pay: ['Payé : 3,40 € — carte V. AMBERT'],
      footer: ['Conservez ce ticket']
    },
    clue: c3('La camionnette d’Ambert passe le péage de Pontaurel-Nord, vers Sainte-Aurèle, à 23 h 31.', 'L’alibi d’Ambert (« resté à Pontaurel »).')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Annuaire inversé et itinéraire', support: 'Réponses aux réquisitions',
    content: {
      org: 'RÉQUISITIONS — ANNUAIRE INVERSÉ', title: 'Titulaires des numéros relevés',
      cols: ['Numéro', 'Titulaire', 'Adresse'],
      rows: [
        ['03 53 48 51 07', 'V. Ambert — Antiquités (ligne fixe)', '14, rue des Tanneurs, Pontaurel'],
        ['06 39 98 70 12', 'Victor Ambert (mobile)', '14, rue des Tanneurs, Pontaurel'],
        ['06 39 98 44 66', 'Fernand Roux', 'Sainte-Aurèle']
      ],
      notes: ['Itinéraire calculé : de la rue des Tanneurs au péage de Pontaurel-Nord, 11 minutes ; du péage à la cour de service du musée, **24 minutes** (route enneigée, vitesse réduite ce soir-là, constat de la DIR).']
    },
    clue: c3('À 22 h 52, Kessler appelle la boutique d’Ambert à Pontaurel ; le 06 39 98 70 12 qui lui écrit à 23 h 49 est le mobile d’Ambert. Péage → musée : 24 minutes.', 'Ambert n’était pas au musée à 22 h 41 : il décroche son fixe à Pontaurel à 22 h 52.')
  },
  {
    id: 'C04', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'bank', title: 'Relevé du compte de Bastien Kessler', support: 'Réquisition bancaire',
    content: {
      bank: 'BANQUE DU HAUT-JURA', title: 'Relevé de compte — janvier 2027',
      holder: 'M. Bastien KESSLER', account: 'Compte courant n° …8841',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['05/01', 'Loyer atelier personnel', '650,00', ''],
        ['14/01', 'Virement international — GALERIE STALDER SA, GENÈVE — réf. « Solde JBL »', '', '180 000,00'],
        ['15/01', 'Virement — V. AMBERT ANTIQUITÉS — « commission »', '36 000,00', ''],
        ['20/01', 'Réservation hôtel — Genève', '412,00', '']
      ],
      handNote: '',
      footer: 'Document établi sur réquisition du parquet de Pontaurel.'
    },
    clue: c3('Une galerie de Genève verse 180 000 € à Kessler (« Solde JBL ») ; il reverse 36 000 € de « commission » à Ambert.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'interrogatoire', duo: 'A', trio: 'interrogatoire', type: 'courrier', title: 'Lettre de la Galerie Stalder à Victor Ambert', support: 'Courrier saisi à la boutique d’Ambert',
    content: {
      from: ['GALERIE STALDER SA', 'Horlogerie et automates anciens', 'Genève'],
      to: ['M. Victor AMBERT', 'Antiquités', '14, rue des Tanneurs — Pontaurel'],
      place: 'Genève', date: 'le 13 janvier 2027',
      subject: 'Objet : automate « Joueur de dames »',
      body: [
        'Cher Monsieur,',
        'L’automate est arrivé en parfait état. Notre expert a vérifié la platine arrière : le poinçon « JBL 1774 » est bien présent. Notre client est satisfait.',
        'Le solde sera versé demain au restaurateur, comme convenu ; votre commission suivra par son intermédiaire.',
        'Nous vous rappelons notre règle : aucune pièce de cette vente ne doit reparaître sur le marché avant dix ans.',
        'Bien cordialement,'
      ],
      sign: 'E. Stalder'
    },
    clue: c3('L’original, poinçonné « JBL 1774 », est à Genève depuis janvier ; Ambert est l’intermédiaire et le restaurateur est payé.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'B', trio: 'scientifique', type: 'report', title: 'Radiographie de l’automate (en urgence)', support: 'Compte rendu du laboratoire de Besançon',
    content: {
      org: 'LABORATOIRE D’ANALYSE DES ŒUVRES — BESANÇON', ref: 'Examen en urgence — 21/02/2027, 16 h 10', title: 'RADIOGRAPHIE DE L’AUTOMATE « LE JOUEUR DE DAMES »',
      sections: [
        { h: 'Platine arrière', p: ['Laiton laminé moderne, usiné à la machine. **Aucun poinçon.** Traces d’usinage récentes.'] },
        { h: 'Mécanisme', p: ['Rouages neufs pour 80 %. Quelques pièces d’origine réemployées pour l’aspect extérieur.'] },
        { h: 'Conclusion', p: ['**L’objet exposé est une copie récente**, réalisée par un artisan très qualifié qui avait l’original sous les yeux.'] }
      ],
      sign: 'Dr C. Vuillemin'
    },
    clue: c3('L’automate du musée est une copie ; l’original a disparu.', 'Rien.')
  },
  {
    id: 'C07', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'ticket', title: 'Billet de train de Bastien Kessler', support: 'Signalement de la SNCF',
    content: {
      addr: ['TER — BILLET ÉLECTRONIQUE', 'Sainte-Aurèle → Genève-Cornavin'],
      lines: [['Voyageur', 'M. Bastien KESSLER'], ['Départ', 'Dimanche 21/02/2027 — 18:04'], ['Arrivée', '19:41'], ['Achat', '21/02/2027 — 10:12 (en ligne)'], ['Formule', 'Aller simple']],
      pay: ['Payé : 31,20 €'],
      footer: ['Billet nominatif — signalé à la demande du parquet']
    },
    clue: c3('Kessler a acheté à 10 h 12 un aller simple pour Genève, départ 18 h 04.', 'Rien.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'B', trio: 'interrogatoire', type: 'pv', title: 'Audition du maire, Jean-Paul Gaudard', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE PONTAUREL', ref: 'Audition — dimanche 21/02/2027, 16 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Jean-Paul GAUDARD, maire de Sainte-Aurèle'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Où étiez-vous entre 22 h 15 et 23 h ?', 'À la table d’honneur, avec Mme Roche à ma droite. Elle n’a pas bougé : avec sa canne, elle évite l’escalier, et elle me parlait de ses comptes.'],
        ['Et M. Delattre ?', 'Au micro pour la tombola, de la demie moins cinq jusqu’à dix heures cinquante. Il a tiré quarante lots. Je les ai comptés.'],
        ['Avez-vous vu la conservatrice ?', 'Vers 22 h 25, elle est montée à la mezzanine. Je ne l’ai pas revue.']
      ],
      sign: 'J.-P. Gaudard'
    },
    clue: c3('Sabine Roche reste à la table d’honneur de 22 h 15 à 23 h ; Delattre au micro de 22 h 35 à 22 h 50 ; Odile monte à la mezzanine vers 22 h 25.', 'Sabine, Delattre.')
  },
  {
    id: 'C09', act: 3, profile: 'terrain', duo: 'A', trio: 'terrain', type: 'pv', title: 'PV de saisie chez Victor Ambert', support: 'Procès-verbal de perquisition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE PONTAUREL', ref: 'Perquisition — dimanche 21/02/2027, 16 h 50 — 14, rue des Tanneurs, Pontaurel', title: 'PROCÈS-VERBAL DE PERQUISITION ET DE SAISIE',
      paras: [
        'En présence de M. Victor AMBERT, nous perquisitionnons la boutique, l’appartement et la camionnette Renault Master bordeaux portant l’inscription « V. Ambert — Antiquités ».',
        'Dans la camionnette, sous le siège passager : **le sac à main d’Odile Marchal** (portefeuille, clés, carte du musée) et **son cahier de restauration** relié de toile verte. Dans le vide-poche : le ticket de péage de Pontaurel-Nord du 20/02 à 23 h 31 (pièce C02).',
        'Dans la boutique : la lettre de la Galerie Stalder (pièce C05).',
        'M. Ambert déclare : « Je ne sais pas comment ce sac est arrivé là. »'
      ],
      sign: 'Brigade de recherches'
    },
    clue: c3('Le sac et le cahier disparus de la victime sont dans la camionnette d’Ambert, avec le ticket de péage de 23 h 31.', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Marco Pellegrini, barman du Balancier', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE PONTAUREL', ref: 'Audition — dimanche 21/02/2027, 16 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Marco PELLEGRINI, 40 ans, barman du café Le Balancier'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Yanis Belkacem était-il chez vous samedi ?', 'De dix heures vingt à onze heures dix, accoudé au comptoir. Il ruminait son licenciement. Il n’est pas sorti, même pas pour fumer : il fume pas.'],
        ['Que disait-il ?', 'Qu’il était allé sonner au musée, que le gardien l’avait envoyé promener. Qu’il irait aux prud’hommes.']
      ],
      sign: 'M. Pellegrini'
    },
    clue: c3('Yanis au comptoir du Balancier de 22 h 20 à 23 h 10, sans sortir ; il avoue au barman être allé sonner au musée.', 'Yanis.')
  },
  {
    id: 'C11', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Relevé téléphonique de Victor Ambert', support: 'Réquisition — ligne fixe et mobile',
    content: {
      org: 'OPÉRATEUR LYSTEL — RÉQUISITION JUDICIAIRE', title: 'Lignes 03 53 48 51 07 (fixe) et 06 39 98 70 12 (mobile) — nuit du 20 au 21 février 2027',
      intro: 'Relais : « Pontaurel Tanneurs » (centre de Pontaurel) ; « A 39 Pontaurel-Nord » (péage) ; « Sainte-Aurèle Centre » (musée, place du Marché).',
      cols: ['Heure', 'Ligne', 'Événement', 'Relais'],
      rows: [
        ['22:52', 'Fixe', 'Appel reçu du 06 39 98 33 44 — 2 min 30', '— (ligne fixe, boutique)'],
        ['23:20', 'Mobile', 'Activité de données', 'Pontaurel Tanneurs'],
        ['23:31', 'Mobile', 'Activité de données', 'A 39 Pontaurel-Nord'],
        ['23:49', 'Mobile', 'SMS envoyé au 06 39 98 33 44 : « Dans 5 min. Cour. »', 'Sainte-Aurèle Centre'],
        ['00:27', 'Mobile', 'Activité de données', 'Sainte-Aurèle Centre'],
        ['00:51', 'Mobile', 'Activité de données', 'Pontaurel Tanneurs']
      ]
    },
    clue: c3('Ambert décroche à Pontaurel à 22 h 52, passe le péage à 23 h 31, prévient Kessler à 23 h 49 (« Dans 5 min. Cour. »), est au musée jusqu’à 00 h 27 au moins, rentré à 00 h 51.', 'Ambert n’a pas porté le coup.')
  },
  {
    id: 'C12', act: 3, profile: 'scientifique', duo: 'A', type: 'letter', title: 'Cahier de restauration d’Odile Marchal (dernière page)', support: 'Cahier saisi dans la camionnette d’Ambert',
    content: {
      ref: 'Cahier de toile verte — dernière page écrite — samedi 20/02/2027',
      lines: [
        '21 h 52 — Démonstration finie. J’ai ouvert la platine arrière derrière le rideau : PAS DE POINÇON. Le laiton est neuf.',
        'Ce n’est pas le Joueur. C’est une copie, et une très bonne.',
        'Un an à l’atelier, une seule personne avait les mains dessus.',
        'Je lui parle ce soir, dans la tour, à la demie. Je veux l’entendre de sa bouche avant d’appeler la procureure lundi.',
        'Enregistrer la conversation.'
      ]
    },
    clue: c3('Odile a découvert la copie à 21 h 52 ; elle a convoqué le restaurateur dans la tour à 22 h 30 et prévu d’enregistrer.', 'Rien.')
  },
  {
    id: 'C13', act: 3, profile: 'terrain', duo: 'B', trio: 'scientifique', type: 'form', title: 'Fiche de remontage de l’horloge', support: 'Registre accroché dans la tour',
    content: {
      org: 'MUSÉE LACOMBE — HORLOGE MONUMENTALE', ref: 'Registre de remontage — février 2027', hand: true,
      fields: [
        ['06/02 — 9 h 00', 'Remontage. Clé raccrochée anneau en haut. — B. K.'],
        ['13/02 — 9 h 05', 'Remontage. Clé raccrochée anneau en haut. — B. K.'],
        ['20/02 — 9 h 00', 'Remontage. Clé raccrochée anneau en haut. Huilage du rouage des quarts. — B. K.'],
        ['Accès à la clé', 'Restaurateur, conservatrice, régisseuse. La clé ne quitte jamais la tour.']
      ],
      sign: 'B. Kessler'
    },
    clue: c3('Kessler raccroche toujours la clé anneau en haut ; il a huilé le rouage le samedi matin ; la clé ne quitte jamais la tour.', 'Rien.')
  }
];

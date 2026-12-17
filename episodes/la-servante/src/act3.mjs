// La Servante — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’acte III (verrou VIDAL).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const PJ = 'POLICE JUDICIAIRE — ANTENNE DE MONTVERNE';

export default [
  {
    id: 'C01', act: 3, profile: 'terrain', duo: 'A', type: 'pv', title: 'Perquisition du quai de déchargement et de la benne à décors', support: 'Procès-verbal de perquisition',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0351 — Affaire LESCURE', title: 'PROCÈS-VERBAL DE PERQUISITION',
      meta: [['Date', 'Lundi 23 novembre 2026, 12 h'], ['Rédacteur', 'Cne É. Faure, OPJ'], ['Lieu', 'Quai de déchargement et benne extérieure']],
      paras: [
        'Dans la benne à décors, devant la porte du quai, sous des chutes de contreplaqué : le grand **manteau du Roi** (costume de scène, laine rouge bordée de fausse hermine), roulé autour d’une **gueuse de fonte** marquée « 13,5 kg », tachée de sang. Le costumier indique que le manteau était pendu en coulisse côté jardin, au pied de l’escalier de fer.',
        'Dans une poche du manteau : une **pochette d’allumettes du bar Le Cénacle**, à laquelle il manque une allumette.',
        'Porte du quai : aucune trace d’effraction. Dans le canon de la serrure, côté extérieur, **dépôt de graisse noire** frais.',
        'Gueuses transmises au laboratoire (scellé PJ 7). Le manteau et la pochette sont placés sous scellés PJ 8 et 9.'
      ],
      sign: 'Cne É. Faure'
    },
    clue: c3('L’arme : une gueuse, cachée dans le manteau du Roi avec la pochette du Cénacle. La serrure du quai a été ouverte de l’extérieur avec une clé grasse.', '—')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Analyse de la gueuse retrouvée dans la benne', support: 'Rapport du laboratoire de police scientifique',
    content: {
      org: 'LABORATOIRE DE POLICE SCIENTIFIQUE — MONTVERNE', ref: 'Rapport n° LPS 26-2231 — Scellé PJ 7', title: 'RAPPORT D’ANALYSE',
      meta: [['Expert', 'Ingénieur Théo Marchal'], ['Date', '23/11/2026, 19 h']],
      sections: [
        { h: '1. Sang et cheveux', p: ['Sang et cheveux sur une arête : **ADN de Bertrand Lescure**.'] },
        { h: '2. Forme', p: ['Face de 12 × 7 cm : correspond exactement à l’enfoncement crânien décrit à l’autopsie.'] },
        { h: '3. Empreintes', p: ['Aucune empreinte exploitable : la gueuse a été essuyée.'] },
        { h: '4. Fibres', p: ['Prises dans les aspérités de la fonte : **fibres de cachemire bleu marine**, étrangères au manteau du Roi (laine rouge) et aux vêtements de la victime. Traces de Graphitex 2.'] }
      ],
      sign: 'T. Marchal'
    },
    clue: c3('La gueuse est l’arme ; celui qui l’a maniée portait un vêtement de cachemire bleu marine.', '—')
  },
  {
    id: 'C03', act: 3, profile: 'archives', trio: 'interrogatoire', duo: 'A', type: 'mail', title: 'Messagerie de Bertrand Lescure (ordinateur portable)', support: 'Accès numérique : application, écran « Messagerie »',
    content: { ref: 'Ordinateur portable de Bertrand Lescure — bureau de direction — saisi le 23/11/2026', screen: 'mail' },
    clue: c3('Déclaration de paternité programmée pour lundi 8 h : « Le Roi d’hiver » est de Simon Vidal. Lescure avait sommé Arbogast d’avouer « au gril » ; Arbogast avait obtenu pour Duroc la régie de la reprise parisienne ; Duroc est endetté. Corvin a reconnu le texte et donné son cahier.', '—', 'Énigme « Le mot de passe » (VIDAL1987).')
  },
  {
    id: 'C04', act: 3, profile: 'archives', trio: 'terrain', duo: 'B', type: 'table', title: 'Main courante du veilleur de nuit de l’hôtel du Lion d’Or', support: 'Registre manuscrit de la réception',
    content: {
      org: 'HÔTEL DU LION D’OR — VALMAURE', title: 'Main courante de nuit — samedi 21/11 au dimanche 22/11 (veilleur : M. Fabien Roux)',
      cols: ['Heure', 'Client', 'Observation'],
      rows: [
        ['20:02', 'Ch. 12, M. Arbogast', 'Sort, dépose sa clé. Manteau bleu marine, écharpe de soie.'],
        ['23:50', 'Ch. 4, M. et Mme Delmas', 'Rentrent.'],
        ['00:55', 'Ch. 7, M. et Mme Pellerin (spectateurs)', 'Rentrent.'],
        ['01:30', '—', 'Ronde : rien à signaler. Porte d’entrée verrouillée, sonnette de nuit.'],
        ['02:20', 'Ch. 12, M. Arbogast', 'Sonne. Rentre essoufflé, le bas du manteau bleu marine et les manches couverts de **poussière grise**. Dit avoir « aidé à ranger le théâtre ». Demande une brosse à vêtements.'],
        ['06:30', '—', 'Fin de service.']
      ],
      notes: ['Entre 0 h et 6 h, la porte de l’hôtel est verrouillée : tout client doit sonner, et le veilleur note chaque retour.']
    },
    clue: c3('Arbogast rentre à 2 h 20, et non à 1 h 15, manteau bleu marine poussiéreux.', '—')
  },
  {
    id: 'C05', act: 3, profile: 'scientifique', duo: 'A', type: 'table', title: 'Relevés téléphoniques (réquisitions aux opérateurs)', support: 'Tableau de synthèse des réquisitions',
    content: {
      org: PJ, title: 'Synthèse des réquisitions — nuit du 21 au 22/11/2026',
      intro: 'Lignes : B. Lescure 06 39 98 12 07 ; G. Arbogast 06 39 98 71 18 ; R. Duroc 06 39 98 44 60.',
      cols: ['Heure', 'Ligne', 'Événement', 'Relais'],
      rows: [
        ['23:24', 'G. Arbogast', 'Appel sortant vers B. Lescure (1 min 10)', 'Valmaure-Centre'],
        ['23:24', 'B. Lescure', 'Appel entrant de G. Arbogast (1 min 10)', 'Picocellule Valmaure-Licorne'],
        ['23:38', 'B. Lescure', 'SMS sortant vers C. Lescure', 'Picocellule Valmaure-Licorne'],
        ['23:44', 'G. Arbogast', 'Appel sortant vers R. Duroc (1 min 52)', 'Picocellule Valmaure-Licorne'],
        ['23:44', 'R. Duroc', 'Appel entrant de G. Arbogast (1 min 52)', 'Picocellule Valmaure-Licorne'],
        ['00:32', 'G. Arbogast, R. Duroc', 'Quittent la picocellule', 'Valmaure-Centre'],
        ['01:35', 'G. Arbogast', 'Retour sur la picocellule', 'Picocellule Valmaure-Licorne'],
        ['01:35', 'R. Duroc', 'Retour sur la picocellule', 'Picocellule Valmaure-Licorne'],
        ['02:08', 'G. Arbogast', 'Quitte la picocellule', 'Valmaure-Centre'],
        ['02:08', 'R. Duroc', 'Quitte la picocellule', 'Valmaure-Centre'],
        ['02:31', 'R. Duroc', 'Changement de relais', 'Valmaure-Clos (secteur de son domicile)']
      ],
      notes: ['La **picocellule Valmaure-Licorne**, installée en 2024, ne couvre que **l’intérieur du théâtre**.']
    },
    clue: c3('Arbogast appelle Duroc à 23 h 44, depuis l’intérieur du théâtre. Tous deux y reviennent de 1 h 35 à 2 h 08.', '—')
  },
  {
    id: 'C06', act: 3, profile: 'terrain', duo: 'B', type: 'form', title: 'Saisies : manteau de Gilles Arbogast et trousseau de Raphaël Duroc', support: 'Procès-verbal de saisie',
    content: {
      org: PJ + ' — PROCÈS-VERBAL DE SAISIE', ref: 'Affaire LESCURE — 23/11/2026, 16 h',
      fields: [
        ['Saisi chez M. Arbogast (hôtel du Lion d’Or, ch. 12)', 'Manteau long **bleu marine, 100 % cachemire**, récemment brossé. Taches noires aux deux poignets. Une brosse à vêtements de l’hôtel, chargée de poussière grise.'],
        ['Saisi sur M. Duroc', 'Trousseau de 9 clés, dont la **clé de sûreté de la porte du quai** : dépôt de graisse noire sur le panneton.'],
        ['Observations', 'M. Duroc déclare que sa clé « ne quitte jamais son trousseau ». La clé du quai de la victime est restée sur le corps (scellé n° 2).']
      ],
      sign: 'Cne É. Faure', stamp: 'POLICE JUDICIAIRE — MONTVERNE'
    },
    clue: c3('Manteau de cachemire bleu marine d’Arbogast, taché ; clé du quai de Duroc graissée. La clé de la victime était à l’intérieur, sur son corps.', '—')
  },
  {
    id: 'C07', act: 3, profile: 'scientifique', duo: 'A', type: 'report', title: 'Analyse du manteau d’Arbogast et de la clé de Duroc', support: 'Rapport du laboratoire de police scientifique',
    content: {
      org: 'LABORATOIRE DE POLICE SCIENTIFIQUE — MONTVERNE', ref: 'Rapport n° LPS 26-2240 — Scellés PJ 10 et 11', title: 'RAPPORT D’ANALYSE',
      meta: [['Expert', 'Ingénieur Théo Marchal'], ['Date', '23/11/2026, 21 h']],
      sections: [
        { h: '1. Manteau de M. Arbogast', p: ['Les fibres du manteau sont **identiques** à celles trouvées sur la gueuse (C02). Poussière des manches : limaille de fonte grise. Taches des poignets : Graphitex 2.'] },
        { h: '2. Clé du quai de M. Duroc', p: ['Graisse du panneton : Graphitex 2, identique au dépôt trouvé dans la serrure du quai (C01).'] },
        { h: '3. Conclusion', p: ['Le porteur du manteau a manipulé l’arme et les gueuses de la galerie. La clé de M. Duroc a ouvert la porte du quai après avoir été en contact avec la graisse des rails de contrepoids.'] }
      ],
      sign: 'T. Marchal'
    },
    clue: c3('Le manteau d’Arbogast a touché l’arme ; la clé de Duroc a ouvert la porte du quai avec de la graisse des cintres.', '—')
  },
  {
    id: 'C08', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche du photographe de la réception', support: 'Tirages et données horaires (EXIF) des fichiers',
    content: {
      ref: 'Lucien Pagès, photographe mandaté par la ville — heures EXIF ; horloge de l’appareil vérifiée le 23/11 : exacte à la seconde',
      plates: [
        { ill: 'foyer', params: { v: 1 }, caption: '23:18:05 — Au fond du foyer, M. Gilles Arbogast enfile son manteau bleu marine et sort par la porte de la rue.' },
        { ill: 'foyer', params: { v: 2 }, caption: '23:26:40 — Mme Mathilde Sorel salue M. Stéphane Kerboul, clés de voiture à la main : « Je file, on m’attend. »' },
        { ill: 'foyer', params: { v: 3 }, caption: '23:40:12 — M. Stéphane Kerboul porte un toast devant le buffet ; à sa droite, M. Jean-Baptiste Corvin, appuyé sur sa canne.' },
        { ill: 'foyer', params: { v: 4 }, caption: '23:42:30 — M. Corvin montre à M. Kerboul un vieux programme du théâtre.' }
      ]
    },
    clue: c3('Kerboul et Corvin sont au foyer à 23 h 40 et 23 h 42 ; Arbogast part à 23 h 18 ; Mme Sorel part à 23 h 26.', 'Kerboul et Corvin pour le meurtre.')
  },
  {
    id: 'C09', act: 3, profile: 'archives', trio: 'scientifique', duo: 'A', type: 'table', title: 'Relevés de déplacement : taxi et télépéage', support: 'Réponses aux réquisitions',
    content: {
      org: PJ, title: 'Taxis de l’Orbe (voiture 3, traceur GPS) et télépéage (badge 4471-02, Mme M. Sorel)',
      cols: ['Heure', 'Source', 'Événement'],
      rows: [
        ['23:33', 'Taxis de l’Orbe, voiture 3', 'Prise en charge devant le théâtre, place du Marché-aux-Grains. Une cliente, Mme Claire Lescure (paiement par carte).'],
        ['23:45', 'Taxis de l’Orbe, voiture 3', 'Dépose au 12, rue des Tanneurs. 3,1 km, 14,60 €. Trajet direct, sans arrêt.'],
        ['23:58', 'Télépéage, badge 4471-02', 'Barrière de Montverne-Nord, sens Valmaure → Montverne.'],
        ['01:12', 'Télépéage, badge 4471-02', 'Barrière de Montverne-Nord, sens Montverne → Valmaure.']
      ],
      notes: ['Le badge 4471-02 est au nom de Mme Mathilde Sorel ; son véhicule est garé, selon elle, rue Haute, devant le théâtre.']
    },
    clue: c3('Claire est dans le taxi de 23 h 33 à 23 h 45, puis chez Kerboul ; Mme Sorel passe le péage, à 30 min de route, à 23 h 58.', 'Claire et Mme Sorel pour le meurtre.')
  },
  {
    id: 'C10', act: 3, profile: 'archives', trio: 'terrain', duo: 'B', type: 'table', title: 'Bar Le Moderne : direct vidéo et ticket de caisse', support: 'Captures du direct publié par le bar et duplicata de caisse',
    content: {
      org: 'BAR LE MODERNE — QUAI DE L’ORBE', title: 'Direct « Nuit de première » (compte public du bar) et caisse du 21-22/11',
      cols: ['Heure', 'Source', 'Ce qu’on y voit'],
      rows: [
        ['23:32', 'Direct vidéo, début', 'Inès Varenne et Malo Guérin, à la table du fond, encore en tenue de soirée.'],
        ['23:41', 'Direct vidéo, capture', 'Inès Varenne chante au micro ; Malo Guérin l’accompagne à la guitare.'],
        ['23:58', 'Direct vidéo, fin', 'Inès Varenne et Malo Guérin toujours à l’écran.'],
        ['01:47', 'Ticket n° 2211-087', 'Paiement par carte, puce et code, de M. Malo Guérin : 4 bières, 1 eau.'],
        ['02:00', 'Caisse', 'Clôture. Fermeture du bar.']
      ],
      notes: ['Le Moderne est à 600 m du théâtre, 7 min à pied.']
    },
    clue: c3('Inès et Malo sont au Moderne de 23 h 32 à 23 h 58 ; Malo y paie à 1 h 47.', 'Inès et Malo, pour le meurtre comme pour la descente du corps.')
  },
  {
    id: 'C11', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition de Claire Lescure', support: 'Procès-verbal d’audition',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0352 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Lundi 23 novembre 2026, 14 h 30'], ['Personne entendue', 'Mme Claire LESCURE'], ['Enquêteur', 'Lt H. Barral']],
      qa: [
        ['Le taxi de 23 h 33 ?', 'Oui. J’ai pris un taxi devant le théâtre. Je suis allée rue des Tanneurs, chez Stéphane Kerboul. Nous nous voyons depuis deux ans.'],
        ['Le message de 23 h 40 ?', 'Je lui ai répondu depuis le taxi. « Fais attention à toi là-haut. » J’ai écrit que je dormais chez ma sœur. C’était faux.'],
        ['Stéphane Kerboul est rentré à quelle heure ?', 'Vers 0 h 30. Il n’est plus ressorti.']
      ],
      sign: 'Lu et approuvé — C. Lescure'
    },
    clue: c3('Claire reconnaît sa liaison avec Kerboul et le taxi.', 'Claire (avec C09).')
  },
  {
    id: 'C12', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Seconde audition de Jean-Baptiste Corvin', support: 'Procès-verbal d’audition',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0353 — Audition', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Lundi 23 novembre 2026, 15 h'], ['Personne entendue', 'M. Jean-Baptiste CORVIN'], ['Enquêteur', 'Lt H. Barral']],
      qa: [
        ['Vous connaissiez ce texte.', 'Oui. Je l’ai reconnu dès la première lecture, en septembre. En 1987, j’étais le souffleur des répétitions de la pièce de Simon : j’avais tout le texte dans mon cahier du souffleur, avec ses corrections dans la marge.'],
        ['Pourquoi avoir menti ?', 'Parce que j’ai eu peur de Gilles. C’était lui qui rangeait les cahiers d’écolier de Simon, au secrétariat. Le secrétariat n’a pas brûlé.'],
        ['Qu’avez-vous fait du cahier ?', 'Je l’ai donné à Bertrand le 10 novembre. Il m’a promis de rendre son nom à Simon.']
      ],
      sign: 'Lu et approuvé — J.-B. Corvin'
    },
    clue: c3('Corvin a gardé le cahier du souffleur de 1987 et l’a remis à Lescure. Arbogast rangeait les cahiers de Simon Vidal.', '—')
  },
  {
    id: 'C13', act: 3, profile: 'terrain', duo: 'A', type: 'letter', title: 'Carnet de Bertrand Lescure', support: 'Carnet de poche, saisi dans son bureau',
    content: {
      ref: 'Carnet noir trouvé dans le tiroir du bureau de direction — dernière page écrite',
      lines: [
        'Il a eu trente-neuf ans pour le dire.',
        'Samedi, après le discours, comme autrefois.',
        'Je lui laisse une dernière chance.',
        'S’il se tait, lundi je montre ce que m’a confié le',
        '4-1 1-1 3-1 2-1 5-4 6-1 4-2 5-3 1-2',
        '(clé : le programme de la saison 1986-1987, liste des personnages ; premier chiffre = numéro du personnage, second = rang de la lettre dans son nom)'
      ]
    },
    clue: c3('Message chiffré : la preuve a été confiée par le SOUFFLEUR (Corvin).', '—')
  },
  {
    id: 'C14', act: 3, profile: 'archives', trio: 'scientifique', duo: 'B', type: 'book', title: 'Programme de la saison 1986-1987 du Théâtre de la Licorne', support: 'Feuillet imprimé, fonds Corvin',
    content: {
      title: 'Théâtre de la Licorne — saison 1986-1987',
      edition: 'Feuillet conservé aux archives du théâtre (fonds J.-B. Corvin)',
      intro: 'Création prévue le 12 mai 1987 : « Le Roi d’hiver », drame en vers de **Simon Vidal**. Mise en scène : Henri Maréchal. Secrétariat de la troupe : Gilles Arbogast. Souffleur : Jean-Baptiste Corvin.',
      cols: ['N°', 'Personnage', 'Rôle', 'Interprète'],
      rows: [
        ['1', 'ORSANE', 'le Roi d’hiver', 'Paul Dutreuil'],
        ['2', 'FLAVIEN', 'le fou du roi', 'Bertrand Lescure'],
        ['3', 'ULRIQUE', 'la reine', 'Marthe Collin'],
        ['4', 'SELENE', 'la fille du roi', 'Agnès Royer'],
        ['5', 'GAUFRID', 'le capitaine des gardes', 'Simon Vidal'],
        ['6', 'LUDOVINE', 'la nourrice', 'Jeanne Prat'],
        ['7', 'CASSIUS', 'l’ambassadeur du printemps', 'Luc Arnaud']
      ],
      footer: 'Représentations annulées après l’incendie du 3 mars 1987.'
    },
    clue: c3('« Le Roi d’hiver » était annoncé en 1987 comme une pièce de Simon Vidal, avec les mêmes personnages. Clé du carnet.', '—')
  },
  {
    id: 'C15', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition du barman du Cénacle', support: 'Procès-verbal d’audition de témoin',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0354 — Audition de témoin', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Lundi 23 novembre 2026, 15 h 30'], ['Témoin', 'M. Karim BENHADDOU, 38 ans, barman du Cénacle'], ['Enquêteur', 'Lt H. Barral']],
      qa: [
        ['Qui est venu après la première ?', 'Une dizaine de comédiens de la troupe, dès minuit. M. Arbogast et M. Duroc sont arrivés ensemble à 0 h 41. Ils se sont fait remarquer : M. Arbogast a payé une tournée générale. Ils ont pris des pochettes d’allumettes sur le comptoir.'],
        ['À quelle heure sont-ils partis ?', 'À la fermeture, à 1 h pile. Ensemble. **Ils sont partis à pied vers la place du Marché-aux-Grains, du côté du théâtre**, pas vers la place de la République.'],
        ['Avaient-ils l’air ivres ?', 'Non. Ils n’ont presque pas bu. M. Duroc regardait sa montre.']
      ],
      sign: 'Lu et approuvé — K. Benhaddou'
    },
    clue: c3('Arbogast et Duroc quittent le Cénacle ensemble à 1 h, vers le théâtre ; ils y ont pris des pochettes d’allumettes.', '—')
  },
  {
    id: 'C16', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Secondes auditions de Malo Guérin et d’Inès Varenne', support: 'Procès-verbaux d’audition (extraits)',
    content: {
      org: PJ, ref: 'PV n° 26/PJ/0355 et 0356 — Auditions', title: 'PROCÈS-VERBAUX D’AUDITION (EXTRAITS)',
      meta: [['Date', 'Lundi 23 novembre 2026, 16 h'], ['Enquêteur', 'Cne É. Faure']],
      qa: [
        ['Mme VARENNE — Le code 04 à 23 h 22 ?', 'Je suis revenue deux minutes glisser ma lettre sous la porte de son bureau. Je ne l’ai pas vu. Je suis ressortie à 23 h 24 et j’ai rejoint Malo. On a chanté au Moderne toute la soirée : le bar filmait en direct.'],
        ['M. GUÉRIN — L’avertissement ?', 'J’ai menti, oui. J’avais peur qu’on m’accuse : une trappe ouverte, ça ressemble à ma négligence. À 23 h, j’ai signé le stock de gueuses sans le recompter. Mais la trappe 3, je l’ai fermée.'],
        ['M. GUÉRIN — Comment descendre un homme avec la 14 ?', 'Pour un homme de 80 kilos, il faut ajouter six gueuses dans la cage, sinon la porteuse tombe. Et il faut être deux : un sur la galerie pour charger et accompagner, un au plateau, sur la corde et le frein. Il faut connaître les cintres. Moi, à cette heure-là, j’étais au Moderne jusqu’à la fermeture.']
      ],
      sign: 'Lu et approuvé — I. Varenne, M. Guérin'
    },
    clue: c3('Inès et Malo reconnaissent leurs mensonges. Descendre le corps exigeait deux personnes qui connaissent les cintres.', 'Inès et Malo (avec C10).')
  }
];

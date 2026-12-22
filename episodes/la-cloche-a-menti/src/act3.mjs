// La cloche a menti — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « Les losanges »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'BRIGADE DE RECHERCHES DE VAUCLARE';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'bank', title: 'Relevé du compte « Câble »', support: 'Transmis par la banque',
    content: {
      bank: 'BANQUE DES CAUSSES — VAUCLARE', title: 'Relevé de compte — mars à octobre 2028',
      holder: 'Titulaire : Monastère de Roquevent. Signature : frère Côme DAUBRÉE', account: 'Compte n° …2087, « Câble du panier »',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['02/03', 'Dons des Amis de Roquevent, solde de la collecte', '', '148 000,00'],
        ['20/03', 'Virement à ALTÉA PLACEMENTS', '**148 000,00**', ''],
        ['29/09', 'ALTÉA PLACEMENTS, fin de contrat', '', '**310,00**'],
        ['02/10', 'Dépôt d’espèces', '', '90,00']
      ],
      handNote: '',
      footer: 'Aucun paiement à un fabricant de câbles n’apparaît sur ce compte.'
    },
    clue: c3('Côme a placé tout l’argent du câble le 20 mars. Il n’en reste que 310 €. Aucun câble n’a été payé.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'table', title: 'Le certificat et le câble', support: 'Mesures de votre équipe, 15 octobre',
    content: {
      org: 'CÂBLE DU PANIER DE ROQUEVENT', title: 'CE QUE DIT LE PAPIER, CE QUE DIT LE CÂBLE',
      intro: 'À gauche, le certificat rangé à l’économat. À droite, ce que vous avez mesuré, à la lampe, avec Simon Carrère.',
      cols: ['Point', 'Certificat du 18/04/2028', 'Mesuré aujourd’hui'],
      rows: [
        ['Année gravée sur le plomb', '2028', '**1987**'],
        ['Épaisseur', '22 mm', '19 mm'],
        ['Fils cassés, sur le premier mètre', '0', '**14**'],
        ['Charge permise', '900 kg', '**Aucune : à remplacer sans délai**']
      ],
      notes: ['Certificat signé pour la communauté par le père prieur et par le cellérier.', 'Vous êtes montés avec ce câble, à 13 h 40.']
    },
    clue: c3('Le câble n’a jamais été changé : il date de 1987 et s’effiloche. Le certificat est faux.', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal des postes intérieurs', support: 'Extraction du central, à la porterie',
    content: {
      org: 'TÉLÉPHONES INTÉRIEURS — ROQUEVENT', title: 'APPELS ENTRE POSTES — 15/10/2028, 0 H – 3 H 30',
      intro: 'Heure par satellite. Appels intérieurs seulement.',
      cols: ['Heure', 'De', 'Vers', 'Durée'],
      rows: [
        ['00:08:20', '60 21 (atelier de S. Carrère)', '60 22 (fournil)', '0:15'],
        ['01:24:40', '**60 20 (chambre du treuil)**', '**60 16 (infirmerie)**', '**0:25**'],
        ['02:52:00', '**60 16 (infirmerie)**', '**60 10 (cellule du prieur)**', '0:10']
      ],
      notes: ['Les conversations ne sont pas enregistrées, seulement les appels.']
    },
    clue: c3('Quatre minutes après le coup, quelqu’un appelle l’infirmerie depuis la chambre du treuil. À 2:52, l’infirmerie, où se trouve Côme, rappelle le prieur : huit minutes plus tard, la cloche sonne un coup.', 'Rien seul.')
  },
  {
    id: 'C04', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Ce qu’il voulait dire au chapitre', support: 'Brouillon trouvé dans l’armoire d’Anselme Corbier',
    content: {
      from: ['Frère Anselme', 'Sonneur'],
      to: ['Mes frères', 'À lire dimanche, à 9 h'],
      place: 'Roquevent', date: 'le 14 octobre 2028',
      subject: 'Pour le chapitre',
      body: [
        'Mes frères,',
        'Le câble du panier n’a pas été changé. J’en ai compté les fils cassés. **Mercredi, cent vingt personnes veulent monter avec.**',
        'L’un de nous le sait. Je lui ai laissé **jusqu’à dimanche, 9 h**, pour le dire lui-même. S’il a parlé avant moi, déchirez cette feuille et embrassez-le.',
        'S’il se tait, je couperai le moteur. Et je donnerai la clé aux gendarmes.'
      ],
      sign: 'Fr. Anselme'
    },
    clue: c3('Anselme laissait au coupable jusqu’à dimanche 9 h pour avouer que le câble n’avait pas été changé. Il voulait empêcher la montée de mercredi.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Fouille chez frère Côme', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 4 — Économat et cellule de Côme Daubrée — 15/10/2028, 16 h 50',
      plates: [
        { ill: 'rv_economat', params: { v: 1 }, caption: 'Photo 1 — L’économat. Sous les pots de confiture, un **tampon taillé dans une gomme** : « CÂBLERIES MARCHETTI ». À côté, trois factures d’essai.' },
        { ill: 'rv_economat', params: { v: 2 }, caption: 'Photo 2 — Sa cellule. Un lit, une table, **un gobelet de bois**. Pas un éclat de verre, pas une goutte de sang.' }
      ]
    },
    clue: c3('Côme a fabriqué un faux tampon du fabricant. Dans sa cellule, aucun verre n’a été cassé.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'report', title: 'Expertise des capteurs du rocher', support: 'Service de surveillance des falaises',
    content: {
      org: 'SURVEILLANCE DES FALAISES', ref: 'Trois capteurs, sous le monastère', title: 'VIBRATIONS DU ROCHER, NUIT DU 14 AU 15 OCTOBRE',
      sections: [
        { h: 'Vibration n° 1 — 01:20:42', p: ['Un choc bref, puis un objet qui tombe sur du métal. Origine : **chambre du treuil**.'] },
        { h: 'Vibration n° 2 — de 01:39 à 01:57', p: ['Un roulement lent et régulier. Il part de la chambre du treuil, suit la **galerie nord** et s’arrête au pied du clocher.'] },
        { h: 'Vibration n° 3 — 03:00:10', p: ['La grosse cloche, **un coup**. Traction nette et franche, comme celle d’un sonneur. **Aucune chute**, ni avant, ni après.'] }
      ],
      sign: 'Ingénieure H. Vasseur'
    },
    clue: c3('Le coup a lieu dans la chambre du treuil à 1:20:42. La charrette roule de 1:39 à 1:57. La cloche est sonnée par quelqu’un à 3:00, heure exacte : personne n’est tombé.', 'La chute.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'A', type: 'invoice', title: 'La facture et le démenti', support: 'Facture de l’économat, annotée par le fabricant',
    content: {
      company: 'CÂBLERIES MARCHETTI', addr: ['Zone des Tanneries', 'Vauclare'],
      title: 'FACTURE N° 2028-0417 — 18/04/2028',
      lines: [['Câble d’acier, 22 mm, 310 m', '121 000,00 €'], ['Pose et essais', '27 000,00 €']],
      total: '148 000,00 €',
      notes: ['Réponse du fabricant, 15/10/2028, 16 h 20 : « **Cette facture n’est pas de nous.** Roquevent a demandé un devis en février. Nous n’avons jamais reçu de commande. **Nous n’avons ni livré, ni posé ce câble.** »', '« Et notre nom s’écrit avec deux T. Sur votre tampon, il y en a un et demi. »']
    },
    clue: c3('La facture du câble est fausse : le fabricant n’a jamais rien livré.', 'Rien.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Séverin Maupas, hôtelier', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 15/10/2028, 16 h 50', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Séverin MAUPAS, 44 ans, hôtelier'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'Dans ma cellule. **J’ai dormi du premier au dernier coup.**'],
        ['Avez-vous remarqué quelque chose à propos de la cloche ?', 'Non. Pourquoi ? **Elle est toujours juste.** Anselme y veillait.'],
        ['Qui a proposé de fouiller la sacoche de Nino ?', 'Frère Côme. Il est redescendu de l’horloge avec la montre dans la main. Il pleurait.'],
        ['Qui a fait monter le certificat du câble à la signature ?', 'Frère Côme. Le père prieur signe tout ce que Côme lui tend. Nous aussi, d’ailleurs. Il est si gentil.']
      ],
      sign: 'S. Maupas'
    },
    clue: c3('Séverin dit avoir dormi (faux : B03). C’est Côme qui est monté à l’horloge, qui a « trouvé » la montre et qui a fait signer le certificat.', 'Rien.')
  },
  {
    id: 'C09', act: 3, profile: 'scientifique', duo: 'B', type: 'form', title: 'Registre des soins', support: 'Page du 15 octobre',
    content: {
      org: 'INFIRMERIE — REGISTRE DES SOINS', ref: 'Rédigé par le Dr Brandt',
      fields: [
        ['Patient', 'Frère Côme, 52 ans. Arrivé à 1 h 30 au cadran.'],
        ['Blessure', 'Coupure à la paume droite. **Très fine et profonde, comme faite par un fil.** Aucun éclat de verre.'],
        ['Remarque', 'De la **graisse bleue** dans la plaie. Il dit que c’est du cirage.'],
        ['Soins', 'Lavage, quatre points, bandage. Il tremble. Il demande plusieurs fois l’heure.']
      ],
      sign: 'Dr A. Brandt', stamp: 'Infirmerie — Roquevent'
    },
    clue: c3('Côme s’est coupé sur un fil fin et gras, pas sur un verre. La graisse bleue vient de la chambre du treuil (B05).', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Côme Daubrée, cellérier', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 15/10/2028, 17 h', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Côme DAUBRÉE, 52 ans, cellérier'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Où étiez-vous avant d’aller à l’infirmerie ?', 'Dans mon lit. **Je dormais.** Je me suis levé pour boire, et j’ai cassé mon verre.'],
        ['Êtes-vous allé dans la chambre du treuil ?', '**Pas depuis avril.** J’ai le vertige, rien que d’en parler.'],
        ['Le câble a-t-il été changé ?', '**Bien sûr.** J’ai la facture, j’ai le certificat. Vous êtes montés avec, non ?'],
        ['Pourquoi donner l’heure au Dr Brandt ?', 'J’ai fait cela ? On dit n’importe quoi, quand on saigne.']
      ],
      sign: 'C. Daubrée'
    },
    clue: c3('Côme ment trois fois : sur sa cellule, sur le verre, sur le câble.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'B', type: 'table', title: 'Ordinateur de l’économat', support: 'Extraction du disque',
    content: {
      org: 'ÉCONOMAT — COMPTE « CELLERIER »', title: 'FICHIERS RÉCUPÉRÉS DANS LA CORBEILLE',
      cols: ['Date et heure', 'Fichier', 'Action'],
      rows: [
        ['14/04/2028, 22:14', 'facture_cable', 'Créé'],
        ['14/04/2028, 23:02', 'certificat_cable', 'Créé'],
        ['29/09/2028, 23:47', 'lettre_au_prieur', 'Créé, jamais envoyé : « Mon père, j’ai fait une chose terrible. »'],
        ['15/10/2028, 06:48', 'les trois fichiers', '**Supprimés**']
      ],
      notes: ['Un seul utilisateur connaît le mot de passe : frère Côme.']
    },
    clue: c3('Côme a créé la fausse facture et le faux certificat en avril. Il a failli avouer en septembre. Il a tout effacé le matin de la découverte du corps.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Empreintes de la galerie nord', support: 'Relevé de votre équipe',
    content: {
      org: 'GALERIE NORD', title: 'TRACES DE PAS DANS LA POUSSIÈRE, ENTRE LES ROUES DE LA CHARRETTE',
      intro: 'Traces fraîches : un aller à pas lourds, un retour à pas longs. Une seule personne. Pointure 44, **talon à trois clous**.',
      cols: ['Sandales de…', 'Pointure', 'Talon'],
      rows: [
        ['Père Ambroise', '44', '**Trois clous**'],
        ['Frère Côme', '41', 'Lisse'],
        ['Frère Séverin', '44', 'Lisse'],
        ['Simon Carrère', '45', 'Caoutchouc'],
        ['Frère Anselme', '43', 'Quatre clous']
      ],
      notes: ['Les sandales du prieur viennent de Rome : un cadeau. Personne d’autre n’en a de semblables.']
    },
    clue: c3('C’est Ambroise qui a poussé la charrette dans la galerie nord.', 'Tous sauf Ambroise Vidalenc (pour le transport).')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'form', title: 'Page arrachée du carnet du treuil', support: 'Retrouvée dans le poêle de l’économat, à demi brûlée',
    content: {
      org: 'CARNET DE GRAISSAGE DU TREUIL', ref: 'Page du samedi 7 octobre 2028', hand: true,
      fields: [
        ['Travail', 'Nettoyé le câble à la brosse, sur un mètre.'],
        ['Vu', '**Plomb gravé 1987.** Quatorze fils cassés. Ils piquent les doigts.'],
        ['Demandé à', 'Fr. Côme. Il dit : « erreur de gravure ». Il m’a donné un pot de confiture.'],
        ['À faire', 'Compter encore. Prier. Parler.']
      ],
      sign: 'Fr. Anselme', stamp: 'Treuil'
    },
    clue: c3('Dès le 7 octobre, Anselme savait que le câble était l’ancien, et il l’avait dit à Côme. Côme a arraché et brûlé la page.', 'Rien.')
  }
];

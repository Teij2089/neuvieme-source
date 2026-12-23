// Personne n'a sonné — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Énigme « Tournez-la » (l’étiquette et la molette).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const BN = 'BRIGADE DE NUIT — VALDORNE';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'audio', title: 'Écoute n° 3 — le bureau', support: 'Écoute téléphonique autorisée par la juge',
    content: {
      ref: 'Écoute n° 3 — vendredi 12 décembre 2031, 6 h 12 — du poste 40 02 vers un téléphone sans nom',
      lines: [
        { sp: 'Bérénice Cassagne', t: 'C’est moi. Ils ont trouvé la sonnette dans le linge.' },
        { sp: 'La voix', t: 'Je t’avais dit de me la rendre.' },
        { sp: 'Bérénice Cassagne', t: 'J’ai eu peur. **J’ai sonné, comme tu m’as dit.** J’ai compté jusqu’à trois, et je l’ai jetée. Tu m’avais dit : « Elle s’est éteinte dans son sommeil. Il faut que ça sonne, au moins une fois, sinon ils vont encore parler des sonnettes. »' },
        { sp: 'La voix', t: 'Pas au téléphone.' },
        { sp: 'Bérénice Cassagne', t: 'Il y avait une blessure. Derrière la tête. **On ne se blesse pas la tête dans son sommeil.** Qu’est-ce que tu as fait ?' },
        { sp: 'La voix', t: 'Rien. Rien du tout. Va te reposer. À huit heures, c’est fini.' },
        { sp: 'Bérénice Cassagne', t: 'À huit heures, ils emmènent Leïla.' },
        { sp: 'La voix', t: '[Un bruit de compresseur, qui démarre. On raccroche.]' }
      ],
      voices: { 'Bérénice Cassagne': { pitch: 0.96, rate: 1.0 }, 'La voix': { pitch: 0.82, rate: 1.0 } }
    },
    clue: c3('C’est Bérénice Cassagne qui a sonné à 3 h 12, parce qu’on le lui avait demandé. Elle croyait à une mort naturelle. Derrière l’autre voix, on entend un compresseur.', 'Bérénice Cassagne, pour le crime : elle ne savait pas.')
  },
  {
    id: 'C02', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'invoice', title: 'La facture des sonnettes', support: 'Facture trouvée à la comptabilité',
    content: {
      company: 'CARILLON SERVICES', addr: ['Boîte postale 40', 'Valdorne'], title: 'Facture n° 1 — 10 juin 2031',
      client: 'Hôpital de la Miséricorde, service technique',
      lines: [['60 sonnettes sans fil, neuves, à 480 €', '28 800 €'], ['Livraison et installation par le client', '0 €']],
      total: '28 800 €',
      notes: ['Payable en trois fois.', 'Commande passée par : T. Lannoy. Bon pour accord : B. Cassagne.', 'C’est la **facture n° 1**. La société a été créée le 2 juin 2031. Elle n’a jamais eu d’autre client.']
    },
    clue: c3('Soixante sonnettes vendues « neuves », 480 € pièce, par une société créée huit jours plus tôt, qui n’a qu’un seul client.', 'Rien seul : qui est derrière Carillon Services ?')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'bank', title: 'Le relevé de Thibaud Lannoy', support: 'Relevé de compte, obtenu par la juge',
    content: {
      bank: 'BANQUE DU VAL', title: 'Relevé de compte — 1er juin au 31 août 2031', holder: 'M. Thibaud LANNOY', account: 'Compte n° …4016',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['02/06', 'Salaire, hôpital de la Miséricorde', '', '2 140,00'],
        ['04/06', 'Liquidation Clinique des Acacias, lot de 60 sonnettes', '900,00', ''],
        ['05/06', 'Loyer', '640,00', ''],
        ['20/06', 'Virement reçu, Carillon Services', '', '9 600,00'],
        ['30/06', 'Salaire, hôpital de la Miséricorde', '', '2 140,00'],
        ['05/07', 'Loyer', '640,00', ''],
        ['11/07', 'Virement reçu, Carillon Services', '', '9 600,00'],
        ['14/07', 'Restaurant Le Quai', '46,20', ''],
        ['25/07', 'Virement reçu, Carillon Services', '', '9 600,00'],
        ['30/07', 'Ferry pour la Corse : billet annulé, remboursement', '', '212,00'],
        ['31/07', 'Salaire, hôpital de la Miséricorde', '', '2 140,00'],
        ['05/08', 'Loyer', '640,00', ''],
        ['09/08', 'Distributeur de café, 3e étage, hôpital de la Miséricorde — 04:12', '1,20', ''],
        ['29/08', 'Assurance de la voiture', '58,00', '']
      ],
      handNote: 'La juge, au crayon : « Tout est là. Je n’ai pas dit que c’était en gros. »',
    },
    clue: c3('Thibaud Lannoy a acheté 60 sonnettes 900 € à une clinique fermée. Carillon Services lui a versé 3 × 9 600 € = 28 800 €. Il n’est pas allé en Corse : le 9 août, à 4 h 12, il buvait un café au troisième étage.', 'Rien d’autre.')
  },
  {
    id: 'C04', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le tableau de 1962', support: 'Photos prises dans la lingerie',
    content: {
      ref: 'Vieux tableau d’appel en bois — devant et derrière',
      plates: [
        { ill: 'pn_tableau', params: { v: 1 }, caption: 'Le devant. Six petites lampes, six numéros : 9, 10, 11, 12, 13, 14. Une trace de doigt, dans la poussière, sous le 13.' },
        { ill: 'pn_tableau', params: { v: 2 }, caption: 'Le derrière. Six fils partent des lampes. Cinq sont vissés. **Le fil du 13 est enroulé sur lui-même, encore dans son papier d’usine. Il n’a jamais été branché.** À côté, au crayon, toute fraîche, la date de cette nuit, et deux mots : « Pas moi. »' }
      ]
    },
    clue: c3('La sonnette de la chambre 13 n’a jamais pu marcher, de 1962 à 1979. Philomène Garrigue l’a compris cette nuit, juste avant de mourir.', 'Rien seul.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'A', type: 'photo', title: 'La fouille de l’atelier', support: 'Photos prises à 6 h 50',
    content: {
      ref: 'Atelier technique — sous-sol',
      plates: [
        { ill: 'pn_atelier', params: { v: 1 }, caption: 'Sous l’établi, un carton : « TECHNIQUE — PAS TOUCHE ». Dedans, de vieilles étiquettes décollées : « **CLINIQUE DES ACACIAS** ». Et quatre bombes de peinture blanche.' },
        { ill: 'pn_atelier', params: { v: 2 }, caption: 'Dans un tiroir, un tampon : « **CARILLON SERVICES — VALDORNE** ». Et une carte postale de Corse, avec le prix encore collé : « 0,80 € — kiosque de la gare de Valdorne ».' }
      ]
    },
    clue: c3('Le carton de la lingerie est dans l’atelier. Les sonnettes « neuves » viennent d’une clinique fermée. Le tampon de Carillon Services est dans le tiroir de Thibaud Lannoy.', 'Rien d’autre.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'table', title: 'Le compteur de l’atelier', support: 'Relevé du compteur électrique',
    content: {
      org: 'SOUS-SOL — COMPTEUR DE L’ATELIER', title: 'Nuit du 11 au 12 décembre 2031',
      intro: 'Le compresseur demande beaucoup de courant. On voit très bien quand il tourne.',
      cols: ['De', 'À', 'Compresseur'],
      rows: [['00:50', '01:36', 'En marche'], ['01:36', '02:08', '**Arrêté**'], ['02:08', '03:01', 'En marche'], ['03:01', '04:00', 'Arrêté']],
      notes: ['Trente-deux minutes d’arrêt.', 'De l’atelier au couloir du troisième : quatre minutes, par l’escalier de service.']
    },
    clue: c3('Le compresseur s’est arrêté de 1 h 36 à 2 h 08. Thibaud Lannoy a menti : il a eu trente-deux minutes, dont huit d’escalier.', 'Son alibi.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'B', type: 'report', title: 'L’essai des soixante sonnettes', support: 'Rapport de vos collègues, 6 h 20',
    content: {
      org: BN, ref: 'Essai complet — 12/12/2031', title: 'ESSAI DES SONNETTES',
      sections: [
        { h: 'Résultat', p: ['Nous avons appuyé sur les soixante sonnettes de l’hôpital. **43 sonnent. 17 ne sonnent pas.** Il a fallu deux heures et dix minutes, à trois.'] },
        { h: 'Sous la peinture', p: ['Elles sont repeintes. Dessous, le plastique est jaune. Certaines piles sont soudées depuis plus de dix ans.'] },
        { h: 'Chambre 9', p: ['La sonnette de la chambre 9 est vide. **Il n’y a rien dedans : ni pile, ni fil.** M. Vigier a bien appuyé. Elle ne pouvait pas sonner.'] },
        { h: 'La molette', p: ['Pour tourner la molette qui choisit le numéro, il faut une clé à coder. Il n’y en a qu’une dans l’hôpital. **Elle est rangée à l’atelier technique.**'] }
      ],
      sign: 'Brigadier A. Pomerol'
    },
    clue: c3('Dix-sept sonnettes sont muettes. Celle de la chambre 9 était vide : Marceau Vigier a appelé, et Leïla Haddadi ne pouvait pas l’entendre. Seul l’atelier peut changer le numéro d’une sonnette.', 'Leïla Haddadi, pour la mort du 9 août.')
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'Le procès-verbal de réception', support: 'Formulaire de juin',
    content: {
      org: 'RÉCEPTION DE MATÉRIEL', ref: 'Soixante sonnettes — Carillon Services', hand: true,
      fields: [
        ['Date', 'Lundi 16 juin 2031'],
        ['Début des essais', '16 h 40'],
        ['Fin des essais', '**16 h 50**'],
        ['Nombre de sonnettes essayées', '60'],
        ['Nombre de pannes', '0'],
        ['Présenté par', 'T. Lannoy'],
        ['Observations', 'Week-end chargé. Je fais confiance à la technique.']
      ],
      sign: 'B. Cassagne', stamp: 'Miséricorde — cadre de nuit'
    },
    clue: c3('Soixante sonnettes essayées en dix minutes : une toutes les dix secondes, sur quatre étages. Bérénice Cassagne a signé sans tester.', 'Rien seul.')
  },
  {
    id: 'C09', act: 3, profile: 'interrogatoire', duo: 'B', type: 'courrier', title: 'La lettre à l’inspectrice', support: 'Lettre trouvée dans le livret',
    content: {
      from: ['Philomène Garrigue', 'Chambre 12'], to: ['Madame l’inspectrice', 'Vendredi, 9 h'], place: 'Valdorne', date: 'le 11 décembre 2031',
      subject: 'une petite infirmière, et une grande erreur',
      body: [
        'Madame, je vous donne un carnet. Il dit que des sonnettes ne sonnent pas. Je ne sais pas qui les a vendues, et je ne veux punir personne. **Je veux qu’on les change, et qu’on dise à Leïla Haddadi qu’elle n’a rien manqué.**',
        'Je sais de quoi je parle. En janvier 1979, j’avais vingt et un ans. Une dame est morte dans la chambre 13. On a trouvé la sonnette dans sa main. J’ai juré que je n’avais rien entendu. On m’a répondu : « Vous dormiez. »',
        'Je ne dormais pas. Mais au bout de quelques années, je n’en étais plus sûre. Je n’ai plus jamais dormi la nuit. Pas par vocation, madame. Pour être sûre.',
        'Ce soir, je retourne dans la 13. J’ai gardé la clé. On a gardé le vieux tableau. Je veux voir le fil.'
      ],
      sign: 'P. Garrigue'
    },
    clue: c3('Philomène Garrigue ne voulait punir personne. Elle voulait innocenter Leïla Haddadi. Et elle retournait dans l’ancienne chambre 13 pour savoir si, en 1979, la sonnette pouvait marcher.', 'Le chantage.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition de Thibaud Lannoy', support: 'Procès-verbal',
    content: {
      org: BN, ref: 'PV 12-08 — 12/12/2031, 6 h 40', title: 'SECONDE AUDITION',
      meta: [['Entendu', 'Thibaud LANNOY, 47 ans, responsable technique'], ['Où', 'Au poste de soins. Il a réparé la chaise avant de s’asseoir.']],
      qa: [
        ['Où étiez-vous le 9 août ?', '**En Corse. Du 1er au 20.** J’ai encore le sable dans la voiture.'],
        ['Connaissez-vous Carillon Services ?', 'De nom. Des gens sérieux. Je ne les ai jamais rencontrés.'],
        ['Êtes-vous entré dans la lingerie, cette nuit ?', 'Pour quoi faire ? Je ne sais même plus où est ma clé.'],
        ['Que pensez-vous de Leïla Haddadi ?', 'Une fille bien. [Il regarde ses mains.] **Elle s’en remettra. On s’en remet.** Je veux dire, si elle n’a rien fait.']
      ],
      sign: 'T. Lannoy'
    },
    clue: c3('Trois mensonges : la Corse, Carillon Services, la lingerie. Le relevé de compte, le tampon et le compteur disent le contraire.', 'Rien d’autre.')
  },
  {
    id: 'C11', act: 3, profile: 'interrogatoire', duo: 'B', type: 'press', title: '« L’infirmière n’a rien entendu »', support: 'Vieux journal, retrouvé sous les draps',
    content: {
      masthead: 'LE COURRIER DE VALDORNE', date: 'Mardi 16 janvier 1979', issue: 'n° 1 012', old: true, kicker: 'À L’HÔPITAL', headline: 'L’infirmière n’a rien entendu',
      standfirst: 'Une malade est morte dimanche, chambre 13, la sonnette dans la main.', byline: 'De notre rédaction',
      paras: [
        'La nuit était calme, dit-on à l’hôpital de la Miséricorde. Une seule infirmière veillait l’étage. **Elle a vingt et un ans, et c’était son premier hiver.**',
        'Elle affirme que la lampe du 13 ne s’est pas allumée. La direction ne la croit pas : le tableau, posé en 1962, « n’a jamais eu la moindre panne ».',
        'Personne, à notre connaissance, n’a regardé derrière.'
      ],
      sidebar: { h: 'Décision', paras: ['La chambre 13 sera fermée. La jeune infirmière garde son poste. « Elle a demandé à rester de nuit », précise l’hôpital.'] }
    },
    clue: c3('En janvier 1979, Philomène Garrigue a été accusée exactement comme Leïla Haddadi. Personne n’avait regardé derrière le tableau.', 'Rien d’autre.')
  },
  {
    id: 'C12', act: 3, profile: 'terrain', duo: 'B', type: 'cctv', title: 'La caméra de la terrasse', support: 'Relevé de vidéosurveillance',
    content: {
      cam: 'CAMÉRA UNIQUE — TERRASSE, AIRE DE L’HÉLICOPTÈRE', period: 'Vendredi 12 décembre 2031, de 1 h à 3 h',
      note: 'Aucun hélicoptère. Aucune autre personne de la nuit.',
      rows: [
        ['01:33', 'Le monte-lits s’ouvre. Un brancardier sort, avec un lit et trois couvertures. **C’est Jocelyn Quintin, lit 10.**', '→'],
        ['01:40', 'Il éteint la lampe de l’aire. Il tend le bras vers le ciel.', '·'],
        ['01:47', 'La malade tend le bras aussi. **Ils ne bougent plus ni l’un ni l’autre.**', '·'],
        ['01:59', 'Il lui remonte la couverture.', '·'],
        ['02:02', 'Ils rentrent. La malade fait un signe de la main, vers le haut.', '←']
      ]
    },
    clue: c3('À 1 h 47, Jocelyn Quintin est filmé sur la terrasse avec la malade du lit 10.', 'Jocelyn Quintin.')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Les autres machines', support: 'Relevé de toutes les mémoires de la nuit',
    content: {
      org: 'HÔPITAL DE LA MISÉRICORDE', title: 'Ce que les autres machines ont noté',
      intro: 'Nuit du 11 au 12 décembre 2031. Vos collègues ont tout demandé à tout le monde, y compris à la radio.',
      cols: ['Machine', 'Ce qu’elle a noté'],
      rows: [
        ['Radio Nocturne, jeu « Les Insomniaques »', '**De 01:44 à 01:51, en direct : la Reine du Repassage**, depuis un poste de l’hôpital. Onze bonnes réponses. On entend un chat et un fer à vapeur.'],
        ['Balance du lit 14 (Edmond Maillard)', '68 kg de 22:00 à 07:00. **Il bouge toute la nuit.** Il ne s’est pas levé, et il n’a pas dormi.'],
        ['Balance du lit 10', 'De retour dans la chambre 10 à 02:07.'],
        ['Registre du pavillon des enfants', 'Un clown adulte, de 01:25 à 02:12. **« Très mauvais. À refaire. »**'],
        ['Machine à café, 3e étage', 'Panne à 02:50. Capot ouvert à 03:06. **Capot fermé à 03:18.** Premier café à 03:19.'],
        ['Trappe à linge', 'Ouverte à 00:15 (draps). Ouverte à **03:30**, dix secondes.']
      ],
      notes: ['Le thermomètre de la chambre 14 a noté 38,9, puis 61. Vos collègues ont changé l’ampoule de la lampe.']
    },
    clue: c3('Sidonie Ravenel est en direct à la radio, Edmond Maillard est dans son lit, le docteur Peyrac fait le clown. À 3 h 30, quelqu’un jette quelque chose dans la trappe à linge.', 'Sidonie Ravenel, Edmond Maillard et le docteur Peyrac.')
  }
];

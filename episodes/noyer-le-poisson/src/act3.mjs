// Noyer le poisson — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouvrir l’enveloppe 3 (énigme « Une marée à lire »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'LE NÉRÉE — ENQUÊTE DE LA NUIT';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'audio', title: 'Écoute n° 3 — la loge de Neptune', support: 'Écoute autorisée par la juge',
    content: {
      ref: 'Écoute n° 3 — samedi 13 novembre 2032, 21 h 35 — du poste 50 03 vers un numéro masqué',
      lines: [
        { sp: '[Bruit]', t: '[On décroche. Personne ne parle. Un petit bruit de dominos.]' },
        { sp: 'Hippolyte Lormond', t: 'Allô ? C’est Hippolyte. C’est Neptune. Je n’arrive pas à enlever la barbe.' },
        { sp: 'Une voix d’homme', t: 'Il est tard, monsieur Lormond. Reposez-vous.' },
        { sp: 'Hippolyte Lormond', t: 'Je n’ai fait que lire. Lire, c’est la seule chose que je sais encore faire.' },
        { sp: 'Une voix d’homme', t: 'Et vous avez très bien lu.' },
        { sp: 'Hippolyte Lormond', t: '**Vous m’aviez dit que c’était son idée. Une surprise, pour ses adieux. C’était écrit : ne pas intervenir.**' },
        { sp: 'Une voix d’homme', t: 'Il n’y a pas de page, monsieur Lormond. Il n’y a jamais eu de page. Avec votre mémoire, qui vous croira ?' },
        { sp: 'Hippolyte Lormond', t: 'Elle me faisait de grands signes. Et moi, j’ai dit : « Applaudissez-la. » C’est ma faute.' },
        { sp: 'Une voix d’homme', t: 'Mais non. Ce n’est la faute de personne. Bonne nuit.' },
        { sp: '[Bruit]', t: '[Les dominos, encore. On raccroche.]' }
      ],
      voices: { 'Hippolyte Lormond': { pitch: 0.72, rate: 0.86 }, 'Une voix d’homme': { pitch: 0.94, rate: 0.98 } }
    },
    clue: c3('Hippolyte Lormond n’a pas improvisé : un homme lui a donné la page, en disant que c’était une idée de Josépha Cazenave. Cet homme agite des dominos, et il dit : « Ce n’est la faute de personne. »', 'La version du comédien : il a lu sans comprendre.')
  },
  {
    id: 'C02', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'invoice', title: 'Une facture d’inspection', support: 'Papier qui a séjourné dans une poche mouillée',
    content: {
      company: 'ABYSSE CONTRÔLE', addr: ['Inspections sous-marines', 'Boîte postale 88, Cap-Vermeil', 'Répondeur : 03 53 48 84 00'], title: 'FACTURE — INSPECTION N° 36', client: 'Le Nérée, service technique et sécurité',
      lines: [
        ['Inspection du tunnel par deux plongeurs, vitre par vitre', ''],
        ['Prix pour une vitre', '**350 €**'],
        ['Nombre de vitres', '{{vingt-quatre}}'],
        ['Tampon « Vu et contrôlé »', 'offert']
      ],
      total: '{{huit mille euros}}',
      notes: ['Payable le 14 de chaque mois.', 'Au stylo, d’une écriture très droite : « Bon à payer. C. V. »', 'Personne, au Nérée, n’a jamais vu un plongeur d’Abysse Contrôle. Tout le monde croyait que quelqu’un d’autre les avait vus.']
    },
    clue: c3('Abysse Contrôle facture chaque mois l’inspection du tunnel : 350 € par vitre. Le tunnel compte 24 vitres : le total effacé fait donc 8 400 €.', 'Rien seul.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'bank', title: 'Le compte de Constant Verdeil', support: 'Relevé transmis par la banque à 21 h 40',
    content: {
      bank: 'CRÉDIT DU LITTORAL', title: 'RELEVÉ DE COMPTE — mai, puis de septembre à novembre 2032', holder: 'M. Constant VERDEIL', account: 'Compte courant n° •••• 5512',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['04/05', 'Salaire, Le Nérée', '', '3 100,00'],
        ['14/05', 'Virement ABYSSE CONTRÔLE', '', '8 400,00'],
        ['20/05', 'Tampons Lambert : un tampon « VU ET CONTRÔLÉ »', '24,00', ''],
        ['01/09', 'Loyer', '820,00', ''],
        ['03/09', 'Salaire, Le Nérée', '', '3 100,00'],
        ['14/09', 'Virement ABYSSE CONTRÔLE', '', '8 400,00'],
        ['21/09', 'La Poste : boîte postale 88, un an', '96,00', ''],
        ['02/10', 'Club nautique : baptême de plongée annulé, remboursé', '', '45,00'],
        ['05/10', 'Salaire, Le Nérée', '', '3 100,00'],
        ['14/10', 'Virement ABYSSE CONTRÔLE', '', '8 400,00'],
        ['18/10', 'Virement vers le livret « Tranquillité »', '8 000,00', ''],
        ['04/11', 'Salaire, Le Nérée', '', '3 100,00'],
        ['08/11', 'Cagnotte de départ de J. CAZENAVE', '5,00', ''],
        ['12/11', 'Virement ABYSSE CONTRÔLE', '', '8 400,00']
      ],
      handNote: 'Cinq euros. Pour trente-huit ans de mer. É. Aubertin'
    },
    clue: c3('Chaque mois, l’argent d’Abysse Contrôle arrive sur le compte de Constant Verdeil : 8 400 €. Il paie le tampon et la boîte postale. Abysse Contrôle, c’est lui.', 'Une vraie société de plongeurs.')
  },
  {
    id: 'C04', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La bouteille du fond', support: 'Photos prises à 21 h 50, quand le bassin a assez baissé',
    content: {
      ref: 'Bouteille retrouvée devant la dix-septième vitre',
      plates: [
        { ill: 'np_bouteille', params: { v: 1 }, caption: '**Elle porte le n° 6819. C’est une ancienne.** L’aiguille indique 200 bars. Elle indiquera toujours 200 bars : elle est collée.' },
        { ill: 'np_bouteille', params: { v: 2 }, caption: 'Sur le côté, une tige, avec un anneau. Quand l’air devient dur, on tire, et il en vient encore un peu. **La tige est tirée.** Sur la plaque, en lettres minuscules : **« RÉSERVE : 4 MINUTES »**.' }
      ]
    },
    clue: c3('Josépha Cazenave portait la vieille bouteille 6819, avec une aiguille collée. À 18 h 42, elle a tiré la tige : elle savait qu’il lui restait exactement quatre minutes.', 'La bouteille 6189.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'A', type: 'photo', title: 'Le bureau de la sécurité', support: 'Photos de la fouille, à 21 h 55',
    content: {
      ref: 'Bureau de la sécurité — photos de l’équipe',
      plates: [
        { ill: 'np_bureau', params: { v: 1 }, caption: 'Le trousseau de M. Verdeil. **Six rondelles de plastique, numérotées de 1 à 6 : ce sont les bornes de la ronde.** Elles devraient être vissées dans six endroits différents. Quand on les secoue, on croit entendre des dominos. À côté : un tube de colle, et un tampon « Abysse Contrôle ».' },
        { ill: 'np_bureau', params: { v: 2 }, caption: 'Le dos de la page de Neptune, enfin décollé. « **RONDE DU DIMANCHE 14 NOVEMBRE.** Bornes 1 à 6 : rien à signaler. C. Verdeil. » **La ronde de demain, déjà signée.**' }
      ]
    },
    clue: c3('Constant Verdeil porte les six bornes de sa ronde sur son trousseau. Et la fausse page de Neptune est imprimée au dos d’un de ses papiers.', 'La ronde de cinq heures.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'table', title: 'Le journal des rondes et des écrans', support: 'Extraits de l’ordinateur du bureau de la sécurité',
    content: {
      org: 'LE NÉRÉE — ORDINATEUR DE LA SÉCURITÉ', title: 'Samedi 13 novembre 2032',
      cols: ['Heure', 'Appareil', 'Ce qui est noté'],
      rows: [
        ['17:00:15', 'Ordinateur du bureau', 'C. Verdeil ferme sa session.'],
        ['17:12:04', 'Ronde', 'Borne 1, passerelle : ding'],
        ['17:12:10', 'Ronde', 'Borne 2, tunnel : ding'],
        ['17:12:17', 'Ronde', 'Borne 3, grand hall : ding'],
        ['17:12:23', 'Ronde', 'Borne 4, laboratoire : ding'],
        ['17:12:30', 'Ronde', 'Borne 5, poulpes : ding'],
        ['17:12:36', 'Ronde', 'Borne 6, machinerie : ding. **Ronde complète. Rien à signaler.**'],
        ['17:27:40', 'Ordinateur du bureau', 'C. Verdeil ouvre sa session.'],
        ['17:34:02', 'Imprimante du bureau', '1 page.'],
        ['18:41:10', 'Écran 4, image du spectacle', '**Mis en plein écran.**'],
        ['18:46:20', 'Écran 4, image du spectacle', 'Fermé.']
      ],
      notes: ['L’ordinateur trouve que tout va bien. On lui a appris à vérifier qu’il y a six bips. On ne lui a pas appris à trouver bizarre qu’ils soient si rapides.']
    },
    clue: c3('Six bornes en trente-deux secondes : la ronde de cinq heures est fausse. À 17 h 34, il imprime une page. De 18 h 41 à 18 h 46, il regarde le spectacle en plein écran.', 'La ronde de cinq heures.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'B', type: 'report', title: 'Rapport du capitaine Sabatier', support: 'Dicté au téléphone, depuis l’autre côté des portes',
    content: {
      org: 'SAPEURS-POMPIERS DE CAP-VERMEIL', ref: 'Capitaine Sabatier — 03 53 48 18 18 — à l’attention de la juge Aubertin', title: 'LE TUNNEL DU NÉRÉE',
      sections: [
        { h: '1. La vitre', p: ['Elle avait une fissure depuis des mois. Avec neuf mètres d’eau, elle tenait. Samedi après-midi, **on a ajouté trente centimètres d’eau dans le bassin, « pour que ce soit plus beau »**. L’ordre est signé C. V.'] },
        { h: '2. Les inspections d’Abysse Contrôle', p: ['Trente-six rapports en trois ans. Trente-six fois la même phrase. J’ai recopié les huit derniers.'], table: { cols: ['N°', 'Jour de la plongée (2032)', 'Durée', 'Conclusion'], rows: [
          ['29', 'mercredi 14 avril', '3 h', 'Visibilité excellente. Rien à signaler.'],
          ['30', 'mercredi 12 mai', '3 h', 'Visibilité excellente. Rien à signaler.'],
          ['31', 'mercredi 9 juin', '3 h', 'Visibilité excellente. Rien à signaler.'],
          ['32', 'mercredi 14 juillet', '3 h', 'Visibilité excellente. Rien à signaler.'],
          ['33', 'mercredi 11 août', '3 h', 'Visibilité excellente. Rien à signaler.'],
          ['34', 'mercredi 8 septembre', '3 h', 'Visibilité excellente. Rien à signaler.'],
          ['35', 'mercredi 13 octobre', '3 h', 'Visibilité excellente. Rien à signaler.'],
          ['36', 'mercredi 10 novembre', '3 h', 'Visibilité excellente. Rien à signaler.']
        ] } },
        { h: '3. L’alarme', p: ['Elle a bloqué la Bulle à 18 h 45. À ce moment-là, il restait une minute d’air à Mme Cazenave, et la Bulle était à trois minutes de marche. **L’alarme n’a rien changé pour elle. Elle a tout changé pour deux cents personnes.** Dites-le à Mme Rivoire. Dites-le-lui deux fois.'] },
        { h: '4. Mon avis', p: ['Je ne sais pas éteindre des papiers. Mais si ces plongées sont inventées, il y a peut-être un jour où elles étaient impossibles.'] }
      ],
      sign: 'Capitaine Sabatier'
    },
    clue: c3('La vitre était fissurée, et on a ajouté de l’eau samedi. L’alarme d’Esther Rivoire a sauvé tout le monde, sans rien enlever à Josépha Cazenave. L’une des inspections est impossible.', 'L’alarme d’Esther Rivoire comme cause de la mort.')
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'La fiche des petits bobos', support: 'Cahier de soins de la buvette',
    content: {
      org: 'BUVETTE DU NÉRÉE — PETITS BOBOS', ref: 'Cahier tenu par Mado', hand: true,
      fields: [
        ['Date et heure', 'Samedi 13 novembre, **17 h 18**'],
        ['Blessé', 'M. Verdeil, de la sécurité'],
        ['Où ?', 'Le pouce droit. Ça saigne un peu.'],
        ['Ce qu’il dit', '« Une coupure de papier. »'],
        ['Ce que je vois', '**Deux petites marques, l’une en face de l’autre.** Une feuille de papier, ça ne pince pas.'],
        ['Remarque', '**La manche est mouillée jusqu’au coude.** Il sent l’algue.'],
        ['Soin', 'Un pansement avec des petits poissons. Il n’en restait pas d’autres.'],
        ['Autre remarque', 'Arsène a goûté le pouce. Il est devenu tout blanc.'],
        ['C’est ma faute', 'J’aurais dû demander : quel papier ?']
      ],
      sign: 'Mado', stamp: 'Buvette du Nérée'
    },
    clue: c3('À 17 h 18, Constant Verdeil a le pouce pincé, pas coupé, et la manche mouillée jusqu’au coude. Il venait de plonger le bras dans l’eau salée.', 'La coupure de papier.')
  },
  {
    id: 'C09', act: 3, profile: 'interrogatoire', duo: 'B', type: 'courrier', title: 'La lettre du chapeau de paille', support: 'Double d’une lettre, trouvé dans un carton à chapeau',
    content: {
      from: ['Josépha Cazenave', 'Local des bouteilles'], to: ['Monsieur Constant Verdeil', 'Bureau de la sécurité'], place: 'Cap-Vermeil', date: 'le vendredi 12 novembre 2032', subject: 'La vitre 17',
      body: [
        'Monsieur Verdeil,',
        'En septembre, je vous ai montré une fissure, sur la vitre 17. Vous avez dit : « Une rayure. » Vous l’avez dit de loin.',
        'Je la mesure tous les matins, avec un crayon. À neuf mètres d’eau, elle tient. **Pas un centimètre de plus.**',
        '**Demain, à 18 h 55, je la montrerai à tout le monde, avec une lumière blanche.** C’est écrit dans ma conduite. Vous signez toujours sans lire. Cette fois, lisez.',
        'Personne ne dormira dans le tunnel. J’ai déjà fait monter deux cents couvertures dans le hall.',
        'Il vous reste une journée pour le dire vous-même. Ce serait mieux. On a le droit d’avoir peur de l’eau, monsieur Verdeil. On n’est pas obligé de plonger. On est seulement obligé de dire qu’on n’a pas plongé.',
        'Lundi, je suis à la retraite. Si vous voulez, je vous apprends à nager. J’ai des brassards.'
      ],
      sign: 'Josépha Cazenave'
    },
    clue: c3('Josépha Cazenave allait montrer la fissure de la vitre 17 devant deux cents personnes. Elle avait prévenu Constant Verdeil la veille, et elle lui laissait une chance.', 'Rien seul.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition de Constant Verdeil', support: 'Audition par votre équipe',
    content: {
      org: EQ, ref: 'Audition — accueil du grand hall', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 22 h 05'], ['Personne entendue', 'Constant VERDEIL, 51 ans, directeur technique et sécurité']],
      qa: [
        ['Votre ronde de cinq heures ?', '**Six bornes, vingt-cinq minutes de marche.** Tout est dans l’ordinateur.'],
        ['Êtes-vous passé au bassin des marées ?', '**Jamais. Je n’y mets pas les pieds.** L’eau, c’est mal rangé.'],
        ['Qui dirige Abysse Contrôle ?', '**Je ne l’ai jamais rencontré.** Des gens discrets. On leur parle sur un répondeur.'],
        ['Et à 18 h 42 ?', 'Je vous l’ai dit : je signais des papiers. **Je n’ai rien regardé.**'],
        ['Ce soir, tout le monde nous a dit : « C’est ma faute. » Tout le monde, sauf vous.', 'Parce qu’ils se trompent. Ce n’est la faute de personne. C’est ce que j’écrirai dans le rapport.']
      ],
      note: 'M. Verdeil a choisi la chaise la plus loin de la vitre. Il s’est essuyé les mains trois fois. Elles étaient sèches.',
      sign: 'C. Verdeil'
    },
    clue: c3('Constant Verdeil ment sur sa ronde, sur le bassin des marées, sur Abysse Contrôle, et sur ce qu’il regardait à 18 h 42. Chaque mensonge a sa preuve.', 'Rien seul.')
  },
  {
    id: 'C11', act: 3, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Le journal des dormeurs', support: 'Journal du petit déjeuner, déjà imprimé samedi à 18 h',
    content: {
      masthead: 'LE JOURNAL DES DORMEURS', date: 'Dimanche 14 novembre 2032', issue: 'À lire avec une tartine', kicker: 'IL EST SEPT HEURES', headline: 'Bien dormi ?',
      standfirst: 'Vous avez passé la nuit au fond de la mer, et personne ne vous a mangés. Bravo.', byline: 'L’équipe du Nérée',
      paras: [
        '**Hier, de 17 h à 17 h 30, douze enfants ont dessiné le bathyscaphe avec Esther Rivoire**, qui n’a pas quitté la table. Et sur **neuf dessins**, on voit la même chose au hublot : un monsieur à lunettes, qui mange de la soupe. Quelle imagination !',
        'Hier soir, Josépha Cazenave a fait sa dernière plongée. Vous l’avez beaucoup applaudie.',
        '**Le saviez-vous ? Du lundi 10 au vendredi 14 mai, le Grand Bassin a été entièrement vidé** : c’est Josépha qui en a repeint le fond, à pied sec, au rouleau, en chantant. Il avait fallu loger onze raies et un mérou à la clinique.',
        'Pensez à rendre votre oreiller. Vous pouvez garder le rêve.'
      ],
      sidebar: { h: 'IL Y A VINGT-TROIS ANS', paras: ['Mercredi 14 octobre 2009. Une petite fille de douze ans, sourde, dessine devant la vitre. Elle dit bonjour avec les mains. De l’autre côté, une plongeuse répond. Elle s’est trompée de signe : elle a dit « fromage ».', 'La petite fille s’appelait Esther. La plongeuse a appris les autres signes. Tous les autres.'] }
    },
    clue: c3('Du 10 au 14 mai, le Grand Bassin était vide : ce jour-là, on ne pouvait pas y plonger. Pendant l’atelier, Esther Rivoire n’a pas quitté la table, et un monsieur vivait dans le bathyscaphe.', 'Esther Rivoire et Séraphin Delahaye.')
  },
  {
    id: 'C12', act: 3, profile: 'terrain', duo: 'B', type: 'cctv', title: 'La webcam des raies', support: 'Images publiques, une toutes les dix secondes',
    content: {
      cam: 'Webcam du bassin des raies — images publiques', period: 'Samedi 13 novembre 2032, de 17 h à 17 h 21', note: 'Trois personnes regardaient ces images : deux en Finlande, et la mère de Colin Abadie. Elle regarde tous les jours, à cinq heures. Mme Cazenave lui avait écrit : « Venez voir. Il ne faut pas le lui dire. »',
      rows: [
        ['17:01', 'Josépha Cazenave entre dans l’eau. Colin Abadie la suit, avec deux brassards d’enfant.', '→'],
        ['17:05', 'Il s’accroche au bord. Elle attend. Elle ne tire pas.', ''],
        ['17:10', 'Une raie passe entre eux. Il rit. Il a lâché le bord.', ''],
        ['17:14', 'Il coule un peu. **Elle met sa main à plat, sous son propre menton. Il relève la tête.**', ''],
        ['17:15', '**Il flotte. Tout seul. Neuf secondes.**', ''],
        ['17:16', 'Elle lève les mains, et elle les agite. Comme des algues.', ''],
        ['17:20', 'Ils sortent. Il a oublié d’avoir peur.', '←']
      ]
    },
    clue: c3('De 17 h 01 à 17 h 20, Colin Abadie apprenait à nager avec Josépha Cazenave : le local des bouteilles était vide. Et l’on découvre un geste qui n’est dans aucun dictionnaire.', 'Colin Abadie.')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Où était chacun à 17 h 10 ?', support: 'Tableau rempli par votre équipe',
    content: {
      org: EQ, title: 'Samedi, 17 h 10',
      cols: ['Personne', 'Où ?', 'Qui le dit ?'],
      rows: [
        ['Colin Abadie', 'Bassin des raies', 'La webcam, et sa mère.'],
        ['Esther Rivoire', 'Grand hall, table à dessin', 'La caméra du hall, et douze enfants.'],
        ['Albane Falguière', 'Laboratoire, les bras dans Mathusalem', '**L’œil gauche de Mathusalem est une caméra.** Il a filmé le visage du docteur Falguière, de 17 h à 17 h 15. Elle pleurait un peu.'],
        ['Fantine Ollivier', 'Buvette, table 4', 'Le ticket, six témoins, et un bocal vide.'],
        ['Hippolyte Lormond', 'Régie son', 'Tiago a enregistré toute la répétition, de 16 h 55 à 17 h 35, sans une coupure.'],
        ['Séraphin Delahaye', 'Bathyscaphe', 'Neuf dessins d’enfants, datés et signés.'],
        ['Constant Verdeil', '« En ronde »', 'Six bips. Et personne.']
      ],
      notes: ['**À 17 h 12, la caméra du hall filme M. Verdeil, de dos, arrêté à côté du bathyscaphe. Il passe ses clés, une par une, devant un petit boîtier.**', 'Il arrive par la porte vitrée du bassin des marées.']
    },
    clue: c3('À 17 h 10, six suspects sur sept ont un témoin, une image ou un enregistrement. Le septième a six bips, et il sort du bassin des marées.', 'Colin Abadie, Esther Rivoire, Albane Falguière, Fantine Ollivier, Hippolyte Lormond et Séraphin Delahaye.')
  }
];

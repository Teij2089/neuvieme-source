// Neige noire — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const ORG = 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE BOURG-VALLIN';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Procès-verbal de constatations', support: 'PV dactylographié de la gendarmerie',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PRALCROIX', ref: 'PV n° 2027/0219 — Procédure : découverte de cadavre', title: 'PROCÈS-VERBAL DE CONSTATATIONS',
      meta: [['Date', 'Samedi 13 février 2027, 23 h 45'], ['Rédacteur', 'Maréchal des logis-chef Romain Vidal, OPJ (en congé, client de l’hôtel)'], ['Lieu', 'Hôtel du Grand Védrel, sous-sol, local à skis']],
      paras: [
        'Nous sommes requis à 23 h 40 par M. Julien ANCEL, client, qui vient de découvrir un corps au local à skis. La route étant fermée, nous agissons seul, en lien téléphonique avec le parquet de Bourg-Vallin.',
        'Le corps de M. Philippe GARCIN, 58 ans, promoteur immobilier, client (chambre 7), repose sur le côté gauche au pied de l’**établi de fartage**. Une **lampe frontale** est encore allumée sur son front. Son téléphone portable est au sol, à un mètre de sa main droite, l’écran fissuré.',
        'À 40 cm de sa tête, sur le sol de béton : la **grande sonnaille de bronze** de l’hôtel, couchée sur le flanc, collier de cuir déroulé. Au mur, au-dessus de l’établi, son **crochet est vide**.',
        'Sur l’établi : un ski de randonnée, le fart à moitié étalé, le fer à farter débranché. Sur l’étagère du fond, quatre détecteurs de victimes d’avalanche en charge.',
        'À 23 h 31, le veilleur de nuit a trouvé ouvert le **coffre du bureau de direction** : 3 000 € manquent. Au pied du coffre, un **gant de ski noir étiqueté « L. MORAND »**. M. Lucas MORAND, saisonnier, est consigné dans sa chambre à 0 h 30.',
        'Sur instruction du parquet, nous filmons la pièce en panorama à 23 h 55 avant tout déplacement. À 1 h, le corps est porté dans l’**ancienne glacière** de l’hôtel, fermée à clé, en attendant l’examen du légiste.'
      ],
      sign: 'MDL-chef R. Vidal'
    },
    clue: c1('Corps au local à skis ; sonnaille au sol, crochet vide ; frontale allumée ; coffre ouvert à 23 h 31 avec un gant de Lucas Morand ; panorama filmé à 23 h 55.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat de la cliente médecin', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Établi à la demande de la gendarmerie, route fermée', hand: true,
      fields: [
        ['Nom et prénom', 'GARCIN Philippe, né le 11/04/1968'],
        ['Date et heure de l’examen', '13/02/2027 — 23 h 50'],
        ['Lieu', 'Hôtel du Grand Védrel, local à skis'],
        ['Constatations', 'Plaie unique de la tête, côté droit. Pas d’autre lésion visible.'],
        ['Heure estimée du décès', '**Entre 23 h 10 et 23 h 30**, d’après les cris entendus vers 23 h 15 par M. Sarrazin et le vol du coffre à 23 h 20.'],
        ['Obstacle médico-légal', 'OUI — examen par le Dr Paul Lemaître (hôpital de Bourg-Vallin), en appel vidéo dès que possible']
      ],
      sign: 'Dr H. Brissac', stamp: 'Médecin généraliste — cliente de l’hôtel'
    },
    clue: c1('La médecin cale l’heure de la mort sur un témoignage et sur le vol du coffre, sans autre mesure.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique du local à skis', support: 'Photos prises par le MDL-chef Vidal',
    content: {
      ref: 'Planche n° 1 — Hôtel du Grand Védrel, local à skis — 13/02/2027, 23 h 55',
      plates: [
        { ill: 'nn_skis', params: { v: 1 }, caption: 'Photo 1 — L’établi de fartage : un ski de randonnée, le fart à moitié étalé. Au mur, le **crochet vide** de la sonnaille.' },
        { ill: 'nn_skis', params: { v: 2 }, caption: 'Photo 2 — La porte intérieure du local et son **lecteur de serrure électronique**. La porte extérieure est bloquée par un mètre de neige.' },
        { ill: 'nn_sonnaille', caption: 'Photo 3 — La grande sonnaille, au sol : bronze, **bord épais et arrondi**, collier de cuir clouté.' }
      ]
    },
    clue: c1('La sonnaille vient du crochet au-dessus de l’établi ; la porte intérieure a un lecteur électronique ; la porte extérieure est bloquée par la neige.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan de l’hôtel et durées de trajet', support: 'Plan d’évacuation annoté',
    content: {
      ref: 'Hôtel du Grand Védrel — plan d’évacuation, édition 2025',
      ill: 'nn_plan',
      notes: [
        '**Rez-de-chaussée** : hall et réception (le comptoir du veilleur fait face à l’entrée, à l’ascenseur et à la **porte de l’escalier de service**), bureau de direction derrière la réception (**coffre**), bar-salon, salle à manger, cuisine.',
        '**Sous-sol** : local à skis, atelier technique, **local du groupe électrogène** et tableau électrique général, chaufferie.',
        '**1er et 2e étages** : chambres des clients ; appartement de Mme Revel au 2e. **3e étage (combles)** : chambres du personnel.',
        'De l’intérieur, **le seul accès au sous-sol est l’escalier de service**. Le local à skis a une porte extérieure, condamnée par la neige en hiver.'
      ],
      table: {
        cols: ['Trajet', 'Durée à pied'],
        rows: [
          ['Bureau de direction → hall et réception', '1 min'],
          ['Bureau de direction → bar-salon', '1 min'],
          ['Bureau, bar ou cuisine → local à skis (par l’escalier de service)', '3 min'],
          ['Atelier technique → local à skis ou local du groupe', '1 min'],
          ['Local du groupe → bureau de direction', '3 min'],
          ['Bureau de direction → chambres du personnel (combles)', '4 min']
        ]
      }
    },
    clue: c1('Durées de trajet ; l’escalier de service est le seul accès intérieur au sous-sol, et sa porte est face à la réception.', 'Avec d’autres pièces : Lucas Morand.')
  },
  {
    id: 'A05', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Journal des serrures électroniques', support: 'Extraction de la centrale des serrures',
    content: {
      org: 'CENTRALE DES SERRURES — HÔTEL DU GRAND VÉDREL', title: 'PORTES DE SERVICE ET LOCAL À SKIS — SAMEDI 13/02/2027, 22 h – minuit',
      intro: 'Chaque serrure note l’entrée et la carte utilisée : carte de chambre, carte du personnel (nominative) ou passe de service (numérotée). De l’intérieur, les portes s’ouvrent sans carte et rien n’est noté. Les serrures sont sur pile.',
      cols: ['Heure', 'Porte', 'Carte', 'Sens'],
      rows: [
        ['22:30:40', 'Escalier de service (porte du hall)', 'Carte de chambre 7 (P. Garcin)', 'Entrée'],
        ['22:31:10', 'Local à skis', 'Carte de chambre 7 (P. Garcin)', 'Entrée'],
        ['22:38:10', 'Escalier de service (porte du hall)', 'Carte du personnel B. Sarrazin', 'Entrée'],
        ['22:38:50', 'Atelier technique', 'Carte du personnel B. Sarrazin', 'Entrée'],
        ['22:39:40', 'Local du groupe électrogène', 'Carte du personnel B. Sarrazin', 'Entrée'],
        ['22:49:05', 'Escalier de service (porte du hall)', 'Passe de service n° 2', 'Entrée'],
        ['22:51:20', 'Local à skis', 'Passe de service n° 2', 'Entrée'],
        ['23:09:50', 'Escalier de service (porte du hall)', 'Carte du personnel L. Morand', 'Entrée'],
        ['23:10:30', 'Atelier technique', 'Carte du personnel L. Morand', 'Entrée'],
        ['23:19:40', 'Bureau de direction', 'Passe de service n° 3', 'Entrée'],
        ['23:37:30', 'Escalier de service (porte du hall)', 'Carte de chambre 9 (J. Ancel)', 'Entrée'],
        ['23:38:05', 'Local à skis', 'Carte de chambre 9 (J. Ancel)', 'Entrée']
      ],
      notes: ['Les trois passes de service ouvrent toutes les portes de service de l’hôtel.']
    },
    clue: c1('Garcin entre au local à skis à 22 h 31 ; la passe n° 2 descend l’escalier de service à 22 h 49 et ouvre le local à skis à 22:51:20 ; la passe n° 3 ouvre le bureau du coffre à 23:19:40 ; Lucas Morand entre à l’atelier à 23 h 10.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Personnel, clients et téléphones', support: 'Registre de la réception',
    content: {
      org: 'HÔTEL DU GRAND VÉDREL — RÉCEPTION', title: 'PERSONNES PRÉSENTES LE 13/02/2027, CARTES ET TÉLÉPHONES',
      cols: ['Nom', 'Fonction ou chambre', 'Sa carte ouvre', 'Téléphone'],
      rows: [
        ['Mathilde Revel', 'Propriétaire, appartement (2e)', 'Étages, bureau', '06 39 98 66 20'],
        ['Claire Revel', 'Co-gérante, bureau de direction (poste 4)', 'Hall, bureau, bar, cuisine', '06 39 98 14 62'],
        ['Bruno Sarrazin', 'Entretien, atelier technique (poste 9)', 'Escalier de service, atelier, local du groupe, chaufferie', '06 39 98 23 07'],
        ['Patrice Volland', 'Veilleur de nuit, réception (poste 1)', 'Hall, bureau', 'Standard : 03 53 48 77 00'],
        ['Lucas Morand', 'Saisonnier, combles (poste 21 dans le couloir)', 'Cuisine, escalier de service, atelier (séchoir à gants)', '06 39 98 58 41'],
        ['Philippe Garcin', 'Client, chambre 7', 'Chambre 7, escalier de service, local à skis', '06 39 98 40 58'],
        ['Inès Delmas', 'Cliente, chambre 12', 'Chambre 12, escalier de service, local à skis', '06 39 98 37 95'],
        ['Julien Ancel', 'Client, chambre 9', 'Chambre 9, escalier de service, local à skis', '06 39 98 81 33']
      ],
      notes: ['Aussi présents : Raymond Pujol, chef (cuisine, poste 30) ; Léa Fontaine, barmaid (bar, poste 31, portable 06 39 98 29 16) ; une dizaine d’autres clients.', 'Les trois passes de service sont rangées dans l’armoire à clés du bureau de direction ; un cahier note qui les sort.']
    },
    clue: c1('Qui ouvre quoi ; les passes de service sont dans l’armoire du bureau de direction ; numéros et postes internes.', 'Les clients n’ouvrent pas le bureau de direction ; la carte de Lucas Morand n’ouvre pas le local à skis.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'audio', title: 'Message vocal laissé par Philippe Garcin', support: 'Transcription de la messagerie de son avocat',
    content: {
      ref: 'Messagerie de Me Bertrand Faivre, avocat à Bourg-Vallin — message de Philippe Garcin, samedi soir — durée : 2 min 30 s',
      lines: [
        { sp: 'Philippe Garcin', t: 'Maître, c’est Philippe Garcin. Pardon pour l’heure. Je suis au Grand Védrel, bloqué par la neige, et **il n’y a plus de courant** : je vous parle à la frontale, depuis le local à skis.' },
        { sp: 'Philippe Garcin', t: 'Je l’ai vue ce soir, la mère, Mathilde Revel. Elle n’a jamais signé cette promesse. Jamais. Elle a regardé la signature et elle est devenue toute blanche.' },
        { sp: 'Philippe Garcin', t: 'Je descends à skis demain à l’aube, par la combe. Je serai à votre cabinet à dix heures. Préparez la plainte. Et je veux mes cent cinquante mille euros.' },
        { sp: 'Bruit', t: '[Un bip court. Une porte grince.]' },
        { sp: 'Philippe Garcin', t: 'Ah… c’est toi ? Qu’est-ce que tu fais là, dans le noir ?' },
        { sp: 'Bruit', t: '[Quelques secondes sans paroles. Un choc sourd, un objet métallique qui roule sur le béton. Puis plus rien jusqu’à la fin du message.]' }
      ],
      voices: { 'Philippe Garcin': { pitch: 0.8, rate: 1.05 } }
    },
    clue: c1('Garcin téléphone pendant la coupure de courant, au local à skis ; quelqu’un qu’il tutoie entre ; un coup ; le message dure 2 min 30 s.', 'Rien seul ; contredit une mort après 23 h 10.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Bruno Sarrazin, homme d’entretien', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PRALCROIX', ref: 'Audition — dimanche 14/02/2027, 0 h 50', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Bruno SARRAZIN, 54 ans, homme d’entretien'], ['Enquêteur', 'MDL-chef R. Vidal']],
      qa: [
        ['Que s’est-il passé à 22 h 47 ?', 'Tout a sauté. Avec ce vent, la ligne a dû prendre un arbre. D’habitude, le groupe électrogène démarre tout seul en dix secondes. Là, rien : **la sonde de température avait gelé**. Je l’ai lancé à la main au tableau. À 22 h 58, la lumière est revenue.'],
        ['Où étiez-vous pendant la coupure ?', 'Entre le local du groupe et l’atelier. J’ai appelé Patrice à la réception pour qu’il rassure les clients.'],
        ['Avez-vous entendu quelque chose ?', 'Vers **23 h 15**, en passant devant le local à skis, j’ai entendu M. Garcin parler fort, presque crier, comme s’il se disputait avec quelqu’un. Je n’ai pas ouvert : ce n’est pas mes affaires.'],
        ['Qui connaît le code de nuit du coffre ?', 'Le veilleur, la direction, et ceux qui font des nuits à la réception. Le petit Lucas en a fait trois cet hiver.']
      ],
      sign: 'B. Sarrazin'
    },
    clue: c1('Sarrazin attribue la coupure à la tempête et une panne du groupe ; il dit avoir entendu Garcin se disputer vers 23 h 15 ; il oriente vers Lucas Morand.', 'Rien.')
  },
  {
    id: 'A09', act: 1, profile: 'scientifique', duo: 'A', type: 'table', title: 'Relevé de l’opérateur : portable de Philippe Garcin', support: 'Réquisition à l’opérateur',
    content: {
      org: 'OPÉRATEUR ALPITEL — RÉQUISITION JUDICIAIRE', title: 'LIGNE 06 39 98 40 58 (P. GARCIN) — SAMEDI 13 ET DIMANCHE 14/02/2027',
      intro: 'Heures du réseau, à la seconde.',
      cols: ['Heure', 'Sens', 'Correspondant', 'Durée'],
      rows: [
        ['13/02 21:58:30', 'Entrant', '06 39 98 37 95 (I. Delmas)', '0:42'],
        ['13/02 22:49:10', 'Sortant', '06 39 98 12 90 (Me B. Faivre) — renvoi vers sa messagerie', '2:30'],
        ['13/02 23:41:02', 'Entrant', '06 39 98 37 95 (I. Delmas)', 'Non répondu'],
        ['14/02 07:02:15', 'Entrant', '06 39 98 12 90 (Me B. Faivre)', 'Non répondu']
      ],
      notes: ['La messagerie compte la durée du message depuis le début de l’appel.']
    },
    clue: c1('L’appel à la messagerie de l’avocat commence à 22:49:10 et dure 2 min 30 s : il se termine à 22:51:40.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Raymond Pujol, chef de cuisine', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PRALCROIX', ref: 'Audition — dimanche 14/02/2027, 1 h 20', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Raymond PUJOL, 59 ans, chef de cuisine'], ['Enquêteur', 'MDL-chef R. Vidal']],
      qa: [
        ['Où étiez-vous à 22 h 47 ?', 'En cuisine, avec le petit Lucas, à finir les fonds pour dimanche. Noir complet. Les feux au gaz marchaient, heureusement.'],
        ['Et Lucas Morand ?', 'Il m’a tenu la lampe torche au-dessus des marmites **de la coupure jusqu’au retour du courant**. Il ne m’a pas lâché d’une semelle. Je lui criais dessus toutes les trente secondes.'],
        ['Ensuite ?', 'Vers 23 h 05, il est monté se coucher. Il commence à six heures.'],
        ['Avait-il des raisons d’en vouloir à M. Garcin ?', 'Vendredi, au dîner, M. Garcin l’a traité de voleur devant toute la salle, pour une montre. Il l’a retrouvée dans sa poche dix minutes après. Il ne s’est pas excusé.']
      ],
      sign: 'R. Pujol'
    },
    clue: c1('Lucas Morand tient la lampe au chef, en cuisine, pendant toute la coupure ; il monte vers 23 h 05 ; Garcin l’avait humilié.', 'Lucas Morand (avec les trajets).')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Article de L’Écho des Cimes (édition en ligne)', support: 'Capture d’écran',
    content: {
      masthead: 'L’ÉCHO DES CIMES', date: 'Dimanche 14 février 2027 — 9 h 40', issue: 'Édition en ligne',
      kicker: 'TEMPÊTE', headline: 'Un promoteur retrouvé mort dans un hôtel coupé du monde',
      standfirst: 'Philippe Garcin, qui rachetait l’Hôtel du Grand Védrel, a été découvert sans vie samedi soir, en pleine tempête. Le coffre de l’hôtel avait été vidé quelques minutes plus tôt.',
      byline: 'Par Sandrine Collet',
      paras: [
        'La route du Védrel est fermée depuis samedi 15 h en raison du risque d’avalanche. Sa **réouverture est prévue dimanche à 18 h**. Selon nos informations, le coffre de l’établissement aurait été vidé vers 23 h 20, et un saisonnier est **consigné dans sa chambre depuis 0 h 30**.',
        'La co-gérante, Claire Revel, se dit « sous le choc » : « Quand tout s’est éteint, j’étais au bar avec nos clients, on a allumé des bougies. M. Garcin était un homme dur, mais il aimait cette maison. »',
        'La vente de l’hôtel, centenaire, aurait été signée en novembre.'
      ]
    },
    clue: c1('La route rouvre à 18 h ; la thèse du vol qui tourne mal ; Claire Revel se place elle-même au bar pendant la coupure.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'scientifique', duo: 'A', type: 'report', title: 'Fiche de la grande sonnaille', support: 'Inventaire du mobilier de l’hôtel',
    content: {
      org: 'HÔTEL DU GRAND VÉDREL — INVENTAIRE', ref: 'Objet n° 1962-04', title: 'GRANDE SONNAILLE DE BRONZE, DITE « LA MARQUISE » (1898)',
      sections: [
        { h: 'Description', p: ['Sonnaille d’alpage en bronze, hauteur 24 cm, **2,6 kg**. **Bord épais (2 cm) et arrondi.** Collier de cuir clouté, boucle de laiton.', 'Offerte à l’hôtel par la famille Revel en 1962.'] },
        { h: 'Emplacement', p: ['Accrochée au mur du local à skis, au-dessus de l’établi de fartage, à 1,60 m du sol. On la fait sonner le dernier soir de la saison.'] }
      ],
      sign: 'C. Revel (inventaire 2025)'
    },
    clue: c1('La sonnaille pèse 2,6 kg, bord épais et arrondi ; elle était accrochée au-dessus de l’établi, à portée de main.', 'Rien.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Julien Ancel, guide de haute montagne', support: 'PV d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — BRIGADE DE PRALCROIX', ref: 'Audition — dimanche 14/02/2027, 0 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Julien ANCEL, 44 ans, guide de haute montagne, client (chambre 9)'], ['Enquêteur', 'MDL-chef R. Vidal']],
      qa: [
        ['Comment avez-vous trouvé le corps ?', 'Je suis descendu à 23 h 38 chercher mes détecteurs d’avalanche en charge, pour le groupe de demain. Il était par terre, la frontale encore allumée. Pas de pouls. La sonnaille était à côté. J’ai remonté l’escalier en courant.'],
        ['Où étiez-vous pendant la coupure ?', 'Au bar. J’ai raconté des histoires de montagne à la bougie, une dizaine de clients et Léa, la barmaid. Je n’en ai pas bougé avant 23 h 30.'],
        ['Connaissiez-vous Philippe Garcin ?', 'Non. Je l’ai rencontré ce week-end.'],
        ['Lui avez-vous parlé ce soir ?', 'À 22 h 05, au bar. Il voulait que je le descende à skis demain à l’aube, par la combe. J’ai refusé : risque d’avalanche 4 sur 5, c’est se suicider. Il a dit qu’il irait seul.']
      ],
      sign: 'J. Ancel'
    },
    clue: c1('Ancel trouve le corps à 23 h 38 ; il dit avoir passé la coupure au bar ; Garcin voulait descendre à skis à l’aube.', 'Rien seul.')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Journal de l’ascenseur', support: 'Extraction de l’armoire de commande',
    content: {
      org: 'ASCENSEUR DE L’HÔTEL DU GRAND VÉDREL', title: 'ÉVÉNEMENTS DU SAMEDI 13/02/2027',
      intro: 'L’armoire de commande garde ses événements sur pile. La cabine ne s’ouvre pas entre deux étages.',
      cols: ['Heure', 'Événement'],
      rows: [
        ['22:46:40', 'Appel au rez-de-chaussée, départ vers le 2e — 2 personnes (charge 128 kg)'],
        ['22:47:05', 'Perte d’alimentation — cabine arrêtée entre le rez-de-chaussée et le 1er'],
        ['22:50:02', 'Bouton d’alarme de la cabine — appel vers la réception'],
        ['22:58:45', 'Alimentation revenue'],
        ['22:58:50', 'Remise à niveau au 1er, ouverture des portes']
      ],
      notes: ['Note du veilleur : « Bloquées : Mme Revel mère et Mme Delmas (ch. 12). »']
    },
    clue: c1('Mathilde Revel et Inès Delmas sont enfermées dans l’ascenseur de 22:47:05 à 22:58:50.', 'Mathilde Revel, Inès Delmas.')
  }
];

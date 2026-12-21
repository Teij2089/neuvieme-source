// Neige noire — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « L’heure réelle »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const ORG = 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE BOURG-VALLIN';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’examen du corps', support: 'Rapport du médecin légiste',
    content: {
      org: 'HÔPITAL DE BOURG-VALLIN — MÉDECINE LÉGALE', ref: 'Dossier 27-044 — examen externe guidé en vidéo', title: 'RAPPORT D’EXAMEN — GARCIN Philippe',
      sections: [
        { h: 'Lésion', p: ['Un coup unique sur le côté droit de la tête, porté de face. La plaie dessine un **arc de cercle au bord épais** : objet lourd, métallique, arrondi.', 'Aucune lésion de défense. Aucune autre blessure.'] },
        { h: 'Heure de la mort', p: ['Mort très rapide après le coup. Dans un local à 6 °C, température et rigidité ne permettent qu’une fourchette large : entre 22 h 30 et 23 h 30.'] },
        { h: 'Position', p: ['Lividités sur le côté gauche, conformes à la position de découverte : **le corps n’a pas été déplacé** avant 1 h.'] }
      ],
      sign: 'Dr P. Lemaître'
    },
    clue: c2('Coup unique, de face, par un objet métallique lourd au bord épais et arrondi ; le corps n’a pas bougé : il est mort au local à skis.', 'Rien seul.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Journal de l’automate du groupe électrogène', support: 'Extraction de l’automate',
    content: {
      org: 'AUTOMATE DU GROUPE ÉLECTROGÈNE — HÔTEL DU GRAND VÉDREL', title: 'ÉVÉNEMENTS DU SAMEDI 13/02/2027',
      intro: 'L’automate surveille le réseau et le disjoncteur général. En mode AUTO, il démarre le groupe dès que le réseau manque.',
      cols: ['Heure', 'Événement', 'Origine'],
      rows: [
        ['22:40:12', 'Passage du mode AUTO au mode MANUEL', '**Sélecteur du tableau (action locale)**'],
        ['22:47:05', 'Ouverture du disjoncteur général', '**Commande manuelle au tableau**'],
        ['22:47:05', 'Réseau électrique : tension présente', 'Capteur réseau'],
        ['22:58:30', 'Démarrage du groupe', 'Commande manuelle au tableau'],
        ['22:58:45', 'Alimentation de l’hôtel par le groupe', '—'],
        ['23:46:10', 'Retour sur le réseau, mode AUTO', 'Sélecteur du tableau']
      ],
      notes: ['Aucune alarme « défaut réseau » ni « défaut sonde » dans la journée.']
    },
    clue: c2('Le groupe est mis en manuel à 22:40:12 ; le disjoncteur général est ouvert à la main à 22:47:05 alors que le réseau est présent ; le groupe est démarré à la main à 22:58:30.', 'Rien seul.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'letter', title: 'Attestation du gestionnaire du réseau électrique', support: 'Courriel du centre de conduite',
    content: {
      ref: 'Réseau Alpin d’Électricité — centre de conduite de Bourg-Vallin — dimanche 14/02/2027, 14 h 52',
      lines: [
        'Ligne 20 kV du Védrel, poste « Grand Védrel » : **aucune coupure, aucun défaut** enregistré le samedi 13 février 2027 entre 18 h et 2 h.',
        'Le compteur de l’hôtel montre une consommation nulle de 22:47:05 à 23:46:10, puis une reprise normale.',
        'Une consommation nulle avec une ligne sous tension correspond à une ouverture du disjoncteur de l’abonné, côté hôtel.',
        'Le chef de quart, M. Ruiz.'
      ]
    },
    clue: c2('La tempête n’a pas coupé la ligne : c’est le disjoncteur de l’hôtel qui a été ouvert.', 'Rien seul.')
  },
  {
    id: 'B04', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Lucas Morand, saisonnier', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 14/02/2027, 14 h 25 (en chambre, consigné)', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Lucas MORAND, 23 ans, saisonnier'], ['Enquêteur', 'Adjudante C. Marchal']],
      qa: [
        ['Où étiez-vous pendant la coupure ?', 'En cuisine, je tenais la lampe au chef. Demandez-lui.'],
        ['Et ensuite ?', 'Je suis monté à 23 h 05 et **je ne suis plus sorti de ma chambre**. Je commence à six heures.'],
        ['Votre gant près du coffre ?', 'Je n’en sais rien. Mes gants de ski sèchent au séchoir de l’atelier depuis vendredi, comme ceux de tout le personnel. N’importe qui peut les prendre.'],
        ['Connaissez-vous le code de nuit ?', 'Oui. J’ai fait trois nuits à la réception. Je ne suis pas un voleur, quoi qu’ait dit M. Garcin.']
      ],
      sign: 'L. Morand'
    },
    clue: c2('Morand dit n’être pas ressorti après 23 h 05 ; les gants du personnel sèchent à l’atelier, accessibles à d’autres.', 'Rien.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Léa Fontaine, barmaid', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — dimanche 14/02/2027, 14 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Léa FONTAINE, 27 ans, barmaid'], ['Enquêteur', 'Adjudante C. Marchal']],
      qa: [
        ['Qui était au bar pendant la coupure ?', 'Une dizaine de clients. M. Ancel racontait ses histoires de crevasses, tout le monde l’écoutait. Il n’a pas quitté son fauteuil. J’avais allumé les bougies moi-même.'],
        ['Et Mme Claire Revel ?', 'Elle n’était pas là pendant le noir. **Elle est entrée juste après le retour de la lumière**, une lampe frontale à la main. Elle a ouvert la caisse et elle a servi, comme si de rien n’était.'],
        ['L’avez-vous trouvée différente ?', 'Pâle. Elle m’a demandé si quelqu’un l’avait cherchée.'],
        ['Avez-vous vu M. Garcin dans la soirée ?', 'À 22 h 05, il a parlé avec M. Ancel, au comptoir. M. Ancel lui a dit non, sèchement. Vers 22 h 25, M. Garcin est descendu avec ses skis.']
      ],
      sign: 'L. Fontaine'
    },
    clue: c2('Ancel est au bar pendant toute la coupure ; Claire Revel n’y entre qu’au retour de la lumière, une frontale à la main.', 'Julien Ancel.')
  },
  {
    id: 'B06', act: 2, profile: 'terrain', duo: 'A', trio: 'terrain', type: 'table', title: 'Main courante du veilleur de nuit', support: 'Cahier de la réception, écriture de P. Volland',
    content: {
      org: 'HÔTEL DU GRAND VÉDREL — RÉCEPTION', title: 'MAIN COURANTE — NUIT DU 13 AU 14/02/2027',
      cols: ['Heure', 'Événement'],
      rows: [
        ['22:47', 'Coupure générale. Je reste au comptoir, lampe de poche.'],
        ['22:50:02', 'Alarme de l’ascenseur : Mme Revel mère et Mme Delmas bloquées. Rassurées.'],
        ['22:50:40 – 22:52:05', 'Appel de Bruno, poste 9 (atelier) : « Le groupe ne démarre pas, je m’en occupe. » Il m’a décrit le tableau en détail.'],
        ['22:58', 'Courant revenu. Ascenseur libéré.'],
        ['23:15', 'Bruno, poste 9 : « Monte des lampes aux clients, je surveille. »'],
        ['23:18 – 23:26', 'Tournée des étages : lampes de poche dans les chambres. Comptoir sans personne.'],
        ['23:31', 'Porte du bureau de direction entrouverte, **coffre ouvert**, 3 000 € manquent. Un gant noir « L. MORAND » par terre.'],
        ['23:40', 'M. Ancel : un homme mort au local à skis. Prévenu M. Vidal (ch. 4).']
      ]
    },
    clue: c2('Sarrazin est au téléphone de l’atelier de 22:50:40 à 22:52:05 ; Mme Revel mère et Mme Delmas sont dans l’ascenseur ; le comptoir est vide de 23 h 18 à 23 h 26.', 'Bruno Sarrazin (pour le coup), Patrice Volland.')
  },
  {
    id: 'B07', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Relevé de la caisse du bar', support: 'Journal de la caisse enregistreuse',
    content: {
      addr: ['BAR-SALON DU GRAND VÉDREL', 'Hôtel du Grand Védrel — Pralcroix', 'Caisse n° 1'],
      lines: [['Caisse éteinte (coupure)', '22:47'], ['Ouverture de caisse — opératrice C. REVEL', '23:01:50'], ['1er ticket : 2 génépis, 1 vin chaud', '23:02 — 14,50 €'], ['Tickets suivants, opératrice C. REVEL', '23:02 – 0:40']],
      pay: ['Opératrices : L. FONTAINE (jusqu’à 22:47), C. REVEL (à partir de 23:01)'],
      footer: ['Pendant la coupure, aucun encaissement possible.']
    },
    clue: c2('Claire Revel ouvre la caisse à 23:01:50 et sert à partir de 23 h 02 : son alibi commence là.', 'Rien : le local à skis est à 3 minutes.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'A', type: 'report', title: 'Journal du coffre de la direction', support: 'Extraction du clavier électronique du coffre',
    content: {
      org: 'COFFRE-FORT — BUREAU DE DIRECTION', ref: 'Extraction de la mémoire du clavier', title: 'OUVERTURES DU SAMEDI 13/02/2027',
      sections: [
        { h: 'Ouvertures', p: ['18:02:15 — code de jour (direction) — fermé à 18:04.', '**23:20:12 — code de nuit** — porte laissée ouverte.'] },
        { h: 'Constat', p: ['Manquent 3 000 € en billets de 50 €. Le registre des clients et les passeports n’ont pas été touchés.', 'Le gant trouvé au pied du coffre est sec, propre, sans neige ni fart.'] }
      ],
      sign: 'Adjudante C. Marchal'
    },
    clue: c2('Le coffre est ouvert au code de nuit à 23:20:12 ; seuls 3 000 € disparaissent.', 'Rien seul.')
  },
  {
    id: 'B09', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Appels reçus à la réception', support: 'Extrait du standard téléphonique interne',
    content: {
      org: 'STANDARD INTERNE — HÔTEL DU GRAND VÉDREL', title: 'APPELS VERS LA RÉCEPTION (POSTE 1) — 13/02/2027, 22 h 45 – 23 h 45',
      intro: 'Le standard est secouru par batterie : il fonctionne pendant les coupures.',
      cols: ['Heure', 'Poste appelant', 'Durée'],
      rows: [
        ['22:48:20', 'Poste 31 (bar)', '0:25'],
        ['22:50:02', 'Cabine d’ascenseur (alarme)', '0:30'],
        ['22:50:40', 'Poste 9 (atelier technique)', '1:25'],
        ['23:15:00', 'Poste 9 (atelier technique)', '0:20'],
        ['23:22:10', '**Poste 21 (couloir des combles)**', 'Non décroché'],
        ['23:40:30', 'Poste 31 (bar)', '0:50']
      ],
      notes: ['Liste des postes : voir le registre de la réception.']
    },
    clue: c2('À 23:22:10, quelqu’un appelle la réception depuis le couloir des combles, à 4 minutes du coffre ouvert à 23:20:12.', 'Lucas Morand (avec les trajets).')
  },
  {
    id: 'B10', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Planche de l’escalier de service', support: 'Planche de la brigade de recherches',
    content: {
      ref: 'Planche n° 2 — Escalier de service — 14/02/2027, 15 h 05',
      plates: [
        { ill: 'nn_escalier', params: { v: 1 }, caption: 'Photo 1 — La porte de l’escalier de service, vue depuis le comptoir de la réception : à quatre mètres, en face.' },
        { ill: 'nn_escalier', params: { v: 2 }, caption: 'Photo 2 — L’escalier vers le sous-sol : l’éclairage ne fonctionne plus depuis la nuit. Fouille à la lampe nécessaire (carte → Escalier de service).' }
      ]
    },
    clue: c2('La porte de l’escalier de service est en face du comptoir ; l’escalier est dans le noir.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'scientifique', duo: 'A', type: 'form', title: 'Carnet d’entretien du groupe électrogène', support: 'Fiche d’essai mensuel',
    content: {
      org: 'CARNET D’ENTRETIEN — GROUPE ÉLECTROGÈNE 80 kVA', ref: 'Essai mensuel obligatoire',
      fields: [
        ['Date de l’essai', 'Vendredi 12/02/2027, 10 h'],
        ['Démarrage automatique sur coupure simulée', '**OK — 9 secondes**'],
        ['Sonde de température', 'Contrôlée, OK. Réchauffage du moteur en service, local chauffé à 12 °C.'],
        ['Mode laissé', 'AUTO'],
        ['Observations', 'RAS. Prêt pour la tempête annoncée.']
      ],
      sign: 'B. Sarrazin', stamp: 'Service entretien — Grand Védrel'
    },
    clue: c2('La veille, Sarrazin lui-même note un démarrage automatique en 9 s, sonde OK, local chauffé : la sonde ne pouvait pas geler.', 'Rien seul.')
  },
  {
    id: 'B12', act: 2, profile: 'interrogatoire', duo: 'B', type: 'invoice', title: 'Promesse de vente de l’Hôtel du Grand Védrel', support: 'Copie trouvée dans la chambre 7',
    content: {
      company: 'PROMESSE UNILATÉRALE DE VENTE', addr: ['Hôtel du Grand Védrel, Pralcroix', 'Entre Mme Mathilde REVEL, propriétaire, et Garcin Montagne Promotion'], title: 'Signée à Pralcroix, le dimanche 15 novembre 2026',
      lines: [['Prix de vente', '3 200 000,00'], ['Indemnité d’immobilisation, versée au compte n° …4471', '150 000,00']],
      total: '150 000,00',
      notes: ['Signatures : « M. Revel » (la propriétaire) ; « P. Garcin ».', 'Annotation au stylo rouge, écriture de Philippe Garcin : « Compte …4471 = pas celui de l’hôtel ? Mme R. dit n’avoir jamais signé. 13/02, 21 h 45. »']
    },
    clue: c2('La promesse aurait été signée par Mathilde Revel à Pralcroix le 15 novembre 2026 ; 150 000 € versés sur un compte …4471 qui n’est pas celui de l’hôtel ; Garcin doute de la signature.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'scientifique', duo: 'B', type: 'letter', title: 'Carnet de Philippe Garcin (page du samedi)', support: 'Carnet saisi dans la chambre 7',
    content: {
      ref: 'Carnet de cuir — page du samedi 13/02/2027',
      lines: [
        '21 h 40 — Mme Revel mère : elle n’a JAMAIS signé. Elle a reconnu l’écriture. Elle n’a pas dit de qui.',
        'Qui a reçu les 150 ? → Me Faivre ce soir. Plainte lundi.',
        'Ancel : le fils du chalet des Aiguilles. Il ne m’aidera pas, il m’en veut encore.',
        'Dim. 6 h : descente à skis par la combe. Seul s’il le faut.'
      ]
    },
    clue: c2('À 21 h 40, Mathilde Revel a dit à Garcin qu’elle n’avait jamais signé, et elle a reconnu l’écriture ; Garcin voulait porter plainte ; Ancel le connaissait d’avant.', 'Rien.')
  }
];

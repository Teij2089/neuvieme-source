// Hors antenne — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « L’heure réelle »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const ORG = 'HÔTEL DE POLICE DE VALCROZE — GROUPE CRIME';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’autopsie de Damien Royer', support: 'Rapport de l’IML',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE VALCROZE', ref: 'Dossier 26-311', title: 'RAPPORT D’AUTOPSIE — ROYER Damien',
      sections: [
        { h: 'Lésion', p: ['Un coup unique sur le côté gauche de la tête. La plaie garde l’empreinte d’une **arête droite de 9 cm**, avec un angle net : objet lourd à base carrée.', 'Aucune lésion de défense. Aucune autre blessure.'] },
        { h: 'Heure de la mort', p: ['Mort très rapide après le coup. Température et rigidité compatibles avec un décès **entre 23 h et 23 h 15**, plutôt qu’après 23 h 44.', 'Estomac : café pris peu avant la mort.'] },
        { h: 'Position', p: ['Lividités sur le côté droit, conformes à la position de découverte : **le corps n’a pas été déplacé**.'] }
      ],
      sign: 'Dr C. Morel'
    },
    clue: c2('Coup unique par un objet à base carrée de 9 cm ; mort entre 23 h et 23 h 15 ; le corps n’a pas bougé : il est mort dans la réserve.', 'Rien seul.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Journal de l’automate de diffusion', support: 'Extraction du serveur de diffusion',
    content: {
      org: 'AUTOMATE DE DIFFUSION — RADIO VALCROZE', title: 'JOURNAL DE L’ANTENNE — 20/11/2026',
      intro: 'Les émissions sont archivées sur le serveur en segments nommés NB_AAAA-MM-JJ_segN.wav.',
      cols: ['Heure', 'Événement', 'Origine'],
      rows: [
        ['23:00:00', 'Antenne sur le studio B (flash)', 'Régie technique'],
        ['23:06:30', 'Lecture « Racines » (23 min 30)', 'Lancement studio A, 22:59:48'],
        ['23:24:10', 'Insertion manuelle dans la grille : NB_2026-11-13_seg3.wav, à 23:31:40', '**Poste PROG-2** (session ouverte)'],
        ['23:30:00', 'Fin de « Racines »', '—'],
        ['23:30:05', 'Jingle et publicité (95 s)', 'Grille'],
        ['23:31:40', 'Lecture NB_2026-11-13_seg3.wav (12 min 20 s)', 'Insertion de 23:24:10'],
        ['23:44:00', 'Fin du fichier', '—'],
        ['23:44:05', 'Alarme « silence antenne »', 'Automate']
      ],
      notes: ['Le studio A n’a envoyé aucun signal entre 22:59:48 et l’arrivée du technicien à 23:46.']
    },
    clue: c2('La voix de 23 h 31 est un fichier du 13 novembre, inséré à 23:24:10 depuis le poste PROG-2 ; Royer n’a rien lancé après 22:59:48.', 'Rien seul.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Journal de la porte coupe-feu du 2e étage', support: 'Extraction de l’alarme incendie',
    content: {
      org: 'CENTRALE INCENDIE — RADIO VALCROZE', title: 'CONTACT DE PORTE — ISSUE DE SECOURS DU 2e ÉTAGE — 20/11/2026',
      intro: 'Barre anti-panique : la porte s’ouvre de l’intérieur seulement. De l’extérieur, ni poignée ni serrure.',
      cols: ['Heure', 'État'],
      rows: [
        ['19:12:40', 'Ouverte (contrôle mensuel)'],
        ['19:13:05', 'Fermée'],
        ['23:02:10', 'Ouverte'],
        ['23:02:40', 'Fermée'],
        ['23:19:05', 'Ouverte'],
        ['23:19:30', 'Fermée']
      ],
      notes: ['L’alarme n’est reliée au veilleur qu’après une minute d’ouverture : aucune alerte ce soir-là.']
    },
    clue: c2('Quelqu’un ouvre la porte de secours de l’intérieur à 23:02:10 (30 s), puis à 23:19:05 : une entrée, une sortie, sans caméra.', 'Rien seul.')
  },
  {
    id: 'B04', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Léo Garnier, en garde à vue', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — samedi 21/11/2026, 9 h 15 (garde à vue)', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Léo GARNIER, 31 ans, technicien de nuit'], ['Enquêteur', 'Lt K. Haddad'], ['Avocat', 'Me Inès Barthe']],
      qa: [
        ['Avez-vous quitté la régie technique avant 23 h 44 ?', 'Non. Jamais. Je n’ai pas le droit de quitter la console pendant un direct.'],
        ['Pourquoi vos empreintes sont-elles sur la statuette ?', 'Je l’ai portée aux archives à 16 h, à pleines mains, pour la photo du site. Demandez à Sylvie, elle a noté ça sur l’inventaire.'],
        ['Que s’est-il passé à 23 h 44 ?', 'L’alarme de silence. Je l’ai acquittée, j’ai appelé le studio A, pas de réponse. Je suis monté : vide. On l’a cherché avec Margaux.'],
        ['Royer vous avait-il fait du tort ?', 'Il a demandé mon renvoi en octobre, pour dix secondes de blanc. Ça ne fait pas de moi un assassin.']
      ],
      sign: 'L. Garnier'
    },
    clue: c2('Garnier nie être sorti de la régie ; il explique ses empreintes par le transport de 16 h.', 'Rien.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Thomas Valade, journaliste', support: 'PV d’audition',
    content: {
      org: ORG, ref: 'Audition — samedi 21/11/2026, 10 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Thomas VALADE, 38 ans, journaliste'], ['Enquêteur', 'Brigadier N. Simon']],
      qa: [
        ['Votre soirée ?', 'J’ai présenté le flash de 23 h, en direct du studio B, de **23:00:00 à 23:06:30** : six minutes trente, chronométrées par l’automate. Ensuite, la rédaction, jusqu’à minuit.'],
        ['Avez-vous parlé à Damien Royer ?', 'Non. Pas de la soirée.'],
        ['Avez-vous accès aux archives ?', 'Non, mon badge ne les ouvre pas. Il faut demander à Sylvie ou à Léo.'],
        ['Où étiez-vous à 23 h 31 ?', 'À la rédaction. J’ai entendu Damien reprendre l’antenne, comme tout le monde.']
      ],
      sign: 'T. Valade'
    },
    clue: c2('Valade est à l’antenne jusqu’à 23:06:30 ; il n’a pas le badge des archives ; il ment sur la dispute de 21 h 50.', 'Valade (avec les trajets).')
  },
  {
    id: 'B06', act: 2, profile: 'terrain', duo: 'A', trio: 'terrain', type: 'table', title: 'Registre des caméras (hall et cour)', support: 'Relevé des passages établi par l’identité judiciaire',
    content: {
      org: 'IDENTITÉ JUDICIAIRE DE VALCROZE', title: 'PASSAGES RELEVÉS SUR LES DEUX CAMÉRAS — 20/11/2026, 22 h – minuit',
      cols: ['Heure', 'Caméra', 'Personne', 'Mouvement'],
      rows: [
        ['22:31', 'Hall', 'Olivier Castaing (manteau bleu marine)', 'Sort par la rue des Tanneurs'],
        ['22:45', 'Hall', 'Élodie Vernet, avec Rachid Benali', 'Sort, monte dans un taxi'],
        ['23:00 – 23:10', 'Cour', 'Margaux Dupuy', 'Fume dans la zone fumeurs, sans s’absenter'],
        ['23:20 – 23:26', 'Hall', 'Élodie Vernet, avec Rachid Benali', 'Entre, monte au 1er, redescend avec une écharpe'],
        ['23:52', 'Hall', 'Sylvie Brunel', 'Sort par la rue des Tanneurs'],
        ['22:00 – 00:02', 'Hall', 'Rachid Benali', 'À la banque d’accueil, sauf de 23:20 à 23:26']
      ],
      notes: ['L’impasse du Four et l’escalier de secours ne sont couverts par aucune caméra.', 'Olivier Castaing ne réapparaît sur aucune caméra avant 0 h 25.']
    },
    clue: c2('Dupuy dans la cour de 23 h à 23 h 10 ; Benali au hall ; Vernet revient à 23 h 20 ; Brunel sort à 23 h 52 ; Castaing n’est revu nulle part avant 0 h 25.', 'Dupuy, Benali.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'ticket', title: 'Ticket de la Brasserie du Théâtre', support: 'Double du ticket, relevé du terminal',
    content: {
      addr: ['BRASSERIE DU THÉÂTRE', 'Place du Théâtre — Valcroze — Tél. 06 39 98 45 20', 'Table 12 — couvert : 1'],
      lines: [['Arrivée à table (note du serveur)', '23:25'], ['1 entrecôte, 1 verre de saint-pourçain', '27,50 €'], ['Paiement', '23:28 — carte O. CASTAING']],
      pay: ['Paiement sans contact à table'],
      footer: ['Mention du serveur : « Le client a demandé qu’on mette la radio. »']
    },
    clue: c2('Castaing s’assoit à la brasserie à 23 h 25 et paie à 23 h 28 : son alibi commence là.', 'Rien : l’impasse est à 4 minutes.')
  },
  {
    id: 'B08', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Reçu du taxi d’Élodie Vernet', support: 'Relevé de course',
    content: {
      addr: ['TAXIS DU PUY-DE-VALCROZE', 'Licence n° 12'],
      lines: [['Course 1', '22:46 Radio Valcroze → 22:58 Hôtel du Parc'], ['Course 2', '23:12 Hôtel du Parc → 23:19 Radio Valcroze'], ['Course 3', '23:27 Radio Valcroze → 23:35 Hôtel du Parc'], ['Montant total', '31,80 €']],
      pay: ['Payé par carte — É. VERNET'],
      footer: ['Le chauffeur a attendu devant la radio pendant la course 2.']
    },
    clue: c2('Vernet est en taxi ou à l’hôtel de 22 h 46 à 23 h 19, puis revient chercher son écharpe.', 'Vernet.')
  },
  {
    id: 'B09', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal du standard téléphonique de la radio', support: 'Extraction de l’autocommutateur',
    content: {
      org: 'RADIO VALCROZE — STANDARD 03 53 48 90 00', title: 'APPELS ENTRANTS — 20/11/2026, 23 h – minuit',
      cols: ['Heure', 'Numéro appelant', 'Durée', 'Pris par'],
      rows: [
        ['23:12:40', '06 39 98 90 12', '0:35', 'Veilleur (auditeur)'],
        ['23:35:12', '06 39 98 10 46', '0:48', 'Veilleur'],
        ['23:44:30', '06 39 98 21 55', '0:20', 'Veilleur (auditeur : « plus de son »)'],
        ['23:45:02', '06 39 98 47 80', '0:15', 'Veilleur (auditeur)']
      ],
      notes: ['Le standard ne transmet jamais d’appel au studio A pendant les séquences enregistrées.']
    },
    clue: c2('À 23 h 35, le portable d’Olivier Castaing (A06) appelle le standard : 48 secondes avec le veilleur.', 'Rien seul.')
  },
  {
    id: 'B10', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Planche de l’escalier de secours', support: 'Planche de l’identité judiciaire',
    content: {
      ref: 'Planche n° 2 — Identité judiciaire de Valcroze — 21/11/2026, 13 h 10',
      plates: [
        { ill: 'hr_secours', params: { v: 1 }, caption: 'Photo 1 — L’escalier de secours métallique, vu de l’impasse du Four. Aucune caméra. Les marches sont sèches.' },
        { ill: 'hr_secours', params: { v: 2 }, caption: 'Photo 2 — Le palier intérieur du 2e, devant la porte coupe-feu : l’éclairage ne fonctionne pas. Fouille à la lampe nécessaire (carte → Escalier de secours).' }
      ]
    },
    clue: c2('L’escalier de secours mène de l’impasse au palier du 2e sans caméra ; le palier est dans le noir.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'scientifique', duo: 'A', type: 'report', title: 'Relevés de la station météo de Valcroze', support: 'Bulletin climatologique',
    content: {
      org: 'STATION MÉTÉO DE VALCROZE-AÉRODROME', ref: 'Relevés horaires', title: 'PRÉCIPITATIONS — NOVEMBRE 2026',
      sections: [
        { h: 'Vendredi 13 novembre', p: ['22 h – 1 h : **pluie forte**, 14,2 mm.'] },
        { h: 'Vendredi 20 novembre', p: ['18 h – 2 h : **0,0 mm**, ciel clair, vent faible.'] }
      ],
      sign: 'Service de climatologie'
    },
    clue: c2('Il n’a pas plu le 20 novembre ; il pleuvait fort le 13 : la voix de 23 h 31 vient du 13.', 'Rien seul.')
  },
  {
    id: 'B12', act: 2, profile: 'interrogatoire', duo: 'B', type: 'invoice', title: 'Facture de Studio Lumen à Radio Valcroze', support: 'Facture tirée du carton « Subventions » des archives',
    content: {
      company: 'STUDIO LUMEN SARL', addr: ['7, allée des Tilleuls', 'Valcroze'], title: 'FACTURE n° 2025-014 — 30/06/2025',
      lines: [['Numérisation des archives sonores (phase 3)', '24 000,00'], ['Restauration des bandes 1985-1995', '14 000,00']],
      total: '38 000,00',
      notes: ['Bon pour paiement : O. Castaing, directeur.', 'Annotation au crayon, écriture de Damien Royer : « Phase 3 ? Les bandes sont toujours dans les cartons, jamais sorties. Même adresse que… »']
    },
    clue: c2('La radio paie 38 000 € à Studio Lumen pour un travail jamais fait ; Royer l’avait remarqué ; l’adresse de Lumen est à vérifier.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'scientifique', duo: 'A', type: 'letter', title: 'Carnet de Damien Royer (page du vendredi)', support: 'Carnet saisi dans le studio A',
    content: {
      ref: 'Carnet noir à élastique — page du vendredi 20/11/2026',
      lines: [
        '23 h — archives. O. C. apporte le 4e versement.',
        'Lui montrer le carton. Qu’il comprenne que j’ai tout.',
        'Lancer flash + Racines à 23 h pile : retour 23 h 30.',
        'Dire à S. B. de ne pas m’attendre.'
      ]
    },
    clue: c2('Royer avait rendez-vous à 23 h aux archives avec « O. C. », qui devait apporter un « 4e versement » : du chantage.', 'Rien.')
  }
];

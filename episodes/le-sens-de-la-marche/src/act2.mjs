// Le sens de la marche — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « Une rose, une casquette »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'PELOTON DE GENDARMERIE DE HAUTE MONTAGNE';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’examen du corps', support: 'Rapport du médecin légiste',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL', ref: 'Dossier 29-0210 — examen guidé en vidéo', title: 'RAPPORT D’EXAMEN — ARVIEUX Honoré',
      sections: [
        { h: 'Lésion', p: ['Un coup unique à l’arrière de la tête, porté par-derrière. L’empreinte est **ronde, de 3 cm de large. Il manque un petit éclat au bord** : l’outil est ébréché.', 'Honoré Arvieux est mort presque aussitôt. **0 h 47 : je confirme.**'] },
        { h: 'Vêtements', p: ['Le gilet est plié au milieu du dos : **on l’a porté sur une épaule**. Les « flocons » sont en **papier de soie**.'] },
        { h: 'Mains', p: ['Du cirage sous les ongles. La dernière couleur, par-dessus toutes les autres, est le **bordeaux**.'] }
      ],
      sign: 'Dr L. Ollivet'
    },
    clue: c2('Arme ronde de 3 cm, ébréchée. Coup porté par-derrière à 0 h 47. Corps porté sur une épaule. Les flocons sont en papier de soie. Honoré venait de finir les souliers bordeaux.', 'Une chute, un outil pointu ou carré.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'La suite de la bande', support: 'Deuxième lecture de la boîte noire de la locomotive',
    content: {
      org: 'LOCOMOTIVE DU TRAIN 4099 — ENREGISTREUR', title: 'APRÈS L’ARRÊT — 10/02/2029',
      intro: 'L’enregistreur note la position au mètre près. Un kilomètre, c’est mille mètres.',
      cols: ['Heure', 'PK', 'Mouvement'],
      rows: [
        ['01:12:00', '**239,412**', 'Arrêt : congère'],
        ['**01:57:40**', '239,412', '**Marche arrière, au pas**'],
        ['**01:58:20**', '**239,386**', 'Arrêt'],
        ['04:00:00', '239,386', 'Immobile']
      ],
      notes: ['Réponse du régulateur de Haute-Vaire : « Un recul ? Je n’ai rien autorisé. »']
    },
    clue: c2('À 1 h 57, le train a reculé de 26 mètres, sans autorisation. Le rapport de la cheffe de bord et la version du conducteur sont faux.', 'Rien seul.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Les sonnettes des cabines', support: 'Mémoire du tableau d’appel, bureau du veilleur',
    content: {
      org: 'VOITURE 14 — APPELS AU VEILLEUR', title: 'NUIT DU 9 AU 10/02/2029',
      intro: 'Le bouton est au mur, à la tête du lit. Il n’y en a pas d’autre dans la cabine.',
      cols: ['Heure', 'Cabine', 'Demande', 'Réponse du veilleur'],
      rows: [
        ['22:14:00', '1', 'Un oreiller', 'Venu en 2 min'],
        ['23:41:10', '7', '« Pouvez-vous passer me voir ? »', 'Venu. **Resté 4 min**'],
        ['00:05:30', '4', 'Une tisane', 'Venu en 3 min'],
        ['**00:47:30**', '**2**', 'On sonne, sans rien dire', '**Personne ne vient**'],
        ['01:20:00', '3', '« Pourquoi est-on arrêté ? »', 'Personne ne vient']
      ],
      notes: ['En quarante ans, c’est la première fois qu’une sonnette reste sans réponse.']
    },
    clue: c2('À 0:47:30, Hortense Desrosiers sonne depuis son lit, à 3 minutes du fourgon ; personne ne vient. À 23 h 41, Honoré est resté 4 minutes chez Alban Montclar, qui dit ne le connaître que de vue.', 'Hortense Desrosiers.')
  },
  {
    id: 'B04', act: 2, profile: 'terrain', duo: 'A', type: 'form', title: 'Le plomb n° 4471', support: 'Carte accrochée à la porte, voiture 15',
    content: {
      org: 'VOITURE 15 — HORS SERVICE', ref: 'Scellé de service',
      fields: [
        ['Posé sur', 'La porte du compartiment 4, **côté couloir**'],
        ['Posé le', '09/02/2029, à **21 h 40**, par **H. Arvieux**'],
        ['Motif', '« Chauffage en panne. Ne pas déranger. »'],
        ['Coupé le', '10/02/2029, à **2 h 35**, par D. Lachenal'],
        ['État', '**Intact. Le numéro est le bon.** Témoins : Z. Toussaint, Dr K. Astruc'],
        ['Fenêtre', 'Vissée pour l’hiver. La peinture des vis n’a pas bougé.'],
        ['Trouvé dedans', 'M. Ilan Meskine, une couverture, et une thermos marquée **H. A.**']
      ],
      sign: 'Dr K. Astruc', stamp: 'Train 4099 — voiture 15'
    },
    clue: c2('Ilan Meskine était enfermé de 21 h 40 à 2 h 35 derrière un plomb intact. C’est Honoré lui-même qui l’a caché là.', 'Ilan Meskine.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Gildas Oriol, conducteur', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — samedi 10/02/2029, 4 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Gildas ORIOL, 38 ans, conducteur'], ['Enquêteur', 'Peloton de haute montagne']],
      qa: [
        ['Où étiez-vous à 0 h 47 ?', 'Aux commandes. Quand Josiane roule, je ne la lâche pas. … Josiane, c’est la locomotive.'],
        ['Le train a-t-il bougé après 1 h 12 ?', '**Non. Pas d’un mètre.** … Vous voulez une réglisse ?'],
        ['Qui pourrait vous demander de reculer ?', 'La cheffe de bord. Par écrit. Jamais autrement. … Pourquoi vous me demandez ça ?'],
        ['Vous entendiez-vous bien avec Honoré Arvieux ?', 'Il m’a signalé, en janvier, pour excès de vitesse. Il avait raison. Il m’a rapporté un café, pour s’excuser.']
      ],
      sign: 'G. Oriol'
    },
    clue: c2('Gildas jure que le train n’a pas bougé : c’est faux (B02). Il dit que seule la cheffe de bord peut demander un recul, par écrit.', 'Rien seul ; sa pédale (B13) l’innocente.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Hortense Desrosiers, cabine 2', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — samedi 10/02/2029, 4 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Hortense DESROSIERS, 79 ans, institutrice à la retraite'], ['Enquêteur', 'Peloton de haute montagne']],
      qa: [
        ['Connaissiez-vous Honoré Arvieux ?', '**Pas du tout.** C’était le veilleur. On ne connaît jamais le veilleur. C’est bien dommage.'],
        ['Qu’avez-vous entendu cette nuit ?', 'Une berceuse, vers 0 h 41, qui s’éloignait. Puis, une minute après, quelqu’un **en chaussettes**. Et ensuite la berceuse s’est arrêtée.'],
        ['De quel côté allaient-ils ?', '**Vers l’avant du train.** J’en suis certaine. **Je me suis couchée à 22 h 30**, la tête du côté où l’on roulait. Ils sont partis du côté de ma tête.'],
        ['Vous n’avez pas quitté votre lit ?', 'Non. **À Saint-Elme, je dormais déjà.** Écrivez « déjà » avec un accent grave, s’il vous plaît.']
      ],
      sign: 'H. Desrosiers'
    },
    clue: c2('Vers 0 h 41, Hortense entend Honoré s’éloigner, puis une personne en chaussettes, « vers l’avant ». Mais pour Hortense, couchée avant Saint-Elme, l’avant est du côté du fourgon.', 'Rien seul.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Clotilde Aubanel, cabine 5', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — samedi 10/02/2029, 4 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Clotilde AUBANEL, 33 ans, représentante en matelas'], ['Enquêteur', 'Peloton de haute montagne']],
      qa: [
        ['Avez-vous quitté votre cabine ?', '**Non. J’ai dormi d’une traite.** Je vends des matelas. Dormir, c’est mon métier.'],
        ['La veste du veilleur était sur votre lit.', 'Ah. Oui. Il… il me l’a prêtée. J’avais froid.'],
        ['À quelle heure ?', 'Je ne sais plus. … C’est grave, si je ne sais plus ?'],
        ['Que portez-vous au poignet ?', 'Une montre. Elle surveille mon sommeil. Mon médecin y tient. Vous n’êtes pas obligés de la lire, n’est-ce pas ?']
      ],
      sign: 'C. Aubanel'
    },
    clue: c2('Clotilde dit avoir dormi d’une traite, mais la veste d’Honoré était dans sa cabine et elle ne sait pas pourquoi. Elle porte une montre qui enregistre son sommeil.', 'Rien ; sa montre (C12) l’innocente.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche du marteau de 1999', support: 'Étiquette de la vitrine, fourgon',
    content: {
      org: 'EXPOSITION « LA FOURCHE, TRENTE ANS »', ref: 'Vitrine n° 1',
      fields: [
        ['Objet', '**Marteau brise-vitre** de la voiture 15. Il a servi la nuit du 10 février 1999.'],
        ['Tête', 'En acier. **Ronde, 3 cm de large, ébréchée sur un bord**'],
        ['Manche', 'Gainé de cuir en 2009, « pour une photo »'],
        ['Prêté par', 'M. Alban Montclar'],
        ['À côté', 'Un piolet, pointu. Une lanterne, à fond carré. Une pelle.'],
        ['Fermeture', 'Un simple crochet. On fait confiance aux gens.']
      ],
      sign: '', stamp: 'Fondation La Fourche'
    },
    clue: c2('Le marteau de l’exposition a une tête ronde de 3 cm, ébréchée, comme la blessure. Les autres objets de la vitrine ne correspondent pas.', 'Le piolet, la lanterne, la pelle.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche du fourgon', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 3 — Voiture 16, le fourgon — 10/02/2029, 4 h 10',
      plates: [
        { ill: 'nt_fourgon', params: { v: 1 }, caption: 'Photo 1 — La maquette de l’avalanche. Quelqu’un l’a bousculée : il y a des flocons partout par terre, et ils ne fondent pas.' },
        { ill: 'nt_fourgon', params: { v: 2 }, caption: 'Photo 2 — La vitrine n° 1. Tout est couvert de poussière. **Sauf le marteau : il brille.**' },
        { ill: 'nt_fourgon', params: { v: 3 }, caption: 'Photo 3 — Le placard de secours. Une paire de bottes, **pointure 45. Elles sont trempées.** La lumière est en panne : fouille à la lampe nécessaire (carte → Fourgon).' }
      ]
    },
    clue: c2('Dans le fourgon, la maquette a été bousculée, le marteau a été nettoyé et les bottes de secours, pointure 45, sont trempées.', 'Rien seul.')
  },
  {
    id: 'B10', act: 2, profile: 'terrain', duo: 'A', type: 'book', title: 'Le guide du voyageur', support: 'Livret posé sur chaque oreiller',
    content: {
      title: 'BIENVENUE À BORD DU NOCTURNE', edition: 'Petit guide du voyageur de nuit',
      intro: 'Nous roulons pendant que vous dormez. C’est un métier, et c’est une politesse.',
      cols: ['Question', 'Réponse'],
      rows: [
        ['Pourquoi ai-je l’impression d’avoir changé de sens ?', 'Parce que c’est vrai. **Saint-Elme est une gare en cul-de-sac.** On y arrive à 23 h 20, et on en repart à 23 h 36 **dans l’autre sens** : la locomotive est passée à l’autre bout. Avant, elle était du côté de la voiture 16. Après, elle est du côté de la voiture 11. **Ceux qui dorment n’en savent rien.**'],
        ['Combien mesure une voiture ?', '**26 mètres.** Elles sont toutes pareilles.'],
        ['Que voit-on dans le fourgon ?', 'La nuit de 1999, en maquette, sous une **neige en papier de soie**. **Il n’y en a nulle part ailleurs dans le train.** Secouez-vous avant de sortir.'],
        ['Le train peut-il reculer ?', 'Jamais sans un **ordre écrit de la cheffe de bord**. Même pour un parapluie.'],
        ['Et si je n’arrive pas à dormir ?', 'Sonnez. Le veilleur ne vous demandera pas pourquoi.']
      ],
      footer: 'Code du téléphone de service prêté aux enquêteurs : TEL.'
    },
    clue: c2('À Saint-Elme, l’avant devient l’arrière. Une voiture mesure 26 mètres. La neige en papier de soie n’existe que dans le fourgon. Le train ne recule que sur ordre écrit de la cheffe de bord.', 'Rien.')
  },
  {
    id: 'B11', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'La feuille des réveils', support: 'Trouvée sur le bureau d’Honoré Arvieux',
    content: {
      org: 'VEILLEUR DE NUIT — RÉVEILS', title: 'À RÉVEILLER LE SAMEDI 10 FÉVRIER 2029',
      intro: 'Onze demandes, arrivées par la poste, **dans la même enveloppe**.',
      cols: ['Couchage', 'Prénom à chuchoter', 'Heure'],
      rows: [
        ['Cabine 1', 'Édouard', '05:10'],
        ['Cabine 2', 'Hortense', '05:40'],
        ['Cabine 3', 'Raoul', '05:15'],
        ['Cabine 4', 'Colombe', '05:20'],
        ['Cabine 6', 'Irénée', '05:25'],
        ['Couchette 21', 'Ninon', '05:50'],
        ['Couchette 22', 'Oscar', '05:55'],
        ['Couchette 24', 'Madeleine', '05:05'],
        ['Couchette 27', 'Eugène', '06:05'],
        ['Couchette 28', 'Olympe', '05:45'],
        ['Couchette 31', 'Rosalie', '06:00']
      ],
      notes: ['Cabine 5 : ne jamais réveiller en sursaut. Cabine 7 : « J’ai mon propre réveil. »', 'Au crayon : « Onze réveils, et une pause au milieu. Drôles de clients. **Ils insistent pour que je respecte l’ordre.** »']
    },
    clue: c2('Onze demandes de réveil envoyées ensemble. Lues dans l’ordre des heures, avec la première lettre de chaque prénom, elles forment un message de deux mots.', 'Rien.')
  },
  {
    id: 'B12', act: 2, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le bonhomme de neige', support: 'Photos prises par le père de Léonie et Basile',
    content: {
      ref: 'Planche n° 4 — Photos de famille, remises par M. Robin Lambert',
      plates: [
        { ill: 'nt_bonhomme', params: { v: 1 }, caption: 'Photo 1 — 1 h 50. Léonie, 8 ans, Basile, 6 ans, et leur bonhomme de neige. **Juste derrière lui : la voiture 13, le bar.**' },
        { ill: 'nt_bonhomme', params: { v: 2 }, caption: 'Photo 2 — 3 h 20. Le même bonhomme. **Juste derrière lui : la voiture 12.** Au dos, de la main de Basile : « Il a marché ! »' }
      ]
    },
    clue: c2('Le bonhomme de neige n’a pas marché : entre 1 h 50 et 3 h 20, c’est le train qui a bougé, d’une voiture.', 'La version du train immobile (A01, B05).')
  },
  {
    id: 'B13', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'La pédale de Josiane', support: 'Contrôle automatique du conducteur',
    content: {
      org: 'LOCOMOTIVE DU TRAIN 4099 — PÉDALE DE VEILLE', title: 'LE CONDUCTEUR EST-IL LÀ ? — 10/02/2029',
      intro: 'Toutes les 40 secondes, le conducteur appuie sur la pédale. S’il oublie, le train s’arrête tout seul.',
      cols: ['Heure', 'Pédale', 'Main sur la manette'],
      rows: [
        ['00:45:40', 'Pressée', 'G. Oriol'],
        ['**00:46:20**', '**Pressée**', '**G. Oriol**'],
        ['**00:47:00**', '**Pressée**', '**G. Oriol**'],
        ['**00:47:40**', '**Pressée**', '**G. Oriol**'],
        ['00:48:20', 'Pressée', 'G. Oriol']
      ],
      notes: ['La manette reconnaît l’empreinte de la main.', 'Aucun oubli entre 23:36 et 01:12.']
    },
    clue: c2('Gildas Oriol est aux commandes à 0 h 47, sans interruption.', 'Gildas Oriol.')
  }
];

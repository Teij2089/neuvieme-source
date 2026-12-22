// Cent jours de nuit — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « La montre gelée »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'STATION ORSEL — ÉQUIPE D’ENQUÊTE DU CAMP AURORE';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’examen du corps', support: 'Rapport du médecin légiste',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL', ref: 'Dossier 27-118 — examen guidé en vidéo', title: 'RAPPORT D’EXAMEN — VASSELIN Adrien',
      sections: [
        { h: 'Lésion', p: ['Un coup unique à l’arrière de la tête, porté par-derrière. L’empreinte est celle d’un **cylindre lisse de dix centimètres de diamètre**. Ce n’est pas une chute.', 'Mort en quelques minutes. Le froid n’y est pour rien.'] },
        { h: 'Le froid', p: ['La main gauche est nue, mais elle ne montre **aucune gelure**. Or, à −68 °C, une main nue gèle en deux minutes chez un vivant. **Il était déjà mort quand on l’a exposé au froid du dehors.**'] },
        { h: 'Position', p: ['Le sang s’est déposé sur le côté droit ; le corps a été trouvé sur le dos : **il a été déplacé**.'] }
      ],
      sign: 'Dr S. Rochebrune'
    },
    clue: c2('Coup porté par-derrière avec un cylindre lisse de 10 cm ; il est mort avant d’être dehors ; le corps a été déplacé.', 'L’accident.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'terrain', type: 'table', title: 'Enregistreur de la carothèque', support: 'Extraction de la sonde de surveillance',
    content: {
      org: 'SURVEILLANCE DE LA GLACE — CAROTHÈQUE', title: 'PORTES ET TEMPÉRATURE — 21/06/2027',
      intro: 'L’enregistreur protège les carottes : il note chaque porte et la température. **Heures en temps universel (TU).** Consigne : −54 °C.',
      cols: ['Heure (TU)', 'Événement', 'Air'],
      rows: [
        ['13:16:20', 'Porte de la galerie : ouverte, refermée', '−54 °C'],
        ['13:28:05', 'Porte de la galerie : ouverte, refermée', '−54 °C'],
        ['13:39:30', 'Porte de la galerie : ouverte, refermée', '−54 °C'],
        ['13:58:15', 'Porte de la galerie : ouverte, refermée', '−54 °C'],
        ['14:00:40', '**Porte de la rampe : ouverte**', '−56 °C'],
        ['14:02:10', '**Porte de la rampe : refermée**', '−57 °C']
      ],
      notes: ['Plus aucun mouvement jusqu’au lendemain.', 'La porte de la rampe ne sert qu’aux traîneaux.']
    },
    clue: c2('Il fait −54 °C à la carothèque. À la station : une entrée à 21 h 16, une à 21 h 28, une sortie à 21 h 39, une entrée à 21 h 58, puis un départ par la rampe à 22 h 02.', 'Rien seul.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Journal de la centrale électrique', support: 'Extraction de l’automate',
    content: {
      org: 'CENTRALE ÉLECTRIQUE — STATION ORSEL', title: 'ÉVÉNEMENTS DU 21/06/2027, 20 h – minuit',
      intro: 'Heures de la station. Une alarme sonne dans la centrale jusqu’à ce que quelqu’un appuie sur le bouton d’arrêt, sur place.',
      cols: ['Heure', 'Événement'],
      rows: [
        ['20:15:00', 'Ronde — bouton de présence'],
        ['21:00:10', 'Ronde — bouton de présence'],
        ['21:30:05', 'Ronde — bouton de présence'],
        ['22:15:00', '**Alarme : filtre à gazole encrassé**'],
        ['22:34:40', '**Alarme arrêtée au bouton**'],
        ['23:00:00', 'Ronde — bouton de présence']
      ],
      notes: ['Ronde prévue toutes les demi-heures. Rondes de 22:00 et 22:30 : non faites.']
    },
    clue: c2('L’alarme de 22:15 sonne près de vingt minutes dans une centrale vide ; elle est arrêtée à 22:34:40. Cazaux y est à 21:30.', 'L’alibi de Denis Cazaux après 21 h 45.')
  },
  {
    id: 'B04', act: 2, profile: 'terrain', duo: 'A', type: 'table', title: 'Photos automatiques de la soirée', support: 'Appareil fixé au mur de la salle commune',
    content: {
      org: 'ALBUM DE LA MIDWINTER 2027', title: 'QUI EST SUR LA PHOTO ? — UNE IMAGE TOUTES LES 8 MINUTES',
      intro: 'L’appareil voit toute la salle. Heures de la station.',
      cols: ['Heure', 'Visibles'],
      rows: [
        ['21:10', 'A. Vasselin, É. Farel, J. Armand, T. Lambrecht, L. Bassani, M. Oster, A. Sarr'],
        ['21:18', 'É. Farel, J. Armand, T. Lambrecht, L. Bassani'],
        ['21:26', 'T. Lambrecht, L. Bassani'],
        ['21:34', 'T. Lambrecht (au projecteur), L. Bassani (une assiette à la main)'],
        ['21:42', 'T. Lambrecht, L. Bassani'],
        ['21:50', 'É. Farel, T. Lambrecht, **J. Armand (debout, des gants aux mains)**'],
        ['21:58', 'É. Farel, T. Lambrecht, J. Armand, M. Oster, A. Sarr'],
        ['22:06', 'É. Farel, J. Armand, M. Oster, A. Sarr'],
        ['22:14', 'É. Farel, J. Armand, M. Oster, A. Sarr'],
        ['22:22', 'É. Farel, M. Oster, A. Sarr'],
        ['22:30', 'É. Farel, J. Armand, M. Oster, A. Sarr'],
        ['22:38', 'É. Farel, J. Armand (elle coupe le gâteau), M. Oster, A. Sarr'],
        ['22:46', 'É. Farel, J. Armand, M. Oster, A. Sarr']
      ]
    },
    clue: c2('Judith Armand n’est sur aucune photo entre 21:18 et 21:50, ni à 22:22. Théo Lambrecht et Lorenzo Bassani sont dans la salle à 21:26, 21:34 et 21:42.', 'Théo Lambrecht, Lorenzo Bassani.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Awa Sarr, cuisinière', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mardi 22/06/2027, 14 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Awa SARR, 43 ans, cuisinière'], ['Enquêteur', 'Équipe du camp Aurore']],
      qa: [
        ['Racontez votre soirée.', 'À 21 h 20, j’ai flambé l’omelette norvégienne et je me suis brûlé la main. Marianne m’a emmenée à l’infirmerie. J’y suis restée **de 21 h 25 à 21 h 50**. J’ai crié quand elle a nettoyé la plaie.'],
        ['Quelqu’un d’autre a-t-il touché le plat ?', '**Non, personne.** Il est encore par terre, là où je l’ai lâché.'],
        ['Aimiez-vous Adrien Vasselin ?', 'Il m’a empêchée d’enterrer mon père. Non, je ne l’aimais pas. Mais je lui gardais toujours une part de dessert.'],
        ['Comment était Judith Armand ?', 'Blanche comme un linge, les gants aux mains pour couper le gâteau. Je me suis dit : elle a froid.']
      ],
      sign: 'A. Sarr'
    },
    clue: c2('Awa Sarr est à l’infirmerie de 21 h 25 à 21 h 50. Personne d’autre qu’elle n’a touché le plat brûlant.', 'Awa Sarr, Marianne Oster.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition du Dr Marianne Oster', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mardi 22/06/2027, 14 h 45', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Marianne OSTER, 46 ans, médecin'], ['Enquêteur', 'Équipe du camp Aurore']],
      qa: [
        ['Où étiez-vous à 21 h 34 ?', 'À l’infirmerie, avec Awa. J’étais même au téléphone intérieur : le radiateur était froid, j’ai appelé Denis à la centrale. **Il m’a guidée pendant près de quatre minutes**, sans raccrocher.'],
        ['C’était bien sa voix ?', 'Oui. Il a entendu Awa crier et il m’a demandé si elle allait bien.'],
        ['Pourquoi avoir écrit « entre 22 h 45 et 23 h 45 » ?', 'Parce que Théo avait entendu Adrien à 22 h 40. Je n’ai pas cherché plus loin. J’ai eu tort.'],
        ['Adrien Vasselin s’intéressait à votre pharmacie ?', '**Mon registre est à jour**, si c’est votre question.']
      ],
      sign: 'M. Oster'
    },
    clue: c2('À 21 h 34, le Dr Oster est à l’infirmerie avec Awa Sarr, et au téléphone intérieur avec Denis Cazaux.', 'Marianne Oster, Awa Sarr, Denis Cazaux (pour le coup).')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Lorenzo Bassani, astronome', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mardi 22/06/2027, 15 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Lorenzo BASSANI, 38 ans, astronome'], ['Enquêteur', 'Équipe du camp Aurore']],
      qa: [
        ['Où étiez-vous lundi soir ?', 'À l’observatoire. **Je suis parti à 21 h**, juste après le dessert, et je suis revenu à minuit.'],
        ['Vous n’avez pas signé le registre.', 'J’oublie toujours. Demandez à Étienne, il me le reproche assez.'],
        ['Avec cette brume, que voyait votre télescope ?', '… Pas grand-chose.'],
        ['Vos relations avec Adrien Vasselin ?', 'Il avait coupé le chauffage de mon télescope. Dix ans d’attente, et il économisait trois radiateurs.']
      ],
      sign: 'L. Bassani'
    },
    clue: c2('Bassani dit être parti à 21 h ; il n’a pas signé le registre.', 'Rien ; les photos de la salle le contredisent… et l’innocentent.')
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'A', type: 'form', title: 'Fiche d’une section de carotte OR-7', support: 'Fiche modèle de la carothèque',
    content: {
      org: 'CAROTTE DE GLACE OR-7', ref: 'Fiche type, valable pour toutes les sections',
      fields: [
        ['Forme', '**Cylindre de glace, diamètre 10 cm**, longueur 1 m'],
        ['Masse', '7,2 kg'],
        ['Surface', 'Lisse, polie par l’outil de forage'],
        ['Rangement', 'Gouttière d’aluminium fermée par un loquet de métal'],
        ['Manipulation', 'Deux personnes conseillées. **Gants épais obligatoires : à −54 °C, la peau colle au métal et s’arrache.**']
      ],
      sign: 'J. Armand', stamp: 'Carothèque'
    },
    clue: c2('Une section de carotte est un cylindre lisse de 10 cm et de 7,2 kg : la forme exacte de la blessure.', 'Rien.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche de la carothèque', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 2 — Carothèque — 22/06/2027, 15 h 10',
      plates: [
        { ill: 'cj_carotheque', params: { v: 1 }, caption: 'Photo 1 — Les étagères de la carotte OR-7. L’éclairage est coupé pour protéger la glace : fouille à la lampe nécessaire (carte → Carothèque).' },
        { ill: 'cj_carotheque', params: { v: 2 }, caption: 'Photo 2 — La porte de la rampe. Sur le sol gelé, deux **rayures parallèles, à 60 cm l’une de l’autre**.' }
      ]
    },
    clue: c2('Un traîneau est passé par la porte de la rampe : même écart de 60 cm que les traces du mât n° 8 (A03).', 'Rien seul.')
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', type: 'letter', title: 'Carnet d’Adrien Vasselin (dernières pages)', support: 'Carnet trouvé dans son bureau',
    content: {
      ref: 'Carnet à élastique — 16 au 21 juin 2027',
      lines: [
        '16/06 — Section 815 : des BULLES. À cette profondeur ? Impossible.',
        '18/06 — Repris la courbe de 815. Je l’ai déjà vue quelque part. Mais où ?',
        '20/06 — Trouvé. Je dois en être sûr avant d’accuser qui que ce soit.',
        '21/06 — Ce soir, pendant le film, je sors 815 et sa jumelle. Demain 10 h, je montre tout à Colette.'
      ]
    },
    clue: c2('Vasselin avait découvert une anomalie dans la section 815. Il descendait à la carothèque pendant le film pour préparer sa démonstration du lendemain.', 'Rien.')
  },
  {
    id: 'B11', act: 2, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Appels intérieurs de l’infirmerie', support: 'Extrait de l’interphone de la station',
    content: {
      org: 'INTERPHONE — STATION ORSEL', title: 'POSTE 40 04 (INFIRMERIE) — 21/06/2027, 21 h – minuit',
      intro: 'Heures de la station.',
      cols: ['Début', 'Fin', 'De', 'Vers'],
      rows: [
        ['21:33:10', '21:37:00', '40 04 (infirmerie)', '**40 07 (centrale)**'],
        ['23:02:20', '23:02:50', '40 06 (laboratoire de glaciologie)', '40 04 (infirmerie)']
      ],
      notes: ['Postes fixes, à fil. Seul l’extrait demandé a été imprimé.']
    },
    clue: c2('De 21:33:10 à 21:37:00, Cazaux est au téléphone à la centrale, à 4 minutes de la carothèque.', 'Denis Cazaux (pour le coup), Marianne Oster.')
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'B', type: 'book', title: 'Manuel de l’hivernant (extrait)', support: 'Livre de la bibliothèque de la station',
    content: {
      title: 'MANUEL DE L’HIVERNANT', edition: 'Station Orsel — 6e édition, chapitre « La glace et le froid »',
      intro: 'À lire avant de sortir, et à relire avant de toucher quoi que ce soit.',
      cols: ['Question', 'Réponse'],
      rows: [
        ['Pourquoi y a-t-il des bulles dans la glace ?', 'La neige emprisonne de l’air. On voit ces bulles **jusqu’à 1 100 m** de profondeur.'],
        ['Et plus bas ?', 'La pression les fait disparaître : **sous 1 200 m, la glace est parfaitement claire**, sans une seule bulle.'],
        ['Combien de temps tient une main nue ?', 'À −68 °C : deux minutes avant la gelure.'],
        ['Que faire si la peau colle au métal ?', 'Ne pas tirer. Verser de l’eau tiède. Sinon, on y laisse le bout des doigts.'],
        ['Peut-on suivre le fil sans lampe ?', 'Non. Jamais. La nuit polaire est totale.']
      ],
      footer: 'Section 815 de la carotte OR-7 : 2 640 m de profondeur.'
    },
    clue: c2('Sous 1 200 m, la glace n’a plus de bulles. La section 815 vient en principe de 2 640 m : elle ne devrait pas en avoir.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'terrain', duo: 'A', trio: 'interrogatoire', type: 'courrier', title: 'Convocation de l’institut', support: 'Message imprimé, bureau d’Adrien Vasselin',
    content: {
      from: ['INSTITUT DES GLACES', 'Pr Colette Dumarais, directrice'],
      to: ['M. Adrien VASSELIN', 'Station Orsel'],
      place: 'Transmis par satellite', date: 'le 20 juin 2027',
      subject: 'Objet : votre demande de visioconférence urgente',
      body: [
        'Cher Adrien,',
        'Entendu pour **mardi 22 juin à 10 h**, heure de la station. Vous dites que c’est grave, que cela touche la carotte OR-7, et que vous voulez me montrer deux sections « côte à côte ».',
        'Vous me demandez de n’en parler à personne, pas même à votre équipe. Je m’y tiens.'
      ],
      sign: 'C. Dumarais'
    },
    clue: c2('Vasselin devait révéler quelque chose de grave sur la carotte OR-7 le mardi 22 juin à 10 h.', 'Rien.')
  }
];

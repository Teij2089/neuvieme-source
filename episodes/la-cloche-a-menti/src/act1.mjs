// La cloche a menti — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const EQ = 'BRIGADE DE RECHERCHES DE VAUCLARE';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Récit de la nuit par le père prieur', support: 'Trois pages à la plume, remises à votre arrivée',
    content: {
      org: 'MONASTÈRE DE ROQUEVENT', ref: 'Remis aux gendarmes le 15/10/2028', title: 'RÉCIT DE LA NUIT DU 14 AU 15 OCTOBRE',
      meta: [['Date', 'Dimanche 15 octobre 2028, 7 h'], ['Rédacteur', 'Père Ambroise VIDALENC, prieur'], ['Lieu', 'Cour, au pied du clocher']],
      paras: [
        'À **3 h 30** au clocher, frère Luc va sonner l’office de nuit. Il trouve frère Anselme CORBIER couché au pied du clocher. Il est mort. J’appelle la gendarmerie aussitôt.',
        'À **2 h 20**, au plus fort de la tempête, nous avions tous entendu la grosse cloche sonner **un coup, un seul**. Nous pensons qu’Anselme est tombé à ce moment, en se raccrochant à la corde.',
        'Un peu avant 5 h, notre frère cellérier, Côme DAUBRÉE, monte vérifier l’horloge. En bas, dans l’atelier, il trouve la **montre d’argent d’Anselme** au fond de la **sacoche de Nino TELLIER**, l’apprenti. Il y a aussi 640 € de la quête.',
        'À 5 h 31, frère Séverin ouvre l’hôtellerie. Nino TELLIER est conduit à la bibliothèque et enfermé. J’ai photographié la cour, puis le corps a été porté au cellier.'
      ],
      sign: 'P. Ambroise Vidalenc'
    },
    clue: c1('Corps trouvé à 3 h 30 au clocher ; un coup de cloche unique à 2 h 20 au clocher ; montre et argent trouvés par Côme dans la sacoche de Nino, restée à l’atelier.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du Dr Brandt', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Roquevent, infirmerie', hand: true,
      fields: [
        ['Nom et prénom', 'CORBIER Anselme, né le 03/04/1957'],
        ['Constatations', 'Plaie à l’arrière de la tête. Aucune fracture aux bras ni aux jambes. **C’est rare, après une chute de quinze mètres.**'],
        ['Cause probable', 'Chute du clocher.'],
        ['Heure estimée du décès', '**2 h 20**, au coup de cloche.'],
        ['Antécédents', 'Vertiges depuis 2026. **Ne monte plus jamais seul près du vide.** Son apprenti monte pour lui.'],
        ['Obstacle médico-légal', 'OUI — examen par le Dr Yannis Colbert, en appel vidéo depuis Vauclare']
      ],
      sign: 'Dr A. Brandt', stamp: 'Infirmerie — Roquevent'
    },
    clue: c1('Le Dr Brandt cale l’heure sur le coup de cloche, sans autre mesure. Anselme avait des vertiges et ne montait plus seul. Aucune fracture.', 'Rien.')
  },
  {
    id: 'A03', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Planche photographique de la cour', support: 'Photos prises par le père prieur, à la demande des gendarmes',
    content: {
      ref: 'Planche n° 1 — Pied du clocher — 15/10/2028, avant l’aube',
      plates: [
        { ill: 'rv_pied', params: { v: 1 }, caption: 'Photo 1 — Le corps, tel qu’il a été trouvé. La cour est trempée. Le cadran du clocher est juste au-dessus.' },
        { ill: 'rv_pied', params: { v: 2 }, caption: 'Photo 2 — On vient de soulever le corps. Tout autour, la pierre est noire de pluie. **Dessous, la pierre est sèche.**' },
        { ill: 'rv_pied', params: { v: 3 }, caption: 'Photo 3 — L’atelier de l’horloger, en bas du clocher. La sacoche de Nino Tellier. La montre est posée sur le dessus, bien en vue.' }
      ]
    },
    clue: c1('La pierre est sèche sous le corps : il était déjà couché là quand la pluie a commencé.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du monastère et durées de trajet', support: 'Plan d’évacuation, affiché à la porterie',
    content: {
      ref: 'Monastère de Roquevent — plan d’évacuation',
      ill: 'rv_plan',
      notes: [
        'Autour du **cloître** : chapelle, dortoir, infirmerie, fournil, porterie. L’hôtellerie est au-dessus de la porterie.',
        'La **chambre du treuil** a deux portes : l’une vers le cloître, l’autre vers la **galerie nord**.',
        'La galerie nord longe le vide jusqu’à la **cour du clocher**. Elle ne passe devant aucune fenêtre.'
      ],
      table: {
        cols: ['Trajet, de nuit, par grand vent', 'Durée'],
        rows: [
          ['Chambre du treuil → clocher, par le cloître', '6 min'],
          ['Infirmerie → chambre du treuil', '5 min'],
          ['Clocher → infirmerie', '5 min'],
          ['Dortoir → chambre du treuil', '4 min'],
          ['Chapelle → chambre du treuil', '4 min'],
          ['Fournil → chambre du treuil', '5 min'],
          ['Porterie → chambre du treuil', '6 min'],
          ['Hôtellerie → chambre du treuil', '7 min'],
          ['Chambre du treuil → pied du clocher, par la galerie nord, **charrette chargée**', '18 min'],
          ['Pied du clocher → chambre du treuil, par la galerie nord, charrette vide', '9 min']
        ]
      }
    },
    clue: c1('Durées de trajet ; la galerie nord relie la chambre du treuil à la cour du clocher sans passer devant personne.', 'Avec d’autres pièces : Séverin Maupas, Nino Tellier, Bertille Sorano.')
  },
  {
    id: 'A05', act: 1, profile: 'scientifique', duo: 'A', type: 'table', title: 'Feuille de soins de frère Placide', support: 'Cahier de l’infirmerie et mémoire de la pompe',
    content: {
      org: 'INFIRMERIE DE ROQUEVENT', title: 'PERFUSION DE FRÈRE PLACIDE — NUIT DU 14 AU 15/10/2028',
      intro: 'Toutes les heures, le Dr Brandt appuie sur le bouton de la pompe, puis note l’heure qu’elle lit **au cadran du clocher**, par la fenêtre. La pompe, elle, garde en mémoire **sa propre heure, réglée par satellite**.',
      cols: ['Geste', 'Heure notée par le Dr Brandt', 'Heure gardée par la pompe'],
      rows: [
        ['Dose n° 1', '23:00', '23:00'],
        ['Dose n° 2', '00:00', '00:00'],
        ['Dose n° 3', '01:00', '01:00'],
        ['Dose n° 4', '02:00', '**02:40**'],
        ['Dose n° 5', '03:00', '**03:40**']
      ],
      notes: ['À 6 h, le cadran et la pompe donnent de nouveau la même heure.', 'Pompe contrôlée par vos soins le 15/10 à 14 h 05 : elle est exactement à l’heure.']
    },
    clue: c1('Entre 1 h et la dose suivante, l’horloge du clocher a pris quarante minutes de retard. Au matin, elle est de nouveau juste.', 'Rien seul.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Habitants, clés et postes intérieurs', support: 'Tableau affiché à la porterie',
    content: {
      org: 'MONASTÈRE DE ROQUEVENT', title: 'QUI FAIT QUOI, QUI OUVRE QUOI, OÙ APPELER',
      cols: ['Nom', 'Fonction', 'Ses clés', 'Poste'],
      rows: [
        ['Père Ambroise', 'Prieur', '**Chambre du treuil**, **grille de la galerie nord** (clé unique)', '60 10'],
        ['Frère Anselme', 'Sonneur, horloger', '**Chambre du treuil**, son armoire', '60 15'],
        ['Frère Côme', 'Cellérier', 'Économat, caves, **chambre du treuil**', '60 14'],
        ['Frère Séverin', 'Hôtelier', 'Porterie, hôtellerie', '60 11'],
        ['Simon Carrère', 'Mécanicien', 'Son atelier, **chambre du treuil**', '60 21'],
        ['Dr Agnès Brandt', 'Médecin', 'Infirmerie', '60 16'],
        ['Bertille Sorano', 'Restauratrice', 'Aucune', '60 13'],
        ['Nino Tellier', 'Apprenti', 'Aucune', '60 13']
      ],
      notes: ['Frères Luc, Ignace, Théophane et Placide : aucune de ces clés.', 'Chambre du treuil : poste 60 20.', 'La nuit, les invités sont enfermés à l’hôtellerie, « pour leur sécurité » : le vide n’a pas de barrière.', 'Clocher et atelier : jamais fermés.']
    },
    clue: c1('Seuls Ambroise, Anselme, Côme et Simon ouvrent la chambre du treuil. Seul le prieur ouvre la galerie nord.', 'Nino Tellier, Bertille Sorano, Agnès Brandt, Séverin Maupas et les autres frères n’ont pas la clé.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'Bande de l’infirmerie, 1 h 20', support: 'Appareil qui surveille la respiration de frère Placide',
    content: {
      ref: 'Infirmerie — dimanche 15 octobre 2028, de 01:19:50 à 01:21:40 (heure par satellite) — sans interruption',
      lines: [
        { sp: 'Père Ambroise', t: '[Il lit.] « … et le vieux berger leur dit : la montagne n’est pas haute, c’est vous qui êtes pressés. »' },
        { sp: 'Frère Placide', t: '[Il rit doucement.] Encore.' },
        { sp: 'Dr Agnès Brandt', t: 'Il se fait tard, Placide. Une page. Pas deux.' },
        { sp: 'Père Ambroise', t: 'Une page. « Alors ils s’assirent tous les trois, et ils attendirent que le vent se lasse… »' },
        { sp: 'Dr Agnès Brandt', t: 'Levez le bras, Placide. Voilà.' },
        { sp: 'Père Ambroise', t: '« … mais le vent, lui, avait toute la nuit. »' }
      ],
      voices: { 'Père Ambroise': { pitch: 0.7, rate: 0.88 }, 'Frère Placide': { pitch: 0.85, rate: 0.8 }, 'Dr Agnès Brandt': { pitch: 1.05, rate: 0.95 } }
    },
    clue: c1('De 1:19:50 à 1:21:40, heure exacte, Ambroise, Agnès et Placide sont ensemble à l’infirmerie.', 'Ambroise Vidalenc (pour le coup), Agnès Brandt, frère Placide.')
  },
  {
    id: 'A08', act: 1, profile: 'scientifique', duo: 'B', type: 'table', title: 'Relevé de la station météo', support: 'Station automatique, sur le toit de la chapelle',
    content: {
      org: 'MÉTÉO DES CAUSSES — STATION DE ROQUEVENT', title: 'NUIT DU 14 AU 15/10/2028',
      intro: 'Station automatique. **Heure réglée par satellite.**',
      cols: ['Heure', 'Vent (km/h)', 'Pluie'],
      rows: [
        ['23:00', '88', 'Aucune'],
        ['00:00', '97', 'Aucune'],
        ['01:00', '104', 'Aucune'],
        ['02:00', '101', 'Aucune'],
        ['**02:15**', '99', '**Début de la pluie**'],
        ['03:00', '96', 'Forte'],
        ['04:00', '85', 'Forte'],
        ['05:20', '71', 'Fin de la pluie']
      ],
      notes: ['Pas une goutte avant 02:15 : l’orage venait du nord, tout d’un bloc.']
    },
    clue: c1('La pluie commence à 2 h 15, heure exacte. Le corps était donc au sol avant 2 h 15.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Cahier de veille de la chapelle', support: 'Tenu par frère Luc et frère Théophane',
    content: {
      org: 'CHAPELLE — VEILLE DE TEMPÊTE', title: 'PSAUMES CHANTÉS ENTRE DEUX HEURES SONNÉES',
      intro: 'Les nuits de tempête, deux frères chantent sans s’arrêter, ensemble, au même pas. **À chaque heure qui sonne, ils tirent un trait** et notent le nombre de psaumes.',
      cols: ['Entre…', 'et…', 'Psaumes chantés'],
      rows: [
        ['22 h', '23 h', '12'],
        ['23 h', 'minuit', '12'],
        ['minuit', '1 h', '12'],
        ['**1 h**', '**2 h**', '**20**'],
        ['2 h', '3 h', '12']
      ],
      notes: ['Dans la marge, de la main de frère Luc : « Longue, cette heure-là. Théophane dit que c’est le vent. »', 'Frère Luc et frère Théophane ne se sont pas quittés de 22 h à la découverte du corps.']
    },
    clue: c1('Entre les coups de 1 h et de 2 h, il s’est passé bien plus d’une heure : vingt psaumes au lieu de douze.', 'Frère Luc, frère Théophane.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Nino Tellier, apprenti', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 15/10/2028, 14 h 20', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Nino TELLIER, 22 ans, apprenti horloger'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'À l’hôtellerie. Enfermé, comme toutes les nuits. Je ne dormais pas : le toit faisait un bruit de train.'],
        ['Avez-vous entendu le coup de cloche ?', 'Oui. Un seul. **Il pleuvait déjà depuis un bon moment**. Trois quarts d’heure, je dirais. J’ai pensé : Anselme va râler, on ne sonne pas comme ça.'],
        ['La montre était dans votre sacoche.', 'Ma sacoche reste à l’atelier. **L’atelier ne ferme pas.** Et si je volais une montre, je ne la rangerais pas sur le dessus.'],
        ['Vous entendiez-vous bien avec lui ?', '**On ne s’est jamais disputés.** Jamais un mot plus haut que l’autre.']
      ],
      sign: 'N. Tellier'
    },
    clue: c1('Au coup de cloche, il pleuvait déjà depuis environ trois quarts d’heure. La sacoche était restée dans un atelier ouvert à tous. Nino dit ne s’être jamais disputé avec Anselme.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'La Cloche du Roc, feuille du monastère', support: 'Feuille recopiée chaque dimanche par frère Luc',
    content: {
      masthead: 'LA CLOCHE DU ROC', date: 'Dimanche 15 octobre 2028', issue: 'Feuille n° 1 204',
      kicker: 'DEUIL', headline: 'Notre frère Anselme est tombé dans la nuit',
      standfirst: 'Il sonnait nos heures depuis trente-huit ans. La cloche a sonné une dernière fois, toute seule.',
      byline: 'Par frère Luc',
      paras: [
        'Nous sommes montés ici pour écouter le silence. Ce matin, il est trop grand.',
        'Frère Côme, la main bandée, est inconsolable : « **Je dormais dans ma cellule. J’ai cassé un verre, je me suis coupé, et je suis allé à l’infirmerie. J’y étais de 1 h 30 à 3 h 30.** C’est là-bas que j’ai entendu ce coup de cloche. Le docteur peut vous le dire. »',
        'Mercredi 18 octobre, pour la Saint-Luc, **cent vingt pèlerins** devaient monter par le panier. Le père prieur souhaite que la fête ait lieu. Notre panier est sûr : grâce à vos dons, **son câble est neuf depuis avril**.'
      ]
    },
    clue: c1('Côme dit s’être coupé avec un verre et avoir passé à l’infirmerie le temps de 1 h 30 à 3 h 30. Le câble serait neuf ; 120 pèlerins sont attendus mercredi.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'La lanterne d’Anselme', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 2 — Lanterne trouvée près du corps, vitre brisée',
      plates: [
        { ill: 'rv_bougie', params: { v: 1 }, caption: 'Photo 1 — La bougie de veille, couchée à côté d’une règle. Il en reste **17 cm**. La mèche est écrasée : elle s’est éteinte d’un coup.' },
        { ill: 'rv_bougie', params: { v: 2 }, caption: 'Photo 2 — L’autre côté. La cire encore molle s’est aplatie sur le sol. Elle a gardé l’empreinte de **petits losanges en relief**.' }
      ]
    },
    clue: c1('La bougie s’est éteinte alors qu’il en restait 17 cm. Elle est tombée sur un sol à losanges, pas sur la pierre lisse de la cour.', 'Rien seul.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Ambroise Vidalenc, prieur', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — dimanche 15/10/2028, 14 h 35', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Ambroise VIDALENC, 67 ans, prieur'], ['Enquêteur', 'Brigade de recherches']],
      qa: [
        ['Où étiez-vous cette nuit ?', 'Au chevet de frère Placide. Je lui faisais la lecture. **Je l’ai quitté vers 2 h, et je suis allé droit au lit.**'],
        ['Avez-vous entendu le coup de cloche ?', 'De mon lit, oui. J’ai cru à une rafale. **Je n’ai pas bougé.** Je me le reprocherai toujours.'],
        ['Anselme avait-il des ennuis ?', 'Il s’était fâché avec Nino, samedi. Le garçon a crié, jeté ses outils, et dit qu’il partait.'],
        ['Que faites-vous de Nino ?', 'Je prie pour lui. Et je garde la clé de la bibliothèque.']
      ],
      sign: 'A. Vidalenc'
    },
    clue: c1('Ambroise dit avoir quitté l’infirmerie vers 2 h et s’être couché. Il rapporte la dispute de samedi entre Nino et Anselme.', 'Rien.')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'book', title: 'Le petit livre des heures de nuit', support: 'Cahier cousu, accroché à la porte du clocher',
    content: {
      title: 'LES HEURES DE NUIT', edition: 'Écrit par frère Anselme pour ceux qui le remplaceront',
      intro: 'Ici, personne ne porte de montre. On donne la sienne au portier, le premier jour. Moi seul en garde une, pour régler l’horloge.',
      cols: ['Question', 'Réponse'],
      rows: [
        ['Qui donne l’heure ?', '**Le cadran et la cloche, à tout le monde.** Les machines du docteur, de la météo et de la porterie ont la leur, mais personne ne les regarde.'],
        ['Quand la cloche sonne-t-elle ?', 'À chaque heure, toute seule. Jamais aux demies.'],
        ['Et si je dois veiller ?', 'J’allume une bougie de **30 cm** au dernier coup de **21 h**. Elle brûle de **3 cm par heure**, ni plus, ni moins.'],
        ['Combien dure un psaume ?', '**Cinq minutes**, chanté à notre pas. Douze psaumes, une heure.'],
        ['Comment régler l’horloge ?', 'À la main, en poussant la grande aiguille par l’arrière. **Un enfant pourrait le faire.** Alors, je vous en prie : ne le faites pas.']
      ],
      footer: 'L’heure n’est pas à nous. On nous la prête.'
    },
    clue: c1('Tous les témoins prennent l’heure au clocher ; la bougie de 30 cm, allumée à 21 h, brûle de 3 cm par heure ; un psaume dure cinq minutes ; n’importe qui peut déplacer l’aiguille.', 'Rien.')
  }
];

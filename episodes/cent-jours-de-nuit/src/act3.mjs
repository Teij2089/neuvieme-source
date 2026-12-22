// Cent jours de nuit — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « Moins cinquante-quatre »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'STATION ORSEL — ÉQUIPE D’ENQUÊTE DU CAMP AURORE';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'terrain', type: 'bank', title: 'Compte du projet OR-7', support: 'Transmis par l’institut',
    content: {
      bank: 'INSTITUT DES GLACES — AGENCE COMPTABLE', title: 'Projet OR-7 — mars à juin 2027',
      holder: 'Responsable du projet : Judith ARMAND', account: 'Compte de projet n° …0815',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['02/03', 'Fondation Halvorsen — première tranche', '', '400 000,00'],
        ['20/05', 'Fondation Halvorsen — deuxième tranche, « sur résultats des sections 812 à 820 »', '', '**2 400 000,00**'],
        ['28/05', 'Prime de découverte versée à J. ARMAND', '60 000,00', '']
      ],
      handNote: '',
      footer: 'En cas de résultats faux, la totalité des sommes doit être remboursée (article 9 de la convention).'
    },
    clue: c3('Les résultats des sections 812 à 820 ont rapporté 2 400 000 € au projet de Judith Armand, et une prime de 60 000 €. S’ils sont faux, tout est à rendre.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'table', title: 'Profils de deux sections de glace', support: 'Fichiers trouvés sur l’ordinateur d’Adrien Vasselin',
    content: {
      org: 'LABORATOIRE DE GLACIOLOGIE', title: 'CONDUCTIVITÉ ÉLECTRIQUE, TOUS LES 20 CM',
      intro: 'Chaque couche de glace a sa signature, comme une empreinte digitale. Deux glaces d’âges différents n’ont jamais le même profil.',
      cols: ['Position', 'OR-7, section 815 (2 640 m)', 'OR-3, section 402 (402 m)', 'OR-7, section 811 (2 627 m)'],
      rows: [
        ['0 cm', '14,2', '14,2', '9,1'],
        ['20 cm', '17,8', '17,8', '8,7'],
        ['40 cm', '**31,5**', '**31,5**', '9,4'],
        ['60 cm', '12,9', '12,9', '9,0'],
        ['80 cm', '15,3', '15,3', '8,8']
      ],
      notes: ['OR-3 : ancien forage de la station, 2009, sans intérêt scientifique.', 'Fichier nommé par A. Vasselin : « jumelles ».']
    },
    clue: c3('La section 815 a exactement le profil d’une section du vieux forage OR-3 : c’est le même genre de glace, remontée à 402 m et non à 2 640 m.', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Journal complet de l’interphone', support: 'Extraction de tous les postes',
    content: {
      org: 'INTERPHONE — STATION ORSEL', title: 'TOUS LES APPELS — 21/06/2027, 21 h – 23 h 10',
      intro: 'Heures de la station.',
      cols: ['Heure', 'De', 'Vers', 'Durée'],
      rows: [
        ['21:33:10', '40 04 (infirmerie)', '40 07 (centrale)', '3:50'],
        ['21:43:00', '**40 06 (laboratoire de glaciologie)**', '**40 07 (centrale)**', '0:45'],
        ['22:43:30', '**40 08 (garage-atelier)**', '**40 03 (salle commune)**', '0:08'],
        ['23:02:20', '40 06 (laboratoire de glaciologie)', '40 04 (infirmerie)', '0:30']
      ],
      notes: ['Le poste de la salle commune (40 03) est à côté du buffet.']
    },
    clue: c3('Neuf minutes après le coup, le laboratoire de Judith Armand appelle la centrale ; juste après le faux message, le garage appelle la salle commune, où elle coupe le gâteau.', 'Rien seul.')
  },
  {
    id: 'C04', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Brouillon d’Adrien Vasselin', support: 'Message jamais envoyé, retrouvé sur son ordinateur',
    content: {
      from: ['Adrien VASSELIN', 'Station Orsel'],
      to: ['Pr Colette DUMARAIS', 'Institut des glaces'],
      place: 'Station Orsel', date: 'le 21 juin 2027, 18 h 40',
      subject: 'Objet : OR-7, ce que je vous montrerai demain',
      body: [
        'Chère Colette,',
        'Les sections 812 à 820 ne sont pas de la glace d’OR-7. Quelqu’un les a remplacées. **Les résultats publiés par Judith sont inventés.**',
        'Je lui parlerai ce soir. Je veux lui laisser une chance de l’annoncer elle-même. Sinon, je le ferai **demain à 10 h**, et il faudra retirer l’article et rendre l’argent.'
      ],
      sign: 'Adrien'
    },
    clue: c3('Vasselin allait dénoncer les faux résultats de Judith Armand le lendemain à 10 h, et il voulait lui en parler le soir même.', 'Rien.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Fouille de la chambre de Judith Armand', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 3 — Chambre de Judith Armand — 22/06/2027, 16 h 30',
      plates: [
        { ill: 'cj_gant', params: { v: 1 }, caption: 'Photo 1 — Dans la corbeille : un sous-gant de soie, main droite. **Le bout de trois doigts est arraché.**' },
        { ill: 'cj_gant', params: { v: 2 }, caption: 'Photo 2 — Dans un tiroir : une planche d’étiquettes « OR-7 » vierges. **Neuf étiquettes manquent.**' }
      ]
    },
    clue: c3('Le sous-gant droit de Judith Armand a laissé trois bouts de doigts sur du métal gelé ; neuf étiquettes OR-7 ont servi, pour neuf fausses sections.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'report', title: 'Expertise du message radio', support: 'Section audio de la gendarmerie',
    content: {
      org: 'GENDARMERIE NATIONALE — SECTION AUDIO ET SIGNAL', ref: 'Fichiers reçus par satellite', title: 'COMPARAISON DE DEUX MESSAGES D’A. VASSELIN',
      sections: [
        { h: 'Message du 21/06, 22:40:15, et message du 14/06, 22:38:05', p: ['Mêmes mots, même toux à la neuvième seconde, mêmes silences au centième près. **C’est le même enregistrement**, rejoué devant le micro d’une radio portative.'] },
        { h: 'Bruit de fond', p: ['Sous la voix, dans le message du 21, on entend un **ronflement de groupe électrogène**, absent le 14. La radio se trouvait près de la centrale ou du garage, pas à l’abri Zéphyr.'] }
      ],
      sign: 'Ingénieur R. Blanchet'
    },
    clue: c3('Le message de 22 h 40 est celui du 14 juin, rejoué depuis la centrale ou le garage.', 'Rien.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'Bordereau de la carothèque', support: 'Carnet de mouvements des sections',
    content: {
      org: 'CAROTHÈQUE — MOUVEMENTS DES SECTIONS', title: 'AVRIL 2027',
      cols: ['Date', 'Mouvement', 'Par', 'Motif'],
      rows: [
        ['11/04', 'Sortie de 9 sections **OR-3** (402 à 410)', 'J. ARMAND', '« tri »'],
        ['11/04', 'Rangement de 9 sections **OR-7** (812 à 820)', 'J. ARMAND', '« contrôle »'],
        ['30/04', 'Analyse des sections OR-7 (812 à 820)', 'J. ARMAND', '« seule »']
      ],
      notes: ['Retour des 9 sections OR-3 : jamais noté.']
    },
    clue: c3('Le même jour, Judith Armand sort neuf sections du vieux forage OR-3 et « range » les neuf sections 812 à 820 d’OR-7.', 'Rien.')
  },
  {
    id: 'C08', act: 3, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition d’Étienne Farel, chef de station', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mardi 22/06/2027, 16 h 05', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Étienne FAREL, 58 ans, chef de station'], ['Enquêteur', 'Équipe du camp Aurore']],
      qa: [
        ['De quoi parliez-vous avec l’institut, pendant le film ?', '**De la météo, et du prochain avion.** Rien d’important.'],
        ['Vingt-quatre minutes de météo ?', 'La météo compte beaucoup, ici.'],
        ['Qui a proposé de chercher au mât n° 8 ?', 'Denis menait la marche. On n’y voyait pas à quarante mètres.'],
        ['Qui a eu l’idée de consigner Théo Lambrecht ?', 'Denis m’a montré la pince. J’ai fait le reste. Si je me suis trompé, je le lui dirai en face.']
      ],
      sign: 'É. Farel'
    },
    clue: c3('Farel ment sur le sujet de son appel ; c’est Cazaux qui menait les recherches et qui lui a montré la pince.', 'Rien.')
  },
  {
    id: 'C09', act: 3, profile: 'scientifique', duo: 'B', type: 'form', title: 'Registre des soins de l’infirmerie', support: 'Page du 21 juin',
    content: {
      org: 'INFIRMERIE — REGISTRE DES SOINS', ref: 'Lundi 21/06/2027',
      fields: [
        ['21 h 25 — Awa Sarr', 'Brûlure de la main gauche, 2e degré, par flamme. Cloques. Pansement.'],
        ['23 h 05 — Judith Armand', 'Trois doigts de la main droite. Dit s’être brûlée « avec le plat de l’omelette ».'],
        ['Remarque du médecin', '**Pas de cloque : la peau est arrachée net.** Ressemble à une brûlure de froid sur du métal gelé.'],
        ['Soin', 'Pansement. À revoir jeudi.']
      ],
      sign: 'Dr M. Oster', stamp: 'Infirmerie — Station Orsel'
    },
    clue: c3('La blessure de Judith Armand n’est pas une brûlure de cuisine : sa peau a été arrachée par du métal gelé.', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Judith Armand, glaciologue', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mardi 22/06/2027, 16 h 25', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Judith ARMAND, 41 ans, glaciologue'], ['Enquêteur', 'Équipe du camp Aurore']],
      qa: [
        ['Où étiez-vous à 21 h 34 ?', 'Devant le film, comme tout le monde. **Je ne suis pas descendue à la carothèque de la soirée.**'],
        ['Vos doigts ?', 'J’ai voulu ramasser le plat de l’omelette. Il était brûlant.'],
        ['Que pensez-vous des sections 812 à 820 ?', 'Ce sont les plus belles. **La plus vieille glace du monde**, sortie de 2 600 mètres. J’y ai passé des nuits.'],
        ['Adrien Vasselin vous en avait-il parlé ?', 'Jamais. Il aurait dû ?']
      ],
      sign: 'J. Armand'
    },
    clue: c3('Judith Armand nie être descendue, dit s’être brûlée avec le plat, et affirme que les sections 812 à 820 sont authentiques.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'B', trio: 'terrain', type: 'report', title: 'Comparaison d’écritures', support: 'Expertise faite à distance, sur photos',
    content: {
      org: 'EXPERTISE EN ÉCRITURES', ref: 'Registre des sorties, ligne du 21/06, 22:20', title: 'QUI A ÉCRIT LA DERNIÈRE LIGNE ?',
      sections: [
        { h: 'Ligne du 14/06', p: ['Écriture droite, chiffre 2 anguleux : c’est bien celle d’Adrien Vasselin.'] },
        { h: 'Ligne du 21/06, 22:20', p: ['Imitation appliquée. Mais le « Z » de Zéphyr est barré et le 2 est bouclé, comme sur les fiches de la carothèque signées par **Judith Armand**. Adrien Vasselin n’a pas écrit cette ligne.'] }
      ],
      sign: 'Expert L. Tavernier'
    },
    clue: c3('La sortie de 22:20 a été écrite par Judith Armand, absente de la photo de 22:22.', 'Rien.')
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Journal de l’ordinateur du garage', support: 'Extraction du disque',
    content: {
      org: 'ORDINATEUR DU GARAGE-ATELIER', title: 'ACTIVITÉ DU 21/06/2027, 18 h – minuit',
      intro: 'Heures de la station. L’ordinateur s’ouvre avec un mot de passe personnel.',
      cols: ['Heure', 'Session', 'Action'],
      rows: [
        ['18:02', 'CAZAUX', 'Fermeture de la session'],
        ['22:36', '**CAZAUX**', 'Ouverture de la session'],
        ['22:37', '**CAZAUX**', '**Copie du fichier « radio_14-06_22h38 » depuis les archives radio**'],
        ['22:40', '**CAZAUX**', 'Lecture du fichier, volume au maximum'],
        ['22:42', 'CAZAUX', 'Fichier supprimé, session fermée']
      ]
    },
    clue: c3('Denis Cazaux copie le message du 14 juin à 22:37 et le joue à 22:40, au garage.', 'Rien.')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'form', title: 'Page arrachée du carnet d’entretien', support: 'Feuille retrouvée au garage',
    content: {
      org: 'CARNET D’ENTRETIEN — VENTILATION', ref: 'Page du vendredi 9 avril 2027, arrachée',
      fields: [
        ['Travail', 'Conduit d’air chaud de la galerie : réparation.'],
        ['Incident', '**Volet mal refermé. Air chaud dans la carothèque pendant 6 heures. +3 °C au matin.**'],
        ['Dégâts', 'OR-7 : sections 812 à 820 fondues. J. Armand prévenue.'],
        ['Suite', 'Vu avec elle : on n’en parle pas. Elle s’en occupe.']
      ],
      sign: 'D. Cazaux', stamp: 'Service technique'
    },
    clue: c3('Par l’erreur de Denis Cazaux, les sections 812 à 820 ont fondu le 9 avril ; Judith Armand et lui ont décidé de se taire.', 'Rien.')
  }
];

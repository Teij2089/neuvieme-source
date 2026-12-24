// Grandeur nature — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const GEND = 'GENDARMERIE NATIONALE — BRIGADE DE MERLEVENT';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport de la brigade de Merlevent', support: 'Rapport d’intervention',
    content: {
      org: GEND, ref: 'Découverte d’un corps — 4, rue du Puits', title: 'RAPPORT D’INTERVENTION',
      meta: [['Date', 'Samedi 22 janvier 2033, 8 h 30'], ['Rédactrice', 'Adjudante Ninon FAIVRE'], ['Lieu', 'Atelier de Mme AUBERTIN, 4, rue du Puits']],
      paras: [
        'À **23 h 41**, une voix appelle le 17. Elle ne dit pas son nom. À 23 h 52, nous sommes sur place.',
        'La porte de la rue est fermée, **au verrou, de l’intérieur**. Nous passons par la cour : le portail de la venelle est resté entrouvert, et la porte n’est pas fermée à clé. Il n’y a pas d’autre entrée.',
        'Blanche AUBERTIN, 79 ans, est au pied de sa maquette. Elle est morte. À côté d’elle, **un escabeau en aluminium, couché**. Tous les soirs, elle montait sur un escabeau pour faire tomber de la fausse neige sur le bourg.',
        'Rien n’est volé. Nous concluons à une chute. À son âge, on ne monte plus sur un escabeau.',
        'La commune démontera la maquette **aujourd’hui, à 17 h**, pour la sécurité du public. La demande du secrétariat de mairie est arrivée à 7 h 50.'
      ],
      note: 'Ajout à la main : « J’ai quand même relevé la place des figurines (A05). Je ne sais pas pourquoi. Elles avaient l’air de vouloir dire quelque chose. »',
      sign: 'N. Faivre'
    },
    clue: c1('Version officielle : Blanche Aubertin est tombée toute seule, d’un escabeau en aluminium. Une seule entrée possible : la porte de la cour.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Premier examen du médecin', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — PREMIER EXAMEN', ref: 'Merlevent, nuit du 21 au 22 janvier 2033', hand: true,
      fields: [
        ['Nom et prénom', 'AUBERTIN Blanche, née le 12/03/1953'],
        ['Médecin', 'Dr Hector Malzac, médecin légiste'],
        ['Heure de l’examen', '0 h 50, dans l’atelier (je suis monté avec le chasse-neige)'],
        ['Vêtements', 'Blouse, tablier, chaussons de feutre. Trois crayons dans le chignon.'],
        ['Poudre blanche', 'Partout sur elle. **Ce n’est pas de la neige : c’est du marbre en poudre.** Elle en faisait tomber sur la maquette avec un tamis.'],
        ['Blessure', 'Une seule. La tête a frappé le billot de pierre de la vieille presse.'],
        ['Heure du décès', 'Vers **23 h**. Mais une blessure comme celle-là ne tue pas d’un seul coup. L’heure de la chute, c’est une autre question.'],
        ['À revoir', 'Le bras gauche. Je n’aime pas du tout ce bras gauche. Je vous rappelle en vidéo.']
      ],
      sign: 'Dr H. Malzac', stamp: 'Médecine légale'
    },
    clue: c1('Mort vers 23 h, d’un coup à la tête contre le billot de la presse. La chute est plus ancienne que la mort.', 'Un coup porté avec un objet : elle est tombée sur la pierre.')
  },
  {
    id: 'A03', act: 1, profile: 'interrogatoire', duo: 'A', type: 'audio', title: 'L’appel de 23 h 41', support: 'Enregistrement du 17',
    content: {
      ref: 'Appel au 17 — vendredi 21 janvier 2033, 23 h 41 — durée : 31 secondes — numéro masqué',
      lines: [
        { sp: 'Opérateur', t: 'Gendarmerie, bonsoir.' },
        { sp: 'Une voix', t: 'L’atelier. Rue du Puits. Elle est tombée.' },
        { sp: 'Opérateur', t: 'Qui est tombé ? Elle respire ?' },
        { sp: 'Une voix', t: '… Non. Je lui ai mis mon manteau. Et puis je l’ai repris. Je ne sais pas pourquoi je l’ai repris.' },
        { sp: 'Opérateur', t: 'Restez avec moi. Votre nom ?' },
        { sp: 'Une voix', t: '**C’était un cadeau.**' },
        { sp: 'Opérateur', t: 'Pardon ? Allô ?' },
        { sp: 'Une voix', t: '[On raccroche. Juste avant, derrière la voix, on entend un petit bruit d’aquarium.]' }
      ],
      voices: { Opérateur: { pitch: 0.95, rate: 1.05 }, 'Une voix': { pitch: 1.35, rate: 0.95 } }
    },
    clue: c1('Quelqu’un a trouvé Blanche Aubertin avant 23 h 41, l’a couverte de son manteau, et n’ose pas donner son nom. Il ou elle parle d’un cadeau, près d’un aquarium.', 'Un agresseur : on ne couvre pas quelqu’un de son manteau pour lui faire du mal.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du vieux bourg', support: 'Plan dessiné par Blanche Aubertin',
    content: {
      ref: 'Merlevent — le vieux bourg. Dessin de B. Aubertin, cadastre', draw: 'plan',
      notes: ['La maquette suit ce plan au centimètre près, à l’échelle **1/50** : un mètre dans la rue, c’est deux centimètres sur la table.', 'L’atelier a deux portes : l’une sur la rue du Puits, l’autre sur une petite cour. On arrive dans la cour par une venelle, derrière les maisons. **Personne n’y passe, et aucune caméra ne la voit.**', 'La ferme des Essarts et le belvédère sont hors du plan. Beaucoup trop loin.'],
      table: { cols: ['Trajet, depuis la place de l’Église', 'Temps'], rows: [
        ['Église, mairie, café, pharmacie (rue du Puits)', '1 min'],
        ['Atelier, porte de la cour, par la venelle', '2 min'],
        ['École', '3 min'],
        ['Rue Basse', '3 min'],
        ['Cimetière', '4 min'],
        ['Ferme des Essarts', '15 min en voiture'],
        ['Belvédère', '25 min : 5 en voiture jusqu’à la barrière, puis 20 à pied']
      ] }
    },
    clue: c1('L’atelier a une entrée cachée, par la venelle et la cour. Le belvédère est à 25 minutes.', 'Rien seul.')
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'A', type: 'table', title: 'La place des figurines', support: 'Relevé de l’adjudante Faivre',
    content: {
      org: GEND, title: 'OÙ ÉTAIENT LES FIGURINES, SUR LA MAQUETTE — RELEVÉ DE 0 H 45',
      intro: 'Chaque habitant de Merlevent a sa figurine : trois centimètres, un visage, un numéro sous les pieds. Presque toutes étaient dans leur maison. Pas celles-ci.',
      cols: ['N°', 'Habitant', 'Où était sa figurine ?'],
      rows: [
        ['1', 'Fulbert Josse', 'Dans l’église, au pied du clocher'],
        ['3', 'Lambert Oudinot', 'Dans la rue du Puits, en train de marcher'],
        ['9', 'Geneviève Tournier', 'Au cimetière'],
        ['16', 'Aimé Chastain', 'Au belvédère'],
        ['21', 'Ernest Perrodin', 'Devant la vitrine de l’atelier'],
        ['24', 'Naïma Belhadj', 'À la ferme des Essarts'],
        ['25', 'Mina Belhadj, 7 ans', 'À sa fenêtre, toute seule'],
        ['31', 'Zélie Mercadier', 'À l’école'],
        ['—', 'Blanche Aubertin', '**Aucune figurine à son nom**']
      ],
      notes: ['D’après les voisins : « Elle met les gens là où ils sont. En vrai. On n’a jamais compris comment elle faisait. »', 'Elle les plaçait à 22 h. Et quand quelqu’un bougeait, elle le bougeait.']
    },
    clue: c1('Blanche Aubertin savait où étaient les gens, et elle le montrait sans rien dire. Cinq figurines ne sont pas du tout là où leur propriétaire prétend être.', 'Rien seul : à comparer avec A06.')
  },
  {
    id: 'A06', act: 1, profile: 'interrogatoire', duo: 'A', type: 'report', title: 'Ce qu’ils disent', support: 'Premières déclarations',
    content: {
      org: GEND, ref: 'Samedi 22 janvier, de 9 h à 11 h', title: '« OÙ ÉTIEZ-VOUS HIER SOIR, DE 22 H À 23 H 30 ? »',
      sections: [
        { h: 'Réponses recueillies par l’adjudante Faivre', table: { cols: ['Qui', 'Réponse', 'Pointure'], rows: [
          ['Geneviève Tournier, maire', '« Chez moi. Sur le budget. »', '38'],
          ['Lambert Oudinot, géomètre', '« Au lit à neuf heures et demie. Avec un livre. »', '42'],
          ['Zélie Mercadier, apprentie', '« Au café. Jusqu’à minuit. »', '38'],
          ['Fulbert Josse, sacristain', '« À l’église. Je remontais l’horloge. »', '41'],
          ['Aimé Chastain, secrétaire de mairie', '« Au belvédère, de 22 h 30 à 23 h 15. Pour la photo du soir. »', '43'],
          ['Naïma Belhadj, infirmière', '« À la maison, avec ma fille. »', '39'],
          ['Ernest Perrodin, menuisier retraité', '« Couché. Mes rhumatismes. »', '43']
        ] } },
        { h: 'Remarques', p: ['Je leur ai demandé leur pointure, à cause des traces dans la cour (A09). Mme la maire a trouvé la question indiscrète.', 'M. Oudinot n’a pas su me dire le titre de son livre.', 'M. Josse a rougi. À 76 ans, cela se voit bien.'] }
      ],
      sign: 'N. Faivre'
    },
    clue: c1('Sept réponses. Comparées aux figurines (A05), cinq sont fausses. Deux personnes seulement chaussent du 43 : Aimé Chastain et Ernest Perrodin.', 'Rien seul.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'photo', title: 'La photo du soir', support: 'Page Internet de la commune',
    content: {
      ref: 'Page de la commune de Merlevent — « La photo du soir », par Aimé Chastain',
      plates: [
        { img: 'photo-soir', alt: 'Le bourg de Merlevent, de nuit, vu d’en haut : toits blancs, lampadaires allumés, clocher sombre au milieu.', caption: '**Vendredi 21 janvier 2033, 22 h 52.** « Vue du belvédère. Bonne nuit, Merlevent. — A. C. » 412 personnes ont envoyé un cœur. Une seule a écrit : « Tiens, c’est joli, ce soir. On dirait un jouet. »' }
      ]
    },
    clue: c1('À 22 h 52, Aimé Chastain photographie le bourg « du belvédère ». C’est son alibi.', 'À vérifier : tout ce que l’image montre, détail par détail.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'photo', title: 'Les dessins de Mina', support: 'Témoignage dessiné',
    content: {
      ref: 'Mina BELHADJ, 7 ans — entendue avec sa mère, samedi, 10 h 20. Sa fenêtre est en face de la vitrine de l’atelier.',
      plates: [
        { draw: 'dessin', params: { v: 1 }, caption: '« C’est un géant. **Il s’est penché sur la ville, et l’église s’est éteinte.** Il n’a pas fait exprès, je crois. Il avait les bras comme ça. »' },
        { draw: 'dessin', params: { v: 2 }, caption: '« Après, il a posé une étoile sur la montagne. Une toute petite. **Elle a brillé une fois.** Moi, j’ai fait un vœu. »' },
        { draw: 'tablette', caption: 'La tablette de Mina. **Film lancé à 21 h 30. Durée : 1 h 08. Une pause de 3 minutes**, « pour les dents ». « Le géant est venu pile quand c’était écrit FIN. »' }
      ]
    },
    clue: c1('Une enfant a vu une grande silhouette se pencher sur « la ville », et l’église s’éteindre, à la fin de son film. Elle regardait la vitrine de l’atelier.', 'À vérifier : de quelle église parle-t-elle ? Et où était sa mère ?')
  },
  {
    id: 'A09', act: 1, profile: 'scientifique', duo: 'B', type: 'report', title: 'La neige dans la cour', support: 'Relevé de traces',
    content: {
      org: 'LABORATOIRE — P. DARGENT', ref: 'Cour de l’atelier — mesures prises à 0 h 20 par l’adjudante Faivre', title: 'LES TRACES DE PAS',
      sections: [
        { h: 'La neige de cette nuit-là', p: ['La station du col a tout noté. La neige commence à **22 h 05** et s’arrête à **23 h 20**. Pas de vent. Elle tombe toujours pareil : **2 millimètres toutes les 10 minutes**.', 'Quand on marche dedans, on la tasse. Ensuite, de la neige neuve retombe dans la trace. On mesure cette neige neuve, et l’on sait depuis combien de temps la personne est passée.'] },
        { h: 'Ce que nous avons mesuré', table: { cols: ['Trace', 'Pointure', 'Neige neuve dedans'], rows: [
          ['De la venelle vers la porte', '43', '**10 mm**'],
          ['De la porte vers la venelle', '43', '**4 mm**'],
          ['De la venelle vers la porte', '38', '**1 mm**'],
          ['De la porte vers la venelle', '38', '0 mm : il ne neigeait plus']
        ] } },
        { h: 'Un exemple', p: ['1 mm de neige neuve, c’est 5 minutes de neige. Il a cessé de neiger à 23 h 20. La personne qui chausse du 38 est donc arrivée à **23 h 15**. À vous.'] }
      ],
      sign: 'Perrine Dargent'
    },
    clue: c1('Deux personnes sont passées par la cour : l’une en 43 (10 mm : 22 h 30 ; 4 mm : 23 h 00), l’autre en 38 (23 h 15, puis après 23 h 20).', 'Toute personne qui ne chausse ni du 43 ni du 38.')
  },
  {
    id: 'A10', act: 1, profile: 'terrain', duo: 'A', type: 'press', title: 'La dernière maison est tombée', support: 'Coupure de presse',
    content: {
      masthead: 'L’Écho du Haut-Jura', date: 'Mardi 11 janvier 2033', issue: '1,40 €', kicker: 'MERLEVENT', headline: 'Rue Basse : la dernière maison est tombée',
      standfirst: 'Le 7 a été démoli hier matin. Du côté impair, il ne reste plus rien.',
      photo: { img: 'rue-basse', alt: 'La rue Basse sous la neige : des maisons d’un côté, un grand terrain vide de l’autre.', caption: 'Hier, 11 h. À la place du 7, un tas de pierres et une boîte aux lettres.' },
      byline: 'De notre correspondante, C. Vuez',
      paras: [
        'Cela a pris quarante minutes. **Ernest Perrodin, 68 ans, menuisier**, avait tout fait dans cette maison : l’escalier, les volets, les lits. Il a regardé la pelle mécanique en silence, debout dans la neige, avec sa porte sous le bras.',
        'Le terrain glissait. La commune a racheté six maisons, au prix décidé par le Fonds : **1 900 euros le mètre carré**. « C’est la même règle pour tout le monde », rappelle la maire, Geneviève Tournier.',
        'Dans la vitrine de la rue du Puits, pourtant, toute la rue Basse est encore debout. Au 7, il y a même de la lumière. Blanche Aubertin refuse d’y toucher. « J’enlèverai les maisons quand on m’aura expliqué », dit-elle. Expliqué quoi ? Elle n’a pas voulu le dire.'
      ],
      sidebar: { h: 'Dimanche 23 janvier, 11 h', paras: ['Blanche Aubertin invite les anciens de la rue Basse à l’atelier. Il y aura du gâteau. « Je rends les maisons », annonce-t-elle. On n’en saura pas plus.'] }
    },
    clue: c1('Le 7, rue Basse, est démoli depuis le 10 janvier. Il n’existe plus que sur la maquette. Dimanche, Blanche Aubertin devait « rendre les maisons ».', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'book', title: 'Le cahier de l’horloge', support: 'Cahier du sacristain',
    content: {
      title: 'CAHIER DE L’HORLOGE', edition: 'Église de Merlevent — tenu par Fulbert Josse depuis 1993',
      intro: '« Une ligne par soir. Quarante ans de lignes. Il ne se passe presque rien, et c’est très bien. »',
      cols: ['Date', 'Ce que j’ai noté'],
      rows: [
        ['Dimanche 2 janvier', 'L’horloge avance de **4 minutes**. Je ne la corrige pas. Ainsi, tout le monde arrive à l’heure à la messe.'],
        ['Tous les soirs, 22 h', 'J’éteins et je rallume l’église, deux fois. C’est pour dire bonsoir. **La petite répond toujours.**'],
        ['Tous les soirs, minuit', 'J’éteins pour la nuit. **Avant minuit, l’église reste allumée.** Même s’il n’y a personne pour la voir.'],
        ['Vendredi 21 janvier, 22 h', 'Deux clins. La petite a répondu. Il va neiger, le coq a tourné.'],
        ['Vendredi 21 janvier, minuit', 'Deux clins, pour voir. **La petite n’a pas répondu.**']
      ],
      footer: '« La petite », c’est l’église de la maquette. Son horloge est reliée à la mienne par un fil, sous la rue. **Elle marque toujours la même heure que la grande, à la minute près.** Quand la grande avance, la petite avance aussi. F. J.'
    },
    clue: c1('La grande horloge avance de 4 minutes, et la petite la suit. La vraie église reste allumée jusqu’à minuit.', 'Une panne de la grande église, vendredi soir.')
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'audio', title: 'Écoute n° 1 — le café', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 1 — samedi 22 janvier 2033, 11 h 32 — du 06 39 98 21 68 (E. Perrodin) vers le 03 53 01 50 21 (Chez Josiane)',
      lines: [
        { sp: 'Ernest Perrodin', t: 'C’est moi. Ils m’ont demandé où j’étais.' },
        { sp: 'Josiane', t: 'Et tu as dit quoi ?' },
        { sp: 'Ernest Perrodin', t: 'Couché.' },
        { sp: 'Josiane', t: 'Ernest. Tu as bu trois tisanes chez moi. Jusqu’à minuit.' },
        { sp: 'Ernest Perrodin', t: 'Et avant ? Je ne pouvais pas leur dire que j’étais devant la vitrine. Un homme de mon âge, le nez contre la vitre, tous les soirs.' },
        { sp: 'Josiane', t: 'Alors tu l’as vue, toi. Hier.' },
        { sp: 'Ernest Perrodin', t: '**À dix heures vingt, elle montait sur son vieil escabeau, celui en bois. Je le connais, c’est moi qui l’ai fait.** L’autre, en ferraille, elle ne s’en servait jamais. Elle disait qu’il était froid.' },
        { sp: 'Josiane', t: '… Mets ton écharpe, Ernest.' }
      ],
      voices: { 'Ernest Perrodin': { pitch: 0.72, rate: 0.92 }, Josiane: { pitch: 1.05, rate: 1.04 } }
    },
    clue: c1('À 22 h 20, Blanche Aubertin monte sur l’escabeau de bois. Or on l’a trouvée à côté d’un escabeau en aluminium (A01). Quelqu’un a changé l’escabeau.', 'L’accident tel que le raconte A01.')
  },
  {
    id: 'A13', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'letter', title: 'Le journal du soir', support: 'Dernière page du cahier de Blanche Aubertin',
    content: {
      ref: 'Cahier trouvé près du poêle — page du vendredi 21 janvier 2033',
      lines: [
        'Vendredi. On annonce de la vraie neige. J’ai sorti mon tamis.',
        '22 h. J’ai fait le soir. Fulbert a cligné deux fois. J’ai répondu.',
        'Tout le monde est à sa place. Personne n’est là où il dit, mais tout le monde est à sa place.',
        'Je neige toujours dans le même ordre : d’abord la montagne, ensuite l’église, et la rue Basse en dernier. Du haut vers le bas, comme la vraie.',
        'La petite d’en face regarde son film. J’ai tourné ma lampe vers sa fenêtre. Elle croit que je l’oublie allumée.',
        '**L’église fait 48 centimètres.** C’est la plus haute. Quand je me penche au-dessus des toits, je dois avoir l’air d’un géant. J’essaie de me pencher doucement.',
        '**Le belvédère est beaucoup trop près.** Je m’en excuse auprès de lui, chaque soir. C’était cela, ou percer le mur.'
      ]
    },
    clue: c1('Pour qui regarde la vitrine, celui qui se penche sur la maquette est un géant. La petite église mesure 48 cm. Sur la table, le belvédère n’est pas à la bonne distance.', 'Rien seul.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La petite église', support: 'Photos du technicien',
    content: {
      ref: 'Église de la maquette — photos prises à 1 h 10',
      plates: [
        { img: 'eglise-1', alt: 'Le clocher de la petite église, éteint. Son horloge marque onze heures moins le quart.', caption: 'La petite église est éteinte. Son horloge est arrêtée. **Elle marque 22 h 45.**' },
        { img: 'eglise-2', alt: 'Un fil arraché, au bord de la maquette, dans la fausse neige.', caption: 'Au bord de la table, le fil est arraché. Un seul fil pour la lampe et pour l’horloge : **quand il casse, tout s’arrête au même instant.** Quelqu’un s’y est accroché en tombant.' }
      ]
    },
    clue: c1('La petite église s’est éteinte et arrêtée à l’instant de la chute. Elle marque 22 h 45 : à corriger, car elle suit la grande horloge (A11).', 'Une panne ordinaire : le fil a été arraché.')
  }
];

// Un quart de tour — enveloppe 1 : quatorze pièces.
const E1 = { where: 'Enveloppe 1.', unlockedBy: 'Disponible dès le début.' };

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport du gendarme Prigent', support: 'Rapport de constatation',
    content: {
      org: 'GENDARMERIE MARITIME — DUNKERQUE', ref: 'Découverte d’un corps — plateforme Alcyon, mer du Nord', title: 'RAPPORT DE CONSTATATION',
      meta: [['Date', 'Vendredi 9 décembre 2033, 2 h 50'], ['Rédacteur', 'Maréchal des logis Tugdual PRIGENT, seul à bord'], ['Lieu', 'Plateforme Alcyon, face nord']],
      paras: [
        'L’hélicoptère m’a déposé à **1 h 40**, et il est reparti avec le corps. À 2 h, l’hélisurface a fermé, à cause du vent. Pas d’autre vol **avant 8 h**.',
        'Abel KERMAREC, 63 ans, rondier de nuit, a été trouvé à **23 h 50** par la cheffe de plateforme et le grutier. Il était sur le pont inférieur, côté nord, face contre terre. Ciré jaune, pas de casque.',
        'Son casque est accroché plus haut, à la **lisse jaune du pont principal**, lampe éteinte (A14). La Compagnie en déduit qu’il s’est penché là, après sa ronde, et qu’il est tombé.',
        'Hauteurs au-dessus de la mer, relevées sur les échelles : pont inférieur, **12 m** ; coursive, **23 m** ; pont principal, **31 m**.',
        'Mme HAUGEN, cuisinière norvégienne, répète : « Il a manqué le sol. » J’ai corrigé en : « Il a raté une marche. »'
      ],
      note: 'Ajout à la main : « Je signale que j’ai le vertige. J’ai fait tout le constat à plat ventre. Les mesures sont justes. L’écriture, un peu moins. »', sign: 'T. Prigent'
    },
    clue: { proves: 'Version officielle : une chute du pont principal, après la ronde. Mais les hauteurs permettent de vérifier : 19 mètres depuis le pont principal, 11 mètres depuis la coursive.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Premier examen du médecin', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — PREMIER EXAMEN', ref: 'Dunkerque, nuit du 8 au 9 décembre 2033', hand: true,
      fields: [
        ['Nom et prénom', 'KERMAREC Abel, né le 02/02/1970'], ['Médecin', 'Dr Hector Malzac, médecin légiste'], ['Heure de l’examen', '2 h 55, à Dunkerque. Il est arrivé par l’hélicoptère, moi à vélo.'],
        ['Heure du décès', 'Entre **22 h 15** et **23 h 30**. Il a fait trop froid pour que je dise mieux. La minute, ce sera à vous.'],
        ['Cause', 'Une chute, de très haut. Il est mort en touchant le pont. Il n’a pas eu le temps d’avoir mal.'],
        ['Main droite', 'Quatre doigts entaillés, au même endroit, d’un trait bien droit. Sous les ongles : **de la peinture verte, encore molle**.'],
        ['Jambe gauche', 'Une **genouillère articulée**, cachée sous le pantalon. Personne ne m’en a parlé.'],
        ['Chaussure droite', 'Un morceau de métal vissé sous la semelle. Je vous l’envoie. En trente ans, je n’ai jamais vu cela.'],
        ['À revoir', 'Cette main, et ce genou. Je vous rappelle en vidéo.']
      ],
      sign: 'Dr H. Malzac', stamp: 'Médecine légale'
    },
    clue: { proves: 'En tombant, il s’est rattrapé à une arête droite, peinte en vert le jour même. La lisse du pont principal est jaune. Et son genou gauche était déjà blessé.', excludes: 'Une chute depuis la lisse jaune du pont principal.', ...E1 }
  },
  {
    id: 'A03', act: 1, profile: 'interrogatoire', duo: 'A', type: 'audio', title: 'L’appel de « La Sterne »', support: 'Enregistrement du canal 16',
    content: {
      ref: 'Canal 16 — jeudi 8 décembre 2033, 23 h 31 — navire de garde « La Sterne » vers plateforme Alcyon',
      lines: [
        { sp: 'Capitaine Marzin', t: 'Alcyon, Alcyon, ici « La Sterne ». Bonsoir, Katell. Vous avez perdu un ciré ?' },
        { sp: 'Katell Abalain', t: 'Ici Alcyon. Répétez, « La Sterne » ?' },
        { sp: 'Capitaine Marzin', t: 'Sur votre pont inférieur, côté nord. Quelque chose de **jaune**. Les vagues passent dessus, et cela ne bouge pas.' },
        { sp: 'Katell Abalain', t: '… Ne coupez pas. J’appelle la cheffe.' },
        { sp: 'Capitaine Marzin', t: 'Et puisque je vous tiens : votre côté nord fait des siennes, ce soir. **Toute une rangée de lampes s’est éteinte, deux fois.** Une fois vers dix heures moins dix, une fois vers onze heures moins dix.' },
        { sp: 'Katell Abalain', t: 'Je n’ai rien vu.' },
        { sp: 'Capitaine Marzin', t: 'Moi, je ne vois que ça. La nuit, une plateforme, c’est un sapin de Noël. On remarque tout de suite quand il manque une guirlande.' }
      ],
      voices: { 'Capitaine Marzin': { pitch: 0.74, rate: 0.92 }, 'Katell Abalain': { pitch: 1.12, rate: 1.03 } }
    },
    clue: { proves: 'Les lampes de la coursive nord se sont éteintes deux fois dans la soirée. À 23 h 31, le corps est déjà sur le pont inférieur.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'La coursive, vue de dessus', support: 'Affiche de l’escalier A',
    content: {
      ref: 'Plateforme Alcyon — la coursive. Affiche de l’escalier A', draw: 'plan',
      notes: [
        'La coursive fait tout le tour, sous le pont principal : **144 plaques** d’un mètre, trente-six par côté. Le numéro est peint **dessous**. Quand on marche dessus, on ne le voit pas.',
        'Côté nord : plaques **1 à 36**. Côté est : 37 à 72. Côté sud : 73 à 108. Côté ouest : 109 à 144.',
        'Les rambardes de la coursive sont **vertes**. La lisse du pont principal est **jaune**. C’est pour savoir où l’on est, les jours de brouillard.'
      ],
      table: { cols: ['Borne de ronde', 'Où'], rows: [['Borne 1', 'Coin nord-ouest, au pied de l’escalier A'], ['Borne 2', 'Coin nord-est'], ['Borne 3', 'Coin sud-est, au pied de l’escalier B'], ['Borne 4', 'Coin sud-ouest']] }
    },
    clue: { proves: 'Le côté nord va de la borne 1 à la borne 2. Un rondier qui quitte la borne 1 par le nord doit arriver à la borne 2. Et ce qui est vert, c’est la coursive.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'A', type: 'table', title: 'Le badge d’Abel', support: 'Relevé des bornes de ronde',
    content: {
      org: 'PLATEFORME ALCYON — BORNES DE RONDE', title: 'BADGE N° 8 — A. KERMAREC, RONDIER', intro: 'Le rondier passe son badge devant quatre bornes. Voici une ronde d’avant, et celle de jeudi soir.',
      cols: ['Passage', 'Jeudi 8 septembre', 'Jeudi 8 décembre'],
      rows: [['1er', '22 h 30 — **borne 1**', '22 h 30 — **borne 1**'], ['2e', '22 h 52 — **borne 2**', '22 h 41 — **borne 4**'], ['3e', '23 h 03 — **borne 3**', '22 h 53 — **borne 3**'], ['4e', '23 h 14 — **borne 4**', '23 h 05 — **borne 2**']],
      notes: ['De chaque côté, on vérifie les lampes et les vannes : une dizaine de minutes. Du côté nord, il faut aussi relever douze manomètres : le double.', 'La ronde tourne dans l’autre sens depuis le lundi 17 octobre. Personne n’a rien demandé.', 'À 23 h 05, jeudi, la machine a écrit : « Ronde complète. Bonne nuit, Abel. »']
    },
    clue: { proves: 'Depuis octobre, le badge fait la ronde à l’envers, et plus vite. Abel Kermarec partait vers le nord ; son badge, lui, partait vers l’ouest.', excludes: 'Célian Ferracci de l’atelier, à 22 h 52 : c’est lui qui badge la borne 3 à 22 h 53.', ...E1 }
  },
  {
    id: 'A06', act: 1, profile: 'interrogatoire', duo: 'A', type: 'report', title: 'Ce qu’ils ont entendu', support: 'Premières déclarations',
    content: {
      org: 'GENDARMERIE MARITIME — DUNKERQUE', ref: 'Vendredi 9 décembre, de 2 h à 3 h, au réfectoire', title: '« OÙ ÉTIEZ-VOUS, HIER SOIR, DE 22 H 30 À 23 H 30 ? »',
      sections: [
        { h: 'Réponses recueillies par le gendarme Prigent', table: { cols: ['Qui', 'Où ?', 'Les notes d’Abel ?'], rows: [
          ['Hermance Ryckewaert, cheffe', '« Couchée à 22 h 30. »', '« Deux. Le vent a dû manger la troisième. »'],
          ['Blaise Deswarte, électricien', '« Dans mon lit. »', '« **Les trois.** Do, mi, sol. Après, j’ai dormi. »'],
          ['Oumou Cissé, infirmière', '« À l’infirmerie, seule. Je comptais des pansements. »', '« Deux, je crois. »'],
          ['Mirko Lazarevic, grutier', '« Dans ma cabine, avec un livre. »', '« Rien. Trop de vent. »'],
          ['Dagny Haugen, cuisinière', '« À la cuisine, avec un gâteau. »', '« Il a manqué le sol. »'],
          ['Katell Abalain, radio', '« À la radio, sans bouger. »', '« J’avais le casque sur les oreilles. »'],
          ['Célian Ferracci, peintre', '« J’ai repeint la rambarde nord jusqu’à 21 h 40, puis la douche. À 23 h 05, j’ai croisé Abel à la borne 2. Il m’a dit bonne nuit. »', '« J’étais sous la douche. »']
        ] } },
        { h: 'Remarques', p: [
          'Chaque soir, à la même heure, M. KERMAREC tapait du pied sur trois plaques du côté nord. Tout le bord l’entend, **par le métal**. Ils appellent cela « les notes d’Abel ».',
          'Tous s’étaient donné rendez-vous au réfectoire à 23 h 15, pour attendre minuit. Ceux qui dormaient avaient mis un réveil.',
          'M. FERRACCI a repeint la rambarde **au-dessus des plaques 16, 17 et 18**. La peinture est encore fraîche. J’en ai plein la manche.',
          'M. LAZAREVIC a des miettes plein les poches. Il dit que c’est pour plus tard.',
          'M. DESWARTE n’est pas descendu avec les autres, quand on a trouvé le corps. Personne n’a eu l’air surpris.'
        ] }
      ],
      sign: 'T. Prigent'
    },
    clue: { proves: 'Trois personnes n’ont entendu que deux notes. Une seule en a entendu trois : Blaise Deswarte. La peinture verte fraîche est au nord, plaques 16 à 18.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'photo', title: 'La photo de 23 h 24', support: 'Page Internet de la plateforme',
    content: {
      ref: 'Page de l’Alcyon — photo publiée par Katell Abalain',
      plates: [{ img: 'photo-groupe', alt: 'Dans un réfectoire éclairé au néon, cinq personnes devant un compteur mural qui affiche 1999. Sur la table, un gâteau très sombre.', caption: '**Jeudi 8 décembre 2033, 23 h 24.** « Plus que 36 minutes avant les 2 000 ! Il manque Abel, qui dort déjà, et Mirko, qui arrive. Ne regardez pas le gâteau. » Aucun commentaire. Le gâteau est noir d’un côté.' }]
    },
    clue: { proves: 'À 23 h 24, le compteur affiche 1 999. Mirko Lazarevic n’est pas là. Le gâteau a brûlé.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Le gâteau de Dagny Haugen', support: 'Procès-verbal d’audition',
    content: {
      org: 'GENDARMERIE MARITIME — DUNKERQUE', ref: 'Audition — cuisine de l’Alcyon, 3 h 10', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Personne entendue', 'Dagny HAUGEN, 61 ans, cuisinière'], ['Par', 'Maréchal des logis PRIGENT']],
      paras: [
        '— Que faisiez-vous, hier soir ?',
        '« Un gâteau, pour les deux mille jours. À **22 h 05**, je le mets au four. Il lui faut **42 minutes**. Je n’ai pas de montre. Je n’en ai pas besoin : tous les soirs, je sors mon plat **quand Abel joue le sol**. »',
        '— Et hier ?',
        '« Hier, il joue le do. Il joue le mi. J’ai mes gants, j’ai ouvert le four. J’attends. **Il a manqué le sol.** »',
        '— Vous voulez dire qu’il est tombé.',
        '« Je veux dire ce que je dis. J’ai attendu, et le gâteau a brûlé. »'
      ],
      note: 'Ajout à la main : « Ce n’était pas une faute de français. Le sol, c’est une note. J’ai corrigé ma correction. »', sign: 'T. Prigent'
    },
    clue: { proves: 'Le gâteau devait sortir du four à la troisième note, 42 minutes après 22 h 05. La troisième note n’est jamais venue.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A09', act: 1, profile: 'scientifique', duo: 'B', type: 'report', title: 'Ce que le métal a entendu', support: 'Relevé du capteur n° 3',
    content: {
      org: 'SEPTENTRION ÉNERGIES — SURVEILLANCE DE LA STRUCTURE', ref: 'Capteur n° 3, collé au pied nord-ouest — jeudi 8 décembre 2033', title: 'TROIS CHOCS',
      sections: [
        { h: 'Le capteur', p: ['Il note tout ce qui frappe la plateforme. **Il ne sait pas où.** Il sait quand, et avec quelle force. Il compte les heures **en temps universel**, comme les satellites.'] },
        { h: 'Dans la soirée', table: { cols: ['Heure du capteur', 'Choc', 'Force'], rows: [['**21:47:12,0**', 'n° 1', 'faible : un métal qui bascule'], ['**21:47:13,5**', 'n° 2', 'très fort'], ['21:47:13,9', 'n° 3', 'sec : un métal qui rebondit, et puis plus rien']] } },
        { h: 'Combien de temps dure une chute ?', table: { cols: ['Hauteur', 'Durée'], rows: [['5 m', '1,0 s'], ['8 m', '1,3 s'], ['11 m', '1,5 s'], ['15 m', '1,7 s'], ['19 m', '2,0 s'], ['26 m', '2,3 s']] } }
      ],
      sign: 'P. Dargent, laboratoire'
    },
    clue: { proves: 'Entre le départ (choc n° 1) et l’arrivée (choc n° 2), il s’écoule une seconde et demie : onze mètres. L’heure est donnée en temps universel.', excludes: 'Une chute du pont principal, qui aurait duré deux secondes.', ...E1 }
  },
  {
    id: 'A10', act: 1, profile: 'terrain', duo: 'A', type: 'press', title: 'Deux mille jours sans accident', support: 'Coupure de presse',
    content: {
      masthead: 'La Voix des Dunes', date: 'Mercredi 7 décembre 2033', issue: '1,50 €', kicker: 'MER DU NORD', headline: 'Jeudi à minuit, l’Alcyon fêtera deux mille jours sans accident',
      standfirst: 'Un record. À la clé : cinq ans de travail de plus, pour soixante-deux personnes.',
      photo: { img: 'alcyon-jour', alt: 'La plateforme Alcyon, vue de la mer, de jour : quatre pieds de métal, un derrick, une grue, une hélisurface.', caption: 'L’Alcyon, en service depuis 1994.' },
      byline: 'Par S. Vanhove',
      paras: [
        'Dans le réfectoire, il y a un compteur. Quelqu’un le tourne à la main, chaque nuit, à minuit. Jeudi, il passera de 1 999 à 2 000. **Septentrion Énergies l’a promis : à deux mille jours, la plateforme gagne cinq ans.** « On n’y touche qu’avec les yeux », dit la cheffe, Hermance Ryckewaert.',
        'Le dernier accident date du **dimanche 18 juin 2028**. Une plaque de la coursive avait cédé sous un électricien, Blaise Deswarte. Il était resté pendu dans le vide, au bout de sa sangle, pendant quarante et une minutes. Le rondier, Abel Kermarec, l’avait gardé éveillé. « Il tapait du pied, au-dessus de ma tête. Je n’ai jamais autant aimé le bruit. »',
        'Devenu délégué du personnel, c’est lui qui a négocié les cinq ans. « Deux mille jours, ce n’est pas un chiffre. C’est soixante-deux maisons. »'
      ],
      sidebar: { h: 'Et si quelqu’un se blesse ?', paras: ['Le compteur repart de zéro. Il faut pour cela une petite clé, que garde la cheffe. « Elle n’a pas servi depuis cinq ans. J’espère qu’elle est rouillée. »'] }
    },
    clue: { proves: 'Ce que vaut le compteur : cinq ans et soixante-deux emplois. Un accident du travail le remet à zéro, avec une petite clé.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A11', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'book', title: 'Le cahier de la radio', support: 'Cahier de Katell Abalain',
    content: {
      title: 'CAHIER DE LA RADIO', edition: 'Plateforme Alcyon — jeudi 8 décembre 2033 — tenu par Katell Abalain', intro: '« Une ligne tous les quarts d’heure. Toutes les heures sont à l’heure du bord. »',
      cols: ['Heure du bord', 'Ce que j’ai noté'],
      rows: [
        ['21 h 45', 'Rafale à 55 nœuds. Grue interdite. Hélisurface : fermeture prévue à 2 h.'],
        ['22 h 00', 'Rappel pour la relève, qui se trompe toujours : les capteurs comptent en temps universel. **En décembre, il faut ajouter une heure** pour avoir l’heure du bord.'],
        ['22 h 15', 'Rien.'], ['22 h 30', 'Bulletin météo envoyé aux bateaux.'],
        ['23 h 10', '**Alarme « choc » : arrêtée.** Rien à signaler.'],
        ['23 h 31', '« La Sterne » voit quelque chose de jaune sur le pont inférieur. J’appelle la cheffe.'], ['23 h 50', 'Abel.']
      ],
      footer: 'Au crayon, dans la marge : « Une ligne tous les quarts d’heure. Et entre 22 h 30 et 23 h 10 ? T. P. »'
    },
    clue: { proves: 'Heure du bord = temps universel + 1 heure. Entre 22 h 30 et 23 h 10, personne n’écrit dans le cahier de la radio : une alarme a sonné dans une pièce vide.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'audio', title: 'Écoute n° 1 — le peintre', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 1 — vendredi 9 décembre 2033, 3 h 40 — du 06 39 98 71 23 (C. Ferracci) vers le 04 65 71 20 14 (A. Ferracci, Bastia)',
      lines: [
        { sp: 'Célian Ferracci', t: 'Ange ? Je te réveille. … Abel est mort.' },
        { sp: 'Ange Ferracci', t: 'Ton vieux danseur ? Comment ?' },
        { sp: 'Célian Ferracci', t: 'Il est tombé. Après la ronde, ils disent. Ils m’ont demandé si je l’avais vu.' },
        { sp: 'Ange Ferracci', t: 'Et tu l’as vu ?' },
        { sp: 'Célian Ferracci', t: 'J’ai dit oui. À la borne 2. J’ai dit qu’il m’avait dit bonne nuit.' },
        { sp: 'Ange Ferracci', t: 'Célian. Tu l’as vu, ou tu ne l’as pas vu ?' },
        { sp: 'Célian Ferracci', t: '**J’ai fait mes trois quarts, comme d’habitude. Quand je suis arrivé au bout, son tabouret était vide.**' },
        { sp: 'Ange Ferracci', t: 'Tes trois quarts de quoi ?' },
        { sp: 'Célian Ferracci', t: '… De rien. Dors.' }
      ],
      voices: { 'Célian Ferracci': { pitch: 1.12, rate: 1.06 }, 'Ange Ferracci': { pitch: 0.82, rate: 0.96 } }
    },
    clue: { proves: 'Célian Ferracci a menti : à 23 h 05, il n’a pas vu Abel Kermarec. Et chaque soir, il fait « ses trois quarts » de quelque chose.', excludes: 'Le témoignage qui faisait vivre Abel Kermarec jusqu’à 23 h 05.', ...E1 }
  },
  {
    id: 'A13', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'letter', title: 'Mode d’emploi d’une nuit', support: 'Affiche du réfectoire, écrite par Abel Kermarec',
    content: {
      ref: 'Pour les nouveaux. Affiché au réfectoire depuis 2028, à côté du compteur',
      lines: [
        '« Le bruit sourd, c’est la mer. Le bruit aigu, c’est le vent. Le bruit régulier, c’est Mirko qui ronfle.',
        'Et puis il y a trois notes. Toujours du côté nord, toujours à la même heure, toujours dans le même ordre.',
        '**La plaque 13 fait do. La plaque 15 fait mi. La plaque 17 fait sol.** Je n’y suis pour rien, c’est le métal. Moi, je ne fournis que le pied.',
        'Quand vous avez entendu le sol, c’est que la ronde passe, que tout va bien, et que vous pouvez dormir.',
        '**Si un soir vous ne l’entendez pas, levez-vous.**',
        'Abel »'
      ]
    },
    clue: { proves: 'Chaque note a sa plaque : 13 pour le do, 15 pour le mi, 17 pour le sol.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le casque et la lisse', support: 'Photos du gendarme Prigent',
    content: {
      ref: 'Pont principal, côté nord — vendredi 9 décembre, 2 h 20',
      plates: [
        { img: 'casque-lisse', alt: 'Un casque jaune accroché par sa sangle à une rambarde jaune blanchie par le sel, au-dessus de la mer noire.', caption: 'Le casque est accroché **du côté de la mer**. Sa lampe est éteinte. La lisse est couverte d’une croûte de sel, comme du givre. **Pas une trace de main, à trois mètres à la ronde.**' },
        { img: 'casque-sangle', alt: 'La sangle du casque, en gros plan : un pli usé, avec un peu de peinture verte.', caption: 'La sangle est usée en un seul point, par un crochet, tous les jours le même. Dans le pli, un peu de peinture **verte**. La lisse, elle, est jaune.' }
      ]
    },
    clue: { proves: 'Personne ne s’est appuyé à cette lisse. Ce casque a l’habitude d’être accroché ailleurs, à quelque chose de vert : sur la coursive.', excludes: 'L’homme qui se penche pour regarder la mer.', ...E1 }
  }
];

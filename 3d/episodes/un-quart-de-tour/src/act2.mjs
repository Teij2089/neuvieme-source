// Un quart de tour — enveloppe 2 : quatorze pièces.
const E2 = { where: 'Enveloppe 2.', unlockedBy: 'Énigme « L’heure de la chute » (fin de l’acte I).' };

export default [
  {
    id: 'B01', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'audio', title: 'Écoute n° 2 — la cheffe', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 2 — vendredi 9 décembre 2033, 4 h 25 — du 06 39 98 70 57 (H. Ryckewaert) vers le 01 99 00 44 10 (E. Delobel, siège)',
      lines: [
        { sp: 'Edgar Delobel', t: 'Hermance. Dites-moi que le compteur n’a pas bougé.' },
        { sp: 'Hermance Ryckewaert', t: 'Un homme est mort, monsieur Delobel. Il s’appelait Abel.' },
        { sp: 'Edgar Delobel', t: 'C’est affreux. … Il avait fini sa ronde ?' },
        { sp: 'Hermance Ryckewaert', t: 'À 23 h 05. C’est ce que dit la machine.' },
        { sp: 'Edgar Delobel', t: 'Alors c’est un accident privé. On reste à deux mille. C’est mieux pour tout le monde.' },
        { sp: 'Hermance Ryckewaert', t: '**Pour qui ? Vous avez signé la fermeture le 30 novembre. Deux mille ou pas. Et moi, je les regarde fêter un chiffre.**' },
        { sp: 'Edgar Delobel', t: 'Vous ne leur avez rien dit, j’espère ?' },
        { sp: 'Hermance Ryckewaert', t: 'Vous me l’avez interdit pendant quarante minutes, hier soir. C’est la chose dont j’ai le plus honte cette nuit. Non. La deuxième.' }
      ],
      voices: { 'Edgar Delobel': { pitch: 0.95, rate: 1.05 }, 'Hermance Ryckewaert': { pitch: 0.86, rate: 0.94 } }
    },
    clue: { proves: 'La fermeture de l’Alcyon est signée depuis le 30 novembre : le compteur ne sauve plus rien. Et jeudi soir, Hermance Ryckewaert ne dormait pas : elle parlait au siège.', excludes: 'Hermance Ryckewaert : elle savait que les 2 000 jours ne servaient à rien.', ...E2 }
  },
  {
    id: 'B02', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Rapport d’autopsie', support: 'Rapport du médecin légiste',
    content: {
      org: 'INSTITUT MÉDICO-LÉGAL DE DUNKERQUE', ref: 'Vendredi 9 décembre 2033, 5 h', title: 'ABEL KERMAREC, 63 ANS',
      sections: [
        { h: 'La main droite', p: ['Quatre doigts ont frappé, au passage, une arête en acier : **le cadre d’une plaque de coursive**. Peinture verte, posée dans la soirée. Il a essayé de se rattraper. Rien n’aurait pu le retenir.'] },
        { h: 'Le genou gauche', p: ['Deux ligaments rompus, **il y a huit semaines environ**. Autour de la cuisse, une marque presque effacée, en forme de cadre. **Cette jambe est déjà passée au travers de quelque chose.**', 'Avec un genou pareil, on ne fait pas tout le tour de la coursive. On fait un côté, et on s’assied.'] },
        { h: 'La mort', p: ['Immédiate, à l’arrivée. Personne, à bord, n’aurait pu le sauver. **Si quelqu’un se pose la question, dites-le-lui de ma part.**'] }
      ],
      sign: 'Dr H. Malzac'
    },
    clue: { proves: 'Il est tombé d’une plaque de la coursive, au nord, là où la peinture était fraîche. Et il avait déjà eu un accident, huit semaines plus tôt, que personne n’a déclaré.', excludes: 'Une chute du pont principal.', ...E2 }
  },
  {
    id: 'B03', act: 2, profile: 'scientifique', duo: 'B', type: 'table', title: 'La fausse note', support: 'Mesure du laboratoire',
    content: {
      org: 'LABORATOIRE — SON', title: 'TROIS PLAQUES, TROIS NOTES', intro: 'À 5 h 05, le gendarme Prigent a tapé du talon sur les plaques 13, 15 et 17. Il était couché, il avait tendu la jambe, et il chantait pour se donner du courage. Nous avons enlevé la chanson.',
      cols: ['Plaque', 'Note', 'Ce qu’il faudrait', 'Ce qu’on mesure'],
      rows: [['13', 'do', '262 Hz', '262 Hz'], ['15', 'mi', '330 Hz', '330 Hz'], ['17', 'sol', '392 Hz', '**370 Hz**']],
      notes: ['370 Hz, ce n’est pas un sol. C’est un fa dièse, un peu plus bas.', 'Une plaque de métal ne change pas de note en une nuit. **Celle qui est posée là n’a jamais été la plaque 17.**']
    },
    clue: { proves: 'La plaque qui se trouve à la place de la 17 n’est pas la bonne : elle ne fait pas la bonne note.', excludes: 'L’idée que rien n’a bougé sur la coursive.', ...E2 }
  },
  {
    id: 'B04', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'book', title: 'Le registre des plaques', support: 'Registre de l’entretien',
    content: {
      title: 'REGISTRE DES PLAQUES', edition: 'Plateforme Alcyon — entretien', intro: 'Cent soixante plaques, toutes pareilles : un mètre sur un mètre, vingt-six kilos, quatre attaches. Le numéro est peint dessous.',
      cols: ['Numéros', 'Où', 'Dernier contrôle'],
      rows: [['1 à 36', 'Coursive nord', 'Rouille, sel. Attaches à changer.'], ['37 à 72', 'Coursive est', 'Rouille, sel'], ['73 à 108', 'Coursive sud', 'Rouille, sel'], ['109 à 144', 'Coursive ouest', 'Rouille, sel'], ['**145 à 160**', '**Plancher de l’atelier de bord**', 'Sèches. Pas de rouille.']],
      footer: 'Rappel. Une plaque repose sur deux poutres, par deux côtés seulement. **Tournée d’un quart de tour, elle entre quand même dans son cadre, elle a l’air en place, et elle ne porte plus rien.** Toujours vérifier le sens des barres.'
    },
    clue: { proves: 'Une plaque tournée d’un quart de tour ne tient plus personne. Et les plaques sans rouille viennent toutes du même endroit : l’atelier de bord, numéros 145 à 160.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B05', act: 2, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'invoice', title: 'Quarante attaches', support: 'Bon de livraison et vérification',
    content: {
      company: 'Quincaillerie marine Lestienne', addr: ['Quai aux Harengs, Dunkerque', 'Tél. 03 53 01 64 40'], title: 'BON DE LIVRAISON', client: 'Plateforme Alcyon, à M. A. Kermarec',
      lines: [['Attaches de plaque, acier inoxydable, la boîte de 40', '212,00'], ['Transport par hélicoptère', '48,00']], total: '260,00',
      notes: ['Commande du dimanche 4 décembre 2033 : « Une attache a cassé sous le petit, plaque 22. Je veux toutes les changer avant Noël. A. K. »', 'Livré à bord le mercredi 7 décembre, dans l’atelier.'],
      check: { title: 'Compté par le gendarme Prigent, vendredi, 5 h 20', cols: ['La boîte', 'Attaches'], rows: [['Livrées mercredi', '40'], ['Restantes, dans l’atelier', '**36**'], ['Posées sur la coursive, d’après l’équipage', '« Aucune. On devait commencer lundi. »']] }
    },
    clue: { proves: 'Il manque quatre attaches neuves. Une plaque en demande quatre.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B06', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'La photo de la grive', support: 'Téléphone de Mirko Lazarevic',
    content: {
      ref: 'Envoyée par Mirko Lazarevic à sa fille Jelena, 9 ans — jeudi 8 décembre 2033',
      plates: [{ img: 'photo-grive', alt: 'Une petite grive posée sur un bonnet vert, contre une vitre mouillée. Derrière elle, tout en bas, la plateforme éclairée ; un seul côté est dans le noir.', caption: '**22 h 55.** « Elle a mangé trois miettes. Dors, ma puce. Papa. » Réponse, à 22 h 56 : « Elle s’appelle Soixante. Parce que tu as dit soixante grammes. »' }]
    },
    clue: { proves: 'À 22 h 55, toute la plateforme est éclairée, sauf la coursive nord. Et la photo a été prise de très haut : de la cabine de la grue.', excludes: 'Mirko Lazarevic.', ...E2 }
  },
  {
    id: 'B07', act: 2, profile: 'terrain', duo: 'A', type: 'courrier', title: 'Vent fort : ce qui est interdit', support: 'Note de service',
    content: {
      from: ['Plateforme Alcyon', 'La cheffe de plateforme', 'Poste radio : 03 53 01 70 00'], to: ['À tout l’équipage'], place: 'À bord', date: 'le 3 novembre 2033', subject: 'Objet : vent fort',
      body: [
        'Au-dessus de 45 nœuds, la grue est interdite. Même cinq minutes. Même pour une bonne raison.',
        'La coursive reste ouverte au rondier. **Personne ne s’y attache : il y a une rambarde de chaque côté.** Les harnais sont pour les visiteurs, qui ont peur, et c’est bien normal.',
        'Les quatre harnais ont été lavés, contrôlés, et **mis sous scellé ce matin**. Ils sont dans l’armoire de l’escalier A.',
        'La coursive reste éclairée toute la nuit. M. Lazarevic voudrait qu’on éteigne, à cause des oiseaux que la lumière attire. M. Kermarec répond qu’il ne joue pas dans le noir. Je leur demande de se réconcilier.'
      ],
      sign: 'H. Ryckewaert'
    },
    clue: { proves: 'Personne ne s’attache sur la coursive, sauf les gens qui ont peur du vide. Les harnais visiteurs sont propres et scellés depuis le 3 novembre.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B08', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'La plaque du fond', support: 'Rapport du laboratoire',
    content: {
      org: 'LABORATOIRE — MÉTAL', ref: 'Plaque remontée par le robot sous-marin Bulot, vendredi, 5 h 10, par 28 mètres de fond', title: 'ELLE EST TOMBÉE AVEC LUI',
      sections: [
        { h: 'Qui est-elle ?', p: ['Dessous, un numéro peint : **17**. C’est la vraie. Elle est rouillée. Au milieu, un rond poli, large comme une semelle : cinq ans de coups de pied, toujours au même endroit. Sur un bord, **une goutte de peinture verte, de la veille**.'] },
        { h: 'Deux paires de marques', p: ['Sous deux côtés qui se font face, les poutres ont laissé des marques **profondes et anciennes**. C’est normal : c’est par là qu’elle repose.', 'Sous les deux autres côtés, il y a aussi des marques. **Celles-là sont toutes fraîches.** Elle a reposé une fois, une seule, dans l’autre sens.'] },
        { h: 'Les attaches', p: ['Aucune. Et rien d’arraché. **On les a enlevées à la clé**, toutes les quatre.'] }
      ],
      sign: 'P. Dargent'
    },
    clue: { proves: 'La vraie plaque 17 a été dévissée, tournée d’un quart de tour, et reposée sans attaches. Ce n’est pas un accident.', excludes: 'L’attache rouillée qui casse toute seule.', ...E2 }
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'cctv', title: 'Le tableau électrique', support: 'Journal du tableau',
    content: {
      cam: 'TABLEAU ÉLECTRIQUE — ATELIER DE BORD', period: 'Jeudi 8 décembre 2033, de 20 h à minuit', note: 'Le tableau note l’heure et la cause. Il ne note pas le nom. « À la main » veut dire : **quelqu’un était debout devant, dans l’atelier.**',
      rows: [
        ['20:14:31', 'Circuit 11, salle des machines : défaut.', 'tout seul'], ['20:14:40', 'Circuit 11 : remis.', 'tout seul'],
        ['21:52:10', '**Circuit 4, coursive nord : coupé.**', 'à la main'], ['22:09:34', 'Circuit 4, coursive nord : remis.', 'à la main'],
        ['22:52:40', '**Circuit 4, coursive nord : coupé.**', 'à la main'], ['23:03:05', 'Circuit 4, coursive nord : remis.', 'à la main'],
        ['23:41:07', 'Circuit 7, hélisurface : défaut.', 'tout seul']
      ]
    },
    clue: { proves: 'Quelqu’un a éteint la coursive nord deux fois, à la main, depuis l’atelier : dix-sept minutes, puis dix minutes. À 22 h 52 min 40 s, il est debout dans l’atelier.', excludes: 'Toute personne qui se trouvait ailleurs à 22 h 52.', ...E2 }
  },
  {
    id: 'B10', act: 2, profile: 'interrogatoire', duo: 'A', type: 'form', title: 'Une grippe sans fièvre', support: 'Registre de l’infirmerie',
    content: {
      org: 'PLATEFORME ALCYON — INFIRMERIE', ref: 'Registre de Mme Oumou Cissé, infirmière de bord — poste 03 53 01 70 12', hand: true,
      fields: [
        ['Vendredi 14 octobre, 23 h 20', 'KERMAREC Abel. **Grippe.** Repos.'], ['Température', '37,1'], ['Matériel sorti ce soir-là', '**Deux attelles, trois mètres de bande, de la glace.**'],
        ['Lundi 17 octobre', 'KERMAREC Abel reprend la ronde.'], ['Tous les soirs depuis', '21 h 50 : KERMAREC Abel, « suite de la grippe ». Vingt minutes.'],
        ['Jeudi 8 décembre, 21 h 50', 'KERMAREC Abel. Reparti à 22 h 10. Très gai. Il a dit : « Demain, je ne serai plus malade. »']
      ],
      sign: 'O. Cissé'
    },
    clue: { proves: 'Le 14 octobre, Abel Kermarec n’a pas eu la grippe : il s’est blessé. On l’a caché. Et chaque soir, de 21 h 50 à 22 h 10, il est à l’infirmerie : la coursive est vide.', excludes: 'Rien seul.', ...E2 }
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'A', type: 'table', title: 'Neuf minutes d’images', support: 'Mémoire de l’appareil d’échographie',
    content: {
      org: 'INFIRMERIE — APPAREIL D’ÉCHOGRAPHIE', title: 'ENREGISTREMENT DU JEUDI 8 DÉCEMBRE 2033', intro: 'L’appareil filme tant que la sonde touche la peau. Dès qu’on la lève, il s’arrête.',
      cols: ['Heure', 'À l’image'],
      rows: [['22 h 49 min 10 s', 'Début. Opératrice : O. CISSÉ. Patiente : **« K. A. »**'], ['22 h 52', 'Un cœur. 162 battements par minute.'], ['22 h 55', 'Un profil. Une main.'], ['22 h 58 min 02 s', 'Fin. Taille : 54 mm. Âge : douze semaines.']],
      notes: ['Vérifié : **aucune coupure, de 22 h 49 à 22 h 58**.', 'Mmes CISSÉ et ABALAIN demandent que cette pièce reste entre nous. Moi aussi. T. P.']
    },
    clue: { proves: 'De 22 h 49 à 22 h 58, Oumou Cissé et Katell Abalain sont ensemble à l’infirmerie, sans une seconde d’interruption. Katell Abalain attend un enfant.', excludes: 'Oumou Cissé et Katell Abalain.', ...E2 }
  },
  {
    id: 'B12', act: 2, profile: 'terrain', duo: 'A', type: 'ticket', title: 'Le siège de la grue', support: 'Ticket de l’enregistreur',
    content: {
      shop: 'GRUE N° 1', addr: ['Plateforme Alcyon', 'Cabine, 52 m au-dessus de la mer'], dt: 'Jeudi 8 décembre 2033',
      lines: [['Siège occupé à', '21:34'], ['Siège libre à', '23:21'], ['Interruptions', '0'], ['Poids sur le siège', '118 kg'], ['Moteur', 'arrêté'], ['Chauffage', '24 °C']],
      pay: ['Vent en cabine :', '51 nœuds'], footer: ['ACCÈS INTERDIT', 'AU-DESSUS DE 45 NŒUDS'], note: '« Vingt-quatre degrés. Le chauffage de ma chambre est réglé sur dix-sept. T. P. »'
    },
    clue: { proves: 'De 21 h 34 à 23 h 21, Mirko Lazarevic n’a pas quitté le siège de la grue, où il n’avait pas le droit d’être.', excludes: 'Mirko Lazarevic.', ...E2 }
  },
  {
    id: 'B13', act: 2, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'La réunion confidentielle', support: 'Enregistrement d’une réunion vidéo',
    content: {
      org: 'SEPTENTRION ÉNERGIES — RÉUNIONS À DISTANCE', title: 'SIÈGE – ALCYON, JEUDI 8 DÉCEMBRE 2033', intro: 'Le son n’a pas été gardé : « réunion confidentielle ». L’image, si. La caméra est à la passerelle, dans le bureau de la cheffe.',
      cols: ['Heure', 'À l’image'],
      rows: [
        ['22 h 31', 'H. RYCKEWAERT se connecte. Derrière la vitre, K. ABALAIN est à la radio.'], ['22 h 40', '**Le fauteuil de la radio est vide.**'],
        ['22 h 47', 'H. RYCKEWAERT s’arrête de parler. Elle regarde le plancher. Puis elle reprend.'],
        ['**22 h 52**', '**D. HAUGEN entre, avec une assiette.** Elle montre le seul morceau de gâteau qui n’est pas noir. Elle repart à 22 h 55.'],
        ['23 h 09', 'Fin. H. RYCKEWAERT éteint sa lampe. Elle reste assise.']
      ],
      notes: ['H. RYCKEWAERT ne quitte pas l’image, du début à la fin.', 'Le lendemain, elle a déclaré qu’elle dormait.']
    },
    clue: { proves: 'À 22 h 52, Hermance Ryckewaert et Dagny Haugen sont ensemble à la passerelle. Katell Abalain a quitté la radio à 22 h 40.', excludes: 'Hermance Ryckewaert et Dagny Haugen.', ...E2 }
  },
  {
    id: 'B14', act: 2, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'On s’arrange', support: 'Cahier des corvées',
    content: {
      ref: 'Cahier des corvées, page de novembre. Plusieurs écritures',
      lines: [
        '« Changer la lampe de l’hélisurface : Blaise, **barré**. Célian.',
        'Vérifier les lampes de la coursive : Blaise, **barré**. Célian.',
        'Réparer la sirène du pont nord : Blaise, **barré**. Mirko.',
        '— Encore barré ? On va finir par se poser des questions, à terre. (Écriture de la cheffe.)',
        '— **C’est le vide, patron. Depuis sa chute. Il ne regarde même plus par un hublot.** (Écriture d’Oumou Cissé.)',
        '— Je sais. S’ils l’apprennent, il perd son métier. Alors on s’arrange, et on ne l’écrit pas.',
        '— Tu viens de l’écrire, patron. (Écriture d’Abel Kermarec.) »'
      ]
    },
    clue: { proves: 'Depuis son accident, Blaise Deswarte a le vertige. Tout l’équipage le sait et le couvre. Personne ne l’imagine sur la coursive.', excludes: 'En apparence, Blaise Deswarte.', ...E2 }
  }
];

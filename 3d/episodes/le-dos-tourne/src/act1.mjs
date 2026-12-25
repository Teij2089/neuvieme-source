// Le dos tourné — enveloppe 1 : quatorze pièces.
const E1 = { where: 'Enveloppe 1.', unlockedBy: 'Disponible dès le début.' };

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport de la brigadière Lafourcade', support: 'Rapport de constatation',
    content: {
      org: 'GENDARMERIE NATIONALE — CORVANNE', ref: 'Découverte d’un corps — Comptoir Saint-Éloi, place de l’Horloge', title: 'RAPPORT DE CONSTATATION',
      meta: [['Date', 'Vendredi 1er décembre 2034, 0 h 20'], ['Rédactrice', 'Brigadière Quitterie LAFOURCADE, seule sur place'], ['Lieu', 'Comptoir Saint-Éloi, sous-sol']],
      paras: [
        'Je suis entrée à **21 h 05**, par le toit, avec l’échelle des pompiers. La porte de la rue est bloquée **jusqu’à 8 h 30**. Le corps est sorti par le même chemin, à 22 h 40. Depuis, tout a gelé : plus personne ne passe. Les scellés, eux, descendent dans un panier, au bout d’une corde.',
        'Edmée ESCOFFIER, 62 ans, préposée aux coffres, était couchée dans le couloir des coffres, **côté nord**. Gilet vert, lunettes rouges, un trousseau de clés dans la main droite.',
        'Sept personnes regardaient l’écran de la caméra. Elles disent toutes la même chose : à 20 h 09, le couloir était vide ; à **20 h 10**, elle y était. Personne ne l’a vue tomber. Le groupe Proxima en conclut qu’elle est tombée **entre deux images**.',
        'La porte forte est fermée, sa minuterie tourne. Rien ne manque. Les quatre grandes glaces sont à leur place.',
        'J’ai fait le tour du couloir, et j’ai compté cinq côtés. J’ai recommencé. Devant la porte forte, j’ai salué une collègue, tout au bout, **qui me tournait le dos**. Elle a levé la main en même temps que moi. On ne m’avait pas dit que nous étions deux.'
      ],
      note: 'Ajout à la main : « On me confirme que je suis seule. »', sign: 'Q. Lafourcade'
    },
    clue: { proves: 'Version officielle : un malaise, à 20 h 10, entre deux images. Et déjà une bizarrerie : au bout du couloir, la brigadière a vu quelqu’un de dos, qui fait les mêmes gestes qu’elle.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Premier examen du médecin', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — PREMIER EXAMEN', ref: 'Corvanne, nuit du 30 novembre au 1er décembre 2034', hand: true,
      fields: [
        ['Nom et prénom', 'ESCOFFIER Edmée, née le 09/06/1972'], ['Médecin', 'Dr Hector Malzac, médecin légiste'], ['Heure de l’examen', '23 h 50. Elle est arrivée par les toits. En trente ans, c’est une première.'],
        ['Heure du décès', 'Entre **18 h 30** et **20 h 15**. La minute, ce sera à vous.'],
        ['Cause', 'Un choc à la tempe gauche, un choc à la tempe droite, **au même instant**. Elle n’a pas eu le temps d’avoir mal, ni d’avoir peur.'],
        ['Tempe gauche', '**Neuf petites marques rondes**, bien alignées, toutes à la même distance. Je ne connais pas de carrelage qui fasse cela.'],
        ['Main droite', 'Un trousseau de clés. Elle ne l’a pas lâché. Je vous l’envoie en image : tournez-le.'],
        ['Chaussures', 'Les deux talons sont râpés, **par-derrière**.'],
        ['À revoir', 'Ces neuf marques. Je vous rappelle en vidéo.']
      ],
      sign: 'Dr H. Malzac', stamp: 'Médecine légale'
    },
    clue: { proves: 'On ne se cogne pas des deux côtés à la fois en tombant, et un sol ne laisse pas neuf marques rondes. Les talons râpés disent que quelqu’un l’a tirée.', excludes: 'Le malaise.', ...E1 }
  },
  {
    id: 'A03', act: 1, profile: 'interrogatoire', duo: 'A', type: 'audio', title: 'L’appel de 20 h 12', support: 'Enregistrement du 17',
    content: {
      ref: 'Appel au 17 — jeudi 30 novembre 2034, 20 h 12 — du 02 61 91 19 11 (Comptoir Saint-Éloi)',
      lines: [
        { sp: 'Opérateur', t: 'Gendarmerie, j’écoute.' },
        { sp: 'Bénédicte Castellan', t: 'Comptoir Saint-Éloi, place de l’Horloge. Je suis la directrice. Il y a une femme par terre, dans le couloir des coffres. C’est Edmée. J’ai déclenché l’alarme.' },
        { sp: 'Opérateur', t: 'Vous l’avez vue tomber ?' },
        { sp: 'Bénédicte Castellan', t: '**Personne ne l’a vue tomber.** Nous sommes sept. Nous étions tous devant l’écran, un verre à la main. Il y a une image toutes les trente secondes. Sur l’une, le couloir est vide. Sur la suivante, elle est là.' },
        { sp: 'Opérateur', t: 'Elle est entrée entre les deux.' },
        { sp: 'Bénédicte Castellan', t: 'En trente secondes ? Elle met une minute à se lever de sa chaise.' },
        { sp: 'Opérateur', t: 'Quelqu’un est auprès d’elle ?' },
        { sp: 'Bénédicte Castellan', t: 'Augustin. Le sas venait à peine de s’ouvrir, il était déjà en bas. [Un temps.] Et le petit dit autre chose. **Il dit qu’il manquait un mot, sur l’écran, et que le mot est revenu en même temps qu’elle.**' },
        { sp: 'Opérateur', t: 'Quel mot ?' },
        { sp: 'Bénédicte Castellan', t: 'Je ne sais pas. Venez vite.' }
      ],
      voices: { 'Opérateur': { pitch: 0.86, rate: 1.02 }, 'Bénédicte Castellan': { pitch: 1.02, rate: 1.0 } }
    },
    clue: { proves: 'Les sept témoins étaient ensemble à 20 h 10. Edmée Escoffier est apparue d’un coup, et un mot est revenu à l’écran au même moment.', excludes: 'Rien seul : cet alibi ne vaut que si elle est morte à 20 h 10.', ...E1 }
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Le sous-sol, vu de dessus', support: 'Affiche de sécurité, à la sortie du sas',
    content: {
      ref: 'Comptoir Saint-Éloi — le sous-sol. Affiche de sécurité, à la sortie du sas', draw: 'plan',
      notes: [
        'Le couloir des coffres fait le tour de la salle forte. On le mesure au milieu du passage, d’un coin à l’autre : **neuf mètres** au nord et au sud, **six mètres** à l’est et à l’ouest.',
        'Au sol, au milieu du passage, une ligne de carreaux de **cinquante centimètres**. Il en faut **soixante** pour faire le tour et revenir au même endroit.',
        'Aux quatre coins, une **grande glace**, posée en biais. Elles datent de 1911. « Pour le gardien », dit la notice.',
        'Au plafond, une plaque émaillée sur chaque côté : NORD, EST, SUD, OUEST. C’est pour les visiteurs. Cela n’a jamais suffi.'
      ],
      table: { cols: ['Repère', 'Où'], rows: [['Porte forte, caméra', 'Au milieu du côté sud'], ['Bureau de Mme Escoffier', 'Dans une niche, en face de la porte forte'], ['Sas', 'Au milieu du côté est'], ['Trappe de secours, conduit d’aération', 'Côté nord']] }
    },
    clue: { proves: 'Le plus long côté du couloir fait neuf mètres. Personne ne devrait pouvoir y voir « très loin ». Sauf que, à chaque coin, il y a une glace.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'A', type: 'table', title: 'Ce que la caméra a vu', support: 'Journal de la caméra des coffres',
    content: {
      org: 'COMPTOIR SAINT-ÉLOI — CAMÉRA DES COFFRES', title: 'JEUDI 30 NOVEMBRE 2034', intro: 'Une seule caméra, au-dessus de la porte forte. Elle regarde droit vers l’ouest. **Elle prend deux images par minute, numérotées depuis minuit** ; une petite lampe rouge clignote à chaque fois. Un logiciel écrit les mots qu’il arrive à lire, jusqu’à vingt-huit mètres.',
      cols: ['Image', 'Mots lus, du plus près au plus loin', 'Quelqu’un ?'],
      rows: [
        ['2 244', 'TSEUO · NORD · TSE · SUD', 'Un jeune homme court. **Il est seul.**'],
        ['2 271', 'TSEUO · NORD · TSE · SUD', 'Personne'],
        ['**2 272**', '**TSEUO · OUEST · DUS**', 'Personne'],
        ['2 290', 'TSEUO · OUEST · DUS', 'Une femme. Elle marche.'],
        ['2 292', 'TSEUO · OUEST · DUS', '**Deux femmes**, face à face'],
        ['2 293', 'TSEUO · OUEST · DUS', 'Personne'],
        ['2 419', 'TSEUO · OUEST · DUS', 'Personne'],
        ['**2 420**', '**TSEUO · NORD · TSE · SUD**', 'Une femme, couchée']
      ],
      notes: ['Entre deux lignes du tableau, rien ne change.', 'De l’image 2 272 à l’image 2 419, il y a un point rouge au milieu de l’écran. Le logiciel a écrit : « poussière ? »', 'Une plaque sur deux se lit à l’envers. Le fabricant répond que c’est « un détail d’installation ».']
    },
    clue: { proves: 'Entre l’image 2 272 et l’image 2 420, le mot NORD a disparu de l’écran. Quand il revient, Edmée Escoffier est là. Le jeune homme qui courait, lui, ne poursuivait personne.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A06', act: 1, profile: 'interrogatoire', duo: 'A', type: 'report', title: 'Où étiez-vous ?', support: 'Premières déclarations',
    content: {
      org: 'GENDARMERIE NATIONALE — CORVANNE', ref: 'Jeudi 30 novembre, de 21 h 30 à 23 h, dans le hall', title: '« OÙ ÉTIEZ-VOUS, CE SOIR, DE 18 H 45 À 19 H 30 ? »',
      sections: [
        { h: 'Réponses recueillies par la brigadière Lafourcade', table: { cols: ['Qui', 'Où ?', '« La collègue », c’est qui ?'], rows: [
          ['Bénédicte Castellan, directrice', '« Dans mon bureau. Je rangeais des papiers. »', '« Je l’ignore. Elle ne me parlait plus. »'],
          ['Augustin Bonnefoy, conseiller', '« Dans le hall. **À 19 h 10, j’apportais un verre d’eau à Mme Desormeaux.** »', '« Collègue ? C’est mon mot. Je le dis à tout le monde. »'],
          ['Ismaël Diop, alternant', '« Au guichet 3, avec mon enregistreur. Mon badge ? **Dans ma poche.** »', '« Une dame qu’elle voyait au bout du couloir. Elle lui disait bonsoir. »'],
          ['Rodrigue Chabert, horloger', '« Sur l’échelle, à la pendule. **Rien ne manque dans ma mallette.** »', '« Elle savait son nom. Elle n’a jamais voulu me le dire. »'],
          ['Marguerite Desormeaux, cliente', '« Je dormais. J’ai bu un verre d’eau à 19 h 10, et je me suis rendormie. »', '« On a tous quelqu’un, au bout du couloir. »'],
          ['Farah Nasri, guichetière', '« Aux archives, avec des cartons. »', '« Je n’ai pas ouvert la dernière navette. »'],
          ['Cyprien Montfort, groupe Proxima', '« Dans la galerie, au téléphone avec le siège. »', '« D’après mon dossier, il n’y a qu’un seul poste au sous-sol. »']
        ] } },
        { h: 'Remarques', p: [
          'Mme DESORMEAUX est sûre de l’heure : elle l’a lue. « Sept heures dix. **Toute la salle était rouge.** » Elle jure aussi qu’elle n’a jamais fait le tour du couloir, « ni en marchant, ni autrement ».',
          'M. CHABERT a signé sa déposition sans la relire. Il avait oublié ses lunettes. Il a répondu à une question que je n’avais pas posée.',
          'M. MONTFORT a les mains glacées. La galerie est chauffée.',
          'M. BONNEFOY m’a fait un café, puis un deuxième. Il m’a demandé trois fois si elle avait souffert.',
          'À 19 h 45, tous étaient dans le hall pour le pot de départ. **Ils ne se sont plus quittés.** Mme ESCOFFIER avait prévenu qu’elle ne monterait pas : c’était sa dernière nuit, elle voulait la passer en bas.'
        ] }
      ],
      sign: 'Q. Lafourcade'
    },
    clue: { proves: 'Après 19 h 45, les sept témoins ne se quittent plus. Avant, chacun est seul, ou presque. Et « collègue » est le mot d’Augustin Bonnefoy.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'photo', title: 'L’image n° 2 292', support: 'Image de la caméra des coffres',
    content: {
      ref: 'Caméra des coffres — image n° 2 292, jeudi 30 novembre 2034',
      plates: [{ img: 'camera-2292', alt: 'Sur un écran gris-vert, un couloir de marbre. Deux femmes en gilet se font face, la main de l’une contre la main de l’autre.', caption: '**Image n° 2 292.** La caméra prend deux images par minute, et elle les compte depuis minuit. Deux femmes, main contre main. Même gilet, mêmes lunettes. Elles portent leur montre **du même côté de l’image**. Une demi-minute plus tard, il n’y a plus personne.' }]
    },
    clue: { proves: 'C’est la dernière image d’Edmée Escoffier vivante. Son numéro donne l’heure : deux images par minute, depuis minuit.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'L’homme de dos', support: 'Procès-verbal d’audition',
    content: {
      org: 'GENDARMERIE NATIONALE — CORVANNE', ref: 'Audition — guichet 3, 1 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Personne entendue', 'Ismaël DIOP, 21 ans, alternant'], ['Par', 'Brigadière LAFOURCADE']],
      paras: [
        '— Vous êtes descendu au sous-sol, ce soir ?',
        '« Vers moins vingt. Je voulais enregistrer la porte forte : elle fait tic-tac en trois fois. Je me suis mis devant, j’ai tourné la tête, et **tout au bout, très loin, il y avait un homme. De dos.** »',
        '— Et alors ?',
        '« J’ai crié : “Hé !” J’ai couru. **Il s’est mis à courir en même temps que moi.** Au coin, il a tourné. Moi aussi. J’ai fait deux fois le tour, et je n’ai pas gagné un mètre. »',
        '— Comment était-il habillé ?',
        '« En gris. Comme moi. »',
        '— Et Mme Escoffier ?',
        '« Elle riait, à son bureau. Elle m’a demandé : “Tu l’as vu ?” J’ai dit : “Qui ?” Elle a répondu : “Un beau garçon.” Alors je suis remonté. »'
      ],
      note: 'Ajout à la main : « Le plus long côté fait neuf mètres. Comment peut-on voir quelqu’un “très loin”, au bout de neuf mètres ? »', sign: 'Q. Lafourcade'
    },
    clue: { proves: 'Un homme habillé comme Ismaël Diop, qui court à la même vitesse que lui et tourne en même temps que lui. La caméra, elle, n’a vu qu’une seule personne.', excludes: 'L’idée d’un inconnu caché au sous-sol.', ...E1 }
  },
  {
    id: 'A09', act: 1, profile: 'scientifique', duo: 'B', type: 'report', title: 'Les bruits de la banque', support: 'Enregistreur d’Ismaël Diop',
    content: {
      org: 'LABORATOIRE — SON', ref: 'Enregistreur de M. Ismaël Diop, posé sur le guichet 3', title: '« DERNIER SOIR »',
      sections: [
        { h: 'L’appareil', p: ['Il était à côté de la bouche du tube pneumatique. **Il compte à partir de zéro : il ne donne pas l’heure.** Le tube descend au bureau de Mme Escoffier. En bas, le clapet était resté ouvert (A14) : le tube apporte les bruits du couloir, comme un cornet.'] },
        { h: 'Ce que l’on entend', table: { cols: ['Compteur', 'Bruit'], rows: [
          ['0 min 00 s', 'Voix d’Ismaël Diop : « Les bruits de la banque. Dernier soir. Guichet 3. »'],
          ['**4 min 30 s**', 'La pendule du hall sonne. **Sept coups.**'],
          ['8 min 40 s', 'Une navette tombe dans le panier.'],
          ['9 min 40 s', 'Le tic-tac de la pendule s’arrête.'],
          ['**10 min 45 s**', 'Par le tube, une voix de femme, très loin : « **Bonsoir, collègue.** »'],
          ['10 min 52 s', 'Par le tube : un choc. Un seul, sourd. Puis rien.'],
          ['11 min 05 s', 'Voix d’Ismaël Diop, tout près : « Ça, c’est Edmée. Elle dit bonsoir tous les soirs. »'],
          ['12 min 50 s', 'Le tic-tac recommence.'],
          ['16 min 00 s', 'Fin.']
        ] } },
        { h: 'Remarques', p: ['Du début à la fin, une dame ronfle, dans le hall. C’est régulier, et assez joyeux. Après le retour du tic-tac, il n’y a plus que cela : **pas un pas, pas une voix.**', 'La pendule du hall est juste. M. Chabert la règle tous les jeudis.'] }
      ],
      sign: 'P. Dargent, laboratoire'
    },
    clue: { proves: 'Le dernier bonsoir arrive 6 min 15 s après la sonnerie de sept heures. Le choc suit, sept secondes plus tard. Ismaël Diop est au guichet 3, et la pendule s’est arrêtée de battre pendant trois minutes.', excludes: 'Ismaël Diop, dont on entend la voix tout près, et Marguerite Desormeaux, qui ronfle.', ...E1 }
  },
  {
    id: 'A10', act: 1, profile: 'terrain', duo: 'A', type: 'press', title: 'Ils ont fui devant un gardien', support: 'Coupure de presse, 1979',
    content: {
      old: true, masthead: 'Le Courrier de Corvanne', date: 'Mardi 17 juillet 1979', issue: '1,30 F', kicker: 'FAITS DIVERS', headline: 'Ils ont fui devant un gardien. La banque n’en avait pas',
      standfirst: 'Samedi soir, pendant le feu d’artifice, trois voleurs sont entrés au Comptoir Saint-Éloi par la cave du voisin. Ils n’ont rien pris, et ils ont eu très peur.',
      photo: { img: 'comptoir-1979', alt: 'La façade de pierre d’une petite banque, sur une place : grandes lettres, deux colonnes, une porte de bronze.', caption: 'Le Comptoir Saint-Éloi, place de l’Horloge.' },
      byline: 'Par R. Santos',
      paras: [
        'Le trou fait quarante centimètres. Une lampe à la main, ils ont suivi un couloir jusqu’à la porte forte. Là, ils se sont arrêtés. « **Il y avait un gardien, tout au bout. Il nous tournait le dos. Il avait une lampe, lui aussi** », raconte l’un des deux garçons, arrêté dimanche. « On a couru. Au coin suivant, il était encore là. »',
        'Le directeur a relu trois fois la déposition. « Nous n’avons pas de gardien de nuit, dit-il enfin. Nous n’en avons jamais eu. **Nous avons des glaces.** »',
        'Les deux garçons refusent de donner le nom de la troisième personne. « Elle courait plus vite que nous. »'
      ],
      sidebar: { h: 'Et la porte forte ?', paras: ['Pas une rayure. Les clients sont rassurés. Depuis lundi, la banque a même loué neuf casiers de plus.'] }
    },
    clue: { proves: 'En 1979 déjà, quelqu’un a vu un homme de dos au bout du couloir, avec une lampe, comme lui. Et une troisième voleuse n’a jamais été retrouvée.', excludes: 'Rien seul.', ...E1 }
  },
  {
    id: 'A11', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'book', title: 'Le journal du sas', support: 'Journal de la double porte',
    content: {
      title: 'JOURNAL DU SAS', edition: 'Comptoir Saint-Éloi — jeudi 30 novembre 2034, mode nuit', intro: '« Le jour, les deux portes restent ouvertes. À partir de 18 h 32 : une personne à la fois, un badge, et **quatre minutes entre les deux portes**. Celle du haut donne sur l’escalier, celle du bas sur les coffres. »',
      cols: ['Entrée', 'Sortie', 'Badge'],
      rows: [
        ['18 h 37, en haut', '18 h 41, en bas', 'I. DIOP'],
        ['18 h 45, en bas', '18 h 49, en haut', 'I. DIOP'],
        ['**18 h 51, en haut**', '**18 h 55, en bas**', '**I. DIOP**'],
        ['**19 h 11, en bas**', '**19 h 15, en haut**', '**I. DIOP**'],
        ['20 h 12', 'Alarme : le sas s’ouvre, tout le monde passe.', '—']
      ],
      footer: 'Au crayon : « Mme Escoffier n’a pas de ligne : elle n’est pas remontée de la journée. Et du guichet 3 au sas, il faut encore deux minutes. Q. L. »'
    },
    clue: { proves: 'Le badge d’Ismaël Diop est au sous-sol de 18 h 55 à 19 h 11. Il est le seul à y être, avec Edmée Escoffier.', excludes: 'Rien seul : un badge n’est pas une personne.', ...E1 }
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'audio', title: 'Écoute n° 1 — l’alternant', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 1 — vendredi 1er décembre 2034, 4 h 10 — du 06 39 98 31 07 (I. Diop) vers le 05 36 49 33 18 (A. Diop, Toulouse)',
      lines: [
        { sp: 'Ismaël Diop', t: 'Aïssata ? Tu dors ?' },
        { sp: 'Aïssata Diop', t: 'Je suis de garde, Isma. À cette heure-ci, je suis la seule personne réveillée de Toulouse. Qu’est-ce qu’il y a ?' },
        { sp: 'Ismaël Diop', t: 'Edmée est morte. Celle du sous-sol. Celle qui me gardait ses pastilles à la menthe.' },
        { sp: 'Aïssata Diop', t: '… Oh. Et toi, ça va ?' },
        { sp: 'Ismaël Diop', t: 'Le sas dit que je suis descendu deux fois. Je n’y suis allé qu’une fois.' },
        { sp: 'Aïssata Diop', t: 'Alors quelqu’un avait ton badge.' },
        { sp: 'Ismaël Diop', t: '**J’ai prêté ma blouse. Il avait froid. Et mon badge était accroché dessus.**' },
        { sp: 'Aïssata Diop', t: 'Qui, « il » ?' },
        { sp: 'Ismaël Diop', t: 'Quelqu’un qui m’a aidé, une fois. Je ne dirai pas qui. Il n’a rien fait. … Il me l’a rendue pliée.' }
      ],
      voices: { 'Ismaël Diop': { pitch: 1.08, rate: 1.05 }, 'Aïssata Diop': { pitch: 1.14, rate: 0.98 } }
    },
    clue: { proves: 'Ismaël Diop a menti : à 18 h 51, son badge n’était plus dans sa poche. Un homme, qu’il refuse de nommer, est descendu avec sa blouse grise.', excludes: 'Ismaël Diop, pour la deuxième descente. Et les trois femmes : il dit « il ».', ...E1 }
  },
  {
    id: 'A13', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'letter', title: 'Cinq billets', support: 'Billets du tube pneumatique',
    content: {
      ref: 'Jeudi 30 novembre 2034 — cinq billets d’Edmée Escoffier, trouvés au guichet 3. Elle mettait toujours l’heure',
      lines: [
        '« **17 h 05.** Fermeture au public. Demain, 214 clients viennent vider leur casier. Pas un n’a pensé à dire au revoir à la porte. Rien à signaler. La collègue non plus.',
        '**18 h 34.** Porte forte fermée. Trois mouvements, quatorze heures. L’horloger a oublié sa mallette chez moi. Il l’oublie toujours, quand il a quelque chose à me demander.',
        '**18 h 47.** Le petit voulait enregistrer la porte. Il a surtout enregistré ses chaussures.',
        '**18 h 56.** Le petit est redescendu. **Il marche lourd, ce soir.**',
        '**19 h 04. La collègue s’est retournée.** »'
      ]
    },
    clue: { proves: 'À 19 h 04, elle est vivante, et elle a vu quelque chose d’impossible. Et à 18 h 56, quelqu’un est descendu dans la blouse du « petit », sans marcher comme lui.', excludes: 'Ismaël Diop, pour la deuxième descente.', ...E1 }
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le bureau et les deux traits', support: 'Photos de la brigadière Lafourcade',
    content: {
      ref: 'Sous-sol du Comptoir — vendredi 1er décembre, 0 h 45',
      plates: [
        { img: 'loge-tube', alt: 'Dans une niche de bois sombre, un petit bureau : une lampe verte, un bloc de papier, et la bouche de laiton d’un tube, au clapet ouvert.', caption: 'Le bureau de Mme Escoffier. Le clapet du tube est **ouvert**. « Elle ne le fermait jamais, dit M. Diop. Elle aimait entendre la banque. » Au pied du bureau, la mallette de l’horloger.' },
        { img: 'couloir-nord', alt: 'Un couloir de marbre éclairé par le plafond, un contour à la craie sur le carrelage, et deux longs traits gris qui y mènent.', caption: 'Le couloir, côté nord. Sur le carrelage, **deux traits gris** : le cuir de ses talons. Elle n’est pas tombée là. **On l’y a tirée**, sur un mètre à peine.' }
      ]
    },
    clue: { proves: 'Elle a été tirée jusqu’à l’endroit où on l’a trouvée. Et le tube, resté ouvert, a tout transmis au guichet 3.', excludes: 'La chute « entre deux images ».', ...E1 }
  }
];

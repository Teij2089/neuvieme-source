// Un souffle de trop — pièces de l'acte II (enveloppe 2)
const c2 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 2 (énigme « Le dernier souffle »).') => ({ proves, excludes, where: 'Enveloppe 2.', unlockedBy });
const EQ = 'ÉQUIPAGE DU LIÈVRE — ENQUÊTE';

export default [
  {
    id: 'B01', act: 2, profile: 'scientifique', duo: 'B', type: 'report', title: 'Compte rendu d’examen', support: 'Compte rendu du docteur Khoury, contresigné par votre Scientifique',
    content: {
      org: 'INFIRMERIE DE LA TORTUE', ref: 'Examen filmé — mercredi 22/01/2042', title: 'COMPTE RENDU — BELAIR Iris',
      sections: [
        { h: 'Heure', p: ['**22 h 44 : je confirme.** Quand le sas s’est vidé, elle ne respirait plus depuis vingt-six minutes. Elle n’a donc pas pu crier à 23 h 11.'] },
        { h: 'Cause', p: ['Le manque d’air. Ses oreilles le disent : tout l’air de la pièce est parti **d’un coup, en une minute**.'] },
        { h: 'Joue gauche', p: ['Une empreinte de **petits losanges**. Elle est tombée sur un sol grillagé. Le sol du sas, lui, est lisse.'] },
        { h: 'Mains', p: ['De la **cire toute fraîche** sous les ongles. Du pollen sur les manches.'] }
      ],
      sign: 'Dr S. Khoury'
    },
    clue: c2('Morte à 22 h 44, dans une pièce vidée de son air en une minute, au sol grillagé. Elle avait de la cire fraîche sous les ongles et du pollen sur les manches. Elle n’est pas morte dans le sas.', 'Une mort dans le sas ; un cri à 23 h 11.')
  },
  {
    id: 'B02', act: 2, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'table', title: 'Les filtres des pièces, feuille 1', support: 'Relevé retrouvé dans l’imprimante',
    content: {
      org: 'FILTRES DES PIÈCES — FEUILLE 1 SUR 2', title: 'GAZ ATTRAPÉ, DIX MINUTES PAR DIX MINUTES — MARDI 21/01/2042',
      intro: 'Chaque pièce a son petit filtre. Iris Belair avait déjà retiré la part des plantes et des abeilles. **7 g : une personne, pendant dix minutes.**',
      cols: ['Pièce', '22:34 à 22:44', '22:44 à 22:54', '22:54 à 23:04', '23:04 à 23:14'],
      rows: [
        ['**Serre**', '**7 g**', '**0 g**', '1 g', '0 g'],
        ['**Couloir technique**', '**7 g**', '**7 g**', '1 g', '3 g'],
        ['Sas', '0 g', '0 g', '**5 g**', '0 g'],
        ['Vestiaire du sas', '7 g', '7 g', '7 g', '7 g'],
        ['Réserve', '1 g', '1 g', '1 g', '1 g']
      ],
      notes: [
        'Réserve : 1 g toutes les dix minutes, jour et nuit, **depuis juillet**.',
        'Feuille 2 : coincée dans l’imprimante. « Je m’en occupe », dit Wanda Zielinski. Elle est partie chercher un marteau.'
      ]
    },
    clue: c2('Quelqu’un respirait dans la serre jusqu’à 22 h 44, puis plus personne. Pendant ces vingt minutes, quelqu’un d’autre était dans le couloir technique, derrière la vitre. Ensuite, quelqu’un respire sept minutes dans le sas. Et quelque chose respire dans la réserve.', 'Milan Novak : il respire au vestiaire sans interruption.')
  },
  {
    id: 'B03', act: 2, profile: 'archives', duo: 'B', trio: 'terrain', type: 'audio', title: 'L’ordre de 23 h 06', support: 'Mémoire du téléphone du vestiaire',
    content: {
      ref: 'Poste 20 05, vestiaire du sas — mardi 21/01/2042, 23:06:00 — la machine a noté la durée des silences',
      lines: [
        { sp: 'Céleste', t: 'Milan ? Ici Clairvoix. C’est Céleste.' },
        { sp: 'Milan Novak', t: 'Céleste ? À cette heure-ci ? Il y a un problème ?' },
        { sp: 'Céleste', t: '[**Silence : 0,9 seconde.**] Non, non. Le sas est vide. Il faut récupérer son air. Quatre kilos, ça compte.' },
        { sp: 'Milan Novak', t: 'La lampe a grillé, je ne vois rien là-dedans. Vous êtes sûre ?' },
        { sp: 'Céleste', t: '[**Silence : 1,1 seconde.**] On m’a dit qu’il était vide.' },
        { sp: 'Milan Novak', t: 'D’accord. Je le fais tout de suite ?' },
        { sp: 'Céleste', t: '[**Silence : 0,9 seconde.**] Oui. Bien reçu, bien rangé. Bonne nuit, Milan.' }
      ],
      voices: { 'Céleste': { pitch: 1.12, rate: 0.96 }, 'Milan Novak': { pitch: 1.02, rate: 1.02 } }
    },
    clue: c2('Milan dit vrai : « Céleste » lui a bien donné l’ordre. Mais elle répond en une seconde environ, alors qu’il en faut 2,6 à la radio pour aller jusqu’à la Terre et en revenir. Et quelqu’un lui a dit que le sas était vide.', 'Le mensonge reproché à Milan Novak.')
  },
  {
    id: 'B04', act: 2, profile: 'scientifique', duo: 'A', type: 'table', title: 'Le registre de l’infirmerie', support: 'Registre tenu par le docteur Khoury',
    content: {
      org: 'INFIRMERIE DE LA TORTUE', title: 'REGISTRE DES SOINS — MARDI 21/01/2042',
      intro: 'Les patients qui demandent le secret portent un numéro. Ne me demandez pas la liste. Dr S. K.',
      cols: ['Heure', 'Patient', 'Soin'],
      rows: [
        ['17:40', 'Patient n° 5', 'Contrôle du mois. **Tout le monde va bien.**'],
        ['**22:25 à 23:14**', '**Patient n° 3**', 'Il ne dort plus. Ordonnance : une partie de **dames**. Je note qu’il a **de la terre sous les ongles**, et qu’il triche.'],
        ['23:20', 'Iris Belair', 'Trop tard.'],
        ['23:50', 'U. Santerre', 'Main droite, une piqûre rouge. « Une écharde », dit-il.'],
        ['23:55', 'K. Mensah', 'Main gauche, une coupure. « Un caillou qui ne m’aime pas. »'],
        ['00:10', 'W. Zielinski', 'Main droite, une brûlure. « Occupez-vous des autres. »']
      ],
      notes: ['La lampe du damier est restée allumée. Partie à finir.']
    },
    clue: c2('De 22 h 25 à 23 h 14, le docteur joue aux dames avec un patient qui a de la terre sous les ongles : Gustave. Trois personnes se sont fait soigner la main après le drame : Ulysse, Kofi, Wanda.', 'Selma Khoury et Gustave Pommier.')
  },
  {
    id: 'B05', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Wanda Zielinski, mécanicienne', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mercredi 22/01/2042, 15 h 20', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Wanda ZIELINSKI, 55 ans, mécanicienne'], ['Enquêteur', 'Équipage du Lièvre']],
      qa: [
        ['Où étiez-vous à 22 h 44 ?', 'À l’atelier. Toute seule. Je faisais des étagères pour le refuge. Quatre jours là-dedans, il faudra bien poser les gens quelque part.'],
        ['Avez-vous touché au réservoir n° 2, la semaine dernière ?', '**Non.** … Pourquoi ? Quelqu’un a dit quelque chose ?'],
        ['Et le réservoir n° 1, mardi soir ?', '**Il n’a pas bougé.** Un réservoir, ça ne bouge pas. C’est même ce qu’on lui demande.'],
        ['Vous avez la clé rouge.', 'Oui. Le commandant aussi. C’est une clé. Ce n’est pas un aveu.']
      ],
      sign: 'W. Zielinski'
    },
    clue: c2('Wanda dit avoir travaillé seule à l’atelier. Elle ment sur les deux réservoirs. Elle a la clé rouge et celle du couloir technique.', 'Rien seul ; sa presse (C13) l’innocente.')
  },
  {
    id: 'B06', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Gustave Pommier, jardinier', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mercredi 22/01/2042, 15 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Gustave POMMIER, 63 ans, jardinier et apiculteur'], ['Enquêteur', 'Équipage du Lièvre']],
      qa: [
        ['Où étiez-vous à 22 h 44 ?', '**Dans ma cabine. Je dormais.** À mon âge, on dort.'],
        ['Fermez-vous la ruche, le soir ?', '**Jamais.** On n’enferme pas des dames. Et puis, je ne saurais pas avec quoi. … Pourquoi ? Elle est fermée ?'],
        ['Qu’y a-t-il dans la réserve ?', 'Des pommes de terre. Des seaux. … Surtout des pommes de terre.'],
        ['Vous a-t-on déjà volé quelque chose ?', 'Une marguerite. Tous les soirs, vers 21 h, depuis octobre. **Mardi aussi.** Je n’ai rien dit. Un voleur qui n’en prend qu’une, c’est quelqu’un de bien élevé.']
      ],
      sign: 'G. Pommier'
    },
    clue: c2('Gustave ne ferme jamais la ruche : quelqu’un d’autre l’a fermée. Il ment sur la réserve et sur sa nuit. Chaque soir, quelqu’un lui vole une marguerite.', 'Rien seul.')
  },
  {
    id: 'B07', act: 2, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Apolline Marelle, opératrice radio', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mercredi 22/01/2042, 15 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendue', 'Apolline MARELLE, 34 ans, opératrice radio'], ['Enquêteur', 'Équipage du Lièvre']],
      qa: [
        ['Où étiez-vous à 22 h 44 ?', 'À la radio. Je lisais, **en direct, de 22 h 35 à 22 h 55**. Vous m’avez même envoyé un message, depuis le Lièvre : « Encore un chapitre ? » **Je vous ai répondu à l’antenne. Il était 22 h 47.**'],
        ['Avez-vous entendu Céleste, à 23 h 06 ?', '**Non. Personne n’a appelé.** J’étais là. Je l’aurais entendue. [Elle tire sur les manches de son pull.]'],
        ['Qui vous a parlé du cri ?', '**Le commandant, à 23 h 14.** Je l’ai répété à Kofi, je crois.'],
        ['Que pensez-vous de Milan Novak ?', 'Il n’a rien fait. Ce n’est pas lui qui… Il n’a rien fait. Notez-le, s’il vous plaît.']
      ],
      sign: 'A. Marelle'
    },
    clue: c2('Apolline lisait en direct de 22 h 35 à 22 h 55 et a répondu à votre propre message à 22 h 47 : elle n’était pas dans le couloir technique. Mais elle nie l’appel de 23 h 06, que la machine a enregistré. L’histoire du cri vient du commandant.', 'Apolline Marelle (pour le meurtre).')
  },
  {
    id: 'B08', act: 2, profile: 'terrain', duo: 'B', type: 'book', title: 'Mettre une pièce en sommeil', support: 'Notice vissée près du panneau rouge, dans le couloir technique',
    content: {
      title: 'METTRE UNE PIÈCE EN SOMMEIL', edition: 'Notice de sécurité n° 7',
      intro: 'Quand l’air manque, on ferme une pièce inutile, et on récupère le sien.',
      cols: ['Étape', 'Ce qui se passe'],
      rows: [
        ['1. Regardez par la vitre.', 'La pièce doit être **vide**. Regardez encore.'],
        ['2. Tournez la **clé rouge**.', 'La porte de la pièce **se verrouille**. Personne ne peut plus l’ouvrir, ni du dedans, ni du dehors.'],
        ['3. Attendez **une minute**.', 'Tout l’air de la pièce passe dans le réservoir n° 1.'],
        ['4. Pour réveiller la pièce, tournez la clé dans l’autre sens.', 'L’air revient en une minute. La porte s’ouvre.']
      ],
      table2: {
        title: 'Air récupéré',
        cols: ['Pièce', 'Air'],
        rows: [['Atelier', '52 kg'], ['Carré', '47 kg'], ['Cabines', '41 kg'], ['Serre', '38 kg'], ['Réserve', '33 kg'], ['Infirmerie', '29 kg'], ['Poste de commande', '19 kg'], ['Coupole', '16 kg'], ['Cabine radio', '14 kg'], ['Sas (se vide depuis le vestiaire)', '4 kg']]
      },
      footer: 'Au crayon, sous l’étape 1 : « Regardez encore une fois. I. »'
    },
    clue: c2('Avec la clé rouge, depuis le couloir technique, on vide une pièce de son air en une minute, porte verrouillée. L’air va dans le réservoir n° 1. La serre en contient 38 kg, le sas 4 kg.', 'Toute personne sans clé rouge.')
  },
  {
    id: 'B09', act: 2, profile: 'terrain', duo: 'A', type: 'photo', title: 'Planche de la serre', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 3 — La serre — 22/01/2042, 15 h 25',
      plates: [
        { ill: 'to_serre', params: { v: 1 }, caption: 'Photo 1 — Le sol est un **grillage en losanges**, pour laisser passer l’eau. C’est le seul de la base. Entre deux rangs de tomates, **une pantoufle jaune**.' },
        { ill: 'to_serre', params: { v: 2 }, caption: 'Photo 2 — La ruche. Sa petite porte est fermée, et **bouchée avec de la cire toute fraîche**. Dedans, ça bourdonne. Elles vont très bien.' },
        { ill: 'to_serre', params: { v: 3 }, caption: 'Photo 3 — Le ballon du jour 1000 a éclaté. Un sachet de graines aussi. Personne n’y a touché. Sur le banc, une thermos et **deux tasses, propres**.' }
      ]
    },
    clue: c2('Le seul sol à losanges est dans la serre. Une pantoufle d’Iris y est restée. Le ballon et le sachet ont éclaté tout seuls : la serre s’est vidée de son air. La ruche a été fermée à la cire. Iris attendait quelqu’un : il y a deux tasses.', 'Le sas comme lieu de la mort.')
  },
  {
    id: 'B10', act: 2, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La photo du commandant', support: 'Remise par Ulysse Santerre pour prouver où il était',
    content: {
      ref: 'Photo prise depuis la coupole — remise le 22/01/2042, 15 h 50',
      plates: [
        { ill: 'to_terre', params: { v: 1 }, caption: 'Au dos, de sa main : « **Mardi 21 janvier, 22 h 41.** La Terre, pleine, vue de mon fauteuil. Je n’ai rien vu de plus beau, ni de plus loin. »' },
        { ill: 'to_terre', params: { v: 2 }, caption: 'Agrandissement fait par votre équipe. Les nuages sont fins, on voit bien : **juste au milieu, l’Afrique**.' }
      ]
    },
    clue: c2('Ulysse date cette photo de 22 h 41. On y voit l’Afrique au milieu de la Terre. La Terre tourne : ce détail donne l’heure.', 'Rien seul.')
  },
  {
    id: 'B11', act: 2, profile: 'interrogatoire', duo: 'B', type: 'pv', title: 'Audition de Kofi Mensah, géologue', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — mercredi 22/01/2042, 15 h 55', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Kofi MENSAH, 41 ans, géologue'], ['Enquêteur', 'Équipage du Lièvre']],
      qa: [
        ['Où étiez-vous à 22 h 44 ?', '**Dans ma cabine. Je dormais.** Comme une pierre. Dans mon métier, c’est un compliment.'],
        ['Avez-vous entendu le cri ?', 'Moi ? Non. **C’est Apolline qui me l’a raconté.** Je l’ai raconté à Gustave. Ça tenait éveillé.'],
        ['Vous regardez beaucoup le ciel, depuis hier.', 'Je suis géologue. Toute la journée, je regarde par terre. Le soir, je change.'],
        ['Avez-vous vu quelque chose ?', 'Non. … **Rien qui existe.**']
      ],
      sign: 'K. Mensah'
    },
    clue: c2('Kofi dit qu’il dormait. Il n’a pas entendu le cri : Apolline le lui a raconté. Il a vu quelque chose dans le ciel, et n’ose pas le dire.', 'Rien seul ; sa vidéo (C12) l’innocente.')
  },
  {
    id: 'B12', act: 2, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'table', title: 'Le cahier des silences', support: 'Second cahier d’Iris Belair, rangé dans sa boîte à ouvrage',
    content: {
      org: 'CAHIER D’IRIS BELAIR', title: 'MES SILENCES',
      intro: '« Je pose une question à la Terre, et je chronomètre jusqu’à la réponse. Il y a des gens qui collectionnent les timbres. »',
      cols: ['Appel', 'Qui répond', 'Ma question', 'Silence'],
      rows: [
        ['Vendredi 17/01, 20 h', 'Rémi', '« Vous avez bien dîné ? »', '2,6 s'],
        ['Samedi 18/01, 9 h', 'Rémi', '« Il fait beau ? »', '2,6 s'],
        ['Samedi 18/01, 11 h 30', 'Rémi', '« Vous avez noté, pour le réservoir ? »', '2,6 s'],
        ['**Samedi 18/01, 20 h**', '**Céleste**', '« Où est Rémi ? »', '**1,0 s**'],
        ['Dimanche 19/01, 20 h', 'Céleste', '« Il fait beau ? »', '**0,9 s**'],
        ['Lundi 20/01, 9 h', 'Céleste', '« Vous tricotez ? »', '**1,1 s**'],
        ['Mardi 21/01, 20 h', 'Céleste', '« Il fait beau ? »', '**0,9 s**']
      ],
      notes: [
        '« Elle répond vite, la nouvelle. C’est très poli. **C’est même un peu trop poli.** »',
        '« Elle dit qu’il pleut sur Clairvoix. J’ai pris les jumelles. Il n’y a pas un nuage sur la France. »'
      ]
    },
    clue: c2('Jusqu’à samedi midi, la Terre répond après 2,6 secondes. Depuis samedi 20 h, « Céleste » répond en une seconde. Et elle se trompe sur la météo.', 'Rien.')
  },
  {
    id: 'B13', act: 2, profile: 'terrain', duo: 'B', type: 'ticket', title: 'Le réservoir n° 1', support: 'Bande de l’imprimante du manomètre',
    content: {
      shop: 'RÉSERVOIR N° 1', addr: ['Couloir technique', 'Air de secours de la base'], dt: '21/01/2042',
      lines: [['22:24', '61 kg'], ['22:34', '61 kg'], ['**22:44**', '**99 kg**'], ['22:54', '61 kg'], ['23:04', '61 kg'], ['23:14', '65 kg']],
      total: '', pay: ['Réservoir plein : 400 kg'], footer: ['Économisez l’air.', 'Merci.'],
      note: 'Au crayon : « Un réservoir qui se remplit tout seul, la nuit : j’ai cru au Père Noël. Puis il s’est revidé. W. »'
    },
    clue: c2('À 22 h 44, le réservoir n° 1 gagne 38 kg d’air : exactement celui de la serre. Dix minutes plus tard, l’air est revenu. À 23 h 14, il gagne 4 kg : celui du sas. Wanda l’a vu, et l’a caché.', 'Une mort dans le sas.')
  }
];

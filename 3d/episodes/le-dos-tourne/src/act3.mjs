// Le dos tourné — enveloppe 3 : treize pièces.
const E3 = { where: 'Enveloppe 3.', unlockedBy: 'Énigme « La plaque dans la glace » (fin de l’acte II).' };

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'audio', title: 'Écoute n° 3 — le père et la fille', support: 'Écoute autorisée par un juge',
    content: {
      ref: 'Écoute n° 3 — vendredi 1er décembre 2034, 6 h 50 — du 06 39 98 58 20 (A. Bonnefoy) vers le 06 39 98 29 12 (P. Bonnefoy)',
      lines: [
        { sp: 'Pauline Bonnefoy', t: 'Papa. Tu es encore là-dedans ?' },
        { sp: 'Augustin Bonnefoy', t: 'Jusqu’à huit heures et demie. J’ai fait du café pour tout le monde.' },
        { sp: 'Pauline Bonnefoy', t: 'C’est comme le soir de mes vingt ans. Sauf que là, tu réponds au téléphone.' },
        { sp: 'Augustin Bonnefoy', t: 'C’était une réunion, ma puce.' },
        { sp: 'Pauline Bonnefoy', t: 'Tu sentais le métal, papa. Une réunion, cela ne sent pas le métal. … Tu l’aimais bien, Edmée.' },
        { sp: 'Augustin Bonnefoy', t: '**Trente et un ans qu’elle me tournait le dos. Et hier soir, elle est venue tout près, et elle m’a dit : bonsoir, collègue.**' },
        { sp: 'Pauline Bonnefoy', t: '… Hier soir ? Tu m’as dit que tu ne l’avais pas vue.' },
        { sp: 'Augustin Bonnefoy', t: 'Je suis fatigué. Je mélange les jours. Rendors-toi.' }
      ],
      voices: { 'Pauline Bonnefoy': { pitch: 1.1, rate: 1.02 }, 'Augustin Bonnefoy': { pitch: 0.76, rate: 0.9 } }
    },
    clue: { proves: 'Augustin Bonnefoy a entendu le dernier « Bonsoir, collègue ». Il a cru qu’il était pour lui. Et le soir des vingt ans de sa fille, il était enfermé quelque part qui sentait le métal.', excludes: 'L’alibi du hall.', ...E3 }
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Six portes, six cassettes', support: 'Photos prises par la trappe',
    content: {
      ref: 'Salle des coffres — photos de la brigadière Lafourcade, vendredi, 7 h 10',
      plates: [
        { img: 'casiers-forces', alt: 'Un mur de petits casiers de métal numérotés. L’un d’eux, le 88, a la porte tordue et entrouverte.', caption: 'Casiers **23, 47, 88, 112, 156 et 203**. Six portes forcées au pied-de-biche, laissé au pied du mur. Les six sont des dormants. **Les vingt autres dormants n’ont pas une rayure**, et ce sont les mieux remplis.' },
        { img: 'cassette-poussiere', alt: 'Au fond d’un casier ouvert, une boîte de métal fermée, sous une fine couche de poussière intacte.', caption: 'Dans les six casiers, la cassette est à sa place, couvercle fermé. **La poussière est intacte : personne ne les a ouvertes.** Elles ne sont même pas verrouillées. Il suffisait de soulever.' }
      ]
    },
    clue: { proves: 'Le voleur a choisi six casiers sur vingt-six, et il n’a pas ouvert une seule cassette. Il croyait savoir ce qu’il y avait dedans : rien.', excludes: 'Un vrai voleur.', ...E3 }
  },
  {
    id: 'C03', act: 3, profile: 'interrogatoire', duo: 'A', type: 'form', title: 'Six fois non', support: 'Demandes de prêt refusées',
    content: {
      org: 'COMPTOIR SAINT-ÉLOI — DEMANDES DE PRÊT', ref: 'Chemise trouvée dans le tiroir de M. Augustin Bonnefoy, conseiller', hand: false,
      fields: [
        ['12/03/2026 — G. Ribeiro, Café de la Gare', 'Un percolateur, **2 400 €**. REFUSÉ PAR L’ORDINATEUR.'],
        ['07/10/2027 — L. Doucet, fleuriste', 'Une vitrine froide, **1 850 €**. REFUSÉ PAR L’ORDINATEUR.'],
        ['15/02/2029 — S. Keita, bibliobus', 'Une boîte de vitesses, **2 100 €**. REFUSÉ PAR L’ORDINATEUR.'],
        ['19/09/2030 — K. Amrani, élève infirmière', 'Un scooter, pour les gardes de nuit, **900 €**. REFUSÉ PAR L’ORDINATEUR.'],
        ['22/01/2032 — Boulangerie Valois', 'Un pétrin, **1 300 €**. REFUSÉ PAR L’ORDINATEUR.'],
        ['12/05/2033 — S. Rey, professeure de piano', 'Un appareil auditif, **750 €**. REFUSÉ PAR L’ORDINATEUR.'],
        ['Sur chaque feuille, au crayon', '« On va regarder. »']
      ],
      sign: 'A. Bonnefoy'
    },
    clue: { proves: 'Six personnes à qui l’ordinateur a dit non. Six sommes. Et le mot de quelqu’un qui ne sait pas dire non.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C04', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'bank', title: 'Le livret n° 2', support: 'Relevé de compte',
    content: {
      bank: 'Crédit des Tanneurs', title: 'LIVRET N° 2, DE 2026 À 2034', holder: 'Mme Edmée ESCOFFIER', account: 'N° 0009 1911 02 — solde au 1er janvier 2026 : 0,00 €',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['04/09/2026', 'Versement de G. RIBEIRO — « la moitié »', '', '1 200,00'],
        ['04/01/2027', 'Versement de G. RIBEIRO — « l’autre moitié »', '', '1 200,00'],
        ['05/01/2027', 'Retrait en espèces', '2 400,00', ''],
        ['14/06/2028', 'Versement de L. DOUCET — « merci à la Fête des mères »', '', '1 850,00'],
        ['15/06/2028', 'Retrait en espèces', '1 850,00', ''],
        ['02/11/2029', 'Versement de S. KEITA — « ne lui dites rien »', '', '2 100,00'],
        ['05/11/2029', 'Retrait en espèces', '2 100,00', ''],
        ['14/03/2031', 'Versement de K. AMRANI — « première paie »', '', '450,00'],
        ['10/03/2032', 'Versement de K. AMRANI — « et voilà le reste »', '', '430,00'],
        ['10/03/2032', 'Virement du livret n° 1 de Mme ESCOFFIER — « elle a mal compté »', '', '20,00'],
        ['11/03/2032', 'Retrait en espèces', '900,00', ''],
        ['17/05/2033', 'Versement de la boulangerie VALOIS — « tout, et une brioche »', '', '1 300,00'],
        ['18/05/2033', 'Retrait en espèces', '1 300,00', ''],
        ['06/11/2034', 'Versement de S. REY — « ne lui dites rien »', '', '750,00'],
        ['07/11/2034', 'Retrait en espèces', '750,00', '']
      ],
      footer: 'Solde au 30 novembre 2034 : 0,00 €. Intérêts versés chaque année au bibliobus, à la demande du titulaire. — À la main : « Des gens la paient, et elle retire tout en espèces, juste après. J’ai vu cela dans un film. C’était du chantage. Q. L. »'
    },
    clue: { proves: 'Six personnes ont versé de l’argent à Edmée Escoffier, et elle l’a chaque fois retiré en espèces. Six retraits : les six sommes que l’ordinateur avait refusées.', excludes: 'Le chantage : elle n’a pas gardé un centime, et elle en a même ajouté vingt.', ...E3 }
  },
  {
    id: 'C05', act: 3, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'Pour vendredi', support: 'Lettre trouvée dans le gilet d’Edmée Escoffier',
    content: {
      ref: 'Poche intérieure du gilet vert. Trouvée par le Dr Malzac, cousue avec du fil rouge. Sur l’enveloppe : « Augustin, vendredi, 8 h 35 »',
      lines: [
        '« Augustin,',
        'Quand vous lirez ceci, on aura ouvert le premier casier, et vous ne saurez plus où vous mettre. Alors asseyez-vous.',
        'Je le sais depuis 2026. J’étais à ma place, le nez au mur. Mais j’ai des oreilles, et **un casier vide ne se referme pas comme un casier plein.**',
        'Ils sont tous venus, l’un après l’autre, avec leur enveloppe. Ils m’ont fait promettre de ne rien vous dire : ils avaient peur de vous gêner. Vous, vous n’osiez pas leur demander. Moi, je n’osais pas vous le dire. **Cela fait neuf ans que tout le monde se tourne le dos, par politesse.**',
        'Il ne manque pas un centime. J’ai compté deux fois. Vous pouvez vous retourner, maintenant.',
        'Edmée »'
      ]
    },
    clue: { proves: 'Edmée Escoffier savait tout depuis le début. Les six casiers étaient pleins. Vendredi, à 8 h 35, elle allait le lui dire.', excludes: 'Le chantage.', ...E3 }
  },
  {
    id: 'C06', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'book', title: 'Les visites aux dormants', support: 'Registre d’Edmée Escoffier',
    content: {
      title: 'REGISTRE DES CASIERS DORMANTS', edition: 'Comptoir Saint-Éloi — tenu par E. Escoffier', intro: '« Deux clés, toujours. La mienne, et celle du client. Pour les dormants, la deuxième est au tableau des conseillers. »',
      cols: ['Date', 'Casier', 'Visiteur', 'Motif'],
      rows: [
        ['16/03/2026', '**88**', 'A. B.', '« Inventaire », 4 min'],
        ['11/10/2027', '**23**', 'A. B.', '« Inventaire », 3 min'],
        ['19/02/2029', '**112**', 'A. B.', '« Inventaire », 3 min'],
        ['23/09/2030', '**47**', 'A. B.', '« Inventaire », 2 min'],
        ['26/01/2032', '**156**', 'A. B.', '« Inventaire », 2 min'],
        ['16/05/2033', '**203**', 'A. B.', '« Inventaire », 2 min']
      ],
      footer: 'Autres visites depuis 2026 : aucune. — En face de chaque ligne, une petite croix au crayon et une deuxième date, de la main de Mme Escoffier : « 05/01/2027 ; 15/06/2028 ; 05/11/2029 ; 11/03/2032 ; 18/05/2033 ; 07/11/2034. »'
    },
    clue: { proves: 'A. B., le conseiller Augustin Bonnefoy, a « inventorié » six dormants, et seulement ces six-là, quatre jours après chaque refus. Les croix d’Edmée Escoffier ont les dates de ses retraits.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C07', act: 3, profile: 'interrogatoire', duo: 'A', type: 'courrier', title: 'Ne lui dites rien', support: 'Lettre d’un client, dans le bureau d’Edmée Escoffier',
    content: {
      from: ['Café de la Gare', 'G. Ribeiro', '02 61 91 08 88'], to: ['Madame Edmée', 'Au sous-sol'], place: 'Corvanne', date: 'le 4 janvier 2027', subject: 'Objet : l’autre moitié',
      body: [
        'Voilà le reste. Je vous le donne à vous, parce que vous êtes la seule personne de cette banque qui ne regarde pas.',
        'M. Augustin m’a dit : « Vous rembourserez quand vous pourrez. » Depuis, quand il me voit, il change de trottoir. **Il a peur que je croie qu’il réclame.** Alors ne lui dites pas que j’ai payé. Il serait gêné d’avoir eu peur.',
        'Si d’autres viennent vous voir, dites-leur de faire pareil. On n’est pas nombreux, mais on est polis.',
        '(Dessous, cinq autres écritures : « Pareil. L. Doucet. » « Pareil. Samir K. » « Pareil ! Kenza. » « La boulangerie, pareil. » « Pareil. Et je vous entends très bien, maintenant. S. Rey. »)'
      ],
      sign: 'G. Ribeiro'
    },
    clue: { proves: 'Les six emprunteurs ont remboursé Edmée Escoffier, et lui ont demandé de se taire. Augustin Bonnefoy, lui, évitait les gens à qui il avait rendu service.', excludes: 'Le chantage.', ...E3 }
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Le colis de 20 h 17', support: 'Rapport du laboratoire',
    content: {
      org: 'LABORATOIRE — MÉCANIQUE', ref: 'Trouvé dans le panier de la station condamnée, aux archives, vendredi, 6 h 30', title: 'ELLE COMPTAIT JUSQU’À UN',
      sections: [
        { h: 'Ce que c’est', p: ['Un mouvement de minuterie : celui qui manque dans la mallette de M. Chabert. Il est arrivé là par le tube, à 20 h 17.'] },
        { h: 'Ce qu’il a fait', p: ['Le cadran ne connaît que les heures entières. **On l’a réglé sur 1. Il est à 0.** Sur le pêne, une rayure toute neuve, large comme l’anneau du crochet des glaces.', 'Accroché à une glace rabattue, il la retient. **Une heure plus tard, il la lâche**, sans sonner. Le contrepoids fait le reste, en quatre secondes.'] },
        { h: 'Qui sait le remonter ?', p: ['M. Chabert, bien sûr. Il ajoute : « Cela s’apprend tout seul. Il faut une nuit, et rien d’autre à regarder. »'] }
      ],
      sign: 'P. Dargent'
    },
    clue: { proves: 'La glace rabattue a été lâchée par une minuterie, une heure pile après avoir été accrochée. Elle est revenue à 20 h 10 : on l’a donc accrochée à 19 h 10. Le corps est apparu tout seul, devant sept témoins.', excludes: 'L’alibi de 20 h 10, pour tout le monde.', ...E3 }
  },
  {
    id: 'C09', act: 3, profile: 'terrain', duo: 'A', type: 'photo', title: 'La pendule et le fauteuil', support: 'Photos du hall',
    content: {
      ref: 'Hall du Comptoir — photos de la brigadière Lafourcade, vendredi, 7 h',
      plates: [
        { img: 'pendule-face', alt: 'Une grande pendule ronde de laiton, avec douze traits à la place des chiffres et deux aiguilles.', caption: 'La pendule du hall. **Douze traits, pas un chiffre.** « Les chiffres, c’est pour les gens pressés », disait l’architecte.' },
        { img: 'pendule-miroir', alt: 'Un fauteuil rouge face à un très grand miroir. Dans le miroir, derrière le fauteuil, on voit la pendule.', caption: 'Le fauteuil rouge. Il est face au grand miroir, **et il tourne le dos à la pendule.** Un verre vide, sur le guéridon.' }
      ]
    },
    clue: { proves: 'Du fauteuil rouge, on ne voit la pendule que dans le miroir. Et rien, sur cette pendule, ne dit qu’on la lit à l’envers.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C10', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'Le soleil et les lustres', support: 'Journal de l’éclairage du hall',
    content: {
      org: 'COMPTOIR SAINT-ÉLOI — ÉCLAIRAGE', title: 'LE HALL, JEUDI 30 NOVEMBRE 2034', intro: 'Sous la verrière, une cellule mesure la lumière du jour. Quand le soleil se couche, elle allume les lustres et l’enseigne.',
      cols: ['Heure', 'Dehors', 'Dans le hall'],
      rows: [['16 h 20', 'Soleil bas', 'Lumière jaune'], ['16 h 45', 'Soleil sur l’horizon', '**Tout est rouge**, du sol au plafond'], ['**16 h 57**', '**Coucher du soleil**', 'Les lustres s’allument. Le rouge disparaît.'], ['17 h 45', 'Nuit noire', 'Lustres'], ['19 h 10', 'Nuit noire', 'Lustres']],
      notes: ['Fermeture au public : 17 h. Jusque-là, les conseillers sont à leur bureau, à dix pas du fauteuil rouge.']
    },
    clue: { proves: 'Jeudi, le hall a été rouge un quart d’heure, avant 16 h 57. À 19 h 10, il faisait nuit depuis longtemps.', excludes: 'Un verre d’eau « à 19 h 10, dans une salle toute rouge ».', ...E3 }
  },
  {
    id: 'C11', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'La nuit du 12 novembre 2025', support: 'Archives de la caméra des coffres',
    content: {
      org: 'COMPTOIR SAINT-ÉLOI — CAMÉRA DES COFFRES, ARCHIVES', title: 'NUIT DU MERCREDI 12 AU JEUDI 13 NOVEMBRE 2025', intro: 'Cette nuit-là, un employé était enfermé dans la salle forte (B10). C’est du moins ce qu’il a dit.',
      cols: ['Heure', 'Mots lus', 'Quelqu’un ?'],
      rows: [
        ['2 h 11', 'TSEUO · NORD · TSE · SUD', '**Un homme sort par la trappe.** Il s’étire.'],
        ['2 h 14', 'TSEUO · NORD · TSE · SUD', 'Il court. Il est seul.'],
        ['2 h 16', 'TSEUO · NORD · TSE · SUD', 'Il s’arrête. Il lève un bras, puis l’autre. Il rit.'],
        ['**2 h 31**', '**TSEUO · OUEST · DUS**', 'Personne. Un point rouge.'],
        ['2 h 37', 'TSEUO · NORD · TSE · SUD', 'Il lâche une glace, et il la regarde revenir.'],
        ['2 h 41', 'TSEUO · NORD · TSE · SUD', 'Personne. Il est rentré par la trappe.']
      ],
      notes: ['On ne voit pas son visage : il est toujours trop loin, ou de dos.', 'Au matin, il a demandé : « Quelle trappe ? » Personne n’a regardé ces images. Personne ne regarde jamais les images d’un couloir vide.']
    },
    clue: { proves: 'Celui qui a passé la nuit au coffre en 2025 sait ouvrir la trappe, rabattre une glace, aveugler la caméra et remonter une minuterie. Il est le seul à savoir tout cela à la fois.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C12', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Où étaient-ils à 19 h 06 ?', support: 'Vérification des alibis',
    content: {
      org: 'SECTION DE RECHERCHES — VÉRIFICATIONS', title: 'À 19 H 06, QUELQU’UN EST AU SOUS-SOL, DERRIÈRE UNE GLACE', intro: 'Voici ce que l’on peut prouver, pour chacun, à cette minute.',
      cols: ['Qui', 'Où', 'Comment le sait-on ?'],
      rows: [
        ['Bénédicte Castellan', 'À son bureau', 'Répondeur du journal (B11)'], ['Ismaël Diop', 'Au guichet 3', 'Sa voix, juste après le choc (A09)'], ['Rodrigue Chabert', 'Dans le hall, sur l’échelle', 'La pendule s’arrête : il tient le balancier (A09)'],
        ['Marguerite Desormeaux', 'Dans le fauteuil rouge', 'Elle ronfle (A09)'], ['Farah Nasri', 'Sur la passerelle de la verrière', 'Photo de 19 h 07 (B06)'], ['Cyprien Montfort', 'Sur le balcon de l’enseigne', 'Lettre dévissée à 19 h 08 (B12)'],
        ['Augustin Bonnefoy', '« Dans le hall »', '**Un verre d’eau, à 19 h 10, et une dame qui dormait.**']
      ],
      notes: ['Du couloir des coffres au hall, il faut cinq minutes, à cause du sas. Celui qui était en bas à 19 h 06 **ne pouvait pas** être dans le hall à 19 h 10.']
    },
    clue: { proves: 'Six personnes ont un alibi solide à 19 h 06. Le septième alibi est un verre d’eau, et il ne tient que si le verre est de 19 h 10.', excludes: 'Bénédicte Castellan, Ismaël Diop, Rodrigue Chabert, Marguerite Desormeaux, Farah Nasri et Cyprien Montfort.', ...E3 }
  },
  {
    id: 'C13', act: 3, profile: 'interrogatoire', duo: 'A', type: 'report', title: 'Marguerite lève le bras', support: 'Deuxième audition',
    content: {
      org: 'GENDARMERIE NATIONALE — CORVANNE', ref: 'Mme Marguerite Desormeaux, 81 ans — vendredi 1er décembre, 6 h 55', title: 'DEUXIÈME AUDITION',
      sections: [
        { h: 'Le verre d’eau', p: ['« Je me réveille, et Augustin est là, avec un verre. Toute la salle est rouge. **Je lève les yeux vers la grande glace, en face, et je lis : sept heures dix.** Je dis : “Déjà !” Il regarde la glace, il me regarde, et il rit. Il me dit : “Dormez, collègue.” »'] },
        { h: 'Le casier 7', p: ['« Vous l’ouvrirez tout à l’heure, alors autant vous le dire. Il y a un bonnet noir, que j’ai tricoté moi-même, avec deux trous. Et une lettre pour la banque. Je l’ai commencée en 1979. **Je n’ai jamais trouvé la dernière phrase.** »'] },
        { h: 'Jeudi, 16 h 20, au sous-sol', p: ['« Je l’ai raconté à Edmée. Le trou, la lampe, le gardien de dos, au bout du couloir. J’ai eu peur de cet homme pendant cinquante-cinq ans. Elle ne s’est pas fâchée. Elle m’a prise par la main, elle m’a mise devant la porte forte, et elle m’a dit : **“Levez le bras.”** »', 'Mme DESORMEAUX a levé le bras, devant moi, pour me montrer. Puis elle a ri, et ensuite elle a eu besoin d’un mouchoir. Moi aussi.'] }
      ],
      sign: 'Q. Lafourcade'
    },
    clue: { proves: 'Marguerite Desormeaux a lu l’heure dans le miroir. Augustin Bonnefoy l’a vue se tromper, et il en a ri. Et le gardien de 1979, c’était elle.', excludes: 'Marguerite Desormeaux, et l’alibi du verre d’eau.', ...E3 }
  }
];

// La cloche a menti — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  come: {
    mood: 30, intro: 'Côme Daubrée vous reçoit à l’économat, au milieu de deux cents pots de confiture. Sa main droite est bandée. Il vous en tend un de la gauche. « Figue et noix. Prenez, prenez. Il faut manger, même les jours comme celui-ci. »',
    nodes: [
      N('c1', 1, 'Où étiez-vous cette nuit ?', 'Dans ma cellule. Je dormais. J’ai cassé un verre, je me suis coupé, et j’ai passé le reste de la nuit à l’infirmerie. De 1 h 30 à 3 h 30.'),
      N('c2', 1, 'Que pensiez-vous d’Anselme Corbier ?', 'Il mangeait ma confiture à la cuillère, dans le noir, en croyant que je ne le voyais pas. Je lui en laissais toujours un pot ouvert.', 5),
      N('c3', 1, 'Pourquoi avoir fouillé la sacoche de Nino ?', 'Je montais voir l’horloge. La sacoche était ouverte. J’aurais préféré ne rien trouver.', 10),
      N('c4', 2, 'Allez-vous parfois dans la chambre du treuil ?', 'J’ai la clé, par ma fonction. Mais je n’y suis pas entré depuis avril. Le vide me donne des sueurs.', 15, { requires: { flags: ['z:heure'] } }),
      N('c5', 3, 'Il est temps de dire ce qui s’est passé dans la chambre du treuil.', 'Il m’a pris la main. Il l’a posée sur le câble, pour que je sente les fils. Il a dit : « Tu vas le dire demain, et je serai assis à côté de toi. » À côté de moi, vous comprenez ? Il n’était même pas en colère. Il s’est penché pour me montrer le plomb. J’ai vu son dos. J’ai vu la manivelle. Après, j’ai voulu me tenir au câble. C’est là que je me suis coupé.', 40, { requires: { flags: ['come_absent', 'come_coupure', 'come_cable'] }, sets: ['come_aveu'] })
    ],
    presents: [
      Pr('B04', 2, 'Mon lit était vide ? J’étais peut-être allé boire. On ne note pas tout sur une ardoise.', { contradiction: true, requiresAsked: 'c1', sets: ['come_absent'] }),
      Pr('A05', 1, 'Le docteur est fatiguée, la nuit. Elle a pu mal lire.', { contradiction: true, sets: ['come_heure'] }),
      Pr('A06', 1, 'J’ai cette clé, oui. Nous sommes quatre à l’avoir. Trois, maintenant.', { sets: ['come_cle'] }),
      Pr('B06', 2, 'Je lui ai dit l’heure ? C’est de la politesse. On s’excuse, quand on réveille quelqu’un.', { contradiction: true, sets: ['come_insiste'] }),
      Pr('B12', 2, 'Un gobelet de bois, oui… Le verre, je l’avais rapporté du réfectoire. Pour la confiture.', { contradiction: true, sets: ['come_verre'] }),
      Pr('@fil', 2, 'Un morceau de câble. Et alors ? Il y en a trois cents mètres.', { contradiction: true, sets: ['come_fil'] }),
      Pr('C09', 3, 'Du cirage, je l’ai dit. … Personne ne cire des sandales à une heure du matin. Je sais.', { contradiction: true, sets: ['come_coupure'], mood: 20 }),
      Pr('C05', 3, 'Vous avez déplacé mes pots. Ils étaient rangés par année.', { contradiction: true, sets: ['come_cable'], mood: 20 }),
      Pr('C01', 3, 'On me promettait le double en six mois. Le double ! J’aurais refait la toiture, aussi.', { contradiction: true, sets: ['come_cable'], mood: 25 }),
      Pr('C02', 3, 'Ne me montrez pas ces chiffres. Je les connais. Je les récite la nuit.', { contradiction: true, sets: ['come_cable'], mood: 25 }),
      Pr('C07', 3, 'Un T et demi… J’ai taillé cette gomme avec un couteau à beurre.', { contradiction: true, sets: ['come_cable'], mood: 20 }),
      Pr('C11', 3, 'Cette lettre, je l’ai écrite vraiment. J’aurais pu appuyer sur « imprimer ».', { contradiction: true, sets: ['come_cable'], mood: 20 }),
      Pr('C13', 3, 'Il était revenu le lendemain me rendre le pot de confiture. Vide et lavé.', { contradiction: true, sets: ['come_cable'], mood: 20 })
    ],
    tooEarly: 'Côme Daubrée soupire. « Vous n’avez pas touché à la confiture. Vous devriez plutôt aller voir ce pauvre Nino. »',
    default: '« Je voudrais tellement vous aider. »'
  },
  ambroise: {
    mood: 35, intro: 'Le père Ambroise vous reçoit debout, dans le cloître, les mains dans les manches. Il a l’air d’avoir vieilli de dix ans depuis la photo du guide. « Posez vos questions. Ici, on ne ment pas. » Il ne vous regarde pas en le disant.',
    nodes: [
      N('a1', 1, 'Où étiez-vous cette nuit ?', 'Au chevet de Placide, jusqu’à 2 h. Puis dans mon lit.'),
      N('a2', 1, 'Pourquoi avoir enfermé Nino Tellier ?', 'La montre était dans son sac. Que vouliez-vous que je fasse ? … Il ne m’a pas demandé de le croire. C’est ce qui me gêne.', 10),
      N('a3', 2, 'Qui vous a appelé à l’infirmerie ?', 'On m’a appelé… pour une fenêtre qui battait. Rien d’important.', 20, { requires: { flags: ['z:lieu'] } }),
      N('a4', 3, 'Dites-nous la vérité, mon père.', 'Côme pleurait au téléphone. Il a dit : « Il est tombé du châssis, il s’est cogné. Si on l’apprend, ils ferment le panier. Ils ferment la maison. » Je l’ai cru. J’ai couché Anselme sur la paille. Dix-huit minutes. Je lui ai parlé tout le long. Plus tard, Côme m’a rappelé : « Sonne un coup, qu’on le trouve. » J’ai sonné. J’ai dit que je ne savais rien. Et quand on a trouvé la montre chez Nino, j’ai compris qu’on ne tombe pas deux fois d’un accident. Je me suis tu quand même.', 35, { requires: { flags: ['ambroise_absent', 'ambroise_galerie'] }, sets: ['ambroise_aveu'] })
    ],
    presents: [
      Pr('B06', 2, 'Le docteur dit « un peu avant 1 h 30 »… Elle est très exacte. J’ai dû confondre.', { contradiction: true, requiresAsked: 'a1', sets: ['ambroise_appel'] }),
      Pr('B04', 2, 'Je priais. Ailleurs. J’ai oublié l’ardoise.', { contradiction: true, requiresAsked: 'a1', sets: ['ambroise_absent'] }),
      Pr('A07', 1, 'Placide aime cette histoire. Je la lui lis depuis onze ans. Il rit toujours au même endroit.', { sets: ['ambroise_lecture'] }),
      Pr('B11', 2, 'Je suis le seul à avoir la clé, oui. À cause du vide. C’est moi qui réponds de chacun.', { contradiction: true, sets: ['ambroise_grille'] }),
      Pr('B13', 2, 'J’ai écrit : « Est-ce si grave ? » Je signe trop vite. Je réponds trop vite.', { sets: ['ambroise_chapitre'] }),
      Pr('C12', 3, 'Trois clous. C’était un cadeau pour mes vingt ans de charge.', { contradiction: true, sets: ['ambroise_galerie'], mood: 25 }),
      Pr('C03', 3, 'Il y a eu deux appels. J’aurais dû ne pas décrocher. Les deux fois.', { contradiction: true, sets: ['ambroise_absent'], mood: 20 }),
      Pr('C06', 3, '« Comme celle d’un sonneur. » C’est Anselme qui m’avait appris.', { contradiction: true, sets: ['ambroise_galerie'], mood: 25 }),
      Pr('C02', 3, 'Quatorze fils… Côme m’avait dit que tout était neuf. J’ai signé. J’ai laissé monter des enfants, cet été.', { contradiction: true, sets: ['ambroise_cable'], mood: 25 })
    ],
    tooEarly: '« L’office m’attend. »',
    default: '« Je n’ai rien à dire là-dessus. »'
  },
  nino: {
    mood: 40, intro: 'Nino Tellier est assis par terre, dans la bibliothèque, entre deux piles de livres. Il a démonté la serrure de la porte, puis il l’a remontée. « Je voulais pas sortir. Je voulais voir comment elle marchait. »',
    nodes: [
      N('n1', 1, 'Vous entendiez-vous bien avec Anselme ?', 'Toujours. Jamais un mot plus haut que l’autre.'),
      N('n2', 1, 'Que faisiez-vous ici, à Roquevent ?', 'Le juge a dit : la prison ou les moines. J’ai demandé s’il y avait la télé. Il a rigolé.', 5),
      N('n3', 1, 'Qui sait régler l’horloge ?', 'Tout le monde. Anselme montre à tout le monde, même aux enfants. Il dit que l’heure, ça s’apprivoise.', 10)
    ],
    presents: [
      Pr('A13', 1, 'C’est vrai. Samedi, j’ai crié. Il m’avait dit qu’il me laisserait l’horloge, après lui. À moi. J’ai eu peur. Personne m’a jamais rien laissé. J’ai jeté les outils et j’ai dit que je me cassais. Il les a ramassés un par un. Il a juste dit : « À demain. »', { contradiction: true, requiresAsked: 'n1', sets: ['nino_dispute'], confession: 'partielle' }),
      Pr('A03', 1, 'Une montre volée, on la met au fond. Dans une chaussette. Pas comme ça.', { sets: ['nino_sacoche'] }),
      Pr('A05', 1, 'Quarante minutes ? Une horloge qui se dérègle toute seule, elle perd dix secondes. Pas quarante minutes. Quelqu’un a poussé l’aiguille.', { sets: ['nino_aiguille'] }),
      Pr('C04', 3, '« Embrassez-le. » Ça, c’est lui. C’est tellement lui.', { sets: ['nino_lettre'] })
    ],
    tooEarly: '« Je sais pas de quoi vous parlez. »',
    default: '« J’en sais rien. »'
  },
  agnes: {
    mood: 30, intro: 'Le Dr Brandt referme doucement la porte de l’infirmerie. Dedans, frère Placide ronfle. Elle garde un livre serré contre elle. « Parlons bas. Il croit qu’Anselme est parti en voyage. »',
    nodes: [
      N('d1', 1, 'Connaissiez-vous bien Anselme Corbier ?', 'À peine. Un salut dans le cloître.'),
      N('d2', 1, 'Pourquoi avoir écrit « 2 h 20 » ?', 'Parce que la cloche avait sonné. Quarante ans de métier, et j’ai fait confiance à une corde.', 10),
      N('d3', 2, 'Comment lisez-vous l’heure, la nuit ?', 'Par la fenêtre. Le cadran est éclairé. Ma montre est dans la boîte de Séverin, avec toutes les autres.', 5, { requires: { flags: ['z:heure'] } })
    ],
    presents: [
      Pr('B10', 2, 'Il m’avait appris cet alphabet en 1979. On était fiancés. On se parlait à travers une vitrine de café. Puis il est monté ici, et il n’est jamais redescendu. Moi, je monte chaque automne. J’écoute sa cloche. On se dit bonjour. C’était assez. Enfin… c’était ça.', { contradiction: true, requiresAsked: 'd1', sets: ['agnes_fiancee'], confession: 'partielle' }),
      Pr('A07', 1, 'C’est ma voix, oui. « Une page. Pas deux. » Le père en lisait toujours trois.', { sets: ['agnes_bande'] }),
      Pr('A05', 1, 'J’ai noté ce que je voyais. Quarante minutes… Alors ce coup de cloche, je l’ai entendu à trois heures.', { sets: ['agnes_pompe'] }),
      Pr('C09', 3, 'Du cirage bleu. Je l’ai écrit parce que je n’y croyais pas.', { sets: ['agnes_coupure'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je n’ai rien à ajouter. »'
  },
  severin: {
    mood: 30, intro: 'Séverin Maupas range des clés déjà rangées. Derrière lui, sur l’ordinateur de la porterie, la housse est posée de travers. « Vos téléphones sont dans la boîte. Je ne les ai pas regardés. Il y en a un qui vibre. »',
    nodes: [
      N('s1', 1, 'Où étiez-vous cette nuit ?', 'Dans ma cellule. J’ai dormi du premier au dernier coup.'),
      N('s2', 1, 'Anselme avait promis de dénoncer « celui qui ne dort pas la nuit » ?', 'Il plaisantait. Il plaisantait tout le temps.', 10)
    ],
    presents: [
      Pr('B03', 2, 'C’est moi, « moine_noir ». Je joue avec une dame de Reykjavik. Elle me bat. À trois heures sonnées, elle m’a écrit qu’il était 3 h 40. J’ai regardé l’écran, j’ai regardé le clocher. J’ai compris tout de suite. Et je me suis tu, parce qu’il aurait fallu dire ce que je faisais là.', { contradiction: true, requiresAsked: 's1', sets: ['severin_echecs'], confession: 'partielle' }),
      Pr('B04', 2, 'Mon lit était vide… J’avais besoin de réfléchir.', { contradiction: true, sets: ['severin_lit'] }),
      Pr('B02', 2, 'J’ai fermé l’hôtellerie à 22 h 02 et je l’ai ouverte à 5 h 31. Ça, je le jure. Les deux jeunes n’ont pas bougé.', { sets: ['severin_hotellerie'] }),
      Pr('B12', 2, 'Vous avez lu mon guide ? En entier ? Vous êtes le premier.', { sets: ['severin_guide'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Ce n’est pas dans le règlement. »'
  },
  bertille: {
    mood: 30, intro: 'Bertille Sorano est perchée sur son échafaudage, un coton-tige à la main, devant un saint qui n’a encore qu’un œil. Elle ne descend pas. « Je vous écoute. Lui aussi. »',
    nodes: [
      N('b1', 1, 'Avez-vous vu quelque chose, cette nuit ?', 'Rien du tout. J’avais tiré les volets.'),
      N('b2', 1, 'Vous vous plaigniez de la cloche ?', 'Chaque coup me coûtait un centimètre de saint Luc. Anselme venait balayer la poussière lui-même. Il la gardait dans une boîte.', 10)
    ],
    presents: [
      Pr('A05', 1, 'Alors je n’étais pas soûle ! J’ai vu une lumière dans le clocher. Et l’aiguille… la grande aiguille reculait. Doucement, comme si le temps avait oublié quelque chose. J’ai regardé mon verre de liqueur, et je me suis recouchée. Qui m’aurait crue ?', { contradiction: true, requiresAsked: 'b1', sets: ['bertille_aiguille'], confession: 'partielle' }),
      Pr('B07', 2, 'J’ai dit que je n’étais sûre de rien. Ce n’est pas la même chose que rien.', { sets: ['bertille_doute'] }),
      Pr('B02', 2, 'Enfermée à clé, oui. Au début, ça m’amusait.', { sets: ['bertille_porte'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Demandez à saint Luc. »'
  },
  simon: {
    mood: 35, intro: 'Simon Carrère vous reçoit dans son atelier, assis sur une bobine de câble vide. Il se tient au mur, alors qu’il n’y a pas de vent ici. « Il est plus sûr qu’une voiture, ce panier. Je le dis à tout le monde. »',
    nodes: [
      N('m1', 1, 'Où étiez-vous cette nuit ?', 'Ici. J’ai dormi comme une pierre.'),
      N('m2', 1, 'Prenez-vous souvent le panier ?', 'Moi ? … Deux fois par an. Pour le dentiste.', 10)
    ],
    presents: [
      Pr('B04', 2, '« S. C. », c’est moi. J’ai peur du vent. Voilà. Un mécanicien de panier qui a peur du vent. Ignace me garde au fournil, les nuits de tempête. On boit une liqueur, on compte les tuiles. J’étais de service, j’aurais dû être à mon poste.', { contradiction: true, requiresAsked: 'm1', sets: ['simon_fournil'], confession: 'partielle' }),
      Pr('B09', 2, 'Qui a essuyé la manivelle ? On n’essuie jamais la manivelle !', { sets: ['simon_manivelle'] }),
      Pr('C02', 3, 'Quatorze fils. Et moi, je disais « il est neuf ». Je ne l’avais jamais regardé de près. J’avais peur de le regarder.', { sets: ['simon_cable'], mood: 25 }),
      Pr('C07', 3, 'Côme m’a dit que les poseurs étaient venus pendant mon congé. Il m’a décrit leur camion. En bas. Avec les couleurs.', { sets: ['simon_conge'] })
    ],
    tooEarly: '« Je sais pas. »',
    default: '« Moi, c’est le moteur. Le reste, je sais pas. »'
  }
};

const SUS = [['come', 'Côme Daubrée'], ['ambroise', 'Ambroise Vidalenc'], ['nino', 'Nino Tellier'], ['agnes', 'Agnès Brandt'], ['severin', 'Séverin Maupas'], ['bertille', 'Bertille Sorano'], ['simon', 'Simon Carrère']];
export const accusation = {
  intro: 'Dimanche, 17 h passées. Le ciel noircit. La capitaine Ribes attend votre conclusion au pied du rocher. À 18 h, le vent revient pour trois jours. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Anselme Corbier ?', points: 30, choices: SUS, answer: 'come' },
    { id: 'complice', text: 'Qui a aidé {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'come')], answer: 'ambroise' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['chute', 'D’une chute du clocher'], ['pousse', 'Poussé du haut du clocher'], ['manivelle', 'Frappé à la tête avec la manivelle de secours'], ['battant', 'Frappé par la cloche']], answer: 'manivelle' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['clocher', 'En haut du clocher'], ['treuil', 'Dans la chambre du treuil'], ['galerie', 'Dans la galerie nord'], ['cour', 'Dans la cour']], answer: 'treuil' },
    { id: 'quand', text: 'À quelle heure exacte ?', points: 10, choices: [['t0120', '1 h 20'], ['t0130', '1 h 30'], ['t0157', '1 h 57'], ['t0220', '2 h 20'], ['t0300', '3 h']], answer: 't0120' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['cable', 'Parce qu’il allait révéler que l’argent du câble était perdu et que le vieux câble était toujours en place'], ['montre', 'Pour voler sa montre et l’argent de la quête'], ['echecs', 'Pour cacher des parties d’échecs interdites'], ['amour', 'À cause d’un ancien amour'], ['horloge', 'Pour prendre sa place de sonneur']], answer: 'cable' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['suicide', 'On a fait croire à un suicide'], ['cloche', 'On a porté le corps au pied du clocher, retardé l’horloge de quarante minutes, sonné un faux coup de cloche et caché la montre chez Nino Tellier'], ['feu', 'On a provoqué un début d’incendie'], ['vide', 'On a voulu jeter le corps dans le vide']], answer: 'cloche' }
  ]
};

export const solution = {
  summary: 'Côme Daubrée, frère cellérier, a tué Anselme Corbier le dimanche 15 octobre 2028 à 1 h 20, dans la chambre du treuil de Roquevent, en le frappant à la tête avec la manivelle de secours. En mars, Côme avait placé, puis perdu, les 148 000 € donnés pour changer le câble du panier. Il avait fabriqué une fausse facture et laissé en place le câble de 1987. Anselme l’avait découvert et lui laissait jusqu’au matin pour l’avouer. Appelé à 1 h 24, le prieur, Ambroise Vidalenc, a cru à un accident : il a porté le corps au pied du clocher sur la charrette des chèvres. Pendant ce temps, Côme a reculé l’horloge de quarante minutes, caché la montre du mort chez Nino Tellier, puis s’est fait soigner à l’infirmerie en montrant le cadran. À 3 h, heure exacte, sur un second appel de Côme, le prieur a sonné un coup de cloche. Tout le monde a cru entendre la chute.',
  how: 'Un coup unique, par-derrière, avec la manivelle de secours du treuil, à tête hexagonale de 4 cm (B01, B08), essuyée ensuite, alors qu’elle doit toujours rester grasse (B09).',
  why: 'Les 148 000 € du câble ont été placés et perdus (C01). La facture et le certificat sont faux (C07, C11, C05), le câble date de 1987 et s’effiloche (C02, C13). Anselme lui laissait jusqu’à dimanche 9 h (C04) : mercredi, cent vingt pèlerins devaient monter (A11).',
  when: '1 h 20, heure exacte : la bougie de 30 cm, allumée à 21 h, s’est éteinte à 17 cm (A12, A14). Les capteurs du rocher donnent 1:20:42 (C06).',
  staging: 'Ambroise pousse la charrette par la galerie nord, de 1:39 à 1:57 (B02, A04, B11, C12) : le corps est à terre avant la pluie de 2:15 (A03, A08). Au clocher, Côme recule l’horloge de quarante minutes (A05, A09), pour que son arrivée à l’infirmerie, à 2 h 10, semble dater de 1 h 30 (B06, A11). À 3 h, soit 2 h 20 au cadran, Ambroise sonne un coup (C03, C06, A10). Côme a caché la montre dans la sacoche de Nino, puis il la « trouve » en remettant l’horloge à l’heure, avant 5 h (A01, C08).',
  twist: 'Dans un monastère sans montre, il suffit d’une main sur une aiguille pour voler quarante minutes à tout le monde. Aucun témoin de l’heure n’a menti : c’est la cloche. Et le câble qui a hissé les enquêteurs jusqu’à la vérité était justement celui dont Anselme voulait sauver tout le monde.',
  chain: [
    'Vingt psaumes entre 1 h et 2 h au lieu de douze (A09, A14) : cette heure-là a duré cent minutes.',
    'La pompe de l’infirmerie donne l’écart exact : l’horloge a pris 40 minutes de retard (A05).',
    'La pierre est sèche sous le corps (A03) : il était là avant la pluie de 2:15 (A08), donc avant le coup de cloche (A10).',
    'La bougie s’est éteinte à 1 h 20 (A12, A14), sur un sol à losanges : la chambre du treuil (B12, B09).',
    'L’arme est un hexagone de 4 cm : la manivelle de secours, essuyée (B01, B08, B09).',
    'Côme Daubrée a la clé (A06). Son lit est vide à 1 h 15 (B04). Son alibi ne commence qu’à 2 h 10 (B06, A05). Sa coupure vient d’un fil gras, pas d’un verre (C09, C05, B12), et son sang est sur le câble (fouille à la lampe, ADN express).',
    'Ambroise Vidalenc, à l’infirmerie à 1 h 20 (A07), est appelé depuis le treuil à 1:24:40 (C03). Ses sandales ont laissé trois clous dans la galerie (C12), dont lui seul a la clé (B11).',
    'Le mobile : l’argent perdu (C01), la fausse facture (C07, C11), le vieux câble (C02, C13, B10), le délai jusqu’à dimanche 9 h (C04).'
  ],
  eliminations: [
    { suspect: 'ambroise', pieces: ['A07', 'C06'], reason: 'Il n’a pas frappé : sa voix est enregistrée à l’infirmerie, sans coupure, de 1:19:50 à 1:21:40, et le coup tombe à 1:20:42. Mais il a transporté le corps et sonné la cloche : il est le complice.' },
    { suspect: 'nino', pieces: ['B02', 'A06'], reason: 'Enfermé à l’hôtellerie : ni la porte ni les fenêtres n’ont bougé de 22 h 02 à 5 h 31. Il n’a aucune clé.' },
    { suspect: 'agnes', pieces: ['A07', 'A06'], reason: 'Sa voix est sur la même bande, à l’infirmerie, à 1 h 20. Elle n’a pas la clé du treuil.' },
    { suspect: 'severin', pieces: ['B03', 'A06', 'A04'], reason: 'Il joue en direct à la porterie à 1:19:05 et à 1:21:30, à 6 minutes de la chambre du treuil. Il n’en a pas la clé.' },
    { suspect: 'bertille', pieces: ['B02', 'A06'], reason: 'Enfermée à l’hôtellerie, comme Nino. Elle n’a aucune clé.' },
    { suspect: 'simon', pieces: ['B04', 'A04'], reason: 'De 1 h 15 à 1 h 25, il fait le tour du dortoir avec frère Ignace, sans le quitter.' }
  ],
  redHerrings: [
    { what: 'La montre du mort dans la sacoche de Nino Tellier (A01, A03).', resolution: 'L’atelier ne ferme pas (A06, A10). C’est Côme qui l’a « trouvée » (C08). La montre a été volée parce qu’elle seule pouvait démentir la cloche.' },
    { what: 'La dispute de samedi (A13).', resolution: 'Anselme voulait laisser l’horloge à Nino, qui a pris peur.' },
    { what: 'Le coup de cloche de 2 h 20 (A01, A02).', resolution: 'Il date de 3 h, heure exacte, et Anselme était mort depuis cent minutes (A05, C06).' },
    { what: 'Le mécanicien qui ment sur sa nuit (B05).', resolution: 'Il a peur du vent et l’a passée avec le boulanger (B04).' },
    { what: 'Le frère hôtelier au lit vide (B04, C08).', resolution: 'Il jouait aux échecs en ligne à la porterie (B03).' },
    { what: 'Le médecin qui cache qu’elle connaissait la victime (B06).', resolution: 'Elle était sa fiancée en 1979 (B10) ; sa voix est sur la bande (A07).' },
    { what: 'La restauratrice qui n’a « rien vu » (B07).', resolution: 'Elle a vu l’aiguille reculer et a cru avoir trop bu ; elle était enfermée (B02).' }
  ],
  epilogue: [
    'À 18 h, personne n’est monté dans le panier. Simon Carrère y a chargé deux cents kilos de pierres, a fermé les yeux et a lancé le moteur. À mi-hauteur, il y a eu un bruit de harpe. Puis plus rien. Il a fallu longtemps pour entendre les pierres arriver en bas.',
    'L’hélicoptère est venu le mercredi, à l’heure de la Saint-Luc. Côme Daubrée est monté le premier. Il avait laissé deux cents pots de confiture, rangés par année, et une étiquette sur chacun : « Pardon ». Le père Ambroise est monté derrière lui. Il avait demandé à Nino de garder la clé de la galerie.',
    'Ce soir-là, au clocher, un garçon de 22 ans a remis une montre d’argent à l’heure. À la fenêtre de l’infirmerie, une vieille dame attendait. La cloche a sonné neuf coups. Tous à l’heure. Puis, tout doucement, en plus des autres : un, et cinq. Rangée une, place cinq. La première lettre d’« Encore ».'
  ]
};

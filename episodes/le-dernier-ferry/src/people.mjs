// Le Dernier Ferry — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  bourhis: {
    mood: 40, intro: 'Loïc Bourhis vous reçoit dans le bureau vitré de son entrepôt, veste de quart orange neuve sur le dos, une valise près de la porte. « Faites vite, j’ai un rendez-vous. »',
    nodes: [
      N('b1', 1, 'Racontez-moi votre soirée de vendredi.', 'Dîner d’affaires avec Armelle à L’Écume, parti vers 21 h moins dix. Ensuite le Bar des Marées, la belote avec les Cornec, jusqu’à la fermeture. Je n’ai pas quitté la table. Je n’ai pas revu Armelle.'),
      N('b2', 1, 'De quoi avez-vous parlé au dîner ?', 'Des tarifs de la saison. Elle voulait augmenter les frais de criée. On n’était pas d’accord, ça arrive.', 5),
      N('b3', 1, 'Cette valise ?', 'Un déplacement d’affaires. Des clients en Irlande. Ça ne vous regarde pas.', 15),
      N('b4', 2, 'Que sont les lots M-07 ?', 'Mes achats, évidemment. M-07, c’est mon numéro d’acheteur. Les pesées, c’est le peseur qui les fait, pas moi.', 10, { requires: { flags: ['z:pesee'] } }),
      N('b5', 3, 'Il est temps de dire ce qui s’est passé dans le bureau.', 'Je suis monté à dix heures passées. Une dernière chance, je voulais qu’elle comprenne : trente emplois, ma boîte, ma famille. Elle avait le dossier sous la main, elle a dit « lundi, huit heures ». Je l’ai poussée. Juste poussée. Elle est tombée contre le coffre, de travers. Elle ne bougeait plus. J’ai appelé Erwan, parce qu’il savait, lui, pour les chambres froides. J’ai pris le dossier. J’ai oublié mon verre. Ce matin, j’ai brûlé ma veste et j’ai pris un billet. Je n’ai jamais voulu la tuer.', -30, { requires: { flags: ['bourhis_appel', 'adn_gobelet', 'bourhis_ferry'] }, sets: ['bourhis_aveu'] })
    ],
    presents: [
      Pr('A16', 1, 'Oui, il y a eu des mots. Elle parlait de « lundi », de « Affaires maritimes ». Je suis parti pour ne pas m’énerver davantage.', { sets: ['bourhis_dispute'] }),
      Pr('B07', 2, 'Je suis sorti fumer à la reprise, et alors ? Cinq minutes. Peut-être dix.', { contradiction: true, requiresAsked: 'b1', sets: ['bourhis_sortie'], confession: 'partielle' }),
      Pr('B03', 2, 'Des pesées « minorées » ? Allez voir le peseur. Moi, je paie ce qu’on me facture.', { mood: 15 }),
      Pr('@carnet', 2, 'Ce carnet ? Des comptes de rien. « Le D. », c’est… un fournisseur.', { contradiction: true, requiresFlags: ['z:pesee'], sets: ['bourhis_carnet'] }),
      Pr('C10', 3, 'Une demi-heure dehors. J’avais besoin d’air. La veste sous le bras ? J’avais chaud.', { contradiction: true, sets: ['bourhis_bar'] }),
      Pr('C01', 3, 'J’ai appelé Erwan pour le match. On parle toujours foot, lui et moi.', { contradiction: true, sets: ['bourhis_appel'] }),
      Pr('C04', 3, 'Ma veste était déchirée. Je brûle ce que je veux dans mon poêle.', { contradiction: true, sets: ['bourhis_veste'], mood: 20 }),
      Pr('C13', 3, 'Aller simple ? On réserve comme on peut, en janvier. Je reviens quand j’ai fini.', { contradiction: true, sets: ['bourhis_ferry'], mood: 20 }),
      Pr('C07', 3, 'Neuf heures douze, oui. C’était prévu depuis longtemps.', { contradiction: true, sets: ['bourhis_ferry'] }),
      Pr('@resa', 2, 'Un billet de ferry. C’est interdit, maintenant ?', { contradiction: true, sets: ['bourhis_ferry'] })
    ],
    tooEarly: 'Loïc Bourhis regarde sa montre. « Je ne vois pas où vous voulez en venir. »',
    default: '« Ça ne me dit rien. »'
  },
  ledu: {
    mood: 35, intro: 'Erwan Le Du, bonnet de laine, mains rougies par le froid, vous reçoit devant les balances de la criée. Il ne vous regarde pas en face.',
    nodes: [
      N('e1', 1, 'Racontez-moi votre soirée.', 'Le match à la maison, à Kerhuel, avec Nadine. Couché après. Je ne suis pas sorti de la nuit.'),
      N('e2', 1, 'La poignée intérieure de la chambre froide 2 ?', 'Elle forçait. J’aurais dû la changer. C’est ma faute, quelque part.', 10),
      N('e3', 1, 'Qui conduit les Kangoo de la criée ?', 'Il y en a deux. Tout le monde les prend, les clés sont au tableau.', 10),
      N('e4', 2, 'Les tickets de pesée portent votre code.', 'Je valide ce que la balance affiche. Si la balance est déréglée, ce n’est pas moi.', 15, { requires: { flags: ['z:pesee'] } }),
      N('e5', 3, 'Racontez la nuit, Erwan.', 'Il m’a appelé à 22 h 21. Il disait qu’elle était tombée, qu’il y avait du sang, qu’on allait tous les deux en prison pour les pesées. J’ai attendu la fin… non, je suis parti au deuxième but. J’ai pris la Kangoo, le double dans la boîte à gants. Le monte-charge. La 2, parce que la 1 était pleine. J’ai dévissé la poignée en tenant la porte, j’ai laissé ouvert pour que l’alarme parte : on croirait qu’elle était descendue voir. Après, j’ai frotté le coffre. Je n’avais jamais vu de mort.', -30, { requires: { flags: ['ledu_appel', 'ledu_monte'] }, sets: ['ledu_aveu'] })
    ],
    presents: [
      Pr('A03', 1, 'Dévissées ? Peut-être que quelqu’un les avait desserrées avant. Je ne sais pas.', { contradiction: true, requiresAsked: 'e2', sets: ['ledu_vis'] }),
      Pr('B12', 2, 'Je n’ai qu’une clé. La perte de 2025, c’était une vraie perte.', { mood: 15 }),
      Pr('B03', 2, 'Mon code sur les tickets… Tout le monde connaît mon code.', { contradiction: true, requiresFlags: ['z:pesee'], sets: ['ledu_pesee'] }),
      Pr('@carnet', 2, '« Le D. 12 % »… Il y a plein de Le D. dans le Finistère.', { contradiction: true, requiresFlags: ['z:pesee'], sets: ['ledu_carnet'] }),
      Pr('C02', 3, 'Bon. Je suis sorti. Un chalutier m’a appelé pour de la glace.', { contradiction: true, sets: ['ledu_sortie'], confession: 'partielle' }),
      Pr('C01', 3, 'Loïc m’a appelé, oui. Pour… pour le match. Et ensuite, ma borne au relais Centre, c’est la glace, au quai.', { contradiction: true, sets: ['ledu_appel'] }),
      Pr('C06', 3, 'Le monte-charge… Je ne suis pas monté au bureau. Je ne suis pas monté.', { contradiction: true, requiresFlags: ['ledu_appel'], sets: ['ledu_monte'], mood: 20 }),
      Pr('C11', 3, 'Kerdraon dormait. Il ne sait pas ce qu’il a vu.', { contradiction: true, sets: ['ledu_kangoo'] }),
      Pr('B11', 2, 'Le Kerlaz ? Je ne vois pas le rapport.', { mood: 5 })
    ],
    tooEarly: 'Erwan Le Du hausse les épaules. « Je ne comprends pas. »',
    default: '« Je ne sais pas. »'
  },
  herve: {
    mood: 30, intro: 'Hervé Quéré répond par radio depuis la timonerie du Kerlaz, à quai depuis 4 h 40. Voix éraillée, fatigue de trois jours.',
    nodes: [
      N('h1', 1, 'Où étiez-vous vendredi soir ?', 'En mer, sur la zone du Grand Banc, depuis 17 h 30. Rentré à 4 h 40. Je l’ai appris à quai.'),
      N('h2', 1, 'Vos relations avec Armelle ?', 'Divorcés depuis 2021. Sa criée a refusé deux fois mes lots. On ne se parlait plus que par avocats.', 10),
      N('h3', 1, 'L’avez-vous contactée vendredi ?', 'J’ai essayé de l’appeler par satellite vers 20 h, pour la maison. Elle n’a pas décroché.'),
      N('h4', 2, 'Quel est le MMSI du Kerlaz ?', 'Il est sur mon acte de francisation. Demandez à la capitainerie, ils ont tout.')
    ],
    presents: [
      Pr('B11', 2, 'Si vous avez trouvé mon numéro, vous voyez où j’étais.', { sets: ['herve_ais'] }),
      Pr('C03', 3, 'Le Du dit que je lui ai demandé de la glace ? À 38 milles au large, à 23 h ? Je n’avais pas besoin de glace, j’en avais six tonnes.', { sets: ['herve_glace'] })
    ],
    tooEarly: '« Je ne vois pas. Je n’étais pas à terre. »',
    default: '« Je ne sais rien de ça. »'
  },
  maelys: {
    mood: 35, intro: 'Maëlys Cariou vous reçoit dans le bureau de l’adjointe, au rez-de-chaussée. Dossiers alignés, téléphone retourné sur la table.',
    nodes: [
      N('m1', 1, 'Racontez-moi votre soirée.', 'Partie à 20 h, chez moi, puis le cinéma à Kerval. Je ne suis pas revenue à la criée.'),
      N('m2', 1, 'Sur quoi travaillait Armelle Quéré ?', 'Un dossier pour lundi. Elle ne m’en a rien dit. Elle se méfiait de tout le monde, ces derniers temps.', 5),
      N('m3', 1, 'Qui lui succède ?', 'Moi, par intérim. Je sais ce que vous pensez.', 15)
    ],
    presents: [
      Pr('A06', 1, 'Mon badge à 21 h 06… D’accord. Je suis revenue chercher un dossier. Je suis repartie tout de suite. Elle n’était pas là.', { contradiction: true, requiresAsked: 'm1', sets: ['maelys_badge'], confession: 'partielle' }),
      Pr('C08', 3, 'Laure vous l’a dit : j’étais au cinéma à la demie.', { sets: ['maelys_cinema'] }),
      Pr('C09', 3, 'J’ai photographié le dossier « Pesées », oui. Je voulais savoir ce qu’elle préparait. Je le regrette.', { sets: ['maelys_photos'] })
    ],
    tooEarly: '« Je ne vois pas le rapport. »',
    default: '« Aucune idée. »'
  },
  morvan: {
    mood: 30, intro: 'Gaël Morvan vous reçoit au local du comité des pêches, entre deux cartes marines. Il serre les mâchoires.',
    nodes: [
      N('g1', 2, 'Où étiez-vous vendredi soir ?', 'Au conseil municipal, de 20 h 30 à la fin. J’ai pris la parole sur la marina. C’est au procès-verbal.'),
      N('g2', 2, 'Armelle Quéré vous parlait-elle de la criée ?', 'Jamais hors réunion.', 10),
      N('g3', 2, 'Que savez-vous des pesées ?', 'Il y a vingt ans, on arrangeait parfois les pesées des petits bateaux. Plus maintenant. Ce n’est plus mon affaire.', 15, { requires: { flags: ['z:pesee'] } })
    ],
    presents: [
      Pr('B05', 2, 'Vous voyez : 22 h 12, 22 h 31. J’y étais.', { sets: ['morvan_conseil'] }),
      Pr('B03', 2, 'Moins 12 % sur un seul acheteur… Armelle me l’avait dit jeudi. « J’ai une preuve. » Et un rendez-vous de la dernière chance vendredi soir. Je n’ai pas voulu en savoir plus.', { contradiction: true, requiresAsked: 'g2', requiresFlags: ['z:pesee'], sets: ['morvan_confidence'], confession: 'partielle' })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Rien à dire. »'
  },
  kerdraon: {
    mood: 40, intro: 'Patrice Kerdraon, parka de gardien, yeux cernés, vous attend dans la loge à côté de l’armoire à clés.',
    nodes: [
      N('k1', 1, 'Racontez-moi votre service.', 'Prise de service à 22 h moins deux. Rondes à 22 h, minuit, 2 h, 4 h. Je n’ai pas quitté la criée.'),
      N('k2', 1, 'Avez-vous vu un véhicule cette nuit ?', 'Non. Rien. Personne.', 10),
      N('k3', 1, 'Vos relations avec la directrice ?', 'Elle m’avait donné un dernier avertissement en décembre. Pour des rondes. Ça ne veut pas dire que…', 15)
    ],
    presents: [
      Pr('A07', 1, 'Bon. Le passe n’est pas sorti avant 2 h. Je n’ai pas fait les deux premières rondes.', { contradiction: true, requiresAsked: 'k1', sets: ['kerdraon_rondes'], confession: 'partielle' }),
      Pr('A06', 1, 'Le portail à 22 h 05, oui… Je suis allé faire le plein. Vingt minutes.', { contradiction: true, requiresAsked: 'k1', sets: ['kerdraon_sortie'] }),
      Pr('B06', 2, 'La station, 22 h 11. Vous voyez que je n’étais pas à la criée à ce moment-là.', { sets: ['kerdraon_station'] }),
      Pr('C11', 3, 'Je vous ai tout dit. La Kangoo, vers 23 h, jusqu’à la demie.', { sets: ['kangoo'] })
    ],
    tooEarly: '« Je ne comprends pas ce que vous voulez. »',
    default: '« Je ne sais pas. »'
  },
  delorme: {
    mood: 30, intro: 'Marc-Antoine Delorme vous reçoit au bar de l’Amirauté, écharpe rouge, téléphone posé à côté du café.',
    nodes: [
      N('d1', 2, 'Votre soirée ?', 'Dîner, puis une cigarette au bout de la jetée avec ma femme au téléphone. Une heure, à peu près.'),
      N('d2', 2, 'Avez-vous rencontré Armelle Quéré en privé ?', 'Jamais. Tout passait par la presse et les avocats.', 10),
      N('d3', 2, '« Elle ne sera pas toujours là » ?', 'Une maladresse. Je parlais de sa carrière.', 15)
    ],
    presents: [
      Pr('A15', 2, 'Je maintiens. C’était une formule.', { mood: 10 }),
      Pr('B10', 2, '22 h 05 – 23 h 01. Une heure dehors, en janvier, oui. Ma femme et moi avions beaucoup à nous dire.', { sets: ['delorme_hotel'] }),
      Pr('C12', 3, 'Trente-huit minutes sous le phare. Vous avez la preuve. … Et puisque vous creusez : je lui avais proposé de diriger la future marina. Elle m’a ri au nez.', { contradiction: true, requiresAsked: 'd2', sets: ['delorme_tel'], confession: 'partielle' })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Pas de commentaire. »'
  }
};

const SUS = [['bourhis', 'Loïc Bourhis'], ['ledu', 'Erwan Le Du'], ['herve', 'Hervé Quéré'], ['maelys', 'Maëlys Cariou'], ['morvan', 'Gaël Morvan'], ['kerdraon', 'Patrice Kerdraon'], ['delorme', 'Marc-Antoine Delorme']];
export const accusation = {
  intro: 'Samedi soir. Au terminal ferry, la procureure Solenn Le Goff attend votre conclusion, téléphone en main, prête à faire arrêter quelqu’un sur la passerelle. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Armelle Quéré ?', points: 30, choices: SUS, answer: 'bourhis' },
    { id: 'complice', text: 'Qui a aidé {qui} ensuite à maquiller le crime ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'bourhis')], answer: 'ledu' },
    { id: 'comment', text: 'Comment est-elle morte ?', points: 10, choices: [['froid', 'D’hypothermie, enfermée dans la chambre froide'], ['etagere', 'En tombant contre l’étagère de la chambre froide'], ['angle', 'Poussée violemment : sa tempe a heurté l’angle du coffre-fort'], ['frappe', 'Frappée à la tête avec une barre de fer'], ['malaise', 'D’un malaise cardiaque']], answer: 'angle' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['cf2', 'Dans la chambre froide n° 2'], ['bureau', 'Dans son bureau, au 1er étage de la criée'], ['quai', 'Sur le quai des Chalutiers'], ['ecume', 'À la sortie de L’Écume'], ['montecharge', 'Dans le monte-charge']], answer: 'bureau' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t2103', '21 h 03'], ['t2214', '22 h 14'], ['t2306', '23 h 06'], ['t2309', '23 h 09'], ['t0300', 'vers 3 h']], answer: 't2214' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['divorce', 'Pour une affaire de divorce et de maison'], ['marina', 'Pour débloquer le projet de marina'], ['succession', 'Pour prendre sa place à la tête de la criée'], ['avertissement', 'Pour échapper à un licenciement'], ['fraude', 'Pour l’empêcher de dénoncer la fraude au pesage (−12 % sur les lots M-07)']], answer: 'fraude' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['incendie', 'On a tenté de mettre le feu au bureau'], ['chambre', 'On a descendu le corps dans la chambre froide 2, démonté la poignée intérieure et déclenché l’alarme exprès pour faire croire à un enfermement accidentel'], ['noyade', 'On a voulu faire croire à une chute dans le bassin'], ['vol', 'On a simulé un cambriolage du coffre']], answer: 'chambre' }
  ]
};

export const solution = {
  summary: 'Loïc Bourhis, mareyeur, a tué Armelle Quéré le vendredi 15 janvier 2027 vers 22 h 14, dans son bureau au premier étage de la criée de Port-Ennor : il l’a poussée violemment et sa tempe a heurté l’angle du coffre-fort. Elle allait dénoncer lundi aux Affaires maritimes la fraude au pesage dont il profitait (−12 % sur tous ses lots, avec la complicité du peseur juré). Il a appelé Erwan Le Du à 22 h 21, emporté le dossier « Pesées 2026 » et regagné le bar. Le Du est venu avec la Kangoo de service, a descendu le corps par le monte-charge, l’a installé dans la chambre froide 2 avec son double des clés, a démonté la poignée intérieure et laissé la porte ouverte pour déclencher l’alarme de 23 h 09, puis a essuyé l’angle du coffre.',
  how: 'Une poussée violente : la tempe droite heurte l’angle vif du coffre-fort gris anthracite, à hauteur de hanche (B01 ; labo : peinture et sang ; C05). Mort en quelques minutes. Pas d’hypothermie.',
  why: 'La fraude au pesage : les lots de l’acheteur M-07, Marée Bourhis, étaient imprimés 12 % sous leur poids réel (B02, B03, A11), avec le peseur juré payé en conséquence (carnet « Le D. 12 % »). La directrice voulait tout transmettre lundi (C09, A16).',
  when: '22 h 14 : la pendule du bureau, tombée derrière le coffre, s’est arrêtée à cette heure ; la température du corps (23,5 °C à 6 h 00, méthode A14) donne 22 h 15 ; Tanguy voit Bourhis entrer à 22 h 08 ; Bourhis appelle Le Du à 22 h 21 depuis la criée.',
  staging: 'Le corps descendu par le monte-charge à 23 h 05 (C06), installé assis dans la chambre froide 2 ouverte au double des clés à 23 h 06 ; poignée intérieure dévissée porte ouverte (les vis tombent dehors, sous la palette) ; porte laissée ouverte exprès pour que l’alarme envoie à 23 h 09 un SMS au téléphone de la directrice ; porte fermée à 23 h 10 ; angle du coffre essuyé de 23 h 12 à 23 h 20. Le froid retardait la rigidité : le médecin de garde s’y est trompé (2 h – 4 h).',
  twist: 'Le Du n’a pas vu la pendule tombée derrière le coffre. Bourhis a oublié son verre de cidre. Et un matelot de dix-neuf ans, qui fumait sur le pont de l’Ar Vran, a tout vu passer sur le quai.',
  chain: [
    'La chambre froide est ouverte à 23 h 06 (A05) ; la poignée est dévissée de l’extérieur (A03, vis sous la palette) : pas d’accident.',
    'La température du corps (information secrète de la Légiste, A14) date la mort vers 22 h 15, bien avant l’ouverture ; les lividités montrent un corps déplacé (A13).',
    'L’autopsie (B01), le labo (éclats, trace) et le bureau (pendule à 22 h 14, coffre écaillé) placent la mort dans le bureau, contre l’angle du coffre ; le luminol (C05) et le monte-charge (C06) montrent le trajet du corps.',
    'Trois clés ouvrent les chambres froides (B12) : la directrice est morte, le passe reste dans l’armoire (A07). La Kangoo n° 2, confiée au peseur (information de la Cheffe), est au portail à 23 h 02 (Tanguy, Kerdraon C11) ; le peseur garde un double (information de l’Enquêteur de proximité). Le Du part de chez lui à 22 h 40 (C02, B08) et borne à la criée de 22 h 58 à 23 h 24 (C01).',
    'Le Du n’a pas tué : il est à Kerhuel à 22 h 21. C’est Bourhis qui l’appelle à 22 h 21, depuis le relais Centre (criée), alors qu’il a quitté la belote à 22 h 03 (B07, B08) et ne revient payer qu’à 22 h 34 (C10).',
    'La fraude (B02, B03, carnet « Le D. 12 % ») donne le mobile ; le verre du bureau et le gobelet « LOÏC » ont le même ADN (labo) ; la veste orange brûlée (C04) correspond aux fibres du gilet (labo) ; le billet pour Cork (C07, C13) trahit la fuite.'
  ],
  eliminations: [
    { suspect: 'ledu', pieces: ['C01', 'C02'], reason: 'Il n’a pas porté le coup : à 22 h 21, son téléphone reçoit l’appel de Bourhis au relais de Kerhuel, à 18 min de la criée ; il ne part qu’à 22 h 40. Mais il est le complice.' },
    { suspect: 'herve', pieces: ['B11'], reason: 'Le Kerlaz (MMSI 227 018 640, information de l’Analyste) est à 38 milles au large à 22 h 15.' },
    { suspect: 'maelys', pieces: ['C08', 'A04'], reason: 'Billet acheté au Cinéphare à 21 h 28, séance de 21 h 45 à 23 h 40 avec Laure Gourvès, à 12 min de la criée.' },
    { suspect: 'morvan', pieces: ['B05', 'A04'], reason: 'Il parle au conseil municipal à 22 h 12 et vote à 22 h 31, à 10 min à pied de la criée.' },
    { suspect: 'kerdraon', pieces: ['B06', 'A04'], reason: 'Il paie à la station du port à 22 h 11, à 6 min en voiture : impossible d’être au bureau à 22 h 14.' },
    { suspect: 'delorme', pieces: ['C12', 'B10'], reason: 'Au téléphone sous le relais « Pointe du Phare » (jetée seulement) de 22 h 09 à 22 h 47 ; Tanguy le voit fumer au bout de la jetée à 22 h 15.' }
  ],
  redHerrings: ['La marina et la phrase de Delorme (A15).', 'Le mensonge de Maëlys et ses photos du dossier (A10, C09).', 'Les rondes fantômes du gardien (A08).', 'Le divorce et la maison d’Hervé Quéré.'],
  epilogue: [
    'À 19 h 08, sur la passerelle du Roscanvel, deux gendarmes ont demandé ses papiers à Loïc Bourhis. Il a lâché sa valise sans un mot. Il est mis en examen pour violences volontaires ayant entraîné la mort et pour fraude ; Erwan Le Du pour recel de cadavre, modification de scène de crime et complicité de fraude.',
    'Le dossier « Pesées 2026 », retrouvé dans le box 14, est parti lundi matin aux Affaires maritimes, avec la lettre d’Armelle Quéré.',
    'Le dernier ferry de la saison est parti à l’heure, avec une cabine vide. Tanguy Riou, lui, a demandé à être débarqué à la prochaine marée : il veut passer le concours de la gendarmerie maritime.'
  ]
};

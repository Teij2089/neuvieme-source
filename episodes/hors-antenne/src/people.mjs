// Hors antenne — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  castaing: {
    mood: 35, intro: 'Olivier Castaing vous reçoit dans son bureau du 2e, cravate dénouée, les yeux cernés. Sur le bureau, une photo de la remise du Micro d’or. « Tout ce que vous voudrez. Damien était un frère. »',
    nodes: [
      N('o1', 1, 'Racontez-moi votre soirée.', 'Je suis parti à 22 h 31 par la grande porte. J’ai marché en ville, je suis allé dîner à la Brasserie du Théâtre vers 23 h 25. J’écoutais Damien à la radio. Je ne suis jamais revenu dans le bâtiment avant minuit vingt-cinq, quand Rachid m’a appelé.'),
      N('o2', 1, 'Le Micro d’or ?', 'C’est moi qui le lui ai remis, en 2019. La plus belle soirée de l’histoire de cette radio.', 5),
      N('o3', 1, 'Que faisait Damien Royer aux archives ?', 'Aucune idée. Il fouinait partout. C’était son métier, fouiner.', 10),
      N('o4', 2, 'Que savez-vous de Studio Lumen ?', 'Un prestataire de numérisation. Sérieux, local. Je ne m’occupe pas du détail des factures.', 15, { requires: { seen: ['B12'] } }),
      N('o5', 3, 'Il est temps de dire ce qui s’est passé aux archives.', 'Il m’attendait avec deux cafés, comme pour une réunion. Il avait ouvert le carton, il m’a montré les factures une par une, en souriant. Il a dit : « Le 15, ce sera 6 000. » J’ai vu la Région, la prison, mon père. La statuette était sur l’étagère, juste là. Je l’ai prise. Après, je suis resté chez Sylvie, au bureau, je ne savais plus quoi faire. C’est elle qui a eu l’idée du 13. Je suis ressorti par l’escalier à 23 h 19.', 40, { requires: { flags: ['castaing_secours', 'castaing_bouton', 'castaing_argent'] }, sets: ['castaing_aveu'] })
    ],
    presents: [
      Pr('B07', 2, 'Vous voyez bien : 23 h 25, la brasserie. J’écoutais Damien.', { sets: ['castaing_brasserie'] }),
      Pr('B03', 2, 'Une porte de secours qui s’ouvre ? Les techniciens fument dehors, tout le monde le sait.', { contradiction: true, requiresAsked: 'o1', sets: ['castaing_secours'] }),
      Pr('B09', 2, 'J’ai appelé pour dire bravo. C’est interdit, de féliciter son animateur ?', { contradiction: true, sets: ['castaing_standard'], mood: 10 }),
      Pr('@bouton', 2, 'Un bouton. Il y en a des milliers. Je ne vois pas.', { contradiction: true, requiresFlags: ['castaing_secours'], sets: ['castaing_bouton'] }),
      Pr('B13', 2, '« O. C. » ? Il y a d’autres initiales dans cette ville.', { contradiction: true, sets: ['castaing_carnet'], mood: 10 }),
      Pr('C05', 3, 'Ce manteau a vingt ans. Il perd ses boutons depuis des années.', { contradiction: true, sets: ['castaing_bouton'] }),
      Pr('C01', 3, 'Je prêtais de l’argent à Damien. Il avait des dettes de jeu.', { contradiction: true, sets: ['castaing_argent'], mood: 20 }),
      Pr('C03', 3, 'Mon père a monté une petite affaire. Ce n’est pas un crime.', { contradiction: true, sets: ['castaing_lumen'], mood: 20 }),
      Pr('C12', 3, '… Il n’aurait jamais envoyé ça. Damien aimait faire peur, c’est tout.', { contradiction: true, sets: ['castaing_argent'], mood: 20 })
    ],
    tooEarly: 'Olivier Castaing regarde sa montre. « Je ne vois pas où vous voulez en venir. »',
    default: '« Je n’en sais rien. »'
  },
  brunel: {
    mood: 35, intro: 'Sylvie Brunel vous reçoit au bureau de la programmation, devant les écrans de l’automate. Elle a les mains posées à plat sur la table, comme pour les empêcher de bouger.',
    nodes: [
      N('b1', 1, 'À quelle heure avez-vous quitté la radio ?', 'Vers 22 h. J’étais chez moi avant la fin de l’interview de Mme Vernet. Je n’ai rien entendu, rien vu.'),
      N('b2', 1, 'Qui programme l’automate ?', 'Moi. Le technicien peut lancer une urgence, mais la grille, c’est moi. Depuis ce bureau.', 10),
      N('b3', 2, 'Que s’est-il passé à 23 h 24 sur PROG-2 ?', 'Je… Il y a peut-être une erreur de l’automate. Ça arrive.', 20, { requires: { flags: ['z:insertion'] } }),
      N('b4', 3, 'Dites-nous la vérité, madame Brunel.', 'Olivier m’a écrit à 22 h 52 : « Ouvre. » J’ai ouvert la porte de secours à 23 h 02. Je croyais qu’il allait payer, et que ce serait fini. À 23 h 10, il est entré dans mon bureau, blanc, les mains vides. Il a dit : « Je ne voulais pas. » J’ai pensé aux auditeurs, au silence de 23 h 30. J’ai cherché le vendredi d’avant et j’ai mis le segment 3. Je savais qu’il y avait de la pluie dessus. Je n’ai pas pensé à la pluie.', 35, { requires: { flags: ['brunel_prog', 'brunel_sms'] }, sets: ['brunel_aveu'] })
    ],
    presents: [
      Pr('A05', 1, 'Mon badge… Je suis peut-être sortie par la cour. Je ne sais plus.', { contradiction: true, requiresAsked: 'b1', sets: ['brunel_badge'], confession: 'partielle' }),
      Pr('B06', 2, 'D’accord, 23 h 52. J’ai travaillé tard. Je ne voulais pas qu’on croie que…', { contradiction: true, sets: ['brunel_tard'] }),
      Pr('B02', 2, 'PROG-2, c’est mon poste, mais n’importe qui peut s’y asseoir.', { contradiction: true, requiresFlags: ['z:insertion'], sets: ['brunel_prog'] }),
      Pr('C02', 3, 'Ma session… J’ai oublié de la fermer. Quelqu’un s’en est servi.', { contradiction: true, sets: ['brunel_prog'] }),
      Pr('C09', 3, '« Ouvre. » « Passe le 13. »… Je ne veux plus répondre.', { contradiction: true, sets: ['brunel_sms'], mood: 25 }),
      Pr('C13', 3, 'Une bouteille d’eau, à 23 h 49. Oui. J’étais encore là.', { sets: ['brunel_eau'] })
    ],
    tooEarly: '« Je ne vois pas le rapport. »',
    default: '« Je ne sais pas. »'
  },
  garnier: {
    mood: 40, intro: 'Léo Garnier vous reçoit dans la salle de garde à vue, son avocate à côté de lui. Il n’a pas dormi.',
    nodes: [
      N('g1', 1, 'Avez-vous quitté la régie technique ?', 'Non. Pas avant l’alarme de 23 h 44. Je n’ai pas le droit de quitter la console pendant un direct.'),
      N('g2', 1, 'Vos empreintes sur la statuette ?', 'À 16 h, je l’ai portée aux archives, à pleines mains, pour la photo du site. C’est noté.', 5),
      N('g3', 1, 'Royer vous en voulait ?', 'Il a demandé mon renvoi en octobre. Pour dix secondes de blanc. Mais je ne l’aurais jamais touché.', 10)
    ],
    presents: [
      Pr('A05', 1, 'Bon. Oui, j’ai badgé à 23 h 15. Je suis monté chercher un disque pour la nuit, sans le dire : c’est une faute, on peut être renvoyé pour ça. La porte de la réserve était fermée, il y avait de la lumière dessous. J’ai cru que Damien cherchait un disque, je ne voulais pas me faire prendre. Je suis redescendu tout de suite.', { contradiction: true, requiresAsked: 'g1', sets: ['garnier_archives'], confession: 'partielle' }),
      Pr('A14', 1, 'Vous voyez : 23 h 04, 23 h 06, j’étais à ma console. Et rien entre 23 h 12 et 23 h 19 : c’est le disque.', { sets: ['garnier_console'] }),
      Pr('A12', 1, 'C’est écrit : 16 h. Sylvie l’a noté elle-même sur l’inventaire.', { sets: ['garnier_16h'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  dupuy: {
    mood: 30, intro: 'Margaux Dupuy vous reçoit à la rédaction, au milieu des conducteurs de la semaine. Elle a les yeux rouges.',
    nodes: [
      N('m1', 1, 'Votre soirée ?', 'La rédaction toute la soirée, sauf la cigarette dans la cour, de 23 h à 23 h 10. À 23 h 31, je l’ai entendu reprendre l’antenne. À 23 h 44, le silence.'),
      N('m2', 1, 'Vos relations avec Damien ?', 'Compliquées. Il signait mon travail. Mais c’était le meilleur à l’antenne.', 10),
      N('m3', 2, 'Vous comptiez partir ?', 'J’avais écrit ma démission jeudi. Je ne l’ai jamais envoyée. Maintenant, je ne sais plus.', 15, { requires: { flags: ['z:voix'] } })
    ],
    presents: [
      Pr('B06', 2, 'La caméra de la cour : vous voyez, je n’ai pas bougé.', { sets: ['dupuy_cour'] }),
      Pr('A07', 1, 'Paul Arnaud… C’était l’invité du 13. Je ne l’ai pas entendu, j’écoutais d’une oreille. Mon Dieu.', { requiresFlags: ['z:voix'], sets: ['dupuy_arnaud'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  valade: {
    mood: 30, intro: 'Thomas Valade vous reçoit au studio B, casque autour du cou, entre deux flashs.',
    nodes: [
      N('t1', 1, 'Votre soirée ?', 'Le flash de 23 h au studio B, puis la rédaction jusqu’à minuit. Je n’ai pas parlé à Damien de la soirée.'),
      N('t2', 1, 'Vous aviez accès aux archives ?', 'Non, mon badge ne les ouvre pas.', 5)
    ],
    presents: [
      Pr('A08', 1, 'D’accord. À 21 h 50, il m’a coincé dans le couloir. Il avait trouvé trois dépêches que j’avais recopiées. Il voulait en parler à l’antenne la semaine prochaine.', { contradiction: true, requiresAsked: 't1', sets: ['valade_dispute'], confession: 'partielle' }),
      Pr('B05', 2, '23 h 06 et 30 secondes, l’automate le dit. Je ne vole pas.', { sets: ['valade_flash'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Pas de commentaire. »'
  },
  benali: {
    mood: 25, intro: 'Rachid Benali vous reçoit à la banque d’accueil, un thermos de café devant lui.',
    nodes: [
      N('r1', 1, 'Votre soirée ?', 'Ici, toute la nuit. Sauf pour monter avec Mme Vernet chercher son écharpe, vers 23 h 20. Le studio A était vide.'),
      N('r2', 1, 'Royer vous avait fait du tort ?', 'Il m’a fait passer de nuit, l’an dernier, pour une blague. Je ne lui en voulais plus.', 10)
    ],
    presents: [
      Pr('B06', 2, 'La caméra le dit mieux que moi.', { sets: ['benali_hall'] }),
      Pr('B09', 2, 'Le directeur, à 23 h 35. Ça m’a étonné : il n’appelle jamais le standard.', { sets: ['benali_appel'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  vernet: {
    mood: 30, intro: 'Élodie Vernet vous reçoit au bar de l’Hôtel du Parc, son écharpe sur les genoux.',
    nodes: [
      N('e1', 1, 'L’interview ?', 'Dans la bonne humeur. C’est un professionnel.'),
      N('e2', 1, 'Pourquoi être revenue ?', 'Mon écharpe, oubliée au studio A. Le veilleur m’a accompagnée. Le studio était vide.', 5)
    ],
    presents: [
      Pr('A08', 1, 'Bon. Pendant la pause, il m’a dit à l’oreille qu’il « savait des choses » sur mon éditeur. Je n’ai rien répondu. Je suis partie dès la fin.', { contradiction: true, requiresAsked: 'e1', sets: ['vernet_pause'], confession: 'partielle' }),
      Pr('B08', 2, 'Le taxi : 22 h 46, 23 h 12, 23 h 27. J’étais à l’hôtel quand… quand c’est arrivé.', { sets: ['vernet_taxi'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  }
};

const SUS = [['castaing', 'Olivier Castaing'], ['brunel', 'Sylvie Brunel'], ['garnier', 'Léo Garnier'], ['dupuy', 'Margaux Dupuy'], ['valade', 'Thomas Valade'], ['benali', 'Rachid Benali'], ['vernet', 'Élodie Vernet']];
export const accusation = {
  intro: 'Samedi, 17 h passées. Dans son bureau de l’hôtel de police, la commissaire Anne Rouvière attend votre conclusion : à 18 h, la garde à vue de Léo Garnier expire. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Damien Royer ?', points: 30, choices: SUS, answer: 'castaing' },
    { id: 'complice', text: 'Qui a aidé {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'castaing')], answer: 'brunel' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['chute', 'D’une chute dans la réserve'], ['statuette', 'Frappé à la tête avec le socle du Micro d’or'], ['pied', 'Frappé avec un pied de micro'], ['malaise', 'D’un malaise']], answer: 'statuette' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['studioA', 'Au studio A'], ['archives', 'Aux archives, dans la réserve des disques'], ['secours', 'Sur le palier de secours'], ['prog', 'Au bureau de la programmation']], answer: 'archives' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t2303', '23 h 03'], ['t2306', '23 h 06'], ['t2319', '23 h 19'], ['t2331', '23 h 31'], ['t2344', '23 h 44']], answer: 't2306' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['chantage', 'Parce que Royer le faisait chanter sur le détournement des subventions (Studio Lumen)'], ['renvoi', 'Parce que Royer avait demandé son renvoi'], ['plagiat', 'Pour empêcher Royer de révéler un plagiat'], ['livre', 'Pour venger un livre éreinté'], ['prix', 'Pour récupérer le Micro d’or']], answer: 'chantage' },
    { id: 'mise', text: 'Comment a-t-on maquillé l’heure du crime ?', points: 15, choices: [['montre', 'On a avancé la montre de la victime'], ['direct', 'On a diffusé à 23 h 31, comme un direct, un enregistrement de l’émission du 13 novembre'], ['imitation', 'Quelqu’un a imité sa voix au micro'], ['deplacement', 'On a déplacé le corps du studio A aux archives']], answer: 'direct' }
  ]
};

export const solution = {
  summary: 'Olivier Castaing, directeur de Radio Valcroze, a tué Damien Royer le vendredi 20 novembre 2026 à 23 h 06, dans la réserve des disques des archives, en le frappant à la tête avec le socle du Micro d’or. Royer le faisait chanter depuis septembre : il avait découvert que Castaing détournait les subventions de la radio par les fausses factures de Studio Lumen. Sorti par l’entrée principale à 22 h 31, Castaing est revenu par l’escalier de secours, que Sylvie Brunel, sa compagne, lui a ouvert de l’intérieur à 23 h 02. Après le crime, Brunel a glissé dans l’automate, à 23 h 24, un enregistrement de l’émission du 13 novembre, diffusé à 23 h 31 comme un direct : tout le monde a cru Royer vivant jusqu’à 23 h 44, à l’heure où Castaing dînait à la brasserie.',
  how: 'Un coup unique sur le côté gauche de la tête avec le socle carré (9 cm, marbre noir) du Micro d’or, posé sur l’étagère des archives depuis 16 h (B01, A12, A03).',
  why: 'Castaing avait fait payer à la radio 186 000 € de fausses factures par Studio Lumen, société au nom de son père et domiciliée chez lui (B12, C03). Royer l’avait découvert et exigeait 4 000 € par mois (C12, C01, B13). La Région contrôlait les comptes le 1er décembre (C04).',
  when: '23 h 06 : la montre de Royer détecte la chute à 23:06:14, puis plus un pas (A09) ; l’autopsie situe la mort entre 23 h et 23 h 15 (B01).',
  staging: 'À 23:24:10, depuis le poste PROG-2, Sylvie Brunel insère dans la grille le troisième segment de l’émission du 13 novembre (B02, C02), diffusé de 23:31:40 à 23:44:00 (A07). On y entend l’invité du 13, Paul Arnaud (A10), et la pluie du 13 (B11, C06). Castaing s’installe à la brasserie à 23 h 25 (B07), appelle le standard à 23 h 35 (B09) et se dit « à l’écoute » (A11).',
  twist: 'Le directeur s’était fabriqué un alibi parfait pour 23 h 31. Mais une montre a compté les pas, une invitée n’était pas la bonne, et il ne pleuvait pas sur Valcroze ce soir-là.',
  chain: [
    'La montre de la victime : chute à 23:06:14, plus un pas ensuite (A09). La voix de 23 h 31 reçoit Paul Arnaud, invité du 13 (A07, A10, A08) : c’est un enregistrement.',
    'L’arme est le Micro d’or (A01, A03, A12, B01). Les empreintes de Garnier datent de 16 h (A12) ; il est à sa console à 23 h 06 (A14).',
    'L’automate a reçu le fichier du 13 à 23:24:10 depuis PROG-2 (B02) ; il ne pleuvait pas le 20 (B11).',
    'La porte coupe-feu du 2e, qui ne s’ouvre que de l’intérieur, s’ouvre à 23:02:10 et 23:19:05 (B03) ; ni l’impasse ni l’escalier ne sont filmés (A04, B06). Castaing ne repasse pas le portique (A05) et n’est revu nulle part avant 0 h 25 (B06). Son alibi commence à 23 h 25 (B07).',
    'Le bouton de son manteau est sur le palier de secours (fouille à la lampe, C05, C11) ; l’ADN express (ou les fibres du socle) le place sur l’arme.',
    'Brunel est à PROG-2 de 21 h 41 à 23 h 49 (C02), ne sort qu’à 23 h 52 (A05) ; Castaing lui écrit « 23 h. Escalier. Ouvre. » puis « Passe le 13. » (C09).',
    'Le mobile : Studio Lumen (B12, C03), le chantage (C12, B13), les virements (C01), le contrôle de la Région (C04).'
  ],
  eliminations: [
    { suspect: 'brunel', pieces: ['C09', 'C02'], reason: 'Elle n’a pas frappé : elle ouvre la porte et reste à PROG-2 ; c’est Castaing qui entre aux archives. Mais elle est la complice.' },
    { suspect: 'garnier', pieces: ['A14', 'A12', 'A04'], reason: 'À sa console à 23:04:30 et 23:06:40, à 3 minutes des archives ; ses empreintes datent du transport de 16 h.' },
    { suspect: 'dupuy', pieces: ['B06', 'A06'], reason: 'Dans la cour, filmée, de 23 h 00 à 23 h 10 ; son badge n’ouvre pas les archives.' },
    { suspect: 'valade', pieces: ['B05', 'A10', 'A04'], reason: 'À l’antenne jusqu’à 23:06:30 ; pas aux archives avant 23 h 08 ; son badge ne les ouvre pas.' },
    { suspect: 'benali', pieces: ['B06', 'A06'], reason: 'Au hall, filmé, toute la soirée sauf de 23 h 20 à 23 h 26 ; il n’a pas le badge des archives.' },
    { suspect: 'vernet', pieces: ['B08', 'B06'], reason: 'En taxi puis à son hôtel de 22 h 46 à 23 h 19 ; elle n’a pas de badge.' }
  ],
  redHerrings: ['Les empreintes du technicien sur la statuette et son absence de 23 h 15 (A05, A12).', 'La dispute de Valade sur ses dépêches recopiées (A08).', 'L’invitée éreintée et sa mystérieuse pause (A08).', 'La rancune du veilleur relégué de nuit.', 'La démission jamais envoyée de la productrice.'],
  epilogue: [
    'À 17 h 40, Olivier Castaing a demandé à appeler son père avant de suivre les policiers. Il est mis en examen pour meurtre et détournement de fonds publics ; Sylvie Brunel pour complicité et modification des preuves. Léo Garnier est sorti à 17 h 55, sans un mot, et il est allé prendre son service.',
    'La Région a porté plainte. Studio Lumen n’avait jamais acheté un seul magnétophone.',
    'Le vendredi suivant, à 22 h, Margaux Dupuy a ouvert l’antenne de « Nuit blanche ». Elle a dit : « Ce soir, tout est en direct. »'
  ]
};

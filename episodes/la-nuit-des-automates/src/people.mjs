// La Nuit des Automates — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  kessler: {
    mood: 35, intro: 'Bastien Kessler vous reçoit à l’atelier, tablier gris, une loupe d’horloger sur le front. Une valise de cuir est posée près de l’établi. « Je dois être à Genève ce soir pour un client. »',
    nodes: [
      N('k1', 1, 'Racontez-moi votre soirée.', 'La démonstration à 21 h 30 avec Odile, puis je suis redescendu emballer mes outils, à 22 h 20. Je n’ai pas quitté l’atelier avant 23 h 30. Je n’ai pas revu Odile.'),
      N('k2', 1, 'Comment allait le « Joueur de dames » ?', 'Parfaitement. Un an de travail. Il a joué sa partie sans une erreur devant deux cents personnes.', 5),
      N('k3', 1, 'Qui remonte l’horloge de la tour ?', 'Moi, chaque samedi à 9 h. La clé ne quitte jamais la tour.', 5),
      N('k4', 2, 'Pourquoi avoir fait repousser la radiographie ?', 'Une radio aurait déréglé le mécanisme avant le gala. C’est une précaution de métier.', 15, { requires: { flags: ['romane_radio'] } }),
      N('k5', 3, 'Il est temps de dire ce qui s’est passé dans la tour.', 'Elle m’attendait devant le mécanisme, le téléphone à la main. Elle avait ouvert la platine. Elle a dit « plainte lundi ». J’ai vu le Joueur, Genève, la prison, tout. La clé était au clou. Je ne me souviens pas de l’avoir prise. Après, j’ai appelé Victor. Il est venu à minuit, on l’a descendue au pied de l’escalier, pour la chute. Fernand avait tout vu de sa loge. Il voulait de l’argent. Je n’ai pas su faire autrement. Je n’ai jamais su faire autrement.', -30, { requires: { flags: ['kessler_appel', 'kessler_photo', 'kessler_train'] }, sets: ['kessler_aveu'] })
    ],
    presents: [
      Pr('B02', 2, 'Vingt minutes… J’ai dû monter chercher un tournevis à la régie. Je ne regarde pas l’heure quand je travaille.', { contradiction: true, requiresAsked: 'k1', sets: ['kessler_sortie'], confession: 'partielle' }),
      Pr('B03', 2, 'Un tablier gris ? Il y en a dix dans le musée. Et ce n’est pas forcément moi.', { contradiction: true, requiresFlags: ['z:photo'], sets: ['kessler_photo'] }),
      Pr('B05', 2, 'Odile avait des doutes sur tout. C’était son métier.', { mood: 10 }),
      Pr('B11', 2, 'Fernand m’écrivait souvent. Il s’ennuyait la nuit.', { contradiction: true, sets: ['kessler_roux'], mood: 20 }),
      Pr('@carnet', 2, 'Ce carnet n’est pas à moi. Des notes de travail, des calculs…', { contradiction: true, requiresFlags: ['carnet_copie'], sets: ['kessler_carnet'] }),
      Pr('C01', 3, 'J’ai appelé Victor pour un client, un rendez-vous à Genève. Rien d’autre.', { contradiction: true, sets: ['kessler_appel'] }),
      Pr('C04', 3, 'Une vente privée, un ancien client. Je ne vous dois aucune explication sur mes affaires.', { contradiction: true, sets: ['kessler_argent'], mood: 20 }),
      Pr('C06', 3, 'Une copie ? Alors on me l’a volé pendant le transport. Je… je ne comprends pas.', { contradiction: true, sets: ['kessler_copie'] }),
      Pr('C07', 3, 'Un aller simple, oui. Je verrai pour le retour.', { contradiction: true, sets: ['kessler_train'], mood: 20 })
    ],
    tooEarly: 'Bastien Kessler range une pince dans sa valise. « Je ne vois pas où vous voulez en venir. »',
    default: '« Ça ne me dit rien. »'
  },
  ambert: {
    mood: 35, intro: 'Victor Ambert vous reçoit par téléphone, depuis sa boutique de Pontaurel. Une horloge comtoise sonne derrière lui. Il prend son temps pour répondre.',
    nodes: [
      N('v1', 1, 'Où étiez-vous dans la nuit de samedi à dimanche ?', 'Chez moi, au-dessus de la boutique, à Pontaurel. Je n’ai pas quitté Pontaurel de la nuit.'),
      N('v2', 1, 'Connaissez-vous le musée Lacombe ?', 'Comme tout le monde dans la vallée. Je n’y vais jamais : Mme Marchal n’aimait pas les marchands.', 10),
      N('v3', 2, 'Connaissez-vous Bastien Kessler ?', 'Un bon artisan. Je lui ai vendu des outils anciens, il y a des années.', 10),
      N('v4', 3, 'Racontez la nuit, Monsieur Ambert.', 'Il m’a appelé à dix heures cinquante-deux. Il a dit : « Elle sait, et elle ne dira plus rien. » J’ai attendu que le gala se vide, j’ai pris la camionnette. Il m’a ouvert la cour. On l’a descendue de la tour par l’escalier de bois, jusqu’au pied du grand escalier. J’ai pris le sac et le cahier, parce qu’il y avait tout dedans. Je n’ai jamais touché à cette femme vivante. Je voulais seulement ma commission.', -30, { requires: { flags: ['ambert_peage', 'ambert_sac'] }, sets: ['ambert_aveu'] })
    ],
    presents: [
      Pr('B12', 2, 'Un déjeuner d’affaires avec M. Delattre, oui. On estime des collections, c’est mon métier.', { sets: ['ambert_delattre'] }),
      Pr('C02', 3, 'Le péage… J’ai fait un tour. J’avais besoin de rouler. Ça arrive, la nuit.', { contradiction: true, requiresAsked: 'v1', sets: ['ambert_peage'], confession: 'partielle' }),
      Pr('C11', 3, '« Dans 5 min. Cour. » … Je livrais une pendule. Une livraison tardive.', { contradiction: true, sets: ['ambert_sms'] }),
      Pr('C05', 3, 'La Galerie Stalder est une cliente. Je ne vois pas le mal.', { contradiction: true, sets: ['ambert_stalder'], mood: 20 }),
      Pr('C09', 3, 'Ce sac… Quelqu’un l’a mis dans ma camionnette. Je ne la ferme jamais.', { contradiction: true, sets: ['ambert_sac'], mood: 20 }),
      Pr('C04', 3, 'Une commission, c’est légal. Les commissions, c’est mon métier.', { mood: 10 })
    ],
    tooEarly: '« Je ne vois pas le rapport avec moi. »',
    default: '« Aucune idée. »'
  },
  clemence: {
    mood: 30, intro: 'Clémence Marchal vous reçoit dans le hall de l’Hôtel des Horlogers, les yeux rougis, un sac de voyage à ses pieds.',
    nodes: [
      N('c1', 1, 'Racontez-moi votre soirée.', 'Je suis restée au buffet jusqu’à 22 h 50, puis j’ai pris un taxi pour l’hôtel. Je ne me suis pas disputée avec ma mère. On parlait, c’est tout.'),
      N('c2', 1, 'De quoi parliez-vous ?', 'De mon studio. De mes projets.', 10),
      N('c3', 1, 'Qui hérite ?', 'Moi, je suppose. Je sais ce que vous pensez.', 15)
    ],
    presents: [
      Pr('A09', 1, 'D’accord. On s’est disputées. Je lui ai demandé de se porter garante d’un prêt, elle a refusé. Ce sont les derniers mots qu’on s’est dits.', { contradiction: true, requiresAsked: 'c1', sets: ['clemence_dispute'], confession: 'partielle' }),
      Pr('B08', 2, 'Vous voyez : 22 h 57, le taxi.', { sets: ['clemence_taxi'] }),
      Pr('B03', 2, 'Le buffet, à 22 h 37 et 22 h 52 en vrai ? Je n’avais pas bougé.', { sets: ['clemence_photos'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  delattre: {
    mood: 30, intro: 'Arnaud Delattre vous reçoit à la mairie, dans son bureau d’adjoint, écharpe tricolore pliée sur la table.',
    nodes: [
      N('d1', 1, 'Votre soirée ?', 'La tombola, de 22 h 35 à 22 h 50, sur l’estrade. Avant, les discours ; après, les remerciements. Je n’ai jamais rencontré Victor Ambert, si c’est la question.'),
      N('d2', 1, 'Le projet de vente du bâtiment ?', 'Un projet d’avenir. Odile s’y opposait. On en débattait, démocratiquement.', 10)
    ],
    presents: [
      Pr('B12', 2, 'Un déjeuner… Oui, en janvier. Il devait estimer les collections avant la vente. Je ne voulais pas qu’Odile l’apprenne.', { contradiction: true, requiresAsked: 'd1', sets: ['delattre_ambert'], confession: 'partielle' }),
      Pr('A10', 1, 'Quarante lots, le programme le dit. Je n’ai pas lâché le micro.', { sets: ['delattre_tombola'] }),
      Pr('C08', 3, 'Le maire les a comptés, vous voyez.', { sets: ['delattre_maire'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Pas de commentaire. »'
  },
  sabine: {
    mood: 30, intro: 'Sabine Roche vous reçoit dans son salon, appuyée sur sa canne, un album du musée ouvert sur les genoux.',
    nodes: [
      N('s1', 1, 'Votre soirée ?', 'La table d’honneur, à côté du maire, de 22 h 15 à 23 h. Avec ma hanche, je ne monte plus les escaliers. Odile ne m’a rien écrit de la soirée.'),
      N('s2', 1, 'Les comptes des Amis du musée ?', 'Il manque 8 000 €. Une erreur de trésorier, rien de plus. Odile voulait un contrôle. Elle avait raison.', 15)
    ],
    presents: [
      Pr('B06', 2, 'Oui… Elle m’a écrit à 21 h 58. « Ce n’est pas le nôtre. » Je n’ai pas compris, et j’ai eu peur du scandale. Je n’ai rien dit.', { contradiction: true, requiresAsked: 's1', sets: ['sabine_sms'], confession: 'partielle' }),
      Pr('C08', 3, 'Le maire vous l’a dit : je n’ai pas bougé.', { sets: ['sabine_maire'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas, jeune homme. »'
  },
  yanis: {
    mood: 35, intro: 'Yanis Belkacem vous reçoit dans un studio au-dessus de la boulangerie, carton de déménagement ouvert, l’air las.',
    nodes: [
      N('y1', 1, 'Votre soirée ?', 'Au Balancier, toute la soirée. Je ne me suis pas approché du musée. Pas après ce qu’elle m’a fait.'),
      N('y2', 1, 'Pourquoi avez-vous été renvoyé ?', 'Des visites privées le soir. Pour des touristes suisses. Je ne volais rien, je racontais les automates.', 10),
      N('y3', 1, 'Connaissez-vous le code de service ?', 'Comme tous les guides. Personne ne l’a jamais changé.', 10)
    ],
    presents: [
      Pr('A08', 1, 'Bon. J’ai sonné à la cour vers 22 h 15. Je voulais lui parler, pour les prud’hommes. Le gardien m’a renvoyé. Je suis allé au Balancier.', { contradiction: true, requiresAsked: 'y1', sets: ['yanis_cour'], confession: 'partielle' }),
      Pr('B09', 2, 'Vous voyez : 22 h 35, 22 h 52, 23 h 10.', { sets: ['yanis_cb'] }),
      Pr('C10', 3, 'Marco vous l’a dit.', { sets: ['yanis_barman'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  romane: {
    mood: 30, intro: 'Romane Thiébaut vous reçoit dans la régie, registres empilés, le visage défait par la découverte du gardien.',
    nodes: [
      N('r1', 1, 'Votre soirée ?', 'Le vestiaire avec Lison, de 22 h 20 à 23 h. Odile n’avait aucun doute sur l’automate, si c’est ce que vous cherchez : elle était fière de ce retour.'),
      N('r2', 1, 'Vous connaissez le code de service ?', 'Bien sûr. Je suis régisseuse.', 5),
      N('r3', 1, 'Vous vouliez son poste ?', 'Oui. Ce n’est pas un crime.', 15)
    ],
    presents: [
      Pr('B05', 2, 'D’accord. En janvier, elle m’a fait commander une radiographie. Bastien l’a fait repousser. Je n’ai pas insisté : j’aurais dû.', { contradiction: true, requiresAsked: 'r1', sets: ['romane_radio'], confession: 'partielle' }),
      Pr('B03', 2, 'Le vestiaire à 22 h 38 et 22 h 41 en vrai : Lison et moi.', { sets: ['romane_photos'] }),
      Pr('B10', 2, 'Je venais chercher le registre des prêts. Il était au pied de l’escalier. J’ai cru… qu’il était tombé, lui aussi.', { sets: ['romane_roux'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  }
};

const SUS = [['kessler', 'Bastien Kessler'], ['ambert', 'Victor Ambert'], ['clemence', 'Clémence Marchal'], ['delattre', 'Arnaud Delattre'], ['sabine', 'Sabine Roche'], ['yanis', 'Yanis Belkacem'], ['romane', 'Romane Thiébaut']];
export const accusation = {
  intro: 'Dimanche, fin d’après-midi. Sur le quai de la gare de Sainte-Aurèle, la procureure Agnès Delvaux attend votre conclusion, téléphone en main, prête à faire arrêter quelqu’un sur le quai. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Odile Marchal ?', points: 30, choices: SUS, answer: 'kessler' },
    { id: 'complice', text: 'Qui a aidé {qui} ensuite à maquiller le crime ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'kessler')], answer: 'ambert' },
    { id: 'comment', text: 'Comment est-elle morte ?', points: 10, choices: [['chute', 'D’une chute dans l’escalier de pierre'], ['poussee', 'Poussée du haut de l’escalier'], ['cle', 'Frappée à la tête avec la clé de remontage de l’horloge'], ['maillet', 'Frappée avec un maillet de l’atelier'], ['malaise', 'D’un malaise']], answer: 'cle' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['escalier', 'Dans l’escalier de la mezzanine'], ['tour', 'Dans la tour de l’horloge'], ['atelier', 'À l’atelier de restauration'], ['cour', 'Dans la cour de service'], ['salle', 'Dans la Grande Salle']], answer: 'tour' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t2231', '22 h 31'], ['t2241', '22 h 41'], ['t2248', '22 h 48'], ['t2355', '23 h 55'], ['t0030', 'vers 0 h 30']], answer: 't2241' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['heritage', 'Pour l’héritage'], ['vente', 'Pour débloquer la vente du bâtiment'], ['comptes', 'Pour cacher un trou dans les comptes des Amis du musée'], ['poste', 'Pour prendre son poste'], ['copie', 'Pour cacher que l’automate exposé était une copie et l’original vendu à Genève']], answer: 'copie' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['vol', 'On a simulé un vol de l’automate'], ['escalier', 'On a descendu le corps de la tour pour le déposer au pied de l’escalier de pierre, comme après une chute, et emporté son sac et son cahier'], ['incendie', 'On a tenté de mettre le feu à l’atelier'], ['fuite', 'On a fait croire qu’elle était partie en voyage']], answer: 'escalier' }
  ]
};

export const solution = {
  summary: 'Bastien Kessler, restaurateur d’automates, a tué Odile Marchal le samedi 20 février 2027 à 22 h 41, dans la tour de l’horloge du musée Lacombe, en la frappant à la tête avec la clé de remontage de l’horloge. Elle venait de découvrir que le « Joueur de dames » rendu au musée était une copie : il avait vendu l’original à Genève par l’intermédiaire de Victor Ambert, antiquaire à Pontaurel. Il a appelé Ambert à 22 h 52. À minuit, les deux hommes ont descendu le corps au pied de l’escalier de pierre pour faire croire à une chute, et Ambert a emporté le sac et le cahier de la conservatrice. Le dimanche, le gardien Fernand Roux, qui avait vu la camionnette, a voulu faire chanter Kessler : il a été tué à l’atelier à 14 h 31, et la même mise en scène a été reproduite.',
  how: 'Un coup unique au sommet du crâne avec la tête ronde (4 cm) de la clé de remontage en laiton (B01, A12, labo). Décès très rapide.',
  why: 'Kessler avait vendu l’original du « Joueur de dames » 180 000 € à un collectionneur de Genève (C04, C05) et rendu au musée une copie (C06). Odile Marchal avait ouvert la platine arrière à 21 h 52 et vu qu’il n’y avait pas de poinçon (C12, A14) ; elle voulait porter plainte lundi (A07).',
  when: '22 h 41 : le mémo vocal commence à 22:39:12 et le coup survient à 1 min 48 s (A07). La silhouette sort de la tour à 22 h 48 (photo corrigée de 7 minutes, B03 ; journal A05).',
  staging: 'Ambert passe le péage à 23 h 31 (C02), arrive à 23 h 55 ; Kessler lui ouvre la cour à 23 h 56 (A05). À 00 h 06, ils entrent dans la tour avec le code 00, descendent le corps par l’escalier de bois et le palier (traînées, A03, B07), le déposent sur le dos au pied de l’escalier de pierre ; la clé est essuyée et raccrochée à l’envers ; le parquet est essuyé. Ambert repart à 00 h 24 avec le sac et le cahier (C09).',
  twist: 'Le téléphone de la conservatrice enregistrait. Le tic-tac de l’horloge a trahi le lieu, la seconde du déclic a donné l’heure. Et le restaurateur a signé, pendant un an, ses étiquettes avec le même chiffre que son carnet secret.',
  chain: [
    'L’escalier n’a gardé aucune trace (A01, A03) : pas de chute ; les traînées du palier mènent à la tour.',
    'Le mémo vocal (A07) a été enregistré dans la tour (tic-tac, A12) ; Odile y entre à 22 h 31 (A05) ; la joue porte les marques du parquet (autopsie) ; la robe, l’huile d’horlogerie (labo).',
    'Le coup est porté à 22 h 41 (A07) ; l’arme est la clé de remontage (B01, A12, labo, information du Chef d’enquête).',
    'Seuls Kessler, Romane et Yanis connaissent le code 00 (A06, A08). Yanis est au Balancier (B09, C10), Romane au vestiaire (B03 corrigée, Lison). Kessler sort de l’atelier de 22 h 33 à 22 h 53 (B02) et la photo corrigée le montre sortant de la tour à 22 h 48 (B03, B04).',
    'Kessler appelle à 22 h 52 le fixe d’Ambert à Pontaurel (C01, C03) : Ambert n’a pas frappé, mais il passe le péage à 23 h 31 (C02), prévient « Dans 5 min. Cour. » (C11), arrive à 23 h 55 ; le sac et le cahier sont dans sa camionnette (C09).',
    'Le mobile : 180 000 € de la Galerie Stalder (C04, C05), la radiographie (C06), le cahier d’Odile (C12), le carnet chiffré. Le second corps : le gardien fait chanter Kessler (B11), code 03 à 14 h 31 (B02), maillet (labo). Le billet pour Genève (C07) trahit la fuite.'
  ],
  eliminations: [
    { suspect: 'ambert', pieces: ['C01', 'C03', 'C11'], reason: 'Il n’a pas porté le coup : à 22 h 52, il décroche son fixe à Pontaurel, à 35 minutes du musée. Mais il est le complice.' },
    { suspect: 'clemence', pieces: ['B03', 'B08'], reason: 'Au buffet à 22 h 37 et 22 h 52 (photos corrigées) ; elle ne connaît pas le code 00 ; taxi à 22 h 57.' },
    { suspect: 'delattre', pieces: ['A10', 'C08', 'B03'], reason: 'Au micro de la tombola de 22 h 35 à 22 h 50 devant quatre-vingts invités ; il ne connaît pas le code 00.' },
    { suspect: 'sabine', pieces: ['C08', 'B03'], reason: 'À la table d’honneur à côté du maire de 22 h 15 à 23 h ; elle ne monte plus les escaliers et ne connaît pas le code 00.' },
    { suspect: 'yanis', pieces: ['B09', 'C10', 'A05'], reason: 'Au comptoir du Balancier de 22 h 20 à 23 h 10 (paiements à 22 h 35 et 22 h 52) ; la porte de la cour ne s’ouvre plus avant 23 h 56.' },
    { suspect: 'romane', pieces: ['B03'], reason: 'Au vestiaire avec Lison Ferrer à 22 h 38 et 22 h 41 (photos corrigées, témoignage de Lison).' }
  ],
  redHerrings: ['La dispute de Clémence et l’héritage (A09).', 'La vente du bâtiment et le déjeuner secret de Delattre (B12).', 'Le trou dans les comptes des Amis du musée (Sabine).', 'Le guide renvoyé qui rôdait à la porte de la cour (A08).', 'L’hypothèse du copieur pour le second corps (A11).'],
  epilogue: [
    'À 17 h 52, sur le quai n° 1 de la gare de Sainte-Aurèle, deux gendarmes ont demandé ses papiers à Bastien Kessler. Il a posé sa valise et demandé s’il pouvait garder sa loupe. Il est mis en examen pour les meurtres d’Odile Marchal et de Fernand Roux, et pour abus de confiance ; Victor Ambert pour recel, modification de scène de crime et complicité d’abus de confiance.',
    'Le « Joueur de dames » original a été saisi à Genève trois semaines plus tard, dans le coffre d’un collectionneur qui n’a jamais su qu’il avait été volé. Sur sa platine arrière : « JBL 1774 ».',
    'La copie est restée au musée, sur un socle à part, avec un cartel : « Copie réalisée en 2026. Elle a menti pendant un an. » Lison Ferrer, la bénévole du vestiaire, a demandé à devenir guide.'
  ]
};

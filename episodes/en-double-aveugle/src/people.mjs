// En double aveugle — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  sacha: {
    mood: 40, intro: 'Sacha Rozier est assis dans la salle de pause, sous une affiche qui dit « Lavez-vous les mains ». Il a les siennes dans les poches. Il s’excuse quand vous entrez. Il s’excuse aussi auprès de la chaise que vous tirez.',
    nodes: [
      N('s1', 1, 'Racontez-nous votre soirée.', 'J’ai travaillé jusqu’à 22 h 31. Ensuite, le quai. Quatre caisses de glace, il faut les ranger vite, sinon elles s’envolent. Je suis revenu à 23 h 14. J’ai travaillé vingt-quatre minutes, et ma vie s’est arrêtée. Enfin, la sienne. Pardon.'),
      N('s2', 1, 'Pourquoi vous êtes-vous disputés ?', 'Pour le ménage. [Il rougit jusqu’aux oreilles.] Il y avait… de la poussière.'),
      N('s3', 1, 'Comment était-il, avec vous ?', 'Il me disait « monsieur Rozier ». Personne ne m’appelle monsieur. Au début, je me retournais pour voir s’il y avait mon père.', -5),
      N('s4', 2, 'Sacha, à 22 h 52, vous étiez sur le quai. Vous n’avez rien fait.', 'Je sais bien que je n’ai rien fait. … Mais depuis 23 h 38, tout le monde me regarde comme si je mentais. Alors je commençais à chercher ce que j’avais fait.', -10, { requires: { flags: ['z:heure'] }, sets: ['sacha_sait'] })
    ],
    presents: [
      Pr('A03', 1, 'Le tube, c’est moi qui l’ai pris en photo. Il m’a appris ça : « Avant de ranger une erreur, monsieur Rozier, on la regarde. »', { sets: ['sacha_tube'] }),
      Pr('A12', 1, 'Après 23 h, il n’y a que la mienne. Vous voyez ? J’étais seul. Je l’avais dit !', { sets: ['sacha_blouse'] }),
      Pr('B05', 2, 'Noémie a dit qu’il riait ? … Oui. Il riait. Il disait : « C’est tout à fait interdit, monsieur Rozier », et il riait. Et moi, comme un idiot, je me suis fâché.', { requiresAsked: 's2', sets: ['sacha_rire'] }),
      Pr('B13', 2, 'Le chauffeur a une petite fille. Elle voulait un dessin. Je dessine vite. … Je dessine un peu partout, en fait. Oubliez que j’ai dit ça.', { sets: ['sacha_dessin'] }),
      Pr('C06', 3, 'Bon. Oui. C’est moi, les soleils. Un par boîte. Avec le numéro du malade au milieu, pour que ce soit le sien. C’est interdit, je sais. Mais ils ouvrent ça tout seuls, le lundi matin, dans leur cuisine. Et ils ne savent même pas si c’est vrai. Le soleil, au moins, il est vrai.', { contradiction: true, requiresAsked: 's2', sets: ['sacha_soleil'], confession: 'partielle', mood: 20 }),
      Pr('C08', 3, '« Merci à la personne qui le dessine. » … [Il lit la ligne trois fois.] Je peux garder une copie ? Non. Bien sûr. C’est secret. Je vais juste la lire encore une fois.', { sets: ['sacha_merci'] })
    ],
    tooEarly: '« Je ne sais pas encore. Pardon. »',
    default: '« Je ne sais pas. Pardon. Vous voulez que je range quelque chose ? »'
  },
  felicie: {
    mood: 30, intro: 'Félicie Boissière vous reçoit debout, manteau sur le bras, comme quelqu’un qui s’en va. Derrière elle, un canapé. Sur le canapé, un coussin, et sur le coussin, la forme d’une tête. Elle s’assoit dessus.',
    nodes: [
      N('f1', 1, 'Votre rapport accuse Sacha Rozier.', 'Mon rapport accuse des chiffres. J’aurais préféré qu’ils accusent un inconnu. Je l’ai embauché moi-même. Il avait mis « ponctuel et désolé » sur son CV.'),
      N('f2', 1, 'Que se passe-t-il, si les boîtes brûlent ?', 'On ferme. Et quelque part, un jour, quelqu’un recommencera, avec d’autres malades. Les nôtres auront attendu pour rien. C’est surtout ça que je n’arrive pas à écrire dans un rapport.', 10),
      N('f3', 1, 'Vous habitez loin ?', 'Non. Tout près. … Très, très près.'),
      N('f4', 3, 'Où est votre clé de la boîte rouge ?', 'Dans ce coffre, depuis le 4 mars. Regardez, il y a même de la poussière. C’est la première fois de ma vie que je suis fière d’un ménage mal fait.', 0, { sets: ['felicie_cle'] })
    ],
    presents: [
      Pr('A06', 1, 'Le badge de secours ? Personne ne s’en sert. Il est derrière une vitre. Je passe devant tous les matins, et je me dis : « Pourvu qu’on n’en ait jamais besoin. »', { sets: ['felicie_badge'] }),
      Pr('B10', 2, 'Trois mille cent trente et un ? Non. J’ai posé le 3 118 moi-même. … Quelqu’un a ouvert cette boîte. Et ce n’est pas moi. Alors c’est… [Elle ne finit pas sa phrase.]', { sets: ['felicie_plomb'], mood: 15 }),
      Pr('B06', 2, 'Ma voiture ? Elle est… en panne. Depuis mai. … Bon. J’ai vendu ma maison. Il manquait de l’argent pour finir l’essai, et moi, j’avais trois chambres vides. Je dors ici. Le canapé est très bien. Ne le dites pas aux messieurs de la réunion : ils croiraient que nous sommes pauvres.', { contradiction: true, requiresAsked: 'f3', sets: ['felicie_maison'], confession: 'partielle', mood: 20 }),
      Pr('C12', 3, 'Vous voyez ? Ma porte ne s’ouvre pas. C’est l’avantage de dormir au bureau : on a un excellent alibi.', { sets: ['felicie_porte'] }),
      Pr('C11', 3, '[Elle lit l’article, elle enlève ses lunettes, elle les remet.] Un pot de confiture. … J’ai vendu ma maison pour un pot de confiture. Je le referais demain.', { sets: ['felicie_confiture'], mood: 5 })
    ],
    tooEarly: '« Donnez-moi un chiffre, et je vous répondrai. »',
    default: '« Ce n’est pas dans mes tableaux. »'
  },
  leandre: {
    mood: 25, intro: 'Léandre Dubreuil vous a reconnus avant que vous n’ouvriez la porte. « L’inspection ! Un qui traîne le pied gauche, et un qui a des clés dans la poche. » Il vous tend la main, un peu à côté. « Asseyez-vous. La chaise est là. Normalement. »',
    nodes: [
      N('l1', 1, 'Vous avez vu Barnabé Cordier sortir ?', 'À 23 h 10, comme je vous vois ! J’ai dit « Bonsoir, monsieur Cordier ». Il n’a pas répondu. Ce n’était pas son genre, d’ailleurs.'),
      N('l2', 1, 'Comment connaissez-vous tout le monde ?', 'Les gens croient qu’on les reconnaît à leur tête. Quelle drôle d’idée. Une tête, ça vieillit. Un pas, jamais.', -5),
      N('l3', 2, 'Que portait Barnabé aux pieds ?', 'Des sabots de caoutchouc. Pouic, pouic. On l’entendait depuis Noël. Ce soir-là, à 23 h 10… [Il s’arrête.] Il n’a pas fait pouic.', 10, { requires: { flags: ['z:heure'] }, sets: ['leandre_pouic'] }),
      N('l4', 3, 'À 23 h 04, qui marchait dans le couloir arrière ?', 'Des semelles de cuir. Bien cirées : ça craque un peu, au milieu. Il n’y a qu’une paire comme ça, ici. J’ai cru qu’il allait se coucher.', 10, { requires: { flags: ['leandre_voit'] }, sets: ['leandre_cuir'] })
    ],
    presents: [
      Pr('A04', 1, 'Joli plan. [Il le tient à l’envers.] Très clair.', { sets: ['leandre_plan'] }),
      Pr('B03', 2, 'C’est ma voix. … Et après, rien. Ni pas, ni pouic. J’ai dit bonsoir à un bip. [Il pose sa casquette sur ses genoux.] Bon. Je ne l’ai pas vu. Je ne vois plus personne depuis deux ans. Des taches. Barnabé était une grande tache verte. Je l’aimais beaucoup, cette tache. Il me reste dix mois à faire. Vous allez le dire à madame ?', { contradiction: true, requiresAsked: 'l1', sets: ['leandre_voit'], confession: 'partielle', mood: 20 }),
      Pr('A14', 2, 'Il a écrit que je ne les avais pas regardées ? … Il savait. Depuis le 4 novembre. Et il n’a rien dit. Il a juste collé des points sur les boutons. [Il passe son pouce sur sa casquette. Dessous, une étiquette en relief.] « Monsieur Dubreuil. » C’est moi.', { sets: ['leandre_relief'], mood: 5 }),
      Pr('C12', 3, 'Il n’y a personne devant moi ? Alors j’ai salué… Bon. Au moins, j’ai été poli.', { contradiction: true, sets: ['leandre_camera'] }),
      Pr('C01', 3, 'C’est Gisèle ! Je l’entends par les tuyaux, tous les jeudis. Je n’ai jamais rien dit. On ne dérange pas une dame qui chante.', { sets: ['leandre_chant'] })
    ],
    tooEarly: '« Je n’ai rien entendu là-dessus. Et j’entends tout. »',
    default: '« Lisez-le-moi, plutôt. J’ai oublié mes lunettes. »'
  },
  gisele: {
    mood: 30, intro: 'Au sous-sol, il y a tant de vent qu’on parle fort. Gisèle Castan a une aiguille plantée dans le revers de sa veste et un gilet vert sur les genoux. Un petit haut-parleur est tourné contre le mur. « Il est puni », explique-t-elle.',
    nodes: [
      N('g1', 1, 'Que faites-vous ici, le soir ?', 'J’écoute mes moteurs. Le trois a une petite toux. … C’est tout. Rien d’autre. Je n’ai pas de loisirs.'),
      N('g2', 1, 'Vous connaissiez bien Barnabé ?', 'Il descendait parfois. Il s’asseyait sur la quatrième marche. Il ne disait rien, il écoutait les ventilateurs. … Les ventilateurs.', 5),
      N('g3', 2, 'Où va l’air du couloir arrière ?', 'Il tombe ici. Il y a une grille au sol, là-haut, et la mienne au plafond. Tout ce qu’on perd finit chez moi. Des pièces, des stylos, une fois un dentier. Prenez une lampe, et regardez.', 0, { requires: { flags: ['z:arme'] }, sets: ['gisele_grille'] }),
      N('g4', 3, 'Le gilet est réparé ?', 'Six boutons. Je les ai tous refaits, pour que ça tienne longtemps. [Elle le plie, elle le déplie.] C’est idiot. Vous croyez qu’on pourrait le lui remettre ? Il avait toujours froid, sauf au travail.', 0, { requires: { flags: ['gisele_chant'] } })
    ],
    presents: [
      Pr('A11', 1, 'C’est moi qui l’écris, oui. Il m’a fait changer trois fois le coin des jeux. « Mademoiselle Castan, l’alphabet, c’est sérieux. »', { sets: ['gisele_pipette'] }),
      Pr('B05', 2, 'Noémie l’a vu avec son gilet vert ? À 23 h 10 ? … Mais je l’avais sur les genoux, le gilet. J’étais au cinquième bouton.', { sets: ['gisele_gilet'], mood: 10 }),
      Pr('@seringue', 2, 'Ça vient du plafond, ça. Jeudi soir, j’ai entendu deux chocs. J’ai cru que… J’ai cru qu’on me jetait quelque chose. Pourquoi ? Pour rien. Par habitude.', { sets: ['gisele_chocs'], mood: 10 }),
      Pr('C01', 3, 'Vous l’avez écouté. En entier ? Même la fin ? … Bon. Je chante. Depuis vingt ans, le jeudi, pour les moteurs. J’ai préféré passer pour une meurtrière. [Un silence.] C’était comment ? … Non. Ne dites rien. Lui, il disait : « C’était magnifique, mademoiselle Castan. » Et il remontait se coucher.', { contradiction: true, requiresAsked: 'g1', sets: ['gisele_chant'], confession: 'partielle', mood: 20 })
    ],
    tooEarly: '« Je ne peux pas vous aider. Le trois tousse. »',
    default: '« Ici, on n’entend rien. C’est bien pour ça que j’y suis. »'
  },
  quentin: {
    mood: 15, intro: 'Le docteur Kerloch vous propose le fauteuil des malades. Ses souliers brillent. Il y a une photo sur son bureau, tournée vers lui. Quand vous vous penchez, il la couche, doucement, comme on borde un enfant.',
    nodes: [
      N('q1', 1, 'Où étiez-vous, jeudi soir ?', 'Au téléphone, ici même. Trente-deux minutes. On se plaint que les médecins n’appellent jamais. Le jour où ils appellent, on leur demande un alibi.'),
      N('q2', 1, 'Votre constat parle d’un quart d’heure.', 'Le corps était à 37 degrés. Je n’avais pas de thermomètre pour la pièce. J’ai fait vite. Un médecin aussi peut se tromper.', 10),
      N('q3', 2, 'La porte du sas a vu passer le badge de secours. Vous avez une clé.', 'Madame la directrice aussi. Je ne voudrais accuser personne.', 10, { requires: { flags: ['z:heure'] } }),
      N('q4', 3, 'Comment choisit-on qui reçoit le vrai médicament ?', 'Au hasard. Un ordinateur. … On ne choisit pas. C’est cela qui est insupportable. Je veux dire : pour les familles.', 15, { sets: ['quentin_hasard'] }),
      N('q5', 3, 'Docteur, que s’est-il passé à 22 h 52 ?', 'Il versait. Il ne s’est pas retourné tout de suite. Il a dit : « Ah, monsieur le docteur. Vous êtes en avance. » Il souriait, je crois. On ne voit pas un sourire, sous un masque. Il m’a dit : « Avez-vous lu le dos ? » J’ai cru qu’il se moquait de moi. J’avais la seringue dans la manche depuis le sas. … Le dos ? Quel dos ? Qu’est-ce qu’il y avait, au dos ?', 40, { requires: { flags: ['quentin_attente', 'quentin_cle', 'quentin_fille'] }, sets: ['quentin_aveu'] })
    ],
    presents: [
      Pr('A02', 1, 'C’est mon écriture. J’ai noté ce que j’ai vu : 37 degrés.', { sets: ['quentin_constat'], mood: 10 }),
      Pr('A05', 1, 'Il faisait 37 degrés dans la pièce aussi ? … Tiens. Je n’avais pas fait attention.', { sets: ['quentin_piece'], mood: 15 }),
      Pr('B01', 2, 'De la narcoline. On en trouve dans la trousse du sas. N’importe qui pouvait la prendre. N’importe qui ayant un badge.', { sets: ['quentin_narco'], mood: 15 }),
      Pr('B10', 2, 'Un plomb changé ? C’est ennuyeux. Il faudra prévenir madame Boissière.', { sets: ['quentin_plomb'], mood: 15 }),
      Pr('C13', 3, 'De la musique. Oui. J’ai dû… attendre un autre appel. Vingt-huit minutes, vraiment ? Le temps passe vite, quand on… Le temps passe.', { contradiction: true, requiresAsked: 'q1', sets: ['quentin_attente'], mood: 25 }),
      Pr('C07', 3, 'Du plomb dans les dents de la clé ? [Il regarde ses souliers.] Je l’ai pourtant nettoyée. … Je nettoie toujours tout.', { contradiction: true, sets: ['quentin_cle'], mood: 25 }),
      Pr('C08', 3, 'Rendez-moi ce dossier. C’est un secret médical. C’est mon… C’est MON numéro, oui. Et alors ? Elle n’avait personne d’autre à écrire.', { contradiction: true, sets: ['quentin_fille'], mood: 30 }),
      Pr('C05', 3, 'Vous avez lu mon agenda. … Une page, une seule. Elle dépassait. Trente secondes. Vous auriez regardé ailleurs, vous ?', { contradiction: true, sets: ['quentin_page'], mood: 25 }),
      Pr('C11', 3, 'Vous êtes allés voir la photo ? Elle porte les mitaines de sa mère. Trois minutes. J’ai compté. J’ai compté chaque mesure.', { sets: ['quentin_concert'], mood: 15 }),
      Pr('C04', 3, '« Je sais, pour 117. » C’est tout ce qu’il y avait. C’était bien assez.', { contradiction: true, sets: ['quentin_etiquette'], mood: 25 }),
      Pr('C03', 3, 'B. … Non. C’est une erreur. A, c’est le vrai. A, c’est toujours le… [Il compte sur ses doigts. Septembre. Octobre.] Lisez-moi encore la dernière ligne. S’il vous plaît.', { contradiction: true, sets: ['quentin_lettre'], mood: 40 }),
      Pr('C09', 3, '[Il lit la lettre debout. À la moitié, il s’assoit par terre.] « Je viendrai avec vous. » … Il voulait venir avec moi.', { sets: ['quentin_lettre_lue'], mood: 40 })
    ],
    tooEarly: '« Prenez votre temps. Respirez. »',
    default: '« Je ne vois pas en quoi cela concerne ma consultation. »'
  },
  noemie: {
    mood: 40, intro: 'Noémie Valmy vous a préparé des chocolats chauds. Un par inspecteur, et un pour quelqu’un qui n’est pas là. Elle est assise devant son tiroir, le dos bien droit, comme un gardien de but.',
    nodes: [
      N('n1', 1, 'Qu’avez-vous vu, à 23 h 10 ?', 'M. Cordier. Il est passé. Il a badgé. … Il est passé.'),
      N('n2', 1, 'Vous étiez amis ?', 'Il m’écrivait des messages en majuscules. Il me vouvoyait. Il me disait de boire un chocolat, tous les soirs, à la même heure. Mon père ne m’écrit pas autant.', -5),
      N('n3', 2, 'Est-ce grave, de prêter un badge ?', 'On est renvoyé. Le jour même. … Mais si c’est pour aider quelqu’un ? Quelqu’un qui a les mains pleines ? Est-ce que ça devient grave seulement après ?', 15, { requires: { flags: ['z:heure'] }, sets: ['noemie_grave'] }),
      N('n4', 3, 'Noémie, dites-nous tout.', 'Le message est arrivé à 23 h 01. Je l’ai lu à 23 h 09. « Mains pleines », « merci ». J’ai ouvert le tiroir. Le badge était là, tout seul, avec son cordon bien plié. Je suis allée à la borne, et ça a fait bip. J’étais contente. J’avais rendu service. … Il était mort, et moi, je l’ai fait sortir. Le badge est là, dans mon tiroir. J’ai voulu le rendre vingt fois. Mais à qui ?', 35, { requires: { flags: ['noemie_message', 'noemie_gilet'] }, sets: ['noemie_aveu'] })
    ],
    presents: [
      Pr('A09', 1, 'Vingt-trois heures dix, sortie. Vous voyez. La machine l’a vu aussi. … Enfin, elle a vu quelque chose.', { sets: ['noemie_ecran'], mood: 10 }),
      Pr('B07', 2, 'Le gilet était en bas ? Depuis 21 h ? … Mais il l’avait toujours. Tous les jours. J’ai dit « gilet vert » parce que… parce que c’est lui. C’est comme ça que je le vois. Je ne l’ai pas vu, jeudi. Je l’ai imaginé.', { contradiction: true, requiresAsked: 'n1', sets: ['noemie_gilet'], mood: 25 }),
      Pr('B04', 2, 'Douze grammes. Oui. Un tube, sûrement. Un tube tout seul. … Il disait qu’un tube tout seul s’ennuie.', { sets: ['noemie_tiroir'], mood: 20 }),
      Pr('B12', 2, '« Stp ». Il a écrit « stp ». Et « Noémie ». Il ne m’a jamais appelée Noémie. J’aurais dû le voir ! J’étais si contente qu’il me tutoie. J’ai cru que, cette fois, j’étais de la famille.', { contradiction: true, sets: ['noemie_message'], mood: 30 }),
      Pr('C13', 3, 'De 23 h 07 à 23 h 13. Je… J’ai bu mon chocolat. … Non. Je l’avais déjà bu.', { contradiction: true, sets: ['noemie_pause'], mood: 25 }),
      Pr('C09', 3, 'Il voulait l’aider. Même lui. … Ça, oui. Ça, c’est bien son écriture.', { sets: ['noemie_lettre'], mood: 10 })
    ],
    tooEarly: '« Je ne sais pas. Vous voulez un chocolat ? »',
    default: '« Je ne sais pas. Je voudrais bien vous aider. Vraiment. C’est un peu mon problème. »'
  },
  tancrede: {
    mood: 30, intro: 'Tancrède Lorme pédale sur un vélo qui n’avance pas, devant douze écrans. Il ne s’arrête pas pour vous parler. « Dix-huit kilomètres jeudi soir, dit-il. En ligne droite. » Sur chaque écran, des courbes. Il se met devant l’une d’elles.',
    nodes: [
      N('t1', 1, 'Que faites-vous, exactement ?', 'Je regarde des forces de main. Des nombres. Je ne connais aucun nom. Je leur dis bonjour quand même : « Bonjour, 14. Bonjour, 15. » Ce serait impoli, sinon.'),
      N('t2', 1, 'Que pensez-vous de cette mort ?', 'Un pharmacien qui meurt pendant un essai : une chance sur deux cent mille. Un pharmacien qui sort, qui revient et qui meurt : je n’ai pas de formule.', 5),
      N('t3', 2, 'Pourquoi avoir dit : « Vous avez mis trois semaines » ?', 'C’est… une moyenne. Les inspections mettent trois semaines. En moyenne. [Il pédale plus vite.]', 10, { requires: { flags: ['z:heure'] }, sets: ['tancrede_semaines'] }),
      N('t4', 3, 'L’essai peut-il être sauvé ?', 'Deux malades sur 212. On retire les deux courbes, et on garde les 210 autres. J’ai refait le calcul douze fois. Barnabé l’avait fait avant moi, à la main. Il avait trouvé pareil. À la virgule.', 0, { requires: { flags: ['tancrede_lettre'] }, sets: ['tancrede_essai'] })
    ],
    presents: [
      Pr('A14', 1, '« Une étiquette posée de travers. » Lui, il a regardé les étiquettes. Moi, j’ai regardé les nombres. On aurait dû déjeuner ensemble.', { sets: ['tancrede_etiquette'] }),
      Pr('B02', 2, 'Le badge 00. Vingt-trois minutes. Un évènement qui n’arrive jamais, et qui arrive le soir où quelqu’un meurt. Ça, je n’appelle plus ça du hasard.', { sets: ['tancrede_zero'] }),
      Pr('C02', 3, 'Vous l’avez trouvée. … Bon. Deux courbes qui se croisent, deux fois. J’ai compris en octobre. Mais si je le dis, je sais. Et si je sais, l’essai est mort. Alors j’ai écrit une lettre, de la main gauche, et je suis allé la poster à vélo. Un vrai vélo. C’est moi qui vous ai fait venir.', { contradiction: true, requiresAsked: 't1', sets: ['tancrede_lettre'], confession: 'partielle', mood: 20 }),
      Pr('C08', 3, 'Non. Ne me dites pas son nom. … Elle joue du piano ? [Il arrête de pédaler, pour la première fois.] Bonjour, 117.', { sets: ['tancrede_bonjour'], mood: 5 })
    ],
    tooEarly: '« Pas assez de données. »',
    default: '« Un seul point ne fait pas une courbe. »'
  }
};

const SUS = [['sacha', 'Sacha Rozier'], ['felicie', 'Félicie Boissière'], ['leandre', 'Léandre Dubreuil'], ['gisele', 'Gisèle Castan'], ['quentin', 'Dr Quentin Kerloch'], ['noemie', 'Noémie Valmy'], ['tancrede', 'Tancrède Lorme']];
export const accusation = {
  intro: 'Vendredi, 6 h moins dix. Le camion est devant la grille, moteur allumé. Derrière la vitre, la procureure a fini son café. Dans le hall, 212 boîtes attendent sur un chariot, chacune avec son étiquette blanche. Et sous chaque couvercle, il y a un soleil. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Barnabé Cordier ?', points: 30, choices: SUS, answer: 'quentin' },
    { id: 'complice', text: 'Qui a aidé {qui}, même sans le vouloir ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS], answer: 'noemie' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['chaleur', 'De chaleur, enfermé dans la chambre tiède'], ['chute', 'D’une chute, après une dispute'], ['piqure', 'D’une piqûre de narcoline, à travers la manche'], ['froid', 'De froid, à cause de la glace carbonique']], answer: 'piqure' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['etuve', 'Dans la chambre tiède'], ['preparation', 'Dans la salle de préparation'], ['sas', 'Dans le sas d’habillage'], ['reception', 'À la réception des échantillons'], ['quai', 'Sur le quai de livraison']], answer: 'preparation' },
    { id: 'quand', text: 'À quelle heure exacte ?', points: 10, choices: [['t2225', '22 h 25'], ['t2252', '22 h 52'], ['t2303', '23 h 03'], ['t2310', '23 h 10'], ['t2329', '23 h 29']], answer: 't2252' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['argent', 'Pour voler la formule du médicament'], ['soleil', 'Pour ne pas être renvoyé à cause d’un dessin'], ['fille', 'Pour cacher l’échange de deux boîtes, fait pour soigner sa fille'], ['retraite', 'Pour garder son travail dix mois de plus'], ['essai', 'Pour arrêter l’essai avant la fin']], answer: 'fille' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['camera', 'On a coupé la caméra du hall'], ['badge', 'On a gardé le corps au chaud, et on a fait sortir son badge sans lui'], ['costume', 'Quelqu’un s’est déguisé en Barnabé Cordier'], ['horloge', 'On a changé l’heure de toutes les machines']], answer: 'badge' }
  ]
};

export const solution = {
  summary: 'Le docteur Quentin Kerloch, médecin de l’essai Matin, a tué Barnabé Cordier le jeudi 14 novembre 2030 à 22 h 52, dans la salle de préparation, d’une piqûre de narcoline à travers la manche. La malade 117 est sa fille, Ysé. En août, il avait lu une page du code et cru que A était le vrai médicament : le 2 septembre, il avait échangé les étiquettes de deux boîtes. Il s’était trompé de lettre, et l’avait privée de son traitement pendant sept semaines. Barnabé avait tout compris, et tout réparé, sans rien dire. Jeudi soir, il voulait lui apprendre deux choses : qu’il savait, et qu’Ysé allait bien. La seconde était au dos de l’étiquette. Le docteur n’a lu que le devant. Après le crime, il a rangé le corps dans la chambre tiède, où rien ne refroidit, puis il a envoyé le badge du mort par le tiroir, avec un message signé « B.C. ». Noémie Valmy a cru rendre service : elle a badgé. La machine a noté qu’un homme était sorti. Sacha Rozier est entré quatre minutes plus tard. Il était seul, et il était innocent.',
  how: 'Une piqûre de narcoline, dix fois trop forte, à l’épaule gauche, à travers la blouse (B01, B09). La seringue vient de la trousse du sas. Elle a fini dans la grille du couloir arrière (C01).',
  why: 'Le 2 septembre, il échange les boîtes 117 et 118 pour soigner sa fille (C08, C05). Le 14 novembre, une étiquette lui dit : « Je sais, pour 117 » (C04). Il croit que tout va s’arrêter : l’essai, son métier, et le traitement d’Ysé.',
  when: '22 h 52 : un tube en plastique part de −80 °C et gagne 2 °C par minute ; il est à +12 °C à 23 h 38 (A03, A08). Barnabé ne laissait jamais un tube dehors plus de deux minutes.',
  staging: 'À 22 h 56, il tire le corps dans la chambre tiède, à 37 degrés (B08, A03), pour que la mort semble récente. À 23 h 01, il écrit à Noémie en signant « B.C. » (B12). À 23 h 03, il envoie le badge par le tiroir : 12 g (B04). À 23 h 10, elle le présente à la borne de la réception (B02). À 23 h 41, appelé auprès du corps, il écrit lui-même : « moins d’un quart d’heure » (A02).',
  twist: 'Barnabé Cordier n’était pas une menace. Il avait déjà réparé la faute du docteur, et sauvé sa fille. Au dos de l’étiquette, il avait écrit trois mots dans un alphabet de laboratoire : « Ysé va bien. » Le docteur a tué l’homme qui venait lui annoncer la bonne nouvelle.',
  chain: [
    'Deux traces de talons et plus de badge au cou (A03, A08) : on a tiré Barnabé dans la chambre tiède. On n’y refroidit pas : ses 37 degrés ne prouvent rien (A02, A05).',
    '12 blouses pour 11 entrées affichées (A12, A09) : quelqu’un est entré sans que l’écran le dise, avant 23 h. Et après 23 h, seul Sacha a pris une blouse.',
    'Le tube en plastique est sorti du froid à 22 h 52 (A03, A08). Barnabé ne l’a jamais rangé.',
    'Une piqûre de narcoline, à travers la manche (B01, B09). Ses talons sont bleus, comme le sol de la salle de préparation : c’est là qu’il est mort (B01). À 22 h 56, la porte de la chambre tiède reste ouverte deux minutes (B08).',
    'À 23 h 01, « B.C. » tutoie Noémie : ce n’est pas Barnabé (B12). À 23 h 03, 12 g passent par le tiroir (B04) : c’est un badge (A06). Personne ne l’a vu sortir (B03, B05, B06, B07).',
    'À 22 h 52, l’autre badge dans la zone est le n° 00 (B02). La boîte rouge a été ouverte avec une clé (B10). Il y en a deux : celle de Félicie Boissière et celle du docteur Kerloch (A06).',
    'La clé de Félicie n’a pas quitté le coffre, et elle parlait à neuf personnes (C07, C13, C12). Il reste le docteur : du plomb frais dans les dents de sa clé (C07).',
    'Il n’était pas « au téléphone » : l’hôpital a écouté vingt-huit minutes de musique, de 22 h 38 à 23 h 06 (C13). Son bureau donne sur le couloir arrière, sans caméra. Le test ADN du masque jeté dans le sas le confirme.',
    'Les courbes 117 et 118 se croisent (C02), les soleils disent que les boîtes ont été échangées (C06), et le numéro d’urgence de 117 est celui du docteur (C08, A06) : c’est sa fille.'
  ],
  eliminations: [
    { suspect: 'sacha', pieces: ['B13', 'B02', 'C12'], reason: 'À 22 h 49, il signe un bon sur le quai, à six minutes de la salle de préparation. Son badge n’est pas dans la zone à 22 h 52. Il n’y rentre qu’à 23 h 14, seul.' },
    { suspect: 'leandre', pieces: ['B13', 'C12', 'A06'], reason: 'À 22 h 49, il ouvre la grille du quai. Il n’a ni badge pour la zone, ni clé de la boîte rouge.' },
    { suspect: 'gisele', pieces: ['C01', 'B02'], reason: 'Elle chante sans s’arrêter dans la salle des machines, de 22 h 40 à 23 h 08. Son badge n’est pas dans la zone.' },
    { suspect: 'felicie', pieces: ['C13', 'C12', 'C07'], reason: 'Elle a une clé, mais elle est restée au coffre. Elle parle en vidéo de 22 h 30 à 23 h 20, et la porte de son bureau ne s’ouvre pas.' },
    { suspect: 'tancrede', pieces: ['C13', 'A06'], reason: 'La porte de la salle des données ne s’ouvre pas entre 21 h 12 et 23 h 41. Il n’a ni badge pour la zone, ni clé.' },
    { suspect: 'noemie', pieces: ['C13', 'B02', 'C12'], reason: 'Elle n’a pas tué : elle lit un tube toutes les deux minutes, de 22 h 31 à 23 h 07, et son badge n’est pas dans la zone. Mais c’est elle qui a présenté le badge du mort, sans savoir qu’il était mort.' }
  ],
  redHerrings: [
    { what: 'Sacha Rozier, seul dans la zone (A01, A09).', resolution: 'Barnabé était mort depuis vingt-deux minutes quand il y est rentré (A03, B02).' },
    { what: 'Le corps à 37 degrés (A02).', resolution: 'La pièce est à 37 degrés, jour et nuit (A05, A08, B01).' },
    { what: 'Les deux témoins de 23 h 10 (A07, B05, B06).', resolution: 'L’un ne voit plus, l’autre protège un secret. Personne n’a vu Barnabé sortir (B03, B07, C12).' },
    { what: 'La dispute de 22 h 25 (A10, B05).', resolution: 'Barnabé riait : il venait de découvrir les soleils (A14, C06).' },
    { what: 'Félicie Boissière, sa clé et sa voiture (B06, B11).', resolution: 'Elle a vendu sa maison pour payer l’essai, et elle dort au bureau.' },
    { what: 'Gisèle Castan et son micro « en panne » (B07).', resolution: 'Elle chante de l’opéra pour les ventilateurs (C01).' },
    { what: 'Tancrède Lorme, qui en sait trop (B14).', resolution: 'C’est lui qui a écrit la lettre sans signature qui vous a fait venir (C02).' }
  ],
  epilogue: [
    'À 6 h, les portes se sont ouvertes. Le chauffeur du camion a demandé où étaient les boîtes à brûler. « Il n’y en a pas », a répondu Félicie Boissière, et elle s’est assise dessus. On a retiré deux malades de l’essai, on a gardé les 210 autres. Tancrède l’avait calculé. Barnabé aussi, à la main. Léandre a raccompagné les policiers jusqu’à la grille, sans une hésitation. Il a encore dix mois à faire. Gisèle a cousu des points en relief sur tous les badges. Personne n’a demandé pourquoi.',
    'Le docteur Kerloch a voulu lire le dos de l’étiquette. Il n’avait pas l’alphabet. C’est Noémie qui le lui a donné, à travers la vitre de la voiture : « C1, c’est un Y. » Il a cherché tout seul, avec son doigt, sur la buée. Au premier mot, il s’est arrêté. Il est resté longtemps devant les deux autres.',
    'En janvier, on a ouvert l’enveloppe, la vraie, devant tout le monde. Le médicament marche. Il s’appelle officiellement « Matin », mais les malades disent « le soleil ». Ce jour-là, au conservatoire, il y avait 211 personnes dans la salle, et une au piano. Elle a joué vingt minutes. Au premier rang, sur un fauteuil vide, on avait posé un gilet vert, avec six boutons bien solides. Quelqu’un y avait collé une étiquette : « Réservé. Monsieur Cordier. » Et Léandre, qui n’y voit plus rien, l’a salué en passant.'
  ]
};

// Le dos tourné — énigmes (11). Les réponses ne sont jamais publiées en clair : le moteur n'en garde que l'empreinte.
const R = (id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, extra = {}) => ({ id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, ...extra });

export const SUS = [['benedicte', 'Bénédicte Castellan'], ['augustin', 'Augustin Bonnefoy'], ['ismael', 'Ismaël Diop'], ['rodrigue', 'Rodrigue Chabert'], ['marguerite', 'Marguerite Desormeaux'], ['farah', 'Farah Nasri'], ['cyprien', 'Cyprien Montfort']];

export const puzzles = [
  R('homme', 1, 'Distance à mesurer', 'L’homme de dos',
    'Ismaël Diop a couru derrière un homme, sans gagner un mètre. La brigadière a salué quelqu’un, qui a levé la main en même temps qu’elle. Quand on se tient devant la porte forte, à combien de mètres se trouve la personne que l’on voit de dos, au bout du couloir ?', 'digits2', '30', ['A04', 'A08', 'A01', 'A05'],
    'A04 : à chaque coin, une glace posée en biais renvoie le regard dans le côté suivant. Il fait donc tout le tour, et il revient par-derrière. Le tour fait soixante carreaux de cinquante centimètres : 30 mètres. On le retrouve avec les côtés : 9 + 6 + 9 + 6. A08 et A01 : la personne de dos fait tout en même temps que celle qui regarde. A05 : la caméra n’a vu qu’un seul jeune homme.',
    [['A04', 'soixante'], ['A04', 'cinquante centimètres'], ['A04', 'neuf mètres'], ['A04', 'six mètres'], ['A08', 'Il s’est mis à courir en même temps que moi'], ['A01', 'Elle a levé la main en même temps que moi'], ['A05', 'Il est seul']],
    'Trente mètres : un tour complet. Le regard part vers l’ouest, rebondit de glace en glace, et revient se poser sur votre propre nuque. L’homme de dos, c’était lui. Ismaël Diop a poursuivi Ismaël Diop, et il n’avait aucune chance de le rattraper.',
    ['Quatre coins, quatre glaces en biais. Où va le regard, quand il touche la première ?', 'La personne de dos lève la main en même temps que la brigadière (A01). Qui fait cela, d’habitude ?', 'Le regard fait le tour complet. Comptez les carreaux (A04).']),

  R('mot', 1, 'Images à compter', 'Un mot de moins',
    'Jeudi soir, un mot a disparu de l’écran, puis il est revenu, en même temps qu’Edmée Escoffier. Pendant combien de minutes a-t-il manqué ?', 'digits2', '74', ['A05', 'A03'],
    'A05 : NORD disparaît à l’image 2 272 et revient à l’image 2 420. Cela fait 148 images. La caméra en prend deux par minute : 74 minutes. A03 : Ismaël Diop l’avait remarqué.',
    [['A05', 'NORD'], ['A05', '2 272'], ['A05', '2 420'], ['A05', 'deux images par minute'], ['A03', 'il manquait un mot']],
    'Soixante-quatorze minutes sans NORD. La caméra n’a pas dormi, personne ne l’a touchée, et tout le monde a cru qu’elle montrait le même couloir que d’habitude. Un couloir vide ressemble beaucoup à un autre couloir vide.',
    ['Lisez les mots de chaque image, à voix haute. Lequel manque ?', 'Quelle est la première image sans lui ? Et la première où il est revenu ?', 'De 2 272 à 2 420, à raison de deux images par minute.']),

  R('badge', 1, 'Badge à suivre', 'En haut et en bas',
    'À 18 h 55, le badge d’Ismaël Diop sort du sas, au sous-sol. Trouvez à quelle heure son enregistreur s’est mis en marche, au guichet 3. Alors, que s’est-il passé ?', 'choice', 'pret', ['A11', 'A09', 'A12', 'A13'],
    'A09 : la pendule sonne sept heures à 4 min 30 s ; l’enregistrement commence donc à 18 h 55 et demie, avec la voix d’Ismaël Diop, au guichet 3. A11 : à cet instant, son badge vient de sortir du sas, en bas. Il faut quatre minutes pour passer le sas, et deux de plus pour aller au guichet. A12 : « J’ai prêté ma blouse. Et mon badge était accroché dessus. » A13 : « Il marche lourd, ce soir. »',
    [['A11', '18 h 55, en bas'], ['A11', 'quatre minutes entre les deux portes'], ['A09', '4 min 30 s'], ['A09', 'Sept coups'], ['A12', 'J’ai prêté ma blouse'], ['A13', 'Il marche lourd, ce soir']],
    'Quelqu’un d’autre. En bas, une blouse grise, un badge, et un pas trop lourd. En haut, un garçon qui enregistre des bruits. Il sait à qui il a prêté sa blouse, il ne veut pas le dire, et il est persuadé qu’il protège un innocent.',
    ['L’enregistreur ne donne pas l’heure, mais la pendule, si (A09).', 'Sept heures sonnent à 4 min 30 s. Reculez d’autant.', 'À 18 h 55, il y a une voix en haut et un badge en bas. L’un des deux n’est pas avec Ismaël Diop.'],
    { choices: [['vite', 'Ismaël Diop est descendu, puis remonté en courant'], ['pret', 'Quelqu’un d’autre portait son badge'], ['retard', 'L’horloge du sas a pris du retard'], ['copie', 'Quelqu’un a fabriqué un deuxième badge à son nom']] }),

  R('acte2', 1, 'Heure à calculer', 'L’heure du bonsoir',
    'À quelle heure, à la minute près, Edmée Escoffier a-t-elle dit bonsoir pour la dernière fois ? Deux chemins mènent à la réponse : un enregistreur, et le numéro d’une image. Ils doivent dire la même chose. (Quatre chiffres.)', 'digits4', '1906', ['A09', 'A07', 'A05'],
    'A09 : la pendule sonne sept heures à 4 min 30 s, et « Bonsoir, collègue » arrive à 10 min 45 s, soit 6 min 15 s plus tard : 19 h 06. A07 et A05 : deux images par minute depuis minuit ; 2 292 images font 1 146 minutes, soit 19 heures et 6 minutes.',
    [['A09', 'Sept coups'], ['A09', '4 min 30 s'], ['A09', '10 min 45 s'], ['A09', 'Bonsoir, collègue'], ['A07', 'Image n° 2 292'], ['A07', 'deux images par minute']],
    '19 h 06. Une pendule et une caméra sont d’accord. À 19 h 04, elle écrit que la collègue s’est retournée. À 19 h 06, elle lui dit bonsoir. Sept secondes plus tard, un choc. Et pendant une heure encore, l’écran a montré un couloir vide. L’enveloppe 2 est ouverte.',
    ['L’enregistreur compte à partir de zéro. Cherchez-y un bruit dont vous connaissez l’heure (A09).', 'Sept coups à 4 min 30 s. « Bonsoir, collègue » à 10 min 45 s. Combien de minutes entre les deux ?', 'Vérifiez avec la caméra : 2 292 images, deux par minute, depuis minuit. Divisez par deux, puis par soixante.'], { gate: 2 }),

  R('collegue', 2, 'Personne à identifier', 'Qui est la collègue ?',
    'Au sous-sol, il n’y a qu’un seul poste. Et pourtant, Edmée Escoffier parle d’une collègue presque chaque jour. Comparez ses billets et son dossier, date par date. Cochez tout ce qui leur est arrivé, à toutes les deux.', 'multi', 'anniversaire,lunettes,platre,vacances', ['B13', 'B14', 'A07', 'B04'],
    'B13 et B14 : le 3 mars, le même bras cassé ; le 9 juin, le même anniversaire ; le 26 juin, les mêmes lunettes rouges ; le 21 août, le même retour de vacances. B13 : un seul poste au sous-sol. B04 : de la porte forte, le préposé se voit lui-même, de dos, tout au bout. A07 : deux femmes qui portent leur montre du même côté de l’image, c’est une femme devant une glace. Aucune pièce ne parle d’un retard, d’une promotion ou d’un badge perdu.',
    [['B13', 'Bras gauche cassé'], ['B14', 'La collègue aussi s’est cassé le bras'], ['B13', 'Nouvelles lunettes, rouges'], ['B14', 'Elle a changé de lunettes'], ['B14', 'C’est aussi son anniversaire'], ['B14', 'Rentrée de vacances'], ['B04', 'il se voit lui-même, de dos'], ['A07', 'du même côté de l’image']],
    'Même bras, même gâteau, mêmes lunettes, même bronzage. La collègue, c’était elle. Depuis trente et un ans, en prenant son service, elle regardait au bout du couloir, et elle se disait bonsoir, de dos, à trente mètres. Jeudi, à 19 h 04, son propre dos s’est retourné.',
    ['Mettez les billets (B14) à côté du dossier (B13), et suivez les dates.', 'Quatre choses arrivent aux deux, le même jour. Le reste n’est écrit nulle part.', 'Le bras, le gâteau, les lunettes, la plage.'],
    { choices: [['platre', 'Un bras cassé'], ['promotion', 'Une promotion'], ['anniversaire', 'Un anniversaire, le 9 juin'], ['lunettes', 'Des lunettes rouges'], ['retard', 'Un retard, en septembre'], ['vacances', 'Des vacances au soleil'], ['badge', 'Un badge perdu']] }),

  R('miroir', 2, 'Position à déduire', 'Une glace sur quatre',
    'Une des quatre glaces a été rabattue comme une porte. Ce soir-là, la caméra a lu, dans l’ordre : TSEUO, OUEST, DUS. Suivez son regard sur le plan : il part de la porte forte vers l’ouest, et il revient. Quelle glace l’a renvoyé ?', 'choice', 'no', ['A05', 'B04', 'A04', 'B03'],
    'A05 : la plaque OUEST est lue deux fois, une fois à l’envers, à l’aller, une fois à l’endroit, au retour ; NORD n’est plus jamais lu. A04 : de la porte forte, vers l’ouest, le regard prend d’abord le côté ouest, puis le côté nord. B04 : rabattue, une glace ferme le couloir, et le regard revient sur ses pas. Il a remonté tout le côté ouest, et il n’a pas pu entrer dans le côté nord : la glace rabattue est entre les deux, au coin nord-ouest. B03 : c’est le bord d’une glace qui a frappé.',
    [['A05', 'TSEUO · OUEST · DUS'], ['B04', 'revient sur ses pas'], ['B04', 'comme une porte'], ['A04', 'une plaque émaillée sur chaque côté'], ['B03', '11 mm']],
    'Le coin nord-ouest. La glace fermait le couloir comme une porte, et la caméra, sans le savoir, se regardait elle-même : le point rouge au milieu de l’écran, c’était sa propre lampe. Edmée Escoffier a remonté tout le côté ouest, vers une femme qui venait à sa rencontre. Elle a posé la main sur la glace. De l’autre côté, il y avait quelqu’un.',
    ['Posez un doigt sur le plan (A04), devant la porte forte, et partez vers l’ouest.', 'OUEST est lu deux fois : à l’aller, puis au retour. Jusqu’où le regard est-il monté ?', 'Il a vu tout le côté ouest, et rien du côté nord. Quelle glace est entre les deux ?'],
    { choices: [['so', 'Celle du coin sud-ouest'], ['no', 'Celle du coin nord-ouest'], ['ne', 'Celle du coin nord-est'], ['se', 'Celle du coin sud-est']] }),

  R('photo', 2, 'Point de vue à retrouver', 'Le plancher de lumière',
    'À 19 h 07, Farah Nasri photographie le sol du hall. Elle nous avait dit : « J’étais aux archives. » D’où cette photo a-t-elle été prise ?', 'choice', 'verriere', ['B06', 'B04', 'A04'],
    'B06 : on voit le dessus des lustres, et tout le plancher du hall. De la galerie, on verrait les lustres de côté ; aux archives, il n’y a pas de fenêtre ; le balcon donne sur la rue. Il n’y a qu’un endroit au-dessus des lustres : la passerelle de la verrière. Au milieu du sol, le rectangle de lumière est le plafond de verre du couloir des coffres, et les traits, à ses coins, sont les glaces vues par la tranche (A04, B04). On peut refaire la photo : écran « Carte », « La passerelle de la verrière ».',
    [['B06', '19 h 07'], ['B06', 'On voit le dessus des lustres'], ['B06', 'Aux archives, il n’y a pas de fenêtre'], ['A04', 'posée en biais']],
    'De la passerelle, sous le toit. « J’attendais quelqu’un. Il n’est pas venu. J’ai photographié ce qu’il y avait à la place. » La nuit, le couloir des coffres éclaire le hall par en dessous. Trois glaces en biais, une glace toute droite. Et derrière celle-là, une minute après le choc, une ombre.',
    ['Que voit-on des lustres : le dessous, le côté, ou le dessus ?', 'Quel endroit de la banque est plus haut que les lustres ?', 'Relisez la liste des lieux, sur la carte. L’un d’eux est juste sous le toit.'],
    { choices: [['archives', 'Des archives, par la porte'], ['galerie', 'De la galerie, au-dessus de la rampe'], ['verriere', 'De la passerelle de la verrière'], ['balcon', 'Du balcon de l’enseigne']] }),

  R('acte3', 2, 'Combinaison à lire', 'La plaque dans la glace',
    'La combinaison de la trappe de secours est gravée dans la salle forte, sur une plaque que l’on ne voit pas du conduit. Passez la lampe par le conduit d’aération, cherchez bien, et réfléchissez avant de composer : le cadran n’accepte qu’un seul essai par heure. (Quatre chiffres.)', 'digits4', '1081', ['B04', 'B10'],
    'B04 : la combinaison est gravée à l’intérieur, sur une plaque. Du conduit d’aération, on ne la voit que dans la petite glace posée sur la table des clients. Le mot SECOURS s’y lit à l’envers, et les chiffres aussi : 1801. Retournés, cela fait 1081.',
    [['B04', 'gravée à l’intérieur'], ['B10', 'gravée sous son nez']],
    '1081. Dans une glace, le 0, le 1 et le 8 ne changent pas de tête : rien ne prévient que l’on lit à l’envers. La trappe s’ouvre sans un bruit. À l’intérieur, six portes pendent. Et pas une boîte n’a été ouverte. L’enveloppe 3 est ouverte.',
    ['Écran « Carte », « Le couloir des coffres », « Regarder par le conduit » : levez la lampe.', 'On ne voit pas la plaque. On voit son reflet, dans la petite glace de la table.', 'Le mot, au-dessus des chiffres, se lit à l’envers. Les chiffres aussi.'], { gate: 3 }),

  R('pendule', 3, 'Témoignage à retourner', 'L’heure du verre d’eau',
    'Mme Desormeaux n’a pas menti : elle a lu « sept heures dix », et Augustin Bonnefoy était bien là, avec un verre d’eau. À quelle heure était-ce, en réalité ? (Quatre chiffres, sur vingt-quatre heures.)', 'digits4', '1650', ['C09', 'C10', 'C13', 'A06'],
    'C09 : du fauteuil rouge, on ne voit la pendule que dans le grand miroir, et elle n’a pas de chiffres. C13 : elle a lu l’heure « dans la grande glace, en face ». Dans une glace, 7 h 10 est l’image de 4 h 50. C10 : tout le hall est rouge un peu avant le coucher du soleil, à 16 h 57. Il était donc 16 h 50.',
    [['C09', 'il tourne le dos à la pendule'], ['C09', 'pas un chiffre'], ['C13', 'je lis : sept heures dix'], ['C10', 'Coucher du soleil'], ['A06', 'Toute la salle était rouge']],
    '16 h 50. Un vrai verre d’eau, une vraie gentillesse, et une heure à l’envers. Il l’avait vue se tromper, et cela l’avait fait rire. Le soir, il n’a pas eu à inventer un alibi : une dame de quatre-vingt-un ans lui en offrait un, avec une adresse, une heure et un sourire.',
    ['Où est la pendule, quand on est assis dans le fauteuil rouge (C09) ?', 'Prenez une montre à aiguilles, réglez-la sur sept heures dix, et tenez-la devant un miroir.', 'Le miroir dit 4 h 50. Du matin, ou de l’après-midi ? La salle était rouge (C10).']),

  R('casiers', 3, 'Vol à comprendre', 'Un voleur pressé',
    'Un voleur force six casiers. Il a huit minutes, un pied-de-biche, et les cassettes ne sont même pas fermées à clé. Il n’en ouvre aucune. Pourquoi ?', 'choice', 'vides', ['C02', 'C06', 'C03', 'B07'],
    'C02 : six casiers forcés sur vingt-six dormants, la poussière intacte sur les cassettes, qui ne sont pas verrouillées ; il suffisait de soulever. C06 : ce sont exactement les six casiers qu’A. B. avait « inventoriés », et il n’y est jamais retourné. C03 : quatre jours après chaque refus. B07 : vendredi, à 8 h 30, on allait recompter l’argent. Il a choisi ces six-là parce qu’il savait qu’il y manquerait de l’argent. Il ne les a pas ouvertes, parce qu’il était sûr de les avoir vidées.',
    [['C02', 'La poussière est intacte'], ['C02', 'Il suffisait de soulever'], ['C06', 'Autres visites depuis 2026 : aucune'], ['C06', 'A. B.'], ['B07', 'il recomptera']],
    'Parce qu’il les avait vidées lui-même. Depuis 2026, Augustin Bonnefoy prêtait aux gens l’argent des morts. Il fallait que l’on croie à un vol, avant que l’on compte. S’il avait soulevé un seul couvercle, un seul, il aurait trouvé une enveloppe. Et il serait remonté boire un verre avec les autres.',
    ['Un voleur cherche quelque chose. Celui-là cherchait-il ?', 'Il a choisi six casiers sur vingt-six. Qui connaissait ces six-là (C06) ?', 'On n’ouvre pas une boîte quand on est certain de ce qu’il y a dedans.'],
    { choices: [['temps', 'Il n’a pas eu le temps'], ['bruit', 'Il a entendu quelqu’un, et il s’est enfui'], ['vides', 'Il était sûr qu’elles étaient vides'], ['autre', 'Il cherchait des papiers, pas de l’argent']] }),

  R('compte', 3, 'Compte à refaire', 'Trois additions',
    'Additionnez ce que l’ordinateur a refusé. Additionnez ce qu’Edmée Escoffier a retiré en espèces. Combien d’euros y a-t-il, ce matin, dans les six cassettes ? (Quatre chiffres.)', 'digits4', '9300', ['C03', 'C04', 'C06'],
    'C03 : 2 400 + 1 850 + 2 100 + 900 + 1 300 + 750 = 9 300. C04 : les six retraits en espèces font la même somme. C06 : les croix d’Edmée Escoffier, en face des six casiers, portent les dates de ces six retraits. Elle remettait l’argent à sa place.',
    [['C03', '2 400 €'], ['C03', '1 850 €'], ['C03', '2 100 €'], ['C03', '900 €'], ['C03', '1 300 €'], ['C03', '750 €'], ['C04', '2 400,00'], ['C06', '07/11/2034']],
    '9 300 euros. Tout y est. Les six ont remboursé, jusqu’au dernier centime, à la dame qui ne regardait pas, et elle a tout remis en place. Augustin Bonnefoy est le seul banquier de France qui n’ait jamais eu un impayé. Il est aussi le seul à ne pas le savoir.',
    ['Les six sommes refusées sont dans la chemise du conseiller (C03).', 'Sur le livret d’Edmée Escoffier (C04), chaque retrait a sa petite sœur parmi les six refus.', '2 400, 1 850, 2 100, 900, 1 300, 750.'])
];

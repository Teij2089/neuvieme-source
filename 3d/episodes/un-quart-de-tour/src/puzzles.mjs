// Un quart de tour — énigmes (11). Les réponses ne sont jamais publiées en clair : le moteur n'en garde que l'empreinte.
const R = (id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, extra = {}) => ({ id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, ...extra });

export const SUS = [['hermance', 'Hermance Ryckewaert'], ['blaise', 'Blaise Deswarte'], ['oumou', 'Oumou Cissé'], ['mirko', 'Mirko Lazarevic'], ['dagny', 'Dagny Haugen'], ['katell', 'Katell Abalain'], ['celian', 'Célian Ferracci']];

export const puzzles = [
  R('ronde', 1, 'Ronde à comparer', 'Le badge à l’envers',
    'Comparez la ronde de septembre et celle de jeudi, borne par borne. Chaque soir, Abel Kermarec part de la borne 1 vers le nord : c’est là que sont ses trois plaques. Et son badge, jeudi, que fait-il ?', 'choice', 'deux', ['A05', 'A04', 'A12'],
    'A05 : en septembre, le badge passe aux bornes 1, 2, 3, 4. Jeudi, il passe aux bornes 1, 4, 3, 2, et plus vite. A04 : quand on part de la borne 1 par le nord, on arrive à la borne 2 ; la borne 4 est au bout de l’autre côté, à l’ouest. Abel Kermarec est parti au nord, son badge est parti à l’ouest. A12 : Célian Ferracci a « fait ses trois quarts », et le tabouret d’Abel Kermarec était vide.',
    [['A05', '22 h 52 — borne 2'], ['A05', '22 h 41 — borne 4'], ['A04', 'Coin sud-ouest'], ['A12', 'J’ai fait mes trois quarts']],
    'Un seul badge, et deux personnes. Abel Kermarec fait un quart de la ronde, côté nord. Quelqu’un d’autre court faire les trois autres quarts, dans l’autre sens. À 23 h 05, ce n’est donc pas lui qui a badgé. Et la machine lui a quand même souhaité bonne nuit.',
    ['Suivez le badge avec le doigt, sur le plan (A04) : d’abord en septembre, puis jeudi.', 'Abel Kermarec part vers le nord. À 22 h 41, son badge est au sud-ouest. Un homme ne va pas dans deux directions.', 'Célian Ferracci parle de « ses trois quarts » (A12). Trois quarts de quoi ? De la ronde.'],
    { choices: [['vent', 'Abel a fait sa ronde à l’envers, pour avoir le vent dans le dos'], ['deux', 'Abel a badgé la borne 1, et quelqu’un d’autre a fait les trois autres'], ['panne', 'La borne 2 est en panne : elle a noté son passage trop tard'], ['copie', 'Quelqu’un a fabriqué un deuxième badge à son nom']] }),

  R('sol', 1, 'Note qui manque', 'Il a manqué le sol',
    'Chaque soir, Abel Kermarec joue trois notes avec son pied. Jeudi, deux seulement sont arrivées. Sur quelle plaque a-t-il posé le pied, au moment où la musique s’est arrêtée ? Donnez son numéro.', 'digits2', '17', ['A06', 'A08', 'A13'],
    'A06 : Hermance Ryckewaert et Oumou Cissé n’ont entendu que deux notes. A08 : « Il joue le do. Il joue le mi. Il a manqué le sol. » A13 : la plaque 17 fait sol.',
    [['A06', 'Il a manqué le sol'], ['A08', 'Il a manqué le sol'], ['A13', 'La plaque 17 fait sol']],
    'La plaque 17, côté nord. Il a joué le do, il a joué le mi, et il a posé le pied sur le sol. Dagny Haugen parlait un français parfait. C’est nous qui n’avions pas l’oreille.',
    ['Le sol, ce n’est pas seulement ce que l’on a sous les pieds.', 'Dagny Haugen a entendu le do, puis le mi (A08). Laquelle manque ?', 'Abel Kermarec a écrit le numéro de chaque note, au réfectoire (A13).']),

  R('hauteur', 1, 'Chute à mesurer', 'Une seconde et demie',
    'Le capteur n’a pas d’yeux, mais il a tout entendu : un départ, puis une arrivée. De combien de mètres Abel Kermarec est-il tombé ?', 'digits2', '11', ['A09', 'A01'],
    'A09 : du choc n° 1 (21:47:12,0) au choc n° 2 (21:47:13,5), il s’écoule 1,5 seconde, donc 11 mètres. A01 : du pont principal au pont inférieur, 31 − 12 = 19 mètres, soit 2,0 secondes ; de la coursive au pont inférieur, 23 − 12 = 11 mètres.',
    [['A09', '21:47:12,0'], ['A09', '21:47:13,5'], ['A09', '1,5 s'], ['A01', '12 m'], ['A01', '23 m'], ['A01', '31 m']],
    'Onze mètres. C’est la hauteur de la coursive, pas celle du pont principal. Il n’est jamais monté regarder la mer. Alors, qui a accroché son casque là-haut ?',
    ['Comptez le temps qui passe entre le choc n° 1 et le choc n° 2 (A09).', 'Une seconde et demie. La réponse est dans le petit tableau, juste en dessous.', 'Vérifiez avec les hauteurs du rapport (A01) : 23 moins 12.']),

  R('acte2', 1, 'Heure à corriger', 'L’heure de la chute',
    'À quelle heure du bord, à la minute près, Abel Kermarec est-il tombé ? Deux chemins mènent à la réponse : une machine, et un gâteau. Ils doivent dire la même chose. (Quatre chiffres.)', 'digits4', '2247', ['A09', 'A11', 'A08'],
    'A09 : 21 h 47 en temps universel. A11 : en décembre, on ajoute une heure pour avoir l’heure du bord, donc 22 h 47. A08 : le gâteau entre au four à 22 h 05 et doit en sortir 42 minutes plus tard, à la troisième note : 22 h 47.',
    [['A09', '21:47:12,0'], ['A09', 'en temps universel'], ['A11', 'il faut ajouter une heure'], ['A08', '22 h 05'], ['A08', '42 minutes']],
    '22 h 47. Une machine et un gâteau sont d’accord. À cette minute, un homme est tombé de la coursive nord. Et à 22 h 53, son badge passait la borne 3. L’enveloppe 2 est ouverte.',
    ['Le capteur ne vit pas à la même heure que vous (A09).', 'Katell Abalain l’a écrit pour la relève : en décembre, il faut ajouter une heure (A11).', 'Vérifiez avec le gâteau : au four à 22 h 05, quarante-deux minutes.'], { gate: 2 }),

  R('fausse', 2, 'Plaque à démasquer', 'La 17 n’est pas la 17',
    'Il n’y a pas de trou, à la place de la 17. Il y a une plaque, bien vissée. Mais ce n’est pas la bonne. Regardez-la de près, dessus et dessous, et comparez. Cochez tout ce qui la trahit.', 'multi', 'attaches,goutte,note,rouille', ['B03', 'B04', 'B05', 'B08', 'A06'],
    'B03 : elle sonne à 370 Hz au lieu de 392 : mauvaise note. B04 : toutes les plaques de la coursive sont rouillées, celle-ci ne l’est pas. B05 : il manque quatre attaches neuves dans la boîte ; ce sont les siennes. A06 et B08 : une goutte de peinture verte est tombée jeudi sur la vraie 17 ; celle-ci n’en a pas. Le reste (elle est carrée, elle est salée, elle tient) est vrai de toutes les plaques.',
    [['B03', '370 Hz'], ['B04', 'Pas de rouille'], ['B05', '36'], ['B08', 'une goutte de peinture verte'], ['A06', 'au-dessus des plaques 16, 17 et 18']],
    'Mauvaise note, pas de rouille, pas de goutte, quatre attaches toutes neuves. Quelqu’un a fait le trou, et quelqu’un l’a rebouché, dans la même nuit. Il a pensé à tout, sauf à l’oreille.',
    ['Cherchez ce qui est vrai de cette plaque, et faux de ses voisines.', 'La réalité augmentée montre la coursive à 21 h 40. Comparez la couleur du métal, et la peinture.', 'Elle est carrée, elle est salée, elle porte un gendarme : comme toutes les autres. Il reste quatre détails.'],
    { choices: [['carre', 'Elle est carrée'], ['rouille', 'Elle n’est pas rouillée'], ['sel', 'Il y a du sel dessus'], ['note', 'Elle ne fait pas la bonne note'], ['goutte', 'Elle n’a pas de goutte verte'], ['poids', 'Elle porte un gendarme sans plier'], ['attaches', 'Ses quatre attaches sont neuves']] }),

  R('quart', 2, 'Marques à lire', 'Deux paires de marques',
    'Prenez en main la vraie plaque 17, remontée du fond, et retournez-la. Sous ses bords, il y a deux marques anciennes et deux marques toutes fraîches. Qu’a-t-on fait à cette plaque, jeudi soir ?', 'choice', 'quart', ['B08', 'B04'],
    'B08 : les marques anciennes sont sous deux côtés qui se font face, les marques fraîches sous les deux autres côtés ; les quatre attaches ont été enlevées à la clé. B04 : une plaque tournée d’un quart de tour entre quand même dans son cadre, et ne porte plus rien.',
    [['B08', 'Celles-là sont toutes fraîches'], ['B08', 'On les a enlevées à la clé'], ['B04', 'Tournée d’un quart de tour']],
    'Un quart de tour. Elle entre dans son cadre, elle a l’air en place, et elle ne porte plus rien. Il suffit ensuite d’attendre un homme qui pose le pied chaque soir, à la même heure, au même endroit. Ce n’est pas un accident. C’est un piège à musicien.',
    ['Une plaque repose sur deux poutres, par deux côtés seulement (B04).', 'Les marques fraîches sont sous les deux autres côtés. Comment a-t-elle pu reposer dessus ?', 'Prenez une feuille carrée, et faites-la tourner sur la table.'],
    { choices: [['sciee', 'On a scié deux de ses côtés'], ['lourde', 'On a posé dessus quelque chose de trop lourd'], ['rouille', 'Rien : une attache rouillée a fini par casser'], ['quart', 'On l’a dévissée, puis tournée d’un quart de tour']] }),

  R('photo', 2, 'Point de vue à retrouver', 'La grive et la nuit',
    'À 22 h 55, Mirko Lazarevic envoie à sa fille la photo d’une grive. Il nous avait dit : « J’étais dans ma cabine. » D’où cette photo a-t-elle été prise ?', 'choice', 'grue', ['B06', 'B12', 'B09'],
    'B06 : derrière la grive, on voit toute la plateforme d’en haut, et la mer. B12 : de 21 h 34 à 23 h 21, quelqu’un de 118 kilos est assis dans la cabine de la grue, à cinquante-deux mètres. B09 : la coursive nord, noire sur la photo, est éteinte de 22 h 52 à 23 h 03. On peut refaire la photo : écran « Carte », « La cabine de la grue ».',
    [['B06', '22 h 55'], ['B12', '21:34'], ['B12', '23:21'], ['B09', '22:52:40'], ['B09', '23:03:05']],
    'De la grue. « J’ai dit : dans ma cabine. Je n’ai pas dit laquelle. » Voilà un alibi, et soixante grammes de plumes. Mais regardez derrière la grive : toute l’Alcyon est allumée, sauf la coursive nord. À cette minute, quelqu’un travaillait là, dans le noir.',
    ['On voit la plateforme de très haut, et la mer autour. Quel endroit du bord monte aussi haut ?', 'Un ticket raconte la soirée d’un siège chauffé à vingt-quatre degrés (B12).', 'Un grutier a deux cabines.'],
    { choices: [['cabine', 'De sa cabine, par le hublot'], ['passerelle', 'De la passerelle de commandement'], ['grue', 'De la cabine de la grue'], ['helisurface', 'De l’hélisurface']] }),

  R('acte3', 2, 'Numéro à lire', 'Le numéro du dessous',
    'Chaque plaque a son numéro, peint dessous. Passez sous la coursive nord, avec la lampe torche. Que lit-on à la place du 17 ?', 'digits3', '151', ['B04', 'A04'],
    'Sous la coursive, d’ouest en est, on lit : 15, 16, 151, 18. B04 : les plaques 145 à 160 forment le plancher de l’atelier de bord.',
    [['B04', '145 à 160'], ['B04', 'Le numéro est peint dessous'], ['A04', 'Quand on marche dessus, on ne le voit pas']],
    '151. Cette plaque a passé sa vie au sec, dans le plancher de l’atelier de bord. Quelqu’un l’en a sortie, l’a portée sur la coursive, et l’a vissée à la place de la 17. Il a oublié une chose : elle portait son nom dessous. L’enveloppe 3 est ouverte.',
    ['Écran « Carte », « Le pont inférieur », « Examiner » : levez la lampe.', 'Cherchez entre le 16 et le 18.', 'Trois chiffres, entre 145 et 160 (B04).'], { gate: 3 }),

  R('service', 3, 'Minutes à compter', 'Mort trop tôt',
    'Pour que le compteur continue, il fallait qu’Abel Kermarec meure hors service. Il est mort en service. De combien de minutes est-il mort trop tôt ?', 'digits2', '18', ['C06', 'A05', 'A09', 'A11'],
    'C06, article 3 : le service du rondier finit à la dernière borne. A05 : la dernière borne est de 23 h 05. A09 et A11 : la chute est de 22 h 47. De 22 h 47 à 23 h 05, il y a 18 minutes.',
    [['C06', 'finit à la dernière'], ['C06', 'Le compteur continue'], ['A05', '23 h 05 — borne 2'], ['A09', '21:47:12,0'], ['A11', 'il faut ajouter une heure']],
    'Dix-huit minutes. Alors quelqu’un a rebouché le trou, changé le casque de place, et laissé le badge finir la ronde. Tout cela pour qu’un homme mort au travail soit mort après le travail. Celui qui a fait cela connaissait la ronde à deux, et le règlement à la virgule près.',
    ['Quand finit le service d’un rondier ? Le règlement le dit (C06).', 'La dernière borne de jeudi est dans le relevé (A05).', 'De 22 h 47 à 23 h 05.']),

  R('noir', 3, 'Lumière à comprendre', 'Pourquoi éteindre ?',
    'Quelqu’un a éteint la coursive nord, deux fois, pour y travailler. Personne ne pouvait le voir. Et dans le noir, tout est plus difficile. Alors, pourquoi éteindre ?', 'choice', 'vide', ['C08', 'C02', 'B07', 'B09', 'B14'],
    'C08 : aucune fenêtre ne donne sur la plaque 17, et la lumière éteinte se remarque plus que la lumière allumée : il ne se cachait pas. B09 : c’est fait à la main, ce n’est pas une panne. B07 et C02 : sur la coursive, personne ne s’attache, sauf ceux qui ont peur ; lui ne s’est pas décroché une seule fois. C08 : le casque a été accroché avec une perche de 2,40 m. B14 : à bord, une personne a peur du vide.',
    [['C08', 'personne n’aurait rien remarqué'], ['C08', 'Il y a donc une autre raison'], ['C02', 'une seule rayure, sans interruption'], ['B07', 'Personne ne s’y attache'], ['B09', 'à la main'], ['B14', 'C’est le vide, patron']],
    'Pour ne pas voir le vide. La lumière éteinte, le harnais, la perche : c’est trois fois la même peur. Toute la nuit, on vous a répété : « Lui, il ne peut pas. » C’était vrai, tant qu’on y voyait clair. Son vertige n’était pas son alibi. C’était sa signature.',
    ['Il ne se cachait de personne (C08). Que voit-on, quand on marche sur une plaque à trous, la lumière allumée ?', 'Le harnais, la perche, la lumière. Ces trois choses disent la même chose de celui qui s’en sert.', 'Le gendarme Prigent a le même problème. Demandez-lui comment il a fini par traverser.'],
    { choices: [['cacher', 'Pour ne pas être vu de la passerelle'], ['oiseaux', 'Pour ne pas attirer les oiseaux'], ['vide', 'Pour ne pas voir le vide'], ['panne', 'Ce n’est pas voulu : c’est une panne']] }),

  R('compteur', 3, 'Compte à refaire', 'Le vrai compte',
    'Chaque soir, Abel Kermarec écrivait à la craie, au dos du compteur, le vrai nombre de jours sans accident. Si quelqu’un avait dit la vérité en octobre, qu’aurait-on lu sur le devant, le vendredi 9 décembre ?', 'digits2', '56', ['C09', 'C03'],
    'C03 : l’accident caché date du 14 octobre 2033, jour zéro. Du 14 octobre au 9 décembre : 17 jours en octobre, 30 en novembre, 9 en décembre, soit 56. C09 : Abel Kermarec avait écrit 55 à la date du 8 décembre. Le lendemain, cela fait 56.',
    [['C03', '14 octobre 2033'], ['C09', '14 oct. : 0'], ['C09', '8 déc. : 55']],
    'Cinquante-six. C’est un petit nombre, et c’est le bon. À minuit, un homme voulait donner un quart de tour de clé, et l’écrire devant tout le monde. Un autre a préféré deux mille.',
    ['Le jour zéro, c’est le jour du dernier accident. Du vrai (C03).', 'Abel Kermarec a écrit une ligne par soir (C09). Que disait la dernière ?', '55 le 8 décembre. Et le 9 ?'])
];

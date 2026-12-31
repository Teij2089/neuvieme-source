// À tour de rôle — énigmes (11). Les réponses ne sont jamais publiées en clair : le moteur n'en garde que l'empreinte.
const R = (id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, extra = {}) => ({ id, act, kind, title, prompt, input, answer, pieces, derivation, mustContain, reward, hints, ...extra });

export const SUS = [['amaury', 'Amaury de Vireval'], ['sidonie', 'Sidonie Maury'], ['brune', 'Brune Chassagne'], ['tristan', 'Tristan Morvan'], ['come', 'Côme Lagarde'], ['edwige', 'Edwige Lenoir'], ['barnabe', 'Barnabé Rouget']];

export const puzzles = [
  R('compte', 1, 'Allées et venues à compter', 'Le compte de la porte',
    'À 21 h 02, la Vis est vide. À 21 h 46, Aliette Sauvan y entre. Entre les deux, comptez les entrées et les sorties. Que faut-il en conclure ?', 'choice', 'ailleurs', ['A05', 'A04', 'A10', 'A11'],
    'A04 : on n’entre dans la Vis que par la salle des gardes, sous la caméra. A05 : treize personnes entrent à 20 h 41, treize sortent à 21 h 02 : la tour est vide. À 21 h 38, le Chevalier entre. À 21 h 40, le Chevalier sort. À 21 h 42, un homme en gambison sort aussi. Une entrée, deux sorties : une personne est arrivée dans la tour sans passer par la porte. A11 : en 1384, on a payé « deux portes en bas, deux en haut ». A10 : une porte a été bouchée en 1979.',
    [['A04', 'il faut y passer, sous la caméra'], ['A05', 'ENTRENT (13)'], ['A05', 'SORTENT (13)'], ['A05', 'Un homme en gambison'], ['A05', 'la Vis était vide'], ['A11', 'deux en bas, deux en haut'], ['A10', 'bouché une petite porte']],
    'Un qui entre, deux qui sortent. La caméra n’a pas menti, elle a même tout dit, mais personne ne lui avait demandé de faire la soustraction. Il y a un autre chemin pour entrer dans cette tour.',
    ['Ne regardez pas les costumes. Faites deux colonnes : entrées, sorties (A05).', 'À 21 h 02, treize entrés, treize sortis : zéro. Repartez de là.', 'Une entrée à 21 h 38. Des sorties à 21 h 40 et à 21 h 42.'],
    { choices: [['cache', 'Un enfant était resté caché dans la tour'], ['panne', 'La caméra a manqué une entrée'], ['ailleurs', 'Quelqu’un est entré par un autre chemin'], ['double', 'Le Chevalier est entré deux fois']] }),

  R('lame', 1, 'Arme à identifier', 'Cent dagues',
    'Tout le château porte une dague. Laquelle a tué Aliette Sauvan ?', 'choice', 'vraie', ['A13', 'A02', 'A14'],
    'A02 : une plaie en triangle, « trois bords qui coupent ». A13 : les dagues des invités se plient, les couteaux font des plaies plates, et les copies des gardes, mouchetées, n’entrent pas, même en poussant. Seule la Miséricorde correspond. A14 : elle a trois tranchants, « toujours vifs ».',
    [['A02', 'Trois bords qui coupent'], ['A13', 'N’entre pas'], ['A13', 'Se plie'], ['A13', 'Correspond'], ['A14', 'toujours vifs']],
    'La vraie, celle de 1384. Et cela ne simplifie rien : un voleur ouvre une vitrine, prend ce qu’il est venu chercher, et le salit aussitôt ? Il y a de la cire neuve dans la plaie. Une dague de musée ne se cire pas la veille d’un vol.',
    ['Quelle est la forme de la plaie (A02) ?', 'Trois lames du château sur quatre sont éliminées par le bloc de gélatine (A13).', 'Une copie mouchetée ne coupe pas. Il en reste une.'],
    { choices: [['invite', 'Une dague d’invité'], ['couteau', 'Un couteau du banquet'], ['copie', 'La copie d’un garde'], ['vraie', 'La vraie Miséricorde']] }),

  R('bougie', 1, 'Bougie à mesurer', 'L’heure de la lanterne',
    'La lanterne d’Aliette Sauvan s’est éteinte en tombant. À quelle heure ? (Quatre chiffres, sur vingt-quatre heures.)', 'digits4', '2151', ['A09', 'A08'],
    'A09 : bougie neuve, 120 mm ; il en reste 103 : elle a perdu 17 mm. À 20 mm par heure, soit 1 mm toutes les 3 minutes, cela fait 51 minutes. A09 et A08 : elle a été allumée à 21 h 00. Il était donc 21 h 51.',
    [['A09', '120 millimètres'], ['A09', '103 mm'], ['A09', '20 millimètres à l’heure'], ['A09', '21 h 00'], ['A08', 'quand la cloche a sonné neuf heures']],
    '21 h 51. À cette minute-là, dans la grande salle, le Duc parlait de son grand-père, et cent vingt personnes l’écoutaient. En haut de la Vis, une petite flamme a basculé. Il y aura désormais une seule question à poser à tout le monde : et vous, à 21 h 51 ?',
    ['Combien de millimètres la bougie a-t-elle perdus (A09) ?', '20 millimètres en une heure : 1 millimètre en combien de minutes ?', '17 millimètres, à 3 minutes chacun, à partir de 21 h.']),

  R('acte2', 1, 'Château à recompter', 'Ce qui dépasse',
    'Aliette Sauvan écrivait : « Il m’en manque. » Comparez ce que l’on a payé en 1384 et ce que l’on montre aux visiteurs. Combien de marches de trop ? Combien d’archères de trop ? Écrivez les deux nombres à la suite. (Quatre chiffres.)', 'digits4', '8412', ['A11', 'A07', 'A08'],
    'A11 : 156 marches et 24 archières payées. A07 : 72 marches et 12 archères montrées. 156 − 72 = 84. 24 − 12 = 12. A08 : Aliette Sauvan avait compté les fenêtres noires aussi : « Une sur deux. » On peut les recompter en tournant autour de la Vis.',
    [['A11', '156 marches'], ['A11', '24 archières'], ['A07', '72'], ['A07', '12'], ['A08', 'Une sur deux']],
    'Quatre-vingt-quatre marches et douze fenêtres que personne ne montre. On ne perd pas quatre-vingt-quatre marches. On les cache, ou on les oublie. L’adjudante Quillard pose l’épaule contre l’armoire aux rouleaux, pousse, et manque de tomber : elle roule. L’enveloppe 2 est ouverte.',
    ['Il y a un compte ancien (A11), et un compte pour les visiteurs (A07).', 'D’abord les marches, ensuite les archères. À chaque fois, une soustraction.', '156 moins 72, puis 24 moins 12.'], { gate: 2 }),

  R('photo', 2, 'Lumière à situer', 'La treizième lumière',
    'À 21 h 43, une lumière de plus éclaire la face nord-ouest de la tour. À quelle marche du second escalier la lampe est-elle posée ? (Deux chiffres.)', 'digits2', '57', ['B06', 'B04', 'B02'],
    'B06 : à 21 h 12, trois fenêtres claires ; à 21 h 43, une quatrième, plus orange. C’est la quatrième archère en partant du bas. B04 : la deuxième est à la marche 33 du second escalier ; d’une archère à la suivante du même escalier, il y a un tour complet, et il y a vingt-quatre marches par tour. 33 + 24 = 57. B02 confirme : une lampe a été posée à la marche 57. On peut refaire la photo : écran « Carte », le chemin de ronde.',
    [['B06', 'une quatrième fenêtre est éclairée'], ['B04', '33'], ['B04', 'un tour complet'], ['B04', 'vingt-quatre marches par tour'], ['B02', 'posé une lampe']],
    'Marche 57. Quelqu’un s’est arrêté là, a posé sa lampe sur le rebord, et a coupé sa lumière d’un bout de plastique orange, pour qu’elle ressemble à une bougie. Du travail d’artiste. Mais il y avait en bas une dame qui savait compter jusqu’à douze.',
    ['Comparez les deux photos (B06). Quelle fenêtre s’est allumée : la première, la deuxième, la quatrième ?', 'Comptez les archères depuis le bas (B04). Les noires sont celles du second escalier.', 'La deuxième archère est à la marche 33. La quatrième est un tour plus haut.']),

  R('gambison', 2, 'Silhouette à reconnaître', 'Celui qui boite',
    'À 21 h 42, un homme en gambison sort de la tour en boitant. Il y revient à 22 h 01. Qui est-ce ?', 'choice', 'tristan', ['A05', 'B10', 'B08', 'B01'],
    'B10 : à 21 h 50, « T. M., 38 ans, gambison » reçoit une piqûre dans le dos, et il est là tous les samedis à la même heure. B08 : Tristan Morvan raconte à sa sœur l’échange dans le « placard », à la douzième marche. B01 : ce placard est la petite pièce entre les deux escaliers. A05 : il boite, il baisse la tête. Il est entré en armure à 21 h 38, et il est ressorti en gambison : c’est ce que l’on porte sous l’armure.',
    [['A05', 'Il boite'], ['B10', 'T. M., 38 ans, gambison'], ['B08', 'Deux vertèbres'], ['B08', 'Une tape sur l’épaule'], ['B01', 'douzième marche']],
    'Le Chevalier sans visage, en chemise matelassée, avec deux vertèbres cassées et une peur bleue du courrier recommandé. À 21 h 51, il est allongé sur le ventre, sous une tente. Reste une question gênante : pendant ce temps, qui était dans l’armure ?',
    ['Un gambison, c’est ce que l’on met sous une armure. Qui en portait une ?', 'Où va-t-on, quand on boite ? Un cahier note tout (B10).', 'Des initiales, un âge, et une sœur qui n’est pas surprise (B08).'],
    { choices: SUS }),

  R('chevaliers', 2, 'Différences à trouver', 'Deux chevaliers',
    'Comparez le Chevalier de 21 h 10 et celui de 21 h 55. Cochez tout ce qui a changé.', 'multi', 'genou,oiseau,poing,taille', ['B09', 'A08', 'B08'],
    'B09 : le plumet passe de 1,98 m à 1,82 m ; le poing gauche se lève ; il met un genou en terre, alors qu’il ne se baissait pas à 21 h 24 ; une chouette se pose sur lui. A08 : « Il s’est mis à genoux. » B08 : Tristan Morvan ne peut plus mettre un genou par terre. La visière est baissée du début à la fin, et aucune pièce ne dit qu’il ait parlé ou changé d’arme.',
    [['B09', '1,98 m'], ['B09', '1,82 m'], ['B09', 'Le poing gauche levé'], ['B09', 'met un genou en terre'], ['B09', 'se pose sur son poing'], ['A08', 'à genoux'], ['B08', 'mettre un genou par terre']],
    'Seize centimètres de moins, un genou qui plie, un poing qui se lève tout seul, et une chouette qui rentre à la maison. Deux personnes, une seule tête de fer. Tristan Morvan jure que l’autre était Côme Lagarde. La chouette n’a pas l’air d’accord.',
    ['Lisez la hauteur du plumet, au début, au milieu, à la fin (B09).', 'Que fait-il quand un enfant s’approche, à 21 h 24, puis à 21 h 55 ?', 'Quatre choses changent. Un bras, une jambe, une mesure, et une visite.'],
    { choices: [['taille', 'Il est plus petit'], ['visiere', 'Sa visière est levée'], ['poing', 'Il lève le poing gauche'], ['parle', 'Il parle'], ['genou', 'Il s’agenouille'], ['epee', 'Il a changé d’arme'], ['oiseau', 'Un oiseau se pose sur lui']] }),

  R('acte3', 2, 'Lames à peser', 'La vieille dame du râtelier',
    '« La jeune a pris des rides, la vieille a mis une robe neuve. Elles ont échangé leurs places. » Où dort la vraie Miséricorde ? Écrivez le numéro de son piton, puis son poids en grammes. (Quatre chiffres.)', 'digits4', '7352', ['B14', 'B05', 'B03', 'A14', 'B07'],
    'B14 et B05 : le 14 avril, une treizième copie a été vieillie, et une lame ancienne a été polie. B07 : dans la vitrine, c’était la copie. La vraie a donc pris la place d’une copie neuve, au râtelier des gardes. B03 : onze dagues pèsent environ 410 g, celle du piton 7 en pèse 352. A14 : la vraie pèse 352 g. 7 puis 352 : 7352.',
    [['B14', 'échangé leurs places'], ['B05', 'treizième'], ['B05', 'polissage'], ['B07', 'Ce n’est pas elle'], ['B03', '352 g'], ['A14', '352 grammes']],
    'Piton 7, 352 grammes. Elle avait caché la plus précieuse de toutes au seul endroit où personne ne regarde : au milieu des autres. Elle a dansé, elle a trempé dans la sauce, elle a tué, et elle est rentrée se pendre à son clou. L’enveloppe 3 est ouverte.',
    ['Qui est « la jeune », et qui est « la vieille » (B14, B05) ?', 'La vraie a l’air neuve, maintenant. Où met-on une dague neuve, dans ce château ?', 'Le certificat donne un poids (A14). Cherchez-le sur la balance (B03).'], { gate: 3 }),

  R('regie', 3, 'Alibi à démonter', 'Des lumières trop justes',
    '« Toutes les lumières sont parties à l’heure. » À 21 h 51, au mot « toit », la lune s’est allumée sur la charpente. Qui l’a allumée ?', 'choice', 'voix', ['C06', 'B11', 'C10'],
    'C06 : le mode automatique est activé à 21 h 36, et l’effet 16 est déclenché par le mot « toit », avec 0,0 s de retard. B11 : la lumière change « à l’instant exact du mot toit », et c’est le Duc qui parle. C10 : les musiciens l’ont entendu descendre par l’échelle ; « Trop pile. » Une main a toujours un peu de retard ; un micro, jamais.',
    [['C06', 'Mode automatique activé'], ['C06', 'toit'], ['C06', '0,0 s'], ['B11', 'À l’instant exact du mot « toit »'], ['C10', 'Trop pile']],
    'Le Duc, sans le savoir, avec sa propre voix. Le pupitre l’écoutait. Pendant trente minutes, il n’y a eu personne derrière le rideau : un homme qui ne se trompe jamais d’une seconde, c’est une machine. La première erreur, trois secondes, à 22 h 06, c’est lui qui rentre.',
    ['Une main humaine a toujours un petit retard. Regardez la dernière colonne (C06).', 'De 21 h 36 à 22 h 06, qu’y a-t-il d’écrit dans « Déclenché par » ?', 'Quelqu’un a dit « toit », dans un micro (B11).'],
    { choices: [['regisseur', 'Côme Lagarde, depuis la régie'], ['musiciens', 'Un des musiciens'], ['voix', 'La voix du Duc, dans son micro'], ['invite', 'Un invité, par erreur']] }),

  R('armure', 3, 'Rôle à redistribuer', 'Une tête de fer pour deux',
    'Tristan Morvan dit : « C’était Côme. » Côme Lagarde dit : « C’était moi. » Qui était dans l’armure, de 21 h 40 à 22 h 12 ?', 'choice', 'sidonie', ['C08', 'C11', 'B09', 'B12', 'B02', 'C12'],
    'C08 : l’armure de réserve va à une personne de 1,66 m à 1,74 m, chaussant du 37 au 39. Restent Sidonie Maury et Edwige Lenoir. C12 : Edwige Lenoir est à table à 21 h 51. B02 : une pointure 38 est montée de la cave à la petite pièce. B09 : le poing gauche levé, et la chouette. B12 : Berthe suit Sidonie Maury partout, et la dernière pesée est de 20 h 55. C11 : Côme Lagarde ne sait rien de la chouette, et il parle d’un bonbon au lieu d’une pâquerette.',
    [['C08', 'de 1,66 m à 1,74 m'], ['C08', '1,70 m'], ['C08', '1,83 m'], ['C11', 'Un bonbon'], ['C11', 'Quel animal'], ['B12', '20 h 55'], ['B12', 'Elle suit Mme Maury partout'], ['B02', 'Pointure 38'], ['C12', 'son hennin cache trois personnes']],
    'La fauconnière, le poing levé par habitude, avec une chouette dessus et une fleur dans le gant. Elle croyait dépanner un collègue malade. Tristan Morvan n’a pas menti, il s’est trompé. Côme Lagarde ne s’est pas trompé.',
    ['Une armure a une taille. Mesurez tout le monde (C08).', 'Il en reste deux. L’une d’elles est sur une photo, à 21 h 51 (C12).', 'Qui tient son poing gauche levé, même quand il n’y a rien dessus ?'],
    { choices: SUS }),

  R('avances', 3, 'Compte à refaire', 'Le prix d’une copie',
    '« Rendez-moi mes avances », dit l’acheteur. Combien Côme Lagarde a-t-il reçu de lui, en tout, avant la fête ? (En euros, quatre chiffres.)', 'digits4', '7500', ['C04', 'C07', 'B07'],
    'B07 : l’acheteur s’appelle Kessler. C04 : trois virements de « K. Conseil » : 1 500 € le 20/04, 2 000 € le 18/05, 4 000 € le 15/06. Total : 7 500 €. C07 : l’acheteur parle de ses « avances ». Le salaire et les 30 € de Tristan Morvan n’en font pas partie.',
    [['B07', 'Kessler'], ['C04', '1 500,00 €'], ['C04', '2 000,00 €'], ['C04', '4 000,00 €'], ['C04', 'K. Conseil'], ['C07', 'Rendez-moi mes avances']],
    '7 500 euros, partis aussitôt chez sa mère. En échange, il aurait livré une copie à 180 euros, que la forgeronne avait vieillie au thé. L’acheteur, lui, avait une balance.',
    ['Comment s’appelle l’acheteur (B07) ? Quelle lettre retrouve-t-on sur le relevé (C04) ?', 'Il y a trois virements avec la même signature.', '1 500, plus 2 000, plus 4 000.'])
];

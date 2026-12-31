// À tour de rôle — enveloppe 3 : treize pièces.
const E3 = { where: 'Enveloppe 3.', unlockedBy: 'Ouverte par la pesée du râtelier.' };

export default [
  {
    id: 'C01', act: 3, profile: 'terrain', duo: 'A', type: 'pv', title: 'Autour de la roulotte bleue', support: 'Rapport avant perquisition',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', ref: 'Repérages autour de la roulotte de M. LAGARDE, basse-cour', title: 'RAPPORT COMPLÉMENTAIRE',
      meta: [['Date', 'Dimanche 24 juin 2035, 5 h 40'], ['Rédactrice', 'Adjudante Bérengère QUILLARD']],
      paras: [
        'La roulotte sert de logement et d’atelier au régisseur. Sous le perron, j’ai trouvé des chutes de **polystyrène peint en pierre**. Elles vont avec le panneau de la douzième marche. Même gris, même mousse, même araignée peinte dans le coin.',
        'Sur le côté, un paquet de roulettes, « lot de 6 ». Il en reste deux. Sous le meuble aux rouleaux, il y en a quatre.',
        'Les bottes de M. Lagarde sèchent sur le timon. **Pointure 43.**',
        'La porte est fermée. Il a la clé, et il est poli. La commandante veut une autorisation, et cinq minutes d’avance sur lui. Je lui ai demandé de m’aider à démonter les tréteaux.'
      ],
      note: 'Ajout à la main : « Il m’a dit que mes grelots sonnaient faux. Il a raison, il y en a un en plastique. »', sign: 'B. Quillard'
    },
    clue: { proves: 'Le faux mur de la petite pièce et les roulettes du meuble viennent de la roulotte de Côme Lagarde. Il chausse du 43, comme les traces.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C02', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Une ancienne parmi les neuves', support: 'Rapport de laboratoire',
    content: {
      org: 'LABORATOIRE — ANTENNE MOBILE', ref: 'Scellé 9 — dague du râtelier, piton 7', title: 'UNE ANCIENNE PARMI LES NEUVES',
      sections: [
        { h: 'Le métal', p: ['Fer du quatorzième siècle, plein de petites scories. 31 centimètres, 352 grammes, trois tranchants vifs. **C’est la Miséricorde de Vireval, la vraie.** Elle a été polie au printemps, et cirée.'] },
        { h: 'Le bouchon', p: ['La pointe était cachée par une boule de cire grise. Elle a sauté quand la dague a servi, et **on l’a remise en place, encore molle**, en appuyant avec le doigt. Avec une bague, plutôt : il y a une empreinte en creux, deux lettres dans un rond, **T L**.'] },
        { h: 'Le sang', p: ['On l’a bien essuyée. Pas assez. Dans la rainure de la lame, le sang de Mme Sauvan. Sous l’ébréchure de la garde, un autre sang, **le même que sur la corde** du second escalier.'] },
        { h: 'Conclusion', p: ['C’est l’arme du crime. Celui qui la tenait s’est coupé la paume droite, puis il l’a **rendue au râtelier** avec les autres, à 23 h 10.'] }
      ],
      sign: 'P. Dargent, police technique'
    },
    clue: { proves: 'La dague du piton 7 est la vraie Miséricorde, et l’arme du crime. Le meurtrier s’est coupé, il porte une bague marquée T L, et il a rendu la dague.', excludes: 'La copie volée dans la vitrine.', ...E3 }
  },
  {
    id: 'C03', act: 3, profile: 'terrain', duo: 'A', type: 'form', title: 'Le cahier du râtelier', support: 'Registre d’emprunt des costumes',
    content: {
      org: 'NUIT CLOSE — COSTUMES DES GARDES', ref: 'Une dague par garde. On signe, on la porte, on la rend. On ne se bat pas avec.', hand: true,
      fields: [
        ['Piton 1', 'J. Lemaître. Prise 17 h 50, rendue 23 h 10'], ['Pitons 2 à 6', 'Les cinq cousins Bardin. Prises 17 h 55, rendues 23 h 10'],
        ['**Piton 7**', '**C. Lagarde. Prise 18 h 05**, rendue 23 h 10'], ['Piton 8', 'F. Nguyen. Prise 18 h 10, rendue 23 h 10'], ['Pitons 9 à 12', 'La chorale. Prises 18 h 15, rendues 23 h 10'],
        ['Remarque', 'Mme Sauvan est passée à 18 h. Elle voulait que le piton 7 **reste au mur ce soir**. Elle a dit : « Elle est fatiguée. » On a ri, et on l’a oublié. Il manquait une dague pour M. Lagarde.']
      ],
      sign: 'La costumière', stamp: 'Rendu complet'
    },
    clue: { proves: 'De 18 h 05 à 23 h 10, la dague du piton 7 était à la ceinture de Côme Lagarde. Aliette Sauvan avait demandé qu’on la laisse au mur.', excludes: 'Les onze autres gardes.', ...E3 }
  },
  {
    id: 'C04', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'bank', title: 'Le compte de Côme Lagarde', support: 'Relevé bancaire',
    content: {
      bank: 'Crédit de la Vallée', title: 'Relevé de compte, du 01/04/2035 au 22/06/2035', holder: 'M. Côme LAGARDE', account: 'Compte courant n° …2784',
      cols: ['N°', 'Date', 'Opération', 'Débit', 'Crédit', 'Solde'],
      rows: [
        ['', '01/04', 'Solde précédent', '', '', '112,40 €'],
        ['1', '02/04', 'Château de Vireval, salaire de mars', '', '1 640,00 €', '1 752,40 €'],
        ['2', '05/04', 'Liquidation Théâtre du Lampion, mensualité', '900,00 €', '', '852,40 €'],
        ['3', '20/04', 'Virement K. Conseil, « repérages »', '', '1 500,00 €', '2 352,40 €'],
        ['4', '24/04', 'Décors et Matières, polystyrène, peinture pierre', '212,00 €', '', '2 140,40 €'],
        ['5', '05/05', 'Virement T. Morvan, « samedi »', '', '30,00 €', '2 170,40 €'],
        ['6', '07/05', 'Liquidation Théâtre du Lampion, mensualité', '900,00 €', '', '1 270,40 €'],
        ['7', '18/05', 'Virement K. Conseil, « plan de scène »', '', '2 000,00 €', '3 270,40 €'],
        ['8', '21/05', 'Virement à Mme O. Lagarde, « tiens bon »', '1 800,00 €', '', '1 470,40 €'],
        ['9', '02/06', 'Virement T. Morvan, « samedi »', '', '30,00 €', '1 500,40 €'],
        ['10', '15/06', 'Virement K. Conseil, « avant la première »', '', '4 000,00 €', '5 500,40 €'],
        ['11', '18/06', 'Virement à Mme O. Lagarde, « presque fini »', '4 500,00 €', '', '1 000,40 €'],
        ['12', '22/06', 'Vallée Grillages, acompte volière, au nom de Mme S. Maury', '300,00 €', '', '700,40 €']
      ],
      footer: 'Crédit de la Vallée — vos projets méritent un public.'
    },
    clue: { proves: 'Côme Lagarde a reçu trois virements de « K. Conseil » avant le vol. La veille de la fête, il a payé un acompte pour la volière de Sidonie Maury.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C05', act: 3, profile: 'interrogatoire', duo: 'A', type: 'letter', title: 'Le discours de dimanche', support: 'Feuille pliée en quatre, dans la doublure de sa robe',
    content: {
      ref: 'De la main d’Aliette Sauvan. En haut : « À lire dimanche, 11 heures, devant tout le monde. Ne pas pleurer. »',
      lines: [
        'Mes amis, je compte les marches de cette tour depuis quarante ans, et depuis quarante ans je me trompe.',
        'Il n’y a pas un escalier dans la Vis. **Il y en a deux.** Les bâtisseurs les ont mis l’un dans l’autre, pour que deux personnes puissent monter et descendre sans jamais se rencontrer. Je trouve que c’est la chose la plus triste et la plus belle que l’on ait construite ici.',
        'Quelqu’un me l’avait dit. C’était un samedi de juin, en 2001. Il avait sept ans, une dent en moins, et de la poussière jusqu’aux oreilles. Il avait compté quatre-vingt-quatre marches, tout seul, dans le noir. Et moi, j’ai ri. J’ai fait rire tout le monde.',
        'On ne rit pas d’un enfant qui a compté.',
        'Il est ici ce matin. Il éclaire nos fêtes. Alors j’ai demandé à Amaury que l’on mette une plaque, et la voici : **« Escalier de Côme »**.',
        'Côme, je te demande pardon. Est-ce que tu veux bien nous le faire visiter ?'
      ]
    },
    clue: { proves: 'Le garçon de 2001 était Côme Lagarde : il connaissait le second escalier depuis l’enfance. Aliette Sauvan allait lui demander pardon, et donner son nom à l’escalier.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C06', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'La mémoire du pupitre', support: 'Journal du jeu de lumières',
    content: {
      org: 'RÉGIE DE LA GRANDE SALLE — journal automatique', title: 'Samedi 23 juin 2035, effets 11 à 21',
      intro: 'Le pupitre note chaque effet, et ce qui l’a déclenché : une main sur le curseur, une heure, ou un mot dit dans le micro du Duc.',
      cols: ['Effet', 'Heure', 'Déclenché par', 'Retard'],
      rows: [
        ['11. Lanternes de la cour', '21 h 00', 'une main', '0,7 s'], ['12. Entrée des plats', '21 h 21', 'une main', '0,8 s'], ['13. Musiciens', '21 h 34', 'une main', '0,6 s'], ['**Mode automatique activé**', '**21 h 36**', 'une main', ''],
        ['14. Pénombre', '21 h 40', 'l’heure', '0,0 s'], ['15. Le Duc se lève', '21 h 48', 'l’heure', '0,0 s'], ['16. Lune sur la charpente', '21 h 51', 'le mot « **toit** »', '0,0 s'], ['17. Toast', '21 h 54', 'le mot « **verre** »', '0,0 s'], ['18. Danse', '22 h 00', 'l’heure', '0,0 s'],
        ['**Mode automatique arrêté**', '**22 h 06**', 'une main', ''], ['19. Fin de la danse', '22 h 06', 'une main', '**3,1 s**'], ['20. Fromages', '22 h 15', 'une main, la gauche', '1,9 s'], ['21. Dessert', '22 h 27', 'une main, la gauche', '1,7 s']
      ],
      notes: ['Les curseurs sont à droite. Avant 21 h 36, l’opérateur est droitier. **Après 22 h 06, il se sert de sa main gauche.**']
    },
    clue: { proves: 'De 21 h 36 à 22 h 06, personne n’a touché le pupitre : tout était programmé. Et le régisseur, droitier, est revenu avec une main qui ne servait plus.', excludes: 'Le premier alibi de Côme Lagarde.', ...E3 }
  },
  {
    id: 'C07', act: 3, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'audio', title: 'Écoute n° 3 — Quatre cent dix grammes', support: 'Interception, dimanche, 5 h 12',
    content: {
      ref: 'Du 06 39 98 70 03 (carte prépayée, sans nom) au 06 39 98 90 41 (M. Kessler, voiture grise, au bout du pont) — dimanche 24 juin 2035, 5 h 12',
      lines: [
        { sp: 'M. Kessler', t: 'Je suis là. Je vois des gendarmes. Beaucoup.' },
        { sp: 'Le vendeur', t: 'Ils ne fouilleront pas cent soixante personnes. À sept heures, je sors avec les tréteaux. Vous aurez la dague.' },
        { sp: 'M. Kessler', t: 'Posez-la sur une balance.' },
        { sp: 'Le vendeur', t: 'Pourquoi ?' },
        { sp: 'M. Kessler', t: 'Parce que je paie quarante-cinq mille euros, et que je suis méfiant.' },
        { sp: 'Le vendeur', t: '[Un long silence. Un bruit de tiroir.] **Quatre cent dix grammes.**' },
        { sp: 'M. Kessler', t: 'La vraie en pèse **trois cent cinquante-deux**. Vous avez volé un presse-papiers, mon ami.' },
        { sp: 'Le vendeur', t: 'Ce n’est pas possible. Elle était dans la vitrine. Je l’ai prise dans la vitrine.' },
        { sp: 'M. Kessler', t: 'Alors quelqu’un a été plus malin que vous. **Rendez-moi mes avances.** Et ne m’appelez plus.' },
        { sp: 'Le vendeur', t: '[Tout bas.] Trois cent cinquante-deux. Elle était légère. Elle était légère, à ma ceinture.' }
      ],
      voices: { 'M. Kessler': { pitch: 0.76, rate: 0.92 }, 'Le vendeur': { pitch: 1.0, rate: 0.94 } }
    },
    clue: { proves: 'Le voleur n’a emporté qu’une copie, et il vient de comprendre que la vraie dague était à sa ceinture. L’acheteur réclame ses avances.', excludes: 'Rien seul : la carte est sans nom.', ...E3 }
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'L’armure de réserve', support: 'Rapport de laboratoire',
    content: {
      org: 'LABORATOIRE — ANTENNE MOBILE', ref: 'Scellé 11 — armure de réserve, sur son mannequin, à l’armurerie', title: 'À QUI VA-T-ELLE ?',
      sections: [
        { h: 'Les mesures', p: ['Une armure ne triche pas : trop grand, on ne ferme pas les genouillères ; trop petit, on marche dessus. Celle-ci va à une personne **de 1,66 m à 1,74 m**, chaussant du 37 au 39.'], table: { cols: ['Personne', 'Taille', 'Pointure'], rows: [['Amaury de Vireval', '1,81 m', '44'], ['Sidonie Maury', '**1,70 m**', '**38**'], ['Brune Chassagne', '1,73 m', '41'], ['Tristan Morvan', '1,86 m', '45'], ['Côme Lagarde', '**1,83 m**', '**43**'], ['Edwige Lenoir', '1,68 m', '39'], ['Barnabé Rouget', '1,71 m', '42']] } },
        { h: 'Ce qu’il y avait dedans', p: ['Dans le gantelet gauche, une petite **plume rayée**, de chouette. Sur le cuir du même gantelet, des marques de serres toutes fraîches.', 'Au bout du gantelet droit, un pétale blanc.'] },
        { h: 'Le mannequin', p: ['Elle a été raccrochée **dans le noir** : les gantelets sont inversés, et une sangle du dos passe par-dessus l’épaule. De face, on ne voit rien.'] }
      ],
      sign: 'P. Dargent, police technique'
    },
    clue: { proves: 'L’armure de réserve est bien trop petite pour Côme Lagarde. La personne qui la portait mesure entre 1,66 m et 1,74 m, chausse au plus du 39, et une chouette s’est posée sur sa main.', excludes: 'Côme Lagarde dans l’armure, Tristan Morvan, Amaury de Vireval, Brune Chassagne, Barnabé Rouget.', ...E3 }
  },
  {
    id: 'C09', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'courrier', title: 'Le Lampion s’éteint', support: 'Lettre d’un liquidateur',
    content: {
      from: ['Étude Marchand', 'Liquidateur judiciaire'], to: ['M. Côme Lagarde', 'Château de Vireval'], place: 'Vireval', date: 'lundi 4 juin 2035', subject: 'Théâtre du Lampion, dernière relance',
      body: [
        'Monsieur,',
        'Le Théâtre du Lampion, que vous dirigiez, a fermé ses portes en 2031 après trois saisons. Il reste dû la somme de **38 200 euros**.',
        'Votre mère, Mme Odile Lagarde (05 36 49 40 02), s’était portée caution. À défaut de règlement au **lundi 2 juillet 2035**, sa maison sera mise en vente.',
        'Vous nous demandez si l’on peut attendre « jusqu’après la Saint-Jean, le temps de vendre un accessoire ». Nous avons pris bonne note de cette formule, sans la comprendre.',
        'Nous joignons à ce courrier vos effets personnels retrouvés au vestiaire : un nez rouge, une lampe de coulisse, et l’écrin vide d’une **chevalière de laiton, marquée T L**.'
      ],
      sign: 'Maître Marchand'
    },
    clue: { proves: 'Côme Lagarde devait trouver 38 200 euros avant le 2 juillet, ou sa mère perdait sa maison. Sa chevalière porte les lettres T L, comme Théâtre du Lampion.', excludes: 'Rien seul.', ...E3 }
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Trois musiciens devant un rideau', support: 'Audition collective',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', ref: 'Audition du trio « Vielle que vaille », galerie des musiciens', title: 'AUDITION',
      meta: [['Heure', '5 h 05'], ['Remarque', 'Ils répondent à tour de rôle, et toujours dans le même ordre.']],
      qa: [
        ['Vous étiez devant le rideau de la régie ?', '(La vielle.) Toute la soirée. Il est derrière, nous devant. On ne se voit pas. On s’entend.'],
        ['Et il était là ?', '(Le tambourin.) Son pupitre, oui : les lumières tombaient pile. Trop pile. **D’habitude, il a une petite seconde de retard. C’est humain, on joue avec.** Là, on courait après.'],
        ['Vous l’avez vu passer ?', '(La flûte.) À neuf heures et demie passées, la planche a grincé. **Il est descendu par l’échelle, côté cuisines.** J’ai pensé : il va fumer.'],
        ['Quand est-il revenu ?', '(La vielle.) Pendant la danse, tout à la fin. Il soufflait comme un bœuf. (Le tambourin.) Il avait la main droite **dans la poche**. (La flûte.) Il a raté la dernière mesure. Il ne la rate jamais.'],
        ['Il a dit quelque chose ?', '(Tous les trois.) « Pardon. »']
      ],
      note: 'Ajout à la main : « La danse va de 22 h à 22 h 06. »', sign: 'B. Quillard'
    },
    clue: { proves: 'Côme Lagarde a quitté la régie un peu après 21 h 30, par les cuisines. Il est revenu vers 22 h 06, essoufflé, une main dans la poche.', excludes: 'Le premier alibi de Côme Lagarde.', ...E3 }
  },
  {
    id: 'C11', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'La deuxième version de Côme Lagarde', support: 'Nouvelle audition',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', ref: 'Nouvelle audition de Côme LAGARDE, 41 ans, à sa demande', title: 'AUDITION',
      meta: [['Heure', '5 h 20'], ['Remarque', 'Il a gardé ses gants de garde. Il porte sa bague par-dessus, et il la mordille.']],
      qa: [
        ['Vous vouliez corriger quelque chose.', 'Oui. Je n’étais pas à la régie. Je couvrais Tristan. Le samedi, je le remplace dans l’armure. **De 21 h 40 à 22 h 14, le Chevalier, c’était moi.** Il y a une caméra : regardez-la. On ne voit que moi.'],
        ['On voit un heaume.', 'C’est le principe.'],
        ['Une petite fille vous a donné quelque chose.', 'Oui. **Un bonbon**, je crois. Les enfants donnent toujours des bonbons. J’ai hoché la tête, je ne pouvais pas me baisser, dans cette ferraille.'],
        ['Et l’animal ?', 'Quel animal ?'],
        ['Rien. Merci, monsieur Lagarde.', 'Je peux savoir quel animal ?']
      ],
      note: 'Ajout à la main : « Il a pensé à la caméra. Il n’a pas pensé à regarder le film. »', sign: 'B. Quillard'
    },
    clue: { proves: 'Côme Lagarde prétend maintenant qu’il était le Chevalier. Mais il ne sait rien de la pâquerette, ni du genou en terre, ni de la chouette : il n’y était pas.', excludes: 'Le second alibi de Côme Lagarde.', ...E3 }
  },
  {
    id: 'C12', act: 3, profile: 'terrain', duo: 'A', type: 'table', title: 'Où était tout le monde à 21 h 51 ?', support: 'Tableau de vérification',
    content: {
      org: 'GENDARMERIE NATIONALE — VIREVAL', title: 'À 21 h 51, qui peut le prouver ?',
      intro: 'Établi dans la nuit, avec les films et les photos des invités. J’ai regardé quatre heures de saucisses.',
      cols: ['Personne', 'Où', 'Preuve'],
      rows: [
        ['Amaury de Vireval', 'Grande salle', 'Son discours, de 21 h 48 à 21 h 54, enregistré'],
        ['Edwige Lenoir', 'Grande salle', 'Photo d’un invité, **21 h 51** : son hennin cache trois personnes'],
        ['Barnabé Rouget', 'Chapelle', 'Cent un coups de cloche, à la main, de 21 h 48 à 21 h 53'],
        ['Brune Chassagne', 'Forge', 'Démonstration filmée sans coupure, de **21 h 45 à 22 h 10**'],
        ['Tristan Morvan', 'Poste de secours', 'Allongé, sous les yeux de l’infirmière, à partir de 21 h 50'],
        ['« Le Chevalier »', 'Salle des gardes', 'Sous la caméra. **Reste à savoir qui**'],
        ['**Deux personnes**', '**?**', 'Il me reste une armure, et deux personnes à mettre dedans']
      ],
      notes: ['B. Quillard, 5 h 50. « J’ai enlevé mon chapeau à grelots. Cela devenait sérieux. »']
    },
    clue: { proves: 'À 21 h 51, cinq suspects sont ailleurs, et c’est prouvé. Il en reste deux pour une seule armure : l’un était dedans, l’autre était en haut.', excludes: 'Amaury de Vireval, Edwige Lenoir, Barnabé Rouget, Brune Chassagne, Tristan Morvan.', ...E3 }
  },
  {
    id: 'C13', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Le chemin de l’autre escalier', support: 'Trajets chronométrés',
    content: {
      org: 'LABORATOIRE — ANTENNE MOBILE', ref: 'Trajets refaits à pied, de nuit, par P. Dargent, en bottes', title: 'PAR LE MUR',
      sections: [
        { h: 'Le trajet', p: ['Je suis partie de la régie, et je suis revenue à la régie, **sans passer une seule fois devant la caméra**.'], table: { cols: ['Étape', 'Durée'], rows: [['De la régie à la cave, par les cuisines', '3 min'], ['De la cave à la petite pièce', '1 min'], ['De la petite pièce au chartrier', '2 min'], ['Du chartrier à la cave, en descendant', '3 min'], ['De la cave à la régie', '3 min']] } },
        { h: 'Total', p: ['**Douze minutes** aller et retour. Entre 21 h 36 et 22 h 06, il y en a trente. Il reste de quoi attendre qu’une place se libère, ouvrir une vitrine, et se bander la main.', 'Dans la petite pièce, on ne tient pas à trois. Il a donc attendu dans le noir que le Chevalier, le vrai, soit ressorti, à **21 h 42**, avant d’allumer sa lampe.'] }
      ],
      sign: 'P. Dargent, police technique'
    },
    clue: { proves: 'De la régie au chartrier et retour, il faut douze minutes par le second escalier. En trente minutes, le meurtrier avait largement le temps.', excludes: 'Rien seul.', ...E3 }
  }
];

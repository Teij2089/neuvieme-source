// La Dame du pont huit — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Énigme « Le canot ne connaît pas l’heure » (milles et minutes).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'PAQUEBOT L’AMARANTE — ENQUÊTE DE BORD';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'scientifique', type: 'audio', title: 'Écoute n° 3 — la loge', support: 'Écoute autorisée par la commandante',
    content: {
      ref: 'Écoute n° 3 — dimanche 18 avril 2032, 8 h 05 — du poste 70 03 vers un téléphone sans nom',
      lines: [
        { sp: 'Ludmila Orsini', t: 'C’est moi. Ils ont trouvé la 712. Ils ont trouvé ma pastille au miel.' },
        { sp: 'La voix', t: 'Tu n’as rien fait de mal, Ludmila.' },
        { sp: 'Ludmila Orsini', t: 'Tu m’avais dit : une farce ! **« Célestine veut filer regarder les étoiles sans qu’on la gronde. Mets-toi dans le lit de la 712, le petit doit croire que c’est elle. »** J’ai mis la perruque. J’ai changé les numéros. J’ai ronflé en si bémol !' },
        { sp: 'La voix', t: 'Et tu as été parfaite.' },
        { sp: 'Ludmila Orsini', t: 'Elle était déjà morte. Pendant que je faisais la vieille dame, elle était à dix mètres, derrière la vitre, dans le noir. **Tu le savais ?**' },
        { sp: 'La voix', t: '[Un froissement de paillettes.] À dix heures, on accroche les amarres, et c’est fini.' },
        { sp: 'Ludmila Orsini', t: 'À dix heures, ils emmènent le petit Nilo.' },
        { sp: 'La voix', t: 'Soigne ta gorge. [On raccroche.]' }
      ],
      voices: { 'Ludmila Orsini': { pitch: 1.1, rate: 0.96 }, 'La voix': { pitch: 0.98, rate: 1.0 } }
    },
    clue: c3('Ludmila Orsini jouait la vieille dame endormie dans la 712. Elle croyait à une farce. La personne qui le lui a demandé porte une robe à paillettes.', 'Ludmila Orsini, pour le crime : elle ne savait pas.')
  },
  {
    id: 'C02', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'invoice', title: 'La note d’un passager', support: 'Note de fin de croisière, cabine 814',
    content: {
      company: 'COMPAGNIE DES ÎLES', addr: ['Paquebot L’Amarante', 'Croisière du 10 au 18 avril 2032'], title: 'Note de bord — cabine 814',
      client: 'M. le baron de Saint-Fiacre',
      lines: [['Service, 14 € par nuit, 8 nuits', '112 €'], ['Bar : un verre d’eau, rondelle de citron offerte', '0 €'], ['Achats à bord : gants de vaisselle', '6 €']],
      total: '118 €',
      notes: ['Le service est obligatoire. **14 € par passager et par nuit, le même pour tout le monde.**', '« Le service est entièrement reversé aux 210 membres de l’équipage. » Signé : C. Mornay, directrice hôtelière.']
    },
    clue: c3('Chaque passager paie 14 € de service par nuit. Cordélia Mornay certifie que tout va à l’équipage.', 'Rien seul : combien l’équipage reçoit-il vraiment ?')
  },
  {
    id: 'C03', act: 3, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'bank', title: 'Le relevé de Cordélia Mornay', support: 'Relevé de compte, obtenu par satellite',
    content: {
      bank: 'BANQUE DES ESCALES', title: 'Relevé de compte — 1er janvier au 15 avril 2032', holder: 'Mme Cordélia MORNAY', account: 'Compte n° …6100',
      cols: ['Date', 'Opération', 'Débit', 'Crédit'],
      rows: [
        ['05/01', 'Salaire, Compagnie des Îles', '', '2 900,00'],
        ['12/01', 'Virement reçu, Embruns Conseil', '', '7 200,00'],
        ['14/01', 'Loyer', '780,00', ''],
        ['02/02', 'Virement reçu, Embruns Conseil', '', '7 200,00'],
        ['05/02', 'Salaire, Compagnie des Îles', '', '2 900,00'],
        ['14/02', 'Restaurant La Voile blanche', '58,40', ''],
        ['16/02', 'Loyer', '780,00', ''],
        ['23/02', 'Greffe : frais annuels de la société Embruns Conseil', '90,00', ''],
        ['01/03', 'Virement reçu, Embruns Conseil', '', '7 200,00'],
        ['05/03', 'Salaire, Compagnie des Îles', '', '2 900,00'],
        ['15/03', 'Notaire : acompte, villa Les Paillettes', '21 000,00', ''],
        ['22/03', 'Virement reçu, Embruns Conseil', '', '7 200,00'],
        ['05/04', 'Salaire, Compagnie des Îles', '', '2 900,00'],
        ['08/04', 'Couturière : robe de gala bleue, faux ongles assortis', '340,00', '']
      ],
      handNote: 'La commandante, au crayon : « 7 200. Quatre fois. Une fois par croisière. Je n’ai pas dormi, mais je sais encore diviser. »'
    },
    clue: c3('La société Embruns Conseil verse 7 200 € à Cordélia Mornay après chaque croisière, et c’est elle qui en paie les frais. Elle vient de réserver une villa.', 'Rien d’autre.')
  },
  {
    id: 'C04', act: 3, profile: 'scientifique', duo: 'B', type: 'photo', title: 'La tirelire de l’équipage', support: 'Photos prises au réfectoire, pont 3',
    content: {
      ref: 'Une tirelire en bois, en forme de paquebot — dessus et dessous',
      plates: [
        { ill: 'dp_tirelire', params: { v: 1 }, caption: 'Le dessus. Une fente dans la cheminée, usée par les pièces. Sur la coque, une étiquette : « **Pour la 812. 40 centimes par jour. Chut !** »' },
        { ill: 'dp_tirelire', params: { v: 2 }, caption: 'Le dessous. Personne, à bord, ne l’avait jamais retournée. Au crayon, une écriture que vous connaissez : « **Je sais, mes petits. Merci. C. Q., mars 2029.** »' }
      ]
    },
    clue: c3('Depuis trois ans, les 210 membres de l’équipage paient en secret la cabine de Célestine Quéméner. Et depuis trois ans, elle le savait.', 'Rien d’autre.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'A', type: 'photo', title: 'La fouille du bureau de l’hôtel', support: 'Photos prises à 8 h 40',
    content: {
      ref: 'Bureau de la directrice hôtelière — pont 5',
      plates: [
        { ill: 'dp_bureau', params: { v: 1 }, caption: 'Une robe bleue à paillettes, sur un cintre. **L’ourlet est blanc de sel, avec une longue trace de peinture orange.** Dans un tiroir, neuf faux ongles bleus. La boîte en contenait dix.' },
        { ill: 'dp_bureau', params: { v: 2 }, caption: 'Dans la corbeille à papier, une page de carnet déchirée en quatre. Une fois recollée : « 14 € payés. 11 € reçus. 3 € × 300 passagers × 8 nuits. **Je le dirai demain, à 9 h. J’ai prévenu C. M. d’abord : c’est plus poli.** »' }
      ]
    },
    clue: c3('Cordélia Mornay est montée dans le canot : sa robe en garde le sel et la peinture, et il lui manque un ongle. Elle a arraché la page des comptes. Célestine Quéméner l’avait prévenue.', 'Rien d’autre.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'A', type: 'table', title: 'Le micro de la présentatrice', support: 'Mémoire de la sonorisation du Grand Salon',
    content: {
      org: 'GRAND SALON — RÉGIE SON', title: 'Micro sans fil n° 1 (Cordélia Mornay), samedi 17 avril',
      intro: 'Un micro sans fil cherche toujours l’antenne la plus proche, comme un téléphone. Il y en a une par pont. **Elle avait oublié de l’éteindre.**',
      cols: ['De', 'À', 'Antenne', 'Son'],
      rows: [
        ['22:00', '22:37', 'Pont 5, Grand Salon', 'Ouvert'],
        ['22:37', '22:40', 'Escalier de service', 'Coupé en régie'],
        ['**22:40**', '**22:54**', '**Pont 7, promenade**', 'Coupé en régie'],
        ['22:54', '22:57', 'Escalier de service', 'Coupé en régie'],
        ['22:57', '00:45', 'Pont 5, Grand Salon', 'Ouvert à partir de 23:04']
      ],
      notes: ['Le son était coupé en régie pendant l’air de Mme Orsini : on ne saura jamais ce qui s’est dit.', 'Le régisseur : « Je me suis dit : tiens, elle prend l’air. »']
    },
    clue: c3('Pendant l’air de Ludmila Orsini, Cordélia Mornay n’était pas derrière le rideau : elle était sur la promenade du pont 7, de 22 h 40 à 22 h 54.', 'Son alibi.')
  },
  {
    id: 'C07', act: 3, profile: 'terrain', duo: 'B', type: 'report', title: 'L’enquête au réfectoire', support: 'Rapport du second capitaine, 8 h 30',
    content: {
      org: EQ, ref: 'Réfectoire de l’équipage — pont 3', title: 'CE QUE L’ÉQUIPAGE REÇOIT',
      sections: [
        { h: 'Les fiches de paie', p: ['Nous avons comparé soixante fiches de paie. **L’équipage reçoit 11 € de service par passager et par nuit.** Tout le monde croyait que c’était le compte.'] },
        { h: 'Qui s’en occupe', p: ['L’argent du service passe par **une seule personne : la directrice hôtelière**. Elle signe, elle répartit, elle certifie. La Compagnie ne vérifie pas. « On lui fait confiance, elle est si gaie. »'] },
        { h: 'Une société', p: ['Depuis deux ans, une petite partie part vers **Embruns Conseil**, « pour l’étude du service ». L’adresse est une boîte postale, au port.'] },
        { h: 'Une autre chose', p: ['En partant, le cuisinier nous a montré une tirelire. Il a dit : « Ça, ce n’est pas un secret. Enfin, si. Mais pas pour vous. »'] }
      ],
      sign: 'Le second capitaine, A. Rosmeur'
    },
    clue: c3('L’équipage reçoit 11 € au lieu de 14 €. L’argent passe par la seule directrice hôtelière, et une partie va à la société Embruns Conseil.', 'Nilo Sarmento, pour le vol : il en est la victime.')
  },
  {
    id: 'C08', act: 3, profile: 'scientifique', duo: 'A', type: 'form', title: 'L’avis de débarquement', support: 'Formulaire de mars 2029',
    content: {
      org: 'COMPAGNIE DES ÎLES — SERVICE DES IMPAYÉS', ref: 'Cabine 812 — Mme C. Quéméner', hand: true,
      fields: [
        ['Date', 'Lundi 5 mars 2029'],
        ['Motif', 'La passagère n’a plus d’argent.'],
        ['Décision', 'Débarquement au prochain port.'],
        ['Réponse du bord', '**« Non. »** Signé : l’équipage.'],
        ['Qui paiera ?', 'Nous. **210 personnes, 40 centimes par jour chacune.** Cela fait juste le prix.'],
        ['La passagère est-elle prévenue ?', 'Surtout pas. Elle refuserait.'],
        ['Observations', 'Accord de la Compagnie. Transmis à la directrice hôtelière, C. Mornay, qui encaissera.']
      ],
      sign: 'Pour l’équipage : N. Sarmento', stamp: 'ANNULÉ — réglé'
    },
    clue: c3('Quand Célestine Quéméner n’a plus eu d’argent, l’équipage s’est cotisé : 210 personnes, 40 centimes par jour. Cordélia Mornay encaissait. Elle savait donc tout.', 'Rien seul.')
  },
  {
    id: 'C09', act: 3, profile: 'interrogatoire', duo: 'B', type: 'courrier', title: 'L’annonce de 9 h', support: 'Brouillon trouvé dans un tricot',
    content: {
      from: ['Célestine Quéméner', 'Cabine 812'], to: ['Aux 210', 'Réfectoire, dimanche, 9 h'], place: 'En mer', date: 'le 17 avril 2032',
      subject: 'une addition',
      body: [
        'Mes petits, vous croyez que je ne sais pas. Je coûte 84 euros par jour. C’est aussi mon âge : je trouve cela élégant. **Je sais depuis le premier matin qui paie.** On n’a pas été caissière quarante ans sans reconnaître quarante centimes.',
        'Je n’ai rien dit, parce que vous étiez si contents de me tromper. Mais je n’aime pas devoir. Alors j’ai cherché comment vous rembourser. Je n’ai plus un sou. Il me reste les additions.',
        'J’ai donc refait vos comptes. Tous. Dans mon bureau, là où l’on ne me dérange pas. Et j’ai trouvé **trois euros**. Trois euros par passager et par nuit, qui sont à vous, et qui se perdent en route.',
        'Je sais où ils vont. Je lui ai laissé la soirée pour vous le dire elle-même. Tout le monde a droit à une soirée. Voilà mon cadeau. **Maintenant, nous sommes quittes. Non : nous ne le serons jamais, et c’est très bien.**'
      ],
      sign: 'C. Quéméner'
    },
    clue: c3('Célestine Quéméner savait que l’équipage payait sa cabine, 84 € par jour. Pour les remercier, elle a refait leurs comptes, et elle a trouvé le vol. Elle avait prévenu la coupable, par politesse.', 'Le chantage.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition de Cordélia Mornay', support: 'Procès-verbal',
    content: {
      org: EQ, ref: 'PV 18-08 — 18/04/2032, 8 h 20', title: 'SECONDE AUDITION',
      meta: [['Entendue', 'Cordélia MORNAY, 47 ans, directrice hôtelière'], ['Où', 'Au Grand Salon. Elle a changé de robe. Elle garde les mains dans les poches.']],
      qa: [
        ['Connaissez-vous Embruns Conseil ?', 'Vaguement. Des consultants. Ils consultent.'],
        ['Avez-vous quitté le Grand Salon pendant l’air de Mme Orsini ?', '**Pas une seconde.** Je vous l’ai dit : je pleure au même endroit.'],
        ['Êtes-vous déjà montée dans le canot 14 ?', '**Jamais de la vie.** Avec cette robe ? Et puis, c’est interdit.'],
        ['Que va devenir Nilo Sarmento ?', 'Il est jeune. [Elle regarde le quai, qu’on ne voit pas encore.] **Le public oublie très vite, vous savez.** On change le décor, et il applaudit.']
      ],
      sign: 'C. Mornay'
    },
    clue: c3('Trois mensonges : la société, le rideau, le canot. Le relevé de compte, le micro et la robe disent le contraire.', 'Rien d’autre.')
  },
  {
    id: 'C11', act: 3, profile: 'interrogatoire', duo: 'B', type: 'press', title: '« Elle a choisi la mer »', support: 'Coupure encadrée au réfectoire',
    content: {
      masthead: 'LE JOURNAL DES ESCALES', date: 'Samedi 1er mai 2021', issue: 'n° 412', old: true, kicker: 'PORTRAIT', headline: 'Elle a choisi la mer',
      standfirst: 'À 73 ans, une ancienne caissière vend son appartement et s’installe sur un paquebot. Pour toujours.', byline: 'Notre correspondant au port',
      paras: [
        '« J’ai rendu la monnaie pendant quarante ans, dit Célestine Quéméner. Je voudrais voir d’où viennent les gens. »',
        'Elle emporte une valise, onze pelotes de laine et un carnet. Son argent durera « huit ans, si je ne prends pas de dessert ». **Et après ?** « Après, on verra. J’aurai appris des prénoms. »',
        'Sur le quai, sa nièce pleurait de colère. Elle ne lui a pas dit au revoir.'
      ],
      sidebar: { h: 'Le mot de la fin', paras: ['« Je ne pars pas. Je change de plancher. »'] }
    },
    clue: c3('Célestine Quéméner s’est installée à bord en 2021, avec de l’argent pour huit ans : jusqu’en 2029. Sa nièce ne lui avait pas dit au revoir.', 'Rien d’autre.')
  },
  {
    id: 'C12', act: 3, profile: 'terrain', duo: 'B', type: 'cctv', title: 'La caméra de l’infirmerie', support: 'Relevé de vidéosurveillance',
    content: {
      cam: 'COULOIR DE L’INFIRMERIE — PONT 4', period: 'Samedi 17 avril 2032, de 22 h à minuit',
      note: 'Il y a deux caméras à bord : celle-ci, et celle de la galerie photo. La Compagnie trouve que c’est assez.',
      rows: [
        ['22:42', '**Nilo Sarmento** arrive. Il soutient une très vieille dame, avec un chapeau de paille.', '→'],
        ['22:48', 'La dame est assise. Il lui tient un seau. Il lui chante quelque chose.', '·'],
        ['22:52', 'Le docteur Loisel lui donne un cachet. **Nilo n’a pas bougé.**', '·'],
        ['23:08', 'Ils repartent. La dame fait un signe à la caméra.', '←']
      ]
    },
    clue: c3('De 22 h 42 à 23 h 08, Nilo Sarmento est filmé à l’infirmerie, avec une très vieille dame qui n’est sur aucune liste.', 'Nilo Sarmento.')
  },
  {
    id: 'C13', act: 3, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Tout le monde à bord', support: 'Relevé des autres machines et des autres cahiers',
    content: {
      org: 'PAQUEBOT L’AMARANTE', title: 'Où était chacun, pendant l’air de Mme Orsini',
      intro: 'Samedi 17 avril, de 22 h 36 à 23 h 04. En mer, personne ne peut partir. On finit toujours par retrouver tout le monde.',
      cols: ['Source', 'Ce qu’elle dit'],
      rows: [
        ['Régie du Grand Salon, micro n° 2', '**Ludmila Orsini chante sans interruption, de 22:36 à 23:04.** Le contre-ut arrive à 23:03.'],
        ['Cahier de la plonge', '« M. Aymé, de 22:15 à 00:30. » Six témoins, deux assiettes cassées, une chanson.'],
        ['Homme de barre', 'Le lieutenant Vallon n’a pas quitté la passerelle. **À 22:50, il disait : « Regarde, regarde, regarde. »**'],
        ['Porte étanche des machines', 'Fermée de 22:20 à 23:40. Ursule Ferreira est dedans. À 23:05, un œuf est noté au cahier.'],
        ['Caméra de la galerie photo', 'Mme Gwenaëlle Quéméner, de 22:20 à 23:15. Elle ne regarde jamais la caméra.'],
        ['Table de la commandante', 'Cordélia Mornay s’assoit à **01:05**. « Un peu essoufflée. Du sel sur les chaussures. »']
      ],
      notes: ['Décompte des petits déjeuners : 510 personnes à bord, **511 bols**.', 'Un fauteuil roulant, rangé d’ordinaire sur la promenade du pont 7, a été retrouvé au pont 8. Il y a une paillette bleue dans une roue.']
    },
    clue: c3('Pendant l’air de Ludmila Orsini, tout le monde est à sa place, avec un témoin. Tout le monde, sauf Cordélia Mornay.', 'Ludmila Orsini, Aymeric de Saint-Fiacre, Émilien Vallon, Ursule Ferreira et Gwenaëlle Quéméner.')
  }
];

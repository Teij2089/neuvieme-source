// Le sens de la marche — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const EQ = 'PELOTON DE GENDARMERIE DE HAUTE MONTAGNE';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport de la cheffe de bord', support: 'Rapport remis à votre arrivée',
    content: {
      org: 'LIGNE DU NOCTURNE — TRAIN N° 4099', ref: 'Rapport d’incident — 10/02/2029', title: 'RAPPORT D’INCIDENT',
      meta: [['Date', 'Samedi 10 février 2029, 2 h 50'], ['Rédactrice', 'Delphine LACHENAL, cheffe de bord'], ['Lieu', 'En pleine forêt, au PK 239']],
      paras: [
        'À **1 h 12**, une congère arrête le train. **Il n’a pas bougé depuis.** À 1 h 15, la neige cesse de tomber.',
        'À **2 h 20**, le barman, Zacharie TOUSSAINT, trouve Honoré ARVIEUX, notre veilleur de nuit, mort au pied du grand sapin. M. TOUSSAINT avait fermé le bar à minuit et **n’a vu personne**.',
        'Avant notre passage, une seule suite de traces allait du train au sapin, et en revenait. Nous avons marché à côté. Elle part de la **voiture 15**, qui est hors service et fermée à clé.',
        'À 2 h 35, j’ouvre la voiture 15. Un passager clandestin s’y cache : Ilan MESKINE, 30 ans. Il est gardé au bar.',
        'Avant cela, nuit calme. **Aucune alarme.** Honoré est sorti après l’arrêt, sans doute pour regarder la voie. Il a donc été tué **dehors, entre 1 h 12 et 2 h 20**.'
      ],
      sign: 'D. Lachenal'
    },
    clue: c1('Version de la cheffe de bord : train immobile depuis 1 h 12, aucune alarme, victime tuée dehors, traces qui partent de la voiture 15. Rien de tout cela n’est vérifié.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Certificat du docteur Astruc', support: 'Formulaire rempli à la main',
    content: {
      org: 'CERTIFICAT DE DÉCÈS — VOLET MÉDICAL', ref: 'Rédigé à bord, voiture 11', hand: true,
      fields: [
        ['Nom et prénom', 'ARVIEUX Honoré, né le 03/11/1964'],
        ['Médecin', 'Karine Astruc, passagère. Vétérinaire. D’habitude, mes patients sont des vaches.'],
        ['Constatations', 'Une plaie à l’arrière de la tête. **Un seul coup.** Ce n’est pas une chute.'],
        ['Heure du décès', 'Impossible à dire. Le froid a tout brouillé.'],
        ['Remarque', '**2 h 55. Il fait 22 °C dans la voiture. La neige de ses épaules n’a toujours pas fondu.** J’ai touché. Ce n’est même pas froid.'],
        ['Obstacle médico-légal', 'OUI — examen par le Dr Lazare Ollivet, en appel vidéo']
      ],
      sign: 'Dr K. Astruc', stamp: 'Train 4099 — voiture 11'
    },
    clue: c1('Un seul coup à l’arrière de la tête. L’heure est inconnue. La « neige » des épaules ne fond pas à 22 °C : ce n’est pas de la neige.', 'Une chute accidentelle.')
  },
  {
    id: 'A03', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Des chaussons secs', support: 'Photos prises à l’infirmerie, voiture 11',
    content: {
      ref: 'Planche n° 1 — Honoré Arvieux — 10/02/2029, 2 h 45',
      plates: [
        { ill: 'nt_corps', params: { v: 1 }, caption: 'Photo 1 — Honoré Arvieux, tel qu’on l’a trouvé : gilet gris, pantalon de service, **chaussons de feutre**. Pas de veste. Pas de casquette.' },
        { ill: 'nt_corps', params: { v: 2 }, caption: 'Photo 2 — Le dessous des chaussons. **Le feutre est sec et propre.** Pas de neige, pas de glace.' },
        { ill: 'nt_corps', params: { v: 3 }, caption: 'Photo 3 — Des flocons sur son épaule. **Ils sont tous de la même taille, et ils ne fondent pas.**' }
      ]
    },
    clue: c1('Les semelles de feutre sont sèches et propres : Honoré n’a pas marché dans la neige. De faux flocons sont restés sur son épaule.', 'La version de la cheffe de bord : il n’est pas sorti à pied.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du train et durées de trajet', support: 'Plan de sécurité, durées mesurées par votre équipe',
    content: {
      ref: 'Train n° 4099 — plan de sécurité, tel qu’il est arrêté cette nuit',
      ill: 'nt_plan',
      notes: [
        'Tel qu’il est arrêté, le train a sa **locomotive devant la voiture 11**.',
        'Entre la voiture 14 et la voiture 15, une porte fermée à clé. Derrière, la voiture 15, éteinte, puis le fourgon.',
        'Train en marche, la locomotive ne communique pas avec les voitures.'
      ],
      table: {
        cols: ['Trajet', 'Durée'],
        rows: [
          ['Voiture 11, infirmerie → compartiment de service', '1 min'],
          ['Locomotive → compartiment de service, dehors, **train arrêté**', '4 min'],
          ['Compartiment de service → bar', '2 min'],
          ['Bar → cabines', '2 min'],
          ['Cabines → voiture 15', '1 min'],
          ['Voiture 15 → fourgon', '2 min'],
          ['Du train au grand sapin, dans la neige, **en portant quelqu’un**', '6 min'],
          ['Du grand sapin au train, les mains vides', '3 min'],
          ['Bar → grand sapin, dehors, le long de la voie', '5 min']
        ]
      }
    },
    clue: c1('Durées de trajet. Il faut une clé pour passer de la voiture 14 à la 15 et au fourgon. Du compartiment de service au fourgon : 7 minutes ; du bar : 5 minutes ; des cabines : 3 minutes.', 'Avec d’autres pièces : Zacharie Toussaint, Hortense Desrosiers, Delphine Lachenal (pour le coup).')
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Les traces du grand sapin', support: 'Photos de votre équipe',
    content: {
      ref: 'Planche n° 2 — Abords de la voie — 10/02/2029, 3 h 10',
      plates: [
        { ill: 'nt_traces', params: { v: 1 }, caption: 'Photo 1 — La seule suite de traces, du marchepied de la **voiture 15** au grand sapin. Les mêmes bottes à l’aller et au retour. Pointure 45.' },
        { ill: 'nt_traces', params: { v: 2 }, caption: 'Photo 2 — À l’aller, du train vers le sapin : **21 cm** de profondeur.' },
        { ill: 'nt_traces', params: { v: 3 }, caption: 'Photo 3 — Au retour, du sapin vers le train : **12 cm** de profondeur. C’est la même neige, à la même heure.' }
      ]
    },
    clue: c1('Une seule personne a marché, avec des bottes de pointure 45. Elle s’enfonce de 21 cm à l’aller et de 12 cm au retour : elle portait un poids à l’aller.', 'Une deuxième personne dehors.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Clés et postes intérieurs', support: 'Feuille affichée dans le compartiment de service',
    content: {
      org: 'TRAIN N° 4099', title: 'QUI FAIT QUOI, QUI OUVRE QUOI, OÙ APPELER',
      cols: ['Qui', 'Ses clés', 'Poste'],
      rows: [
        ['Delphine Lachenal, cheffe de bord', 'Voiture 12, **porte 14/15 et fourgon**', '40 12'],
        ['Gildas Oriol, conducteur', 'Locomotive, **porte 14/15 et fourgon**', '40 10'],
        ['Honoré Arvieux, veilleur de nuit', 'Cabines, son casier, **porte 14/15 et fourgon**', '40 14'],
        ['Alban Montclar, fondation La Fourche', 'Vitrines, **porte 14/15 et fourgon**', '41 07'],
        ['Zacharie Toussaint, barman', 'Bar', '40 13'],
        ['Hortense Desrosiers, cabine 2', 'Aucune', '41 02'],
        ['Clotilde Aubanel, cabine 5', 'Aucune', '41 05'],
        ['Ilan Meskine, sans billet', 'Aucune', '—']
      ],
      notes: ['Fourgon : poste 40 16.', 'M. Montclar a ses clés parce que l’exposition du fourgon est à lui.', 'Porte 14/15 et fourgon : quatre trousseaux, pas un de plus. **Comptés par les gendarmes à 3 h 05 : chacun est resté dans la poche de son propriétaire.**']
    },
    clue: c1('Seuls Delphine, Gildas, Honoré et Alban ouvrent la porte 14/15 et le fourgon. Aucun trousseau n’a été volé.', 'Zacharie Toussaint, Hortense Desrosiers, Clotilde Aubanel et Ilan Meskine n’ont pas de clé.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'La radio du régulateur', support: 'Enregistrement automatique',
    content: {
      ref: 'Radio sol-train — 10/02/2029, de 0:45:10 à 0:49:00 — sans coupure — poste fixe du compartiment de service, voiture 12',
      lines: [
        { sp: 'Régulateur', t: 'Nocturne, ici Haute-Vaire. Tout va bien, chez vous ?' },
        { sp: 'Delphine Lachenal', t: 'Tout va bien. Quarante-trois passagers, quarante-trois qui ronflent.' },
        { sp: 'Régulateur', t: 'On m’annonce de la neige soufflée après le kilomètre 230. Allez-y doucement.' },
        { sp: 'Delphine Lachenal', t: '[Un bip, trois fois.] Doucement, oui. On a l’habitude.' },
        { sp: 'Régulateur', t: 'C’est quoi, ce bip ?' },
        { sp: 'Delphine Lachenal', t: 'La machine à café. Elle se plaint.' },
        { sp: 'Régulateur', t: 'Et demain, la grande signature ! Vous avez prévu une robe ?' },
        { sp: 'Delphine Lachenal', t: 'J’ai prévu un chignon. C’est déjà beaucoup.' }
      ],
      voices: { 'Régulateur': { pitch: 0.85, rate: 1 }, 'Delphine Lachenal': { pitch: 1.1, rate: 1.05 } }
    },
    clue: c1('De 0:45:10 à 0:49:00, Delphine Lachenal parle depuis le poste fixe de la voiture 12, à 7 minutes du fourgon. Pendant l’appel, quelque chose sonne près d’elle.', 'Delphine Lachenal (pour le coup).')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'book', title: 'Le règlement, au crayon', support: 'Livret trouvé dans le bureau d’Honoré Arvieux',
    content: {
      title: 'RÈGLEMENT DU VEILLEUR DE NUIT', edition: 'Édition de 1988, annotée au crayon par H. Arvieux',
      intro: 'Le règlement est imprimé. Le métier est écrit dans la marge.',
      cols: ['Règlement', 'Au crayon'],
      rows: [
        ['Art. 1 — Le veilleur porte des chaussures solides.', '« Non. **Des chaussons de feutre : ça ne fait aucun bruit.** Mais attention, le feutre boit l’eau. **Un pas dans la neige, et il est trempé pour la nuit.** »'],
        ['Art. 2 — Il cire les chaussures posées devant les portes.', '« **Quatre minutes par paire.** Dans l’ordre des cabines, une paire après l’autre. **Je ne rends rien avant d’avoir fini la dernière.** »'],
        ['Art. 3 — Il réveille les voyageurs à l’heure demandée.', '« **Dans l’ordre des heures, pas dans l’ordre des cabines.** Un café, et le prénom, tout bas. Pour m’en souvenir, je ne retiens que **la première lettre**. »'],
        ['Art. 4 — Il ne réveille jamais un somnambule.', '« On lui pose une veste sur les épaules. Il finit toujours par rentrer. »'],
        ['Art. 5 — Il ne quitte pas sa voiture sans motif.', '« Une nuit par an, j’ai un motif. »']
      ],
      footer: 'Un bon veilleur, on ne se souvient pas de lui. On se souvient d’avoir bien dormi.'
    },
    clue: c1('Le feutre est trempé dès le premier pas dans la neige, et il ne fait aucun bruit. Quatre minutes par paire, rien n’est rendu avant la dernière. Les réveils se lisent dans l’ordre des heures, par la première lettre du prénom.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Les souliers de la nuit', support: 'Feuille de service d’Honoré Arvieux',
    content: {
      org: 'VOITURE 14 — FEUILLE DU VEILLEUR', title: 'NUIT DU 9 AU 10 FÉVRIER 2029',
      cols: ['Cabine', 'Voyageur', 'À cirer'],
      rows: [
        ['1', 'M. Édouard Vial', 'Brodequins noirs'],
        ['2', 'Mme Hortense Desrosiers', 'Bottines grises'],
        ['3', 'M. Raoul Cassan', 'Mocassins bruns'],
        ['4', 'Mme Colombe Perrault', 'Escarpins verts'],
        ['5', 'Mme Clotilde Aubanel', 'Baskets blanches. « Cirées quand même. »'],
        ['6', 'M. Irénée Duroc', 'Souliers à boucle'],
        ['7', 'M. Alban Montclar', '**Souliers bordeaux**']
      ],
      notes: ['**Commencé à 0 h 11.** Sept paires.', 'Ensuite : une carte dans chaque soulier, avec l’heure de la fin, et on repose tout devant les portes.']
    },
    clue: c1('Sept paires à cirer, à partir de 0 h 11. Celle d’Alban Montclar, cabine 7, passe en dernier.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Ilan Meskine, passager clandestin', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — samedi 10/02/2029, 3 h 20', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Ilan MESKINE, 30 ans, sans billet'], ['Enquêteur', 'Peloton de haute montagne']],
      qa: [
        ['Qui vous a fait monter dans ce train ?', '**Personne.** J’ai trouvé une porte ouverte. Je me suis débrouillé tout seul.'],
        ['Pourquoi celui-là ?', 'Ma mère est morte sur cette ligne, il y a trente ans. Je voulais passer devant l’endroit, à l’heure juste. Il n’y avait plus de billets.'],
        ['Connaissiez-vous le veilleur ?', 'Il m’a… Non. Je ne sais pas qui c’est.'],
        ['Avez-vous entendu quelque chose ?', 'Vers 2 h, **une secousse. Le train a bougé. Un tout petit peu, et dans le mauvais sens.** Je l’ai dit à la dame au sifflet. Elle m’a répondu que je rêvais.']
      ],
      sign: 'I. Meskine'
    },
    clue: c1('Ilan dit être monté seul, mais il hésite. Il affirme que le train a bougé vers 2 h, « dans le mauvais sens », alors que le rapport dit le contraire.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'La Dépêche des neiges, hier soir', support: 'Journal laissé sur le comptoir du bar',
    content: {
      masthead: 'LA DÉPÊCHE DES NEIGES', date: 'Vendredi 9 février 2029', issue: 'Édition du soir',
      kicker: 'ANNIVERSAIRE', headline: 'Trente ans après, le héros remonte dans le train',
      standfirst: 'Demain à 9 h, Alban Montclar signera le chèque qui doit sauver le Nocturne.',
      byline: 'Par Suzie Galland',
      paras: [
        'Le 10 février 1999, au pied de la Fourche, une avalanche couchait la voiture 15. Un jeune homme brisait les vitres avec un petit marteau et sauvait ses voisins. Il s’appelait **Alban Montclar**. « **J’en ai sorti onze**, nous dit-il. Je les compte encore, la nuit, pour m’endormir. »',
        'Demain, à Haute-Vaire, sa fondation donnera **2 millions d’euros** à la ligne. « Sans lui, on éteint tout au printemps », résume Delphine Lachenal, la cheffe de bord. Le fourgon accueille une exposition : le fameux marteau, une maquette, des photos.',
        'À bord, ce sera aussi la dernière nuit d’**Honoré Arvieux**, veilleur depuis quarante ans. Son plus grand souvenir ? « Je n’ai rien fait de spécial. J’ai réveillé des gens. »'
      ]
    },
    clue: c1('Alban Montclar, « héros » de 1999, dit avoir sauvé onze personnes. Il doit signer à 9 h un don de 2 millions d’euros, sans lequel la ligne ferme.', 'Rien.')
  },
  {
    id: 'A12', act: 1, profile: 'scientifique', duo: 'A', type: 'form', title: 'Ce qui est tombé du train', support: 'Déclaration transmise par radio',
    content: {
      org: 'PASSAGE À NIVEAU N° 62', ref: 'Déclaration d’Yvonne Palluau, garde-barrière, 71 ans', hand: true,
      fields: [
        ['Où', '**PK 214**, au pied de la Fourche, devant la stèle'],
        ['Quand', '« Au passage du Nocturne. Je n’ai pas de montre, j’ai un train. »'],
        ['Tombé du train', 'Une **rose blanche**. « Tous les ans, la même nuit, il en tombe une. Je n’ai jamais su qui la jette. »'],
        ['Et aussi', '« Cette année, **une casquette est venue avec**. » Grise, de veilleur. Dedans, deux initiales : H. A.'],
        ['État', 'À l’arrière, une marque ronde et **du sang tout frais**.'],
        ['Rappeler', '03 53 48 98 88. « À toute heure. Je ne dors pas, moi non plus. »']
      ],
      sign: 'Y. Palluau', stamp: 'Reçu à bord, 3 h 15'
    },
    clue: c1('La casquette d’Honoré, avec la marque du coup et du sang frais, est tombée du train au PK 214 : il a été frappé à bord, au passage du train devant la stèle.', 'Un coup donné dehors, après l’arrêt du train.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition d’Alban Montclar, cabine 7', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — samedi 10/02/2029, 3 h 35', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Alban MONTCLAR, 58 ans, président de fondation'], ['Enquêteur', 'Peloton de haute montagne']],
      qa: [
        ['Quand avez-vous croisé Honoré Arvieux pour la dernière fois ?', '**À 0 h 15. Il m’a rapporté mes souliers.** J’ai reconnu son pas. J’ai dit merci à travers la porte.'],
        ['Et ensuite ?', '**J’ai dormi.** Le bruit m’a réveillé vers 1 h 45. J’ai distribué des couvertures. C’est bien le moins.'],
        ['Que pensez-vous de l’homme de la voiture 15 ?', 'Un pauvre garçon. Ne soyez pas trop durs avec lui.'],
        ['Connaissiez-vous bien la victime ?', 'De vue. Il était déjà à bord en 1999, je crois. Vous savez, cette nuit-là, je ne regardais pas les employés.']
      ],
      sign: 'A. Montclar'
    },
    clue: c1('Alban dit avoir récupéré ses souliers à 0 h 15 et reconnu le pas d’Honoré, puis avoir dormi. Mais Honoré portait des chaussons de feutre, et n’avait pas fini son cirage.', 'Rien.')
  },
  {
    id: 'A14', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'L’enregistreur de Josiane', support: 'Première lecture de la boîte noire de la locomotive',
    content: {
      org: 'LOCOMOTIVE DU TRAIN 4099 — ENREGISTREUR', title: 'POSITION ET VITESSE — NUIT DU 9 AU 10/02/2029',
      intro: 'Le **PK**, ou point kilométrique, est écrit sur des bornes, le long de la voie. Il augmente pendant tout le voyage.',
      cols: ['Heure', 'PK', 'Mouvement'],
      rows: [
        ['21:05:00', '0', 'Départ de Port-Clair'],
        ['23:20:00', '130', 'Arrêt à Saint-Elme, jusqu’à 23:36'],
        ['**00:35:00**', '**196**', '**90 km/h, sans changement jusqu’à 00:52**'],
        ['00:52:00', '221,5', 'Ralentit : neige soufflée'],
        ['01:12:00', '239,412', 'Arrêt : congère']
      ],
      notes: ['À 90 km/h, on parcourt 1,5 km par minute.', 'Après 1 h 12, la bande est encore en cours de lecture.']
    },
    clue: c1('À 00:35, le train est au PK 196. Il roule à 90 km/h, soit 1,5 km par minute, jusqu’à 00:52 : il passe donc au PK 214 à 00:47.', 'Rien seul.')
  }
];

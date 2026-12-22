// Le sens de la marche — pièces de l'acte III (enveloppe 3)
const c3 = (proves, excludes, unlockedBy = 'Ouverture de l’enveloppe 3 (énigme « La bonne voiture »).') => ({ proves, excludes, where: 'Enveloppe 3.', unlockedBy });
const EQ = 'PELOTON DE GENDARMERIE DE HAUTE MONTAGNE';

export default [
  {
    id: 'C01', act: 3, profile: 'archives', duo: 'A', trio: 'interrogatoire', type: 'report', title: 'Le procès-verbal de 1999', support: 'Archives de la gendarmerie, carton n° 214',
    content: {
      org: 'GENDARMERIE — ARCHIVES', ref: 'PV n° 99-0214, jamais communiqué à la presse', title: 'AVALANCHE DE LA FOURCHE',
      sections: [
        { h: 'Faits', p: ['Nuit du 9 au 10 février 1999, **0 h 47**, PK 214. L’avalanche couche la **voiture 15, la dernière du train**.'] },
        { h: 'Personnes sorties de la voiture', p: ['**Douze vivants.** Onze voyageurs : Colombe, Édouard, Eugène, Hortense, Irénée, Madeleine, Ninon, Olympe, Oscar, Raoul, Rosalie. Et **un bébé de trois mois, Ilan**, qui n’avait pas de billet.', 'Une morte : la mère du bébé, **Nour Meskine, 22 ans**, sans billet non plus. Le veilleur lui avait laissé son propre compartiment.'] },
        { h: 'Le sauveteur', p: ['Il faisait noir. Personne n’a vu son visage. Tous parlent d’un homme qui **fredonnait une berceuse**. M. Alban MONTCLAR, trouvé devant la voiture **avec le marteau**, n’a pas dit non.', 'Le veilleur, M. Honoré ARVIEUX, a **les deux mains gelées et coupées par du verre**. On lui annonce onze rescapés. Il répond : « Recomptez. »'] }
      ],
      sign: 'Adjudant P. Marchand'
    },
    clue: c3('En 1999, douze personnes ont été sauvées, dont Ilan bébé. Le sauveteur fredonnait une berceuse ; les mains blessées et le compte juste désignent Honoré, pas Alban. La voiture 15 était la dernière du train. Les onze prénoms sont ceux de la feuille des réveils.', 'Rien.')
  },
  {
    id: 'C02', act: 3, profile: 'terrain', duo: 'B', type: 'press', title: 'La Dépêche des neiges, 1999', support: 'Page conservée par Hortense Desrosiers',
    content: {
      masthead: 'LA DÉPÊCHE DES NEIGES', date: 'Jeudi 11 février 1999', issue: 'N° 4 118',
      kicker: 'AVALANCHE DE LA FOURCHE', headline: 'Onze vies au bout d’un petit marteau',
      standfirst: 'Alban Montclar, 28 ans, a sorti onze personnes de la voiture 15.',
      byline: 'Par Prosper Galland',
      paras: [
        'La voiture 15 roulait **en tête du train**, juste derrière la locomotive, quand la montagne est tombée. Un jeune homme a brisé les vitres et sorti **onze personnes**. « J’ai fait ce qu’il fallait », a-t-il murmuré. Puis il a demandé un café.',
        '**Rectificatif du samedi 13 février 1999** — « Nous avons écrit une bêtise, et même deux. Le train avait changé de sens à Saint-Elme : **la voiture 15 était en queue, pas en tête**. Et les rescapés sont **douze**, car il y avait un bébé : **les bébés n’ont pas de billet**. Nos excuses aux lecteurs, et au bébé. »'
      ]
    },
    clue: c3('Le premier article s’est trompé deux fois : la voiture 15 était en queue, et les rescapés étaient douze. Le journal a corrigé deux jours plus tard.', 'Rien.')
  },
  {
    id: 'C03', act: 3, profile: 'interrogatoire', duo: 'A', type: 'book', title: '« Mes onze », d’Alban Montclar', support: 'Exemplaire dédicacé, vendu dans le fourgon',
    content: {
      title: 'MES ONZE', edition: 'Alban Montclar, 2009 — quatorzième édition',
      intro: 'À tous ceux qui, un jour, n’ont pas réfléchi.',
      cols: ['Page', 'Extrait'],
      rows: [
        ['9', '« Je m’étais assoupi, couchette 12. La voiture 15 roulait **en tête du train**, comme la proue d’un navire. »'],
        ['31', '« Je les ai comptés en les sortant. Neuf. Dix. **Onze. Il n’y avait plus personne.** »'],
        ['58', '« **À la lumière de la lune**, ils ont tous vu mon visage. »'],
        ['112', '« On me demande souvent si j’ai eu peur. J’ai eu froid. C’est pareil. »']
      ],
      footer: 'Vendu au profit de la fondation La Fourche.'
    },
    clue: c3('Dix ans après, Alban répète les deux erreurs du premier article : « en tête du train », et « onze ». Quelqu’un qui était là aurait su que la voiture était en queue, et n’aurait pas oublié le bébé.', 'Rien.')
  },
  {
    id: 'C04', act: 3, profile: 'scientifique', duo: 'A', type: 'table', title: 'Une vieille feuille de route', support: 'Retrouvée dans le casier d’Honoré Arvieux',
    content: {
      org: 'TRAIN N° 4099 — VOITURE 15', title: 'FEUILLE DU VEILLEUR — NUIT DU 9 FÉVRIER 1999',
      cols: ['Heure', 'Qui', 'Noté par H. Arvieux'],
      rows: [
        ['21:10', 'Douze voyageurs', 'Douze billets, douze couchettes'],
        ['21:30', 'Une jeune femme et son bébé', 'Pas de billet. « Je leur laisse mon compartiment. La nuit, je n’en ai pas besoin. »'],
        ['23:20', 'Saint-Elme', 'On change de sens'],
        ['**23:31**', '**Couchette 12, M. A. Montclar**', '**Descend téléphoner. N’est pas remonté.**'],
        ['23:50', 'Je compte', '**Onze voyageurs**, plus la maman et le petit']
      ],
      notes: ['Au dos, d’une encre récente : « La lui rendre. Sans faire d’histoires. »']
    },
    clue: c3('En 1999, Alban Montclar est descendu à Saint-Elme et n’est pas remonté : à 0 h 47, il n’était pas dans le train. Honoré le savait depuis trente ans.', 'La légende du héros.')
  },
  {
    id: 'C05', act: 3, profile: 'terrain', duo: 'B', type: 'photo', title: 'Fouille de la cabine 7', support: 'Planche photographique',
    content: {
      ref: 'Planche n° 5 — Cabine d’Alban Montclar — 10/02/2029, 5 h 20',
      plates: [
        { ill: 'nt_cabine', params: { v: 1 }, caption: 'Photo 1 — Les souliers bordeaux. Dans le gauche, la carte du veilleur : « **Fini à 0 h 39. Dormez bien.** »' },
        { ill: 'nt_cabine', params: { v: 2 }, caption: 'Photo 2 — Sur le radiateur, des chaussettes de laine **bordeaux**, encore humides. Dans la corbeille, un mot : « **Fourgon, 0 h 45. C’est l’heure où on passe devant eux. H.** »' }
      ]
    },
    clue: c3('Les souliers d’Alban n’étaient pas prêts avant 0 h 39 : il ment sur 0 h 15. Il avait rendez-vous dans le fourgon à 0 h 45. Ses chaussettes de laine bordeaux sont humides.', 'Rien.')
  },
  {
    id: 'C06', act: 3, profile: 'scientifique', duo: 'B', type: 'report', title: 'Analyses du fourgon', support: 'Votre mallette, et un laboratoire au bout du fil',
    content: {
      org: 'LABORATOIRE DE GENDARMERIE', ref: 'Analyses à distance — train 4099', title: 'RÉSULTATS',
      sections: [
        { h: 'Marteau de la vitrine', p: ['Lavé à l’eau gazeuse. Il reste **du sang d’Honoré Arvieux** dans la couture du cuir. **Sous le cuir, deux lettres gravées : H. A.**'] },
        { h: 'Bottes du fourgon, pointure 45', p: ['De la neige fondue. À l’intérieur, **des brins de laine bordeaux**.'] },
        { h: 'Flocons', p: ['Papier de soie. Ceux du gilet et ceux de la maquette viennent de la même boîte.'] }
      ],
      sign: 'Ingénieure O. Peyron'
    },
    clue: c3('Le marteau est l’arme. En 1999, il appartenait à Honoré : ses initiales sont sous le cuir. La personne qui a mis les bottes portait des chaussettes de laine bordeaux.', 'Rien.')
  },
  {
    id: 'C07', act: 3, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Portes et alarmes', support: 'Mémoire du panneau, compartiment de service',
    content: {
      org: 'TRAIN N° 4099 — PANNEAU DE SÉCURITÉ', title: 'NUIT DU 9 AU 10/02/2029, À PARTIR DE MINUIT',
      intro: 'La porte 14/15 se verrouille toute seule derrière chaque personne : il faut une clé à chaque passage.',
      cols: ['Heure', 'Porte', 'Ce qui se passe'],
      rows: [
        ['00:41:30', 'Porte 14/15', 'Ouverte à la clé, refermée'],
        ['**00:43:00**', 'Porte 14/15', '**Ouverte à la clé, refermée**'],
        ['**00:46:10**', '**Fourgon, porte de côté**', '**Ouverte. Train en marche : ALARME, trois bips**'],
        ['00:48:00', 'Fourgon, porte de côté', 'Fermée'],
        ['**00:50:05**', 'Panneau de la voiture 12', '**Alarme effacée. Code : D. Lachenal**'],
        ['00:55:00', 'Porte 14/15', 'Ouverte à la clé, refermée'],
        ['01:07:00', 'Porte 14/15', 'Ouverte à la clé, refermée'],
        ['01:25:20', 'Fourgon, porte de côté', 'Ouverte. Train arrêté : pas d’alarme'],
        ['01:34:10', 'Fourgon, porte de côté', 'Fermée'],
        ['01:36:00', 'Porte 14/15', 'Ouverte à la clé, refermée']
      ],
      notes: ['Le panneau note les portes, pas les noms. Sauf pour les codes.']
    },
    clue: c3('À 0:41 puis à 0:43, deux personnes passent l’une après l’autre la porte 14/15, chacune avec sa clé. À 0:46, la porte du fourgon s’ouvre et l’alarme sonne. Delphine l’efface à 0:50:05, puis passe à 0:55.', 'Toute personne sans clé.')
  },
  {
    id: 'C08', act: 3, profile: 'terrain', duo: 'A', type: 'form', title: 'L’ordre de recul', support: 'Carbone resté dans le carnet du compartiment de service',
    content: {
      org: 'LIGNE DU NOCTURNE — ORDRE DE RECUL', ref: 'Original remis au conducteur',
      fields: [
        ['Heure', '**1 h 56**'],
        ['Distance', '**Une longueur de voiture. Pas plus.**'],
        ['Motif', '« Freins gelés. »'],
        ['Ordre donné par', '**Delphine Lachenal, cheffe de bord**'],
        ['Reçu par', 'Gildas Oriol, conducteur'],
        ['Régulateur prévenu ?', '« Non. Inutile. »']
      ],
      sign: 'D. Lachenal', stamp: 'Train 4099'
    },
    clue: c3('À 1 h 56, Delphine Lachenal a ordonné au conducteur de reculer d’exactement une voiture, sans prévenir personne.', 'Rien.')
  },
  {
    id: 'C09', act: 3, profile: 'interrogatoire', duo: 'B', type: 'courrier', title: 'La lettre qu’il n’a pas donnée', support: 'Brouillon trouvé dans une boîte de cirage',
    content: {
      from: ['Honoré Arvieux', 'Voiture 14, au bout du couloir'],
      to: ['M. Alban Montclar', 'Cabine 7'],
      place: 'À bord', date: 'le 9 février 2029',
      subject: 'Pour demain matin',
      body: [
        'Monsieur, **gardez la médaille**. Elle vous va bien. Moi, je l’aurais perdue.',
        'Je ne veux qu’une chose. Sur la stèle de la Fourche, **il manque un nom : celui de Nour Meskine**. Elle avait vingt-deux ans. C’est moi qui l’avais mise dans ce compartiment, parce qu’il y faisait chaud.',
        'Demain, on vous donnera un micro. Moi, je n’en ai jamais eu. Dites son nom, s’il vous plaît.',
        'En marge, au crayon : « Trop long. Je lui dirai, plutôt. **“Demain, il faudra dire le nom.”** C’est court. Il comprendra. »'
      ],
      sign: 'Honoré'
    },
    clue: c3('Honoré ne voulait pas dénoncer Alban : il demandait seulement que le nom de Nour Meskine soit ajouté sur la stèle. « Dire le nom » a été mal compris.', 'Rien.')
  },
  {
    id: 'C10', act: 3, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Seconde audition d’Alban Montclar', support: 'PV d’audition',
    content: {
      org: EQ, ref: 'Audition — samedi 10/02/2029, 5 h 40', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Entendu', 'Alban MONTCLAR, 58 ans, président de fondation'], ['Enquêteur', 'Peloton de haute montagne']],
      qa: [
        ['Où étiez-vous à 0 h 47 ?', '**Dans mon lit.** Mes souliers étaient rentrés depuis 0 h 15.'],
        ['Êtes-vous allé au fourgon cette nuit ?', '**Non. Et je n’ai pas mis un pied dehors.** Je suis frileux, depuis 1999.'],
        ['Racontez-nous cette nuit de 1999.', '**La voiture 15, en tête du train.** Le noir, le verre, les cris. J’y suis retourné onze fois. Onze.'],
        ['Honoré Arvieux vous avait-il demandé quelque chose ?', 'Un autographe, je crois.']
      ],
      sign: 'A. Montclar'
    },
    clue: c3('Alban ment quatre fois : sur ses souliers, sur le fourgon, sur 1999, sur Honoré.', 'Rien.')
  },
  {
    id: 'C11', act: 3, profile: 'scientifique', duo: 'B', type: 'ticket', title: 'La bande de caisse du bar', support: 'Rouleau trouvé sous le comptoir',
    content: {
      shop: 'BAR DU NOCTURNE', addr: ['Voiture 13', 'Barman : Z. TOUSSAINT'], dt: '10/02/2029 — extrait',
      lines: [['00:02:10 · Fermeture', ''], ['00:46:30 · 1 lait chaud, offert', '0,00'], ['01:33:00 · 2 chocolats, offerts', '0,00'], ['01:52:00 · Thé pour tous, offert', '0,00']],
      total: '', pay: ['La caisse s’ouvre avec', 'l’empreinte de Z. TOUSSAINT'], footer: ['Bonne nuit,', 'et bon courage'],
      note: 'Au crayon : « Offert depuis janvier : 312 €. Je rembourserai. Z. »'
    },
    clue: c3('À 0:46:30, le bar était « fermé », mais Zacharie Toussaint y servait un lait chaud. Il est à 5 minutes du fourgon.', 'Zacharie Toussaint.')
  },
  {
    id: 'C12', act: 3, profile: 'scientifique', duo: 'A', type: 'table', title: 'La montre de Clotilde Aubanel', support: 'Données lues avec son accord',
    content: {
      org: 'MONTRE DE SUIVI DU SOMMEIL', title: 'CLOTILDE AUBANEL — NUIT DU 9 AU 10/02/2029',
      intro: 'La montre reconnaît sa propriétaire à son pouls. Elle ne ment pas, elle ne juge pas.',
      cols: ['Heure', 'Position', 'État'],
      rows: [
        ['23:10', 'Allongée', 'Endormie'],
        ['00:41', '**Debout, elle marche**', '**Endormie**'],
        ['**00:43 – 00:56**', '**Assise, immobile**', '**Endormie**'],
        ['00:58', 'Allongée', 'Endormie'],
        ['01:50', 'Debout', 'Réveillée']
      ],
      notes: ['Note du médecin : « Somnambule. Sans danger pour les autres. **Ne pas le lui cacher.** »']
    },
    clue: c3('Clotilde est somnambule. De 0:43 à 0:56, elle est assise et endormie : avec la caisse (C11), on sait qu’elle est au bar.', 'Clotilde Aubanel.')
  },
  {
    id: 'C13', act: 3, profile: 'terrain', duo: 'A', type: 'bank', title: 'Les comptes de la fondation', support: 'Transmis par la banque',
    content: {
      bank: 'BANQUE DES ALPAGES', title: 'Fondation La Fourche',
      holder: 'Président : Alban MONTCLAR', account: 'Principales opérations',
      cols: ['Dates', 'Opération', 'Montant'],
      rows: [
        ['1999 – 2029', '304 conférences, à 4 000 € chacune', '1 216 000,00'],
        ['2009 – 2029', 'Livre « Mes onze », quatorze éditions', '388 000,00'],
        ['**10/02/2029, 9 h**', '**Don à la ligne du Nocturne, à signer**', '**2 000 000,00**']
      ],
      handNote: '',
      footer: 'Clause 7 de la convention : « Le don est annulé si l’honneur du fondateur est mis en cause avant la signature. »'
    },
    clue: c3('Toute la vie d’Alban repose sur sa légende. Et si son honneur est mis en cause avant 9 h, la ligne perd les 2 millions : voilà pourquoi Delphine l’a aidé.', 'Rien.')
  }
];

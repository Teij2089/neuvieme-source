// En double aveugle — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const EQ = 'AGENCE DU MÉDICAMENT — INSPECTION';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport d’incident de la directrice', support: 'Rapport remis à votre équipe',
    content: {
      org: 'LABORATOIRE VALOMBRE — MONTCERNY', ref: 'Incident en zone stérile — 15/11/2030', title: 'RAPPORT D’INCIDENT',
      meta: [['Date', 'Vendredi 15 novembre 2030, 0 h 50'], ['Rédactrice', 'Félicie BOISSIÈRE, directrice'], ['Lieu', 'La chambre tiède, zone stérile']],
      paras: [
        'Jeudi, à 23 h 10, le badge de Barnabé CORDIER est présenté à une borne de sortie. **Deux personnes le voient passer.** À 23 h 14, Sacha ROZIER entre dans la zone. À 23 h 38, il ouvre la chambre tiède, et il y trouve M. CORDIER, mort.',
        'M. CORDIER est donc revenu. Il n’a pas badgé : il est entré derrière M. ROZIER, sur le même badge. Une blouse de trop a été prise au distributeur. **C’est la sienne.**',
        'Le docteur KERLOCH a examiné le corps à 23 h 41. Il était encore chaud. La mort datait de quelques minutes.',
        'Sur la table de préparation, un tube marquait encore 12 degrés. D’après le tableau, un tube en verre gagne dix degrés par minute. Il était donc sorti du congélateur vers 23 h 29. **À 23 h 29, M. CORDIER travaillait encore.**',
        'À ce moment-là, **il n’y avait que M. ROZIER avec lui dans la zone.** Ils s’étaient disputés à 22 h 25. Je n’accuse personne. Je recopie ce que disent les machines.'
      ],
      sign: 'F. Boissière'
    },
    clue: c1('Version officielle : Barnabé serait sorti à 23 h 10, revenu à 23 h 14 derrière Sacha, et mort vers 23 h 30. Rien de tout cela n’est vérifié.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Constat du docteur Kerloch', support: 'Formulaire rempli à la main',
    content: {
      org: 'CONSTAT DE DÉCÈS — PREMIER EXAMEN', ref: 'Laboratoire Valombre', hand: true,
      fields: [
        ['Nom et prénom', 'CORDIER Barnabé, né le 22/06/1971'],
        ['Médecin', 'Dr Quentin Kerloch, médecin de l’essai'],
        ['Heure de l’examen', '23 h 41, dans la chambre tiède'],
        ['Température du corps', '**37,0 °C**'],
        ['Heure du décès', 'Un corps perd un degré par heure. Celui-ci n’en a perdu aucun. Mort depuis moins d’un quart d’heure.'],
        ['Traces visibles', 'Aucune. Un malaise, ou une bousculade. **Quelqu’un l’a peut-être enfermé.**'],
        ['Obstacle médico-légal', 'OUI — examen complet demandé par la procureure, en vidéo']
      ],
      sign: 'Dr Q. Kerloch', stamp: 'Laboratoire Valombre'
    },
    clue: c1('À 23 h 41, le corps est à 37,0 °C. Le docteur en conclut que la mort est toute récente.', 'Rien seul : il ne dit pas quelle température il fait dans la pièce.')
  },
  {
    id: 'A03', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Le tube, le sol, le cordon', support: 'Photos prises dans la zone stérile',
    content: {
      ref: 'Planche n° 1 — Zone stérile — nuit du 14 au 15/11/2030',
      plates: [
        { ill: 'da_zone', params: { v: 1 }, caption: 'Photo 1 — Prise par Sacha Rozier à **23 h 38**, avant de remettre le tube au froid. Un tube **en plastique**, oublié sur la table de préparation. Son étiquette-thermomètre marque **+12 °C**.' },
        { ill: 'da_zone', params: { v: 2 }, caption: 'Photo 2 — Le sol de la chambre tiède. **Deux traces bleues, bien parallèles, vont de la porte jusqu’au corps.** Elles viennent de ses talons.' },
        { ill: 'da_zone', params: { v: 3 }, caption: 'Photo 3 — Barnabé Cordier, tel qu’on l’a trouvé : blouse, masque, gants, étiqueteuse à la ceinture. **Autour du cou, il n’y a pas de badge.**' }
      ]
    },
    clue: c1('À 23 h 38, un tube en plastique est à +12 °C. Les talons du mort ont laissé deux traces parallèles : on l’a tiré. Son badge a disparu.', 'Un malaise dans la chambre tiède : il n’y est pas entré en marchant.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du laboratoire et durées de trajet', support: 'Plan de sécurité, durées mesurées par votre équipe',
    content: {
      ref: 'Laboratoire Valombre, Montcerny — rez-de-chaussée et sous-sol',
      ill: 'da_plan',
      notes: [
        'La **zone stérile** n’a qu’une porte : le sas d’habillage. Il donne sur le couloir arrière, où il n’y a pas de caméra.',
        'Entre la réception et la zone, un **tiroir** traverse le mur. On y passe des tubes. Une personne n’y passerait pas : il fait trente centimètres de large.',
        'La caméra du hall ne voit ni le couloir arrière, ni la zone.'
      ],
      table: {
        cols: ['Trajet', 'Durée'],
        rows: [
          ['Hall → bureau de la directrice, bureau de Barnabé Cordier, réception ou couloir arrière', '1 min'],
          ['Hall → quai de livraison', '2 min'],
          ['Couloir arrière → bureau du médecin, salle des données ou sas', '1 min'],
          ['Couloir arrière → salle des machines (escalier)', '2 min'],
          ['Sas → salle de préparation ou de remplissage (le temps de mettre la blouse)', '2 min'],
          ['Salle de préparation → sas (la blouse s’enlève plus vite qu’elle ne se met)', '1 min'],
          ['Salle de préparation → chambre tiède ou salle de remplissage', '1 min']
        ]
      }
    },
    clue: c1('Les durées de trajet. La zone stérile n’a qu’une porte, côté couloir arrière, sans caméra. Un petit tiroir la relie à la réception.', 'Un passage secret vers la zone.')
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'La chambre tiède, le sas, le tiroir', support: 'Photos prises par votre équipe',
    content: {
      ref: `Planche n° 2 — ${EQ} — 15/11/2030, 2 h 10`,
      plates: [
        { ill: 'da_sas', params: { v: 1 }, caption: 'Photo 1 — La porte de la chambre tiède. L’afficheur dit **37,0 °C**. En dessous, une étiquette : « Chambre tiède. On y est bien. Trop. B. C. »' },
        { ill: 'da_sas', params: { v: 2 }, caption: 'Photo 2 — Le sas d’habillage : le distributeur de blouses, la borne, et la poubelle où l’on jette sa blouse en sortant.' },
        { ill: 'da_sas', params: { v: 3 }, caption: 'Photo 3 — Côté réception : le tiroir dans le mur, et la deuxième borne de sortie, celle des livraisons.' }
      ]
    },
    clue: c1('Dans la chambre tiède, il fait 37,0 °C, exactement comme un corps vivant. Il y a deux bornes de sortie : une dans le sas, une à la réception.', 'Dater la mort avec la chaleur du corps.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Badges, clés et téléphones', support: 'Tableau affiché derrière le comptoir',
    content: {
      org: 'LABORATOIRE VALOMBRE', title: 'QUI OUVRE QUOI, QUI RÉPOND OÙ',
      intro: 'Tout le monde ouvre les portes ordinaires. Seuls les badges ci-dessous ouvrent la zone stérile (Z) ou la salle des données (D). **Un badge pèse 12 g, cordon compris.** Il ne se prête pas. Jamais.',
      cols: ['Personne', 'Badge', 'Poste', 'Portable'],
      rows: [
        ['Barnabé Cordier, pharmacien', 'n° 04 (Z)', '30 10', '06 39 98 14 07'],
        ['Sacha Rozier, préparateur', 'n° 07 (Z)', '30 05', '06 39 98 31 62'],
        ['Gisèle Castan, technicienne de l’air', 'n° 09 (Z)', '30 07', '06 39 98 24 80'],
        ['Noémie Valmy, réception', 'n° 12 (Z)', '30 04', '06 39 98 73 11'],
        ['Tancrède Lorme, statisticien', 'n° 15 (D)', '30 06', '06 39 98 49 35'],
        ['Félicie Boissière, directrice', 'Aucun', '30 02', '06 39 98 80 24'],
        ['Dr Quentin Kerloch, médecin', 'Aucun', '30 03', '06 39 98 52 18'],
        ['Léandre Dubreuil, gardien', 'Aucun', '30 01', '06 39 98 67 50']
      ],
      notes: [
        '**Badge n° 00 (Z) : badge de secours.** Dans la boîte rouge du couloir arrière, fermée à clé et scellée par un plomb. Deux clés : une pour la directrice, une pour le médecin.',
        'Le médecin voit les malades. Il n’a donc pas le droit de voir les médicaments, et il n’a pas de badge. C’est la règle de l’aveugle.',
        'Téléphone de la zone stérile (salle de préparation) : 30 08.'
      ]
    },
    clue: c1('Quatre badges ouvrent la zone, plus un badge de secours, n° 00, dans une boîte rouge qui a deux clés : la directrice et le médecin. Un badge pèse 12 g.', 'Entrée normale dans la zone : Félicie, Quentin, Léandre et Tancrède n’ont pas de badge pour cela.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'L’appel de la procureure', support: 'Enregistrement du téléphone du hall',
    content: {
      ref: 'Vendredi 15 novembre 2030, 1 h 30 — hall d’accueil',
      lines: [
        { sp: 'Constance Valcombe', t: 'Constance Valcombe, procureure de nuit. Qui est à l’appareil ?' },
        { sp: 'Léandre Dubreuil', t: 'Le gardien, madame. Je vous passe l’inspection. Ils sont quatre, et ils ont tous de très bonnes chaussures.' },
        { sp: 'Constance Valcombe', t: 'Bien. J’ai une vitre, un laboratoire fermé, et un filtre à air qui refuse d’ouvrir avant 6 h. J’ai aussi un rapport qui me dit que Sacha Rozier est coupable. Il est très bien écrit, ce rapport.' },
        { sp: 'Félicie Boissière', t: 'C’est moi qui l’ai écrit, madame. Je n’accuse personne. Mais à 6 h, si on ne sait pas ce qui s’est passé dans la zone, le règlement est clair : **tout ce qui s’y trouvait est brûlé.** Les 212 boîtes. Il n’y en aura pas d’autres.' },
        { sp: 'Constance Valcombe', t: 'Et sans boîtes ?' },
        { sp: 'Félicie Boissière', t: 'Sans boîtes, il n’y a plus d’essai. Et 212 personnes à qui il faudra téléphoner.' },
        { sp: 'Constance Valcombe', t: 'Vous, l’inspection. Vous êtes entrés à 23 h 31. **Deux témoins ont vu cet homme sortir à 23 h 10.** Un mort qui sort, puis qui revient mourir, je veux bien. Mais je veux qu’on m’explique le trajet. Vous avez jusqu’à 6 h.' }
      ],
      voices: { 'Constance Valcombe': { pitch: 0.96, rate: 1.08 }, 'Léandre Dubreuil': { pitch: 0.76, rate: 0.92 }, 'Félicie Boissière': { pitch: 1.0, rate: 1.0 } }
    },
    clue: c1('À 6 h, sans explication, les 212 boîtes sont brûlées et Sacha est emmené. Votre équipe est entrée à 23 h 31, après les faits.', 'Votre équipe.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'book', title: 'Le règlement de la zone, annoté', support: 'Livret trouvé dans le bureau de Barnabé Cordier',
    content: {
      title: 'Règlement de la zone stérile', edition: 'Exemplaire de B. Cordier. Notes au crayon, et beaucoup d’étiquettes.',
      intro: 'Ce livret suffit pour tout calculer. Les notes au crayon sont de Barnabé Cordier.',
      cols: ['Règle', 'Ce que dit le livret', 'Au crayon'],
      rows: [
        ['1. Le badge', 'Chacun entre avec son badge, et le garde autour du cou. Dans la zone, on ne le quitte jamais.', '« Même pour éternuer. »'],
        ['2. La tenue', 'Blouse, masque, gants, sabots : obligatoires. **Une blouse neuve à chaque entrée, jamais deux fois la même.** On la jette en sortant.', '« Elles sont numérotées. Moi, j’aime ça. »'],
        ['3. La chambre tiède', 'Il y fait 37 °C, jour et nuit. **Rien n’y refroidit.**', '« J’y ai oublié un café en mars. En avril, il était encore bon. »'],
        ['4. Le congélateur', 'Les tubes y dorment à −80 °C. Un tube sorti se réchauffe régulièrement : voir le tableau.', '« On sort, on verse, on range. **Jamais plus de deux minutes.** Un tube, ça ne se laisse pas attendre. »'],
        ['5. L’alarme', 'En cas d’accident, tout se verrouille jusqu’à 6 h, le temps de nettoyer l’air.', '« Prévoir un livre. »']
      ],
      table2: {
        title: 'Combien gagne un tube sorti du congélateur ?',
        cols: ['Matière du tube', 'Chaque minute'],
        rows: [['Verre', '+10 °C'], ['**Plastique**', '**+2 °C**'], ['Métal', '+20 °C']]
      },
      footer: 'Au dos, une étiquette : « Le catalogue disait trois degrés pour le plastique. J’ai vérifié avec un thermomètre, une chaise, et beaucoup de patience. C’est deux. Une étiquette, c’est une promesse. B. C. »'
    },
    clue: c1('Un tube en plastique part de −80 °C et gagne 2 °C par minute. Barnabé ne laissait jamais un tube dehors plus de deux minutes. Dans la chambre tiède, rien ne refroidit. Le badge reste toujours au cou.', 'Le calcul du rapport, fait avec le chiffre du verre.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'L’écran de la porte', support: 'Photo de l’écran du sas, à 23 h 40',
    content: {
      org: 'ZONE STÉRILE — PORTE DU SAS', title: 'DERNIERS PASSAGES',
      intro: 'L’écran n’affiche que les huit derniers passages du personnel. Le journal complet est dans une armoire scellée : il faut une demi-heure pour l’ouvrir.',
      cols: ['Heure', 'Badge', 'Passage'],
      rows: [
        ['21:58', 'Sacha Rozier', 'Entrée'],
        ['22:05', 'Barnabé Cordier', 'Entrée'],
        ['22:12', 'Noémie Valmy', 'Entrée'],
        ['22:27', 'Noémie Valmy', 'Sortie'],
        ['22:31', 'Sacha Rozier', 'Sortie'],
        ['23:10', 'Barnabé Cordier', 'Sortie'],
        ['23:14', 'Sacha Rozier', 'Entrée'],
        ['23:38', 'ALARME', 'Bouton de la chambre tiède']
      ],
      notes: [
        '**Entrées du personnel depuis 20 h : 11.**',
        'Présents dans la zone à 23 h 38, d’après la machine : 1 (Sacha Rozier).',
        'En tout petit, en bas de l’écran : « Les badges de service ne sont pas affichés. »'
      ]
    },
    clue: c1('Depuis 20 h, l’écran compte 11 entrées. Le badge de Barnabé est sorti à 23 h 10. Sacha est entré à 23 h 14. Les badges de service ne sont pas affichés.', 'Rien seul : l’écran connaît les badges, pas les gens.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Sacha Rozier', support: 'Procès-verbal tapé',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 2 h 15', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Sacha ROZIER, 31 ans, préparateur de nuit']],
      qa: [
        ['Que s’est-il passé à 23 h 38 ?', 'J’avais fini le remplissage. J’ai traversé la salle de préparation, et j’ai vu un tube sur la table. Tout seul. M. Cordier ne laisse jamais un tube tout seul. Je l’ai pris en photo, je l’ai remis au froid, et j’ai ouvert la chambre tiède pour lui demander. Il était assis. J’ai cru qu’il se reposait.'],
        ['Est-il entré derrière vous à 23 h 14 ?', 'Non. J’étais seul. **On ne peut pas entrer à deux sans que l’autre vous marche sur les sabots.** Je l’aurais senti.'],
        ['Pourquoi vous êtes-vous disputés, à 22 h 25 ?', 'On ne s’est pas disputés. Il parlait, et moi, j’étais rouge. C’était pour le ménage.'],
        ['Écrivez-vous sur les boîtes de l’essai ?', 'C’est interdit. **Je n’écris jamais rien sur les boîtes.** [Il met ses mains dans ses poches.]'],
        ['Que pensez-vous qu’il va se passer, à 6 h ?', 'Ils vont brûler les boîtes. Les miennes. Enfin, les leurs. Il y a quelqu’un au bout de chaque boîte, vous savez.']
      ],
      sign: 'S. Rozier'
    },
    clue: c1('Sacha a trouvé le tube sur la table, puis le corps. Il jure que personne n’est entré avec lui à 23 h 14. Il cache ses doigts pleins d’encre.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: '« La Pipette », le journal du laboratoire', support: 'Quatre pages agrafées, dans la salle de pause',
    content: {
      masthead: 'LA PIPETTE', date: 'Novembre 2030', issue: 'N° 88 — Gratuit, comme le café',
      kicker: 'ESSAI MATIN', headline: '212 boîtes, 212 personnes, et un secret bien gardé',
      standfirst: 'Dans dix semaines, on saura enfin si notre médicament marche. En attendant, une seule personne sait qui le reçoit. Et elle ne dira rien.',
      byline: 'Par Gisèle Castan, qui écrit aussi les mots croisés',
      paras: [
        'Rappel pour les nouveaux : la moitié des malades reçoit la boîte A, l’autre moitié la boîte B. L’une contient le vrai médicament, l’autre une copie vide. Laquelle ? Personne ne le sait. Ni les malades, ni le docteur, ni moi.',
        'Pourquoi tant de mystère ? Parce que, si le docteur savait, il sourirait plus à certains qu’à d’autres. Et un sourire, ça soigne un peu. Ça fausserait tout.',
        'La liste complète est dans une enveloppe scellée, et dans la tête de Barnabé Cordier. « Je la récite en me brossant les dents », dit-il.',
        'Il nous a aussi demandé de publier son jeu préféré, qu’il appelle « l’alphabet de la plaque ». Il paraît que ça ne sert à rien. C’est justement pour ça qu’il l’aime.'
      ],
      sidebar: {
        h: 'Le jeu de Barnabé : l’alphabet de la plaque',
        paras: [
          'Une plaque de laboratoire a des rangées (des lettres) et des puits (des numéros). On écrit l’alphabet dedans, dans l’ordre, puits après puits.',
          '**Rangée A**, puits 1 à 12 : A B C D E F G H I J K L.',
          '**Rangée B**, puits 1 à 12 : M N O P Q R S T U V W X.',
          '**Rangée C**, puits 1 et 2 : Y Z.',
          'Exemple : rangée B, puits 3, c’est un O. Rangée A, puits 11, c’est un K. « OK. » Vous savez lire.'
        ]
      }
    },
    clue: c1('L’essai Matin : boîtes A ou B, personne ne sait laquelle est la vraie, sauf Barnabé. Le journal donne la clé d’un alphabet codé.', 'Rien seul.')
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Le compteur de blouses', support: 'Mémoire du distributeur du sas',
    content: {
      org: 'ZONE STÉRILE — DISTRIBUTEUR DE BLOUSES', title: 'NUMÉRO DE LA DERNIÈRE BLOUSE SORTIE',
      intro: 'Le distributeur donne une blouse à la fois. Elles se suivent, et chacune porte son numéro dans le dos.',
      cols: ['Relevé', 'Dernière blouse sortie'],
      rows: [['20:00', 'n° 2 846'], ['21:00', 'n° 2 849'], ['22:00', 'n° 2 854'], ['23:00', 'n° 2 857'], ['23:40', 'n° 2 858']],
      notes: ['Le distributeur ne compte que les blouses. Il ne sait pas qui les met.', 'Au crayon, sur l’appareil : « Une blouse, une entrée. Si le compte est faux, quelqu’un a menti. Pas moi. B. C. »']
    },
    clue: c1('Le distributeur passe du n° 2 846 au n° 2 858 : 12 blouses depuis 20 h. Entre 23 h et 23 h 40, une seule blouse est sortie.', 'Le retour de Barnabé à 23 h 14 : Sacha et lui auraient pris deux blouses après 23 h.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition du docteur Kerloch', support: 'Procès-verbal tapé',
    content: {
      org: EQ, ref: 'Auditions — 15/11/2030, 2 h 30', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Témoin', 'Dr Quentin KERLOCH, 52 ans, médecin de l’essai']],
      qa: [
        ['Où étiez-vous, jeudi soir ?', 'Dans mon bureau. J’ai appelé l’hôpital à 22 h 36, pour un malade qui m’inquiétait. **Nous avons parlé jusqu’à 23 h 08, sans interruption.** Vous pouvez vérifier : trente-deux minutes.'],
        ['Entrez-vous parfois dans la zone stérile ?', 'Jamais. Je n’ai pas de badge, et je n’en veux pas. Un médecin qui verrait les boîtes pourrait deviner. **Je n’ai jamais mis un pied dans cette zone avant 23 h 41, jeudi**, quand on m’a appelé auprès du corps.'],
        ['Connaissiez-vous bien Barnabé Cordier ?', 'Il m’appelait « monsieur le docteur ». Nous nous disions bonjour. C’était un homme minutieux. Un peu trop, peut-être.'],
        ['Que savez-vous des malades ?', 'Leurs mains, leurs forces, leurs numéros. Je ne les connais que par leur numéro. C’est mieux ainsi, pour tout le monde.']
      ],
      sign: 'Dr Q. Kerloch'
    },
    clue: c1('Le docteur dit avoir téléphoné sans interruption de 22 h 36 à 23 h 08, et n’être jamais entré dans la zone avant 23 h 41.', 'Rien seul.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'letter', title: 'Le carnet de Barnabé Cordier', support: 'Carnet couvert d’étiquettes, extraits',
    content: {
      ref: 'Pages recopiées telles quelles',
      lines: [
        '6 septembre. Deux malades se sentent mal. Deux autres vont mieux. C’est la vie des courbes. Mais une étiquette, dans le lot, est posée de travers. Moi, je ne pose jamais de travers.',
        '18 octobre. J’ai compris. J’ai passé la nuit à relire mes 212 lignes. Quelqu’un a voulu faire le bien. Il l’a fait à l’envers.',
        '21 octobre. **Remis deux choses à leur place.** Dormi comme un bébé.',
        '4 novembre. Léandre s’est encore cogné. J’ai collé des étiquettes en relief dans l’ascenseur. Il a dit : « Elles sont très jolies. » Il ne les avait pas regardées.',
        '8 novembre. Descendu au sous-sol, dans l’escalier, à dix heures du soir. Il ne faut pas que je dise pourquoi. C’était magnifique.',
        '13 novembre. Des soleils. Il y en a partout ! C’est tout à fait interdit. J’en ai compté 212. J’en ai gardé un sur mon carnet.',
        '14 novembre. Aujourd’hui, je vais dire une bonne nouvelle à quelqu’un. Je l’ai écrite dans mon alphabet, pour que lui seul la lise. **On apprend toujours à lire, quand la nouvelle est bonne.**'
      ]
    },
    clue: c1('Le 21 octobre, Barnabé a « remis deux choses à leur place ». Le 14 novembre, il a écrit une bonne nouvelle, dans son alphabet, pour quelqu’un.', 'Rien seul.')
  }
];

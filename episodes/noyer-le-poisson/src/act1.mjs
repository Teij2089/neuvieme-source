// Noyer le poisson — pièces de l'acte I (enveloppe 1)
const c1 = (proves, excludes, unlockedBy = 'Disponible dès le début.') => ({ proves, excludes, where: 'Enveloppe 1.', unlockedBy });
const EQ = 'LE NÉRÉE — ENQUÊTE DE LA NUIT';

export default [
  {
    id: 'A01', act: 1, profile: 'terrain', duo: 'A', type: 'pv', title: 'Rapport du directeur de la sécurité', support: 'Rapport remis à votre équipe',
    content: {
      org: 'LE NÉRÉE — DIRECTION TECHNIQUE ET SÉCURITÉ', ref: 'Accident pendant « Le Rêve de Neptune »', title: 'RAPPORT D’INCIDENT',
      meta: [['Date', 'Samedi 13 novembre 2032, 19 h 05'], ['Rédacteur', 'Constant VERDEIL, directeur technique et sécurité'], ['Lieu', 'Grand Bassin, neuf mètres de fond']],
      paras: [
        'À **18 h 30**, Mme CAZENAVE descend au fond du Grand Bassin. Elle porte **la bouteille n° 6189**, remplie par son apprenti, Colin ABADIE.',
        'À 18 h 42, M. LORMOND, qui joue Neptune, improvise une phrase malheureuse. Le public applaudit. On ne peut pas en vouloir à un artiste.',
        'À 18 h 45, une animatrice tire l’alarme **par erreur**. L’alarme coupe le treuil. La Bulle, la cabine qui aurait pu remonter Mme CAZENAVE, reste bloquée.',
        'À **18 h 46**, plus de bulles. La bouteille était vide. **Elle n’avait donc pas été remplie.** On a crié à Colin ABADIE de plonger. Il n’a pas plongé.',
        'Le tunnel est fermé, par principe. Il est en parfait état. Je n’accuse personne. **Ce n’est la faute de personne.** Tout est sous contrôle.'
      ],
      sign: 'C. Verdeil'
    },
    clue: c1('Version officielle : une bouteille n° 6189 mal remplie par l’apprenti, un comédien qui improvise, une fausse alarme qui bloque la Bulle, un tunnel parfait. Chaque phrase est à vérifier.', 'Rien seul.')
  },
  {
    id: 'A02', act: 1, profile: 'scientifique', duo: 'B', type: 'form', title: 'Constat du docteur Puech', support: 'Formulaire pour tortues, corrigé à la main',
    content: {
      org: 'CONSTAT — PREMIER EXAMEN', ref: 'Clinique des tortues du Nérée', hand: true,
      fields: [
        ['Nom et prénom', 'CAZENAVE Josépha, née le 08/06/1970'],
        ['Espèce', 'Humaine. La meilleure que j’aie connue.'],
        ['Médecin', 'Dr Marjolaine Puech, vétérinaire. Le SAMU est derrière les portes : il a relu chaque ligne au téléphone.'],
        ['Heure de l’examen', '19 h 10'],
        ['Cause probable', 'Le manque d’air. **Aucune blessure**, aucune trace de lutte.'],
        ['Heure du décès', '18 h 46. Deux cents personnes ont vu la dernière bulle.'],
        ['Mains', 'Paume gauche : **une marque ronde, toute fraîche**, comme si elle avait tiré très fort sur un anneau. Or il n’y a aucun anneau sur une bouteille n° 6189.'],
        ['Ma question', 'Une plongeuse qui n’a plus d’air remonte. Toujours. **Elle, non. Pourquoi ?**'],
        ['Suite', 'Je veux la revoir avec vous, en vidéo. Je n’ai jamais soigné que des tortues, et une fois un hippocampe.']
      ],
      sign: 'Dr M. Puech', stamp: 'Clinique des tortues'
    },
    clue: c1('Mort par manque d’air, à 18 h 46, sans blessure ni lutte. Dans sa paume, la marque d’un anneau qui n’existe pas sur la bouteille annoncée. Et elle n’est pas remontée.', 'Une agression, un malaise.')
  },
  {
    id: 'A03', act: 1, profile: 'scientifique', duo: 'B', type: 'photo', title: 'Les photos des visiteurs', support: 'Quatre photos prises depuis le tunnel',
    content: {
      ref: 'Tunnel du Nérée — photos prises entre 18 h 38 et 18 h 47',
      plates: [
        { ill: 'np_photo', params: { v: 1 }, caption: '**18 h 38.** Photo de Prune, 7 ans, prise de tout près. Elle a écrit : « Le dos de la dame, et ses bulles. » On lit très bien le numéro.' },
        { ill: 'np_photo', params: { v: 2 }, caption: '**18 h 43.** Elle lève le pouce. Deux cents pouces lui répondent. Le vôtre est quelque part, au premier rang.' },
        { ill: 'np_photo', params: { v: 3 }, caption: '**18 h 44.** Neptune, derrière son grand coquillage. Il parle fort. Il ne regarde pas la vitre : il regarde ses genoux.' },
        { ill: 'np_photo', params: { v: 4 }, caption: '**18 h 47.** Le tunnel se vide. Esther Rivoire porte un enfant sous chaque bras. Elle est la seule à se retourner.' }
      ]
    },
    clue: c1('À 18 h 38, on voit le dos de la plongeuse : un numéro, des palmes, et des bulles qui montent. À vous de dire où est le haut. Il n’y a pas d’étiquette sur la bouteille.', 'Rien seul.')
  },
  {
    id: 'A04', act: 1, profile: 'terrain', duo: 'A', type: 'map', title: 'Plan du Nérée', support: 'Plan de sécurité',
    content: {
      ref: 'Le Nérée — plan de sécurité, vu de côté', ill: 'np_plan',
      notes: [
        'Au fond du Grand Bassin, un tunnel de verre : **24 vitres**, numérotées de 1 à 24.',
        'Mme Cazenave plonge avec des **chaussures de plomb** : elle ne nage pas, elle marche. Pour remonter, elle entre dans la Bulle, qu’un treuil descend de la passerelle.',
        'Deux caméras seulement : le grand hall, et la webcam du bassin des raies. **Le couloir de service n’est pas filmé.**',
        'La ronde de sécurité : six bornes vissées au mur, de la passerelle à la machinerie. **Entre deux bornes, il faut de quatre à six minutes**, sans courir.'
      ],
      table: { cols: ['Depuis le couloir de service', 'À pied'], rows: [
        ['Local des bouteilles, bureau de la sécurité', '1 min'],
        ['Grand hall, tunnel, machinerie, laboratoire, loge, régie, clinique, bassin des marées', '2 min'],
        ['Bassin des raies, passerelle, buvette, poulpes', '3 min'],
        ['Du bassin des marées au grand hall, par la porte vitrée', '2 min'],
        ['Du grand hall au bathyscaphe', '1 min']
      ] }
    },
    clue: c1('Le tunnel compte 24 vitres. Tout passe par un couloir sans caméra. Une vraie ronde prend au moins vingt minutes. En chaussures de plomb, on ne remonte pas en nageant.', 'Rien seul.')
  },
  {
    id: 'A05', act: 1, profile: 'terrain', duo: 'B', type: 'photo', title: 'Le local des bouteilles', support: 'Photos prises à 19 h 15',
    content: {
      ref: 'Local des bouteilles — photos de l’équipe',
      plates: [
        { ill: 'np_local', params: { v: 1 }, caption: 'La table. **La fiche de la bouteille n° 6189 : 200 bars, à 16 h 50, deux signatures**, dont une avec un petit poisson. Un feutre bleu. Une pelote de ficelle, et un reste de carton : on a découpé une étiquette.' },
        { ill: 'np_local', params: { v: 2 }, caption: 'Le fil du micro de Mme Cazenave. **Les trois quarts sont coupés bien net.** Le dernier quart s’est arraché tout seul, plus tard.' },
        { ill: 'np_local', params: { v: 3 }, caption: 'Au sol : une flaque. Dans une botte : deux brassards d’enfant, encore mouillés. Au mur, son crochet, vide, avec son prénom.' }
      ]
    },
    clue: c1('La bouteille 6189 était pleine à 16 h 50 : deux personnes l’ont signé. On avait préparé une étiquette. Le fil du micro a été coupé d’avance, pour lâcher pendant la plongée.', 'Une bouteille mal remplie : la fiche dit le contraire.')
  },
  {
    id: 'A06', act: 1, profile: 'archives', duo: 'B', trio: 'interrogatoire', type: 'table', title: 'Postes et badges', support: 'Feuille scotchée à l’accueil',
    content: {
      org: 'LE NÉRÉE — QUI APPELER, QUI OUVRE QUOI', title: 'Samedi 13 novembre 2032',
      intro: 'Depuis un téléphone de la maison, composez les quatre chiffres.',
      cols: ['Personne', 'Poste', 'Badge'],
      rows: [
        ['Accueil (ce soir : la juge Aubertin)', '50 00', '—'],
        ['Constant Verdeil, bureau de la sécurité', '50 01', '**Passe général**'],
        ['Josépha Cazenave et Colin Abadie, local des bouteilles', '50 02', '**Bleu**'],
        ['Hippolyte Lormond, loge de Neptune', '50 03', 'Aucun (« Il les perd »)'],
        ['Dr Albane Falguière, laboratoire', '50 04', '**Bleu**'],
        ['Dr Marjolaine Puech, clinique des tortues', '50 05', 'Blanc'],
        ['Fantine Ollivier, poulpes', '50 06', '**Bleu**'],
        ['Mado, buvette et petits bobos', '50 07', 'Blanc'],
        ['Tiago, régie son', '50 08', 'Blanc'],
        ['Esther Rivoire, atelier de dessin', 'Par message : 06 39 98 24 07', 'Aucun'],
        ['Séraphin Delahaye, abonné n° 1', '—', 'Aucun'],
        ['Bathyscaphe', '50 09 (décor : personne)', '—']
      ],
      notes: [
        '**Le local des bouteilles s’ouvre avec un badge bleu, ou avec le passe général.** Avec rien d’autre.',
        'Le lecteur de badges ne garde pas les heures. Le devis attend depuis trois ans, sur le bureau de M. Verdeil.'
      ]
    },
    clue: c1('Cinq personnes seulement pouvaient ouvrir le local des bouteilles : Josépha Cazenave, Colin Abadie, Albane Falguière, Fantine Ollivier, et Constant Verdeil avec son passe.', 'Hippolyte Lormond, Esther Rivoire et Séraphin Delahaye : aucun badge.')
  },
  {
    id: 'A07', act: 1, profile: 'archives', duo: 'A', trio: 'terrain', type: 'audio', title: 'Écoute n° 1 — le laboratoire', support: 'Écoute autorisée par la juge',
    content: {
      ref: 'Écoute n° 1 — samedi 13 novembre 2032, 19 h 12 — du poste 50 04 vers l’Atelier Bruyère',
      lines: [
        { sp: 'M. Bruyère', t: 'Atelier Bruyère, maquettes animées. C’est encore sa nageoire, docteur ?' },
        { sp: 'Albane Falguière', t: 'Non. La nageoire va bien. Monsieur Bruyère, il y a des enquêteurs partout. S’ils ouvrent Mathusalem…' },
        { sp: 'M. Bruyère', t: 'Ils trouveront deux moteurs, une batterie, et un très beau travail de peinture.' },
        { sp: 'Albane Falguière', t: '**La batterie, je l’ai changée tout à l’heure. J’ai eu les deux bras dans le poisson de cinq heures à cinq heures et quart.** Si on me demande où j’étais, qu’est-ce que je dis ?' },
        { sp: 'M. Bruyère', t: 'Que vous étiez avec un poisson. Ce n’est pas un mensonge. C’est un raccourci.' },
        { sp: 'Albane Falguière', t: 'Josépha savait. Depuis le premier jour. Elle m’avait dit : « Il ne cligne pas des yeux, mais il nage droit. Je ne dirai rien. »' },
        { sp: 'M. Bruyère', t: 'C’était quelqu’un de bien.' },
        { sp: 'Albane Falguière', t: 'Elle avait un plongeur de secours, monsieur Bruyère. Un seul. Et ce soir, il était dans ma salle, à me tenir une lampe. C’est ma faute.' }
      ],
      voices: { 'M. Bruyère': { pitch: 0.82, rate: 0.98 }, 'Albane Falguière': { pitch: 1.04, rate: 1.04 } }
    },
    clue: c1('Mathusalem, le célèbre cœlacanthe, est une maquette à piles. De 17 h à 17 h 15, Albane Falguière changeait la batterie. Le plongeur de secours lui tenait une lampe pendant le spectacle.', 'À vérifier : Albane Falguière, avec le poisson.')
  },
  {
    id: 'A08', act: 1, profile: 'interrogatoire', duo: 'A', type: 'book', title: 'Parler sous l’eau', support: 'Petit livre écrit par Josépha Cazenave pour ses élèves',
    content: {
      title: 'PARLER SOUS L’EAU', edition: 'Pour les petits, et pour les grands qui ne savent plus',
      intro: '« Sous l’eau, on ne peut pas crier. C’est très reposant. Alors on parle avec les mains. Et on regarde, vraiment, celui qui parle. J. C. »',
      cols: ['Le geste', 'Ce que je veux dire'],
      rows: [
        ['Le pouce et l’index en rond', 'Tout va bien. Réponds-moi pareil.'],
        ['**Le pouce levé**', '**On remonte. Tout de suite.** Cela ne veut pas dire « bravo ». Un jour, un monsieur m’a félicitée pendant dix minutes.'],
        ['Le pouce vers le bas', 'On descend.'],
        ['La main à plat qui tremble', 'Quelque chose ne va pas. Regarde ce que je montre ensuite.'],
        ['La main sur la gorge', 'Je n’ai plus d’air. Ne réfléchis pas : donne-moi le tien.']
      ],
      table2: { title: 'Ce qui ne ment jamais', cols: ['Quoi', 'Pourquoi'], rows: [
        ['**Les bulles**', '**Elles montent toujours.** Si tu ne sais plus où est le haut, suis tes bulles.'],
        ['Les doigts', 'L’eau tiède les plisse. L’eau froide aussi, mais pas pareil. Je sais toujours qui sort du bain.'],
        ['Les enfants', 'Ils regardent pour de vrai. Les grands regardent s’ils ont l’air de regarder.']
      ] },
      footer: 'Je ne dis jamais : « N’aie pas peur. » Je dis : « Aie peur, mais respire. »'
    },
    clue: c1('Sous l’eau, un pouce levé veut dire « On remonte. Tout de suite. » Et les bulles montent toujours : elles disent où est le haut.', 'Rien seul.')
  },
  {
    id: 'A09', act: 1, profile: 'archives', duo: 'B', trio: 'scientifique', type: 'table', title: 'Le registre des bouteilles', support: 'Registre du local, tenu par Josépha Cazenave',
    content: {
      org: 'LE NÉRÉE — LOCAL DES BOUTEILLES', title: 'Registre des bouteilles',
      intro: '**Une bouteille pleine contient 200 bars. Pour moi, au fond du Grand Bassin, cela fait 80 minutes.** Pas une de plus : je suis réglée comme une horloge. J. C.',
      cols: ['Numéro', 'Modèle', 'Pression', 'État'],
      rows: [
        ['n° 6189', 'Récent', '200 bars, le 13/11 à 16 h 50', '**Prête.** Crochet de Josépha. Vérifiée à deux.'],
        ['n° 6190', 'Récent', '200 bars, le 13/11 à 16 h 30', 'Secours. Passerelle, avec Ghislain.'],
        ['n° 6198', 'Récent', '25 bars', 'À remplir lundi.'],
        ['n° 6619', 'Ancien', '0 bar', 'À la retraite.'],
        ['n° 6819', 'Ancien', '40 bars', 'À la retraite.'],
        ['n° 8169', 'Ancien', '110 bars', 'À la retraite.'],
        ['n° 8919', 'Ancien', '40 bars', 'À la retraite.']
      ],
      notes: [
        'Les anciennes ne plongent plus. On ne les jette pas : on ne jette pas quelqu’un parce qu’il est vieux. Elles dorment sur l’étagère du bas.',
        'Se méfier des anciennes. **Quand il ne reste que 10 bars, l’air devient dur**, d’un seul coup.'
      ]
    },
    clue: c1('200 bars font 80 minutes. La bouteille 6189 était pleine. Sur l’étagère du bas dorment de vieilles bouteilles presque vides, avec des numéros qui se ressemblent.', 'Rien seul.')
  },
  {
    id: 'A10', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Colin Abadie', support: 'Audition par votre équipe',
    content: {
      org: EQ, ref: 'Audition — accueil du grand hall', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 19 h 20'], ['Personne entendue', 'Colin ABADIE, 19 ans, apprenti plongeur']],
      qa: [
        ['Qui a rempli la bouteille ?', 'Moi. Avec elle. À 16 h 50. On vérifie toujours à deux, et on signe tous les deux. Moi, je dessine un petit poisson. Avec mon prénom, on m’a tellement fait la blague que je la fais avant les autres.'],
        ['Rien d’autre ?', '**J’ai attaché une étiquette, avec une ficelle, autour du robinet : « Bonne dernière ! »** C’était pour qu’elle rie.'],
        ['Où étiez-vous ensuite ?', '**Au local des bouteilles. Je n’en ai pas bougé de tout l’après-midi.** [Il cache ses mains. Le bout de ses doigts est tout plissé.]'],
        ['Vous lui avez mis la bouteille sur le dos ?', 'Oui. On ne voit jamais sa propre bouteille. J’ai regardé le numéro. J’ai vu un six, un un, un huit, un neuf. J’avais les yeux mouillés : c’était la dernière.'],
        ['On vous a crié de plonger.', '[Il ne répond pas.] C’est ma faute.']
      ],
      note: 'M. Abadie a demandé qu’on appelle sa mère. Pas pour lui : pour lui dire, doucement, que Mme Cazenave était morte. Elles s’écrivaient.',
      sign: 'C. Abadie, avec un petit poisson'
    },
    clue: c1('Colin Abadie a rempli la bouteille à deux, et il y a attaché une étiquette. Il dit qu’il n’a pas quitté le local : ses doigts disent autre chose. Il a vu les bons chiffres, mais pas l’ordre.', 'Rien seul.')
  },
  {
    id: 'A11', act: 1, profile: 'interrogatoire', duo: 'B', type: 'press', title: 'Le programme de la nuit', support: 'Programme offert avec l’oreiller',
    content: {
      masthead: 'LA NUIT SOUS LA MER', date: 'Samedi 13 novembre 2032', issue: 'Programme des dormeurs', kicker: 'BIENVENUE AU NÉRÉE', headline: 'Ce soir, vous dormez au fond',
      standfirst: 'Vous avez votre pyjama ? Votre doudou ? Alors tout va bien. Deux cents dormeurs, un tunnel, et neuf mètres de mer au-dessus du nez.', byline: 'L’équipe du Nérée',
      paras: [
        '**De 17 h à 17 h 30**, dans le grand hall : dessinez le bathyscaphe jaune, avec Esther Rivoire. Douze places. Elle est sourde : regardez-la bien, et tout ira très vite.',
        '**À 18 h 30**, dans le tunnel : « Le Rêve de Neptune ». C’est la **dernière plongée de Josépha Cazenave**, notre chef plongeuse, avec la voix d’Hippolyte Lormond.',
        'À 21 h, on éteint les poissons. À 7 h, petit déjeuner, et le journal des dormeurs, avec vos dessins.',
        'Notre directeur de la sécurité, Constant Verdeil, veille sur vous toute la nuit : « Tout est sous contrôle. »'
      ],
      sidebar: { h: 'BON À SAVOIR', paras: ['Si la plongeuse vous fait un signe, **répondez-lui par le même signe** : cela lui fait plaisir.', 'On ne tape pas sur la vitre. Vous n’aimeriez pas non plus.', 'Le bathyscaphe est fermé depuis 1974. On ne dit pas bonsoir à l’intérieur : il n’y a personne.'] }
    },
    clue: c1('L’atelier de dessin occupe Esther Rivoire et douze enfants de 17 h à 17 h 30. Et le programme demandait aux spectateurs d’imiter les signes de la plongeuse.', 'À vérifier : Esther Rivoire, avec douze enfants.')
  },
  {
    id: 'A12', act: 1, profile: 'archives', duo: 'B', trio: 'terrain', type: 'table', title: 'Le cahier de la régie son', support: 'Notes de Tiago, régisseur',
    content: {
      org: 'LE NÉRÉE — RÉGIE SON', title: '« Le Rêve de Neptune » — samedi 13 novembre 2032',
      intro: 'J’écris tout ce que j’entends. C’est une manie. Ce soir, je voudrais ne pas l’avoir.',
      cols: ['Heure', 'Dans le casque'],
      rows: [
        ['17:40', 'Essai du micro de Josépha, au local. « Un, deux, trois, poisson. » Un petit craquement. Rien de grave, je crois.'],
        ['18:28', 'Josépha, sur la passerelle : **« Colin, tu as oublié l’étiquette, mon grand. »**'],
        ['18:30', '**Elle plonge.** « Bonsoir, mes poissons. »'],
        ['18:33', 'Crac. Le micro est mort. Le spectacle continue.'],
        ['18:38', 'Le trapèze. Tout le monde rit.'],
        ['18:42', 'Neptune : « Elle fait semblant de manquer d’air ! C’est dans le texte ! Applaudissez-la ! »'],
        ['18:43', 'Deux cents personnes applaudissent. J’ai monté le son. C’est ma faute : c’est moi qui monte le son.'],
        ['18:45', 'L’alarme. J’ai coupé la musique.'],
        ['18:46', '**La dernière bulle.** On ne l’entend pas. On entend qu’il n’y en a plus.'],
        ['18:48', 'Le dernier enfant sort du tunnel. Les portes étanches se ferment.'],
        ['18:52', 'Un grand coup sourd, sous nos pieds. M. Verdeil, à la radio : « C’est l’arrosage automatique. »']
      ]
    },
    clue: c1('Josépha Cazenave plonge à 18 h 30, et respire jusqu’à 18 h 46. À 18 h 28, l’étiquette de Colin n’est déjà plus sur sa bouteille. À 18 h 52, un grand coup sourd, que personne n’explique.', 'Rien seul.')
  },
  {
    id: 'A13', act: 1, profile: 'interrogatoire', duo: 'A', type: 'pv', title: 'Audition de Constant Verdeil', support: 'Audition par votre équipe',
    content: {
      org: EQ, ref: 'Audition — bureau de la sécurité', title: 'PROCÈS-VERBAL D’AUDITION',
      meta: [['Date', 'Samedi 13 novembre 2032, 19 h 35'], ['Personne entendue', 'Constant VERDEIL, 51 ans, directeur technique et sécurité']],
      qa: [
        ['Votre fin d’après-midi ?', '**La ronde de cinq heures. Six bornes, six bips, à pied, comme chaque jour.** Tout est dans l’ordinateur. Tout est sous contrôle.'],
        ['Le tunnel ?', 'Il est parfait. On l’inspecte tous les mois. Une société de plongeurs, très sérieuse.'],
        ['Vous êtes blessé, au pouce.', 'Une coupure de papier. [Sur le pansement, il y a des petits poissons.] On n’imagine pas tout le papier qu’il faut remplir pour qu’il ne se passe rien.'],
        ['Où étiez-vous à 18 h 42 ?', 'Dans mon bureau. Je signais des formulaires. J’ai appris le drame par la radio, comme tout le monde.'],
        ['Et Colin Abadie ?', 'Un brave garçon. Il aura oublié. **Ce n’est la faute de personne.** Il ne faut pas chercher de coupable. Cela fait mal aux gens.']
      ],
      note: 'M. Verdeil nous a demandé trois fois à quelle heure les portes s’ouvriraient. Il voudrait descendre le premier dans le bassin vide. « Pour la sécurité. »',
      sign: 'C. Verdeil'
    },
    clue: c1('Constant Verdeil dit qu’il faisait sa ronde de cinq heures, borne après borne. Il a un pansement au pouce. Il veut être le premier à descendre dans le bassin vide.', 'Rien seul.')
  },
  {
    id: 'A14', act: 1, profile: 'scientifique', duo: 'A', type: 'letter', title: 'Le carnet secret de Prune', support: 'Page de carnet, recopiée avec son accord',
    content: {
      ref: 'Carnet de Prune, 7 ans et demi, petite-fille de la juge',
      lines: [
        'Carnet SECRET. Si tu lis, tu es un voleur. (Sauf police. Sauf mamie.)',
        '6 heures et demie du soir. La dame en chaussures de plomb descend. Elle m’a fait coucou.',
        'Elle est allée sur la balançoire. J’ai pris son dos en photo, de tout près. **Elle avait la tête où d’habitude on a les pieds.**',
        'Après, elle a fait des signes. Tout le monde a levé le pouce. Moi aussi.',
        'Moi, je compte les bulles. **À 18 h 46, il n’y en avait plus.** J’ai demandé à mamie où elles étaient parties.',
        'Le monsieur aux clés a le même pansement que moi, avec des poissons. C’est Mado qui les met. Je lui ai montré le mien. Il a dit : « Chut. »',
        'J’ai trouvé un trésor. Je dirai pas où, parce qu’on n’avait pas le droit d’y aller.',
        'C’est ma faute. J’aurais dû compter plus fort.'
      ]
    },
    clue: c1('Au moment de la photo, la plongeuse avait la tête en bas. La dernière bulle est à 18 h 46. Le « monsieur aux clés » s’est fait soigner à la buvette. Prune a trouvé un trésor.', 'Rien seul.')
  }
];

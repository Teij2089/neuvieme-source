// Cent jours de nuit — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  judith: {
    mood: 35, intro: 'Judith Armand vous reçoit au laboratoire de glaciologie, debout, devant une photo d’elle et de la carotte OR-7. Trois doigts de sa main droite sont bandés. « Faites vite. Quelqu’un doit bien s’occuper de cette glace, maintenant. »',
    nodes: [
      N('j1', 1, 'Où étiez-vous lundi soir ?', 'Dans la salle commune, devant le film, du début à la fin. Puis j’ai coupé le gâteau. Je ne suis pas descendue de la soirée.'),
      N('j2', 1, 'Qu’avez-vous à la main ?', 'Le plat de l’omelette. J’ai voulu aider. C’est idiot, n’est-ce pas ?', 5),
      N('j3', 1, 'Vous entendiez-vous avec Adrien Vasselin ?', 'Il m’a tout appris. Il relisait chaque virgule de mes articles. C’était épuisant. Il va me manquer.', 10),
      N('j4', 2, 'Que faisait Adrien Vasselin à la carothèque pendant la fête ?', 'Je l’ignore. Il aimait être seul avec la glace. Moi aussi.', 15, { requires: { flags: ['z:heure'] } }),
      N('j5', 3, 'Il est temps de dire ce qui s’est passé à la carothèque.', 'En avril, neuf sections ont fondu. Six heures d’air chaud, et un million et demi d’années ont coulé dans une grille. Je n’ai pas pu l’écrire. J’ai pris de la vieille glace sans valeur, j’ai collé de belles étiquettes, et j’ai inventé les mesures. Lundi, Adrien m’attendait en bas, avec les deux sections côte à côte. Il était gentil. Il a dit : « Tu as jusqu’à demain dix heures pour le dire toi-même. » Il s’est retourné pour ranger. J’avais la carotte dans les mains. Quand je l’ai reposée, mes doigts sont restés collés au loquet. J’ai tiré. J’ai appelé Denis : « Il sait, pour les carottes. Viens. »', 40, { requires: { flags: ['judith_absente', 'judith_doigts', 'judith_glace'] }, sets: ['judith_aveu'] })
    ],
    presents: [
      Pr('B04', 2, 'Je… me suis levée un moment. Aux toilettes. On ne va pas me reprocher ça ?', { contradiction: true, requiresAsked: 'j1', sets: ['judith_absente'] }),
      Pr('A06', 1, 'J’ai la clé, oui. Denis aussi. Et Adrien l’avait.', { sets: ['judith_cle'] }),
      Pr('B05', 2, 'Awa ne regardait pas, elle avait mal. J’ai touché ce plat.', { contradiction: true, requiresAsked: 'j2', sets: ['judith_plat'] }),
      Pr('@peau', 2, 'De la peau, sur un loquet ? Tout le monde s’y est collé au moins une fois.', { contradiction: true, sets: ['judith_loquet'] }),
      Pr('B10', 2, 'Des bulles ? Une fissure pendant la remontée, sans doute. Cela arrive.', { contradiction: true, sets: ['judith_bulles'] }),
      Pr('C09', 3, 'Marianne n’est pas dermatologue. … Bon. C’était du métal froid. Et alors ?', { contradiction: true, sets: ['judith_doigts'], mood: 20 }),
      Pr('C05', 3, 'Vous avez fouillé ma corbeille… Ce gant était vieux.', { contradiction: true, sets: ['judith_doigts'], mood: 20 }),
      Pr('C11', 3, 'Mon écriture ressemble à celle de tout le monde.', { contradiction: true, sets: ['judith_absente'], mood: 15 }),
      Pr('C03', 3, 'J’ai appelé Denis parce que la ventilation faisait du bruit.', { contradiction: true, sets: ['judith_absente'], mood: 15 }),
      Pr('C02', 3, 'Deux profils identiques. Une coïncidence. … Non. Vous avez raison. Cela n’existe pas.', { contradiction: true, sets: ['judith_glace'], mood: 25 }),
      Pr('C07', 3, 'Je triais. Je range toujours moi-même.', { contradiction: true, sets: ['judith_glace'], mood: 20 }),
      Pr('C13', 3, 'Denis avait promis de brûler cette page.', { contradiction: true, sets: ['judith_glace'], mood: 25 })
    ],
    tooEarly: 'Judith Armand regarde l’horloge. « À 18 h, plus de satellite. Vous devriez chercher dehors, là où il est mort. »',
    default: '« Je ne vois pas ce que je pourrais en dire. »'
  },
  denis: {
    mood: 35, intro: 'Denis Cazaux vous reçoit à la centrale, sans s’arrêter de travailler. Il faut presque crier pour couvrir les groupes.',
    nodes: [
      N('d1', 1, 'Où étiez-vous lundi soir ?', 'Ici. De 20 h à minuit. Je n’ai pas bougé.'),
      N('d2', 1, 'Vous avez vu passer Adrien Vasselin ?', 'Sa lampe, vers 22 h 20. Il allait vers le fil.', 10),
      N('d3', 2, 'Pourquoi l’alarme de 22 h 15 a-t-elle sonné si longtemps ?', 'Je… j’étais aux filtres, de l’autre côté. On n’entend rien, là-bas.', 20, { requires: { flags: ['z:trajet'] } }),
      N('d4', 3, 'Dites-nous la vérité, monsieur Cazaux.', 'En avril, j’ai mal refermé un volet. C’est tout. Un volet. Judith m’a dit : on ne dit rien, je m’en occupe. Lundi, elle m’a appelé : « Il sait, pour les carottes. Viens. » Je croyais qu’elle voulait que je lui parle. Il était par terre. Elle a dit : « Dehors, personne ne posera de questions. » Alors je l’ai tiré jusqu’au mât. J’ai pris la pince du petit. Et j’ai fait parler Adrien, à la radio. Entendre sa voix… Je ne l’ai pas tué. Mais je l’ai laissé dans le noir.', 35, { requires: { flags: ['denis_absent', 'denis_radio'] }, sets: ['denis_aveu'] })
    ],
    presents: [
      Pr('B03', 2, 'Bon, j’ai raté une ronde. Ou deux. Cela arrive.', { contradiction: true, requiresAsked: 'd1', sets: ['denis_absent'] }),
      Pr('A01', 1, 'Sa lampe était éteinte dans sa poche ? Alors… c’était peut-être un reflet.', { contradiction: true, requiresAsked: 'd2', sets: ['denis_lampe'] }),
      Pr('A12', 1, 'Le petit a dû reprendre sa pince. L’armoire ? Oui, c’est moi qui ai la clé.', { contradiction: true, requiresAsked: 'd1', sets: ['denis_armoire'] }),
      Pr('B11', 2, 'Vous voyez : à 21 h 33, j’étais ici, avec le docteur au bout du fil.', { sets: ['denis_telephone'] }),
      Pr('B02', 2, 'La rampe ? Elle s’ouvre toute seule quand le vent tourne.', { contradiction: true, sets: ['denis_rampe'] }),
      Pr('C12', 3, 'Quelqu’un a pris ma session. … Non. Personne n’a mon mot de passe.', { contradiction: true, sets: ['denis_radio'], mood: 25 }),
      Pr('C06', 3, 'Un groupe qui ronfle, il n’y en a qu’ici, oui.', { contradiction: true, sets: ['denis_radio'], mood: 20 }),
      Pr('C13', 3, 'Où avez-vous trouvé ça ? … Je n’ai jamais pu la jeter.', { contradiction: true, sets: ['denis_volet'], mood: 25 })
    ],
    tooEarly: '« J’ai du travail. »',
    default: '« Je ne sais pas. »'
  },
  theo: {
    mood: 40, intro: 'Théo Lambrecht vous reçoit dans sa chambre, assis par terre, le dos contre le radiateur. Il n’a pas dormi. « C’est moi qui l’ai tué, n’est-ce pas ? Tout le monde le dit. »',
    nodes: [
      N('t1', 1, 'Pourquoi avoir attendu 23 h 50 pour donner l’alerte ?', 'Adrien n’avait pas donné d’heure de retour. Je pensais qu’il prenait son temps.'),
      N('t2', 1, 'Votre pince ?', 'Je l’ai rendue à 17 h. Denis était là, il m’a vu la ranger.', 5),
      N('t3', 1, 'Vous étiez en conflit avec Adrien Vasselin ?', 'Il refusait de signer mon rapport. Il avait raison, il était mauvais. J’étais en train de le refaire.', 10)
    ],
    presents: [
      Pr('A14', 1, 'Oui… C’était écrit : 23 h 10. Je me suis endormi. J’ai entendu sa voix à 22 h 40, je me suis dit que tout allait bien, et je me suis endormi. Si je l’avais cherché tout de suite…', { contradiction: true, requiresAsked: 't1', sets: ['theo_endormi'], confession: 'partielle' }),
      Pr('A12', 1, 'Vous voyez ! 17 h 05. Je ne l’ai pas oubliée dehors.', { sets: ['theo_pince'] }),
      Pr('A07', 1, 'Je lui ai répondu, et il n’a rien dit. D’habitude, il faisait toujours une blague.', { sets: ['theo_silence'] }),
      Pr('B04', 2, 'J’étais au projecteur. Il chauffait, je ne pouvais pas le quitter.', { sets: ['theo_photos'] })
    ],
    tooEarly: '« Je ne comprends pas. »',
    default: '« Je ne sais pas. »'
  },
  marianne: {
    mood: 30, intro: 'Le Dr Oster vous reçoit à l’infirmerie. Derrière elle, l’armoire à pharmacie est fermée par deux cadenas.',
    nodes: [
      N('m1', 1, 'Votre registre de pharmacie est-il à jour ?', 'Bien sûr. Chaque boîte est notée. Pourquoi cette question ?'),
      N('m2', 1, 'Comment avez-vous estimé l’heure de la mort ?', 'Par le message de 22 h 40. Un corps gelé ne dit presque rien. J’ai fait confiance à la radio.', 10),
      N('m3', 2, 'Que se passait-il à l’infirmerie à 21 h 34 ?', 'Awa criait, le radiateur était mort, et Denis me dictait quelle vanne tourner. Une soirée normale.', 5, { requires: { flags: ['z:heure'] } })
    ],
    presents: [
      Pr('B06', 2, 'D’accord. Il n’est pas à jour. Je donne des somnifères à la moitié de la station, et j’en prends aussi. Adrien le savait. Il m’avait laissé un mois pour tout écrire. Un mois : il était juste.', { contradiction: true, requiresAsked: 'm1', sets: ['marianne_registre'], confession: 'partielle' }),
      Pr('B11', 2, 'Presque quatre minutes, oui. Denis n’a pas lâché le téléphone.', { sets: ['marianne_appel'] }),
      Pr('C09', 3, 'J’ai écrit ce que j’ai vu. Le feu fait des cloques. Le froid arrache.', { sets: ['marianne_doigts'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je n’ai rien à ajouter. »'
  },
  lorenzo: {
    mood: 30, intro: 'Lorenzo Bassani vous reçoit à l’observatoire, en combinaison, au milieu d’écrans noirs. Un voile de givre couvre encore le miroir du télescope.',
    nodes: [
      N('l1', 1, 'Où étiez-vous lundi soir ?', 'Ici, à l’observatoire, dès 21 h. Seul. C’est le principe du métier.'),
      N('l2', 1, 'Que pensiez-vous d’Adrien Vasselin ?', 'Il m’a coupé trois radiateurs. Mais c’était le seul à me demander des nouvelles de mes étoiles.', 10)
    ],
    presents: [
      Pr('B04', 2, 'L’appareil photo. Je l’avais oublié. Oui, je suis resté manger devant le film jusqu’à 21 h 45. Mon miroir a givré pendant ce temps : six mois de préparation perdus. Ne le dites pas à mon équipe.', { contradiction: true, requiresAsked: 'l1', sets: ['lorenzo_photos'], confession: 'partielle' }),
      Pr('A08', 1, 'De la brume, oui. On ne voyait pas ses propres bottes. Aucune lampe à plus de quarante mètres.', { sets: ['lorenzo_brume'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  etienne: {
    mood: 30, intro: 'Étienne Farel vous reçoit dans son bureau. Le téléphone satellite clignote. Une bouteille a laissé un rond sur le bois de la table.',
    nodes: [
      N('e1', 1, 'De quoi parliez-vous au téléphone, pendant le film ?', 'De la météo, et du prochain avion. Le travail habituel.'),
      N('e2', 1, 'Pourquoi avoir consigné Théo Lambrecht ?', 'Sa pince, son fil, sa veille. Que vouliez-vous que je pense ?', 10)
    ],
    presents: [
      Pr('C08', 3, 'L’institut m’a annoncé qu’Adrien prendrait ma place en août. Vingt-cinq ans de pôles, et on me l’apprend entre deux parasites. J’ai raccroché à 21 h 46, je suis redescendu, et j’ai souri. Voilà.', { contradiction: true, requiresAsked: 'e1', sets: ['etienne_poste'], confession: 'partielle' }),
      Pr('A09', 1, 'Vous savez convertir les heures, c’est bien. Oui, 21 h 22. J’étais assis ici.', { sets: ['etienne_appel'] }),
      Pr('A03', 1, 'Des traces de patins… Je les ai photographiées sans comprendre. Personne n’avait sorti de traîneau.', { sets: ['etienne_traces'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je n’ai rien à déclarer de plus. »'
  },
  awa: {
    mood: 25, intro: 'Awa Sarr vous reçoit dans sa cuisine, une main bandée, l’autre dans la pâte. Il y a du café pour vous.',
    nodes: [
      N('a1', 1, 'Votre soirée ?', 'L’omelette, la flamme, ma main. Marianne m’a soignée de 21 h 25 à 21 h 50. J’ai manqué la moitié du film.'),
      N('a2', 1, 'Vous lui en vouliez, à Adrien Vasselin ?', 'Mon père est mort en mars. Il restait une place dans le dernier avion. Il a dit non. Mais on ne tue pas un homme avec qui on partage le pain.', 10)
    ],
    presents: [
      Pr('B05', 2, 'Personne d’autre n’a touché ce plat, je vous le répète. Il est encore par terre.', { sets: ['awa_plat'] }),
      Pr('C09', 3, 'Judith, brûlée par mon plat ? Elle n’est jamais entrée dans ma cuisine ce soir-là.', { sets: ['awa_judith'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  }
};

const SUS = [['judith', 'Judith Armand'], ['denis', 'Denis Cazaux'], ['theo', 'Théo Lambrecht'], ['marianne', 'Marianne Oster'], ['lorenzo', 'Lorenzo Bassani'], ['etienne', 'Étienne Farel'], ['awa', 'Awa Sarr']];
export const accusation = {
  intro: 'Mardi, 17 h passées. La capitaine Nora Stern attend votre conclusion au bout du satellite. À 18 h, la liaison se coupe pour onze jours, et personne ne viendra avant la mi-août. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Adrien Vasselin ?', points: 30, choices: SUS, answer: 'judith' },
    { id: 'complice', text: 'Qui a aidé {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'judith')], answer: 'denis' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['froid', 'De froid, perdu dans la brume'], ['chute', 'D’une chute sur la glace'], ['carotte', 'Frappé à la tête avec une carotte de glace'], ['pince', 'Frappé avec la pince de Théo Lambrecht']], answer: 'carotte' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['mat8', 'Dehors, au mât n° 8 du fil de vie'], ['zephyr', 'À l’abri Zéphyr'], ['carotheque', 'À la carothèque, sous la neige'], ['garage', 'Au garage-atelier']], answer: 'carotheque' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t2116', '21 h 16'], ['t2134', '21 h 34'], ['t2152', '21 h 52'], ['t2220', '22 h 20'], ['t2240', '22 h 40']], answer: 't2134' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['fraude', 'Parce qu’il allait révéler que la glace avait fondu et que les résultats étaient inventés'], ['poste', 'Pour prendre ou garder un poste'], ['somniferes', 'Pour cacher un trafic de somnifères'], ['pere', 'Pour venger un refus de rapatriement'], ['telescope', 'À cause du chauffage d’un télescope']], answer: 'fraude' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['suicide', 'On a fait croire qu’il était sorti pour en finir'], ['accident', 'On a porté le corps au mât n° 8, décroché le fil avec la pince de Théo Lambrecht, inventé une sortie à 22 h 20 et rejoué un vieux message radio'], ['incendie', 'On a saboté la centrale électrique'], ['carottes', 'On a volé des carottes de glace pour faire croire à un cambriolage']], answer: 'accident' }
  ]
};

export const solution = {
  summary: 'Judith Armand, glaciologue, a tué Adrien Vasselin le lundi 21 juin 2027 à 21 h 34, à la carothèque de la station Orsel, en le frappant à la tête avec une carotte de glace. En avril, neuf sections de la précieuse carotte OR-7 avaient fondu, à cause d’un volet mal refermé par Denis Cazaux. Elle les avait remplacées par de la glace sans valeur et avait inventé ses résultats. Vasselin venait de le découvrir et allait le révéler le lendemain à 10 h. Prévenu par téléphone à 21 h 43, Denis Cazaux a sorti le corps sur un traîneau, l’a laissé près du mât n° 8, a décroché le fil de vie et y a déposé la pince de Théo Lambrecht. Judith Armand a écrit une fausse sortie à 22 h 20, et Cazaux a rejoué à 22 h 40 un message radio de la semaine précédente, pour faire croire à un accident.',
  how: 'Un coup unique, par-derrière, avec une section de carotte de glace : un cylindre lisse de 10 cm de diamètre et de 7,2 kg (B01, B08), remis ensuite sur son étagère, où il ne pouvait pas fondre.',
  why: 'Les sections 812 à 820 d’OR-7 ont fondu le 9 avril (C13). Judith Armand les a remplacées par des sections du vieux forage OR-3 (C07, C02) et a publié de faux résultats, qui ont rapporté 2 400 000 € (C01). Vasselin allait tout révéler le mardi à 10 h (B13, C04).',
  when: '21 h 34 : la montre, arrachée par le choc, s’est figée à 21:52 dans un air à −54 °C, après 18 minutes (A05). L’enregistreur de la carothèque note l’entrée de Judith Armand à 21 h 28 et sa sortie à 21 h 39, heure de la station (B02).',
  staging: 'Le corps sort par la rampe à 22 h 02 (B02), sur un traîneau (A03, B09). Il est laissé au mât n° 8. Cazaux décroche le mousqueton, alors que tout est déjà givré (A03, A08), et dépose la pince de Théo, rendue l’après-midi (A12). Il est de retour à la centrale à 22 h 34 (B03). Judith Armand écrit la sortie de 22 h 20 au registre (A14, C11, B04). À 22 h 40, Cazaux rejoue le message du 14 juin (A07, A08, C12, C06), puis prévient sa complice (C03).',
  twist: 'Dehors, le froid efface tout. Mais la montre avait noté deux nombres avant de se figer, et le second, −54 °C, ne pouvait venir que d’un seul endroit : la cave où dormait la plus vieille glace du monde. L’arme y était toujours, intacte, et ses bulles prouvaient à elles seules la fraude.',
  chain: [
    'Le message de 22 h 40 décrit le temps du 14 juin, pas celui du 21 (A07, A08, A14) : c’est un vieil enregistrement.',
    'Le mousqueton décroché n’a pas de givre (A03) : il a été ouvert après 19 h (A08). La pince de Théo était rangée à 17 h 05 (A12). Le fil a été décroché exprès.',
    'La montre s’est figée à 21:52, à −54 °C, dix-huit minutes après avoir quitté le bras (A05) : le coup tombe à 21 h 34.',
    'Dehors, il fait −68 °C (A08). Seule la carothèque est à −54 °C (B02). Vasselin était mort avant d’être exposé au grand froid, et son corps a été déplacé (B01).',
    'L’arme est un cylindre de 10 cm : une carotte de glace (B01, B08).',
    'Judith Armand disparaît des photos de 21:26 à 21:42 (B04), a la clé (A06), et a laissé sa peau sur le loquet gelé (fouille à la lampe, ADN express, C05, C09).',
    'Denis Cazaux, au téléphone à 21 h 34 (B11, B06), est absent de la centrale jusqu’à 22 h 34 (B03) : le temps exact du trajet avec le corps (B02, A04). Il rejoue le message depuis le garage (C12, C06).',
    'Le mobile : la glace fondue (C13), remplacée (C07, C02, B12), les faux résultats (C01) et la révélation prévue le lendemain (B13, C04).'
  ],
  eliminations: [
    { suspect: 'denis', pieces: ['B11', 'B06', 'A04'], reason: 'Il n’a pas frappé : de 21:33:10 à 21:37:00, il est au téléphone fixe de la centrale avec le Dr Oster, à 4 minutes de la carothèque. Mais il a déplacé le corps et rejoué le message : il est le complice.' },
    { suspect: 'theo', pieces: ['B04', 'A06'], reason: 'Photographié au projecteur à 21:26, 21:34 et 21:42 ; il n’a pas la clé de la carothèque.' },
    { suspect: 'marianne', pieces: ['B11', 'B05'], reason: 'À l’infirmerie avec Awa Sarr, et au téléphone avec la centrale à 21 h 34.' },
    { suspect: 'lorenzo', pieces: ['B04'], reason: 'Photographié dans la salle commune à 21:26, 21:34 et 21:42, une assiette à la main.' },
    { suspect: 'etienne', pieces: ['A09', 'A08'], reason: 'Au téléphone satellite, dans son bureau, de 13:22 à 13:46 TU, soit de 21:22 à 21:46 à la station.' },
    { suspect: 'awa', pieces: ['B06', 'B11'], reason: 'Soignée à l’infirmerie de 21 h 25 à 21 h 50 ; la centrale l’entend crier.' }
  ],
  redHerrings: [
    { what: 'La pince de Théo Lambrecht au pied du mât (A01).', resolution: 'Elle était rangée au garage à 17 h 05, dans une armoire dont Denis Cazaux a la clé (A12).' },
    { what: 'La voix de Vasselin à 22 h 40 (A07).', resolution: 'Un enregistrement du 14 juin : le vent et la visibilité ne sont pas ceux du 21 (A08, C06).' },
    { what: 'L’astronome qui n’a pas signé le registre et ment sur sa soirée (B07).', resolution: 'Il mangeait devant le film (B04) ; il a honte d’avoir laissé givrer son télescope.' },
    { what: 'Le chef de station qui cache le sujet de son appel (C08).', resolution: 'Il venait d’apprendre qu’il perdait son poste ; mais il était bien au téléphone (A09).' },
    { what: 'Les somnifères du Dr Oster (B06).', resolution: 'Une faute, sans rapport avec le crime ; elle soignait Awa Sarr à 21 h 34 (B11).' },
    { what: 'La lampe vue à 22 h 20 par Denis Cazaux (A13).', resolution: 'Un mensonge : la frontale de Vasselin était éteinte dans sa poche (A01).' }
  ],
  epilogue: [
    'À 18 h, la liaison s’est coupée. Judith Armand et Denis Cazaux ont été enfermés dans deux chambres, chacune à un bout du couloir. Il restait sept semaines à vivre avec eux, sous le même toit. Awa Sarr a continué de leur porter à manger, sans un mot.',
    'Théo Lambrecht a repris la veille radio dès le premier soir. Il a retrouvé dans le bureau d’Adrien Vasselin son rapport de stage, déjà signé, avec trois mots au crayon : « Beaucoup mieux. Bravo. »',
    'Le 10 août, à midi, un trait orange est apparu à l’horizon. Tout le monde est sorti le regarder. Quelqu’un avait posé la loupe d’Adrien sur le mât n° 8. Six jours plus tard, le premier avion s’est posé.'
  ]
};

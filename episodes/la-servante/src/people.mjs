// La Servante — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  arbogast: {
    mood: 35, intro: 'Gilles Arbogast vous reçoit dans le salon de l’hôtel du Lion d’Or, écharpe de soie, mains qui tremblent un peu. « Je n’arrive pas à y croire. »',
    nodes: [
      N('g1', 1, 'Racontez-moi votre soirée après le discours.', 'Le foyer, les invités, les félicitations. Je suis resté jusqu’à minuit et quart. Je n’ai pas parlé à Bertrand après son discours : tout le monde se l’arrachait. Ensuite Le Cénacle avec Raphaël, et l’hôtel vers 1 h 15.'),
      N('g2', 1, 'Comment avez-vous écrit « Le Roi d’hiver » ?', 'En deux hivers, ici, à Valmaure. Un roi qui refuse de voir venir le printemps… C’est une pièce sur la vieillesse, je suppose.', 5),
      N('g3', 1, 'Que voulait-il dire par « ce texte a une histoire » ?', 'Bertrand adorait les mystères. Il voulait faire parler de la pièce avant Paris. C’était un homme de théâtre, vous comprenez.', 10),
      N('g4', 2, 'Vous étiez secrétaire de la troupe en 1987.', 'J’avais vingt-quatre ans. Je tapais les contrats, je rangeais les papiers. Ce printemps-là, nous avons tous tout perdu.', 10, { requires: { seen: ['B10'] } }),
      N('g5', 2, 'Qu’avez-vous fait entre 23 h 31 et 0 h 31 ?', 'Mon écharpe, en loge 2. Puis la régie, avec Raphaël. Nous avons parlé de Paris. Je vous l’ai dit.', 10, { requires: { flags: ['arbogast_porte'] } }),
      N('g6', 3, 'Il est temps de dire la vérité sur la galerie de chargement.', 'Simon écrivait la nuit, sur des cahiers d’écolier. Quand le théâtre a brûlé, ses cahiers étaient dans mon bureau. Je les ai gardés. Trente-sept ans, je les ai relus chaque hiver. Quand je les ai déposés, il n’y avait plus personne pour se souvenir… sauf ce vieux souffleur. Samedi, Bertrand m’attendait sur la galerie. Il a dit « lundi, onze heures », et il m’a tourné le dos. Il y avait une gueuse sur le râtelier. Je ne me souviens pas de l’avoir prise. J’ai appelé Raphaël. C’est lui qui a pensé à la porteuse, à la trappe, à la bougie. Moi, je voulais seulement que rien de tout ça ne soit arrivé.', -30, { requires: { flags: ['arbogast_hotel', 'arbogast_arme', 'arbogast_mobile'] }, sets: ['arbogast_confession'] })
    ],
    presents: [
      Pr('A14', 1, '… Oui, je l’ai appelé à 23 h 24. Pour le féliciter, une minute. Il m’a dit qu’il montait saluer sa poutre. Je n’ai pas pensé que ça comptait.', { contradiction: true, sets: ['arbogast_appel'], confession: 'partielle' }),
      Pr('A06', 2, 'Le code 09 à 23 h 31… C’était moi. J’avais oublié mon écharpe en loge 2. Je ne suis pas monté, je vous le jure.', { contradiction: true, requiresFlags: ['arbogast_appel'], sets: ['arbogast_porte'], confession: 'partielle' }),
      Pr('B10', 2, '« Simon Vidal, 29 ans. » Simon était mon ami. Je ne vois pas le rapport avec Bertrand.', { mood: 15 }),
      Pr('B11', 2, '« Celui dont le nom est sur l’affiche »… Bertrand perdait la tête. Le texte est à moi.', { mood: 15 }),
      Pr('C04', 3, '2 h 20… Raphaël et moi avons marché, parlé. J’étais bouleversé par la soirée. La poussière ? Un théâtre est plein de poussière.', { contradiction: true, sets: ['arbogast_hotel'] }),
      Pr('C07', 3, 'Mon manteau… sur cette gueuse ? N’importe qui porte du cachemire bleu marine. … (Il ne finit pas sa phrase.)', { contradiction: true, sets: ['arbogast_arme'], mood: 20 }),
      Pr('C02', 3, 'Des fibres bleu marine ? Il y avait cent personnes en manteau ce soir-là.', { contradiction: true, sets: ['arbogast_arme'] }),
      Pr('C03', 3, 'Bertrand voulait me détruire pour un mort ! Simon n’aurait jamais fini cette pièce sans moi. Je l’ai tapée, recopiée, corrigée…', { contradiction: true, sets: ['arbogast_mobile'], mood: 20 }),
      Pr('C14', 3, 'Le programme de 1987. Corvin a tout gardé, évidemment. Ça ne prouve rien.', { contradiction: true, sets: ['arbogast_mobile'] }),
      Pr('C05', 3, 'J’ai appelé Raphaël à 23 h 44 pour savoir où il était. Je cherchais quelqu’un pour boire un verre.', { contradiction: true, sets: ['arbogast_duroc'] })
    ],
    tooEarly: 'Gilles Arbogast hausse les sourcils. « Je ne vois pas ce que vous voulez dire. »',
    default: '« Je ne sais rien de cela. »'
  },
  duroc: {
    mood: 40, intro: 'Raphaël Duroc, bonnet noir, mains marquées de graisse, vous reçoit en régie. Il ne s’assoit pas.',
    nodes: [
      N('r1', 2, 'Racontez votre nuit.', 'En régie jusqu’à minuit et demi : j’enregistrais la console. Gilles est passé vers minuit. J’ai crié « Je ferme ! », personne n’a répondu. Alarme, coupure générale, sortie à 0 h 31. Le Cénacle jusqu’à 1 h, puis chez moi à 1 h 10. Je ne suis pas revenu.'),
      N('r2', 2, 'Qui a les clés de la porte du quai ?', 'Bertrand et moi. Ma clé ne quitte jamais mon trousseau.'),
      N('r3', 2, 'Pourquoi la servante était-elle éteinte ?', 'Elle est sur le circuit de sécurité. Quand je coupe le général, elle reste allumée. Quelqu’un l’a débranchée à la main. Au théâtre, ça ne se fait pas.', 5),
      N('r4', 3, 'Il est temps de parler de la porteuse 14.', 'À 23 h 44, Gilles m’appelle. Il pleure. Je monte : Bertrand est étendu sur la galerie. J’aurais dû appeler les secours. J’ai pensé à Paris, à la banque, à ma fille. Gilles disait que personne ne saurait jamais. On est sortis se montrer au Cénacle, on est revenus par le quai avec ma clé. Six gueuses dans la cage de la 14, la sangle, Gilles en haut, moi en bas à la corde. La trappe, la servante, la bougie : c’est moi. Pour que tout le monde croie à un accident. À une négligence de Malo.', -30, { requires: { flags: ['duroc_tel', 'duroc_bar'] }, sets: ['duroc_confession'] })
    ],
    presents: [
      Pr('B06', 2, 'Un grincement ? Le théâtre grince de partout, la nuit.', { mood: 10 }),
      Pr('A15', 2, 'Deux clés, oui. Celle de Bertrand était sur lui, la mienne sur moi. Et alors ?', { mood: 10 }),
      Pr('C05', 3, 'La picocellule… D’accord. Je suis revenu chercher mon portefeuille. Je n’ai vu personne.', { contradiction: true, sets: ['duroc_tel'] }),
      Pr('C15', 3, 'On est partis vers le théâtre, oui. Gilles voulait revoir le décor une dernière fois.', { contradiction: true, sets: ['duroc_bar'] }),
      Pr('C06', 3, 'De la graisse sur ma clé ? Je suis régisseur. J’ai de la graisse partout.', { contradiction: true, sets: ['duroc_cle'] }),
      Pr('C03', 3, 'Oui, Gilles m’avait obtenu Paris. Dix-huit mois de contrat. Vous savez ce que c’est, à mon âge, avec des dettes ?', { sets: ['duroc_paris'], mood: 15 })
    ],
    tooEarly: 'Raphaël Duroc croise les bras. « Je ne vois pas. »',
    default: '« Ça ne me dit rien. »'
  },
  claire: {
    mood: 40, intro: 'Claire Lescure, manteau gris, yeux secs. Elle répond vite, trop vite.',
    nodes: [
      N('c1', 1, 'Racontez-moi votre soirée.', 'J’ai écouté son discours, je suis partie vers 23 h 30 et je suis rentrée directement à la villa. Je n’ai plus eu aucune nouvelle de lui après le discours. Ni appel, ni message.'),
      N('c2', 1, 'Comment allait votre couple ?', 'Mal. Il avait demandé le divorce au printemps. Nous vivions chacun de notre côté.', 5),
      N('c3', 1, 'Avait-il des ennemis ?', 'Bertrand avait des admirateurs et des débiteurs. Ces derniers jours, il parlait de « rendre à quelqu’un ce qui lui appartient ». Je n’ai pas cherché à comprendre.'),
      N('c4', 3, 'Où avez-vous passé la nuit ?', 'Rue des Tanneurs. Chez Stéphane. Depuis deux ans. Bertrand le savait ; il voulait s’en servir pour le divorce.', -10, { requires: { flags: ['claire_taxi'] } })
    ],
    presents: [
      Pr('A14', 1, '« Fais attention à toi là-haut. » Oui, je lui ai répondu. Je ne voulais pas dire où j’étais à ce moment-là. Et ce n’était pas chez ma sœur.', { contradiction: true, sets: ['claire_sms'], confession: 'partielle' }),
      Pr('C09', 3, 'Le taxi. Oui. 23 h 33. Rue des Tanneurs.', { contradiction: true, sets: ['claire_taxi'], confession: 'partielle' }),
      Pr('B16', 2, 'La révocation de Stéphane ? Bertrand se vengeait comme il pouvait.', { mood: 10 })
    ],
    tooEarly: 'Claire Lescure détourne le regard. « Je n’ai rien à ajouter. »',
    default: '« Je ne sais pas ce que c’est. »'
  },
  ines: {
    mood: 45, intro: 'Inès Varenne, encore maquillée de la veille, enroulée dans un châle.',
    nodes: [
      N('i1', 1, 'Votre nuit ?', 'Je suis partie à 23 h 15 avec Malo, on est allés au Moderne. Je ne suis jamais revenue au théâtre.'),
      N('i2', 1, 'Et Paris ?', 'On m’a remplacée pour la reprise. Je l’ai appris par mon agent, jeudi. Ça fait partie du métier, paraît-il.', 10),
      N('i3', 2, 'Cette lettre glissée sous sa porte ?', 'Je l’avais écrite avant le spectacle. Je suis revenue la glisser sous sa porte. C’est tout. Je ne l’ai même pas vu.', 0, { requires: { seen: ['B14'] } })
    ],
    presents: [
      Pr('A06', 1, 'Le code 04… D’accord. Je suis revenue deux minutes, à 23 h 22. J’avais une lettre à déposer sous sa porte. Je ne l’ai pas vu. Je suis ressortie aussitôt.', { contradiction: true, sets: ['ines_retour'], confession: 'partielle' }),
      Pr('B14', 2, '« Vous finirez seul sur votre scène vide. » Je ne pensais pas… Je ne pensais pas que ce serait vrai.', { mood: 0 }),
      Pr('C10', 3, 'Le direct. Oui. Je chantais à 23 h 41, si c’est ce que vous voulez savoir.', { mood: -10 })
    ],
    tooEarly: 'Inès Varenne resserre son châle. « Laissez-moi tranquille. »',
    default: '« Je ne vois pas le rapport. »'
  },
  malo: {
    mood: 45, intro: 'Malo Guérin, sweat noir de la Licorne, gants de cintrier passés à la ceinture.',
    nodes: [
      N('m1', 1, 'Votre nuit ?', 'Contrôle d’après-spectacle à 23 h, j’ai signé. Sorti avec Inès vers 23 h 15 ; elle est repartie chercher quelque chose, je l’ai attendue cinq minutes. Puis le Moderne jusqu’à la fermeture, à 2 h.'),
      N('m2', 1, 'La trappe 3 ?', 'Verrouillée à 23 h, par moi, avec la clé carrée. Il n’y en a que deux : la mienne et le double au tableau de régie.'),
      N('m3', 1, 'Vos rapports avec M. Lescure ?', 'Jamais eu de problème. Un patron exigeant, c’est tout.', 5),
      N('m4', 2, 'Que signifie la feuille de charge de la 14 ?', '22 gueuses pour équilibrer le rideau de neige. Si on accroche quelque chose de plus à la porteuse, il faut ajouter le même poids dans la cage. Sinon, la porteuse tombe.', 0, { requires: { seen: ['B04'] } })
    ],
    presents: [
      Pr('B13', 2, '… L’avertissement. Oui. La 14 est descendue toute seule pendant une répétition. Le frein est usé, ce n’était pas ma faute. J’ai eu peur que vous pensiez que je lui en voulais.', { contradiction: true, sets: ['malo_avert'], confession: 'partielle' }),
      Pr('B03', 2, 'Vingt-huit gueuses dans la cage ? J’en ai laissé vingt-deux, je le jure… Bon. À 23 h, je n’ai pas recompté le stock. J’ai signé et je suis parti.', { mood: 10 }),
      Pr('C10', 3, 'La carte à 1 h 47, oui. On a fermé le Moderne.', { mood: -10 })
    ],
    tooEarly: 'Malo Guérin hausse les épaules. « Connais pas. »',
    default: '« Aucune idée. »'
  },
  kerboul: {
    mood: 40, intro: 'Stéphane Kerboul, costume trois-pièces, vous reçoit dans son appartement de la rue des Tanneurs.',
    nodes: [
      N('k1', 2, 'Votre soirée ?', 'La réception jusqu’à 0 h 15, puis je suis rentré seul chez moi, 12, rue des Tanneurs. Mme Lescure ? Je ne la connais que comme l’épouse du directeur.'),
      N('k2', 2, 'Le conseil de lundi ?', 'Bertrand voulait ma tête. Il l’aurait peut-être eue. Ça ne fait pas de moi un assassin.', 10, { requires: { seen: ['B16'] } })
    ],
    presents: [
      Pr('C09', 3, 'Le taxi… Oui. Claire m’attendait chez moi. Nous nous voyons depuis deux ans.', { contradiction: true, sets: ['kerboul_claire'], confession: 'partielle' }),
      Pr('C11', 3, 'Elle vous l’a dit. Bon. Oui.', { contradiction: true, sets: ['kerboul_claire'] }),
      Pr('C08', 3, '23 h 40, 23 h 42 : j’étais au buffet avec Jean-Baptiste, devant trente témoins.', { mood: -10 })
    ],
    tooEarly: 'Stéphane Kerboul ajuste ses lunettes. « Je ne vois pas. »',
    default: '« Cela ne me concerne pas. »'
  },
  corvin: {
    mood: 30, intro: 'Jean-Baptiste Corvin, au fond de la salle des archives, une canne posée contre la table.',
    nodes: [
      N('j1', 2, 'Connaissiez-vous ce texte avant les répétitions ?', 'Je l’ai découvert aux premières répétitions, en septembre, comme tout le monde. Je n’ai rien à en dire.'),
      N('j2', 2, 'Vous étiez à la Licorne en 1987 ?', 'Souffleur de 1968 à 2004. J’étais là quand le feu a pris. J’ai fait sortir ceux que je pouvais.', 5),
      N('j3', 3, 'Pourquoi vous être tu trente-neuf ans ?', 'En 1987, je croyais le texte brûlé, et mon cahier ne servait plus qu’à me faire pleurer. En septembre, j’ai entendu les premières répliques… J’ai eu peur de Gilles. Puis j’ai eu honte. Alors j’ai tout donné à Bertrand.', -10, { requires: { flags: ['corvin_cahier'] } })
    ],
    presents: [
      Pr('C03', 3, '… Oui, c’est moi qui ai écrit à Bertrand. J’ai reconnu chaque réplique dès la première lecture. Mon cahier du souffleur de 1987 contient tout le texte.', { contradiction: true, sets: ['corvin_cahier'], confession: 'partielle' }),
      Pr('C14', 3, 'Le programme de 1987. Je l’ai gardé avec le cahier. « Drame en vers de Simon Vidal. »', { contradiction: true, sets: ['corvin_cahier'] }),
      Pr('B10', 2, 'Simon. Il avait vingt-neuf ans. Je le revois encore, avec ses cahiers d’écolier.', { mood: 10 }),
      Pr('C08', 3, '23 h 42… Je montrais ce programme à M. Kerboul. De toute façon, je ne monte plus l’escalier de fer depuis dix ans.', { mood: -10 })
    ],
    tooEarly: 'Jean-Baptiste Corvin secoue la tête. « Je suis un vieil homme, je ne sais plus. »',
    default: '« Ça ne me dit rien. »'
  },
  sorel: {
    mood: 40, intro: 'Mathilde Sorel vous reçoit à la mairie, entre deux rendez-vous de campagne.',
    nodes: [
      N('s1', 2, 'Votre soirée ?', 'Je suis restée à la réception jusqu’à minuit. La ville était l’invitante : c’était mon rôle.'),
      N('s2', 2, 'La parcelle du quai ?', 'Un dossier d’urbanisme. Le directeur avait un avis, la ville en a un autre.', 10, { requires: { seen: ['B16'] } })
    ],
    presents: [
      Pr('C08', 3, '23 h 26… Bon. Je suis partie tôt. On m’attendait à Montverne.', { contradiction: true, sets: ['sorel_depart'], confession: 'partielle' }),
      Pr('C09', 3, 'Le télépéage. Oui. J’avais rendez-vous avec le promoteur d’Immovalor. En pleine campagne, vous imaginez ce qu’on en dirait.', { contradiction: true, sets: ['sorel_depart'] })
    ],
    tooEarly: 'Mathilde Sorel consulte son agenda. « Je ne vois pas. »',
    default: '« Adressez-vous à mon cabinet. »'
  }
};

const SUS = [['arbogast', 'Gilles Arbogast'], ['duroc', 'Raphaël Duroc'], ['claire', 'Claire Lescure'], ['ines', 'Inès Varenne'], ['malo', 'Malo Guérin'], ['kerboul', 'Stéphane Kerboul'], ['corvin', 'Jean-Baptiste Corvin'], ['sorel', 'Mathilde Sorel']];
export const accusation = {
  intro: 'Mardi 24 novembre, 9 h. Au palais de justice de Montverne, le procureur vous attend. Le dossier sera transmis au juge d’instruction ce matin. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Bertrand Lescure ?', points: 30, choices: SUS, answer: 'arbogast' },
    { id: 'complice', text: 'Qui a aidé {qui} ensuite à maquiller le crime ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'arbogast')], answer: 'duroc' },
    { id: 'comment', text: 'Comment Bertrand Lescure est-il mort ?', points: 10, choices: [['chute', 'Une chute accidentelle par la trappe 3'], ['pousse', 'Poussé dans la trappe 3'], ['gueuse', 'Frappé à la tête, par-derrière, avec une gueuse de fonte'], ['gril', 'Poussé du gril'], ['etrangle', 'Étranglé avec une sangle']], answer: 'gueuse' },
    { id: 'ou', text: 'Où a-t-il été tué ?', points: 10, choices: [['dessous', 'Dans le dessous de scène, sous la trappe 3'], ['plateau', 'Sur le plateau'], ['galerie', 'Sur la galerie de chargement, côté jardin'], ['gril', 'Au gril, près de la poutre de 1872'], ['regie', 'En régie'], ['bureau', 'Dans son bureau']], answer: 'galerie' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t2305', '23 h 05'], ['t2324', '23 h 24'], ['t2341', '23 h 41'], ['t0029', '0 h 29'], ['t0135', '1 h 35'], ['t0150', '1 h 50']], answer: 't2341' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 15, choices: [['heritage', 'Pour l’héritage et la liaison de son épouse'], ['paris', 'Parce qu’il avait écarté une comédienne de la reprise parisienne'], ['licenciement', 'Pour échapper à un licenciement'], ['conseil', 'Pour éviter une révocation au conseil d’administration'], ['parcelle', 'Pour débloquer la vente de la parcelle du quai'], ['auteur', 'Pour l’empêcher de révéler qui a vraiment écrit « Le Roi d’hiver »']], answer: 'auteur' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 10, choices: [['chute', 'On a poussé le corps du haut de la galerie jusque dans le dessous'], ['porteuse', 'On a lesté la porteuse 14 de six gueuses pour descendre le corps, on l’a glissé par la trappe 3, débranché la servante et allumé une bougie'], ['incendie', 'On a tenté de mettre le feu au théâtre'], ['escalier', 'On a porté le corps par l’escalier de fer jusqu’au dessous']], answer: 'porteuse' }
  ]
};

export const solution = {
  summary: 'Gilles Arbogast, auteur du « Roi d’hiver », a tué Bertrand Lescure le samedi 21 novembre 2026 à 23 h 41, sur la galerie de chargement du Théâtre de la Licorne, d’un coup de gueuse de fonte porté par-derrière. Lescure savait que la pièce était l’œuvre de Simon Vidal, mort dans l’incendie de 1987, dont Arbogast, alors secrétaire de la troupe, avait gardé les cahiers. Il allait le révéler le lundi 23 à 11 h. Arbogast a appelé Raphaël Duroc, le régisseur, à qui il avait obtenu la reprise parisienne. Après s’être montrés au Cénacle, ils sont revenus à 1 h 35 par la porte du quai avec la clé de Duroc, ont descendu le corps par la porteuse 14 lestée de six gueuses, l’ont glissé par la trappe 3, ont débranché la servante et allumé une bougie à 1 h 50 pour faire croire à une chute dans le noir.',
  how: 'Un seul coup de gueuse (13,5 kg, face de 12 × 7 cm) à l’arrière du crâne, porté par-derrière, de haut en bas (B01, C02). Aucune lésion de chute.',
  why: 'Empêcher Bertrand Lescure de rendre « Le Roi d’hiver » à Simon Vidal : la déclaration de paternité était programmée pour le lundi 23 à 8 h (C03), avec le cahier du souffleur de Jean-Baptiste Corvin comme preuve (C12, C13, C14). Arbogast y perdait son nom, ses droits, Paris et un prix.',
  when: '23 h 41 min 07 s : timecode 04:11:07 de la piste HF 4, lancée à 19 h 30 pile (B05, B06).',
  staging: 'Coupure générale à 0 h 29 ; sortie à 0 h 31 ; alibi au Cénacle de 0 h 41 à 1 h ; retour à 1 h 35 par la porte du quai (grincement, clé de Duroc) ; six gueuses (81 kg, le poids de la victime) dans la cage de la porteuse 14 ; descente du corps de 1 h 40 à 1 h 48 (altimètre du téléphone : de +5 à 0 sans un pas) ; trappe 3 ouverte avec le double de la clé carrée ; corps glissé à 1 h 49 ; servante débranchée et essuyée ; bougie neuve allumée à 1 h 50 avec une allumette du Cénacle ; arme jetée dans la benne, roulée dans le manteau du Roi. Une négligence du machiniste devait tout expliquer.',
  twist: 'Personne ne savait que l’ingénieure du son laissait tourner son enregistreur la nuit des premières, ni que Bertrand Lescure portait encore son émetteur HF. La piste 4 a tout entendu : le coup, la coupure, la porte du quai, « la 14 », l’allumette.',
  chain: [
    'Le sang a coulé ailleurs (A01, A02) : le corps a été déplacé.',
    'La bougie neuve de 30 cm, réduite à 12,5 cm à 6 h 50, a été allumée à 1 h 50 (A01, A07, A08), par quelqu’un d’autre que la victime, sans allumettes (A05), avec une allumette du Cénacle (B15, C01).',
    'L’autopsie exclut la chute et décrit un coup d’objet lourd de 12 × 7 cm, la taille d’une gueuse (B01, B04).',
    'Les traces de la veste viennent de la galerie de chargement (B02), où le luminol révèle le sang (B03).',
    'La piste HF 4 date le coup à 23 h 41 (B05, B06).',
    'Six gueuses ajoutées à la porteuse 14 : 81 kg, le poids de la victime (B01, B03, B04) ; la porteuse 14 descend juste au-dessus de la trappe 3 (B12) ; la septième manquante est l’arme (C01, C02).',
    'Le retour de 1 h 35 s’est fait par la porte du quai (A06, A10, B06, B09) : il fallait une clé ; celle de la victime était sur son corps (A05, C06), l’autre est celle de Duroc, graissée (A15, C06, C07).',
    'Le véritable auteur est Simon Vidal (B10, B11, C14) ; la déclaration de lundi le révélait (C03).',
    'Arbogast a quitté le foyer à 23 h 18 (C08), appelé la victime à 23 h 24, est entré à 23 h 31 (A06, B08), a appelé Duroc à 23 h 44 depuis le théâtre (C05). Son manteau a touché l’arme (C02, C07). Il rentre à 2 h 20 (C04).',
    'Les deux alibis de fin de nuit sont faux (B07, B08, C04, C05, C15).'
  ],
  eliminations: [
    { suspect: 'duroc', pieces: ['B09', 'A04'], reason: 'Il n’a pas porté le coup : il enregistre la console en régie à 23 h 40 et à 23 h 43, et il faut 4 min pour rejoindre la galerie. Mais il est le complice.' },
    { suspect: 'claire', pieces: ['C09', 'C11'], reason: 'Dans un taxi entre le théâtre (23 h 33) et la rue des Tanneurs (23 h 45) à l’heure du coup.' },
    { suspect: 'ines', pieces: ['C10', 'C16'], reason: 'Au Moderne, dans le direct vidéo de 23 h 32 à 23 h 58.' },
    { suspect: 'malo', pieces: ['C10', 'C16'], reason: 'Au Moderne dans le direct de 23 h 32 à 23 h 58, et paie par carte à 1 h 47, pendant la descente du corps.' },
    { suspect: 'kerboul', pieces: ['C08', 'A04'], reason: 'Photographié au foyer à 23 h 40 et 23 h 42 ; la galerie est à 5 min.' },
    { suspect: 'corvin', pieces: ['C08', 'A04'], reason: 'Photographié au foyer à 23 h 40 et 23 h 42 ; il ne monte plus l’escalier de fer.' },
    { suspect: 'sorel', pieces: ['C09', 'A04'], reason: 'Partie à 23 h 26, elle passe le péage de Montverne-Nord à 23 h 58 : de la galerie à 23 h 41, elle n’aurait pas pu y être avant 0 h 14.' }
  ],
  redHerrings: ['L’avertissement de Malo (B13) et la trappe « mal fermée » : une négligence fabriquée.', 'La lettre d’Inès (B14).', 'Le conseil d’administration (B16) : mobiles de Kerboul et de Mme Sorel.', 'La liaison de Claire et le divorce (A09, C11).'],
  epilogue: [
    'Gilles Arbogast est mis en examen pour meurtre, Raphaël Duroc pour modification de scène de crime et recel de cadavre.',
    'La Maison des auteurs de théâtre a suspendu les droits du « Roi d’hiver ». La pièce sera rejouée au printemps, sous le nom de Simon Vidal, en présence de sa sœur.',
    'Chaque nuit, désormais, Jean-Baptiste Corvin vient vérifier lui-même que la servante est allumée.'
  ]
};

// La Dame du pont huit — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  nilo: {
    mood: 40, intro: 'Nilo Sarmento est assis par terre, à l’office, entre deux piles de draps. Il plie une serviette. On dirait un cygne, puis on dirait une serviette. Il recommence.',
    nodes: [
      N('n1', 1, 'Racontez-nous 5 h 30.', 'J’ai frappé deux fois. Elle répond toujours « Entrez, mon petit, je suis décente ». Là, rien. J’ai posé le thé. J’ai pensé : elle dort bien. Et puis j’ai vu qu’elle avait son gilet. Elle ne dort jamais avec son gilet.'),
      N('n2', 1, 'Vous étiez vraiment à l’office, toute la soirée ?', 'Oui. Non. Oui. … Je suis très mauvais à cela. Demandez-moi autre chose, s’il vous plaît.', 10),
      N('n3', 1, 'Qui avait préparé cette surprise ?', 'Tout le monde. Le réfectoire, dimanche, 9 h. Il y a un gâteau. Il est encore dans la chambre froide. Il y a son prénom dessus. Personne n’ose le sortir, et personne n’ose le manger.', -5),
      N('n4', 2, 'On a tendu un piège à Désiré. Ce n’est pas vous.', 'Non. Si j’avais voulu qu’on la croie endormie, je n’avais qu’à le dire. On me croit toujours, pour ces choses-là. [Il s’arrête de plier.] Vous me croyez ?', -10, { requires: { flags: ['z:cabine'] }, sets: ['nilo_sait'] })
    ],
    presents: [
      Pr('A08', 1, 'Son guide. C’est elle qui m’a appris le navire. Le premier soir, je me suis perdu avec quarante oreillers. Elle m’a dit : « Regardez vos pieds, mon petit. »', { sets: ['nilo_guide'] }),
      Pr('A14', 1, 'Un tapis vert ? Au pont 8 ? [Il regarde le couloir, par la porte ouverte.] Il est bleu. Je le brosse tous les matins. Il est bleu.', { sets: ['nilo_tapis'] }),
      Pr('C12', 3, 'Vous l’avez trouvée. [Il pose enfin la serviette.] C’est ma grand-mère. Amélia. Elle a soixante-dix-neuf ans, elle vivait à deux heures de la mer, et elle ne l’avait jamais vue. J’ai économisé trois ans. Il manquait encore onze ans. Alors je l’ai cachée. Elle a été malade tous les soirs, et tous les matins, elle m’a dit merci.', { contradiction: true, requiresAsked: 'n1', sets: ['nilo_amelia'], confession: 'partielle', mood: 20 }),
      Pr('C04', 3, '« Je sais, mes petits. » [Il retourne la tirelire. Il la remet à l’endroit. Il la retourne encore.] Depuis 2029. Elle le savait depuis le début. Et tous les matins, elle me demandait si j’avais bien dormi.', { sets: ['nilo_tirelire'], mood: -10 }),
      Pr('C09', 3, 'Elle avait fait nos comptes. Pour nous. … Je peux garder la lettre ? Je la lirai aux autres. À 9 h. Il est prévu quelque chose, à 9 h.', { sets: ['nilo_lettre'], mood: -10 })
    ],
    tooEarly: '« Je ne sais pas. Je voudrais bien savoir. »',
    default: '« Pardon. Vous voulez une serviette ? »'
  },
  cordelia: {
    mood: 15, intro: 'Cordélia Mornay vous accueille au milieu du Grand Salon, les bras ouverts, comme si vous arriviez pour le spectacle. Elle a un mot aimable pour chacun de vous. Quand elle bouge, sa robe fait un bruit de papier cadeau.',
    nodes: [
      N('c1', 1, 'Où étiez-vous cette nuit ?', 'Sur cette scène, de 22 h à 0 h 45. Et derrière ce rideau, pendant l’air de Ludmila. Trois cents témoins ! On ne peut pas rêver mieux.'),
      N('c2', 1, 'Pourquoi envoyer Désiré, et pas Nilo ?', 'Nilo était épuisé. Je pense à mes équipes, voyez-vous. C’est cela, diriger : remarquer les cernes.', 10),
      N('c3', 2, 'Célestine Quéméner refaisait les comptes de l’équipage.', 'Quelle merveille, à son âge ! Elle faisait aussi des mots croisés. Il ne faut pas toujours tout vérifier, vous savez. Cela gâche la fête.', 10, { requires: { flags: ['z:cabine'] } }),
      N('c4', 3, 'Le public oublie vite, disiez-vous.', 'Toujours. J’ai vu des salles debout, en larmes, et le lendemain, elles me demandaient l’heure du buffet. On baisse la lumière, on change le décor. … Je parle du métier.', 15, { sets: ['cordelia_public'] }),
      N('c5', 3, 'Madame Mornay, que s’est-il passé dans le canot ?', 'Je venais la supplier. Elle m’avait prévenue l’après-midi, très gentiment, avec un petit gâteau. J’avais vingt-huit minutes, le temps d’une chanson. Elle m’a dit : « Dites-le-leur vous-même, ma petite. Ils pardonnent très bien. » Et puis elle a mis la main sur sa poitrine. Elle a sorti son flacon. Je lui ai pris la main. Je lui ai pris le flacon. Je voulais juste une minute. Une minute pour qu’elle change d’avis. Elle cherchait, elle ouvrait des boîtes. Et moi, je tenais le flacon, comme je tiens un micro. Je n’ai rien fait. Vous comprenez ? Je n’ai rien fait du tout.', 40, { requires: { flags: ['z:nom', 'cordelia_micro', 'cordelia_robe'] }, sets: ['cordelia_aveu'], confession: 'complete' })
    ],
    presents: [
      Pr('A09', 1, 'Ma note de service, oui. C. M., c’est bien moi. Un mousse doit apprendre à monter les escaliers.', { sets: ['cordelia_note'] }),
      Pr('B02', 2, 'Un passe hôtel, à 0 h 55. Il n’y en a que deux. J’étais au salon, avec le champagne. Je vous laisse compter jusqu’à un. [Elle sourit.]', { sets: ['cordelia_passe'], mood: 10 }),
      Pr('@ongle', 2, 'Oh ! Quelle horreur, ces petites choses, on les sème partout. Ludmila aussi en porte. Demandez-lui.', { sets: ['cordelia_ongle'], mood: 20 }),
      Pr('C06', 3, 'Un micro n’est pas une personne. … J’ai pris l’air. Cinq minutes. Est-ce un crime, de prendre l’air ? [Personne ne lui a parlé de crime.]', { contradiction: true, requiresAsked: 'c1', sets: ['cordelia_micro'], mood: 25 }),
      Pr('C05', 3, 'Cette robe a coûté trois cent quarante euros. [Elle passe la main sur l’ourlet blanc.] Le sel, ça ne part pas. J’ai essayé avec du champagne.', { contradiction: true, sets: ['cordelia_robe'], mood: 30 }),
      Pr('C03', 3, 'Sept mille deux cents. Dites-le lentement, cela a l’air énorme. Divisez par trois cents. Divisez par huit. Trois euros. Qui remarque trois euros ? … Elle. Elle, elle a remarqué trois euros.', { contradiction: true, sets: ['cordelia_releve'], mood: 35 }),
      Pr('C08', 3, 'Quarante centimes chacun. C’est moi qui encaissais, oui. Le premier du mois. Ils apportaient cela dans une tirelire, avec un air de conspirateurs. [Pour la première fois, elle ne finit pas sa phrase.]', { sets: ['cordelia_quarante'], mood: 30 })
    ],
    tooEarly: '« Gardez cela pour le deuxième acte, voulez-vous ? »',
    default: '« Aucune idée ! Mais posez-la encore, vous avez une très belle voix. »'
  },
  ludmila: {
    mood: 30, intro: 'Ludmila Orsini vous reçoit allongée, un linge sur les yeux. Il y a seize têtes de bois sur l’étagère, et quinze perruques. Elle a tourné la seizième tête vers le mur.',
    nodes: [
      N('l1', 1, 'Où étiez-vous cette nuit ?', 'Sur scène, de 22 h 36 à 23 h 04. Puis dans ma loge, à me taire. Pour une chanteuse, se taire est un travail.'),
      N('l2', 1, 'Vous connaissiez Célestine Quéméner ?', 'Elle venait à toutes mes répétitions. Elle applaudissait même les gammes. Un jour, j’ai raté une note, et elle seule l’a entendue. Elle m’a dit : « Elle était plus jolie que la vraie. »', -5),
      N('l3', 2, 'Que faisait votre pastille au miel sur un oreiller ?', 'Les pastilles voyagent. … Quel oreiller ? [Elle a retiré le linge de ses yeux.]', 15, { requires: { flags: ['z:cabine'] }, sets: ['ludmila_oreiller'] }),
      N('l4', 3, 'Madame Orsini, dites-nous tout.', 'Elle m’a prise par le bras, à la sortie de scène. J’avais encore les bravos dans les oreilles. « Une farce, Ludmila. Célestine veut regarder les étoiles, et sa nièce la surveille. Tu te couches, tu ronfles, le petit pose sa tisane. Dix minutes. » Elle m’a donné son passe. J’ai décroché le numéro là-haut, je l’ai accroché en bas. J’ai mis mes lunettes de grand-mère. J’étais si fière. Il est entré, il a posé la tasse sans un bruit, et il a remonté ma couverture. Vous comprenez ? Il a remonté ma couverture. J’ai cru que je jouais pour elle. Je jouais contre elle.', 30, { requires: { flags: ['ludmila_ecoute'] }, sets: ['ludmila_aveu'], confession: 'complete' })
    ],
    presents: [
      Pr('A14', 1, '« On aurait dit une chanson. » [Elle se redresse un peu.] Cet enfant a de l’oreille. … Je veux dire : c’est joliment écrit.', { sets: ['ludmila_chanson'] }),
      Pr('@numero', 1, 'Une plaque de porte ? Je ne sais pas ce que c’est. Cela colle un peu, non ? [Elle retire sa main très vite.]', { sets: ['ludmila_plaque'], mood: 15 }),
      Pr('B10', 2, 'Du nylon ! Je proteste. Ma perruque de reine est en… [Un silence. Elle retourne la seizième tête de bois.] Je n’ai rien dit.', { contradiction: true, sets: ['ludmila_perruque'], mood: 25 }),
      Pr('C01', 3, 'Vous écoutiez. Bien. J’ai chanté toute ma vie pour qu’on m’écoute. [Elle pleure, sans aucun effet de voix.] « Dix minutes, Ludmila. » C’est ce qu’elle m’avait dit.', { contradiction: true, sets: ['ludmila_ecoute'], mood: 30 }),
      Pr('C09', 3, '« Tout le monde a droit à une soirée. » Elle lui avait donné sa soirée. Et moi, je l’ai remplie.', { sets: ['ludmila_lettre'], mood: 20 })
    ],
    tooEarly: '« Je dois ménager ma voix. »',
    default: '« Je ne connais pas cet air-là. »'
  },
  aymeric: {
    mood: 25, intro: 'Le baron de Saint-Fiacre se lève, s’incline et vous avance une chaise. Son monocle tombe dans sa tasse. Il le repêche avec deux doigts tout fripés, comme après un très long bain.',
    nodes: [
      N('a1', 1, 'Où étiez-vous cette nuit ?', 'Au casino, naturellement. J’ai perdu une fortune. J’ai trouvé cela délicieux.'),
      N('a2', 1, 'Vous deviez 47 000 € à la victime ?', 'En haricots. Des blancs. Elle trichait, vous savez. Elle trichait pour me laisser gagner, le dimanche.', -5),
      N('a3', 2, 'Que tenait la personne aux petites roues ?', 'Je n’ai pas ouvert. Un gentleman n’ouvre pas. … J’étais pieds nus, et j’avais encore mon tablier. Voilà pourquoi je n’ai pas ouvert. Si j’avais ouvert…', 10, { requires: { flags: ['z:cabine'] }, sets: ['aymeric_roues'] }),
      N('a4', 3, 'Qui êtes-vous, monsieur Aymé ?', 'Aymé Fiacre. Facteur, quarante ans de tournée. J’ai gagné la croisière aux mots croisés : sept lettres, « noble sans le sou ». Le premier soir, on m’a appelé « monsieur le baron », à cause de la moustache. Je n’ai pas osé dire non. Célestine l’a vu tout de suite. Elle m’a dit : « Vous regardez les sonnettes, vous. »', -5, { requires: { flags: ['aymeric_plonge'] }, sets: ['aymeric_facteur'] })
    ],
    presents: [
      Pr('A07', 1, 'Vous avez écouté le chef. Un brave homme. [Il regarde ses mains.] Oui. Je fais la vaisselle. En haut, je m’ennuie à mourir, et en bas, on m’appelle Aymé. Vous le direz ?', { contradiction: true, requiresAsked: 'a1', sets: ['aymeric_plonge'], confession: 'partielle', mood: 15 }),
      Pr('C02', 3, 'Six euros de gants de vaisselle. J’aurais dû payer en liquide.', { contradiction: true, sets: ['aymeric_gants'] }),
      Pr('C13', 3, 'Deux assiettes. C’est écrit. Je les rembourserai. En haricots.', { sets: ['aymeric_assiettes'] })
    ],
    tooEarly: '« Un homme du monde ne parle pas de cela à jeun. »',
    default: '« Je l’ignore, cher ami. Avec élégance, mais je l’ignore. »'
  },
  emilien: {
    mood: 30, intro: 'Émilien Vallon tient la barre d’un doigt. De l’autre main, il cache son téléphone dans sa casquette. Sur l’écran, il y a une grande tache grise. Il la regarde comme on regarde un nouveau-né.',
    nodes: [
      N('e1', 1, 'Rien à signaler, cette nuit ?', 'Rien. Une mer calme, des étoiles, vingt nœuds. Vraiment rien. Surtout pas.'),
      N('e2', 1, 'Que verra-t-on, à 10 h ?', 'La terre. [Il pâlit.] Elle ne bouge pas, la terre. C’est très désagréable. Il faut s’accrocher à quelque chose.', -5),
      N('e3', 2, 'Quelqu’un a profité du noir, sur la promenade.', 'J’ai éteint. C’est moi. De 22 h 30 à 23 h. … Si j’avais laissé la lumière, quelqu’un l’aurait vue. Quelqu’un aurait couru. Je n’y avais pas pensé avant que vous le disiez.', 20, { requires: { flags: ['z:canot'] }, sets: ['emilien_noir'] }),
      N('e4', 3, 'Montrez-nous la photo.', 'On ne voit rien. Là, c’est le dos. Là, c’est le petit. Là, c’est mon pouce. Mme Célestine voulait en voir une, depuis onze ans. J’allais lui montrer, au petit déjeuner.', 0, { requires: { flags: ['emilien_baleine'] }, sets: ['emilien_photo'] })
    ],
    presents: [
      Pr('B12', 2, 'Le journal des machines. Elle ne pouvait pas arrondir, hein ? … Dix-huit nœuds, pendant une demi-heure. J’ai menti au journal de bord. On perd sa casquette, pour cela.', { contradiction: true, requiresAsked: 'e1', sets: ['emilien_vitesse'], confession: 'partielle', mood: 15 }),
      Pr('B03', 2, 'Grand comme un autobus. Un bébé. Il a soufflé, et la vitre a été toute mouillée. Je n’ai pas réveillé la commandante. J’avais peur qu’en me retournant, il n’y soit plus.', { contradiction: true, sets: ['emilien_baleine'], mood: 10 }),
      Pr('C13', 3, '« Regarde, regarde, regarde. » Il l’a répété ? … C’est exact. Je l’ai dit trois fois.', { sets: ['emilien_regarde'], mood: -5 })
    ],
    tooEarly: '« Je suis de quart. Je regarde la mer. »',
    default: '« Rien à signaler. »'
  },
  ursule: {
    mood: 35, intro: 'Ursule Ferreira vous tend un casque contre le bruit. Elle en garde un tout petit, vide, accroché à un clou, au-dessus d’une caisse de paille. Elle voit que vous l’avez vu.',
    nodes: [
      N('u1', 1, 'Où étiez-vous cette nuit ?', 'Avec mes moteurs. Porte fermée. Et ce bruit, c’est une pompe.'),
      N('u2', 1, 'Vous connaissiez la victime ?', 'La seule passagère qui soit descendue ici. En onze ans, les autres n’ont jamais demandé ce qu’il y avait en dessous d’eux. Elle, elle a demandé : « Qui fait avancer ma maison ? »', -5),
      N('u3', 2, 'Expliquez-nous les deux vitesses.', 'Vingt nœuds, c’est vingt milles dans l’heure : un mille en trois minutes. Dix-huit nœuds, c’est plus lent : trois milles en dix minutes. Pour savoir l’heure d’un canot, il faut additionner les deux. Prenez un crayon. Elle, elle le faisait de tête.', 0, { requires: { flags: ['z:canot'] }, sets: ['ursule_vitesses'] }),
      N('u4', 3, 'Comment s’appelle la pompe ?', 'Turbine. Elle pond à 23 h 05, réglée comme une horloge. Le chef me réclame un bouillon depuis le départ. Je lui dépose un œuf chaque matin. On négocie.', -5, { requires: { flags: ['ursule_oeuf'] }, sets: ['ursule_turbine'] })
    ],
    presents: [
      Pr('B03', 2, 'Un caquètement, au téléphone. C’est la ligne. Les lignes caquettent, en mer.', { contradiction: true, requiresAsked: 'u1', sets: ['ursule_ligne'], mood: 10 }),
      Pr('A12', 1, 'Elle éteignait toujours en sortant. À 21 h 40, elle a éteint : donc elle est sortie. Moi, je crois les compteurs. Ils n’ont pas d’amis.', { sets: ['ursule_compteur'] }),
      Pr('C13', 3, 'Un œuf, à 23 h 05. C’est moi qui l’ai noté. J’ai tout noté. On ne se refait pas. … Bon. Oui. C’est une poule.', { contradiction: true, sets: ['ursule_oeuf'], confession: 'partielle', mood: 10 }),
      Pr('C07', 3, 'Onze sur quatorze. [Elle pose sa clé à molette, très doucement.] Dites-moi que ce n’est pas quelqu’un que je salue tous les matins.', { sets: ['ursule_onze'], mood: 10 })
    ],
    tooEarly: '« Je n’entends rien ! Les moteurs ! »',
    default: '« Ça, ce n’est pas une question de mécanique. »'
  },
  gwenaelle: {
    mood: 30, intro: 'Gwenaëlle Quéméner est assise au bord de son lit, le dos très droit. Quarante-trois photos sont posées à l’envers sur la couverture. Elle en tient une contre elle, et vous n’en voyez que le blanc.',
    nodes: [
      N('g1', 1, 'Que faisiez-vous pendant le gala ?', 'Je dormais. Je me couche tôt. Je suis quelqu’un de raisonnable.'),
      N('g2', 1, 'Pourquoi la ramener à terre ?', 'Parce qu’on ne vit pas sur un bateau, à 84 ans. Parce que les gens demandaient. Parce que… elle me manquait, je suppose. J’ai dit les deux premières raisons.', 5),
      N('g3', 2, 'Que vous écrivait-elle ?', 'Une carte par escale. Cent trente et une. « Il fait beau, j’ai appris le prénom du plombier. » J’étais tellement en colère que je les ai toutes gardées.', -5, { requires: { flags: ['z:cabine'] }, sets: ['gwenaelle_cartes'] }),
      N('g4', 3, 'Vous n’étiez pas venue la chercher, n’est-ce pas ?', 'J’ai vendu mon appartement en mars. J’allais lui demander s’il y avait une cabine libre à côté de la sienne. J’ai commencé par dire « maison de retraite ». Je ne sais pas pourquoi. Quand j’ai peur, je deviens raisonnable.', 0, { requires: { flags: ['gwenaelle_photos'] }, sets: ['gwenaelle_rester'] })
    ],
    presents: [
      Pr('B13', 2, 'Je n’aurais pas dû jeter le reçu sous la porte. [Elle retourne une photo : sa tante rit, avec un plombier.] Je les ai regardées une par une, pendant une heure. Sur aucune, elle n’a l’air de m’attendre. J’ai trouvé cela dur, et puis j’ai trouvé cela bien.', { contradiction: true, requiresAsked: 'g1', sets: ['gwenaelle_photos'], confession: 'partielle', mood: 15 }),
      Pr('C11', 3, 'Le quai. Je ne lui ai pas dit au revoir. Le journaliste l’a écrit, et il a mis la date. Je la connais par cœur, cette date.', { sets: ['gwenaelle_quai'], mood: 10 }),
      Pr('C08', 3, 'Deux cent dix personnes. Alors c’étaient eux. Pendant trois ans, j’ai cru à une erreur de la banque. Je n’ai rien dit, j’avais peur qu’ils s’en aperçoivent.', { sets: ['gwenaelle_equipage'], mood: -10 })
    ],
    tooEarly: '« Je préfère ne pas en parler tout de suite. »',
    default: '« Je ne sais pas. Ma tante, elle, l’aurait su. »'
  }
};
const SUS = [['nilo', 'Nilo Sarmento'], ['cordelia', 'Cordélia Mornay'], ['ludmila', 'Ludmila Orsini'], ['aymeric', 'Aymeric de Saint-Fiacre'], ['emilien', 'Émilien Vallon'], ['ursule', 'Ursule Ferreira'], ['gwenaelle', 'Gwenaëlle Quéméner']];
export const accusation = {
  intro: 'Dimanche, 10 h moins dix. La ligne grise est devenue un port, avec des grues, des mouettes et un petit autobus jaune. Dans les couloirs, trois cents valises roulent. Au bas de la passerelle, deux policiers attendent Nilo Sarmento. Il a mis sa veste propre. La commandante vous regarde, la main sur la manette. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Célestine Quéméner ?', points: 30, choices: SUS, answer: 'cordelia' },
    { id: 'complice', text: 'Qui a aidé {qui}, même sans le vouloir ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS], answer: 'ludmila' },
    { id: 'comment', text: 'Comment est-elle morte ?', points: 10, choices: [['tisane', 'Empoisonnée par sa tisane'], ['gouttes', 'On lui a pris ses gouttes pendant une crise'], ['chaleur', 'À cause de la couverture chauffante'], ['chute', 'D’une chute dans l’escalier']], answer: 'gouttes' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['c812', 'Dans la cabine 812'], ['c712', 'Dans la cabine 712'], ['canot', 'Dans un canot de sauvetage'], ['salon', 'Au Grand Salon'], ['escalier', 'Dans l’escalier de service']], answer: 'canot' },
    { id: 'quand', text: 'À quelle heure exacte ?', points: 10, choices: [['t2248', '22 h 48'], ['t2250', '22 h 50'], ['t2304', '23 h 04'], ['t2340', '23 h 40'], ['t0055', '0 h 55']], answer: 't2250' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['heritage', 'Pour hériter de sa fortune'], ['service', 'Pour cacher un vol : trois euros sur le service de chaque passager, chaque nuit'], ['dette', 'Pour effacer une dette de jeu'], ['baleine', 'Pour cacher une faute de navigation'], ['clandestine', 'Pour cacher une passagère clandestine']], answer: 'service' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['horloge', 'On a changé l’heure du navire'], ['etage', 'On a montré à un mousse une fausse dame endormie, un pont plus bas, puis on a ramené le corps au pont 8'], ['liste', 'On a effacé son nom de la liste des passagers'], ['photo', 'On a retouché les photos du gala']], answer: 'etage' }
  ]
};
export const solution = {
  summary: 'Cordélia Mornay, directrice hôtelière, a tué Célestine Quéméner le samedi 17 avril 2032 à 22 h 50, dans le canot de sauvetage n° 14. Pendant une crise cardiaque, elle lui a pris ses gouttes, et elle a attendu. Depuis deux ans, elle volait trois euros par passager et par nuit à l’équipage : 7 200 € par croisière. Célestine Quéméner l’avait découvert, et devait l’annoncer le lendemain à 9 h. Ludmila Orsini a joué la vieille dame endormie dans la cabine 712, pour ce qu’elle croyait être une farce.',
  how: 'Sans un coup. Cordélia Mornay lui a tenu le poignet et a gardé le flacon (B01). Célestine Quéméner a cherché dans la trousse de secours, où il n’y avait que des pansements (B04, B09).',
  why: 'Les passagers paient 14 € de service (C02), l’équipage en reçoit 11 (C07). Les 3 € manquants vont à Embruns Conseil, une société de Cordélia Mornay (C03). Célestine Quéméner avait fait l’addition (C05, C09).',
  when: '22 h 50 : la trousse est arrachée au loch 1 646 (B04). Le navire fait 20 nœuds jusqu’à 22 h 30, puis 18 nœuds : 1 640 milles à 22 h 30, et encore 6 milles, soit 20 minutes (B12, B03).',
  staging: 'À 23 h 04, Cordélia Mornay prête son passe à Ludmila Orsini (C01). Celle-ci accroche le numéro 812 sur la porte de la 712 et le panneau « Pont 8 » sur le palier du pont 7 (A04, A05), puis se couche, maquillée. À 23 h 40, Désiré la voit dormir (A14). Après le gala, Cordélia Mornay ramène le corps en fauteuil roulant dans la vraie 812 (B02, B14, C13), allume la couverture chauffante (A12) et cache les gouttes dans le chariot de Nilo Sarmento (A01).',
  twist: 'Depuis trois ans, Célestine Quéméner n’avait plus un sou. Les 210 membres de l’équipage payaient sa cabine en secret, 40 centimes par jour chacun. Elle le savait depuis le premier matin, et n’en disait rien, pour ne pas gâcher leur joie. Pour les remercier, elle leur offrait la seule chose qu’elle savait faire : une addition juste. C’est ce cadeau qui l’a tuée. Et Cordélia Mornay, qui les volait, encaissait aussi leurs quarante centimes.',
  chain: [
    'Le plateau de tisane a disparu, la couverture chauffe à fond, les pantoufles sont pleines de sel (A03, A09) : Célestine Quéméner n’a pas passé la soirée dans la 812.',
    'Le mousse a monté 42 marches, marché sur un tapis vert et vu un canot par la fenêtre (A14). Au pont 8, il en faut 63, le tapis est bleu et l’on voit la mer (A04, A08, A03). Il était dans la 712.',
    'Dans la vraie 812, aucune lampe n’est allumée de 21 h 40 à 0 h 55 (A12), et la porte ne s’ouvre pas (B02).',
    'De la peinture orange et du biscuit de survie (B01) : elle est morte dans un canot. Le canot 14, son « bureau », est devant la 712 (B08, B09).',
    'La boîte noire du canot compte en milles (B04). Avec la vraie vitesse du navire (B12, B03), la trousse est arrachée à 22 h 50, et non à 22 h 48.',
    'À 22 h 50, tout le monde est ailleurs, avec un témoin : Nilo à l’infirmerie (C12), Ludmila sur scène, Aymeric à la plonge, Émilien à la passerelle, Ursule derrière sa porte étanche, Gwenaëlle à la galerie photo (C13, B13).',
    'Cordélia Mornay dit qu’elle était derrière le rideau (A13). Son micro, oublié dans sa robe, était sur la promenade du pont 7 de 22 h 40 à 22 h 54 (C06).',
    'Sa robe est tachée de sel et de peinture orange, et il lui manque un faux ongle (C05). Le test ADN de l’ongle trouvé dans le canot le confirme.',
    'La dame endormie portait une perruque et suçait des pastilles au miel (B10, B11) : Ludmila Orsini. Elle n’a pas de passe (A06) : on lui en a prêté un. Elle le dit elle-même (C01).',
    'Il manque 3 € × 300 passagers × 8 nuits = 7 200 € (C02, C07, A11). C’est le montant versé à Cordélia Mornay après chaque croisière (C03).'
  ],
  eliminations: [
    { suspect: 'nilo', pieces: ['C12'], reason: 'Il a un passe, mais de 22 h 42 à 23 h 08, il est filmé à l’infirmerie, à trois minutes du canot.' },
    { suspect: 'aymeric', pieces: ['C13', 'A07'], reason: 'Il fait la vaisselle de 22 h 15 à 0 h 30, devant six témoins.' },
    { suspect: 'emilien', pieces: ['C13', 'B03'], reason: 'Il est à la passerelle, avec un homme de barre et deux baleines.' },
    { suspect: 'ursule', pieces: ['C13'], reason: 'La porte étanche des machines reste fermée de 22 h 20 à 23 h 40.' },
    { suspect: 'gwenaelle', pieces: ['B13', 'C13'], reason: 'Elle est filmée à la galerie photo de 22 h 20 à 23 h 15.' },
    { suspect: 'ludmila', pieces: ['C13', 'C01'], reason: 'Elle n’a pas tué : à 22 h 50, elle chante devant trois cents personnes. Mais c’est elle qui dormait dans la 712. Elle est la complice.' }
  ],
  redHerrings: [
    { what: 'La dame endormie de 23 h 40', resolution: 'Une cantatrice en perruque, dans la cabine d’en dessous.' },
    { what: '« Elle va tout découvrir »', resolution: 'Nilo Sarmento parlait du petit déjeuner surprise préparé par tout l’équipage.' },
    { what: 'Les gouttes dans le chariot', resolution: 'Cordélia Mornay les y a mises, après avoir recouché le corps.' },
    { what: 'La dette de 47 000 €', resolution: 'Des haricots secs. Le baron est facteur, et il préfère la vaisselle.' },
    { what: 'La lumière coupée sur la promenade', resolution: 'Émilien Vallon laissait passer une baleine et son petit.' },
    { what: 'Le bruit dans la salle des machines', resolution: 'Une poule nommée Turbine, sauvée du bouillon.' },
    { what: 'La dispute avec la nièce', resolution: 'Gwenaëlle Quéméner voulait rester à bord, et n’a pas su le dire.' },
    { what: 'Le 511e bol', resolution: 'Amélia, la grand-mère de Nilo Sarmento, qui n’avait jamais vu la mer.' }
  ],
  epilogue: [
    'La passerelle est descendue à 10 h. Personne n’est parti. Les passagers étaient restés sur le pont, avec leurs valises, parce que quelqu’un leur avait expliqué, pour les trois euros. Cordélia Mornay est sortie la première, entre deux policiers, dans une robe toute simple. Elle s’est arrêtée en haut, par habitude, comme avant de saluer. Il y avait cinq cents personnes. On n’entendait que les mouettes. Ludmila Orsini a rendu sa perruque de reine. Elle est allée voir Désiré, et elle lui a demandé pardon sans chanter.',
    'La Compagnie a remboursé l’équipage. Émilien Vallon a écrit la vérité dans le journal de bord : « 22 h 30, ralenti. Baleine. Et petit. » La commandante a signé en dessous, et elle a demandé à voir la photo. Turbine a reçu une carte de membre d’équipage : grade, pompe. Le baron a rendu son monocle, et Aymé Fiacre a gardé son tablier. Amélia a fini la traversée dans une vraie cabine, avec une fenêtre. Elle a été malade jusqu’au bout. Elle recommence en septembre.',
    'À 9 h, ce matin-là, dans le réfectoire, on avait sorti le gâteau. Nilo Sarmento a lu la lettre à voix haute. Puis quelqu’un a posé la tirelire sur la table, à l’envers, et elle est restée comme cela. La cabine 812 n’a jamais été relouée. Gwenaëlle Quéméner habite la 811. Elle apprend les prénoms : elle en est à cent quarante. Le soir, à 23 h 40, Désiré monte soixante-trois marches avec une verveine, il la pose sur le bureau, et il éteint la lampe en sortant. Au matin, la tasse est toujours vide. Personne, à bord, n’a jamais voulu savoir qui la buvait.'
  ]
};

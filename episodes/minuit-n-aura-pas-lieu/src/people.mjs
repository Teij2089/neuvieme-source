// Minuit n'aura pas lieu — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  octave: {
    mood: 30, intro: 'Octave Delorme vous reçoit debout, dans sa loge, en gants blancs. Des paillettes d’or brillent encore dans sa barbe. Sa voix remplit la pièce sans qu’il la pousse. « Demandez-moi tout. Parler, c’est la seule chose que je sache faire. »',
    nodes: [
      N('o1', 1, 'Où étiez-vous avant le spectacle ?', 'Ici même. Je chauffais ma voix, de 18 h à 18 h 50. Ensuite, j’ai eu neuf cents témoins. On ne peut pas rêver mieux, n’est-ce pas ?'),
      N('o2', 1, 'Parlez-nous d’Achille Beaudoin.', 'Vingt-deux ans côte à côte. Il se taisait, je parlais. Les gens croyaient que je lisais dans ses pensées. En vérité, il me laissait des petits mots. Avec des fautes. Je les ai tous gardés.', 5),
      N('o3', 1, 'Avez-vous remarqué quelque chose, à 19 h ?', 'Rien. Il était parfait. Il m’a fait un signe, en sortant. … Excusez-moi.', 10),
      N('o4', 2, 'Avez-vous la clé du dessous de piste ?', 'Quelque part, oui. On me l’a donnée il y a vingt ans, en cas d’incendie. Je n’y descends jamais.', 15, { requires: { flags: ['z:heure'] } }),
      N('o5', 3, 'Il est temps de dire ce qui s’est passé sous la piste.', 'Il m’a tendu trois feuilles. Il a dit : « Relis-moi. Tu sais parler, toi. » J’ai lu. Il avait fait une faute à « gagnants ». Je l’ai corrigée, machinalement. Il a dit : « Je ne sais pas qui c’est. Tu m’aideras à trouver ? » Il me tournait le dos, il répétait son « bonsoir » au pilier. La clé était au mur. J’ai voulu qu’il se taise. Lui. Vous comprenez ? Le seul homme qui ne parlait jamais.', 40, { requires: { flags: ['octave_absent', 'octave_main', 'octave_argent'] }, sets: ['octave_aveu'] })
    ],
    presents: [
      Pr('B04', 2, 'Vide ? Firmin aura mal regardé. J’étais peut-être derrière le paravent.', { contradiction: true, requiresAsked: 'o1', sets: ['octave_absent'] }),
      Pr('A06', 1, 'Cette clé, nous sommes quatre à l’avoir. Trois, maintenant.', { sets: ['octave_cle'] }),
      Pr('A03', 1, 'Le doigt gauche… Oh. Vous avez l’œil. Moi, je regardais la salle. On regarde toujours la salle.', { sets: ['octave_doigt'] }),
      Pr('A09', 1, 'Le champagne à 20 h ? Ah. J’en avais une petite bouteille à moi. Pour la voix.', { sets: ['octave_bouteille'] }),
      Pr('@lambeau', 2, 'Un bout de gant. Il y a deux cents paires de gants blancs dans cette maison.', { contradiction: true, sets: ['octave_gant'] }),
      Pr('B12', 2, 'Oui, il tire et je lis. C’est notre petit numéro. Où est le mal ?', { sets: ['octave_lit'] }),
      Pr('C09', 3, 'Un bouchon, je l’ai dit. … Un bouchon n’a pas de dents. Non.', { contradiction: true, sets: ['octave_main'], mood: 20 }),
      Pr('C05', 3, 'C’était ma chemise porte-bonheur.', { contradiction: true, sets: ['octave_main'], mood: 25 }),
      Pr('C01', 3, 'La première année, le vrai gagnant n’est jamais venu. J’ai gardé l’argent en l’attendant. Je l’ai vraiment attendu, vous savez. Jusqu’en mars.', { contradiction: true, sets: ['octave_argent'], mood: 25 }),
      Pr('C02', 3, 'Rose Tournemain… J’aimais bien Rose Tournemain. Je lui avais inventé un chat.', { contradiction: true, sets: ['octave_argent'], mood: 20 }),
      Pr('C07', 3, 'Mon album. Oui. Il n’y a pas d’album.', { contradiction: true, sets: ['octave_argent'], mood: 20 }),
      Pr('C11', 3, 'J’écris toujours mes textes trois jours avant. C’est le métier.', { contradiction: true, sets: ['octave_argent'], mood: 20 }),
      Pr('C04', 3, '« C’est mon ami. » Il a vraiment écrit ça ? … Il ne me l’avait jamais dit.', { contradiction: true, sets: ['octave_absent'], mood: 30 }),
      Pr('C13', 3, 'Il voulait savoir s’ils étaient heureux. Mes gagnants. Il leur a écrit pour ça.', { contradiction: true, sets: ['octave_argent'], mood: 20 })
    ],
    tooEarly: 'Octave Delorme sourit tristement. « Je ne vois pas. Allez plutôt parler à ce pauvre Casimir. »',
    default: '« Je n’ai pas de texte pour cette question-là. »'
  },
  heloise: {
    mood: 35, intro: 'Héloïse Vautrin vous parle en marchant. Elle raccroche un téléphone, en décroche un autre, le repose. Un seul confetti d’or est resté collé derrière son oreille. Elle ne le sait pas.',
    nodes: [
      N('h1', 1, 'Où étiez-vous ce soir ?', 'Dans mon bureau. De 18 h à 19 h 25. Demandez à la radio.'),
      N('h2', 1, 'Le palais a des problèmes d’argent ?', 'Le palais est un problème d’argent. Avec une jolie coupole dessus.', 10),
      N('h3', 2, 'Qui vous a appelée à 18 h 27 ?', 'On m’appelle toutes les deux minutes. Un fournisseur, sans doute.', 20, { requires: { flags: ['z:lieu'] } }),
      N('h4', 3, 'Dites-nous la vérité, madame.', 'Octave m’a appelée. Il a dit : « Achille a bu, il cuve dans sa loge. Il y a trois cents gosses en bas. Mets le costume. Personne ne le saura. » J’étais furieuse. Contre Achille ! J’ai bourré les bottes de papier journal, et j’ai compté. Ils criaient tous. J’ai adoré ça, voilà. J’ai adoré ça. À 19 h 14, Octave m’a rappelée : « Il est mort. Si tu parles, c’est toi, dans le costume. » J’ai pensé au palais. Puis on a emmené Casimir, et je n’ai rien dit.', 35, { requires: { flags: ['heloise_costume', 'heloise_appel'] }, sets: ['heloise_aveu'] })
    ],
    presents: [
      Pr('A07', 1, 'La girafe est toujours là. Elle réclame son manteau.', { sets: ['heloise_radio'] }),
      Pr('A03', 1, 'Je n’ai pas vu ses mains. De si haut, vous pensez…', { contradiction: true, sets: ['heloise_photo'] }),
      Pr('A05', 1, 'Le costume de secours ? Il est à la réserve. Il doit y être.', { sets: ['heloise_reserve'] }),
      Pr('B06', 2, 'J’ai toutes les clés, c’est ma maison.', { sets: ['heloise_cle'] }),
      Pr('C12', 3, 'Un mètre soixante et onze. Oui. Comme ma grand-mère. Elle aussi, elle a dansé sur cette scène.', { contradiction: true, sets: ['heloise_costume'], mood: 25 }),
      Pr('C06', 3, 'Deux cheveux. J’aurais dû mettre un filet.', { contradiction: true, sets: ['heloise_costume'], mood: 25 }),
      Pr('C03', 3, 'Le dessous de piste… Je n’ai pas regardé le numéro. Je n’ai regardé le numéro qu’après.', { contradiction: true, sets: ['heloise_appel'], mood: 20 }),
      Pr('C02', 3, 'Aucun ? Pas un seul ? J’ai serré la main de cet homme tous les ans en le remerciant pour les enfants.', { contradiction: true, sets: ['heloise_tombola'], mood: 25 })
    ],
    tooEarly: '« J’ai six cents personnes enfermées et un orchestre payé à l’heure. »',
    default: '« Question suivante. »'
  },
  casimir: {
    mood: 40, intro: 'Casimir Lentz est assis au premier rang du Salon bleu, face à la scène vide. Le lapin Dimanche dort sur ses genoux. Il garde les deux mains bien à plat dessus. « Ne le réveillez pas. Il croit que c’est fini. »',
    nodes: [
      N('k1', 1, 'Comment s’est passé votre numéro ?', 'Comme toujours. Pas une fausse note.'),
      N('k2', 1, 'Depuis quand connaissiez-vous Achille ?', 'On a débuté le même soir. Il tombait du trapèze, je sortais un pigeon. Le pigeon lui est tombé dessus. Quarante ans d’amitié, à cause d’un pigeon.', 5),
      N('k3', 1, 'Comment fait-on disparaître un homme ?', 'Avec une malle, on fait disparaître un corps. Pour faire disparaître un homme, il suffit d’un costume. Si tout le monde regarde le masque, personne ne regarde qui est dessous.', 10)
    ],
    presents: [
      Pr('B03', 2, 'Bon. Elles tremblent. Depuis deux ans. Je ne peux plus tenir une carte. Achille le savait. Il se cachait derrière le rideau et tirait les fils à ma place. Ce soir, je montais lui dire que j’arrêtais. Il allait encore ne rien répondre et me servir un thé.', { contradiction: true, requiresAsked: 'k1', sets: ['casimir_mains'], confession: 'partielle' }),
      Pr('A02', 1, 'Je l’ai pris dans mes bras. Il était froid comme une statue. Un homme qui vient de saluer n’est pas froid.', { sets: ['casimir_froid'] }),
      Pr('B11', 2, 'Elle a servi mille fois. Personne n’y est jamais vraiment resté.', { sets: ['casimir_malle'] }),
      Pr('C04', 3, '« Bonsoir. Je m’appelle Achille. » C’est bien. C’est un très bon début.', { sets: ['casimir_discours'] })
    ],
    tooEarly: '« Je ne comprends pas. Dimanche non plus. »',
    default: '« Je n’ai rien dans les manches. »'
  },
  idriss: {
    mood: 30, intro: 'Idriss Benhaddou vous attend au pied d’une échelle. Il regarde sa montre, puis le plafond, puis sa montre. « On va bien ouvrir à minuit, hein ? Pile minuit ? »',
    nodes: [
      N('i1', 1, 'Où étiez-vous à l’heure du drame ?', 'À mon poste. Sous la piste. J’ai vu personne.'),
      N('i2', 1, 'La piste est-elle dangereuse ?', 'Dessous, oui. Il y a un engrenage qui a pris le doigt d’Achille. Il venait lui dire bonjour, des fois. À l’engrenage. Il lui en voulait pas.', 5)
    ],
    presents: [
      Pr('B13', 2, 'D’accord, j’étais là-haut. J’accrochais une banderole à la lune. Quand elle descendra, à minuit, il y aura écrit : « Rosa, épouse-moi. » Rosa, c’est la trompette. Si vous lui dites, je meurs. Pardon. C’est pas le jour pour dire ça.', { contradiction: true, requiresAsked: 'i1', sets: ['idriss_lune'], confession: 'partielle' }),
      Pr('B09', 2, 'Qui a raccroché ça à l’envers ? Pas moi. Jamais. Je suis peut-être en retard, mais je suis pas un sauvage.', { sets: ['idriss_cle'] }),
      Pr('B08', 2, 'Le crochet est juste à côté des dents. Si on connaît pas, on y laisse la main.', { sets: ['idriss_dents'] }),
      Pr('B02', 2, 'La machine tourne toute seule. J’aurais dû être là. S’il y avait eu quelqu’un, là, en bas… Je sais.', { sets: ['idriss_regret'] })
    ],
    tooEarly: '« Je vois pas. »',
    default: '« Demandez-moi après minuit. »'
  },
  solange: {
    mood: 30, intro: 'Solange Mirabel coud, sans regarder son aiguille. C’est un œillet de velours noir. « Pour lui. Il aimait les vrais, mais les vrais, ça fane. »',
    nodes: [
      N('s1', 1, 'Avez-vous remarqué quelque chose d’étrange à la réserve ?', 'Non. Les deux costumes étaient à leur place.'),
      N('s2', 1, 'Vous habilliez Achille depuis longtemps ?', 'Quarante réveillons. Il me montrait ses bras, je mettais les manches. On n’a jamais eu besoin de plus. … Si. Une fois, il a dit « merci ». Je l’ai noté.', 10)
    ],
    presents: [
      Pr('A05', 1, 'Un vrai œillet pour lui, un de soie pour l’autre. Je ne me trompe jamais là-dessus.', { sets: ['solange_oeillet'] }),
      Pr('C06', 3, 'Alors il manquait vraiment ! À 18 h 50, j’ai vu le cintre vide. J’ai cru que c’était ma tête. Je perds des mots, depuis l’été. Des clés. Un prénom. J’ai cru que j’avais perdu un costume. Dites, ce n’était pas ma tête ?', { contradiction: true, requiresAsked: 's1', sets: ['solange_cintre'], confession: 'partielle' }),
      Pr('B10', 2, 'Je l’ai lu dix fois. « Cinq lettres, puis sept. » Il faisait ce jeu avec les petits, sur les marches.', { sets: ['solange_programme'] }),
      Pr('B04', 2, 'Firmin tenait le haut, moi le bas. La chanteuse retenait sa respiration. Onze minutes.', { sets: ['solange_robe'] })
    ],
    tooEarly: '« Attendez, je compte mes points. »',
    default: '« Je ne sais plus. … Non, vraiment, je ne sais plus. »'
  },
  margot: {
    mood: 30, intro: 'Margot Estève se tient devant un gâteau immense, les bras écartés, comme un gardien de but. « Pas plus près ! C’est fragile. C’est très, très fragile. »',
    nodes: [
      N('m1', 1, 'Avez-vous vu passer quelqu’un dans le couloir ?', 'Personne ! Pas une âme.'),
      N('m2', 1, 'Douze étages, vraiment ?', 'Un par mois. Janvier est à la framboise. Ne me demandez pas pour les autres.', 10)
    ],
    presents: [
      Pr('A08', 1, 'Vous avez regardé les images. De près ? … Oui. Bon. C’est du carton. Le vrai s’est effondré à 17 h 10, dans un bruit que j’entendrai toute ma vie. Et la malle, oui, je l’ai vue. J’ai cru que c’était Casimir. Une manche noire, un gant blanc. Je n’ai rien dit, parce qu’il aurait fallu montrer le reste.', { contradiction: true, requiresAsked: 'm1', sets: ['margot_carton'], confession: 'partielle' }),
      Pr('B07', 2, 'J’ai dit que je n’avais vu personne. Une malle, ce n’est pas quelqu’un. … Pardon.', { sets: ['margot_malle'] }),
      Pr('A12', 1, 'Il est passé vers 18 h 10. Il marmonnait. Achille, marmonner ! J’ai cru qu’il chantait.', { sets: ['margot_marmonne'] })
    ],
    tooEarly: '« Je ne vois pas. Reculez. »',
    default: '« J’ai du glaçage sur le feu. »'
  },
  gaspard: {
    mood: 30, intro: 'Gaspard Vautrin souffle dans ses doigts, encore gelé par son kiosque. Il fait tourner une petite roulette de poche, sans s’en apercevoir. « Soixante mille… Vous vous rendez compte ? Quelqu’un devait être riche dans quatre heures. »',
    nodes: [
      N('g1', 1, 'Achetez-vous des billets de tombola ?', 'Jamais. Je vends, je n’achète pas. Règle de la maison.'),
      N('g2', 1, 'Où étiez-vous à 18 h 24 ?', 'Au kiosque. Il faisait moins quatre. J’ai vendu deux billets à un pirate et un à une nonne.', 5)
    ],
    presents: [
      Pr('C08', 3, 'Quarante billets. Quatre cents euros. C’est tout ce que j’avais. Je dois douze mille euros à des gens pas drôles. J’avais arrêté de jouer, je vous jure. Et je me suis dit : une dernière fois, pour ne plus jamais recommencer.', { contradiction: true, requiresAsked: 'g1', sets: ['gaspard_billets'], confession: 'partielle' }),
      Pr('C02', 3, 'Attendez. Ça veut dire que… même avec les douze mille billets, je ne pouvais pas gagner ? … C’est la meilleure nouvelle de l’année. Je n’ai plus jamais envie de jouer.', { sets: ['gaspard_guerison'], mood: 25 }),
      Pr('C07', 3, 'Un numéro hors série ? Ça, je l’ai jamais eu en main. Je m’en souviendrais.', { sets: ['gaspard_serie'] }),
      Pr('A04', 1, 'Huit minutes à pied, et avec le verglas, plutôt dix.', { sets: ['gaspard_trajet'] })
    ],
    tooEarly: '« Aucune idée. Vous voulez parier ? »',
    default: '« Joker. »'
  }
};

const SUS = [['octave', 'Octave Delorme'], ['heloise', 'Héloïse Vautrin'], ['casimir', 'Casimir Lentz'], ['idriss', 'Idriss Benhaddou'], ['solange', 'Solange Mirabel'], ['margot', 'Margot Estève'], ['gaspard', 'Gaspard Vautrin']];
export const accusation = {
  intro: 'Dimanche, 23 h passées. Derrière les portes, la foule a froid aux pieds et regarde l’horloge. La commandante Roque attend votre conclusion. À minuit, la juge rouvre le palais, et six cents masques s’en vont. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Achille Beaudoin ?', points: 30, choices: SUS, answer: 'octave' },
    { id: 'complice', text: 'Qui a aidé {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'octave')], answer: 'heloise' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['canne', 'Frappé avec la canne du magicien'], ['croissant', 'Frappé à la tête avec la clé à croissant de la piste'], ['chute', 'D’une chute dans sa loge'], ['engrenage', 'Pris dans l’engrenage de la piste']], answer: 'croissant' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['loge', 'Dans sa loge'], ['dessous', 'Au dessous de piste'], ['scene', 'Sur la grande scène'], ['reserve', 'Dans la réserve des costumes']], answer: 'dessous' },
    { id: 'quand', text: 'À quelle heure exacte ?', points: 10, choices: [['t0536', '5 h 36'], ['t1824', '18 h 24'], ['t1842', '18 h 42'], ['t1905', '19 h 05'], ['t1920', '19 h 20']], answer: 't1824' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['tombola', 'Parce qu’il allait révéler que les gagnants de la tombola étaient inventés et l’argent gardé'], ['jalousie', 'Par jalousie, pour prendre sa place'], ['dette', 'Pour voler la caisse de la soirée'], ['magie', 'À cause d’un tour de magie raté'], ['palais', 'Pour toucher l’assurance du palais']], answer: 'tombola' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['suicide', 'On a fait croire à un suicide'], ['costume', 'On a porté le corps dans la loge avec la malle du magicien, taché sa canne, et quelqu’un a joué Monsieur Minuit à 19 h dans le costume de secours'], ['feu', 'On a voulu mettre le feu à la loge'], ['horloge', 'On a avancé toutes les horloges du palais']], answer: 'costume' }
  ]
};

export const solution = {
  summary: 'Octave Delorme, maître de cérémonie, a tué Achille Beaudoin le dimanche 31 décembre 2028 à 18 h 24, au dessous de piste du palais Orphéa, en le frappant à la tête avec la clé à croissant. Depuis six ans, Octave inventait les gagnants de la tombola et gardait le gros lot : 360 000 €. Achille l’avait découvert, sans savoir qui volait. Il voulait le dire à minuit, de sa propre voix, et il avait demandé à son ami Octave de relire son discours. Octave a caché le corps dans la malle de Casimir Lentz, l’a monté dans la loge et a taché la canne du magicien. Il a appelé la directrice, Héloïse Vautrin : Achille avait bu, disait-il. Elle a mis le costume de secours et compté à 19 h devant neuf cents personnes. Quand elle a su la vérité, elle s’est tue. Toute la ville a cru voir vivant un homme mort depuis trente-six minutes.',
  how: 'Un coup unique, par-derrière, avec la clé à croissant de la piste, 5 cm d’ouverture (B01, B08), raccrochée ensuite à l’envers (B09).',
  why: 'Les six gagnants n’existent pas (C02). Leurs billets sont hors série, commandés par Octave (C07), et les gros lots vont sur son compte (C01). La gagnante de ce soir était déjà écrite (C11). Achille allait tout dire à minuit (C04, C13).',
  when: '18 h 24 : le Rebours s’est brisé à 5 h 36 de minuit (A12, A14), et le sang est à cheval sur le pilier et sur la planche 24 (B09, B12).',
  staging: 'Octave quitte le dessous de piste à 18:33 avec la malle (B02, A08), qui pèse 121 kg au lieu de 43 (B11, A05), et arrive aux loges à 18:42 (A04). Il trempe la canne de Casimir dans le sang (B01). Appelée à 18:27 (C03), Héloïse prend le costume n° 2, et compte à 19 h : mauvais doigt (A03, A14), treize centimètres de moins (A05, C12), des confettis d’or et deux cheveux roux (C06). Le costume de la victime, lui, n’a pas un seul confetti (A12, A09).',
  twist: 'Personne n’a menti en disant « je l’ai vu ». Neuf cents personnes ont vu un masque, un chapeau et des gants, et leur mémoire a mis Achille dedans. Le meilleur alibi d’Octave, c’était la salle entière. Et l’homme qu’il a fait taire est le seul qui ne parlait jamais.',
  chain: [
    'Pas un confetti sur le costume de la victime (A12), alors qu’il en est tombé 12 kg à 19 h (A09) : elle n’était pas en scène.',
    'Au « neuf », un doigt de bois se plie (A03, A14), et il manque 13 cm (A05) : quelqu’un d’autre était dans le costume.',
    'Le Rebours s’est arrêté à 5 h 36 de minuit (A12, A14) : le coup date de 18 h 24.',
    'Sciure rouge (A12, B12) et sang sur la planche 24 (B09) : c’était au dessous de piste, à cette même minute.',
    'L’arme est un croissant de 5 cm (B01) : la clé de la piste (B08), raccrochée à l’envers (B09).',
    'Quatre clés du dessous de piste (A06). Achille est la victime, Héloïse est à la radio (A07), Idriss est dans la coupole (B13) : il reste Octave.',
    'La loge d’Octave est vide à 18:15 et à 18:30, il revient en courant à 18:45 (B04). Sa main a été mordue par un engrenage (C09), sa chemise porte la sciure rouge (C05), et son sang est dans la machine (fouille à la lampe, ADN express).',
    'Sous le chapeau de 19 h : 1 m 71 et de longs cheveux roux (A03, A05, C12, C06). C’est Héloïse Vautrin, appelée depuis le dessous de piste à 18:27 (C03).',
    'Le mobile : des gagnants inventés (C02, C07), l’argent sur son compte (C01), la gagnante écrite d’avance (C11), et le discours d’Achille (C04).'
  ],
  eliminations: [
    { suspect: 'heloise', pieces: ['A07'], reason: 'Elle n’a pas frappé : elle est en direct à la radio, sur la ligne fixe de son bureau, de 18:22:50 à 18:25:40. Mais elle a joué Monsieur Minuit et s’est tue : elle est la complice.' },
    { suspect: 'casimir', pieces: ['B03', 'A06', 'A04'], reason: 'Filmé en scène au Salon bleu de 18:10 à 18:40, à 4 minutes du dessous de piste. Il n’en a pas la clé.' },
    { suspect: 'idriss', pieces: ['B13', 'A04'], reason: 'Accroché dans la coupole de 18:05 à 19:12, à 12 minutes du dessous de piste.' },
    { suspect: 'solange', pieces: ['B04', 'B03', 'A06'], reason: 'Avec le régisseur, au Salon bleu, de 18:18 à 18:29. On les voit sur le film. Elle n’a pas la clé.' },
    { suspect: 'margot', pieces: ['A08', 'A06'], reason: 'Présente sur chaque image de la caméra du gâteau, minute par minute. Elle n’a pas la clé.' },
    { suspect: 'gaspard', pieces: ['C08', 'A04', 'A06'], reason: 'Il vend des billets à 18:21:40 et à 18:26:05, à 8 minutes du dessous de piste. Il n’a pas la clé.' }
  ],
  redHerrings: [
    { what: 'Casimir Lentz à genoux près du corps, du sang sur les manchettes (A01).', resolution: 'Il a voulu relever son ami. À 18 h 24, il était filmé en scène (B03).' },
    { what: 'La canne tachée et la malle C. L. (A01).', resolution: 'La canne ne correspond pas à la blessure (B01). La malle, rangée sous la piste (A10, B11), a servi à porter le corps.' },
    { what: 'Neuf cents témoins à 19 h (A01, A11).', resolution: 'Ils ont vu un costume (A03, C06).' },
    { what: 'Le mécanicien qui dit être resté sous la piste (B05).', resolution: 'Il préparait une demande en mariage dans la coupole (B13).' },
    { what: 'La costumière qui hésite (B06).', resolution: 'Elle croyait perdre la mémoire : le costume manquait vraiment (C06).' },
    { what: 'La pâtissière qui cache ses images (B07).', resolution: 'Le gâteau est en carton. Mais on y voit passer la malle (A08).' },
    { what: 'Le vendeur de billets endetté (A11).', resolution: 'Il avait acheté 40 billets d’une tombola que personne ne pouvait gagner (C08, C02).' }
  ],
  epilogue: [
    'À 23 h 58, on a emmené Octave Delorme par la porte de côté. Il n’a pas dit un mot. Héloïse Vautrin l’a suivi, son confetti toujours derrière l’oreille. Sur le seuil, elle a rendu les clés du palais à son neveu : « Ne joue pas avec. » Il a répondu : « Plus jamais. »',
    'Personne ne savait s’il fallait compter. Alors un vieux magicien est monté sur la scène, un lapin sous le bras. Il a mis les feuilles d’Achille contre le micro, parce que ses mains tremblaient trop pour les tenir. Il a lu : « Bonsoir. Je m’appelle Achille. » Il a lu jusqu’au bout. Quand il a levé les dix doigts, ils tremblaient tous, et neuf cents personnes ont compté avec lui.',
    'À zéro, la lune est descendue. Il y avait quelque chose d’écrit dessus. Une trompette, dans l’orchestre, a fait une fausse note, puis elle a crié « oui ». Au foyer des Tilleuls, il y a maintenant un toit neuf. Et dans la grande salle, chaque année, quand Monsieur Minuit arrive à « neuf », toute la salle plie avec lui le petit doigt de la main droite. Personne ne plie l’autre.'
  ]
};

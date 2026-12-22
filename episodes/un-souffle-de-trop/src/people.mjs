// Un souffle de trop — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  milan: {
    mood: 30, intro: 'Milan Novak est assis sur le banc du vestiaire, les mains bien à plat sur les genoux, loin des boutons. Personne ne lui a demandé de rester là. « C’est mon poste, dit-il. Jusqu’à 18 h. »',
    nodes: [
      N('m1', 1, 'Racontez-nous l’ordre de la Terre.', 'Le téléphone a sonné. C’était Céleste. Elle a dit : « Le sas est vide. » J’ai regardé, il faisait noir. J’ai obéi. … Toute ma vie, on m’a dit que j’étais quelqu’un de fiable.'),
      N('m2', 1, 'Êtes-vous allé dans la serre, mardi ?', 'Non. … Non. J’aime bien les tomates, c’est tout. De loin.'),
      N('m3', 1, 'Que pensez-vous du vote ?', 'Ils ont peur, et c’est moi qui ai appuyé sur le bouton. Iris, elle, aurait compté tout le monde. Mais elle n’est plus là pour compter.', 10),
      N('m4', 2, 'Milan, quand vous avez vidé le sas, elle ne respirait plus depuis vingt-six minutes.', 'Vingt-six ? … Alors ce n’est pas… [Il se lève. Il se rassoit. Il regarde ses mains, l’une après l’autre.] Je peux les remettre dans mes poches, maintenant ?', 15, { requires: { flags: ['z:heure'] }, sets: ['milan_sait'] })
    ],
    presents: [
      Pr('A05', 1, 'Dévissée ? Elle n’avait pas grillé ? … J’ai une lampe de poche. Elle était juste là, dans ce tiroir. Elle était juste là.', { sets: ['milan_lampe'] }),
      Pr('A09', 1, 'Toutes les dix minutes, je pose mon doigt. C’est pour prouver que je ne dors pas. Maintenant, je n’ai plus besoin d’une machine pour ça.', { sets: ['milan_empreinte'] }),
      Pr('B03', 2, 'Vous l’avez ! Elle existe ! Je commençais à croire que je l’avais inventée. … Elle a hésité. Vous entendez ? Elle non plus, elle n’était pas sûre.', { sets: ['milan_ordre'] }),
      Pr('B06', 2, 'Bon. Une marguerite par soir. Ce n’est pas pour moi. C’est pour quelqu’un qui ne me parle plus. Je la pose devant sa porte, je tousse, et je m’en vais. Je ne peux pas vous dire qui. C’est une porte très épaisse.', { contradiction: true, requiresAsked: 'm2', sets: ['milan_fleur'], confession: 'partielle' }),
      Pr('C08', 3, 'Vous n’avez pas le droit de me montrer ça. Et moi, je n’ai pas le droit d’avoir compris. … Elle va bien ? Non. Ne me dites rien. Elle cherche sa phrase. Je peux attendre. Attendre devant une porte, c’est mon métier.', { sets: ['milan_comprend'], mood: 20 })
    ],
    tooEarly: '« Je ne sais pas. Moi, je surveille juste la porte. »',
    default: '« Je ne sais pas. Mais si je peux tenir quelque chose, dites-le-moi. »'
  },
  wanda: {
    mood: 35, intro: 'Wanda Zielinski redresse un clou tordu. Elle en a mille tout neufs, dans un tiroir. « Ceux-là n’ont rien fait », dit-elle. Elle vous sert un café sans vous demander votre avis. La cuillère tient debout.',
    nodes: [
      N('w1', 1, 'Où étiez-vous, mardi soir ?', 'Ici. Je faisais des étagères. Personne ne m’a vue. À part les machines.'),
      N('w2', 1, 'Que s’est-il passé samedi, avec le réservoir n° 2 ?', 'Il s’est vidé. Trois semaines d’oxygène, en quatre minutes. Ça faisait une jolie fumée blanche. Tout le monde a trouvé ça beau, avant de comprendre. [Elle regarde ses mains.]', 10),
      N('w3', 2, 'Pourquoi n’avoir rien dit, pour le joint ?', 'Parce que je suis celle qui répare. Si c’est moi qui casse, il ne reste personne.', 5, { requires: { flags: ['wanda_joint'] } }),
      N('w4', 3, 'Qui d’autre que vous a la clé rouge ?', 'Le commandant. Il la porte autour du cou, sous sa belle chemise. Moi, je la range avec les tournevis. On n’est pas pareils.', 5, { sets: ['wanda_cou'] })
    ],
    presents: [
      Pr('A06', 1, 'Oui, j’ai la clé rouge. J’ai aussi la clé de dix, la clé de douze et la clé de treize. On n’accuse jamais la clé de treize.', { sets: ['wanda_cle'] }),
      Pr('B13', 2, 'C’est mon écriture. … Bon. Samedi, un réservoir qui se vide tout seul. Mardi, un réservoir qui se remplit tout seul. Je me suis dit : « Wanda, tu ne sais plus visser. » Et j’ai caché la bande.', { contradiction: true, sets: ['wanda_bande'], confession: 'partielle' }),
      Pr('B08', 2, 'Trente-huit kilos ? … C’est l’air de la serre. Quelqu’un a mis la serre en sommeil. Avec une clé rouge. Il n’y en a que deux, et la mienne est là. [Elle pose son marteau, très doucement.]', { sets: ['wanda_serre'], mood: 20 }),
      Pr('@plaque', 2, 'Un trou gros comme un grain de riz. Bien rond. De dehors vers dedans. … Un caillou ? C’était un caillou ? Pas mon joint ? [Elle s’assoit sur sa caisse à outils, et elle pleure comme elle répare : à fond.] J’avais changé ce joint jeudi. Depuis samedi, je vous regarde tous, et je me dis : « C’est toi, Wanda. »', { contradiction: true, requiresAsked: 'w2', sets: ['wanda_joint'], confession: 'partielle', mood: 20 }),
      Pr('C10', 3, 'Moi, j’ai entendu un cri ? C’est Gustave qui me l’a raconté, à minuit cinq ! Et lui, il le tenait de Kofi. C’est bien simple : ici, tout le monde l’a entendu, sauf ceux qui étaient à côté.', { sets: ['wanda_rumeur'], mood: 10 }),
      Pr('C07', 3, 'Un bouchon qui ne sert plus à rien, et on l’a revissé bien droit. Moi, je l’aurais laissé pendre. Il n’y a qu’une personne, ici, qui range même ses bêtises.', { sets: ['wanda_antenne'], mood: 10 })
    ],
    tooEarly: '« Revenez avec quelque chose qui se démonte. »',
    default: '« Ça ne me dit rien. Ça grince, au moins ? »'
  },
  selma: {
    mood: 30, intro: 'Le docteur Khoury vous reçoit debout. Derrière elle, un damier, une partie en cours. Elle le cache avec son dos, comme on cache un vase cassé. « Secret médical », dit-elle, avant la première question.',
    nodes: [
      N('s1', 1, 'Où étiez-vous, mardi soir ?', 'Ici. Seule.'),
      N('s2', 1, 'Quelqu’un est-il malade, à la base ?', 'Personne n’est malade. Je l’ai écrit. Je choisis toujours mes mots. Vous devriez les relire.', 5),
      N('s3', 2, 'Dimanche, vous vous êtes disputée avec Iris Belair. Pourquoi ?', 'Elle avait compris quelque chose, toute seule, avec une balance. Je lui ai demandé de n’en parler à personne. Elle m’a répondu : « Je ne vais pas en parler. Je vais tricoter. »', 10, { requires: { flags: ['z:heure'] }, sets: ['selma_dispute'] }),
      N('s4', 3, 'Comment va votre patient n° 3 ?', 'Il dort. Depuis une heure, assis contre un sac de pommes de terre. C’est la première fois depuis avril. Le premier qui le réveille aura affaire à moi.', 0, { requires: { flags: ['selma_dames'] } })
    ],
    presents: [
      Pr('A14', 1, '« Un souffle qui grandit. » … Secret médical. Et félicitations. Non. Je n’ai pas dit « félicitations ». Barrez.', { sets: ['selma_souffle'] }),
      Pr('B04', 2, 'Bon. Je n’étais pas seule. J’étais avec le patient n° 3. Vous avez mon registre, vous avez la terre sous ses ongles, et vous avez des yeux. Moi, je n’ai rien dit. … Il triche, vous savez. Je le laisse gagner. C’est le traitement.', { contradiction: true, requiresAsked: 's1', sets: ['selma_dames'], confession: 'partielle' }),
      Pr('B01', 2, 'Vingt-six minutes avant le sas. J’ai recompté trois fois, et j’ai pensé à Milan. Allez le lui dire. Ça, ce n’est pas un secret médical.', { sets: ['selma_milan'] }),
      Pr('C08', 3, 'J’ai découpé le nom avec les ciseaux à pansements. Je peux vous dire une seule chose. Samedi, à 18 h 02, nous écoutions un cœur. Cent quarante battements par minute. C’est le plus joli bruit de toute la base.', { sets: ['selma_coeur'], mood: 10 })
    ],
    tooEarly: '« Secret médical. »',
    default: '« Secret médical. … Non, là, c’est vrai, je n’en sais rien. »'
  },
  gustave: {
    mood: 30, intro: 'Gustave Pommier arrose une tomate à la petite cuillère. « Depuis samedi, on partage », explique-t-il à la tomate. Il a de la paille sur son pull. Il suit votre regard, et l’enlève. « C’est… la mode. »',
    nodes: [
      N('g1', 1, 'Où étiez-vous, mardi soir ?', 'Au lit. Je dors beaucoup. C’est bien simple, je ne fais que ça. [Il a des cernes jusqu’au menton.]'),
      N('g2', 1, 'Qu’y a-t-il dans la réserve ?', 'Des pommes de terre. … Elles n’aiment pas qu’on allume. N’allumez pas.'),
      N('g3', 2, 'Que faisait Iris Belair dans la serre, le soir ?', 'Elle s’asseyait près de la ruche. Elle disait que ça ronronnait. Mardi, je l’ai vue passer avec deux tasses. J’ai cru qu’il y en avait une pour moi.', 10, { requires: { flags: ['z:heure'] }, sets: ['gustave_tasses'] }),
      N('g4', 3, 'Pourquoi avoir voté contre, à midi ?', 'Parce qu’un jour, on vote pour laisser un homme derrière une porte. Et le lendemain, on demande à qui est la poule.', 5, { requires: { flags: ['gustave_poule'] }, sets: ['gustave_vote'] })
    ],
    presents: [
      Pr('A11', 1, 'Elle a écrit « de vrais œufs » ? … C’était de la poudre. De la très bonne poudre.', { sets: ['gustave_oeufs'] }),
      Pr('B02', 2, 'Un gramme toutes les dix minutes. Voilà. Dénoncée par un filtre. Elle s’appelle Gagarine. Elle est venue dans un œuf, et l’œuf dans ma chaussette. Un gramme ! Ne le dites pas au commandant. Quand l’air manque, on commence toujours par les poules.', { contradiction: true, requiresAsked: 'g2', sets: ['gustave_poule'], confession: 'partielle' }),
      Pr('B04', 2, 'De la terre sous les ongles. Sur la Lune, évidemment, il n’y a pas trente-six suspects. … Ma femme m’appelait tous les soirs, à 22 h 25. Depuis avril, à 22 h 25, il n’y a plus que l’heure. Alors le docteur sort le damier. Elle me laisse gagner. Elle croit que je ne le vois pas.', { contradiction: true, requiresAsked: 'g1', sets: ['gustave_dames'], confession: 'partielle', mood: 20 }),
      Pr('B09', 2, 'Elle les a enfermées avec ses doigts. Elle a eu le temps de faire ça. Et pas celui de sortir. [Il pose la petite cuillère.] Il n’en manque presque aucune, vous savez. Je les ai comptées. Il faut bien que quelqu’un compte, maintenant.', { sets: ['gustave_ruche'], mood: 20 }),
      Pr('@mouchoir', 2, 'Elle ramasse tout ce qui est blanc. Elle croit que ce sont des œufs, et elle les couve. Ça, ce n’est pas à moi. Moi, je me mouche dans ma manche.', { sets: ['gustave_mouchoir'] }),
      Pr('C09', 3, 'C’est moi qui l’ai trouvée, sous la deuxième tasse. Elle était propre, la tasse. Personne n’y a bu. … Un tilleul. Elle lui offrait un tilleul.', { sets: ['gustave_lettre'], mood: 15 })
    ],
    tooEarly: '« Je n’ai rien vu, rien entendu, et surtout rien caché. »',
    default: '« Demandez aux tomates. Elles sont plus bavardes que moi. »'
  },
  ulysse: {
    mood: 25, intro: 'Ulysse Santerre se lève, ferme le bouton de sa veste, et vous remercie d’être rentrés. Sur son bureau, une photo dans un cadre : la Tortue, un matin de soleil. Il n’y en a pas d’autre. « Prenez votre temps, dit-il. Enfin. Ce qu’il en reste. »',
    nodes: [
      N('u1', 1, 'Où étiez-vous, mardi soir ?', 'Dans la coupole. Je regardais la Terre. Tous les soirs. C’est ma télévision.'),
      N('u2', 1, 'Parlez-nous de ce cri.', 'Bref. Aigu. Dans l’interphone. J’ai compris tout de suite. … Personne ne devrait entendre ça.', 5),
      N('u3', 1, 'Vous n’êtes pas rentré sur Terre depuis quatorze ans ?', 'Je n’ai pas eu le temps. Et puis, là-bas, on pèse six fois plus lourd.', 10),
      N('u4', 2, 'Qui peut vider une pièce de son air ?', 'Wanda. Elle a la clé rouge. … Moi aussi, c’est vrai. On oublie toujours ce qu’on a autour du cou.', 10, { requires: { flags: ['z:heure'] } }),
      N('u5', 3, 'Il est temps de dire ce qui s’est passé.', 'Samedi, Rémi a dit : « On vous ramène tous à la maison. » Il était si content. J’ai éteint la lampe de la cabine, et j’ai pensé : quelle maison ? Il manquait deux jours. Deux jours, et la Tortue devenait un village. Un endroit d’où personne ne peut vous faire partir. Mardi, Iris avait posé deux tasses. Je la voyais, derrière la vitre. Elle regardait l’autre porte, celle par où arrivent les gens. Je suis resté dix minutes, la main sur la clé. Je me disais : si j’entre, je rentre. … Je ne suis pas entré.', 40, { requires: { flags: ['ulysse_photo', 'ulysse_cri', 'ulysse_antenne'] }, sets: ['ulysse_aveu'] })
    ],
    presents: [
      Pr('A09', 1, 'Le sas était vide à 23 h 10 ? Alors, c’était 23 h 09. Ou 23 h 08. On ne regarde pas sa montre, quand quelqu’un crie.', { contradiction: true, requiresAsked: 'u2', sets: ['ulysse_cri'] }),
      Pr('A08', 1, '« Le vide ne transporte aucun son. » Oui. Je l’apprends aux nouveaux. … C’est peut-être dans ma tête que je l’ai entendu, alors.', { contradiction: true, requiresAsked: 'u2', sets: ['ulysse_cri'] }),
      Pr('A06', 1, 'Le couloir technique, la clé rouge. Je suis le commandant. J’ai aussi la clé du placard à balais.', { sets: ['ulysse_cles'] }),
      Pr('A12', 1, '348 ? Le manuel dit 336. … Iris me l’avait peut-être dit. Je n’écoutais pas toujours ses chiffres.', { contradiction: true, sets: ['ulysse_336'] }),
      Pr('B04', 2, 'Une écharde. [Il met la main droite dans sa poche.] … Du bois ? Oui, il y en a. La table du carré. Enfin, le bord.', { contradiction: true, sets: ['ulysse_main'] }),
      Pr('B08', 2, 'C’est une procédure normale. On regarde par la vitre, on vérifie qu’il n’y a personne. … On vérifie.', { sets: ['ulysse_vitre'], mood: 15 }),
      Pr('B09', 2, 'Deux tasses ? Elle attendait quelqu’un, on dirait. [Il redresse le cadre, qui était déjà droit.]', { sets: ['ulysse_tasses'], mood: 10 }),
      Pr('C02', 3, 'Zéro gramme. Ces filtres sont vieux. … Je respire très peu, quand je regarde la Terre.', { contradiction: true, requiresAsked: 'u1', sets: ['ulysse_photo'], mood: 20 }),
      Pr('C06', 3, 'L’Afrique. … Elle est belle, n’est-ce pas ? Je n’avais pas pensé qu’elle donnait l’heure.', { contradiction: true, requiresAsked: 'u1', sets: ['ulysse_photo'], mood: 25 }),
      Pr('C07', 3, 'Revissé bien droit, oui. On m’a appris à laisser les choses propres. … Je parle de celui qui a fait ça.', { contradiction: true, sets: ['ulysse_antenne'], mood: 25 }),
      Pr('C01', 3, 'La voix de Rémi. Il a fait mettre des couvertures. … Les autres l’ont entendu ?', { contradiction: true, sets: ['ulysse_antenne'], mood: 25 }),
      Pr('C05', 3, 'Un fusible dans une boîte à boutons. Je ne savais pas où le ranger. Il n’y a pas de boîte pour ça.', { contradiction: true, sets: ['ulysse_antenne'], mood: 25 }),
      Pr('C03', 3, 'Mille jours. À la signature, tout le monde a ri. Un village sur la Lune ! Moi, je n’ai pas ri. Je me suis dit : enfin une adresse.', { sets: ['ulysse_village'], mood: 20 }),
      Pr('C09', 3, '[Il lit. Il relit. Il retourne l’enveloppe, et une petite clé tombe dans sa main.] Elle était où, cette lettre ? … Sous la tasse. Sous ma tasse. Il suffisait d’entrer.', { sets: ['ulysse_lettre'], mood: 40 })
    ],
    tooEarly: '« Vous avez fait cent vingt kilomètres. Asseyez-vous. Respirez. »',
    default: '« Je préfère ne pas m’avancer. »'
  },
  apolline: {
    mood: 35, intro: 'Apolline Marelle porte un pull où l’on tiendrait à deux. Sur la table de la radio, une marguerite dans un verre. À côté, une marguerite un peu plus vieille. Il y a douze verres. « C’est… pour l’humidité », dit-elle.',
    nodes: [
      N('a1', 1, 'La Terre a-t-elle appelé, mardi, à 23 h 06 ?', 'Non. Le journal radio, c’est moi qui le tiens. … Je l’aurais noté.'),
      N('a2', 1, 'Comment est Céleste ?', 'Gentille. Un peu bavarde. Elle fait ce qu’elle peut.', 10),
      N('a3', 2, 'Qui pose une marguerite devant votre porte, chaque soir ?', 'Quelqu’un qui tousse avant de s’en aller. … Je n’ouvre pas. Je voudrais bien. Mais il me manque une phrase, et je ne sais lire que celles des autres.', 10, { requires: { flags: ['z:heure'] }, sets: ['apolline_fleur'] }),
      N('a4', 3, 'Racontez-nous Céleste.', 'Samedi soir, Ulysse est venu. Il m’a dit : « L’antenne est cassée. Si tu le leur dis, ils auront peur. Et la peur, ça respire deux fois plus vite. » Il m’a dit : « Ta voix, c’est de l’air. » Alors j’ai inventé Céleste. Je lui ai donné un prénom, un rire, et de la pluie. Vous veniez tous lui souhaiter bonne nuit. Mardi, à 23 h 05, il m’a appelée. « Le sas est vide. Fais récupérer son air. » Je l’ai répété. C’est tout ce que j’ai fait. Je l’ai répété, et j’ai dit : « Bonne nuit, Milan. »', 35, { requires: { flags: ['apolline_appel', 'apolline_voix'] }, sets: ['apolline_aveu'] })
    ],
    presents: [
      Pr('A07', 2, 'Oui, c’était l’appel de ce matin. Bien reçu, bien ran… Bien reçu.', { sets: ['apolline_tic'], mood: 15 }),
      Pr('B03', 2, 'D’où sort cet enregistrement ? … Alors la Terre a appelé, oui. Je n’ai pas entendu. Je devais dormir. … Non. Je ne dormais pas. Laissez-moi, s’il vous plaît.', { contradiction: true, requiresAsked: 'a1', sets: ['apolline_appel'], mood: 25 }),
      Pr('B12', 2, 'Elle chronométrait même ça ? [Elle sourit, et ses yeux se remplissent.] Rien ne lui échappait.', { sets: ['apolline_silences'], mood: 20 }),
      Pr('C13', 3, 'Vingt mètres. … Oui. C’est à peu près ça, entre la Terre et la Lune, quand on ferme bien la porte.', { contradiction: true, sets: ['apolline_voix'], mood: 30 }),
      Pr('C07', 3, 'Débranchée à la main ? Non. C’est une pierre. Il m’a dit : une pierre. … Il me l’a dit en me regardant dans les yeux.', { contradiction: true, sets: ['apolline_doute'], mood: 25 }),
      Pr('C01', 3, 'Un vaisseau ? Au-dessus de nous ? Depuis mardi ? … J’ai dit « pas avant dix jours ». Je l’ai dit à Kofi. Avec ma plus jolie voix.', { sets: ['apolline_vaisseau'], mood: 30 }),
      Pr('C04', 3, '[Elle lit les points avec les doigts, sans regarder.] Elle lui a dit bonjour. … C’est la première personne qui lui dit bonjour.', { sets: ['apolline_couverture'], mood: 15 }),
      Pr('C08', 3, 'Selma vous l’a donnée ? Ne le dites pas à Milan. Pas vous. Moi. Je vais trouver la phrase. … Vous croyez qu’il y a une bonne phrase ?', { contradiction: true, sets: ['apolline_bebe'], confession: 'partielle', mood: 15 })
    ],
    tooEarly: '« Je dois préparer l’émission de ce soir. … Il y aura une émission, ce soir ? »',
    default: '« Moi, je ne fais que lire ce que les autres ont écrit. »'
  },
  kofi: {
    mood: 25, intro: 'Kofi Mensah vous présente Bernard. Bernard est un caillou. « Trois milliards d’années, et pas une ride ! » Il rit. Puis il lève les yeux vers la verrière, très vite, comme on regarde s’il pleut.',
    nodes: [
      N('k1', 1, 'Où étiez-vous, mardi soir ?', 'Au lit. Je dormais.'),
      N('k2', 1, 'Vous aviez demandé une part d’air de plus ?', 'Une petite. Au cas où. J’ai deux filles. Iris m’a dit : « La même pour tout le monde, Kofi. Mais la tienne, je la surveille moi-même. » Depuis, je dormais mieux.', 10),
      N('k3', 2, 'Que regardez-vous, là-haut ?', 'Les étoiles. C’est bien, les étoiles, ça ne bouge pas. … Normalement, ça ne bouge pas.', 10, { sets: ['kofi_ciel'] }),
      N('k4', 3, 'Qu’allez-vous dire à vos filles ?', 'Que Papa a vu le vaisseau avant tout le monde, et qu’il a cru que c’était dans sa tête. Elles vont se moquer de moi pendant dix ans. … Dix ans ! Vous vous rendez compte ?', 0, { requires: { flags: ['kofi_etoile'] } })
    ],
    presents: [
      Pr('A01', 1, 'Quatre voix contre deux. Moi, j’ai voté pour. J’ai regardé ma main en l’air, et je ne l’ai pas reconnue.', { sets: ['kofi_vote'], mood: 15 }),
      Pr('@plaque', 2, 'Une poussière de l’espace ! Un grain de riz, à vingt kilomètres par seconde ! Regardez ce bord, il est magnifique ! … Pardon. C’est à cause d’elle qu’on en est là. Mais il est magnifique.', { sets: ['kofi_caillou'] }),
      Pr('C12', 3, 'Vous l’avez regardée jusqu’au bout ? … Elles ont onze et huit ans. Je leur ai dit : « C’est promis. » On ne dit pas ça, quand on n’est pas sûr. Alors j’ai laissé la vidéo en attente. Comme moi.', { contradiction: true, requiresAsked: 'k1', sets: ['kofi_video'], confession: 'partielle', mood: 20 }),
      Pr('C11', 3, 'Toutes les deux heures, phares allumés. … Donc je ne suis pas fou. Donc il y a quelqu’un. [Il enlève ses lunettes, les essuie, les remet, les enlève.] Excusez-moi. J’ai de la poussière de Lune dans les deux yeux.', { contradiction: true, requiresAsked: 'k3', sets: ['kofi_etoile'], mood: 20 })
    ],
    tooEarly: '« Je ne sais pas. Demandez à Bernard. »',
    default: '« C’est moins vieux que mes cailloux, en tout cas. »'
  }
};

const SUS = [['milan', 'Milan Novak'], ['wanda', 'Wanda Zielinski'], ['selma', 'Selma Khoury'], ['gustave', 'Gustave Pommier'], ['ulysse', 'Ulysse Santerre'], ['apolline', 'Apolline Marelle'], ['kofi', 'Kofi Mensah']];
export const accusation = {
  intro: 'Mercredi, 17 h passées. Sous le plancher du carré, la porte du refuge est ouverte. Wanda a fini ses étagères. Huit bonnets tricotés attendent, chacun sur son crochet : Iris les avait accrochés elle-même, lundi. Il n’en manque pas un. À la radio, la Terre écoute. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Iris Belair ?', points: 30, choices: SUS, answer: 'ulysse' },
    { id: 'complice', text: 'Qui a aidé {qui}, même sans le vouloir ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS], answer: 'apolline' },
    { id: 'comment', text: 'Comment est-elle morte ?', points: 10, choices: [['sas', 'Dans son scaphandre, quand Milan Novak a vidé le sas'], ['laine', 'Son scaphandre fuyait, à cause d’un brin de laine'], ['sommeil', 'La pièce où elle se trouvait a été vidée de son air, avec la clé rouge'], ['piqures', 'À cause des piqûres d’abeilles']], answer: 'sommeil' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['sas', 'Dans le sas'], ['serre', 'Dans la serre'], ['couloir', 'Dans le couloir technique'], ['reserve', 'Dans la réserve'], ['dehors', 'Dehors, sur la Lune']], answer: 'serre' },
    { id: 'quand', text: 'À quelle heure exacte ?', points: 10, choices: [['t2225', '22 h 25'], ['t2244', '22 h 44'], ['t2301', '23 h 01'], ['t2310', '23 h 10'], ['t2311', '23 h 11']], answer: 't2244' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['air', 'Pour avoir une part d’air de plus'], ['joint', 'Parce qu’elle savait qui avait mal réparé le réservoir n° 2'], ['retour', 'Pour cacher l’ordre de rentrer sur Terre, et garder la base ouverte'], ['poule', 'Pour protéger ce qui respire dans la réserve'], ['jalousie', 'Par jalousie, à cause de Milan Novak']], answer: 'retour' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['lettre', 'On a écrit une fausse lettre d’adieu'], ['horloge', 'On a retardé toutes les horloges de la base'], ['vol', 'On a fait croire à un vol de bouteilles d’oxygène'], ['sas', 'On l’a habillée d’un scaphandre et portée dans le sas, sans lumière, puis on l’a fait vider par quelqu’un d’autre']], answer: 'sas' }
  ]
};

export const solution = {
  summary: 'Ulysse Santerre, commandant de la Tortue, a tué Iris Belair le mardi 21 janvier 2042 à 22 h 44, dans la serre, en vidant la pièce de son air avec la clé rouge. Trois jours plus tôt, la Terre avait donné l’ordre de rentrer et envoyé un vaisseau, la Cigogne. Il était seul à la radio. Il n’a rien dit. Il a débranché l’antenne, retiré le fusible de la balise, et attendu la fin du millième jour : ensuite, plus personne ne pouvait fermer la base. Pour que nul ne remarque le silence, il a demandé à Apolline Marelle de jouer la voix de la Terre. Elle croyait protéger tout le monde. Iris, elle, chronométrait les silences. Elle avait compris. Mardi soir, elle l’attendait près de la ruche, avec du thé et une lettre. Il est resté dix minutes derrière la vitre, puis il a tourné la clé. Il a mis un scaphandre à Iris, l’a portée dans le sas, et a fait donner par « Céleste » l’ordre de le vider. Milan Novak a obéi. Il n’avait tué personne.',
  how: 'La clé rouge met une pièce « en sommeil » : la porte se verrouille, et tout l’air s’en va en une minute (B08). Le réservoir n° 1 gagne 38 kg à 22 h 44 : c’est exactement l’air de la serre (B13).',
  why: 'Samedi, la Terre ordonne le retour (C01). Si l’ordre est connu avant la fin du jour 1000, la base ferme pour toujours (C03). Ulysse, que personne n’attend sur Terre depuis quatorze ans (C11), cache le message, débranche l’antenne (C07) et retire le fusible de la balise (C05). Iris lui laisse jusqu’au lendemain midi pour parler (C09).',
  when: '22 h 44 : il manque 21 g dans le filtre général, soit trente minutes d’une personne avant 23 h 14 (A12, A08). Le filtre de la serre s’arrête à 22 h 44 (B02).',
  staging: 'De 22 h 57 à 23 h 04, dans le sas où il a dévissé la lampe (A05, A09, B02), Ulysse met à Iris son scaphandre, pris dans la serre (A10), dont la cartouche est restée neuve (A03). À 23 h 05, depuis le couloir technique, il appelle Apolline ; à 23 h 06, « Céleste » demande à Milan de vider le sas (C13, B03). Puis il invente un cri et un calcul faux, à partir de 336 (A01).',
  twist: 'Céleste n’a jamais existé. La Terre était débranchée depuis trois jours, et un vaisseau tournait au-dessus de vos têtes, phares allumés, sans que personne ose croire à ce qu’il voyait. Quant au « souffle de trop » que tout le monde cherchait, il y en avait deux : une poule, et un bébé. Iris les avait trouvés tous les deux. Elle n’a dénoncé personne. Elle a tricoté.',
  chain: [
    'Le loquet du dos est fermé et la cartouche est neuve (A03, A08) : on a mis ce scaphandre à Iris, et elle n’y a jamais respiré.',
    'Le sas est vide à 23 h 10 (A09) ; sans air, pas de son (A08) : le cri de 23 h 11 (A13) est impossible.',
    'La base respire 348 g par heure, et non 336 (A12, A14). Il manque 21 g : Iris a cessé de respirer à 22 h 44. Milan n’a tué personne.',
    'À 22 h 44, le réservoir n° 1 gagne 38 kg, l’air de la serre (B13, B08). Un sol en losanges, du pollen, un ballon éclaté (B01, B09) : elle est morte dans la serre.',
    'De 22 h 34 à 22 h 54, quelqu’un respire dans le couloir technique, derrière la vitre (B02). Il faut la clé du couloir et la clé rouge : seuls Ulysse Santerre et Wanda Zielinski ont les deux (A06).',
    'Wanda est à sa presse, les deux mains sur les boutons, de 22:31 à 23:05 (C13), et le filtre de l’atelier le confirme (C02). Il reste Ulysse.',
    'Il se dit dans la coupole : personne n’y respire (C02), et sa photo montre la Terre de midi (B10, C06). La piqûre de sa main droite (B04) vient de l’abeille prise dans le col d’Iris ; le test ADN du mouchoir le confirme.',
    'Céleste répond en une seconde, et non en 2,6 (A08, B03, B12) : elle est à la base. Tous ses appels tombent pendant les tours de garde d’Apolline Marelle (C13), et celui de 23 h 06 part de la cabine radio.',
    'Samedi à 18 h 02, Ulysse est seul à la radio (C13) quand arrive l’ordre de rentrer (C01). À 18 h 20, il est seul dehors, et l’antenne est débranchée à la main (C07). Il manquait deux jours pour que la base devienne un village (C03).'
  ],
  eliminations: [
    { suspect: 'milan', pieces: ['A09', 'A06', 'B02'], reason: 'Son empreinte le place au vestiaire toutes les dix minutes, et le filtre du vestiaire ne s’arrête jamais. Il n’a ni la clé du couloir technique, ni la clé rouge. Quand il a vidé le sas, Iris ne respirait plus depuis vingt-six minutes.' },
    { suspect: 'wanda', pieces: ['C13', 'C02'], reason: 'Elle a les deux clés, mais elle fabrique 68 pièces de 22:31 à 23:05, une toutes les 30 secondes, avec ses deux mains et ses empreintes. Le filtre de l’atelier compte une personne sans interruption.' },
    { suspect: 'selma', pieces: ['B04', 'C02', 'A06'], reason: 'Elle joue aux dames avec Gustave de 22 h 25 à 23 h 14 : l’infirmerie respire pour deux. Elle n’a pas la clé du couloir technique.' },
    { suspect: 'gustave', pieces: ['B04', 'C02', 'A06'], reason: 'Patient n° 3, la terre sous les ongles : il joue aux dames à l’infirmerie. Il n’a pas la clé rouge.' },
    { suspect: 'kofi', pieces: ['C12', 'C02', 'A06'], reason: 'Il se filme au carré, sans coupure, de 22:36 à 23:06. Il n’a pas la clé du couloir technique.' },
    { suspect: 'apolline', pieces: ['B07', 'C02', 'A06', 'C13'], reason: 'Elle n’a pas tué : elle lit en direct, et répond à votre message à 22 h 47. Elle n’a pas la clé du couloir technique. Mais c’est elle, « Céleste » : elle a transmis l’ordre de vider le sas, sans savoir ce qu’il y avait dedans.' }
  ],
  redHerrings: [
    { what: 'Milan Novak, qui a vidé le sas (A01, A10).', resolution: 'Iris ne respirait plus depuis vingt-six minutes (A12), et il a bien reçu un ordre (B03).' },
    { what: 'Le calcul du commandant : 23 h 01 (A01).', resolution: 'Il part de 336, le chiffre du manuel. Le filtre dit 348 (A12, A14).' },
    { what: 'Le brin de laine dans le joint du cou (A01, A03).', resolution: 'Il a été coincé par celui qui l’a habillée. La cartouche prouve qu’elle n’a rien respiré.' },
    { what: 'Wanda Zielinski, ses clés et ses mensonges (B05, B13).', resolution: 'Elle croyait avoir causé la fuite du réservoir n° 2. C’était une poussière de l’espace.' },
    { what: 'Gustave Pommier et la réserve (B06, B02).', resolution: 'Il y cachait une poule.' },
    { what: 'La marguerite volée (B06, A10).', resolution: 'Milan la dépose chaque soir devant la porte d’Apolline.' },
    { what: 'Ce que Kofi Mensah voit dans le ciel (B11, C12).', resolution: 'La Cigogne, qui passe toutes les deux heures, phares allumés (C11).' }
  ],
  epilogue: [
    'À 18 h, la porte du refuge ne s’est pas fermée. Wanda a remis le fusible, et la balise s’est allumée. À 19 h 05, une étoile a cessé de clignoter, elle a grossi, et elle s’est posée. Ulysse Santerre a demandé qu’on le laisse là. Personne n’a répondu. Milan Novak est allé chercher son scaphandre. Il l’a aidé à l’enfiler, et il a fermé le loquet, dans le dos. « On compte tout le monde », a-t-il dit.',
    'Au moment de partir, un sac de pommes de terre s’est mis à caqueter. Gagarine en est sortie, elle a battu des ailes, et elle a fait trois fois le tour du carré. Sur la Lune, les poules volent. Personne ne l’avait prévenue. Dans le vestiaire du sas, Apolline Marelle avait enfin trouvé sa phrase. Milan a répondu tout de suite. Pas deux secondes et six dixièmes : tout de suite.',
    'La maison d’Iris Belair a une chambre d’amis, un tilleul, et maintenant une ruche. La deuxième clé, Milan l’a portée à Ulysse Santerre, en prison. « C’est dans longtemps, a-t-il dit. Mais elle avait déjà fait le lit. » Au mois de juin, à Clairvoix, un matin de grand soleil, un bébé est né sous une couverture jaune trop petite pour un lit. Trois kilos deux cents, et cette fois, sans diviser par six. On l’a appelée Iris. Elle a crié. Tout le monde l’a entendue.'
  ]
};

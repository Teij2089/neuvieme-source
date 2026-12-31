// À tour de rôle — interrogatoires, accusation, solution.
import { SUS } from './puzzles.mjs';
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });
const TIC = { tell: true }; // la figurine porte sa bague à ses lèvres : la phrase est arrangée

export const interrogations = {
  amaury: {
    mood: 30, intro: 'Amaury de Vireval est assis sur une marche, sa couronne sur les genoux. Elle est en carton doré, elle a pris l’eau en 2032. Il parle comme un duc pendant trois phrases, puis il bâille, et il redevient un homme de quarante-six ans qui a un toit.',
    nodes: [
      N('a1', 1, 'Où étiez-vous, hier soir, de 21 h 30 à 22 h 15 ?', 'À table. J’ai fait mon discours, on a applaudi, on a dansé. Je n’ai pas quitté la table. [Il bâille.] Pardon. C’est l’altitude.'),
      N('a2', 1, 'Que voulait vous dire Aliette Sauvan ?', 'Elle préparait quelque chose pour dimanche, à onze heures. Elle m’a demandé une plaque de laiton, et la main-d’œuvre pour la visser. J’ai dit : « Que fête-t-on ? » Elle a dit : « Une erreur. » Je n’ai pas insisté. Dans cette maison, on a l’habitude d’en fêter.', 0, { sets: ['amaury_plaque'] }),
      N('a3', 1, 'Vous n’avez vu personne, dans l’escalier ?', 'Personne. Edwige montait devant, à cause du hennin. J’ai compté les marches à voix haute, sans m’en rendre compte. On fait tous cela, ici. J’étais à soixante-douze quand j’ai vu la vitrine.', 5, { sets: ['amaury_escalier'] }),
      N('a4', 2, 'Le second escalier. Vous n’en saviez rien ?', 'Mon grand-père disait qu’il entendait marcher Marguerite de Vireval, morte en 1402. On lui a acheté des boules de cire. [Il se passe la main sur la figure.] Dix-neuf générations, et il a fallu une institutrice à la retraite pour compter les fenêtres.', -5, { sets: ['amaury_ancetre'] }),
      N('a5', 3, 'Aliette Sauvan se méfiait de quelqu’un. Pourquoi ne vous l’a-t-elle pas dit ?', 'Parce que j’aurais appelé l’assurance, et que l’assurance aurait fermé la tour. Elle aurait eu raison de se taire, et j’aurais eu raison de crier. [Un temps.] J’étais dans la cour, au téléphone, à vingt mètres d’elle. Je parlais de goutte-à-goutte.', -15, { requires: { flags: ['amaury_entrepot'] }, sets: ['amaury_regret'] })
    ],
    presents: [
      Pr('A12', 1, '[Il écoute jusqu’au bout, les yeux fermés.] « Duval », oui. C’est le nom de jeune fille de ma mère. Quatre nuits par semaine, je range des cartons, de dix heures à six heures. Je suis assez bon, vous savez. Le toit, c’est quarante mille ardoises. J’en suis à onze mille. … Ne le dites pas aux invités.', { contradiction: true, requiresAsked: 'a1', sets: ['amaury_entrepot'] }),
      Pr('A14', 1, 'Quatre-vingt-dix mille euros, oui. On me dit que c’est un mobile. Mais la prime est versée à la commune. Moi, je n’ai droit qu’à la vitrine.', { sets: ['amaury_assurance'] }),
      Pr('A11', 1, 'Cent cinquante-six marches ? Le maçon aura gonflé la note. Les maçons gonflent toujours la note. [Il réfléchit.] Il aurait gonflé les fenêtres aussi ?', { mood: 0 }),
      Pr('B07', 2, 'Edwige le savait ? Et Aliette ? Et moi, je paie l’assurance d’une copie depuis avril ? [Il rit, puis il s’arrête.] Elles ont voulu m’épargner un souci. C’est gentil. C’est ce qui me tue. … Pardon. Je choisis mal mes mots.', { mood: 10, sets: ['amaury_copie'] }),
      Pr('B11', 2, 'Mon discours. Mon Dieu, qu’il est long. [Il s’entend dire : « Où est Aliette ? »] Arrêtez la bande, s’il vous plaît.', { mood: -10 }),
      Pr('C05', 3, '« Escalier de Côme. » C’était cela, la plaque. Je l’ai dans mon tiroir depuis mardi, dans du papier journal. Je n’ai pas lu, elle m’avait fait promettre. [Un très long silence.] Il m’a demandé, vendredi, ce qu’il y avait dans le paquet. J’ai répondu : « Une surprise. »', { mood: 15, sets: ['amaury_surprise'] })
    ],
    tooEarly: '« Un duc ne répond pas à cela. … Moi non plus, d’ailleurs. Pas encore. »',
    default: '« Je le ferai encadrer. Je n’ai pas d’autre idée. »'
  },

  sidonie: {
    mood: 45, intro: 'Sidonie Maury se tient près de la porte, le plus près possible du dehors. Une chouette est posée sur la poutre, au-dessus d’elle, et vous regarde. Sidonie, elle, regarde ses mains. Quand elle ne fait pas attention, son poing gauche se lève tout seul.',
    nodes: [
      N('s1', 1, 'Où étiez-vous, hier soir, de 21 h 30 à 22 h 15 ?', 'À la volière. Je pesais mes oiseaux. Je l’ai écrit sur l’ardoise. [À la chouette :] N’est-ce pas ? [La chouette tourne la tête de l’autre côté.]'),
      N('s2', 1, 'Vous vous entendiez bien avec Aliette Sauvan ?', 'Elle m’apportait des questions d’enfants. « Est-ce que les faucons ont le vertige ? » Je lui répondais par écrit. En février, quand le toit de la volière s’est envolé, elle est restée trois nuits avec moi, à tenir une bâche. Elle comptait les heures à voix haute.', -5, { sets: ['sidonie_bache'] }),
      N('s3', 1, 'Pourquoi levez-vous le poing ?', 'Je lève le poing ? [Elle le baisse.] C’est l’habitude. Huit heures par jour, il y a quelqu’un dessus. Quand il n’y a personne, il se sent seul.', 0, { sets: ['sidonie_poing'] }),
      N('s4', 2, 'Votre chouette s’est posée sur le Chevalier, hier soir.', 'Berthe ? … Elle se pose sur n’importe quoi. Une armoire. Un curé. [Elle ne vous regarde pas.] Elle ne se trompe jamais, d’habitude.', 10, { requires: { seen: ['B09'] }, sets: ['sidonie_berthe'] }),
      N('s5', 3, 'Qui vous a demandé de mettre l’armure ?', 'Côme. Vendredi. Il m’a dit : « Tristan a mal au dos. D’habitude, c’est moi qui le remplace, mais demain j’ai trop de lumières. Trente minutes, personne ne le saura, et lundi on parle de ta volière. » Il était gentil. À la cave, il m’a réglé les sangles, et il m’a tenu la porte du placard. Il a dit : « Je file à la régie. » [Son poing se lève.] J’ai monté mes vingt-quatre marches, et je l’ai entendu, derrière moi, dans le noir. J’ai cru que c’était l’écho. L’écho attendait que j’aie fini.', -20, { requires: { flags: ['sidonie_armure', 'z:armure'] }, sets: ['sidonie_aveu'] })
    ],
    presents: [
      Pr('A08', 1, '« Il sent la plume. » [Elle rougit.] Les enfants ont beaucoup d’imagination. C’est joli, une pâquerette.', { mood: 10, sets: ['sidonie_plume'] }),
      Pr('A13', 1, 'Des dagues, moi ? J’ai un couteau pour la viande des buses. Il est en plastique. Elles n’aiment pas le bruit du métal.'),
      Pr('B12', 2, 'La balance donne l’heure ? [Elle prend le ticket. Elle le lit deux fois.] Bon. J’avais fini à neuf heures moins cinq. Le 21 h 50, je l’ai écrit après. On m’avait demandé de rendre un service, et de ne pas le dire. J’ai promis. Ne me demandez pas à qui, je tiens mes promesses, c’est à peu près tout ce que j’ai.', { contradiction: true, requiresAsked: 's1', sets: ['sidonie_heure'] }),
      Pr('B02', 2, 'Du trente-huit ? Il y a beaucoup de petits pieds, dans ce château. [Elle glisse les siens sous le banc.]', { mood: 10, sets: ['sidonie_pieds'] }),
      Pr('B13', 2, '« Le vent, il a des chaussures ? » [Elle sourit pour la première fois.] Celle-là, Aliette me l’avait montrée. Elle m’avait dit : « Sidonie, je crois que je mens aux enfants. »', { mood: -10 }),
      Pr('C08', 3, 'Un mètre soixante-dix, oui. Et la plume est à Berthe. [Elle s’assied.] J’étais dedans. De la cave à la petite pièce, une tape sur l’épaule, et trente minutes debout. On n’entend rien, là-dessous. On entend son propre souffle. Et la petite m’a donné une fleur. … Je n’ai tué personne. Je ne savais même pas qu’il se passait quelque chose. Je montais la garde, vous comprenez ? **Je montais la garde.**', { contradiction: true, requiresAsked: 's1', mood: 20, sets: ['sidonie_armure'] }),
      Pr('C04', 3, 'Trois cents euros, à mon nom ? La veille ? [Elle relit la date.] Il n’a pas attendu lundi. Il a payé avant. On ne paie avant que quand on a peur de ne plus être là après.', { mood: 10, sets: ['sidonie_grillage'] })
    ],
    tooEarly: '« J’ai promis de ne rien dire. Laissez-moi un peu de temps, je n’ai jamais manqué à ma parole. Je ne sais pas comment on fait. »',
    default: '« Berthe n’a pas d’avis. Moi non plus. »'
  },

  brune: {
    mood: 40, intro: 'Brune Chassagne n’a pas éteint sa forge. Elle vous parle en travaillant, et elle répond avec le marteau quand la question ne lui plaît pas. Elle a trois brûlures anciennes sur l’avant-bras. Elle leur a donné des prénoms.',
    nodes: [
      N('b1', 1, 'Où étiez-vous, hier soir, de 21 h 30 à 22 h 15 ?', 'Ici. Je faisais une fleur de lys devant trente personnes, et il y en a un qui filmait, avec son pouce devant. Les dagues, je les forge, je ne les couche pas. Je n’ai rien fait de spécial avec. [Un coup de marteau.]'),
      N('b2', 1, 'Vos copies pourraient-elles tuer quelqu’un ?', 'Non. Je les ai essayées sur un jambon. Le jambon a gagné. Quand on donne une arme à quarante bénévoles qui boivent de l’hypocras, on arrondit les angles.', -5, { sets: ['brune_jambon'] }),
      N('b3', 1, 'Qui s’intéressait à la Miséricorde ?', 'Tout le monde, pendant cinq minutes. Et puis Côme, un peu plus. Il voulait savoir combien elle pesait, pour son éclairage. [Elle arrête de taper.] Je n’ai jamais compris le rapport.', 5, { sets: ['brune_poids'] }),
      N('b4', 2, 'Pourquoi avoir accepté ?', 'Parce qu’elle me l’a demandé comme on demande une chaise. « Brune, il me faudrait une vieille de rien du tout, et que l’ancienne ait l’air d’une jeune fille. » J’ai poncé six cents ans, en une après-midi. Six cents ans, cela fait un petit tas gris, grand comme cela. Je l’ai gardé dans une boîte d’allumettes.', -15, { requires: { flags: ['brune_polie'] }, sets: ['brune_boite'] }),
      N('b5', 3, 'Vous saviez que la vraie était au râtelier ?', 'Oui. Au piton 7. Je lui avais mis un bouchon de cire, pour qu’elle ne blesse personne. Un bouchon à cinq euros. [Elle regarde le feu.] Samedi, à six heures, Aliette a couru à la costumerie, pour qu’on la laisse au mur. On lui a dit oui. Et on l’a donnée à Côme. J’aurais dû la souder au clou.', -20, { requires: { flags: ['brune_polie', 'z:acte3'] }, sets: ['brune_clou'] })
    ],
    presents: [
      Pr('A14', 1, '« De loin, je m’y tromperais. » C’est le plus beau compliment qu’Edwige ait jamais fait à quelqu’un. Elle ne sait pas que je l’ai lu.', { mood: -5 }),
      Pr('A13', 1, 'De la cire ? Dans la plaie ? [Le marteau reste en l’air.] Quelle couleur, la cire ? … Non. Rien. Je pensais à autre chose.', { mood: 15, sets: ['brune_cire'] }),
      Pr('B05', 2, '[Elle pose le marteau.] Je lui avais dit de la brûler, cette facture. Oui, j’en ai fait une treizième, et je l’ai vieillie. Et l’autre, la vraie… je l’ai rajeunie. J’avais promis de me taire. Et puis j’avais honte. On ne demande pas à une forgeronne d’effacer six siècles.', { contradiction: true, requiresAsked: 'b1', sets: ['brune_polie'] }),
      Pr('B03', 2, '352. [Elle passe le doigt sur la ligne, comme sur une lame.] Bonjour, ma vieille. … Essuyée. Celui qui l’a essuyée n’a pas senti la différence ? Il a une balance à la place du cœur, et elle est déréglée.', { mood: 10, sets: ['brune_balance'] }),
      Pr('C02', 3, 'Le bouchon a sauté du premier coup, évidemment. C’était fait pour les jambons. [Elle essuie ses mains très longtemps.] T L. Je connais cette bague. C’est moi qui l’ai ressoudée, l’hiver dernier.', { mood: 15, sets: ['brune_bague'] })
    ],
    tooEarly: '[Trois coups de marteau.] « Voilà ma réponse. »',
    default: '« C’est du papier. Moi, je travaille le fer. »'
  },

  tristan: {
    mood: 35, intro: 'Tristan Morvan a enlevé le heaume. En dessous, il y a un homme en sueur, qui sourit très fort. Il est debout. Vous lui proposez une chaise, il dit non merci. Vous la lui proposez encore, et il la regarde avec une vraie tendresse.',
    nodes: [
      N('t1', 1, 'Où étiez-vous, hier soir, de 21 h 30 à 22 h 15 ?', 'Dans l’armure. Vingt-huit kilos. Je n’en suis pas sorti de la soirée. Deux petites rondes, pour me dégourdir. C’est un métier, vous savez, de ne pas bouger.'),
      N('t2', 1, 'Vous êtes le seul que la caméra voit entrer dans la tour.', 'Je monte douze marches, je redescends douze marches. C’est la ronde. C’est dans le contrat. [Il cherche un appui.] Aliette m’appelait « mon grand muet ». Elle me racontait sa journée, dans le heaume. Elle croyait que je ne riais pas. Je pleurais de rire, là-dessous.', -5, { sets: ['tristan_muet'] }),
      N('t3', 1, 'Vous êtes tombé d’un hélicoptère ?', 'D’un tout petit hélicoptère. [Il se redresse. Il pâlit.] Tout va bien. C’est de la concentration.', 0, { sets: ['tristan_dos'] }),
      N('t4', 2, 'Votre remplaçant. Vous êtes sûr que c’était lui ?', 'Côme ? Bien sûr. C’est lui qui a eu l’idée, en avril. On ne se parle pas, c’est la règle : une tape sur l’épaule, et il y va. [Il réfléchit.] Hier, la tape était toute petite. Et il a monté les marches très vite, pour un type dans vingt-huit kilos de fer. … L’armure de réserve ne pèse que dix-neuf kilos. J’ai pensé : c’est pour cela.', 5, { requires: { flags: ['tristan_echange'] }, sets: ['tristan_tape'] }),
      N('t5', 3, 'Côme Lagarde dit qu’il était dans l’armure.', 'C’est bien ce que je vous ai dit. [Il s’assied enfin, tout doucement.] Attendez. La réserve, je l’ai essayée, au printemps. Je n’ai pas pu fermer une seule sangle. Et Côme est presque aussi grand que moi. … Alors les autres samedis, comment faisait-il ? [Un temps.] Il laissait les genouillères ouvertes. On se moquait de lui. Hier soir, elles étaient **fermées**.', 0, { requires: { flags: ['tristan_echange', 'z:chevaliers'] }, sets: ['tristan_sangles'] })
    ],
    presents: [
      Pr('A05', 1, 'Un homme en gambison ? Connais pas. Il boite, en plus. [Il ne bouge plus du tout.] Il doit y avoir une foire aux gambisons.', { mood: 15, sets: ['tristan_gambison'] }),
      Pr('A08', 1, '« Il s’est mis à genoux. » [Il a l’air sincèrement surpris.] Moi ? Ah. Oui. Sans doute. Pour une princesse, on trouve la force.', { mood: 10, sets: ['tristan_genou'] }),
      Pr('B10', 2, '« T. M., 38 ans. » Elle avait promis de mettre un pseudonyme. [Il se tient au mur.] Deux vertèbres, en avril. Un cheval qui n’avait pas lu le scénario. Si je le dis, je ne travaille plus. Alors, tous les samedis, à 21 h 38, je me fais remplacer une demi-heure. Je ne suis pas un lâche. Je suis un intermittent.', { contradiction: true, requiresAsked: 't1', sets: ['tristan_echange'] }),
      Pr('B08', 2, 'Vous avez écouté Mélanie ? [Il baisse la tête.] Elle a eu raison avant tout le monde. Elle a toujours raison trois jours trop tôt.', { mood: 5, sets: ['tristan_soeur'] }),
      Pr('C08', 3, 'Une plume ? [Il rit, et il a mal.] Côme éternue dès qu’il voit un oreiller. Il ne va jamais à la volière. Il y a une plume dans **son** gantelet ?', { mood: 5, sets: ['tristan_allergie'] }),
      Pr('C04', 3, 'Trente euros. C’est moi. « Samedi. » Il me faisait un prix d’ami. [Il regarde les autres lignes.] « Avant la première. » Quelle première ?', { mood: 5, sets: ['tristan_premiere'] })
    ],
    tooEarly: '« Le Chevalier ne parle pas. C’est écrit dans la brochure. »',
    default: '« Désolé. Avec la visière, je n’ai pas vu passer grand-chose. »'
  },

  come: {
    mood: 15, intro: 'Côme Lagarde vous a apporté une chaise, et il a baissé un peu la lumière, parce qu’elle vous faisait mal aux yeux. Il voit ces choses-là. Il a gardé son costume de garde, avec les gants. Par-dessus le gant droit, il porte une grosse chevalière de laiton.',
    nodes: [
      N('c1', 1, 'Où étiez-vous, hier soir, de 21 h 30 à 22 h 15 ?', 'À la régie. Vingt et un effets, et pas un raté. [Il porte sa bague à ses lèvres.] Demandez à qui vous voulez : quand la lune s’est allumée, tout le monde a fait « oh ». C’était moi.', 0, TIC),
      N('c2', 1, 'Vous connaissiez Aliette Sauvan depuis longtemps ?', 'Depuis l’école. Elle nous amenait tous ici, au mois de juin. Soixante-douze marches, à voix haute, et un bonbon. [Un temps.] Je n’ai jamais eu le bonbon. Je n’aime pas compter en groupe.', 5, { sets: ['come_bonbon72'] }),
      N('c3', 1, 'Vous qui passez des câbles partout, vous connaissez une autre entrée ?', 'Dans la Vis ? [Il porte sa bague à ses lèvres.] Il n’y a rien, dans ces murs, que du vent et des pigeons. Je le saurais, vous pensez.', 10, { ...TIC, sets: ['come_vent'] }),
      N('c4', 2, 'Le faux mur de la douzième marche. C’est un beau travail.', 'C’est vrai ? [C’est sorti trop vite.] Je veux dire : on me l’a décrit. L’araignée dans le coin, c’est une bonne idée. Personne ne touche un mur où il y a une araignée. [Il porte sa bague à ses lèvres.] C’est quelqu’un de très patient, sûrement.', 15, { ...TIC, requires: { seen: ['B01'] }, sets: ['come_araignee'] }),
      N('c5', 2, 'La lampe de la marche 57. Pourquoi cette couleur ?', 'La couleur ? [Il réfléchit, il ne peut pas s’en empêcher.] Une lampe blanche, au milieu de onze bougies, cela se verrait de la lune. Il faudrait un orange un peu sale. Un 204. [Il porte sa bague à ses lèvres.] Enfin, c’est ce que je ferais. Si on me le demandait.', 15, { ...TIC, requires: { flags: ['z:photo'] }, sets: ['come_204'] }),
      N('c6', 3, 'Que vous a-t-elle dit, en haut ?', '… Elle n’a pas crié. J’avais cette dague de carnaval à la ceinture, je l’ai levée, pour qu’elle recule. Elle a tendu la main. Elle a dit : « Donne, tu vas te couper. » Comme à un gosse. [Il enlève le gant. Sa paume est bandée.] J’avais sept ans. Toute la visite riait. J’ai poussé. C’était un **jouet**. Ce n’était pas possible, c’était un jouet. … Et j’ai senti que cela coupait.', 0, { requires: { flags: ['z:armure', 'z:regie', 'come_chouette', 'labo_gelatine'] }, sets: ['come_aveu'] })
    ],
    presents: [
      Pr('A07', 1, '« C’est le vent. » [Il lit le crayon, en dessous.] Elle a écrit cela ? « Et si ce n’était pas le vent ? » [Il rend la brochure très vite.] Quand ?', { mood: 15, sets: ['come_crayon'] }),
      Pr('A13', 1, 'La vraie ? Ah. Celle de la vitrine, vous voulez dire. [Il porte sa bague à ses lèvres.] C’est logique. Une copie, cela ne coupe pas. Tout le monde le sait. Cela ne peut pas couper.', { ...TIC, mood: 15, sets: ['come_coupe'] }),
      Pr('B13', 2, '[Il lit la page de 2001. Il la relit.] « Il a rougi jusqu’aux oreilles. » … Elle s’en souvenait ? [Il ne porte pas la main à sa bague.] Elle s’en souvenait.', { mood: 25, sets: ['come_souvenir'] }),
      Pr('B03', 2, 'Celle du piton 7 ? [Il porte sa bague à ses lèvres.] Je ne sais plus laquelle j’avais. Elles se ressemblent toutes. C’est le but.', { ...TIC, mood: 15, sets: ['come_piton'] }),
      Pr('B06', 2, 'Jolie photo. [Il compte. On le voit compter.] Elle a du talent, cette petite. À 21 h 43, moi, j’étais à mon pupitre. Je ne regarde jamais dehors, cela abîme les yeux.', { mood: 10 }),
      Pr('C06', 3, '[Il regarde les retards. Zéro, zéro, zéro.] C’est propre, hein ? Le plus dur, c’était le mot « toit ». Il le dit chaque année au même endroit. [Un silence.] D’accord. Je n’étais pas à la régie. Mais je ne vous ai menti que pour un copain : **j’étais dans l’armure**, à la place de Tristan.', { contradiction: true, requiresAsked: 'c1', sets: ['come_armure'] }),
      Pr('C08', 3, 'Une plume. [Il recule sa chaise.] C’est ridicule. [Il porte sa bague à ses lèvres.] Elle devait y être avant. — Et la chouette, monsieur Lagarde ? — … Quelle chouette ?', { ...TIC, mood: 20, sets: ['come_chouette'] }),
      Pr('C05', 3, '[Il lit. Au milieu de la page, il s’assied par terre.] « Escalier de Côme. » … C’est une blague. C’est vous qui l’avez écrit. [Il cherche la date, la signature, n’importe quoi.] Aujourd’hui ? À onze heures ? Elle allait dire cela aujourd’hui ?', { mood: 30, sets: ['come_discours'] }),
      Pr('C09', 3, 'La maison de ma mère. Il y a mon nom, au crayon, sur le chambranle de la cuisine, avec un trait par année. [Il porte sa bague à ses lèvres.] J’allais trouver une solution. J’ai toujours trouvé une solution.', { ...TIC, mood: 10, sets: ['come_mere'] })
    ],
    tooEarly: '« Un instant, s’il vous plaît. Je n’ai pas la conduite de cette scène-là. »',
    default: '« Je ne vois pas. Vous voulez un peu plus de lumière ? »'
  },

  edwige: {
    mood: 30, intro: 'Edwige Lenoir est assise bien droite, son hennin posé sur la chaise d’à côté, comme une deuxième invitée. Elle retourne tout ce qu’elle touche pour regarder dessous. Elle a déjà daté votre stylo.',
    nodes: [
      N('e1', 1, 'Où étiez-vous, hier soir, de 21 h 30 à 22 h 15 ?', 'À table, à la droite du Duc. J’ai mangé froid, parce qu’on ne penche pas la tête, avec cela. Et la dague que l’on a volée était authentique. Je l’ai certifiée. [Elle retourne la petite cuillère.] Tout à fait authentique.'),
      N('e2', 1, 'C’est vous qui avez trouvé le corps.', 'Amaury criait « au voleur ». Moi, je n’ai pas regardé la vitrine. J’ai regardé par terre : il y avait un trait de craie, sur la dernière marche. Un petit « 72 », avec un point d’interrogation. J’ai fait le tour. [Un silence.] Elle avait encore la craie au bout des doigts.', -5, { sets: ['edwige_craie'] }),
      N('e3', 1, 'Vous n’avez pas eu l’air surprise par la vitrine vide.', 'À mon âge, on est surprise en dedans.', 10, { sets: ['edwige_surprise'] }),
      N('e4', 2, 'Pourquoi n’avoir rien dit à la police ?', 'Que j’ai laissé un faux dans une vitrine pendant trois semaines ? J’ai signé ce certificat, madame, monsieur. Une experte, c’est une signature, avec quelqu’un derrière. Et puis, j’avais promis à Aliette. Elle m’a servi un porto, et elle m’a dit : « Elle dort au chaud, avec ses petites-filles. » Je n’ai pas compris. J’ai trouvé cela charmant.', -10, { requires: { flags: ['edwige_copie'] }, sets: ['edwige_porto'] }),
      N('e5', 3, 'Combien vaut une copie de forge ?', 'Cent quatre-vingts euros, et le respect dû au travail. Celui qui l’a volée a donc gagné moins qu’une soirée de baby-sitting. [Elle replace son hennin.] Et la vraie se balançait à la ceinture d’un garde, au milieu des saucisses. Je suis passée devant quatre fois. Je lui ai même tenu la porte.', -5, { requires: { flags: ['edwige_copie', 'z:acte3'] }, sets: ['edwige_porte'] })
    ],
    presents: [
      Pr('A14', 1, 'Mon écriture de 2031. J’étais sûre de moi. Relisez la ligne sur la patine : « Je vous supplie de ne jamais laisser nettoyer. » [Elle ferme les yeux.] On ne m’écoute pas.', { mood: 5, sets: ['edwige_patine'] }),
      Pr('A11', 1, 'Un rôle ! On en a tiré le mot, savez-vous ? Les acteurs lisaient leur texte sur un rouleau. Tenir un rôle, c’était d’abord ne pas le laisser tomber.', { mood: -10, sets: ['edwige_role'] }),
      Pr('B07', 2, '[Elle reconnaît son papier avant de le toucher.] C’est une lettre privée. … Bon. C’était une copie. Une très jolie copie, vieillie au thé. Je l’ai vue le 2 juin, et je me suis tue. Je vous ai menti cette nuit, et j’ai menti à l’assurance. À Aliette, jamais.', { contradiction: true, requiresAsked: 'e1', sets: ['edwige_copie'] }),
      Pr('B03', 2, '352 ! [Elle se lève d’un coup, et le hennin tombe.] C’est elle. C’est elle, elle est vivante. … Pardon. Je sais ce qu’elle a fait. Mais elle est là.', { mood: 5, sets: ['edwige_vivante'] }),
      Pr('C07', 3, 'Kessler. Il achète avec une balance et sans facture. [Elle écoute la fin.] « Elle était légère, à ma ceinture. » Voilà un homme qui vient d’apprendre à peser. C’est un peu tard.', { mood: 5, sets: ['edwige_kessler'] })
    ],
    tooEarly: '« Je dois d’abord regarder dessous. Revenez me voir. »',
    default: '« Papier ordinaire. Rien au dos. »'
  },

  barnabe: {
    mood: 40, intro: 'Barnabé Rouget est assis sur un banc de la chapelle, dans sa robe de moine. Il passe la main sur le mur, à côté de lui, comme on flatte un cheval. Il y a une odeur de soupe, dans cette chapelle. Il dit que non.',
    nodes: [
      N('r1', 1, 'Où étiez-vous, hier soir, de 21 h 30 à 22 h 15 ?', 'Ici. J’ai sonné le couvre-feu : cent un coups, à la corde. J’ai soixante-dix ans, comptez-les, vous. La Vis ? Je ne la connais pas. Moi, je fais les murs droits.'),
      N('r2', 1, 'Aliette Sauvan venait vous voir ?', 'Tous les soirs. Elle m’apportait la soupe qui restait. [Il se reprend.] Enfin, elle passait. Il y a deux semaines, elle a posé sa main à plat sur le mur, là, et elle m’a dit : « Barnabé, est-ce qu’un mur peut mentir ? » J’ai dit : « Un mur, non. Un maçon, oui. »', 5, { sets: ['barnabe_mur'] }),
      N('r3', 1, 'Vous habitez loin ?', 'Oh, pas très loin. [Il regarde la porte de la sacristie.] On peut y aller à pied.', 10, { sets: ['barnabe_adresse'] }),
      N('r4', 2, 'En 1979, qu’avez-vous vu, derrière la petite porte ?', 'Du noir, qui tournait. J’avais quatorze ans. Le maître m’a tenu par les pieds, et j’ai passé la tête. J’ai entendu quelqu’un descendre. Je le jure. Et j’ai bouché le trou aussi vite que j’ai pu, avec moi du bon côté. [Il ôte sa main du mur.] C’était un copain, un gamin du village. Il est ressorti par la cave. Mais moi, pendant dix ans, j’ai cru que j’avais emmuré quelqu’un.', -15, { requires: { flags: ['barnabe_porte'] }, sets: ['barnabe_1979'] }),
      N('r5', 3, 'Pourquoi ne pas nous l’avoir dit cette nuit ?', 'Parce que vous seriez allés voir partout. Et derrière l’autel, vous auriez trouvé un matelas, un réchaud, et mes papiers dans une boîte à biscuits. J’ai rendu mon logement en novembre. Aliette le savait. Elle disait : « Vous montez la garde. » [Il redresse les épaules.] Je sonne la cloche, je balaie. Je paie comme je peux.', -20, { requires: { flags: ['barnabe_porte'] }, sets: ['barnabe_lit'] })
    ],
    presents: [
      Pr('A10', 1, '[Il tient le journal très loin, puis très près.] « Il mangeait une tartine. » C’était du pâté. … Oui, je la connais, la Vis. C’est moi qui l’ai bouchée, à la douzième marche. J’étais le plus mince. J’espérais que tout le monde l’avait oublié. J’avais presque réussi, moi aussi.', { contradiction: true, requiresAsked: 'r1', sets: ['barnabe_porte'] }),
      Pr('A07', 1, 'Soixante-douze. C’est ce qu’on dit. [Il regarde ailleurs.] C’est un bon chiffre, soixante-douze.', { mood: 10 }),
      Pr('B01', 2, 'Démonté pierre par pierre ? [Il est vexé.] Mon mur ? Il tenait depuis cinquante-six ans ! Et l’on a mis du polystyrène à la place. [Un temps.] Il est bien fait, au moins ?', { mood: 5, sets: ['barnabe_vexe'] }),
      Pr('B11', 2, 'Cent un, oui. On m’a compté, dans la salle ? [Il est ému.] D’habitude, personne ne compte.', { mood: -15, sets: ['barnabe_compte'] }),
      Pr('C13', 3, 'Douze minutes ? À son âge, en bottes ? C’est honnête. À quatorze ans, on le faisait en six. [Il s’arrête.] On me l’a dit.', { mood: 0, sets: ['barnabe_six'] })
    ],
    tooEarly: '« Je suis un moine. J’ai fait vœu de silence. … Depuis octobre, à peu près. »',
    default: '« C’est bien d’aplomb. Je ne vois rien à redire. »'
  }
};

export const accusation = {
  intro: 'Dimanche, 6 h 50. Le soleil est sur les créneaux. Dans la cour, cent soixante personnes ont remis leurs habits de tous les jours, et l’on ne reconnaît plus personne. Le treuil est graissé. De l’autre côté des douves, la commandante Vauthier a replié sa chaise, et une voiture grise a mis le contact. « Dans dix minutes, le pont descend, dit la commandante. Je veux un nom, un vrai, pas un rôle. Je vous écoute. » Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Aliette Sauvan ?', points: 30, choices: SUS, answer: 'come' },
    { id: 'complice', text: 'Sans le savoir, qui a aidé {qui}, ce soir-là ?', points: 15, choices: [['aucun', 'Personne'], ...SUS], answer: 'sidonie' },
    { id: 'comment', text: 'Avec quelle arme ?', points: 10, choices: [['vitrine', 'La dague qui était dans la vitrine'], ['ceinture', 'La vraie Miséricorde, qui pendait à une ceinture de garde'], ['mouchete', 'Une copie mouchetée, enfoncée de toutes ses forces'], ['cuisine', 'Un couteau du banquet'], ['treizieme', 'La treizième copie, qu’on avait affûtée']], answer: 'ceinture' },
    { id: 'ou', text: 'Par où le meurtrier est-il monté ?', points: 10, choices: [['grand', 'Par le grand escalier, déguisé en Chevalier'], ['second', 'Par le second escalier, depuis la cave'], ['dehors', 'Par le mur de la tour, depuis le chemin de ronde'], ['enfants', 'Il est resté caché en haut après le départ des enfants'], ['gambison', 'Par le grand escalier, en gambison']], answer: 'second' },
    { id: 'quand', text: 'À quelle heure est-elle morte ?', points: 10, choices: [['t2138', '21 h 38'], ['t2143', '21 h 43'], ['t2151', '21 h 51'], ['t2206', '22 h 06'], ['t2231', '22 h 31']], answer: 't2151' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['assurance', 'Pour toucher l’assurance de la dague'], ['dettes', 'Elle l’a surpris pendant le vol qui devait payer ses dettes'], ['certificat', 'Pour cacher un faux certificat'], ['mur', 'Pour que l’on ne reparle jamais du mur de 1979'], ['voliere', 'Pour venger la volière']], answer: 'dettes' },
    { id: 'mise', text: 'Comment s’est-on fabriqué un alibi ?', points: 15, choices: [['horloge', 'On a déréglé l’horloge de la caméra'], ['role', 'Une machine tenait la régie, et quelqu’un d’autre tenait l’armure'], ['jumeau', 'Un ami s’est fait passer pour lui, à visage découvert'], ['bande', 'On a coupé la bande de la caméra']], answer: 'role' }
  ]
};

export const solution = {
  summary: 'Côme Lagarde, le régisseur, a tué Aliette Sauvan le samedi 23 juin 2035, à 21 h 51. Il n’avait rien prévu contre elle. Il venait voler la Miséricorde de Vireval, pour un collectionneur, et payer les dettes de son théâtre avant que l’on vende la maison de sa mère. Il est monté par un second escalier, enroulé dans le premier, que tout le monde avait oublié. Lui le connaissait depuis l’âge de sept ans. Aliette Sauvan venait de le découvrir : elle a vu une treizième lumière à la tour, et elle a couru. Sidonie Maury, elle, montait la garde à la place du Chevalier. Elle croyait rendre service à un collègue malade.',
  how: 'À 18 h 05, Côme Lagarde prend la dague de son costume, au piton 7 (C03). À 21 h 36, il met le pupitre en automatique (C06), descend par les cuisines (C10), et entre par la cave dans le second escalier (B01). Il attend que Tristan Morvan soit ressorti, à 21 h 42 (C13), puis il allume sa lampe : à 21 h 43, elle éclaire l’archère de la marche 57 (B06, B04). En haut, il ouvre la vitrine. Aliette Sauvan arrive par l’autre escalier. Il lève la dague de son costume, pour la faire reculer. Elle tend la main (A02). Il pousse. Il croyait tenir une copie mouchetée : c’était la vraie (B03, C02).',
  why: 'Le Théâtre du Lampion lui avait laissé 38 200 euros de dettes, et sa mère s’était portée caution (C09). Un acheteur lui avait avancé 7 500 euros (C04). Mais il n’était pas venu pour tuer. Elle lui a dit : « Donne, tu vas te couper. » Il avait sept ans, de nouveau, et toute la visite riait (B13). Il ne savait pas qu’elle allait lui demander pardon le lendemain, à onze heures, devant tout le monde (C05).',
  when: '21 h 51. La bougie de la lanterne a été allumée à 21 h, elle descend de 20 millimètres à l’heure, et il en manque 17 (A09). Aliette Sauvan est entrée dans la tour à 21 h 46 (A05), et il faut trois minutes pour monter.',
  staging: 'Deux alibis, l’un dans l’autre, comme les escaliers. Le premier : les lumières du banquet, parties toutes seules, à l’heure ou au son de la voix du Duc (C06, B11). Le second, si le premier cédait : l’échange du samedi dans l’armure. Tristan Morvan jurait de bonne foi que c’était Côme (B08). Mais ce soir-là, il avait mis Sidonie Maury à sa place. L’armure de réserve a la taille de la fauconnière, pas la sienne (C08), et il ne savait rien de la pâquerette ni de la chouette (C11, B09). Ensuite, il a essuyé la dague, remis le bouchon de cire avec sa bague (C02), et rendu le tout à 23 h 10, en disant merci.',
  twist: 'Au printemps, Aliette Sauvan avait senti qu’on voulait voler la dague. Elle avait vieilli une copie pour la vitrine, et rajeuni la vraie, qu’elle avait pendue parmi les copies des gardes (B05, B14). Côme Lagarde a donc porté toute la soirée, à la ceinture, ce qu’il était venu voler. Il a tué avec, il l’a rendue, et il est reparti avec une copie à 180 euros. Quant au deuxième escalier, il devait porter un nom à partir du dimanche matin. Le sien.',
  chain: [
    'Entre 21 h 38 et 21 h 42, une personne entre dans la Vis et deux en sortent : il existe une autre entrée (A05).',
    'On a payé 156 marches et 24 archères, on en montre 72 et 12 : un second escalier est enroulé dans le premier (A11, A07, B01).',
    'La bougie fixe la mort à 21 h 51 (A09).',
    'À 21 h 43, une lampe est à la marche 57 du second escalier : quelqu’un monte, sans passer devant la caméra (B06, B04, B02).',
    'La plaie a trois bords nets : c’est la vraie Miséricorde (A13). Or la vitrine contenait une copie (B07, B05), et la vraie pendait au piton 7 (B03, C02).',
    'De 18 h 05 à 23 h 10, la dague du piton 7 était à la ceinture de Côme Lagarde (C03).',
    'Cinq suspects sont ailleurs à 21 h 51, et c’est prouvé. Il reste une armure et deux personnes (C12).',
    'L’armure va à Sidonie Maury, et pas à Côme Lagarde (C08) ; le Chevalier s’est agenouillé, il levait le poing gauche, et une chouette s’est posée dessus (B09).',
    'De 21 h 36 à 22 h 06, personne ne tenait le pupitre (C06, C10). Côme Lagarde est revenu essoufflé, une main dans la poche.',
    'Le meurtrier s’est coupé la paume sur la garde ébréchée (A14, B02). Le test ADN du sang de la corde répond Côme Lagarde. Et la cire de la pointe porte l’empreinte de sa bague (C02, C09).'
  ],
  eliminations: [
    { suspect: 'amaury', pieces: ['B11', 'C12'], reason: 'De 21 h 48 à 21 h 54, il fait son discours devant cent vingt personnes, et le micro l’enregistre.' },
    { suspect: 'sidonie', pieces: ['B09', 'C08'], reason: 'Elle n’a pas tué : à 21 h 51, elle est sous la caméra, dans l’armure. Mais elle y tenait la place d’un autre. Elle est la complice, sans l’avoir su.' },
    { suspect: 'brune', pieces: ['B11', 'C12'], reason: 'De 21 h 45 à 22 h 10, elle forge une fleur de lys devant trente personnes et une caméra.' },
    { suspect: 'tristan', pieces: ['B10', 'C12'], reason: 'À partir de 21 h 50, il est allongé au poste de secours, sous les yeux de l’infirmière.' },
    { suspect: 'edwige', pieces: ['C12'], reason: 'À 21 h 51, elle est sur une photo du banquet. Son hennin aussi.' },
    { suspect: 'barnabe', pieces: ['B11', 'C12'], reason: 'De 21 h 48 à 21 h 53, il sonne cent un coups de cloche, à la main.' }
  ],
  redHerrings: [
    { what: 'Le besoin d’argent du Duc', resolution: 'Un toit de quarante mille ardoises, et quatre nuits par semaine dans un entrepôt. L’assurance, elle, est versée à la commune.' },
    { what: 'L’homme en gambison', resolution: 'Tristan Morvan, deux vertèbres cassées, et une piqûre tous les samedis à 21 h 50.' },
    { what: '« C’est toujours Côme »', resolution: 'Tristan Morvan disait la vérité, telle qu’il la croyait. Il n’avait vu qu’un heaume.' },
    { what: 'La porte murée de 1979', resolution: 'Un apprenti de quatorze ans, un courant d’air, et un copain qui descendait dans le noir.' },
    { what: 'La treizième copie', resolution: 'Une ruse d’Aliette Sauvan. Elle a si bien marché que le voleur a volé la copie.' },
    { what: 'Le certificat d’Edwige Lenoir', resolution: 'Il était exact en 2031. Depuis avril, il ne parlait plus de la bonne dague.' },
    { what: 'Les pas dans le mur', resolution: 'Ce n’était pas le vent.' }
  ],
  epilogue: [
    'À 7 h, le pont est descendu, avec le bruit que font les choses qui ont six cents ans. M. Kessler n’est pas allé loin : la commandante Vauthier s’était garée derrière lui, en travers, avec sa chaise pliante sur le toit. Côme Lagarde a traversé la cour entre deux gendarmes. À la porte de la Vis, il s’est arrêté. Une petite fille était assise sur la première marche, avec des bottes en caoutchouc, et elle comptait sur ses doigts. « C’est vous qui avez trouvé l’autre escalier ? » Il a fait oui de la tête. « Il y a combien de marches ? » Il a mis longtemps à répondre. « Quatre-vingt-quatre. » Elle l’a regardé, très sérieuse. « Je vous crois », a dit Violette Perrin.',
    'La Miséricorde est retournée dans sa vitrine, avec sa jeune figure et une étiquette corrigée de la main d’Edwige Lenoir. À côté, dans une boîte d’allumettes, il y a six cents ans de patine. Le toit est fini : les « nuits du Duc » affichent complet, et l’on vient de loin voir un châtelain empiler des cartons à la lueur des torches. Nadège Brulé dirige la manœuvre. Tristan Morvan est assis, maintenant. On lui a donné un trône, et le Chevalier sans visage raconte ses chutes, visière levée. Barnabé Rouget est gardien de la Vis. Il a un contrat, une vraie clé, et une adresse. La volière a un toit : quarante bénévoles, trois dimanches, et Sidonie Maury qui comptait les clous à voix haute. Au parloir, le mercredi, elle va voir Côme. Elle n’a pas pardonné. Mais elle avait promis de ne laisser personne tout seul dans le noir.',
    'Le second escalier a ouvert à la Saint-Jean suivante. On a beaucoup discuté du nom. C’est Mme Odile Lagarde qui a tranché, dans sa cuisine, devant un chambranle plein de traits au crayon. Sur la plaque, on lit : « **Escalier d’Aliette, compté par Côme, sept ans** ». Les enfants y montent à tour de rôle : une moitié par le grand, l’autre moitié par le petit. Ils ne se croisent jamais. Mais ils comptent à voix haute, et, à travers le mur, on entend très bien les autres. L’adjudante Quillard fait la visite du samedi, bénévolement. Elle a gardé un grelot, « pour que l’on sache que quelqu’un monte ». En haut, il y a un bonbon pour chacun, et un tableau noir, avec une craie au bout d’une ficelle. Quelqu’un y a écrit, tout en bas, à hauteur de sept ans : « Et si on recomptait ? »'
  ]
};

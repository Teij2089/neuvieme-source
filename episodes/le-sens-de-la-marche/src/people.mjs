// Le sens de la marche — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  ilan: {
    mood: 25, intro: 'Ilan Meskine est assis au bout du comptoir, son sac sur les genoux, comme on attend un train. Il dit merci pour tout. Pour le chocolat, pour la chaise, pour les menottes. « Merci. Je peux rester près de la fenêtre ? »',
    nodes: [
      N('i1', 1, 'Qui vous a fait monter à bord ?', 'Personne. Une porte était ouverte. Ça arrive, les portes ouvertes.'),
      N('i2', 1, 'Que veniez-vous chercher ?', 'Un endroit. L’an dernier, on m’a laissé lire mon dossier. Il y avait un train, un kilomètre, une heure. Je voulais y passer une fois, les yeux ouverts. … La première fois, j’avais trois mois.', 5),
      N('i3', 2, 'Avez-vous entendu passer quelqu’un, dans la voiture 15 ?', 'Deux fois, un peu avant une heure. D’abord presque rien, comme un chat. Puis quelqu’un qui faisait très attention. Les gens qui font attention, on les entend mieux.', 5, { requires: { flags: ['z:heure'] }, sets: ['ilan_pas'] })
    ],
    presents: [
      Pr('B04', 2, 'Il m’a trouvé sur le quai, à Port-Clair. Il a lu mon nom sur mon sac, et il s’est assis par terre, comme ça. Il a dit : « J’ai connu votre mère. Montez. Au lever du jour, je vous raconterai. » Il a mis le plomb pour que personne ne me dérange. … Ne l’écrivez pas. On lui enlèverait sa retraite. … Oui. Je sais. Ne l’écrivez pas quand même.', { contradiction: true, requiresAsked: 'i1', sets: ['ilan_plomb'], confession: 'partielle' }),
      Pr('A05', 1, 'Je fais du 41. Je peux vous montrer.', { sets: ['ilan_pointure'] }),
      Pr('A01', 1, '« Le train n’a pas bougé. » Si. Je vous assure que si.', { sets: ['ilan_secousse'] }),
      Pr('C01', 3, '« Un bébé de trois mois, Ilan. » … Douze. Alors quelqu’un m’avait compté.', { sets: ['ilan_douze'], mood: 25 }),
      Pr('C09', 3, 'Il l’a écrit sans faute. D’habitude, on me demande d’épeler.', { sets: ['ilan_nom'], mood: 20 })
    ],
    tooEarly: '« Je ne sais pas. Pardon. »',
    default: '« Je ne sais pas quoi vous dire. Merci quand même. »'
  },
  delphine: {
    mood: 35, intro: 'Delphine Lachenal remplit un formulaire. Quand il est fini, elle en prend un autre, tout neuf, et recommence. Son chignon est parfait. Son café est froid depuis deux heures. « Asseyez-vous. Non, pas là. C’est la place d’Honoré. »',
    nodes: [
      N('d1', 1, 'Où étiez-vous avant l’arrêt du train ?', 'Ici, à la radio, avec le régulateur. C’est enregistré. Ensuite, j’ai fait des papiers. Il y a toujours des papiers.'),
      N('d2', 1, 'Que se passe-t-il si M. Montclar ne signe pas ?', 'On ferme la ligne le 31 mars. Quarante emplois. À la place, ils mettront un autocar. Un autocar, vous vous rendez compte ?', 10),
      N('d3', 2, 'Rien n’a sonné, cette nuit ?', 'Rien. À part la machine à café.', 15, { requires: { flags: ['z:heure'] } }),
      N('d4', 3, 'Dites-nous ce qui s’est passé après 0 h 50.', 'J’ai couru. Honoré était par terre, et M. Montclar lui tenait la main. Il pleurait, vous savez. Il a dit : « Une secousse. Sa tête a cogné la vitrine. » Je l’ai cru. J’avais envie de le croire. Il a dit : « Si on l’apprend cette nuit, je ne pourrai pas signer demain. » Alors j’ai dit : « Attendons le matin. » Puis le train s’est arrêté, et il l’a porté dehors. Moi, j’ai seulement… déplacé le train. La 15 était vide. Une voiture vide, ça n’accuse personne. Et quand j’ai ouvert la porte et que j’ai vu ce garçon, j’aurais dû parler. J’ai ouvert la bouche. Et j’ai compté les emplois.', 35, { requires: { flags: ['delphine_alarme', 'delphine_recul'] }, sets: ['delphine_aveu'] })
    ],
    presents: [
      Pr('A07', 1, 'La machine à café, je vous dis. Elle a quinze ans, elle se plaint de tout.', { sets: ['delphine_bip'] }),
      Pr('A08', 1, 'Oui, ses annotations. J’ai voulu lui donner un règlement neuf. Il m’a répondu que celui-ci était presque fini.', { sets: ['delphine_reglement'] }),
      Pr('B02', 2, 'Vingt-six mètres. Oui. Un mouvement de sécurité. Ça ne méritait pas une ligne dans un rapport.', { contradiction: true, sets: ['delphine_mouvement'] }),
      Pr('B12', 2, 'Il est très réussi, ce bonhomme. … Qui l’a pris en photo ?', { sets: ['delphine_bonhomme'] }),
      Pr('B04', 2, 'C’est moi qui ai coupé ce plomb. Il était intact. Je l’ai vu comme vous. … Oui. Je sais ce que ça veut dire.', { contradiction: true, sets: ['delphine_plomb'], mood: 20 }),
      Pr('C07', 3, 'C’est mon code. Je le tape dix fois par nuit. On ne réfléchit plus. On tape.', { contradiction: true, requiresAsked: 'd1', sets: ['delphine_alarme'], mood: 25 }),
      Pr('C08', 3, 'Je l’ai fait par écrit. On ne pourra pas me reprocher de ne pas l’avoir fait par écrit.', { contradiction: true, sets: ['delphine_recul'], mood: 25 }),
      Pr('C04', 3, 'Il n’était pas dans le train ? Alors tout ça, c’était pour… Honoré le savait, et il ne m’a rien dit ?', { contradiction: true, sets: ['delphine_doute'], mood: 25 })
    ],
    tooEarly: '« Je n’ai pas le temps. … Si. J’ai quatre heures. C’est bien ça, le pire. »',
    default: '« Ce n’est pas prévu au règlement. »'
  },
  zacharie: {
    mood: 30, intro: 'Zacharie Toussaint essuie un verre. C’est le même depuis votre arrivée. Sur le comptoir, une tasse de verveine a refroidi. « C’est la sienne. Il vient la boire à deux heures. À deux heures vingt, j’ai pris la lampe. »',
    nodes: [
      N('k1', 1, 'Qui est passé au bar après minuit ?', 'Personne. J’avais fermé.'),
      N('k2', 1, 'Quel homme était Honoré Arvieux ?', 'Un homme qui disait bonne nuit, et qui le pensait. Un soir, je lui ai demandé de me raconter 1999. Il a réfléchi. Il a dit : « Il neigeait. » Et il est retourné cirer ses souliers.', 10),
      N('k3', 3, 'Avez-vous vu courir quelqu’un ?', 'La cheffe de bord. Vers 0 h 52, côté cabines. Je lui ai dit bonsoir, elle ne m’a pas entendu. Je ne voulais pas vous le dire. C’est une collègue. Elle a un prénom, elle a une fille.', 15, { requires: { flags: ['zacharie_lait'] }, sets: ['zacharie_delphine'] })
    ],
    presents: [
      Pr('C11', 3, 'Bon. Le bar était fermé, mais moi, j’étais ouvert. Mme Aubanel vient presque chaque fois qu’elle fait la ligne. Elle s’assoit, elle dort les yeux ouverts, je lui sers un lait chaud. Honoré disait : « Ne la réveille pas, elle rentrera. » Elle rentre toujours. Elle n’en sait rien. Ne le lui dites pas comme ça, d’un coup.', { contradiction: true, requiresAsked: 'k1', sets: ['zacharie_lait'], confession: 'partielle' }),
      Pr('A02', 1, 'J’ai voulu lui enlever la neige des épaules. Elle ne partait pas. J’ai cru que c’était moi qui tremblais.', { sets: ['zacharie_neige'] }),
      Pr('A06', 1, 'Moi, j’ai la clé du bar. C’est la seule qui rende service.', { sets: ['zacharie_cle'] }),
      Pr('B12', 2, 'Je leur ai fait deux chocolats. Le petit m’a demandé si le bonhomme avait froid. J’ai répondu que c’était son métier.', { sets: ['zacharie_enfants'] }),
      Pr('C05', 3, 'À 1 h 50, M. Montclar est venu aider avec les couvertures. Très gentil. En chaussettes. Elles laissaient des traces mouillées. Je me suis dit : tiens, il a renversé son thé.', { sets: ['zacharie_chaussettes'], mood: 20 })
    ],
    tooEarly: '« Je n’ai rien vu. Vous voulez un café ? »',
    default: '« Je vous ressers ? »'
  },
  alban: {
    mood: 30, intro: 'Alban Montclar se lève pour vous accueillir, comme s’il vous recevait chez lui. Une belle écharpe, une poignée de main qui dure. Il a distribué quarante couvertures et retenu tous les prénoms. « Quelle nuit ! Dites-moi ce que je peux faire. »',
    nodes: [
      N('a1', 1, 'Qu’avez-vous fait après minuit ?', 'À 0 h 15, le veilleur m’a rapporté mes souliers. J’ai reconnu son pas, j’ai dit merci à travers la porte. Et j’ai dormi.'),
      N('a2', 1, 'Racontez-nous 1999.', 'Oh, tout le monde l’a déjà lu. Le noir, le verre, les cris. J’y suis retourné onze fois. On ne réfléchit pas. C’est ce que je dis toujours aux enfants des écoles : on ne réfléchit pas.', 5),
      N('a3', 1, 'Vous avez une clé du fourgon ?', 'Naturellement. L’exposition est à moi. Enfin, à la fondation. Enfin, à tout le monde.', 10),
      N('a4', 2, 'Honoré Arvieux est resté quatre minutes dans votre cabine, à 23 h 41. De quoi avez-vous parlé ?', 'Du froid. Quatre minutes, vraiment ? C’est qu’il fait très froid.', 15, { requires: { flags: ['z:heure'] } }),
      N('a5', 3, 'Il est temps de dire ce qui s’est passé. Les deux fois.', 'J’étais descendu téléphoner. Je suis remonté avec les secours. Il y avait un marteau dans la neige. Je l’ai ramassé. C’est tout ce que j’ai fait : je l’ai ramassé. Un flash est parti, quelqu’un a crié : « C’est lui ! » J’allais dire non. On m’a mis une couverture sur les épaules. Il faisait si chaud, dessous. Cette nuit, il a ouvert la porte du fourgon, il s’est penché, et il m’a dit : « Demain, il faudra dire le nom. » Trente ans que j’attendais cette phrase. J’ai cru qu’il parlait du sien. Le marteau était là. Il est toujours là, ce marteau.', 40, { requires: { flags: ['alban_souliers', 'alban_dehors', 'alban_1999'] }, sets: ['alban_aveu'] })
    ],
    presents: [
      Pr('A09', 1, 'Commencé à 0 h 11 ? Sept paires ? Alors ma montre avançait. Il faisait nuit, vous savez.', { contradiction: true, requiresAsked: 'a1', sets: ['alban_souliers'] }),
      Pr('A08', 1, 'Des chaussons, oui. Aucun bruit. … J’ai dit que j’avais reconnu son pas ? Je voulais dire : sa présence.', { contradiction: true, requiresAsked: 'a1', sets: ['alban_pas'] }),
      Pr('A06', 1, 'Quatre trousseaux, oui. Vous n’allez pas soupçonner un trousseau.', { sets: ['alban_cle'] }),
      Pr('A11', 1, 'Onze, oui. On me demande toujours de le redire.', { sets: ['alban_onze'] }),
      Pr('B09', 2, 'Quelqu’un aura fait le ménage. … Un seul objet ? C’est curieux, en effet.', { contradiction: true, sets: ['alban_menage'] }),
      Pr('@bottes', 2, 'Des bottes de service. Tout le monde peut les prendre.', { contradiction: true, sets: ['alban_bottes'] }),
      Pr('C05', 3, 'Une carte. 0 h 39. Alors, il sera… revenu.', { contradiction: true, sets: ['alban_souliers'], mood: 25 }),
      Pr('C06', 3, 'De la laine bordeaux. Il y a beaucoup de laine, à la montagne.', { contradiction: true, sets: ['alban_dehors'], mood: 25 }),
      Pr('C07', 3, 'Deux clés, deux passages. Il sera sorti deux fois. On oublie toujours quelque chose.', { contradiction: true, sets: ['alban_dehors'], mood: 15 }),
      Pr('C04', 3, 'Où avez-vous trouvé ça ? … J’étais descendu deux minutes. Deux minutes ! Il est parti sans moi.', { contradiction: true, sets: ['alban_1999'], mood: 30 }),
      Pr('C01', 3, 'Douze ? Non. Onze. C’est écrit partout, onze.', { contradiction: true, sets: ['alban_1999'], mood: 25 }),
      Pr('C02', 3, 'Un rectificatif ? Je ne l’ai jamais lu. Personne ne lit les rectificatifs.', { contradiction: true, sets: ['alban_1999'], mood: 20 }),
      Pr('C13', 3, 'Trois cent quatre conférences. Savez-vous ce que c’est, de raconter la même nuit trois cent quatre fois ? À la fin, on y était.', { contradiction: true, sets: ['alban_1999'], mood: 25 }),
      Pr('C09', 3, '« Gardez la médaille. » … Non. Ce n’est pas ce qu’il a dit. Il a dit : « le nom ». Il a dit : « Il faudra dire le nom. »', { contradiction: true, sets: ['alban_dehors'], mood: 35 })
    ],
    tooEarly: 'Alban Montclar vous sourit avec bonté. « Vous avez l’air d’avoir froid. Je vais vous trouver une couverture. »',
    default: '« Je préfère ne pas répondre trop vite. »'
  },
  hortense: {
    mood: 30, intro: 'Hortense Desrosiers est assise très droite, son chapeau à plume sur les genoux. Elle a déjà corrigé le menu du bar au crayon rouge. « “Des croques-monsieur.” Voilà où nous en sommes. Je vous écoute. »',
    nodes: [
      N('h1', 1, 'Connaissiez-vous le veilleur ?', 'Pas du tout. C’était le veilleur.'),
      N('h2', 1, 'Pourquoi ce voyage, à cette date ?', 'Pour voir la neige. À mon âge, on n’est jamais sûre qu’il y en aura une autre.', 5),
      N('h3', 2, 'Quelle chanson fredonnait-il ?', '« Dors, la neige veille. » Elle n’est dans aucun livre. J’ai cherché. … Par curiosité.', 10, { sets: ['hortense_berceuse'] })
    ],
    presents: [
      Pr('B03', 2, 'Oui, j’ai sonné. La berceuse s’est arrêtée d’un coup, au milieu d’une phrase. On n’arrête pas une berceuse au milieu. J’ai attendu. J’aurais dû me lever. J’ai soixante-dix-neuf ans, une canne, et j’ai eu peur d’un couloir. Écrivez-le. Sans faute.', { sets: ['hortense_sonnette'], mood: 20 }),
      Pr('B10', 2, 'Le train a changé de sens pendant que je dormais ? Alors, mon « avant » était l’arrière. Barrez. Je déteste me tromper, mais je sais me corriger.', { sets: ['hortense_avant'] }),
      Pr('B11', 2, 'Je ne vois pas du tout de quoi il s’agit. … Vous l’avez lue dans le bon ordre, au moins ?', { sets: ['hortense_reveils'] }),
      Pr('C01', 3, 'Quatrième prénom. C’est moi. J’étais sous une banquette, il faisait noir, et quelqu’un chantait en cassant des vitres. L’automne dernier, j’ai repris ce train. On m’a apporté un café, et une voix a dit : « Hortense. C’est l’heure. » La même voix. J’ai pleuré dans le café. J’ai retrouvé les dix autres. Ils sont tous venus écouter, l’un après l’autre, cet hiver. Tous l’ont reconnue. Nous voulions le lui dire au petit déjeuner. Quand on l’a trouvé, j’ai pensé à M. Montclar. Et puis j’ai pensé : qui croira une vieille dame ?', { contradiction: true, requiresAsked: 'h1', sets: ['hortense_rescapee'], confession: 'partielle', mood: 25 }),
      Pr('C02', 3, 'Le rectificatif, c’est moi qui l’ai réclamé. On n’oublie pas un bébé. Il a hurlé pendant trois heures.', { sets: ['hortense_rectificatif'] }),
      Pr('C03', 3, 'Quatorze éditions, et toujours « en tête du train ». J’ai mis 4 sur 20. Pour la couverture.', { sets: ['hortense_livre'] })
    ],
    tooEarly: '« Reformulez votre question, je vous prie. »',
    default: '« Hors sujet. »'
  },
  gildas: {
    mood: 25, intro: 'Gildas Oriol est assis sur le marchepied de sa locomotive, une main à plat sur le métal, comme sur l’épaule d’un cheval. « Elle n’aime pas le froid. Elle ne le dit pas, mais je la connais. »',
    nodes: [
      N('g1', 1, 'Le train a-t-il bougé depuis l’arrêt ?', 'Non. Pas d’un mètre.'),
      N('g2', 1, 'Quand avez-vous vu Honoré pour la dernière fois ?', 'À Saint-Elme, sur le quai. Il m’a apporté un café. Il a dit : « Fais attention à eux. » Il le disait à chaque voyage. J’ai toujours cru qu’il parlait des passagers.', 5),
      N('g3', 2, 'Ralentissez-vous, devant la stèle du PK 214 ?', 'Non. Il me l’avait demandé, une fois. Juste un peu, juste là. J’ai répondu que ce n’était pas dans le règlement.', 10, { requires: { flags: ['z:heure'] } })
    ],
    presents: [
      Pr('B02', 2, 'Bon. Vingt-six mètres. La cheffe m’a donné un papier : « Freins gelés. » Ils n’étaient pas gelés. Josiane a de très bons freins. Elle m’a dit de ne pas en parler. On n’a pas le droit de reculer comme ça, sans prévenir. Ils vont me la retirer, Josiane. Hein ?', { contradiction: true, requiresAsked: 'g1', sets: ['gildas_recul'], confession: 'partielle' }),
      Pr('A10', 1, 'Il a senti une secousse ? … Il a l’oreille, ce garçon.', { sets: ['gildas_secousse'] }),
      Pr('A14', 1, 'Elle note tout. Même quand je chante.', { sets: ['gildas_bande'] }),
      Pr('B12', 2, 'J’ai fait marcher un bonhomme de neige. Ne le dites pas au petit. Il a l’air tellement content.', { sets: ['gildas_bonhomme'] }),
      Pr('B13', 2, 'Toutes les quarante secondes. Même en rêve, j’appuie. Ma femme s’en plaint.', { sets: ['gildas_pedale'] })
    ],
    tooEarly: '« Je ne sais pas. Vous voulez une réglisse ? »',
    default: '« Demandez à Josiane. »'
  },
  clotilde: {
    mood: 30, intro: 'Clotilde Aubanel est assise sur son lit, un catalogue de matelas ouvert devant elle. Elle a des cernes jusqu’au milieu des joues. « “Mémoire de forme.” C’est drôle, non ? Moi, je n’en ai aucune. »',
    nodes: [
      N('c1', 1, 'Avez-vous quitté votre cabine, cette nuit ?', 'Non. J’ai dormi. D’une traite.'),
      N('c2', 1, 'Connaissiez-vous Honoré Arvieux ?', 'Je prends cette ligne deux fois par mois. C’est le seul endroit où je me repose un peu. Il me disait : « Dormez, je surveille. » Personne d’autre ne m’a jamais dit ça.', 5)
    ],
    presents: [
      Pr('B07', 2, 'La veste. Oui. Je me suis réveillée avec. Je ne sais pas comment. Je ne sais pas ce que mes mains ont fait, avant. Voilà. Maintenant, vous pouvez m’arrêter.', { contradiction: true, requiresAsked: 'c1', sets: ['clotilde_veste'], mood: 20 }),
      Pr('A08', 1, '« On lui pose une veste sur les épaules… » Il faisait ça ? À tout le monde ?', { sets: ['clotilde_article'] }),
      Pr('C12', 3, 'Assise. De 0 h 43 à 0 h 56. Assise ! Alors je n’ai tué personne ? … Excusez-moi. Je vais pleurer un peu. Et après, je crois que je vais dormir.', { contradiction: true, requiresAsked: 'c1', sets: ['clotilde_montre'], confession: 'partielle', mood: 25 }),
      Pr('C11', 3, 'Un lait chaud ? C’est donc pour ça que, certains matins, j’ai une moustache.', { sets: ['clotilde_lait'] })
    ],
    tooEarly: '« Je ne m’en souviens pas. » Elle a l’air de le penser vraiment.',
    default: '« Je ne sais pas. C’est bien le problème. »'
  }
};

const SUS = [['ilan', 'Ilan Meskine'], ['delphine', 'Delphine Lachenal'], ['zacharie', 'Zacharie Toussaint'], ['alban', 'Alban Montclar'], ['hortense', 'Hortense Desrosiers'], ['gildas', 'Gildas Oriol'], ['clotilde', 'Clotilde Aubanel']];
export const accusation = {
  intro: 'Samedi, 6 h passées. Au loin, entre les arbres, une lumière orange tourne lentement : le chasse-neige. La capitaine Belmas attend votre conclusion. À 7 h, la voie est libre, et chacun descendra avec sa valise et sa version des faits. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Honoré Arvieux ?', points: 30, choices: SUS, answer: 'alban' },
    { id: 'complice', text: 'Qui a couvert {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'alban')], answer: 'delphine' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['froid', 'De froid, au pied du sapin'], ['marteau', 'Frappé à la tête avec le marteau de 1999'], ['secousse', 'D’une chute, à cause d’une secousse'], ['piolet', 'Frappé avec le piolet de la vitrine']], answer: 'marteau' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['sapin', 'Au pied du grand sapin'], ['v15', 'Dans la voiture 15'], ['fourgon', 'Dans le fourgon, voiture 16'], ['bureau', 'Dans son bureau, voiture 14']], answer: 'fourgon' },
    { id: 'quand', text: 'À quelle heure exacte ?', points: 10, choices: [['t0015', '0 h 15'], ['t0039', '0 h 39'], ['t0047', '0 h 47'], ['t0112', '1 h 12'], ['t0220', '2 h 20']], answer: 't0047' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['argent', 'Pour garder les 2 millions d’euros de la fondation'], ['vengeance', 'Pour venger une jeune mère morte en 1999'], ['imposture', 'Parce qu’il n’a sauvé personne en 1999 : le vrai sauveteur, c’était Honoré'], ['caisse', 'À cause d’un trou dans la caisse du bar'], ['vitesse', 'À cause d’un signalement pour excès de vitesse']], answer: 'imposture' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['chute', 'On a fait croire qu’il était tombé du train en marche'], ['horloge', 'On a retardé toutes les horloges du train'], ['recul', 'On a porté le corps au pied du sapin, puis fait reculer le train d’une voiture, pour que les traces partent de la voiture 15'], ['vol', 'On a vidé ses poches pour faire croire à un vol']], answer: 'recul' }
  ]
};

export const solution = {
  summary: 'Alban Montclar, « le héros de la Fourche », a tué Honoré Arvieux le samedi 10 février 2029 à 0 h 47, dans le fourgon du Nocturne, en le frappant à la tête avec le marteau de 1999. Trente ans plus tôt, Alban était descendu du train à Saint-Elme, avant l’avalanche. Le vrai sauveteur, c’était Honoré. Il ne l’avait jamais dit, parce qu’une jeune femme qu’il avait mise à l’abri était morte cette nuit-là. Il ne demandait qu’une chose à Alban : dire, le lendemain, le nom de Nour Meskine. Alban a cru qu’il parlait du sien. Le train arrêté par la neige, il a porté le corps au pied d’un sapin. La cheffe de bord, Delphine Lachenal, a cru à un accident et voulu sauver sa ligne : elle a fait reculer le train d’une voiture, pour que les traces ne partent plus du fourgon. Elle pensait n’accuser personne. Dans la voiture 15, il y avait Ilan, le fils de Nour Meskine.',
  how: 'Un coup unique, par-derrière, avec le marteau de la vitrine : tête ronde de 3 cm, ébréchée (B01, B08). Il a été lavé, mais il reste du sang dans la couture du cuir (B09, C06).',
  why: 'Alban n’était pas dans le train en 1999 (C04). Son livre (C03) recopie les deux erreurs du journal (C02). Le vrai sauveteur fredonnait une berceuse et savait compter jusqu’à douze (C01). Toute la vie d’Alban repose sur ce mensonge (C13). Honoré ne voulait pas le dénoncer (C09).',
  when: '0 h 47 : la casquette est tombée au PK 214 (A12), où le train passe douze minutes après le PK 196 (A14). Hortense sonne à 0:47:30, et personne ne vient (B03).',
  staging: 'Alban porte le corps du fourgon au grand sapin (A03, A05, C07) avec les bottes de secours (B09, C06). À 1 h 56, Delphine ordonne un recul d’une voiture (C08, B02). Les traces, qui partaient de la voiture 16, semblent partir de la voiture 15, où Honoré avait caché Ilan (B04). Le bonhomme de neige, lui, est resté à sa place (B12).',
  twist: 'Le train n’a jamais menti. Il a changé de sens à Saint-Elme, il a reculé d’une voiture, et il l’a noté au mètre près. En 1999 comme cette nuit, il suffisait de demander où était l’avant. Alban ne l’a jamais su, parce qu’il n’était pas là. Et le nom qu’Honoré voulait entendre n’était pas le sien.',
  chain: [
    'Des chaussons de feutre secs (A03, A08) et des traces plus profondes à l’aller qu’au retour (A05) : on a porté Honoré dehors.',
    'La casquette, marquée et tachée de sang frais, tombe du train au PK 214 (A12) : à 90 km/h depuis le PK 196, il y passe à 0 h 47 (A14). Le train roulait. Honoré a été frappé à bord.',
    'Hortense entend les pas partir « vers l’avant » (B06). Elle dormait à Saint-Elme : son avant est du côté du fourgon (B10, A04).',
    'Des flocons en papier de soie, qui n’existent que dans le fourgon (B01, B10). Un marteau trop propre (B09), qui a la forme de la blessure (B08).',
    'Le train a reculé de 26 mètres, une voiture (B02, B10, B12) : les traces partaient du fourgon, pas de la voiture 15.',
    'Quatre trousseaux ouvrent la porte 14/15 (A06), et deux personnes la passent l’une après l’autre, chacune avec sa clé (C07). Honoré est la victime, Delphine est à la radio (A07), Gildas est aux commandes (B13) : il reste Alban.',
    'Ses souliers n’étaient pas prêts avant 0 h 39 (A08, A09, C05). Il avait rendez-vous au fourgon (C05). La laine de ses chaussettes est dans les bottes (C06), et le test ADN le confirme.',
    'Pendant l’appel radio, trois bips (A07) : l’alarme du fourgon, que Delphine efface avec son code (C07). Puis elle signe l’ordre de recul (C08), qu’elle seule peut donner (B10).',
    'Onze réveils qui disent « Merci Honoré » (B11, A08), un compte qui tombe juste à douze (C01), une feuille de route où Alban n’est pas remonté (C04) : le héros n’était pas le bon.'
  ],
  eliminations: [
    { suspect: 'delphine', pieces: ['A07', 'A04'], reason: 'Elle n’a pas frappé : elle parle à la radio fixe de la voiture 12, de 0:45:10 à 0:49:00, à 7 minutes du fourgon. Mais elle a effacé l’alarme et fait reculer le train : elle est la complice.' },
    { suspect: 'ilan', pieces: ['B04', 'A06'], reason: 'Enfermé derrière un plomb intact, de 21 h 40 à 2 h 35, dans un compartiment aux fenêtres vissées.' },
    { suspect: 'gildas', pieces: ['B13', 'A04'], reason: 'Aux commandes sans interruption : pédale pressée à 0:46:20, 0:47:00 et 0:47:40. Train en marche, on ne quitte pas la locomotive.' },
    { suspect: 'hortense', pieces: ['B03', 'A04', 'A06'], reason: 'À 0:47:30, elle sonne depuis la tête de son lit, à 3 minutes du fourgon. Elle n’a pas de clé.' },
    { suspect: 'zacharie', pieces: ['C11', 'A04', 'A06'], reason: 'À 0:46:30, il ouvre la caisse du bar avec son empreinte, à 5 minutes du fourgon. Il n’a pas la clé.' },
    { suspect: 'clotilde', pieces: ['C12', 'C11', 'A06'], reason: 'Endormie, assise au bar devant un lait chaud, de 0:43 à 0:56. Elle n’a pas de clé.' }
  ],
  redHerrings: [
    { what: 'Les traces qui partent de la voiture 15, où se cache Ilan Meskine (A01, A05).', resolution: 'C’est le train qui a bougé (B02). Ilan était enfermé derrière un plomb intact (B04).' },
    { what: 'Le rapport qui place la mort dehors, après 1 h 12 (A01).', resolution: 'La casquette tombe à 0 h 47, quand le train roule (A12, A14).' },
    { what: 'La veste du veilleur dans la cabine de Clotilde (B07).', resolution: 'Il l’a posée sur ses épaules, comme il fait pour les somnambules (A08, C12).' },
    { what: 'Hortense qui dit ne pas le connaître (B06).', resolution: 'Elle est l’une des onze rescapés et gardait une surprise (C01, B11).' },
    { what: 'Le conducteur qui jure n’avoir pas bougé (B05).', resolution: 'Il a obéi à un ordre écrit, et il a peur de perdre Josiane (C08).' },
    { what: 'Le barman qui avait « fermé » (A01).', resolution: 'Il servait un lait chaud à une dormeuse (C11).' },
    { what: 'Les 2 millions d’euros (A11).', resolution: 'Ils expliquent le silence de Delphine (C13), pas le coup de marteau.' }
  ],
  epilogue: [
    'À 7 h, le chasse-neige est arrivé, avec une biche de retard. Alban Montclar est descendu le premier, entre deux gendarmes. Il avait décroché sa médaille et cherchait à qui la donner. Delphine Lachenal l’a suivi. Sur le marchepied, elle a tendu son sifflet à Gildas. « La prochaine fois qu’on te demande de ralentir, a-t-elle dit, ralentis. »',
    'Dans les voitures, tout le monde dormait enfin. Alors onze personnes se sont levées sans faire de bruit. Elles ont préparé du café, et elles ont réveillé les passagers un par un, en chuchotant leur prénom. Hortense Desrosiers a gardé le dernier pour elle. Un garçon regardait la fenêtre, où le jour se levait. Elle a posé une tasse devant lui. « Ilan. C’est l’heure. Votre mère, je ne l’ai connue qu’un soir. Nous avions partagé une orange. Je vais tout vous raconter. »',
    'La ligne n’a pas fermé. Onze voyageurs ont écrit onze lettres, sans une faute, et personne n’a osé. Sur la stèle du PK 214, il y a deux noms, maintenant. Une nuit par an, une rose blanche tombe du train. C’est le nouveau veilleur qui la jette. Il porte des chaussons de feutre, il fredonne une berceuse qu’il a toujours connue, et il s’appelle Ilan. À cet endroit-là, le train ralentit. Ce n’est dans aucun règlement.'
  ]
};

// Personne n'a sonné — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  leila: {
    mood: 40, intro: 'Leïla Haddadi est debout au milieu du poste de soins, et elle plie des compresses qui sont déjà pliées. Quand une lampe grésille, elle se retourne. Elle se retourne chaque fois.',
    nodes: [
      N('l1', 1, 'Racontez-nous 3 h 12.', 'J’étais au poste. La lampe de la 12 s’est allumée. J’ai couru. Une minute. Non, deux. … Quand elle sonnait, d’habitude, c’était pour me dire que quelqu’un d’autre avait froid.'),
      N('l2', 1, 'Que s’est-il passé, en août ?', 'Monsieur Vigier est mort, et je n’ai rien entendu. Sa fille m’a demandé : « Vous étiez où ? » J’étais là. Depuis, je me pose la même question qu’elle.', 5),
      N('l3', 1, 'Comment était-elle, comme malade ?', 'Impossible. Elle corrigeait mes pansements. Elle m’a appris à ouvrir une porte sans réveiller la serrure. Je crois qu’elle ne s’est jamais couchée une seule fois en étant la malade.', -5),
      N('l4', 2, 'À 1 h 47, vous comptiez des comprimés, devant une caméra. Vous n’avez rien fait.', 'Je sais. … Non. Je ne le sais pas. Depuis le mois d’août, quand on me dit que je n’ai rien fait, j’entends : « Vous n’avez rien fait. » [Elle s’assoit, enfin.] Merci.', -10, { requires: { flags: ['z:heure'] }, sets: ['leila_sait'] })
    ],
    presents: [
      Pr('A14', 1, '« La petite Haddadi va dans la 9. » … Elle le savait. Et elle n’a rien dit. Elle l’a juste écrit au crayon.', { sets: ['leila_carnet'] }),
      Pr('A08', 1, 'Elle m’a laissé son livret mardi. « Pour quand vous serez vieille. » J’ai ri. Elle n’a pas ri.', { sets: ['leila_livret'] }),
      Pr('B02', 2, 'Quelqu’un dans la chambre 9, de 3 h 02 à 3 h 13. … Oui. C’est moi. J’y vais toutes les nuits, dix minutes. Je m’assois à côté du lit vide, et j’écoute. Si ça sonne une fois, une seule, c’est que je suis folle. Si ça ne sonne jamais, c’est que je n’ai rien manqué. Ça ne sonne jamais.', { contradiction: true, requiresAsked: 'l1', sets: ['leila_neuf'], confession: 'partielle', mood: 20 }),
      Pr('C07', 3, '« Il n’y a rien dedans. Ni pile, ni fil. » [Elle lit la phrase. Elle la relit. Elle pose la feuille bien à plat.] Il a appuyé, alors. Il a appelé. Et il n’y avait rien au bout. … Quatre mois. Je vais m’asseoir un peu, si vous voulez bien.', { sets: ['leila_vide'], mood: -10 }),
      Pr('C09', 3, '« Qu’on dise à Leïla Haddadi qu’elle n’a rien manqué. » Je lui ai demandé de se taire. À 23 h 20. C’est la dernière chose que je lui ai dite.', { sets: ['leila_lettre'], mood: 10 })
    ],
    tooEarly: '« Je ne sais pas. J’essaie de me rappeler. »',
    default: '« Pardon. J’écoutais le couloir. »'
  },
  thibaud: {
    mood: 15, intro: 'Thibaud Lannoy a déjà réparé la lampe de votre bureau. Il vous sourit. Il a de grandes mains, très adroites, et elles ne s’arrêtent jamais. Quand il n’a plus rien à réparer, il répare son stylo.',
    nodes: [
      N('t1', 1, 'Où étiez-vous cette nuit ?', 'Dans mon atelier, à gonfler des roues. De minuit cinquante à trois heures. Après, la machine à café. C’est la seule malade de l’étage que je sache soigner.'),
      N('t2', 1, 'Les sonnettes sont-elles fiables ?', 'Neuves de juin. Garanties. … Vous savez, quand il arrive un malheur, on accuse toujours le matériel. C’est humain.', 10),
      N('t3', 2, 'Mme Cassagne vous a appelé à minuit quarante et une.', 'Pour une sonnette à vérifier. J’ai dit : « Demain matin. » On ne réveille pas les gens pour une pile.', 10, { requires: { flags: ['z:heure'] } }),
      N('t4', 3, 'Pourquoi avoir dit « on s’en remet » ?', 'Parce que c’est vrai. On croit que non. Et puis le matin, on se lève, on répare un volet. … Je parle en général.', 15, { sets: ['thibaud_remet'] }),
      N('t5', 3, 'Monsieur Lannoy, que s’est-il passé dans la lingerie ?', 'Je venais chercher le carton. Rien d’autre. Elle était assise devant un vieux tableau, avec sa perfusion à côté, comme un chien. Elle s’est retournée, et elle riait. Elle pleurait et elle riait. Elle m’a dit : « Venez voir, le petit de la technique. Il n’a jamais été branché ! » Pendant six minutes, elle m’a parlé de 1979. Je n’écoutais pas. Je regardais le carton. Et puis elle l’a vu, elle aussi. Elle a lu l’étiquette. Elle n’a pas crié. Elle a dit : « Oh, mon petit. » C’est tout. « Oh, mon petit. » Je l’ai poussée pour passer. Je voulais juste passer.', 40, { requires: { flags: ['z:nom', 'thibaud_compresseur', 'thibaud_releve'] }, sets: ['thibaud_aveu'], confession: 'complete' })
    ],
    presents: [
      Pr('A11', 1, 'La Corse, oui. Très joli. Très… beaucoup de mer.', { sets: ['thibaud_corse'] }),
      Pr('B10', 2, 'Tiens, un vieux modèle. On les a tous jetés en juin. Enfin. On croyait.', { sets: ['thibaud_modele'], mood: 15 }),
      Pr('B09', 2, 'Un carton ? Il y a des cartons partout, dans un hôpital.', { sets: ['thibaud_carton'], mood: 10 }),
      Pr('C06', 3, 'Trente-deux minutes. … Un compresseur, ça chauffe. Il faut le laisser refroidir. [Il regarde l’escalier.]', { contradiction: true, requiresAsked: 't1', sets: ['thibaud_compresseur'], mood: 25 }),
      Pr('C03', 3, 'Un euro vingt. [Il rit, un peu trop longtemps.] Trois virements, soixante sonnettes, et c’est le café que vous me montrez du doigt. J’étais revenu pour changer celle de la 9. Je l’avais vue dans la liste. Je me disais depuis des jours : je vais la changer. Je suis arrivé trop tard d’une heure et demie.', { contradiction: true, sets: ['thibaud_releve'], mood: 35 }),
      Pr('C05', 3, 'La carte postale. J’ai laissé le prix. … Vous imaginez ? Je répare des pompes, des lits, des ascenseurs. Et j’ai laissé le prix.', { contradiction: true, sets: ['thibaud_carte'], mood: 25 }),
      Pr('C07', 3, 'Dix-sept. J’aurais dit douze. [Il ne sourit plus.] Je les remplaçais, vous savez. La nuit, une par une, avec les anciennes. Je voulais finir avant l’hiver.', { contradiction: true, sets: ['thibaud_dixsept'], mood: 30 }),
      Pr('C09', 3, '« Je ne veux punir personne. » [Il lit la phrase plusieurs fois.] Elle ne voulait punir personne.', { sets: ['thibaud_lettre'], mood: 40 })
    ],
    tooEarly: '« Ça, il faudrait que je regarde mes papiers. »',
    default: '« Je n’en sais rien. Mais si ça ne marche pas, je peux vous le réparer. »'
  },
  berenice: {
    mood: 30, intro: 'Bérénice Cassagne vous reçoit derrière un planning de janvier. Il est magnifique. En regardant bien, il y a une case vide, au 12 décembre, et elle l’a remplie trois fois, de trois couleurs différentes.',
    nodes: [
      N('b1', 1, 'Votre rapport accuse Leïla Haddadi.', 'Il ne l’accuse pas. Il met les choses dans l’ordre. C’est mon métier, l’ordre.'),
      N('b2', 1, 'Que voulait Mme Garrigue, à minuit et demi ?', 'Me lire un carnet. Je lui ai dit d’aller se coucher. J’ai dit « ma petite dame ». Elle avait fait quarante et un ans de nuits dans ce bureau, et je lui ai dit « ma petite dame ».', 10),
      N('b3', 2, 'De votre bureau, on ne voit pas le tableau. Comment avez-vous su, pour 3 h 12 ?', 'J’ai entendu courir. Non. J’ai… C’est écrit dans le rapport. C’est moi qui l’ai écrit.', 15, { requires: { flags: ['z:heure'] }, sets: ['berenice_lampe'] }),
      N('b4', 3, 'Madame Cassagne, dites-nous tout.', 'À deux heures dix, il m’a appelée. Il a dit : « La dame de la 12 s’est éteinte. Dans son sommeil. Et sa sonnette est de celles qui ne marchent pas. Si Leïla la trouve au matin, ça recommence comme en août. Il faut que ça sonne une fois. » Il a posé la vieille sonnette sur mon bureau, en passant. J’ai attendu qu’il soit avec le docteur, comme il l’avait dit. J’ai appuyé. … J’ai pensé : c’est pour protéger tout le monde. Et la petite a couru. Elle a couru, vous comprenez ? Vers une chambre où il n’y avait plus personne à sauver.', 30, { requires: { flags: ['berenice_ecoute'] }, sets: ['berenice_aveu'], confession: 'complete' })
    ],
    presents: [
      Pr('A05', 1, 'Le tableau a affiché le 12. Le tableau ne ment pas. … Il répète ce qu’on lui dit.', { sets: ['berenice_tableau'] }),
      Pr('B02', 2, 'Relais R3 ? Je ne m’occupe pas de la technique. Voyez avec Thibaud. [Elle aligne ses stylos.] Voyez avec Thibaud.', { sets: ['berenice_relais'], mood: 20 }),
      Pr('@poire', 2, '[Elle regarde l’objet. Elle ne le touche pas.] C’est petit, hein ? On ne croirait pas.', { sets: ['berenice_poire'], mood: 20 }),
      Pr('C08', 3, 'Dix minutes. J’ai signé en dix minutes. J’avais un planning à finir. … Si je les avais essayées, une seule fois, une par une, monsieur Vigier serait vivant. Je le sais depuis quatre mois. Je range mes stylos.', { contradiction: true, sets: ['berenice_signature'], mood: 25 }),
      Pr('C01', 3, 'Vous avez écouté. [Elle ferme les yeux.] Alors vous savez qu’il m’a dit « dans son sommeil ». Je l’ai cru. J’avais tellement envie de le croire.', { contradiction: true, sets: ['berenice_ecoute'], mood: 30 })
    ],
    tooEarly: '« Ce n’est pas dans la procédure. »',
    default: '« Je vais le noter. En vert. »'
  },
  edmond: {
    mood: 25, intro: 'Edmond Maillard a tiré la couverture jusqu’aux yeux quand vous êtes entrés. Il tousse, très bien. À la place du thermomètre, au mur, il y a un diapason. « La porte est un fa, dit-il d’une voix mourante. Fermez-la, elle est fausse. »',
    nodes: [
      N('e1', 1, 'Avez-vous entendu quelque chose, cette nuit ?', 'J’ai dormi comme une pierre. Une pierre très malade.'),
      N('e2', 1, 'Vous connaissez tous les bruits de l’étage ?', 'La trappe à linge fait un do. L’ascenseur, un sol un peu bas. Le docteur a une trompette dans la poche, en ré. Je n’ai rien demandé.', -5),
      N('e3', 2, 'La lingerie touche votre mur. Qu’avez-vous entendu à 1 h 47 ?', '… Elle riait. À travers le mur, j’ai entendu une dame de soixante-quatorze ans qui riait comme une gamine. Je me suis dit : tant mieux. Et puis je n’ai plus rien entendu du tout. Je n’ai pas appelé. J’étais censé dormir.', 15, { requires: { flags: ['z:heure'] }, sets: ['edmond_rire'] }),
      N('e4', 3, 'Vous êtes guéri, monsieur Maillard ?', 'Depuis trois semaines. Ne le dites pas. Chez moi, à trois heures du matin, personne ne s’arrête devant la porte pour savoir si je respire.', 0, { requires: { flags: ['edmond_ecoute'] }, sets: ['edmond_gueri'] })
    ],
    presents: [
      Pr('B03', 2, 'Vous avez écouté ma femme ? [Un long silence.] Elle a une jolie voix, hein ? C’est un la. Un vrai la. Je n’ai jamais eu à l’accorder. … Bon. Oui, j’ai entendu le lit. Un si bémol à l’aller. Un la, au retour. J’aurais dû me lever.', { contradiction: true, requiresAsked: 'e1', sets: ['edmond_ecoute'], confession: 'partielle', mood: 20 }),
      Pr('B08', 2, 'La 13 ? Le lit d’à côté n’a pas de numéro, et le chauffage chante la nuit. Je me doutais bien que c’était une ancienne.', { sets: ['edmond_treize'] }),
      Pr('C13', 3, '« Il n’a pas dormi. » Me voilà dénoncé par un matelas.', { contradiction: true, sets: ['edmond_balance'] })
    ],
    tooEarly: '« Je suis trop faible pour cette question. »',
    default: '« Ce n’est pas un bruit, ça. Je n’y connais rien. »'
  },
  anouk: {
    mood: 35, intro: 'Le docteur Peyrac s’est endormie entre votre première phrase et votre deuxième. Elle se réveille en sursaut. « Présente. » Dans sa poche, quelque chose de rond et de rouge fait une bosse.',
    nodes: [
      N('a1', 1, 'Où étiez-vous entre 1 h et 3 h ?', 'Je dormais. Sur le canapé. Il est trop court, je dors en virgule.'),
      N('a2', 1, 'Votre constat dit « beaucoup plus tôt ». Pourquoi l’avoir barré ?', 'Je ne l’ai pas barré. Je l’ai suivi d’un « puisqu’elle a sonné ». C’est pareil. J’ai cru une lampe plutôt que mes mains.', 10),
      N('a3', 2, 'Qui a parlé des sonnettes le premier, à 3 h 12 ?', 'Lui. La lampe s’est allumée, et il a souri. Pas à moi. À la lampe. J’étais trop fatiguée pour trouver ça triste.', 10, { requires: { flags: ['z:heure'] }, sets: ['anouk_sourire'] }),
      N('a4', 3, 'Vous êtes drôle, en clown ?', 'Non. Je rate tout. Les balles tombent, la trompette se coince. La petite de la 6 m’a dit : « Tu es nulle. Reviens demain. » C’est le plus beau compliment de mes études.', -5, { requires: { flags: ['anouk_nez'] }, sets: ['anouk_demain'] })
    ],
    presents: [
      Pr('B13', 2, 'Où avez-vous trouvé… [Elle sort le nez rouge, et elle le pose sur la table, tout doucement.] J’étais chez les enfants. Je n’ai pas le droit de quitter l’étage. Pendant que je faisais tomber des balles, elle mourait, ici. Je ne sais pas comment on range ça.', { contradiction: true, requiresAsked: 'a1', sets: ['anouk_nez'], confession: 'partielle', mood: 20 }),
      Pr('B01', 2, 'Une heure quarante-sept. Mes mains le disaient. … J’écrirai une correction. En rouge. Assortie.', { sets: ['anouk_correction'] })
    ],
    tooEarly: '« Je peux répondre après un café ? »',
    default: '« Je n’en sais rien. Je suis réveillée depuis hier. »'
  },
  jocelyn: {
    mood: 35, intro: 'Jocelyn Quintin vous reçoit dans le monte-lits, assis sur un tabouret. Il vous demande si vous avez froid. Il a posé un plaid sur l’appareil de contrôle. « Il travaille beaucoup, lui aussi. »',
    nodes: [
      N('j1', 1, 'Où étiez-vous, vers 1 h 45 ?', 'À la radio, avec le lit 10. Une radio du genou. Du genou gauche. Les deux genoux.'),
      N('j2', 1, 'Vous parlez aux lits ?', 'On ne pousse pas quelqu’un comme un chariot. Je dis : « Attention, on tourne. » Il y a des gens qui n’ont pas été prévenus depuis des années.', -5),
      N('j3', 2, 'Qui aurait pu pousser le lit 12 ?', 'Quelqu’un de costaud, qui connaît le frein, et qui ne connaît pas les virages. Un infirmier sait tourner. Un technicien sait réparer la roue. Ce n’est pas pareil.', 0, { requires: { flags: ['z:heure'] }, sets: ['jocelyn_frein'] }),
      N('j4', 3, 'Rosemonde Carmona a témoigné pour vous.', '« Le jeune homme m’a montré Orion, et j’ai vu passer un avion. Écrivez-le. » Elle a dit cela ? … Vous l’avez écrit ?', -10, { requires: { flags: ['jocelyn_orion'] }, sets: ['jocelyn_temoin'] })
    ],
    presents: [
      Pr('A07', 1, 'Vous écoutez les téléphones. Bon. … Elle a quatre-vingt-dix ans. Elle était astronome amateur. Elle m’a dit : « Je voudrais dire bonsoir à quelqu’un. » Je l’ai montée. Je le referais ce soir.', { contradiction: true, requiresAsked: 'j1', sets: ['jocelyn_orion'], confession: 'partielle', mood: 15 }),
      Pr('B04', 2, 'Il note même le poids ? Trois couvertures, ça se voit ?', { contradiction: true, sets: ['jocelyn_monte'] }),
      Pr('C12', 3, 'On nous voit de dos. Elle est belle, cette image. Je pourrais en avoir une copie ? Pas pour moi. Pour sa table de nuit.', { sets: ['jocelyn_image'], mood: -5 })
    ],
    tooEarly: '« Je ne sais pas. Attention à la marche. »',
    default: '« Moi, je pousse. Je ne regarde pas toujours ce qu’il y a dedans. »'
  },
  sidonie: {
    mood: 30, intro: 'Dans la buanderie, il fait trente degrés. Sidonie Ravenel repasse sans vous regarder. À la radio, une voix demande la capitale de la Mongolie. « Oulan-Bator », dit-elle au fer à repasser.',
    nodes: [
      N('s1', 1, 'Que faisiez-vous vers 1 h 45 ?', 'J’appelais un fournisseur de lessive. Un grand fournisseur. National.'),
      N('s2', 1, 'Vous connaissiez Philomène Garrigue ?', 'Quarante ans. Elle descendait à quatre heures, pour se réchauffer les mains sur les draps. On ne se parlait pas. On écoutait la radio. C’est très reposant, une amie qui ne parle pas.', -5),
      N('s3', 2, 'Le compresseur, à quelle heure s’est-il arrêté ?', 'Un peu avant que je… que je téléphone. Je me suis dit : « Quelle chance, on m’entendra mieux. » Il a repris après. Après la onzième question. Je veux dire : après la lessive.', 10, { requires: { flags: ['z:heure'] }, sets: ['sidonie_compresseur'] }),
      N('s4', 3, 'Qui est la Reine du Repassage ?', 'Onze semaines invaincue. J’ai arrêté l’école à quatorze ans. Alors je lis les journaux, avant d’emballer la vaisselle dedans. Si on apprend que je joue pendant le service, on me coupera la ligne. Et je n’ai pas encore eu la question sur les volcans.', -5, { requires: { flags: ['sidonie_radio'] }, sets: ['sidonie_reine'] })
    ],
    presents: [
      Pr('B12', 2, 'Radio Nocturne. Bon. Ce n’est pas un fournisseur de lessive. Mais ils font de la publicité pour une lessive.', { contradiction: true, requiresAsked: 's1', sets: ['sidonie_radio'], confession: 'partielle', mood: 15 }),
      Pr('B10', 2, 'Elle sonnait dans mes draps, la pauvre. Je n’ai touché à rien. J’ai pris une pince à linge. Neuve.', { sets: ['sidonie_pince'] }),
      Pr('C11', 3, 'J’ai lavé les draps de la 13, ce matin-là. J’étais petite apprentie, j’avais neuf ans, j’aidais ma mère. La jeune infirmière pleurait contre le radiateur. Ma mère m’a dit : « Ne la regarde pas. » Je l’ai regardée.', { sets: ['sidonie_souvenir'], mood: 5 })
    ],
    tooEarly: '« Posez-moi une question de géographie, plutôt. »',
    default: '« Je passe. »'
  }
};
const SUS = [['leila', 'Leïla Haddadi'], ['thibaud', 'Thibaud Lannoy'], ['berenice', 'Bérénice Cassagne'], ['edmond', 'Edmond Maillard'], ['anouk', 'Dr Anouk Peyrac'], ['jocelyn', 'Jocelyn Quintin'], ['sidonie', 'Sidonie Ravenel']];
export const accusation = {
  intro: 'Vendredi, 8 h moins dix. Le ciel devient gris derrière la fenêtre de la chambre 12. Au bout du couloir, l’équipe de jour accroche ses manteaux. On parle fort, on rit : c’est le matin. Leïla Haddadi a mis le sien. Elle a posé son badge sur le comptoir, bien droit. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Philomène Garrigue ?', points: 30, choices: SUS, answer: 'thibaud' },
    { id: 'complice', text: 'Qui a aidé {qui}, même sans le vouloir ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS], answer: 'berenice' },
    { id: 'comment', text: 'Comment est-elle morte ?', points: 10, choices: [['perfusion', 'À cause de sa perfusion'], ['lit', 'D’une chute contre le cadre de son lit'], ['radiateur', 'Poussée contre un radiateur de fonte'], ['froid', 'De froid, la fenêtre ouverte']], answer: 'radiateur' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['chambre12', 'Dans la chambre 12'], ['lingerie', 'Dans la lingerie, l’ancienne chambre 13'], ['bureau', 'Dans le bureau de la cadre'], ['atelier', 'Dans l’atelier technique'], ['chambre9', 'Dans la chambre 9']], answer: 'lingerie' },
    { id: 'quand', text: 'À quelle heure exacte ?', points: 10, choices: [['t0129', '1 h 29'], ['t0147', '1 h 47'], ['t0156', '1 h 56'], ['t0312', '3 h 12'], ['t0314', '3 h 14']], answer: 't0147' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['heritage', 'Pour garder son argent'], ['bruit', 'Parce qu’elle empêchait l’étage de dormir'], ['sonnettes', 'Pour cacher la vente de soixante vieilles sonnettes, dont une a coûté la vie à un malade'], ['etoiles', 'Pour ne pas être renvoyé à cause d’une sortie sur le toit'], ['vieux', 'Pour venger la malade de 1979']], answer: 'sonnettes' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['horloge', 'On a changé l’heure du tableau'], ['sonnette', 'On l’a recouchée dans son lit, puis on a sonné à sa place avec une autre sonnette'], ['costume', 'Quelqu’un s’est couché à sa place'], ['camera', 'On a effacé la caméra du couloir']], answer: 'sonnette' }
  ]
};
export const solution = {
  summary: 'Thibaud Lannoy, responsable technique, a tué Philomène Garrigue le vendredi 12 décembre 2031 à 1 h 47, dans la lingerie, l’ancienne chambre 13. Il venait enlever un carton : la preuve que les soixante sonnettes « neuves » de l’hôpital étaient des vieilles, qu’il avait achetées 900 € et revendues 28 800 €. L’une d’elles, vide, avait coûté la vie à Marceau Vigier en août. Il l’a poussée contre le radiateur, l’a recouchée, et a demandé à Bérénice Cassagne de sonner. Elle croyait à une mort naturelle.',
  how: 'Une poussée, une seule, contre le vieux radiateur de fonte (B01, B08, B09). Le tuyau de la perfusion s’est arraché dans la chute.',
  why: 'Soixante vieilles sonnettes achetées 15 € pièce et revendues 480 € (C03, C02), dix-sept muettes (C07), un mort en août (A11). Philomène Garrigue les testait une par une, et devait donner son carnet à 9 h (A14, C09).',
  when: '1 h 47 : 574 ml passés dans la pompe, soit 360 ml avant minuit, puis 214 ml à 2 ml par minute (A03, A12). Le lit est vide de 1 h 29 à 1 h 56 (A09).',
  staging: 'À 1 h 50, il va chercher le lit 12, y couche le corps et le ramène (B03, A09). Il ouvre la fenêtre pour refroidir la chambre. À 2 h 10, il appelle Bérénice Cassagne (B12). Il règle l’ancienne sonnette de la chambre 9 sur le numéro 12 (B10). À 3 h 06, il va réparer une machine à café, devant un témoin (B11). À 3 h 12, Bérénice Cassagne appuie, depuis son bureau (B02, C01).',
  twist: 'En janvier 1979, on avait accusé Philomène Garrigue de ne pas avoir entendu la sonnette de la chambre 13. Cette nuit, elle a retourné le vieux tableau : le fil n’avait jamais été branché. Personne n’avait rien entendu, parce que personne n’avait pu sonner. Elle est morte quelques minutes après avoir appris qu’elle était innocente. Et sa découverte innocente, le même matin, une autre infirmière.',
  chain: [
    'La sonnette est hors de portée du lit, les pantoufles sont pleines de peluches, les coins sont mal pliés (A03, A08) : elle n’était pas dans son lit, et ce n’est pas une infirmière qui l’a bordée.',
    'La balance ne sent plus aucun mouvement depuis 1 h 56 (A09, A08) : à 3 h 12, une morte a sonné.',
    'Le lit est resté vide 27 minutes (A09). La pompe s’est arrêtée à 574 ml, donc à 1 h 47 (A03, A12).',
    'De la fonte et de la peinture crème dans la blessure (B01) : le radiateur de la lingerie (B08, B09), l’ancienne chambre 13. La porte se referme toute seule (A04) : pour entrer, il faut une clé. Philomène Garrigue avait la troisième ; Sidonie Ravenel et Thibaud Lannoy ont les deux autres (A06).',
    'À 1 h 47, tout le monde est ailleurs, avec une preuve : Leïla et Bérénice au téléphone (B12), le docteur chez les enfants (B13), Jocelyn sur la terrasse (B04, C12), Edmond dans son lit et Sidonie à la radio (C13).',
    'Thibaud Lannoy, lui, dit que son compresseur a tourné sans arrêt (A13). Il s’est tu de 1 h 36 à 2 h 08 (C06). Sidonie Ravenel l’avait remarqué (B07).',
    'À 3 h 12, l’appel arrive par le relais R3 (B02). Le poste est vide, et la salle de garde a deux témoins (B11) : on a sonné du bureau de Bérénice Cassagne. Elle le dit elle-même (C01).',
    'La sonnette est l’ancienne de la chambre 9, réglée sur 12 (B10). Seul l’atelier peut faire ce réglage (C07). Le test ADN du ruban coupé avec les dents le confirme.',
    'Carillon Services verse 3 × 9 600 € à Thibaud Lannoy (C03) : 28 800 €, le prix des sonnettes (C02). Le tampon est dans son tiroir (C05). Et le 9 août, à 4 h 12, il n’était pas en Corse : il buvait un café au troisième étage (C03).'
  ],
  eliminations: [
    { suspect: 'leila', pieces: ['B12', 'B02'], reason: 'De 1 h 33 à 2 h 12, elle compte l’armoire à pharmacie en vidéo, sans interruption. À 3 h 12, elle est dans la chambre 9 : elle n’a pas sonné non plus.' },
    { suspect: 'edmond', pieces: ['C13', 'A06'], reason: 'Son lit pèse 68 kg toute la nuit, et il bouge. Il n’a pas de clé.' },
    { suspect: 'anouk', pieces: ['B13', 'C13'], reason: 'Elle est au pavillon des enfants de 1 h 25 à 2 h 12, à six minutes de l’étage.' },
    { suspect: 'jocelyn', pieces: ['C12', 'B04'], reason: 'À 1 h 47, il est filmé sur la terrasse avec le lit 10.' },
    { suspect: 'sidonie', pieces: ['C13', 'B12'], reason: 'Elle a une clé, mais de 1 h 44 à 1 h 51, elle répond en direct à la radio, depuis la buanderie.' },
    { suspect: 'berenice', pieces: ['B12', 'C01'], reason: 'Elle n’a pas tué : de 1 h 35 à 1 h 58, elle parle avec la cellule des lits. Mais c’est elle qui a sonné à 3 h 12. Elle est la complice.' }
  ],
  redHerrings: [
    { what: 'La sonnette de 3 h 12', resolution: 'Elle n’a pas été pressée par Philomène Garrigue, mais par Bérénice Cassagne, depuis son bureau.' },
    { what: 'La dispute de 23 h 20', resolution: 'Philomène Garrigue voulait dire à Leïla Haddadi qu’elle était innocente. Leïla ne voulait plus l’entendre.' },
    { what: 'La fièvre d’Edmond Maillard', resolution: 'Une ampoule. Il est guéri depuis trois semaines, et personne ne l’attend.' },
    { what: 'La « radio » du lit 10', resolution: 'Jocelyn Quintin a emmené Rosemonde Carmona voir Orion.' },
    { what: 'Le sommeil du docteur Peyrac', resolution: 'Elle faisait le clown pour une petite fille qui ne riait plus.' },
    { what: 'Le fournisseur de lessive', resolution: 'Sidonie Ravenel est la Reine du Repassage, onze semaines invaincue.' },
    { what: 'La lampe allumée dans la chambre 9', resolution: 'Leïla Haddadi veillait une chambre vide.' },
    { what: 'La main froide de la victime', resolution: 'La fenêtre avait été ouverte exprès, par −4 degrés.' }
  ],
  epilogue: [
    'Thibaud Lannoy a demandé une seule chose : finir. On l’a laissé dévisser la sonnette de la chambre 9, entre deux policiers. Il a mis une pile. Il a mis un fil. Il a appuyé. Au bout du couloir, une lampe s’est allumée. Il a dit : « Voilà. Ce n’était pas compliqué. » Bérénice Cassagne a repris un crayon et a essayé les soixante sonnettes, une par une. Il lui a fallu deux heures et dix minutes.',
    'Le docteur Peyrac a rendu le nez rouge ; on lui en a donné un à elle. Jocelyn Quintin a été convoqué par la direction, qui a mis à son planning, le jeudi, une ligne nouvelle : « Étoiles ». Edmond Maillard est sorti le lundi. Il revient le soir, bénévole, accorder le piano du hall. À trois heures du matin, il téléphone à la buanderie, pour souffler les réponses de musique à la Reine du Repassage.',
    'On a rouvert la lingerie. On a remis une plaque : 13. Leïla Haddadi y a accroché le vieux tableau, à l’envers, pour qu’on voie le fil. Quand un nouveau commence de nuit, elle l’emmène devant, et elle ne dit rien. La dernière page du livret a été imprimée, cette fois : « Vérifiez la sonnette avant d’accuser l’infirmière. » Et le vendredi 12 décembre, à 8 h, quand la juge a rappelé Leïla dans le couloir, elle n’a pas entendu tout de suite. Elle dormait. Assise, la joue contre le mur de la chambre 9. Pour la première fois depuis le mois d’août.'
  ]
};

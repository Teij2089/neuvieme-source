// Sous silence — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  gauthier: {
    mood: 35, intro: 'Gauthier Vauquelin vous reçoit dans sa chambre, porte ouverte, chemise impeccable. Sur le bureau, une pile de messages à relire, parfaitement droite. « Je vous en prie, asseyez-vous. Je ferai tout pour vous aider. »',
    nodes: [
      N('g1', 1, 'Où étiez-vous pendant le silence ?', 'Ici. De 21 h 30 à 22 h 45. Je relisais le courrier de l’équipage. Je n’ai pas bougé.'),
      N('g2', 1, 'Que pensiez-vous d’Yvon Kerleau ?', 'Un roc. Il m’a appris le métier. Cela rend le geste de ce garçon encore plus incompréhensible.', 5),
      N('g3', 1, 'Comment avez-vous su qu’Elouan Rivoal était le frère de Corentin Madec ?', 'Il écrit à sa mère chaque semaine. Je relis tout. J’aurais dû en parler plus tôt.', 10),
      N('g4', 2, 'Qui avait la clé du local du sas ?', 'Yvon, Régis, vous… et moi, en théorie. Je n’y vais jamais. Je n’aime pas cet endroit.', 15, { requires: { flags: ['z:heure'] } }),
      N('g5', 3, 'Il est temps de dire ce qui s’est passé au local du sas.', 'Il avait apporté deux cafés. Il avait mis deux sucres dans le mien. Il s’en souvenait. Il a dit : « On signe tous les deux, et on dort enfin. » J’ai regardé la porte du sas. J’entends encore les coups, vous savez. Trois, puis trois. Il s’est retourné pour poser son gobelet. Le plomb était dans ma main. Après, il y a eu un silence. Un vrai. J’ai appelé Régis : « Il va parler de Madec. Monte. »', 40, { requires: { flags: ['gauthier_absent', 'gauthier_cafe', 'gauthier_madec'] }, sets: ['gauthier_aveu'] })
    ],
    presents: [
      Pr('B04', 2, 'Deux oublis sur sept. Je lisais. On oublie tout, quand on lit.', { contradiction: true, requiresAsked: 'g1', sets: ['gauthier_absent'] }),
      Pr('A06', 1, 'J’ai cette clé, oui. Comme Yvon. Comme vous.', { sets: ['gauthier_cle'] }),
      Pr('B05', 2, 'Deux sucres ? La moitié du bord prend deux sucres.', { contradiction: true, sets: ['gauthier_sucre'] }),
      Pr('@mug', 2, 'Un gobelet comme il y en a cent. Je ne vois pas ce qu’il aurait à dire.', { contradiction: true, sets: ['gauthier_gobelet'] }),
      Pr('B13', 2, '« Une autre personne »… Ce peut être n’importe qui. Le petit Rivoal, par exemple.', { contradiction: true, sets: ['gauthier_rdv'] }),
      Pr('C09', 3, 'Ma chemise… J’ai renversé mon café. Le matin. … Non. Le sac était vide à 21 h. Je vois.', { contradiction: true, sets: ['gauthier_cafe'], mood: 20 }),
      Pr('C05', 3, 'Vous avez ouvert mon tiroir. J’ai entouré ces lettres par jeu.', { contradiction: true, sets: ['gauthier_madec'], mood: 20 }),
      Pr('C11', 3, 'Supprimer un message, c’est mon travail.', { contradiction: true, sets: ['gauthier_message'], mood: 15 }),
      Pr('C03', 3, 'Régis m’a appelé pour un fusible. Cinq secondes.', { contradiction: true, sets: ['gauthier_absent'], mood: 15 }),
      Pr('C02', 3, 'Éteignez cette bande. S’il vous plaît. Éteignez-la.', { contradiction: true, sets: ['gauthier_madec'], mood: 25 }),
      Pr('C13', 3, 'Il l’avait gardée. Quatre ans. Il l’avait gardée.', { contradiction: true, sets: ['gauthier_madec'], mood: 25 }),
      Pr('C07', 3, 'J’ai travaillé vingt ans pour cette feuille.', { sets: ['gauthier_poste'], mood: 15 })
    ],
    tooEarly: 'Gauthier Vauquelin regarde sa montre. « L’hélicoptère arrive à 18 h. Vous devriez plutôt voir du côté du vestiaire de Rivoal. »',
    default: '« Je crains de ne pas pouvoir vous éclairer là-dessus. »'
  },
  regis: {
    mood: 35, intro: 'Régis Falcoz vous reçoit au PC électrique, debout devant ses cadrans. Ses mains sont pleines de petites cicatrices rondes. Il ne vous propose pas de siège.',
    nodes: [
      N('r1', 1, 'Où étiez-vous pendant le silence ?', 'Ici. De 20 h à minuit. Je n’ai pas quitté mon tableau.'),
      N('r2', 1, 'Vous avez vu passer Yvon Kerleau ?', 'Vers 22 h 25. Il faisait sa ronde. Un signe de la main.', 10),
      N('r3', 2, 'Pourquoi n’avez-vous pas répondu au central à 22 h 30 ?', 'J’étais… aux bacs. En bas. Pour un contrôle.', 20, { requires: { flags: ['z:trajet'] } }),
      N('r4', 3, 'Dites-nous la vérité, monsieur Falcoz.', 'En 2024, j’ai dit : « Sas vide. » Deux mots. Je n’avais pas regardé. Jeudi, le voyant s’est allumé. Le second a dit : « Il va parler de Madec. Monte. » Yvon était par terre. On m’a dit : mets-le au pied d’une échelle, la commandante va plonger, on croira qu’il est tombé. Je l’ai tiré sous les planchers, quinze minutes, dans le noir, son visage à côté du mien. Je n’ai pas frappé. Mais ça fait deux fois que je dis que tout est vide.', 35, { requires: { flags: ['regis_absent', 'regis_madec'] }, sets: ['regis_aveu'] })
    ],
    presents: [
      Pr('B03', 2, 'J’étais aux bacs, je l’ai dit. Le voyant, on ne le voit pas d’en bas.', { contradiction: true, requiresAsked: 'r1', sets: ['regis_absent'] }),
      Pr('A09', 1, 'À l’envers ? Je ne sais pas, moi. Il était dans l’ombre. J’ai vu une clé, une lampe…', { contradiction: true, requiresAsked: 'r2', sets: ['regis_ronde'] }),
      Pr('A07', 1, 'Vous voyez : à 22 h 10, je lisais mes éléments. Ma voix est sur la bande.', { sets: ['regis_telephone'] }),
      Pr('B11', 2, 'L’acide, oui. Regardez mes mains. Ça troue tout.', { contradiction: true, sets: ['regis_acide'] }),
      Pr('B02', 2, 'La trappe de la soute… Je contrôlais. Vingt-deux minutes, oui. Je suis consciencieux.', { contradiction: true, sets: ['regis_trappe'] }),
      Pr('C12', 3, 'J’ai mis un chiffre au hasard. Je n’étais pas là pour lire le vrai.', { contradiction: true, sets: ['regis_absent'], mood: 25 }),
      Pr('C03', 3, 'Le sas a appelé. J’ai décroché. J’aurais dû laisser le voyant allumé.', { contradiction: true, sets: ['regis_absent'], mood: 20 }),
      Pr('C02', 3, 'C’est ma voix. « Sas vide. » Je l’entends toutes les nuits.', { contradiction: true, sets: ['regis_madec'], mood: 25 }),
      Pr('C13', 3, 'On a signé tous les trois. Le même stylo.', { contradiction: true, sets: ['regis_madec'], mood: 25 })
    ],
    tooEarly: '« J’ai des tensions à lire. »',
    default: '« Je ne sais pas. »'
  },
  elouan: {
    mood: 40, intro: 'Elouan Rivoal est assis au bord de sa bannette, les mains entre les genoux. Un marin garde la porte. « Mon frère dormait là, juste au-dessus. J’ai demandé la même place. »',
    nodes: [
      N('e1', 1, 'Aviez-vous parlé à Yvon Kerleau ?', 'Non. Jamais, en dehors du service.'),
      N('e2', 1, 'Pourquoi avoir caché votre vrai nom ?', 'Rivoal, c’est le nom de jeune fille de ma mère. Si j’avais dit Madec, on m’aurait regardé comme un fantôme.', 5),
      N('e3', 1, 'Vous croyez à ce que dit le rapport sur Corentin ?', 'Corentin remettait ses chaussures droites avant de dormir. Lui, désobéir ? Non.', 10)
    ],
    presents: [
      Pr('A13', 1, 'C’est vrai. Il est venu à 20 h 30. Il a dit : « Ton frère n’a pas désobéi. » J’ai crié. Je l’ai traité de lâche. Il voulait m’expliquer, et moi je suis parti. Si j’étais resté une minute de plus…', { contradiction: true, requiresAsked: 'e1', sets: ['elouan_dispute'], confession: 'partielle' }),
      Pr('A03', 1, 'Mes clés à moi, je les jette au fond. Celles-là étaient accrochées. Comme dans une vitrine.', { sets: ['elouan_cles'] }),
      Pr('B04', 2, 'J’ai appuyé à chaque fois. On ne dort pas, pendant le silence. On écoute.', { sets: ['elouan_bouton'] }),
      Pr('C04', 3, '… Je peux la garder ?', { sets: ['elouan_lettre'] })
    ],
    tooEarly: '« Je ne comprends pas. »',
    default: '« Je ne sais pas. »'
  },
  salome: {
    mood: 30, intro: 'Le Dr Benhamou vous reçoit à l’infirmerie, grande comme un placard. Elle a l’air de ne pas avoir dormi. « Au moins, vous, je sais où vous étiez. »',
    nodes: [
      N('s1', 1, 'Comment allait Yvon Kerleau ?', 'Bien. Un genou raide, rien de plus. Je l’avais déclaré apte.'),
      N('s2', 1, 'Pourquoi avoir écrit « 22 h 47 » ?', 'Parce qu’il y avait une échelle, une plongée, et un mort en bas. J’ai lu l’histoire au lieu de lire le corps.', 10),
      N('s3', 2, 'Vous n’avez jamais quitté le pupitre du caisson ?', 'Si je lâche le levier, vous remontez trop vite, et vous mourez. Alors non.', 5, { requires: { flags: ['z:heure'] } })
    ],
    presents: [
      Pr('B01', 2, 'Fontanel l’a vu. Oui, Yvon était très malade. Il m’a demandé une dernière mission, et de n’en parler à personne. Il disait : « J’ai une chose à réparer là-dessous. » J’ai cru qu’il parlait d’une machine.', { contradiction: true, requiresAsked: 's1', sets: ['salome_malade'], confession: 'partielle' }),
      Pr('A05', 1, 'Une heure quarante-deux, le bras levé. Vous me devez un massage.', { sets: ['salome_caisson'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je n’ai rien à ajouter. »'
  },
  marius: {
    mood: 25, intro: 'Marius Le Floch pétrit son pain sans vous regarder. Derrière le four, quelque chose fait « ploc ». Il pose aussitôt une casserole devant.',
    nodes: [
      N('m1', 1, 'Où étiez-vous pendant le silence ?', 'Dans ma bannette, au poste avant. J’ai dormi de 22 h à 23 h.'),
      N('m2', 1, 'Vous aviez un problème avec Yvon Kerleau ?', 'Il voulait me débarquer. Pour deux bouteilles ! Enfin, on se respectait. Je lui gardais toujours le croûton.', 10)
    ],
    presents: [
      Pr('B04', 2, 'Ah. Le bouton dit « cuisine ». Bon. J’ai un petit alambic, derrière le four. Le silence, c’est le meilleur moment : personne ne se promène. Ne le dites pas à la commandante. Dites-lui que c’est du vinaigre.', { contradiction: true, requiresAsked: 'm1', sets: ['marius_alambic'], confession: 'partielle' }),
      Pr('B05', 2, 'Deux sucres dans l’un, rien dans l’autre. Un cuisinier n’oublie pas ça.', { sets: ['marius_sucres'] }),
      Pr('C09', 3, 'Très sucré, vous dites ? Alors ce n’était pas le café d’Yvon.', { sets: ['marius_chemise'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  lorna: {
    mood: 30, intro: 'Lorna Arnoux enlève un seul côté de son casque. Elle parle tout bas, par habitude, et regarde vos lèvres quand vous répondez.',
    nodes: [
      N('l1', 1, 'Avez-vous entendu quelque chose d’anormal ?', 'Non. La frégate, la mer, et nous qui faisions semblant de ne pas exister.'),
      N('l2', 1, 'Que pensiez-vous d’Yvon Kerleau ?', 'Ses clés faisaient un fa dièse. C’est idiot, mais ça me manque.', 10)
    ],
    presents: [
      Pr('C06', 3, 'Alors, je ne l’avais pas rêvé. … Je perds l’ouïe depuis un an. Je n’ai rien dit. J’ai entendu ce choc, je l’ai écrit, et je l’ai rayé, parce que je n’ai plus confiance. Si j’avais parlé, on l’aurait trouvé à 22 h 11.', { contradiction: true, requiresAsked: 'l1', sets: ['lorna_oreille'], confession: 'partielle' }),
      Pr('B07', 2, 'J’ai rayé, oui. N’insistez pas.', { sets: ['lorna_raye'] }),
      Pr('A07', 1, 'C’est ma voix. La frégate au deux-un-zéro. Six personnes m’entouraient.', { sets: ['lorna_bande'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je n’ai rien entendu là-dessus. »'
  },
  viviane: {
    mood: 30, intro: 'Viviane Astier vous reçoit au central, une main sur le périscope. Elle parle sans quitter ses cadrans des yeux. « Trente vies. Une seule coque. Et j’en ai perdu une. »',
    nodes: [
      N('v1', 1, 'Yvon Kerleau vous avait-il demandé quelque chose, avant de mourir ?', 'Non. Rien.'),
      N('v2', 1, 'Pourquoi avoir ordonné la plongée de 22 h 47 ?', 'C’était prévu dans l’exercice. Tous les officiers connaissaient l’heure.', 10)
    ],
    presents: [
      Pr('B13', 2, 'J’ai écrit « Après l’exercice ». Trois mots. J’avais une frégate sur le dos. Il m’a dit : « Bien, commandante. » Et il est parti chercher quelqu’un d’autre à qui parler.', { contradiction: true, requiresAsked: 'v1', sets: ['viviane_demande'], confession: 'partielle' }),
      Pr('A07', 1, 'C’est moi. « Personne ne respire. » Je ne le dirai plus jamais.', { sets: ['viviane_bande'] }),
      Pr('C02', 3, 'Gauthier commandait le quart. Il m’a regardée dans les yeux pendant quatre ans.', { sets: ['viviane_madec'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je n’ai rien à déclarer de plus. »'
  }
};

const SUS = [['gauthier', 'Gauthier Vauquelin'], ['regis', 'Régis Falcoz'], ['elouan', 'Elouan Rivoal'], ['salome', 'Dr Salomé Benhamou'], ['marius', 'Marius Le Floch'], ['lorna', 'Lorna Arnoux'], ['viviane', 'Viviane Astier']];
export const accusation = {
  intro: 'Vendredi, 17 h passées. L’hélicoptère a décollé. La major Calvez attend votre conclusion. À 18 h, le bateau replonge pour trente-quatre jours. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Yvon Kerleau ?', points: 30, choices: SUS, answer: 'gauthier' },
    { id: 'complice', text: 'Qui a aidé {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'gauthier')], answer: 'regis' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['chute', 'D’une chute dans l’échelle'], ['pousse', 'Poussé dans l’échelle pendant la plongée'], ['plomb', 'Frappé à la tête avec un plomb de plongée'], ['noye', 'Noyé dans le sas']], answer: 'plomb' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['torpilles', 'Au poste torpilles'], ['sas', 'Au local du sas'], ['soute', 'Dans la soute à batteries'], ['carre', 'Dans la chambre du second']], answer: 'sas' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t2210', '22 h 10'], ['t2224', '22 h 24'], ['t2230', '22 h 30'], ['t2236', '22 h 36'], ['t2247', '22 h 47']], answer: 't2210' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['rapport', 'Parce qu’il allait révéler la vérité sur la mort de Corentin Madec'], ['vengeance', 'Pour venger Corentin Madec'], ['alcool', 'Pour cacher un trafic d’alcool'], ['oreille', 'Pour cacher un problème de santé'], ['exercice', 'Pour faire échouer l’exercice']], answer: 'rapport' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['suicide', 'On a fait croire à un suicide'], ['chute', 'On a porté le corps au pied de l’échelle avant la plongée, fait sa ronde à sa place et caché ses clés chez Elouan Rivoal'], ['feu', 'On a provoqué un début d’incendie'], ['mer', 'On a voulu faire disparaître le corps en mer']], answer: 'chute' }
  ]
};

export const solution = {
  summary: 'Gauthier Vauquelin, commandant en second, a tué Yvon Kerleau le jeudi 10 février 2028 à 22 h 10, au local du sas de la Mélusine, en le frappant à la tête avec un plomb de plongée. Le 13 mars 2024, Vauquelin avait ordonné la plongée alors que le jeune Corentin Madec était encore dans le sas. Avec Régis Falcoz et Yvon Kerleau, il avait signé un faux rapport. Kerleau, très malade, voulait enfin dire la vérité à la mère du garçon. Appelé à 22 h 12, Régis Falcoz a descendu le corps, démonté le panneau taché de café et tiré le mort sur le chariot des batteries jusqu’au poste torpilles, onze minutes avant une plongée rapide que tous les officiers attendaient. Pendant ce temps, Vauquelin a fait la ronde de Kerleau à sa place, puis a caché ses clés dans le vestiaire d’Elouan Rivoal, le frère de Corentin.',
  how: 'Un coup unique, par-derrière, avec un plomb de plongée de 9 × 6 cm et de 1,8 kg (B01, B08), remis ensuite au râtelier, à l’envers (B09).',
  why: 'Corentin Madec était dans le sas quand Vauquelin a dit « On n’attend pas. Plongez. » (C02). La feuille d’appel a été refaite, le rapport falsifié (C13). Kerleau allait tout révéler à 2 h du matin (B10, C04). Vauquelin y perdait son commandement (C07).',
  when: '22 h 10 : le café du panneau a coulé avec 8 degrés d’inclinaison, nez en haut (A12, A14). Le bateau n’a eu cette assiette qu’à 22:10 (A08). Les micros du sonar donnent 22:10:42 (C06).',
  staging: 'Falcoz descend le corps par l’échelle, dévisse le panneau (B02), puis tire le chariot de 22:21 à 22:36 (A04, B11). Il jette le panneau au local à déchets, où rien n’est broyé pendant le silence (A12, A14). Vauquelin, qui a déjà changé de chemise (C09), fait la ronde à l’envers de 22:24 à 22:36 (A09, B04), puis laisse les clés dans le vestiaire d’Elouan Rivoal (A03), qu’il « trouve » à 1 h 05 (A01, C08). La plongée de 22 h 47 devait expliquer la chute, mais les vis ont glissé contre un corps déjà couché (A03).',
  twist: 'Pendant le grand silence, on ne pouvait ni laver une chemise, ni broyer un panneau. Le silence qui devait protéger l’assassin a gardé toutes les preuves. Et quatre ans plus tôt, c’est aussi le silence de trois hommes qui avait enterré Corentin Madec une seconde fois.',
  chain: [
    'La ronde de 22 h 24 est faite à l’envers et deux fois trop vite (A09) par quelqu’un qui n’a pas le genou raide de Kerleau (A02).',
    'Les vis renversées à 22 h 47 (A10) se sont arrêtées contre le corps, et aucune n’est dessous (A03) : il était déjà couché là.',
    'Le café du panneau a coulé à 8 degrés vers l’arrière (A12) : nez en haut (A14), donc à 22 h 10 (A08).',
    'Le seul panneau blanc de 60 × 40 cm est celui du sas (B12, B09). Deux personnes y sont entrées avant 22 h 10 (B02) : c’est là que Kerleau a été frappé.',
    'L’arme est un bloc de plomb de 9 × 6 cm : un plomb de plongée (B01, B08).',
    'Gauthier Vauquelin manque à 22:10 et à 22:30 (B04), a la clé (A06), et prend deux sucres (B05). Sa salive est sur le deuxième gobelet (fouille à la lampe, ADN express). Sa chemise est tachée de café sucré (C09, C05).',
    'Régis Falcoz, au téléphone à 22 h 10 (B03, A07), est appelé depuis le sas à 22:12:30 (C03). Il transporte le corps par la soute (B02, B11, A04) et invente une mesure (C12).',
    'Le mobile : la mort de Corentin Madec (C02), la page refaite (C13), le message aux seize lettres (B10, C05, C11), le commandement du 1er avril (C07).'
  ],
  eliminations: [
    { suspect: 'regis', pieces: ['B03', 'A07', 'C06'], reason: 'Il n’a pas frappé : de 22:07:40 à 22:12:10, il est au téléphone fixe du PC électrique avec le central, et le coup tombe à 22:10:42. Mais il a transporté le corps : il est le complice.' },
    { suspect: 'elouan', pieces: ['B04', 'A06', 'A04'], reason: 'Il répond de sa bannette à 22:10, à 7 minutes du local du sas ; il n’en a pas la clé.' },
    { suspect: 'salome', pieces: ['A05'], reason: 'Au levier de votre caisson, sous vos yeux, de 21 h 20 à 23 h 02.' },
    { suspect: 'marius', pieces: ['B04', 'A06', 'A04'], reason: 'Il répond de la cuisine à 22:10, à 5 minutes du local du sas ; il n’en a pas la clé.' },
    { suspect: 'lorna', pieces: ['A07', 'B04'], reason: 'Au sonar, au milieu du central ; sa voix est sur la bande de 22 h 10.' },
    { suspect: 'viviane', pieces: ['A07', 'B04'], reason: 'Elle donne les ordres au central, devant six personnes, sur la bande de 22 h 10.' }
  ],
  redHerrings: [
    { what: 'Les clés du mort dans le vestiaire d’Elouan Rivoal (A01, A03).', resolution: 'Le vestiaire ne ferme plus (A10) ; Vauquelin est allé droit dessus (C08). Le trousseau a été essuyé et garde un fil de galon d’officier (labo).' },
    { what: 'La dispute de 20 h 30 (A13).', resolution: 'Kerleau voulait lui dire la vérité sur son frère (C04).' },
    { what: 'La plongée de 22 h 47 (A01, A02).', resolution: 'Le corps était déjà là (A03) ; personne n’est tombé pendant la plongée (C06).' },
    { what: 'Le cuisinier qui ment sur sa soirée (B05).', resolution: 'Il surveillait un alambic dans sa cuisine (B04).' },
    { what: 'L’analyste sonar qui a rayé une ligne (B07).', resolution: 'Elle perd l’ouïe et doutait d’elle-même ; elle avait bien entendu (C06).' },
    { what: 'La commandante qui nie la demande d’entretien (C08).', resolution: 'Elle s’en veut de l’avoir repoussée (B13) ; elle était au central (A07).' }
  ],
  epilogue: [
    'À 18 h, l’hélicoptère est reparti avec deux hommes à bord. Aucun n’était matelot. Gauthier Vauquelin a regardé la mer jusqu’à ce qu’on ferme la porte. Régis Falcoz a gardé les yeux sur ses mains.',
    'La commandante Astier a retardé la plongée de sept minutes, sans dire pourquoi. Sept minutes, c’est le temps qu’il a fallu pour envoyer un message à Mme Jeanne Madec. Quarante mots au plus. Elouan l’a écrit lui-même. Cette fois, il n’y avait rien à lire entre les lignes.',
    'Puis elle a pris le micro. « Avant de plonger, je veux entendre chaque voix. » Et l’un après l’autre, de l’avant à l’arrière, les vingt-sept ont dit leur nom. Au local du sas, quelqu’un avait posé un café. Sans sucre.'
  ]
};

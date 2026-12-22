// Vin d'honneur — interrogatoires, accusation, solution.
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });

export const interrogations = {
  aurelien: {
    mood: 35, intro: 'Aurélien de Malbrune vous reçoit au bar du banquet, devant une rangée de verres vides. Il sourit encore, par habitude. « Demandez-moi tout. Je veux que Diane puisse au moins dormir ce soir. »',
    nodes: [
      N('a1', 1, 'Où étiez-vous à 2 h 40 ?', 'Au photomaton, avec cinq invités. J’ai la bande, elle est datée : 2 h 41. Je ne suis pas monté à la tour de toute la nuit.'),
      N('a2', 1, 'Vous connaissiez bien M. Thévenet ?', 'Armand ? Il a fait la réputation de nos vieux millésimes. Sans lui, le domaine n’existerait plus.', 5),
      N('a3', 1, 'Qui pouvait lui en vouloir ?', 'Je ne dirai pas de mal du mari de ma sœur. Mais tout le monde les a entendus se disputer.', 10),
      N('a4', 2, 'D’où viennent les magnums de 1929 ?', 'Un lot oublié derrière une cloison. Un miracle. Armand les a certifiés.', 15, { requires: { seen: ['B12'] } }),
      N('a5', 3, 'Racontez-nous l’autre 2 h 40.', 'Il m’attendait là-haut avec deux flûtes. Il m’a dit : « Dis-le toi-même, et je dirai que tu m’as aidé. » Le domaine devait 165 000 €. J’avais mis du vin de 2009 dans de vieilles bouteilles. Je lui ai demandé un an. Il a dit : « Mardi. » Il s’est adossé au parapet et il a regardé la fête, en bas. Je l’ai poussé. Il n’a pas crié. J’ai ramassé son téléphone, j’ai caché mon verre. Solène a regardé l’horloge et elle a dit : « On a une heure de plus. »', 40, { requires: { flags: ['aurelien_tour', 'aurelien_heure', 'aurelien_vin'] }, sets: ['aurelien_aveu'] })
    ],
    presents: [
      Pr('A11', 1, 'Oui, j’ai parlé au journaliste. Je n’ai rien à cacher.', { sets: ['aurelien_presse'] }),
      Pr('B07', 2, 'Voilà ma bande. 2 h 41. Pourquoi me parlez-vous de numéros ?', { contradiction: true, requiresAsked: 'a1', sets: ['aurelien_heure'] }),
      Pr('B06', 2, 'Mon toast… J’étais ému, je suis allé prendre l’air. On n’arrête pas les gens pour un toast manqué.', { contradiction: true, sets: ['aurelien_toast'] }),
      Pr('B09', 2, 'Une caméra fixe ne montre pas toute une salle.', { contradiction: true, sets: ['aurelien_toast'] }),
      Pr('@flute2', 2, 'Une flûte. Il y en avait trois cents cette nuit.', { contradiction: true, requiresFlags: ['aurelien_toast'], sets: ['aurelien_tour'] }),
      Pr('C09', 3, 'J’ai dû m’appuyer là-haut vendredi, en visitant les travaux…', { contradiction: true, sets: ['aurelien_tour'], mood: 20 }),
      Pr('C13', 3, 'Du vin. On m’avait renversé du vin.', { contradiction: true, sets: ['aurelien_heure'], mood: 20 }),
      Pr('C05', 3, 'Je ne voulais pas que ma sœur voie ces taches. C’est tout.', { contradiction: true, sets: ['aurelien_tour'], mood: 15 }),
      Pr('C11', 3, 'Une étiquette de remplacement. Cela se fait, sur les vieux flacons.', { contradiction: true, sets: ['aurelien_vin'], mood: 15 }),
      Pr('C02', 3, 'Le laboratoire se trompe. Le laboratoire doit se tromper.', { contradiction: true, sets: ['aurelien_vin'], mood: 20 }),
      Pr('C12', 3, 'C’était… pour une pièce de théâtre.', { contradiction: true, sets: ['aurelien_vin'], mood: 20 })
    ],
    tooEarly: 'Aurélien de Malbrune regarde la rivière par la fenêtre. « Le pont rouvre à 18 h. Vous perdez votre temps avec moi. »',
    default: '« Je ne vois pas ce que cela prouve. »'
  },
  solene: {
    mood: 35, intro: 'Solène Carpentier vous reçoit à la régie, oreillette autour du cou, au milieu des câbles. Son carnet noir est fermé. « Dix minutes. J’ai cent personnes à nourrir. »',
    nodes: [
      N('s1', 1, 'Quand avez-vous vu M. Thévenet pour la dernière fois ?', 'Vers 2 h 20, juste après le changement d’heure. Par la fenêtre de la régie. Il traversait la cour, son téléphone à la main.'),
      N('s2', 1, 'Quels sont vos liens avec la famille de Malbrune ?', 'Professionnels. J’organise les réceptions du château depuis trois ans.', 10),
      N('s3', 2, 'Le message est parti de la régie. Une explication ?', 'Il… il est peut-être passé devant la porte. Le Wi-Fi porte loin.', 20, { requires: { flags: ['z:borne'] } }),
      N('s4', 3, 'C’est fini, madame Carpentier. Dites-nous.', 'Il est arrivé à la régie avec la jaquette en moins et un téléphone qui n’était pas le sien. Il répétait : « Il est tombé, il est tombé. » J’ai regardé le planning. Sept minutes plus tard, je devais reculer toutes les horloges. J’ai compris que personne ne saurait de quel 2 h 40 on parlait, si Armand vivait encore un peu. J’ai écrit à Maxence. J’ai porté le téléphone là-haut. Je règle des soirées à la minute, c’est tout ce que je sais faire. Je n’ai poussé personne.', 35, { requires: { flags: ['solene_tel', 'solene_message'] }, sets: ['solene_aveu'] })
    ],
    presents: [
      Pr('A10', 1, 'Enzo le dit : j’étais là.', { sets: ['solene_regie'] }),
      Pr('B02', 2, 'Ces bornes se trompent tout le temps.', { contradiction: true, requiresAsked: 's1', sets: ['solene_tel'] }),
      Pr('B06', 2, 'Je suis sortie cinq minutes, d’accord. Vérifier l’éclairage de la cour.', { contradiction: true, sets: ['solene_sortie'] }),
      Pr('A09', 1, 'Un message à 2 h 12 : vous voyez bien qu’il était vivant.', { sets: ['solene_sms'] }),
      Pr('C03', 3, 'Ces messages étaient effacés.', { contradiction: true, sets: ['solene_message'], mood: 25 }),
      Pr('C06', 3, 'Je ne connais pas son code. Tout le monde l’a vu le taper à table, c’est vrai. 1929.', { contradiction: true, sets: ['solene_message'] }),
      Pr('C07', 3, 'Deux téléphones… C’est mon métier, d’avoir deux téléphones.', { contradiction: true, sets: ['solene_tel'], mood: 20 }),
      Pr('B04', 2, 'Il dit qu’Armand ne lui écrivait jamais ? Les gens changent, la nuit.', { sets: ['solene_filleul'] }),
      Pr('C01', 3, 'Une prestation. Facturée.', { contradiction: true, sets: ['solene_argent'] })
    ],
    tooEarly: '« Je n’ai pas le temps pour les devinettes. »',
    default: '« Ce n’est pas sur mon planning. »'
  },
  maxence: {
    mood: 40, intro: 'Maxence Thibault vous reçoit dans la chambre où il est consigné, encore en costume, l’alliance trop neuve au doigt. Il la tourne sans arrêt.',
    nodes: [
      N('m1', 1, 'Êtes-vous monté à la tour ?', 'Non. Je suis allé jusqu’à la porte, j’ai appelé, et je suis reparti. Je ne suis pas monté.'),
      N('m2', 1, 'Pourquoi cette dispute avec votre parrain ?', 'Il m’a dit que je ne savais pas dans quelle famille j’entrais. Le jour de mon mariage. J’ai crié. Ce sont les derniers mots que je lui ai dits.', 5),
      N('m3', 1, 'Que faisiez-vous à la première heure, avant le changement ?', 'Je dansais avec ma femme.', 0)
    ],
    presents: [
      Pr('A05', 1, 'Bon. Oui, je suis monté. Dix minutes. La galerie était vide. Il n’y avait que son téléphone, sur le parapet, à côté d’un verre. J’ai appelé dans le brouillard. Il était déjà en bas, n’est-ce pas ?', { contradiction: true, requiresAsked: 'm1', sets: ['maxence_galerie'], confession: 'partielle' }),
      Pr('A07', 1, 'Mamie Odette… Elle nous a regardés du début à la fin.', { sets: ['maxence_valse'] }),
      Pr('B09', 2, 'C’est nous. Dix-sept minutes. Je comptais les tours.', { sets: ['maxence_valse'] }),
      Pr('B04', 2, 'C’est ma signature. J’étais sûr que vous ne me croiriez pas.', { sets: ['maxence_pv'] }),
      Pr('C06', 3, 'Je le savais. Il ne m’a jamais appelé autrement que « filleul ».', { sets: ['maxence_filleul'] })
    ],
    tooEarly: '« Je ne sais pas. »',
    default: '« Je ne sais plus. »'
  },
  diane: {
    mood: 30, intro: 'Diane de Malbrune vous reçoit dans l’escalier d’honneur, sa robe étalée sur trois marches. Elle a retiré ses chaussures. Elle répond comme au tribunal.',
    nodes: [
      N('d1', 1, 'Y a-t-il eu une dispute entre votre mari et son parrain ?', 'Aucune. Ils plaisantaient. Les gens racontent n’importe quoi, la nuit.'),
      N('d2', 1, 'Où étiez-vous au moment de la valse ?', 'Dans les bras de mon mari, devant cent personnes et une grand-mère à Montréal.', 5),
      N('d3', 2, 'Que pensez-vous des vins de votre frère ?', 'Il a sauvé la maison. Je ne lui ai jamais demandé comment.', 15, { requires: { seen: ['B12'] } })
    ],
    presents: [
      Pr('B13', 2, 'Oui, j’ai entendu. Armand disait que nos vins étaient une honte. J’ai pensé qu’il avait trop bu. J’ai menti pour protéger Maxence. J’aurais dû écouter Armand.', { contradiction: true, requiresAsked: 'd1', sets: ['diane_dispute'], confession: 'partielle' }),
      Pr('B09', 2, 'Le film de notre valse. Je ne pourrai plus jamais le regarder.', { sets: ['diane_valse'] }),
      Pr('B07', 2, 'La n° 205, c’est mon frère et moi. Il avait changé de veste. Il m’a serrée très fort.', { sets: ['diane_veste'] })
    ],
    tooEarly: '« Reformulez. »',
    default: '« Je n’ai rien à ajouter. »'
  },
  hugues: {
    mood: 30, intro: 'Hugues de Malbrune vous reçoit au salon d’honneur, sous dix-sept portraits d’ancêtres. Un vieux chien dort sur ses pieds.',
    nodes: [
      N('h1', 1, 'Aviez-vous un doute sur les vins vendus par votre fils ?', 'Jamais le moindre. Un Malbrune ne vend pas de faux.'),
      N('h2', 1, 'Que faisiez-vous pendant la valse ?', 'J’expliquais la crue de 1958 à une jeune personne de la préfecture. Vingt minutes. Elle a été très patiente.', 5)
    ],
    presents: [
      Pr('B12', 2, 'Douze magnums… Il en restait un seul.', { contradiction: true, sets: ['hugues_un'] }),
      Pr('C08', 3, 'Vendredi, dans le chai, j’ai vu un rouleau d’étiquettes. 1929. Toutes neuves. J’ai refermé la porte. Voilà. C’est tout ce que j’ai fait : j’ai refermé la porte.', { contradiction: true, requiresAsked: 'h1', sets: ['hugues_etiquettes'], confession: 'partielle' }),
      Pr('B03', 2, 'Vous voyez. Vingt minutes de crue.', { sets: ['hugues_prefecture'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Demandez à mon fils. »'
  },
  beatrice: {
    mood: 30, intro: 'Béatrice Thévenet vous reçoit dans la chambre 9. Sur la table de nuit, une bande de photomaton : elle, seule, quatre fois.',
    nodes: [
      N('b1', 1, 'Avez-vous parlé à votre mari pendant la soirée ?', 'Non. Un signe de tête à l’église. Rien de plus.'),
      N('b2', 1, 'Votre divorce ?', 'Il traînait. Nous traînions tous les deux. Je crois que c’était exprès.', 10)
    ],
    presents: [
      Pr('A09', 1, 'Je l’ai appelé, oui. Du petit salon, à 1 h 26. Je lui ai demandé de rentrer avec moi. Il a dit : « Demain. J’ai une chose à régler ici. » Je ne voulais pas que cela figure dans un procès-verbal.', { contradiction: true, requiresAsked: 'b1', sets: ['beatrice_appel'], confession: 'partielle' }),
      Pr('B07', 2, 'La n° 189. 2 h 41. Je me suis trouvée vieille. Lui, à cette minute-là…', { sets: ['beatrice_bande'] }),
      Pr('B05', 2, 'Le jeune Malbrune criait l’heure à tout le monde. On ne crie pas l’heure sans raison.', { sets: ['beatrice_heure'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  },
  gaspard: {
    mood: 25, intro: 'Gaspard Roussel vous reçoit au pied de la tour, son bonnet à la main. La grosse clé est sous scellé ; il regarde ses doigts vides.',
    nodes: [
      N('g1', 1, 'Votre nuit ?', 'La clé à M. Thévenet, vers 2 h 15. Le pont, avec les pompiers. La cuisine. Et puis la lumière qui manquait.'),
      N('g2', 1, 'M. Thévenet vous avait accusé de vol, l’an dernier ?', 'Il s’était trompé, et il est venu me le dire. En personne. Ce n’est pas si courant.', 10)
    ],
    presents: [
      Pr('A13', 1, 'C’est ce que j’ai dit. « J’attends quelqu’un. » Je n’ai pas demandé qui. J’aurais dû.', { sets: ['gaspard_cle'] }),
      Pr('B11', 2, 'Cette chaux, elle ne pardonne pas. Celui qui s’est appuyé là-haut en a encore sur lui.', { sets: ['gaspard_chaux'] }),
      Pr('B10', 2, 'La petite porte de la chapelle ? Je l’avais fermée à clé samedi midi. Ce matin, elle était ouverte.', { sets: ['gaspard_chapelle'] })
    ],
    tooEarly: '« Je ne vois pas. »',
    default: '« Je ne sais pas. »'
  }
};

const SUS = [['aurelien', 'Aurélien de Malbrune'], ['solene', 'Solène Carpentier'], ['maxence', 'Maxence Thibault'], ['diane', 'Diane de Malbrune'], ['hugues', 'Hugues de Malbrune'], ['beatrice', 'Béatrice Thévenet'], ['gaspard', 'Gaspard Roussel']];
export const accusation = {
  intro: 'Dimanche, 17 h passées. Au téléphone, la capitaine Nora Belaïd attend votre conclusion : à 18 h, le pont rouvre et cent invités rentrent chez eux. Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Armand Thévenet ?', points: 30, choices: SUS, answer: 'aurelien' },
    { id: 'complice', text: 'Qui a aidé {qui} ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS.filter(([id]) => id !== 'aurelien')], answer: 'solene' },
    { id: 'comment', text: 'Comment est-il mort ?', points: 10, choices: [['accident', 'Tombé seul, en se penchant'], ['pousse', 'Poussé en arrière par-dessus le parapet'], ['saut', 'Il a sauté'], ['poison', 'Empoisonné, puis déposé dans les douves']], answer: 'pousse' },
    { id: 'ou', text: 'Où ?', points: 10, choices: [['galerie', 'Sur la galerie de l’Horloge'], ['pont', 'Sur le pont de la Vernelle'], ['chai', 'Au chai'], ['chambre', 'À la fenêtre de sa chambre']], answer: 'galerie' },
    { id: 'quand', text: 'À quelle heure ?', points: 10, choices: [['t0012', '2 h 12, avant le changement d’heure (00 h 12 UTC)'], ['t0040', '2 h 40, avant le changement d’heure (00 h 40 UTC)'], ['t0112', '2 h 12, après le changement d’heure (01 h 12 UTC)'], ['t0140', '2 h 40, après le changement d’heure (01 h 40 UTC)'], ['t0210', '3 h 10 (02 h 10 UTC)']], answer: 't0040' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['heritage', 'Pour l’héritage'], ['plainte', 'Parce qu’il allait dénoncer les faux magnums de 1929 et faire rembourser 216 000 €'], ['dispute', 'À cause de la dispute de 1 h 30'], ['divorce', 'Pour un divorce qui traînait'], ['vol', 'Pour une accusation de vol']], answer: 'plainte' },
    { id: 'mise', text: 'Comment a-t-on maquillé le crime ?', points: 15, choices: [['montre', 'On a avancé les aiguilles de la montre'], ['heure', 'On a fait vivre la victime une heure de plus, avec un faux message et un faux témoignage, pour déplacer la mort au second 2 h 40 et accuser le marié'], ['corps', 'On a déplacé le corps de la chambre aux douves'], ['suicide', 'On a maquillé le crime en suicide avec une fausse lettre']], answer: 'heure' }
  ]
};

export const solution = {
  summary: 'Aurélien de Malbrune, gérant du domaine et frère de la mariée, a tué Armand Thévenet dans la nuit du 30 au 31 octobre 2027, à 2 h 40 heure d’été (00 h 40 UTC), en le poussant par-dessus le parapet de la galerie de l’Horloge. Il vendait de faux magnums « 1929 ». Au vin d’honneur, l’expert avait goûté et compris ; il lui laissait la nuit pour avouer, avant de porter plainte le mardi. À 2 h 53, Aurélien a rejoint sa compagne Solène Carpentier à la régie. Sept minutes plus tard, on passait à l’heure d’hiver : il allait être 2 h 40 une seconde fois. Avec le téléphone du mort, Solène a envoyé au marié un faux rendez-vous à 2 h 12, a porté le téléphone à la galerie et a juré avoir vu Thévenet vivant à 2 h 20. Au second 2 h 40, Aurélien posait au photomaton et Maxence Thibault montait seul à la tour.',
  how: 'Poussé en arrière, dos au parapet, du haut de la galerie (14 m) : aucune trace d’escalade sur la chaux tendre, un frottement à hauteur de reins, une chute dos au vide (A01, A03, B01).',
  why: 'Aurélien avait vendu douze faux magnums « 1929 » pour 216 000 € (B12, C01), étiquettes imprimées en mai (C12, C11), vin postérieur à 1945 (C02). Thévenet l’avait reconnu au vin d’honneur (B13) et allait porter plainte mardi (C04).',
  when: '00 h 40 UTC, soit 2 h 40 à l’heure d’été, avant le changement d’heure : le projecteur n° 3, brisé par la chute, s’éteint à 00:40:22 UTC (A14) ; la montre s’arrête à 2 h 40 (A12).',
  staging: 'Aurélien descend avec le téléphone de Thévenet, laisse sa jaquette tachée de chaux au vestiaire à 2 h 46 (C13) et arrive à la régie à 2 h 53 (B02, B06). Après le changement d’heure, Solène, seule à la régie, déverrouille le téléphone au code et écrit au marié à 01:12:30 UTC (A09, B02, C06). Elle traverse la cour vers 2 h 20, un téléphone dans chaque main (C07), et le pose sur la galerie (B02). Elle jure avoir vu Thévenet vivant (A08). Au second 2 h 40, Maxence est à la tour, Aurélien au photomaton, bande n° 214 (B07, C03).',
  twist: 'Une montre arrêtée ne ment pas : il était bien 2 h 40. Mais cette nuit-là, il a été 2 h 40 deux fois, et le coupable n’avait d’alibi que pour la seconde.',
  chain: [
    'La montre s’arrête à 2 h 40 (A12), mais l’heure de 2 h à 3 h a été vécue deux fois (A11). Le projecteur brisé par la chute tranche : 00:40:22 UTC (A14), le premier 2 h 40.',
    'On l’a poussé : pas de trace d’escalade, un frottement à hauteur de reins, une seconde flûte disparue (A01, A03, B08), une chute dos au vide (B01).',
    'À cet instant, le marié et la mariée valsent en direct (A07, B09), Béatrice est au photomaton (B07), Hugues au téléphone et Gaspard au pont (B03), Solène à la régie avec le DJ (A10).',
    'Aurélien, lui, manque son toast de 2 h 38 et ne reparaît qu’à 00:49:40 UTC (B06, B09). Sa bande de 2 h 41 porte le n° 214 : elle date d’une heure plus tard (B07).',
    'Le téléphone du mort se promène : salle de bal, régie à 2 h 53 en même temps qu’Aurélien, SMS de la régie, retour à la galerie (B02, B06). Le message n’est pas de Thévenet (C06).',
    'Solène a menti (A08) : la régie était vide (B06), et c’est elle que l’on voit dans la cour avec deux téléphones (C07). Leurs messages effacés disent tout (C03).',
    'La seconde flûte est dans l’escalier à vis (fouille à la lampe, ADN express) ; la chaux du parapet est sur la jaquette d’Aurélien (C05, C09, C13) ; il est passé par la chapelle, dont il a la clé (A04, A06, C08).',
    'Le mobile : les faux « 1929 » (C02, C11, C12), les 216 000 € (B12, C01), la plainte de mardi (C04, B13).'
  ],
  eliminations: [
    { suspect: 'solene', pieces: ['A10', 'B06'], reason: 'Elle n’a pas poussé : de la valse jusqu’au changement d’heure, elle est à la régie, à côté du DJ. Mais elle a envoyé le faux message et menti sur l’heure : elle est la complice.' },
    { suspect: 'maxence', pieces: ['A07', 'B09'], reason: 'Il valse avec Diane, filmé sans interruption de 00:30:40 à 00:47:10 UTC. Il n’est monté à la tour qu’une heure plus tard.' },
    { suspect: 'diane', pieces: ['A07', 'B09'], reason: 'Elle valse avec Maxence, filmée sans interruption.' },
    { suspect: 'hugues', pieces: ['B03'], reason: 'Au téléphone fixe avec la préfecture de 00:28 à 00:47 UTC, conversation enregistrée.' },
    { suspect: 'beatrice', pieces: ['B07', 'B05', 'A04'], reason: 'Au photomaton : bande n° 189, 02:41, avant le changement d’heure ; la galerie est à 5 minutes.' },
    { suspect: 'gaspard', pieces: ['B03', 'A13'], reason: 'Au pont avec les pompiers de 00:25 à 00:58 UTC.' }
  ],
  redHerrings: ['Le rendez-vous à la tour et la présence du marié à 2 h 45 (A01).', 'L’héritage du filleul et la dispute de 1 h 30 (B04, B13).', 'L’appel caché de Béatrice Thévenet (A09).', 'Les bouteilles que le gardien aurait volées.', 'Le silence du châtelain (C08).'],
  epilogue: [
    'À 17 h 55, Aurélien de Malbrune a demandé à saluer sa sœur. Diane lui a rendu sa bande de photomaton, la n° 205, sans un mot. Il est mis en examen pour meurtre et tromperie ; Solène Carpentier pour complicité.',
    'Maxence Thibault est descendu à 18 h, son alliance au doigt. Il a hérité d’une maison, d’une cave et d’un carnet de moleskine. À la dernière page : « M’excuser auprès du filleul. »',
    'Gaspard Roussel a relancé l’horloge de la tour le lundi. Il l’a laissée retarder d’une minute.'
  ]
};

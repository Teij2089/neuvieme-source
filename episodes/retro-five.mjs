// Idées de l'épisode 5 reprises dans les épisodes 1 à 4, sans rien changer aux histoires ni aux solutions :
//  - appel du commissariat (acte II) : trois questions sur des faits déjà établis à l'acte I ; réponses = points ou minutes ;
//  - suspect qui craque en direct (acte III) : trois mensonges déjà réfutés par des pièces du dossier ; l'aveu redit la solution ;
//  - la reconstitution avec les téléphones se construit seule à partir de la frise ou de la reconstitution jouée.
// Aucun fait établi (flag) n'est posé : ni énigme, ni interrogatoire, ni accusation n'en dépendent.
// Non repris (cela ajouterait des preuves) : test ADN, réalité augmentée, plan 3D, lampe torche.
const L = (sp, t) => ({ sp, t });
const wrongTime = (sp) => [L(sp, 'Vous êtes sûrs ? Je vais devoir tout reprendre devant le juge. Vous perdez du temps.')];
const vague = (sp) => [L(sp, 'Je ne peux pas aller voir un juge avec « on ne sait pas ».')];

function chief(sp, fromName, num, intro, qs) {
  return { id: 'rapport', act: 2, title: 'Point d’étape avec le parquet', from: sp, fromName, num,
    intro: [L(sp, intro)], outro: [L(sp, 'Bien. Je transmets. Continuez, et rappelez-moi quand vous aurez un nom.')],
    questions: qs.map(([q, ok, w1, w2]) => ({ q, opts: [
      { t: ok[0], ok: true, gain: 2, reply: [L(sp, ok[1])] },
      { t: w1, min: 10, reply: wrongTime(sp) },
      { t: w2, pts: 3, reply: vague(sp) }
    ] })) };
}
function crack(sp, name, deck, steps, confession, extra = {}) {
  return { id: sp, act: 3, suspect: sp, title: `Interrogatoire filmé : ${name}`, bonus: 3, missPts: 1, missMin: 2,
    intro: 'Salle d’audition, caméra allumée. Le suspect répète sa version. Il va mentir trois fois : interrompez-le pendant le mensonge, avec la pièce qui le contredit.',
    deck, early: [L(sp, 'Laissez-moi finir, s’il vous plaît.')], ...extra,
    steps: steps.map(([pre_t, lie, proof, bad]) => ({ pre: 4, window: 9, pre_t, lie, proof, bad: [L(sp, bad)] })),
    confession: confession.map((t) => L(sp, t)) };
}
const call = (sp, fromName, num) => ({ id: 'chief_call', act: 2, trig: { after: 6 }, kind: 'call', chief: 'rapport', from: sp, fromName, num,
  text: `${fromName} appelle : un point d’étape, tout de suite. Décrochez.` });
const video = (sp, fromName, num, who) => ({ id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: who, from: sp, fromName: 'Salle d’audition (vidéo)', num,
  text: `${fromName} : le suspect est en salle d’audition, caméra allumée. Écoutez sa version, et interrompez-le avec la bonne pièce au bon moment.` });

export const RETRO5 = {
  1: {
    chief: [chief('vernhes', 'C. Vernhes, procureure', '04 65 71 30 00', 'Vernhes. J’ai la presse sur le dos. Trois questions, des réponses nettes.', [
      ['Le Dr Arnaud situe la mort entre 0 h 30 et 2 h. Je reprends cette heure ?',
        ['Non : le corps a séjourné dans une eau à 36 °C, sa tiédeur ne date rien (A01, A02).', 'Entendu. Je ne cite aucune heure pour l’instant.'],
        'Oui : c’est l’avis du médecin.', 'On ne sait pas.'],
      ['Un malaise pendant une ronde, ou pas ?',
        ['Pas un accident : deux personnes sont sorties par la trappe de la chaufferie à 2 h 25 (A03, A06).', 'Deux personnes… J’ouvre une information judiciaire.'],
        'Un malaise : le badge passe à 1 h 12.', 'Trop tôt pour le dire.'],
      ['Qui vous a menti dans les premières auditions ?',
        ['Juliette Marsac, Antoine Fargeas et Lucas Bréhal : la tablette et les badges les démentent (A10, A11, A12).', 'Je les fais reconvoquer.'],
        'Paul Marsac et Bastien Roche.', 'Personne, pour l’instant.']
    ])],
    crack: [crack('antoine', 'Antoine Fargeas',
      [['C04', 'Main courante du veilleur de nuit de l’Hôtel du Parc'], ['A14', 'Tablette de la victime (scellé n° 5)'], ['A11', 'Audition d’Antoine Fargeas'], ['C05', 'Relevés téléphoniques (réquisitions aux opérateurs)'], ['C12', 'Journal technique de la visioconférence « plan neige »'], ['B01', 'Rapport d’autopsie'], ['C02', 'Examen des restes humains de la galerie'], ['C15', 'Carnet de chantier d’Hélène Marsac (2010-2011)'], ['B16', 'Relevé du parking du personnel']],
      [['J’ai passé la soirée à l’Hôtel du Parc, comme souvent le samedi.', 'Au bar, avec M. Vasseur, jusqu’à minuit et demi.', ['C04'], 'Le bar, le salon, quelle importance ?'],
        ['Hélène, je ne l’avais pas revue depuis la réunion de vendredi.', 'Ce soir-là, elle ne m’avait donné aucun rendez-vous.', ['A14'], 'Je ne vois pas le rapport.'],
        ['Les Thermes, la nuit, je n’y vais que pour les pompes.', 'Et je n’ai appelé personne de là-bas.', ['C05', 'Relevés téléphoniques (réquisitions aux opérateurs)'], 'Vous n’avez rien qui le prouve.']],
      ['… Elle voulait tout dire lundi. Marc, en 2011, le mur. Quinze ans qu’on se taisait.',
        'Aux Capucins, au bord de la source n° 9, je l’ai suppliée. Elle a refusé. Après, il n’y avait plus que l’eau. Je ne voulais pas que ça finisse comme ça.',
        'Ensuite j’ai appelé Gérald. On l’a ramenée au Grand Bassin par le tunnel, pour faire croire à un malaise.'], { late: [L('sys', 'Trop tard : il a déjà enchaîné. Faites-le reprendre.')] })],
    msgs: [call('vernhes', 'C. Vernhes, procureure', '04 65 71 30 00'), video('vernhes', 'La procureure', '04 65 71 30 00', 'antoine')]
  },
  2: {
    chief: [chief('delorme', 'A. Delorme, procureure', '04 65 72 30 00', 'Delorme. Le théâtre veut rouvrir demain. Trois questions, des réponses nettes.', [
      ['Le commissariat parle d’une chute par la trappe 3, dans le noir. Je confirme ?',
        ['Non : la plaie a abondamment saigné, mais très peu de sang sous la tête ; le corps a été déplacé (A01, A02).', 'Déplacé… Le théâtre reste fermé.'],
        'Oui : la servante était débranchée.', 'On ne sait pas encore.'],
      ['La bougie près du corps : il l’a allumée lui-même ?',
        ['Non : elle a été allumée à 1 h 50, bien après la mort, et il n’avait pas d’allumettes (A01, A07, A08).', 'Quelqu’un est donc revenu. Noté.'],
        'Oui : pour y voir clair.', 'Impossible à dire.'],
      ['Qui vous a menti dans les premières auditions ?',
        ['Claire Lescure, Gilles Arbogast et Inès Varenne : le téléphone et le digicode les démentent (A09, A11, A12).', 'Je les fais reconvoquer.'],
        'Malo Guérin et Odile Ferrand.', 'Personne, pour l’instant.']
    ])],
    crack: [crack('arbogast', 'Gilles Arbogast',
      [['C08', 'Planche du photographe de la réception'], ['A06', 'Journal du digicode de la porte des artistes'], ['B08', 'Seconde audition de Gilles Arbogast'], ['C05', 'Relevés téléphoniques (réquisitions aux opérateurs)'], ['B05', 'Audition de Yasmine Tazi, ingénieure du son'], ['C02', 'Analyse de la gueuse retrouvée dans la benne'], ['B10', 'Article de 1987 : « La Licorne en flammes : un mort »'], ['B11', 'Notes manuscrites trouvées dans le bureau de Bertrand Lescure'], ['C14', 'Programme de la saison 1986-1987 du Théâtre de la Licorne']],
      [['Après le discours, je suis resté au foyer avec la troupe.', 'Je n’en suis sorti que pour aller au Cénacle, tous ensemble.', ['C08'], 'Le foyer, le Cénacle, c’est la même soirée.'],
        ['Le théâtre, je n’y suis pas retourné de la nuit.', 'Et je n’ai appelé personne depuis le théâtre.', ['C05'], 'Ça ne prouve rien.'],
        ['« Le Roi d’hiver », c’est trente ans de ma vie.', 'Chaque ligne de cette pièce est de moi.', ['B10', 'B11', 'C14'], 'Vous n’y connaissez rien.']],
      ['… Bertrand allait le dire lundi. Que la pièce était de Simon Vidal.',
        'Je suis revenu à la Licorne pour lui parler. Il riait. Dans la galerie, j’ai pris la gueuse. Je ne voulais pas qu’il dise ça.',
        'Après, j’ai appelé Raphaël. On l’a descendu avec la porteuse, pour faire croire à une chute.'])],
    msgs: [call('delorme', 'A. Delorme, procureure', '04 65 72 30 00'), video('delorme', 'La procureure', '04 65 72 30 00', 'arbogast')]
  },
  3: {
    chief: [chief('procureure', 'Solenn Le Goff, procureure', '02 61 91 30 00', 'Le Goff. Les Affaires maritimes m’appellent toutes les heures. Trois questions, des réponses nettes.', [
      ['L’alarme de la chambre froide a sonné à 23 h 09. La porte a été ouverte quand ?',
        ['À 23 h 06 : la température monte à 23 h 06, l’alarme part après 3 minutes de porte ouverte (A05).', 'Précis. Ça me va.'],
        'À 23 h 09.', 'On ne sait pas.'],
      ['Le peseur dit que la poignée a lâché quand elle a tiré dessus. Je le crois ?',
        ['Non : les vis sont dévissées, filetages intacts, et aucune n’est dans la chambre : la poignée a été ôtée de l’extérieur (A01, A03).', 'Donc quelqu’un l’a enfermée. Je change la qualification.'],
        'Oui : la poignée était vieille.', 'Impossible à dire.'],
      ['Elle est morte de froid dans la chambre froide ?',
        ['Non : elle était morte vers 22 h 15, bien avant l’ouverture de 23 h 06 (A05, A14).', 'Alors la chambre froide est une mise en scène. Noté.'],
        'Oui : enfermée, elle a eu froid.', 'Trop tôt pour le dire.']
    ])],
    crack: [crack('bourhis', 'Loïc Bourhis',
      [['B07', 'Auditions des joueurs de belote et du patron du Bar des Marées'], ['B08', 'Feuille de match Nantes – Rennes'], ['C10', 'Duplicata de caisse du Bar des Marées'], ['C04', 'Audition de Cécile Bourhis'], ['A03', 'Planche photographique de la chambre froide'], ['B02', 'Mémoire interne de la balance n° 3'], ['B03', 'Tickets de pesée imprimés et facturés']],
      [['Ce soir-là, je jouais à la belote au café, comme tous les mardis.', 'Je n’ai pas quitté ma chaise de toute la soirée.', ['B07', 'B08', 'C10'], 'Demandez aux autres joueurs.'],
        ['Le bureau de la directrice, je n’y entre jamais.', 'Rien de moi ne peut s’y trouver.', ['C04'], 'Des fibres, il y en a partout sur le port.'],
        ['Les pesées, c’est la criée qui les fait, pas moi.', 'Mes lots ont toujours été pesés au juste poids.', ['B02', 'Mémoire interne de la balance n° 3'], 'Les balances se trompent.']],
      ['… Elle allait tout envoyer lundi aux Affaires maritimes. Les pesées, les douze pour cent.',
        'Je suis monté la voir dans son bureau. On s’est disputés. Je l’ai poussée, fort. Sa tête a heurté l’angle du coffre. Je n’ai pas appelé les secours.',
        'J’ai appelé Erwan à 22 h 21 et je suis retourné au bar. C’est lui qui l’a installée dans la chambre froide, pour faire croire à un accident.'], { late: [L('narr', 'Trop tard : il a déjà enchaîné. Faites-le reprendre.')] })],
    msgs: [call('procureure', 'Solenn Le Goff, procureure', '02 61 91 30 00'), video('procureure', 'La procureure', '02 61 91 30 00', 'bourhis')]
  },
  4: {
    chief: [chief('procureure', 'Agnès Delvaux, procureure', '03 53 48 30 00', 'Delvaux. Le musée veut rouvrir lundi. Trois questions, des réponses nettes.', [
      ['Le médecin de garde a écrit « chute accidentelle dans l’escalier ». Je signe ?',
        ['Non : aucune trace sur les marches, la poussière de la rampe est intacte ; le corps a été déplacé (A01, A03).', 'Déplacé… Le musée reste fermé.'],
        'Oui : c’est l’avis du médecin.', 'On ne sait pas encore.'],
      ['À quelle heure est-elle morte ?',
        ['Vers 22 h 41 : son mémo vocal s’arrête net à cette minute (A07).', 'Bien. Je retiens 22 h 41.'],
        'À minuit, à la fermeture.', 'Impossible à dire.'],
      ['Qui connaît le code de service 00 de la tour ?',
        ['Seulement Bastien Kessler, Romane Thiébaut et Yanis Belkacem (A06).', 'Trois noms. C’est déjà ça.'],
        'Tout le personnel du musée.', 'Personne ne le sait.']
    ])],
    crack: [crack('kessler', 'Bastien Kessler',
      [['B02', 'Journal de la porte de l’atelier'], ['B03', 'Index des photos du gala (données de l’appareil)'], ['B04', 'Audition de Léo Martineau, photographe'], ['A06', 'Liste des codes et téléphones du personnel'], ['C04', 'Relevé du compte de Bastien Kessler'], ['C05', 'Lettre de la Galerie Stalder à Victor Ambert'], ['C06', 'Radiographie de l’automate (en urgence)'], ['C12', 'Cahier de restauration d’Odile Marchal (dernière page)']],
      [['Ce soir-là, je restaurais l’automate, à l’atelier.', 'Je n’ai pas quitté l’atelier de la soirée.', ['B02'], 'J’ai pu sortir fumer, et alors ?'],
        ['La tour de l’horloge, je n’y monte jamais le soir.', 'L’homme de la photo, ce n’est pas moi.', ['B03', 'Index des photos du gala (données de l’appareil)'], 'Une silhouette, ça peut être n’importe qui.'],
        ['Madame Marchal m’a fait confiance pendant un an.', 'L’automate exposé est l’original : je l’ai seulement restauré.', ['C06', 'C04', 'C05'], 'Vous n’êtes pas restaurateur.']],
      ['… Elle avait compris, à 21 h 52. Que l’automate exposé était une copie.',
        'Je suis monté dans la tour pour lui parler. Elle voulait appeler la police. J’avais la clé de remontage à la main. Je n’ai pas réfléchi.',
        'Après, j’ai appelé Victor. On l’a descendue au pied de l’escalier, pour faire croire à une chute.'], { late: [L('narr', 'Trop tard : il a déjà enchaîné. Faites-le reprendre.')] })],
    msgs: [call('procureure', 'Agnès Delvaux, procureure', '03 53 48 30 00'), video('procureure', 'La procureure', '03 53 48 30 00', 'kessler')]
  }
};

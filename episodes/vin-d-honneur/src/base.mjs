// Vin d'honneur — données générales : méta, actes, profils, lieux, suspects, chronologie, interface, impression.
export const meta = {
  title: 'Vin d’honneur',
  subtitle: 'Un mariage au château de Malbrune',
  tagline: 'Le pont est sous l’eau, le marié est consigné, et la nuit a duré une heure de trop.',
  version: '1.0.0',
  players: '1 à 4 enquêteurs',
  duration: '3 h 30 à 4 h',
  age: '14 ans et +',
  salt: 'MALBRUNE-2027-VH',
  truthCode: 'DEUX-FOIS-DEUX',
  setting: 'Le château de Malbrune, domaine viticole posé sur une île de la Vernelle, près du village fictif de Saint-Aubrac. Samedi 30 octobre 2027, on y marie la fille de la maison. À 22 h 15, la crue de la rivière ferme le seul pont : cent invités et tout le personnel sont bloqués sur l’île. Dans la nuit, à 3 h, on passe à l’heure d’hiver : il est de nouveau 2 h. L’enquête se joue le dimanche 31 octobre, de 14 h à 18 h, heure où le pont rouvre et où chacun pourra partir.',
  playerRole: 'Vous êtes la brigade de recherches de Rochebrac, débarquée sur l’île le dimanche 31 octobre 2027 à 13 h 30 par le bateau des pompiers. Chacun de vous a un rôle, et une information que lui seul connaît.',
  disclaimer: 'Tous les personnages, lieux, châteaux, vins, entreprises et numéros de ce jeu sont fictifs. Les numéros de téléphone appartiennent aux plages réservées à la fiction. L’abus d’alcool est dangereux pour la santé.',
  secrets: ['aurelien_aveu', 'solene_aveu', 'On a une heure de plus', 'Arts graphiques du Val', 'césium 137']
};

export const victim = {
  name: 'Armand Thévenet', age: 63, born: '08/03/1964',
  role: 'Expert en vins anciens auprès des salles de vente, parrain du marié.',
  portrait: 'Nœud papillon grenat, montre à gousset héritée de son grand-père, nez infaillible. On venait de loin lui faire goûter une bouteille. Il disait : « Le vin ne ment pas. Les étiquettes, si. »',
  discovery: 'Le dimanche 31 octobre 2027, à 3 h 10, le gardien Gaspard Roussel descend dans les douves sèches du château : un projecteur y est éteint. Au pied de la tour de l’Horloge, il trouve Armand Thévenet sans vie. Sa montre est arrêtée à 2 h 40. À 2 h 12, son téléphone avait envoyé un message au marié, son filleul : « Rejoins-moi à la tour à 2 h 35. » Un serveur a vu le marié sortir de la tour vers 2 h 45. Maxence Thibault passe sa nuit de noces consigné dans une chambre.'
};

export const acts = [
  {
    id: 1, title: 'Acte I — 2 h 40', envelope: 'Enveloppe 1',
    summary: 'Une montre arrêtée à 2 h 40, un rendez-vous à la tour, un marié sans alibi. Tout colle. Mais cette nuit-là, l’heure a changé.',
    intro: 'Dimanche 31 octobre, 14 h. Le bateau des pompiers vous a déposés sur l’île. Les tables du banquet sont encore dressées. La mariée est assise dans l’escalier, en robe ; son mari est consigné au premier étage. La capitaine veut un rapport avant 18 h, heure où le pont rouvre et où cent témoins rentreront chez eux.',
    objectives: ['Lire les pièces de l’enveloppe 1 et votre information secrète (écran « Mon rôle »).', 'Revoir la galerie de l’Horloge en réalité augmentée, telle qu’elle était cette nuit.', 'Répondre à l’appel vidéo du légiste et choisir quoi examiner.', 'Établir l’heure réelle de la chute, en temps universel.'],
    gate: 'heure'
  },
  {
    id: 2, title: 'Acte II — L’heure en trop', envelope: 'Enveloppe 2',
    summary: 'Armand Thévenet est tombé au premier 2 h 40, une heure avant ce que tout le monde croyait. Le marié valsait en direct devant sa grand-mère. Et le téléphone du mort, lui, a continué à se promener.',
    intro: 'Dimanche, 15 h. Le Wi-Fi du château, le photomaton et la vidéo du bal ont livré leurs journaux. La capitaine Belaïd va vouloir un point d’étape : préparez-vous à son appel.',
    objectives: ['Suivre le téléphone d’Armand Thévenet après sa mort.', 'Tourner le château en 3D : qui pouvait rejoindre la tour sans traverser la cour ?', 'Fouiller à la lampe l’escalier à vis, et lancer l’unique test ADN.', 'Répondre à l’appel de la capitaine : vos réponses ont des conséquences.'],
    gate: 'sursis'
  },
  {
    id: 3, title: 'Acte III — Vin d’honneur', envelope: 'Enveloppe 3',
    summary: 'La banque, le laboratoire, une étiquette trop bavarde : comprendre pourquoi un expert devait se taire, rejouer la nuit avec vos téléphones et faire craquer le coupable en direct.',
    intro: 'Dimanche, 16 h 45. Le laboratoire a ouvert un magnum hors de prix, la banque a répondu, et une jaquette grise vient d’être retrouvée derrière une armoire. Le frère de la mariée a accepté un dernier entretien… filmé.',
    objectives: ['Faire parler les bouteilles, le compte bancaire et les messages effacés.', 'Rejouer la nuit en temps universel, chacun avec son téléphone.', 'Interroger le coupable en vidéo et l’interrompre avec la bonne preuve, au bon moment.', 'Porter l’accusation avant 18 h, puis la défendre au procès éclair.'],
    gate: null
  }
];

export const profiles = [
  { id: 'terrain', name: 'Chef de groupe', icon: '▲', desc: 'Constatations, bâtiment, plan 3D, perquisitions. Vous dirigez les fouilles.' },
  { id: 'scientifique', name: 'Légiste', icon: '●', desc: 'Corps, examen en appel vidéo, analyses, test ADN. Vous seul entrez dans l’orangerie.' },
  { id: 'interrogatoire', name: 'Enquêtrice', icon: '■', desc: 'Auditions et témoins. Les invités et le personnel vous parlent.' },
  { id: 'archives', name: 'Analyste', icon: '◆', desc: 'Alarme, Wi-Fi, vidéo, téléphones, banques. Vous croisez les horloges.' }
];

export const distribution = {
  1: { players: [{ id: 'solo', name: 'Enquêteur', desc: 'Toutes les pièces et les quatre rôles.' }] },
  2: { players: [{ id: 'A', name: 'Enquêteur A — Chef de groupe et Enquêtrice', desc: 'Pièces marquées A. Rôles : Chef de groupe (▲) et Enquêtrice (■).' }, { id: 'B', name: 'Enquêteur B — Légiste et Analyste', desc: 'Pièces marquées B. Rôles : Légiste (●) et Analyste (◆).' }] },
  3: { players: [{ id: 'terrain', name: 'Chef de groupe et Analyste', desc: 'Bâtiment, perquisitions, et une partie des registres. Rôles ▲ et ◆.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, analyses, et une partie des registres. Rôle ●.' }, { id: 'interrogatoire', name: 'Enquêtrice', desc: 'Auditions, témoins, et une partie des registres. Rôle ■.' }] },
  4: { players: [{ id: 'terrain', name: 'Chef de groupe', desc: 'Constatations, bâtiment, plan 3D, perquisitions.' }, { id: 'scientifique', name: 'Légiste', desc: 'Corps, examen vidéo, analyses, test ADN.' }, { id: 'interrogatoire', name: 'Enquêtrice', desc: 'Auditions et témoins.' }, { id: 'archives', name: 'Analyste', desc: 'Alarme, Wi-Fi, vidéo, téléphones, banques.' }] }
};

export const hintCosts = { levels: [3, 6, 12], factor: { 1: 0.5, 2: 0.67, 3: 0.84, 4: 1 }, freeFirstLevelSolo: true, wrongAccusationPenalty: 10 };

export const places = [
  { id: 'salle', name: 'Salle de bal', desc: 'Rez-de-chaussée. Piste, orchestre, tables du banquet, vestiaire à l’entrée.' },
  { id: 'regie', name: 'Régie', desc: 'Cabine vitrée au fond de la salle de bal. Sono, éclairages, planning du mariage. Le domaine de Solène Carpentier et du DJ.' },
  { id: 'photo', name: 'Petit salon (photomaton)', desc: 'À côté de la salle de bal. La borne à photos, ses perruques et ses cadres dorés.' },
  { id: 'honneur', name: 'Salon d’honneur', desc: 'Boiseries, portraits de famille, le téléphone fixe du château.' },
  { id: 'cour', name: 'Cour d’honneur', desc: 'Pavée, éclairée. Les fumeurs s’y retrouvent sous le porche.' },
  { id: 'tour', name: 'Tour de l’Horloge', desc: 'Une porte basse, un escalier à vis. On y entre par la cour ou par le passage de la chapelle.' },
  { id: 'galerie', name: 'Galerie de l’Horloge', desc: 'En haut de la tour, à quatorze mètres, une galerie ouverte derrière le cadran. Le parapet vient d’être rejointoyé à la chaux.' },
  { id: 'douves', name: 'Douves sèches', desc: 'Un fossé d’herbe au pied de la tour, éclairé par quatre projecteurs au sol.' },
  { id: 'pont', name: 'Pont de la Vernelle', desc: 'Le seul accès à l’île. Fermé par la crue le samedi à 22 h 15.' }
];

export const travel = [
  { from: 'salle', to: 'regie', km: 0, min: 1, mode: 'à pied' },
  { from: 'salle', to: 'photo', km: 0, min: 1, mode: 'à pied' },
  { from: 'salle', to: 'honneur', km: 0, min: 1, mode: 'à pied' },
  { from: 'salle', to: 'tour', km: 0, min: 2, mode: 'à pied (par la cour ou par la chapelle)' },
  { from: 'tour', to: 'galerie', km: 0, min: 2, mode: 'à pied (escalier à vis, 71 marches)' },
  { from: 'salle', to: 'galerie', km: 0, min: 4, mode: 'à pied (cour ou chapelle, escalier à vis)' },
  { from: 'regie', to: 'galerie', km: 0, min: 4, mode: 'à pied (cour, escalier à vis)' },
  { from: 'photo', to: 'galerie', km: 0, min: 5, mode: 'à pied (salle de bal, cour, escalier à vis)' },
  { from: 'pont', to: 'galerie', km: 0, min: 6, mode: 'à pied (allée, cour, escalier à vis)' }
];

const P = (hair, shade, extra = {}) => ({ hair, shade, ...extra });
export const suspects = [
  {
    id: 'aurelien', code: 'S1', name: 'Aurélien de Malbrune', age: 37, role: 'Gérant du domaine, frère de la mariée', portrait: P('default', 0.35),
    bio: 'Il a repris le vignoble il y a cinq ans et l’a « sauvé », dit-on à Saint-Aubrac. Maître de cérémonie du mariage, il connaît le prénom de chaque invité. Ce soir-là : une jaquette grise, puis non.',
    motive: 'Il a vendu 216 000 € de faux magnums « 1929 », avec un certificat arraché à la confiance de Thévenet. Au vin d’honneur, l’expert a goûté, et compris. Mardi, il devait tout dénoncer.',
    alibi: 'Dit qu’à 2 h 40, il était au photomaton avec cinq invités, bande datée à l’appui, et qu’il n’est jamais monté à la tour.',
    secret: 'Au premier 2 h 40, à l’heure d’été, il est sur la galerie. Thévenet refuse de se taire. Il le pousse par-dessus le parapet. Il ramasse le téléphone, cache la seconde flûte dans l’escalier, confie sa jaquette tachée de chaux au vestiaire et retourne au bal. Une heure plus tard, au second 2 h 40, il se fait photographier.',
    lie: 'Il affirme n’être jamais monté à la tour et présente la bande du photomaton de 2 h 41 comme alibi.',
    lieReason: 'Cacher qu’il était sur la galerie une heure plus tôt, au premier 2 h 40.',
    exclusion: 'Aucune : au moment de la chute, il est attendu au micro et absent ; son alibi est celui de l’autre 2 h 40.',
    exclusionPieces: [], liePieces: ['B06', 'C10']
  },
  {
    id: 'solene', code: 'S2', name: 'Solène Carpentier', age: 34, role: 'Organisatrice du mariage', portrait: P('updo', 0.4),
    bio: 'Oreillette, carnet noir, talons plats. Elle organise les réceptions du château depuis trois ans et règle une soirée à la minute. Personne ne sait qu’elle est la compagne d’Aurélien.',
    motive: 'Elle touchait une part sur les ventes de magnums. Si Aurélien tombait, elle tombait avec lui.',
    alibi: 'Dit être restée à la régie, et avoir vu M. Thévenet, bien vivant, traverser la cour vers 2 h 20, après le changement d’heure.',
    secret: 'À 2 h 53, avant le changement d’heure, Aurélien lui remet le téléphone de Thévenet. À 2 h 12, à l’heure d’hiver, elle envoie depuis la régie le message qui attire le marié à la tour, puis monte poser le téléphone sur la galerie.',
    lie: 'Elle affirme avoir vu Thévenet vivant après le changement d’heure, depuis la régie.',
    lieReason: 'Faire croire qu’il est mort une heure plus tard, quand Aurélien avait un alibi et le marié n’en avait pas.',
    exclusion: 'N’a pas poussé : au premier 2 h 40, elle est à la régie, à côté du DJ, qui ne la quitte pas des yeux. Elle est la complice.',
    exclusionPieces: ['A10'], liePieces: ['A08', 'B02']
  },
  {
    id: 'maxence', code: 'S3', name: 'Maxence Thibault', age: 31, role: 'Le marié, filleul de la victime', portrait: P('messy', 0.5),
    bio: 'Professeur de musique, élevé en partie par son parrain. Il héritera de lui. Consigné dans une chambre depuis 5 h du matin, encore en costume.',
    motive: 'Il hérite d’Armand Thévenet. Et à 1 h 30, les deux hommes se sont disputés devant témoins : « Tu ne sais pas dans quelle famille tu entres. »',
    alibi: 'Dit avoir reçu le message, être allé jusqu’à la porte de la tour, et ne pas être monté.',
    secret: 'Il est bien monté à la galerie, au second 2 h 40. Il n’y a trouvé personne, seulement le téléphone de son parrain posé sur le parapet. Il a eu peur et n’a rien dit.',
    lie: 'Il affirme n’être pas monté à la tour.',
    lieReason: 'Il a compris trop tard que ce rendez-vous faisait de lui le coupable idéal.',
    exclusion: 'Au moment de la chute, il danse avec Diane, filmé sans interruption et suivi en direct depuis Montréal.',
    exclusionPieces: ['A07', 'B09'], liePieces: ['A05', 'B04']
  },
  {
    id: 'diane', code: 'S4', name: 'Diane de Malbrune', age: 33, role: 'La mariée', portrait: P('long', 0.25),
    bio: 'Avocate à la ville, fille du château. Elle a voulu un mariage « comme autrefois », et une valse à deux heures et demie du matin.',
    motive: 'Armand Thévenet voulait empêcher son mariage, ou du moins le retarder.',
    alibi: 'Dit avoir dansé avec Maxence, puis être restée avec ses invités toute la nuit.',
    secret: 'Elle a entendu la dispute de 1 h 30 : Thévenet disait à Maxence que les vins de la famille étaient « une honte ». Elle a cru à une méchanceté d’ivrogne.',
    lie: 'Elle affirme qu’il n’y a eu aucune dispute entre son mari et son parrain.',
    lieReason: 'Protéger son mari.',
    exclusion: 'Au moment de la chute, elle danse avec Maxence, filmée sans interruption.',
    exclusionPieces: ['A07', 'B09'], liePieces: ['B13']
  },
  {
    id: 'hugues', code: 'S5', name: 'Hugues de Malbrune', age: 68, role: 'Châtelain, père de la mariée', portrait: P('bald', 0.55, { glasses: true }),
    bio: 'Dix-huitième du nom. Il a laissé les comptes à son fils et garde pour lui les portraits, les chiens et les histoires.',
    motive: 'L’honneur du nom : si les vins de Malbrune étaient faux, le château était perdu.',
    alibi: 'Dit avoir parlé longuement au téléphone avec la préfecture, dans le salon d’honneur, à propos du pont.',
    secret: 'Vendredi, il a vu dans le chai un rouleau d’étiquettes « 1929 » toutes neuves. Il n’a posé aucune question.',
    lie: 'Il affirme n’avoir jamais eu le moindre doute sur les vins vendus par son fils.',
    lieReason: 'Protéger son fils et le nom.',
    exclusion: 'Au téléphone fixe du salon d’honneur avec la cellule de crise de la préfecture de 00:28 à 00:47 UTC, conversation enregistrée.',
    exclusionPieces: ['B03'], liePieces: ['C08']
  },
  {
    id: 'beatrice', code: 'S6', name: 'Béatrice Thévenet', age: 57, role: 'Épouse séparée de la victime', portrait: P('bob', 0.3, { glasses: true }),
    bio: 'Restauratrice de tableaux. Séparée d’Armand depuis deux ans, jamais divorcée. Marraine de cœur du marié, elle ne pouvait pas ne pas venir.',
    motive: 'Le divorce traînait. Armand refusait de vendre leur maison.',
    alibi: 'Dit avoir passé une bonne partie de la nuit au photomaton, « pour ne pas danser ».',
    secret: 'À 1 h 26, elle a téléphoné à Armand depuis le petit salon pour lui demander de rentrer avec elle. Il a répondu : « Demain. J’ai une chose à régler ici. »',
    lie: 'Elle affirme n’avoir pas parlé à son mari de la soirée.',
    lieReason: 'Par pudeur : elle voulait le retrouver.',
    exclusion: 'Au photomaton au moment de la chute : bandes n° 187 (02:37) et n° 189 (02:41), avant le changement d’heure, à 5 minutes de la galerie.',
    exclusionPieces: ['B07'], liePieces: ['A09']
  },
  {
    id: 'gaspard', code: 'S7', name: 'Gaspard Roussel', age: 59, role: 'Gardien du château', portrait: P('beanie', 0.6, { beard: true }),
    bio: 'Il remonte l’horloge de la tour chaque semaine depuis trente ans. Il a rejointoyé le parapet de la galerie lui-même, vendredi.',
    motive: 'Thévenet l’avait accusé, l’an dernier, d’avoir volé des bouteilles dans la cave.',
    alibi: 'Dit avoir surveillé la crue au pont avec les pompiers, puis aidé en cuisine.',
    secret: 'À 2 h 15, avant le changement d’heure, il a prêté la clé de la tour à M. Thévenet, qui voulait « voir l’horloge, au calme ». Il s’en veut.',
    lie: 'Aucun mensonge.',
    exclusion: 'Au pont avec les pompiers de 00:25 à 00:58 UTC, à 6 minutes de la galerie.',
    exclusionPieces: ['B03'], liePieces: []
  }
];
export const culprit = 'aurelien';
export const accomplice = 'solene';
export const statementNodes = { aurelien: 'a1', solene: 's1', maxence: 'm1', diane: 'd1', hugues: 'h1', beatrice: 'b1', gaspard: 'g1' };

export const timeline = [
  { t: '14/06/2027', what: 'Aurélien de Malbrune vend 12 magnums « 1929 » pour 216 000 €, certificat d’Armand Thévenet à l’appui.', who: ['aurelien'], src: ['B12', 'C01'] },
  { t: '30/10 18:30', what: 'Vin d’honneur : un magnum « 1929 » est servi à la table des parrains. Thévenet le goûte et pâlit.', who: [], src: ['B13'] },
  { t: '30/10 22:15', what: 'La préfecture ferme le pont : crue de la Vernelle.', who: [], src: ['A11'] },
  { t: '31/10 01:26 (été)', what: 'Béatrice Thévenet téléphone à son mari.', who: ['beatrice'], src: ['A09'] },
  { t: '31/10 01:30 (été)', what: 'Dispute entre Armand Thévenet et Maxence Thibault.', who: ['maxence', 'diane'], src: ['B13', 'B04'] },
  { t: '31/10 02:15 (été)', what: 'Gaspard Roussel prête la clé de la tour à Thévenet, puis part au pont.', who: ['gaspard'], src: ['A13'] },
  { t: '31/10 02:31 (été)', what: 'Thévenet entre dans la tour. Au bal, les mariés commencent leur valse, en direct pour Montréal.', who: ['maxence', 'diane'], src: ['A05', 'B09'] },
  { t: '31/10 02:36 (été)', what: 'Quelqu’un entre à son tour dans la tour. Aurélien est attendu au micro à 2 h 38 : absent.', who: ['aurelien'], src: ['A05', 'B06'] },
  { t: '31/10 02:40 (été)', what: 'Armand Thévenet tombe de la galerie. Le projecteur n° 3 s’éteint : 00:40:22 UTC.', who: ['aurelien'], src: ['A14', 'A12'] },
  { t: '31/10 02:46 (été)', what: 'Aurélien dépose sa jaquette grise au vestiaire et repart en blazer.', who: ['aurelien'], src: ['C13'] },
  { t: '31/10 02:53 (été)', what: 'Aurélien rejoint Solène à la régie ; le téléphone de Thévenet s’y connecte.', who: ['aurelien', 'solene'], src: ['B02', 'B06'] },
  { t: '31/10 03:00 → 02:00', what: 'Passage à l’heure d’hiver, annoncé au micro.', who: [], src: ['B06', 'A11'] },
  { t: '31/10 02:12 (hiver)', what: 'Le téléphone de Thévenet envoie un message au marié, depuis la régie.', who: ['solene'], src: ['A09', 'B02'] },
  { t: '31/10 02:20 (hiver)', what: 'Solène traverse la cour, monte à la galerie et y pose le téléphone.', who: ['solene'], src: ['A05', 'B02', 'C07'] },
  { t: '31/10 02:36 (hiver)', what: 'Le marié monte à la tour. Il n’y trouve que le téléphone.', who: ['maxence'], src: ['A05'] },
  { t: '31/10 02:41 (hiver)', what: 'Aurélien se fait photographier au photomaton avec cinq invités.', who: ['aurelien'], src: ['B07'] },
  { t: '31/10 03:10 (hiver)', what: 'Gaspard Roussel découvre le corps dans les douves.', who: ['gaspard'], src: ['A13', 'A01'] },
  { t: '31/10 05:00 (hiver)', what: 'Maxence Thibault est consigné.', who: ['maxence'], src: ['A01'] }
];

export const ui = {
  storage: 'vh', brand: ['Vin', 'd’honneur'],
  deviceCode: 'TEL',
  goal: 'Identifier qui a tué Armand Thévenet, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène, avant 18 h, réouverture du pont.',
  audio: 'Enregistrements', video: null,
  emblem: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#c9a24b" stroke-width="4"/><path d="M34,26 h20 l-3,30 q-7,8 -14,0 Z M44,60 v26 M34,88 h20" fill="none" stroke="#ece8e0" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M36,40 h16" stroke="#a5304a" stroke-width="5"/><circle cx="80" cy="56" r="18" fill="none" stroke="#c9a24b" stroke-width="4"/><path d="M80,44 v12 l8,6" fill="none" stroke="#ece8e0" stroke-width="3" stroke-linecap="round"/></svg>',
  shortName: 'Vin d’honneur',
  description: 'Vin d’honneur — enquête policière coopérative et connectée : un mariage au château de Malbrune, une île coupée du monde par la crue, une nuit plus longue que les autres. Test ADN express, réalité augmentée, plan 3D, reconstitution avec les téléphones, aveu en direct, fouille à la lampe.'
};

export const print = {
  briefOrg: 'GENDARMERIE NATIONALE — BRIGADE DE RECHERCHES DE ROCHEBRAC', briefRef: 'Note de saisine — 31/10/2027, 14 h 00',
  briefContext: 'Armand Thévenet, expert en vins et parrain du marié, a été retrouvé mort dans les douves du château de Malbrune à 3 h 10, la nuit du mariage. Sa montre est arrêtée à 2 h 40. Le marié, qui avait rendez-vous avec lui à la tour, est consigné. La capitaine trouve que tout va trop vite. Elle vous joint au 03 53 48 40 00 ; le légiste répond au 03 53 48 60 12.',
  briefMission: '<b>Votre mission :</b> établir ce qui est arrivé à Armand Thévenet avant 18 h, heure où le pont rouvre : qui, avec qui, comment, où, quand, pourquoi, et comment on a tenté de vous tromper.',
  briefSignTitle: 'La capitaine,', briefSign: 'N. Belaïd',
  hook: 'Château de Malbrune, nuit du 30 au 31 octobre 2027. Un mariage, cent invités, une rivière en crue, plus de pont. À 3 h, on change d’heure : il est de nouveau 2 h. Au matin, le parrain du marié est mort et le marié est consigné. Vous avez jusqu’à la réouverture du pont, à 18 h.',
  goal: 'Coopérez pour découvrir <b>qui</b> a tué Armand Thévenet, <b>avec qui</b>, <b>comment</b>, <b>où</b>, <b>quand</b>, <b>pourquoi</b>, et comment le crime a été <b>maquillé</b> — avant 18 h.',
  acts: ['<b>Acte I — 2 h 40.</b> Constater, revoir la galerie en réalité augmentée, examen du corps en appel vidéo, dater la chute.', '<b>Acte II — L’heure en trop.</b> Le Wi-Fi, le photomaton, le plan 3D, la fouille à la lampe, l’unique test ADN, l’appel de la capitaine.', '<b>Acte III — Vin d’honneur.</b> Banque, laboratoire, messages effacés, reconstitution avec les téléphones, aveu en direct : accusez avant 18 h.'],
  appScreens: 'On y trouve aussi votre <b>rôle</b> (<b>ROLE</b>), le <b>téléphone de service</b> (<b>TEL</b>), le <b>plan du château</b> (<b>CARTE</b>), le <b>plan en 3D</b> (<b>PLAN3D</b>), le <b>test ADN</b> (<b>ADN</b>), les <b>scellés et le labo</b> (<b>LABO</b>), la <b>frise</b> (<b>FRISE</b>), la <b>reconstitution avec les téléphones</b> (<b>MARCHE</b>), le <b>carnet de théories</b> (<b>CARNET</b>), le <b>tableau d’enquête</b> (<b>TABLEAU</b>) et l’<b>équipe</b> (<b>EQUIPE</b>).',
  kinds: 'montre arrêtée, fuseaux horaires, journal d’alarme, traces Wi-Fi, photomaton, réalité augmentée, plan 3D, test ADN, étiquette de vin, relevé bancaire, frise, reconstitution, aveu filmé, procès…',
  tips: ['Lisez votre information secrète à voix haute quand elle sert : personne d’autre ne l’a.', 'Pour chaque heure, demandez-vous : heure d’été, heure d’hiver ou temps universel ?', 'Il n’y a qu’un seul test ADN pour toute la partie : discutez avant de le lancer.', 'Pendant l’interrogatoire filmé, attendez le mensonge avant de présenter la preuve.'],
  screens: [['#/role', 'ROLE', 'Mon rôle'], ['#/phone', 'TEL', 'Téléphone de service'], ['#/map', 'CARTE', 'Plan du château'], ['#/plan3d', 'PLAN3D', 'Plan du château en 3D'], ['#/dna', 'ADN', 'Test ADN express'], ['#/items', 'LABO', 'Scellés et labo'], ['#/frise', 'FRISE', 'Frise de la nuit'], ['#/walk', 'MARCHE', 'Reconstitution avec les téléphones'], ['#/carnet', 'CARNET', 'Carnet de théories'], ['#/board', 'TABLEAU', 'Tableau d’enquête'], ['#/team', 'EQUIPE', 'Équipe et liaison'], ['#/accuse', 'ACC', 'Accusation finale']]
};

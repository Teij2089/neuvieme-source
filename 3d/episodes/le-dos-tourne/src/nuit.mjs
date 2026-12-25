// Le dos tourné — ce qui se regarde et ce qui se rejoue : scènes en 3D, le couloir tel qu'il était à 19 h 05, plan en relief
// à quatre étages, frise, reconstitution avec les figurines, reconstitution avec les téléphones, film de la nuit.
// Les points d'observation portent le nom des points d'ancrage des décors (dossier decor/). Chiffré acte par acte.
import { travel as TRAJETS } from './base.mjs';

const h = (id, zone, label, text, extra = {}) => ({ id, zone, label, text, ...extra });
const FORCES = [23, 47, 88, 112, 156, 203];
const DORMANTS = [12, 23, 31, 38, 47, 54, 61, 79, 88, 95, 103, 112, 119, 127, 134, 141, 148, 156, 163, 178, 185, 196, 203, 211, 224, 238];

// ---------- Scènes ----------
export const scenes = [
  { id: 'couloir', act: 1, place: 'couloir', title: 'Le couloir des coffres', set: 'couloir', props: { when: 'jour' }, hot: [
    h('contour', 'Côté nord', 'Un contour sur le carrelage', 'La brigadière Lafourcade a fait le tour à la craie. Edmée Escoffier était couchée sur le dos, bien droite, les pieds joints, les mains sur le gilet, le trousseau dans la main droite, les lunettes d’aplomb. **On ne tombe pas comme cela. Quelqu’un l’a rangée.**', { sets: ['contour_vu'] }),
    h('traits', 'Devant le contour', 'Deux traits gris', 'Bien parallèles, longs d’un mètre, comme les rails d’un tout petit train. C’est le cuir de ses talons. Ils arrivent du coin, et ils s’arrêtent à ses pieds. **On l’a tirée jusqu’ici, par les épaules, en faisant attention.**', { near: 15, sets: ['traits_suivis'] }),
    h('porteforte', 'Côté sud', 'Quatre tonnes', 'Une porte ronde, grande comme une roue de moulin. Pas une rayure, pas une trace de doigt : Edmée Escoffier l’essuyait tous les soirs, avec sa manche. On colle l’oreille à l’acier, et on entend trois petits tic-tac qui ne sont pas tout à fait d’accord. **Personne ne l’a forcée. Personne n’a même essayé.**', { sets: ['porte_intacte'] }),
    h('camera', 'Au-dessus de la porte forte', 'La caméra', 'Petite, grise, et tournée vers l’ouest depuis toujours. Toutes les trente secondes, **un point rouge s’allume au milieu de son œil**, et elle prend une photo. Elle n’a jamais manqué un rendez-vous. C’est une excellente employée : elle note tout, et elle ne comprend rien.', { sets: ['voyant_vu'] }),
    h('glace', 'Dans un coin', 'Une grande glace', 'Plus haute qu’un homme, plus large qu’une porte, posée en biais du sol au plafond. Autour, une baguette de laiton à petites perles, comme sur la rampe, comme sur la pendule, comme sur tout ce qui est beau dans cette banque. Il y en a une à chaque coin. **Vous vous attendez à vous voir. Vous voyez le côté suivant.**', { sets: ['glace_biais'] }),
    h('dos', 'Dans un autre coin, la joue contre le mur', 'Un triangle vide', 'Entre la glace et le vrai coin du mur, il reste un vide, tout noir, grand comme un placard à balais. Quelque chose de lourd y pend au bout d’une chaîne. C’est pareil aux quatre coins, **et aux quatre coins, c’est graissé de frais.** Qui graisse un miroir ? La brigadière en a mis un peu dans vos scellés, et beaucoup sur sa casquette.', { near: 13, item: 'graisse' }),
    h('rayure', 'Au sol, au pied d’une glace', 'Un arc de cercle', 'Une rayure très fine, très vieille, bien ronde, comme tracée au compas. Elle part du pied de la glace, et elle traverse tout le couloir, jusqu’au mur d’en face. Il y en a une à chaque coin. **Cent vingt-trois ans de serpillière ne l’ont pas effacée : ce n’est donc pas de la saleté.**', { near: 13, sets: ['rayure_vue'] }),
    h('plaque', 'Au plafond, côté nord', 'Un mot bleu', '« NORD », en lettres bleues, sur de l’émail blanc. Le mot est écrit des deux côtés, pour que l’on puisse se perdre dans les deux sens. La brigadière passe un doigt sur le dessus. **De la poussière, bien lisse : personne ne l’a décroché hier soir, ni couvert, ni retourné.** Il y a quatre plaques. Elle en a photographié cinq.', { sets: ['plaque_nord'] }),
    h('carreaux', 'Au milieu du passage', 'Une ligne de carreaux', 'Un noir, un blanc, un noir, un blanc : des carreaux de cinquante centimètres, tout autour de la salle forte. La brigadière les a comptés trois fois. Elle a trouvé cinquante-huit, soixante, et soixante et onze. **L’affiche dit soixante. Pour une fois, elle a eu raison une fois.**', { sets: ['carreaux_comptes'] }),
    h('bureau', 'Dans la niche, en face de la porte', 'Une chaise face au mur', 'Une lampe verte, encore allumée. Un bloc de tout petits papiers. La bouche de laiton du tube, au clapet ouvert. La chaise tourne le dos à la porte forte, et ce n’est pas une erreur : **quand un client ouvrait son casier, elle regardait le mur.** Il n’y a rien sur ce mur. Elle l’a regardé trente et un ans.', { sets: ['chaise_mur'] }),
    h('mallette', 'Au pied du bureau', 'Une mallette ouverte', 'Trois tournevis, une pince, une burette, trois petites clés carrées dans leur pochette. Chaque chose a son creux, dans la mousse, et chaque creux a sa chose. **Sauf un, au milieu, gros comme le poing.** M. Chabert a signé que rien ne manquait.', { near: 12, sets: ['creux_mousse'] }),
    h('trappe', 'Côté nord, au ras du sol', 'La trappe de secours', 'Quarante-cinq centimètres de côté. Il faut être mince, ou très motivé. Un cadran, quatre chiffres. La peinture du bouton est usée d’un seul côté, comme une pièce de monnaie, et les gonds ne grincent pas. **On ne l’a pas forcée. Cela ne veut pas dire qu’on ne l’a pas ouverte.**', { near: 14, sets: ['trappe_vue'] }),
    h('conduit', 'Côté nord, au-dessus de votre tête', 'Une bouche d’aération', 'Une grille grande comme une boîte à chaussures. Il en sort un air froid, qui sent le fer et la menthe. La brigadière tend l’oreille : « On dirait trois petits vieux qui se disputent à voix basse. » **C’est la salle des coffres qui respire.** La grille ne tient que par deux vis.', { sets: ['conduit_vu'] })
  ] },
  { id: 'conduit', act: 2, place: 'couloir', title: 'Regarder par le conduit', set: 'coffre', dark: true,
    props: { vue: 'conduit', forces: FORCES, ouvertes: FORCES, dormants: DORMANTS, use: 7, chiffon: true, glace: ['SRUOCES', '1801'], etiquette: ['12 °C', 'Prévoir une laine.', 'Merci. 13 nov.'] },
    intro: 'La brigadière a dévissé la grille. Derrière, il y a cinquante centimètres de tôle, et au bout, la salle des coffres, dans le noir complet. On ne peut pas y entrer. On peut y passer un bras, et une lampe. Levez-la.', hot: [
      h('portes', 'Sur trois murs', 'Des portes qui pendent', 'Deux cent quarante petites portes, bien rangées, bien fermées, comme une classe un jour d’inspection. Sauf quelques-unes. Comptez, sans vous presser. Une, deux, trois… **Six. Elles pendent, tordues, par un seul gond.**', { sets: ['six_portes'] }),
      h('boite', 'Au fond d’un casier forcé', 'Un couvercle baissé', 'Derrière la porte tordue, la boîte est restée à sa place, bien au fond, le couvercle baissé. Votre lampe glisse dessus, et elle glisse longtemps : **la poussière est lisse comme une nappe.** Vous connaissez beaucoup de voleurs qui se donnent tant de mal, et qui ne regardent pas ?', { sets: ['couvercle_baisse'] }),
      h('piedbiche', 'Au pied du mur', 'Un outil bien rangé', 'Un pied-de-biche, posé tout droit le long du mur, exactement parallèle au carrelage. À côté, les éclats de peinture sont poussés en un petit tas. **Quelqu’un a forcé six portes, et puis il a donné un coup de balai avec la main.**', { sets: ['outil_range'] }),
      h('glace', 'Sur la table', 'Une petite glace', 'Elle est là pour les dames qui essaient leurs boucles d’oreilles. Elle est tournée vers vous, et elle montre ce que vous ne pouvez pas voir : le mur qui est juste sous vos coudes, avec une plaque de laiton. On y lit **SRUOCES**, et, juste en dessous, quatre chiffres : **1801**.', { sets: ['plaque_vue'] }),
      h('chiffon', 'Par terre, sous la chaise', 'Un petit carré bleu', 'Au milieu de tout ce gris, un petit chiffon bleu, plié en quatre. Il a glissé d’une poche. « J’ai gagné deux ours à la fête foraine de Corvanne », dit la brigadière, et elle demande une ficelle, un crochet, et du silence. **Au troisième essai, il est dans vos scellés.**', { item: 'chiffon' }),
      h('minuteries', 'Au dos de la porte forte', 'Trois petits cadrans', 'Derrière une vitre, trois aiguilles avancent vers zéro. Elles ont le temps, et elles le savent. La porte est tenue par trois mouvements, pas un de plus. **M. Vanier en a livré quatre. Le quatrième voyage dans la mallette de l’horloger.** Enfin, d’habitude.', { sets: ['trois_cadrans'] }),
      h('casier7', 'En bas du mur, devant la chaise', 'Le casier 7', 'Tous les casiers sont gris. Celui-ci brille, autour de la serrure, comme le genou d’un vieux pantalon. **Quelqu’un est venu l’ouvrir des milliers de fois.** Il est juste à la bonne hauteur pour une dame assise. La chaise est encore devant.', { sets: ['sept_use'] }),
      h('genoux', 'Sous vos coudes, au pied du mur', 'Deux ronds bien nets', 'En vous penchant beaucoup, vous voyez le sol, devant la trappe. Dans la poussière de ciment, il y a deux ronds bien nets, côte à côte, et la trace de deux mains. **Quelqu’un est entré ici à quatre pattes, et il en est ressorti de la même façon.** Il a refermé derrière lui.', { sets: ['genoux_vus'] }),
      h('thermometre', 'Près de la porte', 'Un thermomètre', 'Douze degrés. Dessous, une étiquette, d’une écriture bien ronde : « Prévoir une laine. » Et dessous encore, au crayon, d’une autre main : « **Merci. 13 nov.** » Quelqu’un a donc eu froid ici, un 13 novembre, assez longtemps pour chercher de quoi écrire.', { sets: ['treize_novembre'] })
    ] },
  { id: 'verriere', act: 2, place: 'verriere', title: 'Refaire la photo de Farah', set: 'hall', props: { vue: 'verriere' }, mode: 'cadrage',
    intro: 'Farah Nasri dit qu’elle fermait des cartons, aux archives. Cette photo dit autre chose. Tournez au-dessus du hall, montez, approchez-vous, jusqu’à ce que les deux images se superposent. Puis déclenchez.',
    frame: { img: 'photo-verriere', alt: 'La photo prise par Farah Nasri : vu de très haut, entre deux lustres, le sol sombre du hall, avec un grand rectangle de lumière au milieu.', title: '« On dirait une enveloppe. » — 19 h 07', away: 'Pas d’ici. Tournez encore au-dessus du hall.', done: 'Regardez encore les quatre coins du rectangle. **Ce soir, il y a un trait en biais à chaque coin. Sur la photo, il y en a trois, et le quatrième trait est tout droit.** Et près de lui, il y a une ombre. Elle ne savait pas ce qu’elle photographiait.' },
    hot: [h('angle', 'Le bon angle', 'C’est ici.', 'Le dos des lustres, le rectangle, le fauteuil rouge tout en bas : tout se superpose. **Vous êtes sur la passerelle de la verrière, à onze mètres du sol.** Jeudi, à 19 h 07, Farah Nasri était debout ici, en robe du dimanche. On ne peut pas pousser une glace au sous-sol et prendre cette photo.', { sets: ['angle_trouve'] })] },
  { id: 'coffre', act: 3, place: 'coffre', title: 'La salle des coffres', set: 'coffre', timed: 300, retimed: 180,
    props: { vue: 'dedans', forces: FORCES, ouvertes: FORCES, dormants: DORMANTS, use: 7, plaque: ['SECOURS', 'En cas de fermeture accidentelle,', 'garder son calme, et composer :', '1081'], glace: ['', ''], etiquette: ['12 °C', 'Prévoir une laine.', 'Merci. 13 nov.'], traits: 14, bougies: 20 },
    intro: 'Quatre chiffres, un déclic, et la trappe s’ouvre sans un bruit. Elle est montée sur un ressort. La brigadière la retient avec le pied. « J’ai cinq minutes de cuisse, dit-elle. Après, on dort ici. »',
    closed: 'Un ressort se tend. La trappe se referme, très poliment. « Pardon, dit la brigadière. C’est ma cuisse. »', hot: [
      h('porte88', 'Côté est, en bas', 'La porte du casier 88', 'Elle ne tient plus que par un gond. Celui qui a fait cela s’y est repris à plusieurs fois : il n’avait jamais forcé une porte de sa vie. La brigadière la décroche d’un doigt. **Regardez aussi le dos : elle est dans vos scellés.**', { item: 'porte88' }),
      h('cassette23', 'Côté ouest, en bas', 'La cassette du casier 23', 'Une boîte noire, bien au fond, le couvercle baissé. La brigadière la soulève, et elle s’arrête. « C’est drôle. Elle est vide, normalement ? » **Elle ne pèse pas le poids d’une boîte vide.** Elle est dans vos scellés. Ouvrez-la, vous. Personne ne l’a fait.', { item: 'cassette' }),
      h('poussiere', 'Dans le casier 47', 'Une nappe de poussière', 'On pourrait y écrire son nom. **Il était à genoux, sa lampe à la main, et la boîte était à vingt centimètres de son nez.** Il n’a pas posé un doigt dessus. Et puis il est passé à la porte suivante.', { sets: ['poussiere_lisse'] }),
      h('dormants', 'Un peu partout', 'Vingt-six pastilles noires', 'Une pastille par dormant : un casier que plus personne ne vient ouvrir. Il y en a vingt-six. Six portes sont forcées. **Les vingt autres n’ont pas une égratignure**, et ce sont elles qui cachent les bijoux, l’argenterie et les lingots. Un voleur aurait commencé par là.', { sets: ['vingt_intacts'] }),
      h('plaque', 'Au-dessus de la trappe', 'La plaque de 1911', '« SECOURS. En cas de fermeture accidentelle, garder son calme, et composer. » À l’endroit, cette fois. **Celui qui est resté enfermé ici, une nuit de novembre, a eu quatorze heures pour l’apprendre par cœur.** Le matin, il a demandé : « Quelle trappe ? »', { sets: ['plaque_endroit'] }),
      h('piedbiche', 'Au pied du mur', 'Un pied-de-biche', 'Droit, parallèle au mur, à deux doigts de la plinthe. À côté, un petit tas d’éclats de peinture, et l’étiquette du magasin, pliée en quatre. **Il a fait tout cela pour que l’on croie à un voleur. Et il n’a pas pu s’empêcher de ranger.**', { sets: ['etiquette_pliee'] }),
      h('minuteries', 'Au dos de la porte forte', 'Trois aiguilles', 'Elles sont tout près de zéro. Rodrigue Chabert les a réglées jeudi, à 18 h 30, sur quatorze heures. Elles ne sonneront pas : elles s’arrêteront, et la porte s’ouvrira. **C’est un mécanisme très simple. On le comprend en une nuit, si l’on n’a rien d’autre à regarder.**', { sets: ['aiguilles_zero'] }),
      h('trappe', 'Au ras du sol', 'La trappe, vue de dedans', 'Un fil gris est resté pris dans la charnière. C’est la même toile que la blouse du guichet 3. Et sur le bord, à hauteur d’épaule, une longue trace noire : de la graisse, bien droite. **On n’entre pas ici sans se mettre à genoux.**', { sets: ['fil_gris'] }),
      h('table', 'Sous la table', 'Un gâteau au crayon', 'La brigadière s’est cognée, alors elle a levé la tête. Sous le plateau, au crayon, quelqu’un a tracé quatorze petits traits, un par heure. À côté du troisième, il a dessiné un gâteau, avec des bougies. Vous les comptez. **Il y en a vingt.**', { sets: ['gateau_dessine'] })
    ] }
];

// ---------- Le couloir tel qu'il était à 19 h 05 ----------
export const ar = [
  { id: 'jeudi', act: 2, title: 'Le couloir, jeudi, à 19 h 05', set: 'regard', at: 'Jeudi, 19 h 05', atShort: 'Jeudi, 19 h 05',
    intro: 'Vous êtes debout devant la porte forte, et vous regardez vers l’ouest, comme la caméra, et comme Edmée Escoffier quand elle prenait son service. D’un côté du rideau, le couloir de maintenant. De l’autre, le même, jeudi, à 19 h 05, **une minute après le dernier billet**. Cherchez ce qui a changé.',
    hot: [
      h('mots', 'Au plafond', 'Les mots', 'Maintenant, du plus proche au plus lointain : OUEST à l’envers, NORD, EST à l’envers, SUD. Un mot sur deux est retourné. Jeudi : OUEST à l’envers, puis **OUEST à l’endroit**, puis SUD à l’envers. Le regard passe deux fois devant la même plaque. **Il ne fait plus le tour. Il revient.**', { key: true, sets: ['ar_mots'] }),
      h('silhouette', 'Tout au bout', 'Quelqu’un', 'Maintenant, à trente mètres, la brigadière Lafourcade se voit de dos, avec sa natte et sa casquette. Jeudi, à 19 h 05, la silhouette est bien plus près, et elle a des lunettes rouges, un gilet vert, et la main levée. **Pour la première fois en trente et un ans, elle est de face.**', { key: true, sets: ['ar_face'] }),
      h('carreau', 'Au sol', 'Un carreau fendu', 'Côté ouest, un carreau est fendu en étoile. Maintenant, on le voit une fois. Jeudi, **on le voit deux fois**, et la seconde étoile est à l’envers. À mi-chemin entre les deux, il y a donc une glace, bien en face, en travers du couloir.', { key: true, sets: ['ar_carreau'] }),
      h('distance', 'Au milieu du passage', 'Les carreaux', 'Comptez ceux du milieu, jusqu’à ses pieds. Maintenant, il y en a soixante. Jeudi, il y en a trente-neuf. **Le couloir avait raccourci de dix mètres, et sept personnes l’ont regardé en trinquant.**', { sets: ['ar_distance'] }),
      h('lumiere', 'Les murs', 'Rien d’autre', 'Le même marbre, les mêmes lampes, le même silence. C’est ce qu’il y a de plus terrible, dans un couloir vide : rien ne ressemble autant à un autre couloir vide. **Un seul des sept a dit qu’il manquait un mot.** Il a vingt et un ans, et on lui a servi du mousseux.', { sets: ['ar_lumiere'] }),
      h('montre', 'À son poignet', 'La montre', 'Edmée Escoffier portait sa montre à gauche, à cause du trousseau. Celle qui la regarde la porte aussi du côté gauche… de l’image. Quand l’une lève une main, l’autre lève la même, juste en face. **Personne ne salue comme cela. Sauf une glace.**', { near: 9, key: true, sets: ['ar_montre'] }),
      h('rouge', 'Juste au-dessus d’elle', 'Un point rouge', 'Maintenant, il n’y est pas. Jeudi, il est là, au-dessus de sa tête, gros comme une tête d’épingle. Le logiciel a noté « poussière ? ». **C’est le voyant de la caméra. Toutes les trente secondes, elle se prend elle-même en photo, et elle ne se reconnaît pas.**', { near: 9, key: true, sets: ['ar_rouge'] })
    ] }
];

// ---------- Plan en relief : quatre étages, le nord en haut ----------
const NOMS7 = [['benedicte', 'Bénédicte Castellan'], ['augustin', 'Augustin Bonnefoy'], ['ismael', 'Ismaël Diop'], ['rodrigue', 'Rodrigue Chabert'], ['marguerite', 'Marguerite Desormeaux'], ['farah', 'Farah Nasri'], ['cyprien', 'Cyprien Montfort']].map(([id, name]) => ({ id, name }));
const EDMEE = { id: 'edmee', name: 'Edmée Escoffier (la victime)' };
const R = (floor, id, name, short, x, y, w, hh, extra = {}) => ({ id, floor, name, short, x, y, w, h: hh, ...extra });
const D = (floor, id, a, b, x, y, label, extra = {}) => ({ id, floor, a, b, x, y, who: 'all', label, ...extra });
const MARBRE = { mat: 'paint', color: '#cfc4ae', wall: '#e4dccb' }; const BOIS = { mat: 'paint', color: '#b08a5c', wall: '#d9cbb0' }; const ACIER = { mat: 'paint', color: '#8d979c', wall: '#aab3b6' }; const DEHORS = { out: true, mat: 'paint', color: '#8fa3ab' };
export const plan3d = [
  { id: 'comptoir', act: 3, title: 'Le Comptoir, étage par étage', w: 600, h: 420,
    intro: 'Quatre étages, deux escaliers, et une seule porte qui note ses ouvertures : celle du sas (A11). Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, et s’il laisse une trace.',
    labels: { legend: 'une porte qui note ses ouvertures', avoid: 'sans ouvrir une porte qui note', avoidShort: 'sans porte qui note', unseen: 'sans laisser de trace', hub: 'Qui pouvait aller où, et par quelle porte ? Quatre étages, un sas et une trappe' },
    floors: [{ id: 'sous', name: 'Le sous-sol' }, { id: 'hall', name: 'Le hall' }, { id: 'etage', name: 'La galerie (4 m)' }, { id: 'toit', name: 'La verrière (11 m)' }],
    rooms: [
      R('sous', 'nord', 'Le couloir, côté nord', 'Côté nord', 30, 40, 382, 58, { ...MARBRE, blind: true }),
      R('sous', 'ouest', 'Le couloir, côté ouest', 'Ouest', 30, 104, 58, 146, MARBRE),
      R('sous', 'est', 'Le couloir, côté est', 'Est', 354, 104, 58, 146, MARBRE),
      R('sous', 'sud', 'Le couloir, côté sud', 'Côté sud', 30, 256, 382, 58, MARBRE),
      R('sous', 'coffre', 'La salle des coffres', 'Coffre', 98, 108, 246, 138, ACIER),
      R('sous', 'loge', 'Le bureau d’Edmée', 'Loge', 172, 322, 98, 44, BOIS),
      R('sous', 'sas', 'Le sas', 'Sas', 420, 152, 46, 50, { ...ACIER, color: '#a9bcc2' }),
      R('sous', 'marches', 'Le bas de l’escalier', 'Escalier', 474, 140, 96, 74, MARBRE),
      R('sous', 'atelier', 'L’atelier de l’horloger', 'Atelier', 440, 40, 130, 92, BOIS),
      R('hall', 'rue', 'La place de l’Horloge', 'La place', 30, 352, 540, 44, DEHORS),
      R('hall', 'hall', 'Le hall', 'Hall', 130, 70, 300, 272, MARBRE),
      R('hall', 'guichets', 'Les guichets', 'Guichets', 30, 70, 92, 200, BOIS),
      R('hall', 'conseil', 'Le bureau des conseillers', 'Conseillers', 438, 70, 132, 122, BOIS),
      R('hall', 'vestibule', 'Le haut de l’escalier de marbre', 'Escalier', 438, 200, 132, 78, MARBRE),
      R('etage', 'galerie', 'La galerie', 'Galerie', 130, 286, 300, 56, MARBRE),
      R('etage', 'direction', 'La direction', 'Direction', 30, 200, 92, 142, BOIS),
      R('etage', 'archives', 'Les archives', 'Archives', 438, 156, 132, 186, { ...BOIS, color: '#9a7d57' }),
      R('etage', 'balcon', 'Le balcon de l’enseigne', 'Balcon', 130, 350, 300, 40, DEHORS),
      R('toit', 'verriere', 'La passerelle de la verrière', 'Passerelle', 130, 290, 300, 40, { ...ACIER, color: '#7f8f8a' }),
      R('toit', 'verre', 'Le toit de verre', 'Toit de verre', 130, 70, 300, 212, { ...DEHORS, color: '#a7c3b6' }),
      R('toit', 'zinc', 'Le toit de zinc', 'Zinc', 30, 70, 92, 260, { ...DEHORS, color: '#8b979d' })
    ],
    doors: [
      D('sous', 'd_sas', 'marches', 'sas', 470, 177, 'La porte du sas', { kind: 'entree', cam: true, note: 'elle note chaque badge, à l’aller et au retour (A11)' }),
      D('sous', 'd_sas2', 'sas', 'est', 416, 177, 'La deuxième porte du sas', { note: 'elle ne s’ouvre que quatre minutes après la première' }),
      D('sous', 'd_ate', 'marches', 'atelier', 510, 136, 'La porte de l’atelier'),
      D('sous', 'd_ne', 'nord', 'est', 384, 101, 'Le coin nord-est, et sa glace'),
      D('sous', 'd_no', 'nord', 'ouest', 58, 101, 'Le coin nord-ouest, et sa glace', { note: 'rabattue, elle ferme le passage. Elle s’ouvre des deux côtés (B04)' }),
      D('sous', 'd_so', 'ouest', 'sud', 58, 253, 'Le coin sud-ouest, et sa glace'),
      D('sous', 'd_se', 'est', 'sud', 384, 253, 'Le coin sud-est, et sa glace'),
      D('sous', 'd_log', 'sud', 'loge', 221, 318, 'La niche du bureau'),
      D('sous', 'd_forte', 'sud', 'coffre', 221, 251, 'La porte forte', { kind: 'cle', shut: true, note: 'fermée jusqu’à 8 h 30, même si on le lui demande' }),
      D('sous', 'd_trappe', 'nord', 'coffre', 264, 103, 'La trappe de secours', { kind: 'secours', who: ['augustin', 'rodrigue'], note: 'quatre chiffres, gravés à l’intérieur (B04). Elle ne note rien' }),
      D('hall', 'd_esc', 'vestibule', 'marches', 520, 207, 'L’escalier de marbre, vers le sous-sol'),
      D('hall', 'd_ves', 'hall', 'vestibule', 434, 239, 'Le haut de l’escalier'),
      D('hall', 'd_gui', 'hall', 'guichets', 126, 170, 'La grille des guichets'),
      D('hall', 'd_con', 'hall', 'conseil', 434, 131, 'La porte des conseillers'),
      D('hall', 'd_rue', 'hall', 'rue', 280, 347, 'La porte de la rue', { kind: 'cle', shut: true, note: 'bloquée par l’alarme jusqu’à 8 h 30 (A01)' }),
      D('etage', 'e_esc', 'hall', 'galerie', 360, 290, 'Le grand escalier'),
      D('etage', 'e_dir', 'galerie', 'direction', 126, 314, 'La porte de la direction'),
      D('etage', 'e_arc', 'galerie', 'archives', 434, 314, 'La porte des archives'),
      D('etage', 'e_bal', 'galerie', 'balcon', 280, 346, 'La fenêtre du balcon', { note: 'elle ne s’ouvre pas souvent, et cela s’entend' }),
      D('toit', 't_ech', 'galerie', 'verriere', 416, 300, 'L’échelle de fer', { kind: 'secours', note: 'dix-neuf barreaux, et aucune envie de la prendre deux fois' }),
      D('toit', 't_luc', 'zinc', 'verriere', 126, 310, 'La lucarne', { kind: 'cle', shut: true, who: [], note: 'elle ne s’ouvre que de l’intérieur. La brigadière Lafourcade y est passée hier soir, les pieds d’abord' })
    ],
    cams: [{ floor: 'sous', x: 221, y: 285, a: 180, fov: 44, r: 150 }],
    people: [...NOMS7, EDMEE],
    finds: [
      { id: 'augustin_trappe', who: 'augustin', from: 'nord', to: 'coffre', avoid: true, sets: ['plan_trappe'], label: 'Du couloir à la salle des coffres, sans toucher à la porte forte', text: 'Quarante-cinq centimètres de côté, quatre chiffres, et aucun compteur. **Deux personnes peuvent connaître la combinaison : celui qui graisse la trappe, et celui qui est déjà resté enfermé derrière.** Le premier était sur son échelle, le balancier dans la main (A09). Le second, c’était en 2025 (B10).' },
      { id: 'ismael_sas', who: 'ismael', from: 'guichets', to: 'nord', avoid: true, none: true, sets: ['plan_sas'], label: 'Personne ne descend sans que le sas le sache', text: 'Il n’y a pas d’autre chemin : l’escalier, le sas, le couloir. À 18 h 51, le sas a noté le badge d’Ismaël Diop (A11). **Il a noté un badge. Il n’a pas noté qui le portait.**' },
      { id: 'farah_toit', who: 'farah', from: 'archives', to: 'verriere', avoid: true, sets: ['plan_farah'], label: 'Des archives à la verrière, sans être vue', text: 'La galerie, puis dix-neuf barreaux. Aucune porte ne note rien, et personne ne lève jamais la tête, dans une banque. **Elle aurait pu y rester toute la nuit. Elle y est restée vingt-cinq minutes, et c’était déjà long.**' },
      { id: 'edmee_glace', who: 'edmee', from: 'loge', to: 'nord', avoid: true, sets: ['plan_edmee'], label: 'De son bureau au côté nord', text: 'Par l’ouest, il y a dix mètres, et une glace en travers. Par l’est, il y a vingt mètres, et rien pour l’arrêter. **Elle a pris le chemin le plus court, parce qu’au bout, il y avait quelqu’un.**' }
    ] }
];

// ---------- Trajets : ceux de la banque, sas compris ----------
function trajets(ids) {
  const E = TRAJETS.map((t) => [t.from, t.to, t.min]); const all = [...new Set(E.flatMap(([a, b]) => [a, b]))]; const d = Object.fromEntries(all.map((a) => [a, Object.fromEntries(all.map((b) => [b, a === b ? 0 : Infinity]))]));
  for (const [a, b, m] of E) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of all) for (const i of all) for (const j of all) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  return Object.fromEntries(ids.map((a) => [a, Object.fromEntries(ids.map((b) => [b, d[a][b]]))]));
}
const NOMS = { hall: 'Dans le hall', guichets: 'Au guichet 3', conseil: 'Chez les conseillers', galerie: 'Dans la galerie', direction: 'À la direction', balcon: 'Sur le balcon', archives: 'Aux archives', verriere: 'Sous la verrière', atelier: 'À l’atelier', sas: 'Dans le sas', couloir: 'Dans le couloir des coffres', loge: 'Au bureau d’Edmée', coffre: 'Dans la salle des coffres' };
const lieux = (ids) => ids.map((id) => ({ id, name: NOMS[id] }));

// ---------- Frise de la soirée ----------
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src = 'A06', act = 1) => ({ place, src, act });
const S = ['18:55', '19:06', '19:10', '20:10'];
// dit : lieu déclaré à la brigadière (A06, « de 18 h 45 à 19 h 30 »), créneau par créneau. À 20 h 10, ils sont tous dans le hall.
const ligne = (vrais, preuves = [], dit = null) => Object.fromEntries(S.map((s, i) => [s, { truth: vrais[i], proof: preuves[i] ? [].concat(preuves[i]) : [], claim: dit ? cl(i < 3 ? dit : 'hall') : null }]));
const F_LIEUX = ['archives', 'atelier', 'balcon', 'coffre', 'couloir', 'direction', 'galerie', 'guichets', 'hall', 'loge', 'verriere'];
const TRINQUE = pr('hall', 1, 'à 20 h 10, ils sont sept devant l’écran, un verre à la main (A03, A06).');
const LUI = ['adn_augustin', 'augustin_aveu', 'blouse_cheveu'];
export const frise = {
  act: 3, slots: S, goal: ['edmee', 'augustin', 'ismael'],
  intro: 'Jeudi 30 novembre, de 18 h 55 à 20 h 10 : où était **vraiment** chacun ? Dans cette banque, tout le monde s’est tourné le dos par gentillesse. Vous, regardez-les en face.',
  people: [EDMEE, ...NOMS7], places: lieux(F_LIEUX), travel: trajets(F_LIEUX),
  cells: {
    edmee: ligne(['loge', 'couloir', 'couloir', 'couloir'], [
      pr('loge', 1, 'à 18 h 56, elle écrit que quelqu’un marche lourd, et elle envoie le billet de son bureau (A13).'), pr('couloir', 1, 'elle dit bonsoir, et la caméra la prend en photo, main contre main (A07, A09).'),
      pr('couloir', 2, 'elle est restée couchée plus d’une heure sur ce carrelage (B02).'), pr('couloir', 1, 'sept personnes la voient apparaître à l’écran (A03, A05).')]),
    augustin: ligne(['couloir', 'couloir', 'couloir', 'hall'], [
      [pr('couloir', 2, 'un badge sort du sas, en bas (A11), sur une blouse où l’on a trouvé un cheveu clair et de la sueur (B08).', LUI), pr('couloir', 3, 'un badge sort du sas, en bas (A11), et les six autres sont ailleurs (C12).')],
      pr('couloir', 3, 'il a répété à sa fille une phrase que personne d’autre n’a pu entendre (C01), et son verre d’eau ne vaut plus rien (C09, C10).'),
      pr('couloir', 3, 'on accroche un mouvement réglé sur une heure (C08). Le seul alibi pour cette minute-là a été lu dans un miroir (C09).'), TRINQUE], 'hall'),
    ismael: ligne(['guichets', 'guichets', 'guichets', 'hall'], [
      pr('guichets', 1, 'son enregistreur se met en marche au guichet 3, avec sa voix dessus (A09).', ['z:badge', 'z:acte2', 'chef_badge']), pr('guichets', 1, 'juste après le choc, on entend sa voix (A09).'), pr('guichets', 1, 'son enregistreur tourne jusqu’à 19 h 11, et c’est lui qui l’arrête (A09).'), TRINQUE], 'guichets'),
    benedicte: ligne(['direction', 'direction', 'direction', 'hall'], [null, pr('direction', 2, 'elle parle au répondeur du journal, sans s’arrêter, avec la voix d’une autre (B11).'), null, TRINQUE], 'direction'),
    rodrigue: ligne(['hall', 'hall', 'hall', 'hall'], [null, pr('hall', 1, 'la pendule ne bat plus : il tient le balancier dans sa main (A09).'), pr('hall', 3, 'il est encore sur l’échelle, et il n’a vu passer personne.', ['rodrigue_pas']), TRINQUE], 'hall'),
    marguerite: ligne(['hall', 'hall', 'hall', 'hall'], [null, pr('hall', 1, 'elle ronfle, on l’entend très bien (A09).'), pr('hall', 1, 'elle ronfle encore (A09).'), TRINQUE], 'hall'),
    farah: ligne(['archives', 'verriere', 'verriere', 'hall'], [null, pr('verriere', 2, 'elle prend une photo de là-haut, à 19 h 07 (B06).'), pr('verriere', 2, 'elle attend quelqu’un, avec deux choux à la crème.', ['farah_verriere', 'deux_choux', 'angle_trouve']), TRINQUE], 'archives'),
    cyprien: ligne(['galerie', 'balcon', 'balcon', 'hall'], [null, pr('balcon', 2, 'il dévisse la sixième lettre, qui s’éteint à 19 h 08 (B12).'), pr('balcon', 2, 'il emballe un O dans un pull.', ['cyprien_lettre', 'pull_plie']), TRINQUE], 'galerie')
  }
};

// ---------- Reconstitution avec les figurines ----------
const RS = ['18:55', '19:04', '19:06', '19:10', '20:10'];
const R_LIEUX = ['hall', 'guichets', 'atelier', 'sas', 'couloir', 'loge', 'coffre'];
const etapes = (vrais, preuves) => Object.fromEntries(RS.map((s, i) => [s, { truth: vrais[i], proof: preuves[i] ? [].concat(preuves[i]) : [] }]));
const TROIS = [{ id: 'edmee', name: 'Edmée Escoffier' }, { id: 'ismael', name: 'Ismaël Diop' }, { id: 'augustin', name: 'Augustin Bonnefoy' }];
export const reco = [
  { id: 'figurines', act: 3, title: 'Rejouer la soirée, avec les figurines', set: 'comptoir',
    intro: 'Trois collègues, une soirée, et une glace en travers du couloir. Placez les trois figurines dans la banque, heure par heure, puis jouez la scène : le dossier vous arrête dès que quelque chose est impossible.',
    cast: TROIS, slots: RS, goal: ['edmee', 'ismael', 'augustin'], places: lieux(R_LIEUX), travel: trajets(R_LIEUX),
    cells: {
      edmee: etapes(['loge', 'loge', 'couloir', 'couloir', 'couloir'], [
        pr('loge', 1, 'à 18 h 56, elle envoie un billet depuis son bureau (A13).'), pr('loge', 1, 'à 19 h 04, elle envoie le dernier : « La collègue s’est retournée. » (A13)'), pr('couloir', 1, 'elle dit bonsoir à la glace (A07, A09).'),
        pr('couloir', 2, 'elle est couchée sur le carrelage, et elle y restera (B02).'), pr('couloir', 1, 'elle apparaît à l’écran (A03, A05).')]),
      ismael: etapes(['guichets', 'guichets', 'guichets', 'guichets', 'hall'], [
        pr('guichets', 1, 'on entend sa voix, au guichet 3, dès la première seconde (A09).'), pr('guichets', 1, 'il enregistre la navette qui tombe (A09).'), pr('guichets', 1, 'juste après le choc, on entend sa voix (A09).'),
        pr('guichets', 1, 'son enregistreur tourne jusqu’à 19 h 11 (A09).'), TRINQUE]),
      augustin: etapes(['couloir', 'coffre', 'couloir', 'couloir', 'hall'], [
        pr('couloir', 1, 'un badge sort du sas, en bas, sans Ismaël Diop (A09, A11).', ['z:badge']), pr('coffre', 3, 'de 18 h 57 à 19 h 05, on force six casiers (C02), et un seul homme connaît la trappe (B10, C11).'),
        pr('couloir', 3, 'il entend une phrase que personne d’autre ne pouvait entendre (C01).'), pr('couloir', 3, 'il accroche un mouvement, réglé sur une heure (C08).'), TRINQUE])
    } }
];

// ---------- Reconstitution avec les téléphones : le temps est vrai ----------
const W_LIEUX = ['hall', 'guichets', 'archives', 'verriere', 'sas', 'couloir', 'coffre'];
export const walk = [
  { id: 'soiree', act: 3, title: 'La soirée, au vrai rythme : 18 h 48 – 19 h 20', scale: 2.5, start: '18:48', end: '19:20', set: 'comptoir',
    intro: 'Chacun prend un personnage, et le déplace en touchant la maquette. Une minute de ce soir-là dure deux secondes et demie. Les trajets prennent le temps qu’ils prennent, et le sas prend quatre minutes. Il ne va pas plus vite pour les gens pressés.',
    cast: [{ id: 'augustin', name: 'Augustin Bonnefoy' }, { id: 'ismael', name: 'Ismaël Diop' }, { id: 'farah', name: 'Farah Nasri' }], places: lieux(W_LIEUX), travel: trajets(W_LIEUX), starts: { augustin: 'hall', ismael: 'sas', farah: 'archives' },
    tests: [
      { id: 't_augustin', c: 'augustin', goal: true, sets: ['walk_augustin'], title: 'Augustin Bonnefoy peut-il être dans le couloir à 18 h 55, dans la salle des coffres à 19 h, derrière la glace à 19 h 06, et rendre la blouse au guichet 3 à 19 h 17 ?', need: [{ at: '18:55', place: 'couloir' }, { at: '19:00', place: 'coffre' }, { at: '19:06', place: 'couloir' }, { at: '19:17', place: 'guichets' }],
        okText: 'Possible. Il lui reste même quatre minutes, après 19 h 06, pour fermer des yeux, essuyer des lunettes et accrocher un petit cadran. Il a eu le temps de tout ranger. Il n’a pas eu le temps d’appeler.', koText: 'Pas dans cette scène. Descendez dans le couloir tout de suite, passez dans la salle des coffres à 18 h 56, revenez dans le couloir avant 19 h 06, et repartez vers le guichet 3 à 19 h 11 au plus tard.' },
      { id: 't_verre', c: 'augustin', goal: false, title: 'Augustin Bonnefoy peut-il être derrière la glace à 19 h 06, et apporter un verre d’eau dans le hall à 19 h 10 ?', need: [{ at: '19:06', place: 'couloir' }, { at: '19:10', place: 'hall' }],
        okText: 'Possible ?', koText: 'Impossible. Du couloir au hall, il faut cinq minutes, dont quatre dans une boîte de verre qui vous remercie de votre patience.' },
      { id: 't_ismael', c: 'ismael', goal: false, title: 'Ismaël Diop peut-il sortir du sas, en bas, à 18 h 55, et parler dans son enregistreur, au guichet 3, à 18 h 56 ?', need: [{ at: '18:55', place: 'couloir' }, { at: '18:56', place: 'guichets' }],
        okText: 'Possible ?', koText: 'Impossible. Il faut six minutes. Il court vite, surtout derrière lui-même, mais pas à ce point.' },
      { id: 't_farah', c: 'farah', goal: true, sets: ['walk_farah'], title: 'Farah Nasri peut-elle quitter les archives après 18 h 51, et prendre une photo sous la verrière à 19 h 07 ?', need: [{ at: '18:51', place: 'archives' }, { at: '19:07', place: 'verriere' }],
        okText: 'Possible. Il faut quatre minutes, dont dix-neuf barreaux. En robe du dimanche, avec un carton de pâtissier, comptez-en cinq.', koText: 'Pas dans cette scène. Restez aux archives jusqu’à 18 h 51, puis montez sous la verrière, et restez-y.' }
    ] }
];

// ---------- Le film de la nuit (épilogue) ----------
const GENS_FILM = { benedicte: 's1', augustin: 's2', ismael: 's3', rodrigue: 's4', marguerite: 's5', farah: 's6', cyprien: 's7' }; // noms des figurines dans les décors
const gensDe = (gens = {}) => Object.fromEntries(Object.entries(gens).map(([k, v]) => [GENS_FILM[k] || k, v]));
const dans = (set, { gens, ...act }, view, extra = {}) => ({ set, act: { gens: gensDe(gens), ...act }, view, ...extra });
const P = (t, shot, tags, narr) => ({ t, shot, tags, narr });
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête menée au Comptoir Saint-Éloi. Les bruits sont d’Ismaël Diop. La photo de 19 h 07 est de Farah Nasri. La pendule est réglée par Rodrigue Chabert, tous les jeudis. Mme veuve Rossignol joue son propre rôle.',
  witnesses: [
    { id: 'billet', flag: 'billet_lu', okText: 'Au dos de son billet, Farah Nasri a écrit une réponse à la réponse. Rodrigue Chabert a mis quatre jours à la lire. Il est remonté de l’atelier, et il a dit : « C’est oui. » C’était oui.', missText: 'Rodrigue Chabert a gardé le billet dans sa poche jusqu’en février. Un jeudi, il l’a posé sur le guichet 3, à l’envers. « Je ne sais pas ce que c’est », a-t-il dit. Il a fallu tout ce temps, pour une si petite phrase.' },
    { id: 'enseigne', flag: 'cyprien_rend', okText: 'Cyprien Montfort est remonté sur le balcon, avec un tournevis, et il a revissé le O lui-même. Il l’a remis la tête en bas. Personne ne l’a remarqué : c’est un O.', missText: 'La brigadière Lafourcade a rendu le O, toujours dans son pull. Il a bien fallu demander à qui était le pull. Tout au fond de la file, un homme a levé la main.' }
  ],
  frames: [
    P('Jeudi, 16 h 50', dans('hall', { gens: { marguerite: { x: -1.9, z: -4.7, a: 180, assis: true }, augustin: { x: -0.62, z: -4.35, a: 196, arm: [-30, 4, -30, 0] } }, heure: '16:50', rouge: true, verre: true }, { target: [-1.05, 1.7, -7.1], yaw: 6, pitch: 5, dist: 6.4, fov: 38 }), ['hint:pendule', 'acc:qui'],
      'La salle est toute rouge. Marguerite Desormeaux ouvre un œil, elle boit une gorgée d’eau, et elle regarde dans le grand miroir. « Sept heures dix ! — Déjà ! » dit Augustin Bonnefoy. Il rit. Il ne la corrige pas : elle est contente. À cette heure-là, c’est encore de la gentillesse.'),
    P('17 h 40', dans('hall', { gens: { farah: { x: -7.02, z: 2.72, a: 84, arm: [-84, 6, -40, 0] } }, heure: '17:40', navette: true }, { target: [-6.6, 1.42, 2.62], yaw: 58, pitch: 7, dist: 3.3, fov: 38 }), ['witness:billet'],
      'Farah Nasri relit son billet trois fois, elle ferme les yeux, et elle le confie au tube. Un étage plus bas, une main noire de graisse le déplie. Elle le tourne dans un sens, puis dans l’autre. Puis elle le range contre le cœur, à l’envers.'),
    P('18 h 42', dans('couloir', { gens: { ismael: { x: -1.6, z: 3, a: 270, court: true }, edmee: { x: 0.35, z: 3.75, a: 180, assis: true } } }, { target: [-1.1, 1.08, 3.16], yaw: -87, pitch: 7, dist: 2.75, fov: 46 }), ['hint:homme'],
      '« Hé ! » L’homme de dos se met à courir. Ismaël Diop aussi. Ils font deux fois le tour, à la même vitesse, avec la même chaussure qui couine. À son bureau, Edmée Escoffier rit toute seule. « Un beau garçon », dit-elle.'),
    P('18 h 50', dans('hall', { gens: { ismael: { x: 6.72, z: 2.3, a: 82, sansBlouse: true, arm: [-72, 0, -40, 0] }, augustin: { x: 7.86, z: 2.3, a: 268, arm: [-60, 0, -52, 0] } }, heure: '18:50', blouse: true }, { target: [7.25, 1.15, 2.2], yaw: 158, pitch: 8, dist: 4.2, fov: 38 }), ['acc:complice', 'hint:badge'],
      'En haut de l’escalier, un garçon enlève sa blouse. « Il fait frais, en bas. Je descends lui dire au revoir, et je te la rends. » Au revers, il y a une petite carte. L’un des deux n’y pense pas. L’autre y pense, et il a honte d’y penser.'),
    P('18 h 56', dans('couloir', { gens: { augustin: { x: -3.5, z: -3.05, a: 262, gris: true, arm: [-86, 6, -86, 6] } }, rabat: 0.72 }, { target: [-4.0, 1.0, -2.75], yaw: 118, pitch: 40, fit: [3.8, 2.9] }), ['hint:mot', 'hint:miroir', 'frise:augustin:18:55'],
      'Entre deux photos, il y a trente secondes. Un homme en gris rabat une grande glace en travers du couloir, comme on ferme la porte d’une chambre où quelqu’un dort. Dans le hall, sur un écran que personne ne regarde, un mot disparaît.'),
    P('18 h 59', dans('coffre', { gens: { augustin: { x: -2.36, z: 0.98, a: 270, gris: true, pose: 'genou', bas: 0.36, tend: 0.3 } } }, { target: [-2.75, 0.75, 0.9], yaw: 138, pitch: 16, fit: [2.4, 1.9], fov: 38 }, { props: { vue: 'film', forces: FORCES, ouvertes: [23], dormants: DORMANTS, use: 7 } }), ['hint:acte3', 'hint:casiers', 'hint:compte', 'acc:pourquoi', 'search:coffre'],
      'La première porte cède au bout de quatre coups. La boîte est là, juste sous son nez. Il sait bien qu’elle est vide : c’est lui qui l’a vidée. Il ne soulève pas le couvercle. Il s’excuse tout bas, et il passe à la suivante.'),
    P('19 h 04', dans('regard', { gens: { edmee: { x: -0.4, z: -2.5, a: 180, arm: [-22, 4, -128, 10] } }, loin: -0.3 }, { target: [-0.06, 1.38, -15], yaw: 0, pitch: 0.4, dist: 15, fov: 24 }, { props: { when: 'nuit' } }), ['hint:collegue', 'frise:edmee:18:55'],
      'Edmée Escoffier lève les yeux vers le bout du couloir, comme tous les soirs. La collègue est là, plus près que d’habitude. De face. Edmée prend un tout petit papier, elle écrit cinq mots, et elle appuie longtemps sur le point. La navette monte, et elle attend dans son panier.'),
    P('19 h 06', dans('couloir', { gens: { edmee: { x: -4.35, z: -1.72, a: 180, arm: [-96, 6, -16, 6], tip: 4 }, augustin: { x: -3.75, z: -2.85, a: 258, gris: true, arm: [-80, 4, -80, 4] } }, rabat: 1 }, { target: [-4.1, 0.95, -2.25], yaw: -84, pitch: 34, fit: [3.4, 2.6] }), ['acc:quand', 'acc:ou', 'acc:comment', 'hint:acte2', 'frise:edmee:19:06', 'frise:augustin:19:06'],
      'Elle a fait tout le chemin. Elle remet son gilet droit. L’autre aussi. « Bonsoir, collègue. » De l’autre côté, un homme cesse de respirer : c’est son mot à lui, et personne ne le lui avait jamais rendu. Elle défait le crochet, elle passe la tête. Il pousse.'),
    P('19 h 07', dans('hall', { gens: { farah: { haut: true, x: 1.0, z: 6.42, a: 180, arm: [-96, 0, -60, 0] }, rodrigue: { echelle: true, x: 0.95, z: 4.62, a: 0, arm: [-128, 0, -14, 0] }, marguerite: { x: -1.9, z: -4.7, a: 180, assis: true } }, heure: '19:07', rabat: true }, { target: [0.7, 7.9, 5.5], yaw: 166, pitch: 46, dist: 10.6, fov: 46 }), ['hint:photo', 'frise:farah:19:06'],
      'Tout en haut, Farah Nasri attend, avec deux choux à la crème. Elle photographie ce qu’il y a à la place de quelqu’un : un rectangle de lumière, trois traits en biais, un trait droit. Juste au-dessous d’elle, sur une échelle, un homme tient le balancier d’une pendule. L’une ne baisse pas la tête, l’autre ne la lève pas.'),
    P('19 h 10', dans('couloir', { gens: { edmee: { couchee: true }, augustin: { x: -3.35, z: -2.95, a: 250, gris: true, pose: 'genou', arm: [-92, 4, -84, 4] } }, rabat: 1, mouvement: true }, { target: [-2.75, 0.62, -2.85], yaw: 170, pitch: 28, fit: [4.0, 2.5] }), ['acc:mise', 'hint:collegue', 'frise:augustin:19:10'],
      'Il lui ferme les yeux. Il essuie ses lunettes, et il les lui remet. Il croise ses mains. Il accroche un petit cadran à l’anneau de la glace, et il le règle sur un : une heure. Puis il dit quelque chose, tout bas. Le tube ne l’a pas entendu.'),
    P('20 h 10', dans('hall', { gens: { benedicte: { x: -4.75, z: 2.5, a: 312, arm: [-104, 0, -30, 0] }, cyprien: { x: -5.25, z: 2.05, a: 318, arm: [-96, 0, -40, 0] }, marguerite: { x: -4.2, z: 2.85, a: 306, arm: [-112, 0, -24, 0] }, ismael: { x: -2.85, z: 4.6, a: 296, sansBlouse: true, arm: [-118, 6, -10, 0] }, rodrigue: { x: -2.6, z: 5.35, a: 290, arm: [-96, 0, -40, 0] }, farah: { x: -3.1, z: 3.95, a: 300, arm: [-104, 0, -30, 0] }, augustin: { x: -2.2, z: 3.3, a: 104, arm: [-62, 0, -40, 0] } }, heure: '20:10', ecran: true, verres: true }, { target: [-3.7, 1.35, 3.5], yaw: 128, pitch: 12, dist: 6.4, fov: 40 }), ['hint:mot', 'frise:ismael:20:10'],
      'Sept verres se lèvent devant l’écran. « Tiens, dit Ismaël Diop, il ne manque plus rien. » Et dans le couloir vide, il y a quelqu’un. Six personnes regardent l’image. La septième regarde déjà l’escalier.'),
    P('Vendredi, 8 h 30', dans('couloir', { gens: { gaston: { x: 0.1, z: 3.5, a: 180, arm: [-70, 0, -10, 0] }, lafourcade: { x: -1.3, z: 3.35, a: 110 } }, porte: 1, matin: true }, { target: [0, 1.25, 2.6], yaw: 24, pitch: 8, fit: [3.8, 2.7] }), ['chrono', 'witness:enseigne'],
      'Tic. Tac. Toc. Et puis plus rien. La porte de quatre tonnes s’ouvre toute seule, sans un bruit, sur deux cent quarante petites portes. Au premier rang, il y a un cafetier. Il n’a pas de casier. Il a une enveloppe.')
  ]
};

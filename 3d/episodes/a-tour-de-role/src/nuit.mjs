// À tour de rôle — ce qui se regarde et ce qui se rejoue : scènes en 3D, la salle des gardes telle qu'elle était à 21 h 55,
// plan en relief à trois étages, frise, reconstitution avec les figurines, reconstitution avec les téléphones, film de la nuit.
// Les points d'observation portent le nom des points d'ancrage des décors (dossier decor/). Chiffré acte par acte.
import { travel as TRAJETS } from './base.mjs';

const h = (id, zone, label, text, extra = {}) => ({ id, zone, label, text, ...extra });

// ---------- Scènes ----------
export const scenes = [
  { id: 'tour', act: 1, place: 'vis', title: 'La Vis, coupée comme un gâteau', set: 'tour', props: { mur: true, lanternes: 12, ecrits: { marche: '72 ?', numero: '5' } }, hot: [
    h('porte', 'Tout en bas', 'La petite porte', 'Une seule porte, basse, cloutée. Une caméra la regarde toute la nuit, et elle n’a rien d’autre à faire. **Celui qui est entré ici est passé devant elle. Ou alors, il n’est pas entré ici.**', { sets: ['porte_vue'] }),
    h('marche12', 'Vers le bas, contre le pilier', 'Un mur frais', 'À la douzième marche, le pilier du milieu est plus large, et ses pierres sont un peu trop belles. L’adjudante frappe avec le doigt. Ailleurs, cela fait « toc ». Ici, cela fait « pouf ». **Les pierres du quatorzième siècle ne font pas « pouf ».**', { near: 11, sets: ['mur_pouf'] }),
    h('lanterne5', 'À une archère', 'La lanterne n° 5', 'Une lanterne d’enfant, avec un numéro au feutre, et un autocollant de licorne. Elle est posée sur le rebord, bien au milieu, comme on couche une poupée. Il y en a douze pareilles, une à chaque fenêtre. **Toutes les six marches, une fenêtre.** Violette Perrin a vérifié deux fois.', { sets: ['lanterne_cinq'] }),
    h('noires', 'Dehors, sur le mur rond', 'Une fenêtre noire', 'Depuis la cour, on compte six fenêtres sur chaque face. Trois sont éclairées. Celle-ci, non. L’adjudante monte l’escalier en longeant le mur, lentement, avec la main. **Elle ne trouve pas cette fenêtre. De l’intérieur, il n’y a qu’un mur.**', { sets: ['fenetre_noire'] }),
    h('facade', 'Dehors, de l’autre côté', 'Une claire, une noire', 'Vous avez fait le tour. Sur cette face aussi, elles alternent, de bas en haut : une claire, une noire, une claire, une noire. Sur chaque face, c’est la même chose, un peu décalée. **Vu d’ici, on dirait que la lumière monte en tournant. Et que la nuit monte en tournant, juste derrière.**', { sets: ['alternance'] }),
    h('craie', 'Sur la dernière marche', 'Deux chiffres et un crochet', 'À la craie, tout petit : « **72 ?** ». Le 7 est barré, comme à l’école. Le point d’interrogation est plus gros que les chiffres. C’est la seule question que l’on ait trouvée dans cette pièce, **et elle n’avait posé que celle-là toute sa vie : combien ?**', { near: 11, sets: ['craie_vue'] }),
    h('vitrine', 'Au chartrier, sur son pied', 'Une vitrine ouverte', 'Du velours rouge, et, au milieu, un creux en forme de croix. La clé est restée dans la serrure. Pas un éclat, pas une rayure. **Celui qui a ouvert savait où l’on cache la clé, et il a pris le temps de tourner doucement.**', { sets: ['vitrine_vue'] }),
    h('corps', 'Au chartrier, côté nord', 'Un contour sur les dalles', 'L’adjudante Quillard a fait le tour à la craie, avec la craie de la victime : elle n’en avait pas d’autre, et elle s’en excuse. Aliette Sauvan était tombée sur le côté, **le bras droit tendu, la paume ouverte.** De la porte, on ne voit rien de tout cela. Il faut tourner.', { sets: ['contour_tour'] }),
    h('lanterne', 'Près du contour', 'Une lanterne couchée', 'Une vitre fendue, une bougie penchée, un peu de cire sur la pierre. C’est la treizième lanterne, celle de la guide : **elle portait la sienne à la main.** Elle est dans vos scellés. Ouvrez-la doucement.', { near: 11, item: 'lanterne' }),
    h('armoire', 'Au chartrier, tout au nord', 'L’armoire aux rouleaux', 'Six siècles de factures, roulées serré, avec des étiquettes en latin. Un seul rouleau dépasse. Il est propre, et il y a du crayon au dos. « Rôle de l’an 1384 », dit l’étiquette. **Quelqu’un le consultait souvent, ces temps-ci.** Il est dans vos scellés.', { item: 'rouleau' }),
    h('plinthe', 'Au pied de l’armoire', 'Une rayure ronde', 'Sur les dalles, sous la plinthe, il y a deux petites traces brillantes, toutes droites, comme des rails de train électrique. Une armoire pareille pèse trois cents kilos. **On ne la déplace pas. Et pourtant, elle a l’air d’avoir l’habitude.**', { near: 11, sets: ['rails_plinthe'] }),
    h('mur', 'À mi-hauteur, contre le mur', 'Une oreille de craie', 'Sur la pierre, à hauteur d’adulte, un peu de poudre blanche : une joue, et une oreille. Aliette Sauvan s’était collée au mur. « Des pas ? » demande l’adjudante. Elle retient ses grelots, elle écoute à son tour. **Le mur est tiède. Un mur du nord devrait être froid.**', { sets: ['oreille_mur'] }),
    h('girouette', 'Tout en haut', 'La girouette', 'Un petit chevalier de tôle, l’épée en avant, une jambe en moins. Il montre le nord-ouest, d’où ne vient aucun vent. Il est rouillé dans cette direction depuis 1911. **C’est la seule personne du château qui n’ait pas changé de version cette nuit.**', { sets: ['girouette_vue'] })
  ] },
  { id: 'passage', act: 2, place: 'vis', title: 'Le second escalier', set: 'passage', dark: true, props: { ecrits: { compte: '84' }, sang: true, rond: true, gelatine: true, pas: true, tabouret: true },
    intro: 'L’adjudante Quillard a poussé l’armoire d’un doigt, et elle a passé la tête. Il n’y a pas d’électricité. Les marches descendent en tournant, et elles se perdent. Levez votre lampe. **Marchez au bord : au milieu, il y a six siècles de poussière, et des pas dedans.**', hot: [
      h('corde', 'Sur le mur du milieu', 'Une corde de chanvre', 'Elle sert de rampe, d’anneau en anneau. Elle est grise de poussière. Sauf ici, où elle est brune, sur la largeur d’une main. **On l’a serrée très fort, en descendant.** L’adjudante en a coupé un brin : il est dans vos scellés.', { item: 'corde' }),
      h('rond', 'Sous une archère', 'Un rond dans la poussière', 'Un cercle bien net, large comme une boîte de cirage. On a posé là une petite lampe, et on l’a reprise. L’adjudante a compté les marches depuis la cave, en chantant pour se donner du courage. **Elle s’est arrêtée à la fin d’un couplet : cinquante-sept.**', { sets: ['rond_vu'] }),
      h('gelatine', 'À côté du rond', 'Un petit éclat orange', 'On dirait un pétale, ou un papier de bonbon. C’est transparent, c’est souple, et c’est coupé aux ciseaux. **Quand votre lampe passe derrière, tout l’escalier devient couleur de bougie.** Il est dans vos scellés.', { item: 'gelatine' }),
      h('grands', 'Au milieu des marches', 'De grands pas', 'Des semelles larges, les unes sur les autres : un homme est passé ici des dizaines de fois. Il monte sur la pointe, il descend sur le talon. Il connaît la marche qui bouge : **il l’enjambe à chaque fois.**', { sets: ['grands_pas'] }),
      h('petits', 'Un peu plus bas', 'De petits pas', 'Une autre semelle, plus courte, et pointue. Une fois en montant, une fois en descendant, pas une de plus. **Ces pas-là vont de la cave à la petite pièce, et ils s’arrêtent. Ils ne sont jamais montés plus haut.** Souvenez-vous-en, au moment de juger quelqu’un.', { sets: ['petits_pas'] }),
      h('tabouret', 'Dans le pilier', 'Une petite pièce ronde', 'Grande comme une cabine de bain. Un tabouret, une patère, une boîte de pastilles pour la gorge. Deux portes, une de chaque côté. **C’est une loge. On y entre en étant quelqu’un, et l’on en ressort en étant quelqu’un d’autre.**', { sets: ['loge_vue'] }),
      h('compte', 'À hauteur d’enfant', 'Un nombre gravé', 'Tout en bas du mur, à un mètre du sol, on a gravé un nombre avec une pointe de compas : « **84** ». L’écriture penche. La poussière l’a rempli, puis on l’a nettoyé, il n’y a pas longtemps, avec un doigt. **Quelqu’un est revenu voir s’il ne l’avait pas rêvé.**', { sets: ['nombre_grave'] }),
      h('plafond', 'Au-dessus de votre tête', 'Des marches à l’envers', 'Le plafond est en escalier. Ce sont les marches de l’autre, vues d’en dessous. L’adjudante a envoyé le châtelain y monter. **On entend ses talons, juste au-dessus. On pourrait toucher ses semelles, s’il n’y avait pas vingt centimètres de pierre.**', { sets: ['plafond_marches'] }),
      h('anneau', 'Près de l’anneau de fer', 'Un fil de laine bleue', 'Accroché à un anneau de la corde, un fil bleu, comme sur les capuches des gardes. Ils sont douze à en porter une. **Mais un seul a trente fois frotté son épaule contre ce mur.** Le fil n’est pas tout neuf. Dessous, il y en a un autre, et encore un autre.', { sets: ['fil_bleu'] })
    ] },
  { id: 'rempart', act: 2, place: 'rempart', title: 'Refaire la photo de Lou', set: 'tour', props: { vue: 'rempart', mur: true, lanternes: 12 }, mode: 'cadrage',
    intro: 'Lou Marchetti ne sait plus d’où elle a pris sa photo. « D’en haut. Il y avait un créneau cassé. » Tournez autour de la tour, montez, éloignez-vous, jusqu’à ce que les deux images se superposent. Puis déclenchez.',
    frame: { img: 'photo-rempart', alt: 'La photo de Lou Marchetti : une grosse tour ronde, la nuit, vue de trois quarts, avec quatre petites fenêtres éclairées l’une au-dessus de l’autre.', title: '« Jolie, celle-là. » — 21 h 43', away: 'Pas d’ici. Tournez encore autour de la tour.', done: 'Comptez les fenêtres de cette face. **Ce soir, il y en a trois d’éclairées. Sur la photo, il y en a quatre.** La quatrième est plus chaude, plus ronde, et elle ne tremble pas. Elle est entre deux lanternes, là où il n’y a pas d’escalier. Enfin, là où l’on croyait qu’il n’y en avait pas.' },
    hot: [h('angle', 'Le bon angle', 'C’est ici.', 'La girouette, le bord du toit, les fenêtres : tout se superpose. **Vous êtes sur le chemin de ronde, au créneau cassé, face au nord-ouest de la tour.** Samedi, à 21 h 43, Lou Marchetti était ici, avec un trépied et des cerises. Elle a pris un meurtrier en photo, et elle a trouvé cela joli.', { sets: ['angle_trouve'] })] },
  { id: 'roulotte', act: 3, place: 'roulotte', title: 'La roulotte bleue', set: 'roulotte', timed: 300, retimed: 180,
    props: { ecrits: { affiche: ['THÉÂTRE', 'DU LAMPION', 'dernière'], conduite: ['Samedi', '21 h 36, auto', '21 h 48, Duc', '21 h 51, lune', '22 h 06, main'], plan: ['cave', '24', '57', '84'], boite: 'Maman', gants: true } },
    intro: 'Dans la cour, Côme Lagarde démonte des tréteaux avec la chorale. Il en a pour cinq minutes, parce que la chorale chante en même temps. L’adjudante tourne la poignée. « Il a tout rangé, dit-elle. C’est mauvais signe, ou c’est un régisseur. »',
    closed: 'Dehors, la chorale attaque le dernier couplet. L’adjudante referme la porte, et elle remet la clé sous le pot de basilic. « Il l’avait bien caché, sa clé. Moins bien que le reste. »', hot: [
      h('coffre', 'Sous le lit', 'Une malle à double fond', 'Des perruques, des fausses barbes, une couronne en carton. L’adjudante mesure le dedans avec sa main, puis le dehors. Il manque dix centimètres. **Sous les perruques, enroulée dans une chaussette, il y a une dague toute brune.** Elle est dans vos scellés. Elle pèse son poids, celle-là.', { item: 'copie' }),
      h('lampe', 'Au clou, près de la porte', 'Une petite lampe carrée', 'La lampe de poche d’un homme de coulisse. Devant le verre, il a collé un bout de plastique orange, **avec un coin en moins.** Il voulait que l’on croie à une lanterne de plus. Il ne savait pas que quelqu’un les comptait.', { item: 'lampe' }),
      h('balance', 'Sur la table pliante', 'Une balance de cuisine', 'Elle est restée allumée. Sur le plateau, il y a une trace de cire brune, et à côté, un papier : « 352 » écrit six fois, puis « 410 » souligné, puis plus rien. **On a posé la même chose sur cette balance, six fois de suite, en espérant qu’elle se trompe.**', { sets: ['balance_410'] }),
      h('plan', 'Punaisé dans le placard', 'Une tour en deux couleurs', 'La Vis, dessinée au crayon, avec les deux escaliers : un trait bleu, un trait rouge. C’est exact au centimètre. Dans un coin, le papier est très vieux, et le dessin y est maladroit : **un premier plan, fait par un enfant, que l’on a recollé et continué.**', { sets: ['plan_deux_couleurs'] }),
      h('conduite', 'Sur le bureau', 'Une conduite de spectacle', 'Un tableau bien propre, avec des flèches. « 21 h 36, auto. 21 h 48, Duc. 21 h 51, lune. 22 h 06, main. » **Il a répété son alibi comme une pièce, et il en a oublié une seule réplique : la sienne, en haut.**', { sets: ['conduite_trouvee'] }),
      h('gants', 'Sur le fil à linge', 'Une paire de gants', 'Lavés, essorés, suspendus par le petit doigt. Dans la paume du gant droit, il y a une coupure bien droite, recousue avec du fil de costumière. **Le point est minuscule, et il a été fait de la main gauche : il part de travers.**', { sets: ['gant_recousu'] }),
      h('affiche', 'Au-dessus du lit', 'Une affiche', '« THÉÂTRE DU LAMPION. Dernière. » Sous le titre, des signatures d’acteurs, et une note : « On rouvre quand tu veux, Côme. » Dans le coin, le tampon de la maison : **un T et un L, dans un rond.** Le même que sur les malles, sur les décors, et sur une bague.', { sets: ['affiche_lampion'] }),
      h('boite', 'Sur l’étagère', 'Une boîte à biscuits', '« Maman », dit l’étiquette. Dedans, des reçus de virement, rangés par mois, et une photo : une cuisine, une dame, un petit garçon tout gris de poussière, qui montre huit doigts, puis quatre. **Au dos : « Personne ne le croit. Moi, je dis que c’est joli. »**', { sets: ['boite_maman'] }),
      h('gobelets', 'Dans l’évier', 'Deux gobelets', 'Deux cafés, bus jusqu’au bout, à une heure du matin : un pour lui, un pour l’adjudante Quillard. Il l’avait sucré comme elle aime. Elle regarde le gobelet, puis la porte. « **Il est vraiment gentil, dit-elle. C’est ce qu’il y a de plus embêtant.** »', { sets: ['gobelets_vus'] })
    ] }
];

// ---------- La salle des gardes telle qu'elle était à 21 h 55 ----------
export const ar = [
  { id: 'gardes', act: 2, title: 'La salle des gardes, samedi, à 21 h 55', set: 'gardes', at: 'Samedi, 21 h 55', atShort: 'Samedi, 21 h 55',
    intro: 'Vous êtes sous la caméra, et vous regardez comme elle. D’un côté du rideau, la salle des gardes de maintenant. De l’autre, la même, samedi, à 21 h 55, **quatre minutes après la mort d’Aliette Sauvan**. Cherchez ce qui a changé.',
    hot: [
      h('genou', 'Devant la petite porte', 'Un genou par terre', 'Maintenant, le Chevalier est debout, bien droit, et il ne se baisserait pour rien au monde. Samedi, à 21 h 55, **il est à genoux, comme on s’agenouille à sept ans : d’un seul coup, sans se tenir.** Devant lui, une petite fille lui tend quelque chose.', { key: true, sets: ['ar_genou'] }),
      h('poing', 'Au bout de son bras gauche', 'Un poing levé', 'Il a mis un genou en terre, il a tendu la main droite, et le bras gauche n’a pas bougé : plié, le poing fermé, à hauteur de poitrine. **On ne tient pas une épée comme cela, ni un bouclier. On tient cela comme un perchoir.**', { key: true, near: 5, sets: ['ar_poing'] }),
      h('plumet', 'Contre le poteau de la porte', 'Des encoches', 'Une encoche tous les dix centimètres, pour mesurer les enfants. Maintenant, le plumet du Chevalier dépasse largement la dernière. Samedi, l’adjudante a refait la marque d’après le film : **un mètre quatre-vingt-deux, plumet compris.** Il manque seize centimètres de chevalier.', { key: true, sets: ['ar_plumet'] }),
      h('chouette', 'Sur la poutre', 'Deux yeux ronds', 'Maintenant, il n’y a qu’une toile d’araignée. Samedi, tout au bout de la poutre, il y a deux yeux. Une chouette est entrée par la cour. Elle ne regarde ni la petite fille, ni les torches. **Dans neuf minutes, elle descendra se poser. Elle a déjà choisi sur qui.**', { key: true, sets: ['ar_chouette'] }),
      h('fleur', 'Dans une petite main', 'Une pâquerette', 'Une fleur de la cour, un peu écrasée. Il l’a prise entre deux doigts de fer, et il l’a rangée dans son gantelet, du côté de la peau. **Côme Lagarde se souvient d’un bonbon.** Mais n’allons pas trop vite : pour l’instant, il n’a encore rien dit.', { near: 5, sets: ['ar_fleur'] }),
      h('ratelier', 'Sur le mur', 'Douze pitons', 'Maintenant, douze dagues y pendent, bien rangées. Samedi, à 21 h 55, **les douze pitons sont vides : elles sont toutes à une ceinture, quelque part dans le château.** Il n’en manquait donc aucune, et il les manquait toutes.', { sets: ['ar_ratelier'] }),
      h('porte', 'Au fond', 'La petite porte', 'Fermée, dans les deux cas. Derrière, à cette minute-là, il y a soixante-douze marches, une lanterne éteinte, et quelqu’un qui descend de l’autre côté. **Le Chevalier garde la porte. Il ne sait pas ce qu’il garde.**', { sets: ['ar_porte'] })
    ] }
];

// ---------- Plan en relief : trois étages, le nord en haut ----------
const NOMS7 = [['amaury', 'Amaury de Vireval'], ['sidonie', 'Sidonie Maury'], ['brune', 'Brune Chassagne'], ['tristan', 'Tristan Morvan'], ['come', 'Côme Lagarde'], ['edwige', 'Edwige Lenoir'], ['barnabe', 'Barnabé Rouget']].map(([id, name]) => ({ id, name }));
const ALIETTE = { id: 'aliette', name: 'Aliette Sauvan (la victime)' };
const R = (floor, id, name, short, x, y, w, hh, extra = {}) => ({ id, floor, name, short, x, y, w, h: hh, ...extra });
const D = (floor, id, a, b, x, y, label, extra = {}) => ({ id, floor, a, b, x, y, who: 'all', label, ...extra });
const PIERRE = { mat: 'paint', color: '#b9ac94', wall: '#d2c6ae' }; const BOIS = { mat: 'paint', color: '#a07c50', wall: '#d2c6ae' }; const SOMBRE = { mat: 'paint', color: '#7d7466', wall: '#9d927f' }; const DEHORS = { out: true, mat: 'paint', color: '#7f9468' };
export const plan3d = [
  { id: 'chateau', act: 3, title: 'Le château, étage par étage', w: 600, h: 420,
    intro: 'Trois étages, une cour, et une seule porte filmée : celle de la Vis (A05). Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, et si la caméra l’aurait vu.',
    labels: { legend: 'une porte sous la caméra', avoid: 'sans passer devant la caméra', avoidShort: 'sans la caméra', unseen: 'sans être filmé', hub: 'Qui pouvait aller où, et sous quel œil ? Trois étages, une tour et deux escaliers' },
    floors: [{ id: 'cave', name: 'La cave' }, { id: 'rez', name: 'La cour et les salles' }, { id: 'haut', name: 'Là-haut' }],
    rooms: [
      R('cave', 'cave', 'La cave voûtée', 'Cave', 200, 60, 300, 240, SOMBRE),
      R('cave', 'double', 'Le second escalier', '2e escalier', 110, 90, 82, 82, SOMBRE),
      R('rez', 'vis', 'La Vis, le grand escalier', 'La Vis', 110, 78, 82, 52, PIERRE),
      R('rez', 'logette', 'La petite pièce du pilier', 'Petite pièce', 110, 138, 82, 34, { ...SOMBRE, blind: true }),
      R('rez', 'gardes', 'La salle des gardes', 'Gardes', 200, 78, 120, 132, PIERRE),
      R('rez', 'armurerie', 'L’armurerie', 'Armurerie', 328, 78, 110, 92, PIERRE),
      R('rez', 'salle', 'La grande salle', 'Grande salle', 200, 218, 250, 90, BOIS),
      R('rez', 'cuisines', 'Les cuisines', 'Cuisines', 458, 218, 110, 90, PIERRE),
      R('rez', 'cour', 'La cour', 'La cour', 30, 218, 162, 146, DEHORS),
      R('rez', 'chapelle', 'La chapelle', 'Chapelle', 30, 64, 72, 146, PIERRE),
      R('rez', 'voliere', 'La volière', 'Volière', 30, 12, 72, 44, BOIS),
      R('rez', 'secours', 'Le poste de secours', 'Secours', 30, 372, 80, 38, { ...BOIS, color: '#e9e4d8' }),
      R('rez', 'forge', 'La forge', 'Forge', 118, 372, 74, 38, SOMBRE),
      R('rez', 'roulotte', 'La roulotte bleue', 'Roulotte', 200, 372, 100, 38, { ...BOIS, color: '#4f8a9f' }),
      R('haut', 'chartrier', 'Le chartrier', 'Chartrier', 100, 78, 102, 102, BOIS),
      R('haut', 'galerie', 'La galerie des musiciens', 'Galerie', 200, 226, 130, 44, BOIS),
      R('haut', 'regie', 'La régie', 'Régie', 338, 226, 104, 44, { ...BOIS, color: '#6d2f3c' }),
      R('haut', 'rempart', 'Le chemin de ronde', 'Rempart', 30, 10, 540, 44, { ...DEHORS, color: '#a39883' })
    ],
    doors: [
      D('rez', 'd_vis', 'gardes', 'vis', 196, 104, 'La porte de la Vis', { kind: 'entree', cam: true, note: 'filmée toute la nuit (A05)' }),
      D('rez', 'd_arm', 'gardes', 'armurerie', 324, 124, 'La porte de l’armurerie'),
      D('rez', 'd_sal', 'gardes', 'salle', 260, 214, 'La grande porte du banquet'),
      D('rez', 'd_cou', 'gardes', 'cour', 196, 214, 'La porte de la cour'),
      D('rez', 'd_cui', 'salle', 'cuisines', 454, 262, 'Le passe-plat des cuisines'),
      D('rez', 'd_cha', 'cour', 'chapelle', 66, 214, 'Le porche de la chapelle'),
      D('rez', 'd_vol', 'chapelle', 'voliere', 66, 60, 'Le verger'),
      D('rez', 'd_sec', 'cour', 'secours', 70, 368, 'L’entrée de la tente'),
      D('rez', 'd_for', 'cour', 'forge', 155, 368, 'La porte de la forge'),
      D('rez', 'd_rou', 'forge', 'roulotte', 196, 391, 'La basse-cour'),
      D('cave', 'd_esc', 'armurerie', 'cave', 384, 124, 'L’escalier de l’armurerie'),
      D('cave', 'd_bas', 'cuisines', 'cave', 478, 250, 'L’escalier des cuisines', { note: 'personne ne le surveille, à part un cuisinier (C10)' }),
      D('cave', 'd_pla', 'cave', 'double', 196, 131, 'Le placard à bouteilles', { kind: 'secours', who: ['come', 'sidonie'], note: 'il s’ouvre d’un bloc, sans bruit (B01)' }),
      D('rez', 'd_log', 'vis', 'logette', 151, 134, 'Le faux mur de la douzième marche', { kind: 'secours', who: ['come', 'sidonie', 'tristan'], note: 'trois cents grammes de quatorzième siècle' }),
      D('cave', 'd_lob', 'logette', 'double', 151, 155, 'L’autre porte de la petite pièce', { kind: 'secours', who: ['come', 'sidonie'] }),
      D('haut', 'd_cht', 'vis', 'chartrier', 170, 104, 'Les soixante-douze marches'),
      D('haut', 'd_roul', 'double', 'chartrier', 130, 104, 'Derrière l’armoire aux rouleaux', { kind: 'secours', who: ['come'], note: 'quatre roulettes, sous la plinthe (B01)' }),
      D('haut', 'd_ech', 'salle', 'galerie', 250, 248, 'L’échelle des musiciens'),
      D('haut', 'd_reg', 'galerie', 'regie', 334, 248, 'Le rideau de la régie'),
      D('haut', 'd_gue', 'chapelle', 'rempart', 88, 59, 'L’escalier du guet')
    ],
    cams: [{ floor: 'rez', x: 286, y: 104, a: 180, fov: 44, r: 92 }],
    people: [...NOMS7, ALIETTE],
    finds: [
      { id: 'come_mur', who: 'come', from: 'regie', to: 'chartrier', avoid: true, sets: ['plan_come'], label: 'De la régie au chartrier, sans passer devant la caméra', text: 'Le rideau, l’échelle, les cuisines, la cave, un placard, et quatre-vingt-quatre marches. Il faut six minutes. **Une seule personne connaissait ce chemin jusqu’en haut : celle qui avait posé des roulettes sous l’armoire** (C01).' },
      { id: 'amaury_porte', who: 'amaury', from: 'salle', to: 'chartrier', avoid: true, none: true, sets: ['plan_porte'], label: 'Pour tous les autres, il n’y a qu’une porte', text: 'Le châtelain habite ici depuis dix-neuf générations, et il ne connaît qu’un seul chemin. La caméra le voit entrer à 22 h 28 (A05), et pas avant. **Il était chez lui, et il était le dernier à ne pas le savoir.**' },
      { id: 'sidonie_loge', who: 'sidonie', from: 'cave', to: 'vis', avoid: true, sets: ['plan_sidonie'], label: 'De la cave au grand escalier, par la petite pièce', text: 'Vingt-quatre marches dans le noir, une petite pièce, un faux mur. C’est ainsi qu’un chevalier peut **sortir d’une tour où il n’est jamais entré**. Ses pas s’arrêtent là : plus haut, il n’y a pas une seule trace de 38 (B02).' },
      { id: 'tristan_filme', who: 'tristan', from: 'vis', to: 'secours', avoid: true, none: true, sets: ['plan_tristan'], label: 'De la tour au poste de secours', text: 'Il n’avait pas le choix : il devait repasser devant la caméra, sans son armure. À 21 h 42, elle a noté : « un homme en gambison, il boite » (A05). **Il s’est caché toute la soirée dans une boîte en fer, et c’est en enlevant la boîte qu’il est devenu invisible.**' }
    ] }
];

// ---------- Trajets : ceux du château, plus le second escalier ----------
const DANS_LE_MUR = [['cave', 'double', 1], ['double', 'vis', 1], ['double', 'chartrier', 2]]; // chronométrés par le laboratoire (C13)
function trajets(ids) {
  const E = [...TRAJETS.map((t) => [t.from, t.to, t.min]), ...DANS_LE_MUR]; const all = [...new Set(E.flatMap(([a, b]) => [a, b]))]; const d = Object.fromEntries(all.map((a) => [a, Object.fromEntries(all.map((b) => [b, a === b ? 0 : Infinity]))]));
  for (const [a, b, m] of E) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of all) for (const i of all) for (const j of all) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  return Object.fromEntries(ids.map((a) => [a, Object.fromEntries(ids.map((b) => [b, d[a][b]]))]));
}
const NOMS = { salle: 'Dans la grande salle', gardes: 'Dans la salle des gardes', cour: 'Dans la cour', vis: 'Dans la Vis, le grand escalier', double: 'Dans le second escalier', chartrier: 'Au chartrier', armurerie: 'À l’armurerie', cave: 'À la cave', regie: 'À la régie', forge: 'À la forge', voliere: 'À la volière', chapelle: 'À la chapelle', secours: 'Au poste de secours', rempart: 'Sur le chemin de ronde', roulotte: 'Dans la roulotte' };
const lieux = (ids) => ids.map((id) => ({ id, name: NOMS[id] }));

// ---------- Frise de la soirée ----------
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src = 'A06', act = 1) => ({ place, src, act });
const T4 = ['21:43', '21:51', '22:06', '22:31'];
// dit : lieu déclaré à l'adjudante (A06, « entre 21 h 30 et 22 h 15 »), pour les trois premiers créneaux.
const ligne = (vrais, preuves = [], dit = null) => Object.fromEntries(T4.map((s, i) => [s, { truth: vrais[i], proof: preuves[i] ? [].concat(preuves[i]) : [], claim: dit && i < 3 ? cl(dit) : null }]));
const F_LIEUX = ['chapelle', 'chartrier', 'cour', 'double', 'forge', 'gardes', 'regie', 'salle', 'secours', 'vis', 'voliere'];
export const frise = {
  act: 3, slots: T4, goal: ['aliette', 'come', 'tristan'],
  intro: 'Samedi 23 juin, de 21 h 43 à 22 h 31 : où était **vraiment** chacun ? Cette nuit-là, tout le monde jouait un rôle. Remettez chaque personne à sa place, et pas chaque costume.',
  people: [ALIETTE, ...NOMS7], places: lieux(F_LIEUX), travel: trajets(F_LIEUX),
  cells: {
    aliette: ligne(['cour', 'chartrier', 'chartrier', 'chartrier'], [
      pr('cour', 1, 'elle compte les lumières de la tour, avec les doigts de Violette (A08).'), pr('chartrier', 1, 'sa bougie s’éteint, et elle n’en a pas rallumé d’autre (A09).'),
      pr('chartrier', 1, 'elle est entrée dans la Vis à 21 h 46, et elle n’en est pas ressortie (A05).'), pr('chartrier', 1, 'on la trouve, au nord de la pièce (A01).')]),
    come: ligne(['double', 'chartrier', 'regie', 'regie'], [
      pr('double', 2, 'une lampe orange éclaire une archère du second escalier (B06, B04), et c’est la sienne.', ['z:photo', 'labo_gelatine']), pr('chartrier', 3, 'il a saigné en redescendant de là-haut, et la dague qui a tué était la sienne (C02, C03).'),
      pr('regie', 3, 'une main revient sur le pupitre, avec trois secondes de retard (C06).'), pr('regie', 3, 'il lance le dessert, de la main gauche (C06).')], 'regie'),
    sidonie: ligne(['gardes', 'gardes', 'gardes', 'voliere'], [
      pr('gardes', 2, 'le Chevalier vient de prendre sa place, et il est plus petit de seize centimètres (B09).'), pr('gardes', 2, 'le Chevalier lève le poing gauche, sous la caméra (B09).', ['z:armure', 'z:chevaliers', 'sidonie_poing']),
      pr('gardes', 2, 'sa chouette est posée sur le poing du Chevalier (B09, B12).'), null], 'voliere'),
    tristan: ligne(['gardes', 'secours', 'vis', 'gardes'], [
      pr('gardes', 1, 'un homme en gambison sort de la Vis en boitant, à 21 h 42 (A05).'), pr('secours', 2, 'il est allongé, avec une aiguille dans le dos (B10).'),
      pr('vis', 1, 'l’homme en gambison est rentré dans la Vis à 22 h 01, et il attend son tour (A05).'), pr('gardes', 2, 'depuis 22 h 14, le plumet du Chevalier est revenu à 1,98 m (B09).')], 'gardes'),
    amaury: ligne(['salle', 'salle', 'cour', 'chartrier'], [null, pr('salle', 2, 'son discours est enregistré, du premier au dernier mot (B11).'), pr('cour', 1, 'il est au téléphone avec l’entrepôt (A12).'), pr('chartrier', 1, 'il vient de trouver Aliette Sauvan (A01).')], 'salle'),
    edwige: ligne(['salle', 'salle', 'salle', 'chartrier'], [null, pr('salle', 3, 'elle est sur la photo d’un invité, derrière son hennin (C12).'), null, pr('chartrier', 1, 'elle est montée avec le châtelain (A01).')], 'salle'),
    brune: ligne(['forge', 'forge', 'forge', 'forge'], [null, pr('forge', 3, 'elle forge devant trente personnes et une caméra (C12).'), pr('forge', 3, 'sa démonstration dure jusqu’à 22 h 10 (C12).'), null], 'forge'),
    barnabe: ligne(['chapelle', 'chapelle', 'chapelle', 'chapelle'], [null, pr('chapelle', 2, 'il sonne la cloche, à la main, et cela s’entend dans tout le château (B11).'), null, null], 'chapelle')
  }
};

// ---------- Reconstitution avec les figurines ----------
const RS = ['21:36', '21:43', '21:51', '21:55', '22:06'];
const R_LIEUX = ['regie', 'salle', 'cave', 'double', 'chartrier', 'vis', 'gardes', 'cour'];
const etapes = (vrais, preuves) => Object.fromEntries(RS.map((s, i) => [s, { truth: vrais[i], proof: preuves[i] ? [].concat(preuves[i]) : [] }]));
export const reco = [
  { id: 'figurines', act: 3, title: 'Rejouer la soirée, avec les figurines', set: 'chateau-soiree',
    intro: 'Une guide, un régisseur, une fauconnière, et deux escaliers dans la même tour. Placez les trois figurines, heure par heure, puis jouez la scène : le dossier vous arrête dès que quelque chose est impossible.',
    cast: [{ id: 'aliette', name: 'Aliette Sauvan' }, { id: 'come', name: 'Côme Lagarde' }, { id: 'sidonie', name: 'Sidonie Maury' }], slots: RS, goal: ['aliette', 'come', 'sidonie'], places: lieux(R_LIEUX), travel: trajets(R_LIEUX),
    cells: {
      aliette: etapes(['cour', 'cour', 'chartrier', 'chartrier', 'chartrier'], [
        pr('cour', 1, 'elle est sortie de la tour à 21 h 02, et elle n’y est pas encore rentrée (A05).'), pr('cour', 1, 'elle compte les lumières sur ses doigts, et sur ceux de Violette (A08).'), pr('chartrier', 1, 'sa bougie s’éteint (A09).'),
        pr('chartrier', 1, 'elle est entrée à 21 h 46, et elle n’est pas ressortie (A05).'), pr('chartrier', 1, 'elle y est encore à 22 h 31 (A01).')]),
      come: etapes(['regie', 'double', 'chartrier', 'double', 'regie'], [
        pr('regie', 3, 'une main met le pupitre en automatique (C06).'), pr('double', 2, 'il y a une lampe à la marche 57 (B06, B04).', ['z:photo']), pr('chartrier', 3, 'la dague qu’il portait vient de tuer (C02, C03).'),
        pr('double', 2, 'il redescend, et il laisse du sang sur la corde (B02).'), pr('regie', 3, 'une main arrête l’automatique, trois secondes trop tard (C06).')]),
      sidonie: etapes(['cave', 'gardes', 'gardes', 'gardes', 'gardes'], [
        pr('cave', 3, 'elle avait rendez-vous à 21 h 30, à la cave : c’est écrit sur le papier plié de sa besace (preuve en 3D).', ['besace_mot']), pr('gardes', 2, 'le nouveau Chevalier est à son poste depuis 21 h 40 (B09).'), pr('gardes', 2, 'le Chevalier est seul, sous la caméra, le poing levé (B09).'),
        pr('gardes', 2, 'elle met un genou en terre, et elle prend une pâquerette (B09).'), pr('gardes', 2, 'la chouette est sur son poing (B09).')])
    } }
];

// ---------- Reconstitution avec les téléphones : le temps est vrai ----------
const W_LIEUX = ['regie', 'salle', 'cave', 'double', 'chartrier', 'vis', 'gardes', 'armurerie', 'secours', 'voliere'];
export const walk = [
  { id: 'soiree', act: 3, title: 'La soirée, au vrai rythme : 21 h 36 – 22 h 10', scale: 2.5, start: '21:36', end: '22:10', set: 'chateau-soiree',
    intro: 'Chacun prend un personnage, et le déplace en touchant la maquette. Une minute de ce soir-là dure deux secondes et demie. Les trajets prennent le temps qu’ils prennent. Les escaliers aussi, surtout le second : il n’y a pas de lumière.',
    cast: [{ id: 'come', name: 'Côme Lagarde' }, { id: 'tristan', name: 'Tristan Morvan' }, { id: 'sidonie', name: 'Sidonie Maury' }], places: lieux(W_LIEUX), travel: trajets(W_LIEUX), starts: { come: 'regie', tristan: 'gardes', sidonie: 'cave' },
    tests: [
      { id: 't_come', c: 'come', goal: true, sets: ['walk_come'], title: 'Côme Lagarde peut-il être dans le second escalier à 21 h 43, au chartrier à 21 h 51, et avoir la main sur le pupitre à 22 h 06 ?', need: [{ at: '21:43', place: 'double' }, { at: '21:51', place: 'chartrier' }, { at: '22:06', place: 'regie' }],
        okText: 'Possible. Il lui reste même neuf minutes : de quoi essuyer une lame, passer prendre une bande, et remettre son sourire. Il lui a seulement manqué trois secondes, sur un curseur.', koText: 'Pas dans cette scène. Quittez la régie tout de suite, entrez dans le second escalier avant 21 h 43, montez au chartrier, restez-y jusqu’à 21 h 51, et rentrez aussitôt à la régie.' },
      { id: 't_duc', c: 'come', goal: false, title: 'Côme Lagarde peut-il lancer lui-même l’entrée du Duc, à la régie, à 21 h 48, et être au chartrier à 21 h 51 ?', need: [{ at: '21:48', place: 'regie' }, { at: '21:51', place: 'chartrier' }],
        okText: 'Possible ?', koText: 'Impossible. Il faut six minutes. À 21 h 48, le Duc s’est donc levé dans une lumière que personne n’allumait.' },
      { id: 't_sidonie', c: 'sidonie', goal: false, title: 'Sidonie Maury peut-elle peser ses oiseaux à la volière à 21 h 50, et recevoir une pâquerette dans la salle des gardes à 21 h 53 ?', need: [{ at: '21:50', place: 'voliere' }, { at: '21:53', place: 'gardes' }],
        okText: 'Possible ?', koText: 'Impossible. De la volière à la salle des gardes, il faut quatre minutes, et davantage avec une armure. L’heure de l’ardoise n’est pas la bonne.' },
      { id: 't_tristan', c: 'tristan', goal: true, sets: ['walk_tristan'], title: 'Tristan Morvan peut-il quitter la salle des gardes après 21 h 42, être au poste de secours à 21 h 50, et revenir à 22 h 01 ?', need: [{ at: '21:42', place: 'gardes' }, { at: '21:50', place: 'secours' }, { at: '22:01', place: 'gardes' }],
        okText: 'Possible, même en boitant. Dix minutes allongé, et le voilà de retour. Il n’a pas eu le temps de monter où que ce soit, et il n’en avait pas les moyens.', koText: 'Pas dans cette scène. Restez dans la salle des gardes jusqu’à 21 h 42, allez au poste de secours, et revenez avant 22 h 01.' }
    ] }
];

// ---------- Le film de la nuit (épilogue) ----------
const P = (t, shot, tags, narr) => ({ t, shot, tags, narr });
const FILM = { amaury: 's1', sidonie: 's2', brune: 's3', tristan: 's4', come: 's5', edwige: 's6', barnabe: 's7' }; // noms des figurines dans les décors
const gensDe = (gens = {}) => Object.fromEntries(Object.entries(gens).map(([k, v]) => [FILM[k] || k, v]));
const dans = (set, { gens, ...act }, view, extra = {}) => ({ set, act: { gens: gensDe(gens), ...act }, view, ...extra });
const TOUR = { props: { vue: 'film', mur: false, lanternes: 12, ecrits: { marche: '', numero: '5' } } };
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête menée au château de Vireval. Les grelots sont de l’adjudante Quillard. La photo de 21 h 43 est de Lou Marchetti. Les marches ont été recomptées par Violette Perrin, sept ans. Berthe joue son propre rôle.',
  witnesses: [
    { id: 'forgeronne', flag: 'dagues_reunies', okText: 'Edwige Lenoir et Brune Chassagne ont ouvert un atelier ensemble. L’une vieillit, l’autre rajeunit. Sur la porte, il est écrit : « On ne vous dira pas laquelle. »', missText: 'Brune Chassagne et Edwige Lenoir se disent toujours « madame ». Chacune croit encore avoir été la seule à savoir. Un jour, l’une des deux laissera tomber une petite cuillère, et l’autre regardera dessous.' },
    { id: 'gardien', flag: 'mur_gardien', okText: 'Barnabé Rouget a accroché un portemanteau dans la petite pièce du pilier. Il y a deux patères : une pour lui, et une pour le Duc, les soirs où il pleut dans la chambre du Duc.', missText: 'Barnabé Rouget a plié son matelas avant l’aube, et il a balayé derrière lui. Amaury de Vireval l’a retrouvé sur la route, en novembre, avec sa casserole. Ils sont rentrés à pied. Ils ont parlé du froid.' }
  ],
  frames: [
    P('Un samedi de juin 2001', dans('passage', { gens: { petit: { k: 50, sens: 1, arm: [-20, 0, -96, 10] } }, lueur: 'bleue' }, { target: [-0.55, 7.75, 0.98], yaw: -72, pitch: 10, dist: 3.4 }), ['acc:pourquoi', 'hint:acte2'],
      'Un petit garçon tout gris de poussière monte dans le noir, une main sur le mur. « Quatre-vingt-deux. Quatre-vingt-trois. Quatre-vingt-quatre. » Dix minutes plus tard, trente enfants rient. La guide aussi. Il ne pleure pas. Il range le nombre quelque part, bien au fond, et il attend.'),
    P('Samedi 23 juin 2035, 18 h 05', dans('gardes', { gens: { come: { x: 2.3, z: -1.3, a: 62, arm: [-118, 0, -20, 0] } }, dagues: 12 }, { target: [2.6, 1.4, -0.85], yaw: -46, pitch: 6, dist: 3.4 }), ['acc:comment', 'hint:acte3', 'hint:lame'],
      'Douze gardes, douze dagues, douze pitons. Il prend la sienne sans regarder. Elle a un petit bouchon de cire au bout, comme un nez de clown. Il la trouve un peu légère. Il se dit que la forgeronne fait des progrès.'),
    P('21 h', dans('tour', { gens: { aliette: { ou: 'cour', a: 328, d: 5.4, arm: [-20, 0, -150, 10] }, violette: { ou: 'cour', a: 337, d: 5.2, arm: [0, 0, -140, 0] } }, allume: 12 }, { target: [2.2, 4.4, -1.6], yaw: 104, pitch: 3, dist: 17 }, TOUR), ['hint:bougie', 'hint:acte2'],
      'La cloche sonne neuf heures. Douze enfants allument douze lanternes, et la tour s’éclaire en tournant, comme un manège. En bas, Aliette Sauvan les compte. Puis elle compte aussi celles qui ne sont pas allumées. « Une sur deux », dit-elle. Violette lui prête sa main.'),
    P('21 h 39', dans('tour', { gens: { chevalier: { ou: 'vis', k: 11, arm: [0, 0, 0, 0] }, second: { ou: 'loge', arm: [-58, 0, -96, 8] } }, allume: 12, panneau: false }, { target: [0, 3.1, -0.8], yaw: 176, pitch: 8, dist: 6 }, TOUR), ['acc:complice', 'hint:compte', 'hint:chevaliers', 'hint:armure', 'frise:sidonie:21:43'],
      'Une petite pièce, deux heaumes, une tape sur l’épaule. Pas un mot : c’est la règle. Tristan Morvan pense : « Merci, Côme. » Dessous, Sidonie Maury pense : « Trente minutes. » Ils se sont regardés dans les yeux, à dix centimètres, et ils ne se sont pas vus.'),
    P('21 h 43', dans('tour', { gens: { come: { ou: 'double', k: 56, arm: [-70, 0, -10, 0] } }, allume: 12, treizieme: true }, { target: [0, 11, 0], yaw: 225, pitch: 6, dist: 22 }, TOUR), ['acc:ou', 'hint:photo', 'frise:come:21:43'],
      'Un homme souffle un peu, à la cinquante-septième marche. Il pose sa lampe sur le rebord d’une fenêtre où il n’est jamais venu personne. Il a mis un filtre orange, pour qu’elle ressemble aux autres. Sur le rempart, une photographe trouve cela très joli.'),
    P('21 h 45', dans('chateau-soiree', { gens: { aliette: { ou: 'cour', dx: -0.2, a: 300, arm: [-20, 0, -120, 0] }, violette: { ou: 'cour', dx: 0.25, a: 300, arm: [-90, 0, -90, 0] } }, nuit: true, treizieme: true }, { target: [-0.17, 0.04, 0.12], yaw: 24, pitch: 24, dist: 0.8 }), ['hint:compte', 'frise:aliette:21:43'],
      '« Dix, dit Aliette. Prête-moi trois doigts. » Onze, douze, treize. Elle regarde longtemps le dernier doigt. « Tiens. Il est là. » Elle rend la main à la petite fille, elle ramasse sa lanterne et sa robe, et elle part en courant. À soixante-sept ans, on court rarement vers un reproche.'),
    P('21 h 50', dans('chateau-soiree', { gens: { tristan: { ou: 'secours', couche: true }, coste: { ou: 'secours', dx: 0.3, a: 270, arm: [-70, 0, -70, 0] } }, nuit: true }, { target: [-0.4, 0.04, 0.36], yaw: 62, pitch: 36, dist: 0.8 }), ['hint:gambison', 'frise:tristan:21:51'],
      'Un grand gaillard, à plat ventre sous une tente, mord dans son bonnet. « Respirez », dit l’infirmière. Il est tombé de onze chevaux, il a traversé deux vitres, et il a peur d’une aiguille. Et puis, il a peur que quelqu’un l’apprenne.'),
    P('21 h 51', dans('tour', { gens: { aliette: { ou: 'haut', a: 262, d: 2.75, vers: 'come', arm: [-24, 6, -82, 4] }, come: { ou: 'haut', a: 300, d: 2.75, vers: 'aliette', arm: [-14, 0, -88, 0], dague: true } }, allume: 12, vitrine: true }, { target: [0, 14.7, -2.6], yaw: 172, pitch: 14, dist: 5 }, TOUR), ['acc:qui', 'acc:quand', 'hint:lame', 'hint:bougie', 'frise:aliette:21:51', 'frise:come:21:51'],
      '« Soixante-douze. » Elle lève les yeux. Il est là, devant la vitrine ouverte. Il lève la dague de son costume, pour qu’elle recule. Elle reconnaît la lame. Elle seule pouvait la reconnaître. « Donne, Côme. Donne, tu vas te couper. » Il entend une classe entière qui rit. En bas, le Duc dit : « … sous ce toit », et la lune s’allume.'),
    P('21 h 55', dans('gardes', { gens: { chevalier: { x: -0.55, z: -1.15, a: -16, genou: true, petit: true, poing: true }, violette: { x: -1.12, z: -0.5, a: 142, arm: [-34, 0, -52, 0], fleur: true } }, chouette: 'poutre' }, { target: [-0.6, 1.25, -0.9], yaw: 22, pitch: 3, dist: 4 }), ['hint:chevaliers', 'hint:gambison', 'hint:armure', 'frise:sidonie:21:51'],
      'Une petite fille en bottes tend une pâquerette à un chevalier. Il met un genou en terre, d’un seul coup, comme elle. « Il est gentil, dira-t-elle. Il sent la plume. » Tout en haut de la même tour, une lanterne finit de s’éteindre. Ni l’un ni l’autre ne le sait.'),
    P('22 h 06', dans('chateau-soiree', { gens: { come: { ou: 'regie', a: 90, arm: [-60, 0, 0, 0] }, amaury: { ou: 'cour', a: 200, arm: [0, 0, -140, 20] } }, nuit: true, salle: 'rouge' }, { target: [0.46, 0.12, -0.03], yaw: 28, pitch: 34, dist: 0.95 }), ['hint:regie', 'frise:come:22:06'],
      'La danse est finie, et la lumière ne le sait pas encore. Une seconde, deux secondes, trois secondes. Enfin, elle change. Derrière un rideau, un homme hors d’haleine a posé la main gauche sur le curseur. La droite est dans sa poche. Dans la salle, on applaudit l’éclairage.'),
    P('23 h 10', dans('gardes', { gens: { come: { x: 2.3, z: -1.2, a: 62, arm: [-110, 0, 0, 0] }, tristan: { x: 1.15, z: -1.85, a: -10 } }, dagues: 12 }, { target: [1.75, 1.35, -1], yaw: -30, pitch: 7, dist: 4.3 }), ['acc:mise', 'hint:acte3', 'hint:regie'],
      'Il a tout essuyé. Il a remis le petit nez de cire, en appuyant bien, avec sa bague. Il raccroche la dague au piton 7, il signe le cahier, et il dit merci. C’est un garçon qui rend toujours ce qu’il emprunte. Dans la chaussette, sous son bras, il y a une copie.'),
    P('Dimanche, 5 h 12', dans('roulotte', { gens: { come: { x: 0.35, z: -0.15, a: 180, arm: [-60, 0, -130, 20] } }, balance: '410' }, { target: [0.25, 1.1, -0.4], yaw: -38, pitch: 20, dist: 2.6 }), ['acc:pourquoi', 'hint:avances', 'search:roulotte'],
      'Il la pose sur la balance. Quatre cent dix grammes. Il l’enlève, il la repose. Quatre cent dix. Au téléphone, une voix lui dit combien pèse la vraie. Alors il se souvient d’une dague un peu légère. Il regarde par la petite fenêtre, vers la salle des gardes. Et il s’assied.'),
    P('7 h', dans('chateau-soiree', { gens: { quillard: { ou: 'pont', dx: -0.2, a: 20, arm: [-60, 0, -60, 0] }, come: { ou: 'cour', dx: 0.3, a: 0 }, violette: { ou: 'gardes', a: 0 } }, matin: true, pont: true }, { target: [-0.22, 0.04, 0.6], yaw: 26, pitch: 24, dist: 1.5 }), ['chrono', 'witness:forgeronne', 'witness:gardien'],
      'Le pont descend, avec un bruit de vieux géant qui s’étire. De l’autre côté, il y a une commandante sur une chaise pliante, et une voiture grise qui ne démarrera pas. Cent soixante personnes traversent, en baskets. Une petite fille reste sur la première marche de la tour. Elle recompte.')
  ]
};

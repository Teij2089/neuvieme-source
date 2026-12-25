// Un quart de tour — ce qui se regarde et ce qui se rejoue : scènes en 3D, retour à 21 h 40, plan en relief à quatre étages,
// frise, reconstitution avec les figurines, reconstitution avec les téléphones, film de la nuit.
// Les points d'observation portent le nom des points d'ancrage des décors (dossier decor/). Chiffré acte par acte.
import { travel as TRAJETS } from './base.mjs';
import { AXE, PHOTO } from '../decor/alcyon.js';

const h = (id, zone, label, text, extra = {}) => ({ id, zone, label, text, ...extra });

// ---------- Scènes ----------
export const scenes = [
  { id: 'coursive', act: 1, place: 'coursive', title: 'La face nord', set: 'coursive', props: { when: 'jour' }, hot: [
    h('corps', 'Tout en bas', 'Un contour à la craie grasse', 'Le gendarme Prigent a dessiné le contour d’Abel Kermarec à la craie grasse : sur du métal mouillé, le ruban ne colle pas. Levez les yeux, tout droit. Juste au-dessus, il y a la coursive. **La lisse jaune du pont principal, elle, avance de deux mètres de plus. De là-haut, on tombe dans l’eau.**', { sets: ['corps_aplomb'] }),
    h('entaille', 'Au bord du pont inférieur', 'Une entaille toute neuve', 'Profonde comme un doigt, et si fraîche qu’elle brille. Quelque chose de lourd est tombé ici, de très haut, sur un coin, et a rebondi dans la mer. Un homme ne fait pas cela. **Il n’est donc pas tombé tout seul.**', { sets: ['entaille_vue'] }),
    h('casque', 'Sur la lisse jaune', 'Un casque jaune', 'Il pend par sa sangle, du côté de la mer, la lampe éteinte. Un casque jaune, sur une lisse jaune : de près, il a l’air de s’être trompé d’étage. **Il est maintenant dans vos scellés : prenez-le en main (écran « Preuves en 3D »).**', { item: 'casque' }),
    h('sel', 'Autour du casque', 'Une croûte de sel', 'Elle garde tout ce qui la touche, comme du sucre. Pas un doigt, pas une paume. Juste, à côté de la sangle, **une griffure, fine comme un trait de crayon**. Ce n’est pas une main qui a fait cela. C’est du métal.', { near: 14, sets: ['sel_griffe'] }),
    h('borne1', 'Au pied de l’escalier A', 'La borne 1', 'Une boîte grise, un voyant vert, une phrase : « Bonne ronde, Abel. » Devant elle, la peinture du palier est usée en deux endroits. D’un côté, vers la face nord, c’est un pas qui traîne. **De l’autre, vers la face ouest, c’est quelqu’un qui part en courant.**', { sets: ['borne_deux'] }),
    h('manometres', 'Le long de la coursive', 'Douze manomètres', 'Douze cadrans, un par tuyau. Sous chacun, à la craie, Abel Kermarec notait un chiffre, et souvent un mot : « 4 bars. Bonsoir. » « 4 bars. Tu as bonne mine. » **Jeudi soir, les douze sont remplis.** Le dernier est juste avant la plaque 13.', { sets: ['manometres_lus'] }),
    h('crochet', 'Après le dernier manomètre', 'Un crochet vert', 'Un simple crochet, peint en vert, à hauteur de tête. Derrière, sur le métal, une trace ronde et brillante, de la taille d’un casque. **Il l’accrochait là tous les soirs, avant de jouer.** Ce matin, le crochet est vide.', { sets: ['crochet_vu'] }),
    h('ronds', 'Au milieu de la coursive', 'Des ronds qui brillent', 'Comptez les plaques, depuis la borne 1. Sur la 13, il y a un rond poli, grand comme une semelle. Sur la 15 aussi. C’est là qu’il tapait du pied. **Mais il jouait trois notes.** Cherchez le troisième rond. … Vous pouvez chercher longtemps.', { sets: ['rond_manquant'] }),
    h('doigts', 'Au ras du plancher, sous la rambarde', 'Quatre traits', 'Sur la poutre qui porte les plaques, la peinture verte est arrachée en quatre endroits, bien droits, larges comme des doigts. **Quelqu’un s’est accroché ici, par-dessous, une toute petite seconde.** Le docteur Malzac a quatre entailles qui cherchaient une arête.', { sets: ['doigts_poutre'] }),
    h('tabouret', 'À l’autre bout, près de la borne 2', 'Un tabouret', 'Une couverture pliée en quatre, un thermos, et deux gobelets. C’est ici qu’il s’asseyait, à la fin. **Deux gobelets, pour un homme qui fait sa ronde tout seul.** Ils sont dans vos scellés.', { item: 'thermos', sets: ['deux_gobelets'] }),
    h('hublots', 'Au-dessus de la coursive', 'Huit hublots', 'Les cabines. Ils dorment juste au-dessus : c’est pour eux qu’il jouait. Collez la joue à la vitre, regardez en bas : on voit l’écume, **et on ne voit pas la coursive. Elle est exactement sous leurs pieds.** Sept hublots sont allumés. Le huitième est noir.', { sets: ['hublots_aveugles'] }),
    h('capteur', 'Sur le pied nord-ouest', 'Le capteur n° 3', 'Une boîte grande comme un paquet de biscuits, collée au métal. Elle n’a ni yeux, ni oreilles. **Elle sent.** Vous marchez, elle le note. Vous éternuez, elle le note. Sur le couvercle, au feutre : « Attention, temps universel. Ne pas se fâcher. »', { sets: ['capteur_lu'] }),
    h('bulot', 'Au bout d’un câble', 'Bulot', 'Un robot sous-marin, jaune et rond, avec deux gros yeux et une pince. Le vent le fait tourner : il a l’air de chercher quelqu’un. **Le grutier a demandé la permission de l’envoyer au fond, « au cas où quelque chose serait tombé avec Abel ».** Il descend à 5 h.')
  ] },
  { id: 'dessous', act: 2, place: 'inferieur', title: 'Sous la coursive', set: 'dessous', dark: true,
    props: { numeros: ['12', '13', '14', '15', '16', '151', '18', '19', '20'], date: '14 oct.', carnet: 'Ronde de nuit', mots: ['Célian est passé par là.', 'On t’a entendu, petit.'] },
    intro: 'Pour lire une peinture usée, il faut une lumière de côté : le gendarme a fait couper les lampes de la coursive, et il vous a laissé une torche. Levez-la.', hot: [
      h('numero', 'Entre le 16 et le 18', 'Un numéro de trop', 'Au pochoir, à moitié mangés par le sel : 15, 16… puis un numéro tout propre, qui n’a rien à faire là. **151.** Puis 18. Personne ne l’avait vu : pour le lire, il faut être couché sur le dos, ou tombé.', { sets: ['numero_lu'] }),
      h('attaches', 'Quatre points qui brillent', 'Des attaches neuves', 'Sous les autres plaques, les attaches sont brunes et poilues de rouille. Ici, il y en a quatre toutes neuves : on pourrait se coiffer dedans. **Un trou a été bouché, cette nuit, avec des attaches livrées mercredi.**', { sets: ['attaches_neuves'] }),
      h('envers', 'Côté mer, la troisième', 'Une attache à l’envers', 'La première, la deuxième et la quatrième sont dans le bon sens. La troisième a sa flèche qui montre la mer, et on l’a serrée quand même. **Ou bien celui qui a fait cela n’y connaissait rien, ou bien il n’y voyait rien.** Le gendarme l’a dévissée pour vous. Il l’a remplacée par une corde, et par une prière.', { item: 'attache', sets: ['attache_envers'] }),
      h('goutte', 'Dessous, le long du bord', 'Deux gouttes, pas trois', 'Célian Ferracci a repeint la rambarde au-dessus des plaques 16, 17 et 18. Sous la 16, une goutte verte a traversé les barreaux. Sous la 18 aussi. **Sous celle du milieu, rien.** Elle n’était pas encore là quand il peignait.', { sets: ['goutte_absente'] }),
      h('fil', 'Pris dans un boulon', 'Un fil orange', 'Long comme un doigt, il danse dans votre lampe. À bord, les rondiers sont en jaune, les peintres sont en vert, surtout les coudes, et le robot est jaune aussi. **Qui porte de l’orange, ici ?** Il est dans vos scellés.', { item: 'fil' }),
      h('quinze', 'Deux plaques plus loin', 'Sous la plaque 15', 'Sous celle-ci aussi, il y a deux paires de marques : les vieilles, et deux autres, plus claires, **vieilles de quelques semaines**. Cette plaque-là a déjà reposé une fois de travers. Elle ne l’a dit à personne.', { sets: ['marques_quinze'] }),
      h('lampe', 'Une lampe plus blanche que les autres', 'Une ampoule neuve', 'Dans le couvercle, on a noté la date du changement : « 14 oct. » Les chiffres montent, se croisent, et sortent du cadre. **On dirait que celui qui les a écrits avait les yeux fermés.**', { sets: ['lampe_octobre'] }),
      h('boite', 'Sous la plaque 12', 'Une petite boîte', 'En fer, avec un aimant, collée à l’endroit exact où la main arrive quand on s’accroupit. Dedans, au sec, un carnet : « Ronde de nuit. » **Il l’écrivait ici, et il le remettait ici.** Il est dans vos scellés.', { item: 'carnet' }),
      h('graffiti', 'Un peu plus loin, à la peinture verte', 'Une phrase à l’envers', '« Célian est passé par là. » C’est peint sous la plaque 19, en vert, avec un bras très long. Et dessous, à la craie, d’une autre écriture : « **On t’a entendu, petit.** »')
    ] },
  { id: 'grive', act: 2, place: 'grue', title: 'Refaire la photo de la grive', set: 'plateforme', props: { vue: 'grue', nord: false }, mode: 'cadrage',
    intro: 'Mirko Lazarevic dit qu’il était « dans sa cabine ». Cette photo dit autre chose. Tournez autour de l’Alcyon, montez, approchez-vous, jusqu’à ce que les deux images se superposent. Puis déclenchez.',
    frame: { img: 'photo-grive', alt: 'La photo envoyée par Mirko Lazarevic à sa fille : une grive sur un bonnet vert et, derrière elle, la plateforme vue d’en haut.', title: '« Elle a mangé trois miettes. Dors, ma puce. Papa. » — 22 h 55', away: 'Pas d’ici. Tournez encore autour de la plateforme.', done: 'Regardez encore, derrière la grive : toute l’Alcyon est allumée, sauf une rangée de lampes, côté nord. À cette minute, quelqu’un travaillait là.' },
    hot: [h('angle', 'Le bon angle', 'C’est ici.', 'La passerelle, l’hélisurface, la rangée noire de la coursive : tout se superpose. **Vous êtes à cinquante-deux mètres, dans la cabine de la grue, là où personne n’a le droit de monter.** Il y fait vingt-quatre degrés. Pour un alibi, on y est très bien.', { sets: ['angle_trouve'] })] },
  { id: 'atelier', act: 3, place: 'atelier', title: 'L’atelier de bord', set: 'atelier-bord', timed: 300, retimed: 180,
    props: { numeros: ['149', '150', '152', '153'], calendrier: ['2 000 !', '21 h 50 – 22 h 10', 'infirmerie'], dos: ['Cinq ans que', 'tu dors.', 'De rien. A.'] },
    intro: 'Le groupe électrogène vient de tousser. Blaise Deswarte est descendu l’écouter. (La cheffe a débranché un fil. Elle ne vous l’a pas dit. Elle a seulement regardé le gendarme Prigent, puis la porte.)',
    closed: 'Des pas, sur le métal. Il remonte. Il sifflote trois notes, et il s’arrête à la deuxième.', hot: [
      h('tapis', 'Au milieu de la pièce', 'Un tapis tout neuf', 'Il est en caoutchouc, et il sent encore le magasin. Vous le soulevez. Dessous, il y a un trou, d’un mètre sur un mètre, et au fond du trou, des tuyaux. **Il manque une plaque au plancher, entre la 150 et la 152.**', { sets: ['trou_tapis'] }),
      h('perche', 'Au râtelier', 'Trois perches', 'Un clou pour chacune, et une étiquette. Les deux premières ont le crochet en haut. La troisième est pendue à l’envers, comme par quelqu’un de pressé. **Au bout du crochet, il y a un peu de jaune.** Elle est dans vos scellés.', { item: 'perche' }),
      h('cle', 'Le panneau des outils', 'Une clé qui brille', 'Chaque outil a son ombre, peinte sur le mur. Tout est à sa place, tout est gras, tout est noir. Sauf une clé plate, propre comme une cuillère. **Quand on ne nettoie qu’un seul outil, on le montre du doigt.**', { sets: ['cle_essuyee'] }),
      h('tableau', 'Au mur', 'Vingt-quatre boutons', 'Vingt-quatre boutons, vingt-quatre couches de poussière. Un seul est luisant, usé par un doigt. L’étiquette est effacée depuis des années. **Celui qui coupe la coursive n’a pas besoin de lire.**', { sets: ['disjoncteur_propre'] }),
      h('photo', 'Au-dessus de l’établi', 'Deux hommes', 'Ils se tiennent par le cou, devant un gâteau. Le premier a une barbe blanche. Le second a une casquette, et il rit tellement qu’il est flou. Au dos : « **Cinq ans que tu dors. De rien. A.** » La punaise est neuve. On l’a décrochée, cette nuit, et on l’a remise.', { sets: ['photo_duo'] }),
      h('calendrier', 'À côté de la porte', 'Un calendrier', 'Un trait par jour, depuis le 1er janvier. Le 8 décembre est entouré en rouge : « 2 000 ! » Dans la même case, il y avait autre chose, tout petit, que l’on a gratté avec l’ongle. De côté, on lit encore : « **21 h 50 – 22 h 10, infirmerie** ».', { sets: ['calendrier_vu'] }),
      h('torche', 'Sur la tablette, près de la porte', 'Une lampe frontale', 'Vous l’allumez : elle éclaire très bien. Elle est posée là, bien en vue, sur la tablette où l’on prend ses affaires avant de sortir. **Celui qui est allé travailler dans le noir est passé devant, et il l’a laissée.**', { sets: ['torche_eteinte'] }),
      h('chaussures', 'Sous l’établi', 'Des chaussures d’intérieur', 'Pointure 44, semelles fines, faites pour ne pas sortir. **Dans les rainures, il y a du sel, jusqu’au talon.** Devant les cabines, au même moment, une paire de bottes brille comme au premier jour. Il avait pensé aux bottes.', { sets: ['chaussures_sel'] }),
      h('talon', 'Par terre, devant l’étau', 'Un coup de talon', 'Sous l’étau, il y a toujours un peu de limaille. Au milieu, une semelle, une seule, bien à plat. Tout autour, la poudre a sauté en rond, comme l’eau autour d’une pierre. **Quelqu’un était debout ici, il écoutait, et il a tapé du pied. Une fois.**', { sets: ['talon_vu'] })
    ] }
];

// ---------- La coursive telle qu'elle était à 21 h 40 ----------
export const ar = [
  { id: 'soir', act: 2, title: 'La coursive, à 21 h 40', set: 'coursive', at: 'Jeudi, 21 h 40', atShort: 'Jeudi, 21 h 40',
    cam: { target: [2.3, 23.5, -2.1], yaw: 14, pitch: 25, fit: [4.7, 4.2], fov: 32, pitchR: [-24, 78], zoomR: [0.2, 2.2], pan: [9, 3, 4] },
    intro: 'Le laboratoire est parti d’une photo envoyée par Célian Ferracci à son frère, tellement il était fier de sa rambarde. D’un côté du rideau, la coursive de maintenant. De l’autre, la même, jeudi, **douze minutes avant qu’on l’éteigne**. Cherchez ce qui a changé.',
    hot: [
      h('plaque', 'Sous le pot', 'La plaque du milieu', 'Jeudi, à 21 h 40, elle est brune de rouille, comme ses voisines, avec un rond poli au milieu. Maintenant, elle est grise et propre. **Ce n’est pas la même.**', { key: true, sets: ['ar_plaque'] }),
      h('pot', 'En plein milieu', 'Un pot de peinture', 'Quinze kilos, posés en plein milieu, et Célian Ferracci à côté. Elle ne bouge pas. **À 21 h 40, elle tient. Une heure plus tard, elle ne tient plus.** On l’a donc touchée entre les deux.', { key: true, sets: ['ar_pot'] }),
      h('attaches', 'Sur les bords de la plaque', 'Quatre attaches', 'Rouillées, fatiguées, mais bien à leur place. Maintenant, elles brillent comme des dents de lait. **Personne, à bord, ne dit les avoir changées.**', { key: true, sets: ['ar_attaches'] }),
      h('rambarde', 'La rambarde', 'Une peinture sans défaut', 'Elle est lisse, elle est verte, elle n’a pas une marque. Maintenant, il y a une longue rayure, d’un seul trait. **Quelque chose a glissé là, sans jamais lâcher.**', { key: true, sets: ['ar_rayure'] }),
      h('poutre', 'Au ras du plancher', 'La poutre', 'Elle est verte, intacte, elle coule encore un peu. Maintenant, il y a quatre traits dedans. **Quatre doigts.**', { key: true, sets: ['ar_poutre'] }),
      h('gouttes', 'Le long du bord', 'Trois gouttes', 'Une sur la 16, une sur celle du milieu, une sur la 18 : il est très appliqué, mais il en met partout. **Maintenant, il n’y en a plus que deux.**', { key: true, sets: ['ar_gouttes'] }),
      h('lampes', 'Au-dessus', 'Les lampes', 'Allumées, bien jaunes. Dans douze minutes, quelqu’un les éteindra toutes ensemble.', { sets: ['ar_lampes'] })
    ] }
];

// ---------- Plan en relief : quatre étages, le nord en haut ----------
const NOMS7 = [['hermance', 'Hermance Ryckewaert'], ['blaise', 'Blaise Deswarte'], ['oumou', 'Oumou Cissé'], ['mirko', 'Mirko Lazarevic'], ['dagny', 'Dagny Haugen'], ['katell', 'Katell Abalain'], ['celian', 'Célian Ferracci']].map(([id, name]) => ({ id, name }));
const ABEL = { id: 'abel', name: 'Abel Kermarec (la victime)' };
const R = (floor, id, name, short, x, y, w, hh, extra = {}) => ({ id, floor, name, short, x, y, w, h: hh, ...extra });
const D = (floor, id, a, b, x, y, label, extra = {}) => ({ id, floor, a, b, x, y, who: 'all', label, ...extra });
const DEDANS = { mat: 'paint', color: '#b9a27c', wall: '#d9d2c0' }; const DEHORS = { out: true, mat: 'paint', color: '#9fb0b6' }; const VERT = { out: true, mat: 'paint', color: '#86ab93' };
export const plan3d = [
  { id: 'alcyon', act: 3, title: 'L’Alcyon, étage par étage', w: 600, h: 420,
    intro: 'Quatre étages, deux escaliers, et une seule porte qui note ses ouvertures : la porte nord, celle qui donne sur la lisse jaune (C10). Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, et s’il laisse une trace.',
    labels: { legend: 'une porte qui note ses ouvertures', avoid: 'sans ouvrir la porte nord', avoidShort: 'sans la porte nord', unseen: 'sans laisser de trace', hub: 'Qui pouvait aller où, et par quelle porte ? Quatre étages, deux escaliers' },
    floors: [{ id: 'bas', name: 'Pont inférieur (12 m)' }, { id: 'coursive', name: 'La coursive (23 m)' }, { id: 'pont', name: 'Pont principal (31 m)' }, { id: 'haut', name: 'Là-haut (38 m et plus)' }],
    rooms: [
      R('bas', 'inferieur', 'Le pont inférieur', 'Pont inférieur', 40, 30, 520, 96, DEHORS),
      R('coursive', 'nord', 'La coursive nord', 'Coursive nord', 40, 30, 520, 40, { ...VERT, blind: true }),
      R('coursive', 'est', 'La coursive est', 'Est', 520, 80, 40, 260, VERT),
      R('coursive', 'borne3', 'La borne 3', 'Borne 3', 480, 350, 80, 40, VERT),
      R('coursive', 'sud', 'La coursive sud', 'Coursive sud', 40, 350, 430, 40, VERT),
      R('coursive', 'ouest', 'La coursive ouest', 'Ouest', 40, 80, 40, 260, VERT),
      R('pont', 'pont', 'Le pont nord', 'Pont nord', 40, 30, 520, 56, { ...DEHORS, color: '#c9b45e' }),
      R('pont', 'escalier', 'L’escalier A', 'Esc. A', 40, 96, 60, 70, { ...DEDANS, color: '#a79a86' }),
      R('pont', 'cabines', 'Les cabines', 'Cabines', 110, 96, 186, 70, DEDANS),
      R('pont', 'sas', 'Le couloir de la porte nord', 'Sas', 306, 96, 40, 70, { ...DEDANS, color: '#a79a86' }),
      R('pont', 'infirmerie', 'L’infirmerie', 'Infirmerie', 356, 96, 120, 70, DEDANS),
      R('pont', 'atelier', 'L’atelier de bord', 'Atelier', 40, 176, 130, 110, { ...DEDANS, color: '#cf9d5a' }),
      R('pont', 'refectoire', 'Le réfectoire', 'Réfectoire', 180, 176, 220, 110, DEDANS),
      R('pont', 'machines', 'La salle des machines', 'Machines', 410, 176, 150, 110, { ...DEDANS, color: '#a79a86' }),
      R('pont', 'forage', 'Le module de forage', 'Forage', 230, 296, 230, 94, { ...DEDANS, color: '#a79a86' }),
      R('pont', 'escalierb', 'L’escalier B', 'Esc. B', 470, 296, 90, 44, { ...DEDANS, color: '#a79a86' }),
      R('haut', 'passerelle', 'La passerelle', 'Passerelle', 200, 196, 190, 110, DEDANS),
      R('haut', 'helisurface', 'L’hélisurface', 'Hélisurface', 406, 40, 150, 150, DEHORS),
      R('haut', 'grue', 'La cabine de la grue', 'Grue', 40, 34, 110, 60, { ...DEDANS, color: '#c8683f' })
    ],
    doors: [
      D('pont', 'p_nord', 'sas', 'pont', 326, 91, 'La porte nord', { kind: 'entree', cam: true, note: 'elle note chacune de ses ouvertures (C10)' }),
      D('pont', 'p_sas', 'refectoire', 'sas', 326, 171, 'Le couloir'),
      D('pont', 'p_cab', 'refectoire', 'cabines', 240, 171, 'Porte des cabines'),
      D('pont', 'p_inf', 'refectoire', 'infirmerie', 382, 171, 'Porte de l’infirmerie'),
      D('pont', 'p_ate', 'refectoire', 'atelier', 175, 232, 'Porte de l’atelier'),
      D('pont', 'p_mac', 'refectoire', 'machines', 405, 232, 'Porte des machines', { note: 'zone interdite, mais elle ne ferme pas' }),
      D('pont', 'p_esca', 'atelier', 'escalier', 70, 171, 'L’escalier A, porte intérieure', { note: 'l’armoire aux harnais est sur le palier' }),
      D('pont', 'p_escb', 'machines', 'escalierb', 515, 291, 'L’escalier B, porte intérieure'),
      D('pont', 'p_for', 'machines', 'forage', 435, 291, 'Porte du forage', { kind: 'cle', who: ['hermance'], shut: true, note: 'fermée à clé pendant la tempête' }),
      D('pont', 'a_cour', 'escalier', 'nord', 70, 83, 'L’escalier A, jusqu’à la coursive'),
      D('pont', 'a_bas', 'escalier', 'inferieur', 92, 111, 'L’escalier A, jusqu’en bas'),
      D('pont', 'b_cour', 'escalierb', 'borne3', 520, 345, 'L’escalier B, jusqu’à la coursive'),
      D('coursive', 'c_no', 'nord', 'ouest', 60, 75, 'Le coin de la borne 1'),
      D('coursive', 'c_ne', 'nord', 'est', 540, 75, 'Le coin de la borne 2'),
      D('coursive', 'c_se', 'est', 'borne3', 540, 345, 'Le coin de la borne 3'),
      D('coursive', 'c_s', 'sud', 'borne3', 475, 370, 'Le long du côté sud'),
      D('coursive', 'c_so', 'ouest', 'sud', 60, 345, 'Le coin de la borne 4'),
      D('haut', 'h_pas', 'refectoire', 'passerelle', 300, 236, 'L’escalier de la passerelle'),
      D('haut', 'h_hel', 'passerelle', 'helisurface', 396, 192, 'L’échelle de l’hélisurface', { shut: true, note: 'fermée depuis 2 h' }),
      D('haut', 'h_gru', 'pont', 'grue', 95, 60, 'L’échelle de la grue', { kind: 'secours', note: 'soixante-dix barreaux, interdite au-dessus de 45 nœuds' })
    ],
    cams: [{ floor: 'pont', x: 326, y: 91, a: -90, fov: 130, r: 44 }],
    people: [...NOMS7, ABEL],
    finds: [
      { id: 'blaise_coursive', who: 'blaise', from: 'atelier', to: 'nord', avoid: true, sets: ['plan_blaise'], label: 'De l’atelier à la coursive nord, sans laisser de trace', text: 'Un étage, par l’escalier A, à l’intérieur. Aucune porte ne note rien, aucune fenêtre ne regarde. **L’armoire aux harnais est juste sur le chemin.**' },
      { id: 'abel_pont', who: 'abel', from: 'nord', to: 'pont', avoid: true, none: true, sets: ['plan_casque'], label: 'Abel Kermarec n’est pas monté à la lisse jaune', text: 'Pour aller de la coursive à la lisse, il faut ouvrir la porte nord, et elle le note. Entre 21 h 29 et 23 h 12, elle n’a pas bougé (C10). **À 23 h 12, Abel Kermarec était en bas depuis vingt-cinq minutes. Son casque a fait le chemin sans lui.**' },
      { id: 'mirko_nord', who: 'mirko', from: 'grue', to: 'nord', avoid: true, none: true, sets: ['plan_mirko'], label: 'Mirko Lazarevic ne pouvait pas descendre sans que cela se sache', text: 'Pour quitter la grue, il faut repasser par la porte nord. Elle l’a noté deux fois : à 21 h 28, pour monter, et à 23 h 27, pour descendre. **Entre les deux, il était là-haut, avec soixante grammes de compagnie.**' },
      { id: 'celian_atelier', who: 'celian', from: 'borne3', to: 'atelier', avoid: true, sets: ['plan_celian'], label: 'De la borne 3 à l’atelier', text: 'Le chemin existe, par l’escalier B et les machines, ou par le tour de la coursive. Il faut cinq minutes, en courant (C12). À 22 h 52, on éteint depuis l’atelier ; à 22 h 53, il badge la borne 3. **Il avait une minute.**' }
    ] }
];

// ---------- Trajets : ceux du bord, par gros temps ----------
function trajets(ids) {
  const E = TRAJETS.map((t) => [t.from, t.to, t.min]); const all = [...new Set(E.flatMap(([a, b]) => [a, b]))]; const d = Object.fromEntries(all.map((a) => [a, Object.fromEntries(all.map((b) => [b, a === b ? 0 : Infinity]))]));
  for (const [a, b, m] of E) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of all) for (const i of all) for (const j of all) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  return Object.fromEntries(ids.map((a) => [a, Object.fromEntries(ids.map((b) => [b, d[a][b]]))]));
}
const NOMS = { refectoire: 'Au réfectoire', cabines: 'Aux cabines', infirmerie: 'À l’infirmerie', passerelle: 'À la passerelle', atelier: 'Dans l’atelier de bord', pont: 'Sur le pont nord', coursive: 'Sur la coursive nord', borne3: 'Côté sud, vers la borne 3', inferieur: 'Sur le pont inférieur', grue: 'Dans la grue', machines: 'Aux machines' };
const lieux = (ids) => ids.map((id) => ({ id, name: NOMS[id] }));

// ---------- Frise de la soirée ----------
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src = 'A06', act = 1) => ({ place, src, act });
const S = ['21:52', '22:47', '22:52', '23:12'];
// dit : lieu déclaré au gendarme (A06, « de 22 h 30 à 23 h 30 »), créneau par créneau.
const ligne = (vrais, preuves = [], dit = []) => Object.fromEntries(S.map((s, i) => [s, { truth: vrais[i], proof: preuves[i] ? [].concat(preuves[i]) : [], claim: dit[i] ? cl(dit[i]) : null }]));
const apres = (place) => [null, place, place, place];
const F_LIEUX = ['atelier', 'cabines', 'coursive', 'borne3', 'grue', 'infirmerie', 'inferieur', 'machines', 'passerelle', 'pont', 'refectoire'];
const NOIR = ['z:noir', 'adn_blaise', 'blaise_aveu'];
export const frise = {
  act: 3, slots: S, goal: ['abel', 'blaise', 'celian'],
  intro: 'Jeudi 8 décembre, de 21 h 52 à 23 h 12 : où était **vraiment** chacun ? À bord, on s’arrange, et on ne l’écrit pas. Vous, écrivez-le.',
  people: [ABEL, ...NOMS7], places: lieux(F_LIEUX), travel: trajets(F_LIEUX),
  cells: {
    abel: ligne(['infirmerie', 'coursive', 'inferieur', 'inferieur'], [
      pr('infirmerie', 2, 'tous les soirs, de 21 h 50 à 22 h 10, on lui soigne le genou (B10).'), pr('coursive', 1, 'il joue le do, il joue le mi, et il pose le pied sur le sol (A09, A13).'),
      pr('inferieur', 2, 'il est déjà tombé, et la mort a été immédiate (A09, B02).'), pr('inferieur', 1, 'c’est là qu’on l’a trouvé (A01).')]),
    blaise: ligne(['atelier', 'atelier', 'atelier', 'pont'], [
      pr('atelier', 3, 'quelqu’un éteint la coursive depuis l’atelier (B09), et une seule personne, à bord, a besoin du noir pour sortir (B14, C08).', NOIR),
      pr('atelier', 3, 'une minute après la chute, quelqu’un tape du pied sur ce plancher : la limaille en a gardé la trace.', ['talon_vu', 'blaise_troisieme']),
      pr('atelier', 3, 'quelqu’un éteint depuis l’atelier (B09), et les six autres étaient ailleurs (C12).'),
      [pr('pont', 3, 'la porte nord s’ouvre (C10), et cinq minutes plus tard, il arrive au réfectoire, le bras blanc de sel.', ['katell_sel']), pr('pont', 3, 'la porte nord s’ouvre (C10), et le casque est accroché de loin, à la perche, par quelqu’un qui craint le bord (C08).')]
    ], apres('cabines')),
    celian: ligne(['cabines', 'borne3', 'borne3', 'coursive'], [
      pr('cabines', 1, 'à dix heures moins dix, il téléphone à son frère, depuis sa cabine, avec du savon dans les oreilles.', ['ange_dit']),
      pr('borne3', 1, 'le badge qu’il porte passe la borne 4 à 22 h 41, et la borne 3 à 22 h 53 (A05).'), pr('borne3', 1, 'à 22 h 53, le badge qu’il porte passe la borne 3 (A05).'),
      [pr('coursive', 2, 'à 23 h 10, il rentre par la face nord, et la fausse 17 sonne mal sous ses pieds.', ['celian_fausse']), pr('coursive', 1, 'il a badgé la borne 2 à 23 h 05 (A05), et il a attendu devant un tabouret vide (A12).')]
    ], ['cabines', 'cabines', 'cabines', null]),
    hermance: ligne(['passerelle', 'passerelle', 'passerelle', 'passerelle'], [null, pr('passerelle', 2, 'elle est à l’image, elle s’arrête de parler, et elle regarde le plancher (B13).'), pr('passerelle', 2, 'elle est à l’image, avec une assiette devant elle (B13).'), pr('passerelle', 2, 'à 23 h 09, elle éteint sa lampe, et elle reste assise (B13).')], apres('cabines')),
    oumou: ligne(['infirmerie', 'infirmerie', 'infirmerie', 'infirmerie'], [pr('infirmerie', 2, 'elle soigne une grippe qui boite (B10).'), pr('infirmerie', 2, 'elle dit : « C’est une vague. »', ['oumou_vague']), pr('infirmerie', 2, 'sa main tient la sonde, et l’appareil enregistre sans s’arrêter (B11).')], apres('infirmerie')),
    mirko: ligne(['grue', 'grue', 'grue', 'grue'], S.map(() => pr('grue', 2, 'le siège de la grue est occupé de 21 h 34 à 23 h 21, sans interruption (B12).')), apres('cabines')),
    // Dagny Haugen n'a jamais menti : à 22 h 52, personne ne lui a demandé si elle avait quitté sa cuisine.
    dagny: ligne(['refectoire', 'refectoire', 'passerelle', 'refectoire'], [null, pr('refectoire', 1, 'elle attend la troisième note, devant le four ouvert, avec ses gants (A08).'), pr('passerelle', 2, 'elle entre dans l’image, avec le seul morceau de gâteau qui n’est pas noir (B13).')], [null, 'refectoire', null, 'refectoire']),
    katell: ligne(['passerelle', 'infirmerie', 'infirmerie', 'passerelle'], [pr('passerelle', 1, 'elle écrit dans son cahier à 21 h 45, puis à 22 h (A11).'), pr('infirmerie', 2, 'son fauteuil est vide depuis 22 h 40 (B13), et l’échographie commence à 22 h 49 (B11).'), pr('infirmerie', 2, 'elle écoute un cœur (B11).'), pr('passerelle', 1, 'elle arrête l’alarme à 23 h 10 (A11).')], apres('passerelle'))
  }
};

// ---------- Reconstitution avec les figurines ----------
const RS = ['21:52', '22:30', '22:47', '22:52', '23:12'];
const R_LIEUX = ['atelier', 'cabines', 'coursive', 'borne3', 'infirmerie', 'inferieur', 'pont'];
const etapes = (vrais, preuves) => Object.fromEntries(RS.map((s, i) => [s, { truth: vrais[i], proof: preuves[i] ? [].concat(preuves[i]) : [] }]));
const TROIS = [{ id: 'abel', name: 'Abel Kermarec' }, { id: 'celian', name: 'Célian Ferracci' }, { id: 'blaise', name: 'Blaise Deswarte' }];
export const reco = [
  { id: 'figurines', act: 3, title: 'Rejouer la nuit, avec les figurines', set: 'plateforme',
    intro: 'Trois hommes, une nuit, quatre étages. Placez les trois figurines sur la plateforme, heure par heure, puis jouez la scène : le dossier vous arrête dès que quelque chose est impossible.',
    cast: TROIS, slots: RS, goal: ['abel', 'celian', 'blaise'], places: lieux(R_LIEUX), travel: trajets(R_LIEUX),
    cells: {
      abel: etapes(['infirmerie', 'coursive', 'coursive', 'inferieur', 'inferieur'], [pr('infirmerie', 2, 'on lui soigne le genou (B10).'), pr('coursive', 1, 'il badge la borne 1, au pied de l’escalier A (A05).'), pr('coursive', 1, 'do, mi, et puis plus rien (A08, A09).'), pr('inferieur', 2, 'il est déjà tombé (A09, B02).'), pr('inferieur', 1, 'c’est là qu’on l’a trouvé (A01).')]),
      celian: etapes(['cabines', 'coursive', 'borne3', 'borne3', 'coursive'], [
        pr('cabines', 1, 'il téléphone à son frère, en sortant de la douche.', ['ange_dit']), [pr('coursive', 2, 'à la borne 1, il attrape le badge au vol, et il part en courant.', ['celian_troisquarts']), pr('coursive', 1, 'le badge change de main à la borne 1 (A05, A12).', ['z:ronde'])],
        pr('borne3', 1, 'il court entre la borne 4 et la borne 3 (A05).'), pr('borne3', 1, 'il badge la borne 3 à 22 h 53 (A05).'), pr('coursive', 1, 'il a badgé la borne 2, et il a attendu devant un tabouret vide (A05, A12).')]),
      blaise: etapes(['atelier', 'atelier', 'atelier', 'atelier', 'pont'], [
        pr('atelier', 3, 'la coursive est coupée d’ici, à la main (B09), par quelqu’un qui a besoin du noir (C08).', NOIR), [pr('atelier', 3, 'il est remonté, et il attend que le sol ne vienne pas.', ['blaise_aveu']), pr('atelier', 2, 'la lumière est revenue à 22 h 09, à la main, depuis l’atelier (B09).')],
        pr('atelier', 3, 'il écoute, et il tape du pied à la place d’un autre.', ['talon_vu', 'blaise_troisieme']), pr('atelier', 3, 'on éteint depuis l’atelier (B09), et les six autres sont ailleurs (C12).'), pr('pont', 3, 'la porte nord s’ouvre à 23 h 12 (C10), et le casque est accroché à la perche (C08).')])
    } }
];

// ---------- Reconstitution avec les téléphones : le temps est vrai ----------
const W_LIEUX = ['atelier', 'coursive', 'borne3', 'pont', 'grue'];
export const walk = [
  { id: 'nuit', act: 3, title: 'La nuit, au vrai rythme : 22 h 28 – 23 h 18', scale: 2.5, start: '22:28', end: '23:18', set: 'plateforme',
    intro: 'Chacun prend un personnage, et le déplace en touchant la plateforme. Une minute de cette nuit-là dure deux secondes et demie. Les trajets prennent le temps qu’ils prennent à bord, par gros temps : personne ne va plus vite que ses bottes.',
    cast: [{ id: 'blaise', name: 'Blaise Deswarte' }, { id: 'celian', name: 'Célian Ferracci' }, { id: 'mirko', name: 'Mirko Lazarevic' }], places: lieux(W_LIEUX), travel: trajets(W_LIEUX), starts: { blaise: 'atelier', celian: 'coursive', mirko: 'grue' },
    tests: [
      { id: 't_blaise', c: 'blaise', goal: true, sets: ['walk_blaise'], title: 'Blaise Deswarte peut-il éteindre depuis l’atelier à 22 h 52, être sur la coursive à 22 h 57, rallumer depuis l’atelier à 23 h 03, et sortir sur le pont nord à 23 h 12 ?', need: [{ at: '22:52', place: 'atelier' }, { at: '22:57', place: 'coursive' }, { at: '23:03', place: 'atelier' }, { at: '23:12', place: 'pont' }],
        okText: 'Possible. Il lui reste cinq minutes sur la coursive, pour une plaque, quatre attaches et une petite lampe à éteindre. Dans le noir. Il venait de faire les mêmes gestes, une heure plus tôt, à l’envers.', koText: 'Pas dans cette scène. Restez dans l’atelier jusqu’à 22 h 52, descendez aussitôt, remontez avant 23 h 03, puis sortez sur le pont nord avant 23 h 12.' },
      { id: 't_celian', c: 'celian', goal: true, sets: ['walk_celian'], title: 'Célian Ferracci peut-il être à la borne 1 à 22 h 30, à la borne 3 à 22 h 53, et de retour sur la coursive nord à 23 h 12 ?', need: [{ at: '22:30', place: 'coursive' }, { at: '22:53', place: 'borne3' }, { at: '23:12', place: 'coursive' }],
        okText: 'Possible, en courant. C’est ce qu’il faisait tous les soirs, depuis le 17 octobre.', koText: 'Pas dans cette scène. Restez sur la coursive nord jusqu’à 22 h 30, allez à la borne 3, attendez 22 h 53, puis revenez.' },
      { id: 't_retour', c: 'celian', goal: false, title: 'Célian Ferracci peut-il éteindre depuis l’atelier à 22 h 52, et badger la borne 3 à 22 h 53 ?', need: [{ at: '22:52', place: 'atelier' }, { at: '22:53', place: 'borne3' }],
        okText: 'Possible ?', koText: 'Impossible. Il faut cinq minutes, en courant. Il avait une minute.' },
      { id: 't_mirko', c: 'mirko', goal: false, title: 'Mirko Lazarevic peut-il éteindre depuis l’atelier à 22 h 52, et photographier une grive dans la grue à 22 h 55 ?', need: [{ at: '22:52', place: 'atelier' }, { at: '22:55', place: 'grue' }],
        okText: 'Possible ?', koText: 'Impossible. Il faut huit minutes, dont six sur une échelle. Et la grive ne l’aurait pas attendu.' }
    ] }
];

// ---------- Le film de la nuit (épilogue) ----------
const GENS_FILM = { hermance: 's1', blaise: 's2', oumou: 's3', mirko: 's4', dagny: 's5', katell: 's6', celian: 's7', abel: 'abel' }; // noms des figurines dans les décors
const gensDe = (gens = {}) => Object.fromEntries(Object.entries(gens).map(([k, v]) => [GENS_FILM[k], v]));
// Sur la coursive : une figurine se place par sa plaque (17 = au milieu de la plaque 17), son côté et sa pose.
const film = ({ gens, ...act }, { x, y, z, ...view }, extra = {}) => ({ set: 'film', act: { gens: gensDe(gens), ...act }, view: { target: [AXE(x), y, z], ...view }, ...extra });
const dedans = (set, { gens, ...props }, view, extra = {}) => ({ set, props: { gens: gensDe(gens), ...props }, view, ...extra });
const P = (t, shot, tags, narr) => ({ t, shot, tags, narr });
const DE_LA_GRUE = Object.fromEntries(['target', 'yaw', 'pitch', 'dist', 'fov'].map((k) => [k, Array.isArray(PHOTO[k]) ? PHOTO[k].map((v) => +v.toFixed(4)) : +PHOTO[k].toFixed(4)])); // l'œil de Mirko, le même que pour la photo de la grive
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête menée sur l’Alcyon. Les trois notes sont d’Abel Kermarec. Le gâteau est de Dagny Haugen. La photo de 22 h 55 est de Mirko Lazarevic. Bulot a fait ses cascades lui-même.',
  witnesses: [
    { id: 'sabots', flag: 'dagny_fer', okText: 'Samedi, à Malo-les-Bains, une dame est venue chercher un tout petit fer. M. Delattre n’a pas voulu qu’elle paie.', missText: 'Sur l’étagère de M. Delattre, il y a un tout petit fer, pour un sabot de dame. Personne n’a su lui dire à qui il était.' },
    { id: 'jelena', flag: 'jelena_sol', okText: 'En mars, pour ses dix ans, Jelena a reçu un appel de Norvège. Personne n’a parlé. On a tapé du pied, une fois. C’était un sol.', missText: 'En mars, Jelena a eu dix ans. Elle sait faire le do, et elle sait faire le mi. Pour le sol, elle attend encore.' }
  ],
  frames: [
    P('Jeudi, 21 h 40', film({ gens: { celian: { x: 17.9, z: -2.0, a: -62, pose: 'genou' }, abel: { x: 15.6, z: -2.15, a: 84 } }, pot: true, plaque: 'vieille' }, { x: 16.4, y: 24.0, z: -2, yaw: 20, pitch: 10, fit: [4.6, 3.1] }), ['hint:fausse'], 'Célian Ferracci finit la rambarde. Il a posé son pot sur la plaque du milieu, et lui à côté. Une goutte tombe. « Laisse, petit, dit Abel Kermarec. Comme ça, on saura que tu es passé. » La plaque ne bouge pas d’un poil.'),
    P('21 h 52', film({ gens: { blaise: { x: 15.7, z: -2.1, a: 92, pose: 'quatre' } }, noir: true, harnais: true, plaque: 'leve' }, { x: 16.4, y: 23.6, z: -2, yaw: 24, pitch: 15, fit: [4.0, 2.7] }), ['acc:comment', 'hint:quart', 'hint:noir', 'search:atelier', 'frise:blaise:21:52'], 'Un doigt trouve le bon bouton, du premier coup. La mer disparaît. Un homme sort dans le noir, à quatre pattes, attaché, et il compte les plaques avec les mains. Dix-sept. Quatre écrous. Un quart de tour.'),
    P('22 h 05', dedans('refectoire', { gens: { dagny: [-1.08, -1.16, 238, 0, 0, { arm: [-62, 6, -34, 0] }] }, compteur: '1999', plaque: 'JOURS SANS ACCIDENT', four: true }, { target: [-1.4, 1.16, -1.5], yaw: 14, pitch: 9, fit: [2.4, 2.0] }), ['hint:acte2', 'hint:sol'], 'Dagny Haugen met le gâteau au four. Quarante-deux minutes. Elle n’a pas de montre. Au mur, il y a deux tabliers. Elle redresse le deuxième.'),
    P('22 h 30', film({ gens: { abel: { x: 1.0, z: -2.05, a: 268, arm: [-104, 8, -18, 0] }, celian: { x: -1.0, z: -2.15, a: 86, arm: [-132, 6, -16, 0] } }, badge: true }, { x: 0.1, y: 24.05, z: -2.1, yaw: -14, pitch: 9, fit: [4.8, 3.2] }), ['hint:ronde', 'acc:complice'], 'À la borne 1, la machine dit : « Bonne ronde, Abel. » Abel Kermarec lance le badge, et Célian Ferracci l’attrape au vol. « Fais-moi mes trois quarts. Je m’occupe de la musique. » L’un part en courant. L’autre dit bonsoir à un manomètre.'),
    P('22 h 46', film({ gens: { abel: { x: 11.9, z: -2.12, a: 142, arm: [-128, 4, -10, 0], nu: true } }, casque: 'crochet', appel: true }, { x: 12.2, y: 24.4, z: -2, yaw: 32, pitch: 6, fit: [3.2, 2.4] }), ['hint:sol', 'hint:hauteur'], 'Il accroche son casque au crochet vert. La petite lampe se lève, et se baisse. Au large, un projecteur répond. En cinq ans, ils ne se sont jamais vus. Il ferme les yeux.'),
    P('22 h 47', film({ gens: { abel: { x: 15.35, z: -2.1, a: 92, nu: true, pose: 'pas' } }, casque: 'crochet' }, { x: 15.9, y: 23.4, z: -2, yaw: 34, pitch: -13, fit: [3.4, 2.5] }), ['acc:quand', 'acc:ou', 'hint:acte2', 'hint:hauteur', 'frise:abel:22:47'], 'Do. Mi. À la passerelle, une femme regarde le plancher, puis elle finit sa phrase. À l’infirmerie, une autre dit : « C’est une vague. » Dans la cuisine, une troisième attend, avec ses gants.'),
    P('22 h 48', dedans('atelier-bord', { gens: { blaise: [1.08, -0.98, 24, 0, 0, { tete: [16, 14], lean: 5 }] }, nuit: true }, { target: [0.72, 1.02, -1.1], yaw: 27, pitch: 10, fit: [2.4, 2.0] }), ['acc:qui', 'frise:blaise:22:47'], 'Dans l’atelier, un homme écoute. Il attend la troisième. Il attend encore. Alors il tape du pied, sur le plancher, une fois, tout doucement.'),
    P('22 h 55', { set: 'plateforme', props: { vue: 'grue', nord: false, grive: true }, view: DE_LA_GRUE, pan: 5, push: 0.95 }, ['hint:photo', 'frise:mirko:22:52'], 'Tout en haut de la grue, une grive mange sa troisième miette. En dessous, la coursive est noire. Mirko Lazarevic sourit. Abel a éteint pour les oiseaux. Demain, il lui dira merci.'),
    P('22 h 58', film({ gens: { blaise: { x: 15.6, z: -2.1, a: 92, pose: 'quatre' } }, noir: true, harnais: true, plaque: 'descend' }, { x: 16.3, y: 23.5, z: -2, yaw: -26, pitch: 18, fit: [3.6, 2.5] }), ['acc:mise', 'hint:fausse', 'hint:acte3', 'frise:blaise:22:52'], 'Dans le noir, une plaque descend dans un trou. Elle entre du premier coup. Quatre attaches. La clé cherche, et cherche encore. La troisième est à l’envers. Ses mains ne le lui disent pas.'),
    P('23 h 05', film({ gens: { celian: { x: 36.05, z: -1.98, a: 118, lean: 6, arm: [-98, 4, -8, 0] } }, plaque: 'neuve' }, { x: 36.0, y: 23.95, z: -2.2, yaw: 20, pitch: 12, fit: [3.6, 2.6] }), ['acc:complice', 'hint:service', 'hint:ronde', 'frise:celian:23:12'], 'Célian Ferracci arrive à la borne 2, tout essoufflé. « Ronde complète. Bonne nuit, Abel », écrit la machine. « Bonne nuit », répond-il à sa place. Sur le tabouret, il y a une couverture pliée en quatre, et personne dessous.'),
    P('23 h 12', film({ gens: { blaise: { x: 17.3, z: -3.14, y: 31, a: -14, arm: [-90, 2, -2, 0] } }, casque: 'perche', plaque: 'neuve' }, { x: 16.8, y: 32.2, z: -1.7, yaw: -48, pitch: 8, fit: [4.4, 2.9] }), ['acc:mise', 'hint:noir', 'frise:blaise:23:12'], 'Il est dos au mur, à trois mètres du bord. Il tend la perche. Le casque se balance au bout. Le sel lui tombe sur l’épaule. Il ne regarde pas où il l’accroche. Il écoute.'),
    P('Minuit', dedans('refectoire', { gens: { blaise: [1.16, -1.8, 204, 0, 0, { arm: [-122, 6, -20, 0] }] }, compteur: '2000', plaque: 'JOURS SANS ACCIDENT', gateau: true, soir: true }, { target: [0.75, 1.42, -1.9], yaw: -24, pitch: 7, fit: [2.3, 1.9] }), ['acc:pourquoi', 'hint:compteur', 'chrono', 'witness:sabots', 'witness:jelena'], 'Tout le monde est en bas. Blaise Deswarte est seul au réfectoire, devant le compteur. Il tourne le dernier chiffre, et les trois autres suivent. Deux mille. À un centimètre de sa main, derrière le métal, il y a un papier plié en quatre, où quelqu’un a écrit : « Lui et moi. »')
  ]
};

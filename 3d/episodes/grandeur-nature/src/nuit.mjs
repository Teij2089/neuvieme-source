// Grandeur nature — ce qui se regarde et ce qui se rejoue : scènes en 3D, retour à 22 h 35, plan en relief, frise,
// reconstitution avec les figurines, reconstitution avec les téléphones, film de la nuit.
// Les points d'observation portent le nom des points d'ancrage des décors (dossier decor/). Chiffré acte par acte.
import { travel as TRAJETS } from './base.mjs';

const h = (id, zone, label, text, extra = {}) => ({ id, zone, label, text, ...extra });

// ---------- Scènes ----------
export const scenes = [
  { id: 'atelier', act: 1, place: 'atelier', title: 'L’atelier de Blanche Aubertin', set: 'atelier', props: { when: 'jour' }, hot: [
    h('marche', 'L’escabeau couché', 'Un escabeau en aluminium', 'Froid, léger, presque neuf. Vendredi soir, il a neigé partout, ici : sur le plancher, sur la presse, sur Blanche Aubertin. **Sur lui, pas un grain de poudre.** Un escabeau sur lequel il n’a pas neigé, c’est un escabeau qui n’était pas là.', { sets: ['escabeau_propre'] }),
    h('pieds', 'Des marques sur le plancher', 'Quatre rayures', 'Fraîches, bien droites, toutes de 22 centimètres. C’est du bois dur qui a mordu le plancher. **Or, l’escabeau couché à côté a des patins en caoutchouc.** Il y en avait donc un autre.', { sets: ['marques_sol'] }),
    h('presse', 'La vieille presse', 'Le pied de la presse', 'Un bloc de pierre, sous une machine qui n’imprime plus rien depuis longtemps. C’est ici que sa tête a cogné. On a fait le tour de Blanche Aubertin avec du ruban blanc. Elle n’était pas grande.'),
    h('fil', 'Le bord de la table', 'Un fil arraché', 'Il passe par-dessus le bord, côté cour, et il s’arrête net. Il allait jusqu’à la petite église. Elle a perdu l’heure et la lumière au même moment. **Le technicien l’a mise sous scellé : vous pouvez la prendre en main (écran « Preuves en 3D »).**', { item: 'eglise' }),
    h('the', 'Le coin du poêle', 'Deux tasses', 'La blanche est presque vide. La bleue est pleine, froide, et personne n’a bu dedans. Sous la bleue, le bois est usé, en rond. **On la pose là tous les soirs, depuis des années.**', { sets: ['deux_tasses'] }),
    h('balai', 'Contre le mur', 'Un balai', 'Ses poils sont blancs. Autour du ruban, la poudre a été repoussée, en grands arcs. **Quelqu’un a fait le ménage, à côté d’elle.** Il est maintenant dans vos scellés : le laboratoire peut l’analyser.', { item: 'balai' }),
    h('neige', 'La ville, vue de haut', 'Là où la neige s’arrête', 'Elle commençait toujours par la montagne, et elle finissait par la rue Basse. Vendredi, la neige passe l’église, avance encore un peu, et s’arrête au milieu d’une rue. **Les dernières maisons ont leurs tuiles toutes nues.** Elle n’a pas eu le temps.', { sets: ['neige_moitie'] }),
    h('cour', 'Dans la cour miniature', 'Une place vide', 'Devant la porte du petit atelier, la neige est bien lisse. Il y manque une place, minuscule, avec des bords très droits. **Quelque chose était posé là pendant qu’il neigeait. On l’a repris après.**', { near: 2.2, sets: ['rond_vu'] }),
    h('tiroir', 'Le grand meuble', 'Un tiroir par famille', 'Des dizaines de petits tiroirs, et sur chacun une étiquette. Un seul est fermé à clé : le n° 1. Un seul est entrouvert : il contient des sapins, rangés par taille. **Elle avait commencé à préparer la forêt de l’hiver prochain.**'),
    h('lampe', 'Derrière la vitrine', 'Une lampe', 'Elle n’éclaire pas la maquette. Elle est tournée vers la rue, vers une fenêtre du premier étage, avec des poissons collés sur la vitre. **Ce matin, elle était encore allumée.**', { sets: ['lampe_fenetre'] }),
    h('porte', 'La porte de la cour', 'La poignée', 'La porte n’a pas été forcée. Blanche Aubertin ne la fermait pas, quand elle était là. Sur la poignée, à l’intérieur, il y a de la poudre blanche. **Quelqu’un est sorti par ici, avec de la neige plein les mains.**', { sets: ['porte_poudre'] })
  ] },
  { id: 'dessous', act: 2, place: 'atelier', title: 'Sous la table', set: 'dessous', dark: true,
    props: { couvercle: 'Maison de repos', enveloppe: ['Pour dimanche, 11 h.', 'Merci de ne pas', 'lire avant.'], pendu: 'Fulbert', fils: ['école', 'pharmacie', 'lampadaires', 'mairie', 'chez Josiane', 'sapin', 'rue Basse', 'rue du Puits'] }, hot: [
    h('fil', 'Quelque chose pend', 'Un fil rouge', 'Sous la ville, il y a une deuxième ville, toute en fils. Chacun porte une étiquette, écrite au crayon : « école », « pharmacie », « lampadaires ». Celui qui pend dans le vide allait à l’église. Dessus, elle a écrit : « **Fulbert** ».'),
    h('coffret', 'Une petite lumière verte', 'Le transformateur', 'Il éclaire la ville entière, et il marche encore. Rien n’a grillé. **Vendredi soir, une seule lumière s’est éteinte.** Ce n’était pas une panne.'),
    h('boite', 'Une boîte à chaussures', '« Maison de repos »', 'C’est écrit sur le couvercle. Dedans, couchées dans de la laine, il y a les figurines de ceux qui sont morts. Elle n’a jamais jeté personne. **Sous la laine, il y a un carnet.**', { item: 'carnet' }),
    h('enveloppe', 'Entre deux planches', 'Une enveloppe cachée', '« Pour dimanche, 11 h. Merci de ne pas lire avant. » Il faut la signature du juge pour l’ouvrir. Il l’enverra avec l’enveloppe 3. **On sent plusieurs lignes, sous le papier. Elle appuyait fort sur son crayon.**', { sets: ['enveloppe_vue'] }),
    h('sangle', 'Une chose roulée', 'Une vieille sangle', 'Grise, usée, roulée comme une écharpe. À côté, des vis, rangées par taille. Elle a retenu l’escabeau de Blanche Aubertin pendant trente-cinq ans. **On l’a remplacée, et on n’a pas eu le cœur de la jeter.**', { item: 'sangle' }),
    h('morceaux', 'Deux tout petits morceaux', 'Une petite femme', 'Une blouse bleue, un chignon, trois crayons. Trois centimètres, en deux morceaux. **C’est Blanche Aubertin.** Dans cette ville-là, personne ne l’avait jamais vue.', { item: 'figurine0' }),
    h('pas', 'De la poudre blanche', 'Trois semelles', 'On a poussé la poudre ici, au balai, pour la cacher. Des semelles ont marché dedans : elles avancent, elles tournent, elles reviennent. **La personne qui a balayé a marché dans son propre tas.** Elle ne devait plus y voir très clair.', { sets: ['poudre_poussee'] })
  ] },
  { id: 'angle', act: 2, place: 'belvedere', title: 'Refaire la photo du soir', set: 'maquette', mode: 'cadrage',
    intro: 'Cette photo n’a pas pu être prise ici. Alors, d’où ? Tournez autour de la ville de Blanche Aubertin, baissez-vous, approchez-vous, jusqu’à ce que les deux images se superposent. Puis déclenchez.',
    frame: { img: 'photo-soir', alt: 'La photo du soir d’Aimé Chastain, publiée vendredi : le bourg de nuit, vu d’en haut.', title: '« Vue du belvédère. Bonne nuit, Merlevent. — A. C. »', done: 'Il reste à calculer à quelle distance du clocher l’appareil était posé (énigme « À quelle distance ? »).' },
    hot: [h('angle', 'Le bon angle', 'C’est ici.', 'Le clocher, les toits, la rue Basse : tout se superpose. **Vous n’êtes pas dans la montagne. Vous êtes au-dessus d’une table.** L’appareil était posé au bord de la maquette, sur le petit belvédère en plâtre, à côté d’un parapet haut comme un dé à coudre.', { sets: ['angle_trouve'] })] },
  { id: 'mairie', act: 3, place: 'mairie', title: 'Le secrétariat', set: 'mairie', timed: 300, retimed: 180,
    props: { cles: ['Mairie', 'Archives', 'Grenier', 'École', 'Préau', 'Cantine', 'Salle des fêtes', 'Cuisine', 'Vestiaires', 'Lavoir', 'Piscine', 'Atelier, cour', 'Stade', 'Garage', 'Chaufferie', 'Cimetière', 'Remise', 'Cave'] },
    intro: 'Le bureau d’Aimé Chastain. Tout y est droit, même le tapis. Il cherche un tampon, au grenier.',
    closed: 'On l’entend redescendre, une marche après l’autre.', hot: [
      h('manteau', 'Le portemanteau', 'Un manteau bleu', 'Bien pendu, l’écharpe pliée en deux. La manche droite est grise, comme si on l’avait passée dans la farine. **Il ne l’a pas remarqué.** Il est maintenant dans vos scellés : faites-le analyser.', { item: 'manteau' }),
      h('appareil', 'Sur le bureau', 'Un appareil photo', 'Un 50 mm est encore monté dessus. Sa longue-vue, le 400 mm, est dans son étui, avec un peu de poussière sur le bouchon. **Depuis jeudi, elle n’est pas sortie.** Vous pouvez prendre l’appareil en main (écran « Preuves en 3D »).', { item: 'appareil' }),
      h('dossiers', 'Une pile de dossiers', 'Deux feuilles par maison', 'Rue Basse, six dossiers. Dans chacun, il y a deux feuilles pour la même maison : l’une au crayon, de la main de Lambert Oudinot, l’autre tapée à la machine. Les nombres ne sont pas les mêmes. **Un secrétaire de mairie ne jette jamais rien. C’est plus fort que lui.**', { sets: ['dossiers_doubles'] }),
      h('cles', 'Le tableau des clés', 'La clé n° 12', '« Atelier, cour. » Elle est à sa place, bien droite. **Entre ses dents, il y a de la poudre blanche.** Sur le crochet « Piscine », en revanche, il n’y a rien. (Demandez à Lambert Oudinot.)', { sets: ['cle_poudre'] }),
      h('cadres', 'Le mur aux photos', 'Quinze photos du soir', 'Sous chacune, au crayon, un nombre : celui des fenêtres allumées. Il les comptait, comme on compte ses enfants avant de partir. **À côté de la dernière, il y a un clou tout neuf, et pas encore de cadre.**'),
      h('corbeille', 'La corbeille à papier', 'Neuf lettres commencées', '« Madame, je vous dois la vérité. » « Chère Blanche, je vous dois la vérité. » « Blanche, vous m’avez appris à tirer des traits, et je vous dois… » Il écrit les lettres de tout le bourg. **Celle-là, il n’a jamais dépassé la première phrase.**', { sets: ['brouillons'] }),
      h('registre', 'L’armoire aux registres', 'Le registre des demandes', 'Samedi 22 janvier, 7 h 50 : « Camion, urgent. » Dix-huit ans de lignes, toutes bien droites. **C’est la seule qui descend.**'),
      h('portrait', 'Un petit cadre', 'Une photo de sa mère', 'Une vieille dame, devant une fenêtre. Derrière la vitre, on voit un parking. Au dos : « Maman, avant. » Il n’y a pas de photo « après ».'),
      h('ordinateur', 'L’écran', 'La photo, publiée d’ici', 'L’écran se rallume tout seul. Vendredi, 23 h 12 : « Photo publiée depuis ce poste. » Et puis plus rien, jusqu’à 23 h 45. **Il est resté assis là, et il a regardé les cœurs arriver.**', { sets: ['photo_mairie'] })
    ] }
];

// ---------- L'atelier tel qu'il était à 22 h 35 ----------
export const ar = [
  { id: 'nuit', act: 3, title: 'L’atelier, à 22 h 35', set: 'atelier', at: 'Vendredi, 22 h 35', atShort: 'Vendredi, 22 h 35',
    cam: { target: [0.3, 0.74, -0.85], yaw: 24, pitch: 31, fit: [4.4, 3.5], fov: 34, pitchR: [5, 78], zoomR: [0.13, 1.5], pan: [2.9, 0.9, 2.4] },
    intro: 'Le laboratoire est parti d’une photo prise par une petite fille, avec sa tablette, une brosse à dents dans la bouche. D’un côté du rideau, l’atelier d’aujourd’hui. De l’autre, le même, vendredi, **six minutes avant la chute**. Cherchez ce qui a disparu.',
    hot: [
      h('marche', 'Au bord de la table', 'L’escabeau de bois', 'Il est debout, la sangle bien tendue, les quatre pieds à plat. **C’est sur celui-là qu’elle montait.** Dans six minutes, il aura glissé de 22 centimètres. Un escabeau ne fait pas cela tout seul.', { key: true, sets: ['ar_escabeau'] }),
      h('tamis', 'Là-haut', 'Le tamis', 'À moitié plein. La montagne est faite, l’église aussi. Il reste la rue Basse. **Elle la gardait pour la fin, comme un dessert.**', { key: true, sets: ['ar_tamis'] }),
      h('clocher', 'Le clocher', 'La petite horloge', 'Elle marque 22 h 39. Il est 22 h 35. **Elle avance de quatre minutes, comme la grande.** Toutes les deux vont très bien.', { key: true, sets: ['ar_horloge'] }),
      h('patere', 'Les patères', 'Un manteau bleu', 'Il pend à côté de ceux de Blanche Aubertin. Elle a dû lui dire : « Donnez, vous allez avoir chaud. » **Ce matin, il n’est plus là.** Vous savez où il est.', { key: true, sets: ['ar_manteau'] }),
      h('the', 'Le coin du poêle', 'La tasse bleue', 'Elle est pleine, et elle fume. Le visiteur est debout, il n’y a pas touché. **Personne ne la lui a proposée. Elle n’était pas pour lui.**', { key: true, sets: ['ar_tasse'] }),
      h('cour', 'Dans la cour miniature', 'Quelqu’un devant la porte', 'Une figurine, dans la petite cour, devant le petit atelier. Un manteau bleu, des lunettes. **Elle l’a posée là pendant qu’il s’essuyait les pieds.** C’était sa façon de dire bonsoir.', { key: true, near: 2.2, sets: ['ar_figurine'] }),
      h('lampe', 'Derrière la vitrine', 'La lampe', 'Elle éclaire une fenêtre avec des poissons. Derrière la vitre, une petite fille lève sa tablette, et prend une photo. **C’est celle que vous regardez.** À 22 h 35, tout le monde allait bien.', { key: true, sets: ['ar_lampe'] })
    ] }
];

// ---------- Plan en relief ----------
const CLE = ['zelie', 'aime', 'genevieve', 'lambert'];
const R = (id, name, short, x, y, w, hh, extra = {}) => ({ id, floor: 'rdc', name, short, x, y, w, h: hh, ...extra });
const D = (id, a, b, x, y, label, extra = {}) => ({ id, floor: 'rdc', a, b, x, y, who: 'all', label, ...extra });
export const plan3d = [
  { id: 'quartier', act: 2, title: 'Le quartier de l’atelier, en relief', w: 600, h: 480,
    intro: 'Tournez le plan. En rouge, la rue que voit la caméra de la pharmacie. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, vendredi soir, avec les clés et les verrous.',
    labels: { legend: 'vu par la caméra de la pharmacie', avoid: 'sans passer devant la caméra', avoidShort: 'sans caméra', unseen: 'sans être filmé', hub: 'Qui pouvait entrer, et par où ? Clés, verrous et caméra' },
    floors: [{ id: 'rdc', name: 'Rue du Puits et place de l’Église' }],
    rooms: [
      R('rue', 'Rue du Puits', 'Rue', 40, 40, 70, 330, { cam: true, out: true }),
      R('atelier', 'L’atelier', 'Atelier', 120, 120, 150, 130, { color: '#dca35c' }),
      R('remise', 'La remise', 'Remise', 280, 60, 90, 50),
      R('cour', 'La cour de l’atelier', 'Cour', 280, 120, 90, 130, { out: true }),
      R('venelle', 'La venelle', 'Venelle', 380, 60, 40, 240, { blind: true, out: true }),
      R('place', 'Place de l’Église', 'Place', 120, 310, 440, 60, { out: true }),
      R('eglise', 'L’église', 'Église', 430, 200, 130, 100),
      R('mairie', 'La mairie', 'Mairie', 120, 380, 130, 80),
      R('cafe', 'Chez Josiane', 'Café', 260, 380, 130, 80),
      R('ecole', 'L’école', 'École', 400, 380, 160, 80)
    ],
    doors: [
      D('d_rue', 'rue', 'place', 115, 340, 'Le coin de la rue du Puits'),
      D('d_verrou', 'rue', 'atelier', 115, 185, 'Porte de la rue', { who: [], kind: 'entree', shut: true, note: 'verrou fermé de l’intérieur' }),
      D('d_cour', 'atelier', 'cour', 275, 185, 'Porte de la cour', { kind: 'entree', note: 'jamais fermée quand Blanche Aubertin était là' }),
      D('d_portail', 'cour', 'venelle', 375, 200, 'Portail de la venelle', { who: CLE, kind: 'cle', note: 'une clé à la mairie, une clé chez Zélie Mercadier' }),
      D('d_remise', 'cour', 'remise', 325, 115, 'Porte de la remise'),
      D('d_venelle', 'venelle', 'place', 400, 305, 'Le bout de la venelle'),
      D('d_eglise', 'place', 'eglise', 495, 305, 'Porte de l’église'),
      D('d_mairie', 'place', 'mairie', 185, 375, 'Porte de la mairie'),
      D('d_cafe', 'place', 'cafe', 325, 375, 'Porte du café'),
      D('d_ecole', 'place', 'ecole', 480, 375, 'Porte de l’école')
    ],
    cams: [{ floor: 'rdc', x: 40, y: 185, a: 0, fov: 100, r: 170 }],
    people: [['genevieve', 'Geneviève Tournier'], ['lambert', 'Lambert Oudinot'], ['zelie', 'Zélie Mercadier'], ['fulbert', 'Fulbert Josse'], ['aime', 'Aimé Chastain'], ['naima', 'Naïma Belhadj'], ['ernest', 'Ernest Perrodin']].map(([id, name]) => ({ id, name })),
    finds: [
      { id: 'mairie_atelier', who: 'aime', from: 'mairie', to: 'atelier', avoid: true, sets: ['plan_aime'], label: 'De la mairie à l’atelier, sans être vu', text: 'Trois minutes à pied, par la place, la venelle et la cour. **Il suffit d’une clé, et il y en a une à la mairie.** La caméra regarde de l’autre côté.' },
      { id: 'ecole_atelier', who: 'zelie', from: 'ecole', to: 'atelier', avoid: true, sets: ['plan_zelie'], label: 'De l’école à l’atelier, sans être vu', text: 'Cinq minutes à pied. Zélie Mercadier a sa propre clé de la cour. La caméra n’a vu passer personne : cela ne prouve donc rien.' },
      { id: 'cafe_atelier', who: 'ernest', from: 'cafe', to: 'atelier', avoid: true, none: true, sets: ['plan_ernest'], label: 'Ernest Perrodin ne pouvait pas entrer', text: 'La porte de la rue est au verrou, et il n’a pas la clé de la venelle. Il chausse du 43, mais il est toujours resté **de l’autre côté de la vitre**.' },
      { id: 'eglise_atelier', who: 'fulbert', from: 'eglise', to: 'atelier', avoid: true, none: true, sets: ['plan_fulbert'], label: 'Fulbert Josse n’a pas la clé', text: 'Il habite à deux minutes. En quarante ans, il n’a jamais demandé de clé. **Et elle, elle n’a jamais osé lui dire que la porte n’était pas fermée.**' }
    ] }
];

// ---------- Trajets : ceux de la table de la pièce A04, plus les maisons ----------
const EDGES = [...TRAJETS.map((t) => [t.from, t.to, t.min]), ['place', 'genevieve', 2], ['place', 'lambert', 3], ['place', 'ernest', 1]];
function trajets(ids) {
  const all = [...new Set(EDGES.flatMap(([a, b]) => [a, b]))]; const d = Object.fromEntries(all.map((a) => [a, Object.fromEntries(all.map((b) => [b, a === b ? 0 : Infinity]))]));
  for (const [a, b, m] of EDGES) { d[a][b] = Math.min(d[a][b], m); d[b][a] = Math.min(d[b][a], m); }
  for (const k of all) for (const i of all) for (const j of all) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  // « rue » : on marche devant l'atelier, sans y entrer. Même distance que l'atelier, sans la venelle.
  const at = (x) => (x === 'rue' ? 'pharmacie' : x);
  return Object.fromEntries(ids.map((a) => [a, Object.fromEntries(ids.map((b) => [b, a === b ? 0 : Math.max(1, d[at(a)][at(b)])]))]));
}
const NOMS = { atelier: 'Dans l’atelier', ecole: 'À l’école', eglise: 'À l’église', mairie: 'À la mairie', cafe: 'Chez Josiane', cimetiere: 'Au cimetière', ferme: 'Ferme des Essarts', belvedere: 'Au belvédère', rue: 'Rue du Puits', genevieve: 'Chez Geneviève Tournier', lambert: 'Chez Lambert Oudinot', naima: 'Chez Naïma Belhadj', ernest: 'La chambre d’Ernest Perrodin', place: 'Place de l’Église' };
const lieux = (ids) => ids.map((id) => ({ id, name: NOMS[id], ...(id === 'rue' ? { at: 'pharmacie' } : {}) }));

// ---------- Frise de la soirée ----------
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src = 'A06', act = 1) => ({ place, src, act });
const S = ['22:31', '22:41', '22:52', '23:15'];
const ligne = (vrais, preuves = {}, dit = null) => Object.fromEntries(S.map((s, i) => [s, { truth: vrais[i], proof: preuves[s] || [], claim: dit }]));
const tous = (p) => Object.fromEntries(S.map((s) => [s, [p]]));
const F_LIEUX = ['atelier', 'ecole', 'eglise', 'mairie', 'cafe', 'cimetiere', 'ferme', 'belvedere', 'rue', 'genevieve', 'lambert', 'naima', 'ernest'];
export const frise = {
  act: 3, slots: S, goal: ['blanche', 'aime', 'zelie'],
  intro: 'Vendredi 21 janvier, de 22 h 31 à 23 h 15 : où était **vraiment** chacun ? Blanche Aubertin le savait. Placez-les à votre tour.',
  people: [['blanche', 'Blanche Aubertin (la victime)'], ['aime', 'Aimé Chastain'], ['zelie', 'Zélie Mercadier'], ['ernest', 'Ernest Perrodin'], ['lambert', 'Lambert Oudinot'], ['genevieve', 'Geneviève Tournier'], ['fulbert', 'Fulbert Josse'], ['naima', 'Naïma Belhadj']].map(([id, name]) => ({ id, name })),
  places: lieux(F_LIEUX), travel: trajets(F_LIEUX),
  cells: {
    blanche: ligne(['atelier', 'atelier', 'atelier', 'atelier'], {
      '22:31': [pr('atelier', 1, 'elle neige sur sa ville depuis 22 h 20 (A12).')], '22:41': [pr('atelier', 1, 'elle tombe, et la petite église s’éteint (A14, A11).')],
      '22:52': [pr('atelier', 2, 'elle est par terre, et elle vit encore (B02).')], '23:15': [pr('atelier', 1, 'on la trouve au pied de sa ville (A01).')]
    }),
    aime: ligne(['atelier', 'atelier', 'atelier', 'mairie'], {
      '22:31': [pr('atelier', 3, 'sa figurine était dans la petite cour, et ses pas dans la grande (C08, A09).', ['z:rond', 'ar_figurine'])], '22:41': [pr('atelier', 3, 'le visiteur en 43 est encore là (A09), et les six autres ont un témoin (C12).', ['z:rond', 'z:geant'])],
      '22:52': [pr('atelier', 3, 'la photo du soir a été prise à 1 mètre 50 du petit clocher (B13, B08).')], '23:15': [pr('mairie', 3, 'l’ordinateur de la mairie est resté allumé jusqu’à 23 h 45.', ['photo_mairie']), pr('mairie', 3, 'la clé est rendue à 23 h 09 (C10), et la photo part d’ici à 23 h 12 (B13).')]
    }, cl('belvedere')),
    zelie: ligne(['ecole', 'ecole', 'ecole', 'atelier'], { ...Object.fromEntries(S.slice(0, 3).map((s) => [s, [pr('ecole', 2, 'elle peint : l’alarme de l’école est coupée à son code, de 21 h 10 à 23 h 06 (B11).')]])), '23:15': [pr('atelier', 3, 'ses pas entrent dans la cour à 23 h 15 (A09, C12).')] }, cl('cafe')),
    ernest: ligne(['cafe', 'cafe', 'cafe', 'cafe'], tous(pr('cafe', 3, 'cinq témoins, trois tisanes, et une partie de cartes perdue exprès (C12).')), cl('ernest')),
    lambert: ligne(['rue', 'rue', 'rue', 'rue'], { '22:41': [pr('rue', 2, 'il passe devant la caméra à 22 h 38 et à 22 h 44 (B09).')] }, cl('lambert')),
    genevieve: ligne(['cimetiere', 'cimetiere', 'cimetiere', 'genevieve'], { '22:41': [pr('cimetiere', 3, 'elle lit à voix haute, sur un pliant (C11).')] }, cl('genevieve')),
    fulbert: ligne(['eglise', 'eglise', 'eglise', 'eglise'], { '22:41': [pr('eglise', 2, 'il est au téléphone fixe de la sacristie, avec une chaise dans les bras (B05).')], '22:52': [pr('eglise', 2, 'il raccroche à l’instant (B05).')] }, cl('eglise')),
    naima: ligne(['ferme', 'ferme', 'ferme', 'ferme'], tous(pr('ferme', 2, 'elle tient la main de M. Bouvet, de 21 h 05 à 23 h 25 (B10).')), cl('naima'))
  }
};

// ---------- Reconstitution avec les figurines ----------
const RS = ['22:35', '22:41', '22:52', '23:15', '23:41'];
const R_LIEUX = ['atelier', 'ecole', 'mairie', 'cafe', 'belvedere'];
const etapes = (vrais, preuves) => Object.fromEntries(RS.map((s, i) => [s, { truth: vrais[i], proof: preuves[i] ? [].concat(preuves[i]) : [] }]));
export const reco = [
  { id: 'figurines', act: 3, title: 'Rejouer la nuit, avec les figurines', set: 'ville',
    intro: 'Blanche Aubertin posait chacun là où il était. À vous. Placez les trois figurines, heure par heure, puis jouez la scène : le dossier vous arrête dès que quelque chose est impossible.',
    cast: [{ id: 'blanche', name: 'Blanche Aubertin' }, { id: 'aime', name: 'Aimé Chastain' }, { id: 'zelie', name: 'Zélie Mercadier' }], slots: RS, goal: ['blanche', 'aime', 'zelie'], places: lieux(R_LIEUX), travel: trajets(R_LIEUX),
    cells: {
      blanche: etapes(['atelier', 'atelier', 'atelier', 'atelier', 'atelier'], [pr('atelier', 1, 'elle est sur son escabeau (A12).'), pr('atelier', 1, 'elle tombe (A14, A11).'), pr('atelier', 2, 'elle est par terre, et elle vit encore (B02).'), pr('atelier', 1, 'on la trouve ici (A01).'), pr('atelier', 1, 'on la trouve ici (A01).')]),
      aime: etapes(['atelier', 'atelier', 'atelier', 'mairie', 'mairie'], [
        { ...pr('atelier', 3, 'son manteau pend à la patère, et sa figurine est dans la petite cour.'), flags: ['ar_manteau', 'ar_figurine', 'z:rond'] }, pr('atelier', 3, 'le visiteur en 43 n’est pas reparti (A09), et les autres ont un témoin (C12).'), pr('atelier', 3, 'il prend sa photo du soir, à 1 mètre 50 du petit clocher (B13, B08).'),
        [pr('mairie', 3, 'l’ordinateur de la mairie est resté allumé jusqu’à 23 h 45.', ['photo_mairie']), pr('mairie', 3, 'il a rendu la clé à 23 h 09 (C10), et publié la photo à 23 h 12 (B13).')], pr('mairie', 3, 'l’ordinateur de la mairie est resté allumé jusqu’à 23 h 45.', ['photo_mairie'])]),
      zelie: etapes(['ecole', 'ecole', 'ecole', 'atelier', 'ecole'], [pr('ecole', 2, 'elle peint (B11).'), pr('ecole', 2, 'elle peint (B11).'), pr('ecole', 2, 'elle peint (B11).'), pr('atelier', 3, 'ses pas entrent dans la cour à 23 h 15 (A09, C12).'), pr('ecole', 2, 'elle appelle les gendarmes depuis le bureau de l’école (B11, A03).')])
    } }
];

// ---------- Reconstitution avec les téléphones : le temps est vrai ----------
const W_LIEUX = ['mairie', 'place', 'atelier', 'ecole', 'cimetiere', 'belvedere'];
export const walk = [
  { id: 'nuit', act: 3, title: 'La nuit, au vrai rythme : 22 h 28 – 23 h 45', scale: 1.5, start: '22:28', end: '23:45', set: 'ville',
    intro: 'Chacun prend un personnage, et le déplace en touchant la maquette. Une minute de cette nuit-là dure une seconde et demie. Les trajets prennent le temps du plan (A04) : personne ne va plus vite que ses jambes.',
    cast: [{ id: 'aime', name: 'Aimé Chastain' }, { id: 'zelie', name: 'Zélie Mercadier' }, { id: 'genevieve', name: 'Geneviève Tournier' }], places: lieux(W_LIEUX), travel: trajets(W_LIEUX), starts: { aime: 'mairie', zelie: 'ecole', genevieve: 'cimetiere' },
    tests: [
      { id: 't_aime', c: 'aime', goal: true, sets: ['walk_aime'], title: 'Aimé Chastain peut-il être dans l’atelier à 22 h 41 et à 22 h 52, puis à la mairie à 23 h 09 ?', need: [{ at: '22:41', place: 'atelier' }, { at: '22:52', place: 'atelier' }, { at: '23:09', place: 'mairie' }],
        okText: 'Possible. Trois minutes à l’aller, trois au retour. Entre les deux, il avait tout le temps d’appeler quelqu’un.', koText: 'Pas dans cette scène. Partez tout de suite de la mairie, restez dans l’atelier jusqu’après 22 h 52, et revenez avant 23 h 09.' },
      { id: 't_zelie', c: 'zelie', goal: true, sets: ['walk_zelie'], title: 'Zélie Mercadier peut-elle être encore à l’école à 23 h 03, dans l’atelier à 23 h 15, et revenir téléphoner à l’école à 23 h 41 ?', need: [{ at: '23:03', place: 'ecole' }, { at: '23:15', place: 'atelier' }, { at: '23:41', place: 'ecole' }],
        okText: 'Possible. Il lui est resté vingt minutes dans l’atelier. Elle les a passées à ranger.', koText: 'Pas dans cette scène. Attendez 23 h 03, partez aussitôt, arrivez avant 23 h 15, puis rentrez à l’école avant 23 h 41.' },
      { id: 't_belvedere', c: 'aime', goal: false, title: 'Aimé Chastain peut-il être dans l’atelier à 22 h 41, et au vrai belvédère à 22 h 52 ?', need: [{ at: '22:41', place: 'atelier' }, { at: '22:52', place: 'belvedere' }],
        okText: 'Possible ?', koText: 'Impossible. Il faut vingt-sept minutes, dont vingt à pied dans la neige. Il a trouvé un belvédère plus près.' },
      { id: 't_maire', c: 'genevieve', goal: false, title: 'Geneviève Tournier peut-elle être au cimetière à 22 h 40, dans l’atelier à 22 h 41, et de nouveau au cimetière à 22 h 46 ?', need: [{ at: '22:40', place: 'cimetiere' }, { at: '22:41', place: 'atelier' }, { at: '22:46', place: 'cimetiere' }],
        okText: 'Possible ?', koText: 'Impossible. Il faut six minutes pour descendre, et six pour remonter. Elle n’en était qu’au point deux.' }
    ] }
];

// ---------- Le film de la nuit (épilogue) ----------
const GENS_FILM = { aime: 's5', zelie: 's3', blanche: 'blanche' }; // noms des figurines dans le décor du film
const film = ({ gens = {}, ...act }, view, extra = {}) => ({ set: 'film', act: { gens: Object.fromEntries(Object.entries(gens).map(([k, v]) => [GENS_FILM[k], v])), ...act }, view, ...extra });
const ville = (view, props = {}, extra = {}) => ({ set: 'ville', props, view, ...extra });
const P = (t, shot, tags, narr) => ({ t, shot, tags, narr });
const B = [0.06, -2.0, 20, 1.18]; // Blanche, en haut de son escabeau
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête menée à Merlevent. La ville est de Blanche Aubertin. Les escabeaux sont d’Ernest Perrodin. La photo de 22 h 35 est de Mina Belhadj, 7 ans.',
  witnesses: [
    { id: 'renee', flag: 'renee_lampe', okText: 'Quelqu’un est monté allumer la lampe pour Renée Chastain.', missText: 'Renée Chastain a attendu toute la journée une petite lumière, au belvédère. Personne n’y est monté.' },
    { id: 'tiroir', flag: 'tiroir_ouvert', okText: 'La lettre du tiroir n° 1 est arrivée à Fulbert Josse par la bonne main.', missText: 'Personne n’a ouvert le tiroir n° 1. C’est Zélie Mercadier qui l’a fait, toute seule, le lendemain.' }
  ],
  frames: [
    P('Vendredi, 20 h 45', film({ gens: { blanche: [-2.72, 0.5, -108] }, escabeau: 'debout' }, { target: [-3.0, 1.12, 0.3], yaw: 58, pitch: 12, fit: [1.7, 1.9] }), ['hint:geant'], 'Naïma Belhadj a déjà les clés de sa voiture dans la main. « Ma fille est seule. Vous voulez bien garder un œil sur sa fenêtre ? » Blanche Aubertin tourne la lampe vers la rue. « Deux, dit-elle. J’en ai deux. »'),
    P('22 h', ville({ target: [0.04, 0.2, -0.36], yaw: 34, pitch: 20, fit: [0.9, 0.9] }, { clock: [22, 4] }), ['hint:acte2'], 'En haut du clocher, Fulbert Josse éteint l’église, deux fois. Dans l’atelier, une église de quarante-huit centimètres s’éteint, deux fois aussi. En quarante ans, ils n’en ont jamais parlé.'),
    P('22 h 20', film({ gens: { blanche: B }, escabeau: 'debout', tamis: true }, { target: [0.1, 1.35, -1.4], yaw: 30, pitch: 14, fit: [2.3, 2.4] }), ['hint:photo', 'hint:plancher'], 'Elle monte sur l’escabeau de bois, et il se met à neiger. Derrière la vitre, un homme touche sa casquette. Elle fait semblant de ne pas le voir. Au 7, rue Basse, la lampe de la cuisine est allumée.'),
    P('22 h 30', film({ gens: { blanche: [0.06, -2.0, 60, 1.18], aime: [2.6, -0.95, -96] }, escabeau: 'debout', tamis: true }, { target: [1.34, 1.45, -1.4], yaw: 6, pitch: 9, fit: [3.7, 2.5] }), ['acc:ou', 'hint:bottes', 'hint:rond', 'frise:aime:22:31'], 'Dehors, les lampadaires s’éteignent. La porte de la cour s’ouvre. Le temps qu’Aimé Chastain s’essuie les pieds, sa figurine est déjà posée devant la porte du petit atelier. « Bonsoir, Aimé. »'),
    P('22 h 40', film({ gens: { blanche: [0.06, -2.0, 60, 1.18], aime: [0.82, -1.62, -104, 0, 0, { arm: [-64, 12, -34, 0] }] }, escabeau: 'debout' }, { target: [0.42, 1.62, -1.75], yaw: 52, pitch: 4, fit: [2.0, 2.2] }), ['acc:pourquoi', 'hint:metres', 'hint:plancher'], 'Il voudrait une semaine de plus. Une seule. Elle ne s’arrête pas de neiger. Elle a mesuré six maisons, deux fois. Elle a compté douze chaises. Le gâteau est commandé. « Dimanche, Aimé. »'),
    P('22 h 41', film({ gens: { aime: [1.02, -1.5, -100, 0, 0, { arm: [-84, 6, -10, 0], lean: 9 }] }, escabeau: 'glisse', eglise: false }, { target: [0.4, 0.9, -1.2], yaw: -152, pitch: 20, fit: [2.6, 2.1] }), ['acc:qui', 'acc:comment', 'acc:quand', 'hint:acte2', 'hint:geant', 'frise:aime:22:41', 'frise:blanche:22:41'], 'Il voulait qu’elle descende. Il voulait qu’elle le regarde. Cinq doigts sur un bras. Un escabeau qui part. Une main qui se retient à un fil. La petite église s’éteint. En face, à une fenêtre, une enfant voit un géant.'),
    P('22 h 52', film({ gens: { aime: [1.88, -1.2, -66, -0.12, 0, { lean: 10, arm: [-70, 4, -40, -20] }] }, escabeau: 'glisse', eglise: false, appareil: true }, { target: [1.46, 1.38, -0.95], yaw: -52, pitch: 9, fit: [1.25, 1.1] }), ['acc:mise', 'acc:ou', 'hint:photo', 'hint:acte3', 'hint:poussiere', 'search:mairie', 'frise:aime:22:52'], 'Il a remis son manteau. Il a la main sur la porte. Et puis il se retourne. La ville est toute blanche, avec ses lumières. Les gens attendent leur photo. Il pose l’appareil sur le petit belvédère, et il attend que ce soit net. Derrière lui, elle respire.'),
    P('22 h 55', film({ gens: { aime: [0.98, -1.36, -14, 0, 0, { lean: 17, arm: [-92, -6, -6, 0] }] }, escabeau: 'glisse', eglise: false, belvedere: true, appareil: true }, { target: [0.82, 1.2, -0.55], yaw: 34, pitch: 24, fit: [2.1, 1.75] }), ['acc:mise', 'hint:rond', 'hint:places'], 'Sa figurine est restée dans la petite cour. Il la prend, il passe le bras au-dessus des toits, et le coq du clocher le pique. Il la pose au belvédère. Il appuie un peu. Dans la neige de la cour, il reste une place à six côtés. Il ne la voit pas.'),
    P('23 h 12', { set: 'mairie', props: { nuit: true, gens: { [GENS_FILM.aime]: [-0.36, 0.28, 180, -0.44] } }, view: { target: [-0.2, 1.02, 0.05], yaw: 139, pitch: 9, fit: [1.5, 1.2] } }, ['acc:mise', 'hint:poussiere', 'chrono', 'frise:aime:23:15'], 'La clé est raccrochée, bien droite. La photo part. Un cœur, puis deux, puis vingt. Il reste assis devant l’écran, dans le noir. Rue du Puits, depuis dix minutes, plus rien ne respire.'),
    P('23 h 15', film({ gens: { zelie: [-0.42, -1.55, 74, 0, 0, { lean: 5, arm: [-48, 8, -40, 0] }] }, escabeau: 'alu', eglise: false, belvedere: true }, { target: [0.22, 0.82, -1.5], yaw: 204, pitch: 20, fit: [2.6, 2.0] }), ['acc:complice', 'hint:femme', 'frise:zelie:23:15'], 'Zélie Mercadier pousse la porte avec le coude. Dans sa poche, il y a un cadeau de trois centimètres. Elle voit l’escabeau, et elle voit sa sangle. Elle enlève son manteau jaune, et elle en couvre Blanche. Et puis elle le reprend. Et puis elle balaie.'),
    P('23 h 41', ville({ target: [-0.86, 0.17, -0.34], yaw: -22, pitch: 22, fit: [0.72, 0.6] }, { clock: [23, 45], lits: { ecole: 9 } }), ['hint:femme'], 'Trente et une secondes. Une voix qui ne sait plus très bien son nom. Derrière elle, un poisson tourne dans son aquarium. « C’était un cadeau. »'),
    P('Minuit', ville({ target: [0.02, 0.14, -0.1], yaw: 86, pitch: 40, fit: [1.7, 1.9] }, { eglise: false, clock: [0, 4] }, { push: 0.82 }), ['hint:acte2', 'hint:geant', 'witness:renee', 'witness:tiroir'], 'Fulbert Josse éteint l’église, deux fois. Il attend. En face, rien ne répond. « Elle dort », se dit-il. Il est content qu’elle dorme.')
  ]
};

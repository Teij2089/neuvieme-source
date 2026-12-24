// La Dame du pont huit — contenu connecté : rôles, téléphone, plan, scènes, examen du corps, labo, journal, frise,
// confrontations, procès, film, chrono, mémoire, test ADN, réalité augmentée, plan 3D, appel de la commandante, reconstitution,
// aveu en direct, écoutes téléphoniques, preuves en 3D, relevé bancaire.
// Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ; le reste est chiffré acte par acte.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  nilo: { pitch: 1.04, rate: 1.0 }, cordelia: { pitch: 0.98, rate: 1.06 }, ludmila: { pitch: 1.1, rate: 0.94 }, aymeric: { pitch: 0.86, rate: 0.92 },
  emilien: { pitch: 1.06, rate: 1.04 }, ursule: { pitch: 0.84, rate: 0.98 }, gwenaelle: { pitch: 1.0, rate: 0.96 },
  priscille: { name: 'Priscille Boavela, commandante', pitch: 0.9, rate: 0.92 },
  loisel: { name: 'Dr Solveig Loisel, médecin de bord', pitch: 1.06, rate: 1.04 },
  celestine: { name: 'Célestine Quéméner', pitch: 1.04, rate: 0.86 },
  baptistin: { name: 'Chef Baptistin, cuisines', pitch: 0.8, rate: 1.08 }, desire: { name: 'Désiré, mousse', pitch: 1.24, rate: 1.06 },
  photographe: { name: 'Galerie photo', pitch: 0.96, rate: 1.0 }, amelia: { name: 'Amélia Sarmento', pitch: 1.12, rate: 0.8 },
  labo: { name: 'Automate d’analyse', pitch: 1.0, rate: 1.05 },
  avocat: { name: 'Me Théodora Vasquin', pitch: 0.94, rate: 1.0 }, mirabelle: { name: 'Mirabelle Costa (Canal Amarante)', pitch: 1.12, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’équipe', power: ['chef'], powerText: 'autoriser la perquisition du bureau de l’hôtel (5 minutes) et diriger le plan 3D.',
      brief: 'C’est vous qui aviez réservé la croisière. « Pour une fois, on ne travaille pas. » Vous tenez le plan, les clés et la crème solaire.',
      secret: 'Hier soir, vers onze heures moins le quart, vous êtes sorti prendre l’air sur le pont. **En passant, vous avez vu une chaussure bleue, toute seule, posée bien droite contre la rambarde.** Vous avez pensé à une amoureuse. Quand vous êtes repassé, elle n’y était plus.' },
    { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: ['morgue'], powerText: 'entrer dans la cabine 812 pendant l’examen, tenir la caméra pour le docteur, lancer le test ADN.',
      brief: 'Vous êtes venu avec un maillot de bain et une trousse de prélèvement. On ne se refait pas. Vous seul pouvez lancer l’unique test ADN du bord.',
      secret: 'À 6 h, dans la cabine 812, vous avez remarqué ses lunettes, sur le bureau. **Quelqu’un les a essuyées, puis rangées du mauvais côté : la branche gauche est cassée depuis longtemps, et elle les posait toujours sur la droite.** Une personne très soigneuse a remis cette cabine en ordre, sans la connaître.' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur des cabines', power: ['proximite'], powerText: 'recevoir les confidences des passagers et de l’équipage.',
      brief: 'On vous raconte tout, dans les ascenseurs. En huit jours, vous avez déjà appris trois divorces et une recette de crêpes.',
      secret: 'Ce matin, le mousse Désiré vous a tiré par la manche. Il n’a pas osé le dire aux autres. **« La dame, elle sentait le miel. Et quand j’ai remonté sa couverture, elle a souri. On ne sourit pas quand on dort, si ? »**' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les machines, les écoutes et les comptes.',
      brief: 'Vous avez déjà corrigé deux erreurs sur la carte des vins. La commandante vous a confié les écoutes.',
      secret: 'En branchant les écoutes, à 6 h, vous avez trouvé un vieux message sur le répondeur de la 812. Il date de mars 2029. **On entend beaucoup de monde qui chuchote, puis une voix : « Chut ! Elle va décrocher ! » Et deux cents personnes qui raccrochent en même temps.** Elle ne l’avait jamais effacé.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '06:00', minutes: 240, label: 'Le navire est à quai à 10 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 10 h, heure où la passerelle descend et où tout le monde s’en va, avec des événements (appel de la commandante, écoutes, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 10 h, le navire est à quai : les passagers partent, les cabines sont nettoyées, et la police du port emmène Nilo Sarmento. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 10 h',
  end: { short: 'La passerelle est descendue', label: 'Accusation après 10 h', penalty: 15, text: 'Votre accusation est arrivée après 10 h : la passerelle était déjà descendue. Mais personne n’a pu l’emprunter. Ursule Ferreira venait d’y lâcher une poule. Trois cents passagers en habit, à quatre pattes, l’ont cherchée sous leurs valises pendant quarante minutes. Elle était assise dans la casquette d’Émilien Vallon.' }
};

// ---------- Mémoire entre épisodes ----------
export const memory = {
  intro: 'Vos enquêtes précédentes comptent : votre réputation est montée à bord avec vos valises. Si vous les avez jouées sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici.',
  eps: [
    { ep: 1, title: 'Épisode 1 — La Neuvième Source' }, { ep: 2, title: 'Épisode 2 — La Servante' }, { ep: 3, title: 'Épisode 3 — Le Dernier Ferry' },
    { ep: 4, title: 'Épisode 4 — La Nuit des Automates' }, { ep: 5, title: 'Épisode 5 — Hors antenne' }, { ep: 6, title: 'Épisode 6 — Neige noire' },
    { ep: 7, title: 'Épisode 7 — Vin d’honneur' }, { ep: 8, title: 'Épisode 8 — Cent jours de nuit' }, { ep: 9, title: 'Épisode 9 — Sous silence' },
    { ep: 10, title: 'Épisode 10 — La cloche a menti' }, { ep: 11, title: 'Épisode 11 — Minuit n’aura pas lieu' }, { ep: 12, title: 'Épisode 12 — Le sens de la marche' },
    { ep: 13, title: 'Épisode 13 — Un souffle de trop' }, { ep: 14, title: 'Épisode 14 — En double aveugle' }, { ep: 15, title: 'Épisode 15 — Personne n’a sonné' }
  ],
  bonus: [{ if: 'ep15:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Plan du navire ----------
export const map = {
  title: 'L’Amarante, au petit matin', w: 1000, h: 680, ill: 'dp_map',
  places: [
    { id: 'c814', name: 'Cabine 814', short: '814', icon: '♛', x: 130, y: 150, sub: 'Le baron de Saint-Fiacre', pieces: ['A07', 'B14'],
      desc: 'Un lit au carré, un bocal de haricots secs, une paire de gants de vaisselle qui sèche sur le balcon.' },
    { id: 'c812', name: 'Cabine 812', short: '812', icon: '★', x: 320, y: 150, sub: 'À fouiller de très près', pieces: ['A01', 'A02', 'A03', 'A08', 'A12', 'B01', 'C09'],
      desc: 'Onze carnets, un tricot, la mer dans la fenêtre. Il fait trop chaud. Personne n’a osé éteindre la couverture.' },
    { id: 'office', name: 'Office du pont 8', short: 'Office', icon: '≋', x: 510, y: 150, sub: 'Nilo Sarmento', pieces: ['A05', 'A06', 'A10'],
      desc: 'Un chariot, des draps, un petit réchaud. Sur l’étagère, une boîte de biscuits pour le mal de mer, bien entamée.',
      actions: [{ id: 'chariot', label: 'Regarder le chariot', name: 'Le chariot de Nilo', kind: 'meet', when: { act: 1 }, sets: ['chariot_vu'], feed: 'a regardé le chariot de Nilo Sarmento',
        lines: [L('narr', 'Le flacon de gouttes était posé tout en haut, entre les savons. Bien en vue. Tout le reste du chariot est rangé au millimètre. **Si l’on voulait cacher quelque chose, on ne le mettrait pas là. Si l’on voulait qu’on le trouve, oui.**')] }] },
    { id: 'passerelle', name: 'Passerelle', short: 'Passerelle', icon: '⎈', x: 840, y: 110, sub: 'Émilien Vallon', pieces: ['B03', 'B05', 'B08', 'B12'],
      desc: 'Une immense vitre, une carte, une assiette de gâteaux secs. Sur la vitre, à l’extérieur, une grande trace de sel, comme un éternuement.',
      actions: [{ id: 'mer', label: 'Regarder la mer', name: 'La mer, à six heures', kind: 'meet', when: { act: 1 }, sets: ['mer_vue'], feed: 'a regardé la mer depuis la passerelle',
        lines: [L('narr', 'Elle est grise et rose. Il n’y a rien, sur tout le tour. Et puis, très loin derrière, un petit nuage sort de l’eau, et un deuxième, encore plus petit. Émilien Vallon dit très vite : « **C’est une vague.** » Il a les larmes aux yeux.')] }] },
    { id: 'vide', name: 'Une cabine vide', short: 'Vide', icon: '?', x: 230, y: 300, act: 2, sub: 'Personne n’y dort depuis le départ', pieces: ['B02', 'B10'],
      desc: 'Vous entrez, et vous reculez d’un pas : c’est exactement la chambre que vous venez de quitter. Il manque seulement la mer.' },
    { id: 'dehors', name: 'Un gros ventre orange', short: 'Dehors', icon: '◗', x: 470, y: 300, act: 2, sub: 'À fouiller à la lampe', lock: { item: 'cle', text: 'La bâche est fermée par un tout petit cadenas. Célestine Quéméner en gardait peut-être la clé sur elle : le docteur saurait vous le dire.' }, pieces: ['B04', 'B09'],
      desc: 'Il se balance doucement au-dessus de l’eau. Sous la bâche, il fait noir, et ça sent le biscuit et la laine.' },
    { id: 'c640', name: 'Cabine 640', short: '640', icon: '✉', x: 760, y: 300, sub: 'Gwenaëlle Quéméner', pieces: ['B06', 'B13', 'C11'],
      desc: 'Une valise ouverte, vide. Et des photos à l’envers, partout, comme un grand jeu de mémoire.' },
    { id: 'salon', name: 'Grand Salon', short: 'Salon', icon: '♫', x: 110, y: 450, sub: 'Cordélia Mornay', pieces: ['A11', 'A13', 'C06', 'C10'],
      desc: 'Des serpentins, trois cents chaises dorées, un rideau rouge. Derrière le rideau, un tabouret. Il est couvert de poussière.',
      actions: [{ id: 'rideau', label: 'Passer derrière le rideau', name: 'Derrière le rideau', kind: 'meet', when: { act: 1 }, sets: ['rideau_vu'], feed: 'est passé derrière le rideau',
        lines: [L('narr', 'On entend tout, d’ici. On ne voit rien. Un machiniste a laissé un mot sur le mur : « Présentatrice, merci de **ne pas** s’asseoir sur le tabouret, il est cassé. » **La poussière, sur le tabouret, n’a pas été touchée depuis des jours.** On peut aussi écouter debout.')] }] },
    { id: 'loge', name: 'Loge', short: 'Loge', icon: '♥', x: 300, y: 450, act: 2, sub: 'Ludmila Orsini', lock: { flag: 'z:endormie', text: 'La porte est fermée à clé, et une voix répond en vocalises. Il faudrait une bonne raison d’insister. Résolvez d’abord l’énigme « Elle ronflait juste » (acte II).' }, pieces: ['B11', 'C01'],
      desc: 'Des bouquets, du miel, un miroir entouré d’ampoules. Seize têtes de bois. L’une d’elles est punie, face au mur.',
      actions: [{ id: 'tete', label: 'Retourner la tête de bois', name: 'La seizième tête', kind: 'meet', when: { act: 2 }, sets: ['tete_vue'], feed: 'a retourné la seizième tête de bois',
        lines: [L('narr', 'Sur le front, une étiquette : « Vieille reine, acte III ». Elle n’a plus rien sur la tête, sauf une épingle. **Collé au miroir, un petit papier : « Plus de souffle. Moins de voix. Penser à une berceuse. »** Quelqu’un avait répété.')] }] },
    { id: 'bureau', name: 'Bureau de l’hôtel', short: 'Hôtel', icon: '⚑', x: 490, y: 450, act: 3, sub: 'Cordélia Mornay — perquisition', lock: { role: 'chef', text: 'Seul le Chef d’équipe peut autoriser la perquisition du bureau de l’hôtel.' }, pieces: ['C02', 'C03', 'C05'],
      desc: 'Des affiches, des rubans, une coupe de champagne avec un reste. Tout brille. Même la poubelle est dorée.' },
    { id: 'cuisine', name: 'Cuisines', short: 'Cuisines', icon: '♨', x: 690, y: 450, sub: 'Chef Baptistin et Désiré', pieces: ['A09', 'A14'],
      desc: 'Des casseroles, une chanson, un tablier marqué « Aymé ». Un mousse de seize ans épluche des carottes sans lever les yeux.',
      actions: [{ id: 'desire', label: 'Parler à Désiré', name: 'Désiré', kind: 'meet', when: { act: 1 }, sets: ['desire_vu'], feed: 'a parlé avec Désiré',
        lines: [L('desire', 'Je l’ai vue, je vous jure. Je ne mens pas. J’ai même marché sur la pointe des pieds.'), L('narr', 'Il a coupé la carotte en très petits morceaux. « On m’a dit que c’était ma faute. Que si je l’avais réveillée, elle aurait pris ses gouttes. » **Qui lui a dit cela ? « Madame Mornay. Mais gentiment. »**')] }] },
    { id: 'galerie', name: 'Galerie photo', short: 'Photos', icon: '▣', x: 880, y: 450, sub: 'Filmée jour et nuit', pieces: [],
      desc: 'Des milliers de sourires en vitrine. Un grand rectangle vide : quelqu’un a acheté tout un mur.' },
    { id: 'infirmerie', name: 'Infirmerie', short: 'Infirmerie', icon: '✚', x: 220, y: 598, sub: 'Dr Solveig Loisel', pieces: ['C12'],
      desc: 'Des seaux, des citrons coupés, des gens verts. Le docteur vous salue avec un thermomètre dans la bouche. C’est le sien.' },
    { id: 'refectoire', name: 'Réfectoire de l’équipage', short: 'Réfectoire', icon: '●', x: 500, y: 598, act: 3, sub: 'Deux cent dix personnes', pieces: ['C04', 'C07', 'C08', 'C13'],
      desc: 'De longues tables, des bols, une banderole roulée qu’on n’a pas osé déplier. Quand vous entrez, deux cents personnes se taisent, et regardent toutes au même endroit.' },
    { id: 'machines', name: 'Salle des machines', short: 'Machines', icon: '⚙', x: 780, y: 598, sub: 'Ursule Ferreira', pieces: ['B07'],
      desc: 'Un bruit énorme, une chaleur énorme, et une plume, toute petite, qui descend doucement.',
      actions: [{ id: 'pompe', label: 'Écouter la pompe', name: 'La pompe', kind: 'meet', when: { act: 1 }, sets: ['pompe_vue'], feed: 'a écouté une pompe',
        lines: [L('narr', 'Vous vous penchez sur la caisse. La pompe vous regarde de côté, avec un œil orange. « Elle est très ancienne », répète Ursule Ferreira. **La pompe vous mange un bouton.**')] }] }
  ]
};

// ---------- Scènes interactives ----------
export const scenes = [
  { id: 'cabine', act: 1, place: 'c812', title: 'La cabine 812', ill: 'dp_s_cabine', w: 1000, h: 640, maxZoom: 6,
    hot: [
      { id: 'carnets', x: 170, y: 356, r: 40, zoom: 1.5, label: 'Les onze carnets', text: 'Un par année. Dedans, des prénoms, des anniversaires, des pointures. Et partout, dans les marges, de petites additions. **Le dernier carnet manque.** Il y a onze dos, et douze places.', sets: ['carnets_onze'] },
      { id: 'tasse', x: 286, y: 398, r: 28, zoom: 2, label: 'Un rond, sur le bureau', text: 'Onze ans de tasses ont dessiné un rond parfait dans le bois. **Il est sec.** Cette nuit, on n’a rien posé là.', sets: ['tasse_rond'] },
      { id: 'fenetre', x: 420, y: 196, r: 60, zoom: 1.5, label: 'La fenêtre', text: 'La mer, d’un bord à l’autre. Et un petit mot, collé sur la vitre : « Ne rien mettre devant, merci. » Le nez contre le verre, on voit loin, à gauche, à droite. **Rien ne bouche la vue.**', sets: ['fenetre_mer'] },
      { id: 'calendrier', x: 609, y: 166, r: 28, zoom: 3, label: 'Un petit calendrier', text: 'Dimanche 18 avril est entouré deux fois. En dessous, en tout petit : « **9 h — leur dire. Mettre le beau gilet.** »', sets: ['calendrier_dire'] },
      { id: 'bouton', x: 640, y: 392, r: 26, zoom: 2.5, label: 'Un gros bouton', text: 'La couverture chauffante. Il va de 0 à 5. Il est sur 5. Un vieux morceau de ruban adhésif le tenait sur 0 : **on l’a arraché pour pouvoir le tourner.** Elle ne s’en servait jamais.', sets: ['bouton_ruban'] },
      { id: 'pantoufles', x: 566, y: 580, r: 34, zoom: 2.5, label: 'Les pantoufles', text: 'Vous les retournez. Du sel, blanc, en croûte. Il en tombe un peu dans votre main. Placé sous scellé « sel ».', item: 'sel' },
      { id: 'numero', x: 890, y: 236, r: 32, zoom: 2, label: 'Le numéro de la porte', text: 'Il n’est pas vissé, à cause des travaux. Il se décroche d’un doigt. **Prenez-le en main** : vous pouvez l’examiner en 3D. Placé sous scellé « numéro ».', item: 'numero' }
    ] },
  { id: 'canot', act: 2, place: 'dehors', dark: true, beam: 15, title: 'Sous la bâche, dans le noir', ill: 'dp_s_canot', w: 1000, h: 640,
    hot: [
      { id: 'coussin', x: 270, y: 400, r: 42, label: 'Un coussin brodé', text: 'Des points de croix, très de travers : « **Bureau. Frapper avant d’entrer.** » Il garde encore la forme de quelqu’un.', sets: ['coussin_bureau'] },
      { id: 'biscuits', x: 150, y: 540, r: 34, label: 'Une boîte orange', text: 'Des biscuits de survie, à moitié mangés. Il y a de l’écriture dans le couvercle. **Prenez-la en main** : vous pouvez l’examiner en 3D. Placée sous scellé « boîte ».', item: 'biscuits' },
      { id: 'trousse', x: 480, y: 540, r: 40, label: 'La trousse de secours', text: 'Vide. Des pansements partout, un sifflet, un petit miroir. Les pansements sont alignés sur un mètre, comme un chemin. **Elle a cherché jusqu’au bout du banc.** Elle n’a pas touché au sifflet. Elle croyait qu’on allait l’aider.', sets: ['trousse_vide'] },
      { id: 'ongle', x: 664, y: 568, r: 24, label: 'Quelque chose de bleu', text: 'Entre deux planches, un faux ongle, bleu nuit, tout neuf. **Il y a un peu de peau dessous.** Placé sous scellé « ongle ».', item: 'ongle' },
      { id: 'alarme', x: 846, y: 330, r: 34, label: 'La boîte noire', text: 'Une petite boîte, un voyant éteint. Sous le voyant, un interrupteur : « Alarme — en cas d’ouverture de la trousse. » **Quelqu’un l’a coupée à la main.** Cela a dû sonner une seconde ou deux.', sets: ['alarme_coupee'] },
      { id: 'fente', x: 560, y: 200, r: 34, label: 'Une fente dans la bâche', text: 'Vous collez votre œil. De l’autre côté de la vitre, à trois mètres, un lit, un bureau, une petite lampe. **On voit très bien la cabine vide.** À 23 h 40, quelqu’un y dormait en ronflant, et ici, juste ici, on ne respirait plus.', sets: ['fente_lit'] }
    ] },
  { id: 'bureau', act: 3, place: 'bureau', title: 'Le bureau de l’hôtel — cinq minutes', ill: 'dp_s_bureau', w: 1000, h: 640, maxZoom: 6, timed: 300, retimed: 180,
    intro: 'La commandante vous donne cinq minutes : Cordélia Mornay dit au revoir aux passagers, un par un. Elle embrasse très vite.', closed: 'On entend un rire, dans le couloir, puis le froissement d’une robe. Vous sortez par l’office. Vous pourrez revenir trois minutes, plus tard.',
    hot: [
      { id: 'robe', x: 180, y: 300, r: 60, zoom: 1.5, label: 'La robe à paillettes', text: 'Bleue, magnifique. L’ourlet est raide de sel. Une longue trace orange monte jusqu’au genou, **comme lorsqu’on enjambe quelque chose de fraîchement peint.**', sets: ['robe_orange'] },
      { id: 'chaussures', x: 180, y: 566, r: 36, zoom: 2, label: 'Les escarpins', text: 'Bleus aussi. Le talon gauche est abîmé. Sous la semelle, quelque chose de dur s’est coincé. Placés sous scellé « escarpins ».', item: 'chaussures' },
      { id: 'ongles', x: 420, y: 410, r: 28, zoom: 3, label: 'Une petite boîte transparente', text: '« Dix faux ongles, bleu nuit. » Vous comptez. Vous recomptez. **Il y en a neuf.**', sets: ['ongles_neuf'] },
      { id: 'corbeille', x: 400, y: 570, r: 40, zoom: 1.5, label: 'La corbeille dorée', text: 'Des serpentins, un programme, et quatre morceaux de papier quadrillé. Vous les remettez dans l’ordre. **C’est la page qui manquait au carnet.** Au dos, une goutte de quelque chose a fait un petit rond. Du champagne, ou autre chose.', sets: ['corbeille_page'] },
      { id: 'tampon', x: 620, y: 412, r: 26, zoom: 3, label: 'Du papier à en-tête', text: '« Embruns Conseil — étude du service. » Trois feuilles : l’étude complète. La première dit : « Le service est bon. » La deuxième : « Il pourrait être meilleur. » **La troisième est une facture.**', sets: ['tampon_embruns'] },
      { id: 'villa', x: 730, y: 170, r: 40, zoom: 2, label: 'Une photo de maison', text: '« Villa Les Paillettes, vue mer. » Au dos, un plan des chambres. Sur l’une d’elles, elle a écrit : « **Pour maman.** » C’est barré, avec une date, il y a un an. Elle a continué quand même.', sets: ['villa_maman'] },
      { id: 'micro', x: 850, y: 400, r: 28, zoom: 2.5, label: 'Un petit micro sans fil', text: 'La pile est morte. Au dos, un voyant : marche, arrêt. **Il est resté sur « marche ».** Toute la soirée, il est monté et descendu avec elle.', sets: ['micro_marche'] }
    ] }
];

// ---------- Scellés et labo (résultats en moins de 20 minutes) ----------
export const items = [
  { id: 'numero', act: 1, name: 'Numéro de porte 812', desc: 'Une plaque de laiton, avec un crochet. Elle pendait un peu de travers.' },
  { id: 'sel', act: 1, name: 'Sel des pantoufles', desc: 'Une croûte blanche, prise sous les semelles de Célestine Quéméner.' },
  { id: 'cle', act: 1, name: 'Toute petite clé', desc: 'Trouvée dans la poche du gilet. Une étiquette, d’une écriture ronde : « bureau ».' },
  { id: 'biscuits', act: 2, name: 'Boîte de biscuits de survie', desc: 'Orange, cabossée, à moitié vide. Quelqu’un a écrit dans le couvercle.' },
  { id: 'ongle', act: 2, name: 'Faux ongle bleu', desc: 'Tombé entre deux planches. Il est neuf, et il ne s’est pas décollé tout seul.' },
  { id: 'chaussures', act: 3, name: 'Escarpins bleus', desc: 'Trouvés dans le bureau de l’hôtel, sous la robe à paillettes.' }
];
export const lab = [
  { item: 'numero', act: 1, delay: 6, title: 'Numéro de porte', sets: ['numero_miel'], result: 'La matière qui colle, au dos, est du **miel**, avec un peu de menthe. Sur le crochet, de la peinture fraîche de deux couleurs : celle du pont 8, et une autre, un peu plus foncée.' },
  { item: 'sel', act: 1, delay: 8, title: 'Sel des pantoufles', sets: ['sel_mer'], result: 'Du sel de mer, séché au vent. Il y a dedans un minuscule éclat de **peinture orange**. Dans les cabines, rien n’est orange.' },
  { item: 'ongle', act: 2, delay: 9, title: 'Faux ongle', sets: ['ongle_peau'], result: 'De la colle posée samedi soir. Dessous, un peu de peau, arrachée quand l’ongle s’est accroché au bord. **Il y a de quoi faire un test ADN.**' },
  { item: 'chaussures', act: 3, delay: 6, title: 'Escarpins', sets: ['chaussures_biscuit'], result: 'Sous la semelle : du sel, de la peinture orange, et **une miette de biscuit de survie**, écrasée. On n’en sert pas au gala.' }
];

// ---------- Preuves en 3D ----------
const ORA = '#e8842c', ORAD = '#b85f14', CREAM = '#f2ead6', BRASS = '#cda348';
export const objects3d = [
  { id: 'numero', act: 1, item: 'numero', name: 'Le numéro de la porte', view: [-16, 12],
    intro: 'Du laiton, un crochet, trois chiffres. On le voit toujours de face. Retournez-le.',
    parts: [
      { k: 'box', at: [0, 0, 0], size: [150, 84, 8], color: BRASS }, { k: 'box', at: [0, 40, 0], size: [156, 6, 12], color: '#a8812f' }, { k: 'box', at: [0, -40, 0], size: [156, 6, 12], color: '#a8812f' },
      { k: 'ring', at: [0, 58, 0], r: 14, t: 3.6, color: '#8a8f96' }, { k: 'cyl', at: [-62, 26, 0], r: 5, h: 10, seg: 20, rot: [90, 0, 0], color: '#6d5520' }, { k: 'cyl', at: [62, 26, 0], r: 5, h: 10, seg: 20, rot: [90, 0, 0], color: '#6d5520' }
    ],
    decals: [
      { p: [0, -2, 4.6], n: [0, 0, 1], text: '812', size: 54, bold: true, color: '#3a2a08' },
      { p: [0, 14, -4.6], n: [0, 0, -1], text: 'PONT 8', size: 13, bold: true, color: '#5c4514' }, { p: [0, -4, -4.6], n: [0, 0, -1], text: 'à revisser après peinture', size: 8, color: '#5c4514' },
      { p: [38, -20, -4.6], n: [0, 0, -1], path: 'M-15,-5 Q-6,-14 6,-10 Q17,-5 13,5 Q4,13 -8,9 Q-19,5 -15,-5 Z', fill: '#e0a02acc' }, { p: [38, -20, -4.8], n: [0, 0, -1], path: 'M-7,2 Q-6,-6 1,-6 Q7,-5 6,3 M-4,3 Q-3,-3 1,-3 Q4,-2 3,4', stroke: '#8a5a10', w: 1.2 }
    ],
    marks: [
      { id: 'chiffres', p: [0, 0, 6], n: [0, 0, 1], zoom: 1.2, label: 'Les trois chiffres', text: 'Un beau 812, bien astiqué. C’est Nilo Sarmento qui les fait briller, tous les lundis. **Il y a une trace de doigts en travers, et ce n’est pas une trace de chiffon.**', sets: ['numero_doigts'] },
      { id: 'crochet', p: [0, 72, 0], n: [0, 0.6, 0.8], zoom: 1.4, key: true, label: 'Le crochet', text: 'De la peinture fraîche, de deux couleurs différentes. **Ce numéro a été accroché à deux portes, cette nuit.**', sets: ['numero_deux'] },
      { id: 'miel', p: [38, -20, -6], n: [0, 0, -1], zoom: 1.4, key: true, label: 'Une tache, au dos', text: 'Cela colle, et cela sent bon. Au milieu, une belle empreinte de pouce, trop floue pour servir. **La personne qui l’a décroché avait du sucre sur les doigts.**', sets: ['numero_tache'] }
    ] },
  { id: 'biscuits', act: 2, item: 'biscuits', name: 'La boîte de biscuits', view: [-18, 18],
    intro: 'Elle a servi de tiroir, de table et de garde-manger. Regardez dans le couvercle, derrière, et même dessous : on y a écrit partout, et pas toujours la même personne.',
    parts: [
      { k: 'box', at: [0, -16, 0], size: [140, 70, 84], color: ORA }, { k: 'box', at: [0, 17, 0], size: [128, 4, 72], color: '#6b3a10' }, ...[-42, -14, 14].map((x) => ({ k: 'box', at: [x, 20, 8], size: [22, 8, 34], color: '#d9b06a' })),
      { k: 'box', at: [0, 62, -40], size: [140, 84, 6], color: ORA }, { k: 'cyl', at: [-50, 20, -40], r: 4, h: 22, seg: 16, rot: [0, 0, 90], color: '#8a8f96' }, { k: 'cyl', at: [50, 20, -40], r: 4, h: 22, seg: 16, rot: [0, 0, 90], color: '#8a8f96' }, { k: 'box', at: [0, 10, 43], size: [22, 14, 5], color: '#8a8f96' }
    ],
    decals: [
      { p: [0, -12, 42.4], n: [0, 0, 1], text: 'BISCUITS', size: 21, bold: true, color: '#fff7e6' }, { p: [0, -32, 42.4], n: [0, 0, 1], text: 'DE SURVIE', size: 15, bold: true, color: '#fff7e6' },
      { p: [0, 86, -36.6], n: [0, 0, 1], text: '14 payés, 11 reçus.', size: 12, bold: true, color: '#3a1d04' }, { p: [0, 68, -36.6], n: [0, 0, 1], text: 'Recompter.', size: 13, bold: true, color: '#3a1d04' }, { p: [0, 50, -36.6], n: [0, 0, 1], text: 'Recompter encore.', size: 12, bold: true, color: '#3a1d04' },
      { p: [0, 70, -43.4], n: [0, 0, -1], text: 'Laisser au suivant', size: 13, color: '#fff7e6' }, { p: [0, 52, -43.4], n: [0, 0, -1], text: 'la moitié du paquet.', size: 13, color: '#fff7e6' },
      { p: [0, -51.4, 6], n: [0, -1, 0], text: 'Rempli par nous, tous les mois.', size: 8.5, bold: true, color: '#fff7e6' }, { p: [0, -51.4, -8], n: [0, -1, 0], text: 'Ne rien lui dire.', size: 8.5, bold: true, color: '#fff7e6' }
    ],
    marks: [
      { id: 'couvercle', p: [0, 62, -36], n: [0, 0, 1], zoom: 1.3, key: true, label: 'Dans le couvercle', text: '« 14 payés, 11 reçus. Recompter. Recompter encore. » L’écriture est ronde, et le crayon appuie de plus en plus fort. **Elle avait trouvé quelque chose, et elle espérait s’être trompée.**', sets: ['biscuits_compte'] },
      { id: 'dos', p: [0, 60, -44], n: [0, 0, -1], zoom: 1.2, label: 'Derrière le couvercle', text: '« Laisser au suivant la moitié du paquet. » C’est la consigne officielle. Elle l’a soulignée. En marge : « **C’est la meilleure phrase du bateau.** »', sets: ['biscuits_suivant'] },
      { id: 'dessous', p: [0, -52, 0], n: [0, -1, 0], zoom: 1.3, key: true, label: 'Dessous', text: 'Une autre écriture, puis dix autres encore. « **Rempli par nous, tous les mois. Ne rien lui dire.** » Elle croyait voler des biscuits. On les lui apportait.', sets: ['biscuits_nous'] }
    ] },
  { id: 'tirelire', act: 3, piece: 'C04', name: 'La tirelire de l’équipage', view: [-22, 16],
    intro: 'Elle a passé trois ans sur une étagère du réfectoire. Deux cent dix personnes y ont mis une pièce tous les jours. Une seule l’a retournée.',
    parts: [
      { k: 'box', at: [0, -22, 0], size: [190, 40, 56], color: '#f1ece0' }, { k: 'box', at: [0, -46, 0], size: [170, 10, 46], color: '#b3382c' }, { k: 'box', at: [104, -16, 0], size: [20, 26, 34], color: '#f1ece0' },
      { k: 'box', at: [-8, 8, 0], size: [130, 20, 42], color: CREAM }, { k: 'box', at: [-4, 26, 0], size: [100, 16, 34], color: '#f7f2e6' },
      { k: 'cyl', at: [-30, 50, 0], r: 13, h: 34, seg: 32, color: '#c8402f' }, { k: 'cyl', at: [22, 50, 0], r: 13, h: 34, seg: 32, color: '#c8402f' }, { k: 'cyl', at: [22, 67.5, 0], r: 13.4, h: 3, seg: 32, color: '#2b2b30' }, { k: 'cyl', at: [-30, 67.5, 0], r: 13.4, h: 3, seg: 32, color: '#2b2b30' }, { k: 'box', at: [22, 69.4, 0], size: [18, 1.6, 4], color: '#d9b45c' },
      ...[-66, -40, -14, 12, 38].map((x) => ({ k: 'ball', at: [x, 8, 21], r: [5, 5, 2], color: '#3f78a0' }))
    ],
    decals: [
      { p: [0, -14, 28.6], n: [0, 0, 1], text: 'Pour la 812.', size: 13, bold: true, color: '#23405c' }, { p: [0, -30, 28.6], n: [0, 0, 1], text: '40 centimes par jour. Chut !', size: 10, color: '#23405c' },
      { p: [0, -20, -28.6], n: [0, 0, -1], text: 'L’AMARANTE', size: 17, bold: true, color: '#23405c' },
      { p: [0, -51.6, 12], n: [0, -1, 0], text: 'Je sais, mes petits.', size: 14, bold: true, color: '#fff4dc' }, { p: [0, -51.6, -4], n: [0, -1, 0], text: 'Merci.', size: 14, bold: true, color: '#fff4dc' }, { p: [0, -51.6, -17], n: [0, -1, 0], text: 'C. Q., mars 2029', size: 9, color: '#fff4dc' }
    ],
    marks: [
      { id: 'etiquette', p: [0, -22, 30], n: [0, 0, 1], zoom: 1.2, key: true, label: 'L’étiquette', text: '« Pour la 812. 40 centimes par jour. Chut ! » **Deux cent dix personnes, qui font les lits, la vaisselle et les moteurs.** Aucune n’a jamais oublié.', sets: ['tirelire_etiquette'] },
      { id: 'fente', p: [22, 71, 0], n: [0, 1, 0], zoom: 1.4, label: 'La fente, dans la cheminée', text: 'Le bois est tout poli, à force. Plus de deux cent mille pièces sont passées par là. **Sur le bord, quelqu’un a collé un bout de feutrine, pour qu’elles tombent sans bruit.**', sets: ['tirelire_fente'] },
      { id: 'dessous', p: [0, -53, 0], n: [0, -1, 0], zoom: 1.3, key: true, label: 'Dessous', text: '« Je sais, mes petits. Merci. C. Q., mars 2029. » **Elle l’a su le premier mois.** Elle l’a écrit là où personne ne regarderait, pour ne pas mentir tout à fait.', sets: ['tirelire_sait'] }
    ] }
];

// ---------- Écoutes téléphoniques ----------
const LEGAL = 'Écoute autorisée par la commandante Priscille Boavela, seule autorité en mer, de 6 h à 10 h.';
export const taps = [
  { id: 'ecoute1', act: 1, piece: 'A07', title: 'Écoute n° 1 — la cabine 814', date: 'Dimanche, 6 h 12', dur: '1 min 02', from: '78 14 (cabine 814)', to: '70 06 (cuisines)', legal: LEGAL,
    ask: 'Quelle phrase dit où était vraiment le baron, et à quelles heures ?', key: 3,
    why: '**De dix heures et quart à minuit et demi, il faisait la vaisselle.** Le baron ment sur le casino, mais pas sur le reste. En cuisine, quelqu’un pourra le confirmer.', sets: ['tap_plonge'] },
  { id: 'ecoute2', act: 2, piece: 'B03', title: 'Écoute n° 2 — la passerelle', date: 'Dimanche, 7 h 08', dur: '1 min 18', from: '70 01 (passerelle)', to: '70 04 (machines)', legal: LEGAL,
    ask: 'Quelle phrase donne la vraie vitesse du navire, et les heures ?', key: 3,
    why: '**Dix-huit nœuds, de 22 h 30 à 23 h.** Le journal de la passerelle est faux. Pour lire l’heure sur un compteur de milles, il faudra se servir de celui des machines.', sets: ['tap_vitesse'] },
  { id: 'ecoute3', act: 3, piece: 'C01', title: 'Écoute n° 3 — la loge', date: 'Dimanche, 8 h 05', dur: '1 min 04', from: '70 03 (loge)', to: 'un téléphone sans nom', legal: LEGAL,
    ask: 'Quelle phrase dit pourquoi quelqu’un dormait dans la 712 ?', key: 2,
    why: '**Ludmila Orsini croyait à une farce.** On lui avait parlé d’étoiles. À la fin, on entend un froissement : la voix sans nom porte quelque chose qui brille.', sets: ['tap_farce'] }
];

// ---------- Relevé bancaire ----------
export const banks = [
  { id: 'mornay', act: 3, piece: 'C03', title: 'Le relevé de Cordélia Mornay',
    intro: 'Quatorze lignes, trois mois et demi. La plupart sont celles de tout le monde. Comparez avec ce qu’elle vous a dit (A13, C10), et avec le prix du service (C02, C07).',
    ask: 'Cochez toutes les lignes qui contredisent Cordélia Mornay, ou qui montrent où va l’argent.',
    bad: {
      1: 'Premier virement d’Embruns Conseil : 7 200 €. Une société qu’elle dit connaître « vaguement ».',
      3: 'Deuxième virement, le même montant : 3 € × 300 passagers × 8 nuits.',
      7: 'Elle paie les frais annuels d’Embruns Conseil. On ne paie pas les frais d’une société qui n’est pas à soi.',
      8: 'Troisième virement de 7 200 €.',
      10: 'Un acompte de 21 000 € pour une villa, avec un salaire de 2 900 €.',
      11: 'Quatrième virement. Un par croisière.'
    },
    fine: { 0: 'Son salaire. Rien d’étrange.', 5: 'Un dîner de Saint-Valentin. Une seule entrée, un seul dessert. Rien d’étrange, un peu de peine.', 13: 'La robe et les faux ongles. C’est cher, mais c’est honnête. La robe parlera ailleurs.' },
    okText: 'Tout est là : quatre virements, une société, une villa. **Trois euros par personne et par nuit : personne ne remarque trois euros. Sauf une caissière.**', sets: ['releve_lu'] }
];

// ---------- Examen du corps par vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Célestine Quéméner', docName: 'Dr Solveig Loisel, médecin de bord', from: 'l’infirmerie, entre deux seaux ; vous tenez la caméra', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3, ill: 'dp_body', w: 1000, h: 640,
    intro: [L('loisel', 'Vous m’entendez ? Tenez bon, monsieur, visez le seau. … Pardon, pas vous. J’ai trente malades et le roulis. Vous serez mes yeux. J’ai le temps pour quatre examens. Je l’aimais beaucoup, alors allons-y doucement. Choisissez.')],
    zones: [
      { id: 'poignet', x: 452, y: 222, label: 'Le poignet droit', key: true, sets: ['poignet_marque'], lines: [L('loisel', 'Une marque ronde, comme un bracelet. Quelqu’un l’a tenue. Pas pour lui faire mal. Pour l’arrêter. … On tient le poignet d’un enfant qui va toucher un four, comme cela.')] },
      { id: 'ongles', x: 566, y: 452, label: 'La main gauche', key: true, sets: ['ongles_orange'], lines: [L('loisel', 'Quelque chose sous les ongles. Approchez. C’est… orange ? De la peinture, je crois. Je vais regarder de plus près, je vous envoie mon rapport dans une heure. Célestine, ma belle, où es-tu allée te promener ?')] },
      { id: 'poche', x: 690, y: 398, label: 'La poche du gilet', key: true, item: 'cle', lines: [L('loisel', 'Pas de gouttes. Elle les avait toujours là. Toujours. Regardez au fond. … Une petite clé ? Avec une étiquette ? « Bureau ». Elle n’avait pas de bureau, que je sache.')] },
      { id: 'jambes', x: 846, y: 336, label: 'Les jambes', key: true, sets: ['jambes_assise'], lines: [L('loisel', 'Tiens. Quand le cœur s’arrête, le sang descend, tout simplement. Ici, il est descendu dans les pieds. Une dame morte dans son lit ne ressemble pas à cela. **Elle est restée assise, longtemps, après.**')] },
      { id: 'gilet', x: 566, y: 300, label: 'Le gilet', sets: ['gilet_sel'], lines: [L('loisel', 'De la laine, onze boutons, tous différents. Elle les gagnait aux cartes. Il est tout raide, sur le côté. Passez le doigt. Goûtez. Mais si, goûtez. … Du sel ?')] },
      { id: 'visage', x: 206, y: 344, label: 'Le visage', sets: ['visage_etonne'], lines: [L('loisel', 'Elle n’a pas l’air d’avoir eu peur. Elle a l’air étonnée. Comme quand le compte n’est pas bon. … Excusez-moi une seconde. C’est le roulis.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
export const contacts = [
  { id: 'commandante', num: '70 00', name: 'Priscille Boavela, commandante',
    scripts: [
      { when: { act: 3 }, sets: ['commandante_banque'], lines: [L('priscille', 'Boavela. La banque a répondu, par satellite. J’ai lu la page trois fois. J’ai dîné à côté de cette ligne-là, hier soir. Je lui ai resservi du champagne.')] },
      { when: { act: 2 }, lines: [L('priscille', 'Boavela. Vingt-six ans que je navigue, et l’on a réussi à me perdre une passagère sans la faire sortir du navire. Continuez. Je vous rappelle bientôt.')] },
      { lines: [L('priscille', 'Boavela. Je n’ai pas dormi, mais je ne dors jamais beaucoup : j’ai cinq cents personnes au-dessus de l’eau. Une de moins, ce matin. Je n’aime pas compter à l’envers.')] }
    ] },
  { id: 'infirmerie', num: '70 05', name: 'Dr Solveig Loisel, infirmerie',
    scripts: [{ lines: [L('loisel', 'Infirmerie ! Si vous vomissez, faites le 1. Si vous enquêtez, écoutez bien : mettez vos trouvailles sous scellé, écran « Scellés et labo ». L’automate analyse tout seul, et vous prévient. Quand un objet se prend en main, tournez-le. Et pour l’ADN, je n’ai qu’une cartouche. Une seule !')] }] },
  { id: 'cuisine', num: '70 06', name: 'Chef Baptistin, cuisines',
    scripts: [{ sets: ['cuisine_plonge'], lines: [L('baptistin', 'Cuisines ! Monsieur Aymé ? Une perle. Il lave, il essuie, il chante. De dix heures et quart à minuit et demi, il n’a pas quitté l’évier. Six témoins, et quatre cents assiettes qui n’ont pas de raison de mentir. … Vous savez que j’avais une poule, au départ ? Une belle poule. Disparue.')] }] },
  { id: 'galerie', act: 2, num: '70 08', name: 'Galerie photo',
    scripts: [{ sets: ['galerie_nuit'], lines: [L('photographe', 'La dame de la 640 ? De 22 h 20 à 23 h 15. Elle a tout pris, onze ans de photos. Je lui ai demandé si elle voulait un cadre. Elle m’a demandé si j’avais une photo où sa tante regardait vers la terre. J’ai cherché. Je n’en avais pas.')] }] },
  { id: 'amelia', act: 3, num: '73 19', name: 'Une couchette du pont 3',
    scripts: [{ sets: ['amelia_dit'], lines: [L('sys', 'On décroche. On entend un seau que l’on pousse du pied.'), L('amelia', 'Allô ? Je ne suis pas là. Mon petit-fils m’a dit de dire cela. … Vous êtes ceux qui cherchent pour lui ? Il est resté avec moi, à l’infirmerie, tout le temps de la chanson. On l’entendait, d’en bas. J’étais très malade. C’était la plus belle soirée de ma vie.')] }] },
  { id: 'nilo', num: '70 07', name: 'Nilo Sarmento, office du pont 8',
    scripts: [
      { when: { flag: 'nilo_libre' }, sets: ['nilo_souvenir'], lines: [L('nilo', 'C’est Nilo. La commandante m’a rendu mon téléphone. J’ai repensé à une chose. Samedi matin, Mme Célestine m’a demandé un stylo rouge. Elle n’utilise jamais de rouge. Elle a dit : « C’est pour une addition qui n’est pas polie. »')] },
      { lines: [L('sys', 'Ça sonne à l’office du pont 8. On a demandé à Nilo Sarmento de ne plus répondre. On entend quelqu’un plier quelque chose, tout près de l’appareil. Il faudrait que quelqu’un prenne sa défense.')] }
    ] },
  { id: 'cordelia', num: '70 02', name: 'Cordélia Mornay, bureau de l’hôtel', scripts: [{ lines: [L('cordelia', 'Bureau de l’hôtel, le sourire est compris ! … Ah, c’est vous. Mais le sourire est toujours compris.')] }] },
  { id: 'ludmila', num: '70 03', name: 'Ludmila Orsini, loge', scripts: [{ lines: [L('ludmila', 'Mi, mi, mi… Oui ? Je ne parle pas avant midi. C’est écrit dans mon contrat.')] }] },
  { id: 'ursule', num: '70 04', name: 'Ursule Ferreira, machines', scripts: [{ lines: [L('ursule', 'Machines ! Parlez fort ! … Non, il n’y a pas d’écho. C’est la pompe.')] }] },
  { id: 'emilien', num: '70 01', name: 'Émilien Vallon, passerelle', scripts: [{ lines: [L('emilien', 'Passerelle. Rien à signaler. Vraiment rien. Pourquoi, on vous a dit quelque chose ?')] }] },
  { id: 'gwenaelle', num: '76 40', name: 'Gwenaëlle Quéméner, cabine 640', scripts: [{ lines: [L('gwenaelle', 'Oui ? … Excusez-moi. Une seconde, j’ai cru que c’était elle. Elle m’appelait le dimanche. Je ne décrochais pas.')] }] },
  { id: 'aymeric', num: '78 14', name: 'Aymeric de Saint-Fiacre, cabine 814', scripts: [{ lines: [L('aymeric', 'Ici le baron. Vous me prenez au bain. Au bain de… au bain.')] }] },
  { id: 'c812', num: '78 12', name: 'Cabine 812, répondeur', scripts: [{ lines: [L('celestine', 'Célestine Quéméner. Je suis sortie, et j’ai éteint la lampe. Si c’est pour une addition, laissez les chiffres. Si c’est pour un chagrin, venez, c’est ouvert.'), L('sys', 'Bip. Un seul message, laissé cette nuit à 1 h 02. On n’entend personne parler. Seulement un froissement, comme du papier de Noël, puis quelqu’un qui raccroche.')] }] }
];

// ---------- Téléphone : messages reçus pendant la partie ----------
const CO = { from: 'priscille', fromName: 'Priscille Boavela, commandante', num: '70 00' };
const DO = { from: 'loisel', fromName: 'Dr Solveig Loisel', num: '70 05' };
const APPEL = L('priscille', 'Je résume. Un enfant l’a vue dormir à 23 h 40. À 5 h 30, elle était morte. Entre les deux, au pont 8, il n’y avait que Nilo Sarmento, et ses gouttes étaient dans son chariot. Tout le monde me dit que c’est clair. En mer, quand l’eau est très claire, c’est qu’on est trop près des rochers.');
export const msgs = [
  { id: 'commandante_call', act: 1, trig: { after: 3 }, kind: 'call', ...CO,
    variants: [
      { if: 'ep15:solved', lines: [L('priscille', 'Priscille Boavela, commandante. J’ai regardé la liste des passagers, et j’ai téléphoné à une juge qui ne dort jamais. Elle m’a dit : « Ils retournent les objets. » Alors retournez-moi ce navire.'), APPEL] },
      { lines: [L('priscille', 'Priscille Boavela, commandante. Vous avez quatre heures, un navire entier, et le droit d’écouter ses téléphones. Je n’ai jamais signé ce papier-là de ma vie.'), APPEL] }
    ] },
  { id: 'tap1_sms', act: 1, trig: { after: 5 }, kind: 'sms', ...CO,
    text: 'Première écoute : à 6 h 12, la cabine 814 a appelé les cuisines, en parlant très bas. Écran « Écoutes téléphoniques », ou pièce A07. Écoutez, puis relevez la phrase qui compte. Une seule.' },
  { id: 'au1_call', act: 1, trig: { after: 7 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'loisel', fromName: 'Dr Solveig Loisel (appel vidéo)', num: '70 05',
    text: 'Le docteur vous appelle en vidéo : entrez dans la cabine 812, et tenez la caméra pendant qu’elle examine Célestine Quéméner. Vous choisissez quatre examens.' },
  { id: 'cabine_sms', act: 1, trig: { after: 10 }, kind: 'sms', from: 'nilo', fromName: 'Nilo Sarmento', num: '70 07',
    text: 'La cabine 812 est ouverte (écran « Carte », puis « Examiner »). On va bientôt me prendre mon téléphone. Si vous passez devant le hublot du couloir, il y a une plante. Un demi-verre. Elle s’appelle Gérard. Mme Célestine disait qu’il fallait lui parler.' },
  { id: 'cuisine_sms', act: 1, trig: { after: 15 }, kind: 'sms', from: 'baptistin', fromName: 'Chef Baptistin', num: '70 06',
    text: 'Ici la cuisine, poste 70 06. Le petit Désiré ne mange plus. Il dit qu’il l’a vue dormir. Je le crois : il ne sait pas mentir, il ne sait même pas faire une sauce. Relisez bien ce qu’il a écrit. Il compte quand il a peur.' },
  { id: 'numero_sms', act: 1, trig: { item: 'numero' }, kind: 'sms', ...DO,
    text: 'Le numéro de porte est dans vos scellés. Vous pouvez le prendre en main : écran « Preuves en 3D ». Faites-le tourner avec le doigt, approchez-vous, et regardez le dos. Pour un malade, je fais pareil.' },
  { id: 'ar_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...CO,
    text: 'Vos relevés ont servi : la cabine 712, telle que Désiré l’a vue à 23 h 40, est dans vos téléphones, écran « Réalité augmentée ». Tenez-vous à la porte, comme lui. Et rappelez-vous qu’il a seize ans.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...CO,
    text: 'La commandante vous appelle : elle veut savoir où vous en êtes, tout de suite. Décrochez.' },
  { id: 'celestine_voice', act: 2, trig: { after: 8 }, kind: 'voice', from: 'celestine', fromName: 'Célestine Quéméner (message laissé samedi, 21 h 30)', num: '78 12',
    lines: [L('celestine', 'Commandante, c’est la 812. Je voudrais cinq minutes, demain à neuf heures, avec le micro du réfectoire. Ce n’est pas une plainte. C’est un cadeau, mais il y a un peu de monde à l’intérieur. J’ai prévenu la personne concernée. Je crois qu’elle va très bien se conduire. Les gens se conduisent bien, quand on leur laisse une soirée. Bonne nuit, commandante. Mettez votre écharpe.')] },
  { id: 'galerie_sms', act: 2, trig: { after: 11 }, kind: 'sms', from: 'photographe', fromName: 'Galerie photo', num: '70 08',
    text: 'Galerie photo, poste 70 08. On me dit que vous cherchez où étaient les gens hier soir. J’ai une caméra, et elle s’ennuie. Appelez-moi au sujet de la cabine 640.' },
  { id: 'biscuits_voice', act: 2, trig: { item: 'biscuits' }, kind: 'voice', from: 'emilien', fromName: 'Émilien Vallon (message vocal)', num: '70 01',
    lines: [L('emilien', 'C’est la passerelle. Vous avez trouvé la boîte, dans son… enfin, là-bas. Regardez dessous, s’il vous plaît. C’est nous. Elle ne doit pas… Non. C’est bête. Vous pouvez regarder, maintenant.')] },
  { id: 'nilo_sms', act: 2, trig: { flag: 'nilo_libre' }, kind: 'sms', from: 'nilo', fromName: 'Nilo Sarmento', num: '70 07',
    text: 'C’est Nilo. On m’a rendu mon téléphone : le 70 07. La commandante m’a dit : « Restez à bord. » Je n’ai jamais entendu une plus belle phrase. Gérard va bien.' },
  { id: 'tap3_sms', act: 3, trig: { after: 1 }, kind: 'sms', ...CO,
    text: 'Deux choses. La loge vient d’appeler un téléphone sans nom : troisième écoute (C01). Et la banque a répondu : un relevé de compte, quatorze lignes (C03, écran « Relevé bancaire »). Cochez ce qui ne va pas. Il y a six lignes à trouver.' },
  { id: 'amelia_sms', act: 3, trig: { after: 3 }, kind: 'sms', from: 'nilo', fromName: 'Nilo Sarmento', num: '70 07',
    text: 'Je ne vous ai pas tout dit. Il y a quelqu’un, au pont 3. Poste 73 19. Laissez sonner longtemps, elle a le mal de mer. Et parlez-lui gentiment : elle croit que c’est normal, de dormir à deux dans une couchette.' },
  { id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: 'cordelia', from: 'cordelia', fromName: 'Grand Salon (vidéo)', num: '70 02',
    text: 'Cordélia Mornay accepte de répéter sa version devant une caméra. Elle a choisi la lumière elle-même. Écoutez, et interrompez-la avec la bonne preuve au bon moment.' },
  { id: 'cordelia_voice', act: 3, trig: { after: 9 }, kind: 'voice', from: 'cordelia', fromName: 'Cordélia Mornay (message vocal)', num: '70 02',
    lines: [L('cordelia', 'C’est le bureau de l’hôtel. Je voulais vous dire… Au réfectoire, il y a une étagère, à gauche de la porte. Il y a un petit bateau en bois dessus. Je l’ai vidé tous les premiers du mois, pendant trois ans. Je ne l’ai jamais retourné. Vous l’avez retourné, vous ? … Non. Ne me dites pas.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...CO,
    text: '8 h. Mi-temps. On voit la terre, si l’on sait où regarder. Les passagers font leurs valises. On vient de me demander si l’on pouvait garder les peignoirs.' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...CO,
    text: '9 h 50. Les amarres sont prêtes. Il me faut votre accusation complète. J’ai demandé à mes machines d’aller un peu moins vite. On ne m’a pas demandé pourquoi. On m’a répondu : cot.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...CO,
    text: '10 h. Nous sommes à quai. Portez quand même votre accusation (pénalité de 15 points). Vite : j’entends déjà les valises.' }
];

// ---------- Journal (entre les enveloppes) ----------
export const news = [
  { act: 2, channel: 'CANAL AMARANTE', anchor: 'Mirabelle Costa', title: 'Édition de 7 h : « Partie dans son sommeil »', ill: 'df_tv', params: { head: 'PARTIE DANS SON SOMMEIL', sub: 'La doyenne du bord est morte cette nuit', channel: 'CANAL AMARANTE' },
    ticker: ['Arrivée à Port-Alizé à 10 h', 'Mer calme, 26 degrés dans les cabines', 'Perdu : une chaussure de bal, gauche'],
    lines: [
      L('mirabelle', 'Bonjour à tous, il est sept heures. Célestine Quéméner, 84 ans, notre passagère de la 812, s’est éteinte cette nuit dans son lit.'),
      L('mirabelle', 'À 23 h 40, un mousse lui avait porté sa tisane au pont 8. Elle dormait paisiblement. Ses gouttes ont été retrouvées dans le chariot du garçon de cabine.'),
      L('mirabelle', 'On la disait très riche. Il faut l’être, n’est-ce pas, pour vivre onze ans sur un paquebot.')
    ],
    claims: [
      { t: 'À 23 h 40, le mousse est entré dans la cabine 812.', false: true, why: 'Faux : 42 marches et un tapis vert (A14, A08). Il était un pont plus bas.' },
      { t: 'Les gouttes étaient dans le chariot de Nilo Sarmento.', false: false, why: 'Vrai : c’est dans le rapport (A01). Reste à savoir qui les y a mises.' },
      { t: 'Une lampe était allumée dans la 812, à 23 h 40.', false: true, why: 'Faux : le compteur n’a rien vu de 21 h 40 à 0 h 55 (A12).' },
      { t: 'Célestine Quéméner vivait à bord depuis onze ans.', false: false, why: 'Vrai : son guide et le journal du bord le disent (A08, A11).' },
      { t: 'Elle s’est éteinte dans son lit.', false: true, why: 'Faux : de la peinture orange sous les ongles, du biscuit de survie dans la poche (B01).' },
      { t: 'La vaisselle de la tisane a disparu.', false: false, why: 'Vrai : les cuisines l’ont noté (A09).' }
    ] },
  { act: 3, channel: 'CANAL AMARANTE', anchor: 'Mirabelle Costa', title: 'Édition de 8 h 30 : « Jusqu’au dernier centime »', ill: 'df_tv', params: { head: '« JUSQU’AU DERNIER CENTIME »', sub: 'La directrice hôtelière remercie l’équipage', channel: 'CANAL AMARANTE' },
    ticker: ['La terre est en vue', 'Le chef cherche toujours sa poule', 'Rendez-vous sur le pont à 10 h'],
    lines: [
      L('mirabelle', 'Il est huit heures et demie. Cordélia Mornay nous a parlé, entre deux au revoir. Le service, payé par chacun de vous, est reversé à l’équipage jusqu’au dernier centime.'),
      L('mirabelle', 'Elle n’a pas quitté le Grand Salon de la soirée. Elle pleurait derrière le rideau, comme toujours, pendant l’air de Ludmila Orsini.'),
      L('mirabelle', 'Le lieutenant Vallon nous confirme une traversée parfaite : vingt nœuds, du début à la fin.')
    ],
    claims: [
      { t: 'Le service est entièrement reversé à l’équipage.', false: true, why: 'Faux : 14 € payés (C02), 11 € reçus (C07).' },
      { t: 'Cordélia Mornay n’a pas quitté le Grand Salon.', false: true, why: 'Faux : son micro était au pont 7 de 22 h 40 à 22 h 54 (C06).' },
      { t: 'À 22 h 50, Ludmila Orsini était sur scène.', false: false, why: 'Vrai : la régie l’a enregistrée sans interruption (C13).' },
      { t: 'Le navire a gardé une vitesse constante.', false: true, why: 'Faux : 18 nœuds de 22 h 30 à 23 h (B12, B03).' },
      { t: 'Il y a 210 membres d’équipage.', false: false, why: 'Vrai : c’est écrit sur la note de bord (C02) et sur l’avis de 2029 (C08).' },
      { t: 'La nièce de Célestine Quéméner dormait pendant le gala.', false: true, why: 'Faux : elle achetait des photos (B13).' }
    ] }
];

// ---------- Trajets (plan A04) ----------
const EDGES = [
  ['escalier', 'salon', 1], ['escalier', 'loge', 1], ['escalier', 'bureau', 1], ['escalier', 'cuisine', 1], ['escalier', 'galerie', 1], ['escalier', 'infirmerie', 1],
  ['escalier', 'c640', 2], ['escalier', 'c712', 2], ['escalier', 'canot', 2], ['escalier', 'machines', 2], ['escalier', 'c812', 3], ['escalier', 'c814', 3], ['escalier', 'office', 3], ['escalier', 'passerelle', 5],
  ['c712', 'canot', 1], ['canot', 'c812', 4]
];
function travelFor(ids, edges = EDGES) {
  const d = {}; for (const a of ids) { d[a] = {}; for (const b of ids) d[a][b] = a === b ? 0 : Infinity; }
  for (const [a, b, m, back = m] of edges) if (d[a] && d[b]) { d[a][b] = m; d[b][a] = back; }
  return d;
}
function finish(d) {
  const ids = Object.keys(d);
  for (const k of ids) for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  for (const a of ids) for (const b of ids) if (d[a][b] === Infinity) delete d[a][b];
  return d;
}

// ---------- Frise de la soirée ----------
const S = ['22:30', '22:50', '23:10', '23:40'];
const FP = [['escalier', 'Escalier de service'], ['canot', 'Canot de sauvetage'], ['c712', 'Cabine 712'], ['c812', 'Cabine 812'], ['c814', 'Cabine 814'], ['c640', 'Cabine 640'], ['office', 'Office du pont 8'], ['salon', 'Grand Salon'], ['loge', 'Loge'], ['bureau', 'Bureau de l’hôtel'], ['cuisine', 'Cuisines'], ['galerie', 'Galerie photo'], ['infirmerie', 'Infirmerie'], ['machines', 'Salle des machines'], ['passerelle', 'Passerelle']];
const pr = (place, act, text, flags) => ({ place, act, text, ...(flags ? { flags } : {}) });
const cl = (place, src, act = 1) => ({ place, src, act });
const row = (truths, proofs = {}, claims = {}) => Object.fromEntries(S.map((s, i) => [s, { truth: truths[i], proof: proofs[s] || [], claim: claims[s] || null }]));
const all = (f) => Object.fromEntries(S.map((s) => [s, f(s)]));
export const frise = {
  act: 3, slots: S, goal: ['celestine', 'cordelia'],
  intro: 'Samedi 17 avril, de 22 h 30 à 23 h 40 : où était **vraiment** chacun ? Les micros, les canots et les compteurs ont meilleure mémoire que les gens.',
  people: [['celestine', 'Célestine Quéméner (la victime)'], ['cordelia', 'Cordélia Mornay'], ['ludmila', 'Ludmila Orsini'], ['nilo', 'Nilo Sarmento'], ['aymeric', 'Aymeric de Saint-Fiacre'], ['emilien', 'Émilien Vallon'], ['ursule', 'Ursule Ferreira'], ['gwenaelle', 'Gwenaëlle Quéméner']].map(([id, name]) => ({ id, name })),
  places: FP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(FP.map(([id]) => id))),
  cells: {
    celestine: row(['canot', 'canot', 'canot', 'canot'], {
      '22:30': [pr('canot', 2, 'la bâche s’ouvre au loch 1 632, et sa cabine reste fermée et noire (B04, B02, A12).')],
      '22:50': [pr('canot', 2, 'elle arrache la trousse de secours au loch 1 646 (B04, B12).')],
      '23:10': [pr('canot', 2, 'elle est morte, et le canot ne se rouvre qu’au loch 1 685, après minuit (B04).')],
      '23:40': [pr('canot', 2, 'elle est morte, et le canot ne se rouvre qu’au loch 1 685, après minuit (B04, B01).')]
    }, { '23:40': cl('c812', 'le rapport de la directrice hôtelière') }),
    cordelia: row(['salon', 'canot', 'salon', 'salon'], {
      '22:30': [pr('salon', 3, 'son micro est au Grand Salon, et il est ouvert (C06).')],
      '22:50': [pr('canot', 3, 'son micro capte l’antenne du pont 7 (C06), et sa robe est tachée de peinture orange (C05).')],
      '23:10': [pr('salon', 3, 'son micro est revenu au Grand Salon, et il est ouvert depuis 23 h 04 (C06).')],
      '23:40': [pr('salon', 3, 'elle tire la tombola, micro ouvert (C06, A11).')]
    }, all(() => cl('salon', 'son audition'))),
    ludmila: row(['loge', 'salon', 'loge', 'c712'], {
      '22:50': [pr('salon', 3, 'elle chante sans interruption (C13).')],
      '23:40': [pr('c712', 3, 'elle le dit elle-même au téléphone (C01) : elle ronflait en si bémol.')]
    }, { '22:50': cl('salon', 'son audition', 2), '23:10': cl('loge', 'son audition', 2), '23:40': cl('loge', 'son audition', 2) }),
    nilo: row(['escalier', 'infirmerie', 'escalier', 'escalier'], {
      '22:50': [pr('infirmerie', 3, 'il tient un seau devant une caméra (C12).')]
    }, all(() => cl('office', 'son audition'))),
    aymeric: row(['cuisine', 'cuisine', 'cuisine', 'cuisine'], all(() => [pr('cuisine', 3, 'il fait la plonge de 22 h 15 à 0 h 30 (C13).')])),
    emilien: row(['passerelle', 'passerelle', 'passerelle', 'passerelle'], all(() => [pr('passerelle', 3, 'il n’a pas quitté l’homme de barre (C13).')]), all(() => cl('passerelle', 'son audition', 2))),
    ursule: row(['machines', 'machines', 'machines', 'machines'], { '22:30': [pr('machines', 3, 'la porte étanche est fermée, et elle est derrière (C13).')], '22:50': [pr('machines', 3, 'la porte étanche est fermée, et elle est derrière (C13).')], '23:10': [pr('machines', 3, 'la porte étanche est fermée, et un œuf est noté à 23 h 05 (C13).')] }, all(() => cl('machines', 'son audition', 2))),
    gwenaelle: row(['galerie', 'galerie', 'galerie', 'c640'], { '22:30': [pr('galerie', 2, 'elle achète des photos (B13).')], '22:50': [pr('galerie', 2, 'elle paie son premier paquet de photos à 22 h 49 (B13).')], '23:10': [pr('galerie', 3, 'la caméra la filme jusqu’à 23 h 15 (C13).')] }, all(() => cl('c640', 'son audition', 2)))
  }
};

// ---------- Confrontations ----------
const TOT = 'Vous n’avez encore rien pour étayer ce point : il vous faut une preuve (énigme ou pièce).';
export const confront = [
  { id: 'vitesse', act: 2, a: 'emilien', b: 'ursule', title: 'Émilien Vallon face à Ursule Ferreira : vingt ou dix-huit ?',
    intro: 'Le plus haut et le plus bas du navire. Ils se parlent vingt fois par jour, et ils ne s’étaient pas vus depuis Noël. Il cligne des yeux, à cause de la suie. Elle, à cause du jour.',
    outro: 'Elle lui tend un œuf, enveloppé dans un chiffon. « Pour la photo, dit-elle. Je n’ai rien d’autre. » Il lui montre l’écran. Elle met ses lunettes. Elle regarde très longtemps une tache grise.',
    tooEarly: TOT,
    rounds: [
      { a: 'Vingt nœuds. Vitesse constante. C’est écrit.', b: 'C’est écrit, oui. Dans le journal des gens qui ont une fenêtre.',
        opts: [
          { t: 'L’un de vous a une mauvaise montre.', reply: [L('ursule', 'Ma montre va très bien. Elle est attachée à six mille chevaux.')] },
          { t: 'À minuit, il manque un mille au loch (B12). Vous avez ralenti.', ok: true, sets: ['vitesse_mille'], reply: [L('emilien', '… Un mille. J’ai cru que personne ne compterait.', true), L('ursule', 'Il y avait une dame, à bord, qui comptait tout.')] },
          { t: 'Vingt ou dix-huit, quelle importance ?', reply: [L('ursule', 'Deux nœuds. C’est la différence entre un salaire et un mensonge.')] }
        ] },
      { a: 'J’avais une bonne raison.', b: 'Il avait une excellente raison. Elle mesurait vingt mètres.',
        opts: [
          { t: 'Une baleine, et son petit (B03). Vous avez éteint la promenade.', ok: true, sets: ['vitesse_baleine'], reply: [L('emilien', 'De 22 h 30 à 23 h. Elle nageait à notre droite. Le petit suivait de l’autre côté. Je ne pouvais pas passer entre les deux.', true), L('ursule', 'Il m’a appelée en chuchotant. Comme si elle pouvait l’entendre.')] },
          { t: 'Une panne ?', reply: [L('ursule', 'Dans MES machines ?')] },
          { t: 'Un pari ?', reply: [L('emilien', 'Je ne parie jamais. Je n’ai pas le pied assez sûr.')] }
        ] },
      { a: 'Alors c’est ma faute. J’ai fait le noir.', b: 'Ne dis pas de bêtises.',
        opts: [
          { t: 'Oui, c’est votre faute.', reply: [L('emilien', '[Il hoche la tête. Il attendait qu’on le lui dise.]')] },
          { t: 'Le noir n’a tué personne. Quelqu’un a coupé l’alarme du canot à la main (B04).', ok: true, sets: ['vitesse_alarme'], reply: [L('ursule', 'À la main. Tu entends, mon petit ? Ce n’est pas la nuit, qui a des mains.'), L('emilien', 'Prenez ma vitesse, alors. La vraie. Si elle peut servir à quelque chose.', true)] },
          { t: 'On ne le saura jamais.', reply: [L('ursule', 'Si. Avec un crayon.')] }
        ] }
    ] },
  { id: 'farce', act: 3, a: 'ludmila', b: 'cordelia', title: 'Ludmila Orsini face à Cordélia Mornay : dix minutes',
    intro: 'Elles ont fait quarante galas ensemble. L’une présente, l’autre salue. Elles s’installent, sans y penser, dans le bon ordre : la chanteuse à droite, la présentatrice à gauche. Personne n’applaudit.',
    outro: 'Ludmila Orsini se lève. Arrivée à la porte, elle se retourne, comme on fait au théâtre. Et puis elle ne dit rien. C’est la seule fois, en trente ans de carrière. Cordélia Mornay regarde ses mains : neuf ongles bleus, et un tout nu.',
    tooEarly: TOT,
    rounds: [
      { a: 'Tu m’avais dit : dix minutes, pour les étoiles.', b: 'Ma pauvre Ludmila. Tu mélanges avec un de tes opéras.',
        opts: [
          { t: 'C’était un bel opéra ?', reply: [L('ludmila', 'Le livret était mauvais.')] },
          { t: 'L’écoute de 8 h 05 est très claire (C01). « Tu as été parfaite. »', ok: true, sets: ['farce_ecoute'], reply: [L('cordelia', '[Elle sourit encore. Le sourire est resté, mais elle est partie.]'), L('ludmila', 'Parfaite. Tu m’as dit cela pendant qu’elle était à dix mètres.', true)] },
          { t: 'Vous étiez deux à savoir.', reply: [L('ludmila', 'Non. Une à savoir. Et une à ronfler.')] }
        ] },
      { a: 'Comment aurais-je ouvert la 712 ? Je n’ai pas de passe.', b: 'Demandez à Nilo. Il en a un.',
        opts: [
          { t: 'Nilo a prêté le sien, peut-être.', reply: [L('ludmila', 'Nilo ? Il m’aurait demandé pourquoi. Et il serait venu m’apporter un oreiller.')] },
          { t: 'Il n’existe que deux passes (A06), et à 23 h 22 Nilo raccompagnait une vieille dame. Le vôtre a servi (B02).', ok: true, sets: ['farce_passe'], reply: [L('ludmila', 'Elle me l’a glissé dans la main, pendant les bravos. Je l’ai rendu après le bouquet final.', true), L('cordelia', 'On prête tout, dans le spectacle.')] },
          { t: 'La porte était peut-être ouverte.', reply: [L('cordelia', 'Voilà ! Exactement. Quelle bonne idée.')] }
        ] },
      { a: 'Pourquoi moi, Cordélia ?', b: 'Parce que tu ne poses jamais de questions sur les autres.',
        opts: [
          { t: 'Pendant que Désiré la regardait dormir, vous tiriez la tombola devant trois cents personnes (A11). Il vous fallait une heure où vous étiez en scène.', ok: true, sets: ['farce_alibi'], reply: [L('cordelia', 'Vingt-trois heures quarante. J’avais le numéro 212 à la main. Un parapluie. Je me suis dit : voilà, maintenant, elle est vivante.', true), L('ludmila', '… Je n’avais jamais joué une morte. Je ne savais pas que j’en jouais une.')] },
          { t: 'Vous êtes bonne actrice.', reply: [L('ludmila', 'Je voudrais bien ne pas l’être.')] },
          { t: 'Elle avait besoin d’une perruque.', reply: [L('cordelia', 'Il m’en reste quinze à admirer.')] }
        ] }
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Théodora Vasquin, avocate de la défense', bonus: 3,
  intro: 'Le tribunal de Port-Alizé siège dans le Grand Salon, parce que le palais de justice est en travaux de peinture. Il reste des serpentins. Me Théodora Vasquin a le mal de mer, bien que le navire soit à quai. Quatre objections : répondez avec les bonnes preuves.',
  outro: 'La commandante referme le registre. « Les preuves concordent. » Me Théodora Vasquin demande un citron. Un vieux monsieur en tablier lui en apporte un, coupé en quatre, sur une assiette impeccable. Elle regarde l’assiette. « C’est la première chose propre que je vois dans ce dossier », dit-elle.',
  rounds: [
    { objection: '« À 23 h 40, la victime était vivante. Un enfant l’a vue ! Et ma cliente était sur scène. »',
      opts: [
        { t: 'Les enfants ne savent pas compter.', reply: [L('avocat', 'Celui-ci, si. Quarante-deux marches. C’est bien ce qui m’inquiète.')] },
        { t: 'Il a vu Ludmila Orsini, en perruque, un pont trop bas : 42 marches, un tapis vert (A14, A08, C01).', ok: true, reply: [L('avocat', 'Alors, à 23 h 40, la victime… Non, ne me dites pas. J’ai compris. Je retire. Un citron, s’il vous plaît.')] },
        { t: 'La scène était mal éclairée.', reply: [L('avocat', 'Trois projecteurs, un lustre et une robe à paillettes !')] }
      ] },
    { objection: '« Nilo Sarmento aussi avait un passe. Et les gouttes ! Pourquoi pas lui ? »',
      opts: [
        { t: 'Il plie trop bien les serviettes.', reply: [L('avocat', 'J’ai un cygne dans ma poche. Il me l’a offert. Cela ne prouve rien.')] },
        { t: 'À 22 h 50, il est filmé à l’infirmerie, à trois minutes du canot (C12, A04).', ok: true, reply: [L('avocat', 'Avec un seau. Je l’ai vu, le film. Je l’ai très bien compris, le film. Je retire.')] },
        { t: 'Sa grand-mère le défend.', reply: [L('avocat', 'Elle m’a aussi donné des biscuits pour le mal de mer. Elle est très forte.')] }
      ] },
    { objection: '« Vous dites 22 h 50. Le journal de bord donne 22 h 48 ! À 22 h 48, rien ne prouve rien ! »',
      opts: [
        { t: 'Le lieutenant a menti sur la vitesse. Avec 18 nœuds au lieu de 20, le loch 1 646 tombe à 22 h 50 (B04, B12, B03).', ok: true, reply: [L('avocat', '[Elle refait le calcul. Elle devient verte.] C’est juste. Et pourquoi a-t-il menti ? … Une baleine ? C’est la meilleure excuse que j’aie jamais entendue, et elle ne sert même pas à ma cliente.')] },
        { t: 'Deux minutes, ce n’est rien.', reply: [L('avocat', 'Trois euros non plus, ce n’est rien. Demandez à la partie civile.')] },
        { t: 'Votre montre avance.', reply: [L('avocat', 'Ma montre est à l’heure. C’est mon estomac qui avance.')] }
      ] },
    { objection: '« Elle n’a rien fait ! Elle le dit elle-même : elle n’a rien fait ! »',
      opts: [
        { t: 'C’est vrai.', reply: [L('avocat', 'Merci ! … Pourquoi me regardez-vous comme cela ?')] },
        { t: 'Elle a pris le flacon, tenu le poignet et coupé l’alarme (B01, B04). Son ongle est resté dans le canot (C05).', ok: true, reply: [L('avocat', '[Elle regarde sa cliente. Sa cliente regarde la scène vide.] Cela fait trois choses. La défense se tait. Elle va prendre l’air, elle aussi.')] },
        { t: 'Elle a surtout très bien présenté le gala.', reply: [L('avocat', 'On me l’a dit. J’aurais aimé y être, plutôt qu’ici.')] }
      ] }
  ]
};

// ---------- Film de la nuit ----------
const F = (t, k, tags, narr) => ({ t, ill: 'dp_frame', params: { k }, tags, narr });
export const replay = {
  title: 'La nuit rejouée', credits: 'D’après l’enquête menée à bord de L’Amarante. Le petit guide est de Célestine Quéméner. La photo floue est d’Émilien Vallon.', witnesses: [],
  frames: [
    F('Mars 2029', 'tirelire', ['hint:secret'], 'Deux cent dix personnes, autour d’un bateau en bois. Quarante centimes chacune. « Chut ! » Derrière la porte, une vieille dame qui venait emprunter du sucre repart sur la pointe des pieds.'),
    F('Samedi 17 avril 2032, 21 h 41', 'sortie', ['hint:details', 'hint:canot'], 'Elle éteint la lampe, comme toujours. Elle a mis son gilet et ses pantoufles. Elle va au bureau. Cela fait onze ans qu’elle croit que personne ne le sait.'),
    F('22 h 36', 'chant', ['chrono'], 'Le rideau se lève. Ludmila Orsini respire. Derrière elle, dans le noir, une robe bleue s’en va. Elle a vingt-huit minutes. Le temps d’une chanson.'),
    F('22 h 40', 'baleine', ['hint:loch', 'chrono'], 'Au-dessus, un jeune homme éteint toutes les lumières, et le navire ralentit. Une ombre immense passe contre la coque. Puis une plus petite. « Regarde, regarde, regarde. »'),
    F('22 h 50', 'gouttes', ['acc:qui', 'acc:comment', 'acc:ou', 'acc:quand', 'hint:cause', 'hint:loch', 'frise:cordelia:22:50', 'frise:celestine:22:50'], '« Dites-le-leur vous-même, ma petite. » Et puis sa main sur sa poitrine. Le flacon est là, à trente centimètres, dans une autre main. Un compteur avance : 1 646 milles. En bas, on applaudit déjà.'),
    F('23 h 04', 'coulisses', ['acc:complice', 'hint:endormie', 'frise:cordelia:23:10'], 'Le contre-ut, les bravos. Deux femmes se croisent dans les coulisses. L’une pleure de joie. L’autre lui glisse une carte dans la main. « Une farce, Ludmila. Dix minutes. »'),
    F('23 h 40', 'tisane', ['acc:mise', 'hint:marches', 'hint:cabine', 'hint:fenetre', 'hint:endormie', 'frise:ludmila:23:40', 'frise:celestine:23:40'], 'Quarante-deux marches. Un mousse de seize ans pose une tasse sans un bruit. La dame ronfle comme une chanson. Il remonte sa couverture. Dehors, derrière la vitre, un ventre orange se balance.'),
    F('23 h 41', 'tombola', ['acc:mise', 'frise:cordelia:23:40'], 'Numéro 212 ! Un parapluie ! Trois cents personnes rient. Cordélia Mornay regarde l’horloge du salon. Maintenant, tout le monde sait que Célestine Quéméner est vivante.'),
    F('0 h 52', 'fauteuil', ['acc:mise', 'hint:details'], 'Des petites roues, dans un couloir. Une vieille dame en gilet, la tête penchée, et une robe qui froisse. Derrière une porte, un faux baron en tablier sourit : elle rentre bien tard.'),
    F('0 h 56', 'couverture', ['acc:mise', 'hint:details'], 'Une couverture tirée jusqu’au menton. Un bouton tourné à fond. Elle essuie les lunettes, les pose, et se trompe de côté. Dans le chariot d’à côté, entre deux savons, elle laisse un flacon.'),
    F('Il y a deux ans', 'trois', ['acc:pourquoi', 'hint:service', 'hint:nom'], 'Trois euros. Elle les a pris un soir, pour voir. Personne n’a rien dit. Elle a attendu une croisière, puis une autre. Ce n’est pas difficile, de voler les gens qui vous disent bonjour. Il suffit de ne pas compter.'),
    F('Dimanche, 9 h', 'gateau', ['chrono', 'hint:secret'], 'On a déplié la banderole. On a coupé le gâteau en deux cent onze parts. Un garçon de cabine lit une lettre à voix haute. Quelqu’un retourne la tirelire. Personne n’a plus faim, et tout le monde mange, parce qu’elle aurait demandé.')
  ]
};

// ---------- Les mécaniques communes ----------
// 1. Test ADN express : une seule cartouche.
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 2, title: 'Test ADN — le faux ongle', item: 'ongle', delay: 12, cost: 10, power: 'morgue',
    intro: 'L’infirmerie n’a qu’une seule cartouche. Elle peut comparer la peau restée sous l’ongle à **une seule personne** : résultat en 12 minutes. L’ongle s’est arraché dans le canot, pendant la soirée.',
    missing: 'Il faut d’abord trouver de quoi faire le test : fouillez sous la bâche, au pont 7.',
    candidates: [
      { id: 'cordelia', name: 'Cordélia Mornay', sub: 'Directrice hôtelière (a un passe hôtel)', match: true, sets: ['adn_cordelia'], result: '**Correspondance.** C’est la peau de Cordélia Mornay. Elle est montée dans ce canot. Celui où, dit-elle, elle n’a jamais mis les pieds « de la vie ».' },
      { id: 'ludmila', name: 'Ludmila Orsini', sub: 'Cantatrice (porte aussi des faux ongles)', result: `${no} Les ongles de Ludmila Orsini sont vrais. Elle en est très fière, et elle a demandé que ce soit noté.` },
      { id: 'nilo', name: 'Nilo Sarmento', sub: 'Garçon de cabine (a un passe hôtel)', result: `${no} Nilo Sarmento a les mains d’un homme qui lave quarante baignoires par jour.` },
      { id: 'gwenaelle', name: 'Gwenaëlle Quéméner', sub: 'Nièce de la victime', result: `${no} L’automate signale un lointain cousinage avec la victime. Rien de plus.` },
      { id: 'emilien', name: 'Émilien Vallon', sub: 'Lieutenant (tient le registre des canots)', result: `${no} Émilien Vallon se ronge les ongles, surtout à quai.` },
      { id: 'ursule', name: 'Ursule Ferreira', sub: 'Chef mécanicienne', result: `${no} L’automate signale de la graisse, et une plume.` }
    ] }
];

// 2. Réalité augmentée : la cabine 712, à 23 h 40.
export const ar = [
  { id: 'c712', act: 2, title: 'Réalité augmentée — la cabine 712, à 23 h 40', w: 3000, h: 1000, vw: 1000, fov: 120, at: 'Reconstitution d’après les traces — samedi 17 avril, 23:40', atShort: 'À 23 h 40',
    intro: 'Vous êtes debout au milieu de la cabine. Pointez votre téléphone (ou faites glisser), et passez d’aujourd’hui à 23 h 40. Regardez avec les yeux de quelqu’un qui n’est jamais venu.',
    now: { ill: 'dp_ar', params: { t: 'now' } }, then: { ill: 'dp_ar', params: { t: 'then' } },
    hot: [
      { id: 'fenetre', x: 700, y: 450, r: 96, key: true, label: 'La fenêtre', text: 'Un ventre orange, énorme, tout contre la vitre. La nuit, avec une seule petite lampe, cela ressemble à la lune. **Dans la 812, on verrait la mer.**', sets: ['ar_fenetre'] },
      { id: 'plateau', x: 1130, y: 560, r: 74, key: true, label: 'Le plateau', text: 'Une théière qui fume, une tasse, un sucre. Désiré en a mis deux, puis il en a remis un dans sa poche. **Personne n’a touché à la tasse.** Célestine Quéméner, elle, la rendait toujours vide.', sets: ['ar_plateau'] },
      { id: 'dame', x: 1720, y: 615, r: 96, key: true, label: 'La dame endormie', text: 'Des cheveux blancs sur l’oreiller, tournés vers le mur. La couverture monte et descend, très régulièrement. **Trop régulièrement : c’est une respiration de scène.**', sets: ['ar_dame'] },
      { id: 'pastilles', x: 1950, y: 620, r: 56, key: true, label: 'Sur la table de nuit', text: 'Un petit papier doré, plié en quatre. Une pastille au miel. **On soigne sa gorge, quand on doit s’en resservir une demi-heure plus tard.**', sets: ['ar_pastilles'] },
      { id: 'porte', x: 2340, y: 420, r: 60, key: true, label: 'Le numéro, sur la porte', text: 'À 23 h 40, il y a écrit **812**. Aujourd’hui, il y a écrit 712. Le clou est le même. Il a suffi d’un crochet.', sets: ['ar_porte'] },
      { id: 'tapis', x: 2360, y: 610, r: 70, key: true, label: 'Le tapis du couloir', text: 'Vert. On peut décrocher un numéro, un panneau, un cadre. **On ne décroche pas cinquante mètres de tapis.** C’est la seule chose qu’on n’avait pas pu changer, et un enfant l’a écrite à sa mère.', sets: ['ar_tapis'] }
    ] }
];

// 3. Plan 3D : trouver par où l'on est passé.
const PASS = ['cordelia', 'nilo'];
export const plan3d = [
  { id: 'navire', act: 2, title: 'Le navire en 3D', w: 600, h: 400,
    intro: 'Faites tourner le navire. En rouge, les deux seuls endroits filmés. Choisissez une personne, un départ et une arrivée : le plan vous dit si le passage existe, avec ses cartes et ses portes.',
    labels: { legend: 'filmé par une caméra', avoid: 'sans passer devant une caméra', avoidShort: 'sans caméra', unseen: 'sans être filmé', hub: 'Tourner le navire : cabines, ponts, passes et caméras' },
    floors: [{ id: 'bas', name: 'Ponts 3 et 4' }, { id: 'p5', name: 'Pont 5' }, { id: 'p7', name: 'Pont 7' }, { id: 'p8', name: 'Pont 8' }],
    rooms: [
      { id: 'infirmerie', floor: 'bas', name: 'Infirmerie', short: 'Infirmerie', x: 60, y: 100, w: 190, h: 120, cam: true }, { id: 'machines', floor: 'bas', name: 'Salle des machines', short: 'Machines', x: 300, y: 100, w: 230, h: 120 }, { id: 'refectoire', floor: 'bas', name: 'Réfectoire', short: 'Réfectoire', x: 60, y: 240, w: 270, h: 100 },
      { id: 'salon', floor: 'p5', name: 'Grand Salon', short: 'Salon', x: 40, y: 60, w: 170, h: 130 }, { id: 'loge', floor: 'p5', name: 'Loge', short: 'Loge', x: 220, y: 60, w: 100, h: 130 }, { id: 'bureau', floor: 'p5', name: 'Bureau de l’hôtel', short: 'Hôtel', x: 330, y: 60, w: 100, h: 130 }, { id: 'cuisine', floor: 'p5', name: 'Cuisines', short: 'Cuisines', x: 440, y: 60, w: 120, h: 130 },
      { id: 'couloir5', floor: 'p5', name: 'Couloir du pont 5', short: 'Couloir', x: 40, y: 196, w: 520, h: 36, blind: true }, { id: 'galerie', floor: 'p5', name: 'Galerie photo', short: 'Photos', x: 40, y: 238, w: 190, h: 100, cam: true }, { id: 'escalier', floor: 'p5', name: 'Escalier de service', short: 'Escalier', x: 440, y: 238, w: 120, h: 100, blind: true },
      { id: 'canot', floor: 'p7', name: 'Canot de sauvetage', short: 'Canot', x: 190, y: 30, w: 130, h: 50, blind: true }, { id: 'promenade', floor: 'p7', name: 'Promenade', short: 'Promenade', x: 40, y: 88, w: 520, h: 36, blind: true }, { id: 'c712', floor: 'p7', name: 'Cabine 712', short: '712', x: 190, y: 132, w: 130, h: 100 }, { id: 'c714', floor: 'p7', name: 'Cabine 714', short: '714', x: 326, y: 132, w: 130, h: 100 }, { id: 'couloir7', floor: 'p7', name: 'Couloir du pont 7 (tapis vert)', short: 'Couloir', x: 40, y: 238, w: 520, h: 40, blind: true },
      { id: 'c812', floor: 'p8', name: 'Cabine 812', short: '812', x: 190, y: 132, w: 130, h: 100 }, { id: 'c814', floor: 'p8', name: 'Cabine 814', short: '814', x: 326, y: 132, w: 130, h: 100 }, { id: 'office', floor: 'p8', name: 'Office du pont 8', short: 'Office', x: 462, y: 132, w: 98, h: 100 }, { id: 'couloir8', floor: 'p8', name: 'Couloir du pont 8 (tapis bleu)', short: 'Couloir', x: 40, y: 238, w: 520, h: 40, blind: true }
    ],
    doors: [
      ...[['salon', 125, 'du Grand Salon'], ['loge', 270, 'de la loge'], ['bureau', 380, 'du bureau de l’hôtel'], ['cuisine', 500, 'des cuisines']].map(([r, x, l]) => ({ id: 'd_' + r, floor: 'p5', a: 'couloir5', b: r, x, y: 193, who: 'all', label: 'Porte ' + l })),
      { id: 'd_gal', floor: 'p5', a: 'couloir5', b: 'galerie', x: 135, y: 235, who: 'all', label: 'Porte de la galerie photo' }, { id: 'd_esc5', floor: 'p5', a: 'couloir5', b: 'escalier', x: 500, y: 235, who: 'all', label: 'Porte de l’escalier de service' },
      { id: 'd_inf', floor: 'bas', a: 'escalier', b: 'infirmerie', x: 155, y: 97, who: 'all', label: 'Escalier, arrivée au pont 4' }, { id: 'd_ref', floor: 'bas', a: 'escalier', b: 'refectoire', x: 195, y: 237, who: 'all', label: 'Escalier, arrivée au pont 3' },
      { id: 'd_mac', floor: 'bas', a: 'escalier', b: 'machines', x: 415, y: 223, who: [], label: 'Porte étanche des machines', note: 'fermée de 22 h 20 à 23 h 40, samedi soir' },
      { id: 'd_esc7', floor: 'p7', a: 'escalier', b: 'couloir7', x: 530, y: 281, who: 'all', label: 'Escalier, palier du pont 7' }, { id: 'd_esc8', floor: 'p8', a: 'escalier', b: 'couloir8', x: 530, y: 281, who: 'all', label: 'Escalier, palier du pont 8' },
      { id: 'd_pro', floor: 'p7', a: 'couloir7', b: 'promenade', x: 508, y: 182, who: 'all', label: 'Porte de la promenade' }, { id: 'd_can', floor: 'p7', a: 'promenade', b: 'canot', x: 255, y: 84, who: 'all', label: 'La bâche du canot' },
      { id: 'd_712', floor: 'p7', a: 'couloir7', b: 'c712', x: 255, y: 235, who: PASS, label: 'Porte de la 712 (passe hôtel)' }, { id: 'd_714', floor: 'p7', a: 'couloir7', b: 'c714', x: 391, y: 235, who: PASS, label: 'Porte de la 714 (passe hôtel)' },
      { id: 'd_812', floor: 'p8', a: 'couloir8', b: 'c812', x: 255, y: 235, who: PASS, label: 'Porte de la 812 (passe hôtel)' }, { id: 'd_814', floor: 'p8', a: 'couloir8', b: 'c814', x: 391, y: 235, who: [...PASS, 'aymeric'], label: 'Porte de la 814' }, { id: 'd_off', floor: 'p8', a: 'couloir8', b: 'office', x: 511, y: 235, who: 'all', label: 'Porte de l’office' }
    ],
    cams: [{ floor: 'bas', x: 68, y: 108, cone: 'M68,108 L246,118 L246,216 L84,216 Z' }, { floor: 'p5', x: 48, y: 246, cone: 'M48,246 L226,254 L226,334 L64,334 Z' }],
    people: [
      { id: 'cordelia', name: 'Cordélia Mornay' }, { id: 'nilo', name: 'Nilo Sarmento' }, { id: 'ludmila', name: 'Ludmila Orsini' }, { id: 'aymeric', name: 'Aymeric de Saint-Fiacre' }, { id: 'ursule', name: 'Ursule Ferreira' }, { id: 'gwenaelle', name: 'Gwenaëlle Quéméner' }
    ],
    finds: [
      { id: 'f_cordelia', who: 'cordelia', from: 'salon', to: 'canot', avoid: true, sets: ['plan_cordelia'], label: 'Du Grand Salon au canot, sans caméra', text: 'Une minute jusqu’à l’escalier, deux jusqu’à la promenade (A04). Trois minutes à l’aller, trois au retour. L’air de Ludmila Orsini en dure vingt-huit (A11).' },
      { id: 'f_retour', who: 'cordelia', from: 'canot', to: 'c812', avoid: true, sets: ['plan_retour'], label: 'Du canot à la cabine 812, sans caméra', text: 'Quatre minutes, avec des petites roues (A04, B14). Il faut un passe hôtel pour ouvrir la 812 (A06).' },
      { id: 'f_nilo', who: 'nilo', from: 'office', to: 'canot', avoid: true, sets: ['plan_nilo'], label: 'De l’office au canot, sans caméra', text: 'Cinq minutes, et il a un passe (A06). Le passage existe. Il reste à savoir où Nilo Sarmento était vraiment : il ne plie pas des serviettes pendant trois heures (A10).' },
      { id: 'f_ludmila', who: 'ludmila', from: 'loge', to: 'c712', avoid: true, none: true, sets: ['plan_ludmila'], label: 'Ludmila Orsini ne peut pas ouvrir la 712', text: 'Elle n’a pas de passe (A06). Pourtant, la porte a été ouverte à 23 h 22, avec un passe hôtel (B02). **Quelqu’un le lui a prêté.** Il n’en existe que deux.' },
      { id: 'f_aymeric', who: 'aymeric', from: 'c814', to: 'c812', avoid: true, none: true, sets: ['plan_aymeric'], label: 'Aymeric de Saint-Fiacre ne peut pas entrer dans la 812', text: 'Il dort de l’autre côté du mur, mais il n’a pas de passe (A06).' }
    ] }
];

// 4. Appel de la commandante : réponses pressées, conséquences immédiates.
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commandante', ...CO,
    intro: [L('priscille', 'Boavela. J’ai trois questions, une main sur la barre, et la police du port sur l’autre ligne. Allez-y. Soyez brefs : j’ai aussi une ancre.')],
    outro: [L('priscille', 'Bien. Continuez. … Une chose encore. Elle m’avait tricoté une écharpe. Trop courte, comme toutes. J’ai dit que je ne pouvais pas la porter en uniforme. Je la porte. Voilà. Au travail.')],
    questions: [
      { q: 'Le mousse. Où est-il entré, à 23 h 40 ?',
        opts: [
          { t: 'Dans la cabine 812, comme il l’a dit.', min: 15, reply: [L('priscille', 'Avec un tapis vert ? J’ai choisi ces tapis moi-même. Recomptez les marches. Vous perdez un quart d’heure.')], fx: 'il faut tout recompter' },
          { t: 'Dans la 712, un pont plus bas. On avait changé les numéros.', ok: true, gain: 3, sets: ['chef_cabine'], reply: [L('priscille', 'On a trompé un enfant de seize ans avec un crochet et une plaque de laiton. Je vais le lui dire moi-même. Qu’il a très bien compté.')], fx: '+3 pts' },
          { t: 'Il a rêvé.', pts: 5, reply: [L('priscille', 'On ne rêve pas en portant un plateau. J’ai été mousse.')] }
        ] },
      { q: 'Célestine. J’écris qu’elle est morte dans quel endroit ?',
        opts: [
          { t: 'Dans la 712, alors.', pts: 5, reply: [L('priscille', 'Le docteur me parle de peinture orange et de biscuits de marin. Trouvez-moi cela dans une cabine.')] },
          { t: 'Dehors, dans un canot de sauvetage.', ok: true, gain: 3, sets: ['chef_canot'], reply: [L('priscille', '… Dans son bureau. Nous faisions semblant de ne pas savoir. Si nous avions su le dire, quelqu’un serait allé voir.')], fx: '+3 pts' },
          { t: 'Dans l’escalier.', pts: 5, reply: [L('priscille', 'Elle le montait mieux que moi.')] }
        ] },
      { q: 'La dernière. La police me demande si elle peut préparer les menottes pour Nilo Sarmento.',
        opts: [
          { t: 'Oui, il a un passe, et les gouttes.', pts: 8, reply: [L('priscille', 'Il a aussi un cygne sur chaque oreiller. Réfléchissez encore.')] },
          { t: 'On décidera à quai.', pts: 2, reply: [L('priscille', 'À quai, ce n’est plus moi qui décide.')] },
          { t: 'Non : cette mise en scène montre Célestine vivante au pont 8, là où il était seul. On ne fabrique pas un piège contre soi-même.', ok: true, gain: 3, min: -10, sets: ['nilo_libre'], reply: [L('priscille', 'C’est la première chose sensée que j’entends depuis cinq heures et demie. Je lui rends son téléphone, et je vous rends dix minutes : je vais faire un détour, et personne n’en saura rien.')], fx: 'Nilo Sarmento devient joignable, et vous regagnez dix minutes' }
        ] }
    ] }
];

// 5. Reconstitution avec les téléphones.
const WP = [['salon', 'Grand Salon'], ['escalier', 'Escalier de service'], ['infirmerie', 'Infirmerie'], ['canot', 'Canot de sauvetage'], ['c712', 'Cabine 712'], ['office', 'Office du pont 8']];
export const walk = [
  { id: 'chanson', act: 3, title: 'Reconstitution avec les téléphones : 22 h 36 – 23 h 04', scale: 2, start: '22:36', end: '23:04',
    intro: 'Le temps d’une chanson : vingt-huit minutes. Les deux personnes qui ont un passe hôtel, et celle qui chante. Les trajets prennent le temps du plan (A04).',
    cast: [{ id: 'cordelia', name: 'Cordélia Mornay' }, { id: 'nilo', name: 'Nilo Sarmento' }, { id: 'ludmila', name: 'Ludmila Orsini' }],
    places: WP.map(([id, name]) => ({ id, name })), travel: finish(travelFor(WP.map(([id]) => id))),
    starts: { cordelia: 'salon', nilo: 'office', ludmila: 'salon' },
    tests: [
      { id: 't_cordelia', c: 'cordelia', goal: true, sets: ['walk_cordelia'], title: 'Cordélia Mornay peut-elle quitter le salon à 22 h 37, être dans le canot à 22 h 50, et revenir au salon à 22 h 58 ?',
        need: [{ at: '22:50', place: 'canot' }, { at: '22:58', place: 'salon' }],
        okText: 'Possible, et il lui reste même six minutes pour se recoiffer. Trois minutes à l’aller, trois au retour. Entre les deux, le temps de regarder quelqu’un chercher.', koText: 'Pas réalisé dans cette scène : montez tout de suite, soyez dans le canot à 22 h 50, puis redescendez avant 22 h 58.' },
      { id: 't_nilo', c: 'nilo', goal: false, title: 'Nilo Sarmento peut-il être filmé à l’infirmerie à 22 h 48, être dans le canot à 22 h 50, et de nouveau à l’infirmerie à 22 h 52 ?',
        need: [{ at: '22:48', place: 'infirmerie' }, { at: '22:50', place: 'canot' }, { at: '22:52', place: 'infirmerie' }],
        okText: 'Possible ?', koText: 'Impossible : il faut trois minutes à l’aller, trois au retour, et il tenait un seau. Nilo Sarmento est innocent. Vous pouvez aller le lui dire. Frappez deux fois.' },
      { id: 't_ludmila', c: 'ludmila', goal: false, title: 'Ludmila Orsini peut-elle chanter au salon à 22 h 49, être dans le canot à 22 h 50, et chanter encore à 22 h 51 ?',
        need: [{ at: '22:49', place: 'salon' }, { at: '22:50', place: 'canot' }, { at: '22:51', place: 'salon' }],
        okText: 'Possible ?', koText: 'Impossible : trois cents personnes l’écoutaient, et la régie l’enregistrait. À 22 h 50, elle tenait un sol. Elle n’a pas tué. Elle a seulement dormi au mauvais endroit.' }
    ] }
];

// 6. Suspect qui craque en direct.
export const crack = [
  { id: 'cordelia', act: 3, suspect: 'cordelia', title: 'Interrogatoire filmé : Cordélia Mornay', bonus: 5, missPts: 2, missMin: 3,
    intro: 'Le Grand Salon, une caméra, un seul projecteur. Cordélia Mornay a demandé qu’on lui dise quand ça tourne. Ça tourne. Elle va mentir trois fois : interrompez-la pendant le mensonge, avec la preuve qui la contredit.',
    sets: ['cordelia_aveu', 'cordelia_micro', 'cordelia_robe', 'cordelia_releve'],
    deck: [['C02', 'La note d’un passager'], ['C06', 'Le micro de la présentatrice'], ['B13', 'Le reçu de la galerie photo'], ['C05', 'La robe et la page déchirée'], ['adn_cordelia', 'Résultat du test ADN'], ['A12', 'Le compteur de la 812'], ['C03', 'Le relevé de compte'], ['B08', 'Le registre des canots'],
      ['C04', 'La tirelire'], ['A09', 'Le cahier de la cuisine'], ['C12', 'La caméra de l’infirmerie'], ['C13', 'Tout le monde à bord'], ['C11', 'Le journal de 2021']],
    early: [L('cordelia', 'Attendez, attendez. On n’interrompt jamais une phrase avant la chute.')],
    late: [L('sys', 'Trop tard : elle a déjà souri à la caméra et changé de sujet. Faites-la recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'Un gala, c’est une mécanique. Chacun à sa place, à la seconde près.', lie: 'Pendant l’air de Ludmila, j’étais derrière le rideau. Je n’ai pas quitté le salon d’un pas.', proof: ['C06'],
        bad: [L('cordelia', 'C’est charmant, mais quel rapport avec mon rideau ?')] },
      { pre: 4, window: 9, pre_t: 'Célestine avait ses petites cachettes, paraît-il. Je l’ai appris ce matin, comme tout le monde.', lie: 'Un canot de sauvetage ? Moi ? Je n’y suis jamais montée de ma vie.', proof: ['C05', 'adn_cordelia'],
        bad: [L('cordelia', 'Je ne vois pas de canot là-dedans.')] },
      { pre: 4, window: 9, pre_t: 'L’équipage, c’est ma famille. Je me bats pour eux, tous les jours.', lie: 'Leur argent ? Reversé jusqu’au dernier centime. Je n’ai jamais touché un euro de tout cela.', proof: ['C03'],
        bad: [L('cordelia', 'Des papiers, toujours des papiers. Vous n’avez rien de plus gai ?')] }
    ],
    confession: [
      L('cordelia', '… Vous pouvez éteindre le projecteur ? Non ? Bon. Au début, c’était pour ma mère. Une maison, avec la mer. Trois euros par personne. Qui remarque trois euros ? Et puis maman est morte, et j’ai continué. Voilà. C’est la partie dont j’ai honte. Je n’avais même plus de raison.'),
      L('cordelia', 'Tous les premiers du mois, ils m’apportaient leur tirelire. Quarante centimes chacun, pour la vieille dame. Ils étaient si contents. Je comptais les pièces devant eux, et je disais : « Le compte est bon. » Je leur en prenais dix fois plus. Je disais : « Le compte est bon. »'),
      L('cordelia', 'Elle m’a prévenue d’abord. Avec un gâteau. « Vous avez jusqu’à demain, ma petite, c’est bien assez pour être courageuse. » Dans le canot, je l’ai suppliée. Et puis son cœur. Elle a tendu la main vers moi. Vers MOI. Elle croyait que je lui ouvrais le flacon. Elle a dit : « Merci. »'),
      L('cordelia', 'J’ai compté jusqu’à soixante. Et puis j’ai recommencé. Je n’ai rien fait. C’est cela que je n’arrive pas à… Je n’ai rien fait, et c’était tellement long. Ensuite, je suis redescendue, et j’ai fait tirer la tombola.')
    ] }
];

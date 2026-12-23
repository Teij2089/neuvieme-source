// Écoutes téléphoniques, preuves en 3D et relevés bancaires à analyser, ajoutés aux épisodes 1 à 14.
// Règles : rien de neuf dans l'histoire. Chaque ajout redit un fait déjà écrit dans une pièce ou un secret de suspect du même acte
// ou d'un acte antérieur ; aucun drapeau n'est posé, aucune solution ne change, aucun PDF n'est modifié.
// Ces contenus sont chiffrés acte par acte, comme le reste.
const L = (sp, t) => ({ sp, t });
const box = (at, size, color, rot) => ({ k: 'box', at, size, color, ...(rot ? { rot } : {}) });
const cyl = (at, r, h, color, rot, o = {}) => ({ k: 'cyl', at, r, h, color, ...(rot ? { rot } : {}), ...o });
const ring = (at, r, t, color, rot, o = {}) => ({ k: 'ring', at, r, t, color, ...(rot ? { rot } : {}), ...o });
const F = [90, 0, 0]; // cylindre couché, face vers l'observateur
const H = [0, 0, 90]; // cylindre couché, le long de x
const txt = (p, text, size, color = '#2a2a2a', n = [0, 0, 1], o = {}) => ({ p, n, text, size, color, bold: true, ...o });
const mk = (id, p, n, label, text, zoom = 1, key = true) => ({ id, p, n, label, text, zoom, key });
const obj = (id, act, name, intro, parts, decals, marks, o = {}) => ({ id, act, name, intro, view: [20, 16], parts, decals, marks, ...o });
const tap = (from, to, ask, lines, key, why, o = {}) => ({ id: 'ecoute', act: 3, title: `Écoute — ${from}`, date: 'Pendant l’enquête', dur: '0 min 50', from, to, ask, lines, key, why, ...o });
const ASK = 'Quelle phrase contredit ce que cette personne avait déclaré ?';
const interphone = (t) => ({ title: `Écoute — ${t}`, legal: 'Ligne intérieure, enregistrée automatiquement. Vous êtes chargés de l’enquête : vous avez le droit de l’écouter.' });

// Une clé simple : anneau, tige, dents, étiquette.
const key3 = (metal, tag, label, size = 11) => ({
  parts: [ring([-66, 0, 0], 26, 6, metal), cyl([10, 0, 0], 6.5, 100, metal, H), box([52, -15, 0], [10, 22, 7], metal), box([36, -12, 0], [10, 16, 7], metal), ring([-22, 0, 0], 8, 3, metal, [0, 90, 0]), box([-66, -66, 0], [74, 40, 4], tag), ring([-66, -36, 0], 9, 1.8, '#d9d2c0')],
  decals: [].concat(label).map((t, i, a) => txt([-66, -66 + (a.length > 1 ? 8 - i * 16 : 0), 2.4], t, size))
});

const K1 = key3('#a9a79f', '#f0dc8c', ['TRAPPE', 'chaufferie'], 12);
const K3 = key3('#b7a25c', '#f2d34a', ['BOX 14', 'chantier'], 13);

export const RETRO6 = {
  1: {
    taps: [tap('Paul Marsac', 'un confrère notaire', ASK, [
      L('Un confrère', 'Paul ? Il paraît qu’on vous a encore interrogé.'),
      L('paul', 'Ils veulent savoir où j’étais. J’ai répondu : chez moi, au lit.'),
      L('Un confrère', 'Et vous y étiez ?'),
      L('paul', 'Non. **J’étais à l’étude. De onze heures moins huit à deux heures et demie du matin.** Le contrôle est lundi, vous comprenez ?'),
      L('Un confrère', 'Je comprends surtout que ce coup de téléphone n’a pas eu lieu.')
    ], 3, 'Il jurait avoir dormi chez lui (A09). Il maquillait ses comptes. **C’est grave, mais ce n’est pas un crime de sang** : à 23 h 14, il était à son étude.')],
    objects3d: [obj('cle', 1, 'La clé de la trappe', 'C’est l’exemplaire du coffre de l’accueil. Il en existe trois (A15). Tournez-la.', K1.parts, K1.decals, [
      mk('etiquette', [-66, -66, 3], [0, 0, 1], 'L’étiquette', 'Trappe extérieure de la chaufferie. Serrure mécanique : **aucun badge ne garde la trace de son ouverture** (A03).', 1.3),
      mk('dents', [52, -27, 0], [0, -1, 0], 'Les dents', 'Une clé ordinaire. Celle-ci dormait dans le coffre, et elle y était encore ce matin (A08). **Il faut donc chercher les deux autres.**', 1.3),
      mk('anneau', [-66, 32, 0], [0, 1, 0], 'L’anneau', 'Elle tient sur un trousseau. Hélène Marsac et Antoine Fargeas portent chacun la leur (A15).', 1.2, false)
    ], { piece: 'A15' })]
  },
  2: {
    taps: [tap('Claire Lescure', 'Stéphane Kerboul', 'Quelle phrase montre que Stéphane Kerboul vous a menti ?', [
      L('claire', 'Stéphane, il faut leur dire.'),
      L('kerboul', 'Je leur ai dit que je te connaissais comme l’épouse du directeur. Rien d’autre.'),
      L('claire', '**J’ai pris un taxi à onze heures trente-trois. Je t’attendais chez toi, rue des Tanneurs, avant minuit.** Le chauffeur s’en souviendra.'),
      L('kerboul', 'Tu te rends compte de ce qu’ils vont penser ?'),
      L('claire', 'Qu’on s’aimait. Pendant que quelqu’un d’autre faisait autre chose.')
    ], 2, 'Il disait la connaître à peine (B17). **Leur secret les innocente tous les deux** : à 23 h 41, elle est dans un taxi, et lui lève son verre à la réception (C08).')],
    objects3d: [obj('gueuse', 2, 'Une gueuse du râtelier', 'Un contrepoids de théâtre, tout simple. Prenez-en une au râtelier : elles sont toutes pareilles (B04).', [box([0, 0, 0], [170, 51, 30], '#4c4f55'), box([-78, 0, 16], [14, 30, 3], '#2c2e33'), box([78, 0, 16], [14, 30, 3], '#2c2e33'), box([0, 27, 0], [150, 3, 20], '#5a5d64')], [txt([0, 0, 15.4], '13,5 kg', 24, '#e6e2d4'), { p: [85.4, 0, 0], n: [1, 0, 0], text: '12 × 7', size: 10, color: '#e6e2d4' }], [
      mk('poids', [0, 0, 16], [0, 0, 1], 'Le poids, peint au pochoir', '**13,5 kg.** C’est ce nombre qu’il faut multiplier quand on compte les gueuses d’une porteuse (B04).', 1.2),
      mk('bout', [86, 0, 0], [1, 0, 0], 'Le bout', 'Une face de **12 cm sur 7 cm**. Gardez cette mesure en tête, et relisez l’autopsie (B01).', 1.2),
      mk('encoche', [-78, 0, 18], [0, 0, 1], 'Une encoche', 'Elle se glisse dans la cage de contrepoids. On la prend à deux mains. **Ou à une seule, quand on est en colère.**', 1.3, false)
    ], { piece: 'B04' })]
  },
  3: {
    taps: [tap('Maëlys Cariou', 'une amie', ASK, [
      L('Une amie', 'Alors, ce film ? Tu es arrivée après les bandes-annonces.'),
      L('maelys', 'J’avais une chose à faire avant.'),
      L('maelys', '**Je suis repassée à la criée à vingt et une heures cinq.** J’ai photographié le dossier des pesées, sur son bureau. Au cas où.'),
      L('Une amie', 'Et tu l’as dit aux gendarmes ?'),
      L('maelys', 'J’ai dit que j’étais partie à vingt heures. Et maintenant, elle est morte, et moi, j’ai des photos.')
    ], 2, 'Elle disait ne pas être revenue (A10), mais son badge le savait déjà (A06). **Elle est ressortie à 21 h 12, bien avant le crime.**')],
    objects3d: [obj('cle14', 2, 'La clé du box 14', 'Elle pendait toute seule, au tableau des clés des camions.', K3.parts, K3.decals, [
      mk('etiquette', [-66, -66, 3], [0, 0, 1], 'L’étiquette jaune', '« BOX 14 — chantier ». **Ce n’est pas la clé d’un camion.** Quelqu’un l’a rangée là où personne ne la chercherait. Regardez la carte du port.', 1.3),
      mk('dents', [52, -27, 0], [0, -1, 0], 'Les dents', 'Une serrure de cadenas, assez simple. Elle a l’air de servir souvent.', 1.3, false),
      mk('anneau', [-66, 32, 0], [0, 1, 0], 'L’anneau', 'Pas de porte-clés, pas de nom. On ne met pas son nom sur une clé que l’on cache.', 1.2, false)
    ], { item: 'cle14' })],
    banks: [{ id: 'releve', piece: 'C07', title: 'Le relevé de Loïc Bourhis', intro: 'Quatre paiements par carte. Loïc Bourhis dit avoir passé la soirée au bar.', ask: 'Cochez les deux paiements qui encadrent son absence, et celui qui prépare sa fuite.',
      bad: { 0: 'Il paie une première fois à 22 h 01.', 1: 'Il paie une seconde fois à 22 h 34. Entre les deux, plus de trente minutes sans témoin.', 2: 'Un aller simple pour Cork, acheté le lendemain matin.' }, fine: { 3: 'La pharmacie. Il avait mal à la tête, sans doute.' },
      okText: 'Trente-trois minutes entre deux additions. **C’est là que tout s’est passé.** Et l’on n’achète pas un aller simple quand on n’a rien à se reprocher.' }]
  },
  4: {
    taps: [tap('Yanis Belkacem', 'sa sœur', ASK, [
      L('Sa sœur', 'Tu leur as raconté quoi ?'),
      L('yanis', 'Que je n’étais pas allé au musée de la soirée.'),
      L('Sa sœur', 'Yanis…'),
      L('yanis', '**J’y étais à vingt-deux heures quinze. À la porte de la cour.** Je voulais juste parler à Odile. Le gardien m’a renvoyé.'),
      L('Sa sœur', 'Alors dis-le. Se faire renvoyer deux fois dans la même semaine, ce n’est pas un crime.')
    ], 3, 'Il disait ne pas s’être approché du musée (A08). Il est venu, et il est reparti sans entrer. **Il avait honte, voilà tout.**')],
    objects3d: [obj('cle', 2, 'La clé de remontage', 'Elle sert à remonter la grande horloge. 1,2 kg de laiton. Elle était à son clou, mais à l’envers.', [ring([-70, 0, 0], 24, 6, '#c79a3c'), cyl([0, 0, 0], 8, 100, '#d3a94a', H), cyl([62, 0, 0], 22, 26, '#dcb458', H), cyl([76, 0, 0], 8, 3, '#5d4718', H)], [{ p: [0, 8.2, 0], n: [0, 1, 0], text: 'GRANDE HORLOGE', size: 7, color: '#5d4718' }], [
      mk('tete', [62, 0, 22], [0, 0, 1], 'La tête ronde', '**Quatre centimètres de diamètre.** Le laiton y est plus brillant que partout ailleurs. On l’a frotté.', 1.3),
      mk('creux', [78, 0, 0], [1, 0, 0], 'Le creux de la tête', 'Un petit trou carré, pour l’axe de l’horloge. **Un chiffon n’y entre pas.** Le labo, si.', 1.4),
      mk('anneau', [-70, 30, 0], [0, 1, 0], 'L’anneau', 'C’est par là qu’on la pend au clou. Cette nuit, quelqu’un l’a raccrochée **anneau vers le bas** (A03). Un habitué était très pressé.', 1.2)
    ], { item: 'cle' })],
    banks: [{ id: 'releve', piece: 'C04', title: 'Le relevé de Bastien Kessler', intro: 'Un mois de janvier peu ordinaire, pour un restaurateur.', ask: 'Cochez toutes les lignes qui parlent de la vente de l’automate, et de ses suites.',
      bad: { 1: '180 000 € d’une galerie de Genève : c’est le prix du vrai automate.', 2: 'La « commission » de Victor Ambert, versée dès le lendemain.', 3: 'Un hôtel à Genève, là où est l’acheteur.' }, fine: { 0: 'Le loyer de son atelier.' }, okText: 'Il a vendu, il a payé son complice, et il a réservé sa chambre. **Le tout en une semaine.**' }]
  },
  5: {
    taps: [tap('Léo Garnier', 'un ami technicien', ASK, [
      L('Un ami', 'Tu n’as pas quitté ta régie, au moins ?'),
      L('garnier', 'J’ai dit que non. C’est une faute, tu sais bien.'),
      L('Un ami', 'Léo.'),
      L('garnier', '**À vingt-trois heures quinze, je suis monté aux archives. Pour un disque.** Il y avait de la lumière sous la porte de la réserve. Je suis redescendu.'),
      L('garnier', 'Je n’ai pas frappé. J’y pense tout le temps.')
    ], 3, 'Il disait n’avoir pas bougé avant 23 h 44, mais son badge a ouvert les archives à 23 h 15 (A05). **À cette heure-là, tout était fini depuis neuf minutes.**')],
    objects3d: [obj('statuette', 1, 'Le Micro d’or', 'Bronze et marbre noir. 31 cm, 2,3 kg (A12). Tournez-le, et regardez surtout le bas.', [box([0, -74, 0], [74, 30, 74], '#1c1d22'), cyl([0, -54, 0], 16, 12, '#a87a2c'), cyl([0, -16, 0], 6, 66, '#c2913a'), { k: 'ball', at: [0, 44, 0], r: [27, 36, 27], color: '#d3a244' }, ring([0, 44, 0], 28, 3, '#8e6521', F), ring([0, 60, 0], 24, 2, '#8e6521', F), ring([0, 28, 0], 24, 2, '#8e6521', F)], [txt([0, -74, 37.4], 'MICRO D’OR', 10, '#e2c070')], [
      mk('plaque', [0, -74, 38], [0, 0, 1], 'Le socle', 'Un **socle carré, à angles vifs**, en marbre noir. C’est la forme laissée dans la poussière de l’étagère (A03).', 1.2),
      mk('arete', [37, -60, 37], [1, 1, 1], 'Une arête', 'Le marbre brille plus ici qu’ailleurs. **On l’a essuyé.** Envoyez-le au labo : les arêtes gardent toujours quelque chose.', 1.4),
      mk('corps', [0, 46, 28], [0, 0, 1], 'Le micro', 'Des traces de doigts, bien nettes. Léo Garnier l’a porté à la main **à 16 h** (A12). Des traces sur le haut ne disent pas qui a tenu le bas.', 1.2)
    ], { item: 'statuette' })],
    banks: [{ id: 'releve', piece: 'C01', title: 'Le relevé d’Olivier Castaing', intro: 'Cinq lignes. Il y a de l’argent qui entre, et de l’argent qui part toujours au même endroit.', ask: 'Cochez l’argent venu de Studio Lumen, et tous les virements faits à la victime.',
      bad: { 0: 'Premier « remboursement » à Damien Royer.', 1: 'Studio Lumen, la fausse société, verse 9 500 €.', 2: 'Deuxième « remboursement ».', 3: 'Troisième « remboursement », cinq jours avant le crime.' }, fine: { 4: 'Un retrait en liquide, rue des Tanneurs, le jour du crime. Il ne nomme personne.' }, okText: 'On ne rembourse pas quelqu’un trois fois de la même somme, chaque 15 du mois. **On le paie pour qu’il se taise.**' }]
  },
  6: {
    taps: [tap('Lucas Morand', 'son frère', ASK, [
      L('Son frère', 'Ils ont retrouvé ton gant devant le coffre ?'),
      L('lucas', 'Un seul. Je leur ai dit que je n’avais plus quitté ma chambre.'),
      L('Son frère', 'Et c’est vrai ?'),
      L('lucas', '**Non. Vers vingt-trois heures dix, je suis descendu au séchoir reprendre mes gants.** Je voulais partir en randonnée à l’aube. Il n’y en avait plus qu’un.'),
      L('Son frère', 'Alors quelqu’un t’a pris l’autre. Réfléchis à ça.')
    ], 3, 'Il disait être resté dans sa chambre (B04). Il est descendu, et **il manquait déjà un gant** : quelqu’un l’avait pris pour l’accuser.')],
    objects3d: [obj('sonnaille', 1, 'La grande sonnaille', 'On l’appelle « La Marquise ». 24 cm de bronze, 2,6 kg (A12). Regardez aussi le collier.', [{ k: 'lathe', at: [0, -14, 0], pts: [[50, -52], [56, -50], [57, -44], [48, -30], [42, 6], [36, 34], [22, 48], [0, 52]], color: '#b0803a' }, { k: 'lathe', at: [0, -14, 0], pts: [[0, 44], [30, 28], [42, -30], [50, -52]], color: '#5c4320' }, cyl([0, -56, 0], 6, 30, '#6d6d70'), ring([0, 50, 0], 13, 4, '#8a6126'), ring([0, 72, 0], 34, 6, '#6b4226', null), ...[20, 55, 90, 125, 160].map((a) => ({ k: 'ball', at: [34 * Math.cos(a * Math.PI / 180), 72 + 34 * Math.sin(a * Math.PI / 180), 6], r: 3, color: '#d8c27a' }))], [txt([0, -18, 47], 'LA MARQUISE', 9, '#4a3212')], [
      mk('nom', [0, -18, 48], [0, 0, 1], 'Un nom gravé', '« La Marquise ». Une vache, autrefois. **Elle pesait lourd, et sa cloche aussi.**', 1.2, false),
      mk('bord', [0, -64, 57], [0, 0, 1], 'Le bord', '**Épais et arrondi** (A03). Relisez la description de la blessure : elle n’a pas d’angle.', 1.3),
      mk('collier', [0, 106, 8], [0, 0, 1], 'Le collier de cuir', 'Des clous de cuivre, serrés. **Un tissu un peu doux s’y accroche facilement.** Le labo sait chercher entre les clous.', 1.3)
    ], { item: 'sonnaille', open: true })],
    banks: [{ id: 'releve', piece: 'C01', title: 'Le relevé de Claire Revel', intro: 'D’octobre à décembre. Tout commence par une ligne sans aucun montant.', ask: 'Cochez l’argent rapporté par la promesse de vente, et la dette qu’il a servi à payer.',
      bad: { 1: '150 000 € de Philippe Garcin, pour une promesse que sa mère n’a jamais signée.', 2: '138 500 € repartent trois jours plus tard : elle solde ses prêts.' }, fine: { 0: 'L’échéance refusée. C’est le début des ennuis, pas encore le mensonge.', 3: 'Un retrait en liquide, sans destinataire.' }, okText: 'Il ne restait presque rien. **Quand Garcin a voulu reprendre son argent, il n’y avait plus d’argent.**' }]
  },
  7: {
    taps: [tap('Maxence Thibault', 'Diane de Malbrune', ASK, [
      L('diane', 'Tu ne dors pas ?'),
      L('maxence', 'Je leur ai dit que je n’étais pas monté à la tour.'),
      L('diane', 'Et tu y étais.'),
      L('maxence', '**Au deuxième deux heures quarante, oui. Il n’y avait personne. Juste son téléphone, posé sur le parapet.** J’ai eu peur. Je suis redescendu.'),
      L('diane', 'Demain, tu leur dis. On ne commence pas un mariage comme ça. Enfin… pas plus que ça.')
    ], 3, 'Il disait n’être pas monté (A05). Il est arrivé une heure trop tard : **le premier 2 h 40, il valsait devant tout le monde** (B09).')],
    objects3d: [obj('flute', 1, 'La flûte du parapet', 'Elle attendait sur le rebord de pierre, à demi pleine. Tournez-la doucement.', [{ k: 'lathe', at: [0, 0, 0], pts: [[0, -92], [32, -90], [30, -87], [5, -80], [3.5, -30], [8, -22]], color: '#cfe2ea' }, { k: 'lathe', at: [0, 0, 0], pts: [[8, -22], [18, 0], [21, 36], [0, 37]], color: '#e6c566' }, { k: 'lathe', at: [0, 0, 0], pts: [[21, 36], [22, 50], [21, 92], [19, 92], [19, 37]], color: '#dcebf1' }, box([0, -64, 6], [44, 18, 1.6], '#fffdf4')], [txt([0, -64, 7.2], 'A. Thévenet', 7.5, '#2a3a6a')], [
      mk('nom', [0, -64, 8], [0, 0, 1], 'L’étiquette', '**A. Thévenet.** Au mariage, chaque flûte portait un nom. Sur le parapet, il y avait un second rond humide (A03) : **un autre nom manque.**', 1.3),
      mk('vin', [0, 26, 22], [0, 0, 1], 'Le vin', 'À demi pleine. Il n’a pas fini son verre. On ne pose pas son verre à côté de soi pour enjamber un parapet.', 1.1),
      mk('pied', [0, -92, 0], [0, -1, 0], 'Le pied', 'Il laisse un rond bien net. Faites-le vous-même, sur une table : **un verre, un rond.** Il y en avait deux.', 1.2)
    ], { item: 'flute' })],
    banks: [{ id: 'releve', piece: 'C01', title: 'Le relevé d’Aurélien de Malbrune', intro: 'Quatre opérations, et tout le mécanisme est là.', ask: 'Cochez ce qui a servi à fabriquer les faux vins, ce qu’ils ont rapporté, et la part de la complice.',
      bad: { 0: '1 180 € d’étiquettes, pour des vins de presque cent ans.', 1: 'Douze magnums « 1929 » : 216 000 €.', 2: '43 200 € pour S. Carpentier : exactement un cinquième.' }, fine: { 3: 'Les dettes du domaine. C’est la raison, pas la fraude.' }, okText: 'Une étiquette, une vente, un partage. **Un cinquième pour une « organisation », cela fait cher le plan de table.**' }]
  },
  8: {
    taps: [tap('Théo Lambrecht', 'Awa Sarr, cuisine', ASK, [
      L('awa', 'Tu n’as rien mangé. Qu’est-ce qui se passe ?'),
      L('theo', 'Le chef m’a demandé pourquoi j’avais attendu. J’ai dit qu’Adrien n’avait pas donné d’heure de retour.'),
      L('awa', 'Il en avait donné une ?'),
      L('theo', '**Vingt-trois heures dix. Il me l’avait dite. Je m’étais endormi à la radio, Awa.**'),
      L('awa', 'Viens. Il y a de la soupe. On ne dit pas des choses pareilles le ventre vide.')
    ], 3, 'Il disait que Vasselin n’avait pas donné d’heure (A10). Il s’était endormi pendant la veille. **C’est une faute, et il s’en veut. Ce n’est pas un crime.**', interphone('l’interphone de la cuisine'))],
    objects3d: [obj('montre', 1, 'La montre d’Adrien Vasselin', 'Gardée au froid pour ne pas la réveiller. L’écran est resté figé. Regardez le bracelet.', [box([0, 0, 0], [66, 58, 18], '#2c323b'), box([0, 0, 9.5], [50, 38, 2], '#b9c7b4'), box([0, 58, -2], [36, 62, 6], '#1f242b'), box([0, -52, -2], [36, 48, 6], '#1f242b'), box([6, -84, 2], [36, 14, 6], '#1f242b', [30, 0, 14]), cyl([35, 12, 0], 4, 6, '#8d97a3', H), cyl([35, -12, 0], 4, 6, '#8d97a3', H), box([0, 92, -2], [42, 8, 9], '#8d97a3')], [txt([0, 2, 10.8], '21:52', 17, '#1b241c'), txt([0, -13, 10.8], '−54 °C', 8, '#1b241c'), txt([0, 24, 9.4], 'ALTIS 3', 6, '#aeb8c4')], [
      mk('ecran', [0, 2, 11], [0, 0, 1], 'L’écran figé', '**21:52, −54 °C.** La montre s’est arrêtée à cause du froid (A05). Mais il faisait bien plus froid que cela dehors.', 1.2),
      mk('bracelet', [4, -76, 4], [0, 0, 1], 'Le bracelet cassé', 'Il a cédé d’un seul coup. **On a tiré dessus.** Une montre ne se casse pas toute seule dans une poche.', 1.3),
      mk('dos', [0, 0, -10], [0, 0, -1], 'Le dos', 'Lisse, sans une rayure. Contre la peau, elle reste tiède et elle marche (A05). **Une fois retirée, elle a mis un certain temps à geler.**', 1.2)
    ], { item: 'montre' })],
    banks: [{ id: 'releve', piece: 'C01', title: 'Le compte du projet OR-7', intro: 'La fondation Halvorsen paie en deux fois. La deuxième fois, elle attend des résultats.', ask: 'Cochez l’argent obtenu grâce aux faux résultats.',
      bad: { 1: '2 400 000 €, « sur résultats des sections 812 à 820 ».', 2: 'La prime de découverte, versée huit jours plus tard à Judith Armand.' }, fine: { 0: 'La première tranche. À ce moment-là, la glace était encore vraie.' }, okText: 'Neuf morceaux de glace, 2 460 000 €. **Et tout serait à rendre si quelqu’un parlait.**' }]
  },
  9: {
    taps: [tap('Lorna Arnoux', 'Dr Salomé Benhamou', ASK, [
      L('lorna', 'Docteur, si quelqu’un entend quelque chose, et puis qu’il n’est plus sûr…'),
      L('salome', 'Lorna. Qu’est-ce que vous avez entendu ?'),
      L('lorna', '**À vingt-deux heures dix, un choc. Pas dehors : dans le bateau.** Je l’ai écrit. Et puis je l’ai rayé.'),
      L('salome', 'Pourquoi ?'),
      L('lorna', 'Parce que j’entends moins bien depuis un an. Voilà. Maintenant, vous êtes deux à le savoir : vous, et moi.')
    ], 2, 'Elle disait n’avoir rien entendu d’anormal (B07). **Elle avait parfaitement entendu.** 22 h 10 : c’est l’heure du coup.', interphone('le téléphone de l’infirmerie'))],
    objects3d: [obj('plomb', 2, 'Le plomb de plongée n° 11', 'Un poids de ceinture, 1,8 kg. Il y en a seize (B08). Celui-ci était rangé à l’envers.', [box([0, 0, 0], [126, 84, 40], '#7d838b'), box([-46, 0, 21], [10, 50, 3], '#3a3f46'), box([46, 0, 21], [10, 50, 3], '#3a3f46')], [txt([0, 0, 20.4], '11', 40, '#e9ecef'), txt([0, 0, -20.4], '1,8 kg', 18, '#e9ecef', [0, 0, -1])], [
      mk('numero', [0, 0, 21], [0, 0, 1], 'Le numéro', '**11.** Au râtelier, tous les chiffres sont vers le haut. Celui-ci regardait vers le bas. Les plongeurs ne rangent jamais ainsi.', 1.1),
      mk('face', [64, 0, 0], [1, 0, 0], 'Un coin', 'Du plomb bien dur, et des angles à peine arrondis. **Dans l’angle, une trace sombre.** C’est pour le labo.', 1.4),
      mk('dos', [0, 0, -21], [0, 0, -1], 'Le dessous', '1,8 kg, et **9 cm sur 6** (B08). Comparez avec la blessure (B01).', 1.2)
    ], { item: 'plomb' })],
    banks: [{ id: 'releve', piece: 'C01', title: 'Le relevé d’Yvon Kerleau', intro: 'C’est le compte de la victime. Il ne cache pas un crime. Il cache autre chose.', ask: 'Cochez les lignes qui racontent son secret.',
      bad: { 1: '400 € à la mère de Corentin Madec.', 3: '400 € encore, le 5 du mois suivant. C’est ainsi depuis avril 2024.' }, fine: { 0: 'Sa solde.', 2: 'Sa solde.' }, okText: '« De la part d’un ami de Corentin. » **Il payait depuis quatre ans pour une faute qu’un autre avait commise.**' }]
  },
  10: {
    taps: [tap('la porterie (frère Séverin)', 'un joueur d’échecs', ASK, [
      L('Un joueur d’échecs', 'Mon frère ! Vous avez abandonné au dix-neuvième coup. Ce n’est pas votre genre.'),
      L('severin', 'J’étais troublé. Dites-moi, votre pendule était à l’heure, cette nuit-là ?'),
      L('Un joueur d’échecs', 'Toujours. Pourquoi ?'),
      L('severin', '**Parce que je ne dormais pas, je jouais. Et la cloche et l’écran ne donnaient pas la même heure.** J’ai cru à l’ordinateur. Non. J’ai fait semblant d’y croire.'),
      L('Un joueur d’échecs', 'Dites-le à quelqu’un. Et reprenez votre dame, je vous la rends.')
    ], 3, 'Il disait avoir dormi « du premier au dernier coup » (C08). Il jouait aux échecs en ligne. **Il est le premier à avoir su que la cloche mentait.**')],
    objects3d: [obj('manivelle', 2, 'La manivelle de secours', '45 cm d’acier, 3,2 kg. Elle remonte le panier à la main quand le moteur s’arrête (B08).', [cyl([0, 0, 0], 7, 130, '#8b939c', H), cyl([-66, 26, 0], 7, 52, '#8b939c'), cyl([-66, 58, 0], 11, 34, '#7a5434'), cyl([74, 0, 0], 20, 24, '#a3abb4', H, { seg: 6 }), cyl([87, 0, 0], 8, 2, '#3b424a', H)], [], [
      mk('tete', [87, 0, 0], [1, 0, 0], 'La tête', 'Comptez les côtés : **six.** 4 cm de large. Très peu d’objets ont cette forme, au monastère. Relisez le rapport d’examen (B01).', 1.2),
      mk('barre', [0, 0, 7], [0, 0, 1], 'La barre', 'Elle brille. Une manivelle de treuil devrait être pleine de graisse. **Quelqu’un l’a essuyée.**', 1.1),
      mk('poignee', [-66, 58, 11], [0, 0, 1], 'La poignée', 'Du bois, poli par les mains. Les frères l’ont tournée des centaines de fois, toujours pour monter du pain.', 1.2, false)
    ], { item: 'manivelle' })],
    banks: [{ id: 'releve', piece: 'C01', title: 'Le compte « Câble du panier »', intro: 'Les amis du monastère ont donné de quoi changer le câble. Suivez l’argent.', ask: 'Cochez les deux lignes qui montrent comment l’argent du câble a disparu.',
      bad: { 1: 'Les 148 000 € partent chez Altéa Placements, dix-huit jours après la collecte.', 2: 'Il en revient 310 €. Le reste est perdu.' }, fine: { 0: 'Les dons des amis du monastère.', 3: '90 € déposés en liquide. Trop peu, trop tard.' }, okText: '148 000 € d’un côté, 310 € de l’autre. **Et pas un seul paiement à un fabricant de câbles.**' }]
  },
  11: {
    taps: [tap('Idriss Benhaddou', 'un ami', ASK, [
      L('Un ami', 'Alors ? Elle a dit oui ?'),
      L('idriss', 'Elle n’a rien vu. On a tout arrêté avant minuit.'),
      L('Un ami', 'Et la police ?'),
      L('idriss', 'J’ai dit que j’étais resté sous la piste. **J’étais dans la coupole. J’accrochais la banderole à la lune.** Si je le dis, tout le monde saura.'),
      L('Un ami', 'Idriss, c’est un peu le principe d’une banderole.')
    ], 3, 'Il disait être resté sous la piste (B05). Il était tout en haut, avec une demande en mariage. **Il n’a donc pas vu qui se trouvait au dessous de piste. Il aurait dû y être.**')],
    objects3d: [obj('croissant', 2, 'La clé à croissant', '55 cm d’acier, 2,8 kg. Elle bloque la piste en cas d’urgence (B08).', [cyl([-22, 0, 0], 6.5, 140, '#8b939c', H), ring([74, 0, 0], 20, 6, '#a3abb4', [0, 0, 52], { arc: 256 }), ring([-98, 0, 0], 9, 3.5, '#8b939c')], [], [
      mk('croissant', [52, 0, 6], [0, 0, 1], 'Le creux du croissant', '**5 cm d’ouverture.** Dans le creux, là où le chiffon ne passe pas, une ligne sombre. Voyez le rapport d’examen (B01).', 1.2),
      mk('barre', [-22, 0, 7], [0, 0, 1], 'La barre', 'Essuyée d’un bout à l’autre. **Trop propre, pour un outil de piste.**', 1.1),
      mk('anneau', [-98, 0, 4], [0, 0, 1], 'L’anneau', 'On la pend par là. Sa silhouette est peinte au mur, pointes à droite. **Elle a été raccrochée pointes à gauche** (B09) : par quelqu’un qui ne la range pas d’habitude.', 1.2)
    ], { item: 'croissant', view: [12, 14] })]
  },
  12: {
    taps: [tap('Zacharie Toussaint', 'Clotilde Aubanel, cabine 5', 'Quelle phrase met Clotilde Aubanel et Zacharie Toussaint hors de cause ?', [
      L('zacharie', 'Mademoiselle Aubanel ? C’est le bar. Vous pleurez encore ? Je vous entends d’ici.'),
      L('clotilde', 'Je me suis réveillée avec sa veste sur le dos. Et si c’était moi ?'),
      L('zacharie', 'Ce n’est pas vous. **À zéro heure quarante-six, vous étiez devant mon comptoir. Je vous servais un lait chaud. Vous dormiez debout.**'),
      L('clotilde', 'Vous avez dit que le bar était fermé !'),
      L('zacharie', 'Il est toujours fermé, la nuit. J’offre. Ne le dites pas à la cheffe.')
    ], 2, 'Il disait que le bar était fermé (A01), et elle, qu’elle n’avait pas quitté son lit (B07). **À 0 h 47, ils étaient ensemble.** Elle peut arrêter d’avoir peur.', interphone('le téléphone du bar'))],
    objects3d: [obj('marteau', 2, 'Le marteau de 1999', 'Le fameux marteau du héros. Il était exposé dans le fourgon, au milieu de la poussière.', [cyl([0, -26, 0], 8, 126, '#6b4226'), cyl([0, -26, 0], 9.4, 60, '#5a3520'), cyl([0, 52, 0], 13, 56, '#aeb6bf', H), cyl([32, 52, 0], 13, 10, '#c5ccd4', H, { r2: 9 }), ...[-48, -34, -20, -6].map((y) => ring([0, y, 0], 9.6, 1.2, '#3d2312', F))], [], [
      mk('tete', [0, 52, 13], [0, 0, 1], 'La tête', 'De l’acier, tout brillant. **Autour, toute l’exposition est grise de poussière** (B09). Une seule chose, ici, a été lavée.', 1.2),
      mk('pointe', [-28, 52, 0], [-1, 0, 0], 'Le bout', '**Rond, 3 cm de large, ébréché sur un bord** (B08). Comparez avec la blessure (B01).', 1.2),
      mk('cuir', [0, -26, 10], [0, 0, 1], 'Le cuir du manche', 'Une gaine cousue à la main. **L’eau passe sous le cuir, et elle n’en ressort pas.** Le labo aimera beaucoup cette couture.', 1.4)
    ], { item: 'marteau' })]
  },
  13: {
    taps: [tap('la réserve (Gustave Pommier)', 'l’infirmerie', ASK, [
      L('gustave', 'Docteur ? Je vous dérange. J’ai une question d’honnête homme.'),
      L('selma', 'Posez-la, Gustave. Et parlez plus fort, il y a quelqu’un qui caquette.'),
      L('gustave', 'J’ai dit que mardi soir, je dormais. **Je ne dormais pas : nous jouions aux dames, chez vous, à l’infirmerie.** Est-ce que c’est un mensonge, si c’est le docteur qui l’a prescrit ?'),
      L('selma', 'C’est un secret médical. Le vôtre. Vous avez le droit de le dire.'),
      L('gustave', 'Alors je vais le dire. Mais pas pour Gagarine.')
    ], 2, 'Il disait qu’il dormait (B06), et elle, qu’elle était seule (B04). **Ils étaient ensemble.** Et il n’y a pas que des pommes de terre dans la réserve.', interphone('le téléphone de la réserve'))],
    objects3d: [obj('plaque', 2, 'La plaque du réservoir n° 2', 'Un carré de métal, découpé dehors, à dix centimètres du joint. Regardez les deux faces.', [box([0, 0, 0], [130, 130, 8], '#aeb6bf'), cyl([0, 0, 0], 9, 8.8, '#14171e', F), ring([0, 0, 4], 12, 2.2, '#8b939c'), ...[[-54, 54], [54, 54], [-54, -54], [54, -54]].map(([x, y]) => cyl([x, y, 5], 4, 4, '#6d757e', F))], [txt([0, -42, 4.6], 'RÉSERVOIR 2', 11, '#33404c'), txt([0, -42, -4.6], 'intérieur', 11, '#33404c', [0, 0, -1])], [
      mk('trou', [0, 0, 6], [0, 0, 1], 'Le trou', '**Tout rond, gros comme un grain de riz.** Aucun outil de l’atelier ne fait cela. Le labo dira dans quel sens il a été percé.', 1.4),
      mk('dos', [0, 0, -6], [0, 0, -1], 'L’autre face', 'Le trou la traverse de part en part. Ici, c’était l’intérieur du réservoir. **Le joint, lui, est ailleurs, à dix centimètres.**', 1.3),
      mk('bord', [66, 0, 0], [1, 0, 0], 'Le bord', 'Votre découpe, un peu de travers. Avec des gants de scaphandre, c’est déjà très beau.', 1.2, false)
    ], { item: 'plaque' })]
  },
  14: {
    taps: [tap('Léandre Dubreuil', 'sa sœur', ASK, [
      L('Sa sœur', 'Tu as pris ton service avec tes yeux de taupe, encore ?'),
      L('leandre', 'Il me reste dix mois. … Ils m’ont demandé si j’avais vu Barnabé sortir. J’ai dit : « Comme je vous vois. »'),
      L('Sa sœur', 'Mon pauvre. Et tu les voyais ?'),
      L('leandre', '**Non. Je ne vois plus que des taches. Depuis deux ans, je reconnais les gens à leurs pas.** Et cette nuit-là, je n’en ai pas entendu.'),
      L('Sa sœur', 'Alors c’est ça qu’il faut leur dire. Que tu n’as rien entendu. C’est peut-être le plus important.')
    ], 3, 'Il disait avoir vu Barnabé Cordier sortir à 23 h 10 (B06). Il ne voit plus. **Pas de bruit de pas, donc personne** (B03).')],
    objects3d: [obj('seringue', 2, 'La seringue vide', 'Elle est tombée à travers la grille du couloir arrière. Tournez-la, il y a une étiquette.', [cyl([-6, 0, 0], 14, 100, '#d6e6ee', H), cyl([-62, 0, 0], 20, 5, '#b9c9d3', H), cyl([-78, 0, 0], 6, 30, '#9fb0ba', H), cyl([-94, 0, 0], 13, 5, '#9fb0ba', H), cyl([50, 0, 0], 6, 14, '#b9c9d3', H), cyl([78, 0, 0], 1.6, 44, '#8d97a3', H), box([-6, 0, 13.6], [66, 16, 2], '#fffdf4')], [txt([-6, 3, 14.8], 'TROUSSE DU SAS', 6, '#1d2430'), txt([-6, -4, 14.8], 'narcoline', 6.5, '#a33a1f')], [
      mk('etiquette', [-6, 0, 15], [0, 0, 1], 'L’étiquette', '« Trousse du sas — narcoline ». Il devait y en avoir trois. **Il en manquait une** (B09).', 1.3),
      mk('piston', [-97, 0, 0], [-1, 0, 0], 'Le piston', 'Poussé jusqu’au bout. **Elle a été vidée entièrement**, d’un seul geste.', 1.2),
      mk('aiguille', [80, 0, 1.6], [0, 0, 1], 'L’aiguille', 'Pas de capuchon. On remet toujours le capuchon, dans un laboratoire. **Sauf quand on se dépêche.**', 1.3)
    ], { item: 'seringue' })]
  }
};

// À tour de rôle — contenu connecté : rôles, téléphone, carte, scellés, laboratoire, preuves en 3D, écoutes, relevé bancaire,
// examen du corps, messages, journal télévisé, confrontations, interrogatoire filmé, procès, carnet, deux chevaliers, test ADN.
// Les scènes, la réalité augmentée, le plan, les reconstitutions et le film sont dans nuit.mjs.
// Seuls la carte, les rôles, les voix, la mémoire et le chrono sont publics ; le reste est chiffré acte par acte.
// Attention : la carte est publique en entier, textes de tous les actes compris. Elle ne dit donc rien de la solution.
const L = (sp, t, contra) => ({ sp, t, ...(contra ? { contra: true } : {}) });

export const voices = {
  amaury: { pitch: 0.94, rate: 0.98 }, sidonie: { pitch: 1.1, rate: 0.94 }, brune: { pitch: 0.9, rate: 1.04 }, tristan: { pitch: 0.8, rate: 0.96 },
  come: { pitch: 0.98, rate: 0.96 }, edwige: { pitch: 1.08, rate: 0.92 }, barnabe: { pitch: 0.72, rate: 0.86 },
  vauthier: { name: 'Régine Vauthier, commandante', pitch: 0.92, rate: 1.02 },
  quillard: { name: 'Adjudante Bérengère Quillard', pitch: 1.04, rate: 1.04 },
  malzac: { name: 'Dr Hector Malzac, médecin légiste', pitch: 0.84, rate: 1 },
  dargent: { name: 'Perrine Dargent, laboratoire', pitch: 1.16, rate: 1.08 },
  aliette: { name: 'Aliette Sauvan', pitch: 1.02, rate: 0.96 },
  violette: { name: 'Violette Perrin, 7 ans', pitch: 1.45, rate: 1.04 }, perrin: { name: 'Mme Perrin', pitch: 1.12, rate: 1.0 },
  lou: { name: 'Lou Marchetti, photographe', pitch: 1.14, rate: 1.08 }, coste: { name: 'Ismérie Coste, infirmière', pitch: 1.0, rate: 1.02 },
  melanie: { name: 'Mélanie Morvan', pitch: 1.12, rate: 1.04 }, kessler: { name: 'M. Kessler', pitch: 0.76, rate: 0.92 },
  odile: { name: 'Odile Lagarde', pitch: 1.0, rate: 0.88 }, brule: { name: 'Nadège Brulé, entrepôt', pitch: 0.92, rate: 1.06 },
  avocat: { name: 'Me Théodule Garance', pitch: 0.88, rate: 0.98 }, maubert: { name: 'Corinne Maubert (Télé Vallée)', pitch: 1.12, rate: 1.1 },
  narr: { name: 'Narration', pitch: 0.9, rate: 0.95 }
};

export const roles = {
  map: { 2: { A: ['terrain', 'interrogatoire'], B: ['scientifique', 'archives'] }, 3: { terrain: ['terrain', 'archives'], scientifique: ['scientifique'], interrogatoire: ['interrogatoire'] } },
  list: [
    { id: 'terrain', icon: '▲', name: 'Chef d’équipe', power: ['chef'], powerText: 'donner le signal de la perquisition (5 minutes), signer l’entrée des zones interdites et diriger le plan en relief.',
      brief: 'Vous tenez le plan et la lampe. La commandante vous a dit : « Vous, vous montez. » Elle n’a pas dit par où.',
      secret: 'Le gardien du treuil vous a glissé un papier, à minuit. **« Vers 22 h, j’ai vu passer un homme dans la cour des cuisines. Un garde, avec sa dague. Il courait, et il se tenait la main droite. Je lui ai crié : “Ça va ?” Il m’a répondu : “Un verre cassé.” »** Le gardien ajoute qu’ils sont douze gardes, qu’ils ont tous la même capuche, et qu’il n’a pas ses lunettes.' },
    { id: 'scientifique', icon: '●', name: 'Expert scientifique', power: ['morgue'], powerText: 'regarder avec le médecin légiste pendant l’examen, faire les prélèvements, lancer le test ADN.',
      brief: 'Vous savez ce que pèse une pointe de flèche, et ce que pèse un doute. Vous seul pouvez lancer l’unique test ADN.',
      secret: 'Le docteur Malzac ne l’a pas mis dans son rapport, parce que ce n’est pas de la médecine. **« La lame est entrée, et elle s’est arrêtée net. Il n’a pas appuyé, il n’a pas recommencé. On dirait quelqu’un qui pousse une porte qu’il croyait fermée. »** Il a ajouté : « Je crois que celui qui a fait cela a été plus surpris qu’elle. »' },
    { id: 'interrogatoire', icon: '■', name: 'Enquêteur de banquet', power: ['proximite'], powerText: 'recevoir les confidences des bénévoles et des invités.',
      brief: 'On vous raconte tout, à condition que vous ayez quelque chose dans l’assiette. Vous en êtes à votre quatrième saucisse.',
      secret: 'La costumière, Mme Hamon, coud des ourlets depuis trente ans, et elle regarde les mains. Elle vous a parlé de chacun, sans en dire de mal. **« Côme, c’est un ange. Seulement, quand il arrange un peu les choses, il porte sa bague à sa bouche. “Oui, oui, votre robe est très bien éclairée.” Et hop, la bague. »** Au téléphone comme en vidéo, regardez sa main droite.' },
    { id: 'archives', icon: '◆', name: 'Analyste', power: ['registres'], powerText: 'interroger les images, les écoutes et les vieux rouleaux.',
      brief: 'Vous lisez les rouleaux de comptes comme d’autres lisent des romans. À la fin, c’est toujours le maçon qui se plaint.',
      secret: 'Dans la caméra de la salle des gardes, il reste une image que personne n’a demandée. **Vendredi 22 juin, à 23 h 40 : un homme de dos, en salopette, seul devant le râtelier. Il prend une dague, puis une autre, il les soupèse, il les repose. Il rit tout seul.** Il ne regarde pas les numéros des pitons. S’il avait gardé la septième une seconde de plus dans la main, rien ne serait arrivé.' }
  ]
};

// ---------- Chrono ----------
export const chrono = {
  start: '27:00', minutes: 240, label: 'Le pont-levis descend à 7 h', optional: true, defaultOn: true,
  optionalText: '4 heures en temps réel avant 7 h, l’heure où le pont-levis descend et où tout le monde rentre chez soi, avec des événements (appel de la commandante, écoutes, interrogatoire filmé…). Pause possible à tout moment. Décochez pour jouer sans limite de temps.',
  text: 'À 7 h, on baisse le pont-levis. Les sept suspects sortent avec cent cinquante autres personnes, en habits de tous les jours. Le chrono avance en temps réel et s’arrête quand l’équipe met en pause.',
  okText: 'avant 7 h',
  end: { short: 'Le pont est baissé', label: 'Accusation après 7 h', penalty: 15, text: 'Votre accusation est arrivée après 7 h. Le pont était baissé, et la foule était déjà dessus. Mais une adjudante en costume de fou du roi s’est assise au milieu, les bras croisés, et elle a dit que le spectacle n’était pas fini. Tout le monde a cru que cela faisait partie de la fête. On a même applaudi.' }
};

// ---------- Mémoire entre épisodes ----------
// Les enquêtes du jeu d'origine sont lues sur le téléphone, sans jamais y écrire (clés « c1 », « c4 »…).
const CLASSIC = [['La Neuvième Source', 1, 'ns'], ['La Nuit des Automates', 4, 'na'], ['Personne n’a sonné', 15, 'ps'], ['La Dame du pont huit', 16, 'dp']];
export const memory = {
  intro: 'Vous venez d’un autre dossier ? Ici, on en a entendu parler. Si vous l’avez joué sur ce téléphone, c’est rempli tout seul ; sinon, indiquez-le ici. Ce n’est pas obligatoire.',
  eps: [{ ep: '1', storage: 'ns3d-gn', title: '« Sous tous les angles », épisode 1 — Grandeur nature' }, { ep: '2', storage: 'ns3d-qt', title: '« Sous tous les angles », épisode 2 — Un quart de tour' }, { ep: '3', storage: 'ns3d-dt', title: '« Sous tous les angles », épisode 3 — Le dos tourné' },
    ...CLASSIC.map(([t, n, storage]) => ({ ep: 'c' + n, storage, title: `« La Neuvième Source », épisode ${n} — ${t}` }))],
  bonus: [{ if: 'ep3:clean', min: 10 }]
};
export const search = { min: 15, pts: 5 };
export const bonus = { news: 3, frise: 5, dna: 5, walk: 5, reco: 5 };
export const phone = { title: 'Téléphone de service' };

// ---------- Carte : le château, la nuit ----------
const A = (id, act, label, name, feed, sets, lines, extra = {}) => { const { when, ...x } = extra; return { id, label, name, kind: 'meet', when: { act, ...when }, ...(sets ? { sets: [sets] } : {}), feed, lines, ...x }; };
export const map = {
  title: 'Le château de Vireval, cette nuit', set: 'chateau', props: {},
  help: 'L’adjudante Quillard est sur place, caméra au poing et grelots aux chevilles. Touchez un lieu : elle y va, et vous y êtes avec elle.',
  go: 'Y aller avec l’adjudante', here: 'Vous y êtes, en vidéo',
  places: [
    { id: 'vis', name: 'La Vis', short: 'La Vis', icon: '◎', sub: 'La grosse tour ronde', pieces: ['A07', 'A11', 'B01', 'B02', 'B04'],
      desc: 'Une tour ronde, large comme une maison, haute comme cinq. On peut en faire le tour dans la cour, le nez en l’air. À chaque face, des archères, et des lanternes derrière. Les enfants disent qu’elle vous regarde.',
      actions: [
        A('compter', 1, 'Monter en comptant à voix haute', 'Soixante-douze', 'a monté l’escalier de la Vis en comptant à voix haute', 'marches_comptees', [L('quillard', 'Soixante-dix, soixante et onze, soixante-douze. [Elle souffle. Les grelots aussi.] Le compte est bon.'), L('narr', 'Elle s’arrête, la main sur le mur. **Dans la pierre, tout près, quelque chose a tinté : son dernier grelot, avec une demi-seconde de retard.**'), L('quillard', 'C’est l’écho. … On dira que c’est l’écho.')]),
        A('panneau', 2, 'Décrocher le faux mur de la douzième marche', 'Un mur léger', 'a décroché un mur, à la douzième marche', null, [L('quillard', 'Je pensais qu’il faudrait un maçon. Il tient par deux aimants.'), L('narr', 'Une pierre grosse comme une valise, avec sa mousse, ses éclats et une araignée. **Elle pèse le poids d’un pain.** Elle est dans vos scellés. Retournez-la.')], { item: 'panneau' }),
        A('double', 3, 'Faire monter deux personnes en même temps', 'Chacun son tour', 'a fait monter deux personnes dans la Vis, en même temps', 'double_montee', [L('narr', 'La costumière par un côté, l’adjudante par l’autre. Elles partent ensemble. On entend quatre pieds, et l’on ne voit jamais que deux chaussures.'), L('quillard', '[En haut, essoufflée.] Vous m’avez vue ?'), L('narr', '**« Non », dit la costumière. Elles étaient à quarante centimètres l’une de l’autre pendant deux minutes.**')])
      ] },
    { id: 'chartrier', name: 'Le chartrier', short: 'Chartrier', icon: '▥', sub: 'Tout en haut de la Vis', pieces: ['A01', 'A14', 'B14'],
      desc: 'Une pièce en anneau, autour du haut de l’escalier. Des papiers de six siècles, une vitrine sur un pied, et une odeur de cire froide. Sur la porte, à la craie : « Aliette est dans l’escalier. Sinon, 05 36 49 08 72. » De la porte, on n’en voit que la moitié.',
      actions: [
        A('cle', 1, 'Regarder la clé de la vitrine', 'Une clé sur la porte', 'a regardé la serrure de la vitrine', 'cle_vitrine', [L('quillard', 'La clé est restée dessus. D’habitude, elle est pendue derrière la porte, à un clou, sous un écriteau : « Ne pas dire que la clé est ici. »'), L('narr', '**N’importe qui pouvait ouvrir. Il fallait seulement arriver jusque-là.**')]),
        A('carnet', 2, 'Soulever la dernière marche', 'Sous la soixante-douzième', 'a soulevé la dernière marche de la Vis', null, [L('narr', 'La pierre de la soixante-douzième marche sonne creux. Dessous, il y a un sachet de bonbons, et un carnet à élastique.'), L('quillard', 'Le bonbon d’en haut. C’est donc là qu’elle les gardait. [Un temps.] Le carnet est écrit en charabia. Je vous l’envoie. Je garde les bonbons, je suis en service.')], { item: 'carnet' }),
        A('fenetre', 3, 'Attendre le lever du soleil', 'Le premier rayon', 'a regardé le jour se lever, au chartrier', 'premier_rayon', [L('narr', 'À 5 h 52, le soleil entre par une seule archère. Il traverse la pièce, il touche la vitrine vide, puis il tourne, très lentement, jusqu’à l’armoire aux rouleaux.'), L('quillard', '**On dirait qu’il cherche, lui aussi.**')])
      ] },
    { id: 'gardes', name: 'La salle des gardes', short: 'Gardes', icon: '⚔', sub: 'Un chevalier, un râtelier, une caméra', pieces: ['A05', 'B03', 'B09', 'C02', 'C03'],
      desc: 'Un carrefour de pierre, avec une torchère à chaque coin. Au mur, douze pitons et douze dagues. À côté de la petite porte, deux dalles sont un peu plus usées que les autres : c’est là que se tient le Chevalier. Sous la caméra, une carte de l’infirmière : « Poste de secours, 05 36 49 13 15. »',
      actions: [
        A('immobile', 1, 'Se tenir à la place du Chevalier', 'Ne pas bouger', 's’est tenue à la place du Chevalier sans visage', 'poste_essai', [L('quillard', 'Je tiens la pose. Combien de temps, déjà ? … Et maintenant ? … Et maintenant ?'), L('narr', 'Quarante et une secondes. **Le Chevalier, lui, tient quatre heures, et tout le monde passe devant sans le regarder. Personne ne regarde quelqu’un qui est toujours là.**')]),
        A('heaume', 2, 'Demander le heaume', 'Un visage de fer', 'a emprunté un heaume', null, [L('tristan', '[Il le pose sur la table, à deux mains.] Attention, il est à moi. Enfin, c’est moi qui suis à lui.'), L('narr', 'Une fente pour les yeux, des trous pour respirer. **Dedans, on ne voit qu’une bande de la pièce, large comme une règle.** Il est dans vos scellés.')], { item: 'heaume' }),
        A('dague', 3, 'Décrocher une dague, avec des gants', 'Une dague comme les autres', 'a décroché une dague, avec des gants', null, [L('quillard', 'J’en ai décroché une dans chaque main. On ne voit rien. On sent.'), L('narr', '**Sa main droite est plus basse que sa main gauche.** Elle est dans vos scellés.')], { item: 'dague' })
      ] },
    { id: 'salle', name: 'La grande salle', short: 'Banquet', icon: '♜', sub: 'Cent vingt convives', pieces: ['A03', 'A06', 'B11', 'C12'],
      desc: 'Des tables en fer à cheval, des bancs, une charpente haute comme une église. Il reste un cerf entier, moins un morceau. Les invités dorment sur les nappes, la couronne de travers.',
      actions: [
        A('chaise', 1, 'Chercher la place d’Aliette Sauvan', 'Un couvert propre', 'a trouvé la place d’Aliette Sauvan, au banquet', 'couvert_aliette', [L('narr', 'Entre le Duc et la chorale, il y a une assiette propre. Dans l’assiette, un petit carton : « A. Sauvan ». Au dos, elle a dessiné une tour, et des fenêtres, des petits ronds et des petits carrés, un rond, un carré, un rond, un carré.'), L('quillard', '**Elle comptait encore, en attendant la soupe.**')]),
        A('micro', 2, 'Se mettre devant le micro du Duc', 'Un, deux', 'a essayé le micro du Duc', 'micro_duc', [L('quillard', '[Dans toute la salle.] Un, deux. Un, deux. Il fait nuit, il fait froid, et j’ai des grelots.'), L('narr', 'Personne ne se réveille. Mais là-haut, derrière son rideau, **le pupitre a allumé un petit voyant vert : il écoute.**')]),
        A('photos', 3, 'Demander les photos des invités', 'Une forêt de téléphones', 'a regardé les photos de cent vingt invités', 'photos_invites', [L('quillard', 'J’ai mille quatre cents photos. Onze cents représentent le cerf.'), L('narr', 'Sur celles de 21 h 51, on fait toutes le même geste : la tête levée, la bouche ouverte, vers une lune qui s’allume. **Cent dix-neuf visages. Il manque quelqu’un pour dire « c’est moi qui l’ai faite ».**')])
      ] },
    { id: 'regie', name: 'La régie', short: 'Régie', icon: '☼', sub: 'Un pupitre derrière un rideau', pieces: ['C06', 'C10'],
      desc: 'Une galerie de bois, une échelle, un rideau de velours. Derrière, vingt curseurs, une chaise à roulettes, et une bouilloire. Une liste est punaisée au mur : « En cas de panne, respirer, puis Côme, 06 39 98 27 84. »',
      actions: [
        A('rideau', 1, 'Écarter le rideau', 'Une vue plongeante', 'a écarté le rideau de la régie', 'regie_vue', [L('quillard', 'D’ici, on voit toutes les assiettes, et le dessus de tous les chapeaux. Et si je ferme le rideau…'), L('narr', '**… plus personne ne voit s’il y a quelqu’un.** On entend seulement les musiciens, de l’autre côté, qui ronflent en trio.')]),
        A('curseurs', 3, 'Regarder les curseurs', 'Un peu de rouge', 'a regardé les curseurs du pupitre', 'curseur_tache', [L('narr', 'Vingt boutons noirs, polis par les doigts. Sous le dix-neuvième, sur le bois, une petite tache brune que l’on a essuyée trop vite.'), L('quillard', '**On s’est servi d’une main qui n’aurait pas dû.** J’ai fait un prélèvement. Avec une spatule à crème brûlée, mais propre.')])
      ] },
    { id: 'armurerie', name: 'L’armurerie', short: 'Armurerie', icon: '⛨', sub: 'Des hallebardes et un mannequin', pieces: ['C08'],
      desc: 'Des hallebardes en gerbe, des écus au mur, une odeur de cire et de vieux fer. Au milieu, un mannequin de bois porte l’armure de réserve. Au fond, un escalier descend à la cave.',
      actions: [
        A('mannequin', 1, 'Regarder le mannequin de face', 'Tout est à sa place', 'a salué un mannequin', 'mannequin_face', [L('quillard', 'De face, il est impeccable. On dirait mon premier commandant.'), L('narr', 'Elle lui tourne autour, par habitude. Dans le dos, une sangle passe par-dessus l’épaule. **Quelqu’un l’a rhabillé sans lumière, ou sans patience.**')]),
        A('gantelet', 2, 'Enlever le gantelet gauche', 'La mauvaise main', 'a enlevé un gantelet à un mannequin', null, [L('quillard', 'Le gantelet gauche est sur la main droite, et l’autre est sur l’autre. Il a l’air de se demander quoi faire de ses pouces.'), L('narr', '**En le prenant, quelque chose de très léger a bougé dedans.** Il est dans vos scellés.')], { item: 'gantelet' })
      ] },
    { id: 'cave', name: 'La cave voûtée', short: 'Cave', icon: '∩', sub: 'Zone interdite : signature du Chef d’équipe', pieces: ['C13'],
      lock: { role: 'chef', text: 'Zone interdite : une voûte s’est fendue l’hiver dernier. Seul le Chef d’équipe peut signer l’entrée.' },
      desc: 'Des tonneaux, un robinet qui goutte, des voûtes basses. On y descend par l’armurerie ou par les cuisines. Le long du mur rond, un vieux placard à bouteilles, vide depuis longtemps.',
      actions: [
        A('courant', 1, 'Approcher une bougie du placard', 'Une flamme penchée', 'a promené une bougie dans la cave', 'flamme_penchee', [L('narr', 'Devant les tonneaux, la flamme est droite. Devant l’escalier, elle est droite. Devant le vieux placard, **elle se couche, comme si quelqu’un soufflait dessus.**'), L('quillard', 'Un placard qui respire. Bon. Je recule d’un pas, et je fais semblant de trouver cela normal.')]),
        A('gonds', 2, 'Regarder les gonds du placard', 'De l’huile neuve', 'a regardé les gonds d’un placard', 'placard_huile', [L('quillard', 'Le bois a deux cents ans, les gonds aussi. L’huile a quinze jours.'), L('narr', '**Sur le sol, un quart de cercle est balayé tout net : le placard s’ouvre d’un bloc, souvent, et sans bruit.**')])
      ] },
    { id: 'forge', name: 'La forge', short: 'Forge', icon: '⚒', sub: 'Brune Chassagne', pieces: ['A09', 'A13', 'B05'],
      desc: 'Un foyer, une enclume, un baquet d’eau noire. Au mur, des pinces rangées par taille. Sur la porte, à la craie : « Brune Chassagne, 06 39 98 74 20. Frappez fort, je n’entends rien. »',
      actions: [
        A('jambon', 1, 'Essayer une copie sur un jambon', 'Le jambon gagne', 'a attaqué un jambon avec une dague de garde', 'jambon_essai', [L('brune', 'Allez-y. De toutes vos forces.'), L('narr', 'L’adjudante frappe. La dague rebondit, et part dans le baquet. Le jambon n’a rien.'), L('brune', '**Voilà. C’est pour cela que je dors la nuit. Enfin, que je dormais.**')]),
        A('allumettes', 2, 'Demander ce qu’il y a dans la boîte d’allumettes', 'Une poudre grise', 'a ouvert une boîte d’allumettes, à la forge', 'boite_allumettes', [L('narr', 'Pas une allumette. Une petite poudre brune et grise, très fine. Elle referme la boîte avant que l’on respire dessus.'), L('brune', '**C’est du temps. Je l’ai enlevé à quelqu’un. Un jour, je voudrais le lui rendre.**')], { when: { flag: 'brune_polie' } })
      ] },
    { id: 'voliere', name: 'La volière', short: 'Volière', icon: '✦', sub: 'Sidonie Maury et ses oiseaux', pieces: ['B12'],
      desc: 'Une bâche à la place du toit, trois faucons, deux buses, une chouette. Au mur, une ardoise et une balance. Sur la porte : « Sidonie Maury, 06 39 98 61 25. Laissez sonner, je suis peut-être dans un arbre. »',
      actions: [
        A('poids', 1, 'Peser un grelot', 'Quatre grammes', 'a pesé un grelot sur une balance à faucons', 'grelot_pese', [L('quillard', 'Quatre grammes. J’en ai trente et un. Je cherche seulement à savoir ce que je porte.'), L('narr', 'La balance imprime un ticket. **Dessus, il y a le poids, et, juste à côté, l’heure.** La fauconnière regarde le ticket sortir, et elle ne dit rien.')]),
        A('chouette', 2, 'Lever le poing gauche', 'Berthe', 'a levé le poing gauche devant une chouette', 'berthe_refus', [L('quillard', 'Je lève le poing, comme cela. … Rien. Elle me regarde comme ma belle-mère.'), L('sidonie', 'Elle ne vient que sur moi. **Même masquée, même dans le noir. C’est comme cela, une chouette. C’est très gênant.**')]),
        A('besace', 3, 'Demander la besace de la fauconnière', 'Une besace de cuir', 'a emprunté une besace, à la volière', null, [L('sidonie', '[Elle la garde un moment contre elle.] Il y a de la viande hachée dans la poche de devant. Dans l’autre… regardez vous-mêmes.'), L('narr', '**Elle est dans vos scellés.** La chouette suit la besace des yeux jusqu’à la porte.')], { item: 'besace' })
      ] },
    { id: 'chapelle', name: 'La chapelle', short: 'Chapelle', icon: '✝', sub: 'Une cloche et Barnabé Rouget', pieces: ['A10', 'B13'],
      desc: 'Une nef grande comme une grange, une corde qui pend du clocher, douze bancs très bien cirés. Derrière l’autel, un rideau. Une odeur de soupe. Près du bénitier, un vieux téléphone : 05 36 49 13 79.',
      actions: [
        A('corde', 1, 'Sonner la cloche', 'Un coup suffit', 'a sonné la cloche de la chapelle', 'cloche_essai', [L('quillard', '[Elle tire. Elle tire encore. Elle s’accroche. Elle monte.] Ah ! … C’est normal, que l’on décolle ?'), L('barnabe', 'Cent un coups, à la main, cela fait cinq minutes, et cela ne se fait pas en pensant à autre chose. **On ne quitte pas une cloche. C’est elle qui vous tient.**')]),
        A('lit', 2, 'Regarder derrière le rideau', 'Un lit bien fait', 'a refermé un rideau, à la chapelle', 'lit_chapelle', [L('narr', 'Un matelas, fait au carré. Un réchaud, une casserole, un calendrier de l’hiver dernier. Et une photo : quatre maçons, et un gamin qui mange une tartine.'), L('quillard', '**Je n’ai rien vu. [Elle referme le rideau, bien droit.] C’est noté, mais je n’ai rien vu.**')], { when: { flag: 'barnabe_porte' } })
      ] },
    { id: 'secours', name: 'Le poste de secours', short: 'Secours', icon: '✚', sub: 'Une tente et une infirmière', pieces: ['A02', 'A08', 'B10'],
      desc: 'Une tente blanche au pied du rempart, une civière, une infirmière qui tricote. Sur la table, le cahier des bobos, et une boîte de pansements dehors, « servez-vous, mais signez ».',
      actions: [
        A('violette', 1, 'Partager des biscuits avec Violette', 'Treize biscuits', 'a compté des biscuits avec Violette Perrin', 'violette_biscuits', [L('violette', 'Il y en a dix, plus trois. C’est comme Aliette. Elle a pris mon pouce, mon grand doigt, et celui-là.'), L('quillard', 'Et qu’est-ce qu’elle a dit, au dernier ?'), L('violette', '**Elle a dit : « Tiens. Il est là. »**')]),
        A('boite', 2, 'Recompter les pansements', 'Il manque une bande', 'a recompté les pansements', 'bande_manquante', [L('coste', 'Il manque une bande de sept centimètres et une compresse. Cela ne va pas sur un genou. Cela va sur une main.'), L('narr', 'Sur le couvercle, il y a une trace de pouce. **Gauche.**')])
      ] },
    { id: 'rempart', name: 'Le chemin de ronde', short: 'Rempart', icon: '▟', act: 2, sub: 'À huit mètres au-dessus des douves', pieces: ['B06'],
      lock: { flag: 'z:photo', text: 'Un garde-corps d’un côté, rien du tout de l’autre. L’adjudante Quillard veut bien y monter, mais elle demande une bonne raison : commencez par faire parler une photo (énigme de l’acte II).' },
      desc: 'Le mur du château, vu d’en haut. D’un côté, les douves noires, et les phares d’une voiture. De l’autre, la cour, et la grosse tour, toute ronde, avec ses petites lumières. Un créneau est cassé.',
      actions: [
        A('creneau', 2, 'S’accouder au créneau cassé', 'La place de la photographe', 's’est accoudée à un créneau cassé', 'creneau_casse', [L('narr', 'Dans la mousse, trois petits trous ronds, en triangle : les pieds d’un appareil photo. À côté, un noyau de cerise.'), L('lou', '[Au téléphone.] Oui, les cerises, c’est moi. **C’est bien là. On voit la tour de trois quarts, et l’on a froid aux genoux.**')]),
        A('phares', 3, 'Regarder la voiture, de l’autre côté', 'Une voiture grise', 'a regardé une voiture, de l’autre côté des douves', 'voiture_grise', [L('quillard', 'Une grosse voiture grise. Moteur éteint. Le conducteur a posé quelque chose sur le tableau de bord. Je prends la longue-vue de la chorale.'), L('narr', '**C’est une balance de cuisine.**')])
      ] },
    { id: 'roulotte', name: 'La roulotte bleue', short: 'Roulotte', icon: '⌂', act: 2, sub: 'Des rideaux jaunes et un perron', pieces: ['C01', 'C04', 'C09'],
      lock: { flag: 'z:regie', text: 'La porte est fermée à clé, et le juge demande une raison écrite. Vous n’en aurez pas avant l’acte III, et il faudra d’abord éteindre un alibi (énigme de l’acte III).' },
      desc: 'Une roulotte de théâtre, repeinte trop souvent. Un perron de deux marches, une lampe-tempête, des rideaux jaunes. Dedans, tout est plié, étiqueté, rangé, comme dans une loge.',
      actions: [
        A('perron', 3, 'S’asseoir sur le perron', 'Une marche, deux marches', 's’est assise sur le perron de la roulotte', 'perron_traits', [L('narr', 'Sur le montant de la porte, il y a des petits traits au crayon. Pas des tailles d’enfant : des dates. Un trait par soir de spectacle. Le dernier est de 2031.'), L('quillard', '**Il a laissé de la place, au-dessus.**')])
      ] }
  ]
};

// ---------- Pièces sous scellés ----------
// Décalques et inscriptions : { p, n, u, size, text | path, color, bg, font, weight } ; mesures en mètres, angles en degrés.
const MAIN = { font: 'Caveat, cursive', weight: 700 }; const GRAVE = { font: 'Oswald, sans-serif', weight: 600 };
const S = (s, mat, color, o) => ({ s, mat, color, ...o });
const LANTERNE = [{ p: [0, 0.0125, 0.0735], n: [0, 0, 1], size: [0.05, 0.016], text: 'A. S.', color: '#efe2c0', ...MAIN }];
const ROLE = [
  { p: [0, 0.178, 0.0032], n: [0, 0, 1], size: [0.17, 0.05], text: ['Payé à maître Jehan, maçon,', 'pour les degrés de la Vis :'], color: '#4a2f1a', ...MAIN },
  { p: [0, 0.137, 0.0032], n: [0, 0, 1], size: [0.15, 0.028], text: '156 marches', color: '#8a2a1c', ...MAIN },
  { p: [0, 0.104, 0.0032], n: [0, 0, 1], size: [0.16, 0.026], text: 'Item, 24 archières', color: '#8a2a1c', ...MAIN },
  { p: [0, 0.071, 0.0032], n: [0, 0, 1], size: [0.17, 0.026], text: 'Item, 2 portes en bas, 2 en haut', color: '#4a2f1a', ...MAIN },
  { p: [0, 0.15, -0.0032], n: [0, 0, -1], size: [0.17, 0.07], text: ['En montant : A, B, C…', 'En redescendant : Z, Y, X…'], color: '#5a5f66', ...MAIN },
  { p: [0, 0.088, -0.0032], n: [0, 0, -1], size: [0.15, 0.03], text: 'A devient Z. Z devient A.', color: '#5a5f66', ...MAIN }
];
const HEAUME = [{ g: 'visiere', p: [0, 0.128, 0.0905], n: [0, 0, -1], size: [0.05, 0.02], text: 'T. M.', color: '#e9e2d0', ...MAIN }, { p: [0.0, 0.043, 0.1245], n: [0, 0.1, 1], size: [0.05, 0.014], text: '4,1 kg', color: '#3a3f44', ...GRAVE }];
const GANTELET = [{ p: [0.0, 0.0585, 0.142], n: [0, 1, 0.12], u: [0, 0, -1], size: [0.036, 0.02], text: 'G. 2', color: '#2a2f34', ...GRAVE }];
const PANNEAU = [{ p: [0.02, 0.2, -0.0405], n: [0, 0, -1], size: [0.2, 0.05], text: 'T. L.', color: '#b3262b', ...GRAVE }, { p: [0.02, 0.145, -0.0405], n: [0, 0, -1], size: [0.24, 0.035], text: 'Le Roi Lear, acte III : la lande', color: '#3a3f55', ...MAIN }, { p: [-0.1, 0.06, -0.0405], n: [0, 0, -1], size: [0.12, 0.03], text: 'n° 12, sens →', color: '#2a7a4a', ...MAIN }];
const DAGUE = [{ p: [0.1035, 0.0335, 0.012], n: [0, 1, 0.5], u: [0, 0.5, -1], size: [0.016, 0.014], text: '7', color: '#1d1a16', bg: '#d9c48c', ...GRAVE }, { g: 'bouchon', p: [-0.158, 0.0395, 0], n: [0, 1, 0], size: [0.0105, 0.0085], text: 'T L', color: '#26282b', ...GRAVE }];
const COPIE = [{ p: [0.148, 0.022, 0], n: [1, 0, 0], size: [0.017, 0.015], text: ['B. C.', '13'], color: '#1d140c', ...GRAVE }];
const BESACE = [{ g: 'rabat', p: [0, 0.128, 0.0585], n: [0, 0, 1], size: [0.06, 0.018], text: 'S. MAURY', color: '#e9d9b0', ...GRAVE }, { p: [0.045, 0.118, 0.0475], n: [0, 0.3, 1], size: [0.078, 0.052], text: ['Samedi, 21 h 30, à la cave.', 'Elle est sur le mannequin.', 'Merci, tu me sauves.', 'C.'], color: '#27406b', bg: '#f4eedd', ...MAIN }];

export const items = [
  { id: 'lanterne', act: 1, name: 'La lanterne d’Aliette Sauvan', desc: 'Une lanterne de fer, à quatre vitres. Elle est tombée, et une vitre est fendue. Dedans, une bougie ivoire, plus tout à fait droite.', where: 'Dans le chartrier, contre le corps (scène « La Vis »), ou au laboratoire.', model: 'objet-lanterne', props: { ecrits: LANTERNE }, view: [24, 14] },
  { id: 'rouleau', act: 1, name: 'Le rôle de 1384', desc: 'Un parchemin de comptes, entre deux bâtons de buis. L’encre a bruni. Au dos, quelqu’un a écrit au crayon il y a quinze jours.', where: 'Dans l’armoire aux rouleaux (scène « La Vis »).', model: 'objet-rouleau', props: { ecrits: ROLE }, view: [14, 8] },
  { id: 'craie', act: 1, name: 'Un bout de craie', desc: 'Trouvé par le docteur Malzac dans la poche de sa robe. Il est usé d’un seul côté, comme une craie qui a surtout servi à écrire des chiffres.', where: 'Pendant l’examen du corps, ou en appelant le docteur Malzac.', view: [20, 34],
    parts: [S('cyl', 'satin', '#f4f1ea', { r: 0.0065, h: 0.046, at: [0, 0.0068, 0], rot: [0, 22, 90], seg: 18 }), S('ball', 'satin', '#e9e5db', { r: 0.0062, at: [-0.0215, 0.0068, 0.0087], scale: [0.7, 1, 1] }), S('ball', 'satin', '#efece4', { r: 0.0022, at: [0.031, 0.0016, 0.011] }), S('ball', 'satin', '#efece4', { r: 0.0016, at: [0.036, 0.0012, 0.004] })] },
  { id: 'heaume', act: 2, name: 'Le heaume du Chevalier', desc: 'Un pot de fer, une fente, un plumet blanc. On le pose sur une tête, et la tête disparaît. C’est à cela qu’il sert.', where: 'Dans la salle des gardes (écran « Carte »).', model: 'objet-heaume', props: { ecrits: HEAUME }, view: [26, 8] },
  { id: 'gantelet', act: 2, name: 'Le gantelet de l’armure de réserve', desc: 'Un gant de cuir sous des écailles de fer. Il était sur la mauvaise main du mannequin. Quelque chose bouge à l’intérieur.', where: 'À l’armurerie (écran « Carte »).', model: 'objet-gantelet', props: { ecrits: GANTELET }, view: [-30, 34] },
  { id: 'panneau', act: 2, name: 'Un morceau de mur', desc: 'Une pierre du quatorzième siècle, avec sa mousse, ses éclats et une araignée. Elle pèse trois cents grammes.', where: 'Dans la Vis, à la douzième marche (écran « Carte »).', model: 'objet-panneau', props: { ecrits: PANNEAU }, view: [20, 8] },
  { id: 'corde', act: 2, name: 'Un brin de la corde', desc: 'Dix centimètres de chanvre, coupés dans la rampe du second escalier. Une tache brune en fait presque le tour, comme une main.', where: 'Dans le second escalier (fouille à la lampe).', view: [18, 30],
    parts: [S('cyl', 'fabric', '#b79a68', { r: 0.011, h: 0.1, at: [0, 0.011, 0], rot: [0, 12, 90], seg: 16 }), ...[-0.042, -0.028, -0.014, 0, 0.014, 0.028, 0.042].map((x) => S('ring', 'fabric', '#a58754', { r: 0.0108, t: 0.0026, at: [x * 0.978, 0.011, -x * 0.208], rot: [0, 102, 14], seg: 18 })), S('cyl', 'fabric', '#5a231a', { r: 0.0126, h: 0.034, at: [0.008, 0.011, -0.0017], rot: [0, 12, 90], seg: 16 }), S('cyl', 'fabric', '#c9b07e', { r: 0.0032, h: 0.014, at: [-0.054, 0.012, 0.0145], rot: [0, 30, 80], seg: 8 }), S('cyl', 'fabric', '#c9b07e', { r: 0.003, h: 0.013, at: [-0.053, 0.008, 0.008], rot: [0, -10, 100], seg: 8 })] },
  { id: 'gelatine', act: 2, name: 'Un morceau de plastique orange', desc: 'Transparent, souple, découpé aux ciseaux, avec un bord brûlé. Quand on le met devant une lampe blanche, la lampe devient une bougie.', where: 'Dans le second escalier (fouille à la lampe).', view: [22, 40],
    parts: [S('box', 'gloss', '#e08a2e', { size: [0.062, 0.0012, 0.048], at: [0, 0.0014, 0], rot: [0, 14, 0], bevel: 0.0005 }), S('box', 'gloss', '#c56a18', { size: [0.022, 0.0013, 0.012], at: [0.026, 0.0026, -0.018], rot: [0, 40, 6], bevel: 0.0005 }), S('box', 'gloss', '#7a3a12', { size: [0.018, 0.0014, 0.004], at: [-0.024, 0.0024, 0.024], rot: [0, 16, 0], bevel: 0.0005 })],
    decals: [{ p: [0.004, 0.0021, 0.004], n: [0, 1, 0], u: [-0.24, 0, -0.97], size: [0.022, 0.012], text: '204', color: '#5a2a0c', ...MAIN }] },
  { id: 'carnet', act: 2, name: 'Le carnet à élastique', desc: 'Un carnet d’école, gonflé d’avoir servi. La moitié des pages est en clair (B14). L’autre moitié ressemble à une langue de pays très lointain.', where: 'Au chartrier, sous la dernière marche (écran « Carte »).', view: [24, 36],
    parts: [S('box', 'paper', '#efe6d0', { size: [0.1, 0.013, 0.142], at: [0, 0.0095, 0], bevel: 0.001 }), S('box', 'leather', '#2f6f62', { size: [0.106, 0.0024, 0.15], at: [0, 0.0172, 0], bevel: 0.001 }), S('box', 'leather', '#2f6f62', { size: [0.106, 0.0024, 0.15], at: [0, 0.0014, 0], bevel: 0.001 }), S('box', 'leather', '#275c51', { size: [0.0026, 0.0176, 0.15], at: [-0.0525, 0.0093, 0], bevel: 0.001 }), S('box', 'rubber', '#c8332e', { size: [0.0052, 0.0014, 0.152], at: [0.038, 0.0191, 0], bevel: 0.0005 })],
    decals: [{ p: [-0.006, 0.0186, -0.03], n: [0, 1, 0], size: [0.06, 0.03], text: ['Questions', 'sans réponse'], color: '#23313d', bg: '#efe6cc', ...MAIN }] },
  { id: 'dague', act: 3, name: 'La dague du piton 7', desc: 'Trente et un centimètres, une petite boule de cire au bout, une étiquette de laiton. À côté des autres, on ne la remarque pas. C’est tout ce qu’on lui demandait.', where: 'Dans la salle des gardes (écran « Carte »).', model: 'objet-dague', props: { ecrits: DAGUE }, view: [18, 26] },
  { id: 'copie', act: 3, name: 'La dague de la vitrine', desc: 'Brune, piquée, vénérable. On dirait qu’elle a six cents ans. Elle a dix semaines, et elle sent un peu le vinaigre.', where: 'Dans la roulotte bleue (perquisition minutée).', model: 'objet-copie', props: { ecrits: COPIE }, view: [18, 26] },
  { id: 'besace', act: 3, name: 'La besace de Sidonie Maury', desc: 'Un sac de cuir, couvert de griffures, avec un rabat. Dedans, une fleur, et un papier plié.', where: 'À la volière (écran « Carte »).', model: 'objet-besace', props: { ecrits: BESACE }, view: [20, 16] },
  { id: 'lampe', act: 3, name: 'La lampe de coulisse', desc: 'Une petite lampe de poche carrée, comme en ont les régisseurs pour ne pas gêner le spectacle. Devant le verre, un morceau d’orange, découpé aux ciseaux.', where: 'Dans la roulotte bleue (perquisition minutée).', view: [28, 22],
    parts: [S('box', 'plastic', '#23262a', { size: [0.05, 0.034, 0.092], at: [0, 0.017, 0], bevel: 0.006 }), S('cyl', 'steel', '#8f969c', { r: 0.0205, h: 0.012, at: [0, 0.019, 0.05], rot: [90, 0, 0], seg: 26 }), S('cyl', 'gloss', '#e08a2e', { r: 0.0172, h: 0.0126, at: [0, 0.019, 0.0503], rot: [90, 0, 0], seg: 26 }), S('box', 'rubber', '#b3262b', { size: [0.014, 0.004, 0.02], at: [0, 0.0352, 0.012], bevel: 0.0015 }), S('ring', 'steel', '#8f969c', { r: 0.011, t: 0.0018, at: [0, 0.026, -0.05], rot: [90, 0, 0], seg: 18 })],
    decals: [{ p: [0.0252, 0.017, -0.01], n: [1, 0, 0], size: [0.05, 0.018], text: 'Lampion, régie', color: '#efe2c0', ...MAIN }] }
];
export const lab = [
  { item: 'lanterne', act: 1, delay: 5, title: 'Lanterne', sets: ['labo_lanterne'], result: 'Elle est tombée d’un mètre, sur un coin. La vitre est fendue, la bougie a penché, la cire a noyé la mèche : une seconde, pas plus. **Personne ne l’a soufflée, personne ne l’a relevée.** On a tué à côté d’une petite lumière qui s’éteignait, et on ne l’a pas regardée.' },
  { item: 'rouleau', act: 1, delay: 6, title: 'Rôle de 1384', sets: ['labo_rouleau'], result: 'L’encre est d’époque, le mouton aussi. Au dos, le crayon est tout récent. Et sur le bord, il y a deux sortes de doigts : ceux d’Aliette Sauvan, pleins de craie, et **ceux de quelqu’un qui avait de la peinture grise sous les ongles**. On a donc remis des rouleaux en place, un jour où elle n’était pas là.' },
  { item: 'craie', act: 1, delay: 4, title: 'Bout de craie', sets: ['labo_craie'], result: 'De la craie d’école, blanche, sans mystère. J’ai comparé avec le petit « 72 ? » tracé sur la dernière marche : c’est la même. **Elle l’a donc écrit cette nuit-là, en arrivant, avant de lever les yeux.** Elle a pris le temps de poser sa question par terre.' },
  { item: 'gantelet', act: 2, delay: 7, title: 'Gantelet', sets: ['labo_gantelet'], result: 'La plume est à une chouette effraie, adulte, en pleine forme. Le cuir est percé de huit petits trous tout neufs, deux fois quatre. **Un oiseau s’est posé là, de tout son poids, sans se presser.** On ne se pose pas comme cela sur une armure. On se pose comme cela chez soi.' },
  { item: 'corde', act: 2, delay: 7, title: 'Brin de corde', sets: ['labo_corde'], result: 'Du sang humain, et ce n’est pas celui de Mme Sauvan. La main serrait fort, et elle descendait. **Il y a de quoi faire un test ADN. Un seul** : à vous de choisir à qui le comparer. La coupure est au creux de la paume droite. Cela se bande, cela se cache, et cela fait mal quand on tourne une clé.' },
  { item: 'gelatine', act: 2, delay: 5, title: 'Plastique orange', sets: ['labo_gelatine'], result: 'C’est une gélatine de projecteur. On met cela devant une lampe, au théâtre, pour changer l’heure qu’il est. **La référence 204 s’appelle « bougie ».** Au château, je ne connais qu’un seul rouleau de 204 : il est à la régie, et il lui manque un coin.' },
  { item: 'copie', act: 3, delay: 6, title: 'Dague de la vitrine', sets: ['labo_copie'], result: 'Acier de 2035, thé noir, vinaigre, et un peu de terre de jardin. 410 grammes tout rond. Elle est mouchetée, elle est poinçonnée, elle est très belle. **Sur le manche, une bande de sang séché, en travers : celui qui l’a emportée saignait déjà.**' },
  { item: 'besace', act: 3, delay: 5, title: 'Besace', sets: ['labo_besace'], result: 'La fleur est une pâquerette, cueillie samedi soir, dans l’herbe de la cour. Le papier vient d’un bloc de la régie : au verso, en creux, on lit « effet 16, toit ». **Il a écrit son alibi et sa demande sur le même bloc, l’un au-dessus de l’autre.**' },
  { item: 'lampe', act: 3, delay: 4, title: 'Lampe de coulisse', sets: ['labo_lampe'], result: 'Le bord de la gélatine va avec le morceau trouvé à la marche 57, dent pour dent. Et sous la lampe, il y a une ligne de cire et de poussière en demi-cercle. **Elle a été posée sur le rebord d’une archère. Il l’avait oubliée là, le temps de souffler.**' }
];

// ---------- Test ADN express : une seule cartouche ----------
const no = 'Pas de correspondance.';
export const dna = [
  { id: 'adn', act: 3, item: 'corde', delay: 12, cost: 10, power: 'morgue', title: 'Qui a saigné sur la corde ?',
    intro: 'Dans le second escalier, une main coupée a serré la corde en redescendant. Perrine Dargent a **une seule cartouche** : elle compare ce sang à une seule personne, en 12 minutes. Pour la comparaison, l’adjudante Quillard a ramassé les gobelets du banquet. Elle a aussi rapporté celui du cerf, par erreur.',
    missing: 'Il faut d’abord avoir un brin de la corde : il est dans le second escalier (écran « Carte », La Vis, fouille à la lampe).',
    candidates: [
      { id: 'amaury', name: 'Amaury de Vireval', sub: 'Châtelain (dix-neuf générations de sang bleu)', result: `${no} Son sang est rouge, comme tout le monde. Il a demandé si l’on pouvait garder le résultat pour la visite du mercredi.` },
      { id: 'sidonie', name: 'Sidonie Maury', sub: 'Fauconnière (les mains pleines de griffures)', result: `${no} Elle a trente et une cicatrices sur la main gauche, et pas une seule sur la droite. Elle a donné un gobelet, et trois plumes, « au cas où ».` },
      { id: 'come', name: 'Côme Lagarde', sub: 'Régisseur (garde ses gants, même pour le café)', match: true, sets: ['adn_come'], result: '**Correspondance totale.** Le sang de la corde est celui de Côme Lagarde. Il est donc redescendu par le second escalier avec une paume ouverte. Il avait dit qu’il n’y avait rien, dans ces murs, que du vent et des pigeons.' },
      { id: 'tristan', name: 'Tristan Morvan', sub: 'Cascadeur (a saigné dans onze films)', result: `${no} Dans son gobelet, il y a de la tisane et un antidouleur. Il a demandé si ce serait douloureux. On lui a rappelé que c’était un gobelet.` },
      { id: 'barnabe', name: 'Barnabé Rouget', sub: 'Maçon à la retraite (des mains comme des truelles)', result: `${no} On a trouvé de la soupe, de la chaux, et une belle santé. Sa dernière coupure date de 1987. Il se rappelle la pierre.` }
    ] }
];

// ---------- Preuves en 3D ----------
const M = (id, p, n, zoom, label, text, sets, extra = {}) => ({ id, p, n, zoom, label, text, sets: [sets], ...extra });
export const objects3d = [
  { id: 'lanterne', act: 1, item: 'lanterne', name: 'La lanterne d’Aliette', view: [24, 14], model: 'objet-lanterne',
    intro: 'Quatre vitres, un anneau, une bougie. Elle éclairait les marches une par une, pour que les enfants puissent les compter. Tournez-la, puis ouvrez la petite porte.',
    opens: { g: 'porte', label: 'Ouvrir la petite porte', back: 'Refermer la porte', move: [0, 0, 0], rot: [0, -112, 0], look: [14, 10] },
    props: { ecrits: LANTERNE },
    marks: [
      M('coin', [0.058, 0.03, 0.058], [1, 0.2, 1], 1.5, 'Un coin tordu', 'Le fer est plié, et la vitre d’à côté est fendue de bas en haut. **Elle est tombée d’un seul coup, d’une main qui s’est ouverte.** On n’a pas lutté autour d’elle : tout le reste est intact.', 'lanterne_coin', { key: true }),
      M('anneau', [0, 0.262, 0], [0, 0.6, 1], 1.5, 'L’anneau', 'Du fil de laine rouge, enroulé tout autour, pour ne pas se brûler les doigts. Il est usé au même endroit, depuis quarante ans. **C’est l’empreinte d’une main qui montait des escaliers.**', 'lanterne_anneau'),
      M('bougie', [0, 0.1, 0.02], [0, 0.1, 1], 1.7, 'La bougie', '**Cent trois millimètres.** Neuve, elle en fait cent vingt. Il lui en manque dix-sept, et chacun d’eux vaut trois minutes. C’est une petite horloge, qui ne sonne pas, et qui s’est arrêtée au bon moment.', 'lanterne_bougie', { needs: 'open', key: true, zone: 'À l’intérieur' }),
      M('meche', [0.006, 0.142, 0.004], [0.1, 0.3, 1], 2, 'La mèche', 'Noyée dans la cire, et d’un seul côté. Une bougie que l’on souffle garde la tête haute. **Celle-ci s’est couchée pendant qu’elle brûlait encore.**', 'lanterne_meche', { needs: 'open', zone: 'À l’intérieur' })
    ] },
  { id: 'rouleau', act: 1, item: 'rouleau', name: 'Le rôle de 1384', view: [14, 8], model: 'objet-rouleau',
    intro: 'Au Moyen Âge, on ne tournait pas les pages : on déroulait. Ce rouleau a dormi six siècles et demi dans une armoire. Lisez-le, puis passez derrière : elle a écrit au dos.',
    props: { ecrits: ROLE },
    marks: [
      M('marches', [0, 0.137, 0.004], [0, 0, 1], 1.4, 'Le compte des marches', '« 156 marches. » Le scribe a fait un petit trait par dizaine, dans la marge. Il a recompté. **Il était payé pour ne pas se tromper.**', 'rouleau_marches', { key: true }),
      M('archieres', [0.06, 0.104, 0.004], [0.1, 0, 1], 1.5, 'Le compte des fenêtres', '« 24 archières. » Sous le mot, un tout petit dessin : une fente, une autre fente, l’une au-dessus de l’autre, et entre les deux, **deux lignes qui tournent sans se toucher**.', 'rouleau_archieres', { key: true }),
      M('dos', [0, 0.15, -0.004], [0, 0, -1], 1.3, 'Au crayon, au dos', '« En montant : A, B, C. En redescendant : Z, Y, X. A devient Z, Z devient A. » C’est une règle du jeu, écrite pour elle-même. **Quelque part, elle a donc écrit quelque chose en redescendant l’alphabet.**', 'rouleau_alphabet', { key: true, zone: 'Au dos' }),
      M('baton', [0.112, 0.222, 0], [0.8, 0.3, 0.5], 1.6, 'Un bâton de buis', 'Il est poli par les mains. Le parchemin s’enroulait autour, comme un escalier autour de son pilier. **On appelait cela un rôle. Les acteurs y ont pris leur mot, et ils ne l’ont jamais rendu.**', 'rouleau_baton', { zone: 'En haut' })
    ] },
  { id: 'heaume', act: 2, item: 'heaume', name: 'Le heaume du Chevalier', view: [26, 8], model: 'objet-heaume',
    intro: 'Celui de Tristan Morvan. Le même que celui de l’armure de réserve : mêmes trous, même fente, même plumet. C’est très pratique, une tête que l’on peut échanger. Relevez la visière.',
    opens: { g: 'visiere', label: 'Relever la visière', back: 'Baisser la visière', move: [0, 0.03, -0.012], rot: [-58, 0, 0], look: [6, 4] },
    props: { ecrits: HEAUME },
    marks: [
      M('fente', [0, 0.158, 0.118], [0, 0.1, 1], 1.5, 'La fente', 'Un centimètre de haut. On voit un morceau de mur, un morceau de porte, et personne en entier. **Deux personnes qui se croisent là-dedans se voient l’une l’autre comme dans une boîte aux lettres.**', 'heaume_fente', { key: true }),
      M('trous', [0.05, 0.085, 0.104], [0.4, 0, 1], 1.6, 'Les trous d’aération', 'Sept d’un côté, sept de l’autre. La voix en sort toute plate, comme d’un tuyau. **C’est pour cela que le Chevalier ne parle pas : on ne saurait même pas si c’est un homme ou une femme.**', 'heaume_trous', { key: true }),
      M('plumet', [0, 0.31, -0.02], [0.3, 0.4, 1], 1.2, 'Le plumet', 'Douze centimètres de plume blanche, tout en haut. Il arrive toujours au même endroit, sur le poteau de la porte, **si c’est toujours la même personne qui le porte.**', 'heaume_plumet', { zone: 'Tout en haut' }),
      M('dedans', [0.024, 0.122, 0.071], [0, 0.1, 1], 1.4, 'À l’intérieur', 'Un bonnet de coton, trempé, et une étiquette : « T. M. » Dans le rembourrage, un petit papier plié : « Mon grand muet, vous avez encore ri. A. » **Elle lui glissait des mots là où il ne pouvait pas les perdre.**', 'heaume_dedans', { needs: 'open', zone: 'Sous la visière' })
    ] },
  { id: 'gantelet', act: 2, item: 'gantelet', name: 'Le gantelet gauche', view: [-30, 34], model: 'objet-gantelet',
    intro: 'De petites écailles d’acier, cousues sur un gant de cuir. Il vient de l’armure de réserve. Tournez-le : une main laisse toujours quelque chose dans un gant.',
    props: { ecrits: GANTELET },
    marks: [
      M('serres', [0, 0.062, 0.03], [0, 1, 0.2], 1.6, 'Des marques en étoile', 'Quatre trous, puis quatre autres, bien enfoncés dans le cuir, entre les écailles. Trois devant, un derrière. **Ce n’est pas une arme. C’est une patte.**', 'gantelet_serres', { key: true }),
      M('plume', [0.02, 0.05, 0.158], [0.2, 0.3, 1], 1.8, 'Une plume', 'Coincée dans la manchette. Rousse, avec de petites barres brunes, et si légère qu’elle bouge quand on la regarde. **Personne n’élève de chouette dans une armure.**', 'gantelet_plume', { key: true, zone: 'Dans la manchette' }),
      M('boucle', [-0.054, 0.035, 0.12], [-1, 0.2, 0.2], 1.7, 'La sangle', 'Trois trous pour régler le poignet. Le plus large est usé par des années de bénévoles. **Samedi soir, on a serré au plus petit.** Le cuir n’avait jamais été plié là.', 'gantelet_boucle', { key: true, zone: 'Sur le côté' }),
      M('pouce', [0.052, 0.034, -0.02], [1, 0.4, -0.2], 1.6, 'Le pouce', 'À l’intérieur du pouce, une tache claire : de la viande hachée, toute fraîche. La brigade scientifique a relu sa phrase deux fois. **Il y a dans ce château une seule personne qui nourrit quelqu’un à la main.**', 'gantelet_pouce')
    ] },
  { id: 'panneau', act: 2, item: 'panneau', name: 'Un mur de trois cents grammes', view: [20, 8], model: 'objet-panneau',
    intro: 'De face, c’est le quatorzième siècle. Prenez-le en main, et faites le tour. Un décor n’a jamais qu’un côté.',
    props: { ecrits: PANNEAU },
    marks: [
      M('araignee', [0.13, 0.225, 0.045], [0.2, 0.2, 1], 1.8, 'Une araignée', 'Huit pattes, une ombre, et même une toile, à moitié défaite. Elle est peinte. **Personne ne pose la main sur un mur où il y a une araignée. Celui qui a fait cela connaît les gens.**', 'panneau_araignee', { key: true }),
      M('tranche', [0.205, 0.14, 0], [1, 0, 0.1], 1.6, 'La tranche', 'Du blanc, tout en petites billes. Du polystyrène, coupé au fil chaud, bien droit. On a mis plus de soin à ce mur qu’à beaucoup de vrais.', 'panneau_tranche', { zone: 'Sur le côté' }),
      M('cachet', [0.02, 0.2, -0.043], [0, 0, -1], 1.4, 'Deux lettres au pochoir', '« **T. L.** » Et dessous, à la main : « Le Roi Lear, acte III : la lande. » Ce mur a donc déjà joué autre chose, ailleurs. **On a retourné un vieux décor, et l’on a peint sur l’envers.**', 'panneau_cachet', { key: true, zone: 'Au dos' }),
      M('fleche', [-0.1, 0.06, -0.043], [0, 0, -1], 1.6, 'Une flèche verte', '« n° 12, sens → ». Douze, comme la douzième marche. Il a numéroté son mur pour pouvoir l’enlever et le remettre **dans le noir, du bon côté, et souvent.**', 'panneau_fleche', { zone: 'Au dos' })
    ] },
  { id: 'dague', act: 3, item: 'dague', name: 'La Miséricorde, parmi les fausses', view: [18, 26], model: 'objet-dague',
    intro: 'On l’appelait « miséricorde » parce qu’elle servait à abréger. Elle a six cent cinquante et un ans, et un numéro de vestiaire. Tournez-la, puis ôtez la boule de cire, au bout.',
    opens: { g: 'bouchon', label: 'Ôter le bouchon de cire', back: 'Remettre le bouchon', move: [-0.012, -0.021, 0.044], rot: [0, 40, 0], look: [-34, 24] },
    props: { ecrits: DAGUE },
    marks: [
      M('numero', [0.1035, 0.036, 0.013], [0, 1, 0.5], 1.7, 'Le numéro 7', 'Une petite étiquette de laiton. C’était la place d’une copie. **Aliette Sauvan l’avait choisie parce que c’était l’âge des enfants qui posent les meilleures questions.** C’est écrit dans le cahier de la costumerie, et personne n’avait compris.', 'dague_numero'),
      M('garde', [0.052, 0.038, 0.036], [0, 0.8, 1], 1.8, 'L’ébréchure', 'Sur la garde, une dent manque, et le bord coupe comme un rasoir. C’est écrit dans le certificat. Il reste un peu de brun, tout au fond. **Le manche avait déjà taché bien des paumes. Il en a taché une de plus.**', 'dague_garde', { key: true }),
      M('empreinte', [-0.158, 0.042, 0], [-0.2, 1, 0.2], 2, 'Deux lettres dans la cire', 'La boule est de travers. Quelqu’un l’a remise en place, encore molle, en appuyant de toutes ses forces. **Il n’avait pas enlevé sa bague : T L, dans un rond, à l’envers.**', 'dague_empreinte', { key: true, zone: 'Au bout' }),
      M('pointe', [-0.146, 0.026, 0], [-0.8, 1, 0.1], 1.9, 'La vraie pointe', 'Trois arêtes, et elles sont toujours vives. Sous la boule, il y avait **six cents ans de patience**. Avec cinq euros de cire, on en avait fait un accessoire. Il a suffi que la cire saute.', 'dague_pointe', { needs: 'open', key: true, zone: 'Sous le bouchon' })
    ] },
  { id: 'copie', act: 3, item: 'copie', name: 'La treizième copie', view: [18, 26], model: 'objet-copie',
    intro: 'Voilà ce qu’il a volé. Une arme superbe, brunie, piquée, pleine de siècles. Prenez-la en main. Puis retournez-la, comme fait Edwige Lenoir avec les petites cuillères.',
    props: { ecrits: COPIE },
    marks: [
      M('pointe', [-0.152, 0.024, 0], [-0.6, 0.6, 0.5], 1.8, 'La pointe', 'Une petite boule, bien ronde. Elle ne percerait pas une crème brûlée. **S’il l’avait essayée une seule fois, sur une seule pomme, il aurait su.**', 'copie_pointe', { key: true }),
      M('patine', [-0.05, 0.034, 0.004], [0, 1, 0.3], 1.5, 'La patine', 'Du brun, du roux, et des petits points noirs, très réussis. Et tout près de la garde, un rond parfait. **C’est un fond de tasse. Brune Chassagne a fait une pause.**', 'copie_patine', { key: true }),
      M('poincon', [0.15, 0.022, 0], [1, 0.1, 0.1], 2, 'Sous le pommeau', '« B. C. 13. » Elle signe toutes ses pièces, là où personne ne regarde. **C’était écrit dessus. Il fallait seulement la retourner.**', 'copie_poincon', { key: true, zone: 'Sous le pommeau' })
    ] },
  { id: 'besace', act: 3, item: 'besace', name: 'La besace de la fauconnière', view: [20, 16], model: 'objet-besace',
    intro: 'Un sac qui a vu passer beaucoup de poussins congelés. Sidonie Maury vous l’a donnée sans rien dire. Elle savait ce qu’il y avait dedans. Soulevez le rabat.',
    opens: { g: 'rabat', label: 'Soulever le rabat', back: 'Rabattre', move: [0, 0.01, 0], rot: [-118, 0, 0], look: [8, 22] },
    props: { ecrits: BESACE },
    marks: [
      M('griffes', [-0.09, 0.075, 0.058], [-0.2, 0.1, 1], 1.4, 'Des griffures', 'Des centaines, toutes petites, toutes dans le même sens. Berthe s’assied là quand le poing est occupé. **Il y en a de très fraîches : samedi soir, elle est montée dessus, et elle a tiré.**', 'besace_griffes'),
      M('fleur', [-0.05, 0.15, 0.024], [-0.1, 1, 0.8], 1.7, 'Une pâquerette', 'Couchée dans un mouchoir, avec un peu d’eau. Elle est à peine fanée. **La petite Violette l’avait donnée au Chevalier, à 21 h 55. Une fleur ne change pas de main toute seule.**', 'besace_fleur', { needs: 'open', key: true, zone: 'À l’intérieur' }),
      M('mot', [0.045, 0.118, 0.049], [0, 0.3, 1], 1.5, 'Un papier plié', '« Samedi, 21 h 30, à la cave. Elle est sur le mannequin. Merci, tu me sauves. C. » L’écriture est ronde, soignée, avec des flèches. **On dirait une conduite de spectacle. C’en était une.**', 'besace_mot', { needs: 'open', key: true, zone: 'À l’intérieur' })
    ] }
];

// ---------- Écoutes téléphoniques ----------
const LEGAL = 'Écoute autorisée par le juge de permanence, le dimanche 24 juin 2035, jusqu’à 7 h.';
export const taps = [
  { id: 'ecoute1', act: 1, piece: 'A12', title: 'Écoute n° 1 — le Duc et l’entrepôt', date: 'Samedi, 22 h 02', dur: '1 min 02', from: '06 39 98 11 90 (Amaury de Vireval)', to: '06 39 98 44 12 (Nadège Brulé)', legal: LEGAL,
    ask: 'Quelle phrase dit à quoi sert l’argent qui lui manque ?', key: 3,
    why: '**« Tout est percé, ça tombe goutte à goutte. »** Il parle de son toit. À 21 h 51, il était à table, un micro devant lui, et l’appel n’avait pas commencé. Un duc qui range des cartons, cela se cache. Ce n’est pas un crime.', sets: ['ecoute_amaury'] },
  { id: 'ecoute2', act: 2, piece: 'B08', title: 'Écoute n° 2 — Tristan et sa sœur', date: 'Dimanche, 0 h 52', dur: '1 min 06', from: '06 39 98 52 07 (Tristan Morvan)', to: '06 39 98 52 31 (Mélanie Morvan)', legal: LEGAL,
    ask: 'Quelle phrase devrait nous empêcher de le croire sur parole, quand il dit qui était dans l’armure ?', key: 7,
    why: '**« J’ai vu un heaume. »** Il n’a pas vu Côme Lagarde. Il a vu du fer, comme tous les samedis, et il a complété. Et puis il y a ce détail : « Il a tapé moins fort. »', sets: ['ecoute_tristan'] },
  { id: 'ecoute3', act: 3, piece: 'C07', title: 'Écoute n° 3 — quatre cent dix grammes', date: 'Dimanche, 5 h 12', dur: '1 min 10', from: '06 39 98 70 03 (carte prépayée)', to: '06 39 98 90 41 (M. Kessler)', legal: LEGAL,
    ask: 'Quelle phrase prouve que le voleur est reparti avec une copie ?', key: 6,
    why: '**« La vraie en pèse trois cent cinquante-deux. »** Il a volé la treizième copie. La vraie pesait au piton 7, et, à l’entendre, il l’avait à la ceinture. Dans le cahier du râtelier, il n’y a qu’un seul nom en face du 7 (C03).', sets: ['ecoute_come'] }
];

// ---------- Relevé bancaire ----------
export const banks = [
  { id: 'compte', act: 3, piece: 'C04', title: 'Le compte de Côme Lagarde',
    intro: 'Douze opérations, trois mois. Un salaire, des dettes, une mère. Et quelqu’un, « K. Conseil », qui paie en avance un spectacle dont personne n’a jamais entendu parler. Comparez avec la lettre d’Edwige Lenoir (B07) et avec les abords de la roulotte (C01).',
    ask: 'Cochez toutes les lignes qui ont servi à préparer le vol : l’argent reçu pour cela, et ce qu’il a acheté pour cela.',
    bad: {
      3: 'Le 20 avril : 1 500 euros de « K. Conseil », pour des « repérages ». Kessler venait d’appeler Edwige Lenoir (B07). Le repérage, c’était un escalier.',
      4: 'Le 24 avril : du polystyrène et de la peinture pierre. C’est le mur de la douzième marche (B01, C01).',
      7: 'Le 18 mai : 2 000 euros de plus, « plan de scène ». Il avait donc envoyé un plan de la tour.',
      10: 'Le 15 juin : 4 000 euros, « avant la première ». La première, c’était samedi.',
      12: 'Le 22 juin, la veille : 300 euros d’acompte pour la volière de Sidonie Maury. C’est le prix du second alibi. Il l’a payé d’avance.'
    },
    fine: { 0: 'Le solde de départ. Il n’y a pas de quoi acheter un projecteur.', 1: 'Son salaire. Il éclaire tout un château pour cela.', 2: 'La dette du Théâtre du Lampion. Tous les mois.', 5: 'Tristan Morvan, « samedi ». Trente euros pour une demi-heure d’armure (B08).', 6: 'Encore la dette. Elle ne maigrit pas vite.', 8: 'Il envoie presque tout à sa mère. « Tiens bon. »', 9: 'Encore un samedi de Tristan Morvan.', 11: 'À sa mère, encore : « presque fini ». Il ne lui a pas dit quoi.' },
    okText: 'Cinq lignes. Trois avances, un faux mur, et le prix d’un service. **Il a tout payé d’avance, sauf ce qui n’était pas prévu.**', sets: ['banque_ok'] }
];

// ---------- Examen du corps par vidéo ----------
export const autopsy = [
  { id: 'au1', act: 1, title: 'Examen en direct : Aliette Sauvan', docName: 'Dr Hector Malzac, médecin légiste', from: 'l’institut médico-légal, une salle blanche avec une robe couleur de pain d’épices sur un cintre', power: 'morgue', limit: 4, extraCost: 10, extraPts: 3,
    intro: [L('malzac', 'Bonsoir. Je sens encore la vase, je vous prie de m’excuser. J’ai suspendu sa robe, elle était trop belle pour une chaise. J’ai le temps pour quatre examens, et c’est vous qui choisissez. Pas la peine de compter les marches : elle les a dans les mollets.')],
    zones: [
      { id: 'poitrine', label: 'La plaie', key: true, sets: ['plaie_triangle'], lines: [L('malzac', 'Un petit triangle, comme dessiné à l’équerre. Un seul. Une seule fois. **La lame a trois côtés, et les trois coupent.** On a fait des centaines de copies de ce genre d’armes, et pas une qui coupe : on appelle cela la sagesse. Celle-ci est donc plus vieille que la sagesse.')] },
      { id: 'main-d', label: 'La main droite', key: true, sets: ['main_ouverte'], lines: [L('malzac', 'Ouverte. La coupure est en travers de la paume, peu profonde. Quand on se défend, on serre, ou on se protège le visage. Elle, non. [Il tend la main, la paume vers le haut.] **Comme ceci. On fait cela pour prendre quelque chose des mains d’un enfant.**')] },
      { id: 'hanche-d', label: 'La poche de la robe', key: true, item: 'craie', lines: [L('malzac', 'Un bout de craie, un mouchoir, et un bonbon. La craie est usée. Le bonbon est neuf. **Je vous envoie la craie. Le bonbon, il était pour quelqu’un, et je ne sais pas pour qui.**')] },
      { id: 'dos', label: 'Les épaules', key: true, sets: ['epaules_poussiere'], lines: [L('malzac', 'De la poussière, sur les deux épaules, en deux traits bien nets, et rien dans le dos. Elle ne s’est donc pas roulée par terre. **Elle a passé la tête et les épaules dans quelque chose d’étroit, et de très sale. Et elle en est ressortie.** À vous de trouver le trou.')] },
      { id: 'bras-g', label: 'La manche gauche', sets: ['manche_cire'], lines: [L('malzac', 'De la cire, en une seule longue coulure, du coude au poignet. La lanterne était dans cette main-là, et elle l’a tenue penchée, assez longtemps. **Elle s’en servait pour regarder à l’intérieur de quelque chose.** Ensuite, elle s’est retournée.')] },
      { id: 'visage', label: 'Le visage', sets: ['visage_calme'], lines: [L('malzac', 'Je ne parle jamais du visage. Je vais finir par le faire à chaque fois. Elle n’avait pas peur. Elle avait l’air… [Il cherche.] Vous savez, quand un petit monte sur un tabouret, et que l’on dit « doucement » ? **Elle avait cet air-là.**')] },
      { id: 'cheville-g', label: 'Les chaussures', sets: ['semelles_usees'], lines: [L('malzac', 'Usées, mais d’une drôle de façon : la gauche au bord extérieur, la droite au bord intérieur. C’est quelqu’un qui a passé sa vie à **monter en tournant toujours du même côté.** J’ai calculé : quarante ans, trois visites par jour. Elle a gravi l’Everest quarante-six fois, et elle n’a jamais quitté le canton.')] }
    ] }
];

// ---------- Téléphone : numéros à composer ----------
const SYS = (t) => [L('sys', t)];
const one = (id, num, name, lines, o = {}) => ({ id, num, name, ...o, scripts: [{ ...(o.sets ? { sets: o.sets } : {}), lines }] });
export const contacts = [
  { id: 'commandante', num: '03 53 01 20 33', name: 'Régine Vauthier, commandante',
    scripts: [
      { when: { act: 3, flag: 'pont_garde' }, lines: [L('vauthier', 'Vauthier. Le treuil est gardé par la chorale. Quatre basses, assises dessus. Personne ne baissera ce pont sans chanter juste.')] },
      { when: { act: 3 }, lines: [L('vauthier', 'Vauthier. Le jour se lève. Je vois des gens en costume qui cherchent leurs chaussettes. Dans une heure, ils seront tous en baskets, et je ne reconnaîtrai plus personne. Dépêchez-vous.')] },
      { when: { act: 2 }, lines: [L('vauthier', 'Vauthier. Deux escaliers dans le même. Le juge m’a demandé de lui faire un dessin. J’ai pris deux spaghettis. Il m’a dit : « Ah. » Et ensuite, il les a mangés.')] },
      { lines: [L('vauthier', 'Vauthier. Je suis dans l’herbe, au bord de l’eau. Il y a une grenouille qui donne son avis sur tout. À part cela, je vous écoute.')] }
    ] },
  { id: 'quillard', num: '06 39 98 17 17', name: 'Adjudante Bérengère Quillard',
    scripts: [
      { when: { act: 3, notItem: 'dague' }, item: 'dague', lines: [L('quillard', 'Quillard. La dague du piton 7 est toujours à son clou. J’ai mis un tabouret devant, et je me suis assise dessus. Je vous l’envoie sous scellé. Je préfère. J’ai l’impression qu’elle me regarde le dos.')] },
      { when: { act: 3, notItem: 'besace' }, item: 'besace', lines: [L('quillard', 'Quillard. Mme Maury m’a donné sa besace, sans que je la lui demande. Elle m’a dit : « Regardez dans la grande poche. Moi, je ne peux plus. » Je vous l’envoie. La chouette m’a suivie jusqu’à la porte.')] },
      { when: { act: 3 }, lines: [L('quillard', 'Quillard. J’ai coupé mes grelots, sauf un. Je voulais savoir ce que cela fait, de marcher sans que personne ne le sache. Eh bien, on marche plus vite, et l’on a moins d’amis.')] },
      { when: { act: 2, notItem: 'panneau' }, item: 'panneau', lines: [L('quillard', 'Quillard. J’ai le mur de la douzième marche sous le bras. Oui, sous le bras. Je vous l’envoie. Tournez-le : au dos, c’est beaucoup plus bavard.')] },
      { when: { act: 2, notItem: 'gantelet' }, item: 'gantelet', lines: [L('quillard', 'Quillard. J’ai serré la main d’un mannequin, à l’armurerie, et son gant m’est resté dans la main. Il y avait quelque chose dedans. Je n’ai pas regardé, je n’aime pas ce qui bouge dans les gants. Je vous l’envoie.')] },
      { when: { act: 2, notItem: 'carnet' }, item: 'carnet', lines: [L('quillard', 'Quillard. Vous vouliez le carnet ? Il était sous la dernière marche, en haut de la Vis, avec les bonbons. Une marche qui sonne creux, dans un escalier compté tous les jours : il n’y avait qu’elle pour cacher quelque chose là. Je vous l’envoie.')] },
      { when: { act: 2 }, lines: [L('quillard', 'Quillard. Je suis dans le deuxième escalier. Quelqu’un descend dans le premier. Je l’entends, il siffle. **Il est à quarante centimètres de moi, et si je n’avais pas de grelots, il ne le saurait jamais.**')] },
      { lines: [L('quillard', 'Adjudante Bérengère Quillard. J’étais en congé. J’avais payé mon entrée, et loué le costume jusqu’à lundi. Touchez un endroit sur la carte, et j’y vais. Je préviens tout le monde : trente et un grelots. **Dans les couloirs, on se tait quand j’arrive. C’est mauvais pour les secrets, et très bon pour la discipline.**')] }
    ] },
  { id: 'malzac', num: '03 53 01 20 41', name: 'Dr Hector Malzac, médecin légiste',
    scripts: [
      { when: { notItem: 'craie' }, item: 'craie', lines: [L('malzac', 'Malzac. J’ai toujours sa craie, dans un petit sachet. Je vous l’envoie. J’ai écrit un chiffre sur ma table, pour essayer. On a envie de compter, tout de suite. C’est contagieux.')] },
      { when: { act: 3 }, lines: [L('malzac', 'Malzac. En pliant sa robe, j’ai senti du papier dans la doublure. C’est un discours (C05). Je l’ai lu debout. Et puis j’ai pris un bonbon dans ma poche, et je l’ai posé à côté d’elle. Ne l’écrivez pas dans le rapport.')] },
      { when: { act: 2 }, lines: [L('malzac', 'Malzac. La poussière de ses épaules : c’est celle de l’ouverture, derrière l’armoire. Elle avait donc trouvé la porte. Elle a passé la tête, avec sa lanterne. Et derrière elle, il y avait quelqu’un.')] },
      { lines: [L('malzac', 'Malzac. J’ai fait sécher mes chaussures sur le radiateur. La barque du château avait un trou, et un nom : « L’Insubmersible ». Je me méfierai toujours des noms.')] }
    ] },
  { id: 'labo', num: '03 53 01 20 52', name: 'Perrine Dargent, laboratoire',
    scripts: [
      { when: { act: 1, notItem: 'lanterne' }, item: 'lanterne', lines: [L('dargent', 'Laboratoire, Dargent. J’ai fini avec la lanterne, je vous l’envoie. J’ai allumé une autre bougie à côté de la mienne, pour qu’elle ne soit pas toute seule. C’est idiot. Mais on y voit mieux.')] },
      { when: { act: 3 }, lines: [L('dargent', 'Laboratoire, Dargent. J’ai fait les deux escaliers en courant, avec un chronomètre. Au quatrième tour, je ne savais plus lequel j’avais pris. **Je me suis arrêtée, et j’ai entendu mes pas continuer.** C’était l’adjudante, de l’autre côté. J’ai quand même crié.')] },
      { when: { act: 2 }, lines: [L('dargent', 'Laboratoire, Dargent. Je pèse des dagues sur une balance à faucons, dans une forge, à cinq heures du matin. Quand j’ai dit à ma mère que je voulais faire de la science, elle voyait cela autrement.')] },
      { lines: [L('dargent', 'Laboratoire, Dargent. On m’a installée dans la forge, il y a de la place et il fait chaud. Les bougies descendent de vingt millimètres à l’heure. J’ai vérifié trois fois. **C’est reposant, quelque chose qui fait exactement ce qu’il dit.**')] }
    ] },
  { id: 'chateau', num: '05 36 49 13 84', name: 'Château de Vireval, l’accueil',
    scripts: [
      { when: { act: 3 }, lines: [L('amaury', 'Château de Vireval, le duc à l’appareil. … Pardon. Amaury. Oui, on vous rend votre caution si le costume est propre. S’il y a de la sauce, on en parle.')] },
      { lines: [L('sys', '[« Bienvenue au château de Vireval. Ce soir, le pont-levis est levé. Si vous êtes dedans, amusez-vous bien. Si vous êtes dehors, il fallait y penser avant 20 h. »]')] }
    ] },
  { id: 'chapelle', num: '05 36 49 13 79', name: 'Le vieux téléphone de la chapelle',
    scripts: [
      { when: { act: 3 }, lines: [L('barnabe', 'Chapelle. … Je balaie. J’ai déjà balayé hier, oui. On ne sait jamais qui va venir voir.')] },
      { when: { act: 2 }, lines: [L('barnabe', 'Chapelle. … Mon mur ? [Un silence.] En 1979, on m’avait donné un sac de plâtre et deux heures. Il aurait fallu y passer deux jours. J’avais trop peur que quelqu’un frappe, de l’autre côté.')] },
      { sets: ['chapelle_soupe'], lines: [L('barnabe', 'Chapelle de Vireval. … Non, il n’y a personne. Moi ? Moi, je suis le moine. [Quelque chose bout, derrière lui.] C’est l’encens.')] }
    ] },
  one('aliette', '05 36 49 08 72', 'Aliette Sauvan, son répondeur', [L('aliette', 'Vous êtes chez Aliette. Je suis dans l’escalier. Laissez-moi votre question, et si je n’ai pas la réponse, je vous en enverrai une autre.'), L('sys', '[Un message, samedi, 17 h 40. Une petite voix.]'), L('violette', 'Aliette, c’est Violette. J’ai compté dans mon lit. **Douze fenêtres, et puis encore douze. Est-ce que les noires, elles ont une marche aussi ?**')], { sets: ['aliette_repondeur'] }),
  { id: 'violette', num: '06 39 98 18 55', name: 'Mme Perrin, mère de Violette',
    scripts: [
      { when: { act: 3 }, lines: [L('perrin', 'Elle dort enfin. Elle a demandé si le Chevalier avait gardé sa fleur. Je lui ai dit que oui. [Un temps.] J’espère que c’est vrai.')] },
      { when: { act: 2 }, sets: ['violette_genou'], lines: [L('violette', 'Allô ? Maman dit que je peux. Le Chevalier, il a plié le genou d’un coup, comme moi. Mon papi, quand il plie, il dit « houlà ». **Lui, il n’a pas dit « houlà ».**')] },
      { lines: [L('perrin', 'Mme Perrin. Elle ne veut pas quitter ses bottes. Elle dit qu’Aliette lui a confié la fenêtre 5, et que l’on n’abandonne pas une fenêtre.')] }
    ] },
  { id: 'coste', num: '05 36 49 13 15', name: 'Ismérie Coste, poste de secours',
    scripts: [
      { when: { act: 3 }, sets: ['coste_verre'], lines: [L('coste', 'Poste de secours. … Un garde est repassé, vers minuit. Il voulait de l’eau oxygénée, « pour un verre cassé ». J’ai proposé de regarder. Il m’a dit : « Ce n’est rien. » **Il l’a dit en souriant, et il a embrassé sa bague, comme un footballeur.**')] },
      { when: { act: 2 }, lines: [L('coste', 'Poste de secours, Ismérie Coste. T. M. ? Je ne connais pas de T. M. Je connais un monsieur qui a deux vertèbres en moins et qui m’apporte des chouquettes. Je n’ai pas le droit de vous dire qu’il s’appelle Tristan.')] },
      { lines: [L('coste', 'Poste de secours. Une cheville, une guêpe, une soupe. Pour une nuit médiévale, c’est raisonnable. Si vous avez mal quelque part, dites-moi où, et surtout, dites-moi à quelle heure.')] }
    ] },
  { id: 'lou', num: '06 39 98 33 13', name: 'Lou Marchetti, photographe',
    scripts: [
      { when: { act: 3 }, lines: [L('lou', 'Marchetti. La petite lumière orange. Je l’ai agrandie. On ne voit personne. On voit juste que la flamme ne tremble pas. **Une vraie bougie, dans un courant d’air, cela tremble.** J’aurais dû le voir tout de suite, c’est mon métier.')] },
      { when: { act: 2, flag: 'z:photo' }, lines: [L('lou', 'Marchetti. Le créneau cassé, oui ! Sur le chemin de ronde, au nord-ouest. J’avais posé mon pied là, et mes cerises à côté.')] },
      { lines: [L('lou', 'Lou Marchetti. J’ai quatre cents photos de la tour, et une seule question : pourquoi elle est plus belle sur la dernière ? … Je vous les fais porter au prochain acte. Enfin, au prochain café. Je suis fatiguée, je parle comme les bénévoles.')] }
    ] },
  { id: 'brule', num: '06 39 98 44 12', name: 'Nadège Brulé, entrepôt',
    scripts: [
      { when: { act: 3 }, lines: [L('brule', 'Brulé. Un duc ? Duval ? [Elle rit pendant très longtemps.] Il m’a dit une fois : « Mon arrière-grand-père a perdu un palet à la bataille de Pavie. » J’ai cru qu’il parlait de palettes.')] },
      { sets: ['brule_duval'], lines: [L('brule', 'Entrepôt, Brulé. Duval ? Bon élément. Il range par taille, il dit « après vous » au transpalette, et il ne se plaint jamais. **Le seul problème, c’est qu’il regarde le plafond. Je lui ai demandé pourquoi. Il m’a dit : « Il n’y a pas une goutte. C’est magnifique. »**')] }
    ] },
  { id: 'melanie', act: 2, num: '06 39 98 52 31', name: 'Mélanie Morvan',
    scripts: [
      { when: { act: 3 }, lines: [L('melanie', 'Il s’est assis ? Devant des gens ? [Un silence.] Bon. Alors, il va guérir. Merci.')] },
      { sets: ['melanie_dos'], lines: [L('melanie', 'Mélanie Morvan. Mon frère est tombé d’un cheval en avril, et depuis, il fait semblant. Il a fait semblant à Pâques, il a fait semblant à mon anniversaire. **Côme, son copain ? Je l’ai vu une fois, en juin. Il m’a fait répéter trois fois à quelle heure était la piqûre.**')] }
    ] },
  { id: 'edwige', act: 2, num: '05 36 49 22 10', name: 'Edwige Lenoir, antiquités',
    scripts: [
      { when: { act: 3 }, lines: [L('edwige', 'Lenoir. J’écris ma lettre à l’assurance. « Madame, Monsieur, je me suis trompée de bonne foi, puis tue de mauvaise. » C’est la première fois que je date quelque chose sans regarder dessous.')] },
      { lines: [L('edwige', 'Antiquités Lenoir. J’ai fait suivre la ligne sous mon hennin, on entend un peu le voile. … Kessler ? Il achète la nuit, il paie en deux fois, et il pèse tout. **Il a pesé ma main, une fois, en me disant bonjour.**')] }
    ] },
  { id: 'brune', act: 2, num: '06 39 98 74 20', name: 'Brune Chassagne',
    scripts: [
      { when: { act: 3 }, lines: [L('brune', 'Chassagne. Je refais le bouchon. En acier, cette fois. Je sais que cela ne sert plus à rien.')] },
      { lines: [L('brune', '[Quatre coups de marteau.] Quoi ? [Deux coups.] Je ne vous entends pas ! [Un silence.] … Si, je vous entends. Venez à la forge. Au téléphone, je ne sais pas quoi faire de mes mains.')] }
    ] },
  { id: 'sidonie', act: 2, num: '06 39 98 61 25', name: 'Sidonie Maury',
    scripts: [
      { when: { act: 3 }, lines: [L('sidonie', 'C’est Sidonie. J’ai ouvert les cages. Ils ne sont pas partis. Ils attendent que je dise quelque chose, et je ne sais pas quoi.')] },
      { lines: [L('sidonie', '[Cela sonne vingt fois.] Oui ? Pardon, j’étais dans un arbre. … Non, je n’ai rien à ajouter. **On m’a appris à ne pas bouger, quand quelque chose a peur. Là, c’est moi.**')] }
    ] },
  { id: 'tristan', act: 2, num: '06 39 98 52 07', name: 'Tristan Morvan',
    scripts: [
      { when: { notItem: 'heaume' }, item: 'heaume', lines: [L('tristan', '[Une voix de casserole.] Le Chevalier ne répond pas au téléphone. [On relève une visière.] Pardon. Vous voulez le heaume ? Prenez-le, je vous le fais porter. Cela me reposera les oreilles.')] },
      { when: { act: 3 }, lines: [L('tristan', 'Morvan. Je suis assis. J’en profite pour réfléchir, c’est une position nouvelle. … Quand il m’a tapé sur l’épaule, à dix heures et quart, il s’est excusé. Tout bas. **Côme ne s’excuse jamais. Il dit « et hop ».**')] },
      { lines: [L('tristan', '[Une voix de casserole.] Le Chevalier ne répond pas au téléphone. [On relève une visière.] Pardon. C’est à quel sujet ?')] }
    ] },
  one('come', '06 39 98 27 84', 'Côme Lagarde', [L('come', 'Lagarde, régie. … Vous avez assez de lumière, là où vous êtes ? Je peux vous en envoyer un peu. … Non ? Bon. Appelez si cela baisse.')], { act: 2 }),
  { id: 'odile', act: 3, num: '05 36 49 40 02', name: 'Odile Lagarde',
    scripts: [{ sets: ['odile_marches'], lines: [L('odile', 'Allô ? C’est mon fils ? … Non. [Un temps.] Il m’envoie de l’argent, je le mets dans une boîte, je n’y touche pas. La maison, je lui ai dit que cela m’était égal. Il n’écoute pas. Petit, déjà. Un jour, il est rentré de l’école tout gris de poussière, et il m’a dit : **« Maman, j’ai trouvé quelque chose, et ils ont tous ri. »** Je lui ai dit : « Tu leur montreras. » On dit cela à tous les enfants.')] }] },
  { id: 'kessler', act: 3, num: '06 39 98 90 41', name: 'M. Kessler',
    scripts: [{ lines: [L('kessler', 'Kessler. … Je ne connais personne dans ce château. Je suis venu voir le lever du soleil. Avec une balance, oui. On peut aimer les deux. [Il raccroche. Sur la route, la voiture grise ne démarre pas.]')] }] },
  one('prepaye', '06 39 98 70 03', 'Le numéro sans nom', [L('sys', '[Cela sonne dans le combiné. Et, quelque part dans la basse-cour, très faiblement, cela sonne aussi. Quatre fois. Puis plus rien.]')], { act: 3, sets: ['prepaye_sonne'] }),
  one('mutuelle', '01 99 00 13 84', 'Mutuelle des Monuments', [L('sys', '[« Mutuelle des Monuments, bonsoir. Si votre monument s’écroule, tapez 1. S’il s’est déjà écroulé, tapez 2. Pour un objet unique, merci de préciser lequel. »]'), L('sys', '[Une musique. C’est un luth. Il est mal accordé.]')])
];

// ---------- Messages de la nuit ----------
const VA = { from: 'vauthier', fromName: 'Régine Vauthier, commandante', num: '03 53 01 20 33' };
const QU = { from: 'quillard', fromName: 'Adjudante Bérengère Quillard', num: '06 39 98 17 17' };
const DA = { from: 'dargent', fromName: 'Perrine Dargent, laboratoire', num: '03 53 01 20 52' };
const MZ = { from: 'malzac', fromName: 'Dr Hector Malzac', num: '03 53 01 20 41' };
const APPEL = L('vauthier', 'Tournez autour de cette tour, en 3D. Tout autour. Prenez la lanterne en main, et le vieux rouleau, et regardez ce qu’il y a au dos. Et quand on vous donne un chiffre, recomptez : j’ai l’impression que, dans cette maison, personne ne l’a fait depuis six cents ans.');
const V = (cond, t) => ({ if: cond, lines: [L('vauthier', t), APPEL] });
export const msgs = [
  { id: 'vauthier_call', act: 1, trig: { after: 3 }, kind: 'call', ...VA,
    variants: [
      V('ep3:solved', 'C’est Vauthier. Oui, celle du Comptoir. Après la porte de quatre tonnes, j’ai demandé un endroit sans porte. On m’a donné un château. Le pont est levé, et je suis encore dehors. **Je commence à croire que c’est moi.**'),
      V('ep2:solved', 'C’est Vauthier. Oui, celle de l’Alcyon. Vous vous souvenez de cette plateforme qui avait tourné sans prévenir ? Ici, rien ne bouge depuis six cents ans. C’est l’escalier qui tourne, et il a l’air d’en savoir plus long que nous.'),
      V('ep1:solved', 'C’est Vauthier. Oui, celle de Merlevent. Vous vous souvenez de cette ville qui tenait sur une table ? Ici, c’est une tour. L’adjudante me l’a envoyée en 3D. Faites le tour de la table, comme la première fois.'),
      V('epc16:solved', 'Commandante Vauthier. On m’a parlé de vous, et d’un navire dont vous aviez compté les marches. Tant mieux. Ici, on compte aussi, et cela ne tombe pas juste.'),
      V('epc15:solved', 'Commandante Vauthier. On m’a parlé de vous, et d’une sonnette que personne n’avait entendue. J’ai une tour où personne n’est entré, et une femme qu’on y a tuée. Vous devriez vous plaire.'),
      V('epc4:solved', 'Commandante Vauthier. On m’a parlé de vous, et d’une nuit pleine de machines. Ici, il n’y a que des gens déguisés. Mais il y en a un qui ne bouge pas, et je voudrais savoir ce qu’il y a dedans.'),
      V('epc1:solved', 'Commandante Vauthier. On m’a parlé de vous, et d’une source que personne n’avait comptée. J’ai une guide qui comptait tout. Elle venait de trouver une erreur, et on l’a tuée dans l’heure.'),
      { lines: [L('vauthier', 'Commandante Vauthier, section de recherches. Nous ne nous connaissons pas encore. J’ai une tour, une porte, une caméra, et un meurtrier qui n’est passé devant aucune des trois. J’ai aussi une adjudante en costume de fou du roi. C’est elle la plus sérieuse de tous.'), APPEL] }
    ] },
  { id: 'tap1_sms', act: 1, trig: { after: 5 }, kind: 'sms', ...VA,
    text: 'Première écoute : samedi, à 22 h 02, le Duc a téléphoné vingt-deux minutes à un entrepôt. L’entrepôt enregistre tout. Écran « Écoutes téléphoniques », ou pièce A12. Relevez la phrase qui compte. Une seule. Il parle d’argent, alors méfiez-vous : cela fait toujours coupable.' },
  { id: 'au1_call', act: 1, trig: { after: 7 }, to: 'scientifique', kind: 'video', autopsy: 'au1', from: 'malzac', fromName: 'Dr Hector Malzac (appel vidéo)', num: '03 53 01 20 41',
    text: 'Le docteur Malzac vous appelle en vidéo : il examine Aliette Sauvan, et il voudrait que l’on regarde avec lui. Vous choisissez quatre examens.' },
  { id: 'lanterne_sms', act: 1, trig: { item: 'lanterne' }, kind: 'sms', ...DA,
    text: 'La lanterne est dans vos scellés. Prenez-la en main : écran « Preuves en 3D ». Ouvrez la petite porte, et regardez la bougie. Je l’ai mesurée au dixième de millimètre. Elle, elle n’a jamais prétendu être une horloge.' },
  { id: 'rouleau_sms', act: 1, trig: { item: 'rouleau' }, kind: 'sms', ...DA,
    text: 'Le rouleau est dans vos scellés. J’ai mis des gants blancs, j’ai retenu ma respiration, et j’ai éternué. Tout va bien. Lisez-le de face, puis passez derrière : elle a écrit au dos, au crayon, une petite règle du jeu.' },
  { id: 'vis_sms', act: 1, trig: { after: 10 }, kind: 'sms', ...QU,
    text: 'La Vis est à vous, en 3D (écran « Carte », La Vis, puis « Examiner »). Je l’ai coupée au sud, comme un gâteau, pour que vous voyiez dedans. Mais ne restez pas devant la part de gâteau. Elle, elle est sortie dans la cour, et elle a fait le tour.' },
  { id: 'violette_voice', act: 1, trig: { after: 13 }, kind: 'voice', from: 'violette', fromName: 'Violette Perrin, 7 ans (message vocal)', num: '06 39 98 18 55',
    lines: [L('violette', 'Bonjour, c’est Violette. J’ai oublié de dire quelque chose à la dame aux grelots. Quand j’ai posé ma lanterne, j’ai mis mon oreille sur le mur. Ça faisait **toc, toc, toc**, comme des pieds. Aliette aussi a mis son oreille. Et elle a dit : « Ce n’est pas le vent, Violette. Je te demande pardon. » [Un temps.] Voilà. Bonne nuit.')] },
  { id: 'craie_relance', act: 1, trig: { after: 20 }, when: { notItem: 'craie' }, kind: 'sms', ...MZ,
    text: 'J’ai toujours la craie d’Aliette Sauvan sur mon bureau. Si vous la voulez, appelez-moi au 03 53 01 20 41. J’ai commencé à compter les carreaux du laboratoire. Il faut que cela cesse.' },
  { id: 'escalier_sms', act: 2, trig: { after: 1 }, kind: 'sms', ...QU,
    text: 'Le deuxième escalier est derrière l’armoire. Il n’y a pas d’électricité, pas de rampe, juste une corde, et des araignées qui n’avaient rien demandé. Je vous laisse ma lampe (écran « Carte », La Vis, « Descendre à la lampe »). Regardez la corde de près. Et ne soufflez pas sur la poussière : elle se souvient.' },
  { id: 'chief_call', act: 2, trig: { after: 4 }, kind: 'call', chief: 'rapport', ...VA,
    text: 'La commandante vous appelle. Elle a le juge dans une oreille et une grenouille dans l’autre. Elle voudrait des réponses courtes. Décrochez.' },
  { id: 'ar_sms', act: 2, trig: { after: 6 }, kind: 'sms', ...DA,
    text: 'Avec les images de la caméra (B09), j’ai refait la salle des gardes, telle qu’elle était à 21 h 55. Posez-la sur celle de maintenant (écran « Réalité augmentée »), et tirez le rideau. Le Chevalier est là. Il ne bouge pas. Regardez-le quand même.' },
  { id: 'gantelet_sms', act: 2, trig: { item: 'gantelet' }, kind: 'sms', ...DA,
    text: 'Le gantelet est dans vos scellés. Secouez-le doucement, et regardez dans la manchette. Je n’avais jamais trouvé cela dans une armure. J’ai vérifié dans le manuel. Ce n’est pas dans le manuel.' },
  { id: 'carnet_sms', act: 2, trig: { item: 'carnet' }, kind: 'sms', ...DA,
    text: 'Le carnet d’Aliette Sauvan est dans vos scellés (écran « Carnet chiffré »). La moitié est en lettres qui ne veulent rien dire. Je crois qu’elle a laissé la règle quelque part, sur quelque chose de très vieux. Elle n’aurait pas écrit au dos de n’importe quoi.' },
  { id: 'tap2_sms', act: 2, trig: { after: 8 }, kind: 'sms', ...VA,
    text: 'Deuxième écoute : à 0 h 52, Tristan Morvan a appelé sa sœur (pièce B08). Il dit la vérité. C’est bien ce qui m’inquiète : les gens qui disent la vérité ne vérifient jamais.' },
  { id: 'brule_voice', act: 2, trig: { after: 12 }, kind: 'voice', from: 'brule', fromName: 'Nadège Brulé, entrepôt (message vocal)', num: '06 39 98 44 12',
    lines: [L('brule', 'C’est l’entrepôt. On me dit que Duval a des ennuis. Alors, écoutez. En janvier, il m’a demandé des bâches percées, celles que l’on jette. Il m’a dit que c’était pour « protéger un lit ». J’ai cru que c’était le sien. **C’était pour un vieux monsieur qui dort dans une église.** Voilà. Il ne vous le dira pas. Il est comme cela.')] },
  { id: 'panneau_relance', act: 2, trig: { after: 18 }, when: { notItem: 'panneau' }, kind: 'sms', ...QU,
    text: 'J’ai un mur sous le bras, et je ne sais pas où le poser. Si vous le voulez sous scellé, appelez-moi au 06 39 98 17 17, ou touchez « La Vis » sur la carte.' },
  { id: 'tap3_sms', act: 3, trig: { after: 2 }, kind: 'sms', ...VA,
    text: 'Troisième écoute (pièce C07) : une carte sans nom, à 5 h 12, vers la voiture grise que je vois d’ici. Écoutez jusqu’au bout. J’ai vu bien des voleurs déçus, mais jamais un comme celui-là.' },
  { id: 'crack_call', act: 3, trig: { after: 5 }, kind: 'video', crack: 'come', from: 'come', fromName: 'La régie, derrière le rideau (vidéo)', num: '06 39 98 27 84',
    text: 'Côme Lagarde accepte de répéter sa version devant la caméra. Il a réglé l’éclairage lui-même. Il est très bien éclairé. Écoutez-le, et interrompez-le avec la bonne preuve, au bon moment.' },
  { id: 'dague_relance', act: 3, trig: { after: 9 }, when: { notItem: 'dague' }, kind: 'sms', ...QU,
    text: 'Je suis assise devant le piton 7, et je n’ose plus me lever. Si vous voulez la dague sous scellé, appelez-moi au 06 39 98 17 17, ou touchez « La salle des gardes » sur la carte.' },
  { id: 'tristan_voice', act: 3, trig: { flag: 'z:armure' }, kind: 'voice', from: 'tristan', fromName: 'Tristan Morvan (message vocal)', num: '06 39 98 52 07',
    lines: [L('tristan', 'C’est Tristan. On vient de me dire qui c’était, dans l’armure. Sidonie. [Un temps.] À dix heures et quart, dans le placard, elle a gardé la main sur mon épaule un peu plus longtemps. Je me suis dit : il est fatigué, Côme. Elle tremblait. **J’ai cru que c’était le fer.** Je voulais juste que quelqu’un le sache.')] },
  { id: 'lou_sms', act: 3, trig: { flag: 'z:regie' }, kind: 'sms', from: 'lou', fromName: 'Lou Marchetti, photographe', num: '06 39 98 33 13',
    text: 'J’ai repris mes photos du banquet. Sur toutes celles où l’on voit la galerie, le rideau de la régie est fermé. Sauf une, à 21 h 58, floue : un invité a tiré dessus pour rire. Derrière, il y a une chaise. Elle est vide, et le pupitre est allumé.' },
  { id: 'quillard_voice', act: 3, trig: { flag: 'z:avances' }, kind: 'voice', ...QU, fromName: 'Adjudante Quillard (message vocal)',
    lines: [L('quillard', 'C’est Quillard. Je suis dans la cour, au même endroit qu’elle, samedi, à moins le quart. J’ai compté les fenêtres sur mes doigts. Dix, et puis il m’en a manqué. J’ai regardé autour de moi. Il n’y avait personne, à cette heure-ci, pour me prêter trois doigts. [Un grelot, un seul.] **Elle, elle en avait toujours sous la main.** Terminons, voulez-vous.')] },
  { id: 'clock_120', act: 1, trig: { sm: 120 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '5 h. Mi-temps. La grenouille s’est tue, et une voiture grise vient de se garer de l’autre côté du chemin. Le conducteur m’a demandé si le château ouvrait bientôt. Je lui ai dit : « Dans deux heures. » Il m’a dit : « J’ai l’habitude d’attendre. »' },
  { id: 'clock_230', act: 1, trig: { sm: 230 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '6 h 50. On graisse le treuil. Dans la cour, tout le monde a remis ses habits, et je ne sais plus qui était le Duc. Il me faut votre accusation complète.' },
  { id: 'clock_240', act: 1, trig: { sm: 240 }, when: { chrono: true }, kind: 'sms', ...VA,
    text: '7 h. Le pont est baissé. Portez quand même votre accusation (pénalité de 15 points). L’adjudante Quillard s’est assise au milieu du passage, et elle fait des tours avec des oranges. Elle en a trois. Elle peut tenir dix minutes.' }
];

// ---------- Journal télévisé (entre les enveloppes) ----------
const TV = { channel: 'TÉLÉ VALLÉE', anchor: 'Corinne Maubert' };
export const news = [
  { act: 2, ...TV, title: 'Le crime de la tour vide', img: 'tv-1', alt: 'Une journaliste, un micro à la main. Derrière elle, dans la nuit, un château fort au pont-levis levé, et une grosse tour ronde à petites fenêtres éclairées.',
    ticker: ['Vireval : le pont-levis ne descendra pas avant 7 h', 'Saint-Jean : les feux sont maintenus, sauf vent contraire', 'Météo : ciel clair, douze degrés, et des grenouilles'],
    lines: [
      L('maubert', 'Bonsoir. Ici Corinne Maubert, au bord des douves de Vireval. À cinquante mètres de moi, derrière un pont que l’on ne veut pas me baisser, une femme a été tuée samedi soir, au sommet d’une tour. Selon nos informations, personne n’y était monté avec elle.'),
      L('maubert', 'La gendarmerie a envoyé sur place une adjudante. Elle est déguisée en fou du roi. J’ai demandé si c’était une plaisanterie. On m’a répondu, je cite : « Non, c’est un hasard. »'),
      L('maubert', 'Certains parlent déjà d’un fantôme, que l’on entendrait marcher dans les murs. Le châtelain, lui, parle du vent. Si vous connaissez un vent qui porte une dague, appelez-nous. Tout de suite, la météo.')
    ],
    claims: [
      { t: 'La grosse tour n’a que soixante-douze marches.', false: true, why: 'Faux. En 1384, on en a payé cent cinquante-six (A11). La brochure n’en connaît que soixante-douze (A07).' },
      { t: 'Une seule caméra filme la porte de la tour.', false: false, why: 'Vrai. Elle est dans la salle des gardes, au-dessus du râtelier (A05).' },
      { t: 'Aliette Sauvan a été tuée avec la dague de l’un des gardes, une copie.', false: true, why: 'Faux. Les copies sont mouchetées : elles n’entrent pas, même en poussant (A13).' },
      { t: 'Vers 21 h 45, la victime a couru vers la tour.', false: false, why: 'Vrai. La caméra la voit entrer en courant, à 21 h 46 (A05), et la petite Violette l’a vue partir (A08).' },
      { t: 'Le châtelain toucherait lui-même les 90 000 euros de l’assurance.', false: true, why: 'Faux, à ce qu’il dit : la prime irait à la commune. Le certificat (A14) est adressé à la Mutuelle des Monuments, au nom du château.' },
      { t: 'La porte de la douzième marche a été murée en 1979.', false: false, why: 'Vrai. L’Écho de la Vallée l’avait écrit (A10). Le plus mince de l’équipe avait quatorze ans.' }
    ] },
  { act: 3, ...TV, title: 'La Miséricorde a disparu', img: 'tv-2', alt: 'La même journaliste, à l’aube. Derrière elle, le château, un ciel rose, et une voiture grise garée au bord du chemin.',
    ticker: ['Vireval : une dague de 1384, estimée 90 000 euros, introuvable', 'Le trio « Vielle que vaille » annule son rappel', 'Un cerf rôti cherche preneur, venir avec un sac'],
    lines: [
      L('maubert', 'Corinne Maubert, toujours au bord de l’eau. Coup de théâtre : la célèbre Miséricorde de Vireval, volée samedi soir, serait déjà loin. Un hélicoptère aurait été aperçu. Je l’ai aperçu moi-même. C’était un héron.'),
      L('maubert', 'On nous parle maintenant d’un second escalier, caché dans le premier. Deux vis de pierre, l’une dans l’autre. J’ai voulu vous le montrer avec mes doigts. Je n’arrive plus à les séparer.'),
      L('maubert', 'Enfin, le Chevalier sans visage ne serait pas l’homme que l’on croit. J’ai demandé qui était dessous. On m’a répondu : « Cela dépend de l’heure. » Dans un instant, le lever du soleil.')
    ],
    claims: [
      { t: 'Il y a deux escaliers dans la grosse tour, et l’on ne s’y croise jamais.', false: false, why: 'Vrai. L’adjudante Quillard et le châtelain en ont fait l’essai (B01).' },
      { t: 'La dague volée dans la vitrine est la vraie Miséricorde.', false: true, why: 'Faux. Depuis avril, la vitrine contenait une copie vieillie (B05, B07).' },
      { t: 'Toute la soirée, c’est le même homme qui est resté dans l’armure.', false: true, why: 'Faux. Entre 21 h 40 et 22 h 12, il est plus petit de seize centimètres, et il s’agenouille (B09).' },
      { t: 'À 21 h 50, Tristan Morvan recevait une piqûre au poste de secours.', false: false, why: 'Vrai. L’infirmière a noté l’heure (B10). C’était comme cela tous les samedis.' },
      { t: 'L’antiquaire Edwige Lenoir a dénoncé la supercherie dès le mois de juin.', false: true, why: 'Faux. Elle avait promis de se taire, et elle s’est tue (B07).' },
      { t: 'Sept enfants au moins avaient posé des questions sur la tour, avant que l’on compte.', false: true, why: 'Faux. Le cahier en compte cinq, dont deux jumeaux (B13). C’était déjà beaucoup.' }
    ] }
];

// ---------- Appel de la commandante ----------
export const chief = [
  { id: 'rapport', act: 2, title: 'Point d’étape avec la commandante', ...VA,
    intro: [L('vauthier', 'Vauthier. J’ai le juge en ligne, et il veut comprendre un escalier. Trois questions. Répondez simplement : il est assis dans une voiture, avec deux spaghettis à la main.')],
    outro: [L('vauthier', 'Bien. Continuez. … Une chose. Quand j’étais petite, j’ai dit à ma maîtresse qu’il y avait une faute dans le livre de calcul. Elle a ri. Il y avait une faute. Je suis devenue gendarme. Voilà, c’est tout. Au travail.')],
    questions: [
      { q: 'Le juge penche pour Tristan Morvan. C’est le seul que la caméra voit entrer dans cette tour, deux fois. Je le fais asseoir ?',
        opts: [
          { t: 'Oui. Il est entré, il est donc coupable.', pts: 8, reply: [L('vauthier', 'À ce compte-là, les douze enfants aussi. Je vais avoir besoin de petites menottes.')] },
          { t: 'Non. À 21 h 50, il était couché au poste de secours, avec une aiguille dans le dos (B10).', ok: true, gain: 3, sets: ['chef_tristan'], reply: [L('vauthier', 'Une aiguille dans le dos. [Elle grimace, cela s’entend.] C’est le plus bel alibi que j’aie jamais vu, et le plus désagréable. Bon. Laissez-le debout, s’il préfère.')], fx: '+3 pts' },
          { t: 'Laissons-le dans l’armure, on verra bien.', min: 10, reply: [L('vauthier', 'J’ai attendu dix minutes. Il n’a pas bougé. On m’explique que c’est son métier.')], fx: 'dix minutes perdues' }
        ] },
      { q: 'L’assurance m’appelle toutes les heures. Quatre-vingt-dix mille euros de dague volée. Je leur dis quoi ?',
        opts: [
          { t: 'Que ce qui a été volé dans la vitrine était une copie, et que la vraie n’a peut-être pas quitté le château (B07, B14).', ok: true, gain: 3, sets: ['chef_copie'], reply: [L('vauthier', 'Une copie. [Un silence. Puis un drôle de petit bruit : elle rit.] Je vais leur dire de rester en ligne. Et je vais leur mettre du luth.')], fx: '+3 pts' },
          { t: 'Que la dague est perdue.', pts: 5, reply: [L('vauthier', 'Ils viennent d’envoyer un expert. Il est sur l’autre rive. Il crie des chiffres.')] },
          { t: 'Que le châtelain a tout organisé.', pts: 8, reply: [L('vauthier', 'Avec un discours de six minutes devant cent vingt témoins ? Je n’ai jamais vu un voleur aussi bavard.')] }
        ] },
      { q: 'À 7 h, un bénévole tourne une manivelle, et tout le monde s’en va. Donnez-moi de quoi garder ce treuil un peu mieux.',
        opts: [
          { t: 'Il suffit de le demander gentiment.', pts: 3, reply: [L('vauthier', 'J’ai demandé gentiment qu’on me laisse entrer. Regardez où je suis.')] },
          { t: 'Le meurtrier est encore dedans : il n’y a pas de troisième sortie, et la cave ne mène pas dehors (B01).', ok: true, gain: 3, min: -10, sets: ['pont_garde'], reply: [L('vauthier', 'Donc, il attend, comme nous. Très bien. Je fais asseoir la chorale sur la manivelle. Quatre basses et un baryton. Vous venez de gagner dix minutes.')], fx: '+3 pts et dix minutes' },
          { t: 'On n’a qu’à couper la corde.', pts: 5, reply: [L('vauthier', 'Le pont tomberait. C’est exactement ce que nous essayons d’éviter. Vous dormez assez ?')] }
        ] }
    ] }
];

// ---------- Confrontations ----------
const TOT = 'Vous n’avez pas encore de quoi appuyer cette phrase. Revenez avec une preuve : une scène, une visite, un scellé, ou un interrogatoire.';
const O = (t, reply, o = {}) => ({ t, reply, ...o }); const OK = (t, requires, sets, reply) => ({ t, ok: true, requires, sets: [sets], reply });
export const confront = [
  { id: 'dagues', act: 2, a: 'brune', b: 'edwige', title: 'Brune Chassagne face à Edwige Lenoir : la jeune et la vieille',
    intro: 'À la forge. L’une a un tablier de cuir, l’autre un mètre de velours sur la tête. Elles se connaissent depuis dix ans, et elles se disent « madame ». Chacune garde la moitié d’un secret, et chacune croit être la seule.',
    outro: 'Edwige Lenoir enlève son hennin, et elle s’assied sur l’enclume. « Vieillie au thé, dit-elle. Quel thé ? — Celui de la cafetière. Infect. — Il est parfait. » Brune Chassagne pose son marteau. Elle ne l’avait pas posé de la nuit.',
    tooEarly: TOT,
    rounds: [
      { a: 'Je n’ai rien à dire à madame. Elle fait des certificats, moi, je fais des charnières.', b: 'Je tiens à répéter que cette dague était authentique. J’ai signé.',
        opts: [
          O('Vous êtes sûres, toutes les deux ?', [L('brune', '[Un coup de marteau.]'), L('edwige', 'Très bien répondu.')]),
          OK('Vous avez signé pour la vraie, en 2031. Mais le 2 juin, dans la vitrine, vous avez vu une copie, et vous l’avez écrit (B07).', ['edwige_copie'], 'dagues_vue', [L('edwige', '… C’est exact. J’ai vu une copie. Je l’ai trouvée très belle.', true), L('brune', '[Le marteau s’arrête en l’air.] Belle ? … Vous l’avez trouvée belle ?')]),
          O('Peu importe, elle a été volée.', [L('edwige', 'Jeune homme, jeune fille, « peu importe » n’a jamais rien daté.')])
        ] },
      { a: 'Si madame a vu que c’était une copie, pourquoi elle n’a rien dit ? On aurait pu m’accuser, moi.', b: 'Et si madame l’a forgée, pourquoi ne m’a-t-elle rien demandé ? J’aurais pu l’aider, pour les piqûres. Elles sont trop régulières.',
        opts: [
          OK('Parce qu’Aliette Sauvan avait fait promettre à chacune de se taire. Vous avez gardé le même secret, chacune de votre côté (B05).', ['brune_polie'], 'dagues_promesse', [L('brune', 'Elle m’a dit : « Il n’y a que toi qui sais. »', true), L('edwige', 'À moi aussi. [Un silence.] C’était vrai deux fois.')]),
          O('Elle avait peut-être peur de se tromper.', [L('edwige', 'Je ne me trompe jamais. C’est très fatigant.')]),
          O('Vous vous méfiez l’une de l’autre ?', [L('brune', 'Elle retourne mes charnières pour regarder dessous.'), L('edwige', 'Dessous, elles sont magnifiques.')])
        ] },
      { a: 'Bon. La copie, on l’a volée. Moi, c’est l’autre qui m’empêche de dormir.', b: '« Elle dort au chaud, avec ses petites-filles. » C’est tout ce qu’Aliette a bien voulu me dire. J’ai cherché une crèche.',
        opts: [
          O('Elle est donc chez un particulier.', [L('edwige', 'Au chaud, dans un château ? On voit bien que vous n’y avez pas dormi.')]),
          O('Elle a été fondue.', [L('brune', '[Elle devient toute blanche.] Ne dites jamais cela dans une forge.')]),
          OK('Ses petites-filles, ce sont les copies des gardes. Vous avez rajeuni la vraie pour qu’on puisse la pendre au milieu d’elles.', ['edwige_porto'], 'dagues_reunies', [L('brune', '… Au râtelier. Avec un bouchon de cire. J’avais dit que je trouvais cela dangereux.', true), L('edwige', 'Au râtelier ! Je suis passée devant quatre fois ! [Elle se lève, elle se rassied.] **Aliette, vous êtes la meilleure antiquaire de nous trois.**')])
        ] }
    ] },
  { id: 'mur', act: 2, a: 'amaury', b: 'barnabe', title: 'Amaury de Vireval face à Barnabé Rouget : un rideau à la chapelle',
    intro: 'À la chapelle. Le Duc a gardé sa couronne, le moine a gardé sa corde. Entre eux, il y a une marmite de soupe, et chacun fait semblant de ne pas la voir.',
    outro: 'Amaury de Vireval prend la casserole, et il remplit deux bols. « Je cherche un gardien pour la Vis, dit-il. Il faudrait qu’il soit là la nuit. — C’est payé ? — Mal. — C’est chauffé ? — Non plus. » Barnabé Rouget souffle sur sa soupe. « Je connais bien les murs », dit-il.',
    tooEarly: TOT,
    rounds: [
      { a: 'Barnabé est un bénévole exemplaire. Il arrive avant tout le monde, et il repart après. Je ne l’ai jamais vu repartir, d’ailleurs.', b: 'Je n’habite pas loin.',
        opts: [
          O('Il a du courage, à son âge.', [L('barnabe', 'J’ai surtout un bon balai.')]),
          OK('Il n’habite pas loin : il habite ici. Et je crois que vous le savez, monsieur de Vireval.', ['barnabe_porte'], 'mur_rideau', [L('amaury', '… En janvier, il a gelé dans la nef. J’ai apporté deux bâches. J’ai dit que c’était pour les statues.', true), L('barnabe', 'Vous saviez ? [Il regarde ses mains.] Je me disais bien que les statues n’avaient jamais eu aussi chaud.')]),
          O('Il faudrait demander un justificatif de domicile.', [L('barnabe', 'J’ai une facture de gaz. Elle est de l’autre siècle.')])
        ] },
      { a: 'Je n’ai rien dit parce que je ne voulais pas le vexer. Un propriétaire, cela vexe toujours les gens.', b: 'Et moi, je n’ai rien dit parce que je ne voulais pas qu’il ait des ennuis. Un châtelain qui loge un maçon dans une chapelle, cela ne se fait pas.',
        opts: [
          O('Vous auriez pu en parler.', [L('amaury', 'De quoi ? Du froid ?'), L('barnabe', 'On en parlait. On disait : « Il fait frais. »')]),
          O('L’un de vous deux ment.', [L('barnabe', 'Non. On se tait tous les deux. C’est du travail d’équipe.')]),
          OK('Vous aussi, monsieur, vous cachez où vous passez vos nuits. Quatre nuits par semaine, à l’entrepôt.', ['amaury_entrepot'], 'mur_nuits', [L('barnabe', 'À l’entrepôt ? Vous ? Je vous entendais rentrer à six heures et demie. Je croyais que vous aviez une bonne amie.', true), L('amaury', 'Elle s’appelle Nadège, et c’est mon chef d’équipe.')])
        ] },
      { a: 'Barnabé, cette porte de 1979. Si vous m’en aviez parlé, Aliette n’aurait pas été seule à chercher.', b: 'J’avais quatorze ans. J’ai mis des pierres devant ma peur, et j’ai bien tassé. Après, on ne peut plus rien dire : il faudrait tout casser.',
        opts: [
          OK('Vous n’avez emmuré personne. Le garçon est ressorti par la cave. Et votre mur a tenu cinquante-six ans : c’est un autre qui l’a démonté (B01).', ['barnabe_1979'], 'mur_gardien', [L('barnabe', 'Cinquante-six ans. [Il hoche la tête.] C’était un bon mur, quand même.', true), L('amaury', 'C’est le seul de tout le château qui n’ait jamais fui. **Vous ne voudriez pas regarder les autres ?**')]),
          O('Il est trop tard pour y penser.', [L('amaury', 'Dans cette maison, on pense à des choses de 1402. Il n’est jamais trop tard.')]),
          O('Vous êtes donc un peu responsable.', [L('barnabe', 'Je sais. C’est pour cela que je sonne si fort.')])
        ] }
    ] },
  { id: 'armure', act: 3, a: 'sidonie', b: 'come', title: 'Sidonie Maury face à Côme Lagarde : une pâquerette',
    intro: 'Dans la salle des gardes, devant l’armure vide. La chouette est sur la poutre. Côme Lagarde a baissé une torchère, pour que Sidonie Maury n’ait pas la lumière dans les yeux. Elle s’est décalée d’un pas, et elle l’a de nouveau dans les yeux.',
    outro: 'Sidonie Maury sort une petite fleur de son mouchoir. Elle la pose dans le gantelet vide, et elle referme les doigts de fer, un par un. « Elle me l’avait donnée à moi, dit-elle. Pas à toi. » Berthe quitte la poutre. Elle passe au-dessus de Côme Lagarde, et il éternue.',
    tooEarly: TOT,
    rounds: [
      { a: 'Dis-leur que c’était moi, dans l’armure. Je ne veux pas le dire toute seule.', b: 'Elle est gentille. Elle veut m’aider. [Il porte sa bague à ses lèvres.] C’était moi, dans l’armure. Comme tous les samedis.',
        opts: [
          O('Lequel de vous deux est le plus petit ?', [L('come', 'C’est une question de perspective.')]),
          OK('Cette armure va à quelqu’un d’un mètre soixante-dix, avec une chouette. Vous mesurez un mètre quatre-vingt-trois (C08).', ['sidonie_armure'], 'armure_taille', [L('come', 'On peut plier les genoux.', true), L('sidonie', 'Pendant trente-deux minutes ? … Tu m’avais dit que tu y arrivais. Tu m’avais dit que c’était facile.')]),
          O('Vous pouvez y avoir été chacun son tour.', [L('sidonie', 'Il n’y a qu’une armure, et je l’avais sur le dos.')])
        ] },
      { a: 'Il m’a dit que Tristan avait mal au dos, et qu’il avait trop de lumières à faire. Trente minutes. Pour rendre service.', b: 'C’est vrai. Tout est vrai, dans cette phrase.',
        opts: [
          O('C’était gentil de sa part.', [L('sidonie', 'C’est ce que j’ai pensé. C’est bien le problème.')]),
          OK('Il n’avait aucune lumière à faire : de 21 h 36 à 22 h 06, le pupitre travaillait tout seul (C06).', ['z:regie'], 'armure_lumieres', [L('sidonie', 'Alors, tu n’étais pas là-haut. … Dans l’escalier, derrière moi, ce n’était pas l’écho.', true), L('come', 'Sidonie. J’allais tout t’expliquer. Lundi.')]),
          O('Trente minutes, c’est long, dans une armure.', [L('sidonie', 'On compte. Aliette m’avait appris. J’ai compté jusqu’à deux mille cent, et la petite est arrivée.')])
        ] },
      { a: 'Et la volière ? Tu avais dit que l’on en parlerait lundi. Pourquoi tu as payé vendredi ?', b: 'Parce que je tiens mes promesses, moi aussi.',
        opts: [
          O('Il est peut-être très organisé.', [L('come', 'C’est mon métier.'), L('sidonie', 'C’est cela qui me fait peur.')]),
          O('Rendez-lui l’argent.', [L('sidonie', 'Je le rendrai. Ils n’en voudront pas, de toute façon. Mes oiseaux non plus.')]),
          OK('Parce que ce n’était pas un cadeau. Vous étiez son alibi, et il l’a réglé d’avance (C04).', ['sidonie_grillage'], 'voliere_clous', [L('sidonie', 'Pendant que je montais la garde, tu… [Son poing gauche se lève. Il n’y a rien dessus.] Aliette avait tenu ma bâche trois nuits. Trois nuits !', true), L('come', '[Il ne touche pas à sa bague.] Je ne voulais pas que tu sois dedans. Je voulais juste que tu sois dans l’armure.')])
        ] }
    ] }
];

// ---------- Interrogatoire filmé du coupable ----------
export const crack = [
  { id: 'come', act: 3, suspect: 'come', title: 'Interrogatoire filmé : Côme Lagarde', bonus: 5, missPts: 2, missMin: 3,
    intro: 'La régie, un peu après 6 heures. Un rideau, une chaise, une caméra. Côme Lagarde a réglé la lumière lui-même : elle est douce, et elle vient de la gauche. Il va mentir trois fois. Interrompez-le pendant le mensonge, avec la preuve qui le contredit. **Et regardez sa main, quand elle monte vers sa bouche.**',
    sets: ['come_aveu', 'come_role', 'come_descente'],
    deck: [['A12', 'L’appel du Duc à l’entrepôt'], ['A10', 'La presse de 1979'], ['A13', 'Les lames du château'], ['adn_come', 'Résultat du test ADN'], ['B09', 'Le Chevalier, image par image'], ['B10', 'Le registre des bobos'], ['B12', 'Le ticket de la balance'], ['C02', 'La dague du piton 7'], ['C06', 'La mémoire du pupitre'], ['C08', 'L’armure de réserve'],
      ['C09', 'Le Théâtre du Lampion'], ['C10', 'Trois musiciens'], ['C05', 'Le discours de dimanche']],
    early: [L('come', 'Pas encore. Vous coupez l’effet. Laissez-moi finir la phrase.')],
    late: [L('sys', 'Trop tard : la bague est redescendue, et il a remonté un peu la lumière. Faites-le recommencer.')],
    steps: [
      { pre: 4, window: 9, pre_t: 'La lumière, c’est ingrat. Quand elle est bonne, on ne la voit pas. On regarde le Duc, le cerf, la lune.', lie: 'À 21 h 51, j’étais ici, sur cette chaise, la main sur le curseur. La lune, c’est moi qui l’ai allumée.', proof: ['C06', 'C10'],
        bad: [L('come', 'Cela n’éclaire pas grand-chose. Essayez sous un autre angle.')] },
      { pre: 4, window: 9, pre_t: 'Bon. J’ai couvert un copain. Il a mal au dos, il risque sa place. On ferait tous la même chose.', lie: 'Le Chevalier, de 21 h 40 à 22 h 14, c’était moi. Regardez votre film : on ne voit que moi, debout, sans bouger.', proof: ['C08', 'B09'],
        bad: [L('come', 'Je ne vois pas le rapport avec une armure. Vous êtes fatigués. Moi aussi.')] },
      { pre: 4, window: 9, pre_t: 'Un second escalier. J’ai trouvé cela très beau, quand l’adjudante me l’a raconté. On dirait un décor.', lie: 'Je n’y ai jamais mis les pieds. Je ne savais même pas qu’il existait. Et cette dague, je l’ai rendue comme je l’avais prise.', proof: ['adn_come', 'C02', 'C05'],
        bad: [L('come', 'Non. Rien de tout cela ne parle d’un escalier.')] }
    ],
    confession: [
      L('come', '[Il éteint la lampe. On ne voit plus que son profil.] … J’avais sept ans. J’étais passé par la cave, derrière les bouteilles. J’ai compté dans le noir, avec la main sur le mur. Quatre-vingt-quatre. Quand je suis ressorti, j’étais le plus grand explorateur du monde. Et elle a ri. Elle n’a pas été méchante. Elle a ri, c’est tout, et trente gosses derrière elle.'),
      L('come', 'Samedi, je venais prendre une chose dans une vitrine. Un accessoire. Personne n’en aurait souffert, sauf l’assurance. J’avais ouvert, je l’avais dans la main gauche. Et j’ai entendu compter. Tout bas. « Soixante et onze, soixante-douze. » Elle montait en comptant. Elle montait toujours en comptant.'),
      L('come', 'J’ai pris la dague de mon costume, et je l’ai levée. Pour qu’elle recule. C’était un jouet ! Elle, elle n’a pas reculé. Elle a posé les yeux dessus, et elle est devenue toute douce. Elle a tendu la main. « Donne, Côme. Donne, tu vas te couper. » J’ai cru qu’elle se moquait. J’ai cru que cela recommençait. J’ai poussé, pour lui montrer que cela ne coupait pas. Et cela a coupé.'),
      L('sys', 'L’adjudante Quillard pose deux dagues sur le pupitre, l’une à côté de l’autre, et elle ne dit rien. Il en prend une dans chaque main. Il les soupèse. Il recommence, les yeux fermés. Sa main droite s’arrête.'),
      L('come', 'C’était celle-là. Je l’avais à la ceinture. Depuis six heures du soir. [Il rit, et ce n’est pas un rire.] Je l’ai fait tourner devant la chorale, pour les amuser. J’ai coupé du saucisson, avec. Je me suis dit : tiens, elle coupe bien, celle-là. … Elle ne se moquait pas. Elle avait peur **que je me fasse mal**. [Un très long silence.] Est-ce que l’on pourrait rallumer ? Je n’aime pas compter dans le noir.')
    ] }
];

// ---------- Procès éclair (après l'accusation) ----------
export const trial = {
  title: 'Procès éclair', lawyer: 'Me Théodule Garance, avocat de la défense', bonus: 3,
  intro: 'Le tribunal de Vireval, un matin de novembre. Me Théodule Garance a fait du théâtre au lycée, et il n’en est jamais tout à fait revenu. Il plaide avec des gestes, il a loué une cape, et il a quatre objections. Répondez avec les bonnes preuves.',
  outro: 'La présidente referme le dossier. « Les preuves concordent. » Me Théodule Garance reste un moment debout, la cape sur le bras. « J’avais préparé un salut », dit-il. Il regarde son client, qui ne regarde personne. Il plie la cape en quatre. Il s’assied, sans saluer, et c’est la première fois de sa carrière qu’il est vraiment bon.',
  rounds: [
    { objection: '« La caméra, madame la présidente ! La caméra est formelle ! Aucun homme n’a suivi Mme Sauvan dans cette tour ! »',
      opts: [
        O('La caméra était en panne.', [L('avocat', 'En panne ? Elle a compté treize enfants ! … Douze. Pardon. Et une dame.')]),
        { t: 'Il n’est pas passé devant elle. Il est monté de la cave, par le second escalier (B01), et il y a laissé son sang (B02).', ok: true, reply: [L('avocat', 'Un escalier dans l’escalier. [Il fait le geste avec deux doigts. Les doigts se coincent.] Je retire.')] },
        O('Il était déguisé en enfant.', [L('avocat', 'Mon client mesure un mètre quatre-vingt-trois.')])
      ] },
    { objection: '« Mon client était dans l’armure ! M. Morvan l’a dit ! M. Morvan est un homme d’honneur, et il a deux vertèbres de moins que vous ! »',
      opts: [
        O('M. Morvan a menti.', [L('avocat', 'Au téléphone, avec sa sœur ? On ne ment pas à sa sœur. J’en ai trois.')]),
        O('Les armures se ressemblent toutes.', [L('avocat', 'C’est exactement ce que je dis ! … Je crois que c’est ce que je dis.')]),
        { t: 'M. Morvan a vu un heaume, pas un homme. L’armure est trop petite pour l’accusé (C08), et le Chevalier a reçu une chouette que l’accusé n’a jamais vue (C11).', ok: true, reply: [L('avocat', 'Une chouette. [Il se penche vers son client. Son client regarde le plafond.] On ne m’avait pas parlé de la chouette. Je retire.')] }
      ] },
    { objection: '« L’arme du crime est celle que l’on a volée ! Or, celle que mon client a volée, pardon, aurait volée, ne coupe pas ! »',
      opts: [
        { t: 'Il en avait deux. La copie, qu’il emportait, et la vraie, qu’il portait à la ceinture depuis 18 h 05 (C03). C’est elle qui a tué (C02).', ok: true, reply: [L('avocat', 'Il avait déjà… depuis le début… [Il s’appuie à la barre.] C’est la chose la plus triste que j’aie jamais plaidée. Je retire.')] },
        O('Il l’avait affûtée.', [L('avocat', 'Avec quoi ? Un cerf ?')]),
        O('Toutes les dagues coupent, si l’on insiste.', [L('avocat', 'Le laboratoire a insisté. Le jambon a gagné.')])
      ] },
    { objection: '« Un accident ! Il tenait un jouet ! Il croyait tenir un jouet ! On ne condamne pas un homme pour avoir poussé un jouet ! »',
      opts: [
        O('Il aurait dû le savoir.', [L('avocat', 'La victime elle-même l’avait déguisée, cette dague ! Qui aurait pu le savoir ?')]),
        O('Un jouet reste une arme.', [L('avocat', 'Dites cela à mes neveux.')]),
        { t: 'Au moment du geste, peut-être. Mais ensuite, il l’a su. Il l’a essuyée, il a remis le bouchon de cire (C02), il l’a rendue au râtelier (C03), et il a laissé accuser ses amis (C11).', ok: true, reply: [L('avocat', 'Oui. [Il ne fait aucun geste.] Il y a une minute où il ne savait pas. Et puis il y a toute la nuit. Je retire.')] }
      ] }
  ]
};

// ---------- Le carnet à élastique ----------
// Un alphabet que l'on redescend : A devient Z, B devient Y… La règle est au dos du rôle de 1384.
export const DESCENDRE = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/Œ/g, 'OE').replace(/[^A-Z ]+/g, ' ').replace(/ +/g, ' ').trim().replace(/[A-Z]/g, (c) => String.fromCharCode(155 - c.charCodeAt(0)));
const PG = (id, title, clair, plain, sets) => ({ id, title, cipher: `… ${DESCENDRE(clair)} …`, plain, sets: [sets] });
export const cipher = [
  { id: 'carnet', act: 2, title: 'Le carnet à élastique', item: 'carnet', key: 'rouleau_alphabet', delay: 3, cost: 5,
    intro: 'Des pages entières de lettres, bien droites, bien rangées, et pas un mot qui ressemble à un mot. Cinq pages sont marquées d’un papier de bonbon. Il faut du temps pour les remettre à l’endroit.',
    missing: 'Le carnet n’est pas encore sous scellé : soulevez la dernière marche, au chartrier (écran « Carte », à partir de l’acte II).',
    keyHint: '« Je l’ai écrit comme on redescend un escalier. » Elle a noté la règle quelque part, au crayon. Prenez le rôle de 1384 en main (écran « Preuves en 3D »), et passez derrière.',
    pages: [
      PG('p1', 'Avril', 'la vraie dort parmi les fausses', 'La vraie dort parmi les fausses. Je l’ai pendue moi-même, un dimanche matin, entre la sixième et la huitième. J’ai choisi le sept, pour les enfants de sept ans. Ce sont eux qui posent les meilleures questions.', 'carnet_sept'),
      PG('p2', 'Mai', 'quelqu un monte la nuit', 'Quelqu’un monte la nuit. J’ai semé un peu de craie devant la vitrine. Le matin, il y avait un pas. Un grand pied, qui marche sur la pointe. Il venait de l’armoire. On ne vient pas d’une armoire.', 'carnet_craie'),
      PG('p3', 'Le 9 juin', 'il avait raison le petit', 'Il avait raison, le petit. Quatre-vingt-quatre. J’ai été institutrice avant d’être guide, et j’ai ri d’un enfant qui savait compter. Je crois que c’est la seule vraie faute que j’aie jamais faite.', 'carnet_raison'),
      PG('p4', 'Le 16 juin', 'une plaque pour dimanche', 'Une plaque pour dimanche. Laiton, vingt centimètres, deux vis. Amaury ne pose pas de questions, c’est reposant. J’ai peur que cela ne suffise pas. Trente-quatre ans, c’est long, pour des excuses.', 'carnet_plaque'),
      PG('p5', 'Le 22 juin', 'si c est lui qui monte la nuit', 'Si c’est lui qui monte la nuit, je le saurai demain. Je n’ai pas peur. Je me dis : il est revenu compter. Je me dis que ce serait bien de lui, et que je n’aurai même pas à le chercher.', 'carnet_lui')
    ] }
];

// ---------- Deux chevaliers : le même heaume, à trois quarts d'heure d'écart ----------
export const second = [
  { id: 'chevaliers', act: 2, puzzle: 'chevaliers', title: 'Deux chevaliers', heading: 'Le même fer, le même silence, et pas le même homme', a: 'Le Chevalier de 21 h 10 (caméra, B09)', b: 'Le Chevalier de 21 h 55 (caméra, B09)',
    intro: 'Une armure ne vieillit pas de trois quarts d’heure. Et pourtant, entre les deux images, quelque chose ne va pas. Mettez-les l’une à côté de l’autre.',
    question: 'Comparez les deux chevaliers, ligne par ligne. Les cases vides se remplissent avec vos découvertes (réalité augmentée). Puis répondez à l’énigme « Deux chevaliers ».',
    rows: [
      { label: 'La visière', a: 'Baissée. On ne voit pas les yeux.', b: 'Baissée. On ne voit pas les yeux non plus.' },
      { label: 'Le plumet', a: 'Il arrive à 1,98 m, contre le poteau de la porte.', b: 'Il arrive à 1,82 m. Une armure ne rétrécit pas.' },
      { label: 'Un enfant s’approche', a: '21 h 24 : on lui tire la cape, il ne se baisse pas.', b: '21 h 55 : une petite fille, une fleur, et un genou par terre.' },
      { label: 'La voix', a: 'Il ne parle pas.', b: 'Il ne parle pas.' },
      { label: 'Le bras gauche', a: 'Le long du corps, comme l’autre.', b: 'Plié, le poing levé à hauteur de poitrine, comme si quelqu’un allait s’y asseoir.', flag: 'ar_poing', hint: 'Regardez de près le Chevalier, à 21 h 55 (écran « Réalité augmentée »)' },
      { label: 'Sur la poutre', a: 'Rien. Une toile d’araignée.', b: 'Deux yeux ronds. Une chouette est entrée, et elle ne regarde que lui.', flag: 'ar_chouette', hint: 'Tirez le rideau, et levez la tête (écran « Réalité augmentée »)' }
    ] }
];

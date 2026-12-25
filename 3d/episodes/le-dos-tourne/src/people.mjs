// Le dos tourné — interrogatoires, accusation, solution.
import { SUS } from './puzzles.mjs';
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });
const TIC = { tell: true }; // la figurine porte la main à ses lunettes : la phrase est arrangée

export const interrogations = {
  benedicte: {
    mood: 35, intro: 'Bénédicte Castellan est à son bureau, très droite, devant des dossiers rangés par taille. Elle a une voix égale, une voix de lettre recommandée. De temps en temps, une autre voix passe en dessous. Alors elle tousse, et elle recommence sa phrase.',
    nodes: [
      N('b1', 1, 'Où étiez-vous, hier soir, de 18 h 45 à 19 h 30 ?', 'Dans mon bureau, porte fermée. Je rangeais des papiers. Onze ans de papiers. On croit que cela pèse lourd. Cela tient dans neuf cartons.'),
      N('b2', 1, 'Edmée Escoffier ne vous parlait plus ?', 'Depuis le 5 juin, le jour où j’ai signé la fermeture. Elle ne m’envoyait plus que des billets, par le tube. « Fermé à 18 h 30. E. E. » « Bon anniversaire. E. E. » [Un temps.] Avant, elle ne les signait jamais. On ne signe que quand on est fâché.', 0, { sets: ['benedicte_tube'] }),
      N('b3', 1, 'Pourquoi étiez-vous tous devant l’écran, à 20 h 10 ?', 'Edmée ne voulait pas monter. Alors, à 19 h 45, on a tourné l’écran de la caméra vers nous, pour trinquer avec elle. On ne la voyait pas, mais on savait qu’elle était là. C’est Augustin qui a eu l’idée. Il a toujours de bonnes idées.', 0, { sets: ['benedicte_ecran'] }),
      N('b4', 2, 'Quarante et une lettres. Pourquoi ?', 'Le jour, j’obéis. Le soir, je proteste. J’ai écrit au ministre, au préfet et au courrier des lecteurs. [Elle aligne un stylo.] J’ai perdu contre moi-même : quarante et une lettres à une signature.', -10, { requires: { flags: ['benedicte_rossignol'] }, sets: ['benedicte_lettres'] }),
      N('b5', 3, 'Le dernier billet d’Edmée Escoffier. L’avez-vous lu ?', 'À 19 h 40, en descendant pour le pot. Il était au guichet 3. « La collègue s’est retournée. » J’ai cru que c’était moi. J’avais retourné ma veste, en juin, et elle me le disait enfin. [Un silence.] Alors j’ai servi le mousseux. J’ai rempli un verre pour elle, et je l’ai posé devant l’écran.', -15, { requires: { flags: ['benedicte_rossignol'] }, sets: ['benedicte_billet'] })
    ],
    presents: [
      Pr('A03', 1, 'J’ai dit : « une femme par terre ». J’aurais dû dire « Edmée » tout de suite. On dit « une femme » quand on espère encore se tromper.', { sets: ['benedicte_appel'] }),
      Pr('A13', 1, '« Rien à signaler. La collègue non plus. » Au début, j’ai cru qu’elle se moquait. À la fin, je m’inquiétais les jours où la collègue n’était pas dans le billet.', { mood: -5 }),
      Pr('B07', 2, 'J’ai fait passer la feuille le 16 novembre, à la pause. Farah a signé sans lire. Le petit a demandé ce que c’était, un dormant. Augustin a posé sa tasse, et il a dit : « On va regarder. » Il n’y avait rien à regarder. Il n’a pas fini son café. [Un temps.] Edmée, elle, ne lisait pas la feuille. Elle regardait Augustin.', { sets: ['benedicte_paraphes'] }),
      Pr('B10', 2, 'Une nuit entière, au coffre ? On ne me l’a jamais dit. [Elle va tout de suite à la signature.] « Je l’ai promis. » Elle promettait beaucoup, Edmée. Et personne ne savait quoi, ni à qui.', { sets: ['benedicte_promesse'] }),
      Pr('B11', 2, '[Au bout de trois secondes, elle ferme les yeux.] « Et je ne vous embrasse pas. » … [Et soudain, c’est une très vieille dame, furieuse.] Quatre-vingt-quatre ans, et l’on me ferme ma banque ! [Elle tousse. Sa voix revient.] Je vous demande pardon. Depuis juin, elle sort toute seule.', { contradiction: true, requiresAsked: 'b1', sets: ['benedicte_rossignol'] }),
      Pr('C03', 3, '« Quand l’ordinateur dit non, on dit non. » C’est ma consigne. Je l’ai fait encadrer. [Elle regarde les six feuilles.] Le scooter de Kenza Amrani. J’ai signé le refus, et j’ai mal dormi. Lui, il n’a pas dit non. Il a dit : « On va regarder. »', { mood: 10, sets: ['benedicte_refus'] }),
      Pr('C04', 3, 'Un livret au Crédit des Tanneurs ? Chez le concurrent ? [Elle est vexée. Puis elle comprend.] Ici, je l’aurais vu. Je lis tout. Elle est allée le cacher chez des gens qui ne lisent rien.', { mood: 10, sets: ['benedicte_livret'] })
    ],
    tooEarly: '« Je ne peux pas vous répondre à ce stade. » C’est une phrase que j’ai écrite moi-même. Elle m’a beaucoup servi.',
    default: '« Rien, sur cette feuille, ne demande ma signature. »'
  },

  augustin: {
    mood: 15, intro: 'Augustin Bonnefoy vous demande d’abord si vous avez pris quelque chose de chaud. Il a une moustache, un cardigan vert, et le visage de quelqu’un qui a dit oui toute sa vie. Derrière lui, la machine à café n’a pas refroidi de la nuit.',
    nodes: [
      N('a1', 1, 'Où étiez-vous, hier soir, de 18 h 45 à 19 h 30 ?', 'Dans le hall. J’ai sorti les verres, j’ai goûté les olives. À 19 h 10, j’ai porté un verre d’eau à Marguerite. [Il remonte ses lunettes.] Demandez-lui, collègue. Elle vous dira l’heure.', 0, TIC),
      N('a2', 1, 'Vous connaissiez bien Edmée Escoffier ?', 'Trente et un ans. Un café à dix heures, un café à quatre heures. Je descendais les deux tasses, et je n’en ai jamais renversé une goutte. Elle le buvait face au mur, par habitude. On a passé notre vie dos à dos, elle et moi. On s’entendait très bien.', -5, { sets: ['augustin_dos'] }),
      N('a3', 1, 'À 20 h 12, vous êtes arrivé le premier auprès d’elle.', 'J’ai couru. Je ne savais même plus que je savais courir. Je lui ai pris la main. Elle était déjà toute froide. [Il remonte ses lunettes.] Enfin… fraîche. C’est le marbre, collègue. C’est le marbre.', 5, { ...TIC, sets: ['augustin_froide'] }),
      N('a4', 2, 'En 2025, quelqu’un a passé une nuit entière au coffre.', 'Ah ? Le pauvre homme. Douze degrés, et rien à regarder, que trois petits cadrans qui tournent. On doit finir par les trouver beaux. [Il remonte ses lunettes.] Enfin, je dis cela comme je dirais autre chose.', 10, { ...TIC, requires: { seen: ['B10'] }, sets: ['augustin_nuit'] }),
      N('a5', 2, 'Vous saviez que ces glaces bougent ?', 'Les glaces ? Je les croyais vissées. [Il remonte ses lunettes.] Il paraît qu’elles reviennent toutes seules, quand on les lâche. Très doucement. … [Il regarde le fond de sa tasse.] Il paraît.', 10, { ...TIC, requires: { flags: ['z:miroir'] }, sets: ['augustin_revient'] }),
      N('a6', 3, 'Ce bonsoir, il n’était pas pour vous.', '… Je sais, maintenant. J’étais de l’autre côté, dans la blouse du petit, avec de la limaille plein les manches. J’entendais ses clés. Et puis sa voix, tout près, toute contente : « Bonsoir, collègue. » [Il enlève ses lunettes, et il les pose.] Trente-deux ans que j’appelle tout le monde comme cela. Qui d’autre, à votre avis ? … J’ai poussé.', 0, { requires: { flags: ['z:pendule', 'z:casiers', 'augustin_verre', 'labo_blouse'] }, sets: ['augustin_aveu'] })
    ],
    presents: [
      Pr('A09', 1, 'C’est sa voix. … Remettez-le. [Il écoute trois fois. La troisième fois, ses lèvres disent « collègue » en même temps qu’elle. Puis il y a le choc, et le café est sur la table.] Pardon. C’est la première fois.', { mood: 10, sets: ['augustin_renverse'] }),
      Pr('A13', 1, '« Il marche lourd, ce soir. » Le petit ? Il ne pèse rien. [Il remonte ses lunettes.] Il devait être fatigué.', { ...TIC }),
      Pr('B05', 2, 'Un mouvement ? Je ne sais pas ce que c’est. [Il remonte ses lunettes.] Demandez à Rodrigue. Moi, à la maison, je n’ai jamais réussi à changer l’heure du four.', { ...TIC, sets: ['augustin_mouvement'] }),
      Pr('B08', 2, 'Pliée en quatre ? C’est quelqu’un de soigneux. [Il remonte ses lunettes.] Chez moi, c’est moi qui plie. … Comme tout le monde.', { ...TIC, mood: 10, sets: ['augustin_plie'] }),
      Pr('B14', 2, '[Il lit les six billets, l’un après l’autre. Il relit le dernier.] La collègue… C’était elle ? C’est à elle-même qu’elle disait bonsoir ? Tous les soirs ? [Un très long silence.] Vous êtes sûrs ?', { mood: 25, sets: ['augustin_collegue'] }),
      Pr('C02', 3, 'Quel dégât. Et les boîtes, elles sont vides ? — Personne ne les a ouvertes. — … Ah. [Il remonte ses lunettes.] C’est que votre voleur a été dérangé.', { ...TIC, mood: 10, sets: ['augustin_boites'] }),
      Pr('C03', 3, 'C’est mon tiroir. [Un temps.] Ils ne demandaient pas grand-chose. Un pétrin. Une oreille. L’ordinateur disait non, et en bas, il y avait cet argent, qui ne servait plus à personne. J’ai prêté. Ils n’ont jamais remboursé. Il ne faut pas leur en vouloir : je ne le leur ai jamais demandé.', { mood: 15, sets: ['augustin_prets'] }),
      Pr('C05', 3, '[Il lit debout. À la deuxième ligne, il s’assied, comme elle le lui demande.] « Un casier vide ne se referme pas comme un casier plein. » … Ils étaient pleins ? Tous ? [Il cherche quelque chose à tenir. Il prend la tasse. Elle est vide.] Il suffisait de soulever le couvercle.', { mood: 25, sets: ['augustin_lettre'] }),
      Pr('C07', 3, 'Gaston. … « Il change de trottoir. » C’est vrai. Bientôt neuf ans que je ne passe plus devant chez lui, pour qu’il ne croie pas que je réclame. [Il relit la date.] Il avait payé ? En 2027 ? Il faisait le meilleur café de la ville.', { mood: 15, sets: ['augustin_gaston'] }),
      Pr('C13', 3, '« Sept heures dix. » C’est bien ce que je vous disais. [Il remonte ses lunettes.] — Dans une salle toute rouge, monsieur Bonnefoy. À 19 h 10, il faisait nuit. — … Elle était si contente d’avoir lu l’heure sans se tromper. Je n’ai pas voulu la corriger. On ne corrige pas les gens, quand ils sont contents.', { ...TIC, contradiction: true, requiresAsked: 'a1', sets: ['augustin_verre'] })
    ],
    tooEarly: '« On va regarder cela, collègue. … Un peu plus tard, si vous voulez bien. »',
    default: '« Je ne vois pas. Mais je vous refais un café, si vous avez une minute. »'
  },

  ismael: {
    mood: 40, intro: 'Ismaël Diop est assis sur le comptoir du guichet 3, les jambes dans le vide. Il n’a plus sa blouse : il porte un pull gris, trop grand, lui aussi. Quand une porte claque, quelque part, il tourne la tête, et il écoute si elle claque bien.',
    nodes: [
      N('i1', 1, 'Où étiez-vous, hier soir, de 18 h 45 à 19 h 30 ?', 'Ici, au guichet 3, avec mon enregistreur. C’était le dernier soir, je voulais tout garder. Mon badge ? Dans ma poche. [Il touche sa poche. Il n’en a pas.] Dans la poche de la blouse, je veux dire.'),
      N('i2', 1, 'L’homme de dos, comment courait-il ?', 'Comme moi. Je veux dire : exactement comme moi. Ma chaussure gauche couine. La sienne aussi. [Il réfléchit.] Le plus bizarre, c’est que je l’ai enregistré. Et sur la bande, on n’entend qu’une seule paire de chaussures.', 5, { sets: ['ismael_chaussures'] }),
      N('i3', 1, 'Quel mot manquait, sur l’écran ?', 'Je ne sais pas. C’est comme un bruit de frigo. Quand il s’arrête, on sait que quelque chose s’est arrêté, et on ne sait pas quoi. J’ai dit : « Il manque un mot. » Tout le monde a ri, et on m’a servi du mousseux.', 0, { sets: ['ismael_mot'] }),
      N('i4', 2, 'Pourquoi protéger cet homme ?', 'J’ai envoyé cent douze lettres, pour trouver ce travail. J’ai eu trois réponses, et c’était non. Et puis, un soir, quelqu’un m’a appelé, de son téléphone à lui. Il m’a dit : « Venez lundi. On va regarder. » [Il s’arrête.] Vous voyez, je vous ai presque tout dit.', -5, { requires: { flags: ['ismael_blouse'] }, sets: ['ismael_lettres'] }),
      N('i5', 3, 'À qui avez-vous prêté votre blouse ?', 'À Augustin. Il m’a dit : « Il fait frais, en bas. Je descends lui dire au revoir, et je te la rends. » J’étais content. Je me suis dit : au moins, quelqu’un y a pensé. [Il regarde ses mains.] Il me l’a rendue pliée, et je lui ai dit merci. C’est mon badge qui a ouvert la porte. C’est moi.', -20, { requires: { flags: ['ismael_blouse', 'z:pendule'] }, sets: ['ismael_aveu'] })
    ],
    presents: [
      Pr('A10', 1, '« Au coin suivant, il était encore là. » En 1979 ? [Il relit.] Alors eux aussi, ils ont couru après lui ? Mais il a quel âge, ce type ?', { mood: -5, sets: ['ismael_1979'] }),
      Pr('A11', 1, 'Deux fois ? Je suis descendu une fois. — À 18 h 55, votre badge sort du sas, en bas. Et votre voix est ici, en haut. — … [Il descend du comptoir.] Je l’ai prêtée, la blouse. Il faisait froid. Le badge était accroché dessus. Ne me demandez pas à qui, s’il vous plaît.', { contradiction: true, requiresAsked: 'i1', sets: ['ismael_blouse'] }),
      Pr('A12', 1, 'Vous avez écouté ma sœur ? [Il devient très rouge.] Elle m’a dit de tout vous raconter. Elle me dit cela depuis que j’ai quatre ans.', { mood: 10, sets: ['ismael_soeur'] }),
      Pr('B08', 2, 'Pliée… J’aurais dû le voir tout de suite. Moi, je ne plie rien. Ma sœur dit que mon armoire, c’est un tas, avec une porte. … Et cette petite clé, elle n’est pas à moi.', { mood: 10, sets: ['ismael_pliee'] }),
      Pr('B14', 2, 'La collègue, c’était elle ? [Il rit. Puis il ne rit plus.] Alors, le « beau garçon », au bout du couloir… Elle me l’a dit. Elle m’a fait un compliment, je n’ai rien compris, et je suis remonté.', { mood: -15, sets: ['ismael_garcon'] }),
      Pr('C05', 3, '« Il ne manque pas un centime. » Donc, il n’y avait rien à cacher ? [Il relit la date, sur l’enveloppe.] Vendredi, 8 h 35. C’est tout à l’heure. … Il n’avait qu’à attendre tout à l’heure.', { mood: -10, sets: ['ismael_attendre'] })
    ],
    tooEarly: '« Je ne peux pas vous le dire. Ce n’est pas que j’ai peur. … Si. C’est aussi que j’ai peur. »',
    default: '« Je ne sais pas. Mais ce papier fait un très joli bruit. »'
  },

  rodrigue: {
    mood: 30, intro: 'Rodrigue Chabert a gardé son tablier de cuir. Il démonte une serrure pendant que vous lui parlez, sans la regarder, comme d’autres tricotent. Il vous demande de lui lire votre nom, sur l’écran : il a oublié ses lunettes.',
    nodes: [
      N('r1', 1, 'Où étiez-vous, hier soir, de 18 h 45 à 19 h 30 ?', 'Sur l’échelle, à la pendule. Je la règle tous les jeudis. C’était la dernière fois, alors j’ai pris mon temps. … Et rien ne manque dans ma mallette. C’est écrit. Je l’ai signé.'),
      N('r2', 1, 'Pourquoi avoir laissé votre mallette au sous-sol ?', 'Je l’oublie. — Toujours chez Edmée Escoffier ? — [La serrure tourne une fois à vide.] Elle a une bonne lampe.', 5, { sets: ['rodrigue_lampe'] }),
      N('r3', 1, 'Peut-on ouvrir la porte forte avant l’heure ?', 'Non. Il y a trois mouvements. Si l’un s’arrête, les deux autres savent quoi faire. C’est mieux organisé qu’une famille. — Et si l’on est très pressé ? — On attend très vite.', -5, { sets: ['rodrigue_trois'] }),
      N('r4', 2, 'Qu’avez-vous dans votre poche ?', 'Un billet. Il est venu par le tube, jeudi, un peu avant six heures. Il y en a un par semaine, depuis septembre. Edmée me les lisait, et elle écrivait ma réponse, de la main gauche, pour que l’on ne reconnaisse pas son écriture. Elle disait : « C’est quelqu’un de bien. » [Il le tient devant la caméra. Il le tient à l’envers.] Celui-là, personne ne me l’a lu.', -10, { requires: { flags: ['rodrigue_lire'] }, sets: ['rodrigue_billets'] }),
      N('r5', 3, 'À 19 h 10, avez-vous vu Augustin Bonnefoy dans le hall ?', 'Quand on arrête une pendule, on entend tout ce qu’elle cachait. Mme Desormeaux, qui ronflait. Le petit, à son guichet. Et c’est tout. Je suis resté là-haut jusqu’au quart, et personne n’a traversé. [Il pose son tournevis.] Vous ne me l’aviez pas demandé. On me demande toujours de signer. On ne me demande jamais ce que j’entends.', -10, { requires: { flags: ['rodrigue_lire'] }, sets: ['rodrigue_pas'] })
    ],
    presents: [
      Pr('A09', 1, 'À 9 min 40 s, c’est moi. Je tiens le balancier dans la main gauche, et je nettoie derrière. … C’est la première fois que l’on m’enregistre en train de ne pas faire de bruit.', { mood: -5, sets: ['rodrigue_balancier'] }),
      Pr('B04', 2, 'Edmée me l’a lue tout haut, mon premier hiver ici. « L’effet est excellent. » Elle aimait bien cette phrase. C’est moi qui graisse les contrepoids. La trappe aussi. Une chose qui grince, c’est une chose que l’on a laissée seule.', { sets: ['rodrigue_graisse'] }),
      Pr('B05', 2, 'J’ai oublié mes… — Vous n’avez pas de lunettes, monsieur Chabert. — … [Il pose la serrure.] Non. Je n’en ai jamais eu. Les lettres, pour moi, c’est une boîte de pièces sans la notice. J’ai signé que rien ne manquait. Il manque un mouvement : je l’ai senti au poids, en soulevant la mallette.', { contradiction: true, requiresAsked: 'r1', sets: ['rodrigue_lire'] }),
      Pr('C08', 3, 'C’est le mien. [Il le prend comme on prend un oiseau.] Il a marché une heure, et il s’est arrêté tout seul. Il a bien fait son travail. Ce n’est pas sa faute, si on ne lui a pas dit pour quoi faire.', { mood: 5, sets: ['rodrigue_mouvement'] }),
      Pr('C05', 3, '[Il ne prend pas la feuille. Il attend. Alors vous la lui lisez, jusqu’au bout.] … Vous lisez bien. Elle, elle faisait les voix.', { mood: -10, sets: ['rodrigue_voix'] })
    ],
    tooEarly: '« Attendez. Il y a un ordre. Si l’on force, cela casse. »',
    default: '« Vous pouvez me le lire ? … Non, laissez. J’ai oublié mes lunettes. »'
  },

  marguerite: {
    mood: 10, intro: 'Marguerite Desormeaux a fait tourner le fauteuil rouge de quelques centimètres, pour mieux vous voir. Elle a une canne, un collier de perles, un sac à main fermé, et l’air de quelqu’un qui attend depuis longtemps qu’on lui pose la bonne question.',
    nodes: [
      N('m1', 1, 'Où étiez-vous, hier soir, de 18 h 45 à 19 h 30 ?', 'Ici même. Je dormais. On ferme autour de moi, c’est convenu. Je me suis réveillée une fois : Augustin était là, avec un verre d’eau. Sept heures dix. Je l’ai lu, je vois encore très bien de loin. Toute la salle était rouge, c’était magnifique. Et je me suis rendormie.'),
      N('m2', 1, 'Qu’y a-t-il dans votre casier ?', 'Cinq minutes par semaine. [Elle sourit.] C’est ce que je réponds d’habitude. Aujourd’hui, à 8 h 30, tout le monde le saura. Alors je me dépêche d’être drôle.', 0, { sets: ['marguerite_casier'] }),
      N('m3', 1, 'De quoi avez-vous parlé avec Edmée Escoffier, jeudi ?', 'De quelqu’un que l’on connaissait toutes les deux, sans le savoir. [Elle regarde sa main droite.] Elle m’a tenu la main. Elle avait les doigts gelés, comme tous les gens qui passent leur vie à attendre poliment.', -5, { sets: ['marguerite_main'] }),
      N('m4', 2, 'Racontez-nous la nuit du 14 juillet 1979.', 'J’avais vingt-six ans, un bonnet noir, et de très bonnes chaussures. Les garçons portaient les outils. Moi, je portais la lampe. Au bout du couloir, quelqu’un a levé une lampe, lui aussi. [Elle rit tout bas.] J’ai couru jusqu’à la gare. En octobre, je suis revenue louer un casier. Je voulais savoir si on me reconnaîtrait.', -10, { requires: { flags: ['marguerite_1979'] }, sets: ['marguerite_voleuse'] }),
      N('m5', 3, 'Cette lettre d’excuses, elle est finie ?', '« Messieurs, je vous demande pardon pour le trou. » Voilà cinquante-cinq ans que je m’arrête là. [Elle ouvre son sac.] Jeudi, Edmée m’a mise devant la porte, et elle m’a fait lever le bras. L’homme a levé le bras. Alors, tout à l’heure, sur un bordereau de dépôt, j’ai écrit la fin. « Il n’y avait personne. On aurait pu se dire bonsoir. »', -15, { requires: { flags: ['marguerite_miroir'] }, sets: ['marguerite_phrase'] })
    ],
    presents: [
      Pr('A10', 1, '[Elle lit l’article sans ses lunettes. Elle le connaît par cœur.] « Elle courait plus vite que nous. » Ils auraient pu dire : « Elle était charmante. » … Eh bien, oui. Le tour du couloir, je l’ai fait une fois. En courant.', { contradiction: true, requiresAsked: 'm1', sets: ['marguerite_1979'] }),
      Pr('B03', 2, 'Mon collier ? Sept millimètres. [Elle est un peu déçue.] Pendant une minute, j’ai cru que j’étais suspecte. À mon âge, cela fait plaisir.', { mood: -5, sets: ['marguerite_collier'] }),
      Pr('B14', 2, 'Elle, elle lui disait bonsoir. Moi, j’ai couru. [Un temps.] On devrait toujours commencer par bonsoir. Après, on a le temps de courir.', { mood: -5, sets: ['marguerite_bonsoir'] }),
      Pr('C09', 3, 'Dans la glace ? [Elle se tourne vers la pendule, puis vers le miroir, puis vers la pendule.] Alors il était cinq heures moins dix. … J’ai dit à tout le monde qu’Augustin était avec moi. Je l’ai dit de bon cœur. [Elle met longtemps à finir.] Et lui, il m’a laissée le dire.', { mood: 15, sets: ['marguerite_miroir'] }),
      Pr('C05', 3, '« Cela fait neuf ans que tout le monde se tourne le dos, par politesse. » Neuf ans ? [Elle rend la feuille.] Débutants.', { mood: -5, sets: ['marguerite_politesse'] })
    ],
    tooEarly: '« Pas si vite. Dites-moi d’abord bonsoir. Ensuite, nous verrons. »',
    default: '« Cela ne me dit rien. Et pourtant, je suis assise ici depuis longtemps. »'
  },

  farah: {
    mood: 35, intro: 'Farah Nasri a posé une boîte à biscuits sur ses genoux, et ses deux mains sur le couvercle. Elle répond vite, elle sourit vite, et toutes les dix secondes, elle regarde du côté de l’échelle.',
    nodes: [
      N('f1', 1, 'Où étiez-vous, hier soir, de 18 h 45 à 19 h 30 ?', 'Aux archives, à fermer des cartons. Je n’ai vu personne, et personne ne m’a vue. Et je n’ai pas ouvert la dernière navette. [On ne lui avait pas encore parlé de la navette.]'),
      N('f2', 1, 'Que racontaient les billets d’Edmée Escoffier ?', 'La pluie, le prix du beurre, la collègue. En bas, elle n’avait qu’une fenêtre, et c’était le tube. Je les garde tous. Une boîte par an, j’en ai onze. [Elle tapote le couvercle.] Les biscuits, je les ai mangés en un soir.', -5, { sets: ['farah_boite'] }),
      N('f3', 1, 'Vous regardez souvent l’échelle.', 'Moi ? Je regarde l’heure. [L’échelle est rangée. Il n’y a plus personne dessus. Elle la regarde quand même.] C’est une très belle pendule.', 5, { sets: ['farah_echelle'] }),
      N('f4', 2, 'Qui attendiez-vous, sous la verrière ?', 'Quelqu’un qui répare les choses. Depuis septembre, je lui écris par le tube, sans signer. Il me répond toujours. Il a une écriture épouvantable, toute tordue. Je me disais : celui-là, au moins, il fait un effort. [Elle referme la boîte.] Et puis, jeudi, il n’est pas venu.', -10, { requires: { flags: ['farah_verriere'] }, sets: ['farah_inconnu'] }),
      N('f5', 3, 'Le dernier billet. Vous l’aviez lu.', 'À 19 h 25, en redescendant de là-haut. « La collègue s’est retournée. » J’ai cru que la collègue, c’était moi. J’avais signé chez Proxima, dans son dos. J’ai remis le billet dans la navette, et je l’ai refermée tout doucement. [Un silence.] Elle me racontait ce qu’elle voyait. Et moi, je me suis sentie visée.', -15, { requires: { flags: ['farah_proxima'] }, sets: ['farah_lu'] })
    ],
    presents: [
      Pr('A13', 1, '« La collègue s’est retournée. » … Je ne l’avais pas lu, celui-là. [Vous n’avez pas encore tourné la feuille vers elle.]', { mood: 10, sets: ['farah_recite'] }),
      Pr('B06', 2, 'C’est mon téléphone. [Elle ouvre la boîte. Elle la referme.] Aux archives, il n’y a pas de fenêtre, c’est vrai. J’étais tout en haut, sur la passerelle, avec ma robe du dimanche. J’attendais quelqu’un. Il n’est pas venu. J’ai photographié ce qu’il y avait à la place.', { contradiction: true, requiresAsked: 'f1', sets: ['farah_verriere'] }),
      Pr('B07', 2, 'M. Montfort m’a proposé une place, à Paris. Au septième étage, sans tube. J’ai dit oui le 20 novembre. [Elle regarde la boîte.] J’ai commencé onze billets, pour l’annoncer à Edmée. Ils sont là aussi. Au fond.', { mood: 10, sets: ['farah_proxima'] }),
      Pr('B09', 2, '17 h 40, du guichet 3 à l’atelier. Quatre-vingt-dix grammes. [Elle rougit jusqu’aux oreilles.] Il pesait bien plus que cela, je vous assure.', { sets: ['farah_billet'] }),
      Pr('C07', 3, 'Kenza ? Elle passe à mon guichet tous les mois. Elle me demande tout bas : « M. Augustin va bien ? » Je lui dis : « Il est là, vous voulez le voir ? » Elle répond : « Surtout pas ! » … J’ai toujours cru qu’il lui faisait peur.', { sets: ['farah_kenza'] }),
      Pr('C05', 3, 'Elle savait tout, au bruit. [Elle relit la fin.] Alors, elle savait pour moi aussi. Tous les matins, je lui souriais, et le soir, je faisais mes cartons. Elle a dû entendre le ruban adhésif.', { mood: -10, sets: ['farah_carton'] })
    ],
    tooEarly: '« Je finis ma caisse, et je suis à vous. » [Sa caisse est vide depuis hier.]',
    default: '« Désolée, ce n’est pas le bon guichet. »'
  },

  cyprien: {
    mood: 30, intro: 'Cyprien Montfort a posé sa mallette entre ses pieds, et il la tient avec les chevilles. Il est poli, précis, et il a froid aux mains. Il a fermé trente et une agences. Il dit que l’on s’y fait. Il le dit un peu trop souvent.',
    nodes: [
      N('c1', 1, 'Où étiez-vous, hier soir, de 18 h 45 à 19 h 30 ?', 'Dans la galerie, au téléphone avec le siège. Un appel assez long. … Ils m’avaient mis en attente. [Il souffle dans ses mains.] Il y avait de la musique.'),
      N('c2', 1, 'La galerie est chauffée, et vous avez les mains glacées.', 'J’ai toujours eu les mains froides. Dans mon métier, c’est plutôt bien vu.', 5, { sets: ['cyprien_mains'] }),
      N('c3', 1, 'Que se passera-t-il, à 8 h 30 ?', 'La porte forte s’ouvre, et 214 personnes descendent chercher ce qu’elles avaient caché. Des lettres, des bagues. Une fois, un dentier. On leur donne un sac en papier, et on leur dit au revoir. À midi, j’éteins. [Un temps.] C’est toujours moi qui éteins.', 0, { sets: ['cyprien_eteint'] }),
      N('c4', 2, 'Pourquoi une lettre par agence ?', 'La première, c’était un E. Il partait à la benne. J’ai pensé : quelqu’un l’a choisi, ce E. Un soir, on l’a allumé, et les gens ont applaudi. … J’en ai trente et une. Avec neuf d’entre elles, j’ai écrit sur le mur de mon jardin : ENTREZ D NC. [Il tousse.] Il me manque un O. Les O, c’est toujours ce qui part en premier.', -10, { requires: { flags: ['cyprien_lettre'] }, sets: ['cyprien_jardin'] }),
      N('c5', 3, 'C’est vous qui aviez annoncé le comptage.', 'Quinze jours à l’avance. Je pensais bien faire : quand on prévient les gens, ils ont le temps de ranger. [Il regarde ses mains.] Si je n’avais rien dit, je serais descendu ce matin, j’aurais compté, et tout aurait été juste. Il n’y aurait eu qu’un homme très étonné.', -15, { requires: { flags: ['cyprien_jardin'] }, sets: ['cyprien_prevenir'] })
    ],
    presents: [
      Pr('A13', 1, '« La collègue non plus. » J’ai vérifié trois fois : il n’y a qu’un seul poste, au sous-sol. J’ai pensé à un emploi fictif. [Il baisse la voix.] Mais personne n’a jamais touché son salaire.', { sets: ['cyprien_poste'] }),
      Pr('B07', 2, 'C’est ma lettre, oui. Modèle n° 4. J’avais enlevé « malheureusement », parce qu’il revenait trois fois. Je n’aurais peut-être pas dû.', { mood: 5, sets: ['cyprien_modele'] }),
      Pr('B11', 2, 'Mme veuve Rossignol m’écrit aussi. Quatre pages, chaque mois, pour me dire du mal de moi. C’est très bien écrit. J’ai répondu à toutes. [Il hésite.] On me dit qu’elle n’existe pas. J’espère que quelqu’un a reçu mes réponses.', { mood: -5, sets: ['cyprien_rossignol'] }),
      Pr('B12', 2, '[Il regarde le ticket. Il regarde sa mallette. Du bout du pied, il la pousse vers vous.] Dans le pull. … Doucement, s’il vous plaît. C’est du verre.', { contradiction: true, requiresAsked: 'c1', sets: ['cyprien_lettre'] }),
      Pr('C02', 3, 'Six sur vingt-six. [Il compte sur ses doigts, comme tous les gens qui savent compter.] Un voleur commence par le premier, et il continue jusqu’à ce qu’il ait peur. Celui-là saute du 23 au 47, et du 47 au 88. Il ne cherchait pas. Il avait une liste.', { mood: 10, sets: ['cyprien_liste'] }),
      Pr('C04', 3, 'Solde : zéro. Toujours zéro. J’ai vu passer les comptes de trente et une banques, et je n’en ai jamais vu d’aussi propre. [Il rend la feuille à deux mains.] On ne fait pas chanter les gens avec un compte pareil. On leur porte leur courrier.', { mood: 5, sets: ['cyprien_zero'] })
    ],
    tooEarly: '« C’est noté. Nous reviendrons vers vous. » [Il s’entend parler.] Pardon. C’est l’habitude.',
    default: '« Ce n’est pas dans mon dossier. »'
  }
};

export const accusation = {
  intro: 'Vendredi, 8 h 20. Derrière la porte de la rue, il y a 214 personnes, et quelqu’un qui a apporté des croissants. On n’entend rien. Dans le hall, sept témoins sont assis sous une pendule sans chiffres. Personne ne la regarde, et tout le monde l’écoute. La commandante Vauthier est au bout du fil. « Dans dix minutes, cette porte s’ouvre, et ils rentrent chez eux. Je vous écoute. Un seul nom. » Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a tué Edmée Escoffier ?', points: 30, choices: SUS, answer: 'augustin' },
    { id: 'complice', text: 'Sans le savoir, qui a aidé {qui}, ce soir-là ?', points: 15, choices: [['aucun', 'Personne'], ...SUS], answer: 'ismael' },
    { id: 'comment', text: 'Comment est-elle morte ?', points: 10, choices: [['malaise', 'Elle a eu un malaise, et sa tête a frappé le sol'], ['outil', 'Un coup d’outil, donné par-derrière'], ['battant', 'Un battant lourd, repoussé sur elle d’un coup'], ['forte', 'La porte forte s’est refermée sur elle'], ['poussee', 'On l’a poussée contre un mur, pendant une dispute']], answer: 'battant' },
    { id: 'ou', text: 'Où est-elle morte ?', points: 10, choices: [['nord', 'Côté nord, là où on l’a trouvée'], ['no', 'Au coin nord-ouest du couloir'], ['porte', 'Devant la porte forte'], ['coffre', 'Dans la salle des coffres'], ['sas', 'Dans le sas']], answer: 'no' },
    { id: 'quand', text: 'À quelle heure est-elle morte ?', points: 10, choices: [['t1856', '18 h 56'], ['t1904', '19 h 04'], ['t1906', '19 h 06'], ['t1910', '19 h 10'], ['t2010', '20 h 10']], answer: 't1906' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['fermeture', 'Pour empêcher la fermeture de la banque'], ['chantage', 'Parce qu’elle faisait chanter des clients'], ['butin', 'Pour emporter l’argent des casiers'], ['reconnu', 'Par peur d’être reconnu, le soir où il fallait effacer une vieille faute'], ['cambriolage', 'Pour que l’on ne reparle jamais du 14 juillet 1979']], answer: 'reconnu' },
    { id: 'mise', text: 'Comment a-t-on fait croire qu’elle était tombée à 20 h 10 ?', points: 15, choices: [['images', 'On a remplacé les images de la caméra'], ['horloge', 'On a déréglé l’horloge de la caméra'], ['porter', 'On l’a portée dans le couloir, pendant le pot de départ'], ['apparaitre', 'On l’a laissée hors de vue, et une mécanique l’a fait apparaître à l’heure voulue']], answer: 'apparaitre' }
  ]
};

export const solution = {
  summary: 'Augustin Bonnefoy, conseiller, a tué Edmée Escoffier le jeudi 30 novembre 2034, à 19 h 06. Il n’avait rien prévu contre elle. Il venait forcer six casiers, pour que l’on croie à un vol avant l’inventaire du lendemain : depuis bientôt neuf ans, il prêtait l’argent des morts à des gens que l’ordinateur refusait. Il attendait derrière une grande glace, rabattue comme une porte. Edmée Escoffier est venue remettre cette glace à sa place. Elle a vu son propre reflet, et elle lui a dit : « Bonsoir, collègue. » Il a cru qu’elle lui parlait. Il a poussé. Ismaël Diop lui avait prêté sa blouse, avec le badge accroché dessus : il croyait rendre service à un homme qui avait froid.',
  how: 'À 18 h 55, il sort du sas avec la blouse et le badge d’Ismaël Diop (A11, A12). À 18 h 56, entre deux images, il rabat la glace du coin nord-ouest et passe le crochet (A05, B04) : la caméra ne voit plus le côté nord. Il compose 1081, il se glisse par la trappe, et il force six casiers (C02). De dehors, on n’entend rien : il le sait depuis 2025 (B10). À 19 h 06, il est ressorti, et Edmée Escoffier est devant la glace. Elle défait le crochet, elle passe la tête. Il repousse le battant des deux mains. La tranche de laiton la frappe à la tempe gauche, et l’angle de marbre à la tempe droite (B02, B03).',
  why: 'Depuis 2026, chaque fois que l’ordinateur disait non, il disait : « On va regarder » (C03). Puis il descendait « inventorier » un casier dormant (C06). Six prêts, 9 300 euros, et jamais un remboursement : c’est ce qu’il croyait. Vendredi, à 8 h 30, on allait compter (B07). Il ne savait pas que les six avaient tout rendu à Edmée Escoffier (C04, C07), et qu’elle avait tout remis en place (C06).',
  when: '19 h 06. La pendule sonne sept heures à 4 min 30 s de l’enregistrement, et « Bonsoir, collègue » arrive à 10 min 45 s (A09). La caméra est d’accord : image n° 2 292, à deux images par minute depuis minuit (A07). Le choc suit, sept secondes plus tard.',
  staging: 'Il l’a tirée d’un mètre, du côté que la caméra ne voyait pas (A14). Il lui a fermé les yeux, et il lui a remis ses lunettes (B02). À 19 h 10, il a pris un mouvement de minuterie dans la mallette de l’horloger, il l’a réglé sur une heure, et il l’a accroché à la glace (B05, C08). Puis il est remonté, il a rendu la blouse, pliée, et il a proposé de trinquer devant l’écran. À 20 h 10, la minuterie a lâché la glace, le contrepoids l’a ramenée en quatre secondes, sans un bruit, et sept témoins ont vu apparaître une femme morte depuis une heure. Il est descendu le premier. À 20 h 17, il a fait disparaître le mouvement dans le tube (B09).',
  twist: 'Ce soir-là, tout le monde a dit la vérité sur ce qu’il voyait, et tout le monde regardait dans une glace. L’homme de dos, c’était celui qui le poursuivait. Les deux femmes, c’était une femme. Sept heures dix, c’était cinq heures moins dix. 1801, c’était 1081. Le chantage, c’étaient des remerciements. Et « collègue », ce n’était pas lui. Pendant neuf ans, Edmée Escoffier l’avait vu, et elle avait tourné le dos, par gentillesse. Le seul soir où elle ne l’a pas vu, il a cru que si. Dans chacune des six cassettes, sous un couvercle qu’il n’a pas soulevé, il y avait un mot pour lui. Il l’aurait lu le lendemain, à 8 h 35 : « Vous pouvez respirer. »',
  chain: [
    'Elle n’est pas tombée. Deux chocs au même instant, neuf marques rondes, et des talons râpés par-derrière : on l’a frappée, puis on l’a tirée (A02, A14).',
    'Le badge d’Ismaël Diop est descendu deux fois, mais pas lui : à 18 h 55, sa voix est au guichet 3 (A11, A09). Il a prêté sa blouse à un homme (A12), et cet homme marche plus lourd que lui (A13).',
    'Elle est morte à 19 h 06, et non à 20 h 10. La pendule, la caméra et le légiste sont d’accord (A09, A07, B02).',
    'De 18 h 56 à 20 h 10, l’écran a perdu le mot NORD (A05) : la glace du coin nord-ouest était rabattue comme une porte, et la caméra se regardait elle-même (B04, A04).',
    'C’est le bord de cette glace qui l’a frappée : une perle tous les onze millimètres (B02, B03).',
    'Une minuterie, prise dans la mallette de l’horloger et réglée sur une heure, a lâché la glace à 20 h 10 (B05, C08). L’alibi des sept témoins ne vaut plus rien. Il faut chercher qui était en bas à 19 h 06.',
    'Six personnes ont un alibi solide pour cette minute-là (C12). Le septième est un verre d’eau. Or, Marguerite Desormeaux a lu l’heure dans un miroir : il était 16 h 50 (C09, C10, C13).',
    'Le voleur n’a forcé que six casiers, et il n’a ouvert aucune cassette (C02) : il croyait les avoir vidées. Seul A. B. avait visité ces six-là (C06), quatre jours après chaque prêt refusé (C03).',
    'En 2025, un employé enfermé au coffre a appris la trappe, la glace et la minuterie en une seule nuit (B10, C11). Sa fille avait vingt ans ce soir-là, et elle sentait bien que son père sentait le métal (C01).',
    'Au col de la blouse, un cheveu clair et de la sueur (B08) : le test ADN répond Augustin Bonnefoy. Et au téléphone, il a répété à sa fille une phrase qu’une seule personne avait pu entendre (C01).'
  ],
  eliminations: [
    { suspect: 'benedicte', pieces: ['B11'], reason: 'De 19 h 02 à 19 h 09, elle parle sans s’arrêter au répondeur du journal, avec la voix d’une dame de quatre-vingt-quatre ans.' },
    { suspect: 'ismael', pieces: ['A09', 'B08'], reason: 'Il n’a pas tué : à 19 h 06, on entend sa voix au guichet 3. Mais sa blouse et son badge ont ouvert le sas. Il est le complice, sans l’avoir su.' },
    { suspect: 'rodrigue', pieces: ['A09', 'C12'], reason: 'De 19 h 05 à 19 h 08, il tient le balancier de la pendule du hall, qui ne bat plus.' },
    { suspect: 'marguerite', pieces: ['A09', 'C12'], reason: 'Elle ronfle dans le hall, d’un bout à l’autre de l’enregistrement.' },
    { suspect: 'farah', pieces: ['B06', 'C12'], reason: 'À 19 h 07, elle photographie le hall depuis la passerelle de la verrière, tout en haut.' },
    { suspect: 'cyprien', pieces: ['B12', 'C12'], reason: 'À 19 h 08, sur le balcon, il dévisse la sixième lettre de l’enseigne.' }
  ],
  redHerrings: [
    { what: 'L’homme de dos', resolution: 'Trente mètres de couloir, quatre glaces, et sa propre nuque. Ismaël Diop s’est poursuivi lui-même, deux fois.' },
    { what: 'La collègue', resolution: 'Edmée Escoffier lui disait bonsoir depuis trente et un ans. C’était elle.' },
    { what: 'La troisième voleuse de 1979', resolution: 'Marguerite Desormeaux, vingt-six ans à l’époque. Elle est revenue tous les jeudis demander pardon à un casier.' },
    { what: 'Mme veuve Rossignol', resolution: 'Bénédicte Castellan, le soir, contre elle-même.' },
    { what: '« Rien ne manque dans ma mallette »', resolution: 'Rodrigue Chabert ne sait pas lire. Il a signé une feuille comme on signe une carte postale.' },
    { what: 'La navette que Farah Nasri n’avait « pas ouverte »', resolution: 'Elle l’avait lue, elle s’était crue visée, et elle l’avait refermée tout doucement.' },
    { what: 'La lettre n° 6', resolution: 'Un O, dans un pull, dans une mallette. Il devait finir un mur, dans un jardin.' },
    { what: 'Le livret n° 2', resolution: 'Pas du chantage : des remboursements. Edmée Escoffier n’a rien gardé. Elle a même ajouté vingt euros.' }
  ],
  epilogue: [
    'À 8 h 30, trois petits cadrans sont arrivés à zéro, et la porte de quatre tonnes s’est ouverte toute seule. On a fait passer Augustin Bonnefoy par le hall, entre deux gendarmes. Devant lui, il y avait 214 personnes avec un numéro, et six autres, au premier rang, qui n’en avaient pas. Il a regardé ses chaussures. Il a cherché l’autre trottoir. « Monsieur Augustin », a dit Gaston Ribeiro. Et il a posé une enveloppe sur le comptoir. « C’est pour l’avocat. On s’est cotisés. C’est un prêt. » Personne ne s’est retourné. Les six l’ont regardé en face jusqu’à la porte. Kenza Amrani a dit : « Vous rembourserez quand vous pourrez. »',
    'Les casiers se sont ouverts, un par un. Dans le numéro 7, il y avait un bonnet noir, avec deux trous, et une lettre sans dernière phrase. La dernière phrase, Marguerite Desormeaux l’avait dans son sac, sur un bordereau de dépôt. Bénédicte Castellan a tout lu, comme d’habitude. Puis elle a relu le contrat de fermeture, et elle a repris sa signature. Elle a enlevé la plaque de la direction, qui ne tenait plus que par une vis, et elle est descendue s’asseoir au guichet 3, à côté de Farah Nasri. Depuis le printemps, on y prête à ceux que l’ordinateur refuse. Sur la grille, il y a un petit écriteau : « On va regarder. » Il n’y a jamais eu d’impayé. L’enseigne a retrouvé ses dix-sept lettres. En revanche, à Paris, pendant toute une semaine, le siège du groupe s’est appelé PR XIMA. On n’a jamais retrouvé le O. Dans un jardin, quelque part, on peut lire : ENTREZ DONC.',
    'Rodrigue Chabert lit, maintenant. Lentement, à voix haute, avec Farah Nasri qui tient la lampe. Le premier billet qu’il a lu tout seul est dans sa mallette, à la place du quatrième mouvement. Il n’y manque rien. Ismaël Diop a fini ses « bruits de la banque ». Le dernier dure sept secondes : une voix de femme, très loin, toute contente. Il l’a coupé juste après « collègue ». Et le soir de l’enterrement, la brigadière Lafourcade est redescendue au sous-sol, pour rendre une clé. Elle s’est perdue, bien sûr. Elle a fini devant la porte ronde. Tout au bout du couloir, à trente mètres, il y avait une femme en uniforme, qui lui tournait le dos. Elle a levé la main. L’autre aussi. « Rien à signaler », a dit la brigadière. Elle a attendu un peu. « La collègue non plus. »'
  ]
};

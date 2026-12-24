// Grandeur nature — interrogatoires, accusation, solution.
import { SUS } from './puzzles.mjs';
const N = (id, act, q, a, mood = 0, extra = {}) => ({ id, act, q, a, mood, ...extra });
const Pr = (piece, act, a, extra = {}) => ({ piece, act, a, mood: extra.contradiction ? 15 : 5, ...extra });
const TIC = { tell: true }; // la figurine remonte ses lunettes : la phrase est arrangée

export const interrogations = {
  genevieve: {
    mood: 35, intro: 'Geneviève Tournier répond debout. Cela s’entend. Derrière elle, un poêle, une pendule, et un stylo qu’on rebouche.',
    nodes: [
      N('g1', 1, 'Où étiez-vous, vendredi soir ?', 'Chez moi, sur le budget. Nous avons soixante-quatre kilomètres de routes et un seul chasse-neige. Cela occupe une soirée.'),
      N('g2', 1, 'Pourquoi avoir démoli la rue Basse ?', 'Parce que la montagne descend, et qu’elle n’a pas lu le plan d’urbanisme. J’ai signé six démolitions. Je n’ai bien dormi après aucune.', 5),
      N('g3', 1, 'Qui a demandé le camion de 17 h ?', 'Quel camion ? On m’a parlé de mettre la maquette à l’abri. [On entend qu’elle s’assied.] Pas dans un camion.', 5, { sets: ['camion_doute'] }),
      N('g4', 2, 'Vous saviez, pour les yeux de Lambert Oudinot ?', 'Depuis tout à l’heure. Je suis allée le chercher. Il a traversé la place à mon bras, en comptant. J’ai compté avec lui. On est tombés d’accord : soixante-douze.', -10, { requires: { flags: ['ecoute_lambert', 'lambert_vue'] } }),
      N('g5', 3, 'Vous lisez le conseil municipal à votre mari.', 'Tous les vendredis. De son vivant, il s’endormait au point trois. Alors je lis jusqu’au point trois, et puis je range le pliant. [Un temps.] Vous allez l’écrire ? … Écrivez-le bien, alors.', -20, { requires: { flags: ['genevieve_cimetiere'] }, sets: ['genevieve_point3'] })
    ],
    presents: [
      Pr('A05', 1, 'Au cimetière ? [Un silence de deux ou trois secondes. C’est long, au téléphone.] Blanche avait beaucoup d’imagination.', { mood: 10, sets: ['genevieve_genee'] }),
      Pr('A10', 1, '« Je rends les maisons. » Elle ne m’avait rien dit. Blanche ne disait jamais rien. Elle vous regardait, et le lendemain, dans la vitrine, vous aviez changé de place.'),
      Pr('B04', 2, 'J’ai signé en bas. Aimé prépare, Lambert mesure, et moi, je signe. Cela va toujours très vite. Je commence à me demander pourquoi.', { sets: ['genevieve_signe'] }),
      Pr('C11', 3, 'Corentin a coupé son gyrophare ? … C’est délicat de sa part. Bon. J’étais au cimetière. J’y suis tous les vendredis. Je n’étais pas toute seule.', { contradiction: true, requiresAsked: 'g1', sets: ['genevieve_cimetiere'] }),
      Pr('C09', 3, 'C’est mon papier. C’est mon tampon. Ce n’est pas ma demande. « Il n’est pas utile de garder les petites maisons »… On ne dit pas cela d’une maison. Même petite.', { sets: ['genevieve_camion'] }),
      Pr('C06', 3, 'Renée Chastain ? Elle a quatre-vingt-dix ans. Pour elle, une étude de sol, c’est pour planter un rosier. [Elle s’arrête.] Aimé. Oh, Aimé.', { sets: ['genevieve_renee'], mood: 10 })
    ],
    tooEarly: '« Cette question n’est pas à l’ordre du jour. »',
    default: '« Je transmettrai au secrétariat. … Non. Finalement, non. »'
  },
  lambert: {
    mood: 30, intro: 'Lambert Oudinot décroche tout de suite. Il dit « allô » un peu à côté du téléphone, puis il le retrouve.',
    nodes: [
      N('l1', 1, 'Que faisiez-vous, vendredi soir ?', 'J’étais au lit à neuf heures et demie, avec un livre. Un très bon livre. Avec… des pages.'),
      N('l2', 1, 'Vous connaissiez bien Blanche Aubertin ?', 'Nous avons mesuré ensemble pendant vingt ans. Moi d’un côté, elle de l’autre, et le mètre entre nous. Elle ne tirait jamais trop fort. C’est rare, chez quelqu’un.', -5),
      N('l3', 1, 'La maquette est-elle exacte ?', 'Au centimètre. Je l’ai vérifiée, du temps où je vérifiais. Il n’y a que les bords. La ferme et le belvédère sont trop près. Elle n’avait plus de table.', 0, { sets: ['lambert_bords'] }),
      N('l4', 2, 'Qui vous lisait les chiffres, avant de signer ?', 'Quelqu’un de très gentil. On me les lisait un par un. On posait ma main au bon endroit, et je signais. Je disais merci. … Ne me demandez pas son nom tout de suite. Laissez-moi me tromper encore une heure.', 5, { requires: { flags: ['ecoute_lambert', 'lambert_vue'] }, sets: ['lambert_lecteur'] }),
      N('l5', 3, 'Son nom, monsieur Oudinot.', 'Aimé. Il a une belle voix, pour les chiffres. Il a dit : « Le 7, soixante-dix-huit. » Dans ma tête, j’avais quatre-vingt-seize. J’ai pensé : ça y est, la tête aussi. Il m’a vu douter, et il m’a tapoté l’épaule.', -10, { requires: { flags: ['lambert_lecteur'] }, sets: ['lambert_aime'] })
    ],
    presents: [
      Pr('A05', 1, '« En train de marcher » ? Elle me faisait marcher, alors. [Il rit. Puis il ne rit plus.]', { sets: ['lambert_marche'] }),
      Pr('B09', 2, 'L’homme en chapeau, c’est moi. Soixante-douze pas jusqu’à la fontaine. Cent quarante jusqu’à l’école. Je les apprends la nuit, pour qu’on ne me voie pas les apprendre. Bientôt, il fera nuit aussi le jour. Je voudrais pouvoir rentrer tout seul.', { contradiction: true, requiresAsked: 'l1', sets: ['lambert_vue'], mood: 5 }),
      Pr('B04', 2, 'C’est ma signature. On me dit qu’elle est très belle. C’est tout ce que je peux vous en dire.', { sets: ['lambert_signature'] }),
      Pr('C05', 3, 'Lisez-moi, s’il vous plaît. [On lui lit les six nombres.] Oui. Oui. Oui. Voilà. C’étaient ceux-là. … Relisez-moi le 7, juste pour le plaisir.', { sets: ['lambert_chiffres'], mood: -10 }),
      Pr('C10', 3, 'J’ai le code de l’armoire, c’est vrai. Mais les clés sont toutes petites et toutes pareilles. La dernière fois, je suis reparti avec celle de la piscine. Nous n’avons pas de piscine.')
    ],
    tooEarly: '« Vous allez un peu vite. J’ai besoin de compter d’abord. »',
    default: '« Vous pouvez me le lire ? … Merci. Non, cela ne me dit rien. »'
  },
  zelie: {
    mood: 45, intro: 'Zélie Mercadier est assise sur les marches de l’école. Elle a les doigts bleus. « C’est de la peinture », dit-elle, avant que vous ayez posé la moindre question.',
    nodes: [
      N('z1', 1, 'Où étiez-vous, vendredi soir ?', 'Au café. Jusqu’à minuit. Il y avait plein de monde, vous pouvez demander. … Ne demandez pas.'),
      N('z2', 1, 'Qui a une clé de la cour ?', 'Moi. Et la mairie. C’est pour le portail : il se referme tout seul. La porte, Blanche ne la fermait jamais quand elle était là. Elle disait : « Si quelqu’un veut voler une église de 48 centimètres, c’est qu’il en a besoin. »'),
      N('z3', 1, 'Parlez-nous de son escabeau.', 'Lequel ? … Je veux dire : l’escabeau. Il était par terre. On me l’a dit. On me l’a raconté. [Elle parle de plus en plus vite.]', 15, { sets: ['zelie_escabeau'] }),
      N('z4', 2, 'La petite femme, c’est vous qui l’avez faite ?', 'Il y a tout le monde, dans cette vitrine. Même le chien de la poste. Et elle, quand je lui demandais, elle disait : « Moi ? Je n’ai pas le temps. » Alors, je l’ai pris, moi, le temps. Trois soirs. Sous ses pieds, j’ai mis zéro. Zéro, c’est avant un. C’est avant tout le monde.', -5, { requires: { flags: ['z:femme'] }, sets: ['zelie_cadeau'] }),
      N('z5', 3, 'À 23 h 15, vous êtes entrée. Qu’avez-vous fait ?', 'Elle était par terre. Elle ne respirait plus. J’ai vu l’escabeau couché, et j’ai vu ma sangle. J’ai pensé : c’est moi. … J’ai rangé l’escabeau de bois dans la remise. J’ai mis l’autre à la place, celui qui n’avait rien fait. Et j’ai balayé, parce qu’il y avait des pas partout et que je croyais que c’étaient les miens. Elle est morte, et moi, j’ai fait le ménage.', -20, { requires: { flags: ['zelie_ecole', 'zelie_sangle'] }, sets: ['zelie_aveu'] })
    ],
    presents: [
      Pr('A03', 1, 'Je ne connais pas du tout cette voix. [C’est exactement la même voix.]', { mood: 10 }),
      Pr('A05', 1, 'À l’école ? Elle a dû se tromper. [Un temps.] Elle ne se trompe jamais. … Trompait.', { mood: 5, sets: ['zelie_trompait'] }),
      Pr('B11', 2, 'C’est le poisson qui vous l’a dit ? … D’accord. J’étais à l’école. Et c’est moi qui ai appelé. Je n’ai pas dit mon nom, parce que je ne savais plus très bien lequel c’était.', { contradiction: true, requiresAsked: 'z1', sets: ['zelie_ecole'] }),
      Pr('B03', 2, 'Elle est cassée. [Elle approche la main de l’image, et elle la retire.] Elle a dû tomber quand je me suis baissée. Je ne l’ai pas entendue. Trois centimètres, cela ne fait presque pas de bruit.', { sets: ['zelie_tombee'], mood: 5 }),
      Pr('B14', 2, 'Attendez. « Intacte » ? Elle a tenu ? La sangle a tenu ? [Elle relit la ligne. Elle s’assied par terre, dans la neige.] Ce n’est pas moi. … Ce n’est pas moi. Alors, c’est qui ?', { sets: ['zelie_sangle'], mood: -25 }),
      Pr('C08', 3, 'Elle faisait toujours cela. On poussait la porte, et le temps d’enlever son bonnet, on était déjà posé dans la petite cour. On se voyait arriver. C’était sa façon de dire bonjour.', { sets: ['zelie_bonjour'], mood: -5 })
    ],
    tooEarly: '« Je ne peux pas. Pas encore. Demandez-moi autre chose, n’importe quoi, demandez-moi les capitales. »',
    default: '« Je ne sais pas. Blanche aurait su. »'
  },
  fulbert: {
    mood: 20, intro: 'Fulbert Josse tient le combiné à deux mains. Derrière lui, l’horloge bat, très fort, toutes les secondes.',
    nodes: [
      N('f1', 1, 'Où étiez-vous, vendredi soir ?', 'À l’église. Je remontais l’horloge. Soixante-douze tours de manivelle. [Il toussote.] Non, cela ne prend pas deux heures.'),
      N('f2', 1, 'Pourquoi éteignez-vous l’église deux fois, à 22 h ?', 'Pour vérifier l’ampoule. … Pendant quarante ans, oui. C’est une ampoule qui demande beaucoup d’attention.', 5),
      N('f3', 1, 'Vendredi, à minuit, vous avez recommencé.', 'Deux clins, pour voir. Rien, en face. Je me suis dit : elle dort. [L’horloge bat quatre fois.] J’étais content qu’elle dorme.', -5),
      N('f4', 2, 'Vous aviez prévu quelque chose, dimanche ?', 'Une valse. Une seule. Après le gâteau. Mme Yvette dit que je regarde trop mes pieds. C’est que je ne les avais jamais vus faire cela.', -10, { requires: { flags: ['fulbert_danse'] }, sets: ['fulbert_dimanche'] })
    ],
    presents: [
      Pr('A11', 1, 'C’est mon cahier. J’ai une belle écriture, non ? C’est que je n’ai jamais grand-chose à écrire.', { sets: ['fulbert_cahier'] }),
      Pr('A14', 1, 'Moins le quart. La mienne aussi disait moins le quart, à ce moment-là. En avance, toutes les deux. Elles ont toujours été en avance ensemble.', { sets: ['fulbert_avance'] }),
      Pr('B05', 2, 'Ah. … C’est une dame très patiente. On coince le téléphone contre l’épaule, et on prend une chaise dans ses bras. La chaise danse très bien. Vous n’allez pas le dire ? Blanche ne devait pas le savoir avant dimanche.', { sets: ['fulbert_danse'], mood: -5 }),
      Pr('C03', 3, 'Faites voir. Numéro un : « F. J. On commence par le plus important. » [Il réfléchit.] Ce devait être quelqu’un de bien.', { sets: ['fulbert_numero'] }),
      Pr('C13', 3, '[Il lit. Cela prend très longtemps. L’horloge continue, parce que c’est son métier.] … Onze fois, mes mains. [Il les regarde.] Elle voulait apprendre. Et moi qui avais presque fini.', { sets: ['fulbert_lettre'], mood: -10 })
    ],
    tooEarly: '« Un peu de patience. J’ai l’habitude d’attendre l’heure. »',
    default: '« Je n’y connais rien. Mais elle sonne juste, votre question. »'
  },
  aime: {
    mood: 25, intro: 'Aimé Chastain parle doucement, avec des phrases bien rangées. « Prenez votre temps, dit-il. Nous ne sommes pas à une minute près. »',
    nodes: [
      N('a1', 1, 'Où étiez-vous, vendredi, à 22 h 52 ?', 'Au belvédère. J’y suis resté de 22 h 30 à 23 h 15. Il faisait un froid magnifique. La photo est en ligne, si vous voulez vérifier.', 0, TIC),
      N('a2', 1, 'Pourquoi une photo, tous les soirs ?', 'Il y a des gens qui vivent seuls, ici. Ils ouvrent la photo, ils cherchent leur fenêtre, ils la trouvent, et ils vont se coucher. C’est tout. Cela me suffit.', -5),
      N('a3', 1, 'Pourquoi enlever la maquette si vite ?', 'Pour la sécurité du public. Un escabeau, une vitrine, des enfants… Mme la maire y tient beaucoup.', 5, { ...TIC, sets: ['aime_camion'] }),
      N('a4', 1, 'Vous connaissiez bien Blanche Aubertin ?', 'J’avais huit ans. Elle venait à l’école, le jeudi, nous apprendre à tirer des traits. Elle disait : « Aimé, une ligne, cela se respecte. » [Il se tait un moment.] J’écris encore sur ses lignes.', -5),
      N('a5', 2, 'Sur votre photo, l’église est éteinte.', 'Une panne, sans doute. M. Josse a soixante-seize ans. On oublie des choses, à cet âge-là.', 5, { ...TIC, requires: { flags: ['z:photo'] }, sets: ['aime_panne'] }),
      N('a6', 2, 'D’habitude, vous prenez un 400 mm. Pas vendredi.', 'Un caprice. On a bien le droit de changer d’objectif, un soir de neige ?', 5, { ...TIC, requires: { seen: ['B13'] }, sets: ['aime_objectif'] }),
      N('a7', 3, 'Il y a eu vingt minutes, Aimé.', '… Elle respirait. Je l’entendais. J’ai pris trois photos, parce que les deux premières étaient floues. J’ai choisi la plus nette. [Il enlève ses lunettes.] Je ne savais pas que l’on pouvait être cette personne-là. On ne vous prévient pas.', 0, { requires: { flags: ['z:rond', 'z:metres', 'aime_mere', 'labo_manteau'] }, sets: ['aime_aveu'] })
    ],
    presents: [
      Pr('A07', 1, 'Merci. Quatre cent douze cœurs. C’est mon record. [Un silence.] Ce n’est peut-être pas le moment.', { sets: ['aime_record'] }),
      Pr('A09', 1, 'Du 43 ? Comme Ernest, alors. Pauvre Ernest. Il a beaucoup changé, depuis sa maison.', { ...TIC, mood: 5 }),
      Pr('B12', 2, 'J’ai garé la voiture plus bas, et j’ai fini à pied. Cela conserve.', { ...TIC }),
      Pr('B07', 2, 'C’est moi qui l’ai tapé, cet arrêté. « Tous les lampadaires s’éteignent à 22 h 30. » [Il relit sa propre phrase.] Oui. … Oui.', { sets: ['aime_arrete'], mood: 15 }),
      Pr('B13', 2, 'La distance, effacée ? Ces appareils font n’importe quoi.', { ...TIC, mood: 10 }),
      Pr('C11', 3, 'Corentin roule trop vite. Il n’aura pas vu mes traces.', { ...TIC, contradiction: true, requiresAsked: 'a1', sets: ['aime_traces'] }),
      Pr('C01', 3, 'On n’écoute pas les mères. … On n’écoute pas les mères. [Il ne range plus ses phrases.]', { sets: ['aime_mere'], mood: 25 }),
      Pr('C02', 3, 'Je voulais le faire nettoyer. Cela fait des années que je veux le faire nettoyer.', { sets: ['aime_poussiere'], mood: 10 }),
      Pr('C04', 3, 'C’est la société de ma mère. Elle s’intéresse beaucoup aux sols.', { ...TIC, mood: 10 }),
      Pr('C13', 3, '[Il lit.] « C’est un bon garçon. » … Elle a écrit cela à quelle heure ? [On le lui dit : 18 h.] La clé était déjà dans ma poche.', { sets: ['aime_lettre'], mood: 20 })
    ],
    tooEarly: '« Je préférerais que vous me posiez cette question par écrit. »',
    default: '« Je note. Je vous réponds sous quarante-huit heures. C’est une habitude, excusez-moi. »'
  },
  naima: {
    mood: 35, intro: 'Naïma Belhadj vous parle depuis sa voiture, arrêtée au bord de la route. Elle parle bas, comme si quelqu’un dormait à l’arrière. Il n’y a personne à l’arrière.',
    nodes: [
      N('b1', 1, 'Vous étiez chez vous, vendredi soir ?', 'Oui, avec ma fille. Nous avons regardé un film. Un très bon film. Avec un poisson, je crois.'),
      N('b2', 1, 'Mina dit qu’elle a vu un géant.', 'Elle voit aussi des dragons dans la purée. [Un temps.] Mais elle ne ment pas. Elle n’a pas encore appris.', 5),
      N('b3', 1, 'Vous soigniez Blanche Aubertin ?', 'Sa tension. Dix-huit ! Et elle montait encore sur son escabeau. Je lui avais interdit. Elle m’a répondu : « Et la neige, qui la fera tomber ? »', -5),
      N('b4', 2, 'Blanche Aubertin veillait sur Mina ?', 'Elle tournait sa lampe vers notre fenêtre. Mina dit que c’est un phare. Tant qu’il était allumé, je pouvais travailler tranquille. … Vendredi, il est resté allumé toute la nuit. Il n’y avait plus personne pour l’éteindre.', -15, { requires: { flags: ['naima_ferme'] }, sets: ['naima_phare'] }),
      N('b5', 3, 'Blanche Aubertin vous avait parlé de dimanche ?', '« Venez avec Mina, et une nappe. » C’est tout. J’ai demandé combien nous serions. Elle a dit : « Tout le monde. » [Un temps.] J’ai regardé ma nappe. Elle est pour six.', -5)
    ],
    presents: [
      Pr('A05', 1, 'À la ferme ? [Elle coupe le haut-parleur.] … Qui d’autre a vu cette maquette ?', { mood: 15, sets: ['naima_genee'] }),
      Pr('A08', 1, 'Elle vous a tout raconté ? Même… [Elle s’arrête.] C’est une enfant très observatrice. C’est très fatigant, vous savez.', { mood: 5 }),
      Pr('B10', 2, 'C’est ma feuille. Oui. J’ai laissé ma fille de sept ans toute seule, pour tenir la main d’un monsieur de quatre-vingt-onze ans. Dites-moi ce que vous auriez fait. Non, vraiment. Dites-le-moi.', { contradiction: true, requiresAsked: 'b1', sets: ['naima_ferme'], mood: 5 }),
      Pr('B02', 2, 'Vingt minutes. [Elle ne dit plus rien. On entend l’essuie-glace.] J’habite en face.', { sets: ['naima_vingt'], mood: 10 })
    ],
    tooEarly: '« Je ne peux pas vous répondre, je conduis. » [La voiture est arrêtée.]',
    default: '« Tirez la langue. … Pardon, c’est l’habitude. Non, je ne sais pas. »'
  },
  ernest: {
    mood: 40, intro: 'Ernest Perrodin est chez Josiane. On entend des tasses. Derrière lui, contre le mur, il y a une porte toute seule, avec un 7 en laiton.',
    nodes: [
      N('e1', 1, 'Où étiez-vous, vendredi soir ?', 'Couché. Mes rhumatismes. Ils se couchent tôt.'),
      N('e2', 1, 'Vous en vouliez à Blanche Aubertin ?', 'À Blanche ? C’est la seule qui ne m’a pas démoli.', -5),
      N('e3', 1, 'C’est vous qui avez fait son escabeau ?', 'En 1998. En frêne. J’ai rainuré les pieds un par un, pour qu’il ne glisse pas. Mes escabeaux ne glissent pas. Vous pouvez écrire cela dans votre dossier.', 0, { sets: ['ernest_escabeau'] }),
      N('e4', 2, 'Que regardiez-vous, dans la vitrine ?', 'Ma cuisine. Elle avait laissé la lampe allumée. À cette heure-là, au 7, c’était toujours allumé. C’est moi qui faisais la vaisselle.', -15, { requires: { flags: ['ernest_vitrine'] }, sets: ['ernest_cuisine'] }),
      N('e5', 3, 'Votre maison faisait 96 mètres carrés.', 'On m’en a payé soixante-dix-huit. … Je n’ai pas vérifié. Vérifié quoi ? C’était chez moi. On ne se promène pas chez soi avec un mètre.', 5, { requires: { flags: ['z:plancher'] }, sets: ['ernest_metres'] })
    ],
    presents: [
      Pr('A09', 1, 'Du 43, oui. Comme la moitié des hommes de ce pays, et deux ou trois femmes que je ne nommerai pas.', { mood: 5 }),
      Pr('A12', 1, 'Josiane parle trop. [On entend Josiane répondre quelque chose.] D’accord. J’étais devant la vitrine, de dix heures huit à dix heures vingt. J’ai touché ma casquette, et je suis parti. Elle ne m’a pas vu. Elle montait.', { contradiction: true, requiresAsked: 'e1', sets: ['ernest_vitrine'], mood: 5 }),
      Pr('B06', 2, 'Elle a fait l’escalier. Vous avez vu ? Elle a compté les marches. [Il compte aussi, tout bas. Il arrive au même nombre.]', { sets: ['ernest_escalier'], mood: -10 }),
      Pr('B14', 2, 'Je vous l’avais dit : il ne glisse pas. Vingt-deux centimètres… Il a fallu tirer fort. Et la petite croyait que c’était sa sangle ? [Il se lève. On entend une chaise.] Où est-elle ?', { sets: ['ernest_tire'], mood: -5 }),
      Pr('C05', 3, '« Sans compter l’escalier, qui est une œuvre d’art. » [Il se mouche. Cela dure un certain temps.] Je peux garder le papier ?', { sets: ['ernest_oeuvre'], mood: -15 })
    ],
    tooEarly: '« Doucement. On ne rabote pas dans ce sens-là. »',
    default: '« Ce n’est pas du bois, ça. Je ne peux rien vous en dire. »'
  }
};

export const accusation = {
  intro: 'Samedi, 16 h 50. On entend le camion bien avant de le voir : il monte en première, avec ses chaînes. Devant l’atelier, il y a du monde. Personne n’a rien organisé. Ils sont venus, ils se sont mis devant la porte, et ils ne bougent plus. La commandante Vauthier est au bout du fil. « Je vous écoute. Un seul nom. » Une seule accusation, présentée d’une seule voix par toute l’équipe.',
  questions: [
    { id: 'qui', text: 'Qui a fait tomber Blanche Aubertin ?', points: 30, choices: SUS, answer: 'aime' },
    { id: 'complice', text: 'Cette nuit-là, qui a aidé {qui}, même sans le vouloir ?', points: 15, choices: [['aucun', 'Personne : {qui} a agi seul'], ...SUS], answer: 'zelie' },
    { id: 'comment', text: 'Comment est-elle tombée ?', points: 10, choices: [['sangle', 'La sangle de l’escabeau a lâché'], ['malaise', 'Elle a eu un malaise'], ['bras', 'On l’a saisie par le bras, et l’escabeau a glissé'], ['coup', 'On l’a frappée avec la vieille presse']], answer: 'bras' },
    { id: 'ou', text: 'Où était {qui} à 22 h 52, à l’heure de la photo du soir ?', points: 10, choices: [['belvedere', 'Au belvédère, au-dessus du bourg'], ['mairie', 'À la mairie, devant l’ordinateur'], ['atelier', 'Dans l’atelier, à côté d’elle'], ['voiture', 'En voiture, devant la barrière'], ['cafe', 'Chez Josiane']], answer: 'atelier' },
    { id: 'quand', text: 'À quelle heure exacte est-elle tombée ?', points: 10, choices: [['t2230', '22 h 30'], ['t2241', '22 h 41'], ['t2245', '22 h 45'], ['t2252', '22 h 52'], ['t2300', '23 h 00']], answer: 't2241' },
    { id: 'pourquoi', text: 'Pourquoi ?', points: 10, choices: [['atelier', 'Pour récupérer l’atelier'], ['cimetiere', 'Pour cacher des visites au cimetière'], ['metres', 'Pour cacher un vol : des mètres carrés effacés sur six maisons'], ['maquette', 'Pour vendre la maquette à un musée'], ['enfant', 'Pour cacher qu’une enfant était seule']], answer: 'metres' },
    { id: 'mise', text: 'Comment a-t-on fabriqué l’alibi ?', points: 15, choices: [['horloge', 'On a avancé l’horloge de l’église'], ['photo', 'On a photographié la maquette, et changé une figurine de place'], ['neige', 'On a effacé les traces dans la cour'], ['appel', 'On a imité une voix au téléphone']], answer: 'photo' }
  ]
};

export const solution = {
  summary: 'Aimé Chastain, secrétaire de mairie, a fait tomber Blanche Aubertin le vendredi 21 janvier 2033, à 22 h 41, dans son atelier, en la tirant par le bras. Elle a vécu encore une vingtaine de minutes. Il n’a appelé personne. À 22 h 52, il a posé son appareil sur le belvédère de la maquette, et il a pris « La photo du soir » : son alibi. Il volait les habitants de la rue Basse. Elle le savait, et elle lui avait laissé jusqu’à dimanche pour le dire. Zélie Mercadier, l’apprentie, a rangé la pièce sans comprendre : elle croyait que la chute était de sa faute.',
  how: 'Blanche Aubertin est debout sur son escabeau de bois. Il la saisit par le bras gauche, d’en bas (B02). L’escabeau glisse de 22 centimètres (B14). Elle se retient au fil de la petite église, qui casse (A14), et sa tête frappe le billot de la presse (A02).',
  why: 'Aimé Chastain tapait les actes de la rue Basse avec des surfaces trop petites (B04), et Lambert Oudinot, qui ne voit presque plus, signait (B01). Les 91 m² manquants (C05), à 1 900 €, partaient chez Combe-Noire Études, une société au nom de sa mère (C04, C06) : 172 900 €. Dimanche, à 11 h, Blanche Aubertin devait rendre à chacun sa vraie surface.',
  when: '22 h 41. La petite horloge s’arrête à 22 h 45 (A14), mais elle suit la grande, qui avance de 4 minutes (A11). Le film de Mina se termine à la même minute : 21 h 30, plus 1 h 08, plus 3 minutes de pause (A08).',
  staging: 'À 22 h 52, il photographie la maquette depuis son belvédère, à 1 mètre 50 du clocher (B08, B13), avec son propre appareil (C02). À 22 h 55, il reprend sa figurine dans la petite cour et la pose sur ce même belvédère : elle laisse un rond à six côtés dans la neige (C08, C03). Il repart à 23 h 00 (A09), rend la clé à 23 h 09 (C10) et publie la photo à 23 h 12 (B13). À 23 h 15, Zélie Mercadier arrive. Elle échange les escabeaux et balaie le sol.',
  twist: 'Sur la table, tout était exact, sauf les bords : faute de place, Blanche Aubertin avait rapproché le belvédère. Aimé Chastain a photographié le bourg depuis le seul endroit où elle avait triché. Et le premier tiroir du meuble, celui qui fermait à clé, contenait une lettre pour Fulbert Josse. Depuis quarante ans, chaque soir à 22 h, deux églises se disaient bonsoir. Chacun croyait être le seul à savoir pourquoi.',
  chain: [
    'Ernest Perrodin a vu Blanche Aubertin sur un escabeau de bois, à 22 h 20 (A12). On l’a trouvée à côté d’un autre, en aluminium, sans un grain de poudre (A01, scène). La pièce a été rangée.',
    'La porte de la rue était au verrou (A01). Dans la cour, une personne en 43 arrive à 22 h 30 et repart à 23 h 00 ; une autre, en 38, arrive à 23 h 15 (A09).',
    'La petite église s’éteint à 22 h 45 à sa propre horloge, soit 22 h 41 (A14, A11). Le film de Mina le confirme (A08).',
    'Cinq doigts sur le bras gauche, et vingt minutes de vie après la chute (B02). La sangle neuve a tenu (B14). Ce n’est pas un accident.',
    'La photo du soir est impossible : l’église est éteinte, les lampadaires sont allumés, le 7 est debout, il ne neige pas (A07, A11, B07, A10, A09).',
    'Focale 50 mm, clocher de 16 mm sur l’image, clocher de 48 cm : la photo a été prise à 1 mètre 50, dans l’atelier (B13, B08, A13).',
    'Deux personnes chaussent du 43 : Ernest Perrodin et Aimé Chastain (A06). Le premier était au café, devant cinq témoins (C12).',
    'Dans la petite cour, il manque une figurine à six côtés, large de 16 mm (C08) : la n° 16, celle d’Aimé Chastain (C03). Le test ADN du sang trouvé sur le coq le confirme.',
    'Vendredi, sa mère a attendu sa lampe, au belvédère, et n’a rien vu (C01, C07). Derrière la barrière, la neige était lisse (C11).',
    'Il manque 91 m² aux six maisons (B04, C05). À 1 900 €, cela fait 172 900 € : la somme exacte des six virements (C04), sur le compte d’une société qu’Aimé Chastain signe pour sa mère (C06).'
  ],
  eliminations: [
    { suspect: 'ernest', pieces: ['C12', 'A12'], reason: 'Il chausse du 43, mais de 22 h 31 à minuit, il est au café, devant cinq témoins et trois tisanes.' },
    { suspect: 'lambert', pieces: ['B09', 'A09'], reason: 'Il est filmé dans la rue à 22 h 38 et à 22 h 44. Il chausse du 42, et la seule entrée passe par la cour, où il n’y a pas de 42.' },
    { suspect: 'genevieve', pieces: ['C11', 'C12'], reason: 'À 22 h 40 et à 22 h 46, elle est au cimetière. Et elle chausse du 38.' },
    { suspect: 'fulbert', pieces: ['B05'], reason: 'De 22 h 33 à 22 h 52, il danse avec une chaise, au téléphone fixe de la sacristie.' },
    { suspect: 'naima', pieces: ['B10', 'C11'], reason: 'De 21 h 05 à 23 h 25, elle est à la ferme des Essarts, à quinze minutes de route.' },
    { suspect: 'zelie', pieces: ['B11', 'A09', 'B14'], reason: 'Elle n’a pas tué : elle est entrée à 23 h 15, et sa sangle a tenu. Mais elle a échangé les escabeaux et balayé les traces. Elle est la complice, sans l’avoir voulu.' }
  ],
  redHerrings: [
    { what: 'L’escabeau en aluminium', resolution: 'Zélie Mercadier l’a couché là, à la place de celui en bois.' },
    { what: 'La sangle neuve', resolution: 'Elle a tenu. La chute n’est pas de la faute de Zélie.' },
    { what: 'La petite femme cassée', resolution: 'Un cadeau, tombé d’une poche. Le numéro zéro : avant tout le monde.' },
    { what: 'La porte et la colère d’Ernest', resolution: 'Il venait chaque soir regarder la lumière de sa cuisine.' },
    { what: 'Les signatures de Lambert', resolution: 'Il ne voyait plus les chiffres. On les lui lisait, faux.' },
    { what: 'La deuxième tasse de thé', resolution: 'Blanche Aubertin la sortait tous les soirs, pour Fulbert Josse. Elle n’a jamais servi.' },
    { what: 'Le mensonge de Naïma', resolution: 'Mina était seule, et Blanche Aubertin veillait sur elle, avec une lampe.' },
    { what: 'La maire au cimetière', resolution: 'Elle lisait le conseil municipal à son mari. Jusqu’au point trois.' }
  ],
  epilogue: [
    'Le camion s’est arrêté devant l’atelier. Le chauffeur a baissé sa vitre. Il a regardé les gens, et les gens l’ont regardé. Il s’appelle Cuenot, et sa grand-mère habitait au 1. Il a coupé le moteur, il est descendu, et il s’est mis avec les autres, devant la porte. Aimé Chastain est passé entre deux gendarmes. Il avait remis ses lunettes droites. En passant devant la vitrine, il a cherché sa fenêtre, comme tout le monde. Quelqu’un avait allumé la lampe.',
    'Dimanche, à 11 h, il y a eu du gâteau. Geneviève Tournier a lu la liste à voix haute, et elle est allée jusqu’au bout, bien après le point trois. La commune a remboursé les 91 mètres carrés. Lambert Oudinot a demandé qu’on lui relise le 7. Ernest Perrodin a pris Zélie par le bras, et il lui a montré les pieds de son escabeau, rainure par rainure, jusqu’à ce qu’elle le croie. Il lui construit un établi. Sa porte est posée, maintenant : c’est celle de l’atelier. À la résidence Les Tilleuls, on a proposé à Renée Chastain de revenir côté parking. Fulbert Josse a dit que ce n’était pas la peine. Tous les soirs, avec une lampe de poche, quelqu’un monte au belvédère et l’allume trois fois. Ils font cela à tour de rôle. Elle croit que c’est son fils. Ou bien elle fait semblant, elle aussi.',
    'La maquette n’a pas bougé. Zélie a recollé la petite femme. On voit encore un trait, au cou, si l’on s’approche beaucoup. Elle ne l’a pas mise dans l’atelier : elle l’a posée sur la place de l’Église, au milieu, à côté du numéro 1. Ce soir-là, à 22 h, la grande église a cligné deux fois. Dans la vitrine, la petite a répondu. Alors Fulbert Josse est descendu de son clocher, il a traversé la place, et il s’est arrêté devant la vitre, avec son manteau du dimanche. Il a regardé longtemps les deux figurines. Il comptait tout bas. Un, deux, trois. Un, deux, trois.'
  ]
};

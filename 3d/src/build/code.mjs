// Tire au sort le code d'accès d'un épisode 3D (forme MOT-1234). Même système que le jeu d'origine : même sel, même calcul.
//   node 3d/src/build/code.mjs <épisode>             tire un code, si l'épisode n'en a pas encore
//   node 3d/src/build/code.mjs <épisode> --nouveau   en tire un autre (l'ancien cessera de marcher)
// Seule l'empreinte est écrite dans le dépôt (episode.json). Le code en clair va dans 3d/access-codes.local.json, jamais versionné.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DIR3, ROOT, hashCode, normCode } from './lib3d.mjs';

const LOCAL = path.join(DIR3, 'access-codes.local.json');
// Des mots courts, sans accent, faciles à dicter au téléphone. Aucun rapport avec l'intrigue des épisodes.
const MOTS = `ABRICOT ACAJOU AGATE ALBATROS ALMANACH AMANDE AMBRE ANANAS ANEMONE ANGORA ARDOISE ARMOISE ARTICHAUT ASTRE AUBERGE AVOCETTE AZALEE AZUR BADIANE BALADE BAMBOU BANJO BASALTE BASILIC BEIGNET BERLINE BISCUIT BLEUET BOLERO BONSAI BOUCLIER BOUSSOLE BRIOCHE BROCANTE BRUYERE BUFFLE CABANON CACAO CACTUS CALYPSO CAMELIA CANARI CANNELLE CAPUCINE CARAMEL CARAFE CARAVELLE CARIBOU CASTOR CEDRE CERISE CHALOUPE CHARDON CHATAIGNE CIGOGNE CITRON CLAIRON COBALT COLIBRI COMETE COQUELICOT CORAIL CORNICHE CORSAIRE COSMOS CRISTAL CROCUS CUMIN CYCLONE CYPRES DAHLIA DAUPHIN DELTA DIAMANT DOMINO DRAGON DUVET EBENE ECUREUIL EDELWEISS EMERAUDE EPICEA ERABLE ESCALE ESTRAGON ETOILE FALAISE FANFARE FENOUIL FIGUIER FLAMANT FLANELLE FOUGERE FRAMBOISE FREGATE FUCHSIA GALAXIE GALET GAZELLE GENET GINGEMBRE GIRAFE GIROFLE GLYCINE GONDOLE GRANIT GRELOT GRENADE GRIOTTE GUITARE HAMAC HARPON HERISSON HERMINE HIBISCUS HIRONDELLE HORIZON HUBLOT IGUANE INDIGO IRIS JACINTHE JADE JASMIN JONQUILLE JUNGLE KAYAK KIWI KOALA LAGON LAMPION LAVANDE LEZARD LIBELLULE LICORNE LILAS LIMON LOTUS LOUTRE LUTIN MADRAS MAGNOLIA MALACHITE MANDARINE MANGUE MARACAS MARGUERITE MARMOTTE MARRON MELEZE MELODIE MERISE METEORE MIMOSA MIRABELLE MISTRAL MORILLE MOUETTE MUGUET MUSCADE MYOSOTIS MYRTILLE NACRE NAPPERON NARVAL NEFLE NENUPHAR NOISETTE NOUGAT OASIS OCARINA OCRE OLIVIER OPALE ORCHIDEE ORIGAN ORQUE OURAGAN PALMIER PANDA PAPAYE PAPRIKA PARASOL PASTEQUE PELICAN PENSEE PERVENCHE PHARE PISTACHE PIVOINE PLATANE POIVRE POLKA PONTON POTIRON PRALINE PRIMEVERE QUARTZ QUETSCHE RADEAU RAISIN RENARD RENONCULE RIZIERE ROMARIN ROSEAU RUBIS SABLIER SAFRAN SAPHIR SARDINE SATURNE SAUGE SAVANE SEQUOIA SESAME SIROCCO SOLEIL SORBET SUREAU TAMARIN TANGO TERRASSE THYM TILLEUL TOPAZE TORNADE TOUCAN TOURNESOL TREFLE TULIPE TURBAN TURQUOISE VANILLE VERVEINE VIOLETTE VOILIER VOLCAN WAGON YUCCA ZEBRE ZENITH ZEPHYR ZINNIA`.split(' ');

const slug = process.argv[2]; const file = slug && path.join(DIR3, 'episodes', slug, 'episode.json');
if (!slug || !fs.existsSync(file)) { console.error('Épisode introuvable. Usage : node 3d/src/build/code.mjs <épisode> [--nouveau]'); process.exit(1); }
const E = JSON.parse(fs.readFileSync(file, 'utf8')); const again = process.argv.includes('--nouveau');
if (E.accessHash && !again) { console.log(`« ${E.title} » a déjà un code. Ajoutez --nouveau pour le remplacer.`); process.exit(0); }
const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'access.json'), 'utf8')); const pris = JSON.stringify(A);
let code, hash; do { code = `${MOTS[crypto.randomInt(MOTS.length)]}-${String(crypto.randomInt(10000)).padStart(4, '0')}`; hash = hashCode(code); } while (pris.includes(hash) || /(\d)\1\1\1|1234|4321/.test(code));
E.accessHash = hash; fs.writeFileSync(file, JSON.stringify(E, null, 2) + '\n');
const L = fs.existsSync(LOCAL) ? JSON.parse(fs.readFileSync(LOCAL, 'utf8')) : {}; L[slug] = code; fs.writeFileSync(LOCAL, JSON.stringify(L, null, 2) + '\n', { mode: 0o600 });
console.log(`Empreinte écrite dans ${path.relative(ROOT, file)}. Le code (${normCode(code).length} signes) est dans ${path.relative(ROOT, LOCAL)}, hors du dépôt.`);

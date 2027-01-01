// À tour de rôle — les décors de l'épisode, pour l'application et pour l'atelier de prises de vue.
import { GENS } from './personnes.js';
import { tour } from './tour.js';
import { passage } from './passage.js';
import { chateau } from './chateau.js';
import { gardes } from './gardes.js';
import { roulotte } from './roulotte.js';
import './objets.js';
import * as LIEU from './mesures.js';
import * as P from './pieces.js';
const N = window.NS3D;
N.gens = GENS;
N.vireval = { ...LIEU, P }; // pour le studio photo
N.define('tour', tour);
N.define('passage', passage);
N.define('chateau', chateau); N.define('chateau-soiree', (p) => chateau({ ...p, double: true }));
N.define('gardes', gardes);
N.define('roulotte', roulotte);

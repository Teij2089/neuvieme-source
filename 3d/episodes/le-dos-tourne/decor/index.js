// Le dos tourné — les décors de l'épisode, pour l'application et pour l'atelier de prises de vue.
import { GENS } from './personnes.js';
import { couloir } from './couloir.js';
import { coffre } from './coffre.js';
import { regard } from './regard.js';
import { hall } from './hall.js';
import { comptoir } from './comptoir.js';
const N = window.NS3D;
N.gens = GENS;
N.define('couloir', couloir);
N.define('coffre', coffre);
N.define('regard', regard);
N.define('hall', hall);
N.define('comptoir', comptoir);

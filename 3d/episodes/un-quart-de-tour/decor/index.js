// Décors de « Un quart de tour ». Aucun texte d'enquête ici : ce fichier est public.
import { GENS } from './personnes.js';
import { coursive, film } from './coursive.js';
import { dessous } from './dessous.js';
import { plateforme } from './plateforme.js';
import { atelier } from './atelier.js'; import './objets.js'; import { refectoire } from './refectoire.js';
const N = window.NS3D; N.gens = GENS;
N.define('coursive', coursive); N.define('film', film); N.define('dessous', dessous); N.define('plateforme', plateforme); N.define('atelier-bord', atelier); N.define('refectoire', refectoire);

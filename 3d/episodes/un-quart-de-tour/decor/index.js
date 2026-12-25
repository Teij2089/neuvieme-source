// Décors de « Un quart de tour ». Aucun texte d'enquête ici : ce fichier est public.
import { GENS } from './personnes.js';
import { coursive, film } from './coursive.js';
import { dessous } from './dessous.js';
import { plateforme, modele } from './plateforme.js'; import * as A from './alcyon.js'; import * as P from './pieces.js';
import { atelier } from './atelier.js'; import './objets.js'; import { refectoire } from './refectoire.js';
const N = window.NS3D; N.gens = GENS; N.alcyon = { ...A, P, modele }; // pour le studio photo
N.define('coursive', coursive); N.define('film', film); N.define('dessous', dessous); N.define('plateforme', plateforme); N.define('atelier-bord', atelier); N.define('refectoire', refectoire);

// Décors de « Grandeur nature ». Aucun texte d'enquête ici : ce fichier est public.
import * as Ville from './ville.js';
import * as Atelier from './atelier.js';
import { dessous } from './dessous.js';
import { mairie } from './mairie.js';
import { GENS } from './personnes.js';
import './plateaux.js';
import './objets.js';
const N = window.NS3D; N.ville = Ville; N.atelier = Atelier; N.gens = GENS;
N.define('dessous', dessous); N.define('mairie', mairie);

// Bibliothèque 3D commune à tous les épisodes : window.NS3D
import * as THREE from 'three';
import * as BGU from 'three/addons/utils/BufferGeometryUtils.js';
import { Stage, solids } from './core.js';
import * as M from './mat.js';
import { Builder, softBox } from './builder.js';
import * as F from './figures.js';
import * as D from './desk.js';
import * as W from './viewer.js';
import { body } from './body.js';
import { call } from './call.js';
import { plan } from './plan.js';
import { shelf } from './shelf.js';

const sets = {}; const stage = new Stage();
window.NS3D = {
  THREE, BGU, stage, solids, Builder, softBox, ...M, ...F, ...D, ...W, body, call, plan, shelf, sets,
  // Décors d'un épisode : NS3D.define('atelier', (params) => monde)
  define(name, make) { sets[name] = make; }, has: (name) => !!sets[name],
  supported() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2')); } catch { return false; } }
};

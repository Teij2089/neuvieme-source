// Des codes d'accès pour rire : les tests et `npm start` construisent le jeu avec leurs empreintes, jamais avec les vraies.
import crypto from 'node:crypto';
import { normaliser } from '../src/acces.js';

export const CODE = 'TESTER-0001'; export const MAITRE = 'MAITRE-00000001';
export function codesEssai() { const salt = 'essai'; const iter = 1000; return { salt, iter, empreintes: [CODE, MAITRE].map((c) => crypto.pbkdf2Sync(normaliser(c), salt, iter, 32, 'sha256').toString('hex')) }; }

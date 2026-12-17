// Charge le Playwright préinstallé de la machine (navigateurs déjà présents), sinon celui du projet.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw;
try { pw = require('/usr/local/lib/node_modules_global/playwright'); } catch { pw = require('playwright'); }
export const { chromium } = pw;

// Playwright n'est pas dans les dépendances du projet : on prend celui de la machine (npm i -D playwright, sinon celui installé globalement).
import { createRequire } from 'node:module';
const p = createRequire(import.meta.url)('playwright');
export const { chromium, devices } = p;

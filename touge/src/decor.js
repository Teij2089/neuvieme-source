// Ce que tous les décors partagent.
import { melange } from './voiture.js';

// Un hasard toujours pareil pour un même texte : le décor d'un col est identique sur tous les téléphones.
export function hasard(texte) { let a = 7; for (const c of texte) a = (a * 31 + c.charCodeAt(0)) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// Une couleur dans un dégradé en plusieurs étapes, à la hauteur k (0 : en bas, 1 : en haut).
export const etape = (l, k) => { const z = Math.max(0, Math.min(0.9999, k)) * (l.length - 1); const i = Math.floor(z); return l.length < 2 ? l[0] : melange(l[i], l[i + 1], z - i); };

// Le code d'accès : la même barrière que pour les enquêtes du dépôt. Le jeu ne connaît que des empreintes (PBKDF2), jamais le code.
// C'est une barrière contre les curieux, pas un coffre-fort : la page est publique.
import { memoire } from './memoire.js';

const MAITRE = 'ns-access-v1'; // le registre des enquêtes : on le lit, on n'y écrit jamais. Leur code maître, déjà tapé sur ce téléphone, vaut ici aussi.
// Même normalisation que les enquêtes : majuscules, sans accents, sans espaces ni tirets.
export const normaliser = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');

let ouvert = false; // pour la visite en cours, si le téléphone ne garde rien en mémoire
export function debloque() {
  if (ouvert || memoire.lire('acces')) return true;
  try { return !!JSON.parse(localStorage.getItem(MAITRE))?.all; } catch { return false; }
}
// Vrai si c'est le code du jeu ou le code maître ; le téléphone s'en souvient.
export async function essayer(code, { salt, iter, empreintes } = __ACCES__) {
  const n = normaliser(code); if (n.length < 4) return false; const octets = (s) => new TextEncoder().encode(s);
  const cle = await crypto.subtle.importKey('raw', octets(n), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: octets(salt), iterations: iter, hash: 'SHA-256' }, cle, 256);
  if (!empreintes.includes([...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join(''))) return false;
  ouvert = true; memoire.ecrire('acces', 1); return true;
}

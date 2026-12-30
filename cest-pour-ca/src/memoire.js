// Mémoire du téléphone, et de lui seul : les prénoms et la partie en cours. Elle peut manquer (navigation privée) : le jeu marche quand même.
export function lire(cle) { try { return JSON.parse(localStorage.getItem('cestpourca-' + cle)); } catch { return null; } }
export function ecrire(cle, v) { try { if (v == null) localStorage.removeItem('cestpourca-' + cle); else localStorage.setItem('cestpourca-' + cle, JSON.stringify(v)); } catch { /* pas de mémoire */ } }

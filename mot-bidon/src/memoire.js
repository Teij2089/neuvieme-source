// Mémoire du téléphone. Elle peut manquer (navigation privée, réglages stricts) : le jeu marche quand même, sans se souvenir.
const sur = (stock) => ({
  lire(cle) { try { return JSON.parse(stock().getItem('motbidon-' + cle)); } catch { return null; } },
  ecrire(cle, v) { try { if (v == null) stock().removeItem('motbidon-' + cle); else stock().setItem('motbidon-' + cle, JSON.stringify(v)); } catch { /* pas de mémoire */ } }
});
export const memoire = sur(() => localStorage); // d'une visite à l'autre
export const onglet = sur(() => sessionStorage); // le temps de l'onglet : deux onglets peuvent jouer deux joueurs différents

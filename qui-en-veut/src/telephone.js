// L'écran qui reste allumé pendant la partie.
let verrou = null; let voulu = false;
async function verrouiller() { if (!voulu || document.hidden || (verrou && !verrou.released) || !navigator.wakeLock) return; try { verrou = await navigator.wakeLock.request('screen'); if (!voulu) verrou.release(); } catch { /* refusé : tant pis */ } }
export function garderAllume(oui) { voulu = oui; if (oui) verrouiller(); else { verrou?.release().catch(() => {}); verrou = null; } }
document.addEventListener('visibilitychange', verrouiller);

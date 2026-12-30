// Le son, la vibration et l'écran qui reste allumé.
let audio = null;
// À appeler pendant un tap : les téléphones n'autorisent le son qu'après un geste.
export function preparerSon() { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== 'running') audio.resume(); } catch { audio = null; } }

// L'alarme douce : trois notes rondes qui montent, comme un carillon.
export function carillon() {
  try { navigator.vibrate?.([180, 90, 180]); } catch { /* pas de vibreur */ }
  if (!audio) return;
  try {
    [523.25, 659.25, 783.99].forEach((frequence, i) => {
      const quand = audio.currentTime + 0.03 + i * 0.24; const note = audio.createOscillator(); const volume = audio.createGain(); note.type = 'sine'; note.frequency.value = frequence;
      volume.gain.setValueAtTime(0.0001, quand); volume.gain.exponentialRampToValueAtTime(0.35, quand + 0.03); volume.gain.exponentialRampToValueAtTime(0.0001, quand + 1.1);
      note.connect(volume).connect(audio.destination); note.start(quand); note.stop(quand + 1.2);
    });
  } catch { /* le son est un plus */ }
}

let verrou = null; let voulu = false;
async function verrouiller() { if (!voulu || document.hidden || (verrou && !verrou.released) || !navigator.wakeLock) return; try { verrou = await navigator.wakeLock.request('screen'); if (!voulu) verrou.release(); } catch { /* refusé : tant pis */ } }
export function garderAllume(oui) { voulu = oui; if (oui) verrouiller(); else { verrou?.release().catch(() => {}); verrou = null; } }
document.addEventListener('visibilitychange', verrouiller);

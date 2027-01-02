// Les bruits du tribunal, fabriqués sur place avec Web Audio : aucun fichier à charger.
// Un navigateur n'autorise le son qu'après un premier geste : `reveiller` est appelé à chaque toucher.
import { memoire } from './memoire.js';

let ctx = null; let souffle = null;
export const muet = () => !!memoire.lire('muet');
export const couperSon = (oui) => memoire.ecrire('muet', oui ? 1 : null);
export function reveiller() {
  const Contexte = window.AudioContext || window.webkitAudioContext; if (!Contexte) return;
  try { ctx ||= new Contexte(); if (ctx.state !== 'running') ctx.resume().catch(() => {}); } catch { ctx = null; /* pas de son : le jeu marche sans */ }
}
const pret = () => ctx && ctx.state === 'running' && !muet();
function bruit() {
  if (!souffle) { souffle = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const d = souffle.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ctx.createBufferSource(); s.buffer = souffle; return s;
}
const volume = (points) => { const g = ctx.createGain(); points.forEach(([t, v], i) => (i ? g.gain.exponentialRampToValueAtTime(Math.max(v, 0.0001), t) : g.gain.setValueAtTime(Math.max(v, 0.0001), t))); return g; };
// Un coup de marteau : un choc sec, puis le bois qui résonne.
function coup(t, force = 0.5) {
  const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(85, t + 0.12); o.connect(volume([[t, force], [t + 0.22, 0]])).connect(ctx.destination); o.start(t); o.stop(t + 0.25);
  const b = bruit(); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700; b.connect(f).connect(volume([[t, force * 0.7], [t + 0.05, 0]])).connect(ctx.destination); b.start(t); b.stop(t + 0.07);
}
// La salle qui murmure : un souffle filtré comme des voix, qui ondule puis s'éteint.
function rumeur(t, duree) {
  for (const [hz, pas] of [[420, 5.3], [760, 7.1], [1150, 3.7]]) {
    const b = bruit(); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = 3; const onde = ctx.createOscillator(); const prof = ctx.createGain(); onde.frequency.value = pas; prof.gain.value = hz * 0.22; onde.connect(prof).connect(f.frequency);
    b.connect(f).connect(volume([[t, 0], [t + 0.35, 0.11], [t + duree * 0.6, 0.07], [t + duree, 0]])).connect(ctx.destination); b.start(t); onde.start(t); b.stop(t + duree); onde.stop(t + duree);
  }
}
export function marteau() { if (!pret()) return; const t = ctx.currentTime + 0.02; coup(t); coup(t + 0.28); }
export function objection() { if (!pret()) return; const t = ctx.currentTime + 0.02; for (const i of [0, 0.19, 0.38]) coup(t + i, 0.55); rumeur(t + 0.3, 2.2); }

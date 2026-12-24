// La scène : un seul canevas plein écran, une seule carte graphique, un décor à la fois.
// On tourne autour (un doigt), on zoome (deux doigts), on touche un point pour s'en approcher. Jamais de déplacement libre.
// Rendu à la demande : rien n'est dessiné quand rien ne bouge ; la finesse s'adapte à la vitesse du téléphone.
import * as THREE from 'three';
import { environment, dropEnv, whenLoaded, loading } from './mat.js';

const V = THREE.Vector3; const D2R = Math.PI / 180; const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const now = () => performance.now();

// Ce que le regard ou le doigt peut toucher : les maillages visibles (parents compris), sans les fantômes ni, pour le regard, les vitres.
export function solids(root, glass) { const out = []; const walk = (o) => { if (!o.visible) return; if (o.isMesh && !o.userData.ghost && (glass || (o.name !== 'glass' && o.name !== 'ice'))) out.push(o); for (const c of o.children) walk(c); }; walk(root); return out; }

export class Stage {
  constructor() {
    this.ok = false; this.world = null; this.key = null; this.cache = new Map(); this.asleep = true; this.dirty = false; this.quality = 'auto'; this.ratio = 1; this.frames = []; this.hs = []; this.inset = { top: 0, bottom: 0, left: 0, right: 0 }; this.clip = null; this.still = false;
    this.rig = { yaw: 0, pitch: 20, dist: 3, t: new V(), vy: 0, vp: 0 }; this.lim = { yaw: null, pitch: [5, 80], dist: [1, 6], pan: null }; this.move = null; this.focusId = null; this.tweens = []; this.last = 0; this.count = 0; this.onHot = null; this.onPick = null; this.onIdle = null; this.onFrame = null; this.split = null; this.far = 0; this.back = null;
  }
  // ---------- Mise en route ----------
  mount(canvas, layer) {
    this.canvas = canvas; this.layer = layer;
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false });
      const R = this.renderer; R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false; R.setClearColor('#0a0908', 1); R.info.autoReset = true;
    } catch (e) { this.error = e; return false; }
    this.cam = new THREE.PerspectiveCamera(40, 1, 0.02, 80); this.ray = new THREE.Raycaster();
    this.maxRatio = Math.min(window.devicePixelRatio || 1, 2); this.ratio = this.maxRatio;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; dropEnv(); for (const w of this.cache.values()) if (w.env !== null) w.scene.environment = environment(this.renderer, w.env || 'warm'); this.invalidate(true); });
    window.addEventListener('resize', () => this.resize()); if (window.ResizeObserver) new ResizeObserver(() => this.resize()).observe(canvas);
    this.controls(); whenLoaded(() => this.invalidate()); this.resize(); this.ok = true;
    const loop = (t) => { requestAnimationFrame(loop); this.tick(t); }; requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') this.invalidate(); });
    return true;
  }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; if (!w || !h || (w === this.w && h === this.h && this.ratio === this.curRatio)) return;
    this.w = w; this.h = h; this.curRatio = this.ratio; this.renderer.setPixelRatio(this.ratio); this.renderer.setSize(w, h, false); this.refit(); this.invalidate();
  }
  // Le cadrage d'origine est recalculé quand la zone libre change (écran tourné, légende ouverte), en gardant le zoom choisi.
  refit() {
    this.fitView(); const v = this.cur; if (!v || !v.fit || v.dist || !this.fitD || this.back) return; const d = this.distFor(v.fit, this.fov); const k = d / this.fitD; if (Math.abs(k - 1) < 0.004) return;
    this.fitD = d; this.rig.dist *= k; if (!v.distR) this.lim.dist = this.lim.dist.map((x) => x * k); if (this.move) { this.move.from.dist *= k; this.move.to.dist *= k; }
  }
  setQuality(q) { this.quality = q; if (q === 'low') this.ratio = 1; else if (q === 'high') this.ratio = this.maxRatio; this.frames = []; this.resize(); this.invalidate(true); }
  invalidate(shadows) { this.dirty = true; if (shadows && this.renderer) this.renderer.shadowMap.needsUpdate = true; }
  // ---------- Décors ----------
  // « make » construit le décor au premier passage ; les derniers décors restent en mémoire.
  open(key, make, view) {
    if (!this.ok) return null; let w = this.cache.get(key);
    if (!w) { w = make(); w.key = key; this.cache.set(key, w); if (w.env !== null) { w.scene.environment = environment(this.renderer, w.env || 'warm'); w.scene.environmentIntensity = w.envI ?? 0.5; } this.trim(key); }
    else { this.cache.delete(key); this.cache.set(key, w); }
    const change = this.world !== w; if (change && this.world && this.world.leave) this.world.leave();
    this.world = w; this.key = key; this.asleep = false; this.hs = []; this.focusId = null; this.move = null; this.back = null; this.split = null; this.free = null; this.onDrag = null; this.onWheel = null; if (change) { this.tweens = []; if (w.enter) w.enter(); }
    this.renderer.toneMappingExposure = w.exposure || 1; this.renderer.setClearColor(w.bg || '#0a0908', 1);
    this.view(view || w.view, change ? 0 : 500); this.drawHot(); this.invalidate(true); return w;
  }
  // Rideau « maintenant / cette nuit-là » : un second décor, vu par la même caméra, à droite de la limite x (0 à 1).
  compare(key, make, x = 0.5) {
    let w = this.cache.get(key); if (!w) { w = make(); w.key = key; this.cache.set(key, w); if (w.env !== null) { w.scene.environment = environment(this.renderer, w.env || 'warm'); w.scene.environmentIntensity = w.envI ?? 0.5; } }
    this.split = { world: w, x }; this.trim(key); this.invalidate(true); return w;
  }
  trim(keep) { const max = 4; const ks = [...this.cache.keys()]; for (const k of ks) { if (this.cache.size <= max) break; if (k === keep || k === this.key || (this.split && this.split.world.key === k) || this.cache.get(k).keep) continue; this.drop(k); } }
  drop(k) { const w = this.cache.get(k); if (!w) return; this.cache.delete(k); if (w.dispose) w.dispose(); w.scene.traverse((o) => { if (o.isLight && o.dispose) o.dispose(); if (o.geometry) o.geometry.dispose(); if (o.material && o.userData.own) [].concat(o.material).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); }); }); }
  sleep() { this.asleep = true; this.hs = []; this.drawHot(); this.move = null; }
  wake() { if (!this.asleep) return; this.asleep = false; this.invalidate(true); }
  // Rendu dans un cadre de l'écran (visage pendant un appel, objet dans une fiche)
  setClip(r) { const o = this.clip; if (r && o && Math.abs(r.x - o.x) + Math.abs(r.y - o.y) + Math.abs(r.w - o.w) + Math.abs(r.h - o.h) < 0.5) return; if (!r && !o) return; this.clip = r; this.refit(); this.invalidate(); }
  setInset(i) { const n = { top: 0, bottom: 0, left: 0, right: 0, ...i }; const o = this.inset; if (Math.abs(n.top - o.top) + Math.abs(n.bottom - o.bottom) + Math.abs(n.left - o.left) + Math.abs(n.right - o.right) < 1) return; this.inset = n; this.refit(); this.invalidate(); }
  area() { const c = this.clip; if (c) return { x: c.x, y: c.y, w: c.w, h: c.h }; const i = this.inset; return { x: i.left, y: i.top, w: Math.max(40, this.w - i.left - i.right), h: Math.max(40, this.h - i.top - i.bottom) }; }
  // ---------- Caméra ----------
  // view : { target, yaw, pitch, fit:[largeur, hauteur] ou dist, fov, yawR, pitchR, zoomR, pan }
  fitView() {
    if (!this.cam || !this.w) return; const c = this.cam; const a = this.area(); const fov = this.fov || 40;
    if (this.clip) { c.aspect = a.w / a.h; c.fov = fov; c.clearViewOffset(); c.updateProjectionMatrix(); return; }
    // L'image est centrée dans la zone libre (entre les barres et la légende).
    const f = 2 * Math.atan(Math.tan((fov * D2R) / 2) * (this.h / a.h)) / D2R; c.fov = Math.min(140, f); c.aspect = this.w / this.h; const ox = this.w / 2 - (a.x + a.w / 2), oy = this.h / 2 - (a.y + a.h / 2);
    if (Math.abs(ox) + Math.abs(oy) > 0.5) c.setViewOffset(this.w, this.h, ox, oy, this.w, this.h); else c.clearViewOffset(); c.updateProjectionMatrix();
  }
  distFor(fit, fov) { const a = this.area(); const t = Math.tan((fov * D2R) / 2); return Math.max(fit[1] / (2 * t), fit[0] / (2 * t * (a.w / a.h))); }
  view(v, ms = 0) {
    if (!v) return; this.cur = v; this.fov = v.fov || 38; this.fitView(); const d = v.dist || this.distFor(v.fit || [2, 2], this.fov); this.fitD = d; this.back = null; const z = v.zoomR || [0.35, 1.25];
    this.lim = { yaw: v.yawR ? [v.yaw + v.yawR[0], v.yaw + v.yawR[1]] : null, pitch: v.pitchR || [4, 82], dist: v.distR || [d * z[0], d * z[1]], pan: v.pan || null, home: new V(...v.target), lock: !!v.lock };
    this.focusId = null; const to = { yaw: v.yaw || 0, pitch: v.pitch ?? 25, dist: d, t: new V(...v.target) };
    if (!ms) { Object.assign(this.rig, { yaw: to.yaw, pitch: to.pitch, dist: to.dist, vy: 0, vp: 0 }); this.rig.t.copy(to.t); this.move = null; this.invalidate(); return; }
    this.glide(to, ms);
  }
  glide(to, ms, done) {
    const r = this.rig; r.vy = r.vp = 0; let dy = to.yaw - r.yaw; dy = ((dy + 180) % 360 + 360) % 360 - 180; const from = { yaw: r.yaw, pitch: r.pitch, dist: r.dist, t: r.t.clone() };
    if (this.still) ms = Math.min(ms, 1); this.move = { from, to: { ...to, yaw: r.yaw + dy }, t0: now(), ms: Math.max(1, ms), done }; this.invalidate();
  }
  // S'approcher d'un point : on garde de quoi revenir.
  focus(a, ms = 750, done) {
    if (!this.back) this.back = { rig: { yaw: this.rig.yaw, pitch: this.rig.pitch, dist: this.rig.dist, t: this.rig.t.clone() }, lim: this.lim, fov: this.fov };
    const n = a.n ? new V(...a.n).normalize() : new V().setFromSphericalCoords(1, (90 - this.rig.pitch) * D2R, this.rig.yaw * D2R); const yaw = Math.atan2(n.x, n.z) / D2R, pitch = Math.asin(clamp(n.y, -1, 1)) / D2R; const d = a.fit ? this.distFor(a.fit, this.fov) : a.dist || 0.6;
    this.focusId = a.id || '*'; this.lim = { yaw: [yaw - (a.sway ?? 38), yaw + (a.sway ?? 38)], pitch: [Math.max(-20, pitch - 28), Math.min(88, pitch + 28)], dist: [d * 0.45, d * 1.5], pan: null, home: new V(...a.p) };
    this.glide({ yaw, pitch, dist: d, t: new V(...a.p) }, ms, done);
  }
  unfocus(ms = 650) { if (!this.back) return; const b = this.back; this.back = null; this.focusId = null; this.lim = b.lim; this.glide({ yaw: b.rig.yaw, pitch: b.rig.pitch, dist: b.rig.dist, t: b.rig.t }, ms); }
  apply() {
    const r = this.rig; const y = r.yaw * D2R, p = r.pitch * D2R; const c = this.cam; c.position.set(r.t.x + r.dist * Math.cos(p) * Math.sin(y), r.t.y + r.dist * Math.sin(p), r.t.z + r.dist * Math.cos(p) * Math.cos(y));
    if (this.free) this.free(c); else c.lookAt(r.t); c.near = clamp(r.dist * 0.04, 0.004, 0.2); c.far = Math.max(30, r.dist * 12); c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  // ---------- Commandes tactiles ----------
  controls() {
    const el = this.canvas; const P = new Map(); let moved = 0, t0 = 0, pinch = 0, mid = null; el.style.touchAction = 'none';
    const turn = (dx, dy) => { const r = this.rig; const k = 0.26 * clamp(r.dist / (this.lim.dist[1] || 1), 0.35, 1); const T = now(), n = clamp((T - (this.touched || 0)) / 16.7, 0.7, 8); r.yaw -= dx * k; r.pitch += dy * k * 0.8; r.vy = (-dx * k) / n; r.vp = (dy * k * 0.8) / n; this.limit(); this.touched = T; this.invalidate(); };
    this.turn = turn; const two = () => { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; moved = 99; };
    el.addEventListener('pointerdown', (e) => { this.dragged = 0; if (this.asleep || (this.lim.lock && !this.onDrag)) { P.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; t0 = now(); return; } try { el.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ } P.set(e.pointerId, [e.clientX, e.clientY]); this.held = true; this.move = null; this.rig.vy = this.rig.vp = 0; if (P.size === 1) { moved = 0; t0 = now(); if (this.onDrag) this.onDrag('start', e); } if (P.size === 2) two(); });
    // Un doigt posé sur un point, puis déplacé, fait tourner la scène comme partout ailleurs. Lampe à la main, il suffit de le garder là.
    const L = this.layer, H = new Map(); if (L) {
      const drop = (id) => { const h = H.get(id); if (h) clearTimeout(h.t); H.delete(id); return h; };
      const take = (id, h, e) => { if (!drop(id) || this.asleep || (this.lim.lock && !this.onDrag)) return; try { el.setPointerCapture(id); } catch { /* pointeur déjà relâché */ } P.set(id, [h.clientX, h.clientY]); this.held = true; this.move = null; this.rig.vy = this.rig.vp = 0; moved = 99; if (P.size === 1 && this.onDrag) this.onDrag('start', e); if (P.size === 2) two(); };
      L.addEventListener('pointerdown', (e) => { this.dragged = 0; if (!e.target.closest || !e.target.closest('.hs')) return; const id = e.pointerId, h = { clientX: e.clientX, clientY: e.clientY }; H.set(id, h); if (this.onDrag) h.t = setTimeout(() => take(id, h, h), 240); });
      L.addEventListener('pointermove', (e) => { const h = H.get(e.pointerId); if (h && Math.hypot(e.clientX - h.clientX, e.clientY - h.clientY) >= 9) take(e.pointerId, h, e); });
      for (const t of ['pointerup', 'pointercancel']) L.addEventListener(t, (e) => drop(e.pointerId));
    }
    el.addEventListener('pointermove', (e) => {
      const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (this.asleep) return;
      if (this.onDrag && P.size === 1) { this.onDrag('move', e, dx, dy); return; } if (this.lim.lock) return;
      if (P.size === 1) { if (moved > 5) turn(dx, dy); }
      else if (P.size === 2) { const [a, b] = [...P.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (pinch) this.zoomAt(pinch / Math.max(8, d), m[0], m[1]); pinch = d; if (mid) this.pan(m[0] - mid[0], m[1] - mid[1]); mid = m; }
    });
    // L'élan ne sert qu'au doigt qui s'envole : un doigt qui s'arrête arrête la scène.
    const up = (e) => { const had = P.delete(e.pointerId); if (!had) return; if (moved >= 9) this.dragged = now(); if (P.size < 2) { pinch = 0; mid = null; } this.held = P.size > 0; if (!this.held && now() - (this.touched || 0) > 70) this.rig.vy = this.rig.vp = 0; if (this.onDrag) this.onDrag('end', e); if (e.type === 'pointerup' && moved < 9 && now() - t0 < 500 && !this.asleep) this.tap(e.clientX, e.clientY); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { if (this.asleep) return; if (this.onWheel) { e.preventDefault(); this.onWheel(e.deltaY); return; } if (this.lim.lock) return; e.preventDefault(); this.move = null; this.zoomAt(Math.exp(clamp(e.deltaY, -120, 120) * 0.0016), e.clientX, e.clientY); }, { passive: false });
    el.addEventListener('dblclick', () => { if (!this.asleep && !this.lim.lock && !this.onDrag && this.cur && !this.back) this.view(this.cur, 500); });
  }
  key3(e) { const k = { ArrowLeft: [24, 0], ArrowRight: [-24, 0], ArrowUp: [0, 18], ArrowDown: [0, -18] }[e.key]; if (k) { this.turn(k[0], k[1]); return true; } if (e.key === '+' || e.key === '=') { this.zoom(0.85); return true; } if (e.key === '-') { this.zoom(1.18); return true; } return false; }
  limit() { const r = this.rig, l = this.lim; if (l.yaw) r.yaw = clamp(r.yaw, l.yaw[0], l.yaw[1]); r.pitch = clamp(r.pitch, l.pitch[0], l.pitch[1]); r.dist = clamp(r.dist, l.dist[0], l.dist[1]); }
  zoom(k) { this.rig.dist *= k; this.limit(); this.touched = now(); this.invalidate(); }
  // Le zoom vise l'endroit que montrent les doigts ; en reculant, on retrouve peu à peu le cadrage de départ.
  zoomAt(k, x, y) {
    const r = this.rig, l = this.lim, d0 = r.dist; this.zoom(k); if (!l.pan || r.dist === d0) return;
    if (r.dist < d0) { const a = this.area(), g = d0 / r.dist - 1; this.pan(-g * (x - a.x - a.w / 2), -g * (y - a.y - a.h / 2)); } else if (d0 < this.fitD) r.t.lerp(l.home, Math.min(1, (r.dist - d0) / (this.fitD - d0)));
  }
  pan(dx, dy) {
    const l = this.lim; if (!l.pan) return; const k = (this.rig.dist * 2 * Math.tan((this.fov * D2R) / 2)) / this.area().h; const right = new V().setFromMatrixColumn(this.cam.matrixWorld, 0), up = new V().setFromMatrixColumn(this.cam.matrixWorld, 1); const t = this.rig.t; t.addScaledVector(right, -dx * k).addScaledVector(up, dy * k);
    ['x', 'y', 'z'].forEach((ax, i) => { t[ax] = clamp(t[ax], l.home[ax] - l.pan[i], l.home[ax] + l.pan[i]); }); this.invalidate();
  }
  ndc(x, y) { const r = this.canvas.getBoundingClientRect(); const c = this.clip; return c ? new THREE.Vector2(((x - r.left - c.x) / c.w) * 2 - 1, -((y - r.top - c.y) / c.h) * 2 + 1) : new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); }
  cast(x, y, root) { this.apply(); this.ray.setFromCamera(this.ndc(x, y), this.cam); return this.ray.intersectObjects(solids(root || this.world.scene, true), false); }
  // Objet touché : premier parent qui porte un nom « pick »
  tap(x, y) {
    if (!this.world) return; this.touched = now(); const hits = this.cast(x, y); let id = null, hit = hits[0] || null;
    if (hit) { let o = hit.object; while (o && !o.userData.pick) o = o.parent; if (o) id = typeof o.userData.pick === 'function' ? o.userData.pick(hit) : o.userData.pick; }
    if (this.onPick && this.onPick(id, hit, x, y)) return;
    // Un point d'observation tout proche du doigt compte aussi.
    const h = this.closest(x, y); if (h && this.onHot) this.onHot(h.id);
  }
  // Deux points voisins se recouvrent un peu : c'est le plus proche du doigt qui répond.
  closest(x, y, ok) { const l = this.hs.filter((h) => h.on && !h.off && (!ok || ok(h))).map((h) => [h, Math.hypot(h.sx - x, h.sy - y)]).sort((a, b) => a[1] - b[1])[0]; return l && l[1] < 34 ? l[0] : null; }
  // ---------- Points d'observation et étiquettes ----------
  // hot : [{ id, p, n?, label, html?, cls?, title?, always?, near?, in? }]
  //   then : appartient au second décor du rideau ; near : ne se montre qu'à moins de « near » mètres ; in : se montre aussi quand on s'est approché du point « in ».
  setHot(list, cb) { this.hs = list.map((h) => ({ ...h, v: new V(...h.p), nn: h.n ? new V(...h.n).normalize() : null, on: false, occ: false })); this.onHot = cb || null; this.drawHot(); this.occlude = 0; this.invalidate(); }
  drawHot() {
    if (!this.layer) return; this.layer.innerHTML = this.hs.map((h, i) => `<button type="button" class="hs ${h.cls || ''}" data-h="${i}" data-id="${h.id}" style="visibility:hidden" aria-label="${String(h.title || h.label || h.id).replace(/"/g, '&quot;')}">${h.html || '<i></i>'}</button>`).join('');
    this.layer.querySelectorAll('.hs').forEach((b) => { const h = this.hs[+b.dataset.h]; h.el = b; b.onclick = (e) => { e.stopPropagation(); if (e.detail && this.dragged && now() - this.dragged < 400) return; const t = !h.html && (e.clientX || e.clientY) ? this.closest(e.clientX, e.clientY, (x) => !x.html) : null; if (this.onHot) this.onHot((t || h).id); }; });
  }
  place() {
    const v = new V(), d = new V(); const a = this.area(); let far = 0; const cam = this.cam.position;
    for (const h of this.hs) {
      if (!h.el) continue; v.copy(h.v).project(this.cam); let sx, sy; if (this.clip) { sx = this.clip.x + ((v.x + 1) / 2) * this.clip.w; sy = this.clip.y + ((1 - v.y) / 2) * this.clip.h; } else { sx = ((v.x + 1) / 2) * this.w; sy = ((1 - v.y) / 2) * this.h; }
      let on = v.z < 1 && sx > a.x + 4 && sx < a.x + a.w - 4 && sy > a.y + 4 && sy < a.y + a.h - 4; if (on && h.nn && !h.always) { d.copy(cam).sub(h.v).normalize(); on = d.dot(h.nn) > (h.cone ?? 0.08); } const sp = h.then && this.split; if (on && sp && sx < this.split.x * this.w) on = false;
      const mine = h.in && h.in === this.focusId; if (on && h.near && !mine && !h.off && h.v.distanceTo(cam) > h.near) { if (!this.focusId) far++; on = false; }
      h.sx = sx; h.sy = sy; const show = on && !h.off && (!this.focusId || mine || h.stay); h.vis = on; h.on = on && !h.occ; const s = h.el.style; s.visibility = show ? 'visible' : 'hidden'; if (show && h.cls === 'lb') { const m = (h.ew = h.ew || h.el.offsetWidth) / 2 + 4; sx = clamp(sx, a.x + m, Math.max(a.x + m, a.x + a.w - m)); } if (show) { s.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) translate(-50%,-50%)`; h.el.classList.toggle('occ', h.occ); }
    }
    this.far = far;
  }
  // Points cachés derrière un mur ou un meuble : vérifiés quand la caméra s'est posée, quelques-uns par image, pour ne jamais saccader.
  hide(T) {
    if (this.occlude && T > this.occlude) { this.occlude = 0; this.occQ = this.hs.filter((h) => h.el && h.vis && !h.always); }
    const q = this.occQ; if (!q || !q.length || !this.world) return; const cam = this.cam.position, d = new V();
    do { const h = q.shift(); const w = h.then && this.split ? this.split.world : this.world; d.copy(h.v).sub(cam); const L = d.length(); this.ray.set(cam, d.normalize()); this.ray.far = Math.max(0.01, L - (h.skin || Math.max(0.03, L * 0.03))); const hit = this.ray.intersectObjects(solids(w.scene), false).length > 0; this.ray.far = Infinity; if (h.occ !== hit) { h.occ = hit; h.on = h.vis && !hit; h.el.classList.toggle('occ', hit); } } while (q.length && now() - T < 6);
  }
  toScreen(p) { const v = new V(...p).project(this.cam); return [((v.x + 1) / 2) * this.w, ((1 - v.y) / 2) * this.h]; }
  // ---------- Animations ----------
  tween(ms, f, done) { const t = { t0: now(), ms: this.still ? 1 : Math.max(1, ms), f, done }; this.tweens.push(t); this.invalidate(); return t; }
  tick(t) {
    if (this.asleep || !this.world || this.lost || document.visibilityState === 'hidden') return; const T = now(); const r = this.rig; let busy = false;
    if (this.move) { const m = this.move; const k = ease(clamp((T - m.t0) / m.ms, 0, 1)); r.yaw = m.from.yaw + (m.to.yaw - m.from.yaw) * k; r.pitch = m.from.pitch + (m.to.pitch - m.from.pitch) * k; r.dist = m.from.dist + (m.to.dist - m.from.dist) * k; r.t.lerpVectors(m.from.t, m.to.t, k); busy = true; if (T - m.t0 >= m.ms) { this.move = null; if (m.done) m.done(); } }
    else if (!this.held && !this.still && Math.abs(r.vy) + Math.abs(r.vp) > 0.02 && T - (this.touched || 0) > 20) { const n = clamp((T - Math.max(this.tk || 0, this.touched || 0)) / 16.7, 0.2, 12), a = 0.91 ** n, b = 0.88 ** n; r.yaw += (r.vy * (1 - a)) / 0.09; r.pitch += (r.vp * (1 - b)) / 0.12; r.vy *= a; r.vp *= b; this.limit(); busy = true; }
    this.tk = T;
    if (this.tweens.length) { const live = []; for (const w of this.tweens) { const k = clamp((T - w.t0) / w.ms, 0, 1); w.f(ease(k), k); if (k < 1) live.push(w); else if (w.done) w.done(); } this.tweens = live.concat(this.tweens.filter((x) => x.t0 > T)); busy = true; }
    this.hide(T);
    // Ambiance (neige, feu, balancement) : 24 images par seconde, et plus rien après une minute sans toucher l'écran.
    const alive = this.world.update && !this.still && T - Math.max(this.touched || 0, this.woke || 0) < 60000; const amb = alive && T - this.last > 41;
    if (!this.dirty && !busy && !amb) { if (!this.idle && T - this.last > 180) { this.idle = true; if (this.onIdle) this.onIdle(); } return; }
    if (this.world.update && (amb || busy || this.dirty)) this.world.update(T / 1000, Math.min(0.1, (T - (this.lastAmb || T)) / 1000)); this.lastAmb = T; this.idle = false; if (busy || this.dirty) { this.occlude = T + 160; this.occQ = null; } this.render(T, busy); void t;
  }
  render(T = now(), busy = false) {
    this.dirty = false; this.apply(); const R = this.renderer; const c = this.clip; const sh = R.shadowMap.needsUpdate; let calls = 0, tris = 0;
    const draw = (w) => { if (w.before) w.before(this.cam, this); R.toneMappingExposure = w.exposure || 1; R.setClearColor(w.bg || '#0a0908', 1); if (sh) R.shadowMap.needsUpdate = true; R.render(w.scene, this.cam); calls += R.info.render.calls; tris += R.info.render.triangles; };
    if (c) { R.setScissorTest(true); R.setScissor(c.x, this.h - c.y - c.h, c.w, c.h); R.setViewport(c.x, this.h - c.y - c.h, c.w, c.h); } else { R.setScissorTest(false); R.setViewport(0, 0, this.w, this.h); }
    const a = now(); const s = c ? null : this.split;
    if (s) { const px = Math.round(clamp(s.x, 0, 1) * this.w); R.setScissorTest(true); if (px > 0) { R.setScissor(0, 0, px, this.h); draw(this.world); } if (px < this.w) { R.setScissor(px, 0, this.w - px, this.h); draw(s.world); } R.setScissorTest(false); } else draw(this.world);
    this.place(); this.count++; this.info = { calls, tris }; if (this.onFrame) this.onFrame(this); const cost = now() - a;
    if (busy && this.last && T - this.last < 400) this.adapt(T - this.last, cost); this.last = T;
  }
  // Finesse automatique : si les images tardent, on dessine un peu moins fin ; jamais au point d'être illisible.
  adapt(ms) {
    if (this.quality !== 'auto') return; const f = this.frames; f.push(ms); if (f.length < 14) return; const med = [...f].sort((x, y) => x - y)[7]; this.frames = []; const min = Math.min(1, this.maxRatio);
    if (med > 30 && this.ratio > min) { this.ratio = Math.max(min, this.ratio - 0.34); this.resize(); } else if (med > 70 && this.ratio > 0.7) { this.ratio = 0.7; this.resize(); }
  }
  // Fondu entre deux décors : l'image actuelle est copiée dans « cv », que la page efface doucement.
  copyTo(cv) { if (!this.world || !cv) return false; this.render(); cv.width = this.canvas.width; cv.height = this.canvas.height; cv.getContext('2d').drawImage(this.canvas, 0, 0); return true; }
  snapshot(type = 'image/webp', q = 0.8) { this.render(); return this.canvas.toDataURL(type, q); }
  stats() { return { ...(this.info || {}), ratio: this.ratio, frames: this.count, asleep: this.asleep, world: this.key, focus: this.focusId, far: this.far, split: this.split ? this.split.x : null, moving: !!this.move || this.tweens.length > 0, loading: loading.size, rig: { yaw: this.rig.yaw, pitch: this.rig.pitch, dist: this.rig.dist }, hot: this.hs.map((h) => ({ id: h.id, x: h.sx, y: h.sy, on: h.on, occ: h.occ })) }; }
}

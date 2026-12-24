  // ---------- Observer : toucher un point, s'en approcher, lire ce qu'on y voit ----------
  // Un point d'observation est ancré dans le décor : « at » est un nom d'ancrage (world.anchors) ou { p, n, dist }.
  const anchor3 = (w, h) => { const a = Array.isArray(h.at) ? { p: h.at } : h.at && typeof h.at === 'object' ? h.at : (w.anchors || {})[h.at || h.id]; if (!a) throw new Error('Point sans ancrage : ' + (h.at || h.id)); return a; };
  const show3 = (mode, html, title, wrap) => { UI3.next = { mode, wrap }; setView(html, title); };
  const back3 = (href, label) => `<a class="pil3" href="${href}">← ${esc(label)}</a>`;
  const setKey3 = (name, p) => 'set:' + name + (p ? JSON.stringify(p) : '');
  // Affiche les points et gère l'approche. o : { w, hot, found() → {id}, emit(h), title(h, vu), after() }
  function observe3(o) {
    const F = o.found(); UI3.obs = o;
    hot3(o.hot.map((h) => { const a = anchor3(o.w, h); const ok = !!F[h.id]; return { id: h.id, p: a.p, n: a.n, cone: a.cone, skin: a.skin, near: ok ? 0 : h.near || 0, in: h.in || null, then: h.then || false, off: o.off ? o.off(h) : false, cls: ok ? 'done' : '', title: ok ? strip(h.label) : strip(h.zone || 'Détail à observer') }; }), (id) => look3(id));
    S3.onFrame = far3; far3();
  }
  function look3(id) {
    const o = UI3.obs; const h = o && o.hot.find((x) => x.id === id); if (!h) return; const was = o.found()[id]; const at = location.hash; buzz([12]); openSheet3(wide3());
    const say = () => cap3(`<h2>${esc(h.label)}</h2><p>${h.text || ''}</p>${o.extra ? o.extra(h) : ''}`, { id, actions: h.item && item(h.item) ? '<a class="btn" href="#/items">Voir le scellé</a>' : '', onBack: () => { S3.unfocus(); if (o.after) o.after(); } });
    const run = () => { if (location.hash !== at) return; if (!was && !o.found()[id]) { o.emit(h); buzz([40]); } if (o.say) o.say(h, say); else say(); };
    if (!UI3.ok) { if (!was) o.emit(h); return; }
    cap3(null); if (o.before) o.before(h); const a = anchor3(o.w, h); S3.focus({ id, p: a.p, n: a.n, dist: a.dist, fit: a.fit, sway: a.sway }, 820); setTimeout(() => { if (S3.focusId === id) run(); }, S3.still ? 20 : 640);
  }
  function far3() { const e = $('#far3'); if (!e) return; const on = S3.far > 0 && !S3.focusId && !UI3.cap; if (e.hidden === on) e.hidden = !on; }
  const FAR3 = '<p class="hint3" id="far3" hidden>Certains détails ne se voient que de près : approchez-vous.</p>';
  // Même chose sans la 3D (ou au lecteur d'écran) : la liste des zones, sous des noms qui ne dévoilent rien.
  function zones3(hot, F) {
    const l = hot.filter((h) => !UI3.ok || !h.near || F[h.id]); if (!l.length) return '';
    return `<details class="zones3" ${UI3.ok ? '' : 'open'}><summary>${UI3.ok ? 'Observer depuis une liste' : 'Zones à examiner'}</summary>${l.map((h) => `<button type="button" class="btn" data-zn="${esc(h.id)}">${F[h.id] ? '✓ ' + esc(h.label) : esc(h.zone || 'Détail à observer')}</button>`).join('')}</details>`;
  }
  const bindZones3 = () => $$('[data-zn]').forEach((b) => b.onclick = () => { if (UI3.ok) openSheet3(wide3()); look3(b.dataset.zn); });
  const fwd3 = () => $$('[data-fwd]').forEach((b) => b.onclick = () => { const t = $('#' + b.dataset.fwd); if (t) t.click(); });

  // ---------- Scène de crime, fouille à la torche, perquisition minutée ----------
  views.scene = (id) => {
    const s = scene(id); if (!s || (s.act || 1) > G.act) return V0.scene(id); const p = place(s.place); const lk = p ? placeLock(p) : { locked: false }; if (lk.locked) return go('#/place/' + s.place);
    if (s.mode === 'cadrage') return cadrage3(s, p);
    const now = Date.now(); const W = G.windows[id] || []; const last = W[W.length - 1]; const open = !s.timed || (last && now <= last[1]); const F = G.finds[id] || {}; const found = s.hot.filter((h) => F[h.id]); const n = found.length; const ng = XD.search || {}; const mn = (x) => Math.round(x / 60);
    let head = ''; let dock = '';
    if (s.timed && !W.length) { head = `<div class="notmine"><p><b>Perquisition minutée.</b> ${esc(s.intro || '')} Dès que vous entrez, vous avez <b>${mn(s.timed)} minutes</b> réelles, pour toute l’équipe. Ensuite la porte se referme : ce qui n’a pas été vu ne pourra être revu qu’en négociant un retour.</p><button class="btn primary" id="srch">Entrer et lancer le chrono (${mn(s.timed)} min)</button></div>`; dock = `<p class="sub3"><b>${mn(s.timed)} minutes réelles</b>, pour toute l’équipe. Ensuite, la porte se referme.</p><button class="btn primary" data-fwd="srch">⏱ Entrer (${mn(s.timed)} min)</button>`; }
    else if (s.timed && open) head = `<div class="searchbar" role="timer"><b>Perquisition en cours</b> — temps restant <span data-until="${last[1]}"></span></div>`;
    else if (s.timed) { const cost = G.chrono ? `−${ng.min || 15} min au chrono` : `−${ng.pts || 5} pts`; head = `<div class="notmine"><p><b>La porte s’est refermée.</b> ${n}/${s.hot.length} constatation${s.hot.length > 1 ? 's' : ''}. ${esc(s.closed || '')}</p><button class="btn" id="nego">Négocier un retour (${mn(s.retimed || s.timed)} min, ${cost})</button></div>`; dock = `<p class="sub3"><b>La porte s’est refermée.</b> ${n}/${s.hot.length} relevé${n > 1 ? 's' : ''}.</p>${n < s.hot.length ? `<button class="btn" data-fwd="nego">Négocier un retour (${mn(s.retimed || s.timed)} min, ${cost})</button>` : ''}`; }
    const how = !open ? '' : !UI3.ok ? '<p class="small mut">Choisissez une zone à examiner.</p>' : s.dark ? '<p class="small mut">Il fait noir. Le faisceau suit votre doigt : gardez-le un instant sur ce qui brille.</p>' : '<p class="small mut">Un doigt pour tourner autour, deux doigts pour zoomer. Touchez un point pour vous en approcher.</p>';
    const list = n ? `<ul class="list">${found.map((h) => `<li class="item"><span class="grow"><b>${esc(h.label)}</b><span class="sub">${h.text}${h.item ? ` · scellé : <a href="#/items">${esc((item(h.item) || {}).name || h.item)}</a>` : ''} · relevé par ${esc(pname(F[h.id].a))}</span></span></li>`).join('')}</ul>` : '<p class="mut small">Rien de relevé pour l’instant.</p>';
    const body = `<h1>${esc(s.title)}</h1>${head}${how}<h2>Constatations (${n}${s.timed ? '/' + s.hot.length : ''})</h2>${list}${open ? zones3(s.hot, F) : ''}<p style="margin-top:1rem"><a class="btn ghost" href="#/place/${s.place}">← ${esc((p || {}).name || 'Lieu')}</a></p>`;
    const hud = `${back3('#/place/' + s.place, (p || {}).short || (p || {}).name || 'Lieu')}<span class="pil3">🔍 <b>${n}${s.timed ? '/' + s.hot.length : ''}</b> relevé${n > 1 ? 's' : ''}</span>${s.timed && open ? `<span class="pil3 hot" role="timer">⏱ <b data-until="${last[1]}"></b></span>` : ''}${s.dark && open ? '<button type="button" class="pil3" id="tilt3">📱 Incliner</button>' : ''}`;
    if (UI3.ok) show3('v3', sheet3(body, { id: 'scene-' + id, title: esc(s.title), sub: open ? (s.dark ? 'Promenez le faisceau du doigt' : 'Tournez autour, touchez un point') : 'Porte fermée', hud }) + (open ? FAR3 : `<div class="dock3">${dock}</div>`), s.title); else show3('vtext', body, s.title);
    const sb = $('#srch'); if (sb) sb.onclick = async () => { if (await needPower('chef')) emit('search', { sc: id }); };
    const nb = $('#nego'); if (nb) nb.onclick = async () => { if (await confirmDlg('Négocier un retour sur place avec l’avocat ?', 'Négocier')) emit('search', { sc: id }); };
    fwd3(); const obs = { hot: s.hot, found: () => G.finds[id] || {}, emit: (h) => { emit('find', { sc: id, h: h.id }); toast('Relevé : ' + strip(h.label)); } }; UI3.obs = obs; bindZones3();
    document.body.classList.toggle('ferme3', !open); if (!UI3.ok) return;
    const w = world3(setKey3(s.set, s.props), make3(s.set, s.props), { view: s.cam || null }); if (!w) return;
    if (!open) { S3.setHot([], null); UI3.sig = ''; S3.onDrag = null; if (S3.back) { cap3(null); S3.unfocus(); } return; }
    obs.w = w; if (s.dark) return torch3(s, w, obs); observe3(obs); S3.onPick = null;
  };

  // La torche : le faisceau suit le doigt, le regard suit un peu le faisceau. Un détail tenu dans la lumière est relevé.
  function torch3(s, w, obs) {
    const T = UI3.torch && UI3.torch.id === s.id ? UI3.torch : (UI3.torch = { id: s.id, x: (w.torch || [0.5, 0.52])[0], y: (w.torch || [0.5, 0.52])[1], c: null, t: 0 }); const V = N3.THREE.Vector3; const v = w.view; const F = () => G.finds[s.id] || {};
    obs.off = (h) => !F()[h.id]; obs.before = (h) => { w.aim.set(...anchor3(w, h).p); S3.onDrag = null; T.look = true; }; obs.after = () => { T.look = false; S3.onDrag = drag; }; observe3(obs);
    const at = (e) => { const a = S3.area(); T.x = Math.max(0.02, Math.min(0.98, (e.clientX - a.x) / a.w)); T.y = Math.max(0.02, Math.min(0.98, (e.clientY - a.y) / a.h)); T.used = true; S3.touched = performance.now(); S3.invalidate(); };
    const drag = (k, e) => { if (k !== 'end') at(e); }; if (!S3.focusId) S3.onDrag = drag;
    const beam = () => { const a = S3.area(); const hit = S3.cast(a.x + T.x * a.w, a.y + T.y * a.h)[0]; const d = hit ? hit.distance : 2.4; const dir = S3.ray.ray.direction; w.aim.copy(S3.cam.position).addScaledVector(dir, Math.min(3.4, d)); };
    // Le regard suit doucement le faisceau, au même rythme sur tous les téléphones : il tourne et glisse un peu de côté, pour que chaque recoin vienne sous la lampe.
    // Une fois arrivé, il s'arrête, et plus rien n'est redessiné.
    const K = w.look || { yaw: 30, pitch: 16, side: 0.5 }; let last = 0; const keep = (x, l) => (l ? Math.max(l[0], Math.min(l[1], x)) : x);
    S3.onFrame = () => {
      if (T.look || S3.focusId || S3.move) return; const r = S3.rig, l = S3.lim, n = performance.now(); const u = (T.x - 0.5) * 2; const yaw = keep(v.yaw - u * K.yaw, l.yaw), a = (yaw * Math.PI) / 180;
      const dy = yaw - r.yaw, dp = keep(v.pitch - (T.y - 0.5) * K.pitch, l.pitch) - r.pitch, dt = new V(l.home.x + Math.cos(a) * u * K.side, l.home.y, l.home.z - Math.sin(a) * u * K.side).sub(r.t);
      if (Math.abs(dy) + Math.abs(dp) + dt.length() * 40 > 0.12) { const k = S3.still ? 1 : 1 - Math.pow(0.925, Math.max(1, Math.min(6, (n - last) / 16.7))); r.yaw += dy * k; r.pitch += dp * k; r.t.addScaledVector(dt, k); S3.invalidate(); } last = n; beam();
    };
    if (!S3.focusId) { beam(); S3.invalidate(); }
    const check = () => {
      if (!T.used || UI3.mode !== 'v3' || T.look || S3.focusId || S3.asleep) return; const c = S3.cam.position; const dir = w.aim.clone().sub(c).normalize(); let best = null, ba = 0.13;
      for (const h of s.hot) { if (F()[h.id]) continue; const a = anchor3(w, h); const to = new V(...a.p).sub(c); const L = to.length(); const ang = to.normalize().angleTo(dir); if (ang < ba) { S3.ray.set(c, to); S3.ray.far = L - 0.05; const wall = S3.ray.intersectObjects(N3.solids(w.scene), false).length > 0; S3.ray.far = Infinity; if (!wall) { ba = ang; best = h; } } }
      const tag = $('#far3'); if (tag) { tag.hidden = !best; if (best) tag.textContent = 'Quelque chose, là… Gardez la lumière dessus.'; }
      if (!best) { T.c = null; return; } if (T.c !== best.id) { T.c = best.id; T.t = Date.now(); return; } if (Date.now() - T.t > 700) { T.c = null; if (tag) tag.hidden = true; look3(best.id); }
    };
    clearInterval(UI3.timer); UI3.timer = setInterval(check, 150); T.check = check;
    UI3.keys = (k) => { const d = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] }[k]; if (!d || S3.focusId) return false; T.used = true; T.x = Math.max(0.02, Math.min(0.98, T.x + d[0])); T.y = Math.max(0.02, Math.min(0.98, T.y + d[1])); S3.touched = performance.now(); S3.invalidate(); return true; };
    const tb = $('#tilt3'); if (tb) tb.onclick = async () => {
      try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission(); } catch { /* refusé */ }
      window.removeEventListener('deviceorientation', views.scene.to); views.scene.to = (ev) => { if (ev.gamma == null || UI3.mode !== 'v3' || S3.focusId || UI3.torch !== T) return; T.used = true; T.x = Math.max(0.02, Math.min(0.98, 0.5 + ev.gamma / 60)); T.y = Math.max(0.02, Math.min(0.98, 0.5 + (ev.beta - 45) / 60)); S3.touched = performance.now(); S3.invalidate(); };
      window.addEventListener('deviceorientation', views.scene.to); toast('Inclinez le téléphone pour déplacer le faisceau.');
    };
  }

  // ---------- Refaire une photo : retrouver l'endroit exact d'où elle a été prise ----------
  // Le décor donne la réponse : world.photo = { target, yaw, pitch, dist, fov, ratio } ; la donnée « frame » porte l'image et l'explication.
  function cadrage3(s, p) {
    const h = s.hot[0]; const F = G.finds[s.id] || {}; const ok = !!F[h.id]; const f = s.frame; const v = views.scene.cd && views.scene.cd.id === s.id ? views.scene.cd : (views.scene.cd = { id: s.id, mix: 0.45, open: false });
    const body = `<h1>${esc(s.title)}</h1><p>${s.intro ? esc(s.intro) : ''}</p><figure class="card">${f.img}<figcaption class="small mut">${esc(f.title)}</figcaption></figure>${ok ? `<div class="card"><p class="feedback ok">✓ Angle retrouvé par ${esc(pname(F[h.id].a))}.</p><p><b>${esc(h.label)}</b></p><p>${h.text}</p><p>${f.done}</p></div>` : `<p class="small mut">Tournez autour de la maquette et zoomez jusqu’à ce que la photo et le décor se superposent. L’aiguille « ressemblance » vous guide.</p>${UI3.ok ? '' : '<button type="button" class="btn primary" id="cad0">Chercher l’angle, image contre image</button>'}`}<p style="margin-top:1rem"><a class="btn ghost" href="#/place/${s.place}">← ${esc((p || {}).name || 'Lieu')}</a></p>`;
    if (!UI3.ok) { show3('vtext', body, s.title); const b = $('#cad0'); if (b) b.onclick = () => { emit('find', { sc: s.id, h: h.id }); toast('Relevé : ' + strip(h.label)); }; return; }
    const hud = `${back3('#/place/' + s.place, (p || {}).short || (p || {}).name || 'Lieu')}<span class="pil3">Ressemblance <b id="cadn">…</b></span>`;
    show3('v3', sheet3(body, { id: 'scene-' + s.id, title: esc(s.title), sub: ok ? 'Angle retrouvé' : 'Superposez la photo et le décor', hud }) + `<div class="frame3" id="cadf" aria-hidden="true"><div class="cadi" id="cadi">${f.img}</div></div><div class="dock3"><label class="mix3">Décor <input type="range" id="cadm" min="0" max="100" value="${Math.round(v.mix * 100)}" aria-label="Transparence de la photo"> Photo</label><div class="row"><button type="button" class="btn primary" id="cadgo">${ok ? '📷 Revenir à l’angle' : '📷 Déclencher'}</button></div></div>`, s.title);
    const w = world3(setKey3(s.set, s.props), make3(s.set, s.props), { view: s.cam || null }); if (!w) return; const P = w.photo; S3.setHot([], null); UI3.sig = ''; UI3.obs = null;
    // Le cadre 3:2 est posé au centre de la zone libre ; l'ouverture de la caméra suit la hauteur du cadre.
    const lay = () => { const a = S3.area(); const dock = $('.dock3'); const top = UI3.top || 0; const H = a.h - (dock ? dock.offsetHeight + 14 : 0); let fw = a.w - 24, fh = fw / P.ratio; if (fh > H - 16) { fh = H - 16; fw = fh * P.ratio; } const el = $('#cadf'); if (!el) return; const x = a.x + (a.w - fw) / 2, y = a.y + (a.h - fh) / 2; Object.assign(el.style, { left: x + 'px', top: y - top + 'px', width: fw + 'px', height: fh + 'px' }); const fov = (2 * Math.atan(Math.tan((P.fov * Math.PI) / 360) * (a.h / fh)) * 180) / Math.PI; if (Math.abs((S3.fov || 0) - fov) > 0.05) { S3.fov = fov; S3.fitView(); S3.invalidate(); } };
    const wrapA = (x) => (((x + 180) % 360) + 360) % 360 - 180; const err = () => { const r = S3.rig; return { y: Math.abs(wrapA(r.yaw - P.yaw)), p: Math.abs(r.pitch - P.pitch), d: Math.abs(Math.log(r.dist / P.dist)) }; };
    const sim = () => { const e = err(); return Math.max(3, Math.round(100 - Math.min(97, e.y * 0.62 + e.p * 0.95 + e.d * 46))); }; const near = () => { const e = err(); return e.y < 6.5 && e.p < 5 && e.d < 0.17; };
    S3.lim = { yaw: null, pitch: [Math.max(1, P.pitch - 12), 62], dist: [P.dist * 0.6, P.dist * 2.1], pan: null, home: new N3.THREE.Vector3(...P.target), lock: false }; if (S3.rig.t.distanceTo(S3.lim.home) > 0.001) { S3.rig.t.copy(S3.lim.home); if (ok) Object.assign(S3.rig, { yaw: P.yaw, pitch: P.pitch, dist: P.dist }); else Object.assign(S3.rig, { yaw: P.yaw - 128, pitch: 34, dist: P.dist * 1.55 }); S3.back = null; S3.invalidate(true); }
    const show = () => { const n = $('#cadn'); if (n) n.textContent = near() ? 'c’est là !' : sim() + ' %'; const g = $('#cadgo'); if (g && !ok) g.classList.toggle('glow3', near()); }; S3.onFrame = show; S3.onPick = () => true;
    const mix = () => { $('#cadi').style.opacity = v.mix; }; mix(); lay(); show(); $('#cadm').oninput = (e) => { v.mix = e.target.value / 100; mix(); };
    const snap = (done) => S3.glide({ yaw: P.yaw, pitch: P.pitch, dist: P.dist, t: new N3.THREE.Vector3(...P.target) }, 700, done);
    $('#cadgo').onclick = () => {
      if (ok) { snap(); return; } if (!near()) { const e = err(); toast(e.y > 40 ? 'Pas d’ici. Tournez encore autour de la ville.' : e.d >= 0.17 ? (S3.rig.dist > P.dist ? 'Presque : approchez-vous.' : 'Presque : reculez.') : e.p >= 5 ? (S3.rig.pitch > P.pitch ? 'Presque : baissez-vous.' : 'Presque : prenez de la hauteur.') : 'Presque. Tournez encore un peu.'); return; }
      snap(() => { buzz([30, 40, 80]); const fl = document.createElement('div'); fl.className = 'flash3'; document.body.appendChild(fl); setTimeout(() => fl.remove(), 600); emit('find', { sc: s.id, h: h.id }); v.mix = 0; cap3(`<h2>${esc(h.label)}</h2><p>${h.text}</p><p>${f.done}</p>`, { id: 'cadrage', back: 'Comparer les deux images', onBack: () => { S3.unfocus(); } }); });
    };
    UI3.relay = lay;
  }

  // ---------- « Maintenant / cette nuit-là » : un rideau sépare les deux moments, vus du même endroit ----------
  views.ar = (id) => {
    const A = arOf(id); if (!A || (A.act || 1) > G.act) return go('#/hub'); const F = G.arSeen[id] || {}; const seen = A.hot.filter((h) => F[h.id]); const v = views.ar.v && views.ar.v.id === id ? views.ar.v : (views.ar.v = { id, x: 0.42, cam: false });
    const body = `<h1>${esc(A.title)}</h1><p class="small mut">${A.intro}</p><p class="small mut">${UI3.ok ? 'À gauche du rideau : maintenant. À droite : la nuit du crime. Déplacez le rideau, tournez autour, touchez les points.' : 'Choisissez un détail de la nuit du crime.'} ${seen.length}/${A.hot.length} détails relevés.</p>${seen.length ? `<ul class="list">${seen.map((h) => `<li class="item"><span class="grow"><b>${esc(h.label)}</b><span class="sub">${h.text} · vu par ${esc(pname(F[h.id].a))}</span></span></li>`).join('')}</ul>` : ''}${zones3(A.hot, F)}<a class="btn ghost" href="#/hub" style="margin-top:1rem">← Bureau</a>`;
    const obs = { hot: A.hot.map((h) => ({ ...h, then: true })), found: () => G.arSeen[id] || {}, emit: (h) => { emit('arfind', { ar: id, h: h.id }); toast('Relevé : ' + strip(h.label)); } }; UI3.obs = obs;
    if (!UI3.ok) { show3('vtext', body, A.title); bindZones3(); return; }
    show3('v3', sheet3(body, { id: 'ar-' + id, title: esc(A.title), sub: `${seen.length}/${A.hot.length} détails de cette nuit-là`, hud: `${back3('#/hub', 'Bureau')}<span class="pil3">🕰 ${esc(A.at || '')}</span><button type="button" class="pil3" id="arc3">${v.cam ? 'Couper la caméra' : '📷 Dans ma pièce'}</button>` }) + `<video class="vid3" id="arv3" playsinline muted autoplay ${v.cam ? '' : 'hidden'}></video><div class="barre3" id="arb3" aria-hidden="true"></div><div class="cur3"><div class="lab"><span>Maintenant</span><span>${esc(A.atShort || 'La nuit du crime')}</span></div><input type="range" id="arx3" min="0" max="100" value="${Math.round(v.x * 100)}" aria-label="Rideau entre maintenant et la nuit du crime"></div>${FAR3}`, A.title);
    bindZones3(); const w = world3(setKey3(A.set, { when: 'jour' }), make3(A.set, { when: 'jour' }), { view: A.cam || null }); if (!w) return; let w2; try { w2 = S3.compare(setKey3(A.set, { when: 'nuit' }), make3(A.set, { when: 'nuit' }), v.x); } catch (e) { return fail3(e); }
    obs.w = { anchors: { ...(w.anchors || {}), ...(w2.anchors || {}) } }; observe3(obs); S3.onPick = null;
    const put = () => { const a = S3.area(); const px = a.x + v.x * a.w; if (S3.split) S3.split.x = px / S3.w; $('#arb3').style.left = px + 'px'; $('#arv3').style.clipPath = `inset(0 calc(100% - ${px}px) 0 0)`; S3.touched = performance.now(); S3.invalidate(true); }; put(); $('#arx3').oninput = (e) => { v.x = e.target.value / 100; put(); }; UI3.relay = put;
    if (v.cam && AR.stream) $('#arv3').srcObject = AR.stream;
    $('#arc3').onclick = async () => {
      if (v.cam) { arStop(); v.cam = false; return refresh(); }
      try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission().catch(() => {}); AR.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); v.cam = true; refresh(); } catch { toast('Caméra indisponible : tournez autour de la scène avec le doigt.'); }
      let a0 = null; AR.ori = (ev) => { if (ev.alpha == null || S3.focusId || S3.move) return; if (!a0) a0 = { a: ev.alpha, b: ev.beta, y: S3.rig.yaw, p: S3.rig.pitch }; let d = ev.alpha - a0.a; if (d > 180) d -= 360; if (d < -180) d += 360; S3.rig.yaw = a0.y + d; S3.rig.pitch = a0.p + (ev.beta - a0.b) * -0.6; S3.limit(); S3.touched = performance.now(); S3.invalidate(); }; window.addEventListener('deviceorientation', AR.ori);
    };
  };

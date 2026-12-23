  /* ======================================================================
     Extensions de l'épisode 5 (pilotées par les données, utilisables par tous les épisodes) :
     test ADN express, réalité augmentée, plan du bâtiment en 3D, appel du commissariat,
     reconstitution avec les téléphones, suspect qui craque en direct, fouille à la lampe torche
     (scènes « dark », dans views.scene). Une donnée absente désactive la fonction.
     ====================================================================== */
  const dnaData = () => X('dna')[0] || null;
  const arOf = (id) => X('ar').find((a) => a.id === id);
  const planData = () => X('plan3d')[0] || null;
  const chiefOf = (id) => X('chief').find((c) => c.id === id);
  const crackOf = (id) => X('crack').find((c) => c.id === id);
  // Reconstitution avec les téléphones : données propres, sinon tirée de la reconstitution jouée ou de la frise.
  function walkData() {
    const w = X('walk')[0]; if (w) return w;
    const R = recoData(); if (!R || !R.travel) return null;
    const toM = (s) => { const [h, m] = s.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
    const goal = R.cast.filter((c) => !R.goal || R.goal.includes(c.id));
    const starts = {}; for (const c of goal) { const sl = R.slots.find((s) => ((R.cells[c.id] || {})[s] || {}).truth); if (sl) starts[c.id] = R.cells[c.id][sl].truth; }
    const cast = goal.filter((c) => starts[c.id]);
    const tests = cast.map((c) => ({ id: 't_' + c.id, c: c.id, title: `Le parcours de ${c.name} tient-il ?`, need: R.slots.filter((s) => ((R.cells[c.id] || {})[s] || {}).truth).map((s) => ({ at: s, place: R.cells[c.id][s].truth })) }));
    return { id: 'auto', act: R.act, title: 'Reconstitution avec les téléphones', intro: R.intro, cast, places: R.places.map((p) => ({ id: p.id, name: p.name })), travel: R.travel, start: R.slots[0], end: R.slots[R.slots.length - 1], scale: 3, starts, tests, auto: true, toM };
  }
  const hm2m = (s) => { const [h, m] = String(s).split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
  const m2hm = (m) => { const t = Math.round(m); return `${String(Math.floor(t / 60) % 24).padStart(2, '0')} h ${String(((t % 60) + 60) % 60).padStart(2, '0')}`; };
  function travelMin(W, a, b) { if (a === b) return 0; const t = W.travel || {}; return (t[a] || {})[b] ?? (t[b] || {})[a] ?? null; }

  function fiveInit(g) { Object.assign(g, { dna: null, arSeen: {}, chiefAns: {}, chiefGain: 0, walk: null, wcast: {}, crack: {}, planHits: {} }); sixInit(g); }
  function foldFive(g, e, name, feed) {
    const d = e.d || {};
    switch (e.k) {
      case 'dna': {
        const Dn = dnaData(); if (!Dn || g.dna || (Dn.act || 1) > g.act) return true;
        if (Dn.item && !g.items[Dn.item]) return true;
        const c = Dn.candidates.find((x) => x.id === d.s); if (!c) return true;
        const ready = e.t + Dn.delay * 60000; g.dna = { s: d.s, a: e.a, t: e.t, ready };
        (c.sets || []).forEach((f) => { if (g.tflags[f] == null || g.tflags[f] > ready) g.tflags[f] = ready; });
        if (Dn.cost && g.chrono) g.costs.push({ t: e.t, min: Dn.cost, why: Dn.title });
        feed(e, `${name(e.a)} a lancé l’unique test ADN express : ${c.name}. Résultat dans ${Dn.delay} min.`, 'lab');
        return true;
      }
      case 'arfind': {
        const A = arOf(d.ar); const h = A && A.hot.find((x) => x.id === d.h); if (!h || (A.act || 1) > g.act) return true;
        const S = g.arSeen[d.ar] = g.arSeen[d.ar] || {}; if (S[d.h]) return true;
        S[d.h] = { a: e.a, t: e.t }; (h.sets || []).forEach((f) => setFlag(g, f, e.t)); if (h.item) addItem(g, h.item, e);
        feed(e, `${name(e.a)} a repéré en réalité augmentée : ${h.label}.`, 'find');
        return true;
      }
      case 'plan': {
        const P = planData(); if (!P) return true;
        const f = (P.finds || []).find((x) => x.id === d.f); if (!f || g.planHits[f.id]) return true;
        g.planHits[f.id] = { a: e.a, t: e.t }; (f.sets || []).forEach((x) => setFlag(g, x, e.t));
        feed(e, `${name(e.a)} a établi sur le plan 3D : ${f.label}.`, 'find');
        return true;
      }
      case 'report': {
        const C = chiefOf(d.c); if (!C || (C.act || 1) > g.act) return true;
        const q = C.questions[d.q]; const o = q && q.opts[d.o]; if (!o) return true;
        const A = g.chiefAns[d.c] = g.chiefAns[d.c] || {}; if (A[d.q]) return true;
        if (d.q > 0 && !A[d.q - 1]) return true; // une question après l'autre
        A[d.q] = { o: d.o, a: e.a, t: e.t, ok: !!o.ok };
        (o.sets || []).forEach((f) => setFlag(g, f, e.t));
        if (o.min) { if (g.chrono) g.costs.push({ t: e.t, min: o.min, why: `${C.title} : ${o.min > 0 ? 'temps perdu' : 'délai accordé'}` }); }
        if (o.pts > 0) g.penaltyPts += o.pts;
        if (o.gain) g.chiefGain += o.gain;
        feed(e, `${name(e.a)} a répondu au commissariat (${C.title}) : « ${strip(o.t).slice(0, 80)} ».`, o.ok ? 'solve' : 'info');
        return true;
      }
      case 'wcast': { const W = walkData(); if (!W || !W.cast.some((c) => c.id === d.c)) return true; if (d.p) g.wcast[d.c] = String(d.p); else delete g.wcast[d.c]; return true; }
      case 'wstart': {
        const W = walkData(); if (!W || (W.act || 1) > g.act) return true;
        const pos = {}; for (const c of W.cast) pos[c.id] = [{ dep: hm2m(W.start), arr: hm2m(W.start), from: W.starts[c.id], to: W.starts[c.id] }];
        g.walk = { t0: e.t, a: e.a, pos, runs: (g.walk ? g.walk.runs : 0) + 1, best: g.walk ? g.walk.best : {} };
        feed(e, `${name(e.a)} a lancé la reconstitution avec les téléphones.`, 'info');
        return true;
      }
      case 'wmove': {
        const W = walkData(); const s = g.walk; if (!W || !s || !s.pos[d.c] || !W.places.some((p) => p.id === d.to)) return true;
        const m = hm2m(W.start) + (e.t - s.t0) / ((W.scale || 3) * 1000); if (m > hm2m(W.end) + 0.01) return true;
        const L2 = s.pos[d.c]; const last = L2[L2.length - 1]; if (m < last.arr) return true; // encore en route
        const need = travelMin(W, last.to, d.to); if (need == null) return true;
        L2.push({ dep: m, arr: m + need, from: last.to, to: d.to });
        return true;
      }
      case 'wend': {
        // Fin de la scène : les positions sont figées, on juge chaque test (même message venu de plusieurs téléphones : sans effet).
        const W = walkData(); const s = g.walk; if (!W || !s || s.ended) return true;
        if (e.t < s.t0 + (hm2m(W.end) - hm2m(W.start)) * (W.scale || 3) * 1000) return true;
        s.ended = true;
        for (const T of W.tests) if (walkPass(W, s, T)) { s.best[T.id] = 1; (T.sets || []).forEach((f) => setFlag(g, f, e.t)); }
        feed(e, `Reconstitution avec les téléphones terminée : ${W.tests.filter((T) => walkPass(W, s, T)).length}/${W.tests.length} parcours tenus.`, 'info');
        return true;
      }
      case 'crack': {
        const K = crackOf(d.k); if (!K || (K.act || 1) > g.act) return true;
        const s = g.crack[d.k] = g.crack[d.k] || { step: 0, miss: 0, done: false, log: [] };
        if (s.done || d.st !== s.step) return true;
        const st = K.steps[s.step]; const ms = +d.ms || 0;
        const timing = ms < st.pre * 1000 ? 'early' : ms > (st.pre + st.window) * 1000 ? 'late' : 'ok';
        const right = [].concat(st.proof).includes(d.p) && proofOk(g, d.p, e.t);
        if (right && timing === 'ok') {
          s.log.push({ st: s.step, ok: true, by: e.a, p: d.p }); s.step++;
          if (s.step >= K.steps.length) { s.done = true; (K.sets || []).forEach((f) => setFlag(g, f, e.t)); feed(e, `${name(e.a)} a fait craquer ${spNameG(K.suspect)} en direct : aveu enregistré.`, 'solve'); }
        } else { s.miss++; s.log.push({ st: s.step, ok: false, by: e.a, p: d.p, timing: right ? timing : 'wrong' }); if (K.missPts && !g.chrono) g.penaltyPts += K.missPts; if (K.missMin && g.chrono) g.costs.push({ t: e.t, min: K.missMin, why: K.title }); }
        return true;
      }
      default: return foldSix(g, e, name, feed);
    }
  }
  const spNameG = (id) => (suspect(id) || {}).name || id;
  // Une preuve est présentable si l'équipe l'a : pièce d'un acte ouvert, scellé, ou fait établi.
  function proofOk(g, p, t = Date.now()) {
    if (/^[ABC]\d{2}$/.test(p)) return ({ A: 1, B: 2, C: 3 })[p[0]] <= g.act;
    if (g.items[p]) return true;
    return hasFlag(g, p, t);
  }
  // Position d'un personnage à la minute m (dans un lieu, ou en route).
  function walkAt(L2, m) { let cur = null; for (const x of L2) { if (x.dep > m) break; cur = x; } if (!cur) return null; return m >= cur.arr ? { place: cur.to } : { place: null, from: cur.from, to: cur.to }; }
  function walkPass(W, s, T) { const L2 = s.pos[T.c]; return T.need.every((n) => { const p = walkAt(L2, hm2m(n.at)); return p && p.place === n.place; }); }

  // ---------- Test ADN express ----------
  views.dna = () => {
    const Dn = dnaData(); if (!Dn || (Dn.act || 1) > G.act) return go('#/hub');
    const now = Date.now(); const S = G.dna; const has = !Dn.item || G.items[Dn.item];
    const c = S && Dn.candidates.find((x) => x.id === S.s); const done = S && S.ready <= now;
    setView(`<h1>🧬 ${esc(Dn.title)}</h1><div class="card"><p>${Dn.intro}</p><p class="small mut">Un seul test pour toute la partie, pour toute l’équipe. Résultat en ${Dn.delay} minutes réelles${Dn.cost && G.chrono ? `, et ${Dn.cost} minutes de chrono` : ''}.</p></div>
      ${!has ? `<div class="notmine"><p>${esc(Dn.missing || 'Il faut d’abord un prélèvement.')}</p></div>` : S ? `<div class="card dna-res"><h2>Profil comparé : ${esc(c.name)}</h2>${done ? `<div class="labres"><b>Résultat</b><p>${c.result}</p></div><p class="small mut">Test lancé par ${esc(pname(S.a))}.</p>` : `<p class="pill warn">🧬 Analyse en cours — résultat dans <span data-until="${S.ready}"></span></p>`}</div>`
      : `<h2>Quel profil comparer ?</h2><ul class="list">${Dn.candidates.map((x) => `<li><button class="item" data-dna="${x.id}"><span class="tag">🧬</span><span class="grow"><b>${esc(x.name)}</b>${x.sub ? `<span class="sub">${esc(x.sub)}</span>` : ''}</span></button></li>`).join('')}</ul>`}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, Dn.title);
    $$('[data-dna]').forEach((b) => b.onclick = async () => {
      const x = Dn.candidates.find((y) => y.id === b.dataset.dna);
      if (Dn.power && !(await needPower(Dn.power))) return;
      if (await confirmDlg(`Lancer l’unique test ADN sur ${x.name} ?`, 'Lancer le test', '<p class="small mut">Il n’y aura pas de deuxième test. Mettez-vous d’accord en équipe.</p>')) emit('dna', { s: x.id });
    });
  };

  // ---------- Réalité augmentée ----------
  const AR = { stream: null, ori: null };
  function arStop() { if (AR.stream) { AR.stream.getTracks().forEach((t) => t.stop()); AR.stream = null; } if (AR.ori) { window.removeEventListener('deviceorientation', AR.ori); AR.ori = null; } clearInterval(AR.dw); }
  window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/ar/')) arStop(); });
  views.ar = (id) => {
    const A = arOf(id); if (!A || (A.act || 1) > G.act) return go('#/hub');
    const S = G.arSeen[id] || {}; const seen = A.hot.filter((h) => S[h.id]);
    const v = views.ar.v && views.ar.v.id === id ? views.ar.v : (views.ar.v = { id, ox: 0, oy: 0, mix: 0.85, cam: false });
    setView(`<h1>📱 ${esc(A.title)}</h1><p class="small mut">${A.intro}</p>
      <div class="ar-view" id="arv" tabindex="0" aria-label="Vue en réalité augmentée : ${esc(A.title)}">
        <video id="arcam" playsinline muted autoplay ${v.cam ? '' : 'hidden'}></video>
        <div class="ar-pano ar-now" id="arnow" ${v.cam ? 'hidden' : ''}>${A.now}</div>
        <div class="ar-pano ar-then" id="arthen" style="opacity:${v.mix}">${A.then}</div>
        <div class="ar-cross" aria-hidden="true"></div><div class="ar-tag" id="artag" role="status"></div>
        <div class="ar-time">${esc(A.at || '')}</div>
      </div>
      <div class="row ar-bar"><button class="btn" id="arL" aria-label="Tourner à gauche">◀</button><button class="btn" id="arR" aria-label="Tourner à droite">▶</button>
        <label class="small grow">Aujourd’hui <input type="range" id="armix" min="0" max="100" value="${Math.round(v.mix * 100)}" aria-label="Mélange aujourd’hui / nuit du crime"> ${esc(A.atShort || 'La nuit du crime')}</label></div>
      <div class="row"><button class="btn primary" id="arcamb">${v.cam ? 'Couper la caméra' : '📷 Utiliser la caméra et l’orientation du téléphone'}</button></div>
      <p class="small mut">Pointez le téléphone (ou faites glisser l’image) : quand un détail de la nuit du crime passe sous le viseur et y reste un instant, il est relevé. ${seen.length}/${A.hot.length} détails relevés.</p>
      ${seen.length ? `<ul class="list">${seen.map((h) => `<li class="item"><span class="grow"><b>${esc(h.label)}</b><span class="sub">${h.text} · vu par ${esc(pname(S[h.id].a))}</span></span></li>`).join('')}</ul>` : ''}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, A.title);
    const box = $('#arv'); const panes = [$('#arnow'), $('#arthen')];
    const pwOf = () => Math.max(box.clientWidth * (A.w / A.vw), box.clientHeight * A.w / A.h);
    const apply = () => {
      const W = box.clientWidth; const pw = pwOf(); v.ox = Math.max(0, Math.min(pw - W, v.ox)); const ph = pw * A.h / A.w; v.oy = Math.max(0, Math.min(Math.max(0, ph - box.clientHeight), v.oy));
      panes.forEach((p) => { p.style.width = pw + 'px'; p.style.transform = `translate(${-v.ox}px,${-v.oy}px)`; });
    };
    const look = () => {
      const W = box.clientWidth; const pw = pwOf(); const k = A.w / pw; const cx = (v.ox + W / 2) * k; const cy = (v.oy + box.clientHeight / 2) * k;
      const h = A.hot.find((q) => Math.hypot(q.x - cx, q.y - cy) <= (q.r || 60)); const tag = $('#artag'); if (!tag) return;
      if (h && v.mix >= 0.5) {
        tag.textContent = (G.arSeen[id] || {})[h.id] ? '✓ ' + h.label : 'Gardez le viseur dessus…'; tag.classList.add('on');
        if (!(G.arSeen[id] || {})[h.id]) { if (AR.cand !== h.id) { AR.cand = h.id; AR.since = Date.now(); } else if (Date.now() - AR.since > 900) { AR.cand = null; emit('arfind', { ar: id, h: h.id }); toast('Relevé : ' + h.label); buzz([40]); } }
      } else { AR.cand = null; tag.textContent = h ? 'Montez le curseur vers « la nuit du crime »' : ''; tag.classList.toggle('on', !!h); }
    };
    apply(); clearInterval(AR.dw); AR.dw = setInterval(() => { if (!$('#arv')) return clearInterval(AR.dw); look(); }, 200);
    const step = () => box.clientWidth * 0.25;
    $('#arL').onclick = () => { v.ox -= step(); apply(); }; $('#arR').onclick = () => { v.ox += step(); apply(); };
    box.onkeydown = (e) => { if (e.key === 'ArrowLeft') { v.ox -= 40; apply(); } if (e.key === 'ArrowRight') { v.ox += 40; apply(); } if (e.key === 'ArrowUp') { v.oy -= 30; apply(); } if (e.key === 'ArrowDown') { v.oy += 30; apply(); } };
    $('#armix').oninput = (e) => { v.mix = e.target.value / 100; $('#arthen').style.opacity = v.mix; };
    let drag = null; box.onpointerdown = (e) => { drag = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); refresh.lock = true; };
    box.onpointermove = (e) => { if (!drag) return; v.ox -= e.clientX - drag[0]; v.oy -= e.clientY - drag[1]; drag = [e.clientX, e.clientY]; apply(); };
    box.onpointerup = box.onpointercancel = () => { drag = null; refresh.lock = false; };
    if (v.cam && AR.stream) { $('#arcam').srcObject = AR.stream; }
    $('#arcamb').onclick = async () => {
      if (v.cam) { arStop(); v.cam = false; refresh(); return; }
      try {
        if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission().catch(() => {});
        AR.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        v.cam = true; refresh();
      } catch { toast('Caméra indisponible : faites glisser l’image pour regarder autour de vous.'); }
      let a0 = null, b0 = null;
      AR.ori = (ev) => { if (ev.alpha == null) return; if (a0 == null) { a0 = ev.alpha; b0 = ev.beta; v.ox0 = v.ox; v.oy0 = v.oy; } const W = box.clientWidth; const pw = pwOf(); let da = a0 - ev.alpha; if (da > 180) da -= 360; if (da < -180) da += 360; v.ox = v.ox0 + da / (A.fov || 120) * pw; v.oy = v.oy0 + (b0 - ev.beta) * -6; apply(); };
      window.addEventListener('deviceorientation', AR.ori);
    };
  };

  // ---------- Plan du bâtiment en 3D ----------
  function planRoute(P, who, from, to, avoid) {
    const can = (dr) => dr.who === 'all' || [].concat(dr.who || []).includes(who);
    const prev = { [from]: null }; const q = [from];
    while (q.length) {
      const r = q.shift(); if (r === to) break;
      for (const dr of P.doors) {
        if (!can(dr) || (avoid && dr.cam)) continue;
        // Porte à sens unique (issue de secours) : seulement de a vers b, sauf pour qui se la fait ouvrir.
        if (dr.oneway && dr.a !== r && ![].concat(dr.open || []).includes(who)) continue;
        const nx = dr.a === r ? dr.b : dr.b === r ? dr.a : null; if (!nx || nx in prev) continue;
        if (avoid && (P.rooms.find((x) => x.id === nx) || {}).cam) continue;
        prev[nx] = { r, dr }; q.push(nx);
      }
    }
    if (!(to in prev)) return null;
    const path = []; let c = to; while (prev[c]) { path.unshift(prev[c]); c = prev[c].r; } return path;
  }
  views.plan3d = () => {
    const P = planData(); if (!P || (P.act || 1) > G.act) return go('#/hub');
    const v = views.plan3d.v || (views.plan3d.v = { rot: -30, tilt: 58, gap: 1, only: '', who: '', from: '', to: '', avoid: true, res: null });
    const rn = (id) => (P.rooms.find((r) => r.id === id) || {}).name || id;
    const LB = Object.assign({ legend: 'caméra et champ filmé', avoid: 'sans passer devant une caméra', avoidShort: 'sans caméra', unseen: 'sans être filmé' }, P.labels || {});
    const route = v.res; const onRoute = new Set(route ? route.flatMap((x) => [x.dr.id]) : []); const roomsOn = new Set(route ? [v.from, ...route.map((x) => (x.dr.a === x.r ? x.dr.b : x.dr.a))] : []);
    const floors = P.floors.map((f, i) => ({ ...f, i })).filter((f) => !v.only || v.only === f.id);
    const floorSvg = (f) => `<svg viewBox="0 0 ${P.w} ${P.h}" class="p3-svg" aria-hidden="true"><rect x="0" y="0" width="${P.w}" height="${P.h}" class="p3-slab"/>
      ${P.rooms.filter((r) => r.floor === f.id).map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" class="p3-room${r.blind ? ' blind' : ''}${roomsOn.has(r.id) ? ' on' : ''}${r.cam ? ' cam' : ''}"/><text x="${r.x + r.w / 2}" y="${r.y + r.h / 2}" class="p3-lbl">${esc(r.short || r.name)}</text>`).join('')}
      ${(P.cams || []).filter((c) => c.floor === f.id).map((c) => `<path d="${c.cone}" class="p3-cone"/><circle cx="${c.x}" cy="${c.y}" r="9" class="p3-cam"/>`).join('')}
      ${P.doors.filter((d) => d.floor === f.id).map((d) => `<circle cx="${d.x}" cy="${d.y}" r="${d.kind === 'entree' ? 13 : 9}" class="p3-door ${d.kind || ''}${d.cam ? ' filmed' : ''}${onRoute.has(d.id) ? ' on' : ''}"/>${d.kind === 'entree' || d.kind === 'secours' ? `<text x="${d.x}" y="${d.y - 18}" class="p3-dl">${esc(d.short || d.label)}</text>` : ''}`).join('')}</svg>`;
    setView(`<h1>🏢 ${esc(P.title)}</h1><p class="small mut">${P.intro}</p>
      <div class="p3-wrap" id="p3w" tabindex="0" aria-label="Plan en 3D : faites glisser pour tourner"><div class="p3-scene" style="transform:rotateX(${v.tilt}deg) rotateZ(${v.rot}deg)">
        ${floors.map((f) => `<div class="p3-floor" style="transform:translateZ(${(v.only ? 0 : f.i) * 120 * v.gap}px)"><span class="p3-fname">${esc(f.name)}</span>${floorSvg(f)}</div>`).join('')}
      </div></div>
      <div class="row p3-bar"><button class="btn" id="p3l" aria-label="Tourner à gauche">⟲</button><button class="btn" id="p3r" aria-label="Tourner à droite">⟳</button><button class="btn" id="p3t">Vue de dessus</button>
        <select id="p3o" aria-label="Étage affiché"><option value="">Tous les étages</option>${P.floors.map((f) => `<option value="${f.id}" ${v.only === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}</select></div>
      <p class="small mut legend3d"><span class="lg cam">●</span> ${esc(LB.legend)} · <span class="lg blind">▨</span> angle mort · <span class="lg ent">●</span> entrée · <span class="lg sec">●</span> issue de secours</p>
      <h2>Qui pouvait passer où ?</h2><div class="card"><div class="grid2">
        <label>Personne<select id="p3who"><option value="">—</option>${P.people.map((p) => `<option value="${p.id}" ${v.who === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
        <label>Départ<select id="p3from"><option value="">—</option>${P.rooms.map((r) => `<option value="${r.id}" ${v.from === r.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>
        <label>Arrivée<select id="p3to"><option value="">—</option>${P.rooms.map((r) => `<option value="${r.id}" ${v.to === r.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>
        <label class="opt"><input type="checkbox" id="p3av" ${v.avoid ? 'checked' : ''}> ${esc(LB.avoid)}</label></div>
        <button class="btn primary" id="p3go">Chercher un passage</button>
        ${v.msg ? `<div class="p3-res" id="p3res">${v.msg}</div>` : ''}</div>
      ${Object.keys(G.planHits).length ? `<h2>Établi sur le plan</h2><ul class="list">${(P.finds || []).filter((f) => G.planHits[f.id]).map((f) => `<li class="item"><span class="grow"><b>${esc(f.label)}</b><span class="sub">${f.text}</span></span></li>`).join('')}</ul>` : ''}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, P.title);
    const set = () => { $('.p3-scene').style.transform = `rotateX(${v.tilt}deg) rotateZ(${v.rot}deg)`; };
    $('#p3l').onclick = () => { v.rot -= 30; set(); }; $('#p3r').onclick = () => { v.rot += 30; set(); };
    $('#p3t').onclick = () => { v.tilt = v.tilt > 10 ? 0 : 58; set(); };
    $('#p3o').onchange = (e) => { v.only = e.target.value; refresh(); };
    const w = $('#p3w'); let dr = null;
    w.onpointerdown = (e) => { dr = [e.clientX, e.clientY]; w.setPointerCapture(e.pointerId); refresh.lock = true; };
    w.onpointermove = (e) => { if (!dr) return; v.rot += (e.clientX - dr[0]) * 0.4; v.tilt = Math.max(0, Math.min(80, v.tilt - (e.clientY - dr[1]) * 0.3)); dr = [e.clientX, e.clientY]; set(); };
    w.onpointerup = w.onpointercancel = () => { dr = null; refresh.lock = false; };
    w.onkeydown = (e) => { if (e.key === 'ArrowLeft') { v.rot -= 15; set(); } if (e.key === 'ArrowRight') { v.rot += 15; set(); } if (e.key === 'ArrowUp') { v.tilt = Math.max(0, v.tilt - 10); set(); } if (e.key === 'ArrowDown') { v.tilt = Math.min(80, v.tilt + 10); set(); } };
    $('#p3go').onclick = () => {
      v.who = $('#p3who').value; v.from = $('#p3from').value; v.to = $('#p3to').value; v.avoid = $('#p3av').checked;
      if (!v.who || !v.from || !v.to) { v.res = null; v.msg = '<p class="small">Choisissez une personne, un départ et une arrivée.</p>'; return refresh(); }
      const r = planRoute(P, v.who, v.from, v.to, v.avoid); v.res = r;
      const pn = (P.people.find((p) => p.id === v.who) || {}).name;
      if (!r) v.msg = `<p class="fr-bad">✗ Aucun passage possible pour ${esc(pn)} de « ${esc(rn(v.from))} » à « ${esc(rn(v.to))} »${v.avoid ? ' ' + esc(LB.unseen) : ''} (portes, badges et clés compris).</p>`;
      else v.msg = `<p class="feedback ok">✓ Passage possible pour ${esc(pn)}${v.avoid ? ', ' + esc(LB.avoidShort) : ''} :</p><ol class="small">${r.map((x) => `<li>${esc(x.dr.label)} → ${esc(rn(x.dr.a === x.r ? x.dr.b : x.dr.a))}${x.dr.note ? ` <span class="mut">(${esc(x.dr.note)})</span>` : ''}</li>`).join('')}</ol>`;
      const f = (P.finds || []).find((x) => x.who === v.who && x.from === v.from && x.to === v.to && !!x.avoid === v.avoid && !!r === !x.none);
      if (f && !G.planHits[f.id]) emit('plan', { f: f.id });
      refresh();
    };
  };

  // ---------- Appel du commissariat ----------
  views.chief = (id) => {
    const C = chiefOf(id); if (!C || (C.act || 1) > G.act) return go('#/hub');
    const A = G.chiefAns[id] || {}; const n = C.questions.findIndex((_, i) => !A[i]); const done = n < 0;
    const fx = (o) => [o.min ? (G.chrono ? `${o.min > 0 ? '−' : '+'}${Math.abs(o.min)} min au chrono` : '') : '', o.pts ? `−${o.pts} pts` : '', o.gain ? `+${o.gain} pts` : '', o.fx || ''].filter(Boolean).join(' · ');
    setView(`<h1>📞 ${esc(C.title)}</h1><p class="small mut">${esc(C.fromName)} · ${esc(C.num || '')}</p>
      <div class="chat voicebox" id="chat"><div class="bubble them"><span class="by">${esc(C.fromName)}</span>${C.intro.map((l) => l.t).join(' ')}</div>
      ${C.questions.map((q, i) => (i <= (done ? C.questions.length - 1 : n) ? `<div class="bubble them"><span class="by">${esc(C.fromName)}</span>${q.q}</div>${A[i] ? `<div class="bubble me"><span class="by">${esc(pnameCap(A[i].a))}</span>${q.opts[A[i].o].t}</div><div class="bubble ${A[i].ok ? 'sys' : 'them alt'}">${q.opts[A[i].o].reply.map((l) => l.t).join(' ')}${fx(q.opts[A[i].o]) ? `<br><b class="small">${fx(q.opts[A[i].o])}</b>` : ''}</div>` : ''}` : '')).join('')}</div>
      ${done ? `<div class="card"><p>${C.outro ? C.outro.map((l) => l.t).join(' ') : 'Fin de l’appel.'}</p></div>` : `<div class="row">${sayBtn([...(n === 0 ? C.intro : []), { sp: C.from, t: C.questions[n].q }], '▶ Écouter')}</div><h2>Votre réponse (au nom de l’équipe)</h2><div class="qlist">${C.questions[n].opts.map((o, i) => `<button class="qbtn" data-rep="${i}">${o.t}</button>`).join('')}</div>`}
      <a class="btn ghost" href="#/phone" style="margin-top:1rem">← Téléphone</a>`, C.title);
    $$('[data-rep]').forEach((b) => b.onclick = async () => { if (await confirmDlg('Répondre ainsi au commissariat ?', 'Répondre', '<p class="small mut">La réponse engage toute l’équipe ; elle aura des conséquences.</p>')) { emit('report', { c: id, q: n, o: +b.dataset.rep }); setTimeout(scrollChat, 40); } });
  };

  // ---------- Reconstitution avec les téléphones ----------
  views.walk = () => {
    const W = walkData(); if (!W || (W.act || 1) > G.act) return setView('<h1>Reconstitution avec les téléphones</h1><p class="mut">Elle sera possible plus tard dans l’enquête.</p><a class="btn ghost" href="#/hub">← Enquête</a>');
    const s = G.walk; const now = Date.now(); const players = Object.entries(G.players);
    const m = s ? Math.min(hm2m(W.end), hm2m(W.start) + (now - s.t0) / ((W.scale || 3) * 1000)) : null; const over = s && m >= hm2m(W.end);
    const mine = W.cast.filter((c) => G.wcast[c.id] === DEV.id || (!G.wcast[c.id] && teamSize() <= 1));
    const pn = (id) => (W.places.find((p) => p.id === id) || {}).name || id;
    const card = (c) => {
      const L2 = s.pos[c.id]; const last = L2[L2.length - 1]; const at = walkAt(L2, m);
      const moving = !at || !at.place;
      return `<div class="card walk-card"><h3>${esc(c.name)} ${G.wcast[c.id] ? `<span class="small mut">incarné par ${esc(pname(G.wcast[c.id]))}</span>` : ''}</h3>
        ${moving ? `<p class="walk-go">🚶 En route : ${esc(pn(last.from))} → <b>${esc(pn(last.to))}</b>, arrivée à ${m2hm(last.arr)}</p><div class="bar"><i style="width:${Math.round(100 * (m - last.dep) / Math.max(0.1, last.arr - last.dep))}%"></i></div>` : `<p>📍 <b>${esc(pn(at.place))}</b> depuis ${m2hm(last.arr)}</p>`}
        ${!over && !moving && mine.includes(c) ? `<div class="qlist">${W.places.filter((p) => p.id !== at.place && travelMin(W, at.place, p.id) != null).map((p) => `<button class="qbtn" data-wm="${c.id}" data-to="${p.id}">Aller à ${esc(p.name)} <span class="small mut">(${travelMin(W, at.place, p.id)} min)</span></button>`).join('')}</div>` : ''}</div>`;
    };
    setView(`<h1>🚶 ${esc(W.title)}</h1><p class="small mut">${W.intro} Chacun incarne un personnage sur son propre téléphone. Lancez la scène : l’horloge tourne en accéléré (1 minute de la soirée = ${W.scale || 3} secondes) et chaque trajet prend son vrai temps. Le téléphone vibre à l’arrivée.</p>
      <h2>Qui incarne qui ?</h2><div class="card"><table class="grid"><tbody>${W.cast.map((c) => `<tr><th scope="row">${esc(c.name)}</th><td><select data-wc="${c.id}" aria-label="Joueur pour ${esc(c.name)}"><option value="">— personne —</option>${players.map(([a, p]) => `<option value="${a}" ${G.wcast[c.id] === a ? 'selected' : ''}>${esc(a === DEV.id ? 'Moi (' + p.name + ')' : p.name)}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
      <h2>Ce qu’il faut tester</h2><ul class="list">${W.tests.map((T) => `<li class="item"><span class="tag">${s && s.best[T.id] ? '✓' : '?'}</span><span class="grow"><b>${esc(T.title)}</b><span class="sub">${T.need.map((n) => `${esc(n.at.replace(':', ' h '))} : ${esc(pn(n.place))}`).join(' · ')}</span></span></li>`).join('')}</ul>
      <div class="row"><button class="btn primary" id="wgo">${s ? '↺ Relancer la scène' : '▶ Lancer la scène'}</button>${s ? `<span class="walk-clock" role="timer">🕰 ${m2hm(m)}${over ? ' — fin' : ''}</span>` : ''}</div>
      ${s ? (mine.length ? mine : W.cast).map(card).join('') : ''}
      ${over && !s.ended ? '<p class="small mut">Fin de la scène : vérification…</p>' : ''}
      ${over ? `<div class="card"><h3>Verdict</h3><ul>${W.tests.map((T) => { const ok = walkPass(W, s, T); return `<li class="${ok ? '' : 'fr-bad'}">${ok ? '✓' : '✗'} ${esc(T.title)} — ${ok ? esc(T.okText || 'Possible : le parcours tient dans le temps.') : esc(T.koText || 'Pas réalisé dans cette scène : relancez en changeant de trajet, ou concluez que c’est impossible.')}</li>`; }).join('')}</ul></div>` : ''}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, W.title);
    $$('[data-wc]').forEach((x) => x.onchange = () => emit('wcast', { c: x.dataset.wc, p: x.value }));
    $('#wgo').onclick = async () => { if (!s || await confirmDlg('Relancer la scène depuis le début, pour tous ?', 'Relancer')) emit('wstart', {}); };
    $$('[data-wm]').forEach((b) => b.onclick = () => emit('wmove', { c: b.dataset.wm, to: b.dataset.to }));
    clearTimeout(views.walk.t);
    if (s && over && !s.ended) setTimeout(() => emit('wend', {}), 50);
    if (s && !over) views.walk.t = setTimeout(() => {
      if (!location.hash.startsWith('#/walk')) return;
      // Arrivée : le téléphone vibre (une fois par trajet).
      for (const c of mine) { const L2 = s.pos[c.id]; const last = L2[L2.length - 1]; const k = c.id + last.dep; if (last.arr > last.dep && last.arr <= hm2m(W.start) + (Date.now() - s.t0) / ((W.scale || 3) * 1000) && !views.walk.buzzed?.[k]) { (views.walk.buzzed = views.walk.buzzed || {})[k] = 1; buzz([120, 60, 120]); toast(`${c.name} est arrivé : ${pn(last.to)}`); } }
      refreshSoft();
    }, 1000);
  };

  // ---------- Suspect qui craque en direct (interrogatoire vidéo) ----------
  views.crack = (id) => {
    const K = crackOf(id); if (!K || (K.act || 1) > G.act) return go('#/hub');
    const s = G.crack[id] || { step: 0, miss: 0, done: false, log: [] }; const sp = suspect(K.suspect) || { name: K.suspect, portrait: '' };
    const run = views.crack.run && views.crack.run.id === id && views.crack.run.st === s.step ? views.crack.run : null;
    const st = K.steps[s.step]; const deck = K.deck.filter((p) => proofOk(G, p[0]));
    const last = s.log[s.log.length - 1];
    const reply = last && !last.ok && last.st === s.step ? (last.timing === 'early' ? K.early || [{ sp: K.suspect, t: 'Laissez-moi finir.' }] : last.timing === 'late' ? K.late || [{ sp: 'sys', t: 'Le moment est passé : il a enchaîné.' }] : st.bad) : null;
    const stress = Math.round(100 * s.step / K.steps.length);
    setView(`<h1>🎥 ${esc(K.title)}</h1><p class="small mut">${K.intro}</p>
      <div class="crack-screen ${s.done ? 'broken' : ''}" style="--stress:${stress}"><div class="crack-face ${run && !run.end ? 'talking' : ''}">${sp.portrait}</div><div class="crack-rec">● REC</div>
        <div class="crack-sub" id="csub" data-ln>${s.done ? '' : run ? (run.phase === 'lie' ? `<b class="lie">${st.lie}</b>` : run.phase === 'pre' ? st.pre_t : '…') : '<span class="mut">Appuyez sur « Il parle » pour écouter sa déclaration.</span>'}</div>
        <div class="crack-meter"><span>Tension</span><i></i></div></div>
      ${s.done ? `<div class="card voicebox"><h2>Aveu</h2>${sayBtn(K.confession)}${transcript(K.confession)}</div>`
      : `<p class="small">Déclaration ${s.step + 1}/${K.steps.length}. Écoutez : quand il ment, interrompez-le avec la bonne preuve, <b>au bon moment</b>. Trop tôt, il se ferme ; trop tard, il a enchaîné.</p>
        ${reply ? `<div class="card voicebox crack-reply">${transcript(reply)}</div>` : ''}
        <div class="row"><button class="btn primary" id="ctalk">▶ Il parle</button></div>
        <h2>Preuve à opposer</h2><div class="qlist crack-deck">${deck.map((p) => `<button class="qbtn" data-cp="${p[0]}">${esc(p[1])}</button>`).join('')}</div>`}
      ${s.miss ? `<p class="small mut">Interruptions ratées : ${s.miss}.</p>` : ''}
      <a class="btn ghost" href="#/s/${K.suspect}" style="margin-top:1rem">← ${esc(sp.name)}</a>`, K.title);
    if (s.done) return;
    const subEl = () => $('#csub');
    $('#ctalk').onclick = () => {
      clearTimeout(views.crack.t1); clearTimeout(views.crack.t2); clearTimeout(views.crack.t3);
      const r = views.crack.run = { id, st: s.step, t0: Date.now(), phase: 'pre' }; refresh();
      Voice.stop(); Voice.play([{ sp: K.suspect, t: st.pre_t }, { sp: K.suspect, t: st.lie }], null, null);
      views.crack.t1 = setTimeout(() => { r.phase = 'lie'; const e = subEl(); if (e) e.innerHTML = `<b class="lie">${st.lie}</b>`; }, st.pre * 1000);
      views.crack.t2 = setTimeout(() => { r.phase = 'after'; r.end = true; const e = subEl(); if (e) e.innerHTML = '<span class="mut">Il a fini sa phrase.</span>'; }, (st.pre + st.window) * 1000);
    };
    $$('[data-cp]').forEach((b) => b.onclick = () => {
      const r = views.crack.run; if (!r || r.st !== s.step) { toast('Il ne parle pas : appuyez d’abord sur « Il parle ».'); return; }
      const ms = Date.now() - r.t0; Voice.stop(); clearTimeout(views.crack.t1); clearTimeout(views.crack.t2);
      views.crack.run = null; emit('crack', { k: id, st: s.step, p: b.dataset.cp, ms });
      setTimeout(() => { const ok = (G.crack[id] || {}).step > s.step; if (ok) { buzz([60, 40, 60, 40, 200]); toast('Il vacille…'); } }, 60);
    });
  };

  // ---------- Fouille à la lampe torche (scènes « dark ») ----------
  function torchStage(s) {
    const F = G.finds[s.id] || {};
    return `<p class="small mut">Il fait noir. Déplacez le faisceau du doigt, ou inclinez le téléphone : un détail qui reste dans la lumière un instant est relevé.</p>
      <div class="torch" id="torch" tabindex="0" aria-label="Pièce dans le noir : ${esc(s.title)}" style="aspect-ratio:${s.w}/${s.h};--bx:50%;--by:50%;--br:${s.beam || 16}%">${s.svg}<div class="torch-dark"></div>
        <svg class="hotlayer" viewBox="0 0 ${s.w} ${s.h}" aria-hidden="true">${s.hot.filter((h) => F[h.id]).map((h) => `<circle cx="${h.x}" cy="${h.y}" r="${Math.max(h.r, 10)}"/>`).join('')}</svg><div class="ar-tag" id="ttag"></div></div>
      <div class="row"><button class="btn" id="tilt">📱 Éclairer en inclinant le téléphone</button></div>`;
  }
  function bindTorch(s) {
    const el = $('#torch'); if (!el) return; const pos = views.scene.tp && views.scene.tp.id === s.id ? views.scene.tp : (views.scene.tp = { id: s.id, x: 0.5, y: 0.5 });
    const put = () => { el.style.setProperty('--bx', pos.x * 100 + '%'); el.style.setProperty('--by', pos.y * 100 + '%'); };
    const check = () => {
      if (!$('#torch')) return clearInterval(views.scene.tw);
      const x = pos.x * s.w; const y = pos.y * s.h; const R = (s.beam || 16) / 100 * s.w * 0.55;
      const h = s.hot.find((q) => Math.hypot(q.x - x, q.y - y) <= Math.max(q.r, 14) + R * 0.35); const tag = $('#ttag');
      const F = G.finds[s.id] || {};
      if (h && !F[h.id]) { tag.textContent = 'Quelque chose brille…'; tag.classList.add('on'); if (views.scene.tc !== h.id) { views.scene.tc = h.id; views.scene.ts = Date.now(); } else if (Date.now() - views.scene.ts > 700) { views.scene.tc = null; emit('find', { sc: s.id, h: h.id }); toast('Relevé : ' + h.label); buzz([40]); } }
      else { views.scene.tc = null; tag.textContent = h ? '✓ ' + h.label : ''; tag.classList.toggle('on', !!h); }
    };
    put(); clearInterval(views.scene.tw); views.scene.tw = setInterval(check, 150);
    const at = (e) => { const r = el.getBoundingClientRect(); pos.x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); pos.y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); put(); };
    let down = false; el.onpointerdown = (e) => { down = true; el.setPointerCapture(e.pointerId); refresh.lock = true; at(e); };
    el.onpointermove = (e) => { if (down || e.pointerType === 'mouse') at(e); };
    el.onpointerup = el.onpointercancel = () => { down = false; refresh.lock = false; };
    el.onkeydown = (e) => { const k = { ArrowLeft: [-0.04, 0], ArrowRight: [0.04, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] }[e.key]; if (k) { e.preventDefault(); pos.x = Math.max(0, Math.min(1, pos.x + k[0])); pos.y = Math.max(0, Math.min(1, pos.y + k[1])); put(); } };
    $('#tilt').onclick = async () => {
      try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission(); } catch { /* */ }
      window.removeEventListener('deviceorientation', views.scene.to);
      views.scene.to = (ev) => { if (ev.gamma == null || !$('#torch')) return; pos.x = Math.max(0, Math.min(1, 0.5 + ev.gamma / 60)); pos.y = Math.max(0, Math.min(1, 0.5 + (ev.beta - 45) / 60)); put(); };
      window.addEventListener('deviceorientation', views.scene.to); toast('Inclinez le téléphone pour déplacer le faisceau.');
    };
  }

  // ---------- Hub, menu, score, erreurs ----------
  function fiveHub() {
    const out = []; const li = (h, tag, t, sub, badge) => `<li><a class="item" href="${h}"><span class="tag">${tag}</span><span class="grow"><b>${t}</b><span class="sub">${sub}</span></span>${badge ? `<span class="pill warn">${badge}</span>` : ''}</a></li>`;
    const Dn = dnaData(); if (Dn && (Dn.act || 1) <= G.act) out.push(li('#/dna', '🧬', esc(Dn.title), G.dna ? (G.dna.ready <= Date.now() ? 'Résultat disponible' : 'Analyse en cours') : 'Un seul test : choisissez bien', G.dna ? '' : 'non utilisé'));
    for (const A of X('ar').filter((a) => (a.act || 1) <= G.act)) out.push(li('#/ar/' + A.id, '📱', esc(A.title), `${Object.keys(G.arSeen[A.id] || {}).length}/${A.hot.length} détails de la nuit relevés`));
    const P = planData(); if (P && (P.act || 1) <= G.act) out.push(li('#/plan3d', '🏢', esc(P.title), (P.labels && P.labels.hub) || 'Tourner le bâtiment, entrées, caméras, angles morts'));
    for (const C of X('chief').filter((c) => (c.act || 1) <= G.act && messages().some((m) => m.chief === c.id))) { const n = Object.keys(G.chiefAns[C.id] || {}).length; out.push(li('#/chief/' + C.id, '📞', esc(C.title), `${n}/${C.questions.length} réponses`, n < C.questions.length ? 'attend votre rapport' : '')); }
    const W = walkData(); if (W && (W.act || 1) <= G.act) out.push(li('#/walk', '🚶', esc(W.title), 'Chacun son personnage, chacun son téléphone'));
    for (const K of X('crack').filter((k) => (k.act || 1) <= G.act)) out.push(li('#/crack/' + K.id, '🎥', esc(K.title), (G.crack[K.id] || {}).done ? 'Aveu obtenu' : 'Interrogatoire vidéo en direct'));
    return out.join('') + sixHub();
  }
  function fiveDrawer() {
    const e = []; const P = planData(); if (P && (P.act || 1) <= G.act) e.push(['#/plan3d', '🏢', 'Plan 3D']);
    const W = walkData(); if (W && (W.act || 1) <= G.act) e.push(['#/walk', '🚶', 'Reconstitution (téléphones)']);
    return [...e, ...sixDrawer()];
  }
  function fiveScore() {
    const parts = []; const B = XD.bonus || {}; const Dn = dnaData();
    if (Dn && G.dna && B.dna && (Dn.candidates.find((c) => c.id === G.dna.s) || {}).match) parts.push(['Test ADN sur la bonne personne', B.dna]);
    if (G.chiefGain) parts.push(['Rapport au commissariat', G.chiefGain]);
    for (const K of X('crack')) { const s = G.crack[K.id]; if (s && s.done && K.bonus) parts.push([`${K.title} : aveu obtenu`, Math.max(0, K.bonus - s.miss)]); }
    const W = walkData(); if (W && !W.auto && G.walk && B.walk && W.tests.filter((T) => T.goal).every((T) => G.walk.best[T.id])) parts.push(['Reconstitution avec les téléphones', B.walk]);
    return [...parts, ...sixScore()];
  }
  function fiveErrors(add) {
    const Dn = dnaData(); if (Dn && G.dna) { const c = Dn.candidates.find((x) => x.id === G.dna.s); if (c && !c.match) add('dna', 'bad', `L’unique test ADN a été fait sur ${c.name} : ce n’était pas la bonne personne.`); else add('dna', 'ok', 'Le test ADN visait la bonne personne.'); } else if (Dn) add('dna', 'bad', 'Le test ADN express n’a jamais été utilisé.');
    for (const C of X('chief')) C.questions.forEach((q, i) => { const a = (G.chiefAns[C.id] || {})[i]; if (a && !a.ok) add('chief:' + C.id, 'bad', `Au commissariat, vous aviez répondu : « ${strip(q.opts[a.o].t).slice(0, 90)} ».`); });
    for (const A of X('ar')) { const miss = A.hot.filter((h) => h.key && !(G.arSeen[A.id] || {})[h.id]); if (miss.length) add('ar:' + A.id, 'bad', `Jamais vu en réalité augmentée : ${miss.map((h) => h.label).join(', ')}.`); }
    for (const K of X('crack')) { const s = G.crack[K.id]; if (s && s.miss) add('crack:' + K.id, 'info', `${K.title} : ${s.miss} interruption(s) ratée(s) avant l’aveu.`); }
    sixErrors(add);
  }

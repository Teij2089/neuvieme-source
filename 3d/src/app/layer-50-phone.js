  // ---------- Le téléphone de service : un visage en 3D en haut, la conversation dessous ----------
  const TONES3 = ['warm', 'cold', 'office', 'night', 'lab', 'warm', 'cold'];
  const box3 = () => { const r = $('#call3').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
  // o : { key, ids: qui parle (1 ou 2), live, who, tone, over }. Renvoie le monde, ou null si la vue s'affiche sans visage.
  function phone3(o, f) {
    const ids = (o.ids || []).filter(Boolean).slice(0, 2); if (!UI3.ok || !ids.length) { f(); return null; }
    const wrap = (h) => `<div class="call3 ${ids.length > 1 ? 'duo3' : ''}" id="call3">${o.live ? `<span class="live3">${o.live}</span>` : ''}${o.over || ''}<div class="who3">${o.who || ids.map((x) => `<span class="pil3">${esc(spName(x))}</span>`).join('')}</div></div><div class="ph-body scroll3" id="phb3">${h}</div>`;
    if (!run3('vphone', wrap, f)) return null; const n = D.suspects.findIndex((s) => s.id === ids[0]); const tone = o.tone || TONES3[(n < 0 ? ids[0].length : n) % TONES3.length];
    const w = world3('appel:' + ids.join('+') + tone, () => N3.call(ids.map(figOf3), { tone }), { clip: box3() }); if (!w) return null; UI3.relay = () => { if ($('#call3')) S3.setClip(box3()); }; S3.setHot([], null); UI3.sig = ''; S3.onPick = () => true;
    const P = UI3.phone && UI3.phone.w === w && UI3.phone.at === location.hash ? UI3.phone : (UI3.phone = { w, ids, at: location.hash, until: 0, turn: 0 }); P.names = ids.map((x) => spName(x)); clearInterval(UI3.timer); UI3.timer = setInterval(mouth3, 130); S3.woke = performance.now(); return w;
  }
  // Qui remue les lèvres : la voix en cours de lecture, sinon la dernière réplique arrivée.
  function mouth3() {
    const P = UI3.phone; if (!P || UI3.mode !== 'vphone' || !P.w) return clearInterval(UI3.timer); let who = -1; const sp = $('.speaking');
    if (sp) { const t = sp.textContent.trim(); const named = /^[^.!?]{2,40} :/.test(t); const k = P.names.findIndex((x) => x && t.startsWith(x)); who = k >= 0 ? k : named ? -1 : P.names.length > 1 ? P.turn : 0; } else if (P.until > Date.now()) who = P.turn;
    if (P.w.figs.length > 1) P.w.figs.forEach((q, i) => { q.on = i === who; }); else P.w.talk(0, who === 0); if (who >= 0) S3.touched = performance.now();
  }
  function says3(k, txt) { const P = UI3.phone; if (!P) return; P.turn = k; P.until = Date.now() + Math.min(8000, 900 + strip(txt || '').length * 42); S3.woke = performance.now(); }
  const speakers3 = (lines) => [...new Set((lines || []).map((l) => l.sp).filter((x) => x && !['sys', 'narr', 'moi', 'enq', 'joueur'].includes(x)))];

  // ---------- Interrogatoire ----------
  // « tell » dans les données : la réplique est arrangée. La figurine a un tic ; à l'équipe de savoir le lire.
  const lineOf3 = (sid, txt) => { const d = interroData(sid); return d.nodes.find((n) => n.a === txt) || d.presents.find((n) => n.a === txt) || null; };
  views.interro = (sid) => {
    const s = suspect(sid); if (!s) return go('#/suspects'); const it = G.interro[sid] || { mood: interroData(sid).mood, log: [], lockUntil: 0 }; const seen = UI3.logs = UI3.logs || {};
    const w = phone3({ ids: [sid], live: '☏ Interrogatoire', who: `<span class="pil3"><b>${esc(s.name)}</b></span><span class="pil3 ${it.mood >= 75 ? 'hot' : ''}">${moodLabel(it.mood)}</span><span class="mood3" aria-hidden="true"><i style="width:${it.mood}%"></i></span>` }, () => V0.interro(sid)); if (!w) return;
    w.stress(0, Math.max(0, (it.mood - 40) / 60)); const last = it.log[it.log.length - 1]; const act = (txt) => { const l = lineOf3(sid, txt); says3(0, txt); if (l && l.tell) setTimeout(() => { if (UI3.phone && UI3.phone.w === w) { S3.touched = performance.now(); w.tell(0); } }, 650); };
    if (seen[sid] != null && seen[sid] !== it.log.length && last && last.them) act(last.them); seen[sid] = it.log.length;
    // Toucher une réponse la fait redire : utile pour observer le visage.
    $$('#chat .bubble.them').forEach((b, i) => { b.classList.add('redo3'); b.onclick = (e) => { if (e.target.closest('button, a')) return; const l = it.log.filter((x) => x.them)[i]; if (l) act(l.them); }; });
  };
  views.crack = (id) => {
    const K = crackOf(id); if (!K || (K.act || 1) > G.act) return go('#/hub'); const s = G.crack[id] || { step: 0 }; const run = views.crack.run && views.crack.run.id === id && views.crack.run.st === s.step ? views.crack.run : null;
    const w = phone3({ ids: [K.suspect], live: '● REC · appel vidéo', tone: 'office' }, () => V0.crack(id)); if (!w) return; const sub = $('#csub'); if (sub) { sub.classList.add('csub3'); $('#call3').appendChild(sub); } w.stress(0, s.done ? 1 : s.step / Math.max(1, K.steps.length)); const st = K.steps[s.step];
    if (run && !run.end && st) { const P = UI3.phone; P.turn = 0; P.until = run.t0 + (st.pre + st.window) * 1000; if (run.told !== s.step) { run.told = s.step; const wait = st.pre * 1000 - (Date.now() - run.t0); setTimeout(() => { if (UI3.phone && UI3.phone.w === w && views.crack.run === run) { S3.touched = performance.now(); w.tell(0); } }, Math.max(0, wait)); } }
  };
  views.confront = (id) => {
    const c = confrontation(id); if (!c || (c.act || 1) > G.act) return go('#/suspects'); const s = G.conf[id] || { r: 0, log: [] }; const w = phone3({ ids: [c.a, c.b], live: 'Confrontation', tone: 'office' }, () => V0.confront(id)); if (!w) return; const seen = UI3.logs = UI3.logs || {}; const k = 'conf-' + id; const last = s.log[s.log.length - 1];
    if (seen[k] != null && seen[k] !== s.log.length && last && last.sp) { const i = last.sp === c.b ? 1 : 0; says3(i, last.t); if (last.contra) w.stress(i, 0.8); } seen[k] = s.log.length;
  };
  views.chief = (id) => {
    const C = chiefOf(id); if (!C || (C.act || 1) > G.act) return go('#/hub'); const A = G.chiefAns[id] || {}; const n = Object.keys(A).length; const w = phone3({ ids: [C.from], live: '☏ En ligne', tone: 'cold', who: `<span class="pil3"><b>${esc(C.fromName)}</b></span>` }, () => V0.chief(id)); if (!w) return; const seen = UI3.logs = UI3.logs || {}; const k = 'chief-' + id; if (seen[k] !== n) { const q = C.questions[n]; says3(0, q ? q.q : 'Merci.'); } seen[k] = n;
  };
  views.tap = (id) => { const T = tapOf(id); const ids = T ? speakers3(T.lines) : []; phone3({ ids, live: '● Écoute', tone: 'night' }, () => V0.tap(id)); };
  // Un tri refusé se dit, et les cases déjà cochées le restent.
  function news0(act) {
    V0.news(act); const f = $('#nf'); if (!f) return; const k = +act || G.act; const st = G.news[k] || {}; const P = UI3.tri || (UI3.tri = {}); const fb = $('#fb');
    if (st.tries && !st.ok) { $$('input[name=cl]', f).forEach((i) => { i.checked = (P[k] || []).includes(i.value); }); fb.textContent = 'Le tri n’est pas juste. Vérifiez chaque affirmation pièce en main.'; fb.className = 'feedback bad'; }
    f.addEventListener('change', () => { P[k] = $$('input[name=cl]:checked', f).map((i) => i.value); fb.textContent = ''; });
  }
  views.news = (act) => {
    const N = newsOf(+act || G.act); if (!N) return go('#/hub'); const id = speakers3(N.lines)[0]; const w = phone3({ ids: [id], live: '● Édition spéciale', tone: 'cold', who: `<span class="pil3"><b>${esc(N.channel)}</b></span><span class="pil3">${esc(N.anchor)}</span>` }, () => news0(act)); if (!w) return; const t = $('.tv-ticker'); if (t) { t.classList.add('tick3'); $('#call3').appendChild(t); }
  };

  // ---------- Appels passés et reçus : on voit qui parle ----------
  const shareBtn3 = (id, label, own) => (own && teamSize() > 1 && !G.shared.has(id) ? `<button class="btn ghost" data-share="${esc(id)}" data-label="${esc(label)}">Montrer à l’équipe</button>` : '');
  function talk3(o) {
    const w = phone3({ ids: speakers3(o.lines), live: o.live, tone: o.tone, who: `<span class="pil3"><b>${esc(o.name)}</b></span>${o.num ? `<span class="pil3">${esc(o.num)}</span>` : ''}` }, () => setView(`<h1 class="sr">${esc(o.name)}</h1><div class="voicebox">${sayBtn(o.lines)} ${o.share || ''}${transcript(o.lines)}</div><div class="row" style="margin-top:1rem"><a class="btn danger" href="${o.back}">${o.hang || '☏ Raccrocher'}</a>${o.links || ''}</div>`, o.name)); bindShare();
    if (!UI3.soft && LOC.autoVoice !== false) { const b = $('[data-say]', main); if (b) b.click(); if (w && !Voice.cur) says3(0, o.lines.map((l) => l.t).join(' ')); } return w;
  }
  views.call = (id) => { const c = G.calls.find((x) => x.id === id); if (!c) return go('#/phone/calls'); const here = !['out', 'call', 'vhf'].includes(c.kind); talk3({ lines: c.lines, name: c.name, num: c.num, live: here ? 'Sur place' : '☏ En ligne', tone: here ? 'warm' : null, back: here && G.loc[DEV.id] ? '#/place/' + G.loc[DEV.id] : '#/phone/calls', hang: here ? '← Revenir au lieu' : null, share: shareBtn3(c.id, c.name, c.a === DEV.id) }); };
  views.msg = (id) => { const m = messages().find((x) => x.id === id); if (!m || !forMe(m)) return go('#/phone'); const r = LOC.msgRead = LOC.msgRead || {}; if (!r[m.id]) { r[m.id] = 1; saveLoc(); setTimeout(updateChrome, 0); } const nm = m.fromName || spName(m.from) || m.from; talk3({ lines: m.lines, name: nm, num: m.num, live: m.kind === 'voice' ? '🔊 Message vocal' : '☏ En ligne', back: '#/phone', share: shareBtn3(m.id, nm, !!(m.to && ROLES.length)) }); };
  const openCall0 = openCall; openCall = (c) => { if (UI3.ok && speakers3(c.lines).length) go('#/call/' + c.id); else openCall0(c); };
  const ring0 = ring; ring = function (m) { ring0(m); const b = $('#rgOk'); if (!b || !UI3.ok || m.kind === 'video' || m.chief) return; b.onclick = () => { clearTimeout(ring.t); $('#ring').hidden = true; go('#/msg/' + m.id); }; };
  const msgHtml0 = msgHtml; msgHtml = (m) => (UI3.ok && ['call', 'voice'].includes(m.kind) && speakers3(m.lines).length ? msgHtml0(m).replace(/<\/div>$/, `<p><a class="btn ghost" href="#/msg/${esc(m.id)}">${m.kind === 'call' ? '☏ Revoir l’appel' : '☏ Réécouter, face à face'}</a></p></div>`) : msgHtml0(m));

  // Messages, appels, clavier, écoutes : le combiné posé sur le bureau, en gros plan.
  function handset3(f) {
    if (!UI3.ok || !G.act) return f(); if (!run3('vphone', (h) => `<div class="call3 desk3" id="call3"></div><div class="ph-body scroll3" id="phb3">${h}</div>`, f)) return; const w = deskWorld3({ clip: box3() }); if (!w) return; UI3.relay = () => { if ($('#call3')) S3.setClip(box3()); }; UI3.phone = null; S3.setHot([], null); UI3.sig = ''; S3.onPick = () => true; const a = w.anchors.phone; const v = w.phoneView || (w.phoneView = { target: a.p, yaw: -9, pitch: 26, fit: [0.5, 0.34], fov: 30, yawR: [-30, 30], pitchR: [6, 60] }); if (S3.cur !== v) S3.view(v, S3.still ? 0 : 420);
  }
  for (const k of ['phone', 'taps']) { const f = V0[k]; views[k] = (...a) => handset3(() => f(...a)); }

  // ---------- Les suspects : leurs figurines, alignées sur l'étagère du bureau ----------
  views.suspects = () => {
    if (!UI3.ok) return V0.suspects(); const nc = Object.values(G.interro).reduce((n, x) => n + ((x.contra || []).length), 0);
    if (!run3('v3', (h) => sheet3(h, { id: 'suspects', title: 'Suspects', sub: `${D.suspects.length} personnes · ${nc} contradiction${nc > 1 ? 's' : ''} relevée${nc > 1 ? 's' : ''}`, hud: back3('#/hub', 'Bureau') }), () => V0.suspects())) return;
    const w = deskWorld3(); if (!w) return; const v = w.figView || (w.figView = { target: [-0.16, 0.435, -0.42], yaw: 0, pitch: 24, fit: [0.99, 0.42], fov: 30, yawR: [-34, 34], pitchR: [2, 40], zoomR: [0.32, 1.05], pan: [0.42, 0.06, 0] }); if (S3.cur !== v) S3.view(v, S3.still ? 0 : 620);
    hot3(D.suspects.map((s, i) => { const p = w.points['fig' + i]; const c = (G.interro[s.id] || { contra: [] }).contra.length; const up = i % 2; return { id: s.id, p: [p[0], up ? p[1] + 0.028 : p[1] - 0.215, p[2] + (up ? 0 : 0.03)], always: true, cls: 'lb', title: `${s.name}, ${s.role}`, html: `<span class="chip3 ${c ? 'hot' : ''}">${esc(s.name.split(' ')[0])}${c ? `<b>${c}</b>` : ''}</span>` }; }), (sid) => { buzz([10]); go('#/s/' + sid); });
    S3.onPick = (id, hit) => { if (id !== 'suspects' || !hit) return true; const k = D.suspects.map((s, i) => [s, Math.abs(w.points['fig' + i][0] - hit.point.x)]).sort((a, b) => a[1] - b[1])[0]; if (k) go('#/s/' + k[0].id); return true; };
  };
  // La fiche d'un suspect : sa figurine se laisse tourner.
  views.suspect = (sid) => {
    const s = suspect(String(sid).toLowerCase()) || D.suspects.find((x) => x.code === String(sid).toUpperCase()); if (!s) return V0.suspect(sid); phone3({ ids: [s.id], who: `<span class="pil3"><b>${esc(s.name)}</b></span><span class="pil3">${s.age} ans</span>` }, () => V0.suspect(sid));
  };

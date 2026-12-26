  /* ======================================================================
     Extensions de jeu (insérées dans app.js à la construction, même portée).
     Voix, chrono, rôles, mémoire entre épisodes, téléphone de service, carte des lieux,
     scènes à zoomer, perquisition minutée, labo, journal télévisé, frise, carnet de théories,
     confrontations, film final. Tout est piloté par les données « ext » de l'épisode :
     une donnée absente désactive simplement la fonction.
     ====================================================================== */
  const XD = D.ext || {};
  const EXT_LISTS = ['scenes', 'items', 'lab', 'msgs', 'contacts', 'news', 'confront'];
  // Liste fusionnée : données publiques (acte I) + données déchiffrées des actes ouverts.
  function X(key) {
    const out = [...(XD[key] || [])];
    for (const n of [2, 3]) { const a = L.acts[n]; if (a && a.ext && a.ext[key]) out.push(...a.ext[key]); }
    return out;
  }
  const scene = (id) => X('scenes').find((s) => s.id === id);
  const item = (id) => X('items').find((s) => s.id === id);
  const labFor = (id) => X('lab').find((s) => s.item === id);
  const place = (id) => ((XD.map || {}).places || []).find((p) => p.id === id);
  const confrontation = (id) => X('confront').find((c) => c.id === id);
  const friseData = () => { for (const n of [3, 2, 1]) { const a = n === 1 ? { ext: XD } : L.acts[n]; if (a && a.ext && a.ext.frise) return a.ext.frise; } return null; };
  const digits = (s) => String(s || '').replace(/\D/g, '');
  const hm = (t) => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  // ---------- Repli du journal : état étendu ----------
  function extInit(g) {
    Object.assign(g, {
      go: {}, pauses: [], pausedAt: 0, chrono: false, costs: [], chronoBonus: 0, penaltyPts: 0, mem: null,
      tflags: {}, flagT: {}, items: {}, finds: {}, windows: {}, lab: {}, calls: [], shared: new Set(), peeks: [],
      loc: {}, frise: {}, theories: [], conf: {}, news: {}
    });
    plusInit(g);
  }
  function setFlag(g, f, t) { g.flags.add(f); if (g.flagT[f] == null || g.flagT[f] > t) g.flagT[f] = t; }
  // Indice disponible à l'instant t (les résultats du labo n'existent qu'une fois l'analyse terminée).
  function hasFlag(g, f, t = Date.now()) { return g.flags.has(f) || (g.tflags[f] != null && g.tflags[f] <= t); }
  function flagAt(g, f, t) { return (g.flagT[f] != null && g.flagT[f] <= t) || (g.tflags[f] != null && g.tflags[f] <= t); }
  // Minutes réelles écoulées depuis le début de l'acte I, hors pauses.
  function elapsed(g, t) {
    const st = g.go[1]; if (!st || t < st) return 0;
    let paused = 0;
    for (const [a, b] of g.pauses) { if (a >= t) continue; paused += Math.min(b == null ? t : b, t) - a; }
    return (t - st - paused) / 60000;
  }
  // Minutes « d'histoire » : temps écoulé + minutes consommées (VHF, retour négocié…).
  function storyMin(g, t) { let c = 0; for (const x of g.costs) if (x.t <= t) c += x.min; return elapsed(g, t) + c; }
  function chronoTotal(g) { return ((XD.chrono || {}).minutes || 0) + (g.chronoBonus || 0); }
  // Instant réel où la minute d'histoire `sm` est atteinte (recherche dichotomique ; null si pas de chrono).
  function timeAtSm(g, sm) {
    if (!g.chrono || !g.go[1]) return null;
    let lo = g.go[1], hi = g.go[1] + (sm + 24 * 60) * 60000;
    if (storyMin(g, hi) < sm) return null;
    for (let i = 0; i < 48; i++) { const mid = (lo + hi) / 2; if (storyMin(g, mid) >= sm) hi = mid; else lo = mid; }
    return hi;
  }
  // Conditions des données : { flag, notFlag, smLt, smGte, act, item, notItem, solved, chrono, noChrono }
  function cond(w, g, t) {
    if (!w) return true;
    const all = (v) => [].concat(v || []);
    if (all(w.flag).some((f) => !flagAt(g, f, t))) return false;
    if (all(w.notFlag).some((f) => flagAt(g, f, t))) return false;
    if (all(w.item).some((i) => !(g.items[i] && g.items[i].t <= t))) return false;
    if (all(w.notItem).some((i) => g.items[i] && g.items[i].t <= t)) return false;
    if (all(w.solved).some((z) => !g.solved[z])) return false;
    if (w.act && g.act < w.act) return false;
    if (w.chrono && !g.chrono) return false;
    if (w.noChrono && g.chrono) return false;
    // Sans chrono, le temps ne presse pas : ce qui « disparaît » au bout de N minutes reste disponible.
    if (w.smLt != null && g.chrono && storyMin(g, t) >= w.smLt) return false;
    if (w.smGte != null && (!g.chrono || storyMin(g, t) < w.smGte)) return false;
    if (w.mem && !memIs(g.mem, w.mem)) return false;
    return true;
  }
  function addItem(g, id, e) { if (!g.items[id]) g.items[id] = { a: e.a, t: e.t }; }
  function inWindow(g, sc, t) { return (g.windows[sc] || []).some(([a, b]) => t >= a && t <= b + 2000); }
  function dial(g, num, t) {
    const n = digits(num);
    const c = X('contacts').find((x) => digits(x.num) === n && (!x.act || g.act >= x.act));
    if (!c) return { known: false, name: num, lines: [{ sp: 'sys', t: 'Le numéro que vous avez composé n’est pas attribué. Vérifiez-le dans le dossier.' }] };
    const s = (c.scripts || []).find((x) => cond(x.when, g, t)) || { lines: [{ sp: 'sys', t: 'Pas de réponse.' }] };
    return { known: true, cid: c.id, name: c.name, lines: pickLines(s, g), sets: s.sets || [], cost: s.cost || 0, item: s.item || null };
  }
  function foldExt(g, e, name, feed) {
    const d = e.d || {};
    switch (e.k) {
      case 'go': if (!g.go[d.act]) g.go[d.act] = e.t; break;
      case 'pause': if (g.chrono && !g.pausedAt && g.go[1]) { g.pausedAt = e.t; g.pauses.push([e.t, null]); feed(e, `${name(e.a)} a mis l’enquête en pause : le chrono est arrêté pour tous.`, 'info'); } break;
      case 'resume': if (g.pausedAt) { g.pauses[g.pauses.length - 1][1] = e.t; g.pausedAt = 0; feed(e, `${name(e.a)} a relancé le chrono.`, 'info'); } break;
      case 'move': if (place(d.place)) g.loc[e.a] = d.place; break;
      case 'find': {
        const sc = scene(d.sc); const h = sc && sc.hot.find((x) => x.id === d.h); if (!h) break;
        if (sc.timed && !inWindow(g, d.sc, e.t)) break;
        const F = g.finds[d.sc] = g.finds[d.sc] || {}; if (F[d.h]) break;
        F[d.h] = { a: e.a, t: e.t };
        if (h.item) addItem(g, h.item, e);
        (h.sets || []).forEach((f) => setFlag(g, f, e.t));
        feed(e, `${name(e.a)} a relevé : ${h.label} (${sc.title}).`, 'find');
        break;
      }
      case 'search': {
        const sc = scene(d.sc); if (!sc || !sc.timed) break;
        const W = g.windows[d.sc] = g.windows[d.sc] || []; const last = W[W.length - 1];
        if (last && e.t < last[1]) break;
        const first = !W.length; const dur = (first ? sc.timed : (sc.retimed || sc.timed)) * 1000;
        W.push([e.t, e.t + dur, e.a]);
        if (!first) {
          const ng = XD.search || {};
          if (g.chrono) g.costs.push({ t: e.t, min: ng.min || 15, why: `retour négocié (${sc.title})` }); else g.penaltyPts += ng.pts || 5;
          feed(e, `${name(e.a)} a négocié un retour sur place (${sc.title}) : ${Math.round(dur / 60000)} min de plus${g.chrono ? `, −${ng.min || 15} min au chrono` : `, −${ng.pts || 5} pts`}.`, 'gate');
        } else feed(e, `${name(e.a)} a lancé la perquisition : ${sc.title}. ${Math.round(dur / 60000)} minutes, pas une de plus.`, 'gate');
        break;
      }
      case 'sample': { if (!item(d.item) || g.items[d.item]) break; addItem(g, d.item, e); feed(e, `${name(e.a)} a effectué un prélèvement : ${item(d.item).name}.`, 'find'); break; }
      case 'lab': {
        const lb = labFor(d.item); if (!lb || !g.items[d.item] || g.lab[d.item]) break;
        const ready = e.t + lb.delay * 60000; g.lab[d.item] = { a: e.a, t: e.t, ready };
        (lb.sets || []).forEach((f) => { if (g.tflags[f] == null || g.tflags[f] > ready) g.tflags[f] = ready; });
        feed(e, `${name(e.a)} a envoyé « ${item(d.item).name} » au labo : résultat dans ${lb.delay} min.`, 'lab');
        break;
      }
      case 'call': {
        const r = dial(g, d.num, e.t);
        g.calls.push({ id: e.id, a: e.a, t: e.t, kind: 'out', num: d.num, ...r });
        (r.sets || []).forEach((f) => setFlag(g, f, e.t));
        if (r.cost) g.costs.push({ t: e.t, min: r.cost, why: r.name });
        if (r.item) addItem(g, r.item, e);
        if (r.known) feed(e, `${name(e.a)} a appelé ${r.name}.`, 'call');
        break;
      }
      case 'action': {
        const pl = place(d.place); const ac = pl && (pl.actions || []).find((x) => x.id === d.id);
        if (!ac || !cond(ac.when, g, e.t) || (ac.once !== false && g.calls.some((c) => c.action === ac.id))) break;
        g.calls.push({ id: e.id, a: e.a, t: e.t, kind: ac.kind || 'meet', action: ac.id, name: ac.name, lines: pickLines(ac, g), num: null });
        (ac.sets || []).forEach((f) => setFlag(g, f, e.t));
        if (ac.cost) g.costs.push({ t: e.t, min: ac.cost, why: ac.label });
        if (ac.item) addItem(g, ac.item, e);
        feed(e, `${name(e.a)} — ${ac.feed || ac.label}.`, ac.cost ? 'gate' : 'call');
        break;
      }
      case 'share': if (!g.shared.has(d.id)) { g.shared.add(d.id); feed(e, `${name(e.a)} a partagé avec l’équipe : ${String(d.label || 'un message').slice(0, 80)}.`, 'show'); } break;
      case 'peek': g.peeks.push({ a: e.a, t: e.t, role: d.role }); feed(e, `${name(e.a)} a consulté l’information secrète du rôle ${(roleDef(d.role) || {}).name || d.role} (joueur absent).`, 'info'); break;
      case 'fset': (g.frise[d.p] = g.frise[d.p] || {})[d.s] = String(d.v || '').slice(0, 20); break;
      case 'theory': g.theories.push({ id: e.id, a: e.a, t: e.t, act: g.act || 1, txt: String(d.txt || '').slice(0, 400), sus: String(d.sus || ''), votes: {} }); feed(e, `${name(e.a)} a ajouté une théorie au carnet.`, 'theory'); break;
      case 'tvote': { const th = g.theories.find((x) => x.id === d.th); if (th) th.votes[e.a] = Math.max(-1, Math.min(1, +d.v || 0)); break; }
      case 'press': foldPress(g, e, name, feed); break;
      case 'newstry': {
        const N = g.news[d.act] = g.news[d.act] || { tries: 0, ok: false }; if (N.ok) break;
        N.tries++; if (d.ok) { N.ok = true; N.first = N.tries === 1; N.by = e.a; feed(e, `${name(e.a)} a trié le journal télévisé : les fausses informations sont démasquées${N.first ? ' du premier coup' : ''}.`, 'solve'); }
        break;
      }
      default: foldPlus(g, e, name, feed); break;
    }
  }
  function foldPress(g, e, name, feed) {
    const d = e.d || {}; const c = confrontation(d.c); if (!c || (c.act || 1) > g.act) return;
    const s = g.conf[d.c] = g.conf[d.c] || { r: 0, log: [], used: {}, miss: 0, done: false };
    if (s.done || d.r !== s.r) return;
    const rd = c.rounds[s.r]; const o = rd && rd.opts[d.o]; if (!o) return;
    const key = s.r + ':' + d.o; if (s.used[key]) return;
    s.log.push({ press: o.t, by: name(e.a) });
    if (o.requires && !o.requires.every((f) => hasFlag(g, f, e.t))) { s.log.push({ sys: c.tooEarly || 'Vous n’avez encore rien pour étayer ce point. Revenez avec une preuve.' }); return; }
    s.used[key] = true;
    (o.reply || []).forEach((r) => s.log.push({ ...r }));
    if (o.ok) {
      (o.sets || []).forEach((f) => setFlag(g, f, e.t));
      s.r++; if (s.r >= c.rounds.length) { s.done = true; feed(e, `${name(e.a)} a fait céder la confrontation « ${c.title} ».`, 'contra'); }
      else feed(e, `${name(e.a)} a relevé une contradiction pendant la confrontation « ${c.title} ».`, 'contra');
    } else s.miss++;
  }

  // ---------- Rôles ----------
  const ROLES = (XD.roles && XD.roles.list) || [];
  const roleDef = (id) => ROLES.find((r) => r.id === id);
  function rolesOf(pid, n = teamSize()) {
    if (!ROLES.length) return [];
    if (n <= 1 || pid === 'solo') return ROLES.map((r) => r.id);
    const m = XD.roles.map && XD.roles.map[n] && XD.roles.map[n][pid];
    return m || (roleDef(pid) ? [pid] : []);
  }
  const myRoles = () => rolesOf(myProfile());
  const holdersOfRole = (rid) => Object.entries(G.players).filter(([, p]) => rolesOf(p.profile).includes(rid)).map(([a]) => a);
  const hasPower = (pw) => !ROLES.length || teamSize() <= 1 || myRoles().some((r) => (roleDef(r).power || []).includes(pw));
  const powerRole = (pw) => ROLES.find((r) => (r.power || []).includes(pw));
  // Action réservée à un rôle : les autres peuvent agir à sa place si le joueur est absent (jamais de blocage).
  async function needPower(pw) {
    if (hasPower(pw)) return true;
    const r = powerRole(pw); if (!r) return true;
    const who = holdersOfRole(r.id).map((a) => G.players[a].name);
    return confirmDlg(`Cette action revient au rôle ${r.name}${who.length ? ` (${who.join(', ')})` : ''}.`, 'Agir à sa place', `<p class="small mut">Demandez-le-lui de vive voix. Si ce joueur est absent, vous pouvez agir à sa place.</p>`);
  }

  // ---------- Mémoire entre épisodes ----------
  const MEMK = 'ns-memory-v1';
  function memStore() { try { return JSON.parse(localStorage.getItem(MEMK)) || {}; } catch { return {}; } }
  // Ce que ce téléphone sait des enquêtes précédentes : mémoire enregistrée, sinon relecture des parties sauvegardées.
  function memDetect() {
    const m = memStore(); const out = {};
    for (const e of D.episodes || []) {
      if (e.current) continue; const k = 'ep' + e.num;
      if (m[k]) { out[k] = m[k]; continue; }
      if (!e.storage) continue;
      try {
        const gm = JSON.parse(localStorage.getItem(e.storage + '-game-v1')); if (!gm || !gm.log || !gm.log.length) continue;
        const acc = gm.log.filter((x) => x.k === 'accuse').sort((a, b) => a.t - b.t);
        const wrong = [...new Set(acc.filter((x) => x.d && x.d.res && !x.d.res.qui).map((x) => x.d.ans.qui))];
        out[k] = { played: true, solved: acc.some((x) => x.d && x.d.res && x.d.res.qui), wrong, src: 'partie' };
      } catch { /* partie illisible */ }
    }
    return out;
  }
  function memSave(rec) { const m = memStore(); m['ep' + (D.episodes || []).find((e) => e.current)?.num] = rec; try { localStorage.setItem(MEMK, JSON.stringify(m)); } catch { /* */ } }
  // Prédicats : « ep2:solved », « ep2:clean » (résolue sans accusation rejetée), « ep2:wrong:ines », « ep2:none ».
  function memIs(mem, pred) {
    const [ep, what, arg] = String(pred).split(':'); const r = (mem || {})[ep];
    if (what === 'none') return !r || !r.played;
    if (!r || !r.played) return false;
    if (what === 'played') return true;
    if (what === 'solved') return !!r.solved;
    if (what === 'clean') return !!r.solved && !(r.wrong || []).length;
    if (what === 'wrong') return (r.wrong || []).includes(arg);
    return false;
  }
  function memBonus(mem) { let b = 0; for (const x of ((XD.memory || {}).bonus || [])) if (memIs(mem, x.if)) b += x.min; return b; }
  // Variantes de texte selon la mémoire : [{ if: 'ep2:wrong:ines', lines | text }, …, { lines | text } (par défaut)]
  function pickLines(obj, g) {
    if (obj.variants) { const v = obj.variants.find((x) => !x.if || memIs(g.mem, x.if)) || obj.variants[obj.variants.length - 1]; return v.lines || [{ sp: obj.from || 'sys', t: v.text }]; }
    return obj.lines || (obj.text ? [{ sp: obj.from || 'sys', t: obj.text }] : []);
  }

  // ---------- Voix (synthèse vocale) ----------
  const SAY = new Map(); let sayN = 0;
  const Voice = {
    cur: null,
    ok: () => 'speechSynthesis' in window,
    params(sp) {
      const v = (XD.voices || {})[sp]; let h = 0; for (const c of String(sp)) h = (h * 31 + c.charCodeAt(0)) % 997;
      return Object.assign({ pitch: 0.8 + (h % 40) / 100, rate: 0.95 + (h % 12) / 100, v: h }, v || {});
    },
    play(lines, btn, box) {
      if (!this.ok()) { toast('Lecture vocale indisponible sur ce navigateur : lisez la transcription.'); return; }
      if (this.cur && this.cur.btn === btn) { this.stop(); return; }
      this.stop(); stopSpeech(); this.cur = { btn };
      if (btn) btn.textContent = '■ Arrêter';
      const vs = voicesFr(); const rows = box ? $$('[data-ln]', box) : [];
      lines.forEach((ln, i) => {
        const u = new SpeechSynthesisUtterance(strip(ln.t).replace(/\[[^\]]*\]/g, '')); u.lang = 'fr-FR';
        const p = this.params(ln.sp); u.pitch = p.pitch; u.rate = p.rate; if (vs.length) u.voice = vs[p.v % vs.length];
        u.onstart = () => { rows.forEach((x) => x.classList.remove('speaking')); if (rows[i]) rows[i].classList.add('speaking'); };
        if (i === lines.length - 1) u.onend = () => { if (this.cur && this.cur.btn === btn) this.stop(); };
        speechSynthesis.speak(u);
      });
    },
    stop() { if (this.ok()) speechSynthesis.cancel(); if (this.cur && this.cur.btn) this.cur.btn.textContent = '▶ Écouter'; this.cur = null; $$('.speaking').forEach((x) => x.classList.remove('speaking')); }
  };
  function sayBtn(lines, label = '▶ Écouter') { const k = 's' + (++sayN); SAY.set(k, lines); return `<button class="btn say" type="button" data-say="${k}">${label}</button>`; }
  const spName = (sp) => { if (sp === 'sys') return ''; const s = suspect(sp); if (s) return s.name; const v = (XD.voices || {})[sp]; return (v && v.name) || sp; };
  function transcript(lines) { return `<div class="transcript">${lines.map((l) => `<p data-ln>${spName(l.sp) ? `<b>${esc(spName(l.sp))} :</b> ` : ''}${l.t}</p>`).join('')}</div>`; }
  function extBind() {
    $$('[data-say]', document).forEach((b) => { if (b._b) return; b._b = 1; b.onclick = () => Voice.play(SAY.get(b.dataset.say) || [], b, b.closest('.voicebox')); });
    $$('[data-until]', document).forEach(tickUntil);
  }
  function tickUntil(el) { const end = +el.dataset.until; const r = Math.max(0, Math.ceil((end - Date.now()) / 1000)); el.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; }

  // ---------- Chrono ----------
  function chrono(now = Date.now()) {
    if (!G.chrono) return null;
    const C = XD.chrono; const total = chronoTotal(G);
    if (!G.go[1]) return { started: false, total };
    const sm = storyMin(G, now); const left = total - sm;
    const [h0, m0] = (C.start || '00:00').split(':').map(Number);
    const clock = (m) => { const t = h0 * 60 + m0 + Math.floor(m); return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
    return { started: true, sm, left, total, clock: clock(sm), clockOf: clock, paused: !!G.pausedAt, over: left <= 0, deadline: timeAtSm(G, total) };
  }
  function chronoTop() {
    const c = chrono(); if (!c || !c.started) return '';
    return ` · <span class="ctop ${c.over ? 'over' : c.left < 30 ? 'hot' : ''}" title="Heure de l’enquête">${c.paused ? '⏸' : '⏱'} ${c.over ? 'parti' : c.clock}</span>`;
  }
  function chronoPill() {
    const c = chrono(); if (!c) return '';
    if (!c.started) return `<span class="chrono">⏱ ${esc((XD.chrono || {}).label || 'Chrono')} : ${Math.floor(c.total / 60)} h ${String(c.total % 60).padStart(2, '0')}</span>`;
    if (c.over) return `<span class="chrono over">⏱ ${esc((XD.chrono.end || {}).short || 'Délai dépassé')}</span>`;
    const l = Math.max(0, Math.ceil(c.left)); return `<span class="chrono ${c.left < 30 ? 'hot' : ''}">${c.paused ? '⏸' : '⏱'} ${c.clock} · ${Math.floor(l / 60)} h ${String(l % 60).padStart(2, '0')}</span>`;
  }

  // ---------- Téléphone de service ----------
  function deliverAt(m, now) {
    const tr = m.trig || {};
    if (m.act && G.act < m.act) return null;
    let base = null;
    if (tr.sm != null) base = timeAtSm(G, tr.sm);
    else if (tr.flag) base = G.flagT[tr.flag] ?? G.tflags[tr.flag] ?? null;
    else if (tr.solved) base = G.solved[tr.solved] ? G.solved[tr.solved].t : null;
    else if (tr.item) base = G.items[tr.item] ? G.items[tr.item].t : null;
    else if (tr.lab) base = G.lab[tr.lab] ? G.lab[tr.lab].ready : null;
    else base = G.go[m.act || 1] ?? null;
    if (base == null) return null;
    const at = base + (tr.after || 0) * 60000;
    if (m.when && !cond(m.when, G, at)) return null;
    return at;
  }
  function messages(now = Date.now()) {
    const out = [];
    for (const m of X('msgs')) { const at = deliverAt(m, now); if (at != null && at <= now) out.push({ ...m, at, lines: pickLines(m, G) }); }
    return out.sort((a, b) => a.at - b.at);
  }
  const forMe = (m) => !m.to || G.shared.has(m.id) || myRoles().includes(m.to) || teamSize() <= 1 || !ROLES.length;
  const myCalls = () => G.calls.filter((c) => c.a === DEV.id || G.shared.has(c.id));
  function unreadPhone() { return messages().filter((m) => forMe(m) && !(LOC.msgRead || {})[m.id]).length; }
  function storyTime(t) { const c = chrono(t); return c && c.started ? c.clockOf(storyMin(G, t)) : hm(t); }
  function msgHtml(m) {
    const exclusive = m.to && teamSize() > 1 && ROLES.length && !G.shared.has(m.id);
    const head = `<div class="ph-h"><b>${esc(m.fromName || spName(m.from) || m.from)}</b> <span class="small mut">${esc(m.num || '')} · ${storyTime(m.at)}${m.to && teamSize() > 1 ? ` · ${esc((roleDef(m.to) || {}).name || '')}` : ''}</span></div>`;
    const share = exclusive ? `<button class="btn ghost" data-share="${esc(m.id)}" data-label="${esc((m.fromName || m.from) + ' (' + (m.kind === 'sms' ? 'SMS' : 'message') + ')')}">Montrer à l’équipe</button>` : '';
    if (m.kind === 'sms') return `<div class="phmsg sms">${head}<div class="m in">${m.lines.map((l) => l.t).join('<br>')}</div>${share}</div>`;
    if (m.kind === 'video') return `<div class="phmsg voicebox">${head}<p class="small mut">📹 Appel vidéo</p><a class="btn primary" href="#/autopsy/${esc(m.autopsy)}">Rejoindre l’appel vidéo</a>${transcript(m.lines)}</div>`;
    const lab = m.kind === 'call' ? '📞 Appel reçu' : '🔊 Message vocal';
    return `<div class="phmsg voicebox">${head}<p class="small mut">${lab}</p>${sayBtn(m.lines)} ${share}${transcript(m.lines)}</div>`;
  }
  function callHtml(c) {
    const shareable = teamSize() > 1 && !G.shared.has(c.id) && c.a === DEV.id;
    const title = c.kind === 'out' ? `Appel sortant · ${esc(c.num)}` : c.kind === 'vhf' ? 'Radio VHF' : c.kind === 'call' ? 'Appel téléphonique' : 'Sur place';
    return `<div class="phmsg voicebox"><div class="ph-h"><b>${esc(c.name)}</b> <span class="small mut">${title} · ${storyTime(c.t)} · ${esc(pnameCap(c.a))}</span></div>${c.lines.length > 1 || c.known !== false ? sayBtn(c.lines) : ''} ${shareable ? `<button class="btn ghost" data-share="${esc(c.id)}" data-label="${esc(c.name)}">Montrer à l’équipe</button>` : ''}${transcript(c.lines)}</div>`;
  }
  views.phone = (tab) => {
    tab = tab || 'msg';
    const ms = messages().filter(forMe);
    const read = LOC.msgRead = LOC.msgRead || {}; let ch = false; if (tab === 'msg') for (const m of ms) if (!read[m.id]) { read[m.id] = 1; ch = true; } if (ch) { saveLoc(); setTimeout(updateChrome, 0); }
    let body = '';
    if (tab === 'msg') body = ms.length ? [...ms].reverse().map(msgHtml).join('') : '<p class="mut">Aucun message pour l’instant. Les SMS, appels et messages vocaux arrivent ici pendant la partie.</p>';
    if (tab === 'calls') { const cs = myCalls(); body = cs.length ? [...cs].reverse().map(callHtml).join('') : '<p class="mut">Aucun appel passé.</p>'; }
    if (tab === 'dial') body = `<form id="dialf" class="card"><label for="num">Numéro (relevé dans une pièce, un SMS…)</label><input id="num" class="code" type="tel" inputmode="tel" autocomplete="off" maxlength="20" placeholder="06 39 98 …">
      <div class="keypad dial">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '📞'].map((k) => `<button type="button" data-dk="${k}" aria-label="${k === '⌫' ? 'Effacer' : k === '📞' ? 'Appeler' : k}">${k}</button>`).join('')}</div>
      <button class="btn primary block">Appeler</button><p class="small mut">Chaque appel est entendu par vous seul : racontez-le à l’équipe, ou montrez la transcription.</p></form>`;
    setView(`<h1>${esc((XD.phone || {}).title || 'Téléphone de service')}</h1>${chronoPill() ? `<p>${chronoPill()}</p>` : ''}
      <div class="ptabs three" role="tablist">${[['msg', 'Messages'], ['calls', 'Appels'], ['dial', 'Clavier']].map(([k, l]) => `<button role="tab" aria-selected="${k === tab}" data-pt="${k}">${l}</button>`).join('')}</div>
      <div role="tabpanel">${body}</div>`, 'Téléphone');
    $$('[data-pt]').forEach((b) => b.onclick = () => go('#/phone/' + b.dataset.pt));
    bindShare();
    const f = $('#dialf'); if (!f) return;
    $$('[data-dk]').forEach((b) => b.onclick = () => { const k = b.dataset.dk; const i = $('#num'); if (k === '⌫') i.value = i.value.slice(0, -1); else if (k === '📞') f.requestSubmit(); else if (i.value.length < 20) i.value += k; });
    f.onsubmit = (e) => {
      e.preventDefault(); const v = $('#num').value.trim(); if (digits(v).length < 4) return toast('Numéro incomplet.');
      $('#num').blur(); const ev = emit('call', { num: v });
      setTimeout(() => { const c = G.calls.find((x) => ev && x.id === ev.id); if (c) openCall(c); }, 60);
    };
  };
  function openCall(c) {
    openDialog(`<div class="voicebox"><h2>📞 ${esc(c.name)}</h2>${sayBtn(c.lines)}${transcript(c.lines)}</div>`);
    extBind(); const b = $('#dlg [data-say]'); if (b && LOC.autoVoice !== false) b.click();
  }
  function bindShare() { $$('[data-share]').forEach((b) => b.onclick = async () => { if (await confirmDlg('Montrer ce message à toute l’équipe ?', 'Montrer')) emit('share', { id: b.dataset.share, label: b.dataset.label }); }); }
  // Appel entrant : le téléphone « sonne » (vibration et écran d'appel), une seule fois par appareil.
  function ring(m) {
    let r = $('#ring'); if (!r) { r = document.createElement('div'); r.id = 'ring'; r.setAttribute('role', 'alertdialog'); document.body.appendChild(r); }
    r.innerHTML = `<div class="ring-in"><div class="ring-ico" aria-hidden="true">${m.kind === 'video' ? '📹' : '📞'}</div><p class="small mut">${m.kind === 'video' ? 'Appel vidéo entrant' : 'Appel entrant'}</p><h2>${esc(m.fromName || spName(m.from))}</h2><p class="mut">${esc(m.num || '')}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="rgOk">Décrocher</button><button class="btn danger" id="rgNo">Ignorer</button></div></div>`;
    r.hidden = false; buzz([400, 200, 400, 200, 400]);
    clearTimeout(ring.t); ring.t = setTimeout(() => { if (!r.hidden) { r.hidden = true; toast('Appel manqué : retrouvez-le dans le téléphone de service.'); } }, 30000);
    $('#rgOk').focus();
    $('#rgOk').onclick = () => { clearTimeout(ring.t); r.hidden = true; if (m.kind === 'video') { go(m.crack ? '#/crack/' + m.crack : '#/autopsy/' + m.autopsy); return; } if (m.chief) { go('#/chief/' + m.chief); return; } openDialog(`<div class="voicebox"><h2>📞 ${esc(m.fromName || spName(m.from))}</h2>${sayBtn(m.lines)}${transcript(m.lines)}</div>`); extBind(); const b = $('#dlg [data-say]'); if (b && LOC.autoVoice !== false) b.click(); };
    $('#rgNo').onclick = () => { r.hidden = true; toast('Appel manqué : retrouvez-le dans le téléphone de service.'); };
  }

  // ---------- Notifications liées au temps (messages, labo, perquisition, chrono) ----------
  let lastChronoRefresh = 0;
  function extTick() {
    if (!G.act || !GAME.gid) return;
    const now = Date.now();
    const seen = LOC.msgSeen = LOC.msgSeen || {}; let dirtyLoc = false; let fresh = false;
    for (const m of messages(now)) {
      if (!forMe(m) || seen[m.id]) continue;
      seen[m.id] = now; dirtyLoc = true; fresh = true;
      if (now - m.at > 10 * 60000) continue; // ancien : pas de sonnerie à la reprise
      if ((m.kind === 'call' || m.kind === 'video') && !$('#dlg').open) ring(m);
      else { toast(`${m.kind === 'sms' ? '✉ SMS' : '🔊 Message vocal'} — ${strip(m.fromName || spName(m.from))}`); buzz([80, 60, 80]); }
    }
    const labSeen = LOC.labSeen = LOC.labSeen || {};
    for (const [it, r] of Object.entries(G.lab)) if (r.ready <= now && !labSeen[it]) { labSeen[it] = 1; dirtyLoc = true; fresh = true; if (now - r.ready < 10 * 60000) { toast(`🧪 Résultat du labo : ${strip((item(it) || {}).name || it)}`); buzz([60, 40, 60]); } }
    if (dirtyLoc) saveLoc();
    const pill = $('#chronoPill'); if (pill) pill.innerHTML = chronoPill();
    const top = $('#chronoTop'); if (top && G.chrono) top.innerHTML = chronoTop();
    $$('[data-until]').forEach(tickUntil);
    // Fin d'une fenêtre de perquisition, arrivée d'un message, résultat : rafraîchir l'écran courant.
    const closing = Object.values(G.windows).some((W) => W.some(([, b]) => b <= now && b > now - 1500))
      || [...document.querySelectorAll('[data-until]')].some((el) => +el.dataset.until <= now && +el.dataset.until > now - 1500); // fin d'un déchiffrement, d'une analyse…
    if (fresh || closing) { updateChrome(); refreshSoft(); }
    else if (G.chrono && now - lastChronoRefresh > 30000 && /^#\/(hub|map|place)/.test(location.hash)) { lastChronoRefresh = now; refreshSoft(); }
  }
  setInterval(extTick, 1000);

  // ---------- Carte des lieux ----------
  function placeLock(p, now = Date.now()) {
    if (p.act && G.act < p.act) return { locked: true, why: `Accessible à l’acte ${ROMAN[p.act]}.`, hard: true };
    const lk = p.lock; if (!lk) return { locked: false };
    if (lk.flag && !hasFlag(G, lk.flag, now)) return { locked: true, why: lk.text, hard: true };
    if (lk.item && !G.items[lk.item]) return { locked: true, why: lk.text, hard: true };
    if (lk.role && !hasPower(lk.role) && !(LOC.over && LOC.over[p.id])) return { locked: true, why: lk.text, role: lk.role };
    return { locked: false };
  }
  views.map = () => {
    const M = XD.map; if (!M) return go('#/hub');
    const who = {}; for (const [a, l] of Object.entries(G.loc)) (who[l] = who[l] || []).push(a);
    const pls = M.places.filter((p) => !p.hidden);
    setView(`<h1>${esc(M.title || 'Carte des lieux')}</h1>${chronoPill() ? `<p>${chronoPill()}</p>` : ''}<p class="small mut">Touchez un lieu pour vous y rendre : examiner, fouiller, rencontrer. Les lieux 🔒 s’ouvrent avec une clé, un mandat ou un rôle.</p>
      <div class="mapbox"><div class="mapsvg">${M.svg}</div>${pls.map((p) => { const lk = placeLock(p); const here = who[p.id] || []; return `<a class="mpin ${lk.locked ? 'lk' : ''} ${here.includes(DEV.id) ? 'me' : ''}" href="#/place/${p.id}" style="left:${(p.x / M.w * 100).toFixed(2)}%;top:${(p.y / M.h * 100).toFixed(2)}%" aria-label="${esc(p.name)}${lk.locked ? ' (fermé)' : ''}"><span class="mdot">${lk.locked ? '🔒' : esc(p.icon || '●')}</span><span class="mlab">${esc(p.short || p.name)}</span>${here.length ? `<span class="mwho">${here.map((a) => esc((G.players[a] || {}).name || '?').slice(0, 1).toUpperCase()).join('')}</span>` : ''}</a>`; }).join('')}</div>
      <h2>Lieux</h2><ul class="list">${pls.map((p) => { const lk = placeLock(p); const here = (who[p.id] || []).map((a) => pname(a)); return `<li><a class="item ${lk.locked ? 'locked' : ''}" href="#/place/${p.id}"><span class="tag">${lk.locked ? '🔒' : esc(p.icon || '●')}</span><span class="grow"><b>${esc(p.name)}</b><span class="sub">${lk.locked ? esc(lk.why || 'Fermé') : esc(p.sub || '')}${here.length ? ` · ici : ${esc(here.join(', '))}` : ''}</span></span></a></li>`; }).join('')}</ul>`, 'Carte');
  };
  views.place = (id) => {
    const p = place(id); if (!p) return go('#/map');
    const lk = placeLock(p); const now = Date.now();
    const here = G.loc[DEV.id] === id;
    const acts = (p.actions || []).filter((a) => cond(a.when, G, now) && !(a.once !== false && G.calls.some((c) => c.action === a.id)));
    const done = (p.actions || []).filter((a) => G.calls.some((c) => c.action === a.id));
    const scs = X('scenes').filter((s) => s.place === id && (s.act || 1) <= G.act);
    const samples = X('items').filter((i) => i.sample === id && (i.act || 1) <= G.act);
    const pcs = (p.pieces || []).filter((pid) => D.index.some((i) => i.id === pid && i.act <= G.act));
    setView(`<a class="btn ghost" href="#/map">← Carte</a><h1>${esc(p.name)}</h1>${chronoPill() ? `<p>${chronoPill()}</p>` : ''}<div class="card"><p>${p.desc}</p></div>
      ${lk.locked ? `<div class="notmine"><p>🔒 ${esc(lk.why || 'Lieu fermé.')}</p>${lk.role ? '<button class="btn" id="lkOvr">Joueur absent ? Entrer quand même</button>' : ''}</div>` : `
      <div class="row" style="margin:.8rem 0">${here ? '<span class="pill ok">Vous êtes ici</span>' : '<button class="btn primary" id="moveBtn">Je me rends ici</button>'}</div>
      ${scs.length ? `<h2>Examiner</h2><ul class="list">${scs.map((s) => { const n = Object.keys(G.finds[s.id] || {}).length; return `<li><a class="item" href="#/scene/${s.id}"><span class="tag">${s.timed ? '⏱' : '🔍'}</span><span class="grow"><b>${esc(s.title)}</b><span class="sub">${s.timed ? `Perquisition minutée : ${Math.round(s.timed / 60)} min` : 'Photo à zoomer'} · ${n} constatation${n > 1 ? 's' : ''}</span></span></a></li>`; }).join('')}</ul>` : ''}
      ${samples.length ? `<h2>Prélèvements</h2><ul class="list">${samples.map((i) => `<li class="item"><span class="grow"><b>${esc(i.name)}</b><span class="sub">${G.items[i.id] ? 'Prélevé' : esc(i.where || '')}</span></span>${G.items[i.id] ? '<a class="btn ghost" href="#/items">Voir</a>' : `<button class="btn primary" data-sample="${i.id}">Prélever</button>`}</li>`).join('')}</ul>` : ''}
      ${acts.length ? `<h2>Sur place</h2><div class="stack">${acts.map((a) => `<button class="btn block ${a.cost ? '' : 'primary'}" data-act="${a.id}">${esc(a.label)}${a.cost ? ` (−${a.cost} min)` : ''}</button>`).join('')}</div>` : ''}
      ${done.length ? `<p class="small mut" style="margin-top:.6rem">Déjà fait ici : ${done.map((a) => esc(a.label)).join(' · ')} (voir le téléphone de service, onglet Appels).</p>` : ''}`}
      ${pcs.length ? `<h2>Pièces liées</h2><ul class="list">${pcs.map((pid) => `<li><a class="item" href="#/p/${pid}"><span class="tag">${pid}</span><span class="grow">${(piece(pid) || {}).title || ''}</span></a></li>`).join('')}</ul>` : ''}`, p.name);
    const mb = $('#moveBtn'); if (mb) mb.onclick = () => emit('move', { place: id });
    const ov = $('#lkOvr'); if (ov) ov.onclick = async () => { if (await needPower(p.lock.role)) { LOC.over = LOC.over || {}; LOC.over[id] = 1; saveLoc(); emit('move', { place: id }); } };
    $$('[data-sample]').forEach((b) => b.onclick = async () => { if (await needPower('morgue')) emit('sample', { item: b.dataset.sample }); });
    $$('[data-act]').forEach((b) => b.onclick = async () => {
      const a = (p.actions || []).find((x) => x.id === b.dataset.act);
      if (a.power && !(await needPower(a.power))) return;
      if (a.cost && !(await confirmDlg(`${a.label} : cela coûte ${a.cost} minutes au chrono.`, 'Confirmer'))) return;
      const ev = emit('action', { place: id, id: a.id });
      setTimeout(() => { const c = G.calls.find((x) => ev && x.id === ev.id); if (c) openCall(c); }, 60);
    });
  };

  // ---------- Scènes à zoomer et perquisition minutée ----------
  views.scene = (id) => {
    const s = scene(id); if (!s || (s.act || 1) > G.act) return setView('<h1>Lieu inaccessible</h1><a class="btn" href="#/map">← Carte</a>');
    const p = place(s.place); const lk = p ? placeLock(p) : { locked: false };
    if (lk.locked) return go('#/place/' + s.place);
    const now = Date.now(); const W = G.windows[id] || []; const last = W[W.length - 1];
    const open = !s.timed || (last && now <= last[1]);
    const F = G.finds[id] || {};
    const found = s.hot.filter((h) => F[h.id]);
    let head = '';
    if (s.timed) {
      if (!W.length) head = `<div class="notmine"><p><b>Perquisition minutée.</b> ${esc(s.intro || '')} Dès que vous entrez, vous avez <b>${Math.round(s.timed / 60)} minutes</b> réelles, pour toute l’équipe. Ensuite la porte se referme : ce qui n’a pas été vu ne pourra être revu qu’en négociant un retour.</p><button class="btn primary" id="srch">Entrer et lancer le chrono (${Math.round(s.timed / 60)} min)</button></div>`;
      else if (open) head = `<div class="searchbar" role="timer"><b>Perquisition en cours</b> — temps restant <span data-until="${last[1]}"></span></div>`;
      else { const ng = XD.search || {}; head = `<div class="notmine"><p><b>La porte s’est refermée.</b> ${found.length}/${s.hot.length} constatation${s.hot.length > 1 ? 's' : ''}. ${esc(s.closed || '')}</p><button class="btn" id="nego">Négocier un retour (${Math.round((s.retimed || s.timed) / 60)} min, ${G.chrono ? `−${ng.min || 15} min au chrono` : `−${ng.pts || 5} pts`})</button></div>`; }
    }
    setView(`<a class="btn ghost" href="#/place/${s.place}">← ${esc((p || {}).name || 'Lieu')}</a><h1>${esc(s.title)}</h1>${head}
      ${open && s.dark ? torchStage(s) : ''}
      ${open && !s.dark ? `<p class="small mut">Pincez ou utilisez + / − pour zoomer, faites glisser pour vous déplacer. Touchez un détail pour le relever : certains ne se voient que de très près.</p>
      <div class="stage" id="stage" tabindex="0" aria-label="Photo à explorer : ${esc(s.title)}"><div class="canvas" id="cvs">${s.svg}<svg class="hotlayer" viewBox="0 0 ${s.w} ${s.h}" aria-hidden="true">${found.map((h) => `<circle cx="${h.x}" cy="${h.y}" r="${Math.max(h.r, 10)}"/>`).join('')}</svg></div></div>
      <div class="row zoombar"><button class="btn" id="zin" aria-label="Zoomer">＋</button><button class="btn" id="zout" aria-label="Dézoomer">－</button><button class="btn ghost" id="zreset">Vue d’ensemble</button><span class="small mut" id="zl">×1</span></div>` : ''}
      <h2>Constatations (${found.length}${s.timed ? '/' + s.hot.length : ''})</h2>
      ${found.length ? `<ul class="list">${found.map((h) => `<li class="item"><span class="grow"><b>${esc(h.label)}</b><span class="sub">${h.text}${h.item ? ` · scellé : <a href="#/items">${esc((item(h.item) || {}).name || h.item)}</a>` : ''} · relevé par ${esc(pname(F[h.id].a))}</span></span></li>`).join('')}</ul>` : '<p class="mut small">Rien de relevé pour l’instant.</p>'}`, s.title);
    const sb = $('#srch'); if (sb) sb.onclick = async () => { if (await needPower('chef')) emit('search', { sc: id }); };
    const nb = $('#nego'); if (nb) nb.onclick = async () => { if (await confirmDlg('Négocier un retour sur place avec l’avocat ?', 'Négocier')) emit('search', { sc: id }); };
    if (open) { if (s.dark) bindTorch(s); else bindStage(s); }
  };
  function bindStage(s) {
    const st = $('#stage'); const cv = $('#cvs'); if (!st) return;
    const v = views.scene.v && views.scene.v.id === s.id ? views.scene.v : (views.scene.v = { id: s.id, k: 1, x: 0, y: 0 });
    const maxK = s.maxZoom || 6;
    const apply = () => { v.k = Math.max(1, Math.min(maxK, v.k)); const W = st.clientWidth, H = st.clientHeight; const cw = W * v.k, ch = (W * s.h / s.w) * v.k; v.x = Math.min(0, Math.max(W - cw, v.x)); v.y = Math.min(0, Math.max(Math.min(0, H - ch), v.y)); cv.style.width = cw + 'px'; cv.style.transform = `translate(${v.x}px,${v.y}px)`; $('#zl').textContent = '×' + v.k.toFixed(1); };
    const zoomAt = (f, cx, cy) => { const k0 = v.k; v.k = Math.max(1, Math.min(maxK, v.k * f)); const r = v.k / k0; v.x = cx - (cx - v.x) * r; v.y = cy - (cy - v.y) * r; apply(); };
    apply();
    $('#zin').onclick = () => zoomAt(1.6, st.clientWidth / 2, st.clientHeight / 2);
    $('#zout').onclick = () => zoomAt(1 / 1.6, st.clientWidth / 2, st.clientHeight / 2);
    $('#zreset').onclick = () => { v.k = 1; v.x = 0; v.y = 0; apply(); };
    st.onwheel = (e) => { e.preventDefault(); const r = st.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.25 : 0.8, e.clientX - r.left, e.clientY - r.top); };
    const pts = new Map(); let moved = 0; let pinch = null;
    st.onpointerdown = (e) => { st.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; refresh.lock = true; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) }; } };
    st.onpointermove = (e) => {
      if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); const r = st.getBoundingClientRect(); zoomAt(d / pinch.d, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); pinch.d = d; moved += 10; return; }
      const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; moved += Math.abs(dx) + Math.abs(dy); v.x += dx; v.y += dy; apply();
    };
    const up = (e) => {
      if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
      if (!pts.size) { refresh.lock = false; if (moved < 8) tapAt(s, e.clientX, e.clientY, v.k); if (dirty) setTimeout(refresh, 50); }
    };
    st.onpointerup = up; st.onpointercancel = (e) => { pts.delete(e.pointerId); refresh.lock = false; };
    st.onkeydown = (e) => { const k = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key]; if (k) { e.preventDefault(); v.x += k[0]; v.y += k[1]; apply(); } if (e.key === '+') zoomAt(1.4, st.clientWidth / 2, st.clientHeight / 2); if (e.key === '-') zoomAt(1 / 1.4, st.clientWidth / 2, st.clientHeight / 2); };
  }
  function tapAt(s, cx, cy, k) {
    const svgEl = $('#cvs > svg'); if (!svgEl) return;
    const r = svgEl.getBoundingClientRect(); const x = (cx - r.left) / r.width * s.w; const y = (cy - r.top) / r.height * s.h;
    const F = G.finds[s.id] || {};
    const h = s.hot.map((q) => ({ q, d: Math.hypot(q.x - x, q.y - y) })).filter((o) => o.d <= o.q.r + 6 / k * (s.w / r.width) * k).sort((a, b) => a.d - b.d)[0];
    if (!h) return;
    if (F[h.q.id]) { toast(`Déjà relevé : ${h.q.label}`); return; }
    if (k < (h.q.zoom || 1)) { toast('Quelque chose attire votre œil… Approchez-vous (zoomez) pour l’examiner.'); return; }
    emit('find', { sc: s.id, h: h.q.id }); toast(`Relevé : ${h.q.label}`); buzz([40]);
  }

  // ---------- Scellés, prélèvements et labo ----------
  views.items = () => {
    const ids = Object.keys(G.items).filter((i) => item(i)).sort((a, b) => G.items[a].t - G.items[b].t);
    const now = Date.now();
    setView(`<h1>Scellés et labo</h1><p class="small mut">Objets relevés sur les lieux, prélèvements de l’IML, documents saisis. Envoyez une pièce au labo : le résultat arrive après un vrai délai (${[...new Set(X('lab').map((l) => l.delay))].sort((a, b) => a - b).join(', ')} min). Pendant ce temps, enquêtez !</p>
      ${ids.length ? `<ul class="list">${ids.map((i) => { const it = item(i); const lb = labFor(i); const r = G.lab[i]; return `<li class="card itemcard"><h3>${esc(it.name)}</h3>${it.svg ? `<div class="zoomable ill">${it.svg}</div>` : ''}<p>${it.desc}</p><p class="small mut">Relevé par ${esc(pname(G.items[i].a))} · ${storyTime(G.items[i].t)}</p>
        ${lb ? (r ? (r.ready <= now ? `<div class="labres"><b>🧪 Résultat du labo — ${esc(lb.title)}</b><p>${lb.result}</p></div>` : `<p class="pill warn">🧪 Au labo — résultat dans <span data-until="${r.ready}"></span></p>`) : `<button class="btn primary" data-lab="${i}">Envoyer au labo (${lb.delay} min)</button>`) : ''} ${sixItemBtn(i)}</li>`; }).join('')}</ul>` : '<p class="mut">Aucun scellé pour l’instant. Examinez les lieux depuis la carte.</p>'}`, 'Scellés et labo');
    $$('[data-lab]').forEach((b) => b.onclick = () => { emit('lab', { item: b.dataset.lab }); toast('Envoyé au labo.'); });
  };

  // ---------- Journal télévisé ----------
  const newsOf = (act) => X('news').find((n) => n.act === +act);
  views.news = (act) => {
    act = +act || G.act; const N = newsOf(act); if (!N) return go('#/hub');
    const st = G.news[act] || { tries: 0, ok: false };
    setView(`<div class="tv voicebox"><div class="tv-top"><span class="tv-logo">${esc(N.channel)}</span><span class="tv-live">● ÉDITION SPÉCIALE</span></div>
      <div class="tv-screen">${N.svg || ''}<div class="tv-lower"><b>${esc(N.anchor)}</b> · ${esc(N.title)}</div></div>
      <div class="tv-ticker"><span>${N.ticker.map(esc).join('  ◆  ')}</span></div>
      <div class="row" style="margin:.6rem 0">${sayBtn(N.lines, '▶ Regarder l’édition')}</div>${transcript(N.lines)}</div>
      <h2>Démêler le vrai du faux</h2><p class="small mut">Le journaliste mélange des faits établis et des rumeurs. Cochez les affirmations <b>fausses</b> d’après vos pièces. Juste du premier coup : +${(XD.bonus || {}).news || 3} pts.</p>
      ${st.ok ? `<div class="card"><p class="feedback ok">✓ Tri validé${st.first ? ' du premier coup' : ''} par ${esc(pname(st.by))}.</p><ul>${N.claims.map((c) => `<li>${c.false ? '<b class="bad">Faux</b>' : '<b class="ok">Vrai</b>'} — ${c.t} <span class="small mut">${c.why}</span></li>`).join('')}</ul></div>` : `
      <form id="nf" class="card"><fieldset class="opts"><legend class="sr">Affirmations</legend>${N.claims.map((c, i) => `<label class="opt"><input type="checkbox" name="cl" value="${i + 1}"> <span>${c.t}</span></label>`).join('')}</fieldset>
      <button class="btn primary block" style="margin-top:.8rem">Valider le tri pour l’équipe</button><p class="feedback" id="fb" role="alert"></p><p class="small mut">Essais : ${st.tries}</p></form>`}
      <a class="btn ghost" href="${LOC.signalDone[G.act] ? '#/hub' : '#/signal'}" style="margin-top:1rem">← Retour</a>`, N.title);
    const f = $('#nf'); if (!f) return;
    f.onsubmit = async (e) => {
      e.preventDefault(); const ans = $$('input[name=cl]:checked', f).map((x) => x.value).sort((a, b) => a - b).join(',');
      const ok = (await puzzleHash('news' + act, ans || '0')) === N.hash;
      emit('newstry', { act, ok });
      if (!ok) { $('#fb').textContent = 'Le tri n’est pas juste. Vérifiez chaque affirmation pièce en main.'; $('#fb').className = 'feedback bad'; }
    };
  };

  // ---------- Frise : reconstitution minute par minute ----------
  function friseReport(fr, now = Date.now()) {
    const out = {}; const issues = [];
    const placeName = (v) => (fr.places.find((p) => p.id === v) || {}).name || v;
    const avail = (pr) => pr && (pr.act || 1) <= G.act && (!pr.flags || pr.flags.some((f) => hasFlag(G, f, now))) && (!pr.items || pr.items.some((i) => G.items[i]));
    for (const pe of fr.people) {
      const row = G.frise[pe.id] || {}; let prev = null;
      fr.slots.forEach((sl, si) => {
        const v = row[sl]; const cell = (fr.cells[pe.id] || {})[sl] || {}; let res = null;
        if (v) {
          const pr = [].concat(cell.proof || []).find(avail);
          const cl = cell.claim && (cell.claim.act || 1) <= G.act ? cell.claim : null;
          if (pr) {
            if (v === pr.place) res = { s: 'ok', t: `Tient : ${pr.text}` };
            else if (cl && v === cl.place) { res = { s: 'lie', t: `${pe.name} ment : sa déclaration (${cl.src}) le place ici, mais ${pr.text}` }; issues.push(res.t); }
            else { res = { s: 'bad', t: `Ne tient pas : ${pr.text}` }; issues.push(`${pe.name} à ${sl} — ${res.t}`); }
          } else if (cl && v === cl.place) res = { s: 'claim', t: `Selon sa propre déclaration (${cl.src}), non vérifiée.` };
          else res = { s: 'open', t: 'Rien ne le prouve ni ne l’exclut pour l’instant.' };
          if (prev && prev.v && prev.v !== v && fr.travel) {
            const need = (fr.travel[prev.v] || {})[v] ?? (fr.travel[v] || {})[prev.v];
            const gap = (toMin(sl) - toMin(fr.slots[prev.si]));
            if (need != null && need > gap) { const t = `Trajet impossible : ${placeName(prev.v)} → ${placeName(v)} demande ${need} min, il n’y en a que ${gap}.`; res = { s: 'bad', t }; issues.push(`${pe.name} — ${t}`); }
          }
          prev = { v, si };
        }
        (out[pe.id] = out[pe.id] || {})[sl] = res;
      });
    }
    const goal = fr.goal.every((pid) => fr.slots.every((sl) => (G.frise[pid] || {})[sl] === ((fr.cells[pid] || {})[sl] || {}).truth));
    return { out, issues, goal };
  }
  const toMin = (s) => { const [h, m] = s.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
  views.frise = () => {
    const fr = friseData(); if (!fr) return setView('<h1>Frise de la soirée</h1><p class="mut">La reconstitution sera disponible plus tard dans l’enquête.</p>');
    const rep = friseReport(fr); const show = views.frise.check;
    const ico = { ok: '✓', lie: '⚠', bad: '✗', claim: '≈', open: '?' };
    setView(`<h1>Frise de la soirée</h1><p class="small mut">${fr.intro} Placez chaque personne, créneau par créneau (commun à toute l’équipe), puis touchez « Vérifier ». Le jeu dit ce qui tient, ce qui est impossible, et qui ment.${(XD.bonus || {}).frise ? ` Quand ${fr.goal.map((g) => esc(fr.people.find((p) => p.id === g).name)).join(', ')} sont entièrement juste${fr.goal.length > 1 ? 's' : ''} : +${XD.bonus.frise} pts.` : ''}</p>
      <div class="scrollx"><table class="frise"><thead><tr><th scope="col">Personne</th>${fr.slots.map((s) => `<th scope="col">${esc(s.replace(':', ' h '))}</th>`).join('')}</tr></thead><tbody>
      ${fr.people.map((pe) => `<tr><th scope="row">${esc(pe.name)}</th>${fr.slots.map((sl) => { const v = (G.frise[pe.id] || {})[sl] || ''; const r = show && rep.out[pe.id][sl]; return `<td class="${r ? 'fr-' + r.s : ''}"><select data-fp="${pe.id}" data-fs="${sl}" aria-label="${esc(pe.name)} à ${sl}"><option value="">—</option>${fr.places.map((p) => `<option value="${p.id}" ${v === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>${r ? `<span class="fr-ico" title="${esc(strip(r.t))}">${ico[r.s]}</span>` : ''}</td>`; }).join('')}</tr>`).join('')}
      </tbody></table></div>
      <div class="row" style="margin:.8rem 0"><button class="btn primary" id="frck">Vérifier la frise</button>${rep.goal ? '<span class="pill ok">La frise tient !</span>' : ''}</div>
      ${show ? `<div class="card"><h3>Ce que dit le dossier</h3>${fr.people.map((pe) => { const items = fr.slots.map((sl) => ({ sl, r: rep.out[pe.id][sl] })).filter((x) => x.r && x.r.s !== 'open'); return items.length ? `<p><b>${esc(pe.name)}</b></p><ul>${items.map((x) => `<li class="fr-${x.r.s}">${x.sl} — ${ico[x.r.s]} ${x.r.t}</li>`).join('')}</ul>` : ''; }).join('') || '<p class="mut">Remplissez des cases pour obtenir un verdict.</p>'}</div>` : ''}`, 'Frise');
    $$('[data-fp]').forEach((s) => s.onchange = () => { refresh.lock = true; emit('fset', { p: s.dataset.fp, s: s.dataset.fs, v: s.value }); refresh.lock = false; s.blur(); });
    $('#frck').onclick = () => { views.frise.check = true; refresh(); };
  };

  // ---------- Carnet de théories ----------
  views.carnet = () => {
    const ths = [...G.theories].sort((a, b) => b.t - a.t);
    const score = (th) => Object.values(th.votes).reduce((a, b) => a + b, 0);
    setView(`<h1>Carnet d’enquête</h1><p class="small mut">Écrivez vos théories : qui, comment, pourquoi. Chacun peut voter pour ou contre. À la fin, le jeu montre qui avait vu juste, et depuis quand.</p>
      <form id="thf" class="card"><label for="tht">Ma théorie</label><textarea id="tht" maxlength="400" rows="3" placeholder="Je pense que… parce que… (citez les pièces : A05, B07)"></textarea>
      <label for="ths">Suspect principal de cette théorie</label><select id="ths"><option value="">— Aucun en particulier —</option>${D.suspects.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>
      <button class="btn primary block" style="margin-top:.6rem">Ajouter au carnet</button></form>
      <h2>Théories (${ths.length})</h2>${ths.length ? `<ul class="list">${ths.map((th) => { const my = th.votes[DEV.id] || 0; return `<li class="card"><p class="small mut">${esc(pnameCap(th.a))} · acte ${ROMAN[th.act]} · ${hm(th.t)}${th.sus ? ` · vise <b>${esc((suspect(th.sus) || {}).name || th.sus)}</b>` : ''}</p><p>${linkify(th.txt)}</p>
        <div class="row"><button class="btn ${my === 1 ? 'primary' : ''}" data-tv="${th.id}" data-v="${my === 1 ? 0 : 1}" aria-pressed="${my === 1}">👍</button><button class="btn ${my === -1 ? 'danger' : ''}" data-tv="${th.id}" data-v="${my === -1 ? 0 : -1}" aria-pressed="${my === -1}">👎</button><span class="pill">${score(th) > 0 ? '+' : ''}${score(th)}</span>
        <span class="small mut">${Object.entries(th.votes).filter(([, v]) => v).map(([a, v]) => `${esc(pname(a))} ${v > 0 ? '👍' : '👎'}`).join(' · ')}</span></div></li>`; }).join('')}</ul>` : '<p class="mut">Le carnet est vide.</p>'}`, 'Carnet');
    $('#thf').onsubmit = (e) => { e.preventDefault(); const t = $('#tht').value.trim(); if (t.length < 5) return toast('Écrivez votre théorie.'); emit('theory', { txt: t, sus: $('#ths').value }); $('#tht').value = ''; $('#tht').blur(); };
    $$('[data-tv]').forEach((b) => b.onclick = () => emit('tvote', { th: b.dataset.tv, v: +b.dataset.v }));
  };
  function rightTheories(culprit) {
    const firstBy = {};
    for (const th of [...G.theories].sort((a, b) => a.t - b.t)) if (th.sus === culprit && !firstBy[th.a]) firstBy[th.a] = th;
    return Object.values(firstBy);
  }

  // ---------- Confrontations ----------
  views.confront = (id) => {
    const c = confrontation(id); if (!c || (c.act || 1) > G.act) return go('#/suspects');
    const s = G.conf[id] || { r: 0, log: [], used: {}, done: false };
    const A = suspect(c.a), B = suspect(c.b);
    const rd = c.rounds[s.r];
    const lines = (r) => [{ sp: c.a, t: r.a }, { sp: c.b, t: r.b }];
    setView(`<h1>Confrontation</h1><p class="mut">${esc(c.title)}</p>
      <div class="vs"><div class="ph">${A.portrait}<b>${esc(A.name)}</b></div><div class="vs-x">face à</div><div class="ph">${B.portrait}<b>${esc(B.name)}</b></div></div>
      <div class="card"><p>${c.intro}</p></div>
      <div class="chat voicebox" id="chat">${c.rounds.slice(0, s.r + (s.done ? 0 : 1)).map((r, i) => `<div class="bubble them"><span class="by">${esc(A.name)}</span>${r.a}</div><div class="bubble them alt"><span class="by">${esc(B.name)}</span>${r.b}</div>${s.log.filter((x) => x.r === i).map(confBubble).join('')}`).join('')}${s.log.filter((x) => x.r == null).map(confBubble).join('')}</div>
      ${s.done ? `<div class="card"><p class="feedback ok">✓ ${c.outro}</p></div>` : `<div class="row">${sayBtn(lines(rd), '▶ Écouter l’échange')}</div><h2>Sur quoi appuyer ?</h2><div class="qlist">${rd.opts.map((o, i) => `<button class="qbtn" data-press="${i}" ${s.used[s.r + ':' + i] ? 'disabled' : ''}>${o.t}</button>`).join('')}</div>`}
      <a class="btn ghost" href="#/suspects" style="margin-top:1rem">← Suspects</a>`, 'Confrontation');
    $$('[data-press]').forEach((b) => b.onclick = () => { emit('press', { c: id, r: s.r, o: +b.dataset.press }); setTimeout(scrollChat, 40); });
  };
  function confBubble(x) {
    if (x.press) return `<div class="bubble me">${x.by ? `<span class="by">${esc(x.by)}</span>` : ''}${x.press}</div>`;
    if (x.sys) return `<div class="bubble sys">${esc(x.sys)}</div>`;
    const s = suspect(x.sp); return `<div class="bubble them ${x.sp && suspect(x.sp) ? '' : 'alt'}">${s ? `<span class="by">${esc(s.name)}</span>` : ''}${x.contra ? '<span class="flag contra">Contradiction</span><br>' : ''}${x.t}</div>`;
  }

  // ---------- Rôle et information secrète ----------
  views.role = () => {
    if (!ROLES.length) return go('#/hub');
    const mine = myRoles(); const rev = views.role.rev || {};
    setView(`<h1>${mine.length > 1 ? 'Vos rôles' : 'Votre rôle'}</h1><p class="small mut">Chaque rôle détient une information que personne d’autre n’a. Elle ne se transmet pas par l’application : <b>dites-la à voix haute</b> au bon moment.</p>
      ${mine.map((r) => { const R = roleDef(r); return `<div class="card rolecard"><h3>${esc(R.icon)} ${esc(R.name)}</h3><p>${R.brief}</p>${(R.power || []).length ? `<p class="small mut">Pouvoirs : ${R.powerText || ''}</p>` : ''}
        ${rev[r] ? `<div class="secret"><b>🔒 Information secrète</b><p>${R.secret}</p></div>` : `<button class="btn primary" data-rev="${r}">Afficher mon information secrète</button>`}</div>`; }).join('')}
      ${teamSize() > 1 ? `<h2>Les autres rôles</h2><ul class="list">${ROLES.filter((r) => !mine.includes(r.id)).map((r) => { const who = holdersOfRole(r.id).map((a) => G.players[a].name); return `<li class="item"><span class="tag">${esc(r.icon)}</span><span class="grow"><b>${esc(r.name)}</b><span class="sub">${who.length ? esc(who.join(', ')) : 'pas encore pris'}</span></span><button class="btn ghost" data-peek="${r.id}">Joueur absent ?</button></li>`; }).join('')}</ul>` : ''}`, 'Rôle');
    $$('[data-rev]').forEach((b) => b.onclick = () => { (views.role.rev = rev)[b.dataset.rev] = 1; refresh(); });
    $$('[data-peek]').forEach((b) => b.onclick = async () => {
      if (!(await confirmDlg('Consulter l’information secrète d’un autre rôle ?', 'Consulter', '<p class="small mut">À réserver au cas où ce joueur est absent : sinon, demandez-lui de vous la dire. L’équipe en sera informée.</p>'))) return;
      emit('peek', { role: b.dataset.peek }); const R = roleDef(b.dataset.peek); openDialog(`<h2>${esc(R.icon)} ${esc(R.name)}</h2><div class="secret"><b>🔒 Information secrète</b><p>${R.secret}</p></div>`);
    });
  };

  // ---------- Score : primes et pénalités des extensions ----------
  function extScore(F) {
    const B = XD.bonus || {}; const parts = [];
    const nb = Object.values(G.news).filter((n) => n.ok && n.first).length * (B.news || 3); if (nb) parts.push([`Journal télévisé trié du premier coup`, nb]);
    const fr = friseData(); if (fr && B.frise && friseReport(fr).goal) parts.push(['Frise de la soirée juste', B.frise]);
    if (G.penaltyPts) parts.push(['Retours négociés en perquisition', -G.penaltyPts]);
    const c = chrono(F ? F.t : Date.now());
    if (c && c.started && c.deadline && F && F.t > c.deadline) parts.push([(XD.chrono.end || {}).label || 'Délai dépassé', -((XD.chrono.end || {}).penalty || 15)]);
    return [...parts, ...plusScore()];
  }

  // ---------- Film final : la nuit rejouée ----------
  function teamErrors(fr) {
    const E = L.epi; const errs = {}; const add = (tag, kind, txt) => (errs[tag] = errs[tag] || []).push({ kind, txt });
    const A = D.accusation; const all = [...G.accusations, ...(G.final ? [G.final] : [])];
    for (const q of A.questions) {
      const wrongs = [...new Set(all.filter((x) => x.ans && x.ans[q.id] && x.ans[q.id] !== E.answers[q.id]).map((x) => x.ans[q.id]))];
      for (const w of wrongs) { const by = all.find((x) => x.ans && x.ans[q.id] === w); add('acc:' + q.id, 'bad', `Votre équipe avait répondu : « ${accFill((q.choices.find((c) => c[0] === w) || [, w])[1], by && by.ans.qui)} ».`); }
      if (!wrongs.length && G.final) add('acc:' + q.id, 'ok', 'Votre équipe avait vu juste.');
    }
    if (fr) for (const pe of fr.people) for (const sl of fr.slots) { const v = (G.frise[pe.id] || {})[sl]; const tr = ((fr.cells[pe.id] || {})[sl] || {}).truth; if (v && tr && v !== tr) add(`frise:${pe.id}:${sl}`, 'bad', `Votre frise plaçait ${pe.name} à « ${(fr.places.find((p) => p.id === v) || {}).name || v} » à ${sl}.`); }
    for (const [z, n] of Object.entries(G.hints)) if (n) add('hint:' + z, 'info', `${n} indice${n > 1 ? 's' : ''} utilisé${n > 1 ? 's' : ''} sur « ${(puzzle(z) || {}).title || z} ».`);
    for (const s of X('scenes').filter((x) => x.timed)) { const miss = s.hot.filter((h) => !(G.finds[s.id] || {})[h.id]); if (miss.length && (G.windows[s.id] || []).length) add('search:' + s.id, 'bad', `Non relevé pendant la perquisition : ${miss.map((h) => h.label).join(', ')}.`); }
    for (const w of ((E.replay || {}).witnesses || [])) { const met = hasFlag(G, w.flag); const late = w.late && hasFlag(G, w.late); if (met && late) add('witness:' + w.id, 'bad', w.lateText); else if (!met) add('witness:' + w.id, 'bad', w.missText); else add('witness:' + w.id, 'ok', w.okText); }
    const c = chrono(G.final ? G.final.t : Date.now()); if (c && c.deadline && G.final && G.final.t > c.deadline) add('chrono', 'bad', (XD.chrono.end || {}).text || 'Le délai était dépassé.');
    else if (c && G.final) add('chrono', 'ok', `Accusation portée à ${c.clockOf(storyMin(G, G.final.t))}, ${esc((XD.chrono.okText || 'avant le départ'))}.`);
    plusErrors(add);
    return errs;
  }
  views.film = () => {
    if (!L.epi || !L.epi.replay) return go('#/epilogue');
    const R = L.epi.replay; const fr = friseData(); const errs = teamErrors(fr);
    const i = Math.max(0, Math.min(R.frames.length - 1, views.film.i || 0)); views.film.i = i;
    const f = R.frames[i]; const last = i === R.frames.length - 1;
    // Les remarques qu'aucune image ne porte (procès, autopsie, carnet…) s'affichent sur la dernière.
    const placed = new Set(R.frames.flatMap((x) => x.tags || []));
    const notes = (f.tags || []).flatMap((t) => errs[t] || []).concat(last ? Object.keys(errs).filter((t) => !placed.has(t)).flatMap((t) => errs[t]) : []);
    const right = G.final ? rightTheories(L.epi.answers.qui) : [];
    setView(`<h1 class="sr">${esc(R.title)}</h1><div class="film voicebox" aria-live="polite">
      <div class="film-screen"><div class="film-img kb${i % 4}">${f.svg}</div><div class="film-time">${esc(f.t)}</div><div class="film-sub" data-ln>${f.narr}</div></div>
      ${notes.length ? `<div class="film-notes">${notes.map((n) => `<p class="fn-${n.kind}">${n.kind === 'bad' ? '✗ Erreur de l’équipe' : n.kind === 'ok' ? '✓ Vu juste' : 'ℹ'} — ${esc(n.txt)}</p>`).join('')}</div>` : ''}
      <div class="row film-ctl"><button class="btn" id="fprev" ${i ? '' : 'disabled'} aria-label="Plan précédent">◀</button><button class="btn primary" id="fplay">${views.film.auto ? '⏸ Pause' : '▶ Lecture'}</button><button class="btn" id="fnext" ${last ? 'disabled' : ''} aria-label="Plan suivant">▶</button><span class="small mut">Plan ${i + 1}/${R.frames.length}</span></div></div>
      ${last ? `<div class="card"><h3>Générique</h3><p>${R.credits || ''}</p>${right.length ? `<p><b>Avaient vu juste dans le carnet :</b> ${right.map((th) => `${esc(pnameCap(th.a))} (acte ${ROMAN[th.act]})`).join(', ')}.</p>` : '<p class="small mut">Aucune théorie du carnet ne désignait le coupable.</p>'}</div>` : ''}
      <div class="row" style="margin-top:1rem"><a class="btn" href="#/epilogue">Épilogue écrit</a><a class="btn ghost" href="#/result">Résultat</a></div>`, R.title);
    const step = (d) => { Voice.stop(); clearTimeout(views.film.t); views.film.i = Math.max(0, Math.min(R.frames.length - 1, i + d)); refresh(); };
    $('#fprev').onclick = () => { views.film.auto = false; step(-1); };
    $('#fnext').onclick = () => { views.film.auto = false; step(1); };
    $('#fplay').onclick = () => { views.film.auto = !views.film.auto; if (!views.film.auto) { Voice.stop(); clearTimeout(views.film.t); refresh(); } else play(); };
    const play = () => {
      refresh.lock = false; clearTimeout(views.film.t);
      const next = () => { if (!views.film.auto || !location.hash.startsWith('#/film')) return; if (last) { views.film.auto = false; refresh(); return; } views.film.i = i + 1; refresh(); };
      const dur = Math.max(5000, strip(f.narr).length * 65 + notes.length * 2500);
      if (Voice.ok() && voicesFr().length && LOC.autoVoice !== false) { const u = new SpeechSynthesisUtterance(strip(f.narr)); u.lang = 'fr-FR'; u.rate = 1; u.onend = () => { views.film.t = setTimeout(next, 900 + notes.length * 1800); }; speechSynthesis.cancel(); speechSynthesis.speak(u); views.film.t = setTimeout(next, dur + 8000); }
      else views.film.t = setTimeout(next, dur);
      $('#fplay').textContent = '⏸ Pause';
    };
    if (views.film.auto) play();
  };

  // ---------- Tableau de bord : entrées des extensions ----------
  function extHub() {
    const out = []; const now = Date.now();
    const li = (h, tag, t, sub, badge) => `<li><a class="item" href="${h}"><span class="tag">${tag}</span><span class="grow"><b>${t}</b><span class="sub">${sub}</span></span>${badge ? `<span class="pill warn">${badge}</span>` : ''}</a></li>`;
    if (XD.phone) { const u = unreadPhone(); out.push(li('#/phone', '☏', esc(XD.phone.title || 'Téléphone de service'), 'SMS, appels et messages vocaux reçus pendant la partie · clavier', u ? `${u} nouveau${u > 1 ? 'x' : ''}` : '')); }
    if (XD.map) out.push(li('#/map', '⌂', esc(XD.map.title || 'Carte des lieux'), `Se déplacer, examiner, fouiller${G.loc[DEV.id] ? ` · vous êtes : ${esc((place(G.loc[DEV.id]) || {}).name || '')}` : ''}`));
    if (X('items').length) { const pend = Object.values(G.lab).filter((r) => r.ready > now).length; out.push(li('#/items', '🧪', 'Scellés et labo', `${Object.keys(G.items).length} scellé(s) · ${Object.keys(G.lab).length} analyse(s)`, pend ? `${pend} en cours` : '')); }
    const N = newsOf(G.act); if (N) out.push(li('#/news/' + G.act, '📺', esc(N.title), (G.news[G.act] || {}).ok ? 'Tri validé' : 'Édition spéciale : vrai ou faux ?'));
    if (friseData()) out.push(li('#/frise', '⏳', 'Frise de la soirée', 'Placer chacun, minute par minute : qui ment ?'));
    for (const c of X('confront').filter((x) => (x.act || 1) <= G.act)) out.push(li('#/confront/' + c.id, '⚔', esc(c.title), (G.conf[c.id] || {}).done ? 'Terminée' : 'Interrogatoire croisé'));
    if (XD.carnet !== false) out.push(li('#/carnet', '✎', 'Carnet de théories', `${G.theories.length} théorie(s) · votes de l’équipe`));
    return out.join('') + plusHub();
  }
  function extHubTop() {
    let h = '';
    if (ROLES.length) { const rs = myRoles().map(roleDef); h += `<a class="card rolelink" href="#/role"><b>${rs.map((r) => esc(r.icon + ' ' + r.name)).join(' · ')}</b><span class="small mut"> — votre rôle et votre information secrète</span></a>`; }
    const c = chrono();
    if (c) h += `<div class="card chronocard"><div class="row"><span id="chronoPill">${chronoPill()}</span><span class="grow"></span>${c.started && !c.over ? `<button class="btn ghost" id="pauseBtn">${c.paused ? '▶ Reprendre' : '⏸ Pause'}</button>` : ''}</div><p class="small mut">${XD.chrono.text}${G.chronoBonus ? ` <b>+${G.chronoBonus} min</b> grâce à vos enquêtes précédentes.` : ''}${G.costs.length ? ` Minutes consommées : ${G.costs.map((x) => `${esc(x.why)} (−${x.min})`).join(', ')}.` : ''}</p></div>`;
    return h;
  }
  function bindExtHub() { const pb = $('#pauseBtn'); if (pb) pb.onclick = () => emit(G.pausedAt ? 'resume' : 'pause'); }
  function extDrawer() {
    const e = [];
    if (ROLES.length) e.push(['#/role', '★', 'Mon rôle']);
    if (XD.phone) e.push(['#/phone', '☏', (XD.phone.title || 'Téléphone de service') + (unreadPhone() ? ` (${unreadPhone()})` : '')]);
    if (XD.map) e.push(['#/map', '⌂', XD.map.title || 'Carte des lieux']);
    if (X('items').length) e.push(['#/items', '🧪', 'Scellés et labo']);
    if (friseData()) e.push(['#/frise', '⏳', 'Frise de la soirée']);
    if (XD.carnet !== false) e.push(['#/carnet', '✎', 'Carnet de théories']);
    return [...e, ...plusDrawer()];
  }

  // ---------- Création de partie : chrono facultatif et mémoire ----------
  function setupExtHtml() {
    let h = '';
    if (XD.chrono && XD.chrono.optional) h += `<label class="opt" style="margin-top:.8rem"><input type="checkbox" id="chronoOpt" ${XD.chrono.defaultOn ? 'checked' : ''}> <span><b>⏱ Chrono de pression</b><br><span class="small mut">${esc(XD.chrono.optionalText || 'Temps limité, avec une pénalité si le délai est dépassé.')}</span></span></label>`;
    const M = XD.memory; if (M && M.eps) {
      const det = memDetect();
      h += `<fieldset class="card" style="margin-top:.8rem"><legend><b>Mémoire des enquêtes précédentes</b></legend><p class="small mut">${esc(M.intro || 'Vos décisions passées reviennent dans cette enquête.')}</p>${M.eps.map((e) => { const r = det['ep' + e.ep]; const val = !r || !r.played ? 'none' : r.solved ? ((r.wrong || []).length ? 'wrong' : 'clean') : 'played'; return `<label for="mem${e.ep}">${esc(e.title)}${r ? ` <span class="pill ok">détecté sur ce téléphone</span>` : ''}</label><select id="mem${e.ep}" data-mem="${e.ep}">${[['none', 'Pas joué / je ne sais pas'], ['clean', 'Résolue, sans accusation rejetée'], ['wrong', 'Résolue après une ou plusieurs accusations rejetées'], ['played', 'Commencée ou abandonnée']].map(([v, l]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${l}</option>`).join('')}</select>
        ${e.suspects ? `<fieldset class="opts mwrong" data-mw="${e.ep}"><legend class="small">Suspects accusés à tort dans cette enquête</legend>${e.suspects.map(([id, nm]) => `<label class="opt"><input type="checkbox" value="${id}" ${(r && (r.wrong || []).includes(id)) ? 'checked' : ''}> <span>${esc(nm)}</span></label>`).join('')}</fieldset>` : ''}`; }).join('')}</fieldset>`;
    }
    return h;
  }
  function setupExtRead(root = document) {
    const out = {};
    const ch = $('#chronoOpt', root); if (ch) out.chrono = ch.checked;
    const M = XD.memory; if (M && M.eps) {
      const mem = {};
      for (const e of M.eps) { const v = ($(`#mem${e.ep}`, root) || {}).value || 'none'; if (v === 'none') continue; const wrong = $$(`[data-mw="${e.ep}"] input:checked`, root).map((x) => x.value); mem['ep' + e.ep] = { played: true, solved: v === 'clean' || v === 'wrong', wrong: v === 'wrong' ? (wrong.length ? wrong : ['?']) : wrong }; }
      out.mem = mem;
    }
    return out;
  }
  // Les réglages que le formulaire propose d'office : ceux d'une partie lancée par « Commencer l'enquête ».
  function setupDefaults() { const f = document.createElement('div'); f.innerHTML = setupExtHtml(); return setupExtRead(f); }

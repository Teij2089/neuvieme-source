/* La Neuvième Source — application compagnon connectée.
   Chaque action est un événement d'un journal partagé entre les téléphones de l'équipe (WebRTC).
   L'état de la partie est recalculé à partir de ce journal, dans le même ordre sur tous les appareils. */
(() => {
  'use strict';
  const D = window.NS_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const main = $('#main');
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9,]/g, '');
  const strip = (s) => String(s).replace(/<[^>]+>/g, '');
  const enc = new TextEncoder();
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const rid = (n = 8) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
  const ROMAN = ['', 'I', 'II', 'III'];
  const BASE = location.href.split('#')[0];
  // Textes propres à l'épisode (valeurs par défaut : épisode 1, « La Neuvième Source »)
  const UI = Object.assign({
    storage: 'ns', brand: ['Neuvième', 'Source'],
    device: 'Tablette de la victime', deviceShort: 'Tablette', deviceModel: 'Lynx Tab', battery: '18 %', deviceCode: 'TABLETTE', syncedWith: 'synchronisée avec le',
    healthCols: ['Heure', 'Pouls', 'Pas'],
    mail: 'Messagerie de la victime', mailMachine: 'Ordinateur du bureau de direction — Grands Thermes.', mailNotYet: 'L’ordinateur du bureau de direction n’a pas encore été exploité. Disponible à l’acte III.',
    goal: 'Identifier l’assassin d’Hélène Marsac, son complice, la manière, le lieu, l’heure, le mobile et la mise en scène.',
    audio: 'Répondeur', video: 'Vidéosurveillance', emblem: ''
  }, D.ui || {});
  const ICON_TABLET = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="17" r=".9" fill="currentColor"/></svg>';

  // ---------- Crypto ----------
  async function sha256(s) {
    const h = await crypto.subtle.digest('SHA-256', enc.encode(s));
    return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  async function decryptBlob(blob, password) {
    const base = await crypto.subtle.importKey('raw', enc.encode(norm(password)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: enc.encode(blob.s), iterations: D.kdfIter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(blob.iv) }, key, b64(blob.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }
  const puzzleHash = (id, answer) => sha256(`${D.salt}|${id}|${norm(answer)}`);
  const accHash = (qid, c) => sha256(`${D.salt}|acc|${qid}|${c}`);

  // ---------- Stockage ----------
  const K = { dev: UI.storage + '-dev-v1', game: UI.storage + '-game-v1', loc: UI.storage + '-local-v1' };
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage plein */ } };
  const DEV = read(K.dev, null) || { id: rid(6), name: '' };
  write(K.dev, DEV);
  const freshGame = () => ({ gid: null, log: [], seq: 0, lc: 0 });
  let GAME = read(K.game, freshGame());
  const freshLocal = () => ({ signalDone: {}, chatRead: 0, fs: '', tts: 1 });
  let LOC = Object.assign(freshLocal(), read(K.loc, {}));
  const saveGame = () => write(K.game, GAME);
  const VLABEL = `${D.release || ''} (${String(D.version).slice(0, 7)})`.trim();
  const saveLoc = () => write(K.loc, LOC);

  // ---------- Journal d'événements ----------
  const known = new Set(GAME.log.map((e) => e.id));
  function emit(k, d = {}) {
    if (!GAME.gid) return null;
    GAME.seq += 1; GAME.lc += 1;
    const ev = { id: `${DEV.id}:${GAME.seq}`, a: DEV.id, s: GAME.seq, t: Date.now(), lc: GAME.lc, k, d };
    GAME.log.push(ev); known.add(ev.id); saveGame();
    Net.broadcast([ev], null);
    rebuild();
    return ev;
  }
  function ingest(evs, from) {
    const fresh = [];
    for (const ev of evs) {
      if (!ev || !ev.id || known.has(ev.id)) continue;
      known.add(ev.id); GAME.log.push(ev); fresh.push(ev);
      GAME.lc = Math.max(GAME.lc, ev.lc || 0);
      if (ev.a === DEV.id) GAME.seq = Math.max(GAME.seq, ev.s);
    }
    if (!fresh.length) return;
    saveGame(); Net.broadcast(fresh, from); rebuild();
  }
  const have = () => { const h = {}; for (const e of GAME.log) h[e.a] = Math.max(h[e.a] || 0, e.s); return h; };
  const missingFor = (h) => GAME.log.filter((e) => e.s > (h[e.a] || 0));

  // ---------- Contenus déchiffrés ----------
  const L = { acts: { 1: D.act1 }, tablet: null, mail: null, epi: null, tried: {} };
  async function unlockFrom(codes) {
    const tryOne = async (key, blob, pass, setter) => {
      const tag = key + '|' + norm(pass);
      if (L.tried[tag]) return; L.tried[tag] = true;
      try { setter(await decryptBlob(blob, pass)); } catch { /* code erroné : ignoré */ }
    };
    const jobs = [];
    for (const n of [2, 3]) if (codes['acte' + n] && !L.acts[n]) jobs.push(tryOne('a' + n, D.locked[n], codes['acte' + n], (v) => { L.acts[n] = v; }));
    if (codes.tablette && D.locked.tablet && !L.tablet) jobs.push(tryOne('t', D.locked.tablet, codes.tablette, (v) => { L.tablet = v; }));
    if (codes.mdp && D.locked.mail && !L.mail) jobs.push(tryOne('m', D.locked.mail, codes.mdp, (v) => { L.mail = v; }));
    if (codes.epi && !L.epi) jobs.push(tryOne('e', D.locked.epi, codes.epi, (v) => { L.epi = v; }));
    if (codes.truth && !L.epi) jobs.push(tryOne('v', D.locked.epiTruth, codes.truth, (v) => { L.epi = v; }));
    await Promise.all(jobs);
  }

  const allPieces = () => Object.values(L.acts).flatMap((a) => a.pieces);
  const piece = (id) => allPieces().find((p) => p.id === id);
  const allPuzzles = () => Object.values(L.acts).flatMap((a) => a.puzzles);
  const puzzle = (id) => allPuzzles().find((z) => z.id === id);
  const suspect = (id) => D.suspects.find((s) => s.id === id);
  const profile = (id) => D.profiles.find((p) => p.id === id);
  function interroData(sid) {
    const base = D.act1.interro[sid]; const out = { ...base, nodes: [...base.nodes], presents: [...base.presents] };
    for (const n of [2, 3]) { const x = L.acts[n] && L.acts[n].interro[sid]; if (x) { out.nodes.push(...x.nodes); out.presents.push(...x.presents); } }
    return out;
  }

  // ---------- État dérivé (repli déterministe du journal) ----------
  let G = fold([]);
  function fold(log) {
    const g = {
      n: 0, creator: null, created: null, players: {}, act: 0, solved: {}, codes: {}, hints: {}, seen: new Set(), flags: new Set(), interro: {},
      marks: {}, board: { pos: {}, links: {}, notes: {}, removed: new Set() }, grants: {}, shown: new Set(), overrides: {}, requests: [],
      chat: [], feed: [], ready: {}, votes: {}, accusations: [], final: null, truth: false
    };
    extInit(g);
    const name = (a) => (g.players[a] && g.players[a].name) || 'Un enquêteur';
    const feed = (e, txt, kind = '') => g.feed.push({ t: e.t, a: e.a, txt, kind });
    const sorted = [...log].sort((x, y) => (x.lc - y.lc) || (x.a < y.a ? -1 : x.a > y.a ? 1 : x.s - y.s));
    for (const e of sorted) {
      const d = e.d || {};
      switch (e.k) {
        case 'setup': if (!g.creator) { g.creator = e.a; g.created = e.t; g.chrono = !!d.chrono; g.mem = d.mem || null; g.chronoBonus = g.chrono ? memBonus(g.mem) : 0; } g.n = d.n; if (!g.act) g.act = 1; break;
        case 'join': {
          const was = g.players[e.a];
          g.players[e.a] = { name: String(d.name || 'Enquêteur').slice(0, 24), profile: d.profile || (was && was.profile) || null, since: was ? was.since : e.t };
          if (!was) feed(e, `${name(e.a)} a rejoint l’enquête.`, 'join');
          else if (d.profile && was.profile !== d.profile) feed(e, `${name(e.a)} prend le profil ${profLabel(d.profile, g.n)}.`, 'join');
          break;
        }
        case 'seen': g.seen.add(d.p); break;
        case 'solve': {
          if (g.solved[d.z]) break;
          const z = puzzle(d.z);
          g.solved[d.z] = { a: e.a, t: e.t }; g.codes[d.z] = d.ans; setFlag(g, 'z:' + d.z, e.t);
          if (d.gate) { g.act = Math.max(g.act, d.gate); g.codes['acte' + d.gate] = d.ans; }
          feed(e, `${name(e.a)} a résolu « ${z ? z.title : d.z} ».`, d.gate ? 'gate' : 'solve');
          break;
        }
        case 'hint': { const c = g.hints[d.z] || 0; if (d.level === c && c < 3) { g.hints[d.z] = c + 1; feed(e, `${name(e.a)} a révélé l’indice ${c + 1} de « ${(puzzle(d.z) || {}).title || d.z} ».`, 'hint'); } break; }
        case 'ask': case 'present': foldInterro(g, e, name); break;
        case 'mark': (g.marks[d.s] = g.marks[d.s] || {})[d.c] = d.v; break;
        case 'pos': g.board.pos[d.id] = [d.x, d.y]; g.board.removed.delete(d.id); break;
        case 'link': g.board.links[e.id] = [d.from, d.to, String(d.l || '').slice(0, 40), e.a]; break;
        case 'unlink': delete g.board.links[d.link]; break;
        case 'relabel': if (g.board.links[d.link]) g.board.links[d.link] = [...g.board.links[d.link].slice(0, 2), String(d.l || '').slice(0, 40), ...g.board.links[d.link].slice(3)]; break;
        case 'clearlinks': g.board.links = {}; break;
        case 'note': g.board.notes[d.id] = String(d.txt || '').slice(0, 140); break;
        case 'remove': delete g.board.pos[d.id]; g.board.removed.add(d.id); for (const [k, l] of Object.entries(g.board.links)) if (l[0] === d.id || l[1] === d.id) delete g.board.links[k]; break;
        case 'give': (g.grants[d.p] = g.grants[d.p] || new Set()).add(d.to); g.requests.forEach((r) => { if (r.p === d.p && r.a === d.to) r.done = true; });
          feed(e, `${name(e.a)} a transmis la pièce ${d.p} à ${name(d.to)}.`, 'give'); break;
        case 'show': g.shown.add(d.p); g.requests.forEach((r) => { if (r.p === d.p) r.done = true; });
          feed(e, `${name(e.a)} a montré la pièce ${d.p} à toute l’équipe.`, 'show'); g.chat.push({ t: e.t, a: e.a, show: d.p }); break;
        case 'request': g.requests.push({ id: e.id, a: e.a, p: d.p, t: e.t, done: false }); feed(e, `${name(e.a)} demande la pièce ${d.p}.`, 'request'); break;
        case 'override': (g.overrides[e.a] = g.overrides[e.a] || new Set()).add(d.p); break;
        case 'msg': g.chat.push({ t: e.t, a: e.a, txt: String(d.txt || '').slice(0, 600) }); break;
        case 'ready': (g.ready[d.act] = g.ready[d.act] || {})[e.a] = { t: e.t, force: !!d.force }; break;
        case 'vote': g.votes[e.a] = { ...(g.votes[e.a] || {}), ...d.ans }; break;
        case 'accuse': {
          if (g.final) break;
          const rec = { a: e.a, t: e.t, ans: d.ans, res: d.res, pts: d.pts };
          if (d.res && d.res.qui) { g.final = rec; g.codes.epi = d.ans.qui; feed(e, `${name(e.a)} a porté l’accusation finale au nom de l’équipe.`, 'gate'); }
          else { g.accusations.push(rec); feed(e, `${name(e.a)} a porté une accusation : rejetée par la procureure.`, 'bad'); }
          break;
        }
        case 'truth': g.truth = true; g.codes.truth = d.code; break;
        default: foldExt(g, e, name, feed); break;
      }
    }
    return g;
  }
  function foldInterro(g, e, name) {
    const d = e.d; const s = suspect(d.sid); if (!s) return;
    const data = interroData(d.sid);
    const it = g.interro[d.sid] = g.interro[d.sid] || { mood: data.mood, asked: [], log: [], contra: [], conf: [], lockUntil: 0, presented: [] };
    if (e.t < it.lockUntil) return;
    const who = name(e.a);
    const mood = (delta) => {
      it.mood = Math.max(0, Math.min(100, it.mood + delta));
      if (it.mood >= 100) { it.lockUntil = e.t + 90000; it.mood = 70; it.log.push({ sys: `${s.name} se ferme et réclame son avocat.` }); }
    };
    const wrap = (a) => (it.mood >= 75 ? `<i>(sèchement)</i> ${a}` : a);
    if (e.k === 'ask') {
      const n = data.nodes.find((x) => x.id === d.n);
      if (!n || it.asked.includes(n.id)) return;
      it.asked.push(n.id); it.log.push({ me: n.q, by: who }, { them: wrap(n.a) });
      (n.sets || []).forEach((f) => setFlag(g, f, e.t)); mood(n.mood || 0);
      return;
    }
    const p = piece(d.p) || (String(d.p).startsWith('@') && g.items[d.p.slice(1)] && item(d.p.slice(1))); if (!p) return;
    it.log.push({ me: piece(d.p) ? `Je vous présente la pièce ${d.p} : ${strip(p.title)}.` : `Je vous montre ceci : ${strip(p.name)}.`, by: who });
    const cands = data.presents.filter((x) => x.piece === d.p && x.act <= g.act);
    if (!cands.length) { it.log.push({ them: data.def }); mood(3); return; }
    const ok = cands.find((x) => (x.requiresFlags || []).every((f) => hasFlag(g, f, e.t)) && (!x.requiresAsked || it.asked.includes(x.requiresAsked)));
    if (!ok) { it.log.push({ them: data.tooEarly, early: true }); mood(12); return; }
    const key = d.p + ':' + cands.indexOf(ok);
    if (it.presented.includes(key)) { it.log.push({ them: 'Vous me l’avez déjà montrée. Je vous ai répondu.' }); mood(5); return; }
    it.presented.push(key);
    it.log.push({ them: wrap(ok.a), contra: !!ok.contradiction, conf: ok.confession || null });
    if (ok.contradiction && !it.contra.includes(d.p)) { it.contra.push(d.p); g.feed.push({ t: e.t, a: e.a, txt: `${who} a relevé une contradiction chez ${s.name} (${d.p}).`, kind: 'contra' }); }
    if (ok.confession) it.conf.push(d.p);
    (ok.sets || []).forEach((f) => setFlag(g, f, e.t));
    mood(ok.mood || 0);
  }

  // Recalcul : déchiffre ce qui doit l'être, replie le journal, prévient l'utilisateur des nouveautés.
  let rebuilding = null; let again = false;
  async function rebuild() {
    if (rebuilding) { again = true; return rebuilding; }
    rebuilding = (async () => {
      do {
        again = false;
        const prev = G;
        const pre = fold(GAME.log);
        await unlockFrom(pre.codes);
        G = fold(GAME.log);
        notify(prev, G);
      } while (again);
    })();
    await rebuilding; rebuilding = null;
    refresh();
  }

  // ---------- Joueurs et profils ----------
  const me = () => G.players[DEV.id] || null;
  const myProfile = () => (me() || {}).profile || null;
  const teamSize = () => G.n || 1;
  function profLabel(pid, n = teamSize()) {
    if (!pid) return '—';
    if (pid === 'solo') return 'Solo';
    const d = D.distribution[n]; const p = d && d.players.find((x) => x.id === pid);
    return p ? p.name.replace(/^Enquêteur /, '') : pid;
  }
  function profIcon(pid) { const p = profile(pid); return p ? p.icon : pid === 'A' ? 'Ⓐ' : pid === 'B' ? 'Ⓑ' : '◎'; }
  function holds(idx, pid, n = teamSize()) {
    if (n <= 1 || pid === 'solo') return true;
    if (!pid) return false;
    if (n === 2) return idx.duo === pid;
    if (n === 3) return (idx.trio || idx.profile) === pid;
    return idx.profile === pid;
  }
  function holderProfile(idx, n = teamSize()) { if (n <= 1) return 'solo'; if (n === 2) return idx.duo; if (n === 3) return idx.trio || idx.profile; return idx.profile; }
  const holdersOf = (idx) => Object.entries(G.players).filter(([, p]) => holds(idx, p.profile)).map(([a]) => a);
  function canRead(id, who = DEV.id) {
    const idx = D.index.find((i) => i.id === id); if (!idx) return false;
    const pl = G.players[who];
    return holds(idx, pl && pl.profile) || (G.grants[id] && G.grants[id].has(who)) || G.shown.has(id) || (G.overrides[who] && G.overrides[who].has(id));
  }
  const pname = (a) => (a === DEV.id ? 'vous' : (G.players[a] || {}).name || 'Un enquêteur');
  const pnameCap = (a) => (a === DEV.id ? 'Vous' : (G.players[a] || {}).name || 'Un enquêteur');

  // ---------- Score ----------
  function hintCost(level) {
    const hc = D.hintCosts; const fct = hc.factor[teamSize()] || 1;
    if (teamSize() === 1 && hc.freeFirstLevelSolo && level === 0) return 0;
    return Math.round(hc.levels[level] * fct);
  }
  function hintPenalty() { let t = 0; for (const lv of Object.values(G.hints)) for (let i = 0; i < lv; i++) t += hintCost(i); return t; }

  // ---------- Notifications ----------
  function notify(prev, g) {
    if (!prev.n && !prev.act) return; // premier chargement
    for (const e of g.feed.slice(prev.feed.length)) {
      if (e.a === DEV.id) continue;
      if (e.kind === 'gate') { buzz([60, 60, 160]); const dl = $('#dlg'); if (dl.open) dl.close(); if (document.activeElement) document.activeElement.blur(); }
      if (['solve', 'gate', 'contra', 'show', 'join', 'bad', 'find', 'lab', 'theory'].includes(e.kind)) toast(e.txt);
    }
    for (const [p, set] of Object.entries(g.grants)) if (set.has(DEV.id) && !(prev.grants[p] && prev.grants[p].has(DEV.id))) { toast(`On vous a transmis la pièce ${p}.`); buzz([80]); }
    for (const r of g.requests.slice(prev.requests.length)) {
      if (r.a === DEV.id) continue;
      const idx = D.index.find((i) => i.id === r.p);
      if (idx && holds(idx, myProfile()) ) { toast(`${pnameCap(r.a)} vous demande la pièce ${r.p}.`); buzz([80, 40, 80]); }
    }
    const newMsgs = g.chat.slice(prev.chat.length).filter((m) => m.a !== DEV.id && m.txt);
    if (newMsgs.length && !location.hash.startsWith('#/team')) { const m = newMsgs[newMsgs.length - 1]; toast(`${pnameCap(m.a)} : ${m.txt.slice(0, 60)}`); }
    if (g.final && !prev.final && g.final.a !== DEV.id) { setTimeout(() => go('#/result'), 300); }
    else if (g.accusations.length > prev.accusations.length && g.accusations[g.accusations.length - 1].a !== DEV.id) setTimeout(() => go('#/result/fail'), 300);
  }
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch { /* sans vibreur */ } }

  // ---------- Réseau (pairs WebRTC) ----------
  // Chaque téléphone cherche à garder une liaison directe avec chacun de ses coéquipiers.
  // Une liaison muette depuis 15 s est considérée comme coupée ; la reconnexion est alors automatique :
  // la négociation passe par un coéquipier encore relié, ou, à défaut, par le point de rendez-vous chiffré.
  // À chaque (re)liaison, les deux téléphones échangent ce qui manque à l'autre : la partie est resynchronisée.
  const Net = {
    peers: new Map(), // clé -> { pc, dc, remote, name, state, lastRx, opened }
    pending: new Map(), // inviteId -> { pc, dc, key }
    lastSeen: {}, // id appareil -> horodatage du dernier signe de vie (direct ou relayé)
    broadcast(evs, fromKey) {
      if (!evs.length) return;
      for (const [k, p] of this.peers) if (k !== fromKey) this.sendEvents(p, evs);
    },
    sendEvents(p, evs) { for (let i = 0; i < evs.length; i += 150) this.send(p, { t: 'evs', evs: evs.slice(i, i + 150) }); },
    send(p, msg) { try { if (p.dc && p.dc.readyState === 'open') p.dc.send(JSON.stringify(msg)); } catch { /* canal fermé */ } },
    attach(key, pc, dc, role) {
      const p = { pc, dc, remote: null, name: '', state: 'connecting', role, lastRx: Date.now(), opened: 0 };
      this.peers.set(key, p);
      dc.onopen = () => { p.state = 'open'; p.opened = Date.now(); p.lastRx = Date.now(); this.send(p, { t: 'hello', gid: GAME.gid, id: DEV.id, name: DEV.name, have: have(), role }); wake(); refresh(); };
      dc.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } p.lastRx = Date.now(); this.onMessage(key, p, m); };
      dc.onclose = () => this.drop(key, p);
      pc.onconnectionstatechange = () => { if (['failed', 'closed'].includes(pc.connectionState)) this.drop(key, p); };
      return p;
    },
    // Fin d'une liaison : on ferme proprement et on laisse le gestionnaire de reconnexion agir.
    drop(key, p) {
      if (this.peers.get(key) !== p) return;
      this.peers.delete(key); p.state = 'closed';
      try { p.dc.close(); } catch { /* */ } try { p.pc.close(); } catch { /* */ }
      if (p.remote && !this.direct(p.remote)) Link.lost(p.remote, p.name);
      refresh(); wake();
    },
    direct(dev) { for (const p of this.peers.values()) if (p.remote === dev && p.state === 'open') return p; return null; },
    onMessage(key, p, m) {
      if (m.t === 'hello') {
        if (m.gid && GAME.gid && m.gid !== GAME.gid) { this.send(p, { t: 'bye', why: 'Partie différente.' }); toast('Cet appareil appartient à une autre partie.'); this.drop(key, p); return; }
        p.remote = m.id; p.name = m.name || 'Enquêteur'; this.lastSeen[m.id] = Date.now();
        // Une seule liaison par coéquipier : la plus récente remplace l'ancienne.
        for (const [k2, q] of this.peers) if (k2 !== key && q.remote === m.id) { this.peers.delete(k2); try { q.dc.close(); q.pc.close(); } catch { /* */ } }
        this.sendEvents(p, missingFor(m.have || {}));
        this.send(p, { t: 'have', have: have() });
        Link.restored(m.id, p.name);
        refresh(); return;
      }
      if (m.t === 'have') { this.sendEvents(p, missingFor(m.have || {})); return; }
      if (m.t === 'evs') { ingest(m.evs || [], key); return; }
      if (m.t === 'ping') {
        const seenKey = m.id + '@' + m.at; if (this._pings.has(seenKey)) return; this._pings.add(seenKey);
        if (this._pings.size > 500) this._pings = new Set([...this._pings].slice(-200));
        this.lastSeen[m.id] = Date.now();
        for (const [k, q] of this.peers) if (k !== key) this.send(q, m);
        return;
      }
      if (m.t === 'sig') { Link.onSig(m.s, key); return; }
      if (m.t === 'bye') { toast(m.why || 'Liaison refusée.'); }
    },
    _pings: new Set(),
    online(id) { return id === DEV.id || !!this.direct(id) || (Date.now() - (this.lastSeen[id] || 0) < 16000); },
    connectedCount() { let n = 0; for (const p of this.peers.values()) if (p.state === 'open') n++; return n; },
    ping() {
      if (!this.peers.size) return;
      const m = { t: 'ping', id: DEV.id, at: Date.now() };
      this._pings.add(m.id + '@' + m.at);
      for (const p of this.peers.values()) this.send(p, m);
    },
    // Liaisons muettes (téléphone en veille, Wi-Fi coupé) : détectées en 15 s au lieu d'attendre l'échec WebRTC.
    watchdog() {
      const now = Date.now();
      for (const [k, p] of this.peers) {
        if (p.state === 'open' && now - p.lastRx > 15000) this.drop(k, p);
        else if (p.state === 'connecting' && p.auto && now - p.created > 20000) this.drop(k, p);
      }
    }
  };

  // ---------- Reconnexion automatique ----------
  const RDV_URLS = (() => { try { const o = JSON.parse(localStorage.getItem('ns-rdv-urls')); if (Array.isArray(o)) return o; } catch { /* */ } return ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt']; })();
  const Link = {
    rdv: null, rdvGid: null, rdvUp: false,
    seen: new Set(), // signaux déjà traités
    out: new Map(), // coéquipier -> { sid, pc, at } (négociation que nous avons lancée)
    lostAt: {}, // coéquipier -> début de la coupure
    lastHere: 0, attempts: {},
    holdUntil: 0, // (tests) suspend la reconnexion jusqu'à cette date
    teammates() { return Object.keys(G.players).filter((a) => a !== DEV.id); },
    missing() { return this.teammates().filter((a) => !Net.direct(a)); },
    reconnecting() { return this.missing().filter((a) => this.lostAt[a]); },
    start() {
      if (!GAME.gid || teamSize() < 2 || !NSNet.supported) return;
      if (this.rdv && this.rdvGid === GAME.gid) return;
      if (this.rdv) this.rdv.close();
      this.rdvGid = GAME.gid; this.rdvUp = false;
      if (localStorage.getItem('ns-rdv-off') || !NSNet.rendezvous || !RDV_URLS.length) { this.rdv = null; return; }
      this.rdv = NSNet.rendezvous(RDV_URLS, GAME.gid, (m) => this.onSig(m, null), (up) => { this.rdvUp = up; if (up) { this.lastHere = 0; this.tick(); } });
    },
    stop() { if (this.rdv) this.rdv.close(); this.rdv = null; this.rdvGid = null; this.out.clear(); this.lostAt = {}; },
    lost(dev, name) {
      if (!this.lostAt[dev]) this.lostAt[dev] = Date.now();
      updateNetBar(); this.lastHere = 0; setTimeout(() => this.tick(), 300);
      if (name) buzz([40]);
    },
    restored(dev, name) {
      const was = this.lostAt[dev]; delete this.lostAt[dev]; this.out.delete(dev); this.attempts[dev] = 0;
      if (was) toast(`Liaison rétablie avec ${name} — partie synchronisée.`);
      updateNetBar();
    },
    // Diffusion d'un signal : par les coéquipiers encore reliés et par le point de rendez-vous.
    send(s) {
      s.mid = s.mid || rid(10); s.gid = GAME.gid; s.from = DEV.id; this.seen.add(s.mid);
      for (const p of Net.peers.values()) Net.send(p, { t: 'sig', s });
      if (this.rdv) this.rdv.publish(s);
    },
    onSig(s, viaKey) {
      if (!s || !s.mid || this.seen.has(s.mid) || s.gid !== GAME.gid || s.from === DEV.id) return;
      this.seen.add(s.mid); if (this.seen.size > 800) this.seen = new Set([...this.seen].slice(-300));
      this.seenAlive(s.from);
      // Relais de proche en proche (sauf vers celui qui nous l'a transmis)
      for (const [k, p] of Net.peers) if (k !== viaKey) Net.send(p, { t: 'sig', s });
      if (s.to && s.to !== DEV.id) return;
      if (Date.now() < this.holdUntil) return;
      if (s.k === 'here') { if (!Net.direct(s.from)) this.reach(s.from, true); return; }
      if (s.k === 'offer') return this.onOffer(s);
      if (s.k === 'answer') return this.onAnswer(s);
    },
    seenAlive(dev) { Net.lastSeen[dev] = Math.max(Net.lastSeen[dev] || 0, Date.now() - 6000); },
    // Le plus petit identifiant lance la négociation ; l'autre l'y invite.
    reach(dev, fromHere) {
      if (!G.players[dev] || Net.direct(dev)) return;
      if (DEV.id < dev) this.initiate(dev);
      else if (fromHere) this.send({ k: 'here', to: dev });
    },
    async initiate(dev) {
      const cur = this.out.get(dev); if (cur && Date.now() - cur.at < 12000) return;
      if (cur) { try { cur.pc.close(); } catch { /* */ } }
      const sid = rid(8); const slot = { sid, pc: null, at: Date.now() }; this.out.set(dev, slot);
      let r; try { r = await NSNet.invite(GAME.gid, sid, { n: DEV.name, id: DEV.id }); } catch { this.out.delete(dev); return; }
      if (this.out.get(dev) !== slot || Net.direct(dev)) { try { r.pc.close(); } catch { /* */ } return; }
      slot.pc = r.pc;
      const p = Net.attach('r-' + dev + '-' + sid, r.pc, r.dc, 'host'); p.auto = true; p.created = Date.now();
      this.attempts[dev] = (this.attempts[dev] || 0) + 1;
      this.send({ k: 'offer', to: dev, sid, code: r.code });
    },
    async onOffer(s) {
      let inv; try { inv = await NSNet.readInvite(s.code); } catch { return; }
      if (inv.g !== GAME.gid) return;
      let r; try { r = await NSNet.answer(inv, { n: DEV.name, id: DEV.id }); } catch { return; }
      const p = Net.attach('a-' + s.from + '-' + s.sid, r.pc, r.dc, 'guest'); p.auto = true; p.created = Date.now();
      this.send({ k: 'answer', to: s.from, sid: s.sid, code: r.code });
    },
    async onAnswer(s) {
      const slot = this.out.get(s.from); if (!slot || slot.sid !== s.sid || !slot.pc || slot.done) return;
      slot.done = true;
      try { await NSNet.complete(slot.pc, await NSNet.readAnswer(s.code)); } catch { /* nouvelle tentative au prochain tour */ }
    },
    tick() {
      if (!GAME.gid || teamSize() < 2) return;
      this.start();
      if (Date.now() < this.holdUntil) return;
      const miss = this.missing(); if (!miss.length) return;
      const now = Date.now();
      // Annonce de présence : régulière tant qu'un coéquipier manque (plus fréquente juste après une coupure)
      const gap = this.reconnecting().length ? 4000 : 12000;
      if (now - this.lastHere > gap) { this.lastHere = now; this.send({ k: 'here' }); }
      // Coéquipier visible par un relais (pings relayés) mais sans liaison directe : on négocie directement.
      for (const dev of miss) if (Net.lastSeen[dev] && now - Net.lastSeen[dev] < 16000) this.reach(dev, false);
      updateNetBar();
    }
  };
  setInterval(() => Net.ping(), 5000);
  setInterval(() => { Net.watchdog(); Link.tick(); }, 2000);
  setInterval(() => { if (location.hash.startsWith('#/team')) refreshSoft(); }, 6000);
  window.addEventListener('online', () => { Link.lastHere = 0; Link.tick(); });
  // Retour au premier plan (écran rallumé, application rouverte) : vérification immédiate des liaisons.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    Net.ping(); Net.watchdog(); Link.lastHere = 0; Link.tick();
  });

  // Bandeau d'état des liaisons, visible sur tous les écrans pendant une coupure.
  function updateNetBar() {
    const bar = $('#netbar'); if (!bar) return;
    const rec = GAME.gid && teamSize() > 1 ? Link.reconnecting() : [];
    if (!rec.length) { bar.hidden = true; bar.innerHTML = ''; return; }
    const names = rec.map((a) => (G.players[a] || {}).name || 'un coéquipier');
    const long = rec.some((a) => Date.now() - Link.lostAt[a] > 45000);
    const how = Net.connectedCount() ? 'via un coéquipier encore relié' : (Link.rdvUp ? 'via le point de rendez-vous' : (navigator.onLine === false ? 'dès le retour du réseau' : 'recherche en cours'));
    bar.hidden = false; bar.style.top = (($('.topbar') || {}).offsetHeight || 0) + 'px';
    bar.innerHTML = `<span class="spin" aria-hidden="true"></span><span class="grow"><b>Reconnexion à ${esc(names.join(', '))}…</b><br><span class="small">Automatique (${how}). Votre partie est sauvegardée sur ce téléphone ; rien n’est perdu.${long ? ' Gardez les deux applications ouvertes, écran allumé.' : ''}</span></span>${long ? '<a class="btn" href="#/team">Relier à la main</a>' : ''}`;
  }

  let wakeLock = null;
  async function wake() {
    try {
      if (Net.connectedCount() && 'wakeLock' in navigator && !wakeLock && document.visibilityState === 'visible') { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
      if (!Net.connectedCount() && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch { /* non pris en charge */ }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wake(); });

  // ---------- Interface : utilitaires ----------
  function toast(msg) { const t = $('#toast'); t.textContent = strip(msg); t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); }
  // Réponse en cours (énigme, journal télévisé) : gardée quand l'écran se redessine à l'arrivée d'une nouveauté.
  const draftInputs = () => $$('#zf input, #nf input', main);
  const draftKey = (i) => `${i.form.id}|${i.name || i.id}|${/^(radio|checkbox)$/.test(i.type) ? i.value : ''}`;
  function readDraft() { return new Map(draftInputs().map((i) => [draftKey(i), /^(radio|checkbox)$/.test(i.type) ? i.checked : i.value])); }
  function writeDraft(d) { for (const i of draftInputs()) { const v = d.get(draftKey(i)); if (v === undefined) continue; if (typeof v === 'boolean') i.checked = v; else i.value = v; } }
  function setView(html, title) {
    const keepScroll = setView.same; setView.same = false;
    const y = window.scrollY; const draft = keepScroll && setView.at === location.hash ? readDraft() : null; setView.at = location.hash;
    main.innerHTML = html; if (draft) writeDraft(draft); document.title = (title ? title + ' — ' : '') + D.meta.title;
    if (keepScroll) window.scrollTo(0, y);
    else { const h = $('h1', main); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } window.scrollTo(0, 0); }
    bindCommon(); extBind();
  }
  function openDialog(html, onClose) {
    const d = $('#dlg'); d.innerHTML = `<div class="row" style="justify-content:flex-end"><button class="btn ghost" data-close aria-label="Fermer">✕ Fermer</button></div>${html}`;
    d.onclose = () => { if (onClose) onClose(); refresh(); };
    d.showModal(); $('[data-close]', d).onclick = () => d.close(); $('[data-close]', d).focus();
  }
  async function confirmDlg(text, okLabel = 'Confirmer', detail = '') {
    return new Promise((res) => {
      const d = $('#dlg'); d.onclose = null;
      d.innerHTML = `<h2>${esc(text)}</h2>${detail}<div class="row"><button class="btn danger" id="yes">${esc(okLabel)}</button><button class="btn" id="no">Annuler</button></div>`;
      d.showModal(); $('#no', d).focus();
      $('#yes', d).onclick = () => { d.close(); res(true); }; $('#no', d).onclick = () => { d.close(); res(false); };
    });
  }
  function bindCommon() {
    $$('.zoomable', main).forEach((z) => { z.tabIndex = 0; z.setAttribute('role', 'button'); z.setAttribute('aria-label', 'Agrandir l’image');
      const open = () => openDialog(`<div class="ill">${z.innerHTML}</div>`); z.onclick = open; z.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }; });
    $$('[data-audio]', main).forEach(mountAudio);
  }
  // Re-rendu après une nouveauté, sans perturber une saisie en cours.
  let dirty = false;
  function refresh() {
    updateChrome();
    const a = document.activeElement;
    const typing = a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.type !== 'radio' && a.type !== 'checkbox') || a.tagName === 'SELECT');
    if ($('#dlg').open || typing || refresh.lock) { dirty = true; return; }
    dirty = false; setView.same = true; route(true);
  }
  function refreshSoft() { if (!$('#dlg').open) refresh(); }
  document.addEventListener('focusout', () => setTimeout(() => { if (dirty) refresh(); }, 50));

  function updateChrome() {
    const pl = me();
    const conn = Net.connectedCount();
    $('#actbadge').innerHTML = G.act ? top3(pl, conn) : '';
    const tb = $('#tabbar'); tb.hidden = !G.act;
    const r = location.hash || '#/';
    const unread = Math.max(0, G.chat.filter((m) => m.a !== DEV.id).length - LOC.chatRead);
    const reqs = myRequests().length;
    const tabs = [['#/hub', '◎', 'Enquête', G.act ? unreadPhone() : 0], ['#/pieces', '▤', 'Dossier'], ['#/suspects', '☗', 'Suspects'], ['#/puzzles', '⌘', 'Énigmes'], ['#/board', '✣', 'Tableau'], ['#/team', '☍', 'Équipe', unread + reqs]];
    tb.innerHTML = tabs.map(([h, i, l, badge]) => `<a href="${h}" ${r.startsWith(h) ? 'aria-current="page"' : ''}><span class="ti" aria-hidden="true">${i}</span>${l}${badge ? `<span class="badge" aria-label="${badge} nouveauté${badge > 1 ? 's' : ''}">${badge}</span>` : ''}</a>`).join('');
    $('#drawer').innerHTML = [
      ...(G.act ? extDrawer() : []),
      ['#/scan', '⌖', 'Scanner un QR code'], ['#/tablet', ICON_TABLET, D.locked.tablet ? UI.device : ''], ['#/mail', '✉', D.locked.mail ? UI.mail : ''], ['#/video', '◧', UI.video], ['#/audio', '◉', UI.audio],
      ['#/code', '⌨', 'Saisir un code de secours'], ['#/accuse', '⚖', 'Accusation finale'], ['#/rules', '?', 'Règles du jeu'], ['#/settings', '⚙', 'Partie et paramètres']
    ].filter(([, , l]) => l).map(([h, i, l]) => `<a href="${h}"><span aria-hidden="true">${i}</span>${esc(l)}</a>`).join('') + `<p class="small mut vers">Version ${esc(VLABEL)}</p>`;
  }
  $('#menuBtn').onclick = () => { const d = $('#drawer'); d.hidden = !d.hidden; $('#menuBtn').setAttribute('aria-expanded', String(!d.hidden)); if (!d.hidden) $('a', d).focus(); };
  $('#scanBtn').onclick = () => go('#/scan');
  document.addEventListener('click', (e) => { if (!e.target.closest('#drawer') && !e.target.closest('#menuBtn')) { $('#drawer').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('#drawer').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); } });

  // ---------- « Comment jouer » : le même encadré à l'accueil et derrière le bouton « ? » ----------
  // L'exemple ne doit rien révéler : 14 h et 15 h ne sont l'alibi ni la preuve de personne dans les épisodes (21 h et 22 h, si).
  const HOWTO = {
    steps: [
      ['Lis le dossier', 'Ouvre chaque document.'],
      ['Croise les indices', 'Compare dates, noms, lieux, montants. Les énigmes ouvrent la suite.'],
      ['Accuse', 'Quand tu sais qui a fait quoi, va à l’accusation finale.']
    ],
    example: 'si un témoin dit être parti à 14&nbsp;h, mais qu’un ticket prouve 15&nbsp;h, c’est un indice.',
    start: () => '#/p/' + D.index[0].id // où mène « Commencer l'enquête » : le premier document
  };
  const howto = () => `<section class="howto" aria-label="Comment jouer"><h2>Comment jouer</h2><ol>${HOWTO.steps.map(([t, d]) => `<li><b>${t}</b> ${d}</li>`).join('')}</ol><p class="ht-ex"><b>Exemple :</b> ${HOWTO.example}</p></section>`;
  // Vrai entre la saisie du code et le prochain chargement de la page. Un joueur qui revient n'a donc que le bouton « ? ».
  let welcome = !D.access;
  function openHelp() {
    // « Commencer l'enquête » va droit au premier document : l'introduction, montrée d'ordinaire à l'ouverture de l'enveloppe 1, se lit ici.
    const intro = G.act && unlocked() ? `<details class="card"><summary>L’introduction de l’affaire</summary><p>${D.act1.intro}</p><p>${esc(D.meta.playerRole)}</p><p>${D.victim.discovery}</p></details>` : '';
    openDialog(`${howto()}${intro}<button class="btn primary block" id="helpOk">J’ai compris</button>`);
    const d = $('#dlg'); $('#helpOk', d).onclick = () => d.close();
    d.onclose = () => { if (dirty) refresh(); }; // rien de neuf entre-temps : l'écran reste tel quel, texte en cours de saisie compris
  }
  $('#helpBtn').onclick = openHelp;

  // ---------- Synthèse vocale ----------
  let speaking = null;
  function voicesFr() { return (speechSynthesis.getVoices() || []).filter((v) => /^fr/i.test(v.lang)); }
  function stopSpeech() { if ('speechSynthesis' in window) speechSynthesis.cancel(); if (speaking) { speaking.btn.textContent = '▶ Écouter'; $$('.speaking').forEach((x) => x.classList.remove('speaking')); } speaking = null; }
  function mountAudio(el) {
    const p = piece(el.dataset.audio); if (!p || !p.audio) return;
    if (!('speechSynthesis' in window)) { el.innerHTML = '<p class="small">Lecture vocale indisponible sur ce navigateur : lisez la transcription.</p>'; return; }
    el.innerHTML = '<button class="btn" type="button">▶ Écouter</button> <span class="small">Lecture vocale du navigateur</span>';
    const btn = $('button', el);
    btn.onclick = () => {
      if (speaking && speaking.id === p.id) { stopSpeech(); return; }
      stopSpeech(); speaking = { id: p.id, btn }; btn.textContent = '■ Arrêter';
      const lines = $$('.transcript p', el.closest('.sheet'));
      const vs = voicesFr();
      p.audio.lines.forEach((ln, i) => {
        const u = new SpeechSynthesisUtterance(strip(ln.t)); u.lang = 'fr-FR';
        const v = p.audio.voices[ln.sp] || {}; u.pitch = v.pitch || 1; u.rate = v.rate || 1;
        if (vs.length) u.voice = vs[0];
        u.onstart = () => { lines.forEach((x) => x.classList.remove('speaking')); if (lines[i]) lines[i].classList.add('speaking'); };
        if (i === p.audio.lines.length - 1) u.onend = () => stopSpeech();
        speechSynthesis.speak(u);
      });
    };
  }

  // ---------- Lecteur de QR (caméra) ----------
  const Scanner = {
    stream: null, raf: 0,
    async start(video, onCode) {
      this.stop();
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      video.srcObject = this.stream; video.setAttribute('playsinline', ''); await video.play();
      const det = ('BarcodeDetector' in window) ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null;
      const cv = document.createElement('canvas'); const cx = cv.getContext('2d', { willReadFrequently: true });
      let busy = false;
      const tick = async () => {
        if (!this.stream) return;
        if (!busy && video.readyState >= 2) {
          busy = true;
          try {
            let txt = null;
            if (det) { const r = await det.detect(video); if (r && r[0]) txt = r[0].rawValue; }
            else {
              const w = Math.min(720, video.videoWidth); const h = Math.round(video.videoHeight * (w / video.videoWidth));
              cv.width = w; cv.height = h; cx.drawImage(video, 0, 0, w, h);
              const img = cx.getImageData(0, 0, w, h); const r = window.NSV.jsQR(img.data, w, h, { inversionAttempts: 'attemptBoth' });
              if (r) txt = r.data;
            }
            if (txt) { this.stop(); onCode(txt); return; }
          } catch { /* image suivante */ }
          busy = false;
        }
        this.raf = requestAnimationFrame(tick);
      };
      tick();
    },
    async fromFile(file) {
      const bmp = await createImageBitmap(file);
      const cv = document.createElement('canvas'); const s = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
      cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
      const cx = cv.getContext('2d'); cx.drawImage(bmp, 0, 0, cv.width, cv.height);
      const img = cx.getImageData(0, 0, cv.width, cv.height);
      const r = window.NSV.jsQR(img.data, cv.width, cv.height, { inversionAttempts: 'attemptBoth' });
      return r ? r.data : null;
    },
    stop() { cancelAnimationFrame(this.raf); if (this.stream) { this.stream.getTracks().forEach((t) => t.stop()); this.stream = null; } }
  };
  // Panneau de scan réutilisable : caméra, import d'image, ou saisie collée.
  function scanPanel(id, label) {
    return `<div class="scanbox" id="${id}"><video muted playsinline aria-label="Aperçu de la caméra"></video>
      <div class="row" style="margin-top:.5rem"><button class="btn primary" type="button" data-cam>📷 Activer la caméra</button>
      <label class="btn" style="margin:0">🖼 Importer une photo<input type="file" accept="image/*" data-file hidden></label></div>
      <label for="${id}-txt">${esc(label)}</label><textarea id="${id}-txt" data-txt rows="2" spellcheck="false" autocapitalize="off" placeholder="… ou collez ici le code reçu"></textarea>
      <button class="btn" type="button" data-use>Valider le code collé</button><p class="feedback" data-fb role="alert"></p></div>`;
  }
  function bindScan(id, onCode) {
    const box = $('#' + id); if (!box) return;
    const fb = $('[data-fb]', box);
    const handle = async (txt) => { fb.textContent = ''; try { await onCode(String(txt).trim()); } catch (e) { fb.textContent = e.message || 'Code illisible.'; fb.className = 'feedback bad'; } };
    $('[data-cam]', box).onclick = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { fb.textContent = 'Caméra indisponible : importez une photo ou collez le code.'; fb.className = 'feedback bad'; return; }
      try { box.classList.add('live'); await Scanner.start($('video', box), handle); } catch { box.classList.remove('live'); fb.textContent = 'Accès à la caméra refusé. Importez une photo du QR code ou collez le code.'; fb.className = 'feedback bad'; }
    };
    $('[data-file]', box).onchange = async (e) => { const f = e.target.files[0]; if (!f) return; const t = await Scanner.fromFile(f); if (t) handle(t); else { fb.textContent = 'Aucun QR code lisible sur cette image.'; fb.className = 'feedback bad'; } };
    $('[data-use]', box).onclick = () => { const v = $('[data-txt]', box).value; if (v.trim()) handle(v); };
  }
  async function qr(text) { try { return await window.NSV.qrSvg(text); } catch { return ''; } }

  // ---------- Vues ----------
  const views = {};
  const tooFew = () => !G.act;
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
  const MEMK = 'ns3d-memory-v1';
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

  /* ======================================================================
     Extensions de l'épisode 4 (utilisables par tous les épisodes, pilotées par les données) :
     autopsie en appel vidéo, carnet codé du coupable, reconstitution jouée,
     deuxième corps, procès éclair. Une donnée absente désactive la fonction.
     ====================================================================== */
  const autopsyOf = (id) => X('autopsy').find((a) => a.id === id);
  const cipherOf = (id) => X('cipher').find((c) => c.id === id);
  const secondData = () => X('second')[0] || null;
  // Reconstitution jouée : données propres à l'épisode, sinon construite à partir de la frise de la soirée.
  function recoData() {
    const r = X('reco')[0]; if (r) return r;
    const fr = friseData(); if (!fr) return null;
    const n = fr.places.length; const places = fr.places.map((p, i) => ({ ...p, x: 500 + Math.round(380 * Math.cos((i / n) * 2 * Math.PI - Math.PI / 2)), y: 320 + Math.round(250 * Math.sin((i / n) * 2 * Math.PI - Math.PI / 2)) }));
    return { id: 'frise', act: fr.act, title: 'Reconstitution de la soirée', intro: fr.intro, cast: fr.people, slots: fr.slots, places, travel: fr.travel, cells: fr.cells, fromFrise: true, w: 1000, h: 640 };
  }
  function plusInit(g) { Object.assign(g, { exams: {}, decode: {}, rcast: {}, reco: {}, trial: null }); fiveInit(g); }
  function foldPlus(g, e, name, feed) {
    const d = e.d || {};
    switch (e.k) {
      case 'exam': {
        const A = autopsyOf(d.au); const z = A && A.zones.find((x) => x.id === d.z); if (!z || (A.act || 1) > g.act) break;
        const E = g.exams[d.au] = g.exams[d.au] || {}; if (E[d.z]) break;
        const n = Object.keys(E).length;
        if (A.limit && n >= A.limit) { if (g.chrono) g.costs.push({ t: e.t, min: A.extraCost || 10, why: `examen supplémentaire (${A.title})` }); else g.penaltyPts += A.extraPts || 3; }
        E[d.z] = { a: e.a, t: e.t };
        (z.sets || []).forEach((f) => setFlag(g, f, e.t)); if (z.item) addItem(g, z.item, e);
        feed(e, `${name(e.a)} a demandé au médecin légiste d’examiner : ${z.label}.`, 'find');
        break;
      }
      case 'decode': {
        const C = cipherOf(d.c); const pg = C && C.pages.find((x) => x.id === d.p); if (!pg || (C.act || 1) > g.act) break;
        if (C.item && !g.items[C.item]) break;
        if (C.key && !hasFlag(g, C.key, e.t)) break;
        const Dd = g.decode[d.c] = g.decode[d.c] || {}; if (Dd[d.p]) break;
        const busy = Object.values(Dd).some((x) => x.ready > e.t); if (busy) break; // une page à la fois
        const ready = e.t + (pg.delay ?? C.delay ?? 2) * 60000; Dd[d.p] = { a: e.a, t: e.t, ready };
        (pg.sets || []).forEach((f) => { if (g.tflags[f] == null || g.tflags[f] > ready) g.tflags[f] = ready; });
        const cost = pg.cost ?? C.cost ?? 0; if (cost && g.chrono) g.costs.push({ t: e.t, min: cost, why: `déchiffrement (${C.title})` });
        feed(e, `${name(e.a)} déchiffre la page « ${pg.title} » du ${C.title.toLowerCase()}${cost && g.chrono ? ` (−${cost} min au chrono)` : ''}.`, 'lab');
        break;
      }
      case 'rcast': { const R = recoData(); if (!R || !R.cast.some((c) => c.id === d.c)) break; if (d.p) g.rcast[d.c] = String(d.p); else delete g.rcast[d.c]; break; }
      case 'rset': { const R = recoData(); if (!R || !R.cast.some((c) => c.id === d.c) || !R.slots.includes(d.s)) break; (g.reco[d.c] = g.reco[d.c] || {})[d.s] = String(d.v || '').slice(0, 20); break; }
      case 'rplay': feed(e, `${name(e.a)} a lancé la reconstitution jouée.`, 'info'); break;
      case 'plead': {
        const T = L.epi && L.epi.trial; if (!T || !g.final) break;
        const s = g.trial = g.trial || { r: 0, log: [], miss: 0, first: 0, done: false, tries: {} };
        if (s.done || d.r !== s.r) break;
        const rd = T.rounds[s.r]; const o = rd && rd.opts[d.o]; if (!o) break;
        const key = s.r + ':' + d.o; if (s.tries[key]) break; s.tries[key] = 1;
        s.log.push({ r: s.r, press: o.t, by: name(e.a) });
        (o.reply || []).forEach((x) => s.log.push({ r: s.r, ...x }));
        const triesHere = Object.keys(s.tries).filter((k) => k.startsWith(s.r + ':')).length;
        if (o.ok) { if (triesHere === 1) s.first++; s.r++; if (s.r >= T.rounds.length) { s.done = true; feed(e, `${name(e.a)} a emporté le procès éclair.`, 'solve'); } }
        else s.miss++;
        break;
      }
      default: foldFive(g, e, name, feed); break;
    }
  }

  // ---------- Autopsie en appel vidéo ----------
  views.autopsy = (id) => {
    const A = autopsyOf(id); if (!A || (A.act || 1) > G.act) return go('#/hub');
    const E = G.exams[id] || {}; const n = Object.keys(E).length;
    const over = A.limit && n >= A.limit;
    const last = views.autopsy.last && views.autopsy.last.au === id ? views.autopsy.last.z : null;
    const lz = last && A.zones.find((z) => z.id === last);
    setView(`<h1>📹 ${esc(A.title)}</h1><p class="small mut">${esc(A.docName)} · appel vidéo depuis ${esc(A.from || 'la salle d’autopsie')}</p>
      <div class="card voicebox">${sayBtn(A.intro)}${transcript(A.intro)}</div>
      <p class="small mut">Touchez une zone du corps : le médecin l’examine et vous dit ce qu’il voit. ${A.limit ? `Il a le temps pour ${A.limit} examens ; au-delà, chaque examen ${G.chrono ? `coûte ${A.extraCost || 10} min au chrono` : `coûte ${A.extraPts || 3} pts`}.` : ''} ${A.power && teamSize() > 1 ? 'L’appel est réservé à la Légiste : les autres regardent par-dessus son épaule.' : ''}</p>
      <div class="autopsy"><div class="stage au-stage" style="aspect-ratio:${A.w}/${A.h}">${A.svg}<div class="hotlayer">${A.zones.map((z) => `<button class="au-zone ${E[z.id] ? 'done' : ''}" data-z="${z.id}" style="left:${z.x / A.w * 100}%;top:${z.y / A.h * 100}%" aria-label="Examiner : ${esc(z.label)}">${E[z.id] ? '✓' : '+'}</button>`).join('')}</div></div>
      <ul class="list au-list">${A.zones.map((z) => `<li><button class="item au-item" data-z="${z.id}"><span class="tag">${E[z.id] ? '✓' : '?'}</span><span class="grow"><b>${esc(z.label)}</b>${E[z.id] ? `<span class="sub">examiné par ${esc(pname(E[z.id].a))}</span>` : ''}</span></button></li>`).join('')}</ul></div>
      ${lz ? `<div class="card voicebox" id="aures"><h3>${esc(lz.label)}</h3>${sayBtn(lz.lines)}${transcript(lz.lines)}</div>` : ''}
      ${n ? `<h2>Constatations (${n})</h2>${A.zones.filter((z) => E[z.id]).map((z) => `<details class="card"><summary><b>${esc(z.label)}</b></summary>${transcript(z.lines)}</details>`).join('')}` : ''}
      ${over ? `<p class="small mut">Le Dr a dépassé le temps prévu.</p>` : ''}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, A.title);
    $$('[data-z]').forEach((b) => b.onclick = async () => {
      const z = b.dataset.z; if (E[z]) { views.autopsy.last = { au: id, z }; refresh(); return; }
      if (A.power && !(await needPower(A.power))) return;
      if (A.limit && Object.keys(G.exams[id] || {}).length >= A.limit && !(await confirmDlg('Demander un examen supplémentaire ?', 'Examiner', `<p class="small mut">${G.chrono ? `Cela coûte ${A.extraCost || 10} minutes au chrono.` : `Cela coûte ${A.extraPts || 3} points.`}</p>`))) return;
      views.autopsy.last = { au: id, z }; emit('exam', { au: id, z });
      setTimeout(() => { const r = $('#aures'); if (r) { r.scrollIntoView({ behavior: 'smooth', block: 'center' }); const sb = $('[data-say]', r); if (sb && LOC.autoVoice !== false) sb.click(); } }, 120);
    });
  };

  // ---------- Carnet codé du coupable ----------
  views.cipher = (id) => {
    const C = cipherOf(id); if (!C || (C.act || 1) > G.act) return go('#/hub');
    const now = Date.now(); const Dd = G.decode[id] || {};
    const has = !C.item || G.items[C.item]; const key = !C.key || hasFlag(G, C.key);
    const busy = Object.values(Dd).find((x) => x.ready > now);
    setView(`<h1>🔐 ${esc(C.title)}</h1><p class="small mut">${C.intro}</p>
      ${!has ? `<div class="notmine"><p>${esc(C.missing || 'Le carnet n’a pas encore été saisi.')}</p></div>` : !key ? `<div class="notmine"><p>${C.keyHint}</p></div>` : `<p class="small mut">Clé de lecture connue. Chaque page demande ${C.delay ?? 2} minutes de travail${(C.cost && G.chrono) ? `, et coûte ${C.cost} minutes au chrono` : ''} ; une page à la fois.</p>`}
      ${C.pages.map((pg) => { const st = Dd[pg.id]; const done = st && st.ready <= now; return `<div class="card cipher-page"><h3>${esc(pg.title)}</h3><p class="cipher mono">${esc(pg.cipher)}</p>
        ${done ? `<div class="plain"><b>Texte clair :</b> ${pg.plain}</div><p class="small mut">Déchiffrée par ${esc(pname(st.a))}.</p>` : st ? `<p class="small">Déchiffrement en cours… <b data-until="${st.ready}"></b></p>` : (has && key ? `<button class="btn primary" data-dec="${pg.id}" ${busy ? 'disabled' : ''}>Déchiffrer cette page</button>` : '')}</div>`; }).join('')}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, C.title);
    $$('[data-dec]').forEach((b) => b.onclick = async () => { if (C.cost && G.chrono && !(await confirmDlg('Déchiffrer cette page ?', 'Déchiffrer', `<p class="small mut">Cela prend ${C.delay ?? 2} minutes et coûte ${C.cost} minutes au chrono.</p>`))) return; emit('decode', { c: id, p: b.dataset.dec }); });
  };

  // ---------- Deuxième corps ----------
  views.second = () => {
    const S = secondData(); if (!S || (S.act || 1) > G.act) return go('#/hub');
    const z = S.puzzle && puzzle(S.puzzle); const sv = z && G.solved[z.id];
    setView(`<h1>⚠ ${esc(S.title)}</h1><div class="card"><p>${S.intro}</p></div>
      <h2>${esc(S.heading || 'Comparer les deux morts')}</h2><div class="scrollx"><table class="grid second"><thead><tr><th scope="col"></th><th scope="col">${esc(S.a)}</th><th scope="col">${esc(S.b)}</th></tr></thead><tbody>
      ${S.rows.map((r) => { const ok = (!r.flag || [].concat(r.flag).some((f) => hasFlag(G, f))) && (!r.act || G.act >= r.act); return `<tr><th scope="row">${esc(r.label)}</th><td>${r.a}</td><td>${ok ? r.b : `<span class="mut small">${esc(r.hint || 'À établir')}</span>`}</td></tr>`; }).join('')}
      </tbody></table></div>
      <p class="small mut">${S.question}</p>
      ${z ? (sv ? `<p class="feedback ok">✓ Réponse de l’équipe enregistrée (${esc(pname(sv.a))}).</p>` : `<a class="btn primary" href="#/z/${z.id}">Trancher : ${esc(z.title)}</a>`) : ''}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, S.title);
  };

  // ---------- Reconstitution jouée ----------
  function recoReport(R, now = Date.now()) {
    const out = {}; const issues = []; const toM = (s) => { const [h, m] = s.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
    const pn = (v) => (R.places.find((p) => p.id === v) || {}).name || v;
    const avail = (pr) => pr && (pr.act || 1) <= G.act && (!pr.flags || pr.flags.some((f) => hasFlag(G, f, now))) && (!pr.items || pr.items.some((i) => G.items[i]));
    let filled = 0; let total = 0;
    for (const c of R.cast) {
      const row = G.reco[c.id] || {}; let prev = null;
      R.slots.forEach((sl, si) => {
        total++; const v = row[sl]; const cell = (R.cells[c.id] || {})[sl] || {}; let res = null;
        if (v) {
          filled++;
          const pr = [].concat(cell.proof || []).find(avail);
          if (pr && v !== pr.place) { res = { s: 'bad', t: `Contredit par le dossier : ${pr.text}` }; issues.push(`${c.name} à ${sl} — ${res.t}`); }
          else if (pr) res = { s: 'ok', t: pr.text };
          else res = { s: 'open', t: '' };
          if (prev && prev.v !== v && R.travel) {
            const need = (R.travel[prev.v] || {})[v] ?? (R.travel[v] || {})[prev.v]; const gap = toM(sl) - toM(R.slots[prev.si]);
            if (need != null && need > gap) { const t = `Impossible physiquement : ${pn(prev.v)} → ${pn(v)} demande ${need} min, il n’y en a que ${gap}.`; res = { s: 'bad', t, phys: true }; issues.push(`${c.name} — ${t}`); }
          }
          prev = { v, si };
        }
        (out[c.id] = out[c.id] || {})[sl] = res;
      });
    }
    const truth = R.cast.filter((c) => !R.goal || R.goal.includes(c.id)).every((c) => R.slots.every((sl) => (G.reco[c.id] || {})[sl] === ((R.cells[c.id] || {})[sl] || {}).truth));
    return { out, issues, truth, filled, total };
  }
  views.reco = () => {
    const R = recoData(); if (!R || (R.act || 1) > G.act) return setView('<h1>Reconstitution jouée</h1><p class="mut">La reconstitution sera possible plus tard dans l’enquête.</p>');
    const players = Object.entries(G.players);
    const mine = R.cast.filter((c) => G.rcast[c.id] === DEV.id || (!G.rcast[c.id] && teamSize() <= 1));
    const rep = recoReport(R); const play = views.reco.play;
    const step = play ? play.i : -1;
    const tok = (c, sl) => { const v = (G.reco[c.id] || {})[sl]; const p = v && R.places.find((x) => x.id === v); if (!p) return ''; const r = rep.out[c.id][sl]; const k = R.cast.indexOf(c); return `<span class="rtok ${r ? 'r-' + r.s : ''}" style="left:${p.x / (R.w || 1000) * 100}%;top:${p.y / (R.h || 640) * 100}%;--dx:${(k % 3) * 14 - 14}px;--dy:${Math.floor(k / 3) * 14}px" title="${esc(c.name)}">${esc(c.name.split(' ')[0].slice(0, 2))}</span>`; };
    const plan = `<div class="stage reco-stage" style="aspect-ratio:${R.w || 1000}/${R.h || 640}">${R.svg || `<svg viewBox="0 0 ${R.w || 1000} ${R.h || 640}" class="reco-bg"><rect width="100%" height="100%" fill="#14191a"/></svg>`}<div class="hotlayer">${R.places.map((p) => `<span class="rplace" style="left:${p.x / (R.w || 1000) * 100}%;top:${p.y / (R.h || 640) * 100}%">${esc(p.name.split(' (')[0])}</span>`).join('')}${step >= 0 ? R.cast.map((c) => tok(c, R.slots[step])).join('') : ''}</div>${step >= 0 ? `<div class="film-time">${esc(R.slots[step].replace(':', ' h '))}</div>` : ''}</div>`;
    setView(`<h1>🎭 ${esc(R.title || 'Reconstitution jouée')}</h1><p class="small mut">${R.intro} Répartissez les personnages entre vous : chacun « joue » les siens et dit, à chaque instant, où il se trouve. Puis lancez la scène : le jeu montre les déplacements impossibles et ce que contredit le dossier.</p>
      <h2>Qui joue qui ?</h2><div class="card"><table class="grid"><tbody>${R.cast.map((c) => `<tr><th scope="row">${esc(c.name)}</th><td><select data-rc="${c.id}" aria-label="Joueur pour ${esc(c.name)}"><option value="">— personne —</option>${players.map(([a, p]) => `<option value="${a}" ${G.rcast[c.id] === a ? 'selected' : ''}>${esc(a === DEV.id ? 'Moi (' + p.name + ')' : p.name)}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
      <h2>${mine.length ? 'Mes personnages' : 'Les déplacements'}</h2>
      ${(mine.length ? mine : R.cast).map((c) => `<div class="card"><h3>${esc(c.name)} ${G.rcast[c.id] ? `<span class="small mut">joué par ${esc(pname(G.rcast[c.id]))}</span>` : ''}</h3><div class="scrollx"><table class="frise"><tbody><tr>${R.slots.map((sl) => { const v = (G.reco[c.id] || {})[sl] || ''; const r = views.reco.check && rep.out[c.id][sl]; const ed = mine.includes(c) || !G.rcast[c.id]; return `<td class="${r ? 'fr-' + r.s : ''}"><span class="small">${esc(sl.replace(':', ' h '))}</span><br>${ed ? `<select data-rp="${c.id}" data-rs="${sl}" aria-label="${esc(c.name)} à ${sl}"><option value="">—</option>${R.places.map((p) => `<option value="${p.id}" ${v === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>` : `<b>${esc((R.places.find((p) => p.id === v) || {}).name || '—')}</b>`}</td>`; }).join('')}</tr></tbody></table></div></div>`).join('')}
      <div class="row" style="margin:.8rem 0"><button class="btn primary" id="rplay">▶ Jouer la scène</button><button class="btn" id="rck">Vérifier</button><span class="small mut">${rep.filled}/${rep.total} positions</span>${rep.truth ? '<span class="pill ok">Votre version tient !</span>' : ''}</div>
      ${plan}
      ${(views.reco.check || (play && play.end)) ? `<div class="card"><h3>Verdict de la reconstitution</h3>${rep.issues.length ? `<ul>${rep.issues.map((t) => `<li class="fr-bad">✗ ${t}</li>`).join('')}</ul>` : '<p>Aucune impossibilité relevée pour l’instant.</p>'}${rep.truth ? '<p class="feedback ok">✓ La scène rejouée correspond au dossier, minute par minute.</p>' : '<p class="small mut">Une version sans impossibilité n’est pas forcément la vérité : complétez avec les pièces, les alibis et les journaux de portes.</p>'}</div>` : ''}
      <a class="btn ghost" href="#/hub" style="margin-top:1rem">← Enquête</a>`, 'Reconstitution');
    $$('[data-rc]').forEach((s) => s.onchange = () => { emit('rcast', { c: s.dataset.rc, p: s.value }); });
    $$('[data-rp]').forEach((s) => s.onchange = () => { refresh.lock = true; emit('rset', { c: s.dataset.rp, s: s.dataset.rs, v: s.value }); refresh.lock = false; s.blur(); });
    $('#rck').onclick = () => { views.reco.check = true; refresh(); };
    $('#rplay').onclick = () => {
      clearTimeout(views.reco.t); emit('rplay', {}); views.reco.play = { i: 0 }; refresh();
      const adv = () => { if (!location.hash.startsWith('#/reco')) return; const p = views.reco.play; if (!p) return; if (p.i >= R.slots.length - 1) { p.end = true; views.reco.check = true; refresh(); return; } p.i++; refresh(); views.reco.t = setTimeout(adv, 1600); };
      views.reco.t = setTimeout(adv, 1600);
    };
  };

  // ---------- Procès éclair (après l'accusation) ----------
  views.trial = () => {
    const T = L.epi && L.epi.trial; if (!T || !G.final) return go('#/result');
    const s = G.trial || { r: 0, log: [], miss: 0, first: 0, done: false, tries: {} };
    const rd = T.rounds[s.r];
    setView(`<h1>⚖ ${esc(T.title)}</h1><div class="card"><p>${T.intro}</p></div>
      <div class="chat voicebox" id="chat">${T.rounds.slice(0, s.r + (s.done ? 0 : 1)).map((r, i) => `<div class="bubble them"><span class="by">${esc(T.lawyer)}</span>${r.objection}</div>${s.log.filter((x) => x.r === i).map((x) => x.press ? `<div class="bubble me"><span class="by">${esc(x.by)}</span>${x.press}</div>` : `<div class="bubble ${x.ok ? 'sys' : 'them alt'}">${x.sp ? `<span class="by">${esc(spName(x.sp) || T.lawyer)}</span>` : ''}${x.t}</div>`).join('')}`).join('')}</div>
      ${s.done ? `<div class="card"><p class="feedback ok">✓ ${T.outro}</p><p>Objections réfutées du premier coup : <b>${s.first}/${T.rounds.length}</b>${(T.bonus || 0) ? ` · +${s.first * T.bonus} pts au score` : ''}.</p></div><a class="btn primary block" href="#/film">▶ Voir la nuit rejouée (film)</a>`
      : `<div class="row">${sayBtn([{ sp: 'avocat', t: rd.objection }], '▶ Écouter l’avocat')}</div><h2>Quelle preuve présenter ?</h2><div class="qlist">${rd.opts.map((o, i) => `<button class="qbtn" data-pl="${i}" ${(s.tries || {})[s.r + ':' + i] ? 'disabled' : ''}>${o.t}</button>`).join('')}</div>`}
      <a class="btn ghost" href="#/result" style="margin-top:1rem">← Résultat</a>`, T.title);
    $$('[data-pl]').forEach((b) => b.onclick = () => { emit('plead', { r: s.r, o: +b.dataset.pl }); setTimeout(scrollChat, 40); });
  };

  function plusHub() {
    const out = []; const li = (h, tag, t, sub, badge) => `<li><a class="item" href="${h}"><span class="tag">${tag}</span><span class="grow"><b>${t}</b><span class="sub">${sub}</span></span>${badge ? `<span class="pill warn">${badge}</span>` : ''}</a></li>`;
    for (const A of X('autopsy').filter((a) => (a.act || 1) <= G.act && (!a.when || cond(a.when, G, Date.now())))) { const n = Object.keys(G.exams[A.id] || {}).length; out.push(li('#/autopsy/' + A.id, '📹', esc(A.title), `${esc(A.docName)} · ${n}/${A.zones.length} zones examinées`)); }
    for (const C of X('cipher').filter((c) => (c.act || 1) <= G.act && (!c.item || G.items[c.item]))) { const d = Object.values(G.decode[C.id] || {}).filter((x) => x.ready <= Date.now()).length; out.push(li('#/cipher/' + C.id, '🔐', esc(C.title), `${d}/${C.pages.length} page(s) déchiffrée(s)`)); }
    const S = secondData(); if (S && (S.act || 1) <= G.act) out.push(li('#/second', '⚠', esc(S.title), 'Même coupable, copieur ou accident ?', S.puzzle && !G.solved[S.puzzle] ? 'à trancher' : ''));
    const R = recoData(); if (R && (R.act || 1) <= G.act) out.push(li('#/reco', '🎭', esc(R.title || 'Reconstitution jouée'), 'Qui joue qui ? Rejouer la scène et repérer l’impossible'));
    return out.join('') + fiveHub();
  }
  function plusDrawer() {
    const e = []; const R = recoData(); if (R && (R.act || 1) <= G.act) e.push(['#/reco', '🎭', 'Reconstitution jouée']);
    const S = secondData(); if (S && (S.act || 1) <= G.act) e.push(['#/second', '⚠', S.title]);
    return [...e, ...fiveDrawer()];
  }
  function plusScore() {
    const parts = []; const T = L.epi && L.epi.trial;
    if (T && G.trial && G.trial.done && T.bonus) parts.push(['Procès éclair', G.trial.first * T.bonus]);
    const R = recoData(); const B = XD.bonus || {}; if (R && !R.fromFrise && B.reco && recoReport(R).truth) parts.push(['Reconstitution jouée juste', B.reco]);
    return [...parts, ...fiveScore()];
  }
  function plusErrors(add) {
    const T = L.epi && L.epi.trial;
    if (T && G.trial) T.rounds.forEach((r, i) => { const n = Object.keys(G.trial.tries || {}).filter((k) => k.startsWith(i + ':')).length; if (n > 1) add('trial:' + i, 'bad', `Au procès, il vous a fallu ${n} essais pour réfuter : « ${strip(r.objection).slice(0, 90)} ».`); else if (n === 1 && i < G.trial.r) add('trial:' + i, 'ok', 'Au procès, objection réfutée du premier coup.'); });
    for (const A of X('autopsy')) { const miss = A.zones.filter((z) => z.key && !(G.exams[A.id] || {})[z.id]); if (miss.length) add('autopsy:' + A.id, 'bad', `Jamais examiné pendant l’autopsie : ${miss.map((z) => z.label).join(', ')}.`); }
    for (const C of X('cipher')) { const left = C.pages.filter((p) => !(G.decode[C.id] || {})[p.id]); if (left.length) add('cipher:' + C.id, 'bad', `Pages du carnet jamais déchiffrées : ${left.map((p) => p.title).join(', ')}.`); }
    const R = recoData(); if (R && !R.fromFrise) for (const c of R.cast) for (const sl of R.slots) { const v = (G.reco[c.id] || {})[sl]; const tr = ((R.cells[c.id] || {})[sl] || {}).truth; if (v && tr && v !== tr) add(`reco:${c.id}:${sl}`, 'bad', `Votre reconstitution plaçait ${c.name} à « ${(R.places.find((p) => p.id === v) || {}).name || v} » à ${sl}.`); }
      fiveErrors(add);
  }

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

  /* ======================================================================
     Extensions de l'épisode 15 (pilotées par les données, utilisables par tous les épisodes) :
     écoutes téléphoniques (taps), preuves examinées en 3D (objects3d), relevés bancaires à analyser (banks).
     Une donnée absente désactive la fonction. Les parties commencées restent valables : rien n'est obligatoire,
     et une ancienne version de l'application ignore simplement ces événements.
     ====================================================================== */
  const sixOpen = (o) => (o.act || 1) <= G.act && (!o.item || !!G.items[o.item]) && cond(o.when, G, Date.now());
  const tapOf = (id) => X('taps').find((x) => x.id === id);
  const objOf = (id) => X('objects3d').find((x) => x.id === id);
  const bankOf = (id) => X('banks').find((x) => x.id === id);
  const openTaps = () => X('taps').filter(sixOpen);
  const openObjs = () => X('objects3d').filter(sixOpen);
  const openBanks = () => X('banks').filter(sixOpen);
  const plur = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;

  function sixInit(g) { Object.assign(g, { taps: {}, tapHeard: {}, obj3: {}, banks: {} }); }
  function foldSix(g, e, name, feed) {
    const d = e.d || {}; const okAct = (o) => o && (o.act || 1) <= g.act && (!o.item || g.items[o.item]);
    switch (e.k) {
      case 'tapon': {
        const T = tapOf(d.t); if (!okAct(T) || g.tapHeard[d.t]) return true;
        g.tapHeard[d.t] = { a: e.a, t: e.t }; feed(e, `${name(e.a)} a ouvert une écoute : ${T.title}.`, 'find'); return true;
      }
      case 'tapmark': {
        const T = tapOf(d.t); if (!okAct(T) || !T.lines[d.l]) return true;
        const S = g.taps[d.t] = g.taps[d.t] || { tries: 0, tried: [] }; if (S.ok || S.tried.includes(d.l)) return true;
        S.tries++; S.tried.push(d.l);
        if (d.l !== T.key) return true;
        S.ok = true; S.first = S.tries === 1; S.by = e.a; (T.sets || []).forEach((f) => setFlag(g, f, e.t));
        feed(e, `${name(e.a)} a relevé la phrase clé de l’écoute : ${T.title}.`, 'ok'); return true;
      }
      case 'obj3': {
        const O = objOf(d.o); const m = O && O.marks.find((x) => x.id === d.m); if (!m || !okAct(O)) return true;
        const S = g.obj3[d.o] = g.obj3[d.o] || {}; if (S[d.m]) return true;
        S[d.m] = { a: e.a, t: e.t }; (m.sets || []).forEach((f) => setFlag(g, f, e.t));
        feed(e, `${name(e.a)} a relevé en 3D, sur « ${O.name} » : ${m.label}.`, 'find'); return true;
      }
      case 'bank': {
        const B = bankOf(d.b); if (!okAct(B)) return true;
        const S = g.banks[d.b] = g.banks[d.b] || { tries: 0 }; if (S.ok) return true;
        const sel = [...new Set([].concat(d.sel || []))].filter((i) => B.rows[i]).sort((x, y) => x - y); S.tries++;
        const good = B.rows.map((r, i) => (r.bad ? i : -1)).filter((i) => i >= 0);
        S.last = { n: sel.length, hit: sel.filter((i) => B.rows[i].bad).length };
        if (sel.join() !== good.join()) { feed(e, `${name(e.a)} a proposé une lecture du relevé : elle ne tient pas.`, 'bad'); return true; }
        S.ok = true; S.first = S.tries === 1; S.by = e.a; (B.sets || []).forEach((f) => setFlag(g, f, e.t));
        feed(e, `${name(e.a)} a repéré les lignes suspectes : ${B.title}.`, 'ok'); return true;
      }
    }
    return false;
  }

  // Raccourcis depuis une pièce ou un scellé.
  function sixPieceBtns(id) {
    const b = [];
    for (const T of openTaps()) if (T.piece === id) b.push(`<a class="btn primary" href="#/tap/${esc(T.id)}">🎧 Écouter et analyser</a>`);
    for (const O of openObjs()) if (O.piece === id) b.push(`<a class="btn primary" href="#/obj3d/${esc(O.id)}">🧊 Examiner en 3D</a>`);
    for (const B of openBanks()) if (B.piece === id) b.push(`<a class="btn primary" href="#/bank/${esc(B.id)}">🏦 Analyser le relevé</a>`);
    return b.length ? `<div class="row six-btns">${b.join('')}</div>` : '';
  }
  function sixItemBtn(i) { const O = openObjs().find((x) => x.item === i); return O ? `<a class="btn" href="#/obj3d/${esc(O.id)}">🧊 Examiner en 3D (${Object.keys(G.obj3[O.id] || {}).length}/${O.marks.length})</a>` : ''; }
  // Pièce tenue par un coéquipier : on ne la contourne pas.
  function heldByOther(pid, back) {
    if (!pid || canRead(pid)) return false;
    setView(`<h1>Pièce ${esc(pid)}</h1><div class="notmine"><p>Cette analyse part de la pièce <b>${esc(pid)}</b>, qui est entre les mains d’un coéquipier. Demandez-la-lui d’abord.</p></div><div class="row" style="margin-top:1rem"><a class="btn primary" href="#/p/${esc(pid)}">Voir la pièce ${esc(pid)}</a><a class="btn ghost" href="${back}">← Retour</a></div>`, 'Pièce ' + pid);
    return true;
  }

  // ---------- Écoutes téléphoniques ----------
  views.taps = () => {
    const l = openTaps();
    setView(`<h1>Écoutes téléphoniques</h1><p class="small mut">Des conversations enregistrées avec l’accord d’un juge. Écoutez-les, puis relevez la phrase qui compte.</p>
      ${l.length ? `<ul class="list">${l.map((T) => { const S = G.taps[T.id]; return `<li><a class="item" href="#/tap/${esc(T.id)}"><span class="tag">🎧</span><span class="grow"><b>${esc(T.title)}</b><span class="sub">${esc(T.date)} · ${esc(T.from)} → ${esc(T.to)}</span></span>${S && S.ok ? '<span class="pill ok">Phrase relevée</span>' : `<span class="pill warn">${G.tapHeard[T.id] ? 'à analyser' : 'nouvelle'}</span>`}</a></li>`; }).join('')}</ul>` : '<p class="mut">Aucune écoute disponible pour l’instant.</p>'}
      <a class="btn ghost" href="#/hub">← Retour à l’enquête</a>`, 'Écoutes téléphoniques');
  };
  views.tap = (id) => {
    const T = tapOf(id); if (!T || !sixOpen(T)) return go('#/taps');
    if (heldByOther(T.piece, '#/taps')) return;
    if (!G.tapHeard[id]) setTimeout(() => emit('tapon', { t: id }), 0);
    const S = G.taps[id] || { tries: 0, tried: [] };
    setView(`<h1>${esc(T.title)}</h1>
      <div class="tapdeck voicebox"><div class="tap-head"><span class="tap-rec">● ÉCOUTE</span><span>${esc(T.date)}</span><span>${esc(T.dur)}</span></div>
        <p class="tap-line"><b>${esc(T.from)}</b> <span aria-label="appelle">⟶</span> <b>${esc(T.to)}</b></p><p class="small mut">${T.legal}</p>
        <div class="tap-wave" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="--h:${20 + ((i * 37 + T.title.length * 11) % 75)}%"></i>`).join('')}</div>
        <div class="row">${sayBtn(T.lines, '▶ Écouter')}</div>
        <div class="tap-lines">${T.lines.map((l, i) => { const nm = spName(l.sp); const st = S.ok && i === T.key ? 'good' : S.tried.includes(i) ? 'no' : ''; const body = `${nm ? `<b>${esc(nm)} :</b> ` : ''}${l.t}`; return S.ok || !nm ? `<p data-ln class="tapl ${st}">${body}</p>` : `<button type="button" data-ln data-tl="${i}" class="tapl ${st}" ${st ? 'disabled' : ''}>${body}</button>`; }).join('')}</div></div>
      ${S.ok ? `<div class="card"><p class="feedback ok">✓ Phrase relevée${S.first ? ' du premier coup' : ''} par ${esc(pname(S.by))}.</p><p>${T.why}</p></div>` : `<div class="card"><p><b>${T.ask}</b></p><p class="small mut">Touchez la phrase dans la transcription.${S.tries ? ` Essais : ${S.tries}.` : ''}</p>${S.tries ? '<p class="feedback bad" role="alert">Cette phrase-là ne nous apprend rien de neuf. Réécoutez.</p>' : ''}</div>`}
      <div class="row" style="margin-top:1rem"><a class="btn ghost" href="#/taps">← Toutes les écoutes</a>${T.piece ? `<a class="btn ghost" href="#/p/${esc(T.piece)}">Pièce ${esc(T.piece)}</a>` : ''}</div>`, T.title);
    $$('[data-tl]').forEach((b) => b.onclick = async () => { const l = +b.dataset.tl; if (await confirmDlg('Relever cette phrase pour toute l’équipe ?', 'Relever')) emit('tapmark', { t: id, l }); });
  };

  // ---------- Preuves en 3D : petit moteur de rendu (tampon de profondeur, sans bibliothèque) ----------
  const V3 = {
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  };
  const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  function rotXYZ(r) { // degrés → fonction de rotation
    const [a, b, c] = (r || [0, 0, 0]).map((x) => x * Math.PI / 180); const [sa, ca, sb, cb, sc, cc] = [Math.sin(a), Math.cos(a), Math.sin(b), Math.cos(b), Math.sin(c), Math.cos(c)];
    return ([x, y, z]) => { [y, z] = [y * ca - z * sa, y * sa + z * ca]; [x, z] = [x * cb + z * sb, -x * sb + z * cb]; [x, y] = [x * cc - y * sc, x * sc + y * cc]; return [x, y, z]; };
  }
  // Une forme → triangles [p1,p2,p3,n1,n2,n3,couleur]. Axe principal des cylindres et profils : y (vers le haut).
  function mesh3(parts) {
    const T = [];
    for (const s of parts) {
      const R = rotXYZ(s.rot); const at = s.at || [0, 0, 0]; const col = rgb(s.color || '#999999'); const P = (p) => V3.add(R(p), at);
      const tri = (a, b, c, na, nb, nc) => { const n = na || V3.norm(V3.cross(V3.sub(b, a), V3.sub(c, a))); T.push([P(a), P(b), P(c), R(n), R(nb || n), R(nc || n), col]); };
      const quad = (a, b, c, d, na, nb, nc, nd) => { tri(a, b, c, na, nb, nc); tri(a, c, d, na, nc, nd); };
      if (s.k === 'box') {
        const [w, h, d] = s.size.map((x) => x / 2);
        for (const [n, u, v] of [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]]) {
          const c = (i, j) => [0, 1, 2].map((k) => (n[k] + u[k] * i + v[k] * j) * [w, h, d][k]); quad(c(-1, -1), c(1, -1), c(1, 1), c(-1, 1), n, n, n, n);
        }
      } else if (s.k === 'lathe' || s.k === 'cyl') {
        const pts = s.k === 'cyl' ? [[0, -s.h / 2], [s.r, -s.h / 2], [s.r2 ?? s.r, s.h / 2], [0, s.h / 2]] : s.pts; const N = s.seg || 36;
        for (let i = 0; i < pts.length - 1; i++) {
          const [r1, y1] = pts[i]; const [r2, y2] = pts[i + 1]; const l = Math.hypot(r2 - r1, y2 - y1) || 1; const nr = (y2 - y1) / l; const ny = -(r2 - r1) / l;
          for (let j = 0; j < N; j++) {
            const [a, b] = [j, j + 1].map((k) => k / N * Math.PI * 2); const c = (r, y, t) => [r * Math.sin(t), y, r * Math.cos(t)]; const n = (t) => [nr * Math.sin(t), ny, nr * Math.cos(t)];
            const q = [c(r1, y1, a), c(r1, y1, b), c(r2, y2, b), c(r2, y2, a)]; if (r1 > 0) tri(q[0], q[1], q[2], n(a), n(b), n(b)); if (r2 > 0) tri(q[0], q[2], q[3], n(a), n(b), n(a));
          }
        }
      } else if (s.k === 'ball') {
        const [rx, ry, rz] = [].concat(s.r).length === 3 ? s.r : [s.r, s.r, s.r]; const N = 24; const M = 14;
        const c = (i, j) => { const f = Math.PI * (i / M - 0.5); const t = j / N * Math.PI * 2; return [Math.cos(f) * Math.sin(t), Math.sin(f), Math.cos(f) * Math.cos(t)]; };
        const p = (q) => [q[0] * rx, q[1] * ry, q[2] * rz]; const n = (q) => V3.norm([q[0] / rx, q[1] / ry, q[2] / rz]);
        for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const q = [c(i, j), c(i, j + 1), c(i + 1, j + 1), c(i + 1, j)]; quad(...q.map(p), ...q.map(n)); }
      } else if (s.k === 'ring') {
        const N = s.seg || 32; const M = 10; const arc = (s.arc || 360) * Math.PI / 180;
        const c = (i, j) => { const a = i / N * arc; const b = j / M * Math.PI * 2; const n = [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)]; return [[s.r * Math.cos(a) + n[0] * s.t, s.r * Math.sin(a) + n[1] * s.t, n[2] * s.t], n]; };
        for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const q = [c(i, j), c(i + 1, j), c(i + 1, j + 1), c(i, j + 1)]; quad(...q.map((x) => x[0]), ...q.map((x) => x[1])); }
      } else if (s.k === 'plate') { // contour (sens direct) étoilé autour de son centre, extrudé selon z
        const p = s.poly; const d = (s.d || 6) / 2; const m = s.mid || [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length];
        p.forEach((a, i) => { const b = p[(i + 1) % p.length]; tri([m[0], m[1], d], [a[0], a[1], d], [b[0], b[1], d], [0, 0, 1]); tri([m[0], m[1], -d], [b[0], b[1], -d], [a[0], a[1], -d], [0, 0, -1]); quad([a[0], a[1], -d], [b[0], b[1], -d], [b[0], b[1], d], [a[0], a[1], d]); });
      }
    }
    return T;
  }
  // Texte ou trait posé sur une surface : p, normale n, vecteur « droite » u.
  function render3(cv, model, st) {
    const W = cv.width; const H = cv.height; const ctx = cv.getContext('2d'); const img = ctx.createImageData(W, H); const D8 = img.data; const Z = new Float32Array(W * H).fill(-1e9);
    const [cy, sy, cp, sp] = [Math.cos(st.yaw), Math.sin(st.yaw), Math.cos(st.pitch), Math.sin(st.pitch)];
    const rot = ([x, y, z]) => { const X1 = x * cy + z * sy; const Z1 = -x * sy + z * cy; return [X1, y * cp - Z1 * sp, y * sp + Z1 * cp]; };
    const S = W / 260 * st.zoom; const F = 620; const px = st.px || 0; const py = st.py || 0;
    const proj = (q) => { const k = F / (F - q[2]) * S; return [W / 2 + q[0] * k + px * W, H / 2 - q[1] * k + py * H, q[2]]; };
    const Lt = V3.norm([-0.45, 0.65, 0.75]); const Hf = V3.norm(V3.add(Lt, [0, 0, 1]));
    const lum = (n) => { if (n[2] < 0) n = V3.mul(n, -1); const d = Math.max(0, V3.dot(n, Lt)); const s = Math.pow(Math.max(0, V3.dot(n, Hf)), 24); return [0.36 + 0.7 * d, 70 * s]; };
    for (const t of model.tris) {
      const q = [rot(t[0]), rot(t[1]), rot(t[2])]; const [a, b, c] = q.map(proj); const ar = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(ar) < 1e-6 || (ar > 0 && !model.open)) continue;
      const [i1, i2, i3] = [lum(rot(t[3])), lum(rot(t[4])), lum(rot(t[5]))]; const col = t[6];
      const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))); const x1 = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], c[0]))); const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))); const y1 = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const w1 = ((b[0] - x) * (c[1] - y) - (c[0] - x) * (b[1] - y)) / ar; const w2 = ((c[0] - x) * (a[1] - y) - (a[0] - x) * (c[1] - y)) / ar; const w3 = 1 - w1 - w2;
        if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) continue; const z = w1 * a[2] + w2 * b[2] + w3 * c[2]; const i = y * W + x; if (z <= Z[i]) continue; Z[i] = z;
        const l = w1 * i1[0] + w2 * i2[0] + w3 * i3[0]; const s = w1 * i1[1] + w2 * i2[1] + w3 * i3[1]; D8[i * 4] = col[0] * l + s; D8[i * 4 + 1] = col[1] * l + s; D8[i * 4 + 2] = col[2] * l + s; D8[i * 4 + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const seen = (p, n, tol = 3) => { const r = rot(p); const q = proj(r); const N = rot(n); const xi = Math.round(q[0]); const yi = Math.round(q[1]); return { x: q[0], y: q[1], face: N[2], on: N[2] > 0.12 && xi >= 0 && yi >= 0 && xi < W && yi < H && Z[yi * W + xi] <= r[2] + tol }; };
    for (const d of model.decals) {
      const n = V3.norm(d.n); const v = seen(d.p, n); if (!v.on) continue; const u = V3.norm(d.u || (Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [n[2], 0, -n[0]])); const w = V3.cross(n, u); const p0 = proj(rot(d.p)); const pu = proj(rot(V3.add(d.p, u))); const pv = proj(rot(V3.sub(d.p, w)));
      ctx.save(); ctx.setTransform(pu[0] - p0[0], pu[1] - p0[1], pv[0] - p0[0], pv[1] - p0[1], p0[0], p0[1]); ctx.globalAlpha = Math.min(1, v.face * 2.5);
      if (d.text != null) { ctx.font = `${d.bold ? '700 ' : ''}${d.size || 10}px ${d.font || 'Inter, sans-serif'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = d.color || '#111111'; ctx.fillText(d.text, 0, 0); }
      if (d.path) { const pa = new Path2D(d.path); if (d.fill) { ctx.fillStyle = d.fill; ctx.fill(pa); } if (d.stroke) { ctx.strokeStyle = d.stroke; ctx.lineWidth = d.w || 1; ctx.lineCap = 'round'; ctx.stroke(pa); } }
      ctx.restore();
    }
    return seen;
  }
  const MODELS = new Map();
  function modelOf(O) { let m = MODELS.get(O.id); if (!m) { m = { tris: mesh3(O.parts), decals: O.decals || [], open: !!O.open }; MODELS.set(O.id, m); } return m; }

  views.objs = () => {
    const l = openObjs();
    setView(`<h1>Preuves en 3D</h1><p class="small mut">Prenez l’objet en main : tournez-le, approchez-le. Un détail peut se cacher derrière, dessous, ou en tout petit.</p>
      ${l.length ? `<ul class="list">${l.map((O) => { const n = Object.keys(G.obj3[O.id] || {}).length; return `<li><a class="item" href="#/obj3d/${esc(O.id)}"><span class="tag">🧊</span><span class="grow"><b>${esc(O.name)}</b><span class="sub">${n}/${O.marks.length} détails relevés</span></span>${n < O.marks.length ? '' : '<span class="pill ok">Complet</span>'}</a></li>`; }).join('')}</ul>` : '<p class="mut">Aucun objet à examiner pour l’instant. Fouillez les lieux depuis la carte.</p>'}
      <a class="btn ghost" href="#/hub">← Retour à l’enquête</a>`, 'Preuves en 3D');
  };
  views.obj3d = (id) => {
    const O = objOf(id); if (!O || !sixOpen(O)) return go('#/objs');
    if (heldByOther(O.piece, '#/objs')) return;
    const F = G.obj3[id] || {}; const n = Object.keys(F).length;
    const st = views.obj3d.st && views.obj3d.st.id === id ? views.obj3d.st : (views.obj3d.st = { id, yaw: (O.view || [25, 20])[0] * Math.PI / 180, pitch: (O.view || [25, 20])[1] * Math.PI / 180, zoom: 1 });
    setView(`<h1>${esc(O.name)}</h1><p class="small mut">${O.intro}</p>
      <div class="o3-stage" id="o3" tabindex="0" role="application" aria-label="${esc(O.name)} en 3D. Flèches pour tourner, plus et moins pour zoomer."><canvas id="o3c" width="640" height="640"></canvas><div id="o3m"></div><span class="o3-count">${n}/${O.marks.length}</span></div>
      <div class="row o3-ctl"><button class="btn" data-o="l" aria-label="Tourner à gauche">⟲</button><button class="btn" data-o="r" aria-label="Tourner à droite">⟳</button><button class="btn" data-o="u" aria-label="Voir le dessus">⤒</button><button class="btn" data-o="d" aria-label="Voir le dessous">⤓</button><button class="btn" data-o="+" aria-label="Zoomer">＋</button><button class="btn" data-o="-" aria-label="Dézoomer">－</button><button class="btn ghost" data-o="0">Recentrer</button></div>
      <p class="small mut" id="o3hint" role="status"></p>
      <h2>Détails relevés</h2>${n ? `<ul class="o3-found">${O.marks.filter((m) => F[m.id]).map((m) => `<li class="card"><b>${esc(m.label)}</b><p>${m.text}</p><p class="small mut">Relevé par ${esc(pname(F[m.id].a))}</p></li>`).join('')}</ul>` : '<p class="mut">Rien encore. Tournez l’objet et touchez les repères « + ».</p>'}
      <div class="row"><a class="btn ghost" href="#/objs">← Tous les objets</a>${O.item ? '<a class="btn ghost" href="#/items">Scellés et labo</a>' : ''}${O.piece ? `<a class="btn ghost" href="#/p/${esc(O.piece)}">Pièce ${esc(O.piece)}</a>` : ''}</div>`, O.name);
    const M = modelOf(O); const cv = $('#o3c'); const el = $('#o3'); const mk = $('#o3m'); let raf = 0;
    mk.innerHTML = O.marks.map((m) => `<button type="button" class="o3-mark ${F[m.id] ? 'on' : ''}" data-m="${esc(m.id)}" hidden aria-label="${F[m.id] ? esc(m.label) : 'Détail à examiner'}">${F[m.id] ? '✓' : '+'}</button>`).join('');
    const draw = () => {
      raf = 0; if (!cv.isConnected) return; const seen = render3(cv, M, st); let far = 0;
      O.marks.forEach((m, i) => { const b = mk.children[i]; const v = seen(m.p, V3.norm(m.n), 5); const near = st.zoom >= (m.zoom || 1); if (v.on && v.face > 0.3 && !near && !F[m.id]) far++; b.hidden = !(v.on && v.face > 0.3 && near); b.style.left = v.x / cv.width * 100 + '%'; b.style.top = v.y / cv.height * 100 + '%'; });
      const h = $('#o3hint'); const t = n === O.marks.length ? 'Tout a été relevé sur cet objet.' : far ? 'Il y a quelque chose, par ici. Approchez.' : 'Glissez pour tourner, pincez ou utilisez ＋ pour approcher.'; if (h.textContent !== t) h.textContent = t;
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const lim = () => { st.pitch = Math.max(-1.5, Math.min(1.5, st.pitch)); st.zoom = Math.max(0.8, Math.min(3.2, st.zoom)); ask(); };
    const act = { l: () => { st.yaw -= 0.4; }, r: () => { st.yaw += 0.4; }, u: () => { st.pitch += 0.4; }, d: () => { st.pitch -= 0.4; }, '+': () => { st.zoom *= 1.3; }, '-': () => { st.zoom /= 1.3; }, 0: () => { st.yaw = (O.view || [25, 20])[0] * Math.PI / 180; st.pitch = (O.view || [25, 20])[1] * Math.PI / 180; st.zoom = 1; } };
    $$('[data-o]').forEach((b) => b.onclick = () => { act[b.dataset.o](); lim(); });
    el.onkeydown = (e) => { const k = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', '+': '+', '=': '+', '-': '-' }[e.key]; if (k) { e.preventDefault(); act[k](); lim(); } };
    const pt = new Map(); let gap = 0;
    el.onpointerdown = (e) => { if (e.target.closest('.o3-mark')) return; pt.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; refresh.lock = true; try { el.setPointerCapture(e.pointerId); } catch { /* */ } };
    el.onpointermove = (e) => {
      const o = pt.get(e.pointerId); if (!o) return; const p = [e.clientX, e.clientY]; pt.set(e.pointerId, p);
      if (pt.size >= 2) { const [a, b] = [...pt.values()]; const g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) st.zoom *= g / gap; gap = g; } else { const k = 0.011 / Math.sqrt(st.zoom); st.yaw += (p[0] - o[0]) * k; st.pitch += (p[1] - o[1]) * k; }
      lim();
    };
    el.onpointerup = el.onpointercancel = (e) => { pt.delete(e.pointerId); gap = 0; if (!pt.size) refresh.lock = false; };
    el.onwheel = (e) => { e.preventDefault(); st.zoom *= e.deltaY < 0 ? 1.12 : 1 / 1.12; lim(); };
    $$('.o3-mark').forEach((b) => b.onclick = () => { const m = O.marks.find((x) => x.id === b.dataset.m); if (!F[m.id]) { buzz([40]); emit('obj3', { o: id, m: m.id }); toast('Relevé : ' + m.label); } else openDialog(`<h2>${esc(m.label)}</h2><p>${m.text}</p>`); });
    draw();
  };

  // ---------- Relevé bancaire à analyser ----------
  const eur = (c) => `${Math.floor(c / 100).toLocaleString('fr-FR').replace(/\s/g, ' ')},${String(Math.round(c % 100)).padStart(2, '0')} €`;
  // Seule une cellule qui n'est qu'un montant compte (« Clinique des Acacias, lot de 60 » n'en est pas un).
  const cents = (s) => { const t = String(s || '').trim(); const m = /^[−–+\-\s]*(\d[\d\s]*)(?:,(\d\d))?\s*(€?)$/.exec(t); return m && (m[2] || m[3]) ? +m[1].replace(/\s/g, '') * 100 + +(m[2] || 0) : 0; };
  views.banks = () => {
    const l = openBanks(); if (l.length === 1) return go('#/bank/' + l[0].id);
    setView(`<h1>Relevés bancaires</h1>${l.length ? `<ul class="list">${l.map((B) => `<li><a class="item" href="#/bank/${esc(B.id)}"><span class="tag">🏦</span><span class="grow"><b>${esc(B.title)}</b><span class="sub">${esc(B.holder)}</span></span></a></li>`).join('')}</ul>` : '<p class="mut">Aucun relevé saisi pour l’instant.</p>'}<a class="btn ghost" href="#/hub">← Retour à l’enquête</a>`, 'Relevés bancaires');
  };
  views.bank = (id) => {
    const B = bankOf(id); if (!B || !sixOpen(B)) return go('#/hub');
    if (heldByOther(B.piece, '#/hub')) return;
    const S = G.banks[id] || { tries: 0 }; const need = B.rows.filter((r) => r.bad).length;
    setView(`<h1>${esc(B.title)}</h1><p>${B.intro}</p>
      <form id="bf" class="bankform"><div class="bk-top"><b>${esc(B.bank)}</b><span>${esc(B.holder)}</span></div>
        <fieldset><legend><b>${B.ask}</b> <span class="small">(${plur(need, 'ligne')} à trouver)</span></legend>
        ${B.rows.map((r, i) => `<label class="bk-row ${S.ok ? (r.bad ? 'bad' : 'fine') : ''}">${S.ok ? `<span aria-hidden="true">${r.bad ? '⚠' : '·'}</span>` : `<input type="checkbox" name="bl" value="${i}">`}<span class="bk-cells">${r.c.map((c, j) => (c ? `<span class="${cents(strip(c)) ? 'amt' : ''}"><i>${esc(B.cols[j])}</i> ${c}</span>` : '')).join('')}${S.ok && r.why ? `<em>${r.why}</em>` : ''}</span></label>`).join('')}</fieldset>
        ${S.ok ? '' : `<p class="bk-sum" id="bsum" aria-live="polite"></p><button class="btn primary block">Valider pour l’équipe</button>`}</form>
      ${S.ok ? `<div class="card"><p class="feedback ok">✓ Lignes suspectes trouvées${S.first ? ' du premier coup' : ''} par ${esc(pname(S.by))}.</p><p>${B.okText}</p></div>` : S.tries ? `<p class="feedback bad" role="alert">Pas encore : ${S.last.hit} bonne${S.last.hit > 1 ? 's' : ''} ligne${S.last.hit > 1 ? 's' : ''} sur ${need}${S.last.n > S.last.hit ? `, et ${S.last.n - S.last.hit} de trop` : ''}. Essais : ${S.tries}.</p>` : ''}
      <div class="row" style="margin-top:1rem"><a class="btn ghost" href="#/hub">← Retour à l’enquête</a>${B.piece ? `<a class="btn ghost" href="#/p/${esc(B.piece)}">Pièce ${esc(B.piece)}</a>` : ''}</div>`, B.title);
    const f = $('#bf'); if (S.ok) return; const on = () => $$('input:checked', f).map((x) => +x.value);
    const sum = () => { const l = on(); $('#bsum').textContent = l.length ? `${plur(l.length, 'ligne')} cochée${l.length > 1 ? 's' : ''} · total : ${eur(l.reduce((a, i) => a + B.rows[i].c.reduce((x, c) => x + cents(strip(c)), 0), 0))}` : 'Cochez des lignes : le total se calcule tout seul.'; };
    f.onchange = sum; sum();
    f.onsubmit = (e) => { e.preventDefault(); const l = on(); if (!l.length) return toast('Cochez au moins une ligne.'); emit('bank', { b: id, sel: l }); };
  };

  // ---------- Hub, menu, score, erreurs ----------
  function sixHub() {
    const out = []; const li = (h, tag, t, sub, badge) => `<li><a class="item" href="${h}"><span class="tag">${tag}</span><span class="grow"><b>${t}</b><span class="sub">${sub}</span></span>${badge ? `<span class="pill warn">${badge}</span>` : ''}</a></li>`;
    const T = openTaps(); if (T.length) { const nw = T.filter((x) => !G.tapHeard[x.id]).length; out.push(li('#/taps', '🎧', 'Écoutes téléphoniques', `${T.filter((x) => (G.taps[x.id] || {}).ok).length}/${T.length} analysée(s)`, nw ? `${nw} nouvelle${nw > 1 ? 's' : ''}` : '')); }
    const O = openObjs(); if (O.length) out.push(li('#/objs', '🧊', 'Preuves en 3D', `${plur(O.length, 'objet')} à prendre en main`, O.some((o) => !G.obj3[o.id]) ? 'à examiner' : ''));
    for (const B of openBanks()) out.push(li('#/bank/' + B.id, '🏦', esc(B.title), 'Relevé bancaire : repérer ce qui cloche', (G.banks[B.id] || {}).ok ? '' : 'à analyser'));
    return out.join('');
  }
  function sixDrawer() {
    const e = [];
    if (openTaps().length) e.push(['#/taps', '🎧', 'Écoutes téléphoniques']);
    if (openObjs().length) e.push(['#/objs', '🧊', 'Preuves en 3D']);
    if (openBanks().length) e.push(['#/banks', '🏦', 'Relevé bancaire']);
    return e;
  }
  function sixScore() {
    const parts = []; const B = Object.assign({ taps: 1, banks: 2 }, XD.bonus || {});
    const t = X('taps').filter((x) => (G.taps[x.id] || {}).first).length; if (t && B.taps) parts.push(['Écoutes : phrase clé du premier coup', t * B.taps]);
    const b = X('banks').filter((x) => (G.banks[x.id] || {}).first).length; if (b && B.banks) parts.push(['Relevé bancaire lu du premier coup', b * B.banks]);
    return parts;
  }
  // Seul ce qui a été commencé est commenté : les parties d'avant ces écrans gardent leur bilan.
  function sixErrors(add) {
    for (const T of X('taps')) { const S = G.taps[T.id]; if (S && !S.ok) add('tap:' + T.id, 'bad', `Écoute « ${T.title} » : la phrase clé n’a pas été relevée.`); else if (S) add('tap:' + T.id, S.first ? 'ok' : 'info', `Écoute « ${T.title} » : phrase clé relevée en ${plur(S.tries, 'essai')}.`); }
    for (const O of X('objects3d')) { const F = G.obj3[O.id]; const miss = O.marks.filter((m) => m.key && !(F || {})[m.id]); if (F && miss.length) add('obj3:' + O.id, 'bad', `« ${O.name} » : un détail n’a jamais été vu en 3D (${miss.map((m) => m.label).join(', ')}).`); }
    for (const B of X('banks')) { const S = G.banks[B.id]; if (S && S.tries > 1) add('bank:' + B.id, 'info', `${B.title} : ${plur(S.tries, 'essai')} pour trouver les bonnes lignes.`); }
  }


  // ---------- Codes d'accès (un par épisode, un code maître) ----------
  // Le téléphone ne connaît que des empreintes PBKDF2 (D.access) ; un code juste est mémorisé ici, pour toutes les enquêtes du site.
  const ACC_KEY = 'ns3d-access-v1';
  const EPN = ((D.episodes || []).find((e) => e.current) || {}).num || '1';
  const normCode = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  function accRead() { try { return JSON.parse(localStorage.getItem(ACC_KEY)) || {}; } catch { return {}; } }
  function accWrite(m) { try { localStorage.setItem(ACC_KEY, JSON.stringify(m)); } catch { /* stockage plein */ } }
  // Mise en ligne des codes (21/12/2026). Avant ce correctif, une simple sauvegarde ouvrait l'épisode sans code et l'y
  // marquait « débloqué » : ces déblocages automatiques (partie créée avant cette date) sont annulés une seule fois.
  // Un code tapé, le code maître, ou une partie commencée après un vrai déblocage restent valables.
  const ACC_SINCE = Date.parse('2026-12-21T06:12:04Z'); const ACC_MIG = 'ns3d-access-mig2';
  (function accMigrate() {
    try {
      if (!D.access || localStorage.getItem(ACC_MIG)) return;
      const m = accRead();
      for (const e of D.episodes || []) {
        const st = e.current ? UI.storage : e.storage; if (!m[e.num] || !st) continue;
        let g = null; try { g = JSON.parse(localStorage.getItem(st + '-game-v1')); } catch { /* illisible */ }
        const t0 = g && g.gid ? Math.min(...(g.log || []).map((x) => x.t || 0).filter(Boolean), Infinity) : Infinity;
        if (g && g.gid && !(t0 >= ACC_SINCE)) delete m[e.num];
      }
      accWrite(m); localStorage.setItem(ACC_MIG, '1');
    } catch { /* stockage indisponible */ }
  })();
  // Débloqué seulement par un code (épisode ou maître). Une partie déjà commencée n'est jamais effacée : elle reprend
  // dès que le code est entré.
  function unlocked(num = EPN) {
    if (!D.access) return true;
    const m = accRead(); return !!(m.all || m[num]);
  }
  async function accCheck(code) {
    const A = D.access; const n = normCode(code); if (!A || n.length < 4) return null;
    const te = new TextEncoder(); const key = await crypto.subtle.importKey('raw', te.encode(n), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: te.encode(A.salt), iterations: A.iter, hash: 'SHA-256' }, key, 256);
    const h = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
    if (h === A.master) return 'all';
    return Object.keys(A.episodes).find((k) => A.episodes[k] === h) || null;
  }
  views.lock = () => {
    const cur = (D.episodes || []).find((e) => e.current) || { title: D.meta.title, subtitle: D.meta.subtitle };
    const others = (D.episodes || []).filter((e) => !e.current);
    setView(`<section class="hero lock">
      <div class="emblem">${emblem()}</div>
      <h1>🔒 ${esc(cur.title)}</h1><p class="mut">${esc(cur.subtitle || '')}</p>
      <p>Entre le code d’accès de ton kit pour débloquer cet épisode.</p>
      <form id="accf" class="stack" autocomplete="off">
        <label for="acc" class="small mut">Code d’accès (par exemple MOT-1234)</label>
        <input id="acc" name="acc" type="text" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-describedby="accmsg">
        <button class="btn primary block" type="submit">Débloquer</button>
      </form>
      <p id="accmsg" role="status" aria-live="polite"></p>
      <p class="small mut">Le code est fourni avec ton kit : dans le guide de l’hôte ou dans le livret de règles. Chaque joueur l’entre une seule fois sur son téléphone.</p>
      ${others.length ? `<div class="episodes"><h2>Choisir l’enquête</h2><ul class="list"><li><span class="item current" aria-current="true"><span class="tag">${esc(cur.num || EPN)}</span><span class="grow"><b>${esc(cur.title)}</b><span class="sub">${esc(cur.subtitle || '')} · vous êtes ici</span></span><span aria-label="verrouillée">🔒</span></span></li>${others.map((e) => `<li><a class="item" href="${esc(e.href)}"><span class="tag">${esc(e.num)}</span><span class="grow"><b>${esc(e.title)}</b><span class="sub">${esc(e.subtitle)}</span></span><span aria-label="${unlocked(e.num) ? 'débloquée' : 'verrouillée'}">${unlocked(e.num) ? '→' : '🔒'}</span></a></li>`).join('')}</ul></div>` : ''}
      <p class="small mut vers">Version ${esc(VLABEL)} <button class="btn ghost" id="vcheck" type="button">Vérifier les mises à jour</button></p>
    </section>`, 'Code d’accès');
    $('#vcheck').onclick = () => checkUpdate(true);
    const msg = $('#accmsg');
    $('#accf').onsubmit = async (ev) => {
      ev.preventDefault(); const btn = $('#accf button'); const v = $('#acc').value;
      if (!normCode(v)) { msg.textContent = 'Tape le code d’accès.'; return; }
      btn.disabled = true; msg.textContent = 'Vérification…';
      let r = null; try { r = await accCheck(v); } catch { r = null; }
      btn.disabled = false;
      const m = accRead();
      if (r === 'all' || r === EPN) { if (r === 'all') m.all = 1; else m[EPN] = 1; accWrite(m); welcome = true; if (/^#\/debut/.test(location.hash)) history.replaceState(null, '', '#/'); toast(r === 'all' ? 'Code maître : toutes les enquêtes sont débloquées.' : 'Enquête débloquée sur ce téléphone.'); route(); return; }
      if (r) { m[r] = 1; accWrite(m); const e = (D.episodes || []).find((x) => x.num === r); msg.innerHTML = `Ce code débloque une autre enquête : <a href="${esc(e ? e.href : './')}#/bienvenue"><b>${esc(e ? e.title : r)}</b></a>. Pour celle-ci, il faut son propre code.`; return; }
      msg.textContent = 'Ce code ne marche pas. Vérifie les lettres et les chiffres, puis réessaie.'; $('#acc').select();
    };
    setTimeout(() => { const i = $('#acc'); if (i) i.focus(); }, 50);
  };

  views.home = () => {
    const has = !!G.act; const first = welcome && !has; // code tout juste entré : l'encadré prend la place de l'emblème
    setView(`<section class="hero${first ? ' first' : ''}">
      ${first ? '' : `<div class="emblem">${emblem()}</div>`}
      <h1>${esc(UI.brand[0])} <span>${esc(UI.brand[1])}</span></h1>
      <p class="mut">${esc(D.meta.subtitle)}</p>
      ${first ? howto() : `<p class="tag">${esc(D.meta.tagline)}</p>`}
      ${has ? '' : `<a class="btn primary block start" href="#/debut">Commencer l’enquête</a><p class="small mut solo">${esc(soloText())}</p>`}
      <div class="stack">
        ${has ? '<a class="btn primary block" href="#/hub">Reprendre l’enquête</a>' : ''}
        <a class="btn block" href="#/setup">${has ? 'Nouvelle partie' : 'Créer une partie à plusieurs'}</a>
        <a class="btn block" href="#/joinscan">Rejoindre la partie d’un coéquipier</a>
        <a class="btn ghost block" href="#/rules">Règles du jeu</a>
      </div>
      ${(D.episodes || []).length > 1 ? `<div class="episodes"><h2>Choisir l’enquête</h2><ul class="list">${D.episodes.map((e) => e.current
        ? `<li><span class="item current" aria-current="true"><span class="tag">${esc(e.num)}</span><span class="grow"><b>${esc(e.title)}</b><span class="sub">${esc(e.subtitle)} · vous êtes ici</span></span><span aria-label="débloquée sur ce téléphone">🔓</span></span></li>`
        : `<li><a class="item" href="${esc(e.href)}"><span class="tag">${esc(e.num)}</span><span class="grow"><b>${esc(e.title)}</b><span class="sub">${esc(e.subtitle)}</span></span>${unlocked(e.num) ? '<span aria-hidden="true">→</span>' : '<span aria-label="verrouillée">🔒</span>'}</a></li>`).join('')}</ul>
        <p class="small mut">Chaque enquête garde sa propre partie sur ce téléphone : en changer ne perd rien.</p></div>` : ''}
      <p class="small mut" style="margin-top:2rem">${esc(D.meta.players)} · ${esc(D.meta.duration)}</p>
      <p class="small mut vers">Version ${esc(VLABEL)} <button class="btn ghost" id="vcheck" type="button">Vérifier les mises à jour</button></p>
    </section>`);
    $('#vcheck').onclick = () => checkUpdate(true);
  };

  // « Commencer l'enquête » : une partie en solo, avec les réglages que le formulaire propose d'office, puis le premier document (HOWTO.start).
  // Le journal est le même qu'en passant par le formulaire et l'ouverture de l'enveloppe 1. Une partie en cours n'est jamais remplacée.
  function soloText() { const m = setupDefaults().chrono ? XD.chrono.minutes : 0; return `En solo, sur ce téléphone.${m ? ` Chrono de ${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}, avec pause possible.` : ''}`; }
  views.debut = async () => {
    if (G.act) return location.replace('#/hub');
    if (GAME.gid && !(await confirmDlg('Vous êtes en train de rejoindre une partie. Commencer en solo à la place ?', 'Commencer en solo'))) return location.replace('#/');
    newGame(rid(10));
    emit('setup', { n: 1, ...setupDefaults() }); emit('join', { name: DEV.name || 'Enquêteur', profile: 'solo' }); emit('ready', { act: 1 });
    LOC.signalDone[1] = true; saveLoc(); emit('go', { act: 1 });
    await rebuild(); location.replace(HOWTO.start());
  };

  views.setup = (step) => {
    const st = views.setup.st = views.setup.st || { n: 0 };
    if (!st.n) {
      setView(`<h1>Combien d’enquêteurs ?</h1><p class="mut">Le jeu répartit les pièces du dossier entre les joueurs et adapte le coût des indices.</p>
        <div class="choice-grid four" role="group" aria-label="Nombre de joueurs">${[1, 2, 3, 4].map((n) => `<button data-n="${n}">${n}<small>${n === 1 ? 'Solo' : n + ' profils'}</small></button>`).join('')}</div>
        <p class="small mut" style="margin-top:1rem">Chaque joueur utilise son propre téléphone. Les applications se relient ensuite entre elles par QR code, sans compte ni serveur : pièces transmises, interrogatoires partagés, révélations en même temps.</p>`, 'Nouvelle partie');
      $$('[data-n]').forEach((b) => b.onclick = async () => {
        if (G.act && !(await confirmDlg('Une partie est en cours sur cet appareil. La remplacer par une nouvelle ?', 'Nouvelle partie'))) return;
        st.n = +b.dataset.n; views.setup();
      });
      return;
    }
    const d = D.distribution[st.n];
    setView(`<h1>Votre enquêteur</h1>
      <form id="sf"><label for="nm">Votre prénom (visible par l’équipe)</label><input id="nm" type="text" maxlength="24" autocomplete="given-name" value="${esc(DEV.name)}" required>
      ${st.n > 1 ? `<fieldset class="opts" style="margin-top:.8rem"><legend><b>Votre profil</b></legend>${d.players.map((p, i) => `<label class="opt"><input type="radio" name="pf" value="${p.id}" ${i === 0 ? 'checked' : ''}> <span><b>${profIcon(p.id)} ${esc(p.name)}</b><br><span class="small mut">${esc(p.desc)}</span></span></label>`).join('')}</fieldset>` : ''}
      ${setupExtHtml()}
      <button class="btn primary block" style="margin-top:1rem">Ouvrir le dossier</button></form>
      <button class="btn ghost" id="back" style="margin-top:.6rem">← Changer le nombre de joueurs</button>`, 'Profil');
    $('#back').onclick = () => { st.n = 0; views.setup(); };
    $('#sf').onsubmit = (e) => {
      e.preventDefault();
      const nm = $('#nm').value.trim(); if (!nm) return $('#nm').focus();
      DEV.name = nm; write(K.dev, DEV);
      const pf = st.n === 1 ? 'solo' : ($('input[name=pf]:checked') || {}).value;
      const ext = setupExtRead();
      newGame(rid(10));
      emit('setup', { n: st.n, ...ext });
      emit('join', { name: nm, profile: pf });
      views.setup.st = null;
      go('#/signal');
    };
  };
  function newGame(gid) {
    const old = [...Net.peers.values()]; Net.peers.clear(); Link.stop();
    for (const p of old) { try { p.dc.close(); p.pc.close(); } catch { /* */ } }
    GAME = freshGame(); GAME.gid = gid; known.clear(); saveGame();
    LOC = Object.assign(freshLocal(), { fs: LOC.fs, tts: LOC.tts, autoVoice: LOC.autoVoice, autoInterro: LOC.autoInterro }); saveLoc(); Voice.stop();
    L.acts = { 1: D.act1 }; L.tablet = L.mail = L.epi = null; L.tried = {};
    G = fold([]);
  }

  // Choix du profil pour un invité (après synchronisation)
  views.profile = () => {
    if (!GAME.gid) return go('#/');
    const n = teamSize(); const d = D.distribution[n];
    if (!d) return setView('<h1>Synchronisation…</h1><p class="mut">Patientez pendant la récupération de la partie.</p>');
    const taken = {}; for (const [a, p] of Object.entries(G.players)) if (a !== DEV.id && p.profile) (taken[p.profile] = taken[p.profile] || []).push(p.name);
    setView(`<h1>Votre profil</h1><p class="mut">Partie à ${n} enquêteur${n > 1 ? 's' : ''}. Choisissez un profil libre.</p>
      <form id="pf"><label for="nm">Votre prénom</label><input id="nm" type="text" maxlength="24" value="${esc(DEV.name)}" required>
      <fieldset class="opts" style="margin-top:.8rem"><legend class="sr">Profil</legend>${d.players.map((p) => `<label class="opt"><input type="radio" name="pf" value="${p.id}" ${myProfile() === p.id ? 'checked' : ''}> <span><b>${profIcon(p.id)} ${esc(p.name)}</b>${taken[p.id] ? ` <span class="pill warn">déjà pris par ${esc(taken[p.id].join(', '))}</span>` : ''}<br><span class="small mut">${esc(p.desc)}</span></span></label>`).join('')}</fieldset>
      <button class="btn primary block" style="margin-top:1rem">Valider</button></form>`, 'Profil');
    const free = d.players.find((p) => !taken[p.id]); const chk = $('input[name=pf]:checked');
    if (!chk && free) $(`input[name=pf][value="${free.id}"]`).checked = true;
    $('#pf').onsubmit = (e) => {
      e.preventDefault(); const nm = $('#nm').value.trim(); if (!nm) return;
      const pf = ($('input[name=pf]:checked') || {}).value; if (!pf) return toast('Choisissez un profil.');
      DEV.name = nm; write(K.dev, DEV); emit('join', { name: nm, profile: pf }); go(LOC.signalDone[G.act] ? '#/team' : '#/signal');
    };
  };

  // ---------- Signal : révélation simultanée ----------
  views.signal = () => {
    const n = G.act; const a = L.acts[n]; if (!a) return setView('<h1>Déchiffrement…</h1>');
    const players = Object.entries(G.players);
    const rd = G.ready[n] || {};
    const forced = Object.values(rd).some((r) => r.force);
    const allReady = forced || (players.length && players.every(([id]) => rd[id]));
    const imReady = !!rd[DEV.id];
    let goAt = 0;
    if (allReady) goAt = Math.max(...Object.values(rd).map((r) => r.t)) + 3500;
    const head = n === 1 ? 'Début de l’enquête' : `Verrou de l’acte ${ROMAN[n - 1]} ouvert`;
    const solver = n > 1 ? Object.entries(G.solved).find(([z]) => (puzzle(z) || {}).gate === n) : null;
    setView(`<div class="signal ${allReady ? 'go' : ''}"><p class="small mut">${esc(head)}${solver ? ` — par ${esc(pname(solver[1].a))}` : ''}</p><div class="big">${esc(a.envelope)}</div>
      ${allReady ? `<p class="countdown" id="cd" aria-live="assertive"></p>` : `<p>Attendez que toute l’équipe soit prête pour ouvrir l’<b>${esc(a.envelope.toLowerCase())}</b> ensemble.</p>`}</div>
      <h1 style="margin-top:1.2rem">${esc(a.title)}</h1>
      ${newsOf(n) ? `<a class="card newslink" href="#/news/${n}"><b>📺 ${esc(newsOf(n).channel)} — édition spéciale</b><span class="small mut"> · ${esc(newsOf(n).title)} : à regarder ensemble avant de reprendre</span></a>` : ''}${allReady ? `<p>${a.intro}</p>${ROLES.length && n === 1 ? '<a class="card rolelink" href="#/role"><b>★ Votre rôle et votre information secrète</b><span class="small mut"> — à lire avant de commencer</span></a>' : ''}${n === 1 ? `<div class="card"><h3>Votre rôle</h3><p>${esc(D.meta.playerRole)}</p><p>${D.victim.discovery}</p></div>` : ''}<a class="btn primary block" id="startAct" href="#/hub" style="margin-top:1rem">Commencer l’acte</a>` : `
      <div class="card"><h3>Équipe</h3><ul class="plist">${players.map(([id, p]) => `<li><span class="dot ${Net.online(id) ? 'on' : ''}" aria-hidden="true"></span><b>${esc(id === DEV.id ? p.name + ' (vous)' : p.name)}</b> <span class="small mut">${esc(profLabel(p.profile))}</span> ${rd[id] ? '<span class="pill ok">prêt</span>' : '<span class="pill">en attente</span>'}</li>`).join('')}</ul>
      ${teamSize() > 1 && players.length < teamSize() ? `<p class="small mut">${teamSize() - players.length} enquêteur(s) pas encore relié(s). <a href="#/team">Inviter</a></p>` : ''}</div>
      <button class="btn primary block" id="rdy" ${imReady ? 'disabled' : ''} style="margin-top:1rem">${imReady ? 'Vous êtes prêt — en attente des autres' : 'Je suis prêt'}</button>
      <button class="btn ghost block" id="force" style="margin-top:.5rem">Ouvrir sans attendre</button>`}`, a.title);
    if (!allReady) {
      $('#rdy').onclick = () => emit('ready', { act: n });
      $('#force').onclick = async () => { if (await confirmDlg('Ouvrir l’enveloppe sans attendre les autres ?', 'Ouvrir')) emit('ready', { act: n, force: true }); };
      return;
    }
    const tick = () => {
      const el = $('#cd'); if (!el) return;
      const r = Math.ceil((goAt - Date.now()) / 1000);
      if (r > 0) { el.textContent = `Ouverture dans ${r}…`; setTimeout(tick, 250); }
      else { el.textContent = `Ouvrez l’${a.envelope.toLowerCase()} maintenant.`; if (!views.signal.buzzed) { views.signal.buzzed = true; buzz([200]); } }
    };
    tick();
    $('#startAct').onclick = () => { LOC.signalDone[n] = true; saveLoc(); views.signal.buzzed = false; if (!G.go[n]) emit('go', { act: n }); };
  };

  // ---------- Tableau de bord ----------
  views.hub = () => {
    const a = L.acts[G.act];
    const mine = D.index.filter((i) => i.act <= G.act && canRead(i.id));
    const seenN = mine.filter((i) => G.seen.has(i.id)).length;
    const pz = allPuzzles().filter((z) => z.act <= G.act);
    const done = pz.filter((z) => G.solved[z.id]).length;
    const gate = pz.find((z) => z.gate === G.act + 1);
    const reqs = myRequests();
    setView(`<h1>${esc(a.title)}</h1>
      ${extHubTop()}
      ${reqs.length ? `<div class="notmine"><b>${reqs.length} demande${reqs.length > 1 ? 's' : ''} de pièce en attente.</b> <a href="#/team">Répondre</a></div>` : ''}
      <div class="card"><h3>Objectifs</h3><ul class="objectives">${a.objectives.map((o) => `<li>${o}</li>`).join('')}</ul></div>
      <div class="row" style="margin:.8rem 0"><span class="pill">${seenN}/${mine.length} pièces lues</span><span class="pill">${done}/${pz.length} énigmes résolues</span><span class="pill warn">Indices : −${hintPenalty()} pts</span></div>
      <ul class="list">
        ${gate && !G.solved[gate.id] ? `<li><a class="item" href="#/z/${gate.id}"><span class="tag">🔒</span><span class="grow"><b>${esc(gate.title)}</b><span class="sub">Ouvre l’${esc(D.acts[G.act].envelope.toLowerCase())}, pour toute l’équipe</span></span></a></li>` : ''}
        ${G.act === 3 ? '<li><a class="item" href="#/accuse"><span class="tag">⚖</span><span class="grow"><b>Accusation finale</b><span class="sub">Propositions de l’équipe, puis accusation commune</span></span></a></li>' : ''}
        ${extHub()}
        <li><a class="item" href="#/team"><span class="tag">☍</span><span class="grow"><b>Équipe</b><span class="sub">${Object.keys(G.players).length} enquêteur(s) · ${Net.connectedCount()} liaison(s) active(s)</span></span></a></li>
        ${D.locked.tablet ? `<li><a class="item" href="#/tablet"><span class="tag">${ICON_TABLET}</span><span class="grow"><b>${esc(UI.device)}</b><span class="sub">${L.tablet ? 'Déverrouillée' : 'Verrouillée'}</span></span></a></li>` : ''}
        ${G.act >= 3 && D.locked.mail ? `<li><a class="item" href="#/mail"><span class="tag">✉</span><span class="grow"><b>Messagerie de la victime</b><span class="sub">${L.mail ? 'Ouverte' : 'Mot de passe requis'}</span></span></a></li>` : ''}
        <li><a class="item" href="#/scan"><span class="tag">⌖</span><span class="grow"><b>Scanner un QR code</b><span class="sub">Pièces imprimées, fiches suspects</span></span></a></li>
        <li><a class="item" href="#/code"><span class="tag">⌨</span><span class="grow"><b>Saisir un code</b><span class="sub">Code de secours imprimé sous chaque QR</span></span></a></li>
      </ul>`, 'Enquête');
    bindExtHub();
  };

  // ---------- Dossier ----------
  views.pieces = () => {
    const groups = D.acts.map((a) => {
      const items = D.index.filter((i) => i.act === a.id);
      const open = a.id <= G.act;
      return `<h2>${esc(a.title)}</h2>${open ? '' : `<p class="mut small">${esc(a.envelope)} — scellée. N’ouvrez pas l’enveloppe avant le signal.</p>`}
        <ul class="list">${items.map((i) => {
          const p = open ? piece(i.id) : null; const ok = open && canRead(i.id);
          const hold = holdersOf(i).filter((x) => x !== DEV.id).map((x) => G.players[x].name);
          return `<li><a class="item ${open ? '' : 'locked'} ${G.seen.has(i.id) ? 'seen' : ''}" href="#/p/${i.id}"><span class="tag">${i.id}</span><span class="grow">${open ? `<b>${p.title}</b><span class="sub">${profIcon(holderProfile(i))} ${esc(p.support)}${ok ? '' : ` · chez ${esc(hold.join(', ') || profLabel(holderProfile(i)) + ' (absent)')}`}</span>` : '<b>Pièce scellée</b>'}</span>${ok ? (G.seen.has(i.id) ? '<span class="pill ok">lue</span>' : '') : open ? '<span class="pill">autre joueur</span>' : ''}</a></li>`;
        }).join('')}</ul>`;
    }).join('');
    setView(`<h1>Dossier</h1><p class="mut small">Scannez le QR code d’une pièce imprimée avec le bouton ⌖ pour l’ouvrir ici. Une pièce détenue par un coéquipier peut vous être transmise.</p>${groups}`, 'Dossier');
  };

  views.piece = (id) => {
    id = String(id || '').toUpperCase();
    const idx = D.index.find((i) => i.id === id);
    if (!idx) return setView(`<h1>Pièce introuvable</h1><p>Le code « ${esc(id)} » ne correspond à aucune pièce.</p><a class="btn" href="#/code">Saisir un autre code</a>`);
    if (idx.act > G.act) return setView(`<h1>Pièce ${esc(id)} — scellée</h1><div class="notmine"><p>Cette pièce appartient à l’<b>${esc(D.acts[idx.act - 1].envelope.toLowerCase())}</b>. Ne l’ouvrez pas avant le signal.</p><p class="small mut">Son contenu est chiffré : il sera déverrouillé quand l’équipe aura résolu l’énigme de fin d’acte.</p></div><a class="btn" href="#/hub" style="margin-top:1rem">Retour à l’enquête</a>`, 'Pièce scellée');
    const p = piece(id);
    const holders = holdersOf(idx).filter((x) => x !== DEV.id);
    if (!canRead(id)) {
      const asked = G.requests.some((r) => r.a === DEV.id && r.p === id && !r.done);
      setView(`<h1>${esc(id)} — ${p.title}</h1><div class="notmine"><p>Cette pièce est entre les mains de <b>${esc(holders.map((h) => G.players[h].name).join(', ') || 'l’enquêteur ' + profLabel(holderProfile(idx)) + ', absent pour l’instant')}</b>.</p>
        <p>Demandez-la : votre coéquipier pourra vous la transmettre sur votre téléphone, ou vous la lire. C’est en mettant vos informations en commun que vous résoudrez l’affaire.</p>
        <div class="row">${holders.length ? `<button class="btn primary" id="req" ${asked ? 'disabled' : ''}>${asked ? 'Demande envoyée' : 'Demander la pièce'}</button>` : ''}<button class="btn" id="ovr">Joueur absent ? Consulter quand même</button></div></div>${pieceNav(id)}`, p.title);
      const rq = $('#req'); if (rq) rq.onclick = () => { emit('request', { p: id }); toast('Demande envoyée.'); };
      $('#ovr').onclick = async () => { if (await confirmDlg('Consulter cette pièce sans attendre votre coéquipier ?', 'Consulter')) emit('override', { p: id }); };
      return;
    }
    if (!G.seen.has(id)) setTimeout(() => emit('seen', { p: id }), 0);
    const others = Object.entries(G.players).filter(([a]) => a !== DEV.id && !canRead(id, a));
    const pendingReq = G.requests.filter((r) => r.p === id && !r.done && r.a !== DEV.id && !canRead(id, r.a));
    setView(`<h1 class="sr">${esc(id)} — ${p.title}</h1>
      ${pendingReq.length ? `<div class="notmine"><b>${esc(pendingReq.map((r) => pname(r.a)).join(', '))}</b> vous demande cette pièce.</div>` : ''}
      <div class="paper-wrap">${p.html}</div>${sixPieceBtns(id)}
      <div class="share card"><h3>Partager</h3><div class="row">
        ${others.length ? `<button class="btn primary" id="give">Transmettre à…</button>` : '<span class="small mut">Toute l’équipe a accès à cette pièce.</span>'}
        ${!G.shown.has(id) && Object.keys(G.players).length > 1 ? '<button class="btn" id="show">Montrer à toute l’équipe</button>' : ''}
        <a class="btn ghost" href="#/board?add=${id}">Épingler au tableau</a></div></div>
      ${pieceNav(id)}`, strip(p.title));
    const gb = $('#give'); if (gb) gb.onclick = () => giveDialog(id, others);
    const sb = $('#show'); if (sb) sb.onclick = async () => { if (await confirmDlg(`Montrer la pièce ${id} à toute l’équipe ?`, 'Montrer')) { emit('show', { p: id }); toast('Pièce partagée avec l’équipe.'); } };
  };
  // Barre précédent / suivant, toujours visible au-dessus des onglets, quelle que soit la pièce (lue, transmise ou détenue par un autre).
  function pieceNav(id) {
    const nav = D.index.filter((i) => i.act <= G.act); const k = nav.findIndex((i) => i.id === id);
    const lnk = (i, dir) => { if (!i) return '<span class="pn-void"></span>'; const lock = canRead(i.id) ? '' : ' <span aria-hidden="true">◌</span>'; return `<a class="btn pn-${dir}" href="#/p/${i.id}" aria-label="Pièce ${dir === 'prev' ? 'précédente' : 'suivante'} : ${i.id}${canRead(i.id) ? '' : ' (chez un coéquipier)'}">${dir === 'prev' ? `← ${i.id}${lock}` : `${i.id}${lock} →`}</a>`; };
    return `<nav class="pnav" aria-label="Navigation entre les pièces">${lnk(nav[k - 1], 'prev')}<a class="btn ghost pn-list" href="#/pieces" aria-label="Retour au dossier">${k + 1}/${nav.length}</a>${lnk(nav[k + 1], 'next')}</nav>`;
  }
  function giveDialog(id, others) {
    openDialog(`<h2>Transmettre la pièce ${esc(id)}</h2><p class="small mut">Votre coéquipier la recevra aussitôt sur son téléphone.</p><ul class="list">${others.map(([a, pl]) => `<li><button class="item wide" data-to="${a}"><span class="tag">${profIcon(pl.profile)}</span><span class="grow"><b>${esc(pl.name)}</b><span class="sub">${esc(profLabel(pl.profile))}${Net.online(a) ? ' · relié' : ' · hors ligne (recevra la pièce à la prochaine liaison)'}</span></span></button></li>`).join('')}</ul>`);
    $$('#dlg [data-to]').forEach((b) => b.onclick = () => { emit('give', { p: id, to: b.dataset.to }); $('#dlg').close(); toast(`Pièce ${id} transmise à ${G.players[b.dataset.to].name}.`); });
  }
  function myRequests() {
    return G.requests.filter((r) => !r.done && r.a !== DEV.id && !canRead(r.p, r.a) && canRead(r.p) && (() => { const idx = D.index.find((i) => i.id === r.p); return idx && holds(idx, myProfile()); })());
  }

  // ---------- Suspects ----------
  views.suspects = () => {
    setView(`<h1>Suspects</h1><ul class="list">${D.suspects.map((s) => {
      const it = G.interro[s.id]; const avail = interroData(s.id).nodes.some((n) => n.act <= G.act);
      return `<li><a class="item" href="#/s/${s.id}"><span class="tag">${s.code}</span><span class="grow"><b>${esc(s.name)}</b><span class="sub">${esc(s.role)}</span></span>${it && it.contra.length ? `<span class="pill bad">${it.contra.length} contradiction${it.contra.length > 1 ? 's' : ''}</span>` : avail ? '' : '<span class="pill">plus tard</span>'}</a></li>`;
    }).join('')}</ul>
    <h2>Grille d’analyse commune</h2><p class="small mut">Partagée par toute l’équipe. Touchez pour alterner « ? » → « oui » → « non ».</p>${mmoaTable()}`, 'Suspects');
    bindMmoa();
  };
  function mmoaTable() {
    const cols = [['m', 'Mobile'], ['o', 'Moyen'], ['p', 'Opport.'], ['a', 'Alibi ok']];
    const lab = (v) => ['?', 'oui', 'non'][v || 0];
    return `<div class="scrollx"><table class="mmoa"><thead><tr><th scope="col">Suspect</th>${cols.map(([, l]) => `<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>${D.suspects.map((s) => `<tr><th scope="row">${esc(s.name)}</th>${cols.map(([k, l]) => { const v = (G.marks[s.id] || {})[k] || 0; return `<td><button data-s="${s.id}" data-k="${k}" data-v="${v}" aria-label="${l} pour ${esc(s.name)} : ${lab(v)}">${lab(v)}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function bindMmoa() { $$('.mmoa button').forEach((b) => b.onclick = () => { const v = ((G.marks[b.dataset.s] || {})[b.dataset.k] || 0); emit('mark', { s: b.dataset.s, c: b.dataset.k, v: (v + 1) % 3 }); }); }

  views.suspect = (sid) => {
    const s = suspect(String(sid).toLowerCase()) || D.suspects.find((x) => x.code === String(sid).toUpperCase());
    if (!s) return setView('<h1>Suspect inconnu</h1>');
    const it = G.interro[s.id] || { contra: [], conf: [] }; const avail = interroData(s.id).nodes.some((n) => n.act <= G.act);
    setView(`<div class="suspect-head"><div class="ph">${s.portrait}</div><div><h1>${esc(s.name)}</h1><p class="mut" style="margin:0">${s.age} ans — ${esc(s.role)}</p></div></div>
      <div class="card" style="margin-top:1rem"><p>${s.bio}</p></div>
      ${it.contra.length ? `<h2>Contradictions relevées</h2><ul>${it.contra.map((c) => `<li>Pièce ${esc(c)}</li>`).join('')}</ul>` : ''}
      ${it.conf.length ? '<p><span class="pill warn">Aveu partiel obtenu</span></p>' : ''}
      <div class="row" style="margin-top:1rem">${avail ? `<a class="btn primary" href="#/i/${s.id}">Interroger</a>` : '<span class="pill">Pas encore entendu à ce stade de l’enquête</span>'}<a class="btn" href="#/board?add=${s.id}">Épingler au tableau</a></div>`, s.name);
  };

  // ---------- Interrogatoire partagé ----------
  function moodLabel(m) { return m >= 75 ? 'Hostile' : m >= 45 ? 'Tendu' : 'Calme'; }
  views.interro = (sid) => {
    const s = suspect(sid); if (!s) return go('#/suspects');
    const data = interroData(sid);
    const it = G.interro[sid] || { mood: data.mood, asked: [], log: [], contra: [], conf: [], lockUntil: 0 };
    const locked = it.lockUntil > Date.now();
    const avail = data.nodes.filter((n) => n.act <= G.act && !it.asked.includes(n.id)
      && (!n.requires || ((n.requires.seen || []).every((x) => G.seen.has(x)) && (n.requires.flags || []).every((f) => hasFlag(G, f)))));
    const presentable = allPieces().filter((p) => p.act <= G.act && canRead(p.id));
    const items = Object.keys(G.items).map(item).filter(Boolean);
    const multi = Object.keys(G.players).length > 1;
    setView(`<div class="suspect-head"><div class="ph">${s.portrait}</div><div style="flex:1"><h1>Interrogatoire</h1><p style="margin:0"><b>${esc(s.name)}</b></p>
      <div class="mood" role="meter" aria-label="Humeur" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${it.mood}"><i style="width:${it.mood}%"></i></div><span class="small mut">Humeur : ${moodLabel(it.mood)}${multi ? ' · interrogatoire commun à toute l’équipe' : ''}</span></div></div>
      <div class="row voicebar"><label class="opt inline"><input type="checkbox" id="autoV" ${LOC.autoInterro ? 'checked' : ''}> <span class="small">🔊 Lire les réponses à voix haute</span></label></div>
      <div class="chat" id="chat" aria-live="polite"><div class="bubble sys">${data.intro}</div>${it.log.map((e) => bubble(e, multi, sid)).join('')}</div>
      ${locked ? `<div class="notmine"><p><b>${esc(s.name)} exige la présence d’un avocat.</b> L’interrogatoire reprendra dans <span id="cd"></span>. Profitez-en pour relire le dossier.</p></div>` : `
      <h2>Questions</h2><div class="qlist">${avail.length ? avail.map((n) => `<button class="qbtn" data-q="${n.id}">${n.q}</button>`).join('') : '<p class="mut small">Plus de nouvelle question pour l’instant. Consultez d’autres pièces, relevez des contradictions, ou présentez une pièce.</p>'}</div>
      <h2>Présenter une pièce</h2><label for="pres">Pièce à présenter (parmi celles que vous avez en main)</label>
      <select id="pres"><option value="">— Choisir —</option>${presentable.map((p) => `<option value="${p.id}">${p.id} — ${esc(strip(p.title))}</option>`).join('')}${items.length ? `<optgroup label="Scellés et objets saisis">${items.map((i) => `<option value="@${i.id}">${esc(strip(i.name))}</option>`).join('')}</optgroup>` : ''}</select>
      <button class="btn" id="presBtn" style="margin-top:.6rem">Présenter</button>`}
      <a class="btn ghost" href="#/s/${sid}" style="margin-top:1rem">← Fiche du suspect</a>`, 'Interrogatoire — ' + s.name);
    const ll = (views.interro.len = views.interro.len || {});
    if (ll[sid] !== it.log.length) {
      const was = ll[sid]; ll[sid] = it.log.length; scrollChat();
      const last = it.log[it.log.length - 1];
      if (was != null && LOC.autoInterro && last && last.them) { const b = $$('#chat [data-say]').pop(); if (b) b.click(); }
    }
    $('#autoV').onchange = (e) => { LOC.autoInterro = e.target.checked; saveLoc(); if (!e.target.checked) Voice.stop(); };
    if (locked) { const tick = () => { const r = Math.max(0, Math.ceil((it.lockUntil - Date.now()) / 1000)); const el = $('#cd'); if (!el) return; el.textContent = r + ' s'; if (r <= 0) refresh(); else setTimeout(tick, 1000); }; tick(); return; }
    $$('[data-q]').forEach((b) => b.onclick = () => { emit('ask', { sid, n: b.dataset.q }); setTimeout(scrollChat, 30); });
    $('#presBtn').onclick = () => {
      const pid = $('#pres').value; if (!pid) return toast('Choisissez une pièce.');
      const before = (G.interro[sid] || { contra: [] }).contra.length;
      $('#pres').blur(); emit('present', { sid, p: pid });
      setTimeout(() => { if ((G.interro[sid] || { contra: [] }).contra.length > before) toast('Contradiction relevée !'); scrollChat(); }, 60);
    };
  };
  function bubble(e, multi, sid) {
    if (e.sys) return `<div class="bubble sys">${esc(e.sys)}</div>`;
    if (e.me) return `<div class="bubble me">${multi && e.by ? `<span class="by">${esc(e.by)}</span>` : ''}${esc(e.me)}</div>`;
    const flags = (e.contra ? '<span class="flag contra">Contradiction</span> ' : '') + (e.conf ? '<span class="flag conf">Aveu partiel</span> ' : '') + (e.early ? '<span class="flag early">Mauvais moment</span> ' : '');
    return `<div class="bubble them voicebox">${flags ? flags + '<br>' : ''}<span data-ln>${e.them}</span>${sid ? ` ${sayBtn([{ sp: sid, t: e.them }], '🔊')}` : ''}</div>`;
  }
  function scrollChat() { const c = $('#chat'); if (c && c.lastElementChild) c.lastElementChild.scrollIntoView({ block: 'center' }); }

  // ---------- Énigmes ----------
  views.puzzles = () => {
    const list = D.acts.map((a) => {
      const zs = L.acts[a.id] ? L.acts[a.id].puzzles : null;
      return `<h2>${esc(a.title)}</h2>${zs ? `<ul class="list">${zs.map((z) => { const sv = G.solved[z.id]; return `<li><a class="item" href="#/z/${z.id}"><span class="tag">${sv ? '✓' : z.gate ? '🔒' : '?'}</span><span class="grow"><b>${esc(z.title)}</b><span class="sub">${esc(z.kind)}${sv ? ` · par ${esc(pname(sv.a))}` : ''}</span></span>${sv ? '<span class="pill ok">résolue</span>' : ''}</a></li>`; }).join('')}</ul>` : '<p class="mut small">Énigmes scellées.</p>'}`;
    }).join('');
    setView(`<h1>Énigmes</h1><p class="small mut">Chaque énigme a une réponse unique, déductible des pièces. Une énigme résolue par un coéquipier l’est pour toute l’équipe. Trois niveaux d’indices, partagés eux aussi.</p>${list}`, 'Énigmes');
  };
  views.puzzle = (zid) => {
    const z = puzzle(zid);
    if (!z) return setView('<h1>Énigme scellée</h1><p>Cette énigme appartient à un acte qui n’est pas encore ouvert.</p>');
    const sv = G.solved[z.id]; const used = G.hints[z.id] || 0;
    let input = '';
    if (z.input === 'choice') input = `<fieldset class="opts"><legend class="sr">Réponses</legend>${z.choices.map(([v, l]) => `<label class="opt"><input type="radio" name="a" value="${v}"> <span>${esc(l)}</span></label>`).join('')}</fieldset>`;
    else if (z.input === 'multi') input = `<fieldset class="opts"><legend class="sr">Réponses</legend>${z.choices.map(([v, l]) => `<label class="opt"><input type="checkbox" name="a" value="${v}"> <span>${esc(l)}</span></label>`).join('')}</fieldset>`;
    else input = `<label for="ans">Votre réponse</label><input id="ans" class="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" ${z.input.startsWith('digits') ? `inputmode="numeric" maxlength="${z.input.slice(-1)}"` : 'maxlength="24"'}>`;
    setView(`<p class="small mut">${esc(z.kind)}${z.gate ? ' · verrou de fin d’acte' : ''}</p><h1>${esc(z.title)}</h1><div class="card"><p>${z.prompt}</p><p class="small mut">Pièces utiles : ${z.pieces.map((p) => `<a href="#/p/${p}">${p}</a>`).join(', ')}</p></div>
      ${sv ? `<div class="card"><p class="feedback ok">✓ Résolue par ${esc(pname(sv.a))}.</p><p>${z.reward}</p></div>` : `
      <form id="zf" class="card" novalidate>${input}<button class="btn primary block" style="margin-top:.8rem">Valider pour l’équipe</button><p class="feedback" id="fb" role="alert"></p></form>`}
      <h2>Indices</h2><div class="hints">${z.hints.map((h, i) => i < used ? `<div class="hint"><b>Indice ${i + 1}.</b> ${h}</div>` : '').join('')}</div>
      ${used < 3 && !sv ? `<button class="btn" id="hintBtn" style="margin-top:.6rem">Révéler l’indice ${used + 1} à toute l’équipe (−${hintCost(used)} pts)</button>` : ''}`, z.title);
    const hb = $('#hintBtn'); if (hb) hb.onclick = async () => { if (await confirmDlg(`Révéler l’indice ${used + 1} ? Il coûte ${hintCost(used)} points à l’équipe.`, 'Révéler')) emit('hint', { z: z.id, level: used }); };
    const f = $('#zf'); if (!f) return;
    f.onsubmit = async (e) => {
      e.preventDefault();
      let ans = '';
      if (z.input === 'choice') ans = ($('input[name=a]:checked', f) || {}).value || '';
      else if (z.input === 'multi') ans = $$('input[name=a]:checked', f).map((x) => x.value).sort().join(',');
      else ans = $('#ans').value;
      if (!norm(ans)) { $('#fb').textContent = 'Saisissez une réponse.'; return; }
      document.activeElement.blur();
      await solveAttempt(z, ans, f);
    };
  };
  async function solveAttempt(z, ans, form) {
    const ok = (await puzzleHash(z.id, ans)) === z.hash;
    if (!ok) {
      const fb = $('#fb'); if (fb) { fb.textContent = 'Ce n’est pas la bonne réponse. Relisez les pièces utiles.'; fb.className = 'feedback bad'; }
      if (form) { form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); }
      return false;
    }
    if (!G.solved[z.id]) emit('solve', { z: z.id, ans: norm(ans), gate: z.gate || null });
    toast('Bonne réponse !');
    return true;
  }

  // ---------- Tablette de la victime ----------
  views.tablet = (tab) => {
    if (!L.tablet) {
      let typed = views.tablet.typed || '';
      const draw = () => {
        setView(`<h1 class="sr">${esc(UI.device)}</h1><div class="phone tablet"><div class="status"><span>${esc(UI.deviceModel)}</span><span>${esc(UI.battery)}</span></div>
          <div class="lock"><div class="time">${esc(D.tabletLock.time)}</div><div class="small">${esc(D.tabletLock.date)}</div><p style="margin-top:1.2rem">Saisissez le code</p>
          <div class="dots" aria-label="${typed.length} chiffres saisis">${[0, 1, 2, 3].map((i) => `<i class="${i < typed.length ? 'on' : ''}"></i>`).join('')}</div>
          <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map((k) => `<button data-k="${k}" aria-label="${k === '⌫' ? 'Effacer' : k}">${k}</button>`).join('')}</div>
          <p class="feedback" id="fb" role="alert"></p><p class="small"><a href="#/z/tablette">Énigme et indices</a></p></div></div>`, UI.deviceShort);
        $$('[data-k]').forEach((b) => b.onclick = async () => {
          const k = b.dataset.k;
          if (k === '⌫') typed = typed.slice(0, -1); else if (k !== 'OK' && typed.length < 4) typed += k;
          views.tablet.typed = typed;
          if (typed.length === 4 && k !== '⌫') {
            const ok = await solveAttempt(puzzle('tablette'), typed, $('.phone'));
            views.tablet.typed = '';
            if (!ok) { typed = ''; draw(); $('#fb').textContent = 'Code incorrect.'; $('#fb').className = 'feedback bad'; }
            return;
          }
          draw();
        });
      };
      draw(); return;
    }
    tab = tab || 'sms'; const P = L.tablet;
    const tabs = [['sms', 'Messages'], ['calls', 'Appels'], ['photos', 'Photos'], ['notes', 'Notes'], ['map', 'Lieux'], ['health', 'Santé']];
    let body = '';
    if (tab === 'sms') body = P.threads.map((t) => `<div class="thread-h">${esc(t.with)} <span class="small mut">${esc(t.number)}</span></div><div class="sms">${t.msgs.map((m) => `<div class="m ${m[0]}">${m[2]}<span class="t">${esc(m[1])}</span></div>`).join('')}</div>`).join('');
    if (tab === 'calls') body = `<ul class="list">${P.calls.map((c) => `<li class="item"><span class="grow"><b>${esc(c[2])}</b><span class="sub">${esc(c[0])} · ${esc(c[1])} · ${esc(c[3])}</span></span></li>`).join('')}</ul>`;
    if (tab === 'photos') body = `<div class="ph-grid">${P.photos.map((p) => `<figure><div class="zoomable">${p.svg}</div><figcaption>${p.caption}</figcaption></figure>`).join('')}</div>`;
    if (tab === 'notes') body = P.notes.map((n) => `<div class="card"><b>${n.title}</b><p style="white-space:pre-line;margin:.3rem 0 0">${n.body}</p></div>`).join('');
    if (tab === 'map') body = `<ul class="list">${P.map.map((m) => m[0] === '—' ? `<li class="small mut">${esc(m[1])}</li>` : `<li class="item"><span class="tag">${esc(m[0])}</span><span class="grow">${esc(m[1])}</span></li>`).join('')}</ul>`;
    if (tab === 'health') body = `<table class="grid dark"><thead><tr>${UI.healthCols.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${P.health.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="small">${P.health.note}</p>`;
    setView(`<h1 class="sr">${esc(UI.device)}</h1><div class="phone tablet"><div class="status"><span>${esc(UI.deviceModel)} · ${esc(UI.syncedWith)} ${esc(P.number)}</span><span>${esc(UI.battery)}</span></div>
      <div class="ptabs six" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${k === tab}" data-t="${k}">${l}</button>`).join('')}</div>
      <div role="tabpanel">${body}</div></div>`, UI.deviceShort);
    $$('[data-t]').forEach((b) => b.onclick = () => go('#/tablet/' + b.dataset.t));
  };

  // ---------- Messagerie ----------
  views.mail = (i) => {
    if (G.act < 3) return setView(`<h1>Messagerie</h1><p>${esc(UI.mailNotYet)}</p>`);
    if (!L.mail) {
      setView(`<h1>${esc(UI.mail)}</h1><form id="mf" class="card"><p>${esc(UI.mailMachine)}</p><label for="pw">Mot de passe</label><input id="pw" type="text" class="code" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn primary block" style="margin-top:.8rem">Se connecter</button><p class="feedback" id="fb" role="alert"></p><p class="small"><a href="#/z/mdp">Énigme et indices</a></p></form>`, 'Messagerie');
      $('#mf').onsubmit = async (e) => { e.preventDefault(); document.activeElement.blur(); await solveAttempt(puzzle('mdp'), $('#pw').value, $('#mf')); };
      return;
    }
    const M = L.mail.mails;
    if (i !== undefined && M[+i]) { const m = M[+i]; return setView(`<a class="btn ghost" href="#/mail">← Boîtes</a><h1>${m.subject}</h1><p class="small mut">${esc(m.box)}<br>De : ${m.from}<br>À : ${m.to}<br>${esc(m.date)}</p><div class="card mailbody">${m.body}</div>`, 'Messagerie'); }
    const boxes = [...new Set(M.map((m) => m.box))];
    setView(`<h1>Messagerie</h1>${boxes.map((b) => `<h2>${esc(b)}</h2><ul class="list">${M.map((m, k) => m.box === b ? `<li><a class="item" href="#/mail/${k}"><span class="grow"><b>${m.subject}</b><span class="sub">${m.from} → ${m.to} · ${esc(m.date)}</span></span></a></li>` : '').join('')}</ul>`).join('')}`, 'Messagerie');
  };

  // ---------- Vidéo & répondeur ----------
  views.video = () => {
    const vids = allPieces().filter((p) => p.type === 'cctv' && p.act <= G.act);
    setView(`<h1>${esc(UI.video)}</h1>${vids.map((p) => canRead(p.id) ? `<div class="paper-wrap" style="margin-bottom:1.2rem">${p.html}</div>` : `<div class="notmine">La pièce ${p.id} est chez un coéquipier. <a href="#/p/${p.id}">Demander</a></div>`).join('') || '<p class="mut">Aucun enregistrement pour l’instant.</p>'}`, UI.video);
  };
  views.audio = () => {
    const au = allPieces().filter((p) => p.type === 'audio' && p.act <= G.act);
    setView(`<h1>${esc(UI.audio)}</h1><p class="small mut">Lecture par la synthèse vocale de votre appareil. Transcription intégrale sous chaque enregistrement.</p>${au.map((p) => canRead(p.id) ? `<div class="paper-wrap" style="margin-bottom:1.2rem">${p.html}</div>` : `<div class="notmine">La pièce ${p.id} est chez un coéquipier. <a href="#/p/${p.id}">Demander</a></div>`).join('')}`, UI.audio);
  };

  // ---------- Codes et QR ----------
  function openCode(raw) {
    const s = String(raw).trim();
    classic3(s); if (s.includes('NS3.')) { go('#/join/' + s.slice(s.indexOf('NS3.'))); return true; }
    const hash = s.includes('#/') ? s.slice(s.indexOf('#/')) : null;
    if (hash) { go(hash); return true; }
    const c = norm(s);
    if (D.index.some((i) => i.id === c)) { go('#/p/' + c); return true; }
    const sp = D.suspects.find((x) => x.code === c); if (sp) { go('#/s/' + sp.id); return true; }
    if (D.screens[c]) { go(D.screens[c]); return true; }
    return false;
  }
  views.code = () => {
    setView(`<h1>Saisir un code</h1><p class="mut">Chaque QR code imprimé est accompagné d’un code de secours (ex. <b>A07</b>, <b>S3</b>, <b>${esc(UI.deviceCode)}</b>).</p>
      <form id="cf" class="card"><label for="c">Code</label><input id="c" class="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="10"><button class="btn primary block" style="margin-top:.8rem">Ouvrir</button><p class="feedback" id="fb" role="alert"></p></form>`, 'Code');
    $('#cf').onsubmit = (e) => { e.preventDefault(); const v = $('#c').value; $('#c').blur(); if (!openCode(v)) { $('#fb').textContent = 'Code inconnu.'; $('#fb').className = 'feedback bad'; } };
  };
  views.scan = () => {
    setView(`<h1>Scanner un QR code</h1><p class="mut small">Visez le QR code d’une pièce, d’une fiche suspect ou l’invitation d’un coéquipier.</p>${scanPanel('sc', 'Code ou lien')}`, 'Scanner');
    bindScan('sc', async (txt) => { if (!openCode(txt)) throw new Error('Ce QR code n’appartient pas à ce jeu.'); });
  };

  // ---------- Équipe : liaison, demandes, fil ----------
  views.team = () => {
    if (!GAME.gid) return go('#/');
    const players = Object.entries(G.players);
    const unread = G.chat.filter((m) => m.a !== DEV.id).length;
    if (LOC.chatRead !== unread) { LOC.chatRead = unread; saveLoc(); setTimeout(updateChrome, 0); }
    const reqs = myRequests();
    const missing = teamSize() - players.length;
    setView(`<h1>Équipe</h1>
      <div class="card"><ul class="plist">${players.map(([id, p]) => `<li><span class="dot ${Net.online(id) ? 'on' : ''}" aria-label="${Net.online(id) ? 'relié' : 'hors ligne'}"></span><span class="grow"><b>${esc(p.name)}${id === DEV.id ? ' (vous)' : ''}</b> <span class="small mut">${profIcon(p.profile)} ${esc(profLabel(p.profile))}</span></span></li>`).join('')}</ul>
        ${missing > 0 ? `<p class="small mut">${missing} place${missing > 1 ? 's' : ''} libre${missing > 1 ? 's' : ''} dans l’équipe.</p>` : ''}
        <div class="row" style="margin-top:.6rem">${NSNet.supported && teamSize() > 1 ? '<button class="btn primary" id="inv">＋ Relier un téléphone</button>' : ''}<a class="btn" href="#/profile">Changer de profil</a></div>
        ${teamSize() > 1 ? `<p class="small mut" style="margin-top:.6rem">${Net.connectedCount() ? `${Net.connectedCount()} liaison(s) directe(s) active(s). Gardez l’application ouverte : l’écran reste allumé.` : 'Aucune liaison active. Reliez les téléphones : tout ce que fait l’un apparaît chez les autres.'}</p>` : ''}</div>
      ${reqs.length ? `<h2>Demandes de pièces</h2><ul class="list">${reqs.map((r) => `<li class="item"><span class="grow"><b>${esc(pnameCap(r.a))}</b> demande la pièce <a href="#/p/${r.p}">${r.p}</a></span><button class="btn primary" data-give="${r.p}" data-to="${r.a}">Transmettre</button></li>`).join('')}</ul>` : ''}
      <h2>Fil de l’équipe</h2>
      <form id="chatf" class="row" style="flex-wrap:nowrap"><label for="msg" class="sr">Message</label><input id="msg" type="text" maxlength="600" placeholder="Écrire à l’équipe… (citez une pièce : A05)" autocomplete="off"><button class="btn primary" aria-label="Envoyer">➤</button></form>
      <div class="feed" aria-live="polite">${timeline().map(feedItem).join('') || '<p class="mut small">Rien pour l’instant.</p>'}</div>`, 'Équipe');
    const ib = $('#inv'); if (ib) ib.onclick = inviteDialog;
    $$('[data-give]').forEach((b) => b.onclick = () => { emit('give', { p: b.dataset.give, to: b.dataset.to }); toast('Pièce transmise.'); });
    $('#chatf').onsubmit = (e) => { e.preventDefault(); const v = $('#msg').value.trim(); if (!v) return; $('#msg').value = ''; emit('msg', { txt: v }); $('#msg').focus(); };
  };
  function timeline() {
    const items = [...G.chat.filter((m) => m.txt).map((m) => ({ ...m, type: 'msg' })), ...G.feed.map((f) => ({ ...f, type: 'feed' }))];
    return items.sort((a, b) => b.t - a.t).slice(0, 120);
  }
  const linkify = (s) => esc(s).replace(/\b([ABC](?:0[1-9]|1[0-7]))\b/g, '<a href="#/p/$1">$1</a>').replace(/\b(S[1-8])\b/g, (m) => { const sp = D.suspects.find((x) => x.code === m); return sp ? `<a href="#/s/${sp.id}">${m}</a>` : m; });
  function feedItem(it) {
    const hm = new Date(it.t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    if (it.type === 'msg') return `<div class="fmsg ${it.a === DEV.id ? 'mine' : ''}"><span class="small mut">${esc(pnameCap(it.a))} · ${hm}</span><div>${linkify(it.txt)}</div></div>`;
    return `<div class="fev ${esc(it.kind)}"><span class="small mut">${hm}</span> ${linkify(it.txt)}</div>`;
  }

  // Hôte : affiche une invitation, puis lit la réponse de l'invité.
  async function inviteDialog() {
    const inviteId = rid(5);
    openDialog('<h2>Relier un téléphone</h2><p class="mut">Préparation de l’invitation…</p>', () => { const pd = Net.pending.get(inviteId); if (pd && pd.state !== 'open') { try { pd.pc.close(); } catch { /* */ } Net.pending.delete(inviteId); } Scanner.stop(); });
    let r;
    try { r = await NSNet.invite(GAME.gid, inviteId, { n: DEV.name, e: EPN }); } catch { $('#dlg').innerHTML = '<h2>Liaison impossible</h2><p>Ce navigateur ne permet pas la liaison directe. Vous pouvez jouer sans liaison : partagez les réponses à voix haute.</p><button class="btn" onclick="this.closest(\'dialog\').close()">Fermer</button>'; return; }
    const key = 'inv-' + inviteId;
    const pd = { pc: r.pc, dc: r.dc, state: 'waiting' }; Net.pending.set(inviteId, pd);
    const peer = Net.attach(key, r.pc, r.dc, 'host');
    const link = BASE + '#/join/' + r.code;
    const svg = await qr(link);
    const d = $('#dlg'); if (!d.open) return;
    d.innerHTML = `<div class="row" style="justify-content:flex-end"><button class="btn ghost" data-close>✕ Fermer</button></div>
      <h2>Relier un téléphone</h2>
      <ol class="steps"><li><b>Sur l’autre téléphone</b>, scannez ce QR code (appareil photo, ou bouton ⌖ de l’application).</li></ol>
      <div class="qrbox" aria-label="QR code d’invitation">${svg}</div>
      <div class="row"><button class="btn" id="cpy">Copier le lien d’invitation</button>${navigator.share ? '<button class="btn" id="shr">Partager…</button>' : ''}</div>
      <ol class="steps" start="2"><li>L’autre téléphone affiche à son tour un QR code de réponse : <b>scannez-le ici</b>.</li></ol>
      ${scanPanel('ans', 'Code réponse')}
      <p class="feedback" id="st" role="status"></p>`;
    $('[data-close]', d).onclick = () => d.close();
    $('#cpy').onclick = async () => { try { await navigator.clipboard.writeText(link); toast('Lien copié.'); } catch { prompt('Copiez ce lien :', link); } };
    const sh = $('#shr'); if (sh) sh.onclick = () => navigator.share({ title: D.meta.title, text: 'Rejoins mon enquête', url: link }).catch(() => {});
    bindScan('ans', async (txt) => {
      const ans = await NSNet.readAnswer(txt);
      if (ans.i !== inviteId) throw new Error('Cette réponse correspond à une autre invitation.');
      $('#st').textContent = 'Liaison en cours…'; $('#st').className = 'feedback';
      await NSNet.complete(r.pc, ans);
    });
    const wait = setInterval(() => {
      if (!d.open) { clearInterval(wait); return; }
      if (peer.state === 'open' && peer.remote) {
        clearInterval(wait); pd.state = 'open'; Net.pending.delete(inviteId); Scanner.stop();
        d.innerHTML = `<h2>Téléphone relié ✓</h2><p><b>${esc(peer.name)}</b> est relié à votre appareil. La partie se synchronise.</p><div class="row"><button class="btn primary" id="more">Relier un autre téléphone</button><button class="btn" id="ok">Terminé</button></div>`;
        $('#ok').onclick = () => d.close();
        $('#more').onclick = () => { d.close(); setTimeout(inviteDialog, 50); };
      }
    }, 300);
  }

  // Invité : lit l'invitation, rejoint la partie, affiche la réponse.
  views.joinscan = () => {
    setView(`<h1>Rejoindre une partie</h1><p class="mut">Sur le téléphone de votre coéquipier : <b>Équipe → Relier un téléphone</b>. Scannez le QR code affiché.</p>${scanPanel('js', 'Lien ou code d’invitation')}`, 'Rejoindre');
    bindScan('js', async (txt) => { classic3(txt); if (!txt.includes('NS3.')) throw new Error('Ce QR code n’est pas une invitation.'); go('#/join/' + txt.slice(txt.indexOf('NS3.'))); });
  };
  views.join = async (code) => {
    if (!code) return go('#/joinscan');
    let inv;
    try { inv = await NSNet.readInvite(decodeURIComponent(code)); } catch { return setView('<h1>Invitation illisible</h1><p>Demandez à votre coéquipier d’afficher une nouvelle invitation.</p><a class="btn" href="#/joinscan">Scanner à nouveau</a>'); }
    const st = views.join.st;
    if (st && st.code === code && st.peer) return joinWait(st);
    const sameGame = GAME.gid === inv.g;
    setView(`<h1>Rejoindre l’enquête</h1><p>Invitation de <b>${esc((inv.m && inv.m.n) || 'votre coéquipier')}</b>.</p>
      ${GAME.gid && !sameGame && GAME.log.length ? '<div class="notmine"><p>Une autre partie est en cours sur cet appareil. La rejoindre l’effacera.</p></div>' : ''}
      ${sameGame ? '<p class="small mut">Cet appareil fait déjà partie de cette enquête : la liaison va être rétablie.</p>' : ''}
      <form id="jf"><label for="nm">Votre prénom</label><input id="nm" type="text" maxlength="24" value="${esc(DEV.name)}" required>
      <button class="btn primary block" style="margin-top:1rem">${sameGame ? 'Rétablir la liaison' : 'Rejoindre'}</button></form>${welcome && !G.act ? howto() : ''}`, 'Rejoindre');
    $('#jf').onsubmit = async (e) => {
      e.preventDefault(); const nm = $('#nm').value.trim(); if (!nm) return;
      DEV.name = nm; write(K.dev, DEV);
      if (!sameGame) newGame(inv.g);
      setView('<h1>Rejoindre l’enquête</h1><p class="mut">Préparation de la réponse…</p>');
      let r;
      try { r = await NSNet.answer(inv, { n: nm }); } catch { return setView('<h1>Liaison impossible</h1><p>Ce navigateur ne permet pas la liaison directe, ou l’invitation a expiré. Demandez une nouvelle invitation.</p>'); }
      const peer = Net.attach('j-' + inv.i, r.pc, r.dc, 'guest');
      const svg = await qr(r.code);
      views.join.st = { code, peer, r, svg };
      joinWait(views.join.st);
    };
  };
  function joinWait(st) {
    if (st.peer.state === 'open' && st.peer.remote) {
      views.join.st = null;
      const mine = me();
      if (!mine || !mine.profile) return go('#/profile');
      emit('join', { name: DEV.name, profile: mine.profile });
      return go(LOC.signalDone[G.act] ? '#/team' : '#/signal');
    }
    setView(`<h1>Montrez ce QR code</h1><p>Sur le téléphone de votre coéquipier, scannez ce code avec la zone « réponse » de l’invitation.</p>
      <div class="qrbox big" aria-label="QR code de réponse">${st.svg}</div>
      <details><summary>Pas de caméra ? Code à envoyer</summary><textarea readonly rows="4" id="ansTxt">${esc(st.r.code)}</textarea><button class="btn" id="cpyA">Copier</button></details>
      <p class="mut small" aria-live="polite">${st.peer.state === 'closed' ? 'La liaison a échoué. Demandez une nouvelle invitation.' : 'En attente de la liaison…'}</p>`, 'Rejoindre');
    $('#cpyA').onclick = async () => { try { await navigator.clipboard.writeText(st.r.code); toast('Code copié.'); } catch { $('#ansTxt').select(); } };
    clearTimeout(joinWait.t); joinWait.t = setTimeout(() => { if (location.hash.startsWith('#/join/')) joinWait(st); }, 400);
  }

  // ---------- Tableau d'enquête partagé ----------
  views.board = (q) => {
    const params = new URLSearchParams(q || '');
    const add = params.get('add');
    const B = G.board;
    const pos = { ...B.pos };
    D.suspects.forEach((s, i) => { if (!pos[s.id] && !B.removed.has(s.id)) pos[s.id] = [40 + (i % 4) * 190, 40 + Math.floor(i / 4) * 150]; });
    if (add && !B.pos[add]) { const n = Object.keys(pos).length; emit('pos', { id: add, x: 40 + (n % 6) * 210, y: 340 + Math.floor(n / 6) * 150 }); history.replaceState(null, '', '#/board'); return; }
    const label = (id) => { const s = suspect(id); if (s) return { t: s.name, sub: s.role, sus: true }; const p = piece(id); return p ? { t: id, sub: strip(p.title) } : { t: id, sub: '' }; };
    const links = Object.entries(B.links);
    setView(`<h1>Tableau d’enquête</h1><p class="small mut">Partagé par toute l’équipe. Faites glisser les fiches. Mode « Relier » : touchez deux fiches pour tendre un fil. Touchez une fiche pour l’annoter.</p>
      <div class="row" style="margin-bottom:.6rem"><button class="btn" id="linkMode" aria-pressed="false">Relier</button><button class="btn" id="addPiece">+ Pièce</button><button class="btn ghost" id="clearLinks">Effacer les fils</button></div>
      <div class="board-wrap" id="bw"><div class="board" id="board"><svg class="links" id="links"></svg>${Object.entries(pos).map(([id, [x, y]]) => { const l = label(id); return `<div class="node ${l.sus ? 'sus' : ''}" data-id="${esc(id)}" style="left:${x}px;top:${y}px" tabindex="0" role="button" aria-label="${esc(l.t)}"><span class="pin"></span><b>${esc(l.t)}</b>${esc(l.sub).slice(0, 70)}${B.notes[id] ? `<div class="nnote">${esc(B.notes[id])}</div>` : ''}</div>`; }).join('')}<div class="lklayer" id="lklayer"></div></div></div>
      <h2>Fils tendus</h2><ul id="linklist" class="linklist">${links.map(([k, l]) => `<li><span class="grow"><b>${esc(label(l[0]).t)}</b> ↔ <b>${esc(label(l[1]).t)}</b>${l[2] ? `<span class="lkt">« ${esc(l[2])} »</span>` : '<span class="mut small"> sans légende</span>'} <span class="mut small">(${esc(pname(l[3]))})</span></span><button class="btn ghost" data-edit="${k}" aria-label="Modifier la légende de ce fil">✎</button><button class="btn ghost" data-del="${k}" aria-label="Supprimer ce fil">✕</button></li>`).join('') || '<li class="mut">Aucun fil pour l’instant.</li>'}</ul>
      <h2>Grille d’analyse</h2>${mmoaTable()}`, 'Tableau');
    const bw = $('#bw'); if (views.board.scroll) { bw.scrollLeft = views.board.scroll[0]; bw.scrollTop = views.board.scroll[1]; }
    bw.onscroll = () => { views.board.scroll = [bw.scrollLeft, bw.scrollTop]; };
    bindMmoa(); drawLinks();
    let linkMode = views.board.linkMode || false; let first = null;
    if (linkMode) { $('#linkMode').setAttribute('aria-pressed', 'true'); $('#linkMode').classList.add('primary'); }
    $('#linkMode').onclick = (e) => { linkMode = views.board.linkMode = !linkMode; e.target.setAttribute('aria-pressed', linkMode); e.target.classList.toggle('primary', linkMode); first = null; $$('.node.sel').forEach((n) => n.classList.remove('sel')); };
    $('#clearLinks').onclick = async () => { if (await confirmDlg('Effacer tous les fils du tableau, pour toute l’équipe ?', 'Effacer')) emit('clearlinks'); };
    $('#addPiece').onclick = () => {
      const avail = allPieces().filter((p) => p.act <= G.act && !pos[p.id] && canRead(p.id));
      openDialog(`<h2>Épingler une pièce</h2><ul class="list">${avail.map((p) => `<li><a class="item" href="#/board?add=${p.id}"><span class="tag">${p.id}</span><span class="grow">${p.title}</span></a></li>`).join('') || '<li>Toutes vos pièces sont déjà épinglées.</li>'}</ul>`);
      $$('#dlg a').forEach((a) => a.addEventListener('click', () => $('#dlg').close()));
    };
    $$('[data-del]').forEach((b) => b.onclick = () => emit('unlink', { link: b.dataset.del }));
    const editLink = (k) => {
      const l = G.board.links[k]; if (!l) return;
      openDialog(`<h2>Fil : ${esc(label(l[0]).t)} ↔ ${esc(label(l[1]).t)}</h2><label for="lke">Légende (lisible par toute l’équipe)</label><input id="lke" type="text" maxlength="40" value="${esc(l[2])}">
        <div class="row" style="margin-top:.6rem"><button class="btn primary" id="lkesv">Enregistrer</button><button class="btn danger" id="lkedel">Supprimer le fil</button></div>`);
      $('#lkesv').onclick = () => { const v = $('#lke').value.trim(); $('#dlg').close(); emit('relabel', { link: k, l: v }); };
      $('#lkedel').onclick = () => { $('#dlg').close(); emit('unlink', { link: k }); };
    };
    views.board.editLink = editLink;
    $$('[data-edit]').forEach((b) => b.onclick = () => editLink(b.dataset.edit));
    $$('.node').forEach((n) => {
      let sx, sy, ox, oy, moved = false;
      n.onpointerdown = (e) => { n.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; ox = parseInt(n.style.left); oy = parseInt(n.style.top); moved = false; refresh.lock = true; };
      n.onpointermove = (e) => { if (sx === undefined) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; if (moved) { n.style.left = Math.max(0, ox + dx) + 'px'; n.style.top = Math.max(0, oy + dy) + 'px'; pos[n.dataset.id] = [parseInt(n.style.left), parseInt(n.style.top)]; drawLinks(); } };
      n.onpointerup = () => { if (sx === undefined) return; sx = undefined; refresh.lock = false; const id = n.dataset.id; if (moved) emit('pos', { id, x: parseInt(n.style.left), y: parseInt(n.style.top) }); else activate(n); };
      n.onpointercancel = () => { sx = undefined; refresh.lock = false; };
      n.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(n); } };
    });
    function activate(n) {
      const id = n.dataset.id;
      if (linkMode) {
        if (!first) { first = id; n.classList.add('sel'); return; }
        if (first !== id) { const a = first; first = null; openDialog(`<h2>Nouveau fil</h2><p>${esc(label(a).t)} ↔ ${esc(label(id).t)}</p><label for="lk">Légende (facultatif)</label><input id="lk" type="text" maxlength="40"><button class="btn primary" id="lkok" style="margin-top:.6rem">Tendre le fil</button>`);
          $('#lkok').onclick = () => { const l = $('#lk').value.trim(); $('#dlg').close(); emit('link', { from: a, to: id, l }); }; return; }
        first = null; $$('.node.sel').forEach((x) => x.classList.remove('sel')); return;
      }
      openDialog(`<h2>Note : ${esc(label(id).t)}</h2><label for="nt">Annotation visible par l’équipe</label><textarea id="nt" maxlength="140">${esc(B.notes[id] || '')}</textarea>
        <div class="row" style="margin-top:.6rem"><button class="btn primary" id="sv">Enregistrer</button>${piece(id) ? `<a class="btn" href="#/p/${id}">Ouvrir la pièce</a>` : `<a class="btn" href="#/s/${id}">Ouvrir la fiche</a>`}<button class="btn danger" id="rm">Retirer du tableau</button></div>`);
      $('#sv').onclick = () => { const v = $('#nt').value.trim(); $('#dlg').close(); emit('note', { id, txt: v }); };
      $('#rm').onclick = () => { $('#dlg').close(); emit('remove', { id }); };
      $$('#dlg a').forEach((a) => a.addEventListener('click', () => $('#dlg').close()));
    }
  };
  // Fils et légendes. Les légendes sont des étiquettes HTML au premier plan (au-dessus des fiches et des fils),
  // sur fond contrasté, placées le long du fil à un endroit qui ne recouvre aucune fiche ni autre légende.
  function drawLinks() {
    const svgEl = $('#links'); const layer = $('#lklayer'); if (!svgEl) return;
    const nodes = $$('.node'); const box = (n) => ({ x: n.offsetLeft, y: n.offsetTop, w: n.offsetWidth, h: n.offsetHeight });
    const nb = {}; nodes.forEach((n) => { nb[n.dataset.id] = box(n); });
    const ctr = (id) => { const r = nb[id]; return r ? [r.x + r.w / 2, r.y + r.h / 2] : null; };
    const links = Object.entries(G.board.links).map(([k, [a, b, l]]) => ({ k, l, p: ctr(a), q: ctr(b) })).filter((x) => x.p && x.q);
    svgEl.innerHTML = links.map(({ p, q }) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`).join('');
    if (!layer) return;
    const withL = links.filter((x) => x.l);
    layer.innerHTML = withL.map((x) => `<button class="lklabel" data-link="${x.k}" title="Toucher pour relire ou modifier">${esc(x.l)}</button>`).join('');
    const obst = Object.values(nb).map((r) => ({ x: r.x - 6, y: r.y - 10, w: r.w + 12, h: r.h + 16 }));
    const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    const placed = [];
    const TS = [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.12, 0.88];
    $$('.lklabel', layer).forEach((el, i) => {
      const { p, q } = withL[i]; const w = el.offsetWidth, h = el.offsetHeight;
      const dx = q[0] - p[0], dy = q[1] - p[1]; const len = Math.hypot(dx, dy) || 1; const nx = -dy / len, ny = dx / len;
      let best = null, bestScore = Infinity;
      outer: for (const off of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) for (const t of TS) {
        const cx = p[0] + dx * t + nx * off * (h + 4), cy = p[1] + dy * t + ny * off * (h + 4);
        const r = { x: Math.max(2, cx - w / 2), y: Math.max(2, cy - h / 2), w, h };
        const score = obst.filter((o) => hit(r, o)).length * 10 + placed.filter((o) => hit(r, o)).length * 10 + Math.abs(off) * 0.5 + Math.abs(t - 0.5);
        if (score < bestScore) { bestScore = score; best = r; }
        if (score < 1) break outer;
      }
      placed.push(best); el.style.left = best.x + 'px'; el.style.top = best.y + 'px';
      el.onclick = (e) => { e.stopPropagation(); if (views.board.editLink) views.board.editLink(el.dataset.link); };
    });
  }


  // ---------- Accusation commune ----------
  // « {qui} » dans une question ou une réponse : prénom du coupable choisi à la première ligne (sinon « le coupable »).
  function accFill(txt, quiVal) {
    if (!String(txt).includes('{qui}')) return txt;
    const q = D.accusation.questions.find((x) => x.id === 'qui'); const c = q && q.choices.find((x) => x[0] === quiVal);
    return String(txt).replace(/\{qui\}/g, c ? c[1].split(' ')[0] : 'le coupable');
  }
  function accRefill() { const c = $('#af input[name=qui]:checked'); $$('#af [data-tpl]').forEach((el) => { el.textContent = accFill(el.dataset.tpl, c && c.value); }); }
  views.accuse = () => {
    if (G.act < 3) return setView('<h1>Accusation finale</h1><div class="notmine"><p>La procureure n’acceptera une accusation qu’à l’acte III, quand tous les alibis auront été vérifiés.</p></div>', 'Accusation');
    if (G.final) return go('#/result');
    const A = D.accusation; const mine = G.votes[DEV.id] || {};
    const players = Object.entries(G.players);
    const multi = players.length > 1;
    const agree = (qid) => { const vals = players.map(([a]) => (G.votes[a] || {})[qid]).filter(Boolean); return vals.length === players.length && new Set(vals).size === 1; };
    setView(`<h1>Accusation finale</h1><p>${A.intro}</p>
      ${multi ? '<p class="small mut">Chacun indique sa proposition ; elles s’affichent chez tous. Quand l’équipe est d’accord, l’un de vous porte l’accusation au nom de tous.</p>' : ''}
      <p class="small mut">Accusations rejetées : ${G.accusations.length} (−${D.hintCosts.wrongAccusationPenalty} pts chacune).</p>
      <form id="af">${A.questions.map((q) => `<fieldset class="card opts"><legend><b data-tpl="${esc(q.text)}">${esc(accFill(q.text, mine.qui))}</b> <span class="small mut">(${q.points} pts)</span> ${multi ? (agree(q.id) ? '<span class="pill ok">accord</span>' : '<span class="pill warn">à discuter</span>') : ''}</legend>${q.choices.map(([v, l]) => {
        const who = multi ? players.filter(([a]) => (G.votes[a] || {})[q.id] === v).map(([a, p]) => p.name) : [];
        return `<label class="opt"><input type="radio" name="${q.id}" value="${v}" ${mine[q.id] === v ? 'checked' : ''}> <span><span data-tpl="${esc(l)}">${esc(accFill(l, mine.qui))}</span>${who.length ? ` <span class="votes">${who.map((w) => `<span class="pill">${esc(w)}</span>`).join(' ')}</span>` : ''}</span></label>`;
      }).join('')}</fieldset>`).join('')}
      <button class="btn primary block">Porter l’accusation au nom de l’équipe</button><p class="feedback" id="fb" role="alert"></p></form>`, 'Accusation');
    $$('#af input[type=radio]').forEach((r) => r.onchange = () => { refresh.lock = true; emit('vote', { ans: { [r.name]: r.value } }); refresh.lock = false; if (r.name === 'qui') accRefill(); });
    $('#af').onsubmit = async (e) => {
      e.preventDefault();
      const ans = {}; for (const q of A.questions) { const c = $(`input[name=${q.id}]:checked`); if (!c) { $('#fb').textContent = 'Répondez à toutes les questions.'; $('#fb').className = 'feedback bad'; return; } ans[q.id] = c.value; }
      const dis = multi ? A.questions.filter((q) => players.some(([a]) => (G.votes[a] || {})[q.id] !== ans[q.id])) : [];
      const detail = dis.length ? `<p class="feedback bad">Désaccord sur : ${dis.map((q) => esc(accFill(q.text, ans.qui))).join(' · ')}</p>` : '';
      if (!(await confirmDlg(multi ? 'Porter cette accusation au nom de toute l’équipe ?' : 'Confirmer cette accusation devant la procureure ?', 'Accuser', detail))) return;
      let pts = 0; const res = {};
      for (const q of A.questions) { res[q.id] = (await accHash(q.id, ans[q.id])) === q.hash; if (res[q.id]) pts += q.points; }
      emit('accuse', { ans, res, pts });
      go(res.qui ? '#/result' : '#/result/fail');
    };
  };
  views.result = (mode) => {
    if (mode === 'fail' || (!G.final && G.accusations.length)) {
      const last = G.accusations[G.accusations.length - 1];
      if (!last) return go('#/accuse');
      return setView(`<h1>Accusation rejetée</h1><div class="notmine"><p>La procureure referme le dossier : « Votre suspect a un alibi. Reprenez l’enquête. »</p><p class="small">Accusation portée par ${esc(pname(last.a))}. Réponses justes sur les autres points : ${Object.entries(last.res).filter(([k, v]) => k !== 'qui' && v).length} sur ${D.accusation.questions.length - 1}.</p></div>
        <div class="row" style="margin-top:1rem"><a class="btn primary" href="#/accuse">Réessayer (−${D.hintCosts.wrongAccusationPenalty} pts)</a><a class="btn" href="#/truth">Abandonner : révéler la vérité</a></div>`, 'Accusation rejetée');
    }
    if (!G.final) return go('#/accuse');
    if (!L.epi) return setView('<h1>Déchiffrement…</h1>');
    const F = G.final; const E = L.epi; const A = D.accusation;
    const xs = extScore(F); const xsum = xs.reduce((a, [, v]) => a + v, 0);
    const score = Math.max(0, Math.min(100, F.pts - hintPenalty() - G.accusations.length * D.hintCosts.wrongAccusationPenalty + xsum));
    const dur = Math.round((F.t - (G.created || F.t)) / 60000);
    if (!views.result.saved) { views.result.saved = true; memSave({ played: true, solved: true, wrong: [...new Set(G.accusations.map((x) => x.ans.qui))], score, at: F.t }); }
    setView(`<h1>Affaire résolue</h1><div class="score" aria-label="Score ${score} sur 100">${score}<span style="font-size:1.4rem">/100</span></div>
      <p class="mut" style="text-align:center">${F.pts} pts d’accusation · −${hintPenalty()} pts d’indices · −${G.accusations.length * D.hintCosts.wrongAccusationPenalty} pts d’erreurs · ${Math.floor(dur / 60)} h ${String(dur % 60).padStart(2, '0')}${xs.map(([l, v]) => ` · ${v > 0 ? '+' : '−'}${Math.abs(v)} pts ${esc(l.toLowerCase())}`).join('')}</p>
      <div class="card"><ul>${A.questions.map((q) => `<li>${F.res[q.id] ? '✓' : '✗'} <b>${esc(accFill(q.text, E.answers.qui))}</b> ${esc(accFill(q.choices.find((c) => c[0] === E.answers[q.id])[1], E.answers.qui))}</li>`).join('')}</ul></div>
      ${E.trial ? `<a class="btn primary block" href="#/trial" style="margin-top:1rem">⚖ ${G.trial && G.trial.done ? 'Revoir le procès éclair' : 'Procès éclair : défendre vos preuves face à l’avocat'}</a>` : ''}
      ${E.replay ? `<a class="btn ${E.trial ? '' : 'primary'} block" href="#/film" style="margin-top:1rem">▶ Voir la nuit rejouée (film)</a>` : ''}
      <a class="btn ${E.replay || E.trial ? '' : 'primary'} block" href="#/epilogue" style="margin-top:1rem">Lire l’épilogue</a>`, 'Résultat');
  };
  views.truth = () => {
    setView('<h1>Révéler la vérité</h1><p>Saisissez le <b>code vérité</b> imprimé en première page du livret de solution.</p><form id="tf" class="card"><label for="tc">Code vérité</label><input id="tc" class="code" type="text" autocomplete="off"><button class="btn primary block" style="margin-top:.8rem">Révéler</button><p class="feedback" id="fb" role="alert"></p></form>', 'Vérité');
    $('#tf').onsubmit = async (e) => {
      e.preventDefault(); const v = $('#tc').value; $('#tc').blur();
      try { L.epi = await decryptBlob(D.locked.epiTruth, v); emit('truth', { code: norm(v) }); go('#/epilogue'); } catch { $('#fb').textContent = 'Code vérité incorrect.'; $('#fb').className = 'feedback bad'; }
    };
  };
  views.epilogue = () => {
    if (!L.epi) return go('#/accuse');
    const E = L.epi;
    setView(`<h1>Épilogue</h1><div class="epi">${E.epilogue.map((p) => `<p>${p}</p>`).join('')}</div>
      <h2>L’affaire en bref</h2><div class="card"><p>${E.summary}</p></div>
      <h2>Le raisonnement</h2><ol>${E.chain.map((c) => `<li>${c}</li>`).join('')}</ol>
      <h2>Pourquoi les autres sont innocents</h2><ul>${E.eliminations.map((e) => `<li><b>${esc(suspect(e.suspect).name)}</b> — ${e.reason} <span class="small mut">(${e.pieces.join(', ')})</span></li>`).join('')}</ul>
      <h2>La mise en scène</h2><p>${E.staging}</p><h2>Les retournements</h2><p>${E.twist}</p>
      ${E.replay ? '<a class="btn primary block" href="#/film" style="margin-top:1rem">▶ Voir la nuit rejouée (film)</a>' : ''}
      <a class="btn block" href="#/settings" style="margin-top:1rem">Partie et paramètres</a>`, 'Épilogue');
  };

  // ---------- Règles & paramètres ----------
  views.rules = () => {
    setView(`<h1>Règles du jeu</h1>
      <div class="card"><h3>Le but</h3><p>${esc(UI.goal)} Une seule solution est possible ; elle se déduit des pièces, sans connaissance extérieure.</p></div>
      <div class="card"><h3>Le matériel</h3><p>Un dossier imprimé en trois enveloppes (actes I, II et III), un livret de règles, du matériel à découper, un livret de solution scellé, et cette application sur le téléphone de chaque joueur.</p></div>
      <div class="card"><h3>Relier les téléphones</h3><p>Un joueur crée la partie. Les autres le rejoignent : <b>Équipe → Relier un téléphone</b> sur le premier appareil, puis on scanne le QR code avec le second, qui affiche un QR de réponse à scanner en retour. Aucun compte, aucun serveur : les téléphones communiquent directement, de préférence sur le même réseau Wi-Fi. Chaque nouveau téléphone peut être relié à n’importe quel appareil déjà dans la partie.</p>
        <p>Une fois reliés : les pièces se transmettent d’un téléphone à l’autre, les interrogatoires, les énigmes, les indices, le tableau et la grille d’analyse sont communs, et les signaux d’ouverture des enveloppes apparaissent chez tous en même temps. Une liaison coupée (veille, Wi-Fi) ? Un bandeau l’indique et la reconnexion est automatique, par un coéquipier encore relié ou par un point de rendez-vous chiffré sur Internet ; à son retour, chaque téléphone récupère ce qu’il a manqué. Rien n’est perdu : chaque téléphone garde toute la partie.</p></div>
      <div class="card"><h3>Les actes</h3><p>N’ouvrez une enveloppe que lorsque l’application affiche son <b>signal</b>. Chacun appuie sur « Je suis prêt » ; quand toute l’équipe l’est, un compte à rebours s’affiche partout et vous ouvrez l’enveloppe ensemble.</p></div>
      <div class="card"><h3>À plusieurs</h3><p>De 2 à 4 joueurs, chacun choisit un profil (▲ Terrain, ● Scientifique, ■ Interrogatoire, ◆ Archives ; à deux, Ⓐ et Ⓑ) et reçoit les pièces portant son symbole. Certaines informations n’existent que dans le dossier d’un seul joueur : lisez-les à voix haute, transmettez-les, croisez-les. Un joueur absent ? Toute pièce reste consultable.</p></div>
      <div class="card"><h3>Interrogatoires</h3><p>Posez des questions et présentez des pièces. Présentée au bon moment, une pièce révèle une contradiction et peut arracher un aveu partiel. Trop tôt ou en vain, elle agace le suspect : à bout de patience, il réclame son avocat pendant 90 secondes.</p></div>
      <div class="card"><h3>Indices et score</h3><p>Chaque énigme propose trois indices (${D.hintCosts.levels.join(', ')} pts, multipliés selon le nombre de joueurs). L’accusation finale rapporte jusqu’à 100 points ; chaque accusation rejetée en coûte ${D.hintCosts.wrongAccusationPenalty}.</p></div>
      <p class="small mut">${esc(D.meta.disclaimer)}</p>`, 'Règles');
  };
  views.settings = () => {
    const pl = me();
    setView(`<h1>Partie et paramètres</h1>
      <div class="card"><p>Partie : ${GAME.gid ? esc(GAME.gid) : '—'} · ${teamSize()} enquêteur(s)<br>Vous : ${esc(DEV.name || '—')} · ${esc(pl ? profLabel(pl.profile) : '—')}<br>Acte : ${G.act || '—'} · Énigmes résolues : ${Object.keys(G.solved).length} · Événements : ${GAME.log.length}</p><p class="small mut">La partie est sauvegardée sur cet appareil. Vous pouvez fermer l’application et reprendre plus tard, puis relier à nouveau les téléphones.</p></div>
      <div class="card"><label for="fs">Taille du texte</label><select id="fs">${[['16px', 'Normale'], ['18px', 'Grande'], ['20px', 'Très grande']].map(([v, l]) => `<option value="${v}" ${LOC.fs === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="card"><h3>Réinitialiser</h3><p>Efface la partie sur cet appareil (pas sur ceux des coéquipiers).</p><button class="btn danger" id="reset">Réinitialiser la partie</button></div>
      <p class="small mut vers">Version ${esc(VLABEL)} <button class="btn ghost" id="vcheck" type="button">Vérifier les mises à jour</button></p>`, 'Paramètres');
    $('#vcheck').onclick = () => checkUpdate(true);
    $('#fs').onchange = (e) => { LOC.fs = e.target.value; saveLoc(); applySettings(); };
    $('#reset').onclick = async () => { if (await confirmDlg('Réinitialiser la partie sur cet appareil ?', 'Réinitialiser')) { newGame(null); localStorage.removeItem(K.game); GAME = freshGame(); updateChrome(); go('#/'); toast('Partie réinitialisée.'); } };
  };
  function applySettings() { document.documentElement.style.setProperty('--fs', LOC.fs || '17px'); }

  function emblem() {
    if (UI.emblem) return UI.emblem;
    return '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="none" stroke="#c98a3c" stroke-width="4"/><path d="M60,22 C74,48 84,60 84,74 A24,24 0 0 1 36,74 C36,60 46,48 60,22 Z" fill="none" stroke="#ece8e0" stroke-width="4"/><text x="60" y="84" text-anchor="middle" font-family="Oswald" font-size="26" fill="#c98a3c">9</text></svg>';
  }

  // ---------- Routeur ----------
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function route(soft) {
    if (!soft) { stopSpeech(); Voice.stop(); clearTimeout(views.film && views.film.t); Scanner.stop(); setView.same = false; }
    $('#drawer').hidden = true;
    const h = location.hash.replace(/^#\/?/, ''); const [path, query] = h.split('?'); const [v, ...rest] = path.split('/'); const arg = rest.join('/');
    if (!soft) updateChrome();
    if (!unlocked() && v !== 'settings') { if (soft) return; return views.lock(); } // code d'accès : le lien demandé reste dans l'adresse et s'ouvre juste après
    if (soft && ['join', 'joinscan', 'scan', 'setup', 'code', 'truth', 'debut'].includes(v)) return; // écrans de saisie : pas de re-rendu automatique
    const free = ['', 'setup', 'rules', 'settings', 'join', 'joinscan', 'scan', 'profile', 'code', 'debut', 'bienvenue'];
    if (!free.includes(v) && !G.act) return views.home();
    if (G.act && !free.includes(v) && v !== 'team' && v !== 'news' && v !== 'role') {
      if (teamSize() > 1 && !myProfile()) return go('#/profile');
      if (!LOC.signalDone[G.act] && v !== 'signal' && !G.final) return go('#/signal');
    }
    switch (v) {
      case '': return views.home();
      case 'debut': return views.debut();
      case 'bienvenue': welcome = true; return location.replace('#/'); // le code vient d'être entré sur la page d'une autre enquête
      case 'setup': return views.setup();
      case 'profile': return views.profile();
      case 'signal': return LOC.signalDone[G.act] && !soft ? go('#/hub') : views.signal();
      case 'hub': return views.hub();
      case 'pieces': return views.pieces();
      case 'p': return views.piece(arg);
      case 'suspects': return views.suspects();
      case 's': return views.suspect(arg);
      case 'i': return views.interro(arg);
      case 'puzzles': return views.puzzles();
      case 'z': return views.puzzle(arg);
      case 'tablet': return views.tablet(arg);
      case 'mail': return views.mail(arg || undefined);
      case 'video': return views.video();
      case 'audio': return views.audio();
      case 'code': return views.code();
      case 'scan': return views.scan();
      case 'team': return views.team();
      case 'join': return views.join(arg);
      case 'joinscan': return views.joinscan();
      case 'board': return views.board(query);
      case 'accuse': return views.accuse();
      case 'result': return views.result(arg);
      case 'truth': return views.truth();
      case 'epilogue': return views.epilogue();
      case 'rules': return views.rules();
      case 'phone': return views.phone(arg);
      case 'map': return views.map();
      case 'place': return views.place(arg);
      case 'scene': return views.scene(arg);
      case 'items': return views.items();
      case 'news': return views.news(arg);
      case 'frise': return views.frise();
      case 'carnet': return views.carnet();
      case 'confront': return views.confront(arg);
      case 'film': return views.film();
      case 'role': return views.role();
      case 'autopsy': return views.autopsy(arg);
      case 'cipher': return views.cipher(arg);
      case 'second': return views.second();
      case 'reco': return views.reco();
      case 'trial': return views.trial();
      case 'dna': return views.dna();
      case 'ar': return views.ar(arg);
      case 'plan3d': return views.plan3d();
      case 'chief': return views.chief(arg);
      case 'walk': return views.walk();
      case 'crack': return views.crack(arg);
      case 'taps': return views.taps();
      case 'tap': return views.tap(arg);
      case 'objs': return views.objs();
      case 'obj3d': return views.obj3d(arg);
      case 'banks': return views.banks();
      case 'bank': return views.bank(arg);
      case 'settings': return views.settings();
      case 'call': case 'msg': case 'item': return views[v](arg);
      default: return views.home();
    }
  }
  window.addEventListener('hashchange', () => route());

  // Accès de test : état courant et liaisons.
  // ---------- Mises à jour : une nouvelle version en ligne s'installe seule ----------
  // La partie est enregistrée sur le téléphone à chaque événement : recharger ne perd rien.
  async function checkUpdate(manual) {
    if (location.protocol === 'file:') return;
    let v = null;
    try { const r = await fetch('version.json?v=' + Date.now(), { cache: 'no-store' }); if (r.ok) v = await r.json(); } catch { /* hors ligne */ }
    if (!v || !v.version || v.offline) { if (manual) toast('Impossible de vérifier : pas de connexion. Votre version : ' + VLABEL); return; }
    if (v.version === D.version) { if (manual) toast('Vous avez la dernière version : ' + VLABEL); return; }
    showUpdate(v);
  }
  function showUpdate(v) {
    let b = $('#updbar'); if (!b) { b = document.createElement('div'); b.id = 'updbar'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
    const lbl = `${v.release || ''} (${String(v.version).slice(0, 7)})`.trim();
    b.innerHTML = `<span>Nouvelle version ${esc(lbl)} disponible. Votre partie est conservée.</span> <button class="btn primary" id="updgo">Mettre à jour</button>`;
    b.hidden = false; $('#updgo').onclick = () => applyUpdate(v);
    // Mise à jour automatique quand personne n'écrit ni ne lit une fenêtre (une seule tentative par version).
    const key = 'ns3d-upd-' + v.version;
    if (!sessionStorage.getItem(key)) {
      clearTimeout(showUpdate.t);
      const tryAuto = () => { const busy = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || ($('#dlg') && $('#dlg').open) || (window.speechSynthesis && speechSynthesis.speaking); if (busy) { showUpdate.t = setTimeout(tryAuto, 5000); return; } sessionStorage.setItem(key, '1'); applyUpdate(v); };
      showUpdate.t = setTimeout(tryAuto, 8000);
    }
  }
  async function applyUpdate() {
    try { saveGame(); } catch { /* déjà enregistrée */ }
    try { const reg = await navigator.serviceWorker?.getRegistration(); if (reg) { await reg.update(); if (reg.waiting) reg.waiting.postMessage('skipWaiting'); } } catch { /* */ }
    location.reload();
  }
  setInterval(() => checkUpdate(false), 3 * 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(false); });
  window.addEventListener('online', () => checkUpdate(false));

  /* ======================================================================
     Couche 3D (insérée à la construction dans la même portée que le moteur d'origine).
     Les vues d'origine s'exécutent telles quelles ; seule leur présentation change. Quatre sortes d'écrans :
       v3      la scène occupe l'écran, le texte complet attend dans un volet qu'on tire du bas ;
       vphone  le téléphone de service : un visage en 3D en haut, la conversation dessous ;
       vhero   accueil : le bureau, dans la pénombre, derrière le texte ;
       vtext   lecture : la scène, figée et assombrie, derrière le texte.
     Sans 3D (vieux téléphone, réglage « Sans 3D »), tout reste jouable en listes.
     ====================================================================== */
  const N3 = window.NS3D || null; const S3 = N3 ? N3.stage : null; const V0 = { ...views };
  const UI3 = { ok: false, next: null, mode: 'vtext', open: {}, sig: '', scroll: {}, images: {}, seen3: {}, get stage() { return S3; } };
  // Sur un grand écran, ou un téléphone couché, le texte se range en colonne à droite de la scène.
  const low3 = () => innerHeight <= 500 && innerWidth >= 560 && innerWidth > innerHeight; const wide3 = () => innerWidth >= 900 || low3(); const PEEK = 62;
  const css3 = (k, v) => document.documentElement.style.setProperty(k, v);

  // ---------- Mise en route ----------
  (function boot3() {
    const b = document.body.classList; const off = () => { b.add('no3d'); UI3.ok = false; };
    if (DEV.q3 === 'off' || !S3 || !N3.supported()) return off();
    S3.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!S3.mount($('#stage3'), $('#hot3'))) return off();
    S3.setQuality(DEV.q3 || 'auto'); S3.sleep(); UI3.ok = true;
  })();
  // Un décor qui échoue ne bloque jamais la partie : on continue en listes.
  function fail3(e) { console.error('Scène 3D :', e); UI3.ok = false; UI3.error = String((e && e.stack) || e); document.body.classList.add('no3d'); if (S3 && S3.ok) S3.sleep(); toast('La scène 3D ne peut pas s’afficher ici : la partie continue en listes.'); refresh(); }

  // Neige, feu, lampe qui se balance : une minute après le dernier toucher, tout se fige, pour la batterie.
  document.addEventListener('pointerdown', () => { if (S3) S3.woke = performance.now(); }, { capture: true, passive: true });

  // Barre du haut : acte, rôles en symboles (leur nom est sur le badge du bureau et dans l'équipe), téléphones reliés, heure.
  function top3(pl, conn) {
    const n = teamSize(), r = pl && n > 1 && ROLES.length ? rolesOf(pl.profile).map(roleDef).filter(Boolean) : []; const nom = esc(r.map((x) => x.name).join(' et '));
    return `<span class="ac3${n > 1 ? ' eq3' : ''}">Acte </span>${ROMAN[G.act]}${n > 1 ? '' : ' ·'} ${!pl ? '—' : n <= 1 ? 'Solo' : r.length ? `<span role="img" aria-label="${nom}" title="${nom}">${r.map((x) => esc(x.icon)).join('')}</span>` : esc(profIcon(pl.profile))}${conn ? ` <span class="live" title="Appareils reliés">●${conn}</span>` : ''}<span id="chronoTop">${chronoTop()}</span>`;
  }

  // ---------- Écrans ----------
  function mode3(m) { const b = document.body.classList; ['v3', 'vphone', 'vhero', 'vtext'].forEach((c) => b.toggle(c, c === m)); UI3.mode = m; if (UI3.ok && m === 'vtext') { S3.sleep(); S3.onPick = S3.onDrag = S3.onWheel = null; } measure3(); }
  function measure3() {
    const b = document.body.classList, w = wide3(), low = low3(), col = !w ? 0 : low ? Math.round(Math.min(340, innerWidth * 0.4)) : 390; if (UI3.col !== col) { UI3.col = col; css3('--col3', col + 'px'); } b.toggle('couche3', low); if (b.contains('cote3') !== w) { b.toggle('cote3', w); const s = $('#sheet3'); if (s) s.classList.toggle('open', w || !!UI3.open[s.dataset.id]); }
    const bar = $('.topbar'), nb = $('#netbar'), tb = $('#tabbar'); const top = (bar ? bar.offsetHeight : 0) + (nb && !nb.hidden ? nb.offsetHeight : 0); const bot = tb && !tb.hidden ? tb.offsetHeight : 0; if (UI3.top !== top) { UI3.top = top; css3('--top3', top + 'px'); } if (UI3.bot !== bot) { UI3.bot = bot; css3('--bot3', bot + 'px'); }
  }
  const setView0 = setView;
  setView = function (html, title) {
    const n = UI3.next; UI3.next = null; const same = setView.same && setView.at === location.hash; const box = $('.scroll3', main); const y = box ? box.scrollTop : 0;
    mode3(n ? n.mode : 'vtext'); setView0(n && n.wrap ? n.wrap(html) : html, title); UI3.mounted = true;
    const nb = $('.scroll3', main); if (nb && same) nb.scrollTop = y; bindSheet3();
  };
  // Exécute une vue d'origine dans un écran 3D. Renvoie vrai si elle s'est affichée (faux si elle a renvoyé ailleurs).
  function run3(mode, wrap, f) { UI3.mounted = false; UI3.next = { mode, wrap }; const h = location.hash; f(); UI3.next = null; return UI3.mounted && location.hash === h; }
  const route0 = route;
  route = function (soft) {
    if (!soft) { cap3(null); if (S3) { S3.onPick = S3.onDrag = S3.onWheel = S3.onHot = S3.onFrame = S3.onIdle = null; UI3.film = ''; S3.split = null; S3.free = null; } clearInterval(UI3.timer); UI3.timer = 0; UI3.obs = UI3.keys = UI3.relay = null; document.body.classList.remove('ferme3'); }
    UI3.soft = !!soft; route0(soft);
  };
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => { measure3(); inset3(); }); ['.topbar', '#netbar', '#tabbar'].forEach((s) => { const e = $(s); if (e) ro.observe(e); }); }
  window.addEventListener('resize', () => { measure3(); inset3(); });
  // L'écran 3D ne défile jamais ; un ancien navigateur peut le pousser en suivant le curseur ou le lecteur d'écran : on le remet droit.
  main.addEventListener('scroll', () => { if (main.scrollTop && document.body.classList.contains('v3')) main.scrollTop = 0; });

  // ---------- Volet de texte ----------
  // o : { id, title, sub, hud (HTML au-dessus de la scène), open (ouvert d'office) }
  function sheet3(html, o = {}) {
    const id = o.id || 'x'; if (UI3.open[id] === undefined) UI3.open[id] = !!o.open; const op = wide3() || UI3.open[id];
    return `<div class="v3-hud">${o.hud || ''}</div><section class="v3-sheet ${o.half ? 'half ' : ''}${op ? 'open' : ''}" id="sheet3" data-id="${esc(id)}"><button type="button" class="v3-grip" id="grip3" aria-expanded="${op}" aria-controls="sbody3"><span class="bar" aria-hidden="true"></span><span class="tt"><b>${o.title || ''}</b>${o.sub ? `<span class="sub">${o.sub}</span>` : ''}</span><span class="chev" aria-hidden="true">⌃</span></button><div class="v3-body scroll3" id="sbody3">${html}</div></section>`;
  }
  function openSheet3(on) { const s = $('#sheet3'); if (!s) return; on = on === undefined ? !s.classList.contains('open') : on; UI3.open[s.dataset.id] = on; s.classList.toggle('open', on); $('#grip3').setAttribute('aria-expanded', String(on)); if (s.classList.contains('half')) inset3(); }
  function bindSheet3() {
    const g = $('#grip3'); if (!g) return; let y0 = null, moved = 0;
    g.onclick = () => { if (moved < 12) openSheet3(); moved = 0; };
    g.onpointerdown = (e) => { y0 = e.clientY; moved = 0; }; g.onpointermove = (e) => { if (y0 != null) moved = Math.max(moved, Math.abs(e.clientY - y0)); }; g.onpointerup = (e) => { if (y0 != null && Math.abs(e.clientY - y0) >= 12) { openSheet3(e.clientY < y0); setTimeout(() => { moved = 0; }, 30); moved = 99; } y0 = null; };
  }
  function toSheet3(sel) { openSheet3(true); const el = sel && $(sel, $('#sbody3')); if (el) setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60); }

  // ---------- Légende au bas de la scène (ce qu'on vient d'observer) ----------
  function cap3(html, o = {}) {
    const c = $('#cap3'); if (!html) { if (!c.hidden) { c.hidden = true; c.innerHTML = ''; inset3(); } UI3.cap = null; return; }
    c.innerHTML = `<div class="cap-in">${html}</div><div class="row">${o.actions || ''}<button type="button" class="btn primary" id="capBack">${o.back || '↩ Reculer'}</button></div>`; c.hidden = false; UI3.cap = o.id || '*';
    $('#capBack').onclick = () => { cap3(null); if (o.onBack) o.onBack(); else if (S3) S3.unfocus(); }; if (o.bind) o.bind(c); inset3();
  }
  // La scène se cadre dans la zone libre : sous la barre du haut, au-dessus du volet et de la légende.
  function inset3() {
    if (!UI3.ok) return; if (S3.clip) { if (UI3.relay) UI3.relay(); return; } const hud = $('.v3-hud'); const cap = $('#cap3'); const v3 = UI3.mode === 'v3'; const sh = v3 && $('#sheet3'); const w = wide3(); const dk = v3 && $(w ? '.dock3.cale3' : '.dock3.pousse3'); // un panneau « pousse3 » pousse la scène au-dessus de lui (« cale3 » : sur grand écran aussi)
    S3.setInset({ top: (UI3.top || 0) + (v3 && hud && hud.offsetHeight > 8 ? hud.offsetHeight : 0), bottom: (UI3.bot || 0) + (sh && !w ? (sh.classList.contains('half') && sh.classList.contains('open') ? sh.offsetHeight : PEEK) : 0) + (!cap.hidden && !w ? cap.offsetHeight + 8 : dk ? Math.min(dk.offsetHeight + 6, innerHeight * 0.44) : 0), right: sh && w ? sh.offsetWidth : 0 });
    if (UI3.relay) UI3.relay();
  }

  // ---------- Décors ----------
  // Renvoie le monde demandé ; s'il est déjà à l'écran, il reste tel quel (caméra comprise).
  function world3(key, make, o = {}) {
    if (!UI3.ok) return null;
    try {
      if (!o.clip) S3.setClip(null); inset3(); if (o.clip) S3.setClip(o.clip);
      if (S3.key === key && S3.world && !o.fresh) { if (S3.asleep || !UI3.soft) S3.woke = performance.now(); if (S3.asleep) { S3.wake(); UI3.sig = ''; } return S3.world; }
      if (o.fresh && S3.cache.has(key)) { if (S3.key === key) { S3.world = null; S3.key = null; } S3.drop(key); }
      if (S3.world && !S3.asleep && !S3.still && !o.clip) fade3(); const w = S3.open(key, make, o.view); S3.woke = performance.now(); UI3.sig = ''; return w;
    } catch (e) { fail3(e); return null; }
  }
  // Fondu entre deux décors
  function fade3() { const cv = $('#fade3'); try { if (!S3.copyTo(cv)) return; } catch { return; } cv.classList.remove('go'); cv.style.opacity = 1; void cv.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => { cv.classList.add('go'); cv.style.opacity = 0; })); }
  // Points à toucher : reconstruits seulement s'ils ont changé (pas de clignotement quand une nouveauté arrive).
  function hot3(list, cb) { if (!UI3.ok) return; const sig = S3.key + JSON.stringify(list.map((h) => [h.id, h.cls, h.html, h.off, h.near, h.in, h.p])); if (UI3.sig === sig && S3.hs.length === list.length) { S3.onHot = cb; return; } UI3.sig = sig; S3.setHot(list, cb); }
  const has3 = (name) => UI3.ok && N3.has(name);
  const make3 = (name, p) => () => N3.sets[name](p || {});
  document.addEventListener('keydown', (e) => { if (!UI3.ok || !['v3'].includes(UI3.mode) || e.ctrlKey || e.metaKey || e.altKey || $('#dlg').open) return; const a = document.activeElement; if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return; if (a && a.closest && a.closest('.v3-body')) return; if (e.key === 'Escape' && S3.back) { const b = $('#capBack'); if (b) b.click(); else S3.unfocus(); return; } if ((UI3.keys && UI3.keys(e.key)) || S3.key3(e)) e.preventDefault(); });

  // ---------- Images (portraits, photos) utilisables sur les objets 3D ----------
  function img3(html) {
    const k = String(html || ''); if (!k) return null; if (UI3.images[k.length + k.slice(0, 200) + k.slice(-80)]) return UI3.images[k.length + k.slice(0, 200) + k.slice(-80)];
    const m = k.match(/<img[^>]+src="([^"]+)"/); const im = new Image(); im.decoding = 'async'; im.onload = () => { UI3.loaded = (UI3.loaded || 0) + 1; if (UI3.onimg) UI3.onimg(); };
    if (m) im.src = m[1]; else if (/<svg/.test(k)) { let s = k.slice(k.indexOf('<svg'), k.lastIndexOf('</svg>') + 6); if (!/xmlns=/.test(s.slice(0, 200))) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); } else return null;
    UI3.images[k.length + k.slice(0, 200) + k.slice(-80)] = im; return im;
  }
  // Figurine d'un personnage : suspect, voix décrite par l'épisode, ou figurine par défaut.
  const fig3 = (s, i = 0) => (s && s.fig) || N3.figFor(i);
  const figOf3 = (sp) => { const k = D.suspects.findIndex((s) => s.id === sp); if (k >= 0) return fig3(D.suspects[k], k); return (D.figures || {})[sp] || N3.figFor(String(sp || '').split('').reduce((n, c) => n + c.charCodeAt(0), 3)); };
  const firstImg3 = (p) => { const m = p && String(p.html).match(/<img class="i3"[^>]*>/); return m ? img3(m[0]) : null; };
  // Heure de l'histoire, en minutes depuis minuit
  function now3() { const c = XD.chrono || {}; const m = String(c.start || '13:00').match(/(\d+)\D+(\d+)/); const s = m ? +m[1] * 60 + +m[2] : 780; return s + Math.min((c.minutes || 240) + 60, G.act ? storyMin(G, Date.now()) : 0); }
  const hhmm3 = (m) => `${Math.floor(m / 60) % 24} h ${String(Math.floor(m % 60)).padStart(2, '0')}`;

  // ---------- Codes d'accès : même calcul et même code maître que le jeu d'origine ----------
  // Le code maître déjà entré dans « La Neuvième Source » sur ce téléphone vaut aussi ici. On lit ce registre, on n'y écrit jamais.
  const CLASSIC_ACC = 'ns-access-v1'; const accRead0 = accRead;
  accRead = function () { const m = accRead0(); try { const c = JSON.parse(localStorage.getItem(CLASSIC_ACC)); if (c && c.all) m.all = 1; } catch { /* illisible */ } return m; };

  // ---------- Mémoire entre enquêtes : ce que ce téléphone a vécu dans « La Neuvième Source » compte ici aussi (lecture seule) ----------
  const CLASSIC_MEM = 'ns-memory-v1'; const memDetect0 = memDetect;
  memDetect = function () {
    const out = memDetect0(); let c = {}; try { c = JSON.parse(localStorage.getItem(CLASSIC_MEM)) || {}; } catch { /* illisible */ }
    for (const [k, v] of Object.entries(c)) if (/^ep\d+$/.test(k) && v && typeof v === 'object') out['epc' + k.slice(2)] = v;
    for (const e of (XD.memory || {}).eps || []) {
      const k = 'ep' + e.ep; if (out[k] || !e.storage) continue;
      try { const g = JSON.parse(localStorage.getItem(e.storage + '-game-v1')); const acc = ((g && g.log) || []).filter((x) => x.k === 'accuse' && x.d && x.d.res).sort((a, b) => a.t - b.t); if (g && g.log && g.log.length) out[k] = { played: true, solved: acc.some((x) => x.d.res.qui), wrong: [...new Set(acc.filter((x) => !x.d.res.qui).map((x) => x.d.ans.qui))], src: 'partie' }; } catch { /* partie illisible */ }
    }
    return out;
  };

  // ---------- Le service worker du jeu d'origine a pu ranger cette page à la place de la sienne : on la lui rend ----------
  async function repairClassic3() {
    if (!window.caches || !/\/3d\//.test(location.pathname)) return;
    try {
      const root = location.origin + location.pathname.slice(0, location.pathname.indexOf('/3d/') + 1);
      for (const k of await caches.keys()) { if (!k.startsWith('neuvieme-source-')) continue; const c = await caches.open(k); const r = await c.match(root); if (!r) continue; const t = await r.clone().text(); if (!t.includes('name="ns3d"')) continue; const good = await c.match(root + 'index.html'); if (good && !(await good.clone().text()).includes('name="ns3d"')) await c.put(root, good); else await c.delete(root); }
    } catch { /* cache indisponible */ }
  }
  [0, 2000, 10000].forEach((t) => setTimeout(repairClassic3, t));

  // ---------- Le bureau de l'enquêteur ----------
  // Chaque joueur a le sien : ses pièces, son badge, son téléphone de service. On touche un objet pour s'en servir.
  const gate3 = () => { const a = L.acts[G.act]; return a ? a.puzzles.find((z) => z.gate === G.act + 1 && !G.solved[z.id]) : null; };
  function deskState3() {
    const a = L.acts[G.act] || { puzzles: [] }; const pl = me(); const t = now3(); const read = {};
    for (const n of [1, 2, 3]) if (n <= G.act) { const mine = D.index.filter((i) => i.act === n && canRead(i.id)); read[n] = `${mine.filter((i) => G.seen.has(i.id)).length}/${mine.length} lues`; }
    const N = newsOf(G.act); const rs = ROLES.length ? myRoles().map(roleDef).filter(Boolean) : []; const pos = { ...G.board.pos }; D.suspects.forEach((s, i) => { if (!pos[s.id] && !G.board.removed.has(s.id)) pos[s.id] = [40 + (i % 4) * 190, 40 + Math.floor(i / 4) * 150]; });
    return { dusk: Math.min(1, Math.max(0.12, (t - 720) / 330)), clock: [Math.floor(t / 60) % 24, Math.floor(t % 60)], act: G.act, read, phoneClock: hhmm3(t), unread: unreadPhone(), phoneText: XD.phone && XD.phone.title, solved: a.puzzles.filter((z) => G.solved[z.id]).length, puzzles: a.puzzles.length, gate: !!gate3(), accuse: G.act === 3, items: Object.keys(G.items).length, team: teamSize() > 1, live: Net.connectedCount(), tv: !!N, tvTitle: N ? strip(N.title) : '', name: DEV.name, badge: pl ? profIcon(pl.profile) : '', role: rs.map((r) => r.icon).join(' '), board: { pos, links: G.board.links, n: UI3.loaded || 0 } };
  }
  function deskWorld3(o = {}) {
    if (!UI3.ok) return null; const pl = me(); const prof = pl ? pl.profile : 'solo'; const key = 'desk:' + prof + ':' + (GAME.gid || '');
    const w = world3(key, () => N3.desk({ profile: prof, figs: D.suspects.map(fig3), portraits: Object.fromEntries(D.suspects.map((s) => [s.id, img3(s.portrait)]).filter((x) => x[1])), snow: UI.snow !== false, globe: UI.globe }), o);
    if (w && G.act) { try { w.set(deskState3()); S3.invalidate(true); } catch (e) { fail3(e); return null; } } return w;
  }
  const chip3 = (t, n, hot) => `<span class="chip3${hot ? ' hot' : ''}">${t}${n != null && n !== '' ? `<b>${n}</b>` : ''}</span>`;
  // Où mène chaque objet du bureau
  function deskItems3() {
    const s = deskState3(); const g = gate3(); const st = G.act; const newItems = Object.keys(G.items).filter((i) => labFor(i) && !G.lab[i]).length; const N = newsOf(st); const tools = plusHub().match(/<li/g); const reqs = myRequests().length + Math.max(0, G.chat.filter((m) => m.a !== DEV.id).length - LOC.chatRead);
    return [
      ['clock', 'Horloge', chip3(hhmm3(now3())), () => toSheet3()], ['board', 'Tableau d’enquête', chip3('Tableau', Object.keys(G.board.links).length || null), '#/board'], ['suspects', 'Les suspects', chip3('Suspects', D.suspects.length), '#/suspects'],
      ['pieces', 'Vos pièces', chip3('Dossier', s.read[st] ? s.read[st].replace(' lues', '') : ''), '#/pieces'], ['phone', 'Téléphone de service', chip3('Téléphone', s.unread || null, s.unread), '#/phone'], ['puzzles', 'Énigmes', chip3('Énigmes', `${s.solved}/${s.puzzles}`), '#/puzzles'],
      ...(g ? [['gate', 'Enveloppe scellée : ' + strip(g.title), chip3('🔒 Acte ' + ROMAN[st + 1]), '#/z/' + g.id]] : st === 3 ? [['gate', 'Accusation finale', chip3('⚖ Accuser'), '#/accuse']] : []),
      ...(X('items').length ? [['items', 'Scellés et labo', chip3('Scellés', Object.keys(G.items).length || null, newItems), '#/items']] : []), ...(XD.map ? [['map', strip(XD.map.title || 'Carte'), chip3(UI.mapChip || 'Carte'), '#/map']] : []),
      ...(N ? [['news', strip(N.title), chip3('Télé', (G.news[st] || {}).ok ? '✓' : '!', !(G.news[st] || {}).ok), '#/news/' + st]] : []), ['tools', 'Tiroir à outils', chip3('Outils', tools ? tools.length : null), () => toSheet3('#tools3')],
      ...(ROLES.length ? [['role', 'Votre badge et votre information secrète', chip3((s.role || '★') + ' Mon rôle'), '#/role']] : []), ...(teamSize() > 1 ? [['team', 'Talkie-walkie : l’équipe', chip3('Équipe', reqs || null, reqs), '#/team']] : [])
    ];
  }
  function deskGo3(id) {
    const it = deskItems3().find((x) => x[0] === id); if (!it) return; const to = it[3]; buzz([12]); if (typeof to === 'function') return to();
    const w = S3.world; const a = w && w.anchors && w.anchors[id]; if (!a || S3.still || UI3.busy) return go(to); UI3.busy = true; S3.focus({ id: 'obj', ...a, fit: a.fit.map((x) => x * 1.35) }, 340); setTimeout(() => { UI3.busy = false; if (/^#\/hub/.test(location.hash)) go(to); }, 300);
  }
  const left3 = (c) => { const l = Math.max(0, Math.ceil(c.left)); return `${Math.floor(l / 60)} h ${String(l % 60).padStart(2, '0')}`; };
  views.hub = () => {
    if (!UI3.ok) return void run3('vtext', split3, () => V0.hub());
    const a = L.acts[G.act]; const g = gate3(); const z = a ? a.puzzles.filter((x) => !G.solved[x.id]).length : 0; const c = chrono();
    if (!run3('v3', (h) => sheet3(split3(h), { id: 'hub', title: a ? esc(a.title) : 'Mon bureau', sub: `${c && c.started ? (c.over ? 'Délai dépassé' : `Il reste ${left3(c)}`) + ' · ' : ''}${z} énigme${z > 1 ? 's' : ''} à résoudre${g ? '' : G.act === 3 ? ' · accusation possible' : ''}` }), () => V0.hub())) return;
    const w = deskWorld3(); if (!w) return; if (S3.cur !== w.view) S3.view(w.view, S3.still ? 0 : 520); else if (!UI3.soft && S3.back) S3.unfocus(520);
    const items = deskItems3(); hot3(items.filter((x) => w.points[x[0]]).map(([id, title, html]) => ({ id, p: w.points[id], html, title, cls: 'lb', always: true, stay: false })), deskGo3); tidyNow3();
    S3.onPick = (id) => { if (id && items.some((x) => x[0] === id)) { deskGo3(id); return true; } return true; };
  };
  // Dans le volet, les outils ont leur titre : le tiroir du bureau y mène directement. Pas de code imprimé à saisir ici.
  function split3(h) { h = h.replace(/<li><a class="item" href="#\/scan">[\s\S]*?<\/li>\s*<li><a class="item" href="#\/code">[\s\S]*?<\/li>/, ''); const p = plusHub(); return p && h.includes(p) ? h.replace(p, () => `</ul><h2 id="tools3">Outils d’enquête</h2><ul class="list">${p}`) : h; }
  UI3.onimg = () => { clearTimeout(UI3.it); UI3.it = setTimeout(() => { if (/^#\/hub/.test(location.hash) && UI3.mode === 'v3') refreshSoft(); }, 120); };

  // ---------- Les pièces, étalées sur le sous-main ----------
  function sheetList3() {
    const f = UI3.pf || 'tout'; return D.index.filter((i) => i.act <= G.act && (f === 'tout' || (f === 'lire' ? canRead(i.id) && !G.seen.has(i.id) : i.act === +f))).map((i) => { const p = piece(i.id); const ok = canRead(i.id); const pr = holderProfile(i); const hold = holdersOf(i).filter((x) => x !== DEV.id).map((x) => (G.players[x] || {}).name).filter(Boolean); return { id: i.id, type: p.type, title: strip(p.title), support: p.support, seen: G.seen.has(i.id), color: (N3.PROFILE && N3.PROFILE[i.profile]) || '#4c4436', icon: profIcon(pr), away: ok ? null : (hold.join(', ') || profLabel(pr)), img: firstImg3(p) }; });
  }
  views.pieces = () => {
    if (!UI3.ok) return V0.pieces();
    const all = D.index.filter((i) => i.act <= G.act); const todo = all.filter((i) => canRead(i.id) && !G.seen.has(i.id)).length; if (UI3.pf === 'lire' && !todo) UI3.pf = 'tout'; const f = UI3.pf || 'tout'; const tab = (k, l, n) => `<button type="button" class="tb3" data-pf="${k}" aria-pressed="${f === k}">${l}${n != null ? ` <b>${n}</b>` : ''}</button>`;
    if (!run3('v3', (h) => sheet3(h.replace(/<p class="mut small">Scannez[^<]*<\/p>/, '<p class="mut small">Touchez une feuille sur le bureau, ou choisissez-la dans cette liste. Une pièce détenue par un coéquipier peut vous être transmise.</p>'), { id: 'pieces', title: 'Dossier', sub: `${all.length} pièces · ${todo ? `${todo} à lire` : 'tout est lu'}`, hud: `<div class="tabs3" role="group" aria-label="Trier les pièces">${tab('tout', 'Tout', all.length)}${todo ? tab('lire', 'À lire', todo) : ''}${G.act > 1 ? D.acts.filter((a) => a.id <= G.act).map((a) => tab(String(a.id), 'Acte ' + ROMAN[a.id])).join('') : ''}</div>` }), () => V0.pieces())) return;
    const list = sheetList3(); const sig = f + list.map((p) => p.id + (p.seen ? 1 : 0) + (p.away || '')).join(); const fresh = UI3.psig !== sig; const keep = fresh && UI3.pf0 === f ? UI3.pz : null; UI3.psig = sig; UI3.pf0 = f;
    const w = world3('sheets', () => N3.sheets(list, { cols: wide3() ? 5 : 3 }), { fresh }); if (!w) return; if (S3.back) S3.unfocus(300); const base = w.view.target[2]; const top = base + w.max; if (keep != null) { S3.rig.t.z = Math.min(top, Math.max(base, keep)); S3.invalidate(); }
    const move = (dz) => { const z = Math.min(top, Math.max(base, S3.rig.t.z + dz)); if (z !== S3.rig.t.z) { S3.rig.t.z = z; UI3.pz = z; S3.touched = performance.now(); S3.invalidate(); } }; let v = 0, raf = 0; const mpp = () => (2 * S3.rig.dist * Math.tan((S3.fov * Math.PI) / 360)) / S3.area().h / Math.sin((S3.rig.pitch * Math.PI) / 180);
    S3.onDrag = (k, e, dx, dy) => { if (k === 'start') { v = 0; cancelAnimationFrame(raf); } else if (k === 'move') { v = -dy * mpp(); move(v); } else { const run = () => { v *= 0.93; if (Math.abs(v) < 0.0004 || UI3.mode !== 'v3') return; move(v); raf = requestAnimationFrame(run); }; run(); } }; S3.onWheel = (d) => move(d * 0.0011);
    S3.onPick = (id) => { const g = id && w.M[id]; if (!g) return true; buzz([10]); if (S3.still) { go('#/p/' + id); return true; } S3.focus({ id, p: g.position.toArray(), n: [0, 1, 0.42], fit: [0.24, 0.32] }, 260); setTimeout(() => go('#/p/' + id), 230); return true; };
    $$('[data-pf]').forEach((b) => b.onclick = () => { UI3.pf = b.dataset.pf; UI3.pz = null; views.pieces(); });
  };

  // ---------- Accueil, réglages, règles ----------
  const heroWorld3 = () => { if (!UI3.ok) return; const w = world3('desk:hero', () => N3.desk({ profile: 'solo', figs: D.suspects.map(fig3), portraits: {}, snow: UI.snow !== false, globe: UI.globe })); if (w) { S3.lim.lock = true; S3.setHot([], null); UI3.sig = ''; try { w.set({ dusk: 0.85, clock: [22, 0], act: 0, read: {}, phoneClock: '', unread: 0, solved: 0, puzzles: 0, items: 0, name: DEV.name || 'Enquêteur', badge: '' }); } catch { /* décor d'accueil facultatif */ } } };
  const hero3 = (name, tune) => { const f = V0[name]; if (!f) return; views[name] = (...a) => { UI3.next = { mode: 'vhero', wrap: tune }; const r = f(...a); UI3.next = null; if (UI3.mode === 'vhero') heroWorld3(); return r; }; };
  const LINKS3 = '<p class="links3"><a href="../">← Toutes les enquêtes en 3D</a></p>';
  // « Comment jouer » : ici on observe avant de lire. « Commencer l'enquête » ouvre donc la scène de l'acte I ; les documents attendent dans « Dossier ».
  // Sans la 3D, les zones de la scène se choisissent dans une liste.
  const HOW3 = {"steps":[["Observe la scène","Tourne autour avec un doigt. Touche les points."],["Consulte les documents","Dans «&nbsp;Dossier&nbsp;», en bas. Compare-les à la scène. Les énigmes ouvrent la suite."],["Accuse","Quand tu sais qui a fait quoi, va à l’accusation finale."]],"flat":"Choisis une zone et lis ce qu’on y voit.","example":"si un témoin dit être parti à 14&nbsp;h, mais qu’un ticket prouve 15&nbsp;h, c’est un indice."};
  Object.defineProperty(HOWTO, 'steps', { get: () => HOW3.steps.map(([t, d], i) => [t, i || UI3.ok ? d : HOW3.flat]) }); HOWTO.example = HOW3.example;
  HOWTO.start = () => { const s = X('scenes').find((x) => (x.act || 1) === 1 && !x.dark && !x.timed); return s ? '#/scene/' + s.id : '#/p/' + D.index[0].id; };
  hero3('home', (h) => h.replace('<p class="small mut" style="margin-top:2rem">', LINKS3 + '<p class="small mut" style="margin-top:2rem">'));
  hero3('lock', (h) => h.replace('Entre le code d’accès de ton kit pour débloquer cet épisode.', 'Entre le code d’accès de cette enquête pour la débloquer.').replace(/Le code est fourni avec ton kit[^<]*/, 'Chaque joueur entre le code une seule fois sur son téléphone. Le code maître ouvre toutes les enquêtes.').replace('<p class="small mut vers">', LINKS3 + '<p class="small mut vers">'));
  ['profile', 'signal', 'joinscan'].forEach((n) => hero3(n));
  // Étapes qui se rappellent elles-mêmes (nombre de joueurs, puis profil)
  views.setup = (step) => { UI3.next = { mode: 'vhero' }; V0.setup(step); UI3.next = null; if (UI3.mode === 'vhero') heroWorld3(); };
  views.rules = () => {
    UI3.next = { mode: 'vtext', wrap: (h) => h
      .replace(/<div class="card"><h3>Le matériel<\/h3>.*?<\/div>/s, `<div class="card"><h3>Votre bureau</h3><p>Chaque joueur a son bureau en 3D sur son téléphone. <b>Touchez un objet pour vous en servir</b> : le dossier (vos pièces), le téléphone de service (messages, appels, écoutes), les figurines (interrogatoires), le tableau de liège, les scellés, la télévision, le tiroir à outils. Tout se retrouve aussi en liste dans le volet qu’on tire du bas de l’écran.</p></div>
        <div class="card"><h3>Observer en 3D</h3><p><b>Un doigt</b> : tourner autour. <b>Deux doigts</b> : zoomer et décaler. <b>Toucher un point</b> : s’en approcher. Certains points n’apparaissent que de très près : cherchez là où la scène vous intrigue. On observe, on ne marche pas.</p></div>`)
      .replace('N’ouvrez une enveloppe que lorsque l’application affiche son <b>signal</b>. Chacun appuie sur « Je suis prêt » ; quand toute l’équipe l’est, un compte à rebours s’affiche partout et vous ouvrez l’enveloppe ensemble.', 'L’enveloppe de l’acte suivant est scellée sur votre bureau. Résolvez son énigme : le <b>signal</b> s’affiche chez tous. Chacun appuie sur « Je suis prêt » et l’équipe ouvre l’enveloppe ensemble.')
      .replace('et reçoit les pièces portant son symbole', 'et trouve sur son bureau les pièces portant son symbole') }; V0.rules(); UI3.next = null;
  };
  // Aucun livret de solution ici : à l'acte III, une équipe bloquée peut se faire raconter la vérité (son code voyage dans l'acte III, chiffré).
  views.truth = () => {
    if (L.epi) return go('#/epilogue'); const code = (L.acts[3] || {}).truth; if (G.act < 3 || !code) return go('#/accuse');
    setView(`<h1>Révéler la vérité</h1><div class="notmine"><p>Vous abandonnez l’enquête. L’épilogue et le film racontent tout : qui, comment, pourquoi. Il n’y aura plus rien à chercher dans cette partie.</p></div><p class="small mut">Avant cela : chaque énigme a encore ses indices, et une accusation rejetée n’arrête pas la partie.</p><div class="row" style="margin-top:1rem"><a class="btn primary" href="#/accuse">Continuer l’enquête</a><button type="button" class="btn danger" id="trgo">Raconter la vérité</button></div>`, 'Vérité');
    $('#trgo').onclick = async () => { if (!(await confirmDlg(teamSize() > 1 ? 'Révéler la vérité à toute l’équipe ?' : 'Révéler la vérité ?', 'Révéler'))) return; L.epi = await decryptBlob(D.locked.epiTruth, code); emit('truth', { code: norm(code) }); go('#/epilogue'); };
  };
  views.scan = () => { V0.scan(); const t = $('.mut', main); if (t) t.textContent = 'Visez le QR code affiché sur le téléphone de votre coéquipier : Équipe → Relier un téléphone.'; const h = $('h1', main); if (h) h.textContent = 'Scanner une invitation'; };
  views.code = () => go('#/scan');
  // Une invitation d'un autre jeu ne s'ouvre pas ici : on dit où aller. Celle d'une autre enquête en 3D y mène directement.
  function classic3(t) { if (String(t).includes('NS1.')) throw new Error('Cette invitation vient du jeu à dossier imprimé. Scannez-la avec l’appareil photo du téléphone : elle ouvrira la bonne enquête.'); }
  views.join = async (code) => {
    let e = null; try { e = code && ((await NSNet.readInvite(decodeURIComponent(code))).m || {}).e; } catch { /* illisible : l'écran d'origine le dit */ }
    const o = e && e !== EPN && (D.episodes || []).find((x) => x.num === e); if (!o) return V0.join(code);
    setView(`<h1>Une autre enquête</h1><p>Cette invitation mène à <b>${esc(o.title)}</b>.</p><a class="btn primary block" id="autre3" href="${esc(o.href)}#/join/${esc(code)}">Ouvrir cette enquête</a><p class="small"><a href="#/">Rester dans celle-ci</a></p>`, 'Rejoindre');
  };
  views.settings = () => {
    V0.settings(); const v = $('.vers', main); const d = document.createElement('div'); d.className = 'card'; const cur = DEV.q3 || 'auto';
    d.innerHTML = `<label for="q3">Affichage 3D</label><select id="q3">${[['auto', 'Automatique (conseillé)'], ['low', 'Économie : moins fin, plus fluide'], ['high', 'Fin : toute la netteté de l’écran'], ['off', 'Sans 3D : tout en listes']].map(([k, l]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${l}</option>`).join('')}</select><p class="small mut">Changer ce réglage ne perd rien : la partie est la même.${UI3.error ? ' La 3D n’a pas pu démarrer sur ce téléphone.' : ''}</p>`;
    v.before(d); $('#q3').onchange = (e) => { DEV.q3 = e.target.value; write(K.dev, DEV); if (e.target.value === 'off' || !UI3.ok) { saveGame(); location.reload(); } else { S3.setQuality(e.target.value); toast('Réglage enregistré.'); } };
    const l = document.createElement('p'); l.innerHTML = '<a href="../">← Toutes les enquêtes en 3D</a> · <a href="../../">Les enquêtes à dossier imprimé</a>'; v.before(l);
  };
  // Menu et accueil : les mots du kit imprimé ne valent pas ici.
  const updateChrome0 = updateChrome;
  updateChrome = function () { updateChrome0(); const a = $('#drawer a[href="#/code"]'); if (a) a.remove(); const s = $('#drawer a[href="#/scan"]'); if (s) s.lastChild.textContent = 'Scanner une invitation'; const t = $('#tabbar a[href="#/hub"]'); if (t && t.childNodes[1] && t.childNodes[1].nodeType === 3) t.childNodes[1].textContent = 'Bureau'; measure3(); };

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
      for (const h of s.hot) { if (F()[h.id]) continue; const a = anchor3(w, h); const to = new V(...a.p).sub(c); const L = to.length(); const ang = to.normalize().angleTo(dir); if (ang < ba) { S3.ray.set(c, to); S3.ray.far = Math.max(0.01, L - (a.skin || 0.05)); const wall = S3.ray.intersectObjects(N3.solids(w.scene), false).length > 0; S3.ray.far = Infinity; if (!wall) { ba = ang; best = h; } } }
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
    show3('v3', sheet3(body, { id: 'scene-' + s.id, title: esc(s.title), sub: ok ? 'Angle retrouvé' : 'Superposez la photo et le décor', hud }) + `<div class="frame3" id="cadf" aria-hidden="true"><div class="cadi" id="cadi">${f.img}</div></div><div class="dock3 pousse3 cale3"><label class="mix3">Décor <input type="range" id="cadm" min="0" max="100" value="${Math.round(v.mix * 100)}" aria-label="Transparence de la photo"> Photo</label><div class="row"><button type="button" class="btn primary" id="cadgo">${ok ? '📷 Revenir à l’angle' : '📷 Déclencher'}</button></div></div>`, s.title);
    const w = world3(setKey3(s.set, s.props), make3(s.set, s.props), { view: s.cam || null }); if (!w) return; const P = w.photo; S3.setHot([], null); UI3.sig = ''; UI3.obs = null;
    // Le cadre 3:2 est posé au centre de la zone libre ; l'ouverture de la caméra suit la hauteur du cadre.
    const lay = () => { const a = S3.area(); const top = UI3.top || 0; const H = a.h; let fw = a.w - 24, fh = fw / P.ratio; if (fh > H - 16) { fh = H - 16; fw = fh * P.ratio; } const el = $('#cadf'); if (!el) return; const x = a.x + (a.w - fw) / 2, y = a.y + (a.h - fh) / 2; Object.assign(el.style, { left: x + 'px', top: y - top + 'px', width: fw + 'px', height: fh + 'px' }); const fov = (2 * Math.atan(Math.tan((P.fov * Math.PI) / 360) * (a.h / fh)) * 180) / Math.PI; if (Math.abs((S3.fov || 0) - fov) > 0.05) { S3.fov = fov; S3.fitView(); S3.invalidate(); } };
    const wrapA = (x) => (((x + 180) % 360) + 360) % 360 - 180; const err = () => { const r = S3.rig; return { y: Math.abs(wrapA(r.yaw - P.yaw)), p: Math.abs(r.pitch - P.pitch), d: Math.abs(Math.log(r.dist / P.dist)) }; };
    const sim = () => { const e = err(); return Math.max(3, Math.round(100 - Math.min(97, e.y * 0.62 + e.p * 0.95 + e.d * 46))); }; const near = () => { const e = err(); return e.y < 6.5 && e.p < 5 && e.d < 0.17; };
    S3.lim = { yaw: null, pitch: [Math.max(1, P.pitch - 12), 62], dist: [P.dist * 0.6, P.dist * 2.1], pan: null, home: new N3.THREE.Vector3(...P.target), lock: false }; if (S3.rig.t.distanceTo(S3.lim.home) > 0.001) { S3.rig.t.copy(S3.lim.home); if (ok) Object.assign(S3.rig, { yaw: P.yaw, pitch: P.pitch, dist: P.dist }); else Object.assign(S3.rig, { yaw: P.yaw - 128, pitch: 34, dist: P.dist * 1.55 }); S3.back = null; S3.invalidate(true); }
    const show = () => { const n = $('#cadn'); if (n) n.textContent = near() ? 'c’est là !' : sim() + ' %'; const g = $('#cadgo'); if (g && !ok) g.classList.toggle('glow3', near()); }; S3.onFrame = show; S3.onPick = () => true;
    const mix = () => { $('#cadi').style.opacity = v.mix; }; mix(); lay(); show(); $('#cadm').oninput = (e) => { v.mix = e.target.value / 100; mix(); };
    const snap = (done) => S3.glide({ yaw: P.yaw, pitch: P.pitch, dist: P.dist, t: new N3.THREE.Vector3(...P.target) }, 700, done);
    $('#cadgo').onclick = () => {
      if (ok) { snap(); return; } if (!near()) { const e = err(); toast(e.y > 40 ? f.away || 'Pas d’ici. Tournez encore autour de la ville.' : e.d >= 0.17 ? (S3.rig.dist > P.dist ? 'Presque : approchez-vous.' : 'Presque : reculez.') : e.p >= 5 ? (S3.rig.pitch > P.pitch ? 'Presque : baissez-vous.' : 'Presque : prenez de la hauteur.') : 'Presque. Tournez encore un peu.'); return; }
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

  // ---------- Objets en main : rotation complète, dessus, dessous, dedans ----------
  const objWorld3 = (key, O) => world3('obj:' + key, () => N3.viewer({ model: O.model ? N3.sets[O.model](O.props || {}) : null, parts: O.parts || [], decals: O.decals || [], opens: O.opens || null, view: O.view, back: O.back }));
  const has3d = (it) => !!(it && ((it.parts && it.parts.length) || it.model));
  views.obj3d = (id) => {
    const O = objOf(id); if (!O || !sixOpen(O)) return go('#/objs'); if (heldByOther(O.piece, '#/objs')) return;
    const F = G.obj3[id] || {}; const n = Object.keys(F).length; const all = O.marks.length; const st = UI3.obj && UI3.obj.id === id ? UI3.obj : (UI3.obj = { id, open: false });
    const list = O.marks.map((m, i) => ({ ...m, zone: m.zone || `Détail n° ${i + 1}`, zoom: m.zoom || 1 }));
    const body = `<h1>${esc(O.name)}</h1><p class="small mut">${O.intro}</p><h2>Détails relevés (${n}/${all})</h2>${n ? `<ul class="o3-found">${O.marks.filter((m) => F[m.id]).map((m) => `<li class="card"><b>${esc(m.label)}</b><p>${m.text}</p><p class="small mut">Relevé par ${esc(pname(F[m.id].a))}</p></li>`).join('')}</ul>` : `<p class="mut">Rien encore. ${UI3.ok ? 'Tournez l’objet : un détail peut se cacher derrière, dessous, dedans, ou en tout petit.' : ''}</p>`}${zones3(list.map((m) => ({ ...m, near: m.zoom > 1 || m.needs ? 1 : 0 })), F)}
      <div class="row" style="margin-top:1rem"><a class="btn ghost" href="#/objs">← Tous les objets</a>${O.item ? '<a class="btn ghost" href="#/items">Scellés et labo</a>' : ''}${O.piece ? `<a class="btn ghost" href="#/p/${esc(O.piece)}">Pièce ${esc(O.piece)}</a>` : ''}</div>`;
    const obs = { hot: [], found: () => G.obj3[id] || {}, emit: (h) => { emit('obj3', { o: id, m: h.id }); toast('Relevé : ' + strip(h.label)); } };
    if (!UI3.ok) { obs.hot = list; UI3.obs = obs; show3('vtext', body, O.name); bindZones3(); return; }
    show3('v3', sheet3(body, { id: 'obj-' + id, title: esc(O.name), sub: n === all ? 'Tout a été relevé' : 'Tournez-le dans tous les sens', hud: `${back3(O.item ? '#/items' : O.piece ? '#/p/' + O.piece : '#/objs', O.item ? 'Scellés' : O.piece ? 'Pièce ' + O.piece : 'Objets')}<span class="pil3">🔍 <b>${n}/${all}</b></span>` }) + `${tour3()}${O.opens ? `<div class="dock3"><button type="button" class="btn" id="op3">${esc(st.open ? O.opens.back || 'Refermer' : O.opens.label || 'Ouvrir')}</button></div>` : ''}<p class="hint3 haut3" id="far3" hidden>Il y a quelque chose, par ici. Approchez.</p>`, O.name);
    const w = objWorld3(id, O); if (!w) return; const d0 = S3.distFor(w.view.fit, w.view.fov); if (w.setOpen && w.openK !== (st.open ? 1 : 0)) w.setOpen(st.open ? 1 : 0);
    obs.w = w; obs.off = (h) => (h.needs === 'open' && !st.open) || (h.needs && h.needs !== 'open' && !(G.obj3[id] || {})[h.needs]); obs.hot = list.map((m) => ({ ...m, at: { p: m.p, n: m.n, dist: d0 / Math.max(1.7, m.zoom * 1.2), sway: 50, cone: 0.25 }, near: m.zoom > 1 ? (d0 / m.zoom) * 1.02 : 0 })); observe3(obs); bindZones3(); S3.onPick = null;
    const o = $('#op3'); if (o) o.onclick = () => { if (S3.back) { cap3(null); S3.unfocus(400); } const to = st.open ? 0 : 1; o.disabled = true; const lk = O.opens.look; if (lk) { const r = S3.rig; S3.glide(to ? { yaw: lk[0] + Math.round((r.yaw - lk[0]) / 360) * 360, pitch: lk[1], dist: r.dist, t: r.t.clone() } : { yaw: w.view.yaw + Math.round((r.yaw - w.view.yaw) / 360) * 360, pitch: w.view.pitch, dist: r.dist, t: r.t.clone() }, 720); } S3.tween(720, (k) => { w.setOpen(to ? k : 1 - k); S3.invalidate(true); }, () => { st.open = !!to; refresh(); }); };
    turn3(w);
  };
  // Dessus, dessous : au bord de l'écran, sans rien cacher de l'objet.
  const tour3 = () => '<div class="tour3"><button type="button" class="btn rond3" data-tn="u" aria-label="Voir le dessus">⤒</button><button type="button" class="btn rond3" data-tn="d" aria-label="Voir le dessous">⤓</button></div>';
  function turn3(w) { $$('[data-tn]').forEach((b) => b.onclick = () => { if (S3.back) { cap3(null); S3.unfocus(1); } const r = S3.rig; const up = b.dataset.tn === 'u'; const to = up ? (r.pitch > 60 ? w.view.pitch : 82) : r.pitch < -50 ? w.view.pitch : -78; S3.glide({ yaw: r.yaw, pitch: to, dist: r.dist, t: r.t.clone() }, 600); }); }
  // Un scellé sans énigme à résoudre se prend en main lui aussi.
  views.item = (id) => {
    const it = item(id); if (!it || !G.items[id]) return go('#/items'); const O = openObjs().find((x) => x.item === id); if (O) return go('#/obj3d/' + O.id); if (!UI3.ok || !has3d(it)) return go('#/items');
    show3('v3', sheet3(`<h1>${esc(it.name)}</h1><p>${it.desc}</p><a class="btn ghost" href="#/items">← Scellés et labo</a>`, { id: 'item', title: esc(it.name), sub: 'Scellé · tournez-le dans tous les sens', hud: back3('#/items', 'Scellés') }) + tour3(), it.name); const w = objWorld3('item-' + id, it); if (!w) return; S3.setHot([], null); UI3.sig = ''; turn3(w);
  };
  const sixItemBtn0 = sixItemBtn; sixItemBtn = (i) => sixItemBtn0(i) || (UI3.ok && has3d(item(i)) ? `<a class="btn" href="#/item/${esc(i)}">🧊 Prendre en main</a>` : '');

  // ---------- Autopsie en appel vidéo : un mannequin de bois sur la table du légiste ----------
  views.autopsy = (id) => {
    const A = autopsyOf(id); if (!A || (A.act || 1) > G.act) return go('#/hub'); const E = G.exams[id] || {}; const n = Object.keys(E).length; const over = A.limit && n >= A.limit;
    const cost = G.chrono ? `${A.extraCost || 10} min au chrono` : `${A.extraPts || 3} pts`;
    const body = `<h1>${esc(A.title)}</h1><p class="small mut">${esc(A.docName)} · appel vidéo depuis ${esc(A.from || 'la salle d’autopsie')}</p><div class="card voicebox">${sayBtn(A.intro)}${transcript(A.intro)}</div>
      <p class="small mut">Touchez une zone du mannequin : le médecin l’examine et vous dit ce qu’il voit. ${A.limit ? `Il a le temps pour ${A.limit} examens ; au-delà, chaque examen coûte ${cost}.` : ''} ${A.power && teamSize() > 1 && powerRole(A.power) ? `L’appel revient au rôle « ${esc(powerRole(A.power).name)} » : les autres regardent par-dessus son épaule.` : ''}</p>
      <ul class="list au-list">${A.zones.map((z) => `<li><button class="item au-item" data-z="${z.id}"><span class="tag">${E[z.id] ? '✓' : '?'}</span><span class="grow"><b>${esc(z.label)}</b>${E[z.id] ? `<span class="sub">examiné par ${esc(pname(E[z.id].a))}</span>` : ''}</span></button></li>`).join('')}</ul>
      ${n ? `<h2>Constatations (${n})</h2>${A.zones.filter((z) => E[z.id]).map((z) => `<details class="card"><summary><b>${esc(z.label)}</b></summary>${transcript(z.lines)}</details>`).join('')}` : ''}<a class="btn ghost" href="#/hub" style="margin-top:1rem">← Bureau</a>`;
    if (UI3.ok) show3('v3', sheet3(body, { id: 'autopsie', title: esc(A.title), sub: `${esc(A.docName)} · ${n} zone${n > 1 ? 's' : ''} examinée${n > 1 ? 's' : ''}`, hud: `${back3('#/hub', 'Bureau')}<span class="pil3"><span class="rec3" aria-hidden="true">●</span> En direct</span>${A.limit ? `<span class="pil3 ${over ? 'hot' : ''}">Examens <b>${n}/${A.limit}</b></span>` : ''}` }), A.title); else show3('vtext', body, A.title);
    const w = UI3.ok ? world3('autopsie', () => N3.body(A.body || {})) : null;
    const tell = (z) => { const html = `<div class="voicebox"><h2>${esc(z.label)}</h2>${sayBtn(z.lines)}${transcript(z.lines)}</div>`; const play = (c) => { extBind(); const sb = $('[data-say]', c); if (sb && LOC.autoVoice !== false) sb.click(); }; if (!w || !UI3.ok) { openDialog(html); play($('#dlg')); return; } openSheet3(wide3()); const a = anchor3(w, z); S3.focus({ id: z.id, ...a }, 800); setTimeout(() => { if (S3.focusId === z.id) cap3(html, { id: z.id, bind: play, onBack: () => { Voice.stop(); S3.unfocus(); } }); }, S3.still ? 20 : 620); };
    const exam = async (zid) => {
      const z = A.zones.find((x) => x.id === zid); if ((G.exams[id] || {})[zid]) return tell(z); if (A.power && !(await needPower(A.power))) return;
      if (A.limit && Object.keys(G.exams[id] || {}).length >= A.limit && !(await confirmDlg('Demander un examen supplémentaire ?', 'Examiner', `<p class="small mut">Cela coûte ${cost}.</p>`))) return; emit('exam', { au: id, z: zid }); buzz([30]); tell(z);
    };
    $$('[data-z]').forEach((b) => b.onclick = () => exam(b.dataset.z)); if (!w) return;
    hot3(A.zones.map((z) => { const a = anchor3(w, z); return { id: z.id, p: a.p, n: a.n, cone: -0.2, skin: 0.08, cls: E[z.id] ? 'done' : '', title: (E[z.id] ? 'Revoir : ' : 'Examiner : ') + strip(z.label) }; }), exam); S3.onPick = null;
  };

  // ---------- Plan des lieux en relief ----------
  views.plan3d = () => {
    const P = planData(); if (!P || (P.act || 1) > G.act) return go('#/hub'); const v = views.plan3d.v || (views.plan3d.v = { only: '', who: '', from: '', to: '', avoid: true, res: null }); const rn = (x) => (P.rooms.find((r) => r.id === x) || {}).name || x; const LB = Object.assign({ legend: 'caméra et champ filmé', avoid: 'sans passer devant une caméra', avoidShort: 'sans caméra', unseen: 'sans être filmé' }, P.labels || {});
    const opt = (l, cur) => l.map((r) => `<option value="${r.id}" ${cur === r.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('');
    const body = `<h1>${esc(P.title)}</h1><p class="small mut">${P.intro}</p><h2>Qui pouvait passer où ?</h2><div class="card"><div class="grid2"><label>Personne<select id="p3who"><option value="">—</option>${opt(P.people, v.who)}</select></label><label>Départ<select id="p3from"><option value="">—</option>${opt(P.rooms, v.from)}</select></label><label>Arrivée<select id="p3to"><option value="">—</option>${opt(P.rooms, v.to)}</select></label><label class="opt"><input type="checkbox" id="p3av" ${v.avoid ? 'checked' : ''}> ${esc(LB.avoid)}</label></div><button class="btn primary" id="p3go">Chercher un passage</button>${v.msg ? `<div class="p3-res" id="p3res">${v.msg}</div>` : ''}</div>
      ${Object.keys(G.planHits).length ? `<h2>Établi sur le plan</h2><ul class="list">${(P.finds || []).filter((f) => G.planHits[f.id]).map((f) => `<li class="item"><span class="grow"><b>${esc(f.label)}</b><span class="sub">${f.text}</span></span></li>`).join('')}</ul>` : ''}<h2>Les passages</h2><ul class="small">${P.doors.map((d) => `<li>${esc(d.label)} : ${esc(rn(d.a))} ↔ ${esc(rn(d.b))}${d.note ? ` <span class="mut">(${esc(d.note)})</span>` : ''}</li>`).join('')}</ul><a class="btn ghost" href="#/hub" style="margin-top:1rem">← Bureau</a>`;
    const fl = P.floors.length > 1 ? `<select id="p3o" class="pil3" aria-label="Étage affiché"><option value="">Tous les niveaux</option>${P.floors.map((f) => `<option value="${f.id}" ${v.only === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}</select>` : '';
    if (UI3.ok) show3('v3', sheet3(body, { id: 'plan', title: esc(P.title), sub: 'Qui pouvait passer où ?', hud: `${back3('#/hub', 'Bureau')}${fl}${(P.cams || []).length ? `<span class="pil3"><span class="lg cam">●</span> ${esc(LB.legend)}</span>` : ''}` }), P.title); else show3('vtext', body, P.title);
    const o = $('#p3o'); if (o) o.onchange = (e) => { v.only = e.target.value; o.blur(); refresh(); };
    $('#p3go').onclick = () => {
      v.who = $('#p3who').value; v.from = $('#p3from').value; v.to = $('#p3to').value; v.avoid = $('#p3av').checked; if (!v.who || !v.from || !v.to) { v.res = null; v.msg = '<p class="small">Choisissez une personne, un départ et une arrivée.</p>'; return refresh(); }
      const r = planRoute(P, v.who, v.from, v.to, v.avoid); v.res = r; v.done = true; const pn = (P.people.find((p) => p.id === v.who) || {}).name;
      v.msg = !r ? `<p class="fr-bad">✗ Aucun passage possible pour ${esc(pn)} de « ${esc(rn(v.from))} » à « ${esc(rn(v.to))} »${v.avoid ? ' ' + esc(LB.unseen) : ''} (portes, badges et clés compris).</p>` : `<p class="feedback ok">✓ Passage possible pour ${esc(pn)}${v.avoid ? ', ' + esc(LB.avoidShort) : ''} :</p><ol class="small">${r.map((x) => `<li>${esc(x.dr.label)} → ${esc(rn(x.dr.a === x.r ? x.dr.b : x.dr.a))}${x.dr.note ? ` <span class="mut">(${esc(x.dr.note)})</span>` : ''}</li>`).join('')}</ol>`;
      const f = (P.finds || []).find((x) => x.who === v.who && x.from === v.from && x.to === v.to && !!x.avoid === v.avoid && !!r === !x.none); if (f && !G.planHits[f.id]) emit('plan', { f: f.id }); if (r && !wide3()) openSheet3(false); toast(r ? 'Passage possible : suivez la figurine.' : 'Aucun passage possible.'); refresh();
    };
    if (!UI3.ok) return; const w = world3('plan' + (tall3() ? ':haut' : ''), () => N3.plan(P, { tall: tall3() })); if (!w) return; S3.setHot([], null); UI3.sig = ''; const sig = JSON.stringify([v.only, v.who, v.from, (v.res || []).map((x) => x.dr.id)]);
    if (w.sig !== sig) { w.sig = sig; const pe = P.people.find((p) => p.id === v.who); w.set({ only: v.only || null, from: v.res ? v.from : null, route: v.res || [], fig: pe ? figOf3(pe.sp || pe.id) : null }); S3.woke = performance.now(); S3.invalidate(true); }
  };

  // ---------- La ville en maquette : carte, lieux, marche chronométrée, reconstitution, film ----------
  const tall3 = () => { const a = S3.area(); return a.w / a.h < 1.15; };
  // Vue de départ d'un décor : « viewWide » sur un écran large ; « viewLow », de plus près, pour la reconstitution sur un téléphone couché, s'il les prévoit.
  const view3 = (w, cam, low) => { const a = S3.area(); return cam || (low && a.w / a.h > 2.4 && w.viewLow) || (!tall3() && w.viewWide) || w.view; };
  // Un décor haut (« ui.cale ») se cadre au-dessus des boutons, sur grand écran aussi ; une ville plate passe derrière eux.
  const dock3 = () => 'dock3 pousse3' + (UI.cale ? ' cale3 serre3' : '');
  function mapWorld3(set, cam, low) { const M = XD.map || {}; const name = set || M.set; if (!has3(name)) return null; const was = S3.key; const w = world3(setKey3(name, M.props), make3(name, M.props)); if (w) { const v = view3(w, cam || M.cam, low); if (was !== S3.key || (w.viewLow && w.vue !== v)) S3.view(v, 0); w.vue = v; } return w; }
  // Pions posés sur la maquette : ils glissent d'une place à l'autre comme sur un plateau de jeu.
  // list : [{ id, fig, p:[x,y,z], q?: arrivée, k?: avancement 0..1, r?: rang (décalage quand plusieurs pions partagent un lieu) }]
  function actors3(w, list, o = {}) {
    const A = w.actors || (w.actors = {}); const seen = {}; const size = o.size || w.pawn || 0.1;
    for (const c of list) {
      let g = A[c.id]; if (!g) { g = A[c.id] = N3.miniFigure(c.fig, size); g.userData.pick = 'c:' + c.id; w.scene.add(g); g.userData.at = null; } seen[c.id] = 1; const r = c.r || 0; const ox = (r % 3) * size * 0.62 - (r ? size * 0.3 : 0), oz = Math.floor(r / 3) * size * 0.62; const p = c.p.slice(); p[0] += ox; p[2] += oz; if (c.q) { const k = c.k || 0; for (let i = 0; i < 3; i++) p[i] += (c.q[i] - c.p[i]) * k; p[1] += Math.sin(Math.PI * k) * 0.07; g.rotation.y = Math.atan2(c.q[0] - c.p[0], c.q[2] - c.p[2]); }
      const was = g.userData.at; g.visible = true; g.userData.to = p; if (!was || c.q || o.now) { g.position.set(...p); g.userData.at = p; } else if (Math.hypot(was[0] - p[0], was[1] - p[1], was[2] - p[2]) > 0.004) { const a = was.slice(); g.userData.at = p; g.rotation.y = Math.atan2(p[0] - a[0], p[2] - a[2]); S3.tween(o.ms || 800, (k) => { g.position.set(a[0] + (p[0] - a[0]) * k, a[1] + (p[1] - a[1]) * k + Math.sin(Math.PI * k) * 0.08, a[2] + (p[2] - a[2]) * k); S3.invalidate(true); }); }
    }
    for (const k of Object.keys(A)) if (!seen[k]) { A[k].visible = false; A[k].userData.at = null; } S3.invalidate(true); return A;
  }
  const spot3 = (w, at) => { const a = anchor3(w, { at }); return (a.pawn || a.p).slice(); };
  // Les joueurs présents en ville, chacun son pion
  function pawns3(w) { const n = {}; return Object.entries(G.loc).map(([a, l]) => { const p = place(l); if (!p || p.hidden) return null; const i = Object.keys(G.players).indexOf(a); const at = spot3(w, p.at || p.id); const r = n[l] = (n[l] === undefined ? 0 : n[l] + 1); return { id: 'j' + a, fig: { ...N3.figFor(i + 1), base: 'round' }, p: at, r }; }).filter(Boolean); }
  const pin3 = (icon, name, o = {}) => `<span class="pin3 ${o.cls || ''}"><i class="tige"></i><span class="dot"><span>${icon}</span></span>${name ? `<span class="nm">${name}</span>` : ''}${o.who ? `<span class="who">${o.who}</span>` : ''}</span>`;
  const low1 = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  // Étiquettes et épingles qui se marchent dessus : on les écarte juste ce qu'il faut, une tige les relie à leur maison.
  // Un nom qui ne trouve pas de place passe au-dessus de son épingle, ou s'efface ; il revient quand on zoome.
  function tidy3() {
    if (!S3.hs.length) return; const A = S3.area(); const L3 = S3.hs.filter((x) => x.on && x.el && x.html).sort((a, b) => b.sy - a.sy);
    const P = L3.map((h, i) => { const e = h.el.querySelector('.dot, .chip3') || h.el; const chip = e.classList.contains('chip3') && !(UI.cale && low3()); return { h, i, e, w: e.offsetWidth + (chip ? 6 : 3), t: e.offsetHeight + (chip ? 6 : 3), ox: 0, oy: 0 }; });
    for (let n = 0; n < 60; n++) {
      let mv = 0; for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) {
        const p = P[a], q = P[b]; const dx = q.h.sx + q.ox - p.h.sx - p.ox, dy = q.h.sy + q.oy - p.h.sy - p.oy; const ex = (p.w + q.w) / 2 - Math.abs(dx), ey = (p.t + q.t) / 2 - Math.abs(dy); if (ex <= 0.5 || ey <= 0.5) continue; mv = 1;
        const side = (v) => (Math.abs(v) > 0.5 ? Math.sign(v) : b % 2 ? 1 : -1); if (ex < ey) { const k = (ex / 2 + 0.3) * side(dx); p.ox -= k; q.ox += k; } else { const k = (ey / 2 + 0.3) * side(dy); p.oy -= k; q.oy += k; }
      }
      for (const p of P) { p.ox = Math.max(A.x + p.w / 2 + 2 - p.h.sx, Math.min(A.x + A.w - p.w / 2 - 2 - p.h.sx, p.ox)); p.oy = Math.max(A.y + p.t / 2 + 2 - p.h.sy, Math.min(A.y + A.h - p.t / 2 - 2 - p.h.sy, p.oy)); } if (!mv) break;
    }
    const kept = []; for (const p of P) { const l = Math.hypot(p.ox, p.oy); const f = p.h.el.firstElementChild; f.style.translate = l > 0.5 ? `${p.ox.toFixed(1)}px ${p.oy.toFixed(1)}px` : ''; const x = p.h.sx + p.ox, y = p.h.sy + p.oy; kept.push([p, [x - p.w / 2, y - p.t / 2, x + p.w / 2, y + p.t / 2]]); const g = f.querySelector('.tige'); if (g) { g.style.width = l > 12 ? l.toFixed(1) + 'px' : '0'; g.style.transform = `rotate(${Math.atan2(-p.oy, -p.ox).toFixed(3)}rad)`; } }
    const free = (p, r) => !kept.some(([o, k]) => o !== p && r[0] < k[2] && r[2] > k[0] && r[1] < k[3] && r[3] > k[1]);
    // Le nom : dessous, dessus, à droite ou à gauche de son épingle, là où il y a de la place.
    for (const p of P) {
      const nm = p.h.el.querySelector('.nm'); if (!nm) continue; const x = p.h.sx + p.ox, y = p.h.sy + p.oy, m = nm.offsetWidth / 2, t = nm.offsetHeight, y0 = y - p.h.el.offsetHeight / 2 + nm.offsetTop; const L0 = A.x + 3, R0 = A.x + A.w - 3; const slide = x + m > R0 ? R0 - x - m : x - m < L0 ? L0 - x + m : 0;
      const mid = p.h.sy + p.oy - p.h.el.offsetHeight / 2 + p.e.offsetTop + p.e.offsetHeight / 2 - t / 2 - y0; const at = [[slide, 0], [slide, -p.e.offsetHeight - t - 5], [m + p.w / 2 + 1, mid], [-m - p.w / 2 - 1, mid]].find(([a, b]) => { const r = [x + a - m, y0 + b, x + a + m, y0 + b + t]; return r[0] >= L0 - 1 && r[2] <= R0 + 1 && r[1] >= A.y && r[3] <= A.y + A.h && free(p, r); });
      p.h.el.classList.toggle('nolab', !at); if (at) { nm.style.translate = `${at[0].toFixed(0)}px ${at[1].toFixed(0)}px`; kept.push([p, [x + at[0] - m - 1, y0 + at[1] - 1, x + at[0] + m + 1, y0 + at[1] + t + 1]]); }
    }
  }
  // Au repos, et tout de suite après un changement : les étiquettes ne sautent pas.
  const tidyNow3 = () => { S3.onIdle = tidy3; S3.apply(); S3.place(); tidy3(); setTimeout(() => { if (UI3.mode === 'v3' && S3.onIdle === tidy3) tidy3(); }, 60); };

  views.map = () => {
    const M = XD.map; if (!M) return go('#/hub'); const who = {}; for (const [a, l] of Object.entries(G.loc)) (who[l] = who[l] || []).push(a); const pls = M.places.filter((p) => !p.hidden);
    const body = `<h1>${esc(M.title || 'Carte des lieux')}</h1>${chronoPill() ? `<p>${chronoPill()}</p>` : ''}<p class="small mut">${esc(M.help || 'Touchez un lieu pour vous y rendre : examiner, fouiller, rencontrer.')} Les lieux 🔒 s’ouvrent avec une clé, un mandat ou un rôle.</p><h2>Lieux</h2><ul class="list">${pls.map((p) => { const lk = placeLock(p); const here = (who[p.id] || []).map((a) => pname(a)); return `<li><a class="item ${lk.locked ? 'locked' : ''}" href="#/place/${p.id}"><span class="tag">${lk.locked ? '🔒' : esc(p.icon || '●')}</span><span class="grow"><b>${esc(p.name)}</b><span class="sub">${lk.locked ? esc(lk.why || 'Fermé') : esc(p.sub || '')}${here.length ? ` · ici : ${esc(here.join(', '))}` : ''}</span></span></a></li>`; }).join('')}</ul>`;
    const flat = !UI3.ok || !has3(M.set); if (flat) return show3('vtext', body, 'Carte'); show3('v3', sheet3(body, { id: 'map', title: esc(M.title || 'Carte des lieux'), sub: 'Touchez un lieu pour vous y rendre', hud: back3('#/hub', 'Bureau') }), 'Carte');
    const w = mapWorld3(); if (!w) return; if (S3.back) S3.unfocus(520); actors3(w, pawns3(w), { now: !UI3.soft });
    hot3(pls.map((p) => { const lk = placeLock(p); const here = who[p.id] || []; const a = anchor3(w, p); return { id: p.id, p: a.pin || [a.p[0], a.p[1] + 0.09, a.p[2]], always: true, cls: 'pin', title: p.name + (lk.locked ? ' (fermé)' : ''), html: pin3(lk.locked ? '🔒' : esc(p.icon || '●'), esc(p.short || p.name), { cls: (lk.locked ? 'lk ' : '') + (here.includes(DEV.id) ? 'me' : ''), who: here.map((x) => esc((G.players[x] || {}).name || '?').slice(0, 1).toUpperCase()).join('') }) }; }), (pid) => { buzz([10]); go('#/place/' + pid); });
    tidyNow3(); S3.onPick = (id, hit) => { if (!hit) return false; const t = hit.point; const near = pls.map((p) => [p, Math.hypot(anchor3(w, p).p[0] - t.x, anchor3(w, p).p[2] - t.z)]).sort((a, b) => a[1] - b[1])[0]; if (near && near[1] < 0.13) { go('#/place/' + near[0].id); return true; } return false; };
  };
  views.place = (id) => {
    const p = place(id); if (!p) return go('#/map'); const M = XD.map; if (!UI3.ok || !has3(M.set)) return V0.place(id); const lk = placeLock(p); const here = G.loc[DEV.id] === id;
    if (!run3('v3', (h) => sheet3(h.replace('<a class="btn ghost" href="#/map">← Carte</a>', '').replace('id="moveBtn">Je me rends ici<', `id="moveBtn">${esc(M.go || 'Je me rends ici')}<`).replace('<span class="pill ok">Vous êtes ici<', `<span class="pill ok">${esc(M.here || 'Vous êtes ici')}<`).replace(/Photo à zoomer/g, 'Scène en 3D'), { id: 'place-' + id, title: esc(p.name), sub: lk.locked ? '🔒 ' + esc(lk.why || 'Fermé') : esc(p.sub || ''), half: true, open: true, hud: `${back3('#/map', 'Carte')}${here ? `<span class="pil3">📍 ${esc(M.here || 'Vous êtes ici')}</span>` : ''}` }), () => V0.place(id))) return;
    const w = mapWorld3(); if (!w) return; actors3(w, pawns3(w)); S3.setHot([], null); UI3.sig = ''; S3.onPick = () => true; const a = anchor3(w, p); if (S3.focusId !== 'pl-' + id) S3.focus({ id: 'pl-' + id, p: a.p, n: a.n || [0.25, 0.62, 0.8], dist: a.dist || 0.62, sway: 70 }, 900);
  };

  // ---------- Marche chronométrée : on touche un lieu, le pion y va, au vrai rythme ----------
  views.walk = () => {
    const W = walkData(); if (!W || (W.act || 1) > G.act || !UI3.ok || !has3(W.set || (XD.map || {}).set)) return V0.walk(); const s = G.walk; const min = () => (s ? Math.min(hm2m(W.end), hm2m(W.start) + (Date.now() - s.t0) / ((W.scale || 3) * 1000)) : hm2m(W.start)); const over = s && min() >= hm2m(W.end);
    const mine = W.cast.filter((c) => G.wcast[c.id] === DEV.id || (!G.wcast[c.id] && teamSize() <= 1)); const sel = UI3.wsel && mine.some((c) => c.id === UI3.wsel) ? UI3.wsel : (UI3.wsel = (mine[0] || {}).id); const pn = (x) => (W.places.find((p) => p.id === x) || {}).name || x; const cur = sel && s ? s.pos[sel][s.pos[sel].length - 1] : null; const at = sel && s ? walkAt(s.pos[sel], min()) : null; const stay = at && at.place;
    const line = !s ? 'Lancez la scène, puis touchez les lieux où le pion doit aller.' : over ? `Fin de la scène : ${W.tests.filter((T) => walkPass(W, s, T)).length}/${W.tests.length} parcours tenus.` : !sel ? 'Vous n’incarnez personne : regardez, ou choisissez un personnage dans le volet.' : stay ? `${esc(W.cast.find((c) => c.id === sel).name)} : ${esc(pn(at.place))}. Touchez sa destination.` : `${esc(W.cast.find((c) => c.id === sel).name)} est en chemin : ${esc(low1(pn(cur.to)))}, à ${m2hm(cur.arr)}.`;
    run3('v3', (h) => sheet3(h, { id: 'walk', title: esc(W.title), sub: s ? 'Scène en cours' : 'Qui pouvait y être à temps ?', hud: `${back3('#/hub', 'Bureau')}<span class="clk3" id="wck3" role="timer">${m2hm(min())}</span>` }) + `<div class="${dock3()}"><p class="sub3">${line}</p><div class="row">${mine.length > 1 ? mine.map((c) => `<button type="button" class="tb3" data-ws="${c.id}" aria-pressed="${c.id === sel}">${esc(c.name.split(' ')[0])}</button>`).join('') : ''}<button type="button" class="btn ${s && !over ? '' : 'primary'}" data-fwd="wgo" ${s ? 'aria-label="Relancer la scène"' : ''}>${s && !over ? '↺' : s ? '↺ Relancer' : '▶ Lancer la scène'}</button></div></div>`, () => V0.walk()); fwd3();
    $$('[data-ws]').forEach((b) => b.onclick = () => { UI3.wsel = b.dataset.ws; views.walk(); }); const w = mapWorld3(W.set, W.cam); if (!w) return; if (S3.back) S3.unfocus(400);
    const put = () => { const m = min(); const n = {}; actors3(w, W.cast.map((c) => { const L2 = s ? s.pos[c.id] : null; const p = L2 ? walkAt(L2, m) : { place: W.starts[c.id] }; const f = figOf3(c.sp || c.id); if (!p || !p.place) { const l = L2[L2.length - 1]; return { id: 'w' + c.id, fig: f, p: spot3(w, atOf(l.from)), q: spot3(w, atOf(l.to)), k: Math.max(0, Math.min(1, (m - l.dep) / Math.max(0.01, l.arr - l.dep))) }; } const r = n[p.place] = n[p.place] === undefined ? 0 : n[p.place] + 1; return { id: 'w' + c.id, fig: f, p: spot3(w, atOf(p.place)), r }; }), { now: true }); const k = $('#wck3'); if (k) k.textContent = m2hm(m); }; const atOf = (x) => (W.places.find((p) => p.id === x) || {}).at || x;
    put(); clearInterval(UI3.timer); if (s && !over) UI3.timer = setInterval(() => { if (!/^#\/walk/.test(location.hash)) return clearInterval(UI3.timer); put(); S3.touched = performance.now(); }, 90);
    hot3(W.places.map((p) => { const a = anchor3(w, p); const tm = stay && at.place !== p.id ? travelMin(W, at.place, p.id) : null; return { id: p.id, p: a.pin || [a.p[0], a.p[1] + 0.09, a.p[2]], always: true, cls: 'pin', title: p.name, html: pin3(stay && at.place === p.id ? '📍' : '●', esc(p.name.split(' (')[0]) + (tm != null ? ` · ${tm} min` : ''), { cls: stay && at.place === p.id ? 'me' : tm == null && s ? 'lk' : '' }) }; }), (pid) => { if (!s || over) return toast('Lancez d’abord la scène.'); if (!sel) return; const p = walkAt(s.pos[sel], min()); if (!p || !p.place) return toast('En route : attendez l’arrivée.'); if (p.place === pid || travelMin(W, p.place, pid) == null) return; buzz([12]); emit('wmove', { c: sel, to: pid }); });
    tidyNow3(); S3.onPick = () => false;
  };

  // ---------- Reconstitution jouée : les pions rejouent ce que l'équipe a décidé ----------
  views.reco = () => {
    const R = recoData(); const set = R && (R.set || (XD.map || {}).set); if (!R || (R.act || 1) > G.act) return V0.reco(); const rep = recoReport(R); const play = views.reco.play; const i = play ? play.i : 0; const sl = R.slots[i]; const flat = !UI3.ok || !has3(set); const h24 = (x) => esc(x.replace(':', ' h '));
    const wrap = (h) => (flat ? h : sheet3(h, { id: 'reco', title: esc(R.title || 'Reconstitution jouée'), sub: `${rep.filled}/${rep.total} positions · ${rep.issues.length} impossibilité${rep.issues.length > 1 ? 's' : ''}`, hud: `${back3('#/hub', 'Bureau')}<span class="clk3">${h24(sl)}</span>${rep.truth ? '<span class="pil3">✓ Votre version tient</span>' : ''}` }) + `<div class="${dock3()}"><div class="tabs3">${R.slots.map((x, k) => `<button type="button" class="tb3" data-sl="${k}" aria-pressed="${k === i}">${h24(x)}</button>`).join('')}</div><div class="row"><button type="button" class="btn primary" data-fwd="rplay">▶ Jouer la scène</button><button type="button" class="btn" id="rpos">Placer les pions</button></div></div>`);
    run3(flat ? 'vtext' : 'v3', wrap, () => V0.reco()); const st = $('.reco-stage'); if (st) { const d = document.createElement('div'); d.className = 'card'; d.innerHTML = `<h3>${h24(sl)}</h3><p class="small">${R.cast.map((c) => { const v = (G.reco[c.id] || {})[sl]; return `<b>${esc(c.name)}</b> : ${v ? esc((R.places.find((p) => p.id === v) || {}).name || v) : 'non placé'}`; }).join('<br>')}</p>`; if (flat) st.replaceWith(d); else st.remove(); } if (flat) return;
    fwd3(); $('#rpos').onclick = () => openSheet3(true); $$('[data-sl]').forEach((b) => b.onclick = () => { clearTimeout(views.reco.t); views.reco.play = { i: +b.dataset.sl }; views.reco(); }); const w = mapWorld3(set, R.cam, true); if (!w) return; if (S3.back) S3.unfocus(400); const at = (x) => { const p = R.places.find((q) => q.id === x) || {}; return spot3(w, p.at || p.id); }; const n = {}; const on = R.cast.map((c) => { const v = (G.reco[c.id] || {})[sl]; if (!v) return null; const r = n[v] = n[v] === undefined ? 0 : n[v] + 1; return { id: 'r' + c.id, c, fig: figOf3(c.sp || c.id), p: at(v), r }; }).filter(Boolean); actors3(w, on, { ms: 1000 });
    // Une seule étiquette par lieu : son nom, et ceux qui s'y trouvent à cette heure. Une impossibilité s'explique au toucher.
    const checked = views.reco.check || (play && play.end); const ko = (c) => { const r = (rep.out[c.id] || {})[sl]; return checked && r && r.s === 'bad' ? r : null; }; const inn = (p) => R.cast.filter((c) => (G.reco[c.id] || {})[sl] === p.id);
    hot3(R.places.map((p) => { const a = anchor3(w, p.at ? { at: p.at } : p); const l = inn(p); return { id: 'p:' + p.id, p: a.pin || a.p, always: true, cls: 'lb', title: p.name + (l.length ? ' : ' + l.map((c) => c.name).join(', ') : ''), html: `<span class="chip3 lieu3 ${l.some(ko) ? 'hot' : l.length ? 'pris' : ''}"><span>${esc(p.name.split(' (')[0])}</span>${l.length ? `<b>${l.map((c) => (ko(c) ? '✗ ' : '') + esc(c.name.split(' ')[0])).join(' · ')}</b>` : ''}</span>` }; }), (id) => { const p = R.places.find((x) => 'p:' + x.id === id); const r = p && inn(p).map(ko).find((x) => x && x.t); if (r) toast(strip(r.t)); });
    tidyNow3(); S3.onPick = () => false;
  };

  // ---------- Film final : la nuit rejouée dans les décors ----------
  views.film = () => {
    if (!L.epi || !L.epi.replay) return go('#/epilogue'); const R = L.epi.replay; const i = Math.max(0, Math.min(R.frames.length - 1, views.film.i || 0)); const f = R.frames[i]; const sh = f.shot; const last = i === R.frames.length - 1; if (!UI3.ok || !sh || !has3(sh.set)) return V0.film();
    run3('v3', (h) => { const seen = [...new Set((h.match(/<div class="film-notes">[\s\S]*?<\/div>/) || [''])[0].match(/<p class="fn-[\s\S]*?<\/p>/g) || [])]; const notes = seen.length ? `<div class="film-notes">${seen.join('')}</div>` : ''; return sheet3(h, { id: 'film', title: esc(R.title), sub: `Plan ${i + 1}/${R.frames.length}`, hud: `${back3('#/epilogue', 'Épilogue')}<span class="clk3">${esc(f.t)}</span>` }) + `<div class="dock3 film3 pousse3"><p class="sub3" aria-live="polite">${f.narr}</p>${notes}<div class="row"><button type="button" class="btn rond3" data-fwd="fprev" ${i ? '' : 'disabled'} aria-label="Plan précédent">◀</button><button type="button" class="btn primary" data-fwd="fplay">${views.film.auto ? '⏸ Pause' : '▶ Lecture'}</button><button type="button" class="btn rond3" data-fwd="fnext" ${last ? 'disabled' : ''} aria-label="Plan suivant">▶</button></div></div>`; }, () => V0.film()); fwd3();
    const sig = i + sh.set; const was = S3.key; const w = world3(setKey3(sh.set, sh.props), make3(sh.set, sh.props)); if (!w) return; S3.setHot([], null); UI3.sig = ''; S3.onPick = () => true; if (UI3.film === sig && was === S3.key) return; UI3.film = sig; if (w.shot) w.shot(sh.act || {}, S3); const v = { ...w.view, ...(sh.view || {}) }; S3.view(v, was === S3.key && !S3.still ? 1300 : 0); S3.woke = performance.now();
    if (!S3.still) setTimeout(() => { if (UI3.film === sig && UI3.mode === 'v3' && S3.world === w) S3.glide({ yaw: S3.rig.yaw + (sh.pan ?? 7), pitch: S3.rig.pitch, dist: S3.rig.dist * (sh.push ?? 0.9), t: S3.rig.t.clone() }, 9000); }, was === S3.key ? 1400 : 60);
  };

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

  // ---------- Le tableau de liège, en grand : on déplace les fiches, on tend des fils ----------
  // Toute la logique (notes, fils, légendes) reste celle du jeu d'origine : le tableau 3D pilote ses fiches cachées.
  views.board = (q) => {
    if (!UI3.ok) return V0.board(q); const B = G.board; const lm = !!views.board.linkMode; V0.board.linkMode = lm;
    const hud = `${back3('#/hub', 'Bureau')}<button type="button" class="tb3" id="blk3" aria-pressed="${lm}">🧵 Relier</button><button type="button" class="tb3" data-fwd="addPiece">＋ Pièce</button>`;
    if (!run3('v3', (h) => sheet3(h.replace('class="board-wrap"', 'class="board-wrap" hidden'), { id: 'board', title: 'Tableau d’enquête', sub: lm ? 'Touchez deux fiches pour tendre un fil' : 'Faites glisser une fiche, touchez-la pour l’annoter', hud }), () => V0.board(q))) return;
    fwd3(); $('#blk3').onclick = () => { views.board.linkMode = V0.board.linkMode = !lm; refresh(); };
    const pos = { ...B.pos }; D.suspects.forEach((s, i) => { if (!pos[s.id] && !B.removed.has(s.id)) pos[s.id] = [40 + (i % 4) * 190, 40 + Math.floor(i / 4) * 150]; });
    const nodes = Object.entries(pos).map(([id, [x, y]]) => { const s = suspect(id); const p = s ? null : piece(id); return { id, x, y, t: s ? s.name : id, sub: s ? s.role : p ? strip(p.title) : '', sus: !!s, img: s ? img3(s.portrait) : null, note: B.notes[id] || '' }; });
    const links = Object.values(B.links).map((l) => [l[0], l[1]]); const sig = JSON.stringify(nodes.map((n) => [n.id, n.note, !!(n.img && n.img.complete)])); const fresh = UI3.bsig !== sig; UI3.bsig = sig; const rig = fresh && S3.key === 'liege' ? { yaw: S3.rig.yaw, pitch: S3.rig.pitch, dist: S3.rig.dist, t: S3.rig.t.clone() } : null;
    const w = world3('liege', () => N3.corkboard(nodes, links, { landscape: wide3() }), { fresh }); if (!w) return; if (rig) { Object.assign(S3.rig, { yaw: rig.yaw, pitch: rig.pitch, dist: rig.dist }); S3.rig.t.copy(rig.t); S3.limit(); }
    const K = N3.BK || 0.001; const NW = 0.075; const P0 = (g) => [Math.max(0, Math.round((g.position.x - NW) / K)), Math.max(0, Math.round((-g.position.y - 0.012) / K))]; nodes.forEach((n) => { const g = w.M[n.id]; if (g && !(UI3.bdrag && UI3.bdrag.id === n.id)) { g.position.x = n.x * K + NW; g.position.y = -n.y * K - 0.012; } }); w.redraw(links); S3.invalidate(true);
    const label = (k, l) => { const a = w.M[l[0]], b = w.M[l[1]]; return a && b && l[2] ? { id: 'fil:' + k, p: [(a.position.x + b.position.x) / 2, (a.position.y + b.position.y) / 2 - 0.02, 0.03], always: true, cls: 'lb', title: 'Fil : ' + l[2], html: `<span class="chip3 fil3">${esc(l[2])}</span>` } : null; };
    hot3(Object.entries(B.links).map(([k, l]) => label(k, l)).filter(Boolean), (id) => { if (V0.board.editLink || views.board.editLink) (views.board.editLink || V0.board.editLink)(id.slice(4)); });
    const under = (e) => { const h = S3.cast(e.clientX, e.clientY)[0]; let o = h && h.object; while (o && !o.userData.pick) o = o.parent; return o || null; }; const lift = (g, on) => { g.position.z = on ? 0.03 : 0.0018; g.scale.setScalar(on ? 1.05 : 1); };
    S3.onDrag = (k, e, dx, dy) => {
      if (k === 'start') { const g = under(e); UI3.bdrag = g ? { id: g.userData.pick, g, n: 0 } : null; return; } const d = UI3.bdrag;
      if (k === 'move') { S3.touched = performance.now(); if (!d) return S3.pan(dx, dy); d.n += Math.abs(dx) + Math.abs(dy); if (d.n < 7) return; const m = (2 * S3.rig.dist * Math.tan((S3.fov * Math.PI) / 360)) / S3.area().h; lift(d.g, true); d.g.position.x = Math.max(NW, d.g.position.x + dx * m); d.g.position.y = Math.min(-0.012, d.g.position.y - dy * m); w.redraw(links); S3.invalidate(true); return; }
      if (d) { UI3.bdrag = null; lift(d.g, false); S3.invalidate(true); if (d.n >= 7) { const [x, y] = P0(d.g); emit('pos', { id: d.id, x, y }); } }
    };
    const mark = () => { const on = new Set($$('.node.sel').map((n) => n.dataset.id)); for (const [id, g] of Object.entries(w.M)) lift(g, on.has(id)); S3.invalidate(true); };
    S3.onPick = (id) => { const n = id && $$('.node').find((x) => x.dataset.id === id); if (n) { buzz([10]); n.onkeydown({ key: 'Enter', preventDefault() {} }); mark(); } return true; };
  };

  window.NS_APP = { get ui3() { return UI3; }, get G() { return G; }, get GAME() { return GAME; }, Net, Link, DEV, get L() { return L; }, X, hasFlag: (f, t) => hasFlag(G, f, t), storyMin: (t = Date.now()) => storyMin(G, t), chrono, messages, myMessages: () => messages().filter(forMe), unlocked, accCheck, friseReport: () => friseReport(friseData()), recoReport: () => recoReport(recoData()), recoData, extScore, memDetect, emit };

  (async () => {
    applySettings();
    if (!window.crypto || !crypto.subtle) { main.innerHTML = '<h1>Connexion non sécurisée</h1><p>Ouvrez l’application en HTTPS (ou sur localhost) pour activer le déchiffrement des contenus.</p>'; return; }
    await rebuild();
    route();
    // Reprise après fermeture ou rechargement : la partie est relue depuis ce téléphone, puis les liaisons se rétablissent seules.
    if (GAME.gid && teamSize() > 1) { for (const a of Link.teammates()) Link.lostAt[a] = Date.now(); Link.tick(); updateNetBar(); }
    if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
    setTimeout(() => checkUpdate(false), 1500);
    if ('speechSynthesis' in window) speechSynthesis.getVoices();
  })();
})();

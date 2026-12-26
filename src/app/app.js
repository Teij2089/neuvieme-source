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
    it.log.push({ me: p.id ? `Je vous présente la pièce ${d.p} : ${strip(p.title)}.` : `Je vous montre ceci : ${strip(p.name)}.`, by: who });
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
    $('#actbadge').innerHTML = G.act ? `Acte ${ROMAN[G.act]} · ${esc(pl ? profLabel(pl.profile) : '—')}${conn ? ` · <span class="live" title="Appareils reliés">● ${conn}</span>` : ''}<span id="chronoTop">${chronoTop()}</span>` : '';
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
  /*@FEATURES@*/

  // ---------- Codes d'accès (un par épisode, un code maître) ----------
  // Le téléphone ne connaît que des empreintes PBKDF2 (D.access) ; un code juste est mémorisé ici, pour toutes les enquêtes du site.
  const ACC_KEY = 'ns-access-v1';
  const EPN = ((D.episodes || []).find((e) => e.current) || {}).num || '1';
  const normCode = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  function accRead() { try { return JSON.parse(localStorage.getItem(ACC_KEY)) || {}; } catch { return {}; } }
  function accWrite(m) { try { localStorage.setItem(ACC_KEY, JSON.stringify(m)); } catch { /* stockage plein */ } }
  // Mise en ligne des codes (21/12/2026). Avant ce correctif, une simple sauvegarde ouvrait l'épisode sans code et l'y
  // marquait « débloqué » : ces déblocages automatiques (partie créée avant cette date) sont annulés une seule fois.
  // Un code tapé, le code maître, ou une partie commencée après un vrai déblocage restent valables.
  const ACC_SINCE = Date.parse('2026-12-21T06:12:04Z'); const ACC_MIG = 'ns-access-mig2';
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
      if (!normCode(v)) { msg.textContent = 'Tape le code d’accès imprimé dans ton kit.'; return; }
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
    if (s.includes('NS1.')) { go('#/join/' + s.slice(s.indexOf('NS1.'))); return true; }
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
    try { r = await NSNet.invite(GAME.gid, inviteId, { n: DEV.name }); } catch { $('#dlg').innerHTML = '<h2>Liaison impossible</h2><p>Ce navigateur ne permet pas la liaison directe. Vous pouvez jouer sans liaison : partagez les réponses à voix haute.</p><button class="btn" onclick="this.closest(\'dialog\').close()">Fermer</button>'; return; }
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
    bindScan('js', async (txt) => { if (!txt.includes('NS1.')) throw new Error('Ce QR code n’est pas une invitation.'); go('#/join/' + txt.slice(txt.indexOf('NS1.'))); });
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
    try { const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); if (r.ok) v = await r.json(); } catch { /* hors ligne */ }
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
    const key = 'ns-upd-' + v.version;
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

  window.NS_APP = { get G() { return G; }, get GAME() { return GAME; }, Net, Link, DEV, get L() { return L; }, X, hasFlag: (f, t) => hasFlag(G, f, t), storyMin: (t = Date.now()) => storyMin(G, t), chrono, messages, myMessages: () => messages().filter(forMe), unlocked, accCheck, friseReport: () => friseReport(friseData()), recoReport: () => recoReport(recoData()), recoData, extScore, memDetect, emit };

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

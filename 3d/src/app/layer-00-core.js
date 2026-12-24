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

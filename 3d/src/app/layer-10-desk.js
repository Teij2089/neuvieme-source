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
  const HOW3 = /*@HOWTO@*/;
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

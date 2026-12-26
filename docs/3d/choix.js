// Écran de choix de l'application 3D : une enquête par boule à neige, son cadenas devant.
// Même système que le jeu d'origine : seules des empreintes PBKDF2 sont connues ici, jamais un code.
(() => {
  'use strict';
  const D = window.NS3D_LIST; const $ = (s) => document.querySelector(s); const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KEY = 'ns3d-access-v1', CLASSIC_ACC = 'ns-access-v1'; // le registre du jeu d'origine est seulement lu : son code maître vaut ici aussi
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
  const read = () => { const m = get(KEY); if (get(CLASSIC_ACC).all) m.all = 1; return m; };
  const write = (m) => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* stockage plein */ } };
  const unlocked = (n) => { const m = read(); return !!(m.all || m[n]); };
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  async function check(code) {
    const A = D.access; const n = norm(code); if (n.length < 4) return null; const te = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', te.encode(n), 'PBKDF2', false, ['deriveBits']); const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: te.encode(A.salt), iterations: A.iter, hash: 'SHA-256' }, key, 256);
    const h = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join(''); if (h === A.master) return 'all'; return Object.keys(A.episodes).find((k) => A.episodes[k] === h) || null;
  }
  const saved = (e) => { const g = get(e.storage + '-game-v1'); return !!(g && g.gid && (g.log || []).length); };
  const E = D.episodes; let cur = Math.max(0, E.findIndex((e) => saved(e))); if (cur < 0) cur = 0; let world = null; const S = window.NS3D && window.NS3D.stage; let ok = false;
  const toast = (t) => { const b = $('#toast'); b.textContent = t; b.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => b.classList.remove('on'), 3200); };

  // « Comment jouer » : l'encadré montré juste après le code, et derrière le bouton « ? ». Ses textes sont dans 3d/app.json, communs aux épisodes.
  const H = D.howto; const howto = () => `<section class="howto" aria-label="Comment jouer"><h2>Comment jouer</h2><ol>${H.steps.map(([t, d], i) => `<li><b>${t}</b> ${i || ok ? d : H.flat}</li>`).join('')}</ol><p class="ht-ex"><b>Exemple :</b> ${H.example}</p></section>`;
  let neuf = false; // vrai entre la saisie d'un code et le prochain chargement de la page : un joueur qui revient n'a que le bouton « ? »
  $('#helpBtn').onclick = () => { const d = $('#dlg'); d.innerHTML = `<div class="row" style="justify-content:flex-end"><button class="btn ghost" data-close aria-label="Fermer">✕ Fermer</button></div>${howto()}<button class="btn primary block" id="helpOk" data-close>J’ai compris</button>`; d.querySelectorAll('[data-close]').forEach((b) => { b.onclick = () => d.close(); }); d.showModal(); d.querySelector('[data-close]').focus(); };

  function render(focus) {
    const e = E[cur]; const o = unlocked(e.num); const many = E.length > 1; const first = neuf && o && !saved(e); document.body.classList.toggle('neuf3', first); // code tout juste entré : l'encadré et « Commencer » d'abord
    const puces = many ? `<nav class="puces3" aria-label="Enquêtes">${E.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === cur}" aria-label="${esc(x.title)}, ${unlocked(x.num) ? 'débloquée' : 'verrouillée'}">${unlocked(x.num) ? '🔓' : '🔒'}</button>`).join('')}</nav>` : '';
    $('#liste').innerHTML = `
      ${first ? '' : puces}
      <article class="ep3${first ? ' first' : ''}" data-ep="${esc(e.num)}" data-lock="${o ? 'open' : 'closed'}">
        <h1><span class="cad3" role="img" aria-label="${o ? 'débloquée' : 'verrouillée'}">${o ? '🔓' : '🔒'}</span> ${esc(e.title)}</h1><p class="mut">${esc(e.subtitle)}</p>
        ${first ? `${howto()}<a class="btn primary block start" id="commencer" href="${esc(e.href)}#/debut">Commencer l’enquête</a><p class="small mut solo">En solo, sur ce téléphone. Chrono en temps réel, avec pause possible.</p>` : `<p class="infos3">${[e.players, e.duration, e.age].filter(Boolean).map((x) => `<span class="pill">${esc(x)}</span>`).join(' ')}</p>
        ${e.pitch ? `<p>${esc(e.pitch)}</p>` : ''}`}
        ${o ? `<a class="btn ${first ? '' : 'primary '}block" id="ouvrir" href="${esc(e.href)}">${saved(e) ? 'Reprendre l’enquête' : first ? 'Jouer à plusieurs, règles du jeu' : 'Ouvrir l’enquête'}</a>` : `<form id="accf" class="stack" autocomplete="off"><label for="acc">Code d’accès de cette enquête (par exemple MOT-1234)</label><input id="acc" name="acc" type="text" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-describedby="accmsg"><button class="btn primary block" type="submit">Débloquer</button></form>`}
        <p id="accmsg" role="status" aria-live="polite"></p>
        <a class="btn block" id="rejoindre" href="${esc(e.href)}#/joinscan">Rejoindre la partie d’un coéquipier</a>
      </article>
      ${first && many ? `<h2>Les autres enquêtes</h2>${puces}` : ''}
      <p class="small mut">Le code maître ouvre toutes les enquêtes. Chaque enquête garde sa propre partie sur ce téléphone.</p>
      <p class="small"><a href="../">La Neuvième Source : les enquêtes à dossier imprimé →</a></p>
      <p class="small mut">Version ${esc(D.release)} (${esc(D.version.slice(0, 7))})</p>`;
    $('#liste').querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => pick(+b.dataset.i); });
    const f = $('#accf'); if (f) f.onsubmit = async (ev) => {
      ev.preventDefault(); const v = $('#acc').value; const msg = $('#accmsg'); if (!norm(v)) { msg.textContent = 'Tape le code d’accès.'; return; }
      const b = f.querySelector('button'); b.disabled = true; msg.textContent = 'Vérification…'; let r = null; try { r = await check(v); } catch { r = null; } b.disabled = false;
      if (!r) { msg.textContent = 'Ce code ne marche pas. Vérifie les lettres et les chiffres, puis réessaie.'; $('#acc').select(); return; }
      const m = get(KEY); if (r === 'all') m.all = 1; else m[r] = 1; write(m); const i = r === 'all' ? cur : E.findIndex((x) => x.num === r); toast(r === 'all' ? 'Code maître : toutes les enquêtes sont débloquées.' : 'Enquête débloquée sur ce téléphone.'); if (i !== cur) cur = i; neuf = true; render(true); scrollTo(0, 0); swing(cur);
    };
    if (focus) { const a = $('#commencer') || $('#ouvrir'); if (a) a.focus({ preventScroll: true }); }
    layout(); // la place laissée à la boule à neige change avec l'encadré
  }
  // Le cadenas s'ouvre et la neige se soulève.
  function swing(i) { if (!world) return; aim(500); world.shake(i); if (S.still) return world.open(i, 1); S.tween(900, (k) => { world.open(i, k); S.invalidate(true); }); }
  function aim(ms) { if (!world) return; const x = (cur - (E.length - 1) / 2) * world.gap; S.view({ ...world.view, target: [x + 0.02, 0.165, 0.08] }, ms); }
  function pick(i) { cur = Math.min(E.length - 1, Math.max(0, i)); render(); aim(500); }
  function layout() { if (!ok) return; const r = $('#scene3').getBoundingClientRect(); const top = document.querySelector('.topbar').offsetHeight; S.setInset({ top, bottom: Math.max(0, innerHeight - Math.max(top + 120, r.bottom + scrollY)), right: innerWidth >= 900 ? Math.max(0, innerWidth - r.right) : 0, left: 0 }); }

  render();
  try { ok = !!(S && window.NS3D.supported() && S.mount($('#stage3'), $('#hot3'))); } catch { ok = false; }
  document.body.classList.toggle('no3d', !ok);
  if (ok) {
    S.still = matchMedia('(prefers-reduced-motion: reduce)').matches; layout(); world = S.open('choix', () => window.NS3D.shelf(E)); E.forEach((e, i) => world.open(i, unlocked(e.num) ? 1 : 0)); aim(0);
    S.onPick = (id) => { if (!id) return true; const i = +String(id).slice(2); if (i !== cur) pick(i); else { world.shake(i); S.touched = performance.now(); const t = $('#acc') || $('#commencer') || $('#ouvrir'); if (t) t.focus({ preventScroll: false }); } return true; };
    addEventListener('resize', layout); if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  }
  window.NS3D_CHOIX = { unlocked, check, get cur() { return cur; }, pick };

  // Mises à jour et jeu hors ligne : comme les épisodes. Une version neuve se charge si personne n'est en train d'écrire.
  const typing = () => !!(document.activeElement && document.activeElement.tagName === 'INPUT') || !!($('#acc') && $('#acc').value);
  async function fresh() { if (location.protocol === 'file:') return; try { const r = await fetch('version.json?v=' + Date.now(), { cache: 'no-store' }); const v = await r.json(); if (!v.version || v.offline || v.version === D.version || sessionStorage.getItem('ns3d-upd-' + v.version)) return; if (typing()) return; sessionStorage.setItem('ns3d-upd-' + v.version, '1'); const g = await navigator.serviceWorker?.getRegistration(); if (g) await g.update(); location.reload(); } catch { /* hors ligne */ } }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  setTimeout(fresh, 1500); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { fresh(); if (!typing()) render(); } }); addEventListener('pageshow', (e) => { if (e.persisted) render(); });
  // Le service worker du jeu d'origine range parfois sous son adresse la dernière page ouverte : si c'est celle-ci, on lui rend la sienne.
  async function repair() {
    if (!window.caches || !/\/3d\//.test(location.pathname)) return;
    try { const root = location.origin + location.pathname.slice(0, location.pathname.indexOf('/3d/') + 1); for (const k of await caches.keys()) { if (!k.startsWith('neuvieme-source-')) continue; const c = await caches.open(k); const r = await c.match(root); if (!r || !(await r.clone().text()).includes('name="ns3d"')) continue; const good = await c.match(root + 'index.html'); if (good && !(await good.clone().text()).includes('name="ns3d"')) await c.put(root, good); else await c.delete(root); } } catch { /* cache indisponible */ }
  }
  [0, 2000, 10000].forEach((t) => setTimeout(repair, t));
})();

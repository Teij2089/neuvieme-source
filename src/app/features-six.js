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

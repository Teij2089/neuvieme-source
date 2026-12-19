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
      <h2>Comparer les deux morts</h2><div class="scrollx"><table class="grid second"><thead><tr><th scope="col"></th><th scope="col">${esc(S.a)}</th><th scope="col">${esc(S.b)}</th></tr></thead><tbody>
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

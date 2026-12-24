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

/* La Neuvième Source — liaison directe entre téléphones (WebRTC, sans serveur).
   L'appairage se fait par QR code : l'hôte affiche une invitation, l'invité affiche une réponse.
   Seuls les paramètres indispensables de la négociation sont transmis, compressés. */
(() => {
  'use strict';
  const ICE = [{ urls: 'stun:stun.l.google.com:19302' }];
  const GATHER_MS = 2500;

  const b64u = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));

  async function pipe(bytes, Stream) {
    const s = new Blob([bytes]).stream().pipeThrough(new Stream('deflate-raw'));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function pack(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'function') { try { return 'z' + b64u(await pipe(raw, CompressionStream)); } catch { /* repli */ } }
    return 'j' + b64u(raw);
  }
  async function unpack(s) {
    const kind = s[0]; let bytes = unb64u(s.slice(1));
    if (kind === 'z') bytes = await pipe(bytes, DecompressionStream);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  // Réduit une description de session aux seuls éléments variables.
  function shrink(sdp) {
    const get = (re) => { const m = sdp.match(re); return m ? m[1].trim() : ''; };
    const cands = [...sdp.matchAll(/^a=candidate:(.+)$/gm)].map((m) => m[1].trim())
      .filter((c) => / udp /i.test(c) && !/ tcp /i.test(c));
    const pick = []; const seen = new Set();
    for (const c of cands) { const typ = (c.match(/ typ (\w+)/) || [])[1]; const ip = c.split(' ')[4]; const key = typ + ip; if (seen.has(key)) continue; seen.add(key); pick.push(c); if (pick.length >= 6) break; }
    return { u: get(/^a=ice-ufrag:(.+)$/m), p: get(/^a=ice-pwd:(.+)$/m), f: get(/^a=fingerprint:sha-256 (.+)$/m).replace(/:/g, ''), s: get(/^a=setup:(.+)$/m), c: pick };
  }
  function expand(m, type) {
    const fp = m.f.match(/../g).join(':');
    const lines = ['v=0', `o=- ${Date.now()} 2 IN IP4 127.0.0.1`, 's=-', 't=0 0', 'a=group:BUNDLE 0', 'a=msid-semantic: WMS',
      'm=application 9 UDP/DTLS/SCTP webrtc-datachannel', 'c=IN IP4 0.0.0.0',
      `a=ice-ufrag:${m.u}`, `a=ice-pwd:${m.p}`, 'a=ice-options:trickle', `a=fingerprint:sha-256 ${fp}`, `a=setup:${m.s}`,
      'a=mid:0', 'a=sctp-port:5000', 'a=max-message-size:262144', ...m.c.map((c) => `a=candidate:${c}`), 'a=end-of-candidates'];
    return { type, sdp: lines.join('\r\n') + '\r\n' };
  }
  function gathered(pc) {
    return new Promise((res) => {
      if (pc.iceGatheringState === 'complete') return res();
      const t = setTimeout(res, GATHER_MS);
      pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); res(); } });
    });
  }
  function makePc() {
    const pc = new RTCPeerConnection({ iceServers: ICE });
    // Canal négocié à l'avance : aucun message supplémentaire n'est nécessaire.
    const dc = pc.createDataChannel('ns', { negotiated: true, id: 0, ordered: true });
    return { pc, dc };
  }


  // ---------- Point de rendez-vous pour la reconnexion automatique ----------
  // Quand toutes les liaisons directes sont coupées (veille, changement de réseau), les téléphones se retrouvent
  // par un relais public MQTT sur WebSocket. Seule la négociation de liaison y transite, chiffrée (AES-GCM) avec une
  // clé tirée de l'identifiant secret de la partie : le relais ne voit ni la partie, ni les pièces, ni les joueurs.
  const te = new TextEncoder(); const td = new TextDecoder();
  const mqStr = (s) => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const mqLen = (n) => { const out = []; do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; out.push(d); } while (n > 0); return out; };
  const mqPkt = (type, body) => new Uint8Array([type, ...mqLen(body.length), ...body]);
  async function rdvKey(gid) {
    const raw = await crypto.subtle.digest('SHA-256', te.encode('ns-rdv-key|' + gid));
    const topic = [...new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode('ns-rdv-topic|' + gid)))].slice(0, 16).map((b) => b.toString(16).padStart(2, '0')).join('');
    return { key: await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']), topic: 'nsrdv/' + topic };
  }
  function rendezvous(urls, gid, onMsg, onState) {
    const socks = []; let closed = false; let K = null;
    const state = () => onState && onState(socks.some((x) => x.ready));
    const ready = rdvKey(gid).then((k) => { K = k; });
    function open(url, attempt = 0) {
      if (closed) return;
      const x = { url, ws: null, ready: false, buf: new Uint8Array(0), ping: null };
      socks.push(x);
      const retry = () => { if (closed) return; const i = socks.indexOf(x); if (i >= 0) socks.splice(i, 1); clearInterval(x.ping); state(); setTimeout(() => open(url, attempt + 1), Math.min(30000, 1500 * 2 ** attempt)); };
      let ws; try { ws = new WebSocket(url, ['mqtt']); } catch { return retry(); }
      x.ws = ws; ws.binaryType = 'arraybuffer';
      ws.onopen = async () => {
        await ready;
        const cid = 'ns' + Math.random().toString(36).slice(2, 12);
        ws.send(mqPkt(0x10, [...mqStr('MQTT'), 4, 0x02, 0, 60, ...mqStr(cid)]));
        ws.send(mqPkt(0x82, [0, 1, ...mqStr(K.topic), 0]));
        x.ping = setInterval(() => { try { ws.send(new Uint8Array([0xc0, 0])); } catch { /* */ } }, 25000);
      };
      ws.onmessage = (e) => {
        const add = new Uint8Array(e.data); const b = new Uint8Array(x.buf.length + add.length); b.set(x.buf); b.set(add, x.buf.length); x.buf = b;
        for (;;) {
          if (x.buf.length < 2) break;
          let mul = 1, len = 0, i = 1, d;
          do { if (i >= x.buf.length) return; d = x.buf[i++]; len += (d & 127) * mul; mul *= 128; } while (d & 128);
          if (x.buf.length < i + len) break;
          const h0 = x.buf[0]; const type = h0 >> 4; const body = x.buf.slice(i, i + len); x.buf = x.buf.slice(i + len);
          if (type === 9) { x.ready = true; attempt = 0; state(); }
          if (type === 3) {
            const tl = (body[0] << 8) | body[1]; let off = 2 + tl; if ((h0 >> 1) & 3) off += 2;
            const payload = body.slice(off);
            decryptMsg(payload).then((m) => { if (m) onMsg(m); });
          }
        }
      };
      ws.onclose = retry; ws.onerror = () => { try { ws.close(); } catch { /* */ } };
    }
    async function decryptMsg(bytes) {
      try { await ready; const iv = bytes.slice(0, 12); const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, K.key, bytes.slice(12)); return JSON.parse(td.decode(pt)); } catch { return null; }
    }
    urls.forEach((u) => open(u));
    return {
      async publish(obj) {
        await ready;
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, K.key, te.encode(JSON.stringify(obj))));
        const pkt = mqPkt(0x30, [...mqStr(K.topic), ...iv, ...ct]);
        let sent = 0; for (const x of socks) if (x.ready) { try { x.ws.send(pkt); sent++; } catch { /* */ } }
        return sent;
      },
      ready() { return socks.some((x) => x.ready); },
      close() { closed = true; for (const x of socks) { clearInterval(x.ping); try { x.ws.close(); } catch { /* */ } } socks.length = 0; }
    };
  }

  const NSNet = {
    rendezvous,
    supported: typeof RTCPeerConnection === 'function',
    // Hôte : crée une invitation. Renvoie { pc, dc, code }.
    async invite(gid, inviteId, meta) {
      const { pc, dc } = makePc();
      await pc.setLocalDescription(await pc.createOffer());
      await gathered(pc);
      const code = 'NS1.' + await pack({ g: gid, i: inviteId, m: meta, d: shrink(pc.localDescription.sdp) });
      return { pc, dc, code };
    },
    async readInvite(code) {
      code = String(code).trim();
      const k = code.indexOf('NS1.'); if (k < 0) throw new Error('Ce code n’est pas une invitation.');
      return unpack(code.slice(k + 4).split(/[\s&#?]/)[0]);
    },
    // Invité : accepte l'invitation, renvoie { pc, dc, code } (code = réponse à montrer à l'hôte).
    async answer(inv, me) {
      const { pc, dc } = makePc();
      await pc.setRemoteDescription(expand(inv.d, 'offer'));
      await pc.setLocalDescription(await pc.createAnswer());
      await gathered(pc);
      const code = 'NA1.' + await pack({ i: inv.i, m: me, d: shrink(pc.localDescription.sdp) });
      return { pc, dc, code };
    },
    async readAnswer(code) {
      code = String(code).trim();
      const k = code.indexOf('NA1.'); if (k < 0) throw new Error('Ce code n’est pas une réponse d’enquêteur.');
      return unpack(code.slice(k + 4).split(/\s/)[0]);
    },
    async complete(pc, ans) { await pc.setRemoteDescription(expand(ans.d, 'answer')); }
  };
  window.NSNet = NSNet;
})();

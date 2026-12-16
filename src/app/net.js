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

  const NSNet = {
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

/* =========================================================
   SERAYLAND FINAL — FatihLand-Identical 4-Digit Room P2P Network
   Auto-Leader / Auto-Peer (Hostless), Automatic Host Migration,
   Mobile Wake-Up Reconnect, 9.5s Heartbeat & Screen Share
   ========================================================= */
window.SERAY_NET = (() => {
  const PREFIX = 'serayland-r4-';
  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun3.l.google.com:19302' },
    { urls: 'stun:stun4.l.google.com:19302' },
  ];

  let mode = 'offline'; // 'leader' | 'peer' | 'offline'
  let peer = null;
  let conn = null;
  let mediaCall = null;
  let localStream = null;
  let roomCode = '';
  let connected = false;
  let pingMs = 0;
  let lastRecvAt = 0;
  let pingTimer = null;
  let connectTimeout = null;
  let reconnectTimer = null;
  let reconnectAttempts = 0;
  let manualClose = false;
  let entered = false;

  let callbacks = {
    onStatus: null,
    onStateSync: null,
    onRemotePos: null,
    onAction: null,
    onChat: null,
    onEmote: null,
    onFireworks: null,
    onPeerJoined: null,
    onPeerLeft: null,
    onRemoteStream: null,
    onScreenShareEnded: null,
    onData: null,
  };

  function setCallbacks(cbs) { callbacks = { ...callbacks, ...cbs }; }
  function parseRoomCode(raw) {
    let s = String(raw || '').trim();
    const m = s.match(/[?&]room=([A-Za-z0-9-]+)/i);
    if (m) s = m[1];
    const d = s.replace(/\D/g, '');
    return d.length >= 4 ? d.slice(-4) : '';
  }
  function generateRoomCode() { return String(Math.floor(1000 + Math.random() * 9000)); }

  function getPeerOptions() {
    return { debug: 0, config: { iceServers: ICE_SERVERS, iceCandidatePoolSize: 4 } };
  }

  function clearTimers() {
    if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
  }

  function stopScreenShare(notifyPeer = true) {
    if (localStream) {
      localStream.getTracks().forEach(t => t.stop());
      localStream = null;
    }
    try { mediaCall?.close(); } catch {}
    mediaCall = null;
    if (notifyPeer && conn && conn.open) send({ t: 'screen_stop' });
  }

  function cleanup() {
    manualClose = true;
    clearTimers();
    stopScreenShare(false);
    connected = false;
    reconnectAttempts = 0;
    try { conn?.close(); } catch {}
    try { peer?.destroy(); } catch {}
    conn = null; peer = null; mode = 'offline';
  }

  function send(msg) {
    if (!conn || !conn.open) return false;
    try { conn.send(msg); return true; } catch { return false; }
  }

  function attachPeerMediaListener(p) {
    p.on('call', (call) => {
      call.answer();
      mediaCall = call;
      call.on('stream', (remoteStream) => callbacks.onRemoteStream?.(remoteStream));
      call.on('close', () => callbacks.onScreenShareEnded?.());
    });
  }

  function schedulePeerFailover() {
    if (manualClose || mode !== 'peer' || !roomCode || connected) return;
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    reconnectAttempts++;

    if (reconnectAttempts <= 1) {
      reconnectTimer = setTimeout(() => {
        if (manualClose || connected || mode !== 'peer' || !roomCode) return;
        try {
          if (peer && !peer.destroyed) {
            if (peer.disconnected) peer.reconnect();
            if (conn) { try { conn.close(); } catch {} conn = null; }
            const c = peer.connect(PREFIX + roomCode, { reliable: true, serialization: 'json' });
            wireConnection(c);
            reconnectTimer = setTimeout(() => {
              if (!manualClose && !connected && mode === 'peer') tryClaimLeader(null, true);
            }, 2600);
          } else {
            tryClaimLeader(null, true);
          }
        } catch {
          tryClaimLeader(null, true);
        }
      }, 1500);
    } else {
      tryClaimLeader(null, true);
    }
  }

  function wireConnection(c, onOpenOnce = null) {
    conn = c;
    c.on('open', () => {
      if (c !== conn) return;
      if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
      if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
      reconnectAttempts = 0;
      connected = true;
      lastRecvAt = performance.now();
      if (pingTimer) clearInterval(pingTimer);
      send({ t: 'ping', ts: performance.now() });
      pingTimer = setInterval(() => {
        if (!connected || !conn || !conn.open) return;
        if (lastRecvAt && performance.now() - lastRecvAt > 9500) {
          const dead = conn;
          connected = false;
          conn = null;
          clearInterval(pingTimer); pingTimer = null;
          try { dead.close(); } catch {}
          callbacks.onPeerLeft?.();
          callbacks.onStatus?.({ mode, connected: false, code: roomCode, pingMs: 0 });
          if (mode === 'peer') schedulePeerFailover();
          return;
        }
        send({ t: 'ping', ts: performance.now() });
      }, 2500);
      if (onOpenOnce) onOpenOnce();
      callbacks.onStatus?.({ mode, connected: true, code: roomCode, pingMs });
      callbacks.onPeerJoined?.();
      if (localStream && peer && c.peer) {
        try { mediaCall = peer.call(c.peer, localStream); } catch {}
      }
    });

    c.on('data', (msg) => {
      if (c !== conn || !msg || typeof msg !== 'object') return;
      lastRecvAt = performance.now();
      if (msg.t === 'ping') { send({ t: 'pong', ts: msg.ts }); return; }
      if (msg.t === 'pong') {
        const rtt = Math.max(1, Math.round((performance.now() - (msg.ts || performance.now())) / 2));
        pingMs = pingMs ? Math.round(pingMs * 0.6 + rtt * 0.4) : rtt;
        callbacks.onStatus?.({ mode, connected: true, code: roomCode, pingMs });
        return;
      }
      if (msg.t === 'state') callbacks.onStateSync?.(msg.data);
      else if (msg.t === 'pos') callbacks.onRemotePos?.(msg);
      else if (msg.t === 'action') callbacks.onAction?.(msg);
      else if (msg.t === 'chat') callbacks.onChat?.(msg);
      else if (msg.t === 'emote') callbacks.onEmote?.(msg);
      else if (msg.t === 'fireworks') callbacks.onFireworks?.(msg);
      else if (msg.t === 'screen_stop') callbacks.onScreenShareEnded?.();
      callbacks.onData?.(msg);
    });

    c.on('close', () => {
      if (c !== conn) return;
      connected = false;
      conn = null;
      if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
      callbacks.onPeerLeft?.();
      callbacks.onStatus?.({ mode, connected: false, code: roomCode, pingMs: 0 });
      if (mode === 'peer') schedulePeerFailover();
    });

    c.on('error', () => {
      if (c !== conn) return;
      connected = false;
      callbacks.onStatus?.({ mode, connected: false, code: roomCode, pingMs: 0 });
      if (mode === 'peer') schedulePeerFailover();
    });
  }

  function tryClaimLeader(onReady, isFailover = false) {
    clearTimers();
    if (peer) { try { peer.destroy(); } catch {} peer = null; }
    conn = null;
    connected = false;
    mode = 'leader';
    let settled = false;

    if (typeof Peer === 'undefined') {
      entered = true;
      if (!isFailover) onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
      return;
    }

    peer = new Peer(PREFIX + roomCode, getPeerOptions());
    attachPeerMediaListener(peer);

    connectTimeout = setTimeout(() => {
      if (!settled && !entered) {
        settled = true; entered = true;
        onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
      }
    }, 5500);

    peer.on('open', () => {
      if (settled) return;
      settled = true;
      if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
      mode = 'leader';
      entered = true;
      callbacks.onStatus?.({ mode: 'leader', connected, code: roomCode, pingMs });
      if (!isFailover) onReady?.({ mode: 'leader', code: roomCode, connected: false });
    });

    peer.on('connection', (incoming) => {
      if (conn && conn !== incoming) {
        const old = conn; conn = null; connected = false;
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        try { old.close(); } catch {}
      }
      wireConnection(incoming);
    });

    peer.on('disconnected', () => {
      if (peer && !peer.destroyed && !manualClose) { try { peer.reconnect(); } catch {} }
    });

    peer.on('error', (err) => {
      if (err?.type === 'unavailable-id' && !settled) {
        settled = true;
        if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
        try { peer.destroy(); } catch {}
        peer = null;
        connectAsPeer(onReady, isFailover);
        return;
      }
      if (!settled) {
        settled = true;
        if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
        entered = true;
        if (!isFailover) onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
      }
    });
  }

  function connectAsPeer(onReady, isFailover = false) {
    if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
    mode = 'peer';
    let settled = false;

    peer = new Peer(undefined, getPeerOptions());
    attachPeerMediaListener(peer);

    connectTimeout = setTimeout(() => {
      if (!settled && !connected) {
        settled = true;
        tryClaimLeader(onReady, isFailover);
      }
    }, 5500);

    peer.on('open', () => {
      if (settled) return;
      const c = peer.connect(PREFIX + roomCode, { reliable: true, serialization: 'json' });
      wireConnection(c, () => {
        if (!settled) {
          settled = true;
          if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
          entered = true;
          onReady?.({ mode: 'peer', code: roomCode, connected: true });
        }
      });
    });

    peer.on('disconnected', () => {
      if (peer && !peer.destroyed && !manualClose) { try { peer.reconnect(); } catch {} }
    });

    peer.on('error', (err) => {
      if (!settled) {
        settled = true;
        if (connectTimeout) { clearTimeout(connectTimeout); connectTimeout = null; }
        if (err?.type === 'peer-unavailable') {
          tryClaimLeader(onReady, isFailover);
        } else {
          entered = true; mode = 'leader';
          onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
        }
      }
    });
  }

  let lifecycleBound = false;
  function bindLifecycle() {
    if (lifecycleBound) return;
    lifecycleBound = true;
    const recover = () => {
      if (manualClose || !roomCode) return;
      if (peer && !peer.destroyed && peer.disconnected) { try { peer.reconnect(); } catch {} }
      if (!connected && mode === 'peer') schedulePeerFailover();
      else if (!peer) tryClaimLeader(null, true);
    };
    window.addEventListener('online', recover);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') recover();
    });
  }

  async function startScreenShare() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      throw new Error('Tarayıcınız ekran paylaşımını desteklemiyor (Chrome/Edge önerilir).');
    }
    stopScreenShare(false);
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { cursor: 'always', frameRate: { ideal: 30, max: 60 } },
      audio: true,
    });
    localStream = stream;
    stream.getVideoTracks()[0].onended = () => {
      stopScreenShare(true);
      callbacks.onScreenShareEnded?.();
    };
    if (peer && conn && conn.open && conn.peer) {
      mediaCall = peer.call(conn.peer, stream);
    }
    return stream;
  }

  function enterRoom(codeInput, onReady) {
    if (typeof onReady !== 'function') onReady = null;
    cleanup();
    manualClose = false;
    entered = false;
    roomCode = parseRoomCode(codeInput);
    if (!roomCode) return false;
    bindLifecycle();

    if (typeof Peer === 'undefined') {
      mode = 'leader';
      entered = true;
      onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
      return true;
    }

    tryClaimLeader(onReady, false);
    return true;
  }

  return {
    setCallbacks, parseRoomCode, generateRoomCode, enterRoom, cleanup, send,
    startScreenShare, stopScreenShare,
    isConnected: () => connected, getMode: () => mode, getRoomCode: () => roomCode,
  };
})();

/* =========================================================
   SERAYLAND v3.0 — 4 Haneli Oda Kodlu P2P Multiplayer
   Veri Senkronizasyonu + WebRTC Canlı Ekran Paylaşımı (Sesli)
   ========================================================= */
window.SERAY_NET = (() => {
  const PREFIX = 'serayland-v3-';
  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
  ];

  let mode = 'offline';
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
  };

  function setCallbacks(cbs) { callbacks = { ...callbacks, ...cbs }; }
  function parseRoomCode(raw) {
    const d = String(raw || '').replace(/\D/g, '');
    return d.length >= 4 ? d.slice(-4) : '';
  }
  function generateRoomCode() { return String(Math.floor(1000 + Math.random() * 9000)); }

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
    if (notifyPeer && conn && conn.open) {
      send({ t: 'screen_stop' });
    }
  }

  function cleanup() {
    manualClose = true;
    clearTimers();
    stopScreenShare(false);
    connected = false;
    try { conn?.close(); } catch {}
    try { peer?.destroy(); } catch {}
    conn = null; peer = null; mode = 'offline';
  }

  function send(msg) {
    if (!conn || !conn.open) return false;
    try { conn.send(msg); return true; } catch { return false; }
  }

  function startPing() {
    if (pingTimer) clearInterval(pingTimer);
    lastRecvAt = Date.now();
    pingTimer = setInterval(() => {
      if (!conn || !conn.open) return;
      if (lastRecvAt && Date.now() - lastRecvAt > 12000) {
        const dead = conn;
        connected = false;
        conn = null;
        clearInterval(pingTimer); pingTimer = null;
        try { dead.close(); } catch {}
        callbacks.onPeerLeft?.();
        callbacks.onStatus?.({ mode, connected: false, code: roomCode, pingMs: 0 });
        if (!manualClose && roomCode) {
          reconnectTimer = setTimeout(() => { if (!manualClose && !connected && roomCode) enterRoom(roomCode, null, true); }, 1500);
        }
        return;
      }
      send({ t: 'ping', ts: Date.now() });
    }, 3000);
  }

  function attachPeerMediaListener(p) {
    p.on('call', (call) => {
      call.answer(); // receive-only answer for partner's shared screen!
      mediaCall = call;
      call.on('stream', (remoteStream) => {
        callbacks.onRemoteStream?.(remoteStream);
      });
      call.on('close', () => {
        callbacks.onScreenShareEnded?.();
      });
    });
  }

  function wireConnection(c) {
    conn = c;
    c.on('open', () => {
      connected = true;
      startPing();
      callbacks.onStatus?.({ mode, connected: true, code: roomCode, pingMs });
      callbacks.onPeerJoined?.();
      // If we are already sharing screen when partner joins, push stream to them!
      if (localStream && peer && c.peer) {
        try {
          mediaCall = peer.call(c.peer, localStream);
        } catch {}
      }
    });

    c.on('data', (msg) => {
      if (c !== conn || !msg || typeof msg !== 'object') return;
      lastRecvAt = Date.now();
      if (msg.t === 'ping') { send({ t: 'pong', ts: msg.ts }); return; }
      if (msg.t === 'pong') {
        pingMs = Math.max(1, Date.now() - (msg.ts || Date.now()));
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
      if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
      callbacks.onPeerLeft?.();
      callbacks.onStatus?.({ mode, connected: false, code: roomCode, pingMs: 0 });
      if (!manualClose && roomCode) {
        reconnectTimer = setTimeout(() => { if (!manualClose && !connected && roomCode) enterRoom(roomCode, null, true); }, 2000);
      }
    });

    c.on('error', () => {
      if (c !== conn) return;
      connected = false;
      callbacks.onStatus?.({ mode, connected: false, code: roomCode, pingMs: 0 });
    });
  }

  let onlineBound = false;
  function bindOnlineRecovery() {
    if (onlineBound) return;
    onlineBound = true;
    window.addEventListener('online', () => {
      if (manualClose || !roomCode) return;
      if (peer && !peer.destroyed && peer.disconnected) {
        try { peer.reconnect(); } catch {}
      } else if (!connected) {
        enterRoom(roomCode, null, true);
      }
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

  function joinAsPeer(onReady) {
    try { peer?.destroy(); } catch {}
    mode = 'peer';
    peer = new Peer(undefined, { debug: 0, config: { iceServers: ICE_SERVERS, iceCandidatePoolSize: 4 } });
    attachPeerMediaListener(peer);

    peer.on('open', () => {
      const c = peer.connect(PREFIX + roomCode, { reliable: true });
      wireConnection(c);
      if (!entered) { entered = true; clearTimeout(connectTimeout); onReady?.({ mode: 'peer', code: roomCode, connected: false }); }
    });
    peer.on('disconnected', () => {
      if (peer && !peer.destroyed && !manualClose) { try { peer.reconnect(); } catch {} }
    });
    peer.on('error', (err) => {
      if (err && err.type === 'peer-unavailable' && !manualClose && roomCode) {
        reconnectTimer = setTimeout(() => { if (!manualClose && !connected) enterRoom(roomCode, onReady, true); }, 1200);
        return;
      }
      if (!entered) { entered = true; mode = 'offline'; onReady?.({ mode: 'offline', code: roomCode, connected: false }); }
    });
  }

  function enterRoom(codeInput, onReady, isReconnect = false) {
    if (typeof onReady !== 'function') onReady = null;
    if (!isReconnect) cleanup();
    else {
      clearTimers();
      connected = false;
      try { conn?.close(); } catch {}
      try { peer?.destroy(); } catch {}
      conn = null; peer = null;
    }
    manualClose = false;
    entered = isReconnect;
    roomCode = parseRoomCode(codeInput);
    if (!roomCode) return false;
    bindOnlineRecovery();

    if (typeof Peer === 'undefined') {
      mode = 'offline';
      onReady?.({ mode: 'offline', code: roomCode, connected: false });
      return true;
    }

    mode = 'leader';
    peer = new Peer(PREFIX + roomCode, { debug: 0, config: { iceServers: ICE_SERVERS, iceCandidatePoolSize: 4 } });
    attachPeerMediaListener(peer);

    connectTimeout = setTimeout(() => {
      if (!entered) { entered = true; onReady?.({ mode: 'leader', code: roomCode, connected: false }); }
    }, 3500);

    peer.on('open', () => {
      clearTimeout(connectTimeout);
      if (!entered) { entered = true; onReady?.({ mode: 'leader', code: roomCode, connected: false }); }
      callbacks.onStatus?.({ mode: 'leader', connected, code: roomCode, pingMs });
    });

    peer.on('disconnected', () => {
      if (peer && !peer.destroyed && !manualClose) { try { peer.reconnect(); } catch {} }
    });

    peer.on('connection', (c) => {
      if (conn && conn !== c && conn.open) { try { conn.close(); } catch {} }
      wireConnection(c);
    });

    peer.on('error', (err) => {
      if (err && err.type === 'unavailable-id') { clearTimeout(connectTimeout); joinAsPeer(onReady); }
      else if (!entered) { entered = true; clearTimeout(connectTimeout); mode = 'offline'; onReady?.({ mode: 'offline', code: roomCode, connected: false }); }
    });
    return true;
  }

  return {
    setCallbacks, parseRoomCode, generateRoomCode, enterRoom, cleanup, send,
    startScreenShare, stopScreenShare,
    isConnected: () => connected, getMode: () => mode, getRoomCode: () => roomCode,
  };
})();

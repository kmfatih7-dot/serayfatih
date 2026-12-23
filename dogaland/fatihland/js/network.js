/* =========================================================
   DOGALAND v4.0 — Permanent 4-Digit Room Code P2P Network
   Auto-Host / Auto-Join (Hostless), Automatic Host Migration,
   Mobile Wake-Up Reconnect & Low-Latency Backpressure Guard
   ========================================================= */
window.DOGALAND_NET = (() => {
  const PREFIX = 'dogaland-r4-';
  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun3.l.google.com:19302' },
    { urls: 'stun:stun4.l.google.com:19302' },
  ];

  // mode: 'leader' (authoritative room owner) | 'peer' (connected client) | 'offline'
  let mode = 'offline';
  let peer = null;
  let conn = null;
  let roomCode = '';
  let connected = false;
  let pingMs = 0;
  let pingInterval = null;
  let connectTimeout = null;
  let lastPosSig = '';
  let lastPosSentAt = 0;
  let lastRecvAt = 0;
  let reconnectTimer = null;
  let reconnectAttempts = 0;
  let manualCleanup = false;
  let enteredGame = false;

  let callbacks = {
    onConnected: null,
    onDisconnected: null,
    onBecameLeader: null,
    onStateSync: null,
    onRemotePos: null,
    onPeerAction: null,
    onEmote: null,
    onFx: null,
    onMusicSync: null,
    onActivity: null,
    onPing: null,
    onError: null,
  };

  function setCallbacks(cbs) {
    callbacks = { ...callbacks, ...cbs };
  }

  function generateRoomCode() {
    return String(Math.floor(1000 + Math.random() * 9000));
  }

  function parseRoomCode(raw) {
    let s = (raw || '').trim();
    const match = s.match(/[?&]room=([A-Za-z0-9-]+)/i);
    if (match) s = match[1];
    const digits = s.replace(/\D/g, '');
    if (digits.length === 4) return digits;
    if (digits.length > 4) return digits.slice(-4);
    return '';
  }

  function getPeerOptions() {
    const params = new URLSearchParams(window.location.search);
    const opts = {
      debug: 0,
      config: { iceServers: ICE_SERVERS, iceCandidatePoolSize: 4 },
    };
    const customHost = params.get('peerHost');
    if (customHost) {
      opts.host = customHost;
      opts.port = Number(params.get('peerPort')) || 9000;
      opts.path = params.get('peerPath') || '/';
      opts.secure = params.get('peerSecure') === '1';
    }
    return opts;
  }

  function clearConnectTimeout() {
    if (connectTimeout) {
      clearTimeout(connectTimeout);
      connectTimeout = null;
    }
  }

  function clearReconnectTimer() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
  }

  function stopPingLoop() {
    if (pingInterval) {
      clearInterval(pingInterval);
      pingInterval = null;
    }
  }

  // Unified permanent 4-digit room entry:
  // 1) Tries to claim `dogaland-r4-<code4>` as Leader (so either Fatih or Doğa can play solo immediately).
  // 2) If room is already live (`unavailable-id`), seamlessly joins as Peer!
  // 3) If PeerJS is unreachable, falls back to local Leader so progress is never blocked.
  function enterRoom(codeInput, onReady) {
    cleanup();
    manualCleanup = false;
    enteredGame = false;
    roomCode = parseRoomCode(codeInput);
    if (!roomCode) {
      callbacks.onError?.('Lütfen 4 haneli bir oda kodu girin (Örn: 4829).');
      return;
    }
    if (typeof Peer === 'undefined') {
      mode = 'leader';
      enteredGame = true;
      onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
      return;
    }

    tryClaimLeader(onReady, false);
  }

  function tryClaimLeader(onReady, isFailover = false) {
    clearConnectTimeout();
    clearReconnectTimer();
    if (peer) {
      try { peer.destroy(); } catch {}
      peer = null;
    }
    mode = 'leader';
    const roomPeerId = PREFIX + roomCode;
    let settled = false;

    peer = new Peer(roomPeerId, getPeerOptions());

    connectTimeout = setTimeout(() => {
      if (!settled && !enteredGame) {
        settled = true;
        enteredGame = true;
        onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
      }
    }, 6000);

    peer.on('open', () => {
      if (settled) return;
      settled = true;
      clearConnectTimeout();
      mode = 'leader';
      enteredGame = true;
      if (isFailover) {
        callbacks.onBecameLeader?.();
      } else {
        onReady?.({ mode: 'leader', code: roomCode, connected: false });
      }
    });

    peer.on('connection', (incoming) => {
      // Replace any stale channel cleanly so reconnecting mobile/PC partners always get in
      if (conn && conn !== incoming) {
        const old = conn;
        conn = null;
        connected = false;
        stopPingLoop();
        try { old.close(); } catch {}
      }
      conn = incoming;
      setupConnection(conn);
    });

    peer.on('disconnected', () => {
      if (peer && !peer.destroyed && !manualCleanup) {
        try { peer.reconnect(); } catch {}
      }
    });

    peer.on('error', (err) => {
      if (err?.type === 'unavailable-id' && !settled) {
        // Room is ALREADY open by partner -> seamlessly join as Peer!
        settled = true;
        clearConnectTimeout();
        try { peer.destroy(); } catch {}
        peer = null;
        connectAsPeer(onReady, isFailover);
        return;
      }
      if (!settled) {
        settled = true;
        clearConnectTimeout();
        enteredGame = true;
        if (isFailover) {
          callbacks.onBecameLeader?.();
        } else {
          onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
        }
      }
    });
  }

  function connectAsPeer(onReady, isFailover = false) {
    clearConnectTimeout();
    mode = 'peer';
    let settled = false;

    peer = new Peer(undefined, getPeerOptions());

    connectTimeout = setTimeout(() => {
      if (!settled && !connected) {
        settled = true;
        // Partner's room ID was stale/closing -> promote to Leader seamlessly!
        tryClaimLeader(onReady, isFailover);
      }
    }, 5500);

    peer.on('open', () => {
      if (settled) return;
      conn = peer.connect(PREFIX + roomCode, {
        reliable: true,
        serialization: 'json',
      });
      setupConnection(conn, () => {
        if (!settled) {
          settled = true;
          clearConnectTimeout();
          enteredGame = true;
          onReady?.({ mode: 'peer', code: roomCode, connected: true });
        }
      });
    });

    peer.on('error', (err) => {
      if (!settled) {
        settled = true;
        clearConnectTimeout();
        if (err?.type === 'peer-unavailable') {
          // Room closed right as we tried to join -> claim it as Leader!
          tryClaimLeader(onReady, isFailover);
        } else {
          enteredGame = true;
          mode = 'leader';
          onReady?.({ mode: 'leader', code: roomCode, connected: false, offline: true });
        }
      }
    });
  }

  // If Leader disconnects while Peer is playing: try 1 quick reconnect, then auto-promote to Leader!
  function schedulePeerFailover() {
    if (manualCleanup || mode !== 'peer' || !roomCode || connected) return;
    clearReconnectTimer();
    reconnectAttempts++;

    if (reconnectAttempts <= 1) {
      // Quick retry in case Leader's phone just flickered
      reconnectTimer = setTimeout(() => {
        if (manualCleanup || connected || mode !== 'peer' || !roomCode) return;
        try {
          if (peer && !peer.destroyed) {
            if (peer.disconnected) peer.reconnect();
            if (conn) { try { conn.close(); } catch {} conn = null; }
            conn = peer.connect(PREFIX + roomCode, { reliable: true, serialization: 'json' });
            setupConnection(conn);
            // If still not connected after 2.6s, promote to Leader!
            reconnectTimer = setTimeout(() => {
              if (!manualCleanup && !connected && mode === 'peer') {
                tryClaimLeader(null, true);
              }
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

  function setupConnection(c, onOpenOnce = null) {
    c.on('open', () => {
      if (c !== conn) return;
      clearConnectTimeout();
      clearReconnectTimer();
      reconnectAttempts = 0;
      connected = true;
      lastRecvAt = performance.now();
      lastPosSig = '';
      stopPingLoop();
      sendRaw({ t: 'ping', ts: performance.now() });
      pingInterval = setInterval(() => {
        if (!connected || !conn || !conn.open) return;
        if (lastRecvAt && performance.now() - lastRecvAt > 9500) {
          const dead = conn;
          connected = false;
          conn = null;
          stopPingLoop();
          try { dead.close(); } catch {}
          callbacks.onDisconnected?.();
          if (mode === 'peer') schedulePeerFailover();
          return;
        }
        sendRaw({ t: 'ping', ts: performance.now() });
      }, 2500);
      if (onOpenOnce) onOpenOnce();
      callbacks.onConnected?.(mode);
    });

    c.on('data', (msg) => {
      if (c !== conn || !msg || typeof msg !== 'object') return;
      lastRecvAt = performance.now();
      switch (msg.t) {
        case 'ping':
          sendRaw({ t: 'pong', ts: msg.ts });
          break;
        case 'pong': {
          const rtt = Math.max(1, Math.round((performance.now() - msg.ts) / 2));
          pingMs = pingMs ? Math.round(pingMs * 0.6 + rtt * 0.4) : rtt;
          callbacks.onPing?.(pingMs);
          break;
        }
        case 'pos':
          callbacks.onRemotePos?.(msg);
          break;
        case 'state':
          if (mode === 'peer') callbacks.onStateSync?.(msg.s);
          break;
        case 'act':
          if (mode === 'leader') callbacks.onPeerAction?.(msg.a);
          break;
        case 'emote':
          callbacks.onEmote?.(msg.who, msg.e);
          break;
        case 'fx':
          if (mode === 'peer') callbacks.onFx?.(msg);
          break;
        case 'music':
          callbacks.onMusicSync?.(!!msg.on, msg.who);
          break;
        case 'activity':
          callbacks.onActivity?.(msg.who, msg.act || null);
          break;
      }
    });

    const onDrop = () => {
      if (c !== conn) return;
      clearConnectTimeout();
      const wasConnected = connected;
      connected = false;
      stopPingLoop();
      conn = null;
      if (wasConnected) {
        callbacks.onDisconnected?.();
        if (mode === 'peer') schedulePeerFailover();
      }
    };

    c.on('close', onDrop);
    c.on('error', onDrop);
  }

  function sendRaw(payload) {
    if (conn && conn.open) {
      try { conn.send(payload); } catch {}
    }
  }

  function sendPosition(x, y, dir, walking, hand, force = false, activity = null) {
    if (!connected) return;
    const rx = Math.round(x);
    const ry = Math.round(y);
    const rw = walking ? 1 : 0;
    const sig = `${rx},${ry},${dir},${rw},${hand || ''},${activity || ''}`;
    const now = performance.now();
    const dc = conn && (conn.dataChannel || conn._dc);
    if (!force && dc && typeof dc.bufferedAmount === 'number' && dc.bufferedAmount > 24576) return;
    if (!force && sig === lastPosSig && now - lastPosSentAt < 1000) return;
    lastPosSig = sig;
    lastPosSentAt = now;
    sendRaw({ t: 'pos', x: rx, y: ry, d: dir, w: rw, h: hand || null, a: activity || null });
  }

  function sendMusic(enabled, who) {
    if (connected) sendRaw({ t: 'music', on: !!enabled, who });
  }

  function sendActivity(who, act) {
    if (connected) sendRaw({ t: 'activity', who, act: act || null });
  }

  function sendState(s, priority = false) {
    if (mode !== 'leader' || !connected || !conn || !conn.open) return;
    const dc = conn.dataChannel || conn._dc;
    if (!priority && dc && typeof dc.bufferedAmount === 'number' && dc.bufferedAmount > 49152) return;
    sendRaw({ t: 'state', s });
  }

  function sendAction(a) {
    if (mode === 'peer' && connected) sendRaw({ t: 'act', a });
  }

  function sendEmote(who, e) {
    if (connected) sendRaw({ t: 'emote', who, e });
  }

  function sendFx(fx) {
    if (mode === 'leader' && connected) sendRaw({ t: 'fx', ...fx });
  }

  function cleanup() {
    manualCleanup = true;
    clearConnectTimeout();
    clearReconnectTimer();
    stopPingLoop();
    reconnectAttempts = 0;
    if (conn) {
      try { conn.close(); } catch {}
      conn = null;
    }
    if (peer) {
      try { peer.destroy(); } catch {}
      peer = null;
    }
    connected = false;
    pingMs = 0;
    lastPosSig = '';
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      if (peer && !peer.destroyed && peer.disconnected) {
        try { peer.reconnect(); } catch {}
      }
      if (connected && conn && conn.open) {
        sendRaw({ t: 'ping', ts: performance.now() });
      } else if (enteredGame && mode === 'peer' && roomCode && !manualCleanup) {
        reconnectAttempts = 0;
        schedulePeerFailover();
      }
    });
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => {
      if (peer && !peer.destroyed && peer.disconnected) {
        try { peer.reconnect(); } catch {}
      }
      if (enteredGame && mode === 'peer' && roomCode && !connected && !manualCleanup) {
        reconnectAttempts = 0;
        schedulePeerFailover();
      }
    });
  }

  return {
    setCallbacks,
    generateRoomCode,
    parseRoomCode,
    enterRoom,
    sendPosition,
    sendState,
    sendAction,
    sendEmote,
    sendFx,
    sendMusic,
    sendActivity,
    cleanup,
    getMode: () => mode,
    isLeader: () => mode !== 'peer',
    getRoomCode: () => roomCode,
    isConnected: () => connected,
    getPing: () => pingMs,
  };
})();

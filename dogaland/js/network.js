/* =========================================================
   DOGALAND v2.1 — Low-Latency P2P Multiplayer (PeerJS)
   Multi-STUN NAT Traversal, Dirty-Checked Sync, Auto-Retry,
   FX Relay & Connection Timeout Protection
   ========================================================= */
window.DOGALAND_NET = (() => {
  const PREFIX = 'dogaland-v2-';
  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun3.l.google.com:19302' },
    { urls: 'stun:stun4.l.google.com:19302' },
  ];

  let mode = 'solo';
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

  let callbacks = {
    onConnected: null,
    onDisconnected: null,
    onStateSync: null,
    onRemotePos: null,
    onGuestAction: null,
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
    return `DOGA-${Math.floor(1000 + Math.random() * 9000)}`;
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

  function parseRoomCode(raw) {
    let s = (raw || '').trim();
    // If user pasted a full invite URL, extract ?room=...
    const match = s.match(/[?&]room=([A-Za-z0-9-]+)/i);
    if (match) s = match[1];
    s = s.toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (!s) return '';
    return s.startsWith('DOGA-') ? s : `DOGA-${s}`;
  }

  function startSolo() {
    cleanup();
    mode = 'solo';
    roomCode = '';
  }

  function hostGame(onReady, retryCount = 0) {
    cleanup();
    manualCleanup = false;
    mode = 'host';
    roomCode = generateRoomCode();
    if (typeof Peer === 'undefined') {
      callbacks.onError?.('PeerJS yüklenemedi. İnternet bağlantını kontrol et veya Tek Kişi modunu kullan.');
      return;
    }
    peer = new Peer(PREFIX + roomCode.toLowerCase(), getPeerOptions());
    peer.on('open', () => {
      onReady?.(roomCode);
    });
    peer.on('connection', (incoming) => {
      // In a 2-player room, if Guest reconnects (e.g. mobile wake-up), replace any stale channel cleanly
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
      if (peer && !peer.destroyed) {
        try { peer.reconnect(); } catch {}
      }
    });
    peer.on('error', (err) => {
      if (err?.type === 'unavailable-id' && retryCount < 3) {
        hostGame(onReady, retryCount + 1);
        return;
      }
      callbacks.onError?.('Bağlantı hatası: ' + (err?.type || err?.message || 'bilinmiyor'));
    });
  }

  function joinGame(codeInput) {
    cleanup();
    manualCleanup = false;
    mode = 'guest';
    roomCode = parseRoomCode(codeInput);
    if (!roomCode) {
      callbacks.onError?.('Geçerli bir oda kodu girin (Örn: DOGA-4829).');
      return;
    }
    if (typeof Peer === 'undefined') {
      callbacks.onError?.('PeerJS yüklenemedi.');
      return;
    }

    peer = new Peer(undefined, getPeerOptions());
    clearConnectTimeout();
    connectTimeout = setTimeout(() => {
      if (!connected) {
        cleanup();
        callbacks.onError?.('Odaya bağlanılamadı (zaman aşımı). Fatih\'in odası açık mı, kodu doğru mu kontrol et.');
      }
    }, 12000);

    peer.on('open', () => {
      conn = peer.connect(PREFIX + roomCode.toLowerCase(), {
        reliable: true,
        serialization: 'json',
      });
      setupConnection(conn);
    });
    peer.on('error', (err) => {
      clearConnectTimeout();
      const msg =
        err?.type === 'peer-unavailable'
          ? `Oda bulunamadı (${roomCode}). Fatih önce "Oda Kur"a basmalı.`
          : `Odaya bağlanılamadı (${err?.type || 'hata'}).`;
      callbacks.onError?.(msg);
    });
  }

  function clearReconnectTimer() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
  }

  function scheduleGuestReconnect() {
    if (manualCleanup || mode !== 'guest' || !roomCode || connected) return;
    if (reconnectAttempts >= 5) return;
    clearReconnectTimer();
    reconnectAttempts++;
    const delay = Math.min(4500, 1500 + reconnectAttempts * 600);
    reconnectTimer = setTimeout(() => {
      if (manualCleanup || connected || mode !== 'guest' || !roomCode) return;
      try {
        if (peer && !peer.destroyed) {
          if (peer.disconnected) peer.reconnect();
          if (conn) { try { conn.close(); } catch {} conn = null; }
          conn = peer.connect(PREFIX + roomCode.toLowerCase(), { reliable: true, serialization: 'json' });
          setupConnection(conn);
        } else {
          joinGame(roomCode);
        }
      } catch {}
    }, delay);
  }

  function setupConnection(c) {
    c.on('open', () => {
      if (c !== conn) return;
      clearConnectTimeout();
      clearReconnectTimer();
      reconnectAttempts = 0;
      connected = true;
      lastRecvAt = performance.now();
      lastPosSig = '';
      stopPingLoop();
      // Immediate first ping so HUD shows ms right away
      sendRaw({ t: 'ping', ts: performance.now() });
      pingInterval = setInterval(() => {
        if (!connected || !conn || !conn.open) return;
        // Zombie channel guard (critical when mobile switches apps or 4G/WiFi)
        if (lastRecvAt && performance.now() - lastRecvAt > 9500) {
          const dead = conn;
          connected = false;
          conn = null;
          stopPingLoop();
          try { dead.close(); } catch {}
          callbacks.onDisconnected?.();
          if (mode === 'guest') scheduleGuestReconnect();
          return;
        }
        sendRaw({ t: 'ping', ts: performance.now() });
      }, 2500);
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
          if (mode === 'guest') callbacks.onStateSync?.(msg.s);
          break;
        case 'act':
          if (mode === 'host') callbacks.onGuestAction?.(msg.a);
          break;
        case 'emote':
          callbacks.onEmote?.(msg.who, msg.e);
          break;
        case 'fx':
          if (mode === 'guest') callbacks.onFx?.(msg);
          break;
        case 'music':
          callbacks.onMusicSync?.(!!msg.on, msg.who);
          break;
        case 'activity':
          callbacks.onActivity?.(msg.who, msg.act || null);
          break;
      }
    });

    c.on('close', () => {
      if (c !== conn) return;
      clearConnectTimeout();
      const wasConnected = connected;
      connected = false;
      stopPingLoop();
      conn = null;
      if (wasConnected) {
        callbacks.onDisconnected?.();
        if (mode === 'guest') scheduleGuestReconnect();
      }
    });

    c.on('error', () => {
      if (c !== conn) return;
      clearConnectTimeout();
      const wasConnected = connected;
      connected = false;
      stopPingLoop();
      if (wasConnected) {
        callbacks.onDisconnected?.();
        if (mode === 'guest') scheduleGuestReconnect();
      }
    });
  }

  function clearConnectTimeout() {
    if (connectTimeout) {
      clearTimeout(connectTimeout);
      connectTimeout = null;
    }
  }

  function stopPingLoop() {
    if (pingInterval) {
      clearInterval(pingInterval);
      pingInterval = null;
    }
  }

  function sendRaw(payload) {
    if (conn && conn.open) {
      try {
        conn.send(payload);
      } catch {}
    }
  }

  // Dirty-checked position sender: only transmits when moved or every 1s heartbeat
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
    if (mode !== 'host' || !connected || !conn || !conn.open) return;
    // Backpressure guard: drop non-priority periodic snapshots if WebRTC buffer is congested
    const dc = conn.dataChannel || conn._dc;
    if (!priority && dc && typeof dc.bufferedAmount === 'number' && dc.bufferedAmount > 49152) return;
    sendRaw({ t: 'state', s });
  }

  function sendAction(a) {
    if (mode === 'guest' && connected) sendRaw({ t: 'act', a });
  }

  function sendEmote(who, e) {
    if (connected) sendRaw({ t: 'emote', who, e });
  }

  function sendFx(fx) {
    if (mode === 'host' && connected) sendRaw({ t: 'fx', ...fx });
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
      } else if (mode === 'guest' && roomCode && !manualCleanup) {
        reconnectAttempts = 0;
        scheduleGuestReconnect();
      }
    });
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => {
      if (peer && !peer.destroyed && peer.disconnected) {
        try { peer.reconnect(); } catch {}
      }
      if (mode === 'guest' && roomCode && !connected && !manualCleanup) {
        reconnectAttempts = 0;
        scheduleGuestReconnect();
      }
    });
  }

  return {
    setCallbacks,
    startSolo,
    hostGame,
    joinGame,
    sendPosition,
    sendState,
    sendAction,
    sendEmote,
    sendFx,
    sendMusic,
    sendActivity,
    cleanup,
    getMode: () => mode,
    getRoomCode: () => roomCode,
    isConnected: () => connected,
    getPing: () => pingMs,
  };
})();

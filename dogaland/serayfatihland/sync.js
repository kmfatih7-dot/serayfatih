// SERAYFATİHLAND v2.1 — Firebase Live 2-Device Room Sync & Persistent Cloud Save
window.SF_SYNC = (function () {
  function lsGet(k, def = '') { try { return localStorage.getItem(k) || def; } catch (_) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  let roomCode = '';
  let myRole = lsGet('sf_role', 'fatih');
  let pollTimer = null;
  let heartbeatTimer = null;
  let listeners = [];
  let cached = {};
  let lastFetchOk = false;
  let lastDataSig = '';
  let lastPartnerOnline = false;
  let lifecycleBound = false;
  let pollInFlight = false;

  function getBase() {
    return (window.SERAY_CLOUD && window.SERAY_CLOUD.getUrl) ? window.SERAY_CLOUD.getUrl() : '';
  }

  function endpoint(code, sub = '') {
    const base = getBase();
    const clean = String(code || '').replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase();
    if (!base || !clean) return '';
    return `${base}/serayfatihland_rooms/${encodeURIComponent(clean)}${sub ? '/' + sub : ''}.json`;
  }

  function wasLastFetchOk() { return lastFetchOk; }

  async function readRoom(code = roomCode, retries = 2) {
    const url = endpoint(code);
    if (!url) { lastFetchOk = false; return cached; }
    for (let attempt = 0; attempt <= retries; attempt++) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 7500) : null;
      try {
        const res = await fetch(url, { cache: 'no-store', signal: ctrl?.signal });
        if (!res.ok) {
          if (attempt < retries) continue;
          lastFetchOk = false;
          return cached;
        }
        const data = await res.json();
        lastFetchOk = true;
        cached = (data && typeof data === 'object') ? data : {};
        return cached;
      } catch (_) {
        if (attempt < retries) continue;
        lastFetchOk = false;
        return cached;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    return cached;
  }

  async function patchSub(subPath, payload, keepalive = false) {
    if (!roomCode) return false;
    const url = endpoint(roomCode, subPath);
    if (!url) return false;
    try {
      const res = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: !!keepalive
      });
      if (res.ok && !keepalive) {
        const fresh = await readRoom(roomCode, 0);
        lastDataSig = JSON.stringify(fresh);
        notify(fresh);
      }
      return res.ok;
    } catch (_) { return false; }
  }

  async function putSub(subPath, payload, keepalive = false) {
    if (!roomCode) return false;
    const url = endpoint(roomCode, subPath);
    if (!url) return false;
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: !!keepalive
      });
      if (res.ok && !keepalive) {
        const fresh = await readRoom(roomCode, 0);
        lastDataSig = JSON.stringify(fresh);
        notify(fresh);
      }
      return res.ok;
    } catch (_) { return false; }
  }

  async function deleteRoom(code = roomCode) {
    const target = code || roomCode;
    const url = endpoint(target);
    cached = {};
    lastDataSig = '';
    if (!url) return false;
    try {
      const res = await fetch(url, { method: 'DELETE' });
      lastFetchOk = res.ok;
      notify({});
      return res.ok;
    } catch (_) { return false; }
  }

  function notify(data) {
    listeners.forEach(fn => { try { fn(data || {}); } catch (_) {} });
  }

  function bindLifecycle() {
    if (lifecycleBound) return;
    lifecycleBound = true;
    const flushPresence = () => {
      if (roomCode) patchSub('presence', { [myRole]: Date.now() }, true);
    };
    window.addEventListener('beforeunload', flushPresence);
    window.addEventListener('pagehide', flushPresence);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && roomCode) {
        patchSub('presence', { [myRole]: Date.now() });
      }
    });
    window.addEventListener('online', async () => {
      if (!roomCode) return;
      await patchSub('presence', { [myRole]: Date.now() });
      const fresh = await readRoom(roomCode, 2);
      lastDataSig = JSON.stringify(fresh);
      notify(fresh);
    });
  }

  async function connect(code, role) {
    const clean = String(code || '').replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase().slice(0, 8);
    if (!clean) return null;
    roomCode = clean;
    if (role) { myRole = role; lsSet('sf_role', role); }
    lsSet('sf_room', roomCode);
    bindLifecycle();
    const data = await readRoom(roomCode, 2);
    if (clean !== roomCode) return null;
    await patchSub('presence', { [myRole]: Date.now() });
    lastDataSig = JSON.stringify(cached);
    lastPartnerOnline = isPartnerOnline();
    notify(cached);
    stopPolling();
    pollTimer = setInterval(async () => {
      if (!roomCode || document.visibilityState === 'hidden' || pollInFlight) return;
      pollInFlight = true;
      try {
        const target = roomCode;
        const fresh = await readRoom(target, 0);
        if (target !== roomCode) return;
        const sig = JSON.stringify(fresh);
        const pOnline = isPartnerOnline();
        if (sig !== lastDataSig || pOnline !== lastPartnerOnline) {
          lastDataSig = sig;
          lastPartnerOnline = pOnline;
          notify(fresh);
        }
      } finally { pollInFlight = false; }
    }, 1000);
    heartbeatTimer = setInterval(() => {
      if (!roomCode || document.visibilityState === 'hidden') return;
      patchSub('presence', { [myRole]: Date.now() }, true);
    }, 10000);
    return data;
  }

  function stopPolling() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
  }

  function disconnect() {
    stopPolling();
    roomCode = '';
    cached = {};
    lastDataSig = '';
    notify({});
  }

  function setRole(r) {
    myRole = r === 'doga' ? 'doga' : 'fatih';
    lsSet('sf_role', myRole);
    if (roomCode) patchSub('presence', { [myRole]: Date.now() });
  }

  function onUpdate(fn) {
    listeners.push(fn);
    return () => { listeners = listeners.filter(x => x !== fn); };
  }

  function isPartnerOnline() {
    const partner = myRole === 'fatih' ? 'doga' : 'fatih';
    const ts = cached && cached.presence && cached.presence[partner];
    return !!(ts && (Date.now() - ts) < 25000);
  }

  return {
    connect, disconnect, readRoom, patchSub, putSub, deleteRoom, setRole, onUpdate,
    isPartnerOnline, wasLastFetchOk,
    getRoomCode: () => roomCode,
    getRole: () => myRole,
    getCached: () => cached,
    isConnected: () => !!roomCode
  };
})();

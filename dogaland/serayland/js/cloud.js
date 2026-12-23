/* =========================================================
   SERAYLAND v3.0 — Firebase Realtime Database Cloud Save
   Veritabanı: https://dogaland-34b34-default-rtdb.europe-west1.firebasedatabase.app/
   Yol: /serayland_rooms/<odaKodu>.json
   ========================================================= */
window.SERAY_CLOUD = (() => {
  const DEFAULT_FIREBASE_URL = 'https://dogaland-34b34-default-rtdb.europe-west1.firebasedatabase.app';
  const URL_KEY = 'serayland_cloud_url_v1';
  const LOCAL_PREFIX = 'serayland_v3_room_';

  let saveTimers = {};
  let statusCb = null;
  let lastFetchOkByCode = {};

  function setStatusCallback(cb) { statusCb = cb; }

  function sanitizeUrl(raw) {
    let s = String(raw || '').trim();
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    return s.replace(/\/+$/, '');
  }

  function getUrl() {
    try {
      const p = new URLSearchParams(window.location.search).get('cloud');
      if (p) {
        const clean = sanitizeUrl(p);
        if (clean) { localStorage.setItem(URL_KEY, clean); return clean; }
      }
      const saved = localStorage.getItem(URL_KEY);
      if (saved === '__OFF__') return '';
      if (saved) return sanitizeUrl(saved);
    } catch {}
    return DEFAULT_FIREBASE_URL;
  }

  function setUrl(raw) {
    const clean = sanitizeUrl(raw);
    try {
      if (!clean) localStorage.setItem(URL_KEY, '__OFF__');
      else localStorage.setItem(URL_KEY, clean);
    } catch {}
    return clean;
  }

  function isEnabled() { return !!getUrl(); }

  function roomEndpoint(code) {
    const base = getUrl();
    if (!base || !code) return '';
    return `${base}/serayland_rooms/${encodeURIComponent(code)}.json`;
  }

  function saveLocal(code, obj) {
    try { localStorage.setItem(LOCAL_PREFIX + code, JSON.stringify(obj)); } catch {}
  }

  function loadLocal(code) {
    try {
      const raw = localStorage.getItem(LOCAL_PREFIX + code);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function clearLocal(code) {
    try { if (code) localStorage.removeItem(LOCAL_PREFIX + code); } catch {}
  }

  function wasLastFetchOk(code) {
    return !code || !!lastFetchOkByCode[code];
  }

  async function fetchRoom(code, retries = 2) {
    const url = roomEndpoint(code);
    if (!url) { lastFetchOkByCode[code] = false; return loadLocal(code); }
    statusCb?.('loading');
    for (let attempt = 0; attempt <= retries; attempt++) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 7500) : null;
      try {
        const res = await fetch(url, { method: 'GET', signal: ctrl?.signal, cache: 'no-store' });
        if (!res.ok) {
          if (attempt < retries) continue;
          lastFetchOkByCode[code] = false;
          statusCb?.('local');
          return loadLocal(code);
        }
        const data = await res.json();
        lastFetchOkByCode[code] = true;
        statusCb?.('saved');
        if (data && typeof data.money === 'number') {
          saveLocal(code, data);
          return data;
        }
        return loadLocal(code);
      } catch {
        if (attempt < retries) continue;
        lastFetchOkByCode[code] = false;
        statusCb?.('local');
        return loadLocal(code);
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    lastFetchOkByCode[code] = false;
    return loadLocal(code);
  }

  async function pushRoomNow(code, obj, keepalive = false) {
    if (!code || !obj) return false;
    saveLocal(code, obj);
    const url = roomEndpoint(code);
    if (!url) { statusCb?.('off'); return false; }
    statusCb?.('saving');
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj),
        keepalive: !!keepalive,
      });
      if (res.ok) lastFetchOkByCode[code] = true;
      statusCb?.(res.ok ? 'saved' : 'error');
      return res.ok;
    } catch {
      statusCb?.('error');
      return false;
    }
  }

  function saveRoom(code, obj, immediate = false, keepalive = false) {
    if (!code || !obj) return;
    saveLocal(code, obj);
    if (immediate || keepalive) {
      if (saveTimers[code]) { clearTimeout(saveTimers[code]); delete saveTimers[code]; }
      pushRoomNow(code, obj, keepalive);
      return;
    }
    if (saveTimers[code]) clearTimeout(saveTimers[code]);
    saveTimers[code] = setTimeout(() => {
      delete saveTimers[code];
      pushRoomNow(code, obj, false);
    }, 850);
  }

  async function deleteRoom(code) {
    if (!code) return false;
    if (saveTimers[code]) { clearTimeout(saveTimers[code]); delete saveTimers[code]; }
    clearLocal(code);
    const url = roomEndpoint(code);
    if (!url) return true;
    statusCb?.('saving');
    try {
      const res = await fetch(url, { method: 'DELETE' });
      lastFetchOkByCode[code] = true;
      statusCb?.(res.ok ? 'saved' : 'error');
      return res.ok;
    } catch {
      statusCb?.('error');
      return false;
    }
  }

  return {
    getUrl, setUrl, isEnabled, roomEndpoint, setStatusCallback, fetchRoom, saveRoom, pushRoomNow,
    deleteRoom, loadLocal, clearLocal, wasLastFetchOk,
  };
})();

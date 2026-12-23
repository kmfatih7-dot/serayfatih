/* =========================================================
   DOGALAND v5.0 — Cloud Save Sync Engine (Firebase REST)
   Zero-SDK, Cross-Device 4-Digit Room Persistence
   ========================================================= */
window.DOGALAND_CLOUD = (() => {
  // İsterseniz ücretsiz Firebase Realtime Database URL'nizi buraya bir kez yapıştırıp
  // paylaşabilirsiniz (Örn: 'https://dogaland-xxxx-default-rtdb.europe-west1.firebasedatabase.app')
  // Boş bırakılırsa Ayarlar > Bulut Kaydı menüsünden de tek tıkla girilebilir.
  const DEFAULT_FIREBASE_URL = 'https://dogaland-34b34-default-rtdb.europe-west1.firebasedatabase.app';
  const STORAGE_KEY = 'dogaland_cloud_url';

  let saveTimers = {};

  function normalizeUrl(raw) {
    let u = (raw || '').trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    return u.replace(/\/+$/, '');
  }

  function getUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromParam = normalizeUrl(params.get('cloud') || '');
      if (fromParam) {
        localStorage.setItem(STORAGE_KEY, fromParam);
        return fromParam;
      }
      const saved = normalizeUrl(localStorage.getItem(STORAGE_KEY) || '');
      if (saved) return saved;
    } catch {}
    return normalizeUrl(DEFAULT_FIREBASE_URL);
  }

  function setUrl(raw) {
    const clean = normalizeUrl(raw);
    try {
      if (clean) localStorage.setItem(STORAGE_KEY, clean);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
    return clean;
  }

  function isEnabled() {
    return !!getUrl();
  }

  function roomEndpoint(code) {
    const base = getUrl();
    if (!base || !code) return '';
    return `${base}/dogaland_rooms/${encodeURIComponent(code)}.json`;
  }

  let lastFetchOk = {};

  async function fetchRoom(code, retries = 1) {
    const url = roomEndpoint(code);
    if (!url) return null;
    for (let attempt = 0; attempt <= retries; attempt++) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 8000) : null;
      try {
        const res = await fetch(url, { method: 'GET', signal: ctrl?.signal, cache: 'no-store' });
        if (!res.ok) {
          if (attempt < retries) continue;
          lastFetchOk[code] = false;
          return null;
        }
        const data = await res.json();
        lastFetchOk[code] = true;
        return (data && typeof data.money === 'number') ? data : null;
      } catch {
        if (attempt < retries) continue;
        lastFetchOk[code] = false;
        return null;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    lastFetchOk[code] = false;
    return null;
  }

  function wasLastFetchOk(code) {
    return !!lastFetchOk[code];
  }

  async function pushRoomNow(code, obj, keepalive = false) {
    const url = roomEndpoint(code);
    if (!url || !obj) return false;
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj),
        keepalive: !!keepalive,
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  function saveRoom(code, obj, immediate = false, keepalive = false) {
    if (!isEnabled() || !code || !obj) return;
    if (immediate || keepalive) {
      if (saveTimers[code]) { clearTimeout(saveTimers[code]); delete saveTimers[code]; }
      pushRoomNow(code, obj, keepalive);
      return;
    }
    if (saveTimers[code]) clearTimeout(saveTimers[code]);
    saveTimers[code] = setTimeout(() => {
      delete saveTimers[code];
      pushRoomNow(code, obj, false);
    }, 1000);
  }

  async function deleteRoom(code) {
    const url = roomEndpoint(code);
    if (!url) return false;
    try {
      const res = await fetch(url, { method: 'DELETE' });
      return res.ok;
    } catch {
      return false;
    }
  }

  return {
    getUrl,
    setUrl,
    isEnabled,
    fetchRoom,
    wasLastFetchOk,
    saveRoom,
    deleteRoom,
  };
})();

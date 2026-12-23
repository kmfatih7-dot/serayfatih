/* =========================================================
   DOGALAND v3.0 — Core Co-Op Simulation Engine
   Daily Specials, Co-Op Synergy Bonus, Perfect Combo Streak,
   Food Critics, Midnight Bar Shift (02:00–03:00), Bar Fridge,
   Floor Spills & Low-Latency P2P Sync
   ========================================================= */

window.DOGALAND_ENGINE = (() => {
  const DATA = window.DOGALAND_DATA;
  const AUDIO = window.DOGALAND_AUDIO;
  const NET = window.DOGALAND_NET;
  const RENDERER = window.DOGALAND_RENDERER;
  const CLOUD = window.DOGALAND_CLOUD;

  const ROOM_SAVE_PREFIX = 'dogaland_room_';
  const LEGACY_SAVE_KEY = 'dogaland_v2_save';
  const WORLD_W = 1020;
  const WORLD_H = 620;

  let state = createInitialState();
  let localRole = 'host'; // Character identity: 'host' (Fatih) | 'guest' (Doğa)
  let activeRoomCode = '4829';
  let saveAccum = 0;
  let lastSavedSig = '';
  let pendingAssignedRole = null;

  function partnerRole() { return localRole === 'host' ? 'guest' : 'host'; }
  function isLeader() { return NET.isLeader(); }
  function getRoomSaveKey(code) { return ROOM_SAVE_PREFIX + (code || activeRoomCode || '4829'); }
  let keys = {};
  let running = false;
  let listenersBound = false;
  let lastFrame = 0;
  let posSyncAccum = 0;
  let stateSyncAccum = 0;
  let hudAccum = 0;
  let hudDirty = false;
  let spawnTimer = 2.5;
  let onlineSpawnTimer = 15;
  let busboyTimer = 0;
  let spillTimer = 24;
  let nextId = 1;
  let nearestTarget = null;
  let logVersion = 1;
  let lastSentLogVersion = 0;

  let remoteTarget = { x: 490, y: 132, dir: 0, walking: false };
  let remoteHasSynced = false;
  let lastRemotePosAt = 0;
  let guestActionSeq = 0;
  let guestLastActionAt = 0;
  let lastGuestAckSeq = 0;
  let lastStateHash = '';
  let lastForceSyncAt = 0;
  let walkTarget = null;

  let uiCbs = {
    onToast: null,
    onDayEnd: null,
    onDayStarted: null,
    onHudRefresh: null,
    onStateSynced: null,
  };

  function pickDailySpecial(unlocked) {
    const pool = (unlocked || []).filter((id) => DATA.getRecipe(id));
    if (!pool.length) return 'menemen';
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function createInitialState() {
    const starter = DATA.RECIPES.filter((r) => r.starter).map((r) => r.id);
    return {
      day: 1,
      clockMinutes: 480, // 08:00
      isOpen: false,
      dayEnded: false,
      money: 1500,
      totalEarned: 0,
      rating: 4.3,
      reviews: 0,
      venueTier: 1,
      unlockedRecipes: starter,
      upgrades: [],
      branches: [],
      passItems: [],
      tables: DATA.TABLE_LAYOUT.map((t) => ({ id: t.id, status: 'empty', customerId: null })),
      customers: [],
      onlineOrders: [],
      spills: [],
      staffNpcs: [],
      dailySpecial: pickDailySpecial(starter),
      combo: 0,
      activeEvent: null,
      dailyStats: freshDailyStats(),
      saveVersion: 0,
      savedAt: 0,
      players: {
        host: { name: 'Fatih', role: 'host', x: 340, y: 132, dir: 0, walking: false, hand: null, handQuality: 90, handFrom: null, energy: 100, activity: null, active: false },
        guest: { name: 'Doğa', role: 'guest', x: 490, y: 132, dir: 0, walking: false, hand: null, handQuality: 90, handFrom: null, energy: 100, activity: null, active: false },
      },
      logs: ['✨ Dogaland v5.0 hazır! Tüm ilerleme 4 haneli oda kodunuza otomatik kaydedilir.'],
    };
  }

  function freshDailyStats() {
    return {
      revenue: 0, tips: 0, onlineRevenue: 0, onlineCommission: 0,
      cogs: 0, branchIncome: 0, bonusIncome: 0,
      customersServed: 0, onlineDelivered: 0, missedOrders: 0,
    };
  }

  function getTierData() { return DATA.VENUE_TIERS.find((v) => v.tier === state.venueTier) || DATA.VENUE_TIERS[0]; }
  function getDailyFixedCost() {
    let c = getTierData().dailyRent;
    for (const id of state.upgrades) {
      const u = DATA.UPGRADES.find((x) => x.id === id);
      if (u?.dailyWage) c += u.dailyWage;
    }
    return c;
  }
  function getBranchDailyIncome() {
    const branchSum = state.branches.reduce((acc, id) => acc + (DATA.BRANCHES.find((b) => b.id === id)?.dailyIncome || 0), 0);
    const tierPassive = getTierData().passiveIncome || 0;
    return branchSum + tierPassive;
  }
  function addLog(m) {
    state.logs.unshift(m);
    if (state.logs.length > 24) state.logs.pop();
    logVersion++;
  }
  function notify(m, t = 'info') { uiCbs.onToast?.(m, t); }

  // ================= FX RELAY (LEADER -> PEER FEEDBACK) =================
  function emitFloat(x, y, text, color = '#4ade80', targetRole = 'all') {
    if (targetRole === 'all' || targetRole === localRole) {
      RENDERER.spawnFloat(x, y, text, color);
    }
    if (isLeader() && NET.isConnected() && (targetRole === 'all' || targetRole === partnerRole())) {
      NET.sendFx({ kind: 'float', x: Math.round(x), y: Math.round(y), text, color });
    }
  }

  function emitToast(msg, type = 'info', targetRole = 'all') {
    if (targetRole === 'all' || targetRole === localRole) notify(msg, type);
    if (isLeader() && NET.isConnected() && (targetRole === 'all' || targetRole === partnerRole())) {
      NET.sendFx({ kind: 'toast', msg, tone: type });
    }
  }

  function emitSfx(name, targetRole = 'all') {
    const fn = AUDIO[name];
    if (fn && (targetRole === 'all' || targetRole === localRole)) fn();
    if (isLeader() && NET.isConnected() && (targetRole === 'all' || targetRole === partnerRole())) {
      NET.sendFx({ kind: 'sfx', name });
    }
  }

  // ================= PER-ROOM-CODE PERSISTENT SAVE (BOTH DEVICES) =================
  function readRoomSave(code) {
    try {
      const raw = localStorage.getItem(getRoomSaveKey(code));
      if (!raw) return null;
      const p = JSON.parse(raw);
      return (p && typeof p.money === 'number') ? p : null;
    } catch { return null; }
  }

  function hasLegacySave() {
    try { return !!localStorage.getItem(LEGACY_SAVE_KEY); } catch { return false; }
  }

  function migrateLegacyToRoom(code) {
    try {
      const raw = localStorage.getItem(LEGACY_SAVE_KEY);
      if (!raw) return false;
      const p = JSON.parse(raw);
      if (typeof p.money !== 'number') return false;
      p.saveVersion = (p.saveVersion || 0) + 1;
      p.savedAt = Date.now();
      localStorage.setItem(getRoomSaveKey(code), JSON.stringify(p));
      return true;
    } catch { return false; }
  }

  function isNewerSave(cand, cur) {
    if (!cand || typeof cand.money !== 'number') return false;
    if (!cur) return true;
    if ((cand.day || 1) !== (cur.day || 1)) return (cand.day || 1) > (cur.day || 1);
    if ((cand.saveVersion || 0) !== (cur.saveVersion || 0)) return (cand.saveVersion || 0) > (cur.saveVersion || 0);
    if ((cand.totalEarned || 0) !== (cur.totalEarned || 0)) return (cand.totalEarned || 0) > (cur.totalEarned || 0);
    return (cand.savedAt || 0) > (cur.savedAt || 0);
  }

  function getSaveSummary(code) {
    const p = readRoomSave(code);
    if (!p) return null;
    return { day: p.day || 1, money: p.money || 0, tier: p.venueTier || 1, branches: (p.branches || []).length, savedAt: p.savedAt || 0 };
  }

  let cloudFetchDone = false;
  let localDirty = false;

  function hasMeaningfulProgress(s) {
    if (!s) return false;
    return (s.day || 1) > 1 || (s.totalEarned || 0) > 0 || (s.venueTier || 1) > 1 ||
      (s.upgrades && s.upgrades.length > 0) || (s.branches && s.branches.length > 0) ||
      (s.money !== 1500) || (s.reviews || 0) > 0 || (s.saveVersion || 0) > 0 ||
      !!s.isOpen || (s.clockMinutes || 480) > 481 ||
      (Array.isArray(s.customers) && s.customers.length > 0) ||
      (Array.isArray(s.passItems) && s.passItems.length > 0) ||
      (Array.isArray(s.onlineOrders) && s.onlineOrders.length > 0) ||
      !!(s.playersState && ((s.playersState.host && s.playersState.host.hand) || (s.playersState.guest && s.playersState.guest.hand)));
  }

  function writeLocalOnly(code, obj) {
    if (!code || !obj) return;
    try { localStorage.setItem(getRoomSaveKey(code), JSON.stringify(obj)); } catch {}
  }

  // Called BEFORE startGame so a brand-new browser/phone starts on the exact Cloud state on Frame 1!
  function syncRoomSaveFromCloud(code, cloudSave) {
    if (!code || !cloudSave || typeof cloudSave.money !== 'number') return false;
    const localSave = readRoomSave(code);
    const localEmpty = !hasMeaningfulProgress(localSave);
    const cloudHasProgress = hasMeaningfulProgress(cloudSave);
    if ((localEmpty && cloudHasProgress) || isNewerSave(cloudSave, localSave)) {
      writeLocalOnly(code, cloudSave);
      return true;
    }
    return false;
  }

  function computeSaveSig(obj) {
    const custSig = (obj.customers || []).map((c) => `${c.id}:${c.state}:${(c.orderItems || []).filter((it) => it.served).length}`).join(',');
    const passSig = (obj.passItems || []).map((it) => it.item || it.id || '').join(',');
    const tblSig = (obj.tables || []).map((t) => `${t.status}:${t.customerId || ''}`).join(',');
    const handSig = `${obj.playersState?.host?.hand || ''}|${obj.playersState?.guest?.hand || ''}`;
    return `${obj.day}|${Math.floor((obj.clockMinutes || 480) / 2)}|${obj.isOpen ? 1 : 0}|${obj.dayEnded ? 1 : 0}|${obj.money}|${obj.totalEarned}|${obj.venueTier}|${obj.unlockedRecipes.length}|${obj.upgrades.length}|${obj.branches.length}|${custSig}|${passSig}|${tblSig}|${handSig}|${(obj.onlineOrders || []).length}|${(obj.spills || []).length}`;
  }

  function buildSaveObject(bumpVersion = false) {
    if (bumpVersion && isLeader()) {
      state.saveVersion = (state.saveVersion || 0) + 1;
      state.savedAt = Date.now();
      localDirty = true;
    }
    const cleanPlayer = (p) => p ? {
      x: Math.round(p.x), y: Math.round(p.y), dir: p.dir || 0,
      hand: p.hand || null, handQuality: p.handQuality || 90, handFrom: p.handFrom || null,
      energy: Math.round(p.energy ?? 100),
    } : null;
    return {
      day: state.day,
      clockMinutes: Math.round((state.clockMinutes || 480) * 10) / 10,
      isOpen: !!state.isOpen,
      dayEnded: !!state.dayEnded,
      money: state.money,
      totalEarned: state.totalEarned,
      rating: state.rating,
      reviews: state.reviews,
      venueTier: state.venueTier,
      unlockedRecipes: [...state.unlockedRecipes],
      upgrades: [...state.upgrades],
      branches: [...state.branches],
      dailySpecial: state.dailySpecial,
      combo: state.combo || 0,
      activeEvent: state.activeEvent ? { ...state.activeEvent } : null,
      dailyStats: state.dailyStats ? { ...state.dailyStats } : freshDailyStats(),
      passItems: (state.passItems || []).map((it) => ({ ...it })),
      tables: (state.tables || []).map((t) => ({ ...t })),
      customers: (state.customers || []).map((c) => ({
        ...c,
        x: Math.round(c.x), y: Math.round(c.y),
        orderItems: Array.isArray(c.orderItems) ? c.orderItems.map((it) => ({ ...it })) : [],
        companions: Array.isArray(c.companions) ? c.companions.map((cp) => ({ ...cp })) : [],
      })),
      onlineOrders: (state.onlineOrders || []).map((o) => ({ ...o, items: Array.isArray(o.items) ? [...o.items] : [] })),
      spills: (state.spills || []).map((sp) => ({ ...sp })),
      staffNpcs: (state.staffNpcs || []).map((n) => ({
        id: n.id, kind: n.kind, name: n.name,
        x: Math.round(n.x), y: Math.round(n.y), homeX: n.homeX, homeY: n.homeY,
        dir: n.dir || 1, hand: n.hand || null, state: n.state || 'idle',
        targetId: n.targetId || null, targetX: n.targetX || n.homeX, targetY: n.targetY || n.homeY,
        timer: n.timer || 1.5,
      })),
      playersState: {
        host: cleanPlayer(state.players?.host),
        guest: cleanPlayer(state.players?.guest),
      },
      nextId,
      saveVersion: state.saveVersion || 0,
      savedAt: state.savedAt || 0,
    };
  }

  function saveGame(bumpVersion = true, immediateCloud = false, keepalive = false) {
    if (!activeRoomCode) return;
    try {
      const preview = buildSaveObject(false);
      const sig = computeSaveSig(preview);
      if (sig === lastSavedSig && !immediateCloud && !keepalive) return;
      const isEmptyFresh = !hasMeaningfulProgress(preview) && !localDirty;
      if (isEmptyFresh && !immediateCloud) return;
      const obj = bumpVersion ? buildSaveObject(true) : preview;
      lastSavedSig = sig;
      localStorage.setItem(getRoomSaveKey(activeRoomCode), JSON.stringify(obj));
      const cloudVerified = !CLOUD?.isEnabled() || cloudFetchDone || (CLOUD.wasLastFetchOk && CLOUD.wasLastFetchOk(activeRoomCode));
      const canPushCloud = CLOUD?.isEnabled() && cloudVerified && (isLeader() || bumpVersion);
      if (canPushCloud && !isEmptyFresh) {
        CLOUD.saveRoom(activeRoomCode, obj, immediateCloud, keepalive);
      }
    } catch {}
  }

  function applySaveObject(s) {
    if (!s || typeof s.money !== 'number') return false;
    const prevHostAct = state.players?.host?.active || false;
    const prevGuestAct = state.players?.guest?.active || false;
    state = createInitialState();
    state.day = s.day || 1;
    state.clockMinutes = typeof s.clockMinutes === 'number' ? s.clockMinutes : 480;
    state.isOpen = !!s.isOpen;
    state.dayEnded = !!s.dayEnded;
    state.money = s.money;
    state.totalEarned = s.totalEarned || 0;
    state.rating = s.rating || 4.3;
    state.reviews = s.reviews || 0;
    state.venueTier = s.venueTier || 1;
    if (Array.isArray(s.unlockedRecipes) && s.unlockedRecipes.length) {
      state.unlockedRecipes = s.unlockedRecipes.filter((id) => DATA.getRecipe(id));
    }
    state.upgrades = Array.isArray(s.upgrades) ? [...s.upgrades] : [];
    state.branches = Array.isArray(s.branches) ? [...s.branches] : [];
    state.dailySpecial = (s.dailySpecial && DATA.getRecipe(s.dailySpecial)) ? s.dailySpecial : pickDailySpecial(state.unlockedRecipes);
    state.combo = s.combo || 0;
    state.activeEvent = s.activeEvent ? { ...s.activeEvent } : null;
    state.dailyStats = s.dailyStats ? { ...freshDailyStats(), ...s.dailyStats } : freshDailyStats();
    state.passItems = Array.isArray(s.passItems) ? s.passItems.map((it) => ({ ...it })) : [];

    // Restore tables while preserving full DATA.TABLE_LAYOUT length
    if (Array.isArray(s.tables) && s.tables.length) {
      const byId = new Map(s.tables.map((t) => [t.id, t]));
      state.tables = DATA.TABLE_LAYOUT.map((lt) => {
        const savedT = byId.get(lt.id);
        return savedT ? { id: lt.id, status: savedT.status || 'empty', customerId: savedT.customerId || null } : { id: lt.id, status: 'empty', customerId: null };
      });
    }

    // Restore live customers (normalize Firebase-stripped empty arrays!)
    state.customers = Array.isArray(s.customers) ? s.customers.map((c) => ({
      ...c,
      orderItems: Array.isArray(c.orderItems) ? c.orderItems.map((it) => ({ ...it })) : [],
      companions: Array.isArray(c.companions) ? c.companions.map((cp) => ({ ...cp })) : [],
      _authX: c.x, _authY: c.y,
    })) : [];

    state.onlineOrders = Array.isArray(s.onlineOrders) ? s.onlineOrders.map((o) => ({
      ...o,
      items: Array.isArray(o.items) ? [...o.items] : [],
    })) : [];
    state.spills = Array.isArray(s.spills) ? s.spills.map((sp) => ({ ...sp })) : [];

    if (Array.isArray(s.staffNpcs) && s.staffNpcs.length) {
      state.staffNpcs = s.staffNpcs.map((n) => ({
        ...n,
        walking: false,
        bubble: null,
        _authX: n.x, _authY: n.y,
      }));
    }

    if (s.playersState) {
      for (const role of ['host', 'guest']) {
        const sp = s.playersState[role];
        if (sp && state.players[role]) {
          state.players[role].x = typeof sp.x === 'number' ? sp.x : state.players[role].x;
          state.players[role].y = typeof sp.y === 'number' ? sp.y : state.players[role].y;
          state.players[role].dir = sp.dir || 0;
          state.players[role].hand = sp.hand || null;
          state.players[role].handQuality = sp.handQuality || 90;
          state.players[role].handFrom = sp.handFrom || null;
          state.players[role].energy = typeof sp.energy === 'number' ? sp.energy : 100;
        }
      }
    }

    // Ensure nextId never collides with restored customer/order/spill IDs
    let maxNum = typeof s.nextId === 'number' ? s.nextId : 1;
    for (const arr of [state.customers, state.onlineOrders, state.spills]) {
      for (const item of arr) {
        const m = String(item.id || '').match(/(\d+)$/);
        if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10) + 1);
      }
    }
    nextId = Math.max(nextId, maxNum);

    state.saveVersion = s.saveVersion || 1;
    state.savedAt = s.savedAt || Date.now();
    state.players.host.active = prevHostAct;
    state.players.guest.active = prevGuestAct;
    const liveNote = state.customers.length || state.passItems.length
      ? ` • ${state.customers.length} müşteri, ${state.passItems.length} tezgah ürünü`
      : '';
    addLog(`💾 Oda ${activeRoomCode} yüklendi: Gün ${state.day} • ${DATA.formatTL(state.money)}${liveNote}`);
    return true;
  }

  async function loadFromCloudNow() {
    if (!CLOUD?.isEnabled() || !activeRoomCode) {
      return { ok: false, reason: 'Bulut bağlantısı aktif değil.' };
    }
    const cloudSave = await CLOUD.fetchRoom(activeRoomCode);
    if (!cloudSave) {
      return { ok: false, reason: `Oda ${activeRoomCode} için bulutta kayıt bulunamadı.` };
    }
    applySaveObject(cloudSave);
    ensureStaffNpcs();
    state.players[localRole].active = true;
    if (NET.isConnected()) state.players[partnerRole()].active = true;
    writeLocalOnly(activeRoomCode, buildSaveObject(false));
    lastSavedSig = computeSaveSig(buildSaveObject(false));
    if (isLeader()) {
      broadcastStateNow(true);
    } else if (NET.isConnected()) {
      NET.sendAction({ type: 'apply_cloud_save', _actor: localRole, cloudSave });
    }
    if (state.dayEnded) setTimeout(() => uiCbs.onDayEnd?.(state), 260);
    hudDirty = true;
    return {
      ok: true,
      day: state.day,
      money: state.money,
      customers: state.customers.length,
      passItems: state.passItems.length,
    };
  }

  function loadGame(code) {
    const targetCode = code || activeRoomCode;
    const s = readRoomSave(targetCode);
    if (!s) {
      state = createInitialState();
      return false;
    }
    return applySaveObject(s);
  }

  function resetSave(code) {
    const c = code || activeRoomCode;
    try { localStorage.removeItem(getRoomSaveKey(c)); } catch {}
    if (CLOUD?.isEnabled() && c) CLOUD.deleteRoom(c);
    if (!code || code === activeRoomCode) {
      state = createInitialState();
      lastSavedSig = '';
    }
  }
  function exportSaveJSON() { saveGame(false); return localStorage.getItem(getRoomSaveKey(activeRoomCode)) || '{}'; }
  function importSaveJSON(str) {
    try {
      const p = JSON.parse(str);
      if (typeof p.money !== 'number') return false;
      p.saveVersion = (state.saveVersion || 0) + 1;
      p.savedAt = Date.now();
      localStorage.setItem(getRoomSaveKey(activeRoomCode), JSON.stringify(p));
      loadGame(activeRoomCode);
      state.players[localRole].active = true;
      if (NET.isConnected()) state.players[partnerRole()].active = true;
      broadcastStateNow(true);
      return true;
    } catch { return false; }
  }

  // ================= INIT & LOOP =================
  function init(charRole, roomCode, cbs) {
    // Support legacy (role, cbs) signature gracefully too
    if (typeof roomCode === 'object' && roomCode !== null) { cbs = roomCode; roomCode = NET.getRoomCode() || '4829'; }
    localRole = charRole === 'guest' ? 'guest' : 'host';
    activeRoomCode = roomCode || NET.getRoomCode() || '4829';
    uiCbs = { ...uiCbs, ...(cbs || {}) };
    lastSavedSig = '';
    pendingAssignedRole = null;

    loadGame(activeRoomCode);
    ensureStaffNpcs();
    state.players.host.active = localRole === 'host' || NET.isConnected();
    state.players.guest.active = localRole === 'guest' || NET.isConnected();
    cloudFetchDone = !CLOUD?.isEnabled() || (CLOUD.wasLastFetchOk && CLOUD.wasLastFetchOk(activeRoomCode));
    localDirty = false;
    if (state.dayEnded) {
      setTimeout(() => uiCbs.onDayEnd?.(state), 260);
    }
    if (CLOUD?.isEnabled() && activeRoomCode) {
      CLOUD.fetchRoom(activeRoomCode).then((cloudSave) => {
        const fetchedOk = CLOUD.wasLastFetchOk ? CLOUD.wasLastFetchOk(activeRoomCode) : true;
        if (!fetchedOk) {
          notify('⚠️ Buluta geçici olarak ulaşılamadı — mevcut bulut kaydın korunuyor. İnternet gelince Ayarlar → ☁️ Buluttan Yükle basabilirsin.', 'error');
          return;
        }
        cloudFetchDone = true;
        if (!cloudSave || (!isLeader() && NET.isConnected())) return;
        const curObj = buildSaveObject(false);
        const curEmpty = !hasMeaningfulProgress(curObj);
        const cloudHasProgress = hasMeaningfulProgress(cloudSave);
        if ((curEmpty && cloudHasProgress) || isNewerSave(cloudSave, curObj)) {
          applySaveObject(cloudSave);
          ensureStaffNpcs();
          state.players[localRole].active = true;
          if (NET.isConnected()) state.players[partnerRole()].active = true;
          writeLocalOnly(activeRoomCode, buildSaveObject(false));
          lastSavedSig = computeSaveSig(buildSaveObject(false));
          broadcastStateNow(true);
          if (state.dayEnded) setTimeout(() => uiCbs.onDayEnd?.(state), 260);
          notify(`☁️ Oda ${activeRoomCode} bulut kaydı eşitlendi! (Gün ${state.day} • ${DATA.formatTL(state.money)})`, 'success');
          hudDirty = true;
        } else if (hasMeaningfulProgress(curObj) && isNewerSave(curObj, cloudSave)) {
          CLOUD.saveRoom(activeRoomCode, curObj, true, false);
        }
      }).catch(() => {});
    }
    const pr = partnerRole();
    remoteTarget = { x: state.players[pr].x, y: state.players[pr].y, dir: 0, walking: false };
    remoteHasSynced = false;
    guestActionSeq = 0;

    if (!listenersBound) {
      listenersBound = true;
      window.addEventListener('keydown', (e) => { if (e.target.tagName !== 'INPUT') keys[e.code] = true; });
      window.addEventListener('keyup', (e) => { keys[e.code] = false; });
      window.addEventListener('blur', () => { keys = {}; walkTarget = null; });
      window.addEventListener('beforeunload', () => saveGame(true, true, true));
      window.addEventListener('pagehide', () => saveGame(true, true, true));
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          saveGame(true, true, true);
        } else {
          lastFrame = performance.now();
          if (isLeader() && NET.isConnected()) broadcastStateNow(false, true);
        }
      });
    }

    NET.setCallbacks({
      onConnected: (m) => {
        const pName = partnerRole() === 'host' ? 'Fatih' : 'Doğa';
        state.players[partnerRole()].active = true;
        if (m === 'leader') {
          addLog(`❤️ ${pName} Oda ${activeRoomCode}'e katıldı!`);
          notify(`${pName} odaya katıldı! ❤️`, 'success');
          AUDIO.playLevelUp();
          lastSentLogVersion = 0;
          broadcastStateNow(true);
          const me = getLocalPlayer();
          NET.sendPosition(me.x, me.y, me.dir, me.walking, me.hand, true, me.activity);
          NET.sendMusic(AUDIO.isMusicEnabled(), localRole);
        } else {
          notify(`Oda ${activeRoomCode}'e bağlandın! ❤️`, 'success');
          AUDIO.playLevelUp();
          NET.sendAction({ type: 'request_sync', _actor: localRole, localSave: readRoomSave(activeRoomCode) });
          const me = getLocalPlayer();
          NET.sendPosition(me.x, me.y, me.dir, me.walking, me.hand, true, me.activity);
        }
        hudDirty = true;
      },
      onDisconnected: () => {
        state.players[partnerRole()].active = false;
        saveGame(false);
        notify('Ortak odadan ayrıldı (ilerleme korundu).', 'info');
        hudDirty = true;
      },
      onBecameLeader: () => {
        state.players[partnerRole()].active = false;
        saveGame(true);
        notify(`👑 Oda ${activeRoomCode} liderliği sana geçti — kesintisiz devam!`, 'success');
        hudDirty = true;
      },
      onRemotePos: (msg) => {
        remoteTarget = { x: msg.x, y: msg.y, dir: msg.d || 0, walking: !!msg.w };
        lastRemotePosAt = performance.now();
        const prKey = partnerRole();
        const remote = state.players[prKey];
        if (remote && !remoteHasSynced) {
          remoteHasSynced = true;
          remote.x = msg.x; remote.y = msg.y; remote.dir = msg.d || 0;
        }
        if (remote) {
          remote.active = true;
          if (!isLeader()) remote.hand = msg.h;
          if ('a' in msg) remote.activity = msg.a || null;
        }
      },
      onStateSync: (s) => { if (!isLeader()) applyRemoteState(s); },
      onPeerAction: (a) => { if (isLeader()) executeAction(a, a._actor || partnerRole()); },
      onEmote: (who, e) => RENDERER.spawnEmote(who, e),
      onFx: (fx) => {
        if (fx.kind === 'float') RENDERER.spawnFloat(fx.x, fx.y, fx.text, fx.color);
        else if (fx.kind === 'toast') notify(fx.msg, fx.tone || 'info');
        else if (fx.kind === 'sfx' && AUDIO[fx.name]) AUDIO[fx.name]();
      },
      onPing: () => { hudDirty = true; },
      onActivity: (who, act) => {
        if (state.players[who]) {
          state.players[who].activity = act || null;
          hudDirty = true;
        }
      },
      onMusicSync: (enabled, who) => {
        AUDIO.setMusicEnabled(enabled);
        uiCbs.onMusicSynced?.(enabled, who);
        const name = who === 'host' ? 'Fatih' : 'Doğa';
        notify(`🎵 ${name} yılbaşı müziğini ${enabled ? 'başlattı' : 'duraklattı'}.`, 'info');
      },
    });

    if (NET.isConnected()) {
      state.players[partnerRole()].active = true;
      if (isLeader()) {
        lastSentLogVersion = 0;
        broadcastStateNow(true);
        const me = getLocalPlayer();
        NET.sendPosition(me.x, me.y, me.dir, me.walking, me.hand, true, me.activity);
      } else {
        NET.sendAction({ type: 'request_sync', _actor: localRole, localSave: readRoomSave(activeRoomCode) });
        const me = getLocalPlayer();
        NET.sendPosition(me.x, me.y, me.dir, me.walking, me.hand, true, me.activity);
      }
    }

    if (!running) {
      running = true;
      lastFrame = performance.now();
      requestAnimationFrame(loop);
    }
  }

  function applyRemoteState(s) {
    if (s.assignedRole && (s.assignedRole === 'host' || s.assignedRole === 'guest') && s.assignedRole !== localRole) {
      localRole = s.assignedRole;
      notify(`👩‍🍳 Otomatik şef eşleşmesi: ${localRole === 'host' ? 'Fatih' : 'Doğa'} olarak devam ediyorsun.`, 'info');
    }
    const myPl = state.players[localRole];
    const lx = myPl.x, ly = myPl.y, lw = myPl.walking, ld = myPl.dir;
    const prevHand = myPl.hand, prevHandQ = myPl.handQuality, prevHandFrom = myPl.handFrom, prevEnergy = myPl.energy;
    const wasDayEnded = state.dayEnded;

    const prevNpcPos = new Map();
    for (const on of state.staffNpcs || []) prevNpcPos.set(on.id, { x: on.x, y: on.y });
    const nextStaffNpcs = (s.staffNpcs || []).map((nn) => {
      const prev = prevNpcPos.get(nn.id);
      if (prev && Math.hypot(nn.x - prev.x, nn.y - prev.y) < 180) {
        return { ...nn, _authX: nn.x, _authY: nn.y, x: prev.x, y: prev.y };
      }
      return { ...nn, _authX: nn.x, _authY: nn.y };
    });

    const prevCustPos = new Map();
    for (const oc of state.customers || []) prevCustPos.set(oc.id, { x: oc.x, y: oc.y });
    const nextCustomers = (s.customers || []).map((nc) => {
      const prev = prevCustPos.get(nc.id);
      const authX = nc.x, authY = nc.y;
      if (prev && Math.hypot(authX - prev.x, authY - prev.y) < 180) {
        return { ...nc, _authX: authX, _authY: authY, x: prev.x, y: prev.y };
      }
      return { ...nc, _authX: authX, _authY: authY };
    });

    Object.assign(state, {
      day: s.day, clockMinutes: s.clockMinutes, isOpen: s.isOpen, dayEnded: s.dayEnded, paused: !!s.paused, pausedBy: s.pausedBy || null,
      money: s.money, totalEarned: s.totalEarned, rating: s.rating, reviews: s.reviews,
      venueTier: s.venueTier, unlockedRecipes: s.unlockedRecipes, upgrades: s.upgrades,
      branches: s.branches, passItems: s.passItems, tables: s.tables, customers: nextCustomers,
      onlineOrders: s.onlineOrders, spills: s.spills || [], staffNpcs: nextStaffNpcs, dailySpecial: s.dailySpecial,
      combo: s.combo || 0, activeEvent: s.activeEvent, dailyStats: s.dailyStats,
      saveVersion: s.saveVersion || state.saveVersion || 1,
      savedAt: s.savedAt || Date.now(),
    });
    if (Array.isArray(s.logs)) state.logs = s.logs;

    // Apply both players from authoritative state
    state.players.host.hand = s.hostHand;
    state.players.host.handQuality = s.hostHandQuality ?? 90;
    state.players.host.handFrom = s.hostHandFrom ?? null;
    if (typeof s.hostEnergy === 'number') state.players.host.energy = s.hostEnergy;
    state.players.guest.hand = s.guestHand;
    state.players.guest.handQuality = s.guestHandQuality ?? 90;
    state.players.guest.handFrom = s.guestHandFrom ?? null;
    if (typeof s.guestEnergy === 'number') state.players.guest.energy = s.guestEnergy;

    // Keep local Peer's optimistic prediction if Leader hasn't acked our latest seq yet
    const ackSeq = typeof s.ackSeq === 'number' ? s.ackSeq : guestActionSeq;
    const keepPrediction = ackSeq < guestActionSeq && (performance.now() - guestLastActionAt) < 1600 && !s.dayEnded;
    const meNow = state.players[localRole];
    if (keepPrediction) {
      meNow.hand = prevHand; meNow.handQuality = prevHandQ; meNow.handFrom = prevHandFrom; meNow.energy = prevEnergy;
    }
    meNow.x = lx; meNow.y = ly; meNow.walking = lw; meNow.dir = ld;
    state.players.host.active = true;
    state.players.guest.active = true;

    // Persist latest room progress on Peer's browser too so Peer can resume solo anytime!
    saveGame(false);

    if (s.dayEnded && !wasDayEnded) uiCbs.onDayEnd?.(state);
    if (!s.dayEnded && wasDayEnded) uiCbs.onDayStarted?.(state);
    hudDirty = true;
    uiCbs.onStateSynced?.(state);
  }

  function broadcastStateNow(includeLogs = false, priority = true) {
    if (!isLeader() || !NET.isConnected()) return;
    const sendLogs = includeLogs || logVersion !== lastSentLogVersion;
    const payload = {
      ackSeq: lastGuestAckSeq,
      saveVersion: state.saveVersion || 1,
      savedAt: state.savedAt || Date.now(),
      assignedRole: pendingAssignedRole,
      day: state.day, clockMinutes: Math.round(state.clockMinutes * 10) / 10, isOpen: state.isOpen, dayEnded: state.dayEnded, paused: !!state.paused, pausedBy: state.pausedBy || null,
      money: state.money, totalEarned: state.totalEarned, rating: state.rating, reviews: state.reviews,
      venueTier: state.venueTier, unlockedRecipes: state.unlockedRecipes, upgrades: state.upgrades,
      branches: state.branches, passItems: state.passItems, tables: state.tables,
      customers: state.customers.map((c) => ({
        id: c.id, name: c.name, partySize: c.partySize || 1, companions: c.companions || [],
        appearance: c.appearance, isVip: c.isVip, isCritic: c.isCritic, prefersBar: c.prefersBar,
        tableId: c.tableId, x: Math.round(c.x), y: Math.round(c.y), targetX: Math.round(c.targetX || 0), targetY: Math.round(c.targetY || 0),
        state: c.state, orderItems: c.orderItems, patience: Math.round(c.patience * 10) / 10, maxPatience: c.maxPatience,
        billTotal: c.billTotal,
      })),
      onlineOrders: state.onlineOrders, spills: state.spills,
      staffNpcs: (state.staffNpcs || []).map((n) => ({
        id: n.id, kind: n.kind, name: n.name, x: Math.round(n.x), y: Math.round(n.y),
        homeX: n.homeX, homeY: n.homeY, dir: n.dir, walking: !!n.walking, hand: n.hand || null,
        state: n.state, bubble: n.bubble || null,
      })),
      dailySpecial: state.dailySpecial,
      combo: state.combo, activeEvent: state.activeEvent, dailyStats: state.dailyStats,
      hostHand: state.players.host.hand, hostHandQuality: state.players.host.handQuality, hostHandFrom: state.players.host.handFrom,
      guestHand: state.players.guest.hand, guestHandQuality: state.players.guest.handQuality, guestHandFrom: state.players.guest.handFrom,
      hostEnergy: Math.round(state.players.host.energy ?? 100), guestEnergy: Math.round(state.players.guest.energy ?? 100),
    };
    if (sendLogs) {
      payload.logs = state.logs;
      lastSentLogVersion = logVersion;
    }
    const now = performance.now();
    if (!priority && !sendLogs) {
      const quickSig = `${payload.ackSeq}|${Math.floor(payload.clockMinutes)}|${payload.money}|${payload.customers.length}|${payload.spills.length}|${payload.hostHand}|${payload.guestHand}|${payload.hostEnergy}|${payload.guestEnergy}|${payload.isOpen}|${payload.paused}`;
      if (quickSig === lastStateHash && now - lastForceSyncAt < 1200 && payload.customers.length === 0) return;
      lastStateHash = quickSig;
    }
    lastForceSyncAt = now;
    NET.sendState(payload, priority);
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    updateLocalMovement(dt);
    updateRemoteInterp(dt);
    computeNearestTarget();

    saveAccum += dt;
    if (saveAccum >= 3.5) {
      saveAccum = 0;
      saveGame(true, false);
    }
    if (isLeader()) {
      updateSimulation(dt);
      stateSyncAccum += dt;
      const syncRate = state.isOpen ? 0.18 : 0.75;
      if (stateSyncAccum >= syncRate) {
        stateSyncAccum = 0;
        broadcastStateNow(false, false);
      }
    } else {
      // Smooth 60fps visual prediction on Guest (zero choppy 250ms jumps!)
      if (state.isOpen && !state.dayEnded && !state.paused) {
        state.clockMinutes += dt * 2.7;
      }
      const cf = 1 - Math.exp(-14 * dt);
      for (const c of state.customers) {
        if (c.state === 'walking_in') {
          const dx = c.targetX - c.x, dy = c.targetY - c.y;
          const d = Math.hypot(dx, dy);
          if (d > 3) { c.x += (dx / d) * 155 * dt; c.y += (dy / d) * 155 * dt; }
        } else if (typeof c._authX === 'number') {
          c.x += (c._authX - c.x) * cf;
          c.y += (c._authY - c.y) * cf;
        }
        if (!state.paused && ['in_queue', 'waiting_order', 'waiting_food', 'waiting_bill'].includes(c.state)) {
          c.patience = Math.max(0, c.patience - dt);
        }
      }
      for (const n of state.staffNpcs || []) {
        if (typeof n._authX === 'number') {
          n.x += (n._authX - n.x) * cf;
          n.y += (n._authY - n.y) * cf;
        }
      }
    }

    posSyncAccum += dt;
    const posInterval = NET.getPing() > 120 ? 0.075 : 0.05;
    if (posSyncAccum >= posInterval) {
      posSyncAccum = 0;
      const me = getLocalPlayer();
      NET.sendPosition(me.x, me.y, me.dir, me.walking, me.hand, false, me.activity);
    }

    RENDERER.render(state, localRole, nearestTarget, now / 1000, dt);

    hudAccum += dt;
    if (hudDirty || hudAccum >= 0.25) {
      hudAccum = 0;
      hudDirty = false;
      uiCbs.onHudRefresh?.(state, nearestTarget);
    }

    requestAnimationFrame(loop);
  }

  function updateLocalMovement(dt) {
    const anyModal = Array.from(document.querySelectorAll('.modal-overlay')).some((m) => !m.classList.contains('hidden'));
    const me = getLocalPlayer();
    if (anyModal || state.paused || state.dayEnded) { walkTarget = null; me.walking = false; return; }

    let dx = 0, dy = 0;
    if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) dx += 1;

    const baseSpd = state.upgrades.includes('speed_shoes') ? 285 : 235;
    const en = me.energy ?? 100;
    const enMult = en < 10 ? 0.64 : en < 30 ? 0.76 : en >= 80 ? 1.07 : 1.0;
    const spd = baseSpd * enMult;

    if (dx || dy) {
      walkTarget = null; // Keyboard immediately takes over
      const len = Math.hypot(dx, dy);
      dx /= len; dy /= len;
      me.x = Math.max(28, Math.min(WORLD_W - 28, me.x + dx * spd * dt));
      me.y = Math.max(104, Math.min(WORLD_H - 26, me.y + dy * spd * dt));
      if (dx !== 0) me.dir = dx > 0 ? 1 : -1;
      me.walking = true;
    } else if (walkTarget) {
      const tx = Math.max(28, Math.min(WORLD_W - 28, walkTarget.x));
      const ty = Math.max(104, Math.min(WORLD_H - 26, walkTarget.y));
      const wdx = tx - me.x, wdy = ty - me.y;
      const dist = Math.hypot(wdx, wdy);
      const stopR = walkTarget.stopDist || 12;
      if (dist <= stopR) {
        const cb = walkTarget.onArrive;
        walkTarget = null;
        me.walking = false;
        if (cb) cb();
      } else {
        const step = Math.min(dist, spd * dt);
        me.x += (wdx / dist) * step;
        me.y += (wdy / dist) * step;
        if (Math.abs(wdx) > 2) me.dir = wdx > 0 ? 1 : -1;
        me.walking = true;
      }
    } else {
      me.walking = false;
    }
  }

  function updateRemoteInterp(dt) {
    const remote = state.players[localRole === 'host' ? 'guest' : 'host'];
    if (!remote) return;
    const dx = remoteTarget.x - remote.x;
    const dy = remoteTarget.y - remote.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 260) {
      remote.x = remoteTarget.x;
      remote.y = remoteTarget.y;
    } else {
      const f = 1 - Math.exp(-18 * dt);
      remote.x += dx * f;
      remote.y += dy * f;
    }
    remote.dir = remoteTarget.dir;
    const staleIdle = performance.now() - lastRemotePosAt > 240 && dist < 2;
    remote.walking = staleIdle ? false : (remoteTarget.walking || dist > 2.5);
  }

  function computeNearestTarget() {
    const me = getLocalPlayer();
    let best = null, bestD = 90;
    for (const sp of state.spills || []) {
      const d = Math.hypot(me.x - sp.x, me.y - sp.y);
      if (d < 68 && d < bestD) { bestD = d; best = { kind: 'spill', data: sp }; }
    }
    for (const st of DATA.STATIONS) {
      const d = Math.hypot(me.x - (st.x + st.w / 2), me.y - (st.y + st.h / 2));
      if (d < bestD) { bestD = d; best = { kind: 'station', data: st }; }
    }
    for (const l of DATA.TABLE_LAYOUT) {
      if (state.venueTier < l.minTier) continue;
      const cx = l.isBarSeat ? l.x + 28 : l.x + 52;
      const cy = l.isBarSeat ? l.y + 24 : l.y + 38;
      const d = Math.hypot(me.x - cx, me.y - cy);
      if (d < bestD) { bestD = d; best = { kind: 'table', data: l }; }
    }
    nearestTarget = best;
  }

  // ================= HOST SIMULATION =================
  function updateSimulation(dt) {
    if (!state.isOpen || state.dayEnded || state.paused) return;
    const tier = getTierData();
    state.clockMinutes += dt * 2.7;

    const hour = Math.floor(state.clockMinutes / 60);
    // Chef Energy & Fatigue drain while shop is open
    const nightDrainMult = hour >= 22 ? 1.25 : 1.0;
    for (const rKey of ['host', 'guest']) {
      const pl = state.players[rKey];
      if (!pl || (rKey === 'guest' && !pl.active)) continue;
      if (typeof pl.energy !== 'number') pl.energy = 100;
      const prevEn = pl.energy;
      const drain = (pl.walking ? 0.52 : 0.11) * nightDrainMult * dt;
      pl.energy = Math.max(0, pl.energy - drain);
      if (prevEn >= 28 && pl.energy < 28) {
        emitToast('😴 Yoruldun! Elindeki yemek veya içeceği F tuşuyla ye/iç!', 'warn', rKey);
        addLog(`😴 ${pl.name} yorulmaya başladı — bir şeyler yiyip içerek enerji toplayabilir!`);
      }
    }
    if (hour < 11) state.activeEvent = '🌅 Sabah Kahvaltı, Tost & Menemen Saati';
    else if (hour >= 12 && hour < 15) state.activeEvent = state.venueTier >= 2 ? '🛵 Öğle Servisi & Online Yoğunluk' : '🍽️ Öğle Kahve & Bistro Saati';
    else if (hour >= 22 && state.venueTier >= 3) state.activeEvent = '🌙 Gece Yarısı Bar & Lounge Mesaisi (+%35 Bahşiş!)';
    else if (hour >= 19 && state.venueTier >= 3) state.activeEvent = '🍸 Akşam Neon Bar & Kokteyl Saati (+%20 Bahşiş)';
    else state.activeEvent = null;

    if (state.clockMinutes >= tier.closeHour * 60) {
      if (state.customers.length === 0 && state.onlineOrders.filter((o) => o.status !== 'delivered').length === 0) {
        finishDay();
        return;
      }
    } else {
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        trySpawnCustomerToQueue();
        const hasMkt = state.upgrades.includes('marketing_campaign');
        const hasMus = state.upgrades.includes('acoustic_music');
        const lateBoost = hour >= 22 && state.venueTier >= 3 ? 1.2 : 0;
        spawnTimer = Math.max(5.0, 12.2 - state.venueTier * 1.05 - (hasMkt ? 1.8 : 0) - (hasMus ? 1.0 : 0) - lateBoost) + Math.random() * 2.8;
      }
      if (state.venueTier >= 2 && hour < 23) {
        onlineSpawnTimer -= dt;
        if (onlineSpawnTimer <= 0) {
          trySpawnOnlineOrder();
          onlineSpawnTimer = (state.upgrades.includes('marketing_campaign') ? 15 : 22) + Math.random() * 8;
        }
      }
      // Occasional floor spill during active service
      if (state.customers.length >= 2 && state.spills.length < 2) {
        spillTimer -= dt;
        if (spillTimer <= 0) {
          spillTimer = 28 + Math.random() * 20;
          const sx = 160 + Math.random() * 680;
          const sy = 370 + Math.random() * 140;
          state.spills.push({ id: 'sp_' + nextId++, x: Math.round(sx), y: Math.round(sy), kind: hour >= 20 ? 'drink' : 'coffee' });
          addLog('💧 Salonda yere içecek döküldü! Tıklayıp paspasla temizle.');
          broadcastStateNow(false);
        }
      }
    }

    ensureStaffNpcs();
    updateStaffNpcs(dt);
    updateCustomers(dt);
    updateOnlineOrders(dt);
  }

  // ================= LIVING HUMAN STAFF & MOTHER HELPERS (v5.0) =================
  function ensureStaffNpcs() {
    if (!Array.isArray(state.staffNpcs)) state.staffNpcs = [];
    const want = [];
    if (state.upgrades.includes('busboy_staff')) {
      want.push({ id: 'cleaner', kind: 'cleaner', name: 'Temizlikçi', homeX: 118, homeY: 142 });
    }
    if (state.upgrades.includes('waiter_staff')) {
      want.push({ id: 'waiter', kind: 'waiter', name: 'Garson', homeX: 355, homeY: 226 });
    }
    if (state.upgrades.includes('cashier_staff')) {
      want.push({ id: 'cashier', kind: 'cashier', name: 'Kasiyer', homeX: 474, homeY: 146 });
    }
    if (state.upgrades.includes('barista_staff')) {
      want.push({ id: 'barista', kind: 'barista', name: 'İçecekçi', homeX: 646, homeY: 118 });
    }
    if (state.upgrades.includes('chef_staff')) {
      want.push({ id: 'chef', kind: 'chef', name: 'Yardımcı Aşçı', homeX: 416, homeY: 118 });
    }
    if (state.upgrades.includes('vip_host_staff')) {
      want.push({ id: 'vip_host', kind: 'vip_host', name: 'VIP Şef Garson', homeX: 610, homeY: 226 });
    }
    // FREE family helpers unlocked from Yönetim -> Aile tab (available at Tier 2+)
    if (state.upgrades.includes('mom_gulsemin_help')) {
      want.push({ id: 'mom_gulsemin', kind: 'mom_gulsemin', name: 'Gülsemin Hn.', homeX: 90, homeY: 114 });
    }
    if (state.upgrades.includes('mom_nurten_help')) {
      want.push({ id: 'mom_nurten', kind: 'mom_nurten', name: 'Nurten Hn.', homeX: 170, homeY: 114 });
    }
    const wantIds = new Set(want.map((w) => w.id));
    state.staffNpcs = state.staffNpcs.filter((n) => wantIds.has(n.id));
    for (const w of want) {
      if (!state.staffNpcs.some((n) => n.id === w.id)) {
        state.staffNpcs.push({
          id: w.id, kind: w.kind, name: w.name,
          x: w.homeX, y: w.homeY, homeX: w.homeX, homeY: w.homeY,
          dir: 1, walking: false, hand: null, state: 'idle',
          targetId: null, targetX: w.homeX, targetY: w.homeY,
          timer: 1.5 + Math.random() * 2.5, bubble: null,
        });
      }
    }
  }

  function moveNpcToward(npc, tx, ty, spd, dt) {
    const dx = tx - npc.x, dy = ty - npc.y;
    const d = Math.hypot(dx, dy);
    if (d <= 8) {
      npc.x = tx; npc.y = ty; npc.walking = false;
      return true;
    }
    const step = Math.min(d, spd * dt);
    npc.x += (dx / d) * step;
    npc.y += (dy / d) * step;
    if (Math.abs(dx) > 1.5) npc.dir = dx > 0 ? 1 : -1;
    npc.walking = true;
    return false;
  }

  function pickNeededMomPrep(preferIdx, selfNpc) {
    // 6 önemli doğrama/hazırlık malzemesi: Sucuk, Sebze (Biber/Domates), Patates, Mantar, Açılmış Hamur, Küp Tavuk
    const prepPool = ['sliced_sucuk', 'chopped_veg', 'cut_fries', 'sliced_mushroom', 'rolled_dough', 'diced_chicken'];
    const countOnPass = (ingId) => state.passItems.filter((pi) => (typeof pi === 'string' ? pi : pi.item) === ingId).length;
    const isBusyByOther = (ingId) => (state.staffNpcs || []).some((o) => o !== selfNpc && (o.targetId === ingId || o.hand === ingId));
    // Önce bekleyen müşterilerin siparişlerindeki eksik ön-hazırlık malzemelerine öncelik ver
    for (const c of state.customers) {
      if (c.state !== 'waiting_food') continue;
      for (const it of c.orderItems || []) {
        if (it.served) continue;
        const r = DATA.getRecipe(it.recipeId);
        if (!r || !r.ingredients) continue;
        for (const ingId of r.ingredients) {
          if (prepPool.includes(ingId) && countOnPass(ingId) === 0 && !isBusyByOther(ingId)) {
            return ingId;
          }
        }
      }
    }
    // Siparişte yoksa 6 malzemeden tezgahta henüz olmayanları rastgele seç
    const missing = prepPool.filter((id) => countOnPass(id) === 0 && !isBusyByOther(id));
    if (missing.length > 0) {
      return missing[Math.floor(Math.random() * missing.length)];
    }
    // Hepsinden varsa bile ihtiyaç halinde 6'ya tamamlayacak şekilde rastgele seç
    const notBusy = prepPool.filter((id) => !isBusyByOther(id));
    const pool = notBusy.length ? notBusy : prepPool;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function updateStaffNpcs(dt) {
    for (const npc of state.staffNpcs || []) {
      if (npc.kind === 'cleaner') {
        if (npc.state === 'idle') {
          npc.bubble = null;
          if (state.spills.length > 0) {
            const sp = state.spills[0];
            npc.state = 'to_spill'; npc.targetId = sp.id; npc.targetX = sp.x; npc.targetY = sp.y;
            npc.bubble = '🧹 Paspas';
          } else {
            const dirty = state.tables.find((t) => t.status === 'dirty');
            if (dirty) {
              const l = DATA.TABLE_LAYOUT.find((x) => x.id === dirty.id);
              npc.state = 'to_dirty'; npc.targetId = dirty.id;
              npc.targetX = l.isBarSeat ? l.x + 28 : l.x + 52;
              npc.targetY = l.isBarSeat ? l.y + 34 : l.y + 62;
              npc.bubble = '🍽️ Topluyor';
            } else {
              moveNpcToward(npc, npc.homeX, npc.homeY, 165, dt);
            }
          }
        } else if (npc.state === 'to_spill') {
          const sp = state.spills.find((s) => s.id === npc.targetId);
          if (!sp) { npc.state = 'idle'; continue; }
          if (moveNpcToward(npc, sp.x, sp.y, 215, dt)) {
            const idx = state.spills.findIndex((s) => s.id === sp.id);
            if (idx !== -1) {
              state.spills.splice(idx, 1);
              state.money += 45; state.totalEarned += 45; state.dailyStats.bonusIncome += 45;
              emitSfx('playMop');
              emitFloat(sp.x, sp.y - 16, '🧹 Tertemiz! +₺45', '#38bdf8');
              addLog('🧹 Temizlik görevlisi yerdeki döküntüyü paspasladı (+₺45).');
            }
            npc.state = 'idle'; npc.bubble = null;
          }
        } else if (npc.state === 'to_dirty') {
          const tbl = state.tables.find((t) => t.id === npc.targetId && t.status === 'dirty');
          if (!tbl) { npc.state = 'idle'; continue; }
          if (moveNpcToward(npc, npc.targetX, npc.targetY, 215, dt)) {
            tbl.status = 'empty';
            npc.hand = 'dirty_plate';
            npc.state = 'to_sink'; npc.bubble = '🫧 Lavaboya';
            emitSfx('playChop');
          }
        } else if (npc.state === 'to_sink') {
          if (moveNpcToward(npc, 65, 146, 215, dt)) {
            npc.hand = null;
            npc.state = 'idle'; npc.bubble = null;
            emitSfx('playPour');
            emitFloat(65, 132, '🫧 Yıkandı!', '#4cc9f0');
          }
        }
      } else if (npc.kind === 'waiter' || npc.kind === 'vip_host') {
        if (npc.state === 'idle') {
          npc.bubble = null;
          const isClaimedByOtherWaiter = (cid) => (state.staffNpcs || []).some((o) => o !== npc && (o.kind === 'waiter' || o.kind === 'vip_host') && o.targetId === cid);
          const orderCust = state.customers.find((c) => c.state === 'waiting_order' && c.tableId && !isClaimedByOtherWaiter(c.id));
          if (orderCust) {
            const l = DATA.TABLE_LAYOUT.find((x) => x.id === orderCust.tableId);
            npc.state = 'to_order'; npc.targetId = orderCust.id;
            npc.targetX = l.isBarSeat ? l.x + 28 : l.x + 52;
            npc.targetY = l.isBarSeat ? l.y + 34 : l.y + 66;
            npc.bubble = '📖 Menü';
            continue;
          }
          let pickIdx = -1, serveCust = null;
          for (let i = 0; i < state.passItems.length; i++) {
            const pi = state.passItems[i];
            const itemId = typeof pi === 'string' ? pi : pi.item;
            const c = state.customers.find((x) => x.state === 'waiting_food' && !isClaimedByOtherWaiter(x.id) && x.orderItems.some((it) => !it.served && it.recipeId === itemId));
            if (c) { pickIdx = i; serveCust = c; break; }
          }
          if (pickIdx !== -1 && serveCust) {
            npc.state = 'to_pass'; npc.targetId = serveCust.id;
            npc.bubble = '🍽️ Servise';
            continue;
          }
          moveNpcToward(npc, npc.homeX, npc.homeY, 165, dt);
        } else if (npc.state === 'to_order') {
          const c = state.customers.find((x) => x.id === npc.targetId && x.state === 'waiting_order');
          if (!c) { npc.state = 'idle'; continue; }
          if (moveNpcToward(npc, npc.targetX, npc.targetY, 225, dt)) {
            c.state = 'waiting_food';
            c.patience = Math.min(c.maxPatience, c.patience + 22);
            emitSfx('playOrderBell');
            emitFloat(c.x, c.y - 28, '🧾 Garson Sipariş Aldı!', '#4cc9f0');
            addLog(`🧾 Garson, Masa ${c.tableId} siparişini mutfağa iletti!`);
            npc.state = 'idle'; npc.bubble = null;
          }
        } else if (npc.state === 'to_pass') {
          if (moveNpcToward(npc, 258, 146, 225, dt)) {
            const c = state.customers.find((x) => x.id === npc.targetId && x.state === 'waiting_food');
            const idx = c ? state.passItems.findIndex((pi) => {
              const id = typeof pi === 'string' ? pi : pi.item;
              return c.orderItems.some((it) => !it.served && it.recipeId === id);
            }) : -1;
            if (!c || idx === -1) { npc.state = 'idle'; continue; }
            const picked = state.passItems.splice(idx, 1)[0];
            npc.hand = typeof picked === 'string' ? picked : picked.item;
            npc.handQuality = typeof picked === 'string' ? 90 : (picked.quality || 90);
            const l = DATA.TABLE_LAYOUT.find((x) => x.id === c.tableId);
            npc.targetX = l.isBarSeat ? l.x + 28 : l.x + 52;
            npc.targetY = l.isBarSeat ? l.y + 34 : l.y + 66;
            npc.state = 'to_serve'; npc.bubble = '🍽️ Götürüyor';
          }
        } else if (npc.state === 'to_serve') {
          if (!npc.hand) { npc.state = 'idle'; npc.bubble = null; continue; }
          let c = state.customers.find((x) => x.id === npc.targetId && x.state === 'waiting_food' && x.orderItems.some((it) => !it.served && it.recipeId === npc.hand));
          if (!c) {
            // Re-route to another table needing this dish, or return safely to pass counter!
            const alt = state.customers.find((x) => x.state === 'waiting_food' && x.tableId && x.orderItems.some((it) => !it.served && it.recipeId === npc.hand));
            if (alt) {
              const al = DATA.TABLE_LAYOUT.find((x) => x.id === alt.tableId);
              npc.targetId = alt.id;
              npc.targetX = al.isBarSeat ? al.x + 28 : al.x + 52;
              npc.targetY = al.isBarSeat ? al.y + 34 : al.y + 66;
              c = alt;
            } else {
              if (state.passItems.length < 6) {
                state.passItems.push({ item: npc.hand, quality: npc.handQuality || 90, by: 'waiter' });
              }
              npc.hand = null; npc.state = 'idle'; npc.bubble = null;
              continue;
            }
          }
          if (moveNpcToward(npc, npc.targetX, npc.targetY, 225, dt)) {
            const match = c.orderItems.find((it) => !it.served && it.recipeId === npc.hand);
            if (match) {
              match.served = true;
              c.qualitySum += npc.handQuality || 90;
              emitSfx('playDing');
              emitFloat(c.x, c.y - 26, '🧾 Afiyet olsun!', '#fde68a');
              if (c.orderItems.every((it) => it.served)) { c.state = 'eating'; c.eatTimer = 7.0; }
              hudDirty = true;
            } else if (state.passItems.length < 6) {
              state.passItems.push({ item: npc.hand, quality: npc.handQuality || 90, by: 'waiter' });
            }
            npc.hand = null; npc.state = 'idle'; npc.bubble = null;
          }
        }
      } else if (npc.kind === 'cashier') {
        moveNpcToward(npc, npc.homeX, npc.homeY, 175, dt);
        npc.timer -= dt;
        if (npc.timer <= 0) {
          npc.timer = 1.0;
          npc.bubble = null;
          const billCust = state.customers.find((c) => c.state === 'waiting_bill');
          if (billCust) {
            npc.bubble = '💳 Hesap!';
            executeAction({ type: 'collect_bill', customerId: billCust.id }, 'cashier');
            continue;
          }
          const qCust = state.customers.find((c) => c.state === 'in_queue');
          if (qCust) {
            const hasSeat = state.tables.some((t) => {
              const l = DATA.TABLE_LAYOUT.find((x) => x.id === t.id);
              return l && l.minTier <= state.venueTier && t.status === 'empty' && ((qCust.partySize || 1) < 2 || !l.isBarSeat);
            });
            if (hasSeat) {
              npc.bubble = '🪑 Hoş geldiniz!';
              executeAction({ type: 'seat_customer', customerId: qCust.id }, 'cashier');
            }
          }
        }
      } else if (npc.kind === 'mom_gulsemin' || npc.kind === 'mom_nurten') {
        const isGulsemin = npc.kind === 'mom_gulsemin';
        if (npc.state === 'idle') {
          npc.bubble = null;
          moveNpcToward(npc, npc.homeX, npc.homeY, 155, dt);
          npc.timer -= dt;
          if (npc.timer <= 0) {
            npc.timer = 2.6 + Math.random() * 2.2;
            if (state.passItems.length < 6) {
              const nextIng = pickNeededMomPrep(isGulsemin ? 0 : 1, npc);
              if (nextIng) {
                npc.targetId = nextIng;
                npc.state = 'to_fridge';
                npc.bubble = '❄️ Dolaptan';
              }
            }
          }
        } else if (npc.state === 'to_fridge') {
          if (moveNpcToward(npc, isGulsemin ? 64 : 84, 108, 165, dt)) {
            npc.state = 'to_prep';
            npc.bubble = '🔪 Doğruyor';
          }
        } else if (npc.state === 'to_prep') {
          if (moveNpcToward(npc, isGulsemin ? 154 : 188, 108, 165, dt)) {
            npc.state = 'chopping';
            npc.timer = 1.35;
          }
        } else if (npc.state === 'chopping') {
          npc.walking = false;
          npc.timer -= dt;
          if (npc.timer <= 0) {
            npc.hand = npc.targetId || (isGulsemin ? 'sliced_sucuk' : 'chopped_veg');
            npc.state = 'to_pass';
            npc.bubble = '❤️ Tezgaha';
          }
        } else if (npc.state === 'to_pass') {
          if (moveNpcToward(npc, isGulsemin ? 225 : 275, 146, 170, dt)) {
            if (npc.hand && state.passItems.length < 6) {
              state.passItems.push({ item: npc.hand, quality: 96, by: 'mom' });
              const meta = DATA.getItemMeta(npc.hand);
              const quote = isGulsemin
                ? `💐 ${meta ? meta.name : 'Malzeme'} doğradım canım!`
                : `💐 ${meta ? meta.name : 'Malzeme'} tezgahta kuzum!`;
              emitFloat(npc.x, npc.y - 34, quote, '#f9a8d4');
              addLog(`💐 ${npc.name} mutfak için ${meta ? meta.emoji + ' ' + meta.name : 'malzeme'} doğrayıp ortak tezgaha bıraktı!`);
              hudDirty = true;
            }
            npc.hand = null;
            npc.targetId = null;
            npc.state = 'idle';
            npc.bubble = null;
          }
        }
      } else if (npc.kind === 'barista' || npc.kind === 'chef') {
        const isBarista = npc.kind === 'barista';
        const isMatchingRecipe = (r) => {
          if (!r) return false;
          const isDrink = r.station === 'coffee' || r.station === 'bar';
          if (isBarista) return isDrink && (!r.requiresBar || state.upgrades.includes('bar_fridge_upgrade'));
          return !isDrink && (!r.requiresTier || state.venueTier >= r.requiresTier);
        };
        if (npc.state === 'idle') {
          npc.bubble = null;
          moveNpcToward(npc, npc.homeX, npc.homeY, 165, dt);
          npc.timer -= dt;
          if (npc.timer <= 0) {
            npc.timer = isBarista ? 1.4 : 1.8;
            if (state.passItems.length < 6) {
              // Find an unserved ordered dish/drink not already on pass or being made by another NPC
              let wantedRecipe = null;
              for (const c of state.customers) {
                if (c.state !== 'waiting_food') continue;
                for (const it of c.orderItems || []) {
                  if (it.served) continue;
                  const r = DATA.getRecipe(it.recipeId);
                  if (!isMatchingRecipe(r)) continue;
                  const alreadyOnPass = state.passItems.some((pi) => (typeof pi === 'string' ? pi : pi.item) === r.id);
                  const alreadyCooking = (state.staffNpcs || []).some((o) => o !== npc && (o.targetId === r.id || o.hand === r.id));
                  if (!alreadyOnPass && !alreadyCooking) { wantedRecipe = r; break; }
                }
                if (wantedRecipe) break;
              }
              if (wantedRecipe) {
                npc.targetId = wantedRecipe.id;
                npc.targetX = isBarista
                  ? (wantedRecipe.station === 'bar' ? 905 : 646)
                  : (wantedRecipe.station === 'oven' ? 530 : wantedRecipe.station === 'toaster' ? 292 : 412);
                npc.targetY = 110;
                npc.state = 'to_station';
                npc.bubble = isBarista ? `☕ ${wantedRecipe.emoji} Hazırlıyor` : `👨‍🍳 ${wantedRecipe.emoji} Pişiriyor`;
              }
            }
          }
        } else if (npc.state === 'to_station') {
          if (moveNpcToward(npc, npc.targetX, npc.targetY, 195, dt)) {
            npc.state = 'making';
            npc.timer = isBarista ? 1.4 : 1.9;
          }
        } else if (npc.state === 'making') {
          npc.walking = false;
          npc.timer -= dt;
          if (npc.timer <= 0) {
            npc.hand = npc.targetId;
            npc.state = 'to_pass';
            npc.bubble = '🍽️ Tezgaha';
          }
        } else if (npc.state === 'to_pass') {
          if (moveNpcToward(npc, isBarista ? 316 : 258, 146, 200, dt)) {
            if (npc.hand && state.passItems.length < 6) {
              const r = DATA.getRecipe(npc.hand);
              state.passItems.push({ item: npc.hand, quality: isBarista ? 94 : 93, by: npc.kind });
              emitSfx(isBarista ? 'playPour' : 'playDing');
              emitFloat(npc.x, npc.y - 30, `${r ? r.emoji : '🍽️'} ${npc.name} hazırladı!`, isBarista ? '#38bdf8' : '#fbbf24');
              hudDirty = true;
            }
            npc.hand = null;
            npc.targetId = null;
            npc.state = 'idle';
            npc.bubble = null;
          }
        }
      }
    }
  }

  function trySpawnCustomerToQueue() {
    const queueList = state.customers.filter((c) => c.state === 'in_queue');
    if (queueList.length >= 3) return;
    if (state.customers.length >= getTierData().tables + 2) return;

    const hour = Math.floor(state.clockMinutes / 60);
    const hasBarFridge = state.upgrades.includes('bar_fridge_upgrade');
    const isMidnightBar = hour >= 22 && state.venueTier >= 3;

    // Filter out bar recipes if player hasn't bought the Bar Fridge yet
    const pool = state.unlockedRecipes
      .map((id) => DATA.getRecipe(id))
      .filter((r) => r && (!r.requiresBar || hasBarFridge));
    if (!pool.length) return;

    const weighted = [];
    for (const r of pool) {
      weighted.push(r);
      if (r.id === state.dailySpecial) weighted.push(r);
      if (isMidnightBar) {
        if (r.requiresBar) weighted.push(r, r, r, r);
        else if (r.lateNight) weighted.push(r, r);
      } else if (hour >= 19 && r.requiresBar) {
        weighted.push(r, r);
      } else if (hour < 12 && (r.category === 'breakfast' || r.category === 'cafe')) {
        weighted.push(r, r);
      }
    }

    const criticChance = state.day >= 2 ? 0.05 + (state.venueTier >= 4 ? 0.06 : 0) + (state.upgrades.includes('acoustic_music') ? 0.04 : 0) : 0;
    const hasCriticAlready = state.customers.some((c) => c.isCritic);
    const isCritic = !hasCriticAlready && Math.random() < criticChance;
    const vipChance = 0.09 + (state.venueTier >= 4 ? 0.14 : 0) + (state.upgrades.includes('acoustic_music') ? 0.1 : 0);
    const isVip = !isCritic && Math.random() < vipChance;

    // Party Size: Tier 1 = 1 person, Tier 2 = Couples (1-2), Tier 3+ = Groups (1-4)!
    let partySize = 1;
    if (!isCritic) {
      if (state.venueTier === 2) {
        partySize = Math.random() < 0.58 ? 2 : 1;
      } else if (state.venueTier >= 3) {
        const rParty = Math.random();
        partySize = rParty < 0.24 ? 1 : rParty < 0.62 ? 2 : rParty < 0.88 ? 3 : 4;
      }
    }

    // Logical per-person ordering: 1 item per seated person (never 1 person ordering both tea & coffee!)
    const orderItems = [];
    for (let i = 0; i < partySize; i++) {
      orderItems.push({ recipeId: weighted[Math.floor(Math.random() * weighted.length)].id, served: false });
    }

    const prefersBar = partySize === 1 && (isMidnightBar || orderItems.every((it) => DATA.getRecipe(it.recipeId)?.requiresBar));
    const hasDecor = state.upgrades.includes('cozy_decor');
    const winterGardenBonus = state.venueTier >= 7 ? 1.25 : 1;
    const maxPatience = (isCritic ? 88 : isVip ? 90 : 108) * (hasDecor ? 1.2 : 1) * winterGardenBonus * (1 + (partySize - 1) * 0.14);

    const slotIdx = queueList.length;
    const leadName = DATA.CUSTOMER_NAMES[Math.floor(Math.random() * DATA.CUSTOMER_NAMES.length)];
    const partnerName = DATA.CUSTOMER_NAMES.find((n) => n !== leadName && Math.random() < 0.2) || 'Ece';
    const displayName = isCritic
      ? 'Gurme Eleştirmen'
      : partySize === 1 ? leadName
      : partySize === 2 ? `${leadName} & ${partnerName}`
      : `${leadName} (+${partySize - 1})`;

    const leadApp = DATA.CUSTOMER_APPEARANCES[Math.floor(Math.random() * DATA.CUSTOMER_APPEARANCES.length)];
    const companions = [];
    for (let i = 1; i < partySize; i++) {
      companions.push(DATA.CUSTOMER_APPEARANCES[(Math.floor(Math.random() * DATA.CUSTOMER_APPEARANCES.length) + i) % DATA.CUSTOMER_APPEARANCES.length]);
    }

    const cust = {
      id: 'c_' + nextId++,
      name: displayName,
      partySize,
      companions,
      appearance: leadApp,
      isVip,
      isCritic,
      prefersBar,
      tableId: null,
      x: 510 + (slotIdx - 1) * 42,
      y: 550 - slotIdx * 24,
      targetX: 510,
      targetY: 510,
      state: 'in_queue',
      browseTimer: 2.6,
      orderItems,
      patience: maxPatience,
      maxPatience,
      eatTimer: 0,
      billTotal: orderItems.reduce((a, it) => a + DATA.getRecipe(it.recipeId).price, 0),
      qualitySum: 0,
      synergyCount: 0,
    };

    state.customers.push(cust);
    emitSfx(isCritic ? 'playLevelUp' : 'playOrderBell');
    addLog(`🚪 ${isCritic ? '🧐 ELEŞTİRMEN ' : isVip ? '👑 VIP ' : ''}${cust.name} kapıda masa bekliyor!`);
    if (isCritic) emitToast('🧐 Gastronomi Eleştirmeni geldi! %90+ kalite ile büyük prestij kazan!', 'info');
    broadcastStateNow(false);
  }

  function updateCustomers(dt) {
    const spillPenalty = 1 + (state.spills?.length || 0) * 0.12;
    for (let i = state.customers.length - 1; i >= 0; i--) {
      const c = state.customers[i];
      if (c.state === 'walking_in') {
        const dx = c.targetX - c.x, dy = c.targetY - c.y;
        const d = Math.hypot(dx, dy);
        if (d < 4) { c.x = c.targetX; c.y = c.targetY; c.state = 'browsing'; c.browseTimer = 2.6; }
        else { c.x += (dx / d) * 155 * dt; c.y += (dy / d) * 155 * dt; }
      } else if (c.state === 'browsing') {
        c.browseTimer -= dt;
        if (c.browseTimer <= 0) { c.state = 'waiting_order'; emitSfx('playOrderBell'); }
      } else if (['in_queue', 'waiting_order', 'waiting_food', 'waiting_bill'].includes(c.state)) {
        c.patience -= dt * spillPenalty;
        if (c.patience <= 0) {
          if (c.tableId) {
            const tbl = state.tables.find((t) => t.id === c.tableId);
            if (tbl) { tbl.status = 'empty'; tbl.customerId = null; }
          }
          state.dailyStats.missedOrders++;
          state.combo = 0;
          state.reviews++;
          const drop = c.isCritic ? 0.25 : 0.14;
          state.rating = Math.max(1.0, +(state.rating - drop).toFixed(2));
          addLog(`😠 ${c.name} çok beklediği için ayrıldı! (Kombo sıfırlandı)`);
          emitSfx('playError');
          state.customers.splice(i, 1);
        }
      } else if (c.state === 'eating') {
        c.eatTimer -= dt;
        if (c.eatTimer <= 0) {
          c.state = 'waiting_bill';
          c.patience = Math.max(55, c.patience + 25);
          emitSfx('playOrderBell');
          addLog(`💳 ${c.tableId >= 9 ? `Bar ${c.tableId}` : `Masa ${c.tableId}`} (${c.name}) hesap istiyor!`);
        }
      }
    }
  }

  function trySpawnOnlineOrder() {
    if (state.onlineOrders.filter((o) => o.status !== 'delivered').length >= 3) return;
    const pool = state.unlockedRecipes.map((id) => DATA.getRecipe(id)).filter((r) => r && !r.requiresBar);
    if (!pool.length) return;
    const count = Math.random() < 0.48 ? 2 : 1;
    const items = [];
    for (let i = 0; i < count; i++) items.push({ recipeId: pool[Math.floor(Math.random() * pool.length)].id, packed: false });
    const totalPrice = items.reduce((a, it) => a + DATA.getRecipe(it.recipeId).price, 0);
    const code = Math.floor(100 + Math.random() * 899);
    state.onlineOrders.push({
      id: 'on_' + nextId++, code,
      customerName: DATA.CUSTOMER_NAMES[Math.floor(Math.random() * DATA.CUSTOMER_NAMES.length)],
      items, totalPrice, status: 'pending', patience: 140, maxPatience: 140, courierArrived: false,
    });
    emitSfx('playOrderBell');
    emitToast(`📱 Yeni Online Sipariş #${code} geldi!`, 'info');
    broadcastStateNow(false);
  }

  function updateOnlineOrders(dt) {
    for (let i = state.onlineOrders.length - 1; i >= 0; i--) {
      const o = state.onlineOrders[i];
      if (o.status === 'delivered') continue;
      o.patience -= dt;
      if ((o.status === 'accepted' || o.status === 'packed') && !o.courierArrived && o.patience < o.maxPatience - 10) {
        o.courierArrived = true;
        emitSfx('playCourierHorn');
        emitToast(`🛵 Kurye #${o.code} kapıda bekliyor!`, 'info');
      }
      if (o.patience <= 0) {
        const bagKey = 'bag:' + o.id;
        for (const rk of ['host', 'guest']) {
          if (state.players[rk]?.hand === bagKey) {
            state.players[rk].hand = null;
            state.players[rk].handFrom = null;
            emitToast(`⏰ Online #${o.code} süresi doldu, paket iptal edildi.`, 'warn', rk);
          }
        }
        state.dailyStats.missedOrders++;
        state.rating = Math.max(1.0, +(state.rating - 0.1).toFixed(2));
        state.onlineOrders.splice(i, 1);
      }
    }
  }

  function finishDay() {
    state.isOpen = false;
    state.dayEnded = true;
    const fixed = getDailyFixedCost();
    const bInc = getBranchDailyIncome();
    state.dailyStats.branchIncome = bInc;
    state.money = state.money - fixed + bInc;
    if (bInc > 0) state.totalEarned += bInc;
    state.customers = []; state.onlineOrders = []; state.passItems = []; state.spills = [];
    state.tables.forEach((t) => { t.status = 'empty'; t.customerId = null; });
    state.players.host.hand = null; state.players.host.handFrom = null;
    state.players.guest.hand = null; state.players.guest.handFrom = null;
    saveGame(true, true); broadcastStateNow(true); emitSfx('playLevelUp');
    uiCbs.onDayEnd?.(state);
  }

  // ================= ACTIONS =================
  function getConsumeInfo(itemId) {
    if (!itemId || itemId === 'dirty_plate' || String(itemId).startsWith('bag:')) return null;
    const rec = DATA.getRecipe(itemId);
    if (rec) {
      if (rec.category === 'cafe') return { gain: 38, isDrink: true, verb: 'İç', emote: '☕', name: rec.name };
      if (rec.category === 'bar_zero') return { gain: 32, isDrink: true, verb: 'İç', emote: '🌿', name: rec.name };
      if (rec.category === 'bar_alc') return { gain: 22, isDrink: true, verb: 'İç', emote: '🍸', name: rec.name };
      return { gain: 45, isDrink: false, verb: 'Ye', emote: '😋', name: rec.name };
    }
    const ing = DATA.getIngredient(itemId);
    if (ing) {
      const drinkable = ing.category === 'bar_fridge' || ['milk', 'coffee_beans', 'tea_leaves', 'matcha_powder'].includes(ing.id);
      return { gain: drinkable ? 16 : 15, isDrink: drinkable, verb: drinkable ? 'İç' : 'Ye', emote: drinkable ? '🥤' : '🥐', name: ing.name };
    }
    return null;
  }

  function predictGuestAction(action) {
    const p = state.players[localRole];
    if (!p) return;
    switch (action.type) {
      case 'take_ingredient': {
        const ing = DATA.getIngredient(action.ingId);
        if (ing && state.money >= ing.cost) {
          p.hand = ing.id; p.handQuality = 90; p.handFrom = localRole;
          hudDirty = true;
        }
        break;
      }
      case 'set_hand':
        p.hand = action.item; p.handQuality = 95; p.handFrom = localRole;
        hudDirty = true;
        break;
      case 'trash_hand':
        p.hand = null; p.handQuality = 90; p.handFrom = null;
        AUDIO.playChop();
        hudDirty = true;
        break;
      case 'finish_dish': {
        const r = DATA.getRecipe(action.recipeId);
        if (r && state.money >= (action.cost || 0)) {
          p.hand = r.id; p.handQuality = action.quality || 90; p.handFrom = localRole;
          AUDIO.playDing();
          hudDirty = true;
        }
        break;
      }
      case 'consume_hand': {
        const info = getConsumeInfo(p.hand);
        if (info) {
          const cur = typeof p.energy === 'number' ? p.energy : 100;
          const gained = Math.min(info.gain, Math.max(1, Math.round(100 - cur)));
          p.energy = Math.min(100, cur + info.gain);
          p.hand = null; p.handQuality = 90; p.handFrom = null;
          if (info.isDrink) AUDIO.playPour(); else AUDIO.playDing();
          RENDERER.spawnFloat(p.x, p.y - 46, `⚡ +${gained}% Enerji!`, '#4ade80');
          RENDERER.spawnEmote(localRole, info.emote);
          hudDirty = true;
        }
        break;
      }
      case 'pass_drop':
        if (p.hand && state.passItems.length < 6) {
          state.passItems.push({ item: p.hand, quality: p.handQuality || 90, by: p.handFrom || localRole });
          p.hand = null; p.handFrom = null;
          AUDIO.playDing();
          hudDirty = true;
        }
        break;
      case 'pass_pick':
        if (!p.hand && action.index >= 0 && action.index < state.passItems.length) {
          const picked = state.passItems.splice(action.index, 1)[0];
          if (typeof picked === 'string') { p.hand = picked; p.handQuality = 90; p.handFrom = localRole; }
          else { p.hand = picked.item; p.handQuality = picked.quality || 90; p.handFrom = picked.by || localRole; }
          AUDIO.playChop();
          hudDirty = true;
        }
        break;
      case 'clean_spill': {
        const idx = state.spills.findIndex((sp) => sp.id === action.spillId);
        if (idx !== -1) {
          state.spills.splice(idx, 1);
          AUDIO.playMop();
          hudDirty = true;
        }
        break;
      }
      case 'toggle_pause':
        state.paused = !state.paused;
        state.pausedBy = state.paused ? localRole : null;
        AUDIO.playChop();
        hudDirty = true;
        break;
      case 'toggle_open':
        if (!state.dayEnded) { state.isOpen = !state.isOpen; hudDirty = true; }
        break;
      case 'wash_plate':
        if (p.hand === 'dirty_plate') {
          p.hand = null; p.handFrom = null;
          AUDIO.playPour();
          hudDirty = true;
        }
        break;
      case 'seat_customer': {
        const cust = state.customers.find((c) => c.id === action.customerId && c.state === 'in_queue');
        const candidates = cust ? state.tables.filter((t) => {
          const l = DATA.TABLE_LAYOUT.find((x) => x.id === t.id);
          return l && l.minTier <= state.venueTier && t.status === 'empty' && ((cust.partySize || 1) < 2 || !l.isBarSeat);
        }) : [];
        candidates.sort((a, b) => {
          const la = DATA.TABLE_LAYOUT.find((x) => x.id === a.id);
          const lb = DATA.TABLE_LAYOUT.find((x) => x.id === b.id);
          return (!!la.isBarSeat === !!cust.prefersBar ? 0 : 1) - (!!lb.isBarSeat === !!cust.prefersBar ? 0 : 1);
        });
        const free = candidates[0];
        if (cust && free) {
          const l = DATA.TABLE_LAYOUT.find((x) => x.id === free.id);
          free.status = 'occupied'; free.customerId = cust.id;
          cust.tableId = free.id; cust.state = 'walking_in';
          cust.targetX = l.isBarSeat ? l.x + 28 : l.x + 52;
          cust.targetY = l.isBarSeat ? l.y + 12 : l.y + 8;
          AUDIO.playDing();
          hudDirty = true;
        }
        break;
      }
      case 'take_all_orders': {
        let changed = false;
        for (const c of state.customers) {
          if (c.state === 'waiting_order') { c.state = 'waiting_food'; changed = true; }
        }
        if (changed) { AUDIO.playOrderBell(); hudDirty = true; }
        break;
      }
      case 'interact_table': {
        const tbl = state.tables.find((t) => t.id === action.tableId);
        if (!tbl) break;
        if (tbl.status === 'dirty' && !p.hand) {
          tbl.status = 'empty'; p.hand = 'dirty_plate'; p.handFrom = localRole;
          AUDIO.playChop(); hudDirty = true;
        } else if (tbl.customerId) {
          const c = state.customers.find((x) => x.id === tbl.customerId);
          if (!c) break;
          if (c.state === 'waiting_order') { c.state = 'waiting_food'; AUDIO.playOrderBell(); hudDirty = true; }
          else if (c.state === 'waiting_food' && p.hand) {
            const need = c.orderItems.find((it) => !it.served && it.recipeId === p.hand);
            if (need) {
              need.served = true; p.hand = null; p.handFrom = null;
              if (c.orderItems.every((it) => it.served)) c.state = 'eating';
              AUDIO.playDing(); hudDirty = true;
            }
          } else if (c.state === 'waiting_bill') {
            AUDIO.playCash(); hudDirty = true;
          }
        }
        break;
      }
      case 'collect_bill':
        AUDIO.playCash();
        hudDirty = true;
        break;
    }
  }

  function dispatchAction(action) {
    if (!isLeader()) {
      if (!NET.isConnected()) {
        notify('Bağlantı yeniden kuruluyor, lütfen bekle...', 'info');
        return;
      }
      const seq = ++guestActionSeq;
      guestLastActionAt = performance.now();
      predictGuestAction(action);
      NET.sendAction({ ...action, _seq: seq, _actor: localRole });
      return;
    }
    executeAction(action, localRole);
  }

  function executeAction(action, actorRole) {
    const isRemotePeer = actorRole !== localRole;
    if (isRemotePeer && typeof action._seq === 'number' && action._seq > lastGuestAckSeq) {
      lastGuestAckSeq = action._seq;
    }
    if (action.type === 'request_sync') {
      if (action._actor && action._actor === localRole) {
        pendingAssignedRole = partnerRole();
      } else {
        pendingAssignedRole = null;
      }
      state.players[partnerRole()].active = true;
      // Smart Newer-Save Sync: if joining partner has a newer room save and shop isn't mid-shift, adopt it!
      if (action.localSave && !state.isOpen && state.customers.length === 0) {
        const curObj = buildSaveObject(false);
        if (isNewerSave(action.localSave, curObj)) {
          applySaveObject(action.localSave);
          ensureStaffNpcs();
          state.players[localRole].active = true;
          state.players[partnerRole()].active = true;
          saveGame(false);
          emitToast(`💾 Oda ${activeRoomCode} en güncel kaydı otomatik eşitlendi!`, 'success');
        }
      }
      lastSentLogVersion = 0;
      broadcastStateNow(true);
      const me = getLocalPlayer();
      NET.sendPosition(me.x, me.y, me.dir, me.walking, me.hand, true, me.activity);
      return;
    }

    if (action.type === 'apply_cloud_save' && action.cloudSave) {
      applySaveObject(action.cloudSave);
      ensureStaffNpcs();
      state.players[localRole].active = true;
      if (NET.isConnected()) state.players[partnerRole()].active = true;
      writeLocalOnly(activeRoomCode, buildSaveObject(false));
      lastSavedSig = computeSaveSig(buildSaveObject(false));
      lastSentLogVersion = 0;
      broadcastStateNow(true);
      emitToast(`☁️ Bulut kaydı iki cihaza da yüklendi! (Gün ${state.day} • ${DATA.formatTL(state.money)})`, 'success');
      hudDirty = true;
      return;
    }

    const p = state.players[actorRole] || (actorRole === 'cashier' ? { name: '💼 Kasiyer', x: 474, y: 146, hand: null } : null);
    if (!p) return;

    switch (action.type) {
      case 'toggle_open':
        if (state.dayEnded) return;
        state.isOpen = !state.isOpen;
        addLog(state.isOpen ? '🟢 Dükkan açıldı! Kapıdaki müşterileri Kasa\'dan masaya oturt.' : '⏸️ Yeni müşteri alımı duraklatıldı.');
        break;

      case 'toggle_pause': {
        if (state.dayEnded) return;
        state.paused = !state.paused;
        state.pausedBy = state.paused ? actorRole : null;
        const whoName = actorRole === 'host' ? 'Fatih' : 'Doğa';
        emitSfx('playChop', isRemotePeer ? localRole : 'all');
        emitToast(state.paused ? `⏸️ ${whoName} oyunu duraklattı.` : `▶️ ${whoName} oyunu devam ettirdi.`, 'info');
        addLog(state.paused ? `⏸️ Oyun ${whoName} tarafından duraklatıldı.` : `▶️ Oyun ${whoName} tarafından devam ettirildi.`);
        break;
      }

      case 'next_day':
        state.day += 1; state.clockMinutes = 480; state.isOpen = false; state.dayEnded = false; state.paused = false; state.pausedBy = null;
        state.players.host.energy = 100; state.players.guest.energy = 100;
        state.players.host.hand = null; state.players.host.handFrom = null;
        state.players.guest.hand = null; state.players.guest.handFrom = null;
        state.customers = []; state.onlineOrders = []; state.passItems = []; state.spills = [];
        state.tables.forEach((t) => { t.status = 'empty'; t.customerId = null; });
        state.combo = 0;
        state.dailyStats = freshDailyStats();
        state.dailySpecial = pickDailySpecial(state.unlockedRecipes);
        const spR = DATA.getRecipe(state.dailySpecial);
        addLog(`☀️ Gün ${state.day} başladı! ⭐ Günün Özeli (+%30): ${spR ? spR.emoji + ' ' + spR.name : ''}`);
        saveGame();
        break;

      case 'take_ingredient': {
        const ing = DATA.getIngredient(action.ingId);
        if (!ing) return;
        if (state.money < ing.cost) {
          emitToast('Yetersiz bakiye!', 'danger', actorRole);
          emitSfx('playError', actorRole);
          return;
        }
        state.money -= ing.cost; state.dailyStats.cogs += ing.cost;
        p.hand = ing.id; p.handQuality = 90; p.handFrom = actorRole;
        emitFloat(p.x, p.y - 24, `-${DATA.formatTL(ing.cost)}`, '#ef476f');
        break;
      }

      case 'set_hand':
        p.hand = action.item; p.handQuality = 95; p.handFrom = actorRole;
        break;

      case 'trash_hand':
        p.hand = null; p.handQuality = 90; p.handFrom = null;
        break;

      case 'consume_hand': {
        const info = getConsumeInfo(p.hand);
        if (!info) {
          emitToast('Elindeki ürün yenilemez veya içilemez!', 'warn', actorRole);
          return;
        }
        const cur = typeof p.energy === 'number' ? p.energy : 100;
        const gained = Math.min(info.gain, Math.max(1, Math.round(100 - cur)));
        p.energy = Math.min(100, cur + info.gain);
        p.hand = null;
        p.handQuality = 90;
        p.handFrom = null;
        const fxTarget = isRemotePeer ? localRole : 'all';
        emitSfx(info.isDrink ? 'playPour' : 'playDing', fxTarget);
        emitFloat(p.x, p.y - 46, `⚡ +${gained}% Enerji!`, '#4ade80', fxTarget);
        RENDERER.spawnEmote(actorRole, info.emote);
        if (!isRemotePeer) NET.sendEmote(actorRole, info.emote);
        addLog(`${info.emote} ${p.name}, ${info.name} ${info.isDrink ? 'içti' : 'yedi'} (Enerji: %${Math.round(p.energy)})`);
        break;
      }

      case 'finish_dish': {
        const r = DATA.getRecipe(action.recipeId);
        if (!r) return;
        const cost = action.cost || 0;
        if (cost > 0) { state.money -= cost; state.dailyStats.cogs += cost; }
        const q = Math.round(action.quality || 85);
        p.hand = r.id; p.handQuality = q; p.handFrom = actorRole;
        emitFloat(p.x, p.y - 30, `Kalite %${q}`, q >= 90 ? '#4ade80' : q >= 70 ? '#fbbf24' : '#ef476f');
        addLog(`👨‍🍳 ${p.name}: ${r.emoji} ${r.name} (Kalite %${q})`);
        break;
      }

      case 'clean_spill': {
        const idx = state.spills.findIndex((s) => s.id === action.spillId);
        if (idx === -1) return;
        const sp = state.spills.splice(idx, 1)[0];
        state.money += 45; state.totalEarned += 45; state.dailyStats.bonusIncome += 45;
        emitSfx('playMop', isRemotePeer ? localRole : 'all');
        emitFloat(sp.x, sp.y - 14, '🧹 Tertemiz! +₺45', '#38bdf8');
        addLog(`🧹 ${p.name} yerdeki döküntüyü temizledi (+₺45 hijyen bonusu).`);
        break;
      }

      case 'seat_customer': {
        const cust = state.customers.find((c) => c.id === action.customerId && c.state === 'in_queue');
        if (!cust) return;
        const candidates = state.tables.filter((t) => {
          const l = DATA.TABLE_LAYOUT.find((x) => x.id === t.id);
          return l && l.minTier <= state.venueTier && t.status === 'empty' && ((cust.partySize || 1) < 2 || !l.isBarSeat);
        });
        if (!candidates.length) {
          emitToast('Boş temiz masa/tabure yok! Önce kirli masaları topla.', 'danger', actorRole);
          emitSfx('playError', actorRole);
          return;
        }
        // Prefer bar stools for bar guests, dining tables for dining guests
        candidates.sort((a, b) => {
          const la = DATA.TABLE_LAYOUT.find((x) => x.id === a.id);
          const lb = DATA.TABLE_LAYOUT.find((x) => x.id === b.id);
          const aMatch = !!la.isBarSeat === !!cust.prefersBar ? 0 : 1;
          const bMatch = !!lb.isBarSeat === !!cust.prefersBar ? 0 : 1;
          return aMatch - bMatch;
        });
        const free = candidates[0];
        const layout = DATA.TABLE_LAYOUT.find((x) => x.id === free.id);
        free.status = 'occupied'; free.customerId = cust.id;
        cust.tableId = free.id;
        cust.targetX = layout.isBarSeat ? layout.x + 28 : layout.x + 52;
        cust.targetY = layout.isBarSeat ? layout.y + 12 : layout.y + 8;
        cust.state = 'walking_in';
        cust.patience = Math.min(cust.maxPatience, cust.patience + 25);
        emitSfx('playDing', isRemotePeer ? localRole : 'all');
        addLog(`🪑 ${p.name}, ${cust.name}'i ${layout.isBarSeat ? `Bar Taburesi ${free.id}` : `Masa ${free.id}`}'e oturttu.`);
        break;
      }

      case 'take_all_orders': {
        let cnt = 0;
        state.customers.forEach((c) => {
          if (c.state === 'waiting_order') {
            c.state = 'waiting_food';
            c.patience = Math.min(custPatienceCap(c), c.patience + 20);
            cnt++;
          }
        });
        if (cnt > 0) {
          emitSfx('playDing', isRemotePeer ? localRole : 'all');
          addLog(`🧾 ${p.name} ${cnt} masanın siparişini mutfağa iletti!`);
        }
        break;
      }

      case 'collect_bill': {
        const idx = state.customers.findIndex((c) => c.id === action.customerId && c.state === 'waiting_bill');
        if (idx === -1) return;
        const c = state.customers[idx];
        const avgQ = c.qualitySum / Math.max(1, c.orderItems.length);
        const payMult = avgQ >= 90 ? 1.06 : avgQ >= 65 ? 1.0 : avgQ >= 45 ? 0.78 : 0.5;
        let tipRate = avgQ >= 90 ? 0.35 : avgQ >= 70 ? 0.16 : 0.04;
        if (c.isVip) tipRate += 0.22;
        if (c.isCritic) tipRate += 0.25;
        if (state.upgrades.includes('cozy_decor')) tipRate += 0.12;
        const tierInfo = getTierData();
        if (tierInfo.tipBonus) tipRate += tierInfo.tipBonus;
        if (state.upgrades.includes('vip_host_staff') && (c.isVip || c.isCritic)) tipRate += 0.25;
        if (state.venueTier >= 9 && (c.isVip || c.isCritic)) tipRate += 0.22;
        const hour = Math.floor(state.clockMinutes / 60);
        if (hour >= 22 && state.venueTier >= 3) tipRate += 0.35;
        else if (hour >= 19 && state.venueTier >= 3) tipRate += 0.18;
        if (state.combo >= 2) tipRate += Math.min(0.25, state.combo * 0.03);

        // Daily special +30% revenue bonus on matching items
        let specialBonus = 0;
        for (const it of c.orderItems) {
          if (it.recipeId === state.dailySpecial) {
            specialBonus += Math.round(DATA.getRecipe(it.recipeId).price * 0.30);
          }
        }
        // Co-op Synergy bonus (+20% if Fatih cooked & Doğa served or vice versa)
        const synergyBonus = c.synergyCount > 0 ? Math.round(c.billTotal * 0.20) : 0;
        // Food Critic prestige bonus
        let criticBonus = 0;
        if (c.isCritic && avgQ >= 90) criticBonus = 600;

        const bill = Math.round(c.billTotal * payMult) + specialBonus;
        const tip = Math.round(bill * tipRate);
        const extra = synergyBonus + criticBonus;
        const total = bill + tip + extra;

        state.money += total; state.totalEarned += total;
        state.dailyStats.revenue += bill; state.dailyStats.tips += tip;
        state.dailyStats.bonusIncome += extra;
        state.dailyStats.customersServed++;
        state.reviews++;

        if (avgQ >= 90) state.combo++;
        else if (avgQ < 70) state.combo = 0;

        const deltaR = c.isCritic ? (avgQ >= 90 ? 0.20 : -0.15) : (avgQ >= 88 ? 0.05 : avgQ >= 65 ? 0.02 : -0.08);
        state.rating = Math.max(1.0, Math.min(5.0, +(state.rating + deltaR).toFixed(2)));

        emitFloat(c.x, c.y - 26, `+${DATA.formatTL(total)} (★%${Math.round(avgQ)})`, '#4ade80');
        if (synergyBonus > 0) emitFloat(c.x, c.y - 46, `❤️ Ekip Sinerjisi +${DATA.formatTL(synergyBonus)}`, '#f472b6');
        if (criticBonus > 0) emitToast(`🧐 Eleştirmen bayıldı! +₺600 Prestij & +0.20 Yıldız!`, 'success');
        emitSfx('playCash', isRemotePeer ? localRole : 'all');
        addLog(`💰 ${c.name} (★%${Math.round(avgQ)}) → ${DATA.formatTL(total)}${state.combo >= 2 ? ` 🔥x${state.combo}` : ''}`);

        const tbl = state.tables.find((t) => t.id === c.tableId);
        if (tbl) { tbl.status = 'dirty'; tbl.customerId = null; }
        state.customers.splice(idx, 1);
        break;
      }

      case 'interact_table': {
        const tbl = state.tables.find((t) => t.id === action.tableId);
        if (!tbl) return;
        if (tbl.status === 'dirty') {
          if (p.hand) {
            emitToast('Kirli tabağı toplamak için elin boş olmalı!', 'danger', actorRole);
            emitSfx('playError', actorRole);
            return;
          }
          tbl.status = 'empty'; p.hand = 'dirty_plate'; p.handFrom = actorRole; emitSfx('playChop', isRemotePeer ? localRole : 'all');
          addLog(`🍽️ ${p.name} Masa ${tbl.id}'i topladı.`);
          break;
        }
        const cust = state.customers.find((c) => c.id === tbl.customerId);
        if (!cust) return;
        if (cust.state === 'waiting_order') {
          cust.state = 'waiting_food';
          cust.patience = Math.min(cust.maxPatience, cust.patience + 22);
          emitSfx('playDing', isRemotePeer ? localRole : 'all');
          emitFloat(cust.x, cust.y - 26, 'Sipariş Alındı!', '#4cc9f0');
          addLog(`🧾 ${p.name}, Masa ${tbl.id} siparişini aldı!`);
        } else if (cust.state === 'waiting_bill') {
          executeAction({ type: 'collect_bill', customerId: cust.id }, actorRole);
          return;
        } else if (cust.state === 'waiting_food' && p.hand) {
          const match = cust.orderItems.find((it) => !it.served && it.recipeId === p.hand);
          if (match) {
            match.served = true;
            cust.qualitySum += p.handQuality || 85;
            const isSynergy = p.handFrom && p.handFrom !== actorRole;
            if (isSynergy) cust.synergyCount = (cust.synergyCount || 0) + 1;
            p.hand = null; p.handQuality = 90; p.handFrom = null;
            emitSfx('playDing', isRemotePeer ? localRole : 'all');
            emitFloat(cust.x, cust.y - 24, isSynergy ? 'Afiyet olsun! ❤️' : 'Afiyet olsun! ✨', isSynergy ? '#f472b6' : '#fde68a');
            if (cust.orderItems.every((it) => it.served)) {
              cust.state = 'eating'; cust.eatTimer = 7.0;
            }
          } else {
            emitToast('Bu masa bu yemeği istemedi! Üstteki Sipariş Rayına bak.', 'danger', actorRole);
            emitSfx('playError', actorRole);
          }
        }
        break;
      }

      case 'wash_plate':
        if (p.hand === 'dirty_plate') {
          p.hand = null; p.handFrom = null;
          emitSfx('playDing', isRemotePeer ? localRole : 'all');
          emitFloat(65, 148, 'Tertemiz! 🫧', '#4cc9f0');
        }
        break;

      case 'pass_drop':
        if (!p.hand || state.passItems.length >= 6) return;
        state.passItems.push({ item: p.hand, quality: p.handQuality || 90, by: p.handFrom || actorRole });
        p.hand = null; p.handQuality = 90; p.handFrom = null;
        break;

      case 'pass_pick': {
        if (p.hand || action.index < 0 || action.index >= state.passItems.length) return;
        const picked = state.passItems.splice(action.index, 1)[0];
        if (typeof picked === 'string') {
          p.hand = picked; p.handQuality = 90; p.handFrom = actorRole;
        } else {
          p.hand = picked.item; p.handQuality = picked.quality || 90; p.handFrom = picked.by || actorRole;
        }
        break;
      }

      case 'accept_online': {
        const o = state.onlineOrders.find((x) => x.id === action.orderId && x.status === 'pending');
        if (o) { o.status = 'accepted'; emitSfx('playDing'); addLog(`📱 Online #${o.code} kabul edildi.`); }
        break;
      }

      case 'pack_online_item': {
        const o = state.onlineOrders.find((x) => x.id === action.orderId);
        if (!o || !p.hand) return;
        const m = o.items.find((it) => !it.packed && it.recipeId === p.hand);
        if (!m) {
          emitToast('Elindeki yemek bu siparişte yok!', 'danger', actorRole);
          emitSfx('playError', actorRole);
          return;
        }
        m.packed = true; p.hand = null; p.handFrom = null; emitSfx('playChop', actorRole);
        if (o.items.every((it) => it.packed)) { o.status = 'packed'; o.courierArrived = true; emitSfx('playCourierHorn'); }
        break;
      }

      case 'take_online_bag': {
        const o = state.onlineOrders.find((x) => x.id === action.orderId && x.status === 'packed');
        if (o && !p.hand) { p.hand = `bag:${o.id}`; p.handFrom = actorRole; }
        break;
      }

      case 'deliver_courier': {
        if (!p.hand || !p.hand.startsWith('bag:')) {
          emitToast('Elinde hazır Online Paket olmalı!', 'info', actorRole);
          return;
        }
        const oid = p.hand.split(':')[1];
        const idx = state.onlineOrders.findIndex((x) => x.id === oid);
        if (idx === -1) { p.hand = null; return; }
        const o = state.onlineOrders[idx];
        const comm = Math.round(o.totalPrice * 0.18);
        const net = o.totalPrice - comm;
        const bonus = o.patience > 45 ? Math.round(o.totalPrice * 0.08) : 0;
        state.money += net + bonus; state.totalEarned += net + bonus;
        state.dailyStats.onlineRevenue += net; state.dailyStats.onlineCommission += comm;
        state.dailyStats.tips += bonus; state.dailyStats.onlineDelivered++;
        state.reviews++; state.rating = Math.min(5.0, +(state.rating + 0.03).toFixed(2));
        p.hand = null; p.handFrom = null; state.onlineOrders.splice(idx, 1);
        emitSfx('playCash');
        emitFloat(920, 540, `+${DATA.formatTL(net + bonus)} 🛵`, '#4cc9f0');
        addLog(`🛵 Kurye #${o.code} teslim edildi! Net +${DATA.formatTL(net + bonus)}`);
        break;
      }

      case 'unlock_recipe': {
        const r = DATA.getRecipe(action.recipeId);
        if (!r || state.unlockedRecipes.includes(r.id) || state.money < r.unlockCost) return;
        state.money -= r.unlockCost; state.unlockedRecipes.push(r.id);
        emitSfx('playLevelUp'); addLog(`📜 Yeni tarif açıldı: ${r.emoji} ${r.name}`); saveGame();
        break;
      }

      case 'buy_upgrade': {
        const u = DATA.UPGRADES.find((x) => x.id === action.upgradeId);
        if (!u || state.upgrades.includes(u.id) || state.money < u.cost) return;
        if (u.requiresTier && state.venueTier < u.requiresTier) return;
        state.money -= u.cost; state.upgrades.push(u.id); ensureStaffNpcs();
        emitSfx('playLevelUp');
        if (u.id === 'mom_gulsemin_help') {
          emitToast('💐 Gülsemin Hanım mutfağa ücretsiz desteğe geldi! ❤️', 'success');
          addLog('💐 Gülsemin Hanım artık buzdolabı tarafında malzemeleri doğrayıp yardımcı oluyor! ❤️');
        } else if (u.id === 'mom_nurten_help') {
          emitToast('🌸 Nurten Hanım mutfağa ücretsiz desteğe geldi! ❤️', 'success');
          addLog('🌸 Nurten Hanım artık buzdolabı tarafında malzemeleri doğrayıp yardımcı oluyor! ❤️');
        } else {
          addLog(`🔧 Yükseltme alındı: ${u.emoji} ${u.name}`);
          if (u.id === 'bar_fridge_upgrade') {
            emitToast('🧊 Bar İçecek Dolabı kuruldu! Alkollü & Alkolsüz kokteyl servisi artık aktif!', 'success');
          }
        }
        saveGame(true, true);
        break;
      }

      case 'upgrade_tier': {
        const next = DATA.VENUE_TIERS.find((v) => v.tier === state.venueTier + 1);
        if (!next || state.money < next.cost) return;
        state.money -= next.cost; state.venueTier = next.tier;
        ensureStaffNpcs();
        if (next.tier === 2) {
          emitToast('❤️ Yönetim → Aile sekmesinde Gülsemin Hanım & Nurten Hanım ücretsiz açılabilir!', 'success');
          addLog("❤️ Seviye 2 açıldı! Yönetim → Aile sekmesinden Gülsemin Hanım ve Nurten Hanım'ı ücretsiz mutfağa çağırabilirsin.");
        }
        if (next.hasBar) {
          DATA.RECIPES.filter((r) => r.autoUnlockWithBar).forEach((r) => {
            if (!state.unlockedRecipes.includes(r.id)) state.unlockedRecipes.push(r.id);
          });
          emitToast('🍸 Neon Bar açıldı! Yönetim → Ekipman\'dan Bar İçecek Dolabını alıp alkollü & alkolsüz kokteyl servisine başla!', 'success');
        } else {
          emitToast(`🎉 ${next.name} açıldı!`, 'success');
        }
        emitSfx('playLevelUp');
        addLog(`🏗️ MEKAN BÜYÜDÜ: ${next.name}!`);
        saveGame();
        break;
      }

      case 'buy_branch': {
        const b = DATA.BRANCHES.find((x) => x.id === action.branchId);
        if (!b || state.branches.includes(b.id) || state.money < b.cost) return;
        state.money -= b.cost; state.branches.push(b.id);
        emitSfx('playLevelUp'); addLog(`🌍 YENİ ŞUBE: ${b.name} (+${DATA.formatTL(b.dailyIncome)}/gün)`); saveGame(true, true);
        break;
      }
    }

    broadcastStateNow(false);
    hudDirty = true;
  }

  function custPatienceCap(c) { return c.maxPatience || 100; }

  function sendEmote(emoji) {
    RENDERER.spawnEmote(localRole, emoji);
    NET.sendEmote(localRole, emoji);
  }

  function setLocalActivity(act) {
    const me = getLocalPlayer();
    if (!me || me.activity === (act || null)) return;
    me.activity = act || null;
    NET.sendActivity(localRole, me.activity);
    NET.sendPosition(me.x, me.y, me.dir, me.walking, me.hand, true, me.activity);
    hudDirty = true;
  }

  function toggleSyncedMusic() {
    const on = AUDIO.toggleMusic();
    NET.sendMusic(on, localRole);
    return on;
  }

  function setWalkTarget(x, y, onArrive = null, stopDist = 14) {
    walkTarget = { x, y, onArrive, stopDist };
  }
  function clearWalkTarget() { walkTarget = null; }

  function getLocalPlayer() { return state.players[localRole]; }

  return {
    init, getState: () => state, getLocalRole: () => localRole, getLocalPlayer, getNearestTarget: () => nearestTarget,
    getTierData, getDailyFixedCost, getBranchDailyIncome, getConsumeInfo, dispatchAction, sendEmote, setLocalActivity, toggleSyncedMusic, setWalkTarget, clearWalkTarget, notify,
    getSaveSummary, saveGame, loadFromCloudNow, resetSave, syncRoomSaveFromCloud, exportSaveJSON, importSaveJSON, hasLegacySave, migrateLegacyToRoom, getActiveRoomCode: () => activeRoomCode,
  };
})();

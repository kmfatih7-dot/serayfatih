/* =========================================================
   SERAYLAND v6.0 — THE STUDIO EDITION (Master Game Engine)
   2-Story Villa Builder (Undo, Move, Recolor, Copy, Presets),
   6-Plot 3D Greenhouse, Home Cooking, Career Ladders,
   Wardrobe, Daily Quests, Sims Dialogues, School & Karne,
   3D Pets, Party Mode, Fireworks, Firebase + PeerJS Sync
   ========================================================= */
window.SERAY_ENGINE = (() => {
  const DATA = window.SERAY_DATA;
  const CLOUD = window.SERAY_CLOUD;
  const NET = window.SERAY_NET;
  const RENDER = window.SERAY_RENDERER;
  const AUDIO = window.SERAY_AUDIO;

  let myRole = 'fatih';
  let roomCode = '2026';
  let state = null;
  let listeners = {};
  let saveTimer = null;
  let lastCloudPush = 0;
  let undoStack = [];
  let cloudFetchDone = false;
  let lifecycleBound = false;
  let loopStarted = false;
  let simInterval = null;
  let cloudInterval = null;

  const uiState = {
    currentZone: 'home',
    mode: 'play',         // 'play' | 'build'
    activeFloor: 1,       // 1 | 2 | 0 (all)
    wallMode: 'half',     // 'full' | 'half' | 'cutaway'
    buildTool: 'furniture', // 'furniture' | 'move' | 'recolor' | 'copy' | 'floor' | 'wall' | 'bulldoze'
    selectedCatalogId: 'lsofa',
    selectedColor: '#991b1b',
    buildRot: 0,
    gridSnap: 0.5,
    movingItemId: null,
    hoverWorld: null,
  };

  function createDefaultState() {
    const npcRel = {};
    const npcPos = {};
    DATA.NPCS.forEach(n => {
      npcRel[n.id] = 52;
      npcPos[n.id] = { x: n.homeX, z: n.homeZ, tx: n.homeX, tz: n.homeZ };
    });
    return {
      version: 6,
      rev: 0,
      savedAt: 0,
      money: 38000,
      day: 1,
      timeHour: 18.2,
      weather: 'snow',
      floorTheme: 'herringbone',
      wallTheme: 'warm_cream',
      xp: 0,
      level: 1,
      pets: [],
      partyActive: false,
      wheelDay: 0,
      highScores: { barista: 0, snow: 0, piano: 0 },
      greenhouse: Array.from({ length: 6 }, () => ({ cropId: null, plantedAt: 0 })),
      stats: { placedCount: 0, talkCount: 0, cookCount: 0, harvestCount: 0, miniGameCount: 0, workCount: 0, partyCount: 0, petCount: 0 },
      claimedQuests: {},
      careers: { fatih: { level: 1, xp: 0 }, doga: { level: 1, xp: 0 } },
      players: {
        fatih: {
          name: 'Fatih', zone: 'home', floor: 1, x: -2.2, z: 6.5, tx: -2.2, tz: 6.5,
          wardrobe: { shirt: '#2563eb', scarf: '#ef4444', hair: '#1e293b' },
          needs: { energy: 92, hunger: 86, fun: 85, hygiene: 92, social: 82, happiness: 88, love: 92 }
        },
        doga: {
          name: 'Doğa', zone: 'home', floor: 1, x: 2.2, z: 6.5, tx: 2.2, tz: 6.5,
          wardrobe: { shirt: '#ec4899', scarf: '#facc15', hair: '#451a03' },
          needs: { energy: 92, hunger: 86, fun: 85, hygiene: 92, social: 82, happiness: 88, love: 92 }
        }
      },
      // Starter empty-ish cozy pieces so villa feels welcoming yet ready for Doğa to design!
      furniture: [
        { id: 'f_init_tree', type: 'xmas_tree', x: -9.5, z: -1.5, rot: 0, col: '#15803d', floor: 1 },
        { id: 'f_init_fire', type: 'fire', x: -10.6, z: 3.5, rot: 1, col: '#64748b', floor: 1 },
      ],
      children: [],
      pendingQuestion: null,
      npcRel,
      npcPos,
      bag: { cinnamon: 2, salep: 2 },
      vacation: null,
      chat: [{ from: '🎄 SERAYLAND', text: '2 Katlı 3D Beylikdüzü Villanıza hoş geldiniz! Alt bardan "🔨 Ev Diz" ile 52 mobilya, 2 kat, duvar boyası ve şablonları deneyin!' }]
    };
  }

  function sanitizeState(raw) {
    const def = createDefaultState();
    if (!raw || typeof raw !== 'object') return def;
    const s = Object.assign(def, raw);
    s.players = s.players || def.players;
    ['fatih', 'doga'].forEach(r => {
      if (!s.players[r]) s.players[r] = def.players[r];
      s.players[r].needs = Object.assign({}, def.players[r].needs, s.players[r].needs || {});
      s.players[r].wardrobe = Object.assign({}, def.players[r].wardrobe, s.players[r].wardrobe || {});
      if (!s.players[r].zone) s.players[r].zone = 'home';
      if (!s.players[r].floor) s.players[r].floor = 1;
    });
    if (!Array.isArray(s.furniture)) s.furniture = def.furniture;
    s.furniture.forEach(f => { if (!f.floor) f.floor = 1; });
    if (!Array.isArray(s.children)) s.children = [];
    if (!Array.isArray(s.chat)) s.chat = def.chat;
    if (!s.npcRel) s.npcRel = def.npcRel;
    if (!s.npcPos) s.npcPos = def.npcPos;
    DATA.NPCS.forEach(n => {
      if (s.npcRel[n.id] == null) s.npcRel[n.id] = 52;
      if (!s.npcPos[n.id]) s.npcPos[n.id] = { x: n.homeX, z: n.homeZ, tx: n.homeX, tz: n.homeZ };
    });
    if (!s.bag) s.bag = {};
    if (typeof s.xp !== 'number') s.xp = 0;
    if (typeof s.level !== 'number') s.level = 1;
    if (!Array.isArray(s.pets)) s.pets = [];
    if (!s.highScores) s.highScores = { barista: 0, snow: 0, piano: 0 };
    if (!Array.isArray(s.greenhouse) || s.greenhouse.length !== 6) s.greenhouse = def.greenhouse;
    s.stats = Object.assign({}, def.stats, s.stats || {});
    if (!s.claimedQuests) s.claimedQuests = {};
    if (!s.careers) s.careers = def.careers;
    if (!s.wallTheme) s.wallTheme = 'warm_cream';
    if (!s.weather) s.weather = 'snow';
    if (typeof s.rev !== 'number') s.rev = 0;
    if (typeof s.savedAt !== 'number') s.savedAt = 0;
    return s;
  }

  function setListeners(l) { listeners = l || {}; }
  function emit(name, ...args) { if (listeners[name]) listeners[name](...args); }
  function getState() { return state; }
  function getUiState() { return uiState; }
  function getMyRole() { return myRole; }
  function getMe() { return state.players[myRole]; }
  function getPartnerRole() { return myRole === 'fatih' ? 'doga' : 'fatih'; }

  function getVillaDecoScore() {
    if (!state) return 0;
    let pts = 0;
    state.furniture.forEach(f => {
      const def = DATA.FURNITURE.find(x => x.id === f.type);
      pts += def ? (def.deco || 10) : 10;
    });
    if (state.floorTheme !== 'oak') pts += 25;
    if (state.wallTheme !== 'warm_cream') pts += 25;
    return pts;
  }

  function popAtMe(text, bg) {
    const me = getMe();
    if (!me) return;
    const y = (uiState.currentZone === 'home' && me.floor === 2) ? 6.2 : 2.7;
    RENDER.spawnFloatingText(me.x, y, me.z, text, bg);
  }

  function applyRemoteState(remote, preserveLocalPos = true) {
    if (!remote || typeof remote !== 'object') return;
    const prevMy = preserveLocalPos && state && state.players && state.players[myRole]
      ? Object.assign({}, state.players[myRole], {
          needs: Object.assign({}, state.players[myRole].needs || {}),
          wardrobe: Object.assign({}, state.players[myRole].wardrobe || {}),
        }) : null;
    state = sanitizeState(remote);
    if (prevMy) {
      state.players[myRole].x = prevMy.x;
      state.players[myRole].z = prevMy.z;
      state.players[myRole].tx = prevMy.tx;
      state.players[myRole].tz = prevMy.tz;
      state.players[myRole].zone = prevMy.zone;
      state.players[myRole].floor = prevMy.floor;
      state.players[myRole].pose = prevMy.pose || 'idle';
      state.players[myRole].needs = prevMy.needs;
      state.players[myRole].wardrobe = prevMy.wardrobe;
    }
    emit('onHudUpdate', state, uiState);
    emit('onQuestsUpdate');
    emit('onChatMsg');
  }

  function isRemoteNewer(remote, local) {
    if (!remote || typeof remote !== 'object') return false;
    if (!local) return true;
    const rRev = Number(remote.rev || 0), lRev = Number(local.rev || 0);
    if (rRev > lRev) return true;
    const rAt = Number(remote.savedAt || 0), lAt = Number(local.savedAt || 0);
    if (rAt > lAt + 350) return true;
    if (rRev === 0 && lRev === 0 && remote.furniture && local.furniture && remote.furniture.length !== local.furniture.length) return true;
    return false;
  }

  async function start(role, code, onReady) {
    myRole = role;
    roomCode = code;
    cloudFetchDone = false;
    emit('onCloudStatus', 'saving');
    try {
      const remote = await CLOUD.fetchRoom(roomCode);
      const ok = CLOUD.wasLastFetchOk ? CLOUD.wasLastFetchOk(roomCode) : true;
      cloudFetchDone = ok;
      state = sanitizeState(remote);
      emit('onCloudStatus', ok ? 'ok' : 'error');
      if (!ok) {
        emit('onToast', '⚠️ Buluta geçici erişilemedi — mevcut bulut kaydın korunuyor.', 'warn');
      }
    } catch (e) {
      state = createDefaultState();
      cloudFetchDone = false;
      emit('onCloudStatus', 'error');
    }
    uiState.currentZone = getMe().zone || 'home';
    uiState.activeFloor = getMe().floor || 1;

    NET.setCallbacks({
      onStatus: (info) => emit('onNetStatus', info),
      onStateSync: (data) => handleNetMessage({ t: 'state', data }),
      onRemotePos: (msg) => handleNetMessage(msg),
      onChat: (msg) => handleNetMessage(msg),
      onFireworks: () => RENDER.launchFireworks(),
      onPeerJoined: () => {
        if (!state) return;
        NET.send({ t: 'state', data: state });
        const me = getMe();
        if (me) NET.send({ t: 'pos', role: myRole, x: me.x, z: me.z, tx: me.tx, tz: me.tz, zone: me.zone, floor: me.floor || 1 });
      },
      onRemoteStream: (stream) => emit('onRemoteStream', stream),
      onScreenShareEnded: () => emit('onScreenShareEnded'),
    });
    NET.enterRoom(roomCode, () => {});

    if (!lifecycleBound) {
      lifecycleBound = true;
      window.addEventListener('beforeunload', () => saveNow(true, true));
      window.addEventListener('pagehide', () => saveNow(true, true));
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          saveNow(true, true);
        } else {
          lastFrame = performance.now();
          pollCloudSync(true);
        }
      });
      window.addEventListener('online', async () => {
        emit('onCloudStatus', 'saving');
        await pollCloudSync(true);
        if (cloudFetchDone) await saveNow(true, false);
        emit('onToast', '🌐 İnternet bağlantısı geri geldi — bulut eşitlendi!', 'success');
      });
      window.addEventListener('offline', () => {
        emit('onCloudStatus', 'error');
        emit('onToast', '⚠️ İnternet koptu — bağlantı gelince otomatik buluta eşitlenecek.', 'warn');
      });
    }

    if (onReady) onReady();
    emit('onHudUpdate', state, uiState);
    emit('onZoneChange', uiState.currentZone);
    emit('onQuestsUpdate');

    if (!loopStarted) {
      loopStarted = true;
      requestAnimationFrame(mainLoop);
    }
    if (simInterval) clearInterval(simInterval);
    if (cloudInterval) clearInterval(cloudInterval);
    simInterval = setInterval(simTick, 1000);
    cloudInterval = setInterval(() => pollCloudSync(false), 6500);
  }

  function handleNetMessage(msg) {
    if (!msg || !state) return;
    if (msg.t === 'state' && msg.data) {
      if (isRemoteNewer(msg.data, state)) {
        applyRemoteState(msg.data, true);
      }
    } else if (msg.t === 'pos' && msg.role && state.players[msg.role]) {
      if (msg.role === myRole && NET.getMode() === 'peer') {
        myRole = msg.role === 'fatih' ? 'doga' : 'fatih';
        const newMe = getMe();
        if (newMe) {
          uiState.currentZone = newMe.zone || 'home';
          uiState.activeFloor = newMe.floor || 1;
          NET.send({ t: 'pos', role: myRole, x: newMe.x, z: newMe.z, tx: newMe.tx, tz: newMe.tz, zone: newMe.zone, floor: newMe.floor || 1, pose: newMe.pose });
        }
        emit('onHudUpdate', state, uiState);
        emit('onToast', `✨ Aynı odadasınız! Karakterin otomatik ${myRole === 'fatih' ? '💙 Fatih' : '💖 Doğa'} olarak ayarlandı.`, 'success');
      }
      if (msg.role !== myRole) {
        const p = state.players[msg.role];
        p.x = msg.x; p.z = msg.z; p.tx = msg.tx; p.tz = msg.tz; p.zone = msg.zone || 'home'; p.floor = msg.floor || 1;
        if (msg.pose) p.pose = msg.pose;
      }
    } else if (msg.t === 'chat' && msg.text) {
      state.chat.push({ from: msg.from, text: msg.text });
      if (state.chat.length > 40) state.chat.shift();
      emit('onChatMsg');
    }
  }

  function broadcastState() {
    if (!state) return;
    state.rev = (state.rev || 0) + 1;
    state.savedAt = Date.now();
    NET.send({ t: 'state', data: state });
    scheduleSave();
  }
  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveNow(true, false), 1100);
  }
  async function saveNow(silent = false, keepalive = false, force = false) {
    if (!state) return false;
    if (!cloudFetchDone && !force) {
      if (!silent) emit('onToast', '⚠️ Önce buluttan yükleme yapılmalı (mevcut bulut kaydın korunuyor).', 'warn');
      return false;
    }
    state.savedAt = Date.now();
    emit('onCloudStatus', 'saving');
    try {
      const ok = await CLOUD.pushRoomNow(roomCode, state, keepalive);
      if (ok) {
        lastCloudPush = Date.now();
        cloudFetchDone = true;
        emit('onCloudStatus', 'ok');
        if (!silent) emit('onToast', `☁️ Oda ${roomCode} buluta kaydedildi!`, 'success');
        return true;
      }
      emit('onCloudStatus', 'error');
      if (!silent) emit('onToast', 'Bulut kaydı tekrar denenecek.', 'warn');
      return false;
    } catch (e) {
      emit('onCloudStatus', 'error');
      if (!silent) emit('onToast', 'Bulut kaydı tekrar denenecek.', 'warn');
      return false;
    }
  }
  async function pollCloudSync(force = false) {
    if (!state) return;
    if (!force && Date.now() - lastCloudPush < 4000) return;
    try {
      const remote = await CLOUD.fetchRoom(roomCode);
      const ok = CLOUD.wasLastFetchOk ? CLOUD.wasLastFetchOk(roomCode) : true;
      if (!ok) return;
      cloudFetchDone = true;
      if (remote && isRemoteNewer(remote, state)) {
        applyRemoteState(remote, true);
      }
    } catch (_) {}
  }
  async function reloadFromCloud() {
    if (!roomCode) return false;
    emit('onCloudStatus', 'saving');
    const remote = await CLOUD.fetchRoom(roomCode, 2);
    const ok = CLOUD.wasLastFetchOk ? CLOUD.wasLastFetchOk(roomCode) : true;
    if (!ok) {
      emit('onCloudStatus', 'error');
      emit('onToast', '⚠️ Buluta ulaşılamadı, internetini kontrol edip tekrar dene.', 'warn');
      return false;
    }
    cloudFetchDone = true;
    emit('onCloudStatus', 'ok');
    if (remote && typeof remote.money === 'number') {
      applyRemoteState(remote, false);
      uiState.currentZone = getMe().zone || 'home';
      uiState.activeFloor = getMe().floor || 1;
      emit('onZoneChange', uiState.currentZone);
      emit('onToast', `☁️ Oda ${roomCode} bulut kaydı tamamen yüklendi!`, 'success');
      return true;
    }
    emit('onToast', `Oda ${roomCode} için bulutta kayıt bulunamadı.`, 'info');
    return false;
  }
  async function resetSave(deleteCloud = false) {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (deleteCloud && CLOUD.deleteRoom) {
      await CLOUD.deleteRoom(roomCode);
    } else if (CLOUD.clearLocal) {
      CLOUD.clearLocal(roomCode);
    }
    cloudFetchDone = true;
    state = createDefaultState();
    state.rev = 1;
    state.savedAt = Date.now();
    uiState.currentZone = 'home';
    uiState.activeFloor = 1;
    if (!deleteCloud) {
      await CLOUD.pushRoomNow(roomCode, state, false);
    }
    NET.send({ t: 'state', data: state });
    emit('onHudUpdate', state, uiState);
    emit('onZoneChange', 'home');
    emit('onQuestsUpdate');
    emit('onChatMsg');
    emit('onCloudStatus', 'ok');
    emit('onToast', deleteCloud ? `🗑️ Oda ${roomCode} bulut kaydı tamamen silindi ve sıfırlandı!` : `🔄 Oda ${roomCode} başlangıç haline sıfırlandı!`, 'success');
    return true;
  }
  function exportSaveJSON() {
    return JSON.stringify(state || createDefaultState());
  }
  async function importSaveJSON(str) {
    try {
      const parsed = JSON.parse(str);
      if (!parsed || typeof parsed.money !== 'number') return false;
      state = sanitizeState(parsed);
      state.rev = (state.rev || 0) + 1;
      state.savedAt = Date.now();
      cloudFetchDone = true;
      await CLOUD.pushRoomNow(roomCode, state, false);
      NET.send({ t: 'state', data: state });
      uiState.currentZone = getMe().zone || 'home';
      uiState.activeFloor = getMe().floor || 1;
      emit('onHudUpdate', state, uiState);
      emit('onZoneChange', uiState.currentZone);
      emit('onQuestsUpdate');
      emit('onChatMsg');
      return true;
    } catch { return false; }
  }

  // --- SIMULATION LOOP ---
  let lastFrame = performance.now();
  function mainLoop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (state) {
      ['fatih', 'doga'].forEach(r => {
        const p = state.players[r];
        if (!p) return;
        const dx = p.tx - p.x, dz = p.tz - p.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.12) {
          const sp = 5.4 * dt;
          p.x += (dx / dist) * Math.min(sp, dist);
          p.z += (dz / dist) * Math.min(sp, dist);
        }
      });
      DATA.NPCS.filter(n => n.zone === uiState.currentZone).forEach(n => {
        const rt = state.npcPos[n.id];
        if (!rt) return;
        const dx = rt.tx - rt.x, dz = rt.tz - rt.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.12) {
          const sp = 2.0 * dt;
          rt.x += (dx / dist) * Math.min(sp, dist);
          rt.z += (dz / dist) * Math.min(sp, dist);
        }
      });
      RENDER.renderFrame(state, uiState, myRole);
    }
    requestAnimationFrame(mainLoop);
  }

  let tickCount = 0;
  function simTick() {
    if (!state) return;
    tickCount++;
    state.timeHour += 0.02;
    if (state.timeHour >= 24) { state.timeHour -= 24; state.day += 1; }

    const me = getMe();
    const n = me.needs;
    if (uiState.mode !== 'build') {
      n.energy = Math.max(5, n.energy - 0.12);
      n.hunger = Math.max(5, n.hunger - 0.14);
      n.hygiene = Math.max(5, n.hygiene - 0.08);
      n.fun = Math.max(5, n.fun - 0.11);
    }

    let nearPerson = false;
    const partner = state.players[getPartnerRole()];
    if (partner && partner.zone === me.zone && Math.hypot(partner.x - me.x, partner.z - me.z) < 6.5) nearPerson = true;
    DATA.NPCS.filter(x => x.zone === me.zone).forEach(npc => {
      const rt = state.npcPos[npc.id];
      if (rt && Math.hypot(rt.x - me.x, rt.z - me.z) < 6.0) nearPerson = true;
    });

    if (nearPerson) {
      n.social = Math.min(100, n.social + 0.35);
      n.happiness = Math.min(100, n.happiness + 0.2);
    } else {
      n.social = Math.max(5, n.social - 0.34);
      if (n.social < 45) n.happiness = Math.max(5, n.happiness - 0.35);
    }

    // Villa comfort passive happiness bonus!
    if (uiState.currentZone === 'home' && getVillaDecoScore() >= 100) {
      n.happiness = Math.min(100, n.happiness + 0.12);
    }

    if (tickCount % 6 === 0) {
      DATA.NPCS.filter(x => x.zone === uiState.currentZone).forEach(npc => {
        const rt = state.npcPos[npc.id];
        if (rt && Math.random() < 0.45) {
          rt.tx = npc.homeX + (Math.random() - 0.5) * 6.5;
          rt.tz = npc.homeZ + (Math.random() - 0.5) * 6.5;
        }
      });
    }

    // Autonomous Child Questions
    if (tickCount % 32 === 0 && state.children.length > 0 && !state.pendingQuestion) {
      const kid = state.children[Math.floor(Math.random() * state.children.length)];
      const qIdx = Math.floor(Math.random() * DATA.CHILD_QUESTIONS.length);
      state.pendingQuestion = { childId: kid.id, childName: kid.name, qIdx };
      emit('onPendingQuestion', state.pendingQuestion);
      AUDIO.sfx('coin');
    }

    // Autonomous Fun Istanbul Surprise Events (every ~70s in play mode)
    if (tickCount % 70 === 0 && uiState.mode === 'play' && Math.random() < 0.65) {
      triggerRandomEvent();
    }

    // Periodic 15s auto-save so sudden tab kill on mobile/PC never loses progress
    if (tickCount % 15 === 0 && cloudFetchDone) {
      saveNow(true, false);
    }

    emit('onHudUpdate', state, uiState);
  }

  // --- TRAVEL & FLOOR SWITCHING ---
  function travelToZone(zoneId) {
    const z = DATA.ZONES.find(x => x.id === zoneId);
    if (!z || !state) return;
    uiState.currentZone = zoneId;
    if (zoneId !== 'home') uiState.mode = 'play';
    const me = getMe();
    me.zone = zoneId;
    me.floor = 1;
    me.x = 0; me.z = zoneId === 'home' ? 7.5 : 6;
    me.tx = me.x; me.tz = me.z;
    RENDER.resetCam();
    AUDIO.sfx('click');
    NET.send({ t: 'pos', role: myRole, x: me.x, z: me.z, tx: me.tx, tz: me.tz, zone: me.zone, floor: me.floor });
    scheduleSave();
    emit('onZoneChange', zoneId);
    emit('onToast', `${z.icon} ${z.name} bölgesine geldin!`, 'info');
  }

  function setActiveFloor(fl) {
    uiState.activeFloor = fl;
    const me = getMe();
    if (me && uiState.currentZone === 'home') {
      me.floor = fl === 2 ? 2 : 1;
      NET.send({ t: 'pos', role: myRole, x: me.x, z: me.z, tx: me.tx, tz: me.tz, zone: me.zone, floor: me.floor });
      scheduleSave();
    }
    RENDER.centerOn(0, 3.5, fl === 2 ? 4.6 : 1.4);
    AUDIO.sfx('click');
    emit('onHudUpdate', state, uiState);
  }

  // --- WORLD CLICK HANDLING ---
  function handleWorldClick(hit) {
    if (!hit || !state) return;

    if (uiState.mode === 'build' && uiState.currentZone === 'home') {
      if (uiState.buildTool === 'bulldoze' && hit.hitType === 'furniture') {
        sellFurniture(hit.id); return;
      }
      if (uiState.buildTool === 'recolor' && hit.hitType === 'furniture') {
        recolorFurniture(hit.id, uiState.selectedColor); return;
      }
      if (uiState.buildTool === 'copy' && hit.hitType === 'furniture') {
        const src = state.furniture.find(f => f.id === hit.id);
        if (src) {
          uiState.selectedCatalogId = src.type;
          uiState.selectedColor = src.col;
          uiState.buildRot = src.rot || 0;
          uiState.buildTool = 'furniture';
          AUDIO.sfx('click');
          emit('onToast', '📋 Mobilya kopyalandı! Yerleştirmek için yere tıkla.', 'info');
          emit('onHudUpdate', state, uiState);
        }
        return;
      }
      if (uiState.buildTool === 'move') {
        if (!uiState.movingItemId && hit.hitType === 'furniture') {
          uiState.movingItemId = hit.id;
          const it = state.furniture.find(f => f.id === hit.id);
          if (it) uiState.buildRot = it.rot || 0;
          AUDIO.sfx('click');
          emit('onToast', '✋ Mobilya seçildi! Yeni yerine tıkla (R ile döndür).', 'info');
          return;
        }
        if (uiState.movingItemId && hit.point) {
          const it = state.furniture.find(f => f.id === uiState.movingItemId);
          if (it) {
            pushUndo();
            it.x = clampBuildX(snapCoord(hit.point.x));
            it.z = clampBuildZ(snapCoord(hit.point.z));
            it.rot = uiState.buildRot;
            it.floor = uiState.activeFloor === 2 ? 2 : 1;
            uiState.movingItemId = null;
            AUDIO.sfx('place');
            broadcastState();
            emit('onToast', '✅ Mobilya taşındı!', 'success');
          }
          return;
        }
      }
      if (uiState.buildTool === 'furniture' && hit.point) {
        placeFurniture(uiState.selectedCatalogId, hit.point.x, hit.point.z);
      }
      return;
    }

    // Play Mode
    if (hit.hitType === 'npc') { openNpcDialogue(hit.id); return; }
    if (hit.hitType === 'child') { openChildDialogue(hit.id.replace('kid_', '')); return; }
    if (hit.hitType === 'player') {
      const clickedRole = hit.id.replace('player_', '');
      if (clickedRole !== myRole) { openPartnerDialogue(clickedRole); return; }
    }
    if (hit.hitType === 'pet') { petAnimal(hit.id); return; }
    if (hit.hitType === 'plot') { handlePlotClick(hit.id); return; }
    if (hit.hitType === 'neighbor_house') { visitNeighborHouse(hit.id); return; }
    if (hit.hitType === 'furniture') { interactWithFurniture(hit.id); return; }

    if (hit.point) {
      const me = getMe();
      me.pose = 'idle';
      const isVisit = uiState.currentZone && uiState.currentZone.startsWith('visit_');
      me.tx = isVisit ? Math.max(-6, Math.min(6, hit.point.x)) : Math.max(-28, Math.min(28, hit.point.x));
      me.tz = isVisit ? Math.max(-4, Math.min(4, hit.point.z)) : Math.max(-20, Math.min(22, hit.point.z));
      NET.send({ t: 'pos', role: myRole, x: me.x, z: me.z, tx: me.tx, tz: me.tz, zone: me.zone, floor: me.floor });
      scheduleSave();
    }
  }

  // --- ARCHITECTURAL BUILD TOOLS ---
  function pushUndo() {
    undoStack.push(JSON.stringify(state.furniture));
    if (undoStack.length > 20) undoStack.shift();
  }
  function undoBuild() {
    if (!undoStack.length) { emit('onToast', 'Geri alınacak işlem yok.', 'info'); return; }
    state.furniture = JSON.parse(undoStack.pop());
    AUDIO.sfx('click');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onToast', '↩️ Son mimari işlem geri alındı.', 'info');
  }

  function snapCoord(v) {
    const s = uiState.gridSnap || 0.5;
    return Math.round(v / s) * s;
  }
  function clampBuildX(v) { return Math.max(-18, Math.min(18, v)); }
  function clampBuildZ(v) { return Math.max(-14, Math.min(16, v)); }
  function cycleGridSnap() {
    const steps = [0.5, 0.25, 0.05];
    const idx = steps.indexOf(uiState.gridSnap);
    uiState.gridSnap = steps[(idx + 1) % steps.length];
    AUDIO.sfx('click');
    return uiState.gridSnap;
  }
  function startDragFurniture(id) {
    const it = state && state.furniture.find(f => f.id === id);
    if (!it) return false;
    pushUndo();
    uiState.movingItemId = id;
    uiState.buildRot = it.rot || 0;
    AUDIO.sfx('click');
    return true;
  }
  function updateDragFurniture(wx, wz) {
    if (!uiState.movingItemId || !state) return;
    const it = state.furniture.find(f => f.id === uiState.movingItemId);
    if (!it) return;
    it.x = clampBuildX(snapCoord(wx));
    it.z = clampBuildZ(snapCoord(wz));
    it.rot = uiState.buildRot;
    it.floor = uiState.activeFloor === 2 ? 2 : 1;
  }
  function finishDragFurniture() {
    if (!uiState.movingItemId) return;
    uiState.movingItemId = null;
    AUDIO.sfx('place');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onToast', '✅ Yeni konumuna yerleştirildi!', 'success');
  }

  function placeFurniture(typeId, wx, wz) {
    const def = DATA.FURNITURE.find(f => f.id === typeId);
    if (!def) return;
    if (state.money < def.price) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return; }
    pushUndo();
    state.money -= def.price;
    const fl = uiState.activeFloor === 2 ? 2 : 1;
    const item = {
      id: 'f_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      type: def.id,
      x: clampBuildX(snapCoord(wx)),
      z: clampBuildZ(snapCoord(wz)),
      rot: uiState.buildRot,
      col: uiState.selectedColor || def.col,
      floor: fl,
    };
    state.furniture.push(item);
    state.stats.placedCount = (state.stats.placedCount || 0) + 1;
    addXp(12);
    AUDIO.sfx('place');
    RENDER.spawnFloatingText(item.x, (fl === 2 ? 4.8 : 1.6), item.z, `${def.icon} +${def.deco} Dekor`, 'rgba(14,165,233,0.92)');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onQuestsUpdate');
  }

  function recolorFurniture(id, hex) {
    const f = state.furniture.find(x => x.id === id);
    if (!f) return;
    pushUndo();
    f.col = hex;
    AUDIO.sfx('place');
    broadcastState();
    emit('onToast', '🎨 Mobilya rengi yenilendi!', 'success');
  }

  function sellFurniture(id) {
    const idx = state.furniture.findIndex(f => f.id === id);
    if (idx === -1) return;
    pushUndo();
    const f = state.furniture[idx];
    const def = DATA.FURNITURE.find(x => x.id === f.type);
    const refund = Math.round((def ? def.price : 500) * 0.8);
    state.furniture.splice(idx, 1);
    state.money += refund;
    AUDIO.sfx('coin');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onToast', `💰 Eşya satıldı (+₺${refund.toLocaleString('tr-TR')})`, 'info');
  }

  function setFloorTheme(themeId) {
    const th = DATA.FLOOR_THEMES.find(x => x.id === themeId);
    if (!th || state.floorTheme === themeId) return;
    if (state.money < th.price) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return; }
    state.money -= th.price;
    state.floorTheme = themeId;
    AUDIO.sfx('place');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onToast', `🪵 Zemin "${th.name}" olarak yenilendi!`, 'success');
  }

  function setWallTheme(wallId) {
    const wt = DATA.WALL_THEMES.find(x => x.id === wallId);
    if (!wt || state.wallTheme === wallId) return;
    if (state.money < wt.price) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return; }
    state.money -= wt.price;
    state.wallTheme = wallId;
    AUDIO.sfx('place');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onToast', `🧱 Duvarlar "${wt.name}" olarak boyandı!`, 'success');
  }

  function applyVillaPreset(presetId) {
    const pr = DATA.VILLA_PRESETS.find(p => p.id === presetId);
    if (!pr) return;
    pushUndo();
    state.floorTheme = pr.floorTheme;
    state.wallTheme = pr.wallTheme;
    state.furniture = pr.items.map((it, idx) => ({
      id: 'fp_' + Date.now() + '_' + idx,
      type: it.type, x: it.x, z: it.z, rot: it.rot || 0, col: it.col, floor: it.floor || 1
    }));
    AUDIO.sfx('coin');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onToast', `🏡 "${pr.name}" 2 katlı villana uygulandı! İstediğin eşyayı taşıyıp değiştirebilirsin.`, 'success');
  }

  // --- GREENHOUSE & HOME COOKING ---
  function handlePlotClick(plotIdx) {
    const plot = state.greenhouse[plotIdx];
    if (!plot) return;
    if (!plot.cropId) {
      emit('onOpenModal', 'kitchen');
      return;
    }
    const cropDef = DATA.GARDEN_CROPS.find(c => c.id === plot.cropId);
    const elapsed = (Date.now() - plot.plantedAt) / 1000;
    if (cropDef && elapsed >= cropDef.growSec) {
      harvestPlot(plotIdx);
    } else if (cropDef) {
      const rem = Math.max(1, Math.ceil(cropDef.growSec - elapsed));
      emit('onToast', `${cropDef.icon} ${cropDef.name} büyüyor... (${rem} sn kaldı)`, 'info');
    }
  }

  function plantCrop(plotIdx, cropId) {
    const plot = state.greenhouse[plotIdx];
    const crop = DATA.GARDEN_CROPS.find(c => c.id === cropId);
    if (!plot || !crop || plot.cropId) return false;
    if (state.money < crop.seedCost) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return false; }
    state.money -= crop.seedCost;
    plot.cropId = crop.id;
    plot.plantedAt = Date.now();
    AUDIO.sfx('place');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onToast', `🌱 ${crop.icon} ${crop.name} seraya ekildi! (${crop.growSec} sn içinde hasat edilir)`, 'success');
    return true;
  }

  function harvestPlot(plotIdx) {
    const plot = state.greenhouse[plotIdx];
    if (!plot || !plot.cropId) return false;
    const crop = DATA.GARDEN_CROPS.find(c => c.id === plot.cropId);
    if (!crop) return false;
    const elapsed = (Date.now() - plot.plantedAt) / 1000;
    if (elapsed < crop.growSec) { emit('onToast', 'Henüz olgunlaşmadı!', 'warn'); return false; }
    plot.cropId = null;
    plot.plantedAt = 0;
    state.money += crop.sellPrice;
    state.stats.harvestCount = (state.stats.harvestCount || 0) + 1;
    getMe().needs.happiness = Math.min(100, getMe().needs.happiness + 14);
    addXp(25);
    AUDIO.sfx('harvest');
    popAtMe(`${crop.icon} +₺${crop.sellPrice}`, 'rgba(22,163,74,0.92)');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onQuestsUpdate');
    emit('onToast', `🧺 ${crop.icon} ${crop.name} hasat edildi (+₺${crop.sellPrice})!`, 'success');
    return true;
  }

  function cookRecipe(recipeId) {
    if (uiState.currentZone !== 'home') { emit('onToast', '🍳 Yemek pişirmek için önce 🏡 Villa (Ev) bölgesine dönmelisin!', 'warn'); return false; }
    const rec = DATA.RECIPES.find(r => r.id === recipeId);
    if (!rec) return false;
    if (state.money < rec.cost) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return false; }
    state.money -= rec.cost;
    const me = getMe();
    if (rec.hunger) me.needs.hunger = Math.min(100, me.needs.hunger + rec.hunger);
    if (rec.hap) me.needs.happiness = Math.min(100, me.needs.happiness + rec.hap);
    if (rec.love) me.needs.love = Math.min(100, me.needs.love + rec.love);
    if (rec.soc) me.needs.social = Math.min(100, me.needs.social + rec.soc);
    if (rec.energy) me.needs.energy = Math.min(100, me.needs.energy + rec.energy);
    state.stats.cookCount = (state.stats.cookCount || 0) + 1;
    addXp(rec.xp || 25);
    AUDIO.sfx('coin');
    popAtMe(`${rec.icon} Afiyet olsun!`, 'rgba(234,88,12,0.92)');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onQuestsUpdate');
    emit('onToast', `🍳 ${rec.icon} ${rec.name} pişti ve afiyetle yendi!`, 'success');
    return true;
  }

  // --- CAREERS & WARDROBE & QUESTS ---
  function doCareerShift(fromHomeDesk = false) {
    if (!fromHomeDesk && uiState.currentZone !== 'work') { emit('onToast', '💼 İş vardiyası yapmak için önce 💼 İş bölgesine gitmelisin!', 'warn'); return false; }
    const me = getMe();
    if (me.needs.energy < 20) { emit('onToast', 'Çok yorgunsun! Önce biraz dinlen veya kahve iç.', 'warn'); return false; }
    const c = state.careers[myRole] || { level: 1, xp: 0 };
    const ladder = DATA.CAREERS[myRole];
    const curTier = ladder[Math.min(c.level - 1, ladder.length - 1)];
    state.money += curTier.pay;
    me.needs.energy = Math.max(5, me.needs.energy - 18);
    me.needs.social = Math.min(100, me.needs.social + 10);
    c.xp += 45;
    state.stats.workCount = (state.stats.workCount || 0) + 1;
    addXp(35);

    const nextTier = ladder[c.level];
    if (nextTier && c.xp >= nextTier.xpNeed) {
      c.level += 1;
      state.money += 1500;
      RENDER.launchFireworks();
      AUDIO.sfx('firework');
      emit('onToast', `🎉 TERFİ ALDIN! Yeni unvan: ${nextTier.title} (+₺1.500 prim!)`, 'success');
    } else {
      AUDIO.sfx('coin');
      emit('onToast', `💼 Vardiya tamamlandı! +₺${curTier.pay.toLocaleString('tr-TR')} kazandın.`, 'success');
    }
    state.careers[myRole] = c;
    popAtMe(`💼 +₺${curTier.pay}`, 'rgba(37,99,235,0.92)');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onQuestsUpdate');
    return true;
  }

  function updateWardrobe(part, val) {
    const me = getMe();
    me.wardrobe = me.wardrobe || {};
    me.wardrobe[part] = val;
    AUDIO.sfx('click');
    broadcastState();
    emit('onToast', '👗 3D karakter stilin güncellendi!', 'success');
  }

  function claimQuest(questId) {
    const q = DATA.QUESTS.find(x => x.id === questId);
    if (!q || state.claimedQuests[questId]) return false;
    const prog = state.stats[q.stat] || 0;
    if (prog < q.target) return false;
    state.claimedQuests[questId] = true;
    state.money += q.rewardMoney;
    addXp(q.rewardXp);
    RENDER.launchFireworks();
    AUDIO.sfx('firework');
    popAtMe(`🏆 +₺${q.rewardMoney}`, 'rgba(234,179,8,0.95)');
    broadcastState();
    emit('onHudUpdate', state, uiState);
    emit('onQuestsUpdate');
    emit('onToast', `🏆 Görev tamamlandı: ${q.title} (+₺${q.rewardMoney} & +${q.rewardXp} XP)!`, 'success');
    return true;
  }

  // --- DIALOGUES ---
  function openNpcDialogue(npcId) {
    const npc = DATA.NPCS.find(n => n.id === npcId);
    if (!npc) return;
    const rt = state.npcPos[npcId];
    const me = getMe();
    if (rt) { me.tx = rt.x + 1.2; me.tz = rt.z + 1.2; }
    AUDIO.sfx('click');
    emit('onOpenDialogue', {
      kind: 'npc', id: npc.id, title: npc.name,
      subtitle: `${npc.role} • 💛 İlişki: ${Math.round(state.npcRel[npc.id] || 50)}%`,
      text: npc.greeting, choices: npc.choices.map((c, idx) => ({ idx, label: c.label }))
    });
  }
  function openPartnerDialogue(partnerRole) {
    const p = state.players[partnerRole];
    if (!p) return;
    AUDIO.sfx('click');
    emit('onOpenDialogue', {
      kind: 'partner', id: partnerRole, title: `💖 ${p.name}`, subtitle: 'Hayat Arkadaşın',
      text: 'Selam birtanem! Bugün İstanbul’da birlikte ne yapalım?',
      choices: [
        { idx: 0, label: '❤️ Sarıl ve öp (+Aşk, +Mutluluk)' },
        { idx: 1, label: '☕ Günün nasıl geçtiğini sor (+İlişki)' },
        { idx: 2, label: '🎬 Birlikte Sinema / Ekran Paylaşımı açalım!' },
        { idx: 3, label: '🌊 Bakırköy Sahile yürüyüşe gidelim!' },
      ]
    });
  }
  function openChildDialogue(childId) {
    const kid = state.children.find(k => k.id === childId);
    if (!kid) return;
    let qObj;
    if (state.pendingQuestion && state.pendingQuestion.childId === kid.id) {
      qObj = DATA.CHILD_QUESTIONS[state.pendingQuestion.qIdx % DATA.CHILD_QUESTIONS.length];
    } else {
      qObj = DATA.CHILD_QUESTIONS[Math.floor(Math.random() * DATA.CHILD_QUESTIONS.length)];
    }
    AUDIO.sfx('click');
    emit('onOpenDialogue', {
      kind: 'child', id: kid.id, qObj, title: `👶 ${kid.name}`,
      subtitle: `Çocuğunuz • 🎓 Okul Notu: ${kid.grade || 75}/100`,
      text: qObj.q, choices: qObj.choices.map((c, idx) => ({ idx, label: c.label }))
    });
  }
  function openPendingQuestion() { if (state.pendingQuestion) openChildDialogue(state.pendingQuestion.childId); }

  function chooseDialogueOption(dlg, choiceIdx) {
    const me = getMe();
    if (dlg.kind === 'event') return resolveLifeEvent(dlg.evObj, choiceIdx);
    if (dlg.kind === 'npc') {
      const npc = DATA.NPCS.find(n => n.id === dlg.id);
      const ch = npc && npc.choices[choiceIdx];
      if (!ch) return '';
      if (ch.cost && state.money < ch.cost) { emit('onToast', `Yetersiz bakiye (₺${ch.cost} gerekli).`, 'warn'); return null; }
      if (ch.cost) state.money -= ch.cost;
      if (ch.money) state.money += ch.money;
      if (ch.rel) state.npcRel[npc.id] = Math.min(100, (state.npcRel[npc.id] || 50) + ch.rel);
      if (ch.soc) me.needs.social = Math.min(100, me.needs.social + ch.soc);
      if (ch.hap) me.needs.happiness = Math.min(100, me.needs.happiness + ch.hap);
      if (ch.hunger) me.needs.hunger = Math.min(100, me.needs.hunger + ch.hunger);
      if (ch.love) me.needs.love = Math.min(100, me.needs.love + ch.love);
      if (ch.energy) me.needs.energy = Math.max(5, me.needs.energy + ch.energy);
      if (ch.schoolBoost && state.children.length > 0) state.children.forEach(k => { k.grade = Math.min(100, (k.grade || 75) + ch.schoolBoost); });
      state.stats.talkCount = (state.stats.talkCount || 0) + 1;
      addXp(18);
      popAtMe(`💛 +${ch.rel || 10} İlişki`, 'rgba(232,72,101,0.92)');
      AUDIO.sfx(ch.money ? 'coin' : 'click');
      broadcastState();
      emit('onHudUpdate', state, uiState);
      emit('onQuestsUpdate');
      if (ch.openMarket) setTimeout(() => emit('onOpenModal', 'market'), 300);
      return ch.reply;
    }
    if (dlg.kind === 'partner') {
      state.stats.talkCount = (state.stats.talkCount || 0) + 1;
      addXp(18);
      if (choiceIdx === 0) {
        me.needs.love = Math.min(100, me.needs.love + 18); me.needs.happiness = Math.min(100, me.needs.happiness + 15); me.needs.social = Math.min(100, me.needs.social + 14);
        popAtMe('❤️ +18 Aşk!', 'rgba(232,72,101,0.95)');
        broadcastState(); emit('onQuestsUpdate');
        return 'Seni çok seviyorum! İyi ki bu hayatı birlikte kuruyoruz ❤️';
      } else if (choiceIdx === 1) {
        me.needs.social = Math.min(100, me.needs.social + 16); me.needs.happiness = Math.min(100, me.needs.happiness + 12);
        broadcastState(); emit('onQuestsUpdate');
        return 'Harika geçti! Akşam da şömine başında biraz dinlenelim.';
      } else if (choiceIdx === 2) {
        setTimeout(() => emit('onOpenModal', 'cinema'), 250);
        return 'Süper! Hemen Sinema ekran paylaşımını açıyorum 🎬';
      } else {
        setTimeout(() => travelToZone('coast'), 250);
        return 'Hadi çıkalım, Marmara havası çok iyi gelecek! 🌊';
      }
    }
    if (dlg.kind === 'child') {
      const kid = state.children.find(k => k.id === dlg.id);
      const ch = dlg.qObj && dlg.qObj.choices[choiceIdx];
      if (!kid || !ch) return '';
      if (ch.cost && state.money < ch.cost) { emit('onToast', `Yetersiz bakiye (₺${ch.cost} gerekli).`, 'warn'); return null; }
      if (ch.cost && state.money < ch.cost) { emit('onToast', `Yetersiz bakiye (₺${ch.cost} gerekli).`, 'warn'); return null; }
      if (ch.cost) state.money -= ch.cost;
      if (ch.grade) kid.grade = Math.max(30, Math.min(100, (kid.grade || 75) + ch.grade));
      if (ch.hap) me.needs.happiness = Math.min(100, me.needs.happiness + ch.hap);
      if (ch.love) me.needs.love = Math.min(100, me.needs.love + ch.love);
      if (ch.soc) me.needs.social = Math.min(100, me.needs.social + ch.soc);
      if (ch.energy) me.needs.energy = Math.max(5, me.needs.energy + ch.energy);
      if (state.pendingQuestion && state.pendingQuestion.childId === kid.id) { state.pendingQuestion = null; emit('onPendingQuestion', null); }
      addXp(22);
      AUDIO.sfx('coin');
      broadcastState();
      emit('onHudUpdate', state, uiState);
      return ch.reply;
    }
    return '';
  }

  // --- v7.0 WEATHER, NEIGHBOR HOUSE VISITS & NEW YEAR COUNTDOWN ---
  function setWeather(mode) {
    if (!state) return;
    state.weather = mode || 'snow';
    const wd = (DATA.WEATHER_MODES || []).find(w => w.id === state.weather);
    AUDIO.sfx('click');
    broadcastState(); emit('onHudUpdate', state, uiState);
    if (wd) emit('onToast', `${wd.icon} Hava Durumu: ${wd.name} (${wd.desc})`, 'info');
  }

  function visitNeighborHouse(npcId) {
    const interior = DATA.NEIGHBOR_INTERIORS && DATA.NEIGHBOR_INTERIORS[npcId];
    if (!interior || !state) return;
    uiState.currentZone = 'visit_' + npcId;
    uiState.mode = 'play';
    const me = getMe();
    me.zone = uiState.currentZone; me.floor = 1; me.pose = 'idle';
    me.x = 0; me.z = 3.2; me.tx = 0; me.tz = 2.0;
    RENDER.resetCam(); RENDER.centerOn(0, 0, 1.2);
    state.npcRel[npcId] = Math.min(100, (state.npcRel[npcId] || 50) + 6);
    AUDIO.sfx('place');
    NET.send({ t: 'pos', role: myRole, x: me.x, z: me.z, tx: me.tx, tz: me.tz, zone: me.zone, floor: 1 });
    emit('onZoneChange', uiState.currentZone);
    emit('onToast', `${interior.icon} ${interior.title} içine girdin!`, 'success');
  }

  function doNeighborActivity(npcId) {
    const interior = DATA.NEIGHBOR_INTERIORS && DATA.NEIGHBOR_INTERIORS[npcId];
    if (!interior || !interior.activity || !state) return;
    const act = interior.activity, me = getMe();
    me.pose = 'sit';
    if (act.soc) me.needs.social = Math.min(100, me.needs.social + act.soc);
    if (act.hap) me.needs.happiness = Math.min(100, me.needs.happiness + act.hap);
    if (act.fun) me.needs.fun = Math.min(100, me.needs.fun + act.fun);
    if (act.hunger) me.needs.hunger = Math.min(100, me.needs.hunger + act.hunger);
    if (act.energy) me.needs.energy = Math.min(100, me.needs.energy + act.energy);
    state.npcRel[npcId] = Math.min(100, (state.npcRel[npcId] || 50) + 12);
    addXp(25); AUDIO.sfx('love');
    popAtMe(`${interior.icon} +12 Komşuluk`, 'rgba(139,92,246,0.92)');
    broadcastState(); emit('onHudUpdate', state, uiState);
    emit('onToast', act.msg, 'success');
  }

  function leaveNeighborHouse() { travelToZone('home'); }

  let countdownTimer = null;
  function startNewYearCountdown() {
    if (countdownTimer || !state) return;
    let sec = 10;
    emit('onCountdown', sec);
    AUDIO.sfx('tick');
    countdownTimer = setInterval(() => {
      sec--;
      if (sec > 0) {
        emit('onCountdown', sec);
        AUDIO.sfx('tick');
      } else {
        clearInterval(countdownTimer); countdownTimer = null;
        emit('onCountdown', 0);
        AUDIO.sfx('fanfare');
        setWeather('clear_night');
        RENDER.launchFireworks(); RENDER.launchFireworks();
        setTimeout(() => RENDER.launchFireworks(), 700);
        setTimeout(() => RENDER.launchFireworks(), 1400);
        state.money += 2500;
        const me = getMe();
        me.pose = 'dance';
        me.needs.happiness = 100; me.needs.love = 100; me.needs.fun = 100;
        addXp(100); broadcastState(); emit('onHudUpdate', state, uiState);
        emit('onToast', '🎆 MUTLU YILLAR FATİH & DOĞA! (+₺2.500 Yılbaşı Bonusu & Full Aşk!)', 'success');
      }
    }, 1000);
  }

  // --- FURNITURE INTERACTION (v7.0 Living Poses!) ---
  function interactWithFurniture(id) {
    const f = state.furniture.find(x => x.id === id);
    if (!f) return;
    const def = DATA.FURNITURE.find(x => x.id === f.type);
    if (!def || def.action === 'none') return;
    const me = getMe();
    me.tx = f.x; me.tz = f.z + 1.2; me.floor = f.floor || 1;
    AUDIO.sfx('click');

    if (def.action === 'cinema') { me.pose = 'sit'; emit('onOpenModal', 'cinema'); return; }
    if (def.action === 'family') { emit('onOpenModal', 'family'); return; }
    if (def.action === 'homework') { me.pose = 'sit'; emit('onOpenModal', 'school', true); return; }
    if (def.action === 'cook') { emit('onOpenModal', 'kitchen'); return; }
    if (def.action === 'wardrobe') { emit('onOpenModal', 'wardrobe'); return; }
    if (def.action === 'party') { me.pose = 'dance'; toggleHouseParty(); return; }
    if (def.action === 'piano' || def.action === 'fun') { me.pose = 'sit'; emit('onOpenModal', 'fun'); return; }
    if (def.action === 'work') { me.pose = 'sit'; doCareerShift(true); return; }

    if (def.action === 'bbq' || def.id.includes('fireplace') || def.id.includes('firepit')) {
      me.pose = 'warm';
      me.needs.social = Math.min(100, me.needs.social + 35); me.needs.happiness = 100; me.needs.hunger = Math.min(100, me.needs.hunger + 35);
      if (def.action === 'bbq') DATA.NPCS.filter(n => n.zone === 'home').forEach(n => { state.npcRel[n.id] = Math.min(100, (state.npcRel[n.id] || 50) + 12); });
      popAtMe('🔥 Sıcacık Keyif!', 'rgba(234,88,12,0.92)');
      emit('onToast', '🔥 Şömine/Barbekü başında sıcacık ısındın (+Mutluluk)!', 'success');
    } else if (def.action === 'sleep') {
      me.tx = f.x; me.tz = f.z; me.pose = 'sleep';
      me.needs.energy = 100; popAtMe('😴 Zzz +100 Enerji', 'rgba(59,130,246,0.92)');
      emit('onToast', '😴 Yatağa uzanıp mışıl mışıl dinlendin (+100 Enerji)!', 'success');
    } else if (def.action === 'eat') {
      me.tx = f.x; me.tz = f.z + 0.5; me.pose = 'sit';
      me.needs.hunger = 100; me.needs.happiness = Math.min(100, me.needs.happiness + 14);
      popAtMe('🍽️ +100 Tokluk', 'rgba(22,163,74,0.92)');
      emit('onToast', '🍲 Masaya oturup sıcak yemek yedin (+100 Tokluk)!', 'success');
    } else if (def.action === 'coffee') {
      me.pose = 'sit';
      me.needs.energy = Math.min(100, me.needs.energy + 28); me.needs.happiness = Math.min(100, me.needs.happiness + 14);
      popAtMe('☕ +28 Enerji', 'rgba(180,83,9,0.92)');
      emit('onToast', '☕ Sıcak kahve/çay içildi!', 'success');
    } else if (def.action === 'bath' || def.action === 'groom') {
      me.tx = f.x; me.tz = f.z; me.pose = def.id.includes('jacuzzi') ? 'swim' : 'idle';
      me.needs.hygiene = 100; me.needs.happiness = Math.min(100, me.needs.happiness + 18);
      popAtMe('🛁 +100 Hijyen', 'rgba(14,165,233,0.92)');
      emit('onToast', '🛁 Spa keyfiyle ferahladın (+100 Hijyen)!', 'success');
    } else if (def.action === 'fitness') {
      me.pose = 'dance';
      me.needs.energy = Math.max(10, me.needs.energy - 10); me.needs.happiness = Math.min(100, me.needs.happiness + 22);
      addXp(22); popAtMe('🏃 +22 Mutluluk', 'rgba(16,185,129,0.92)');
      emit('onToast', '🏃 Harika bir antrenman yaptın! (+22 Mutluluk, +22 XP)', 'success');
    } else {
      if (def.id.includes('sofa') || def.id.includes('chair') || def.id.includes('bench') || def.id.includes('lounger')) {
        me.tx = f.x; me.tz = f.z + 0.25; me.pose = 'sit';
      }
      me.needs.fun = Math.min(100, me.needs.fun + 22); me.needs.happiness = Math.min(100, me.needs.happiness + 16);
      addXp(12); popAtMe(`${def.icon} +16 Mutluluk`, 'rgba(139,92,246,0.92)');
      emit('onToast', `${def.icon} ${def.label || def.name}!`, 'success');
    }
    NET.send({ t: 'pos', role: myRole, x: me.x, z: me.z, tx: me.tx, tz: me.tz, zone: me.zone, floor: me.floor, pose: me.pose });
    broadcastState();
    emit('onHudUpdate', state, uiState);
  }

  // --- FAMILY, SCHOOL, MARKET, VACATION ---
  function haveBaby(name, color) {
    if (state.children.length >= 2) { emit('onToast', 'En fazla 2 çocuk eklenebilir.', 'warn'); return false; }
    const kid = { id: 'k_' + Date.now(), name: name || 'Deniz', color: color || '#38bdf8', stage: 'child', x: 1.5, z: 3.5, atSchool: false, grade: 78, subjects: { math: 76, art: 84, social: 80, sport: 74 }, homeworkDone: false };
    state.children.push(kid);
    getMe().needs.love = 100; getMe().needs.happiness = 100;
    addXp(45); AUDIO.sfx('baby');
    broadcastState(); emit('onHudUpdate', state, uiState);
    emit('onToast', `👶 Hoş geldin ${kid.name}!`, 'success');
    return true;
  }
  function dropChildAtSchool(childId) {
    const kid = state.children.find(k => k.id === childId); if (!kid) return;
    kid.atSchool = true; kid.x = 0; kid.z = 1.5; AUDIO.sfx('click'); broadcastState();
    emit('onToast', `🏫 ${kid.name} Beylikdüzü İlkokulu’na bırakıldı!`, 'success');
  }
  function pickUpChild(childId) {
    const kid = state.children.find(k => k.id === childId); if (!kid) return;
    kid.atSchool = false; kid.x = 1.5; kid.z = 3.5;
    kid.grade = Math.min(100, (kid.grade || 75) + 5); kid.subjects.math = Math.min(100, kid.subjects.math + 4); kid.subjects.social = Math.min(100, kid.subjects.social + 5);
    addXp(20); AUDIO.sfx('coin'); broadcastState();
    emit('onToast', `🏡 ${kid.name} okuldan alındı! Ortalama: ${kid.grade}/100`, 'success');
  }
  function helpChildHomework(childId) {
    const kid = state.children.find(k => k.id === childId); if (!kid) return;
    kid.homeworkDone = true; kid.grade = Math.min(100, (kid.grade || 75) + 7);
    kid.subjects.math = Math.min(100, kid.subjects.math + 7); kid.subjects.art = Math.min(100, kid.subjects.art + 5);
    getMe().needs.energy = Math.max(10, getMe().needs.energy - 8); getMe().needs.happiness = Math.min(100, getMe().needs.happiness + 12);
    addXp(25); AUDIO.sfx('coin'); broadcastState(); emit('onHudUpdate', state, uiState);
    emit('onToast', `📚 ${kid.name} ile ödev yaptınız! Not: ${kid.grade}`, 'success');
  }

  function buyMarketItem(itemId) {
    if (uiState.currentZone !== 'market') { emit('onToast', '🛒 Alışveriş yapmak için önce 🛒 Market bölgesine gitmelisin!', 'warn'); return; }
    const it = DATA.MARKET_ITEMS.find(x => x.id === itemId); if (!it) return;
    if (state.money < it.price) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return; }
    state.money -= it.price; state.bag[itemId] = (state.bag[itemId] || 0) + 1;
    AUDIO.sfx('coin'); broadcastState(); emit('onHudUpdate', state, uiState);
    emit('onToast', `🛒 ${it.icon} ${it.name} çantaya eklendi!`, 'success');
  }
  function useBagItem(itemId) {
    if (!state.bag[itemId] || state.bag[itemId] <= 0) return;
    const it = DATA.MARKET_ITEMS.find(x => x.id === itemId); if (!it) return;
    state.bag[itemId] -= 1;
    const me = getMe(), ef = it.effect || {};
    if (ef.hunger) me.needs.hunger = Math.min(100, me.needs.hunger + ef.hunger);
    if (ef.happiness) me.needs.happiness = Math.min(100, me.needs.happiness + ef.happiness);
    if (ef.energy) me.needs.energy = Math.min(100, me.needs.energy + ef.energy);
    if (ef.love) me.needs.love = Math.min(100, me.needs.love + ef.love);
    if (ef.social) me.needs.social = Math.min(100, me.needs.social + ef.social);
    if (ef.schoolBoost && state.children.length > 0) state.children.forEach(k => { k.grade = Math.min(100, (k.grade || 75) + ef.schoolBoost); });
    AUDIO.sfx('coin'); broadcastState(); emit('onHudUpdate', state, uiState);
    emit('onToast', `${it.icon} ${it.name} kullanıldı!`, 'success');
  }

  function bookVacation(vacId) {
    const v = DATA.VACATIONS.find(x => x.id === vacId); if (!v) return false;
    if (state.money < v.cost) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return false; }
    state.money -= v.cost; state.vacation = { id: v.id };
    getMe().needs.happiness = 100; getMe().needs.love = 100;
    addXp(50); AUDIO.sfx('coin'); broadcastState();
    emit('onToast', `✈️ ${v.name} tatiline çıktınız!`, 'success'); return true;
  }
  function doVacationActivity() { getMe().needs.happiness = 100; getMe().needs.fun = 100; addXp(20); AUDIO.sfx('coin'); emit('onToast', '✨ Tatil aktivitesi harika geçti!', 'success'); broadcastState(); }
  function returnHomeFromVacation() { state.vacation = null; broadcastState(); emit('onToast', '🏡 İstanbul’daki 2 katlı villanıza döndünüz!', 'info'); }

  // --- XP, FIREWORKS, PARTY, EVENTS, PETS, MINI-GAMES ---
  function addXp(amount) {
    if (!state || !amount) return;
    state.xp = (state.xp || 0) + amount;
    const needed = (state.level || 1) * 120;
    if (state.xp >= needed) {
      state.xp -= needed; state.level = (state.level || 1) + 1; state.money += 2500;
      RENDER.launchFireworks(); AUDIO.sfx('firework');
      const title = DATA.LEVEL_TITLES[Math.min(state.level - 1, DATA.LEVEL_TITLES.length - 1)];
      emit('onToast', `🏆 SEVİYE ${state.level} (${title})! +₺2.500 & Havai Fişek!`, 'success');
    }
  }
  function triggerFireworks() {
    RENDER.launchFireworks(); AUDIO.sfx('firework');
    NET.send({ t: 'fireworks' });
    if (state) { getMe().needs.happiness = Math.min(100, getMe().needs.happiness + 12); getMe().needs.fun = Math.min(100, getMe().needs.fun + 10); addXp(15); emit('onHudUpdate', state, uiState); }
    emit('onToast', '🎆 Gökyüzünde 3D Yılbaşı Havai Fişek Şöleni!', 'success');
  }
  function toggleHouseParty() {
    if (!state) return;
    if (uiState.currentZone !== 'home') travelToZone('home');
    state.partyActive = true;
    state.stats.partyCount = (state.stats.partyCount || 0) + 1;
    DATA.NPCS.filter(n => n.zone === 'home').forEach((n, i) => {
      if (state.npcPos[n.id]) { state.npcPos[n.id].tx = -5.5 + i * 2.6; state.npcPos[n.id].tz = 4.5 + (i % 2) * 1.8; }
      state.npcRel[n.id] = Math.min(100, (state.npcRel[n.id] || 50) + 14);
    });
    const me = getMe(); me.needs.social = 100; me.needs.happiness = 100; me.needs.fun = 100;
    addXp(45); RENDER.launchFireworks(); AUDIO.sfx('firework');
    emit('onToast', '🎉 EV PARTİSİ BAŞLADI! Tüm komşular 3D villanızda dans ediyor!', 'success');
    broadcastState(); emit('onHudUpdate', state, uiState); emit('onQuestsUpdate');
    setTimeout(() => { if (state) state.partyActive = false; }, 22000);
  }
  function triggerRandomEvent() {
    if (!state) return;
    const ev = DATA.LIFE_EVENTS[Math.floor(Math.random() * DATA.LIFE_EVENTS.length)];
    AUDIO.sfx('coin');
    emit('onOpenDialogue', { kind: 'event', id: ev.id, evObj: ev, title: `${ev.icon} ${ev.title}`, subtitle: '📱 SerayPhone • Canlı İstanbul Sürpriz Olayı', text: ev.text, choices: ev.choices.map((c, idx) => ({ idx, label: c.label })) });
  }
  function resolveLifeEvent(ev, choiceIdx) {
    const ch = ev && ev.choices[choiceIdx]; if (!ch) return '';
    if (ch.cost && state.money < ch.cost) { emit('onToast', `Yetersiz bakiye (₺${ch.cost} gerekli).`, 'warn'); return null; }
    const me = getMe();
    if (ch.cost) state.money -= ch.cost;
    if (ch.money) state.money += ch.money;
    if (ch.soc) me.needs.social = Math.min(100, me.needs.social + ch.soc);
    if (ch.hap) me.needs.happiness = Math.min(100, me.needs.happiness + ch.hap);
    if (ch.love) me.needs.love = Math.min(100, me.needs.love + ch.love);
    if (ch.hunger) me.needs.hunger = Math.min(100, me.needs.hunger + ch.hunger);
    if (ch.energy) me.needs.energy = Math.max(5, me.needs.energy + ch.energy);
    if (ch.xp) addXp(ch.xp);
    AUDIO.sfx('coin'); broadcastState(); emit('onHudUpdate', state, uiState);
    return ch.reply;
  }
  function adoptPet(petId) {
    const p = DATA.PETS.find(x => x.id === petId); if (!p) return false;
    if (state.pets.some(x => x.id === petId)) { emit('onToast', 'Zaten evinizde!', 'info'); return false; }
    if (state.money < p.price) { emit('onToast', 'Yetersiz bakiye!', 'warn'); return false; }
    state.money -= p.price; state.pets.push({ id: p.id, name: p.name, icon: p.icon, kind: p.kind, col: p.col });
    state.stats.petCount = (state.stats.petCount || 0) + 1;
    addXp(35); AUDIO.sfx('pet'); broadcastState(); emit('onHudUpdate', state, uiState); emit('onQuestsUpdate');
    emit('onToast', `${p.icon} ${p.name} artık 3D villanızda yaşıyor!`, 'success'); return true;
  }
  function petAnimal(petId) {
    const p = state.pets.find(x => x.id === petId); if (!p) return;
    const me = getMe(); me.needs.happiness = Math.min(100, me.needs.happiness + 20); me.needs.love = Math.min(100, me.needs.love + 12); me.needs.fun = Math.min(100, me.needs.fun + 15);
    addXp(15); AUDIO.sfx('love'); popAtMe(`${p.icon} +20 Mutluluk`, 'rgba(16,185,129,0.92)');
    broadcastState(); emit('onHudUpdate', state, uiState);
    emit('onToast', `${p.icon} ${p.name} çok sevindi! (+20 Mutluluk)`, 'success');
  }
  function rewardMiniGame(gameId, score, earnedMoney) {
    if (!state) return;
    state.money += earnedMoney;
    if (score > (state.highScores[gameId] || 0)) state.highScores[gameId] = score;
    state.stats.miniGameCount = (state.stats.miniGameCount || 0) + 1;
    const me = getMe(); me.needs.fun = Math.min(100, me.needs.fun + 28); me.needs.happiness = Math.min(100, me.needs.happiness + 22);
    addXp(Math.max(25, Math.round(score * 3))); AUDIO.sfx('coin');
    popAtMe(`🎮 +₺${earnedMoney}`, 'rgba(234,179,8,0.95)');
    broadcastState(); emit('onHudUpdate', state, uiState); emit('onQuestsUpdate');
  }
  function claimWheelPrize(prize) {
    if (!state || !prize) return;
    state.wheelDay = state.day;
    const me = getMe();
    if (prize.type === 'money') state.money += prize.val;
    else if (prize.type === 'fireworks') { state.money += prize.val; triggerFireworks(); }
    else if (prize.type === 'needs') { me.needs.energy = 100; me.needs.hunger = 100; me.needs.fun = 100; me.needs.hygiene = 100; me.needs.social = 100; me.needs.happiness = 100; me.needs.love = 100; }
    else if (prize.type === 'party') { state.money += prize.val; toggleHouseParty(); }
    addXp(30); AUDIO.sfx('coin'); broadcastState(); emit('onHudUpdate', state, uiState);
    emit('onToast', `🎰 Çarkıfelek Ödülü: ${prize.label}!`, 'success');
  }

  function sendChat(text) {
    const from = getMe().name; state.chat.push({ from, text });
    if (state.chat.length > 40) state.chat.shift();
    NET.send({ t: 'chat', from, text }); emit('onChatMsg'); scheduleSave();
  }
  function sendEmote(em) { sendChat(em); }

  return {
    start, setListeners, getState, getUiState, getMyRole, getRoomCode: () => roomCode,
    getVillaDecoScore, saveNow, reloadFromCloud, resetSave, exportSaveJSON, importSaveJSON,
    travelToZone, setActiveFloor, handleWorldClick, setWeather,
    visitNeighborHouse, doNeighborActivity, leaveNeighborHouse, startNewYearCountdown,
    openNpcDialogue, openChildDialogue, openPendingQuestion, chooseDialogueOption,
    placeFurniture, recolorFurniture, sellFurniture, setFloorTheme, setWallTheme, undoBuild, applyVillaPreset,
    startDragFurniture, updateDragFurniture, finishDragFurniture, cycleGridSnap, snapCoord,
    plantCrop, harvestPlot, cookRecipe, doCareerShift, updateWardrobe, claimQuest,
    haveBaby, dropChildAtSchool, pickUpChild, helpChildHomework,
    buyMarketItem, useBagItem, bookVacation, doVacationActivity, returnHomeFromVacation,
    addXp, triggerFireworks, toggleHouseParty, triggerRandomEvent, resolveLifeEvent,
    adoptPet, petAnimal, rewardMiniGame, claimWheelPrize, sendChat, sendEmote
  };
})();

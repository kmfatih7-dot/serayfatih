/* =========================================================
   SERAYLAND v6.0 — THE STUDIO EDITION (Master UI Controller)
   Full 2-Story 3D Architectural Build Studio, Hover Tooltips,
   Live Quest Tracker, Kitchen & 3D Greenhouse, Careers,
   Wardrobe, 6 Mini-Games, Sims Dialogues, WebRTC Screen Share
   ========================================================= */
window.SERAY_UI = (() => {
  const DATA = window.SERAY_DATA;
  const ENGINE = window.SERAY_ENGINE;
  const RENDER = window.SERAY_RENDERER;
  const AUDIO = window.SERAY_AUDIO;
  const NET = window.SERAY_NET;

  let selectedRole = 'fatih';
  let activeCat = 'salon';
  let currentTrackId = 'synth_jingle';
  let localTracks = [];
  let activeStream = null;
  let activeDialogue = null;
  let kitchenTab = 'recipes';

  let pointerDown = false, pointerMoved = false, pointerBtn = 0;
  let lastPtr = { x: 0, y: 0 }, keysDown = {};

  function $(id) { return document.getElementById(id); }

  function init() {
    RENDER.init($('game-canvas'));
    setupLobby();
    setup3DInput();
    setupHudButtons();
    setupKeyboard();

    ENGINE.setListeners({
      onHudUpdate: (st, ui) => refreshHud(st, ui),
      onToast: (msg, type) => showToast(msg, type),
      onChatMsg: () => renderChatLog(),
      onOpenModal: (name, bypass) => openModal(name, !!bypass),
      onOpenDialogue: (dlg) => openDialogueBox(dlg),
      onPendingQuestion: (pq) => updateQuestionBanner(pq),
      onZoneChange: (zId) => { updateZoneButtons(zId); updateVisitBanner(zId); },
      onCountdown: (sec) => updateCountdownOverlay(sec),
      onQuestsUpdate: () => renderQuestWidget(),
      onNetStatus: (info) => updateNetBadge(info),
      onCloudStatus: (st) => updateCloudBadge(st),
      onRemoteStream: (stream) => attachScreenStream(stream, 'Eşinin Ekranı (Canlı)'),
      onScreenShareEnded: () => clearScreenStream(),
    });
  }

  function setupLobby() {
    const CLOUD = window.SERAY_CLOUD;
    let savedCode = '2026';
    try {
      const urlRoom = new URLSearchParams(window.location.search).get('room');
      savedCode = NET.parseRoomCode(urlRoom) || localStorage.getItem('serayland_last_code') || '2026';
    } catch {}
    const codeInp = $('room-code-input');
    codeInp.value = savedCode;
    $('pick-fatih').onclick = () => { selectedRole = 'fatih'; $('pick-fatih').classList.add('active'); $('pick-doga').classList.remove('active'); AUDIO.sfx('click'); };
    $('pick-doga').onclick = () => { selectedRole = 'doga'; $('pick-doga').classList.add('active'); $('pick-fatih').classList.remove('active'); AUDIO.sfx('click'); };

    let lobbyReqId = 0;
    function updateLobbySaveBadge() {
      const badge = $('save-info-badge');
      const rstBtn = $('btn-lobby-reset');
      const cldBtn = $('btn-lobby-cloud');
      const code = NET.parseRoomCode(codeInp.value);
      const cloudOn = !!(CLOUD && CLOUD.isEnabled && CLOUD.isEnabled());
      if (cldBtn) cldBtn.textContent = cloudOn ? '☁️ Bulut: Açık ✓' : '☁️ Bulut: Kapalı';
      if (!code) {
        if (badge) badge.textContent = '🔑 4 haneli oda kodunu gir (Örn: 2026)';
        rstBtn?.classList.add('hidden');
        return;
      }
      const loc = CLOUD && CLOUD.loadLocal ? CLOUD.loadLocal(code) : null;
      if (loc && typeof loc.money === 'number') {
        if (badge) badge.textContent = `💾 Oda ${code}: Gün ${loc.day || 1} • ₺${loc.money.toLocaleString('tr-TR')} • ${(loc.furniture || []).length} Eşya${cloudOn ? ' • ☁️ Bulut Aktif' : ''}`;
        rstBtn?.classList.remove('hidden');
      } else {
        if (badge) badge.textContent = cloudOn ? `☁️ Oda ${code}: Bulutta kayıt aranıyor...` : `✨ Oda ${code}: Yeni Villa`;
        rstBtn?.classList.add('hidden');
      }
      if (cloudOn && CLOUD.fetchRoom) {
        const reqId = ++lobbyReqId;
        CLOUD.fetchRoom(code, 1).then((cs) => {
          if (reqId !== lobbyReqId || NET.parseRoomCode(codeInp.value) !== code) return;
          if (cs && typeof cs.money === 'number') {
            if (badge) badge.textContent = `☁️ Oda ${code} (Bulut): Gün ${cs.day || 1} • ₺${cs.money.toLocaleString('tr-TR')} • ${(cs.furniture || []).length} Eşya • Sv.${cs.level || 1}`;
            rstBtn?.classList.remove('hidden');
          } else if (!loc) {
            if (badge) badge.textContent = `✨ Oda ${code}: Yeni Villa (İlerleme buluta kaydedilir)`;
          }
        }).catch(() => {});
      }
    }

    codeInp.addEventListener('input', updateLobbySaveBadge);
    $('btn-random-code').onclick = () => { codeInp.value = NET.generateRoomCode(); AUDIO.sfx('click'); updateLobbySaveBadge(); };
    if ($('btn-copy-code')) $('btn-copy-code').onclick = () => {
      const c = NET.parseRoomCode(codeInp.value);
      if (c) { navigator.clipboard?.writeText(c); showToast(`📋 Oda kodu ${c} kopyalandı!`, 'success'); }
    };
    if ($('btn-copy-link')) $('btn-copy-link').onclick = () => {
      const c = NET.parseRoomCode(codeInp.value);
      if (!c) return;
      const cloudOn = !!(CLOUD && CLOUD.isEnabled && CLOUD.isEnabled());
      let url = '';
      try {
        if (window.parent && window.parent !== window && window.parent.location && /^https?:/.test(window.parent.location.protocol)) {
          const pPath = window.parent.location.pathname.replace(/\/index\.html$/i, '/');
          url = `${window.parent.location.origin}${pPath}?oyun=serayland&room=${c}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
        }
      } catch (_) {}
      if (!url) {
        const cleanPath = /^https?:/.test(window.location.protocol) ? window.location.pathname.replace(/\/index\.html$/i, '/') : window.location.pathname;
        url = `${window.location.origin}${cleanPath}?room=${c}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
      }
      navigator.clipboard?.writeText(url);
      showToast('🔗 Davet linki kopyalandı!', 'success');
    };
    if ($('btn-lobby-cloud')) $('btn-lobby-cloud').onclick = () => {
      if (!CLOUD || !CLOUD.setUrl) return;
      const val = prompt('☁️ Firebase Realtime Database URL (boş = kapat):', CLOUD.getUrl());
      if (val === null) return;
      CLOUD.setUrl(val);
      updateLobbySaveBadge();
      showToast(CLOUD.isEnabled() ? '☁️ Bulut Kayıt Açık!' : '☁️ Bulut Kayıt kapatıldı.', 'info');
    };
    if ($('btn-lobby-reset')) $('btn-lobby-reset').onclick = async () => {
      const c = NET.parseRoomCode(codeInp.value);
      if (!c) return;
      if (confirm(`Oda ${c} kaydı hem BULUTTAN hem bu cihazdan tamamen silinsin mi?`) && confirm('Emin misiniz? Bu işlem geri alınamaz!')) {
        if (CLOUD && CLOUD.deleteRoom) await CLOUD.deleteRoom(c);
        updateLobbySaveBadge();
        showToast(`🗑️ Oda ${c} kaydı buluttan ve cihazdan silindi.`, 'info');
      }
    };
    updateLobbySaveBadge();

    $('btn-enter-game').onclick = async () => {
      const code = NET.parseRoomCode($('room-code-input').value);
      if (!code) { showToast('Lütfen 4 haneli bir oda kodu girin.', 'warn'); return; }
      try { localStorage.setItem('serayland_last_code', code); } catch {}
      $('btn-enter-game').disabled = true;
      $('btn-enter-game').textContent = '☁️ 3D SERAYLAND Studio yükleniyor...';
      AUDIO.ensure();
      AUDIO.setSynthMode('jingle_jazz');

      try {
        await ENGINE.start(selectedRole, code, () => {
          $('lobby-screen').classList.add('hidden');
          $('game-ui').classList.remove('hidden');
          renderZoneBar();
          renderBuildCatalog();
          renderChatLog();
          renderQuestWidget();
          showToast(`🎄 Hoş geldin ${selectedRole === 'fatih' ? 'Fatih' : 'Doğa'}! "🔨 Ev Diz" ile 2 katlı villanı özgürce tasarla!`, 'success');
        });
      } catch (err) {
        console.error(err);
        $('btn-enter-game').disabled = false;
        $('btn-enter-game').textContent = '🎄 SERAYLAND Studio’ya Giriş Yap';
        showToast('Başlatma hatası: ' + (err?.message || err), 'warn');
      }
    };
  }

  function setup3DInput() {
    const cv = $('game-canvas');
    cv.addEventListener('contextmenu', e => e.preventDefault());
    let draggingFurn = false;
    let lastHoverTs = 0;
    const activePtrs = new Map();
    let lastPinchDist = 0;

    cv.addEventListener('pointerdown', (e) => {
      activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePtrs.size === 2) {
        const pts = Array.from(activePtrs.values());
        lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        draggingFurn = false;
        pointerMoved = true;
        return;
      }
      pointerDown = true; pointerMoved = false; pointerBtn = e.button; draggingFurn = false;
      lastPtr = { x: e.clientX, y: e.clientY };
      const ui = ENGINE.getUiState();
      if (e.button === 0 && ui.mode === 'build' && ui.currentZone === 'home' && ui.buildTool === 'move') {
        const hit = RENDER.pickAt(e.clientX, e.clientY, ui.activeFloor, true);
        if (hit && hit.hitType === 'furniture') {
          draggingFurn = ENGINE.startDragFurniture(hit.id);
          hideTooltip();
        }
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (activePtrs.has(e.pointerId)) {
        activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (activePtrs.size === 2) {
        const pts = Array.from(activePtrs.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinchDist > 0) {
          const delta = lastPinchDist - dist;
          RENDER.cam.targetRadius = Math.max(10, Math.min(62, RENDER.cam.targetRadius + delta * 0.09));
        }
        lastPinchDist = dist;
        pointerMoved = true;
        hideTooltip();
        return;
      }

      const ui = ENGINE.getUiState();
      const st = ENGINE.getState();
      const now = performance.now();
      if (draggingFurn && pointerDown) {
        if (now - lastHoverTs >= 30) {
          lastHoverTs = now;
          const hit = RENDER.pickAt(e.clientX, e.clientY, ui.activeFloor, true);
          if (hit && hit.point) {
            ENGINE.updateDragFurniture(hit.point.x, hit.point.z);
            ui.hoverWorld = { x: ENGINE.snapCoord(hit.point.x), z: ENGINE.snapCoord(hit.point.z) };
          }
        }
        pointerMoved = true;
        return;
      }
      if (st && e.target === cv && e.pointerType !== 'touch' && !pointerDown) {
        if (now - lastHoverTs >= 55) {
          lastHoverTs = now;
          const hit = RENDER.pickAt(e.clientX, e.clientY, ui.activeFloor, ui.mode === 'build');
          if (ui.mode === 'build' && ui.currentZone === 'home') {
            ui.hoverWorld = hit && hit.point ? { x: ENGINE.snapCoord(hit.point.x), z: ENGINE.snapCoord(hit.point.z) } : null;
            hideTooltip();
          } else {
            updateHoverTooltip(hit, e.clientX, e.clientY);
          }
        }
      } else if (e.target !== cv) {
        hideTooltip();
      }

      if (!pointerDown) return;
      const dx = e.clientX - lastPtr.x, dy = e.clientY - lastPtr.y;
      if (Math.hypot(dx, dy) > 6) pointerMoved = true;
      if (pointerMoved) {
        hideTooltip();
        if (pointerBtn === 2 || e.shiftKey) {
          const sinT = Math.sin(RENDER.cam.theta), cosT = Math.cos(RENDER.cam.theta);
          RENDER.cam.target.x -= (dx * cosT + dy * sinT) * 0.045;
          RENDER.cam.target.z -= (-dx * sinT + dy * cosT) * 0.045;
        } else {
          RENDER.cam.theta -= dx * 0.007;
          RENDER.cam.phi = Math.max(0.28, Math.min(1.4, RENDER.cam.phi - dy * 0.006));
        }
        lastPtr = { x: e.clientX, y: e.clientY };
      }
    });

    const handlePtrEnd = (e) => {
      activePtrs.delete(e.pointerId);
      if (activePtrs.size < 2) lastPinchDist = 0;
      if (!pointerDown) return;
      if (activePtrs.size > 0) return;
      pointerDown = false;
      if (draggingFurn) {
        draggingFurn = false;
        ENGINE.finishDragFurniture();
        return;
      }
      if (!pointerMoved && e.target === cv && (e.button === 0 || e.pointerType === 'touch')) {
        const ui = ENGINE.getUiState();
        const hit = RENDER.pickAt(e.clientX, e.clientY, ui.activeFloor, ui.mode === 'build');
        ENGINE.handleWorldClick(hit);
      }
    };
    window.addEventListener('pointerup', handlePtrEnd);
    window.addEventListener('pointercancel', handlePtrEnd);

    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      RENDER.cam.targetRadius = Math.max(10, Math.min(62, RENDER.cam.targetRadius + (e.deltaY > 0 ? 2.8 : -2.8)));
    }, { passive: false });
  }

  function updateHoverTooltip(hit, mx, my) {
    const tip = $('hover-tooltip');
    if (!tip || !hit || hit.hitType === 'ground') { hideTooltip(); return; }
    const st = ENGINE.getState();
    let txt = '';
    if (hit.hitType === 'npc') {
      const n = DATA.NPCS.find(x => x.id === hit.id);
      if (n) txt = `💬 ${n.name} (${n.role}) — Tıkla: Konuş`;
    } else if (hit.hitType === 'pet') {
      const p = (st.pets || []).find(x => x.id === hit.id);
      if (p) txt = `${p.icon} ${p.name} — Tıkla: Sev (+20 Mutluluk)`;
    } else if (hit.hitType === 'plot') {
      const pl = st.greenhouse && st.greenhouse[hit.id];
      const cr = pl && pl.cropId ? DATA.GARDEN_CROPS.find(c => c.id === pl.cropId) : null;
      txt = cr ? `${cr.icon} ${cr.name} — Tıkla: Kontrol Et / Hasat Et` : `🌱 Kış Bahçesi Kasası #${hit.id + 1} — Tıkla: Tohum Ek`;
    } else if (hit.hitType === 'furniture') {
      const f = st.furniture.find(x => x.id === hit.id);
      const def = f && DATA.FURNITURE.find(x => x.id === f.type);
      if (def) txt = `${def.icon} ${def.name}` + (def.label ? ` — ${def.label}` : '');
    } else if (hit.hitType === 'child') {
      txt = '👶 Çocuğun — Tıkla: Sohbet Et & Soru Cevapla';
    } else if (hit.hitType === 'neighbor_house') {
      const interior = DATA.NEIGHBOR_INTERIORS && DATA.NEIGHBOR_INTERIORS[hit.id];
      if (interior) txt = `🚪 ${interior.title} — Tıkla: İçeri Misafir Ol!`;
    } else if (hit.hitType === 'player') {
      const r = hit.id.replace('player_', '');
      if (r !== ENGINE.getMyRole()) txt = `💖 ${r === 'fatih' ? 'Fatih' : 'Doğa'} — Tıkla: Etkileşime Geç`;
    }
    if (!txt) { hideTooltip(); return; }
    tip.textContent = txt;
    tip.style.left = Math.min(window.innerWidth - 280, mx + 14) + 'px';
    tip.style.top = Math.max(60, my - 34) + 'px';
    tip.classList.remove('hidden');
  }
  function hideTooltip() { const t = $('hover-tooltip'); if (t) t.classList.add('hidden'); }

  function setupKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      keysDown[e.key.toLowerCase()] = true;
      if (e.key.toLowerCase() === 'r') {
        ENGINE.getUiState().buildRot = (ENGINE.getUiState().buildRot + 1) % 4;
        AUDIO.sfx('click'); showToast('🔄 90° Döndürüldü', 'info');
      } else if (e.key.toLowerCase() === 'z' && (e.ctrlKey || e.metaKey)) {
        ENGINE.undoBuild();
      } else if (e.key === 'Escape') {
        closeDialogueBox(); closeAllModals();
      }
    });
    window.addEventListener('keyup', (e) => { keysDown[e.key.toLowerCase()] = false; });
    setInterval(() => {
      const spd = 0.4;
      const sinT = Math.sin(RENDER.cam.theta), cosT = Math.cos(RENDER.cam.theta);
      if (keysDown['w'] || keysDown['arrowup']) { RENDER.cam.target.x -= sinT * spd; RENDER.cam.target.z -= cosT * spd; }
      if (keysDown['s'] || keysDown['arrowdown']) { RENDER.cam.target.x += sinT * spd; RENDER.cam.target.z += cosT * spd; }
      if (keysDown['a'] || keysDown['arrowleft']) { RENDER.cam.target.x -= cosT * spd; RENDER.cam.target.z += sinT * spd; }
      if (keysDown['d'] || keysDown['arrowright']) { RENDER.cam.target.x += cosT * spd; RENDER.cam.target.z -= sinT * spd; }
    }, 24);
  }

  function setupHudButtons() {
    $('btn-mode-play').onclick = () => setMode('play');
    $('btn-mode-build').onclick = () => {
      if (ENGINE.getUiState().currentZone !== 'home') ENGINE.travelToZone('home');
      setMode('build');
    };
    $('btn-wall-mode').onclick = () => {
      const ui = ENGINE.getUiState();
      const order = ['half', 'full', 'cutaway'];
      ui.wallMode = order[(order.indexOf(ui.wallMode) + 1) % order.length];
      $('btn-wall-mode').textContent = { half: '🧱 Duvar: Yarım', full: '🧱 Duvar: Tam', cutaway: '🧱 Duvar: Açık' }[ui.wallMode];
      AUDIO.sfx('click');
    };
    $('btn-cloud-save').onclick = () => openModal('cloud');
    $('btn-open-radio').onclick = () => openModal('radio');
    $('btn-open-map').onclick = () => openModal('map');
    if ($('btn-top-event')) $('btn-top-event').onclick = () => ENGINE.triggerRandomEvent();
    if ($('btn-top-fw')) $('btn-top-fw').onclick = () => ENGINE.triggerFireworks();
    if ($('btn-grid-snap')) $('btn-grid-snap').onclick = () => {
      const s = ENGINE.cycleGridSnap();
      $('btn-grid-snap').textContent = s <= 0.1 ? '🧲 Izgara: Serbest' : `🧲 Izgara: ${s}m`;
      showToast(s <= 0.1 ? '🧲 Serbest yerleştirme açıldı!' : `🧲 ${s}m ızgara hassasiyeti seçildi.`, 'info');
    };
    if ($('btn-build-done')) $('btn-build-done').onclick = () => setMode('play');
    $('btn-ny-countdown').onclick = () => ENGINE.startNewYearCountdown();
    $('btn-weather-cycle').onclick = () => {
      const list = DATA.WEATHER_MODES || [];
      const cur = (ENGINE.getState() && ENGINE.getState().weather) || 'snow';
      const idx = list.findIndex(w => w.id === cur);
      const next = list[(idx + 1) % list.length];
      if (next) {
        ENGINE.setWeather(next.id);
        $('btn-weather-cycle').textContent = `${next.icon} ${next.name}`;
      }
    };
    $('btn-ambient-toggle').onclick = () => {
      const order = ['off', 'fireplace', 'sea'];
      const cur = AUDIO.getAmbientMode ? AUDIO.getAmbientMode() : 'off';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      AUDIO.setAmbientMode(next);
      $('btn-ambient-toggle').textContent = { off: '🔇 Ortam', fireplace: '🔥 Şömine', sea: '🌊 Marmara' }[next];
      showToast({ off: '🔇 Ortam sesi kapatıldı.', fireplace: '🔥 Şömine çıtırtısı & kış rüzgarı açıldı!', sea: '🌊 Marmara Denizi dalga sesi açıldı!' }[next], 'info');
    };
    $('btn-visit-leave').onclick = () => ENGINE.leaveNeighborHouse();

    // Floor Switcher (1. Kat / 2. Kat / Tüm Ev)
    document.querySelectorAll('[data-floor]').forEach(btn => {
      btn.onclick = () => {
        const fl = Number(btn.dataset.floor);
        ENGINE.setActiveFloor(fl);
        document.querySelectorAll('[data-floor]').forEach(b => b.classList.toggle('active', Number(b.dataset.floor) === fl));
      };
    });

    // Camera & Wardrobe
    $('btn-zoom-in').onclick = () => { RENDER.cam.targetRadius = Math.max(10, RENDER.cam.targetRadius - 4.5); };
    $('btn-zoom-out').onclick = () => { RENDER.cam.targetRadius = Math.min(62, RENDER.cam.targetRadius + 4.5); };
    $('btn-cam-rot').onclick = () => { RENDER.cam.theta += Math.PI / 4; };
    $('btn-center-cam').onclick = () => { RENDER.resetCam(); };
    $('btn-open-wardrobe').onclick = () => openModal('wardrobe');
    $('btn-toggle-quests').onclick = () => { $('quest-list').classList.toggle('hidden'); };

    // Bottom Dock
    $('btn-dock-build').onclick = () => {
      if (ENGINE.getUiState().currentZone !== 'home') {
        AUDIO.sfx('click');
        showToast('🔨 Ev dizmek için önce üst çubuktan "🏡 Villa" (Ev) bölgesine dönmelisin!', 'warn');
        pulseZonePill('home');
        return;
      }
      setMode(ENGINE.getUiState().mode === 'build' ? 'play' : 'build');
    };
    $('btn-open-fun').onclick = () => openModal('fun');
    $('btn-open-kitchen').onclick = () => openModal('kitchen');
    $('btn-open-career').onclick = () => openModal('career');
    $('btn-open-people').onclick = () => openModal('people');
    $('btn-open-school').onclick = () => openModal('school');
    $('btn-open-market').onclick = () => openModal('market');
    $('btn-open-cinema').onclick = () => openModal('cinema');
    $('btn-open-family').onclick = () => openModal('family');
    $('btn-open-vacation').onclick = () => openModal('vacation');
    $('btn-open-chat').onclick = () => { $('chat-drawer').classList.toggle('open'); AUDIO.sfx('click'); };

    $('question-alert-banner').onclick = () => ENGINE.openPendingQuestion();
    $('btn-dlg-close').onclick = () => closeDialogueBox();

    // Mini TV & Mini YouTube
    $('btn-mini-tv-expand').onclick = () => openModal('cinema', true);
    $('btn-mini-tv-stop').onclick = () => { NET.stopScreenShare(true); clearScreenStream(); };
    $('btn-yt-mini-close').onclick = () => {
      $('yt-mini-box').classList.add('hidden');
      $('yt-mini-frame').innerHTML = '';
      AUDIO.setExternalActive(false);
    };

    // Build Studio Tools
    document.querySelectorAll('[data-btool]').forEach(btn => {
      btn.onclick = () => {
        const ui = ENGINE.getUiState();
        ui.buildTool = btn.dataset.btool; ui.movingItemId = null;
        document.querySelectorAll('[data-btool]').forEach(b => b.classList.toggle('active', b === btn));
        renderBuildCatalog(); AUDIO.sfx('click');
      };
    });
    $('btn-rotate-item').onclick = () => { ENGINE.getUiState().buildRot = (ENGINE.getUiState().buildRot + 1) % 4; AUDIO.sfx('click'); };
    $('btn-undo-build').onclick = () => ENGINE.undoBuild();
    $('btn-open-presets').onclick = () => openModal('presets');

    // Emotes & Chat
    const emoteWrap = $('emote-bar');
    emoteWrap.innerHTML = '';
    DATA.EMOTES.forEach(em => {
      const b = document.createElement('button');
      b.className = 'emote-btn'; b.textContent = em;
      b.onclick = () => ENGINE.sendEmote(em);
      emoteWrap.appendChild(b);
    });
    $('chat-form').onsubmit = (e) => {
      e.preventDefault();
      const inp = $('chat-input');
      if (inp.value.trim()) { ENGINE.sendChat(inp.value); inp.value = ''; }
    };

    document.querySelectorAll('.modal-close').forEach(btn => { btn.onclick = () => closeAllModals(); });
    document.querySelectorAll('.modal-backdrop').forEach(bg => { bg.onclick = (e) => { if (e.target === bg) closeAllModals(); }; });
  }

  function renderZoneBar() {
    const bar = $('top-zone-bar'); if (!bar) return;
    bar.innerHTML = DATA.ZONES.map(z =>
      `<button type="button" class="zone-pill ${ENGINE.getUiState().currentZone === z.id ? 'active' : ''}" data-zone="${z.id}">${z.short}</button>`
    ).join('');
    bar.querySelectorAll('[data-zone]').forEach(b => { b.onclick = () => ENGINE.travelToZone(b.dataset.zone); });
  }
  function updateZoneButtons(zId) {
    document.querySelectorAll('.zone-pill').forEach(b => b.classList.toggle('active', b.dataset.zone === zId));
    $('floor-switcher').classList.toggle('hidden', zId !== 'home');
    if (zId !== 'home') setMode('play');
  }

  function setMode(mode) {
    const ui = ENGINE.getUiState();
    ui.mode = mode; ui.movingItemId = null;
    $('btn-mode-play').classList.toggle('active', mode === 'play');
    $('btn-mode-build').classList.toggle('active', mode === 'build');
    $('btn-dock-build').classList.toggle('active', mode === 'build');
    $('build-dock').classList.toggle('hidden', mode !== 'build');
    // Pure focused Architectural Studio: hide life-sim HUD clutter while designing!
    const needsEl = document.querySelector('.needs-panel');
    const questEl = $('quest-widget');
    const dockEl = document.querySelector('.bottom-dock');
    if (needsEl) needsEl.classList.toggle('hidden', mode === 'build');
    if (questEl) questEl.classList.toggle('hidden', mode === 'build');
    if (dockEl) dockEl.classList.toggle('hidden', mode === 'build');
    if (mode === 'build') renderBuildCatalog();
    AUDIO.sfx('click');
  }

  function refreshHud(st) {
    if (!st) return;
    $('hud-money').textContent = `₺${st.money.toLocaleString('tr-TR')}`;
    const lvl = st.level || 1;
    $('hud-level').textContent = `🏆 Sv.${lvl}`;
    $('hud-level').title = `XP: ${st.xp || 0} / ${lvl * 120}`;
    if ($('hud-deco')) $('hud-deco').textContent = `🏡 Dekor: ${ENGINE.getVillaDecoScore()}`;
    const wd = (DATA.WEATHER_MODES || []).find(w => w.id === (st.weather || 'snow'));
    if (wd && $('btn-weather-cycle')) $('btn-weather-cycle').textContent = `${wd.icon} ${wd.name}`;
    const af = ENGINE.getUiState().activeFloor;
    document.querySelectorAll('[data-floor]').forEach(b => b.classList.toggle('active', Number(b.dataset.floor) === af));
    const h = Math.floor(st.timeHour), m = Math.floor((st.timeHour - h) * 60);
    $('hud-clock').textContent = `❄️ Gün ${st.day} • ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const me = st.players[ENGINE.getMyRole()];
    if (me && me.needs) {
      const soc = Math.round(me.needs.social ?? 80);
      const hap = Math.round(me.needs.happiness ?? 85);
      setBar('top-social-fill', soc); setBar('top-happy-fill', hap);
      $('top-social-val').textContent = `${soc}%`; $('top-happy-val').textContent = `${hap}%`;
      setBar('need-energy', me.needs.energy); setBar('need-hunger', me.needs.hunger);
      setBar('need-fun', me.needs.fun); setBar('need-hygiene', me.needs.hygiene);
      setBar('need-love', me.needs.love);
    }
  }

  function setBar(id, val) {
    const el = $(id); if (!el) return;
    const pct = Math.max(0, Math.min(100, Math.round(val)));
    el.style.width = pct + '%';
    el.style.background = pct > 60 ? '#4ade80' : (pct > 35 ? '#facc15' : '#f87171');
  }
  function updateNetBadge(info) { const el = $('hud-net'); if (!el) return; el.textContent = info.connected ? `🟢 Oda ${info.code}${info.pingMs ? ' • ' + info.pingMs + 'ms' : ''}` : `📡 Oda ${info.code}`; el.classList.toggle('online', !!info.connected); }
  function updateCloudBadge(st) {
    const el = $('btn-cloud-save');
    if (!el) return;
    const on = window.SERAY_CLOUD && window.SERAY_CLOUD.isEnabled ? window.SERAY_CLOUD.isEnabled() : true;
    if (!on) { el.textContent = '☁️ Bulut: Kapalı ⚙️'; return; }
    el.textContent = st === 'saving' ? '☁️ Kaydediliyor... ⚙️' : (st === 'error' ? '⚠️ Bulut Tekrar ⚙️' : '☁️ Bulut: Açık ✓ ⚙️');
  }

  // --- LIVE QUEST TRACKER WIDGET ---
  function renderQuestWidget() {
    const st = ENGINE.getState(); const list = $('quest-list'); if (!st || !list) return;
    const active = DATA.QUESTS.filter(q => !st.claimedQuests[q.id]).slice(0, 4);
    if (!active.length) {
      list.innerHTML = `<div class="q-item done">🏆 Tüm görevler tamamlandı! Harika bir çift oldunuz!</div>`;
      return;
    }
    list.innerHTML = active.map(q => {
      const prog = Math.min(q.target, st.stats[q.stat] || 0);
      const ready = prog >= q.target;
      return `
        <div class="q-item ${ready ? 'ready' : ''}">
          <div class="q-top"><strong>${q.title}</strong><span>${prog}/${q.target}</span></div>
          <small>${q.desc}</small>
          ${ready ? `<button class="btn btn-xs btn-primary" data-claim-q="${q.id}" style="margin-top:5px;width:100%;">🎁 Ödülü Al (+₺${q.rewardMoney})</button>` : ''}
        </div>
      `;
    }).join('');
    list.querySelectorAll('[data-claim-q]').forEach(b => { b.onclick = () => ENGINE.claimQuest(b.dataset.claimQ); });
  }

  // --- SIMS INTERACTIVE DIALOGUE BOX ---
  function openDialogueBox(dlg) {
    activeDialogue = dlg;
    $('dlg-title').textContent = dlg.title;
    $('dlg-sub').textContent = dlg.subtitle;
    $('dlg-text').textContent = `"${dlg.text}"`;
    const chEl = $('dlg-choices');
    chEl.innerHTML = dlg.choices.map(c => `<button type="button" class="dlg-choice-btn" data-cidx="${c.idx}">${c.label}</button>`).join('');
    chEl.querySelectorAll('[data-cidx]').forEach(b => {
      b.onclick = () => {
        const reply = ENGINE.chooseDialogueOption(activeDialogue, Number(b.dataset.cidx));
        if (reply === null) return;
        $('dlg-text').textContent = `"${reply}"`;
        chEl.innerHTML = `<button type="button" class="btn btn-primary btn-sm" id="btn-dlg-done">✨ Harika!</button>`;
        $('btn-dlg-done').onclick = () => closeDialogueBox();
      };
    });
    $('sims-dialogue-box').classList.remove('hidden');
  }
  function closeDialogueBox() { activeDialogue = null; $('sims-dialogue-box').classList.add('hidden'); }
  function updateQuestionBanner(pq) {
    const b = $('question-alert-banner');
    if (!pq) { b.classList.add('hidden'); return; }
    b.textContent = `❓ ${pq.childName} sana bir şey sormak istiyor! (Tıkla & Cevapla)`;
    b.classList.remove('hidden');
  }

  // --- 2-STORY 3D ARCHITECTURAL BUILD CATALOG ---
  function renderBuildCatalog() {
    const ui = ENGINE.getUiState(), tabsEl = $('build-cats'), listEl = $('build-items');
    tabsEl.innerHTML = ''; listEl.innerHTML = '';
    if (ui.buildTool === 'move') { listEl.innerHTML = `<div class="build-hint">✋ <b>Sürükle &amp; Bırak:</b> 3D villandaki herhangi bir mobilya veya duvarı basılı tutup istediğin yere sürükle! (<strong>R</strong> ile döndür, üstten 1. Kat / 2. Kat seç).</div>`; return; }
    if (ui.buildTool === 'copy') { listEl.innerHTML = `<div class="build-hint">📋 Kopyalamak istediğin 3D mobilyaya tıkla — aynı renk ve açıyla hemen yenisini yerleştirebilirsin!</div>`; return; }
    if (ui.buildTool === 'bulldoze') { listEl.innerHTML = `<div class="build-hint">🗑️ Kaldırmak istediğin 3D mobilyaya tıkla (%80 ücret iadesi).</div>`; return; }
    if (ui.buildTool === 'recolor') {
      const sw = document.createElement('div'); sw.className = 'swatch-row';
      DATA.COLOR_SWATCHES.forEach(hex => {
        const s = document.createElement('button'); s.className = 'color-dot' + (ui.selectedColor === hex ? ' active' : '');
        s.style.background = hex; s.onclick = () => { ui.selectedColor = hex; renderBuildCatalog(); };
        sw.appendChild(s);
      });
      tabsEl.appendChild(sw);
      listEl.innerHTML = `<div class="build-hint">🎨 Yukarıdan yeni bir renk seç, sonra rengini değiştirmek istediğin 3D mobilyaya tıkla!</div>`;
      return;
    }
    if (ui.buildTool === 'floor') {
      DATA.FLOOR_THEMES.forEach(f => {
        const c = document.createElement('button'); c.className = 'cat-item' + (ENGINE.getState()?.floorTheme === f.id ? ' active' : '');
        c.innerHTML = `<span class="swatch" style="background:${f.c1}"></span><span class="cname">${f.name}</span><span class="cprice">${f.price ? '₺' + f.price : 'Ücretsiz'}</span>`;
        c.onclick = () => { ENGINE.setFloorTheme(f.id); renderBuildCatalog(); };
        listEl.appendChild(c);
      });
      return;
    }
    if (ui.buildTool === 'wall') {
      DATA.WALL_THEMES.forEach(w => {
        const c = document.createElement('button'); c.className = 'cat-item' + (ENGINE.getState()?.wallTheme === w.id ? ' active' : '');
        c.innerHTML = `<span class="swatch" style="background:${w.c1}"></span><span class="cname">${w.name}</span><span class="cprice">${w.price ? '₺' + w.price : 'Ücretsiz'}</span>`;
        c.onclick = () => { ENGINE.setWallTheme(w.id); renderBuildCatalog(); };
        listEl.appendChild(c);
      });
      return;
    }

    // 8 Architectural & Furniture Categories + 12 Color Swatches
    [
      { id: 'mimari', label: '🏛️ Mimari' },
      { id: 'salon', label: '🛋️ Salon' }, { id: 'mutfak', label: '🍳 Mutfak' },
      { id: 'yatak', label: '🛏️ Yatak/Ofis' }, { id: 'banyo', label: '🛁 Banyo' },
      { id: 'cocuk', label: '🧸 Çocuk' }, { id: 'bahce', label: '🌿 Bahçe' }, { id: 'yilbasi', label: '🎄 Yılbaşı' }
    ].forEach(c => {
      const tb = document.createElement('button'); tb.className = 'cat-tab' + (activeCat === c.id ? ' active' : ''); tb.textContent = c.label;
      tb.onclick = () => { activeCat = c.id; renderBuildCatalog(); }; tabsEl.appendChild(tb);
    });
    const swWrap = document.createElement('div'); swWrap.className = 'swatch-row';
    DATA.COLOR_SWATCHES.forEach(hex => {
      const s = document.createElement('button'); s.className = 'color-dot' + (ui.selectedColor === hex ? ' active' : '');
      s.style.background = hex; s.title = 'Renk Seç';
      s.onclick = () => { ui.selectedColor = hex; renderBuildCatalog(); };
      swWrap.appendChild(s);
    });
    tabsEl.appendChild(swWrap);

    DATA.FURNITURE.filter(f => f.cat === activeCat).forEach(f => {
      const card = document.createElement('button'); card.className = 'cat-item' + (ui.selectedCatalogId === f.id ? ' active' : '');
      card.innerHTML = `<span class="cicon">${f.icon}</span><span class="cname">${f.name}</span><span class="cprice">₺${f.price.toLocaleString('tr-TR')}</span>`;
      card.onclick = () => { ui.selectedCatalogId = f.id; ui.selectedColor = f.col; renderBuildCatalog(); };
      listEl.appendChild(card);
    });
  }

  // --- MODALS ---
  function closeAllModals() {
    if (window.SERAY_GAMES) window.SERAY_GAMES.stopRunning();
    document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
  }
  const MODAL_ZONE_REQ = {
    market:   { zone: 'market', msg: '🛒 Alışveriş yapmak için önce üst çubuktan "🛒 Market" bölgesine gitmelisin!' },
    career:   { zone: 'work',   msg: '💼 İş ve kariyer vardiyası için önce üst çubuktan "💼 İş" bölgesine gitmelisin!' },
    school:   { zone: 'school', msg: '🏫 Okul ve karne işlemleri için önce üst çubuktan "🏫 Okul" bölgesine gitmelisin!' },
    kitchen:  { zone: 'home',   msg: '🍳 Yemek pişirmek ve seraya bakmak için önce "🏡 Villa" (Ev) bölgesine dönmelisin!' },
    wardrobe: { zone: 'home',   msg: '👗 Kıyafet değiştirmek için önce "🏡 Villa" (Ev) bölgesine dönmelisin!' },
    cinema:   { zone: 'home',   msg: '🎬 TV & Sinema izlemek için önce "🏡 Villa" (Ev) bölgesine dönmelisin!' },
    presets:  { zone: 'home',   msg: '🏛️ Hazır villa şablonu uygulamak için önce "🏡 Villa" (Ev) bölgesinde olmalısın!' },
  };
  function pulseZonePill(zoneId) {
    const bar = $('top-zone-bar');
    if (!bar) return;
    const pills = bar.querySelectorAll('.zone-pill');
    const idx = DATA.ZONES.findIndex(z => z.id === zoneId);
    const pill = idx >= 0 ? pills[idx] : null;
    if (!pill) return;
    pill.style.boxShadow = '0 0 0 3px #ffd166, 0 0 18px rgba(255,209,102,0.85)';
    pill.style.transform = 'scale(1.08)';
    setTimeout(() => { pill.style.boxShadow = ''; pill.style.transform = ''; }, 2200);
  }
  function openModal(name, bypassZoneCheck = false) {
    const req = !bypassZoneCheck && MODAL_ZONE_REQ[name];
    const ui = ENGINE.getUiState();
    if (req && ui && ui.currentZone !== req.zone) {
      AUDIO.sfx('click');
      showToast(req.msg, 'warn');
      pulseZonePill(req.zone);
      return;
    }
    closeAllModals(); const el = $('modal-' + name); if (!el) return;
    el.classList.add('open'); AUDIO.sfx('click');
    if (name === 'fun' && window.SERAY_GAMES) window.SERAY_GAMES.renderHub($('fun-body'), closeAllModals);
    else if (name === 'kitchen') renderKitchenModal();
    else if (name === 'career') renderCareerModal();
    else if (name === 'wardrobe') renderWardrobeModal();
    else if (name === 'presets') renderPresetsModal();
    else if (name === 'map') renderMapModal();
    else if (name === 'people') renderPeopleModal();
    else if (name === 'school') renderSchoolModal();
    else if (name === 'market') renderMarketModal();
    else if (name === 'cinema') renderCinemaModal();
    else if (name === 'radio') renderRadioModal();
    else if (name === 'family') renderFamilyModal();
    else if (name === 'vacation') renderVacationModal();
    else if (name === 'cloud') renderCloudModal();
  }

  function renderCloudModal() {
    const CLOUD = window.SERAY_CLOUD;
    const st = ENGINE.getState();
    const code = ENGINE.getRoomCode ? ENGINE.getRoomCode() : '2026';
    const furnCount = st && Array.isArray(st.furniture) ? st.furniture.length : 0;
    const savedTime = st && st.savedAt ? new Date(st.savedAt).toLocaleString('tr-TR') : 'Henüz kaydedilmedi';
    const cloudOn = !!(CLOUD && CLOUD.isEnabled && CLOUD.isEnabled());
    let inviteUrl = '';
    try {
      if (window.parent && window.parent !== window && window.parent.location && /^https?:/.test(window.parent.location.protocol)) {
        const pPath = window.parent.location.pathname.replace(/\/index\.html$/i, '/');
        inviteUrl = `${window.parent.location.origin}${pPath}?oyun=serayland&room=${code}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
      }
    } catch (_) {}
    if (!inviteUrl) {
      const cleanPath = /^https?:/.test(window.location.protocol) ? window.location.pathname.replace(/\/index\.html$/i, '/') : window.location.pathname;
      inviteUrl = `${window.location.origin}${cleanPath}?room=${code}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
    }
    $('cloud-body').innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="padding:12px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);font-size:13px;line-height:1.55;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong>🌐 Oda Kodu: <span class="gold">${code}</span></strong>
            <button type="button" id="cm-copy-link" class="btn btn-xs btn-secondary">🔗 Davet Linkini Kopyala</button>
          </div>
          <div><strong>☁️ Bulut Durumu:</strong> ${cloudOn ? '<span style="color:var(--mint);font-weight:800;">Bulut: Açık ✓</span>' : '<span style="color:#fca5a5;font-weight:800;">Bulut: Kapalı</span>'}</div>
          <div><strong>🏡 Villa Durumu:</strong> Gün ${st ? st.day : 1} • ₺${st ? st.money.toLocaleString('tr-TR') : '0'} • ${furnCount} Eşya • Sv.${st ? st.level : 1}</div>
          <div><strong>🕒 Son Bulut Kaydı:</strong> ${savedTime}</div>
        </div>
        <div style="padding:12px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);">
          <strong style="display:block;margin-bottom:8px;font-size:13.5px;">💾 Kayıt Yönetimi</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="cm-save-now" class="btn btn-sm btn-primary">💾 Şimdi Kaydet</button>
            <button type="button" id="cm-reload-cloud" class="btn btn-sm btn-secondary">☁️ Buluttan Yükle</button>
            <button type="button" id="cm-exp-json" class="btn btn-sm btn-secondary">📋 JSON Kopyala</button>
            <button type="button" id="cm-imp-json" class="btn btn-sm btn-secondary">📥 JSON Yükle</button>
            <button type="button" id="cm-cloud-cfg" class="btn btn-sm btn-secondary">☁️ Bulut Ayarı ${cloudOn ? '(Aktif ✓)' : 'Bağla'}</button>
            <button type="button" id="cm-delete-cloud" class="btn btn-sm btn-secondary" style="border-color:rgba(239,68,68,0.55);color:#fca5a5;">🗑️ Bu Odayı Sıfırla</button>
          </div>
        </div>
      </div>
    `;
    $('cm-copy-link').onclick = () => { navigator.clipboard?.writeText(inviteUrl); showToast('🔗 Davet linki kopyalandı!', 'success'); };
    $('cm-save-now').onclick = async () => { await ENGINE.saveNow(false, false, true); renderCloudModal(); };
    $('cm-reload-cloud').onclick = async () => {
      const btn = $('cm-reload-cloud');
      btn.disabled = true; btn.textContent = '⏳ Yükleniyor...';
      await ENGINE.reloadFromCloud();
      renderCloudModal();
    };
    $('cm-exp-json').onclick = () => {
      navigator.clipboard?.writeText(ENGINE.exportSaveJSON());
      showToast('📋 Kayıt JSON metni panoya kopyalandı!', 'success');
    };
    $('cm-imp-json').onclick = async () => {
      const str = prompt('JSON kayıt metnini yapıştırın:');
      if (!str) return;
      const ok = await ENGINE.importSaveJSON(str);
      showToast(ok ? '📥 Kayıt başarıyla yüklendi ve buluta eşitlendi!' : '⚠️ Geçersiz JSON kayıt metni.', ok ? 'success' : 'warn');
      if (ok) renderCloudModal();
    };
    $('cm-cloud-cfg').onclick = () => {
      if (!CLOUD || !CLOUD.setUrl) return;
      const cur = CLOUD.getUrl();
      const val = prompt('☁️ Firebase Realtime Database URL (boş = kapat):', cur);
      if (val === null) return;
      const saved = CLOUD.setUrl(val);
      if (saved) { ENGINE.saveNow(true, false, true); showToast('☁️ Bulut Kayıt bağlandı ve eşitlendi!', 'success'); }
      else showToast('☁️ Bulut Kayıt kapatıldı.', 'info');
      updateCloudBadge(saved ? 'ok' : 'off');
      renderCloudModal();
    };
    $('cm-delete-cloud').onclick = async () => {
      if (confirm(`Oda ${code} kaydı hem BULUTTAN hem bu cihazdan tamamen silinsin mi?`) && confirm('Emin misiniz? Bu işlem geri alınamaz!')) {
        await ENGINE.resetSave(true);
        renderCloudModal();
      }
    };
  }

  // --- NEW v6.0 MODALS: KITCHEN & GREENHOUSE, CAREER, WARDROBE, PRESETS ---
  function renderKitchenModal() {
    const st = ENGINE.getState();
    $('kitchen-body').innerHTML = `
      <div class="tab-bar">
        <button class="cat-tab ${kitchenTab === 'recipes' ? 'active' : ''}" id="kt-recipes">🍳 Evde Yemek Pişir (8 Tarif)</button>
        <button class="cat-tab ${kitchenTab === 'garden' ? 'active' : ''}" id="kt-garden">🌱 3D Kış Bahçesi Serası (6 Kasa)</button>
      </div>
      <div id="kitchen-tab-content"></div>
    `;
    $('kt-recipes').onclick = () => { kitchenTab = 'recipes'; renderKitchenModal(); };
    $('kt-garden').onclick = () => { kitchenTab = 'garden'; renderKitchenModal(); };

    const box = $('kitchen-tab-content');
    if (kitchenTab === 'recipes') {
      box.innerHTML = `<div class="recipe-grid">${DATA.RECIPES.map(r => `
        <div class="recipe-card">
          <div><strong>${r.icon} ${r.name}</strong><small>${r.desc}</small></div>
          <div class="rec-btns">
            <button class="btn btn-xs btn-primary" data-cook="${r.id}">🍳 Pişir (₺${r.cost})</button>
            <span class="radio-tag">+${r.xp} XP</span>
          </div>
        </div>
      `).join('')}</div>`;
      box.querySelectorAll('[data-cook]').forEach(b => { b.onclick = () => ENGINE.cookRecipe(b.dataset.cook); });
    } else {
      box.innerHTML = `
        <p class="modal-sub">Villanın yanındaki 3D Cam Sera’da bitki yetiştir! Olgunlaşınca 3D kasaya tıklayarak veya buradan hasat et.</p>
        <div class="recipe-grid">
          ${st.greenhouse.map((plot, idx) => {
            const cr = plot.cropId ? DATA.GARDEN_CROPS.find(c => c.id === plot.cropId) : null;
            if (!cr) {
              return `
                <div class="recipe-card">
                  <strong>🌱 Sera Kasası #${idx + 1} (Boş)</strong>
                  <div class="rec-btns" style="margin-top:6px;">
                    ${DATA.GARDEN_CROPS.map(c => `<button class="btn btn-xs btn-secondary" data-plant="${idx}:${c.id}" title="${c.name} (₺${c.seedCost} → ₺${c.sellPrice})">${c.icon} ₺${c.seedCost}</button>`).join('')}
                  </div>
                </div>
              `;
            }
            const el = (Date.now() - plot.plantedAt) / 1000;
            const ready = el >= cr.growSec;
            const pct = Math.min(100, Math.round((el / cr.growSec) * 100));
            return `
              <div class="recipe-card">
                <div><strong>${cr.icon} ${cr.name} (Kasa #${idx + 1})</strong><small>${ready ? '✨ Hasada Hazır!' : `Büyüyor... %${pct}`}</small></div>
                <div class="rec-btns">
                  ${ready ? `<button class="btn btn-xs btn-primary" data-harv="${idx}">🧺 Hasat Et (+₺${cr.sellPrice})</button>` : `<button class="btn btn-xs btn-secondary" disabled>⏳ ${Math.ceil(cr.growSec - el)} sn</button>`}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      box.querySelectorAll('[data-plant]').forEach(b => {
        b.onclick = () => { const [i, cid] = b.dataset.plant.split(':'); if (ENGINE.plantCrop(Number(i), cid)) renderKitchenModal(); };
      });
      box.querySelectorAll('[data-harv]').forEach(b => {
        b.onclick = () => { if (ENGINE.harvestPlot(Number(b.dataset.harv))) renderKitchenModal(); };
      });
    }
  }

  function renderCareerModal() {
    const st = ENGINE.getState(), role = ENGINE.getMyRole();
    const ladder = DATA.CAREERS[role], cur = st.careers[role] || { level: 1, xp: 0 };
    const tier = ladder[Math.min(cur.level - 1, ladder.length - 1)];
    const next = ladder[cur.level];
    $('career-body').innerHTML = `
      <div class="bbq-banner">
        <div>
          <strong>💼 ${role === 'fatih' ? 'Fatih — Teknopark Kariyeri' : 'Doğa — Kış Kafesi & Tasarım Kariyeri'}</strong>
          <small>Mevcut Unvan: <b>${tier.title}</b> • Vardiya Geliri: <b class="gold">₺${tier.pay.toLocaleString('tr-TR')}</b></small>
        </div>
        <button class="btn btn-sm btn-primary" id="btn-do-shift">💼 Vardiya Yap (+₺${tier.pay})</button>
      </div>
      <div class="radio-list">
        ${ladder.map(t => `
          <div class="radio-row ${t.level === cur.level ? 'active' : ''}">
            <span><b>Sv.${t.level}</b> — <strong>${t.title}</strong><br/><small style="color:var(--muted)">${t.perk}</small></span>
            <span class="radio-tag">₺${t.pay}/vardiya</span>
          </div>
        `).join('')}
      </div>
      <p class="modal-sub" style="margin-top:10px;">${next ? `Sonraki terfi (${next.title}) için Kariyer XP: ${cur.xp} / ${next.xpNeed}` : '🏆 Kariyerinin zirvesindesin!'}</p>
    `;
    $('btn-do-shift').onclick = () => { if (ENGINE.doCareerShift()) renderCareerModal(); };
  }

  function renderWardrobeModal() {
    const me = ENGINE.getState().players[ENGINE.getMyRole()];
    const w = me.wardrobe || {};
    $('wardrobe-body').innerHTML = `
      <p class="modal-sub">Seçtiğin kıyafet, atkı ve saç rengi 3D karakterine anında yansır ve eşinle canlı senkronize olur!</p>
      <h4 class="sec-h">🧥 Kışlık Mont &amp; Kazak</h4>
      <div class="wardrobe-row">${DATA.WARDROBE.shirts.map(s => `<button class="ward-chip ${w.shirt === s.id ? 'active' : ''}" data-wpart="shirt" data-wval="${s.id}"><i style="background:${s.id}"></i>${s.name}</button>`).join('')}</div>
      <h4 class="sec-h" style="margin-top:12px;">🧣 Kışlık Atkı</h4>
      <div class="wardrobe-row">${DATA.WARDROBE.scarves.map(s => `<button class="ward-chip ${w.scarf === s.id ? 'active' : ''}" data-wpart="scarf" data-wval="${s.id}"><i style="background:${s.id === 'none' ? 'transparent' : s.id}"></i>${s.name}</button>`).join('')}</div>
      <h4 class="sec-h" style="margin-top:12px;">💇 Saç Rengi</h4>
      <div class="wardrobe-row">${DATA.WARDROBE.hairs.map(s => `<button class="ward-chip ${w.hair === s.id ? 'active' : ''}" data-wpart="hair" data-wval="${s.id}"><i style="background:${s.id}"></i>${s.name}</button>`).join('')}</div>
    `;
    $('wardrobe-body').querySelectorAll('[data-wpart]').forEach(b => {
      b.onclick = () => { ENGINE.updateWardrobe(b.dataset.wpart, b.dataset.wval); renderWardrobeModal(); };
    });
  }

  function renderPresetsModal() {
    $('presets-body').innerHTML = `
      <p class="modal-sub">2 Katlı (24m×14m) villanı ister sıfırdan boşaltıp kendin diz, ister tek tıkla hazır stüdyo tasarımını yükleyip üstünde oyna!</p>
      <div class="radio-list">
        ${DATA.VILLA_PRESETS.map(p => `
          <div class="place-card">
            <div><strong>${p.name}</strong><p>${p.desc}</p></div>
            <button class="btn btn-sm btn-primary" data-preset="${p.id}">✨ Uygula</button>
          </div>
        `).join('')}
      </div>
    `;
    $('presets-body').querySelectorAll('[data-preset]').forEach(b => {
      b.onclick = () => { ENGINE.applyVillaPreset(b.dataset.preset); closeAllModals(); };
    });
  }

  // --- EXISTING MODALS (MAP, PEOPLE, SCHOOL, MARKET, CINEMA, RADIO, FAMILY, VACATION) ---
  function renderMapModal() {
    const cur = ENGINE.getUiState().currentZone;
    $('map-body').innerHTML = `
      <div class="ist-map-board">
        <div class="ist-metrobus-line"></div>
        <div class="ist-sea-label">🌊 MARMARA DENİZİ</div>
        ${DATA.ZONES.map(z => `<button type="button" class="map-pin ${cur === z.id ? 'active' : ''}" style="left:${z.mapPos.x}%;top:${z.mapPos.y}%" data-go-zone="${z.id}">${z.icon} ${z.short.replace(/^[^\s]+\s/, '')}</button>`).join('')}
      </div>
      <div class="place-cards">
        ${DATA.ZONES.map(z => `<div class="place-card"><div><strong>${z.icon} ${z.name}</strong><p>${z.desc}</p></div><button class="btn btn-sm ${cur === z.id ? 'btn-secondary' : 'btn-primary'}" data-go-zone="${z.id}">${cur === z.id ? 'Buradasın' : 'Git →'}</button></div>`).join('')}
      </div>
    `;
    $('map-body').querySelectorAll('[data-go-zone]').forEach(b => { b.onclick = () => { ENGINE.travelToZone(b.dataset.goZone); closeAllModals(); }; });
  }

  function updateVisitBanner(zId) {
    const ban = $('visit-banner');
    if (!ban) return;
    if (zId && zId.startsWith('visit_')) {
      const npcId = zId.replace('visit_', '');
      const interior = DATA.NEIGHBOR_INTERIORS && DATA.NEIGHBOR_INTERIORS[npcId];
      if (interior) {
        $('visit-title').textContent = `${interior.icon} ${interior.title}`;
        $('btn-visit-activity').textContent = interior.activity.label;
        $('btn-visit-activity').onclick = () => ENGINE.doNeighborActivity(npcId);
        ban.classList.remove('hidden');
        return;
      }
    }
    ban.classList.add('hidden');
  }

  function updateCountdownOverlay(sec) {
    const ov = $('ny-countdown-overlay');
    if (!ov) return;
    if (sec > 0) {
      ov.classList.remove('hidden');
      $('ny-countdown-num').textContent = String(sec);
      $('ny-countdown-sub').textContent = '🎄 YENİ YILA GERİ SAYIM...';
    } else {
      ov.classList.remove('hidden');
      $('ny-countdown-num').textContent = '🎆 2027! 🎆';
      $('ny-countdown-sub').textContent = '💖 MUTLU YILLAR FATİH & DOĞA! (+₺2.500)';
      setTimeout(() => ov.classList.add('hidden'), 3600);
    }
  }

  function renderPeopleModal() {
    const st = ENGINE.getState(), curZ = ENGINE.getUiState().currentZone;
    $('people-body').innerHTML = `
      <p class="modal-sub">3D sahnede herhangi birine veya komşu villalarına tıklayabilir, buradan evlerine misafir olup aktivite yapabilirsin.</p>
      <div class="nb-grid">
        ${DATA.NPCS.map(n => {
          const rel = Math.round(st.npcRel[n.id] || 50), z = DATA.ZONES.find(x => x.id === n.zone);
          const hasHouse = !!(DATA.NEIGHBOR_INTERIORS && DATA.NEIGHBOR_INTERIORS[n.id]);
          return `<div class="nb-card"><div class="nb-top"><div><strong>${n.isFemale ? '👩' : '🧑'} ${n.name}</strong><small>${n.role}</small></div><span class="nb-heart">💛 ${rel}%</span></div><div class="nb-house">${z.icon} ${z.short}</div><div class="nb-actions"><button class="btn btn-xs btn-primary" data-talk-npc="${n.id}">💬 Konuş</button>${hasHouse ? `<button class="btn btn-xs btn-secondary" data-visit-npc="${n.id}">🚪 Evine Gir</button>` : (n.zone !== curZ ? `<button class="btn btn-xs btn-secondary" data-go-npc-z="${n.zone}">📍 Git</button>` : '')}</div></div>`;
        }).join('')}
      </div>
    `;
    $('people-body').querySelectorAll('[data-talk-npc]').forEach(b => { b.onclick = () => { closeAllModals(); ENGINE.openNpcDialogue(b.dataset.talkNpc); }; });
    $('people-body').querySelectorAll('[data-visit-npc]').forEach(b => { b.onclick = () => { closeAllModals(); ENGINE.visitNeighborHouse(b.dataset.visitNpc); }; });
    $('people-body').querySelectorAll('[data-go-npc-z]').forEach(b => { b.onclick = () => { ENGINE.travelToZone(b.dataset.goNpcZ); closeAllModals(); }; });
  }

  function renderSchoolModal() {
    const st = ENGINE.getState();
    if (st.children.length === 0) {
      $('school-body').innerHTML = `<div class="family-love-banner"><strong>🏫 Beylikdüzü İlkokulu &amp; Karne Takibi</strong><small>Henüz bir çocuğunuz yok. Aile menüsünden çocuğunuzu karşıladığınızda burada okula bırakabilir ve karne notlarını takip edebilirsiniz!</small></div><button class="btn btn-primary" id="btn-school-to-fam">👶 Aile Menüsüne Git</button><button class="btn btn-secondary" id="btn-visit-school" style="margin-left:8px;">🏫 Okulu 3D Gez</button>`;
      $('btn-school-to-fam').onclick = () => openModal('family');
      $('btn-visit-school').onclick = () => { ENGINE.travelToZone('school'); closeAllModals(); };
      return;
    }
    $('school-body').innerHTML = `
      <div class="bbq-banner"><div><strong>🏫 Beylikdüzü İlkokulu — Karne Paneli</strong><small>85+ ortalama ile Takdir Belgesi kazan!</small></div><button class="btn btn-sm btn-primary" id="btn-go-school-3d">📍 Okula Git</button></div>
      ${st.children.map(k => {
        const badge = (k.grade || 75) >= 85 ? '🏆 Takdir' : ((k.grade || 75) >= 70 ? '🌟 Teşekkür' : '📘 Gelişiyor');
        return `<div class="kid-card"><div class="kid-head"><strong>👶 ${k.name}</strong><span class="gold">Ortalama: ${k.grade || 75}/100 • ${badge}</span></div><div class="grade-bars"><div><span>📐 Mat</span><b>${k.subjects?.math || 76}</b></div><div><span>🎨 Sanat</span><b>${k.subjects?.art || 84}</b></div><div><span>🤝 Sosyal</span><b>${k.subjects?.social || 80}</b></div><div><span>⚽ Spor</span><b>${k.subjects?.sport || 74}</b></div></div><div class="kid-actions" style="margin-top:10px;">${k.atSchool ? `<button class="btn btn-sm btn-primary" data-pickup="${k.id}">🏡 Okuldan Al</button>` : `<button class="btn btn-sm btn-primary" data-dropoff="${k.id}">🏫 Okula Bırak</button>`}<button class="btn btn-sm btn-secondary" data-hw="${k.id}">📚 Ödev (+7)</button><button class="btn btn-sm btn-secondary" data-talk-kid="${k.id}">💬 Sohbet</button></div></div>`;
      }).join('')}
    `;
    $('btn-go-school-3d').onclick = () => { ENGINE.travelToZone('school'); closeAllModals(); };
    $('school-body').querySelectorAll('[data-dropoff]').forEach(b => { b.onclick = () => { ENGINE.dropChildAtSchool(b.dataset.dropoff); renderSchoolModal(); }; });
    $('school-body').querySelectorAll('[data-pickup]').forEach(b => { b.onclick = () => { ENGINE.pickUpChild(b.dataset.pickup); renderSchoolModal(); }; });
    $('school-body').querySelectorAll('[data-hw]').forEach(b => { b.onclick = () => { ENGINE.helpChildHomework(b.dataset.hw); renderSchoolModal(); }; });
    $('school-body').querySelectorAll('[data-talk-kid]').forEach(b => { b.onclick = () => { closeAllModals(); ENGINE.openChildDialogue(b.dataset.talkKid); }; });
  }

  function renderMarketModal() {
    const st = ENGINE.getState();
    $('market-body').innerHTML = `
      <div class="bbq-banner"><div><strong>🛒 İstanbul Süpermarket &amp; AVM</strong><small>Alışveriş yap, çantandan istediğin an tüket veya ailene ikram et!</small></div><button class="btn btn-sm btn-primary" id="btn-go-market-3d">📍 Markete Git</button></div>
      <div class="recipe-grid">
        ${DATA.MARKET_ITEMS.map(it => {
          const owned = st.bag[it.id] || 0;
          return `<div class="recipe-card"><div><strong>${it.icon} ${it.name}</strong><small>${it.desc}</small></div><div class="rec-btns"><button class="btn btn-xs btn-primary" data-buy-m="${it.id}">🛒 Al (₺${it.price})</button>${owned > 0 ? `<button class="btn btn-xs btn-secondary" data-use-m="${it.id}">✨ Kullan (${owned})</button>` : ''}</div></div>`;
        }).join('')}
      </div>
    `;
    $('btn-go-market-3d').onclick = () => { ENGINE.travelToZone('market'); closeAllModals(); };
    $('market-body').querySelectorAll('[data-buy-m]').forEach(b => { b.onclick = () => { ENGINE.buyMarketItem(b.dataset.buyM); renderMarketModal(); }; });
    $('market-body').querySelectorAll('[data-use-m]').forEach(b => { b.onclick = () => { ENGINE.useBagItem(b.dataset.useM); renderMarketModal(); }; });
  }

  function attachScreenStream(stream, title) {
    activeStream = stream;
    if ($('cinema-video')) { $('cinema-video').srcObject = stream; $('cinema-video').play().catch(() => {}); }
    if ($('mini-tv-video')) { $('mini-tv-video').srcObject = stream; $('mini-tv-video').play().catch(() => {}); }
    $('mini-tv-title').textContent = `🖥️ ${title}`; $('mini-tv-box').classList.remove('hidden');
    if ($('modal-cinema').classList.contains('open')) renderCinemaModal();
    showToast(`🖥️ ${title} yayını başladı!`, 'success');
  }
  function clearScreenStream() {
    activeStream = null;
    if ($('cinema-video')) $('cinema-video').srcObject = null;
    if ($('mini-tv-video')) $('mini-tv-video').srcObject = null;
    $('mini-tv-box').classList.add('hidden');
    if ($('modal-cinema').classList.contains('open')) renderCinemaModal();
  }
  function renderCinemaModal() {
    $('cinema-body').innerHTML = `
      <div class="cinema-screen"><video id="cinema-video" autoplay playsinline controls></video>${!activeStream ? `<div class="cinema-empty"><h3>🖥️ Canlı Ekran Paylaşımı Sineması</h3><p>Netflix, YouTube, Disney+ veya tarayıcı sekmeni sesli paylaş — eşinle anında aynı ekranı izleyin!</p></div>` : ''}</div>
      <div class="cinema-controls-bar"><button class="btn btn-primary" id="btn-share-screen">🖥️ Ekran / Sekme Paylaş (Sesli)</button>${activeStream ? `<button class="btn btn-secondary" id="btn-minimize-tv">📌 Köşe Mini-TV</button><button class="btn btn-secondary" id="btn-stop-share">⏹️ Durdur</button>` : ''}</div>
    `;
    if (activeStream) { const v = $('cinema-video'); v.srcObject = activeStream; v.play().catch(() => {}); }
    $('btn-share-screen').onclick = async () => { try { const s = await NET.startScreenShare(); attachScreenStream(s, 'Senin Ekranın (Canlı)'); } catch (err) { showToast(err?.message || 'İptal edildi.', 'warn'); } };
    if ($('btn-minimize-tv')) $('btn-minimize-tv').onclick = () => { closeAllModals(); $('mini-tv-box').classList.remove('hidden'); };
    if ($('btn-stop-share')) $('btn-stop-share').onclick = () => { NET.stopScreenShare(true); clearScreenStream(); };
  }

  function playTrack(trackId) {
    const local = localTracks.find(t => t.id === trackId);
    if (local) {
      currentTrackId = local.id; $('yt-mini-box').classList.add('hidden'); $('yt-mini-frame').innerHTML = '';
      AUDIO.playLocalFile(local.url); $('btn-open-radio').textContent = `🎵 ${local.title.slice(0, 14)}`;
      showToast(`🎵 Çalıyor: ${local.title}`, 'success');
      if ($('modal-radio').classList.contains('open')) renderRadioModal(); return;
    }
    const tr = DATA.RADIO_TRACKS.find(t => t.id === trackId); if (!tr) return;
    currentTrackId = tr.id;
    if (tr.type === 'synth') {
      $('yt-mini-box').classList.add('hidden'); $('yt-mini-frame').innerHTML = '';
      AUDIO.setSynthMode(tr.synthMode); $('btn-open-radio').textContent = `🎵 ${tr.title.slice(0, 14)}`;
    } else {
      AUDIO.setExternalActive(true);
      const isFileProto = window.location.protocol === 'file:';
      $('yt-mini-title').textContent = `🎵 ${tr.title}`;
      $('yt-mini-frame').innerHTML = isFileProto
        ? `<div class="yt-file-warn">YouTube file:// üzerinden gömülü çalmayı engeller.<br/><a href="https://www.youtube.com/watch?v=${tr.ytId}" target="_blank" rel="noopener">▶️ YouTube’da Aç</a> veya MP3/AAC ekle!</div>`
        : `<iframe width="256" height="144" src="https://www.youtube-nocookie.com/embed/${tr.ytId}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
      $('yt-mini-box').classList.remove('hidden');
      $('btn-open-radio').textContent = `🎵 ${tr.title.split('—')[0].trim().slice(0, 14)}`;
    }
    if ($('modal-radio').classList.contains('open')) renderRadioModal();
  }
  function renderRadioModal() {
    $('radio-body').innerHTML = `
      <div class="radio-top-controls">
        <label>🔊 Ses: <input type="range" id="radio-vol" min="0" max="1" step="0.05" value="${AUDIO.getVolume()}" /></label>
        <label class="btn btn-xs btn-primary" style="cursor:pointer;">📁 MP3/AAC Ekle (nena.aac vb.)<input type="file" id="local-audio-picker" accept="audio/*" multiple style="display:none;" /></label>
        <button class="btn btn-xs btn-secondary" id="btn-stop-radio">🔇 Sustur</button>
      </div>
      <div class="radio-list">
        ${localTracks.map(t => `<button class="radio-row ${currentTrackId === t.id ? 'active' : ''}" data-track="${t.id}"><span>💿 <strong>${t.title}</strong></span><span class="radio-tag">Yerel</span></button>`).join('')}
        ${DATA.RADIO_TRACKS.map(tr => `<button class="radio-row ${currentTrackId === tr.id ? 'active' : ''}" data-track="${tr.id}"><span>${tr.type === 'synth' ? '🎹' : '▶️'} <strong>${tr.title}</strong></span><span class="radio-tag">${tr.tag}</span></button>`).join('')}
      </div>
    `;
    $('radio-vol').oninput = (e) => AUDIO.setVolume(e.target.value);
    $('btn-stop-radio').onclick = () => { AUDIO.stopAll(); $('yt-mini-box').classList.add('hidden'); $('yt-mini-frame').innerHTML = ''; currentTrackId = ''; $('btn-open-radio').textContent = '🔇 Radyo'; renderRadioModal(); };
    $('local-audio-picker').onchange = (e) => {
      const files = Array.from(e.target.files || []);
      files.forEach(f => localTracks.unshift({ id: 'loc_' + Date.now() + Math.random().toString(36).slice(2, 5), title: f.name.replace(/\.[^.]+$/, ''), url: URL.createObjectURL(f) }));
      if (files.length) playTrack(localTracks[0].id);
    };
    $('radio-body').querySelectorAll('[data-track]').forEach(b => { b.onclick = () => playTrack(b.dataset.track); });
  }

  function renderFamilyModal() {
    const st = ENGINE.getState();
    $('family-body').innerHTML = `
      <div class="family-love-banner"><strong>💖 Fatih &amp; Doğa Ailesi</strong><small>Çocuğunuz 3D villanızda yaşar, size sorular sorar ve Beylikdüzü İlkokulu’na gider!</small></div>
      ${st.children.map(k => `<div class="kid-card"><div class="kid-head"><strong>👶 ${k.name}</strong><span class="gold">🎓 Not: ${k.grade || 75}/100</span></div><div class="kid-actions"><button class="btn btn-sm btn-primary" data-kid-talk="${k.id}">💬 Konuş</button><button class="btn btn-sm btn-secondary" data-kid-school="${k.id}">🏫 Okul &amp; Karne</button></div></div>`).join('')}
      ${st.children.length < 2 ? `<div class="new-baby-box"><h4>👶 Aileye Yeni Çocuk Karşıla</h4><div class="baby-form"><input type="text" id="baby-name-input" placeholder="Çocuğun adı..." maxlength="18" /><select id="baby-color-select"><option value="#38bdf8">Mavi</option><option value="#f472b6">Pembe</option><option value="#f59e0b">Sarı</option></select><button class="btn btn-primary" id="btn-have-baby">👶 Karşıla</button></div></div>` : ''}
    `;
    $('family-body').querySelectorAll('[data-kid-talk]').forEach(b => { b.onclick = () => { closeAllModals(); ENGINE.openChildDialogue(b.dataset.kidTalk); }; });
    $('family-body').querySelectorAll('[data-kid-school]').forEach(b => { b.onclick = () => openModal('school'); });
    if ($('btn-have-baby')) $('btn-have-baby').onclick = () => { if (ENGINE.haveBaby($('baby-name-input').value.trim() || 'Deniz', $('baby-color-select').value)) renderFamilyModal(); };
  }

  function renderVacationModal() {
    const st = ENGINE.getState(), curVac = st.vacation ? DATA.VACATIONS.find(v => v.id === st.vacation.id) : null;
    if (curVac) {
      $('vacation-body').innerHTML = `<div class="vac-active"><h3>${curVac.icon} Tatildesiniz: ${curVac.name}</h3><div class="vac-acts">${curVac.activities.map((a, i) => `<button class="btn btn-secondary" data-vact="${i}">${a.icon} ${a.name}</button>`).join('')}</div><button class="btn btn-primary" id="btn-vac-home" style="margin-top:14px;">🏡 İstanbul’a Dön</button></div>`;
      $('vacation-body').querySelectorAll('[data-vact]').forEach(b => { b.onclick = () => ENGINE.doVacationActivity(Number(b.dataset.vact)); });
      $('btn-vac-home').onclick = () => { ENGINE.returnHomeFromVacation(); closeAllModals(); }; return;
    }
    $('vacation-body').innerHTML = `<div class="vac-grid">${DATA.VACATIONS.map(v => `<div class="vac-card"><div class="vac-ico">${v.icon}</div><strong>${v.name}</strong><small>${v.country}</small><div class="vac-cost">₺${v.cost.toLocaleString('tr-TR')}</div><button class="btn btn-sm btn-primary" data-book-vac="${v.id}">✈️ Tatile Çık</button></div>`).join('')}</div>`;
    $('vacation-body').querySelectorAll('[data-book-vac]').forEach(b => { b.onclick = () => { if (ENGINE.bookVacation(b.dataset.bookVac)) renderVacationModal(); }; });
  }

  function renderChatLog() {
    const st = ENGINE.getState(); if (!st) return;
    const log = $('chat-log');
    log.innerHTML = st.chat.map(m => `<div class="chat-msg"><strong>${escapeHtml(m.from)}:</strong> ${escapeHtml(m.text)}</div>`).join('');
    log.scrollTop = log.scrollHeight;
  }

  function showToast(msg, type = 'info') {
    const el = document.createElement('div'); el.className = `toast ${type}`; el.textContent = msg;
    $('toast-container').appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3600);
  }
  function escapeHtml(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  return { init };
})();

window.addEventListener('DOMContentLoaded', () => { window.SERAY_UI.init(); });

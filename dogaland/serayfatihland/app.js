(function () {
  const D = window.SF_DATA;
  const SYNC = window.SF_SYNC;
  const NET = window.SF_NET;
  const view = document.getElementById('sf-view');
  const partnerBar = document.getElementById('sf-partner-bar');
  const scorePill = document.getElementById('sf-score-pill');
  const arenaPill = document.getElementById('sf-arena-pill');
  function lsGet(k, def = '') { try { return localStorage.getItem(k) || def; } catch (_) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (_) {} }
  function lsJson(k, def) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : def; } catch (_) { return def; } }

  let completedCount = Number(lsGet('sf_completed', '0'));
  let arenaScore = lsJson('sf_arena_score', { fatih: 0, doga: 0 });
  let activeTab = 'home';
  let activeCleanup = null;

  function registerCleanup(fn) {
    if (activeCleanup) { try { activeCleanup(); } catch (_) {} }
    activeCleanup = fn;
  }

  // Confetti FX for pure arcade game feel!
  function burstConfetti() {
    const colors = ['#f43f5e', '#ffd166', '#38bdf8', '#4ade80', '#c084fc', '#fb923c'];
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div');
      const ang = Math.random() * Math.PI * 2;
      const dist = 70 + Math.random() * 140;
      p.style.cssText = `position:fixed;left:50%;top:42%;width:9px;height:9px;border-radius:${Math.random() > 0.5 ? '50%' : '2px'};background:${colors[i % colors.length]};pointer-events:none;z-index:9999;transition:transform 0.75s cubic-bezier(.15,.85,.35,1),opacity 0.75s ease;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist + 50}px) rotate(${Math.random() * 360}deg)`;
        p.style.opacity = '0';
      });
      setTimeout(() => p.remove(), 800);
    }
  }

  let localStatsAt = Number(lsGet('sf_stats_at', '0'));

  function renderScorePills() {
    if (arenaPill) arenaPill.textContent = `💙 ${arenaScore.fatih || 0} — ${arenaScore.doga || 0} 💖`;
    if (scorePill) scorePill.textContent = `🏆 ${completedCount || 0} Oyun`;
  }
  function pushStatsToCloud(keepalive = false) {
    localStatsAt = Date.now();
    lsSet('sf_stats_at', String(localStatsAt));
    lsSet('sf_arena_score', JSON.stringify(arenaScore));
    lsSet('sf_completed', String(completedCount));
    if (NET && NET.isConnected()) {
      NET.send({ t: 'stats', arenaScore, completedCount, savedAt: localStatsAt });
    }
    if (SYNC.isConnected()) {
      SYNC.putSub('stats', { arenaScore, completedCount, savedAt: localStatsAt }, keepalive);
    }
  }
  function hydrateStatsFromCloud(data, force = false) {
    const st = data && data.stats;
    if (!st || typeof st !== 'object') return;
    const remoteAt = Number(st.savedAt || 0);
    if (force || remoteAt > localStatsAt || (localStatsAt === 0 && (st.completedCount || (st.arenaScore && (st.arenaScore.fatih || st.arenaScore.doga))))) {
      if (st.arenaScore) arenaScore = { fatih: Number(st.arenaScore.fatih || 0), doga: Number(st.arenaScore.doga || 0) };
      if (typeof st.completedCount === 'number') completedCount = st.completedCount;
      localStatsAt = remoteAt || Date.now();
      lsSet('sf_arena_score', JSON.stringify(arenaScore));
      lsSet('sf_completed', String(completedCount));
      lsSet('sf_stats_at', String(localStatsAt));
      renderScorePills();
    }
  }

  function addArenaWin(who) {
    if (who !== 'fatih' && who !== 'doga') return;
    arenaScore[who] = (arenaScore[who] || 0) + 1;
    renderScorePills();
    pushStatsToCloud(false);
  }
  renderScorePills();

  // Tiny Web Audio UI SFX
  let actx = null;
  function beep(freq, dur = 0.09, type = 'sine', vol = 0.08) {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + dur);
      o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + dur);
    } catch (_) {}
  }
  function fanfare() {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 0.22, 'triangle', 0.1), i * 95));
    burstConfetti();
  }
  function addComplete() {
    completedCount++;
    renderScorePills();
    pushStatsToCloud(false);
  }
  function updatePill() { renderScorePills(); }

  // --- FIREBASE LIVE ROOM BAR & FATİHLAND-STYLE CLOUD SAVE MODAL ---
  const CLOUD = window.SERAY_CLOUD;
  const roomInput = document.getElementById('sf-room-input');
  const roomStatus = document.getElementById('sf-room-status');
  const btnFatih = document.getElementById('role-fatih');
  const btnDoga = document.getElementById('role-doga');
  const btnConnect = document.getElementById('btn-sf-connect');
  const btnCloudMenu = document.getElementById('btn-sf-cloud-menu');
  const settingsModal = document.getElementById('sf-settings-modal');
  const settingsBody = document.getElementById('sf-settings-body');

  function updateCloudMenuBadge() {
    if (!btnCloudMenu) return;
    const on = !!(CLOUD && CLOUD.isEnabled && CLOUD.isEnabled());
    btnCloudMenu.textContent = on ? '☁️ Bulut: Açık ✓ ⚙️' : '☁️ Bulut: Kapalı ⚙️';
    btnCloudMenu.classList.toggle('btn-green', on);
  }
  updateCloudMenuBadge();

  function refreshRoleUI() {
    const r = SYNC.getRole();
    btnFatih.classList.toggle('active', r === 'fatih');
    btnDoga.classList.toggle('active', r === 'doga');
  }
  refreshRoleUI();
  const urlRoomParam = new URLSearchParams(window.location.search).get('room');
  const initRoomCode = (NET ? NET.parseRoomCode(urlRoomParam || '') : '') || lsGet('sf_room', '2026') || '2026';
  roomInput.value = initRoomCode;

  const TAB_LABELS = {
    home: '🏠 Ana Menü', xox: '❌⭕ XOX 2P', rps: '✊✋✌️ Taş-Kağıt-Makas', memory: '🧩 Hafıza 2P',
    bomb: '💣 Bomba Pasla', thisorthat: '⚖️ Bu Mu O Mu?', reflex: '⚡ Refleks 2P', wavelength: '📡 Zihin Dalgası',
    wordchain: '🎯 Kelime Zinciri', trivia: '🧠 Hızlı Trivia', mostlikely: '🔥 Kim Daha Çok?', draw: '🎨 Çiz & Bil',
    emoji: '🎬 Emoji Sinema', fivesec: '⏱️ 5 Saniye', codename: '🔐 Şifre Çöz', truthlie: '🕵️ 2 Doğru 1 Yalan',
    duel: '💘 2P Düello', tests: '❤️ Testler', cards: '🃏 Sohbet', planner: '🎲 Date & Çark', lovewall: '💌 Aşk Panosu'
  };
  let partnerTab = null;
  let netPingMs = 0;

  function showPartnerBanner(text, joinTab) {
    if (!partnerBar) return;
    partnerBar.innerHTML = `<span>${text}</span>${joinTab && joinTab !== activeTab ? `<button type="button" class="btn btn-sm btn-green" id="sf-join-partner-tab">🚀 Aynı Oyuna Katıl →</button>` : ''}`;
    partnerBar.classList.remove('hidden');
    const jBtn = document.getElementById('sf-join-partner-tab');
    if (jBtn && joinTab) jBtn.onclick = () => { setTab(joinTab); partnerBar.classList.add('hidden'); };
  }

  if (NET) {
    NET.setCallbacks({
      onStatus: (info) => {
        netPingMs = info.pingMs || 0;
        updateRoomStatus();
      },
      onPeerJoined: (m) => {
        NET.send({ t: 'hello', role: SYNC.getRole(), tab: activeTab, mode: m });
        NET.send({ t: 'stats', arenaScore, completedCount, savedAt: localStatsAt });
        updateRoomStatus();
        beep(820, 0.09, 'triangle');
      },
      onPeerLeft: () => {
        updateRoomStatus();
      },
      onMessage: async (msg) => {
        if (!msg || typeof msg !== 'object') return;
        if (msg.t === 'hello') {
          // İki kişi yanlışlıkla aynı rolü seçtiyse katılan Peer otomatik diğer role geçer (FatihLand kolaylığı!)
          if (msg.role && msg.role === SYNC.getRole() && NET.getMode() === 'peer') {
            const autoRole = msg.role === 'fatih' ? 'doga' : 'fatih';
            SYNC.setRole(autoRole);
            refreshRoleUI();
            NET.send({ t: 'hello', role: autoRole, tab: activeTab, mode: 'peer' });
            showPartnerBanner(`✨ Aynı odadasınız! Rolün otomatik ${autoRole === 'fatih' ? '💙 Fatih' : '💖 Doğa'} olarak ayarlandı.`, msg.tab !== 'home' ? msg.tab : null);
          } else if (msg.tab && msg.tab !== 'home' && msg.tab !== activeTab) {
            partnerTab = msg.tab;
            const pName = msg.role === 'fatih' ? '💙 Fatih' : '💖 Doğa';
            showPartnerBanner(`${pName} şu an "${TAB_LABELS[msg.tab] || msg.tab}" oyununda!`, msg.tab);
          }
          updateRoomStatus();
        } else if (msg.t === 'tab') {
          partnerTab = msg.tab;
          if (msg.tab && msg.tab !== 'home' && msg.tab !== activeTab) {
            const pName = msg.role === 'fatih' ? '💙 Fatih' : '💖 Doğa';
            showPartnerBanner(`${pName} şu an "${TAB_LABELS[msg.tab] || msg.tab}" oyununu açtı!`, msg.tab);
          } else if (msg.tab === activeTab && partnerBar) {
            partnerBar.classList.add('hidden');
          }
        } else if (msg.t === 'stats') {
          hydrateStatsFromCloud({ stats: msg }, false);
        } else if (msg.t === 'ml') {
          const c = SYNC.getCached();
          if (!c.mostlikely) c.mostlikely = {};
          if (!c.mostlikely[msg.key]) c.mostlikely[msg.key] = {};
          c.mostlikely[msg.key][msg.role] = msg.pick;
          if (activeTab === 'mostlikely') syncMostLikelyUI();
        } else if (msg.t === 'ml_idx') {
          if (typeof msg.idx === 'number') { mlIdx = msg.idx; if (activeTab === 'mostlikely') renderMostLikely(); }
        } else if (msg.t === 'draw') {
          const c = SYNC.getCached();
          c.draw = { img: msg.img, by: msg.by, ts: msg.ts };
          if (activeTab === 'draw') syncDrawUI();
        } else if (msg.t === 'love') {
          const c = SYNC.getCached();
          if (!c.lovewall) c.lovewall = {};
          if (msg.note && msg.note.id) c.lovewall[msg.note.id] = msg.note;
          if (activeTab === 'lovewall') renderLoveWallNotes();
        } else if (msg.t === 'xox' && msg.state) {
          xoxState = normXOX(msg.state);
          if (activeTab === 'xox') drawXOX();
        } else if (msg.t === 'rps_pick' && msg.role && msg.pick) {
          applyRpsPick(msg.role, msg.pick, msg.round, false);
        } else if (msg.t === 'rps' && msg.state) {
          rpsState = normRPS(msg.state);
          if (activeTab === 'rps') drawRPS();
        } else if (msg.t === 'mem' && msg.state) {
          memState = normMem(msg.state);
          if (activeTab === 'memory') drawMemory();
        } else if (msg.t === 'bomb' && msg.state) {
          bombState = normBomb(msg.state);
          if (activeTab === 'bomb') drawBomb();
        } else if (msg.t === 'tot') {
          const c = SYNC.getCached();
          if (!c.tot) c.tot = {};
          if (!c.tot[msg.key]) c.tot[msg.key] = {};
          c.tot[msg.key][msg.role] = msg.pick;
          if (activeTab === 'thisorthat') syncThisOrThatUI();
        } else if (msg.t === 'tot_idx' && typeof msg.idx === 'number') {
          totIdx = msg.idx;
          if (activeTab === 'thisorthat') renderThisOrThat();
        }
      }
    });
  }

  async function connectToRoom(code) {
    const clean = (NET ? NET.parseRoomCode(code || roomInput.value || '2026') : '') || (code || roomInput.value || '2026').trim() || '2026';
    roomInput.value = clean;
    btnConnect.textContent = '⏳...';
    if (NET) NET.enterRoom(clean, () => { updateRoomStatus(); });
    const data = await SYNC.connect(clean, SYNC.getRole());
    btnConnect.textContent = '🔌 Ayrıl';
    if (data && data.stats) {
      hydrateStatsFromCloud(data, true);
    } else if (SYNC.wasLastFetchOk() && (completedCount > 0 || arenaScore.fatih > 0 || arenaScore.doga > 0)) {
      pushStatsToCloud(false);
    }
    updateRoomStatus();
    updateCloudMenuBadge();
  }

  btnFatih.onclick = () => { SYNC.setRole('fatih'); refreshRoleUI(); if (NET && NET.isConnected()) NET.send({ t: 'hello', role: 'fatih', tab: activeTab }); beep(540, 0.05); };
  btnDoga.onclick = () => { SYNC.setRole('doga'); refreshRoleUI(); if (NET && NET.isConnected()) NET.send({ t: 'hello', role: 'doga', tab: activeTab }); beep(640, 0.05); };
  btnConnect.onclick = async () => {
    if (SYNC.isConnected()) {
      if (NET) NET.cleanup();
      SYNC.disconnect();
      btnConnect.textContent = '☁️ Bağlan';
      roomStatus.textContent = '📶 Çevrimdışı';
      if (partnerBar) partnerBar.classList.add('hidden');
      return;
    }
    await connectToRoom(roomInput.value.trim() || '2026');
    beep(740, 0.09, 'triangle');
  };

  function openSettingsModal() {
    if (!settingsModal || !settingsBody) return;
    const code = SYNC.getRoomCode() || roomInput.value.trim() || '2026';
    const cloudOn = !!(CLOUD && CLOUD.isEnabled && CLOUD.isEnabled());
    let inviteUrl = '';
    try {
      if (window.parent && window.parent !== window && window.parent.location && /^https?:/.test(window.parent.location.protocol)) {
        const pPath = window.parent.location.pathname.replace(/\/index\.html$/i, '/');
        inviteUrl = `${window.parent.location.origin}${pPath}?oyun=serayfatihland&room=${code}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
      }
    } catch (_) {}
    if (!inviteUrl) {
      const cleanPath = /^https?:/.test(window.location.protocol) ? window.location.pathname.replace(/\/index\.html$/i, '/') : window.location.pathname;
      inviteUrl = `${window.location.origin}${cleanPath}?room=${code}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
    }
    const cached = SYNC.getCached() || {};
    const notesCount = cached.lovewall ? Object.keys(cached.lovewall).length : lsJson('sf_love_notes', []).length;
    const savedTime = localStatsAt ? new Date(localStatsAt).toLocaleString('tr-TR') : 'Henüz kaydedilmedi';

    settingsBody.innerHTML = `
      <div class="sf-card-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong>🌐 Oda Kodu: <span style="color:var(--gold);">${code}</span></strong>
          <button type="button" id="sf-m-copy" class="btn btn-sm">🔗 Davet Linkini Kopyala</button>
        </div>
        <div><strong>☁️ Bulut Durumu:</strong> ${cloudOn ? '<span style="color:var(--emerald);font-weight:800;">Bulut: Açık ✓</span>' : '<span style="color:#fda4af;font-weight:800;">Bulut: Kapalı</span>'}</div>
        <div><strong>🏆 Kayıt Özeti:</strong> 💙 ${arenaScore.fatih || 0} — ${arenaScore.doga || 0} 💖 • ${completedCount || 0} Oyun • ${notesCount} Aşk Notu</div>
        <div><strong>🕒 Son Kayıt:</strong> ${savedTime}</div>
      </div>
      <div class="sf-card-box">
        <strong style="display:block;margin-bottom:8px;">💾 Kayıt Yönetimi</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="sf-m-save" class="btn btn-sm btn-green">💾 Şimdi Kaydet</button>
          <button type="button" id="sf-m-load" class="btn btn-sm btn-primary">☁️ Buluttan Yükle</button>
          <button type="button" id="sf-m-exp" class="btn btn-sm">📋 JSON Kopyala</button>
          <button type="button" id="sf-m-imp" class="btn btn-sm">📥 JSON Yükle</button>
          <button type="button" id="sf-m-cloud" class="btn btn-sm btn-gold">☁️ Bulut Ayarı ${cloudOn ? '(Aktif ✓)' : 'Bağla'}</button>
          <button type="button" id="sf-m-del" class="btn btn-sm" style="border-color:rgba(244,63,94,0.55);color:#fda4af;">🗑️ Bu Odayı Sıfırla</button>
        </div>
      </div>
    `;

    document.getElementById('sf-m-copy').onclick = () => {
      navigator.clipboard?.writeText(inviteUrl);
      beep(740, 0.07);
      document.getElementById('sf-m-copy').textContent = '✅ Kopyalandı';
    };
    document.getElementById('sf-m-save').onclick = async () => {
      if (!SYNC.isConnected()) await connectToRoom(code);
      pushStatsToCloud(false);
      beep(780, 0.08, 'triangle');
      openSettingsModal();
    };
    document.getElementById('sf-m-load').onclick = async (ev) => {
      const btn = ev.currentTarget;
      btn.disabled = true; btn.textContent = '⏳ Yükleniyor...';
      if (!SYNC.isConnected()) await connectToRoom(code);
      else {
        const fresh = await SYNC.readRoom(code, 2);
        hydrateStatsFromCloud(fresh, true);
        if (activeTab === 'mostlikely') syncMostLikelyUI();
        else if (activeTab === 'draw') syncDrawUI();
        else if (activeTab === 'lovewall') renderLoveWallNotes();
      }
      beep(660, 0.08, 'triangle');
      openSettingsModal();
    };
    document.getElementById('sf-m-exp').onclick = () => {
      const payload = JSON.stringify({ arenaScore, completedCount, savedAt: localStatsAt || Date.now(), lovewall: (SYNC.getCached() && SYNC.getCached().lovewall) || null });
      navigator.clipboard?.writeText(payload);
      beep(720, 0.07);
      document.getElementById('sf-m-exp').textContent = '✅ Kopyalandı';
    };
    document.getElementById('sf-m-imp').onclick = async () => {
      const str = prompt('JSON kayıt metnini yapıştırın:');
      if (!str) return;
      try {
        const p = JSON.parse(str);
        if (p.arenaScore) arenaScore = { fatih: Number(p.arenaScore.fatih || 0), doga: Number(p.arenaScore.doga || 0) };
        if (typeof p.completedCount === 'number') completedCount = p.completedCount;
        renderScorePills();
        if (!SYNC.isConnected()) await connectToRoom(code);
        pushStatsToCloud(false);
        if (p.lovewall && typeof p.lovewall === 'object') await SYNC.putSub('lovewall', p.lovewall);
        beep(780, 0.09, 'triangle');
        openSettingsModal();
      } catch (_) { alert('Geçersiz JSON kayıt metni.'); }
    };
    document.getElementById('sf-m-cloud').onclick = async () => {
      if (!CLOUD || !CLOUD.setUrl) return;
      const val = prompt('☁️ Firebase Realtime Database URL (boş = kapat):', CLOUD.getUrl());
      if (val === null) return;
      const saved = CLOUD.setUrl(val);
      updateCloudMenuBadge();
      if (saved) await connectToRoom(code);
      else SYNC.disconnect();
      openSettingsModal();
    };
    document.getElementById('sf-m-del').onclick = async () => {
      if (confirm(`Oda ${code} kaydı hem BULUTTAN hem bu cihazdan tamamen silinsin mi?`) && confirm('Emin misiniz? Bu işlem geri alınamaz!')) {
        arenaScore = { fatih: 0, doga: 0 };
        completedCount = 0;
        localStatsAt = 0;
        lsDel('sf_arena_score');
        lsDel('sf_completed');
        lsDel('sf_stats_at');
        lsDel('sf_love_notes');
        renderScorePills();
        await SYNC.deleteRoom(code);
        if (activeTab === 'lovewall') renderLoveWallNotes();
        else if (activeTab === 'draw') renderDrawGame();
        else if (activeTab === 'mostlikely') syncMostLikelyUI();
        beep(320, 0.14, 'sawtooth');
        openSettingsModal();
      }
    };
    settingsModal.classList.remove('hidden');
  }

  if (btnCloudMenu) btnCloudMenu.onclick = openSettingsModal;
  const closeSettingsBtn = document.getElementById('btn-sf-close-settings');
  if (closeSettingsBtn) closeSettingsBtn.onclick = () => settingsModal?.classList.add('hidden');
  if (settingsModal) settingsModal.onclick = (e) => { if (e.target === settingsModal) settingsModal.classList.add('hidden'); };

  function updateRoomStatus() {
    const p2pOn = !!(NET && NET.isConnected());
    if (!SYNC.isConnected() && !p2pOn) { roomStatus.textContent = '📶 Çevrimdışı'; return; }
    const code = (NET && NET.getRoomCode()) || SYNC.getRoomCode() || roomInput.value;
    const pOnline = p2pOn || SYNC.isPartnerOnline();
    const pName = SYNC.getRole() === 'fatih' ? 'Doğa' : 'Fatih';
    roomStatus.textContent = pOnline
      ? `🟢 Oda ${code} • ${pName} Bağlı${p2pOn && netPingMs ? ' (' + netPingMs + 'ms)' : ''}`
      : `📡 Oda ${code} • ${pName} Bekleniyor`;
  }
  SYNC.onUpdate((data) => {
    updateRoomStatus();
    hydrateStatsFromCloud(data, false);
    if (data && data.xox && (data.xox.updatedAt || 0) > (xoxState.updatedAt || 0)) xoxState = normXOX(data.xox);
    if (data && data.rps && (data.rps.updatedAt || 0) > (rpsState.updatedAt || 0)) rpsState = normRPS(data.rps);
    if (data && data.memory && (data.memory.updatedAt || 0) > (memState.updatedAt || 0)) memState = normMem(data.memory);
    if (data && data.bomb && (data.bomb.updatedAt || 0) > (bombState.updatedAt || 0)) bombState = normBomb(data.bomb);
    if (activeTab === 'mostlikely') syncMostLikelyUI();
    else if (activeTab === 'draw') syncDrawUI();
    else if (activeTab === 'lovewall') renderLoveWallNotes();
    else if (activeTab === 'xox') drawXOX();
    else if (activeTab === 'rps') drawRPS();
    else if (activeTab === 'memory') drawMemory();
    else if (activeTab === 'bomb') drawBomb();
    else if (activeTab === 'thisorthat') syncThisOrThatUI();
  });

  // Sekme aniden kapanınca skorları keepalive ile buluta garanti yaz
  const flushStats = () => {
    if (SYNC.isConnected() && (completedCount > 0 || arenaScore.fatih > 0 || arenaScore.doga > 0)) {
      pushStatsToCloud(true);
    }
  };
  window.addEventListener('beforeunload', flushStats);
  window.addEventListener('pagehide', flushStats);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushStats(); });

  // --- FATİHLAND TARZI GİRİŞ LOBİSİ ---
  const lobbyEl = document.getElementById('sf-lobby');
  const lCode = document.getElementById('sf-lobby-code');
  const lFatih = document.getElementById('lobby-pick-fatih');
  const lDoga = document.getElementById('lobby-pick-doga');
  const lBadge = document.getElementById('sf-lobby-badge');
  const lReset = document.getElementById('sf-lobby-reset');
  const lCloud = document.getElementById('sf-lobby-cloud');
  let lobbyReqId = 0;

  function refreshLobbyRoles() {
    const r = SYNC.getRole();
    if (lFatih) lFatih.classList.toggle('active', r === 'fatih');
    if (lDoga) lDoga.classList.toggle('active', r === 'doga');
  }
  async function refreshLobbyBadge() {
    if (!lCode || !lBadge) return;
    const code = (NET ? NET.parseRoomCode(lCode.value) : lCode.value.trim()) || '';
    const cloudOn = !!(CLOUD && CLOUD.isEnabled && CLOUD.isEnabled());
    if (lCloud) { lCloud.textContent = cloudOn ? '☁️ Bulut: Açık ✓' : '☁️ Bulut: Kapalı'; lCloud.classList.toggle('btn-green', cloudOn); }
    if (!code) { lBadge.textContent = '🔑 4 haneli oda kodunu gir (Örn: 2026)'; lReset?.classList.add('hidden'); return; }
    lBadge.textContent = cloudOn ? `☁️ Oda ${code}: Bulut kontrol ediliyor...` : `✨ Oda ${code}: Yeni Oda`;
    lReset?.classList.add('hidden');
    if (cloudOn) {
      const rid = ++lobbyReqId;
      const d = await SYNC.readRoom(code, 1);
      if (rid !== lobbyReqId) return;
      if (d && (d.stats || d.lovewall || d.mostlikely)) {
        const st = d.stats || {};
        const sc = st.arenaScore || { fatih: 0, doga: 0 };
        lBadge.textContent = `☁️ Oda ${code} (Bulut): 💙 ${sc.fatih || 0} — ${sc.doga || 0} 💖 • ${st.completedCount || 0} Oyun`;
        lReset?.classList.remove('hidden');
      } else {
        lBadge.textContent = `✨ Oda ${code}: Yeni Oda (İlerleme buluta kaydedilir)`;
      }
    }
  }
  if (lobbyEl && lCode) {
    lCode.value = initRoomCode;
    refreshLobbyRoles();
    refreshLobbyBadge();
    lFatih.onclick = () => { SYNC.setRole('fatih'); refreshLobbyRoles(); refreshRoleUI(); beep(540, 0.05); };
    lDoga.onclick = () => { SYNC.setRole('doga'); refreshLobbyRoles(); refreshRoleUI(); beep(640, 0.05); };
    lCode.addEventListener('input', refreshLobbyBadge);
    document.getElementById('sf-lobby-rand').onclick = () => { lCode.value = NET ? NET.generateRoomCode() : String(Math.floor(1000 + Math.random() * 9000)); beep(600, 0.05); refreshLobbyBadge(); };
    document.getElementById('sf-lobby-copy').onclick = () => { const c = lCode.value.trim(); if (c) { navigator.clipboard?.writeText(c); beep(720, 0.06); } };
    document.getElementById('sf-lobby-link').onclick = () => {
      const c = (NET ? NET.parseRoomCode(lCode.value) : lCode.value.trim()) || '2026';
      const cloudOn = !!(CLOUD && CLOUD.isEnabled && CLOUD.isEnabled());
      let u = '';
      try {
        if (window.parent && window.parent !== window && /^https?:/.test(window.parent.location.protocol)) {
          u = `${window.parent.location.origin}${window.parent.location.pathname.replace(/\/index\.html$/i, '/')}?oyun=serayfatihland&room=${c}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
        }
      } catch (_) {}
      if (!u) u = `${window.location.origin}${window.location.pathname.replace(/\/index\.html$/i, '/')}?room=${c}${cloudOn ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
      navigator.clipboard?.writeText(u); beep(740, 0.06);
    };
    lCloud.onclick = () => {
      if (!CLOUD || !CLOUD.setUrl) return;
      const val = prompt('☁️ Firebase Realtime Database URL (boş = kapat):', CLOUD.getUrl());
      if (val === null) return;
      CLOUD.setUrl(val); updateCloudMenuBadge(); refreshLobbyBadge();
    };
    lReset.onclick = async () => {
      const c = (NET ? NET.parseRoomCode(lCode.value) : lCode.value.trim()) || '';
      if (!c) return;
      if (confirm(`Oda ${c} kaydı hem BULUTTAN hem bu cihazdan tamamen silinsin mi?`) && confirm('Emin misiniz? Bu işlem geri alınamaz!')) {
        await SYNC.deleteRoom(c); refreshLobbyBadge();
      }
    };
    document.getElementById('sf-lobby-enter').onclick = async () => {
      const c = (NET ? NET.parseRoomCode(lCode.value) : lCode.value.trim()) || '2026';
      const enterBtn = document.getElementById('sf-lobby-enter');
      enterBtn.disabled = true; enterBtn.textContent = '☁️ Odaya bağlanılıyor...';
      await connectToRoom(c);
      lobbyEl.classList.add('hidden');
      enterBtn.disabled = false; enterBtn.textContent = '💘 Odaya Gir ve Başla';
      beep(780, 0.09, 'triangle');
    };
  } else {
    setTimeout(() => { connectToRoom(roomInput.value.trim() || '2026'); }, 120);
  }

  function setTab(tab) {
    registerCleanup(null);
    activeTab = tab;
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    if (NET && NET.isConnected()) NET.send({ t: 'tab', tab, role: SYNC.getRole() });
    if (partnerBar && tab === partnerTab) partnerBar.classList.add('hidden');
    beep(520, 0.05);
    if (tab === 'home') renderHome();
    else if (tab === 'xox') renderXOX();
    else if (tab === 'rps') renderRPS();
    else if (tab === 'memory') renderMemory();
    else if (tab === 'bomb') renderBomb();
    else if (tab === 'thisorthat') renderThisOrThat();
    else if (tab === 'reflex') renderReflexDuel();
    else if (tab === 'wavelength') renderWavelength();
    else if (tab === 'wordchain') renderWordChain();
    else if (tab === 'trivia') renderTrivia();
    else if (tab === 'mostlikely') renderMostLikely();
    else if (tab === 'draw') renderDrawGame();
    else if (tab === 'emoji') renderEmojiGame();
    else if (tab === 'fivesec') renderFiveSec();
    else if (tab === 'codename') renderCodename();
    else if (tab === 'truthlie') renderTruthLie();
    else if (tab === 'duel') renderDuelSetup();
    else if (tab === 'tests') renderTestsMenu();
    else if (tab === 'cards') renderConvCards();
    else if (tab === 'planner') renderPlanner();
    else if (tab === 'lovewall') renderLoveWall();
  }

  document.querySelectorAll('.nav-tab').forEach(b => { b.onclick = () => setTab(b.dataset.tab); });
  document.getElementById('btn-sf-home').onclick = () => setTab('home');

  // --- 0) STÜDYO ANA SAYFA ---
  function renderHome() {
    const cards = [
      { tab: 'xox', kind: 'game', ico: '❌⭕', tag: '☁️ Canlı 2P Online • Sıra Tabanlı', title: 'Canlı XOX 2P', desc: 'İki ayrı bilgisayardan anlık sırayla 3×3 XOX kapışması! Fatih ❌ vs Doğa ⭕!' },
      { tab: 'rps', kind: 'game', ico: '✊✋✌️', tag: '☁️ Canlı 2P Gizli Seçim • Bo5', title: 'Taş-Kağıt-Makas 2P', desc: 'İki cihazdan gizlice seçimini kilitle! İkiniz de seçince aynı anda açılır, 3 olan kazanır!' },
      { tab: 'memory', kind: 'game', ico: '🧩', tag: '☁️ Canlı 2P Online • 4×4 Kart', title: 'Çift Hafıza Kartları 2P', desc: 'İstanbul & çift ikonlu 16 kartı sırayla aç! Eşleştirirsen puan ve ekstra sıra senin!' },
      { tab: 'bomb', kind: 'game', ico: '💣', tag: '☁️ Canlı 2P Tiktak • Panik', title: 'Bomba Pasla 2P', desc: 'Süre gizlice işlerken kategoriden kelime yazıp bombayı eşine pasla — elinde patlayan kaybeder!' },
      { tab: 'thisorthat', kind: 'game', ico: '⚖️', tag: '☁️ Canlı 2P Oylama • 25 İkilem', title: 'Bu Mu O Mu? (Çift Uyumu)', desc: '25 keyifli İstanbul & ilişki ikileminde iki cihazdan aynı anda oy verin, uyum yüzdenizi ölçün!' },
      { tab: 'reflex', kind: 'game', ico: '⚡', tag: '2P Aynı Ekran • Ms Ölçer', title: 'Refleks Düellosu (Best of 5)', desc: 'Ekran yeşile döndüğü milisaniyede bas! Fatih (A / Sol) vs Doğa (L / Sağ) — erken basana ceza!' },
      { tab: 'wavelength', kind: 'game', ico: '📡', tag: '180° Radar Kadran • Telepati', title: 'Zihin Dalgası (Wavelength)', desc: 'Gizli hedef noktasına göre tek ipucu ver, eşin 180° radar ibresini tam üstüne getirsin!' },
      { tab: 'wordchain', kind: 'game', ico: '🎯', tag: '8 Sn Canlı Sayaç • 2P', title: 'Kelime Zinciri (Son Harf)', desc: 'Son harften yeni kelime türet, 8 saniye bitmeden gönder! Tekrar yasak, süre biterse elenirsin!' },
      { tab: 'trivia', kind: 'game', ico: '🧠', tag: '15 Sn • 50:50 Jokerli', title: 'Hızlı Çift Trivia', desc: '18 İstanbul, sinema, kahve ve pop kültür sorusu! Süre dolmadan doğru şıkkı yakala.' },
      { tab: 'mostlikely', kind: 'game', ico: '🔥', tag: '☁️ Canlı Online & Yan Yana', title: 'Kim Daha Çok...?', desc: '24 komik 27 yaş çift sorusu! İki ayrı cihazdan aynı anda oy verin, sonuçları canlı görün.' },
      { tab: 'draw', kind: 'game', ico: '🎨', tag: '☁️ Canlı Tuval Senkronu', title: 'Çiz & Bil (60 sn)', desc: '36 İstanbul & çift kelimesini renkli tuvale çiz! Aynı odadaysanız çizim anlık eşine yansır.' },
      { tab: 'emoji', kind: 'game', ico: '🎬', tag: '24 Kült Film, Dizi & Şarkı', title: 'Emoji Sinema & Şarkı', desc: 'Emojilerle şifrelenmiş 24 efsane film, dizi ve şarkıyı kimin daha hızlı bildiğini yarıştırın!' },
      { tab: 'fivesec', kind: 'game', ico: '⏱️', tag: '24 Hızlı Çift Sorusu', title: '5 Saniye Kuralı', desc: 'Canlı 5 saniye geri sayım çubuğuyla panik anında 3 şey say! Kahkaha garantili 2P skor.' },
      { tab: 'codename', kind: 'game', ico: '🔐', tag: '30 Gizli Kelime • Co-Op', title: 'Şifre Çöz: Ortak Kelime', desc: 'Gizli kelimeyi 3 tek-kelimelik çağrışımla eşine anlat, birlikte en uzun seriyi yakalayın!' },
      { tab: 'truthlie', kind: 'game', ico: '🕵️', tag: 'Blöf & Tahmin', title: '2 Doğru 1 Yalan', desc: '2 gerçek ve 1 ustaca yalan yaz, karıştırıp eşine ver — bakalım yalanı yakalayabilecek mi?' },
      { tab: 'duel', kind: 'game', ico: '💘', tag: '2P Gizli Düello + Ödül', title: 'Beni Ne Kadar Tanıyorsun?', desc: 'Biri gizlice kendi cevaplarını seçsin, diğeri tahmin etsin! Kazanan Ödül Çarkı\'nı çevirir.' },
      { tab: 'tests', kind: 'extra', ico: '❤️', tag: '3 Çok Eksenli Analiz', title: 'İlişki & Kişilik Testleri', desc: '5 Aşk Dili grafiği, Çift Arketipi ve 27 Yaş İstanbul Çift Uyumu analizleri.' },
      { tab: 'cards', kind: 'extra', ico: '🃏', tag: '48 Kart • 4 Isı Seviyesi', title: 'Derin & Flörtöz Sohbet Kartları', desc: 'Sıcak & Tatlı\'dan Gece & Cesur\'a kadar 4 farklı seviyede sohbet başlatıcı kart destesi.' },
      { tab: 'planner', kind: 'extra', ico: '🎲', tag: 'İstanbul Date & Çark', title: 'Date Planlayıcı & Karar Çarkı', desc: 'Kararsız kaldığınız akşamlar için anında 3 aşamalı İstanbul planı + dönebilen karar çarkı!' },
      { tab: 'lovewall', kind: 'extra', ico: '💌', tag: '☁️ Ortak Bulut Panosu', title: 'Fatih & Doğa Aşk Panosu', desc: 'İki cihazdan anlık senkronize olan ortak anı, dilek ve tatlı not panonuz!' },
    ];
    let filter = 'all';
    function drawHome() {
      const shown = filter === 'all' ? cards : cards.filter(c => c.kind === filter);
      view.innerHTML = `
        <div class="home-hero">
          <div>
            <h2>SERAYFATİHLAND ARENA 💘</h2>
            <p>20 modluk saf 2P online oyun &amp; çift stüdyosu! Oturum Skoru: <b>💙 Fatih ${arenaScore.fatih} — ${arenaScore.doga} Doğa 💖</b></p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn ${filter === 'all' ? 'btn-primary' : ''}" data-hf="all">✨ Tümü (20)</button>
            <button class="btn ${filter === 'game' ? 'btn-primary' : ''}" data-hf="game">🎮 Saf Oyunlar (16)</button>
            <button class="btn ${filter === 'extra' ? 'btn-primary' : ''}" data-hf="extra">❤️ Test &amp; Sohbet (4)</button>
            <button class="btn btn-gold" id="btn-quick-random">🎲 Rastgele Oyun</button>
          </div>
        </div>
        <div class="game-grid">
          ${shown.map(c => `
            <div class="game-card" data-open="${c.tab}">
              <div class="gc-icon">${c.ico}</div>
              <div class="gc-tag">${c.tag}</div>
              <h3>${c.title}</h3>
              <p>${c.desc}</p>
              <span style="color:var(--gold);font-size:12.5px;font-weight:800;">Oyna →</span>
            </div>
          `).join('')}
        </div>
      `;
      view.querySelectorAll('[data-open]').forEach(el => { el.onclick = () => setTab(el.dataset.open); });
      view.querySelectorAll('[data-hf]').forEach(el => { el.onclick = () => { filter = el.dataset.hf; beep(520, 0.04); drawHome(); }; });
      document.getElementById('btn-quick-random').onclick = () => {
        const gOnly = cards.filter(c => c.kind === 'game');
        setTab(gOnly[Math.floor(Math.random() * gOnly.length)].tab);
      };
    }
    drawHome();
  }

  // --- 0A) ⚡ REFLEKS DÜELLOSU (2P AYNI EKRAN • MİLİSANİYE ÖLÇERLİ) ---
  function renderReflexDuel() {
    let fPts = 0, dPts = 0, phase = 'idle'; // 'idle' | 'wait' | 'go' | 'round_end'
    let goTime = 0, waitTimeout = null, msg = 'Hazır olduğunuzda "Turu Başlat"a basın! Fatih: [A] veya Sol Panel • Doğa: [L] veya Sağ Panel.';

    function clearWait() { if (waitTimeout) { clearTimeout(waitTimeout); waitTimeout = null; } }

    function triggerPress(who) {
      if (phase === 'wait') {
        clearWait();
        phase = 'round_end';
        const winner = who === 'fatih' ? 'doga' : 'fatih';
        if (winner === 'fatih') fPts++; else dPts++;
        beep(180, 0.25, 'sawtooth', 0.12);
        msg = `🚨 ${who === 'fatih' ? 'Fatih' : 'Doğa'} ERKEN BASTI! Puan ${winner === 'fatih' ? '💙 Fatih' : '💖 Doğa'}’nın!`;
        checkMatchEnd();
      } else if (phase === 'go') {
        phase = 'round_end';
        const ms = Math.max(1, Math.round(performance.now() - goTime));
        if (who === 'fatih') fPts++; else dPts++;
        fanfare();
        msg = `⚡ ${who === 'fatih' ? '💙 FATİH' : '💖 DOĞA'} KAZANDI! Tepki Süresi: ${ms} ms!`;
        checkMatchEnd();
      }
    }

    function checkMatchEnd() {
      if (fPts >= 3 || dPts >= 3) {
        const champ = fPts >= 3 ? 'fatih' : 'doga';
        addArenaWin(champ); addComplete();
        msg += ` 🏆 MAÇ ŞAMPİYONU: ${champ === 'fatih' ? '💙 FATİH' : '💖 DOĞA'}!`;
      }
      render();
    }

    const onKey = (e) => {
      const k = e.key.toLowerCase();
      if (k === 'a') triggerPress('fatih');
      else if (k === 'l') triggerPress('doga');
    };
    window.addEventListener('keydown', onKey);
    registerCleanup(() => { clearWait(); window.removeEventListener('keydown', onKey); });

    function render() {
      const matchOver = fPts >= 3 || dPts >= 3;
      const bg = phase === 'go' ? 'linear-gradient(135deg,#059669,#10b981)' : (phase === 'wait' ? 'linear-gradient(135deg,#991b1b,#dc2626)' : 'rgba(255,255,255,0.05)');
      view.innerHTML = `
        <div class="stage-box" style="text-align:center;">
          <div class="stage-head">
            <h2>⚡ 2P Refleks Düellosu (İlk 3 Kazanır)</h2>
            <span class="pill">💙 Fatih: ${fPts} — ${dPts} :Doğa 💖</span>
          </div>
          <div style="padding:26px 16px;border-radius:18px;background:${bg};border:2px solid rgba(255,255,255,0.2);margin:12px 0;transition:background 0.12s;">
            <div style="font-size:28px;font-weight:900;color:#fff;">
              ${phase === 'wait' ? '🔴 BEKLE... YEŞİL OLUNCA BAS!' : phase === 'go' ? '🟢 ŞİMDİ BAS!!' : msg}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0;">
            <button id="rf-fatih" style="padding:34px 12px;border-radius:16px;border:2px solid #38bdf8;background:rgba(56,189,248,0.16);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">💙 FATİH BAS<br><small style="opacity:0.8;">(Klavye: A)</small></button>
            <button id="rf-doga" style="padding:34px 12px;border-radius:16px;border:2px solid #f43f5e;background:rgba(244,63,94,0.16);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">💖 DOĞA BAS<br><small style="opacity:0.8;">(Klavye: L)</small></button>
          </div>
          ${phase !== 'wait' && phase !== 'go' ? `
            <button class="btn btn-primary" id="rf-start">${matchOver ? '🔄 Yeni Maç Başlat' : '▶️ Turu Başlat!'}</button>
          ` : ''}
        </div>
      `;
      document.getElementById('rf-fatih').onpointerdown = () => triggerPress('fatih');
      document.getElementById('rf-doga').onpointerdown = () => triggerPress('doga');
      const stBtn = document.getElementById('rf-start');
      if (stBtn) {
        stBtn.onclick = () => {
          if (matchOver) { fPts = 0; dPts = 0; }
          phase = 'wait'; beep(440, 0.06); render();
          waitTimeout = setTimeout(() => {
            phase = 'go'; goTime = performance.now(); beep(880, 0.12, 'triangle', 0.12); render();
          }, 1400 + Math.random() * 2800);
        };
      }
    }
    render();
  }

  // --- 0B) 🎯 KELİME ZİNCİRİ (8 SN SON HARF YARIŞI) ---
  function renderWordChain() {
    const STARTERS = ['İSTANBUL', 'KAHVE', 'YILBAŞI', 'GALATA', 'VAPUR', 'PİYANO', 'KARAVAN', 'KRUVASAN'];
    let used = [STARTERS[Math.floor(Math.random() * STARTERS.length)]];
    let turn = 'fatih', timeLeft = 8.0, timerId = null, running = false, statusMsg = '';

    function stopT() { if (timerId) { clearInterval(timerId); timerId = null; } running = false; }
    registerCleanup(stopT);

    function startTurnTimer() {
      stopT(); timeLeft = 8.0; running = true;
      timerId = setInterval(() => {
        timeLeft = Math.max(0, timeLeft - 0.1);
        const bar = document.getElementById('wc-bar');
        const num = document.getElementById('wc-num');
        if (bar) { bar.style.width = `${(timeLeft / 8.0) * 100}%`; bar.style.background = timeLeft < 2.5 ? '#f43f5e' : '#4ade80'; }
        if (num) num.textContent = `${timeLeft.toFixed(1)} sn`;
        if (timeLeft <= 0) {
          stopT();
          const winner = turn === 'fatih' ? 'doga' : 'fatih';
          addArenaWin(winner); addComplete();
          beep(170, 0.35, 'sawtooth', 0.12);
          statusMsg = `⏰ SÜRE BİTTİ! ${turn === 'fatih' ? 'Fatih' : 'Doğa'} elendi — Kazanan: ${winner === 'fatih' ? '💙 FATİH' : '💖 DOĞA'}! (Zincir: ${used.length} kelime)`;
          render();
        }
      }, 100);
    }

    function submitWord() {
      const inp = document.getElementById('wc-inp');
      if (!inp) return;
      const w = inp.value.trim().toLocaleUpperCase('tr-TR');
      if (w.length < 2) { statusMsg = 'En az 2 harfli bir kelime yaz!'; render(); return; }
      const lastWord = used[used.length - 1];
      const needChar = lastWord[lastWord.length - 1];
      if (w[0] !== needChar) { beep(240, 0.1); statusMsg = `❌ "${needChar}" harfiyle başlamalı!`; render(); return; }
      if (used.includes(w)) { beep(240, 0.1); statusMsg = `❌ "${w}" daha önce kullanıldı!`; render(); return; }
      used.push(w);
      turn = turn === 'fatih' ? 'doga' : 'fatih';
      statusMsg = '';
      beep(680, 0.08, 'triangle');
      startTurnTimer();
      render();
      const nextInp = document.getElementById('wc-inp');
      if (nextInp) nextInp.focus();
    }

    function render() {
      const lastWord = used[used.length - 1];
      const needChar = lastWord[lastWord.length - 1];
      const gameOver = statusMsg.startsWith('⏰');
      view.innerHTML = `
        <div class="stage-box" style="text-align:center;">
          <div class="stage-head">
            <h2>🎯 Kelime Zinciri (8 Sn Son Harf)</h2>
            <span class="pill">🔗 Zincir: ${used.length} Kelime</span>
          </div>
          <div style="font-size:14px;color:var(--gold);font-weight:800;margin-bottom:6px;">
            Sıra: ${turn === 'fatih' ? '💙 Fatih' : '💖 Doğa'} — <span style="font-size:18px;color:#4ade80;">“${needChar}”</span> harfiyle yeni kelime yaz!
          </div>
          <div style="font-size:30px;font-weight:900;letter-spacing:2px;margin:8px 0;">
            ${lastWord.slice(0, -1)}<span style="color:#4ade80;text-decoration:underline;">${needChar}</span>
          </div>
          <div style="max-width:440px;margin:10px auto;">
            <div style="height:14px;border-radius:10px;background:rgba(255,255,255,0.1);overflow:hidden;">
              <div id="wc-bar" style="height:100%;width:${(timeLeft / 8.0) * 100}%;background:${timeLeft < 2.5 ? '#f43f5e' : '#4ade80'};"></div>
            </div>
            <div id="wc-num" style="font-size:20px;font-weight:900;margin-top:4px;">${timeLeft.toFixed(1)} sn</div>
          </div>
          ${statusMsg ? `<p style="color:${gameOver ? '#ffd166' : '#fda4af'};font-weight:800;margin:8px 0;">${statusMsg}</p>` : ''}
          ${!gameOver ? `
            <div style="display:flex;gap:8px;justify-content:center;max-width:440px;margin:12px auto;">
              <input id="wc-inp" type="text" placeholder="${needChar} ile başlayan kelime..." autocomplete="off" style="flex:1;padding:12px;border-radius:12px;border:1px solid var(--border);background:rgba(0,0,0,0.35);color:#fff;font-size:16px;font-weight:700;" />
              <button class="btn btn-primary" id="wc-go">Gönder</button>
            </div>
          ` : `<button class="btn btn-primary" id="wc-restart" style="margin-top:10px;">🔄 Yeni Zincir Başlat</button>`}
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:14px;">
            ${used.slice(-10).map(u => `<span class="pill" style="font-size:12px;">${u}</span>`).join('')}
          </div>
        </div>
      `;
      if (!gameOver) {
        document.getElementById('wc-go').onclick = submitWord;
        const inp = document.getElementById('wc-inp');
        inp.onkeydown = (e) => { if (e.key === 'Enter') submitWord(); };
        if (!running && used.length === 1) startTurnTimer();
      } else {
        document.getElementById('wc-restart').onclick = () => {
          used = [STARTERS[Math.floor(Math.random() * STARTERS.length)]];
          turn = 'fatih'; statusMsg = ''; startTurnTimer(); render();
        };
      }
    }
    render();
  }

  // --- 0C) 🧠 HIZLI ÇİFT TRİVİA (15 SN & 50:50 JOKERLİ) ---
  function renderTrivia() {
    const qs = [...D.TRIVIA_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10);
    let idx = 0, turn = 'fatih', fPts = 0, dPts = 0, timeLeft = 15, timerId = null, answered = false, pickedIdx = -1, eliminated = [];

    function stopT() { if (timerId) { clearInterval(timerId); timerId = null; } }
    registerCleanup(stopT);

    function startQ() {
      stopT(); timeLeft = 15; answered = false; pickedIdx = -1; eliminated = [];
      timerId = setInterval(() => {
        timeLeft--;
        const el = document.getElementById('tr-time');
        if (el) el.textContent = `⏱️ ${timeLeft} sn`;
        if (timeLeft <= 0) { stopT(); answered = true; beep(200, 0.25, 'sawtooth'); render(); }
      }, 1000);
      render();
    }

    function render() {
      if (idx >= qs.length) {
        stopT();
        const winner = fPts > dPts ? 'fatih' : (dPts > fPts ? 'doga' : null);
        if (winner) addArenaWin(winner);
        addComplete(); fanfare();
        view.innerHTML = `
          <div class="stage-box" style="text-align:center;">
            <h2>🧠 Hızlı Çift Trivia Bitti!</h2>
            <p style="font-size:20px;font-weight:900;color:var(--gold);margin:12px 0;">💙 Fatih: ${fPts} — ${dPts} :Doğa 💖</p>
            <p style="color:var(--muted);margin-bottom:16px;">${winner ? `🏆 Kazanan: ${winner === 'fatih' ? '💙 Fatih' : '💖 Doğa'}!` : '🤝 Berabere — İkiniz de dahisiniz!'}</p>
            <button class="btn btn-primary" id="tr-again">🔄 Yeni 10 Soru</button>
          </div>
        `;
        document.getElementById('tr-again').onclick = () => renderTrivia();
        return;
      }
      const q = qs[idx];
      view.innerHTML = `
        <div class="stage-box">
          <div class="stage-head">
            <h2>🧠 Hızlı Çift Trivia (${idx + 1}/${qs.length})</h2>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="pill" id="tr-time">⏱️ ${timeLeft} sn</span>
              <span class="pill">💙 ${fPts} — ${dPts} 💖</span>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <span class="pill">${q.cat} • Sıra: ${turn === 'fatih' ? '💙 Fatih' : '💖 Doğa'}</span>
            ${!answered && !eliminated.length ? `<button class="btn btn-sm btn-gold" id="tr-50">🃏 50:50 Joker</button>` : ''}
          </div>
          <div style="font-size:19px;font-weight:800;padding:18px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid var(--border);margin-bottom:14px;">${q.q}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
            ${q.opts.map((o, i) => {
              const hidden = eliminated.includes(i);
              let bg = 'rgba(255,255,255,0.06)';
              if (answered && i === q.ans) bg = 'rgba(74,222,128,0.28)';
              else if (answered && i === pickedIdx) bg = 'rgba(244,63,94,0.28)';
              return `<button data-to="${i}" ${answered || hidden ? 'disabled' : ''} style="padding:14px;border-radius:12px;border:1px solid var(--border);background:${bg};color:#fff;font-weight:700;text-align:left;cursor:pointer;opacity:${hidden ? 0.2 : 1};">${['A', 'B', 'C', 'D'][i]}) ${o}</button>`;
            }).join('')}
          </div>
          ${answered ? `<div style="text-align:center;margin-top:16px;"><button class="btn btn-primary" id="tr-next">➡️ Sıradaki Soru</button></div>` : ''}
        </div>
      `;
      const btn50 = document.getElementById('tr-50');
      if (btn50) {
        btn50.onclick = () => {
          const wrongs = [0, 1, 2, 3].filter(i => i !== q.ans).sort(() => Math.random() - 0.5).slice(0, 2);
          eliminated = wrongs; beep(600, 0.07); render();
        };
      }
      view.querySelectorAll('[data-to]').forEach(b => {
        b.onclick = () => {
          if (answered) return;
          stopT(); answered = true; pickedIdx = Number(b.dataset.to);
          if (pickedIdx === q.ans) {
            if (turn === 'fatih') fPts++; else dPts++;
            fanfare();
          } else { beep(220, 0.16); }
          render();
        };
      });
      const nxt = document.getElementById('tr-next');
      if (nxt) nxt.onclick = () => { idx++; turn = turn === 'fatih' ? 'doga' : 'fatih'; startQ(); };
    }
    startQ();
  }

  // --- 1) 📡 ZİHİN DALGASI (WAVELENGTH TELEPATİ SPEKTRUMU) ---
  function renderWavelength() {
    let idx = Math.floor(Math.random() * D.WAVELENGTH_SPECTRUMS.length);
    let target = 15 + Math.floor(Math.random() * 70);
    let phase = 'clue';
    let clue = '';
    let guess = 50;
    let totalPts = 0, rounds = 0;

    function nextRound() {
      idx = (idx + 1 + Math.floor(Math.random() * 3)) % D.WAVELENGTH_SPECTRUMS.length;
      target = 12 + Math.floor(Math.random() * 76);
      phase = 'clue'; clue = ''; guess = 50;
      render();
    }

    function buildRadarSvg(showTarget, needleVal) {
      const cx = 160, cy = 152, r = 128;
      const toXY = (pct, rad) => {
        const a = Math.PI - (pct / 100) * Math.PI;
        return [cx + Math.cos(a) * rad, cy - Math.sin(a) * rad];
      };
      const wedge = (p1, p2, col) => {
        const a1 = Math.max(0, Math.min(100, p1)), a2 = Math.max(0, Math.min(100, p2));
        const [x1, y1] = toXY(a1, r), [x2, y2] = toXY(a2, r);
        return `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${col}" />`;
      };
      const [nx, ny] = toXY(needleVal, r - 6);
      return `
        <svg viewBox="0 0 320 172" style="width:100%;max-width:340px;display:block;margin:8px auto;">
          <defs>
            <linearGradient id="wlGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0284c7" />
              <stop offset="50%" stop-color="#7c3aed" />
              <stop offset="100%" stop-color="#e11d48" />
            </linearGradient>
          </defs>
          <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="url(#wlGrad)" opacity="0.32" stroke="rgba(255,255,255,0.25)" stroke-width="2" />
          ${showTarget ? wedge(target - 22, target + 22, 'rgba(251,146,60,0.35)') : ''}
          ${showTarget ? wedge(target - 14, target + 14, 'rgba(250,204,21,0.55)') : ''}
          ${showTarget ? wedge(target - 6, target + 6, 'rgba(74,222,128,0.92)') : ''}
          <line id="wl-needle" x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#fff" stroke-width="4.5" stroke-linecap="round" />
          <circle cx="${cx}" cy="${cy}" r="9" fill="#ffd166" stroke="#fff" stroke-width="2.5" />
        </svg>
      `;
    }

    function render() {
      const [leftLbl, rightLbl] = D.WAVELENGTH_SPECTRUMS[idx];
      const diff = Math.abs(guess - target);
      const pts = diff <= 6 ? 4 : (diff <= 14 ? 3 : (diff <= 22 ? 2 : 0));

      view.innerHTML = `
        <div class="stage-box">
          <div class="stage-head">
            <div>
              <h2>📡 Zihin Dalgası (180° Radar Kadranı)</h2>
              <small style="color:var(--muted);">İpucu veren gizli yeşil bölgeye göre ipucu yazar, eşi radar ibresini tam üstüne getirir!</small>
            </div>
            <span class="pill">🎯 Toplam: ${totalPts} Puan (${rounds} Tur)</span>
          </div>

          <div style="display:flex;justify-content:space-between;gap:12px;margin:12px 0;padding:12px 16px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid var(--border);font-weight:800;">
            <span style="color:#7dd3fc;">⬅️ ${leftLbl}</span>
            <span style="color:#fda4af;text-align:right;">${rightLbl} ➡️</span>
          </div>

          ${phase === 'clue' ? `
            <div style="margin:14px 0;text-align:center;">
              <div style="font-size:13px;color:var(--gold);font-weight:700;">🔒 Sadece İpucu Veren Baksın — Gizli Hedef: <b>${target} / 100</b></div>
              ${buildRadarSvg(true, target)}
              <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;">
                <input id="wl-clue" type="text" placeholder="Örn: Orta şekerli Türk kahvesi, 2. buluşma..." style="flex:1;min-width:200px;padding:11px 14px;border-radius:12px;border:1px solid var(--border);background:rgba(0,0,0,0.3);color:#fff;font-size:14px;" />
                <button class="btn btn-primary" id="wl-lock">🔒 İpucunu Kilitle &amp; Eşine Ver</button>
                <button class="btn" id="wl-skip">🔄 Yeni Eksen</button>
              </div>
            </div>
          ` : phase === 'guess' ? `
            <div style="text-align:center;margin:14px 0;">
              <div style="font-size:13px;color:var(--muted);">İpucu Verenin Kelimesi:</div>
              <div style="font-size:24px;font-weight:900;color:var(--gold);margin:4px 0 6px;">“${clue}”</div>
              ${buildRadarSvg(false, guess)}
              <input id="wl-slider" type="range" min="0" max="100" value="${guess}" style="width:100%;max-width:360px;accent-color:#f43f5e;cursor:pointer;" />
              <div style="font-size:14px;font-weight:800;margin:6px 0 14px;">İbre Açısı: <span id="wl-val" style="color:var(--gold);">${guess}</span> / 100</div>
              <button class="btn btn-primary" id="wl-reveal">✨ İbreyi Kilitle &amp; Sonucu Gör!</button>
            </div>
          ` : `
            <div style="margin:14px 0;text-align:center;">
              <div style="font-size:20px;font-weight:900;color:${pts >= 3 ? '#4ade80' : (pts === 2 ? '#ffd166' : '#fda4af')};margin-bottom:6px;">
                ${pts === 4 ? '🎯 TAM İSABET! (+4 Puan — Saf Telepati!)' : pts === 3 ? '🔥 ÇOK YAKIN! (+3 Puan)' : pts === 2 ? '👏 İYİ DENEME! (+2 Puan)' : '😅 Iskaladınız! (0 Puan — Ama iyi sohbet çıkar!)'}
              </div>
              ${buildRadarSvg(true, guess)}
              <p style="color:var(--muted);font-size:13px;">İpucu: <b>“${clue}”</b> • Hedef: <b>${target}</b> • Tahmin: <b>${guess}</b> (Fark: ${diff})</p>
              <button class="btn btn-primary" id="wl-next" style="margin-top:12px;">➡️ Sıradaki Tur (Rol Değişin!)</button>
            </div>
          `}
        </div>
      `;

      if (phase === 'clue') {
        const inp = document.getElementById('wl-clue');
        const lock = () => {
          const val = inp.value.trim();
          if (!val) { alert('Önce kısa bir ipucu yaz!'); return; }
          clue = val; phase = 'guess'; beep(620, 0.08); render();
        };
        document.getElementById('wl-lock').onclick = lock;
        inp.onkeydown = (e) => { if (e.key === 'Enter') lock(); };
        document.getElementById('wl-skip').onclick = () => { beep(440, 0.05); nextRound(); };
      } else if (phase === 'guess') {
        const sl = document.getElementById('wl-slider');
        const valEl = document.getElementById('wl-val');
        const needle = document.getElementById('wl-needle');
        sl.oninput = () => {
          guess = Number(sl.value);
          valEl.textContent = guess;
          if (needle) {
            const a = Math.PI - (guess / 100) * Math.PI;
            needle.setAttribute('x2', (160 + Math.cos(a) * 122).toFixed(1));
            needle.setAttribute('y2', (152 - Math.sin(a) * 122).toFixed(1));
          }
        };
        document.getElementById('wl-reveal').onclick = () => {
          const d = Math.abs(guess - target);
          const p = d <= 6 ? 4 : (d <= 14 ? 3 : (d <= 22 ? 2 : 0));
          totalPts += p; rounds++;
          if (p >= 3) fanfare(); else beep(380, 0.12);
          if (rounds === 3) addComplete();
          phase = 'result'; render();
        };
      } else {
        document.getElementById('wl-next').onclick = () => nextRound();
      }
    }
    render();
  }

  // --- 2) 🎬 EMOJİ SİNEMA & ŞARKI TAHMİNİ ---
  function renderEmojiGame() {
    const list = [...D.EMOJI_PUZZLES].sort(() => Math.random() - 0.5);
    let idx = 0, showHint = false, revealed = false, fatihPts = 0, dogaPts = 0;

    function render() {
      const item = list[idx % list.length];
      view.innerHTML = `
        <div class="stage-box" style="text-align:center;">
          <div class="stage-head">
            <h2>🎬 Emoji Sinema &amp; Şarkı Tahmini</h2>
            <span class="pill">💙 Fatih: ${fatihPts} • 💖 Doğa: ${dogaPts}</span>
          </div>
          <span class="pill" style="margin-bottom:10px;display:inline-block;">${item.cat} • Soru ${(idx % list.length) + 1} / ${list.length}</span>
          <div style="font-size:44px;letter-spacing:8px;padding:24px 14px;margin:12px auto;max-width:520px;border-radius:18px;background:rgba(255,255,255,0.06);border:1px solid var(--border);">${item.e}</div>
          ${showHint ? `<p style="color:var(--gold);font-size:14px;margin:8px 0;">💡 İpucu: ${item.hint}</p>` : ''}
          ${revealed ? `
            <div style="margin:14px 0;padding:14px;border-radius:14px;background:rgba(74,222,128,0.14);border:1px solid rgba(74,222,128,0.35);">
              <div style="font-size:20px;font-weight:900;color:#4ade80;">✅ ${item.ans}</div>
              <div style="display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;">
                <button class="btn btn-primary" id="em-f">💙 Fatih Bildi (+1)</button>
                <button class="btn btn-gold" id="em-d">💖 Doğa Bildi (+1)</button>
                <button class="btn" id="em-n">➡️ Kimse Bilemedi</button>
              </div>
            </div>
          ` : `
            <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap;">
              <button class="btn" id="em-hint">💡 İpucu Göster</button>
              <button class="btn btn-primary" id="em-rev">👀 Cevabı Aç</button>
            </div>
          `}
        </div>
      `;
      const goNext = () => { idx++; showHint = false; revealed = false; if (idx === 5) addComplete(); render(); };
      if (!revealed) {
        document.getElementById('em-hint').onclick = () => { showHint = true; beep(520, 0.06); render(); };
        document.getElementById('em-rev').onclick = () => { revealed = true; beep(680, 0.08); render(); };
      } else {
        document.getElementById('em-f').onclick = () => { fatihPts++; fanfare(); goNext(); };
        document.getElementById('em-d').onclick = () => { dogaPts++; fanfare(); goNext(); };
        document.getElementById('em-n').onclick = () => { beep(340, 0.08); goNext(); };
      }
    }
    render();
  }

  // --- 3) ⏱️ 5 SANİYE KURALI (ÇİFT VERSİYONU) ---
  function renderFiveSec() {
    const deck = [...D.FIVE_SEC_PROMPTS].sort(() => Math.random() - 0.5);
    let idx = 0, turn = 'fatih', fScore = 0, dScore = 0, timerId = null, timeLeft = 5.0, running = false;

    function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } running = false; }

    function render() {
      const q = deck[idx % deck.length];
      const who = turn === 'fatih' ? '💙 Fatih' : '💖 Doğa';
      const pct = Math.max(0, Math.min(100, (timeLeft / 5.0) * 100));
      view.innerHTML = `
        <div class="stage-box" style="text-align:center;">
          <div class="stage-head">
            <h2>⏱️ 5 Saniye Kuralı</h2>
            <span class="pill">💙 Fatih: ${fScore} • 💖 Doğa: ${dScore}</span>
          </div>
          <div style="font-size:13px;color:var(--gold);font-weight:800;margin-bottom:8px;">Sıra: ${who} — 5 saniyede 3 şey say!</div>
          <div style="font-size:21px;font-weight:800;padding:22px 16px;margin:10px auto;max-width:560px;border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid var(--border);">“${q}”</div>
          <div style="max-width:420px;margin:14px auto;">
            <div style="height:16px;border-radius:10px;background:rgba(255,255,255,0.1);overflow:hidden;">
              <div id="fs-bar" style="height:100%;width:${pct}%;background:${timeLeft < 1.8 ? '#f43f5e' : '#4ade80'};transition:width 0.08s linear;"></div>
            </div>
            <div id="fs-num" style="font-size:28px;font-weight:900;margin-top:6px;color:${timeLeft < 1.8 ? '#fda4af' : '#fff'};">${timeLeft.toFixed(1)} sn</div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
            ${!running ? `<button class="btn btn-primary" id="fs-start">▶️ 5 Saniyeyi Başlat!</button>` : `<button class="btn" id="fs-stop">⏹️ Durdur</button>`}
            <button class="btn btn-gold" id="fs-win">✅ 3'ünü de Saydı (+1)</button>
            <button class="btn" id="fs-fail">❌ Süre Bitti / Pas</button>
          </div>
        </div>
      `;
      const next = (won) => {
        stopTimer();
        if (won) { if (turn === 'fatih') fScore++; else dScore++; fanfare(); } else beep(240, 0.14);
        turn = turn === 'fatih' ? 'doga' : 'fatih';
        idx++; timeLeft = 5.0;
        if (idx === 6) addComplete();
        render();
      };
      if (!running) {
        document.getElementById('fs-start').onclick = () => {
          stopTimer(); timeLeft = 5.0; running = true; beep(660, 0.07);
          render();
          timerId = setInterval(() => {
            timeLeft = Math.max(0, timeLeft - 0.1);
            const bar = document.getElementById('fs-bar');
            const num = document.getElementById('fs-num');
            if (bar) { bar.style.width = `${(timeLeft / 5.0) * 100}%`; bar.style.background = timeLeft < 1.8 ? '#f43f5e' : '#4ade80'; }
            if (num) num.textContent = `${timeLeft.toFixed(1)} sn`;
            if (timeLeft <= 0) { stopTimer(); beep(180, 0.35, 'sawtooth', 0.12); render(); }
          }, 100);
          registerCleanup(stopTimer);
        };
      } else {
        document.getElementById('fs-stop').onclick = () => { stopTimer(); render(); };
      }
      document.getElementById('fs-win').onclick = () => next(true);
      document.getElementById('fs-fail').onclick = () => next(false);
    }
    registerCleanup(stopTimer);
    render();
  }

  // --- 4) 🔐 ŞİFRE ÇÖZ: ORTAK KELİME (CO-OP KELİME ÇAĞRIŞIMI) ---
  function renderCodename() {
    const words = [...D.CODENAME_WORDS].sort(() => Math.random() - 0.5);
    let idx = 0, phase = 'clue', clues = [], tries = 3, streak = 0, feedback = '';

    function nextWord() {
      idx++; phase = 'clue'; clues = []; tries = 3; feedback = '';
      render();
    }

    function render() {
      const target = words[idx % words.length];
      view.innerHTML = `
        <div class="stage-box" style="text-align:center;">
          <div class="stage-head">
            <h2>🔐 Şifre Çöz: Ortak Kelime</h2>
            <span class="pill">🔥 Seri: ${streak}</span>
          </div>
          <span class="pill" style="margin-bottom:10px;display:inline-block;">Kategori: ${target.cat}</span>
          ${phase === 'clue' ? `
            <p style="color:var(--muted);font-size:13px;">🔒 Sadece İpucu Veren baksın! Aşağıdaki gizli kelimeyi (kendisini kullanmadan) 3 tek-kelimelik çağrışımla anlat:</p>
            <div style="font-size:30px;font-weight:900;color:var(--gold);letter-spacing:3px;padding:16px;margin:10px auto;max-width:340px;border-radius:14px;background:rgba(255,209,102,0.12);border:1px solid rgba(255,209,102,0.4);">${target.w}</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;max-width:500px;margin:14px auto;">
              <input id="cn-1" type="text" placeholder="1. İpucu kelimesi" style="padding:10px;border-radius:10px;border:1px solid var(--border);background:rgba(0,0,0,0.3);color:#fff;" />
              <input id="cn-2" type="text" placeholder="2. İpucu kelimesi" style="padding:10px;border-radius:10px;border:1px solid var(--border);background:rgba(0,0,0,0.3);color:#fff;" />
              <input id="cn-3" type="text" placeholder="3. İpucu kelimesi" style="padding:10px;border-radius:10px;border:1px solid var(--border);background:rgba(0,0,0,0.3);color:#fff;" />
            </div>
            <button class="btn btn-primary" id="cn-lock">🔒 Şifreyi Kilitle &amp; Eşine Ver</button>
          ` : phase === 'guess' ? `
            <p style="color:var(--muted);font-size:13px;">Eşinin bıraktığı 3 çağrışım kelimesine bak ve gizli şifreyi çöz! (Kalan hak: <b>${tries}</b>)</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:16px 0;">
              ${clues.map((c, i) => `<span style="padding:10px 18px;border-radius:999px;background:rgba(232,72,101,0.2);border:1px solid rgba(232,72,101,0.45);font-weight:800;font-size:15px;">${i + 1}. ${c}</span>`).join('')}
            </div>
            ${feedback ? `<p style="color:#fda4af;font-weight:700;">${feedback}</p>` : ''}
            <div style="display:flex;gap:8px;justify-content:center;max-width:420px;margin:12px auto;">
              <input id="cn-ans" type="text" placeholder="Tahminin..." style="flex:1;padding:11px;border-radius:10px;border:1px solid var(--border);background:rgba(0,0,0,0.3);color:#fff;" />
              <button class="btn btn-primary" id="cn-try">🔍 Dene</button>
            </div>
            <button class="btn btn-sm" id="cn-giveup" style="margin-top:8px;">🏳️ Pes Et &amp; Cevabı Gör</button>
          ` : `
            <div style="font-size:22px;font-weight:900;color:${tries > 0 ? '#4ade80' : '#fda4af'};margin:14px 0;">
              ${tries > 0 ? `🎉 ŞİFRE ÇÖZÜLDÜ: ${target.w}!` : `🔒 Şifre: ${target.w}`}
            </div>
            <button class="btn btn-primary" id="cn-next">➡️ Yeni Gizli Kelime</button>
          `}
        </div>
      `;
      if (phase === 'clue') {
        document.getElementById('cn-lock').onclick = () => {
          const c1 = document.getElementById('cn-1').value.trim();
          const c2 = document.getElementById('cn-2').value.trim();
          const c3 = document.getElementById('cn-3').value.trim();
          clues = [c1, c2, c3].filter(Boolean);
          if (!clues.length) { alert('En az 1 ipucu kelimesi yaz!'); return; }
          phase = 'guess'; beep(600, 0.08); render();
        };
      } else if (phase === 'guess') {
        document.getElementById('cn-try').onclick = () => {
          const g = document.getElementById('cn-ans').value.trim().toLocaleUpperCase('tr-TR');
          if (!g) return;
          if (g === target.w.toLocaleUpperCase('tr-TR')) {
            streak++; fanfare(); if (streak === 3) addComplete(); phase = 'result'; render();
          } else {
            tries--; beep(260, 0.1);
            if (tries <= 0) { streak = 0; phase = 'result'; } else feedback = `❌ "${g}" değil, tekrar dene!`;
            render();
          }
        };
        document.getElementById('cn-giveup').onclick = () => { tries = 0; streak = 0; phase = 'result'; render(); };
      } else {
        document.getElementById('cn-next').onclick = () => nextWord();
      }
    }
    render();
  }

  // --- 5) 2 OYUNCULU "BENİ NE KADAR TANIYORSUN?" DÜELLOSU ---
  function renderDuelSetup() {
    view.innerHTML = `
      <div class="stage-box" style="text-align:center;">
        <h2 style="margin-bottom:8px;">💘 Beni Ne Kadar Tanıyorsun? (2P Düello)</h2>
        <p style="color:var(--muted);max-width:580px;margin:0 auto 20px;">6 soruluk gizli düello! Önce sorulan kişi kendi gerçek cevaplarını gizlice işaretler, sonra eşi tahmin eder. Yüksek skor yapan <b>Ödül Çarkı</b> hakkı kazanır!</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" id="duel-fd">💙 Fatih Cevaplasın → 💖 Doğa Tahmin Etsin</button>
          <button class="btn btn-gold" id="duel-df">💖 Doğa Cevaplasın → 💙 Fatih Tahmin Etsin</button>
        </div>
      </div>
    `;
    document.getElementById('duel-fd').onclick = () => startDuel('Fatih', 'Doğa');
    document.getElementById('duel-df').onclick = () => startDuel('Doğa', 'Fatih');
  }

  function startDuel(asker, guesser) {
    const qs = [...D.DUEL_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 6);
    const realAns = [], guessAns = [];
    let phase = 1, idx = 0;

    function render() {
      if (idx >= qs.length) {
        if (phase === 1) {
          phase = 2; idx = 0;
          view.innerHTML = `
            <div class="stage-box" style="text-align:center;padding:38px 20px;">
              <div style="font-size:48px;margin-bottom:10px;">🤫</div>
              <h2>Telefonu ${guesser}'ya Ver!</h2>
              <p style="color:var(--muted);margin:10px 0 22px;">${asker} kendi gerçek cevaplarını gizlice kaydetti. Bakalım ${guesser} kaç tanesini doğru tahmin edecek?</p>
              <button class="btn btn-primary" id="duel-p2">🎯 Tahminlere Başla ${guesser}!</button>
            </div>
          `;
          document.getElementById('duel-p2').onclick = render;
          return;
        }
        fanfare(); addComplete();
        let score = 0;
        qs.forEach((_, i) => { if (realAns[i] === guessAns[i]) score++; });
        const pct = Math.round((score / qs.length) * 100);
        const prize = D.DUEL_PRIZES[Math.floor(Math.random() * D.DUEL_PRIZES.length)];
        view.innerHTML = `
          <div class="stage-box" style="text-align:center;">
            <div class="pill" style="margin-bottom:8px;">💘 DÜELLO SONUCU</div>
            <h2 style="font-size:32px;color:var(--gold);">${score} / ${qs.length} Doğru (%${pct})</h2>
            <p style="color:#e2e8f0;margin:8px 0 14px;">${pct >= 67 ? `${guesser}, ${asker}'ı avucunun içi gibi tanıyor! 💖` : `Biraz sürprizler çıktı ama olsun, daha çok sohbet bahanesi 😂`}</p>
            <div class="blind-now" style="margin-bottom:16px;">
              <span>🎁 KAZANAN ÖDÜLÜ (${pct >= 50 ? guesser : asker} kazandı!)</span>
              <strong>${prize}</strong>
            </div>
            <div class="cmp-list">
              ${qs.map((q, i) => `
                <div class="cmp-row ${realAns[i] === guessAns[i] ? 'match' : 'diff'}">
                  <span style="flex:1;"><b>S${i + 1}:</b> ${q.q}</span>
                  <span>${asker}: <b>${q.opts[realAns[i]]}</b> | Tahmin: <b>${q.opts[guessAns[i]]}</b></span>
                </div>
              `).join('')}
            </div>
            <div style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" id="duel-swap">🔄 Rolleri Değiştirip Rövanş Yap</button>
              <button class="btn" id="duel-back">← Geri</button>
            </div>
          </div>
        `;
        document.getElementById('duel-swap').onclick = () => startDuel(guesser, asker);
        document.getElementById('duel-back').onclick = renderDuelSetup;
        return;
      }

      const q = qs[idx];
      view.innerHTML = `
        <div class="stage-box">
          <div class="stage-head">
            <span class="pill">${phase === 1 ? `🤫 ${asker} Kendi Cevabını Seçiyor` : `🎯 ${guesser}, ${asker}'ı Tahmin Ediyor`} • ${idx + 1}/${qs.length}</span>
            <button class="btn btn-sm" id="duel-exit">← Çık</button>
          </div>
          <h2 style="font-size:21px;line-height:1.4;">${q.q}</h2>
          <div class="opt-list">
            ${q.opts.map((o, oi) => `<button class="opt-btn" data-oi="${oi}">${o}</button>`).join('')}
          </div>
        </div>
      `;
      document.getElementById('duel-exit').onclick = renderDuelSetup;
      view.querySelectorAll('[data-oi]').forEach(b => {
        b.onclick = () => {
          beep(640, 0.07, 'triangle');
          if (phase === 1) realAns.push(Number(b.dataset.oi)); else guessAns.push(Number(b.dataset.oi));
          idx++; render();
        };
      });
    }
    render();
  }

  // --- 6) PSİKOLOJİK İLİŞKİ & KİŞİLİK TESTLERİ ---
  function renderTestsMenu() {
    view.innerHTML = `
      <div class="stage-box">
        <div class="stage-head"><h2>❤️ İlişki &amp; Kişilik Testleri</h2></div>
        <p style="color:var(--muted);margin-bottom:16px;">Gerçek çok eksenli analizlerle aşk dilinizi, çift arketipinizi ve İstanbul uyumunuzu keşfedin.</p>
        <div class="pack-grid">
          ${D.TESTS.map(t => `
            <button class="pack-card" data-tid="${t.id}">
              <div style="font-size:32px;">${t.icon}</div>
              <strong>${t.title}</strong>
              <small>${t.desc}</small>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    view.querySelectorAll('[data-tid]').forEach(b => {
      b.onclick = () => startTest(D.TESTS.find(x => x.id === b.dataset.tid));
    });
  }

  function startTest(test) {
    const counts = {};
    Object.keys(test.axes).forEach(k => counts[k] = 0);
    let idx = 0;

    function render() {
      if (idx >= test.questions.length) {
        fanfare(); addComplete();
        const total = test.questions.length;
        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const topKey = sorted[0][0];
        view.innerHTML = `
          <div class="stage-box">
            <div class="champ-box" style="margin-bottom:20px;">
              <div class="pill" style="margin-bottom:8px;">${test.icon} ${test.title.toUpperCase()} SONUCUNUZ</div>
              <h3>${test.axes[topKey]}</h3>
              <p style="color:#e2e8f0;">Baskın profiliniz belirlendi! İşte tüm eksenlerdeki dağılımınız:</p>
            </div>
            ${sorted.map(([k, val]) => {
              const pct = Math.round((val / total) * 100);
              return `
                <div class="bar-row">
                  <div class="br-top"><span>${test.axes[k]}</span><span style="color:var(--gold);">%${pct}</span></div>
                  <div class="bar-track"><i style="width:${Math.max(8, pct)}%"></i></div>
                </div>
              `;
            }).join('')}
            <div style="margin-top:20px;display:flex;gap:10px;justify-content:center;">
              <button class="btn btn-primary" id="tst-again">🔄 Testi Tekrarla</button>
              <button class="btn" id="tst-back">← Tüm Testler</button>
            </div>
          </div>
        `;
        document.getElementById('tst-again').onclick = () => startTest(test);
        document.getElementById('tst-back').onclick = renderTestsMenu;
        return;
      }

      const q = test.questions[idx];
      view.innerHTML = `
        <div class="stage-box">
          <div class="stage-head">
            <span class="pill">${test.icon} ${test.title} • Soru ${idx + 1}/${test.questions.length}</span>
            <button class="btn btn-sm" id="tst-exit">← Testler</button>
          </div>
          <h2 style="font-size:21px;line-height:1.4;">${q.q}</h2>
          <div class="opt-list">
            ${q.opts.map((o, oi) => `<button class="opt-btn" data-ax="${o.a}">${o.t}</button>`).join('')}
          </div>
        </div>
      `;
      document.getElementById('tst-exit').onclick = renderTestsMenu;
      view.querySelectorAll('[data-ax]').forEach(b => {
        b.onclick = () => {
          counts[b.dataset.ax] = (counts[b.dataset.ax] || 0) + 1;
          beep(600, 0.06, 'triangle');
          idx++; render();
        };
      });
    }
    render();
  }

  // --- 7) 48 DERİN & FLÖRTÖZ SOHBET KARTI ---
  let convLevel = 'sweet';
  let convIdx = 0;
  function renderConvCards() {
    const lvls = [
      { id: 'sweet', lbl: '☕ Sıcak & Tatlı' },
      { id: 'fun', lbl: '😂 Eğlenceli & İtiraflar' },
      { id: 'deep', lbl: '🌌 Derin & Gelecek' },
      { id: 'spicy', lbl: '🔥 Gece & Cesur' },
    ];
    const deck = D.CONV_CARDS[convLevel];
    const q = deck[convIdx % deck.length];
    view.innerHTML = `
      <div class="stage-box" style="text-align:center;">
        <h2 style="margin-bottom:12px;">🃏 Derin &amp; Flörtöz Sohbet Kartları</h2>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:16px;">
          ${lvls.map(l => `<button class="btn btn-sm ${convLevel === l.id ? 'btn-primary' : ''}" data-clvl="${l.id}">${l.lbl}</button>`).join('')}
        </div>
        <div class="conv-card" id="conv-next-card">
          <div class="cc-lvl">${lvls.find(x => x.id === convLevel).lbl} • Kart ${(convIdx % deck.length) + 1} / ${deck.length}</div>
          <div class="cc-q">"${q}"</div>
          <small style="color:#cbd5e1;">Yeni kart çekmek için karta tıkla →</small>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-primary" id="btn-next-q">✨ Sonraki Kart</button>
          <button class="btn" id="btn-rand-q">🎲 Karışık Çek</button>
        </div>
      </div>
    `;
    view.querySelectorAll('[data-clvl]').forEach(b => {
      b.onclick = () => { convLevel = b.dataset.clvl; convIdx = 0; beep(520, 0.05); renderConvCards(); };
    });
    const next = () => { convIdx++; beep(680, 0.07, 'triangle'); renderConvCards(); };
    document.getElementById('conv-next-card').onclick = next;
    document.getElementById('btn-next-q').onclick = next;
    document.getElementById('btn-rand-q').onclick = () => { convIdx = Math.floor(Math.random() * deck.length); beep(760, 0.07); renderConvCards(); };
  }

  // --- 8) İSTANBUL DATE PLANLAYICI & KARAR ÇARKI ---
  let wheelPreset = 'dinner';
  function renderPlanner() {
    view.innerHTML = `
      <div class="stage-box" style="margin-bottom:18px;">
        <div class="stage-head"><h2>🌃 İstanbul Date Gecesi Planlayıcı</h2></div>
        <div class="planner-form">
          <select id="pl-mood">
            <option value="romantic">💖 Romantik &amp; Şık</option>
            <option value="fun">🎉 Eğlenceli &amp; Enerjik</option>
            <option value="cozy">☕ Sakin &amp; Huzurlu</option>
          </select>
          <select id="pl-area">
            <option value="beylikduzu">⛵ Beylikdüzü &amp; Marina</option>
            <option value="bakirkoy">🌊 Bakırköy &amp; Florya</option>
            <option value="bogaz">🌉 Boğaz / Karaköy / Bebek</option>
            <option value="home">🏡 Evde Keyif</option>
          </select>
          <button class="btn btn-primary" id="btn-gen-plan">✨ Akşam Planı Oluştur</button>
        </div>
        <div id="plan-out"></div>
      </div>

      <div class="stage-box" style="text-align:center;">
        <h2 style="margin-bottom:10px;">🎡 Kararsız Çiftler İçin Karar Çarkı</h2>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px;">
          <button class="btn btn-sm ${wheelPreset === 'dinner' ? 'btn-primary' : ''}" data-wp="dinner">🍽️ Ne Yesek?</button>
          <button class="btn btn-sm ${wheelPreset === 'activity' ? 'btn-primary' : ''}" data-wp="activity">✨ Ne Yapsak?</button>
          <button class="btn btn-sm ${wheelPreset === 'whoPays' ? 'btn-primary' : ''}" data-wp="whoPays">💳 Kim Ismarlar?</button>
        </div>
        <div style="font-size:22px;margin-bottom:4px;">🔻</div>
        <canvas id="sf-wheel" width="280" height="280" style="max-width:100%;"></canvas>
        <div style="margin-top:12px;">
          <button class="btn btn-gold" id="btn-sf-spin">🎰 Çarkı Çevir!</button>
        </div>
        <div id="sf-wheel-res" style="margin-top:10px;font-size:18px;font-weight:900;color:var(--gold);"></div>
      </div>
    `;

    function genPlan() {
      const m = document.getElementById('pl-mood').value;
      const a = document.getElementById('pl-area').value;
      const steps = D.DATE_PLANS[m][a];
      beep(680, 0.08, 'triangle');
      document.getElementById('plan-out').innerHTML = `
        <div class="plan-result">
          <div class="plan-step"><small>1. Adım • Başlangıç</small><strong>${steps[0]}</strong></div>
          <div class="plan-step"><small>2. Adım • Ana Keyif</small><strong>${steps[1]}</strong></div>
          <div class="plan-step"><small>3. Adım • Final</small><strong>${steps[2]}</strong></div>
        </div>
      `;
    }
    document.getElementById('btn-gen-plan').onclick = genPlan;
    genPlan();

    view.querySelectorAll('[data-wp]').forEach(b => {
      b.onclick = () => { wheelPreset = b.dataset.wp; renderPlanner(); };
    });

    const cv = document.getElementById('sf-wheel'), ctx = cv.getContext('2d');
    const items = D.WHEEL_PRESETS[wheelPreset];
    const cols = ['#f43f5e', '#8b5cf6', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#14b8a6', '#eab308'];
    let angle = 0;
    function draw(a) {
      ctx.clearRect(0, 0, 280, 280);
      const sl = (Math.PI * 2) / items.length;
      items.forEach((lbl, i) => {
        ctx.beginPath(); ctx.moveTo(140, 140); ctx.arc(140, 140, 132, a + i * sl, a + (i + 1) * sl);
        ctx.fillStyle = cols[i % cols.length]; ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.translate(140, 140); ctx.rotate(a + (i + 0.5) * sl);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'right';
        ctx.fillText(lbl, 118, 4); ctx.restore();
      });
    }
    draw(angle);

    document.getElementById('btn-sf-spin').onclick = () => {
      const btn = document.getElementById('btn-sf-spin');
      btn.disabled = true;
      let vel = 0.36 + Math.random() * 0.16;
      function spin() {
        angle += vel; vel *= 0.983; draw(angle);
        if (vel > 0.004) requestAnimationFrame(spin);
        else {
          btn.disabled = false;
          const sl = (Math.PI * 2) / items.length;
          const norm = ((-Math.PI / 2 - angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          const pick = items[Math.floor(norm / sl) % items.length];
          fanfare();
          document.getElementById('sf-wheel-res').textContent = `🎉 Çarkın Kararı: ${pick}!`;
        }
      }
      spin();
    };
  }

  // --- 9) ⚡ KİM DAHA ÇOK...? (CANLI ONLINE 2 CİHAZLI + YAN YANA) ---
  let mlIdx = 0;
  function renderMostLikely() {
    const q = D.MOST_LIKELY[mlIdx % D.MOST_LIKELY.length];
    const online = SYNC.isConnected();
    view.innerHTML = `
      <div class="stage-box" style="text-align:center;">
        <div class="stage-head">
          <span class="pill">⚡ Kim Daha Çok...? • Soru ${(mlIdx % D.MOST_LIKELY.length) + 1} / ${D.MOST_LIKELY.length}</span>
          <span class="pill">${online ? '☁️ Canlı 2 Cihaz Senkronu Aktif' : '📱 Yan Yana Mod (Yukarıdan Odaya Bağlanabilirsin)'}</span>
        </div>
        <h2 style="font-size:24px;line-height:1.38;margin:14px auto;max-width:660px;">"${q}"</h2>
        <div class="ml-arena">
          <button class="ml-btn fatih" id="ml-vote-fatih">💙 FATİH</button>
          <button class="ml-btn doga" id="ml-vote-doga">💖 DOĞA</button>
        </div>
        <div id="ml-live-res" style="margin-top:18px;font-size:15px;font-weight:800;color:var(--gold);"></div>
        <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-primary" id="ml-next">Sonraki Soru →</button>
          <button class="btn" id="ml-rand">🎲 Karışık</button>
        </div>
      </div>
    `;
    const cast = async (pick) => {
      beep(pick === 'fatih' ? 540 : 680, 0.09, 'triangle');
      document.getElementById('ml-vote-fatih').classList.toggle('picked', pick === 'fatih');
      document.getElementById('ml-vote-doga').classList.toggle('picked', pick === 'doga');
      const key = 'q' + (mlIdx % D.MOST_LIKELY.length);
      if (NET && NET.isConnected()) {
        const c = SYNC.getCached();
        if (!c.mostlikely) c.mostlikely = {};
        if (!c.mostlikely[key]) c.mostlikely[key] = {};
        c.mostlikely[key][SYNC.getRole()] = pick;
        NET.send({ t: 'ml', key, role: SYNC.getRole(), pick });
        syncMostLikelyUI();
      }
      if (SYNC.isConnected()) {
        await SYNC.patchSub(`mostlikely/${key}`, { [SYNC.getRole()]: pick });
        syncMostLikelyUI();
      } else if (!(NET && NET.isConnected())) {
        document.getElementById('ml-live-res').textContent = `Seçiminiz: ${pick === 'fatih' ? '💙 Fatih!' : '💖 Doğa!'} — Bakalım itiraz var mı? 😂`;
      }
    };
    document.getElementById('ml-vote-fatih').onclick = () => cast('fatih');
    document.getElementById('ml-vote-doga').onclick = () => cast('doga');
    document.getElementById('ml-next').onclick = () => { mlIdx++; if (NET && NET.isConnected()) NET.send({ t: 'ml_idx', idx: mlIdx }); renderMostLikely(); };
    document.getElementById('ml-rand').onclick = () => { mlIdx = Math.floor(Math.random() * D.MOST_LIKELY.length); if (NET && NET.isConnected()) NET.send({ t: 'ml_idx', idx: mlIdx }); renderMostLikely(); };
    syncMostLikelyUI();
  }

  function syncMostLikelyUI() {
    const resEl = document.getElementById('ml-live-res');
    if (!resEl || !SYNC.isConnected()) return;
    const cached = SYNC.getCached();
    const key = 'q' + (mlIdx % D.MOST_LIKELY.length);
    const votes = cached && cached.mostlikely && cached.mostlikely[key];
    if (!votes) { resEl.textContent = 'İkiniz de kendi cihazınızdan oy verin!'; return; }
    const f = votes.fatih, d = votes.doga;
    if (f && d) {
      const same = f === d;
      resEl.innerHTML = `${same ? '🎉 AYNI KİŞİYİ SEÇTİNİZ!' : '😂 FARKLI OY!'} — Fatih: <b>${f === 'fatih' ? '💙 Fatih' : '💖 Doğa'}</b> | Doğa: <b>${d === 'fatih' ? '💙 Fatih' : '💖 Doğa'}</b>`;
    } else if (f || d) {
      resEl.textContent = `⏳ ${f ? 'Fatih oy verdi, Doğa bekleniyor...' : 'Doğa oy verdi, Fatih bekleniyor...'}`;
    }
  }

  // --- 10) 🎨 ÇİZ & BİL (60 SN CANLI CANVAS + FIREBASE CANLI YANSITMA) ---
  let drawWordIdx = Math.floor(Math.random() * D.DRAW_WORDS.length);
  let drawHideWord = false;
  function renderDrawGame() {
    const item = D.DRAW_WORDS[drawWordIdx % D.DRAW_WORDS.length];
    const online = SYNC.isConnected();
    view.innerHTML = `
      <div class="stage-box" style="text-align:center;">
        <div class="stage-head">
          <h2>🎨 Çiz &amp; Bil Stüdyosu</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" id="dr-new-word">🎲 Yeni Kelime</button>
            <button class="btn btn-sm" id="dr-toggle-word">${drawHideWord ? '👁️ Kelimeyi Göster' : '🙈 Kelimeyi Gizle'}</button>
            ${online ? '<button class="btn btn-sm btn-green" id="dr-push">☁️ Ekrana Yansıt</button>' : ''}
          </div>
        </div>
        <div class="blind-now" style="padding:12px 16px;margin-bottom:12px;">
          <span>${item.cat} Kategorisi ${online ? '• ☁️ Çizimin odaya canlı gider!' : ''}</span>
          <strong>${drawHideWord ? '•••••• (Tahmin Eden Bakmasın!)' : item.w}</strong>
        </div>
        <div class="draw-tools">
          ${['#0f172a', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff'].map((c, i) => `<span class="color-dot ${i === 0 ? 'active' : ''}" data-dcol="${c}" style="background:${c}"></span>`).join('')}
          <button class="btn btn-sm" id="dr-sz-s">İnce</button>
          <button class="btn btn-sm btn-primary" id="dr-sz-m">Orta</button>
          <button class="btn btn-sm" id="dr-sz-l">Kalın</button>
          <button class="btn btn-sm" id="dr-clear">🧹 Temizle</button>
        </div>
        <canvas id="sf-draw-cv" width="640" height="360" class="draw-canvas"></canvas>
        <div id="dr-sync-note" style="margin-top:10px;font-size:12.5px;color:var(--muted);">${online ? 'Çizmeyi bıraktığında tuvalin eşinin ekranına otomatik yansır! Eşinin çizimini görmek için bekleyebilirsin.' : 'Aynı cihazda çizip tahmin edebilir veya yukarıdan Oda Kodu ile bağlanıp iki cihazdan canlı oynayabilirsin.'}</div>
      </div>
    `;
    const cv = document.getElementById('sf-draw-cv'), ctx = cv.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 640, 360);
    let drawing = false, col = '#0f172a', size = 5, lastPt = null;

    function getPt(e) {
      const r = cv.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * 640, y: ((e.clientY - r.top) / r.height) * 360 };
    }
    function start(e) {
      e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch (_) {}
      drawing = true; lastPt = getPt(e);
    }
    function move(e) {
      if (!drawing) return;
      e.preventDefault();
      const pt = getPt(e);
      ctx.strokeStyle = col; ctx.lineWidth = size; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lastPt.x, lastPt.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
      lastPt = pt;
    }
    function end() {
      if (!drawing) return;
      drawing = false;
      if (SYNC.isConnected()) pushCanvas();
    }
    async function pushCanvas() {
      const img = cv.toDataURL('image/jpeg', 0.55);
      const ts = Date.now();
      if (NET && NET.isConnected()) NET.send({ t: 'draw', img, by: SYNC.getRole(), ts });
      await SYNC.putSub('draw', { img, by: SYNC.getRole(), ts });
    }

    cv.addEventListener('pointerdown', start);
    cv.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    registerCleanup(() => {
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
    });

    view.querySelectorAll('[data-dcol]').forEach(el => {
      el.onclick = () => {
        col = el.dataset.dcol;
        view.querySelectorAll('[data-dcol]').forEach(x => x.classList.toggle('active', x === el));
      };
    });
    document.getElementById('dr-sz-s').onclick = () => { size = 2.5; };
    document.getElementById('dr-sz-m').onclick = () => { size = 5.5; };
    document.getElementById('dr-sz-l').onclick = () => { size = 12; };
    document.getElementById('dr-clear').onclick = () => {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 640, 360);
      if (SYNC.isConnected()) pushCanvas();
    };
    document.getElementById('dr-new-word').onclick = () => { drawWordIdx++; drawHideWord = false; beep(660, 0.08); renderDrawGame(); };
    document.getElementById('dr-toggle-word').onclick = () => { drawHideWord = !drawHideWord; renderDrawGame(); };
    if (document.getElementById('dr-push')) document.getElementById('dr-push').onclick = () => { pushCanvas(); beep(740, 0.08); };
    syncDrawUI();
  }

  let lastDrawTs = 0;
  function syncDrawUI() {
    const cv = document.getElementById('sf-draw-cv');
    if (!cv || !SYNC.isConnected()) return;
    const dr = SYNC.getCached() && SYNC.getCached().draw;
    if (dr && dr.img && dr.by !== SYNC.getRole() && dr.ts > lastDrawTs) {
      lastDrawTs = dr.ts;
      const img = new Image();
      img.onload = () => { cv.getContext('2d').drawImage(img, 0, 0, 640, 360); };
      img.src = dr.img;
    }
  }

  // --- 11) 🕵️ 2 DOĞRU 1 YALAN ---
  function renderTruthLie() {
    const idea = D.TRUTH_LIE_IDEAS[Math.floor(Math.random() * D.TRUTH_LIE_IDEAS.length)];
    view.innerHTML = `
      <div class="stage-box" style="max-width:600px;margin:0 auto;">
        <div class="stage-head"><h2>🕵️ 2 Doğru, 1 Yalan</h2></div>
        <p style="color:var(--muted);margin-bottom:14px;">İki tane gerçek, bir tane ustaca yalan cümle yaz. Karıştırıp eşine ver — bakalım yalanı yakalayabilecek mi?<br/><small style="color:var(--gold);">💡 İlham: ${idea}</small></p>
        <input id="tl-t1" class="tl-input" placeholder="✅ 1. Doğru cümlen..." />
        <input id="tl-t2" class="tl-input" placeholder="✅ 2. Doğru cümlen..." />
        <input id="tl-lie" class="tl-input" placeholder="🤥 Yalan cümlen (ustaca gizle!)..." />
        <button class="btn btn-primary" id="tl-start" style="width:100%;margin-top:8px;">🔀 Karıştır &amp; Eşine Sor!</button>
      </div>
    `;
    document.getElementById('tl-start').onclick = () => {
      const t1 = document.getElementById('tl-t1').value.trim();
      const t2 = document.getElementById('tl-t2').value.trim();
      const lie = document.getElementById('tl-lie').value.trim();
      if (!t1 || !t2 || !lie) { alert('Lütfen 3 cümleyi de doldur!'); return; }
      const cards = [
        { txt: t1, isLie: false }, { txt: t2, isLie: false }, { txt: lie, isLie: true }
      ].sort(() => Math.random() - 0.5);
      beep(620, 0.08, 'triangle');
      view.innerHTML = `
        <div class="stage-box" style="max-width:620px;margin:0 auto;text-align:center;">
          <span class="pill" style="margin-bottom:10px;display:inline-block;">🕵️ HANGİSİ YALAN?</span>
          <h2 style="margin-bottom:16px;">Üç cümleden hangisi yalan, tıkla ve yakala!</h2>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${cards.map((c, i) => `<button class="opt-btn" data-tli="${i}" style="text-align:center;font-size:15px;">${i + 1}) ${c.txt}</button>`).join('')}
          </div>
          <div id="tl-res" style="margin-top:16px;font-size:16px;font-weight:900;"></div>
          <button class="btn btn-primary hidden" id="tl-again" style="margin-top:14px;">🔄 Yeni Tur</button>
        </div>
      `;
      view.querySelectorAll('[data-tli]').forEach(b => {
        b.onclick = () => {
          const picked = cards[Number(b.dataset.tli)];
          const res = document.getElementById('tl-res');
          if (picked.isLie) {
            fanfare(); addComplete();
            res.style.color = 'var(--emerald)';
            res.textContent = '🎉 BULDUN! Dedektif gibi yakaladın, yalan buydu!';
          } else {
            beep(240, 0.16, 'sawtooth');
            res.style.color = 'var(--rose)';
            res.textContent = `😂 YANILDIN! Bu doğruydu! Gerçek yalan: "${lie}"`;
          }
          document.getElementById('tl-again').classList.remove('hidden');
        };
      });
      document.getElementById('tl-again').onclick = renderTruthLie;
    };
  }

  // --- 12) 💌 ORTAK AŞK PANOSU (CANLI BULUT SENKRONLU) ---
  function renderLoveWall() {
    view.innerHTML = `
      <div class="stage-box">
        <div class="stage-head">
          <h2>💌 Fatih &amp; Doğa Aşk Panosu</h2>
          <span class="pill">${SYNC.isConnected() ? '☁️ Bulut Senkronu Açık' : '💾 Yerel Kayıt (Bulut için odaya bağlan)'}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <input id="lw-input" class="tl-input" style="flex:1;margin:0;min-width:220px;" placeholder="Eşine tatlı bir not, yeni yıl dileği veya anı bırak..." maxlength="180" />
          <button class="btn btn-primary" id="lw-add">💌 Panoya As</button>
        </div>
        <div id="lw-grid" class="love-grid"></div>
      </div>
    `;
    document.getElementById('lw-add').onclick = async () => {
      const inp = document.getElementById('lw-input');
      const txt = inp.value.trim();
      if (!txt) return;
      inp.value = '';
      const note = {
        id: 'n_' + Date.now(),
        author: SYNC.getRole() === 'fatih' ? '💙 Fatih' : '💖 Doğa',
        text: txt,
        date: new Date().toLocaleDateString('tr-TR')
      };
      const local = lsJson('sf_love_notes', []);
      local.unshift(note);
      lsSet('sf_love_notes', JSON.stringify(local.slice(0, 30)));
      if (NET && NET.isConnected()) NET.send({ t: 'love', note });
      if (SYNC.isConnected()) {
        await SYNC.patchSub('lovewall', { [note.id]: note });
      }
      beep(780, 0.09, 'triangle');
      renderLoveWallNotes();
    };
    renderLoveWallNotes();
  }

  function renderLoveWallNotes() {
    const grid = document.getElementById('lw-grid');
    if (!grid) return;
    let notes = lsJson('sf_love_notes', []);
    if (SYNC.isConnected()) {
      const remoteObj = SYNC.getCached() && SYNC.getCached().lovewall;
      if (remoteObj) {
        notes = Object.values(remoteObj).sort((a, b) => (b.id > a.id ? 1 : -1));
      }
    }
    if (!notes.length) {
      grid.innerHTML = '<p style="color:var(--muted);">Henüz not yok — ilk yeni yıl notunu sen as! 🎄💖</p>';
      return;
    }
    grid.innerHTML = notes.map(n => `
      <div class="love-note">
        <p>"${n.text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))}"</p>
        <small>${n.author} • ${n.date || ''}</small>
      </div>
    `).join('');
  }

  // ============================================================================
  // YENİ CANLI 2P ONLINE OYUNLAR (XOX, TAŞ-KAĞIT-MAKAS, HAFIZA, BOMBA, BU MU O MU)
  // ============================================================================
  function isLive2P() { return !!((NET && NET.isConnected()) || SYNC.isPartnerOnline()); }
  function normXOX(s) {
    const b = Array(9).fill('');
    if (s && s.board) { for (let i = 0; i < 9; i++) b[i] = s.board[i] || ''; }
    return { board: b, turn: (s && s.turn) || 'fatih', winner: (s && s.winner) || null, winLine: (s && Array.isArray(s.winLine)) ? s.winLine : null, fScore: Number(s && s.fScore) || 0, dScore: Number(s && s.dScore) || 0, round: Number(s && s.round) || 1, updatedAt: Number(s && s.updatedAt) || 0 };
  }
  function normRPS(s) {
    return { round: Number(s && s.round) || 1, fPick: (s && s.fPick) || null, dPick: (s && s.dPick) || null, fScore: Number(s && s.fScore) || 0, dScore: Number(s && s.dScore) || 0, lastResult: (s && s.lastResult) || '', matchWinner: (s && s.matchWinner) || null, scoredRound: Number(s && s.scoredRound) || 0, updatedAt: Number(s && s.updatedAt) || 0 };
  }
  function normMem(s) {
    const cards = (s && Array.isArray(s.cards) && s.cards.length === 16) ? s.cards : makeMemDeck();
    return { cards, flipped: (s && Array.isArray(s.flipped)) ? s.flipped : [], matched: (s && Array.isArray(s.matched)) ? s.matched : [], turn: (s && s.turn) || 'fatih', fScore: Number(s && s.fScore) || 0, dScore: Number(s && s.dScore) || 0, winner: (s && s.winner) || null, updatedAt: Number(s && s.updatedAt) || 0 };
  }
  function normBomb(s) {
    const leftMs = Math.max(0, Number(s && s.fuseLeftMs) || 0);
    return { active: !!(s && s.active), holder: (s && s.holder) || 'fatih', cat: (s && s.cat) || BOMB_CATS[0], words: (s && Array.isArray(s.words)) ? s.words : [], fuseLeftMs: leftMs, localFuseEnd: leftMs > 0 ? (Date.now() + leftMs) : 0, fScore: Number(s && s.fScore) || 0, dScore: Number(s && s.dScore) || 0, exploded: (s && s.exploded) || null, updatedAt: Number(s && s.updatedAt) || 0 };
  }

  // --- 16) ❌⭕ CANLI XOX 2P ---
  const XOX_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let xoxState = { board: Array(9).fill(''), turn: 'fatih', winner: null, winLine: null, fScore: 0, dScore: 0, round: 1, updatedAt: 0 };

  function pushXOX() {
    xoxState.updatedAt = Date.now();
    if (NET && NET.isConnected()) NET.send({ t: 'xox', state: xoxState });
    if (SYNC.isConnected()) SYNC.putSub('xox', xoxState);
  }
  function renderXOX() {
    const cached = SYNC.getCached();
    if (cached && cached.xox && (cached.xox.updatedAt || 0) > (xoxState.updatedAt || 0)) xoxState = normXOX(cached.xox);
    drawXOX();
  }
  function drawXOX() {
    const role = SYNC.getRole();
    const live = isLive2P();
    const myTurn = !live || xoxState.turn === role;
    const turnLabel = xoxState.winner
      ? (xoxState.winner === 'draw' ? '🤝 Berabere!' : (xoxState.winner === 'fatih' ? '🏆 💙 Fatih Kazandı!' : '🏆 💖 Doğa Kazandı!'))
      : (xoxState.turn === 'fatih' ? 'Sıra: 💙 Fatih (❌)' : 'Sıra: 💖 Doğa (⭕)');
    view.innerHTML = `
      <div class="game-box" style="max-width:560px;margin:0 auto;text-align:center;">
        <h2 style="margin:0 0 6px;">❌⭕ Canlı XOX 2P</h2>
        <p style="color:var(--muted);margin:0 0 12px;font-size:13px;">${live ? '🟢 İki cihaz canlı bağlı — sıran gelince hamleni yap!' : '📱 Tek cihaz / Çevrimdışı mod — sırayla dokunun veya aynı odaya bağlanın!'}</p>
        <div style="display:flex;justify-content:center;gap:14px;margin-bottom:14px;flex-wrap:wrap;">
          <span class="badge" style="background:rgba(56,189,248,0.18);color:#7dd3fc;">💙 Fatih (❌): <b>${xoxState.fScore}</b></span>
          <span class="badge" style="background:rgba(244,114,182,0.18);color:#f9a8d4;">💖 Doğa (⭕): <b>${xoxState.dScore}</b></span>
          <span class="badge" style="background:rgba(251,191,36,0.18);color:#fde68a;">${turnLabel}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:320px;margin:0 auto 16px;">
          ${xoxState.board.map((cell, i) => {
            const isWin = xoxState.winLine && xoxState.winLine.includes(i);
            const sym = cell === 'fatih' ? '❌' : cell === 'doga' ? '⭕' : '';
            return `<button type="button" data-xox="${i}" style="height:94px;font-size:40px;font-weight:900;border-radius:16px;border:2px solid ${isWin ? '#fbbf24' : 'rgba(255,255,255,0.14)'};background:${isWin ? 'rgba(251,191,36,0.22)' : 'rgba(255,255,255,0.06)'};color:#fff;cursor:${(!cell && !xoxState.winner && myTurn) ? 'pointer' : 'default'};">${sym}</button>`;
          }).join('')}
        </div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="btn-xox-next">🔄 Yeni Tur</button>
          <button type="button" class="btn" id="btn-xox-reset">🧹 Skoru Sıfırla</button>
        </div>
      </div>
    `;
    view.querySelectorAll('[data-xox]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.xox);
        if (xoxState.winner || xoxState.board[idx]) return;
        if (isLive2P() && xoxState.turn !== SYNC.getRole()) { beep(220, 0.08, 'sawtooth'); return; }
        xoxState.board[idx] = xoxState.turn;
        beep(xoxState.turn === 'fatih' ? 540 : 660, 0.06);
        let won = null;
        for (const line of XOX_LINES) {
          const [a, b, c] = line;
          if (xoxState.board[a] && xoxState.board[a] === xoxState.board[b] && xoxState.board[a] === xoxState.board[c]) {
            won = xoxState.board[a];
            xoxState.winLine = line;
            break;
          }
        }
        if (won) {
          xoxState.winner = won;
          if (won === 'fatih') xoxState.fScore++; else xoxState.dScore++;
          awardPoint(won);
          beep(880, 0.14, 'triangle');
        } else if (xoxState.board.every(Boolean)) {
          xoxState.winner = 'draw';
          beep(420, 0.1);
        } else {
          xoxState.turn = xoxState.turn === 'fatih' ? 'doga' : 'fatih';
        }
        pushXOX();
        drawXOX();
      };
    });
    document.getElementById('btn-xox-next').onclick = () => {
      xoxState.round++;
      xoxState.board = Array(9).fill('');
      xoxState.winner = null;
      xoxState.winLine = null;
      xoxState.turn = xoxState.round % 2 === 1 ? 'fatih' : 'doga';
      pushXOX(); drawXOX(); beep(600, 0.06);
    };
    document.getElementById('btn-xox-reset').onclick = () => {
      xoxState = { board: Array(9).fill(''), turn: 'fatih', winner: null, winLine: null, fScore: 0, dScore: 0, round: 1, updatedAt: Date.now() };
      pushXOX(); drawXOX(); beep(480, 0.06);
    };
  }

  // --- 17) ✊✋✌️ TAŞ-KAĞIT-MAKAS 2P (GİZLİ KİLİT + AYNI ANDA AÇILIŞ) ---
  const RPS_OPT = { rock: { ico: '🪨', name: 'Taş' }, paper: { ico: '📄', name: 'Kağıt' }, scissors: { ico: '✂️', name: 'Makas' } };
  let rpsState = { round: 1, fPick: null, dPick: null, fScore: 0, dScore: 0, lastResult: '', matchWinner: null, scoredRound: 0, updatedAt: 0 };

  function pushRPS() {
    rpsState.updatedAt = Date.now();
    if (NET && NET.isConnected()) NET.send({ t: 'rps', state: rpsState });
    if (SYNC.isConnected()) SYNC.putSub('rps', rpsState);
  }
  function applyRpsPick(role, pick, roundNum, isLocal) {
    if (rpsState.matchWinner) return;
    if (roundNum && roundNum > rpsState.round) { rpsState.round = roundNum; rpsState.fPick = null; rpsState.dPick = null; rpsState.lastResult = ''; }
    if (role === 'fatih') rpsState.fPick = pick; else rpsState.dPick = pick;
    if (rpsState.fPick && rpsState.dPick && rpsState.scoredRound !== rpsState.round) {
      rpsState.scoredRound = rpsState.round;
      const f = rpsState.fPick, d = rpsState.dPick;
      if (f === d) {
        rpsState.lastResult = '🤝 Berabere! İkiniz de ' + RPS_OPT[f].name + ' seçtiniz.';
      } else if ((f === 'rock' && d === 'scissors') || (f === 'paper' && d === 'rock') || (f === 'scissors' && d === 'paper')) {
        rpsState.fScore++;
        rpsState.lastResult = '💙 Fatih bu turu aldı! (' + RPS_OPT[f].ico + ' > ' + RPS_OPT[d].ico + ')';
      } else {
        rpsState.dScore++;
        rpsState.lastResult = '💖 Doğa bu turu aldı! (' + RPS_OPT[d].ico + ' > ' + RPS_OPT[f].ico + ')';
      }
      if (rpsState.fScore >= 3) { rpsState.matchWinner = 'fatih'; rpsState.lastResult = '🏆 MAÇI 💙 FATİH KAZANDI!'; if (isLocal) awardPoint('fatih'); beep(900, 0.16, 'triangle'); }
      else if (rpsState.dScore >= 3) { rpsState.matchWinner = 'doga'; rpsState.lastResult = '🏆 MAÇI 💖 DOĞA KAZANDI!'; if (isLocal) awardPoint('doga'); beep(900, 0.16, 'triangle'); }
    }
    if (isLocal) {
      if (NET && NET.isConnected()) NET.send({ t: 'rps_pick', role, pick, round: rpsState.round });
      if (SYNC.isConnected()) SYNC.putSub('rps', { ...rpsState, updatedAt: Date.now() });
    }
    if (activeTab === 'rps') drawRPS();
  }
  function renderRPS() {
    const cached = SYNC.getCached();
    if (cached && cached.rps && (cached.rps.updatedAt || 0) > (rpsState.updatedAt || 0)) rpsState = normRPS(cached.rps);
    drawRPS();
  }
  function drawRPS() {
    const role = SYNC.getRole();
    const both = !!(rpsState.fPick && rpsState.dPick);
    const myPick = role === 'fatih' ? rpsState.fPick : rpsState.dPick;
    const fShow = both ? (RPS_OPT[rpsState.fPick].ico + ' ' + RPS_OPT[rpsState.fPick].name) : (rpsState.fPick ? (role === 'fatih' ? '✅ ' + RPS_OPT[rpsState.fPick].ico : '🔒 Seçti!') : '⏳ Bekleniyor');
    const dShow = both ? (RPS_OPT[rpsState.dPick].ico + ' ' + RPS_OPT[rpsState.dPick].name) : (rpsState.dPick ? (role === 'doga' ? '✅ ' + RPS_OPT[rpsState.dPick].ico : '🔒 Seçti!') : '⏳ Bekleniyor');
    view.innerHTML = `
      <div class="game-box" style="max-width:600px;margin:0 auto;text-align:center;">
        <h2 style="margin:0 0 6px;">✊✋✌️ Taş-Kağıt-Makas 2P (Best of 5)</h2>
        <p style="color:var(--muted);margin:0 0 12px;font-size:13px;">İkiniz de gizlice seçiminizi kilitleyin — ikiniz de seçtiğiniz an sonuç açılır! İlk 3 puana ulaşan maçı alır.</p>
        <div style="display:flex;justify-content:center;gap:14px;margin-bottom:14px;flex-wrap:wrap;">
          <span class="badge" style="background:rgba(56,189,248,0.18);color:#7dd3fc;">💙 Fatih: <b>${rpsState.fScore}</b> / 3</span>
          <span class="badge" style="background:rgba(251,191,36,0.18);color:#fde68a;">Tur #${rpsState.round}</span>
          <span class="badge" style="background:rgba(244,114,182,0.18);color:#f9a8d4;">💖 Doğa: <b>${rpsState.dScore}</b> / 3</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
          <div class="sf-card-box" style="padding:16px;"><div style="font-size:13px;color:#7dd3fc;font-weight:800;">💙 FATİH</div><div style="font-size:26px;font-weight:900;margin-top:8px;">${fShow}</div></div>
          <div class="sf-card-box" style="padding:16px;"><div style="font-size:13px;color:#f9a8d4;font-weight:800;">💖 DOĞA</div><div style="font-size:26px;font-weight:900;margin-top:8px;">${dShow}</div></div>
        </div>
        ${rpsState.lastResult ? `<div class="sf-card-box" style="margin-bottom:14px;font-size:16px;font-weight:800;color:#fde68a;">${rpsState.lastResult}</div>` : ''}
        ${(!both && !rpsState.matchWinner) ? `
          <div style="font-size:13px;color:var(--muted);margin-bottom:8px;">Şu an <b>${role === 'fatih' ? '💙 Fatih' : '💖 Doğa'}</b> olarak seçiyorsun ${myPick ? '(Seçimin kilitlendi!)' : ''}:</div>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
            ${Object.entries(RPS_OPT).map(([k, v]) => `<button type="button" class="btn ${myPick === k ? 'btn-gold' : 'btn-primary'}" data-rps="${k}" style="font-size:18px;padding:12px 20px;">${v.ico} ${v.name}</button>`).join('')}
          </div>
        ` : `
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            ${rpsState.matchWinner ? `<button type="button" class="btn btn-gold" id="btn-rps-newmatch">🏆 Yeni Maç Başlat</button>` : `<button type="button" class="btn btn-green" id="btn-rps-next">➡️ Sonraki Tur</button>`}
          </div>
        `}
      </div>
    `;
    view.querySelectorAll('[data-rps]').forEach(btn => {
      btn.onclick = () => {
        if (rpsState.matchWinner) return;
        beep(640, 0.06);
        applyRpsPick(SYNC.getRole(), btn.dataset.rps, rpsState.round, true);
      };
    });
    const nextBtn = document.getElementById('btn-rps-next');
    if (nextBtn) nextBtn.onclick = () => { rpsState.round++; rpsState.fPick = null; rpsState.dPick = null; rpsState.lastResult = ''; pushRPS(); drawRPS(); beep(560, 0.06); };
    const newBtn = document.getElementById('btn-rps-newmatch');
    if (newBtn) newBtn.onclick = () => { rpsState = { round: 1, fPick: null, dPick: null, fScore: 0, dScore: 0, lastResult: '', matchWinner: null, scoredRound: 0, updatedAt: Date.now() }; pushRPS(); drawRPS(); beep(700, 0.08); };
  }

  // --- 18) 🧩 ÇİFT HAFIZA KARTLARI 2P (4×4 CANLI) ---
  const MEM_ICONS = ['☕', '🚢', '💍', '🎄', '🍕', '🎬', '🌹', '✈️'];
  function makeMemDeck() {
    const arr = [...MEM_ICONS, ...MEM_ICONS];
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr;
  }
  let memState = { cards: makeMemDeck(), flipped: [], matched: [], turn: 'fatih', fScore: 0, dScore: 0, winner: null, updatedAt: 0 };
  let memTimer = null;

  function pushMem() {
    memState.updatedAt = Date.now();
    if (NET && NET.isConnected()) NET.send({ t: 'mem', state: memState });
    if (SYNC.isConnected()) SYNC.putSub('memory', memState);
  }
  function renderMemory() {
    const cached = SYNC.getCached();
    if (cached && cached.memory && (cached.memory.updatedAt || 0) > (memState.updatedAt || 0)) memState = normMem(cached.memory);
    drawMemory();
  }
  function drawMemory() {
    const role = SYNC.getRole();
    const live = isLive2P();
    const myTurn = !live || memState.turn === role;
    const statusTxt = memState.winner
      ? (memState.winner === 'draw' ? '🤝 Berabere (4-4)!' : (memState.winner === 'fatih' ? '🏆 💙 Fatih Kazandı!' : '🏆 💖 Doğa Kazandı!'))
      : (memState.turn === 'fatih' ? 'Sıra: 💙 Fatih' : 'Sıra: 💖 Doğa');
    view.innerHTML = `
      <div class="game-box" style="max-width:560px;margin:0 auto;text-align:center;">
        <h2 style="margin:0 0 6px;">🧩 Çift Hafıza Kartları 2P</h2>
        <p style="color:var(--muted);margin:0 0 12px;font-size:13px;">Eşleşen çifti bulursan +1 puan ve ekstra sıra kazanırsın! İki bilgisayarda kartlar canlı açılır.</p>
        <div style="display:flex;justify-content:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
          <span class="badge" style="background:rgba(56,189,248,0.18);color:#7dd3fc;">💙 Fatih: <b>${memState.fScore}</b></span>
          <span class="badge" style="background:rgba(244,114,182,0.18);color:#f9a8d4;">💖 Doğa: <b>${memState.dScore}</b></span>
          <span class="badge" style="background:rgba(251,191,36,0.18);color:#fde68a;">${statusTxt}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:380px;margin:0 auto 16px;">
          ${memState.cards.map((ico, i) => {
            const isOpen = memState.flipped.includes(i) || memState.matched.includes(i);
            const isMat = memState.matched.includes(i);
            return `<button type="button" data-mem="${i}" style="height:80px;font-size:32px;border-radius:14px;border:2px solid ${isMat ? '#34d399' : isOpen ? '#fbbf24' : 'rgba(255,255,255,0.15)'};background:${isMat ? 'rgba(16,185,129,0.22)' : isOpen ? 'rgba(251,191,36,0.18)' : 'rgba(255,255,255,0.06)'};color:#fff;cursor:${(!isOpen && myTurn && memState.flipped.length < 2) ? 'pointer' : 'default'};">${isOpen ? ico : '❓'}</button>`;
          }).join('')}
        </div>
        <button type="button" class="btn btn-primary" id="btn-mem-new">🔄 Kartları Karıştır &amp; Yeni Oyun</button>
      </div>
    `;
    view.querySelectorAll('[data-mem]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.mem);
        if (memState.winner || memState.flipped.length >= 2 || memState.flipped.includes(idx) || memState.matched.includes(idx)) return;
        if (isLive2P() && memState.turn !== SYNC.getRole()) { beep(220, 0.08, 'sawtooth'); return; }
        memState.flipped = [...memState.flipped, idx];
        beep(580, 0.05);
        if (memState.flipped.length === 2) {
          const [a, b] = memState.flipped;
          if (memState.cards[a] === memState.cards[b]) {
            memState.matched = [...memState.matched, a, b];
            memState.flipped = [];
            if (memState.turn === 'fatih') memState.fScore++; else memState.dScore++;
            beep(820, 0.1, 'triangle');
            if (memState.matched.length === memState.cards.length) {
              memState.winner = memState.fScore > memState.dScore ? 'fatih' : (memState.dScore > memState.fScore ? 'doga' : 'draw');
              if (memState.winner !== 'draw') awardPoint(memState.winner);
            }
            pushMem(); drawMemory();
          } else {
            pushMem(); drawMemory();
            clearTimeout(memTimer);
            memTimer = setTimeout(() => {
              memState.flipped = [];
              memState.turn = memState.turn === 'fatih' ? 'doga' : 'fatih';
              pushMem();
              if (activeTab === 'memory') drawMemory();
            }, 850);
          }
        } else {
          pushMem(); drawMemory();
        }
      };
    });
    document.getElementById('btn-mem-new').onclick = () => {
      clearTimeout(memTimer);
      memState = { cards: makeMemDeck(), flipped: [], matched: [], turn: 'fatih', fScore: 0, dScore: 0, winner: null, updatedAt: Date.now() };
      pushMem(); drawMemory(); beep(660, 0.07);
    };
  }

  // --- 19) 💣 BOMBA PASLA 2P (CANLI TİKTAK KELİME BOMBASI) ---
  const BOMB_CATS = [
    'İstanbul Semtleri', 'Kahve veya İçecek Çeşitleri', 'Türk veya Yabancı Film', 'Tatlı İsimleri',
    'Tatil Yerleri', 'Yemek İsimleri', 'Şarkıcı veya Grup', 'Hayvan İsimleri', 'Ülkeler',
    'Ev Eşyaları', 'Renkler veya Çiçekler', 'Birlikte Yapılacak Aktiviteler'
  ];
  let bombState = { active: false, holder: 'fatih', cat: BOMB_CATS[0], words: [], fuseLeftMs: 0, localFuseEnd: 0, fScore: 0, dScore: 0, exploded: null, updatedAt: 0 };
  let bombTickIv = null;

  function pushBomb() {
    bombState.updatedAt = Date.now();
    bombState.fuseLeftMs = bombState.active ? Math.max(0, (bombState.localFuseEnd || 0) - Date.now()) : 0;
    if (NET && NET.isConnected()) NET.send({ t: 'bomb', state: bombState });
    if (SYNC.isConnected()) SYNC.putSub('bomb', bombState);
  }
  function renderBomb() {
    const cached = SYNC.getCached();
    if (cached && cached.bomb && (cached.bomb.updatedAt || 0) > (bombState.updatedAt || 0)) bombState = normBomb(cached.bomb);
    registerCleanup(() => { if (bombTickIv) { clearInterval(bombTickIv); bombTickIv = null; } });
    drawBomb();
  }
  function drawBomb() {
    if (bombTickIv) { clearInterval(bombTickIv); bombTickIv = null; }
    const role = SYNC.getRole();
    const live = isLive2P();
    const myBomb = !live || bombState.holder === role;
    const holderName = bombState.holder === 'fatih' ? '💙 Fatih' : '💖 Doğa';
    view.innerHTML = `
      <div class="game-box" style="max-width:600px;margin:0 auto;text-align:center;">
        <h2 style="margin:0 0 6px;">💣 Bomba Pasla 2P</h2>
        <p style="color:var(--muted);margin:0 0 12px;font-size:13px;">Gizli fitil 12–22 sn arasında rastgele patlar! Kategoriye uygun kelime yazıp bombayı hemen eşine pasla!</p>
        <div style="display:flex;justify-content:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
          <span class="badge" style="background:rgba(56,189,248,0.18);color:#7dd3fc;">💙 Fatih: <b>${bombState.fScore}</b></span>
          <span class="badge" style="background:rgba(244,114,182,0.18);color:#f9a8d4;">💖 Doğa: <b>${bombState.dScore}</b></span>
        </div>
        <div class="sf-card-box" style="padding:18px;margin-bottom:14px;">
          <div style="font-size:13px;color:var(--gold);font-weight:800;letter-spacing:.4px;">KATEGORİ: ${bombState.cat}</div>
          <div id="bomb-ico" style="font-size:64px;margin:10px 0;">${bombState.exploded ? '💥' : (bombState.active ? '💣' : '🧨')}</div>
          <div style="font-size:16px;font-weight:800;">
            ${bombState.exploded
              ? `💥 BOMBA ${bombState.exploded === 'fatih' ? '💙 FATİH' : '💖 DOĞA'}'IN ELİNDE PATLADI! Kazanan: ${bombState.exploded === 'fatih' ? '💖 Doğa' : '💙 Fatih'}!`
              : (bombState.active ? `🔥 Bomba şu an ${holderName}'da! Hemen pasla!` : 'Başlat düğmesine bas, fitil ateşlensin!')}
          </div>
        </div>
        ${bombState.active ? `
          <div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px;flex-wrap:wrap;">
            <input id="bomb-word" class="sf-input" placeholder="${myBomb ? 'Kelime yaz ve Enter\'a bas...' : holderName + ' yazıyor...'}" ${myBomb ? '' : 'disabled'} style="max-width:280px;" />
            <button type="button" class="btn btn-gold" id="btn-bomb-pass" ${myBomb ? '' : 'disabled'}>⚡ Pasla!</button>
          </div>
        ` : `
          <button type="button" class="btn btn-primary" id="btn-bomb-start" style="font-size:16px;padding:12px 24px;">🔥 Fitili Ateşle &amp; Başlat</button>
        `}
        ${bombState.words.length ? `<div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">${bombState.words.slice(-10).map(w => `<span class="badge">${w}</span>`).join('')}</div>` : ''}
      </div>
    `;
    if (bombState.active) {
      const inp = document.getElementById('bomb-word');
      const pass = () => {
        if (!bombState.active || (isLive2P() && bombState.holder !== SYNC.getRole())) return;
        const val = (inp ? inp.value.trim() : '') || '⚡ Hızlı Pas';
        bombState.words = [...bombState.words, (bombState.holder === 'fatih' ? '💙 ' : '💖 ') + val].slice(-18);
        bombState.holder = bombState.holder === 'fatih' ? 'doga' : 'fatih';
        beep(720, 0.06);
        pushBomb(); drawBomb();
      };
      const pBtn = document.getElementById('btn-bomb-pass');
      if (pBtn) pBtn.onclick = pass;
      if (inp) {
        if (myBomb) setTimeout(() => inp.focus(), 40);
        inp.onkeydown = (e) => { if (e.key === 'Enter') pass(); };
      }
      bombTickIv = setInterval(() => {
        if (!bombState.active || activeTab !== 'bomb') { clearInterval(bombTickIv); bombTickIv = null; return; }
        const left = (bombState.localFuseEnd || 0) - Date.now();
        const ico = document.getElementById('bomb-ico');
        if (ico) ico.style.transform = (Math.floor(Date.now() / 220) % 2 === 0) ? 'scale(1.12)' : 'scale(0.96)';
        const canTriggerBoom = !isLive2P() || bombState.holder === SYNC.getRole();
        if (left <= 0 && canTriggerBoom && !bombState.exploded) {
          clearInterval(bombTickIv); bombTickIv = null;
          bombState.active = false;
          bombState.exploded = bombState.holder;
          const winner = bombState.holder === 'fatih' ? 'doga' : 'fatih';
          if (winner === 'fatih') bombState.fScore++; else bombState.dScore++;
          awardPoint(winner);
          beep(130, 0.35, 'sawtooth');
          pushBomb(); drawBomb();
        } else if (left > 0 && left < 4000) {
          beep(920, 0.03, 'square');
        }
      }, 260);
    } else {
      const sBtn = document.getElementById('btn-bomb-start');
      if (sBtn) sBtn.onclick = () => {
        const fuseMs = 12000 + Math.floor(Math.random() * 10000);
        bombState.active = true;
        bombState.exploded = null;
        bombState.words = [];
        bombState.cat = BOMB_CATS[Math.floor(Math.random() * BOMB_CATS.length)];
        bombState.holder = Math.random() < 0.5 ? 'fatih' : 'doga';
        bombState.fuseLeftMs = fuseMs;
        bombState.localFuseEnd = Date.now() + fuseMs;
        beep(640, 0.08, 'triangle');
        pushBomb(); drawBomb();
      };
    }
  }

  // --- 20) ⚖️ BU MU O MU? 2P (25 İKİLEM + CANLI UYUM %) ---
  const TOT_LIST = [
    ['☕ Sabah Filtre Kahve', '🍵 Akşam Demli Çay'], ['🌊 Boğaz Kenarı Yürüyüş', '⛰️ Dağ Evi Şömine'],
    ['🎬 Evde Film Maratonu', '🍿 Sinemada IMAX'], ['🍕 İnce Hamur Pizza', '🍔 Gurme Burger'],
    ['🌅 Erken Kalkanlar', '🌙 Gece Kuşları'], ['🏖️ Yaz Tatili Deniz', '❄️ Kış Tatili Kayak'],
    ['🚗 Uzun Yol Roadtrip', '✈️ Hızlı Uçak Tatili'], ['🍣 Sushi & Asya Mutfağı', '🥙 Kebap & Ocakbaşı'],
    ['🎵 Canlı Konser', '🎭 Tiyatro / Stand-Up'], ['🐶 Köpek Sahiplenmek', '🐱 Kedi Sahiplenmek'],
    ['🏠 Beylikdüzü Geniş Ev', '🏙️ Bakırköy Sahil Ev'], ['📱 Sürpriz Hediyeler', '💬 Uzun Aşk Mektubu'],
    ['🍰 Çikolatalı Tatlı', '🍋 Sütlü / Meyveli Tatlı'], ['🎮 Birlikte Oyun Gecesi', '🍳 Birlikte Yemek Yapmak'],
    ['📸 Her Anı Fotoğraflamak', '👀 Sadece Anı Yaşamak'], ['🎉 Kalabalık Yılbaşı Partisi', '🕯️ Baş Başa Romantik Yılbaşı'],
    ['🥐 Pazar Serpme Kahvaltı', '🥞 Evde Pankek & Kahve'], ['🎧 Türkçe Rock / Pop', '🎷 Caz / Lo-Fi'],
    ['🛍️ Alışveriş Turu', '📚 Kitapçı & Kafe'], ['🏋️ Birlikte Spor', '🛋️ Birlikte Pazar Tembelemesi'],
    ['🌍 Avrupa Turu', '🏝️ Tropikal Ada'], ['🍦 Yazın Dondurma', '🌰 Kışın Kestane & Salep'],
    ['🎨 Müze & Sergi Gezmek', '🎡 Lunapark & Macera'], ['🕰️ Planlı Programlı Tatil', '🎲 Plansız Spontane Gezi'],
    ['💍 Klasik Romantik Date', '🚀 Çılgın Yeni Deneyim']
  ];
  let totIdx = 0;
  const totLocal = {};

  function getTotVotes() {
    const c = SYNC.getCached();
    return (SYNC.isConnected() && c && c.tot) ? c.tot : totLocal;
  }
  function renderThisOrThat() {
    const pair = TOT_LIST[totIdx % TOT_LIST.length];
    view.innerHTML = `
      <div class="game-box" style="max-width:620px;margin:0 auto;text-align:center;">
        <h2 style="margin:0 0 6px;">⚖️ Bu Mu O Mu? (${(totIdx % TOT_LIST.length) + 1}/${TOT_LIST.length})</h2>
        <p style="color:var(--muted);margin:0 0 14px;font-size:13px;">İki cihazdan aynı anda seçiminizi yapın — eşinle ne kadar uyumlu çıkacaksın?</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;">
          <button type="button" class="btn btn-primary" id="tot-a" style="padding:24px 14px;font-size:17px;border-radius:18px;">${pair[0]}</button>
          <button type="button" class="btn btn-gold" id="tot-b" style="padding:24px 14px;font-size:17px;border-radius:18px;">${pair[1]}</button>
        </div>
        <div id="tot-res" class="sf-card-box" style="padding:14px;margin-bottom:14px;"></div>
        <div style="display:flex;justify-content:center;gap:10px;">
          <button type="button" class="btn" id="tot-prev">⬅️ Önceki</button>
          <button type="button" class="btn btn-green" id="tot-next">Sonraki ➡️</button>
        </div>
      </div>
    `;
    const vote = (pick) => {
      const key = 'q_' + (totIdx % TOT_LIST.length);
      const r = SYNC.getRole();
      if (!totLocal[key]) totLocal[key] = {};
      totLocal[key][r] = pick;
      const c = SYNC.getCached();
      if (!c.tot) c.tot = {};
      if (!c.tot[key]) c.tot[key] = {};
      c.tot[key][r] = pick;
      if (NET && NET.isConnected()) NET.send({ t: 'tot', key, role: r, pick });
      if (SYNC.isConnected()) SYNC.patchSub('tot/' + key, { [r]: pick });
      beep(pick === 'A' ? 560 : 680, 0.06);
      syncThisOrThatUI();
    };
    document.getElementById('tot-a').onclick = () => vote('A');
    document.getElementById('tot-b').onclick = () => vote('B');
    document.getElementById('tot-prev').onclick = () => {
      totIdx = (totIdx - 1 + TOT_LIST.length) % TOT_LIST.length;
      if (NET && NET.isConnected()) NET.send({ t: 'tot_idx', idx: totIdx });
      renderThisOrThat();
    };
    document.getElementById('tot-next').onclick = () => {
      totIdx = (totIdx + 1) % TOT_LIST.length;
      if (NET && NET.isConnected()) NET.send({ t: 'tot_idx', idx: totIdx });
      renderThisOrThat();
    };
    syncThisOrThatUI();
  }
  function syncThisOrThatUI() {
    const box = document.getElementById('tot-res');
    if (!box) return;
    const votes = getTotVotes();
    const idx = totIdx % TOT_LIST.length;
    const pair = TOT_LIST[idx];
    const v = votes['q_' + idx] || {};
    let answered = 0, matched = 0;
    Object.values(votes).forEach(item => { if (item && item.fatih && item.doga) { answered++; if (item.fatih === item.doga) matched++; } });
    const pct = answered ? Math.round((matched / answered) * 100) : 0;
    const fTxt = v.fatih ? (v.fatih === 'A' ? pair[0] : pair[1]) : '⏳ Seçmedi';
    const dTxt = v.doga ? (v.doga === 'A' ? pair[0] : pair[1]) : '⏳ Seçmedi';
    const verdict = (v.fatih && v.doga)
      ? (v.fatih === v.doga ? '<div style="color:#34d399;font-weight:900;margin-top:6px;">💘 AYNI SEÇİM! Ruh ikizi uyumu!</div>' : '<div style="color:#fda4af;font-weight:900;margin-top:6px;">😂 ZIT KUTUPLAR! İkna turu başlasın!</div>')
      : '<div style="color:var(--muted);margin-top:6px;">İkiniz de seçince sonuç açılır...</div>';
    box.innerHTML = `
      <div style="display:flex;justify-content:space-around;gap:10px;flex-wrap:wrap;">
        <div><b>💙 Fatih:</b> ${fTxt}</div>
        <div><b>💖 Doğa:</b> ${dTxt}</div>
      </div>
      ${verdict}
      ${answered ? `<div style="font-size:12px;color:#fde68a;margin-top:8px;">📊 Toplam Çift Uyumu: <b>%${pct}</b> (${matched}/${answered} eşleşme)</div>` : ''}
    `;
  }

  renderHome();
})();

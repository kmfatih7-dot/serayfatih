/* =========================================================
   DOGALAND v3.0 — UI Controller, Canvas Click Hit-Testing,
   Bar Fridge & Spill Interactions, Daily Special & Combo HUD,
   Zero-Thrash Cached DOM & Live Guest Modal Auto-Refresh
   ========================================================= */
(() => {
  const DATA = window.DOGALAND_DATA;
  const AUDIO = window.DOGALAND_AUDIO;
  const NET = window.DOGALAND_NET;
  const RENDERER = window.DOGALAND_RENDERER;
  const WB = window.DOGALAND_WORKBENCHES;
  const ENGINE = window.DOGALAND_ENGINE;
  const CLOUD = window.DOGALAND_CLOUD;

  let currentRecipeTab = 'breakfast';
  let currentShopTab = 'equipment';

  let lastTicketHtml = '';
  let lastTeamHtml = '';
  let lastGoalHtml = '';
  let lastLogHtml = '';
  let lastPromptHtml = '';
  let lastShopSig = '';
  let lastOnlineSig = '';
  let lastSpecialHtml = '';

  const lobbyScreen = document.getElementById('lobby-screen');
  const gameScreen = document.getElementById('game-screen');
  const canvas = document.getElementById('game-canvas');

  // ================= LOBBY (v4.0 PERMANENT 4-DIGIT ROOM CODE) =================
  let selectedCharRole = 'host';
  try {
    const savedRole = localStorage.getItem('dogaland_last_role');
    if (savedRole === 'host' || savedRole === 'guest') selectedCharRole = savedRole;
  } catch {}

  function setSelectedCharRole(role) {
    selectedCharRole = role === 'guest' ? 'guest' : 'host';
    try { localStorage.setItem('dogaland_last_role', selectedCharRole); } catch {}
    const pf = document.getElementById('pick-fatih');
    const pd = document.getElementById('pick-doga');
    if (pf && pd) {
      pf.classList.toggle('active', selectedCharRole === 'host');
      pd.classList.toggle('active', selectedCharRole === 'guest');
      const fs = pf.querySelector('.role-sub');
      const ds = pd.querySelector('.role-sub');
      if (fs) fs.textContent = selectedCharRole === 'host' ? 'Baş Şef • Seçili ✓' : 'Baş Şef • Seç';
      if (ds) ds.textContent = selectedCharRole === 'guest' ? 'Baş Şef • Seçili ✓' : 'Baş Şef • Seç';
    }
  }

  function getLobbyRoomCode() {
    const inp = document.getElementById('input-room-code');
    return NET.parseRoomCode(inp ? inp.value : '');
  }

  function initLobby() {
    const codeInp = document.getElementById('input-room-code');
    const st = document.getElementById('room-status-text');
    const roomParam = new URLSearchParams(window.location.search).get('room');
    let initialCode = NET.parseRoomCode(roomParam || '');
    if (!initialCode) {
      try { initialCode = NET.parseRoomCode(localStorage.getItem('dogaland_last_room') || ''); } catch {}
    }
    if (!initialCode) initialCode = NET.generateRoomCode();
    if (codeInp) codeInp.value = initialCode;

    if (roomParam && st) {
      st.textContent = `Davet linki algılandı (Oda ${initialCode})! Şefini seçip hemen gir.`;
      st.className = 'net-status connected';
    }

    setSelectedCharRole(selectedCharRole);
    updateSaveBadge();

    document.getElementById('pick-fatih')?.addEventListener('click', () => setSelectedCharRole('host'));
    document.getElementById('pick-doga')?.addEventListener('click', () => setSelectedCharRole('guest'));

    codeInp?.addEventListener('input', () => {
      codeInp.value = codeInp.value.replace(/\D/g, '').slice(0, 4);
      updateSaveBadge();
    });

    document.getElementById('btn-random-code')?.addEventListener('click', () => {
      if (codeInp) codeInp.value = NET.generateRoomCode();
      updateSaveBadge();
    });

    document.getElementById('btn-copy-code')?.addEventListener('click', () => {
      const c = getLobbyRoomCode();
      if (!c) { showToast('Önce 4 haneli bir kod gir!', 'danger'); return; }
      navigator.clipboard?.writeText(c);
      showToast(`Oda kodu kopyalandı: ${c}`, 'success');
    });

    function buildInviteUrl(c) {
      let base;
      try {
        if (window.parent && window.parent !== window && window.parent.location && /^https?:/.test(window.parent.location.protocol)) {
          const pPath = window.parent.location.pathname.replace(/\/index\.html$/i, '/');
          base = `${window.parent.location.origin}${pPath}?oyun=fatihland&room=${c}`;
        }
      } catch (_) {}
      if (!base) {
        const cleanPath = /^https?:/.test(window.location.protocol) ? window.location.pathname.replace(/\/index\.html$/i, '/') : window.location.pathname;
        base = `${window.location.origin}${cleanPath}?room=${c}`;
      }
      return (CLOUD && CLOUD.isEnabled()) ? `${base}&cloud=${encodeURIComponent(CLOUD.getUrl())}` : base;
    }

    function openCloudConfigPrompt() {
      const cur = CLOUD ? CLOUD.getUrl() : '';
      const val = prompt(
        '☁️ Bulut Kayıt (Firebase Realtime Database URL):\n' +
        'Örn: https://dogaland-xxxx-default-rtdb.europe-west1.firebasedatabase.app\n\n' +
        'Bir kez girdiğinizde oda kodunuzdaki ilerleme tüm telefon/bilgisayarlarda otomatik senkronize olur. Kapatmak için boş bırakıp Tamam\'a basın.',
        cur
      );
      if (val === null) return;
      if (CLOUD) {
        const saved = CLOUD.setUrl(val);
        updateSaveBadge();
        if (saved) {
          showToast('☁️ Bulut Kayıt aktif! Oda ilerlemesi tüm cihazlarda senkronize edilecek.', 'success');
          if (ENGINE && ENGINE.getState && ENGINE.getState().roomCode) ENGINE.saveGame(true, true);
        } else {
          showToast('☁️ Bulut Kayıt devre dışı bırakıldı (yerel kayıt aktif).', 'info');
        }
      }
    }

    document.getElementById('btn-cloud-config')?.addEventListener('click', openCloudConfigPrompt);

    document.getElementById('btn-copy-link')?.addEventListener('click', () => {
      const c = getLobbyRoomCode();
      if (!c) { showToast('Önce 4 haneli bir kod gir!', 'danger'); return; }
      const url = buildInviteUrl(c);
      navigator.clipboard?.writeText(url);
      showToast(`Oda ${c} davet linki kopyalandı! ❤️`, 'success');
    });

    const doEnterRoom = async () => {
      const c = getLobbyRoomCode();
      if (!c) {
        if (st) { st.textContent = 'Lütfen 4 haneli bir oda kodu girin (Örn: 4829).'; st.className = 'net-status error'; }
        return;
      }
      try { localStorage.setItem('dogaland_last_room', c); } catch {}
      const enterBtn = document.getElementById('btn-enter-room');
      if (enterBtn) enterBtn.disabled = true;

      // CLOUD-FIRST: Oyuna girmeden ÖNCE Firebase'den en güncel oda kaydını çek!
      if (CLOUD && CLOUD.isEnabled()) {
        if (st) { st.textContent = `☁️ Oda ${c} bulut kaydı yükleniyor...`; st.className = 'net-status waiting'; }
        try {
          const cloudSave = await CLOUD.fetchRoom(c);
          if (cloudSave && ENGINE.syncRoomSaveFromCloud) {
            ENGINE.syncRoomSaveFromCloud(c, cloudSave);
          }
        } catch {}
      }

      if (st) { st.textContent = `Oda ${c} açılıyor / bağlanılıyor...`; st.className = 'net-status waiting'; }
      NET.setCallbacks({
        onError: (m) => {
          if (enterBtn) enterBtn.disabled = false;
          if (st) { st.textContent = m; st.className = 'net-status error'; }
        },
      });
      NET.enterRoom(c, () => {
        if (enterBtn) enterBtn.disabled = false;
        startGame(selectedCharRole, c);
      });
    };

    document.getElementById('btn-enter-room')?.addEventListener('click', doEnterRoom);
    codeInp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') doEnterRoom(); });

    const lobbyMusicBtn = document.getElementById('btn-lobby-music');
    if (lobbyMusicBtn) lobbyMusicBtn.addEventListener('click', () => { ENGINE.toggleSyncedMusic(); syncMusicButtons(); });
    syncMusicButtons();

    document.getElementById('btn-migrate-legacy')?.addEventListener('click', () => {
      const c = getLobbyRoomCode();
      if (!c) return;
      if (ENGINE.migrateLegacyToRoom(c)) {
        updateSaveBadge();
        showToast(`Eski kayıt Oda ${c}'e aktarıldı! 💾`, 'success');
      }
    });

    document.getElementById('btn-reset-save')?.addEventListener('click', () => {
      const c = getLobbyRoomCode();
      if (!c) return;
      if (confirm(`Oda ${c} içindeki kayıtlı ilerleme sıfırlansın mı?`)) {
        ENGINE.resetSave(c);
        updateSaveBadge();
        showToast(`Oda ${c} kaydı sıfırlandı.`, 'info');
      }
    });
  }

  let lobbyCloudReqId = 0;
  function updateSaveBadge() {
    const b = document.getElementById('save-info-badge');
    const r = document.getElementById('btn-reset-save');
    const m = document.getElementById('btn-migrate-legacy');
    const c = getLobbyRoomCode();
    if (!c) {
      b.textContent = '🔑 4 haneli oda kodunu gir (Örn: 4829)';
      r?.classList.add('hidden');
      m?.classList.add('hidden');
      return;
    }
    const cloudTag = (CLOUD && CLOUD.isEnabled()) ? ' • ☁️ Bulut Aktif' : '';
    const sum = ENGINE.getSaveSummary(c);
    if (sum) {
      b.textContent = `💾 Oda ${c}: Gün ${sum.day} • ${DATA.formatTL(sum.money)} • Lv.${sum.tier} • ${sum.branches} Şube${cloudTag}`;
      r?.classList.remove('hidden');
      m?.classList.add('hidden');
    } else {
      b.textContent = (CLOUD && CLOUD.isEnabled())
        ? `☁️ Oda ${c}: Bulutta kayıt aranıyor...`
        : `✨ Oda ${c}: Yeni Dükkan (İlerleme bu koda kaydedilir)`;
      r?.classList.add('hidden');
      if (m) m.classList.toggle('hidden', !ENGINE.hasLegacySave());
    }
    const cb = document.getElementById('btn-cloud-config');
    if (cb) cb.textContent = (CLOUD && CLOUD.isEnabled()) ? '☁️ Bulut: Açık ✓' : '☁️ Bulut Kayıt';

    if (CLOUD && CLOUD.isEnabled()) {
      const reqId = ++lobbyCloudReqId;
      CLOUD.fetchRoom(c).then((cs) => {
        if (reqId !== lobbyCloudReqId || getLobbyRoomCode() !== c) return;
        if (cs && typeof cs.money === 'number') {
          const isReal = (cs.day || 1) > 1 || (cs.totalEarned || 0) > 0 || (cs.venueTier || 1) > 1 || cs.money !== 1500 || (cs.saveVersion || 0) > 0;
          if (!sum || (isReal && ((cs.day || 1) > sum.day || (cs.saveVersion || 0) > (sum.saveVersion || 0) || (cs.savedAt || 0) > (sum.savedAt || 0)))) {
            b.textContent = `☁️ Oda ${c} (Bulut): Gün ${cs.day || 1} • ${DATA.formatTL(cs.money)} • Lv.${cs.venueTier || 1} • ${(cs.branches || []).length} Şube`;
            r?.classList.remove('hidden');
            m?.classList.add('hidden');
          }
        } else if (!sum) {
          b.textContent = `✨ Oda ${c}: Yeni Dükkan (İlerleme buluta kaydedilir)`;
        }
      }).catch(() => {});
    }
  }

  function startGame(role, roomCode) {
    lobbyScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    RENDERER.init(canvas);
    window.addEventListener('resize', RENDERER.resize);
    window.visualViewport?.addEventListener('resize', RENDERER.resize);
    window.addEventListener('orientationchange', () => setTimeout(RENDERER.resize, 220));

    ENGINE.init(role, roomCode, {
      onToast: showToast,
      onDayEnd: openDaySummary,
      onDayStarted: () => document.getElementById('day-summary-modal')?.classList.add('hidden'),
      onHudRefresh: refreshHUD,
      onStateSynced: handleLiveModalRefresh,
      onMusicSynced: () => syncMusicButtons(),
    });

    bindGameEvents();
    refreshHUD(ENGINE.getState(), null);
  }

  function handleLiveModalRefresh() {
    const s = ENGINE.getState();
    if (!document.getElementById('shop-modal').classList.contains('hidden')) {
      const sig = `${s.money}|${s.venueTier}|${s.unlockedRecipes.length}|${s.upgrades.length}|${s.branches.length}|${currentShopTab}`;
      if (sig !== lastShopSig) { lastShopSig = sig; openShop(); }
    }
    if (!document.getElementById('online-modal').classList.contains('hidden')) {
      const sig = s.onlineOrders.map((o) => `${o.id}:${o.status}:${o.items.filter((i) => i.packed).length}`).join(',');
      if (sig !== lastOnlineSig) { lastOnlineSig = sig; openOnlineTablet(); }
    }
    if (!document.getElementById('workbench-modal').classList.contains('hidden')) WB.refreshIfOpen(ENGINE);
  }

  // ================= CANVAS CLICK & MOBILE TAP-TO-WALK =================
  let lastPointerType = '';

  function isTouchInteraction() {
    if (lastPointerType === 'touch') return true;
    if (lastPointerType === 'mouse' || lastPointerType === 'pen') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  }

  function walkOrRun(tx, ty, fn) {
    const me = ENGINE.getLocalPlayer();
    // Desktop mouse ALWAYS uses v3.3 instant click; only real touch input walks first when far
    if (!isTouchInteraction() || !me || Math.hypot(me.x - tx, me.y - ty) <= 165) {
      ENGINE.clearWalkTarget();
      fn();
    } else {
      RENDERER.spawnTapRipple(tx, ty);
      ENGINE.setWalkTarget(tx, ty, fn, 68);
    }
  }

  function handleCanvasClick(e) {
    const drawerEl = document.getElementById('right-drawer');
    if (drawerEl && drawerEl.classList.contains('open')) {
      drawerEl.classList.remove('open');
      return;
    }
    const state = ENGINE.getState();
    if (state.paused || state.dayEnded) return;

    const pt = RENDERER.clientToWorld(e.clientX, e.clientY);
    const pad = isTouchInteraction() ? 14 : 0;

    // 1. Floor spills
    for (const sp of state.spills || []) {
      if (Math.hypot(pt.x - sp.x, pt.y - sp.y) <= 28 + pad) {
        walkOrRun(sp.x, sp.y, () => ENGINE.dispatchAction({ type: 'clean_spill', spillId: sp.id }));
        return;
      }
    }

    // 2. Courier pickup bay
    if (pt.x >= 836 - pad && pt.x <= 1004 + pad && pt.y >= 546 - pad && pt.y <= 604 + pad) {
      walkOrRun(920, 560, () => ENGINE.dispatchAction({ type: 'deliver_courier' }));
      return;
    }

    // 3. Customers (including 2nd/3rd/4th companions in couples & groups!)
    for (const c of state.customers) {
      let hit = Math.hypot(pt.x - c.x, pt.y - (c.y - 10)) <= 28 + pad;
      if (!hit && Array.isArray(c.companions) && c.companions.length > 0) {
        const tl = c.tableId ? DATA.TABLE_LAYOUT.find((x) => x.id === c.tableId) : null;
        for (let idx = 0; idx < c.companions.length; idx++) {
          let cx = c.x, cy = c.y;
          if (tl && !tl.isBarSeat && c.state !== 'in_queue' && c.state !== 'walking_in') {
            const seats = [[tl.x + 114, tl.y + 38], [tl.x + 52, tl.y - 8], [tl.x + 52, tl.y + 82]];
            [cx, cy] = seats[idx] || [tl.x + 114, tl.y + 38];
          } else {
            const qOff = [[18, 10], [-18, 12], [0, 22]];
            const [ox, oy] = qOff[idx] || [16, 10];
            cx = c.x + ox; cy = c.y + oy;
          }
          if (Math.hypot(pt.x - cx, pt.y - (cy - 10)) <= 28 + pad) { hit = true; break; }
        }
      }
      if (hit) {
        if (c.state === 'in_queue') {
          walkOrRun(c.x, c.y, () => ENGINE.dispatchAction({ type: 'seat_customer', customerId: c.id }));
          return;
        } else if (c.tableId) {
          walkOrRun(c.x, c.y, () => ENGINE.dispatchAction({ type: 'interact_table', tableId: c.tableId }));
          return;
        }
      }
    }

    // 4. Stations
    for (const st of DATA.STATIONS) {
      if (pt.x >= st.x - pad * 0.5 && pt.x <= st.x + st.w + pad * 0.5 && pt.y >= st.y - pad * 0.5 && pt.y <= st.y + st.h + pad * 0.5) {
        walkOrRun(st.x + st.w / 2, Math.max(112, st.y + st.h + 10), () => openStation(st));
        return;
      }
    }

    // 5. Dining tables & Bar stools
    for (const l of DATA.TABLE_LAYOUT) {
      if (state.venueTier < l.minTier) continue;
      if (l.isBarSeat) {
        if (Math.hypot(pt.x - (l.x + 28), pt.y - (l.y + 26)) <= 28 + pad) {
          walkOrRun(l.x + 28, l.y + 26, () => ENGINE.dispatchAction({ type: 'interact_table', tableId: l.id }));
          return;
        }
      } else if (pt.x >= l.x - 16 - pad * 0.5 && pt.x <= l.x + 120 + pad * 0.5 && pt.y >= l.y - 10 - pad * 0.5 && pt.y <= l.y + 84 + pad * 0.5) {
        walkOrRun(l.x + 52, l.y + 38, () => ENGINE.dispatchAction({ type: 'interact_table', tableId: l.id }));
        return;
      }
    }

    // 6. Empty floor tap/click -> smoothly walk there!
    RENDERER.spawnTapRipple(pt.x, pt.y);
    ENGINE.setWalkTarget(pt.x, pt.y, null, 12);
  }

  function openStation(st) {
    const me = ENGINE.getLocalPlayer();
    if (st.type === 'fridge') WB.openFridge(ENGINE);
    else if (st.type === 'bar_fridge') WB.openBarFridge(ENGINE);
    else if (st.type === 'prep') WB.openPrep(ENGINE);
    else if (st.type === 'toaster') WB.openToaster(ENGINE);
    else if (st.type === 'stove') WB.openStove(ENGINE);
    else if (st.type === 'oven') WB.openOven(ENGINE);
    else if (st.type === 'coffee') WB.openCoffee(ENGINE);
    else if (st.type === 'bar') WB.openBar(ENGINE);
    else if (st.type === 'register') WB.openRegisterPOS(ENGINE);
    else if (st.type === 'pass') WB.openPassCounter(ENGINE);
    else if (st.type === 'pack') WB.openOnlinePacker(ENGINE);
    else if (st.type === 'sink') {
      if (me.hand === 'dirty_plate') ENGINE.dispatchAction({ type: 'wash_plate' });
      else showToast('Bulaşık yıkamak için kirli masadan tabak topla!', 'info');
    }
  }

  // ================= HUD & TICKET RAIL =================
  function refreshHUD(state, nearest) {
    const tier = ENGINE.getTierData();
    document.getElementById('hud-venue-name').textContent = tier.name;
    document.getElementById('hud-tier-badge').textContent = `Lv.${tier.tier}`;
    document.getElementById('hud-money').textContent = DATA.formatTL(state.money);
    document.getElementById('hud-rating').textContent = state.rating.toFixed(1);
    document.getElementById('hud-reviews').textContent = `(${state.reviews})`;
    document.getElementById('hud-day').textContent = `Gün ${state.day}`;

    const h = Math.floor(state.clockMinutes / 60);
    document.getElementById('hud-clock').textContent = DATA.formatClock(state.clockMinutes);
    document.getElementById('hud-phase-icon').textContent = h < 12 ? '🌅' : h < 17 ? '☀️' : h < 20 ? '🌇' : h >= 22 ? '🌃' : '🌙';

    const ev = document.getElementById('hud-event-pill');
    if (state.activeEvent) {
      ev.textContent = state.activeEvent;
      ev.classList.remove('hidden');
    } else {
      ev.classList.add('hidden');
    }

    const pauseBanner = document.getElementById('pause-banner');
    const pauseText = document.getElementById('pause-banner-text');
    const pauseBtnHud = document.getElementById('btn-pause-toggle');
    if (pauseBanner && pauseText && pauseBtnHud) {
      if (state.paused) {
        const who = state.pausedBy === 'guest' ? 'Doğa' : 'Fatih';
        pauseText.textContent = `⏸️ Oyun Duraklatıldı (${who})`;
        pauseBanner.classList.remove('hidden');
        pauseBtnHud.textContent = '▶️';
      } else {
        pauseBanner.classList.add('hidden');
        pauseBtnHud.textContent = '⏸️';
      }
    }
    const openBtn = document.getElementById('btn-toggle-open');
    openBtn.textContent = state.isOpen ? '⏸️ Duraklat' : '🟢 Dükkanı Aç';
    openBtn.className = 'btn btn-sm ' + (state.isOpen ? 'btn-warning' : 'btn-success');

    const netL = document.getElementById('hud-net-label');
    const pingEl = document.getElementById('hud-ping');
    const rCode = ENGINE.getActiveRoomCode();
    if (NET.isConnected()) {
      netL.textContent = `Oda ${rCode} • Fatih + Doğa ❤️`;
      pingEl.textContent = NET.getPing() ? `${NET.getPing()}ms` : 'P2P';
    } else {
      netL.textContent = `Oda: ${rCode}`;
      pingEl.textContent = NET.getMode() === 'peer' ? 'Bağlanıyor...' : 'Hazır';
    }

    const onCnt = state.onlineOrders.filter((o) => o.status !== 'delivered').length;
    const ob = document.getElementById('online-badge');
    ob.textContent = onCnt;
    ob.classList.toggle('hidden', onCnt === 0);

    const me = ENGINE.getLocalPlayer();
    const handEl = document.getElementById('player-hand-display');
    const trash = document.getElementById('btn-trash-hand');
    const consumeBtn = document.getElementById('btn-consume-hand');
    if (me.hand) {
      const meta = DATA.getItemMeta(me.hand);
      handEl.textContent = `${meta.emoji} ${meta.name}${meta.isDish ? ` (%${me.handQuality})` : ''}`;
      handEl.classList.remove('empty');
      trash.classList.remove('hidden');
      const cInfo = ENGINE.getConsumeInfo(me.hand);
      if (consumeBtn) {
        if (cInfo) {
          consumeBtn.textContent = `${cInfo.emote} ${cInfo.verb} +${cInfo.gain}% (F)`;
          consumeBtn.classList.remove('hidden');
        } else {
          consumeBtn.classList.add('hidden');
        }
      }
    } else {
      handEl.textContent = 'Boş';
      handEl.classList.add('empty');
      trash.classList.add('hidden');
      if (consumeBtn) consumeBtn.classList.add('hidden');
    }

    // Chef Energy HUD Widget
    const myEn = Math.max(0, Math.min(100, Math.round(typeof me.energy === 'number' ? me.energy : 100)));
    const enCard = document.getElementById('energy-card');
    const enVal = document.getElementById('energy-val');
    const enFill = document.getElementById('energy-fill');
    const enState = document.getElementById('energy-state');
    if (enCard && enVal && enFill && enState) {
      enVal.textContent = `%${myEn}`;
      enFill.style.width = `${myEn}%`;
      enFill.classList.toggle('mid', myEn >= 30 && myEn < 55);
      enFill.classList.toggle('low', myEn < 30);
      enCard.classList.toggle('tired', myEn < 30);
      enState.textContent = myEn >= 80 ? '⚡ Dinç (+Hız)' : myEn >= 30 ? '🔋 İyi' : '😴 Yorgun (-Hız)';
    }

    const promptHtml = nearest
      ? nearest.kind === 'spill'
        ? `Yakında: <b>💧 Dökülen İçecek</b> — Tıkla veya <b>E / Space</b> ile paspasla (+₺45)`
        : `Yakında: <b>${nearest.kind === 'station' ? nearest.data.name : (nearest.data.isBarSeat ? `Bar Taburesi ${nearest.data.id}` : `Masa ${nearest.data.id}`)}</b> — Tıkla veya <b>E / Space</b> bas`
      : `WASD ile yürü • İstasyon, Bar Dolabı, Kasa veya Müşteriye <b>tıkla</b> • <b>R</b> Tarifler • <b>M</b> Yönetim`;
    if (promptHtml !== lastPromptHtml) {
      lastPromptHtml = promptHtml;
      document.getElementById('interaction-prompt').innerHTML = promptHtml;
    }
    const mobAct = document.getElementById('btn-mobile-interact');
    if (mobAct) {
      if (nearest) {
        const lbl = nearest.kind === 'spill' ? '🧹 Paspas' : nearest.kind === 'station' ? `👆 ${nearest.data.name.split(' ')[0]}` : `👆 Masa ${nearest.data.id}`;
        mobAct.textContent = lbl;
        mobAct.classList.remove('hidden');
      } else {
        mobAct.classList.add('hidden');
      }
    }

    renderTicketRail(state);

    // Daily Special & Combo Box
    const spRecipe = DATA.getRecipe(state.dailySpecial);
    const specialHtml = `
      <div class="special-row">
        <span>⭐ <strong>Günün Özeli (+%30):</strong></span>
        <span class="c-gold">${spRecipe ? `${spRecipe.emoji} ${spRecipe.name}` : '—'}</span>
      </div>
      <div class="special-row" style="margin-top:4px;">
        <span>🔥 <strong>Kusursuz Kombo:</strong></span>
        <span class="${state.combo >= 2 ? 'c-green' : 'c-muted'}">x${state.combo || 0}${state.combo >= 2 ? ` (+%${Math.min(25, state.combo * 3)} bahşiş)` : ''}</span>
      </div>`;
    const spBox = document.getElementById('daily-special-box');
    if (spBox && specialHtml !== lastSpecialHtml) {
      lastSpecialHtml = specialHtml;
      spBox.innerHTML = specialHtml;
    }

    const hh = state.players.host.hand
      ? DATA.getItemMeta(state.players.host.hand).emoji + ' ' + DATA.getItemMeta(state.players.host.hand).name
      : 'Boş';
    const gh = state.players.guest.hand
      ? DATA.getItemMeta(state.players.guest.hand).emoji + ' ' + DATA.getItemMeta(state.players.guest.hand).name
      : 'Boş';
    const fatihOnline = state.players.host.active || ENGINE.getLocalRole() === 'host';
    const dogaOnline = state.players.guest.active || ENGINE.getLocalRole() === 'guest';
    const hEn = Math.round(state.players.host.energy ?? 100);
    const gEn = Math.round(state.players.guest.energy ?? 100);
    const hAct = state.players.host.activity ? ` • ${state.players.host.activity}` : '';
    const gAct = state.players.guest.activity ? ` • ${state.players.guest.activity}` : '';
    const teamHtml = `
      <div class="team-row" style="opacity:${fatihOnline ? 1 : 0.45}">
        <strong>👨‍🍳 Fatih ${fatihOnline ? `<small style="color:${hEn < 30 ? '#f87171' : '#86efac'}">⚡%${hEn}</small>` : ''}</strong><span class="team-hand">${fatihOnline ? hh + hAct : 'Bekleniyor'}</span>
      </div>
      <div class="team-row" style="opacity:${dogaOnline ? 1 : 0.45}">
        <strong>👩‍🍳 Doğa ${dogaOnline ? `<small style="color:${gEn < 30 ? '#f87171' : '#86efac'}">⚡%${gEn}</small>` : ''}</strong><span class="team-hand">${dogaOnline ? gh + gAct : 'Bekleniyor'}</span>
      </div>`;
    if (teamHtml !== lastTeamHtml) {
      lastTeamHtml = teamHtml;
      document.getElementById('team-status').innerHTML = teamHtml;
    }

    const s = state.dailyStats;
    const fixed = ENGINE.getDailyFixedCost();
    const bInc = ENGINE.getBranchDailyIncome();
    const net = s.revenue + s.tips + s.onlineRevenue + (s.bonusIncome || 0) + bInc - s.cogs - fixed;
    document.getElementById('fin-rev').textContent = DATA.formatTL(s.revenue);
    document.getElementById('fin-tips').textContent = DATA.formatTL(s.tips + (s.bonusIncome || 0));
    document.getElementById('fin-online').textContent = DATA.formatTL(s.onlineRevenue);
    document.getElementById('fin-cogs').textContent = '-' + DATA.formatTL(s.cogs);
    document.getElementById('fin-fixed').textContent = DATA.formatTL(fixed);
    const fn = document.getElementById('fin-net');
    fn.textContent = DATA.formatTL(net);
    fn.className = net >= 0 ? 'c-green' : 'c-red';

    const nextTier = DATA.VENUE_TIERS.find((v) => v.tier === state.venueTier + 1);
    const goalHtml = nextTier
      ? (() => {
          const pct = Math.min(100, Math.max(0, Math.round((state.money / nextTier.cost) * 100)));
          return `<strong>${nextTier.name}</strong><br/>${DATA.formatTL(nextTier.cost)} (${pct}%)<div class="goal-bar"><div class="goal-fill" style="width:${pct}%"></div></div>`;
        })()
      : `<strong>🌍 Zincir İmparatorluğu</strong><br/>Şubeler: ${state.branches.length}/${DATA.BRANCHES.length} (+${DATA.formatTL(bInc)}/gün)`;
    if (goalHtml !== lastGoalHtml) {
      lastGoalHtml = goalHtml;
      document.getElementById('next-goal-box').innerHTML = goalHtml;
    }

    const logHtml = state.logs.slice(0, 7).map((l) => `<div class="log-row">${l}</div>`).join('');
    if (logHtml !== lastLogHtml) {
      lastLogHtml = logHtml;
      document.getElementById('activity-log').innerHTML = logHtml;
    }
  }

  function renderTicketRail(state) {
    const activeCust = state.customers.filter((c) => ['in_queue', 'waiting_order', 'waiting_food', 'waiting_bill'].includes(c.state));
    const online = state.onlineOrders.filter((o) => o.status !== 'delivered');
    document.getElementById('order-count-label').textContent = activeCust.length + online.length;

    let html = '';
    if (!activeCust.length && !online.length) {
      html = `<div class="rail-empty">Aktif fiş yok. Dükkanı açıp kapıdaki müşterileri Kasa'dan masaya oturt!</div>`;
    } else {
      for (const c of activeCust) {
        const pct = Math.max(0, Math.round((c.patience / c.maxPatience) * 100));
        const cls = c.state === 'waiting_bill' ? 'bill' : c.isCritic ? 'online' : c.isVip ? 'vip' : '';
        let body = '';
        if (c.state === 'in_queue') body = `<span class="rt-tag">${c.prefersBar ? '🍸 Bar Taburesi Bekliyor' : '🚪 Kapıda Masa Bekliyor'}</span>`;
        else if (c.state === 'waiting_order') body = `<span class="rt-tag">✋ Sipariş Bekliyor</span>`;
        else if (c.state === 'waiting_bill') body = `<span class="rt-tag">💳 Hesap İstiyor!</span>`;
        else {
          body = c.orderItems
            .map((it) => {
              const r = DATA.getRecipe(it.recipeId);
              const isSp = it.recipeId === state.dailySpecial;
              return `<span class="rt-tag ${it.served ? 'done' : ''}">${isSp ? '⭐' : ''}${r.emoji} ${r.name.split(' ').slice(-1)[0]}</span>`;
            })
            .join('');
        }
        const seatLbl = c.tableId ? (c.tableId >= 9 ? `Bar ${c.tableId}` : `M${c.tableId}`) : 'Kapı';
        html += `
          <div class="rail-ticket ${cls}">
            <div class="rt-head">
              <span>${c.isCritic ? '🧐 ' : c.isVip ? '👑 ' : ''}${seatLbl} • ${c.name}</span>
              <span>${DATA.formatTL(c.billTotal)}</span>
            </div>
            <div class="rt-items">${body}</div>
            <div class="rt-bar"><div class="rt-fill" style="width:${pct}%;background:${pct > 45 ? '#27b887' : pct > 22 ? '#e59f24' : '#ef476f'}"></div></div>
          </div>`;
      }
      for (const o of online) {
        const pct = Math.max(0, Math.round((o.patience / o.maxPatience) * 100));
        html += `
          <div class="rail-ticket online">
            <div class="rt-head"><span>🛵 Online #${o.code}</span><span>${DATA.formatTL(o.totalPrice)}</span></div>
            <div class="rt-items">${o.items.map((it) => `<span class="rt-tag ${it.packed ? 'done' : ''}">${DATA.getRecipe(it.recipeId).emoji}</span>`).join('')}</div>
            <div class="rt-bar"><div class="rt-fill" style="width:${pct}%;background:#0284c7"></div></div>
          </div>`;
      }
    }

    if (html !== lastTicketHtml) {
      lastTicketHtml = html;
      document.getElementById('ticket-rail').innerHTML = html;
    }
  }

  // ================= MODALS =================
  function openRecipeBook() {
    const state = ENGINE.getState();
    const tabs = document.getElementById('recipe-tabs');
    tabs.innerHTML = Object.values(DATA.CATEGORIES)
      .map((c) => `<button class="tab-btn ${c.id === currentRecipeTab ? 'active' : ''}" data-rt="${c.id}">${c.label}</button>`)
      .join('');
    tabs.querySelectorAll('[data-rt]').forEach((b) =>
      b.addEventListener('click', () => { currentRecipeTab = b.dataset.rt; openRecipeBook(); })
    );

    document.getElementById('recipe-book-content').innerHTML = DATA.RECIPES.filter((r) => r.category === currentRecipeTab)
      .map((r) => {
        const openFlag = state.unlockedRecipes.includes(r.id);
        return `<div class="item-card ${openFlag ? '' : 'locked'}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>${r.emoji} ${r.name}</strong>
            <strong class="c-green">${DATA.formatTL(r.price)}</strong>
          </div>
          <div style="font-size:11.5px;color:var(--muted);line-height:1.45;">
            ${r.steps.map((s, i) => `<div><b>${i + 1}.</b> ${s}</div>`).join('')}
          </div>
        </div>`;
      })
      .join('');
    document.getElementById('recipe-modal').classList.remove('hidden');
  }

  function openShop() {
    const state = ENGINE.getState();
    document.querySelectorAll('#shop-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === currentShopTab));
    const el = document.getElementById('shop-content');

    if (currentShopTab === 'equipment' || currentShopTab === 'staff' || currentShopTab === 'family') {
      el.innerHTML = DATA.UPGRADES.filter((u) => u.tab === currentShopTab)
        .map((u) => {
          const owned = state.upgrades.includes(u.id);
          const tierOk = !u.requiresTier || state.venueTier >= u.requiresTier;
          const ok = !owned && tierOk && state.money >= u.cost;
          const priceLabel = owned ? (u.tab === 'family' ? 'Mutfakta ✅' : 'Alındı ✅') : (u.cost === 0 ? 'Ücretsiz ❤️' : DATA.formatTL(u.cost));
          const btnLabel = tierOk ? (u.cost === 0 ? 'Ücretsiz Çağır ❤️' : 'Satın Al') : `Seviye ${u.requiresTier} Gerekli`;
          return `<div class="item-card ${owned ? 'owned' : ''}">
            <div style="display:flex;justify-content:space-between;"><strong>${u.emoji} ${u.name}</strong><strong class="${owned || u.cost === 0 ? 'c-green' : 'c-gold'}">${priceLabel}</strong></div>
            <p style="font-size:12px;color:var(--muted)">${u.desc}</p>
            ${!owned ? `<button class="btn btn-sm btn-primary" data-bu="${u.id}" ${ok ? '' : 'disabled'}>${btnLabel}</button>` : ''}
          </div>`;
        })
        .join('');
      el.querySelectorAll('[data-bu]').forEach((b) =>
        b.addEventListener('click', () => {
          ENGINE.dispatchAction({ type: 'buy_upgrade', upgradeId: b.dataset.bu });
          if (NET.isLeader()) openShop();
        })
      );
    } else if (currentShopTab === 'recipes') {
      el.innerHTML = DATA.RECIPES.filter((r) => !r.starter)
        .map((r) => {
          const owned = state.unlockedRecipes.includes(r.id);
          const tierOk = (!r.requiresTier || state.venueTier >= r.requiresTier) && (!r.requiresBar || state.venueTier >= 3);
          const ok = !owned && tierOk && state.money >= r.unlockCost;
          return `<div class="item-card ${owned ? 'owned' : ''}">
            <div style="display:flex;justify-content:space-between;"><strong>${r.emoji} ${r.name}</strong><strong class="${owned ? 'c-green' : 'c-gold'}">${owned ? 'Açık ✅' : DATA.formatTL(r.unlockCost)}</strong></div>
            <p style="font-size:11.5px;color:var(--muted)">Satış: ${DATA.formatTL(r.price)} • ${r.steps[0]}</p>
            ${!owned ? `<button class="btn btn-sm btn-accent" data-br="${r.id}" ${ok ? '' : 'disabled'}>${tierOk ? 'Tarifi Aç' : 'Mekan Seviyesi Gerekli'}</button>` : ''}
          </div>`;
        })
        .join('');
      el.querySelectorAll('[data-br]').forEach((b) =>
        b.addEventListener('click', () => {
          ENGINE.dispatchAction({ type: 'unlock_recipe', recipeId: b.dataset.br });
          if (NET.isLeader()) openShop();
        })
      );
    } else if (currentShopTab === 'venue') {
      el.innerHTML = DATA.VENUE_TIERS.map((v) => {
        const owned = state.venueTier >= v.tier;
        const isNext = v.tier === state.venueTier + 1;
        return `<div class="item-card ${owned ? 'owned' : ''}">
          <div style="display:flex;justify-content:space-between;"><strong>Lv.${v.tier}: ${v.name}</strong><strong class="${owned ? 'c-green' : 'c-gold'}">${owned ? 'Açık ✅' : DATA.formatTL(v.cost)}</strong></div>
          <p style="font-size:12px;color:var(--muted)">${v.desc}</p>
          ${!owned ? `<button class="btn btn-sm btn-primary" data-vt="1" ${isNext && state.money >= v.cost ? '' : 'disabled'}>Mekanı Büyüt</button>` : ''}
        </div>`;
      }).join('');
      el.querySelectorAll('[data-vt]').forEach((b) =>
        b.addEventListener('click', () => {
          ENGINE.dispatchAction({ type: 'upgrade_tier' });
          if (NET.isLeader()) openShop();
        })
      );
    } else if (currentShopTab === 'branches') {
      el.innerHTML = DATA.BRANCHES.map((b) => {
        const owned = state.branches.includes(b.id);
        const ok = !owned && state.venueTier >= b.requiresTier && state.money >= b.cost;
        return `<div class="item-card ${owned ? 'owned' : ''}">
          <div style="display:flex;justify-content:space-between;"><strong>${b.emoji} ${b.name}</strong><strong class="${owned ? 'c-green' : 'c-gold'}">${owned ? 'Açık ✅' : DATA.formatTL(b.cost)}</strong></div>
          <p style="font-size:12px;color:var(--muted)">${b.desc}</p>
          ${!owned ? `<button class="btn btn-sm btn-success" data-bb="${b.id}" ${ok ? '' : 'disabled'}>Şube Aç</button>` : ''}
        </div>`;
      }).join('');
      el.querySelectorAll('[data-bb]').forEach((b) =>
        b.addEventListener('click', () => {
          ENGINE.dispatchAction({ type: 'buy_branch', branchId: b.dataset.bb });
          if (NET.isLeader()) openShop();
        })
      );
    }
    document.getElementById('shop-modal').classList.remove('hidden');
  }

  function openOnlineTablet() {
    const state = ENGINE.getState();
    const b = document.getElementById('online-tablet-body');
    if (state.venueTier < 2) {
      b.innerHTML = '<p style="color:var(--muted);font-size:13px;">📱 Online Sipariş & Kurye sistemi <b>Seviye 2 Mekan</b> ile açılır!</p>';
    } else if (!state.onlineOrders.length) {
      b.innerHTML = '<p style="color:var(--muted);font-size:13px;">Şu an bekleyen online sipariş yok.</p>';
    } else {
      b.innerHTML = state.onlineOrders
        .map((o) => `
        <div class="item-card" style="margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;"><strong>🛵 #${o.code} — ${o.customerName}</strong><strong class="c-green">${DATA.formatTL(o.totalPrice)}</strong></div>
          <div style="font-size:12px;">${o.items.map((it) => `${DATA.getRecipe(it.recipeId).emoji} ${DATA.getRecipe(it.recipeId).name}`).join(' • ')}</div>
          ${o.status === 'pending' ? `<button class="btn btn-sm btn-primary" data-ao="${o.id}">✅ Siparişi Kabul Et</button>` : `<span class="c-blue" style="font-size:12px;font-weight:700">Durum: ${o.status === 'packed' ? 'Kuryeye Teslim Et!' : 'Paketleme Tezgahına Götür'}</span>`}
        </div>`).join('');
      b.querySelectorAll('[data-ao]').forEach((btn) =>
        btn.addEventListener('click', () => {
          ENGINE.dispatchAction({ type: 'accept_online', orderId: btn.dataset.ao });
          if (NET.isLeader()) openOnlineTablet();
        })
      );
    }
    document.getElementById('online-modal').classList.remove('hidden');
  }

  function openDaySummary(state) {
    WB.close();
    const s = state.dailyStats;
    const fixed = ENGINE.getDailyFixedCost();
    const net = s.revenue + s.tips + s.onlineRevenue + (s.bonusIncome || 0) + s.branchIncome - s.cogs - fixed;
    document.getElementById('summary-title').textContent = `🌙 Gün ${state.day} — Gün Sonu Raporu`;
    document.getElementById('day-summary-body').innerHTML = `
      <div class="fin-card" style="font-size:13.5px;gap:7px;">
        <div class="fin-line"><span>🍽️ Salon &amp; Bar Satış (${s.customersServed} misafir):</span><strong class="c-green">+${DATA.formatTL(s.revenue)}</strong></div>
        <div class="fin-line"><span>⭐ Bahşiş, Sinerji &amp; Bonuslar:</span><strong class="c-gold">+${DATA.formatTL(s.tips + (s.bonusIncome || 0))}</strong></div>
        <div class="fin-line"><span>🛵 Online Net (${s.onlineDelivered} teslimat):</span><strong class="c-blue">+${DATA.formatTL(s.onlineRevenue)}</strong></div>
        <div class="fin-line"><span>🌍 Zincir Şube Pasif Geliri:</span><strong class="c-gold">+${DATA.formatTL(s.branchIncome)}</strong></div>
        <div class="fin-line"><span>🥩 Malzeme Maliyeti (COGS):</span><strong class="c-red">-${DATA.formatTL(s.cogs)}</strong></div>
        <div class="fin-line"><span>🏠 Kira &amp; Sabit Giderler:</span><strong class="c-red">-${DATA.formatTL(fixed)}</strong></div>
        <div class="fin-line net"><span>📊 Günlük Net Kâr:</span><strong class="${net >= 0 ? 'c-green' : 'c-red'}">${DATA.formatTL(net)}</strong></div>
        <div class="fin-line"><span>💰 Güncel Kasa:</span><strong class="c-gold">${DATA.formatTL(state.money)}</strong></div>
      </div>`;
    document.getElementById('day-summary-modal').classList.remove('hidden');
  }

  function openSettings() {
    const room = NET.getRoomCode();
    let url = '';
    if (room) {
      try {
        if (window.parent && window.parent !== window && window.parent.location && /^https?:/.test(window.parent.location.protocol)) {
          const pPath = window.parent.location.pathname.replace(/\/index\.html$/i, '/');
          url = `${window.parent.location.origin}${pPath}?oyun=fatihland&room=${room}${(CLOUD && CLOUD.isEnabled()) ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
        }
      } catch (_) {}
      if (!url) {
        const cleanPath = /^https?:/.test(window.location.protocol) ? window.location.pathname.replace(/\/index\.html$/i, '/') : window.location.pathname;
        url = `${window.location.origin}${cleanPath}?room=${room}${(CLOUD && CLOUD.isEnabled()) ? '&cloud=' + encodeURIComponent(CLOUD.getUrl()) : ''}`;
      }
    }
    const b = document.getElementById('settings-body');
    b.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${room ? `<div class="item-card"><strong>🌐 Oda Kodu: ${room}</strong><button id="s-copy" class="btn btn-sm btn-accent">🔗 Doğa Davet Linkini Kopyala</button></div>` : ''}
        <div class="item-card">
          <strong>💾 Kayıt Yönetimi</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
            <button id="s-save" class="btn btn-sm btn-success">💾 Şimdi Kaydet</button>
            <button id="s-load-cloud" class="btn btn-sm btn-primary">☁️ Buluttan Yükle</button>
            <button id="s-exp" class="btn btn-sm btn-dark">📋 JSON Kopyala</button>
            <button id="s-imp" class="btn btn-sm btn-outline">📥 JSON Yükle</button>
            <button id="s-cloud" class="btn btn-sm btn-accent">☁️ Bulut Ayarı ${(CLOUD && CLOUD.isEnabled()) ? "(Aktif ✓)" : "Bağla"}</button>
            <button id="s-del" class="btn btn-sm btn-danger-ghost">🗑️ Bu Odayı Sıfırla</button>
          </div>
        </div>
      </div>`;
    b.querySelector('#s-copy')?.addEventListener('click', () => { navigator.clipboard?.writeText(url); showToast('Link kopyalandı!', 'success'); });
    b.querySelector('#s-save')?.addEventListener('click', () => { ENGINE.saveGame(true, true); showToast('Anlık sahne buluta kaydedildi! 💾', 'success'); });
    b.querySelector('#s-load-cloud')?.addEventListener('click', async (ev) => {
      const btn = ev.currentTarget;
      btn.disabled = true;
      btn.textContent = '⏳ Yükleniyor...';
      const res = await ENGINE.loadFromCloudNow();
      btn.disabled = false;
      btn.textContent = '☁️ Buluttan Yükle';
      if (res && res.ok) {
        showToast(`☁️ Buluttan yüklendi! Gün ${res.day} • ${DATA.formatTL(res.money)} (${res.customers} müşteri, ${res.passItems} tezgah ürünü)`, 'success');
        document.getElementById('settings-modal').classList.add('hidden');
      } else {
        showToast(res?.reason || 'Buluttan yüklenemedi.', 'error');
      }
    });
    b.querySelector('#s-cloud')?.addEventListener('click', () => {
      const cur = CLOUD ? CLOUD.getUrl() : '';
      const val = prompt('☁️ Firebase Realtime Database URL (boş = kapat):', cur);
      if (val === null || !CLOUD) return;
      const saved = CLOUD.setUrl(val);
      if (saved) { ENGINE.saveGame(true, true); showToast('☁️ Bulut Kayıt bağlandı ve senkronize edildi!', 'success'); }
      else showToast('☁️ Bulut Kayıt kapatıldı.', 'info');
      openSettings();
    });
    b.querySelector('#s-del')?.addEventListener('click', () => {
      const rc = ENGINE.getActiveRoomCode ? ENGINE.getActiveRoomCode() : room;
      if (confirm(`Oda ${rc} kaydı hem BULUTTAN hem bu cihazdan tamamen silinsin mi?`) && confirm('Emin misiniz? Bu işlem geri alınamaz!')) {
        ENGINE.resetSave(rc);
        showToast(`🗑️ Oda ${rc} kaydı buluttan ve cihazdan silindi.`, 'info');
        setTimeout(() => window.location.reload(), 650);
      }
    });
    b.querySelector('#s-exp')?.addEventListener('click', () => { navigator.clipboard?.writeText(ENGINE.exportSaveJSON()); showToast('Kayıt panoya kopyalandı!', 'success'); });
    b.querySelector('#s-imp')?.addEventListener('click', () => {
      const str = prompt('JSON kayıt metnini yapıştırın:');
      if (str && ENGINE.importSaveJSON(str)) {
        showToast('Kayıt yüklendi!', 'success');
        document.getElementById('settings-modal').classList.add('hidden');
      }
    });
    document.getElementById('settings-modal').classList.remove('hidden');
  }

  function syncMusicButtons() {
    const on = AUDIO.isMusicEnabled();
    const hudBtn = document.getElementById('btn-music-toggle');
    const lobbyBtn = document.getElementById('btn-lobby-music');
    if (hudBtn) {
      hudBtn.textContent = on ? '🎵' : '🎵✕';
      hudBtn.classList.toggle('paused', !on);
      hudBtn.title = on ? 'Yılbaşı Müziğini Durdur' : 'Yılbaşı Müziğini Başlat';
    }
    if (lobbyBtn) {
      lobbyBtn.textContent = on ? '🎵 Müzik: Açık' : '🎵 Müzik: Kapalı';
      lobbyBtn.classList.toggle('paused', !on);
    }
  }

  // ================= EVENTS =================
  let bound = false;
  function bindGameEvents() {
    if (bound) return;
    bound = true;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      lastPointerType = e.pointerType || '';
      handleCanvasClick(e);
    });
    document.getElementById('btn-toggle-open').addEventListener('click', () => ENGINE.dispatchAction({ type: 'toggle_open' }));
    const pauseBtn = document.getElementById('btn-pause-toggle');
    if (pauseBtn) pauseBtn.addEventListener('click', () => ENGINE.dispatchAction({ type: 'toggle_pause' }));
    const resumeBannerBtn = document.getElementById('btn-resume-banner');
    if (resumeBannerBtn) resumeBannerBtn.addEventListener('click', () => ENGINE.dispatchAction({ type: 'toggle_pause' }));
    document.getElementById('btn-recipe-book').addEventListener('click', openRecipeBook);
    document.getElementById('btn-shop').addEventListener('click', openShop);
    document.getElementById('btn-online-tablet').addEventListener('click', openOnlineTablet);
    document.getElementById('btn-save-menu').addEventListener('click', openSettings);
    const drawerBtn = document.getElementById('btn-drawer-toggle');
    const drawerEl = document.getElementById('right-drawer');
    const closeDrawerBtn = document.getElementById('btn-close-drawer');
    if (drawerBtn && drawerEl) drawerBtn.addEventListener('click', () => drawerEl.classList.toggle('open'));
    if (closeDrawerBtn && drawerEl) closeDrawerBtn.addEventListener('click', () => drawerEl.classList.remove('open'));
    const mobActBtn = document.getElementById('btn-mobile-interact');
    if (mobActBtn) mobActBtn.addEventListener('click', () => {
      const near = ENGINE.getNearestTarget();
      if (!near) return;
      ENGINE.clearWalkTarget();
      if (near.kind === 'spill') ENGINE.dispatchAction({ type: 'clean_spill', spillId: near.data.id });
      else if (near.kind === 'station') openStation(near.data);
      else ENGINE.dispatchAction({ type: 'interact_table', tableId: near.data.id });
    });
    document.getElementById('btn-sound-toggle').addEventListener('click', (e) => {
      e.target.textContent = AUDIO.toggleMute() ? '🔇' : '🔊';
      syncMusicButtons();
    });
    const hudMusicBtn = document.getElementById('btn-music-toggle');
    if (hudMusicBtn) hudMusicBtn.addEventListener('click', () => { ENGINE.toggleSyncedMusic(); syncMusicButtons(); });
    syncMusicButtons();
    document.getElementById('btn-trash-hand').addEventListener('click', () => ENGINE.dispatchAction({ type: 'trash_hand' }));
    const cBtn = document.getElementById('btn-consume-hand');
    if (cBtn) cBtn.addEventListener('click', () => ENGINE.dispatchAction({ type: 'consume_hand' }));
    document.getElementById('btn-close-wb').addEventListener('click', WB.close);
    document.getElementById('btn-close-recipe').addEventListener('click', () => document.getElementById('recipe-modal').classList.add('hidden'));
    document.getElementById('btn-close-shop').addEventListener('click', () => document.getElementById('shop-modal').classList.add('hidden'));
    document.getElementById('btn-close-online').addEventListener('click', () => document.getElementById('online-modal').classList.add('hidden'));
    document.getElementById('btn-close-settings').addEventListener('click', () => document.getElementById('settings-modal').classList.add('hidden'));
    document.getElementById('btn-next-day').addEventListener('click', () => {
      document.getElementById('day-summary-modal').classList.add('hidden');
      ENGINE.dispatchAction({ type: 'next_day' });
    });
    document.querySelectorAll('#shop-tabs .tab-btn').forEach((b) =>
      b.addEventListener('click', () => { currentShopTab = b.dataset.tab; openShop(); })
    );
    document.querySelectorAll('.emote-btn').forEach((b) => b.addEventListener('click', () => ENGINE.sendEmote(b.dataset.emote)));

    window.addEventListener('keydown', (e) => {
      if (gameScreen.classList.contains('hidden') || e.target.tagName === 'INPUT') return;
      if (e.code === 'Escape') {
        WB.close();
        document.getElementById('right-drawer')?.classList.remove('open');
        ['recipe-modal', 'shop-modal', 'online-modal', 'settings-modal'].forEach((id) => document.getElementById(id).classList.add('hidden'));
        return;
      }
      const anyOpen = Array.from(document.querySelectorAll('.modal-overlay')).some((m) => !m.classList.contains('hidden'));
      if (anyOpen) return;
      if (e.code === 'KeyR') openRecipeBook();
      if (e.code === 'KeyM') openShop();
      if (e.code === 'KeyT') openOnlineTablet();
      if (e.code === 'KeyP') ENGINE.dispatchAction({ type: 'toggle_pause' });
      if (e.code === 'KeyF') {
        const meNow = ENGINE.getLocalPlayer();
        if (meNow && ENGINE.getConsumeInfo(meNow.hand)) {
          ENGINE.dispatchAction({ type: 'consume_hand' });
        }
      }
      if (e.code === 'KeyE' || e.code === 'Space') {
        const near = ENGINE.getNearestTarget();
        if (near) {
          e.preventDefault();
          ENGINE.clearWalkTarget();
          if (near.kind === 'spill') ENGINE.dispatchAction({ type: 'clean_spill', spillId: near.data.id });
          else if (near.kind === 'station') openStation(near.data);
          else ENGINE.dispatchAction({ type: 'interact_table', tableId: near.data.id });
        }
      }
    });
  }

  function showToast(msg, type = 'info') {
    const c = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 3300);
  }

  initLobby();
})();

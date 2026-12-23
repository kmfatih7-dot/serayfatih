/* =========================================================
   SERAYLAND v6.0 — Eğlence Merkezi (6 Oynanabilir Mini-Oyun)
   1) Barista Hızlı Sipariş (Combo!)
   2) Kar & Hediye Yakalama Arcade (Canvas)
   3) 27 Yaş Çift Oyunu ("Kim Daha Çok...?")
   4) Yılbaşı Şans Çarkıfeleği (Canvas)
   5) Şefin Mutfağı — Mükemmel Isı Zamanlama Oyunu
   6) İstanbul Ritmi — 4 Tuşlu Piyano & Yılbaşı Melodisi
   ========================================================= */
window.SERAY_GAMES = (() => {
  const DATA = window.SERAY_DATA;
  const ENGINE = window.SERAY_ENGINE;
  const AUDIO = window.SERAY_AUDIO;

  let activeTimer = null;
  let activeRaf = null;
  let activeKeyHandler = null;
  let activeCleanupFn = null;

  function stopRunning() {
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
    if (activeRaf) { cancelAnimationFrame(activeRaf); activeRaf = null; }
    if (activeKeyHandler) { window.removeEventListener('keydown', activeKeyHandler); activeKeyHandler = null; }
    if (activeCleanupFn) { try { activeCleanupFn(); } catch (_) {} activeCleanupFn = null; }
  }

  function renderHub(container, closeModalFn) {
    stopRunning();
    const st = ENGINE.getState();
    const lvlTitle = DATA.LEVEL_TITLES[Math.min((st.level || 1) - 1, DATA.LEVEL_TITLES.length - 1)];
    const xpNeed = (st.level || 1) * 120;

    container.innerHTML = `
      <div class="fun-level-bar">
        <div>
          <strong>🏆 Seviye ${st.level || 1} — ${lvlTitle}</strong>
          <small>XP: ${st.xp || 0} / ${xpNeed} • Seviye atlayınca +₺2.500 & 3D Havai Fişek!</small>
        </div>
        <div class="fun-quick-acts">
          <button class="btn btn-sm btn-primary" id="fg-party">🎉 3D Ev Partisi</button>
          <button class="btn btn-sm btn-secondary" id="fg-event">📱 Sürpriz Olay</button>
          <button class="btn btn-sm btn-secondary" id="fg-fw">🎆 Havai Fişek</button>
        </div>
      </div>

      <div class="fun-grid">
        <div class="fun-card">
          <div class="fun-ico">🎣</div>
          <strong>Boğaz'da Kış Balıkçılığı</strong>
          <small>Stardew tarzı fizik barıyla Lüfer, Çinekop ve Altın Kalkan yakala, büyük ₺ kazan! (Rekor: ${st.highScores?.fishing || 0})</small>
          <button class="btn btn-sm btn-primary" id="play-fish">▶️ Olta At</button>
        </div>
        <div class="fun-card">
          <div class="fun-ico">🏂</div>
          <strong>Uludağ Kayak Slalomu</strong>
          <small>60 FPS kar pistinde çam ağaçlarından kaç, sıcak çikolata &amp; kapıları topla! (Rekor: ${st.highScores?.ski || 0})</small>
          <button class="btn btn-sm btn-primary" id="play-ski">▶️ Kay</button>
        </div>
        <div class="fun-card">
          <div class="fun-ico">☕</div>
          <strong>Barista Hızlı Sipariş</strong>
          <small>30 sn’de siparişleri doğru sırayla çıkar, x5 kombo yap, büyük ₺ kazan! (Rekor: ${st.highScores?.barista || 0})</small>
          <button class="btn btn-sm btn-primary" id="play-barista">▶️ Oyna</button>
        </div>
        <div class="fun-card">
          <div class="fun-ico">🎁</div>
          <strong>Hediye Yakalama Arcade</strong>
          <small>Kar yağarken düşen yılbaşı hediyelerini yakala, buz toplarından kaç! (Rekor: ${st.highScores?.snow || 0})</small>
          <button class="btn btn-sm btn-primary" id="play-snow">▶️ Oyna</button>
        </div>
        <div class="fun-card">
          <div class="fun-ico">🎹</div>
          <strong>İstanbul Ritmi Piyano</strong>
          <small>A-S-D-F veya tıklamayla düşen notalara bas, gerçek piyano melodisi çal! (Rekor: ${st.highScores?.piano || 0})</small>
          <button class="btn btn-sm btn-primary" id="play-piano">▶️ Çal</button>
        </div>
        <div class="fun-card">
          <div class="fun-ico">🍳</div>
          <strong>Şefin Mutfağı (Zamanlama)</strong>
          <small>Fırın ısısını tam altın bölgede yakala, 5 yıldızlı yılbaşı şefi ol!</small>
          <button class="btn btn-sm btn-primary" id="play-chef">▶️ Pişir</button>
        </div>
        <div class="fun-card">
          <div class="fun-ico">💑</div>
          <strong>"Kim Daha Çok...?"</strong>
          <small>Fatih &amp; Doğa için 16 komik 27 yaş çift sorusu! +₺950, +Aşk ve +Mutluluk!</small>
          <button class="btn btn-sm btn-primary" id="play-quiz">▶️ Oyna</button>
        </div>
        <div class="fun-card">
          <div class="fun-ico">🎰</div>
          <strong>Yılbaşı Şans Çarkı</strong>
          <small>Her oyun günü çevir: +₺4.500 Jackpot, Bedava Ev Partisi veya Full Enerji!</small>
          <button class="btn btn-sm btn-primary" id="play-wheel">▶️ Çevir</button>
        </div>
      </div>

      <h4 class="sec-h" style="margin-top:16px;">🐾 3D Evcil Hayvan Sahiplen (Villanda Canlı Gezer &amp; Sevilir!)</h4>
      <div class="pet-row-grid">
        ${DATA.PETS.map(p => {
          const owned = (st.pets || []).some(x => x.id === p.id);
          return `
            <div class="pet-adopt-card">
              <span>${p.icon} <strong>${p.name}</strong><small>${p.desc}</small></span>
              <button class="btn btn-xs ${owned ? 'btn-secondary' : 'btn-primary'}" data-adopt-pet="${p.id}" ${owned ? 'disabled' : ''}>
                ${owned ? '✅ Evinde' : `Sahiplen (₺${p.price})`}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.querySelector('#fg-party').onclick = () => { ENGINE.toggleHouseParty(); closeModalFn(); };
    container.querySelector('#fg-event').onclick = () => { closeModalFn(); ENGINE.triggerRandomEvent(); };
    container.querySelector('#fg-fw').onclick = () => { ENGINE.triggerFireworks(); closeModalFn(); };
    container.querySelector('#play-fish').onclick = () => startFishingGame(container, closeModalFn);
    container.querySelector('#play-ski').onclick = () => startSkiGame(container, closeModalFn);
    container.querySelector('#play-barista').onclick = () => startBaristaGame(container, closeModalFn);
    container.querySelector('#play-snow').onclick = () => startSnowArcade(container, closeModalFn);
    container.querySelector('#play-piano').onclick = () => startPianoGame(container, closeModalFn);
    container.querySelector('#play-chef').onclick = () => startChefGame(container, closeModalFn);
    container.querySelector('#play-quiz').onclick = () => startCoupleQuiz(container, closeModalFn);
    container.querySelector('#play-wheel').onclick = () => startWheelGame(container, closeModalFn);
    container.querySelectorAll('[data-adopt-pet]').forEach(b => {
      b.onclick = () => { if (ENGINE.adoptPet(b.dataset.adoptPet)) renderHub(container, closeModalFn); };
    });
  }

  // --- 1) BARISTA HIZLI SİPARİŞ ---
  function startBaristaGame(container, closeModalFn) {
    stopRunning();
    let timeLeft = 30, score = 0, combo = 1, earned = 0, curOrder = null, step = 0;
    function pickOrder() { curOrder = DATA.BARISTA_ORDERS[Math.floor(Math.random() * DATA.BARISTA_ORDERS.length)]; step = 0; }
    pickOrder();

    function draw() {
      const seqHtml = curOrder.seq.map((id, i) => {
        const ing = DATA.BARISTA_ING.find(x => x.id === id);
        return `<span class="bar-step ${i < step ? 'done' : (i === step ? 'now' : '')}">${ing.icon} ${ing.name}</span>`;
      }).join(' → ');
      container.innerHTML = `
        <div class="mg-topbar">
          <span>⏱️ <b>${timeLeft} sn</b></span>
          <span>🔥 Kombo: <b>x${combo}</b></span>
          <span>💰 <b>+₺${earned}</b></span>
          <button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button>
        </div>
        <div class="barista-order-box">
          <small>Kış Kafesi Müşteri Siparişi:</small>
          <h3>${curOrder.name}</h3>
          <div class="bar-seq">${seqHtml}</div>
        </div>
        <div class="barista-pad">
          ${DATA.BARISTA_ING.map(ing => `<button class="bar-ing-btn" data-ing="${ing.id}"><span>${ing.icon}</span><small>${ing.name}</small></button>`).join('')}
        </div>
      `;
      container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
      container.querySelectorAll('[data-ing]').forEach(b => {
        b.onclick = () => {
          if (b.dataset.ing === curOrder.seq[step]) {
            step++; AUDIO.sfx('click');
            if (step >= curOrder.seq.length) {
              score += combo;
              earned += Math.round(curOrder.pay * (1 + (combo - 1) * 0.25));
              combo = Math.min(5, combo + 1);
              AUDIO.sfx('coin'); pickOrder();
            }
          } else { combo = 1; step = 0; }
          draw();
        };
      });
    }
    draw();
    activeTimer = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        stopRunning();
        ENGINE.rewardMiniGame('barista', score, earned);
        container.innerHTML = `<div class="mg-finish"><h2>☕ Süre Doldu!</h2><p>Skor: <strong>${score}</strong> • Kazanç: <strong class="gold">+₺${earned.toLocaleString('tr-TR')}</strong></p><div class="mg-fin-btns"><button class="btn btn-primary" id="mg-retry">🔄 Tekrar</button><button class="btn btn-secondary" id="mg-back">← Oyunlar</button></div></div>`;
        container.querySelector('#mg-retry').onclick = () => startBaristaGame(container, closeModalFn);
        container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
      } else { const tEl = container.querySelector('.mg-topbar b'); if (tEl) tEl.textContent = timeLeft + ' sn'; }
    }, 1000);
  }

  // --- 2) KAR & HEDİYE YAKALAMA ARCADE ---
  function startSnowArcade(container, closeModalFn) {
    stopRunning();
    container.innerHTML = `
      <div class="mg-topbar">
        <span>⏱️ <b id="sn-time">25 sn</b></span>
        <span>🎁 Skor: <b id="sn-score">0</b></span>
        <button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button>
      </div>
      <canvas id="snow-arcade-cv" width="520" height="310" class="arcade-canvas"></canvas>
      <p class="modal-sub" style="text-align:center;margin-top:6px;">Fareyi veya parmağını kaydır: 🎁 (+2), ⭐ (+3), ☕ (+2) yakala • 🧊 Buz topundan kaç (-3)!</p>
    `;
    container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
    const cv = container.querySelector('#snow-arcade-cv'), ctx = cv.getContext('2d');
    let basketX = 260, score = 0, timeLeft = 25; const drops = [];
    const onMove = (e) => {
      const r = cv.getBoundingClientRect(), cx = e.touches ? e.touches[0].clientX : e.clientX;
      basketX = Math.max(36, Math.min(484, ((cx - r.left) / r.width) * 520));
    };
    cv.addEventListener('pointermove', onMove); cv.addEventListener('touchmove', onMove, { passive: true });
    activeTimer = setInterval(() => {
      timeLeft--; const el = container.querySelector('#sn-time'); if (el) el.textContent = timeLeft + ' sn';
      if (timeLeft <= 0) {
        stopRunning(); const earned = Math.max(300, score * 95);
        ENGINE.rewardMiniGame('snow', score, earned);
        container.innerHTML = `<div class="mg-finish"><h2>🎁 Harika Refleks!</h2><p>Skor: <strong>${score}</strong> • Kazanç: <strong class="gold">+₺${earned.toLocaleString('tr-TR')}</strong></p><div class="mg-fin-btns"><button class="btn btn-primary" id="mg-retry">🔄 Tekrar</button><button class="btn btn-secondary" id="mg-back">← Oyunlar</button></div></div>`;
        container.querySelector('#mg-retry').onclick = () => startSnowArcade(container, closeModalFn);
        container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
      }
    }, 1000);
    let tick = 0;
    function frame() {
      tick++;
      if (tick % 21 === 0) {
        const r = Math.random();
        const item = r < 0.24 ? { ico: '🧊', pts: -3, spd: 3.9 } : (r < 0.48 ? { ico: '⭐', pts: 3, spd: 3.5 } : (r < 0.74 ? { ico: '🎁', pts: 2, spd: 3.0 } : { ico: '☕', pts: 2, spd: 3.2 }));
        drops.push({ x: 24 + Math.random() * 472, y: -18, ...item });
      }
      ctx.fillStyle = '#0e1c36'; ctx.fillRect(0, 0, 520, 310);
      ctx.fillStyle = '#e84865';
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(basketX - 38, 266, 76, 26, 10) : ctx.fillRect(basketX - 38, 266, 76, 26); ctx.fill();
      ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🛷', basketX, 286);
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]; d.y += d.spd; ctx.font = '26px sans-serif'; ctx.fillText(d.ico, d.x, d.y);
        if (d.y > 256 && d.y < 292 && Math.abs(d.x - basketX) < 44) {
          score = Math.max(0, score + d.pts); AUDIO.sfx(d.pts > 0 ? 'coin' : 'click');
          const sc = container.querySelector('#sn-score'); if (sc) sc.textContent = score; drops.splice(i, 1);
        } else if (d.y > 325) drops.splice(i, 1);
      }
      activeRaf = requestAnimationFrame(frame);
    }
    frame();
  }

  // --- 3) İSTANBUL RİTMİ — 4 TUŞLU PİYANO RİTİM OYUNU ---
  function startPianoGame(container, closeModalFn) {
    stopRunning();
    container.innerHTML = `
      <div class="mg-topbar">
        <span>⏱️ <b id="pi-time">25 sn</b></span>
        <span>🎹 Skor: <b id="pi-score">0</b></span>
        <span>🔥 Kombo: <b id="pi-combo">x1</b></span>
        <button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button>
      </div>
      <canvas id="piano-cv" width="440" height="300" class="arcade-canvas"></canvas>
      <div class="piano-keys">
        <button class="piano-key" data-lane="0">A • Do</button>
        <button class="piano-key" data-lane="1">S • Mi</button>
        <button class="piano-key" data-lane="2">D • Sol</button>
        <button class="piano-key" data-lane="3">F • Do+</button>
      </div>
    `;
    container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
    const cv = container.querySelector('#piano-cv'), ctx = cv.getContext('2d');
    const freqs = [523.25, 659.25, 783.99, 1046.5];
    const cols = ['#e84865', '#f59e0b', '#38bdf8', '#4ade80'];
    let score = 0, combo = 1, timeLeft = 25, tick = 0;
    const notes = [];
    const flash = [0, 0, 0, 0];

    function hitLane(lane) {
      flash[lane] = 10;
      const idx = notes.findIndex(n => n.lane === lane && n.y > 215 && n.y < 292);
      if (idx !== -1) {
        notes.splice(idx, 1);
        score += 10 * combo;
        combo = Math.min(5, combo + 1);
        if (AUDIO.playNote) AUDIO.playNote(freqs[lane], 0.25, 'triangle', 0.12);
      } else {
        combo = 1;
        if (AUDIO.playNote) AUDIO.playNote(180, 0.1, 'sawtooth', 0.04);
      }
      const sc = container.querySelector('#pi-score'), cb = container.querySelector('#pi-combo');
      if (sc) sc.textContent = score; if (cb) cb.textContent = 'x' + combo;
    }

    container.querySelectorAll('[data-lane]').forEach(b => { b.onclick = () => hitLane(Number(b.dataset.lane)); });
    activeKeyHandler = (e) => {
      const map = { a: 0, s: 1, d: 2, f: 3 };
      const k = e.key.toLowerCase();
      if (k in map) hitLane(map[k]);
    };
    window.addEventListener('keydown', activeKeyHandler);

    activeTimer = setInterval(() => {
      timeLeft--; const el = container.querySelector('#pi-time'); if (el) el.textContent = timeLeft + ' sn';
      if (timeLeft <= 0) {
        stopRunning();
        const earned = Math.max(300, Math.round(score * 3.5));
        ENGINE.rewardMiniGame('piano', score, earned);
        container.innerHTML = `<div class="mg-finish"><h2>🎹 Muhteşem Konser!</h2><p>Skor: <strong>${score}</strong> • Kazanç: <strong class="gold">+₺${earned.toLocaleString('tr-TR')}</strong></p><div class="mg-fin-btns"><button class="btn btn-primary" id="mg-retry">🔄 Tekrar Çal</button><button class="btn btn-secondary" id="mg-back">← Oyunlar</button></div></div>`;
        container.querySelector('#mg-retry').onclick = () => startPianoGame(container, closeModalFn);
        container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
      }
    }, 1000);

    function frame() {
      tick++;
      if (tick % 24 === 0) notes.push({ lane: Math.floor(Math.random() * 4), y: -20 });
      ctx.fillStyle = '#0c162b'; ctx.fillRect(0, 0, 440, 300);
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.strokeRect(i * 110, 0, 110, 300);
        if (flash[i] > 0) {
          ctx.fillStyle = cols[i] + '44'; ctx.fillRect(i * 110, 232, 110, 50); flash[i]--;
        }
      }
      ctx.fillStyle = 'rgba(255,209,102,0.22)'; ctx.fillRect(0, 242, 440, 32);
      for (let i = notes.length - 1; i >= 0; i--) {
        const n = notes[i]; n.y += 3.9;
        ctx.fillStyle = cols[n.lane];
        ctx.fillRect(n.lane * 110 + 14, n.y, 82, 26);
        if (n.y > 305) { notes.splice(i, 1); combo = 1; }
      }
      activeRaf = requestAnimationFrame(frame);
    }
    frame();
  }

  // --- 4) ŞEFİN MUTFAĞI — ZAMANLAMA OYUNU ---
  function startChefGame(container, closeModalFn) {
    stopRunning();
    const dishes = ['🥣 Kış Çorbası', '🍪 Tarçınlı Kurabiye', '🍝 İtalyan Lazanya', '🍰 San Sebastian', '🍗 Yılbaşı Hindisi'];
    let round = 0, totalPay = 0, pos = 0, dir = 1, speed = 2.4;

    function renderRound() {
      if (round >= dishes.length) {
        stopRunning();
        ENGINE.rewardMiniGame('chef', Math.round(totalPay / 100), totalPay);
        container.innerHTML = `<div class="mg-finish"><h2>👨‍🍳 5 Yıldızlı Şef!</h2><p>Tüm yılbaşı menüsünü pişirdin! Kazanç: <strong class="gold">+₺${totalPay.toLocaleString('tr-TR')}</strong></p><div class="mg-fin-btns"><button class="btn btn-primary" id="mg-retry">🔄 Tekrar Pişir</button><button class="btn btn-secondary" id="mg-back">← Oyunlar</button></div></div>`;
        container.querySelector('#mg-retry').onclick = () => startChefGame(container, closeModalFn);
        container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
        return;
      }
      speed = 2.2 + round * 0.65;
      container.innerHTML = `
        <div class="mg-topbar"><span>🍳 Tabak ${round + 1}/5</span><span>💰 <b>+₺${totalPay}</b></span><button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button></div>
        <div class="barista-order-box">
          <small>Tam Altın Bölgede Durdur!</small>
          <h3>${dishes[round]}</h3>
          <div class="chef-meter"><div class="chef-gold-zone"></div><div class="chef-needle" id="chef-needle"></div></div>
          <button class="btn btn-primary" id="btn-chef-stop" style="margin-top:14px;">🔥 TAM KIVAMINDA DURDUR!</button>
        </div>
      `;
      container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
      container.querySelector('#btn-chef-stop').onclick = () => {
        const dist = Math.abs(pos - 50);
        const pay = dist < 9 ? 480 : (dist < 20 ? 280 : 120);
        totalPay += pay;
        AUDIO.sfx(dist < 9 ? 'coin' : 'click');
        round++;
        renderRound();
      };
    }
    renderRound();
    function anim() {
      pos += dir * speed;
      if (pos >= 100) { pos = 100; dir = -1; }
      if (pos <= 0) { pos = 0; dir = 1; }
      const nd = container.querySelector('#chef-needle');
      if (nd) nd.style.left = pos + '%';
      activeRaf = requestAnimationFrame(anim);
    }
    anim();
  }

  // --- 5) "KİM DAHA ÇOK...?" (27 YAŞ ÇİFT OYUNU) ---
  function startCoupleQuiz(container, closeModalFn) {
    stopRunning();
    const qs = [...DATA.COUPLE_QUIZ].sort(() => Math.random() - 0.5).slice(0, 5);
    let idx = 0;
    function renderQ() {
      if (idx >= qs.length) {
        ENGINE.rewardMiniGame('quiz', 10, 950);
        container.innerHTML = `<div class="mg-finish"><h2>💑 Çift Uyumu %100!</h2><p>Harika eğlendiniz! <strong class="gold">+₺950</strong>, +Mutluluk ve +Aşk eklendi!</p><div class="mg-fin-btns"><button class="btn btn-primary" id="mg-retry">🔄 Yeni Sorular</button><button class="btn btn-secondary" id="mg-back">← Oyunlar</button></div></div>`;
        container.querySelector('#mg-retry').onclick = () => startCoupleQuiz(container, closeModalFn);
        container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
        return;
      }
      const q = qs[idx];
      container.innerHTML = `
        <div class="mg-topbar"><span>💑 Soru ${idx + 1}/${qs.length}</span><button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button></div>
        <div class="barista-order-box"><h3>${q.q}</h3></div>
        <div class="dlg-choices">
          <button class="dlg-choice-btn" data-qa="1">${q.a}</button>
          <button class="dlg-choice-btn" data-qa="2">${q.b}</button>
          <button class="dlg-choice-btn" data-qa="3">${q.c}</button>
        </div>
      `;
      container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
      container.querySelectorAll('[data-qa]').forEach(b => { b.onclick = () => { AUDIO.sfx('love'); idx++; renderQ(); }; });
    }
    renderQ();
  }

  // --- 6) YILBAŞI ŞANS ÇARKIFELEĞİ ---
  function startWheelGame(container, closeModalFn) {
    stopRunning();
    const st = ENGINE.getState();
    const canSpin = (st.wheelDay || 0) < st.day;
    container.innerHTML = `
      <div class="mg-topbar"><span>🎰 Günlük Yılbaşı Şans Çarkı</span><button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button></div>
      <div style="text-align:center;">
        <div style="font-size:24px;margin-bottom:4px;">🔻</div>
        <canvas id="wheel-cv" width="260" height="260" style="max-width:100%;"></canvas>
        <div style="margin-top:12px;"><button class="btn btn-primary" id="btn-spin-wheel" ${canSpin ? '' : 'disabled'}>${canSpin ? '🎰 Çarkı Çevir!' : '✅ Bugün Çevrildi (Yarın Tekrar!)'}</button></div>
      </div>
    `;
    container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
    const cv = container.querySelector('#wheel-cv'), ctx = cv.getContext('2d'), prizes = DATA.WHEEL_PRIZES;
    let angle = 0;
    function drawWheel(a) {
      ctx.clearRect(0, 0, 260, 260);
      const slice = (Math.PI * 2) / prizes.length;
      prizes.forEach((p, i) => {
        ctx.beginPath(); ctx.moveTo(130, 130); ctx.arc(130, 130, 122, a + i * slice, a + (i + 1) * slice);
        ctx.fillStyle = p.col; ctx.fill(); ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.translate(130, 130); ctx.rotate(a + (i + 0.5) * slice);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'right'; ctx.fillText(p.label, 110, 4); ctx.restore();
      });
    }
    drawWheel(angle);
    const btn = container.querySelector('#btn-spin-wheel');
    btn.onclick = () => {
      btn.disabled = true; let vel = 0.34 + Math.random() * 0.14;
      function spin() {
        angle += vel; vel *= 0.982; drawWheel(angle);
        if (vel > 0.004) activeRaf = requestAnimationFrame(spin);
        else {
          const slice = (Math.PI * 2) / prizes.length;
          const norm = ((-Math.PI / 2 - angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          const idx = Math.floor(norm / slice) % prizes.length;
          ENGINE.claimWheelPrize(prizes[idx]);
          btn.textContent = `🎉 Kazandın: ${prizes[idx].label}`;
        }
      }
      spin();
    };
  }

  // --- 7) 🎣 BOĞAZ'DA KIŞ BALIKÇILIĞI (STARDEW TARZI FİZİK BAR) ---
  function startFishingGame(container, closeModalFn) {
    stopRunning();
    const FISH_POOL = [
      { name: 'Marmara İstavriti', icon: '🐟', speed: 1.6, reward: 480, rarity: 'Yaygın' },
      { name: 'Boğaz Çinekopu', icon: '🐠', speed: 2.3, reward: 780, rarity: 'Nadir' },
      { name: 'Kış Lüferi', icon: '🦈', speed: 3.0, reward: 1250, rarity: 'Epik' },
      { name: 'Altın Boğaz Kalkanı', icon: '🐡', speed: 3.6, reward: 1950, rarity: 'Efsanevi' }
    ];
    let round = 1, totalEarned = 0, caughtList = [];

    function runFishRound() {
      stopRunning();
      const fish = FISH_POOL[Math.min(FISH_POOL.length - 1, Math.floor(Math.random() * FISH_POOL.length))];
      container.innerHTML = `
        <div class="mg-topbar">
          <span>🎣 Olta <b>${round}/3</b> • <b>${fish.icon} ${fish.name}</b> (${fish.rarity})</span>
          <span>Kazanç: <b class="gold">+₺${totalEarned}</b></span>
          <button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
          <canvas id="fish-cv" width="420" height="260" style="width:100%;max-width:420px;border-radius:14px;border:1px solid rgba(255,209,102,0.3);background:#0c2238;cursor:pointer;touch-action:none;"></canvas>
          <p class="modal-sub" style="margin:0;">Basılı tut (Fare / Dokun / Boşluk) -> Yeşil çubuğu balığın üstünde tut!</p>
        </div>
      `;
      container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
      const cv = container.querySelector('#fish-cv');
      const ctx = cv.getContext('2d');

      let barY = 120, barH = 66, barV = 0;
      let fishY = 120, fishTarget = 80, fishTimer = 0;
      let progress = 28;
      let holding = false;
      let ended = false;

      const onDown = (e) => { if (e && e.preventDefault) e.preventDefault(); holding = true; };
      const onUp = () => { holding = false; };
      cv.addEventListener('mousedown', onDown);
      window.addEventListener('mouseup', onUp);
      cv.addEventListener('touchstart', onDown, { passive: false });
      window.addEventListener('touchend', onUp);
      activeKeyHandler = (e) => {
        if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); holding = true; }
      };
      const onKeyUp = (e) => {
        if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w') holding = false;
      };
      window.addEventListener('keydown', activeKeyHandler);
      window.addEventListener('keyup', onKeyUp);

      function cleanupListeners() {
        window.removeEventListener('mouseup', onUp);
        window.removeEventListener('touchend', onUp);
        window.removeEventListener('keyup', onKeyUp);
      }
      activeCleanupFn = cleanupListeners;

      function tick() {
        if (ended) return;
        barV += holding ? -0.46 : 0.38;
        barV *= 0.91;
        barY += barV;
        if (barY < 16) { barY = 16; barV = Math.max(0, barV * -0.3); }
        if (barY + barH > 244) { barY = 244 - barH; barV = Math.min(0, barV * -0.35); }

        fishTimer--;
        if (fishTimer <= 0) {
          fishTarget = 24 + Math.random() * 204;
          fishTimer = 32 + Math.floor(Math.random() * 48);
        }
        fishY += (fishTarget - fishY) * 0.045 * fish.speed;

        const inside = fishY >= barY - 6 && fishY <= barY + barH + 6;
        progress = Math.max(0, Math.min(100, progress + (inside ? 0.58 : -0.36)));

        const grad = ctx.createLinearGradient(0, 0, 0, 260);
        grad.addColorStop(0, '#0f2947'); grad.addColorStop(1, '#071426');
        ctx.fillStyle = grad; ctx.fillRect(0, 0, 420, 260);

        ctx.strokeStyle = 'rgba(125,211,252,0.12)'; ctx.lineWidth = 1.5;
        for (let r = 0; r < 5; r++) {
          ctx.beginPath();
          ctx.moveTo(20, 45 + r * 44);
          ctx.quadraticCurveTo(140, 38 + r * 44 + Math.sin(Date.now() * 0.002 + r) * 5, 270, 45 + r * 44);
          ctx.stroke();
        }

        ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 16px sans-serif';
        ctx.fillText(`${fish.icon} ${fish.name}`, 24, 52);
        ctx.fillStyle = '#ffd166'; ctx.font = 'bold 13px sans-serif';
        ctx.fillText(`Ödül: +₺${fish.reward} • ${fish.rarity}`, 24, 76);
        ctx.fillStyle = inside ? '#4ade80' : '#fda4af'; ctx.font = 'bold 14px sans-serif';
        ctx.fillText(inside ? '✅ BÖLGEDE! ÇEKİYORSUN...' : '⚠️ BARDA TUT!', 24, 114);
        ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '12px sans-serif';
        ctx.fillText(`Yakalanan: ${caughtList.length} balık`, 24, 150);

        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.fillRect(300, 14, 44, 232);
        ctx.fillStyle = inside ? 'rgba(74,222,128,0.85)' : 'rgba(56,189,248,0.65)';
        ctx.fillRect(304, barY, 36, barH);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
        ctx.strokeRect(304, barY, 36, barH);
        ctx.font = '24px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(fish.icon, 322, fishY + 8);
        ctx.textAlign = 'left';

        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(366, 14, 24, 232);
        const pH = (progress / 100) * 232;
        ctx.fillStyle = progress > 70 ? '#4ade80' : (progress > 35 ? '#ffd166' : '#f43f5e');
        ctx.fillRect(366, 246 - pH, 24, pH);

        if (progress >= 100 || progress <= 0) {
          ended = true; cleanupListeners(); stopRunning();
          if (progress >= 100) {
            totalEarned += fish.reward;
            caughtList.push(`${fish.icon} ${fish.name}`);
            AUDIO.sfx('coin');
          } else {
            AUDIO.sfx('click');
          }
          if (round < 3) {
            round++;
            setTimeout(runFishRound, 550);
          } else {
            const finalEarn = Math.max(250, totalEarned);
            ENGINE.rewardMiniGame('fishing', totalEarned, finalEarn);
            container.innerHTML = `<div class="mg-finish"><h2>🎣 Boğaz Avı Bitti!</h2><p>${caughtList.length ? `Yakalananlar: <b>${caughtList.join(', ')}</b>` : 'Balıklar kaçtı ama temiz Boğaz havası iyi geldi!'} • Kazanç: <strong class="gold">+₺${finalEarn.toLocaleString('tr-TR')}</strong></p><div class="mg-fin-btns"><button class="btn btn-primary" id="mg-retry">🎣 Tekrar Olta At</button><button class="btn btn-secondary" id="mg-back">← Oyunlar</button></div></div>`;
            container.querySelector('#mg-retry').onclick = () => startFishingGame(container, closeModalFn);
            container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
          }
          return;
        }
        activeRaf = requestAnimationFrame(tick);
      }
      tick();
    }
    runFishRound();
  }

  // --- 8) 🏂 ULUDAĞ KAYAK & ENGEL SLALOMU (60 FPS CANVAS) ---
  function startSkiGame(container, closeModalFn) {
    stopRunning();
    container.innerHTML = `
      <div class="mg-topbar">
        <span>🏂 Mesafe: <b id="ski-dist">0m</b></span>
        <span>☕ Kakao: <b id="ski-cocoa">0</b></span>
        <span>❤️ Can: <b id="ski-hp">3</b></span>
        <button class="btn btn-xs btn-secondary" id="mg-back">← Geri</button>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
        <canvas id="ski-cv" width="420" height="280" style="width:100%;max-width:420px;border-radius:14px;border:1px solid rgba(125,211,252,0.35);background:#dbeafe;cursor:pointer;touch-action:none;"></canvas>
        <p class="modal-sub" style="margin:0;">Fare/Dokunma veya ⬅️ ➡️ tuşlarıyla çamlardan kaç, ☕ sıcak çikolata &amp; 🚩 kapıları topla!</p>
      </div>
    `;
    container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
    const cv = container.querySelector('#ski-cv');
    const ctx = cv.getContext('2d');
    const distEl = container.querySelector('#ski-dist');
    const cocoaEl = container.querySelector('#ski-cocoa');
    const hpEl = container.querySelector('#ski-hp');

    let px = 210, targetX = 210, hp = 3, dist = 0, cocoa = 0, speed = 3.2, invuln = 0;
    const objs = [];
    const trail = [];

    const moveToClient = (clientX) => {
      const rect = cv.getBoundingClientRect();
      targetX = Math.max(24, Math.min(396, ((clientX - rect.left) / rect.width) * 420));
    };
    cv.addEventListener('mousemove', e => moveToClient(e.clientX));
    cv.addEventListener('touchmove', e => { e.preventDefault(); moveToClient(e.touches[0].clientX); }, { passive: false });
    activeKeyHandler = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') targetX = Math.max(24, targetX - 34);
      else if (e.key === 'ArrowRight' || e.key === 'd') targetX = Math.min(396, targetX + 34);
    };
    window.addEventListener('keydown', activeKeyHandler);

    function loop() {
      dist += speed * 0.25;
      speed = Math.min(6.4, 3.2 + dist * 0.004);
      px += (targetX - px) * 0.18;
      if (invuln > 0) invuln--;

      if (Math.random() < 0.065) {
        const r = Math.random();
        objs.push({
          x: 24 + Math.random() * 372,
          y: 300,
          type: r < 0.62 ? 'tree' : (r < 0.85 ? 'cocoa' : 'gate')
        });
      }
      trail.push({ x: px, y: 72 });
      if (trail.length > 26) trail.shift();
      trail.forEach(t => { t.y -= speed; });

      const bg = ctx.createLinearGradient(0, 0, 0, 280);
      bg.addColorStop(0, '#e0f2fe'); bg.addColorStop(1, '#f8fafc');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 420, 280);

      ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 3;
      ctx.beginPath();
      trail.forEach((t, i) => { if (i === 0) ctx.moveTo(t.x - 5, t.y); else ctx.lineTo(t.x - 5, t.y); });
      ctx.stroke();
      ctx.beginPath();
      trail.forEach((t, i) => { if (i === 0) ctx.moveTo(t.x + 5, t.y); else ctx.lineTo(t.x + 5, t.y); });
      ctx.stroke();

      ctx.textAlign = 'center';
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i];
        o.y -= speed;
        ctx.font = o.type === 'tree' ? '26px sans-serif' : '22px sans-serif';
        ctx.fillText(o.type === 'tree' ? '🌲' : (o.type === 'cocoa' ? '☕' : '🚩'), o.x, o.y);

        if (Math.abs(o.x - px) < 22 && Math.abs(o.y - 72) < 22) {
          if (o.type === 'tree') {
            if (invuln <= 0) {
              hp--; invuln = 45; AUDIO.sfx('click');
            }
          } else {
            cocoa += (o.type === 'gate' ? 2 : 1);
            AUDIO.sfx('coin');
          }
          objs.splice(i, 1);
          continue;
        }
        if (o.y < -30) objs.splice(i, 1);
      }

      ctx.globalAlpha = invuln > 0 && Math.floor(invuln / 5) % 2 === 0 ? 0.35 : 1;
      ctx.font = '28px sans-serif';
      ctx.fillText('🏂', px, 78);
      ctx.globalAlpha = 1;
      ctx.textAlign = 'left';

      distEl.textContent = `${Math.floor(dist)}m`;
      cocoaEl.textContent = String(cocoa);
      hpEl.textContent = String(hp);

      if (hp <= 0) {
        stopRunning();
        const score = Math.floor(dist) + cocoa * 35;
        const earned = Math.max(300, Math.round(score * 2.2));
        ENGINE.rewardMiniGame('ski', score, earned);
        container.innerHTML = `<div class="mg-finish"><h2>🏂 Uludağ İnişi Tamamlandı!</h2><p><b>${Math.floor(dist)}m</b> kaydın • <b>${cocoa}</b> ☕/🚩 topladın • Kazanç: <strong class="gold">+₺${earned.toLocaleString('tr-TR')}</strong></p><div class="mg-fin-btns"><button class="btn btn-primary" id="mg-retry">🏂 Tekrar Kay</button><button class="btn btn-secondary" id="mg-back">← Oyunlar</button></div></div>`;
        container.querySelector('#mg-retry').onclick = () => startSkiGame(container, closeModalFn);
        container.querySelector('#mg-back').onclick = () => renderHub(container, closeModalFn);
        return;
      }
      activeRaf = requestAnimationFrame(loop);
    }
    loop();
  }

  return { renderHub, stopRunning };
})();

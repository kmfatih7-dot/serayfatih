/* =========================================================
   DOGALAND v3.0 — Steam-Grade Tactile Workbenches
   Categorized Kitchen Fridge, Dedicated Bar Cooler (Alcoholic
   & Non-Alcoholic), Real Mixology Pour + Shake Workbench,
   Multi-Toast, Copper Pan, Stone Oven, Barista & Live POS
   ========================================================= */

window.DOGALAND_WORKBENCHES = (() => {
  const DATA = window.DOGALAND_DATA;
  const AUDIO = window.DOGALAND_AUDIO;
  let activeInterval = null;
  let cleanupFns = [];
  let currentOpenPanel = null; // 'pos' | 'pass' | 'packer' | null
  let lastWbSig = '';
  let fridgeTab = 'breakfast';
  let barFridgeTab = 'alcohol';
  let barMenuTab = 'bar_alc';

  function stopTimer() {
    if (activeInterval) {
      clearInterval(activeInterval);
      activeInterval = null;
    }
    while (cleanupFns.length) {
      try { cleanupFns.pop()(); } catch {}
    }
  }

  function close() {
    stopTimer();
    currentOpenPanel = null;
    lastWbSig = '';
    document.getElementById('workbench-modal').classList.add('hidden');
    if (window.DOGALAND_ENGINE?.setLocalActivity) window.DOGALAND_ENGINE.setLocalActivity(null);
  }

  function open(title, subtitle, html, panelTag = null, activityLabel = null) {
    stopTimer();
    currentOpenPanel = panelTag;
    document.getElementById('wb-title').textContent = title;
    document.getElementById('wb-subtitle').textContent = subtitle || '';
    const body = document.getElementById('wb-body');
    body.innerHTML = html;
    document.getElementById('workbench-modal').classList.remove('hidden');
    const act = activityLabel || (title ? title.split('—')[0].trim().slice(0, 26) : 'Çalışıyor...');
    if (window.DOGALAND_ENGINE?.setLocalActivity) window.DOGALAND_ENGINE.setLocalActivity(act);
    return body;
  }

  function refreshIfOpen(engine) {
    if (!currentOpenPanel) return;
    const s = engine.getState();
    let sig = '';
    if (currentOpenPanel === 'pos') {
      sig = 'pos:' + s.customers.map((c) => `${c.id}:${c.state}:${c.tableId}`).join(',') + '|' + s.tables.map((t) => t.status).join('');
    } else if (currentOpenPanel === 'pass') {
      sig = 'pass:' + JSON.stringify(s.passItems) + '|' + (engine.getLocalPlayer()?.hand || '');
    } else if (currentOpenPanel === 'packer') {
      sig = 'pack:' + s.onlineOrders.map((o) => `${o.id}:${o.status}:${o.items.map((i) => i.packed ? 1 : 0).join('')}`).join(',') + '|' + (engine.getLocalPlayer()?.hand || '');
    }
    if (sig === lastWbSig) return; // ZERO swallowed clicks!
    lastWbSig = sig;
    if (currentOpenPanel === 'pos') openRegisterPOS(engine);
    else if (currentOpenPanel === 'pass') openPassCounter(engine);
    else if (currentOpenPanel === 'packer') openOnlinePacker(engine);
  }

  function calcMissingIngredientsCost(recipe, alreadyHeld) {
    let cost = 0;
    for (const id of recipe.ingredients) {
      if (id === alreadyHeld) continue;
      const ing = DATA.getIngredient(id);
      if (ing && ing.cost > 0) cost += ing.cost;
    }
    return cost;
  }

  // 1) MUTFAK BUZDOLABI & KİLER (KATEGORİLİ!)
  function openFridge(engine) {
    const tabs = [
      { id: 'breakfast', label: '🥬 Sebze & Kahvaltı' },
      { id: 'meat', label: '🥩 Et & Balık' },
      { id: 'bakery', label: '🧀 Hamur & Tatlı' },
      { id: 'cafe', label: '☕ Kafe & Meyve' },
    ];
    const items = Object.values(DATA.INGREDIENTS).filter((i) => i.category === 'kitchen' && i.sub === fridgeTab);
    const body = open(
      '🧊 Mutfak Buzdolabı & Kiler',
      'Kategoriden taze malzemeyi seç (maliyet kasadan düşer). Doğranacak ürünleri Doğrama Tahtasına götür!',
      `<div class="wb-tabs">
        ${tabs.map((t) => `<button class="tab-btn ${t.id === fridgeTab ? 'active' : ''}" data-ft="${t.id}">${t.label}</button>`).join('')}
      </div>
      <div class="fridge-grid" style="margin-top:10px;">
        ${items.map((i) => `
          <button class="fridge-btn" data-ing="${i.id}">
            <span style="font-size:26px">${i.emoji}</span>
            <span style="font-size:11.5px;font-weight:700">${i.name}</span>
            <span style="font-size:10.5px;color:var(--amber);font-weight:800">${DATA.formatTL(i.cost)}${i.chopTo ? ' • 🔪' : ''}</span>
          </button>`).join('')}
      </div>`
    );
    body.querySelectorAll('[data-ft]').forEach((b) =>
      b.addEventListener('click', () => { fridgeTab = b.dataset.ft; openFridge(engine); })
    );
    body.querySelectorAll('[data-ing]').forEach((b) =>
      b.addEventListener('click', () => {
        engine.dispatchAction({ type: 'take_ingredient', ingId: b.dataset.ing });
        AUDIO.playChop();
        close();
      })
    );
  }

  // 1B) BAR İÇECEK DOLABI & SOĞUTUCU (ALKOLLÜ + ALKOLSÜZ)
  function openBarFridge(engine) {
    const state = engine.getState();
    if (state.venueTier < 3) {
      engine.notify('Bar bölümü Seviye 3 (Neon Kokteyl Bar) ile açılır!', 'danger');
      return;
    }
    if (!state.upgrades.includes('bar_fridge_upgrade')) {
      open(
        '🧊 Bar İçecek Dolabı — Kilitli',
        'Alkollü ve alkolsüz kokteyl servisi için önce Bar İçecek Dolabını satın almalısın!',
        `<div class="wb-stage">
          <div style="font-size:52px">🧊🍸🌿</div>
          <p style="font-size:13px;color:var(--muted);text-align:center;max-width:440px;line-height:1.5;">
            Neon Bar kanadın hazır! Şimdi <strong>🏪 Yönetim → Ekipman</strong> sekmesinden
            <strong>Bar İçecek Dolabı &amp; Soğutucu (₺18.000)</strong> ekipmanını alarak alkollü içkileri ve alkolsüz mikserleri soğutucuya doldur!
          </p>
        </div>`
      );
      return;
    }

    const tabs = [
      { id: 'alcohol', label: '🍸 Alkollü İçkiler (8)' },
      { id: 'mixer', label: '🌿 Alkolsüz Mikser & Şuruplar (8)' },
    ];
    const items = Object.values(DATA.INGREDIENTS).filter((i) => i.category === 'bar_fridge' && i.sub === barFridgeTab);
    const body = open(
      '🧊 Bar İçecek Dolabı & LED Soğutucu',
      'İstediğin şişeyi eline alabilir veya doğrudan Neon Kokteyl Bar tezgahında karıştırabilirsin!',
      `<div class="wb-tabs">
        ${tabs.map((t) => `<button class="tab-btn ${t.id === barFridgeTab ? 'active' : ''}" data-bft="${t.id}">${t.label}</button>`).join('')}
      </div>
      <div class="fridge-grid" style="margin-top:10px;">
        ${items.map((i) => `
          <button class="fridge-btn ${i.alcoholic ? 'bar-alc-item' : 'bar-zero-item'}" data-bing="${i.id}">
            <span style="font-size:26px">${i.emoji}</span>
            <span style="font-size:11.5px;font-weight:700">${i.name}</span>
            <span style="font-size:10.5px;color:${i.alcoholic ? '#f472b6' : '#34d399'};font-weight:800">${DATA.formatTL(i.cost)} • ${i.alcoholic ? 'Alkollü' : 'Alkolsüz'}</span>
          </button>`).join('')}
      </div>`
    );
    body.querySelectorAll('[data-bft]').forEach((b) =>
      b.addEventListener('click', () => { barFridgeTab = b.dataset.bft; openBarFridge(engine); })
    );
    body.querySelectorAll('[data-bing]').forEach((b) =>
      b.addEventListener('click', () => {
        engine.dispatchAction({ type: 'take_ingredient', ingId: b.dataset.bing });
        AUDIO.playPour();
        close();
      })
    );
  }

  // 2) DOĞRAMA TAHTASI
  function openPrep(engine) {
    const state = engine.getState();
    const me = engine.getLocalPlayer();
    const ing = me.hand ? DATA.getIngredient(me.hand) : null;

    if (ing && ing.chopTo) {
      const target = DATA.getIngredient(ing.chopTo);
      const totalCuts = state.upgrades.includes('fast_knife') ? 5 : 8;
      let cuts = 0;

      const body = open(
        `🔪 Doğrama Tahtası: ${ing.name} → ${target.name}`,
        'Kesikli çizgilere hızlıca tıkla — hassas doğrama kalite puanını artırır!',
        `<div class="wb-stage">
          <div id="chop-area" class="wb-canvas-box" style="background:repeating-linear-gradient(90deg,#b07d4f 0,#b07d4f 24px,#9c6b3f 24px,#9c6b3f 48px);border:6px solid #5e3a1e;">
            <div style="font-size:66px;transition:transform 0.08s" id="chop-icon">${ing.emoji}</div>
            <div style="position:absolute;inset:0;display:flex;justify-content:space-evenly;pointer-events:none;">
              ${Array(totalCuts).fill('<div style="width:2px;height:100%;border-left:2px dashed rgba(255,255,255,0.35)"></div>').join('')}
            </div>
          </div>
          <div class="progress-track"><div id="chop-fill" class="progress-fill" style="width:0%"></div></div>
          <div id="chop-txt" style="font-weight:800;font-size:13px">0 / ${totalCuts} dilim</div>
        </div>`
      );
      const area = body.querySelector('#chop-area');
      const icon = body.querySelector('#chop-icon');
      const fill = body.querySelector('#chop-fill');
      const txt = body.querySelector('#chop-txt');
      area.addEventListener('click', () => {
        cuts++;
        AUDIO.playChop();
        icon.style.transform = 'scale(0.86) rotate(-10deg)';
        setTimeout(() => (icon.style.transform = ''), 80);
        fill.style.width = Math.round((cuts / totalCuts) * 100) + '%';
        txt.textContent = `${cuts} / ${totalCuts} dilim`;
        if (cuts >= totalCuts) {
          AUDIO.playDing();
          engine.dispatchAction({ type: 'set_hand', item: ing.chopTo });
          close();
        }
      });
      return;
    }

    const prepRecipes = DATA.RECIPES.filter((r) => r.station === 'prep' && state.unlockedRecipes.includes(r.id));
    const body = open(
      '🔪 Doğrama & Hazırlık Tezgahı',
      'Mutfak Dolabından 🍅 Domates, 🫑 Biber, 🍄 Mantar, 🥔 Patates, 🥓 Sucuk, 🥟 Hamur veya 🍗 Tavuk alıp buraya gel!',
      prepRecipes.length
        ? `<div class="cards-grid">${prepRecipes.map((r) => `
            <div class="item-card">
              <div style="display:flex;justify-content:space-between;">
                <strong>${r.emoji} ${r.name}</strong>
                <strong class="c-green">${DATA.formatTL(r.price)}</strong>
              </div>
              <div style="font-size:11.5px;color:var(--muted)">${r.ingredients.map((id) => DATA.getIngredient(id).emoji).join(' + ')}</div>
              <button class="btn btn-sm btn-primary" data-pr="${r.id}">🍽️ Sunumu Hazırla</button>
            </div>`).join('')}</div>`
        : `<p style="color:var(--muted);font-size:13px;">Elinde doğranabilir bir malzeme yok. Mutfak Dolabından malzeme alıp buraya tıkla.</p>`
    );
    body.querySelectorAll('[data-pr]').forEach((b) =>
      b.addEventListener('click', () => {
        const recipe = DATA.getRecipe(b.dataset.pr);
        const cost = calcMissingIngredientsCost(recipe, me.hand);
        engine.dispatchAction({ type: 'finish_dish', recipeId: recipe.id, cost, quality: 94 });
        AUDIO.playDing();
        close();
      })
    );
  }

  // 3) TOST MAKİNESİ (SUCUKLU & PASTIRMALI TOST)
  function openToaster(engine) {
    const state = engine.getState();
    const me = engine.getLocalPlayer();
    const toastRecipes = DATA.RECIPES.filter((r) => r.station === 'toaster' && state.unlockedRecipes.includes(r.id));
    const matched = toastRecipes.find((r) =>
      (r.id === 'karisik_tost' && me.hand === 'sliced_sucuk') ||
      (r.id === 'pastirmali_tost' && me.hand === 'pastirma')
    );

    if (!matched) {
      open(
        '🥪 Döküm Tost Makinesi',
        'Tost için önce temel et malzemesini hazırlamalısın!',
        `<div class="wb-stage">
          <div style="font-size:48px">🥓 ➡️ 🔪 ➡️ 🥪</div>
          <p style="font-size:13px;color:var(--muted);text-align:center;max-width:440px;line-height:1.5;">
            • <strong>Sucuklu &amp; Kaşarlı Tost:</strong> Kasap Sucuk alıp Doğrama Tahtasında dilimle, <em>Dilim Sucuk</em> ile gel!<br/>
            ${state.unlockedRecipes.includes('pastirmali_tost') ? '• <strong>Pastırmalı Bazlama Tost:</strong> Mutfak Dolabından <em>Kayseri Pastırma</em> alıp gel!' : ''}
          </p>
        </div>`
      );
      return;
    }

    const recipe = matched;
    const isPastirma = recipe.id === 'pastirmali_tost';
    const hasPro = state.upgrades.includes('pro_toaster');

    let step = 1;
    let meatFry = 0;
    let butterClicks = 0;
    let toastHeat = 15;
    let pressing = false;
    let qualityScore = 100;

    const body = open(
      `🥪 Tost Makinesi — ${recipe.name}`,
      'Her aşamayı ne kadar hassas yaparsan kalite puanı ve kazancın o kadar yüksek olur!',
      `<div class="wb-stage">
        <div class="wb-steps-pills">
          <span class="wb-pill active" id="tp-1">1. ${isPastirma ? 'Pastırma Mühürle' : 'Sucuk Kızart'}</span>
          <span class="wb-pill" id="tp-2">2. Tereyağı &amp; Dizilim</span>
          <span class="wb-pill" id="tp-3">3. Makinede Bastır</span>
          <span class="wb-pill" id="tp-4">4. Çapraz Kes</span>
        </div>
        <div id="tp-instr" style="font-size:13px;font-weight:700;color:var(--amber);">
          1. Aşama: ${isPastirma ? 'Pastırmaları' : 'Dilim sucukları'} cızırdatmak için ızgaraya 5 kez tıkla!
        </div>
        <div class="wb-canvas-box" id="tp-arena">
          <div class="toaster-press" id="tp-press">
            <div id="tp-content" style="font-size:34px;">${isPastirma ? '🥩 🥩 🥩' : '🔴 🔴 🔴'}</div>
          </div>
        </div>
        <div style="width:100%">
          <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
            <span>Ham</span><span class="c-green">✅ Altın Çıtır (%98 Kalite)</span><span class="c-red">🔥 Yanık</span>
          </div>
          <div class="gauge-track"><div id="tp-needle" class="gauge-needle" style="left:10%"></div></div>
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <button id="tp-action-btn" class="btn btn-primary hidden">🔥 Kapağı Bastır (Basılı Tut)</button>
          <button id="tp-finish-btn" class="btn btn-success hidden">🔪 Çapraz Kes &amp; Tabakla!</button>
        </div>
      </div>`
    );

    const instr = body.querySelector('#tp-instr');
    const pressEl = body.querySelector('#tp-press');
    const contentEl = body.querySelector('#tp-content');
    const needle = body.querySelector('#tp-needle');
    const holdBtn = body.querySelector('#tp-action-btn');
    const finBtn = body.querySelector('#tp-finish-btn');

    function setPill(n) {
      for (let i = 1; i <= 4; i++) {
        const el = body.querySelector(`#tp-${i}`);
        el.className = 'wb-pill ' + (i < n ? 'done' : i === n ? 'active' : '');
      }
    }

    pressEl.addEventListener('click', () => {
      if (step === 1) {
        meatFry++;
        AUDIO.playSizzle();
        needle.style.left = Math.min(55, 10 + meatFry * 9) + '%';
        if (meatFry >= 5) {
          step = 2;
          setPill(2);
          instr.textContent = '2. Aşama: Ekmeğe tereyağı sürüp eski kaşar + eti dizmek için 4 kez tıkla! 🧈🧀';
          contentEl.innerHTML = `<div class="bread-slice" id="bread-vis">🍞</div>`;
        }
      } else if (step === 2) {
        butterClicks++;
        AUDIO.playChop();
        const b = body.querySelector('#bread-vis');
        if (butterClicks === 1) b.textContent = '🍞 🧈';
        else if (butterClicks === 2) b.textContent = '🧈 🧀';
        else if (butterClicks === 3) b.textContent = isPastirma ? '🧈 🧀 🥩' : '🧈 🧀 🥓';
        else {
          step = 3;
          setPill(3);
          toastHeat = 12;
          needle.style.left = '12%';
          instr.textContent = '3. Aşama: "Kapağı Bastır"a basılı tut! İbre YEŞİL bölgedeyken çıkar!';
          holdBtn.classList.remove('hidden');
          finBtn.classList.remove('hidden');
          finBtn.textContent = '🥪 Makineden Çıkar & Kes!';
        }
      }
    });

    const onRelease = () => { pressing = false; pressEl.classList.remove('pressed'); };
    holdBtn.style.touchAction = 'none';
    holdBtn.addEventListener('contextmenu', (e) => e.preventDefault());
    holdBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); pressing = true; pressEl.classList.add('pressed'); AUDIO.playSizzle(); });
    window.addEventListener('pointerup', onRelease);
    window.addEventListener('pointercancel', onRelease);
    cleanupFns.push(() => {
      window.removeEventListener('pointerup', onRelease);
      window.removeEventListener('pointercancel', onRelease);
    });

    activeInterval = setInterval(() => {
      if (step !== 3) return;
      const rate = (hasPro ? 2.8 : 2.1) * (pressing ? 1.55 : 0.45);
      toastHeat = Math.min(100, toastHeat + rate);
      needle.style.left = toastHeat + '%';
      const b = body.querySelector('#bread-vis');
      if (b) {
        b.classList.toggle('toasted', toastHeat >= 45 && toastHeat <= 78);
        b.classList.toggle('burnt', toastHeat > 82);
      }
    }, 60);

    finBtn.addEventListener('click', () => {
      stopTimer();
      if (toastHeat >= 45 && toastHeat <= 76) qualityScore = 98;
      else if (toastHeat >= 32 && toastHeat <= 84) qualityScore = 78;
      else qualityScore = 40;

      AUDIO.playChop();
      setTimeout(() => AUDIO.playDing(), 90);
      const cost = calcMissingIngredientsCost(recipe, me.hand);
      engine.dispatchAction({ type: 'finish_dish', recipeId: recipe.id, cost, quality: qualityScore });
      close();
    });
  }

  // 4) BAKIR OCAK (MENEMEN, PATATES, MAKARNA, BURGER, SOMON, STEAK)
  function openStove(engine) {
    const state = engine.getState();
    const me = engine.getLocalPlayer();
    const recipes = DATA.RECIPES.filter((r) => r.station === 'stove' && state.unlockedRecipes.includes(r.id));

    const body = open(
      '🍳 Bakır Ocak — Sıcak Mutfak',
      `Elindeki hazır malzeme: ${me.hand ? DATA.getItemMeta(me.hand).emoji + ' ' + DATA.getItemMeta(me.hand).name : 'Yok'}`,
      `<div class="cards-grid">
        ${recipes.map((r) => {
          const prepped = r.ingredients.find((id) => DATA.getIngredient(id)?.category === 'prepped');
          const ok = !prepped || me.hand === prepped;
          return `
          <div class="item-card ${ok ? '' : 'locked'}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${r.emoji} ${r.name}</strong>
              <strong class="c-green">${DATA.formatTL(r.price)}</strong>
            </div>
            <div style="font-size:12px;color:var(--muted)">${r.ingredients.map((id) => DATA.getIngredient(id).emoji).join(' + ')}</div>
            <button class="btn btn-sm ${ok ? 'btn-primary' : 'btn-outline'}" data-st="${r.id}" ${ok ? '' : 'disabled'}>
              ${ok ? '🔥 Bakır Sahana Koy' : `Önce "${DATA.getIngredient(prepped).name}" Doğra`}
            </button>
          </div>`;
        }).join('')}
      </div>`
    );
    body.querySelectorAll('[data-st]').forEach((b) =>
      b.addEventListener('click', () => startCopperPanWorkbench(engine, DATA.getRecipe(b.dataset.st)))
    );
  }

  function startCopperPanWorkbench(engine, recipe) {
    const state = engine.getState();
    const hasTurbo = state.upgrades.includes('turbo_stove');
    const isMenemen = recipe.id === 'menemen';

    let stage = isMenemen ? 1 : 3;
    let stirs = 0;
    let eggs = 0;
    let heatLevel = 2;
    let temp = 36;
    let progress = 0;
    let goodTicks = 0;
    let totalTicks = 0;

    const body = open(
      `🍳 Bakır Sahan: ${recipe.emoji} ${recipe.name}`,
      'Ocak ateşini ayarla, karıştır ve yeşil bölgede pişirerek %100 Şef Kalitesi yakala!',
      `<div class="wb-stage">
        <div id="pan-msg" style="font-size:13px;font-weight:700;color:var(--amber);">
          ${isMenemen ? '1. Aşama: Tereyağı + Doğranmış Sebzeyi sotelemek için sahana 5 kez tıkla!' : 'Ateşi ayarla ve sahana tıklayıp karıştırarak yeşil bölgede pişir!'}
        </div>
        <div class="wb-canvas-box">
          <div class="copper-pan" id="copper-pan-btn">
            <div class="copper-pan-inner" id="copper-pan-inner">
              ${isMenemen ? '🧈 🥗' : recipe.ingredients.map((id) => DATA.getIngredient(id).emoji).join(' ')}
            </div>
          </div>
        </div>
        <div class="heat-controls">
          <button class="heat-btn" data-hl="1">🔵 Kısık Ateş</button>
          <button class="heat-btn active" data-hl="2">🟠 Orta Ateş</button>
          <button class="heat-btn" data-hl="3">🔴 Yüksek Ateş</button>
        </div>
        <div style="width:100%">
          <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">
            <span>❄️ Soğuk</span><span class="c-green">✅ İdeal Kıvam</span><span class="c-red">🔥 Yanıyor!</span>
          </div>
          <div class="gauge-track"><div id="pan-needle" class="gauge-needle" style="left:36%"></div></div>
        </div>
        <div class="progress-track"><div id="pan-prog" class="progress-fill" style="width:0%"></div></div>
        <button id="pan-plate" class="btn btn-success hidden">🍽️ Ocaktan Al &amp; Tabakla!</button>
      </div>`
    );

    const msg = body.querySelector('#pan-msg');
    const pan = body.querySelector('#copper-pan-btn');
    const inner = body.querySelector('#copper-pan-inner');
    const needle = body.querySelector('#pan-needle');
    const prog = body.querySelector('#pan-prog');
    const plateBtn = body.querySelector('#pan-plate');

    body.querySelectorAll('[data-hl]').forEach((btn) =>
      btn.addEventListener('click', () => {
        heatLevel = Number(btn.dataset.hl);
        body.querySelectorAll('[data-hl]').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
      })
    );

    pan.addEventListener('click', () => {
      AUDIO.playSizzle();
      if (stage === 1) {
        stirs++;
        progress = Math.min(28, stirs * 5.6);
        prog.style.width = Math.round(progress) + '%';
        if (stirs >= 5) {
          stage = 2;
          msg.textContent = '2. Aşama: İki yumurtayı kırmak için sahana 2 kez tıkla! 🥚';
          inner.textContent = '🧈 🥗 🥚 🥚';
        }
      } else if (stage === 2) {
        eggs++;
        AUDIO.playChop();
        progress = 28 + eggs * 9;
        prog.style.width = Math.round(progress) + '%';
        if (eggs >= 2) {
          stage = 3;
          msg.textContent = '3. Aşama: Karıştır & ateşi dengele — %100 olunca hemen tabakla!';
          inner.textContent = '🍳 🍅 🫑';
        }
      } else if (stage === 3) {
        temp = Math.max(20, temp - 11);
        progress = Math.min(100, progress + (hasTurbo ? 8 : 5.5));
      }
    });

    activeInterval = setInterval(() => {
      if (stage !== 3) return;
      const delta = heatLevel === 1 ? -0.9 : heatLevel === 2 ? 1.8 : 4.1;
      temp = Math.max(10, Math.min(100, temp + delta));
      needle.style.left = temp + '%';

      totalTicks++;
      const inGreen = temp >= (hasTurbo ? 38 : 44) && temp <= (hasTurbo ? 80 : 75);
      if (inGreen) {
        goodTicks++;
        progress += hasTurbo ? 2.7 : 1.9;
      } else if (temp > 82) {
        progress += 1.0;
        msg.textContent = '⚠️ ÇOK SICAK! Ateşi kıs veya karıştır!';
      } else {
        progress += 0.6;
      }

      if (progress >= 100) {
        progress = 100;
        prog.style.width = '100%';
        plateBtn.classList.remove('hidden');
        msg.textContent = '✨ Mis gibi kokuyor! Hemen tabakla!';
        stopTimer();
        AUDIO.playDing();
      } else {
        prog.style.width = Math.round(progress) + '%';
      }
    }, 90);

    plateBtn.addEventListener('click', () => {
      const ratio = totalTicks > 0 ? goodTicks / totalTicks : 0.85;
      const quality = Math.round(Math.max(45, Math.min(100, 55 + ratio * 45)));
      const cost = calcMissingIngredientsCost(recipe, engine.getLocalPlayer().hand);
      engine.dispatchAction({ type: 'finish_dish', recipeId: recipe.id, cost, quality });
      AUDIO.playDing();
      close();
    });
  }

  // 5) KAHVE & ÇAY BARI
  function openCoffee(engine) {
    const state = engine.getState();
    const recipes = DATA.RECIPES.filter((r) => r.station === 'coffee' && state.unlockedRecipes.includes(r.id));
    const body = open(
      '☕ Kahve & Çay Barı',
      'İçeceği seç — köpüğü taşırmadan altın çizgide durdur!',
      `<div class="cards-grid">
        ${recipes.map((r) => `
          <div class="item-card">
            <div style="display:flex;justify-content:space-between;">
              <strong>${r.emoji} ${r.name}</strong>
              <strong class="c-green">${DATA.formatTL(r.price)}</strong>
            </div>
            <button class="btn btn-sm btn-primary" data-cf="${r.id}">☕ Hazırla</button>
          </div>`).join('')}
      </div>`
    );
    body.querySelectorAll('[data-cf]').forEach((b) =>
      b.addEventListener('click', () => startPrecisionBar(engine, DATA.getRecipe(b.dataset.cf), '☕ Barista Demleme', 'İbre yeşil köpük çizgisindeyken "Tam Kıvamında Çıkar"a bas!', 'pro_espresso'))
    );
  }

  // 6) TAŞ FIRIN
  function openOven(engine) {
    const state = engine.getState();
    const me = engine.getLocalPlayer();
    if (state.venueTier < 2) { engine.notify('Taş Fırın Seviye 2\'de açılır!', 'danger'); return; }
    const recipes = DATA.RECIPES.filter((r) => r.station === 'oven' && state.unlockedRecipes.includes(r.id));
    if (!recipes.length) {
      open('🔥 Taş Fırın', 'Önce Yönetim → Tarifler sekmesinden Pide, Lahmacun, Mantar veya Pizza aç!', '<p style="color:var(--muted);font-size:13px;">Henüz açık fırın tarifi yok.</p>');
      return;
    }
    const body = open(
      '🔥 Odun Ateşli Taş Fırın',
      `Elindeki: ${me.hand ? DATA.getItemMeta(me.hand).emoji + ' ' + DATA.getItemMeta(me.hand).name : 'Yok'}`,
      `<div class="cards-grid">
        ${recipes.map((r) => {
          const prepped = r.ingredients.find((id) => DATA.getIngredient(id)?.category === 'prepped');
          const ok = !prepped || me.hand === prepped;
          return `
          <div class="item-card ${ok ? '' : 'locked'}">
            <div style="display:flex;justify-content:space-between;">
              <strong>${r.emoji} ${r.name}</strong>
              <strong class="c-green">${DATA.formatTL(r.price)}</strong>
            </div>
            <button class="btn btn-sm ${ok ? 'btn-primary' : 'btn-outline'}" data-ov="${r.id}" ${ok ? '' : 'disabled'}>
              ${ok ? '🔥 Fırına Sür' : `Önce "${DATA.getIngredient(prepped).name}" Hazırla`}
            </button>
          </div>`;
        }).join('')}
      </div>`
    );
    body.querySelectorAll('[data-ov]').forEach((b) =>
      b.addEventListener('click', () => startPrecisionBar(engine, DATA.getRecipe(b.dataset.ov), '🔥 Taş Fırın Pişirme', 'Nar gibi kızardığında (yeşil bölge) kürekle çıkar!', 'stone_oven_pro'))
    );
  }

  function startPrecisionBar(engine, recipe, title, hint, upgradeId) {
    const hasUpg = engine.getState().upgrades.includes(upgradeId);
    let pos = 0;
    let dir = 1;
    const speed = hasUpg ? 2.2 : 3.1;

    const body = open(
      `${title}: ${recipe.name}`,
      hint,
      `<div class="wb-stage">
        <div style="font-size:56px">${recipe.emoji}</div>
        <div class="gauge-track"><div id="pr-needle" class="gauge-needle" style="left:0%"></div></div>
        <button id="pr-stop" class="btn btn-primary btn-lg">✨ Tam Kıvamında Çıkar!</button>
      </div>`
    );
    const needle = body.querySelector('#pr-needle');
    activeInterval = setInterval(() => {
      pos += dir * speed;
      if (pos >= 100) { pos = 100; dir = -1; }
      if (pos <= 0) { pos = 0; dir = 1; }
      needle.style.left = pos + '%';
    }, 28);

    body.querySelector('#pr-stop').addEventListener('click', () => {
      stopTimer();
      const dist = Math.abs(pos - 58);
      const quality = dist <= (hasUpg ? 18 : 13) ? 98 : dist <= 26 ? 80 : 52;
      const cost = calcMissingIngredientsCost(recipe, engine.getLocalPlayer().hand);
      engine.dispatchAction({ type: 'finish_dish', recipeId: recipe.id, cost, quality });
      if (quality >= 90) AUDIO.playDing(); else AUDIO.playChop();
      close();
    });
  }

  // 7) NEON KOKTEYL & MOCKTAIL BAR (GERÇEK KARIŞTIRMA + SHAKER!)
  function openBar(engine) {
    const state = engine.getState();
    if (state.venueTier < 3) {
      engine.notify('Neon Kokteyl Bar Seviye 3\'te açılır!', 'danger');
      return;
    }
    if (!state.upgrades.includes('bar_fridge_upgrade')) {
      open(
        '🍸 Neon Kokteyl Bar — Bar Dolabı Gerekli!',
        'İçecekleri soğutup karıştırmak için önce Bar İçecek Dolabını satın al!',
        `<div class="wb-stage">
          <div style="font-size:52px">🧊 ➡️ 🍸</div>
          <p style="font-size:13px;color:var(--muted);text-align:center;max-width:450px;line-height:1.5;">
            Bar alanın açıldı! <strong>🏪 Yönetim → Ekipman</strong> bölümünden
            <strong>Bar İçecek Dolabı &amp; Soğutucu (₺18.000)</strong> aldığında hem <strong>Alkollü Kokteyller</strong> hem de <strong>Alkolsüz Mocktailler</strong> hazırlanabilir olacak!
          </p>
        </div>`
      );
      return;
    }

    const recipes = DATA.RECIPES.filter((r) => r.category === barMenuTab && state.unlockedRecipes.includes(r.id));
    const body = open(
      '🍸 Dogaland Neon Kokteyl & Mocktail Bar',
      'Alkollü veya Alkolsüz içecek seç — Bar Dolabından doğru şişeleri karıştırıp shakerda çalkala!',
      `<div class="wb-tabs">
        <button class="tab-btn ${barMenuTab === 'bar_alc' ? 'active' : ''}" data-bm="bar_alc">🍸 Alkollü Kokteyller</button>
        <button class="tab-btn ${barMenuTab === 'bar_zero' ? 'active' : ''}" data-bm="bar_zero">🌿 Alkolsüz Mocktailler</button>
      </div>
      <div class="cards-grid" style="margin-top:10px;">
        ${recipes.length === 0
          ? '<p style="color:var(--muted);font-size:13px;">Bu kategoride yeni tarifleri Yönetim → Tarifler sekmesinden açabilirsin.</p>'
          : recipes.map((r) => `
          <div class="item-card" style="border-color:${r.alcoholic ? 'rgba(227,93,138,0.45)' : 'rgba(52,201,151,0.45)'}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${r.emoji} ${r.name}</strong>
              <strong class="c-green">${DATA.formatTL(r.price)}</strong>
            </div>
            <div style="font-size:11.5px;color:var(--muted)">
              ${r.ingredients.map((id) => {
                const ing = DATA.getIngredient(id);
                return `${ing.emoji} ${ing.name}`;
              }).join(' + ')}
            </div>
            <button class="btn btn-sm ${r.alcoholic ? 'btn-accent' : 'btn-success'}" data-bar="${r.id}">🍸 Miksoloji Tezgahında Karıştır</button>
          </div>`).join('')}
      </div>`
    );
    body.querySelectorAll('[data-bm]').forEach((b) =>
      b.addEventListener('click', () => { barMenuTab = b.dataset.bm; openBar(engine); })
    );
    body.querySelectorAll('[data-bar]').forEach((b) =>
      b.addEventListener('click', () => startMixologyWorkbench(engine, DATA.getRecipe(b.dataset.bar)))
    );
  }

  function startMixologyWorkbench(engine, recipe) {
    const hasSpeed = engine.getState().upgrades.includes('speed_shaker');
    const goalShakes = hasSpeed ? 5 : 8;
    const reqIds = recipe.ingredients.slice();
    const poured = [];
    let mistakes = 0;
    let stage = 'pour'; // 'pour' | 'shake'
    let shakes = 0;

    // Build shelf: required ingredients + 3 distractor bottles from bar fridge
    const allBarItems = Object.values(DATA.INGREDIENTS).filter((i) => i.category === 'bar_fridge');
    const shelfIds = [...new Set(reqIds)];
    for (const candidate of allBarItems) {
      if (shelfIds.length >= 6) break;
      if (!shelfIds.includes(candidate.id)) shelfIds.push(candidate.id);
    }
    // Deterministic-friendly light shuffle
    shelfIds.sort(() => Math.random() - 0.5);

    const body = open(
      `🍸 Miksoloji: ${recipe.emoji} ${recipe.name}`,
      `${recipe.alcoholic ? 'Alkollü Kokteyl' : 'Alkolsüz Mocktail'} — Önce Bar Dolabından doğru ${reqIds.length} malzemeyi bardağa dök, sonra shaker ile çalkala!`,
      `<div class="wb-stage">
        <div class="wb-steps-pills">
          <span class="wb-pill active" id="mx-p1">1. Dolaptan Karıştır (${reqIds.length} malzeme)</span>
          <span class="wb-pill" id="mx-p2">2. Buz &amp; Shaker (${goalShakes}x)</span>
        </div>
        <div id="mx-formula" class="mix-formula">
          Tarif: ${reqIds.map((id) => {
            const ing = DATA.getIngredient(id);
            return `<span class="mix-tag" data-req="${id}">${ing.emoji} ${ing.name}</span>`;
          }).join(' + ')}
        </div>
        <div id="mx-glass" class="wb-canvas-box mix-stage">
          <div class="mix-glass-vis" id="mx-glass-vis">
            <div class="mix-liquid" id="mx-liquid" style="height:0%"></div>
            <div class="mix-glass-icon" id="mx-ic">${recipe.emoji}</div>
          </div>
          <div id="mx-status" style="font-size:12.5px;font-weight:700;color:#fde68a;margin-top:8px;">
            Aşağıdaki Bar Dolabı rafından doğru şişelere tıkla!
          </div>
        </div>
        <div id="mx-shelf" class="fridge-grid" style="width:100%;">
          ${shelfIds.map((id) => {
            const ing = DATA.getIngredient(id);
            return `<button class="fridge-btn" data-pour="${id}">
              <span style="font-size:22px">${ing.emoji}</span>
              <span style="font-size:11px;font-weight:700">${ing.name}</span>
            </button>`;
          }).join('')}
        </div>
        <div class="progress-track hidden" id="mx-prog-wrap"><div id="mx-fill" class="progress-fill" style="width:0%"></div></div>
      </div>`
    );

    const glassBox = body.querySelector('#mx-glass');
    const liquid = body.querySelector('#mx-liquid');
    const ic = body.querySelector('#mx-ic');
    const statusEl = body.querySelector('#mx-status');
    const shelfEl = body.querySelector('#mx-shelf');
    const progWrap = body.querySelector('#mx-prog-wrap');
    const fill = body.querySelector('#mx-fill');

    shelfEl.querySelectorAll('[data-pour]').forEach((btn) =>
      btn.addEventListener('click', () => {
        if (stage !== 'pour') return;
        const id = btn.dataset.pour;
        if (reqIds.includes(id) && !poured.includes(id)) {
          poured.push(id);
          AUDIO.playPour();
          btn.disabled = true;
          btn.style.opacity = '0.45';
          const tag = body.querySelector(`[data-req="${id}"]`);
          if (tag) tag.classList.add('done');
          liquid.style.height = Math.round((poured.length / reqIds.length) * 82) + '%';
          if (poured.length >= reqIds.length) {
            stage = 'shake';
            body.querySelector('#mx-p1').className = 'wb-pill done';
            body.querySelector('#mx-p2').className = 'wb-pill active';
            shelfEl.classList.add('hidden');
            progWrap.classList.remove('hidden');
            statusEl.textContent = `Harika karışım! Şimdi shaker'a hızlıca ${goalShakes} kez tıkla! 🧊`;
          }
        } else {
          mistakes++;
          AUDIO.playError();
          statusEl.textContent = '⚠️ Yanlış şişe! Yukarıdaki tarife bakarak doğru malzemeyi seç.';
        }
      })
    );

    glassBox.addEventListener('click', () => {
      if (stage !== 'shake') return;
      shakes++;
      AUDIO.playShake();
      ic.style.transform = shakes % 2 === 0 ? 'rotate(16deg) translateY(-8px)' : 'rotate(-16deg) translateY(-8px)';
      fill.style.width = Math.round((shakes / goalShakes) * 100) + '%';
      statusEl.textContent = `Çalkalanıyor... ${shakes} / ${goalShakes}`;
      if (shakes >= goalShakes) {
        AUDIO.playDing();
        const quality = Math.max(60, Math.min(100, (hasSpeed ? 100 : 96) - mistakes * 12));
        const cost = calcMissingIngredientsCost(recipe, engine.getLocalPlayer().hand);
        engine.dispatchAction({ type: 'finish_dish', recipeId: recipe.id, cost, quality });
        close();
      }
    });
  }

  // 8) KASA & KARŞILAMA POS EKRANI
  function openRegisterPOS(engine) {
    const state = engine.getState();
    const queue = state.customers.filter((c) => c.state === 'in_queue');
    const waitingBills = state.customers.filter((c) => c.state === 'waiting_bill');
    const waitingOrders = state.customers.filter((c) => c.state === 'waiting_order');
    const freeTables = state.tables.filter((t) => {
      const l = DATA.TABLE_LAYOUT.find((x) => x.id === t.id);
      return l && l.minTier <= state.venueTier && t.status === 'empty';
    });

    const body = open(
      '💳 Kasa (POS) & Müşteri Karşılama',
      'Kapıdaki müşterileri boş masa veya bar taburelerine oturt, hesapları kes ve tahsil et!',
      `<div style="display:flex;flex-direction:column;gap:14px;">
        <div class="item-card">
          <strong>🚪 Kapıda Masa Bekleyenler (${queue.length}) — Boş Yer: ${freeTables.length}</strong>
          ${queue.length === 0
            ? '<span style="font-size:12px;color:var(--muted)">Kapıda bekleyen müşteri yok.</span>'
            : queue.map((c) => `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
                <span>${c.isCritic ? '🧐 ' : c.isVip ? '👑 ' : ''}${c.name}${c.prefersBar ? ' (🍸 Bar)' : ''}</span>
                <button class="btn btn-xs btn-primary" data-seat="${c.id}" ${freeTables.length ? '' : 'disabled'}>🪑 Oturt</button>
              </div>`).join('')}
        </div>

        <div class="item-card">
          <strong>🧾 Hesap Bekleyen Masalar (${waitingBills.length})</strong>
          ${waitingBills.length === 0
            ? '<span style="font-size:12px;color:var(--muted)">Hesap isteyen masa yok.</span>'
            : waitingBills.map((c) => {
              const avgQ = Math.round(c.qualitySum / Math.max(1, c.orderItems.length));
              return `
              <div class="pos-receipt" style="margin-top:6px;">
                <div class="pos-row"><span>${c.tableId >= 9 ? `Bar ${c.tableId}` : `Masa ${c.tableId}`} (${c.name})</span><span>Kalite: %${avgQ}</span></div>
                ${c.orderItems.map((it) => `<div class="pos-row"><span>${DATA.getRecipe(it.recipeId).name}</span><span>${DATA.formatTL(DATA.getRecipe(it.recipeId).price)}</span></div>`).join('')}
                <div class="pos-row total"><span>Ara Toplam</span><span>${DATA.formatTL(c.billTotal)}</span></div>
                <button class="btn btn-sm btn-success" data-bill="${c.id}">💰 Ödemeyi Al &amp; Fiş Kes</button>
              </div>`;
            }).join('')}
        </div>

        ${waitingOrders.length > 0 ? `
          <button id="btn-pos-take-all" class="btn btn-accent">✋ Sipariş Bekleyen ${waitingOrders.length} Masanın Siparişini Onayla</button>
        ` : ''}
      </div>`,
      'pos'
    );

    body.querySelectorAll('[data-seat]').forEach((b) =>
      b.addEventListener('click', () => {
        engine.dispatchAction({ type: 'seat_customer', customerId: b.dataset.seat });
        if (engine.getLocalRole() === 'host') openRegisterPOS(engine);
      })
    );
    body.querySelectorAll('[data-bill]').forEach((b) =>
      b.addEventListener('click', () => {
        engine.dispatchAction({ type: 'collect_bill', customerId: b.dataset.bill });
        if (engine.getLocalRole() === 'host') openRegisterPOS(engine);
      })
    );
    body.querySelector('#btn-pos-take-all')?.addEventListener('click', () => {
      engine.dispatchAction({ type: 'take_all_orders' });
      if (engine.getLocalRole() === 'host') openRegisterPOS(engine);
    });
  }

  // 9) ORTAK SERVİS TEZGAHI (ÇİFT SİNERJİSİ + KALİTE KORUMA)
  function openPassCounter(engine) {
    const state = engine.getState();
    const me = engine.getLocalPlayer();
    const slots = state.passItems || [];
    const body = open(
      '🍽️ Ortak Servis & Hazırlık Tezgahı',
      'Biri hazırlayıp buraya bırakır, diğeri alıp servis ederse ❤️ +%20 Ekip Sinerjisi Bonusu kazanırsınız!',
      `<div style="margin-bottom:12px;">
        <button id="btn-pass-drop" class="btn btn-primary" ${me.hand && slots.length < 6 ? '' : 'disabled'}>
          ⬇️ Elindekini Bırak (${me.hand ? DATA.getItemMeta(me.hand).emoji + ' ' + DATA.getItemMeta(me.hand).name : 'Boş'})
        </button>
      </div>
      <div class="fridge-grid">
        ${slots.length === 0 ? '<p style="color:var(--muted);font-size:12px">Tezgah boş.</p>' : slots.map((entry, i) => {
          const itemId = typeof entry === 'string' ? entry : entry.item;
          const q = typeof entry === 'string' ? 90 : (entry.quality || 90);
          const by = typeof entry === 'string' ? '' : (entry.by === 'host' ? 'Fatih' : entry.by === 'guest' ? 'Doğa' : '');
          const m = DATA.getItemMeta(itemId);
          return `<button class="fridge-btn" data-pk="${i}">
            <span style="font-size:24px">${m.emoji}</span>
            <span style="font-size:11px">${m.name}${m.isDish ? ` (%${q})` : ''}</span>
            <span class="c-green" style="font-size:10.5px;font-weight:800">${by ? `${by} → ` : ''}Al</span>
          </button>`;
        }).join('')}
      </div>`,
      'pass'
    );
    body.querySelector('#btn-pass-drop')?.addEventListener('click', () => {
      engine.dispatchAction({ type: 'pass_drop' }); AUDIO.playChop(); close();
    });
    body.querySelectorAll('[data-pk]').forEach((b) =>
      b.addEventListener('click', () => {
        engine.dispatchAction({ type: 'pass_pick', index: Number(b.dataset.pk) }); AUDIO.playChop(); close();
      })
    );
  }

  // 10) ONLINE PAKETLEME
  function openOnlinePacker(engine) {
    const state = engine.getState();
    if (state.venueTier < 2) { engine.notify('Online Paketleme Seviye 2\'de açılır!', 'danger'); return; }
    const active = state.onlineOrders.filter((o) => o.status === 'accepted' || o.status === 'packed');
    const body = open(
      '📦 Online Sipariş Paketleme',
      'Hazırladığın yemekleri pakete koy, paket dolunca alıp sağ alttaki Kuryeye teslim et!',
      active.length === 0
        ? '<p style="color:var(--muted);font-size:13px;">Kabul edilmiş online sipariş yok. Üstteki 📱 Online Tabletinden sipariş kabul et!</p>'
        : active.map((o) => {
          const done = o.items.every((it) => it.packed);
          return `<div class="item-card" style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;"><strong>🛵 #${o.code} — ${o.customerName}</strong><span class="c-blue">${DATA.formatTL(o.totalPrice)}</span></div>
            <div style="font-size:12px;">${o.items.map((it) => `${DATA.getRecipe(it.recipeId).emoji} ${DATA.getRecipe(it.recipeId).name} ${it.packed ? '✅' : '⏳'}`).join(' • ')}</div>
            ${!done
              ? `<button class="btn btn-sm btn-primary" data-po="${o.id}">📦 Elindeki Yemeği Pakete Ekle</button>`
              : `<button class="btn btn-sm btn-success" data-tb="${o.id}">🛍️ Hazır Paketi Al</button>`}
          </div>`;
        }).join(''),
      'packer'
    );
    body.querySelectorAll('[data-po]').forEach((b) =>
      b.addEventListener('click', () => { engine.dispatchAction({ type: 'pack_online_item', orderId: b.dataset.po }); close(); })
    );
    body.querySelectorAll('[data-tb]').forEach((b) =>
      b.addEventListener('click', () => { engine.dispatchAction({ type: 'take_online_bag', orderId: b.dataset.tb }); AUDIO.playDing(); close(); })
    );
  }

  return {
    close, refreshIfOpen, openFridge, openBarFridge, openPrep, openToaster, openStove, openCoffee, openOven, openBar,
    openRegisterPOS, openPassCounter, openOnlinePacker,
  };
})();

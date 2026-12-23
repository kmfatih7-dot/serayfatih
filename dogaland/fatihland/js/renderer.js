/* =========================================================
   DOGALAND v3.0 — Steam-Grade HiDPI Canvas 2D Bistro & Night Bar Renderer
   Offscreen-cached architecture, subway backsplash + hanging copper pans,
   glass-door LED Bar Fridge, Bar Stools, Served Dishes on Tables,
   Floor Spills, Food Critic & Midnight Neon Bar Lighting Cycle
   ========================================================= */

window.DOGALAND_RENDERER = (() => {
  const DATA = window.DOGALAND_DATA;
  const WORLD_W = 1020;
  const WORLD_H = 620;

  let canvas = null;
  let ctx = null;
  let scale = 1;
  let particles = [];
  let floats = [];
  let tapRipples = [];
  const snowFlakes = Array.from({ length: 34 }, () => ({
    x: Math.random() * 1140,
    y: Math.random() * 680,
    r: 1.1 + Math.random() * 1.9,
    vy: 14 + Math.random() * 20,
    vx: -8 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.22 + Math.random() * 0.32,
  }));
  let emotes = [];

  // Offscreen static background cache (rebuilt only on venueTier change)
  let bgCanvas = null;
  let bgCtx = null;
  let cachedBgTier = -1;

  let fpsFrames = 0;
  let fpsTimer = 0;
  let currentFps = 60;

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d', { alpha: false });
    bgCanvas = document.createElement('canvas');
    bgCanvas.width = WORLD_W;
    bgCanvas.height = WORLD_H;
    bgCtx = bgCanvas.getContext('2d');
    cachedBgTier = -1;
    particles = [];
    floats = [];
    emotes = [];

    resize();
    for (let i = 0; i < 24; i++) {
      if (particles.length > 110) particles.shift();
        particles.push({
        kind: 'mote',
        x: Math.random() * WORLD_W,
        y: 230 + Math.random() * 360,
        vx: 4 + Math.random() * 6,
        vy: -2 + Math.random() * 4,
        r: 1.2 + Math.random() * 1.6,
        a: 0.14 + Math.random() * 0.24,
      });
    }
  }

  function resize() {
    if (!canvas) return;
    const wrap = canvas.parentElement;
    const isMob = window.innerWidth <= 900;
    const maxW = Math.max(240, wrap.clientWidth - (isMob ? 8 : 24));
    const maxH = Math.max(170, wrap.clientHeight - (isMob ? 56 : 76));
    scale = Math.min(maxW / WORLD_W, maxH / WORLD_H, 1.15);
    const dpr = Math.min(window.devicePixelRatio || 1, isMob ? 1.5 : 2);
    canvas.style.width = Math.round(WORLD_W * scale) + 'px';
    canvas.style.height = Math.round(WORLD_H * scale) + 'px';
    canvas.width = Math.round(WORLD_W * scale * dpr);
    canvas.height = Math.round(WORLD_H * scale * dpr);
    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
  }

  function clientToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * WORLD_W,
      y: ((clientY - rect.top) / rect.height) * WORLD_H,
    };
  }

  function spawnTapRipple(x, y) {
    tapRipples.push({ x, y, life: 0.48, maxLife: 0.48 });
    if (tapRipples.length > 6) tapRipples.shift();
  }

  function spawnFloat(x, y, text, color = '#4ade80') {
    if (floats.length > 26) floats.shift();
    floats.push({ x, y, text, color, life: 1.45, maxLife: 1.45 });
  }

  function spawnEmote(role, emoji) {
    if (emotes.length > 10) emotes.shift();
    emotes.push({ role, emoji, life: 2.2, maxLife: 2.2 });
  }

  function spawnSteam(x, y, color = 'rgba(255,250,240,0.45)') {
    if (particles.length > 80) return;
    particles.push({
      kind: 'steam',
      x: x + (Math.random() - 0.5) * 22,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: -18 - Math.random() * 16,
      r: 4 + Math.random() * 5,
      life: 1.1,
      maxLife: 1.1,
      color,
    });
  }

  function rrectOn(c, x, y, w, h, r) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  }
  function rrect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function rebuildStaticBg(tier) {
    if (!bgCtx) return;
    cachedBgTier = tier;
    const c = bgCtx;
    const hasBar = tier >= 3;

    // --- 1. KITCHEN FLOOR (Warm cream & stone checkered ceramic) ---
    c.fillStyle = '#e8dfd0';
    c.fillRect(0, 0, WORLD_W, 236);
    for (let y = 20; y < 236; y += 32) {
      for (let x = 0; x < (hasBar ? 736 : WORLD_W); x += 32) {
        if (((x / 32) + Math.floor(y / 32)) % 2 === 0) {
          c.fillStyle = 'rgba(196, 178, 152, 0.25)';
          c.fillRect(x, y, 32, 32);
        }
      }
    }
    c.strokeStyle = 'rgba(120, 96, 72, 0.16)';
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 0; x <= WORLD_W; x += 32) { c.moveTo(x, 20); c.lineTo(x, 236); }
    for (let y = 20; y <= 236; y += 32) { c.moveTo(0, y); c.lineTo(WORLD_W, y); }
    c.stroke();

    // Kitchen Subway Backsplash Wall + Copper Hanging Rail
    const wallGrad = c.createLinearGradient(0, 0, 0, 22);
    wallGrad.addColorStop(0, '#3a261c');
    wallGrad.addColorStop(1, '#5e3d2c');
    c.fillStyle = wallGrad;
    c.fillRect(0, 0, WORLD_W, 22);
    c.fillStyle = '#c97a40';
    c.fillRect(20, 8, 690, 3);
    // Subtle hanging copper accents
    for (let hx = 60; hx < 680; hx += 95) {
      c.fillStyle = '#e5a94c';
      c.beginPath(); c.arc(hx, 14, 4, 0, Math.PI * 2); c.fill();
    }

    // --- 2. NEON BAR WING FLOOR (Tier 3+) ---
    if (hasBar) {
      const barGrad = c.createLinearGradient(736, 0, WORLD_W, 236);
      barGrad.addColorStop(0, '#1f1329');
      barGrad.addColorStop(1, '#120a1c');
      c.fillStyle = barGrad;
      c.fillRect(736, 0, WORLD_W - 736, 236);
      // Subtle slate marble tile lines in bar
      c.strokeStyle = 'rgba(192, 132, 252, 0.12)';
      c.beginPath();
      for (let x = 736; x <= WORLD_W; x += 36) { c.moveTo(x, 22); c.lineTo(x, 236); }
      for (let y = 22; y <= 236; y += 36) { c.moveTo(736, y); c.lineTo(WORLD_W, y); }
      c.stroke();
      // Glowing neon divider strip
      c.fillStyle = '#a855f7';
      c.fillRect(734, 0, 4, 236);
      c.fillStyle = 'rgba(236, 72, 153, 0.35)';
      c.fillRect(738, 0, 6, 236);
    }

    // --- 3. DINING ROOM (Rich Honey-Oak Wood Planks with Grain) ---
    const woodGrad = c.createLinearGradient(0, 236, 0, WORLD_H);
    woodGrad.addColorStop(0, '#8f5d3c');
    woodGrad.addColorStop(0.5, '#7c4d2f');
    woodGrad.addColorStop(1, '#653c23');
    c.fillStyle = woodGrad;
    c.fillRect(0, 236, WORLD_W, WORLD_H - 236);

    c.strokeStyle = 'rgba(38, 19, 8, 0.28)';
    c.lineWidth = 1.2;
    c.beginPath();
    for (let y = 236; y < WORLD_H; y += 24) {
      c.moveTo(0, y); c.lineTo(WORLD_W, y);
      const offset = ((y / 24) % 2) * 68;
      for (let x = offset; x < WORLD_W; x += 136) {
        c.moveTo(x, y); c.lineTo(x, y + 24);
      }
    }
    c.stroke();

    // Kitchen-to-Dining Wood Molding
    c.fillStyle = '#472c1c';
    c.fillRect(0, 230, WORLD_W, 8);
    c.fillStyle = 'rgba(255, 224, 178, 0.22)';
    c.fillRect(0, 230, WORLD_W, 2);

    // Woven Bistro Rugs (festive crimson & gold + expanded wings for Lv.5, Lv.7, Lv.9-10!)
    drawRugOn(c, 68, 266, 510, 134, '#991b1b', '#fbbf24');
    if (tier >= 3) {
      drawRugOn(c, 110, 430, 620, 128, '#14532d', '#f59e0b');
    }
    if (tier >= 5) {
      // Lv.5+ Canlı Caz Sahnesi (Live Jazz Stage corner)
      rrectOn(c, 14, 424, 86, 114, 14);
      c.fillStyle = 'rgba(88, 28, 135, 0.55)'; c.fill();
      c.strokeStyle = '#f59e0b'; c.lineWidth = 2; c.stroke();
      c.font = '22px serif'; c.textAlign = 'center';
      c.fillText('🎷', 57, 474);
      c.fillStyle = '#fde68a'; c.font = '800 9px "Plus Jakarta Sans", sans-serif';
      c.fillText('CAZ SAHNE', 57, 498);
    }
    if (tier >= 7) {
      // Lv.7+ Kış Bahçesi Şöminesi (Cozy Fireplace on right wall)
      rrectOn(c, 1006, 310, 96, 98, 14);
      c.fillStyle = '#451a03'; c.fill();
      c.strokeStyle = '#f59e0b'; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = '#ea580c';
      c.beginPath(); c.arc(1054, 362, 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fde047';
      c.beginPath(); c.arc(1054, 364, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fef3c7'; c.font = '800 8.5px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center';
      c.fillText('🔥 ŞÖMİNE', 1054, 396);
    }
    if (tier >= 9) {
      // Lv.9-10 Michelin & Gold Gala Border Trim
      c.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      c.lineWidth = 3;
      c.strokeRect(8, 240, WORLD_W - 16, WORLD_H - 254);
    }

    // Storefront Glass Windows (Bottom Border Left & Right)
    c.fillStyle = '#332016';
    c.fillRect(0, WORLD_H - 12, WORLD_W, 12);
    c.fillStyle = 'rgba(147, 197, 253, 0.35)';
    c.fillRect(42, WORLD_H - 10, 360, 6);
    c.fillRect(618, WORLD_H - 10, 195, 6);

    // Potted Olive Plants
    drawPlantOn(c, 30, 268);
    drawPlantOn(c, 988, 268);
    drawPlantOn(c, 30, 574);

    // Entrance Welcome Mat
    rrectOn(c, 444, 584, 132, 30, 8);
    c.fillStyle = '#7c2d23';
    c.fill();
    c.strokeStyle = '#e5a94c';
    c.lineWidth = 2.5;
    c.stroke();
    c.fillStyle = '#fde68a';
    c.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
    c.textAlign = 'center';
    c.fillText('DOGALAND', 510, 603);

    // Courier Pickup Window
    const hasOnline = tier >= 2;
    c.save();
    c.globalAlpha = hasOnline ? 1 : 0.38;
    rrectOn(c, 836, 546, 168, 58, 12);
    c.fillStyle = hasOnline ? 'rgba(14, 116, 144, 0.38)' : 'rgba(71, 85, 105, 0.25)';
    c.fill();
    c.setLineDash([6, 4]);
    c.strokeStyle = hasOnline ? '#38bdf8' : '#64748b';
    c.lineWidth = 2;
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#e0f2fe';
    c.font = '800 11px "Plus Jakarta Sans", sans-serif';
    c.textAlign = 'center';
    c.fillText('🛵 KURYE TESLİM', 920, 570);
    c.fillStyle = '#bae6fd';
    c.font = '600 10px "Plus Jakarta Sans", sans-serif';
    c.fillText(hasOnline ? 'Hazır paketi buraya ver' : 'Seviye 2\'de açılır', 920, 588);
    c.restore();

    // Velvet Rope Stanchions
    c.strokeStyle = '#b91c1c';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(435, 530); c.lineTo(435, 470);
    c.moveTo(585, 530); c.lineTo(585, 470);
    c.stroke();
    [[435, 530], [435, 470], [585, 530], [585, 470]].forEach(([px, py]) => {
      c.fillStyle = '#f59e0b';
      c.beginPath(); c.arc(px, py, 5, 0, Math.PI * 2); c.fill();
    });

    // --- 4. CACHED STATIC HOLIDAY DECORATIONS (0 per-frame cost on mobile!) ---
    c.save();
    c.strokeStyle = 'rgba(21, 128, 61, 0.58)';
    c.lineWidth = 4.5;
    c.beginPath(); c.moveTo(16, 233); c.lineTo(WORLD_W - 16, 233); c.stroke();
    c.strokeStyle = 'rgba(255, 240, 200, 0.26)';
    c.lineWidth = 1.2;
    for (const baseY of [8, 233]) {
      c.beginPath();
      for (let x = 20; x <= WORLD_W - 20; x += 40) {
        const sag = Math.sin(((x - 20) / 40) * Math.PI) * 6;
        if (x === 20) c.moveTo(x, baseY);
        else c.quadraticCurveTo(x - 20, baseY + 6 + sag * 0.35, x, baseY);
      }
      c.stroke();
    }
    for (const [wx, wy] of [[146, 232], [568, 232], [734, 232], [428, 594], [592, 594]]) {
      c.strokeStyle = '#15803d'; c.lineWidth = 5;
      c.beginPath(); c.arc(wx, wy, 9, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#22c55e'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(wx, wy, 9, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#ef4444';
      c.beginPath(); c.arc(wx, wy - 9, 3.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fde047';
      c.beginPath(); c.arc(wx - 7, wy + 2, 1.8, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(wx + 7, wy + 2, 1.8, 0, Math.PI * 2); c.fill();
    }
    for (const [tx, ty, sc] of [[46, WORLD_H - 46, 1.05], [WORLD_W - 46, WORLD_H - 46, 0.95]]) {
      c.save(); c.translate(tx, ty); c.scale(sc, sc);
      const glow = c.createRadialGradient(0, -18, 4, 0, -18, 44);
      glow.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
      glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      c.fillStyle = glow; c.beginPath(); c.arc(0, -18, 44, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#5c3a21'; c.fillRect(-5, 6, 10, 12);
      for (const L of [{ y: 10, w: 28, h: 22, col: '#14532d' }, { y: -4, w: 23, h: 20, col: '#166534' }, { y: -18, w: 17, h: 18, col: '#15803d' }]) {
        c.fillStyle = L.col;
        c.beginPath(); c.moveTo(0, L.y - L.h); c.lineTo(-L.w, L.y); c.lineTo(L.w, L.y); c.closePath(); c.fill();
        c.strokeStyle = '#052e16'; c.lineWidth = 1.2; c.stroke();
      }
      c.font = '16px serif'; c.textAlign = 'center'; c.fillText('⭐', 0, -34);
      rrectOn(c, -22, 10, 12, 10, 2); c.fillStyle = '#dc2626'; c.fill();
      c.fillStyle = '#fde047'; c.fillRect(-17, 10, 2, 10); c.fillRect(-22, 14, 12, 2);
      rrectOn(c, 10, 11, 13, 9, 2); c.fillStyle = '#2563eb'; c.fill();
      c.fillStyle = '#f8fafc'; c.fillRect(15.5, 11, 2, 9); c.fillRect(10, 14.5, 13, 2);
      c.restore();
    }
    c.globalAlpha = 0.55; c.fillStyle = '#e0f2fe';
    rrectOn(c, 44, WORLD_H - 11, 356, 4, 2); c.fill();
    rrectOn(c, 620, WORLD_H - 11, 192, 4, 2); c.fill();
    c.restore();
  }

  function drawRugOn(c, x, y, w, h, mainColor, borderColor) {
    c.save();
    c.globalAlpha = 0.34;
    rrectOn(c, x, y, w, h, 14);
    c.fillStyle = mainColor; c.fill();
    c.strokeStyle = borderColor; c.lineWidth = 3; c.stroke();
    rrectOn(c, x + 8, y + 8, w - 16, h - 16, 10);
    c.lineWidth = 1; c.stroke();
    c.restore();
  }

  function drawPlantOn(c, x, y) {
    c.fillStyle = 'rgba(0,0,0,0.32)';
    c.beginPath(); c.ellipse(x, y + 8, 16, 8, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#b4532a';
    c.beginPath(); c.arc(x, y, 13, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3f2818';
    c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill();
    const leaves = [[-9, -6], [9, -5], [0, -11], [-7, 6], [8, 6], [0, 0]];
    leaves.forEach(([lx, ly], idx) => {
      c.fillStyle = idx % 2 === 0 ? '#2f855a' : '#48bb78';
      c.beginPath();
      c.ellipse(x + lx, y + ly, 7, 4.5, idx * 0.8, 0, Math.PI * 2);
      c.fill();
    });
  }

  function render(state, localRole, nearestTarget, timeSec, dt) {
    if (!ctx) return;

    fpsFrames++;
    fpsTimer += dt;
    if (fpsTimer >= 1.0) {
      currentFps = Math.round(fpsFrames / fpsTimer);
      fpsFrames = 0;
      fpsTimer = 0;
    }

    if (cachedBgTier !== state.venueTier) rebuildStaticBg(state.venueTier);

    // 1. Static cached architecture
    ctx.drawImage(bgCanvas, 0, 0, WORLD_W, WORLD_H);

    // Animated Neon Bar sign (Tier 3+) — lightweight glow on mobile for locked 60fps
    if (state.venueTier >= 3) {
      const isLate = state.clockMinutes >= 22 * 60;
      const neonTxt = isLate ? '🌙 DOGALAND NIGHT BAR • OPEN LATE' : '★ DOGALAND COCKTAIL BAR ★';
      ctx.save();
      ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      if (window.innerWidth <= 900) {
        ctx.fillStyle = isLate ? 'rgba(6, 182, 212, 0.35)' : 'rgba(236, 72, 153, 0.35)';
        ctx.fillText(neonTxt, 876, 21);
      } else {
        ctx.shadowColor = isLate ? '#06b6d4' : '#ec4899';
        ctx.shadowBlur = 14 + Math.sin(timeSec * 5) * 4;
      }
      ctx.fillStyle = isLate ? '#67e8f9' : '#f9a8d4';
      ctx.fillText(neonTxt, 876, 20);
      ctx.restore();
    }

    // 1b. Tap-to-walk floor ripples
    for (let i = tapRipples.length - 1; i >= 0; i--) {
      const rp = tapRipples[i];
      rp.life -= dt;
      if (rp.life <= 0) { tapRipples.splice(i, 1); continue; }
      const p = 1 - rp.life / rp.maxLife;
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.72;
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, 7 + p * 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Floor Spills
    drawSpills(state, nearestTarget, timeSec);

    // 3. Stations (including Bar Fridge!)
    drawStations(state, nearestTarget, timeSec);

    // 4. Dining Tables & Bar Stools (with served dishes!)
    drawTables(state, nearestTarget, timeSec);

    // 5. Waiting & Seated Customers
    drawCustomers(state, timeSec);

    // 5b. Living Human Staff & Mothers (Gülsemin Hn. & Nurten Hn.)
    drawStaffNpcs(state, timeSec);

    // 6. Courier Scooter
    drawCourier(state, timeSec);

    // 7. Players (Fatih & Doğa) sorted by Y
    const playersToDraw = [];
    if (state.players.host.active || localRole === 'host') {
      playersToDraw.push({ role: 'host', p: state.players.host });
    }
    if (state.players.guest.active || localRole === 'guest') {
      playersToDraw.push({ role: 'guest', p: state.players.guest });
    }
    playersToDraw.sort((a, b) => a.p.y - b.p.y);
    for (const item of playersToDraw) drawPlayer(item.p, item.role, timeSec);

    // 8. Particles & Time-of-Day / Midnight Bar Lighting
    updateAndDrawParticles(state, dt);
    drawLightingOverlay(state, timeSec);
    drawHolidayAmbience(dt, timeSec);

    // 9. Floats & Emotes
    drawFloatsAndEmotes(state, dt);
  }

  function drawSpills(state, nearestTarget, t) {
    for (const sp of state.spills || []) {
      const isNear = nearestTarget && nearestTarget.kind === 'spill' && nearestTarget.data.id === sp.id;
      ctx.save();
      ctx.fillStyle = sp.kind === 'drink' ? 'rgba(236, 72, 153, 0.55)' : 'rgba(92, 51, 23, 0.65)';
      ctx.beginPath();
      ctx.ellipse(sp.x, sp.y, 20 + Math.sin(t * 3) * 1.2, 11, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isNear ? '#ffd166' : 'rgba(255,255,255,0.45)';
      ctx.lineWidth = isNear ? 2.5 : 1.5;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💧 Temizle', sp.x, sp.y - 14);
      ctx.restore();
    }
  }

  function drawStations(state, nearestTarget, t) {
    for (const st of DATA.STATIONS) {
      const tierLocked = st.requiresTier && state.venueTier < st.requiresTier;
      const upgLocked = st.requiresUpgrade && !state.upgrades.includes(st.requiresUpgrade);
      const locked = tierLocked || upgLocked;
      const isNear = nearestTarget && nearestTarget.kind === 'station' && nearestTarget.data.id === st.id;

      ctx.save();
      if (tierLocked) ctx.globalAlpha = 0.35;
      else if (upgLocked) ctx.globalAlpha = 0.65;

      rrect(st.x, st.y + 6, st.w, st.h, 11);
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.fill();

      rrect(st.x, st.y, st.w, st.h, 11);
      if (st.type === 'fridge') {
        const g = ctx.createLinearGradient(st.x, st.y, st.x, st.y + st.h);
        g.addColorStop(0, '#f1f5f9'); g.addColorStop(1, '#94a3b8');
        ctx.fillStyle = g;
      } else if (st.type === 'bar_fridge') {
        const g = ctx.createLinearGradient(st.x, st.y, st.x, st.y + st.h);
        g.addColorStop(0, upgLocked ? '#334155' : '#0c4a6e');
        g.addColorStop(1, upgLocked ? '#1e293b' : '#082f49');
        ctx.fillStyle = g;
      } else if (st.type === 'prep') ctx.fillStyle = '#c08552';
      else if (st.type === 'toaster') ctx.fillStyle = '#3f3f46';
      else if (st.type === 'stove') ctx.fillStyle = '#27272a';
      else if (st.type === 'oven') ctx.fillStyle = '#7c2d12';
      else if (st.type === 'coffee') ctx.fillStyle = '#5c3317';
      else if (st.type === 'bar') {
        const g = ctx.createLinearGradient(st.x, st.y, st.x + st.w, st.y + st.h);
        g.addColorStop(0, '#3b0764'); g.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = g;
      } else if (st.type === 'register') ctx.fillStyle = '#4a3222';
      else if (st.type === 'pass') ctx.fillStyle = '#cbd5e1';
      else if (st.type === 'sink') ctx.fillStyle = '#0369a1';
      else ctx.fillStyle = '#065f46';

      ctx.fill();
      ctx.lineWidth = isNear ? 3 : 2;
      ctx.strokeStyle = isNear ? '#ffd166' : (st.type === 'bar_fridge' && !locked ? '#38bdf8' : 'rgba(255,255,255,0.22)');
      if (upgLocked && !tierLocked) ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      drawStationDetails(st, state, t, locked, upgLocked);

      ctx.fillStyle = 'rgba(20, 15, 12, 0.82)';
      rrect(st.x + 5, st.y + st.h - 19, st.w - 10, 16, 5);
      ctx.fill();
      ctx.fillStyle = upgLocked && !tierLocked ? '#fde68a' : '#fff6ea';
      ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      const lbl = tierLocked ? `🔒 Lv.${st.requiresTier} ${st.name}` : upgLocked ? '🛒 Bar Dolabı Al' : st.name;
      ctx.fillText(lbl, st.x + st.w / 2, st.y + st.h - 8);

      ctx.restore();
    }
  }

  function drawStationDetails(st, state, t, locked, upgLocked) {
    const cx = st.x + st.w / 2;
    const cy = st.y + 24;

    if (st.type === 'fridge') {
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, st.y + 6); ctx.lineTo(cx, st.y + 44); ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.fillRect(cx - 8, st.y + 14, 3, 18);
      ctx.fillRect(cx + 5, st.y + 14, 3, 18);
    } else if (st.type === 'bar_fridge') {
      // Glass-door LED Bar Cooler with visible chilled bottles!
      rrect(st.x + 9, st.y + 7, st.w - 18, 40, 6);
      ctx.fillStyle = upgLocked ? 'rgba(15, 23, 42, 0.7)' : 'rgba(56, 189, 248, 0.22)';
      ctx.fill();
      ctx.strokeStyle = upgLocked ? '#64748b' : '#7dd3fc';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (!locked) {
        const cols = ['#f472b6', '#38bdf8', '#fbbf24', '#34d399', '#c084fc'];
        cols.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(st.x + 15 + i * 11, st.y + 13, 7, 13);
          ctx.fillStyle = i % 2 === 0 ? '#a7f3d0' : '#fde68a';
          ctx.fillRect(st.x + 15 + i * 11, st.y + 30, 7, 12);
        });
      }
    } else if (st.type === 'prep') {
      rrect(st.x + 12, st.y + 9, st.w - 24, 32, 5);
      ctx.fillStyle = '#e6be8a'; ctx.fill();
      ctx.strokeStyle = '#8b5a2b'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(cx - 14, cy - 3, 24, 6);
      ctx.fillStyle = '#1f2937'; ctx.fillRect(cx + 10, cy - 3, 10, 6);
    } else if (st.type === 'toaster') {
      rrect(st.x + 16, st.y + 8, st.w - 32, 34, 6);
      ctx.fillStyle = '#18181b'; ctx.fill();
      ctx.strokeStyle = '#71717a'; ctx.lineWidth = 2; ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#52525b';
        ctx.fillRect(st.x + 22, st.y + 14 + i * 6, st.w - 44, 2);
      }
      ctx.fillStyle = '#fb923c';
      ctx.beginPath(); ctx.arc(st.x + st.w - 22, st.y + 13, 3, 0, Math.PI * 2); ctx.fill();
      if (Math.random() < 0.04) spawnSteam(cx, st.y + 12, 'rgba(255,230,200,0.35)');
    } else if (st.type === 'stove') {
      [cx - 24, cx + 24].forEach((bx, idx) => {
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(bx, cy, 15, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = idx === 0 ? '#f97316' : '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, cy, 10 + Math.sin(t * 10 + idx) * 1.2, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#d97736';
        ctx.beginPath(); ctx.arc(bx, cy, 7, 0, Math.PI * 2); ctx.fill();
      });
      if (Math.random() < 0.06) spawnSteam(cx - 24, cy - 6);
    } else if (st.type === 'oven') {
      ctx.fillStyle = '#431407';
      ctx.beginPath(); ctx.arc(cx, st.y + 40, 26, Math.PI, 0); ctx.fill();
      if (!locked) {
        const fireGrad = ctx.createRadialGradient(cx, st.y + 34, 3, cx, st.y + 34, 22);
        fireGrad.addColorStop(0, '#fef08a');
        fireGrad.addColorStop(0.5, '#f97316');
        fireGrad.addColorStop(1, 'rgba(124,45,18,0)');
        ctx.fillStyle = fireGrad;
        ctx.beginPath(); ctx.arc(cx, st.y + 34, 20 + Math.sin(t * 9) * 2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (st.type === 'coffee') {
      rrect(cx - 26, st.y + 8, 52, 32, 6);
      ctx.fillStyle = '#b45309'; ctx.fill();
      ctx.fillStyle = '#fde68a'; ctx.fillRect(cx - 18, st.y + 13, 36, 7);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(cx - 10, st.y + 30, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 10, st.y + 30, 5, 0, Math.PI * 2); ctx.fill();
      if (Math.random() < 0.05) spawnSteam(cx, st.y + 10);
    } else if (st.type === 'bar') {
      const bottleColors = ['#f472b6', '#38bdf8', '#fbbf24', '#34d399', '#c084fc'];
      bottleColors.forEach((col, i) => {
        const bx = st.x + 14 + i * 25;
        ctx.fillStyle = col;
        rrect(bx, st.y + 13, 12, 26, 4); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(bx + 3, st.y + 17, 3, 13);
      });
    } else if (st.type === 'register') {
      rrect(st.x + 18, st.y + 7, 46, 26, 5);
      ctx.fillStyle = '#0f172a'; ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(st.x + 22, st.y + 11, 38, 16);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(st.x + 95, st.y + 22, 8, Math.PI, 0); ctx.fill();
      const qCount = state.customers.filter((c) => c.state === 'in_queue').length;
      if (qCount > 0) {
        ctx.fillStyle = '#ef476f';
        ctx.beginPath(); ctx.arc(st.x + st.w - 14, st.y + 12, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(qCount), st.x + st.w - 14, st.y + 16);
      }
    } else if (st.type === 'pass') {
      (state.passItems || []).forEach((entry, idx) => {
        const itemId = typeof entry === 'string' ? entry : entry.item;
        const m = DATA.getItemMeta(itemId);
        const px = st.x + 20 + idx * 26;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(px, st.y + 20, 11, 0, Math.PI * 2); ctx.fill();
        ctx.font = '15px serif'; ctx.textAlign = 'center';
        ctx.fillText(m.emoji, px, st.y + 25);
      });
    } else if (st.type === 'sink') {
      rrect(st.x + 14, st.y + 8, st.w - 28, 26, 6);
      ctx.fillStyle = '#7dd3fc'; ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.arc(cx - 8, st.y + 20, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 8, st.y + 18, 4, 0, Math.PI * 2); ctx.fill();
    } else if (st.type === 'pack') {
      ctx.font = '22px serif'; ctx.textAlign = 'center';
      ctx.fillText('📦', cx, st.y + 28);
    }
  }

  function drawTables(state, nearestTarget, t) {
    for (const layout of DATA.TABLE_LAYOUT) {
      const tbl = state.tables.find((x) => x.id === layout.id);
      const locked = state.venueTier < layout.minTier;
      const isNear = nearestTarget && nearestTarget.kind === 'table' && nearestTarget.data.id === layout.id;
      const cust = tbl?.customerId ? state.customers.find((c) => c.id === tbl.customerId) : null;

      ctx.save();
      if (locked) ctx.globalAlpha = 0.2;

      if (layout.isBarSeat) {
        // Velvet Bar Stool & Cocktail Counter Spot
        const cx = layout.x + 28;
        const cy = layout.y + 26;
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.arc(cx, cy + 5, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2e1065';
        ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = isNear ? 3 : 2;
        ctx.strokeStyle = isNear ? '#ffd166' : '#ec4899';
        ctx.stroke();
        ctx.fillStyle = '#a21caf';
        ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fbcfe8';
        ctx.font = '800 9px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`B${layout.id}`, cx, cy + 3);
        if (tbl?.status === 'dirty') {
          ctx.font = '15px serif'; ctx.fillText('🍸', cx, cy + 6);
        } else if (cust) {
          const served = cust.orderItems.filter((it) => it.served);
          if (served.length) {
            ctx.font = '15px serif';
            ctx.fillText(DATA.getRecipe(served[0].recipeId).emoji, cx + 18, cy - 12);
          }
        }
        ctx.restore();
        continue;
      }

      const x = layout.x, y = layout.y, w = 104, h = 76;

      // Wooden Chairs (2 chairs at Lv.1, 4 chairs at Lv.2+ for couples & groups!)
      ctx.fillStyle = '#4a2e1b';
      rrect(x - 16, y + 20, 18, 34, 6); ctx.fill();
      rrect(x + w - 2, y + 20, 18, 34, 6); ctx.fill();
      if (state.venueTier >= 2) {
        rrect(x + 34, y - 14, 36, 16, 6); ctx.fill();
        rrect(x + 34, y + h - 2, 36, 16, 6); ctx.fill();
      }

      // Drop Shadow
      rrect(x + 2, y + 8, w, h, 16);
      ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fill();

      // Tabletop
      const tg = ctx.createLinearGradient(x, y, x, y + h);
      tg.addColorStop(0, '#cc9f70'); tg.addColorStop(1, '#9a6c40');
      rrect(x, y, w, h, 16);
      ctx.fillStyle = tg; ctx.fill();
      ctx.lineWidth = isNear ? 3.5 : 3;
      ctx.strokeStyle = isNear ? '#ffd166' : '#5e3b22';
      ctx.stroke();

      // Festive Red & Gold Holiday Table Runner
      ctx.fillStyle = 'rgba(185, 28, 28, 0.82)';
      ctx.fillRect(x + 36, y + 4, 32, h - 8);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.72)';
      ctx.fillRect(x + 38, y + 4, 2, h - 8);
      ctx.fillRect(x + 64, y + 4, 2, h - 8);

      // Flickering Candle
      ctx.fillStyle = '#e07a5f';
      ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 2.2 + Math.sin(t * 8 + layout.id) * 0.6, 0, Math.PI * 2); ctx.fill();

      // Table Number Badge
      ctx.fillStyle = 'rgba(35, 24, 18, 0.78)';
      rrect(x + 8, y + 6, 26, 15, 6); ctx.fill();
      ctx.fillStyle = '#ffe8cc';
      ctx.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`M${layout.id}`, x + 21, y + 17);

      // Served Dishes Rendered Directly on the Table (supports 1-4 guests!)
      if (cust && cust.orderItems) {
        const served = cust.orderItems.filter((it) => it.served);
        const plateCoords = served.length <= 2
          ? [[x + 30, y + 48], [x + 74, y + 48]]
          : [[x + 28, y + 27], [x + 76, y + 27], [x + 28, y + 54], [x + 76, y + 54]];
        served.slice(0, 4).forEach((it, idx) => {
          const [px, py] = plateCoords[idx] || [x + 52, y + 48];
          ctx.fillStyle = '#fffaf2';
          ctx.beginPath(); ctx.arc(px, py, 11.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.font = '14px serif'; ctx.textAlign = 'center';
          ctx.fillText(DATA.getRecipe(it.recipeId).emoji, px, py + 5);
        });
      }

      if (tbl?.status === 'dirty') {
        ctx.font = '20px serif'; ctx.textAlign = 'center';
        ctx.fillText('🍽️', x + w / 2, y + h / 2 + 8);
        ctx.fillStyle = '#ef476f';
        ctx.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Temizle!', x + w / 2, y + h - 6);
      }

      ctx.restore();
    }
  }

  function drawSingleCustomerBody(cx, cy, app, isVip, isCritic, bob) {
    const x = cx, y = cy + bob;
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath(); ctx.ellipse(cx, cy + 18, 15, 6, 0, 0, Math.PI * 2); ctx.fill();

    if (isCritic || isVip) {
      ctx.save();
      ctx.strokeStyle = isCritic ? '#38bdf8' : '#fbbf24';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.65;
      ctx.beginPath(); ctx.ellipse(cx, cy + 18, 20, 9, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    rrect(x - 13, y - 4, 26, 20, 8);
    ctx.fillStyle = isCritic ? '#1e293b' : app.outfit;
    ctx.fill();
    ctx.strokeStyle = '#1f1612'; ctx.lineWidth = 1.8; ctx.stroke();

    ctx.fillStyle = app.skin;
    ctx.beginPath(); ctx.arc(x, y - 13, 12.5, 0, Math.PI * 2); ctx.fill();
    ctx.stroke();

    ctx.fillStyle = app.hair;
    ctx.beginPath(); ctx.arc(x, y - 16, 12.5, Math.PI, 0); ctx.fill();

    ctx.fillStyle = '#1f1612';
    ctx.beginPath(); ctx.arc(x - 4, y - 12, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 4, y - 12, 1.8, 0, Math.PI * 2); ctx.fill();
  }

  function drawStaffNpcs(state, t) {
    const npcs = state.staffNpcs || [];
    for (const n of npcs) {
      const bob = n.walking ? Math.sin(t * 14 + (n.x * 0.05)) * 2.8 : Math.sin(t * 3 + (n.homeX * 0.03)) * 0.8;
      const x = n.x, y = n.y + bob;

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath(); ctx.ellipse(n.x, n.y + 19, 16, 6.5, 0, 0, Math.PI * 2); ctx.fill();

      // Determine style per staff role / mother
      const isMomG = n.kind === 'mom_gulsemin';
      const isMomN = n.kind === 'mom_nurten';
      const isMom = isMomG || isMomN;

      let outfit = '#0ea5e9', apron = '#f8fafc', skin = '#f6cfb2', hair = '#2d1e17', scarf = null, badge = '';
      if (n.kind === 'cleaner') {
        outfit = '#0284c7'; apron = '#e0f2fe'; skin = '#f3c6a5'; hair = '#3b2416'; badge = '🧹';
      } else if (n.kind === 'waiter') {
        outfit = '#1e293b'; apron = '#ffffff'; skin = '#f5cba7'; hair = '#1c1917'; badge = '🧾';
      } else if (n.kind === 'cashier') {
        outfit = '#6d28d9'; apron = '#ede9fe'; skin = '#f7d3b5'; hair = '#451a03'; badge = '💼';
      } else if (n.kind === 'barista') {
        outfit = '#78350f'; apron = '#fef3c7'; skin = '#f5cba7'; hair = '#292524'; badge = '☕';
      } else if (n.kind === 'chef') {
        outfit = '#f8fafc'; apron = '#e2e8f0'; skin = '#f6cfb2'; hair = '#1c1917'; badge = '👨‍🍳';
      } else if (n.kind === 'vip_host') {
        outfit = '#0f172a'; apron = '#fbbf24'; skin = '#f7d3b5'; hair = '#1e1b4b'; badge = '👑';
      } else if (isMomG) {
        outfit = '#fdf2f8'; apron = '#db2777'; skin = '#f8d5ba'; hair = '#5c3a21'; scarf = null; badge = '💐';
      } else if (isMomN) {
        outfit = '#ecfdf5'; apron = '#d97706'; skin = '#f6cfb2'; hair = '#4a2e1b'; scarf = '#34d399'; badge = '🌸';
      }

      // Soft warm aura for Gülsemin Hn. & Nurten Hn.
      if (isMom) {
        ctx.save();
        ctx.strokeStyle = isMomG ? '#f472b6' : '#34d399';
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.ellipse(n.x, n.y + 19, 21, 9, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // Torso
      rrect(x - 13, y - 5, 26, 21, 8);
      ctx.fillStyle = outfit; ctx.fill();
      ctx.strokeStyle = '#1f1612'; ctx.lineWidth = 1.8; ctx.stroke();

      // Apron / Vest front
      rrect(x - 8, y + 1, 16, 15, 4);
      ctx.fillStyle = apron; ctx.fill();

      // Back hair for Gülsemin Hn. (soft shoulder-length waves, no headscarf)
      if (isMomG) {
        ctx.fillStyle = hair;
        ctx.beginPath();
        ctx.ellipse(x - 10, y - 9, 5.5, 9, -0.15, 0, Math.PI * 2);
        ctx.ellipse(x + 10, y - 9, 5.5, 9, 0.15, 0, Math.PI * 2);
        ctx.fill();
      }

      // Head
      ctx.fillStyle = skin;
      ctx.beginPath(); ctx.arc(x, y - 14, 12.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1f1612'; ctx.lineWidth = 1.8; ctx.stroke();

      if (scarf) {
        // Warm headscarf wrapping the top & sides
        ctx.fillStyle = scarf;
        ctx.beginPath();
        ctx.arc(x, y - 15, 13.5, Math.PI * 0.88, Math.PI * 2.12);
        ctx.fill();
        ctx.strokeStyle = '#1f1612'; ctx.lineWidth = 1.5; ctx.stroke();
        // Little scarf drape near neck
        ctx.fillStyle = scarf;
        rrect(x - 11, y - 5, 22, 6, 3); ctx.fill();
      } else {
        // Hair
        ctx.fillStyle = hair;
        ctx.beginPath(); ctx.arc(x, y - 17, 12.6, Math.PI, 0); ctx.fill();
        if (isMomG) {
          // Soft side bangs framing face
          ctx.beginPath();
          ctx.arc(x - 8, y - 17, 5, 0, Math.PI * 2);
          ctx.arc(x + 8, y - 17, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        if (n.kind === 'waiter') {
          // Little red bowtie
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(x, y - 2, 3, 0, Math.PI * 2); ctx.fill();
        }
        if (n.kind === 'chef') {
          // White Chef Toque Hat
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(x - 6, y - 27, 6, 0, Math.PI * 2); ctx.arc(x, y - 30, 7, 0, Math.PI * 2); ctx.arc(x + 6, y - 27, 6, 0, Math.PI * 2); ctx.fill();
          rrect(x - 10, y - 25, 20, 6, 2); ctx.fill();
        } else if (n.kind === 'vip_host') {
          ctx.font = '13px serif'; ctx.textAlign = 'center';
          ctx.fillText('👑', x, y - 28);
        }
      }

      // Eyes & friendly smile
      ctx.fillStyle = '#1f1612';
      ctx.beginPath(); ctx.arc(x - 4, y - 13, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 4, y - 13, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(x, y - 9.5, 3.2, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();

      // Carried item bubble on side (n.hand is a string itemId like 'dirty_plate', 'sliced_sucuk', or recipeId)
      if (n.hand) {
        const itemId = typeof n.hand === 'string' ? n.hand : (n.hand.item || n.hand.recipeId || n.hand.ingredientId || '');
        const meta = itemId && DATA.getItemMeta ? DATA.getItemMeta(itemId) : null;
        const emoji = itemId === 'dirty_plate' ? '🍽️' : (meta?.emoji || '🍽️');
        ctx.fillStyle = 'rgba(255,250,242,0.96)';
        ctx.beginPath(); ctx.arc(x + 17, y - 2, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.font = '13px serif'; ctx.textAlign = 'center';
        ctx.fillText(emoji, x + 17, y + 3);
      } else if (badge) {
        ctx.font = '12px serif'; ctx.textAlign = 'center';
        ctx.fillText(badge, x + 16, y + 2);
      }

      // Name pill below feet (cached width for locked 60fps on mobile)
      const label = n.name || 'Personel';
      ctx.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
      const lw = Math.max(46, label.length * 6.0 + 12);
      rrect(x - lw / 2, y + 20, lw, 15, 7);
      ctx.fillStyle = isMom ? 'rgba(131, 24, 67, 0.88)' : 'rgba(15, 23, 42, 0.84)';
      ctx.fill();
      ctx.fillStyle = isMom ? '#fce7f3' : '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y + 30.5);

      // Warm floating status/speech bubble (when chopping / serving / cleaning / greeting)
      const speech = n.bubble || (n.quoteTimer > 0 ? n.quote : '');
      if (speech) {
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        const qw = Math.min(185, Math.max(66, speech.length * 6.1 + 18));
        rrect(x - qw / 2, y - 50, qw, 20, 8);
        ctx.fillStyle = 'rgba(255, 251, 235, 0.96)'; ctx.fill();
        ctx.strokeStyle = isMom ? '#ec4899' : '#38bdf8'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#1f1612';
        ctx.fillText(speech, x, y - 36.5);
      }
    }
  }

  function drawCustomers(state, t) {
    for (const c of state.customers) {
      const bob = c.state === 'walking_in' ? Math.sin(t * 14) * 3 : 0;
      const x = c.x, y = c.y + bob;

      // Draw companions (couples & groups of 2-4!)
      if (Array.isArray(c.companions) && c.companions.length > 0) {
        const tblLayout = c.tableId ? DATA.TABLE_LAYOUT.find((tl) => tl.id === c.tableId) : null;
        c.companions.forEach((compApp, idx) => {
          let cx = c.x, cy = c.y;
          if (tblLayout && !tblLayout.isBarSeat && c.state !== 'in_queue' && c.state !== 'walking_in') {
            const seatOffsets = [
              [tblLayout.x + 114, tblLayout.y + 38],
              [tblLayout.x + 52, tblLayout.y - 8],
              [tblLayout.x + 52, tblLayout.y + 82],
            ];
            const pos = seatOffsets[idx] || [tblLayout.x + 114, tblLayout.y + 38];
            cx = pos[0]; cy = pos[1];
          } else {
            // Walking or waiting in queue behind/beside lead guest
            const qOff = [[18, 10], [-18, 12], [0, 22]];
            const [ox, oy] = qOff[idx] || [16, 10];
            cx = c.x + ox; cy = c.y + oy;
          }
          const cBob = c.state === 'walking_in' ? Math.sin(t * 14 + idx + 1) * 3 : 0;
          drawSingleCustomerBody(cx, cy, compApp, false, false, cBob);
        });
      }

      // Lead customer
      drawSingleCustomerBody(c.x, c.y, c.appearance, c.isVip, c.isCritic, bob);

      if (c.isCritic) {
        ctx.font = '15px serif'; ctx.textAlign = 'center';
        ctx.fillText('🧐', x, y - 28);
      } else if (c.isVip) {
        ctx.font = '14px serif'; ctx.textAlign = 'center';
        ctx.fillText('👑', x, y - 28);
      }

      let bubbleText = '';
      let bubbleBorder = '#f59e0b';
      if (c.state === 'in_queue') { const ps = (c.partySize || 1) > 1 ? ` (${c.partySize} kişi)` : ''; bubbleText = c.prefersBar ? '🍸 Bar?' : `🪑 Masa?${ps}`; bubbleBorder = '#e35d8a'; }
      else if (c.state === 'browsing') { bubbleText = '📖 Menü...'; bubbleBorder = '#94a3b8'; }
      else if (c.state === 'waiting_order') { bubbleText = '✋ Sipariş!'; bubbleBorder = '#4cc9f0'; }
      else if (c.state === 'waiting_food') {
        bubbleText = c.orderItems.filter((it) => !it.served).map((it) => DATA.getRecipe(it.recipeId).emoji).join(' ');
        bubbleBorder = '#e87a48';
      } else if (c.state === 'eating') { bubbleText = '😋 Yiyor'; bubbleBorder = '#34c997'; }
      else if (c.state === 'waiting_bill') { bubbleText = '💳 Hesap!'; bubbleBorder = '#4ade80'; }

      if (bubbleText) {
        const bw = Math.max(54, bubbleText.length * 8.5 + 16);
        const by = y - (c.isVip || c.isCritic ? 58 : 48) + Math.sin(t * 5) * 1.8;
        rrect(x - bw / 2, by, bw, 22, 9);
        ctx.fillStyle = '#fffaf2'; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = bubbleBorder; ctx.stroke();

        ctx.fillStyle = '#1f1612';
        ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(bubbleText, x, by + 15);
      }

      if (['in_queue', 'waiting_order', 'waiting_food', 'waiting_bill'].includes(c.state)) {
        const pct = Math.max(0, Math.min(1, c.patience / c.maxPatience));
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        rrect(x - 18, y + 20, 36, 5, 3); ctx.fill();
        ctx.fillStyle = pct > 0.45 ? '#34c997' : pct > 0.22 ? '#f5b942' : '#ef476f';
        rrect(x - 18, y + 20, 36 * pct, 5, 3); ctx.fill();
      }
    }
  }

  function drawCourier(state, t) {
    const waiting = state.onlineOrders.find((o) => o.courierArrived && o.status !== 'delivered');
    if (!waiting) return;
    const x = 920, y = 574 + Math.sin(t * 7) * 2;
    rrect(x - 66, y - 20, 132, 34, 10);
    ctx.fillStyle = '#0284c7'; ctx.fill();
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '800 11.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`🛵 Kurye #${waiting.code}`, x, y + 1);
  }

  function drawPlayer(p, role, t) {
    const isFatih = role === 'host';
    const bob = p.walking ? Math.sin(t * 16) * 3.5 : Math.sin(t * 3) * 0.8;
    const x = p.x, y = p.y + bob;

    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 18, 17, 7, 0, 0, Math.PI * 2); ctx.fill();

    // Chef Coat
    rrect(x - 14, y - 4, 28, 22, 9);
    ctx.fillStyle = isFatih ? '#f8fafc' : '#fff1f2';
    ctx.fill();
    ctx.strokeStyle = '#1e1612'; ctx.lineWidth = 2; ctx.stroke();

    // Apron
    rrect(x - 10, y - 1, 20, 18, 5);
    ctx.fillStyle = isFatih ? '#1d4ed8' : '#db2777';
    ctx.fill();

    // Head
    ctx.fillStyle = '#fde0c2';
    ctx.beginPath(); ctx.arc(x, y - 15, 13.5, 0, Math.PI * 2); ctx.fill();
    ctx.stroke();

    // Hair
    ctx.fillStyle = isFatih ? '#1c1512' : '#4a2511';
    if (isFatih) {
      ctx.beginPath(); ctx.arc(x, y - 18, 13.5, Math.PI, 0); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(x, y - 17, 14.5, Math.PI * 0.9, Math.PI * 0.1); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x + 13, y - 10, 5, 11, -0.25, 0, Math.PI * 2); ctx.fill();
    }

    // Eyes
    const ex = (p.dir || 0) * 2.5;
    ctx.fillStyle = '#1a110d';
    ctx.beginPath(); ctx.arc(x - 4 + ex, y - 14, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 4 + ex, y - 14, 2, 0, Math.PI * 2); ctx.fill();

    // Name Tag
    const label = isFatih ? 'Fatih' : 'Doğa';
    rrect(x - 24, y - 44, 48, 16, 8);
    ctx.fillStyle = isFatih ? 'rgba(29, 78, 216, 0.92)' : 'rgba(219, 39, 119, 0.92)';
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y - 33);

    // Chef Energy Mini Bar
    const en = Math.max(0, Math.min(100, typeof p.energy === 'number' ? p.energy : 100));
    const barW = 44, barH = 4.5, bx = x - barW / 2, by = y - 26;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    rrect(bx, by, barW, barH, 2.5);
    ctx.fill();
    const enCol = en >= 55 ? '#4ade80' : en >= 30 ? '#fbbf24' : '#f87171';
    ctx.fillStyle = enCol;
    if (en > 1) {
      rrect(bx, by, (barW * en) / 100, barH, 2.5);
      ctx.fill();
    }
    if (en < 30) {
      ctx.font = '13px serif';
      ctx.textAlign = 'left';
      ctx.fillText('😴', x + 26, y - 32 + Math.sin(t * 4) * 2);
    }

    // Live Partner Activity Badge ("O bir şey yaparken ben göreyim")
    if (p.activity) {
      ctx.save();
      ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
      const txt = p.activity;
      const tw = Math.min(156, Math.max(64, ctx.measureText(txt).width + 16));
      const pulseY = Math.sin(t * 5) * 1.8;
      rrect(x - tw / 2, y - 66 + pulseY, tw, 18, 9);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.fill();
      ctx.strokeStyle = isFatih ? 'rgba(96, 165, 250, 0.85)' : 'rgba(244, 114, 182, 0.85)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.fillText(txt, x, y - 53.5 + pulseY);
      ctx.restore();
    }

    // Held Item Tray
    if (p.hand) {
      const m = DATA.getItemMeta(p.hand);
      ctx.fillStyle = '#fffaf2';
      ctx.beginPath(); ctx.arc(x + 19, y - 4, 13.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e87a48'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '15px serif'; ctx.textAlign = 'center';
      ctx.fillText(m.emoji, x + 19, y + 1);
    }
  }

  function updateAndDrawParticles(state, dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.kind === 'mote') {
        if (pt.x > WORLD_W) pt.x = 0;
        if (pt.y < 230) pt.y = 590;
        ctx.fillStyle = `rgba(255, 232, 185, ${pt.a})`;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
      } else if (pt.kind === 'steam') {
        pt.life -= dt;
        pt.r += dt * 4;
        if (pt.life <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife) * 0.45;
        ctx.fillStyle = pt.color;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawLightingOverlay(state, t) {
    const hour = state.clockMinutes / 60;
    ctx.save();

    if (hour < 12) {
      // Sunbeams streaming from storefront windows
      const g = ctx.createLinearGradient(140, 240, 320, 580);
      g.addColorStop(0, 'rgba(255, 230, 165, 0.14)');
      g.addColorStop(1, 'rgba(255, 230, 165, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(80, 620); ctx.lineTo(280, 620); ctx.lineTo(420, 240); ctx.lineTo(220, 240);
      ctx.closePath(); ctx.fill();
    } else if (hour >= 17 && hour < 20) {
      ctx.fillStyle = 'rgba(235, 115, 50, 0.13)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    } else if (hour >= 20) {
      const isMidnight = hour >= 22;
      ctx.fillStyle = isMidnight ? 'rgba(9, 7, 26, 0.48)' : 'rgba(14, 12, 30, 0.34)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      ctx.globalCompositeOperation = 'lighter';
      for (const layout of DATA.TABLE_LAYOUT) {
        if (state.venueTier < layout.minTier) continue;
        const gx = layout.isBarSeat ? layout.x + 28 : layout.x + 52;
        const gy = layout.isBarSeat ? layout.y + 26 : layout.y + 38;
        const rad = ctx.createRadialGradient(gx, gy, 6, gx, gy, layout.isBarSeat ? 75 : 98);
        rad.addColorStop(0, layout.isBarSeat ? 'rgba(236, 72, 153, 0.28)' : 'rgba(255, 195, 100, 0.26)');
        rad.addColorStop(1, 'rgba(255, 195, 100, 0)');
        ctx.fillStyle = rad;
        ctx.beginPath(); ctx.arc(gx, gy, layout.isBarSeat ? 75 : 98, 0, Math.PI * 2); ctx.fill();
      }
      if (state.venueTier >= 3) {
        const pulse = 0.28 + Math.sin(t * 2.5) * 0.06;
        const bg = ctx.createRadialGradient(880, 90, 10, 880, 90, 180);
        bg.addColorStop(0, isMidnight ? `rgba(6, 182, 212, ${pulse})` : `rgba(236, 72, 153, ${pulse})`);
        bg.addColorStop(1, 'rgba(236, 72, 153, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(880, 90, 180, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }


  function drawHolidayAmbience(dt, t) {
    ctx.save();
    const bulbColors = ['#fde047', '#f87171', '#34d399', '#93c5fd', '#fbbf24', '#f472b6'];
    const isMob = window.innerWidth <= 900;
    const step = isMob ? 2 : 1;
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const baseY = sIdx === 0 ? 8 : 233;
      for (let i = 0; i < 27; i += step) {
        const bx = 30 + i * 40;
        const by = baseY + 3 + Math.sin(i * 1.1 + sIdx) * 2.5;
        const col = bulbColors[(i + sIdx * 2) % bulbColors.length];
        const glow = 0.45 + 0.55 * Math.sin(t * 2.8 + i * 0.85 + sIdx * 1.7);
        ctx.fillStyle = col;
        if (!isMob) {
          ctx.globalAlpha = glow * 0.34;
          ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 0.74 + glow * 0.26;
        ctx.beginPath(); ctx.arc(bx, by, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    const orbs = [[-12, 4, '#ef4444'], [10, 3, '#fde047'], [0, -1, '#38bdf8'], [-8, -10, '#f472b6'], [8, -11, '#ef4444'], [0, -21, '#fde047']];
    for (const [tx, ty, sc] of [[46, WORLD_H - 46, 1.05], [WORLD_W - 46, WORLD_H - 46, 0.95]]) {
      for (let idx = 0; idx < orbs.length; idx++) {
        const [ox, oy, col] = orbs[idx];
        ctx.globalAlpha = 0.58 + 0.42 * Math.sin(t * 3.5 + idx * 1.4 + tx);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(tx + ox * sc, ty + oy * sc, 3.0 * sc, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.globalAlpha = 0.92;
    ctx.font = '700 13px "Fraunces", serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(127, 29, 29, 0.72)';
    rrect(WORLD_W / 2 - 148, 16, 296, 23, 11);
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.68)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.fillText('🎄 ✨ Happy New Year Seray • 2026 ✨ 🎄', WORLD_W / 2, 32);

    ctx.fillStyle = '#ffffff';
    const flakeLimit = isMob ? 24 : snowFlakes.length;
    for (let i = 0; i < flakeLimit; i++) {
      const s = snowFlakes[i];
      s.y += s.vy * dt;
      s.x += (s.vx + Math.sin(t * 0.9 + s.phase) * 9) * dt;
      if (s.y > WORLD_H + 8) { s.y = -8; s.x = Math.random() * WORLD_W; }
      if (s.x < -8) s.x = WORLD_W + 8;
      if (s.x > WORLD_W + 8) s.x = -8;
      ctx.globalAlpha = s.alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFloatsAndEmotes(state, dt) {
    for (let i = floats.length - 1; i >= 0; i--) {
      const f = floats[i];
      f.life -= dt;
      f.y -= 28 * dt;
      if (f.life <= 0) { floats.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.min(1, f.life / 0.4);
      ctx.font = '800 14.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000';
      ctx.fillText(f.text, f.x + 1, f.y + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }

    for (let i = emotes.length - 1; i >= 0; i--) {
      const e = emotes[i];
      e.life -= dt;
      if (e.life <= 0) { emotes.splice(i, 1); continue; }
      const p = state.players[e.role];
      if (!p) continue;
      ctx.save();
      ctx.globalAlpha = Math.min(1, e.life / 0.4);
      rrect(p.x - 16, p.y - 74, 32, 26, 10);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.font = '16px serif'; ctx.textAlign = 'center';
      ctx.fillText(e.emoji, p.x, p.y - 56);
      ctx.restore();
    }
  }

  return {
    WORLD_W, WORLD_H, init, resize, clientToWorld, render, spawnFloat, spawnEmote, spawnTapRipple,
    getFps: () => currentFps,
  };
})();

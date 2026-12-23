/* =========================================================
   SERAYLAND v6.0 — Procedural PBR Texture Studio
   Generates high-res cached 512x512 CanvasTextures for
   Floors (Herringbone, Oak, Walnut, Calacatta Marble, Terrazzo),
   Walls (Plaster, Loft Brick, Wood Slats, Sage, Navy),
   Winter Grass, Asphalt, and Marmara Water.
   ========================================================= */
window.SERAY_TEXTURES = (() => {
  const cache = {};

  function makeTex(key, size, drawFn, repX = 4, repY = 4) {
    const fullKey = `${key}_${repX}_${repY}`;
    if (cache[fullKey]) return cache[fullKey];
    const T = window.THREE;
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    const ctx = cv.getContext('2d');
    drawFn(ctx, size);
    const tx = new T.CanvasTexture(cv);
    tx.wrapS = T.RepeatWrapping;
    tx.wrapT = T.RepeatWrapping;
    tx.repeat.set(repX, repY);
    if (T.sRGBEncoding) tx.encoding = T.sRGBEncoding;
    tx.anisotropy = 4;
    cache[fullKey] = tx;
    return tx;
  }

  function getFloorTex(themeId, repX = 8, repY = 6) {
    const DATA = window.SERAY_DATA;
    const th = (DATA.FLOOR_THEMES || []).find(x => x.id === themeId) || { id: 'oak', c1: '#c89b6e', c2: '#a6784e', pat: 'plank' };
    return makeTex('fl_' + th.id, 512, (ctx, S) => {
      ctx.fillStyle = th.c1;
      ctx.fillRect(0, 0, S, S);

      if (th.pat === 'plank') {
        const rows = 8;
        const rh = S / rows;
        for (let r = 0; r < rows; r++) {
          const y = r * rh;
          ctx.fillStyle = r % 2 === 0 ? th.c1 : th.c2;
          ctx.globalAlpha = 0.22;
          ctx.fillRect(0, y, S, rh);
          ctx.globalAlpha = 1;
          // Wood grain streaks
          ctx.strokeStyle = th.c2;
          ctx.globalAlpha = 0.18;
          ctx.lineWidth = 1.5;
          for (let g = 0; g < 6; g++) {
            const gy = y + 6 + (g * (rh - 10)) / 5;
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.bezierCurveTo(S * 0.33, gy + ((r + g) % 2 ? 3 : -3), S * 0.66, gy - 2, S, gy);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
          // Plank seams
          ctx.strokeStyle = 'rgba(40,22,8,0.36)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(S, y); ctx.stroke();
          const joint = ((r * 137) % (S - 80)) + 40;
          ctx.beginPath(); ctx.moveTo(joint, y); ctx.lineTo(joint, y + rh); ctx.stroke();
        }
      } else if (th.pat === 'herringbone') {
        const step = 64;
        for (let y = -step; y < S + step; y += step) {
          for (let x = -step; x < S + step; x += step) {
            const odd = ((Math.floor(x / step) + Math.floor(y / step)) & 1) === 0;
            ctx.fillStyle = odd ? th.c1 : th.c2;
            ctx.globalAlpha = odd ? 0.92 : 0.72;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + step, y + step * 0.5);
            ctx.lineTo(x + step, y + step * 1.1);
            ctx.lineTo(x, y + step * 0.6);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.strokeStyle = 'rgba(42,24,10,0.28)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        }
      } else if (th.pat === 'marble') {
        // Calacatta subtle diagonal veins
        ctx.strokeStyle = th.c2;
        for (let i = 0; i < 14; i++) {
          ctx.globalAlpha = 0.14 + (i % 3) * 0.08;
          ctx.lineWidth = 1.5 + (i % 4);
          ctx.beginPath();
          const sx = (i * 73) % S;
          ctx.moveTo(sx, 0);
          ctx.bezierCurveTo(sx + 80, S * 0.35, sx - 60, S * 0.7, (sx + 110) % S, S);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        for (let i = 0; i <= S; i += 128) {
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, S); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(S, i); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else if (th.pat === 'terrazzo') {
        const chips = ['#d97706', '#0f766e', '#94a3b8', '#e11d48', '#334155', '#f59e0b'];
        for (let i = 0; i < 240; i++) {
          const cx = (i * 97 + 23) % S;
          const cy = (i * 151 + 41) % S;
          const rad = 4 + (i % 9);
          ctx.fillStyle = chips[i % chips.length];
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.moveTo(cx, cy - rad);
          ctx.lineTo(cx + rad, cy + rad * 0.4);
          ctx.lineTo(cx - rad * 0.8, cy + rad * 0.9);
          ctx.closePath();
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (th.pat === 'check') {
        const cell = S / 4;
        ctx.fillStyle = th.c2;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            if ((r + c) % 2 === 0) ctx.fillRect(c * cell, r * cell, cell, cell);
          }
        }
      } else if (th.pat === 'weave') {
        ctx.fillStyle = th.c2;
        ctx.globalAlpha = 0.25;
        for (let y = 0; y < S; y += 8) {
          for (let x = (y % 16 === 0 ? 0 : 4); x < S; x += 8) {
            ctx.fillRect(x, y, 4, 4);
          }
        }
        ctx.globalAlpha = 1;
      } else if (th.pat === 'stone') {
        ctx.strokeStyle = 'rgba(30,41,59,0.45)';
        ctx.lineWidth = 4;
        const slabs = 4;
        const sz = S / slabs;
        for (let r = 0; r < slabs; r++) {
          for (let c = 0; c < slabs; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? th.c1 : th.c2;
            ctx.globalAlpha = 0.5;
            const ox = (r % 2) * (sz * 0.4);
            ctx.fillRect((c * sz + ox) % S, r * sz, sz - 4, sz - 4);
            ctx.globalAlpha = 1;
            ctx.strokeRect((c * sz + ox) % S, r * sz, sz - 4, sz - 4);
          }
        }
      }
    }, repX, repY);
  }

  function getWallTex(wallId, repX = 4, repY = 1) {
    const DATA = window.SERAY_DATA;
    const wt = (DATA.WALL_THEMES || []).find(x => x.id === wallId) || { id: 'warm_cream', c1: '#f5efe6', c2: '#e7dccb', pat: 'plaster' };
    return makeTex('wl_' + wt.id, 512, (ctx, S) => {
      ctx.fillStyle = wt.c1;
      ctx.fillRect(0, 0, S, S);
      if (wt.pat === 'brick') {
        const bh = 32, bw = 96;
        for (let r = 0; r < S / bh; r++) {
          const off = (r % 2) * (bw / 2);
          for (let c = -1; c < S / bw + 1; c++) {
            ctx.fillStyle = (r + c) % 3 === 0 ? wt.c2 : wt.c1;
            ctx.fillRect(c * bw + off + 3, r * bh + 3, bw - 6, bh - 6);
          }
        }
        ctx.strokeStyle = 'rgba(226,232,240,0.65)';
        ctx.lineWidth = 4;
        for (let r = 0; r <= S; r += bh) { ctx.beginPath(); ctx.moveTo(0, r); ctx.lineTo(S, r); ctx.stroke(); }
      } else if (wt.pat === 'slat') {
        const sw = 24;
        for (let x = 0; x < S; x += sw) {
          ctx.fillStyle = wt.c1;
          ctx.fillRect(x, 0, sw - 6, S);
          ctx.fillStyle = wt.c2;
          ctx.fillRect(x + sw - 6, 0, 6, S);
        }
      } else if (wt.pat === 'marble') {
        ctx.strokeStyle = wt.c2;
        ctx.globalAlpha = 0.25;
        ctx.lineWidth = 3;
        for (let i = 0; i < 10; i++) {
          ctx.beginPath();
          ctx.moveTo((i * 80) % S, 0);
          ctx.quadraticCurveTo(S * 0.5, S * 0.5, ((i * 80) + 140) % S, S);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else {
        // Subtle architectural plaster texture
        ctx.fillStyle = wt.c2;
        for (let i = 0; i < 450; i++) {
          ctx.globalAlpha = 0.08;
          ctx.fillRect((i * 79) % S, (i * 113) % S, 18, 12);
        }
        ctx.globalAlpha = 1;
      }
      // Crisp white baseboard (süpürgelik) along bottom edge
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, S - 26, S, 26);
      ctx.fillStyle = 'rgba(15,23,42,0.12)';
      ctx.fillRect(0, S - 28, S, 3);
    }, repX, repY);
  }

  function getGrassTex() {
    return makeTex('winter_grass', 512, (ctx, S) => {
      ctx.fillStyle = '#477252';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 900; i++) {
        const x = (i * 67) % S;
        const y = (i * 131) % S;
        if (i % 7 === 0) {
          ctx.fillStyle = 'rgba(241, 248, 255, 0.52)';
          ctx.beginPath(); ctx.arc(x, y, 4 + (i % 10), 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = i % 2 === 0 ? '#3a6144' : '#588663';
          ctx.fillRect(x, y, 4, 8);
        }
      }
    }, 18, 18);
  }

  function getAsphaltTex() {
    return makeTex('asphalt', 256, (ctx, S) => {
      ctx.fillStyle = '#242d3c';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 700; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.12)';
        ctx.fillRect((i * 43) % S, (i * 89) % S, 3, 3);
      }
    }, 14, 2);
  }

  function getWaterTex() {
    return makeTex('marmara_water', 256, (ctx, S) => {
      ctx.fillStyle = '#0d4a73';
      ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.22)';
      ctx.lineWidth = 2;
      for (let y = 12; y < S; y += 22) {
        ctx.beginPath();
        for (let x = 0; x <= S; x += 16) {
          const dy = Math.sin((x / S) * Math.PI * 4 + y) * 3;
          if (x === 0) ctx.moveTo(x, y + dy);
          else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
    }, 16, 6);
  }

  return { getFloorTex, getWallTex, getGrassTex, getAsphaltTex, getWaterTex };
})();

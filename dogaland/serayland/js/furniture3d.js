/* =========================================================
   SERAYLAND v6.0 — High-Detail 3D Architectural Furniture,
   Articulated Characters, 3D Pets & Greenhouse Crop Builder
   ========================================================= */
window.SERAY_FURN3D = (() => {

  function mat(c, r = 0.62, m = 0.08, op = 1) {
    return new window.THREE.MeshStandardMaterial({
      color: c, roughness: r, metalness: m, transparent: op < 1, opacity: op
    });
  }
  function emMat(c, em, emInt = 0.9, r = 0.3) {
    return new window.THREE.MeshStandardMaterial({
      color: c, emissive: em, emissiveIntensity: emInt, roughness: r
    });
  }
  function addBox(parent, w, h, d, c, x, y, z, r = 0.62, m = 0.08, op = 1) {
    const mesh = new window.THREE.Mesh(new window.THREE.BoxGeometry(w, h, d), mat(c, r, m, op));
    mesh.position.set(x, y, z);
    mesh.castShadow = op >= 0.7;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function addCyl(parent, rt, rb, h, c, x, y, z, seg = 12, r = 0.55, m = 0.1) {
    const mesh = new window.THREE.Mesh(new window.THREE.CylinderGeometry(rt, rb, h, seg), mat(c, r, m));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function addSph(parent, rad, c, x, y, z, r = 0.58) {
    const mesh = new window.THREE.Mesh(new window.THREE.SphereGeometry(rad, 14, 10), mat(c, r, 0.05));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function makeLabelSprite(text, bg = 'rgba(14,22,40,0.85)', fg = '#ffffff') {
    const T = window.THREE;
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = 72;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 12, 300, 48, 16) : ctx.fillRect(10, 12, 300, 48);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,215,102,0.58)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = fg; ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(text || '').slice(0, 24), 160, 36);
    const tx = new T.CanvasTexture(cv);
    const sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false }));
    sp.scale.set(2.8, 0.64, 1);
    return sp;
  }

  // --- 52 HIGH-CRAFT 3D FURNITURE MODELS ---
  function buildFurnitureMesh(item, animFlames, isGhost = false) {
    const T = window.THREE;
    const g = new T.Group();
    const c = item.col || '#991b1b';
    const id = item.type;

    if (id === 'lsofa') {
      // Legs
      [[-1.3, -0.4], [1.3, -0.4], [-1.3, 0.4], [1.3, 0.4], [-1.3, 1.5], [-0.4, 1.5]].forEach(([lx, lz]) => addCyl(g, 0.05, 0.04, 0.16, '#3f230e', lx, 0.08, lz, 8));
      addBox(g, 2.9, 0.36, 1.0, c, 0, 0.34, 0, 0.82);
      addBox(g, 2.9, 0.54, 0.24, c, 0, 0.72, -0.38, 0.82);
      addBox(g, 1.05, 0.36, 1.85, c, -0.92, 0.34, 0.92, 0.82);
      addBox(g, 0.24, 0.54, 1.85, c, -1.34, 0.72, 0.92, 0.82);
      addBox(g, 0.22, 0.48, 1.0, c, 1.34, 0.56, 0, 0.82);
      // Throw pillows
      [-0.85, 0, 0.85].forEach((px, i) => addBox(g, 0.48, 0.34, 0.16, i === 1 ? '#fde68a' : '#fff7ed', px, 0.66, -0.2, 0.9));
    } else if (id === 'chester') {
      [[-1.05, -0.35], [1.05, -0.35], [-1.05, 0.35], [1.05, 0.35]].forEach(([lx, lz]) => addCyl(g, 0.05, 0.04, 0.16, '#3f230e', lx, 0.08, lz, 8));
      addBox(g, 2.4, 0.4, 0.94, c, 0, 0.36, 0, 0.75);
      addBox(g, 2.4, 0.54, 0.26, c, 0, 0.76, -0.35, 0.75);
      addCyl(g, 0.16, 0.16, 0.94, c, -1.14, 0.62, 0, 10).rotation.x = Math.PI / 2;
      addCyl(g, 0.16, 0.16, 0.94, c, 1.14, 0.62, 0, 10).rotation.x = Math.PI / 2;
      [-0.55, 0.55].forEach(px => addBox(g, 0.44, 0.32, 0.14, '#fef3c7', px, 0.66, -0.18, 0.9));
    } else if (id === 'armchair') {
      [[-0.38, -0.35], [0.38, -0.35], [-0.38, 0.35], [0.38, 0.35]].forEach(([lx, lz]) => addCyl(g, 0.04, 0.03, 0.22, '#3f230e', lx, 0.11, lz, 8));
      addBox(g, 0.96, 0.32, 0.88, c, 0, 0.36, 0, 0.82);
      addBox(g, 0.96, 0.62, 0.22, c, 0, 0.76, -0.34, 0.82);
      addBox(g, 0.16, 0.44, 0.88, c, -0.44, 0.58, 0, 0.82);
      addBox(g, 0.16, 0.44, 0.88, c, 0.44, 0.58, 0, 0.82);
      addCyl(g, 0.3, 0.3, 0.28, '#fef3c7', 0, 0.18, 0.84, 14);
    } else if (id === 'ctable') {
      addBox(g, 1.5, 0.08, 0.88, c, 0, 0.44, 0, 0.15, 0.15);
      addBox(g, 1.38, 0.04, 0.76, '#f59e0b', 0, 0.39, 0, 0.25, 0.6);
      [[-0.62, -0.32], [0.62, -0.32], [-0.62, 0.32], [0.62, 0.32]].forEach(([lx, lz]) => addCyl(g, 0.035, 0.03, 0.4, '#1e293b', lx, 0.2, lz, 8));
      // Decorative coffee tray & candle
      addCyl(g, 0.18, 0.18, 0.03, '#78350f', 0.25, 0.5, 0, 12);
      addCyl(g, 0.05, 0.05, 0.14, '#fef3c7', 0.25, 0.58, 0, 10);
    } else if (id === 'tvunit') {
      addBox(g, 2.7, 0.56, 0.56, c, 0, 0.28, 0, 0.45);
      addBox(g, 2.74, 0.05, 0.58, '#d97706', 0, 0.58, 0, 0.4);
      addBox(g, 2.25, 1.25, 0.09, '#0f172a', 0, 1.38, -0.05, 0.2, 0.4);
      const scr = new T.Mesh(new T.BoxGeometry(2.08, 1.08, 0.03), emMat('#1e3a8a', '#38bdf8', 0.42, 0.1));
      scr.position.set(0, 1.38, 0.01); g.add(scr);
      addBox(g, 0.35, 0.22, 0.14, '#1e293b', 0, 0.7, -0.05);
    } else if (id === 'fire') {
      addBox(g, 2.1, 1.55, 0.85, c, 0, 0.78, 0, 0.88);
      addBox(g, 2.3, 0.14, 0.96, '#5c3415', 0, 1.62, 0.03, 0.5);
      addBox(g, 1.35, 1.65, 0.65, c, 0, 2.45, -0.08, 0.88);
      addBox(g, 1.24, 0.88, 0.5, '#0f172a', 0, 0.52, 0.22);
      // Logs
      addCyl(g, 0.08, 0.08, 0.7, '#451a03', 0, 0.22, 0.28, 8).rotation.z = Math.PI / 2;
      const fl = new T.Mesh(new T.ConeGeometry(0.32, 0.62, 7), emMat('#fb923c', '#f97316', 1.35));
      fl.position.set(0, 0.46, 0.28); g.add(fl);
      if (animFlames && !isGhost) animFlames.push(fl);
      if (!isGhost) {
        const pl = new T.PointLight('#fb923c', 1.35, 10); pl.position.set(0, 0.72, 0.7); g.add(pl);
      }
    } else if (id === 'books') {
      addBox(g, 2.1, 2.25, 0.48, c, 0, 1.12, 0, 0.6);
      const bCols = ['#dc2626', '#2563eb', '#16a34a', '#d97706', '#9333ea', '#0d9488'];
      for (let row = 0; row < 4; row++) {
        addBox(g, 1.94, 0.05, 0.42, '#5c3415', 0, 0.42 + row * 0.48, 0.02);
        for (let b = 0; b < 6; b++) {
          addBox(g, 0.18, 0.34, 0.26, bCols[(row * 3 + b) % bCols.length], -0.74 + b * 0.29, 0.62 + row * 0.48, 0.06);
        }
      }
    } else if (id === 'piano') {
      addBox(g, 1.65, 0.34, 1.4, c, 0, 0.9, 0, 0.15, 0.35);
      addBox(g, 1.5, 0.12, 0.32, '#ffffff', 0, 0.84, 0.82, 0.2);
      for (let k = -0.6; k <= 0.6; k += 0.18) addBox(g, 0.06, 0.05, 0.18, '#0f172a', k, 0.92, 0.78);
      [[-0.65, -0.58], [0.65, -0.58], [0, 0.58]].forEach(([lx, lz]) => addCyl(g, 0.055, 0.04, 0.76, c, lx, 0.38, lz, 8));
      // Piano bench
      addBox(g, 0.85, 0.12, 0.4, c, 0, 0.5, 1.32);
      [[-0.36, 1.18], [0.36, 1.18], [-0.36, 1.46], [0.36, 1.46]].forEach(([lx, lz]) => addCyl(g, 0.03, 0.03, 0.46, c, lx, 0.23, lz, 8));
    } else if (id === 'rug') {
      addBox(g, 4.2, 0.035, 3.0, c, 0, 0.018, 0, 0.96);
      addBox(g, 3.7, 0.04, 2.5, '#fff7ed', 0, 0.022, 0, 0.96);
      addBox(g, 3.3, 0.043, 2.1, c, 0, 0.024, 0, 0.96);
    } else if (id === 'lamp') {
      addCyl(g, 0.2, 0.22, 0.06, '#1f2937', 0, 0.03, 0, 12);
      addCyl(g, 0.032, 0.032, 1.7, '#b45309', 0, 0.86, 0, 8, 0.3, 0.6);
      const sh = new T.Mesh(new T.CylinderGeometry(0.18, 0.34, 0.4, 14), emMat(c, '#f59e0b', 0.72));
      sh.position.set(0, 1.76, 0); g.add(sh);
      if (!isGhost) { const pl = new T.PointLight('#fde047', 1.0, 8); pl.position.set(0, 1.7, 0); g.add(pl); }
    } else if (id === 'plant') {
      addCyl(g, 0.28, 0.2, 0.48, '#b45309', 0, 0.24, 0, 12);
      addCyl(g, 0.24, 0.24, 0.06, '#3f230e', 0, 0.46, 0, 10);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const leaf = addSph(g, 0.26, c, Math.cos(ang) * 0.26, 0.85 + (i % 2) * 0.22, Math.sin(ang) * 0.26);
        leaf.scale.set(1.2, 0.45, 0.9);
      }
    } else if (id === 'artframe') {
      addCyl(g, 0.03, 0.03, 1.7, '#78350f', -0.32, 0.85, 0, 8);
      addCyl(g, 0.03, 0.03, 1.7, '#78350f', 0.32, 0.85, 0, 8);
      addCyl(g, 0.03, 0.03, 1.65, '#78350f', 0, 0.82, -0.35, 8).rotation.x = 0.25;
      addBox(g, 0.96, 1.15, 0.06, '#f8fafc', 0, 1.15, 0.05);
      addBox(g, 0.78, 0.95, 0.07, c, 0, 1.15, 0.06);
      addSph(g, 0.2, '#fde047', 0.14, 1.32, 0.1);
    } else if (id === 'kitchen') {
      addBox(g, 3.0, 0.88, 0.8, c, 0, 0.44, 0, 0.4);
      addBox(g, 3.06, 0.07, 0.84, '#cbd5e1', 0, 0.9, 0, 0.18, 0.2);
      // Induction stove
      addBox(g, 0.78, 0.03, 0.56, '#0f172a', -0.75, 0.95, 0.02);
      [[-0.95, -0.1], [-0.55, -0.1], [-0.95, 0.15], [-0.55, 0.15]].forEach(([bx, bz]) => addCyl(g, 0.11, 0.11, 0.02, '#e11d48', bx, 0.97, bz, 12));
      // Sink & faucet
      addBox(g, 0.72, 0.05, 0.48, '#bae6fd', 0.75, 0.93, 0.02, 0.1, 0.3);
      addCyl(g, 0.025, 0.025, 0.32, '#94a3b8', 0.75, 1.08, -0.22, 8, 0.2, 0.8);
      // Upper hanging cabinets
      addBox(g, 2.95, 0.72, 0.42, c, 0, 2.02, -0.18, 0.4);
    } else if (id === 'island') {
      addBox(g, 2.5, 0.9, 1.0, c, 0, 0.45, 0, 0.45);
      addBox(g, 2.62, 0.08, 1.15, '#f8fafc', 0, 0.93, 0, 0.14, 0.15);
      [-0.75, 0, 0.75].forEach(sx => {
        addCyl(g, 0.2, 0.2, 0.08, '#d97706', sx, 0.66, 0.78, 12);
        addCyl(g, 0.035, 0.035, 0.64, '#1e293b', sx, 0.32, 0.78, 8);
      });
    } else if (id === 'dining') {
      addBox(g, 2.4, 0.1, 1.2, c, 0, 0.76, 0, 0.45);
      [[-1.05, -0.48], [1.05, -0.48], [-1.05, 0.48], [1.05, 0.48]].forEach(([lx, lz]) => addCyl(g, 0.045, 0.035, 0.75, '#1f2937', lx, 0.38, lz, 8));
      // 6 chairs with backrests
      [[-0.72, -0.82, 0], [0, -0.82, 0], [0.72, -0.82, 0], [-0.72, 0.82, Math.PI], [0, 0.82, Math.PI], [0.72, 0.82, Math.PI]].forEach(([cx, cz, cr]) => {
        const ch = new T.Group(); ch.position.set(cx, 0, cz); ch.rotation.y = cr;
        addBox(ch, 0.44, 0.08, 0.44, '#fef3c7', 0, 0.45, 0);
        addBox(ch, 0.44, 0.48, 0.07, '#fef3c7', 0, 0.72, -0.2);
        [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([px, pz]) => addCyl(ch, 0.025, 0.02, 0.44, '#3f230e', px, 0.22, pz, 6));
        g.add(ch);
      });
    } else if (id === 'fridge') {
      addBox(g, 1.0, 2.02, 0.85, c, 0, 1.01, 0, 0.22, 0.32);
      addBox(g, 0.03, 1.9, 0.04, '#94a3b8', 0, 1.02, 0.43);
      addBox(g, 0.05, 0.45, 0.07, '#475569', -0.12, 1.32, 0.45);
      addBox(g, 0.05, 0.45, 0.07, '#475569', 0.12, 1.32, 0.45);
    } else if (id === 'coffee') {
      addBox(g, 1.55, 0.88, 0.65, c, 0, 0.44, 0, 0.5);
      addBox(g, 1.6, 0.06, 0.68, '#f8fafc', 0, 0.9, 0, 0.2);
      addBox(g, 0.46, 0.42, 0.36, '#1f2937', -0.35, 1.14, 0, 0.25, 0.5);
      addCyl(g, 0.08, 0.07, 0.14, '#fef3c7', 0.25, 1.0, 0.05, 10);
      addCyl(g, 0.08, 0.07, 0.14, '#e11d48', 0.48, 1.0, 0.05, 10);
    } else if (id === 'winebar' || id === 'dishcab') {
      addBox(g, 1.6, 1.85, 0.52, c, 0, 0.92, 0, 0.45);
      addBox(g, 1.4, 0.95, 0.08, '#bae6fd', 0, 1.25, 0.25, 0.1, 0.2, 0.45);
    } else if (id === 'breakfast') {
      addCyl(g, 0.68, 0.68, 0.08, c, 0, 0.76, 0, 16);
      addCyl(g, 0.07, 0.12, 0.74, '#1e293b', 0, 0.37, 0, 10);
      [-0.85, 0.85].forEach(sx => { addBox(g, 0.4, 0.08, 0.4, '#fef3c7', sx, 0.45, 0); addCyl(g, 0.04, 0.04, 0.44, '#1e293b', sx, 0.22, 0, 8); });
    } else if (id === 'bed' || id === 'canopybed') {
      addBox(g, 2.2, 0.34, 2.35, '#5c3415', 0, 0.22, 0, 0.6);
      addBox(g, 2.26, 1.22, 0.16, '#3f230e', 0, 0.64, -1.14);
      addBox(g, 2.04, 0.28, 2.18, '#ffffff', 0, 0.48, 0, 0.85);
      addBox(g, 2.08, 0.3, 1.48, c, 0, 0.52, 0.32, 0.85);
      addBox(g, 0.74, 0.18, 0.42, '#f8fafc', -0.48, 0.68, -0.76);
      addBox(g, 0.74, 0.18, 0.42, '#f8fafc', 0.48, 0.68, -0.76);
      if (id === 'canopybed') {
        [[-1.08, -1.12], [1.08, -1.12], [-1.08, 1.12], [1.08, 1.12]].forEach(([px, pz]) => addCyl(g, 0.045, 0.045, 2.35, '#f59e0b', px, 1.18, pz, 8, 0.25, 0.7));
        addBox(g, 2.2, 0.08, 2.3, '#fef3c7', 0, 2.35, 0, 0.8, 0.05, 0.75);
      }
    } else if (id === 'nightstand') {
      addBox(g, 0.62, 0.56, 0.52, c, 0, 0.28, 0);
      addCyl(g, 0.12, 0.16, 0.24, '#fde047', 0, 0.76, 0, 10);
      addCyl(g, 0.03, 0.03, 0.14, '#1e293b', 0, 0.62, 0, 8);
    } else if (id === 'wardrobe') {
      addBox(g, 2.25, 2.25, 0.66, c, 0, 1.12, 0, 0.45);
      addBox(g, 0.96, 1.98, 0.04, '#e0f2fe', -0.52, 1.12, 0.34, 0.08, 0.65);
      addBox(g, 0.05, 0.36, 0.06, '#f59e0b', 0.12, 1.15, 0.35);
    } else if (id === 'vanity') {
      addBox(g, 1.45, 0.76, 0.58, c, 0, 0.38, 0, 0.45);
      const mir = addCyl(g, 0.46, 0.46, 0.05, '#fde047', 0, 1.3, -0.2, 18); mir.rotation.x = Math.PI / 2;
      const gl = addCyl(g, 0.4, 0.4, 0.06, '#e0f2fe', 0, 1.3, -0.19, 18, 0.08, 0.6); gl.rotation.x = Math.PI / 2;
      addCyl(g, 0.24, 0.24, 0.42, '#f472b6', 0, 0.21, 0.58, 12);
    } else if (id === 'pc') {
      addBox(g, 2.2, 0.08, 0.84, c, 0, 0.76, 0, 0.35);
      addBox(g, 0.08, 0.74, 0.74, '#0f172a', -1.0, 0.37, 0);
      addBox(g, 0.08, 0.74, 0.74, '#0f172a', 1.0, 0.37, 0);
      const m1 = new T.Mesh(new T.BoxGeometry(0.84, 0.52, 0.04), emMat('#38bdf8', '#0ea5e9', 0.72));
      m1.position.set(-0.48, 1.12, -0.2); g.add(m1);
      const m2 = new T.Mesh(new T.BoxGeometry(0.84, 0.52, 0.04), emMat('#c084fc', '#9333ea', 0.72));
      m2.position.set(0.48, 1.12, -0.2); g.add(m2);
      // Gaming chair
      addBox(g, 0.56, 0.12, 0.54, '#e11d48', 0, 0.46, 0.75);
      addBox(g, 0.54, 0.72, 0.1, '#1e293b', 0, 0.86, 1.0);
      addCyl(g, 0.04, 0.04, 0.44, '#0f172a', 0, 0.22, 0.75, 8);
    } else if (id === 'archdesk') {
      addBox(g, 1.9, 0.08, 1.0, c, 0, 0.84, 0, 0.5).rotation.x = 0.16;
      [[-0.82, -0.38], [0.82, -0.38], [-0.82, 0.38], [0.82, 0.38]].forEach(([lx, lz]) => addCyl(g, 0.04, 0.03, 0.8, '#1e293b', lx, 0.4, lz, 8));
      addBox(g, 1.1, 0.03, 0.72, '#ffffff', 0, 0.9, 0.02).rotation.x = 0.16;
    } else if (id === 'treadmill') {
      addBox(g, 0.9, 0.18, 1.85, '#1e293b', 0, 0.09, 0);
      addBox(g, 0.68, 0.2, 1.65, '#334155', 0, 0.11, 0.05);
      addCyl(g, 0.04, 0.04, 1.2, c, -0.4, 0.68, -0.78, 8);
      addCyl(g, 0.04, 0.04, 1.2, c, 0.4, 0.68, -0.78, 8);
      addBox(g, 0.88, 0.22, 0.26, '#0f172a', 0, 1.28, -0.72);
    } else if (id === 'mirror') {
      addBox(g, 0.82, 1.85, 0.08, c, 0, 0.95, 0, 0.3, 0.6);
      addBox(g, 0.68, 1.72, 0.09, '#e0f2fe', 0, 0.95, 0.02, 0.06, 0.75);
    } else if (id === 'tub') {
      addBox(g, 1.85, 0.64, 0.98, c, 0, 0.34, 0, 0.18);
      addBox(g, 1.62, 0.12, 0.76, '#38bdf8', 0, 0.6, 0, 0.1, 0.2, 0.82);
    } else if (id === 'jacuzzi') {
      addBox(g, 2.35, 0.74, 2.15, '#334155', 0, 0.37, 0, 0.4);
      addBox(g, 2.12, 0.16, 1.92, c, 0, 0.68, 0, 0.08, 0.25, 0.85);
      if (!isGhost) { const pl = new T.PointLight('#38bdf8', 0.95, 7); pl.position.set(0, 1.1, 0); g.add(pl); }
    } else if (id === 'sink') {
      addBox(g, 1.6, 0.82, 0.62, c, 0, 0.41, 0, 0.35);
      addBox(g, 1.45, 0.84, 0.05, '#e0f2fe', 0, 1.54, -0.26, 0.08, 0.65);
    } else if (id === 'shower') {
      addBox(g, 1.25, 0.12, 1.25, '#f8fafc', 0, 0.06, 0);
      addBox(g, 1.22, 2.15, 0.06, c, 0, 1.12, -0.6, 0.1, 0.2, 0.4);
      addBox(g, 0.06, 2.15, 1.22, c, -0.6, 1.12, 0, 0.1, 0.2, 0.4);
      addBox(g, 0.06, 2.15, 1.22, c, 0.6, 1.12, 0, 0.1, 0.2, 0.4);
    } else if (id === 'laundry') {
      addBox(g, 1.4, 0.95, 0.72, c, 0, 0.48, 0, 0.3);
      addCyl(g, 0.24, 0.24, 0.06, '#38bdf8', -0.35, 0.48, 0.36, 14).rotation.x = Math.PI / 2;
      addCyl(g, 0.24, 0.24, 0.06, '#334155', 0.35, 0.48, 0.36, 14).rotation.x = Math.PI / 2;
    } else if (id === 'crib') {
      addBox(g, 1.3, 0.24, 0.82, '#ffffff', 0, 0.38, 0);
      [[-0.62, -0.39], [0.62, -0.39], [-0.62, 0.39], [0.62, 0.39]].forEach(([px, pz]) => addCyl(g, 0.04, 0.04, 0.98, c, px, 0.49, pz, 8));
      addBox(g, 1.28, 0.06, 0.06, c, 0, 0.94, 0.39); addBox(g, 1.28, 0.06, 0.06, c, 0, 0.94, -0.39);
    } else if (id === 'kidsbed') {
      addBox(g, 1.35, 0.3, 1.95, '#f59e0b', 0, 0.2, 0);
      addBox(g, 1.24, 0.26, 1.82, c, 0, 0.42, 0.04);
      addBox(g, 0.65, 0.16, 0.34, '#ffffff', 0, 0.6, -0.68);
    } else if (id === 'kidsdesk') {
      addBox(g, 1.35, 0.08, 0.72, c, 0, 0.68, 0);
      addBox(g, 0.08, 0.66, 0.66, '#ffffff', -0.58, 0.33, 0);
      addBox(g, 0.08, 0.66, 0.66, '#ffffff', 0.58, 0.33, 0);
    } else if (id === 'toys') {
      addBox(g, 1.1, 0.52, 0.64, c, 0, 0.26, 0);
      addSph(g, 0.18, '#92400e', 0.26, 0.68, 0);
      addBox(g, 0.26, 0.26, 0.26, '#38bdf8', -0.25, 0.64, 0.05);
    } else if (id === 'teepee') {
      const cn = new T.Mesh(new T.ConeGeometry(0.95, 1.85, 6), mat(c, 0.85));
      cn.position.y = 0.92; cn.castShadow = true; g.add(cn);
      addBox(g, 1.6, 0.06, 1.6, '#fef3c7', 0, 0.03, 0);
    } else if (id === 'petbed') {
      addCyl(g, 0.55, 0.58, 0.18, c, 0, 0.09, 0, 16);
      addCyl(g, 0.42, 0.42, 0.12, '#fef3c7', 0, 0.14, 0, 14);
      addCyl(g, 0.13, 0.15, 0.08, '#e11d48', 0.75, 0.04, 0.1, 10);
    } else if (id === 'pergola') {
      [[-1.8, -1.4], [1.8, -1.4], [-1.8, 1.4], [1.8, 1.4]].forEach(([px, pz]) => addBox(g, 0.16, 2.55, 0.16, c, px, 1.28, pz));
      for (let rx = -1.8; rx <= 1.8; rx += 0.6) addBox(g, 0.1, 0.14, 3.0, c, rx, 2.58, 0);
      addBox(g, 3.8, 0.14, 0.16, c, 0, 2.48, -1.4); addBox(g, 3.8, 0.14, 0.16, c, 0, 2.48, 1.4);
      if (!isGhost) { const pl = new T.PointLight('#fde68a', 1.1, 10); pl.position.set(0, 2.25, 0); g.add(pl); }
    } else if (id === 'firepit') {
      addCyl(g, 0.78, 0.85, 0.42, c, 0, 0.21, 0, 14);
      const fl = new T.Mesh(new T.ConeGeometry(0.35, 0.65, 7), emMat('#fb923c', '#ea580c', 1.4));
      fl.position.set(0, 0.65, 0); g.add(fl);
      if (animFlames && !isGhost) animFlames.push(fl);
      if (!isGhost) { const pl = new T.PointLight('#fb923c', 1.4, 11); pl.position.set(0, 0.9, 0); g.add(pl); }
    } else if (id === 'bbq') {
      addBox(g, 1.4, 0.98, 0.78, c, 0, 0.49, 0);
      const em = new T.Mesh(new T.BoxGeometry(1.12, 0.12, 0.56), emMat('#f97316', '#ea580c', 1.25));
      em.position.y = 1.0; g.add(em);
    } else if (id === 'swing') {
      addCyl(g, 0.06, 0.06, 2.2, '#5c3415', -1.1, 1.1, 0, 8);
      addCyl(g, 0.06, 0.06, 2.2, '#5c3415', 1.1, 1.1, 0, 8);
      addBox(g, 2.4, 0.12, 0.12, '#5c3415', 0, 2.2, 0);
      addBox(g, 1.45, 0.14, 0.65, c, 0, 0.62, 0);
      addBox(g, 1.45, 0.52, 0.12, c, 0, 0.92, -0.28);
    } else if (id === 'patiotable') {
      addCyl(g, 0.85, 0.85, 0.08, '#f8fafc', 0, 0.76, 0, 16);
      addCyl(g, 0.05, 0.05, 2.35, '#1e293b', 0, 1.18, 0, 8);
      const umb = new T.Mesh(new T.ConeGeometry(1.45, 0.55, 10), mat(c, 0.75));
      umb.position.y = 2.42; g.add(umb);
    } else if (id === 'fountain') {
      addCyl(g, 1.1, 1.2, 0.45, c, 0, 0.22, 0, 16);
      addCyl(g, 0.95, 0.95, 0.1, '#38bdf8', 0, 0.42, 0, 16);
      addCyl(g, 0.2, 0.3, 1.15, c, 0, 0.82, 0, 12);
      addCyl(g, 0.55, 0.18, 0.22, c, 0, 1.38, 0, 14);
    } else if (id === 'xmas_tree') {
      addCyl(g, 0.16, 0.22, 0.55, '#5c3415', 0, 0.28, 0, 8);
      [[1.08, 1.32, 0.95], [0.82, 1.15, 1.65], [0.54, 0.95, 2.28]].forEach(([rad, h, y], layer) => {
        const cn = new T.Mesh(new T.ConeGeometry(rad, h, 9), mat(c, 0.8)); cn.position.y = y; cn.castShadow = true; g.add(cn);
        // Colorful ornaments!
        const oCols = ['#ef4444', '#facc15', '#38bdf8', '#f472b6'];
        for (let o = 0; o < 5; o++) {
          const ang = (o / 5) * Math.PI * 2 + layer;
          const orb = new T.Mesh(new T.SphereGeometry(0.085, 8, 8), emMat(oCols[(o + layer) % 4], oCols[(o + layer) % 4], 0.85));
          orb.position.set(Math.cos(ang) * (rad * 0.78), y - 0.18, Math.sin(ang) * (rad * 0.78));
          g.add(orb);
        }
      });
      const star = new T.Mesh(new T.OctahedronGeometry(0.24), emMat('#fde047', '#f59e0b', 1.35));
      star.position.y = 2.86; g.add(star);
      if (!isGhost) { const pl = new T.PointLight('#fde047', 1.25, 10); pl.position.set(0, 1.9, 0.4); g.add(pl); }
    } else if (id === 'snowman') {
      addSph(g, 0.48, '#f8fafc', 0, 0.48, 0);
      addSph(g, 0.34, '#f8fafc', 0, 1.14, 0);
      addSph(g, 0.24, '#f8fafc', 0, 1.62, 0);
      addCyl(g, 0.24, 0.24, 0.28, '#1e293b', 0, 1.9, 0, 10);
      addCyl(g, 0.32, 0.32, 0.08, '#e11d48', 0, 1.4, 0, 12);
    } else if (id === 'aquarium') {
      addBox(g, 2.0, 0.84, 0.68, '#1f2937', 0, 0.42, 0);
      addBox(g, 1.9, 0.94, 0.6, '#0ea5e9', 0, 1.3, 0, 0.08, 0.2, 0.58);
      if (!isGhost) { const pl = new T.PointLight('#38bdf8', 0.9, 7); pl.position.set(0, 1.3, 0.4); g.add(pl); }
    } else if (id === 'giftpile') {
      addBox(g, 0.58, 0.48, 0.58, c, -0.25, 0.24, 0.1);
      addBox(g, 0.46, 0.38, 0.46, '#2563eb', 0.32, 0.19, -0.05);
      addBox(g, 0.4, 0.34, 0.4, '#f59e0b', 0.04, 0.62, 0.02);
    } else if (id === 'djbooth') {
      addBox(g, 1.85, 1.05, 0.78, '#0f172a', 0, 0.52, 0, 0.3, 0.4);
      const neon = new T.Mesh(new T.BoxGeometry(1.65, 0.72, 0.06), emMat(c, c, 1.1));
      neon.position.set(0, 0.52, 0.4); g.add(neon);
      addCyl(g, 0.22, 0.22, 0.05, '#e2e8f0', -0.42, 1.08, 0, 14);
      addCyl(g, 0.22, 0.22, 0.05, '#e2e8f0', 0.42, 1.08, 0, 14);
    } else if (id === 'photoarch') {
      addCyl(g, 0.08, 0.08, 2.4, c, -1.1, 1.2, 0, 10);
      addCyl(g, 0.08, 0.08, 2.4, c, 1.1, 1.2, 0, 10);
      const top = new T.Mesh(new T.BoxGeometry(2.35, 0.22, 0.16), emMat(c, '#fde047', 0.95));
      top.position.set(0, 2.42, 0); g.add(top);
    } else if (id === 'arch_wall') {
      addBox(g, 3.0, 2.8, 0.22, c, 0, 1.4, 0, 0.85, 0.05);
      addBox(g, 3.04, 0.14, 0.26, '#e2e8f0', 0, 0.07, 0);
      addBox(g, 3.04, 0.1, 0.26, '#e2e8f0', 0, 2.75, 0);
    } else if (id === 'arch_glass') {
      addBox(g, 3.0, 2.75, 0.06, '#bae6fd', 0, 1.38, 0, 0.05, 0.2, 0.35);
      addBox(g, 3.04, 0.12, 0.12, c, 0, 0.06, 0);
      addBox(g, 3.04, 0.12, 0.12, c, 0, 2.74, 0);
      [-1.46, -0.5, 0.5, 1.46].forEach(x => addBox(g, 0.08, 2.75, 0.12, c, x, 1.38, 0));
    } else if (id === 'arch_slat') {
      addBox(g, 2.4, 0.08, 0.16, '#1e293b', 0, 0.04, 0);
      addBox(g, 2.4, 0.08, 0.16, '#1e293b', 0, 2.66, 0);
      for (let sx = -1.08; sx <= 1.09; sx += 0.24) addBox(g, 0.09, 2.62, 0.12, c, sx, 1.35, 0, 0.65);
    } else if (id === 'arch_column') {
      addBox(g, 0.66, 0.22, 0.66, '#d4af37', 0, 0.11, 0, 0.25, 0.7);
      addCyl(g, 0.24, 0.27, 2.6, c, 0, 1.5, 0, 16, 0.2, 0.1);
      addBox(g, 0.68, 0.2, 0.68, '#d4af37', 0, 2.86, 0, 0.25, 0.7);
    } else if (id === 'arch_archway') {
      addBox(g, 0.55, 2.8, 0.32, c, -1.22, 1.4, 0, 0.8);
      addBox(g, 0.55, 2.8, 0.32, c, 1.22, 1.4, 0, 0.8);
      addBox(g, 3.0, 0.52, 0.34, c, 0, 2.58, 0, 0.8);
      addBox(g, 1.9, 0.12, 0.36, '#d4af37', 0, 2.34, 0, 0.3, 0.6);
    } else if (id === 'arch_chandelier') {
      addCyl(g, 0.04, 0.04, 0.7, '#d4af37', 0, 2.65, 0, 8);
      addCyl(g, 0.55, 0.42, 0.18, '#d4af37', 0, 2.28, 0, 16, 0.2, 0.8);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bulb = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), emMat('#fffbeb', c, 1.4));
        bulb.position.set(Math.cos(ang) * 0.48, 2.15, Math.sin(ang) * 0.48); g.add(bulb);
      }
      if (!isGhost) { const pl = new T.PointLight('#fde68a', 1.45, 13); pl.position.set(0, 2.0, 0); g.add(pl); }
    } else if (id === 'arch_hedge') {
      addBox(g, 2.6, 1.15, 0.68, c, 0, 0.58, 0, 0.92);
      addBox(g, 2.64, 0.14, 0.7, '#f8fafc', 0, 1.16, 0, 0.85);
    } else if (id === 'arch_fence') {
      addBox(g, 3.0, 0.12, 0.08, c, 0, 0.45, 0);
      addBox(g, 3.0, 0.12, 0.08, c, 0, 1.15, 0);
      for (let fx = -1.38; fx <= 1.39; fx += 0.34) addBox(g, 0.14, 1.4, 0.12, c, fx, 0.7, 0);
    } else if (id === 'arch_deck') {
      addBox(g, 3.0, 0.18, 3.0, c, 0, 0.09, 0, 0.72);
      addBox(g, 3.04, 0.08, 3.04, '#5c3a21', 0, 0.04, 0);
    } else if (id === 'arch_planter') {
      addBox(g, 0.92, 0.65, 0.92, c, 0, 0.32, 0, 0.85);
      addCyl(g, 0.09, 0.12, 1.1, '#78350f', 0, 1.1, 0, 8);
      addSph(g, 0.55, '#4d7c0f', 0, 1.85, 0);
      addSph(g, 0.38, '#65a30d', 0.32, 1.65, 0.2);
      addSph(g, 0.36, '#3f6212', -0.28, 1.72, -0.18);
    } else {
      addBox(g, 1.0, 0.8, 1.0, c, 0, 0.4, 0);
    }

    if (isGhost) {
      g.traverse(ch => {
        if (ch.isMesh) {
          ch.castShadow = false;
          ch.receiveShadow = false;
          ch.material = new T.MeshStandardMaterial({
            color: '#4ade80', emissive: '#22c55e', emissiveIntensity: 0.4, transparent: true, opacity: 0.52
          });
        }
      });
    } else {
      g.userData = { kind: 'furniture', id: item.id, item };
      g.traverse(ch => { if (ch.isMesh) ch.userData = g.userData; });
    }
    return g;
  }

  // --- ARTICULATED LIVING 3D CHARACTERS (v7.0 Pose-Ready Rig) ---
  function buildActorMesh(actor) {
    const T = window.THREE;
    const g = new T.Group();
    const s = actor.scale || 1.0;

    // Articulated body rig so we can cleanly sit, sleep, warm, swim, dance
    const rig = new T.Group();
    g.add(rig);

    // Legs (pivoted at hip)
    const legL = new T.Group(); legL.position.set(-0.13 * s, 0.64 * s, 0);
    addCyl(legL, 0.095 * s, 0.085 * s, 0.62 * s, '#1e293b', 0, -0.31 * s, 0, 10);
    addBox(legL, 0.16 * s, 0.12 * s, 0.24 * s, '#451a03', 0, -0.58 * s, 0.04 * s);
    rig.add(legL);

    const legR = new T.Group(); legR.position.set(0.13 * s, 0.64 * s, 0);
    addCyl(legR, 0.095 * s, 0.085 * s, 0.62 * s, '#1e293b', 0, -0.31 * s, 0, 10);
    addBox(legR, 0.16 * s, 0.12 * s, 0.24 * s, '#451a03', 0, -0.58 * s, 0.04 * s);
    rig.add(legR);

    // Winter Coat / Torso
    addCyl(rig, 0.22 * s, (actor.isFemale ? 0.3 : 0.22) * s, 0.74 * s, actor.shirt || '#2563eb', 0, 0.98 * s, 0, 12);

    // Articulated Arms (pivoted at shoulder)
    const armL = new T.Group(); armL.position.set(-0.29 * s, 1.24 * s, 0);
    addCyl(armL, 0.075 * s, 0.065 * s, 0.56 * s, actor.shirt || '#2563eb', 0, -0.26 * s, 0, 8);
    rig.add(armL);

    const armR = new T.Group(); armR.position.set(0.29 * s, 1.24 * s, 0);
    addCyl(armR, 0.075 * s, 0.065 * s, 0.56 * s, actor.shirt || '#2563eb', 0, -0.26 * s, 0, 8);
    rig.add(armR);

    // Cozy Winter Scarf (optional)
    if (actor.scarf && actor.scarf !== 'none') {
      addCyl(rig, 0.21 * s, 0.23 * s, 0.14 * s, actor.scarf, 0, 1.34 * s, 0, 12);
      addBox(rig, 0.11 * s, 0.36 * s, 0.08 * s, actor.scarf, 0.1 * s, 1.15 * s, 0.19 * s);
    }

    // Head + Eyes + Rosy Cheeks
    addSph(rig, 0.22 * s, '#fed7aa', 0, 1.56 * s, 0);
    addSph(rig, 0.028 * s, '#0f172a', -0.075 * s, 1.58 * s, 0.19 * s);
    addSph(rig, 0.028 * s, '#0f172a', 0.075 * s, 1.58 * s, 0.19 * s);
    addSph(rig, 0.032 * s, '#fb7185', -0.12 * s, 1.52 * s, 0.17 * s);
    addSph(rig, 0.032 * s, '#fb7185', 0.12 * s, 1.52 * s, 0.17 * s);

    // Hair
    addSph(rig, 0.235 * s, actor.hair || '#1e293b', 0, 1.62 * s, -0.04 * s);
    if (actor.isFemale) {
      addBox(rig, 0.38 * s, 0.38 * s, 0.16 * s, actor.hair || '#451a03', 0, 1.42 * s, -0.16 * s);
    }

    // Nameplate
    const sp = makeLabelSprite(actor.name, actor.isPlayer ? 'rgba(232,72,101,0.92)' : (actor.isChild ? 'rgba(245,158,11,0.94)' : 'rgba(15,23,42,0.85)'));
    sp.position.set(0, 2.38 * s, 0); sp.scale.set(2.3, 0.52, 1); g.add(sp);

    // Sims Plumbob for active player
    let plumbob = null;
    if (actor.isMe) {
      plumbob = new T.Mesh(new T.OctahedronGeometry(0.24), emMat('#4ade80', '#22c55e', 0.9));
      plumbob.scale.set(0.75, 1.45, 0.75);
      plumbob.position.set(0, 2.9 * s, 0);
      g.add(plumbob);
    }

    // Pending question sprite
    const qSprite = makeLabelSprite('❓ Konuş!', 'rgba(234,179,8,0.96)', '#0f172a');
    qSprite.position.set(0, 3.0 * s, 0); qSprite.scale.set(1.9, 0.5, 1);
    qSprite.visible = false;
    g.add(qSprite);

    g.userData = { kind: actor.kind, id: actor.id, rig, legL, legR, armL, armR, plumbob, qSprite, baseScale: s, shirt: actor.shirt, hair: actor.hair, scarf: actor.scarf };
    g.traverse(ch => { if (ch.isMesh) ch.userData = { kind: actor.kind, id: actor.id }; });
    return g;
  }

  // --- DETAILED 3D PETS ---
  function buildPetMesh(pet) {
    const T = window.THREE;
    const g = new T.Group();
    const isDog = pet.kind === 'dog';
    const sc = isDog ? 1.12 : 0.86;
    const col = pet.col || '#f59e0b';
    // Body & 4 legs
    addBox(g, 0.42 * sc, 0.3 * sc, 0.74 * sc, col, 0, 0.34 * sc, 0);
    [[-0.14, -0.24], [0.14, -0.24], [-0.14, 0.24], [0.14, 0.24]].forEach(([lx, lz]) => addCyl(g, 0.055 * sc, 0.05 * sc, 0.24 * sc, col, lx * sc, 0.12 * sc, lz * sc, 8));
    // Head, snout, collar, ears, wagging tail
    addSph(g, 0.21 * sc, col, 0, 0.56 * sc, 0.36 * sc);
    addBox(g, 0.14 * sc, 0.11 * sc, 0.16 * sc, '#fef3c7', 0, 0.51 * sc, 0.52 * sc);
    addSph(g, 0.035 * sc, '#0f172a', 0, 0.54 * sc, 0.6 * sc);
    addCyl(g, 0.17 * sc, 0.17 * sc, 0.06 * sc, '#e11d48', 0, 0.46 * sc, 0.28 * sc, 10);
    addBox(g, 0.08 * sc, 0.16 * sc, 0.08 * sc, '#92400e', -0.12 * sc, 0.73 * sc, 0.34 * sc);
    addBox(g, 0.08 * sc, 0.16 * sc, 0.08 * sc, '#92400e', 0.12 * sc, 0.73 * sc, 0.34 * sc);
    const tail = addBox(g, 0.07 * sc, 0.32 * sc, 0.07 * sc, col, 0, 0.52 * sc, -0.4 * sc);
    tail.rotation.x = -0.45;
    const sp = makeLabelSprite(`${pet.icon} ${pet.name.split(' ')[0]}`, 'rgba(16,185,129,0.92)', '#fff');
    sp.position.set(0, 1.2 * sc, 0); sp.scale.set(1.75, 0.44, 1); g.add(sp);
    g.userData = { kind: 'pet', id: pet.id, tail };
    g.traverse(ch => { if (ch.isMesh) ch.userData = { kind: 'pet', id: pet.id }; });
    return g;
  }

  // --- 3D GREENHOUSE CROP MESHES ---
  function buildCropMesh(cropDef, stage) {
    const T = window.THREE;
    const g = new T.Group();
    if (stage === 0) return g; // empty
    const h = stage === 1 ? 0.22 : (stage === 2 ? 0.48 : 0.75);
    addCyl(g, 0.04, 0.05, h, '#15803d', 0, h / 2, 0, 6);
    if (stage >= 2) {
      addSph(g, 0.18, '#16a34a', -0.14, h * 0.65, 0);
      addSph(g, 0.18, '#16a34a', 0.14, h * 0.65, 0);
    }
    if (stage >= 3) {
      const bloom = new T.Mesh(new T.SphereGeometry(0.22, 10, 8), emMat(cropDef.col, cropDef.col, 0.35));
      bloom.position.set(0, h + 0.1, 0);
      g.add(bloom);
    }
    return g;
  }

  return { buildFurnitureMesh, buildActorMesh, buildPetMesh, buildCropMesh, makeLabelSprite };
})();

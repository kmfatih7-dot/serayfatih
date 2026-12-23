/* =========================================================
   SERAYLAND v6.0 — THE STUDIO EDITION (3D World Renderer)
   ACESFilmic ToneMapping, 2-Story 24m×14m Architectural Villa,
   PBR Procedural Floor & Wall Textures, Real 3D Ghost Preview
   & Floor Grid, 3D Greenhouse Plots, Floating 3D Popups,
   Articulated Characters, 3D Pets, Party Mode & Fireworks
   ========================================================= */
window.SERAY_RENDERER = (() => {
  const DATA = window.SERAY_DATA;
  const TEX = window.SERAY_TEXTURES;
  const F3D = window.SERAY_FURN3D;

  let renderer = null, scene = null, camera = null, canvas = null;
  let worldGroup = null, floor2Group = null, furnGroup = null, actorsGroup = null, cropGroup = null, fxGroup = null;
  let sunLight = null, hemiLight = null, snowSystem = null, partyLight = null;
  let raycaster = null, groundPlane = null, floor2Plane = null;
  let gridHelper1 = null, gridHelper2 = null;
  let interactiveWorldMeshes = [];
  let canvasRect = { left: 0, top: 0, width: 1, height: 1 };
  let ndcVec = null, planePt = null;

  let currentBuiltZone = null;
  let currentWallMode = 'half';
  let currentFloorTheme = 'oak';
  let currentWallTheme = 'warm_cream';

  let furnMeshes = new Map();
  let actorMeshes = new Map();
  let cropMeshes = new Map();
  let animFlames = [];
  let animLights = [];
  let floatingPopups = [];
  let fireworks = [];
  let metrobusMesh = null, ferryMesh = null;
  let ghostMesh = null, ghostType = null, ghostCol = null;

  const FLOOR1_Y = 0.36;
  const FLOOR2_Y = 3.86;

  // 360° Orbit & Pan Camera State
  const cam = {
    theta: 0.62,
    phi: 0.94,
    radius: 34,
    target: { x: 0, y: 1.4, z: 3 },
    targetRadius: 34,
  };

  function init(cv) {
    canvas = cv;
    const T = window.THREE;
    if (!T) { console.error('Three.js yüklenemedi!'); return; }

    const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth < 1024);
    renderer = new T.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.6));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = isMobile ? T.BasicShadowMap : T.PCFSoftShadowMap;
    renderer.outputEncoding = T.sRGBEncoding;
    if (T.ACESFilmicToneMapping) {
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
    }

    scene = new T.Scene();
    scene.background = new T.Color('#13223d');
    scene.fog = new T.FogExp2('#13223d', 0.0068);

    camera = new T.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.2, 260);
    raycaster = new T.Raycaster();
    ndcVec = new T.Vector2();
    planePt = new T.Vector3();
    groundPlane = new T.Plane(new T.Vector3(0, 1, 0), -FLOOR1_Y);
    floor2Plane = new T.Plane(new T.Vector3(0, 1, 0), -FLOOR2_Y);

    hemiLight = new T.HemisphereLight('#d6eeff', '#3a4a3a', 0.78);
    scene.add(hemiLight);

    sunLight = new T.DirectionalLight('#fff2dc', 1.18);
    sunLight.position.set(28, 42, 24);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = isMobile ? 1024 : 2048;
    sunLight.shadow.mapSize.height = isMobile ? 1024 : 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 135;
    const d = 44;
    sunLight.shadow.camera.left = -d; sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d; sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    worldGroup = new T.Group();
    floor2Group = new T.Group();
    furnGroup = new T.Group();
    actorsGroup = new T.Group();
    cropGroup = new T.Group();
    fxGroup = new T.Group();
    scene.add(worldGroup);
    scene.add(floor2Group);
    scene.add(furnGroup);
    scene.add(actorsGroup);
    scene.add(cropGroup);
    scene.add(fxGroup);

    // Architectural Build Grids + Room Guide Labels (Floor 1 & Floor 2)
    gridHelper1 = new T.GridHelper(24, 48, 0xfacc15, 0x38bdf8);
    gridHelper1.position.set(0, FLOOR1_Y + 0.03, 3.5);
    gridHelper1.scale.set(1, 1, 14 / 24);
    gridHelper1.material.opacity = 0.28; gridHelper1.material.transparent = true;
    gridHelper1.visible = false;
    [[-6.2, -1.5, '🛋️ Salon'], [6.2, -1.5, '🍳 Mutfak & Yemek']].forEach(([rx, rz, txt]) => {
      const sp = F3D.makeLabelSprite(txt, 'rgba(15,23,42,0.82)', '#ffd166');
      sp.position.set(rx, 0.7, rz); sp.scale.set(2.4, 0.55, 1); gridHelper1.add(sp);
    });
    scene.add(gridHelper1);

    gridHelper2 = new T.GridHelper(24, 48, 0xfacc15, 0x38bdf8);
    gridHelper2.position.set(0, FLOOR2_Y + 0.03, 3.5);
    gridHelper2.scale.set(1, 1, 14 / 24);
    gridHelper2.material.opacity = 0.32; gridHelper2.material.transparent = true;
    gridHelper2.visible = false;
    [[-7.2, -2.0, '🛏️ Ebeveyn Odası'], [0.8, -2.0, '🛁 Spa Banyo'], [7.8, -2.0, '💻 Ofis / Çocuk']].forEach(([rx, rz, txt]) => {
      const sp = F3D.makeLabelSprite(txt, 'rgba(15,23,42,0.82)', '#ffd166');
      sp.position.set(rx, 0.7, rz); sp.scale.set(2.5, 0.55, 1); gridHelper2.add(sp);
    });
    scene.add(gridHelper2);

    buildSnowParticles();
    resize();
    window.addEventListener('resize', resize);
  }

  function resize() {
    if (!renderer || !camera) return;
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (canvas) { const r = canvas.getBoundingClientRect(); canvasRect = { left: r.left, top: r.top, width: r.width || w, height: r.height || h }; }
  }

  function mat(c, r = 0.65, m = 0.08, op = 1) {
    return new window.THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, transparent: op < 1, opacity: op });
  }
  function addBox(parent, w, h, d, c, x, y, z, r = 0.65, m = 0.08, op = 1) {
    const mesh = new window.THREE.Mesh(new window.THREE.BoxGeometry(w, h, d), mat(c, r, m, op));
    mesh.position.set(x, y, z);
    mesh.castShadow = op >= 0.7;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function addTexBox(parent, w, h, d, tex, x, y, z, r = 0.6) {
    const mesh = new window.THREE.Mesh(new window.THREE.BoxGeometry(w, h, d), new window.THREE.MeshStandardMaterial({ map: tex, roughness: r }));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function addCyl(parent, rt, rb, h, c, x, y, z, seg = 12) {
    const mesh = new window.THREE.Mesh(new window.THREE.CylinderGeometry(rt, rb, h, seg), mat(c, 0.55, 0.1));
    mesh.position.set(x, y, z);
    mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function addPineTree(parent, x, z, s = 1) {
    const T = window.THREE;
    const g = new T.Group(); g.position.set(x, 0, z);
    addCyl(g, 0.16 * s, 0.25 * s, 1.1 * s, '#5c3415', 0, 0.55 * s, 0, 8);
    [[1.35, 1.55, 1.4], [1.02, 1.45, 2.3], [0.68, 1.25, 3.05]].forEach(([rad, h, y]) => {
      const c = new T.Mesh(new T.ConeGeometry(rad * s, h * s, 8), mat('#1b5e3c', 0.85));
      c.position.y = y * s; c.castShadow = true; g.add(c);
      const sn = new T.Mesh(new T.ConeGeometry(rad * 0.74 * s, h * 0.42 * s, 8), mat('#f1f5f9', 0.72));
      sn.position.y = (y + h * 0.3) * s; g.add(sn);
    });
    parent.add(g);
  }

  function addStreetLamp(parent, x, z) {
    const T = window.THREE;
    const g = new T.Group(); g.position.set(x, 0, z);
    addCyl(g, 0.08, 0.13, 4.4, '#1e293b', 0, 2.2, 0, 8);
    addBox(g, 0.95, 0.08, 0.08, '#1e293b', 0.44, 4.35, 0);
    const bulb = new T.Mesh(new T.SphereGeometry(0.22, 10, 8), new T.MeshStandardMaterial({ color: '#fef08a', emissive: '#f59e0b', emissiveIntensity: 1.0 }));
    bulb.position.set(0.86, 4.2, 0); g.add(bulb);
    const pl = new T.PointLight('#fde68a', 0.9, 15);
    pl.position.set(0.86, 3.9, 0); g.add(pl);
    animLights.push({ l: pl, max: 1.15 });
    parent.add(g);
  }

  function addRealisticHouse(parent, cfg) {
    const T = window.THREE;
    const g = new T.Group(); g.position.set(cfg.x, 0, cfg.z);
    const { w, d, wallCol, roofCol, trimCol } = cfg;
    addBox(g, w + 0.5, 0.45, d + 0.5, '#64748b', 0, 0.22, 0, 0.9);
    addBox(g, w, 3.5, d, wallCol, 0, 2.2, 0, 0.72);
    addBox(g, w + 0.16, 0.24, d + 0.16, trimCol, 0, 3.95, 0, 0.5);
    const roof = new T.Mesh(new T.ConeGeometry(Math.max(w, d) * 0.76, 2.4, 4), mat(roofCol, 0.68));
    roof.position.set(0, 5.15, 0); roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
    const snowCap = new T.Mesh(new T.ConeGeometry(Math.max(w, d) * 0.62, 1.45, 4), mat('#f8fafc', 0.65));
    snowCap.position.set(0, 5.65, 0); snowCap.rotation.y = Math.PI / 4; g.add(snowCap);
    addBox(g, 0.7, 1.8, 0.7, '#7f1d1d', w * 0.26, 5.3, -d * 0.2);
    addBox(g, 1.25, 2.3, 0.2, '#5c3415', 0, 1.55, d / 2 + 0.05);
    addBox(g, 2.6, 0.18, 1.3, '#cbd5e1', 0, 0.25, d / 2 + 0.65);
    const winMat = new T.MeshStandardMaterial({ color: '#fef3c7', emissive: '#fbbf24', emissiveIntensity: 0.78, roughness: 0.14 });
    [-w * 0.3, w * 0.3].forEach(wx => {
      const win = new T.Mesh(new T.BoxGeometry(1.4, 1.3, 0.12), winMat);
      win.position.set(wx, 2.2, d / 2 + 0.04); g.add(win);
      addBox(g, 1.55, 0.12, 0.2, trimCol, wx, 1.54, d / 2 + 0.08);
    });
    const swin = new T.Mesh(new T.BoxGeometry(0.12, 1.3, 1.6), winMat);
    swin.position.set(w / 2 + 0.04, 2.2, 0); g.add(swin);
    const swin2 = swin.clone(); swin2.position.x = -w / 2 - 0.04; g.add(swin2);
    const sp = F3D.makeLabelSprite(cfg.name + ' (🚪 Gir)');
    sp.position.set(0, 6.9, 0); g.add(sp);
    g.traverse(ch => { if (ch.isMesh) ch.userData = { kind: 'neighbor_house', id: cfg.id }; });
    parent.add(g);
  }

  function clearGroup(grp) {
    while (grp.children.length) grp.remove(grp.children[0]);
  }

  function buildNeighborInteriorZone(npcId) {
    const T = window.THREE;
    const interior = DATA.NEIGHBOR_INTERIORS && DATA.NEIGHBOR_INTERIORS[npcId];
    if (!interior) { buildHomeNeighborhood('half', 'oak', 'warm_cream'); return; }
    const flTex = TEX.getFloorTex(interior.floorTheme || 'oak', 6, 4);
    const wlTex = TEX.getWallTex(interior.wallTheme || 'warm_cream', 4, 1);
    addBox(worldGroup, 14.8, 0.34, 10.8, '#334155', 0, 0.14, 0, 0.85);
    addTexBox(worldGroup, 14, 0.14, 10, flTex, 0, FLOOR1_Y - 0.05, 0, 0.45);
    addTexBox(worldGroup, 14, 3.2, 0.26, wlTex, 0, FLOOR1_Y + 1.6, -5.0);
    addTexBox(worldGroup, 0.26, 3.2, 10, wlTex, -7.0, FLOOR1_Y + 1.6, 0);
    addTexBox(worldGroup, 0.26, 3.2, 10, wlTex, 7.0, FLOOR1_Y + 1.6, 0);
    addTexBox(worldGroup, 14, 0.45, 0.24, wlTex, 0, FLOOR1_Y + 0.22, 5.0);
    const pl1 = new T.PointLight('#fff1d6', 1.3, 22); pl1.position.set(-3, 3.6, 0); worldGroup.add(pl1);
    const pl2 = new T.PointLight('#fde68a', 1.2, 22); pl2.position.set(3, 3.6, 0); worldGroup.add(pl2);
    const lbl = F3D.makeLabelSprite(`${interior.icon} ${interior.title}`, 'rgba(139,92,246,0.92)', '#fff');
    lbl.position.set(0, 4.4, -4.8); lbl.scale.set(4.2, 0.82, 1); worldGroup.add(lbl);
    (interior.items || []).forEach(it => {
      const fm = F3D.buildFurnitureMesh({ id: it.id, type: it.t, col: it.col }, animFlames, false);
      fm.position.set(it.x, FLOOR1_Y, it.z);
      fm.rotation.y = (it.rot || 0) * (Math.PI / 2);
      worldGroup.add(fm);
    });
  }

  function buildZone(zoneId, wallMode, floorTheme, wallTheme) {
    const T = window.THREE;
    currentBuiltZone = zoneId;
    currentWallMode = wallMode;
    currentFloorTheme = floorTheme;
    currentWallTheme = wallTheme;
    clearGroup(worldGroup);
    clearGroup(floor2Group);
    animLights = [];
    metrobusMesh = null;
    ferryMesh = null;

    const terrain = new T.Mesh(new T.PlaneGeometry(160, 160), new T.MeshStandardMaterial({ map: TEX.getGrassTex(), roughness: 0.92 }));
    terrain.rotation.x = -Math.PI / 2; terrain.position.y = -0.02; terrain.receiveShadow = true;
    worldGroup.add(terrain);

    if (zoneId === 'home') buildHomeNeighborhood(wallMode, floorTheme, wallTheme);
    else if (zoneId && zoneId.startsWith('visit_')) buildNeighborInteriorZone(zoneId.replace('visit_', ''));
    else if (zoneId === 'school') buildSchoolZone();
    else if (zoneId === 'market') buildMarketZone();
    else if (zoneId === 'work') buildWorkZone();
    else if (zoneId === 'coast') buildCoastZone();
    interactiveWorldMeshes = [];
    worldGroup.traverse((obj) => {
      if (obj.isMesh && obj.userData && (obj.userData.kind === 'plot' || obj.userData.kind === 'neighbor_house')) {
        interactiveWorldMeshes.push(obj);
      }
    });
  }

  function buildHomeNeighborhood(wallMode, floorTheme, wallTheme) {
    const T = window.THREE;

    // 1. Beylikdüzü Boulevard (North, z = -26)
    const road = new T.Mesh(new T.BoxGeometry(120, 0.08, 7.2), new T.MeshStandardMaterial({ map: TEX.getAsphaltTex(), roughness: 0.88 }));
    road.position.set(0, 0.02, -26); road.receiveShadow = true; worldGroup.add(road);
    for (let x = -50; x <= 50; x += 5) addBox(worldGroup, 2.4, 0.09, 0.24, '#facc15', x, 0.03, -26);
    addBox(worldGroup, 120, 0.14, 2.0, '#94a3b8', 0, 0.06, -21.8);
    for (let x = -38; x <= 38; x += 15) addStreetLamp(worldGroup, x, -21.8);

    // 34BZ Metrobüs
    metrobusMesh = new T.Group();
    addBox(metrobusMesh, 8.2, 2.2, 2.2, '#f8fafc', 0, 1.3, 0, 0.32);
    addBox(metrobusMesh, 8.25, 0.58, 2.24, '#e11d48', 0, 0.88, 0, 0.4);
    addBox(metrobusMesh, 7.0, 0.78, 2.25, '#38bdf8', 0, 1.72, 0, 0.12, 0.35);
    [-2.8, 0, 2.8].forEach(wx => { addCyl(metrobusMesh, 0.4, 0.4, 2.35, '#0f172a', wx, 0.42, 0, 12).rotation.x = Math.PI / 2; });
    const mbLbl = F3D.makeLabelSprite('🚌 34BZ METROBÜS', 'rgba(225,29,72,0.92)', '#fff');
    mbLbl.position.set(0, 3.2, 0); mbLbl.scale.set(2.9, 0.62, 1); metrobusMesh.add(mbLbl);
    metrobusMesh.position.set(-34, 0, -26);
    worldGroup.add(metrobusMesh);

    // 2. Marmara Sea & Şehir Hatları Ferry (South, z = 34)
    const sea = new T.Mesh(new T.PlaneGeometry(160, 34), new T.MeshStandardMaterial({ map: TEX.getWaterTex(), roughness: 0.16, metalness: 0.35 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.01, 41); worldGroup.add(sea);
    addBox(worldGroup, 140, 0.45, 2.8, '#94a3b8', 0, 0.2, 24.5);

    ferryMesh = new T.Group();
    addBox(ferryMesh, 9.0, 1.2, 2.8, '#f8fafc', 0, 0.6, 0, 0.35);
    addBox(ferryMesh, 6.0, 1.2, 2.2, '#ffffff', 0, 1.6, 0, 0.3);
    addBox(ferryMesh, 5.2, 0.52, 2.26, '#fde047', 0, 1.72, 0, 0.18);
    addCyl(ferryMesh, 0.4, 0.46, 1.6, '#facc15', 0.4, 2.75, 0, 10);
    addCyl(ferryMesh, 0.42, 0.42, 0.26, '#0f172a', 0.4, 3.5, 0, 10);
    ferryMesh.position.set(-22, 0, 34);
    worldGroup.add(ferryMesh);

    // 3. Stone Driveways & Pathways
    addBox(worldGroup, 4.6, 0.06, 44, '#cbd5e1', 0, 0.02, 1);
    addBox(worldGroup, 54, 0.06, 3.6, '#cbd5e1', 0, 0.02, -8);

    // =========================================================================
    // 4. OUR HUGE 2-STORY ARCHITECTURAL VILLA (24m × 14m = 336 m² per floor!)
    //    Center: x = -12..12, z = -3.5..10.5 (hZ = 3.5)
    // =========================================================================
    const hW = 24, hD = 14, hZ = 3.5;
    const flTex = TEX.getFloorTex(floorTheme, 10, 6);
    const wlTex = TEX.getWallTex(wallTheme, 5, 1);

    // Stone Plinth Foundation & Front Porch Steps
    addBox(worldGroup, hW + 1.0, 0.34, hD + 1.0, '#475569', 0, 0.15, hZ, 0.88);
    addBox(worldGroup, 4.4, 0.22, 1.4, '#cbd5e1', 0, 0.11, 11.2, 0.75);
    addBox(worldGroup, 3.8, 0.12, 0.7, '#e2e8f0', 0, 0.06, 12.1, 0.75);

    // Floor 1 Textured Parquet/Marble Slab
    addTexBox(worldGroup, hW, 0.12, hD, flTex, 0, FLOOR1_Y - 0.06, hZ, 0.48);

    // Floor 1 Architectural Walls
    const wH = wallMode === 'full' ? 3.4 : (wallMode === 'half' ? 1.65 : 0.48);
    const wY = FLOOR1_Y + wH / 2;
    // North Back Wall (z = -3.5) with Panoramic Glass Window
    addTexBox(worldGroup, 7.6, wH, 0.28, wlTex, -8.2, wY, -3.5);
    addTexBox(worldGroup, 7.6, wH, 0.28, wlTex, 8.2, wY, -3.5);
    addTexBox(worldGroup, 8.8, Math.min(0.65, wH), 0.28, wlTex, 0, FLOOR1_Y + Math.min(0.65, wH) / 2, -3.5);
    if (wH > 0.7) {
      addBox(worldGroup, 8.6, wH - 0.65, 0.08, '#bae6fd', 0, FLOOR1_Y + 0.65 + (wH - 0.65) / 2, -3.5, 0.06, 0.25, 0.36);
      [-2.8, 0, 2.8].forEach(mx => addBox(worldGroup, 0.08, wH - 0.65, 0.12, '#1e293b', mx, FLOOR1_Y + 0.65 + (wH - 0.65) / 2, -3.5));
    }
    // West & East Side Walls with Terrace Windows
    addTexBox(worldGroup, 0.28, wH, 4.6, wlTex, -12, wY, -1.2);
    addTexBox(worldGroup, 0.28, wH, 4.6, wlTex, -12, wY, 8.2);
    if (wH > 0.7) addBox(worldGroup, 0.08, wH - 0.3, 4.8, '#bae6fd', -12, wY, 3.5, 0.06, 0.25, 0.36);

    addTexBox(worldGroup, 0.28, wH, 4.6, wlTex, 12, wY, -1.2);
    addTexBox(worldGroup, 0.28, wH, 4.6, wlTex, 12, wY, 8.2);
    if (wH > 0.7) addBox(worldGroup, 0.08, wH - 0.3, 4.8, '#bae6fd', 12, wY, 3.5, 0.06, 0.25, 0.36);

    // Interior Divider Partition (separates Salon West from Kitchen/Dining East with wide doorway)
    addTexBox(worldGroup, 0.22, Math.min(wH, 2.6), 4.6, wlTex, 0.2, FLOOR1_Y + Math.min(wH, 2.6) / 2, -1.2);
    // Front South Wall (low cutaway so interior is always crystal clear)
    const frontH = wallMode === 'full' ? 1.5 : 0.42;
    addTexBox(worldGroup, 9.6, frontH, 0.26, wlTex, -7.2, FLOOR1_Y + frontH / 2, 10.5);
    addTexBox(worldGroup, 9.6, frontH, 0.26, wlTex, 7.2, FLOOR1_Y + frontH / 2, 10.5);

    // Modern Open Wooden Staircase (Center-North rising to Floor 2!)
    for (let s = 0; s < 10; s++) {
      addBox(worldGroup, 1.5, 0.12, 0.42, '#78350f', -1.8, FLOOR1_Y + 0.22 + s * 0.34, -2.8 + s * 0.42);
    }

    // Warm Interior Ceiling Lights
    const homeLight1 = new T.PointLight('#fff1d6', 1.15, 22);
    homeLight1.position.set(-6, 3.6, hZ); worldGroup.add(homeLight1);
    const homeLight2 = new T.PointLight('#fff1d6', 1.15, 22);
    homeLight2.position.set(6, 3.6, hZ); worldGroup.add(homeLight2);

    // =========================================================================
    // 4B. FLOOR 2 (Y = 3.86) — Master Bedroom, Spa Bath, Home Office & Balcony
    // =========================================================================
    const fl2Tex = TEX.getFloorTex(floorTheme, 10, 6);
    addTexBox(floor2Group, hW, 0.18, hD, fl2Tex, 0, FLOOR2_Y - 0.09, hZ, 0.48);
    // Floor 2 Architectural Trim Band
    addBox(floor2Group, hW + 0.35, 0.22, hD + 0.35, '#1e293b', 0, FLOOR2_Y - 0.14, hZ, 0.4);
    // Floor 2 Walls
    const w2H = wallMode === 'full' ? 3.2 : (wallMode === 'half' ? 1.55 : 0.42);
    const w2Y = FLOOR2_Y + w2H / 2;
    addTexBox(floor2Group, hW, w2H, 0.26, wlTex, 0, w2Y, -3.5);
    addTexBox(floor2Group, 0.26, w2H, hD, wlTex, -12, w2Y, hZ);
    addTexBox(floor2Group, 0.26, w2H, hD, wlTex, 12, w2Y, hZ);
    // Floor 2 Interior Room Dividers (Bedroom | Spa Bath | Office/Kids)
    addTexBox(floor2Group, 0.22, Math.min(w2H, 2.2), 6.5, wlTex, -2.2, FLOOR2_Y + Math.min(w2H, 2.2) / 2, -0.2);
    addTexBox(floor2Group, 0.22, Math.min(w2H, 2.2), 6.5, wlTex, 3.8, FLOOR2_Y + Math.min(w2H, 2.2) / 2, -0.2);
    // Glass Marmara-View Balcony Railing along South Edge (z = 10.5)
    addBox(floor2Group, hW, 0.95, 0.08, '#bae6fd', 0, FLOOR2_Y + 0.48, 10.5, 0.08, 0.2, 0.42);
    addBox(floor2Group, hW, 0.07, 0.12, '#1e293b', 0, FLOOR2_Y + 0.96, 10.5);
    // Warm New Year's Festive String Lights along Balcony & Facade
    const nyCols = ['#ffd166', '#fb7185', '#4ade80', '#38bdf8', '#fde047'];
    for (let lx = -11.4, idx = 0; lx <= 11.4; lx += 1.35, idx++) {
      const col = nyCols[idx % nyCols.length];
      const sag = Math.abs(Math.sin(idx * 1.1)) * 0.14;
      const bulb = new T.Mesh(new T.SphereGeometry(0.085, 7, 6), new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.5 }));
      bulb.position.set(lx, FLOOR2_Y + 0.9 - sag, 10.62); floor2Group.add(bulb);
    }
    const f2Light = new T.PointLight('#fff1d6', 1.1, 24);
    f2Light.position.set(0, FLOOR2_Y + 3.2, hZ); floor2Group.add(f2Light);

    const homeLbl = F3D.makeLabelSprite('🏡 Fatih & Doğa 2 Katlı Villası', 'rgba(232,72,101,0.9)', '#fff');
    homeLbl.position.set(0, 8.2, -3.5); homeLbl.scale.set(4.0, 0.85, 1); worldGroup.add(homeLbl);

    // =========================================================================
    // 5. 3D WINTER GREENHOUSE (Kış Bahçesi Serası — West of Villa: x = -17.5)
    // =========================================================================
    addBox(worldGroup, 6.2, 0.16, 10.2, '#94a3b8', -17.2, 0.08, 3.5, 0.85);
    // Glass Greenhouse Frame
    [[-20.1, -1.4], [-14.3, -1.4], [-20.1, 8.4], [-14.3, 8.4]].forEach(([gx, gz]) => addBox(worldGroup, 0.14, 2.9, 0.14, '#1e293b', gx, 1.5, gz));
    addBox(worldGroup, 6.0, 0.1, 10.0, '#bae6fd', -17.2, 3.0, 3.5, 0.08, 0.2, 0.32);
    const ghLbl = F3D.makeLabelSprite('🌱 Kış Bahçesi Serası', 'rgba(22,163,74,0.92)', '#fff');
    ghLbl.position.set(-17.2, 4.1, 3.5); worldGroup.add(ghLbl);

    // 6 Clickable Raised Planter Beds (plots 0..5)
    for (let i = 0; i < 6; i++) {
      const col = i % 2, row = Math.floor(i / 2);
      const px = -18.5 + col * 2.6;
      const pz = 0.3 + row * 3.1;
      const bed = addBox(worldGroup, 1.75, 0.44, 1.75, '#78350f', px, 0.32, pz);
      const soil = addBox(worldGroup, 1.52, 0.46, 1.52, '#3f230e', px, 0.34, pz);
      bed.userData = { kind: 'plot', id: i };
      soil.userData = { kind: 'plot', id: i };
    }

    // =========================================================================
    // 6. HEATED BACKYARD POOL & BBQ LOUNGE (South-West & South-East: z = 16)
    // =========================================================================
    addBox(worldGroup, 11.5, 0.14, 6.8, '#cbd5e1', -8.5, 0.07, 16.5, 0.8);
    // Glowing Heated Pool
    addBox(worldGroup, 6.6, 0.24, 4.2, '#0ea5e9', -6.8, 0.14, 16.5, 0.1, 0.2, 0.86);
    const poolLight = new T.PointLight('#38bdf8', 0.9, 10);
    poolLight.position.set(-6.8, 0.8, 16.5); worldGroup.add(poolLight);
    // BBQ Grill
    addBox(worldGroup, 1.5, 1.0, 0.85, '#334155', -12.2, 0.54, 16.5);
    const embers = new T.Mesh(new T.BoxGeometry(1.15, 0.14, 0.56), new T.MeshStandardMaterial({ color: '#f97316', emissive: '#ea580c', emissiveIntensity: 1.25 }));
    embers.position.set(-12.2, 1.08, 16.5); worldGroup.add(embers);
    const bbqLbl = F3D.makeLabelSprite('🔥 Havuz & Barbekü Bahçesi', 'rgba(180,83,9,0.92)', '#fff');
    bbqLbl.position.set(-8.5, 2.7, 16.5); worldGroup.add(bbqLbl);

    // 7. 5 Distinct Neighbor Villas
    DATA.NEIGHBOR_HOUSES.forEach(nh => addRealisticHouse(worldGroup, nh));

    // 8. Snow-dusted Pines
    [[-32, -16], [-32, -4], [-32, 14], [32, -16], [32, -4], [33, 14], [-18, 20], [10, 20], [-10, -16], [10, -16]].forEach(([tx, tz], i) => {
      addPineTree(worldGroup, tx, tz, 0.95 + (i % 3) * 0.28);
    });
  }

  function buildSchoolZone() {
    addBox(worldGroup, 30, 0.12, 20, '#cbd5e1', 0, 0.05, 3);
    addBox(worldGroup, 20, 0.45, 8.5, '#64748b', 0, 0.22, -7);
    addBox(worldGroup, 19.4, 5.6, 8.0, '#fef3c7', 0, 3.2, -7);
    addBox(worldGroup, 20.4, 0.55, 8.8, '#b91c1c', 0, 6.2, -7);
    addBox(worldGroup, 4.6, 3.4, 0.45, '#78350f', 0, 2.1, -2.9);
    const winMat = new window.THREE.MeshStandardMaterial({ color: '#fef9c3', emissive: '#fbbf24', emissiveIntensity: 0.65 });
    [-6.8, -3.8, 3.8, 6.8].forEach(wx => {
      [2.2, 4.4].forEach(wy => {
        const w = new window.THREE.Mesh(new window.THREE.BoxGeometry(1.7, 1.3, 0.12), winMat);
        w.position.set(wx, wy, -2.96); worldGroup.add(w);
      });
    });
    const lbl = F3D.makeLabelSprite('🏫 BEYLİKDÜZÜ İLKOKULU', 'rgba(185,28,28,0.92)', '#fff');
    lbl.position.set(0, 7.6, -7); lbl.scale.set(4.6, 0.95, 1); worldGroup.add(lbl);
    addCyl(worldGroup, 0.08, 0.1, 6.8, '#e2e8f0', -10, 3.4, 2, 8);
    addBox(worldGroup, 2.0, 1.2, 0.08, '#dc2626', -9.0, 6.1, 2);
    addBox(worldGroup, 1.5, 1.9, 1.5, '#f59e0b', 10, 0.95, 4);
    const sl = addBox(worldGroup, 1.0, 0.15, 2.9, '#38bdf8', 10, 0.98, 5.7); sl.rotation.x = 0.55;
    [-15, -13, 14, 16].forEach((x, i) => addPineTree(worldGroup, x, -4 + i * 3, 1.15));
    addStreetLamp(worldGroup, -10, 10); addStreetLamp(worldGroup, 10, 10);
  }

  function buildMarketZone() {
    addBox(worldGroup, 30, 0.12, 22, '#e2e8f0', 0, 0.05, 2);
    addBox(worldGroup, 22, 5.0, 9.5, '#f8fafc', 0, 2.5, -6.5);
    addBox(worldGroup, 22.8, 1.1, 10.0, '#ea580c', 0, 5.3, -6.5);
    addBox(worldGroup, 15.5, 2.8, 0.15, '#bae6fd', 0, 1.7, -1.7, 0.1, 0.2, 0.45);
    const lbl = F3D.makeLabelSprite('🛒 İSTANBUL SÜPERMARKET & AVM', 'rgba(234,88,12,0.92)', '#fff');
    lbl.position.set(0, 6.8, -6.5); lbl.scale.set(5.0, 0.98, 1); worldGroup.add(lbl);
    [[-6.8, 1.8, '#16a34a', '🍊 Manav'], [0, 1.8, '#d97706', '🥐 Fırın & Pasta'], [6.8, 1.8, '#dc2626', '🎄 Yılbaşı Standı']].forEach(([sx, sz, col, txt]) => {
      addBox(worldGroup, 3.5, 1.05, 1.7, '#78350f', sx, 0.52, sz);
      addBox(worldGroup, 3.8, 0.28, 2.0, col, sx, 2.45, sz);
      addCyl(worldGroup, 0.06, 0.06, 2.4, '#475569', sx - 1.5, 1.2, sz - 0.65, 8);
      addCyl(worldGroup, 0.06, 0.06, 2.4, '#475569', sx + 1.5, 1.2, sz - 0.65, 8);
      const sl = F3D.makeLabelSprite(txt); sl.position.set(sx, 3.3, sz); sl.scale.set(2.5, 0.58, 1); worldGroup.add(sl);
    });
    addStreetLamp(worldGroup, -11, 9); addStreetLamp(worldGroup, 11, 9);
    [-16, 16].forEach(x => addPineTree(worldGroup, x, 4, 1.2));
  }

  function buildWorkZone() {
    addBox(worldGroup, 34, 0.12, 22, '#cbd5e1', 0, 0.05, 2);
    addBox(worldGroup, 12, 9.2, 8.5, '#1e293b', -8.5, 4.6, -5.5);
    const glassMat = new window.THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.45, roughness: 0.1, metalness: 0.55 });
    const gFront = new window.THREE.Mesh(new window.THREE.BoxGeometry(10.6, 7.6, 0.16), glassMat);
    gFront.position.set(-8.5, 4.6, -1.2); worldGroup.add(gFront);
    const tl = F3D.makeLabelSprite('🏢 BEYLİKDÜZÜ TEKNOPARK', 'rgba(15,23,42,0.92)', '#38bdf8');
    tl.position.set(-8.5, 10.2, -5.5); tl.scale.set(4.4, 0.92, 1); worldGroup.add(tl);

    addBox(worldGroup, 11, 4.5, 8.0, '#9f1239', 8.5, 2.25, -5.5);
    addBox(worldGroup, 11.6, 0.55, 8.6, '#fef3c7', 8.5, 4.65, -5.5);
    const cWin = new window.THREE.Mesh(new window.THREE.BoxGeometry(8.0, 2.4, 0.16), new window.THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: '#f59e0b', emissiveIntensity: 0.72 }));
    cWin.position.set(8.5, 1.9, -1.45); worldGroup.add(cWin);
    const cl = F3D.makeLabelSprite('☕ DOĞA & SELİN KIŞ KAFESİ', 'rgba(190,24,93,0.92)', '#fde68a');
    cl.position.set(8.5, 6.0, -5.5); cl.scale.set(4.4, 0.92, 1); worldGroup.add(cl);

    [[6, 3.2], [10.5, 3.2], [8.2, 6.5]].forEach(([cx, cz]) => {
      addCyl(worldGroup, 0.7, 0.7, 0.08, '#f8fafc', cx, 0.78, cz, 14);
      addCyl(worldGroup, 0.06, 0.06, 0.76, '#1e293b', cx, 0.38, cz, 8);
    });
    addStreetLamp(worldGroup, 0, 5.5); addStreetLamp(worldGroup, -13, 8); addStreetLamp(worldGroup, 14, 8);
  }

  function buildCoastZone() {
    const T = window.THREE;
    const sea = new T.Mesh(new T.PlaneGeometry(160, 48), new T.MeshStandardMaterial({ map: TEX.getWaterTex(), roughness: 0.14, metalness: 0.38 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.01, -20); worldGroup.add(sea);
    addBox(worldGroup, 68, 0.34, 20, '#cbd5e1', 0, 0.15, 6);
    addPineTree(worldGroup, 0, 1, 2.4);
    const star = new window.THREE.Mesh(new window.THREE.OctahedronGeometry(0.6), new window.THREE.MeshStandardMaterial({ color: '#fde047', emissive: '#f59e0b', emissiveIntensity: 1.3 }));
    star.position.set(0, 8.2, 1); worldGroup.add(star);
    const treePl = new window.THREE.PointLight('#fde047', 1.7, 20);
    treePl.position.set(0, 4.5, 1); worldGroup.add(treePl);
    const lbl = F3D.makeLabelSprite('🌊 BAKIRKÖY SAHİL & YILBAŞI MEYDANI', 'rgba(14,77,120,0.92)', '#fde047');
    lbl.position.set(0, 9.8, 1); lbl.scale.set(5.2, 0.98, 1); worldGroup.add(lbl);

    ferryMesh = new window.THREE.Group();
    addBox(ferryMesh, 9.0, 1.2, 2.8, '#f8fafc', 0, 0.6, 0);
    addBox(ferryMesh, 6.0, 1.2, 2.2, '#ffffff', 0, 1.6, 0);
    addCyl(ferryMesh, 0.4, 0.46, 1.6, '#facc15', 0.4, 2.75, 0, 10);
    ferryMesh.position.set(-16, 0, -12);
    worldGroup.add(ferryMesh);

    [-9, 9].forEach(bx => {
      addBox(worldGroup, 2.4, 0.48, 0.72, '#78350f', bx, 0.36, 3.2);
      addStreetLamp(worldGroup, bx, 0);
    });
  }

  function buildSnowParticles() {
    const T = window.THREE;
    const count = 480;
    const geo = new T.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 96;
      pos[i * 3 + 1] = Math.random() * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 96;
    }
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    snowSystem = new T.Points(geo, new T.PointsMaterial({ color: '#ffffff', size: 0.24, transparent: true, opacity: 0.82 }));
    scene.add(snowSystem);
  }

  // --- 3D FLOATING TEXT POPUPS (+₺1.200, +25 ❤️, etc.) ---
  function spawnFloatingText(wx, wy, wz, text, bg = 'rgba(22,163,74,0.92)') {
    if (!fxGroup) return;
    const sp = F3D.makeLabelSprite(text, bg, '#ffffff');
    sp.position.set(wx, wy, wz);
    sp.scale.set(2.4, 0.56, 1);
    fxGroup.add(sp);
    floatingPopups.push({ sp, life: 1.5 });
  }

  function launchFireworks() {
    if (!scene || !window.THREE) return;
    const T = window.THREE;
    const colors = [0xff4d6d, 0xffd166, 0x38bdf8, 0x4ade80, 0xc084fc];
    for (let b = 0; b < 4; b++) {
      const cx = (Math.random() - 0.5) * 28;
      const cy = 12 + Math.random() * 7;
      const cz = (Math.random() - 0.5) * 20;
      const count = 52;
      const pos = new Float32Array(count * 3);
      const vels = [];
      for (let i = 0; i < count; i++) {
        pos[i * 3] = cx; pos[i * 3 + 1] = cy; pos[i * 3 + 2] = cz;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        const sp = 0.1 + Math.random() * 0.15;
        vels.push({ x: Math.sin(ph) * Math.cos(th) * sp, y: Math.cos(ph) * sp, z: Math.sin(ph) * Math.sin(th) * sp });
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(pos, 3));
      const pts = new T.Points(geo, new T.PointsMaterial({ color: colors[(b + Math.floor(Math.random() * 5)) % 5], size: 0.5, transparent: true, opacity: 1 }));
      scene.add(pts);
      fireworks.push({ points: pts, vels, life: 1.45 });
    }
  }

  // --- MAIN FRAME SYNC ---
  function renderFrame(state, uiState, myRole) {
    if (!renderer || !scene || !state) return;
    const T = window.THREE;
    const now = performance.now() * 0.001;
    const flTheme = state.floorTheme || 'oak';
    const wlTheme = state.wallTheme || 'warm_cream';

    if (currentBuiltZone !== uiState.currentZone || currentWallMode !== uiState.wallMode || currentFloorTheme !== flTheme || currentWallTheme !== wlTheme) {
      buildZone(uiState.currentZone, uiState.wallMode, flTheme, wlTheme);
      clearGroup(actorsGroup);
      actorMeshes.clear();
    }

    // Floor 2 Visibility (activeFloor: 1 = Floor 1 only, 2 = Floor 2 + Floor 1 below, 0 = Full 2-Story House)
    const showFloor2 = uiState.currentZone === 'home' && (uiState.activeFloor === 2 || uiState.activeFloor === 0);
    floor2Group.visible = showFloor2;

    // Architectural Build Grid Visibility
    const inBuildHome = uiState.mode === 'build' && uiState.currentZone === 'home';
    gridHelper1.visible = inBuildHome && uiState.activeFloor !== 2;
    gridHelper2.visible = inBuildHome && uiState.activeFloor === 2;

    // Dynamic Sky & v7.0 Weather Atmosphere Engine
    const weather = state.weather || 'snow';
    const h = state.timeHour;
    const isNight = weather === 'clear_night' || (weather !== 'sunset' && (h >= 20 || h < 6));
    const isSunset = weather === 'sunset' || (weather !== 'clear_night' && ((h >= 17 && h < 20) || (h >= 6 && h < 8)));
    const zDef = DATA.ZONES.find(z => z.id === uiState.currentZone) || DATA.ZONES[0];
    let skyHex = isNight ? zDef.skyNight : (isSunset ? (zDef.skySunset || '#d88b6e') : zDef.skyDay);
    if (weather === 'blizzard') skyHex = '#64748b';
    else if (weather === 'cozy_fog') skyHex = '#94a3b8';
    else if (weather === 'clear_night') skyHex = '#090f24';
    else if (weather === 'sunset') skyHex = '#e07a5f';
    scene.background.lerp(new T.Color(skyHex), 0.05);
    scene.fog.color.copy(scene.background);
    scene.fog.density = weather === 'cozy_fog' ? 0.017 : (weather === 'blizzard' ? 0.014 : 0.0068);
    sunLight.intensity = isNight ? 0.36 : (isSunset ? 0.92 : (weather === 'blizzard' ? 0.68 : 1.2));
    hemiLight.intensity = isNight ? 0.5 : 0.85;
    animLights.forEach(item => { item.l.intensity = isNight ? item.max : (isSunset ? item.max * 0.68 : 0.18); });

    // Sync Home Furniture (Floor 1 & Floor 2!)
    furnGroup.visible = (uiState.currentZone === 'home');
    if (furnGroup.visible) {
      const activeIds = new Set();
      state.furniture.forEach(f => {
        const fFloor = f.floor || 1;
        const visibleOnFloor = (uiState.activeFloor === 0) || (uiState.activeFloor === 2) || (fFloor === 1);
        activeIds.add(f.id);
        let m = furnMeshes.get(f.id);
        if (!m || m.userData.item.col !== f.col || m.userData.item.type !== f.type) {
          if (m) furnGroup.remove(m);
          m = F3D.buildFurnitureMesh(f, animFlames, false);
          furnGroup.add(m);
          furnMeshes.set(f.id, m);
        }
        m.visible = visibleOnFloor;
        const baseY = fFloor === 2 ? FLOOR2_Y : FLOOR1_Y;
        m.position.set(f.x, baseY, f.z);
        m.rotation.y = (f.rot || 0) * (Math.PI / 2);
      });
      for (const [id, m] of furnMeshes.entries()) {
        if (!activeIds.has(id)) { furnGroup.remove(m); furnMeshes.delete(id); }
      }
    }

    // Sync 3D Greenhouse Crops
    cropGroup.visible = (uiState.currentZone === 'home');
    if (cropGroup.visible && state.greenhouse) {
      state.greenhouse.forEach((plot, idx) => {
        const cropDef = plot.cropId ? DATA.GARDEN_CROPS.find(c => c.id === plot.cropId) : null;
        let stage = 0;
        if (cropDef && plot.plantedAt) {
          const elapsed = (Date.now() - plot.plantedAt) / 1000;
          stage = elapsed >= cropDef.growSec ? 3 : (elapsed >= cropDef.growSec * 0.45 ? 2 : 1);
        }
        const key = `${idx}_${plot.cropId || 'none'}_${stage}`;
        const existing = cropMeshes.get(idx);
        if (!existing || existing.userData.key !== key) {
          if (existing) cropGroup.remove(existing);
          const cm = cropDef ? F3D.buildCropMesh(cropDef, stage) : new T.Group();
          const col = idx % 2, row = Math.floor(idx / 2);
          cm.position.set(-18.5 + col * 2.6, 0.56, 0.3 + row * 3.1);
          cm.userData = { key, kind: 'plot', id: idx };
          cm.traverse(ch => { if (ch.isMesh) ch.userData = { kind: 'plot', id: idx }; });
          cropGroup.add(cm);
          cropMeshes.set(idx, cm);
        }
      });
    }

    // Sync Actors (Players + Children + Zone NPCs + 3D Pets)
    const wantedActors = [];
    ['fatih', 'doga'].forEach(r => {
      const p = state.players[r];
      if (!p) return;
      if ((p.zone || 'home') === uiState.currentZone) {
        const w = p.wardrobe || {};
        wantedActors.push({
          id: 'player_' + r, kind: 'player', name: p.name, x: p.x, z: p.z, floor: p.floor || 1, pose: p.pose || 'idle',
          shirt: w.shirt || (r === 'fatih' ? '#2563eb' : '#ec4899'),
          hair: w.hair || (r === 'fatih' ? '#1e293b' : '#451a03'),
          scarf: w.scarf || (r === 'fatih' ? '#ef4444' : '#facc15'),
          isFemale: r === 'doga', isPlayer: true, isMe: r === myRole
        });
      }
    });
    (state.children || []).forEach(k => {
      const kidZone = k.atSchool ? 'school' : 'home';
      if (kidZone === uiState.currentZone) {
        wantedActors.push({
          id: 'kid_' + k.id, kind: 'child', name: `👶 ${k.name}`, x: k.x ?? 1.5, z: k.z ?? 3.5, floor: 1, pose: 'idle',
          shirt: k.color || '#f59e0b', hair: '#451a03', scarf: '#f8fafc', scale: k.stage === 'baby' ? 0.55 : 0.74,
          isChild: true, hasQuestion: state.pendingQuestion && state.pendingQuestion.childId === k.id
        });
      }
    });
    if (uiState.currentZone && uiState.currentZone.startsWith('visit_')) {
      const hostId = uiState.currentZone.replace('visit_', '');
      const hostNpc = DATA.NPCS.find(n => n.id === hostId);
      if (hostNpc) {
        wantedActors.push({
          id: hostNpc.id, kind: 'npc', name: hostNpc.name.split(' ')[0] + ' (Ev Sahibi)', x: 0.2, z: -0.6, floor: 1, pose: 'idle',
          shirt: hostNpc.shirt, hair: hostNpc.hair, scarf: '#f8fafc', isFemale: hostNpc.isFemale
        });
      }
    } else {
      DATA.NPCS.filter(n => n.zone === uiState.currentZone).forEach(n => {
        const rt = state.npcPos && state.npcPos[n.id];
        wantedActors.push({
          id: n.id, kind: 'npc', name: n.name.split(' ')[0], x: rt ? rt.x : n.homeX, z: rt ? rt.z : n.homeZ, floor: 1, pose: 'idle',
          shirt: n.shirt, hair: n.hair, scarf: '#f8fafc', isFemale: n.isFemale
        });
      });
    }

    const wantedIds = new Set(wantedActors.map(a => a.id));
    if (uiState.currentZone === 'home') {
      (state.pets || []).forEach(pet => wantedIds.add('pet_' + pet.id));
    }
    for (const [id, m] of actorMeshes.entries()) {
      if (!wantedIds.has(id)) { actorsGroup.remove(m); actorMeshes.delete(id); }
    }

    wantedActors.forEach(a => {
      let m = actorMeshes.get(a.id);
      if (!m || (a.isPlayer && (m.userData.shirt !== a.shirt || m.userData.hair !== a.hair || m.userData.scarf !== a.scarf))) {
        if (m) actorsGroup.remove(m);
        m = F3D.buildActorMesh(a);
        actorsGroup.add(m);
        actorMeshes.set(a.id, m);
      }
      const isVisit = uiState.currentZone && uiState.currentZone.startsWith('visit_');
      const inVilla = isVisit || (uiState.currentZone === 'home' && Math.abs(a.x) < 11.8 && a.z > -3.4 && a.z < 10.4);
      const yBase = inVilla ? (a.floor === 2 && showFloor2 ? FLOOR2_Y : FLOOR1_Y) : 0.06;
      const dx = a.x - m.position.x, dz = a.z - m.position.z;
      const moving = Math.hypot(dx, dz) > 0.04;
      m.position.x += dx * 0.16;
      m.position.z += dz * 0.16;
      m.position.y = yBase;
      const rig = m.userData.rig;
      if (moving) {
        m.rotation.y = Math.atan2(dx, dz);
        if (rig) { rig.position.y = Math.abs(Math.sin(now * 10)) * 0.05; rig.rotation.x = 0; }
        const swing = Math.sin(now * 10) * 0.52;
        m.userData.legL.rotation.x = swing; m.userData.legR.rotation.x = -swing;
        if (m.userData.armL) { m.userData.armL.rotation.x = -swing * 0.7; m.userData.armR.rotation.x = swing * 0.7; }
      } else if (a.pose === 'sit') {
        if (rig) { rig.position.y = -0.26; rig.rotation.x = 0; }
        m.userData.legL.rotation.x = -1.35; m.userData.legR.rotation.x = -1.35;
        if (m.userData.armL) { m.userData.armL.rotation.x = -0.45; m.userData.armR.rotation.x = -0.45; }
      } else if (a.pose === 'sleep') {
        if (rig) { rig.position.y = 0.52; rig.rotation.x = -Math.PI / 2; }
        m.userData.legL.rotation.x = 0; m.userData.legR.rotation.x = 0;
        if (m.userData.armL) { m.userData.armL.rotation.x = 0.15; m.userData.armR.rotation.x = 0.15; }
      } else if (a.pose === 'warm') {
        if (rig) { rig.position.y = 0; rig.rotation.x = 0; }
        m.userData.legL.rotation.x = 0; m.userData.legR.rotation.x = 0;
        if (m.userData.armL) { m.userData.armL.rotation.x = -1.05 + Math.sin(now * 5) * 0.1; m.userData.armR.rotation.x = -1.05 - Math.sin(now * 5) * 0.1; }
      } else if (a.pose === 'swim') {
        if (rig) { rig.position.y = -0.58 + Math.sin(now * 3) * 0.06; rig.rotation.x = 0; }
        if (m.userData.armL) { m.userData.armL.rotation.x = Math.sin(now * 4) * 0.7; m.userData.armR.rotation.x = -Math.sin(now * 4) * 0.7; }
      } else if (a.pose === 'dance') {
        if (rig) { rig.position.y = Math.abs(Math.sin(now * 8)) * 0.16; rig.rotation.x = 0; }
        if (m.userData.armL) { m.userData.armL.rotation.x = -2.2 + Math.sin(now * 8) * 0.4; m.userData.armR.rotation.x = -2.2 - Math.sin(now * 8) * 0.4; }
      } else {
        if (rig) { rig.position.y = 0; rig.rotation.x = 0; }
        m.userData.legL.rotation.x *= 0.85; m.userData.legR.rotation.x *= 0.85;
        if (m.userData.armL) { m.userData.armL.rotation.x *= 0.85; m.userData.armR.rotation.x *= 0.85; }
      }
      if (m.userData.plumbob) {
        m.userData.plumbob.rotation.y = now * 2.2;
        m.userData.plumbob.position.y = 2.9 + Math.sin(now * 3.5) * 0.1;
      }
      if (m.userData.qSprite) {
        m.userData.qSprite.visible = !!a.hasQuestion;
        if (a.hasQuestion) m.userData.qSprite.position.y = 2.7 + Math.sin(now * 5) * 0.15;
      }
    });

    // 3D Walking Pets inside Villa
    if (uiState.currentZone === 'home') {
      (state.pets || []).forEach((pet, idx) => {
        const pid = 'pet_' + pet.id;
        let pm = actorMeshes.get(pid);
        if (!pm) { pm = F3D.buildPetMesh(pet); actorsGroup.add(pm); actorMeshes.set(pid, pm); }
        const px = Math.sin(now * 0.55 + idx * 2.1) * 7.5;
        const pz = 3.5 + Math.cos(now * 0.42 + idx * 1.7) * 4.2;
        const dx = px - pm.position.x, dz = pz - pm.position.z;
        pm.position.set(px, FLOOR1_Y + Math.abs(Math.sin(now * 7 + idx)) * 0.08, pz);
        pm.rotation.y = Math.atan2(dx, dz);
        if (pm.userData.tail) pm.userData.tail.rotation.z = Math.sin(now * 14 + idx) * 0.38;
      });
    }

    // Party Mode Disco Light & Dancing
    if (state.partyActive && uiState.currentZone === 'home') {
      if (!partyLight) {
        partyLight = new T.PointLight('#ec4899', 2.6, 28);
        partyLight.position.set(0, 4.2, 3.5);
        scene.add(partyLight);
      }
      partyLight.visible = true;
      const partyCols = [0xec4899, 0x38bdf8, 0xfacc15, 0x4ade80, 0xa855f7];
      partyLight.color.setHex(partyCols[Math.floor(now * 4) % partyCols.length]);
      for (const m of actorMeshes.values()) {
        if (m.userData && m.userData.kind !== 'pet') m.position.y += Math.abs(Math.sin(now * 9)) * 0.16;
      }
    } else if (partyLight) {
      partyLight.visible = false;
    }

    // Floating 3D Popups Animation
    for (let i = floatingPopups.length - 1; i >= 0; i--) {
      const fp = floatingPopups[i];
      fp.life -= 0.016;
      fp.sp.position.y += 0.032;
      fp.sp.material.opacity = Math.max(0, Math.min(1, fp.life));
      if (fp.life <= 0) { fxGroup.remove(fp.sp); floatingPopups.splice(i, 1); }
    }

    // 3D Fireworks Animation
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      fw.life -= 0.016;
      const arr = fw.points.geometry.attributes.position.array;
      for (let j = 0; j < fw.vels.length; j++) {
        arr[j * 3] += fw.vels[j].x; arr[j * 3 + 1] += fw.vels[j].y; arr[j * 3 + 2] += fw.vels[j].z;
        fw.vels[j].y -= 0.004;
      }
      fw.points.geometry.attributes.position.needsUpdate = true;
      fw.points.material.opacity = Math.max(0, fw.life);
      if (fw.life <= 0) { scene.remove(fw.points); fireworks.splice(i, 1); }
    }

    // Real 3D Ghost Preview in Build Mode!
    if (inBuildHome && (uiState.buildTool === 'furniture' || (uiState.buildTool === 'move' && uiState.movingItemId)) && uiState.hoverWorld) {
      const previewType = uiState.buildTool === 'move'
        ? (state.furniture.find(x => x.id === uiState.movingItemId)?.type || uiState.selectedCatalogId)
        : uiState.selectedCatalogId;
      if (!ghostMesh || ghostType !== previewType) {
        if (ghostMesh) scene.remove(ghostMesh);
        ghostType = previewType;
        ghostMesh = F3D.buildFurnitureMesh({ type: previewType, col: uiState.selectedColor }, null, true);
        scene.add(ghostMesh);
      }
      ghostMesh.visible = true;
      const gY = uiState.activeFloor === 2 ? FLOOR2_Y : FLOOR1_Y;
      ghostMesh.position.set(uiState.hoverWorld.x, gY, uiState.hoverWorld.z);
      ghostMesh.rotation.y = (uiState.buildRot || 0) * (Math.PI / 2);
    } else if (ghostMesh) {
      ghostMesh.visible = false;
    }

    // Ambient World Motion
    if (metrobusMesh) { metrobusMesh.position.x += 0.16; if (metrobusMesh.position.x > 56) metrobusMesh.position.x = -56; }
    if (ferryMesh) { ferryMesh.position.x += 0.055; ferryMesh.position.y = Math.sin(now * 2) * 0.08; if (ferryMesh.position.x > 56) ferryMesh.position.x = -56; }
    animFlames.forEach(fl => { fl.scale.y = 0.85 + Math.sin(now * 14) * 0.25; });
    if (snowSystem) {
      const wMode = state.weather || 'snow';
      snowSystem.visible = (wMode === 'snow' || wMode === 'blizzard') && !(uiState.currentZone && uiState.currentZone.startsWith('visit_'));
      if (snowSystem.visible) {
        const pos = snowSystem.geometry.attributes.position.array;
        const fallSpd = wMode === 'blizzard' ? 0.18 : 0.06;
        const windX = wMode === 'blizzard' ? 0.11 : 0.0;
        for (let i = 0; i < pos.length; i += 3) {
          pos[i + 1] -= fallSpd; pos[i] += windX + Math.sin(now + i) * 0.015;
          if (pos[i + 1] < 0) pos[i + 1] = 26;
          if (pos[i] > 45) pos[i] = -45;
        }
        snowSystem.geometry.attributes.position.needsUpdate = true;
      }
    }

    // Smooth Orbit Camera
    cam.radius += (cam.targetRadius - cam.radius) * 0.12;
    cam.phi = Math.max(0.28, Math.min(1.4, cam.phi));
    const cx = cam.target.x + cam.radius * Math.sin(cam.phi) * Math.sin(cam.theta);
    const cy = cam.target.y + cam.radius * Math.cos(cam.phi);
    const cz = cam.target.z + cam.radius * Math.sin(cam.phi) * Math.cos(cam.theta);
    camera.position.set(cx, cy, cz);
    camera.lookAt(cam.target.x, cam.target.y, cam.target.z);

    renderer.render(scene, camera);
  }

  // Floor-Aware Raycast Pick
  function pickAt(clientX, clientY, activeFloor = 1, buildMode = false) {
    if (!camera || !raycaster) return null;
    const rect = canvasRect;
    ndcVec.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndcVec, camera);

    if (!buildMode) {
      // 1. Actors & Pets
      if (actorsGroup.children.length) {
        const aHits = raycaster.intersectObjects(actorsGroup.children, true);
        if (aHits.length > 0 && aHits[0].object.userData && aHits[0].object.userData.kind) {
          return { hitType: aHits[0].object.userData.kind, id: aHits[0].object.userData.id, point: aHits[0].point };
        }
      }
      // 2. Greenhouse Plots & Clickable Neighbor Villas (cached interactive meshes only -> 50x faster!)
      if (interactiveWorldMeshes.length) {
        const wHits = raycaster.intersectObjects(interactiveWorldMeshes, false);
        if (wHits.length > 0 && wHits[0].object.userData && wHits[0].object.userData.kind) {
          return { hitType: wHits[0].object.userData.kind, id: wHits[0].object.userData.id, point: wHits[0].point };
        }
      }
    }

    // 3. Furniture (visible on current floor)
    if (furnGroup.visible && furnGroup.children.length) {
      const fHits = raycaster.intersectObjects(furnGroup.children, true).filter(h => {
        let obj = h.object;
        while (obj && obj.parent !== furnGroup) obj = obj.parent;
        return obj && obj.visible;
      });
      if (fHits.length > 0 && fHits[0].object.userData && fHits[0].object.userData.kind === 'furniture') {
        return { hitType: 'furniture', id: fHits[0].object.userData.id, point: fHits[0].point };
      }
    }

    // 4. Floor Plane (Floor 2 plane when building on Floor 2, else Floor 1)
    const targetPlane = (activeFloor === 2) ? floor2Plane : groundPlane;
    if (raycaster.ray.intersectPlane(targetPlane, planePt)) {
      return { hitType: 'ground', point: { x: planePt.x, z: planePt.z } };
    }
    return null;
  }

  function centerOn(x, z, y = 1.4) { cam.target.x = x; cam.target.y = y; cam.target.z = z; }
  function resetCam() { cam.theta = 0.62; cam.phi = 0.94; cam.targetRadius = 34; cam.target.x = 0; cam.target.y = 1.4; cam.target.z = 3; }

  return { init, renderFrame, pickAt, cam, centerOn, resetCam, launchFireworks, spawnFloatingText };
})();

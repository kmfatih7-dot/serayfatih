/* ===== FATİH & DOĞA: BÜYÜK VADİ ÇİFTLİĞİ, KASABA İŞLETMELERİ & BİZİM EVİMİZ (ekstra3.js v3) ===== */
(function(){
  if(window.__HD3_V3_LOADED__)return;
  window.__HD3_V3_LOADED__=true;

  /* 1. SICAK, İLLÜSTRASYONLU, SIFIR KASMALI COZY APP CSS */
  const css=`
    #view-hayday3{background:linear-gradient(180deg,#fdf6e9 0%,#f4e8d1 100%)!important;color:#3d2817!important;border:2px solid #d4a76a!important;padding:14px 12px 26px!important}
    #view-hayday3 .sec-head h2{color:#5c3415!important;font-size:1.18rem}
    #view-hayday3 .pill-btn{background:#fff8ec;color:#5c3415;border:1px solid #d9b683}
    #view-hayday3 .pill-btn:hover{background:#f7e5c3}
    .hd-app{max-width:800px;margin:0 auto;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;color:#3d2817}
    .hd-scene-wrap{position:relative;border-radius:18px;overflow:hidden;border:2px solid #c99a5b;box-shadow:0 6px 18px rgba(92,52,21,.16);margin-bottom:10px;background:#87ceeb}
    .hd-scene-wrap svg{display:block;width:100%;height:auto}
    .hd-scene-overlay{position:absolute;top:8px;left:10px;right:10px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;gap:6px;flex-wrap:wrap}
    .hd-pill-tag{background:rgba(46,27,12,.78);color:#fff7e6;padding:4px 10px;border-radius:999px;font-size:.72rem;font-weight:800;border:1px solid rgba(255,220,150,.45)}
    @keyframes hdSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes hdFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
    .hd-mill-blades{transform-origin:118px 66px;animation:hdSpin 14s linear infinite}
    .hd-cloud{animation:hdFloat 5s ease-in-out infinite}
    #view-hayday3.hidden .hd-mill-blades,#view-hayday3.hidden .hd-cloud{animation:none!important}
    .hd-hud{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;background:linear-gradient(180deg,#6e4120,#4f2b12);border:2px solid #c99a5b;border-radius:16px;padding:8px;margin-bottom:8px;position:sticky;top:52px;z-index:28;box-shadow:0 6px 16px rgba(61,40,23,.26)}
    @media(max-width:600px){.hd-hud{grid-template-columns:repeat(3,1fr)}}
    .hd-stat{background:rgba(255,248,232,.13);border:1px solid rgba(255,228,175,.28);border-radius:11px;padding:5px 6px;text-align:center;color:#fff8eb}
    .hd-stat strong{display:block;font-size:.85rem;color:#ffd56b}
    .hd-stat span{font-size:.65rem;color:#f3dec0;font-weight:700}
    .hd-xpbar{height:5px;background:rgba(0,0,0,.3);border-radius:99px;overflow:hidden;margin-top:3px}
    .hd-xpfill{height:100%;background:linear-gradient(90deg,#6ee7b7,#ffd56b);transition:width .25s}
    .hd-nav{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:9px;background:#e8d5b5;padding:5px;border-radius:16px;border:1px solid #cca974}
    @media(max-width:640px){.hd-nav{grid-template-columns:repeat(4,1fr)}}
    .hd-tab{background:#fbf2e1;color:#6e4726;border:1px solid #d9bc8c;border-radius:11px;padding:7px 3px;font-size:.7rem;font-weight:800;display:flex;flex-direction:column;align-items:center;gap:2px;position:relative}
    .hd-tab.active{background:linear-gradient(180deg,#ffca58,#e69a28);color:#3a1f09;border-color:#9e600c;box-shadow:0 3px 0 #9e600c}
    .hd-dot{position:absolute;top:3px;right:5px;width:8px;height:8px;border-radius:50%;background:#16a34a;border:2px solid #fff}
    .hd-subtabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
    .hd-sub{background:#fff8ec;color:#5c3415;border:1.5px solid #d4b07a;border-radius:999px;padding:6px 12px;font-size:.75rem;font-weight:800}
    .hd-sub.active{background:#9d174d;color:#fff;border-color:#831843}
    .hd-matbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding:7px 11px;border-radius:12px;background:#fffaf0;border:1px solid #dec193;margin-bottom:9px;font-size:.76rem;color:#5c391b;font-weight:700}
    .hd-chest{background:linear-gradient(135deg,#fff0c2,#ffe2a8);border:2px dashed #c78114;border-radius:14px;padding:9px 12px;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.81rem;color:#4a280a;font-weight:700}
    .hd-card{background:#fffdf7;border:1.5px solid #dec295;border-radius:18px;padding:13px;margin-bottom:10px;box-shadow:0 4px 12px rgba(107,66,38,.08)}
    .hd-card.meadow{background:linear-gradient(180deg,#d8f0be 0%,#bfe39a 100%);border-color:#7cb357}
    .hd-card.pond{background:linear-gradient(180deg,#cdeefc 0%,#a7dcf5 100%);border-color:#5ba8d4}
    .hd-card.wood{background:linear-gradient(180deg,#f5e6cc 0%,#ebd5b0 100%);border-color:#c49a62}
    .hd-card.rose{background:linear-gradient(180deg,#fff1f5 0%,#ffe4ec 100%);border-color:#f472b6}
    .hd-card.lav{background:linear-gradient(180deg,#f5f0ff 0%,#ebe0ff 100%);border-color:#a855f7}
    .hd-title{font-size:.93rem;font-weight:900;color:#4f2c12;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px}
    .hd-seedbar{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;margin-bottom:8px}
    .hd-seed{flex:0 0 auto;background:#fffaf0;border:2px solid #d4b483;color:#4a2b11;border-radius:13px;padding:6px 8px;font-size:.71rem;font-weight:800;text-align:center;min-width:78px;box-shadow:0 2px 0 #c9a26b}
    .hd-seed.sel{border-color:#d97706;background:#fff0c4;box-shadow:0 0 0 2px #f59e0b}
    .hd-seed.lock{opacity:.48;filter:grayscale(.6)}
    .hd-plots{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
    @media(max-width:480px){.hd-plots{grid-template-columns:repeat(3,1fr)}}
    .hd-plot{aspect-ratio:1.05;border-radius:14px;background:repeating-linear-gradient(180deg,#7c5032,#7c5032 6px,#694127 6px,#694127 12px);border:2.5px solid #59351e;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:5px;cursor:pointer;text-align:center;position:relative;color:#fff8eb;box-shadow:inset 0 3px 6px rgba(0,0,0,.25)}
    .hd-plot.tired{border-color:#ea580c;background:repeating-linear-gradient(180deg,#8c5230,#8c5230 6px,#703d1f 6px,#703d1f 12px)}
    .hd-plot.grow{border-color:#65a30d;background:repeating-linear-gradient(180deg,#526b32,#526b32 6px,#435927 6px,#435927 12px)}
    .hd-plot.watered{box-shadow:inset 0 0 0 2px #38bdf8,0 2px 8px rgba(56,189,248,.3)}
    .hd-plot.ready{border-color:#f59e0b;background:linear-gradient(145deg,#fef08a,#86efac);color:#2c1a09;box-shadow:0 0 14px rgba(245,158,11,.45)}
    .hd-plot-badge{position:absolute;top:3px;right:4px;font-size:.66rem;background:rgba(0,0,0,.5);color:#fff;padding:1px 5px;border-radius:99px;font-weight:800}
    .hd-pbar{width:84%;height:6px;background:rgba(0,0,0,.26);border-radius:99px;overflow:hidden;margin-top:4px}
    .hd-pbar>div{height:100%;background:linear-gradient(90deg,#22c55e,#eab308);transition:width .4s linear}
    .hd-grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
    .hd-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
    @media(max-width:540px){.hd-grid2,.hd-grid3{grid-template-columns:1fr}}
    .hd-box{background:#fffaf0;border:1.5px solid #dec397;border-radius:14px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;color:#3d2817}
    .hd-box.ready{border-color:#16a34a;background:#edfdf2;box-shadow:0 3px 10px rgba(22,163,74,.14)}
    .hd-box.dead{border-color:#b45309;background:#fef3c7}
    .hd-btn{background:#f3e3c6;color:#4a2b11;border:1.5px solid #c9a168;border-radius:11px;padding:7px 10px;font-size:.75rem;font-weight:800;box-shadow:0 2px 0 #b88c52}
    .hd-btn:hover{background:#faeccc}
    .hd-btn.gold{background:linear-gradient(180deg,#ffd45c,#ea9d23);color:#3a1d06;border-color:#a86407;box-shadow:0 2px 0 #995804}
    .hd-btn.green{background:linear-gradient(180deg,#4ade80,#16a34a);color:#052e16;border-color:#15803d;box-shadow:0 2px 0 #14532d}
    .hd-btn.blue{background:linear-gradient(180deg,#7dd3fc,#0284c7);color:#fff;border-color:#0369a1;box-shadow:0 2px 0 #075985}
    .hd-btn.pink{background:linear-gradient(180deg,#fda4af,#e11d48);color:#fff;border-color:#be123c;box-shadow:0 2px 0 #881337}
    .hd-btn.purple{background:linear-gradient(180deg,#c084fc,#7e22ce);color:#fff;border-color:#6b21a8;box-shadow:0 2px 0 #581c87}
    .hd-btn:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}
    .hd-qrow{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
    .hd-qslot{padding:6px 9px;border-radius:11px;background:#f5ead6;border:1.5px solid #cfb082;font-size:.72rem;font-weight:800;min-width:68px;text-align:center;color:#5c391b}
    .hd-qslot.done{border-color:#16a34a;background:#dcfce7;color:#14532d;cursor:pointer;box-shadow:0 2px 0 #15803d}
    .hd-qslot.lock{opacity:.65;border-style:dashed;cursor:pointer}
    .hd-recipe-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(154px,1fr));gap:6px;margin-top:6px}
    .hd-rec{background:#fff8eb;border:1.5px solid #d9ba89;border-radius:12px;padding:8px;font-size:.72rem;text-align:left;color:#3d2817}
    .hd-rec:hover{border-color:#d97706;background:#fff2d4}
    .hd-inspector{background:#fff7e3;border:2px solid #d97706;border-radius:14px;padding:10px 12px;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:.79rem}
    .hd-guest{background:#fff;border:1.5px solid #f472b6;border-radius:14px;padding:10px;margin-bottom:8px;color:#3d2817}
    .hd-pbar-pat{height:6px;background:#f3e4e8;border-radius:99px;overflow:hidden;margin:6px 0}
    .hd-pbar-pat>div{height:100%;background:linear-gradient(90deg,#ef4444,#f59e0b,#22c55e);transition:width .4s linear}
    .hd-chip{display:inline-block;padding:3px 9px;border-radius:999px;font-size:.7rem;font-weight:800;background:#dcfce7;color:#14532d;border:1px solid #86efac}
    .hd-swatch{width:26px;height:26px;border-radius:8px;border:2px solid #785334;cursor:pointer;display:inline-block}
    .hd-swatch.sel{box-shadow:0 0 0 2px #fff,0 0 0 4px #d97706}
    .hd-modal-bg{position:fixed;inset:0;background:rgba(28,16,8,.78);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px}
    .hd-modal{width:100%;max-width:520px;max-height:84vh;overflow-y:auto;background:#fffaf0;border:2.5px solid #c99a5b;border-radius:20px;padding:18px 16px;color:#3d2817;box-shadow:0 18px 42px rgba(0,0,0,.5)}
  `;
  const stEl=document.createElement('style');stEl.id='hd3-v3-css';stEl.textContent=css;document.head.appendChild(stEl);

  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const fmtSec=s=>{s=Math.max(0,Math.ceil(s));const m=Math.floor(s/60),r=s%60;return m>0?`${m}:${r<10?'0'+r:r}`:`${r}sn`;};

  /* 2. HUB KUTUSU VE EKRAN ENJEKSİYONU */
  const hubGrid=document.getElementById('hub-grid')||document.querySelector('#view-hub .boxes-grid');
  if(hubGrid){
    let b=document.querySelector('.gift-box[onclick*="hayday3"]');
    if(!b){b=document.createElement('button');b.className='gift-box';b.setAttribute('onclick',"openGame('hayday3')");hubGrid.prepend(b);}
    b.innerHTML=`<div class="gift-icon">🏡</div><span class="gift-tag">DEV COZY SİM • Çiftlik + 4 İşletme + Köşk</span><h3>Büyük Vadi Çiftliği & 4 Aralık Kasabası</h3><p>Su yönetimi (yağmur sarnıcı, deniz suyu arıtma), işçi alımı, Kafe, Çiçekçi Butiği, Tatlı Evi, Lavanta Spa ve en üst aşamada dizilebilir Vadi Köşkü!</p>`;
  }
  const host=document.getElementById('app-views')||document.querySelector('.container');
  if(host&&!document.getElementById('view-hayday3')){
    host.insertAdjacentHTML('beforeend',`<section id="view-hayday3" class="glass hidden"><div class="sec-head"><h2>🏡 Büyük Vadi Çiftliği & 4 Aralık Kasabası</h2><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="pill-btn" onclick="HD3.openGoals()">🎯 Görevler</button><button class="pill-btn" onclick="HD3.nightSummary()">🌙 Günü Kapat</button><button class="pill-btn" onclick="HD3.resetAsk()">🔄 Sıfırla</button></div></div><div id="hd3-root" class="hd-app"></div></section>`);
  }

  const _origOpen=window.openGame;
  window.openGame=function(n){
    if(n==='hayday3'){
      document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
      const el=document.getElementById('view-hayday3');if(el)el.classList.remove('hidden');
      const hb=document.getElementById('homeBtn');if(hb)hb.classList.remove('hidden');
      window.scrollTo(0,0);
      HD3.open();
      return;
    }
    if(typeof _origOpen==='function')_origOpen(n);
  };

  /* 3. VERİTABANI: ÜRÜNLER, ATÖLYELER, İŞÇİLER, SU SİSTEMİ, 4 İŞLETME VE VADİ KÖŞKÜ */
  const ITEMS={
    /* 12 EKİN */
    wheat:{n:"Buğday",ic:"🌾",t:"crop",buy:2,sec:20,xp:2,base:6,lvl:1},
    corn:{n:"Mısır",ic:"🌽",t:"crop",buy:5,sec:35,xp:4,base:12,lvl:1},
    carrot:{n:"Havuç",ic:"🥕",t:"crop",buy:7,sec:45,xp:5,base:16,lvl:1},
    berry:{n:"Çilek",ic:"🍓",t:"crop",buy:11,sec:60,xp:7,base:24,lvl:1},
    cotton:{n:"Pamuk",ic:"☁️",t:"crop",buy:14,sec:70,xp:9,base:30,lvl:2},
    sugarcane:{n:"Şeker Kamışı",ic:"🎋",t:"crop",buy:16,sec:80,xp:10,base:34,lvl:2},
    lavender:{n:"Lavanta",ic:"💜",t:"crop",buy:20,sec:95,xp:12,base:44,lvl:3},
    tea:{n:"Çay Yaprağı",ic:"🍃",t:"crop",buy:22,sec:100,xp:13,base:48,lvl:3},
    rose:{n:"Isparta Gülü",ic:"🌹",t:"crop",buy:28,sec:115,xp:16,base:60,lvl:4},
    cocoa:{n:"Kakao",ic:"🍫",t:"crop",buy:32,sec:125,xp:18,base:68,lvl:5},
    jasmine:{n:"Yasemin",ic:"🌼",t:"crop",buy:36,sec:140,xp:21,base:78,lvl:5},
    goldberry:{n:"Altın Böğürtlen",ic:"🫐",t:"crop",buy:42,sec:160,xp:25,base:92,lvl:6},

    /* 5 MEYVE AĞACI */
    apple:{n:"Kırmızı Elma",ic:"🍎",t:"tree",sec:85,xp:11,base:34,lvl:2},
    cherry:{n:"Kiraz",ic:"🍒",t:"tree",sec:100,xp:13,base:42,lvl:3},
    lemon:{n:"Limon",ic:"🍋",t:"tree",sec:115,xp:15,base:48,lvl:4},
    peach:{n:"Şeftali",ic:"🍑",t:"tree",sec:130,xp:18,base:58,lvl:5},
    raspberry:{n:"Ahududu",ic:"🫐",t:"tree",sec:145,xp:20,base:66,lvl:6},

    /* HAYVAN, GÖLET VE DENİZ ARITMA YAN ÜRÜNÜ */
    egg:{n:"Taze Yumurta",ic:"🥚",t:"anim",sec:45,xp:6,base:24},
    milk:{n:"Çiftlik Sütü",ic:"🥛",t:"anim",sec:65,xp:9,base:34},
    wool:{n:"Yumuşak Yün",ic:"🧶",t:"anim",sec:80,xp:12,base:46},
    honey:{n:"Çiçek Balı",ic:"🍯",t:"anim",sec:95,xp:15,base:58},
    goatmilk:{n:"Keçi Sütü",ic:"🧀",t:"anim",sec:110,xp:17,base:68},
    pearl:{n:"Göl İncisi",ic:"🦪",t:"pond",sec:105,xp:18,base:76},
    feather:{n:"Kuğu Tüyü",ic:"🪶",t:"pond",sec:85,xp:14,base:58},
    lotus:{n:"Nilüfer Çiçeği",ic:"🪷",t:"pond",sec:90,xp:15,base:62},
    seasalt:{n:"Deniz Tuzu",ic:"🧂",t:"pond",sec:45,xp:8,base:35},

    /* ATÖLYE ÜRÜNLERİ */
    feed_hen:{n:"Tavuk Yemi",ic:"🥣",t:"craft",sec:25,xp:4,base:15},
    feed_cow:{n:"İnek/Koyun Yemi",ic:"🥬",t:"craft",sec:35,xp:6,base:20},
    feed_swan:{n:"Kuğu Yemi",ic:"🌾",t:"craft",sec:45,xp:8,base:26},
    fertilizer:{n:"Doğal Gübre",ic:"✨",t:"craft",sec:50,xp:9,base:32},
    butter:{n:"Tereyağı",ic:"🧈",t:"craft",sec:55,xp:10,base:52},
    cream:{n:"Taze Kaymak",ic:"🍨",t:"craft",sec:65,xp:12,base:64},
    sugar:{n:"Pudra Şekeri",ic:"🍬",t:"craft",sec:45,xp:9,base:42},
    cheese:{n:"Köy Peyniri",ic:"🧀",t:"craft",sec:75,xp:15,base:86},
    fabric:{n:"İpekli Kumaş",ic:"🧵",t:"craft",sec:70,xp:14,base:76},
    bread:{n:"Köy Ekmeği",ic:"🍞",t:"craft",sec:45,xp:9,base:40},
    salt_pretzel:{n:"Deniz Tuzlu Çörek",ic:"🥨",t:"craft",sec:55,xp:14,base:95},
    carrot_pie:{n:"Havuçlu Kek",ic:"🥕",t:"craft",sec:65,xp:15,base:88},
    berry_tart:{n:"Çilekli Tart",ic:"🥧",t:"craft",sec:80,xp:19,base:125},
    apple_pie:{n:"Elmalı Turta",ic:"🥮",t:"craft",sec:90,xp:22,base:145},
    berry_jam:{n:"Çilek Reçeli",ic:"🫙",t:"craft",sec:95,xp:23,base:155},
    peach_jam:{n:"Şeftali Marmeladı",ic:"🍯",t:"craft",sec:105,xp:26,base:178},
    cherry_jam:{n:"Kiraz Reçeli",ic:"🍒",t:"craft",sec:100,xp:24,base:168},
    rose_bouquet:{n:"Gül Buketi",ic:"💐",t:"craft",sec:80,xp:21,base:145},
    lav_crown:{n:"Lavanta Çelengi",ic:"👑",t:"craft",sec:90,xp:24,base:170},
    lotus_vase:{n:"Nilüfer Aranjmanı",ic:"🏺",t:"craft",sec:110,xp:29,base:215},
    sun_hat:{n:"Hasır Yaz Şapkası",ic:"👒",t:"craft",sec:85,xp:21,base:148},
    silk_shawl:{n:"Kuğu Tüyü Şal",ic:"🧣",t:"craft",sec:105,xp:29,base:220},
    pearl_bag:{n:"İncili El Çantası",ic:"👜",t:"craft",sec:130,xp:38,base:310},
    peach_ice:{n:"Şeftalili Dondurma",ic:"🍧",t:"craft",sec:85,xp:23,base:162},
    berry_macaron:{n:"Çilekli Makaron",ic:"🧁",t:"craft",sec:95,xp:26,base:182},
    choco_cake:{n:"Çikolatalı Sufle",ic:"🍫",t:"craft",sec:110,xp:29,base:205},
    lemon_cheesecake:{n:"Limonlu Cheesecake",ic:"🍰",t:"craft",sec:120,xp:32,base:228},
    lav_candle:{n:"Lavantalı Mum",ic:"🕯️",t:"craft",sec:95,xp:26,base:188},
    rose_perfume:{n:"Gül & Yasemin Parfümü",ic:"🧴",t:"craft",sec:130,xp:36,base:275},
    bath_salt:{n:"Lavanta Banyo Tuzu",ic:"🫧",t:"craft",sec:75,xp:22,base:165},

    /* KAFE İMZA TARİFLERİ */
    cafe_tea:{n:"Demli Rize Çayı",ic:"🍵",t:"craft",sec:30,xp:12,base:78},
    cafe_latte:{n:"Çilekli Bulut Latte",ic:"🧋",t:"craft",sec:45,xp:18,base:138},
    cafe_lavtea:{n:"Huzur Lavanta Çayı",ic:"🫖",t:"craft",sec:40,xp:16,base:125},
    cafe_choco:{n:"Ballı Sıcak Çikolata",ic:"☕",t:"craft",sec:55,xp:22,base:168},
    cafe_brunch:{n:"Van Kahvaltı Tabağı",ic:"🥐",t:"craft",sec:70,xp:30,base:240},
    cafe_lemonade:{n:"Naneli Limonata",ic:"🍋",t:"craft",sec:35,xp:15,base:115},
    cafe_jasmine:{n:"Yaseminli Süt Çayı",ic:"🌼",t:"craft",sec:50,xp:21,base:160},
    cafe_goldtea:{n:"4 Aralık Özel Harman",ic:"✨",t:"craft",sec:75,xp:35,base:295}
  };

  /* 8 ATÖLYE */
  const SHOPS=[
    {id:"mill",n:"Yem & Gübre Değirmeni",ic:"⚙️",cost:0,lvl:1,recs:[
      {out:"feed_hen",qty:2,in:{wheat:2,corn:1}},
      {out:"feed_cow",qty:2,in:{corn:2,carrot:1}},
      {out:"feed_swan",qty:2,in:{wheat:2,berry:1}},
      {out:"fertilizer",qty:1,in:{wheat:2,carrot:2}}
    ]},
    {id:"bakery",n:"Taş Fırın",ic:"🥖",cost:0,lvl:1,recs:[
      {out:"bread",qty:1,in:{wheat:3}},
      {out:"salt_pretzel",qty:1,in:{wheat:2,seasalt:1}},
      {out:"carrot_pie",qty:1,in:{wheat:2,carrot:2,egg:1}},
      {out:"berry_tart",qty:1,in:{wheat:2,berry:2,egg:1}},
      {out:"apple_pie",qty:1,in:{wheat:2,apple:2,butter:1}}
    ]},
    {id:"dairy",n:"Mandıra & Şeker",ic:"🥛",cost:180,lvl:2,recs:[
      {out:"butter",qty:1,in:{milk:2}},
      {out:"cream",qty:1,in:{milk:2,egg:1}},
      {out:"sugar",qty:1,in:{sugarcane:2}},
      {out:"cheese",qty:1,in:{goatmilk:2,milk:1}}
    ]},
    {id:"jam",n:"Reçel Kazanı",ic:"🫙",cost:320,lvl:2,recs:[
      {out:"berry_jam",qty:1,in:{berry:3,sugar:1}},
      {out:"cherry_jam",qty:1,in:{cherry:3,sugar:1}},
      {out:"peach_jam",qty:1,in:{peach:3,sugar:1}}
    ]},
    {id:"florist",n:"Çiçekçi Atölyesi",ic:"💐",cost:480,lvl:3,recs:[
      {out:"rose_bouquet",qty:1,in:{rose:3,lavender:1}},
      {out:"lav_crown",qty:1,in:{lavender:3,cotton:1}},
      {out:"lotus_vase",qty:1,in:{lotus:2,rose:2}}
    ]},
    {id:"tailor",n:"Terzi & Moda",ic:"🧵",cost:760,lvl:4,recs:[
      {out:"fabric",qty:1,in:{cotton:2,wool:1}},
      {out:"sun_hat",qty:1,in:{wheat:3,fabric:1}},
      {out:"silk_shawl",qty:1,in:{fabric:2,feather:2}},
      {out:"pearl_bag",qty:1,in:{fabric:2,pearl:2}}
    ]},
    {id:"patisserie",n:"Pastane & Dondurma",ic:"🍰",cost:1120,lvl:5,recs:[
      {out:"peach_ice",qty:1,in:{peach:2,cream:1,sugar:1}},
      {out:"berry_macaron",qty:1,in:{berry:2,egg:2,sugar:1}},
      {out:"choco_cake",qty:1,in:{cocoa:2,butter:1,egg:2}},
      {out:"lemon_cheesecake",qty:1,in:{lemon:2,cream:1,butter:1}}
    ]},
    {id:"perfume",n:"Parfüm, Mum & Banyo",ic:"🧴",cost:1550,lvl:5,recs:[
      {out:"bath_salt",qty:1,in:{seasalt:2,lavender:2}},
      {out:"lav_candle",qty:1,in:{lavender:2,honey:1,cotton:1}},
      {out:"rose_perfume",qty:1,in:{rose:2,jasmine:2,honey:1}}
    ]}
  ];

  /* İŞÇİ ALIMI (TOPLU EKİM, TOPLU HASAT, TOPLU SULAMA, ATÖLYE KALFASI ZAMANLA AÇILIR!) */
  const WORKERS=[
    {id:"w_plant",ic:"🧑‍🌾",n:"Ali Usta (Ekim Yardımcısı)",lvl:2,cost:340,desc:"Tarlada '🌱 Boşlara Toplu Ek' butonunu açar!"},
    {id:"w_harv",ic:"🧺",n:"Zeynep Abla (Hasat Ustası)",lvl:3,cost:560,desc:"'🧺 Hazırları Toplu Topla' butonunu açar ve Tapu/Kalas şansını artırır!"},
    {id:"w_water",ic:"💧",n:"Kerem (Sulama Teknisyeni)",lvl:4,cost:880,desc:"'💧 Tümünü Sula' butonunu açar ve Yağmur/Deniz arıtma verimini +%25 artırır!"},
    {id:"w_shop",ic:"⚙️",n:"Murat Kalfa (Atölye Şefi)",lvl:5,cost:1250,desc:"Atölyelerde bitmiş tüm ürünleri tek tıkla Ambar'a toplama butonunu açar!"}
  ];

  /* KAFE KEŞİF TARİFLERİ */
  const CAFE_DISC=[
    {id:"cafe_tea",a:"tea",b:"sugar",req:{tea:1,sugar:1}},
    {id:"cafe_latte",a:"milk",b:"berry",req:{milk:1,berry:1}},
    {id:"cafe_lavtea",a:"tea",b:"lavender",req:{tea:1,lavender:1}},
    {id:"cafe_choco",a:"cocoa",b:"honey",req:{cocoa:1,honey:1}},
    {id:"cafe_brunch",a:"bread",b:"cheese",req:{bread:1,cheese:1}},
    {id:"cafe_lemonade",a:"lemon",b:"sugar",req:{lemon:1,sugar:1}},
    {id:"cafe_jasmine",a:"jasmine",b:"milk",req:{jasmine:1,milk:1}},
    {id:"cafe_goldtea",a:"goldberry",b:"tea",req:{goldberry:1,tea:1}}
  ];

  /* BUTİK KOKU HARMONİSİ & PASTANE ÖZEL SİPARİŞLERİ & SPA SEANSLARI */
  const BOUTIQUE_REQS=[
    {n:"👰 Gelin Buketi & Gül Esansı",req:{rose_bouquet:1,rose:2},coins:320,xp:40,sec:50},
    {n:"🎂 Doğum Günü Lavanta Seti",req:{lav_crown:1,lav_candle:1},coins:460,xp:55,sec:65},
    {n:"💎 Kraliyet Nilüfer & Parfüm Kutusu",req:{lotus_vase:1,rose_perfume:1},coins:680,xp:75,sec:85},
    {n:"🧣 İpek Şal & Gül Buketi Paketi",req:{silk_shawl:1,rose_bouquet:1},coins:540,xp:62,sec:75}
  ];
  const SWEETS_CUSTOM=[
    {n:"🍓 Çilekli Doğum Günü Pastası",req:{berry_tart:1,cream:1,berry:2},coins:340,xp:42,sec:55},
    {n:"🍫 Çift Katlı Çikolata & Makaron Kulesi",req:{choco_cake:1,berry_macaron:1},coins:530,xp:64,sec:75},
    {n:"🍋 Limonlu Cheesecake & Şeftali Dondurma",req:{lemon_cheesecake:1,peach_ice:1},coins:560,xp:68,sec:80},
    {n:"🥨 Deniz Tuzlu Gurme Kahvaltı Sepeti",req:{salt_pretzel:1,berry_jam:1,butter:1},coins:410,xp:48,sec:60}
  ];
  const SPA_SESSIONS=[
    {id:"sp1",n:"💜 Lavanta & Deniz Tuzu Terapisi",req:{bath_salt:1,cafe_lavtea:1},coins:440,gems:1,xp:58,sec:70},
    {id:"sp2",n:"🌹 Gül Suyu & Mum Işığı Seansı",req:{lav_candle:1,rose_perfume:1},coins:660,gems:1,xp:80,sec:90},
    {id:"sp3",n:"🪷 Kuğu Tüyü & Nilüfer VIP Dinlenme",req:{lotus:2,feather:2,cafe_tea:1},coins:520,gems:2,xp:72,sec:85}
  ];

  const LANDS=[
    {id:"l_river",n:"Nehir Kıyısı Tarlası",ic:"🌊",cost:320,deed:1,plank:1,desc:"+3 yeni tarla parseli açar (12 tarla)."},
    {id:"l_orchard",n:"Güneşli Meyve Bahçesi",ic:"🍑",cost:580,deed:2,plank:1,desc:"Kiraz, Limon, Şeftali ve Ahududu ağaçlarını açar."},
    {id:"l_pond",n:"Kuğu & Nilüfer Göleti",ic:"🦢",cost:920,deed:2,plank:2,desc:"Göl kenarında İnci, Kuğu Tüyü ve Nilüfer topla!"},
    {id:"l_hill",n:"Lavanta & Gül Tepesi",ic:"🌹",cost:1450,deed:3,plank:2,desc:"+4 yeni tarla parseli açar (16 tarla)."},
    {id:"l_pets",n:"Missy'nin Oyun Tepesi",ic:"🐱",cost:1900,deed:3,plank:3,desc:"Evcil hayvan ödülleri ikiye katlanır."},
    {id:"l_terrace",n:"Göl Manzaralı Çardak",ic:"✨",cost:2500,deed:4,plank:4,desc:"Tüm Kamyon & Vapur gelirlerine +%18 altın!"}
  ];

  const PETS=[
    {id:"pet_missy",n:"Van Kedisi Missy",ic:"🐱",cost:220,food:"milk",cd:95,desc:"Süt içer; uyandığında 💎 Elmas & Tapu/Kalas getirir!"},
    {id:"pet_dog",n:"Golden Köpek Kont",ic:"🐶",cost:420,food:"bread",cd:115,desc:"Ekmek yer; çiftliği koruyup malzeme ve altın bulur."},
    {id:"pet_bunny",n:"Pamuk Tavşan",ic:"🐰",cost:580,food:"carrot",cd:100,desc:"Havuç yer; bol XP ve Elmas bırakır."}
  ];

  /* EN ÜST AŞAMA: VADİ KÖŞKÜ (GÖRSEL OLARAK DİZİLEBİLİR 4 ODALI EV!) */
  const HOUSE_ROOMS={
    living:{n:"🛋️ Şömineli Salon",walls:["#fef3c7","#e0f2fe","#fce7f3","#dcfce7","#ede9fe"],floors:["#b45309","#78350f","#d6d3d1","#9a3412"],slots:[
      {id:"sofa",n:"Kadife Köşe Koltuk",ic:"🛋️",cost:650,pts:25},
      {id:"fire",n:"Taş Şömine",ic:"🔥",cost:820,pts:30},
      {id:"books",n:"Duvar Kitaplığı",ic:"📚",cost:580,pts:22},
      {id:"piano",n:"Kuyruklu Piyano",ic:"🎹",cost:1100,pts:38},
      {id:"cat_tree",n:"Missy'nin Kedi Ağacı",ic:"🐱",cost:490,pts:24}
    ]},
    kitchen:{n:"🍽️ Sıcak Mutfak",walls:["#fff7ed","#ecfdf5","#fef2f2","#eff6ff"],floors:["#d6d3d1","#a8a29e","#b45309","#cbd5e1"],slots:[
      {id:"island",n:"Mermer Ada Tezgâh",ic:"🍳",cost:760,pts:28},
      {id:"coffee",n:"Espresso & Çay Barı",ic:"☕",cost:540,pts:24},
      {id:"table",n:"Ahşap Aile Masası",ic:"🍽️",cost:680,pts:26},
      {id:"herbs",n:"Pencere Baharatlığı",ic:"🌿",cost:420,pts:18},
      {id:"choco_f",n:"Tatlı & Pasta Vitrini",ic:"🧁",cost:790,pts:30}
    ]},
    bedroom:{n:"🛏️ Yatak Odası",walls:["#fdf2f8","#f5f3ff","#fefce8","#ecfeff"],floors:["#92400e","#b45309","#d4a373","#78350f"],slots:[
      {id:"bed",n:"Cibinlikli Büyük Yatak",ic:"🛏️",cost:880,pts:32},
      {id:"vanity",n:"Işıklı Makyaj Masası",ic:"🪞",cost:620,pts:25},
      {id:"pc",n:"İkili PC & Oyun Köşesi",ic:"💻",cost:950,pts:34},
      {id:"wardrobe",n:"Sürgülü Gardırop",ic:"👗",cost:710,pts:26},
      {id:"cat_bed",n:"Missy'nin Pencere Yastığı",ic:"🐾",cost:460,pts:22}
    ]},
    terrace:{n:"🌌 Yıldız Terası",walls:["#1e1b4b","#312e81","#0f172a","#3b0764"],floors:["#78350f","#92400e","#57534e","#65a30d"],slots:[
      {id:"swing",n:"İkili Teras Salıncağı",ic:"🌸",cost:740,pts:28},
      {id:"tele",n:"Yıldız Teleskobu",ic:"🔭",cost:920,pts:34},
      {id:"lights",n:"Peri Işıkları & Fener",ic:"✨",cost:510,pts:22},
      {id:"tea_set",n:"Teras Çay Masası",ic:"🫖",cost:640,pts:26},
      {id:"roses",n:"Gül & Lavanta Saksıları",ic:"🌹",cost:560,pts:24}
    ]}
  };

  const GOALS=[
    {id:"g1",n:"İlk 5 Kamyon Siparişi",chk:s=>s.stats.orders>=5,rew:{coins:160,gems:2}},
    {id:"g2",n:"Yağmur Sarnıcı veya Deniz Arıtma Kur",chk:s=>s.waterSys.cistern>0||s.waterSys.desal,rew:{coins:220,gems:3}},
    {id:"g3",n:"İlk İşçini İşe Al (Ali Usta)",chk:s=>s.workers.length>=1,rew:{coins:200,gems:2}},
    {id:"g4",n:"4 Aralık Kafe'yi Satın Al",chk:s=>s.cafe.owned,rew:{coins:380,gems:4}},
    {id:"g5",n:"En Az 2 Kasaba İşletmesi Aç",chk:s=>[s.cafe.owned,s.boutique.owned,s.sweets.owned,s.spa.owned].filter(Boolean).length>=2,rew:{coins:550,gems:6}},
    {id:"g6",n:"Kuğu Göleti'ni Aç",chk:s=>s.lands.includes('l_pond'),rew:{coins:360,gems:4}},
    {id:"g7",n:"Vadi Köşkü'nü Satın Al!",chk:s=>s.house.owned,rew:{coins:900,gems:10}},
    {id:"g8",n:"Vadi Köşkü'ne 8 Eşya Yerleştir",chk:s=>s.house.items.length>=8,rew:{coins:1200,gems:12}}
  ];

  /* 4. DURUM & KAYIT */
  const STORE='hd3_save_v3';
  let S=null,tab='farm',townSub='cafe',houseRoom='living',selSeed='wheat',selPlot=-1,cafeSlotA=null,tickTimer=null,nightOpen=false,goalsOpen=false;

  function defaultState(){
    return {
      coins:260,gems:12,lvl:1,xp:0,
      siloCap:45,barnCap:45,
      water:6,waterMax:12,
      waterSys:{cistern:0,cisternTick:0,pump:false,pumpBusy:0,desal:false,desalBusy:0},
      deeds:1,planks:1,axes:2,
      inv:{wheat:6,corn:3,carrot:2,berry:2,feed_hen:2,feed_cow:1,egg:2,milk:1,fertilizer:1},
      plots:Array.from({length:9},(_,i)=>({id:i,crop:null,prog:0,watered:false,streakCrop:null,streak:0})),
      trees:[
        {id:0,kind:'apple',prog:100,harv:0,dead:false,helped:false},
        {id:1,kind:'apple',prog:35,harv:0,dead:false,helped:false},
        {id:2,kind:'cherry',prog:0,harv:0,dead:false,helped:false},
        {id:3,kind:'lemon',prog:0,harv:0,dead:false,helped:false},
        {id:4,kind:'peach',prog:0,harv:0,dead:false,helped:false},
        {id:5,kind:'raspberry',prog:0,harv:0,dead:false,helped:false}
      ],
      animals:[
        {id:0,ic:'🐔',n:'Tavuk Kümesi',out:'egg',feed:'feed_hen',state:'hungry',prog:0,lvl:1},
        {id:1,ic:'🐄',n:'Süt İneği',out:'milk',feed:'feed_cow',state:'hungry',prog:0,lvl:1},
        {id:2,ic:'🐑',n:'Yün Koyunu',out:'wool',feed:'feed_cow',state:'hungry',prog:0,lvl:2},
        {id:3,ic:'🐝',n:'Arı Kovanı',out:'honey',feed:'feed_hen',state:'hungry',prog:0,lvl:3},
        {id:4,ic:'🐐',n:'Dağ Keçisi',out:'goatmilk',feed:'feed_cow',state:'hungry',prog:0,lvl:4}
      ],
      swans:[
        {id:0,ic:'🦢',n:'Beyaz Kuğu (İnci)',out:'pearl',state:'hungry',prog:0},
        {id:1,ic:'🦢',n:'Göl Kuğusu (Tüy)',out:'feather',state:'hungry',prog:0},
        {id:2,ic:'🦆',n:'Nilüfer Ördeği',out:'lotus',state:'hungry',prog:0}
      ],
      shops:{
        mill:{owned:true,slots:2,q:[]},bakery:{owned:true,slots:2,q:[]},
        dairy:{owned:false,slots:2,q:[]},jam:{owned:false,slots:2,q:[]},
        florist:{owned:false,slots:2,q:[]},tailor:{owned:false,slots:2,q:[]},
        patisserie:{owned:false,slots:2,q:[]},perfume:{owned:false,slots:2,q:[]}
      },
      workers:[],
      orders:[],boat:{left:240,crates:[],nextPreview:[]},
      stand:[null,null,null,null,null,null],adCd:0,greg:{left:180,items:[]},
      lands:[],pets:[],petState:{},goalsClaimed:[],
      /* 4 KASABA İŞLETMESİ */
      cafe:{owned:false,cost:1400,lvl:3,reputation:0,q:[],discovered:['cafe_tea'],guests:[],missyCd:0,fatihCd:0},
      boutique:{owned:false,cost:2200,lvl:4,reputation:0,q:[],served:0},
      sweets:{owned:false,cost:3100,lvl:5,reputation:0,q:[],served:0},
      spa:{owned:false,cost:4400,lvl:6,reputation:0,rooms:[null,null,null],served:0},
      /* EN ÜST AŞAMA: VADİ KÖŞKÜ (EV SATIN ALMA & GÖRSEL DİZME) */
      house:{owned:false,cost:6800,lvl:7,deeds:5,planks:5,items:[],wall:{living:"#fef3c7",kitchen:"#fff7ed",bedroom:"#fdf2f8",terrace:"#1e1b4b"},floor:{living:"#b45309",kitchen:"#d6d3d1",bedroom:"#92400e",terrace:"#78350f"}},
      weather:0,wTick:70,dayPart:0,dayTick:95,
      chest:null,lastTick:Date.now(),stats:{orders:0,boats:0,cafeServed:0}
    };
  }

  function save(){try{S.lastTick=Date.now();localStorage.setItem(STORE,JSON.stringify(S));}catch(e){}}
  function load(){try{const r=JSON.parse(localStorage.getItem(STORE));if(r&&r.inv&&r.waterSys&&r.house)return r;}catch(e){}return null;}

  function siloUsed(){return Object.entries(S.inv).reduce((a,[k,v])=>ITEMS[k]&&(ITEMS[k].t==='crop'||ITEMS[k].t==='tree')?a+v:a,0);}
  function barnUsed(){return Object.entries(S.inv).reduce((a,[k,v])=>ITEMS[k]&&ITEMS[k].t!=='crop'&&ITEMS[k].t!=='tree'?a+v:a,0);}
  function addInv(k,qty){
    const it=ITEMS[k];if(!it)return false;
    const isSilo=it.t==='crop'||it.t==='tree';
    if(isSilo&&siloUsed()+qty>S.siloCap){praise("🌾 Silo dolu! Ekinleri atölyede kullan veya pazarda sat.");return false;}
    if(!isSilo&&barnUsed()+qty>S.barnCap){praise("🏚️ Ambar dolu! Sipariş gönder veya pazarda sat.");return false;}
    S.inv[k]=(S.inv[k]||0)+qty;return true;
  }
  function hasReqs(reqs){return Object.entries(reqs).every(([k,q])=>(S.inv[k]||0)>=q);}
  function takeReqs(reqs){Object.entries(reqs).forEach(([k,q])=>{S.inv[k]=(S.inv[k]||0)-q;if(S.inv[k]<=0)delete S.inv[k];});}
  function houseComfort(){
    let pts=0;
    Object.values(HOUSE_ROOMS).forEach(r=>r.slots.forEach(sl=>{if(S.house.items.includes(sl.id))pts+=sl.pts;}));
    return pts;
  }
  function gainXp(x){
    S.xp+=x;
    while(S.xp>=S.lvl*110){S.xp-=S.lvl*110;S.lvl++;S.gems+=2;praise(`🎉 Vadi Seviye ${S.lvl} oldu! +2 💎 Elmas!`);ensureOrders();}
  }

  /* SİPARİŞ & VAPUR & KOMŞU */
  const ORDER_CUSTOMERS=["👩‍🌾 Komşu Ayşe","🧑‍🍳 Kasaba Fırıncısı","💐 Çiçekçi Elif","🎨 Gezgin Ressam","🚂 İstasyon Şefi","👰 Gelin Adayı"];
  function availableItems(){
    const list=['wheat','corn','carrot','berry','egg','milk','bread','carrot_pie','feed_hen'];
    if(S.lvl>=2)list.push('cotton','sugarcane','apple','wool','feed_cow');
    if(S.shops.dairy.owned)list.push('butter','cream','sugar');
    if(S.shops.jam.owned)list.push('berry_jam');
    if(S.waterSys.desal)list.push('seasalt','salt_pretzel');
    if(S.lvl>=3)list.push('lavender','tea','honey','cherry');
    if(S.shops.florist.owned)list.push('rose_bouquet','lav_crown');
    if(S.shops.tailor.owned)list.push('fabric','sun_hat');
    if(S.shops.patisserie.owned)list.push('berry_tart','apple_pie','peach_ice','berry_macaron');
    if(S.lands.includes('l_pond'))list.push('pearl','feather','lotus');
    if(S.shops.perfume.owned)list.push('lav_candle','rose_perfume','bath_salt');
    return list;
  }
  function makeTruckOrder(){
    const pool=availableItems(),cnt=S.lvl<=2?2:3,reqs={};
    for(let i=0;i<cnt;i++){const k=pool[Math.floor(Math.random()*pool.length)];reqs[k]=(reqs[k]||0)+(ITEMS[k].t==='crop'?2:1);}
    let val=0,xp=0;
    Object.entries(reqs).forEach(([k,q])=>{val+=ITEMS[k].base*q;xp+=ITEMS[k].xp*q;});
    const comfortBonus=1+Math.min(0.25,houseComfort()/800);
    const mult=(S.lands.includes('l_terrace')?1.58:1.4)*comfortBonus;
    return {id:Math.random().toString(36).slice(2,8),who:ORDER_CUSTOMERS[Math.floor(Math.random()*ORDER_CUSTOMERS.length)],reqs,coins:Math.round(val*mult),xp:Math.round(xp*1.25),mat:Math.random()<0.38?(Math.random()<0.5?'deed':'plank'):null};
  }
  function ensureOrders(){while(S.orders.length<4)S.orders.push(makeTruckOrder());}
  function pickBoatList(){
    const pool=availableItems().filter(k=>ITEMS[k].t!=='crop'||k==='berry'||k==='lavender');
    return [0,1,2].map(()=>{const k=pool[Math.floor(Math.random()*pool.length)],q=ITEMS[k].base>110?1:2;return{k,q,done:false,coins:Math.round(ITEMS[k].base*q*1.5),xp:ITEMS[k].xp*q*2};});
  }
  function newBoat(){
    const crates=(S.boat&&S.boat.nextPreview&&S.boat.nextPreview.length)?S.boat.nextPreview:pickBoatList();
    S.boat={left:240,crates,nextPreview:pickBoatList()};
  }
  function refreshGreg(){
    const items=[
      {type:'mat',id:'deed',n:'📜 Arazi Tapusu',price:95,bought:false},
      {type:'mat',id:'plank',n:'🪵 İnşaat Kalası',price:85,bought:false},
      {type:'mat',id:'axe',n:'🪓 Budama Baltası',price:65,bought:false}
    ];
    const pool=availableItems(),rk=pool[Math.floor(Math.random()*pool.length)];
    items.push({type:'item',id:rk,qty:2,n:`2x ${ITEMS[rk].ic} ${ITEMS[rk].n}`,price:Math.max(12,Math.round(ITEMS[rk].base*1.2)),bought:false});
    S.greg={left:180,items};
  }

  const GUEST_TYPES=[
    {n:"🎨 Gezgin Ressam",ic:"🎨",want:["cafe_latte","berry_tart"],tip:60},
    {n:"🌧️ Yağmura Yakalanan Çift",ic:"☔",want:["cafe_lavtea","carrot_pie"],tip:72},
    {n:"🩺 Nöbetten Çıkan Hemşire",ic:"🩺",want:["cafe_tea","cafe_brunch"],tip:85},
    {n:"📖 Kitap Kurdu Öğrenci",ic:"📖",want:["cafe_choco","berry_macaron"],tip:70},
    {n:"👑 Kasaba Belediye Başkanı",ic:"👑",want:["cafe_brunch","rose_bouquet"],tip:115},
    {n:"🎻 Gezgin Müzisyen",ic:"🎻",want:["cafe_lemonade","apple_pie"],tip:65}
  ];
  function spawnCafeGuest(){
    if(!S.cafe.owned||S.cafe.guests.length>=3)return;
    const g=GUEST_TYPES[Math.floor(Math.random()*GUEST_TYPES.length)];
    const validWants=g.want.map(k=>S.cafe.discovered.includes(k)||!k.startsWith('cafe_')?k:S.cafe.discovered[0]);
    S.cafe.guests.push({id:Math.random().toString(36).slice(2,7),n:g.n,ic:g.ic,wants:validWants,pat:100,tip:g.tip});
  }

  /* 5. CANLI SVG İLLÜSTRASYONLAR (VADİ + KAFE + DİZİLEBİLİR VADİ KÖŞKÜ) */
  function buildValleySVG(){
    const palettes=[["#ffb88c","#87ceeb","#76c043","#579c30"],["#64b5f6","#bae6fd","#80c947","#5ca632"],["#fb7185","#fdba74","#6ea342","#4c7d29"],["#1e1b4b","#312e81","#36532a","#233b1b"]];
    const [sky1,sky2,hill1,hill2]=palettes[S.dayPart]||palettes[1],isNight=S.dayPart===3,isRain=S.weather===1;
    const sun=isNight?`<circle cx="540" cy="36" r="15" fill="#fef08a"/><circle cx="547" cy="32" r="13" fill="${sky1}"/><circle cx="70" cy="22" r="1.5" fill="#fff"/><circle cx="220" cy="18" r="1.4" fill="#fff"/><circle cx="410" cy="26" r="1.7" fill="#fff"/>`:`<circle cx="535" cy="38" r="19" fill="#fde047"/><circle cx="535" cy="38" r="28" fill="#fde047" opacity=".25"/>`;
    const rain=isRain?`<g stroke="#bae6fd" stroke-width="1.5" opacity=".75">${[50,120,190,260,330,400,470,540].map((x,i)=>`<line x1="${x}" y1="${14+(i%3)*12}" x2="${x-8}" y2="${34+(i%3)*12}"/>`).join('')}</g>`:'';
    const pond=S.lands.includes('l_pond')?`<ellipse cx="495" cy="119" rx="64" ry="17" fill="#38bdf8" stroke="#bae6fd" stroke-width="2"/><text x="480" y="123" font-size="14">🦢</text><text x="514" y="121" font-size="11">🪷</text>`:'';
    const cafeB=S.cafe.owned?`<g transform="translate(260,60)"><rect x="0" y="14" width="56" height="40" rx="4" fill="#fff1f2" stroke="#9d174d" stroke-width="2"/><path d="M-4 16 L28 -2 L60 16 Z" fill="#e11d48"/><text x="28" y="34" font-size="13" text-anchor="middle">☕</text></g>`:'';
    const boutB=S.boutique.owned?`<g transform="translate(328,64)"><rect x="0" y="12" width="46" height="36" rx="4" fill="#f5f3ff" stroke="#7e22ce" stroke-width="2"/><path d="M-4 14 L23 -2 L50 14 Z" fill="#a855f7"/><text x="23" y="32" font-size="13" text-anchor="middle">💐</text></g>`:'';
    const houseB=S.house.owned?`<g transform="translate(388,42)"><rect x="0" y="22" width="76" height="48" rx="4" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/><path d="M-6 24 L38 -2 L82 24 Z" fill="#b45309"/><rect x="29" y="42" width="18" height="28" rx="2" fill="#78350f"/><rect x="9" y="32" width="14" height="14" rx="2" fill="${isNight?'#fde047':'#bae6fd'}" stroke="#92400e"/><rect x="53" y="32" width="14" height="14" rx="2" fill="${isNight?'#fde047':'#bae6fd'}" stroke="#92400e"/><text x="38" y="16" font-size="8" fill="#fff" font-weight="bold" text-anchor="middle">KÖŞK</text></g>`:'';
    const rainTank=S.waterSys.cistern>0?`<g transform="translate(150,82)"><rect x="0" y="6" width="16" height="22" rx="3" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.5"/><text x="8" y="20" font-size="8" fill="#fff" text-anchor="middle">💧</text></g>`:'';
    return `<div class="hd-scene-wrap">
      <svg viewBox="0 0 600 138" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="hdSky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${sky1}"/><stop offset="100%" stop-color="${sky2}"/></linearGradient></defs>
        <rect width="600" height="138" fill="url(#hdSky3)"/>${sun}
        <g class="hd-cloud" fill="#fff" opacity="${isNight?.2:.82}"><ellipse cx="90" cy="28" rx="25" ry="9"/><ellipse cx="107" cy="25" rx="16" ry="8"/><ellipse cx="320" cy="23" rx="28" ry="9"/></g>
        ${rain}
        <path d="M0 96 Q160 62 330 90 Q470 68 600 92 L600 138 L0 138 Z" fill="${hill2}"/>
        <path d="M0 110 Q210 82 410 106 Q520 94 600 106 L600 138 L0 138 Z" fill="${hill1}"/>
        <g><path d="M108 110 L113 64 L123 64 L128 110 Z" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
          <g class="hd-mill-blades" stroke="#fff7ed" stroke-width="3" stroke-linecap="round"><line x1="118" y1="42" x2="118" y2="90"/><line x1="94" y1="66" x2="142" y2="66"/></g>
          <circle cx="118" cy="66" r="4" fill="#78350f"/>
        </g>
        <g transform="translate(172,54)"><rect x="0" y="18" width="64" height="44" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/><path d="M-6 20 L32 -4 L70 20 Z" fill="#991b1b"/><rect x="22" y="34" width="20" height="28" fill="#78350f" stroke="#fde68a" stroke-width="1.4"/><rect x="25" y="12" width="14" height="12" rx="2" fill="${isNight?'#fde047':'#fef3c7'}" stroke="#7f1d1d"/></g>
        ${rainTank}${cafeB}${boutB}${houseB}${pond}
        <text x="14" y="126" font-size="16">🌲</text><text x="38" y="122" font-size="14">🌳</text><text x="568" y="124" font-size="16">🌲</text>
      </svg>
      <div class="hd-scene-overlay">
        <span class="hd-pill-tag">${DAY_PARTS[S.dayPart]} • ${WEATHERS[S.weather].n}</span>
        <span class="hd-pill-tag">👷 Ekip: ${S.workers.length}/4 • 🏡 Köşk Huzuru: ${houseComfort()}⭐</span>
      </div>
    </div>`;
  }

  function buildHouseRoomSVG(roomKey){
    const wall=S.house.wall[roomKey]||"#fef3c7",floor=S.house.floor[roomKey]||"#b45309";
    const has=id=>S.house.items.includes(id);
    const isTerrace=roomKey==='terrace';
    let furn='';
    if(roomKey==='living'){
      if(has('books'))furn+=`<rect x="44" y="28" width="68" height="86" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2"/><rect x="50" y="38" width="56" height="9" fill="#fb7185"/><rect x="50" y="54" width="56" height="9" fill="#38bdf8"/><rect x="50" y="70" width="56" height="9" fill="#fbbf24"/><rect x="50" y="86" width="56" height="9" fill="#4ade80"/>`;
      if(has('fire'))furn+=`<rect x="245" y="52" width="96" height="68" rx="4" fill="#a8a29e" stroke="#57534e" stroke-width="2"/><rect x="267" y="76" width="52" height="44" rx="18" fill="#1c1917"/><text x="293" y="110" font-size="26" text-anchor="middle">🔥</text>`;
      if(has('sofa'))furn+=`<rect x="132" y="102" width="128" height="36" rx="10" fill="#be123c" stroke="#881337" stroke-width="2"/><rect x="124" y="110" width="16" height="28" rx="5" fill="#9f1239"/><rect x="252" y="110" width="16" height="28" rx="5" fill="#9f1239"/>`;
      if(has('piano'))furn+=`<rect x="380" y="78" width="84" height="46" rx="6" fill="#18181b" stroke="#000" stroke-width="2"/><rect x="388" y="96" width="68" height="10" fill="#fff"/>`;
      if(has('cat_tree'))furn+=`<rect x="498" y="58" width="38" height="68" rx="5" fill="#d4a373" stroke="#92400e"/><text x="517" y="56" font-size="22" text-anchor="middle">🐱</text>`;
    }else if(roomKey==='kitchen'){
      if(has('herbs'))furn+=`<rect x="54" y="30" width="88" height="50" rx="5" fill="#bae6fd" stroke="#78350f" stroke-width="3"/><text x="78" y="76" font-size="18">🌿</text><text x="108" y="76" font-size="18">🌸</text>`;
      if(has('island'))furn+=`<rect x="180" y="94" width="140" height="42" rx="6" fill="#f5f5f4" stroke="#78716c" stroke-width="2"/><rect x="174" y="88" width="152" height="10" rx="4" fill="#e7e5e4"/><text x="250" y="84" font-size="20" text-anchor="middle">🍳</text>`;
      if(has('coffee'))furn+=`<rect x="348" y="64" width="76" height="56" rx="5" fill="#78350f"/><text x="386" y="60" font-size="22" text-anchor="middle">☕</text>`;
      if(has('choco_f'))furn+=`<rect x="448" y="62" width="78" height="60" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="2"/><text x="487" y="98" font-size="24" text-anchor="middle">🧁</text>`;
      if(has('table'))furn+=`<rect x="58" y="114" width="96" height="28" rx="6" fill="#92400e"/><text x="106" y="112" font-size="20" text-anchor="middle">🍽️</text>`;
    }else if(roomKey==='bedroom'){
      if(has('bed'))furn+=`<rect x="195" y="82" width="150" height="62" rx="10" fill="#f472b6" stroke="#9d174d" stroke-width="2"/><rect x="208" y="88" width="52" height="22" rx="6" fill="#fff"/><rect x="278" y="88" width="52" height="22" rx="6" fill="#fff"/>`;
      if(has('wardrobe'))furn+=`<rect x="38" y="26" width="84" height="96" rx="4" fill="#d4a373" stroke="#78350f" stroke-width="2"/><line x1="80" y1="26" x2="80" y2="122" stroke="#78350f" stroke-width="2"/>`;
      if(has('vanity'))furn+=`<rect x="374" y="76" width="68" height="46" rx="4" fill="#fff1f2" stroke="#f472b6" stroke-width="2"/><circle cx="408" cy="54" r="20" fill="#e0f2fe" stroke="#f59e0b" stroke-width="3"/>`;
      if(has('pc'))furn+=`<rect x="462" y="84" width="96" height="44" rx="4" fill="#334155"/><rect x="476" y="54" width="32" height="24" rx="3" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/><rect x="514" y="54" width="32" height="24" rx="3" fill="#a855f7" stroke="#0f172a" stroke-width="2"/>`;
      if(has('cat_bed'))furn+=`<ellipse cx="155" cy="134" rx="26" ry="10" fill="#fbcfe8" stroke="#db2777"/><text x="155" y="132" font-size="18" text-anchor="middle">🐱</text>`;
    }else{
      furn+=`<circle cx="90" cy="24" r="1.8" fill="#fff"/><circle cx="240" cy="18" r="1.6" fill="#fff"/><circle cx="460" cy="22" r="2" fill="#fde047"/><circle cx="520" cy="34" r="16" fill="#fef08a"/>`;
      if(has('lights'))furn+=`<path d="M20 42 Q300 72 580 42" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="6 10"/>`;
      if(has('swing'))furn+=`<rect x="70" y="64" width="110" height="62" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/><text x="125" y="102" font-size="22" text-anchor="middle">🌸</text>`;
      if(has('tea_set'))furn+=`<circle cx="295" cy="126" r="30" fill="#fde68a" stroke="#92400e" stroke-width="2"/><text x="295" y="132" font-size="22" text-anchor="middle">🫖</text>`;
      if(has('tele'))furn+=`<text x="430" y="114" font-size="34">🔭</text>`;
      if(has('roses'))furn+=`<text x="512" y="128" font-size="24">🌹</text><text x="542" y="128" font-size="24">💜</text>`;
    }
    return `<div class="hd-scene-wrap" style="border-color:#92400e">
      <svg viewBox="0 0 600 175" preserveAspectRatio="xMidYMid slice">
        <rect width="600" height="118" fill="${wall}"/>
        <rect x="0" y="118" width="600" height="57" fill="${floor}"/>
        ${!isTerrace?'<line x1="0" y1="118" x2="600" y2="118" stroke="#78350f" stroke-width="4"/>':''}
        ${furn}
        <!-- Doğa & Fatih odada -->
        <g transform="translate(268,124)">
          <circle cx="14" cy="14" r="13" fill="#ffe4e6" stroke="#be123c" stroke-width="1.5"/><text x="14" y="19" font-size="14" text-anchor="middle">🌸</text>
          <circle cx="46" cy="14" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/><text x="46" y="19" font-size="14" text-anchor="middle">🛡️</text>
        </g>
      </svg>
    </div>`;
  }

  /* 6. PARALEL ZAMAN MOTORU */
  function advanceSeconds(sec){
    if(!S||sec<=0)return false;
    let changed=false;
    const wMult=S.weather===1?1.35:1;
    const hasWaterTech=S.workers.includes('w_water');

    /* SU SİSTEMİ: ÜCRETSİZ OTOMATİK DOLUM YOK! Yağmur sarnıcı sadece yağmurda toplar; Pompa ve Deniz Arıtma süreli çalışır */
    if(S.weather===1&&S.waterSys.cistern>0&&S.water<S.waterMax){
      S.waterSys.cisternTick+=sec*(hasWaterTech?1.25:1);
      const step=Math.max(8,22-S.waterSys.cistern*4);
      while(S.waterSys.cisternTick>=step&&S.water<S.waterMax){
        S.waterSys.cisternTick-=step;S.water++;changed=true;
      }
    }
    if(S.waterSys.pumpBusy>0){
      S.waterSys.pumpBusy=Math.max(0,S.waterSys.pumpBusy-sec);
      if(S.waterSys.pumpBusy===0){
        const gain=hasWaterTech?8:6;
        S.water=Math.min(S.waterMax,S.water+gain);
        praise(`💧 Kuyu Pompası tamamlandı! +${gain} Su tanka doldu.`);
        changed=true;
      }
    }
    if(S.waterSys.desalBusy>0){
      S.waterSys.desalBusy=Math.max(0,S.waterSys.desalBusy-sec);
      if(S.waterSys.desalBusy===0){
        const gain=hasWaterTech?10:8;
        S.water=Math.min(S.waterMax,S.water+gain);
        addInv('seasalt',2);
        praise(`🌊 Deniz Suyu Arıtıldı! +${gain} Su & +2 🧂 Deniz Tuzu!`);
        changed=true;
      }
    }

    S.plots.forEach(p=>{
      if(p.crop&&p.prog<100){
        const spd=(100/ITEMS[p.crop].sec)*wMult*(p.watered?1.25:1)*(p.streak>=4?0.75:1);
        const prev=p.prog;p.prog=Math.min(100,p.prog+spd*sec);
        if(prev<100&&p.prog>=100)changed=true;
      }
    });
    S.trees.forEach(tr=>{
      if(!tr.dead&&tr.prog<100){
        const prev=tr.prog;tr.prog=Math.min(100,tr.prog+(100/ITEMS[tr.kind].sec)*sec);
        if(prev<100&&tr.prog>=100)changed=true;
      }
    });
    S.animals.forEach(a=>{
      if(a.state==='making'){a.prog=Math.min(100,a.prog+(100/ITEMS[a.out].sec)*sec);if(a.prog>=100){a.state='ready';changed=true;}}
    });
    if(S.lands.includes('l_pond')){
      S.swans.forEach(sw=>{
        if(sw.state==='making'){sw.prog=Math.min(100,sw.prog+(100/ITEMS[sw.out].sec)*sec);if(sw.prog>=100){sw.state='ready';changed=true;}}
      });
    }
    Object.values(S.shops).forEach(sh=>{
      if(!sh.owned||!sh.q.length)return;
      let rem=sec;
      for(let i=0;i<sh.q.length&&rem>0;i++){
        const j=sh.q[i];if(j.prog>=100)continue;
        const dur=ITEMS[j.out].sec,need=((100-j.prog)/100)*dur;
        if(rem>=need){j.prog=100;rem-=need;changed=true;}else{j.prog+=(rem/dur)*100;rem=0;}
      }
    });
    /* 4 KASABA İŞLETMESİ PARALEL İLERLEME */
    if(S.cafe.owned){
      let rem=sec;
      for(let i=0;i<S.cafe.q.length&&rem>0;i++){
        const j=S.cafe.q[i];if(j.prog>=100)continue;
        const dur=ITEMS[j.out].sec,need=((100-j.prog)/100)*dur;
        if(rem>=need){j.prog=100;rem-=need;changed=true;}else{j.prog+=(rem/dur)*100;rem=0;}
      }
      if(S.cafe.missyCd>0)S.cafe.missyCd=Math.max(0,S.cafe.missyCd-sec);
      if(S.cafe.fatihCd>0)S.cafe.fatihCd=Math.max(0,S.cafe.fatihCd-sec);
      const before=S.cafe.guests.length;
      S.cafe.guests.forEach(g=>g.pat=Math.max(0,g.pat-0.55*sec));
      S.cafe.guests=S.cafe.guests.filter(g=>g.pat>0);
      if(S.cafe.guests.length!==before)changed=true;
      if(S.cafe.guests.length<2&&Math.random()<0.08*sec){spawnCafeGuest();changed=true;}
    }
    ['boutique','sweets'].forEach(bk=>{
      const v=S[bk];if(!v.owned||!v.q.length)return;
      v.q.forEach(j=>{if(j.prog<100){j.prog=Math.min(100,j.prog+(100/j.sec)*sec);if(j.prog>=100)changed=true;}});
    });
    if(S.spa.owned){
      S.spa.rooms.forEach(rm=>{if(rm&&rm.prog<100){rm.prog=Math.min(100,rm.prog+(100/rm.sec)*sec);if(rm.prog>=100)changed=true;}});
    }
    S.pets.forEach(pid=>{
      const ps=S.petState[pid];
      if(ps&&ps.state==='sleep'){const pd=PETS.find(x=>x.id===pid);ps.prog=Math.min(100,ps.prog+(100/pd.cd)*sec);if(ps.prog>=100){ps.state='gift';changed=true;}}
    });
    if(S.adCd>0)S.adCd=Math.max(0,S.adCd-sec);
    S.stand.forEach(st=>{if(st&&!st.sold){st.left-=sec;if(st.left<=0){st.sold=true;changed=true;}}});
    S.boat.left-=sec;if(S.boat.left<=0){newBoat();changed=true;}
    S.greg.left-=sec;if(S.greg.left<=0){refreshGreg();changed=true;}
    S.wTick-=sec;if(S.wTick<=0){S.weather=(S.weather+1)%3;S.wTick=70;changed=true;}
    S.dayTick-=sec;if(S.dayTick<=0){S.dayPart=(S.dayPart+1)%4;S.dayTick=95;changed=true;if(S.dayPart===3)nightOpen=true;}
    if(!S.chest&&Math.random()<0.015*sec){
      S.chest={coins:45+S.lvl*15,gems:Math.random()<0.35?1:0,mat:Math.random()<0.45?(Math.random()<0.5?'deed':'plank'):null};changed=true;
    }
    return changed;
  }

  function updateLiveBars(){
    document.querySelectorAll('[data-hd-bar]').forEach(el=>{
      const [k,a,b]=el.dataset.hdBar.split(':');
      let pct=0,txt='';
      if(k==='plot'){const p=S.plots[+a];if(!p||!p.crop)return;pct=p.prog;const spd=(100/ITEMS[p.crop].sec)*(S.weather===1?1.35:1)*(p.watered?1.25:1)*(p.streak>=4?0.75:1);txt=fmtSec((100-p.prog)/spd);}
      else if(k==='tree'){const tr=S.trees[+a];if(!tr||tr.dead)return;pct=tr.prog;txt=fmtSec(((100-tr.prog)/100)*ITEMS[tr.kind].sec);}
      else if(k==='anim'){const an=S.animals[+a];if(!an||an.state!=='making')return;pct=an.prog;txt=fmtSec(((100-an.prog)/100)*ITEMS[an.out].sec);}
      else if(k==='swan'){const sw=S.swans[+a];if(!sw||sw.state!=='making')return;pct=sw.prog;txt=fmtSec(((100-sw.prog)/100)*ITEMS[sw.out].sec);}
      else if(k==='shop'){const sh=S.shops[a],j=sh&&sh.q[+b];if(!j)return;pct=j.prog;txt=fmtSec(((100-j.prog)/100)*ITEMS[j.out].sec);}
      else if(k==='cafe'){const j=S.cafe.q[+a];if(!j)return;pct=j.prog;txt=fmtSec(((100-j.prog)/100)*ITEMS[j.out].sec);}
      else if(k==='guest'){const g=S.cafe.guests[+a];if(!g)return;pct=g.pat;}
      else if(k==='ven'){const j=S[a].q[+b];if(!j)return;pct=j.prog;txt=fmtSec(((100-j.prog)/100)*j.sec);}
      else if(k==='spa'){const rm=S.spa.rooms[+a];if(!rm)return;pct=rm.prog;txt=fmtSec(((100-rm.prog)/100)*rm.sec);}
      else if(k==='pet'){const ps=S.petState[a],pd=PETS.find(x=>x.id===a);if(!ps||!pd)return;pct=ps.prog;txt=fmtSec(((100-ps.prog)/100)*pd.cd);}
      el.style.width=`${Math.round(pct)}%`;
      const tEl=document.querySelector(`[data-hd-txt="${el.dataset.hdBar}"]`);if(tEl&&txt)tEl.textContent=txt;
    });
    const setT=(id,val)=>{const e=document.getElementById(id);if(e)e.textContent=val;};
    setT('hd-boat-t',fmtSec(S.boat.left));setT('hd-greg-t',fmtSec(S.greg.left));
    setT('hd-pump-t',S.waterSys.pumpBusy>0?`⏳ ${fmtSec(S.waterSys.pumpBusy)}`:'💧 Pompala (12 🪙 → +6 Su)');
    setT('hd-desal-t',S.waterSys.desalBusy>0?`⏳ ${fmtSec(S.waterSys.desalBusy)}`:'🌊 Deniz Suyu Arıt (45sn → +8 Su + 2 Tuz)');
    S.stand.forEach((st,i)=>{if(st&&!st.sold)setT('hd-st-'+i,fmtSec(st.left));});
  }

  /* 7. OYUNCU AKSİYONLARI */
  const WEATHERS=[{n:"☀️ Güneşli",d:"Sakin vadi"},{n:"🌧️ Yağmurlu",d:"Ekinler +%35 & Sarnıç dolar!"},{n:"✨ Altın Işık",d:"Huzurlu gün batımı"}];
  const DAY_PARTS=["🌅 Sabah","☀️ Öğle","🌇 Akşam","🌙 Gece"];

  window.HD3={
    open:function(){
      if(!S){
        S=load()||defaultState();ensureOrders();
        if(!S.boat.crates.length)newBoat();if(!S.greg.items.length)refreshGreg();
        const elap=Math.min(7200,Math.max(0,Math.floor((Date.now()-(S.lastTick||Date.now()))/1000)));
        if(elap>3){advanceSeconds(elap);praise(`⏰ Sen yokken vadin ${fmtSec(elap)} boyunca çalıştı!`);}
      }
      if(!tickTimer){
        tickTimer=setInterval(()=>{
          const v=document.getElementById('view-hayday3');
          if(!v||v.classList.contains('hidden')||document.hidden)return;
          const ch=advanceSeconds(1);save();
          if(ch)render();else updateLiveBars();
        },1000);
      }
      render();
    },
    tab:function(t){tab=t;selPlot=-1;render();},
    town:function(st){townSub=st;render();},
    room:function(rk){houseRoom=rk;render();},
    seed:function(k){selSeed=k;render();},

    /* TARLA — BAŞTA TEK TEK EK/TOPLA; TOPLU İŞLEM SADECE İŞÇİ ALINCA AÇILIR! */
    clickPlot:function(i){
      const p=S.plots[i];if(!p)return;
      if(!p.crop){
        const it=ITEMS[selSeed];
        if(S.lvl<it.lvl){praise(`Seviye ${it.lvl}'de açılır!`);return;}
        if((S.inv[selSeed]||0)>0){S.inv[selSeed]--;if(S.inv[selSeed]<=0)delete S.inv[selSeed];}
        else if(selSeed==='wheat'&&S.coins<it.buy){praise("🌾 Acil durum Buğday tohumu ücretsiz ekildi!");}
        else if(S.coins>=it.buy){S.coins-=it.buy;}
        else{praise(`Silo'da tohum yok ve almak için ${it.buy} 🪙 gerek!`);return;}
        p.crop=selSeed;p.prog=1;p.watered=false;
        if(p.streakCrop===selSeed)p.streak++;else{p.streakCrop=selSeed;p.streak=1;}
        if(p.streak>=4)praise("⚠️ Toprak yoruldu! Farklı ürün ekersen %25 daha hızlı büyür.");
        selPlot=-1;save();render();
      }else if(p.prog>=100){
        const it=ITEMS[p.crop];if(!addInv(p.crop,2))return;
        gainXp(it.xp);
        const dropCh=S.workers.includes('w_harv')?0.19:0.14;
        if(Math.random()<dropCh){S.deeds++;praise("📜 Hasattan Arazi Tapusu düştü!");}
        else if(Math.random()<dropCh){S.planks++;praise("🪵 Hasattan Kalas düştü!");}
        else if(Math.random()<0.10){S.axes++;praise("🪓 Hasattan Budama Baltası düştü!");}
        else praise(`${it.ic} +2 ${it.n} hasat edildi!`);
        p.crop=null;p.prog=0;p.watered=false;selPlot=-1;save();render();
      }else{
        selPlot=(selPlot===i)?-1:i;render();
      }
    },
    waterPlot:function(i){
      const p=S.plots[i];if(!p||!p.crop||p.prog>=100||p.watered)return;
      if(S.water<=0){praise("💧 Su tankı boş! Su & İşçiler bölümünden su satın al veya arıt!");return;}
      S.water--;p.watered=true;praise("💧 Parsel sulandı (+%25 hız)!");save();render();
    },
    fertPlot:function(i){
      const p=S.plots[i];if(!p||!p.crop||p.prog>=100)return;
      if((S.inv.fertilizer||0)<=0){praise("✨ Önce Değirmende Doğal Gübre üret!");return;}
      S.inv.fertilizer--;if(S.inv.fertilizer<=0)delete S.inv.fertilizer;
      p.prog=Math.min(100,p.prog+50);praise("✨ Doğal Gübre uygulandı (+%50)!");
      if(p.prog>=100)selPlot=-1;save();render();
    },
    gemPlot:function(i){
      const p=S.plots[i];if(!p||!p.crop||p.prog>=100)return;
      if(S.gems<1){praise("💎 Yeterli Elmas yok!");return;}
      S.gems--;p.prog=100;selPlot=-1;praise("💎 Ekin anında olgunlaştı!");save();render();
    },

    /* İŞÇİLERLE AÇILAN TOPLU İŞLEMLER */
    plantAll:function(){
      if(!S.workers.includes('w_plant')){praise("🧑‍🌾 Toplu ekim için 'Su & Ekip' sekmesinden Ali Usta'yı işe almalısın!");return;}
      const it=ITEMS[selSeed];if(S.lvl<it.lvl){praise(`Seviye ${it.lvl} gerek!`);return;}
      let cnt=0;
      S.plots.forEach(p=>{
        if(!p.crop){
          if((S.inv[selSeed]||0)>0){S.inv[selSeed]--;if(S.inv[selSeed]<=0)delete S.inv[selSeed];}
          else if(S.coins>=it.buy)S.coins-=it.buy;else return;
          p.crop=selSeed;p.prog=1;p.watered=false;
          if(p.streakCrop===selSeed)p.streak++;else{p.streakCrop=selSeed;p.streak=1;}
          cnt++;
        }
      });
      praise(cnt?`🧑‍🌾 Ali Usta ${cnt} parsele ${it.n} ekti!`:"Boş tarla veya tohum/altın yok!");save();render();
    },
    harvestAll:function(){
      if(!S.workers.includes('w_harv')){praise("🧺 Toplu hasat için 'Su & Ekip' sekmesinden Zeynep Abla'yı işe almalısın!");return;}
      let cnt=0;
      S.plots.forEach(p=>{if(p.crop&&p.prog>=100&&addInv(p.crop,2)){gainXp(ITEMS[p.crop].xp);p.crop=null;p.prog=0;p.watered=false;cnt++;}});
      praise(cnt?`🧺 Zeynep Abla ${cnt} tarlayı hasat etti!`:"Hazır ekin yok veya Silo dolu!");save();render();
    },
    waterAll:function(){
      if(!S.workers.includes('w_water')){praise("💧 Toplu sulama için 'Su & Ekip' sekmesinden Kerem'i işe almalısın!");return;}
      let cnt=0;
      S.plots.forEach(p=>{if(p.crop&&p.prog<100&&!p.watered&&S.water>0){S.water--;p.watered=true;cnt++;}});
      praise(cnt?`💧 Kerem ${cnt} parseli suladı!`:"Sulanacak ekin yok veya tankta su kalmadı!");save();render();
    },
    collectAllShops:function(){
      if(!S.workers.includes('w_shop')){praise("⚙️ Toplu toplama için Murat Kalfa'yı işe almalısın!");return;}
      let cnt=0;
      Object.values(S.shops).forEach(sh=>{
        if(!sh.owned)return;
        for(let i=sh.q.length-1;i>=0;i--){
          const j=sh.q[i];if(j.prog>=100&&addInv(j.out,j.qty)){gainXp(ITEMS[j.out].xp*j.qty);sh.q.splice(i,1);cnt++;}
        }
      });
      praise(cnt?`⚙️ Murat Kalfa ${cnt} ürünü Ambar'a topladı!`:"Hazır atölye ürünü yok veya Ambar dolu!");save();render();
    },

    /* SU EKONOMİSİ (SATIN ALMA • YAĞMUR SARNICI • KUYU POMPASI • DENİZ SUYU ARITMA) */
    buyTanker:function(qty,cost){
      if(S.coins<cost){praise(`${cost} 🪙 gerek!`);return;}
      if(S.water>=S.waterMax){praise("Su tankın zaten dolu! Önce tank kapasitesini büyüt.");return;}
      S.coins-=cost;S.water=Math.min(S.waterMax,S.water+qty);
      praise(`🚛 Su Tankeri geldi! +${qty} 💧 Su dolduruldu.`);save();render();
    },
    upgradeWaterCap:function(){
      const cost=180+S.waterMax*10;
      if(S.coins<cost){praise(`${cost} 🪙 gerek!`);return;}
      S.coins-=cost;S.waterMax+=8;praise(`💧 Su Deposu ${S.waterMax} kapasiteye çıktı!`);save();render();
    },
    upgradeCistern:function(){
      if(S.waterSys.cistern>=3)return;
      const cost=(S.waterSys.cistern+1)*210;
      if(S.coins<cost){praise(`${cost} 🪙 gerek!`);return;}
      S.coins-=cost;S.waterSys.cistern++;praise(`🌧️ Yağmur Suyu Sarnıcı Lv.${S.waterSys.cistern} oldu! Yağmurda otomatik su toplar.`);save();render();
    },
    buyPump:function(){
      if(S.waterSys.pump)return;
      if(S.lvl<2||S.coins<300){praise("Seviye 2 ve 300 🪙 gerek!");return;}
      S.coins-=300;S.waterSys.pump=true;praise("⚙️ Kuyu Pompası kuruldu!");save();render();
    },
    runPump:function(){
      if(!S.waterSys.pump||S.waterSys.pumpBusy>0)return;
      if(S.coins<12){praise("Pompa bakım ücreti 12 🪙!");return;}
      S.coins-=12;S.waterSys.pumpBusy=40;praise("⚙️ Kuyu Pompası çalışıyor (40sn)...");save();render();
    },
    buyDesal:function(){
      if(S.waterSys.desal)return;
      if(S.lvl<3||S.coins<650){praise("Seviye 3 ve 650 🪙 gerek!");return;}
      S.coins-=650;S.waterSys.desal=true;praise("🌊 Deniz Suyu Arıtma Tesisi açıldı! Artık hem tatlı su hem Deniz Tuzu üretebilirsin!");save();render();
    },
    runDesal:function(){
      if(!S.waterSys.desal||S.waterSys.desalBusy>0)return;
      if(S.coins<16){praise("Arıtma filtresi ücreti 16 🪙!");return;}
      S.coins-=16;S.waterSys.desalBusy=45;praise("🌊 Deniz suyu arıtılıyor (45sn)...");save();render();
    },
    hireWorker:function(id){
      const w=WORKERS.find(x=>x.id===id);if(!w||S.workers.includes(id))return;
      if(S.lvl<w.lvl||S.coins<w.cost){praise(`Seviye ${w.lvl} ve ${w.cost} 🪙 gerek!`);return;}
      S.coins-=w.cost;S.workers.push(id);gainXp(35);praise(`👷 ${w.n} ekibe katıldı!`);save();render();
    },

    /* AĞAÇ, HAYVAN, GÖLET, ATÖLYELER */
    clickTree:function(i){
      const tr=S.trees[i],it=ITEMS[tr.kind];
      if(S.lvl<it.lvl||(i>=2&&!S.lands.includes('l_orchard'))){praise("Önce arazi/seviye şartını aç!");return;}
      if(tr.dead){
        if(!tr.helped){tr.helped=true;tr.dead=false;tr.harv=2;tr.prog=10;praise(`🤝 Komşun ${it.n} ağacını 1 son hasat için canlandırdı!`);}
        else if(S.axes>0){S.axes--;tr.dead=false;tr.helped=false;tr.harv=0;tr.prog=10;praise(`🪓 ${it.n} ağacı budandı!`);}
        else{praise("🪓 Budama Baltası gerek!");return;}
      }else if(tr.prog>=100){
        if(!addInv(tr.kind,2))return;gainXp(it.xp);tr.harv++;
        if(tr.harv>=3){tr.dead=true;tr.prog=0;praise(`🍂 ${it.n} ağacı kurudu!`);}else{tr.prog=0;praise(`${it.ic} +2 ${it.n} toplandı!`);}
      }else{praise(`⏳ Büyüyor (${fmtSec(((100-tr.prog)/100)*it.sec)})!`);return;}
      save();render();
    },
    clickAnimal:function(i){
      const a=S.animals[i];if(S.lvl<a.lvl){praise(`Seviye ${a.lvl} gerek!`);return;}
      if(a.state==='hungry'){
        if((S.inv[a.feed]||0)<=0){praise(`Önce ${ITEMS[a.feed].n} üret!`);return;}
        S.inv[a.feed]--;if(S.inv[a.feed]<=0)delete S.inv[a.feed];a.state='making';a.prog=1;praise(`${a.ic} ${a.n} beslendi!`);
      }else if(a.state==='ready'){
        if(!addInv(a.out,1))return;gainXp(ITEMS[a.out].xp);a.state='hungry';a.prog=0;praise(`${ITEMS[a.out].ic} +1 ${ITEMS[a.out].n} toplandı!`);
      }
      save();render();
    },
    clickSwan:function(i){
      const sw=S.swans[i];
      if(sw.state==='hungry'){
        if((S.inv.feed_swan||0)<=0){praise("Önce 🌾 Kuğu Yemi üret!");return;}
        S.inv.feed_swan--;if(S.inv.feed_swan<=0)delete S.inv.feed_swan;sw.state='making';sw.prog=1;praise(`🦢 ${sw.n} beslendi!`);
      }else if(sw.state==='ready'){
        if(!addInv(sw.out,1))return;gainXp(ITEMS[sw.out].xp);sw.state='hungry';sw.prog=0;praise(`${ITEMS[sw.out].ic} +1 ${ITEMS[sw.out].n} toplandı!`);
      }
      save();render();
    },
    buyShop:function(sid){
      const d=SHOPS.find(x=>x.id===sid),sh=S.shops[sid];if(!d||sh.owned)return;
      if(S.lvl<d.lvl||S.coins<d.cost){praise(`Seviye ${d.lvl} ve ${d.cost} 🪙 gerek!`);return;}
      S.coins-=d.cost;sh.owned=true;gainXp(35);praise(`🏭 ${d.n} kuruldu!`);save();render();
    },
    addSlot:function(sid){
      const sh=S.shops[sid];if(!sh||sh.slots>=5)return;
      const c=sh.slots*3;if(S.gems<c){praise(`${c} 💎 gerek!`);return;}
      S.gems-=c;sh.slots++;praise(`✨ Yeni slot açıldı (${sh.slots}/5)!`);save();render();
    },
    craft:function(sid,ri){
      const d=SHOPS.find(x=>x.id===sid),sh=S.shops[sid],r=d.recs[ri];
      if(!sh.owned||sh.q.length>=sh.slots){praise("Kuyruk dolu!");return;}
      if(!hasReqs(r.in)){praise("Malzeme eksik!");return;}
      takeReqs(r.in);sh.q.push({out:r.out,qty:r.qty,prog:0});praise(`⚙️ ${ITEMS[r.out].n} sıraya girdi!`);save();render();
    },
    collectJob:function(sid,ji){
      const sh=S.shops[sid],j=sh.q[ji];if(!j||j.prog<100)return;
      if(!addInv(j.out,j.qty))return;gainXp(ITEMS[j.out].xp*j.qty);sh.q.splice(ji,1);praise(`${ITEMS[j.out].ic} +${j.qty} alındı!`);save();render();
    },

    /* SİPARİŞ, VAPUR, TEZGÂH & KOMŞU */
    shipOrder:function(i){
      const o=S.orders[i];if(!o||!hasReqs(o.reqs)){praise("Malzeme eksik!");return;}
      takeReqs(o.reqs);S.coins+=o.coins;gainXp(o.xp);S.stats.orders++;
      if(o.mat==='deed')S.deeds++;if(o.mat==='plank')S.planks++;
      S.orders.splice(i,1);ensureOrders();praise(`🚚 Kamyon gönderildi! +${o.coins} 🪙`);save();render();
    },
    trashOrder:function(i){S.orders.splice(i,1);ensureOrders();save();render();},
    fillCrate:function(i){
      const cr=S.boat.crates[i];if(!cr||cr.done||(S.inv[cr.k]||0)<cr.q){praise("Ürün eksik!");return;}
      S.inv[cr.k]-=cr.q;if(S.inv[cr.k]<=0)delete S.inv[cr.k];
      cr.done=true;S.coins+=cr.coins;gainXp(cr.xp);praise(`⛵ Sandık yüklendi! +${cr.coins} 🪙`);
      if(S.boat.crates.every(x=>x.done)){S.gems+=3;S.deeds++;S.planks++;S.stats.boats++;praise("🚢 Vapur tamamlandı! +3 💎 +1 Tapu +1 Kalas!");newBoat();}
      save();render();
    },
    putStand:function(k,mode){
      const sl=S.stand.findIndex(x=>x===null);if(sl<0||(S.inv[k]||0)<=0){praise("Tezgâh dolu!");return;}
      S.inv[k]--;if(S.inv[k]<=0)delete S.inv[k];
      const mult=mode==='fast'?0.95:(mode==='high'?1.45:1.2),sec=mode==='fast'?14:(mode==='high'?42:25);
      S.stand[sl]={k,price:Math.max(4,Math.round(ITEMS[k].base*mult)),left:sec,sold:false};save();render();
    },
    runAd:function(){
      if(S.adCd>0){praise(`${fmtSec(S.adCd)} bekle!`);return;}
      S.stand.forEach(st=>{if(st&&!st.sold)st.left=Math.min(st.left,3);});S.adCd=75;praise("📰 Gazete ilanı verildi!");save();render();
    },
    collectStand:function(i){const st=S.stand[i];if(!st||!st.sold)return;S.coins+=st.price;S.stand[i]=null;praise(`🪙 +${st.price} 🪙!`);save();render();},
    buyGreg:function(i){
      const it=S.greg.items[i];if(!it||it.bought||S.coins<it.price){praise("Altın yetersiz!");return;}
      if(it.type==='item'&&!addInv(it.id,it.qty))return;
      S.coins-=it.price;it.bought=true;
      if(it.type==='mat'){if(it.id==='deed')S.deeds++;if(it.id==='plank')S.planks++;if(it.id==='axe')S.axes++;}
      praise(`🛍️ ${it.n} alındı!`);save();render();
    },

    /* 4 KASABA İŞLETMESİ (KAFE, BUTİK, TATLI EVİ, LAVANTA SPA) */
    buyVenue:function(vk){
      const v=S[vk];if(!v||v.owned)return;
      if(S.lvl<v.lvl||S.coins<v.cost){praise(`Seviye ${v.lvl} ve ${v.cost} 🪙 gerek!`);return;}
      S.coins-=v.cost;v.owned=true;gainXp(60);
      if(vk==='cafe'){spawnCafeGuest();spawnCafeGuest();}
      praise("🎉 Yeni işletmeniz açıldı! Çiftlik beklerken buradan dev kazanç elde edebilirsin!");save();render();
    },
    pickDiscSlot:function(k){
      if(!cafeSlotA)cafeSlotA=k;else if(cafeSlotA===k)cafeSlotA=null;
      else{
        const m=CAFE_DISC.find(d=>(d.a===cafeSlotA&&d.b===k)||(d.a===k&&d.b===cafeSlotA));
        if(m){if(!S.cafe.discovered.includes(m.id)){S.cafe.discovered.push(m.id);S.gems+=2;praise(`🌸 Doğa yeni tarif keşfetti: ${ITEMS[m.id].n}! (+2 💎)`);}else praise("Zaten kayıtlı!");}
        else praise("🤔 Uyumsuz ikili, başka malzeme dene!");
        cafeSlotA=null;
      }
      render();
    },
    brewCafe:function(id){
      if(S.cafe.q.length>=3){praise("Tezgâh dolu!");return;}
      const d=CAFE_DISC.find(x=>x.id===id);if(!d||!hasReqs(d.req)){praise("Malzeme eksik!");return;}
      takeReqs(d.req);S.cafe.q.push({out:id,qty:1,prog:0});praise(`🌸 Doğa ${ITEMS[id].n} hazırlıyor!`);save();render();
    },
    collectCafe:function(i){const j=S.cafe.q[i];if(!j||j.prog<100||!addInv(j.out,1))return;S.cafe.q.splice(i,1);save();render();},
    serveGuest:function(i){
      const g=S.cafe.guests[i];if(!g||!g.wants.every(k=>(S.inv[k]||0)>=1)){praise("Ürün hazır değil!");return;}
      g.wants.forEach(k=>{S.inv[k]--;if(S.inv[k]<=0)delete S.inv[k];});
      let tot=g.tip;g.wants.forEach(k=>tot+=ITEMS[k].base);
      S.coins+=tot;S.cafe.reputation+=12;S.stats.cafeServed++;gainXp(28);
      S.cafe.guests.splice(i,1);spawnCafeGuest();praise(`☕ Servis tamam! +${tot} 🪙`);save();render();
    },
    missyPurr:function(){if(S.cafe.missyCd>0)return;S.cafe.guests.forEach(g=>g.pat=100);S.cafe.missyCd=50;praise("🐱 Missy mırıldandı! Sabırlar %100!");save();render();},
    fatihBoost:function(){if(S.cafe.fatihCd>0)return;S.cafe.q.forEach(j=>j.prog=Math.min(100,j.prog+45));if(S.cafe.guests.length<3)spawnCafeGuest();S.cafe.fatihCd=60;praise("🛡️ Fatih tedariki hızlandırdı!");save();render();},

    startVenueOrder:function(vk,idx){
      const list=vk==='boutique'?BOUTIQUE_REQS:SWEETS_CUSTOM;
      const v=S[vk],ord=list[idx];
      if(!v.owned||v.q.length>=3){praise("İşletme tezgâhında 3 sipariş hazırlanıyor!");return;}
      if(!hasReqs(ord.req)){praise("Gerekli çiftlik/atölye ürünleri eksik!");return;}
      takeReqs(ord.req);v.q.push({n:ord.n,coins:ord.coins,xp:ord.xp,sec:ord.sec,prog:0});
      praise(`✨ ${ord.n} hazırlanıyor (${ord.sec}sn)!`);save();render();
    },
    collectVenueOrder:function(vk,qi){
      const v=S[vk],j=v.q[qi];if(!j||j.prog<100)return;
      S.coins+=j.coins;gainXp(j.xp);v.served++;v.reputation+=15;v.q.splice(qi,1);
      praise(`🎉 ${j.n} teslim edildi! +${j.coins} 🪙`);save();render();
    },
    startSpa:function(sIdx){
      const rmIdx=S.spa.rooms.findIndex(x=>x===null);if(rmIdx<0){praise("3 terapi odası da dolu!");return;}
      const sp=SPA_SESSIONS[sIdx];if(!hasReqs(sp.req)){praise("Seans ürünleri eksik!");return;}
      takeReqs(sp.req);S.spa.rooms[rmIdx]={n:sp.n,coins:sp.coins,gems:sp.gems,xp:sp.xp,sec:sp.sec,prog:0};
      praise(`🛁 ${sp.n} başladı (${sp.sec}sn)!`);save();render();
    },
    finishSpa:function(rmIdx){
      const rm=S.spa.rooms[rmIdx];if(!rm||rm.prog<100)return;
      S.coins+=rm.coins;S.gems+=rm.gems;gainXp(rm.xp);S.spa.served++;S.spa.reputation+=20;S.spa.rooms[rmIdx]=null;
      praise(`✨ Spa misafiri çok mutlu ayrıldı! +${rm.coins} 🪙 +${rm.gems} 💎`);save();render();
    },

    /* ARAZİ, EVCİL HAYVAN & EN ÜST AŞAMA: VADİ KÖŞKÜ (EV SATIN ALMA & GÖRSEL DİZME) */
    buyLand:function(id){
      const l=LANDS.find(x=>x.id===id);if(!l||S.lands.includes(id))return;
      if(S.coins<l.cost||S.deeds<l.deed||S.planks<l.plank){praise("Altın/Tapu/Kalas yetersiz!");return;}
      S.coins-=l.cost;S.deeds-=l.deed;S.planks-=l.plank;S.lands.push(id);
      if(id==='l_river')for(let i=0;i<3;i++)S.plots.push({id:S.plots.length,crop:null,prog:0,watered:false,streakCrop:null,streak:0});
      if(id==='l_hill')for(let i=0;i<4;i++)S.plots.push({id:S.plots.length,crop:null,prog:0,watered:false,streakCrop:null,streak:0});
      gainXp(50);praise(`🗺️ ${l.n} açıldı!`);save();render();
    },
    buyPet:function(id){
      const p=PETS.find(x=>x.id===id);if(!p||S.pets.includes(id)||S.coins<p.cost){praise("Altın yetersiz!");return;}
      S.coins-=p.cost;S.pets.push(id);S.petState[id]={state:'hungry',prog:0};praise(`🐾 ${p.n} katıldı!`);save();render();
    },
    actPet:function(id){
      const p=PETS.find(x=>x.id===id),ps=S.petState[id];if(!p||!ps)return;
      if(ps.state==='hungry'){
        if((S.inv[p.food]||0)<=0){praise(`${ITEMS[p.food].n} gerek!`);return;}
        S.inv[p.food]--;if(S.inv[p.food]<=0)delete S.inv[p.food];ps.state='sleep';ps.prog=1;praise(`${p.ic} uyuklamaya başladı!`);
      }else if(ps.state==='gift'){
        ps.state='hungry';ps.prog=0;const g=S.lands.includes('l_pets')?2:1;S.gems+=g;
        if(Math.random()<0.5)S.deeds++;else S.planks++;praise(`${p.ic} uyandı: +${g} 💎 +1 Malzeme!`);
      }
      save();render();
    },
    upgradeCap:function(w){
      if(S.deeds<1||S.planks<1){praise("1 Tapu + 1 Kalas gerek!");return;}
      S.deeds--;S.planks--;if(w==='silo')S.siloCap+=15;else S.barnCap+=15;praise("📦 Depo büyütüldü!");save();render();
    },
    openChest:function(){
      if(!S.chest)return;S.coins+=S.chest.coins;S.gems+=S.chest.gems;
      if(S.chest.mat==='deed')S.deeds++;if(S.chest.mat==='plank')S.planks++;
      praise(`🎁 Sandık: +${S.chest.coins} 🪙 ${S.chest.gems?'+'+S.chest.gems+' 💎':''}`);S.chest=null;save();render();
    },

    /* VADİ KÖŞKÜ SATIN AL & ODALARI DİZ */
    buyHouse:function(){
      const h=S.house;if(h.owned)return;
      if(S.lvl<h.lvl||S.coins<h.cost||S.deeds<h.deeds||S.planks<h.planks){
        praise(`Vadi Köşkü için Seviye ${h.lvl}, ${h.cost} 🪙, ${h.deeds} Tapu ve ${h.planks} Kalas gerek!`);return;
      }
      S.coins-=h.cost;S.deeds-=h.deeds;S.planks-=h.planks;h.owned=true;gainXp(150);
      praise("🏡 TEBRİKLER! Doğa, Fatih & Missy'nin Vadi Köşkü'nü satın aldın! Şimdi odaları diz!");save();render();
    },
    buyHouseItem:function(roomKey,itemId){
      const sl=HOUSE_ROOMS[roomKey].slots.find(x=>x.id===itemId);
      if(!sl||S.house.items.includes(itemId))return;
      if(S.coins<sl.cost){praise(`${sl.cost} 🪙 gerek!`);return;}
      S.coins-=sl.cost;S.house.items.push(itemId);gainXp(40);
      praise(`✨ ${sl.n} odaya yerleştirildi! (+${sl.pts} ⭐ Ev Huzuru)`);save();render();
    },
    setHouseColor:function(type,roomKey,col){
      S.house[type][roomKey]=col;save();render();
    },

    openGoals:function(){goalsOpen=!goalsOpen;render();},
    claimGoal:function(id){
      const g=GOALS.find(x=>x.id===id);if(!g||S.goalsClaimed.includes(id)||!g.chk(S))return;
      S.goalsClaimed.push(id);S.coins+=g.rew.coins;S.gems+=g.rew.gems;praise(`🎯 +${g.rew.coins} 🪙 +${g.rew.gems} 💎!`);save();render();
    },
    nightSummary:function(){nightOpen=true;render();},
    pickNight:function(opt){
      nightOpen=false;S.dayPart=0;S.dayTick=95;
      if(opt===0){S.plots.forEach(p=>{if(p.crop)p.prog=Math.min(100,p.prog+30);});praise("🌅 Sabah erken kalktınız; tarlalar güçlendi!");}
      else if(opt===1){S.coins+=85;praise("☕ Kasaba işletmeleri harika açılış yaptı! +85 🪙");}
      else{S.gems+=1;praise("🐱 Missy ile terasta yıldızları izlediniz! +1 💎");}
      save();render();
    },
    resetAsk:function(){if(confirm("Tüm vadi ve işletme kaydını sıfırlamak istiyor musun?")){localStorage.removeItem(STORE);S=defaultState();ensureOrders();newBoat();refreshGreg();save();render();}}
  };

  /* 8. ARAYÜZ ÇİZİMİ */
  function render(){
    const root=document.getElementById('hd3-root');if(!root||!S)return;
    const needXp=S.lvl*110,xpPct=Math.min(100,Math.round((S.xp/needXp)*100));

    const hud=`<div class="hd-hud">
      <div class="hd-stat"><strong>⭐ Lv.${S.lvl}</strong><span>${S.xp}/${needXp} XP</span><div class="hd-xpbar"><div class="hd-xpfill" style="width:${xpPct}%"></div></div></div>
      <div class="hd-stat"><strong>🪙 ${S.coins}</strong><span>Altın</span></div>
      <div class="hd-stat"><strong>💎 ${S.gems}</strong><span>Elmas</span></div>
      <div class="hd-stat"><strong>🌾 ${siloUsed()}/${S.siloCap}</strong><span>Silo</span></div>
      <div class="hd-stat"><strong>🏚️ ${barnUsed()}/${S.barnCap}</strong><span>Ambar</span></div>
      <div class="hd-stat"><strong>💧 ${S.water}/${S.waterMax}</strong><span>Su Tankı</span></div>
    </div>`;

    const matBar=`<div class="hd-matbar">
      <span>📜 Tapu: ${S.deeds} • 🪵 Kalas: ${S.planks} • 🪓 Balta: ${S.axes} • ✨ Gübre: ${S.inv.fertilizer||0}</span>
      <span>${WEATHERS[S.weather].d}</span>
    </div>`;

    const chestH=S.chest?`<div class="hd-chest"><span>🎁 <strong>Vadide Gizemli Hazine Sandığı!</strong></span><button class="hd-btn gold" onclick="HD3.openChest()">✨ Aç</button></div>`:'';
    const nightH=nightOpen?`<div class="hd-card rose">
      <div class="hd-title"><span>🌙 Gece Kapanışı — Doğa, Fatih & Missy</span></div>
      <p style="font-size:.81rem;margin-bottom:8px">Gün bitti! Şömine başında sıcak çay içerken yarının stratejisini seçin:</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="hd-btn green" onclick="HD3.pickNight(0)">🌅 Erken kalk: Ekinlere +%30 büyüme</button>
        <button class="hd-btn gold" onclick="HD3.pickNight(1)">☕ Sabah dükkan açılışı (+85 🪙)</button>
        <button class="hd-btn pink" onclick="HD3.pickNight(2)">✨ Yıldızları izle (+1 💎)</button>
      </div>
    </div>`:'';

    const rCrop=S.plots.some(p=>p.crop&&p.prog>=100)||S.trees.some(t=>!t.dead&&t.prog>=100)||S.animals.some(a=>a.state==='ready');
    const rShop=Object.values(S.shops).some(sh=>sh.owned&&sh.q.some(j=>j.prog>=100));
    const rOrd=S.orders.some(o=>hasReqs(o.reqs))||S.stand.some(st=>st&&st.sold);
    const rTown=(S.cafe.owned&&(S.cafe.q.some(j=>j.prog>=100)||S.cafe.guests.some(g=>g.wants.every(k=>(S.inv[k]||0)>=1))))||S.boutique.q.some(j=>j.prog>=100)||S.sweets.q.some(j=>j.prog>=100)||S.spa.rooms.some(r=>r&&r.prog>=100);

    const nav=`<div class="hd-nav">
      <button class="hd-tab ${tab==='farm'?'active':''}" onclick="HD3.tab('farm')">${rCrop?'<span class="hd-dot"></span>':''}<span>🌾</span>Çiftlik</button>
      <button class="hd-tab ${tab==='shops'?'active':''}" onclick="HD3.tab('shops')">${rShop?'<span class="hd-dot"></span>':''}<span>🏭</span>Atölyeler</button>
      <button class="hd-tab ${tab==='water'?'active':''}" onclick="HD3.tab('water')"><span>💧</span>Su & Ekip</button>
      <button class="hd-tab ${tab==='orders'?'active':''}" onclick="HD3.tab('orders')">${rOrd?'<span class="hd-dot"></span>':''}<span>🚚</span>Siparişler</button>
      <button class="hd-tab ${tab==='market'?'active':''}" onclick="HD3.tab('market')"><span>🛒</span>Pazar</button>
      <button class="hd-tab ${tab==='town'?'active':''}" onclick="HD3.tab('town')">${rTown?'<span class="hd-dot"></span>':''}<span>🏙️</span>İşletmeler</button>
      <button class="hd-tab ${tab==='house'?'active':''}" onclick="HD3.tab('house')"><span>🏡</span>Köşk & Arazi</button>
    </div>`;

    let body='';
    if(tab==='farm'){
      const seeds=Object.entries(ITEMS).filter(([_,v])=>v.t==='crop').map(([k,v])=>{
        const lk=S.lvl<v.lvl,have=S.inv[k]||0;
        return `<button class="hd-seed ${selSeed===k?'sel':''} ${lk?'lock':''}" onclick="HD3.seed('${k}')">${v.ic} ${v.n}<br><span style="color:#b45309">${lk?'Lv.'+v.lvl:(have>0?`Stok: ${have}`:`Al: ${v.buy}🪙`)}</span></button>`;
      }).join('');

      let insp='';
      if(selPlot>=0&&S.plots[selPlot]&&S.plots[selPlot].crop&&S.plots[selPlot].prog<100){
        const p=S.plots[selPlot],it=ITEMS[p.crop];
        const spd=(100/it.sec)*(S.weather===1?1.35:1)*(p.watered?1.25:1)*(p.streak>=4?0.75:1);
        insp=`<div class="hd-inspector">
          <div><strong>${it.ic} ${it.n} (Parsel #${selPlot+1})</strong> • Kalan: <strong data-hd-txt="plot:${selPlot}">${fmtSec((100-p.prog)/spd)}</strong> ${p.streak>=4?'• ⚠️ Yorgun Toprak':''}</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button class="hd-btn blue" ${p.watered||S.water<=0?'disabled':''} onclick="HD3.waterPlot(${selPlot})">💧 Sula (1 Su)</button>
            <button class="hd-btn green" ${(S.inv.fertilizer||0)<=0?'disabled':''} onclick="HD3.fertPlot(${selPlot})">✨ Gübre (${S.inv.fertilizer||0})</button>
            <button class="hd-btn gold" onclick="HD3.gemPlot(${selPlot})">💎 Bitir (1)</button>
          </div>
        </div>`;
      }

      const plots=S.plots.map((p,i)=>{
        if(!p.crop){
          const it=ITEMS[selSeed],have=S.inv[selSeed]||0;
          return `<div class="hd-plot ${p.streak>=4?'tired':''}" onclick="HD3.clickPlot(${i})"><div style="font-size:1.35rem;opacity:.65">${it.ic}</div><div style="font-size:.66rem;font-weight:800">${have>0?'Ek (1 stok)':'Ek ('+it.buy+'🪙)'}</div></div>`;
        }
        const it=ITEMS[p.crop],rdy=p.prog>=100;
        const spd=(100/it.sec)*(S.weather===1?1.35:1)*(p.watered?1.25:1)*(p.streak>=4?0.75:1);
        return `<div class="hd-plot ${rdy?'ready':'grow'} ${p.watered&&!rdy?'watered':''}" onclick="HD3.clickPlot(${i})">
          ${p.watered&&!rdy?'<span class="hd-plot-badge">💧</span>':''}
          <div style="font-size:1.68rem">${rdy?it.ic:'🌱'}</div>
          <div style="font-size:.67rem;font-weight:900">${rdy?'Hasat Et!':it.n}</div>
          ${!rdy?`<div style="font-size:.64rem;opacity:.9" data-hd-txt="plot:${i}">${fmtSec((100-p.prog)/spd)}</div>`:''}
          <div class="hd-pbar"><div data-hd-bar="plot:${i}" style="width:${Math.round(p.prog)}%"></div></div>
        </div>`;
      }).join('');

      const wBtns=`<div style="display:flex;gap:5px;flex-wrap:wrap">
        <button class="hd-btn" onclick="HD3.plantAll()">${S.workers.includes('w_plant')?'🧑‍🌾 Toplu Ek':'🔒 Toplu Ek (Ali Usta)'}</button>
        <button class="hd-btn ${S.workers.includes('w_harv')?'green':''}" onclick="HD3.harvestAll()">${S.workers.includes('w_harv')?'🧺 Toplu Topla':'🔒 Toplu Topla (Zeynep)'}</button>
        <button class="hd-btn ${S.workers.includes('w_water')?'blue':''}" onclick="HD3.waterAll()">${S.workers.includes('w_water')?'💧 Tümünü Sula':'🔒 Toplu Sula (Kerem)'}</button>
      </div>`;

      const trees=S.trees.map((tr,i)=>{
        const it=ITEMS[tr.kind],lk=S.lvl<it.lvl||(i>=2&&!S.lands.includes('l_orchard'));
        if(lk)return `<div class="hd-box" style="opacity:.5"><strong>${it.ic} ${it.n}</strong><span style="font-size:.72rem">${i>=2?'Meyve Bahçesi + ':''}Lv.${it.lvl}</span></div>`;
        if(tr.dead)return `<div class="hd-box dead"><strong>🍂 Kurumuş ${it.n}</strong><button class="hd-btn gold" onclick="HD3.clickTree(${i})">${!tr.helped?'🤝 Komşu Canlandırsın':'🪓 Baltayla Yenile ('+S.axes+')'}</button></div>`;
        const rdy=tr.prog>=100;
        return `<div class="hd-box ${rdy?'ready':''}"><div><strong>${it.ic} ${it.n} (${3-tr.harv} hasat)</strong><div class="hd-pbar"><div data-hd-bar="tree:${i}" style="width:${Math.round(tr.prog)}%"></div></div></div><button class="hd-btn ${rdy?'green':''}" onclick="HD3.clickTree(${i})">${rdy?'🧺 Topla (+2)':`⏳ <span data-hd-txt="tree:${i}">${fmtSec(((100-tr.prog)/100)*it.sec)}</span>`}</button></div>`;
      }).join('');

      const anims=S.animals.map((a,i)=>{
        if(S.lvl<a.lvl)return `<div class="hd-box" style="opacity:.5"><strong>${a.ic} ${a.n}</strong><span style="font-size:.72rem">Seviye ${a.lvl}</span></div>`;
        const rdy=a.state==='ready',mk=a.state==='making';
        return `<div class="hd-box ${rdy?'ready':''}"><div><strong>${a.ic} ${a.n}</strong><div style="font-size:.71rem;color:#785334">Yem: ${ITEMS[a.feed].ic} (${S.inv[a.feed]||0})</div>${mk?`<div class="hd-pbar"><div data-hd-bar="anim:${i}" style="width:${Math.round(a.prog)}%"></div></div>`:''}</div><button class="hd-btn ${rdy?'green':''}" onclick="HD3.clickAnimal(${i})">${rdy?`🧺 ${ITEMS[a.out].ic} Topla`:(mk?`⏳ <span data-hd-txt="anim:${i}">${fmtSec(((100-a.prog)/100)*ITEMS[a.out].sec)}</span>`:`🥣 Besle`)}</button></div>`;
      }).join('');

      const swanH=S.lands.includes('l_pond')?`<div class="hd-card pond"><div class="hd-title"><span>🦢 Kuğu & Nilüfer Göleti</span><span style="font-size:.74rem">Kuğu Yemi: ${S.inv.feed_swan||0}</span></div><div class="hd-grid3">${S.swans.map((sw,i)=>{
        const rdy=sw.state==='ready',mk=sw.state==='making';
        return `<div class="hd-box ${rdy?'ready':''}"><div><strong>${sw.ic} ${sw.n}</strong>${mk?`<div class="hd-pbar"><div data-hd-bar="swan:${i}" style="width:${Math.round(sw.prog)}%"></div></div>`:''}</div><button class="hd-btn ${rdy?'green':'blue'}" onclick="HD3.clickSwan(${i})">${rdy?`✨ Topla`:(mk?`⏳ <span data-hd-txt="swan:${i}">${fmtSec(((100-sw.prog)/100)*ITEMS[sw.out].sec)}</span>`:`🌾 Besle`)}</button></div>`;
      }).join('')}</div></div>`:'';

      body=`<div class="hd-card meadow"><div class="hd-title"><span>🌱 Tarlalar (${S.plots.length} Parsel)</span>${wBtns}</div><div class="hd-seedbar">${seeds}</div>${insp}<div class="hd-plots">${plots}</div></div>
      <div class="hd-card"><div class="hd-title"><span>🌳 Meyve Bahçesi</span></div><div class="hd-grid2">${trees}</div></div>
      <div class="hd-card wood"><div class="hd-title"><span>🐄 Çiftlik Hayvanları</span></div><div class="hd-grid2">${anims}</div></div>${swanH}`;

    }else if(tab==='shops'){
      const topTool=`<div style="display:flex;justify-content:flex-end;margin-bottom:8px"><button class="hd-btn ${S.workers.includes('w_shop')?'green':''}" onclick="HD3.collectAllShops()">${S.workers.includes('w_shop')?'⚙️ Murat Kalfa: Hazırları Topla':'🔒 Toplu Topla (Murat Kalfa)'}</button></div>`;
      body=topTool+SHOPS.map(def=>{
        const sh=S.shops[def.id];
        if(!sh.owned)return `<div class="hd-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div><strong style="color:#5c3415">${def.ic} ${def.n}</strong><div style="font-size:.75rem;color:#785334">Seviye ${def.lvl} • ${def.cost} 🪙</div></div><button class="hd-btn gold" onclick="HD3.buyShop('${def.id}')">🏗️ İnşa Et</button></div>`;
        const slots=[];
        for(let i=0;i<sh.slots;i++){
          const j=sh.q[i];
          if(!j)slots.push(`<div class="hd-qslot">Boş</div>`);
          else if(j.prog>=100)slots.push(`<div class="hd-qslot done" onclick="HD3.collectJob('${def.id}',${i})">${ITEMS[j.out].ic} Al!</div>`);
          else slots.push(`<div class="hd-qslot">${ITEMS[j.out].ic} <span data-hd-txt="shop:${def.id}:${i}">${fmtSec(((100-j.prog)/100)*ITEMS[j.out].sec)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="shop:${def.id}:${i}" style="width:${Math.round(j.prog)}%"></div></div></div>`);
        }
        if(sh.slots<5)slots.push(`<div class="hd-qslot lock" onclick="HD3.addSlot('${def.id}')">+Slot (${sh.slots*3}💎)</div>`);
        const recs=def.recs.map((r,ri)=>{
          const ok=hasReqs(r.in),ing=Object.entries(r.in).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' ');
          return `<button class="hd-rec" style="opacity:${ok?1:.58}" onclick="HD3.craft('${def.id}',${ri})"><strong>${ITEMS[r.out].ic} ${ITEMS[r.out].n}</strong> (${ITEMS[r.out].sec}sn)<br><span style="color:#785334">${ing}</span></button>`;
        }).join('');
        return `<div class="hd-card"><div class="hd-title"><span>${def.ic} ${def.n}</span><span style="font-size:.73rem;color:#785334">${sh.q.length}/${sh.slots}</span></div><div class="hd-qrow">${slots.join('')}</div><div class="hd-recipe-list">${recs}</div></div>`;
      }).join('');

    }else if(tab==='water'){
      const tankCost=180+S.waterMax*10;
      const wCards=`<div class="hd-grid2">
        <div class="hd-box"><div><strong>🚛 Kasaba Su Tankeri</strong><div style="font-size:.74rem;color:#785334">Bedava su yok! Acil sulama için tanker çağırıp depo doldur.</div></div>
          <div style="display:flex;gap:5px;flex-wrap:wrap"><button class="hd-btn blue" onclick="HD3.buyTanker(5,24)">+5 Su (24 🪙)</button><button class="hd-btn gold" onclick="HD3.buyTanker(12,52)">+12 Su (52 🪙)</button><button class="hd-btn" onclick="HD3.upgradeWaterCap()">Depo +8 (${tankCost} 🪙)</button></div>
        </div>
        <div class="hd-box ${S.waterSys.cistern>0?'ready':''}"><div><strong>🌧️ Yağmur Suyu Sarnıcı (Lv.${S.waterSys.cistern}/3)</strong><div style="font-size:.74rem;color:#785334">Yağmurlu havalarda gökyüzünden otomatik tatlı su biriktirir!</div></div>
          ${S.waterSys.cistern>=3?'<span class="hd-chip">✅ Maksimum Sarnıç</span>':`<button class="hd-btn blue" onclick="HD3.upgradeCistern()">${S.waterSys.cistern===0?'Sarnıç Kur':'Yükselt'} (${(S.waterSys.cistern+1)*210} 🪙)</button>`}
        </div>
        <div class="hd-box ${S.waterSys.pump?'ready':''}"><div><strong>⚙️ Elektrikli Kuyu Pompası</strong><div style="font-size:.74rem;color:#785334">Seviye 2 • Düşük bakım ücretiyle (12 🪙) 40sn'de +6 Su çeker.</div></div>
          ${!S.waterSys.pump?`<button class="hd-btn gold" onclick="HD3.buyPump()">Kur (300 🪙 • Lv.2)</button>`:`<button id="hd-pump-t" class="hd-btn blue" ${S.waterSys.pumpBusy>0?'disabled':''} onclick="HD3.runPump()">${S.waterSys.pumpBusy>0?'⏳ '+fmtSec(S.waterSys.pumpBusy):'💧 Pompala (12 🪙 → +6 Su)'}</button>`}
        </div>
        <div class="hd-box ${S.waterSys.desal?'ready':''}"><div><strong>🌊 Deniz Suyu Arıtma Tesisi</strong><div style="font-size:.74rem;color:#785334">Seviye 3 • Deniz suyunu arıtıp 45sn'de +8 Su ve +2 🧂 Deniz Tuzu üretir!</div></div>
          ${!S.waterSys.desal?`<button class="hd-btn gold" onclick="HD3.buyDesal()">Tesisi Kur (650 🪙 • Lv.3)</button>`:`<button id="hd-desal-t" class="hd-btn green" ${S.waterSys.desalBusy>0?'disabled':''} onclick="HD3.runDesal()">${S.waterSys.desalBusy>0?'⏳ '+fmtSec(S.waterSys.desalBusy):'🌊 Deniz Suyu Arıt (16 🪙 → +8 Su + 2 Tuz)'}</button>`}
        </div>
      </div>`;

      const wHire=WORKERS.map(w=>{
        const own=S.workers.includes(w.id);
        return `<div class="hd-box ${own?'ready':''}"><div><strong>${w.ic} ${w.n}</strong><div style="font-size:.74rem;color:#785334">${w.desc}</div></div>
          ${own?'<span class="hd-chip">✅ Ekipte Çalışıyor</span>':`<button class="hd-btn gold" onclick="HD3.hireWorker('${w.id}')">İşe Al (${w.cost} 🪙 • Lv.${w.lvl})</button>`}
        </div>`;
      }).join('');

      body=`<div class="hd-card pond"><div class="hd-title"><span>💧 Su Kaynakları & Arıtma (Depo: ${S.water}/${S.waterMax})</span></div>${wCards}</div>
      <div class="hd-card wood"><div class="hd-title"><span>👷 Çiftlik Ekibi & İşçi Alımı</span><span style="font-size:.73rem;color:#785334">Toplu ekim/hasat zamanla açılır!</span></div><div class="hd-grid2">${wHire}</div></div>`;

    }else if(tab==='orders'){
      const ords=S.orders.map((o,i)=>{
        const ok=hasReqs(o.reqs),list=Object.entries(o.reqs).map(([k,q])=>`${ITEMS[k].ic} ${ITEMS[k].n} (${S.inv[k]||0}/${q})`).join(' • ');
        return `<div class="hd-box ${ok?'ready':''}"><div><strong>${o.who}</strong><div style="font-size:.75rem;margin:4px 0">${list}</div><div style="font-size:.73rem;color:#b45309;font-weight:800">+${o.coins} 🪙 +${o.xp} XP ${o.mat?(o.mat==='deed'?'+ 📜':'+ 🪵'):''}</div></div><div style="display:flex;gap:5px"><button class="hd-btn ${ok?'green':''}" onclick="HD3.shipOrder(${i})">🚚 Gönder</button><button class="hd-btn" onclick="HD3.trashOrder(${i})">🗑️</button></div></div>`;
      }).join('');
      const crates=S.boat.crates.map((cr,i)=>{
        if(cr.done)return `<div class="hd-box ready"><strong>✅ ${ITEMS[cr.k].ic} ${ITEMS[cr.k].n}</strong></div>`;
        const ok=(S.inv[cr.k]||0)>=cr.q;
        return `<div class="hd-box"><div><strong>${ITEMS[cr.k].ic} ${ITEMS[cr.k].n} (${S.inv[cr.k]||0}/${cr.q})</strong><div style="font-size:.73rem;color:#b45309;font-weight:800">+${cr.coins} 🪙</div></div><button class="hd-btn ${ok?'green':''}" onclick="HD3.fillCrate(${i})">⛵ Yükle</button></div>`;
      }).join('');
      const nxt=(S.boat.nextPreview||[]).map(x=>`${ITEMS[x.k].ic} ${ITEMS[x.k].n} x${x.q}`).join(' • ');
      body=`<div class="hd-card"><div class="hd-title"><span>🚚 Kasaba Kamyon Panosu</span><span>Teslimat: ${S.stats.orders}</span></div><div class="hd-grid2">${ords}</div></div>
      <div class="hd-card pond"><div class="hd-title"><span>⛵ Kıyı Vapur İskelesi (<span id="hd-boat-t">${fmtSec(S.boat.left)}</span>)</span><span>Tamamla → +3 💎 + 📜 + 🪵</span></div><div class="hd-grid2">${crates}</div><div style="margin-top:8px;font-size:.74rem;color:#075985;font-weight:700">🔭 Sıradaki Vapur: ${nxt}</div></div>`;

    }else if(tab==='market'){
      const stSlots=S.stand.map((st,i)=>{
        if(!st)return `<div class="hd-qslot">Boş</div>`;
        if(st.sold)return `<div class="hd-qslot done" onclick="HD3.collectStand(${i})">💰 +${st.price}🪙</div>`;
        return `<div class="hd-qslot">${ITEMS[st.k].ic} ${st.price}🪙<br><span id="hd-st-${i}">${fmtSec(st.left)}</span></div>`;
      }).join('');
      const sell=Object.entries(S.inv).filter(([_,q])=>q>0).map(([k,q])=>`<div class="hd-box" style="padding:7px"><div style="font-size:.77rem"><strong>${ITEMS[k].ic} ${ITEMS[k].n}</strong> (${q})</div><div style="display:flex;gap:4px;flex-wrap:wrap"><button class="hd-btn" style="padding:4px 7px;font-size:.69rem" onclick="HD3.putStand('${k}','fast')">Hızlı ${Math.max(4,Math.round(ITEMS[k].base*0.95))}🪙</button><button class="hd-btn gold" style="padding:4px 7px;font-size:.69rem" onclick="HD3.putStand('${k}','norm')">Normal ${Math.round(ITEMS[k].base*1.2)}🪙</button><button class="hd-btn pink" style="padding:4px 7px;font-size:.69rem" onclick="HD3.putStand('${k}','high')">Lüks ${Math.round(ITEMS[k].base*1.45)}🪙</button></div></div>`).join('');
      const gregH=S.greg.items.map((it,i)=>`<div class="hd-box ${it.bought?'ready':''}"><div><strong>${it.n}</strong></div>${it.bought?'<span class="hd-chip">✅ Alındı</span>':`<button class="hd-btn gold" onclick="HD3.buyGreg(${i})">Al (${it.price} 🪙)</button>`}</div>`).join('');
      body=`<div class="hd-card wood"><div class="hd-title"><span>🛒 Yol Kenarı Tezgâhı</span><button class="hd-btn blue" onclick="HD3.runAd()">${S.adCd>0?'⏳ '+fmtSec(S.adCd):'📰 Gazete İlanı Ver'}</button></div><div class="hd-qrow">${stSlots}</div><div class="hd-grid2" style="margin-top:8px">${sell||'<span style="font-size:.76rem">Stok yok.</span>'}</div></div>
      <div class="hd-card"><div class="hd-title"><span>🏡 Komşu İndirim Dükkanı (<span id="hd-greg-t">${fmtSec(S.greg.left)}</span>)</span></div><div class="hd-grid2">${gregH}</div></div>`;

    }else if(tab==='town'){
      const subBar=`<div class="hd-subtabs">
        <button class="hd-sub ${townSub==='cafe'?'active':''}" onclick="HD3.town('cafe')">☕ 4 Aralık Kafe ${S.cafe.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='boutique'?'active':''}" onclick="HD3.town('boutique')">💐 Çiçek & Parfüm Butiği ${S.boutique.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='sweets'?'active':''}" onclick="HD3.town('sweets')">🧁 Tatlı & Çikolata Evi ${S.sweets.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='spa'?'active':''}" onclick="HD3.town('spa')">🛁 Lavanta Spa ${S.spa.owned?'':'🔒'}</button>
      </div>`;

      let vBody='';
      if(townSub==='cafe'){
        if(!S.cafe.owned){
          vBody=`<div class="hd-card rose" style="text-align:center;padding:22px"><div style="font-size:2.5rem">☕📚🐱</div><h3 style="color:#9d174d;margin:6px 0">4 Aralık Kafe & Kitabevi</h3><p style="font-size:.84rem;margin-bottom:12px">Doğa'nın gizli tarif laboratuvarı, Fatih'in VIP servisi ve Missy'nin sabır yenilemesiyle çiftlik beklerken kasabayı canlandır!</p><button class="hd-btn gold" onclick="HD3.buyVenue('cafe')">🔑 Satın Al (${S.cafe.cost} 🪙 • Lv.${S.cafe.lvl})</button></div>`;
        }else{
          const qH=[0,1,2].map(i=>{const j=S.cafe.q[i];if(!j)return `<div class="hd-qslot">Boş</div>`;if(j.prog>=100)return `<div class="hd-qslot done" onclick="HD3.collectCafe(${i})">${ITEMS[j.out].ic} Al!</div>`;return `<div class="hd-qslot">${ITEMS[j.out].ic} <span data-hd-txt="cafe:${i}">${fmtSec(((100-j.prog)/100)*ITEMS[j.out].sec)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="cafe:${i}" style="width:${Math.round(j.prog)}%"></div></div></div>`;}).join('');
          const brews=S.cafe.discovered.map(id=>{const d=CAFE_DISC.find(x=>x.id===id),ing=d?Object.entries(d.req).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' '):'';return `<button class="hd-rec" onclick="HD3.brewCafe('${id}')"><strong>${ITEMS[id].ic} ${ITEMS[id].n}</strong> (${ITEMS[id].sec}sn)<br><span style="color:#785334">${ing}</span></button>`;}).join('');
          const lab=['tea','sugar','milk','berry','lavender','cocoa','honey','bread','cheese','lemon','jasmine','goldberry'].map(k=>`<button class="hd-btn ${cafeSlotA===k?'pink':''}" style="padding:5px 8px;font-size:.72rem" onclick="HD3.pickDiscSlot('${k}')">${ITEMS[k].ic} ${ITEMS[k].n}</button>`).join('');
          const guests=S.cafe.guests.map((g,i)=>{const ok=g.wants.every(k=>(S.inv[k]||0)>=1),wt=g.wants.map(k=>`${ITEMS[k].ic} ${ITEMS[k].n} (${S.inv[k]||0}/1)`).join(' + ');return `<div class="hd-guest"><div style="display:flex;justify-content:space-between;font-size:.81rem"><strong>${g.n}</strong><span style="color:#b45309;font-weight:800">+${g.tip} 🪙</span></div><div class="hd-pbar-pat"><div data-hd-bar="guest:${i}" style="width:${Math.round(g.pat)}%"></div></div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap"><span style="font-size:.75rem">${wt}</span><button class="hd-btn ${ok?'green':''}" onclick="HD3.serveGuest(${i})">🍽️ Servis Et</button></div></div>`;}).join('');
          vBody=`<div class="hd-card rose"><div class="hd-title"><span>☕ 4 Aralık Kafe (İtibar: ${S.cafe.reputation}⭐)</span><div style="display:flex;gap:5px"><button class="hd-btn blue" ${S.cafe.fatihCd>0?'disabled':''} onclick="HD3.fatihBoost()">🛡️ Fatih ${S.cafe.fatihCd>0?fmtSec(S.cafe.fatihCd):'Hızlandır'}</button><button class="hd-btn pink" ${S.cafe.missyCd>0?'disabled':''} onclick="HD3.missyPurr()">🐱 Missy ${S.cafe.missyCd>0?fmtSec(S.cafe.missyCd):'Sabır %100'}</button></div></div><div class="hd-qrow">${qH}</div><div class="hd-recipe-list" style="margin-bottom:8px">${brews}</div>${guests||'<p style="font-size:.76rem">Misafirler geliyor...</p>'}</div>
          <div class="hd-card"><div class="hd-title"><span>🧪 Doğa'nın Tarif Laboratuvarı (${S.cafe.discovered.length}/${CAFE_DISC.length})</span></div><div style="display:flex;gap:5px;flex-wrap:wrap">${lab}</div></div>`;
        }
      }else if(townSub==='boutique'||townSub==='sweets'){
        const isB=townSub==='boutique',v=S[townSub],list=isB?BOUTIQUE_REQS:SWEETS_CUSTOM;
        if(!v.owned){
          vBody=`<div class="hd-card ${isB?'lav':'rose'}" style="text-align:center;padding:22px"><div style="font-size:2.5rem">${isB?'💐🧴👑':'🧁🍫🍰'}</div><h3 style="margin:6px 0">${isB?'Vadi Çiçek & Parfümeri Butiği':'4 Aralık Tatlı & Çikolata Evi'}</h3><p style="font-size:.84rem;margin-bottom:12px">${isB?'Çiftlik çiçekleri ve parfümlerle VIP gelin & hediye setleri hazırlayıp yüksek gelir kazan!':'Fırın ve pastane ürünlerini birleştirip kasabanın en meşhur özel pastalarını tasarla!'}</p><button class="hd-btn gold" onclick="HD3.buyVenue('${townSub}')">🔑 Satın Al (${v.cost} 🪙 • Lv.${v.lvl})</button></div>`;
        }else{
          const qH=[0,1,2].map(i=>{const j=v.q[i];if(!j)return `<div class="hd-qslot">Boş Vitrin</div>`;if(j.prog>=100)return `<div class="hd-qslot done" onclick="HD3.collectVenueOrder('${townSub}',${i})">💰 +${j.coins}🪙</div>`;return `<div class="hd-qslot">${j.n.slice(0,12)}..<br><span data-hd-txt="ven:${townSub}:${i}">${fmtSec(((100-j.prog)/100)*j.sec)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="ven:${townSub}:${i}" style="width:${Math.round(j.prog)}%"></div></div></div>`;}).join('');
          const cards=list.map((o,i)=>{const ok=hasReqs(o.req),ing=Object.entries(o.req).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' + ');return `<div class="hd-box ${ok?'ready':''}"><div><strong>${o.n}</strong><div style="font-size:.73rem;margin:3px 0">${ing}</div><div style="font-size:.73rem;color:#b45309;font-weight:800">+${o.coins} 🪙 • ${o.sec}sn</div></div><button class="hd-btn ${ok?'green':''}" onclick="HD3.startVenueOrder('${townSub}',${i})">✨ Hazırla</button></div>`;}).join('');
          vBody=`<div class="hd-card ${isB?'lav':'rose'}"><div class="hd-title"><span>${isB?'💐 Çiçek & Parfüm Butiği':'🧁 Tatlı & Çikolata Evi'}</span><span>Teslim: ${v.served} • İtibar: ${v.reputation}⭐</span></div><div class="hd-qrow">${qH}</div><div class="hd-grid2" style="margin-top:8px">${cards}</div></div>`;
        }
      }else{
        if(!S.spa.owned){
          vBody=`<div class="hd-card lav" style="text-align:center;padding:22px"><div style="font-size:2.5rem">🛁💜🕯️</div><h3 style="color:#6b21a8;margin:6px 0">Lavanta Spa & Çay Bahçesi</h3><p style="font-size:.84rem;margin-bottom:12px">Banyo tuzu, aromatik mum, gül parfümü ve lavanta çayıyla 3 terapi odasında VIP misafirleri dinlendir — hem büyük altın hem 💎 Elmas kazan!</p><button class="hd-btn purple" onclick="HD3.buyVenue('spa')">🔑 Satın Al (${S.spa.cost} 🪙 • Lv.${S.spa.lvl})</button></div>`;
        }else{
          const rms=S.spa.rooms.map((rm,i)=>{
            if(!rm)return `<div class="hd-box"><strong>🚪 Terapi Odası #${i+1}</strong><span style="font-size:.73rem;color:#785334">Müsait — aşağıdan seans başlat!</span></div>`;
            if(rm.prog>=100)return `<div class="hd-box ready"><strong>✨ ${rm.n}</strong><button class="hd-btn green" onclick="HD3.finishSpa(${i})">💰 +${rm.coins}🪙 +${rm.gems}💎</button></div>`;
            return `<div class="hd-box"><strong>🛁 ${rm.n}</strong><span style="font-size:.73rem" data-hd-txt="spa:${i}">${fmtSec(((100-rm.prog)/100)*rm.sec)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="spa:${i}" style="width:${Math.round(rm.prog)}%"></div></div></div>`;
          }).join('');
          const sess=SPA_SESSIONS.map((sp,i)=>{const ok=hasReqs(sp.req),ing=Object.entries(sp.req).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' + ');return `<div class="hd-box ${ok?'ready':''}"><div><strong>${sp.n}</strong><div style="font-size:.73rem;margin:3px 0">${ing}</div><div style="font-size:.73rem;color:#6b21a8;font-weight:800">+${sp.coins} 🪙 +${sp.gems} 💎 • ${sp.sec}sn</div></div><button class="hd-btn ${ok?'purple':''}" onclick="HD3.startSpa(${i})">🛁 Seans Başlat</button></div>`;}).join('');
          vBody=`<div class="hd-card lav"><div class="hd-title"><span>🛁 Lavanta Spa & Çay Bahçesi</span><span>Seanslar: ${S.spa.served}</span></div><div class="hd-grid3">${rms}</div><div class="hd-grid3" style="margin-top:8px">${sess}</div></div>`;
        }
      }
      body=subBar+vBody;

    }else{
      /* KÖŞK & ARAZİ SEKMESİ */
      let houseHTML='';
      if(!S.house.owned){
        houseHTML=`<div class="hd-card rose" style="text-align:center;padding:18px">
          <div style="font-size:2.5rem">🏡✨💛</div>
          <h3 style="color:#92400e;margin:6px 0">Büyük Hedef: Vadi Köşkü (Bizim Evimiz)</h3>
          <p style="font-size:.83rem;margin-bottom:10px">Çiftliğini ve kasaba işletmelerini büyüt, birikiminle 4 odalı (Salon, Mutfak, Yatak Odası, Yıldız Terası) Vadi Köşkü'nü satın al ve her köşesini görsel olarak diz!</p>
          <p style="font-size:.79rem;font-weight:800;margin-bottom:12px">Gereken: Seviye ${S.house.lvl} • ${S.house.cost} 🪙 • ${S.house.deeds} 📜 Tapu • ${S.house.planks} 🪵 Kalas</p>
          <button class="hd-btn gold" style="padding:10px 20px" onclick="HD3.buyHouse()">🔑 Vadi Köşkü'nü Satın Al!</button>
        </div>`;
      }else{
        const rm=HOUSE_ROOMS[houseRoom];
        const rTabs=Object.entries(HOUSE_ROOMS).map(([k,v])=>`<button class="hd-sub ${houseRoom===k?'active':''}" onclick="HD3.room('${k}')">${v.n}</button>`).join('');
        const wSw=rm.walls.map(c=>`<span class="hd-swatch ${S.house.wall[houseRoom]===c?'sel':''}" style="background:${c}" onclick="HD3.setHouseColor('wall','${houseRoom}','${c}')"></span>`).join('');
        const fSw=rm.floors.map(c=>`<span class="hd-swatch ${S.house.floor[houseRoom]===c?'sel':''}" style="background:${c}" onclick="HD3.setHouseColor('floor','${houseRoom}','${c}')"></span>`).join('');
        const furn=rm.slots.map(sl=>{
          const own=S.house.items.includes(sl.id);
          return `<div class="hd-box ${own?'ready':''}"><div><strong>${sl.ic} ${sl.n}</strong><div style="font-size:.72rem;color:#785334">+${sl.pts} ⭐ Ev Huzuru</div></div>${own?'<span class="hd-chip">✅ Odaya Yerleşti</span>':`<button class="hd-btn gold" onclick="HD3.buyHouseItem('${houseRoom}','${sl.id}')">Al & Diz (${sl.cost} 🪙)</button>`}</div>`;
        }).join('');
        houseHTML=`<div class="hd-card wood">
          <div class="hd-title"><span>🏡 Vadi Köşkü — Görsel Oda Dizimi (Huzur: ${houseComfort()} ⭐)</span><span style="font-size:.73rem;color:#15803d">Tüm siparişlere +%${Math.min(25,Math.round(houseComfort()/8))} bonus!</span></div>
          <div class="hd-subtabs">${rTabs}</div>
          ${buildHouseRoomSVG(houseRoom)}
          <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin:8px 0;font-size:.75rem;font-weight:800">
            <div>Duvar: ${wSw}</div><div>Zemin: ${fSw}</div>
          </div>
          <div class="hd-grid2">${furn}</div>
        </div>`;
      }

      const lands=LANDS.map(l=>{const own=S.lands.includes(l.id);return `<div class="hd-box ${own?'ready':''}"><div><strong>${l.ic} ${l.n}</strong><div style="font-size:.73rem;color:#785334">${l.desc}</div></div>${own?'<span class="hd-chip">✅ Açıldı</span>':`<button class="hd-btn gold" onclick="HD3.buyLand('${l.id}')">${l.cost}🪙 + ${l.deed}📜 + ${l.plank}🪵</button>`}</div>`;}).join('');
      const pets=PETS.map(p=>{
        const own=S.pets.includes(p.id),ps=S.petState[p.id];
        if(!own)return `<div class="hd-box"><div><strong>${p.ic} ${p.n}</strong><div style="font-size:.72rem;color:#785334">${p.desc}</div></div><button class="hd-btn gold" onclick="HD3.buyPet('${p.id}')">Sahiplen (${p.cost} 🪙)</button></div>`;
        const gift=ps.state==='gift',slp=ps.state==='sleep';
        return `<div class="hd-box ${gift?'ready':''}"><div><strong>${p.ic} ${p.n}</strong><div style="font-size:.72rem;color:#785334">Mama: ${ITEMS[p.food].ic} ${ITEMS[p.food].n}</div>${slp?`<div class="hd-pbar"><div data-hd-bar="pet:${p.id}" style="width:${Math.round(ps.prog)}%"></div></div>`:''}</div><button class="hd-btn ${gift?'green':''}" onclick="HD3.actPet('${p.id}')">${gift?'🎁 Ödülü Al!':(slp?`💤 <span data-hd-txt="pet:${p.id}">${fmtSec(((100-ps.prog)/100)*p.cd)}</span>`:`🍽️ Besle`)}</button></div>`;
      }).join('');

      body=`${houseHTML}
      <div class="hd-card"><div class="hd-title"><span>📦 Depo Kapasitesi</span></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="hd-btn" onclick="HD3.upgradeCap('silo')">🌾 Silo +15 (${S.siloCap}) → 1📜 + 1🪵</button><button class="hd-btn" onclick="HD3.upgradeCap('barn')">🏚️ Ambar +15 (${S.barnCap}) → 1📜 + 1🪵</button></div></div>
      <div class="hd-card meadow"><div class="hd-title"><span>🗺️ Arazi Genişletme</span></div><div class="hd-grid2">${lands}</div></div>
      <div class="hd-card"><div class="hd-title"><span>🐾 Evcil Hayvanlar</span></div><div class="hd-grid3">${pets}</div></div>`;
    }

    const goalsModal=goalsOpen?`<div class="hd-modal-bg" onclick="HD3.openGoals()"><div class="hd-modal" onclick="event.stopPropagation()">
      <div class="hd-title"><span>🎯 Vadi Görevleri & Ödüller</span><button class="hd-btn pink" onclick="HD3.openGoals()">✕ Kapat</button></div>
      <div style="display:grid;gap:7px">${GOALS.map(g=>{
        const done=g.chk(S),cl=S.goalsClaimed.includes(g.id);
        return `<div class="hd-box ${cl?'ready':''}"><div><strong>${cl?'✅':(done?'🎁':'🔒')} ${g.n}</strong><div style="font-size:.73rem;color:#b45309">+${g.rew.coins} 🪙 +${g.rew.gems} 💎</div></div>${!cl&&done?`<button class="hd-btn green" onclick="HD3.claimGoal('${g.id}')">Ödülü Al!</button>`:''}</div>`;
      }).join('')}</div>
    </div></div>`:'';

    root.innerHTML=buildValleySVG()+hud+matBar+chestH+nightH+nav+body+goalsModal;
  }
})();

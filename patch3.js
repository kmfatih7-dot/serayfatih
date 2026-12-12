/* ============================================================================
   FATİH & DOĞA • GERÇEK 3D MİMARİ EV STÜDYOSU (Three.js WEBGL • SIFIR FLICKER)
   + HAYDAY (HD3) & TÜM SİTE FİNAL BUG-FIX YAMASI (patch3.js — FİNAL (Ekran Paylaşımı Donma Fix + 3D Pro + Tam Bug-Fix))
   ============================================================================ */
(function(){
  if(window.__DF_PATCH3_FINAL__)return;
  window.__DF_PATCH3_FINAL__=true;

  /* --------------------------------------------------------------------------
     BÖLÜM 0: GENEL TARAYICI UYUMLULUĞU, GLOBAL HATA KORUMASI & MOBİL CSS
     -------------------------------------------------------------------------- */
  if(typeof CanvasRenderingContext2D!=='undefined'&&!CanvasRenderingContext2D.prototype.roundRect){
    CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){
      if(typeof r==='number')r={tl:r,tr:r,br:r,bl:r};
      else r={tl:(r&&r.tl)||0,tr:(r&&r.tr)||0,br:(r&&r.br)||0,bl:(r&&r.bl)||0};
      this.beginPath();
      this.moveTo(x+r.tl,y);this.lineTo(x+w-r.tr,y);this.quadraticCurveTo(x+w,y,x+w,y+r.tr);
      this.lineTo(x+w,y+h-r.br);this.quadraticCurveTo(x+w,y+h,x+w-r.br,y+h);
      this.lineTo(x+r.bl,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r.bl);
      this.lineTo(x,y+r.tl);this.quadraticCurveTo(x,y,x+r.tl,y);this.closePath();
      return this;
    };
  }

  window.addEventListener('error',e=>{if(e&&e.message)console.warn('[Patch3]',e.message);});
  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const fmtTL=n=>Number(n||0).toLocaleString('tr-TR')+' ₺';

  function polishSiteGlobals(){
    const hubP=document.querySelector('#view-hub .hub-header p');
    if(hubP&&hubP.textContent.includes('14 özel oyun')){
      hubP.textContent='Hem telefonda hem bilgisayarda saatlerce keyifle oynayabileceğin 30+ özel oyun, 7/0 Reigns, Büyük Vadi Çiftliği ve 3D Mimari Ev Tasarım Stüdyosu!';
    }
    const na=document.getElementById('nenaAudio');
    if(na&&!na.__p3Safe){
      na.__p3Safe=true;
      na.addEventListener('error',()=>{
        const h=document.getElementById('nenaHint');
        if(h)h.textContent='İpucu: nena.aac bulunamazsa yukarıdaki "MP3 Seç" ile cihazından açabilirsin.';
      });
    }
  }

  const css=`
    html,body{overscroll-behavior-y:contain}
    button,.gift-box,.hd-plot,.hd-btn,.hd-seed,.hd-tab,.hd-sub,.hd-qslot,.hd-rec,.farm-plot,.pop-cell,.whack-hole,.kb-key,.choice-card,.vs-card,.mem-card,.a3-btn,.a3-card,.a3-cat,.a3-sw,.a3-proj{touch-action:manipulation}
    @media(max-width:640px){
      .container{padding:10px 8px 74px!important}
      .glass{padding:12px 10px!important;border-radius:18px!important}
      .topbar{padding:8px 10px!important}
      .brand{font-size:.88rem!important}
      .pill-btn{padding:6px 10px!important;font-size:.75rem!important}
      #view-hayday3 .hd-hud{position:static!important;top:auto!important;grid-template-columns:repeat(3,1fr)!important;gap:5px!important;padding:7px!important}
      #view-hayday3 .hd-nav{grid-template-columns:repeat(4,1fr)!important;gap:4px!important}
      #view-hayday3 .hd-plots{grid-template-columns:repeat(3,1fr)!important;gap:6px!important}
      #view-hayday3 .hd-plot{min-height:74px!important}
      #view-hayday3 .hd-btn,#view-hayday3 .hd-sub{min-height:38px!important;font-size:.74rem!important}
      #view-hayday3 .hd-seed{min-width:74px!important;padding:7px 6px!important}
      #view-hayday3 .hd-recipe-list{grid-template-columns:repeat(2,1fr)!important}
    }
    .p3-alert{background:#fef3c7;border:2px solid #d97706;color:#451a03;border-radius:14px;padding:9px 12px;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:.78rem;font-weight:800}
    .p3-farm-tip{background:#ecfdf5;border:1.5px solid #6ee7b7;color:#065f46;border-radius:13px;padding:7px 11px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;font-size:.75rem;font-weight:700}

    /* 3D MİMARİ STÜDYO (COZY PASTEL & MODERN STÜDYO ARAYÜZÜ) */
    #view-arch4{background:linear-gradient(180deg,#fdfaf6 0%,#f1ebe1 100%)!important;color:#1e293b!important;border:2px solid #e2d9cb!important;padding:12px 10px 26px!important}
    #view-arch4 .sec-head h2{color:#1e293b!important;font-size:1.14rem}
    #view-arch4 .pill-btn{background:#fff;color:#1e293b;border:1px solid #cbd5e1;min-height:35px}
    #view-arch4 .pill-btn:hover{background:#f1f5f9}
    .a3-app{max-width:960px;margin:0 auto;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;color:#1e293b}
    .a3-proj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:12px 0}
    .a3-proj{background:#fff;border:2px solid #e2e8f0;border-radius:18px;padding:14px;text-align:left;cursor:pointer;transition:transform .14s,border-color .15s,box-shadow .15s;color:#1e293b;display:flex;flex-direction:column;gap:6px}
    .a3-proj:hover{border-color:#ec4899;transform:translateY(-2px);box-shadow:0 10px 24px rgba(236,72,153,.14)}
    .a3-tag{display:inline-block;padding:3px 9px;border-radius:99px;font-size:.69rem;font-weight:800;background:#fce7f3;color:#be185d;align-self:flex-start}
    .a3-hud{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;background:linear-gradient(135deg,#1e1b4b,#312e81);color:#fff;padding:8px;border-radius:16px;margin-bottom:8px;box-shadow:0 6px 18px rgba(30,27,75,.22)}
    @media(max-width:600px){.a3-hud{grid-template-columns:repeat(3,1fr)}}
    .a3-stat{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:5px 6px;text-align:center}
    .a3-stat strong{display:block;font-size:.82rem;color:#fde047}
    .a3-stat span{font-size:.63rem;color:#e2e8f0;font-weight:700}
    .a3-bar{display:flex;gap:5px;flex-wrap:wrap;align-items:center;justify-content:space-between;background:#fff;border:1.5px solid #e2d9cb;border-radius:14px;padding:6px 8px;margin-bottom:8px}
    .a3-grp{display:flex;gap:4px;flex-wrap:wrap;align-items:center}
    .a3-btn{background:#f8fafc;color:#1e293b;border:1.5px solid #cbd5e1;border-radius:10px;padding:6px 9px;font-size:.73rem;font-weight:800;min-height:35px}
    .a3-btn:hover{background:#f1f5f9}
    .a3-btn.active{background:#0f172a;color:#fff;border-color:#0f172a}
    .a3-btn.pink{background:linear-gradient(135deg,#ec4899,#db2777);color:#fff;border-color:#be185d}
    .a3-btn.blue{background:linear-gradient(135deg,#0ea5e9,#0284c7);color:#fff;border-color:#0369a1}
    .a3-btn.gold{background:linear-gradient(135deg,#fcd34d,#f59e0b);color:#1e293b;border-color:#b45309}
    .a3-btn.green{background:linear-gradient(135deg,#4ade80,#16a34a);color:#052e16;border-color:#15803d}
    .a3-btn.danger{background:#fee2e2;color:#991b1b;border-color:#fca5a5}
    .a3-main{display:grid;grid-template-columns:1fr 296px;gap:10px;align-items:start}
    @media(max-width:840px){.a3-main{grid-template-columns:1fr}}
    .a3-stage-wrap{background:#fff;border:2px solid #e2d9cb;border-radius:18px;padding:8px;box-shadow:0 8px 24px rgba(15,23,42,.08);position:relative}
    .a3-viewport{position:relative;width:100%;height:445px;border-radius:13px;overflow:hidden;background:linear-gradient(180deg,#dbeafe,#fef3c7);touch-action:none;cursor:grab}
    .a3-viewport.dragging{cursor:grabbing}
    @media(max-width:640px){.a3-viewport{height:355px}}
    .a3-viewport canvas{display:block;width:100%!important;height:100%!important}
    .a3-cam-ov{position:absolute;top:8px;right:8px;display:flex;flex-direction:column;gap:5px;z-index:5}
    .a3-cam-btn{width:35px;height:35px;border-radius:10px;background:rgba(255,255,255,.9);border:1px solid #cbd5e1;color:#0f172a;font-size:.88rem;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,.15)}
    .a3-hint-pill{position:absolute;bottom:8px;left:8px;background:rgba(15,23,42,.74);color:#fff;padding:4px 10px;border-radius:99px;font-size:.69rem;font-weight:700;pointer-events:none;z-index:4;max-width:84%}
    .a3-sel-dock{background:linear-gradient(135deg,#fffbeb,#fff1f2);border:1.5px solid #f59e0b;border-radius:13px;padding:8px 10px;margin-top:8px;display:flex;flex-direction:column;gap:6px;font-size:.75rem}
    .a3-sel-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:5px}
    .a3-side{background:#fff;border:1.5px solid #e2d9cb;border-radius:18px;padding:10px;max-height:570px;overflow-y:auto}
    .a3-cats{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px}
    .a3-cat{background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;border-radius:9px;padding:5px 8px;font-size:.7rem;font-weight:800}
    .a3-cat.active{background:#db2777;color:#fff;border-color:#be185d}
    .a3-grid-items{display:grid;grid-template-columns:1fr;gap:5px}
    @media(max-width:840px){.a3-grid-items{grid-template-columns:repeat(2,1fr)}}
    .a3-card{background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:11px;padding:7px 9px;display:flex;justify-content:space-between;align-items:center;gap:6px;text-align:left;font-size:.73rem;color:#1e293b;min-height:42px}
    .a3-card:hover{border-color:#ec4899;background:#fdf2f8}
    .a3-swatches{display:flex;gap:5px;flex-wrap:wrap;margin:4px 0}
    .a3-sw{width:22px;height:22px;border-radius:7px;border:2px solid #64748b;cursor:pointer;display:inline-block;transition:transform .1s}.a3-sw:hover{transform:scale(1.12)}
    .a3-sw.sel{box-shadow:0 0 0 2px #fff,0 0 0 4px #db2777}
    .a3-color-pick{width:28px;height:22px;padding:0;border:2px solid #475569;border-radius:7px;cursor:pointer;background:transparent;vertical-align:middle}
    .a3-couple{background:linear-gradient(135deg,#fff1f2,#eff6ff);border:1.5px solid #f9a8d4;border-radius:14px;padding:9px 12px;margin-top:9px;font-size:.8rem;color:#334155;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
    .a3-comm{background:linear-gradient(135deg,#ecfeff,#f0fdf4);border:1.5px solid #38bdf8;border-radius:13px;padding:9px 12px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:.76rem;color:#0f172a}
    .a3-scores{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:9px}
    @media(max-width:560px){.a3-scores{grid-template-columns:repeat(2,1fr)}}
    .a3-sc{background:#fff;border:1px solid #e2d9cb;border-radius:12px;padding:8px;text-align:center;font-size:.72rem}
    .a3-sc strong{display:block;font-size:1rem;color:#0f172a}
    .a3-pbar{height:5px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin-top:4px}
    .a3-pbar>div{height:100%;background:linear-gradient(90deg,#ec4899,#0ea5e9)}
    .a3-goals{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:7px}
    @media(max-width:560px){.a3-goals{grid-template-columns:1fr}}
    .a3-goal{background:#fff;border:1.5px solid #e2e8f0;border-radius:11px;padding:8px 10px;font-size:.74rem;display:flex;justify-content:space-between;align-items:center;gap:6px}
    .a3-goal.done{border-color:#16a34a;background:#f0fdf4}
  `;
  const stEl=document.createElement('style');
  stEl.id='df-patch3-final-css';
  stEl.textContent=css;
  document.head.appendChild(stEl);

  /* --------------------------------------------------------------------------
     BÖLÜM 1: HUB KUTUSU VE 3D MİMARİ STÜDYO EKRANI ENJEKSİYONU
     -------------------------------------------------------------------------- */
  const hubGrid=document.getElementById('hub-grid')||document.querySelector('#view-hub .boxes-grid');
  if(hubGrid){
    let b=document.querySelector('.gift-box[onclick*="arch4"]');
    if(!b){
      b=document.createElement('button');
      b.type='button';
      b.className='gift-box';
      b.setAttribute('onclick',"openGame('arch4')");
      hubGrid.prepend(b);
    }
    b.innerHTML=`<div class="gift-icon">🏡</div><span class="gift-tag">GERÇEK 3D MODEL • 4 Katlı • 360° Kamera</span><h3>Bizim Gelecek Evimiz: 3D Mimari Stüdyo</h3><p>Gerçek 3D ev & bahçe modellerini 360° döndürüp yakınlaştır! Tek tıkla 3D eşya ekle, parmağınla 3D zeminde sürükle, duvar/halı renklerini seç; çocuk odası, Missy & Kont, cam duşakabin ve 4 katlı villanı tasarla!</p>`;
  }
  const host=document.getElementById('app-views')||document.querySelector('.container');
  if(host&&!document.getElementById('view-arch4')){
    host.insertAdjacentHTML('beforeend',`<section id="view-arch4" class="glass hidden"><div class="sec-head"><h2>🏡 Bizim Gelecek Evimiz — 3D Mimari Stüdyo</h2><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="pill-btn" onclick="ARCH4.backToPicker()">🏠 Ev & Slotlar</button><button type="button" class="pill-btn" onclick="ARCH4.exportPNG()">📸 3D Fotoğraf</button></div></div><div id="ar4-root" class="a3-app"></div></section>`);
  }

  /* --------------------------------------------------------------------------
     BÖLÜM 2: HAYDAY ÇİFTLİĞİ (HD3) KESİN BUG ÇÖZÜMÜ & MOBİL AKICILIK
     -------------------------------------------------------------------------- */
  const SILO_KEYS=new Set(['wheat','corn','carrot','berry','cotton','sugarcane','lavender','tea','rose','cocoa','jasmine','goldberry','apple','cherry','lemon','peach','raspberry']);
  const VALID_HD_ITEMS=new Set([...SILO_KEYS,'egg','milk','wool','honey','goatmilk','pearl','feather','lotus','seasalt','feed_hen','feed_cow','feed_swan','fertilizer','butter','cream','sugar','cheese','fabric','bread','salt_pretzel','carrot_pie','berry_tart','apple_pie','berry_jam','peach_jam','cherry_jam','rose_bouquet','lav_crown','lotus_vase','sun_hat','silk_shawl','pearl_bag','peach_ice','berry_macaron','choco_cake','lemon_cheesecake','lav_candle','rose_perfume','bath_salt','cafe_tea','cafe_latte','cafe_lavtea','cafe_choco','cafe_brunch','cafe_lemonade','cafe_jasmine','cafe_goldtea']);
  let lastFarmAlert='';

  function sanitizeHdSave(d){
    if(!d||typeof d!=='object')return false;
    let fixed=false;
    if(!d.inv||typeof d.inv!=='object'){d.inv={wheat:6,corn:3,carrot:2,berry:2,feed_hen:2,feed_cow:1,egg:2,milk:1};fixed=true;}
    Object.keys(d.inv).forEach(k=>{
      const v=Number(d.inv[k]);
      if(!VALID_HD_ITEMS.has(k)||!Number.isFinite(v)||v<=0){delete d.inv[k];fixed=true;}
      else if(d.inv[k]!==Math.floor(v)){d.inv[k]=Math.floor(v);fixed=true;}
    });
    ['coins','gems','lvl','xp','siloCap','barnCap','water','waterMax','deeds','planks','axes'].forEach(k=>{
      if(!Number.isFinite(Number(d[k]))){d[k]=k==='siloCap'||k==='barnCap'?45:(k==='waterMax'?12:(k==='lvl'?1:0));fixed=true;}
    });
    if(d.coins<0){d.coins=0;fixed=true;}
    if(!Array.isArray(d.workers)){d.workers=[];fixed=true;}
    if(d.cafe&&Array.isArray(d.cafe.guests)){
      const fb=(d.shops&&d.shops.bakery&&d.shops.bakery.owned)?'bread':'wheat';
      d.cafe.guests.forEach(g=>{
        if(Array.isArray(g.wants)&&g.wants.length===2&&g.wants[0]===g.wants[1]){g.wants[1]=fb;fixed=true;}
        if(Array.isArray(g.wants)){
          g.wants=g.wants.map(w=>{
            if(w==='berry_macaron'&&(!d.shops||!d.shops.patisserie||!d.shops.patisserie.owned)){fixed=true;return 'berry_tart';}
            if(w==='rose_bouquet'&&(!d.shops||!d.shops.florist||!d.shops.florist.owned)){fixed=true;return 'bread';}
            if(w==='apple_pie'&&(!d.shops||!d.shops.dairy||!d.shops.dairy.owned)){fixed=true;return 'carrot_pie';}
            return w;
          });
        }
      });
    }
    return fixed;
  }

  (function cleanFarmOnBoot(){
    try{
      const raw=localStorage.getItem('hd3_save_v3');
      if(raw){const d=JSON.parse(raw);if(sanitizeHdSave(d))localStorage.setItem('hd3_save_v3',JSON.stringify(d));}
    }catch(e){localStorage.removeItem('hd3_save_v3');}
  })();

  function renderFarmHelperBar(){
    const root=document.getElementById('hd3-root');if(!root)return;
    const hud=root.querySelector('.hd-hud');if(!hud)return;
    let alertBox=document.getElementById('p3-harvest-alert');
    if(!lastFarmAlert){if(alertBox)alertBox.remove();}
    else{
      if(!alertBox){alertBox=document.createElement('div');alertBox.id='p3-harvest-alert';alertBox.className='p3-alert';hud.insertAdjacentElement('afterend',alertBox);}
      alertBox.innerHTML=`<span>${lastFarmAlert}</span><div style="display:flex;gap:5px;flex-wrap:wrap"><button type="button" class="hd-btn gold" onclick="P3FIX.quickExpand('silo')">🌾 Silo +10 (25🪙)</button><button type="button" class="hd-btn" onclick="P3FIX.quickExpand('barn')">🏚️ Ambar +10 (25🪙)</button><button type="button" class="hd-btn blue" onclick="HD3.tab('market')">🛒 Pazar</button><button type="button" class="hd-btn" onclick="P3FIX.clearAlert()">✕</button></div>`;
    }
    if(!document.getElementById('p3-farm-tip')){
      const tip=document.createElement('div');tip.id='p3-farm-tip';tip.className='p3-farm-tip';
      tip.innerHTML=`<span>🌾 Vadi Dengesi: Tarla → Atölye → Kamyon / Vapur / Kasaba İşletmeleri</span><button type="button" class="hd-btn green" style="padding:4px 9px;font-size:.71rem;min-height:30px" onclick="P3FIX.dailyBonus()">🎁 Günlük Sandık</button>`;
      (document.getElementById('p3-harvest-alert')||hud).insertAdjacentElement('afterend',tip);
    }
  }

  function patchFarmEngine(){
    if(!window.HD3||window.HD3.__P3_FINAL__)return;
    window.HD3.__P3_FINAL__=true;

    const readHd=()=>{try{return JSON.parse(localStorage.getItem('hd3_save_v3'));}catch(e){return null;}};
    const siloUsed=d=>Object.entries(d.inv||{}).reduce((a,[k,v])=>SILO_KEYS.has(k)?a+(Number(v)||0):a,0);
    let bgTickCount=0,inBgTick=false,hdTouchBusy=false,hdTouchTimer=null;
    const origSetItem=Storage.prototype.setItem;
    const writeHd=d=>{try{d.lastTick=Date.now();origSetItem.call(window.localStorage,'hd3_save_v3',JSON.stringify(d));}catch(e){}};

    Storage.prototype.setItem=function(k,v){
      if(k==='hd3_save_v3'&&inBgTick){bgTickCount++;if(bgTickCount%6!==0)return;}
      return origSetItem.apply(this,arguments);
    };

    const hdRoot=document.getElementById('hd3-root');
    if(hdRoot){
      hdRoot.addEventListener('pointerdown',()=>{hdTouchBusy=true;clearTimeout(hdTouchTimer);hdTouchTimer=setTimeout(()=>{hdTouchBusy=false;},780);},{passive:true});
      hdRoot.addEventListener('pointerup',()=>{setTimeout(()=>{hdTouchBusy=false;},180);},{passive:true});
      hdRoot.addEventListener('pointercancel',()=>{hdTouchBusy=false;},{passive:true});
      new MutationObserver(()=>{if(!document.getElementById('p3-farm-tip'))renderFarmHelperBar();}).observe(hdRoot,{childList:true});
    }

    const origOpen=window.HD3.open;
    window.HD3.open=function(){
      const d=readHd();if(d&&sanitizeHdSave(d))writeHd(d);
      const origSI=window.setInterval;
      window.setInterval=function(fn,ms){
        if(ms===1000)return origSI(function(){
          const v=document.getElementById('view-hayday3');
          if(!v||v.classList.contains('hidden')||document.hidden||hdTouchBusy)return;
          inBgTick=true;try{fn();}finally{inBgTick=false;}
        },1000);
        return origSI(fn,ms);
      };
      try{const res=origOpen.apply(this,arguments);renderFarmHelperBar();return res;}
      finally{window.setInterval=origSI;}
    };

    const origClickPlot=window.HD3.clickPlot;
    window.HD3.clickPlot=function(i){
      const d=readHd();
      if(d&&Array.isArray(d.plots)&&d.plots[i]){
        const p=d.plots[i];
        if(p.crop&&p.prog>=100){
          const used=siloUsed(d),cap=Number(d.siloCap)||45;
          if(used+2>cap){
            lastFarmAlert=`⚠️ Silo dolu (${used}/${cap})! Hasat için Silo genişlet veya Pazarda sat.`;
            renderFarmHelperBar();praise("🌾 Silo dolu!");return;
          }
          lastFarmAlert='';
        }
      }
      try{const r=origClickPlot.apply(this,arguments);renderFarmHelperBar();return r;}
      catch(err){if(d&&d.plots&&d.plots[i]){d.plots[i].crop=null;d.plots[i].prog=0;d.plots[i].watered=false;writeHd(d);}window.HD3.open();}
    };

    const origHarvestAll=window.HD3.harvestAll;
    window.HD3.harvestAll=function(){
      const d=readHd();
      if(d&&Array.isArray(d.plots)&&d.plots.some(p=>p&&p.crop&&p.prog>=100)){
        const used=siloUsed(d),cap=Number(d.siloCap)||45;
        if(used+2>cap){lastFarmAlert=`⚠️ Silo dolu (${used}/${cap})!`;renderFarmHelperBar();praise("🌾 Silo dolu!");return;}
        lastFarmAlert='';
      }
      const r=origHarvestAll.apply(this,arguments);renderFarmHelperBar();return r;
    };

    const origServe=window.HD3.serveGuest;
    if(typeof origServe==='function'){
      window.HD3.serveGuest=function(i){
        const d=readHd();
        if(d&&d.cafe&&d.cafe.guests&&d.cafe.guests[i]){
          const need={};(d.cafe.guests[i].wants||[]).forEach(k=>need[k]=(need[k]||0)+1);
          if(!Object.entries(need).every(([k,q])=>(d.inv[k]||0)>=q)){praise("Kafe ürünleri henüz hazır değil!");return;}
        }
        const r=origServe.apply(this,arguments);
        const after=readHd();if(after&&sanitizeHdSave(after))writeHd(after);
        return r;
      };
    }
    const origReset=window.HD3.resetAsk;
    if(typeof origReset==='function'){
      window.HD3.resetAsk=function(){
        lastFarmAlert='';
        return origReset.apply(this,arguments);
      };
    }

    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){const d=readHd();if(d){sanitizeHdSave(d);writeHd(d);}}
      else{
        const v=document.getElementById('view-arch4');
        if(v&&!v.classList.contains('hidden')&&renderer&&!animId&&!ctxLost)start3DLoop();
      }
    });
  }

  /* --------------------------------------------------------------------------
     BÖLÜM 3: GENİŞ 4 KATLI 3D MİMARİ EV STÜDYOSU (Three.js WEBGL • v16 PRO)
     - 20m×14m Geniş Katlar + Geniş Ön/Yan Bahçe + 4 Kat (Sinema & Çatı Dahil)
     - Yapboz Duvar Sistemi & Simetri Grid Kilidi (1.0m / 0.5m)
     - Ayrı Şeffaf 3D Cam & Pencereler (Dışarıdan İçi Net Görünür!)
     - Hareketli & Merdiven Boşluklu Gerçekçi Merdivenler (Kat Çık/İn Animasyonu)
     - 24 Zengin Renk Paleti (Siyah, Kırmızı, Zümrüt, Safir, Bordo, Altın, Pastel...)
     - 64+ 3D Model: Sinema Odası, Minyatür Çocuklar & Kediler, Tablolar, Kanepeler
     - Dengeli Ekonomi + Görevler + Prestij Geliri Toplama + Geri Al / Döndür Yer Değişimi
     -------------------------------------------------------------------------- */
  let threeReady=false,threeLoading=false;
  function loadThreeJS(cb){
    if(window.THREE){threeReady=true;cb();return;}
    if(threeLoading){setTimeout(()=>loadThreeJS(cb),120);return;}
    threeLoading=true;
    const urls=[
      'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
      'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'
    ];
    let idx=0;
    const tryNext=()=>{
      if(idx>=urls.length){threeLoading=false;cb(new Error('Three.js yüklenemedi'));return;}
      const sc=document.createElement('script');
      sc.src=urls[idx++];
      sc.onload=()=>{threeReady=true;threeLoading=false;cb();};
      sc.onerror=tryNext;
      document.head.appendChild(sc);
    };
    tryNext();
  }

  const ROOM_W=20,ROOM_D=14; /* Çok daha geniş katlar! */
  const FLOOR_THEMES=[
    {id:"oak",n:"Meşe Parke",c1:"#d4a373",c2:"#bc8a5f",pat:"plank"},
    {id:"walnut",n:"Koyu Ceviz",c1:"#7c471b",c2:"#5c3415",pat:"plank"},
    {id:"blackwood",n:"Siyah Abanoz",c1:"#1f2937",c2:"#111827",pat:"plank"},
    {id:"marble",n:"Beyaz Mermer",c1:"#f8fafc",c2:"#cbd5e1",pat:"tile"},
    {id:"blackmarble",n:"Siyah Mermer",c1:"#1e293b",c2:"#0f172a",pat:"tile"},
    {id:"tile",n:"Banyo Seramik",c1:"#e0f2fe",c2:"#93c5fd",pat:"tile"},
    {id:"redcarpet",n:"Sinema Kırmızı Halı",c1:"#7f1d1d",c2:"#991b1b",pat:"check"},
    {id:"kids",n:"Pastel Çocuk",c1:"#fce7f3",c2:"#fbcfe8",pat:"check"},
    {id:"deck",n:"Ahşap Teras",c1:"#a16207",c2:"#854d0e",pat:"plank"},
    {id:"grass",n:"Bahçe Çimi",c1:"#5ebd5f",c2:"#439c44",pat:"grass"}
  ];

  /* 36 GERÇEKÇİ MİMARİ & İÇ MEKÂN RENK PALETİ (+ Sınırsız Özel Renk Seçici) */
  const RICH_PAL=[
    {id:"#faf8f5",n:"Kırık Beyaz"},{id:"#f2ece1",n:"Sıcak Alabaster"},{id:"#e6ddd0",n:"Doğal Keten"},{id:"#d8cbb8",n:"Kum Beji"},
    {id:"#c4b5a2",n:"Kaşmir Grej"},{id:"#a89885",n:"Vizon Taş"},{id:"#8b7a68",n:"Toprak Taupe"},{id:"#6b5b4d",n:"Koyu Kahve"},
    {id:"#4a3728",n:"Espresso Ceviz"},{id:"#b08968",n:"Bal Meşe"},{id:"#9c6644",n:"Karamel Ahşap"},{id:"#7f4f24",n:"Kestane"},
    {id:"#c97a63",n:"Terrakota"},{id:"#b55d4c",n:"Kiremit"},{id:"#8c3b3b",n:"Şarap Bordo"},{id:"#6e2636",n:"Koyu Vişne"},
    {id:"#d8a7a7",n:"Kuru Gül"},{id:"#e8c5c5",n:"Pudra Allık"},{id:"#c98ca7",n:"Mürdüm Pastel"},{id:"#d4a359",n:"Fırçalanmış Pirinç"},
    {id:"#e0b973",n:"Hardal Altın"},{id:"#d9c89e",n:"Şampanya"},{id:"#a3b18a",n:"Adaçayı Yeşili"},{id:"#7c9473",n:"Okaliptüs"},
    {id:"#588157",n:"Zeytin Yeşili"},{id:"#3a5a40",n:"Çam Ormanı"},{id:"#2d4a3e",n:"Koyu Zümrüt"},{id:"#5f8d8b",n:"Petrol Yeşili"},
    {id:"#8fa9b8",n:"Sisli Mavi"},{id:"#5c7d99",n:"Arduvaz Mavi"},{id:"#355070",n:"Gece Kotu"},{id:"#1d3557",n:"Derin Lacivert"},
    {id:"#cbd5e1",n:"Açık Beton"},{id:"#64748b",n:"Çelik Gri"},{id:"#334155",n:"Antrasit"},{id:"#18181b",n:"Mat Siyah"}
  ];
  const ITEM_COLORS=RICH_PAL.map(x=>x.id);

  /* 66 DETAYLI 3D MODEL (Dengeli Fiyatlar — Ne Çok Zor Ne Çok Basit) */
  const CATALOG=[
    /* SALON & OTURMA */
    {id:"lsofa",cat:"salon",ic:"🛋️",n:"L-Köşe Koltuk",cost:26000,col:"#991b1b",colorable:1,e:16,f:14,c:18},
    {id:"chester",cat:"salon",ic:"🛋️",n:"Chester Kadife Kanepe",cost:24000,col:"#111827",colorable:1,e:18,f:14,c:16},
    {id:"sofa3",cat:"salon",ic:"🛋️",n:"3'lü Modern Koltuk",cost:18000,col:"#059669",colorable:1,e:12,f:12,c:14},
    {id:"armchair",cat:"salon",ic:"🪑",n:"Okuma Berjeri & Puf",cost:9500,col:"#d97706",colorable:1,e:10,f:8,c:12},
    {id:"ctable",cat:"salon",ic:"🪵",n:"Mermer Orta Sehpa",cost:7500,col:"#f8fafc",colorable:1,e:9,f:9,c:8},
    {id:"nesting",cat:"salon",ic:"🪵",n:"Zigon Sehpa Seti",cost:6500,col:"#5c3415",colorable:1,e:9,f:8,c:7},
    {id:"fire",cat:"salon",ic:"🔥",n:"Taş Şömine (Canlı Alev)",cost:25000,col:"#475569",colorable:1,e:18,f:10,c:24,light:1},
    {id:"books",cat:"salon",ic:"📚",n:"Renkli Kitaplık",cost:13000,col:"#5c3415",colorable:1,e:14,f:10,c:16},
    {id:"tall_books",cat:"salon",ic:"📖",n:"Merdivenli Dev Kütüphane",cost:22000,col:"#1f2937",colorable:1,e:19,f:12,c:18},
    {id:"piano",cat:"salon",ic:"🎹",n:"Kuyruklu Piyano",cost:36000,col:"#111827",colorable:1,e:24,f:8,c:20},
    {id:"painting",cat:"salon",ic:"🖼️",n:"Büyük Sanat Tablosu",cost:7000,col:"#dc2626",colorable:1,e:14,f:4,c:12},
    {id:"gallery",cat:"salon",ic:"🎨",n:"Üçlü Galeri Tablo Seti",cost:9000,col:"#2563eb",colorable:1,e:16,f:4,c:12},
    {id:"aquarium",cat:"salon",ic:"🐠",n:"Işıklı Dev Akvaryum",cost:19000,col:"#0284c7",e:18,f:6,c:20,light:1},
    {id:"lamp",cat:"salon",ic:"💡",n:"Sıcak Lambader",cost:4500,col:"#eab308",colorable:1,e:10,f:6,c:14,light:1},
    {id:"rug",cat:"salon",ic:"🧶",n:"Renkli Büyük Halı (4×3m)",cost:6500,col:"#991b1b",colorable:1,e:14,f:5,c:14,flat:1},
    {id:"rug_round",cat:"salon",ic:"⭕",n:"Yuvarlak Pelüş Halı",cost:5500,col:"#ec4899",colorable:1,e:13,f:5,c:14,flat:1},
    {id:"kilim",cat:"salon",ic:"🟥",n:"Desenli Yolluk / Kilim",cost:5000,col:"#c2410c",colorable:1,e:12,f:5,c:13,flat:1},

    /* SİNEMA ODASI */
    {id:"cinema_screen",cat:"sinema",ic:"🎬",n:"Dev Sinema Perdesi (Işıklı)",cost:32000,col:"#111827",colorable:1,e:22,f:18,c:26,light:1},
    {id:"cinema_seats",cat:"sinema",ic:"💺",n:"İkili VIP Sinema Koltuğu",cost:22000,col:"#991b1b",colorable:1,e:16,f:16,c:22},
    {id:"projector",cat:"sinema",ic:"📽️",n:"4K Sinema Projektörü",cost:14000,col:"#1f2937",colorable:1,e:12,f:14,c:14,light:1},
    {id:"popcorn",cat:"sinema",ic:"🍿",n:"Patlamış Mısır Arabası",cost:11500,col:"#dc2626",colorable:1,e:14,f:10,c:24,light:1},
    {id:"soundbar",cat:"sinema",ic:"🔊",n:"Surround Ses Kulesi",cost:12000,col:"#111827",colorable:1,e:11,f:14,c:14},
    {id:"tvunit",cat:"sinema",ic:"📺",n:"TV & Oyun Konsolu Ünitesi",cost:21000,col:"#1e293b",colorable:1,e:12,f:14,c:12,light:1},

    /* MUTFAK */
    {id:"kitchen",cat:"mutfak",ic:"🍳",n:"Ankastre Mutfak Hattı",cost:29000,col:"#f8fafc",colorable:1,e:14,f:24,c:10},
    {id:"island",cat:"mutfak",ic:"🍽️",n:"Mermer Ada & Tabureler",cost:23000,col:"#1f2937",colorable:1,e:16,f:18,c:12},
    {id:"dining",cat:"mutfak",ic:"🪑",n:"Yemek Masası & 4 Sandalye",cost:19000,col:"#5c3415",colorable:1,e:15,f:18,c:15},
    {id:"coffee",cat:"mutfak",ic:"☕",n:"Espresso & Çay Barı",cost:13500,col:"#78350f",colorable:1,e:14,f:12,c:18},
    {id:"fridge",cat:"mutfak",ic:"🧊",n:"Retro Buzdolabı",cost:15000,col:"#dc2626",colorable:1,e:8,f:16,c:8},
    {id:"wine_rack",cat:"mutfak",ic:"🍷",n:"Şarap & İçecek Dolabı",cost:12500,col:"#5c3415",colorable:1,e:12,f:10,c:14},
    {id:"oven_set",cat:"mutfak",ic:"♨️",n:"Ankastre Fırın & Mikrodalga",cost:16000,col:"#1f2937",colorable:1,e:11,f:18,c:9},
    {id:"dishwasher",cat:"mutfak",ic:"🍽️",n:"Bulaşık Makinesi",cost:14500,col:"#cbd5e1",colorable:1,e:8,f:18,c:8},
    {id:"kitchenware",cat:"mutfak",ic:"🍳",n:"Mutfak Gereçleri (Tencere, Mikser, Tost)",cost:9000,col:"#dc2626",colorable:1,e:14,f:16,c:14},
    {id:"pantry",cat:"mutfak",ic:"🫙",n:"Cam Kapaklı Erzak & Baharat Dolabı",cost:13500,col:"#f8fafc",colorable:1,e:13,f:15,c:11},
    {id:"marble_zone",cat:"mutfak",ic:"⬜",n:"Mutfak Mermer Fayans Bölgesi (5×4m)",cost:6000,col:"#f8fafc",colorable:1,e:12,f:10,c:8,flat:1},

    /* YATAK & ÇALIŞMA */
    {id:"bed",cat:"yatak",ic:"🛏️",n:"Çift Kişilik Modern Yatak",cost:26000,col:"#881337",colorable:1,e:18,f:22,c:22},
    {id:"canopy_bed",cat:"yatak",ic:"👑",n:"Cibinlikli Kral Yatak",cost:34000,col:"#111827",colorable:1,e:22,f:22,c:26},
    {id:"wardrobe",cat:"yatak",ic:"👗",n:"Aynalı Gardırop",cost:18000,col:"#d4a373",colorable:1,e:11,f:18,c:8},
    {id:"vanity",cat:"yatak",ic:"🪞",n:"Işıklı Makyaj Masası",cost:13000,col:"#f9a8d4",colorable:1,e:16,f:12,c:16,light:1},
    {id:"pc",cat:"yatak",ic:"💻",n:"İkili Gaming PC Masası",cost:32000,col:"#111827",colorable:1,e:14,f:22,c:20,light:1},
    {id:"nightst",cat:"yatak",ic:"🛋️",n:"Komodin & Abajur",cost:4200,col:"#5c3415",colorable:1,e:8,f:6,c:10,light:1},
    {id:"mirror",cat:"yatak",ic:"🪞",n:"Altın Çerçeveli Boy Aynası",cost:6000,col:"#eab308",colorable:1,e:12,f:8,c:10},

    /* BANYO */
    {id:"shower",cat:"banyo",ic:"🚿",n:"Cam Duşakabin (Yağmur Başlık)",cost:19000,col:"#bae6fd",e:18,f:24,c:14},
    {id:"tub",cat:"banyo",ic:"🛁",n:"Ayaklı Spa Küveti",cost:21000,col:"#f8fafc",colorable:1,e:18,f:18,c:20},
    {id:"sink",cat:"banyo",ic:"🪥",n:"Çift Lavabo & Işıklı Ayna",cost:12500,col:"#f8fafc",colorable:1,e:12,f:18,c:10,light:1},
    {id:"washer",cat:"banyo",ic:"🧺",n:"Çamaşır & Kurutma",cost:12500,col:"#f1f5f9",e:5,f:14,c:6},
    {id:"toilet",cat:"banyo",ic:"🚽",n:"Modern Klozet / Tuvalet & Kağıtlık",cost:9500,col:"#ffffff",colorable:1,e:10,f:22,c:10},
    {id:"bidet_cab",cat:"banyo",ic:"🧴",n:"Banyo Havlu & Bakım Dolabı",cost:8500,col:"#d4a373",colorable:1,e:11,f:14,c:10},
    {id:"tile_zone",cat:"banyo",ic:"🟦",n:"Banyo Ayrı Fayans Bölgesi (4×4m)",cost:5500,col:"#e0f2fe",colorable:1,e:14,f:14,c:10,flat:1},

    /* ÇOCUK ODASI */
    {id:"kidsbed",cat:"cocuk",ic:"🧸",n:"Cibinlikli Çocuk Yatağı",cost:17000,col:"#ec4899",colorable:1,e:16,f:18,c:24,kids:1},
    {id:"bunkbed",cat:"cocuk",ic:"🛏️",n:"Ahşap İkili Ranza",cost:22000,col:"#2563eb",colorable:1,e:15,f:20,c:24,kids:1},
    {id:"kidsdesk",cat:"cocuk",ic:"🎨",n:"Çocuk Resim & Ders Masası",cost:9500,col:"#38bdf8",colorable:1,e:12,f:14,c:18,kids:1},
    {id:"teepee",cat:"cocuk",ic:"⛺",n:"Yıldızlı Oyun Çadırı",cost:8500,col:"#fef3c7",colorable:1,e:16,f:8,c:24,kids:1,light:1},
    {id:"toys",cat:"cocuk",ic:"🚂",n:"Oyuncak Sandığı & Ayıcık",cost:6500,col:"#eab308",colorable:1,e:12,f:8,c:22,kids:1},
    {id:"kids_slide",cat:"cocuk",ic:"🛝",n:"Oda İçi Minik Kaydırak",cost:11000,col:"#e11d48",colorable:1,e:14,f:10,c:24,kids:1},

    /* AİLE, MİNYATÜR ÇOCUKLAR & PATİ DOSTLAR */
    {id:"couple",cat:"aile",ic:"💑",n:"Doğa & Fatih (3D Minyatür)",cost:0,col:"#ec4899",e:10,f:5,c:30},
    {id:"child_girl",cat:"aile",ic:"👧",n:"Minik Kız Çocuk (Minyatür)",cost:0,col:"#ec4899",colorable:1,e:10,f:5,c:28,kids:1},
    {id:"child_boy",cat:"aile",ic:"👦",n:"Minik Erkek Çocuk (Minyatür)",cost:0,col:"#2563eb",colorable:1,e:10,f:5,c:28,kids:1},
    {id:"twins",cat:"aile",ic:"👧👦",n:"2 Küçük Çocuk (İkiz Minyatür)",cost:0,col:"#ec4899",e:14,f:6,c:34,kids:1},
    {id:"mini_cat_w",cat:"aile",ic:"🐱",n:"Minyatür Beyaz Kedi (Missy)",cost:0,col:"#ffffff",colorable:1,e:10,f:4,c:28,pet:1},
    {id:"mini_cat_o",cat:"aile",ic:"🐈",n:"Minyatür Sarman / Siyah Kedi",cost:0,col:"#d97706",colorable:1,e:10,f:4,c:28,pet:1},
    {id:"mini_dog",cat:"aile",ic:"🐶",n:"Minyatür Golden Köpek (Kont)",cost:0,col:"#f59e0b",colorable:1,e:10,f:4,c:28,pet:1},
    {id:"cattree",cat:"aile",ic:"🐾",n:"Missy Kedi Ağacı & Tırmalama",cost:6500,col:"#d4a373",colorable:1,e:12,f:8,c:24,pet:1},
    {id:"doghouse",cat:"aile",ic:"🏠",n:"Kont'un Ahşap Köpek Evi",cost:9000,col:"#b45309",colorable:1,e:12,f:10,c:24,pet:1},
    {id:"petbowls",cat:"aile",ic:"🥣",n:"Mama & Su İstasyonu",cost:2800,col:"#e11d48",colorable:1,e:7,f:8,c:16,pet:1},

    /* GENİŞ BAHÇE & TERAS */
    {id:"pool",cat:"bahce",ic:"🏊",n:"Geniş Bahçe Havuzu & Simit",cost:34000,col:"#38bdf8",e:22,f:14,c:24},
    {id:"gazebo",cat:"bahce",ic:"⛱️",n:"Ahşap Bahçe Kamelyası",cost:26000,col:"#78350f",colorable:1,e:20,f:14,c:22,light:1},
    {id:"firepit",cat:"bahce",ic:"🔥",n:"Bahçe Ateş Çukuru & Bank",cost:18000,col:"#475569",colorable:1,e:18,f:12,c:24,light:1},
    {id:"fountain",cat:"bahce",ic:"⛲",n:"Taş Süs Havuzu & Fıskiye",cost:19500,col:"#cbd5e1",e:20,f:8,c:18},
    {id:"swing",cat:"bahce",ic:"🌸",n:"Çiçekli Bahçe Salıncağı",cost:13500,col:"#ec4899",colorable:1,e:16,f:9,c:20},
    {id:"bbq",cat:"bahce",ic:"🍖",n:"Taş Barbekü & Mangal",cost:11000,col:"#334155",colorable:1,e:10,f:14,c:14,light:1},
    {id:"olive",cat:"bahce",ic:"🌳",n:"Asırlık Zeytin Ağacı",cost:5500,col:"#14532d",e:16,f:5,c:16},
    {id:"sakura",cat:"bahce",ic:"🌸",n:"Pembe Sakura Ağacı",cost:7000,col:"#f472b6",e:18,f:5,c:18},
    {id:"palm",cat:"bahce",ic:"🌴",n:"Ege Palmiye Ağacı",cost:7500,col:"#059669",e:17,f:5,c:17},
    {id:"flowers",cat:"bahce",ic:"🌷",n:"Gül & Lavanta Çiçek Tarhı",cost:4200,col:"#e11d48",colorable:1,e:15,f:4,c:16},
    {id:"lantern",cat:"bahce",ic:"🏮",n:"Bahçe Aydınlatma Feneri",cost:3500,col:"#eab308",e:10,f:5,c:14,light:1},
    {id:"tele",cat:"bahce",ic:"🔭",n:"Teras Yıldız Teleskobu",cost:10500,col:"#2563eb",e:15,f:7,c:18},

    /* YAPBOZ DUVARLAR, ŞEFFAF CAMLAR & HAREKETLİ MERDİVENLER */
    {id:"wall_seg",cat:"yapi",ic:"🧱",n:"Yapboz Düz Duvar (2m)",cost:3500,col:"#f8fafc",colorable:1,e:6,f:10,c:4,snap1:1},
    {id:"wall_corner",cat:"yapi",ic:"📐",n:"Yapboz Köşe Duvar (L-Parça)",cost:4500,col:"#f8fafc",colorable:1,e:8,f:12,c:4,snap1:1},
    {id:"glass_wall",cat:"yapi",ic:"🪟",n:"Şeffaf Cam Duvar (İçi Görünür)",cost:6500,col:"#111827",colorable:1,e:14,f:12,c:12,isWin:1,snap1:1},
    {id:"win_pano",cat:"yapi",ic:"🪟",n:"Panoramik Pencere Modülü",cost:7500,col:"#1f2937",colorable:1,e:16,f:12,c:14,isWin:1,snap1:1},
    {id:"win_balcony",cat:"yapi",ic:"🚪",n:"Sürgülü Cam Balkon Kapısı",cost:9500,col:"#111827",colorable:1,e:16,f:16,c:14,isWin:1,snap1:1},
    {id:"door",cat:"yapi",ic:"🚪",n:"Ahşap Oda Kapısı",cost:4000,col:"#5c3415",colorable:1,e:6,f:12,c:4,snap1:1},
    {id:"stairs",cat:"yapi",ic:"🪜",n:"Merdiven Boşluklu Modern Merdiven",cost:16000,col:"#5c3415",colorable:1,e:16,f:24,c:12,isStair:1,snap1:1},
    {id:"spiral_stairs",cat:"yapi",ic:"🌀",n:"Döner Spiral Merdiven (Işıklı)",cost:21000,col:"#18181b",colorable:1,e:20,f:24,c:16,isStair:1,light:1},

    /* YENİ PENCERELER (İSTEDİĞİN YERE KOY — DUVAR OTOMATİK AÇILIR!) */
    {id:"win_std",cat:"yapi",ic:"🪟",n:"Klasik Çift Kanat Pencere (2m)",cost:5500,col:"#4a3728",colorable:1,e:14,f:12,c:14,isWin:1,winW:2.0},
    {id:"win_arch",cat:"yapi",ic:"🏛️",n:"Kemerli Estetik Pencere (2m)",cost:7000,col:"#334155",colorable:1,e:18,f:12,c:16,isWin:1,winW:2.0},
    {id:"win_bay",cat:"yapi",ic:"🪟",n:"Cumbalı / Çıkmalı Pencere (3m)",cost:9500,col:"#f2ece1",colorable:1,e:20,f:14,c:18,isWin:1,winW:3.0},
    {id:"win_floor",cat:"yapi",ic:"🪟",n:"Yerden Tavana Boy Cam (2.4m)",cost:8000,col:"#18181b",colorable:1,e:18,f:14,c:14,isWin:1,winW:2.4,winSill:0,winHead:2.68},
    {id:"win_french",cat:"yapi",ic:"🇫🇷",n:"Fransız Kareli Balkon Camı (2.2m)",cost:8500,col:"#faf8f5",colorable:1,e:20,f:14,c:18,isWin:1,winW:2.2,winSill:0,winHead:2.68},
    {id:"win_loft",cat:"yapi",ic:"🏢",n:"Loft Siyah Kareli Pencere (2.2m)",cost:6800,col:"#18181b",colorable:1,e:18,f:12,c:16,isWin:1,winW:2.2,winSill:0.78,winHead:2.46},
    {id:"win_wide3",cat:"yapi",ic:"🖼️",n:"Geniş 3 Kanat Salon Penceresi (3.2m)",cost:9200,col:"#4a3728",colorable:1,e:20,f:14,c:18,isWin:1,winW:3.2,winSill:0.75,winHead:2.46},
    {id:"win_slide3",cat:"yapi",ic:"🚪",n:"Geniş 3'lü Sürgülü Teras Camı (3.2m)",cost:11500,col:"#334155",colorable:1,e:22,f:18,c:18,isWin:1,winW:3.2,winSill:0,winHead:2.68},
    {id:"win_shutter",cat:"yapi",ic:"🌿",n:"Panjurlu & Çiçekli Ege Penceresi (2.2m)",cost:7800,col:"#5c7d99",colorable:1,e:20,f:12,c:20,isWin:1,winW:2.2,winSill:0.78,winHead:2.44},
    {id:"win_round",cat:"yapi",ic:"⭕",n:"Yuvarlak Mimari Pencere (1.8m)",cost:6500,col:"#334155",colorable:1,e:18,f:10,c:16,isWin:1,winW:1.8,winSill:0.76,winHead:2.46},

    /* BALKON & TERAS MODÜLLERİ (ÜST KATLARDA DIŞARIYA ÇIKABİLİR!) */
    {id:"balcony_deck",cat:"balkon",ic:"🏙️",n:"Cam Korkuluklu Balkon (4×2m)",cost:18000,col:"#b08968",colorable:1,e:20,f:16,c:20,isBalcony:1},
    {id:"balcony_l",cat:"balkon",ic:"🏡",n:"Geniş Köşe Balkon & Korkuluk (4×3m)",cost:24000,col:"#9c6644",colorable:1,e:22,f:18,c:22,isBalcony:1},
    {id:"terrace_pergola",cat:"balkon",ic:"✨",n:"Teras Pergola & Işık Zinciri (4×3m)",cost:22000,col:"#6b5b4d",colorable:1,e:22,f:14,c:24,light:1,isBalcony:1},
    {id:"terrace_lounger",cat:"balkon",ic:"🏖️",n:"Teras Şezlong & Güneş Şemsiyesi",cost:11000,col:"#e6ddd0",colorable:1,e:15,f:12,c:18,isBalcony:1},
    {id:"terrace_bistro",cat:"balkon",ic:"☕",n:"Balkon Bistro Masa & 2 Sandalye",cost:8500,col:"#3a5a40",colorable:1,e:14,f:12,c:18,isBalcony:1},
    {id:"railing_glass",cat:"balkon",ic:"🪟",n:"Cam Balkon Korkuluğu (2m)",cost:3500,col:"#334155",colorable:1,e:10,f:10,c:8,isBalcony:1},
    {id:"railing_wood",cat:"balkon",ic:"🪵",n:"Ahşap Teras Korkuluğu (2m)",cost:3000,col:"#7f4f24",colorable:1,e:10,f:10,c:10,isBalcony:1},

    /* YENİ SALON, MUTFAK, YATAK & BANYO EŞYALARI */
    {id:"console_tbl",cat:"salon",ic:"🏺",n:"Dresuar & Dekoratif Vazo",cost:8500,col:"#9c6644",colorable:1,e:15,f:10,c:14},
    {id:"curtain",cat:"salon",ic:"🪟",n:"Klasik Pileli Fon & Tül Perde (2.5m)",cost:4800,col:"#c4b5a2",colorable:1,e:16,f:6,c:18,isCurtain:1},
    {id:"curtain_wide",cat:"salon",ic:"🏛️",n:"Geniş Panoramik Kornişli Perde (3.4m)",cost:6800,col:"#a89885",colorable:1,e:19,f:8,c:20,isCurtain:1},
    {id:"curtain_tieback",cat:"salon",ic:"🎀",n:"Bağlamalı Romantik Fon Perde (2.5m)",cost:5600,col:"#d8a7a7",colorable:1,e:18,f:6,c:20,isCurtain:1},
    {id:"curtain_zebra",cat:"salon",ic:"🦓",n:"Modern Zebra / Stor Perde (2.2m)",cost:4200,col:"#e6ddd0",colorable:1,e:15,f:10,c:14,isCurtain:1},
    {id:"curtain_venetian",cat:"salon",ic:"🪵",n:"Ahşap Jaluzi Perde (2.2m)",cost:5200,col:"#9c6644",colorable:1,e:17,f:10,c:16,isCurtain:1},
    {id:"chandelier",cat:"salon",ic:"✨",n:"Kristal Avize / Tavan Lambası",cost:14000,col:"#d4a359",colorable:1,e:20,f:8,c:18,light:1},
    {id:"plant_monstera",cat:"salon",ic:"🪴",n:"Büyük Monstera Salon Çiçeği",cost:3500,col:"#3a5a40",colorable:1,e:14,f:4,c:16},
    {id:"wall_clock",cat:"salon",ic:"🕰️",n:"Modern Duvar Saati",cost:2800,col:"#18181b",colorable:1,e:10,f:6,c:10},
    {id:"beanbag",cat:"salon",ic:"🛋️",n:"Rahat Armut Koltuk / Puf",cost:4200,col:"#c97a63",colorable:1,e:10,f:8,c:16},
    {id:"sideboard",cat:"salon",ic:"📻",n:"Ahşap Konsol & Plak Pikap",cost:12500,col:"#7f4f24",colorable:1,e:16,f:10,c:18},
    {id:"bar_counter",cat:"mutfak",ic:"🍸",n:"Ev İçi Mini Bar & İçecek Rafı",cost:17500,col:"#4a3728",colorable:1,e:16,f:14,c:18,light:1},
    {id:"dining6",cat:"mutfak",ic:"🍽️",n:"6 Kişilik Büyük Yemek Masası",cost:25000,col:"#6b5b4d",colorable:1,e:18,f:20,c:18},
    {id:"study_desk",cat:"yatak",ic:"📝",n:"Çalışma Masası & Kitap Rafı",cost:14500,col:"#b08968",colorable:1,e:14,f:18,c:14,light:1},
    {id:"dresser",cat:"yatak",ic:"🗄️",n:"Şifonyer & Çekmeceli Dolap",cost:11000,col:"#e6ddd0",colorable:1,e:12,f:16,c:10},
    {id:"treadmill",cat:"yatak",ic:"🏃",n:"Koşu Bandı / Ev Spor Köşesi",cost:18500,col:"#334155",colorable:1,e:8,f:20,c:12},
    {id:"jacuzzi",cat:"banyo",ic:"🛁",n:"Işıklı Köşe Jakuzi (Spa)",cost:28000,col:"#faf8f5",colorable:1,e:22,f:20,c:24,light:1},

    /* BAHÇE, SOKAK & ÇİT DIŞI YAŞAM */
    {id:"car_modern",cat:"bahce",ic:"🚗",n:"Modern Aile Arabası (Çit Dışı/Garaj)",cost:45000,col:"#1d3557",colorable:1,e:22,f:16,c:16,light:1},
    {id:"street_lamp",cat:"bahce",ic:"💡",n:"Klasik Sokak Lambası",cost:4500,col:"#18181b",colorable:1,e:12,f:8,c:14,light:1},
    {id:"park_bench",cat:"bahce",ic:"🪑",n:"Ahşap Park & Bahçe Bankı",cost:5500,col:"#7f4f24",colorable:1,e:12,f:10,c:14},
    {id:"mailbox",cat:"bahce",ic:"📬",n:"Posta Kutusu & Giriş Sütunu",cost:2500,col:"#8c3b3b",colorable:1,e:10,f:8,c:12},
    {id:"guest_couple",cat:"aile",ic:"👫",n:"Misafir Çift / Komşular (3D)",cost:0,col:"#5c7d99",colorable:1,e:10,f:5,c:24},
    {id:"walk_person",cat:"aile",ic:"🚶",n:"Yürüyen İnsan / Komşu (3D)",cost:0,col:"#588157",colorable:1,e:8,f:4,c:20}
  ];


  /* DİREKT HAZIR ODALAR (Tek Tıkla Tam Donanımlı 3D Oda Paketi!) */
  const PRESET_ROOMS=[
    {id:"pr_bath",ic:"🚿",n:"Hazır Lüks Banyo & Tuvalet",cost:65000,desc:"4×4m Banyo Fayansı + Cam Duşakabin + Klozet/Tuvalet + Çift Lavabo + Spa Küveti",
     items:[
       {id:"tile_zone",dx:0,dz:0,rot:0,col:"#e0f2fe"},
       {id:"shower",dx:-1.1,dz:-1.1,rot:0,col:"#bae6fd"},
       {id:"toilet",dx:1.2,dz:-1.2,rot:0,col:"#ffffff"},
       {id:"sink",dx:0,dz:1.3,rot:2,col:"#f8fafc"},
       {id:"tub",dx:-1.0,dz:1.1,rot:0,col:"#ffffff"}
     ]},
    {id:"pr_kitchen",ic:"🍳",n:"Hazır Gurme Mutfak",cost:82000,desc:"5×4m Mutfak Mermeri + Ankastre + Fırın + Bulaşık Makinesi + Mutfak Gereçleri + Ada",
     items:[
       {id:"marble_zone",dx:0,dz:0,rot:0,col:"#f8fafc"},
       {id:"kitchen",dx:-0.6,dz:-1.5,rot:0,col:"#f8fafc"},
       {id:"oven_set",dx:1.8,dz:-1.5,rot:0,col:"#1f2937"},
       {id:"kitchenware",dx:-1.4,dz:0.3,rot:1,col:"#dc2626"},
       {id:"dishwasher",dx:1.8,dz:0.2,rot:3,col:"#cbd5e1"},
       {id:"island",dx:0.1,dz:1.3,rot:0,col:"#1f2937"}
     ]},
    {id:"pr_salon",ic:"🛋️",n:"Hazır Şömineli Sıcak Salon",cost:76000,desc:"Büyük Halı + L-Köşe Koltuk + Mermer Sehpa + Taş Şömine + Kitaplık + Lambader",
     items:[
       {id:"rug",dx:0,dz:0.2,rot:0,col:"#991b1b"},
       {id:"lsofa",dx:0,dz:-1.0,rot:0,col:"#111827"},
       {id:"ctable",dx:0.2,dz:0.8,rot:0,col:"#f8fafc"},
       {id:"fire",dx:-2.6,dz:0,rot:1,col:"#475569"},
       {id:"books",dx:2.6,dz:-1.2,rot:3,col:"#5c3415"},
       {id:"lamp",dx:2.4,dz:1.2,rot:0,col:"#eab308"}
     ]},
    {id:"pr_cinema",ic:"🎬",n:"Hazır VIP Sinema Odası",cost:86000,desc:"Dev Sinema Perdesi + 2× VIP Koltuk + 4K Projektör + Mısır Arabası + Ses Kulesi",
     items:[
       {id:"cinema_screen",dx:0,dz:-2.2,rot:0,col:"#111827"},
       {id:"cinema_seats",dx:-1.4,dz:0.6,rot:2,col:"#991b1b"},
       {id:"cinema_seats",dx:1.4,dz:0.6,rot:2,col:"#991b1b"},
       {id:"projector",dx:0,dz:2.2,rot:2,col:"#1f2937"},
       {id:"popcorn",dx:-2.8,dz:1.4,rot:0,col:"#dc2626"},
       {id:"soundbar",dx:2.8,dz:-1.8,rot:0,col:"#111827"}
     ]},
    {id:"pr_bed",ic:"🛏️",n:"Hazır Ebeveyn Yatak Odası",cost:74000,desc:"Cibinlikli Kral Yatak + Aynalı Gardırop + Işıklı Makyaj Masası + Komodin + Halı",
     items:[
       {id:"rug_round",dx:0,dz:0.6,rot:0,col:"#ec4899"},
       {id:"canopy_bed",dx:0,dz:-0.8,rot:0,col:"#881337"},
       {id:"nightst",dx:-1.6,dz:-1.3,rot:0,col:"#5c3415"},
       {id:"wardrobe",dx:2.4,dz:-0.6,rot:3,col:"#d4a373"},
       {id:"vanity",dx:-2.3,dz:1.2,rot:1,col:"#f9a8d4"}
     ]},
    {id:"pr_kids",ic:"🧸",n:"Hazır Çocuk & Pati Odası",cost:58000,desc:"İkili Ranza + Ders Masası + Oyun Çadırı + Kaydırak + İkiz Minyatür + Missy Kedi Ağacı",
     items:[
       {id:"bunkbed",dx:-1.5,dz:-1.0,rot:0,col:"#2563eb"},
       {id:"kidsdesk",dx:1.4,dz:-1.2,rot:0,col:"#38bdf8"},
       {id:"teepee",dx:1.8,dz:1.2,rot:0,col:"#fef3c7"},
       {id:"kids_slide",dx:-1.4,dz:1.4,rot:0,col:"#e11d48"},
       {id:"twins",dx:0,dz:0.5,rot:0,col:"#ec4899"},
       {id:"cattree",dx:2.6,dz:0,rot:0,col:"#d4a373"}
     ]}
  ];

  const PROJECTS=[
    {id:"bosphorus",n:"🌊 4 Katlı Boğaz Manzaralı Köşk",budget:580000,desc:"Geniş 20×14m katlar! Kat 1 Salon & Geniş Bahçe, Kat 2 Odalar & Banyo, Kat 3 Sinema Odası, Kat 4 Çatı Terası!",
     floors:[
       {floorTex:"oak",garden:true,wallCol:"#fdf6ec",extGlass:true,items:[
         {uid:"s1",id:"rug",x:-4,z:0,rot:0,col:"#991b1b"},
         {uid:"s2",id:"lsofa",x:-4,z:-2,rot:0,col:"#111827"},
         {uid:"s3",id:"ctable",x:-4,z:1,rot:0,col:"#f8fafc"},
         {uid:"s4",id:"fire",x:-8.5,z:-1,rot:1,col:"#475569"},
         {uid:"s5",id:"kitchen",x:5,z:-5.5,rot:0,col:"#f8fafc"},
         {uid:"s6",id:"stairs",x:8,z:3,rot:0,col:"#5c3415"},
         {uid:"s7",id:"win_pano",x:-3,z:-6.9,rot:0,col:"#111827"},
         {uid:"s8",id:"couple",x:-1,z:2.5,rot:0,col:"#ec4899"},
         {uid:"s9",id:"mini_cat_w",x:-2.5,z:2.5,rot:0,col:"#ffffff"},
         {uid:"s10",id:"olive",x:8,z:10,rot:0,col:"#14532d"}
       ]},
       {floorTex:"walnut",garden:false,wallCol:"#fce7f3",extGlass:true,items:[
         {uid:"f2a",id:"canopy_bed",x:-5,z:-3,rot:0,col:"#881337"},
         {uid:"f2b",id:"shower",x:7,z:-4.5,rot:0,col:"#bae6fd"},
         {uid:"f2c",id:"stairs",x:8,z:3,rot:0,col:"#5c3415"},
         {uid:"f2d",id:"twins",x:1,z:0,rot:0,col:"#ec4899"}
       ]},
       {floorTex:"redcarpet",garden:false,wallCol:"#1f2937",extGlass:false,items:[
         {uid:"f3a",id:"cinema_screen",x:0,z:-5.8,rot:0,col:"#111827"},
         {uid:"f3b",id:"cinema_seats",x:-2,z:0,rot:2,col:"#991b1b"},
         {uid:"f3c",id:"cinema_seats",x:2,z:0,rot:2,col:"#991b1b"},
         {uid:"f3d",id:"popcorn",x:-7,z:2,rot:0,col:"#dc2626"},
         {uid:"f3e",id:"stairs",x:8,z:3,rot:0,col:"#111827"}
       ]},
       {floorTex:"deck",garden:false,wallCol:"#e0f2fe",extGlass:true,items:[
         {uid:"f4a",id:"swing",x:-4,z:-2,rot:0,col:"#ec4899"},
         {uid:"f4b",id:"tele",x:4,z:2,rot:0,col:"#2563eb"},
         {uid:"f4c",id:"lantern",x:-7,z:4,rot:0,col:"#eab308"}
       ]}
     ]},
    {id:"modern_dark",n:"🖤 4 Katlı Siyah-Altın Modern Villa",budget:620000,desc:"Siyah mermer, koyu abanoz, altın detaylı chester koltuklar, sinema katı ve havuzlu geniş bahçe!",
     floors:[
       {floorTex:"blackmarble",garden:true,wallCol:"#1f2937",extGlass:true,items:[
         {uid:"m1",id:"chester",x:-3,z:-2,rot:0,col:"#991b1b"},
         {uid:"m2",id:"rug",x:-3,z:0,rot:0,col:"#111827"},
         {uid:"m3",id:"piano",x:4,z:-2,rot:0,col:"#111827"},
         {uid:"m4",id:"spiral_stairs",x:8,z:3,rot:0,col:"#111827"},
         {uid:"m5",id:"pool",x:0,z:10.5,rot:0,col:"#38bdf8"},
         {uid:"m6",id:"couple",x:0,z:2,rot:0,col:"#ec4899"}
       ]},
       {floorTex:"blackwood",garden:false,wallCol:"#334155",extGlass:true,items:[
         {uid:"m2a",id:"bed",x:-4,z:-3,rot:0,col:"#111827"},
         {uid:"m2b",id:"spiral_stairs",x:8,z:3,rot:0,col:"#111827"}
       ]},
       {floorTex:"redcarpet",garden:false,wallCol:"#111827",extGlass:false,items:[
         {uid:"m3a",id:"cinema_screen",x:0,z:-5.8,rot:0,col:"#111827"},
         {uid:"m3b",id:"spiral_stairs",x:8,z:3,rot:0,col:"#111827"}
       ]},
       {floorTex:"deck",garden:false,wallCol:"#1f2937",extGlass:true,items:[
         {uid:"m4a",id:"firepit",x:0,z:0,rot:0,col:"#475569"}
       ]}
     ]},
    {id:"aegean",n:"🌿 4 Katlı Ege Bahçeli Aile Konağı",budget:600000,desc:"Ferah beyaz mermer, begonvil ve sakura bahçesi, 2 küçük çocuk, Missy & Kont ile cıvıl cıvıl konak!",
     floors:[
       {floorTex:"marble",garden:true,wallCol:"#e0f2fe",extGlass:true,items:[
         {uid:"a1",id:"pool",x:-3,z:10.5,rot:0,col:"#38bdf8"},
         {uid:"a2",id:"gazebo",x:4,z:10.5,rot:0,col:"#78350f"},
         {uid:"a3",id:"sakura",x:-8.5,z:10,rot:0,col:"#f472b6"},
         {uid:"a4",id:"dining",x:-3,z:-2,rot:0,col:"#5c3415"},
         {uid:"a5",id:"stairs",x:8,z:3,rot:0,col:"#5c3415"},
         {uid:"a6",id:"couple",x:2,z:2,rot:0,col:"#ec4899"}
       ]},
       {floorTex:"kids",garden:false,wallCol:"#fce7f3",extGlass:true,items:[
         {uid:"a2a",id:"bunkbed",x:4,z:-3,rot:0,col:"#2563eb"},
         {uid:"a2b",id:"twins",x:1,z:1,rot:0,col:"#ec4899"},
         {uid:"a2c",id:"stairs",x:8,z:3,rot:0,col:"#5c3415"}
       ]},
       {floorTex:"oak",garden:false,wallCol:"#fef3c7",extGlass:true,items:[
         {uid:"a3a",id:"tall_books",x:-5,z:-5.5,rot:0,col:"#5c3415"},
         {uid:"a3b",id:"stairs",x:8,z:3,rot:0,col:"#5c3415"}
       ]},
       {floorTex:"deck",garden:false,wallCol:"#dcfce7",extGlass:true,items:[
         {uid:"a4a",id:"fountain",x:0,z:0,rot:0,col:"#cbd5e1"}
       ]}
     ]},
    {id:"empty",n:"✨ Boş 4 Katlı Dev Arsa (Sıfırdan Kur)",budget:700000,desc:"Tamamen boş 20×14m 4 katlı dev arsa ve geniş bahçe! Yapboz duvarlarla odaları sıfırdan çiz!",
     floors:[
       {floorTex:"oak",garden:true,wallCol:"#fdf6ec",extGlass:true,items:[{uid:"b1",id:"couple",x:0,z:1,rot:0,col:"#ec4899"}]},
       {floorTex:"walnut",garden:false,wallCol:"#fce7f3",extGlass:true,items:[]},
       {floorTex:"redcarpet",garden:false,wallCol:"#1f2937",extGlass:false,items:[]},
       {floorTex:"deck",garden:false,wallCol:"#e0f2fe",extGlass:true,items:[]}
     ]}
  ];

  const ALL_GOALS=[
    {id:"cg1",who:"couple",n:"💑 Sıcak Salon (Koltuk/Chester + Renkli Halı + Şömine)",rew:60000,chk:a=>{const s=a.map(x=>x.id);return(s.includes('lsofa')||s.includes('sofa3')||s.includes('chester'))&&(s.includes('rug')||s.includes('rug_round')||s.includes('kilim'))&&s.includes('fire');}},
    {id:"cg2",who:"couple",n:"💑 Ev Sineması (Sinema Perdesi + VIP Koltuk + Mısır Arabası)",rew:75000,chk:a=>{const s=a.map(x=>x.id);return s.includes('cinema_screen')&&s.includes('cinema_seats')&&s.includes('popcorn');}},
    {id:"cg3",who:"couple",n:"💑 Lüks Banyo (Cam Duşakabin + Küvet + Çift Lavabo)",rew:60000,chk:a=>{const s=a.map(x=>x.id);return s.includes('shower')&&s.includes('tub')&&s.includes('sink');}},
    {id:"cg4",who:"couple",n:"💑 Cıvıl Cıvıl Çocuk Odası (Yatak/Ranza + Minyatür Çocuk + Kaydırak/Çadır)",rew:70000,chk:a=>{const s=a.map(x=>x.id);return(s.includes('kidsbed')||s.includes('bunkbed'))&&(s.includes('twins')||s.includes('child_girl')||s.includes('child_boy'))&&(s.includes('teepee')||s.includes('kids_slide')||s.includes('toys'));}},
    {id:"cg5",who:"couple",n:"💑 Missy & Kont Ailesi (Minyatür Kedi + Köpek + Kedi Ağacı/Köpek Evi)",rew:60000,chk:a=>{const s=a.map(x=>x.id);return(s.includes('mini_cat_w')||s.includes('mini_cat_o'))&&s.includes('mini_dog')&&(s.includes('cattree')||s.includes('doghouse'));}},
    {id:"cg6",who:"couple",n:"💑 Geniş Bahçe Peyzajı (Havuz + Kamelya/Ateş Çukuru + Fıskiye/Ağaç)",rew:80000,chk:a=>{const s=a.map(x=>x.id);return s.includes('pool')&&(s.includes('gazebo')||s.includes('firepit'))&&(s.includes('fountain')||s.includes('olive')||s.includes('sakura')||s.includes('palm'));}},
    {id:"cg7",who:"couple",n:"💑 Şeffaf Cam Mimarisi (En Az 2 Şeffaf Cam Duvar veya Pencere)",rew:55000,chk:a=>a.filter(x=>CATALOG.find(c=>c.id===x.id&&c.isWin)).length>=2},
    {id:"cg8",who:"couple",n:"💑 4 Katlı Yaşayan Köşk (Her 4 Katta En Az 3 Parça Diz)",rew:95000,chk:(_,fl)=>fl.every(f=>f.items.length>=3)},

    {id:"dg1",who:"doga",n:"🌸 Doğa: Işıklı Makyaj Masası, Boy Aynası & Gardırop",rew:50000,chk:a=>{const s=a.map(x=>x.id);return s.includes('vanity')&&s.includes('wardrobe')&&s.includes('mirror');}},
    {id:"dg2",who:"doga",n:"🌸 Doğa: Dev Kütüphane, Berjer & Espresso/Çay Barı",rew:55000,chk:a=>{const s=a.map(x=>x.id);return(s.includes('books')||s.includes('tall_books'))&&s.includes('armchair')&&s.includes('coffee');}},
    {id:"dg3",who:"doga",n:"🌸 Doğa: Pembe Sakura, Çiçekli Salıncak & Sanat Tablosu",rew:50000,chk:a=>{const s=a.map(x=>x.id);return s.includes('sakura')&&s.includes('swing')&&(s.includes('painting')||s.includes('gallery'));}},
    {id:"dg4",who:"doga",n:"🌸 Doğa: Kuyruklu Piyano & Yuvarlak Pelüş Halı",rew:60000,chk:a=>{const s=a.map(x=>x.id);return s.includes('piano')&&s.includes('rug_round');}},

    {id:"fg1",who:"fatih",n:"🛡️ Fatih: İkili Gaming PC & Surround Ses Kulesi",rew:55000,chk:a=>{const s=a.map(x=>x.id);return s.includes('pc')&&s.includes('soundbar');}},
    {id:"fg2",who:"fatih",n:"🛡️ Fatih: Bahçede Taş Barbekü & Ateş Çukuru",rew:50000,chk:a=>{const s=a.map(x=>x.id);return s.includes('bbq')&&s.includes('firepit');}},
    {id:"fg3",who:"fatih",n:"🛡️ Fatih: Çatı Terasında Yıldız Teleskobu & Fener",rew:45000,chk:a=>{const s=a.map(x=>x.id);return s.includes('tele')&&s.includes('lantern');}},
    {id:"fg4",who:"fatih",n:"🛡️ Fatih: Işıklı Dev Akvaryum & Chester Kanepe",rew:55000,chk:a=>{const s=a.map(x=>x.id);return s.includes('aquarium')&&s.includes('chester');}}
  ];

  const ENDLESS_COMM=[
    {t:"🎬 VIP Sinema Gecesi Hazırlığı",need:["cinema_screen","popcorn"],rew:55000},
    {t:"🖼️ Sanat Galerisi Köşesi",need:["gallery","painting"],rew:45000},
    {t:"🧸 Çocuklar İçin Oyun Alanı",need:["kids_slide","teepee"],rew:50000},
    {t:"🐾 Missy & Kont Aile Köşesi",need:["cattree","doghouse"],rew:50000},
    {t:"☕ Pazar Kahvaltı & Kahve Köşesi",need:["coffee","dining"],rew:50000},
    {t:"🚿 Evde Lüks Spa Gecesi",need:["shower","tub"],rew:60000},
    {t:"🌴 Akdeniz Fıskiyeli Bahçe",need:["fountain","palm"],rew:60000},
    {t:"📖 Şömineli Kütüphane Keyfi",need:["tall_books","fire"],rew:65000}
  ];

  let activeSlot=1;
  const slotKey=s=>'arch4_3d_v16_'+s;
  let P=null,curFloor=0,showAllFloors=false,sideMode='furn',cat='salon',timeMode='day',freeMode=false,goalTab='couple';
  let snapStep=0.25; /* Hassas yerleştirme: 0.05 / 0.25 / 0.5 / 1.0m */
  let camTool='edit'; /* 'edit': Eşya + Boşluktan 360°, 'orbit': Sadece 360° Döndür, 'pan': Sahneyi Kaydır */
  let selectedUid=null,undoStack=[],workspaceMounted=false;
  let comment="🌸 Doğa: '4 katlı dev evimiz hazır! Duvarları yapboz gibi diz, cam ekle dışarıdan içeriyi izle, sinema odası ve çocuk odası kur!'";

  /* TEK VE KALICI WEBGL MOTORU */
  let renderer=null,scene=null,camera=null,animId=null;
  let houseGroup=null,selRing=null,gridHelper=null,ambientLight=null,sunLight=null,hemiLight=null;
  let camTheta=0.66,camPhi=0.92,camRadius=26,camTarget={x:0,y:1.0,z:1.2},camAnim=null;
  let meshByUid=new Map(),animFlames=[],animWaters=[],animStairLeds=[],nightLights=[],popAnims=[],texCache={};

  function save(){if(P)try{localStorage.setItem(slotKey(activeSlot),JSON.stringify(P));}catch(e){}}
  function loadSlot(s){try{const r=JSON.parse(localStorage.getItem(slotKey(s)));if(r&&Array.isArray(r.floors)&&r.floors.length===4)return r;}catch(e){}return null;}
  function pushUndo(){if(!P)return;undoStack.push(JSON.stringify({floors:P.floors,spent:P.spent,budget:P.budget}));if(undoStack.length>25)undoStack.shift();}
  function getFD(){return P.floors[curFloor];}
  function getAllItems(){return P.floors.flatMap(f=>f.items);}
  function nextComm(){const c=ENDLESS_COMM[Math.floor(Math.random()*ENDLESS_COMM.length)];return {t:c.t,need:c.need,rew:c.rew,done:false};}

  function makeFloorTexture(themeId){
    if(texCache[themeId])return texCache[themeId];
    const T=window.THREE,th=FLOOR_THEMES.find(x=>x.id===themeId)||FLOOR_THEMES[0];
    const cv=document.createElement('canvas');cv.width=256;cv.height=256;
    const x=cv.getContext('2d');
    x.fillStyle=th.c1;x.fillRect(0,0,256,256);
    if(th.pat==='plank'){
      x.strokeStyle=th.c2;x.lineWidth=3;
      for(let y=0;y<256;y+=32){
        x.fillStyle=(y/32)%2===0?th.c1:th.c2;x.globalAlpha=0.24;x.fillRect(0,y,256,32);x.globalAlpha=1;
        x.beginPath();x.moveTo(0,y);x.lineTo(256,y);x.stroke();
        const off=((y/32)%2)*64+40;x.beginPath();x.moveTo(off,y);x.lineTo(off,y+32);x.stroke();
      }
    }else if(th.pat==='tile'){
      x.strokeStyle=th.c2;x.lineWidth=3;
      for(let i=0;i<=256;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(256,i);x.stroke();}
    }else if(th.pat==='check'){
      x.fillStyle=th.c2;
      for(let r=0;r<4;r++)for(let c=0;c<4;c++)if((r+c)%2===0)x.fillRect(c*64,r*64,64,64);
    }else if(th.pat==='grass'){
      for(let i=0;i<240;i++){x.fillStyle=i%2===0?th.c2:'#86efac';x.fillRect((i*37)%250,(i*73)%250,4,10);}
    }
    const tx=new T.CanvasTexture(cv);
    tx.wrapS=T.RepeatWrapping;tx.wrapT=T.RepeatWrapping;tx.repeat.set(7,5);
    texCache[themeId]=tx;
    return tx;
  }

  /* 66 DETAYLI 3D MODEL FABRİKASI */
  function build3DModel(id,colorHex){
    const T=window.THREE,g=new T.Group();
    const mat=(c,r=0.65,m=0.08,op=1)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,transparent:op<1,opacity:op});
    const addBox=(w,h,d,c,x,y,z,r,m,op)=>{
      const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c,r,m,op));
      mesh.position.set(x,y,z);mesh.castShadow=(op===undefined||op>=0.75);mesh.receiveShadow=true;g.add(mesh);return mesh;
    };
    const addCyl=(rt,rb,h,c,x,y,z,seg=12)=>{
      const mesh=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg),mat(c,0.55,0.1));
      mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);return mesh;
    };
    const addSph=(rad,c,x,y,z)=>{
      const mesh=new T.Mesh(new T.SphereGeometry(rad,12,10),mat(c,0.6,0.05));
      mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);return mesh;
    };
    const addGlowLight=(c,x,y,z,dist=7,int=1.15)=>{
      const pl=new T.PointLight(c,timeMode==='day'?0:int,dist);
      pl.position.set(x,y,z);g.add(pl);nightLights.push({l:pl,max:int});return pl;
    };

    const mainC=colorHex||'#991b1b';

    if(id==='lsofa'){
      addBox(3.0,0.42,1.0,mainC,0,0.31,-0.45);addBox(1.0,0.42,2.0,mainC,-1.0,0.31,0.55);
      addBox(3.0,0.6,0.24,mainC,0,0.8,-0.88);addBox(0.24,0.6,2.0,mainC,-1.42,0.8,0.55);
      addBox(0.22,0.35,0.95,mainC,1.4,0.62,-0.45);
      addBox(0.45,0.34,0.18,'#fef3c7',-0.65,0.72,-0.62);addBox(0.45,0.34,0.18,'#eab308',0.65,0.72,-0.62);
      [[-1.3,-0.8],[1.3,-0.8],[-1.3,1.4],[-0.6,1.4]].forEach(([lx,lz])=>addCyl(0.05,0.04,0.14,'#5c3415',lx,0.07,lz,8));
    }else if(id==='chester'){
      addBox(2.6,0.44,1.0,mainC,0,0.32,0,0.45);addBox(2.6,0.62,0.26,mainC,0,0.82,-0.4,0.45);
      addCyl(0.22,0.22,1.0,mainC,-1.28,0.62,0,12).rotation.x=Math.PI/2;
      addCyl(0.22,0.22,1.0,mainC,1.28,0.62,0,12).rotation.x=Math.PI/2;
      [-0.75,-0.25,0.25,0.75].forEach(bx=>addSph(0.045,'#eab308',bx,0.82,-0.26));
      [[-1.15,-0.38],[1.15,-0.38],[-1.15,0.38],[1.15,0.38]].forEach(([lx,lz])=>addCyl(0.05,0.04,0.12,'#eab308',lx,0.06,lz,8));
    }else if(id==='sofa3'){
      addBox(2.5,0.42,0.95,mainC,0,0.31,0);addBox(2.5,0.56,0.22,mainC,0,0.76,-0.38);
      addBox(0.2,0.36,0.92,mainC,-1.18,0.62,0);addBox(0.2,0.36,0.92,mainC,1.18,0.62,0);
      addBox(0.42,0.32,0.16,'#fff7ed',-0.55,0.68,-0.18);addBox(0.42,0.32,0.16,'#fde68a',0.55,0.68,-0.18);
    }else if(id==='armchair'){
      addBox(0.95,0.38,0.9,mainC,0,0.3,0);addBox(0.95,0.55,0.2,mainC,0,0.72,-0.36);
      addBox(0.16,0.3,0.85,mainC,-0.42,0.56,0);addBox(0.16,0.3,0.85,mainC,0.42,0.56,0);
      addCyl(0.26,0.24,0.26,'#fef3c7',0,0.13,0.82,12);
    }else if(id==='ctable'){
      addBox(1.5,0.09,0.85,mainC,0,0.44,0,0.2);
      [[-0.62,-0.32],[0.62,-0.32],[-0.62,0.32],[0.62,0.32]].forEach(([lx,lz])=>addCyl(0.04,0.03,0.42,'#eab308',lx,0.21,lz,8));
      addBox(0.32,0.05,0.24,'#e11d48',-0.3,0.51,0.05);addCyl(0.07,0.06,0.1,'#ffffff',0.32,0.53,-0.05,10);
    }else if(id==='nesting'){
      addCyl(0.48,0.48,0.06,mainC,-0.25,0.48,0,16);addCyl(0.03,0.03,0.46,'#111827',-0.25,0.23,0,8);
      addCyl(0.36,0.36,0.06,'#eab308',0.32,0.36,0.18,16);addCyl(0.03,0.03,0.34,'#111827',0.32,0.17,0.18,8);
    }else if(id==='tvunit'){
      addBox(2.4,0.48,0.55,mainC,0,0.28,0);addBox(1.9,1.04,0.07,'#0f172a',0,1.16,-0.05,0.2,0.4);
      const scr=new T.Mesh(new T.BoxGeometry(1.78,0.94,0.02),new T.MeshStandardMaterial({color:'#38bdf8',emissive:'#0284c7',emissiveIntensity:0.55}));
      scr.position.set(0,1.16,-0.005);g.add(scr);addGlowLight('#38bdf8',0,1.2,0.5,4,0.5);
    }else if(id==='fire'){
      addBox(1.8,1.5,0.78,mainC,0,0.75,0,0.88);addBox(2.0,0.12,0.9,'#334155',0,1.52,0);
      addBox(0.95,1.1,0.62,mainC,0,2.1,-0.05);addBox(0.98,0.78,0.45,'#0f172a',0,0.42,0.19);
      addCyl(0.07,0.07,0.65,'#5c3415',0,0.14,0.22,8).rotation.z=Math.PI/2;
      const fl1=new T.Mesh(new T.ConeGeometry(0.24,0.54,8),new T.MeshBasicMaterial({color:'#f97316'}));
      fl1.position.set(0,0.4,0.25);g.add(fl1);animFlames.push(fl1);
      const fl2=new T.Mesh(new T.ConeGeometry(0.14,0.36,8),new T.MeshBasicMaterial({color:'#fde047'}));
      fl2.position.set(0.05,0.35,0.29);g.add(fl2);animFlames.push(fl2);
      addGlowLight('#fb923c',0,0.75,0.8,9,1.6);
    }else if(id==='books'||id==='tall_books'){
      const bw=id==='tall_books'?2.4:1.6,bh=id==='tall_books'?2.55:2.1;
      addBox(bw,bh,0.44,mainC,0,bh/2,0);
      const bCols=['#dc2626','#2563eb','#059669','#eab308','#ec4899','#7c3aed','#f8fafc'];
      const rows=id==='tall_books'?5:4,cnt=id==='tall_books'?10:7;
      for(let s=0;s<rows;s++){
        addBox(bw-0.1,0.06,0.46,'#78350f',0,0.36+s*0.46,0);
        for(let k=0;k<cnt;k++)addBox(0.14,0.28+(k%3)*0.05,0.28,bCols[(s+k)%bCols.length],-(bw/2-0.22)+k*((bw-0.44)/(cnt-1)),0.54+s*0.46,0.05);
      }
      if(id==='tall_books'){
        addCyl(0.03,0.03,2.5,'#eab308',0.6,1.25,0.34,8).rotation.x=-0.12;
        addCyl(0.03,0.03,2.5,'#eab308',0.95,1.25,0.34,8).rotation.x=-0.12;
      }
    }else if(id==='piano'){
      addBox(1.55,0.42,1.5,mainC,0,0.92,0,0.15,0.35);
      const lid=addBox(1.5,0.05,1.4,mainC,0,1.42,-0.15,0.15,0.35);lid.rotation.x=0.35;
      addBox(1.4,0.1,0.28,'#ffffff',0,0.82,0.82,0.3);
      for(let k=0;k<8;k++)addBox(0.06,0.05,0.16,'#000000',-0.52+k*0.15,0.88,0.78);
      [[-0.62,-0.6],[0.62,-0.6],[0,0.62]].forEach(([lx,lz])=>addCyl(0.05,0.04,0.72,mainC,lx,0.36,lz,8));
      addBox(0.85,0.1,0.4,'#5c3415',0,0.48,1.32);addBox(0.8,0.06,0.36,'#991b1b',0,0.54,1.32);
    }else if(id==='painting'){
      addBox(1.6,1.2,0.08,'#eab308',0,1.55,0,0.25,0.6);
      addBox(1.42,1.02,0.1,mainC,0,1.55,0.01);
      addSph(0.24,'#fef08a',0.3,1.72,0.05);addBox(0.8,0.32,0.05,'#1e293b',-0.2,1.28,0.05);
    }else if(id==='gallery'){
      [-0.85,0,0.85].forEach((gx,gi)=>{
        addBox(0.68,0.88,0.07,'#111827',gx,1.55,0);
        addBox(0.56,0.76,0.09,gi===1?mainC:(gi===0?'#f472b6':'#eab308'),gx,1.55,0.01);
      });
    }else if(id==='aquarium'){
      addBox(2.0,0.85,0.7,'#1f2937',0,0.425,0);
      const wA=addBox(1.9,0.92,0.62,'#0ea5e9',0,1.32,0,0.05,0.15,0.55);animWaters.push(wA);
      addBox(2.0,0.1,0.7,'#111827',0,1.82,0);
      addSph(0.08,'#f97316',-0.4,1.35,0);addSph(0.07,'#fde047',0.35,1.22,0.08);addSph(0.07,'#ec4899',0.05,1.45,-0.08);
      addGlowLight('#38bdf8',0,1.35,0.4,6,0.95);
    }else if(id==='lamp'||id==='lantern'){
      addCyl(0.18,0.2,0.06,'#1f2937',0,0.03,0,12);addCyl(0.03,0.03,1.65,'#92400e',0,0.85,0,8);
      const sh=new T.Mesh(new T.CylinderGeometry(0.18,0.32,0.38,14),new T.MeshStandardMaterial({color:mainC,emissive:'#f59e0b',emissiveIntensity:0.65}));
      sh.position.set(0,1.72,0);g.add(sh);addGlowLight('#fde047',0,1.7,0,8,1.3);
    }else if(id==='rug'){
      addBox(4.0,0.04,3.0,mainC,0,0.02,0,0.95);addBox(3.55,0.045,2.55,'#fff7ed',0,0.023,0,0.95);addBox(3.3,0.05,2.3,mainC,0,0.025,0,0.95);
    }else if(id==='rug_round'){
      addCyl(1.6,1.6,0.04,mainC,0,0.02,0,24);addCyl(1.32,1.32,0.046,'#fff7ed',0,0.023,0,24);addCyl(1.16,1.16,0.05,mainC,0,0.025,0,24);
    }else if(id==='kilim'){
      addBox(1.4,0.04,3.4,mainC,0,0.02,0,0.95);addBox(1.1,0.046,3.0,'#fef3c7',0,0.023,0,0.95);
      [-0.9,0,0.9].forEach(kz=>addBox(0.6,0.05,0.6,mainC,0,0.026,kz).rotation.y=Math.PI/4);
    }else if(id==='cinema_screen'){
      /* DEV IŞIKLI SİNEMA PERDESİ */
      addBox(5.2,2.6,0.18,mainC,0,1.45,0,0.4);
      const scM=new T.Mesh(new T.BoxGeometry(4.8,2.22,0.04),new T.MeshStandardMaterial({color:'#e0f2fe',emissive:'#38bdf8',emissiveIntensity:0.75}));
      scM.position.set(0,1.45,0.1);g.add(scM);
      addBox(0.35,2.55,0.22,'#991b1b',-2.65,1.45,0.08);addBox(0.35,2.55,0.22,'#991b1b',2.65,1.45,0.08);
      addGlowLight('#60a5fa',0,1.6,1.6,10,1.2);
    }else if(id==='cinema_seats'){
      /* İKİLİ VIP SİNEMA KOLTUĞU (Kırmızı/Siyah/Her Renk) */
      [-0.62,0.62].forEach(sx=>{
        addBox(1.05,0.45,0.98,mainC,sx,0.32,0,0.5);
        addBox(1.05,0.72,0.24,mainC,sx,0.88,-0.4,0.5);
        addBox(0.95,0.24,0.32,mainC,sx,0.22,0.62,0.5);
      });
      addBox(0.24,0.52,0.95,'#111827',0,0.42,0);
      addCyl(0.06,0.06,0.08,'#eab308',0,0.7,0.25,10);
    }else if(id==='projector'){
      addBox(0.8,0.85,0.65,'#111827',0,0.425,0);addBox(0.55,0.24,0.45,mainC,0,0.98,0,0.3,0.4);
      addCyl(0.09,0.09,0.12,'#38bdf8',0,0.98,0.25,12).rotation.x=Math.PI/2;
      const beam=new T.Mesh(new T.ConeGeometry(0.45,1.4,12),new T.MeshBasicMaterial({color:'#bae6fd',transparent:true,opacity:0.22}));
      beam.rotation.x=-Math.PI/2;beam.position.set(0,0.98,1.0);g.add(beam);
      addGlowLight('#bae6fd',0,1.0,0.5,5,0.8);
    }else if(id==='popcorn'){
      addBox(0.9,0.75,0.65,mainC,0,0.52,0);addBox(0.84,0.75,0.6,'#bae6fd',0,1.28,0,0.1,0.2,0.4);
      addBox(0.96,0.16,0.72,mainC,0,1.72,0);addBox(0.7,0.32,0.5,'#fef08a',0,1.06,0);
      addCyl(0.22,0.22,0.07,'#eab308',-0.5,0.22,0,14).rotation.z=Math.PI/2;
      addCyl(0.22,0.22,0.07,'#eab308',0.5,0.22,0,14).rotation.z=Math.PI/2;
      addGlowLight('#fde047',0,1.35,0,4,0.8);
    }else if(id==='soundbar'){
      addBox(0.42,1.65,0.42,mainC,0,0.825,0,0.3,0.3);
      [0.45,0.95,1.35].forEach(sy=>addCyl(0.14,0.14,0.04,'#eab308',0,sy,0.21,14).rotation.x=Math.PI/2);
    }else if(id==='kitchen'){
      addBox(3.0,0.88,0.78,mainC,0,0.44,0);addBox(3.06,0.07,0.82,'#cbd5e1',0,0.9,0,0.2,0.15);
      addBox(3.0,0.68,0.42,mainC,0,1.98,-0.16);
      addBox(0.68,0.03,0.52,'#0f172a',-0.65,0.95,0.02);
      addCyl(0.1,0.1,0.04,'#ef4444',-0.82,0.97,-0.1,10);addCyl(0.1,0.1,0.04,'#ef4444',-0.46,0.97,0.12,10);
      addBox(0.68,0.05,0.48,'#bae6fd',0.8,0.94,0.02,0.1,0.6);addCyl(0.03,0.03,0.28,'#94a3b8',0.8,1.08,-0.2,8);
    }else if(id==='island'){
      addBox(2.5,0.9,1.0,mainC,0,0.45,0,0.25);addBox(2.6,0.08,1.1,'#f8fafc',0,0.92,0,0.15);
      [-0.7,0.7].forEach(sx=>{addCyl(0.24,0.22,0.08,'#d97706',sx,0.66,0.8,12);addCyl(0.04,0.04,0.62,'#111827',sx,0.33,0.8,8);});
    }else if(id==='dining'){
      addBox(2.2,0.1,1.2,mainC,0,0.76,0);
      [[-0.95,-0.48],[0.95,-0.48],[-0.95,0.48],[0.95,0.48]].forEach(([lx,lz])=>addCyl(0.045,0.035,0.74,'#1f2937',lx,0.37,lz,8));
      [[-0.58,-0.84,0],[0.58,-0.84,0],[-0.58,0.84,Math.PI],[0.58,0.84,Math.PI]].forEach(([cx,cz,r])=>{
        const cg=new T.Group();cg.position.set(cx,0,cz);cg.rotation.y=r;
        const s1=new T.Mesh(new T.BoxGeometry(0.45,0.07,0.45),mat('#fef3c7'));s1.position.y=0.45;cg.add(s1);
        const s2=new T.Mesh(new T.BoxGeometry(0.45,0.48,0.07),mat(mainC));s2.position.set(0,0.7,-0.2);cg.add(s2);
        const s3=new T.Mesh(new T.BoxGeometry(0.4,0.44,0.4),mat('#1f2937'));s3.position.y=0.22;cg.add(s3);
        g.add(cg);
      });
      addCyl(0.09,0.07,0.24,'#f8fafc',0,0.92,0,10);addSph(0.14,'#ec4899',0,1.08,0);
    }else if(id==='coffee'){
      addBox(1.5,0.88,0.65,mainC,0,0.44,0);addBox(1.56,0.07,0.7,'#d4a373',0,0.9,0);
      addBox(0.45,0.42,0.36,'#1f2937',-0.35,1.14,-0.04,0.25,0.6);addCyl(0.07,0.06,0.12,'#ffffff',0.32,0.99,0.05,10);
    }else if(id==='fridge'){
      addBox(0.98,1.98,0.84,mainC,0,0.99,0,0.22,0.25);addBox(1.0,0.03,0.86,'#64748b',0,1.25,0);
      addBox(0.05,0.36,0.06,'#e2e8f0',-0.36,1.52,0.44,0.2,0.8);addBox(0.05,0.36,0.06,'#e2e8f0',-0.36,0.95,0.44,0.2,0.8);
    }else if(id==='wine_rack'){
      addBox(1.2,1.8,0.5,mainC,0,0.9,0);
      for(let r=0;r<4;r++)for(let c=0;c<4;c++)addCyl(0.05,0.05,0.34,r%2?'#14532d':'#7f1d1d',-0.38+c*0.25,0.35+r*0.36,0.08,8).rotation.x=Math.PI/2;
    }else if(id==='bed'||id==='canopy_bed'){
      addBox(2.1,0.34,2.35,'#5c3415',0,0.24,0);addBox(2.15,1.2,0.16,'#3f230e',0,0.62,-1.14);
      addBox(1.96,0.26,2.18,'#ffffff',0,0.48,0,0.8);addBox(1.98,0.28,1.48,mainC,0,0.51,0.34,0.85);
      addBox(0.72,0.18,0.42,'#f8fafc',-0.48,0.66,-0.75);addBox(0.72,0.18,0.42,'#f8fafc',0.48,0.66,-0.75);
      if(id==='canopy_bed'){
        [[-1.02,-1.12],[1.02,-1.12],[-1.02,1.12],[1.02,1.12]].forEach(([px,pz])=>addCyl(0.04,0.04,2.2,'#eab308',px,1.12,pz,8));
        addBox(2.12,0.06,2.32,'#fef3c7',0,2.22,0,0.7,0,0.7);
      }
    }else if(id==='wardrobe'){
      addBox(2.2,2.25,0.65,mainC,0,1.125,0);addBox(0.98,2.04,0.04,'#e0f2fe',-0.52,1.12,0.33,0.08,0.65);
      addBox(0.98,2.04,0.04,mainC,0.52,1.12,0.33);addBox(0.05,0.45,0.06,'#eab308',0.06,1.12,0.36,0.2,0.8);
    }else if(id==='vanity'){
      addBox(1.4,0.1,0.62,mainC,0,0.75,0);addBox(0.35,0.74,0.58,mainC,-0.5,0.37,0);addBox(0.35,0.74,0.58,mainC,0.5,0.37,0);
      addCyl(0.46,0.46,0.05,'#eab308',0,1.32,-0.22,20).rotation.x=Math.PI/2;
      addCyl(0.4,0.4,0.06,'#e0f2fe',0,1.32,-0.21,20).rotation.x=Math.PI/2;
      addCyl(0.24,0.22,0.44,'#ec4899',0,0.22,0.62,12);addGlowLight('#fef08a',0,1.35,0.1,4,0.75);
    }else if(id==='pc'){
      addBox(2.5,0.08,0.85,mainC,0,0.76,0);
      addBox(0.08,0.74,0.75,'#0f172a',-1.16,0.37,0);addBox(0.08,0.74,0.75,'#0f172a',1.16,0.37,0);
      const m1=new T.Mesh(new T.BoxGeometry(0.88,0.54,0.04),new T.MeshStandardMaterial({color:'#38bdf8',emissive:'#0ea5e9',emissiveIntensity:0.78}));
      m1.position.set(-0.58,1.14,-0.2);g.add(m1);
      const m2=new T.Mesh(new T.BoxGeometry(0.88,0.54,0.04),new T.MeshStandardMaterial({color:'#c084fc',emissive:'#9333ea',emissiveIntensity:0.78}));
      m2.position.set(0.58,1.14,-0.2);g.add(m2);
      [-0.58,0.58].forEach((cx,ci)=>{addBox(0.46,0.1,0.46,ci===0?'#ec4899':'#2563eb',cx,0.46,0.75);addBox(0.46,0.62,0.1,ci===0?'#ec4899':'#2563eb',cx,0.78,0.96);addCyl(0.05,0.05,0.42,'#1e293b',cx,0.22,0.75,8);});
      addGlowLight('#a855f7',0,1.2,0.4,5,0.8);
    }else if(id==='nightst'){
      addBox(0.58,0.56,0.52,mainC,0,0.28,0);
      const ab=new T.Mesh(new T.CylinderGeometry(0.12,0.2,0.24,12),new T.MeshStandardMaterial({color:'#fef08a',emissive:'#f59e0b',emissiveIntensity:0.6}));
      ab.position.set(0,0.76,0);g.add(ab);addGlowLight('#fde047',0,0.8,0,4,0.75);
    }else if(id==='mirror'){
      addBox(0.82,1.95,0.08,mainC,0,0.98,0,0.2,0.7);addBox(0.7,1.82,0.1,'#e0f2fe',0,0.98,0.01,0.04,0.8);
    }else if(id==='shower'){
      addBox(1.6,0.14,1.6,'#f8fafc',0,0.07,0,0.2);addCyl(0.09,0.09,0.02,'#64748b',0,0.15,0,12);
      addBox(1.58,2.2,0.04,'#bae6fd',0,1.24,0.78,0.05,0.2,0.32);addBox(0.04,2.2,1.58,'#bae6fd',0.78,1.24,0,0.05,0.2,0.32);
      addBox(1.6,0.06,0.06,'#94a3b8',0,2.34,0.78,0.15,0.85);addBox(0.06,0.06,1.6,'#94a3b8',0.78,2.34,0,0.15,0.85);
      addCyl(0.03,0.03,2.24,'#cbd5e1',0.78,1.24,0.78,8);
      addCyl(0.035,0.035,1.9,'#cbd5e1',-0.58,1.1,-0.58,10);addCyl(0.24,0.24,0.04,'#e2e8f0',-0.28,2.04,-0.28,16);
    }else if(id==='tub'){
      addBox(1.8,0.62,0.98,mainC,0,0.36,0,0.18,0.1);
      const wMesh=addBox(1.6,0.1,0.78,'#38bdf8',0,0.6,0,0.1,0.2,0.85);animWaters.push(wMesh);
      addCyl(0.04,0.04,0.38,'#eab308',-0.8,0.78,0,8);
    }else if(id==='sink'){
      addBox(1.65,0.82,0.64,mainC,0,0.41,0);addBox(1.7,0.07,0.68,'#f8fafc',0,0.84,0);
      [-0.44,0.44].forEach(sx=>{addCyl(0.22,0.18,0.12,'#ffffff',sx,0.92,0.04,14);addCyl(0.025,0.025,0.2,'#94a3b8',sx,0.98,-0.18,8);});
      addBox(1.45,0.88,0.05,'#e0f2fe',0,1.56,-0.28,0.05,0.7);addGlowLight('#e0f2fe',0,1.6,0.2,4,0.65);
    }else if(id==='washer'){
      addBox(0.85,1.65,0.8,'#f8fafc',0,0.825,0,0.25);
      addCyl(0.26,0.26,0.06,'#334155',0,0.48,0.4,16).rotation.x=Math.PI/2;
      addCyl(0.26,0.26,0.06,'#1e293b',0,1.22,0.4,16).rotation.x=Math.PI/2;
    }else if(id==='kidsbed'){
      addBox(1.35,0.32,1.95,'#f59e0b',0,0.22,0);addBox(1.25,0.24,1.82,'#ffffff',0,0.42,0);
      addBox(1.26,0.26,1.25,mainC,0,0.45,0.25);addBox(0.55,0.16,0.36,'#fef08a',0,0.58,-0.65);
      [[-0.65,-0.92],[0.65,-0.92],[-0.65,0.92],[0.65,0.92]].forEach(([lx,lz])=>addCyl(0.035,0.035,1.85,'#fbbf24',lx,0.95,lz,8));
      addBox(1.4,0.08,2.0,'#fce7f3',0,1.88,0,0.8,0,0.78);
    }else if(id==='bunkbed'){
      addBox(1.3,0.22,2.0,'#b45309',0,0.35,0);addBox(1.2,0.2,1.86,mainC,0,0.52,0);
      addBox(1.3,0.22,2.0,'#b45309',0,1.45,0);addBox(1.2,0.2,1.86,'#ec4899',0,1.62,0);
      [[-0.62,-0.96],[0.62,-0.96],[-0.62,0.96],[0.62,0.96]].forEach(([lx,lz])=>addCyl(0.045,0.045,2.05,'#78350f',lx,1.02,lz,8));
    }else if(id==='kidsdesk'){
      addBox(1.3,0.08,0.7,mainC,0,0.68,0);addBox(0.08,0.66,0.65,'#ffffff',-0.58,0.33,0);addBox(0.08,0.66,0.65,'#ffffff',0.58,0.33,0);
      addCyl(0.22,0.22,0.36,'#fde047',0,0.18,0.58,12);
    }else if(id==='teepee'){
      const cone=new T.Mesh(new T.ConeGeometry(0.95,1.85,5),mat(mainC,0.85,0,0.92));
      cone.position.set(0,0.92,0);cone.castShadow=true;g.add(cone);
      addCyl(0.65,0.65,0.1,'#f472b6',0,0.05,0,16);addGlowLight('#fde047',0,0.6,0.2,4,0.8);
    }else if(id==='toys'){
      addBox(1.1,0.52,0.62,mainC,0,0.26,0);addBox(0.22,0.22,0.22,'#dc2626',-0.3,0.66,0);
      addSph(0.16,'#92400e',0.32,0.7,0);addSph(0.12,'#b45309',0.32,0.92,0);
    }else if(id==='kids_slide'){
      addBox(0.7,1.1,0.7,'#eab308',0,0.55,-0.55);
      const sl=addBox(0.62,0.1,1.65,mainC,0,0.58,0.38);sl.rotation.x=0.62;
    }else if(id==='couple'){
      addCyl(0.16,0.24,0.68,'#ec4899',-0.28,0.52,0,12);addSph(0.17,'#fed7aa',-0.28,1.05,0);addSph(0.18,'#451a03',-0.28,1.1,-0.04);
      addCyl(0.18,0.18,0.68,'#2563eb',0.28,0.58,0,12);addSph(0.17,'#fed7aa',0.28,1.12,0);addSph(0.16,'#1e293b',0.28,1.19,-0.02);
    }else if(id==='child_girl'||id==='child_boy'){
      const isG=id==='child_girl';
      addCyl(isG?0.1:0.12,isG?0.19:0.13,0.44,mainC,0,0.32,0,12);
      addSph(0.14,'#fed7aa',0,0.68,0);addSph(0.145,isG?'#5c3415':'#1f2937',0,0.72,-0.03);
      if(isG)addSph(0.06,'#ec4899',0.12,0.78,-0.06);
      else addCyl(0.15,0.15,0.06,'#2563eb',0,0.82,0,10);
    }else if(id==='twins'){
      /* İKİ KÜÇÜK ÇOCUK (İKİZ MİNYATÜR) */
      addCyl(0.1,0.19,0.44,'#ec4899',-0.26,0.32,0,12);addSph(0.135,'#fed7aa',-0.26,0.67,0);addSph(0.14,'#5c3415',-0.26,0.71,-0.03);
      addCyl(0.12,0.13,0.44,'#2563eb',0.26,0.32,0,12);addSph(0.135,'#fed7aa',0.26,0.67,0);addSph(0.14,'#1e293b',0.26,0.71,-0.03);
    }else if(id==='mini_cat_w'||id==='mini_cat_o'){
      const cc=colorHex||(id==='mini_cat_w'?'#ffffff':'#d97706');
      addSph(0.18,cc,0,0.18,0);addSph(0.13,cc,0,0.35,0.12);
      addBox(0.05,0.1,0.04,'#fbcfe8',-0.08,0.46,0.12);addBox(0.05,0.1,0.04,'#fbcfe8',0.08,0.46,0.12);
      addCyl(0.03,0.03,0.28,cc,0,0.24,-0.22,8).rotation.x=-0.8;
    }else if(id==='mini_dog'){
      addBox(0.32,0.26,0.52,mainC,0,0.24,0);addSph(0.17,mainC,0,0.44,0.26);
      addBox(0.06,0.14,0.08,'#b45309',-0.13,0.42,0.26);addBox(0.06,0.14,0.08,'#b45309',0.13,0.42,0.26);
      addCyl(0.035,0.035,0.24,mainC,0,0.3,-0.3,8).rotation.x=-0.7;
    }else if(id==='cattree'){
      addBox(0.95,0.1,0.95,mainC,0,0.05,0);addCyl(0.09,0.09,1.2,'#c2925f',-0.2,0.65,-0.2,10);
      addBox(0.56,0.48,0.56,'#bc8a5f',0.2,0.34,0.2);addCyl(0.38,0.38,0.08,'#fef3c7',-0.2,1.28,-0.2,14);
      addSph(0.16,'#ffffff',-0.2,1.46,-0.2);addSph(0.12,'#ffffff',-0.2,1.65,-0.12);
    }else if(id==='doghouse'){
      addBox(1.25,0.88,1.15,mainC,0,0.44,-0.1);
      const rf=new T.Mesh(new T.ConeGeometry(0.98,0.62,4),mat('#7c2d12',0.7));rf.position.set(0,1.18,-0.1);rf.rotation.y=Math.PI/4;rf.castShadow=true;g.add(rf);
      addBox(0.48,0.56,0.06,'#111827',0,0.32,0.46);
    }else if(id==='petbowls'){
      addBox(0.75,0.08,0.38,'#d4a373',0,0.04,0);
      addCyl(0.14,0.12,0.12,mainC,-0.18,0.12,0,12);addCyl(0.14,0.12,0.12,'#38bdf8',0.18,0.12,0,12);
    }else if(id==='pool'){
      addBox(4.2,0.38,2.8,'#cbd5e1',0,0.19,0,0.4);
      const pw=addBox(3.8,0.34,2.4,'#0ea5e9',0,0.23,0,0.08,0.2,0.82);animWaters.push(pw);
      const ring=new T.Mesh(new T.TorusGeometry(0.34,0.11,10,18),mat('#f472b6',0.3));
      ring.rotation.x=Math.PI/2;ring.position.set(0.6,0.42,0.15);g.add(ring);
    }else if(id==='gazebo'){
      addBox(3.2,0.12,2.6,'#a16207',0,0.06,0);
      [[-1.45,-1.15],[1.45,-1.15],[-1.45,1.15],[1.45,1.15]].forEach(([px,pz])=>addBox(0.14,2.3,0.14,mainC,px,1.18,pz));
      for(let s=-1.35;s<=1.35;s+=0.45)addBox(0.1,0.1,2.65,mainC,s,2.34,0);
      addGlowLight('#fde047',0,2.1,0,8,1.2);
    }else if(id==='firepit'){
      addCyl(0.85,0.95,0.42,mainC,0,0.21,0,14);
      const fp=new T.Mesh(new T.ConeGeometry(0.35,0.65,8),new T.MeshBasicMaterial({color:'#f97316'}));
      fp.position.set(0,0.6,0);g.add(fp);animFlames.push(fp);
      [-1.55,1.55].forEach(bx=>addBox(0.42,0.38,1.5,'#78350f',bx,0.22,0));
      addGlowLight('#fb923c',0,0.8,0,9,1.5);
    }else if(id==='fountain'){
      addCyl(1.25,1.35,0.35,mainC,0,0.175,0,18);
      const fw=addCyl(1.08,1.08,0.18,'#38bdf8',0,0.28,0,16);animWaters.push(fw);
      addCyl(0.22,0.28,1.0,mainC,0,0.62,0,12);addCyl(0.55,0.2,0.18,mainC,0,1.12,0,14);
    }else if(id==='swing'){
      [-1.0,1.0].forEach(sx=>{addCyl(0.06,0.06,2.1,'#78350f',sx,1.02,-0.32,8).rotation.x=0.22;addCyl(0.06,0.06,2.1,'#78350f',sx,1.02,0.32,8).rotation.x=-0.22;});
      addCyl(0.06,0.06,2.25,'#78350f',0,2.0,0,8).rotation.z=Math.PI/2;
      addBox(1.45,0.12,0.62,mainC,0,0.68,0);addBox(1.45,0.48,0.1,mainC,0,0.92,-0.28);
    }else if(id==='bbq'){
      addBox(1.3,0.92,0.72,mainC,0,0.46,0,0.85);addBox(0.9,0.08,0.52,'#0f172a',0,0.95,0);
      const emb=new T.Mesh(new T.BoxGeometry(0.75,0.06,0.38),new T.MeshBasicMaterial({color:'#ef4444'}));
      emb.position.set(0,0.98,0);g.add(emb);animFlames.push(emb);addGlowLight('#f97316',0,1.2,0,5,1.0);
    }else if(id==='olive'||id==='sakura'){
      addCyl(0.14,0.2,1.45,'#78350f',0,0.72,0,10);
      const c1=id==='sakura'?'#f472b6':'#14532d',c2=id==='sakura'?'#fbcfe8':'#22c55e';
      addSph(0.78,c1,0,1.8,0);addSph(0.58,c2,-0.48,1.58,0.25);addSph(0.54,c2,0.48,1.62,-0.2);addSph(0.5,c1,0.1,2.25,0.1);
    }else if(id==='palm'){
      addCyl(0.12,0.22,2.5,'#78350f',0,1.25,0,10);
      for(let a=0;a<6;a++){const lf=addBox(0.28,0.06,1.35,'#059669',Math.cos(a)*0.55,2.45,Math.sin(a)*0.55);lf.rotation.y=-a;lf.rotation.x=0.35;}
    }else if(id==='flowers'){
      addBox(1.7,0.32,0.68,'#a8a29e',0,0.16,0);addBox(1.56,0.18,0.56,'#15803d',0,0.34,0);
      [mainC,'#facc15','#ec4899','#a855f7',mainC].forEach((fc,idx)=>addSph(0.15,fc,-0.58+idx*0.29,0.48,(idx%2?0.1:-0.1)));
    }else if(id==='tele'){
      [0,2.1,4.2].forEach(a=>{const leg=addCyl(0.025,0.025,1.2,'#78350f',Math.cos(a)*0.22,0.58,Math.sin(a)*0.22,6);leg.rotation.z=Math.cos(a)*0.25;leg.rotation.x=-Math.sin(a)*0.25;});
      addCyl(0.09,0.06,1.15,'#2563eb',0,1.28,0,12).rotation.z=-0.85;
    }else if(id==='wall_seg'){
      /* YAPBOZ DÜZ DUVAR (Tam 2.0m — Simetrik Birleşir!) */
      addBox(2.0,2.65,0.2,mainC,0,1.325,0,0.85);addBox(2.0,0.14,0.24,'#5c3415',0,0.07,0);
    }else if(id==='wall_corner'){
      /* YAPBOZ KÖŞE DUVAR (L-Parça — Tam Köşe Birleşimi!) */
      addBox(2.0,2.65,0.2,mainC,0,1.325,-0.9,0.85);addBox(0.2,2.65,2.0,mainC,-0.9,1.325,0,0.85);
      addBox(2.0,0.14,0.24,'#5c3415',0,0.07,-0.9);addBox(0.24,0.14,2.0,'#5c3415',-0.9,0.07,0);
    }else if(id==='glass_wall'||id==='win_pano'||id==='win_balcony'){
      /* GERÇEK ŞEFFAF 3D CAM & PENCERE (DIŞARIDAN İÇİ NET GÖRÜNÜR!) */
      const gw=id==='win_pano'?3.0:2.2,gh=2.65;
      addBox(gw,0.14,0.2,mainC,0,gh-0.07,0,0.3,0.4);
      addBox(gw,id==='win_pano'?0.65:0.12,0.2,mainC,0,id==='win_pano'?0.325:0.06,0,0.4,0.3);
      addBox(0.14,gh,0.2,mainC,-gw/2+0.07,gh/2,0,0.3,0.4);addBox(0.14,gh,0.2,mainC,gw/2-0.07,gh/2,0,0.3,0.4);
      if(id==='win_balcony')addBox(0.08,gh-0.2,0.16,mainC,0,gh/2,0,0.3,0.4);
      const glassH=id==='win_pano'?gh-0.78:gh-0.26,glassY=id==='win_pano'?0.65+glassH/2:0.12+glassH/2;
      const gl=new T.Mesh(new T.BoxGeometry(gw-0.28,glassH,0.05),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.26,roughness:0.05,metalness:0.15,depthWrite:false}));
      gl.position.set(0,glassY,0);g.add(gl);
    }else if(id==='door'){
      addBox(1.2,2.25,0.2,'#5c3415',0,1.125,0);addBox(1.0,2.12,0.22,mainC,0,1.08,0);addSph(0.055,'#eab308',0.36,1.04,0.12);
    }else if(id==='stairs'){
      /* MERDİVEN BOŞLUKLU + CAM KORKULUKLU + LED IŞIKLI MODERN MERDİVEN */
      addBox(1.8,0.06,2.8,'#0f172a',0,0.03,0); /* Merdiven Boşluğu Gölge Tabanı */
      for(let s=0;s<9;s++){
        addBox(1.5,0.12,0.3,mainC,0,0.16+s*0.3,-1.2+s*0.3);
        const led=new T.Mesh(new T.BoxGeometry(1.44,0.03,0.04),new T.MeshBasicMaterial({color:'#fde047'}));
        led.position.set(0,0.1+s*0.3,-1.05+s*0.3);g.add(led);animStairLeds.push(led);
      }
      /* Cam Korkuluklar */
      addBox(0.05,1.15,2.75,'#bae6fd',-0.8,1.5,0,0.05,0.2,0.34);
      addBox(0.05,1.15,2.75,'#bae6fd',0.8,1.5,0,0.05,0.2,0.34);
      addBox(0.08,0.08,2.8,'#eab308',-0.8,2.1,0,0.2,0.7);addBox(0.08,0.08,2.8,'#eab308',0.8,2.1,0,0.2,0.7);
    }else if(id==='spiral_stairs'){
      /* DÖNER SPİRAL MERDİVEN + MERDİVEN BOŞLUĞU */
      addCyl(1.15,1.15,0.06,'#0f172a',0,0.03,0,18);
      addCyl(0.11,0.11,2.85,mainC,0,1.42,0,12);
      for(let s=0;s<11;s++){
        const ang=s*0.52;
        const st=addBox(0.95,0.08,0.36,'#d4a373',Math.cos(ang)*0.52,0.22+s*0.24,Math.sin(ang)*0.52);
        st.rotation.y=-ang;
        const led=new T.Mesh(new T.SphereGeometry(0.045,8,8),new T.MeshBasicMaterial({color:'#fde047'}));
        led.position.set(Math.cos(ang)*0.95,0.32+s*0.24,Math.sin(ang)*0.95);g.add(led);animStairLeds.push(led);
      }
      addGlowLight('#fde047',0,1.6,0,5,0.8);
    }else if(id==='toilet'){
      /* GERÇEKÇİ 3D KLOZET / TUVALET + REZERVUAR + TUVALET KAĞITLIĞI + PASPAS */
      addBox(0.95,0.03,1.15,'#bae6fd',0,0.015,0.15,0.95).castShadow=false;
      addCyl(0.22,0.18,0.36,mainC,0,0.2,0.08,14);
      addCyl(0.28,0.22,0.16,mainC,0,0.42,0.12,16);
      addCyl(0.25,0.25,0.04,'#f8fafc',0,0.52,0.12,16);
      addBox(0.48,0.68,0.24,mainC,0,0.62,-0.24,0.2);
      addBox(0.52,0.06,0.28,mainC,0,0.98,-0.24,0.2);
      addCyl(0.05,0.05,0.04,'#cbd5e1',0,1.02,-0.24,10);
      addBox(0.05,0.16,0.05,'#94a3b8',0.42,0.58,-0.1);
      addCyl(0.075,0.075,0.14,'#ffffff',0.42,0.58,-0.02,12).rotation.z=Math.PI/2;
    }else if(id==='bidet_cab'){
      addBox(1.0,1.65,0.45,mainC,0,0.825,0);
      [0.45,0.9,1.35].forEach((hy,hi)=>addBox(0.75,0.14,0.34,hi%2?'#f8fafc':'#ec4899',0,hy,0.05));
    }else if(id==='tile_zone'||id==='marble_zone'){
      /* AYRI BANYO FAYANSI / MUTFAK MERMER BÖLGESİ (4×4m veya 5×4m) */
      const zw=id==='marble_zone'?5.0:4.0,zd=4.0;
      const base=addBox(zw,0.035,zd,mainC,0,0.018,0,0.25,0.08);base.castShadow=false;
      const lines=id==='marble_zone'?5:4;
      for(let i=1;i<lines;i++){
        const l1=addBox(0.03,0.04,zd,'#94a3b8',-zw/2+i*(zw/lines),0.02,0);l1.castShadow=false;
      }
      for(let j=1;j<4;j++){
        const l2=addBox(zw,0.04,0.03,'#94a3b8',0,0.02,-zd/2+j*(zd/4));l2.castShadow=false;
      }
    }else if(id==='oven_set'){
      addBox(1.0,2.05,0.75,mainC,0,1.025,0,0.3,0.25);
      addBox(0.84,0.62,0.05,'#0f172a',0,0.75,0.38,0.1,0.5);addBox(0.68,0.04,0.06,'#e2e8f0',0,1.02,0.42);
      addBox(0.84,0.44,0.05,'#111827',0,1.42,0.38,0.1,0.5);addBox(0.18,0.12,0.06,'#38bdf8',0.26,1.42,0.39);
    }else if(id==='dishwasher'){
      addBox(0.85,0.88,0.75,mainC,0,0.44,0,0.25,0.35);addBox(0.88,0.06,0.78,'#f8fafc',0,0.9,0);
      addBox(0.62,0.05,0.05,'#334155',0,0.78,0.39);addBox(0.16,0.04,0.06,'#22c55e',0.24,0.83,0.39);
    }else if(id==='kitchenware'){
      /* MUTFAK GEREÇLERİ TEZGÂHI: Tencere, Tava, Mikser, Tost Makinesi, Bıçak Bloğu */
      addBox(1.8,0.88,0.72,'#f8fafc',0,0.44,0);addBox(1.86,0.07,0.76,'#d4a373',0,0.9,0);
      addCyl(0.18,0.18,0.2,mainC,-0.58,1.04,0,14);addCyl(0.19,0.19,0.04,'#94a3b8',-0.58,1.15,0,14); /* Tencere */
      addCyl(0.17,0.15,0.06,'#1f2937',-0.14,0.97,0.06,14);addBox(0.05,0.04,0.26,'#111827',-0.14,0.98,0.28); /* Tava */
      addBox(0.28,0.32,0.22,mainC,0.28,1.1,-0.04);addCyl(0.11,0.09,0.14,'#cbd5e1',0.28,1.01,0.12,12); /* Mikser */
      addBox(0.28,0.14,0.24,'#475569',0.66,1.01,0.06); /* Tost Makinesi */
      addBox(0.16,0.24,0.16,'#78350f',0.68,1.06,-0.22); /* Bıçak Bloğu */
    }else if(id==='pantry'){
      addBox(1.4,2.1,0.52,mainC,0,1.05,0);
      addBox(1.26,1.25,0.04,'#bae6fd',0,1.35,0.27,0.08,0.2,0.35);
      for(let r=0;r<3;r++)for(let k=0;k<4;k++)addCyl(0.07,0.07,0.16,k%2?'#eab308':'#ef4444',-0.42+k*0.28,0.92+r*0.36,0.05,8);
    }else if(id==='win_std'){
      /* KLASİK ÇİFT KANAT PENCERE (2.0m) */
      addBox(2.0,0.12,0.22,mainC,0,2.28,0,0.4,0.2);addBox(2.0,0.14,0.26,mainC,0,0.78,0,0.4,0.2);
      addBox(0.12,1.62,0.22,mainC,-0.94,1.53,0,0.4,0.2);addBox(0.12,1.62,0.22,mainC,0.94,1.53,0,0.4,0.2);
      addBox(0.08,1.5,0.16,mainC,0,1.53,0,0.4,0.2);addBox(1.88,0.06,0.14,mainC,0,1.53,0,0.4,0.2);
      const gl=new T.Mesh(new T.BoxGeometry(1.78,1.42,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.25,roughness:0.05,metalness:0.15,depthWrite:false}));
      gl.position.set(0,1.53,0);g.add(gl);
    }else if(id==='win_arch'){
      /* KEMERLİ ESTETİK PENCERE (2.0m — 2.68m duvara tam oturur) */
      addBox(2.0,0.14,0.26,mainC,0,0.68,0,0.4,0.2);
      addBox(0.14,1.0,0.22,mainC,-0.93,1.18,0,0.4,0.2);addBox(0.14,1.0,0.22,mainC,0.93,1.18,0,0.4,0.2);
      const arch=new T.Mesh(new T.TorusGeometry(0.88,0.08,8,16,Math.PI),mat(mainC,0.4,0.2));
      arch.position.set(0,1.68,0);g.add(arch);
      const gl=new T.Mesh(new T.BoxGeometry(1.72,1.0,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.24,roughness:0.05,depthWrite:false}));
      gl.position.set(0,1.18,0);g.add(gl);
      const glTop=new T.Mesh(new T.CircleGeometry(0.84,16,0,Math.PI),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.24,side:T.DoubleSide,depthWrite:false}));
      glTop.position.set(0,1.68,0);g.add(glTop);
    }else if(id==='win_bay'){
      /* CUMBALI / ÇIKMALI PENCERE (3.0m) — Dışa doğru gerçek cumba çıkıntısı + iç sedir (Geniş perdeyle sıfır çakışma!) */
      addBox(3.0,0.58,0.72,mainC,0,0.29,-0.24,0.6);addBox(3.08,0.12,0.78,mainC,0,2.54,-0.24,0.5);
      [-1.44,-0.72,0.72,1.44].forEach(bx=>addBox(0.1,1.92,0.14,mainC,bx,1.54,-0.54,0.4));
      addBox(3.0,0.1,0.14,mainC,0,0.62,-0.54,0.4);
      const glMat=new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.24,roughness:0.05,depthWrite:false});
      const gl=new T.Mesh(new T.BoxGeometry(2.82,1.88,0.04),glMat);gl.position.set(0,1.56,-0.54);g.add(gl);
      const glL=new T.Mesh(new T.BoxGeometry(0.04,1.88,0.52),glMat);glL.position.set(-1.44,1.56,-0.28);g.add(glL);
      const glR=new T.Mesh(new T.BoxGeometry(0.04,1.88,0.52),glMat);glR.position.set(1.44,1.56,-0.28);g.add(glR);
      addBox(2.6,0.12,0.56,'#d8cbb8',0,0.64,-0.22,0.85);
    }else if(id==='win_floor'){
      /* YERDEN TAVANA BOY CAM (2.4m) */
      addBox(2.4,0.1,0.18,mainC,0,2.6,0,0.3,0.4);addBox(2.4,0.1,0.18,mainC,0,0.05,0,0.3,0.4);
      [-1.15,0,1.15].forEach(bx=>addBox(0.1,2.65,0.18,mainC,bx,1.325,0,0.3,0.4));
      const gl=new T.Mesh(new T.BoxGeometry(2.2,2.48,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.22,roughness:0.05,depthWrite:false}));
      gl.position.set(0,1.325,0);g.add(gl);
    }else if(id==='win_french'){
      /* FRANSIZ KARELİ BALKON CAMI (2.2m) — Klasik & Bağlamalı Perdeyle Tam Uyumlu! */
      addBox(2.2,0.12,0.20,mainC,0,2.62,0,0.4,0.2);addBox(2.2,0.14,0.22,mainC,0,0.07,0,0.4,0.2);
      [-1.04,0,1.04].forEach(bx=>addBox(0.12,2.65,0.20,mainC,bx,1.325,0,0.4,0.2));
      [-0.52,0.52].forEach(bx=>addBox(0.045,2.46,0.12,mainC,bx,1.34,0,0.4,0.2));
      [0.68,1.32,1.96].forEach(by=>addBox(2.08,0.045,0.12,mainC,0,by,0,0.4,0.2));
      addBox(0.035,0.18,0.08,'#d4a359',-0.11,1.08,0.10,0.2,0.7);addBox(0.035,0.18,0.08,'#d4a359',0.11,1.08,0.10,0.2,0.7);
      const gl=new T.Mesh(new T.BoxGeometry(2.0,2.46,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.23,roughness:0.05,depthWrite:false}));
      gl.position.set(0,1.34,0);g.add(gl);
    }else if(id==='win_loft'){
      /* LOFT SİYAH KARELİ PENCERE (2.2m) — Zebra Stor & Ahşap Jaluzi ile Birebir Ölçülü! */
      addBox(2.2,0.10,0.20,mainC,0,2.42,0,0.3,0.45);addBox(2.24,0.12,0.26,mainC,0,0.82,0,0.3,0.45);
      [-1.05,-0.35,0.35,1.05].forEach(bx=>addBox(0.07,1.66,0.18,mainC,bx,1.62,0,0.3,0.45));
      [1.34,1.88].forEach(by=>addBox(2.12,0.05,0.14,mainC,0,by,0,0.3,0.45));
      const gl=new T.Mesh(new T.BoxGeometry(2.04,1.54,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.24,roughness:0.05,depthWrite:false}));
      gl.position.set(0,1.62,0);g.add(gl);
    }else if(id==='win_wide3'){
      /* GENİŞ 3 KANAT SALON PENCERESİ (3.2m) — Geniş Panoramik Kornişli Perdeyle (3.4m) Tam Uyumlu! */
      addBox(3.2,0.12,0.22,mainC,0,2.42,0,0.45,0.2);addBox(3.26,0.14,0.28,mainC,0,0.79,0,0.45,0.2);
      [-1.54,-0.52,0.52,1.54].forEach(bx=>addBox(0.10,1.68,0.20,mainC,bx,1.60,0,0.45,0.2));
      addBox(3.08,0.05,0.14,mainC,0,1.98,0,0.45,0.2);
      const gl=new T.Mesh(new T.BoxGeometry(3.0,1.56,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.24,roughness:0.05,depthWrite:false}));
      gl.position.set(0,1.60,0);g.add(gl);
    }else if(id==='win_slide3'){
      /* GENİŞ 3'LÜ SÜRGÜLÜ TERAS CAMI (3.2m) — Geniş Panoramik Perdeyle Tam Boy Uyumlu! */
      addBox(3.2,0.10,0.22,mainC,0,2.62,0,0.3,0.45);addBox(3.2,0.08,0.24,'#64748b',0,0.04,0,0.3,0.5);
      [-1.55,-0.52,0.52,1.55].forEach(bx=>addBox(0.09,2.64,0.18,mainC,bx,1.32,0,0.3,0.45));
      addBox(0.03,0.34,0.07,'#e2e8f0',-0.44,1.15,0.09,0.2,0.7);addBox(0.03,0.34,0.07,'#e2e8f0',0.44,1.15,0.09,0.2,0.7);
      const gl=new T.Mesh(new T.BoxGeometry(3.04,2.50,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.22,roughness:0.05,depthWrite:false}));
      gl.position.set(0,1.32,0);g.add(gl);
    }else if(id==='win_shutter'){
      /* PANJURLU & ÇİÇEKLİ EGE PENCERESİ (2.2m) — Dışta açık panjurlar + saksı, içte jaluzi/perdeye tam uyumlu! */
      addBox(2.2,0.12,0.22,'#faf8f5',0,2.40,0,0.5);addBox(2.24,0.14,0.26,'#faf8f5',0,0.82,0,0.5);
      [-1.04,0,1.04].forEach(bx=>addBox(0.10,1.62,0.20,'#faf8f5',bx,1.61,0,0.5));
      addBox(2.08,0.05,0.14,'#faf8f5',0,1.61,0,0.5);
      const gl=new T.Mesh(new T.BoxGeometry(2.0,1.50,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.25,roughness:0.05,depthWrite:false}));
      gl.position.set(0,1.61,0);g.add(gl);
      /* Dış cephede açık ahşap panjurlar */
      [-1.36,1.36].forEach(sx=>{
        addBox(0.46,1.60,0.07,mainC,sx,1.61,-0.14,0.65);
        for(let sy=0.98;sy<=2.22;sy+=0.22)addBox(0.38,0.04,0.09,'#334155',sx,sy,-0.15,0.7);
      });
      /* Dış cephe pencere altı çiçeklik */
      addBox(1.85,0.20,0.24,'#c97a63',0,0.68,-0.22,0.8);
      [-0.65,-0.22,0.22,0.65].forEach((fx,fi)=>addSph(0.11,fi%2?'#d8a7a7':'#588157',fx,0.82,-0.22));
    }else if(id==='win_round'){
      /* YUVARLAK MİMARİ PENCERE (1.8m) — Kare çerçeve içinde şık dairesel pencere (duvarda boşluk bırakmaz) */
      const fMat=mat(mainC,0.5,0.25);
      addBox(1.8,0.22,0.22,mainC,0,2.36,0,0.5,0.2);addBox(1.8,0.22,0.22,mainC,0,0.86,0,0.5,0.2);
      addBox(0.24,1.68,0.22,mainC,-0.78,1.61,0,0.5,0.2);addBox(0.24,1.68,0.22,mainC,0.78,1.61,0,0.5,0.2);
      const ring=new T.Mesh(new T.TorusGeometry(0.66,0.09,10,24),fMat);ring.position.set(0,1.61,0);g.add(ring);
      addBox(1.26,0.05,0.12,mainC,0,1.61,0,0.4,0.25);addBox(0.05,1.26,0.12,mainC,0,1.61,0,0.4,0.25);
      const gl=new T.Mesh(new T.CircleGeometry(0.64,24),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.25,side:T.DoubleSide,depthWrite:false}));
      gl.position.set(0,1.61,0);g.add(gl);
    }else if(id==='balcony_deck'||id==='balcony_l'){
      /* GERÇEK 3D BALKON TABANI & CAM/AHŞAP KORKULUK */
      const bw=4.0,bd=id==='balcony_l'?3.0:2.0;
      addBox(bw,0.22,bd,mainC,0,-0.08,0,0.75);
      const gMat=new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.32,roughness:0.06,depthWrite:false});
      const frontG=new T.Mesh(new T.BoxGeometry(bw-0.1,0.98,0.05),gMat);frontG.position.set(0,0.52,bd/2-0.06);g.add(frontG);
      const leftG=new T.Mesh(new T.BoxGeometry(0.05,0.98,bd-0.1),gMat);leftG.position.set(-bw/2+0.06,0.52,0);g.add(leftG);
      const rightG=new T.Mesh(new T.BoxGeometry(0.05,0.98,bd-0.1),gMat);rightG.position.set(bw/2-0.06,0.52,0);g.add(rightG);
      const rCol=id==='balcony_l'?'#4a3728':'#334155';
      addBox(bw,0.07,0.09,rCol,0,1.02,bd/2-0.06,0.3,0.5);
      addBox(0.09,0.07,bd,rCol,-bw/2+0.06,1.02,0,0.3,0.5);
      addBox(0.09,0.07,bd,rCol,bw/2-0.06,1.02,0,0.3,0.5);
      [[-bw/2+0.06,bd/2-0.06],[bw/2-0.06,bd/2-0.06],[-bw/2+0.06,-bd/2+0.06],[bw/2-0.06,-bd/2+0.06]].forEach(([px,pz])=>addBox(0.08,1.02,0.08,rCol,px,0.52,pz,0.3,0.5));
    }else if(id==='terrace_pergola'){
      addBox(4.0,0.12,3.0,'#b08968',0,0.04,0,0.8);
      [[-1.85,-1.35],[1.85,-1.35],[-1.85,1.35],[1.85,1.35]].forEach(([px,pz])=>addBox(0.14,2.45,0.14,mainC,px,1.25,pz));
      for(let s=-1.75;s<=1.75;s+=0.5)addBox(0.08,0.1,3.05,mainC,s,2.48,0);
      [-1.2,0,1.2].forEach(lx=>{const bl=new T.Mesh(new T.SphereGeometry(0.07,8,8),new T.MeshBasicMaterial({color:'#fde047'}));bl.position.set(lx,2.34,0);g.add(bl);});
      addGlowLight('#fde047',0,2.2,0,9,1.25);
    }else if(id==='terrace_lounger'){
      addBox(0.85,0.16,1.95,mainC,0,0.26,0,0.8);
      const bk=addBox(0.85,0.14,0.68,mainC,0,0.48,-0.78,0.8);bk.rotation.x=0.52;
      addCyl(0.035,0.035,2.15,'#6b5b4d',0.75,1.08,-0.2,8);
      const umb=new T.Mesh(new T.ConeGeometry(1.15,0.38,8),mat('#f2ece1',0.8));umb.position.set(0.75,2.12,-0.2);g.add(umb);
    }else if(id==='terrace_bistro'){
      addCyl(0.45,0.45,0.06,mainC,0,0.74,0,16);addCyl(0.04,0.04,0.72,'#18181b',0,0.36,0,8);addCyl(0.24,0.24,0.04,'#18181b',0,0.02,0,12);
      [-0.78,0.78].forEach(cx=>{addBox(0.44,0.06,0.44,mainC,cx,0.44,0);addBox(0.06,0.46,0.44,mainC,cx+(cx<0?-0.2:0.2),0.68,0);addCyl(0.03,0.03,0.42,'#18181b',cx,0.21,0,8);});
      addCyl(0.06,0.05,0.09,'#faf8f5',-0.14,0.81,0.05,10);addCyl(0.06,0.05,0.09,'#faf8f5',0.14,0.81,-0.05,10);
    }else if(id==='railing_glass'){
      addBox(2.0,0.08,0.09,mainC,0,1.02,0,0.3,0.5);addBox(0.08,1.02,0.08,mainC,-0.96,0.51,0,0.3,0.5);addBox(0.08,1.02,0.08,mainC,0.96,0.51,0,0.3,0.5);
      const gl=new T.Mesh(new T.BoxGeometry(1.86,0.94,0.04),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.32,roughness:0.06,depthWrite:false}));
      gl.position.set(0,0.5,0);g.add(gl);
    }else if(id==='railing_wood'){
      addBox(2.0,0.08,0.1,mainC,0,0.98,0,0.7);addBox(2.0,0.06,0.08,mainC,0,0.14,0,0.7);
      for(let rx=-0.92;rx<=0.93;rx+=0.23)addBox(0.06,0.92,0.06,mainC,rx,0.52,0,0.7);
    }else if(id==='console_tbl'){
      addBox(1.5,0.08,0.42,mainC,0,0.82,0,0.5);
      [[-0.65,-0.14],[0.65,-0.14],[-0.65,0.14],[0.65,0.14]].forEach(([lx,lz])=>addCyl(0.03,0.025,0.8,'#d4a359',lx,0.4,lz,8));
      addCyl(0.11,0.08,0.32,'#e6ddd0',-0.35,1.02,0,12);addSph(0.16,'#588157',-0.35,1.24,0);
      addBox(0.45,0.6,0.04,'#d4a359',0.25,1.35,-0.14,0.2,0.6);
    }else if(id==='curtain'){
      /* KLASİK PİLELİ FON & TÜL PERDE (2.5m) — Gerçekçi kıvrımlı kumaş pileleri, pirinç başlık & halkalar */
      addCyl(0.022,0.022,2.72,'#18181b',0,2.54,0.22,10).rotation.z=Math.PI/2;
      addSph(0.055,'#d4a359',-1.38,2.54,0.22);addSph(0.055,'#d4a359',1.38,2.54,0.22);
      addBox(0.045,0.05,0.18,'#18181b',-1.22,2.54,0.13);addBox(0.045,0.05,0.18,'#18181b',1.22,2.54,0.13);
      const addPleats=(startX,dir)=>{
        for(let i=0;i<5;i++){
          const px=startX+dir*i*0.115,pz=0.21+(i%2?0.045:-0.015);
          const pl=addCyl(0.058,0.072,2.46,mainC,px,1.27,pz,8);
          pl.material.roughness=0.92;
          addCyl(0.032,0.032,0.022,'#d4a359',px,2.53,0.22,8).rotation.z=Math.PI/2;
        }
      };
      addPleats(-1.24,1);addPleats(1.24,-1);
      const shMat=new T.MeshStandardMaterial({color:'#faf8f5',transparent:true,opacity:0.30,roughness:0.95,depthWrite:false});
      const sheer=new T.Mesh(new T.BoxGeometry(1.52,2.44,0.025),shMat);
      sheer.position.set(0,1.27,0.16);sheer.renderOrder=2;g.add(sheer);
      for(let sx=-0.65;sx<=0.66;sx+=0.16){
        const rib=new T.Mesh(new T.CylinderGeometry(0.022,0.026,2.42,6),shMat);
        rib.position.set(sx,1.27,0.17);rib.renderOrder=2;g.add(rib);
      }
    }else if(id==='curtain_wide'){
      /* GENİŞ PANORAMİK KORNİŞLİ PERDE (3.4m) — Kartonpiyer korniş kutusu + 6'lı lüks pileler */
      addBox(3.56,0.14,0.22,'#f2ece1',0,2.58,0.20,0.85);
      addBox(3.60,0.03,0.24,'#d8cbb8',0,2.51,0.20,0.75);
      const addWidePleats=(startX,dir)=>{
        for(let i=0;i<6;i++){
          const px=startX+dir*i*0.11,pz=0.21+(i%2?0.05:-0.015);
          const pl=addCyl(0.06,0.075,2.48,mainC,px,1.27,pz,8);
          pl.material.roughness=0.92;
        }
      };
      addWidePleats(-1.66,1);addWidePleats(1.66,-1);
      const shMat=new T.MeshStandardMaterial({color:'#faf8f5',transparent:true,opacity:0.28,roughness:0.95,depthWrite:false});
      const sheer=new T.Mesh(new T.BoxGeometry(2.26,2.44,0.025),shMat);
      sheer.position.set(0,1.27,0.16);sheer.renderOrder=2;g.add(sheer);
      for(let sx=-1.0;sx<=1.01;sx+=0.2){
        const rib=new T.Mesh(new T.CylinderGeometry(0.022,0.026,2.42,6),shMat);
        rib.position.set(sx,1.27,0.17);rib.renderOrder=2;g.add(rib);
      }
    }else if(id==='curtain_tieback'){
      /* BAĞLAMALI ROMANTİK FON PERDE (2.5m) — Belden altın kuşakla toplanmış zarif drapeler */
      addCyl(0.022,0.022,2.72,'#d4a359',0,2.54,0.22,10).rotation.z=Math.PI/2;
      addSph(0.055,'#d4a359',-1.38,2.54,0.22);addSph(0.055,'#d4a359',1.38,2.54,0.22);
      addBox(0.045,0.05,0.18,'#d4a359',-1.22,2.54,0.13);addBox(0.045,0.05,0.18,'#d4a359',1.22,2.54,0.13);
      [-1,1].forEach(side=>{
        for(let i=0;i<3;i++){
          const off=(i-1)*0.075,pz=0.21+(i===1?0.04:0);
          const topP=addCyl(0.068,0.048,1.42,mainC,side*(0.96+off*0.5),1.82,pz,8);
          topP.rotation.z=side*0.14;topP.material.roughness=0.92;
          const botP=addCyl(0.048,0.088,1.12,mainC,side*(1.08+off*0.6),0.58,pz,8);
          botP.rotation.z=-side*0.05;botP.material.roughness=0.92;
        }
        /* Altın bağlama kuşağı ve püskülü */
        addCyl(0.115,0.115,0.08,'#d4a359',side*1.12,1.12,0.23,12);
        addSph(0.045,'#e0b973',side*1.02,1.06,0.27);
      });
      const shMat=new T.MeshStandardMaterial({color:'#faf8f5',transparent:true,opacity:0.28,roughness:0.95,depthWrite:false});
      const sheer=new T.Mesh(new T.BoxGeometry(1.75,2.44,0.025),shMat);
      sheer.position.set(0,1.27,0.15);sheer.renderOrder=2;g.add(sheer);
    }else if(id==='curtain_zebra'){
      /* MODERN ZEBRA / STOR PERDE (2.2m) — Alüminyum kaset + şeffaf/opak yatay şeritler + zincir */
      addBox(2.26,0.12,0.12,'#cbd5e1',0,2.48,0.18,0.3,0.55);
      addBox(2.24,0.05,0.06,'#94a3b8',0,0.82,0.18,0.3,0.5);
      const meshMat=new T.MeshStandardMaterial({color:'#faf8f5',transparent:true,opacity:0.24,roughness:0.9,depthWrite:false});
      for(let i=0;i<9;i++){
        const sy=2.34-i*0.18;
        addBox(2.20,0.10,0.025,mainC,0,sy,0.18,0.88);
        if(i<8){
          const sh=new T.Mesh(new T.BoxGeometry(2.20,0.08,0.015),meshMat);
          sh.position.set(0,sy-0.09,0.18);sh.renderOrder=2;g.add(sh);
        }
      }
      /* Yan çekme zinciri */
      addCyl(0.008,0.008,1.35,'#94a3b8',1.10,1.76,0.20,6);
      addCyl(0.02,0.015,0.08,'#cbd5e1',1.10,1.08,0.20,8);
    }else if(id==='curtain_venetian'){
      /* AHŞAP JALUZİ PERDE (2.2m) — Açılı gerçek ahşap lameller, dikey şeritler ve çevirme çubuğu */
      addBox(2.26,0.10,0.11,mainC,0,2.46,0.18,0.65);
      addBox(2.24,0.05,0.08,mainC,0,0.80,0.18,0.65);
      for(let i=0;i<14;i++){
        const slat=addBox(2.20,0.018,0.065,mainC,0,2.34-i*0.11,0.18,0.62);
        slat.rotation.x=0.42;
      }
      [-0.68,0.68].forEach(tx=>addBox(0.032,1.62,0.072,'#334155',tx,1.62,0.18,0.85));
      addCyl(0.01,0.01,1.1,'#e6ddd0',-1.06,1.88,0.22,6);
    }else if(id==='chandelier'){
      addCyl(0.025,0.025,0.55,mainC,0,2.35,0,8);
      const ring=new T.Mesh(new T.TorusGeometry(0.45,0.04,8,20),mat(mainC,0.2,0.75));ring.rotation.x=Math.PI/2;ring.position.y=2.05;g.add(ring);
      for(let a=0;a<6;a++){const bx=Math.cos(a*1.05)*0.45,bz=Math.sin(a*1.05)*0.45;const bl=new T.Mesh(new T.SphereGeometry(0.065,8,8),new T.MeshBasicMaterial({color:'#fef08a'}));bl.position.set(bx,2.14,bz);g.add(bl);}
      addGlowLight('#fef08a',0,2.0,0,10,1.4);
    }else if(id==='plant_monstera'){
      addCyl(0.24,0.18,0.42,'#c97a63',0,0.21,0,14);addCyl(0.21,0.21,0.05,'#4a3728',0,0.42,0,12);
      for(let a=0;a<7;a++){const lf=addBox(0.32,0.04,0.48,mainC,Math.cos(a*0.9)*0.24,0.68+(a%3)*0.16,Math.sin(a*0.9)*0.24);lf.rotation.y=-a*0.9;lf.rotation.x=0.38;}
    }else if(id==='wall_clock'){
      addCyl(0.38,0.38,0.06,mainC,0,1.75,0,20).rotation.x=Math.PI/2;
      addCyl(0.32,0.32,0.07,'#faf8f5',0,1.75,0.01,20).rotation.x=Math.PI/2;
      addBox(0.03,0.18,0.02,'#18181b',0,1.82,0.05);addBox(0.14,0.03,0.02,'#8c3b3b',0.06,1.75,0.05);
    }else if(id==='beanbag'){
      addSph(0.52,mainC,0,0.34,0);addSph(0.36,mainC,0,0.58,-0.14);
    }else if(id==='sideboard'){
      addBox(1.8,0.75,0.5,mainC,0,0.42,0,0.6);
      addBox(0.52,0.12,0.4,'#18181b',-0.35,0.86,0,0.3,0.3);addCyl(0.15,0.15,0.02,'#334155',-0.35,0.93,0,16);
      addBox(0.32,0.42,0.32,'#4a3728',0.48,1.0,0);
    }else if(id==='bar_counter'){
      addBox(2.2,1.05,0.65,mainC,0,0.525,0,0.5);addBox(2.3,0.08,0.76,'#faf8f5',0,1.08,0,0.2);
      [-0.6,0,0.6].forEach(bx=>{addCyl(0.2,0.18,0.07,'#d4a359',bx,0.72,0.58,12);addCyl(0.03,0.03,0.68,'#18181b',bx,0.36,0.58,8);});
      addGlowLight('#fde047',0,1.3,0,5,0.8);
    }else if(id==='dining6'){
      addBox(2.8,0.1,1.25,mainC,0,0.76,0,0.5);
      [[-1.2,-0.48],[1.2,-0.48],[-1.2,0.48],[1.2,0.48]].forEach(([lx,lz])=>addCyl(0.045,0.035,0.74,'#18181b',lx,0.37,lz,8));
      [-0.85,0,0.85].forEach(cx=>{[-0.82,0.82].forEach(cz=>{addBox(0.42,0.07,0.42,'#e6ddd0',cx,0.45,cz);addBox(0.42,0.44,0.06,mainC,cx,0.68,cz+(cz<0?-0.19:0.19));});});
    }else if(id==='study_desk'){
      addBox(1.6,0.08,0.75,mainC,0,0.75,0,0.5);addBox(0.42,0.72,0.7,mainC,0.56,0.36,0,0.6);addBox(0.08,0.72,0.7,'#18181b',-0.72,0.36,0);
      addBox(0.52,0.34,0.04,'#334155',-0.15,1.0,-0.18);addBox(0.46,0.03,0.28,'#cbd5e1',-0.15,0.81,0.05);
      addGlowLight('#fef08a',0.45,1.1,0,4,0.7);
    }else if(id==='dresser'){
      addBox(1.3,1.05,0.52,mainC,0,0.525,0,0.6);
      [0.24,0.54,0.84].forEach(dy=>{addBox(1.18,0.24,0.04,'#faf8f5',0,dy,0.26);addBox(0.18,0.03,0.05,'#d4a359',0,dy,0.29);});
    }else if(id==='treadmill'){
      addBox(0.85,0.14,1.95,'#18181b',0,0.08,0,0.6);addBox(0.68,0.03,1.7,'#334155',0,0.16,0);
      addBox(0.08,1.15,0.08,mainC,-0.38,0.65,-0.82);addBox(0.08,1.15,0.08,mainC,0.38,0.65,-0.82);
      addBox(0.84,0.26,0.28,mainC,0,1.22,-0.82);
    }else if(id==='jacuzzi'){
      addBox(2.2,0.72,2.2,mainC,0,0.36,0,0.2);
      const jw=addBox(1.9,0.14,1.9,'#38bdf8',0,0.68,0,0.08,0.2,0.85);animWaters.push(jw);
      addGlowLight('#38bdf8',0,0.9,0,6,1.1);
    }else if(id==='car_modern'){
      /* MODERN AİLE ARABASI (BAHÇE / ÇİT DIŞI SOKAK İÇİN!) */
      addBox(2.05,0.58,4.3,mainC,0,0.52,0,0.22,0.45);
      addBox(1.82,0.54,2.15,mainC,0,1.02,-0.15,0.22,0.45);
      addBox(1.72,0.44,1.95,'#bae6fd',0,1.02,-0.15,0.08,0.3,0.65);
      [[-1.02,-1.3],[1.02,-1.3],[-1.02,1.3],[1.02,1.3]].forEach(([wx,wz])=>{
        const wh=addCyl(0.34,0.34,0.22,'#18181b',wx,0.34,wz,14);wh.rotation.z=Math.PI/2;
      });
      addBox(0.36,0.14,0.06,'#fef08a',-0.68,0.55,2.16);addBox(0.36,0.14,0.06,'#fef08a',0.68,0.55,2.16);
      addBox(0.36,0.12,0.06,'#dc2626',-0.68,0.55,-2.16);addBox(0.36,0.12,0.06,'#dc2626',0.68,0.55,-2.16);
      addGlowLight('#fef08a',0,0.6,2.5,6,0.9);
    }else if(id==='street_lamp'){
      addCyl(0.14,0.2,0.28,mainC,0,0.14,0,10);addCyl(0.05,0.07,2.85,mainC,0,1.52,0,10);
      const glb=new T.Mesh(new T.SphereGeometry(0.22,12,10),new T.MeshStandardMaterial({color:'#fef08a',emissive:'#f59e0b',emissiveIntensity:0.85}));
      glb.position.set(0,3.05,0);g.add(glb);addGlowLight('#fef08a',0,3.0,0,12,1.5);
    }else if(id==='park_bench'){
      addBox(1.8,0.09,0.54,mainC,0,0.45,0,0.7);addBox(1.8,0.42,0.08,mainC,0,0.72,-0.24,0.7);
      [-0.78,0.78].forEach(lx=>addBox(0.08,0.45,0.5,'#18181b',lx,0.225,0));
    }else if(id==='mailbox'){
      addBox(0.36,1.15,0.36,'#cbd5e1',0,0.575,0,0.85);addBox(0.42,0.32,0.46,mainC,0,1.25,0,0.35,0.3);
    }else if(id==='guest_couple'){
      addCyl(0.16,0.22,0.68,mainC,-0.3,0.52,0,12);addSph(0.17,'#fed7aa',-0.3,1.05,0);addSph(0.175,'#6b5b4d',-0.3,1.1,-0.03);
      addCyl(0.18,0.18,0.72,'#355070',0.3,0.56,0,12);addSph(0.17,'#fed7aa',0.3,1.12,0);addSph(0.16,'#18181b',0.3,1.19,-0.02);
    }else if(id==='walk_person'){
      addCyl(0.17,0.19,0.7,mainC,0,0.54,0,12);addSph(0.17,'#fed7aa',0,1.08,0);addSph(0.17,'#4a3728',0,1.14,-0.02);
    }else{
      addBox(1.0,0.8,1.0,mainC,0,0.4,0);
    }
    return g;
  }

  function buildFloorGroup(fd,floorIndex,yOffset,popUid){
    const T=window.THREE,fg=new T.Group();
    fg.position.y=yOffset;

    const slab=new T.Mesh(
      new T.BoxGeometry(ROOM_W,0.24,ROOM_D),
      new T.MeshStandardMaterial({map:makeFloorTexture(fd.floorTex||'oak'),roughness:0.78})
    );
    slab.position.set(0,-0.12,0);slab.receiveShadow=true;fg.add(slab);

    /* Kat 1: Geniş Bahçe + Çit Dışı Kaldırım & Sokak (Her Yere Eşya & İnsan Konabilir!) */
    if(floorIndex===0&&fd.garden){
      const lawn=new T.Mesh(
        new T.BoxGeometry(ROOM_W+18,0.2,ROOM_D+12),
        new T.MeshStandardMaterial({map:makeFloorTexture('grass'),roughness:0.95})
      );
      lawn.position.set(0,-0.16,2.2);lawn.receiveShadow=true;fg.add(lawn);
      /* Çit dışı kaldırım & sokak yolu */
      const sidewalk=new T.Mesh(new T.BoxGeometry(ROOM_W+18,0.22,2.2),new T.MeshStandardMaterial({color:'#d6d3d1',roughness:0.9}));
      sidewalk.position.set(0,-0.15,14.8);sidewalk.receiveShadow=true;fg.add(sidewalk);
      const road=new T.Mesh(new T.BoxGeometry(ROOM_W+18,0.18,4.0),new T.MeshStandardMaterial({color:'#334155',roughness:0.95}));
      road.position.set(0,-0.17,17.8);road.receiveShadow=true;fg.add(road);
      for(let rx=-15;rx<=15;rx+=4.2){
        const dash=new T.Mesh(new T.BoxGeometry(1.9,0.02,0.14),new T.MeshStandardMaterial({color:'#f8fafc'}));
        dash.position.set(rx,-0.07,17.8);fg.add(dash);
      }
      for(let s=0;s<5;s++){
        const st=new T.Mesh(new T.BoxGeometry(1.7,0.06,0.75),new T.MeshStandardMaterial({color:'#cbd5e1',roughness:0.85}));
        st.position.set(0,-0.04,7.8+s*1.15);st.receiveShadow=true;fg.add(st);
      }
      /* Ön Çit (Ortada Açık Bahçe Kapısı!) */
      for(let fx=-14.4;fx<=14.4;fx+=1.8){
        if(Math.abs(fx)<1.5)continue;
        const p=new T.Mesh(new T.BoxGeometry(0.12,0.68,0.12),new T.MeshStandardMaterial({color:'#f2ece1'}));
        p.position.set(fx,0.28,13.6);fg.add(p);
      }
      const railL=new T.Mesh(new T.BoxGeometry(12.8,0.08,0.08),new T.MeshStandardMaterial({color:'#f2ece1'}));
      railL.position.set(-8.1,0.48,13.6);fg.add(railL);
      const railR=new T.Mesh(new T.BoxGeometry(12.8,0.08,0.08),new T.MeshStandardMaterial({color:'#f2ece1'}));
      railR.position.set(8.1,0.48,13.6);fg.add(railR);
    }

    /* Üst Kattan Gelen Merdiven Boşluğu Göstergesi (Alt Katta Merdiven Varsa!) */
    if(floorIndex>0&&P&&P.floors[floorIndex-1]){
      P.floors[floorIndex-1].items.forEach(st=>{
        if(st.id==='stairs'||st.id==='spiral_stairs'){
          const voidMesh=new T.Mesh(new T.BoxGeometry(1.9,0.08,2.9),new T.MeshStandardMaterial({color:'#0f172a',roughness:0.9}));
          voidMesh.position.set(st.x,0.02,st.z);fg.add(voidMesh);
          const guard=new T.Mesh(new T.BoxGeometry(2.0,0.85,0.06),new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.35}));
          guard.position.set(st.x,0.45,st.z-1.45);fg.add(guard);
        }
      });
    }

    const wc=fd.wallCol||'#fdf6ec';
    const wMat=new T.MeshStandardMaterial({color:wc,roughness:0.85});
    const trimMat=new T.MeshStandardMaterial({color:'#5c3415',roughness:0.6});

    if(floorIndex===3){
      /* Kat 4: Geniş Cam Korkuluklu Çatı Terası */
      const glassMat=new T.MeshStandardMaterial({color:'#bae6fd',transparent:true,opacity:0.32,roughness:0.08,depthWrite:false});
      const bGlass=new T.Mesh(new T.BoxGeometry(ROOM_W,1.0,0.08),glassMat);bGlass.position.set(0,0.5,-ROOM_D/2);fg.add(bGlass);
      const lGlass=new T.Mesh(new T.BoxGeometry(0.08,1.0,ROOM_D),glassMat);lGlass.position.set(-ROOM_W/2,0.5,0);fg.add(lGlass);
      const rGlass=new T.Mesh(new T.BoxGeometry(0.08,1.0,ROOM_D),glassMat);rGlass.position.set(ROOM_W/2,0.5,0);fg.add(rGlass);
      const topRail=new T.Mesh(new T.BoxGeometry(ROOM_W+0.1,0.08,0.12),trimMat);topRail.position.set(0,1.02,-ROOM_D/2);fg.add(topRail);
    }else{
      const wh=2.68;
      /* DİNAMİK PENCERE BOŞLUKLU DIŞ DUVARLAR: Nereye pencere koyarsan duvar oradan gerçekçi şekilde açılır! */
      const winSpec=it=>{
        const c=CATALOG.find(x=>x.id===it.id);if(!c||!c.isWin)return null;
        const w=c.winW||(it.id==='win_pano'?3.0:2.2);
        const sill=(c.winSill!==undefined)?c.winSill:(it.id==='win_std'?0.78:(it.id==='win_arch'?0.68:0));
        const head=(c.winHead!==undefined)?c.winHead:(it.id==='win_std'?2.28:(it.id==='win_bay'?2.54:wh));
        return {w,sill,head};
      };
      const buildSegmentedWall=(len,holes,isBack)=>{
        const half=len/2;
        holes.sort((a,b)=>a.s-b.s);
        const merged=[];
        holes.forEach(h=>{
          const cs=Math.max(-half,h.s),ce=Math.min(half,h.e);
          if(ce<=cs)return;
          if(merged.length&&cs<=merged[merged.length-1].e+0.05){
            const prev=merged[merged.length-1];
            prev.e=Math.max(prev.e,ce);prev.sill=Math.min(prev.sill,h.sill);prev.head=Math.max(prev.head,h.head);
          }else merged.push({s:cs,e:ce,sill:h.sill,head:h.head});
        });
        let cursor=-half;
        const addBoxWall=(a,b,y0,y1)=>{
          const segW=b-a,segH=y1-y0;if(segW<0.08||segH<0.06)return;
          const mid=(a+b)/2,ym=(y0+y1)/2;
          const m=isBack
            ?new T.Mesh(new T.BoxGeometry(segW,segH,0.22),wMat)
            :new T.Mesh(new T.BoxGeometry(0.22,segH,segW),wMat);
          if(isBack)m.position.set(mid,ym,-ROOM_D/2-0.05);
          else m.position.set(-ROOM_W/2-0.05,ym,mid);
          m.receiveShadow=true;m.castShadow=true;fg.add(m);
          if(y0===0&&segH>=0.2){
            const tr=isBack
              ?new T.Mesh(new T.BoxGeometry(segW,0.14,0.05),trimMat)
              :new T.Mesh(new T.BoxGeometry(0.05,0.14,segW),trimMat);
            if(isBack)tr.position.set(mid,0.07,-ROOM_D/2+0.08);
            else tr.position.set(-ROOM_W/2+0.08,0.07,mid);
            fg.add(tr);
          }
        };
        merged.forEach(h=>{
          addBoxWall(cursor,h.s,0,wh);
          if(h.sill>0.05)addBoxWall(h.s,h.e,0,h.sill);
          if(h.head<wh-0.05)addBoxWall(h.s,h.e,h.head,wh);
          cursor=h.e;
        });
        addBoxWall(cursor,half,0,wh);
      };
      const backHoles=[],leftHoles=[];
      fd.items.forEach(it=>{
        const sp=winSpec(it);if(!sp)return;
        const rot=(it.rot||0)%2;
        if(rot===0&&Math.abs(it.z-(-ROOM_D/2))<=0.95)backHoles.push({s:it.x-sp.w/2+0.06,e:it.x+sp.w/2-0.06,sill:sp.sill,head:sp.head});
        else if(rot===1&&Math.abs(it.x-(-ROOM_W/2))<=0.95)leftHoles.push({s:it.z-sp.w/2+0.06,e:it.z+sp.w/2-0.06,sill:sp.sill,head:sp.head});
      });
      buildSegmentedWall(ROOM_W+0.2,backHoles,true);
      buildSegmentedWall(ROOM_D+0.2,leftHoles,false);
      const rw=new T.Mesh(new T.BoxGeometry(0.2,0.42,ROOM_D),wMat);rw.position.set(ROOM_W/2+0.04,0.21,0);fg.add(rw);
    }

    fd.items.forEach(it=>{
      const m=build3DModel(it.id,it.col);
      m.position.set(it.x,0,it.z);
      m.rotation.y=(it.rot||0)*(Math.PI/2);
      m.userData={uid:it.uid,floorIndex};
      m.traverse(ch=>{ch.userData.uid=it.uid;ch.userData.floorIndex=floorIndex;});
      if(popUid&&it.uid===popUid){m.scale.set(0.15,0.15,0.15);popAnims.push({m,t:0});}
      fg.add(m);
      if(floorIndex===curFloor||showAllFloors)meshByUid.set(it.uid,m);
    });
    return fg;
  }

  function disposeGroup3D(grp){
    if(!grp)return;
    grp.traverse(obj=>{
      if(obj.geometry&&typeof obj.geometry.dispose==='function')obj.geometry.dispose();
      if(obj.material){
        const mats=Array.isArray(obj.material)?obj.material:[obj.material];
        mats.forEach(m=>{if(m&&!m.map&&typeof m.dispose==='function')m.dispose();});
      }
    });
  }

  function rebuild3DScene(popUid){
    if(!scene||!P)return;
    const T=window.THREE;
    if(houseGroup){scene.remove(houseGroup);disposeGroup3D(houseGroup);}
    houseGroup=new T.Group();
    meshByUid.clear();animFlames=[];animWaters=[];animStairLeds=[];nightLights=[];popAnims=[];

    if(showAllFloors){
      P.floors.forEach((fd,idx)=>houseGroup.add(buildFloorGroup(fd,idx,idx*2.9,null)));
      camTarget.y=4.4;
    }else{
      houseGroup.add(buildFloorGroup(getFD(),curFloor,0,popUid));
      camTarget.y=1.0;
    }
    scene.add(houseGroup);

    /* Simetri Yapboz Izgarası (Sürüklerken görünür!) */
    if(gridHelper)scene.remove(gridHelper);
    const gSz=(curFloor===0&&getFD().garden)?38:26;gridHelper=new T.GridHelper(gSz,gSz,'#f59e0b','#cbd5e1');
    gridHelper.position.set(0,0.015,0);gridHelper.visible=false;scene.add(gridHelper);

    if(selRing){scene.remove(selRing);if(selRing.geometry)selRing.geometry.dispose();if(selRing.material)selRing.material.dispose();}
    selRing=new T.Mesh(new T.RingGeometry(0.9,1.12,28),new T.MeshBasicMaterial({color:'#f59e0b',side:T.DoubleSide,depthWrite:false}));
    selRing.rotation.x=-Math.PI/2;selRing.visible=false;scene.add(selRing);
    updateSelectionRing();
    applyLighting3D();
    updateCameraPos();
    if(renderer)renderer.shadowMap.needsUpdate=true;
    renderNow();
  }

  function updateSelectionRing(){
    if(!selRing)return;
    const m=selectedUid?meshByUid.get(selectedUid):null;
    if(m&&!showAllFloors){selRing.position.set(m.position.x,0.068,m.position.z);selRing.visible=true;}
    else selRing.visible=false;
  }

  function applyLighting3D(){
    if(!scene||!sunLight||!ambientLight)return;
    const T=window.THREE;
    if(timeMode==='night'){
      scene.background=new T.Color('#0b1120');
      ambientLight.intensity=0.35;hemiLight.intensity=0.25;
      sunLight.color.set('#93c5fd');sunLight.intensity=0.32;
      nightLights.forEach(n=>n.l.intensity=n.max);
    }else if(timeMode==='sunset'){
      scene.background=new T.Color('#fde2cf');
      ambientLight.intensity=0.62;hemiLight.intensity=0.45;
      sunLight.color.set('#fb923c');sunLight.intensity=0.95;
      nightLights.forEach(n=>n.l.intensity=n.max*0.55);
    }else{
      scene.background=new T.Color('#cfe4f7');
      ambientLight.intensity=0.42;hemiLight.intensity=0.34;
      sunLight.color.set('#fff7ed');sunLight.intensity=0.72;
      nightLights.forEach(n=>n.l.intensity=0);
    }
  }

  function updateCameraPos(){
    if(!camera)return;
    camTarget.x=Math.max(-22,Math.min(22,camTarget.x));
    camTarget.z=Math.max(-16,Math.min(22,camTarget.z));
    const x=camTarget.x+camRadius*Math.sin(camPhi)*Math.sin(camTheta);
    const y=camTarget.y+camRadius*Math.cos(camPhi);
    const z=camTarget.z+camRadius*Math.sin(camPhi)*Math.cos(camTheta);
    camera.position.set(x,Math.max(0.9,y),z);
    camera.lookAt(camTarget.x,camTarget.y,camTarget.z);
  }

  let lastFrameMs=0,ctxLost=false;
  function renderNow(){
    if(renderer&&scene&&camera&&!ctxLost){
      try{renderer.render(scene,camera);}catch(e){}
    }
  }
  function stop3DLoop(){if(animId){cancelAnimationFrame(animId);animId=null;}}
  function start3DLoop(){
    stop3DLoop();
    const tick=t=>{
      const v=document.getElementById('view-arch4');
      if(!v||v.classList.contains('hidden')||document.hidden||!renderer||ctxLost){animId=null;return;}
      animId=requestAnimationFrame(tick);
      /* Ekran paylaşımında GPU tıkanmasını önlemek için ~20 FPS (50ms) akıcı sınır; animasyon varsa 30 FPS */
      const activeAnim=(camAnim||popAnims.length>0);
      if(t-lastFrameMs<(activeAnim?32:55))return;
      lastFrameMs=t;
      const s=t*0.004;
      animFlames.forEach((f,i)=>{f.scale.y=0.88+Math.sin(s*3+i)*0.18;f.scale.x=0.92+Math.cos(s*2.5+i)*0.1;});
      animWaters.forEach((w,i)=>{if(w.userData.baseY===undefined)w.userData.baseY=w.position.y;w.position.y=w.userData.baseY+Math.sin(s+i)*0.015;});
      animStairLeds.forEach((l,i)=>{const pulse=0.6+0.4*Math.sin(s*2.5-i*0.6);l.scale.setScalar(0.85+pulse*0.3);});
      if(camAnim){
        camAnim.t=Math.min(1,camAnim.t+0.12);
        camTarget.y=camAnim.y0+(camAnim.y1-camAnim.y0)*camAnim.t;
        updateCameraPos();
        if(camAnim.t>=1){const doneCb=camAnim.cb;camAnim=null;if(doneCb)doneCb();}
      }
      for(let i=popAnims.length-1;i>=0;i--){
        const p=popAnims[i];p.t=Math.min(1,p.t+0.16);
        const sc=p.t<0.7?(p.t/0.7)*1.12:(1.12-(p.t-0.7)/0.3*0.12);
        p.m.scale.set(sc,sc,sc);
        if(p.t>=1){p.m.scale.set(1,1,1);popAnims.splice(i,1);}
      }
      if(selRing&&selRing.visible)selRing.rotation.z=s*0.6;
      renderNow();
    };
    animId=requestAnimationFrame(tick);
  }

  function mount3DViewportOnce(){
    const vp=document.getElementById('a3-vp');if(!vp||!window.THREE||!P)return;
    const T=window.THREE;
    if(renderer&&vp.contains(renderer.domElement)){rebuild3DScene();start3DLoop();return;}
    stop3DLoop();
    if(renderer){try{renderer.dispose();}catch(e){}}
    vp.querySelectorAll('canvas').forEach(c=>c.remove());

    const w=vp.clientWidth||600,h=vp.clientHeight||440;
    ctxLost=false;
    renderer=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:false,powerPreference:'low-power',precision:'mediump'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));
    renderer.setSize(w,h);
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.BasicShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;
    renderer.domElement.addEventListener('webglcontextlost',e=>{
      e.preventDefault();ctxLost=true;stop3DLoop();
    },false);
    renderer.domElement.addEventListener('webglcontextrestored',()=>{
      ctxLost=false;rebuild3DScene();start3DLoop();
    },false);
    vp.prepend(renderer.domElement);

    scene=new T.Scene();
    camera=new T.PerspectiveCamera(42,w/h,0.5,120);
    ambientLight=new T.AmbientLight('#ffffff',0.42);scene.add(ambientLight);
    hemiLight=new T.HemisphereLight('#e0f2fe','#fef3c7',0.34);scene.add(hemiLight);
    sunLight=new T.DirectionalLight('#fff7ed',0.72);
    sunLight.position.set(14,22,16);
    sunLight.castShadow=true;
    const smSz=(window.innerWidth<768)?512:1024;sunLight.shadow.mapSize.width=smSz;sunLight.shadow.mapSize.height=smSz;
    sunLight.shadow.camera.near=2;sunLight.shadow.camera.far=55;
    sunLight.shadow.camera.left=-24;sunLight.shadow.camera.right=24;sunLight.shadow.camera.top=24;sunLight.shadow.camera.bottom=-24;
    scene.add(sunLight);

    rebuild3DScene();
    start3DLoop();

    const raycaster=new T.Raycaster();
    const floorPlane=new T.Plane(new T.Vector3(0,1,0),0);
    const pt=new T.Vector2(),hitVec=new T.Vector3();
    let mode=null,startX=0,startY=0,dragUid=null,dragOff={x:0,z:0},moved=false,pinchDist=0;

    const getNDC=(cx,cy)=>{
      const r=renderer.domElement.getBoundingClientRect();
      pt.x=((cx-r.left)/r.width)*2-1;
      pt.y=-((cy-r.top)/r.height)*2+1;
    };

    const dom=renderer.domElement;
    dom.oncontextmenu=e=>e.preventDefault();
    dom.ondblclick=e=>{
      getNDC(e.clientX,e.clientY);
      raycaster.setFromCamera(pt,camera);
      if(raycaster.ray.intersectPlane(floorPlane,hitVec)){
        camTarget.x=hitVec.x;camTarget.z=hitVec.z;
        if(camRadius>14)camRadius=12;
        updateCameraPos();renderNow();
      }
    };
    dom.onpointerdown=e=>{
      e.preventDefault();
      try{dom.setPointerCapture(e.pointerId);}catch(err){}
      startX=e.clientX;startY=e.clientY;moved=false;
      /* Sağ tık, orta tık, Shift+sürükle veya Kaydır modu -> Sahneyi özgürce kaydır (Pan)! */
      if(e.button===2||e.button===1||e.shiftKey||camTool==='pan'){
        mode='pan';vp.classList.add('dragging');return;
      }
      /* Kamera-Döndür modu -> Eşyalara takılmadan her yerden tutup 360° çevir! */
      if(camTool==='orbit'||showAllFloors){
        mode='orbit';vp.classList.add('dragging');return;
      }
      getNDC(e.clientX,e.clientY);
      raycaster.setFromCamera(pt,camera);
      const hits=raycaster.intersectObjects(Array.from(meshByUid.values()),true);
      if(hits.length>0&&hits[0].object.userData.uid){
        const uid=hits[0].object.userData.uid;
        selectedUid=uid;dragUid=uid;mode='drag';
        vp.classList.add('dragging');
        if(gridHelper)gridHelper.visible=true;
        const m=meshByUid.get(uid);
        if(m){
          m.position.y=0.14;
          if(raycaster.ray.intersectPlane(floorPlane,hitVec))dragOff={x:m.position.x-hitVec.x,z:m.position.z-hitVec.z};
        }
        pushUndo();
        updateSelectionRing();
        refreshUIOnly();
        return;
      }
      mode='orbit';vp.classList.add('dragging');
    };

    dom.onpointermove=e=>{
      if(!mode)return;
      const dx=e.clientX-startX,dy=e.clientY-startY;
      if(Math.abs(dx)>4||Math.abs(dy)>4)moved=true;
      if(mode==='orbit'){
        camTheta-=dx*0.011;
        camPhi=Math.max(0.12,Math.min(1.52,camPhi-dy*0.0085));
        startX=e.clientX;startY=e.clientY;
        updateCameraPos();renderNow();
      }else if(mode==='pan'){
        const sp=camRadius*0.0022;
        const rx=Math.cos(camTheta),rz=-Math.sin(camTheta);
        const fx=-Math.sin(camTheta),fz=-Math.cos(camTheta);
        camTarget.x+=(-dx*rx+dy*fx)*sp;
        camTarget.z+=(-dx*rz+dy*fz)*sp;
        startX=e.clientX;startY=e.clientY;
        updateCameraPos();renderNow();
      }else if(mode==='drag'&&dragUid){
        getNDC(e.clientX,e.clientY);
        raycaster.setFromCamera(pt,camera);
        if(raycaster.ray.intersectPlane(floorPlane,hitVec)){
          const fd=getFD(),it=fd.items.find(x=>x.uid===dragUid),m=meshByUid.get(dragUid);
          if(it&&m){
            const st=snapStep;
            const isG=(curFloor===0&&fd.garden);
            const minX=isG?-18.5:(-ROOM_W/2-3.2),maxX=isG?18.5:(ROOM_W/2+3.2);
            const minZ=isG?-10.2:(-ROOM_D/2-0.2),maxZ=isG?18.8:(ROOM_D/2+3.2);
            const nx=Math.round(Math.max(minX,Math.min(maxX,hitVec.x+dragOff.x))/st)*st;
            const nz=Math.round(Math.max(minZ,Math.min(maxZ,hitVec.z+dragOff.z))/st)*st;
            it.x=nx;it.z=nz;
            m.position.set(nx,0.14,nz);
            updateSelectionRing();renderNow();
          }
        }
      }
    };

    const endPtr=()=>{
      if(gridHelper)gridHelper.visible=false;
      if(mode==='drag'&&dragUid){
        const m=meshByUid.get(dragUid);if(m)m.position.y=0;
        if(!moved&&undoStack.length){undoStack.pop();refreshUIOnly();}
        else{
          const fd=getFD(),it=fd&&fd.items.find(x=>x.uid===dragUid);
          const catIt=it&&CATALOG.find(z=>z.id===it.id);
          if(catIt&&catIt.isWin)rebuild3DScene();
          else{if(renderer)renderer.shadowMap.needsUpdate=true;renderNow();}
          save();
        }
      }else if(mode==='orbit'&&!moved&&selectedUid&&camTool==='edit'){
        selectedUid=null;updateSelectionRing();refreshUIOnly();
      }
      mode=null;dragUid=null;vp.classList.remove('dragging');
    };
    dom.onpointerup=endPtr;
    dom.onpointercancel=endPtr;

    /* İmlecin olduğu yere doğru akıllı yakınlaştırma (Zoom-to-Cursor)! */
    dom.onwheel=e=>{
      e.preventDefault();
      const prevR=camRadius;
      camRadius=Math.max(3.5,Math.min(54,camRadius+e.deltaY*0.018));
      if(camRadius<prevR){
        getNDC(e.clientX,e.clientY);
        raycaster.setFromCamera(pt,camera);
        if(raycaster.ray.intersectPlane(floorPlane,hitVec)){
          const factor=Math.min(0.22,(prevR-camRadius)/Math.max(8,prevR));
          camTarget.x+=(hitVec.x-camTarget.x)*factor;
          camTarget.z+=(hitVec.z-camTarget.z)*factor;
        }
      }
      updateCameraPos();renderNow();
    };
    dom.addEventListener('touchstart',e=>{
      if(e.touches.length===2){
        if(gridHelper)gridHelper.visible=false;
        if(mode==='drag'&&dragUid){
          const m=meshByUid.get(dragUid);if(m)m.position.y=0;
          if(!moved&&undoStack.length){undoStack.pop();refreshUIOnly();}
          else{
            const fd=getFD(),it=fd&&fd.items.find(x=>x.uid===dragUid);
            const catIt=it&&CATALOG.find(z=>z.id===it.id);
            if(catIt&&catIt.isWin)rebuild3DScene();
            else{if(renderer)renderer.shadowMap.needsUpdate=true;renderNow();}
            save();
          }
          dragUid=null;
        }
        mode=null;vp.classList.remove('dragging');
        pinchDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
      }
    },{passive:true});
    dom.addEventListener('touchmove',e=>{
      if(e.touches.length===2&&pinchDist>0){
        const nd=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
        camRadius=Math.max(3.5,Math.min(54,camRadius-(nd-pinchDist)*0.05));pinchDist=nd;updateCameraPos();renderNow();
      }
    },{passive:true});
  }

  function analyze(){
    let est=16,erg=16,light=18,cozy=16,lights=0,pets=0,kids=0,wins=0;
    const cats=new Set();
    getAllItems().forEach(it=>{
      const f=CATALOG.find(x=>x.id===it.id);if(!f)return;
      cats.add(f.cat);est+=f.e*0.42;erg+=f.f*0.42;cozy+=f.c*0.42;
      if(f.light)lights++;if(f.pet)pets++;if(f.kids)kids++;if(f.isWin)wins++;
    });
    light+=lights*9+wins*10;
    if(cats.size>=6){erg+=16;est+=14;}
    if(pets>0)cozy+=15;if(kids>0)cozy+=15;
    const cl=v=>Math.max(0,Math.min(100,Math.round(v)));
    est=cl(est);erg=cl(erg);light=cl(light);cozy=cl(cozy);
    const avg=Math.round((est+erg+light+cozy)/4);
    return {est,erg,light,cozy,avg,stars:Math.max(1,Math.min(5,Math.round(avg/20)))};
  }

  function checkGoals(){
    const all=getAllItems();
    ALL_GOALS.forEach(g=>{
      if(!P.goalsDone.includes(g.id)&&g.chk(all,P.floors)){
        P.goalsDone.push(g.id);P.budget+=g.rew;
        praise(`🏆 Hedef Tamamlandı: ${g.n} (+${fmtTL(g.rew)})`);
        comment=`🌸 Doğa: 'Harikayız! "${g.n}" tamamlandı ve +${fmtTL(g.rew)} bütçe kazandık!'`;
      }
    });
    if(P.comm&&!P.comm.done){
      const ids=all.map(x=>x.id);
      if(P.comm.need.every(k=>ids.includes(k)))P.comm.done=true;
    }
  }

  function startProject(pid,isFree){
    const pr=PROJECTS.find(x=>x.id===pid)||PROJECTS[0];
    freeMode=Boolean(isFree);
    curFloor=0;showAllFloors=false;selectedUid=null;workspaceMounted=false;
    P={
      pid:pr.id,title:pr.n,budget:pr.budget,spent:0,free:freeMode,
      floors:JSON.parse(JSON.stringify(pr.floors)),
      goalsDone:[],comm:nextComm(),commDone:0,lastIncome:0
    };
    undoStack=[];
    comment=`🛡️ Fatih: '${pr.n} (20×14m • 4 Kat) açıldı! Yapboz duvarlarla simetrik odalar kur, şeffaf camdan içeriyi izle!'`;
    save();renderFull();
  }

  function refreshUIOnly(){
    if(!P||!workspaceMounted)return;
    const sc=analyze(),rem=P.budget-P.spent,fd=getFD();

    const hudSlot=document.getElementById('a3-hud-slot');
    if(hudSlot)hudSlot.innerHTML=`<div class="a3-hud">
      <div class="a3-stat"><strong>${P.free?'Sınırsız':fmtTL(rem)}</strong><span>Kalan Bütçe</span></div>
      <div class="a3-stat"><strong>${showAllFloors?'4 Kat Kesit':'Kat '+(curFloor+1)+' / 4'}</strong><span>3D Görünüm</span></div>
      <div class="a3-stat"><strong>${getAllItems().length} Model</strong><span>3D Eşya</span></div>
      <div class="a3-stat"><strong>${'⭐'.repeat(sc.stars)}</strong><span>Prestij (${sc.avg})</span></div>
      <div class="a3-stat"><strong>${P.goalsDone.length}/${ALL_GOALS.length}</strong><span>Görevler</span></div>
    </div>`;

    /* İSTENEN DEĞİŞİKLİK: Üst barda Geri Al yerine '↻ Döndür' var; Geri Al aşağıda seçim/aksiyon barında! */
    const fSlot=document.getElementById('a3-floor-slot');
    if(fSlot)fSlot.innerHTML=`<div class="a3-bar">
      <div class="a3-grp">
        <button type="button" class="a3-btn ${!showAllFloors&&curFloor===0?'pink':''}" onclick="ARCH4.floor(0)">🏡 Kat 1: Zemin & Bahçe</button>
        <button type="button" class="a3-btn ${!showAllFloors&&curFloor===1?'pink':''}" onclick="ARCH4.floor(1)">🛏️ Kat 2: Odalar</button>
        <button type="button" class="a3-btn ${!showAllFloors&&curFloor===2?'pink':''}" onclick="ARCH4.floor(2)">🎬 Kat 3: Sinema</button>
        <button type="button" class="a3-btn ${!showAllFloors&&curFloor===3?'pink':''}" onclick="ARCH4.floor(3)">🌌 Kat 4: Teras</button>
        <button type="button" class="a3-btn ${showAllFloors?'gold':''}" onclick="ARCH4.allFloors()">🏢 Tüm 4 Kat</button>
      </div>
      <div class="a3-grp">
        <button type="button" class="a3-btn ${snapStep<=0.25?'green':''}" title="Yerleştirme Hassasiyeti" onclick="ARCH4.toggleSnap()">🧲 ${snapStep===0.05?'Serbest (5cm)':(snapStep===0.25?'İnce (25cm)':(snapStep===0.5?'Orta (50cm)':'Blok (1m)'))}</button>
        <button type="button" class="a3-btn ${timeMode==='day'?'blue':''}" onclick="ARCH4.time('day')">☀️</button>
        <button type="button" class="a3-btn ${timeMode==='sunset'?'gold':''}" onclick="ARCH4.time('sunset')">🌇</button>
        <button type="button" class="a3-btn ${timeMode==='night'?'active':''}" onclick="ARCH4.time('night')">🌙</button>
      </div>
    </div>`;

    const bOrb=document.getElementById('a3-ct-orbit'),bPan=document.getElementById('a3-ct-pan');
    if(bOrb){bOrb.style.background=camTool==='orbit'?'#0ea5e9':'rgba(255,255,255,.92)';bOrb.style.color=camTool==='orbit'?'#fff':'#0f172a';}
    if(bPan){bPan.style.background=camTool==='pan'?'#f59e0b':'rgba(255,255,255,.92)';bPan.style.color=camTool==='pan'?'#fff':'#0f172a';}
    const hintEl=document.getElementById('a3-hint');
    if(hintEl)hintEl.textContent=showAllFloors?'🏢 4 Kat Kesit: Her yerden tutup 360° çevir!':(camTool==='orbit'?'🎥 360° Kamera Açık: Her yerden tutup evi döndür (Çıkmak için 🎥 bas)':(camTool==='pan'?'✋ Kaydır Açık: Sahneyi istediğin köşeye kaydır (Çıkmak için ✋ bas)':'✋ Çift tıkla = Oraya Yaklaş • Sağ tık = Kaydır • 🎥 = Serbest 360°'));

    const selSlot=document.getElementById('a3-sel-holder');
    if(selSlot){
      const it=(selectedUid&&!showAllFloors)?fd.items.find(x=>x.uid===selectedUid):null;
      const f=it&&CATALOG.find(z=>z.id===it.id);
      if(it&&f){
        const stairBtn=f.isStair?`<button type="button" class="a3-btn blue" style="padding:4px 8px;min-height:29px" onclick="ARCH4.walkStairs()">🚶 Merdivenden ${curFloor<3?'Üst Kata Çık':'Alt Kata İn'}</button>`:'';
        selSlot.innerHTML=`<div class="a3-sel-dock">
          <div class="a3-sel-row">
            <strong>✨ Seçili: ${f.ic} ${f.n}</strong>
            <div class="a3-grp">
              ${stairBtn}
              <button type="button" class="a3-btn gold" style="padding:4px 10px;min-height:31px" onclick="ARCH4.rotSel()">↻ Döndür</button>
              <button type="button" class="a3-btn" style="padding:4px 10px;min-height:31px" onclick="ARCH4.undo()">↩️ Geri Al${undoStack.length?' ('+undoStack.length+')':''}</button>
              <button type="button" class="a3-btn" style="padding:3px 7px;min-height:31px" onclick="ARCH4.nudge(0,-1)">⬆️</button>
              <button type="button" class="a3-btn" style="padding:3px 7px;min-height:31px" onclick="ARCH4.nudge(0,1)">⬇️</button>
              <button type="button" class="a3-btn" style="padding:3px 7px;min-height:31px" onclick="ARCH4.nudge(-1,0)">⬅️</button>
              <button type="button" class="a3-btn" style="padding:3px 7px;min-height:31px" onclick="ARCH4.nudge(1,0)">➡️</button>
              <button type="button" class="a3-btn" style="padding:4px 8px;min-height:31px" onclick="ARCH4.cloneSel()">📋</button>
              ${curFloor<3?`<button type="button" class="a3-btn" style="padding:4px 7px;min-height:29px" onclick="ARCH4.moveFloor(1)">Kat+</button>`:''}
              ${curFloor>0?`<button type="button" class="a3-btn" style="padding:4px 7px;min-height:29px" onclick="ARCH4.moveFloor(-1)">Kat-</button>`:''}
              <button type="button" class="a3-btn danger" style="padding:4px 8px;min-height:29px" onclick="ARCH4.delSel()">🗑️</button>
            </div>
          </div>
          ${f.colorable?`<div class="a3-swatches">${ITEM_COLORS.map(c=>`<span class="a3-sw ${it.col===c?'sel':''}" style="background:${c}" onclick="ARCH4.colSel('${c}')"></span>`).join('')}<input type="color" class="a3-color-pick" title="Özel Renk Seç" value="${/^#[0-9a-f]{6}$/i.test(it.col||'')?it.col:'#9c6644'}" onchange="ARCH4.colSel(this.value)"/></div>`:''}
        </div>`;
      }else{
        selSlot.innerHTML=`<div class="a3-sel-row" style="margin-top:7px;padding:6px 8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:11px;font-size:.73rem">
          <span>💡 Düzenlemek için sahnedeki herhangi bir 3D eşyaya dokun.</span>
          <div class="a3-grp">
            <button type="button" class="a3-btn gold" style="padding:4px 10px;min-height:31px" onclick="ARCH4.rotSel()">↻ Döndür</button>
            <button type="button" class="a3-btn" style="padding:4px 10px;min-height:31px" onclick="ARCH4.undo()">↩️ Geri Al${undoStack.length?' ('+undoStack.length+')':''}</button>
            <button type="button" class="a3-btn green" style="padding:4px 9px;min-height:31px" onclick="ARCH4.collectIncome()">💰 Prestij Geliri Al</button>
          </div>
        </div>`;
      }
    }

    const sideSlot=document.getElementById('a3-side-slot');
    if(sideSlot){
      const modeTabs=`<div class="a3-grp" style="margin-bottom:8px">
        <button type="button" class="a3-btn ${sideMode==='furn'?'active':''}" style="flex:1" onclick="ARCH4.side('furn')">🛋️ Eşyalar</button>
        <button type="button" class="a3-btn ${sideMode==='rooms'?'pink':''}" style="flex:1" onclick="ARCH4.side('rooms')">🏠 Hazır Oda</button>
        <button type="button" class="a3-btn ${sideMode==='style'?'active':''}" style="flex:1" onclick="ARCH4.side('style')">🎨 Duvar/Halı</button>
        <button type="button" class="a3-btn ${sideMode==='list'?'active':''}" style="flex:1" onclick="ARCH4.side('list')">📋 (${fd.items.length})</button>
      </div>`;
      if(sideMode==='furn'){
        const cats=[['salon','🛋️ Salon'],['sinema','🎬 Sinema'],['mutfak','🍳 Mutfak'],['yatak','🛏️ Yatak'],['banyo','🚿 Banyo'],['cocuk','🧸 Çocuk'],['aile','👨‍👩‍👧‍👦 Aile & Pati'],['bahce','🌿 Bahçe & Sokak'],['balkon','🏙️ Balkon & Teras'],['yapi','🧱 Duvar & Pencere']];
        const cBar=`<div class="a3-cats">${cats.map(([k,l])=>`<button type="button" class="a3-cat ${cat===k?'active':''}" onclick="ARCH4.cat('${k}')">${l}</button>`).join('')}</div>`;
        const cards=CATALOG.filter(x=>x.cat===cat).map(f=>`<button type="button" class="a3-card" onclick="ARCH4.add3D('${f.id}')">
          <div><strong>${f.ic} ${f.n}</strong><div style="font-size:.64rem;color:#64748b">${f.colorable?'🎨 36+ Renk ':''}${f.light?'💡 Işıklı ':''}${f.isWin?'🪟 Şeffaf':''}</div></div>
          <strong style="color:#be185d">${f.cost===0?'Ücretsiz':'+'+fmtTL(f.cost)}</strong>
        </button>`).join('');
        sideSlot.innerHTML=`${modeTabs}${cBar}<div class="a3-grid-items">${cards}</div>`;
      }else if(sideMode==='rooms'){
        const rCards=PRESET_ROOMS.map(pr=>`<button type="button" class="a3-card" style="flex-direction:column;align-items:flex-start;gap:3px" onclick="ARCH4.addPresetRoom('${pr.id}')">
          <div style="width:100%;display:flex;justify-content:space-between;align-items:center"><strong>${pr.ic} ${pr.n}</strong><strong style="color:#be185d">+${fmtTL(pr.cost)}</strong></div>
          <div style="font-size:.65rem;color:#64748b">${pr.desc}</div>
        </button>`).join('');
        sideSlot.innerHTML=`${modeTabs}<p style="font-size:.71rem;color:#475569;margin-bottom:6px">Tek tıkla tam donanımlı hazır 3D odayı aktif kata yerleştir (sonra her parçayı ayrı ayrı taşıyıp renklendirebilirsin):</p><div style="display:grid;gap:6px">${rCards}</div>`;
      }else if(sideMode==='style'){
        sideSlot.innerHTML=`${modeTabs}
          <strong style="font-size:.78rem;display:block;margin-bottom:4px">🧱 Kat ${curFloor+1} Duvar Rengi (36 Doğal Ton + Özel Renk)</strong>
          <div class="a3-swatches">${RICH_PAL.map(w=>`<span class="a3-sw ${fd.wallCol===w.id?'sel':''}" style="background:${w.id}" title="${w.n}" onclick="ARCH4.wallCol('${w.id}')"></span>`).join('')}<input type="color" class="a3-color-pick" title="Özel Duvar Rengi Seç" value="${/^#[0-9a-f]{6}$/i.test(fd.wallCol||'')?fd.wallCol:'#f2ece1'}" onchange="ARCH4.wallCol(this.value)"/></div>
          <p style="font-size:.69rem;color:#475569;margin:4px 0 8px">💡 <strong>Pencere İpucu:</strong> "🧱 Duvar & Pencere" sekmesinden dilediğin pencereyi dış duvarlara koy; duvar otomatik açılır!</p>
          <strong style="font-size:.78rem;display:block;margin:8px 0 4px">🧶 Zemine Renkli Halı Ekle</strong>
          <div class="a3-grp" style="margin-bottom:8px">
            <button type="button" class="a3-btn pink" style="flex:1" onclick="ARCH4.add3D('rug')">🧶 Büyük Halı</button>
            <button type="button" class="a3-btn blue" style="flex:1" onclick="ARCH4.add3D('rug_round')">⭕ Yuvarlak</button>
            <button type="button" class="a3-btn gold" style="flex:1" onclick="ARCH4.add3D('kilim')">🟥 Kilim</button>
          </div>
          <strong style="font-size:.78rem;display:block;margin:6px 0 4px">🟦 Bölgesel Ayrı Fayans / Mermer Ekle</strong>
          <div class="a3-grp" style="margin-bottom:8px">
            <button type="button" class="a3-btn blue" style="flex:1" onclick="ARCH4.add3D('tile_zone')">🟦 Banyo Fayansı (4×4)</button>
            <button type="button" class="a3-btn" style="flex:1" onclick="ARCH4.add3D('marble_zone')">⬜ Mutfak Mermeri (5×4)</button>
          </div>
          <strong style="font-size:.78rem;display:block;margin:6px 0 4px">🪵 Kat ${curFloor+1} Zemin Kaplaması</strong>
          <div class="a3-grid-items">${FLOOR_THEMES.map(f=>`<button type="button" class="a3-card" style="${fd.floorTex===f.id?'border-color:#db2777;background:#fdf2f8':''}" onclick="ARCH4.floorTex('${f.id}')">
            <span style="display:flex;align-items:center;gap:6px"><span style="width:16px;height:16px;border-radius:4px;background:${f.c1};border:1px solid #64748b;display:inline-block"></span><strong>${f.n}</strong></span>
            <span>${fd.floorTex===f.id?'✅':'Seç'}</span>
          </button>`).join('')}</div>`;
      }else{
        const rows=fd.items.length
          ?fd.items.slice().reverse().map(it=>{
              const f=CATALOG.find(z=>z.id===it.id);
              return `<div style="display:flex;justify-content:space-between;align-items:center;background:${it.uid===selectedUid?'#fffbeb':'#f8fafc'};border:1px solid #cbd5e1;border-radius:10px;padding:6px 8px;margin-bottom:5px;font-size:.73rem">
                <span style="cursor:pointer" onclick="ARCH4.selectUid('${it.uid}')"><strong>${f?f.ic+' '+f.n:'Model'}</strong></span>
                <button type="button" class="a3-btn danger" style="padding:3px 7px;min-height:26px;font-size:.68rem" onclick="ARCH4.delUid('${it.uid}')">Sil</button>
              </div>`;
            }).join('')
          :'<p style="font-size:.74rem;color:#64748b">Bu katta henüz 3D eşya yok.</p>';
        sideSlot.innerHTML=`${modeTabs}${rows}`;
      }
    }

    const botSlot=document.getElementById('a3-bottom-slot');
    if(botSlot){
      const comm=P.comm||nextComm();
      const commNames=comm.need.map(id=>{const f=CATALOG.find(x=>x.id===id);return f?f.n:id;}).join(' + ');
      const fGoals=ALL_GOALS.filter(g=>g.who===goalTab);
      botSlot.innerHTML=`
        <div class="a3-couple"><span>${comment}</span><button type="button" class="a3-btn blue" onclick="ARCH4.exportPNG()">📸 3D Fotoğraf İndir</button></div>
        <div class="a3-comm">
          <div><strong>📋 Sonsuz Görev #${(P.commDone||0)+1}: ${comm.t}</strong><br><span style="color:#475569">Gereken: ${commNames} • Ödül: +${fmtTL(comm.rew)}</span></div>
          ${comm.done?`<button type="button" class="a3-btn green" onclick="ARCH4.claimComm()">🎁 Parayı Al!</button>`:`<button type="button" class="a3-btn" onclick="ARCH4.skipComm()">🔀 Değiştir</button>`}
        </div>
        <div class="a3-scores">
          <div class="a3-sc"><span>🎨 Estetik & Renk</span><strong>${sc.est}/100</strong><div class="a3-pbar"><div style="width:${sc.est}%"></div></div></div>
          <div class="a3-sc"><span>📐 Plan & Konfor</span><strong>${sc.erg}/100</strong><div class="a3-pbar"><div style="width:${sc.erg}%"></div></div></div>
          <div class="a3-sc"><span>☀️ Işık & Cam</span><strong>${sc.light}/100</strong><div class="a3-pbar"><div style="width:${sc.light}%"></div></div></div>
          <div class="a3-sc"><span>💛 Aile & Pati</span><strong>${sc.cozy}/100</strong><div class="a3-pbar"><div style="width:${sc.cozy}%"></div></div></div>
        </div>
        <div class="a3-grp" style="margin-top:10px">
          <button type="button" class="a3-btn ${goalTab==='couple'?'pink':''}" onclick="ARCH4.goalTab('couple')">💑 Çift Hedefleri (${ALL_GOALS.filter(g=>g.who==='couple'&&P.goalsDone.includes(g.id)).length}/8)</button>
          <button type="button" class="a3-btn ${goalTab==='doga'?'pink':''}" onclick="ARCH4.goalTab('doga')">🌸 Doğa'nın İstekleri (${ALL_GOALS.filter(g=>g.who==='doga'&&P.goalsDone.includes(g.id)).length}/4)</button>
          <button type="button" class="a3-btn ${goalTab==='fatih'?'blue':''}" onclick="ARCH4.goalTab('fatih')">🛡️ Fatih'in İstekleri (${ALL_GOALS.filter(g=>g.who==='fatih'&&P.goalsDone.includes(g.id)).length}/4)</button>
        </div>
        <div class="a3-goals">${fGoals.map(g=>{
          const d=P.goalsDone.includes(g.id);
          return `<div class="a3-goal ${d?'done':''}"><span>${d?'✅':'🎯'} ${g.n}</span><strong style="color:#be185d">+${fmtTL(g.rew)}</strong></div>`;
        }).join('')}</div>`;
    }
  }

  function renderFull(){
    const root=document.getElementById('ar4-root');if(!root)return;
    if(!P){
      stop3DLoop();workspaceMounted=false;
      const slots=[1,2,3].map(s=>{
        const sv=loadSlot(s);
        return `<button type="button" class="a3-btn ${activeSlot===s?'blue':''}" onclick="ARCH4.pickSlot(${s})">💾 Slot ${s}: ${sv?sv.title.slice(0,18)+'..':'Boş'}</button>`;
      }).join('');
      root.innerHTML=`<div style="text-align:center;margin-bottom:12px">
        <h3 style="color:#0f172a;margin-bottom:4px">🏡 4 Katlı 3D Gelecek Evimizi Birlikte Tasarlayalım</h3>
        <p style="font-size:.85rem;color:#475569">Geniş 20×14m katlar, yapboz duvarlar, şeffaf camlar, sinema odası, minyatür çocuklar & kediler ve 36 doğal renk paleti + sınırsız renk seçici!</p>
        <div style="margin:9px 0;display:flex;justify-content:center;gap:6px;flex-wrap:wrap">${slots}</div>
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
          <button type="button" class="a3-btn ${!freeMode?'active':''}" onclick="ARCH4.setMode(false)">💰 Dengeli Görev & Bütçe Modu</button>
          <button type="button" class="a3-btn ${freeMode?'pink':''}" onclick="ARCH4.setMode(true)">✨ Sınırsız Serbest Mod</button>
        </div>
      </div>
      <div class="a3-proj-grid">${PROJECTS.map(pr=>`<button type="button" class="a3-proj" onclick="ARCH4.pickProj('${pr.id}')">
        <span class="a3-tag">4 KATLI 3D • ${fmtTL(pr.budget)}</span>
        <strong style="font-size:.96rem">${pr.n}</strong>
        <p style="font-size:.79rem;color:#475569;margin:0">${pr.desc}</p>
      </button>`).join('')}</div>`;
      return;
    }

    if(!workspaceMounted||!document.getElementById('a3-vp')){
      workspaceMounted=true;
      root.innerHTML=`<div id="a3-hud-slot"></div><div id="a3-floor-slot"></div>
        <div class="a3-main">
          <div class="a3-stage-wrap">
            <div id="a3-vp" class="a3-viewport">
              <div class="a3-cam-ov">
                <button id="a3-ct-orbit" type="button" class="a3-cam-btn" title="360° Kamera Modu (Eşyalara takılmadan her yerden çevir)" onclick="ARCH4.setCamTool('orbit')">🎥</button>
                <button id="a3-ct-pan" type="button" class="a3-cam-btn" title="Kaydır Modu (İstediğin oda/bahçe köşesine kaydır)" onclick="ARCH4.setCamTool('pan')">✋</button>
                <button type="button" class="a3-cam-btn" title="Yakınlaş" onclick="ARCH4.zoom(-3.5)">+</button>
                <button type="button" class="a3-cam-btn" title="Uzaklaş" onclick="ARCH4.zoom(3.5)">−</button>
                <button type="button" class="a3-cam-btn" title="90° Döndür (Arka/Yan Cephe)" onclick="ARCH4.orbitStep()">↻</button>
                <button type="button" class="a3-cam-btn" title="Seçiliye / Merkeze Odakla" onclick="ARCH4.resetCam()">🎯</button>
              </div>
              <div id="a3-hint" class="a3-hint-pill">⏳ 3D Ev Yükleniyor...</div>
            </div>
            <div id="a3-sel-holder"></div>
          </div>
          <div id="a3-side-slot" class="a3-side"></div>
        </div>
        <div id="a3-bottom-slot"></div>`;
    }
    refreshUIOnly();
    loadThreeJS(err=>{
      if(err){
        const vp=document.getElementById('a3-vp');
        if(vp)vp.innerHTML='<div style="padding:28px;text-align:center;color:#475569"><strong>⚠️ 3D motoru için internet bağlantısı gerekiyor.</strong><br>İnternete bağlanıp sayfayı yenilediğinde tüm 3D modeller anında açılır.</div>';
        return;
      }
      mount3DViewportOnce();
    });
  }

  document.addEventListener('keydown',e=>{
    const v=document.getElementById('view-arch4');
    if(!v||v.classList.contains('hidden')||!P)return;
    const tg=document.activeElement&&document.activeElement.tagName;if(tg==='INPUT'||tg==='TEXTAREA')return;
    if(e.key==='r'||e.key==='R'){window.ARCH4.rotSel();}
    else if((e.key==='Delete'||e.key==='Backspace')&&selectedUid){e.preventDefault();window.ARCH4.delSel();}
  });

  window.ARCH4={
    stop3DLoop:stop3DLoop,
    open:function(){if(!P)P=loadSlot(activeSlot);renderFull();},
    pickSlot:function(s){activeSlot=s;P=loadSlot(s);workspaceMounted=false;renderFull();},
    setMode:function(f){freeMode=f;renderFull();},
    pickProj:function(id){startProject(id,freeMode);},
    backToPicker:function(){P=null;selectedUid=null;renderFull();},
    floor:function(idx){curFloor=idx;showAllFloors=false;selectedUid=null;rebuild3DScene();refreshUIOnly();},
    allFloors:function(){showAllFloors=!showAllFloors;selectedUid=null;camRadius=showAllFloors?34:26;rebuild3DScene();refreshUIOnly();},
    toggleSnap:function(){const modes=[0.05,0.25,0.5,1.0];snapStep=modes[(modes.indexOf(snapStep)+1)%modes.length];const lbl=snapStep===0.05?"✨ Serbest Mod (5cm — Sıfır Boşluk!)":(snapStep===0.25?"🧲 İnce Hassasiyet (25cm)":(snapStep===0.5?"🧲 Orta Grid (50cm)":"🧲 Blok Modu (1m)"));praise(lbl);refreshUIOnly();},
    toggleExtGlass:function(){if(!P)return;pushUndo();getFD().extGlass=!getFD().extGlass;save();rebuild3DScene();refreshUIOnly();},
    walkStairs:function(){
      if(!P)return;
      const nxt=curFloor<3?curFloor+1:curFloor-1;
      praise(`🚶 Merdivenden Kat ${nxt+1}'e geçiliyor...`);
      camAnim={y0:camTarget.y,y1:curFloor<3?4.5:-1.5,t:0,cb:()=>{
        curFloor=nxt;selectedUid=null;rebuild3DScene();refreshUIOnly();
      }};
    },
    collectIncome:function(){
      if(!P)return;
      const now=Date.now();
      if(P.lastIncome&&now-P.lastIncome<45000){
        praise(`⏳ Prestij geliri ${Math.ceil((45000-(now-P.lastIncome))/1000)} sn sonra tekrar hazır!`);return;
      }
      const sc=analyze(),gain=15000+sc.avg*350;
      P.lastIncome=now;P.budget+=gain;
      praise(`💰 Mimari Prestij Geliri: +${fmtTL(gain)} bütçene eklendi!`);
      save();refreshUIOnly();
    },
    side:function(m){sideMode=m;refreshUIOnly();},
    cat:function(c){cat=c;refreshUIOnly();},
    goalTab:function(t){goalTab=t;refreshUIOnly();},
    time:function(m){timeMode=m;applyLighting3D();rebuild3DScene();refreshUIOnly();},
    setCamTool:function(t){camTool=(camTool===t?'edit':t);praise(camTool==='orbit'?'🎥 360° Kamera Modu: Eşyalara takılmadan her yerden çevir!':(camTool==='pan'?'✋ Kaydır Modu: İstediğin odaya veya bahçeye kaydır!':'✨ Eşya Yerleştirme Modu'));refreshUIOnly();},
    zoom:function(d){camRadius=Math.max(3.5,Math.min(54,camRadius+d));updateCameraPos();renderNow();},
    orbitStep:function(){camTheta+=Math.PI/2;updateCameraPos();renderNow();},
    resetCam:function(){
      if(selectedUid&&!showAllFloors){
        const m=meshByUid.get(selectedUid);
        if(m){camTarget.x=m.position.x;camTarget.z=m.position.z;camRadius=10;updateCameraPos();renderNow();praise('🎯 Seçili eşyaya odaklandı!');return;}
      }
      camTarget={x:0,y:showAllFloors?4.4:1.0,z:1.2};camTheta=0.66;camPhi=0.92;camRadius=showAllFloors?34:26;camTool='edit';updateCameraPos();renderNow();refreshUIOnly();
    },
    wallCol:function(c){if(!P)return;pushUndo();getFD().wallCol=c;save();rebuild3DScene();refreshUIOnly();},
    floorTex:function(t){if(!P)return;pushUndo();getFD().floorTex=t;save();rebuild3DScene();refreshUIOnly();},
    selectUid:function(uid){selectedUid=uid;if(showAllFloors){showAllFloors=false;rebuild3DScene();}else updateSelectionRing();refreshUIOnly();},
    nudge:function(dx,dz){
      if(!P||!selectedUid)return;
      const fd=getFD(),it=fd.items.find(x=>x.uid===selectedUid),m=meshByUid.get(selectedUid);
      if(!it||!m)return;
      pushUndo();
      const step=snapStep;
      const isG=(curFloor===0&&fd.garden);
      const minX=isG?-18.5:(-ROOM_W/2-3.2),maxX=isG?18.5:(ROOM_W/2+3.2);
      const minZ=isG?-10.2:(-ROOM_D/2-0.2),maxZ=isG?18.8:(ROOM_D/2+3.2);
      it.x=Math.round(Math.max(minX,Math.min(maxX,it.x+dx*step))*100)/100;
      it.z=Math.round(Math.max(minZ,Math.min(maxZ,it.z+dz*step))*100)/100;
      m.position.set(it.x,0,it.z);
      const catIt=CATALOG.find(z=>z.id===it.id);
      if(catIt&&catIt.isWin)rebuild3DScene();
      else{updateSelectionRing();if(renderer)renderer.shadowMap.needsUpdate=true;renderNow();}
      save();refreshUIOnly();
    },
    addPresetRoom:function(prId){
      if(!P)return;
      if(showAllFloors)showAllFloors=false;
      const pr=PRESET_ROOMS.find(x=>x.id===prId);if(!pr)return;
      if(!P.free&&P.spent+pr.cost>P.budget){praise(`${pr.n} için ${fmtTL(pr.cost)} bütçe gerek! Görev veya Prestij Geliri topla!`);return;}
      pushUndo();
      const fd=getFD();
      const cx=(Math.floor(Math.random()*3)-1)*3.0;
      const cz=(Math.floor(Math.random()*2))*1.0;
      let lastUid=null;
      pr.items.forEach(it=>{
        const uid=Math.random().toString(36).slice(2,9);
        lastUid=uid;
        fd.items.push({
          uid,id:it.id,
          x:Math.max(-ROOM_W/2+1.2,Math.min(ROOM_W/2-1.2,cx+it.dx)),
          z:Math.max(-ROOM_D/2+1.2,Math.min(ROOM_D/2-1.2,cz+it.dz)),
          rot:it.rot||0,col:it.col
        });
      });
      selectedUid=lastUid;
      if(!P.free)P.spent+=pr.cost;
      praise(`🏠 ${pr.n} tek tıkla yerleştirildi!`);
      comment=`🌸 Doğa: '${pr.n} harika oturdu! Şimdi içindeki eşyaları dilediğin gibi kaydırıp rengini değiştirebilirsin!'`;
      checkGoals();save();rebuild3DScene(lastUid);refreshUIOnly();
    },
    add3D:function(id){
      if(!P)return;
      if(showAllFloors)showAllFloors=false;
      const f=CATALOG.find(x=>x.id===id);if(!f)return;
      if(!P.free&&P.spent+f.cost>P.budget){praise(`${f.n} için bütçen yetersiz (${fmtTL(f.cost)})! Görev veya Prestij Geliri topla!`);return;}
      pushUndo();
      const fd=getFD();
      const uid=Math.random().toString(36).slice(2,9);
      const isGarden=f.cat==='bahce'&&curFloor===0&&fd.garden;
      const isBalc=Boolean(f.isBalcony);
      const sx=(Math.floor(Math.random()*7)-3)*1.0;
      const sz=isGarden?(f.id==='car_modern'||f.id==='street_lamp'?16.2:10.0):(isBalc?(ROOM_D/2+1.0):((f.isWin||f.isCurtain)?(-ROOM_D/2):(Math.floor(Math.random()*5)-2)*1.0));
      fd.items.push({uid,id:f.id,x:sx,z:sz,rot:0,col:f.col});
      selectedUid=uid;
      if(!P.free)P.spent+=f.cost;
      if(f.cat==='sinema')comment=`🎬 Fatih: 'Sinema odamız efsane oluyor! Gece modunu açıp perdeye bak!'`;
      else if(f.isWin)comment=`🪟 Doğa: 'Camı koyduk — kamerayı dışarıya çevirince içerisi net görünüyor!'`;
      else if(f.isCurtain)comment=`🎀 Doğa: 'Perdeyi doğrudan pencerenin üstüne sürükle — camla sıfır çakışmayla oturuyor!'`;
      else if(f.isStair)comment=`🪜 Fatih: 'Merdiveni seçip "Merdivenden Kat Çık" tuşuna basabilirsin!'`;
      else if(f.cat==='aile')comment=`💛 Doğa: 'Minyatür ailemiz ve patili dostlarımızla ev şenlendi!'`;
      else praise(`✨ ${f.n} eklendi — 3D zeminde sürükleyip 36+ renkten seçebilirsin!`);
      checkGoals();save();rebuild3DScene(uid);refreshUIOnly();
    },
    rotSel:function(){
      if(!P||!selectedUid){praise("↻ Önce sahneden döndürmek istediğin 3D eşyaya dokun!");return;}
      const it=getFD().items.find(x=>x.uid===selectedUid);if(!it)return;
      pushUndo();it.rot=((it.rot||0)+1)%4;
      const m=meshByUid.get(selectedUid);if(m)m.rotation.y=it.rot*(Math.PI/2);
      const catIt=CATALOG.find(z=>z.id===it.id);
      if(catIt&&catIt.isWin)rebuild3DScene();
      else{if(renderer)renderer.shadowMap.needsUpdate=true;renderNow();}
      save();refreshUIOnly();
    },
    colSel:function(c){
      if(!P||!selectedUid)return;
      const it=getFD().items.find(x=>x.uid===selectedUid);if(!it)return;
      pushUndo();it.col=c;save();rebuild3DScene();refreshUIOnly();
    },
    cloneSel:function(){
      if(!P||!selectedUid)return;
      const fd=getFD(),it=fd.items.find(x=>x.uid===selectedUid),f=it&&CATALOG.find(z=>z.id===it.id);
      if(!it||!f)return;
      if(!P.free&&P.spent+f.cost>P.budget){praise("Bütçe yetersiz!");return;}
      pushUndo();
      const uid=Math.random().toString(36).slice(2,9);
      const isG=(curFloor===0&&fd.garden),maxX=isG?18.0:(ROOM_W/2+2.5);
      fd.items.push({uid,id:it.id,x:Math.min(maxX,it.x+1.5),z:it.z,rot:it.rot,col:it.col});
      selectedUid=uid;if(!P.free)P.spent+=f.cost;
      checkGoals();save();rebuild3DScene(uid);refreshUIOnly();
    },
    moveFloor:function(delta){
      if(!P||!selectedUid)return;
      const nf=curFloor+delta;if(nf<0||nf>3)return;
      const fd=getFD(),idx=fd.items.findIndex(x=>x.uid===selectedUid);if(idx<0)return;
      pushUndo();
      const it=fd.items.splice(idx,1)[0];
      const tIsG=(nf===0&&P.floors[0]&&P.floors[0].garden),tMinX=tIsG?-18.5:(-ROOM_W/2-3.2),tMaxX=tIsG?18.5:(ROOM_W/2+3.2),tMinZ=tIsG?-10.2:(-ROOM_D/2-0.2),tMaxZ=tIsG?18.8:(ROOM_D/2+3.2);
      it.x=Math.max(tMinX,Math.min(tMaxX,it.x));it.z=Math.max(tMinZ,Math.min(tMaxZ,it.z));
      P.floors[nf].items.push(it);
      curFloor=nf;praise(`✨ Kat ${nf+1}'e taşındı!`);
      checkGoals();save();rebuild3DScene(it.uid);refreshUIOnly();
    },
    delUid:function(uid){
      if(!P)return;
      const fd=getFD(),idx=fd.items.findIndex(x=>x.uid===uid);if(idx<0)return;
      pushUndo();
      const rem=fd.items.splice(idx,1)[0];
      const f=CATALOG.find(z=>z.id===rem.id);
      if(!P.free&&f)P.spent=Math.max(0,P.spent-f.cost);
      if(selectedUid===uid)selectedUid=null;
      praise(`🗑️ ${f?f.n:'Model'} kaldırıldı!`);
      save();rebuild3DScene();refreshUIOnly();
    },
    delSel:function(){if(selectedUid)window.ARCH4.delUid(selectedUid);},
    claimComm:function(){
      if(!P||!P.comm||!P.comm.done)return;
      P.budget+=P.comm.rew;P.commDone=(P.commDone||0)+1;
      praise(`🎉 Görev Tamamlandı! +${fmtTL(P.comm.rew)}`);
      P.comm=nextComm();checkGoals();save();refreshUIOnly();
    },
    skipComm:function(){if(!P)return;P.comm=nextComm();checkGoals();save();refreshUIOnly();},
    undo:function(){
      if(!undoStack.length){praise("Geri alınacak hamle yok!");return;}
      const prev=JSON.parse(undoStack.pop());
      P.floors=prev.floors;P.spent=prev.spent;if(typeof prev.budget==='number')P.budget=prev.budget;
      selectedUid=null;save();rebuild3DScene();refreshUIOnly();
    },
    exportPNG:function(){
      if(!renderer||!P){praise("📸 Önce bir 3D ev projesi seç!");return;}
      renderer.render(scene,camera);
      const a=document.createElement('a');
      a.download=`fatih-doga-3d-evimiz-kat${curFloor+1}.png`;
      a.href=renderer.domElement.toDataURL('image/png');
      a.click();
      praise("📸 3D Ev fotoğrafı indirildi!");
    }
  };

  function applyHdSaveAndSync(msg){
    try{
      sessionStorage.setItem('p3_auto_open','hayday3');
      if(msg)sessionStorage.setItem('p3_auto_msg',msg);
    }catch(e){}
    location.reload();
  }

  window.P3FIX={
    clearAlert:function(){lastFarmAlert='';renderFarmHelperBar();},
    quickExpand:function(which){
      try{
        const d=JSON.parse(localStorage.getItem('hd3_save_v3'));if(!d)return;
        if((d.coins||0)<25){praise("25 🪙 altın gerek!");return;}
        d.coins-=25;
        let msg='';
        if(which==='silo'){d.siloCap=(d.siloCap||45)+10;msg="🌾 Silo +10 genişletildi!";}
        else{d.barnCap=(d.barnCap||45)+10;msg="🏚️ Ambar +10 genişletildi!";}
        d.lastTick=Date.now();
        localStorage.setItem('hd3_save_v3',JSON.stringify(d));
        lastFarmAlert='';
        applyHdSaveAndSync(msg);
      }catch(e){}
    },
    dailyBonus:function(){
      try{
        const d=JSON.parse(localStorage.getItem('hd3_save_v3'));if(!d)return;
        const today=new Date().toDateString();
        if(d._p3BonusDay===today){praise("🎁 Bugünün vadi sandığını zaten açtın!");return;}
        d._p3BonusDay=today;d.coins=(d.coins||0)+120;d.gems=(d.gems||0)+2;
        d.water=Math.min(d.waterMax||12,(d.water||0)+5);d.lastTick=Date.now();
        localStorage.setItem('hd3_save_v3',JSON.stringify(d));
        applyHdSaveAndSync("🎁 Günlük Vadi Sandığı: +120 🪙, +2 💎 ve +5 💧 Su!");
      }catch(e){}
    }
  };

  /* --------------------------------------------------------------------------
     BÖLÜM 4: TÜM SİTE EKRAN GEÇİŞİ, ARKA PLAN SAYAÇ & MODAL TEMİZLİĞİ
     -------------------------------------------------------------------------- */
  const _prevOpen=window.openGame;
  const _prevGoHub=window.goHub;

  window.openGame=function(n){
    if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    stop3DLoop();
    document.querySelectorAll('.r70-modal-bg, .hd-modal-bg, #ek-modal-bg').forEach(m=>m.remove());
    function stopExtraMiniTimers(){
      const checks=[['view-simon','showSimonMenu'],['view-whack','showWhackMenu'],['view-cafe','showCafeMenu'],['view-math','showMathMenu']];
      checks.forEach(([vid,fn])=>{
        try{const el=document.getElementById(vid);if(el&&!el.classList.contains('hidden')&&typeof window[fn]==='function')window[fn]();}catch(e){}
      });
    }
    stopExtraMiniTimers();
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
    if(n==='arch4'){
      const el=document.getElementById('view-arch4');if(el)el.classList.remove('hidden');
      const hb=document.getElementById('homeBtn');if(hb)hb.classList.remove('hidden');
      window.scrollTo(0,0);
      window.ARCH4.open();
      return;
    }
    try{if(typeof _prevOpen==='function')_prevOpen(n);}catch(e){}
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>{
      if(s.id==='view-'+n)s.classList.remove('hidden');
      else s.classList.add('hidden');
    });
    const hb=document.getElementById('homeBtn');
    if(hb)hb.classList.toggle('hidden',n==='contract'||n==='hub');
    window.scrollTo(0,0);
    if(n==='hayday3'){patchFarmEngine();renderFarmHelperBar();}
  };

  window.goHub=function(){
    if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    const c=document.getElementById('view-contract');
    if(c&&!c.classList.contains('hidden'))return;
    stop3DLoop();
    document.querySelectorAll('.r70-modal-bg, .hd-modal-bg, #ek-modal-bg').forEach(m=>m.remove());
    try{if(typeof _prevGoHub==='function')_prevGoHub();}catch(e){}
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>{
      if(s.id==='view-hub')s.classList.remove('hidden');
      else s.classList.add('hidden');
    });
    const hb=document.getElementById('homeBtn');
    if(hb)hb.classList.add('hidden');
    window.scrollTo(0,0);
  };

  function sync3DSize(){
    const vp=document.getElementById('a3-vp'),v=document.getElementById('view-arch4');
    if(renderer&&camera&&vp&&v&&!v.classList.contains('hidden')){
      const w=vp.clientWidth||600,h=vp.clientHeight||420;
      camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);
    }
  }
  window.addEventListener('resize',()=>{sync3DSize();setTimeout(sync3DSize,180);});
  window.addEventListener('orientationchange',()=>{setTimeout(sync3DSize,260);});

  function bootPatch3(){
    polishSiteGlobals();
    patchFarmEngine();
    try{
      const autoOpen=sessionStorage.getItem('p3_auto_open');
      if(autoOpen){
        sessionStorage.removeItem('p3_auto_open');
        const msg=sessionStorage.getItem('p3_auto_msg');
        sessionStorage.removeItem('p3_auto_msg');
        setTimeout(()=>{
          if(typeof window.openGame==='function')window.openGame(autoOpen);
          if(msg)setTimeout(()=>praise(msg),180);
        },60);
      }
    }catch(e){}
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',bootPatch3);
  }else{
    bootPatch3();
  }
  setTimeout(patchFarmEngine,250);
})();

/* ============================================================================
   FATİH & DOĞA • ONLINE MULTIPLAYER ARENA (PeerJS • WebRTC • multi.js v1.0)
   - Sunucusuz, 4 Haneli Oda Kodlu Gerçek Zamanlı İkili Oyun Merkezi
   - OYUN 1: 💣 İki Kişilik Bomba İmha Ekibi (Zengin SVG Görsel Bomba + Gizli Kılavuz)
   - OYUN 2: 🕵️‍♂️ Gizli Ajan & Sabotajcı (16 Mekân, Gizli Roller, Blöf & Tahmin)
   - OYUN 3: 🎭 Pinokyo, Bahis & Çift Senaryo Düellosu (Bakırköy Metro + Absürt Seçenekler)
   ============================================================================ */
(function(){
  if(window.__DF_MULTI_V1__)return;
  window.__DF_MULTI_V1__=true;

  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};

  /* --------------------------------------------------------------------------
     1. PEERJS YÜKLEYİCİ
     -------------------------------------------------------------------------- */
  let peerReady=false,peerLoading=false;
  function loadPeerJS(cb){
    if(window.Peer){peerReady=true;cb();return;}
    if(peerLoading){setTimeout(()=>loadPeerJS(cb),150);return;}
    peerLoading=true;
    const urls=[
      'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
      'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
    ];
    let i=0;
    const next=()=>{
      if(i>=urls.length){peerLoading=false;cb(new Error('PeerJS yüklenemedi'));return;}
      const s=document.createElement('script');
      s.src=urls[i++];
      s.onload=()=>{peerReady=true;peerLoading=false;cb();};
      s.onerror=next;
      document.head.appendChild(s);
    };
    next();
  }

  /* --------------------------------------------------------------------------
     2. CSS STİLLERİ (NEON ARENA + BOMBA GÖRSELİ + MOBİL UYUMLU)
     -------------------------------------------------------------------------- */
  const css=`
    #view-multi1{background:linear-gradient(180deg,#090d16 0%,#121a2b 100%)!important;color:#e2e8f0!important;border:2px solid #334155!important;padding:12px 10px 30px!important}
    #view-multi1 .sec-head h2{color:#38bdf8!important;font-size:1.14rem}
    #view-multi1 .pill-btn{background:#1e293b;color:#f8fafc;border:1px solid #475569;min-height:36px}
    #view-multi1 .pill-btn:hover{background:#334155}
    .mp-app{max-width:960px;margin:0 auto;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;color:#e2e8f0}
    .mp-lobby{background:#0f172a;border:2px solid #334155;border-radius:18px;padding:18px;text-align:center;max-width:560px;margin:12px auto}
    .mp-code-big{font-size:2.2rem;font-weight:900;letter-spacing:8px;color:#fde047;background:#1e293b;border:2px dashed #f59e0b;border-radius:14px;padding:10px 18px;display:inline-block;margin:10px 0}
    .mp-inp{background:#1e293b;color:#f8fafc;border:2px solid #475569;border-radius:11px;padding:9px 12px;font-size:1rem;font-weight:800;text-align:center;width:160px;letter-spacing:4px}
    .mp-btn{background:#1e293b;color:#f8fafc;border:1.5px solid #475569;border-radius:11px;padding:9px 14px;font-size:.8rem;font-weight:800;min-height:38px;cursor:pointer;touch-action:manipulation}
    .mp-btn:hover{border-color:#38bdf8;background:#263449}
    .mp-btn.blue{background:linear-gradient(135deg,#0ea5e9,#0284c7);color:#fff;border-color:#38bdf8}
    .mp-btn.pink{background:linear-gradient(135deg,#ec4899,#db2777);color:#fff;border-color:#f472b6}
    .mp-btn.gold{background:linear-gradient(135deg,#f59e0b,#d97706);color:#0f172a;border-color:#fde047}
    .mp-btn.green{background:linear-gradient(135deg,#22c55e,#16a34a);color:#052e16;border-color:#4ade80}
    .mp-btn.red{background:linear-gradient(135deg,#ef4444,#b91c1c);color:#fff;border-color:#f87171}
    .mp-status{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:#0f172a;border:1.5px solid #334155;border-radius:14px;padding:8px 12px;margin-bottom:10px;font-size:.78rem}
    .mp-dot{width:10px;height:10px;border-radius:50%;display:inline-block;margin-right:6px;background:#22c55e;box-shadow:0 0 8px #22c55e}
    .mp-grid3{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin:12px 0}
    .mp-card{background:linear-gradient(145deg,#172033,#0f1624);border:2px solid #334155;border-radius:18px;padding:15px;text-align:left;cursor:pointer;color:#f1f5f9;display:flex;flex-direction:column;gap:8px;transition:transform .14s,border-color .15s;touch-action:manipulation}
    .mp-card:hover{border-color:#38bdf8;transform:translateY(-2px)}
    .mp-tag{display:inline-block;padding:3px 9px;border-radius:99px;font-size:.69rem;font-weight:800;background:rgba(56,189,248,.16);color:#38bdf8;border:1px solid rgba(56,189,248,.35);align-self:flex-start}
    .mp-panel{background:#111827;border:1.5px solid #2d3a4f;border-radius:16px;padding:13px}

    /* BOMBA İMHA STİLLERİ */
    .bm-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:#090d14;border:2px solid #ef4444;border-radius:14px;padding:10px 14px;margin-bottom:10px}
    .bm-timer{font-family:'Courier New',monospace;font-size:1.85rem;font-weight:900;color:#ef4444;text-shadow:0 0 12px rgba(239,68,68,.6);letter-spacing:2px}
    .bm-mods{display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:10px}
    .bm-mod{background:#161e2e;border:2px solid #475569;border-radius:15px;padding:11px;position:relative}
    .bm-mod.done{border-color:#22c55e;background:rgba(22,163,74,.12)}
    .bm-mod-led{position:absolute;top:10px;right:10px;width:13px;height:13px;border-radius:50%;background:#ef4444;box-shadow:0 0 8px #ef4444}
    .bm-mod.done .bm-mod-led{background:#22c55e;box-shadow:0 0 10px #22c55e}
    .bm-sym-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}
    .bm-sym-btn{background:#0f172a;border:2px solid #475569;border-radius:12px;padding:8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:74px;touch-action:manipulation}
    .bm-sym-btn:hover{border-color:#fbbf24}
    .bm-sym-btn.hit{border-color:#22c55e;background:rgba(34,197,94,.2)}
    .bm-manual{background:#fefce8;color:#1e293b;border:2px solid #ca8a04;border-radius:14px;padding:14px;font-size:.82rem;line-height:1.55}
    .bm-manual h4{color:#854d0e;margin:10px 0 5px;border-bottom:1px solid #fde047;padding-bottom:3px}

    /* GİZLİ AJAN & PİNOKYO STİLLERİ */
    .sp-secret{background:linear-gradient(135deg,#1e1b4b,#312e81);border:2px solid #818cf8;border-radius:16px;padding:15px;text-align:center;margin-bottom:12px}
    .sp-loc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:6px;margin-top:8px}
    .sp-loc{background:#1e293b;border:1.5px solid #334155;border-radius:10px;padding:7px;font-size:.73rem;font-weight:700;text-align:center;cursor:pointer;color:#e2e8f0;touch-action:manipulation}
    .sp-loc:hover{border-color:#fbbf24}
    .sp-loc.crossed{opacity:.38;text-decoration:line-through}
    .pk-box{background:#0f172a;border:1.5px solid #334155;border-radius:14px;padding:13px;margin-bottom:10px}
    .pk-opt{display:block;width:100%;text-align:left;background:#1e293b;color:#f8fafc;border:1.5px solid #475569;border-radius:10px;padding:9px 11px;margin-top:6px;font-size:.8rem;font-weight:700;cursor:pointer;touch-action:manipulation}
    .pk-opt:hover{border-color:#f472b6}
    .pk-opt.sel{background:#db2777;border-color:#f9a8d4;color:#fff}
    .pk-textarea{width:100%;min-height:95px;background:#0b111c;color:#f8fafc;border:1.5px solid #475569;border-radius:11px;padding:10px;font-size:.85rem;line-height:1.5;margin:8px 0}
    .mp-chat{display:flex;gap:6px;margin-top:10px}
    .mp-chat input{flex:1;background:#0f172a;color:#f8fafc;border:1.5px solid #334155;border-radius:10px;padding:8px 10px;font-size:.8rem}
  `;
  const stEl=document.createElement('style');
  stEl.id='df-multi-v1-css';
  stEl.textContent=css;
  document.head.appendChild(stEl);

  /* --------------------------------------------------------------------------
     3. HUB KUTUSU VE EKRAN ENJEKSİYONU
     -------------------------------------------------------------------------- */
  const hubGrid=document.getElementById('hub-grid')||document.querySelector('#view-hub .boxes-grid');
  if(hubGrid){
    let b=document.querySelector('.gift-box[onclick*="multi1"]');
    if(!b){
      b=document.createElement('button');
      b.type='button';
      b.className='gift-box';
      b.setAttribute('onclick',"openGame('multi1')");
      hubGrid.prepend(b);
    }
    b.innerHTML=`<div class="gift-icon">🌐</div><span class="gift-tag">ONLINE MULTIPLAYER • Oda Kodlu • 3 Oyun</span><h3>Fatih & Doğa Online Arena (2 Kişilik)</h3><p>4 haneli oda koduyla iki ayrı cihazdan anlık bağlan! 💣 Görsel Bomba İmha Ekibi, 🕵️‍♂️ Gizli Ajan & Sabotajcı ve 🎭 Pinokyo, Bahis & Çift Senaryo Düellosu!</p>`;
  }
  const host=document.getElementById('app-views')||document.querySelector('.container');
  if(host&&!document.getElementById('view-multi1')){
    host.insertAdjacentHTML('beforeend',`<section id="view-multi1" class="glass hidden"><div class="sec-head"><h2>🌐 Fatih & Doğa — Online Multiplayer Arena</h2><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="pill-btn" onclick="MP1.backToArena()">🎮 Oyun Seç</button><button type="button" class="pill-btn" onclick="MP1.disconnect()">🔌 Odadan Çık</button></div></div><div id="mp1-root" class="mp-app"></div></section>`);
  }

  /* --------------------------------------------------------------------------
     4. GÖRSEL BOMBA SEMBOLLERİ (ANLATMASI ÇOK KOMİK 12 ÖZEL SVG SEMBOL!)
     -------------------------------------------------------------------------- */
  const SYMBOLS=[
    {id:"eye",n:"Antenli Göz",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><path d="M6 24 Q24 8 42 24 Q24 40 6 24Z" fill="none" stroke="#38bdf8" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="#fbbf24"/><line x1="24" y1="6" x2="24" y2="14" stroke="#f472b6" stroke-width="3"/><circle cx="24" cy="5" r="3" fill="#f472b6"/></svg>`},
    {id:"spiral",n:"Çift Salyangoz",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><path d="M24 24 m-14 0 a14 14 0 1 0 28 0 a10 10 0 1 0 -20 0 a6 6 0 1 0 12 0" fill="none" stroke="#a855f7" stroke-width="3.2" stroke-linecap="round"/><line x1="8" y1="40" x2="40" y2="8" stroke="#fde047" stroke-width="2" stroke-dasharray="4,3"/></svg>`},
    {id:"trident",n:"Üç Dişli Çatal",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><path d="M24 42 V10 M12 12 V24 Q24 30 36 24 V12" fill="none" stroke="#ef4444" stroke-width="3.4" stroke-linecap="round"/><circle cx="12" cy="10" r="3" fill="#fde047"/><circle cx="36" cy="10" r="3" fill="#fde047"/></svg>`},
    {id:"hourglass",n:"Kırık Kum Saati",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><path d="M12 8 H36 L24 24 L36 40 H12 L24 24 Z" fill="none" stroke="#22c55e" stroke-width="3"/><line x1="8" y1="24" x2="40" y2="24" stroke="#ef4444" stroke-width="2.5"/></svg>`},
    {id:"crown",n:"Ters Taç",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><path d="M8 14 L16 34 L24 20 L32 34 L40 14 Z" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linejoin="round"/><circle cx="24" cy="39" r="3.5" fill="#38bdf8"/></svg>`},
    {id:"ufo",n:"Bacaklı Ufo",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><ellipse cx="24" cy="22" rx="16" ry="7" fill="none" stroke="#38bdf8" stroke-width="3"/><path d="M16 17 Q24 6 32 17" fill="none" stroke="#f472b6" stroke-width="2.5"/><line x1="16" y1="29" x2="11" y2="40" stroke="#fde047" stroke-width="2.5"/><line x1="24" y1="29" x2="24" y2="41" stroke="#fde047" stroke-width="2.5"/><line x1="32" y1="29" x2="37" y2="40" stroke="#fde047" stroke-width="2.5"/></svg>`},
    {id:"spider",n:"Kare Örümcek",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><rect x="15" y="15" width="18" height="18" fill="none" stroke="#f97316" stroke-width="3"/><line x1="6" y1="10" x2="15" y2="18" stroke="#cbd5e1" stroke-width="2.5"/><line x1="42" y1="10" x2="33" y2="18" stroke="#cbd5e1" stroke-width="2.5"/><line x1="6" y1="38" x2="15" y2="30" stroke="#cbd5e1" stroke-width="2.5"/><line x1="42" y1="38" x2="33" y2="30" stroke="#cbd5e1" stroke-width="2.5"/></svg>`},
    {id:"key",n:"Çift Başlı Anahtar",svg:`<svg width="46" height="46" viewBox="0 0 48 48"><circle cx="14" cy="24" r="7" fill="none" stroke="#fde047" stroke-width="3"/><circle cx="34" cy="24" r="7" fill="none" stroke="#fde047" stroke-width="3"/><line x1="21" y1="24" x2="27" y2="24" stroke="#ef4444" stroke-width="3.5"/><line x1="24" y1="14" x2="24" y2="34" stroke="#ef4444" stroke-width="3"/></svg>`}
  ];

  /* --------------------------------------------------------------------------
     5. GİZLİ AJAN MEKÂNLARI & ROLLERİ (16 MEKÂN)
     -------------------------------------------------------------------------- */
  const SPY_LOCS=[
    {n:"🚇 İstanbul Metrosu (M3 Bakırköy)",r1:"Vatman / Makinist",r2:"İlk Kez İstanbul'a Gelen Yolcu",qs:["Burada ayakta durmak mı daha zor oturmak mı?","İçerideki anons sesi sence nasıl?","Buraya günde kaç kişi girip çıkıyordur?"]},
    {n:"⛴️ Boğaz Vapuru",r1:"Çaycı",r2:"Martılara Simit Atan Yolcu",qs:["Burada rüzgar ne taraftan esiyor?","Elinde genelde sıcak bir şey olur mu?","Buranın en sevdiğin sesi ne?"]},
    {n:"💍 Lüks Düğün Salonu",r1:"Düğün Fotoğrafçısı",r2:"Takı Törenini Bekleyen Akraba",qs:["Burada müzik sesi ne kadar yüksek?","İnsanlar buraya gelirken ne giyer?","Burada en çok ne zaman alkış kopar?"]},
    {n:"🚀 Uzay İstasyonu",r1:"Kaptan Astronot",r2:"Yerçekimsiz Ortam Bilimcisi",qs:["Burada kahve içmek kolay mı?","Dışarıya baktığında ne görüyorsun?","Burada uyumak için neye ihtiyacın var?"]},
    {n:"🎭 Eski Tiyatro Kulisi",r1:"Başrol Oyuncusu",r2:"Suflör / Kostümcü",qs:["Burada en çok neden heyecanlanırsın?","Işıklar kapanınca ne oluyor?","Burada fısıldayarak mı konuşulur?"]},
    {n:"🎬 VIP Sinema Salonu",r1:"Mısır Yiyen Seyirci",r2:"Projeksiyon Görevlisi",qs:["Burada telefonun ışığını açsan ne olur?","Koltuklar ne kadar rahat?","Burada en çok hangi koku var?"]},
    {n:"🏥 Hastane Acil Servisi",r1:"Nöbetçi Doktor",r2:"Refakatçi",qs:["Burada gece yarısı bile ışıklar yanar mı?","İçerideki koku seni gerer mi?","Burada beklemek ne kadar sürer?"]},
    {n:"🏔️ Kar Altında Dağ Oteli",r1:"Şömine Başındaki Misafir",r2:"Resepsiyonist",qs:["Dışarı çıkarken üstüne ne alırsın?","Burada elektrik giderse ne yaparsın?","İçeride sıcak bir içecek var mı?"]},
    {n:"☕ Moda Sahil Kafesi",r1:"Barista",r2:"Pencere Kenarında Oturan Müşteri",qs:["Burada en çok hangi içecek sipariş edilir?","Arka planda nasıl bir müzik çalar?","Masalarda genelde neler durur?"]},
    {n:"🚢 Denizaltı",r1:"Sonar Operatörü",r2:"Denizaltı Kaptanı",qs:["Burada camdan dışarı bakabilir misin?","Klostrofobin olsa burada durabilir misin?","Burada en tehlikeli arıza nedir?"]},
    {n:"✈️ Uzun Mesafe Uçağı",r1:"Kabin Memuru",r2:"Cam Kenarı Yolcusu",qs:["Burada yemekler nasıl servis edilir?","Kemerini ne zaman bağlaman gerekir?","Kulaklık takmadan burada durulur mu?"]},
    {n:"🏛️ Antikacı & Müze",r1:"Müze Bekçisi",r2:"Tarih Meraklısı Ziyaretçi",qs:["Burada eşyalara dokunabilir misin?","En eski parça kaç yıllıktır?","Burada sessiz olmak şart mı?"]}
  ];

  /* --------------------------------------------------------------------------
     6. PİNOKYO, BAHİS & ÇİFT SENARYO DÜELLOSU VERİLERİ
     -------------------------------------------------------------------------- */
  const DILEMMAS=[
    {q:"Sabah 04:00'te kapı çaldı, kargocu sana konuşan bir papağan teslim etti. İlk tepkin ne olur?",opts:["Papağana hemen Türkçe küfür ve espri öğretirim","Kargocuyu yakalayıp 'Yanlış adres!' diye geri veririm","Balkondan salarım, özgür kalsın","İsim koyup beraber çay demlerim"]},
    {q:"Birlikte ıssız bir adaya düştük ama valizden sadece tek bir saçma eşya çıktı. Hangisi çıksa en çok işimize yarar?",opts:["Sınırsız şarjlı ama sadece 1990'lar pop çalan hoparlör","Dev bir şişme flamingo","İçinde 50 paket çekirdek olan çuval","Sadece sıcak su çıkaran seyyar çaydanlık"]},
    {q:"Restoranda yemek yerken garson yanlışlıkla masamıza 10.000 TL'lik dev bir ıstakoz tabağı getirdi. Ne yaparsın?",opts:["Hiç bozuntuya vermeden 'Aa evet bizimki!' deyip gömerim","Hemen garsonu çağırıp dürüstçe geri gönderirim","Fotoğrafını çekip story attıktan sonra geri gönderirim","Yan masaya 'Bizden size ikram' diye gönderirim"]},
    {q:"Zaman makinesi icat ettin ama sadece 5 dakikalığına geçmişe gidebiliyorsun. Nereye gidersin?",opts:["İlk tanıştığımız / konuştuğumuz ana gizlice bakmaya","2010 yılına gidip kendime Bitcoin al diye bağırmaya","Dinozorlarla selfie çekip dönmeye","Dün yediğim o efsane yemeği bir daha yemeye"]},
    {q:"Bir günlüğüne görünmez olsan ilk yapacağın şey ne olur?",opts:["Sevgilimin yanına gidip eşyalarını 2 santim kaydırıp delirtmek","Bedava uçağa binip Tokyo'ya uçmak","En sevdiğim kafenin mutfağına girip gizlice tatlı yemek","Sinemada en iyi koltuğa biletsiz oturmak"]},
    {q:"Birlikte korku filmi izlerken evin elektriği aniden kesildi! İlk kim ne yapar?",opts:["Telefonun fenerini yüzüme tutup diğerini korkuturum","Hiç kımıldamadan battaniyenin altına saklanırım","'Ben sigortaya bakayım' deyip cesurca kapıya yürürüm","'Kesin apartman yöneticisi faturayı ödemedi' diye söylenir dururum"]}
  ];

  const SCENARIOS=[
    {t:"🚇 Bakırköy Metrosu'nda İlk Buluşma!",p:"İlk defa İstanbul Bakırköy'e senin için geldim; elimde valizle metro istasyonundan çıkıp turnikelerde seni gördüğüm o ilk saniyede ne oldu? (Devamını yaz!)"},
    {t:"🌧️ Boğaz'da Ani Yağmur Baskını!",p:"Moda sahilinde yürürken bir anda bardaktan boşalırcasına yağmur başladı, şemsiyemiz yok ve ikimiz de sırılsıklam olduk. O an ne yaptık?"},
    {t:"🍳 İkili Mutfak Faciası!",p:"Birlikte romantik bir akşam yemeği yapalım dedik ama ocağın altını fazla açınca mutfağı duman bastı ve alarm çalmaya başladı... Devamını getir!"},
    {t:"🎬 Sinemada Yanlış Salon!",p:"Biletleri kontrol etmeden karanlık sinema salonuna daldık, mısırları açtık ama perde açıldığında hiç beklemediğimiz bambaşka bir film başladı..."},
    {t:"🗺️ Tokyo Metrosunda Kaybolduk!",p:"Yıllar sonra gerçekten Tokyo'ya gittik, Shinjuku istasyonunda yanlış trene bindik ve kapılar kapandığında..."},
    {t:"🐱 Missy & Kont'un Büyük Kaçışı!",p:"Gelecek evimizde akşam film izlerken Missy ile Kont mutfak kapısını açıp sofradaki her şeyi ele geçirdi... Ne yaptık?"}
  ];

  /* --------------------------------------------------------------------------
     7. PEERJS BAĞLANTI & DURUM YÖNETİMİ
     -------------------------------------------------------------------------- */
  let peer=null,conn=null,isHost=false,roomCode='',myName='Fatih',otherName='Doğa';
  let statusText='Bağlı değil',activeGame='menu';
  let chatLog=[];

  // Oyun 1: Bomba State
  let bomb=null,bombTimer=null;
  // Oyun 2: Gizli Ajan State
  let spy=null;
  // Oyun 3: Pinokyo & Senaryo State
  let pk=null;

  function send(obj){
    if(conn&&conn.open){try{conn.send(obj);}catch(e){}}
  }

  function handleData(d){
    if(!d||!d.type)return;
    if(d.type==='HELLO'){
      otherName=d.name||'Partner';
      praise(`🌐 ${otherName} odaya bağlandı!`);
      render();
    }else if(d.type==='CHAT'){
      chatLog.push({who:otherName,txt:d.txt});
      if(chatLog.length>20)chatLog.shift();
      render();
    }else if(d.type==='GOTO'){
      activeGame=d.game;
      if(d.state){
        if(d.game==='bomb')bomb=d.state;
        if(d.game==='spy')spy=d.state;
        if(d.game==='pinokyo')pk=d.state;
      }
      if(d.game==='bomb')startBombClock();else stopBombClock();
      render();
    }else if(d.type==='BOMB_SYNC'){
      bomb=d.state;
      if(bomb.status!=='playing')stopBombClock();
      render();
    }else if(d.type==='SPY_SYNC'){
      spy=d.state;render();
    }else if(d.type==='PK_SYNC'){
      pk=d.state;render();
    }
  }

  function setupConn(c){
    conn=c;
    conn.on('open',()=>{
      statusText='Bağlandı!';
      send({type:'HELLO',name:myName});
      praise('🎉 Bağlantı kuruldu! Artık birlikte oynayabilirsiniz!');
      render();
    });
    conn.on('data',handleData);
    conn.on('close',()=>{
      statusText='Bağlantı koptu';
      stopBombClock();
      praise('⚠️ Karşı tarafın bağlantısı kesildi.');
      render();
    });
  }

  /* --------------------------------------------------------------------------
     8. BOMBA İMHA MOTORU (GÖRSEL SVG + 3 MODÜL + KILAVUZ)
     -------------------------------------------------------------------------- */
  function createBombState(defuserIsHost,lvl){
    const serial='TR-'+Math.floor(10+Math.random()*89)+(Math.random()>0.5?'X':'K');
    const lastDigit=parseInt(serial.replace(/\D/g,'').slice(-1),10);
    const batteries=Math.floor(Math.random()*3)+1; // 1..3

    // Modül 1: 4 Renkli Kablo
    const wCols=[
      {id:'red',hex:'#ef4444',n:'Kırmızı'},
      {id:'blue',hex:'#3b82f6',n:'Mavi'},
      {id:'yellow',hex:'#eab308',n:'Sarı'},
      {id:'white',hex:'#f8fafc',n:'Beyaz'},
      {id:'purple',hex:'#a855f7',n:'Mor'}
    ];
    const wires=[];
    for(let i=0;i<4;i++)wires.push({...wCols[Math.floor(Math.random()*wCols.length)],cut:false,striped:Math.random()>0.65});
    // Kurala göre doğru kesilecek kablo (0..3)
    const redCount=wires.filter(w=>w.id==='red').length;
    const blueCount=wires.filter(w=>w.id==='blue').length;
    let wireAns=0;
    if(redCount>=2)wireAns=wires.map(w=>w.id).lastIndexOf('red');
    else if(wires[3].id==='yellow'&&redCount===0)wireAns=0;
    else if(blueCount===1)wireAns=wires.findIndex(w=>w.id==='blue');
    else if(lastDigit%2===0)wireAns=2;
    else wireAns=3;

    // Modül 2: 4 Tuhaf Sembol (Sırayla Basma)
    const pickedSyms=SYMBOLS.slice().sort(()=>Math.random()-0.5).slice(0,4);
    const orderRef=SYMBOLS.map(s=>s.id);
    const symOrder=pickedSyms.slice().sort((a,b)=>orderRef.indexOf(a.id)-orderRef.indexOf(b.id)).map(s=>s.id);

    // Modül 3: Büyük Buton (Renk + Yazı + Şekil)
    const bCols=[{id:'red',hex:'#dc2626',n:'Kırmızı'},{id:'blue',hex:'#2563eb',n:'Mavi'},{id:'yellow',hex:'#eab308',n:'Sarı'},{id:'green',hex:'#16a34a',n:'Yeşil'}];
    const bTexts=['PATLAT','TUT','BEKLE','BASMA'];
    const btnCol=bCols[Math.floor(Math.random()*bCols.length)];
    const btnText=bTexts[Math.floor(Math.random()*bTexts.length)];
    // Doğru aksiyon: 'tap' (Tek Bas) veya 'double' (Çift Bas) veya 'hold' (Basılı Tut)
    let btnAns='tap';
    if(btnCol.id==='red'&&btnText==='PATLAT')btnAns='tap';
    else if(batteries>=2&&btnText==='TUT')btnAns='hold';
    else if(btnCol.id==='blue'||btnText==='BEKLE')btnAns='double';
    else btnAns='hold';

    return {
      defuserIsHost,lvl,serial,batteries,
      timeLeft:lvl===1?180:(lvl===2?135:100),
      strikes:0,maxStrikes:3,status:'playing',
      m1:{wires,ans:wireAns,done:false},
      m2:{syms:pickedSyms.map(s=>s.id),order:symOrder,step:0,done:false},
      m3:{col:btnCol,text:btnText,ans:btnAns,done:false}
    };
  }

  function stopBombClock(){if(bombTimer){clearInterval(bombTimer);bombTimer=null;}}
  function startBombClock(){
    stopBombClock();
    bombTimer=setInterval(()=>{
      if(!bomb||bomb.status!=='playing'||activeGame!=='bomb'){stopBombClock();return;}
      if(isHost){
        bomb.timeLeft=Math.max(0,bomb.timeLeft-1);
        if(bomb.timeLeft<=0)bomb.status='boom';
        send({type:'BOMB_SYNC',state:bomb});
        render();
      }
    },1000);
  }

  function renderBombWiresSVG(m1){
    return `<svg viewBox="0 0 260 118" style="width:100%;background:#0b111c;border-radius:10px;border:1px solid #334155">
      <rect x="8" y="8" width="18" height="102" rx="4" fill="#334155"/>
      <rect x="234" y="8" width="18" height="102" rx="4" fill="#334155"/>
      ${m1.wires.map((w,i)=>{
        const y=22+i*24;
        const click=m1.done||w.cut?'':`onclick="MP1.bombCut(${i})"`;
        if(w.cut){
          return `<line x1="26" y1="${y}" x2="105" y2="${y-4}" stroke="${w.hex}" stroke-width="7" stroke-linecap="round"/>
                  <line x1="155" y1="${y+4}" x2="234" y2="${y}" stroke="${w.hex}" stroke-width="7" stroke-linecap="round"/>
                  <text x="130" y="${y+4}" text-anchor="middle" font-size="11" fill="#94a3b8">✂️ KESİLDİ</text>`;
        }
        return `<g style="cursor:pointer" ${click}>
          <path d="M26 ${y} Q130 ${y+(i%2?9:-9)} 234 ${y}" fill="none" stroke="${w.hex}" stroke-width="9" stroke-linecap="round"/>
          ${w.striped?`<path d="M26 ${y} Q130 ${y+(i%2?9:-9)} 234 ${y}" fill="none" stroke="#0f172a" stroke-width="4" stroke-dasharray="10,10"/>`:''}
          <circle cx="17" cy="${y}" r="4" fill="#94a3b8"/><circle cx="243" cy="${y}" r="4" fill="#94a3b8"/>
        </g>`;
      }).join('')}
    </svg>`;
  }

  /* --------------------------------------------------------------------------
     9. ARAYÜZ ÇİZİMİ
     -------------------------------------------------------------------------- */
  function render(){
    const root=document.getElementById('mp1-root');if(!root)return;

    // LOBİ EKRANI (Bağlı değilse)
    if(!conn||!conn.open){
      root.innerHTML=`<div class="mp-lobby">
        <div style="font-size:2.4rem;margin-bottom:4px">🌐</div>
        <h3 style="color:#38bdf8;margin-bottom:6px">2 Kişilik Online Oyun Odası (PeerJS)</h3>
        <p style="font-size:.82rem;color:#94a3b8;margin-bottom:12px">Biriniz <strong>Oda Kur</strong> deyip 4 haneli kodu söylesin, diğeriniz aynı kodu yazıp <strong>Katıl</strong> desin. Hiçbir hesap gerekmez!</p>
        <div style="margin-bottom:12px">
          <label style="font-size:.75rem;color:#94a3b8;display:block;margin-bottom:4px">Oyundaki Adın:</label>
          <input id="mp-name-inp" class="mp-inp" style="letter-spacing:1px;width:200px" value="${myName}" oninput="MP1.setName(this.value)"/>
        </div>
        ${roomCode?`<div><div style="font-size:.78rem;color:#fbbf24;font-weight:800">ODA KODUNUZ (Partnerine söyle):</div><div class="mp-code-big">${roomCode}</div><div style="font-size:.78rem;color:#94a3b8">⏳ ${statusText}</div></div>`:`
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px">
          <button type="button" class="mp-btn blue" onclick="MP1.createRoom()">✨ Yeni Oda Kur</button>
        </div>
        <div style="border-top:1px solid #334155;padding-top:14px">
          <div style="font-size:.78rem;color:#cbd5e1;margin-bottom:6px;font-weight:700">Veya Oda Koduyla Katıl:</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
            <input id="mp-join-inp" class="mp-inp" maxlength="4" placeholder="1234" inputmode="numeric"/>
            <button type="button" class="mp-btn pink" onclick="MP1.joinRoom()">🚀 Odaya Katıl</button>
          </div>
        </div>`}
      </div>`;
      return;
    }

    const bar=`<div class="mp-status">
      <div><span class="mp-dot"></span><strong>Oda #${roomCode}</strong> • ${myName} & ${otherName}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="mp-btn" style="padding:4px 9px;min-height:30px;font-size:.72rem" onclick="MP1.backToArena()">🎮 Oyun Menüsü</button>
      </div>
    </div>`;

    let body='';
    if(activeGame==='menu'){
      body=`<div style="text-align:center;margin-bottom:10px">
        <h3 style="color:#fbbf24">🎮 Birlikte Oynayacağınız Online Oyunu Seçin</h3>
        <p style="font-size:.8rem;color:#94a3b8">Herhangi biriniz seçtiğinde oyun ikinizin ekranında aynı anda açılır!</p>
      </div>
      <div class="mp-grid3">
        <button type="button" class="mp-card" onclick="MP1.startBomb(1)">
          <span class="mp-tag">GÖRSEL & SESLİ KOORDİNASYON</span>
          <strong style="font-size:1.02rem">💣 İki Kişilik Bomba İmha Ekibi</strong>
          <p style="font-size:.78rem;color:#94a3b8;margin:0">Biri görsel bombayı (çizgili kablolar, tuhaf semboller, dev buton) görür ama kılavuzu göremez; diğeri gizli kılavuzu görür! Anlatırken bolca güleceğiniz zamana karşı yarış!</p>
        </button>
        <button type="button" class="mp-card" onclick="MP1.startSpy()">
          <span class="mp-tag">BLÖF & GİZLİ ROL</span>
          <strong style="font-size:1.02rem">🕵️‍♂️ Gizli Ajan & Sabotajcı</strong>
          <p style="font-size:.78rem;color:#94a3b8;margin:0">12 farklı mekân! Biriniz mekânı biliyor, diğeriniz gizli Casus (mekânı bilmiyor ama biliyormuş gibi blöf yapıyor!). Sorularla birbirinizi açık etmeye çalışın!</p>
        </button>
        <button type="button" class="mp-card" onclick="MP1.startPinokyo('dilemma')">
          <span class="mp-tag">PİNOKYO + BAHİS + SENARYO</span>
          <strong style="font-size:1.02rem">🎭 Pinokyo, Bahis & Çift Senaryosu</strong>
          <p style="font-size:.78rem;color:#94a3b8;margin:0">Zorunlu absürt seçenekler, 2x/3x bahis, gizli 'Pinokyo Yalan Görevi' ve İstanbul Bakırköy metrosu dahil çift senaryosu tamamlama!</p>
        </button>
      </div>`;
    }else if(activeGame==='bomb'&&bomb){
      const amDefuser=(isHost&&bomb.defuserIsHost)||(!isHost&&!bomb.defuserIsHost);
      const mm=String(Math.floor(bomb.timeLeft/60)).padStart(2,'0');
      const ss=String(bomb.timeLeft%60).padStart(2,'0');
      const strikes='❌'.repeat(bomb.strikes)+'⚪'.repeat(Math.max(0,bomb.maxStrikes-bomb.strikes));

      if(bomb.status==='win'||bomb.status==='boom'){
        body=`<div style="text-align:center;padding:18px;border-radius:16px;background:${bomb.status==='win'?'rgba(34,197,94,.16)':'rgba(239,68,68,.18)'};border:2px solid ${bomb.status==='win'?'#22c55e':'#ef4444'}">
          <div style="font-size:3rem">${bomb.status==='win'?'🎉':'💥'}</div>
          <h3 style="color:${bomb.status==='win'?'#4ade80':'#fca5a5'}">${bomb.status==='win'?'BOMBA BAŞARIYLA İMHA EDİLDİ!':'BOOOM! BOMBA PATLADI!'}</h3>
          <p style="font-size:.85rem;color:#e2e8f0">${bomb.status==='win'?`Kalan süre: ${mm}:${ss} — Harika ekip çalışması!`:'Yanlış kablo veya süre doldu — tarifleri bir daha gözden geçirin! 😂'}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
            <button type="button" class="mp-btn gold" onclick="MP1.startBomb(${bomb.lvl},true)">🔄 Rolleri Değiş & Tekrar Oyna</button>
            <button type="button" class="mp-btn blue" onclick="MP1.startBomb(${Math.min(3,bomb.lvl+1)},false)">🔥 Daha Zor Bomba</button>
          </div>
        </div>`;
      }else if(amDefuser){
        body=`<div class="bm-top">
          <div><span style="font-size:.72rem;color:#94a3b8;display:block">SENİN ROLÜN: 💣 İMHA UZMANI (Kılavuzu göremezsin, tarif et!)</span><strong>Seri No: <span style="color:#fde047">${bomb.serial}</span> • Pil: ${'🔋'.repeat(bomb.batteries)}</strong></div>
          <div style="text-align:right"><div class="bm-timer">${mm}:${ss}</div><div style="font-size:.78rem">Hata: ${strikes}</div></div>
        </div>
        <div class="bm-mods">
          <div class="bm-mod ${bomb.m1.done?'done':''}">
            <div class="bm-mod-led"></div>
            <strong style="font-size:.84rem;color:#fbbf24">Modül 1: Renkli & Çizgili Kablolar</strong>
            <p style="font-size:.72rem;color:#94a3b8;margin:3px 0 6px">Kabloları yukarıdan aşağıya partnerine tarif et, kesilecek kabloya tıkla!</p>
            ${renderBombWiresSVG(bomb.m1)}
          </div>
          <div class="bm-mod ${bomb.m2.done?'done':''}">
            <div class="bm-mod-led"></div>
            <strong style="font-size:.84rem;color:#fbbf24">Modül 2: Tuhaf Semboller (Sırayla Bas)</strong>
            <p style="font-size:.72rem;color:#94a3b8;margin:3px 0 6px">Bu 4 şekli partnerine tarif et! Doğru sırayla 4'üne de bas (${bomb.m2.step}/4):</p>
            <div class="bm-sym-grid">${bomb.m2.syms.map(sid=>{
              const s=SYMBOLS.find(x=>x.id===sid);
              const hit=bomb.m2.order.indexOf(sid)<bomb.m2.step;
              return `<button type="button" class="bm-sym-btn ${hit?'hit':''}" onclick="MP1.bombSym('${sid}')">${s.svg}</button>`;
            }).join('')}</div>
          </div>
          <div class="bm-mod ${bomb.m3.done?'done':''}">
            <div class="bm-mod-led"></div>
            <strong style="font-size:.84rem;color:#fbbf24">Modül 3: Büyük Acil Buton</strong>
            <p style="font-size:.72rem;color:#94a3b8;margin:3px 0 8px">Butonun rengini, yazısını ve pil sayısını söyle; doğru aksiyonu seç:</p>
            <div style="text-align:center;margin:10px 0">
              <div style="display:inline-flex;align-items:center;justify-content:center;width:110px;height:110px;border-radius:50%;background:${bomb.m3.col.hex};border:5px solid #e2e8f0;color:#fff;font-weight:900;font-size:1rem;box-shadow:0 0 20px ${bomb.m3.col.hex}">${bomb.m3.text}</div>
            </div>
            <div style="display:flex;gap:5px;justify-content:center;flex-wrap:wrap">
              <button type="button" class="mp-btn" onclick="MP1.bombBtn('tap')">👆 Tek Bas</button>
              <button type="button" class="mp-btn" onclick="MP1.bombBtn('double')">✌️ Çift Bas</button>
              <button type="button" class="mp-btn" onclick="MP1.bombBtn('hold')">✋ Basılı Tut</button>
            </div>
          </div>
        </div>`;
      }else{
        body=`<div class="bm-top" style="border-color:#f59e0b">
          <div><span style="font-size:.72rem;color:#fbbf24;display:block">SENİN ROLÜN: 📖 GİZLİ KILAVUZ UZMANI (Bombayı göremezsin, yönlendir!)</span><strong>Partnerinin tariflerini dinle ve doğru komutu ver!</strong></div>
          <div style="text-align:right"><div class="bm-timer" style="color:#fbbf24">${mm}:${ss}</div><div style="font-size:.78rem">Hata: ${strikes}</div></div>
        </div>
        <div class="bm-manual">
          <h3 style="margin:0 0 6px;color:#713f12">📖 GİZLİ BOMBA İMHA KILAVUZU (v4.2)</h3>
          <h4>Modül 1: 4 Kablo Kesme Kuralları (Yukarıdan Aşağıya 1–4)</h4>
          <ol style="margin:4px 0 8px 18px;padding:0">
            <li>Eğer <strong>2 veya daha fazla Kırmızı</strong> kablo varsa → <strong>SON Kırmızı</strong> kabloyu kes!</li>
            <li>Değilse; <strong>4. (en alt) kablo Sarı</strong> ve hiç Kırmızı yoksa → <strong>1. (en üst)</strong> kabloyu kes!</li>
            <li>Değilse; tam <strong>1 tane Mavi</strong> kablo varsa → <strong>o Mavi</strong> kabloyu kes!</li>
            <li>Değilse; <strong>Seri No'nun son rakamı ÇİFT</strong> ise → <strong>3. kabloyu</strong> kes!</li>
            <li>Hiçbiri değilse → <strong>4. (en alt) kabloyu</strong> kes!</li>
          </ol>
          <h4>Modül 2: Tuhaf Semboller Basma Sırası (Yukarıdan Aşağıya Öncelik)</h4>
          <p style="margin:3px 0 6px">Partnerinin gördüğü 4 sembolü aşağıdaki listede bul ve <strong>en üsttekinden en alttakine doğru</strong> bastır:</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;margin-bottom:8px">
            ${SYMBOLS.map((s,idx)=>`<div style="background:#fff;border:1px solid #d4d4d8;border-radius:9px;padding:5px;display:flex;align-items:center;gap:6px;font-size:.74rem;font-weight:800"><span>${idx+1}.</span><div style="transform:scale(.68);width:32px;height:32px;display:flex;align-items:center;justify-content:center">${s.svg}</div><span>${s.n}</span></div>`).join('')}
          </div>
          <h4>Modül 3: Büyük Acil Buton Kuralları</h4>
          <ol style="margin:4px 0 0 18px;padding:0">
            <li>Buton <strong>Kırmızı</strong> ve üzerinde <strong>"PATLAT"</strong> yazıyorsa → <strong>TEK BAS!</strong></li>
            <li>Değilse; bombada <strong>2 veya daha fazla Pil 🔋</strong> varsa ve yazısı <strong>"TUT"</strong> ise → <strong>BASILI TUT!</strong></li>
            <li>Değilse; buton <strong>Mavi</strong> ise VEYA üzerinde <strong>"BEKLE"</strong> yazıyorsa → <strong>ÇİFT BAS!</strong></li>
            <li>Diğer tüm durumlarda → <strong>BASILI TUT!</strong></li>
          </ol>
        </div>`;
      }
    }else if(activeGame==='spy'&&spy){
      const amSpy=(isHost&&spy.spyIsHost)||(!isHost&&!spy.spyIsHost);
      const loc=SPY_LOCS[spy.locIdx];
      const myRole=amSpy?'🕵️‍♂️ GİZLİ CASUS (Mekânı bilmiyorsun!)':(isHost?loc.r1:loc.r2);
      body=`<div class="sp-secret">
        <div style="font-size:.75rem;color:#c7d2fe;font-weight:800">SENİN GİZLİ KARTIN (Sadece sen görüyorsun!)</div>
        <h3 style="color:${amSpy?'#f87171':'#fde047'};margin:6px 0">${amSpy?'🕵️‍♂️ SENSİN: GİZLİ CASUS!':'📍 MEKÂN: '+loc.n}</h3>
        <div style="font-size:.86rem;color:#f1f5f9">Rolün: <strong>${myRole}</strong></div>
        <p style="font-size:.76rem;color:#cbd5e1;margin:6px 0 0">${amSpy?'Biliyormuş gibi blöf yap! Partnerine zekice sorular sorup aşağıdan doğru mekânı tahmin etmeye çalış!':'Casus mekânı bilmiyor! Ona mekânı direkt söylemeden sorular sorup açığını yakala!'}</p>
      </div>
      ${spy.result?`<div style="padding:14px;border-radius:14px;background:rgba(34,197,94,.16);border:2px solid #22c55e;text-align:center;margin-bottom:10px">
        <h3 style="color:#4ade80">${spy.result}</h3>
        <p style="font-size:.82rem">Gerçek Mekân: <strong>${loc.n}</strong> • Casus: <strong>${spy.spyIsHost?(isHost?myName:otherName):(isHost?otherName:myName)}</strong></p>
        <button type="button" class="mp-btn gold" onclick="MP1.startSpy()">🔄 Yeni Mekân & Yeni Roller</button>
      </div>`:`
      <div class="mp-panel" style="margin-bottom:10px">
        <strong style="font-size:.8rem;color:#fbbf24">💡 Sorabileceğin Örnek Sorular (Sesli konuşarak sorun!):</strong>
        <ul style="font-size:.78rem;color:#cbd5e1;margin:6px 0 0 18px">
          ${loc.qs.map(q=>`<li>${q}</li>`).join('')}
        </ul>
      </div>
      <div class="mp-panel">
        <strong style="font-size:.8rem;color:#38bdf8">${amSpy?'🎯 Casus Tahmini: Mekânı çözdüysen tıkla ve kazan!':'🗺️ Olası Mekânlar (Elemek için tıkla):'}</strong>
        <div class="sp-loc-grid">${SPY_LOCS.map((l,idx)=>`<button type="button" class="sp-loc ${(spy.crossed||[]).includes(idx)?'crossed':''}" onclick="MP1.spyClickLoc(${idx},${amSpy})">${l.n}</button>`).join('')}</div>
      </div>`}`;
    }else if(activeGame==='pinokyo'&&pk){
      const modeTabs=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
        <button type="button" class="mp-btn ${pk.mode==='dilemma'?'pink':''}" onclick="MP1.startPinokyo('dilemma')">🤥 Pinokyo & Bahisli İkilem</button>
        <button type="button" class="mp-btn ${pk.mode==='scenario'?'blue':''}" onclick="MP1.startPinokyo('scenario')">🚇 Çift Senaryo Tamamlama</button>
      </div>`;
      if(pk.mode==='dilemma'){
        const d=DILEMMAS[pk.idx%DILEMMAS.length];
        const amAnswerer=(isHost&&pk.ansIsHost)||(!isHost&&!pk.ansIsHost);
        const myPinokyo=amAnswerer&&pk.isPinokyo;
        body=`${modeTabs}<div class="pk-box">
          <div style="display:flex;justify-content:space-between;font-size:.76rem;color:#fbbf24;font-weight:800;margin-bottom:6px">
            <span>Tur #${pk.idx+1} • ${amAnswerer?'🎤 CEVAPLAYAN SENSİN':'🔮 TAHMİN EDEN SENSİN'}</span>
            <span>Skor: ${myName} ${isHost?pk.s1:pk.s2} — ${otherName} ${isHost?pk.s2:pk.s1}</span>
          </div>
          ${myPinokyo?`<div style="background:rgba(239,68,68,.2);border:1.5px solid #ef4444;border-radius:10px;padding:8px;margin-bottom:8px;font-size:.78rem;color:#fecaca;font-weight:800">🤥 GİZLİ GÖREV (PİNOKYO TURU): Bu tur GERÇEK cevabını DEĞİL, en alakasız/komik şıkkı seç ve ciddi ciddi savun! Partnerin yalanını yakalayamazsa puan senin!</div>`:''}
          <h4 style="color:#f8fafc;margin:0 0 8px">${d.q}</h4>
          ${pk.revealed?`
            <div style="background:rgba(56,189,248,.14);border:1.5px solid #38bdf8;border-radius:12px;padding:11px;font-size:.82rem;line-height:1.55">
              <div>🎤 Cevaplayan seçti: <strong>${d.opts[pk.ansPick]}</strong> ${pk.isPinokyo?'<span style="color:#f87171">(🤥 PİNOKYO YALANIYDI!)</span>':'<span style="color:#4ade80">(😇 GERÇEK CEVAPTI!)</span>'}</div>
              <div>🔮 Tahmin eden seçti: <strong>${d.opts[pk.guessPick]}</strong> (Bahis: ${pk.bet}x ${pk.calledLie?'• 🤥 Yalan İhbarı Bastı!':''})</div>
              <div style="margin-top:6px;color:#fde047;font-weight:800">${pk.roundMsg}</div>
            </div>
            <button type="button" class="mp-btn gold" style="margin-top:10px;width:100%" onclick="MP1.pkNext()">➡️ Sıradaki Tur (Roller Değişir)</button>
          `:(amAnswerer?(pk.ansPick!==null?`<p style="color:#4ade80;font-weight:800">✅ Cevabını kilitledin! ${otherName} tahmin ediyor...</p>`:d.opts.map((o,i)=>`<button type="button" class="pk-opt" onclick="MP1.pkAnswer(${i})">${o}</button>`).join(''))
          :(pk.guessPick!==null?`<p style="color:#4ade80;font-weight:800">✅ Tahminini kilitledin! ${otherName} bekleniyor...</p>`:`
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;align-items:center">
              <span style="font-size:.74rem;color:#94a3b8">Bahis Çarpanı:</span>
              <button type="button" class="mp-btn ${pk.bet===1?'gold':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkBet(1)">1x Normal</button>
              <button type="button" class="mp-btn ${pk.bet===2?'gold':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkBet(2)">2x Eminim</button>
              <button type="button" class="mp-btn ${pk.bet===3?'pink':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkBet(3)">3x Ruh Eşiyiz!</button>
              <button type="button" class="mp-btn ${pk.calledLie?'red':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkToggleLie()">${pk.calledLie?'🤥 Yalan İhbarı AÇIK':'🤥 Pinokyo Şüphesi'}</button>
            </div>
            ${d.opts.map((o,i)=>`<button type="button" class="pk-opt" onclick="MP1.pkGuess(${i})">${o}</button>`).join('')}`))}
        </div>`;
      }else{
        const sc=SCENARIOS[pk.scIdx%SCENARIOS.length];
        const myTxt=isHost?pk.t1:pk.t2, othTxt=isHost?pk.t2:pk.t1;
        body=`${modeTabs}<div class="pk-box">
          <span class="mp-tag" style="margin-bottom:6px">${sc.t}</span>
          <p style="font-size:.86rem;color:#f1f5f9;line-height:1.55;margin:4px 0 8px">${sc.p}</p>
          ${pk.t1&&pk.t2?`
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0">
              <div style="background:#1e293b;border:1.5px solid #38bdf8;border-radius:12px;padding:10px"><strong style="color:#38bdf8">${isHost?myName:otherName} yazdı:</strong><p style="font-size:.82rem;margin:5px 0 0">${pk.t1}</p></div>
              <div style="background:#1e293b;border:1.5px solid #f472b6;border-radius:12px;padding:10px"><strong style="color:#f472b6">${isHost?otherName:myName} yazdı:</strong><p style="font-size:.82rem;margin:5px 0 0">${pk.t2}</p></div>
            </div>
            <button type="button" class="mp-btn gold" style="width:100%" onclick="MP1.pkNextScenario()">🚇 Sıradaki Çift Senaryosu →</button>
          `:(myTxt?`<p style="color:#4ade80;font-weight:800">✅ Senaryonu gönderdin! ${otherName} yazıyor...</p>`:`
            <textarea id="pk-sc-inp" class="pk-textarea" placeholder="Aklına gelen en tatlı veya en komik devamı yaz..."></textarea>
            <button type="button" class="mp-btn pink" style="width:100%" onclick="MP1.pkSendScenario()">💌 Senaryoyu Gönder & Karşılaştır</button>`)}
        </div>`;
      }
    }

    const chatBox=`<div style="margin-top:10px;background:#0b111c;border:1px solid #1e293b;border-radius:12px;padding:8px 10px">
      <div style="max-height:72px;overflow-y:auto;font-size:.74rem;color:#cbd5e1">${chatLog.length?chatLog.map(c=>`<div><strong style="color:#fbbf24">${c.who}:</strong> ${c.txt}</div>`).join(''):'<span style="color:#64748b">💬 Hızlı sohbet / tepki gönderebilirsin...</span>'}</div>
      <div class="mp-chat"><input id="mp-chat-inp" placeholder="Hızlı mesaj yaz..." onkeydown="if(event.key==='Enter')MP1.sendChat()"/><button type="button" class="mp-btn" style="padding:5px 10px;min-height:32px" onclick="MP1.sendChat()">Gönder</button></div>
    </div>`;

    root.innerHTML=`${bar}<div class="mp-panel">${body}</div>${chatBox}`;
  }

  /* --------------------------------------------------------------------------
     10. EYLEMLER (MP1 API)
     -------------------------------------------------------------------------- */
  window.MP1={
    open:function(){render();},
    setName:function(v){myName=v.trim()||'Oyuncu';},
    createRoom:function(){
      statusText='Oda açılıyor...';render();
      loadPeerJS(err=>{
        if(err){statusText='İnternet/PeerJS hatası!';render();return;}
        isHost=true;
        roomCode=String(Math.floor(1000+Math.random()*9000));
        statusText='Partnerinin katılması bekleniyor...';render();
        peer=new window.Peer('df-arena-'+roomCode,{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]}});
        peer.on('connection',setupConn);
        peer.on('error',e=>{statusText='Bağlantı hatası: '+e.type;roomCode='';render();});
      });
    },
    joinRoom:function(){
      const inp=document.getElementById('mp-join-inp');
      const code=inp?inp.value.trim():'';
      if(code.length!==4){praise('4 haneli oda kodunu yaz!');return;}
      roomCode=code;isHost=false;statusText='Odaya bağlanılıyor...';render();
      loadPeerJS(err=>{
        if(err){statusText='İnternet/PeerJS hatası!';render();return;}
        peer=new window.Peer(undefined,{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]}});
        peer.on('open',()=>{
          const c=peer.connect('df-arena-'+roomCode,{reliable:true});
          setupConn(c);
        });
        peer.on('error',e=>{statusText='Oda bulunamadı! Kodu kontrol et.';roomCode='';render();});
      });
    },
    disconnect:function(){
      stopBombClock();
      if(conn){try{conn.close();}catch(e){}}
      if(peer){try{peer.destroy();}catch(e){}}
      conn=null;peer=null;roomCode='';activeGame='menu';statusText='Bağlı değil';render();
    },
    backToArena:function(){
      stopBombClock();activeGame='menu';
      send({type:'GOTO',game:'menu'});render();
    },
    sendChat:function(){
      const inp=document.getElementById('mp-chat-inp');if(!inp||!inp.value.trim())return;
      const txt=inp.value.trim();inp.value='';
      chatLog.push({who:myName,txt});if(chatLog.length>20)chatLog.shift();
      send({type:'CHAT',txt});render();
    },

    /* BOMBA İMHA EYLEMLERİ */
    startBomb:function(lvl,swap){
      const defHost=swap?(bomb?!bomb.defuserIsHost:true):true;
      bomb=createBombState(defHost,lvl||1);
      activeGame='bomb';
      send({type:'GOTO',game:'bomb',state:bomb});
      startBombClock();render();
    },
    checkBombWin:function(){
      if(bomb.m1.done&&bomb.m2.done&&bomb.m3.done){bomb.status='win';stopBombClock();}
      else if(bomb.strikes>=bomb.maxStrikes){bomb.status='boom';stopBombClock();}
      send({type:'BOMB_SYNC',state:bomb});render();
    },
    bombCut:function(i){
      if(!bomb||bomb.status!=='playing'||bomb.m1.done)return;
      bomb.m1.wires[i].cut=true;
      if(i===bomb.m1.ans){bomb.m1.done=true;praise('✅ Modül 1 (Kablolar) imha edildi!');}
      else{bomb.strikes++;praise('❌ YANLIŞ KABLO! +1 Hata!');}
      MP1.checkBombWin();
    },
    bombSym:function(sid){
      if(!bomb||bomb.status!=='playing'||bomb.m2.done)return;
      if(bomb.m2.order[bomb.m2.step]===sid){
        bomb.m2.step++;
        if(bomb.m2.step>=4){bomb.m2.done=true;praise('✅ Modül 2 (Semboller) çözüldü!');}
      }else{bomb.strikes++;praise('❌ YANLIŞ SEMBOL SIRASI! +1 Hata!');}
      MP1.checkBombWin();
    },
    bombBtn:function(act){
      if(!bomb||bomb.status!=='playing'||bomb.m3.done)return;
      if(act===bomb.m3.ans){bomb.m3.done=true;praise('✅ Modül 3 (Acil Buton) çözüldü!');}
      else{bomb.strikes++;praise('❌ YANLIŞ BUTON AKSİYONU! +1 Hata!');}
      MP1.checkBombWin();
    },

    /* GİZLİ AJAN EYLEMLERİ */
    startSpy:function(){
      spy={locIdx:Math.floor(Math.random()*SPY_LOCS.length),spyIsHost:Math.random()>0.5,crossed:[],result:null};
      activeGame='spy';
      send({type:'GOTO',game:'spy',state:spy});render();
    },
    spyClickLoc:function(idx,amSpy){
      if(!spy||spy.result)return;
      if(amSpy){
        if(idx===spy.locIdx)spy.result='🕵️‍♂️ GİZLİ CASUS MEKÂNI DOĞRU TAHMİN EDİP KAZANDI!';
        else spy.result='🛡️ CASUS YANLIŞ MEKÂN SEÇTİ! DİĞER OYUNCU KAZANDI!';
        send({type:'SPY_SYNC',state:spy});render();
      }else{
        if(!spy.crossed)spy.crossed=[];
        if(spy.crossed.includes(idx))spy.crossed=spy.crossed.filter(x=>x!==idx);
        else spy.crossed.push(idx);
        render();
      }
    },

    /* PİNOKYO & SENARYO EYLEMLERİ */
    startPinokyo:function(mode){
      pk={
        mode:mode||'dilemma',idx:0,scIdx:0,s1:0,s2:0,
        ansIsHost:true,isPinokyo:Math.random()<0.45,
        ansPick:null,guessPick:null,bet:1,calledLie:false,revealed:false,roundMsg:'',
        t1:'',t2:''
      };
      activeGame='pinokyo';
      send({type:'GOTO',game:'pinokyo',state:pk});render();
    },
    pkBet:function(b){if(!pk)return;pk.bet=b;render();},
    pkToggleLie:function(){if(!pk)return;pk.calledLie=!pk.calledLie;render();},
    pkResolve:function(){
      if(pk.ansPick===null||pk.guessPick===null)return;
      pk.revealed=true;
      const pts=10*pk.bet;
      const guesserIsHost=!pk.ansIsHost;
      let winGuesser=false;
      if(pk.isPinokyo&&pk.calledLie){winGuesser=true;pk.roundMsg=`🤥 TAM İSABET! Pinokyo yalanı yakalandı! (+${pts*2} puan)`;}
      else if(pk.isPinokyo&&!pk.calledLie){winGuesser=false;pk.roundMsg=`😈 PİNOKYO KAZANDI! Yalanı yutturdu! (+${pts} puan)`;}
      else if(!pk.isPinokyo&&pk.ansPick===pk.guessPick){winGuesser=true;pk.roundMsg=`💖 RUH EŞİ TAHMİNİ! (+${pts} puan)`;}
      else{winGuesser=false;pk.roundMsg=`😂 TAHMİN TUTMADI! Savunma zamanı!`;}
      if(winGuesser){if(guesserIsHost)pk.s1+=pts;else pk.s2+=pts;}
      else{if(pk.ansIsHost)pk.s1+=pts;else pk.s2+=pts;}
    },
    pkAnswer:function(i){if(!pk)return;pk.ansPick=i;MP1.pkResolve();send({type:'PK_SYNC',state:pk});render();},
    pkGuess:function(i){if(!pk)return;pk.guessPick=i;MP1.pkResolve();send({type:'PK_SYNC',state:pk});render();},
    pkNext:function(){
      if(!pk)return;
      pk.idx++;pk.ansIsHost=!pk.ansIsHost;pk.isPinokyo=Math.random()<0.45;
      pk.ansPick=null;pk.guessPick=null;pk.bet=1;pk.calledLie=false;pk.revealed=false;pk.roundMsg='';
      send({type:'PK_SYNC',state:pk});render();
    },
    pkSendScenario:function(){
      const inp=document.getElementById('pk-sc-inp');if(!inp||!inp.value.trim())return;
      if(isHost)pk.t1=inp.value.trim();else pk.t2=inp.value.trim();
      send({type:'PK_SYNC',state:pk});render();
    },
    pkNextScenario:function(){
      if(!pk)return;
      pk.scIdx++;pk.t1='';pk.t2='';
      send({type:'PK_SYNC',state:pk});render();
    }
  };

  /* --------------------------------------------------------------------------
     11. SİTE EKRAN GEÇİŞ KÖPRÜSÜ
     -------------------------------------------------------------------------- */
  const _prevOpen=window.openGame;
  window.openGame=function(n){
    if(n==='multi1'){
      if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
      document.querySelectorAll('.r70-modal-bg, .hd-modal-bg, #ek-modal-bg').forEach(m=>m.remove());
      document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
      const el=document.getElementById('view-multi1');if(el)el.classList.remove('hidden');
      const hb=document.getElementById('homeBtn');if(hb)hb.classList.remove('hidden');
      window.scrollTo(0,0);
      window.MP1.open();
      return;
    }
    if(typeof _prevOpen==='function')_prevOpen(n);
  };
})();

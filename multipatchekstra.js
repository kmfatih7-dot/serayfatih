/* ============================================================================
   FATİH & DOĞA • ONLINE MULTIPLAYER v2.9.1 FİNAL YAYIN SÜRÜMÜ (multipatchekstra.js)
   index.html'de EN SONA (<script src="multipatch.js"></script> altına) eklenir.

   ORTA & ZOR DENGELİ 6 YENİ ONLINE OYUN (Toplam 16 Oyunluk Arena!):
   11. 💕 Birbirimizi Ne Kadar Tanıyoruz? (48 Soru • 4 Kategori • 2x Riskli Bahis +40/-20 • Seri)
   12. 🤥 2 Doğru 1 Yalan (20sn Hızlı / 35sn Orta • Jokersiz Saf Blöf • Hız Bonusu & Seri)
   13. 🏒 Neon Air Hockey PRO (Hızlı Buz / Pro Kaos Hareketli Tampon • Süper Şut & Mini Raket)
   14. 💣 Mayın Tarlası PRO (Orta 16x10/32 Mayın • Zor 20x12/52 Mayın Tek Can • Radarsız Saf Mantık)
   15. 🐍 Neon Yılan Arenası PRO (Duvarlı & Labirent • Hızlanan Tempo • Turbo Stamina • Ateş Biberi)
   16. 🔥💧 ATEŞ VE SU: TAPINAKTAN KAÇIŞ PRO (20 Sıfır-Softlock Seviye • 4 Biyom • Element Nabzı E •
       Gizli İpucu • Omuz Zıplaması • Kaygan Buz • Altın Anahtar • Muhafızlar • 3 Yıldız!)

   MOTOR & HATA KORUMA:
   • 60Hz Fixed-Timestep Fizik • WebRTC Backpressure • Lerp Enterpolasyon • Delta Input
   • Mayın Tarlası Sıfır-DOM-Rebuild İmleç Senkronu (MS_CUR) • Çift Tık/Tur Atlama Koruması
   • Kopma/Yeniden Bağlanma Host Duraklatma • Chat/Sekme Odak Kaybı Tuş Takılması Koruması
   ============================================================================ */
(function(){
  if(window.__DF_MULTI29_LOADED__)return;
  window.__DF_MULTI29_LOADED__=true;

  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normTr=s=>String(s||'').trim().toLocaleLowerCase('tr-TR').replace(/[.,!?;:"'()\-]/g,'').replace(/\s+/g,' ');

  /* --------------------------------------------------------------------------
     1. STİLLER
     -------------------------------------------------------------------------- */
  const css=`
    .m29-badge{display:inline-block;padding:2px 8px;border-radius:99px;font-size:.68rem;font-weight:900;background:linear-gradient(135deg,#ec4899,#f59e0b);color:#0f172a;margin-left:6px}
    .m29-card-new{border-color:#f59e0b!important;box-shadow:0 0 14px rgba(245,158,11,.15)}
    .m29-card-fw{border-color:#ef4444!important;background:linear-gradient(145deg,#2a1019,#0c1e33)!important;box-shadow:0 0 22px rgba(239,68,68,.26)}
    .m29-hdr{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid #1e293b}
    .m29-hdr h3{margin:0;font-size:1.03rem;color:#fde047}
    .m29-canvas-wrap{position:relative;width:100%;max-width:832px;margin:0 auto;border-radius:14px;overflow:hidden;border:2px solid #334155;background:#050a14;box-shadow:0 12px 32px rgba(0,0,0,.55)}
    .m29-canvas{display:block;width:100%;height:auto;touch-action:none}
    .m29-hud-bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;background:#0b111c;border:1.5px solid #334155;border-radius:11px;padding:7px 11px;margin-bottom:8px;font-size:.77rem;font-weight:800}
    .m29-dpad{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px}
    .m29-dpad button{min-width:46px;min-height:42px;border-radius:10px;background:#1e293b;color:#f8fafc;border:1.5px solid #475569;font-size:.96rem;font-weight:900;touch-action:manipulation;user-select:none;padding:0 10px}
    .m29-dpad button:active{background:#38bdf8;color:#0f172a}
    .m29-ms-wrap{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:4px}
    .m29-ms-grid{display:grid;gap:3px;max-width:720px;margin:8px auto;background:#090e1a;padding:6px;border-radius:12px;border:2px solid #334155;user-select:none}
    .m29-ms-grid.hard{min-width:520px;gap:2px}
    .m29-ms-cell{aspect-ratio:1;border-radius:5px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.82rem;cursor:pointer;position:relative;transition:transform .07s;border:1.5px solid #334155;background:linear-gradient(145deg,#253349,#172030);color:#f8fafc;min-width:22px}
    .m29-ms-grid.hard .m29-ms-cell{font-size:.72rem}
    .m29-ms-cell:hover{border-color:#38bdf8}
    .m29-ms-cell.open{background:#0b111c;border-color:#1e293b}
    .m29-ms-cell.mine{background:#7f1d1d;border-color:#ef4444}
    .m29-ms-cell.c-p1{box-shadow:inset 0 0 0 2.5px #38bdf8,0 0 8px rgba(56,189,248,.6)}
    .m29-ms-cell.c-p2{box-shadow:inset 0 0 0 2.5px #f472b6,0 0 8px rgba(244,114,182,.6)}
    .m29-ms-cell.c-both{box-shadow:inset 0 0 0 2.5px #fde047,0 0 10px rgba(253,224,71,.7)}
    .m29-lvl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:4px;margin:6px 0 8px}
    .m29-lvl-btn{background:#1e293b;color:#cbd5e1;border:1.5px solid #334155;border-radius:8px;padding:4px 2px;font-size:.69rem;font-weight:900;cursor:pointer;line-height:1.15}
    .m29-lvl-btn.ok{background:#14532d;color:#86efac;border-color:#22c55e}
    .m29-lvl-btn.cur{background:linear-gradient(135deg,#ef4444,#3b82f6)!important;color:#fff!important;border-color:#fde047!important}
    .m29-ttl-opt{display:block;width:100%;text-align:left;background:#1e293b;color:#f8fafc;border:2px solid #475569;border-radius:12px;padding:12px 14px;margin-top:8px;font-size:.88rem;font-weight:800;cursor:pointer;transition:border-color .14s}
    .m29-ttl-opt:hover:not(:disabled){border-color:#fbbf24;background:#263449}
    .m29-ttl-opt.lie{background:rgba(239,68,68,.22);border-color:#ef4444}
    .m29-ttl-opt.truth{background:rgba(34,197,94,.16);border-color:#22c55e}
    .m29-meter{height:10px;background:#1e293b;border-radius:99px;overflow:hidden;margin:6px 0}
    .m29-meter>div{height:100%;background:linear-gradient(90deg,#ec4899,#f59e0b,#22c55e);transition:width .35s}
    .m29-pill-row{display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
    .m29-cd-bar{display:inline-block;width:64px;height:8px;background:#1e293b;border-radius:99px;overflow:hidden;vertical-align:middle;margin-left:5px}
    .m29-cd-bar>div{height:100%;background:linear-gradient(90deg,#f59e0b,#4ade80);transition:width .1s}
    .m29-pause-bar{background:rgba(245,158,11,.15);border:1.5px solid #f59e0b;border-radius:10px;padding:7px 11px;margin-bottom:8px;font-size:.78rem;font-weight:800;color:#fde047;text-align:center}
    .m29-hint-box{background:rgba(250,204,21,.1);border:1px dashed #eab308;border-radius:9px;padding:6px 10px;margin-bottom:8px;font-size:.76rem;color:#fef08a;font-weight:700}
  `;
  const stEl=document.createElement('style');
  stEl.id='df-multi29-css';
  stEl.textContent=css;
  document.head.appendChild(stEl);

  /* --------------------------------------------------------------------------
     2. SES EFEKTİ MOTORU (THROTTLED)
     -------------------------------------------------------------------------- */
  let actx=null,lastSfxMs={};
  function sfx(k){
    try{
      const now=Date.now();
      if(lastSfxMs[k]&&now-lastSfxMs[k]<45)return;
      lastSfxMs[k]=now;
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      if(!actx)actx=new AC();
      if(actx.state==='suspended')actx.resume();
      const t=actx.currentTime;
      const play=(f,d,tp,v,dl)=>{
        const o=actx.createOscillator(),g=actx.createGain();
        o.type=tp||'sine';o.frequency.setValueAtTime(f,t+(dl||0));
        g.gain.setValueAtTime(v||0.06,t+(dl||0));
        g.gain.exponentialRampToValueAtTime(0.0008,t+(dl||0)+d);
        o.connect(g);g.connect(actx.destination);
        o.start(t+(dl||0));o.stop(t+(dl||0)+d+0.02);
      };
      if(k==='hit')play(420,0.06,'triangle',0.07,0);
      else if(k==='wall')play(240,0.05,'sine',0.05,0);
      else if(k==='goal'){play(523,0.12,'triangle',0.09,0);play(659,0.12,'triangle',0.09,0.1);play(784,0.22,'triangle',0.1,0.2);}
      else if(k==='gem'){play(880,0.07,'sine',0.06,0);play(1174,0.1,'sine',0.06,0.06);}
      else if(k==='key'){play(660,0.08,'triangle',0.08,0);play(990,0.1,'triangle',0.08,0.07);play(1320,0.16,'triangle',0.08,0.14);}
      else if(k==='power'){play(520,0.07,'sawtooth',0.05,0);play(780,0.11,'triangle',0.06,0.06);}
      else if(k==='jump')play(340,0.09,'sine',0.04,0);
      else if(k==='bounce'){play(300,0.08,'triangle',0.07,0);play(620,0.14,'triangle',0.07,0.06);}
      else if(k==='portal'){play(600,0.12,'sine',0.06,0);play(900,0.14,'sine',0.06,0.08);}
      else if(k==='die'){play(190,0.16,'sawtooth',0.08,0);play(110,0.25,'sawtooth',0.08,0.12);}
      else if(k==='win'){play(523,0.1,'triangle',0.08,0);play(659,0.1,'triangle',0.08,0.09);play(784,0.12,'triangle',0.08,0.18);play(1046,0.25,'triangle',0.09,0.28);}
      else if(k==='click')play(520,0.04,'sine',0.04,0);
    }catch(e){}
  }

  /* --------------------------------------------------------------------------
     3. PEERJS & MP1 UYUMLULUK KÖPRÜSÜ + ZERO-LAG AĞ KORUMASI
     -------------------------------------------------------------------------- */
  let liveConn=null,m29IsHost=false,m29MyName='Fatih',m29OtherName='Doğa';
  let m29Game=null,m29Paused=false;
  let rafId=null,snakeTimer=null,syncInterval=null,ttlTimer=null,msTimer=null;
  let keys={},actLockMs=0;
  let lastGuestInpStr='',lastGuestInpMs=0;

  function isLive(){
    if(!liveConn||!liveConn.open)return false;
    try{if(liveConn.dataChannel&&liveConn.dataChannel.readyState!=='open')return false;}catch(e){}
    return true;
  }
  function canSendFast(){
    if(!isLive())return false;
    try{if(liveConn.dataChannel&&liveConn.dataChannel.bufferedAmount>24576)return false;}catch(e){}
    return true;
  }
  function sendM29(payload,fast){
    if(fast?!canSendFast():!isLive())return false;
    try{liveConn.send(Object.assign({type:'M29'},payload));return true;}catch(e){return false;}
  }
  function throttleOk(ms){
    const now=Date.now();
    if(now-actLockMs<(ms||200))return false;
    actLockMs=now;return true;
  }
  function clearKeys(){
    keys={};
    if(hkMouse)hkMouse.active=false;
    if(m29Game==='snake'&&sn&&!m29IsHost)sendM29({kind:'SN_BOOST',on:false},true);
  }
  function stopLoops(){
    if(rafId){cancelAnimationFrame(rafId);rafId=null;}
    if(snakeTimer){clearTimeout(snakeTimer);snakeTimer=null;}
    if(syncInterval){clearInterval(syncInterval);syncInterval=null;}
    if(ttlTimer){clearInterval(ttlTimer);ttlTimer=null;}
    if(msTimer){clearInterval(msTimer);msTimer=null;}
    clearKeys();
  }
  function closeM29Local(){
    stopLoops();
    m29Game=null;m29Paused=false;
    const p=document.getElementById('m29-panel');if(p)p.remove();
    const mpPanel=document.querySelector('#mp1-root > .mp-panel');
    if(mpPanel)mpPanel.style.display='';
  }

  function pushM29FullSync(){
    if(!m29IsHost||!m29Game||!isLive())return;
    if(m29Game==='know'&&know)sendM29({kind:'OPEN',game:'know',state:know});
    else if(m29Game==='ttl'&&ttl)sendM29({kind:'OPEN',game:'ttl',state:ttl});
    else if(m29Game==='hockey'&&hk)sendM29({kind:'OPEN',game:'hockey',mode:hk.mode,s1:hk.s1,s2:hk.s2,win:hk.win});
    else if(m29Game==='mines'&&ms)sendM29({kind:'OPEN',game:'mines',state:ms});
    else if(m29Game==='snake'&&sn)sendM29({kind:'OPEN',game:'snake',state:sn});
    else if(m29Game==='fw'&&fw)sendM29({kind:'OPEN',game:'fw',lvlIdx:fw.lvlIdx,fireIsHost:fw.fireIsHost,stars:fwStars,deaths:fw.deaths});
  }

  function resumeActiveM29Loops(){
    if(!m29Game)return;
    if(m29Game==='ttl'&&ttl&&ttl.phase==='guess')startTtlClock();
    else if(m29Game==='hockey'&&hk)startHockeyLoop();
    else if(m29Game==='mines'&&ms&&ms.status==='play')startMsClock();
    else if(m29Game==='snake'&&sn)startSnakeLoop();
    else if(m29Game==='fw'&&fw)startFwLoop();
  }

  function hookConn(c){
    if(!c||c.__m29Hooked)return;
    c.__m29Hooked=true;
    liveConn=c;
    c.on('open',()=>{
      liveConn=c;m29Paused=false;
      const ni=document.getElementById('mp-name-inp');
      if(ni&&ni.value.trim())m29MyName=ni.value.trim().slice(0,24);
      setTimeout(()=>{
        sendM29({kind:'HELLO29',name:m29MyName});
        if(m29IsHost&&m29Game){
          pushM29FullSync();renderM29();
          praise('🔄 Partner yeniden bağlandı — oyun kaldığı yerden devam ediyor!');
        }
      },180);
    });
    c.on('data',d=>{
      if(!d)return;
      if(d.type==='HELLO'&&d.name){
        m29OtherName=String(d.name).slice(0,24);
        if(m29IsHost&&m29Game)setTimeout(pushM29FullSync,120);
      }else if(d.type==='REQ_FULL_SYNC'){
        if(m29IsHost&&m29Game)setTimeout(pushM29FullSync,120);
      }else if(d.type==='FULL_SYNC'){
        if(d.hostName)m29OtherName=String(d.hostName).slice(0,24);
        if(d.activeGame&&d.activeGame!=='menu'&&m29Game)closeM29Local();
        else if(!m29IsHost&&m29Game)setTimeout(()=>patchArenaUI(),40);
      }else if(d.type==='GOTO'&&d.game&&d.game!=='menu'){
        if(m29Game)closeM29Local();
      }else if(d.type==='M29'){
        handleM29(d);
      }
    });
    c.on('close',()=>{
      if(liveConn!==c)return;
      liveConn=null;
      if(m29IsHost&&m29Game){stopLoops();m29Paused=true;renderM29();}
      else closeM29Local();
    });
    c.on('error',()=>{if(liveConn===c&&m29Game)clearKeys();});
  }

  function wrapPeerClass(OrigPeer){
    if(!OrigPeer||OrigPeer.__m29Wrapped)return OrigPeer;
    function WrappedPeer(id,opts){
      m29IsHost=Boolean(id&&String(id).startsWith('df-arena-'));
      const enhancedOpts=Object.assign({},opts||{});
      enhancedOpts.config=Object.assign({},enhancedOpts.config||{},{
        iceServers:[
          {urls:'stun:stun.l.google.com:19302'},
          {urls:'stun:stun1.l.google.com:19302'},
          {urls:'stun:stun2.l.google.com:19302'},
          {urls:'stun:stun3.l.google.com:19302'},
          {urls:'stun:stun4.l.google.com:19302'}
        ]
      });
      const p=(id===undefined)?new OrigPeer(undefined,enhancedOpts):new OrigPeer(id,enhancedOpts);
      const origOn=p.on.bind(p);
      p.on=function(ev,fn){
        if(ev==='connection'){
          return origOn(ev,function(c){m29IsHost=true;hookConn(c);return fn.apply(this,arguments);});
        }
        return origOn(ev,fn);
      };
      const origConnect=p.connect.bind(p);
      p.connect=function(){
        m29IsHost=false;
        const c=origConnect.apply(this,arguments);
        hookConn(c);return c;
      };
      return p;
    }
    WrappedPeer.prototype=OrigPeer.prototype;
    try{Object.setPrototypeOf(WrappedPeer,OrigPeer);}catch(e){}
    WrappedPeer.__m29Wrapped=true;
    return WrappedPeer;
  }

  (function installPeerInterceptor(){
    if(window.Peer){window.Peer=wrapPeerClass(window.Peer);}
    else{
      let _peerVal=undefined;
      try{
        Object.defineProperty(window,'Peer',{
          configurable:true,enumerable:true,
          get(){return _peerVal;},
          set(v){_peerVal=wrapPeerClass(v);}
        });
      }catch(e){}
    }
  })();

  window.addEventListener('blur',clearKeys);
  document.addEventListener('focusin',e=>{
    if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))clearKeys();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){clearKeys();}
    else if(m29Game){
      if(!m29IsHost&&isLive())sendM29({kind:'REQ_SYNC'});
      else if(m29IsHost&&isLive()&&!m29Paused)resumeActiveM29Loops();
    }
  });
  document.addEventListener('input',e=>{
    if(e.target&&e.target.id==='mp-name-inp'){
      m29MyName=String(e.target.value||'').trim().slice(0,24)||'Oyuncu';
    }
  });

  /* --------------------------------------------------------------------------
     4. VERİLER
     -------------------------------------------------------------------------- */
  const KNOW_CATS={"romantik": ["İlk buluşmamızda / konuşmamızda onda en çok dikkat çeken şey neydi?", "Gelecekteki evimizde olmazsa olmaz dediği köşe/oda hangisidir?", "İkimizin birlikte yapmasını en çok istediği aktivite nedir?", "Sence onu en çok mutlu eden küçük jestin hangisidir?", "Birlikte gideceğimiz ilk yurt dışı hayal şehri neresidir?", "Hediye almayı en çok sevdiği şey türü nedir?", "Bir evcil hayvan sahiplense ona ne isim koymak isterdi?", "Onu tek bir kelime veya emojiyle özetlesen ne dersin?", "Sence onun sana en çok yakıştırdığı iltifat veya hitap nedir?", "Yağmurlu bir Pazar akşamı ikimiz için en ideal plan nedir?", "Sence ilişkide en çok değer verdiği şey (güven, mizah, ilgi...) nedir?", "Birlikte izleyip en çok sevdiğimiz dizi/film hangisidir?", "Sence seninle ilgili en çok sevdiği huyun nedir?", "10 yıl sonra ikimizi nerede ve ne yaparken hayal ediyor?", "Moralin bozukken seni güldürmek için ilk ne yapar?", "Birlikte kuracağımız hayali bir kafeye ne isim verirdi?"], "komik": ["Sabah uyanınca yaptığı ilk şey nedir?", "Canı gece 02:00'de bir şey çekse ilk ne ister?", "En sevdiği fast-food / sokak lezzeti nedir?", "Korku filmi izlerken nasıl tepki verir?", "En büyük gizli yeteneği veya garip alışkanlığı nedir?", "Telefonunda en çok vakit geçirdiği uygulama hangisidir?", "Alışverişte en çok neye para harcar?", "En çok güldüğü şaka / mizah tarzı nedir?", "Bir adaya düşse yanına alacağı ilk 1 saçma eşya ne olurdu?", "En sevdiği atıştırmalık (cips, çikolata, çekirdek...) nedir?", "Yolculukta cam kenarı mı koridor mu, uyur mu müzik mi dinler?", "Bir restoranda menüye bakınca genelde ne sipariş eder?", "Yemek yaparken en iyi yaptığı şey nedir?", "Pazar günü hiçbir işi olmasa günü nasıl geçirir?", "En çok hangi konuda inatçıdır?", "Uyumadan önce mutlaka yaptığı bir alışkanlığı nedir?"], "derin": ["En sevdiği yemek nedir?", "En sevdiği tatlı hangisidir?", "En sevdiği içecek (sıcak veya soğuk) nedir?", "En sevdiği renk hangisidir?", "En sevdiği mevsim hangisidir?", "Sinirlendiğinde veya gerildiğinde ilk tepkisi ne olur?", "En çok korktuğu ya da tiksindiği şey nedir?", "Çocukken olmak istediği meslek neydi?", "Bir süper gücü olsa hangisini seçerdi?", "En sevdiği koku (parfüm, yağmur, kahve, fırın...)?", "Deniz tatili mi, dağ/yayla tatili mi, şehir gezisi mi seçer?", "Sence onun en güçlü karakter özelliği nedir?", "Hangi konuda çok çabuk heyecanlanır?", "En çok özlediği çocukluk anısı veya dönemi nedir?", "En sevdiği günün saati (sabah, gün batımı, gece yarısı...) hangisi?", "Moralini en hızlı ne düzeltir?"]};
  const ALL_KNOW=[...KNOW_CATS.romantik,...KNOW_CATS.komik,...KNOW_CATS.derin];
  const TTL_IDEAS=["🎒 Çocukluk anısı veya ilkokul olayı", "✈️ Seyahat / tatil / kaybolma hikâyesi", "🍕 Yemek / mutfak / garip damak tadı", "🎬 Dizi / film / ünlü karşılaşması", "🐾 Hayvanlarla ilgili komik bir olay", "😳 Gizli bir alışkanlık veya tuhaf fobi", "🎓 Okul / sınav / öğretmen anısı", "📱 Telefon / sosyal medya / yanlış mesaj vakası"];
  const FW_LEVELS=[{"name": "1. Tapınak Girişi", "hint": "Ateş Lavdan, Su Sudan geçer! Birbirinizin kafasından omuz zıplaması yapabilir, E/Shift ile element nabzı atabilirsiniz.", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#...........r.b......E.O.#", "#....#####################", "#........................#", "#........................#", "#####....................#", "#........b.....r.........#", "########WWWW##LLLL##.....#", "#........................#", "#....................#####", "#.......r.......b........#", "#.F.U....................#", "#######LLLL####WWWW#######"], "buttons": [{"id": "b1", "gx": 18, "gy": 9, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 8, "gy": 4, "col": "purple", "target": "g1"}], "gates": [{"id": "g1", "gx": 16, "gy": 2, "w": 1, "h": 3, "col": "gold"}], "plats": [], "crates": [], "portals": [], "theme": "stone", "par": 37, "enemies": [], "hasKey": false}, {"name": "2. İkiz Kapılar", "hint": "Biri sarı düğmeye basıp alt kapıyı açsın; geçen kişi diğer taraftaki sarı düğmeye basıp arkadaşını alsın, sonra üst şalteri indirin!", "map": ["##########################", "#........................#", "#........................#", "#.E.O......r.b...........#", "###################......#", "#...................####.#", "#............r...........#", "#....#######LLLL##########", "#........................#", "#####....................#", "#...........b............#", "###########WWWW######....#", "#........................#", "#........r.....b.....#####", "#.F.U....................#", "########LLLL##WWWW########"], "buttons": [{"id": "b1", "gx": 6, "gy": 10, "col": "gold", "target": "g1"}, {"id": "b1_out", "gx": 21, "gy": 10, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 22, "gy": 6, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 17, "gy": 8, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 9, "gy": 1, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [], "portals": [], "theme": "stone", "par": 41, "enemies": [], "hasKey": false}, {"name": "3. Zehirli Vadi", "hint": "☣️ Asitten kaçın, 🔑 Altın Anahtarı alın ve üst kattaki Gölge Küresinin üstünden zıplayın!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#......K.................#", "#..........r......b..E.O.#", "#....#####AAA#############", "#........................#", "#####....................#", "#........................#", "#.......b................#", "#######WWWW###....###....#", "#........................#", "#......r......b.......####", "#.F.U....................#", "######AAAA###AAAA##LLLL###"], "buttons": [{"id": "b1", "gx": 3, "gy": 10, "col": "green", "target": "p1"}], "levers": [{"id": "l1", "gx": 19, "gy": 10, "col": "gold", "target": "g1"}], "gates": [{"id": "g1", "gx": 16, "gy": 3, "w": 1, "h": 3, "col": "gold"}], "plats": [{"id": "p1", "x1": 14, "y1": 11, "x2": 15, "y2": 11, "w": 3, "speed": 0.07, "need": "p1"}], "crates": [], "portals": [], "theme": "stone", "par": 45, "enemies": [{"x1": 6, "y1": 5, "x2": 14, "y2": 5, "speed": 0.0207, "kind": "orb"}], "hasKey": true}, {"name": "4. Taş Sandık Sırrı", "hint": "Taş sandığı (📦) itip sarı düğmenin üstüne bırakın ki üst kapı sürekli açık kalsın!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#........................#", "#...............b....E.O.#", "#....###AAAA##############", "#........................#", "#####....................#", "#........................#", "#...........r............#", "####################.....#", "#........................#", "#..........r.....b...#####", "#.F.U....................#", "##########LLLL##WWWW######"], "buttons": [{"id": "b1", "gx": 17, "gy": 10, "col": "gold", "target": "g1"}], "levers": [], "gates": [{"id": "g1", "gx": 18, "gy": 3, "w": 1, "h": 3, "col": "gold"}], "plats": [], "crates": [{"gx": 8, "gy": 10}], "portals": [], "theme": "stone", "par": 49, "enemies": [], "hasKey": false}, {"name": "5. Asansör Kulesi", "hint": "🔥 Ateş 'E/Shift' ile 🧊 Buz Bloğunu eritir, 💧 Su 'E/Shift' ile 🔥 Alev Duvarını söndürür!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#........................#", "#..E....b........r....O..#", "############...###########", "#........................#", "#........................#", "#........................#", "#.....r.I........V.b.....#", "#####LLLL###...###WWWW####", "#........................#", "#........................#", "#.F.U.................r..#", "########WWWW###LLLL#######"], "buttons": [{"id": "b1", "gx": 6, "gy": 14, "col": "purple", "target": "el1"}, {"id": "b2", "gx": 20, "gy": 14, "col": "purple", "target": "el1"}, {"id": "b3", "gx": 10, "gy": 10, "col": "gold", "target": "el2"}, {"id": "b4", "gx": 16, "gy": 10, "col": "gold", "target": "el2"}], "levers": [{"id": "l1", "gx": 4, "gy": 10, "col": "purple", "target": "el1"}, {"id": "l2", "gx": 6, "gy": 5, "col": "gold", "target": "el2"}], "gates": [], "plats": [{"id": "el1", "x1": 12, "y1": 14, "x2": 12, "y2": 11, "w": 3, "speed": 0.07, "need": "el1"}, {"id": "el2", "x1": 12, "y1": 10, "x2": 12, "y2": 6, "w": 3, "speed": 0.07, "need": "el2"}], "crates": [], "portals": [], "theme": "stone", "par": 53, "enemies": [], "hasKey": false}, {"name": "6. Element Perdeleri", "hint": "🌿 Ateş kırmızı perdeden geçip sarı düğmeye bassın, Su sol kapıdan çıkıp mavi perdeden geçerek şalteri indirsin!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#........................#", "#.E.O....K...r.b.........#", "#####################....#", "#...........Y............#", "#...........Y.........####", "#...........Y............#", "#.......b...Y............#", "#....##WWWW###############", "#...........X............#", "####........X............#", "#.F.U.......X...r........#", "##############LLLL########"], "buttons": [{"id": "b1", "gx": 19, "gy": 14, "col": "gold", "target": "g1"}], "levers": [{"id": "l0", "gx": 6, "gy": 10, "col": "gold", "target": "g1"}, {"id": "l1", "gx": 19, "gy": 10, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 4, "gy": 8, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 7, "gy": 3, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [], "portals": [], "theme": "forest", "par": 57, "enemies": [{"x1": 9, "y1": 5, "x2": 18, "y2": 5, "speed": 0.0207, "kind": "golem"}], "hasKey": true}, {"name": "7. Rüzgar Gayzeri", "hint": "💨 Gayzerlerle uçun! E/Shift ile buz ve alev engellerini temizleyin!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#....E.....r....b...O....#", "#...######LLLL#WWW####...#", "#........................#", "#........................#", "#........................#", "#.^....r.I.....V..b....^.#", "###########...############", "#........................#", "#........................#", "#........................#", "#.FU^........^........^..#", "#####AAAAAAA###AAAAAA#####"], "buttons": [], "levers": [{"id": "l1", "gx": 12, "gy": 14, "col": "green", "target": "g1"}], "gates": [{"id": "g1", "gx": 8, "gy": 2, "w": 1, "h": 3, "col": "green"}], "plats": [{"id": "p1", "x1": 11, "y1": 10, "x2": 12, "y2": 10, "w": 2, "speed": 0.05, "need": null}], "crates": [], "portals": [], "theme": "forest", "par": 57, "enemies": [{"x1": 6, "y1": 4, "x2": 19, "y2": 4, "speed": 0.0253, "kind": "orb"}], "hasKey": false}, {"name": "8. Çifte Sandık Bulmacası", "hint": "İki taş sandığı (📦) iki farklı basınç plakasına itip kapıları açık tutun!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#........................#", "#.................b..E.O.#", "#....#####################", "#........................#", "#####....................#", "#........................#", "#.........K....r.........#", "####################.....#", "#........................#", "#.........b.....r....#####", "#.F.U....................#", "#########WWWW##LLLL#######"], "buttons": [{"id": "b1", "gx": 18, "gy": 10, "col": "gold", "target": "g1"}, {"id": "b2", "gx": 16, "gy": 5, "col": "purple", "target": "g2"}, {"id": "b1b", "gx": 12, "gy": 10, "col": "gold", "target": "g1"}], "levers": [], "gates": [{"id": "g1", "gx": 14, "gy": 8, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 19, "gy": 3, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [{"gx": 6, "gy": 10}, {"gx": 7, "gy": 5}], "portals": [], "theme": "forest", "par": 61, "enemies": [{"x1": 6, "y1": 14, "x2": 19, "y2": 14, "speed": 0.023, "kind": "golem"}], "hasKey": true}, {"name": "9. Boyut Kapıları", "hint": "Parlayan portallara (🌀) girip kapalı odalar arasında ışınlanın!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#.....K...r...b......E.O.#", "##########################", "#...........#............#", "#...........#............#", "#...........#............#", "#.....b.I...#...V.r......#", "#####WWWW########LLLL#####", "#........................#", "#........................#", "#.......r.......b........#", "#.F.U....................#", "#######LLLL####WWWW#######"], "buttons": [{"id": "b1", "gx": 3, "gy": 9, "col": "gold", "target": "g1"}, {"id": "b2", "gx": 17, "gy": 4, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 22, "gy": 9, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 16, "gy": 2, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 19, "gy": 2, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [], "portals": [{"ax": 22, "ay": 14, "bx": 2, "by": 9, "col": "#38bdf8"}, {"ax": 10, "ay": 9, "bx": 14, "by": 9, "col": "#a855f7"}, {"ax": 23, "ay": 9, "bx": 2, "by": 4, "col": "#f59e0b"}], "theme": "forest", "par": 66, "enemies": [{"x1": 4, "y1": 4, "x2": 14, "y2": 4, "speed": 0.0253, "kind": "orb"}], "hasKey": true}, {"name": "10. Çöken Köprüler (Ara Boss)", "hint": "🌿 ARA BOSS! Çöken köprüler + 2 Tapınak Muhafızı + 🔑 Altın Anahtar!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#...............b....E.O.#", "#....#####CCCC#WWWW#######", "#........................#", "#####....................#", "#.........K...r..........#", "######CCCC###LLLL####....#", "#........................#", "#......r.....b...........#", "#.....................####", "#.....CCCC..CCCC..CCC....#", "#.FU.....................#", "#####AAAAAAAAAAAAAAAAA####"], "buttons": [{"id": "b1", "gx": 3, "gy": 8, "col": "gold", "target": "g1"}, {"id": "b2", "gx": 17, "gy": 4, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 19, "gy": 8, "col": "purple", "target": "g2"}, {"id": "l2_safe", "gx": 12, "gy": 4, "col": "gold", "target": "g1"}], "gates": [{"id": "g1", "gx": 14, "gy": 2, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 19, "gy": 2, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [], "portals": [], "theme": "forest", "par": 70, "enemies": [{"x1": 5, "y1": 8, "x2": 18, "y2": 8, "speed": 0.0276, "kind": "orb"}, {"x1": 7, "y1": 4, "x2": 14, "y2": 4, "speed": 0.0253, "kind": "orb"}], "hasKey": true}, {"name": "11. Asansör Senkronu", "hint": "❄️ Buzul Kristal Sarayı! Parlak mavi buz zeminler kaygandır — ivmenizi kontrol edin!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#........................#", "#.E..........br........O.#", "##S#SS#SS...#SS#...SS#SS##", "#........................#", "#........................#", "#........................#", "#...........r..b.........#", "##S#SS#SS...#SS#...SS#SS##", "#........................#", "#........................#", "#.F.U....................#", "#########LLL####WWW#######"], "buttons": [{"id": "b1", "gx": 6, "gy": 14, "col": "gold", "target": "el1"}, {"id": "b2", "gx": 13, "gy": 10, "col": "purple", "target": "el2"}, {"id": "b3", "gx": 21, "gy": 14, "col": "gold", "target": "el1"}, {"id": "b5", "gx": 4, "gy": 10, "col": "gold", "target": "el1"}, {"id": "b6", "gx": 20, "gy": 5, "col": "purple", "target": "el2"}], "levers": [{"id": "l1", "gx": 14, "gy": 10, "col": "green", "target": "el3"}], "gates": [], "plats": [{"id": "el1", "x1": 9, "y1": 14, "x2": 9, "y2": 11, "w": 3, "speed": 0.06, "need": "el1"}, {"id": "el2", "x1": 16, "y1": 14, "x2": 16, "y2": 6, "w": 3, "speed": 0.06, "need": "el2"}, {"id": "el3", "x1": 9, "y1": 10, "x2": 9, "y2": 6, "w": 3, "speed": 0.06, "need": "el3"}], "crates": [], "portals": [], "theme": "ice", "par": 70, "enemies": [{"x1": 2, "y1": 10, "x2": 7, "y2": 10, "speed": 0.0287, "kind": "orb"}], "hasKey": false}, {"name": "12. Portal & Sandık Labirenti", "hint": "Ateş alt şalteri indirsin, Su orta katta sandığı sarı düğmeye itip kapıyı açsın!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#.......r...K..b.....E.O.#", "#######AAAA###############", "#............Y...........#", "#............Y...........#", "#............Y...........#", "#.......I....Y...b.......#", "##S#SS#SS#SS#SS#SS#SS#SS##", "#............X...........#", "#............X...........#", "#......r.....X...........#", "#.F.U........X...........#", "######LLLL######WWWW######"], "buttons": [{"id": "b1", "gx": 19, "gy": 9, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 22, "gy": 14, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 17, "gy": 2, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 11, "gy": 2, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [{"gx": 15, "gy": 9}], "portals": [{"ax": 11, "ay": 14, "bx": 2, "by": 9, "col": "#38bdf8"}, {"ax": 23, "ay": 9, "bx": 2, "by": 4, "col": "#ec4899"}, {"ax": 11, "ay": 9, "bx": 4, "by": 4, "col": "#f59e0b"}], "theme": "ice", "par": 74, "enemies": [{"x1": 5, "y1": 4, "x2": 16, "y2": 4, "speed": 0.0276, "kind": "orb"}], "hasKey": true}, {"name": "13. Dikey Ziggurat", "hint": "Rüzgar gayzerleriyle 4 katlı Ziggurat'a tırmanın, çöken taşlarda durmayın!", "map": ["##########################", "#........................#", "#........................#", "#..E..................O..#", "##########......##########", "#........................#", "#........................#", "#.....^...I.rb.V...^.....#", "#....###CCC####CCC###....#", "#........................#", "#........................#", "#.^...r............b...^.#", "##S#SS#SS#S....#SS#SS#SS##", "#........................#", "#^FU...................^.#", "####AAAAAAAAAAAAAAAAAA####"], "buttons": [], "levers": [{"id": "l1", "gx": 8, "gy": 11, "col": "gold", "target": "g1"}, {"id": "l2", "gx": 17, "gy": 11, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 19, "gy": 1, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 6, "gy": 1, "w": 1, "h": 3, "col": "purple"}], "plats": [{"id": "p1", "x1": 11, "y1": 12, "x2": 13, "y2": 12, "w": 2, "speed": 0.05, "need": null}], "crates": [], "portals": [], "theme": "ice", "par": 74, "enemies": [{"x1": 11, "y1": 7, "x2": 14, "y2": 7, "speed": 0.036, "kind": "orb"}], "hasKey": false}, {"name": "14. Kesişen Elementler", "hint": "Ateş üst Lav tünelinde, Su alt Su tünelinde! Her kapının kilidi diğer katta!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#........................#", "#........................#", "#........................#", "#.F.....r.....I.r...K..E.#", "######LLLLL###LLLLL#######", "#........................#", "#........................#", "#........................#", "#........................#", "#........................#", "#.U.....b.....V.b......O.#", "######WWWWW###WWWWW#######"], "buttons": [{"id": "b1", "gx": 5, "gy": 7, "col": "gold", "target": "g_bot1"}, {"id": "b2", "gx": 12, "gy": 14, "col": "purple", "target": "g_top1"}, {"id": "b3", "gx": 19, "gy": 7, "col": "green", "target": "g_bot2"}], "levers": [{"id": "l1", "gx": 19, "gy": 14, "col": "gold", "target": "g_top2"}], "gates": [{"id": "g_bot1", "gx": 11, "gy": 12, "w": 1, "h": 3, "col": "gold"}, {"id": "g_top1", "gx": 12, "gy": 5, "w": 1, "h": 3, "col": "purple"}, {"id": "g_bot2", "gx": 21, "gy": 12, "w": 1, "h": 3, "col": "green"}, {"id": "g_top2", "gx": 21, "gy": 5, "w": 1, "h": 3, "col": "gold"}], "plats": [], "crates": [], "portals": [], "theme": "ice", "par": 78, "enemies": [{"x1": 6, "y1": 7, "x2": 10, "y2": 7, "speed": 0.0322, "kind": "orb"}, {"x1": 15, "y1": 14, "x2": 18, "y2": 14, "speed": 0.0322, "kind": "orb"}], "hasKey": true}, {"name": "15. Çift Portal Bulmacası", "hint": "4 farklı portal + element bariyerleri! Sandığı plakaya itip üst kapıları açın.", "map": ["##########################", "#...........Y............#", "#...........Y............#", "#...........Y............#", "#.E.......I.Y.V........O.#", "##########################", "#...........X............#", "#...........X............#", "#...........X............#", "#.....b...K.X.....r......#", "##S#SS#SS#SS#SS#SS#SS#SS##", "#...........#............#", "#...........#............#", "#.....r.....#.....b......#", "#.F.........#.U..........#", "#####LLLL########WWWW#####"], "buttons": [{"id": "b1", "gx": 20, "gy": 9, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 4, "gy": 9, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 5, "gy": 2, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 20, "gy": 2, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [{"gx": 15, "gy": 9}], "portals": [{"ax": 10, "ay": 14, "bx": 14, "by": 9, "col": "#38bdf8"}, {"ax": 23, "ay": 14, "bx": 2, "by": 9, "col": "#a855f7"}, {"ax": 9, "ay": 9, "bx": 15, "by": 4, "col": "#22c55e"}, {"ax": 23, "ay": 9, "bx": 9, "by": 4, "col": "#f59e0b"}], "theme": "ice", "par": 82, "enemies": [{"x1": 4, "y1": 14, "x2": 9, "y2": 14, "speed": 0.0299, "kind": "golem"}, {"x1": 16, "y1": 14, "x2": 21, "y2": 14, "speed": 0.0299, "kind": "golem"}], "hasKey": true}, {"name": "16. Zehirli Asansör Kuyusu", "hint": "🌋 Volkanik Kale başladı! E/Shift güçleri, 🔑 Anahtar ve muhafızlar devrede!", "map": ["##########################", "#........................#", "#........................#", "#........................#", "#........................#", "#....E..I...rb...V....O..#", "#...######CCCCCC##########", "#........................#", "#........................#", "#........................#", "#...r.............K.b....#", "#########........#########", "#........................#", "#........................#", "#.FU^....................#", "#####AAAAAAAAAAAAAAAAAAAA#"], "buttons": [{"id": "b1", "gx": 22, "gy": 10, "col": "gold", "target": "el1"}, {"id": "b2", "gx": 7, "gy": 5, "col": "gold", "target": "el1"}], "levers": [{"id": "l1", "gx": 6, "gy": 10, "col": "purple", "target": "g1"}], "gates": [{"id": "g1", "gx": 19, "gy": 3, "w": 1, "h": 3, "col": "purple"}], "plats": [{"id": "p1", "x1": 9, "y1": 11, "x2": 14, "y2": 11, "w": 3, "speed": 0.055, "need": null}, {"id": "el1", "x1": 1, "y1": 10, "x2": 1, "y2": 6, "w": 3, "speed": 0.06, "need": "el1"}], "crates": [], "portals": [], "theme": "volcano", "par": 82, "enemies": [{"x1": 10, "y1": 5, "x2": 15, "y2": 5, "speed": 0.0322, "kind": "orb"}], "hasKey": true}, {"name": "17. Ayna Tapınağı", "hint": "Tam simetrik tapınak! Soldaki her anahtar sağdaki kapıyı, sağdaki ise soldakini açar!", "map": ["##########################", "#...........##...........#", "#...........##...........#", "#.E...K.....##.........O.#", "#########...##...#########", "#...........##...........#", "#....Ir...^.##.^...bV....#", "#...##################...#", "#...........##...........#", "#...........##...........#", "#.^...r.....##.....b...^.#", "#########...##...#########", "#...........##...........#", "#...........##...........#", "#.F.......^.##.^.......U.#", "#####LLLL########WWWW#####"], "buttons": [{"id": "b1", "gx": 4, "gy": 10, "col": "gold", "target": "gR1"}, {"id": "b2", "gx": 21, "gy": 10, "col": "purple", "target": "gL1"}, {"id": "b3", "gx": 17, "gy": 6, "col": "purple", "target": "gL1"}], "levers": [{"id": "l1", "gx": 9, "gy": 6, "col": "green", "target": "gR2"}, {"id": "l2", "gx": 16, "gy": 6, "col": "gold", "target": "gL2"}], "gates": [{"id": "gR1", "gx": 18, "gy": 5, "w": 1, "h": 2, "col": "gold"}, {"id": "gL1", "gx": 7, "gy": 5, "w": 1, "h": 2, "col": "purple"}, {"id": "gR2", "gx": 21, "gy": 1, "w": 1, "h": 3, "col": "green"}, {"id": "gL2", "gx": 4, "gy": 1, "w": 1, "h": 3, "col": "gold"}], "plats": [], "crates": [], "portals": [], "theme": "volcano", "par": 86, "enemies": [{"x1": 2, "y1": 10, "x2": 8, "y2": 10, "speed": 0.0299, "kind": "golem"}, {"x1": 17, "y1": 10, "x2": 23, "y2": 10, "speed": 0.0299, "kind": "golem"}], "hasKey": true}, {"name": "18. Fırtına Kulesi", "hint": "Rüzgar gayzerleriyle çıkın! Alt sarı düğmeye basıp kapıyı açın, geçen kişi üstteki sarı düğmeyle arkadaşını alsın!", "map": ["##########################", "#........................#", "#........................#", "#......E..I.rb.V..O......#", "#.....#####CCCC#####.....#", "#........................#", "#........................#", "#.^...r............b...^.#", "#########........#########", "#........................#", "#...........^K...........#", "#..........####..........#", "#........................#", "#.....CCCC......CCCC.....#", "#.FU^.................^..#", "#####AAAAAAAAAAAAAAAAA####"], "buttons": [{"id": "b1", "gx": 4, "gy": 7, "col": "gold", "target": "g1"}, {"id": "b1_top", "gx": 18, "gy": 3, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 21, "gy": 7, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 16, "gy": 1, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 9, "gy": 1, "w": 1, "h": 3, "col": "purple"}], "plats": [], "crates": [], "portals": [], "theme": "volcano", "par": 90, "enemies": [{"x1": 10, "y1": 2, "x2": 15, "y2": 2, "speed": 0.0322, "kind": "orb"}], "hasKey": true}, {"name": "19. Kadim Kasa", "hint": "Büyük Final öncesi son sınav! Portallar, sandık, bariyerler ve hareketli köprü!", "map": ["##########################", "#...........X............#", "#...........X............#", "#...........X............#", "#..O.....V..X..I.....E...#", "########AAA###############", "#........................#", "#........................#", "#........................#", "#...r...K..........b.....#", "############...###########", "#...........Y............#", "#...........Y............#", "#......b....Y....r.......#", "#.F.U.......Y............#", "######WWWW######LLLL######"], "buttons": [{"id": "b1", "gx": 21, "gy": 9, "col": "gold", "target": "g1"}], "levers": [{"id": "l1", "gx": 2, "gy": 9, "col": "purple", "target": "g2"}], "gates": [{"id": "g1", "gx": 6, "gy": 2, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 18, "gy": 2, "w": 1, "h": 3, "col": "purple"}], "plats": [{"id": "p1", "x1": 12, "y1": 10, "x2": 13, "y2": 10, "w": 2, "speed": 0.05, "need": null}], "crates": [{"gx": 17, "gy": 9}], "portals": [{"ax": 10, "ay": 14, "bx": 6, "by": 9, "col": "#22c55e"}, {"ax": 23, "ay": 14, "bx": 23, "by": 9, "col": "#38bdf8"}, {"ax": 10, "ay": 9, "bx": 14, "by": 4, "col": "#f59e0b"}, {"ax": 16, "ay": 9, "bx": 2, "by": 4, "col": "#ec4899"}], "theme": "volcano", "par": 94, "enemies": [{"x1": 3, "y1": 9, "x2": 10, "y2": 9, "speed": 0.0299, "kind": "golem"}, {"x1": 15, "y1": 9, "x2": 22, "y2": 9, "speed": 0.0299, "kind": "golem"}], "hasKey": true}, {"name": "20. BÜYÜK KAÇIŞ (FİNAL!)", "hint": "🏆 BÜYÜK FİNAL! Sandıkları düğmelere itin, şalterleri açın, buz/alevleri kırıp gayzerlerle zirveye çıkın ve 🔑 Anahtarı kapın!", "map": ["##########################", "#...Y................X...#", "#...Y................X...#", "#.O.Y.......K........X.E.#", "######.############.######", "#........................#", "#.....^.I...rb...V.^.....#", "#...####CCC####CCC####...#", "#........................#", "#........................#", "#.^....r..........b....^.#", "############...###########", "#........................#", "#......r..........b......#", "#.F.U..................^.#", "######LLLL##AAA##WWWW#####"], "buttons": [{"id": "b1", "gx": 9, "gy": 10, "col": "gold", "target": "g1"}, {"id": "b2", "gx": 18, "gy": 6, "col": "purple", "target": "g2"}], "levers": [{"id": "l1", "gx": 16, "gy": 10, "col": "green", "target": "g3"}, {"id": "l2", "gx": 7, "gy": 6, "col": "gold", "target": "g4"}, {"id": "l3_safe", "gx": 22, "gy": 6, "col": "gold", "target": "g1"}], "gates": [{"id": "g1", "gx": 20, "gy": 8, "w": 1, "h": 3, "col": "gold"}, {"id": "g2", "gx": 5, "gy": 1, "w": 1, "h": 3, "col": "purple"}, {"id": "g3", "gx": 20, "gy": 1, "w": 1, "h": 3, "col": "green"}, {"id": "g4", "gx": 10, "gy": 1, "w": 1, "h": 3, "col": "gold"}], "plats": [{"id": "p1", "x1": 12, "y1": 11, "x2": 13, "y2": 11, "w": 2, "speed": 0.06, "need": null}], "crates": [{"gx": 5, "gy": 10}, {"gx": 14, "gy": 6}], "portals": [{"ax": 22, "ay": 14, "bx": 22, "by": 10, "col": "#38bdf8"}], "theme": "volcano", "par": 111, "enemies": [{"x1": 9, "y1": 6, "x2": 16, "y2": 6, "speed": 0.0299, "kind": "orb"}, {"x1": 11, "y1": 3, "x2": 18, "y2": 3, "speed": 0.0299, "kind": "golem"}], "hasKey": true}];

  let know=null,knowUsed=[];
  let ttl=null;
  let hk=null,hkCanvas=null,hkMouse=null;
  let ms=null,msFlagMode=false;
  let sn=null,snCanvas=null;
  let fw=null,fwCanvas=null,fwShowHint=false;
  let fwStars=(()=>{try{const x=JSON.parse(localStorage.getItem('df_fw_stars_v2')||'{}');return x&&typeof x==='object'?x:{};}catch(e){return{};}})();

  function hostName(){return m29IsHost?m29MyName:m29OtherName;}
  function guestName(){return m29IsHost?m29OtherName:m29MyName;}
  function saveFwStars(){try{localStorage.setItem('df_fw_stars_v2',JSON.stringify(fwStars));}catch(e){}}

  /* ==========================================================================
     OYUN 11: 💕 BİRBİRİMİZİ NE KADAR TANIYORUZ? (2x RİSKLİ BAHİS + SERİ BONUSU)
     ========================================================================== */
  function pickKnowQ(cat){
    const src=cat==='all'?ALL_KNOW:(KNOW_CATS[cat]||ALL_KNOW);
    let pool=src.filter(q=>!knowUsed.includes(q));
    if(!pool.length){knowUsed=[];pool=src;}
    const q=pool[Math.floor(Math.random()*pool.length)];
    knowUsed.push(q);if(knowUsed.length>40)knowUsed.shift();
    return q;
  }
  function createKnowState(prev,cat,customQ,keepTurn){
    const c=cat||(prev?prev.cat:'all');
    const qText=customQ||pickKnowQ(c);
    const sameRound=Boolean(keepTurn&&prev);
    const subjectIsHost=sameRound?prev.subjectIsHost:(prev?!prev.subjectIsHost:true);
    return {
      cat:c,qText,subjectIsHost,
      realAns:'',guessAns:'',bet:1,phase:'answer',
      gradePts:0,gradeMsg:'',
      round:sameRound?prev.round:((prev?prev.round:0)+1),
      s1:prev?prev.s1:0,s2:prev?prev.s2:0,
      streak:prev?prev.streak:0,
      maxPts:prev?prev.maxPts:0,earnedPts:prev?prev.earnedPts:0,
      hist:prev?prev.hist.slice(-6):[]
    };
  }
  function knowTitle(pct){
    if(pct>=90)return '👑 Ruh Eşi Telepatisi';
    if(pct>=70)return '💞 Birbirini Ezberlemiş';
    if(pct>=45)return '💛 Harika Ekip';
    return '😅 Yeni Tanışıyor Gibi';
  }
  function applyKnowGrade(pts){
    if(!know||know.phase!=='grade')return;
    know.phase='done';
    const mult=know.bet||1;
    let delta=pts*mult,streakBonus=0;
    if(pts===20){
      know.streak=(know.streak||0)+1;
      if(know.streak%3===0)streakBonus=15;
    }else{know.streak=0;}
    if(pts===0&&mult===2)delta=-20;
    delta+=streakBonus;
    know.gradePts=delta;
    know.gradeMsg=pts===20?(mult===2?`🔥 2x BAHİS TUTTU! (+${delta})`:`🎯 TAM BİLDİ! (+${delta})`)+(streakBonus?' 🏆 3x SERİ BONUSU (+15)!':'')
      :(pts===10?(mult===2?'✨ 2x YAKIN TAHMİN! (+20)':'🤏 ÇOK YAKLAŞTI! (+10)')
      :(mult===2?'💥 2x BAHİS YANDI! (-20)':'😂 ALAKASI YOK! (0)'));
    if(know.subjectIsHost)know.s2=Math.max(0,know.s2+delta);else know.s1=Math.max(0,know.s1+delta);
    know.earnedPts+=pts;know.maxPts+=20;
    know.hist.push({q:know.qText,r:know.realAns,g:know.guessAns,pts:delta});
    sfx(pts>=10?'win':'click');
  }

  /* ==========================================================================
     OYUN 12: 🤥 2 DOĞRU 1 YALAN (JOKERSİZ • 20sn ZOR / 35sn ORTA)
     ========================================================================== */
  function createTtlState(prev,dur){
    const writerIsHost=prev?!prev.writerIsHost:true;
    const duration=(dur===20||dur===35)?dur:(prev&&prev.duration?prev.duration:35);
    return {
      writerIsHost,phase:'write',duration,
      items:[],lieIdx:-1,pickIdx:-1,timeLeft:duration,
      idea:TTL_IDEAS[Math.floor(Math.random()*TTL_IDEAS.length)],
      round:(prev?prev.round:0)+1,
      s1:prev?prev.s1:0,s2:prev?prev.s2:0,
      st1:prev?prev.st1:0,st2:prev?prev.st2:0,
      resMsg:''
    };
  }
  function startTtlClock(){
    if(ttlTimer){clearInterval(ttlTimer);ttlTimer=null;}
    if(!m29IsHost)return;
    ttlTimer=setInterval(()=>{
      if(m29Game!=='ttl'||!ttl||ttl.phase!=='guess'||!isLive()||m29Paused){clearInterval(ttlTimer);ttlTimer=null;return;}
      ttl.timeLeft=Math.max(0,ttl.timeLeft-1);
      if(ttl.timeLeft<=0){
        clearInterval(ttlTimer);ttlTimer=null;
        ttl.phase='reveal';
        if(ttl.writerIsHost){ttl.s1+=25;ttl.st1++;ttl.st2=0;}else{ttl.s2+=25;ttl.st2++;ttl.st1=0;}
        ttl.resMsg='⏰ SÜRE DOLDU! Yazar blöfüyle puanı kaptı! (+25)';
        sfx('die');
        sendM29({kind:'TTL_SYNC',state:ttl});renderM29();
      }else{
        sendM29({kind:'TTL_TICK',timeLeft:ttl.timeLeft},true);
        const el=document.getElementById('m29-ttl-tm');if(el)el.textContent='⏱️ '+ttl.timeLeft+'sn';
      }
    },1000);
  }
  function applyTtlPick(idx){
    if(!ttl||ttl.phase!=='guess')return;
    if(ttlTimer){clearInterval(ttlTimer);ttlTimer=null;}
    ttl.pickIdx=idx;ttl.phase='reveal';
    const ok=(idx===ttl.lieIdx);
    const spdBonus=ok?Math.min(12,Math.floor(ttl.timeLeft/3)):0;
    if(ok){
      const pts=20+spdBonus;
      if(ttl.writerIsHost){ttl.s2+=pts;ttl.st2++;ttl.st1=0;}else{ttl.s1+=pts;ttl.st1++;ttl.st2=0;}
      ttl.resMsg=`🕵️‍♂️ YALANI YAKALADI! (+${pts}${spdBonus?' hız bonuslu':''})`;
      sfx('win');
    }else{
      if(ttl.writerIsHost){ttl.s1+=25;ttl.st1++;ttl.st2=0;}else{ttl.s2+=25;ttl.st2++;ttl.st1=0;}
      ttl.resMsg='😈 YALAN TUTTU! Yazar puanı kaptı! (+25)';
      sfx('die');
    }
  }

  /* ==========================================================================
     OYUN 13: 🏒 NEON AIR HOCKEY PRO (HIZLI BUZ / PRO KAOS HAREKETLİ TAMPON)
     ========================================================================== */
  const HK_W=760,HK_H=440,HK_PR=23,HK_BR=14,HK_GOAL=160;
  const HK_POWS=[
    {id:'turbo',ic:'⚡',n:'Süper Şut (Hızlanan Disk!)',col:'#fde047'},
    {id:'shrink',ic:'🔴',n:'Rakip Raketi Küçült (5sn)',col:'#ef4444'}
  ];
  function createHockeyState(mode,s1,s2,win){
    mode=(mode==='chaos')?'chaos':'fast';
    const bumpers=mode==='chaos'?[{x:HK_W/2,y:120,ty:120,r:21,ph:0},{x:HK_W/2,y:HK_H-120,ty:HK_H-120,r:21,ph:Math.PI}]:[];
    return {
      mode,bumpers,tick:0,lastEv:'',
      p1:{x:110,y:HK_H/2,tx:110,ty:HK_H/2,vx:0,vy:0,r:HK_PR,small:0},
      p2:{x:HK_W-110,y:HK_H/2,tx:HK_W-110,ty:HK_H/2,vx:0,vy:0,r:HK_PR,small:0},
      b:{x:HK_W/2,y:HK_H/2,tx:HK_W/2,ty:HK_H/2,vx:0,vy:0,lastHit:0,turbo:0,stuck:0},
      pow:null,powCd:240,
      s1:s1||0,s2:s2||0,win:win||0,goalFlash:0,kmh:0,banner:'',bannerT:0,
      trail:[],sparks:[],
      gInput:{u:0,d:0,l:0,r:0,mx:null,my:null,px:null,py:null}
    };
  }
  function hkServe(dir){
    hk.b={x:HK_W/2+(dir*45),y:HK_H/2,tx:HK_W/2+(dir*45),ty:HK_H/2,vx:0,vy:0,lastHit:0,turbo:0,stuck:0};
    hk.p1.x=110;hk.p1.y=HK_H/2;hk.p2.x=HK_W-110;hk.p2.y=HK_H/2;
    hk.trail=[];
  }
  function addHkSparks(x,y,col,cnt){
    if(hk.sparks.length>65)return;
    for(let i=0;i<(cnt||8);i++){
      const a=Math.random()*Math.PI*2,sp=2+Math.random()*5;
      hk.sparks.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:16+Math.random()*10,col});
    }
  }
  function stepHockeyHost(){
    if(!hk||hk.win||m29Paused)return;
    hk.tick++;
    const baseSpd=hk.mode==='chaos'?8.7:7.9;
    [hk.p1,hk.p2].forEach(p=>{if(p.small>0)p.small--;p.r=p.small>0?15:HK_PR;});
    if(hk.b.turbo>0)hk.b.turbo--;
    if(hk.bannerT>0)hk.bannerT--;

    if(hk.bumpers.length){
      hk.bumpers[0].y=120+Math.sin(hk.tick*0.035)*58;
      hk.bumpers[1].y=(HK_H-120)-Math.sin(hk.tick*0.035)*58;
    }

    if(!hk.pow){
      hk.powCd--;
      if(hk.powCd<=0){
        const pt=HK_POWS[Math.floor(Math.random()*HK_POWS.length)];
        hk.pow={id:pt.id,ic:pt.ic,n:pt.n,col:pt.col,x:HK_W*0.3+Math.random()*HK_W*0.4,y:80+Math.random()*(HK_H-160),r:17,ttl:420};
        hk.powCd=320;
      }
    }else{hk.pow.ttl--;if(hk.pow.ttl<=0)hk.pow=null;}

    let dx1=(keys['KeyD']||keys['ArrowRight']?1:0)-(keys['KeyA']||keys['ArrowLeft']?1:0);
    let dy1=(keys['KeyS']||keys['ArrowDown']?1:0)-(keys['KeyW']||keys['ArrowUp']?1:0);
    const ox1=hk.p1.x,oy1=hk.p1.y;
    if(hkMouse&&hkMouse.active){
      hk.p1.x+=(Math.max(hk.p1.r+8,Math.min(HK_W/2-hk.p1.r-4,hkMouse.x))-hk.p1.x)*0.55;
      hk.p1.y+=(Math.max(hk.p1.r+8,Math.min(HK_H-hk.p1.r-8,hkMouse.y))-hk.p1.y)*0.55;
    }else{
      if(dx1&&dy1){dx1*=0.707;dy1*=0.707;}
      hk.p1.x=Math.max(hk.p1.r+8,Math.min(HK_W/2-hk.p1.r-4,hk.p1.x+dx1*baseSpd));
      hk.p1.y=Math.max(hk.p1.r+8,Math.min(HK_H-hk.p1.r-8,hk.p1.y+dy1*baseSpd));
    }
    hk.p1.vx=hk.p1.x-ox1;hk.p1.vy=hk.p1.y-oy1;

    const gi=hk.gInput||{};
    const ox2=hk.p2.x,oy2=hk.p2.y;
    if(typeof gi.px==='number'&&typeof gi.py==='number'){
      const clX=Math.max(HK_W/2+hk.p2.r+4,Math.min(HK_W-hk.p2.r-8,gi.px));
      const clY=Math.max(hk.p2.r+8,Math.min(HK_H-hk.p2.r-8,gi.py));
      hk.p2.x+=(clX-hk.p2.x)*0.92;
      hk.p2.y+=(clY-hk.p2.y)*0.92;
    }else if(typeof gi.mx==='number'&&typeof gi.my==='number'){
      hk.p2.x+=(Math.max(HK_W/2+hk.p2.r+4,Math.min(HK_W-hk.p2.r-8,gi.mx))-hk.p2.x)*0.85;
      hk.p2.y+=(Math.max(hk.p2.r+8,Math.min(HK_H-hk.p2.r-8,gi.my))-hk.p2.y)*0.85;
    }else{
      let dx2=(gi.r?1:0)-(gi.l?1:0),dy2=(gi.d?1:0)-(gi.u?1:0);
      if(dx2&&dy2){dx2*=0.707;dy2*=0.707;}
      hk.p2.x=Math.max(HK_W/2+hk.p2.r+4,Math.min(HK_W-hk.p2.r-8,hk.p2.x+dx2*baseSpd));
      hk.p2.y=Math.max(hk.p2.r+8,Math.min(HK_H-hk.p2.r-8,hk.p2.y+dy2*baseSpd));
    }
    hk.p2.vx=Math.max(-22,Math.min(22,hk.p2.x-ox2));
    hk.p2.vy=Math.max(-22,Math.min(22,hk.p2.y-oy2));

    const b=hk.b,fric=hk.mode==='chaos'?0.997:0.995,maxSpd=hk.b.turbo>0?18.8:(hk.mode==='chaos'?17.2:15.8);
    for(let sub=0;sub<2;sub++){
      b.x+=b.vx*0.5;b.y+=b.vy*0.5;
      b.vx*=fric;b.vy*=fric;
      if(b.y<HK_BR+6){b.y=HK_BR+6;b.vy=Math.abs(b.vy)*0.96;addHkSparks(b.x,b.y,'#38bdf8',5);sfx('wall');}
      if(b.y>HK_H-HK_BR-6){b.y=HK_H-HK_BR-6;b.vy=-Math.abs(b.vy)*0.96;addHkSparks(b.x,b.y,'#38bdf8',5);sfx('wall');}

      hk.bumpers.forEach(bp=>{
        const dx=b.x-bp.x,dy=b.y-bp.y,dist=Math.hypot(dx,dy),md=bp.r+HK_BR;
        if(dist<md&&dist>0.01){
          const nx=dx/dist,ny=dy/dist;
          b.x=bp.x+nx*(md+1.5);b.y=bp.y+ny*(md+1.5);
          const dot=b.vx*nx+b.vy*ny;
          if(dot<0){b.vx-=2.12*dot*nx;b.vy-=2.12*dot*ny;}
          else{b.vx+=nx*3.5;b.vy+=ny*3.5;}
          addHkSparks(b.x,b.y,'#fde047',8);sfx('hit');hk.lastEv='hit';
        }
      });

      if(hk.pow&&b.lastHit&&Math.hypot(b.x-hk.pow.x,b.y-hk.pow.y)<HK_BR+hk.pow.r){
        const enemy=b.lastHit===1?hk.p2:hk.p1;
        const pw=hk.pow;hk.pow=null;sfx('power');addHkSparks(b.x,b.y,pw.col,12);
        if(pw.id==='shrink')enemy.small=300;
        else if(pw.id==='turbo'){b.turbo=220;b.vx*=1.45;b.vy*=1.45;}
        hk.banner=`${pw.ic} ${b.lastHit===1?hostName():guestName()}: ${pw.n}`;hk.bannerT=90;
      }

      const inGoal=Math.abs(b.y-HK_H/2)<HK_GOAL/2-4;
      if(b.x<HK_BR+6){
        if(inGoal){hk.s2++;hk.goalFlash=24;addHkSparks(20,b.y,'#f472b6',16);sfx('goal');if(hk.s2>=7)hk.win=2;else hkServe(-1);break;}
        else{b.x=HK_BR+6;b.vx=Math.abs(b.vx)*0.96;addHkSparks(b.x,b.y,'#38bdf8',5);sfx('wall');}
      }
      if(b.x>HK_W-HK_BR-6){
        if(inGoal){hk.s1++;hk.goalFlash=24;addHkSparks(HK_W-20,b.y,'#38bdf8',16);sfx('goal');if(hk.s1>=7)hk.win=1;else hkServe(1);break;}
        else{b.x=HK_W-HK_BR-6;b.vx=-Math.abs(b.vx)*0.96;addHkSparks(b.x,b.y,'#f472b6',5);sfx('wall');}
      }

      [hk.p1,hk.p2].forEach((p,idx)=>{
        const dx=b.x-p.x,dy=b.y-p.y,dist=Math.hypot(dx,dy),minD=p.r+HK_BR;
        if(dist<minD&&dist>0.01){
          const nx=dx/dist,ny=dy/dist;
          b.x=p.x+nx*(minD+1);b.y=p.y+ny*(minD+1);
          const relVx=b.vx-p.vx,relVy=b.vy-p.vy,dot=relVx*nx+relVy*ny;
          if(dot<0){b.vx-=1.88*dot*nx;b.vy-=1.88*dot*ny;}
          b.vx+=p.vx*0.68;b.vy+=p.vy*0.68;
          const mag=Math.hypot(b.vx,b.vy);
          if(mag<5.2){b.vx=nx*6.2;b.vy=ny*6.2;}
          else if(mag>maxSpd){b.vx=(b.vx/mag)*maxSpd;b.vy=(b.vy/mag)*maxSpd;}
          b.lastHit=idx+1;
          addHkSparks(b.x,b.y,idx===0?'#38bdf8':'#f472b6',8);sfx('hit');hk.lastEv='hit';
        }
      });
    }
    if((b.x<28||b.x>HK_W-28)&&(b.y<28||b.y>HK_H-28)&&Math.hypot(b.vx,b.vy)<0.8){
      b.stuck++;if(b.stuck>40){b.vx=(HK_W/2-b.x)*0.04;b.vy=(HK_H/2-b.y)*0.04;b.stuck=0;}
    }else b.stuck=0;

    hk.kmh=Math.round(Math.hypot(b.vx,b.vy)*11);
    hk.trail.push({x:b.x,y:b.y});if(hk.trail.length>12)hk.trail.shift();
    if(hk.goalFlash>0)hk.goalFlash--;
    for(let i=hk.sparks.length-1;i>=0;i--){
      const sp=hk.sparks[i];sp.x+=sp.vx;sp.y+=sp.vy;sp.vx*=0.94;sp.vy*=0.94;sp.life--;
      if(sp.life<=0)hk.sparks.splice(i,1);
    }
  }
  function drawHockey(){
    if(!hkCanvas||!hk)return;
    const ctx=hkCanvas.getContext('2d');
    ctx.globalAlpha=1;
    ctx.fillStyle=hk.mode==='chaos'?'#1b0b26':'#081326';
    ctx.fillRect(0,0,HK_W,HK_H);
    ctx.strokeStyle='#1e3a5f';ctx.lineWidth=4;ctx.strokeRect(4,4,HK_W-8,HK_H-8);
    ctx.strokeStyle='rgba(56,189,248,0.42)';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(HK_W/2,4);ctx.lineTo(HK_W/2,HK_H-4);ctx.stroke();
    ctx.beginPath();ctx.arc(HK_W/2,HK_H/2,58,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle='#38bdf8';ctx.lineWidth=4;
    ctx.beginPath();ctx.arc(4,HK_H/2,HK_GOAL/2,-Math.PI/2,Math.PI/2);ctx.stroke();
    ctx.fillStyle='rgba(56,189,248,0.22)';ctx.fillRect(0,HK_H/2-HK_GOAL/2,8,HK_GOAL);
    ctx.strokeStyle='#f472b6';ctx.lineWidth=4;
    ctx.beginPath();ctx.arc(HK_W-4,HK_H/2,HK_GOAL/2,Math.PI/2,Math.PI*1.5);ctx.stroke();
    ctx.fillStyle='rgba(244,114,182,0.22)';ctx.fillRect(HK_W-8,HK_H/2-HK_GOAL/2,8,HK_GOAL);

    hk.bumpers.forEach(bp=>{
      ctx.fillStyle='rgba(245,158,11,0.2)';ctx.beginPath();ctx.arc(bp.x,bp.y,bp.r+6,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#1e293b';ctx.beginPath();ctx.arc(bp.x,bp.y,bp.r,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#f59e0b';ctx.lineWidth=3.5;ctx.stroke();
    });
    if(hk.pow){
      const pw=hk.pow;
      ctx.fillStyle='rgba(15,23,42,0.92)';ctx.beginPath();ctx.arc(pw.x,pw.y,pw.r,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle=pw.col;ctx.lineWidth=3;ctx.stroke();
      ctx.font='18px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(pw.ic,pw.x,pw.y+1);
    }
    ctx.font='900 58px Segoe UI, sans-serif';ctx.textAlign='center';
    ctx.fillStyle='rgba(56,189,248,0.16)';ctx.fillText(String(hk.s1),HK_W*0.25,HK_H/2+20);
    ctx.fillStyle='rgba(244,114,182,0.16)';ctx.fillText(String(hk.s2),HK_W*0.75,HK_H/2+20);
    if(hk.kmh>20){ctx.font='800 13px Courier New, monospace';ctx.fillStyle='rgba(253,224,71,0.65)';ctx.fillText(hk.kmh+' km/s',HK_W/2,24);}
    for(let i=0;i<hk.trail.length;i++){
      const tr=hk.trail[i],al=(i+1)/hk.trail.length*0.42;
      ctx.beginPath();ctx.arc(tr.x,tr.y,HK_BR*(0.45+0.55*(i/hk.trail.length)),0,Math.PI*2);
      ctx.fillStyle=hk.b.turbo>0?`rgba(239,68,68,${al})`:`rgba(253,224,71,${al})`;ctx.fill();
    }
    const drawPad=(p,c1,c2,glow)=>{
      ctx.beginPath();ctx.arc(p.x,p.y,p.r+5,0,Math.PI*2);ctx.fillStyle=glow;ctx.fill();
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=c2;ctx.fill();
      ctx.lineWidth=4;ctx.strokeStyle=c1;ctx.stroke();
      ctx.beginPath();ctx.arc(p.x,p.y,p.r*0.42,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();
    };
    drawPad(hk.p1,'#38bdf8','#0369a1','rgba(56,189,248,0.22)');
    drawPad(hk.p2,'#f472b6','#be185d','rgba(244,114,182,0.22)');

    ctx.beginPath();ctx.arc(hk.b.x,hk.b.y,HK_BR+4,0,Math.PI*2);
    ctx.fillStyle=hk.b.turbo>0?'rgba(239,68,68,0.28)':'rgba(253,224,71,0.25)';ctx.fill();
    ctx.beginPath();ctx.arc(hk.b.x,hk.b.y,HK_BR,0,Math.PI*2);
    ctx.fillStyle=hk.b.turbo>0?'#fb923c':'#fde047';ctx.fill();
    ctx.lineWidth=2.5;ctx.strokeStyle='#fff';ctx.stroke();

    hk.sparks.forEach(sp=>{ctx.fillStyle=sp.col;ctx.globalAlpha=Math.max(0,sp.life/28);ctx.fillRect(sp.x-2,sp.y-2,4,4);});
    ctx.globalAlpha=1;
    if(hk.bannerT>0){
      ctx.fillStyle='rgba(15,23,42,0.85)';ctx.fillRect(HK_W/2-190,34,380,30);
      ctx.font='900 14px Segoe UI, sans-serif';ctx.fillStyle='#fde047';ctx.fillText(hk.banner,HK_W/2,54);
    }
    if(hk.goalFlash>0){
      ctx.fillStyle=`rgba(253,224,71,${hk.goalFlash/65})`;ctx.fillRect(0,0,HK_W,HK_H);
      ctx.font='900 44px Segoe UI, sans-serif';ctx.fillStyle='#fde047';ctx.fillText('GOOOOL! 🔥',HK_W/2,HK_H/2);
    }
    if(hk.win){
      ctx.fillStyle='rgba(5,10,20,0.82)';ctx.fillRect(0,0,HK_W,HK_H);
      ctx.font='900 34px Segoe UI, sans-serif';ctx.fillStyle='#fde047';
      ctx.fillText(`🏆 KAZANAN: ${hk.win===1?hostName():guestName()}!`,HK_W/2,HK_H/2-10);
      ctx.font='700 18px Segoe UI, sans-serif';ctx.fillStyle='#cbd5e1';
      ctx.fillText(`${hk.s1} - ${hk.s2} • Yukarıdan "🔄 Rövanş" tuşuna bas!`,HK_W/2,HK_H/2+28);
    }
  }
  function pushHkGuestInput(force){
    if(m29IsHost||m29Game!=='hockey'||!hk||!isLive()||m29Paused)return;
    const now=Date.now();
    if(!force&&now-lastGuestInpMs<33)return;
    const inp={
      u:keys['KeyW']||keys['ArrowUp']?1:0,d:keys['KeyS']||keys['ArrowDown']?1:0,
      l:keys['KeyA']||keys['ArrowLeft']?1:0,r:keys['KeyD']||keys['ArrowRight']?1:0,
      px:Math.round(hk.p2.x),py:Math.round(hk.p2.y)
    };
    const str=`${inp.px},${inp.py},${inp.u}${inp.d}${inp.l}${inp.r}`;
    if(force||str!==lastGuestInpStr||now-lastGuestInpMs>150){
      lastGuestInpStr=str;lastGuestInpMs=now;
      sendM29({kind:'HK_INP',inp},true);
    }
  }
  function startHockeyLoop(){
    stopLoops();
    const STEP=1000/60;let lastT=performance.now(),acc=0;
    const smooth=(cur,tgt,rate,dtSec)=>cur+(tgt-cur)*(1-Math.exp(-rate*dtSec));
    const tick=(now)=>{
      if(m29Game!=='hockey'||!hk){rafId=null;return;}
      const dt=Math.min(50,Math.max(0,now-lastT));lastT=now;
      const dtScale=dt/STEP,dtSec=dt/1000;
      if(m29IsHost){
        acc+=dt;let n=0;
        while(acc>=STEP&&n<3){stepHockeyHost();acc-=STEP;n++;}
      }else if(!hk.win&&!m29Paused){
        /* 1. Client-Side Prediction for Guest paddle (0ms local feel, no rubber-banding) */
        const baseSpd=(hk.mode==='chaos'?8.7:7.9)*dtScale;
        const ox2=hk.p2.x,oy2=hk.p2.y;
        if(hkMouse&&hkMouse.active){
          const tx=Math.max(HK_W/2+hk.p2.r+4,Math.min(HK_W-hk.p2.r-8,hkMouse.x));
          const ty=Math.max(hk.p2.r+8,Math.min(HK_H-hk.p2.r-8,hkMouse.y));
          hk.p2.x=smooth(hk.p2.x,tx,42,dtSec);
          hk.p2.y=smooth(hk.p2.y,ty,42,dtSec);
        }else{
          let dx2=(keys['KeyD']||keys['ArrowRight']?1:0)-(keys['KeyA']||keys['ArrowLeft']?1:0);
          let dy2=(keys['KeyS']||keys['ArrowDown']?1:0)-(keys['KeyW']||keys['ArrowUp']?1:0);
          if(dx2&&dy2){dx2*=0.707;dy2*=0.707;}
          hk.p2.x=Math.max(HK_W/2+hk.p2.r+4,Math.min(HK_W-hk.p2.r-8,hk.p2.x+dx2*baseSpd));
          hk.p2.y=Math.max(hk.p2.r+8,Math.min(HK_H-hk.p2.r-8,hk.p2.y+dy2*baseSpd));
        }
        hk.p2.vx=hk.p2.x-ox2;hk.p2.vy=hk.p2.y-oy2;

        /* 2. Smooth remote Host paddle & bumpers */
        if(Math.hypot(hk.p1.tx-hk.p1.x,hk.p1.ty-hk.p1.y)>160){hk.p1.x=hk.p1.tx;hk.p1.y=hk.p1.ty;}
        else{hk.p1.x=smooth(hk.p1.x,hk.p1.tx,24,dtSec);hk.p1.y=smooth(hk.p1.y,hk.p1.ty,24,dtSec);}
        hk.bumpers.forEach(bp=>{if(typeof bp.ty==='number')bp.y=smooth(bp.y,bp.ty,22,dtSec);});

        /* 3. Puck Dead-Reckoning + Soft Reconciliation (60 FPS smooth) */
        const fric=Math.pow(hk.mode==='chaos'?0.997:0.995,dtScale);
        hk.b.x+=hk.b.vx*dtScale;hk.b.y+=hk.b.vy*dtScale;
        hk.b.vx*=fric;hk.b.vy*=fric;
        if(hk.b.y<HK_BR+6){hk.b.y=HK_BR+6;hk.b.vy=Math.abs(hk.b.vy)*0.96;}
        if(hk.b.y>HK_H-HK_BR-6){hk.b.y=HK_H-HK_BR-6;hk.b.vy=-Math.abs(hk.b.vy)*0.96;}
        const bDist=Math.hypot(hk.b.tx-hk.b.x,hk.b.ty-hk.b.y);
        if(bDist>150){hk.b.x=hk.b.tx;hk.b.y=hk.b.ty;}
        else{hk.b.x=smooth(hk.b.x,hk.b.tx,26,dtSec);hk.b.y=smooth(hk.b.y,hk.b.ty,26,dtSec);}

        hk.trail.push({x:hk.b.x,y:hk.b.y});if(hk.trail.length>12)hk.trail.shift();
        if(hk.goalFlash>0)hk.goalFlash=Math.max(0,hk.goalFlash-dtScale);
        if(hk.bannerT>0)hk.bannerT=Math.max(0,hk.bannerT-dtScale);
        for(let i=hk.sparks.length-1;i>=0;i--){
          const sp=hk.sparks[i];sp.x+=sp.vx*dtScale;sp.y+=sp.vy*dtScale;sp.vx*=0.94;sp.vy*=0.94;sp.life-=dtScale;
          if(sp.life<=0)hk.sparks.splice(i,1);
        }
      }
      drawHockey();rafId=requestAnimationFrame(tick);
    };
    rafId=requestAnimationFrame(tick);
    lastGuestInpStr='';
    syncInterval=setInterval(()=>{
      if(m29Game!=='hockey'||!hk||!isLive()||m29Paused)return;
      if(m29IsHost){
        const ev=hk.lastEv||'';hk.lastEv='';
        sendM29({
          kind:'HK_STATE',
          p1x:Math.round(hk.p1.x),p1y:Math.round(hk.p1.y),p1r:hk.p1.r,
          p2x:Math.round(hk.p2.x),p2y:Math.round(hk.p2.y),p2r:hk.p2.r,
          bx:Math.round(hk.b.x),by:Math.round(hk.b.y),
          bvx:Math.round(hk.b.vx*10)/10,bvy:Math.round(hk.b.vy*10)/10,
          bt:hk.b.turbo,bp:hk.bumpers.map(x=>Math.round(x.y)),
          pow:hk.pow?{ic:hk.pow.ic,col:hk.pow.col,x:Math.round(hk.pow.x),y:Math.round(hk.pow.y),r:hk.pow.r}:null,
          s1:hk.s1,s2:hk.s2,win:hk.win,gf:hk.goalFlash,kmh:hk.kmh,bn:hk.banner,bnt:hk.bannerT,ev
        },true);
        const scEl=document.getElementById('m29-hk-sc');if(scEl)scEl.textContent=`${hostName()} ${hk.s1} — ${hk.s2} ${guestName()}`;
      }else{
        pushHkGuestInput(false);
      }
    },33);
  }

  /* ==========================================================================
     OYUN 14: 💣 MAYIN TARLASI PRO (SADECE ORTA & ZOR • RADARSIZ • SIFIR-LAG İMLEÇ)
     ========================================================================== */
  const MS_CFG={med:{w:16,h:10,m:32,lives:2,n:'Orta'},hard:{w:20,h:12,m:52,lives:1,n:'Zor'}};
  function createMinesState(mode,diff){
    const dk=(diff==='hard')?'hard':'med',d=MS_CFG[dk];
    const cells=[];
    for(let i=0;i<d.w*d.h;i++)cells.push({m:false,o:false,f:false,n:0,by:0});
    return {
      mode:mode||'coop',diff:dk,w:d.w,h:d.h,totalMines:d.m,generated:false,
      cells,lives:d.lives,s1:0,s2:0,c1k:0,c2k:0,sec:0,status:'play',
      c1:{x:2,y:Math.floor(d.h/2)},c2:{x:d.w-3,y:Math.floor(d.h/2)},opened:0
    };
  }
  function startMsClock(){
    if(msTimer){clearInterval(msTimer);msTimer=null;}
    if(!m29IsHost)return;
    msTimer=setInterval(()=>{
      if(m29Game!=='mines'||!ms||ms.status!=='play'){clearInterval(msTimer);msTimer=null;return;}
      if(!ms.generated||m29Paused)return;
      ms.sec++;
      const el=document.getElementById('m29-ms-tm');if(el)el.textContent='⏱️ '+ms.sec+'sn';
      sendM29({kind:'MS_TICK',sec:ms.sec},true);
    },1000);
  }
  function updateMsCursorsDOM(){
    if(!ms)return;
    const grid=document.getElementById('m29-ms-grid');if(!grid)return;
    grid.querySelectorAll('.c-p1,.c-p2,.c-both').forEach(el=>el.classList.remove('c-p1','c-p2','c-both'));
    const i1=ms.c1.y*ms.w+ms.c1.x,i2=ms.c2.y*ms.w+ms.c2.x;
    const e1=grid.children[i1],e2=grid.children[i2];
    if(i1===i2){if(e1)e1.classList.add('c-both');}
    else{if(e1)e1.classList.add('c-p1');if(e2)e2.classList.add('c-p2');}
  }
  function msGenMines(safeIdx){
    const W=ms.w,H=ms.h,sx=safeIdx%W,sy=Math.floor(safeIdx/W);
    let placed=0;
    while(placed<ms.totalMines){
      const idx=Math.floor(Math.random()*W*H),x=idx%W,y=Math.floor(idx/W);
      if(ms.cells[idx].m)continue;
      if(Math.abs(x-sx)<=1&&Math.abs(y-sy)<=1)continue;
      ms.cells[idx].m=true;placed++;
    }
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const i=y*W+x;if(ms.cells[i].m)continue;
      let cnt=0;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        const nx=x+dx,ny=y+dy;
        if(nx>=0&&nx<W&&ny>=0&&ny<H&&ms.cells[ny*W+nx].m)cnt++;
      }
      ms.cells[i].n=cnt;
    }
    ms.generated=true;
  }
  function msRevealHost(idx,fromHost,isChordChild){
    if(!ms||ms.status!=='play')return;
    const W=ms.w,H=ms.h,c=ms.cells[idx];if(!c||c.f)return;
    if(c.o){
      if(!isChordChild&&c.n>0){
        const cx=idx%W,cy=Math.floor(idx/W),nbrs=[];let fCnt=0;
        for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
          if(!dx&&!dy)continue;
          const nx=cx+dx,ny=cy+dy;
          if(nx>=0&&nx<W&&ny>=0&&ny<H){const ni=ny*W+nx,nc=ms.cells[ni];nbrs.push(ni);if(nc.f||(nc.o&&nc.m))fCnt++;}
        }
        if(fCnt===c.n)nbrs.forEach(ni=>{if(!ms.cells[ni].o&&!ms.cells[ni].f)msRevealHost(ni,fromHost,true);});
      }
      return;
    }
    if(!ms.generated)msGenMines(idx);
    if(c.m){
      c.o=true;c.by=fromHost?1:2;sfx('die');
      if(fromHost)ms.c1k=0;else ms.c2k=0;
      if(ms.mode==='coop'){
        ms.lives--;
        if(ms.lives<=0){ms.status='lose';ms.cells.forEach(x=>{if(x.m)x.o=true;});if(msTimer){clearInterval(msTimer);msTimer=null;}}
      }else{
        if(fromHost)ms.s1=Math.max(0,ms.s1-25);else ms.s2=Math.max(0,ms.s2-25);
      }
      return;
    }
    const q=[idx];let count=0;
    while(q.length){
      const cur=q.shift(),cell=ms.cells[cur];
      if(cell.o||cell.f||cell.m)continue;
      cell.o=true;cell.by=fromHost?1:2;ms.opened++;count++;
      if(cell.n===0){
        const cx=cur%W,cy=Math.floor(cur/W);
        for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
          const nx=cx+dx,ny=cy+dy;
          if(nx>=0&&nx<W&&ny>=0&&ny<H){const ni=ny*W+nx;if(!ms.cells[ni].o&&!ms.cells[ni].m)q.push(ni);}
        }
      }
    }
    if(!isChordChild){if(fromHost)ms.c1k++;else ms.c2k++;}
    const mult=Math.min(3,1+Math.floor((fromHost?ms.c1k:ms.c2k)/4));
    const pts=count*mult+(count>=6?5:0);
    if(fromHost)ms.s1+=pts;else ms.s2+=pts;
    sfx('click');
    if(ms.opened>=W*H-ms.totalMines){ms.status='win';sfx('win');if(msTimer){clearInterval(msTimer);msTimer=null;}}
  }
  function msFlagHost(idx){if(!ms||ms.status!=='play')return;const c=ms.cells[idx];if(!c||c.o)return;c.f=!c.f;sfx('click');}

  /* ==========================================================================
     OYUN 15: 🐍 NEON YILAN PRO (DUVARLI & LABİRENT • DİNAMİK HIZLANMA • ATEŞ BİBERİ)
     ========================================================================== */
  const SN_W=28,SN_H=20,SN_T=24;
  function createSnakeState(mapMode,prev){
    mapMode=(mapMode==='maze')?'maze':'wall';
    const walls=[];
    if(mapMode==='maze'){
      for(let y=4;y<=15;y++){if(y!==9&&y!==10){walls.push({x:9,y});walls.push({x:18,y});}}
      for(let x=12;x<=15;x++){walls.push({x,y:4});walls.push({x,y:15});}
    }
    const s={
      mapMode,walls,eaten:0,
      p1:{body:[{x:4,y:10},{x:3,y:10},{x:2,y:10}],dir:'R',q:[],sc:0,chili:0,boost:0,stam:100},
      p2:{body:[{x:23,y:10},{x:24,y:10},{x:25,y:10}],dir:'L',q:[],sc:0,chili:0,boost:0,stam:100},
      w1:prev?prev.w1:0,w2:prev?prev.w2:0,
      apples:[],item:null,tick:0,win:0,roundMsg:'',gBoost:false
    };
    spawnSnakeFood(s);spawnSnakeFood(s);
    return s;
  }
  function snQueueDir(p,dir){
    const opp={U:'D',D:'U',L:'R',R:'L'};
    const last=p.q.length?p.q[p.q.length-1]:p.dir;
    if(dir===last||opp[last]===dir)return;
    if(p.q.length<2)p.q.push(dir);else p.q[1]=dir;
  }
  function snOccupied(s,x,y){
    return s.walls.some(w=>w.x===x&&w.y===y)||s.p1.body.some(b=>b.x===x&&b.y===y)||s.p2.body.some(b=>b.x===x&&b.y===y)||s.apples.some(a=>a.x===x&&a.y===y)||(s.item&&s.item.x===x&&s.item.y===y);
  }
  function spawnSnakeFood(s){
    for(let t=0;t<80;t++){
      const x=Math.floor(Math.random()*SN_W),y=Math.floor(Math.random()*SN_H);
      if(!snOccupied(s,x,y)){s.apples.push({x,y});return;}
    }
  }
  function stepSnakeHost(){
    if(!sn||sn.win||m29Paused)return;
    sn.tick++;
    const want1=Boolean(keys['Space']||keys['ShiftLeft']||keys['ShiftRight']);
    const want2=Boolean(sn.gBoost);
    const p1Boost=(sn.p1.chili>0)||(want1&&sn.p1.stam>=14);
    const p2Boost=(sn.p2.chili>0)||(want2&&sn.p2.stam>=14);
    sn.p1.boost=p1Boost?1:0;sn.p2.boost=p2Boost?1:0;
    if(sn.p1.chili>0)sn.p1.chili--;else sn.p1.stam=p1Boost?Math.max(0,sn.p1.stam-13):Math.min(100,sn.p1.stam+5);
    if(sn.p2.chili>0)sn.p2.chili--;else sn.p2.stam=p2Boost?Math.max(0,sn.p2.stam-13):Math.min(100,sn.p2.stam+5);

    let headOnCrash=false;
    const oldH1={x:sn.p1.body[0].x,y:sn.p1.body[0].y},oldH2={x:sn.p2.body[0].x,y:sn.p2.body[0].y};
    const doMove=(p,other,steps,isSecond)=>{
      for(let st=0;st<steps;st++){
        if(p.q.length)p.dir=p.q.shift();
        const h={x:p.body[0].x,y:p.body[0].y};
        if(p.dir==='U')h.y--;else if(p.dir==='D')h.y++;else if(p.dir==='L')h.x--;else h.x++;
        if(h.x<0||h.x>=SN_W||h.y<0||h.y>=SN_H)return false;
        if(sn.walls.some(w=>w.x===h.x&&w.y===h.y))return false;
        if(p.body.slice(0,-1).some(b=>b.x===h.x&&b.y===h.y))return false;
        if(isSecond&&other.body[0]&&other.body[0].x===h.x&&other.body[0].y===h.y){headOnCrash=true;return false;}
        if(other.body.some(b=>b.x===h.x&&b.y===h.y))return false;
        p.body.unshift(h);
        const ai=sn.apples.findIndex(a=>a.x===h.x&&a.y===h.y);
        if(ai>=0){sn.apples.splice(ai,1);p.sc+=10;sn.eaten++;sfx('gem');spawnSnakeFood(sn);}
        else if(sn.item&&sn.item.x===h.x&&sn.item.y===h.y){
          const it=sn.item;sn.item=null;sfx('power');
          if(it.kind==='star'){p.sc+=30;p.body.push(Object.assign({},p.body[p.body.length-1]));}
          else if(it.kind==='chili'){p.sc+=25;p.chili=22;}
          else if(it.kind==='cut'){p.sc+=15;if(p.body.length>4)p.body.splice(-2,2);}
        }else{p.body.pop();}
      }
      return true;
    };

    const ok1=doMove(sn.p1,sn.p2,(p1Boost&&sn.tick%2===0)?2:1,false);
    const ok2=doMove(sn.p2,sn.p1,(p2Boost&&sn.tick%2===0)?2:1,true);
    if(sn.p1.body[0].x===oldH2.x&&sn.p1.body[0].y===oldH2.y&&sn.p2.body[0].x===oldH1.x&&sn.p2.body[0].y===oldH1.y)headOnCrash=true;
    let d1=!ok1||headOnCrash,d2=!ok2||headOnCrash;
    if(!d1&&!d2&&sn.p1.body[0].x===sn.p2.body[0].x&&sn.p1.body[0].y===sn.p2.body[0].y){d1=true;d2=true;}
    if(d1||d2){
      sfx('die');
      if(d1&&d2){sn.win=3;sn.roundMsg='💥 KAFA KAFAYA ÇARPIŞMA! BERABERE!';}
      else if(d1){sn.p2.sc+=50;sn.w2++;sn.win=2;sn.roundMsg=`🏆 ${guestName()} KAZANDI! (Seri: ${sn.w1}-${sn.w2})`;}
      else{sn.p1.sc+=50;sn.w1++;sn.win=1;sn.roundMsg=`🏆 ${hostName()} KAZANDI! (Seri: ${sn.w1}-${sn.w2})`;}
      sendM29({kind:'SN_STATE',state:sn});updateSnakeHud();drawSnake();return;
    }
    if(!sn.item&&sn.tick%26===0){
      const kinds=[{kind:'star',ic:'⭐',col:'#fde047'},{kind:'chili',ic:'🌶️',col:'#ef4444'},{kind:'cut',ic:'✂️',col:'#22c55e'}];
      const pk=kinds[Math.floor(Math.random()*kinds.length)];
      for(let t=0;t<40;t++){
        const ix=Math.floor(Math.random()*SN_W),iy=Math.floor(Math.random()*SN_H);
        if(!snOccupied(sn,ix,iy)){sn.item=Object.assign({x:ix,y:iy,ttl:60},pk);break;}
      }
    }
    if(sn.item){sn.item.ttl--;if(sn.item.ttl<=0)sn.item=null;}
    sendM29({kind:'SN_STATE',state:sn},true);
    updateSnakeHud();drawSnake();
  }
  function updateSnakeHud(){
    if(!sn)return;
    const el=document.getElementById('m29-sn-sc');if(el)el.textContent=`🔵 ${hostName()}: ${sn.p1.sc} (${sn.w1}🏆)  —  🩷 ${guestName()}: ${sn.p2.sc} (${sn.w2}🏆)`;
    const stEl=document.getElementById('m29-sn-st');if(stEl)stEl.style.width=(m29IsHost?sn.p1.stam:sn.p2.stam)+'%';
  }
  function drawSnake(){
    if(!snCanvas||!sn)return;
    const ctx=snCanvas.getContext('2d'),W=SN_W*SN_T,H=SN_H*SN_T;
    ctx.globalAlpha=1;
    ctx.fillStyle='#060b16';ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(51,65,85,0.25)';ctx.lineWidth=1;
    for(let x=0;x<=SN_W;x++){ctx.beginPath();ctx.moveTo(x*SN_T,0);ctx.lineTo(x*SN_T,H);ctx.stroke();}
    for(let y=0;y<=SN_H;y++){ctx.beginPath();ctx.moveTo(0,y*SN_T);ctx.lineTo(W,y*SN_T);ctx.stroke();}
    ctx.strokeStyle='#ef4444';ctx.lineWidth=4;ctx.strokeRect(2,2,W-4,H-4);
    sn.walls.forEach(w=>{ctx.fillStyle='#334155';ctx.fillRect(w.x*SN_T+1,w.y*SN_T+1,SN_T-2,SN_T-2);ctx.strokeStyle='#64748b';ctx.strokeRect(w.x*SN_T+1,w.y*SN_T+1,SN_T-2,SN_T-2);});
    sn.apples.forEach(a=>{
      const ax=a.x*SN_T+SN_T/2,ay=a.y*SN_T+SN_T/2;
      ctx.fillStyle='rgba(239,68,68,0.24)';ctx.beginPath();ctx.arc(ax,ay,12,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#ef4444';ctx.beginPath();ctx.arc(ax,ay,8,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#4ade80';ctx.fillRect(ax-1,a.y*SN_T+3,3,5);
    });
    if(sn.item){
      const ix=sn.item.x*SN_T+SN_T/2,iy=sn.item.y*SN_T+SN_T/2;
      ctx.fillStyle='rgba(253,224,71,0.22)';ctx.beginPath();ctx.arc(ix,iy,13,0,Math.PI*2);ctx.fill();
      ctx.font='18px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(sn.item.ic,ix,iy+1);
    }
    const drawOne=(p,cHead,cBody)=>{
      p.body.forEach((seg,i)=>{
        if(i===0){
          ctx.fillStyle=p.chili>0?'rgba(239,68,68,0.28)':(p.boost?'rgba(253,224,71,0.3)':'rgba(56,189,248,0.22)');
          ctx.beginPath();ctx.arc(seg.x*SN_T+SN_T/2,seg.y*SN_T+SN_T/2,p.boost?17:14,0,Math.PI*2);ctx.fill();
        }
        ctx.fillStyle=i===0?(p.chili>0?'#fb923c':cHead):cBody;
        const pad=i===0?1:2.5;
        ctx.beginPath();ctx.roundRect?ctx.roundRect(seg.x*SN_T+pad,seg.y*SN_T+pad,SN_T-pad*2,SN_T-pad*2,i===0?7:5):ctx.fillRect(seg.x*SN_T+pad,seg.y*SN_T+pad,SN_T-pad*2,SN_T-pad*2);
        ctx.fill();
        if(i===0){
          ctx.fillStyle='#0f172a';
          ctx.beginPath();ctx.arc(seg.x*SN_T+8,seg.y*SN_T+9,2.5,0,Math.PI*2);ctx.arc(seg.x*SN_T+16,seg.y*SN_T+9,2.5,0,Math.PI*2);ctx.fill();
        }
      });
    };
    drawOne(sn.p1,'#38bdf8','#0284c7');drawOne(sn.p2,'#f472b6','#db2777');
    if(sn.win){
      ctx.fillStyle='rgba(5,10,20,0.78)';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#fde047';ctx.font='900 26px Segoe UI, sans-serif';ctx.textAlign='center';
      ctx.fillText(sn.roundMsg,W/2,H/2-8);
      ctx.fillStyle='#cbd5e1';ctx.font='700 16px Segoe UI, sans-serif';
      ctx.fillText('Yukarıdan "🔄 Yeni El" butonuna bas!',W/2,H/2+26);
    }
  }
  function scheduleSnakeHost(){
    if(m29Game!=='snake'||!sn||sn.win||m29Paused||!m29IsHost){snakeTimer=null;return;}
    const delay=Math.max(72,108-(sn.eaten||0)*2);
    snakeTimer=setTimeout(()=>{
      stepSnakeHost();
      if(m29Game==='snake'&&sn&&!sn.win&&!m29Paused)scheduleSnakeHost();
      else snakeTimer=null;
    },delay);
  }
  function startSnakeLoop(){
    stopLoops();
    if(m29IsHost&&sn&&!sn.win&&!m29Paused)scheduleSnakeHost();
    updateSnakeHud();drawSnake();
  }

  /* ==========================================================================
     OYUN 16: 🔥💧 ATEŞ VE SU PRO (20 SEVİYE • HİLESİZ ELEMENT NABZI • GİZLİ İPUCU)
     ========================================================================== */
  const FW_T=32,FW_COLS=26,FW_ROWS=16,FW_W=832,FW_H=512;
  const FW_THEMES={
    stone:{n:'🏛️ Kadim Taş Tapınak',bg1:'#17121f',bg2:'#0c0912',brick:'#352f42',brickTop:'#4d4460',amb:'#fb923c'},
    forest:{n:'🌿 Zümrüt Orman Harabeleri',bg1:'#0e1f19',bg2:'#07120e',brick:'#244235',brickTop:'#386650',amb:'#4ade80'},
    ice:{n:'❄️ Buzul Kristal Sarayı',bg1:'#0c1c30',bg2:'#060f1c',brick:'#26466b',brickTop:'#5ba3d9',amb:'#bae6fd'},
    volcano:{n:'🌋 Volkanik Güneş & Ay Kalesi',bg1:'#260c0f',bg2:'#120507',brick:'#451e22',brickTop:'#7a302d',amb:'#f97316'}
  };
  const FW_PINGS=['👇 Buraya!','🔘 Düğmeye Bas!','⏳ Bekle!','🚀 Hazırım!'];

  function createFwState(lvlIdx,fireIsHost,deathsCarry){
    lvlIdx=Math.max(0,Math.min(FW_LEVELS.length-1,Number(lvlIdx)||0));
    const lv=FW_LEVELS[lvlIdx];
    const grid=lv.map.map(r=>r.split(''));
    let fx=64,fy=400,ux=128,uy=400,fe={x:0,y:0},we={x:0,y:0},gems=[],crumbles=[],keyPos=null,iceBlocks=[],flameWalls=[];
    for(let y=0;y<FW_ROWS;y++)for(let x=0;x<FW_COLS;x++){
      const c=grid[y][x];
      if(c==='F'){fx=x*FW_T+4;fy=y*FW_T+4;grid[y][x]='.';}
      else if(c==='U'){ux=x*FW_T+4;uy=y*FW_T+4;grid[y][x]='.';}
      else if(c==='E'){fe={x:x*FW_T,y:y*FW_T-12};grid[y][x]='.';}
      else if(c==='O'){we={x:x*FW_T,y:y*FW_T-12};grid[y][x]='.';}
      else if(c==='r'){gems.push({id:gems.length,x:x*FW_T+16,y:y*FW_T+16,el:'fire',got:false});grid[y][x]='.';}
      else if(c==='b'){gems.push({id:gems.length,x:x*FW_T+16,y:y*FW_T+16,el:'water',got:false});grid[y][x]='.';}
      else if(c==='K'){keyPos={x:x*FW_T+16,y:y*FW_T+16,got:false};grid[y][x]='.';}
      else if(c==='I'){iceBlocks.push({gx:x,gy:y,alive:true});}
      else if(c==='V'){flameWalls.push({gx:x,gy:y,alive:true});}
      else if(c==='C'){crumbles.push({gx:x,gy:y,state:'solid',t:0});}
    }
    return {
      lvlIdx,theme:lv.theme||'stone',par:lv.par||65,
      fireIsHost:fireIsHost!==undefined?fireIsHost:true,
      grid,fe,we,gems,crumbles,keyPos,iceBlocks,flameWalls,
      fire:{x:fx,y:fy,tx:fx,ty:fy,vx:0,vy:0,w:22,h:28,onG:false,coyote:0,jBuf:0,onIce:false,cdPortal:0,cdPow:0,powFx:0,atDoor:false,dir:1,ping:'',pingT:0},
      water:{x:ux,y:uy,tx:ux,ty:uy,vx:0,vy:0,w:22,h:28,onG:false,coyote:0,jBuf:0,onIce:false,cdPortal:0,cdPow:0,powFx:0,atDoor:false,dir:1,ping:'',pingT:0},
      buttons:lv.buttons.map(b=>Object.assign({},b,{on:false})),
      levers:lv.levers.map(l=>Object.assign({},l,{on:false,cd:0})),
      gates:lv.gates.map(g=>Object.assign({},g,{open:0})),
      plats:lv.plats.map(p=>Object.assign({},p,{cx:p.x1*FW_T,cy:p.y1*FW_T,tcx:p.x1*FW_T,tcy:p.y1*FW_T,t:0,dir:1})),
      crates:lv.crates.map(c=>({x:c.gx*FW_T+2,y:c.gy*FW_T+4,tx:c.gx*FW_T+2,ty:c.gy*FW_T+4,vx:0,vy:0,w:28,h:28})),
      portals:lv.portals.map(p=>Object.assign({},p)),
      enemies:(lv.enemies||[]).map(e=>Object.assign({},e,{cx:e.x1*FW_T+16,cy:e.y1*FW_T+16,tcx:e.x1*FW_T+16,tcy:e.y1*FW_T+16,t:0,dir:1})),
      particles:[],status:'play',deadReason:'',t:0,elapsedSec:0,deaths:deathsCarry||0,earnedStars:0,
      gInp:{l:0,r:0,u:0,p:0}
    };
  }

  function fwSolidAt(gx,gy,el){
    if(gx<0||gx>=FW_COLS||gy<0||gy>=FW_ROWS)return true;
    const c=fw.grid[gy][gx];
    if(c==='#'||c==='S'||c==='L'||c==='W'||c==='A')return true;
    if(c==='X'&&el==='water')return true;
    if(c==='Y'&&el==='fire')return true;
    if(c==='I'){const ib=fw.iceBlocks.find(z=>z.gx===gx&&z.gy===gy);if(ib&&ib.alive)return true;}
    if(c==='V'){const vw=fw.flameWalls.find(z=>z.gx===gx&&z.gy===gy);if(vw&&vw.alive)return true;}
    if(c==='C'){const cr=fw.crumbles.find(z=>z.gx===gx&&z.gy===gy);if(!cr||cr.state!=='gone')return true;}
    return false;
  }
  function fwBoxHitsSolid(x,y,w,h,el){
    const x0=Math.floor(x/FW_T),x1=Math.floor((x+w-0.1)/FW_T);
    const y0=Math.floor(y/FW_T),y1=Math.floor((y+h-0.1)/FW_T);
    for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){if(fwSolidAt(gx,gy,el))return true;}
    for(let i=0;i<fw.gates.length;i++){
      const gt=fw.gates[i];if(gt.open>=0.85)continue;
      const gX=gt.gx*FW_T+6,gY=gt.gy*FW_T,gW=FW_T-12,gH=gt.h*FW_T*(1-gt.open);
      if(x<gX+gW&&x+w>gX&&y<gY+gH&&y+h>gY)return true;
    }
    return false;
  }
  function rectOverlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
  function fwSpawnPart(x,y,col,vy){
    if(fw.particles.length>75)return;
    fw.particles.push({x,y,vx:(Math.random()-0.5)*2.2,vy:vy||(-0.8-Math.random()*1.6),life:18+Math.random()*12,col,sz:2.5+Math.random()*2.3});
  }

  function stepFwHost(){
    if(!fw||fw.status!=='play'||m29Paused)return;
    fw.t++;
    fw.elapsedSec=Math.floor(fw.t/60);
    const hostInp={l:keys['KeyA']||keys['ArrowLeft']?1:0,r:keys['KeyD']||keys['ArrowRight']?1:0,u:keys['KeyW']||keys['ArrowUp']||keys['Space']?1:0,p:keys['KeyE']||keys['ShiftLeft']||keys['ShiftRight']?1:0};
    const guestInp=fw.gInp||{l:0,r:0,u:0,p:0};
    const fInp=fw.fireIsHost?hostInp:guestInp;
    const wInp=fw.fireIsHost?guestInp:hostInp;

    const activeTargets=new Set();
    fw.buttons.forEach(b=>{
      const br={x:b.gx*FW_T+4,y:b.gy*FW_T+20,w:24,h:12};
      b.on=rectOverlap(fw.fire,br)||rectOverlap(fw.water,br)||fw.crates.some(cr=>rectOverlap(cr,br));
      if(b.on)activeTargets.add(b.target);
    });
    fw.levers.forEach(l=>{
      if(l.cd>0)l.cd--;
      const lr={x:l.gx*FW_T+2,y:l.gy*FW_T+4,w:28,h:28};
      if(l.cd===0&&(rectOverlap(fw.fire,lr)||rectOverlap(fw.water,lr))){l.on=!l.on;l.cd=32;sfx('click');}
      if(l.on)activeTargets.add(l.target);
    });
    fw.gates.forEach(gt=>{
      const want=activeTargets.has(gt.id)?1:0;
      gt.open+=(want-gt.open)*0.14;if(Math.abs(want-gt.open)<0.02)gt.open=want;
    });
    fw.plats.forEach(pl=>{
      const ox=pl.cx,oy=pl.cy;
      if(pl.need){
        const want=activeTargets.has(pl.need)?1:0;
        if(pl.t<want)pl.t=Math.min(1,pl.t+pl.speed*0.4);
        else if(pl.t>want)pl.t=Math.max(0,pl.t-pl.speed*0.4);
      }else{
        pl.t+=pl.speed*0.25*pl.dir;
        if(pl.t>=1){pl.t=1;pl.dir=-1;}else if(pl.t<=0){pl.t=0;pl.dir=1;}
      }
      pl.cx=(pl.x1+(pl.x2-pl.x1)*pl.t)*FW_T;pl.cy=(pl.y1+(pl.y2-pl.y1)*pl.t)*FW_T;
      pl.dx=pl.cx-ox;pl.dy=pl.cy-oy;
    });
    fw.crumbles.forEach(cr=>{
      if(cr.state==='shake'){cr.t--;if(cr.t<=0){cr.state='gone';cr.t=195;}}
      else if(cr.state==='gone'){cr.t--;if(cr.t<=0)cr.state='solid';}
    });
    fw.enemies.forEach(en=>{
      en.t+=en.speed*en.dir;
      if(en.t>=1){en.t=1;en.dir=-1;}else if(en.t<=0){en.t=0;en.dir=1;}
      en.cx=(en.x1+(en.x2-en.x1)*en.t)*FW_T+16;
      en.cy=(en.y1+(en.y2-en.y1)*en.t)*FW_T+16;
    });

    const moveEntity=(p,other,inp,el)=>{
      if(p.cdPortal>0)p.cdPortal--;
      if(p.cdPow>0)p.cdPow--;
      if(p.powFx>0)p.powFx--;
      if(p.pingT>0)p.pingT--;
      if(p.onG)p.coyote=7;else if(p.coyote>0)p.coyote--;
      if(inp.u)p.jBuf=5;else if(p.jBuf>0)p.jBuf--;

      // ELEMENT PULSE (E / Shift): No free double-jump or pit-skipping cheese! Pure puzzle power!
      if(inp.p&&p.cdPow===0){
        p.cdPow=180;p.powFx=18;sfx('power');
        if(el==='fire'){
          fw.iceBlocks.forEach(ib=>{
            if(ib.alive&&Math.hypot(p.x+11-(ib.gx*FW_T+16),p.y+14-(ib.gy*FW_T+16))<68){
              ib.alive=false;praise('🔥 Buz Bloğu eritildi!');
              for(let k=0;k<10;k++)fwSpawnPart(ib.gx*FW_T+16,ib.gy*FW_T+16,'#bae6fd',-2.5);
            }
          });
          for(let k=0;k<8;k++)fwSpawnPart(p.x+11,p.y+14,'#fde047',-1.5);
        }else{
          fw.flameWalls.forEach(vw=>{
            if(vw.alive&&Math.hypot(p.x+11-(vw.gx*FW_T+16),p.y+14-(vw.gy*FW_T+16))<68){
              vw.alive=false;praise('💧 Alev Duvarı söndürüldü!');
              for(let k=0;k<10;k++)fwSpawnPart(vw.gx*FW_T+16,vw.gy*FW_T+16,'#38bdf8',-2.5);
            }
          });
          for(let k=0;k<8;k++)fwSpawnPart(p.x+11,p.y+14,'#38bdf8',-1.5);
        }
      }

      const targetVx=(inp.r-inp.l)*4.2;
      if(p.onIce){p.vx+=(targetVx-p.vx)*0.1;}
      else{p.vx=targetVx;}
      if(inp.r-inp.l!==0)p.dir=(inp.r-inp.l)>0?1:-1;

      if(p.jBuf>0&&p.coyote>0){p.vy=-10.8;p.onG=false;p.coyote=0;p.jBuf=0;sfx('jump');}
      p.vy=Math.min(11,p.vy+0.45);

      let nx=p.x+p.vx;
      if(Math.abs(p.vx)>0.05){
        fw.crates.forEach(cr=>{
          if(rectOverlap({x:nx,y:p.y,w:p.w,h:p.h},cr)){
            const pushX=cr.x+(p.vx>0?2.6:-2.6);
            if(!fwBoxHitsSolid(pushX,cr.y,cr.w,cr.h,'crate'))cr.x=pushX;
            else nx=p.vx>0?cr.x-p.w:cr.x+cr.w;
          }
        });
      }
      if(!fwBoxHitsSolid(nx,p.y,p.w,p.h,el))p.x=nx;else p.vx=0;

      let ny=p.y+p.vy;
      p.onG=false;p.onIce=false;
      fw.plats.forEach(pl=>{
        const pw=pl.w*FW_T;
        if(p.vy>=0&&p.x+p.w>pl.cx&&p.x<pl.cx+pw&&p.y+p.h<=pl.cy+12&&ny+p.h>=pl.cy){
          ny=pl.cy-p.h;p.vy=0;p.onG=true;
          if(!fwBoxHitsSolid(p.x+pl.dx,ny,p.w,p.h,el))p.x+=pl.dx;
        }
      });
      fw.crates.forEach(cr=>{
        if(p.vy>=0&&p.x+p.w>cr.x+2&&p.x<cr.x+cr.w-2&&p.y+p.h<=cr.y+8&&ny+p.h>=cr.y){
          ny=cr.y-p.h;p.vy=0;p.onG=true;
        }
      });
      // Co-op Head-Bounce
      if(p.vy>0&&p.x+p.w>other.x+3&&p.x<other.x+other.w-3&&p.y+p.h<=other.y+10&&ny+p.h>=other.y){
        ny=other.y-p.h;p.vy=inp.u?-11.0:0;p.onG=!inp.u;
        if(inp.u){sfx('bounce');fwSpawnPart(other.x+11,other.y,'#fde047',-2);}
      }
      if(fwBoxHitsSolid(p.x,ny,p.w,p.h,el)){
        if(p.vy>0){
          ny=Math.floor((ny+p.h)/FW_T)*FW_T-p.h;p.onG=true;
          const fyTile=Math.floor((ny+p.h+2)/FW_T);
          [Math.floor((p.x+4)/FW_T),Math.floor((p.x+p.w-4)/FW_T)].forEach(fxTile=>{
            if(fyTile>=0&&fyTile<FW_ROWS&&fxTile>=0&&fxTile<FW_COLS&&fw.grid[fyTile][fxTile]==='S')p.onIce=true;
            const cr=fw.crumbles.find(z=>z.gx===fxTile&&z.gy===fyTile&&z.state==='solid');
            if(cr){cr.state='shake';cr.t=27;}
          });
        }else{ny=(Math.floor(ny/FW_T)+1)*FW_T;}
        p.vy=0;
      }
      p.y=ny;

      // Wind Geyser
      const cx=Math.floor((p.x+p.w/2)/FW_T),cy=Math.floor((p.y+p.h-4)/FW_T);
      if(cy>=0&&cy<FW_ROWS&&cx>=0&&cx<FW_COLS&&fw.grid[cy][cx]==='^'){
        p.vy=-14.2;p.onG=false;p.coyote=0;sfx('bounce');
        for(let k=0;k<5;k++)fwSpawnPart(p.x+p.w/2,p.y+p.h,'#bae6fd',-3);
      }

      // Portals
      if(p.cdPortal===0){
        for(let i=0;i<fw.portals.length;i++){
          const pt=fw.portals[i];
          const aR={x:pt.ax*FW_T+4,y:pt.ay*FW_T+2,w:24,h:28},bR={x:pt.bx*FW_T+4,y:pt.by*FW_T+2,w:24,h:28};
          if(rectOverlap(p,aR)){p.x=pt.bx*FW_T+5;p.y=pt.by*FW_T+2;p.cdPortal=38;sfx('portal');break;}
          if(rectOverlap(p,bR)){p.x=pt.ax*FW_T+5;p.y=pt.ay*FW_T+2;p.cdPortal=38;sfx('portal');break;}
        }
      }

      // Hazards
      const footY=Math.floor((p.y+p.h+1)/FW_T),midX=Math.floor((p.x+p.w/2)/FW_T);
      if(footY>=0&&footY<FW_ROWS&&midX>=0&&midX<FW_COLS){
        const tile=fw.grid[footY][midX];
        if(tile==='A'||(tile==='W'&&el==='fire')||(tile==='L'&&el==='water')){
          fw.status='dead';fw.deaths++;
          fw.deadReason=tile==='A'?'☣️ Yeşil Asit ikinizi de eritir!':(el==='fire'?'💧 Ateş suya düştü!':'🔥 Su lava düştü!');
          sfx('die');
        }
      }
      if(fw.status==='play'){
        for(let i=0;i<fw.enemies.length;i++){
          const en=fw.enemies[i];
          if(Math.hypot(p.x+p.w/2-en.cx,p.y+p.h/2-en.cy)<19){
            fw.status='dead';fw.deaths++;fw.deadReason='⚔️ Tapınak Muhafızına yakalandınız!';sfx('die');break;
          }
        }
      }
      if(fw.keyPos&&!fw.keyPos.got&&Math.hypot(p.x+p.w/2-fw.keyPos.x,p.y+p.h/2-fw.keyPos.y)<24){
        fw.keyPos.got=true;sfx('key');praise('🔑 Altın Anahtar alındı! Çıkış kapıları açıldı!');
        for(let k=0;k<12;k++)fwSpawnPart(fw.keyPos.x,fw.keyPos.y,'#fde047',-2.4);
      }
      fw.gems.forEach(gm=>{
        if(!gm.got&&gm.el===el&&Math.hypot(p.x+p.w/2-gm.x,p.y+p.h/2-gm.y)<22){
          gm.got=true;sfx('gem');
          for(let k=0;k<6;k++)fwSpawnPart(gm.x,gm.y,el==='fire'?'#f87171':'#38bdf8',-2);
        }
      });
      if(fw.t%7===0)fwSpawnPart(p.x+p.w/2+(Math.random()-0.5)*10,p.y+6,el==='fire'?'#fb923c':'#38bdf8');
    };

    fw.crates.forEach(cr=>{
      cr.vy=Math.min(10,cr.vy+0.45);
      let ny=cr.y+cr.vy;
      if(fwBoxHitsSolid(cr.x,ny,cr.w,cr.h,'crate')){ny=Math.floor((ny+cr.h)/FW_T)*FW_T-cr.h;cr.vy=0;}
      cr.y=ny;
    });

    moveEntity(fw.fire,fw.water,fInp,'fire');
    if(fw.status==='play')moveEntity(fw.water,fw.fire,wInp,'water');

    const keyOk=!fw.keyPos||fw.keyPos.got;
    fw.fire.atDoor=keyOk&&rectOverlap(fw.fire,{x:fw.fe.x+2,y:fw.fe.y,w:28,h:44});
    fw.water.atDoor=keyOk&&rectOverlap(fw.water,{x:fw.we.x+2,y:fw.we.y,w:28,h:44});
    if(fw.status==='play'&&fw.fire.atDoor&&fw.water.atDoor){
      fw.status='win';sfx('win');
      const allGems=fw.gems.every(g=>g.got);
      const stars=1+(allGems?1:0)+(allGems&&fw.elapsedSec<=fw.par&&fw.deaths===0?1:0);
      fw.earnedStars=stars;
      const lvNum=String(fw.lvlIdx+1);
      if(!fwStars[lvNum]||stars>fwStars[lvNum]){fwStars[lvNum]=stars;saveFwStars();}
      sendM29({kind:'FW_EVENT',ev:'win',lvlIdx:fw.lvlIdx,stars,allStars:fwStars});renderM29();
    }
    if(fw.status==='dead'){sendM29({kind:'FW_EVENT',ev:'dead',reason:fw.deadReason});}
    for(let i=fw.particles.length-1;i>=0;i--){
      const pt=fw.particles[i];pt.x+=pt.vx;pt.y+=pt.vy;pt.life--;
      if(pt.life<=0)fw.particles.splice(i,1);
    }
  }

  function drawFw(){
    if(!fwCanvas||!fw)return;
    const ctx=fwCanvas.getContext('2d'),t=fw.t*0.08,th=FW_THEMES[fw.theme]||FW_THEMES.stone;
    ctx.globalAlpha=1;
    const bg=ctx.createLinearGradient(0,0,0,FW_H);
    bg.addColorStop(0,th.bg1);bg.addColorStop(1,th.bg2);
    ctx.fillStyle=bg;ctx.fillRect(0,0,FW_W,FW_H);
    ctx.strokeStyle='rgba(255,255,255,0.032)';ctx.lineWidth=1;
    for(let y=0;y<FW_ROWS;y++)for(let x=0;x<FW_COLS;x++)ctx.strokeRect(x*FW_T+(y%2?16:0),y*FW_T,FW_T,FW_T);

    [[140,120],[416,120],[690,120],[220,340],[610,340]].forEach(([tx,ty],i)=>{
      const fl=Math.sin(t*2+i)*6;
      const rg=ctx.createRadialGradient(tx,ty,4,tx,ty,64+fl);
      rg.addColorStop(0,th.amb+'38');rg.addColorStop(1,th.amb+'00');
      ctx.fillStyle=rg;ctx.beginPath();ctx.arc(tx,ty,68,0,Math.PI*2);ctx.fill();
      if(fw.theme==='stone'||fw.theme==='volcano'){
        ctx.fillStyle='#78350f';ctx.fillRect(tx-3,ty,6,15);
        ctx.fillStyle=th.amb;ctx.beginPath();ctx.arc(tx,ty-2,5+Math.sin(t*3+i)*1.2,0,Math.PI*2);ctx.fill();
      }
    });

    for(let y=0;y<FW_ROWS;y++)for(let x=0;x<FW_COLS;x++){
      const c=fw.grid[y][x],px=x*FW_T,py=y*FW_T;
      if(c==='#'||c==='S'){
        ctx.fillStyle=c==='S'?'#1e4e79':th.brick;ctx.fillRect(px,py,FW_T,FW_T);
        ctx.fillStyle=c==='S'?'#bae6fd':th.brickTop;ctx.fillRect(px+1,py+1,FW_T-2,5);
        ctx.strokeStyle='rgba(0,0,0,0.35)';ctx.strokeRect(px,py,FW_T,FW_T);
      }else if(c==='L'||c==='W'||c==='A'){
        const col=c==='L'?'#ef4444':(c==='W'?'#0ea5e9':'#22c55e');
        const hi=c==='L'?'#fde047':(c==='W'?'#bae6fd':'#bef264');
        ctx.fillStyle=col;ctx.fillRect(px,py+6,FW_T,FW_T-6);
        ctx.fillStyle=hi;ctx.fillRect(px,py+5+Math.sin(t*1.6+x*0.9)*2.5,FW_T,4);
      }else if(c==='X'||c==='Y'){
        ctx.fillStyle=c==='X'?'rgba(239,68,68,0.28)':'rgba(56,189,248,0.28)';ctx.fillRect(px+10,py,12,FW_T);
        ctx.strokeStyle=c==='X'?'#f87171':'#38bdf8';ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(px+16,py);ctx.lineTo(px+16,py+FW_T);ctx.stroke();
      }else if(c==='I'){
        const ib=fw.iceBlocks.find(z=>z.gx===x&&z.gy===y);
        if(ib&&ib.alive){
          ctx.fillStyle='rgba(125,211,252,0.72)';ctx.fillRect(px+2,py+2,FW_T-4,FW_T-4);
          ctx.strokeStyle='#e0f2fe';ctx.lineWidth=2;ctx.strokeRect(px+2,py+2,FW_T-4,FW_T-4);
          ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillText('🧊',px+16,py+21);
        }
      }else if(c==='V'){
        const vw=fw.flameWalls.find(z=>z.gx===x&&z.gy===y);
        if(vw&&vw.alive){
          ctx.fillStyle='rgba(239,68,68,0.68)';ctx.fillRect(px+2,py+2,FW_T-4,FW_T-4);
          ctx.strokeStyle='#fde047';ctx.lineWidth=2;ctx.strokeRect(px+2,py+2,FW_T-4,FW_T-4);
          ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillText('🔥',px+16,py+21);
        }
      }else if(c==='^'){
        ctx.fillStyle='#475569';ctx.fillRect(px+3,py+22,FW_T-6,10);
        ctx.strokeStyle='#bae6fd';ctx.lineWidth=2;
        const off=(fw.t*1.5)%18;
        ctx.beginPath();ctx.moveTo(px+10,py+20-off);ctx.lineTo(px+16,py+14-off);ctx.lineTo(px+22,py+20-off);ctx.stroke();
      }else if(c==='C'){
        const cr=fw.crumbles.find(z=>z.gx===x&&z.gy===y);
        if(cr&&cr.state!=='gone'){
          const sh=cr.state==='shake'?(Math.random()-0.5)*4:0;
          ctx.fillStyle=cr.state==='shake'?'#b45309':'#785a40';ctx.fillRect(px+sh,py,FW_T,16);
          ctx.strokeStyle='#291d14';ctx.strokeRect(px+sh,py,FW_T,16);
        }
      }
    }

    fw.portals.forEach(pt=>{
      [[pt.ax,pt.ay],[pt.bx,pt.by]].forEach(([gx,gy])=>{
        const cx=gx*FW_T+16,cy=gy*FW_T+16;
        ctx.fillStyle='rgba(255,255,255,0.12)';ctx.beginPath();ctx.ellipse(cx,cy,14,18,0,0,Math.PI*2);ctx.fill();
        ctx.strokeStyle=pt.col;ctx.lineWidth=3.5;ctx.beginPath();ctx.ellipse(cx,cy,10,14,0,0,Math.PI*2);ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,0.22)';ctx.fill();
      });
    });

    const locked=Boolean(fw.keyPos&&!fw.keyPos.got);
    const drawDoor=(d,col,ic,lit)=>{
      if(lit){ctx.fillStyle=col+'38';ctx.fillRect(d.x-5,d.y-5,42,54);}
      ctx.fillStyle='#1e1b2e';ctx.fillRect(d.x,d.y,32,44);
      ctx.strokeStyle=locked?'#64748b':col;ctx.lineWidth=3;ctx.strokeRect(d.x,d.y,32,44);
      ctx.font='19px sans-serif';ctx.textAlign='center';ctx.fillText(locked?'🔒':ic,d.x+16,d.y+28);
    };
    drawDoor(fw.fe,'#ef4444','🔥',fw.fire.atDoor);
    drawDoor(fw.we,'#38bdf8','💧',fw.water.atDoor);

    if(fw.keyPos&&!fw.keyPos.got){
      const kb=Math.sin(t*2.5)*4;
      ctx.fillStyle='rgba(253,224,71,0.24)';ctx.beginPath();ctx.arc(fw.keyPos.x,fw.keyPos.y+kb,15,0,Math.PI*2);ctx.fill();
      ctx.font='20px sans-serif';ctx.textAlign='center';ctx.fillText('🔑',fw.keyPos.x,fw.keyPos.y+6+kb);
    }

    const colHex={gold:'#f59e0b',purple:'#a855f7',green:'#22c55e'};
    fw.buttons.forEach(b=>{
      ctx.fillStyle='#475569';ctx.fillRect(b.gx*FW_T+4,b.gy*FW_T+26,24,6);
      ctx.fillStyle=colHex[b.col]||'#f59e0b';ctx.fillRect(b.gx*FW_T+7,b.gy*FW_T+(b.on?24:20),18,b.on?4:8);
    });
    fw.levers.forEach(l=>{
      const bx=l.gx*FW_T+16,by=l.gy*FW_T+28;
      ctx.fillStyle='#475569';ctx.fillRect(bx-8,by-4,16,6);
      ctx.strokeStyle=colHex[l.col]||'#a855f7';ctx.lineWidth=4;
      ctx.beginPath();ctx.moveTo(bx,by-4);ctx.lineTo(bx+(l.on?11:-11),by-20);ctx.stroke();
      ctx.fillStyle='#fde047';ctx.beginPath();ctx.arc(bx+(l.on?11:-11),by-20,4,0,Math.PI*2);ctx.fill();
    });
    fw.gates.forEach(gt=>{
      const h=gt.h*FW_T*(1-gt.open);if(h<=2)return;
      ctx.fillStyle=colHex[gt.col]||'#f59e0b';ctx.fillRect(gt.gx*FW_T+8,gt.gy*FW_T,16,h);
      ctx.strokeStyle='#0f172a';ctx.lineWidth=2;ctx.strokeRect(gt.gx*FW_T+8,gt.gy*FW_T,16,h);
    });
    fw.plats.forEach(pl=>{
      ctx.fillStyle=pl.need?'#7e22ce':'#64748b';ctx.fillRect(pl.cx,pl.cy,pl.w*FW_T,14);
      ctx.strokeStyle='#fde047';ctx.lineWidth=2;ctx.strokeRect(pl.cx,pl.cy,pl.w*FW_T,14);
    });
    fw.crates.forEach(cr=>{
      ctx.fillStyle='#92400e';ctx.fillRect(cr.x,cr.y,cr.w,cr.h);
      ctx.strokeStyle='#fde68a';ctx.lineWidth=2;ctx.strokeRect(cr.x,cr.y,cr.w,cr.h);
      ctx.beginPath();ctx.moveTo(cr.x,cr.y);ctx.lineTo(cr.x+cr.w,cr.y+cr.h);ctx.moveTo(cr.x+cr.w,cr.y);ctx.lineTo(cr.x,cr.y+cr.h);ctx.stroke();
    });
    fw.enemies.forEach(en=>{
      ctx.fillStyle='rgba(239,68,68,0.24)';ctx.beginPath();ctx.arc(en.cx,en.cy,16,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=en.kind==='golem'?'#991b1b':'#581c87';
      ctx.beginPath();ctx.arc(en.cx,en.cy,12,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#fde047';ctx.lineWidth=2;ctx.stroke();
      ctx.font='14px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(en.kind==='golem'?'👹':'👾',en.cx,en.cy+1);
    });
    fw.gems.forEach(gm=>{
      if(gm.got)return;
      const bob=Math.sin(t*2+gm.id)*3;
      ctx.fillStyle=gm.el==='fire'?'rgba(239,68,68,0.24)':'rgba(56,189,248,0.24)';
      ctx.beginPath();ctx.arc(gm.x,gm.y+bob,12,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=gm.el==='fire'?'#f87171':'#38bdf8';
      ctx.beginPath();ctx.moveTo(gm.x,gm.y-9+bob);ctx.lineTo(gm.x+8,gm.y+bob);ctx.lineTo(gm.x,gm.y+9+bob);ctx.lineTo(gm.x-8,gm.y+bob);ctx.closePath();ctx.fill();
    });
    fw.particles.forEach(pt=>{ctx.fillStyle=pt.col;ctx.globalAlpha=Math.max(0,pt.life/30);ctx.beginPath();ctx.arc(pt.x,pt.y,pt.sz,0,Math.PI*2);ctx.fill();});
    ctx.globalAlpha=1;

    const drawChar=(p,isFire)=>{
      const cx=p.x+p.w/2,cy=p.y+p.h/2;
      ctx.save();
      if(p.powFx>0){
        ctx.strokeStyle=isFire?'#fde047':'#bae6fd';ctx.lineWidth=3.5;
        ctx.beginPath();ctx.arc(cx,cy,26+(18-p.powFx)*2.2,0,Math.PI*2);ctx.stroke();
      }
      ctx.fillStyle=isFire?'rgba(249,115,22,0.24)':'rgba(56,189,248,0.24)';
      ctx.beginPath();ctx.arc(cx,cy+2,17,0,Math.PI*2);ctx.fill();
      const gr=ctx.createLinearGradient(cx,p.y,cx,p.y+p.h);
      if(isFire){gr.addColorStop(0,'#fde047');gr.addColorStop(0.5,'#f97316');gr.addColorStop(1,'#dc2626');}
      else{gr.addColorStop(0,'#e0f2fe');gr.addColorStop(0.5,'#38bdf8');gr.addColorStop(1,'#1d4ed8');}
      ctx.fillStyle=gr;
      ctx.beginPath();
      ctx.moveTo(cx,p.y-3+Math.sin(t*4)*2);
      ctx.quadraticCurveTo(p.x+p.w+3,cy,p.x+p.w-2,p.y+p.h);
      ctx.lineTo(p.x+2,p.y+p.h);
      ctx.quadraticCurveTo(p.x-3,cy,cx,p.y-3+Math.sin(t*4)*2);
      ctx.fill();
      ctx.fillStyle='#fff';
      const ex=p.dir>0?3:-3;
      ctx.beginPath();ctx.arc(cx-4+ex*0.4,cy+1,3.5,0,Math.PI*2);ctx.arc(cx+4+ex*0.4,cy+1,3.5,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#0f172a';
      ctx.beginPath();ctx.arc(cx-4+ex*0.8,cy+1,1.7,0,Math.PI*2);ctx.arc(cx+4+ex*0.8,cy+1,1.7,0,Math.PI*2);ctx.fill();
      if(p.pingT>0&&p.ping){
        ctx.fillStyle='rgba(15,23,42,0.92)';ctx.strokeStyle='#fde047';ctx.lineWidth=1.5;
        ctx.fillRect(cx-44,p.y-30,88,20);ctx.strokeRect(cx-44,p.y-30,88,20);
        ctx.fillStyle='#fde047';ctx.font='800 11px Segoe UI, sans-serif';ctx.textAlign='center';
        ctx.fillText(p.ping,cx,p.y-16);
      }
      ctx.restore();
    };
    drawChar(fw.fire,true);drawChar(fw.water,false);

    const tmEl=document.getElementById('m29-fw-tm');if(tmEl)tmEl.textContent=`⏱️ ${fw.elapsedSec}sn / 3⭐ Hedef ${fw.par}sn`;
    const amFire=(m29IsHost&&fw.fireIsHost)||(!m29IsHost&&!fw.fireIsHost);
    const myP=amFire?fw.fire:fw.water;
    const cdEl=document.getElementById('m29-fw-cd');if(cdEl)cdEl.style.width=`${Math.round(((180-myP.cdPow)/180)*100)}%`;

    if(fw.status==='dead'){
      ctx.fillStyle='rgba(15,5,10,0.78)';ctx.fillRect(0,0,FW_W,FW_H);
      ctx.fillStyle='#f87171';ctx.font='900 30px Segoe UI, sans-serif';ctx.textAlign='center';
      ctx.fillText(fw.deadReason||'💥 DİKKAT!',FW_W/2,FW_H/2-12);
      ctx.fillStyle='#fde047';ctx.font='700 17px Segoe UI, sans-serif';
      ctx.fillText('Tekrar denemek için "R" tuşuna veya Yeniden Başlat butonuna bas!',FW_W/2,FW_H/2+24);
    }else if(fw.status==='win'){
      const got=fw.gems.filter(g=>g.got).length,tot=fw.gems.length;
      const stStr='⭐'.repeat(fw.earnedStars||1)+'☆'.repeat(3-(fw.earnedStars||1));
      ctx.fillStyle='rgba(5,20,14,0.84)';ctx.fillRect(0,0,FW_W,FW_H);
      ctx.fillStyle='#4ade80';ctx.font='900 32px Segoe UI, sans-serif';ctx.textAlign='center';
      ctx.fillText(`🎉 SEVİYE ${fw.lvlIdx+1} TAMAMLANDI! ${stStr}`,FW_W/2,FW_H/2-22);
      ctx.fillStyle='#fde047';ctx.font='800 17px Segoe UI, sans-serif';
      ctx.fillText(`💎 Taş: ${got}/${tot} • ⏱️ Süre: ${fw.elapsedSec}sn • ${fw.lvlIdx<19?'Sonraki seviye için ENTER tuşuna bas!':'🏆 TÜM 20 TAPINAKTAN KAÇTINIZ!'}`,FW_W/2,FW_H/2+18);
    }
  }

  function pushFwGuestInput(force){
    if(m29IsHost||m29Game!=='fw'||!fw||!isLive()||m29Paused)return;
    const inp={
      l:keys['KeyA']||keys['ArrowLeft']?1:0,r:keys['KeyD']||keys['ArrowRight']?1:0,
      u:keys['KeyW']||keys['ArrowUp']||keys['Space']?1:0,p:keys['KeyE']||keys['ShiftLeft']||keys['ShiftRight']?1:0
    };
    const str=`${inp.l}${inp.r}${inp.u}${inp.p}`,now=Date.now();
    if(force||str!==lastGuestInpStr||now-lastGuestInpMs>120){
      lastGuestInpStr=str;lastGuestInpMs=now;
      sendM29({kind:'FW_INP',inp},!force);
    }
  }
  function startFwLoop(){
    stopLoops();
    const STEP=1000/60;let lastT=performance.now(),acc=0;
    const lerpXY=(o,xk,yk,txk,tyk,rate,dtSec)=>{
      if(Math.hypot(o[txk]-o[xk],o[tyk]-o[yk])>90){o[xk]=o[txk];o[yk]=o[tyk];}
      else{const a=1-Math.exp(-rate*dtSec);o[xk]+=(o[txk]-o[xk])*a;o[yk]+=(o[tyk]-o[yk])*a;}
    };
    const tick=(now)=>{
      if(m29Game!=='fw'||!fw){rafId=null;return;}
      const dt=Math.min(64,Math.max(0,now-lastT));lastT=now;
      const dtScale=dt/STEP,dtSec=dt/1000;
      if(m29IsHost){
        acc+=dt;let n=0;
        while(acc>=STEP&&n<3){stepFwHost();acc-=STEP;n++;}
      }else if(!m29Paused){
        fw.t+=dtScale;
        /* Light local horizontal prediction for Guest's own character */
        const myEl=fw.fireIsHost?'water':'fire';
        const myP=fw.fireIsHost?fw.water:fw.fire;
        const dx=(keys['KeyD']||keys['ArrowRight']?1:0)-(keys['KeyA']||keys['ArrowLeft']?1:0);
        if(fw.status==='play'&&dx!==0){
          myP.dir=dx>0?1:-1;
          const predX=myP.x+dx*4.2*dtScale;
          if(!fwBoxHitsSolid(predX,myP.y,myP.w,myP.h,myEl)&&Math.abs(predX-myP.tx)<42)myP.x=predX;
        }
        lerpXY(fw.fire,'x','y','tx','ty',22,dtSec);
        lerpXY(fw.water,'x','y','tx','ty',22,dtSec);
        fw.plats.forEach(p=>lerpXY(p,'cx','cy','tcx','tcy',18,dtSec));
        fw.crates.forEach(c=>lerpXY(c,'x','y','tx','ty',18,dtSec));
        fw.enemies.forEach(e=>lerpXY(e,'cx','cy','tcx','tcy',18,dtSec));
      }
      drawFw();rafId=requestAnimationFrame(tick);
    };
    rafId=requestAnimationFrame(tick);
    lastGuestInpStr='';
    syncInterval=setInterval(()=>{
      if(m29Game!=='fw'||!fw||!isLive()||m29Paused)return;
      if(m29IsHost){
        sendM29({
          kind:'FW_STATE',
          fx:Math.round(fw.fire.x),fy:Math.round(fw.fire.y),fd:fw.fire.dir,fa:fw.fire.atDoor?1:0,fc:fw.fire.cdPow,fp:fw.fire.powFx,fpg:fw.fire.ping,fpt:fw.fire.pingT,
          wx:Math.round(fw.water.x),wy:Math.round(fw.water.y),wd:fw.water.dir,wa:fw.water.atDoor?1:0,wc:fw.water.cdPow,wp:fw.water.powFx,wpg:fw.water.ping,wpt:fw.water.pingT,
          b:fw.buttons.map(x=>x.on?1:0),l:fw.levers.map(x=>x.on?1:0),g:fw.gates.map(x=>Math.round(x.open*100)),
          p:fw.plats.map(x=>[Math.round(x.cx),Math.round(x.cy)]),c:fw.crates.map(x=>[Math.round(x.x),Math.round(x.y)]),
          gm:fw.gems.map(x=>x.got?1:0),cr:fw.crumbles.map(x=>x.state==='solid'?0:(x.state==='shake'?1:2)),
          ib:fw.iceBlocks.map(x=>x.alive?1:0),vw:fw.flameWalls.map(x=>x.alive?1:0),
          en:fw.enemies.map(x=>[Math.round(x.cx),Math.round(x.cy)]),
          kg:fw.keyPos?(fw.keyPos.got?1:0):-1,es:fw.elapsedSec,st:fw.status,dr:fw.deadReason,est:fw.earnedStars
        },true);
      }else{
        pushFwGuestInput(false);
      }
    },25);
  }

  /* --------------------------------------------------------------------------
     6. AĞ MESAJ YÖNETİCİSİ
     -------------------------------------------------------------------------- */
  function hostOpenGame(game,opts){
    opts=opts||{};
    // Prevent duplicate next-round skip when both players click "Next" simultaneously
    if(game==='know'&&opts.fromRound&&know&&know.round!==opts.fromRound)return;
    if(game==='ttl'&&opts.fromRound&&ttl&&ttl.round!==opts.fromRound)return;
    stopLoops();if(window.MP1&&window.MP1.stopTimers)try{window.MP1.stopTimers();}catch(e){}m29Game=game;m29Paused=false;
    if(game==='know'){const kt=Boolean(opts.keepTurn&&know&&know.phase==='answer'&&!know.realAns&&!know.guessAns);know=createKnowState(opts.cont?know:null,opts.cat,opts.customQ,kt);sendM29({kind:'OPEN',game,state:know});}
    else if(game==='ttl'){ttl=createTtlState(opts.cont?ttl:null,opts.dur);sendM29({kind:'OPEN',game,state:ttl});}
    else if(game==='hockey'){hkMouse=null;hk=createHockeyState(opts.mode||'fast');sendM29({kind:'OPEN',game,mode:hk.mode});}
    else if(game==='mines'){ms=createMinesState(opts.mode||'coop',opts.diff||'med');sendM29({kind:'OPEN',game,state:ms});startMsClock();}
    else if(game==='snake'){sn=createSnakeState(opts.mapMode||'wall',opts.keep?sn:null);sendM29({kind:'OPEN',game,state:sn});}
    else if(game==='fw'){
      const fih=opts.swap?(fw?!fw.fireIsHost:true):(fw?fw.fireIsHost:true);
      const deaths=opts.keepDeaths&&fw&&fw.lvlIdx===opts.lvlIdx?fw.deaths:0;
      fwShowHint=false;
      fw=createFwState(opts.lvlIdx||0,fih,deaths);
      sendM29({kind:'OPEN',game,lvlIdx:fw.lvlIdx,fireIsHost:fw.fireIsHost,stars:fwStars,deaths:fw.deaths});
    }
    renderM29();
  }

  function handleM29(d){
    if(d.kind==='HELLO29'&&d.name){
      m29OtherName=String(d.name).slice(0,24);
      if(m29IsHost&&m29Game){m29Paused=false;pushM29FullSync();renderM29();}
      return;
    }
    if(d.kind==='REQ_SYNC'){if(m29IsHost&&m29Game)pushM29FullSync();return;}
    if(d.kind==='CLOSE'){closeM29Local();return;}
    if(d.kind==='REQ_OPEN'){if(m29IsHost)hostOpenGame(d.game,d.opts);return;}
    if(d.kind==='OPEN'){
      stopLoops();if(window.MP1&&window.MP1.stopTimers)try{window.MP1.stopTimers();}catch(e){}m29Game=d.game;m29Paused=false;
      if(d.game==='know')know=d.state;
      else if(d.game==='ttl'){ttl=d.state;if(ttl.phase==='guess')startTtlClock();}
      else if(d.game==='hockey'){hkMouse=null;hk=createHockeyState(d.mode||'fast',d.s1,d.s2,d.win);}
      else if(d.game==='mines')ms=d.state;
      else if(d.game==='snake')sn=d.state;
      else if(d.game==='fw'){
        fwShowHint=false;
        fw=createFwState(d.lvlIdx||0,d.fireIsHost,d.deaths||0);
        if(d.stars&&typeof d.stars==='object')fwStars=d.stars;
      }
      renderM29();return;
    }

    if(d.kind==='KNOW_ANS'&&know&&know.phase==='answer'){
      if(d.isReal)know.realAns=d.txt;else{know.guessAns=d.txt;know.bet=d.bet||1;}
      if(know.realAns&&know.guessAns){
        if(normTr(know.realAns)===normTr(know.guessAns)){
          know.phase='done';
          know.streak=(know.streak||0)+1;
          const sb=(know.streak%3===0)?15:0;
          const pts=20*(know.bet||1)+sb;
          know.gradePts=pts;
          know.gradeMsg=`💖 TAM İSABET! Birebir aynı cevap! (+${pts})${sb?' 🏆 3x SERİ!':''}`;
          if(know.subjectIsHost)know.s2+=pts;else know.s1+=pts;
          know.earnedPts+=20;know.maxPts+=20;
          know.hist.push({q:know.qText,r:know.realAns,g:know.guessAns,pts});sfx('win');
        }else{know.phase='grade';}
      }
      renderM29();return;
    }
    if(d.kind==='KNOW_GRADE'&&know&&know.phase==='grade'){applyKnowGrade(d.pts);renderM29();return;}

    if(d.kind==='TTL_LOCK'&&ttl){ttl.items=d.items;ttl.lieIdx=d.lieIdx;ttl.phase='guess';ttl.timeLeft=ttl.duration||35;if(m29IsHost)startTtlClock();renderM29();return;}
    if(d.kind==='TTL_TICK'&&ttl&&ttl.phase==='guess'){ttl.timeLeft=d.timeLeft;const el=document.getElementById('m29-ttl-tm');if(el)el.textContent='⏱️ '+ttl.timeLeft+'sn';return;}
    if(d.kind==='TTL_PICK'&&ttl&&ttl.phase==='guess'){applyTtlPick(d.idx);renderM29();return;}
    if(d.kind==='TTL_SYNC'&&ttl){ttl=d.state;renderM29();return;}

    if(d.kind==='HK_INP'&&m29IsHost&&hk){hk.gInput=d.inp;return;}
    if(d.kind==='HK_STATE'&&!m29IsHost&&hk){
      const scored=(d.s1>hk.s1||d.s2>hk.s2);
      if(scored){sfx('goal');addHkSparks(d.s2>hk.s2?20:HK_W-20,hk.b.y,d.s2>hk.s2?'#f472b6':'#38bdf8',16);}
      else if(d.ev==='hit'){sfx('hit');addHkSparks(d.bx,d.by,'#fde047',7);}
      if(d.win&&!hk.win)sfx(d.win===2?'win':'die');
      hk.p1.tx=d.p1x;hk.p1.ty=d.p1y;hk.p1.r=d.p1r;
      hk.p2.tx=d.p2x;hk.p2.ty=d.p2y;hk.p2.r=d.p2r;
      if(scored||d.gf>22){hk.p2.x=d.p2x;hk.p2.y=d.p2y;}
      hk.b.tx=d.bx;hk.b.ty=d.by;
      if(typeof d.bvx==='number')hk.b.vx=d.bvx;
      if(typeof d.bvy==='number')hk.b.vy=d.bvy;
      if(scored){hk.b.x=d.bx;hk.b.y=d.by;hk.trail=[];}
      hk.b.turbo=d.bt;hk.pow=d.pow;
      if(Array.isArray(d.bp))d.bp.forEach((by,i)=>{if(hk.bumpers[i])hk.bumpers[i].ty=by;});
      hk.s1=d.s1;hk.s2=d.s2;hk.win=d.win;hk.goalFlash=d.gf;hk.kmh=d.kmh;hk.banner=d.bn;hk.bannerT=d.bnt;
      const scEl=document.getElementById('m29-hk-sc');if(scEl)scEl.textContent=`${hostName()} ${hk.s1} — ${hk.s2} ${guestName()}`;
      return;
    }

    if(d.kind==='MS_CUR'&&ms){
      if(d.who===1)ms.c1={x:d.x,y:d.y};else ms.c2={x:d.x,y:d.y};
      updateMsCursorsDOM();return;
    }
    if(d.kind==='MS_ACT'&&m29IsHost&&ms){
      if(d.act==='open')msRevealHost(d.idx,false,false);
      else if(d.act==='flag')msFlagHost(d.idx);
      sendM29({kind:'MS_SYNC',state:ms});renderM29();return;
    }
    if(d.kind==='MS_TICK'&&!m29IsHost&&ms){ms.sec=d.sec;const el=document.getElementById('m29-ms-tm');if(el)el.textContent='⏱️ '+ms.sec+'sn';return;}
    if(d.kind==='MS_SYNC'&&ms){const prevSt=ms.status;ms=d.state;if(prevSt==='play'&&ms.status!=='play')sfx(ms.status==='win'?'win':'die');renderM29();return;}

    if(d.kind==='SN_DIR'&&m29IsHost&&sn){snQueueDir(sn.p2,d.dir);return;}
    if(d.kind==='SN_BOOST'&&m29IsHost&&sn){sn.gBoost=Boolean(d.on);return;}
    if(d.kind==='SN_STATE'&&!m29IsHost&&sn){const prevWin=sn.win,prevEaten=sn.eaten||0,hadItem=Boolean(sn.item);sn=d.state;if(sn.win&&!prevWin)sfx(sn.win===2?'win':'die');else if((sn.eaten||0)>prevEaten)sfx('gem');else if(hadItem&&!sn.item&&!sn.win)sfx('power');updateSnakeHud();drawSnake();return;}

    if(d.kind==='FW_INP'&&m29IsHost&&fw){fw.gInp=d.inp;return;}
    if(d.kind==='FW_PING'&&m29IsHost&&fw){const gp=fw.fireIsHost?fw.water:fw.fire;gp.ping=d.txt;gp.pingT=110;sfx('click');return;}
    if(d.kind==='FW_STATE'&&!m29IsHost&&fw){
      fw.fire.tx=d.fx;fw.fire.ty=d.fy;fw.fire.dir=d.fd;fw.fire.atDoor=Boolean(d.fa);fw.fire.cdPow=d.fc;fw.fire.powFx=d.fp;fw.fire.ping=d.fpg;fw.fire.pingT=d.fpt;
      fw.water.tx=d.wx;fw.water.ty=d.wy;fw.water.dir=d.wd;fw.water.atDoor=Boolean(d.wa);fw.water.cdPow=d.wc;fw.water.powFx=d.wp;fw.water.ping=d.wpg;fw.water.pingT=d.wpt;
      d.b.forEach((v,i)=>{if(fw.buttons[i])fw.buttons[i].on=Boolean(v);});
      d.l.forEach((v,i)=>{if(fw.levers[i])fw.levers[i].on=Boolean(v);});
      d.g.forEach((v,i)=>{if(fw.gates[i])fw.gates[i].open=v/100;});
      d.p.forEach((v,i)=>{if(fw.plats[i]){fw.plats[i].tcx=v[0];fw.plats[i].tcy=v[1];}});
      d.c.forEach((v,i)=>{if(fw.crates[i]){fw.crates[i].tx=v[0];fw.crates[i].ty=v[1];}});
      d.gm.forEach((v,i)=>{if(fw.gems[i]){if(v&&!fw.gems[i].got)sfx('gem');fw.gems[i].got=Boolean(v);}});
      d.cr.forEach((v,i)=>{if(fw.crumbles[i])fw.crumbles[i].state=v===0?'solid':(v===1?'shake':'gone');});
      d.ib.forEach((v,i)=>{if(fw.iceBlocks[i]){if(!v&&fw.iceBlocks[i].alive)sfx('power');fw.iceBlocks[i].alive=Boolean(v);}});
      d.vw.forEach((v,i)=>{if(fw.flameWalls[i]){if(!v&&fw.flameWalls[i].alive)sfx('power');fw.flameWalls[i].alive=Boolean(v);}});
      d.en.forEach((v,i)=>{if(fw.enemies[i]){fw.enemies[i].tcx=v[0];fw.enemies[i].tcy=v[1];}});
      if(fw.keyPos&&d.kg>=0){if(d.kg&&!fw.keyPos.got)sfx('key');fw.keyPos.got=Boolean(d.kg);}
      fw.elapsedSec=d.es;fw.status=d.st;fw.deadReason=d.dr;fw.earnedStars=d.est;
      return;
    }
    if(d.kind==='FW_EVENT'&&fw){
      if(d.ev==='win'){fw.status='win';fw.earnedStars=d.stars||1;sfx('win');if(d.allStars){fwStars=d.allStars;saveFwStars();}praise(`🎉 Seviye ${d.lvlIdx+1} (${'⭐'.repeat(d.stars||1)})!`);renderM29();}
      else if(d.ev==='dead'){fw.status='dead';fw.deadReason=d.reason||'';sfx('die');}
    }
  }

  /* --------------------------------------------------------------------------
     7. ARAYÜZ ÇİZİMİ (INPUT SNAPSHOT KORUMALI)
     -------------------------------------------------------------------------- */
  function ensurePanel(){
    const root=document.getElementById('mp1-root');if(!root)return null;
    const origPanel=root.querySelector(':scope > .mp-panel:not(#m29-panel)');
    if(origPanel)origPanel.style.display='none';
    let p=document.getElementById('m29-panel');
    if(!p){p=document.createElement('div');p.id='m29-panel';p.className='mp-panel';if(origPanel)origPanel.insertAdjacentElement('afterend',p);else root.appendChild(p);}
    return p;
  }

  function renderM29(){
    if(!m29Game)return;
    const p=ensurePanel();if(!p)return;
    const snap={},act=document.activeElement;
    const focusId=(act&&p.contains(act)&&act.id)?act.id:null;
    const selStart=(focusId&&typeof act.selectionStart==='number')?act.selectionStart:null;
    p.querySelectorAll('input[id],textarea[id]').forEach(el=>{snap[el.id]=el.value;});

    const hName=hostName(),gName=guestName();
    const pauseBanner=m29Paused?`<div class="m29-pause-bar">⏸️ Partnerin bağlantısı koptu — oyun duraklatıldı. Aynı 4 haneli kodla tekrar katılınca kaldığınız yerden devam edecek!</div>`:'';

    if(m29Game==='know'&&know){
      const amSub=(m29IsHost&&know.subjectIsHost)||(!m29IsHost&&!know.subjectIsHost);
      const subName=know.subjectIsHost?hName:gName;
      const pct=know.maxPts>0?Math.round((know.earnedPts/know.maxPts)*100):0;
      p.innerHTML=pauseBanner+`<div class="m29-hdr">
        <h3>💕 Birbirimizi Ne Kadar Tanıyoruz? (Tur #${know.round})</h3>
        <button type="button" class="mp-btn" style="padding:4px 10px;min-height:30px;font-size:.73rem" onclick="M29.exit()">⬅️ 16 Oyun Menüsü</button>
      </div>
      <div class="m29-pill-row">
        ${[['all','🎲 Karışık'],['romantik','💖 Romantik'],['komik','😂 Komik'],['derin','🔥 Derin']].map(([k,l])=>`<button type="button" class="mp-btn ${know.cat===k?'pink':''}" style="padding:3px 9px;min-height:28px;font-size:.72rem" onclick="M29.start('know',{cont:true,cat:'${k}',keepTurn:true})">${l}</button>`).join('')}
        <button type="button" class="mp-btn blue" style="padding:3px 9px;min-height:28px;font-size:.72rem" onclick="M29.knowCustom()">✍️ Kendi Sorunu Sor</button>
      </div>
      <div class="m29-hud-bar">
        <span>🎯 ${esc(hName)}: ${know.s1} — ${esc(gName)}: ${know.s2} ${know.streak>=2?`• 🔥 Seri: ${know.streak}`:''}</span>
        <span style="color:#4ade80">💞 Uyum: %${pct} (${knowTitle(pct)})</span>
      </div>
      <div class="m29-meter"><div style="width:${pct}%"></div></div>
      <div class="pk-box" style="margin-top:8px">
        <div style="font-size:.76rem;color:#f472b6;font-weight:800;margin-bottom:4px">
          ${amSub?`🎤 BU TUR SENİN HAKKINDA! Gerçek cevabını yaz!`:`🔮 BU TUR ${esc(subName.toUpperCase())} HAKKINDA! Tahminini yaz!`}
        </div>
        <h3 style="color:#f8fafc;margin:4px 0 10px">"${esc(subName)}: ${esc(know.qText)}"</h3>
        ${know.phase==='answer'?(
          (amSub?know.realAns:know.guessAns)
          ?`<div class="mp-wait-pill">✅ Cevabını kilitledin! ${esc(m29OtherName)} yazıyor...</div>`
          :`${(amSub?know.guessAns:know.realAns)?`<div class="mp-wait-pill">✍️ ${esc(m29OtherName)} cevabını kilitledi!</div>`:''}
            ${!amSub?`<div class="m29-pill-row"><span style="font-size:.74rem;color:#94a3b8">Güven Bahsi:</span>
              <button type="button" class="mp-btn ${know.bet===1?'gold':''}" style="padding:3px 9px;min-height:28px;font-size:.72rem" onclick="M29.knowBet(1)">1x Normal (+20)</button>
              <button type="button" class="mp-btn ${know.bet===2?'pink':''}" style="padding:3px 9px;min-height:28px;font-size:.72rem" onclick="M29.knowBet(2)">🔥 2x Riskli Bahis! (+40 / -20)</button>
            </div>`:''}
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <input id="m29-know-inp" class="mp-inp" style="flex:1;min-width:180px;letter-spacing:0;text-align:left;font-size:.92rem" maxlength="100" placeholder="${amSub?'Gerçek cevabını yaz...':'Sence ne yazacak? Tahmin et...'}" onkeydown="if(event.key==='Enter')M29.knowSend()"/>
              <button type="button" class="mp-btn pink" onclick="M29.knowSend()">🔒 Kilitle</button>
            </div>`
        ):`
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:8px 0">
            <div style="background:#1e293b;border:2px solid #22c55e;border-radius:12px;padding:10px"><div style="font-size:.73rem;color:#4ade80;font-weight:800">✅ ${esc(subName)}'nın Gerçek Cevabı:</div><div style="font-size:1.05rem;font-weight:900;margin-top:4px">${esc(know.realAns)}</div></div>
            <div style="background:#1e293b;border:2px solid #38bdf8;border-radius:12px;padding:10px"><div style="font-size:.73rem;color:#38bdf8;font-weight:800">🔮 Tahmin Edilen ${know.bet===2?'(🔥 2x Bahis!)':''}:</div><div style="font-size:1.05rem;font-weight:900;margin-top:4px">${esc(know.guessAns)}</div></div>
          </div>
          ${know.phase==='grade'?(amSub?`
            <div style="font-size:.8rem;color:#fde047;font-weight:800;margin:8px 0 6px">⚖️ Tahmin ne kadar yakındı? Puanla:</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="mp-btn green" style="flex:1" onclick="M29.knowGrade(20)">🎯 Tam Bildi (+${20*know.bet})</button>
              <button type="button" class="mp-btn gold" style="flex:1" onclick="M29.knowGrade(10)">🤏 Çok Yaklaştı (+${10*know.bet})</button>
              <button type="button" class="mp-btn red" style="flex:1" onclick="M29.knowGrade(0)">😂 Alakası Yok (${know.bet===2?'-20':'0'})</button>
            </div>
          `:`<div class="mp-wait-pill">⏳ ${esc(subName)} tahminini puanlıyor...</div>`):`
            <div style="text-align:center;font-weight:900;color:#fde047;margin:8px 0">${esc(know.gradeMsg)}</div>
            <button type="button" class="mp-btn gold" style="width:100%" onclick="M29.knowNext()">➡️ Sıradaki Soru (Roller Değişir)</button>
          `}
        `}
      </div>
      ${know.hist.length?`<div style="font-size:.74rem;color:#94a3b8;margin-top:8px"><strong>Son Turlar:</strong> ${know.hist.slice(-3).reverse().map(h=>`<div>• ${esc(h.q)} → <span style="color:#4ade80">${esc(h.r)}</span> / <span style="color:#38bdf8">${esc(h.g)}</span> (${h.pts>=0?'+':''}${h.pts}p)</div>`).join('')}</div>`:''}`;
    }else if(m29Game==='ttl'&&ttl){
      const amWriter=(m29IsHost&&ttl.writerIsHost)||(!m29IsHost&&!ttl.writerIsHost);
      const wName=ttl.writerIsHost?hName:gName;
      p.innerHTML=pauseBanner+`<div class="m29-hdr">
        <h3>🤥 2 Doğru 1 Yalan (Tur #${ttl.round} • Jokersiz Saf Blöf)</h3>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          <button type="button" class="mp-btn ${ttl.duration===35?'gold':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('ttl',{cont:true,dur:35})">⏱️ 35sn (Orta)</button>
          <button type="button" class="mp-btn ${ttl.duration===20?'red':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('ttl',{cont:true,dur:20})">⚡ 20sn (Zor)</button>
          <button type="button" class="mp-btn" style="padding:3px 9px;min-height:28px;font-size:.72rem" onclick="M29.exit()">⬅️ Menü</button>
        </div>
      </div>
      <div class="m29-hud-bar">
        <span>${amWriter?'✍️ YAZAR SENSİN':'🕵️‍♂️ DEDEKTİF SENSİN'}</span>
        <span>${esc(hName)}: ${ttl.s1} ${ttl.st1>=2?'🔥'+ttl.st1:''} — ${ttl.s2} ${ttl.st2>=2?'🔥'+ttl.st2:''} :${esc(gName)}</span>
      </div>
      <div class="pk-box">
        ${ttl.phase==='write'?(amWriter?`
          <div style="background:rgba(56,189,248,.12);border:1px solid #38bdf8;border-radius:10px;padding:7px 10px;margin-bottom:8px;font-size:.78rem;display:flex;justify-content:space-between;align-items:center;gap:6px">
            <span>💡 <strong>Konu İlhamı:</strong> ${esc(ttl.idea)}</span>
            <button type="button" class="mp-btn" style="padding:3px 8px;min-height:26px;font-size:.7rem" onclick="M29.ttlIdea()">🔀 Değiştir</button>
          </div>
          <input id="m29-t1" class="mp-inp" style="width:100%;letter-spacing:0;text-align:left;font-size:.86rem;margin-bottom:7px;border-color:#22c55e" maxlength="140" placeholder="✅ 1. DOĞRU cümlen..."/>
          <input id="m29-t2" class="mp-inp" style="width:100%;letter-spacing:0;text-align:left;font-size:.86rem;margin-bottom:7px;border-color:#22c55e" maxlength="140" placeholder="✅ 2. DOĞRU cümlen..."/>
          <input id="m29-lie" class="mp-inp" style="width:100%;letter-spacing:0;text-align:left;font-size:.86rem;margin-bottom:10px;border-color:#ef4444" maxlength="140" placeholder="❌ YALAN cümlen (inandırıcı olsun!)..."/>
          <button type="button" class="mp-btn pink" style="width:100%" onclick="M29.ttlSend()">🔀 Karıştır & ${ttl.duration}sn Süreyi Başlat!</button>
        `:`<div class="mp-wait-pill">⏳ ${esc(wName)} senin için 2 doğru ve 1 yalan cümle hazırlıyor...</div>`):ttl.phase==='guess'?`
          <div style="text-align:center;margin-bottom:8px"><span id="m29-ttl-tm" class="tb-timer">⏱️ ${ttl.timeLeft}sn</span></div>
          <p style="font-size:.82rem;color:#fde047;font-weight:800;text-align:center;margin:0 0 6px">${amWriter?`🤫 ${esc(m29OtherName)} yalanını bulmaya çalışıyor! (Senin yalanın #${ttl.lieIdx+1})`:'👇 SÜRE BİTMEDEN YALAN OLAN CÜMLEYE TIKLA!'}</p>
          ${ttl.items.map((txt,i)=>`<button type="button" class="m29-ttl-opt" ${amWriter?'disabled':''} onclick="M29.ttlPick(${i})">${i+1}) ${esc(txt)}</button>`).join('')}
        `:`
          <div style="text-align:center;font-weight:900;font-size:1rem;color:#fde047;margin-bottom:8px">${esc(ttl.resMsg)}</div>
          ${ttl.items.map((txt,i)=>`<div class="m29-ttl-opt ${i===ttl.lieIdx?'lie':'truth'}" style="cursor:default"><strong>${i===ttl.lieIdx?'❌ YALAN':'✅ DOĞRU'}:</strong> ${esc(txt)} ${i===ttl.pickIdx?'<span style="float:right;color:#fde047">👈 Seçilen</span>':''}</div>`).join('')}
          <button type="button" class="mp-btn gold" style="width:100%;margin-top:10px" onclick="M29.ttlNext()">🔄 Rolleri Değiş & Sıradaki Tur</button>
        `}
      </div>`;
    }else if(m29Game==='hockey'&&hk){
      p.innerHTML=pauseBanner+`<div class="m29-hdr">
        <h3>🏒 Neon Air Hockey PRO (İlk 7 Gol)</h3>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          <button type="button" class="mp-btn ${hk.mode==='fast'?'blue':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('hockey',{mode:'fast'})">⚡ Hızlı Buz (Orta)</button>
          <button type="button" class="mp-btn ${hk.mode==='chaos'?'pink':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('hockey',{mode:'chaos'})">🔥 Pro Kaos (Zor)</button>
          <button type="button" class="mp-btn gold" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('hockey',{mode:'${hk.mode}'})">🔄 Rövanş</button>
          <button type="button" class="mp-btn" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.exit()">⬅️ Menü</button>
        </div>
      </div>
      <div class="m29-hud-bar">
        <span style="color:${m29IsHost?'#38bdf8':'#f472b6'}">${m29IsHost?'🔵 SOL KALE SENSİN':'🩷 SAĞ KALE SENSİN'}</span>
        <span id="m29-hk-sc" style="color:#fde047;font-size:.95rem">${esc(hName)} ${hk.s1} — ${hk.s2} ${esc(gName)}</span>
        <span style="color:#94a3b8;font-size:.71rem">⚡Süper Şut • 🔴Rakip Raketi Küçült • WASD / Fare</span>
      </div>
      <div id="m29-hk-box" class="m29-canvas-wrap"></div>`;
      if(!hkCanvas){
        hkCanvas=document.createElement('canvas');hkCanvas.width=HK_W;hkCanvas.height=HK_H;hkCanvas.className='m29-canvas';
        const setMouse=(e,on)=>{
          const r=hkCanvas.getBoundingClientRect();
          const cx=(e.touches?e.touches[0].clientX:e.clientX),cy=(e.touches?e.touches[0].clientY:e.clientY);
          hkMouse={active:on,x:(cx-r.left)*(HK_W/r.width),y:(cy-r.top)*(HK_H/r.height)};
        };
        hkCanvas.onpointerdown=e=>{e.preventDefault();try{hkCanvas.setPointerCapture(e.pointerId);}catch(err){}setMouse(e,true);if(!m29IsHost)pushHkGuestInput(true);};
        hkCanvas.onpointermove=e=>{if(e.pointerType==='mouse'||(hkMouse&&hkMouse.active)){setMouse(e,true);if(!m29IsHost)pushHkGuestInput(false);}};
        hkCanvas.onpointerup=()=>{if(hkMouse)hkMouse.active=false;};
        hkCanvas.onpointercancel=()=>{if(hkMouse)hkMouse.active=false;};
        hkCanvas.onpointerleave=()=>{if(hkMouse)hkMouse.active=false;};
      }
      document.getElementById('m29-hk-box').appendChild(hkCanvas);
      if(!m29Paused)startHockeyLoop();else drawHockey();
    }else if(m29Game==='mines'&&ms){
      const numCol=['','#38bdf8','#4ade80','#f87171','#c084fc','#fbbf24','#2dd4bf','#f472b6','#e2e8f0'];
      const flagsLeft=ms.totalMines-ms.cells.filter(c=>c.f||(c.o&&c.m)).length;
      p.innerHTML=pauseBanner+`<div class="m29-hdr">
        <h3>💣 Mayın Tarlası PRO (${ms.mode==='coop'?'🤝 Co-op':'⚔️ Yarış'} • ${ms.diff==='hard'?'🔴 Zor':'🟡 Orta'})</h3>
        <div style="display:flex;gap:4px;flex-wrap:wrap">
          <button type="button" class="mp-btn ${ms.mode==='coop'?'green':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('mines',{mode:'coop',diff:'${ms.diff}'})">🤝 Co-op</button>
          <button type="button" class="mp-btn ${ms.mode==='race'?'pink':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('mines',{mode:'race',diff:'${ms.diff}'})">⚔️ Yarış</button>
          <button type="button" class="mp-btn ${ms.diff==='med'?'gold':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('mines',{mode:'${ms.mode}',diff:'med'})">🟡 Orta (32💣)</button>
          <button type="button" class="mp-btn ${ms.diff==='hard'?'red':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('mines',{mode:'${ms.mode}',diff:'hard'})">🔴 Zor (52💣 • 1❤️)</button>
          <button type="button" class="mp-btn" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.exit()">⬅️ Menü</button>
        </div>
      </div>
      <div class="m29-hud-bar">
        <span>🚩 ${flagsLeft} • <span id="m29-ms-tm">⏱️ ${ms.sec}sn</span> ${ms.mode==='coop'?`• ${'❤️'.repeat(Math.max(0,ms.lives))}`:''}</span>
        <span>🔵 ${esc(hName)}: ${ms.s1} — 🩷 ${esc(gName)}: ${ms.s2}</span>
        <button type="button" class="mp-btn ${msFlagMode?'red':''}" style="padding:3px 9px;min-height:28px;font-size:.72rem" onclick="M29.msToggleFlag()">${msFlagMode?'🚩 Bayrak Modu: AÇIK':'⛏️ Kazma Modu'}</button>
      </div>
      ${ms.status!=='play'?`<div style="text-align:center;padding:10px;border-radius:11px;margin-bottom:8px;background:${ms.status==='win'?'rgba(34,197,94,.2)':'rgba(239,68,68,.2)'};border:2px solid ${ms.status==='win'?'#22c55e':'#ef4444'};font-weight:900">${ms.status==='win'?(ms.mode==='race'?(ms.s1>ms.s2?`🏆 ${esc(hName)} KAZANDI! (${ms.s1}-${ms.s2} • ${ms.sec}sn)`:(ms.s2>ms.s1?`🏆 ${esc(gName)} KAZANDI! (${ms.s2}-${ms.s1} • ${ms.sec}sn)`:`🤝 BERABERE! (${ms.s1}-${ms.s2} • ${ms.sec}sn)`)):`🎉 ${ms.sec} SANİYEDE TEMİZLENDİ!`):'💥 MAYINA BASTINIZ!'} <button type="button" class="mp-btn gold" style="margin-left:8px;padding:4px 10px;min-height:30px" onclick="M29.start('mines',{mode:'${ms.mode}',diff:'${ms.diff}'})">🔄 Yeni Tahta</button></div>`:''}
      <div class="m29-ms-wrap"><div id="m29-ms-grid" class="m29-ms-grid ${ms.diff==='hard'?'hard':''}" style="grid-template-columns:repeat(${ms.w},1fr)" oncontextmenu="event.preventDefault()">
        ${ms.cells.map((c,i)=>{
          const x=i%ms.w,y=Math.floor(i/ms.w);
          const is1=ms.c1.x===x&&ms.c1.y===y,is2=ms.c2.x===x&&ms.c2.y===y;
          const curCls=is1&&is2?'c-both':(is1?'c-p1':(is2?'c-p2':''));
          let txt='';
          if(c.o)txt=c.m?'💣':(c.n>0?`<span style="color:${numCol[c.n]}">${c.n}</span>`:'');
          else if(c.f)txt='🚩';
          return `<div class="m29-ms-cell ${c.o?'open':''} ${c.o&&c.m?'mine':''} ${curCls}" onclick="M29.msTap(${i})" oncontextmenu="event.preventDefault();M29.msFlag(${i})">${txt}</div>`;
        }).join('')}
      </div></div>
      <div style="text-align:center;font-size:.71rem;color:#94a3b8">💡 Saf mantık! Açık sayıya tıklarsan (bayraklar tamamsa) kalan komşuları tek hamlede açar. (WASD/Ok + Space/F veya Fare)</div>`;
    }else if(m29Game==='snake'&&sn){
      p.innerHTML=pauseBanner+`<div class="m29-hdr">
        <h3>🐍 Neon Yılan Arenası PRO (Hızlanan Tempo!)</h3>
        <div style="display:flex;gap:4px;flex-wrap:wrap">
          <button type="button" class="mp-btn ${sn.mapMode==='wall'?'gold':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('snake',{mapMode:'wall',keep:true})">🧱 Duvarlı (Orta)</button>
          <button type="button" class="mp-btn ${sn.mapMode==='maze'?'red':''}" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('snake',{mapMode:'maze',keep:true})">🏛️ Labirent (Zor)</button>
          <button type="button" class="mp-btn pink" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.start('snake',{mapMode:'${sn.mapMode}',keep:true})">🔄 Yeni El</button>
          <button type="button" class="mp-btn" style="padding:3px 8px;min-height:28px;font-size:.71rem" onclick="M29.exit()">⬅️ Menü</button>
        </div>
      </div>
      <div class="m29-hud-bar">
        <span style="color:${m29IsHost?'#38bdf8':'#f472b6'}">${m29IsHost?'🔵 MAVİ':'🩷 PEMBE'} ⚡<span class="m29-cd-bar"><div id="m29-sn-st" style="width:${m29IsHost?sn.p1.stam:sn.p2.stam}%"></div></span></span>
        <span id="m29-sn-sc" style="color:#fde047">🔵 ${esc(hName)}: ${sn.p1.sc} (${sn.w1}🏆)  —  🩷 ${esc(gName)}: ${sn.p2.sc} (${sn.w2}🏆)</span>
        <span style="color:#94a3b8;font-size:.71rem">Space: ⚡Turbo • ⭐+30 • 🌶️Ateş Biberi (+25) • ✂️Makas</span>
      </div>
      <div id="m29-sn-box" class="m29-canvas-wrap" style="max-width:672px"></div>
      <div class="m29-dpad">
        <button type="button" onclick="M29.snDir('L')">⬅️</button>
        <button type="button" onclick="M29.snDir('U')">⬆️</button>
        <button type="button" onclick="M29.snDir('D')">⬇️</button>
        <button type="button" onclick="M29.snDir('R')">➡️</button>
        <button type="button" style="background:#ca8a04;color:#0f172a" onpointerdown="M29.snBoost(1)" onpointerup="M29.snBoost(0)" onpointercancel="M29.snBoost(0)" onpointerleave="M29.snBoost(0)">⚡ Turbo</button>
      </div>`;
      if(!snCanvas){snCanvas=document.createElement('canvas');snCanvas.width=SN_W*SN_T;snCanvas.height=SN_H*SN_T;snCanvas.className='m29-canvas';}
      document.getElementById('m29-sn-box').appendChild(snCanvas);
      if(!m29Paused)startSnakeLoop();else drawSnake();
    }else if(m29Game==='fw'&&fw){
      const lv=FW_LEVELS[fw.lvlIdx],th=FW_THEMES[fw.theme]||FW_THEMES.stone;
      const amFire=(m29IsHost&&fw.fireIsHost)||(!m29IsHost&&!fw.fireIsHost);
      const totStars=Object.values(fwStars).reduce((a,b)=>a+(Number(b)||0),0);
      p.innerHTML=pauseBanner+`<div class="m29-hdr">
        <h3>🔥💧 ${esc(lv.name)} <span style="font-size:.76rem;color:#94a3b8">(${th.n} • ⭐ ${totStars}/60)</span></h3>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          <button type="button" class="mp-btn blue" style="padding:4px 9px;min-height:28px;font-size:.72rem" onclick="M29.fwHint()">${fwShowHint?'🙈 İpucunu Gizle':'💡 İpucu'}</button>
          <button type="button" class="mp-btn pink" style="padding:4px 9px;min-height:28px;font-size:.72rem" onclick="M29.fwStart(${fw.lvlIdx},true)">🔄 Rol Değiş</button>
          <button type="button" class="mp-btn gold" style="padding:4px 9px;min-height:28px;font-size:.72rem" onclick="M29.fwStart(${fw.lvlIdx},false,true)">↺ Yeniden (R)</button>
          ${fw.lvlIdx<19?`<button type="button" class="mp-btn green" style="padding:4px 9px;min-height:28px;font-size:.72rem" onclick="M29.fwStart(${fw.lvlIdx+1},false)">⏭️ Sv.${fw.lvlIdx+2}</button>`:''}
          <button type="button" class="mp-btn" style="padding:4px 9px;min-height:28px;font-size:.72rem" onclick="M29.exit()">⬅️ Menü</button>
        </div>
      </div>
      <div class="m29-lvl-grid">${FW_LEVELS.map((_,i)=>{
        const st=fwStars[String(i+1)]||0;
        return `<button type="button" class="m29-lvl-btn ${st>0?'ok':''} ${fw.lvlIdx===i?'cur':''}" onclick="M29.fwStart(${i},false)">${i+1}<br>${st>0?'⭐'.repeat(st):'·'}</button>`;
      }).join('')}</div>
      <div class="m29-hud-bar">
        <span style="color:${amFire?'#fb923c':'#38bdf8'}">${amFire?'🔥 ATEŞ (E: 🧊Buz Erit)':'💧 SU (E: 🔥Alev Söndür)'}<span class="m29-cd-bar"><div id="m29-fw-cd" style="width:100%"></div></span></span>
        <span id="m29-fw-tm" style="color:#fde047">⏱️ ${fw.elapsedSec}sn / 3⭐ Hedef ${fw.par}sn</span>
        <span style="color:#94a3b8;font-size:.71rem">WASD/Ok • E: Nabız • Q: İşaret • R: Yeniden</span>
      </div>
      ${fwShowHint?`<div class="m29-hint-box">💡 ${esc(lv.hint)}</div>`:''}
      <div id="m29-fw-box" class="m29-canvas-wrap"></div>
      <div class="m29-dpad">
        <button type="button" onpointerdown="M29.fwTouch('l',1)" onpointerup="M29.fwTouch('l',0)" onpointercancel="M29.fwTouch('l',0)" onpointerleave="M29.fwTouch('l',0)">⬅️ Sol</button>
        <button type="button" onpointerdown="M29.fwTouch('u',1)" onpointerup="M29.fwTouch('u',0)" onpointercancel="M29.fwTouch('u',0)" onpointerleave="M29.fwTouch('u',0)">⬆️ Zıpla</button>
        <button type="button" onpointerdown="M29.fwTouch('r',1)" onpointerup="M29.fwTouch('r',0)" onpointercancel="M29.fwTouch('r',0)" onpointerleave="M29.fwTouch('r',0)">➡️ Sağ</button>
        <button type="button" style="background:${amFire?'#dc2626':'#0284c7'};color:#fff" onpointerdown="M29.fwTouch('p',1)" onpointerup="M29.fwTouch('p',0)" onpointercancel="M29.fwTouch('p',0)" onpointerleave="M29.fwTouch('p',0)">⚡ Nabız (E)</button>
        <button type="button" style="background:#ca8a04;color:#0f172a" onclick="M29.fwPing()">📣 İşaret (Q)</button>
      </div>`;
      if(!fwCanvas){fwCanvas=document.createElement('canvas');fwCanvas.width=FW_W;fwCanvas.height=FW_H;fwCanvas.className='m29-canvas';}
      document.getElementById('m29-fw-box').appendChild(fwCanvas);
      if(!m29Paused)startFwLoop();else drawFw();
    }

    Object.keys(snap).forEach(id=>{const el=document.getElementById(id);if(el)el.value=snap[id];});
    if(focusId){
      const fe=document.getElementById(focusId);
      if(fe){try{fe.focus();if(selStart!==null&&fe.setSelectionRange)fe.setSelectionRange(selStart,selStart);}catch(e){}}
    }
  }

  /* --------------------------------------------------------------------------
     8. KLAVYE DİNLEYİCİSİ
     -------------------------------------------------------------------------- */
  let pingCycle=0;
  document.addEventListener('keydown',e=>{
    const v=document.getElementById('view-multi1');
    if(!v||v.classList.contains('hidden')||!m29Game)return;
    const tg=document.activeElement&&document.activeElement.tagName;
    if(tg==='INPUT'||tg==='TEXTAREA')return;
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();
    keys[e.code]=true;

    if(m29Game==='snake'&&sn&&!sn.win){
      if(e.code==='ArrowUp'||e.code==='KeyW')window.M29.snDir('U');
      else if(e.code==='ArrowDown'||e.code==='KeyS')window.M29.snDir('D');
      else if(e.code==='ArrowLeft'||e.code==='KeyA')window.M29.snDir('L');
      else if(e.code==='ArrowRight'||e.code==='KeyD')window.M29.snDir('R');
      else if(e.code==='Space'||e.code==='ShiftLeft'||e.code==='ShiftRight')window.M29.snBoost(1);
    }else if(m29Game==='mines'&&ms&&ms.status==='play'){
      const cur=m29IsHost?ms.c1:ms.c2;let moved=false;
      if((e.code==='ArrowUp'||e.code==='KeyW')&&cur.y>0){cur.y--;moved=true;}
      else if((e.code==='ArrowDown'||e.code==='KeyS')&&cur.y<ms.h-1){cur.y++;moved=true;}
      else if((e.code==='ArrowLeft'||e.code==='KeyA')&&cur.x>0){cur.x--;moved=true;}
      else if((e.code==='ArrowRight'||e.code==='KeyD')&&cur.x<ms.w-1){cur.x++;moved=true;}
      if(moved){
        updateMsCursorsDOM();
        sendM29({kind:'MS_CUR',who:m29IsHost?1:2,x:cur.x,y:cur.y},true);
      }else if(e.code==='Space'||e.code==='Enter')window.M29.msOpen(cur.y*ms.w+cur.x);
      else if(e.code==='KeyF'||e.code==='ShiftLeft'||e.code==='ShiftRight')window.M29.msFlag(cur.y*ms.w+cur.x);
    }else if(m29Game==='fw'&&fw){
      if(!m29IsHost)pushFwGuestInput(true);
      if(e.code==='KeyR'&&!e.repeat)window.M29.fwStart(fw.lvlIdx,false,true);
      else if(e.code==='KeyQ'&&!e.repeat)window.M29.fwPing();
      else if(e.code==='Enter'&&!e.repeat&&fw.status==='win'&&fw.lvlIdx<19)window.M29.fwStart(fw.lvlIdx+1,false);
    }else if(m29Game==='hockey'&&hk&&!m29IsHost){
      if(hkMouse)hkMouse.active=false;
      pushHkGuestInput(true);
    }
  });
  document.addEventListener('keyup',e=>{
    keys[e.code]=false;
    if(m29Game==='snake'&&(e.code==='Space'||e.code==='ShiftLeft'||e.code==='ShiftRight'))window.M29.snBoost(0);
    else if(m29Game==='fw'&&!m29IsHost)pushFwGuestInput(true);
    else if(m29Game==='hockey'&&!m29IsHost)pushHkGuestInput(true);
  });

  /* --------------------------------------------------------------------------
     9. PUBLIC API (window.M29)
     -------------------------------------------------------------------------- */
  window.M29={
    start:function(game,opts){
      if(!throttleOk(180))return;
      if(!isLive()){praise('Önce 4 haneli kodla odaya bağlan!');return;}
      if(m29IsHost)hostOpenGame(game,opts);
      else sendM29({kind:'REQ_OPEN',game,opts});
    },
    exit:function(){
      sendM29({kind:'CLOSE'});closeM29Local();
      if(window.MP1&&window.MP1.backToArena)window.MP1.backToArena();
    },
    knowBet:function(b){if(!know)return;know.bet=b;renderM29();},
    knowCustom:function(){
      const q=prompt('Partnerinle ilgili sormak istediğin özel soruyu yaz:');
      if(!q||!q.trim())return;
      window.M29.start('know',{cont:true,customQ:q.trim().slice(0,120)});
    },
    knowSend:function(){
      if(!throttleOk(250)||!know||know.phase!=='answer')return;
      const inp=document.getElementById('m29-know-inp');if(!inp||!inp.value.trim()){praise('Önce cevabını yaz!');return;}
      const txt=inp.value.trim().slice(0,100),amSub=(m29IsHost&&know.subjectIsHost)||(!m29IsHost&&!know.subjectIsHost);
      inp.value='';
      if(amSub)know.realAns=txt;else know.guessAns=txt;
      sendM29({kind:'KNOW_ANS',isReal:amSub,txt,bet:know.bet||1});
      if(know.realAns&&know.guessAns){
        if(normTr(know.realAns)===normTr(know.guessAns)){
          know.phase='done';
          know.streak=(know.streak||0)+1;
          const sb=(know.streak%3===0)?15:0;
          const pts=20*(know.bet||1)+sb;
          know.gradePts=pts;
          know.gradeMsg=`💖 TAM İSABET! Birebir aynı cevap! (+${pts})${sb?' 🏆 3x SERİ!':''}`;
          if(know.subjectIsHost)know.s2+=pts;else know.s1+=pts;
          know.earnedPts+=20;know.maxPts+=20;
          know.hist.push({q:know.qText,r:know.realAns,g:know.guessAns,pts});sfx('win');
        }else{know.phase='grade';}
      }
      renderM29();
    },
    knowGrade:function(pts){if(!throttleOk(250)||!know||know.phase!=='grade')return;applyKnowGrade(pts);sendM29({kind:'KNOW_GRADE',pts});renderM29();},
    knowNext:function(){window.M29.start('know',{cont:true,fromRound:know?know.round:0});},

    ttlIdea:function(){if(!ttl)return;ttl.idea=TTL_IDEAS[Math.floor(Math.random()*TTL_IDEAS.length)];renderM29();},
    ttlSend:function(){
      if(!throttleOk(250)||!ttl||ttl.phase!=='write')return;
      const t1=((document.getElementById('m29-t1')||{}).value||'').trim().slice(0,140);
      const t2=((document.getElementById('m29-t2')||{}).value||'').trim().slice(0,140);
      const lie=((document.getElementById('m29-lie')||{}).value||'').trim().slice(0,140);
      if(!t1||!t2||!lie){praise('Lütfen 2 doğru ve 1 yalan cümlenin tamamını doldur!');return;}
      const arr=[{txt:t1,isLie:false},{txt:t2,isLie:false},{txt:lie,isLie:true}].sort(()=>Math.random()-0.5);
      ttl.items=arr.map(x=>x.txt);ttl.lieIdx=arr.findIndex(x=>x.isLie);ttl.phase='guess';ttl.timeLeft=ttl.duration||35;
      sendM29({kind:'TTL_LOCK',items:ttl.items,lieIdx:ttl.lieIdx});
      if(m29IsHost)startTtlClock();
      renderM29();
    },
    ttlPick:function(idx){if(!throttleOk(250)||!ttl||ttl.phase!=='guess')return;applyTtlPick(idx);sendM29({kind:'TTL_PICK',idx});renderM29();},
    ttlNext:function(){window.M29.start('ttl',{cont:true,fromRound:ttl?ttl.round:0});},

    msToggleFlag:function(){msFlagMode=!msFlagMode;renderM29();},
    msTap:function(idx){if(msFlagMode)window.M29.msFlag(idx);else window.M29.msOpen(idx);},
    msOpen:function(idx){if(!ms||ms.status!=='play')return;if(m29IsHost){msRevealHost(idx,true,false);sendM29({kind:'MS_SYNC',state:ms});renderM29();}else sendM29({kind:'MS_ACT',act:'open',idx});},
    msFlag:function(idx){if(!ms||ms.status!=='play')return;if(m29IsHost){msFlagHost(idx);sendM29({kind:'MS_SYNC',state:ms});renderM29();}else sendM29({kind:'MS_ACT',act:'flag',idx});},

    snDir:function(dir){if(!sn||sn.win)return;if(m29IsHost)snQueueDir(sn.p1,dir);else sendM29({kind:'SN_DIR',dir},false);},
    snBoost:function(on){if(!sn||sn.win)return;if(m29IsHost){keys['Space']=Boolean(on);}else sendM29({kind:'SN_BOOST',on:Boolean(on)},false);},

    fwStart:function(lvlIdx,swap,keepDeaths){window.M29.start('fw',{lvlIdx:lvlIdx||0,swap:Boolean(swap),keepDeaths:Boolean(keepDeaths)});},
    fwHint:function(){fwShowHint=!fwShowHint;renderM29();},
    fwTouch:function(k,val){const map={l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',p:'KeyE'};if(map[k]){keys[map[k]]=Boolean(val);if(!m29IsHost)pushFwGuestInput(true);}},
    fwPing:function(){
      if(!fw||!throttleOk(280))return;
      const txt=FW_PINGS[(pingCycle++)%FW_PINGS.length];
      if(m29IsHost){const hp=fw.fireIsHost?fw.fire:fw.water;hp.ping=txt;hp.pingT=110;sfx('click');}
      else sendM29({kind:'FW_PING',txt});
    }
  };

  /* --------------------------------------------------------------------------
     10. MULTIPLAYER MENÜSÜ ENJEKSİYONU & MP1 YAŞAM DÖNGÜSÜ TAM KÖPRÜSÜ
     -------------------------------------------------------------------------- */
  const NEW_CARDS_HTML=`
    <button type="button" class="mp-card m29-card-fw" onclick="M29.fwStart(0,false)">
      <span class="mp-tag" style="background:rgba(239,68,68,.28);color:#fecaca;border-color:#ef4444">v2.9 • 20 SEVİYE • 4 BİYOM • 60⭐</span>
      <strong style="font-size:1.02rem">🔥💧 Ateş & Su: Tapınaktan Kaçış PRO</strong>
      <p style="font-size:.76rem;color:#cbd5e1;margin:0">20 seviye, 4 biyom! Element nabzı (E: Buz Erit / Alev Söndür), Omuz Zıplaması, Kaygan Buz, Altın Anahtar, Muhafızlar, Portallar ve 3 Yıldız!</p>
    </button>
    <button type="button" class="mp-card m29-card-new" onclick="M29.start('know')">
      <span class="mp-tag" style="background:rgba(236,72,153,.22);color:#fbcfe8;border-color:#ec4899">v2.9 • 4 KATEGORİ • 2x RİSKLİ BAHİS</span>
      <strong style="font-size:1rem">💕 Birbirimizi Ne Kadar Tanıyoruz?</strong>
      <p style="font-size:.76rem;color:#94a3b8;margin:0">Romantik/Komik/Derin 48 soru + kendi sorunu sor, 2x Güven Bahsi (+40/-20), 3x Seri Bonusu ve canlı Uyum %!</p>
    </button>
    <button type="button" class="mp-card m29-card-new" onclick="M29.start('ttl')">
      <span class="mp-tag" style="background:rgba(245,158,11,.22);color:#fde047;border-color:#f59e0b">v2.9 • 20/35 SN • JOKERSİZ BLÖF</span>
      <strong style="font-size:1rem">🤥 2 Doğru 1 Yalan</strong>
      <p style="font-size:.76rem;color:#94a3b8;margin:0">20sn Hızlı veya 35sn Orta sürede saf blöf! Konu ilhamı, hız bonusu ve galibiyet serisiyle dönüşümlü kapışma!</p>
    </button>
    <button type="button" class="mp-card m29-card-new" onclick="M29.start('hockey',{mode:'fast'})">
      <span class="mp-tag" style="background:rgba(56,189,248,.22);color:#bae6fd;border-color:#38bdf8">v2.9 • HIZLI BUZ & PRO KAOS</span>
      <strong style="font-size:1rem">🏒 Neon Air Hockey PRO</strong>
      <p style="font-size:.76rem;color:#94a3b8;margin:0">Yüksek tempolu Hızlı Buz ve hareketli tamponlu Pro Kaos! Süper Şut, Rakip Küçültme ve ilk 7 gol zaferi!</p>
    </button>
    <button type="button" class="mp-card m29-card-new" onclick="M29.start('mines',{mode:'coop',diff:'med'})">
      <span class="mp-tag" style="background:rgba(34,197,94,.22);color:#bbf7d0;border-color:#22c55e">v2.9 • ORTA & ZOR • SAF MANTIK</span>
      <strong style="font-size:1rem">💣 Mayın Tarlası PRO</strong>
      <p style="font-size:.76rem;color:#94a3b8;margin:0">Orta (32 mayın) & Zor (52 mayın • Tek Can!), Co-op & Yarış, Hızlı Chord ve çift canlı imleç!</p>
    </button>
    <button type="button" class="mp-card m29-card-new" onclick="M29.start('snake',{mapMode:'wall'})">
      <span class="mp-tag" style="background:rgba(168,85,247,.22);color:#e9d5ff;border-color:#a855f7">v2.9 • DUVARLI & LABİRENT • HIZLANAN</span>
      <strong style="font-size:1rem">🐍 Neon Yılan Arenası PRO</strong>
      <p style="font-size:.76rem;color:#94a3b8;margin:0">Duvarlı & Labirent harita, elma yedikçe hızlanan tempo, Space Turbo Stamina, ⭐ Yıldız ve 🌶️ Ateş Biberi!</p>
    </button>
  `;

  function patchArenaUI(){
    const root=document.getElementById('mp1-root');if(!root)return;
    const hubCard=document.querySelector('.gift-box[onclick*="multi1"]');
    if(hubCard&&!hubCard.dataset.m29Done){
      hubCard.dataset.m29Done='1';
      const tg=hubCard.querySelector('.gift-tag');if(tg)tg.textContent='ONLINE MULTIPLAYER • v2.9 • 16 OYUN!';
      const p=hubCard.querySelector('p');if(p)p.textContent='4 haneli kodla bağlan! 🔥💧 20 Seviye 4 Biyom Ateş & Su PRO, 🏒 Pro Air Hockey, 💣 Mayın Tarlası, 🐍 Hızlanan Yılan, 💕 Birbirimizi Tanıma, 🤥 2 Doğru 1 Yalan + 10 klasik oyun!';
    }
    if(m29Game){
      if(!document.getElementById('m29-panel'))renderM29();
      return;
    }
    const grid=root.querySelector('.mp-grid3');
    if(grid&&!grid.dataset.m29Injected){
      grid.dataset.m29Injected='1';
      grid.insertAdjacentHTML('afterbegin',NEW_CARDS_HTML);
      const h3=root.querySelector('.mp-panel h3');
      if(h3&&h3.textContent.includes('10 Oyun'))h3.innerHTML='🎮 Birlikte Oynayacağınız Online Oyunu Seçin (16 Oyun <span class="m29-badge">v2.9!</span>)';
    }
    const backBtn=root.querySelector('button[onclick="MP1.backToArena()"]');
    if(backBtn&&backBtn.textContent.includes('10 Oyun'))backBtn.textContent='🎮 16 Oyun Menüsü';
  }

  function hookMP1Lifecycle(){
    if(window.MP1&&!window.MP1.__m29Hooked){
      window.MP1.__m29Hooked=true;
      const oSetName=window.MP1.setName;
      if(typeof oSetName==='function')window.MP1.setName=function(v){m29MyName=String(v||'').trim().slice(0,24)||'Oyuncu';return oSetName.apply(this,arguments);};

      const oOpen=window.MP1.open;
      if(typeof oOpen==='function')window.MP1.open=function(){
        const r=oOpen.apply(this,arguments);
        if(m29Game){renderM29();if(!m29Paused)resumeActiveM29Loops();}
        return r;
      };

      const oSync=window.MP1.syncNow;
      if(typeof oSync==='function')window.MP1.syncNow=function(){
        if(m29Game&&isLive()){
          if(m29IsHost){pushM29FullSync();praise('🔄 v2.9 oyun durumu partnere senkronize edildi!');}
          else{sendM29({kind:'REQ_SYNC'});praise('🔄 Odadan güncel v2.9 durumu isteniyor...');}
          return;
        }
        return oSync.apply(this,arguments);
      };

      const oBack=window.MP1.backToArena;
      if(typeof oBack==='function')window.MP1.backToArena=function(){
        if(m29Game){if(isLive())sendM29({kind:'CLOSE'});closeM29Local();}
        return oBack.apply(this,arguments);
      };

      const oDisc=window.MP1.disconnect;
      if(typeof oDisc==='function')window.MP1.disconnect=function(){closeM29Local();return oDisc.apply(this,arguments);};

      const oStop=window.MP1.stopTimers;
      if(typeof oStop==='function')window.MP1.stopTimers=function(){stopLoops();return oStop.apply(this,arguments);};
    }
    const root=document.getElementById('mp1-root');
    if(root&&!root.__m29Obs){
      root.__m29Obs=true;
      let obsScheduled=false;
      new MutationObserver(()=>{
        if(obsScheduled)return;
        obsScheduled=true;
        requestAnimationFrame(()=>{obsScheduled=false;patchArenaUI();});
      }).observe(root,{childList:true,subtree:false});
    }
    patchArenaUI();
  }

  function syncR70ModalOnNav(){
    try{
      if(document.getElementById('r70-modal-bg')&&window.R70&&typeof window.R70.toggleDrawer==='function'){
        window.R70.toggleDrawer();
      }
    }catch(e){}
  }
  function stopFarmOnNav(){
    try{if(window.HD3&&typeof window.HD3.stopTimers==='function')window.HD3.stopTimers();}catch(e){}
  }
  if(typeof window.openGame==='function'&&!window.openGame.__m29R70){
    const _oOG=window.openGame;
    const _wOG=function(n){if(n!=='reigns70')syncR70ModalOnNav();if(n!=='hayday3')stopFarmOnNav();return _oOG.apply(this,arguments);};
    _wOG.__m29R70=true;window.openGame=_wOG;
  }
  if(typeof window.goHub==='function'&&!window.goHub.__m29R70){
    const _oGH=window.goHub;
    const _wGH=function(){syncR70ModalOnNav();stopFarmOnNav();return _oGH.apply(this,arguments);};
    _wGH.__m29R70=true;window.goHub=_wGH;
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hookMP1Lifecycle);
  else hookMP1Lifecycle();
  setTimeout(hookMP1Lifecycle,350);
  setTimeout(hookMP1Lifecycle,1000);
})();

/* ============================================================================
   FATİH & DOĞA • HAYDAY (BÜYÜK VADİ ÇİFTLİĞİ) TAM BUG-FIX & PAZAR YAMASI
   Dosya: multipatchekstra2.js (index.html'de EN SONA eklenir)
   ----------------------------------------------------------------------------
   ÇÖZÜLEN TÜM BUGLAR & YENİ DİNAMİKLER:
   1. 🍒 Meyve Ağaçları (Kiraz, Limon, Şeftali, Ahududu): Artık arazi kilidine
      takılmadan doğrudan SEVİYE ile açılır! (Meyve Bahçesi arazisi ekstra +1
      meyve bonusu verir.)
   2. 🏚️ Ambar/Silo Genişletme & Günlük Sandık: location.reload() tamamen
      kaldırıldı! Ana ekrana atma / anlık kasma sıfırlandı, canlı güncellenir.
   3. ☕ Kafe Dinamiği: Misafirler artık sadece sahip olunan atölye/keşfedilen
      tariflerden benzersiz ürünler ister; stok eksiye düşmez; Tarif İpucu eklendi.
   4. 💧 Su Dinamiği: Kerem işçi bonusu (+8/+10 Su) butonlarda doğru görünür,
      Yağmur Sarnıcı güneşli havada da yavaşça çiy toplar, tarladan tek tıkla
      acil su alınabilir, arıtma tuzu ambar doluyken kaybolmaz.
   5. 🏡 Vadi Köşkü (Ev Dinamiği): Güvenli kayıt onarımı + Ev Huzuru Geliri
      (periyodik altın/elmas toplama) + 4 odaya özel etkileşimli aksiyonlar!
   6. 🛒 Genişletilmiş Satın Alma Pazarı (Vadi Toptancı Pazarı): Tohum, meyve,
      hayvansal ürün, atölye ürünü, yem, gübre ve inşaat malzemesi satın alma!
   ============================================================================ */
(function(){
  if(window.__HD3_MP2_V4__)return;
  window.__HD3_MP2_V4__=true;

  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const fmtSec=s=>{s=Math.max(0,Math.ceil(s));const m=Math.floor(s/60),r=s%60;return m>0?`${m}:${r<10?'0'+r:r}`:`${r}sn`;};

  /* EKSTRA STİLLER (PAZAR, EV ETKİLEŞİMİ, SIFIR KASMA) */
  const extraCss=`
    .hd-mkt-tabs{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px}
    .hd-mkt-tab{background:#fff8ec;color:#5c3415;border:1.5px solid #d4b07a;border-radius:999px;padding:5px 11px;font-size:.73rem;font-weight:800;cursor:pointer}
    .hd-mkt-tab.active{background:#b45309;color:#fff;border-color:#78350f}
    .hd-buy-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:7px}
    .hd-buy-card{background:#fffaf0;border:1.5px solid #dec397;border-radius:12px;padding:8px;display:flex;flex-direction:column;justify-content:space-between;gap:5px;font-size:.74rem}
    .hd-house-act{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:linear-gradient(135deg,#fffbeb,#fef3c7);border:1.5px solid #f59e0b;border-radius:13px;padding:9px 11px;margin:8px 0;font-size:.77rem}
  `;
  const stEl=document.createElement('style');
  stEl.id='hd3-mp2-v4-css';
  stEl.textContent=extraCss;
  document.head.appendChild(stEl);

  /* VERİTABANI (ekstra3.js ile %100 uyumlu ürün ID'leri) */
  const ITEMS={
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

    apple:{n:"Kırmızı Elma",ic:"🍎",t:"tree",sec:85,xp:11,base:34,lvl:2},
    cherry:{n:"Kiraz",ic:"🍒",t:"tree",sec:100,xp:13,base:42,lvl:3},
    lemon:{n:"Limon",ic:"🍋",t:"tree",sec:115,xp:15,base:48,lvl:4},
    peach:{n:"Şeftali",ic:"🍑",t:"tree",sec:130,xp:18,base:58,lvl:5},
    raspberry:{n:"Ahududu",ic:"🫐",t:"tree",sec:145,xp:20,base:66,lvl:6},

    egg:{n:"Taze Yumurta",ic:"🥚",t:"anim",sec:45,xp:6,base:24,lvl:1},
    milk:{n:"Çiftlik Sütü",ic:"🥛",t:"anim",sec:65,xp:9,base:34,lvl:1},
    wool:{n:"Yumuşak Yün",ic:"🧶",t:"anim",sec:80,xp:12,base:46,lvl:2},
    honey:{n:"Çiçek Balı",ic:"🍯",t:"anim",sec:95,xp:15,base:58,lvl:3},
    goatmilk:{n:"Keçi Sütü",ic:"🧀",t:"anim",sec:110,xp:17,base:68,lvl:4},
    pearl:{n:"Göl İncisi",ic:"🦪",t:"pond",sec:105,xp:18,base:76,lvl:4},
    feather:{n:"Kuğu Tüyü",ic:"🪶",t:"pond",sec:85,xp:14,base:58,lvl:4},
    lotus:{n:"Nilüfer Çiçeği",ic:"🪷",t:"pond",sec:90,xp:15,base:62,lvl:4},
    seasalt:{n:"Deniz Tuzu",ic:"🧂",t:"pond",sec:45,xp:8,base:35,lvl:3},

    feed_hen:{n:"Tavuk Yemi",ic:"🥣",t:"craft",sec:25,xp:4,base:15,lvl:1},
    feed_cow:{n:"İnek/Koyun Yemi",ic:"🥬",t:"craft",sec:35,xp:6,base:20,lvl:1},
    feed_swan:{n:"Kuğu Yemi",ic:"🌾",t:"craft",sec:45,xp:8,base:26,lvl:2},
    fertilizer:{n:"Doğal Gübre",ic:"✨",t:"craft",sec:50,xp:9,base:32,lvl:1},
    butter:{n:"Tereyağı",ic:"🧈",t:"craft",sec:55,xp:10,base:52,lvl:2},
    cream:{n:"Taze Kaymak",ic:"🍨",t:"craft",sec:65,xp:12,base:64,lvl:2},
    sugar:{n:"Pudra Şekeri",ic:"🍬",t:"craft",sec:45,xp:9,base:42,lvl:2},
    cheese:{n:"Köy Peyniri",ic:"🧀",t:"craft",sec:75,xp:15,base:86,lvl:3},
    fabric:{n:"İpekli Kumaş",ic:"🧵",t:"craft",sec:70,xp:14,base:76,lvl:4},
    bread:{n:"Köy Ekmeği",ic:"🍞",t:"craft",sec:45,xp:9,base:40,lvl:1},
    salt_pretzel:{n:"Deniz Tuzlu Çörek",ic:"🥨",t:"craft",sec:55,xp:14,base:95,lvl:3},
    carrot_pie:{n:"Havuçlu Kek",ic:"🥕",t:"craft",sec:65,xp:15,base:88,lvl:1},
    berry_tart:{n:"Çilekli Tart",ic:"🥧",t:"craft",sec:80,xp:19,base:125,lvl:2},
    apple_pie:{n:"Elmalı Turta",ic:"🥮",t:"craft",sec:90,xp:22,base:145,lvl:2},
    berry_jam:{n:"Çilek Reçeli",ic:"🫙",t:"craft",sec:95,xp:23,base:155,lvl:2},
    peach_jam:{n:"Şeftali Marmeladı",ic:"🍯",t:"craft",sec:105,xp:26,base:178,lvl:5},
    cherry_jam:{n:"Kiraz Reçeli",ic:"🍒",t:"craft",sec:100,xp:24,base:168,lvl:3},
    rose_bouquet:{n:"Gül Buketi",ic:"💐",t:"craft",sec:80,xp:21,base:145,lvl:4},
    lav_crown:{n:"Lavanta Çelengi",ic:"👑",t:"craft",sec:90,xp:24,base:170,lvl:3},
    lotus_vase:{n:"Nilüfer Aranjmanı",ic:"🏺",t:"craft",sec:110,xp:29,base:215,lvl:4},
    sun_hat:{n:"Hasır Yaz Şapkası",ic:"👒",t:"craft",sec:85,xp:21,base:148,lvl:4},
    silk_shawl:{n:"Kuğu Tüyü Şal",ic:"🧣",t:"craft",sec:105,xp:29,base:220,lvl:4},
    pearl_bag:{n:"İncili El Çantası",ic:"👜",t:"craft",sec:130,xp:38,base:310,lvl:5},
    peach_ice:{n:"Şeftalili Dondurma",ic:"🍧",t:"craft",sec:85,xp:23,base:162,lvl:5},
    berry_macaron:{n:"Çilekli Makaron",ic:"🧁",t:"craft",sec:95,xp:26,base:182,lvl:5},
    choco_cake:{n:"Çikolatalı Sufle",ic:"🍫",t:"craft",sec:110,xp:29,base:205,lvl:5},
    lemon_cheesecake:{n:"Limonlu Cheesecake",ic:"🍰",t:"craft",sec:120,xp:32,base:228,lvl:5},
    lav_candle:{n:"Lavantalı Mum",ic:"🕯️",t:"craft",sec:95,xp:26,base:188,lvl:5},
    rose_perfume:{n:"Gül & Yasemin Parfümü",ic:"🧴",t:"craft",sec:130,xp:36,base:275,lvl:5},
    bath_salt:{n:"Lavanta Banyo Tuzu",ic:"🫧",t:"craft",sec:75,xp:22,base:165,lvl:5},

    cafe_tea:{n:"Demli Rize Çayı",ic:"🍵",t:"craft",sec:30,xp:12,base:78,lvl:3},
    cafe_latte:{n:"Çilekli Bulut Latte",ic:"🧋",t:"craft",sec:45,xp:18,base:138,lvl:3},
    cafe_lavtea:{n:"Huzur Lavanta Çayı",ic:"🫖",t:"craft",sec:40,xp:16,base:125,lvl:3},
    cafe_choco:{n:"Ballı Sıcak Çikolata",ic:"☕",t:"craft",sec:55,xp:22,base:168,lvl:5},
    cafe_brunch:{n:"Van Kahvaltı Tabağı",ic:"🥐",t:"craft",sec:70,xp:30,base:240,lvl:3},
    cafe_lemonade:{n:"Naneli Limonata",ic:"🍋",t:"craft",sec:35,xp:15,base:115,lvl:4},
    cafe_jasmine:{n:"Yaseminli Süt Çayı",ic:"🌼",t:"craft",sec:50,xp:21,base:160,lvl:5},
    cafe_goldtea:{n:"4 Aralık Özel Harman",ic:"✨",t:"craft",sec:75,xp:35,base:295,lvl:6}
  };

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

  const WORKERS=[
    {id:"w_plant",ic:"🧑‍🌾",n:"Ali Usta (Ekim Yardımcısı)",lvl:2,cost:340,desc:"Tarlada '🌱 Boşlara Toplu Ek' butonunu açar!"},
    {id:"w_harv",ic:"🧺",n:"Zeynep Abla (Hasat Ustası)",lvl:3,cost:560,desc:"'🧺 Hazırları Toplu Topla' butonunu açar ve Tapu/Kalas şansını artırır!"},
    {id:"w_water",ic:"💧",n:"Kerem (Sulama Teknisyeni)",lvl:4,cost:880,desc:"'💧 Tümünü Sula' butonunu açar ve Pompa/Arıtma/Sarnıç verimini +%25 artırır!"},
    {id:"w_shop",ic:"⚙️",n:"Murat Kalfa (Atölye Şefi)",lvl:5,cost:1250,desc:"Atölyelerde bitmiş tüm ürünleri tek tıkla Ambar'a toplama butonunu açar!"}
  ];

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
  const HOTEL_SUITES=[
    {id:"ht1",n:"🛏️ Standart Vadi Süiti (Kahvaltılı)",req:{bread:2,milk:2,egg:2},coins:380,gems:1,xp:45,sec:65},
    {id:"ht2",n:"🌸 Balayı Gül & Spa Süiti",req:{rose_bouquet:1,berry_tart:1,cafe_tea:1},coins:620,gems:2,xp:70,sec:85},
    {id:"ht3",n:"👑 Kral Dairesi (VIP Konaklama)",req:{cafe_brunch:1,lav_candle:1,silk_shawl:1},coins:920,gems:3,xp:105,sec:110}
  ];
  const CRUISE_ROUTES=[
    {id:"cr1",n:"🏝️ Ege Adaları Günübirlik Turu",req:{bread:3,apple:3,milk:2},coins:540,gems:2,mat:1,xp:65,sec:90},
    {id:"cr2",n:"🌅 Akdeniz Gurme Cruise",req:{berry_tart:2,cheese:1,cafe_lemonade:2},coins:880,gems:3,mat:2,xp:100,sec:120},
    {id:"cr3",n:"🌌 Kuzey Fiyortları & Yıldız Seferi",req:{choco_cake:1,rose_perfume:1,pearl_bag:1},coins:1450,gems:5,mat:3,xp:160,sec:150}
  ];

  const LANDS=[
    {id:"l_river",n:"Nehir Kıyısı Tarlası",ic:"🌊",cost:320,deed:1,plank:1,desc:"+3 yeni tarla parseli açar (12 tarla)."},
    {id:"l_orchard",n:"Güneşli Meyve Bahçesi",ic:"🍑",cost:580,deed:2,plank:1,desc:"Tüm meyve ağaçlarından her hasatta +1 ekstra meyve (+3) alırsın!"},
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

  const HOUSE_ROOMS={
    living:{n:"🛋️ Şömineli Salon",act:{lbl:"☕ Şömine Çayı İç (+25 XP, +40 🪙)",xp:25,coins:40,water:0},walls:["#fef3c7","#e0f2fe","#fce7f3","#dcfce7","#ede9fe"],floors:["#b45309","#78350f","#d6d3d1","#9a3412"],slots:[
      {id:"sofa",n:"Kadife Köşe Koltuk",ic:"🛋️",cost:650,pts:25},
      {id:"fire",n:"Taş Şömine",ic:"🔥",cost:820,pts:30},
      {id:"books",n:"Duvar Kitaplığı",ic:"📚",cost:580,pts:22},
      {id:"piano",n:"Kuyruklu Piyano",ic:"🎹",cost:1100,pts:38},
      {id:"cat_tree",n:"Missy'nin Kedi Ağacı",ic:"🐱",cost:490,pts:24}
    ]},
    kitchen:{n:"🍽️ Sıcak Mutfak",act:{lbl:"🥐 Sıcak Kurabiye Pişir (+20 XP, +3 💧)",xp:20,coins:25,water:3},walls:["#fff7ed","#ecfdf5","#fef2f2","#eff6ff"],floors:["#d6d3d1","#a8a29e","#b45309","#cbd5e1"],slots:[
      {id:"island",n:"Mermer Ada Tezgâh",ic:"🍳",cost:760,pts:28},
      {id:"coffee",n:"Espresso & Çay Barı",ic:"☕",cost:540,pts:24},
      {id:"table",n:"Ahşap Aile Masası",ic:"🍽️",cost:680,pts:26},
      {id:"herbs",n:"Pencere Baharatlığı",ic:"🌿",cost:420,pts:18},
      {id:"choco_f",n:"Tatlı & Pasta Vitrini",ic:"🧁",cost:790,pts:30}
    ]},
    bedroom:{n:"🛏️ Yatak Odası",act:{lbl:"🐱 Missy'yi Sev & Dinlen (+30 XP, +35 🪙)",xp:30,coins:35,water:0},walls:["#fdf2f8","#f5f3ff","#fefce8","#ecfeff"],floors:["#92400e","#b45309","#d4a373","#78350f"],slots:[
      {id:"bed",n:"Cibinlikli Büyük Yatak",ic:"🛏️",cost:880,pts:32},
      {id:"vanity",n:"Işıklı Makyaj Masası",ic:"🪞",cost:620,pts:25},
      {id:"pc",n:"İkili PC & Oyun Köşesi",ic:"💻",cost:950,pts:34},
      {id:"wardrobe",n:"Sürgülü Gardırop",ic:"👗",cost:710,pts:26},
      {id:"cat_bed",n:"Missy'nin Pencere Yastığı",ic:"🐾",cost:460,pts:22}
    ]},
    terrace:{n:"🌌 Yıldız Terası",act:{lbl:"🔭 Yıldızları İzle (+20 XP, +1 💎)",xp:20,coins:0,water:0,gem:1},walls:["#1e1b4b","#312e81","#0f172a","#3b0764"],floors:["#78350f","#92400e","#57534e","#65a30d"],slots:[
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
    {id:"g5",n:"En Az 2 Kasaba İşletmesi Aç",chk:s=>[s.cafe.owned,s.boutique.owned,s.sweets.owned,s.spa.owned,s.hotel&&s.hotel.owned,s.cruise&&s.cruise.owned].filter(Boolean).length>=2,rew:{coins:550,gems:6}},
    {id:"g6",n:"Kuğu Göleti'ni Aç",chk:s=>s.lands.includes('l_pond'),rew:{coins:360,gems:4}},
    {id:"g7",n:"Vadi Köşkü'nü Satın Al!",chk:s=>s.house.owned,rew:{coins:900,gems:10}},
    {id:"g8",n:"Vadi Köşkü'ne 8 Eşya Yerleştir",chk:s=>s.house.items.length>=8,rew:{coins:1200,gems:12}},
    {id:"g9",n:"Vadi Butik Oteli'ni Aç",chk:s=>Boolean(s.hotel&&s.hotel.owned),rew:{coins:750,gems:8}},
    {id:"g10",n:"4 Aralık Cruise Gemisi'ni Satın Al",chk:s=>Boolean(s.cruise&&s.cruise.owned),rew:{coins:1100,gems:10}}
  ];

  const WEATHERS=[{n:"☀️ Güneşli",d:"Sakin vadi (Sarnıç yavaşça çiy toplar)"},{n:"🌧️ Yağmurlu",d:"Ekinler +%35 & Sarnıç hızla dolar!"},{n:"✨ Altın Işık",d:"Huzurlu gün batımı"}];
  const DAY_PARTS=["🌅 Sabah","☀️ Öğle","🌇 Akşam","🌙 Gece"];
  const ORDER_CUSTOMERS=["👩‍🌾 Komşu Ayşe","🧑‍🍳 Kasaba Fırıncısı","💐 Çiçekçi Elif","🎨 Gezgin Ressam","🚂 İstasyon Şefi","👰 Gelin Adayı"];

  const STORE='hd3_save_v3';
  let S=null,tickCount=0,tab='farm',townSub='cafe',marketSub='buy',buyCat='crop',houseRoom='living',selSeed='wheat',selPlot=-1,cafeSlotA=null,tickTimer=null,nightOpen=false,goalsOpen=false,farmAlert='';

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
        {id:2,kind:'cherry',prog:100,harv:0,dead:false,helped:false},
        {id:3,kind:'lemon',prog:100,harv:0,dead:false,helped:false},
        {id:4,kind:'peach',prog:100,harv:0,dead:false,helped:false},
        {id:5,kind:'raspberry',prog:100,harv:0,dead:false,helped:false}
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
      cafe:{owned:false,cost:1400,lvl:3,reputation:0,q:[],discovered:['cafe_tea'],guests:[],missyCd:0,fatihCd:0},
      boutique:{owned:false,cost:2200,lvl:4,reputation:0,q:[],served:0},
      sweets:{owned:false,cost:3100,lvl:5,reputation:0,q:[],served:0},
      spa:{owned:false,cost:4400,lvl:6,reputation:0,rooms:[null,null,null],served:0},
      hotel:{owned:false,cost:3800,lvl:5,reputation:0,suites:[null,null,null],served:0},
      cruise:{owned:false,cost:5200,lvl:6,reputation:0,voyage:null,served:0},
      house:{owned:false,cost:6800,lvl:7,deeds:5,planks:5,items:[],incomeCd:0,roomCd:0,wall:{living:"#fef3c7",kitchen:"#fff7ed",bedroom:"#fdf2f8",terrace:"#1e1b4b"},floor:{living:"#b45309",kitchen:"#d6d3d1",bedroom:"#92400e",terrace:"#78350f"}},
      weather:0,wTick:70,dayPart:0,dayTick:95,
      chest:null,lastTick:Date.now(),stats:{orders:0,boats:0,cafeServed:0,orderStreak:0}
    };
  }

  function sanitizeState(d){
    const def=defaultState();
    if(!d||typeof d!=='object')return def;
    if(!d.inv||typeof d.inv!=='object')d.inv={...def.inv};
    Object.keys(d.inv).forEach(k=>{
      const v=Number(d.inv[k]);
      if(!ITEMS[k]||!Number.isFinite(v)||v<=0)delete d.inv[k];
      else d.inv[k]=Math.floor(v);
    });
    ['coins','gems','lvl','xp','siloCap','barnCap','water','waterMax','deeds','planks','axes'].forEach(k=>{
      const v=Number(d[k]);
      if(!Number.isFinite(v))d[k]=def[k];
    });
    if(d.coins<0)d.coins=0;
    if(!d.waterSys)d.waterSys={...def.waterSys};
    if(!Array.isArray(d.workers))d.workers=[];
    if(!Array.isArray(d.lands))d.lands=[];
    if(!Array.isArray(d.pets))d.pets=[];
    if(!d.petState)d.petState={};
    if(!Array.isArray(d.goalsClaimed))d.goalsClaimed=[];
    if(!d.house)d.house={...def.house};
    if(!d.house.wall)d.house.wall={...def.house.wall};
    if(!d.house.floor)d.house.floor={...def.house.floor};
    if(!Array.isArray(d.house.items))d.house.items=[];
    if(!Number.isFinite(d.house.incomeCd))d.house.incomeCd=0;
    if(!Number.isFinite(d.house.roomCd))d.house.roomCd=0;
    if(!d.cafe)d.cafe={...def.cafe};
    if(!Array.isArray(d.cafe.discovered)||!d.cafe.discovered.length)d.cafe.discovered=['cafe_tea'];
    if(!Array.isArray(d.cafe.guests))d.cafe.guests=[];
    if(!d.hotel)d.hotel={...def.hotel};
    if(!Array.isArray(d.hotel.suites))d.hotel.suites=[null,null,null];
    if(!d.cruise)d.cruise={...def.cruise};
    if(!d.stats)d.stats={orders:0,boats:0,cafeServed:0,orderStreak:0};
    if(!Number.isFinite(d.stats.orderStreak))d.stats.orderStreak=0;
    /* Seviye ile açılmış ama eski bug yüzünden %0'da kalmış meyve ağaçlarını canlandır */
    if(Array.isArray(d.trees)){
      d.trees.forEach(tr=>{
        const it=ITEMS[tr.kind];
        if(it&&d.lvl>=it.lvl&&!tr.dead&&tr.prog===0&&tr.harv===0)tr.prog=100;
      });
    }
    return d;
  }

  function save(){
    if(!S)return;
    try{S.lastTick=Date.now();localStorage.setItem(STORE,JSON.stringify(S));}catch(e){}
  }
  function load(){
    try{
      const r=JSON.parse(localStorage.getItem(STORE));
      if(r&&r.inv)return sanitizeState(r);
    }catch(e){}
    return null;
  }

  function siloUsed(){return Object.entries(S.inv).reduce((a,[k,v])=>ITEMS[k]&&(ITEMS[k].t==='crop'||ITEMS[k].t==='tree')?a+v:a,0);}
  function barnUsed(){return Object.entries(S.inv).reduce((a,[k,v])=>ITEMS[k]&&ITEMS[k].t!=='crop'&&ITEMS[k].t!=='tree'?a+v:a,0);}
  function addInv(k,qty,silent){
    const it=ITEMS[k];if(!it)return false;
    const isSilo=it.t==='crop'||it.t==='tree';
    if(isSilo&&siloUsed()+qty>S.siloCap){
      farmAlert=`⚠️ Silo dolu (${siloUsed()}/${S.siloCap})! Genişlet veya Pazarda sat.`;
      if(!silent)praise("🌾 Silo dolu!");
      return false;
    }
    if(!isSilo&&barnUsed()+qty>S.barnCap){
      farmAlert=`⚠️ Ambar dolu (${barnUsed()}/${S.barnCap})! Genişlet veya Pazarda sat.`;
      if(!silent)praise("🏚️ Ambar dolu!");
      return false;
    }
    S.inv[k]=(S.inv[k]||0)+qty;
    farmAlert='';
    return true;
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
    while(S.xp>=S.lvl*110){
      S.xp-=S.lvl*110;S.lvl++;S.gems+=2;
      praise(`🎉 Vadi Seviye ${S.lvl} oldu! +2 💎 Elmas!`);
      ensureOrders();
    }
  }

  function availableItems(){
    const list=['wheat','corn','carrot','berry','egg','milk','bread','carrot_pie','berry_tart','feed_hen'];
    if(S.lvl>=2)list.push('cotton','sugarcane','apple','wool','feed_cow');
    if(S.shops.dairy.owned)list.push('butter','cream','sugar','apple_pie');
    if(S.shops.jam.owned&&S.shops.dairy.owned)list.push('berry_jam');
    if(S.waterSys.desal)list.push('seasalt','salt_pretzel');
    if(S.lvl>=3)list.push('lavender','tea','honey','cherry');
    if(S.lvl>=4)list.push('lemon','rose','goatmilk');
    if(S.lvl>=5)list.push('peach','cocoa','jasmine');
    if(S.lvl>=6)list.push('raspberry','goldberry');
    if(S.shops.florist.owned&&S.lvl>=4)list.push('rose_bouquet','lav_crown');
    if(S.shops.tailor.owned&&S.lvl>=4)list.push('fabric','sun_hat');
    if(S.shops.patisserie.owned&&S.shops.dairy.owned&&S.lvl>=5)list.push('peach_ice','berry_macaron','choco_cake');
    if(S.lands.includes('l_pond'))list.push('pearl','feather','lotus');
    if(S.shops.perfume.owned&&S.lvl>=5)list.push('lav_candle','rose_perfume');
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
    const pool=availableItems();
    for(let j=0;j<3;j++){
      const rk=pool[Math.floor(Math.random()*pool.length)];
      items.push({type:'item',id:rk,qty:2,n:`2x ${ITEMS[rk].ic} ${ITEMS[rk].n}`,price:Math.max(10,Math.round(ITEMS[rk].base*1.15)),bought:false});
    }
    S.greg={left:180,items};
  }

  /* KAFE MİSAFİRİ (BUG-FREE: Sadece üretilebilir & benzersiz ürünler ister!) */
  const GUEST_NAMES=["🎨 Gezgin Ressam","☔ Yağmura Yakalanan Çift","🩺 Nöbetten Çıkan Hemşire","📖 Kitap Kurdu Öğrenci","👑 Kasaba Belediye Başkanı","🎻 Gezgin Müzisyen"];
  function spawnCafeGuest(){
    if(!S.cafe.owned||S.cafe.guests.length>=3)return;
    const drinkPool=S.cafe.discovered.length?S.cafe.discovered:['cafe_tea'];
    const snackPool=['bread','carrot_pie','berry_tart'];
    if(S.shops.dairy.owned)snackPool.push('apple_pie');
    if(S.shops.patisserie.owned)snackPool.push('berry_macaron','choco_cake','peach_ice');
    if(S.shops.florist.owned)snackPool.push('rose_bouquet');
    const w1=drinkPool[Math.floor(Math.random()*drinkPool.length)];
    let w2=snackPool[Math.floor(Math.random()*snackPool.length)];
    if(w2===w1)w2='bread';
    const who=GUEST_NAMES[Math.floor(Math.random()*GUEST_NAMES.length)];
    S.cafe.guests.push({id:Math.random().toString(36).slice(2,7),n:who,wants:[w1,w2],pat:100,tip:65+Math.floor(Math.random()*45)});
  }

  /* SVG İLLÜSTRASYONLAR */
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
        <defs><linearGradient id="hdSky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${sky1}"/><stop offset="100%" stop-color="${sky2}"/></linearGradient></defs>
        <rect width="600" height="138" fill="url(#hdSky4)"/>${sun}
        <g class="hd-cloud" fill="#fff" opacity="${isNight?.2:.82}"><ellipse cx="90" cy="28" rx="25" ry="9"/><ellipse cx="107" cy="25" rx="16" ry="8"/><ellipse cx="320" cy="23" rx="28" ry="9"/></g>
        ${rain}
        <path d="M0 96 Q160 62 330 90 Q470 68 600 92 L600 138 L0 138 Z" fill="${hill2}"/>
        <path d="M0 110 Q210 82 410 106 Q520 94 600 106 L600 138 L0 138 Z" fill="${hill1}"/>
        <g><path d="M108 110 L113 64 L123 64 L128 110 Z" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
          <g class="hd-mill-blades" stroke="#fff7ed" stroke-width="3" stroke-linecap="round"><line x1="118" y1="42" x2="118" y2="90"/><line x1="94" y1="66" x2="142" y2="66"/></g>
          <circle cx="118" cy="66" r="4" fill="#78350f"/>
        </g>
        <g transform="translate(172,54)"><rect x="0" y="18" width="64" height="44" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/><path d="M-6 20 L32 -4 L70 20 Z" fill="#991b1b"/><rect x="22" y="34" width="20" height="28" fill="#78350f" stroke="#fde68a" stroke-width="1.4"/><rect x="25" y="12" width="14" height="12" rx="2" fill="${isNight?'#fde047':'#fef3c7'}" stroke="#7f1d1d"/></g>
        ${rainTank}${cafeB}${boutB}${houseB}${pond}${S.hotel&&S.hotel.owned?'<text x="468" y="96" font-size="17">🏨</text>':''}${S.cruise&&S.cruise.owned?'<text x="538" y="124" font-size="16">🚢</text>':''}
        <text x="14" y="126" font-size="16">🌲</text><text x="38" y="122" font-size="14">🌳</text><text x="568" y="124" font-size="16">🌲</text>
      </svg>
      <div class="hd-scene-overlay">
        <span class="hd-pill-tag">${DAY_PARTS[S.dayPart]} • ${WEATHERS[S.weather].n}</span>
        <span class="hd-pill-tag">👷 Ekip: ${S.workers.length}/4 • 🏡 Köşk Huzuru: ${houseComfort()}⭐</span>
      </div>
    </div>`;
  }

  function buildHouseRoomSVG(roomKey){
    const wall=(S.house.wall&&S.house.wall[roomKey])||"#fef3c7",floor=(S.house.floor&&S.house.floor[roomKey])||"#b45309";
    const has=id=>S.house.items.includes(id),isTerrace=roomKey==='terrace';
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
        <g transform="translate(268,124)">
          <circle cx="14" cy="14" r="13" fill="#ffe4e6" stroke="#be123c" stroke-width="1.5"/><text x="14" y="19" font-size="14" text-anchor="middle">🌸</text>
          <circle cx="46" cy="14" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/><text x="46" y="19" font-size="14" text-anchor="middle">🛡️</text>
        </g>
      </svg>
    </div>`;
  }

  /* ZAMAN MOTORU */
  function advanceSeconds(sec){
    if(!S||sec<=0)return false;
    let changed=false;
    const wMult=S.weather===1?1.35:1;
    const hasWaterTech=S.workers.includes('w_water');

    /* SU SİSTEMİ: Yağmurda hızlı, güneşlide yavaşça sabah çiyi toplar */
    if(S.waterSys.cistern>0&&S.water<S.waterMax){
      const rate=(S.weather===1?1.0:0.35)*(hasWaterTech?1.25:1);
      S.waterSys.cisternTick+=sec*rate;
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
        const saltOk=addInv('seasalt',2,true);
        praise(saltOk?`🌊 Deniz Suyu Arıtıldı! +${gain} Su & +2 🧂 Deniz Tuzu!`:`🌊 +${gain} Su doldu! (Ambar dolu olduğu için tuz eklenemedi)`);
        changed=true;
      }
    }

    if(S.house.owned){
      if(S.house.incomeCd>0){S.house.incomeCd=Math.max(0,S.house.incomeCd-sec);if(S.house.incomeCd===0)changed=true;}
      if(S.house.roomCd>0){S.house.roomCd=Math.max(0,S.house.roomCd-sec);if(S.house.roomCd===0)changed=true;}
    }

    S.plots.forEach(p=>{
      if(p.crop&&p.prog<100){
        const spd=(100/ITEMS[p.crop].sec)*wMult*(p.watered?1.25:1)*(p.streak>=4?0.75:1);
        const prev=p.prog;p.prog=Math.min(100,p.prog+spd*sec);
        if(prev<100&&p.prog>=100)changed=true;
      }
    });
    S.trees.forEach(tr=>{
      const it=ITEMS[tr.kind];
      if(it&&S.lvl>=it.lvl&&!tr.dead&&tr.prog<100){
        const prev=tr.prog;tr.prog=Math.min(100,tr.prog+(100/it.sec)*sec);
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
    const shopParallelRate=sh=>{
      const active=sh.q.filter(j=>j.prog<100).length;
      return active<=1?1:(1/(1+(active-1)*0.15));
    };
    Object.values(S.shops).forEach(sh=>{
      if(!sh.owned||!sh.q.length)return;
      const rate=shopParallelRate(sh);
      sh.q.forEach(j=>{
        if(j.prog>=100)return;
        const dur=ITEMS[j.out].sec;
        j.prog=Math.min(100,j.prog+((sec*rate)/dur)*100);
        if(j.prog>=100)changed=true;
      });
    });
    if(S.cafe.owned){
      const cAct=S.cafe.q.filter(j=>j.prog<100).length;
      const cRate=cAct<=1?1:(1/(1+(cAct-1)*0.15));
      S.cafe.q.forEach(j=>{
        if(j.prog>=100)return;
        const dur=ITEMS[j.out].sec;
        j.prog=Math.min(100,j.prog+((sec*cRate)/dur)*100);
        if(j.prog>=100)changed=true;
      });
      if(S.cafe.missyCd>0){S.cafe.missyCd=Math.max(0,S.cafe.missyCd-sec);if(S.cafe.missyCd===0)changed=true;}
      if(S.cafe.fatihCd>0){S.cafe.fatihCd=Math.max(0,S.cafe.fatihCd-sec);if(S.cafe.fatihCd===0)changed=true;}
      const before=S.cafe.guests.length;
      S.cafe.guests.forEach(g=>g.pat=Math.max(0,g.pat-0.45*sec));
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
    if(S.hotel&&S.hotel.owned){
      S.hotel.suites.forEach(st=>{if(st&&st.prog<100){st.prog=Math.min(100,st.prog+(100/st.sec)*sec);if(st.prog>=100)changed=true;}});
    }
    if(S.cruise&&S.cruise.owned&&S.cruise.voyage&&S.cruise.voyage.prog<100){
      S.cruise.voyage.prog=Math.min(100,S.cruise.voyage.prog+(100/S.cruise.voyage.sec)*sec);
      if(S.cruise.voyage.prog>=100)changed=true;
    }
    S.pets.forEach(pid=>{
      const ps=S.petState[pid];
      if(ps&&ps.state==='sleep'){const pd=PETS.find(x=>x.id===pid);ps.prog=Math.min(100,ps.prog+(100/pd.cd)*sec);if(ps.prog>=100){ps.state='gift';changed=true;}}
    });
    if(S.adCd>0){S.adCd=Math.max(0,S.adCd-sec);if(S.adCd===0)changed=true;}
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
      else if(k==='shop'){const sh=S.shops[a],j=sh&&sh.q[+b];if(!j)return;pct=j.prog;const act=sh.q.filter(x=>x.prog<100).length,rate=act<=1?1:(1/(1+(act-1)*0.15));txt=fmtSec((((100-j.prog)/100)*ITEMS[j.out].sec)/rate);}
      else if(k==='cafe'){const j=S.cafe.q[+a];if(!j)return;pct=j.prog;const ca=S.cafe.q.filter(x=>x.prog<100).length,cr=ca<=1?1:(1/(1+(ca-1)*0.15));txt=fmtSec((((100-j.prog)/100)*ITEMS[j.out].sec)/cr);}
      else if(k==='guest'){const g=S.cafe.guests[+a];if(!g)return;pct=g.pat;}
      else if(k==='ven'){const j=S[a].q[+b];if(!j)return;pct=j.prog;txt=fmtSec(((100-j.prog)/100)*j.sec);}
      else if(k==='spa'){const rm=S.spa.rooms[+a];if(!rm)return;pct=rm.prog;txt=fmtSec(((100-rm.prog)/100)*rm.sec);}
      else if(k==='hotel'){const st=S.hotel.suites[+a];if(!st)return;pct=st.prog;txt=fmtSec(((100-st.prog)/100)*st.sec);}
      else if(k==='cruise'){const vg=S.cruise.voyage;if(!vg)return;pct=vg.prog;txt=fmtSec(((100-vg.prog)/100)*vg.sec);}
      else if(k==='pet'){const ps=S.petState[a],pd=PETS.find(x=>x.id===a);if(!ps||!pd)return;pct=ps.prog;txt=fmtSec(((100-ps.prog)/100)*pd.cd);}
      el.style.width=`${Math.round(pct)}%`;
      const tEl=document.querySelector(`[data-hd-txt="${el.dataset.hdBar}"]`);if(tEl&&txt)tEl.textContent=txt;
    });
    const hasW=S.workers.includes('w_water');
    const setT=(id,val)=>{const e=document.getElementById(id);if(e)e.textContent=val;};
    setT('hd-boat-t',fmtSec(S.boat.left));setT('hd-greg-t',fmtSec(S.greg.left));
    setT('hd-pump-t',S.waterSys.pumpBusy>0?`⏳ ${fmtSec(S.waterSys.pumpBusy)}`:`💧 Pompala (12 🪙 → +${hasW?8:6} Su)`);
    setT('hd-desal-t',S.waterSys.desalBusy>0?`⏳ ${fmtSec(S.waterSys.desalBusy)}`:`🌊 Deniz Suyu Arıt (16 🪙 → +${hasW?10:8} Su + 2 Tuz)`);
    if(S.house&&S.house.owned){setT('hd-hinc-t',S.house.incomeCd>0?`⏳ Huzur Geliri (${fmtSec(S.house.incomeCd)})`:`🎁 Huzur Geliri (+${80+houseComfort()*2}🪙 +${houseComfort()>=150?2:1}💎)`);setT('hd-hrm-t',S.house.roomCd>0?`⏳ Oda Keyfi (${fmtSec(S.house.roomCd)})`:HOUSE_ROOMS[houseRoom].act.lbl);}
    S.stand.forEach((st,i)=>{if(st&&!st.sold)setT('hd-st-'+i,fmtSec(st.left));});
  }

  /* CANLI P3FIX (SIFIR RELOAD, SIFIR ANA EKRANA ATMA!) */
  const cleanP3Fix={
    clearAlert:function(){farmAlert='';render();},
    quickExpand:function(which){
      if(!S)S=load()||defaultState();
      if((S.coins||0)<25){praise("25 🪙 altın gerek!");return;}
      S.coins-=25;
      if(which==='silo'){S.siloCap=(S.siloCap||45)+10;praise("🌾 Silo +10 genişletildi!");}
      else{S.barnCap=(S.barnCap||45)+10;praise("🏚️ Ambar +10 genişletildi!");}
      farmAlert='';save();render();
    },
    dailyBonus:function(){
      if(!S)S=load()||defaultState();
      const today=new Date().toDateString();
      if(S._p3BonusDay===today){praise("🎁 Bugünün vadi sandığını zaten açtın!");return;}
      S._p3BonusDay=today;S.coins=(S.coins||0)+120;S.gems=(S.gems||0)+2;
      S.water=Math.min(S.waterMax||12,(S.water||0)+5);
      save();render();
      praise("🎁 Günlük Vadi Sandığı: +120 🪙, +2 💎 ve +5 💧 Su!");
    }
  };
  window.P3FIX=cleanP3Fix;

  /* YENİ VE TAMAMEN TEMİZ HD3 API */
  const newHD3={
    __P3_FINAL__:true,
    __MP2_V4__:true,
    open:function(){
      window.P3FIX=cleanP3Fix;
      if(!S){
        S=load()||defaultState();ensureOrders();
        if(!S.boat.crates.length)newBoat();if(!S.greg.items.length)refreshGreg();
      }
      const elap=Math.min(7200,Math.max(0,Math.floor((Date.now()-(S.lastTick||Date.now()))/1000)));
      if(elap>3){advanceSeconds(elap);save();praise(`⏰ Sen yokken vadin ${fmtSec(elap)} boyunca çalıştı!`);}
      if(!tickTimer){
        tickTimer=setInterval(()=>{
          const v=document.getElementById('view-hayday3');
          if(!v||v.classList.contains('hidden')||document.hidden)return;
          const ch=advanceSeconds(1);tickCount=(tickCount+1)%5;
          if(ch){save();render();}else{if(tickCount===0)save();updateLiveBars();}
        },1000);
      }
      render();
    },
    stopTimers:function(){if(tickTimer){clearInterval(tickTimer);tickTimer=null;}},
    tab:function(t){tab=t;selPlot=-1;render();},
    town:function(st){townSub=st;render();},
    mkt:function(st){marketSub=st;render();},
    buyCat:function(c){buyCat=c;render();},
    room:function(rk){houseRoom=rk;render();},
    seed:function(k){selSeed=k;render();},

    /* TARLA */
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
        const it=ITEMS[p.crop];if(!addInv(p.crop,2))return render();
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
      if(S.water<=0){praise("💧 Su tankı boş! Hemen +5 Su al veya Su & Ekip sekmesinden arıt.");return;}
      S.water--;p.watered=true;praise("💧 Parsel sulandı (+%25 hız)!");save();render();
    },
    fertPlot:function(i){
      const p=S.plots[i];if(!p||!p.crop||p.prog>=100)return;
      if((S.inv.fertilizer||0)<=0){praise("✨ Önce Değirmende Doğal Gübre üret veya Pazardan al!");return;}
      S.inv.fertilizer--;if(S.inv.fertilizer<=0)delete S.inv.fertilizer;
      p.prog=Math.min(100,p.prog+50);praise("✨ Doğal Gübre uygulandı (+%50)!");
      if(p.prog>=100)selPlot=-1;save();render();
    },
    gemPlot:function(i){
      const p=S.plots[i];if(!p||!p.crop||p.prog>=100)return;
      if(S.gems<1){praise("💎 Yeterli Elmas yok!");return;}
      S.gems--;p.prog=100;selPlot=-1;praise("💎 Ekin anında olgunlaştı!");save();render();
    },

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
      S.plots.forEach(p=>{if(p.crop&&p.prog>=100&&addInv(p.crop,2,true)){gainXp(ITEMS[p.crop].xp);p.crop=null;p.prog=0;p.watered=false;cnt++;}});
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
          const j=sh.q[i];if(j.prog>=100&&addInv(j.out,j.qty,true)){gainXp(ITEMS[j.out].xp*j.qty);sh.q.splice(i,1);cnt++;}
        }
      });
      praise(cnt?`⚙️ Murat Kalfa ${cnt} ürünü Ambar'a topladı!`:"Hazır atölye ürünü yok veya Ambar dolu!");save();render();
    },

    /* SU EKONOMİSİ */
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
      S.coins-=cost;S.waterSys.cistern++;praise(`🌧️ Yağmur Sarnıcı Lv.${S.waterSys.cistern} oldu!`);save();render();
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
      S.coins-=650;S.waterSys.desal=true;praise("🌊 Deniz Suyu Arıtma Tesisi açıldı!");save();render();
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

    /* MEYVE AĞAÇLARI (DÜZELTİLDİ: Sadece Seviye ile açılır!) */
    clickTree:function(i){
      const tr=S.trees[i],it=ITEMS[tr.kind];
      if(S.lvl<it.lvl){praise(`Seviye ${it.lvl}'de açılır!`);return;}
      if(tr.dead){
        if(!tr.helped){tr.helped=true;tr.dead=false;tr.harv=2;tr.prog=10;praise(`🤝 Komşun ${it.n} ağacını 1 son hasat için canlandırdı!`);}
        else if(S.axes>0){S.axes--;tr.dead=false;tr.helped=false;tr.harv=0;tr.prog=10;praise(`🪓 ${it.n} ağacı budandı!`);}
        else{praise("🪓 Budama Baltası gerek! Pazardan alabilirsin.");return;}
      }else if(tr.prog>=100){
        const qty=S.lands.includes('l_orchard')?3:2;
        if(!addInv(tr.kind,qty))return render();
        gainXp(it.xp);tr.harv++;
        if(tr.harv>=3){tr.dead=true;tr.prog=0;praise(`🍂 ${it.n} ağacı kurudu!`);}else{tr.prog=0;praise(`${it.ic} +${qty} ${it.n} toplandı!`);}
      }else{praise(`⏳ Büyüyor (${fmtSec(((100-tr.prog)/100)*it.sec)})!`);return;}
      save();render();
    },
    clickAnimal:function(i){
      const a=S.animals[i];if(S.lvl<a.lvl){praise(`Seviye ${a.lvl} gerek!`);return;}
      if(a.state==='hungry'){
        if((S.inv[a.feed]||0)<=0){praise(`Önce ${ITEMS[a.feed].n} üret veya Pazardan al!`);return;}
        S.inv[a.feed]--;if(S.inv[a.feed]<=0)delete S.inv[a.feed];a.state='making';a.prog=1;praise(`${a.ic} ${a.n} beslendi!`);
      }else if(a.state==='ready'){
        if(!addInv(a.out,1))return render();gainXp(ITEMS[a.out].xp);a.state='hungry';a.prog=0;praise(`${ITEMS[a.out].ic} +1 ${ITEMS[a.out].n} toplandı!`);
      }
      save();render();
    },
    clickSwan:function(i){
      const sw=S.swans[i];
      if(sw.state==='hungry'){
        if((S.inv.feed_swan||0)<=0){praise("Önce 🌾 Kuğu Yemi üret veya Pazardan al!");return;}
        S.inv.feed_swan--;if(S.inv.feed_swan<=0)delete S.inv.feed_swan;sw.state='making';sw.prog=1;praise(`🦢 ${sw.n} beslendi!`);
      }else if(sw.state==='ready'){
        if(!addInv(sw.out,1))return render();gainXp(ITEMS[sw.out].xp);sw.state='hungry';sw.prog=0;praise(`${ITEMS[sw.out].ic} +1 ${ITEMS[sw.out].n} toplandı!`);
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
      if(!hasReqs(r.in)){praise("Malzeme eksik! Pazardan satın alabilirsin.");return;}
      takeReqs(r.in);sh.q.push({out:r.out,qty:r.qty,prog:0});praise(`⚙️ ${ITEMS[r.out].n} sıraya girdi!`);save();render();
    },
    collectJob:function(sid,ji){
      const sh=S.shops[sid],j=sh.q[ji];if(!j||j.prog<100)return;
      if(!addInv(j.out,j.qty))return render();gainXp(ITEMS[j.out].xp*j.qty);sh.q.splice(ji,1);praise(`${ITEMS[j.out].ic} +${j.qty} alındı!`);save();render();
    },

    /* SİPARİŞ, VAPUR, TEZGÂH, KOMŞU & YENİ TOPTANCI PAZARI */
    shipOrder:function(i){
      const o=S.orders[i];if(!o||!hasReqs(o.reqs)){praise("Malzeme eksik! Pazardan satın alabilirsin.");return;}
      takeReqs(o.reqs);
      S.stats.orderStreak=(S.stats.orderStreak||0)+1;
      const sMult=1+Math.min(0.5,(S.stats.orderStreak-1)*0.1);
      const totCoins=Math.round(o.coins*sMult),totXp=Math.round(o.xp*sMult);
      S.coins+=totCoins;gainXp(totXp);S.stats.orders++;
      if(o.mat==='deed')S.deeds++;if(o.mat==='plank')S.planks++;
      S.orders.splice(i,1);ensureOrders();
      praise(`🚚 Kamyon gönderildi! +${totCoins} 🪙 (🔥 ${S.stats.orderStreak}x Seri!)`);save();render();
    },
    trashOrder:function(i){S.stats.orderStreak=0;S.orders.splice(i,1);ensureOrders();praise("🗑️ Sipariş silindi (Seri sıfırlandı).");save();render();},
    callNewBoat:function(){
      if(S.gems<1){praise("1 💎 Elmas gerek!");return;}
      S.gems--;newBoat();praise("⛵ Yeni Vapur iskeleye yanaştı!");save();render();
    },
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
      if(it.type==='item'&&!addInv(it.id,it.qty))return render();
      S.coins-=it.price;it.bought=true;
      if(it.type==='mat'){if(it.id==='deed')S.deeds++;if(it.id==='plank')S.planks++;if(it.id==='axe')S.axes++;}
      praise(`🛍️ ${it.n} alındı!`);save();render();
    },
    refreshGregGem:function(){
      if(S.gems<1){praise("1 💎 Elmas gerek!");return;}
      S.gems--;refreshGreg();praise("🔄 Komşu İndirim Dükkanı yenilendi!");save();render();
    },
    buyWholesale:function(k,qty){
      const it=ITEMS[k];if(!it)return;
      if(S.lvl<(it.lvl||1)){praise(`Seviye ${it.lvl} gerek!`);return;}
      const unitPrice=it.t==='crop'?Math.max(5,Math.round(it.base*1.15)):Math.round(it.base*1.25);
      const total=unitPrice*qty;
      if(S.coins<total){praise(`${total} 🪙 gerek!`);return;}
      if(!addInv(k,qty))return render();
      S.coins-=total;praise(`🛒 +${qty} ${it.ic} ${it.n} satın alındı!`);save();render();
    },
    buyMatWholesale:function(matId,cost){
      if(matId==='water'&&S.water>=S.waterMax){praise("💧 Su tankın zaten dolu!");return;}
      if(S.coins<cost){praise(`${cost} 🪙 gerek!`);return;}
      S.coins-=cost;
      if(matId==='deed'){S.deeds++;praise("📜 +1 Arazi Tapusu alındı!");}
      else if(matId==='plank'){S.planks++;praise("🪵 +1 İnşaat Kalası alındı!");}
      else if(matId==='axe'){S.axes++;praise("🪓 +1 Budama Baltası alındı!");}
      else if(matId==='water'){S.water=Math.min(S.waterMax,S.water+5);praise("💧 +5 Su tanka doldu!");}
      save();render();
    },

    /* 4 KASABA İŞLETMESİ & KAFE BUG-FIX */
    buyVenue:function(vk){
      const v=S[vk];if(!v||v.owned)return;
      if(S.lvl<v.lvl||S.coins<v.cost){praise(`Seviye ${v.lvl} ve ${v.cost} 🪙 gerek!`);return;}
      S.coins-=v.cost;v.owned=true;gainXp(60);
      if(vk==='cafe'){spawnCafeGuest();spawnCafeGuest();}
      praise("🎉 Yeni işletmeniz açıldı!");save();render();
    },
    pickDiscSlot:function(k){
      if(!cafeSlotA)cafeSlotA=k;else if(cafeSlotA===k)cafeSlotA=null;
      else{
        const m=CAFE_DISC.find(d=>(d.a===cafeSlotA&&d.b===k)||(d.a===k&&d.b===cafeSlotA));
        if(m){if(!S.cafe.discovered.includes(m.id)){S.cafe.discovered.push(m.id);S.gems+=2;praise(`🌸 Doğa yeni tarif keşfetti: ${ITEMS[m.id].n}! (+2 💎)`);}else praise("Bu tarif zaten kayıtlı!");}
        else praise("🤔 Uyumsuz ikili, başka malzeme dene!");
        cafeSlotA=null;
      }
      render();
    },
    cafeHint:function(){
      const locked=CAFE_DISC.find(d=>!S.cafe.discovered.includes(d.id));
      if(!locked){praise("✨ Tüm kafe tariflerini zaten keşfettin!");return;}
      praise(`💡 İpucu: ${ITEMS[locked.a].ic} ${ITEMS[locked.a].n} ile başka bir malzemeyi eşleştir!`);
    },
    brewCafe:function(id){
      if(S.cafe.q.length>=3){praise("Tezgâh dolu!");return;}
      const d=CAFE_DISC.find(x=>x.id===id);if(!d||!hasReqs(d.req)){praise("Malzeme eksik! Pazardan alabilirsin.");return;}
      takeReqs(d.req);S.cafe.q.push({out:id,qty:1,prog:0});praise(`🌸 Doğa ${ITEMS[id].n} hazırlıyor!`);save();render();
    },
    collectCafe:function(i){
      const j=S.cafe.q[i];if(!j||j.prog<100)return;
      if(!addInv(j.out,1))return render();
      gainXp(10);S.cafe.q.splice(i,1);praise(`☕ ${ITEMS[j.out].n} alındı!`);save();render();
    },
    serveGuest:function(i){
      const g=S.cafe.guests[i];if(!g)return;
      const need={};g.wants.forEach(k=>need[k]=(need[k]||0)+1);
      if(!hasReqs(need)){praise("İstenen ürünler henüz hazır değil!");return;}
      takeReqs(need);
      let tot=g.tip;g.wants.forEach(k=>tot+=(ITEMS[k]?ITEMS[k].base:40));
      S.coins+=tot;S.cafe.reputation+=12;S.stats.cafeServed++;gainXp(28);
      S.cafe.guests.splice(i,1);spawnCafeGuest();praise(`☕ Servis tamam! +${tot} 🪙`);save();render();
    },
    missyPurr:function(){if(S.cafe.missyCd>0)return;S.cafe.guests.forEach(g=>g.pat=100);S.cafe.missyCd=50;praise("🐱 Missy mırıldandı! Sabırlar %100!");save();render();},
    fatihBoost:function(){if(S.cafe.fatihCd>0)return;S.cafe.q.forEach(j=>j.prog=Math.min(100,j.prog+45));if(S.cafe.guests.length<3)spawnCafeGuest();S.cafe.fatihCd=60;praise("🛡️ Fatih tedariki hızlandırdı!");save();render();},

    startVenueOrder:function(vk,idx){
      const list=vk==='boutique'?BOUTIQUE_REQS:SWEETS_CUSTOM;
      const v=S[vk],ord=list[idx];
      if(!v.owned||v.q.length>=3){praise("İşletme tezgâhında 3 sipariş hazırlanıyor!");return;}
      if(!hasReqs(ord.req)){praise("Gerekli ürünler eksik! Pazardan alabilirsin.");return;}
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
      praise(`✨ Spa misafiri mutlu ayrıldı! +${rm.coins} 🪙 +${rm.gems} 💎`);save();render();
    },
    checkInHotel:function(pIdx){
      const sIdx=S.hotel.suites.findIndex(x=>x===null);if(sIdx<0){praise("3 otel süiti de dolu!");return;}
      const pkg=HOTEL_SUITES[pIdx];if(!hasReqs(pkg.req)){praise("Misafir ikramları eksik! Pazardan alabilirsin.");return;}
      takeReqs(pkg.req);S.hotel.suites[sIdx]={n:pkg.n,coins:pkg.coins,gems:pkg.gems,xp:pkg.xp,sec:pkg.sec,prog:0};
      praise(`🏨 ${pkg.n} giriş yaptı (${pkg.sec}sn)!`);save();render();
    },
    checkOutHotel:function(sIdx){
      const st=S.hotel.suites[sIdx];if(!st||st.prog<100)return;
      S.coins+=st.coins;S.gems+=st.gems;gainXp(st.xp);S.hotel.served++;S.hotel.reputation+=18;S.hotel.suites[sIdx]=null;
      if(Math.random()<0.5)S.deeds++;else S.planks++;
      praise(`🏨 Misafir uğurlandı! +${st.coins} 🪙 +${st.gems} 💎 +1 Malzeme!`);save();render();
    },
    launchCruise:function(rIdx){
      if(S.cruise.voyage){praise("Cruise gemisi şu an seferde!");return;}
      const rt=CRUISE_ROUTES[rIdx];if(!hasReqs(rt.req)){praise("Gemi erzakları eksik! Pazardan alabilirsin.");return;}
      takeReqs(rt.req);S.cruise.voyage={n:rt.n,coins:rt.coins,gems:rt.gems,mat:rt.mat,xp:rt.xp,sec:rt.sec,prog:0};
      praise(`🚢 ${rt.n} demir aldı (${rt.sec}sn)!`);save();render();
    },
    dockCruise:function(){
      const vg=S.cruise.voyage;if(!vg||vg.prog<100)return;
      S.coins+=vg.coins;S.gems+=vg.gems;gainXp(vg.xp);S.deeds+=vg.mat;S.planks+=vg.mat;
      S.cruise.served++;S.cruise.reputation+=30;S.cruise.voyage=null;
      praise(`🚢 Cruise döndü! +${vg.coins} 🪙 +${vg.gems} 💎 +${vg.mat}📜 +${vg.mat}🪵!`);save();render();
    },

    /* ARAZİ, HAYVAN & VADİ KÖŞKÜ (YENİ ETKİLEŞİM & HUZUR GELİRİ!) */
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
      if(S.deeds<1||S.planks<1){praise("1 Tapu + 1 Kalas gerek! (Veya 25🪙 ile hızlı +10 genişlet)");return;}
      S.deeds--;S.planks--;if(w==='silo')S.siloCap+=15;else S.barnCap+=15;
      farmAlert='';praise(`📦 ${w==='silo'?'Silo':'Ambar'} +15 büyütüldü!`);save();render();
    },
    openChest:function(){
      if(!S.chest)return;S.coins+=S.chest.coins;S.gems+=S.chest.gems;
      if(S.chest.mat==='deed')S.deeds++;if(S.chest.mat==='plank')S.planks++;
      praise(`🎁 Sandık: +${S.chest.coins} 🪙 ${S.chest.gems?'+'+S.chest.gems+' 💎':''}`);S.chest=null;save();render();
    },

    buyHouse:function(){
      const h=S.house;if(h.owned)return;
      if(S.lvl<h.lvl||S.coins<h.cost||S.deeds<h.deeds||S.planks<h.planks){
        praise(`Vadi Köşkü için Seviye ${h.lvl}, ${h.cost} 🪙, ${h.deeds} Tapu ve ${h.planks} Kalas gerek!`);return;
      }
      S.coins-=h.cost;S.deeds-=h.deeds;S.planks-=h.planks;h.owned=true;gainXp(150);
      praise("🏡 TEBRİKLER! Vadi Köşkü'nü satın aldın!");save();render();
    },
    buyHouseItem:function(roomKey,itemId){
      const sl=HOUSE_ROOMS[roomKey].slots.find(x=>x.id===itemId);
      if(!sl||S.house.items.includes(itemId))return;
      if(S.coins<sl.cost){praise(`${sl.cost} 🪙 gerek!`);return;}
      S.coins-=sl.cost;S.house.items.push(itemId);gainXp(40);
      praise(`✨ ${sl.n} odaya yerleştirildi! (+${sl.pts} ⭐ Ev Huzuru)`);save();render();
    },
    setHouseColor:function(type,roomKey,col){
      if(!S.house[type])S.house[type]={};
      S.house[type][roomKey]=col;save();render();
    },
    collectHouseIncome:function(){
      if(!S.house.owned||S.house.incomeCd>0)return;
      const pts=houseComfort(),coins=80+pts*2,gems=pts>=150?2:1;
      S.coins+=coins;S.gems+=gems;S.house.incomeCd=120;
      praise(`🏡 Ev Huzuru Ödülü: +${coins} 🪙 +${gems} 💎!`);save();render();
    },
    doRoomAction:function(roomKey){
      if(!S.house.owned||S.house.roomCd>0)return;
      const act=HOUSE_ROOMS[roomKey].act;
      if(act.xp)gainXp(act.xp);
      if(act.coins)S.coins+=act.coins;
      if(act.water)S.water=Math.min(S.waterMax,S.water+act.water);
      if(act.gem)S.gems+=act.gem;
      S.house.roomCd=60;
      praise(`✨ ${act.lbl}`);save();render();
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
    resetAsk:function(){if(confirm("Tüm vadi ve işletme kaydını sıfırlamak istiyor musun?")){localStorage.removeItem(STORE);S=defaultState();ensureOrders();newBoat();refreshGreg();farmAlert='';save();render();}}
  };

  window.HD3=newHD3;

  /* ARAYÜZ ÇİZİMİ */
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

    const alertH=farmAlert?`<div id="hd3-harvest-alert" class="p3-alert"><span>${farmAlert}</span><div style="display:flex;gap:5px;flex-wrap:wrap"><button type="button" class="hd-btn gold" onclick="P3FIX.quickExpand('silo')">🌾 Silo +10 (25🪙)</button><button type="button" class="hd-btn" onclick="P3FIX.quickExpand('barn')">🏚️ Ambar +10 (25🪙)</button><button type="button" class="hd-btn blue" onclick="HD3.tab('market')">🛒 Pazar</button><button type="button" class="hd-btn" onclick="P3FIX.clearAlert()">✕</button></div></div>`:'';

    const tipH=`<div id="p3-farm-tip" class="p3-farm-tip"><span>🌾 Vadi Dengesi: Tarla → Atölye → Kamyon / Vapur / Kasaba İşletmeleri</span><button type="button" class="hd-btn green" style="padding:4px 9px;font-size:.71rem;min-height:30px" onclick="P3FIX.dailyBonus()">🎁 Günlük Sandık</button></div>`;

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

    const rCrop=S.plots.some(p=>p.crop&&p.prog>=100)||S.trees.some(t=>S.lvl>=ITEMS[t.kind].lvl&&!t.dead&&t.prog>=100)||S.animals.some(a=>a.state==='ready');
    const rShop=Object.values(S.shops).some(sh=>sh.owned&&sh.q.some(j=>j.prog>=100));
    const rOrd=S.orders.some(o=>hasReqs(o.reqs))||S.stand.some(st=>st&&st.sold);
    const rTown=(S.cafe.owned&&(S.cafe.q.some(j=>j.prog>=100)||S.cafe.guests.some(g=>{const nd={};g.wants.forEach(k=>nd[k]=(nd[k]||0)+1);return hasReqs(nd);})))||S.boutique.q.some(j=>j.prog>=100)||S.sweets.q.some(j=>j.prog>=100)||S.spa.rooms.some(r=>r&&r.prog>=100)||(S.hotel&&S.hotel.owned&&S.hotel.suites.some(st=>st&&st.prog>=100))||(S.cruise&&S.cruise.owned&&S.cruise.voyage&&S.cruise.voyage.prog>=100);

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
            ${S.water>0?`<button class="hd-btn blue" ${p.watered?'disabled':''} onclick="HD3.waterPlot(${selPlot})">💧 Sula (1 Su)</button>`:`<button class="hd-btn blue" onclick="HD3.buyTanker(5,24)">🚛 +5 Su Al (24🪙)</button>`}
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

      const treeQty=S.lands.includes('l_orchard')?3:2;
      const trees=S.trees.map((tr,i)=>{
        const it=ITEMS[tr.kind],lk=S.lvl<it.lvl;
        if(lk)return `<div class="hd-box" style="opacity:.5"><strong>${it.ic} ${it.n}</strong><span style="font-size:.72rem">Seviye ${it.lvl}'de açılır</span></div>`;
        if(tr.dead)return `<div class="hd-box dead"><strong>🍂 Kurumuş ${it.n}</strong><button class="hd-btn gold" onclick="HD3.clickTree(${i})">${!tr.helped?'🤝 Komşu Canlandırsın':'🪓 Baltayla Yenile ('+S.axes+')'}</button></div>`;
        const rdy=tr.prog>=100;
        return `<div class="hd-box ${rdy?'ready':''}"><div><strong>${it.ic} ${it.n} (${3-tr.harv} hasat)</strong><div class="hd-pbar"><div data-hd-bar="tree:${i}" style="width:${Math.round(tr.prog)}%"></div></div></div><button class="hd-btn ${rdy?'green':''}" onclick="HD3.clickTree(${i})">${rdy?`🧺 Topla (+${treeQty})`:`⏳ <span data-hd-txt="tree:${i}">${fmtSec(((100-tr.prog)/100)*it.sec)}</span>`}</button></div>`;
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
      <div class="hd-card"><div class="hd-title"><span>🌳 Meyve Bahçesi ${S.lands.includes('l_orchard')?'(+3 Bonus!)':''}</span></div><div class="hd-grid2">${trees}</div></div>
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
          else{const act=sh.q.filter(x=>x.prog<100).length,rate=act<=1?1:(1/(1+(act-1)*0.15));slots.push(`<div class="hd-qslot">${ITEMS[j.out].ic} <span data-hd-txt="shop:${def.id}:${i}">${fmtSec((((100-j.prog)/100)*ITEMS[j.out].sec)/rate)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="shop:${def.id}:${i}" style="width:${Math.round(j.prog)}%"></div></div></div>`);}
        }
        if(sh.slots<5)slots.push(`<div class="hd-qslot lock" onclick="HD3.addSlot('${def.id}')">+Slot (${sh.slots*3}💎)</div>`);
        const recs=def.recs.map((r,ri)=>{
          const ok=hasReqs(r.in),ing=Object.entries(r.in).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' ');
          return `<button class="hd-rec" style="opacity:${ok?1:.58}" onclick="HD3.craft('${def.id}',${ri})"><strong>${ITEMS[r.out].ic} ${ITEMS[r.out].n}</strong> (${ITEMS[r.out].sec}sn)<br><span style="color:#785334">${ing}</span></button>`;
        }).join('');
        return `<div class="hd-card"><div class="hd-title"><span>${def.ic} ${def.n}</span><span style="font-size:.73rem;color:#785334">${sh.q.length}/${sh.slots}</span></div><div class="hd-qrow">${slots.join('')}</div><div class="hd-recipe-list">${recs}</div></div>`;
      }).join('');

    }else if(tab==='water'){
      const tankCost=180+S.waterMax*10,hasW=S.workers.includes('w_water');
      const wCards=`<div class="hd-grid2">
        <div class="hd-box"><div><strong>🚛 Kasaba Su Tankeri</strong><div style="font-size:.74rem;color:#785334">Acil sulama için tanker çağırıp depo doldur.</div></div>
          <div style="display:flex;gap:5px;flex-wrap:wrap"><button class="hd-btn blue" onclick="HD3.buyTanker(5,24)">+5 Su (24 🪙)</button><button class="hd-btn gold" onclick="HD3.buyTanker(12,52)">+12 Su (52 🪙)</button><button class="hd-btn" onclick="HD3.upgradeWaterCap()">Depo +8 (${tankCost} 🪙)</button></div>
        </div>
        <div class="hd-box ${S.waterSys.cistern>0?'ready':''}"><div><strong>🌧️ Yağmur & Çiy Sarnıcı (Lv.${S.waterSys.cistern}/3)</strong><div style="font-size:.74rem;color:#785334">Yağmurda hızla, güneşli havada da yavaşça sabah çiyi toplar!</div></div>
          ${S.waterSys.cistern>=3?'<span class="hd-chip">✅ Maksimum Sarnıç</span>':`<button class="hd-btn blue" onclick="HD3.upgradeCistern()">${S.waterSys.cistern===0?'Sarnıç Kur':'Yükselt'} (${(S.waterSys.cistern+1)*210} 🪙)</button>`}
        </div>
        <div class="hd-box ${S.waterSys.pump?'ready':''}"><div><strong>⚙️ Elektrikli Kuyu Pompası</strong><div style="font-size:.74rem;color:#785334">Seviye 2 • 12 🪙 ile 40sn'de +${hasW?8:6} Su çeker.</div></div>
          ${!S.waterSys.pump?`<button class="hd-btn gold" onclick="HD3.buyPump()">Kur (300 🪙 • Lv.2)</button>`:`<button id="hd-pump-t" class="hd-btn blue" ${S.waterSys.pumpBusy>0?'disabled':''} onclick="HD3.runPump()">${S.waterSys.pumpBusy>0?'⏳ '+fmtSec(S.waterSys.pumpBusy):`💧 Pompala (12 🪙 → +${hasW?8:6} Su)`}</button>`}
        </div>
        <div class="hd-box ${S.waterSys.desal?'ready':''}"><div><strong>🌊 Deniz Suyu Arıtma Tesisi</strong><div style="font-size:.74rem;color:#785334">Seviye 3 • 16 🪙 ile 45sn'de +${hasW?10:8} Su + 2 🧂 Deniz Tuzu!</div></div>
          ${!S.waterSys.desal?`<button class="hd-btn gold" onclick="HD3.buyDesal()">Tesisi Kur (650 🪙 • Lv.3)</button>`:`<button id="hd-desal-t" class="hd-btn green" ${S.waterSys.desalBusy>0?'disabled':''} onclick="HD3.runDesal()">${S.waterSys.desalBusy>0?'⏳ '+fmtSec(S.waterSys.desalBusy):`🌊 Deniz Suyu Arıt (16 🪙 → +${hasW?10:8} Su + 2 Tuz)`}</button>`}
        </div>
      </div>`;

      const wHire=WORKERS.map(w=>{
        const own=S.workers.includes(w.id);
        return `<div class="hd-box ${own?'ready':''}"><div><strong>${w.ic} ${w.n}</strong><div style="font-size:.74rem;color:#785334">${w.desc}</div></div>
          ${own?'<span class="hd-chip">✅ Ekipte Çalışıyor</span>':`<button class="hd-btn gold" onclick="HD3.hireWorker('${w.id}')">İşe Al (${w.cost} 🪙 • Lv.${w.lvl})</button>`}
        </div>`;
      }).join('');

      body=`<div class="hd-card pond"><div class="hd-title"><span>💧 Su Kaynakları & Arıtma (Depo: ${S.water}/${S.waterMax})</span></div>${wCards}</div>
      <div class="hd-card wood"><div class="hd-title"><span>👷 Çiftlik Ekibi & İşçi Alımı</span></div><div class="hd-grid2">${wHire}</div></div>`;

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
      body=`<div class="hd-card"><div class="hd-title"><span>🚚 Kasaba Kamyon Panosu</span><span>Teslimat: ${S.stats.orders} • 🔥 Seri: ${S.stats.orderStreak||0}x (+%${Math.min(50,(S.stats.orderStreak||0)*10)})</span></div><div class="hd-grid2">${ords}</div></div>
      <div class="hd-card pond"><div class="hd-title"><span>⛵ Kıyı Vapur İskelesi (<span id="hd-boat-t">${fmtSec(S.boat.left)}</span>)</span><button class="hd-btn blue" style="padding:4px 8px;font-size:.71rem" onclick="HD3.callNewBoat()">🔄 Yeni Vapur (1 💎)</button></div><div class="hd-grid2">${crates}</div><div style="margin-top:8px;font-size:.74rem;color:#075985;font-weight:700">🔭 Sıradaki Vapur: ${nxt}</div></div>`;

    }else if(tab==='market'){
      const mTabs=`<div class="hd-subtabs">
        <button class="hd-sub ${marketSub==='buy'?'active':''}" onclick="HD3.mkt('buy')">🏪 Vadi Toptancı Pazarı (Satın Al)</button>
        <button class="hd-sub ${marketSub==='sell'?'active':''}" onclick="HD3.mkt('sell')">🛒 Yol Kenarı Tezgâhı (Sat)</button>
        <button class="hd-sub ${marketSub==='greg'?'active':''}" onclick="HD3.mkt('greg')">🏡 Komşu İndirim Dükkanı</button>
      </div>`;

      if(marketSub==='buy'){
        const bCats=`<div class="hd-mkt-tabs">
          <button class="hd-mkt-tab ${buyCat==='crop'?'active':''}" onclick="HD3.buyCat('crop')">🌱 Tohum & Ekin</button>
          <button class="hd-mkt-tab ${buyCat==='fresh'?'active':''}" onclick="HD3.buyCat('fresh')">🍎 Meyve & Hayvansal</button>
          <button class="hd-mkt-tab ${buyCat==='craft'?'active':''}" onclick="HD3.buyCat('craft')">🏭 Atölye & Yem</button>
          <button class="hd-mkt-tab ${buyCat==='mat'?'active':''}" onclick="HD3.buyCat('mat')">🧱 Malzeme & Su</button>
        </div>`;

        let buyBody='';
        if(buyCat==='mat'){
          const mats=[
            {id:'deed',n:'📜 Arazi Tapusu',cost:135,desc:'Arazi ve depo genişletme için.'},
            {id:'plank',n:'🪵 İnşaat Kalası',cost:120,desc:'Depo ve Vadi Köşkü için.'},
            {id:'axe',n:'🪓 Budama Baltası',cost:85,desc:'Kuruyan meyve ağaçlarını yeniler.'},
            {id:'water',n:'💧 +5 Su Tankeri',cost:24,desc:'Su tankına anında +5 Su ekler.'}
          ];
          buyBody=`<div class="hd-buy-grid">${mats.map(m=>`<div class="hd-buy-card"><div><strong>${m.n}</strong><div style="font-size:.7rem;color:#785334">${m.desc}</div></div><button class="hd-btn gold" onclick="HD3.buyMatWholesale('${m.id}',${m.cost})">Al (${m.cost} 🪙)</button></div>`).join('')}</div>`;
        }else{
          const list=Object.entries(ITEMS).filter(([_,v])=>{
            if(S.lvl<(v.lvl||1))return false;
            if(buyCat==='crop')return v.t==='crop';
            if(buyCat==='fresh')return v.t==='tree'||v.t==='anim'||v.t==='pond';
            return v.t==='craft';
          });
          buyBody=`<div class="hd-buy-grid">${list.map(([k,v])=>{
            const u=v.t==='crop'?Math.max(5,Math.round(v.base*1.15)):Math.round(v.base*1.25);
            return `<div class="hd-buy-card"><div><strong>${v.ic} ${v.n}</strong> <span style="color:#785334">(Stok: ${S.inv[k]||0})</span></div><div style="display:flex;gap:4px"><button class="hd-btn gold" style="flex:1;padding:5px" onclick="HD3.buyWholesale('${k}',1)">1x (${u}🪙)</button><button class="hd-btn green" style="flex:1;padding:5px" onclick="HD3.buyWholesale('${k}',3)">3x (${u*3}🪙)</button></div></div>`;
          }).join('')}</div>`;
        }
        body=mTabs+`<div class="hd-card wood"><div class="hd-title"><span>🏪 Vadi Toptancı Pazarı — Eksik Ürünleri Hemen Al!</span></div>${bCats}${buyBody}</div>`;
      }else if(marketSub==='sell'){
        const stSlots=S.stand.map((st,i)=>{
          if(!st)return `<div class="hd-qslot">Boş</div>`;
          if(st.sold)return `<div class="hd-qslot done" onclick="HD3.collectStand(${i})">💰 +${st.price}🪙</div>`;
          return `<div class="hd-qslot">${ITEMS[st.k].ic} ${st.price}🪙<br><span id="hd-st-${i}">${fmtSec(st.left)}</span></div>`;
        }).join('');
        const sell=Object.entries(S.inv).filter(([_,q])=>q>0).map(([k,q])=>`<div class="hd-box" style="padding:7px"><div style="font-size:.77rem"><strong>${ITEMS[k].ic} ${ITEMS[k].n}</strong> (${q})</div><div style="display:flex;gap:4px;flex-wrap:wrap"><button class="hd-btn" style="padding:4px 7px;font-size:.69rem" onclick="HD3.putStand('${k}','fast')">Hızlı ${Math.max(4,Math.round(ITEMS[k].base*0.95))}🪙</button><button class="hd-btn gold" style="padding:4px 7px;font-size:.69rem" onclick="HD3.putStand('${k}','norm')">Normal ${Math.round(ITEMS[k].base*1.2)}🪙</button><button class="hd-btn pink" style="padding:4px 7px;font-size:.69rem" onclick="HD3.putStand('${k}','high')">Lüks ${Math.round(ITEMS[k].base*1.45)}🪙</button></div></div>`).join('');
        body=mTabs+`<div class="hd-card wood"><div class="hd-title"><span>🛒 Yol Kenarı Tezgâhı</span><button class="hd-btn blue" onclick="HD3.runAd()">${S.adCd>0?'⏳ '+fmtSec(S.adCd):'📰 Gazete İlanı Ver'}</button></div><div class="hd-qrow">${stSlots}</div><div class="hd-grid2" style="margin-top:8px">${sell||'<span style="font-size:.76rem">Stok yok.</span>'}</div></div>`;
      }else{
        const gregH=S.greg.items.map((it,i)=>`<div class="hd-box ${it.bought?'ready':''}"><div><strong>${it.n}</strong></div>${it.bought?'<span class="hd-chip">✅ Alındı</span>':`<button class="hd-btn gold" onclick="HD3.buyGreg(${i})">Al (${it.price} 🪙)</button>`}</div>`).join('');
        body=mTabs+`<div class="hd-card"><div class="hd-title"><span>🏡 Komşu İndirim Dükkanı (<span id="hd-greg-t">${fmtSec(S.greg.left)}</span>)</span><button class="hd-btn blue" onclick="HD3.refreshGregGem()">🔄 Yenile (1 💎)</button></div><div class="hd-grid2">${gregH}</div></div>`;
      }

    }else if(tab==='town'){
      const subBar=`<div class="hd-subtabs">
        <button class="hd-sub ${townSub==='cafe'?'active':''}" onclick="HD3.town('cafe')">☕ 4 Aralık Kafe ${S.cafe.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='boutique'?'active':''}" onclick="HD3.town('boutique')">💐 Çiçek & Parfüm Butiği ${S.boutique.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='sweets'?'active':''}" onclick="HD3.town('sweets')">🧁 Tatlı & Çikolata Evi ${S.sweets.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='spa'?'active':''}" onclick="HD3.town('spa')">🛁 Lavanta Spa ${S.spa.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='hotel'?'active':''}" onclick="HD3.town('hotel')">🏨 Vadi Oteli ${S.hotel.owned?'':'🔒'}</button>
        <button class="hd-sub ${townSub==='cruise'?'active':''}" onclick="HD3.town('cruise')">🚢 Cruise Gemisi ${S.cruise.owned?'':'🔒'}</button>
      </div>`;

      let vBody='';
      if(townSub==='cafe'){
        if(!S.cafe.owned){
          vBody=`<div class="hd-card rose" style="text-align:center;padding:22px"><div style="font-size:2.5rem">☕📚🐱</div><h3 style="color:#9d174d;margin:6px 0">4 Aralık Kafe & Kitabevi</h3><p style="font-size:.84rem;margin-bottom:12px">Doğa'nın gizli tarif laboratuvarı, Fatih'in VIP servisi ve Missy'nin sabır yenilemesiyle kasabayı canlandır!</p><button class="hd-btn gold" onclick="HD3.buyVenue('cafe')">🔑 Satın Al (${S.cafe.cost} 🪙 • Lv.${S.cafe.lvl})</button></div>`;
        }else{
          const qH=[0,1,2].map(i=>{const j=S.cafe.q[i];if(!j)return `<div class="hd-qslot">Boş</div>`;if(j.prog>=100)return `<div class="hd-qslot done" onclick="HD3.collectCafe(${i})">${ITEMS[j.out].ic} Al!</div>`;const ca=S.cafe.q.filter(x=>x.prog<100).length,cr=ca<=1?1:(1/(1+(ca-1)*0.15));return `<div class="hd-qslot">${ITEMS[j.out].ic} <span data-hd-txt="cafe:${i}">${fmtSec((((100-j.prog)/100)*ITEMS[j.out].sec)/cr)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="cafe:${i}" style="width:${Math.round(j.prog)}%"></div></div></div>`;}).join('');
          const brews=S.cafe.discovered.map(id=>{const d=CAFE_DISC.find(x=>x.id===id),ing=d?Object.entries(d.req).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' '):'';return `<button class="hd-rec" onclick="HD3.brewCafe('${id}')"><strong>${ITEMS[id].ic} ${ITEMS[id].n}</strong> (${ITEMS[id].sec}sn)<br><span style="color:#785334">${ing}</span></button>`;}).join('');
          const lab=['tea','sugar','milk','berry','lavender','cocoa','honey','bread','cheese','lemon','jasmine','goldberry'].map(k=>`<button class="hd-btn ${cafeSlotA===k?'pink':''}" style="padding:5px 8px;font-size:.72rem" onclick="HD3.pickDiscSlot('${k}')">${ITEMS[k].ic} ${ITEMS[k].n}</button>`).join('');
          const guests=S.cafe.guests.map((g,i)=>{
            const need={};g.wants.forEach(k=>need[k]=(need[k]||0)+1);
            const ok=hasReqs(need),wt=g.wants.map(k=>`${ITEMS[k].ic} ${ITEMS[k].n} (${S.inv[k]||0}/1)`).join(' + ');
            return `<div class="hd-guest"><div style="display:flex;justify-content:space-between;font-size:.81rem"><strong>${g.n}</strong><span style="color:#b45309;font-weight:800">+${g.tip} 🪙</span></div><div class="hd-pbar-pat"><div data-hd-bar="guest:${i}" style="width:${Math.round(g.pat)}%"></div></div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap"><span style="font-size:.75rem">${wt}</span><button class="hd-btn ${ok?'green':''}" onclick="HD3.serveGuest(${i})">🍽️ Servis Et</button></div></div>`;
          }).join('');
          vBody=`<div class="hd-card rose"><div class="hd-title"><span>☕ 4 Aralık Kafe (İtibar: ${S.cafe.reputation}⭐)</span><div style="display:flex;gap:5px"><button class="hd-btn blue" ${S.cafe.fatihCd>0?'disabled':''} onclick="HD3.fatihBoost()">🛡️ Fatih ${S.cafe.fatihCd>0?fmtSec(S.cafe.fatihCd):'Hızlandır'}</button><button class="hd-btn pink" ${S.cafe.missyCd>0?'disabled':''} onclick="HD3.missyPurr()">🐱 Missy ${S.cafe.missyCd>0?fmtSec(S.cafe.missyCd):'Sabır %100'}</button></div></div><div class="hd-qrow">${qH}</div><div class="hd-recipe-list" style="margin-bottom:8px">${brews}</div>${guests||'<p style="font-size:.76rem">Misafirler geliyor...</p>'}</div>
          <div class="hd-card"><div class="hd-title"><span>🧪 Doğa'nın Tarif Laboratuvarı (${S.cafe.discovered.length}/${CAFE_DISC.length})</span><button class="hd-btn gold" style="padding:4px 9px;font-size:.72rem" onclick="HD3.cafeHint()">💡 Tarif İpucu</button></div><div style="display:flex;gap:5px;flex-wrap:wrap">${lab}</div></div>`;
        }
      }else if(townSub==='boutique'||townSub==='sweets'){
        const isB=townSub==='boutique',v=S[townSub],list=isB?BOUTIQUE_REQS:SWEETS_CUSTOM;
        if(!v.owned){
          vBody=`<div class="hd-card ${isB?'lav':'rose'}" style="text-align:center;padding:22px"><div style="font-size:2.5rem">${isB?'💐🧴👑':'🧁🍫🍰'}</div><h3 style="margin:6px 0">${isB?'Vadi Çiçek & Parfümeri Butiği':'4 Aralık Tatlı & Çikolata Evi'}</h3><p style="font-size:.84rem;margin-bottom:12px">${isB?'Çiftlik çiçekleri ve parfümlerle VIP hediye setleri hazırlayıp yüksek gelir kazan!':'Fırın ve pastane ürünlerini birleştirip özel pastalar tasarla!'}</p><button class="hd-btn gold" onclick="HD3.buyVenue('${townSub}')">🔑 Satın Al (${v.cost} 🪙 • Lv.${v.lvl})</button></div>`;
        }else{
          const qH=[0,1,2].map(i=>{const j=v.q[i];if(!j)return `<div class="hd-qslot">Boş Vitrin</div>`;if(j.prog>=100)return `<div class="hd-qslot done" onclick="HD3.collectVenueOrder('${townSub}',${i})">💰 +${j.coins}🪙</div>`;return `<div class="hd-qslot">${j.n.slice(0,12)}..<br><span data-hd-txt="ven:${townSub}:${i}">${fmtSec(((100-j.prog)/100)*j.sec)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="ven:${townSub}:${i}" style="width:${Math.round(j.prog)}%"></div></div></div>`;}).join('');
          const cards=list.map((o,i)=>{const ok=hasReqs(o.req),ing=Object.entries(o.req).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' + ');return `<div class="hd-box ${ok?'ready':''}"><div><strong>${o.n}</strong><div style="font-size:.73rem;margin:3px 0">${ing}</div><div style="font-size:.73rem;color:#b45309;font-weight:800">+${o.coins} 🪙 • ${o.sec}sn</div></div><button class="hd-btn ${ok?'green':''}" onclick="HD3.startVenueOrder('${townSub}',${i})">✨ Hazırla</button></div>`;}).join('');
          vBody=`<div class="hd-card ${isB?'lav':'rose'}"><div class="hd-title"><span>${isB?'💐 Çiçek & Parfüm Butiği':'🧁 Tatlı & Çikolata Evi'}</span><span>Teslim: ${v.served} • İtibar: ${v.reputation}⭐</span></div><div class="hd-qrow">${qH}</div><div class="hd-grid2" style="margin-top:8px">${cards}</div></div>`;
        }
      }else if(townSub==='hotel'){
        if(!S.hotel.owned){
          vBody=`<div class="hd-card wood" style="text-align:center;padding:22px"><div style="font-size:2.5rem">🏨🛎️✨</div><h3 style="color:#92400e;margin:6px 0">Vadi Butik Oteli (3 Süit)</h3><p style="font-size:.84rem;margin-bottom:12px">Çiftlik ve kafe ürünlerinle 3 lüks süitte misafir ağırla — her çıkışta bol Altın, 💎 Elmas ve Tapu/Kalas kazan!</p><button class="hd-btn gold" onclick="HD3.buyVenue('hotel')">🔑 Satın Al (${S.hotel.cost} 🪙 • Lv.${S.hotel.lvl})</button></div>`;
        }else{
          const sts=S.hotel.suites.map((st,i)=>{
            if(!st)return `<div class="hd-box"><strong>🛏️ Süit Oda #${i+1}</strong><span style="font-size:.73rem;color:#785334">Boş — aşağıdan misafir kabul et!</span></div>`;
            if(st.prog>=100)return `<div class="hd-box ready"><strong>✨ ${st.n}</strong><button class="hd-btn green" onclick="HD3.checkOutHotel(${i})">🛎️ Çıkış Yap (+${st.coins}🪙 +${st.gems}💎)</button></div>`;
            return `<div class="hd-box"><strong>🏨 ${st.n}</strong><span style="font-size:.73rem" data-hd-txt="hotel:${i}">${fmtSec(((100-st.prog)/100)*st.sec)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="hotel:${i}" style="width:${Math.round(st.prog)}%"></div></div></div>`;
          }).join('');
          const pkgs=HOTEL_SUITES.map((pk,i)=>{const ok=hasReqs(pk.req),ing=Object.entries(pk.req).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' + ');return `<div class="hd-box ${ok?'ready':''}"><div><strong>${pk.n}</strong><div style="font-size:.73rem;margin:3px 0">${ing}</div><div style="font-size:.73rem;color:#b45309;font-weight:800">+${pk.coins} 🪙 +${pk.gems} 💎 +1 Malzeme • ${pk.sec}sn</div></div><button class="hd-btn ${ok?'gold':''}" onclick="HD3.checkInHotel(${i})">🛎️ Misafir Al</button></div>`;}).join('');
          vBody=`<div class="hd-card wood"><div class="hd-title"><span>🏨 Vadi Butik Oteli</span><span>Ağırlanan: ${S.hotel.served} • İtibar: ${S.hotel.reputation}⭐</span></div><div class="hd-grid3">${sts}</div><div class="hd-grid3" style="margin-top:8px">${pkgs}</div></div>`;
        }
      }else if(townSub==='cruise'){
        if(!S.cruise.owned){
          vBody=`<div class="hd-card pond" style="text-align:center;padding:22px"><div style="font-size:2.5rem">🚢🌊🏝️</div><h3 style="color:#0369a1;margin:6px 0">4 Aralık Lüks Cruise Gemisi</h3><p style="font-size:.84rem;margin-bottom:12px">Gemiye çiftlik ve atölye erzaklarını yükle, Ege, Akdeniz veya Kuzey Fiyortları seferine çıkar — dev Altın, 💎 Elmas ve bol Tapu/Kalas ile dönsün!</p><button class="hd-btn blue" onclick="HD3.buyVenue('cruise')">🔑 Gemiyi Satın Al (${S.cruise.cost} 🪙 • Lv.${S.cruise.lvl})</button></div>`;
        }else{
          const vg=S.cruise.voyage;
          const vBox=vg?(vg.prog>=100?`<div class="hd-box ready" style="margin-bottom:8px"><strong>⚓ ${vg.n} Limana Döndü!</strong><button class="hd-btn green" onclick="HD3.dockCruise()">💰 Ödülleri Topla (+${vg.coins}🪙 +${vg.gems}💎 +${vg.mat}📜 +${vg.mat}🪵)</button></div>`:`<div class="hd-box" style="margin-bottom:8px"><strong>🚢 Seferde: ${vg.n}</strong><span style="font-size:.75rem" data-hd-txt="cruise:0">${fmtSec(((100-vg.prog)/100)*vg.sec)}</span><div class="hd-pbar" style="width:100%"><div data-hd-bar="cruise:0" style="width:${Math.round(vg.prog)}%"></div></div></div>`):`<div class="hd-box" style="margin-bottom:8px"><strong>⚓ Cruise Gemisi Limanda Hazır</strong><span style="font-size:.74rem;color:#075985">Aşağıdan bir rota seçip sefere çıkar!</span></div>`;
          const rts=CRUISE_ROUTES.map((rt,i)=>{const ok=hasReqs(rt.req)&&!vg,ing=Object.entries(rt.req).map(([k,q])=>`${ITEMS[k].ic}${S.inv[k]||0}/${q}`).join(' + ');return `<div class="hd-box ${ok?'ready':''}"><div><strong>${rt.n}</strong><div style="font-size:.73rem;margin:3px 0">${ing}</div><div style="font-size:.73rem;color:#0369a1;font-weight:800">+${rt.coins} 🪙 +${rt.gems} 💎 +${rt.mat}📜 +${rt.mat}🪵 • ${rt.sec}sn</div></div><button class="hd-btn ${ok?'blue':''}" ${vg?'disabled':''} onclick="HD3.launchCruise(${i})">🚢 Sefere Çıkar</button></div>`;}).join('');
          vBody=`<div class="hd-card pond"><div class="hd-title"><span>🚢 4 Aralık Cruise Gemisi</span><span>Tamamlanan Sefer: ${S.cruise.served}</span></div>${vBox}<div class="hd-grid3">${rts}</div></div>`;
        }
      }else{
        if(!S.spa.owned){
          vBody=`<div class="hd-card lav" style="text-align:center;padding:22px"><div style="font-size:2.5rem">🛁💜🕯️</div><h3 style="color:#6b21a8;margin:6px 0">Lavanta Spa & Çay Bahçesi</h3><p style="font-size:.84rem;margin-bottom:12px">3 terapi odasında VIP misafirleri dinlendir — hem büyük altın hem 💎 Elmas kazan!</p><button class="hd-btn purple" onclick="HD3.buyVenue('spa')">🔑 Satın Al (${S.spa.cost} 🪙 • Lv.${S.spa.lvl})</button></div>`;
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
      let houseHTML='';
      if(!S.house.owned){
        houseHTML=`<div class="hd-card rose" style="text-align:center;padding:18px">
          <div style="font-size:2.5rem">🏡✨💛</div>
          <h3 style="color:#92400e;margin:6px 0">Büyük Hedef: Vadi Köşkü (Bizim Evimiz)</h3>
          <p style="font-size:.83rem;margin-bottom:10px">4 odalı (Salon, Mutfak, Yatak Odası, Yıldız Terası) Vadi Köşkü'nü satın al, görsel olarak diz ve her 2 dakikada Ev Huzuru Geliri topla!</p>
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
          <div class="hd-title"><span>🏡 Vadi Köşkü (Huzur: ${houseComfort()} ⭐)</span><span style="font-size:.73rem;color:#15803d">Siparişlere +%${Math.min(25,Math.round(houseComfort()/8))} bonus!</span></div>
          <div class="hd-house-act">
            <button id="hd-hinc-t" class="hd-btn gold" ${S.house.incomeCd>0?'disabled':''} onclick="HD3.collectHouseIncome()">${S.house.incomeCd>0?'⏳ Huzur Geliri ('+fmtSec(S.house.incomeCd)+')':`🎁 Huzur Geliri (+${80+houseComfort()*2}🪙 +${houseComfort()>=150?2:1}💎)`}</button>
            <button id="hd-hrm-t" class="hd-btn pink" ${S.house.roomCd>0?'disabled':''} onclick="HD3.doRoomAction('${houseRoom}')">${S.house.roomCd>0?'⏳ Oda Keyfi ('+fmtSec(S.house.roomCd)+')':rm.act.lbl}</button>
          </div>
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
      <div class="hd-card"><div class="hd-title"><span>📦 Depo Kapasitesi (Anlık, Sıfır Kasma!)</span></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="hd-btn" onclick="HD3.upgradeCap('silo')">🌾 Silo +15 (${S.siloCap}) → 1📜 + 1🪵</button><button class="hd-btn" onclick="HD3.upgradeCap('barn')">🏚️ Ambar +15 (${S.barnCap}) → 1📜 + 1🪵</button><button class="hd-btn gold" onclick="P3FIX.quickExpand('silo')">⚡ Silo +10 (25🪙)</button><button class="hd-btn gold" onclick="P3FIX.quickExpand('barn')">⚡ Ambar +10 (25🪙)</button></div></div>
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

    root.innerHTML=buildValleySVG()+hud+alertH+tipH+matBar+chestH+nightH+nav+body+goalsModal;
  }

  /* patch3.js'in gecikmeli override ihtimaline karşı koruma */
  setTimeout(()=>{window.HD3=newHD3;window.P3FIX=cleanP3Fix;},400);
})();

/* ============================================================================
   MANCINIK (KELİME PASLAŞMA) GENİŞ TÜRKÇE KELİME DAĞARCIĞI DOĞRULAYICISI
   ============================================================================ */
(function(){
  if(window.__DF_CATAPULT_DICT_V1__)return;
  window.__DF_CATAPULT_DICT_V1__=true;

  const normW=s=>String(s||'').trim().toLocaleLowerCase('tr-TR').replace(/[.,!?;:"'()\-]/g,'').replace(/\s+/g,' ');

  const CAT_DICT=[
    // 0: Makyaj & Kozmetik
    "rimel maskara allık ruj kapatıcı concealer fondöten pudra bronzer kontür aydınlatıcı highlighter eyeliner dipliner göz kalemi dudak kalemi lip gloss lip balm parlatıcı far göz farı palet baz primer sabitleyici sprey kaş kalemi kaş jeli kaş sabunu kirpik kıvırıcı takma kirpik sünger beauty blender fırça makyaj fırçası oje aseton tırnak cilası parfüm deodorant vücut spreyi nemlendirici krem güneş kremi serum tonik yüz yıkama jeli micellar su makyaj temizleyici peeling maske kil maskesi kağıt maske göz kremi dudak yağı tint bb krem cc krem bb cc",
    // 1: Türk Kahvaltısı Sofrası
    "menemen zeytin siyah zeytin yeşil zeytin simit bal kaymak tereyağı peynir beyaz peynir kaşar tulum lor çeçil örgü peynir dil peyniri yumurta haşlanmış yumurta sahanda yumurta omlet sucuklu yumurta sucuk salam sosis pastırma reçel çilek reçeli vişne reçeli incir reçeli pekmez tahin tahin pekmez helva nutella çikolata fındık ezmesi fıstık ezmesi domates salatalık biber yeşil biber maydanoz roka tere ekmek kızarmış ekmek bazlama pişi börek su böreği sigara böreği poğaça açma gözleme krep pankek kuymak mıhlama muhlama çay demli çay portakal suyu süt kahve acuka çemen kahvaltılık sos patates kızartması",
    // 2: İstanbul Semtleri & İlçeleri
    "bakırköy kadıköy moda beşiktaş ortaköy bebek arnavutköy etiler ulus levent şişli nişantaşı taksim beyoğlu karaköy galata cihangir eminönü fatih sultanahmet balat fener eyüp üsküdar kuzguncuk çengelköy beykoz kanlıca kavacık ataşehir ümraniye maltepe kartal pendik tuzla bostancı suadiye erenköy caddebostan fenerbahçe göztepe kozyatağı acıbadem sarıyer tarabya yeniköy istinye maslak kağıthane bahçelievler bağcılar güngören esenler bayrampaşa zeytinburnu avcılar beylikdüzü esenyurt büyükçekmece küçükçekmece florya yeşilköy yeşilyurt ataköy başakşehir sultangazi gaziosmanpaşa çekmeköy sancaktepe şile adalar büyükada heybeliada burgazada kınalıada silivri çatalca arnavutköy",
    // 3: Hayvanlar Alemi
    "kedi köpek kuş balık at eşek inek koyun keçi tavuk horoz ördek kaz hindi tavşan kaplumbağa aslan kaplan leopar çita panter fil zürafa zebra gergedan su aygırı timsah yılan kertenkele bukalemun kurbağa maymun goril şempanze orangutan ayı kutup ayısı panda koala kanguru kurt tilki çakal sırtlan geyik ceylan antilop deve lama alpaka kirpi sincap kunduz rakun porsuk kokarca gelincik fare sıçan hamster kobay yarasa baykuş kartal şahin atmaca akbaba karga kuzgun martı güvercin serçe papağan muhabbet kuşu kanarya flamingo leylek pelikan penguen devekuşu tavus kuşu ağaçkakan kırlangıç bülbül balina yunus köpekbalığı ahtapot kalamar denizatı denizanası yengeç ıstakoz karides midye istiridye denizyıldızı fok mors su samuru arı karınca kelebek uğur böceği örümcek akrep çekirge sinek sivrisinek peygamber devesi yusufçuk salyangoz solucan tırtıl",
    // 4: Tatlılar & Pastalar
    "baklava tiramisu sütlaç waffle künefe kadayıf tel kadayıf güllaç kazandibi tavukgöğsü muhallebi keşkül profiterol ekler supangle aşure revani şekerpare tulumba lokma kalburabastı irmik helvası un helvası kabak tatlısı ayva tatlısı incir uyutması trileçe cheesecake san sebastian brownie sufle ıslak kek havuçlu kek mozaik pasta yaş pasta çikolatalı pasta meyveli pasta magnolia magnolya puding panna cotta creme brulee makaron kruvasan donut churros pankek krep dondurma sorbe parfe aşure höşmerim peynir helvası cezerye lokum pişmaniye",
    // 5: Kıyafet & Aksesuar
    "kazak trençkot kolye çizme tişört gömlek pantolon kot jean etek elbise şort tayt eşofman hoodie sweatshirt hırka yelek ceket blazer mont kaban parka yağmurluk palto pijama gecelik bornoz iç çamaşırı çorap külotlu çorap ayakkabı spor ayakkabı sneaker bot topuklu stiletto babet sandalet terlik loafer şapka bere kasket fötr atkı şal fular eldiven kemer çanta sırt çantası omuz çantası cüzdan kartlık gözlük güneş gözlüğü saat kol saati yüzük küpe bileklik bilezik halhal broş toka taç kravat papyon mendil",
    // 6: Mutfak Eşyaları & Gereçleri
    "tava kepçe süzgeç çaydanlık tencere düdüklü tencere cezve tabak kase bardak su bardağı çay bardağı fincan kupa çatal kaşık bıçak tatlı kaşığı yemek kaşığı çay kaşığı kesme tahtası rende soyacak çırpıcı mikser blender rondo mutfak robotu tost makinesi kahve makinesi kettle su ısıtıcı fırın mikrodalga ocak davlumbaz buzdolabı bulaşık makinesi ekmek kızartma makinesi tepsi borcam kek kalıbı merdane oklava maşa spatula kevgir huni açacak tirbuşon sarımsak ezici limon sıkacağı tuzluk biberlik baharatlık kavanoz saklama kabı termos sürahi karaf peçetelik nihale eldiven önlük",
    // 7: Dünya Ülkeleri
    "türkiye japonya italya norveç brezilya almanya fransa ingiltere ispanya portekiz yunanistan hollanda belçika isviçre avusturya çekya polonya macaristan rusya ukrayna isveç finlandiya danimarka izlanda irlanda iskoçya romanya bulgaristan hırvatistan sırbistan bosna hersek arnavutluk karadağ azerbaycan gürcistan ermenistan kazakistan özbekistan türkmenistan kırgızistan çin güney kore kuzey kore hindistan tayland vietnam endonezya malezya singapur filipinler avustralya yeni zelanda amerika abd kanada meksika arjantin şili peru kolombiya küba mısır fas tunus cezayir güney afrika nijerya kenya suudi arabistan katar birleşik arap emirlikleri ürdün lübnan iran ırak pakistan",
    // 8: Meyve & Sebzeler
    "çilek avokado mandalina enginar elma armut muz portakal limon greyfurt karpuz kavun üzüm kiraz vişne şeftali kayısı erik nektarin incir nar ayva hurma kivi ananas mango papaya ejder meyvesi böğürtlen ahududu frambuaz yaban mersini dut karadut muşmula yeni dünya trabzon hurması hindistan cevizi domates salatalık biber patlıcan kabak patates soğan sarımsak havuç turp şalgam pancar ıspanak pırasa kereviz brokoli karnabahar lahana brüksel lahanası marul kıvırcık roka maydanoz dereotu nane fesleğen bezelye fasulye taze fasulye barbunya bamya mısır mantar kuşkonmaz semizotu pazı",
    // 9: Dizi & Film Kavramları
    "gerilim komedi bilimkurgu sahne dram aksiyon macera korku fantastik romantik animasyon belgesel polisiye gizem müzikal western biyografi tarih savaş suç yönetmen senarist senaryo oyuncu başrol figüran kamera kameraman kurgu montaj efekt görsel efekt dublaj altyazı fragman teaser afiş sezon bölüm final sezon finali pilot bölüm spoiler plot twist ters köşe flashback jenerik soundtrack müzik set stüdyo plato kostüm makyaj ışık ses mikrofon klaket oscar ödül gişe sinema perde patlamış mısır bilet koltuk",
    // 10: Ev Eşyaları & Mobilyalar
    "koltuk abajur kitaplık perde kanepe berjer puf sandalye tabure masa yemek masası orta sehpa zigon sehpa çalışma masası makyaj masası komodin şifonyer gardırop dolap vestiyer portmanto ayakkabılık tv ünitesi konsol vitrin yatak baza başlık ranza beşik halı kilim paspas yolluk ayna tablo saat duvar saati avize lambader aplik saksı vazo şömine klima vantilatör kalorifer petek süpürge robot süpürge ütü ütü masası çamaşır makinesi kurutma makinesi televizyon",
    // 11: Yaz Tatili & Plaj Eşyaları
    "şemsiye güneş kremi havlu gözlük güneş gözlüğü mayo bikini şort terlik parmak arası terlik sandalet şapka hasır şapka plaj çantası şezlong deniz yatağı simit kolluk palet şnorkel deniz gözlüğü bone top plaj topu raket plaj raketi frizbi kova kürek kitap dergi kulaklık hoparlör powerbank termos matara su şişesi soğutucu çanta buzluk pareo kaftan elbise tarak toka nemlendirici aloe vera sinek kovucu",
    // 12: Müzik Aletleri
    "keman piyano gitar bateri davul bağlama saz ud kanun ney kaval zurna darbuka def tef bendir erbane kemençe tambur cümbüş flüt yan flüt blok flüt klarnet saksafon trompet trombon korno tuba obua fagot viyola çello viyolonsel kontrbas arp org akordeon mızıka melodika ukulele banjo mandolin elektro gitar bas gitar klasik gitar akustik gitar ksilofon marimba zil üçgen marakas kastanyet bongo konga djembe",
    // 13: Meslekler
    "mimar hemşire avukat kaptan doktor hekim diş hekimi eczacı veteriner psikolog psikiyatrist fizyoterapist diyetisyen mühendis yazılım mühendisi bilgisayar mühendisi inşaat mühendisi makine mühendisi elektrik mühendisi öğretmen akademisyen profesör hakim savcı polis asker subay jandarma itfaiyeci pilot hostes kabin memuru makinist şoför taksici aşçı şef garson barista fırıncı pastacı kasap manav berber kuaför terzi marangoz demirci tesisatçı elektrikçi boyacı tamirci gazeteci muhabir yazar şair ressam heykeltıraş müzisyen şarkıcı oyuncu yönetmen fotoğrafçı tasarımcı grafiker muhasebeci bankacı ekonomist çiftçi bahçıvan balıkçı",
    // 14: Türkiye Şehirleri
    "van izmir eskişehir mardin adana adıyaman afyon afyonkarahisar ağrı aksaray amasya ankara antalya ardahan artvin aydın balıkesir bartın batman bayburt bilecik bingöl bitlis bolu burdur bursa çanakkale çankırı çorum denizli diyarbakır düzce edirne elazığ erzincan erzurum gaziantep giresun gümüşhane hakkari hatay ığdır ısparta istanbul kahramanmaraş karabük karaman kars kastamonu kayseri kırıkkale kırklareli kırşehir kilis kocaeli konya kütahya malatya manisa mersin muğla muş nevşehir niğde ordu osmaniye rize sakarya samsun siirt sinop sivas şanlıurfa şırnak tekirdağ tokat trabzon tunceli uşak yalova yozgat zonguldak",
    // 15: İçecekler (Sıcak & Soğuk)
    "çay limonata sahlep espresso kahve türk kahvesi filtre kahve latte americano cappuccino mocha macchiato flat white cortado sıcak çikolata beyaz sıcak çikolata yeşil çay ıhlamur adaçayı papatya çayı rezene kuşburnu nane limon kış çayı oralet su maden suyu soda meyveli soda gazoz kola fanta sprite ice tea soğuk çay soğuk kahve iced latte frappuccino milkshake smoothie meyve suyu portakal suyu elma suyu vişne suyu nar suyu şeftali suyu ayran kefir şalgam boza süt kakao muzlu süt çilekli süt enerji içeceği kokteyl mojito bira şarap rakı votka cin tekila viski"
  ].map(str=>{
    const set=new Set();
    str.split(' ').forEach(w=>{const n=normW(w);if(n.length>=2)set.add(n);});
    // Also add full multi-word phrases by splitting on common known phrases? Already split by space, let's also keep multi-word check!
    return {raw:str,words:set};
  });

  function isValidCatapultWord(catIdx, word){
    const w=normW(word);
    if(w.length<2)return false;
    const entry=CAT_DICT[catIdx%CAT_DICT.length];
    if(!entry)return true;
    // Exact match in raw string (for multi-word like "siyah zeytin" or "türk kahvesi")
    if((' '+entry.raw+' ').includes(' '+w+' '))return true;
    // Single word or stem match (handles Turkish suffixes like -lar/-ler/-ı/-i/-u/-ü)
    const parts=w.split(' ');
    for(const p of parts){
      if(p.length<2)continue;
      if(entry.words.has(p))return true;
      // Check stem (strip common plural/possessive suffix)
      for(const suf of ['lar','ler','ları','leri','sı','si','su','sü','ı','i','u','ü']){
        if(p.length>suf.length+2 && p.endsWith(suf)){
          const stem=p.slice(0,-suf.length);
          if(entry.words.has(stem))return true;
        }
      }
    }
    return false;
  }

  function patchCatapult(){
    if(!window.MP1||!window.MP1.catSend||window.MP1.catSend.__catDictPatched)return;
    const origCatSend=window.MP1.catSend;
    const wrapped=function(){
      const inp=document.getElementById('cat-inp');
      const w=inp?inp.value.trim():'';
      // Determine active category index from the rendered h3 title
      const h3=document.querySelector('#mp1-root .pk-box h3');
      let catIdx=-1;
      if(h3){
        const t=h3.textContent.trim();
        const titles=["💄 Makyaj","🍳 Türk Kahvaltısı","🏙️ İstanbul Semtleri","🐾 Hayvanlar","🍰 Tatlılar","👕 Kıyafet","🍽️ Mutfak Eşyaları","🌍 Dünya Ülkeleri","🍎 Meyve","🎬 Dizi","🛋️ Ev Eşyaları","🏖️ Yaz Tatili","🎸 Müzik Aletleri","🩺 Meslekler","🚗 Türkiye Şehirleri","☕ İçecekler"];
        catIdx=titles.findIndex(prefix=>t.includes(prefix));
      }
      if(catIdx>=0&&w.length>=2&&!isValidCatapultWord(catIdx,w)){
        try{if(typeof window.showPraise==='function')window.showPraise(`❌ "${w}" bu kategoride geçerli bir kelime değil!`);}catch(e){}
        if(inp){inp.style.borderColor='#ef4444';setTimeout(()=>{if(inp)inp.style.borderColor='';},700);}
        return;
      }
      return origCatSend.apply(this,arguments);
    };
    wrapped.__catDictPatched=true;
    window.MP1.catSend=wrapped;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',patchCatapult);
  else patchCatapult();
  setTimeout(patchCatapult,500);
})();

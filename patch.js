/* ===== FATİH & DOĞA • FİNAL STABİLİTE, BUG-FIX & DALLANAN FRP YAMASI (patch.js v8) ===== */
(function(){
  if(window.__DF_PATCH_V8__)return;
  window.__DF_PATCH_V8__=true;

  /* 1. PERFORMANS VE FRP ARAYÜZ CSS'İ */
  const css=`
    .topbar,.glass{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
    .topbar{background:rgba(13,11,26,.97)!important}
    .glass{background:rgba(24,20,44,.94)!important;box-shadow:0 8px 20px rgba(0,0,0,.3)!important}
    button,.gift-box,.farm-plot,.pop-cell,.whack-hole,.kb-key,.choice-card{touch-action:manipulation}
    button{transition:transform .08s ease!important}
    .gift-box{transition:transform .12s ease,border-color .15s ease!important;contain:layout style}
    .gift-box:hover{box-shadow:0 6px 16px rgba(255,122,162,.14)!important}
    #praise-toast{transition:transform .18s ease,opacity .18s ease!important;will-change:transform,opacity}
    .kb-key.absent{background:#232738!important;color:#6c748c!important}
    .kb-key.present{background:#c99a1e!important;color:#fff!important}
    .kb-key.correct{background:#2ea043!important;color:#fff!important}
    .frp-story{line-height:1.72!important;font-size:.98rem!important}
    .frp-fx{margin-top:10px;padding:10px 13px;border-radius:11px;background:rgba(165,123,255,.16);border-left:3px solid var(--purple);font-size:.89rem;color:#f1ebff}
    .frp-res-box{background:rgba(255,255,255,.055);border-left:4px solid var(--gold);border-radius:12px;padding:12px 14px;margin-bottom:12px;font-size:.92rem;line-height:1.6}
    .frp-res-ok{border-left-color:var(--green)!important;background:rgba(61,220,151,.1)!important}
    .frp-res-fail{border-left-color:var(--red)!important;background:rgba(255,92,119,.1)!important}
    .frp-inv{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
    .frp-item{background:rgba(246,196,83,.15);border:1px solid rgba(246,196,83,.4);color:var(--gold);padding:3px 9px;border-radius:999px;font-size:.76rem;font-weight:700}
    .frp-dc{font-size:.74rem;color:var(--muted);display:block;margin-top:4px}
    .choice-card.special{border-color:var(--gold)!important;background:linear-gradient(135deg,rgba(246,196,83,.18),rgba(165,123,255,.18))!important}
    .d20-mini{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:linear-gradient(135deg,#a57bff,#ff7aa2);color:#fff;font-weight:800;font-size:.82rem;margin-bottom:6px}
    .d20-mini.crit{background:linear-gradient(135deg,#3ddc97,#f6c453);color:#111}
    .d20-mini.fail{background:linear-gradient(135deg,#ff5c77,#7f1d1d)}
    .twist-tag{display:inline-block;margin-bottom:8px;padding:4px 11px;border-radius:999px;background:linear-gradient(135deg,#ff5c77,#f6c453);color:#111;font-weight:900;font-size:.76rem}
    .frp-path-log{margin-top:10px;font-size:.79rem;color:var(--muted);padding:9px 12px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}
  `;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  /* 2. GLOBAL HATA KORUMASI, METİN TEMİZLİĞİ VE GÜVENLİ EKRAN GEÇİŞİ */
  window.addEventListener('error',e=>{if(e&&e.message)console.warn('[Patch]',e.message);});
  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const reward=fn=>{try{if(typeof window.renderRngReward==='function')return window.renderRngReward(fn);}catch(e){}return `<div class="reward-banner"><h3>🎉 Harika Macera!</h3><button class="primary-btn" onclick="${fn}">🔄 Tekrar Oyna</button></div>`;};

  function cleanSiteTexts(){
    const lb=document.querySelector('#view-contract .letter-box');
    if(lb&&(lb.textContent.includes('Aramızda şehirler olsa da')||lb.textContent.includes("Van'dan"))){
      lb.innerHTML="<strong>Fatih'ten Doğa'sına:</strong><br><br>4 Aralık 1999'da bu dünyaya geldiğin günden beri evrenin en güzel tesadüflerinden birinin başrolüsün. Seninle saatlerce konuşmak, aynı dizilerde kaybolmak, felsefi açmazlarda birbirimizi köşeye sıkıştırmak ve gülüşünü duymak benim en sevdiğim rutinim. 27. yaşın için sana sadece bugün değil, telefonda ya da bilgisayarda ne zaman canın isterse açıp oynayabileceğin, içi oyunlarla, hikayelerle ve küçük notlarla dolu özel bir evren kurdum. İyi ki doğdun, iyi ki varsın!";
    }
    const pi=document.getElementById('puz-info');
    if(pi&&pi.textContent.includes('Van & İstanbul'))pi.textContent="Boş karenin yanındaki parçalara dokunarak Fatih & Doğa çizimimizi tamamla!";
    const cfBtn=document.querySelector('.gift-box[onclick*="coopfrp"]');
    if(cfBtn){
      const t=cfBtn.querySelector('.gift-tag'),p=cfBtn.querySelector('p');
      if(t)t.textContent="4 Dallanan Evren • 4'er Son • d20";
      if(p)p.textContent="Winden 2026 (Doğa, Fatih & Missy), Venedik (Doğa, Fatih, Moritz & Karl), Kuzey Ekspresi (Doğa, Fatih & Moritz) ve Ege Villası!";
    }
    const fBtn=document.querySelector('.gift-box[onclick*="\'frp\'"]');
    if(fBtn){
      const t=fBtn.querySelector('.gift-tag'),p=fBtn.querySelector('p');
      if(t)t.textContent="4 Farklı Tür • Doğa Başrolde • 4'er Son";
      if(p)p.textContent="Doğa & Moritz (Prag), Doğa, Moritz & Karl (Floransa — iki farklı karakter!), Doğa, Fatih & Missy (Aurora & Alpler 404)!";
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',cleanSiteTexts);else cleanSiteTexts();

  window.showView=function(id){
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
    const el=document.getElementById('view-'+id);if(el)el.classList.remove('hidden');
    const hb=document.getElementById('homeBtn');if(hb)hb.classList.toggle('hidden',id==='contract'||id==='hub');
    window.scrollTo(0,0);
  };
  window.acceptContract=function(){
    praise("27. yaşın kutlu olsun bebeğim! 💍💛");
    try{const mb=document.getElementById('musicBtn');if(mb&&!mb.classList.contains('active')&&typeof window.toggleMusic==='function')window.toggleMusic();}catch(e){}
    window.showView('hub');
  };

  /* 3. ODAK TEMİZLEME VE ÇİFTLİK TIKLAMA KORUMASI */
  let pointerBusy=false,pTimer=null;
  document.addEventListener('pointerdown',()=>{pointerBusy=true;clearTimeout(pTimer);pTimer=setTimeout(()=>pointerBusy=false,650);},{passive:true});
  document.addEventListener('pointerup',()=>{setTimeout(()=>pointerBusy=false,120);},{passive:true});
  document.addEventListener('pointercancel',()=>{pointerBusy=false;},{passive:true});
  document.addEventListener('click',e=>{const b=e.target&&e.target.closest?e.target.closest('button'):null;if(b)setTimeout(()=>{if(document.activeElement===b)b.blur();},0);},true);

  const origInitFarm=window.initFarm;
  if(typeof origInitFarm==='function'){
    window.initFarm=function(){
      const origSI=window.setInterval;
      window.setInterval=function(fn,ms){
        if(ms===1000)return origSI(()=>{if(!document.hidden&&!pointerBusy)try{fn();}catch(e){}},1000);
        return origSI(fn,ms);
      };
      try{return origInitFarm.apply(this,arguments);}finally{window.setInterval=origSI;}
    };
  }

  /* 4. STABİL WORDLE YAMASI (Donma, Çift Enter, Türkçe i/ı & Renk Önceliği) */
  const TR_W=(typeof TR_CLEAN!=='undefined'&&TR_CLEAN.length?TR_CLEAN:"KALEM KİTAP ÇİÇEK GÜNEŞ BULUT DENİZ BAHAR SEVGİ MUTLU ŞARKI HAYAL GÜZEL KAHVE SOKAK ŞEHİR ORMAN İNSAN SABAH AKŞAM ZAMAN DÜNYA MASAL ROMAN MÜZİK PASTA TATLI ŞEKER YUNUS MARTI ÇİLEK KİRAZ LİMON KAVUN BAHÇE KÖPRÜ VAPUR TATİL DALGA NEFES GÜLÜŞ GÜVEN HUZUR SABIR CESUR NAZİK SICAK PEMBE ALTIN GÜMÜŞ ELMAS YÜZÜK KOLYE".split(" ")).filter(w=>w.length===5);
  const EN_W=(typeof EN_WORDS!=='undefined'&&EN_WORDS.length?EN_WORDS:"APPLE SMILE HEART LIGHT DREAM NIGHT MUSIC WATER HAPPY SWEET HOUSE CLOUD BEACH OCEAN RIVER GREEN WHITE PEACH LEMON GRAPE MANGO SUGAR HONEY CANDY MAGIC QUEEN CROWN WORLD EARTH STARS SUNNY RAINY PEACE TRUST LAUGH DANCE PARTY BRAVE SMART FUNNY CLEAN CHILL".split(" ")).filter(w=>w.length===5);
  const KB_TR=["ERTYUIOPĞÜ","ASDFGHJKLŞİ","ZCVBNMÖÇ"],KB_EN=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"];
  let wLang="TR",wTarget="",wRow=0,wCol=0,wGrid=[],wOver=false,wBusy=false,wKeyRank={};

  function normKey(k,l){
    if(!k||k.length!==1)return "";
    if(l==="TR"){if(k==="i"||k==="İ")return "İ";if(k==="ı"||k==="I")return "I";const ch=({"ğ":"Ğ","ü":"Ü","ş":"Ş","ö":"Ö","ç":"Ç"})[k]||k.toUpperCase();return /^[ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ]$/.test(ch)?ch:"";}
    if(k==="i"||k==="İ"||k==="ı")return "I";const ch=k.toUpperCase();return /^[A-Z]$/.test(ch)?ch:"";
  }
  window.setWordleLang=function(l){wLang=(l==="EN")?"EN":"TR";const a=document.getElementById('wTabTR'),b=document.getElementById('wTabEN');if(a)a.classList.toggle('active',wLang==="TR");if(b)b.classList.toggle('active',wLang==="EN");window.initWordle();};
  window.initWordle=function(){
    const board=document.getElementById('wordle-board'),kb=document.getElementById('wordle-kb');if(!board||!kb)return;
    const pool=wLang==="TR"?TR_W:EN_W;let nxt=pool[Math.floor(Math.random()*pool.length)];if(nxt===wTarget&&pool.length>1)nxt=pool[(pool.indexOf(nxt)+1)%pool.length];
    wTarget=nxt;wRow=0;wCol=0;wOver=false;wBusy=false;wKeyRank={};wGrid=Array.from({length:6},()=>Array(5).fill(""));
    const stEl=document.getElementById('wordle-status'),rwEl=document.getElementById('wordle-reward');
    if(stEl)stEl.textContent=wLang==="TR"?"5 harfli Türkçe kelimeyi 6 denemede bul!":"Guess the 5-letter English word in 6 tries!";
    if(rwEl)rwEl.innerHTML="";
    const bf=document.createDocumentFragment();
    for(let r=0;r<6;r++){const row=document.createElement('div');row.className='w-row';for(let c=0;c<5;c++){const cell=document.createElement('div');cell.className='w-cell';cell.id=`wc-${r}-${c}`;row.appendChild(cell);}bf.appendChild(row);}
    board.innerHTML="";board.appendChild(bf);
    const kf=document.createDocumentFragment();
    (wLang==="TR"?KB_TR:KB_EN).forEach((line,idx)=>{
      const r=document.createElement('div');r.className='kb-row';
      if(idx===2){const b=document.createElement('button');b.type='button';b.className='kb-key wide';b.textContent='GİR';b.onclick=()=>window.wordleEnter();r.appendChild(b);}
      line.split('').forEach(ch=>{const b=document.createElement('button');b.type='button';b.className='kb-key';b.id=`key-${ch}`;b.textContent=ch;b.onclick=()=>window.wordleType(ch);r.appendChild(b);});
      if(idx===2){const b=document.createElement('button');b.type='button';b.className='kb-key wide';b.textContent='⌫';b.onclick=()=>window.wordleBack();r.appendChild(b);}
      kf.appendChild(r);
    });
    kb.innerHTML="";kb.appendChild(kf);
  };
  window.wordleType=function(ch){if(wOver||wBusy||wRow>=6||wCol>=5)return;const c=document.getElementById(`wc-${wRow}-${wCol}`);if(!c)return;wGrid[wRow][wCol]=ch;c.textContent=ch;wCol++;};
  window.wordleBack=function(){if(wOver||wBusy||wRow>=6||wCol<=0)return;wCol--;wGrid[wRow][wCol]="";const c=document.getElementById(`wc-${wRow}-${wCol}`);if(c)c.textContent="";};
  window.wordleEnter=function(){
    if(wOver||wBusy||wRow>=6)return;
    const stEl=document.getElementById('wordle-status'),rwEl=document.getElementById('wordle-reward');
    if(wCol<5){if(stEl)stEl.textContent=wLang==="TR"?"Önce 5 harf girmelisin!":"Enter all 5 letters first!";return;}
    wBusy=true;
    try{
      const g=wGrid[wRow].join(""),t=wTarget.split(""),res=Array(5).fill("absent"),rkMap={absent:1,present:2,correct:3};
      for(let i=0;i<5;i++)if(g[i]===t[i]){res[i]="correct";t[i]=null;}
      for(let i=0;i<5;i++)if(res[i]!=="correct"&&t.includes(g[i])){res[i]="present";t[t.indexOf(g[i])]=null;}
      for(let i=0;i<5;i++){
        const c=document.getElementById(`wc-${wRow}-${i}`);if(c){c.classList.remove('absent','present','correct');c.classList.add(res[i]);}
        const ch=g[i];if(rkMap[res[i]]>(wKeyRank[ch]||0)){wKeyRank[ch]=rkMap[res[i]];const k=document.getElementById(`key-${ch}`);if(k){k.classList.remove('absent','present','correct');k.classList.add(res[i]);}}
      }
      if(g===wTarget){wOver=true;if(stEl)stEl.textContent=`🎉 Harika Doğa! Kelime: ${wTarget}`;if(rwEl)rwEl.innerHTML=reward('initWordle()');praise("Aferin kızım! Tekte çözdün! 🟩💛");}
      else if(wRow===5){wOver=true;if(stEl)stEl.textContent=`Kelime: ${wTarget}`;if(rwEl)rwEl.innerHTML=reward('initWordle()');praise("Olsun bebeğim, ödülünü yine de kaptın 💛");}
      else{wRow++;wCol=0;}
    }finally{wBusy=false;}
  };
  document.addEventListener('keydown',function(e){
    const wv=document.getElementById('view-wordle');
    if(!wv||wv.classList.contains('hidden')||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();if(wOver)window.initWordle();else window.wordleEnter();}
    else if(e.key==='Backspace'){e.preventDefault();e.stopImmediatePropagation();window.wordleBack();}
    else if(e.key.length===1){const ch=normKey(e.key,wLang);if(ch){e.preventDefault();e.stopImmediatePropagation();window.wordleType(ch);}}
  },true);

  /* 5. ZAR VE DALLANMA YARDIMCISI */
  function rollD20(dc,invLen,charmOn,isSpec){
    const raw=Math.floor(Math.random()*20)+1;
    const bonus=2+Math.min(3,Math.floor(invLen/2))+(charmOn?4:0)+(isSpec?2:0);
    const total=raw===1?1:(raw===20?25:raw+bonus);
    return {raw,bonus,total,ok:raw===20||(raw!==1&&total>=dc),crit:raw===20,fumble:raw===1};
  }
  function hasFlag(o,fl){return !fl||(o.flags&&o.flags.includes(fl));}

  /* 6. ÇİFT FRP'Sİ (WINDEN 2026 KORUNDU • DOĞA HER HİKAYEDE • MORITZ & KARL FARKLI KARAKTERLER • SIFIR KADIN NPC) */
  const COOP_V8=[
    {id:"winden_v8",title:"⏳ Winden 2026: Missy ile Zaman Çatlağı",bot:"🐱 Missy (Zaman Kedisi)",tag:"Bilim Kurgu • 10 Bölüm • 4 Son • Doğa, Fatih & Missy",desc:"Saat 22:13'te zaman donuyor! Doğa, Fatih ve kedi Missy, 1986'dan Köken Köprüsü'ne uzanan bağlantılı, gizli yollu ve 4 farklı sonlu maceraya çıkıyor.",
     chaps:[
       {t:"1. Bölüm: 22:13'te Duran Saatler",s:"Yağmurlu bir 4 Aralık akşamı orman patikasında yürürken Doğa ve Fatih'in kol saatleri 22:13'te donuyor. İleride kediniz Missy, köklerin arasına gizlenmiş paslı bir demir kapıyı tırmalayıp size miyavlıyor.",
        d:[["Kapıdaki 'Sic Mundus' yazısını telefon ışığıyla incele","Sezgi",9,"Yazının altındaki pirinç mandalı fark ettin; kapının kilidi zayıfladı!","Yağmur yazıyı örtmüş ama mandalın sıcak olduğunu hissettin.","mandal"],["Missy'nin önüne çömelip neyi kokladığına bak","Empati",8,"Missy taşların arasından çalışan bir el feneri çıkardı!","Missy sitemle bakıp tekrar kapıya sürtündü; acele etmenizi istiyor.","missy_bag"],["Kapının kolunu doğrudan tutup sertçe çek","Cesaret",11,"Paslı menteşe gıcırdadı ve kapı aralandı!","Kapı kıpırdamadı ama içeriden derin bir uğultu geldiğini duydun."]],
        f:[["Yanındaki çakıyla paslı kilidi zorlayıp aç","Analiz",10,"Tık! Paslı kilit kırıldı ve demir kapı ardına kadar açıldı!","Çakının ucu kaydı ama menteşe gevşedi, omuz darbesiyle açıldı."],["Önce şemsiyeyi içeri uzatıp tuzak kontrolü yap","Tedbir",9,"Tuzak yok; üstelik içerideki hava akımının sizi içeri çektiğini anladın!","Rüzgar şemsiyeyi ters çevirdi ama yol güvenli."],["Doğa'nın elini tutup kapıya birlikte yüklen","Bağ",8,"İkiniz aynı anda itince ağır kapı sessizce açıldı; Missy içeri süzüldü!","Zor açılsa da dengenizi koruyup eşiği geçtiniz."]],
        b:["Missy karanlık tünelin zemininde parlayan bir nesneye atılıyor.","Kedi gözleriyle yolu tarıyor",9,"Missy ağzında 🔦 Eski El Feneri getirip Doğa'nın önüne bıraktı!","Missy su birikintisine basıp silkelendi ama en kuru patikayı buldu."],it:"🔦 Eski El Feneri"},
       {t:"2. Bölüm: Ters Esen Tünel",s:"Demir kapı arkanızdan kapanıyor. Tünel ikiye ayrılıyor: Sol koldan 80'ler radyo cızırtısı, sağ koldan düzenli bir saat tik-takı geliyor.",fx:[["mandal","Kapıdaki pirinç mandaldan aldığın sıcaklık, sol koldaki hava akımıyla birebir aynı."]],
        d:[["Sol koldaki radyo yayınına kulak kesil","Sezgi",9,"Radyoda spiker '4 Aralık 1986, Winden' diyor! Sol yol 1986'ya çıkıyor.","Cızırtı yoğun ama yayın kesinlikle 80'lerden."],["Sağ koldaki saat sesinin kaynağını kontrol et","Analiz",11,"Duvarda 33 yıllık döngü takvimi ve gizli şifre kazılı!","Saat sesi yankıymış, biraz zaman kaybettiniz.","dongu_kod"],["Tünel duvarına taşla dönüş işareti çiz","Tedbir",8,"Parlak bir yön oku çizdin; geri dönerken kaybolmayacaksınız!","Taş yumuşak çıktı ama yönü aklında tuttun."]],
        f:[["Missy'nin döndüğü sol tünele önden gir","Cesaret",9,"Fenerle yolu aydınlattın; tünelin ucunda gün ışığı belirdi!","Alçak kayaya hafif çarptın ama çıkışı buldun."],["Hava akımını ölçüp çıkışa en yakın yolu seç","Analiz",10,"Rüzgar yönüyle 2 dakikada çıkışa ulaştınız!","Biraz dolandınız ama doğru kola bağlandınız."],["Doğa'ya ceketini verip yavaş ve güvenli ilerle","Bağ",8,"Sıcacık ve sakin bir geçiş oldu; moraliniz zirvede!","Yağmur damlaları ıslattı ama keyfiniz yerinde."]],
        b:["Missy sol çıkışta durup geriye dönerek size miyavlıyor.","Çıkıştaki çalıları gözetliyor",8,"Missy etrafta kimse olmadığını onayladı; 1986 yolu tertemiz!","Missy bir sincaba daldı ama çıkışı çoktan bulmuştunuz."],it:null},
       {t:"3. Bölüm: 1986 Kasaba Meydanı",s:"Tünelden çıkınca şok oluyorsunuz: Yağmur dinmiş, sokaktaki tüm arabalar 1980 model ve telefon kulübesinde sarı rehber var! Kıyafetleriniz fazla modern duruyor.",
        d:[["İkinci el vitrinden 80'ler tarzı iki ceket ayarla","Karizma",9,"Satıcıyla anlaşıp tam 80'ler kot ceketleri aldınız! Kimse şüphelenmez.","Satıcı garip baktı ama iki sade hırka kaptınız.","kilik86"],["Telefon kulübesindeki rehberden saatçinin adresini bul","Analiz",10,"H.G. Tannhaus'un saatçi adresini tek seferde buldun!","Sayfalar yırtıkmış ama sokak adını söktün."],["Kafedeki garsonla sohbet edip bugünün tarihini doğrula","Karizma",8,"Garson: '4 Aralık 1986, tuhaf bir fırtına bekleniyor' dedi.","Garson meşguldü ama duvardaki takvimden doğruladın."]],
        f:[["Modern telefonları sessize alıp sakla, 80'ler havasına gir","Tedbir",8,"Tam zaman yolcusu profesyonelliği! Kimsenin dikkatini çekmiyorsunuz.","Ekran bir an parladı, geçen çocuk şaşırıp baktı ama geçti."],["Gazete bayisinden yerel gazeteyi al","Analiz",10,"Manşet: 'Santralde gizemli elektrik dalgalanması!' Kritik ipucu!","Son gazete yırtıktı ama başlığı okudun.","gazete86"],["Missy'yi kollarına alıp sıradan bir çift gibi meydanı geç","Bağ",9,"Missy mırıldanınca herkes gülümseyip yol verdi!","Missy inmek istedi ama meydanı sorunsuz geçtiniz."]],
        b:["Missy eski bir dükkanın vitrinindeki ses kayıt bandına patisini yaslıyor.","Vitrindeki ilana dikkat çekiyor",9,"Vitrinde 'Kayıp Saat Dişlisi Aranıyor' ilanı ve 📼 1986 Kaseti buldunuz!","Missy standla oynuyordu ama sayesinde ilanı gördünüz."],it:"📼 1986 Kaseti"},
       {t:"4. Bölüm: Saatçi Tannhaus'un Atölyesi",s:"Atölyenin zili çalıyor. Yaşlı saatçi gözlüğünün üstünden bakıyor; masada pirinç bir zaman makinesi prototipi duruyor ama bir dişlisi eksik.",fx:[["kilik86","80'ler ceketleriniz sayesinde saatçi sizi hiç yadırgamadan karşıladı."],["dongu_kod","Tünelde bulduğun 33 yıllık döngü şifresi, saatçinin tahtasındaki formülle birebir örtüşüyor!"]],
        d:[["Saatçiye felsefi bir zaman sorusu sorup güvenini kazan","Sezgi",10,"Saatçi heyecanlandı: 'Sonunda beni anlayan biri!' deyip arka odayı açtı.","Saatçi şaşırdı ama seni zeki bulup dinledi."],["📼 1986 Kaseti'ni masaya koyup dinlet","Analiz",9,"Kasette eski bir mühendisin sesinden santral deposunun kodu döküldü!","Teyp cızırdadı ama depo kelimesini net duydunuz."],["Eksik pirinç parçayı çizimle karşılaştır","Analiz",11,"Dişlinin tam ölçülerini ve seri numarasını çıkardın!","Çizim karmaşıktı ama boyutunu anladın."],["✨ ÖZEL YOL: Tüneldeki 33 yıllık döngü şifresini kara tahtaya yaz","Analiz",8,"Saatçinin gözleri büyüdü! Sana gizli zaman defterini emanet etti!","Tebeşir kırıldı ama saatçi sana tamamen güvendi.","saatci_sir","dongu_kod"]],
        f:[["Saatçiye cihazı tamamlayıp döngüyü kapatacağımızı anlat","Karizma",10,"Saatçi ikna oldu ve santralin eski kroki haritasını verdi!","Saatçi tereddüt etti ama iyi niyetini görüp haritayı paylaştı."],["Pencereden sokağı kolaçan et, takip ediliyor musunuz bak","Tedbir",9,"Karşı kaldırımda siyah paltolu bir gölgeyi fark ettin! Zamanında uyandın.","Sokak sakin görünüyor ama tedbir iyidir.","golge_fark"],["Atölyedeki çaydanlıktan üç fincan çay koyup ortamı yumuşat","Bağ",8,"Saatçi güldü: 'Zaman yolcuları da çay severmiş!'","Çay demliydi ama herkesin yüzü güldü."]],
        b:["Missy masaya zıplayıp eksik dişlinin boşluğunu kokluyor.","Pirinç makinenin gizli çekmecesini itiyor",10,"Çekmece açıldı! İçinden 🗺️ Santral Haritası çıktı!","Missy tornavida düşürdü ama eğilip alırken haritayı buldunuz!"],it:"🗺️ Santral Haritası"},
       {t:"5. Bölüm: Gece Yarısı Santral Sınırı",s:"Harita sizi santralin arka kapısına getiriyor. İki güvenlik görevlisi kulübede maç dinliyor; tel örgünün yanında eski bir bakım kapısı var.",
        d:[["Görevlilere adres soruyormuş gibi yapıp dikkat dağıt","Karizma",10,"Görevliler yol tarif ederken Fatih sessizce bakım kapısını açtı!","Görevliler hafif şüphelendi ama geçiştirdiniz."],["Bakım kapısının kilidini 🔦 El Feneri ile incele","Sezgi",9,"Kapı zaten aralık bırakılmış; tek ses çıkarmadan geçtiniz!","Fener camdan yansıdı, hemen çalılara sindiniz."],["Tel örgünün altındaki eski su kanalından sürünerek geç","Cesaret",11,"Çamurlanmadan sessizce içeri sızdınız!","Dizleriniz biraz çamur oldu ama kimse görmedi."]],
        f:[["Kameranın kör noktasını hesaplayıp geçiş zamanını ayarla","Analiz",10,"12 saniyelik dönüş aralığında profesyonelce içeri süzüldünüz!","Son saniyede gölgeye atlayıp kurtuldunuz."],["Kapı menteşesini yağlayıp gıcırdamadan aç","Tedbir",9,"Sıfır ses! Görevliler maçı dinlemeye devam ediyor.","Hafif gıcırtı oldu ama radyo sesi bastırdı."],["Doğa önden geçerken sırtını kolla ve Missy'yi koru","Bağ",8,"Mükemmel ekip koordinasyonuyla depoya ulaştınız!","Bir an tökezledin ama Doğa elinden tutup çekti."]],
        b:["Missy kulübe camına zıplayıp sevimli sevimli miyavlıyor!","Görevlileri kedi sevgisiyle oyalıyor",8,"Görevliler süt aramaya gidince bütün saha size kaldı!","Görevlilerden biri Missy'yi sevmek istedi, Missy hızla yanınıza döndü."],it:null},
       {t:"6. Bölüm: Siyah Madde Odası",s:"Depoda havada asılı siyah bir küre dönüyor. Sağdaki şifreli kasada ise aradığınız Pirinç Dişli parlıyor!",
        d:[["Kasanın tuş takımına 4 Aralık tarihini (0412) dene","Sezgi",9,"Bip! Şifre tuttu! Bu zaman çizgisinde bile 4 Aralık anahtar!","İlk deneme olmadı ama 1986'yı ekleyince kasa açıldı!"],["Siyah kürenin manyetik alanını test et","Analiz",11,"Kürenin her 5 saniyede duraksadığını çözdün; güvenli geçiş açıldı!","Manyetik çekim saatini titretti, hemen geri çekildin."],["Kasayı açarken alarm kablosu kontrol et","Tedbir",10,"İnce lazer hattını fark edip üstünden atladın!","Ufak uyarı ışığı yandı ama alarm çalmadan açtın."]],
        f:[["⚙️ Pirinç Dişli'yi alıp sağlamca çantaya sabitle","Tedbir",9,"Dişli güvende! Yanında küçük enerji tüpü de buldun.","Kasa sert kapandı, elini son anda kurtardın ama dişli sende!"],["Çıkış kapısındaki acil kilit kolunu hazır tut","Analiz",10,"Çıkış yolunu önceden açtın; kaçış saniyeler sürecek!","Kol paslıydı ama zorlayınca açıldı."],["Doğa'ya göz kırpıp çıkışı yönet","Bağ",8,"Sakinliğiniz odaya hakim oldu; panik sıfır!","Küre parlayınca heyecanlandınız ama hızla toplandınız."]],
        b:["Missy siyah küreye tıslayıp kasadan düşen anahtarı patisiyle itiyor.","Tehlikeyi önceden hissediyor",9,"Missy dışarıdaki ayak seslerini 10 saniye önceden haber verdi! ⚙️ Pirinç Dişli sizde!","Missy'nin tüyleri elektrikten kabardı ama dişliyi aldınız."],it:"⚙️ Pirinç Dişli"},
       {t:"7. Bölüm: Gölgedeki Adamla Yüzleşme",s:"Depodan çıkarken siyah paltolu bir yabancı yolunuzu kesiyor: 'O dişliyi saatçiye götürürseniz bu döngü kırılır ve 1986'daki her şey değişir. Bana verin!'",fx:[["golge_fark","Saatçinin penceresinden bu adamı önceden fark ettiğin için hiç hazırlıksız yakalanmadın!"]],
        d:[["Adamın gözlerine bakıp 'Sen gelecektensin, neyden korkuyorsun?' de","Karizma",10,"Adam duraksadı: 'Sevdiklerimi kaybetmekten...' Gardı düştü!","Adam sert durdu ama sözün onu sarstı.","golge_ikna"],["El fenerini doğrudan gözüne tutup kaçış aralığı yarat","Cesaret",10,"Adam yüzünü kapatırken koridordan hızla sıyrıldınız!","Adam gözünü kısıp geriledi, size yol açıldı."],["📼 1986 Kaseti'ni gösterip 'Gerçeği biliyoruz' diye blöf yap","Sezgi",11,"Adam şaşkınlıkla geri çekildi!","Blöfü tam yemedi ama tereddüt etmesi zaman kazandırdı."]],
        f:[["Doğa'yı arkana alıp adamla mesafe koyarak çıkışı aç","Cesaret",10,"Soğukkanlı duruşun adamı geri adım atmaya zorladı!","Kısa itişme oldu ama geçtiniz."],["Buhar vanasını açıp koridoru sisle doldur","Analiz",9,"Tıss! Koridor bembeyaz buharla doldu; sizi kaybetti!","Buhar az çıktı ama görüşünü bozmaya yetti."],["Adamı ikna et: 'Kimsenin zarar görmemesi için kökeni düzelteceğiz'","Bağ",11,"Adamın bakışı yumuşadı: 'Başarabilirseniz... yolunuz açık olsun.'","Adam kuşkulu ama saldırmaktan vazgeçti.","golge_dost"]],
        b:["Missy adamın paçasına patiyi yapıştırıp koridorun ucuna fırlıyor!","Dikkati tamamen dağıtıyor",9,"Adam sendelerken siz çoktan kapıdan çıktınız!","Missy tıslayınca adam kediye kıyamayıp geri çekildi."],it:null},
       {t:"8. Bölüm: 2053 Sıçraması",s:"Saatçinin atölyesinde ⚙️ Pirinç Dişli'yi takıyorsunuz. Makine altın ışıkla dönüyor — ama güç dalgalanması sizi yıkık 2053 Winden'ine savuruyor!",
        d:[["2053 sokaklarında sağlam güç kaynağı ara","Sezgi",10,"Güneş paneli bataryası buldun; cihazı şarj edebiliriz!","Bir direğin dibinde çalışan eski akü gördün."],["Cihazın kadranındaki tarih ayarını düzelt","Analiz",10,"33 yıllık sapmayı sıfırladın!","Kadran sıcak ama dönmeye devam ediyor."],["Yıkık kafede bulduğun şalı alıp ekibe moral ver","Bağ",8,"En karanlık gelecekte bile gülüşünüz ortamı ısıttı!","Hava serindi ama birlikte üşümüyorsunuz."]],
        f:[["Bataryayı pirinç cihaza kablolarla bağla","Analiz",11,"Kıvılcımlar saçıldı ve cihazın ibresi yeşile döndü! Güç %100!","İlk kabloda kıvılcım çıktı ama çalıştı!"],["Devriye dronundan korunmak için eski otobüse sığının","Tedbir",9,"Dron üstünüzden geçip gitti; sıfır hasar!","Spot ışığı yaklaştı, son anda eğildiniz."],["Cihazı Köken Dünyası koordinatına kilitle","Cesaret",10,"Altın ışık halkası havada açılmaya başladı!","Halka titredi ama geçiş için yeterince geniş."]],
        b:["Missy altın portalın en dengeli noktasını kokluyor.","Portaldan ilk atlayan kaşif oluyor",9,"Missy geçitten güvenle geçti ve diğer taraftan seslendi!","Missy patisini sokup çekerek yolu onayladı."],it:"🔋 Zaman Pili"},
       {t:"9. Bölüm: Altın Köprü",s:"Altın geçitten bembeyaz yıldız koridoruna, oradan Köken Dünyası'nın yağmurlu köprüsüne çıkıyorsunuz. Bir araba hızla viraja yaklaşıyor!",
        d:[["Tüm anıları zihninde toplayıp 2026'ya bağ kur","Bağ",9,"Bağınız pusula gibi parladı; doğru zamana kilitlendiniz!","Işık göz kamaştırıcı ama Fatih'in elini sıkı tutuyorsun."],["Arabanın geliş açısını ve hızını hesapla","Analiz",10,"Tam 40 saniye içinde viraja gireceğini net hesapladın!","Yağmur yoğun ama farları gördün."],["🔋 Zaman Pili'ni son kez kontrol et","Tedbir",9,"Pil tam dolu; görevi bitirince eve dönebileceksiniz!","Pil ısınıyor ama son sıçramaya yetecek."]],
        f:[["Köprü girişinde el feneriyle sürücüyü uyar","Cesaret",10,"Farlar yavaşlamaya başladı; sürücü sizi fark etti!","Sürücü kornaya basıp hız kesti."],["Kaygan su birikintisinin önüne uyarı işareti koy","Tedbir",9,"Sürücü tam zamanında şerit değiştirip kaymaktan kurtuldu!","Rüzgar işareti salladı ama sürücü yavaşladı."],["Doğa'ya dönüp 'Bu işi bitirip kahve içmeye gidiyoruz' de","Bağ",8,"İkinizin yüzünde kocaman bir gülümseme!","Yağmur altında gülüşerek son ana girdiniz."]],
        b:["Missy korkuluğa çıkıp ışıldayan gözleriyle arabanın dikkatini çekiyor!","Son dokunuşu yapıyor",10,"Sürücü kediyi ve sizi görüp tam zamanında frene bastı! Kaza önlendi!","Missy yağmuru sevmedi ama araba güvenle durdu!"],it:null},
       {t:"10. Bölüm: BÜYÜK FİNAL — 4 Aralık Sabahı",s:"Kaza önlendi! 33 yıllık düğüm altın tozları gibi dağılıyor. Cihaz sizi eve döndürmek için son kez parlıyor!",fx:[["saatci_sir","Saatçinin gizli defteri elinde — sadece eve dönmekle kalmayıp tüm zaman çizgilerini barıştırabilirsin!"]],
        d:[["Cihazı nazikçe kapatıp 4 Aralık 2026'ya dön","Bağ",8,"Altın ışık sizi sarmaladı ve sıcacık 4 Aralık sabahına uyandınız!","Hafif sarsıntılı ama sağ salim evinizdesiniz!"],["Hatıra olarak küçük pirinç saati cebine sakla","Sezgi",10,"Saat artık durmuyor, geleceğe doğru işliyor!","Saat kayboldu ama efsane anı hep sizinle."],["Missy'yi kucağına alıp 'Eve gidelim' diye fısılda","Empati",8,"Missy mırıldanarak ışığa atladı!","Missy biraz nazlandı ama güvenle eve döndü."],["✨ ÖZEL YOL: Saatçinin defteriyle tüm zaman çizgilerini barış içinde birleştir","Analiz",9,"Gölge adam bile geçmişinden kurtuldu; mükemmel bir yeni zaman doğdu!","Işık göz kamaştırdı ama üç dünya huzurla birleşti!","gizli","saatci_sir"]],
        f:[["Doğa'nın elini sıkıca tutup son kader zarını at","Bağ",8,"Kusursuz final! Winden'de güneş ilk kez yağmursuz doğuyor!","Islak ama sırılsıklam mutlu 2026'ya indiniz!"],["Zaman cihazını sonsuza dek mühürle","Cesaret",9,"Döngü kapandı; artık sadece ileriye giden bir zaman var!","Cihaz yıldız tozuna dönüştü; görev tamam!"],["İlk iş sıcak çay ve doğum günü pastası sözü ver","Karizma",8,"Sıcak çay, pasta ve Missy'nin mırıltısı!","Pastacıya yetişmek için hafif koştunuz!"]],
        b:["Missy 4 Aralık güneşinin altına uzanıyor!","Macerayı mühürlüyor",8,"🐱 Missy: 'Miyav! (Bir dahaki sefere yağmursuz yüzyıl seçin!)'","🐱 Missy kucağınıza kıvrılıp hemen uyudu!"],it:"👑 Zamanın Anahtarı"}
     ],
     e:{secret:{t:"🌌 GİZLİ GERÇEK SON: ÜÇ DÜNYANIN MİMARLARI",p:"Saatçinin gizli şifresini çözüp üç zaman çizgisini barışla birleştirdiniz! Hiç kimsenin kaybolmadığı yepyeni bir 4 Aralık sabahında Missy güneşin altında uyukluyor."},legend:{t:"🌟 EFSANE SON: ZAMANIN İKİ MİMARI & MISSY",p:"10 bölüm boyunca kusursuz uyumla 1986'dan 2053'e tüm engelleri aştınız ve döngüyü kırdınız. 4 Aralık sabahı yeni yaşınızı kahkahalarla kutluyorsunuz!"},master:{t:"🌀 GİZEM SONU: PARALEL EVREN GEZGİNLERİ",p:"Keskin zekânızla zamanın kurallarını tamamen çözdünüz. Artık Missy ile istediğiniz tarihe kahve içmeye gidebilen efsane ekipsiniz!"},cozy:{t:"💛 SICAK SON: EVE DÖNÜŞ",p:"Zorlu zarlara rağmen birbirinizi hiç bırakmadınız; tüm karmaşayı geride bırakıp sıcacık bir 4 Aralık akşamında yeni yaşın tadını çıkarıyorsunuz."}}},

    {id:"venice_v8",title:"🎭 Venedik Karnavalı: Maskeli Tablo",bot:"🕵️ Moritz (Analist) & 🎩 Karl (Saha Uzmanı)",tag:"Soygun & Twist • 5 Bölüm • 4 Son • Doğa, Fatih, Moritz & Karl",desc:"Venedik Karnavalı gecesi Palazzo Rossi'den 'Gece Yarısı İskelesi' tablosu çalınıyor! Doğa ve Fatih'e, iki farklı karakterli dostları Moritz (soğukkanlı stratejist) ve Karl (atılgan, hazırcevap saha uzmanı) eşlik ediyor.",
     chaps:[
       {t:"1. Bölüm: Kanallardaki Altın Maske",s:"Havai fişekler Venedik'i aydınlatırken Palazzo Rossi'de alarm çalıyor! Ünlü tablo çerçevesinden kesilmiş; duvarda mor mürekkepli bir hilal var. Doğa ve Fatih'in yanına iki yol arkadaşınız geliyor: Sakin bakışlı 🕵️ Moritz hemen çerçevenin açısını ölçüyor, deri ceketli ve esprili 🎩 Karl ise gülerek balkon kapısına yaslanıyor: 'Moritz teoriyi kurana kadar ben kaçağın gondolunu yakalarım, ne dersin Doğa?'",
        d:[["Kesilen çerçevenin kenarındaki taze boya izine eğil","Sezgi",9,"Boya kurumamış bile — orijinal tablo günler önce değiştirilmiş! Moritz hayranlıkla başını salladı.","Kesik fazla düzgün; aceleyle değil planlı yapılmış.","taze_boya"],["Karl'ın işaret ettiği balkonda altın maskeli figürü takip et","Sezgi",10,"Elinde rulo taşıyan altın maskeli genç bir adam San Marco yönüne süzüldü!","Perdenin hâlâ dalgalandığını yakaladın."],["Müze müdürü Signor Lorenzo'nun bakışlarını oku","Empati",9,"Lorenzo panik rolü yapıyor ama gözü boş çerçevede değil, kilitli sigorta dosyasında!","Lorenzo'nun soğukkanlılığı sana hiç doğal gelmedi.","lorenzo_suphe"]],
        f:[["Alarm panelinin neden 40 saniye geç çaldığını incele","Analiz",10,"Panele zaman geciktirici takılmış! İçeriden biri alarm şifresini vermiş.","Yan vidanın az önce söküldüğünü gördün.","alarm_kanit"],["İskelede hangi gondolun ayrıldığını kontrol et","Tedbir",9,"Siyah kadife perdeli tek bir gondol az önce Rialto yönüne kürek çekmiş!","Suda taze kürek dalgaları seçiliyor."],["Ekibi böl: 'Moritz kayıtları incelesin, Karl iskeleyi tutsun, biz Doğa'yla gondolu izleyelim'","Karizma",8,"Moritz 'Mantıklı', Karl 'Bayıldım!' diyerek aynı anda harekete geçti!","Dörtlü kusursuz koordine oldu."]],
        b:["🕵️ Moritz soğukkanlı bir sanat eleştirmeni gibi Lorenzo'yu lafa tutarken, 🎩 Karl el çabukluğuyla masadaki sigorta klasörüne sızıyor!","İki farklı karakterin kusursuz hamlesi",9,"Moritz: 'Sigorta geçen hafta 3 katına çıkarılmış.' Karl ise elindeki 🎭 Altın Davetiye'yi sallıyor: 'Ve arkasında Rialto'daki gizli atölyenin adresi var!'","Karl az kalsın şamdanı deviriyordu ama Moritz soğukkanlıca yakaladı; adres artık sizde!"],it:"🎭 Altın Davetiye"},
       {t:"2. Bölüm: Rialto Altında Gizli Atölye",s:"Rialto Altı'ndaki eski cam fırınlarına gondolla yanaşıyorsunuz. Gizli odaya süzülünce şok: Duvarlarda 5 tane birbirinin tıpatıp aynısı 'Gece Yarısı İskelesi' tablosu asılı!",fx:[["taze_boya","Doğa'nın müzede yakaladığı taze boya detayı doğrulandı: Burası doğrudan kopya atölyesi!"]],
        d:[["5 tablonun fırça darbelerini karşılaştırıp gerçek olanı bul","Analiz",11,"Soldan dördüncü tabloda gerçek 1890 altın tozu parlıyor; diğer dördü sahte!","Dördüncü tablonun çerçevesi çok daha eski.","gercek_tani"],["Yaşlı ressamla maskenin ardından alıcı gibi konuş","Karizma",10,"Ressam seni alıcı sandı: 'Signor Lorenzo benden 4 kopya istedi, orijinali yarın yatla kaçıracak!'","Ressam 'Lorenzo' adını ağzından kaçırdı.","ressam_itiraf"],["Boyalar arasında mor hilal mürekkebini ara","Sezgi",9,"Mor mürekkep burada yok! Duvara hilali çizen kişi Lorenzo'nun ekibinden değil.","İkinci bir gizli oyuncu devrede."]],
        f:[["Sahtecilik faturasının gizlice fotoğrafını çek","Tedbir",10,"Lorenzo'nun imzaladığı sahtecilik faturası artık elinizde!","Fotoğraf hafif bulanık ama mühür net.","sahte_fatura"],["Arka çıkıştaki tekne kilidini kontrol edip kaçış rotası aç","Analiz",9,"Arka kapı sakin ara kanala açılıyor, anahtarı da üstünde!","Kapı gıcırdıyor ama acil durumda açılır."],["✨ ÖZEL YOL: Alarm geciktirici kanıtıyla odadaki panoyu eşleştir","Analiz",8,"Birebir aynı düzenek! Lorenzo hem müzeyi hem atölyeyi tek elden yönetiyor — kesin mahkeme delili!","Panoyu kısa devre yapmadan belgeledin!","tam_delil","alarm_kanit"]],
        b:["🕵️ Moritz rafların arasından altın maskeli gencin 1890 mühürlü kutuyu aldığını çözüyor; 🎩 Karl ise hiç düşünmeden yan kapıdan fırlayıp peşine düşüyor!","Biri izi analiz ediyor, diğeri yolu kesiyor",10,"Moritz: 'Tabloyu değil, eski bir ahşap kutuyu aldı!' Karl telsizden gülüyor: 'San Marco Çan Kulesi'ne kıstırdım, gelin!'","Karl gondol ipini kaçırdı ama Moritz yedek iple yetişti; kuleye çıkıyorsunuz!"],it:"📸 Sahtecilik Kanıtı"},
       {t:"3. Bölüm: Çan Kulesinde Yüzleşme (BÜYÜK PLOT TWIST!)",tw:true,s:"Çan kulesinin terasında altın maskeli genç maskesini çıkarıyor — karşınızda genç restoratör Marco duruyor! Gerçeği haykırıyor: 'Tabloyu ben çalmadım! Signor Lorenzo geçen ay orijinali satıp müzeye sahtesini astı. Benim aldığım şey büyükbabamın 1890 vasiyetiydi; bu saray halka açık sanat okulu olmalıydı!'",fx:[["lorenzo_suphe","Doğa'nın ilk bölümde Lorenzo'nun sigorta dosyasına kayan bakışlarını yakalaması her şeyi kanıtladı!"]],
        d:[["Marco'nun 1890 vasiyetini inceleyip gerçeği doğrula","Empati",9,"Tamamen doğru! Lorenzo vasiyeti yakmak üzereymiş; Marco son anda kurtarmış!","Belge sahtecilik faturanızla birebir örtüşüyor."],["Marco'ya 📸 Sahtecilik Kanıtı'nı gösterip 'Aynı taraftayız' de","Karizma",9,"Marco rahatladı: 'Lorenzo 4 numaralı rıhtımdaki yatta orijinal tabloyu kasaya kilitliyor!'","Marco fotoğrafı görünce tamamen güvendi.","marco_dost"],["Vasiyetin kenarındaki gizli su izi şifresini çöz","Analiz",10,"Lorenzo'nun yattaki gizli karaborsa defterinin kasa şifresini bile çözdün!","Rıhtımın numarasını net okudun.","kasa_sifre"]],
        f:[["'Önce rıhtıma inip orijinali takas edelim, sonra polisi çağıralım' planını kur","Analiz",10,"Moritz planı kusursuz buldu, Karl ise 'İşte aksiyon buna denir!' diye sırıttı.","Marco mantıklı planı hemen kabul etti."],["Aşağıdan gelen ayak seslerini kontrol et","Tedbir",9,"Lorenzo'nun korumaları merdivenden çıkıyor; çatı halatından inmeliyiz!","Fener ışıkları yaklaştı; vakit daraldı."],["Çan kulesinden komşu çatıya uzanan karnaval halatını test et","Cesaret",10,"Halat sapasağlam! Venedik çatılarından film gibi geçiş başlıyor!","Halat sallanıyor ama hepinizi taşır."]],
        b:["🎩 Karl halattan ilk kayıp gülerek karşı balkonu güvene alırken, 🕵️ Moritz soğukkanlıca merdiven kapısını kilitleyip korumaları 5 dakika oyalıyor.","Farklı tarzlarla tam uyum",9,"Karl aşağıdan el sallıyor: 'Hadi Doğa, manzara buradan şahane!' Moritz ise 'Vakit kaybetmeyelim, yat kalkmak üzere' diyor.","Karl inerken saksı devirdi ama havai fişek sesinden kimse duymadı."],it:"📜 1890 Vasiyeti"},
       {t:"4. Bölüm: 4 Numaralı Rıhtımda Gece Yarısı Takası",s:"Sisli rıhtıma varıyorsunuz. Signor Lorenzo, lüks yatının güvertesinde gerçek 'Gece Yarısı İskelesi' tablosunu kasaya yerleştiriyor! Sadece 3 dakikanız var.",fx:[["marco_dost","Marco rıhtım şifresini bildiği için tek ses çıkarmadan yatın yanına kadar yaklaştınız!"]],
        d:[["Karnaval geçidi kalabalığını rıhtıma yönlendirip korumaları dağıt","Karizma",10,"Maskeli kalabalık rıhtıma akınca korumalar tamamen dağıldı!","Yarattıkları gürültü Fatih'e yetti."],["Lorenzo'yu sahte röportaj bahanesiyle güvertenin önüne çek","Karizma",11,"Lorenzo kameralardan korkup öne koşunca arka güverte tamamen boşaldı!","Lorenzo seni tersledi ama tam 15 saniye oyalandı!"],["✨ ÖZEL YOL: Vasiyetteki şifreyle yatın gizli karaborsa defterini de ele geçir","Sezgi",9,"Lorenzo'nun tüm karaborsa alıcı ağı da elinde! Yüzyılın skandalı çözüldü!","Defteri son saniyede kaptın!","gizli","kasa_sifre"]],
        f:[["Arka iskeleden yata atlayıp gerçek tabloyu sahte kopyayla değiştir","Cesaret",10,"Tarihi takas! Lorenzo sahteyi korurken gerçek tablo artık elinde!","Ayak sesin duyuluyordu, halatın arkasına eğilip kurtuldun."],["Yatın motor anahtarını çaktırmadan çıkarıp cebine at","Analiz",10,"Yat artık hiçbir yere gidemez! Lorenzo rıhtımda mahsur kaldı.","Kontak sıkıştı ama motoru durdurdun."],["Moritz ve Karl'a işaret verip polis teknelerini rıhtıma çağır","Bağ",8,"Mavi polis ışıkları kanalda belirdi!","Sis yüzünden geç gördüler ama seslenince anladılar."]],
        b:["🕵️ Moritz polis şefine tüm belgeleri düzenli biçimde sunarken, 🎩 Karl güverteye atlayıp şapkasını Lorenzo'ya doğru eğiyor!","Büyük ifşa sahnesi",10,"Karl gülerek: 'İyi akşamlar Signor Lorenzo! Koruduğunuz tablo kendi yaptırdığınız sahte kopya!' Moritz ise sakinçe: 'Gerçeği artık güvende.'","Polisler yatı anında çevreledi; Lorenzo tek kelime edemedi!"],it:"🖼️ Gerçek Tablo"},
       {t:"5. Bölüm: BÜYÜK FİNAL — San Marco Şafağı",s:"Lorenzo gözaltına alındı! Gerçek tablo ve 1890 vasiyeti kurtarıldı; Palazzo Rossi artık Marco'nun yönetiminde özgür bir sanat okuluna dönüşüyor. Venedik üzerinde pembe bir şafak söküyor.",
        d:[["San Marco Meydanı'nda sıcak kahve ve kruvasanla zaferi kutla","Bağ",8,"Güneş kanallara vururken en hak edilmiş Venedik sabahı!","Martılar eşliğinde harika kahvaltı yaptınız."],["Marco'nun hediye ettiği altın maskeyi hatıra al","Empati",8,"Marco: 'Bu okulun ilk onur konukları sizsiniz!'","Maskenin içine dördünüzün adını yazdı."],["Moritz'in sakinliğine, Karl'ın çılgınlığına gülerek 'Sıradaki şehir hangisi?' de","Karizma",8,"Moritz 'Prag' dedi, Karl 'Hayır Floransa!' diye itiraz etti; kahkahalar meydana yayıldı!","Dörtlü sohbetiniz sabahı ısıttı."]],
        f:[["Doğa'nın elini tutup sessiz bir gondolda gün doğumunu izle","Bağ",8,"Karnavalın gürültüsü bitmiş, tüm Venedik sadece ikinize kalmış gibi! 💛","Sabah serinliği gülüşlerinizle dağılıyor."],["Dosyayı 'Kusursuz Takas' olarak kayda geçir","Analiz",9,"Venedik gazeteleri ertesi gün dört maskeli kahramanı manşete taşıdı!","Efsaneniz tüm İtalya'ya yayıldı."],["Sanat okulunun açılış kurdelesini birlikte kes","Karizma",8,"İlk sergide baş köşede gerçek tablo parlıyor!","Harika bir 4 Aralık hatırası oldu."]],
        b:["🕵️ Moritz kahvesinden sakin bir yudum alırken 🎩 Karl kruvasanını güvercinlerle paylaşıyor.","Gecenin son sözü",9,"Moritz: 'Kusursuz bir ekip çalışmasıydı Doğa ve Fatih.' Karl: 'Bir dahakine ben yine halattan ilk atlarım!'","Dördünüz gülerek Venedik güneşini selamladınız."],it:"👑 Venedik Nişanı"}
     ],
     e:{secret:{t:"💎 GİZLİ GERÇEK SON: KARABORSA ÇÖKERTİCİLER",p:"Sadece Lorenzo'yu değil, gizli kasa defteriyle Avrupa'nın en büyük sahte sanat ağını tek gecede çökerttiniz! Doğa, Fatih, Moritz ve Karl'ın adı tarihe geçti."},legend:{t:"🎭 EFSANE SON: VENEDİK'İN DÖRT KAHRAMANI",p:"Tek bir çizik almadan yüzyılın sahteciliğini bozdunuz! Gerçek tablo yerine döndü, Palazzo Rossi sanat okuluna dönüştü."},master:{t:"🔍 GİZEM SONU: KUSURSUZ TAKAS",p:"Topladığınız her teknik delil Lorenzo'yu köşeye sıkıştırdı; Venedik polisi size şeref madalyası takdim etti!"},cozy:{t:"🌅 ROMANTİK SON: ŞAFAKTA GONDOL",p:"Tüm o kovalamaca ve ters köşelerin ardından sessiz kanallarda gün doğumunu izleyip 27. yaşı kutluyorsunuz."}}},

    {id:"express_v8",title:"🚂 Kuzey Ekspresi: Kırmızı Kutu Vakası",bot:"🕵️ Moritz (Keskin Dedektif)",tag:"Polisiye & Twist • 5 Bölüm • 4 Son • Doğa, Fatih & Moritz",desc:"Alpler'i aşan lüks Kuzey Ekspresi çığ yüzünden duruyor. Milyarder Viktor Brandt'ın Kırmızı Kutu'su kayboluyor! Doğa, Fatih ve 🕵️ Moritz, vagondaki herkesin yalan söylediğini çözüyor.",
     chaps:[
       {t:"1. Bölüm: Çığ Altında 6 Saniyelik Karanlık",s:"Dışarıda tipi koparken yemekli vagonda elektrik 6 saniyeliğine kesiliyor. Işıklar gelince sanayici Viktor Brandt bağırıyor: 'Kırmızı Kutu çalındı! İçinde elmaslarım vardı!' Doğa ve Fatih'in yan masasında oturan 🕵️ Moritz gözlüğünü indirip fısıldıyor: 'Doğa, dikkat ettin mi? Elektrik gitmeden yarım saniye önce biri kapı sürgüsünü çekti.'",
        d:[["Brandt'ın paniği gerçek mi yoksa rol mü incele","Empati",10,"Brandt elmasları gitmiş gibi üzgün değil — kutunun içindeki bir belgenin OKUNMASINDAN korkuyor!","Brandt 'kutuyu kimse açmasın' diye garip bir telaş içinde.","brandt_rol"],["Yolcular arasında elinde şalter yağı olan var mı bak","Sezgi",9,"Köşede sakin oturan kemancı Henri'nin parmağında siyah yağ izi var — ama yüzü korkmuş değil, kararlı!","Kemancı Henri yerinden kıpırdamadan Brandt'ı izliyor.","henri_fark"],["Moritz'in işaret ettiği kapı sürgüsündeki taze çiziğe bak","Analiz",9,"Sürgü içeriden kilitlenmiş! Hırsız yemekli vagondan hiç çıkmamış!","Kilidin yeni zorlandığı belli."]],
        f:[["Kondüktörden şalter kutusunun yerini öğrenip incele","Analiz",9,"Şalter 2. vagon koridorunda; önceden zamanlayıcı kurulmuş!","Şalter kutusu kilitsizmiş.","salter_kanit"],["Brandt'ın kompartıman kapısını kontrol et","Tedbir",10,"Kapı hiç zorlanmamış! Yedek anahtar kullanılmış ve eşikte kırmızı iplik var.","Eşikte kırmızı bir palto astarı ipliği buldun.","kirmizi_ip"],["Doğa ve Moritz'le vagonu kontrol altına alıp ifadeleri başlat","Karizma",8,"Sakin otoritenizle tüm yolcular masalarına oturdu.","Brandt söylendi ama çığ yüzünden gidecek yer yok."]],
        b:["🕵️ Moritz şalter kutusunun içinden ince bir bakır tel çıkarıyor.","Zamanlama mekanizmasını çözüyor",9,"Moritz: 'Bu tel şalteri 6 saniye sonra kendiliğinden açacak şekilde bükülmüş! Biri bunu kurup masasına dönmüş!'","Moritz teli alırken hafif elektrik çarptı ama gülerek kanıtı poşetledi!"],it:"🔧 Zamanlayıcı Tel"},
       {t:"2. Bölüm: Dört Şüpheli, Dört Çelişki",s:"Yemekli vagonda 4 şüpheli var: Brandt'ın genç sekreteri Lukas, sakin kemancı Henri, eski avukat Dr. Weber ve yaşlı antikacı Bay Otto. Her biri diğerini suçluyor.",fx:[["henri_fark","Kemancı Henri'nin parmağındaki izi fark ettiğin için onun sıradan bir müzisyen olmadığını biliyorsun!"]],
        d:[["Kemancı Henri'nin yanına oturup 'Neden sadece sen sakinsin?' diye sor","Empati",10,"Henri fısıldadı: 'O kutuda elmas yok! Brandt'ın sahte imza belgeleri var; ben gizli mali müfettişim!'","Henri temkinli ama 'Brandt'a sakın inanmayın' dedi.","henri_muttefik"],["Sekreter Lukas'ın masadaki not defterine kaçamak göz at","Sezgi",9,"Defterde '02:00 - Bagaj Vagonu - 14 Numaralı Kasa' yazıyor!","Lukas defteri hızla kapattı ama 'Bagaj' kelimesini gördün."],["Avukat Dr. Weber'in paltosundaki sökük kırmızı astarı kontrol et","Analiz",10,"Eşikte bulduğun kırmızı iplikle birebir aynı! Weber Brandt'ın odasına girmiş!","Weber paltosunu topladı ama yırtığı yakaladın.","weber_yakala"]],
        f:[["Brandt'a 'Elmasların sigorta sertifikasını görebilir miyiz?' diye sor","Karizma",10,"Brandt kekeledi! Elmas diye bir şeyin sigorta kaydı bile yok!","Brandt sinirlenip konuyu değiştirdi — tam suçlu telaşı."],["Bagaj vagonuna giden koridorun kapısını kontrol et","Tedbir",9,"Koridor buz gibi ve zeminde taze erimiş kar ayak izleri var!","Kapı yarı aralık, içeriden metal sesi geliyor."],["✨ ÖZEL YOL: Kırmızı ipliği doğrudan Weber'in önüne koyup itiraf al","Karizma",9,"Weber terleyerek itiraf etti: 'Borç senedimi arıyordum, kutuyu almadım ama Brandt'ın kasayı kendi boşalttığını gördüm!'","Weber kekeleyip Brandt'ın odasında gördüklerini anlattı!","weber_tanik","kirmizi_ip"]],
        b:["🕵️ Moritz, Dr. Weber'in fincanının altına bıraktığı anahtarı şahin gibi görüyor.","Anahtarı çaktırmadan inceliyor",10,"Moritz: 'Bu bagaj vagonundaki 14 numaralı kasanın anahtarı! Ve Henri gerçekten resmi müfettiş!'","Moritz antikacının bastonuna takılıyordu ama anahtarı kaptı."],it:"🔑 Bagaj Anahtarı"},
       {t:"3. Bölüm: Buzlu Bagaj Vagonu",s:"Soğuk bagaj vagonuna giriyorsunuz. 14 numaralı kasanın önünde kırmızı kadife kutu duruyor — ama kutu AÇIK ve İÇİ BOŞ!",
        d:[["Boş kutunun çift tabanlı olup olmadığını parmaklarınla yokla","Sezgi",10,"Tık! Gizli alt bölme açıldı — içinde şifreli bir USB bellek ve mektup var!","Kutunun dibi normalden kalın; gizli bölme olduğu kesin.","gizli_usb"],["Bavulların arkasından gelen hafif nefes sesini dinle","Sezgi",9,"Sandıkların arkasında sekreter Lukas saklanıyor!","Bir ayakkabı ucu bavulların arkasından parladı."],["Kutunun kapağındaki kilit izini fenerle incele","Analiz",9,"Kutu zorlanmadan Brandt'ın kendi şifresiyle açılmış!","Menteşe tertemiz."]],
        f:[["Sandıkların arkasındaki sekreter Lukas'ı sakinçe dışarı çağır","Karizma",9,"Lukas korkuyla çıktı: 'Kutuyu sakladım çünkü Brandt bu gece beni hırsızlıkla suçlayıp sahte sigorta tazminatı alacaktı!'","Lukas önce kaçmaya yeltendi ama kapıyı tutunca durdu."],["Vagon kapısını içeriden sürgüle ki kimse sizi basmasın","Tedbir",8,"Artık konuşmak ve kanıtı incelemek için güvendesiniz.","Sürgü soğuktan sertleşmiş ama kapandı."],["Moritz'e dönüp 'Büyük oyunu çözdük!' de","Bağ",8,"Moritz gülümsedi: 'Hem de ne ters köşe!'","Üçünüzün gözleri parlıyor; parçalar birleşti."]],
        b:["🕵️ Moritz gizli bölmeden çıkan USB ve belgeyi inceliyor.","Tüm parçaları birleştiriyor",10,"Moritz: 'Büyük sürpriz! Brandt kendi soygununu tezgahlamış! Şimdi yemekli vagonda tarihi bir yüzleşme yapalım!'","Moritz gülerek: 'Bu kadar zeki iki ortakla çalışmak haksız rekabet!'"],it:"💾 Gizli Belge"},
       {t:"4. Bölüm: BÜYÜK PLOT TWIST — Kendi Kendini Soyan Milyarder!",tw:true,s:"Yemekli vagona dönüyorsunuz! Brandt hâlâ Lukas'ı suçluyor. Ama kemancı Henri resmi müfettiş rozetini çıkarıyor, Moritz ise masaya 🔧 Zamanlayıcı Tel ve 💾 Gizli Belge'yi koyuyor! Meğer Brandt iflas etmek üzereymiş; sigortadan milyonlar koparmak için şalteri kendi kurmuş, kutuya cam taş koymuş ve suçu masum sekreteri Lukas'a atacakmış!",fx:[["weber_tanik","Dr. Weber de ayağa kalkıp 'Doğru, Brandt'ı kasayı boşaltırken gördüm!' diye tanıklık etti!"]],
        d:[["Brandt'ın ceket cebindeki 'kayıp' taşları masaya çıkarmasını iste","Karizma",10,"Henri arama yetkisini gösterince Brandt'ın cebinden ucuz cam taşlar döküldü! Vagon şokta!","Brandt kıpkırmızı olup geri adım attı."],["Lukas'ın nasıl tuzağa düşürülmek istendiğini tüm yolculara tek tek anlat","Analiz",10,"Tüm vagon alkışladı! Lukas rahatlayıp size sarıldı.","Belgeler her şeyi şüphesiz ispatladı."],["✨ ÖZEL YOL: Gizli USB'deki ikinci katmanı açıp Brandt'ın gizli hesabını da ifşa et","Analiz",10,"Henri şaşkına döndü: 'Bakanlığın 2 yıldır aradığı gizli hesap bu!' Brandt tamamen bitti!","Şifreyi son saniyede kırdın; tam darbe!","gizli","gizli_usb"]],
        f:[["Brandt'ın vagon kapısından karlı dışarıya kaçmasını engelle","Cesaret",10,"Bir adım önüne geçip sakinçe yolunu kestin!","Brandt omzuna çarpmaya kalktı ama Moritz'le durdurdunuz."],["Müfettiş Henri'ye 💾 Gizli Belge'yi resmi tutanak için teslim et","Tedbir",9,"Henri: 'Üçünüz olmasaydınız bu adam yarın sabah çoktan kaçmıştı!'","Henri tüm delilleri mühürledi."],["Doğa'ya dönüp 'Çığ kalkmadan sıcak çikolatayı hak ettik' de","Bağ",8,"Kondüktör teşekkür olarak sıcak çikolata ve kurabiye getirdi!","Tüm vagonun kahramanları oldunuz!"]],
        b:["🕵️ Moritz kahve fincanını kaldırıp size selam veriyor.","Dosyayı kapatıyor",10,"Moritz: 'En gürültülü bağıran kurban, çoğu zaman sahneyi kuran yönetmendir!'","Moritz memnuniyetle kitabının kaldığı sayfasını açtı."],it:"🏅 Müfettiş Nişanı"},
       {t:"5. Bölüm: BÜYÜK FİNAL — Zürih İstasyonunda Güneş",s:"Sabah çığ temizleniyor ve Kuzey Ekspresi bembeyaz Alpler'den süzülerek Zürih'e giriyor. Polisler Brandt'ı teslim alırken Lukas özgürlüğüne kavuşuyor, Müfettiş Henri size ömürlük ücretsiz Avrupa tren bileti hediye ediyor!",
        d:[["Moritz ile pencereden Alp zirvelerini izleyip yeni rota seç","Karizma",8,"Moritz: 'Sıradaki durak Prag mı, Floransa mı?'","Güneş karların üstünde elmas gibi parlıyor."],["Lukas'a yeni hayatında şans dileyip el sıkış","Empati",8,"Lukas: 'Beni kurtardığınız için ömür boyu minnettarım!'","Sıcacık bir vedalaşma oldu."],["Fatih'in omzuna yaslanıp sıcak çikolatanın son yudumunu al","Bağ",8,"Hem zeka dolu hem sıcacık bir kış macerası! 💛","Trendeki en huzurlu an."]],
        f:[["Ücretsiz Avrupa tren biletlerini cebine koyup Doğa'ya göz kırp","Bağ",8,"'Bunların hepsini birlikte gerçekten kullanacağız!'","Harika bir gelecek sözü daha eklendi."],["Moritz'e 'İyi ki bu vagona bindin dostum' de","Karizma",8,"Moritz gülümsedi: 'Sizinle yolculuk etmek her zaman en iyisi.'","Üçlü hatıra fotoğrafı çekip indiniz."],["İstasyon kafesinde 4 Aralık kutlaması için masa ayırt","Bağ",8,"Alpler'in ortasında unutulmaz bir kutlama!","Karlı dağlara karşı şahane final."]],
        b:["🕵️ Moritz bavulunu alıp size gülümseyerek el sallıyor.","Final sözünü söylüyor",9,"🕵️ Moritz: 'Kırmızı Kutu vakası kapandı! Yeni gizemlerde görüşürüz Doğa ve Fatih!'","🕵️ Moritz şapkasını hafifçe kaldırıp veda etti."],it:"🎫 Altın Ekspres Bileti"}
     ],
     e:{secret:{t:"💎 GİZLİ GERÇEK SON: ULUSLARARASI DOSYA KAPANDI",p:"Gizli USB şifresini kırarak sadece trendeki oyunu değil, 2 yıldır aranan dev mali skandalı da çözdünüz! Doğa, Fatih ve Moritz Avrupa'nın efsane üçlüsü oldu."},legend:{t:"🚂 EFSANE SON: KUZEY EKSPRESİ'NİN DEHALARI",p:"Tek bir ipucunu atlamadan Brandt'ın sahte soygun tiyatrosunu bozdunuz ve masum Lukas'ı kurtardınız!"},master:{t:"🔍 GİZEM SONU: KUSURSUZ SORGULAMA",p:"Vagondaki herkesin sakladığı sırrı tek tek ortaya çıkardınız; Müfettiş Henri size şeref madalyası verdi!"},cozy:{t:"❄️ SICAK SON: ZÜRİH'TE SICAK ÇİKOLATA",p:"Kar fırtınasındaki o gerilimli gece, güneşli bir Alp sabahı ve bol kahkahayla bitti!"}}},

    {id:"villa_v8",title:"☀️ Ege'de Kayıp Villa: Aynalar Oyunu",bot:"🐱 Missy (Kurnaz Kedi)",tag:"Yaz Gizemi & Twist • 4 Bölüm • 4 Son • Doğa, Fatih & Missy",desc:"Ege'nin masmavi koyundaki taş villaya davetlisiniz! Eksantrik milyoner Bay Aris ortadan kaybolup 'Sırrımı ilk bulan koyu kazanır' diyor. Doğa, Fatih ve Missy, açgözlü yeğenler arasında gerçeği arıyor.",
     chaps:[
       {t:"1. Bölüm: Begonviller Altında Kayıp Ev Sahibi",s:"Zeytin ağaçlarıyla çevrili taş villada güneş batarken masadaki altın zarftan Bay Aris'in ses kaydı çalıyor: 'Sevgili misafirlerim, büyük sırrımı gece yarısına kadar bulan kişi bu koyun yeni sahibi olacak!' Üç açgözlü yeğen (Kerem, Selim ve Tarık) hemen tabloları ve vazoları devirmeye koşuyor — ama kediniz 🐱 Missy hiç oralı olmadan bahçedeki sessiz yaşlı bahçıvana sürtünüp mırıldanıyor.",
        d:[["Altın zarftaki şiirsel bilmeceyi sakinçe oku","Analiz",9,"'Altın arayan kör olur; beni görmek isteyen aynaya değil, kime yardım ettiğine baksın.' Bu bir karakter testi!","Kaba kuvvetle çözülmeyeceği kesin.","siir_coz"],["Missy'nin neden sadece yaşlı bahçıvana gittiğine dikkat et","Sezgi",10,"Bahçıvanın kolunda paha biçilmez antika bir saat var ve kedileri çok iyi tanıyor!","Bahçıvan utangaçça gülümseyip Missy'nin başını okşadı.","saat_fark"],["Yeğenlerin devirdiği begonvil saksısını eğilip düzelt","Empati",8,"Bahçıvanın gözleri parladı; teşekkür edip taş avlunun arkasındaki gizli serayı işaret etti!","Toprak eline bulaştı ama bahçe yeniden güzelleşti.","saksi_iyilik"]],
        f:[["Kütüphanedeki dev aynanın arkasında boşluk var mı kontrol et","Analiz",9,"Tık tık! Aynanın arkası boş ve deniz esintisi geliyor — gizli gözlem koridoru!","Ayna sabit ama çerçevesinde taze parmak izleri var.","ayna_koridor"],["Açgözlü yeğenlerin saldırdığı odalardan uzaklaşıp limon serasına in","Tedbir",9,"Onlar kasayı zorlarken siz sessiz seraya indiniz!","Koridor kalabalık ama sakin adımlarla sıyrıldınız."],["Doğa'ya göz kırpıp 'Knives Out filminin yaz versiyonundayız!' de","Bağ",8,"Gülüşünüz villanın gergin havasını dağıttı!","Ege rüzgarı saçlarınızı savururken keyfiniz yerinde."]],
        b:["🐱 Missy bahçıvanın elinden küçük bir kurdele kapıp limon serasındaki eski kuyuya koşuyor.","Kuyunun yanındaki taşta sembol gösteriyor",9,"Missy taşın altından 🔑 Sera Anahtarı'nı çıkardı!","Missy kertenkele kovaladı ama kertenkele doğrudan anahtarın olduğu taşa girdi!"],it:"🔑 Sera Anahtarı"},
       {t:"2. Bölüm: Aynalı Gözlem Koridoru",s:"🔑 Sera Anahtarı ile gizli kapıyı açıyorsunuz. İçerisi begonvil kokuyor ve villanın tüm odalarını tek yönlü camlardan gören gizli bir gözlem koridoru uzanıyor!",fx:[["saksi_iyilik","Doğa'nın az önce saksıyı düzeltmesi gözlem koridorundaki puan tablosunda çoktan yıldızla işaretlenmiş!"]],
        d:[["Tek yönlü aynadan kütüphaneyi izleyip yeğenlerin ne yaptığını gör","Sezgi",9,"Kerem ile Tarık birbirinin ipuçlarını çalıyor! Bay Aris herkesin gerçek yüzünü buradan izliyormuş!","Cam tozlu ama tartıştıklarını net gördün."],["Koridordaki masada duran yarım kalmış sıcak çay fincanına dokun","Sezgi",10,"Fincan hâlâ SICAK! Bay Aris villadan hiç gitmemiş — üstelik masada taze bahçe toprağı var!","Taze toprak izleri doğrudan yaşlı bahçıvanı işaret ediyor.","sicak_cay"],["Masadaki puan defterini incele","Analiz",10,"Yeğenler '-10 (Vazo kırdı)' almış, sizin yanınızda '+25 (Nezaket ve zeka)' yazıyor!","Sayfalar karışık ama adınızın yanında altın yıldız var!"]],
        f:[["Koridorun sonunda denize bakan taş terasa açılan gizli kapıyı bul","Analiz",9,"Kapı gün batımı iskelesine çıkıyor; aşağıda biri oturuyor!","Kapı alçak ama eğilip rahatça geçtiniz."],["Yeğenler bulamasın diye sera kapısını nazikçe kapat","Tedbir",8,"Sır güvende; kimse bu koridoru fark etmeyecek.","Kapı sessizce kapandı."],["✨ ÖZEL YOL: Hem antika saati hem sıcak çayı birleştirip Bay Aris'i şaşırtacak konuşmayı hazırla","Sezgi",9,"İkiniz de tam kanıtlarla iskeleye iniyorsunuz — Bay Aris'in ağzı açık kalacak!","Detayları zihninizde sıraladınız!","gizli","saat_fark"]],
        b:["🐱 Missy taş terasa fırlayıp iskelede oturan o 'yaşlı bahçıvanın' kucağına atlayıp göbeğini açıyor!","Büyük sırrı patisiyle açığa çıkarıyor",10,"Missy bahçıvanın şapkasını düşürünce ortaya villanın sahibi Bay Aris'in ta kendisi çıktı!","Missy paçasından çekip size 'İşte aradığınız adam!' der gibi baktı!"],it:"📓 Gözlem Defteri"},
       {t:"3. Bölüm: BÜYÜK PLOT TWIST — Sessiz Bahçıvan!",tw:true,s:"İskelede gülen adam şapkasını çıkarıyor: 'Tebrikler! Evet, ben Bay Aris. Villamı açgözlü yeğenlerime değil, bu koyun doğasını ve kedilerini gerçekten sevecek iyi kalpli insanlara emanet etmek istedim. Herkes kasa ararken sadece siz saksıyı düzelttiniz ve Missy'yi dinlediniz!'",
        d:[["'Harika tiyatroydu ama saatiniz ve sıcak çayınız sizi ele verdi' diye gülümse","Karizma",9,"Aris kahkahalara boğuldu: 'Hem iyi kalpli hem zeki! Bundan iyisi olamaz!'","Aris şaşkınlıkla saatine bakıp gülümsedi."],["Açgözlü yeğenlere de nazik bir ders verilmesini öner","Empati",9,"Aris: 'Onlara da güzel bir akşam yemeği ısmarlayıp veda edeceğim; kimse kırılmasın.'","Aris başıyla onayladı."],["Missy'nin kulağını okşayıp 'Asıl dedektif burada' de","Bağ",8,"Missy gururla yüksek sesle mırıldandı!","Aris Missy'ye taze balık ikram etti."]],
        f:[["'Koyu betonlaştırmayacak, herkese açık bir kitap & kedi bahçesi yapalım' de","Karizma",10,"Aris'in gözleri doldu: 'Hayatımda duyduğum en güzel fikir! Anahtarlar artık sizde.'","Aris fikri çok sevdi ve hemen el sıkıştı."],["İskeledeki fenerleri yakıp koyun gece manzarasını aydınlat","Tedbir",8,"Tüm koy sıcak sarı ışıklarla parladı — masal gibi!","Fenerler biraz uğraştırdı ama hepsi yandı."],["Doğa'ya dönüp 'Ege'de artık kendi taş villamız var!' diye sarıl","Bağ",8,"Deniz sesi eşliğinde en tatlı kutlama! 💛","Yıldızlar suyun üstünde dans ediyor."]],
        b:["🐱 Missy iskeledeki yastığa kurulup yeni villanın patronu gibi etrafı süzüyor.","Koyun sahibi olduğunu ilan ediyor",9,"🐱 Missy: 'Miyav! (Bu koya her yaz geliyoruz, anlaştık mı?)'","🐱 Missy dalgaları izlerken uyuklamaya başladı."],it:"🏡 Ege Villası Anahtarı"},
       {t:"4. Bölüm: BÜYÜK FİNAL — Begonvil Gecesi",s:"Gece yarısı yıldızlar Ege'nin üstünde parlıyor. Yeğenler gerçeği öğrenince mahcupça özür dileyip ayrılıyor. Bay Aris ise size koyun tapusunu ve bahçe defterini teslim ediyor!",
        d:[["İskelede yıldızların altında sıcak çay demleyip bu masal geceyi kutla","Bağ",8,"Ege meltemi ve yıldızlar eşliğinde kusursuz bir 4 Aralık kutlaması!","Deniz şıpırtıları arasında harika bir gece."],["Kütüphaneye ilk kitap olarak kendi macera günlüğünüzü koy","Sezgi",8,"Gelecek yaz gelecek misafirler sizin hikayenizi okuyacak!","Bay Aris ilk sayfayı kendi imzaladı."],["Bay Aris'i her yaz baş köşede ağırlama sözü ver","Empati",8,"Aris mutlulukla: 'En güzel aileye kavuştum!'","Sıcacık bir dostluk kuruldu."]],
        f:[["Taş kapıya 'Fatih, Doğa & Missy Kedi Bahçesi' tabelasını as","Bağ",8,"Koyun en güzel köşesi artık resmi olarak sizin! 💛","Missy tabelanın altında poz verdi."],["Sabah gün doğumunda tekneyle koyu turlamak için halatı hazırla","Cesaret",8,"Yarın sabah yepyeni keşifler sizi bekliyor!","Tekne tertemiz ve hazır."],["Doğa'ya 'Her testten kalbinle ve zekânla tam puan alıyorsun' de","Bağ",8,"Gecenin en tatlı iltifatı!","Gülüşünüz koya yayıldı."]],
        b:["🐱 Missy yeni bahçesindeki en yüksek taş duvara çıkıp kuyruğunu sallıyor!","Finali mühürlüyor",8,"🐱 Missy artık Ege'nin en mutlu kedisi!","🐱 Missy gelip ikinizin arasına kıvrıldı."],it:"👑 Ege Koyunun Anahtarı"}
     ],
     e:{secret:{t:"🌟 GİZLİ GERÇEK SON: BAY ARİS'İN KUSURSUZ MİRASÇILARI",p:"Hem saati hem sıcak çayı hem de nezaket testini tek hatasız çözdünüz! Bay Aris sadece villayı değil, tüm koyun koruma vakfının başkanlığını size emanet etti."},legend:{t:"☀️ EFSANE SON: EGE'NİN EN GÜZEL KOYU",p:"Açgözlülük yerine nezaket ve zekâyı seçerek Bay Aris'in gizli testini kazandınız! Begonviller altında kendi kedi ve kitap bahçenizde yaz akşamının tadını çıkarıyorsunuz."},master:{t:"🔍 GİZEM SONU: AYNALARIN ARDINDAKİ GERÇEK",p:"Gözlem koridorunu ve tüm ipuçlarını eksiksiz çözüp Bay Aris'i bile şaşırttınız!"},cozy:{t:"🐱 TATLI SON: MISSY'NİN TAŞ VİLLASI",p:"Missy'nin keskin burnu ve sizin takım ruhunuzla en huzurlu ve eğlenceli yaz gizemini bitirdiniz!"}}}
  ];

  /* 7. TEK KİŞİLİK FRP (DOĞA HER HİKAYEDE BAŞROLDE • MORITZ & KARL FARKLI KARAKTERLER • SIFIR KADIN NPC • 4'ER SON) */
  const SOLO_V8=[
    {id:"prag_v8",title:"🎻 Doğa & Moritz: Yağmurlu Prag'da Kayıp Senfoni",tag:"Romantik Noir • 5 Bölüm • 4 Son • Doğa & Moritz",desc:"Prag'ın yağmurlu taş sokaklarında 1791'den kalma kayıp bir senfoninin peşindesin. Dedektif ortağın 🕵️ Moritz ile kütüphanelerden Astronomik Saat Kulesi'ne uzanan şaşırtıcı bir sır!",
     steps:[
       {s:"Prag'da akşam yağmuru taş sokakları parlatıyor. Eski bir sahafın önünde ortağın 🕵️ Moritz sana 1791 tarihli sararmış bir nota sayfası uzatıyor: 'Doğa, bu ünlü bir ustanın kayıp eseri sanılıyor ama kenarındaki el yazısı bana hiç onun gibi gelmedi. Kütüphane arşivine birlikte bakalım mı?'",
        o:[["Nota kağıdını ışığa tutup filigranını ve baş harflerini incele","Sezgi",9,"Kağıdın köşesinde 'A.V.' baş harfleri ve küçük bir yıldız var — unutulmuş genç bir bestecinin imzası!","Kağıdın Prag üretimi olduğunu yakaladın.","🎼 İlk Nota","av_imza"],["Yaşlı sahafa bu notayı kimin getirdiğini sor","Karizma",9,"Sahaf: 'Genç bir piyanist getirdi, arkasından siyah şemsiyeli bir adam iki katı para teklif etti!'","Siyah şemsiyeli bir adamın peşinizde olduğunu öğrendin.",null,"semsiye_bilgi"],["Vitrin camından takip ediliyor musunuz kontrol et","Tedbir",10,"Karşı kaldırımda sizi izleyen siyah şemsiyeli adamı yakalayıp Moritz'i anında uyardın!","Sokak kalabalık ama dikkatli olmalısınız.",null,"takip_fark"]]},
       {s:"Strahov Kütüphanesi'nin altın yaldızlı salonundasınız. Moritz eski besteci kayıtlarını incelerken siyah şemsiyeli adam yan koridorda beliriyor!",fx:[["av_imza","Doğa'nın notada bulduğu 'A.V.' imzası sayesinde 1791 katalogunda doğru rafa saniyeler içinde ulaştınız!"]],
        o:[["Kayıt defterinde 1791 yılındaki 'A.V.' baş harfli besteciyi bul","Analiz",10,"Buldun! Anton Vaneck — ünlü besteci Lukas Vaneck'in gölgede bırakılmış dahi küçük kardeşi!","'Vaneck' soyadının altı kalın çizilmiş.",null,"anton_bul"],["Moritz'e işaret verip adamı yanlış rafa yönlendirmek için kitap düşür","Cesaret",9,"Pat! Adam o yöne koşarken siz gizli arşiv odasının anahtarını aldınız!","Adam duraksadı, size yeterli zaman açıldı.","🗝️ Arşiv Anahtarı","kacis_plan"],["Siyah şemsiyeli adama 'Aradığınız şey sahte çıkabilir' diye nabız yokla","Karizma",11,"Adamın gözleri büyüdü: 'Demek Anton'un adını öğrendiniz!' Sır ağzından kaçtı!","Adam buz gibi bakıp uzaklaştı ama tedirgin oldu.",null,"adam_sars"]]},
       {s:"Gizli arşivde 1791 tarihli bir günlük buluyorsunuz. Anton, eserinin son sayfasını Prag Astronomik Saat Kulesi'ndeki bir taş oyuğa saklamış! Ama dışarıda fırtına kopuyor.",
        o:[["Moritz'le Charles Köprüsü'nden kestirme koşup kuleye ilk siz varın","Cesaret",9,"Nefes nefese ama rakipten 10 dakika önce kule kapısına ulaştınız!","Taşlar kaygandı ama Moritz elinden tutup dengeni sağladı.",null,null],["Günlükteki harita ipucunu okuyup taş oyuğun tam yerini belirle","Analiz",10,"Oyuk, 12 numaralı burç taşının hemen arkasında!","Üst balkonda olduğu kesin.","📓 Anton'un Günlüğü","oyuk_tam"],["✨ ÖZEL YOL: Günlüğün kapağındaki gizli bölmeyi 'A.V.' imzasından esinlenerek aç","Sezgi",9,"İçinden Anton'un ağabeyine yazdığı affedici son mektup çıktı! Bu tüm hikayeyi değiştirecek!","Bölmeyi açtın; içindeki mektup paha biçilmez!","✉️ Son Mektup","gizli","av_imza"]]},
       {s:"BÜYÜK PLOT TWIST! Saat Kulesi'nin tepesinde son nota sayfasını bulduğunuz an siyah şemsiyeli adam ortaya çıkıyor — ama tehdit yok! Şapkasını çıkarıp üzgünce konuşuyor: 'Ben Lukas Vaneck'in torunu Tomas. Büyükdedemin kardeşi Anton'un emeğini aldığını geçen ay öğrendim. Bu notaları yok etmek için değil, bu akşamki büyük konserde GERÇEK sahibinin adıyla çaldırmak için arıyordum!'",tw:true,
        o:[["Tomas'ın anlattıklarını 📓 Günlük'teki aile detaylarıyla test et","Sezgi",9,"Sadece aileden birinin bilebileceği çocukluk anısını anlattı — %100 doğru söylüyor!","Sesi titriyor, tamamen samimi.",null,null],["Moritz'e bakıp 'O zaman bu akşamki konseri üçümüz unutulmaz yapalım!' de","Empati",8,"Moritz gülümseyerek Tomas'a elini uzattı: 'Orkestra şefine hemen gidiyoruz!'","Tomas'ın gözleri doldu ve teşekkür etti.","🎻 Tam Senfoni","konser_birlik"],["✨ ÖZEL YOL: Gizli bölmeden çıkan ✉️ Son Mektup'u Tomas'a uzat","Empati",8,"Tomas gözyaşlarıyla okudu: Anton ağabeyini zaten affetmiş! 235 yıllık aile yarası kapandı!","Tomas sana sonsuz teşekkür etti!","🎻 Tam Senfoni","gizli_final","gizli"]]},
       {s:"Prag Devlet Opera Salonu'nda ışıklar kısılıyor. Orkestra şefi sahneye çıkıp 235 yıl sonra eserin gerçek bestecisini duyuruyor: 'Anton Vaneck!' Tüm salon ayakta alkışlıyor!",
        o:[["Moritz'in yanında locadan o büyülü senfoniyi dinle","Bağ",7,"Hayatında dinlediğin en anlamlı gece; hem gizem çözüldü hem hak teslim edildi!","Müzik salonu sararken gülümsüyorsun.","👑 Prag Hatırası",null],["Konser sonrası Prag'ın ışıklı sokaklarında sıcak kahve alıp Moritz'le yeni davayı konuş","Karizma",7,"Moritz: 'Sıradaki durak Floransa olsun mu Doğa? Karl da biletleri almış!'","Yağmur dinmiş, Prag yıldızların altında parlıyor.","👑 Prag Hatırası",null]]}
     ],
     e:{secret:{t:"✨ GİZLİ GERÇEK SON: 235 YILLIK BARIŞ",p:"Anton'un gizli affediş mektubunu bularak sadece sanat tarihini düzeltmekle kalmadın, iki yüzyıllık bir aile yarasını da iyileştirdin! Moritz hayranlıkla seni alkışlıyor."},legend:{t:"🎻 EFSANE SON: TARİHİ DÜZELTEN İKİLİ",p:"Doğa ve Moritz yağmurlu Prag sokaklarında başladıkları davada unutulmuş bir dahi besteciyi dünyaya kazandırdı!"},master:{t:"🔍 GİZEM SONU: PRAG'IN KESKİN GÖZLERİ",p:"Her sembolü ve kütüphane kaydını kusursuz çözdün; Prag arşivi seni onur konuğu ilan etti!"},cozy:{t:"🌧️ SICAK SON: YAĞMUR SONRASI KAHVE",p:"Fırtınalı bir arayışın sonunda sıcak kahveleriniz ve muhteşem bir konser hatırasıyla Prag'a veda ediyorsunuz."}}},

    {id:"aurora_v8",title:"🚀 Doğa, Fatih & Missy: Yıldız Gemisi Aurora",tag:"Uzay Gizemi • 5 Bölüm • 4 Son • Doğa, Fatih & Missy",desc:"2140 yılı. Yeni bir gezegene giden uyku gemisi Aurora'da Doğa, 🛡️ Fatih ve geminin kedisi 🐱 Missy hedeften 50 yıl önce uyanıyor! Herkes uyurken geminin rotası neden değişti?",
     steps:[
       {s:"Kriyojenik kapsülün camı buğusunu açıyor. Doğa nefesini toplarken karşısındaki kapsülden Fatih çıkıp yıldızlara bakıyor — harita değişmiş! Geminin kedisi Missy ise kontrol panelinde kırmızı yanan bir uyarı ışığına patisini koymuş.",
        o:[["Ana rota günlüğünü açıp neden 50 yıl erken uyandığınızı çöz","Analiz",9,"Sistem notu: 'Planlanan hedef soğudu; yapay zeka NOVA acil rota kararı için en uyumlu 2 yolcuyu uyandırdı.'","Loglar şifreli ama bilinçli bir uyandırma var.","💳 Köprü Kartı","log_ok"],["Fatih'e sarılıp 'Uzayın ortasında bile yalnız uyanmadık' diye gülümse","Bağ",8,"Fatih güldü: 'Missy bile uyanmış, demek ki kahve makinesi çalışıyor!'","Birlikte olmak tüm paniği sildi.",null,"moral_tam"],["Missy'nin baktığı kırmızı sensörün yakaladığı radyo sinyalini dinle","Sezgi",10,"Yakın bir sistemden ritmik bir insan Morse kodu geliyor — orada biri var!","Sinyal zayıf ama doğal bir yıldız gürültüsü değil.",null,"sinyal_coz"]]},
       {s:"Komuta köprüsünde dev cam kubbenin dışında mor halkalı muhteşem bir gezegen parlıyor! Ama yapay zeka NOVA, manuel onay olmadan rotayı açmayacağını söylüyor.",fx:[["sinyal_coz","Az önce yakaladığın Morse kodu doğrudan bu mor halkalı gezegenden geliyor!"]],
        o:[["NOVA'ya 'Neden 5.000 kişi içinden özellikle Doğa ve Fatih'i seçtin?' diye sor","Sezgi",9,"NOVA: 'Empati, kriz anında soğukkanlılık ve takım uyumu en yüksek iki profil sizdiniz.'","NOVA size tamamen güvendiğini belirtti.",null,null],["Fatih ile mor gezegenin atmosfer ve su verilerini tarat","Analiz",10,"%72 okyanus, nefes alınabilir oksijen ve ılıman bahar iklimi!","Gezegen kesinlikle yaşanabilir görünüyor.","📡 Gezegen Raporu","gezegen_ok"],["✨ ÖZEL YOL: Yakaladığın Morse kodunu NOVA'nın gizli protokolüne gir","Analiz",9,"NOVA'nın kilitli dosyası açıldı: Öncü gemi Orion'un tam iniş koordinatları ekranına düştü!","Kod şifreyi kırdı; gizli veri artık elinde!","🗺️ Orion Koordinatı","gizli","sinyal_coz"]]},
       {s:"Gezegene yaklaşırken güneş yelkeninde mikro meteor hasarı çıkıyor! İniş motorları dengesizleşiyor; biri kargo güvertesinden şalteri kapatmalı, diğeri köprüden gemiyi tutmalı.",
        o:[["Köprüde kalıp Fatih'i telsizle yönlendirerek gemiyi tam açıda tut","Analiz",10,"Kusursuz koordinasyon! Fatih şalteri kapattığı an gemi jilet gibi dengelendi!","Gemi hafif sarsıldı ama paniklemeden işi bitirdiniz.",null,null],["Manyetik botları giyip Fatih ile birlikte kargo güvertesine in","Cesaret",10,"İkiniz omuz omuza kilitli kolu çevirdiniz; ışıklar yeşile döndü!","Havada süzülerek kolu kapattınız — çok havalıydı!",null,"cesur_inis"],["NOVA'nın yedek güç çekirdeğini motorlara yönlendir","Analiz",11,"Yedek güç devreye girdi, hasar otomatik onarıldı!","Biraz kıvılcım çıktı ama motorlar %100 kararlı.",null,null]]},
       {s:"BÜYÜK PLOT TWIST! Gezegenin yörüngesine girince gizemli sinyalin kaynağı netleşiyor: 20 yıl önce kaybolduğu sanılan öncü gemi Orion'un kaptanı Komutan Demir aşağıda yemyeşil bir kasaba kurmuş! NOVA panik çıkmasın diye bunu son ana kadar gizlemiş!",tw:true,
        o:[["Telsizden Komutan Demir'e 'Merhaba komşular, çayınız hazır mı?' diye seslen","Karizma",8,"Hattın ucundan sevinç çığlıkları yükseldi: 'İniş pisti ışıklarını yakıyoruz!'","Tüm kasaba alkışlamaya başladı!","📻 İlk Temas",null],["Fatih ile 5.000 yolcunun uyanış prosedürünü güvenle başlat","Tedbir",9,"Tüm kapsüller yumuşak gün doğumu ışığıyla açıldı!","Herkes sapasağlam uyandı.",null,null],["✨ ÖZEL YOL: Orion koordinatlarıyla gemiyi doğrudan kasabanın en güzel şelale vadisine indir","Analiz",8,"Komutan Demir şaşkın: 'Tarihin en kusursuz inişi! İlk mahalle sizin adınızı alacak!'","Yumuşacık bir inişle tüm koloniyi hayran bıraktınız!","🌟 Kaptan Brövesi","gizli_final","gizli"]]},
       {s:"Aurora yemyeşil vadiye yumuşakça iniyor. Kapı açıldığında içeri çiçek kokusu doluyor; Missy yeni gezegende çimlere basan ilk kedi oluyor!",
        o:[["Fatih'in elini tutup iki ayın altındaki ilk gün doğumuna adım at","Bağ",7,"Yepyeni bir dünyada sıcacık bir başlangıç!","Kasaba halkı sizi çiçeklerle karşıladı.","🌟 Yeni Dünya Kaşifi",null],["Bu vadiye '4 Aralık Vadisi' adını öner","Karizma",7,"Tüm koloni alkışlarla kabul etti; haritalara artık bu isim yazılacak!","Tarihe geçen en güzel doğum günü hediyesi!","🌟 Yeni Dünya Kaşifi",null]]}
     ],
     e:{secret:{t:"🌌 GİZLİ GERÇEK SON: 4 ARALIK VADİSİ'NİN KURUCULARI",p:"Gizli Morse kodunu kırıp Aurora'yı doğrudan şelale vadisine indirdiniz! Komutan Demir ve 5.000 yolcu Doğa ve Fatih'i yeni dünyanın kurucu kahramanları ilan etti."},legend:{t:"🚀 EFSANE SON: YENİ DÜNYANIN İKİ KAHRAMANI",p:"Doğa, Fatih ve Missy ile 5.000 kişinin kaderini kurtardınız ve yeni gezegende yemyeşil bir başlangıcın kapısını açtınız!"},master:{t:"📡 GİZEM SONU: NOVA'NIN SEÇİLMİŞ KAPTANLARI",p:"Her teknik krizi ve gezegen verisini kusursuz yöneterek uzay tarihine geçtiniz!"},cozy:{t:"💛 SICAK SON: İKİ AYIN ALTINDA ÇAY",p:"Krizleri el ele aştınız; şimdi yeni gezegenin bahar esintisinde Missy çimlerde oynarken çayınızı yudumluyorsunuz."}}},

    {id:"florence_v8",title:"🎨 Doğa, Moritz & Karl: Floransa'da 500 Yıllık Kapsül",tag:"Sanat & Macera • 5 Bölüm • 4 Son • Doğa, Moritz & Karl",desc:"Floransa'nın taş sokaklarında 1526'dan kalma zaman kapsülünün peşindesiniz! Doğa'nın yanında iki farklı karakterli yol arkadaşı var: Planlı stratejist 🕵️ Moritz ve atılgan, hazırcevap maceracı 🎩 Karl.",
     steps:[
       {s:"Arno Nehri üstündeki Ponte Vecchio köprüsünde güneş batıyor. Doğa'nın sağında sakin bakışlı 🕵️ Moritz 1526 tarihli deri haritayı açıyor: 'Kapsül tam 500 yıl sonra, 2026'da açılacak.' Solunda ise 🎩 Karl taş korkuluğa atlayıp gülümsüyor: 'Harita şahane Moritz, ama köprünün ucundaki kırmızı şapkalı rakibi görüyorsunuz değil mi? Doğa, yarış başlasın mı?'",
        o:[["Köprü kemerlerindeki taşlarda gizli lonca sembolünü Doğa'nın keskin gözleriyle ara","Sezgi",9,"Üçüncü kemerin altında gümüş güneş kabartması buldun; dokununca ilk pirinç parça eline düştü!","Moritz'le birlikte gizli bölmeyi çıkardınız.","☀️ Pirinç Güneş","gunes_al"],["Karl ile kırmızı şapkalı gizemli adamın peşine düşüp hızını test et","Cesaret",10,"Karl yolunu kesince adam gülümseyip sana küçük bir kart fırlattı: 'Bakalım Uffizi'ye benden önce varabilecek misiniz?'","Adam kalabalığa karıştı ama dostça bir yarış istiyor.",null,"rakip_kart"],["Moritz'le Latince şifreyi çözerken Karl'a üç kişilik fıstıklı dondurma aldır","Analiz",9,"Karl dondurmalarla dönene kadar Doğa ve Moritz şifreyi çözdü: 'Venüs'ün baktığı pencere!'","Fıstıklı dondurma harikaydı ve rota netleşti.",null,"latince_ok"]]},
       {s:"Gece özel izinle Uffizi Galerisi'nin sessiz salonundasınız. Botticelli tablolarının karşısındaki pencere pervazında eski bir güneş saati yuvası duruyor! Karl heyecanla salonu gezerken Moritz pencere açısını hesaplıyor.",fx:[["latince_ok","Köprüde çözdüğünüz Latince ipucu sayesinde hiç aramadan doğru pencereyi buldunuz!"]],
        o:[["☀️ Pirinç Güneş'i yuvaya oturtup ay ışığına hizala","Analiz",9,"Tık! Mermer sütunun gizli bölmesi açıldı ve Boboli Bahçeleri haritası çıktı!","Moritz açıyı tuttu, sen çevirince bölme açıldı.","🗺️ Bahçe Haritası","harita_ok"],["Karl'a yan kapıyı tutturup kırmızı şapkalı adamı sütunun arkasında yakala","Sezgi",10,"Karl'ın çevik hamlesiyle adamı sıkıştırdınız; adam kahkaha atıp 'Üçünüz çok tehlikeli bir ekipsiniz!' dedi.","Adam yine sıyrıldı ama şifreli bir madalyon düşürdü!","🪙 Lonca Madalyonu","madalyon_al"],["Tablonun detaylarında başka bir yön işareti var mı incele","Sezgi",9,"Rüzgar yönü doğrudan Boboli Bahçeleri'ndeki gizli mağarayı gösteriyor!","Sanat eseri büyüleyici, ipucu da cabası.",null,null]]},
       {s:"Ay ışığı altındaki Boboli Bahçeleri'nde servi ağaçlarının arasından taş çeşmeye ulaşıyorsunuz. 500 yıllık kapsülün kilidi tam önünüzde ama kırmızı şapkalı adam da diğer patikadan elinde son parçayla çıkageliyor!",
        o:[["Adama 'Yarışmak yerine 500 yıllık kapsülü hep birlikte açalım' diye el uzat","Karizma",9,"Moritz onayladı, Karl 'Centilmenlik kazandı!' diye alkışladı; adam son parçayı yuvaya taktı!","Sakin ve zarif teklifinle adam hemen ikna oldu.",null,"baris_ac"],["Kapsülün Latince tarih halkalarını 1526 → 2026 olarak ayarla","Analiz",10,"Halkalar tıkır tıkır oturdu! 500 yıllık bronz kapak aralandı!","İkinci denemede kilidi açtın.",null,null],["✨ ÖZEL YOL: Düşen 🪙 Lonca Madalyonu'nu kapsülün altındaki gizli ikinci kilide tak","Sezgi",9,"Kapsülün altında 1526'dan kalma ikinci bir gizli yıldız haritası bölmesi açıldı! Karl hayretten ıslık çaldı!","Bunu kimse bilmiyordu!","🌟 1526 Yıldız Haritası","gizli","madalyon_al"]]},
       {s:"BÜYÜK PLOT TWIST! Kırmızı şapkalı adam aslında İtalya Kültür Mirası Baş Küratörü Matteo çıkıveriyor — Doğa, Moritz ve Karl'ı tüm gece boyunca kapsüle layık olup olmadığınızı görmek için test etmiş! Ve 500 yıllık bronz kapsülün içinden altın değil, 1526'daki genç sanatçıların 2026 insanlarına yazdığı sıcacık mektuplar çıkıyor!",tw:true,
        o:[["500 yıl öncesinden gelen mektuplardan birini ay ışığında sesli oku","Empati",8,"'500 yıl sonra bu satırları okuyan güzel kalpli insanlar, umarız hâlâ yıldızlara bakıp gülümsüyorsunuzdur...'","El yazısı zarif ve çok dokunaklı!","📜 1526 Mektubu",null],["Matteo'ya 'Bizi bayağı koşturdun ama şahane geceydi!' diye gülümse","Karizma",8,"Matteo: 'Doğa, Moritz ve Karl — bu keşfin resmi kaşifleri olarak adınız müzeye yazılacak!'","Matteo sizi Floransa'nın en iyi terasına davet etti.",null,null],["✨ ÖZEL YOL: Gizli 1526 Yıldız Haritası'nı Matteo'ya gösterip ortak sergi açılmasını sağla","Analiz",8,"Matteo hayranlıktan donakaldı: 'Bu harita sanat tarihini değiştirecek!'","Üçünüzün adı Uffizi'nin kalıcı plakasına işlendi!","🏆 Uffizi Plakası","gizli_final","gizli"]]},
       {s:"Floransa'nın tepesindeki Piazzale Michelangelo'dan ışıl ışıl şehri izliyorsunuz. Moritz elinde kahvelerle sakinçe manzaraya bakıyor, Karl ise şimdiden bir sonraki macerayı planlıyor.",
        o:[["Floransa manzarasına karşı bu unutulmaz geceyi kutla","Bağ",7,"Doğa, Moritz ve Karl Rönesans şehrinde 500 yıllık sırrı çözdü!","Yıldızlar ve şehir ışıkları birbirine karışıyor.","👑 Floransa Kaşifi",null],["Kapsülün içine 2026'dan 2526'ya '4 Aralık'tan sevgilerle' notunu bırak","Bağ",7,"500 yıl sonra biri gülümseyerek sizin notunuzu okuyacak!","Tarihe kendi imzanızı attınız.","👑 Floransa Kaşifi",null]]}
     ],
     e:{secret:{t:"🌟 GİZLİ GERÇEK SON: RÖNESANS'IN KAYIP YILDIZ HARİTASI",p:"İkinci gizli kilidi açarak 500 yıldır kimsenin bilmediği yıldız haritasını gün yüzüne çıkardınız! Doğa, Moritz ve Karl'ın adı Uffizi Galerisi'ne altın harflerle yazıldı."},legend:{t:"🎨 EFSANE SON: 500 YILLIK SIRRIN KAŞİFLERİ",p:"Doğa'nın sezgisi, Moritz'in aklı ve Karl'ın cesareti 1526'dan 2026'ya uzanan sıcacık bir insanlık mirasını ortaya çıkardı!"},master:{t:"🔍 GİZEM SONU: KÜRATÖR MATTEO'NUN TAM PUANI",p:"Latince şifrelerden güneş saatine kadar her bulmacayı eksiksiz çözüp Matteo'yu bile şaşırttınız!"},cozy:{t:"☕ SICAK SON: FLORANSA TEPESİNDE ESPRESSO",p:"Koşturmacalı gecenin ardından şehrin ışıklarına karşı sıcacık espressolarınızla 27. yaşı kutluyorsunuz."}}},

    {id:"alps_v8",title:"🏔️ Doğa, Fatih & Missy: Alpler'de 404. Oda",tag:"Cozy Gizem & Twist • 5 Bölüm • 4 Son • Doğa, Fatih & Missy",desc:"Kar fırtınasında Alpler'deki tarihi Büyük Kış Oteli'nde mahsur kalıyorsunuz. Kapalı olan 4. kattan her gece yarısı piyano sesi geliyor! Doğa, 🛡️ Fatih ve 🐱 Missy gerçeği çözüyor.",
     steps:[
       {s:"Şömine başında sıcak salep içerken otel müdürü fısıldıyor: 'Otelin 80 yaşındaki kurucusu Bay Arthur geçen yıl ortadan kayboldu; o günden beri her gece 00:00'da kapalı olan 4. kattan piyano sesi geliyor.' Fatih Doğa'ya bakıp gülümsüyor: 'Hayaletlere inanmayız ama iyi bir gizeme asla hayır demeyiz, değil mi?'",
        o:[["Resepsiyondaki eski otel defterinden 4. katın orijinal planına bak","Analiz",9,"Planda 404 numaralı odanın arkasında haritada görünmeyen bir çatı dairesi boşluğu var!","4. kat asansör düğmesinin bilerek söküldüğünü fark ettin.","🗺️ Otel Planı","plan_ok"],["Yukarıdan gelen piyano melodisinin hangi beste olduğunu dinle","Sezgi",9,"Hiç ürkütücü değil — aksine sıcacık bir kış valsini andıran çok neşeli bir melodi!","Çalan kişi kesinlikle hayalet değil, usta bir piyanist.",null,"melodi_ok"],["Missy'nin merdiven başında neyi kokladığına bak","Empati",8,"Basamakta taze tarçınlı kurabiye kırıntısı var — hayaletler kurabiye yemez!","Missy patisini 4. kata uzatıp sabırsızca miyavladı.",null,"kurabiye_iz"]]},
       {s:"Saat 23:55. Fatih ile servis merdiveninden 4. kata çıkıyorsunuz. Koridor sarı apliklerle loş aydınlanmış ve 404 numaralı odanın kapısı hafifçe aralık!",fx:[["kurabiye_iz","Tarçınlı kurabiye kokusu doğrudan 404 numaralı odanın içinden geliyor!"]],
        o:[["Kapıyı yavaşça itip büyük kuyruklu piyanoya bak","Cesaret",9,"Odada kimse yok ama piyano tuşlarının yanında dumanı tüten sıcak bir çay fincanı var!","Piyano susuyor; perde hafifçe kıpırdıyor.",null,null],["Duvar halısının arkasında 🗺️ Otel Planı'ndaki gizli paneli yokla","Sezgi",10,"Tık! Ahşap panel yana kaydı ve sıcak ışıklarla dolu şirin bir çatı kütüphanesi ortaya çıktı!","Fatih'in yardımıyla gizli panel açıldı.","🗝️ Çatı Anahtarı","panel_ac"],["Missy'yi serbest bırak, tarçın kokusunu takip etsin","Empati",8,"Missy doğruca kitaplığın altındaki gizli kapağı tırmalayıp yolu açtı!","Missy yün topuyla oynadı ama hemen gizli kapıyı buldu.",null,"panel_ac"]]},
       {s:"BÜYÜK PLOT TWIST! Gizli çatı dairesinde korkunç bir hayalet yok! Şömine başında battaniyesine sarılmış, gülümseyen otel kurucusu Bay Arthur oturuyor! 'Yakalandım!' diye gülüyor: 'Oteli satıp beton yapmak isteyen açgözlü yeğenlerimden saklanıp sessizce piyano çalıyordum; hem de otelin ruhunu merak eden iki akıllı misafir çıkar mı diye bekliyordum!'",tw:true,
        o:[["Bay Arthur'un yanına oturup 'Çaldığınız kış valsi harikaydı' diye gülümse","Empati",8,"Bay Arthur'un gözleri parladı: 'Sonunda müziğimden korkmayıp dinleyen biri!'","Sıcak tarçınlı kurabiyelerden ikram etti!","🍪 Arthur'un Kurabiyesi","arthur_dost"],["Fatih ile yeğenlerin oteli satmasını engelleyecek yasal yolu konuş","Analiz",10,"Otelin 1926 tarihli tarihi miras belgesi çatı kasasında duruyor! Onu tescil ettirirsek kimse oteli yıkamaz!","Arthur kasadaki eski belgeyi çıkardı.","📜 1926 Miras Belgesi","miras_bul"],["✨ ÖZEL YOL: Az önce tanıdığın melodinin notalarını piyanoda Arthur'la dört el tamamla","Karizma",9,"Bütün 4. kat büyüleyici bir melodiyle doldu! Arthur gözyaşlarıyla sizi otelin onur ortakları ilan etti!","Harika bir düet oldu!","🎼 Kış Valsi Notası","gizli","melodi_ok"]]},
       {s:"Ertesi sabah kar fırtınası diniyor! Lobiye indiğinizde açgözlü yeğenler oteli satmak için noter getirmiş — ama tam o anda Bay Arthur, Doğa ve Fatih elinizde tarihi miras belgesiyle merdivenlerden iniyorsunuz!",
        o:[["Tarihi miras belgesini noterin masasına koyup otelin koruma altına alındığını açıkla","Analiz",9,"Yeğenlerin planı suya düştü! Tüm otel çalışanları sevinçle alkışladı!","Noter belgeyi inceleyip satışı anında iptal etti.",null,null],["Bay Arthur'un dönüşünü tüm otel misafirlerine neşeli bir kış konseriyle duyur","Karizma",9,"Bay Arthur lobideki piyanoya geçip herkesin önünde o meşhur valsi çaldı!","Artık kimse 4. kattan korkmuyor, herkes gülümsüyor.",null,null],["✨ ÖZEL YOL: Arthur'la çaldığınız özel valsi 4 Aralık doğum günü sürprizi olarak lobide çal","Bağ",8,"Tüm otel 'İyi ki doğdun Doğa!' diye tempo tuttu! Alpler'in en unutulmaz sabahı!","Sıcacık alkışlar arasında doğum günü pastası geldi!","🏆 Alp Oteli Anahtarı","gizli_final","gizli"]]},
       {s:"Karlı Alp zirveleri sabah güneşinde parlıyor. Bay Arthur size otelin en güzel dağ manzaralı süitini ömür boyu tatil hakkı olarak hediye ediyor!",
        o:[["Fatih ve Missy ile şömine başında kar manzarasına karşı sıcak salep iç","Bağ",7,"Hem bir oteli kurtardınız hem ömürlük kış tatili kazandınız! 💛","Missy şöminenin önüne çoktan yayıldı.","👑 Alp Oteli Misafiri",null],["Otelin anı defterine '404. odada hayalet değil müzik var' notunu yaz","Karizma",7,"Bay Arthur kahkahayla imzasını altına attı!","Harika bir kış masalı tamamlandı.","👑 Alp Oteli Misafiri",null]]}
     ],
     e:{secret:{t:"🎹 GİZLİ GERÇEK SON: 4 ARALIK KIŞ VALSİ",p:"Bay Arthur'la dört el çaldığınız vals tüm Alpler'de efsane oldu! Oteli kurtardınız ve her 4 Aralık'ta bu büyülü otelde şeref konuğu oldunuz."},legend:{t:"🏔️ EFSANE SON: BÜYÜK KIŞ OTELİ'NİN KURTARICILARI",p:"Doğa, Fatih ve Missy hayalet efsanesinin ardındaki sıcacık sırrı çözdü ve tarihi oteli yıkılmaktan kurtardı!"},master:{t:"📜 GİZEM SONU: 1926 MİRASININ KORUYUCULARI",p:"Otel planından gizli panele kadar her detayı eksiksiz çözdünüz; noter bile zekânıza hayran kaldı!"},cozy:{t:"☕ SICAK SON: ŞÖMİNE BAŞINDA TARÇINLI KURABİYE",p:"Kar fırtınasının en tatlı gizemini çözdünüz; şimdi şömine başında Missy mırıldanırken salebinizi yudumluyorsunuz."}}}
  ];

  /* 8. ÇİFT FRP MOTORU */
  let cf=null;
  const loadCf=id=>{try{return JSON.parse(localStorage.getItem('cf_v8_'+id));}catch(e){return null;}};
  const saveCf=()=>{if(cf)try{localStorage.setItem('cf_v8_'+cf.sid,JSON.stringify(cf));}catch(e){}};

  window.showCoopFrpMenu=function(){
    const bd=document.getElementById('cfrp-body'),bg=document.getElementById('cfrp-badge');
    if(!bd)return;if(bg)bg.classList.add('hidden');
    bd.innerHTML=`<p style="color:var(--muted);margin-bottom:14px">Seçimlerin sonraki bölümleri etkiler, gizli <strong>✨ ÖZEL YOL</strong> seçeneklerini ve <strong>4 farklı sonu</strong> açar! Kaldığınız yer otomatik kaydedilir.</p>
    <div class="boxes-grid">${COOP_V8.map((s,i)=>{
      const sv=loadCf(s.id);
      const info=sv&&sv.chap<s.chaps.length?`<div style="margin-top:6px;font-size:.78rem;color:var(--green)">💾 Kayıtlı: Bölüm ${sv.chap+1}/${s.chaps.length}</div>`:'';
      return `<button class="gift-box" onclick="startCoopFrp(${i},false)"><span class="gift-tag">${s.tag}</span><h3>${s.title}</h3><p>${s.desc}</p><div style="font-size:.8rem;color:var(--gold);margin-top:4px">Yoldaş: ${s.bot}</div>${info}</button>`;
    }).join('')}</div>`;
  };
  window.startCoopFrp=function(idx,reset){
    const s=COOP_V8[idx],sv=!reset?loadCf(s.id):null;
    cf=(sv&&sv.chap<s.chaps.length)?sv:{idx,sid:s.id,chap:0,phase:0,hp:100,bond:10,wit:0,charms:3,charmOn:false,heals:2,inv:[],flags:[],log:[],feed:[]};
    saveCf();const bg=document.getElementById('cfrp-badge');if(bg)bg.classList.remove('hidden');renderCoopV8();
  };
  window.toggleCharm=function(){if(!cf)return;if(cf.charms<=0){praise("Şans Tılsımın kalmadı (her 3 bölümde +1 gelir)!");return;}cf.charmOn=!cf.charmOn;renderCoopV8();};
  window.useFrpHeal=function(){if(!cf||cf.heals<=0){praise("İlk yardım çantan bitti!");return;}if(cf.hp>=100){praise("Canınız zaten tam!");return;}cf.heals--;cf.hp=Math.min(100,cf.hp+25);praise("🧪 +25 Can yenilendi!");saveCf();renderCoopV8();};

  window.coopChoose=function(rawIdx){
    if(!cf)return;
    const s=COOP_V8[cf.idx],ch=s.chaps[cf.chap],isD=cf.phase===0;
    const opt=(isD?ch.d:ch.f)[rawIdx];if(!opt)return;
    const usedCharm=cf.charmOn&&cf.charms>0;if(usedCharm){cf.charms--;cf.charmOn=false;}
    const isSpec=Boolean(opt[6]);
    const r=rollD20(opt[2],cf.inv.length,usedCharm,isSpec);
    if(r.crit){cf.bond+=4;cf.wit+=15;cf.hp=Math.min(100,cf.hp+5);praise("🎲 NAT 20! Efsane hamle!");}
    else if(r.ok){cf.bond+=2;cf.wit+=10;}
    else if(r.fumble){cf.hp=Math.max(15,cf.hp-12);cf.wit+=4;praise("💥 Nat 1! Ama yılmak yok!");}
    else{cf.hp=Math.max(15,cf.hp-6);cf.wit+=5;}
    if(opt[5]&&!cf.flags.includes(opt[5]))cf.flags.push(opt[5]);
    const actor=isD?"🌸 Doğa":"🛡️ Fatih";
    cf.log.push(`B${cf.chap+1} ${actor}: ${opt[0].replace('✨ ÖZEL YOL: ','')}`);
    cf.feed.push({actor,r,dc:opt[2],text:r.ok?opt[3]:opt[4]});
    cf.phase=isD?1:2;saveCf();renderCoopV8();
  };
  window.coopBotRoll=function(){
    if(!cf)return;
    const s=COOP_V8[cf.idx],ch=s.chaps[cf.chap],b=ch.b;
    const r=rollD20(b[2],cf.inv.length,false,false);
    if(r.ok){cf.bond+=2;cf.wit+=8;}else{cf.hp=Math.max(15,cf.hp-4);cf.wit+=4;}
    let itNote="";if(ch.it&&!cf.inv.includes(ch.it)){cf.inv.push(ch.it);itNote=` 🎒 Kazanıldı: ${ch.it}`;}
    cf.feed.push({actor:s.bot,r,dc:b[2],text:(r.ok?b[3]:b[4])+itNote});
    cf.phase=3;saveCf();renderCoopV8();
  };
  window.coopNextChap=function(){
    if(!cf)return;cf.chap++;cf.phase=0;cf.feed=[];
    if(cf.chap%3===0&&cf.chap<COOP_V8[cf.idx].chaps.length){cf.charms++;praise("🍀 Yeni Şans Tılsımı kazandınız!");}
    saveCf();renderCoopV8();
  };

  function renderCoopV8(){
    const bd=document.getElementById('cfrp-body'),bg=document.getElementById('cfrp-badge');if(!bd||!cf)return;
    const s=COOP_V8[cf.idx],tot=s.chaps.length;if(bg)bg.textContent=`Bölüm: ${Math.min(cf.chap+1,tot)} / ${tot}`;
    const hud=`<div class="frp-hud"><span class="frp-stat">❤️ Can: ${cf.hp}</span><span class="frp-stat">💛 Bağ: ${cf.bond}</span><span class="frp-stat">🧠 Puan: ${cf.wit}</span><button class="pill-btn ${cf.charmOn?'active':''}" onclick="toggleCharm()">🍀 Tılsım (+4): ${cf.charms}</button><button class="pill-btn" onclick="useFrpHeal()">🧪 +25 Can (${cf.heals})</button></div>`;
    const invH=cf.inv.length?`<div class="frp-inv">${cf.inv.map(it=>`<span class="frp-item">${it}</span>`).join('')}</div>`:'';

    if(cf.chap>=tot){
      const key=cf.flags.includes('gizli')?'secret':(cf.bond>=28+tot*2?'legend':(cf.wit>=tot*22?'master':'cozy'));
      const end=s.e[key];
      const pathH=cf.log.length?`<div class="frp-path-log"><strong>📖 Verdiğiniz Başlıca Kararlar:</strong><br>${cf.log.slice(-6).join(' → ')}</div>`:'';
      bd.innerHTML=`<h3 style="color:var(--gold);margin-bottom:8px">${s.title}</h3>${hud}${invH}<div class="frp-ending-box"><h3>${end.t}</h3><p>${end.p}</p>${pathH}</div>${reward(`startCoopFrp(${cf.idx},true)`)}<div class="action-row"><button class="sec-btn" onclick="showCoopFrpMenu()">📚 Diğer Hikayeler</button></div>`;
      praise("🏆 Harika bir hikaye sonu açtınız!");return;
    }

    const ch=s.chaps[cf.chap];
    const twH=ch.tw?`<div class="twist-tag">⚡ BÜYÜK PLOT TWIST</div><br>`:'';
    const fxH=(ch.fx||[]).filter(x=>cf.flags.includes(x[0])).map(x=>`<div class="frp-fx">🔗 <strong>Önceki Kararının Etkisi:</strong> ${x[1]}</div>`).join('');
    const feedH=cf.feed.map(f=>`<div class="frp-res-box ${f.r.ok?'frp-res-ok':'frp-res-fail'}"><div class="d20-mini ${f.r.crit?'crit':(f.r.fumble?'fail':'')}">🎲 Zar: ${f.r.raw} + ${f.r.bonus} = ${f.r.total} (Hedef ${f.dc}) • ${f.r.crit?'KRİTİK!':(f.r.ok?'BAŞARILI':'ZORLANDI')}</div><div><strong>${f.actor}:</strong> ${f.text}</div></div>`).join('');

    let turnHTML="";
    if(cf.phase===0||cf.phase===1){
      const list=cf.phase===0?ch.d:ch.f;
      const pill=cf.phase===0?`<span class="turn-pill turn-doga">🌸 Sıra Doğa'da — Kararını Seç!</span>`:`<span class="turn-pill turn-fatih">🛡️ Sıra Fatih'te — Doğa'nın Hamlesinden Sonra Ne Yapıyorsun?</span>`;
      const btns=list.map((o,i)=>{
        if(!hasFlag(cf,o[6]))return '';
        const sp=Boolean(o[6]);
        return `<button class="choice-card ${sp?'special':''}" onclick="coopChoose(${i})"><strong>${sp?'✨':String.fromCharCode(65+i)+')'}</strong> ${o[0]}<span class="frp-dc">🎯 ${o[1]} • Zorluk: ${o[2]}${sp?' • Önceki kararınla açıldı!':''}</span></button>`;
      }).join('');
      turnHTML=`${pill}<div class="dilemma-choices">${btns}</div>`;
    } else if(cf.phase===2){
      turnHTML=`<div style="text-align:center"><span class="turn-pill turn-bot">🤝 Sıra Yoldaşta: ${s.bot}</span><p style="font-size:.93rem;color:#caffea;margin:8px 0 12px">${ch.b[0]}</p><button class="primary-btn" style="max-width:300px" onclick="coopBotRoll()">🎲 Yoldaş Hamlesini Yapsın & d20 Atsın</button></div>`;
    } else {
      turnHTML=`<div style="text-align:center;margin-top:8px"><button class="primary-btn" style="max-width:290px" onclick="coopNextChap()">${cf.chap===tot-1?'🏆 Finali Gör!':'➡️ Sonraki Bölüme Geç'}</button></div>`;
    }
    bd.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px"><h3 style="color:var(--gold)">${s.title}</h3><button class="pill-btn" onclick="startCoopFrp(${cf.idx},true)">🔄 Sıfırla</button></div><div style="font-size:.86rem;color:var(--pink);font-weight:800;margin-bottom:8px">${ch.t}</div>${hud}${invH}<div class="frp-story">${twH}${ch.s}${fxH}</div>${feedH}${turnHTML}`;
  }

  /* 9. TEK KİŞİLİK FRP MOTORU */
  let sf=null;
  window.showFrpMenu=function(){
    const bd=document.getElementById('frp-body'),bg=document.getElementById('frp-step-badge');
    if(!bd)return;if(bg)bg.classList.add('hidden');
    bd.innerHTML=`<p style="color:var(--muted);margin-bottom:14px">Doğa'nın başrolde olduğu; Moritz, Karl (farklı karakterli yol arkadaşı!), Fatih ve Missy ile ilerleyen <strong>dallanan, gizli yollu ve 4'er sonlu</strong> 4 macera!</p>
    <div class="boxes-grid">${SOLO_V8.map((w,i)=>`<button class="gift-box" onclick="startFrp(${i})"><span class="gift-tag">${w.tag}</span><h3>${w.title}</h3><p>${w.desc}</p></button>`).join('')}</div>`;
  };
  window.startFrp=function(i){
    sf={idx:i,step:0,hp:100,score:0,bond:10,inv:[],flags:[],log:[],lastRes:null};
    const bg=document.getElementById('frp-step-badge');if(bg)bg.classList.remove('hidden');renderSoloV8();
  };
  window.chooseFrp=function(rawIdx){
    if(!sf||sf.lastRes)return;
    const w=SOLO_V8[sf.idx],st=w.steps[sf.step],opt=st.o[rawIdx];if(!opt)return;
    const isSpec=Boolean(opt[7]);
    const r=rollD20(opt[2],sf.inv.length,false,isSpec);
    if(r.ok){sf.score+=20;sf.bond+=4;if(r.crit){sf.score+=10;praise("🎲 NAT 20! Harika hamle!");}}
    else{sf.hp=Math.max(20,sf.hp-10);sf.score+=8;sf.bond+=2;}
    if(opt[6]&&!sf.flags.includes(opt[6]))sf.flags.push(opt[6]);
    let itNote="";if(opt[5]&&!sf.inv.includes(opt[5])){sf.inv.push(opt[5]);itNote=` 🎒 Kazanıldı: ${opt[5]}`;}
    sf.log.push(`B${sf.step+1}: ${opt[0].replace('✨ ÖZEL YOL: ','')}`);
    sf.lastRes={r,dc:opt[2],text:(r.ok?opt[3]:opt[4])+itNote};
    renderSoloV8();
  };
  window.nextSoloFrp=function(){if(!sf)return;sf.step++;sf.lastRes=null;renderSoloV8();};

  function renderSoloV8(){
    const bd=document.getElementById('frp-body'),bg=document.getElementById('frp-step-badge');if(!bd||!sf)return;
    const w=SOLO_V8[sf.idx],tot=w.steps.length;if(bg)bg.textContent=`Bölüm: ${Math.min(sf.step+1,tot)} / ${tot}`;
    const hud=`<div class="frp-hud"><span class="frp-stat">❤️ Can: ${sf.hp}</span><span class="frp-stat">💛 Bağ: ${sf.bond}</span><span class="frp-stat">⭐ Puan: ${sf.score}</span></div>`;
    const invH=sf.inv.length?`<div class="frp-inv">${sf.inv.map(it=>`<span class="frp-item">${it}</span>`).join('')}</div>`:'';

    if(sf.step>=tot){
      const key=sf.flags.includes('gizli_final')?'secret':(sf.score>=tot*18?'legend':(sf.inv.length>=3?'master':'cozy'));
      const end=w.e[key];
      const pathH=sf.log.length?`<div class="frp-path-log"><strong>📖 Doğa'nın Seçtiği Yol:</strong><br>${sf.log.join(' → ')}</div>`:'';
      bd.innerHTML=`<h3 style="color:var(--gold);margin-bottom:8px">${w.title}</h3>${hud}${invH}<div class="frp-ending-box"><h3>${end.t}</h3><p>${end.p}</p>${pathH}</div>${reward(`startFrp(${sf.idx})`)}<div class="action-row"><button class="sec-btn" onclick="showFrpMenu()">📚 Başka Hikaye</button></div>`;
      praise("⚔️ Harika bir final açtın bebeğim!");return;
    }

    const st=w.steps[sf.step];
    const twH=st.tw?`<div class="twist-tag">⚡ BÜYÜK PLOT TWIST</div><br>`:'';
    const fxH=(st.fx||[]).filter(x=>sf.flags.includes(x[0])).map(x=>`<div class="frp-fx">🔗 <strong>Önceki Kararının Etkisi:</strong> ${x[1]}</div>`).join('');
    let ctrl="";
    if(sf.lastRes){
      const lr=sf.lastRes;
      ctrl=`<div class="frp-res-box ${lr.r.ok?'frp-res-ok':'frp-res-fail'}"><div class="d20-mini ${lr.r.crit?'crit':(lr.r.fumble?'fail':'')}">🎲 Zar: ${lr.r.raw} + ${lr.r.bonus} = ${lr.r.total} (Hedef ${lr.dc})</div><div>${lr.text}</div></div><div style="text-align:center"><button class="primary-btn" style="max-width:260px" onclick="nextSoloFrp()">${sf.step===tot-1?'🏆 Finali Gör':'➡️ Sonraki Bölüme Geç'}</button></div>`;
    } else {
      const btns=st.o.map((o,i)=>{
        if(!hasFlag(sf,o[7]))return '';
        const sp=Boolean(o[7]);
        return `<button class="choice-card ${sp?'special':''}" onclick="chooseFrp(${i})"><strong>${sp?'✨':String.fromCharCode(65+i)+')'}</strong> ${o[0]}<span class="frp-dc">🎯 ${o[1]} • Zorluk: ${o[2]}${sp?' • Önceki kararınla açıldı!':''}</span></button>`;
      }).join('');
      ctrl=`<div class="dilemma-choices">${btns}</div>`;
    }
    bd.innerHTML=`<h3 style="color:var(--gold);margin-bottom:8px">${w.title}</h3>${hud}${invH}<div class="frp-story">${twH}${st.s}${fxH}</div>${ctrl}`;
  }

  /* 10. OYUN AÇILIŞ VE GERİ DÖNÜŞ KORUMASI */
  const origOpen=window.openGame;
  if(typeof origOpen==='function'){
    window.openGame=function(n){
      if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
      document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
      try{origOpen(n);}catch(e){window.showView(n);}
      if(n==='wordle'&&(!wTarget||wOver))window.initWordle();
      if(n==='frp')window.showFrpMenu();
      if(n==='coopfrp')window.showCoopFrpMenu();
      window.scrollTo(0,0);
    };
  }
  const origGoHub=window.goHub;
  if(typeof origGoHub==='function'){
    window.goHub=function(){
      if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
      try{origGoHub();}catch(e){window.showView('hub');}
      window.scrollTo(0,0);
    };
  }
})();
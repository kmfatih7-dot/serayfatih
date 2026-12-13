/* ===== FATİH & DOĞA • 13 OYUN + TR & YURT DIŞI (1-10 SENE) ÖDÜL EKLENTİSİ (ekstra.js) ===== */
(function(){
const css=`
.d20-box{display:inline-flex;align-items:center;justify-content:center;width:68px;height:68px;border-radius:16px;background:linear-gradient(135deg,#a57bff,#ff7aa2);color:#fff;font-size:1.55rem;font-weight:900;box-shadow:0 8px 22px rgba(165,123,255,.45);border:2px solid var(--gold);margin:6px auto;animation:popRoll .35s ease}
@keyframes popRoll{0%{transform:scale(.6) rotate(-18deg)}60%{transform:scale(1.12) rotate(6deg)}100%{transform:scale(1) rotate(0)}}
.d20-crit{background:linear-gradient(135deg,#3ddc97,#f6c453)!important;color:#111!important;box-shadow:0 0 24px rgba(61,220,151,.65)}
.d20-fail{background:linear-gradient(135deg,#ff5c77,#7f1d1d)!important}
.turn-pill{display:inline-block;padding:6px 14px;border-radius:999px;font-weight:800;font-size:.86rem;margin-bottom:10px}
.turn-doga{background:rgba(255,122,162,.25);color:#ffd1e1;border:1px solid var(--pink)}
.turn-fatih{background:rgba(84,160,255,.25);color:#cde5ff;border:1px solid #54a0ff}
.turn-bot{background:rgba(61,220,151,.22);color:#caffea;border:1px solid var(--green)}
.farm-top{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
@media(max-width:560px){.farm-top{grid-template-columns:1fr}}
.farm-card{background:rgba(255,255,255,.06);border:1px solid var(--bd);border-radius:14px;padding:10px 12px;font-size:.84rem}
.farm-card strong{color:var(--gold);display:block;margin-bottom:3px}
.farm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;max-width:350px;margin:12px auto}
.farm-plot{aspect-ratio:1;border-radius:16px;background:rgba(92,64,40,.48);border:2px solid rgba(217,185,155,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;padding:6px;text-align:center;transition:transform .12s,border-color .2s}
.farm-plot:active{transform:scale(.95)}
.farm-plot.ready{border-color:var(--gold);background:rgba(61,220,151,.24);box-shadow:0 0 18px rgba(61,220,151,.35)}
.farm-plot.growing{border-color:rgba(165,123,255,.5);background:rgba(70,88,52,.45)}
.farm-bar{height:5px;width:82%;background:rgba(255,255,255,.15);border-radius:99px;overflow:hidden;margin-top:5px}
.farm-bar>div{height:100%;background:linear-gradient(90deg,#3ddc97,#f6c453);transition:width .35s}
.animal-btn{background:rgba(255,255,255,.09);color:#fff;padding:10px 13px;border-radius:13px;font-weight:700;font-size:.83rem;border:1px solid var(--bd)}
.animal-btn.ready{background:linear-gradient(135deg,rgba(246,196,83,.28),rgba(61,220,151,.28));border-color:var(--gold);color:#fff}
.math-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:270px;margin:12px auto}
.math-key{background:rgba(255,255,255,.12);color:#fff;font-weight:800;font-size:1.15rem;padding:13px;border-radius:12px}
.color-grid{display:grid;gap:7px;max-width:330px;margin:14px auto}
.color-tile{aspect-ratio:1;border-radius:12px;cursor:pointer;border:2px solid rgba(255,255,255,.12)}
.cp-summary{display:grid;gap:8px;margin-top:12px;text-align:left}
.cp-row{background:rgba(255,255,255,.05);padding:9px 12px;border-radius:11px;font-size:.87rem;border:1px solid rgba(255,255,255,.09)}
.cafe-order{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:12px 0}
.cafe-chip{padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.09);border:2px solid var(--bd);font-size:1.45rem;transition:all .15s}
.cafe-chip.done{border-color:var(--green);background:rgba(61,220,151,.25);transform:scale(.92);opacity:.65}
.cafe-menu{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;max-width:360px;margin:12px auto}
.cafe-btn{background:rgba(255,255,255,.1);color:#fff;border:1px solid var(--bd);border-radius:14px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:.78rem;font-weight:700}
.cafe-btn span{font-size:1.65rem}
.cafe-btn:hover{border-color:var(--pink);background:rgba(255,122,162,.18)}
.pop-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;max-width:350px;margin:10px auto;background:rgba(0,0,0,.35);padding:8px;border-radius:16px;border:1px solid var(--bd)}
.pop-cell{aspect-ratio:1;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;cursor:pointer;transition:transform .1s;user-select:none}
.pop-cell:active{transform:scale(.85)}
.pop-empty{background:transparent!important;cursor:default}
.simon-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:290px;margin:16px auto}
.simon-pad{aspect-ratio:1;border-radius:22px;font-size:2.4rem;display:flex;align-items:center;justify-content:center;cursor:pointer;border:2px solid rgba(255,255,255,.2);opacity:.68;transition:all .16s}
.simon-pad.lit{opacity:1;transform:scale(1.06);box-shadow:0 0 28px #fff;border-color:#fff}
.whack-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:310px;margin:12px auto}
.whack-hole{aspect-ratio:1;border-radius:18px;background:rgba(255,255,255,.06);border:2px solid var(--bd);display:flex;align-items:center;justify-content:center;font-size:2.3rem;cursor:pointer;user-select:none;transition:transform .1s,background .15s}
.whack-hole.active{background:rgba(255,122,162,.2);border-color:var(--gold);transform:scale(1.03)}
.whack-hole.bad{background:rgba(255,92,119,.24);border-color:var(--red)}
.rec-badge{display:inline-block;font-size:.76rem;color:var(--green);background:rgba(61,220,151,.14);border:1px solid rgba(61,220,151,.35);padding:3px 10px;border-radius:999px;font-weight:700}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const safePraise=m=>typeof window.showPraise==='function'?window.showPraise(m):null;
const getRec=k=>Number(localStorage.getItem('df_rec_'+k)||0);
const setRec=(k,v)=>{const cur=getRec(k);if(v>cur){try{localStorage.setItem('df_rec_'+k,String(v));}catch(e){}return true;}return false;};

/* ===== 0. TÜM SİTE İÇİN GÜNCELLENMİŞ ÖDÜL SİSTEMİ (TR ŞEHİRLERİ + YURT DIŞI • 1-10 SENE) ===== */
const TR_TRIPS=[
  ["Van Kedi Evi'ne gidip o güzel gözlü kedileri birlikte sevmeye","Van Gölü kenarında çay içip gün batımını izleyeceğimiz o sakin gün bizi bekliyor."],
  ["İzmir Alsancak'ta Kordon boyunda gün batımı yürüyüşüne çıkmaya","Deniz esintisi, sıcak sohbet ve plansız bir Ege akşamı."],
  ["İstanbul'da Boğaz kenarında kahve içip vapur turu yapmaya","Martı sesleri eşliğinde yan yana oturup uzun uzun konuşacağız."],
  ["Karadeniz yaylalarında sislerin içinde sabah kahvaltısı yapmaya","Yeşilin ve yağmurun ortasında tüm gürültüden uzak birkaç gün."],
  ["Kapadokya'da gün doğumunda gökyüzündeki balonları izlemeye","Serin sabah havasında sıcak kahveyle o manzarayı paylaşacağız."],
  ["Kaş'ta sakin bir koyda yaz tatiline çıkmaya","Kitaplar, berrak deniz ve acele etmeden geçen günler."],
  ["Eskişehir'de Porsuk Çayı kenarında hafta sonu kaçamağı yapmaya","Sokakları yürüyüp kahvecileri tek tek keşfedeceğiz."],
  ["Urla'da taş sokaklarda akşam yemeği yiyip sahilde yürümeye","Sakin, dingin ve tam ikimizin seveceği bir Ege rotası."],
  ["Ayvalık Cunda sokaklarında dondurma yiyip fotoğraf çekmeye","Renkli kapılar, dar sokaklar ve bolca gülüş."],
  ["Sapanca'da göl kenarında şömineli ahşap bir evde dinlenmeye","Dışarıda yağmur yağarken içeride film ve oyun maratonu."]
];
const WORLD_TRIPS=[
  ["Japonya'da Tokyo sokaklarını ve metro hatlarını gerçekten birlikte gezmeye","Shibuya ışıklarından sakin tapınak bahçelerine, kahve molalarıyla dolu unutulmaz bir Tokyo tatili!"],
  ["İtalya'da Roma sokaklarında kaybolup Venedik'te gondol turuna çıkmaya","Taze makarna, dondurma ve her köşesi film sahnesi gibi sokaklar."],
  ["Fransa'da Paris sokaklarında kahve içip Eyfel ışıklarını izlemeye","Gece yarısı Seine kıyısında yürüyüp kruvasanla güne başlayacağız."],
  ["Çekya'da Prag'ın masalsı köprülerinde kış akşamı yürüyüşüne çıkmaya","Arnavut kaldırımlı sokaklar, sıcak içecekler ve eski Avrupa atmosferi."],
  ["Norveç'te Tromsø gecesinde Kuzey Işıkları'nı el ele izlemeye","Gökyüzü yeşil ve mor renklere boyanırken karlar altında unutulmaz bir gece."],
  ["İsviçre Alpleri'nde panoramik dağ treniyle göllerin arasından geçmeye","Camın arkasında karlı zirveler, elimizde sıcak çikolata."],
  ["Yunanistan'da Santorini ve Atina'nın mavi-beyaz sokaklarında gün batımını izlemeye","Ege'nin karşı kıyısında bembeyaz sokaklar ve masmavi ufuk."],
  ["Hollanda'da Amsterdam kanalları boyunca bisiklet sürüp müze gezmeye","Köprüler, çiçek pazarları ve dingin kanal kenarı kafeleri."],
  ["İskoçya'da Edinburgh'un gotik sokaklarında yağmur altında gezmeye","Eski taş binalar, ikinci el kitapçılar ve sıcacık çay molaları."],
  ["Avusturya'da Viyana'nın tarihi kafelerinde kahve ve tatlı keyfi yapmaya","Klasik müzik sokakları, saray bahçeleri ve ışıl ışıl akşamlar."],
  ["Güney Kore'de Seul gece pazarlarını ve sokak lezzetlerini keşfetmeye","Neon tabelalar, şirin kafeler ve sabaha kadar yaşayan sokaklar."],
  ["İngiltere'de Londra sokaklarında kırmızı otobüslerle şehir turu atmaya","Yağmurlu parklar, müzeler ve bolca fotoğraf biriktireceğimiz bir rota."]
];
const CLEAN_LETTERS=[
  "Seninle aynı şeye aynı anda gülebilmek hayatta en sevdiğim his. 27. yaşın sana hep hafiflik, huzur ve bolca güzel anı getirsin Doğa'm.",
  "Bugün senin günün, 27 yaşına hoş geldin. Günün yorgunluğunu atıp kafanı dağıtabileceğin, hep ikimize ait küçük bir köşe olsun istedim burası. İyi ki varsın.",
  "Akşam çayı demlenirken aklımdan geçen şey hep aynı: İyi ki yollarımız kesişmiş. Yeni yaşında yüzünden o güzel gülümseme hiç eksik olmasın.",
  "Birlikte izlediğimiz diziler, konuştuğumuz saatler ve kurduğumuz hayaller benim için çok kıymetli. Doğum günün kutlu olsun bebeğim.",
  "Bu oyundaki ödül ister Türkiye'den ister dünyanın öbür ucundan çıksın, el ele gidip yaşayacağımız günleri sabırsızlıkla bekliyorum.",
  "Ne kadar yoğun günler olursa olsun günün sonunda seninle konuşunca her şey sakinleşiyor. 27. yaşın sana hak ettiğin bütün güzellikleri getirsin."
];
window.renderRngReward=function(retryFn){
  const isWorld=Math.random()<0.55;
  const yr=isWorld?(Math.floor(Math.random()*8)+3):(Math.floor(Math.random()*5)+1); // TR: 1-5 sene, Yurt Dışı: 3-10 sene
  const pool=isWorld?WORLD_TRIPS:TR_TRIPS;
  const trip=pool[Math.floor(Math.random()*pool.length)];
  const ltr=CLEAN_LETTERS[Math.floor(Math.random()*CLEAN_LETTERS.length)];
  const badge=isWorld?`✈️ YURT DIŞI ROTASI • ${yr} SENE SONRA`:`🇹🇷 TÜRKİYE ROTASI • ${yr} SENE SONRA`;
  return `<div class="reward-banner"><span class="r-tag">${badge}</span><h3>🎉 Tebrikler! ${yr} sene sonra birlikte ${trip[0]} hak kazandınız!</h3><p>${trip[1]}</p><div class="mini-letter"><strong>💌 Fatih'ten Doğa'sına:</strong>${ltr}</div>${retryFn?`<button class="primary-btn" style="max-width:260px;margin-top:14px" onclick="${retryFn}">🔄 Tekrar Oyna</button>`:''}</div>`;
};
const safeReward=fn=>window.renderRngReward(fn);

/* ===== 1. 13 YENİ OYUNUN KUTULARI & EKRANLARI ===== */
const NEW_BOXES=[
  ['cafe','☕','YENİ • Tatlış & Hızlı • Rekorlu','Doğa\'nın Kafe Telaşı','45 saniyede kahve ve tatlı siparişlerini hatasız yetiştir, kombo yapıp kendi rekorunu kır!'],
  ['starpop','💎','YENİ • Aşırı Hırslandırıcı','Yıldız Patlatma (PopStar)','Yan yana aynı pastel simgeleri gruplayıp tek hamlede patlat; büyük gruplar puanı uçurur!'],
  ['simon','🌙','YENİ • Hafıza & Ritim','Kozmik Ritim Dizisi','Işıklı kozmik taşların sırasını aklında tut ve tekrarla; bakalım kaçıncı tura çıkabileceksin!'],
  ['whack','🐾','YENİ • 30 sn Refleks','Pati & Pasta Yakala','Hızla beliren kedi, pasta ve taçları yakala, kaktüslerden kaç! Tempo gitgide hızlanır.'],
  ['coopfrp','🎲','2 Kişi + Bot • d20 • 100 Karar','Çift FRP\'si: Doğa, Fatih & Bot','Sırayla Doğa, Fatih ve AI Bot karar verir, 20\'lik zar atar! 3 ayrı 100 adımlık destan.'],
  ['coupledec','💑','Aynı PC • İki Kişilik','Bizim Hayal Günümüz (Doğa & Fatih)','Ekran paylaşırken sırayla tatlı kararlar verin, ortak gününüzü ve uyum puanınızı görün!'],
  ['farm','🌾','Dinamik Cozy Çiftlik','Fatih & Doğa Mini Çiftliği','Hava durumu, sipariş panosu, otomatik fıskiye, 7 ürün ve 4 sevimli hayvanla çiftliğini büyüt!'],
  ['psyquiz','🧠','24 Açıklamalı Soru','Psikoloji Bilimi & Genel Kültür','Bilişsel yanlılıklar, psikoloji deneyleri ve şaşırtıcı genel kültür soruları.'],
  ['capitals','🌍','45 Ülke','Ülkeler & Başkentler Maratonu','Klasik ve şaşırtmalı başkentlerle 15 turluk coğrafya maratonu!'],
  ['math','⚡','Ayarlanabilir Tempo','Hızlı Matematik Sprinti','Sakin, Normal, Turbo veya Süresiz Zen modunda keyifli zihinden işlem oyunu.'],
  ['engquiz','🇬🇧','20 Soru','English Mini Trivia','Günlük deyimler, phrasal verb\'ler ve ince İngilizce kelime soruları.'],
  ['dequiz','🇩🇪','Lise Düzeyi A1-A2','Basit Almanca Yarışması','Aşırı rahat, eğlenceli lise seviyesi Almanca kelimeler ve Dark dokunuşları.'],
  ['colortest','🎨','15 Seviye Chill','Renk Tonu Avcısı','Farklı tondaki tek kareyi bul, göz hassasiyetini test et!']
];
const NEW_IDS=NEW_BOXES.map(x=>x[0]);

const hubGrid=document.querySelector('#view-hub .boxes-grid');
if(hubGrid){
  const frag=document.createDocumentFragment();
  NEW_BOXES.forEach(([id,ic,tag,t,d])=>{
    const b=document.createElement('button');b.className='gift-box';
    b.setAttribute('onclick',`openGame('${id}')`);
    b.innerHTML=`<div class="gift-icon">${ic}</div><span class="gift-tag">${tag}</span><h3>${t}</h3><p>${d}</p>`;
    frag.appendChild(b);
  });
  hubGrid.prepend(frag);
}

const cont=document.querySelector('.container');
if(cont){
  cont.insertAdjacentHTML('beforeend',`
  <section id="view-cafe" class="glass hidden"><div class="sec-head"><h2>☕ Doğa'nın Kafe Telaşı</h2><span id="cafe-hud" class="pill-btn active">⏱️ 45sn • Skor: 0</span></div><div id="cafe-body"></div></section>
  <section id="view-starpop" class="glass hidden"><div class="sec-head"><h2>💎 Yıldız Patlatma (PopStar)</h2><div style="display:flex;gap:6px"><span id="pop-hud" class="pill-btn active">Skor: 0</span><button class="pill-btn" onclick="initStarPop()">🔄 Yeni</button></div></div><div id="pop-body"></div></section>
  <section id="view-simon" class="glass hidden"><div class="sec-head"><h2>🌙 Kozmik Ritim Dizisi</h2><span id="simon-hud" class="pill-btn active">Tur: 1</span></div><div id="simon-body"></div></section>
  <section id="view-whack" class="glass hidden"><div class="sec-head"><h2>🐾 Pati & Pasta Yakala</h2><span id="whack-hud" class="pill-btn active">⏱️ 30sn • Skor: 0</span></div><div id="whack-body"></div></section>
  <section id="view-coopfrp" class="glass hidden"><div class="sec-head"><h2>🎲 Çift FRP'si + Bot (d20 • 100 Seçim)</h2><div style="display:flex;gap:6px"><span id="cfrp-badge" class="pill-btn active hidden">Tur: 1/100</span><button class="pill-btn active" onclick="showCoopFrpMenu()">📚 Hikayeler</button></div></div><div id="cfrp-body"></div></section>
  <section id="view-coupledec" class="glass hidden"><div class="sec-head"><h2>💑 Bizim Hayal Günümüz (Doğa & Fatih)</h2><span id="cdec-step" class="pill-btn active">1 / 16</span></div><div id="cdec-body"></div></section>
  <section id="view-farm" class="glass hidden"><div class="sec-head"><h2>🌾 Fatih & Doğa Mini Çiftliği</h2><span id="farm-stat" class="pill-btn active">🪙 80 • Lv.1</span></div><div id="farm-body"></div></section>
  <section id="view-psyquiz" class="glass hidden"><div class="sec-head"><h2>🧠 Psikoloji & Genel Kültür</h2><span id="psy-score" class="pill-btn active">Skor: 0</span></div><div class="cat-bar" id="psy-cats"></div><div id="psy-body"></div></section>
  <section id="view-capitals" class="glass hidden"><div class="sec-head"><h2>🌍 Ülkeler & Başkentler</h2><span id="cap-score" class="pill-btn active">Seri: 0</span></div><div id="cap-body"></div></section>
  <section id="view-math" class="glass hidden"><div class="sec-head"><h2>⚡ Hızlı Matematik Sprinti</h2><span id="math-hud" class="pill-btn active">Tempo Seç</span></div><div id="math-body"></div></section>
  <section id="view-engquiz" class="glass hidden"><div class="sec-head"><h2>🇬🇧 English Mini Trivia</h2><span id="eng-score" class="pill-btn active">Skor: 0</span></div><div id="eng-body"></div></section>
  <section id="view-dequiz" class="glass hidden"><div class="sec-head"><h2>🇩🇪 Basit Almanca (A1–A2)</h2><span id="de-score" class="pill-btn active">Skor: 0</span></div><div id="de-body"></div></section>
  <section id="view-colortest" class="glass hidden"><div class="sec-head"><h2>🎨 Renk Tonu Avcısı</h2><span id="col-lvl" class="pill-btn active">Seviye: 1 / 15</span></div><div id="col-body"></div></section>
  `);
}

let mathT=null,cafeT=null,whackT=null,whackSpawnT=null,simonTimers=[];
function stopAllExtras(){
  clearInterval(mathT);clearInterval(cafeT);clearInterval(whackT);clearTimeout(whackSpawnT);
  simonTimers.forEach(t=>clearTimeout(t));simonTimers=[];
}
const _origGoHub=window.goHub;
window.goHub=function(){
  stopAllExtras();
  document.querySelectorAll('.container > section').forEach(s=>s.classList.add('hidden'));
  if(typeof _origGoHub==='function')_origGoHub();
  else{const h=document.getElementById('view-hub');if(h)h.classList.remove('hidden');}
};
const _origOpen=window.openGame;
window.openGame=function(n){
  stopAllExtras();
  document.querySelectorAll('.container > section').forEach(s=>s.classList.add('hidden'));
  if(NEW_IDS.includes(n)){
    const el=document.getElementById('view-'+n);if(el)el.classList.remove('hidden');
    const hb=document.getElementById('homeBtn');if(hb)hb.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'smooth'});
  } else if(typeof _origOpen==='function'){
    _origOpen(n);
  }
  if(n==='cafe')window.showCafeMenu();
  if(n==='starpop')window.initStarPop();
  if(n==='simon')window.showSimonMenu();
  if(n==='whack')window.showWhackMenu();
  if(n==='coopfrp')window.showCoopFrpMenu();
  if(n==='coupledec')window.initCoupleDec();
  if(n==='farm')window.initFarm();
  if(n==='psyquiz')window.initPsyQuiz();
  if(n==='capitals')window.initCapitals();
  if(n==='math')window.showMathMenu();
  if(n==='engquiz')window.initEngQuiz();
  if(n==='dequiz')window.initDeQuiz();
  if(n==='colortest')window.initColorTest();
};

/* ===== YENİ OYUN 1: ☕ DOĞA'NIN KAFE TELAŞI (45sn + KOMBO) ===== */
const CAFE_ITEMS=[{ic:"☕",n:"Latte"},{ic:"🍵",n:"Çay"},{ic:"🥐",n:"Kruvasan"},{ic:"🧁",n:"Cupcake"},{ic:"🍓",n:"Çilek Tart"},{ic:"🧋",n:"Bubble Tea"}];
const CAFE_GUESTS=["🐱 Mırmır Kedi","🦊 Süslü Tilki","🐰 Pamuk Tavşan","🐻 Bal Ayı","🦋 Mor Kelebek","👑 Doğum Günü Misafiri"];
let cafeLeft=45,cafeScore=0,cafeCombo=0,cafeServed=0,cafeOrder=[],cafeDone=[],cafeGuest="";
window.showCafeMenu=function(){
  clearInterval(cafeT);
  document.getElementById('cafe-hud').textContent=`Rekor: ${getRec('cafe')}`;
  document.getElementById('cafe-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><div style="font-size:2.4rem;margin-bottom:6px">☕🧁🍓</div><h3>Doğa'nın Kafe Telaşı'na Hoş Geldin!</h3><p style="color:var(--muted);margin:8px 0 14px">Gelen sevimli müşterilerin istediği 2–4 ürünü aşağıdaki tezgâhtan hızla seç! Her kusursuz sipariş komboyu katlar ve <strong>+2 saniye</strong> ekler.</p><div style="margin-bottom:14px"><span class="rec-badge">🏆 Kişisel Rekorun: ${getRec('cafe')} Puan</span></div><button class="primary-btn" style="max-width:250px" onclick="startCafe()">☕ Dükkanı Aç!</button></div>`;
};
window.startCafe=function(){
  clearInterval(cafeT);cafeLeft=45;cafeScore=0;cafeCombo=0;cafeServed=0;nextCafeOrder();
  cafeT=setInterval(()=>{
    if(document.getElementById('view-cafe').classList.contains('hidden')){clearInterval(cafeT);return;}
    cafeLeft--;if(cafeLeft<=0){clearInterval(cafeT);finishCafe();}else updateCafeHud();
  },1000);
};
function nextCafeOrder(){
  const sz=cafeServed<3?2:(cafeServed<8?3:4);
  cafeOrder=Array.from({length:sz},()=>Math.floor(Math.random()*CAFE_ITEMS.length));
  cafeDone=Array(sz).fill(false);
  cafeGuest=CAFE_GUESTS[Math.floor(Math.random()*CAFE_GUESTS.length)];
  renderCafe();
}
function updateCafeHud(){document.getElementById('cafe-hud').textContent=`⏱️ ${cafeLeft}sn • Skor: ${cafeScore} (x${cafeCombo+1})`;}
function renderCafe(){
  updateCafeHud();
  const chips=cafeOrder.map((id,i)=>`<div class="cafe-chip ${cafeDone[i]?'done':''}">${CAFE_ITEMS[id].ic}</div>`).join('');
  const menu=CAFE_ITEMS.map((it,i)=>`<button class="cafe-btn" onclick="pickCafeItem(${i})"><span>${it.ic}</span>${it.n}</button>`).join('');
  document.getElementById('cafe-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><div class="dilemma-source">${cafeGuest} Sipariş Verdi (Servis: ${cafeServed})</div><div class="cafe-order">${chips}</div><div style="font-size:.8rem;color:var(--muted)">İstenen ürünlere tezgâhtan sırasız dokun!</div><div class="cafe-menu">${menu}</div></div>`;
}
window.pickCafeItem=function(id){
  const idx=cafeOrder.findIndex((x,i)=>x===id&&!cafeDone[i]);
  if(idx>=0){
    cafeDone[idx]=true;
    if(cafeDone.every(Boolean)){
      cafeServed++;cafeCombo++;cafeScore+=20+cafeCombo*10;cafeLeft=Math.min(60,cafeLeft+2);
      if(cafeCombo%3===0)safePraise(`☕ ${cafeCombo}x Barista Kombosu! +2sn!`);
      nextCafeOrder();
    } else renderCafe();
  } else {
    cafeCombo=0;safePraise("Yanlış ürün! Kombo sıfırlandı 😅");renderCafe();
  }
};
function finishCafe(){
  const isNew=setRec('cafe',cafeScore);
  document.getElementById('cafe-hud').textContent=`Rekor: ${getRec('cafe')}`;
  document.getElementById('cafe-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><h3>☕ Gün Sonu Kasa Özeti!</h3><p style="margin:8px 0"><strong>${cafeServed} müşteri</strong> ağırladın • Skorun: <strong style="color:var(--gold);font-size:1.25rem">${cafeScore}</strong></p>${isNew?'<div style="color:var(--green);font-weight:800;margin-bottom:8px">🏆 YENİ KİŞİSEL REKOR!</div>':`<div class="rec-badge">Rekor: ${getRec('cafe')} Puan</div>`}</div>${safeReward('startCafe()')}`;
  safePraise(isNew?"🏆 Kafe'de YENİ REKOR kırdın bebeğim!":"☕ Harika servis Doğa!");
}

/* ===== YENİ OYUN 2: 💎 YILDIZ PATLATMA (POPSTAR 8x8) ===== */
const POP_ICONS=[["🍓","rgba(255,92,119,.28)"],["🌸","rgba(255,122,162,.28)"],["⭐","rgba(246,196,83,.28)"],["💎","rgba(84,160,255,.28)"],["🦋","rgba(165,123,255,.28)"]];
let popGrid=[],popScore=0,popMoves=0,popOver=false;
window.initStarPop=function(){
  popGrid=Array.from({length:8},()=>Array.from({length:8},()=>Math.floor(Math.random()*5)));
  popScore=0;popMoves=0;popOver=false;renderStarPop();
};
function getPopGroup(r,c){
  const v=popGrid[r][c];if(v===-1)return[];
  const vis=new Set(),st=[[r,c]],grp=[];
  while(st.length){
    const[cr,cc]=st.pop(),k=cr+','+cc;if(vis.has(k))continue;vis.add(k);grp.push([cr,cc]);
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const nr=cr+dr,nc=cc+dc;if(nr>=0&&nr<8&&nc>=0&&nc<8&&popGrid[nr][nc]===v&&!vis.has(nr+','+nc))st.push([nr,nc]);});
  }
  return grp;
}
function hasAnyPopMove(){
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const v=popGrid[r][c];if(v===-1)continue;if((r+1<8&&popGrid[r+1][c]===v)||(c+1<8&&popGrid[r][c+1]===v))return true;}
  return false;
}
window.clickPop=function(r,c){
  if(popOver)return;
  const grp=getPopGroup(r,c);
  if(grp.length<2){safePraise("Yan yana en az 2 aynı simgeye dokun!");return;}
  grp.forEach(([gr,gc])=>popGrid[gr][gc]=-1);
  const pts=grp.length*grp.length*5;popScore+=pts;popMoves++;
  if(grp.length>=6)safePraise(`💥 DEV PATLAMA! ${grp.length} taş → +${pts} puan!`);
  // Yerçekimi (aşağı düşür)
  for(let col=0;col<8;col++){
    const vals=[];for(let row=7;row>=0;row--)if(popGrid[row][col]!==-1)vals.push(popGrid[row][col]);
    for(let row=7,i=0;row>=0;row--,i++)popGrid[row][col]=i<vals.length?vals[i]:-1;
  }
  // Boş sütunları sola kaydır
  let cols=[];for(let col=0;col<8;col++){if(popGrid[7][col]!==-1)cols.push(col);}
  const nextG=Array.from({length:8},()=>Array(8).fill(-1));
  cols.forEach((oldC,newC)=>{for(let row=0;row<8;row++)nextG[row][newC]=popGrid[row][oldC];});
  popGrid=nextG;
  if(!hasAnyPopMove()){
    popOver=true;
    let left=0;for(let row=0;row<8;row++)for(let col=0;col<8;col++)if(popGrid[row][col]!==-1)left++;
    const bonus=left<10?(10-left)*40:0;popScore+=bonus;
    setRec('starpop',popScore);
    safePraise(`💎 Oyun Bitti! Kalan ${left} taş (+${bonus} bonus)`);
  }
  renderStarPop();
};
function renderStarPop(){
  document.getElementById('pop-hud').textContent=`Skor: ${popScore} • Rekor: ${getRec('starpop')}`;
  const cells=[];
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const v=popGrid[r][c];
    if(v===-1)cells.push(`<div class="pop-cell pop-empty"></div>`);
    else cells.push(`<div class="pop-cell" style="background:${POP_ICONS[v][1]}" onclick="clickPop(${r},${c})">${POP_ICONS[v][0]}</div>`);
  }
  const endH=popOver?`<div class="dilemma-card" style="text-align:center;margin-top:10px"><h3>💎 Tahta Tamamlandı!</h3><p>Final Skorun: <strong style="color:var(--gold)">${popScore}</strong> • Rekorun: <strong>${getRec('starpop')}</strong></p></div>${safeReward('initStarPop()')}`:'';
  document.getElementById('pop-body').innerHTML=`<p style="text-align:center;color:var(--muted);font-size:.83rem">Büyük gruplar oluşturup tek hamlede patlat (6 taş = 180 puan, 10 taş = 500 puan!)</p><div class="pop-grid">${cells.join('')}</div>${endH}`;
}

/* ===== YENİ OYUN 3: 🌙 KOZMİK RİTİM DİZİSİ (SIMON SAYS) ===== */
const SIMON_PADS=[{ic:"🌸",bg:"#c43b79",hz:329.63},{ic:"⭐",bg:"#d99b1e",hz:440},{ic:"🌙",bg:"#6c47d9",hz:523.25},{ic:"💎",bg:"#218c74",hz:659.25}];
let simonSeq=[],simonPos=0,simonLock=true,simonCtx=null;
function beepSimon(hz){
  try{if(!simonCtx)simonCtx=new(window.AudioContext||window.webkitAudioContext)();const o=simonCtx.createOscillator(),g=simonCtx.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.07,simonCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,simonCtx.currentTime+.26);o.connect(g);g.connect(simonCtx.destination);o.start();o.stop(simonCtx.currentTime+.26);}catch(e){}
}
window.showSimonMenu=function(){
  simonTimers.forEach(t=>clearTimeout(t));simonTimers=[];
  document.getElementById('simon-hud').textContent=`Rekor: Tur ${getRec('simon')}`;
  document.getElementById('simon-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><div style="font-size:2.3rem;margin-bottom:6px">🌸⭐🌙💎</div><h3>Kozmik Ritim Dizisi</h3><p style="color:var(--muted);margin:8px 0 14px">Işıklı taşların yandığı sırayı ezberle ve aynı sırayla dokun! Her tur dizi 1 adım uzar. <strong>8. tura ulaşırsan</strong> özel ödül açılır!</p><div style="margin-bottom:14px"><span class="rec-badge">🏆 En Yüksek Turun: ${getRec('simon')}</span></div><button class="primary-btn" style="max-width:240px" onclick="startSimon()">🌙 Başla!</button></div>`;
};
window.startSimon=function(){simonSeq=[];simonPos=0;simonLock=true;renderSimonBoard("İzle ve sırayı aklında tut...");nextSimonRound();};
function renderSimonBoard(msg,extra=""){
  document.getElementById('simon-hud').textContent=`Tur: ${simonSeq.length||1} • Rekor: ${getRec('simon')}`;
  document.getElementById('simon-body').innerHTML=`<p id="simon-msg" style="text-align:center;color:var(--gold);font-weight:700;margin-bottom:8px">${msg}</p><div class="simon-grid">${SIMON_PADS.map((p,i)=>`<div id="spad-${i}" class="simon-pad" style="background:${p.bg}" onclick="tapSimon(${i})">${p.ic}</div>`).join('')}</div>${extra}`;
}
function flashPad(i,dur){
  const el=document.getElementById('spad-'+i);if(!el)return;
  el.classList.add('lit');beepSimon(SIMON_PADS[i].hz);
  simonTimers.push(setTimeout(()=>{const e2=document.getElementById('spad-'+i);if(e2)e2.classList.remove('lit');},dur));
}
function nextSimonRound(){
  simonLock=true;simonPos=0;simonSeq.push(Math.floor(Math.random()*4));
  renderSimonBoard(`Tur ${simonSeq.length}: İzle...`);
  const gap=Math.max(360,640-simonSeq.length*22);
  simonSeq.forEach((pad,idx)=>{simonTimers.push(setTimeout(()=>flashPad(pad,Math.round(gap*.6)),500+idx*gap));});
  simonTimers.push(setTimeout(()=>{simonLock=false;const m=document.getElementById('simon-msg');if(m)m.textContent=`Sıra Sende! (${simonSeq.length} adım)`;},550+simonSeq.length*gap));
}
window.tapSimon=function(i){
  if(simonLock)return;
  flashPad(i,220);
  if(i===simonSeq[simonPos]){
    simonPos++;
    if(simonPos>=simonSeq.length){
      simonLock=true;setRec('simon',simonSeq.length);
      if(simonSeq.length===8)safePraise("🌙 8. TUR! Süper hafıza bebeğim!");else if(simonSeq.length%3===0)safePraise();
      simonTimers.push(setTimeout(nextSimonRound,700));
    }
  } else {
    simonLock=true;const reached=Math.max(0,simonSeq.length-1);const isNew=setRec('simon',reached);
    const rew=reached>=8?safeReward('startSimon()'):`<div class="action-row"><button class="primary-btn" style="max-width:240px" onclick="startSimon()">🔄 Tekrar Dene</button></div>`;
    renderSimonBoard(`💥 Yanlış taş! ${reached}. tura kadar geldin! ${isNew?'🏆 YENİ REKOR!':''}`,rew);
    safePraise("Çok yakındı, bir el daha dene! 🌙");
  }
};

/* ===== YENİ OYUN 4: 🐾 PATİ & PASTA YAKALA (30sn REFLEKS) ===== */
let whLeft=30,whScore=0,whCombo=0,whActive=-1,whType=null,whHit=false;
window.showWhackMenu=function(){
  clearInterval(whackT);clearTimeout(whackSpawnT);
  document.getElementById('whack-hud').textContent=`Rekor: ${getRec('whack')}`;
  document.getElementById('whack-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><div style="font-size:2.3rem;margin-bottom:6px">🐱🎂👑🌵</div><h3>Pati & Pasta Yakala!</h3><p style="color:var(--muted);margin:8px 0 14px">30 saniyede beliren tatlı simgeleri yakala: 💛 (+10), 🐱 (+15), 🎂 (+25), 👑 (+40). <strong>🌵 Kaktüse dokunma</strong> (-15 & kombo biter)!</p><div style="margin-bottom:14px"><span class="rec-badge">🏆 Kişisel Rekorun: ${getRec('whack')} Puan</span></div><button class="primary-btn" style="max-width:240px" onclick="startWhack()">🐾 Başla!</button></div>`;
};
window.startWhack=function(){
  clearInterval(whackT);clearTimeout(whackSpawnT);
  whLeft=30;whScore=0;whCombo=0;whActive=-1;renderWhackGrid();spawnWhack();
  whackT=setInterval(()=>{
    if(document.getElementById('view-whack').classList.contains('hidden')){clearInterval(whackT);clearTimeout(whackSpawnT);return;}
    whLeft--;if(whLeft<=0){clearInterval(whackT);clearTimeout(whackSpawnT);finishWhack();}else updateWhackHud();
  },1000);
};
function updateWhackHud(){document.getElementById('whack-hud').textContent=`⏱️ ${whLeft}sn • Skor: ${whScore} (x${whCombo+1})`;}
function renderWhackGrid(){
  updateWhackHud();
  document.getElementById('whack-body').innerHTML=`<div class="whack-grid">${Array.from({length:9},(_,i)=>{
    const isOn=i===whActive;
    const cls=isOn?(whType.bad?'bad':'active'):'';
    return `<div class="whack-hole ${cls}" onclick="hitWhack(${i})">${isOn?whType.ic:''}</div>`;
  }).join('')}</div><div style="text-align:center;font-size:.82rem;color:var(--muted)">Hızlı ol! Süre azaldıkça tempo artıyor!</div>`;
}
function spawnWhack(){
  if(whLeft<=0)return;
  whHit=false;whActive=Math.floor(Math.random()*9);
  const r=Math.random();
  whType=r<.18?{ic:"🌵",pts:-15,bad:true}:(r<.28?{ic:"👑",pts:40,bad:false}:(r<.50?{ic:"🎂",pts:25,bad:false}:(r<.76?{ic:"🐱",pts:15,bad:false}:{ic:"💛",pts:10,bad:false})));
  renderWhackGrid();
  const ms=Math.max(480,860-(30-whLeft)*12);
  whackSpawnT=setTimeout(spawnWhack,ms);
}
window.hitWhack=function(i){
  if(i!==whActive||whHit)return;
  whHit=true;
  if(whType.bad){whScore=Math.max(0,whScore+whType.pts);whCombo=0;safePraise("🌵 Ay! Kaktüse dokundun!");}
  else{whCombo++;whScore+=whType.pts+Math.min(20,whCombo*2);if(whCombo%6===0)safePraise(`🐾 ${whCombo}x Refleks Serisi!`);}
  whActive=-1;renderWhackGrid();
};
function finishWhack(){
  whActive=-1;const isNew=setRec('whack',whScore);
  document.getElementById('whack-hud').textContent=`Rekor: ${getRec('whack')}`;
  document.getElementById('whack-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><h3>🐾 Süre Doldu!</h3><p style="margin:8px 0">Final Skorun: <strong style="color:var(--gold);font-size:1.3rem">${whScore}</strong></p>${isNew?'<div style="color:var(--green);font-weight:800;margin-bottom:8px">🏆 YENİ KİŞİSEL REKOR!</div>':`<div class="rec-badge">Rekor: ${getRec('whack')} Puan</div>`}</div>${safeReward('startWhack()')}`;
  safePraise(isNew?"🏆 Reflekslerde YENİ REKOR!":"🐾 Süper hız Doğa!");
}

/* ===== 2. DİNAMİK FATİH & DOĞA MİNİ ÇİFTLİĞİ ===== */
const CROPS=[{id:0,n:"Buğday",ic:"🌾",cost:10,sell:24,sec:4},{id:1,n:"Çilek",ic:"🍓",cost:20,sell:50,sec:6},{id:2,n:"Lavanta",ic:"💜",cost:35,sell:88,sec:8},{id:3,n:"Çay",ic:"🍵",cost:50,sell:128,sec:10},{id:4,n:"Ayçiçeği",ic:"🌻",cost:75,sell:190,sec:12},{id:5,n:"Lale",ic:"🌷",cost:110,sell:280,sec:14},{id:6,n:"Altın Böğürtlen",ic:"🫐",cost:160,sell:420,sec:16}];
const ANIMALS=[{n:"Van Kedisi",ic:"🐱",cost:80,bonus:28,cd:10,prod:"Şans Patisi"},{n:"Çiftlik Tavuğu",ic:"🐔",cost:130,bonus:45,cd:13,prod:"Organik Yumurta"},{n:"Mutlu İnek",ic:"🐄",cost:210,bonus:75,cd:16,prod:"Taze Süt"},{n:"Arı Kovanı",ic:"🐝",cost:320,bonus:125,cd:18,prod:"Çiçek Balı"}];
const WEATHERS=[{n:"☀️ Güneşli",desc:"Standart büyüme ve huzurlu çiftlik havası",spd:1,mult:1},{n:"🌧️ Bereketli Yağmur",desc:"Ekinler otomatik 2x hızlı büyür!",spd:2,mult:1},{n:"✨ Altın Rüzgar",desc:"Tüm hasat satışları +%50 kazandırır!",spd:1.2,mult:1.5}];
const ORDER_NAMES=["☕ Doğa'nın Kahve Köşesi","🎂 4 Aralık Pastanesi","💐 Sahil Çiçekçisi","🍵 Sabah Kahvaltıcısı","🏡 Komşu Çiftlik"];
let farm=null,farmTimer=null,selCrop=0;
function saveFarm(){try{localStorage.setItem('df_farm_v2',JSON.stringify(farm));}catch(e){}}
function makeOrder(lvl){const maxC=Math.min(CROPS.length-1,lvl+1),c1=Math.floor(Math.random()*(maxC+1));let c2=Math.floor(Math.random()*(maxC+1));if(c2===c1)c2=(c1+1)%(maxC+1);const q1=Math.floor(Math.random()*2)+1,q2=1;return{title:ORDER_NAMES[Math.floor(Math.random()*ORDER_NAMES.length)],reqs:[{cid:c1,qty:q1},{cid:c2,qty:q2}],rew:Math.round((CROPS[c1].sell*q1+CROPS[c2].sell*q2)*1.35)};}
function defaultFarm(){return{coins:80,lvl:1,hearts:0,sprinkler:false,weather:0,wTick:25,plots:Array(9).fill(null),animals:[false,false,false,false],aCd:[0,0,0,0],stock:Array(CROPS.length).fill(0),order:makeOrder(1),won:false};}
window.initFarm=function(){
  if(!farm){try{const sv=JSON.parse(localStorage.getItem('df_farm_v2'));if(sv&&Array.isArray(sv.plots)&&Array.isArray(sv.stock))farm=sv;}catch(e){}if(!farm)farm=defaultFarm();if(farm.stock.length<CROPS.length)while(farm.stock.length<CROPS.length)farm.stock.push(0);if(!farm.order)farm.order=makeOrder(farm.lvl);}
  if(!farmTimer)farmTimer=setInterval(()=>{if(!farm||document.getElementById('view-farm').classList.contains('hidden'))return;const w=WEATHERS[farm.weather||0],rate=w.spd*(farm.sprinkler?1.45:1);farm.plots.forEach(p=>{if(p&&p.prog<100)p.prog=Math.min(100,p.prog+(100/CROPS[p.cid].sec)*rate);});for(let i=0;i<ANIMALS.length;i++)if(farm.animals[i]&&farm.aCd[i]>0)farm.aCd[i]--;farm.wTick--;if(farm.wTick<=0){farm.weather=(farm.weather+1)%WEATHERS.length;farm.wTick=25;}saveFarm();renderFarm();},1000);
  renderFarm();
};
window.selectCrop=function(i){selCrop=i;renderFarm();};
window.clickPlot=function(i){const p=farm.plots[i];if(!p){const c=CROPS[selCrop];if(farm.coins<c.cost){safePraise(`${c.n} için ${c.cost} 🪙 gerek!`);return;}farm.coins-=c.cost;farm.plots[i]={cid:selCrop,prog:5};}else if(p.prog>=100){const c=CROPS[p.cid],earn=Math.round(c.sell*WEATHERS[farm.weather||0].mult);farm.coins+=earn;farm.hearts+=2;farm.stock[p.cid]=(farm.stock[p.cid]||0)+1;farm.plots[i]=null;safePraise(`${c.ic} ${c.n} hasat edildi! +${earn} 🪙`);}else p.prog=Math.min(100,p.prog+38);saveFarm();renderFarm();};
window.waterAllPlots=function(){let cnt=0;farm.plots.forEach(p=>{if(p&&p.prog<100){p.prog=Math.min(100,p.prog+35);cnt++;}});safePraise(cnt?`💧 ${cnt} tarla sulandı!`:"Önce tohum ek!");saveFarm();renderFarm();};
window.harvestAllPlots=function(){let cnt=0,tot=0;const mult=WEATHERS[farm.weather||0].mult;farm.plots.forEach((p,i)=>{if(p&&p.prog>=100){const c=CROPS[p.cid],earn=Math.round(c.sell*mult);farm.coins+=earn;farm.hearts+=2;farm.stock[p.cid]=(farm.stock[p.cid]||0)+1;farm.plots[i]=null;cnt++;tot+=earn;}});safePraise(cnt?`🧺 ${cnt} ekin toplandı! +${tot} 🪙`:"Hazır ekin yok!");saveFarm();renderFarm();};
window.useFertilizer=function(){if(!farm.plots.some(p=>p&&p.prog<100)){safePraise("Gübrelenecek ekin yok!");return;}if(farm.coins<35){safePraise("35 🪙 gerek!");return;}farm.coins-=35;farm.plots.forEach(p=>{if(p)p.prog=100;});safePraise("⚡ Tüm ekinler olgunlaştı!");saveFarm();renderFarm();};
window.buySprinkler=function(){if(farm.sprinkler||farm.coins<150){safePraise("150 🪙 gerek!");return;}farm.coins-=150;farm.sprinkler=true;safePraise("🚿 Otomatik Fıskiye kuruldu!");saveFarm();renderFarm();};
window.animalAct=function(i){const a=ANIMALS[i];if(!farm.animals[i]){if(farm.coins<a.cost){safePraise(`${a.cost} 🪙 gerek!`);return;}farm.coins-=a.cost;farm.animals[i]=true;farm.aCd[i]=0;safePraise(`${a.ic} ${a.n} katıldı! 💛`);}else if(farm.aCd[i]<=0){farm.coins+=a.bonus;farm.hearts+=3;farm.aCd[i]=a.cd;safePraise(`${a.ic} ${a.prod}! +${a.bonus} 🪙`);}else safePraise(`${farm.aCd[i]}sn sonra hazır!`);saveFarm();renderFarm();};
window.completeOrder=function(){const o=farm.order;if(!o.reqs.every(r=>(farm.stock[r.cid]||0)>=r.qty)){safePraise("Yeterli hasat yok!");return;}o.reqs.forEach(r=>farm.stock[r.cid]-=r.qty);farm.coins+=o.rew;farm.hearts+=10;safePraise(`📦 Sipariş teslim! +${o.rew} 🪙`);farm.order=makeOrder(farm.lvl);saveFarm();renderFarm();};
window.upgradeFarm=function(){const need=farm.lvl*200;if(farm.coins<need){safePraise(`${need} 🪙 gerek!`);return;}farm.coins-=need;farm.lvl++;if(farm.lvl===3&&farm.plots.length<12)farm.plots.push(null,null,null);if(farm.lvl>=5)farm.won=true;safePraise(`🏡 Çiftlik Lv.${farm.lvl}!`);saveFarm();renderFarm();};
window.resetFarm=function(){farm=defaultFarm();selCrop=0;saveFarm();renderFarm();};
function renderFarm(){
  const w=WEATHERS[farm.weather||0],o=farm.order;document.getElementById('farm-stat').textContent=`🪙 ${farm.coins} • ❤️ ${farm.hearts} • Lv.${farm.lvl}/5`;
  const ordOk=o.reqs.every(r=>(farm.stock[r.cid]||0)>=r.qty),ordText=o.reqs.map(r=>`${CROPS[r.cid].ic} ${CROPS[r.cid].n} (${farm.stock[r.cid]||0}/${r.qty})`).join(' + ');
  const topH=`<div class="farm-top"><div class="farm-card"><strong>${w.n} (${farm.wTick}sn)</strong>${w.desc}${farm.sprinkler?' • 🚿 Fıskiye Aktif':''}</div><div class="farm-card"><strong>📦 ${o.title} (+${o.rew} 🪙)</strong>${ordText} ${ordOk?`<button class="pill-btn active" style="margin-top:6px" onclick="completeOrder()">✅ Teslim Et!</button>`:''}</div></div>`;
  const cropsH=CROPS.map((c,i)=>`<button class="pill-btn ${selCrop===i?'active':''}" onclick="selectCrop(${i})">${c.ic} ${c.n} (${c.cost}🪙→${c.sell})</button>`).join('');
  const plotsH=farm.plots.map((p,i)=>!p?`<div class="farm-plot" onclick="clickPlot(${i})"><div style="font-size:1.35rem;opacity:.6">${CROPS[selCrop].ic}</div><div style="font-size:.72rem;color:var(--muted)">Ek (${CROPS[selCrop].cost}🪙)</div></div>`:`<div class="farm-plot ${p.prog>=100?'ready':'growing'}" onclick="clickPlot(${i})"><div style="font-size:1.75rem">${p.prog>=100?CROPS[p.cid].ic:'🌱'}</div><div style="font-size:.7rem;font-weight:700">${p.prog>=100?'Hasat Et!':CROPS[p.cid].n+' %'+Math.round(p.prog)}</div><div class="farm-bar"><div style="width:${Math.round(p.prog)}%"></div></div></div>`).join('');
  const toolsH=`<div class="action-row" style="margin-top:6px"><button class="sec-btn" onclick="waterAllPlots()">💧 Hepsini Sula</button><button class="sec-btn" onclick="harvestAllPlots()">🧺 Hazırları Topla</button><button class="sec-btn" onclick="useFertilizer()">⚡ Gübre (35🪙)</button>${!farm.sprinkler?`<button class="sec-btn" onclick="buySprinkler()">🚿 Otomatik Fıskiye (150🪙)</button>`:''}</div>`;
  const anH=ANIMALS.map((a,i)=>{const own=farm.animals[i],cd=farm.aCd[i]||0;return `<button class="animal-btn ${own&&cd<=0?'ready':''}" onclick="animalAct(${i})">${!own?`${a.ic} ${a.n} (${a.cost}🪙)`:(cd<=0?`${a.ic} ${a.prod}! (+${a.bonus}🪙)`:`${a.ic} ${a.n} (${cd}sn)`)}</button>`;}).join('');
  document.getElementById('farm-body').innerHTML=`${topH}<div class="cat-bar" style="justify-content:center">${cropsH}</div><div class="farm-grid">${plotsH}</div>${toolsH}<div class="action-row">${anH}</div><div class="action-row">${farm.lvl<5?`<button class="primary-btn" style="max-width:300px" onclick="upgradeFarm()">🏡 Çiftliği Büyüt → Lv.${farm.lvl+1} (${farm.lvl*200} 🪙)</button>`:''}<button class="pill-btn" onclick="resetFarm()">🔄 Sıfırla</button></div>${farm.won?safeReward('resetFarm()'):''}`;
}

/* ===== 3. ÇİFT FRP'Sİ + BOT + d20 ZAR (100 SEÇİM x 3 HİKAYE) ===== */
const COOP_STORIES=[
  {id:"winden",title:"⏳ Winden 2026: Zaman Çatlağı",bot:"🐱 Puffy (Zaman Kedisi)",tag:"Bilim Kurgu • 100 Tur",desc:"Doğa, Fatih ve zamanlar arası yürüyen kedi Puffy, 4 Aralık gecesi açılan geçidi kapatmak için 1986'dan 2053'e 100 adımlık bir yolculuğa çıkıyor.",acts:["1. Perde: Yağmurlu Orman","2. Perde: 1986 Kasabası","3. Perde: Saatçinin Atölyesi","4. Perde: 2053 Harabeleri","5. Perde: Köken Köprüsü"],scenes:"Ormandaki demir kapıdan mor bir ışık sızıyor, saatleriniz 22:13'te dondu.|Tünelde 'Başlangıç sondur' yazısı parlıyor.|Yerde 1986 tarihli ıslak bir kaset ve eski harita buldunuz.|Çıkışta kasabadaki tüm arabalar 80'lerden kalma!|Sarı yağmurluklu bir genç şaşkınlıkla bakıp koşmaya başladı.|Eski telefon kulübesi durduk yere çalmaya başladı.|Kafedeki radyoda 4 Aralık 1986 hava durumu okunuyor.|Saatçi vitrininde ikinizin adının kazılı olduğu cep saati var.|Atölyenin arka penceresinden sıcak sarı ışık sızıyor.|Masada eksik dişlili pirinç bir zaman cihazı duruyor.|Sokakta devriye feneri üzerinize çevrildi.|Okul kütüphanesinde 1953 gazete arşivine ulaştınız.|Arşivde kayıp dişlinin eski santral deposunda olduğu yazıyor.|Santral kapısında gece bekçisi çay içiyor.|Depodaki metal varillerin yanından alçak bir uğultu geliyor.|Siyah madde havada damla gibi asılı duruyor.|Yeraltı sığınağında kırmızı iplerle çizilmiş dev soy ağacı buldunuz.|Teypten kendi sesinizle bir uyarı çalıyor.|Yaşlı bir kadın 'Üçüncü dünyayı açarsanız eve dönemezsiniz' diyor.|Ara Sınav: Sığınak kapısı kilitlendi ve geri sayım başladı!|Kilise mahzeninde gizli bir geçit daha keşfettiniz.|Mağarada 2053'e açılan rüzgarlı bir koridor belirdi.|2053'ün yıkık meydanında dronlar devriye geziyor.|Terk edilmiş evde eski bir fotoğraf albümü buldunuz.|Albümün arkasında cihazın son şifresi yazıyor.|Fırtına bastırdı, eski bir tren vagonuna sığındınız.|Vagonda aynı saati arayan iki gezginle karşılaştınız.|Gezginler cihaz karşılığı güvenli geçiş teklif ediyor.|Santral kalıntısında havada dev kara küre dönüyor.|Kürenin çevresinde yağmur damlaları havada asılı.|Cihazın son dişlisini takmak için küreye yaklaşmanız gerek.|Köken dünyasına giden altın ışık köprüsü açıldı!|Büyük Final: Yağmurlu köprüde bir araba hızla viraja giriyor!".split("|"),ends:[{t:"🌟 EFSANE SON: ZAMANIN İKİ MİMARI & PUFFY",p:"100 kararın ardından Doğa'nın sezgisi, Fatih'in planı ve Puffy'nin cesaretiyle köken dünyasındaki kazayı durdurdunuz."},{t:"🌀 GİZEM SONU: PARALEL EVREN GEZGİNLERİ",p:"Geçidi kontrol altına alıp zamanın en güzel anlarını gezen efsane üçlü oldunuz."},{t:"💛 SICAK SON: EVE DÖNÜŞ",p:"Tehlikeleri omuz omuza atlatıp cihazı mühürlediniz."}]},
  {id:"island",title:"⛵ Ege'den Kuzeye: Kayıp Ada Seferi",bot:"🦉 Pusula (Mekanik Baykuş)",tag:"Macera • 100 Tur",desc:"Doğa, Fatih ve mekanik baykuş Pusula, eski bir deniz haritasının peşinde gizemli bir adanın 5 bölgesini 100 hamlede keşfediyor.",acts:["1. Perde: Fırtınalı Koy","2. Perde: Zümrüt Orman","3. Perde: Batık Kalyon","4. Perde: Antik Gözlemevi","5. Perde: Altın Deniz Feneri"],scenes:"Yelkenliniz sisli bir koyda berrak sulara demir attı.|Kumsalda şişe içinde yarısı yırtık harita buldunuz.|Orman girişinde rüzgarla çalan antik taş çanlar var.|Yüksek ağaçta parlayan bronz pusula parçası göründü.|Dereyi geçmek için eski asma köprü gıcırdıyor.|Meraklı bir tilki sürüsü yolunuzu kesti.|Sarmaşıkların arkasında taş bir mağara açıldı.|Mağara duvarında takımyıldızlarıyla çizilmiş bilmece var.|Yeraltı gölünde eski bir sandal bağlı duruyor.|Sandalla geçerken suyun altından yeşil ışık parladı.|Batık bir korsan kalyonunun güvertesine ulaştınız.|Kaptan kamarasında kilitli bir seyir defteri duruyor.|Defterde Antik Gözlemevi'nin şifresi yazılı.|Fırtına yüzünden kalyon tahtaları gıcırdamaya başladı.|Tepede eski taş merdivenler bulutlara yükseliyor.|Başka bir kaşif grubunun kamp kalıntısına rastladınız.|Kalıntıda sıcak çay termosu ve yarım kalmış bir not var.|Gözlemevi kapısında güneş ve ay sembollü iki çark var.|İçeride dev bir pirinç teleskop gökyüzüne çevrilmiş.|Ara Sınav: Çarkları doğru hizalamazsanız kapı kapanacak!|Teleskoptan adanın kuzey ucunda gizli bir koy göründü.|Kuzey patikasında sert deniz rüzgarı esiyor.|Kayalıkların arasında sıcak su kaynağı buldunuz.|Sıcak suyun yanında kristal bir anahtar parlıyor.|Eski taş köprüde bir taş bloğu yerinden oynadı.|Deniz feneri eteklerinde antik bir bahçeye girdiniz.|Heykellerin baktığı yönde gizli merdiven var.|Fenerin birinci katında yüz yıllık haritalar uçuşuyor.|İkinci katta dev aynalar güneş ışığını odaklıyor.|Fenerin tepesinde fırtına bulutları toplanıyor.|Kristal anahtarı yuvasına yerleştirme vakti geldi.|Fener yanarken ufukta kuzey ışıklarını andıran gökkuşağı belirdi.|Büyük Final: Adanın hazinesini mi yoksa haritasını mı dünyayla paylaşacaksınız?".split("|"),ends:[{t:"🏆 EFSANE SON: BÜYÜK KAŞİFLER",p:"100 adımın sonunda Altın Deniz Feneri'ni yaktınız!"},{t:"🦉 GİZEM SONU: ADANIN SIRDAŞLARI",p:"Adanın büyüsünü korumak için haritayı gizli tuttunuz."},{t:"🌊 HUZUR SONU: GÜN BATIMI SEFERİ",p:"Fırtınaları birlikte atlatıp güvertede gün batımını izliyorsunuz."}]},
  {id:"castle",title:"🏰 Sisli Şato: 4 Aralık Balosu",bot:"🕯️ Kontes (Hayalet Rehber)",tag:"Gizem & Fantastik • 100 Tur",desc:"Doğa, Fatih ve şatonun sevimli hayalet rehberi Kontes, 4 Aralık gecesi kaybolan Kraliyet Yıldızı'nı 100 hamlede bulmaya çalışıyor.",acts:["1. Perde: Büyük Salon","2. Perde: Kütüphane Labirenti","3. Perde: Saat Kulesi","4. Perde: Kış Bahçesi","5. Perde: Gece Yarısı Çanı"],scenes:"Şatonun avizesi söndü ve cam fanustaki Kraliyet Yıldızı kayboldu!|Yerde gümüş simli ayak izleri kütüphaneye uzanıyor.|Misafirlerden biri aceleyle balkona çıktı.|Balkonda bordo bir kadife eldiven buldunuz.|Kütüphanenin devasa kapısı kendiliğinden aralandı.|Raflardan birindeki kitap dışarı çıkmış duruyor.|Kitabı çekince gizli bir koridor açıldı!|Koridorda konuşan eski portre sizden bir bilmece istiyor.|Portrenin arkasında şatonun gizli haritası saklı.|Sarmal merdivende mumlar aniden söndü.|Mutfak koridorunda telaşlı baş aşçı ipucu fısıldıyor.|Kilerdeki sandıkta şifreli bir davetiye buldunuz.|Davetiyede 'Saat 12'de Kış Bahçesi'nde buluşalım' yazıyor.|Saat kulesine çıkarken dev dişlilerin sesi yankılanıyor.|Dişlilerin arasına sıkışmış gümüş bir broş parlıyor.|Pencereden bahçede koşan bir gölge gördünüz.|Gölgeyi takip etmek için gizli asansörü çalıştırmalısınız.|Asansör halatı gıcırdıyor, soğukkanlı olmalısınız.|Kış bahçesinin cam kubbesi ay ışığıyla parlıyor.|Ara Sınav: Bahçe labirentinde yollar sürekli yer değiştiriyor!|Labirentin merkezinde donmuş bir çeşme var.|Çeşmenin altında ikinci bir sahte yıldız buldunuz.|Gerçek planın balo orkestrasından çıktığını anladınız.|Orkestra odasında nota kağıtları arasında şifreli notlar var.|Şatonun çatısına çıkan kule kapısı kilitli.|Eski bir şövalye zırhının elinde anahtar duruyor.|Çatıda kar yağmaya başladı, manzara büyüleyici.|Kule saatine sadece dakikalar kaldı!|Sanatçı yıldızı bencil koleksiyoncudan korumak için saklamış.|Sanatçı size gerçek planını anlatıp yardım istiyor.|Koleksiyoncu ve adamları ana salona girdi!|Yıldızı yerine koymak için son dikkat dağıtma hamlesi gerekiyor.|Büyük Final: Saat 00:00 çanı çalmak üzere, son zar kaderi belirleyecek!".split("|"),ends:[{t:"👑 EFSANE SON: 4 ARALIK BALOSUNUN KAHRAMANLARI",p:"Saat tam 00:00'da Kraliyet Yıldızı yeniden parladı!"},{t:"🔍 GİZEM SONU: GÖLGE DEDEKTİFLERİ",p:"Hem yıldızı kurtardınız hem sanatçının sırrını korudunuz."},{t:"✨ MASALSI SON: KAR ALTINDA KUTLAMA",p:"Kış bahçesinde karın yağışını izleyip 27. yaşı kutluyorsunuz."}]}
];
const DO_OPTS=[["Sezgini dinleyip gizli detayı incele (+2 Sezgi)","Sakin ve zarifçe iletişim kur (+2 Karizma)","Cesurca öne çıkıp yolu aç (+1 Şans)"],["Etraftaki küçük ipucunu yakala (+2 Sezgi)","Ortamı yumuşatıp güven kazan (+2 Karizma)","Hızlı ve yaratıcı bir hamle yap (+1 Şans)"]];
const FA_OPTS=[["Durumu analiz edip güvenli plan kur (+2 Analiz)","Risk alıp önden ilerle (+2 Cesaret)","Doğa'nın hamlesini destekle (+1 Bağ)"],["Mekaniği/mantığı çöz (+2 Analiz)","Kalkan olup grubu koru (+2 Cesaret)","Hızlı taktik değişikliği yap (+1 Bağ)"]];
const BOT_MOVES=["Etrafı tarayıp gizli geçidi kontrol ediyor","Grubun moralini yükseltip destek hamlesi yapıyor","Hızlıca öne atılıp dikkati dağıtıyor","Önceki hamlelere göre akıllı bir taktik kuruyor"];
let cfState=null;
function loadCfSave(id){try{return JSON.parse(localStorage.getItem('cf_save_'+id));}catch(e){return null;}}
function saveCfState(){if(cfState)try{localStorage.setItem('cf_save_'+cfState.sid,JSON.stringify(cfState));}catch(e){}}
window.showCoopFrpMenu=function(){
  document.getElementById('cfrp-badge').classList.add('hidden');
  document.getElementById('cfrp-body').innerHTML=`<p style="color:var(--muted);margin-bottom:14px">İki kişilik + Botlu, <strong>d20 zar sistemli</strong> ve <strong>100 kararlı</strong> dev hikaye modu! Kaldığınız yer otomatik kaydedilir.</p><div class="boxes-grid">${COOP_STORIES.map((s,i)=>{const sv=loadCfSave(s.id);return `<button class="gift-box" onclick="startCoopFrp(${i},false)"><span class="gift-tag">${s.tag}</span><h3>${s.title}</h3><p>${s.desc}</p><div style="font-size:.8rem;color:var(--gold);margin-top:4px">Bot Yoldaş: ${s.bot}</div>${sv&&sv.turn<=100?`<div style="margin-top:6px;font-size:.78rem;color:var(--green)">💾 Kayıtlı: Tur ${sv.turn}/100</div>`:''}</button>`;}).join('')}</div>`;
};
window.startCoopFrp=function(idx,reset){
  const s=COOP_STORIES[idx],sv=!reset?loadCfSave(s.id):null;
  cfState=(sv&&sv.turn<=100)?sv:{idx,sid:s.id,turn:1,hp:100,bond:10,gold:20,mystery:0,charms:3,charmOn:false,lastRoll:null,lastTxt:"Macera başlıyor! İlk hamle Doğa'da.",log:[]};
  if(cfState.charms===undefined)cfState.charms=3;
  saveCfState();document.getElementById('cfrp-badge').classList.remove('hidden');renderCoopFrp();
};
window.toggleCharm=function(){if(cfState.charms<=0){safePraise("Şans Tılsımın bitti (her 15 turda +1 yenilenir)!");return;}cfState.charmOn=!cfState.charmOn;renderCoopFrp();};
window.coopAct=function(optIdx){
  const s=COOP_STORIES[cfState.idx],t=cfState.turn,who=t===100?3:(t-1)%3;
  const raw=Math.floor(Math.random()*20)+1;
  let bonus=who===2?(cfState.hp<50?2:1):(optIdx<2?2:1);
  if(cfState.charmOn&&cfState.charms>0){bonus+=4;cfState.charms--;cfState.charmOn=false;}
  const tot=Math.min(20,raw===1?1:(raw===20?20:raw+bonus));
  let tier="",dHp=0,dBond=0,dGold=0,dMys=0;
  if(raw===1){tier="💥 KRİTİK HATA (Nat 1)!";dHp=-8;dBond=1;}else if(tot<=7){tier="😬 Zorlandınız";dHp=-4;dMys=1;}else if(tot<=13){tier="⚖️ Kısmi Başarı";dGold=4;dMys=2;dBond=1;}else if(raw<20){tier="✨ Başarılı Hamle!";dGold=8;dMys=3;dBond=2;dHp=2;}else{tier="👑 KRİTİK BAŞARI (Nat 20)!";dGold=15;dMys=5;dBond=4;dHp=6;safePraise("🎲 NAT 20! Efsane zar!");}
  cfState.hp=Math.max(10,Math.min(100,cfState.hp+dHp));cfState.bond+=dBond;cfState.gold+=dGold;cfState.mystery+=dMys;
  const actor=who===0?"Doğa":(who===1?"Fatih":(who===2?s.bot.split(' ')[1]:"Doğa & Fatih"));
  const actName=who===0?DO_OPTS[t%2][optIdx]:(who===1?FA_OPTS[t%2][optIdx]:(who===2?BOT_MOVES[t%BOT_MOVES.length]:"Büyük Final Hamlesi"));
  cfState.lastRoll={raw,tot,tier};cfState.lastTxt=`${actor}: "${actName}" → Zar: ${raw}${raw>1&&raw<20?' (+'+bonus+')':''} • ${tier}`;
  cfState.log.push(`T${t} ${actor} [🎲${raw}]: ${tier}`);if(cfState.log.length>5)cfState.log.shift();
  cfState.turn++;if(cfState.turn%15===0){cfState.charms++;safePraise("🍀 Yeni Şans Tılsımı kazandınız!");}
  saveCfState();renderCoopFrp();
};
function renderCoopFrp(){
  const s=COOP_STORIES[cfState.idx],t=cfState.turn;
  document.getElementById('cfrp-badge').textContent=`Tur: ${Math.min(t,100)} / 100`;
  const hud=`<div class="frp-hud"><span class="frp-stat">❤️ Can: ${cfState.hp}</span><span class="frp-stat">💛 Bağ: ${cfState.bond}</span><span class="frp-stat">🪙 Altın: ${cfState.gold}</span><span class="frp-stat">🔍 Gizem: ${cfState.mystery}</span><button class="pill-btn ${cfState.charmOn?'active':''}" onclick="toggleCharm()">🍀 Tılsım (+4): ${cfState.charms}</button></div>`;
  const rollH=cfState.lastRoll?`<div style="text-align:center;margin-bottom:10px"><div class="d20-box ${cfState.lastRoll.raw===20?'d20-crit':(cfState.lastRoll.raw===1?'d20-fail':'')}">🎲 ${cfState.lastRoll.raw}</div><div style="font-size:.86rem;color:var(--gold);font-weight:700">${cfState.lastTxt}</div></div>`:'';
  const logH=cfState.log.length?`<div class="frp-log">${cfState.log.slice(-3).join('<br>')}</div>`:'';
  if(t>100){const end=s.ends[cfState.bond>=cfState.mystery?0:(cfState.mystery>=160?1:2)];document.getElementById('cfrp-body').innerHTML=`<h3 style="color:var(--gold);margin-bottom:8px">${s.title}</h3>${hud}${rollH}<div class="frp-ending-box"><h3>${end.t}</h3><p>${end.p}</p></div>${safeReward(`startCoopFrp(${cfState.idx},true)`)}`;safePraise("🏆 100 Turluk Çift FRP'si tamamlandı!");return;}
  const act=s.acts[Math.min(Math.floor((t-1)/20),4)],scIdx=Math.min(Math.floor((t-1)/3),s.scenes.length-1),who=t===100?3:(t-1)%3;
  let pill='',btns='';
  if(who===0){pill=`<span class="turn-pill turn-doga">🌸 Sıra Doğa'da • Karar Ver & d20 At</span>`;btns=`<div class="dilemma-choices">${DO_OPTS[t%2].map((o,i)=>`<button class="choice-card" onclick="coopAct(${i})"><strong>${String.fromCharCode(65+i)})</strong> ${o}</button>`).join('')}</div>`;}
  else if(who===1){pill=`<span class="turn-pill turn-fatih">🛡️ Sıra Fatih'te • Karar Ver & d20 At</span>`;btns=`<div class="dilemma-choices">${FA_OPTS[t%2].map((o,i)=>`<button class="choice-card" onclick="coopAct(${i})"><strong>${String.fromCharCode(65+i)})</strong> ${o}</button>`).join('')}</div>`;}
  else if(who===2){const bt=cfState.hp<55?"Canınız azaldığı için savunma hamlesi planlıyor.":"Önceki hamlelerinizi destekleyecek akıllı bir taktik seçti.";pill=`<span class="turn-pill turn-bot">🤖 Sıra Bot'ta (${s.bot})</span>`;btns=`<div style="text-align:center"><p style="font-size:.9rem;color:#caffea;margin-bottom:12px">${s.bot}: <em>"${bt}"</em></p><button class="primary-btn" style="max-width:280px" onclick="coopAct(0)">🎲 Bot Hamlesini Yapsın & d20 Atsın</button></div>`;}
  else{pill=`<span class="turn-pill turn-doga">🌟 100. TUR: BÜYÜK ORTAK FİNAL ZARI!</span>`;btns=`<div style="text-align:center"><button class="primary-btn" style="max-width:300px" onclick="coopAct(0)">🎲 Doğa & Fatih Birlikte Son d20'yi At!</button></div>`;}
  document.getElementById('cfrp-body').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px"><h3 style="color:var(--gold)">${s.title}</h3><button class="pill-btn" onclick="startCoopFrp(${cfState.idx},true)">🔄 Sıfırla</button></div><div style="font-size:.82rem;color:var(--pink);font-weight:700;margin-bottom:8px">${act} • Sahne ${scIdx+1}/33</div>${hud}${rollH}<div class="frp-story">${pill}<br>${s.scenes[scIdx]}</div>${btns}${logH}`;
}

/* ===== 4. BİZİM HAYAL GÜNÜMÜZ (İKİ KİŞİLİK) ===== */
const CDEC_Q="Sabah Kahvaltısı~Serpme kahvaltı & çay~Deniz kenarında simit & kahve~Evde birlikte pankek|Hafta Sonu Rotası~İzmir Alsancak sahil akşamı~Karadeniz'de sisli yayla evi~Boğaz kenarı müze & kahve|Hayal Yurt Dışı Rotası~Tokyo sokakları & sakura~Roma & Venedik turu~Norveç'te Kuzey Işıkları|Evcil Hayvanımız~Mavi-kehribar gözlü Van Kedisi~Tatlı bir Golden yavrusu~İkisi birden, ev şenlensin!|Gece Dizi / Film Modu~Kafa yoran gizemli dizi~Sıcacık romantik komedi~Eski klasikler & mısır keyfi|Salonun Tarzı~Sıcak ahşap, kitaplık ve sarı ışık~Modern minimal ve ferah~Loş ışık + dev sinema köşesi|Gece 02.00 Acıkması~Sıcak tost & demli çay~Dışarıdan tatlı / waffle~Mutfağa girip makarna yapmak|Tatil Temposu~Her köşeyi gezen keşif tatili~Şezlongda kitap & tam dinlenme~Yarı keşif yarı tembellik|Yağmurlu Pazar Günü~Battaniye altında oyun maratonu~Şemsiyeyi alıp yağmurda yürümek~Kahvecide cam kenarı izlemek|Ortak Hobi~Birlikte yemek & tatlı denemek~İki kişilik masa/PC oyunları~Fotoğrafçılık & seyahat günlüğü|Müzik Atmosferi~Nostaljik 80'ler & Nena~Türkçe akustik & sakin parçalar~Film müzikleri & lo-fi|Akşam Yemeği~Şık bir restoranda özel gece~Evde mum ışığında kendi yemeğimiz~Sokak lezzetleri turu|Balkon / Teras Hayali~Çiçekler ve hamaklı küçük bahçe~Deniz gören iki sandalye & çay~Yıldızları izlemelik teleskop köşesi|Sürpriz Tarzı~El yazısı mektup & küçük hediye~Habersiz uçak bileti~Emek verilmiş özel bir site/kitap|Barışma Yöntemi~Sarılarak her şeyi sıfırlamak~Komik bir şaka yapıp güldürmek~Uzun uzun konuşup tatlıya bağlamak|10 Yıl Sonra Bugün~Kendi bahçeli evimizde kutlama~Yurt dışında hayal şehirde kutlama~İlk günkü gibi yan yana gülerek".split("|").map(x=>x.split("~"));
let cdIdx=0,cdTurn=0,cdDogaPick=null,cdMatches=0,cdLog=[];
window.initCoupleDec=function(){cdIdx=0;cdTurn=0;cdDogaPick=null;cdMatches=0;cdLog=[];renderCoupleDec();};
window.pickCoupleDec=function(opt){
  const q=CDEC_Q[cdIdx];
  if(cdTurn===0){cdDogaPick=opt;cdTurn=1;safePraise("Doğa seçti! Şimdi sıra Fatih'te 💛");renderCoupleDec();}
  else{const same=cdDogaPick===opt;if(same)cdMatches++;cdLog.push({t:q[0],d:q[cdDogaPick+1],f:q[opt+1],same});cdIdx++;cdTurn=0;cdDogaPick=null;safePraise(same?"💘 TAM UYUM!":"😄 Tatlı zıtlık!");renderCoupleDec();}
};
function renderCoupleDec(){
  document.getElementById('cdec-step').textContent=`${Math.min(cdIdx+1,CDEC_Q.length)} / ${CDEC_Q.length} • Uyum: ${cdMatches}`;
  const b=document.getElementById('cdec-body');
  if(cdIdx>=CDEC_Q.length){const pct=Math.round((cdMatches/CDEC_Q.length)*100);b.innerHTML=`<div class="dilemma-card" style="text-align:center"><div class="dilemma-source">💑 Doğa & Fatih Ortak Gün Özeti</div><h3 style="color:var(--gold);font-size:1.4rem;margin-bottom:6px">%${pct} Doğrudan Uyum (${cdMatches}/${CDEC_Q.length})</h3><div class="cp-summary">${cdLog.map(x=>`<div class="cp-row"><strong>${x.t}:</strong> ${x.same?`💘 İkiniz de: ${x.d}`:`🌸 Doğa: ${x.d} • 🛡️ Fatih: ${x.f}`}</div>`).join('')}</div></div>${safeReward('initCoupleDec()')}`;return;}
  const q=CDEC_Q[cdIdx],pill=cdTurn===0?`<span class="turn-pill turn-doga">🌸 Sıra Doğa'da — İlk Sen Seç!</span>`:`<span class="turn-pill turn-fatih">🛡️ Sıra Fatih'te — Şimdi Sen Seç!</span>`;
  b.innerHTML=`<div class="dilemma-card" style="text-align:center">${pill}<div class="dilemma-text" style="margin-top:8px">${q[0]}</div><div class="options-grid">${[0,1,2].map(i=>`<button class="opt-btn" onclick="pickCoupleDec(${i})"><strong>${i+1})</strong> ${q[i+1]}</button>`).join('')}</div></div>`;
}

/* ===== 5. PSİKOLOJİ & GENEL KÜLTÜR • 6. BAŞKENTLER • 7. MATEMATİK • 8. EN • 9. DE • 10. RENK ===== */
const PSY_DATA=[
  ["Psikoloji","Yarım kalmış işlerin tamamlanmış işlerden daha çok akılda kalmasına ne denir?","Zeigarnik Etkisi","Halo Etkisi","Stroop Etkisi",0,"Garsonların ödenmemiş siparişleri kusursuz hatırlayıp ödendikten sonra unutmasıyla keşfedildi."],
  ["Psikoloji","Kişinin inançlarıyla çelişen bir davranış yaptığında yaşadığı içsel huzursuzluğa ne denir?","Bilişsel Çelişki (Cognitive Dissonance)","Plasebo Etkisi","Katarsis",0,"Leon Festinger tarafından tanımlandı; zihin bu gerginliği azaltmak için bahaneler üretir."],
  ["Psikoloji","Bir insanın sadece bir olumlu özelliğine bakıp tüm karakterini iyi sanma yanlılığı nedir?","Halo (Hale) Etkisi","Dunning-Kruger","Bystander Etkisi",0,"İlk izlenimlerin kararlarımızı neden bu kadar etkilediğini açıklar."],
  ["Psikoloji","Genel kişilik yorumlarının sanki sadece bize özel yazılmış gibi hissettirmesi nedir?","Barnum (Forer) Etkisi","Pygmalion Etkisi","Spotlight Etkisi",0,"Psikolog Forer tüm öğrencilere aynı metni dağıtıp %85 'tam beni anlatıyor' puanı aldı."],
  ["Psikoloji","Birine yüksek beklenti ve güvenle yaklaşıldığında performansının gerçekten artması nedir?","Pygmalion Etkisi","Golem Etkisi","Nocebo Etkisi",0,"Sevdiklerimize inandığımızda potansiyellerini somut olarak yükseltiriz."],
  ["Psikoloji","Bir konuda bilgisi en az olan kişilerin kendilerini en yetkin sanması yanılgısı nedir?","Dunning-Kruger Etkisi","Imposter Sendromu","Zeigarnik Etkisi",0,"Çok yetkin olanların kendini yetersiz sanması ise Imposter Sendromudur."],
  ["Psikoloji","Kalabalıkta yardım bekleyen biri varken herkesin 'başkası yardım eder' diye durması nedir?","Seyirci (Bystander) Etkisi","Sürü Etkisi","Halo Etkisi",0,"Sorumluluğun dağılması ilkesi yüzünden kalabalık arttıkça bireysel müdahale düşer."],
  ["Psikoloji","İnsanların kendi küçük hatalarını herkesin fark ettiğini sanması yanlılığına ne denir?","Spotlight (Spot Işığı) Etkisi","Barnum Etkisi","Kelebek Etkisi",0,"Çevremizdekiler bizim detaylarımıza sandığımızın yarısı kadar bile dikkat etmez."],
  ["Psikoloji","Bir işe tamamen odaklanıp zaman kavramını yitirdiğimiz yüksek keyif haline ne denir?","Akış (Flow) Hali","Öfori","Sinestezi",0,"Csikszentmihalyi'ye göre beceri ile zorluk dengelendiğinde Akış yaşanır."],
  ["Psikoloji","Karşımızdaki kişi esnediğinde bizim de esnememizi sağlayan beyin hücreleri hangileridir?","Ayna Nöronlar","Glial Hücreler","Koni Hücreleri",0,"Ayna nöronlar empati ve taklit yoluyla öğrenmenin biyolojik temelidir."],
  ["Psikoloji","Çocuklukta bakım verenle kurulan ilişkinin yetişkin aşk hayatını şekillendirdiğini savunan kuram nedir?","Bağlanma Kuramı (Bowlby)","Klasik Koşullanma","Gestalt Kuramı",0,"Güvenli, kaygılı ve kaçıngan bağlanma stilleri bu kuramdan doğmuştur."],
  ["Psikoloji","Grup baskısı yüzünden bariz yanlış bir cevaba bile çoğunluğa uyup evet demeyi gösteren deney nedir?","Asch Uyma Deneyi","Pavlov Deneyi","Skinner Kutusu",0,"Katılımcıların büyük kısmı gruptan ayrılmamak için yanlış çizgiyi seçmiştir."],
  ["Psikoloji","Kişinin sadece kendi fikrini doğrulayan kanıtları görüp aksini yok sayması nedir?","Onaylama Yanlılığı (Confirmation Bias)","Çerçeveleme Etkisi","Bilinçaltı",0,"Sosyal medya algoritmaları bu yanlılığı daha da güçlendirir."],
  ["Psikoloji","Anıların her hatırladığımızda yeniden kurgulanarak çağrılması kimin çalışmasıdır?","Elizabeth Loftus","Sigmund Freud","Carl Jung",0,"Yanlış anı deneyleri görgü tanıklığının yanılabilirliğini kanıtladı."],
  ["Genel Kültür","Japonya'da kırılan seramiklerin altın tozuyla onarıldığı felsefi sanat nedir?","Kintsugi","Ikebana","Origami",0,"Kırılmaların değerle taşınması gerektiğini anlatır."],
  ["Genel Kültür","Müzik dinlerken tüylerin diken diken olması durumunun bilimsel adı nedir?","Frisson","Sinestezi","Katarsis",0,"İşitsel korteks ile duygusal merkezler arasında yoğun bağlantı bulunur."],
  ["Genel Kültür","Güneş sisteminde saat yönünde dönen gezegen hangisidir?","Venüs","Mars","Satürn",0,"Venüs'te bir gün, bir yıldan daha uzun sürer."],
  ["Genel Kültür","Ahtapotların vücudunda kaç adet kalp bulunur?","3","2","1",0,"İki kalp solungaçlara, üçüncü kalp vücuda kan pompalar."],
  ["Genel Kültür","Güneş ışığının Dünya'ya ulaşması yaklaşık kaç dakika sürer?","8 dakika 20 saniye","1 dakika 30 saniye","22 dakika",0,"Güneş'e baktığımızda 8 dakika önceki halini görürüz."],
  ["Genel Kültür","Anıların uzun süreli hafızaya aktarılmasından sorumlu beyin bölgesi hangisidir?","Hipokampus","Beyincik","Omurilik Soğanı",0,"Londra taksi şoförlerinin hipokampusları ortalamadan büyüktür."],
  ["Genel Kültür","Gün batımında gökyüzünün kızıl görünmesine neden olan fizik olayı nedir?","Rayleigh Saçılması","Doppler Etkisi","Kırınım",0,"Kısa dalga boylu mavi ışık dağılırken kırmızı gözümüze ulaşır."],
  ["Genel Kültür","Mariana Çukuru hangi okyanustadır?","Büyük Okyanus (Pasifik)","Atlas Okyanusu","Hint Okyanusu",0,"11 km derinliğiyle Everest Dağı'nı içine alabilir."],
  ["Genel Kültür","Antik Yunan'da 'Kendini Bil' sözü hangi tapınakta yazılıydı?","Delfi Apollon Tapınağı","Parthenon","Efes Artemis Tapınağı",0,"Delfi Tapınağı antik dünyada bilgeliğin merkezi sayılırdı."],
  ["Genel Kültür","Dostoyevski'nin 'Beyaz Geceler' eseri hangi şehirde geçer?","St. Petersburg","Moskova","Kazan",0,"Haziran aylarında güneşin tam batmadığı kuzey geceleri hikayeye adını verir."]
].map(x=>({cat:x[0],q:x[1],opts:[x[2],x[3],x[4]],ans:x[5],fact:x[6]}));
let psyCat="Tümü",psyList=[],psyIdx=0,psyScore=0;
window.setPsyCat=function(c){psyCat=c;window.initPsyQuiz();};
window.initPsyQuiz=function(){document.getElementById('psy-cats').innerHTML=["Tümü","Psikoloji","Genel Kültür"].map(c=>`<button class="pill-btn ${psyCat===c?'active':''}" onclick="setPsyCat('${c}')">${c}</button>`).join('');psyList=(psyCat==="Tümü"?[...PSY_DATA]:PSY_DATA.filter(x=>x.cat===psyCat)).sort(()=>Math.random()-.5);psyIdx=0;psyScore=0;document.getElementById('psy-score').textContent='Skor: 0';renderPsyQ();};
window.nextPsyQ=function(){psyIdx++;renderPsyQ();};
function renderPsyQ(){const b=document.getElementById('psy-body');if(psyIdx>=psyList.length){b.innerHTML=safeReward('initPsyQuiz()');safePraise("🧠 Test tamamlandı!");return;}const it=psyList[psyIdx];b.innerHTML=`<div style="font-size:.82rem;color:var(--gold);margin-bottom:6px">${it.cat} • Soru ${psyIdx+1}/${psyList.length}</div><div class="dilemma-text">${it.q}</div><div class="options-grid">${it.opts.map((o,i)=>`<button class="opt-btn" id="popt-${i}" onclick="ansPsy(${i})"><strong>${String.fromCharCode(65+i)})</strong> ${o}</button>`).join('')}</div><div id="psy-fact" class="fact-box hidden"></div><div class="action-row"><button id="psy-next" class="sec-btn hidden" onclick="nextPsyQ()">Sonraki Soru ➡️</button></div>`;}
window.ansPsy=function(i){const it=psyList[psyIdx];document.querySelectorAll('#psy-body .opt-btn').forEach(b=>b.disabled=true);if(i===it.ans){document.getElementById('popt-'+i).classList.add('correct');psyScore+=10;document.getElementById('psy-score').textContent='Skor: '+psyScore;safePraise();}else{document.getElementById('popt-'+i).classList.add('wrong');document.getElementById('popt-'+it.ans).classList.add('correct');}const f=document.getElementById('psy-fact');f.innerHTML=`<strong>💡 Bilimsel Not:</strong> ${it.fact}`;f.classList.remove('hidden');document.getElementById('psy-next').classList.remove('hidden');};

const CAPS="Türkiye~Ankara|Almanya~Berlin|Japonya~Tokyo|İtalya~Roma|Fransa~Paris|İspanya~Madrid|Portekiz~Lizbon|İsviçre~Bern|Avustralya~Canberra|Kanada~Ottawa|Brezilya~Brasília|Arjantin~Buenos Aires|Norveç~Oslo|İsveç~Stockholm|Finlandiya~Helsinki|İzlanda~Reykjavik|Yunanistan~Atina|Hollanda~Amsterdam|Belçika~Brüksel|Avusturya~Viyana|Çekya~Prag|Macaristan~Budapeşte|Polonya~Varşova|Güney Kore~Seul|Çin~Pekin|Hindistan~Yeni Delhi|Mısır~Kahire|Fas~Rabat|Yeni Zelanda~Wellington|Meksika~Meksiko|Rusya~Moskova|Ukrayna~Kiev|Azerbaycan~Bakü|Gürcistan~Tiflis|Kazakistan~Astana|İrlanda~Dublin|Danimarka~Kopenhag|Hırvatistan~Zagreb|Romanya~Bükreş|Bulgaristan~Sofya|Tayland~Bangkok|Vietnam~Hanoi|Peru~Lima|Şili~Santiago|Kolombiya~Bogotá".split("|").map(x=>x.split("~"));
let capDeck=[],capIdx=0,capStreak=0,capRight=0,capOpts=[];
window.initCapitals=function(){capDeck=[...CAPS].sort(()=>Math.random()-.5).slice(0,15);capIdx=0;capStreak=0;capRight=0;renderCap();};
function renderCap(){document.getElementById('cap-score').textContent=`Doğru: ${capRight}/${capIdx} • Seri: ${capStreak}`;const b=document.getElementById('cap-body');if(capIdx>=capDeck.length){b.innerHTML=`<div class="dilemma-card" style="text-align:center"><h3>🌍 Maraton Tamamlandı!</h3><p>15 soruda <strong>${capRight} doğru</strong> yaptın!</p></div>${safeReward('initCapitals()')}`;return;}const [c,ans]=capDeck[capIdx];capOpts=[ans,...CAPS.filter(x=>x[1]!==ans).sort(()=>Math.random()-.5).slice(0,3).map(x=>x[1])].sort(()=>Math.random()-.5);b.innerHTML=`<div class="dilemma-card" style="text-align:center"><div class="dilemma-source">Soru ${capIdx+1} / 15</div><div class="dilemma-text">🌍 <strong>${c}</strong> ülkesinin başkenti neresidir?</div><div class="options-grid">${capOpts.map((o,i)=>`<button class="opt-btn" id="copt-${i}" onclick="ansCap(${i})">${o}</button>`).join('')}</div></div>`;}
window.ansCap=function(i){const ans=capDeck[capIdx][1];document.querySelectorAll('#cap-body .opt-btn').forEach(b=>b.disabled=true);if(capOpts[i]===ans){document.getElementById('copt-'+i).classList.add('correct');capRight++;capStreak++;if(capStreak%3===0)safePraise(`🌍 ${capStreak}'li Seri!`);}else{document.getElementById('copt-'+i).classList.add('wrong');capStreak=0;document.getElementById('copt-'+capOpts.indexOf(ans)).classList.add('correct');}setTimeout(()=>{capIdx++;renderCap();},750);};

let mathLeft=60,mathMode='normal',mathScore=0,mathCombo=0,mathAns=0,mathInp='',mathQ='',mathDone=0;
window.showMathMenu=function(){clearInterval(mathT);mathQ='';document.getElementById('math-hud').textContent=`Rekor: ${getRec('math')}`;document.getElementById('math-body').innerHTML=`<p style="text-align:center;color:var(--muted);margin-bottom:14px">Kendi rahat hızını seç ve zihinden işlem maratonuna başla! (Rekorun: <strong>${getRec('math')}</strong>)</p><div class="boxes-grid"><button class="gift-box" onclick="startMath('sakin')"><div class="gift-icon">🐢</div><span class="gift-tag">90 sn • +3 sn bonus</span><h3>Sakin Tempo</h3><p>Rahat sayılar, sıfır stres.</p></button><button class="gift-box" onclick="startMath('normal')"><div class="gift-icon">⚡</div><span class="gift-tag">60 sn • +2 sn bonus</span><h3>Normal Tempo</h3><p>Dengeli toplama, çıkarma, çarpma.</p></button><button class="gift-box" onclick="startMath('turbo')"><div class="gift-icon">🔥</div><span class="gift-tag">40 sn • +1 sn bonus</span><h3>Turbo Tempo</h3><p>Yüksek tempo ve kombo!</p></button><button class="gift-box" onclick="startMath('zen')"><div class="gift-icon">🧘</div><span class="gift-tag">Süresiz • 15 Soru</span><h3>Zen Modu</h3><p>Sayaç yok, kendi hızında çöz.</p></button></div>`;};
window.startMath=function(m){clearInterval(mathT);mathMode=m;mathScore=0;mathCombo=0;mathDone=0;mathInp='';mathLeft=m==='sakin'?90:(m==='normal'?60:(m==='turbo'?40:999));nextMathQ();if(m!=='zen')mathT=setInterval(()=>{if(document.getElementById('view-math').classList.contains('hidden')){clearInterval(mathT);return;}mathLeft--;if(mathLeft<=0){clearInterval(mathT);finishMath();}else updateMathHud();},1000);};
function nextMathQ(){const max=mathMode==='sakin'?20:(mathMode==='turbo'?45:30),ops=mathMode==='sakin'?['+','-']:['+','-','×'],op=ops[Math.floor(Math.random()*ops.length)];let a=Math.floor(Math.random()*max)+3,b=Math.floor(Math.random()*max)+2;if(op==='×'){a=Math.floor(Math.random()*11)+2;b=Math.floor(Math.random()*9)+2;mathAns=a*b;}else if(op==='-'){if(b>a)[a,b]=[b,a];mathAns=a-b;}else mathAns=a+b;mathQ=`${a} ${op} ${b} = ?`;mathInp='';renderMath();}
function updateMathHud(){document.getElementById('math-hud').textContent=mathMode==='zen'?`Soru: ${mathDone}/15 • Skor: ${mathScore}`:`⏱️ ${mathLeft}sn • Skor: ${mathScore} (x${mathCombo+1})`;}
function renderMath(){updateMathHud();document.getElementById('math-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><div style="font-size:2rem;font-weight:900;color:var(--gold);margin-bottom:8px">${mathQ}</div><div style="font-size:1.6rem;min-height:42px;background:rgba(0,0,0,.35);border-radius:12px;padding:6px;max-width:180px;margin:0 auto 10px;border:1px solid var(--bd)">${mathInp||'...'}</div><div class="math-pad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button class="math-key" onclick="mathKey('${k}')">${k}</button>`).join('')}</div><button class="pill-btn" onclick="showMathMenu()">⬅️ Tempo Değiştir</button></div>`;}
window.mathKey=function(k){if(k==='⌫')mathInp=mathInp.slice(0,-1);else if(k==='✓'){if(Number(mathInp)===mathAns){mathCombo++;mathDone++;mathScore+=10*mathCombo;if(mathMode!=='zen')mathLeft+=mathMode==='sakin'?3:(mathMode==='normal'?2:1);if(mathCombo%4===0)safePraise(`⚡ ${mathCombo}x Kombo!`);if(mathMode==='zen'&&mathDone>=15){finishMath();return;}nextMathQ();return;}else{mathCombo=0;mathInp='';safePraise("Tekrar dene bebeğim 💛");}}else if(mathInp.length<5)mathInp+=k;renderMath();};
function finishMath(){mathQ='';const isNew=setRec('math',mathScore);document.getElementById('math-body').innerHTML=`<div class="dilemma-card" style="text-align:center"><h3>⚡ Sprint Bitti!</h3><p>Toplam <strong>${mathDone} doğru</strong> • Skorun: <strong>${mathScore}</strong> ${isNew?'• 🏆 YENİ REKOR!':''}</p></div>${safeReward('showMathMenu()')}`;safePraise("⚡ Harika performans Doğa!");}
document.addEventListener('keydown',e=>{if(document.getElementById('view-math').classList.contains('hidden')||!mathQ)return;if(/^[0-9]$/.test(e.key))window.mathKey(e.key);else if(e.key==='Backspace')window.mathKey('⌫');else if(e.key==='Enter')window.mathKey('✓');});

const ENG_DATA=[["'Piece of cake' deyimi ne anlama gelir?","Çok kolay iş","Pasta dilimi","Zor karar",0,"'The exam was a piece of cake' = Sınav çocuk oyuncağıydı."],["'Under the weather' hisseden biri nasıldır?","Biraz halsiz / hasta","Çok mutlu","Yağmurda ıslanmış",0,"Hafif kırgınlık ve yorgunluk için kullanılır."],["Birine 'Break a leg!' derseniz ne dilemiş olursunuz?","İyi şanslar!","Dikkat et düşme","Acele et",0,"Tiyatro geleneğinden gelen 'bol şans' ifadesidir."],["'Spill the beans' ne demektir?","Sırrı ağzından kaçırmak","Yemek dökmek","Kızmak",0,"'Come on, spill the beans!' = Hadi anlat sırrı!"],["'Once in a blue moon' hangi sıklığı anlatır?","Kırk yılda bir / çok nadir","Her gece","Ayda bir",0,"Nadir yaşanan olaylar için kullanılır."],["'Put off' phrasal verb'ü ne anlama gelir?","Ertelemek","Giymek","Vazgeçmek",0,"'Don't put it off until tomorrow.'"],["'Figure out' ne demektir?","Çözmek / anlamak","Dışarı çıkmak","Unutmak",0,"'We will figure it out together.'"],["'Look forward to' ne ifade eder?","Dört gözle beklemek","Geriye bakmak","Görmezden gelmek",0,"'I'm looking forward to seeing you!'"],["'Actually' kelimesinin doğru karşılığı nedir?","Aslında / gerçekte","Şu anda","Kesinlikle",0,"'Currently' = şu anda, 'Actually' = aslında."],["'Sensible' bir insan nasıldır?","Mantıklı / sağduyulu","Çok hassas","Sinirli",0,"Hassas = 'Sensitive', Mantıklı = 'Sensible'."],["'Hit the sack' ne demektir?","Yatıp uyumak","Çantayı vurmak","Spor yapmak",0,"'Time to hit the sack.'"],["'Run out of' ne anlama gelir?","Tükenmek / bitmek","Dışarı koşmak","Kaçmak",0,"'We ran out of coffee!'"],["'Bite the bullet' neyi ifade eder?","Zor bir şeye cesurca katlanmak","Hızlı yemek","Pişman olmak",0,"Ertelediğin zor işi göze alıp halletmek."],["'Call it a day' ne zaman söylenir?","Bugünlük işi bitirip paydos ederken","Birini ararken","Sabah uyanınca",0,"'Let's call it a day.'"],["'On cloud nine' olan biri nasıl hisseder?","Havalara uçacak kadar mutlu","Kafası karışık","Uykulu",0,"Aşırı mutluluk halini anlatır."],["'Give up' ne demektir?","Pes etmek / bırakmak","Hediye vermek","Yukarı çıkmak",0,"'Never give up!'"],["'Eventually' ne anlama gelir?","Sonunda / nihayetinde","Bazen","Aniden",0,"'Eninde sonunda' demektir."],["'Get along with' ne demektir?","Biriyle iyi anlaşmak","Yalnız kalmak","Uzaklaşmak",0,"'We get along really well.'"],["'Cost an arm and a leg' ne demektir?","Aşırı pahalı olmak","Çok ucuz olmak","Bedava olmak",0,"'That ticket costs an arm and a leg.'"],["'Better late than never' karşılığı nedir?","Geç olsun güç olmasın","Erken kalkan yol alır","Zaman nakittir",0,"Hiç yapmamaktansa geç yapmak iyidir."]].map(x=>({q:x[0],opts:[x[1],x[2],x[3]],ans:x[4],fact:x[5]}));
let engList=[],engIdx=0,engScore=0;
window.initEngQuiz=function(){engList=[...ENG_DATA].sort(()=>Math.random()-.5);engIdx=0;engScore=0;document.getElementById('eng-score').textContent='Skor: 0';renderEngQ();};
window.nextEngQ=function(){engIdx++;renderEngQ();};
function renderEngQ(){const b=document.getElementById('eng-body');if(engIdx>=engList.length){b.innerHTML=safeReward('initEngQuiz()');safePraise("🇬🇧 English Trivia tamamlandı!");return;}const it=engList[engIdx];b.innerHTML=`<div style="font-size:.82rem;color:var(--gold);margin-bottom:6px">Question ${engIdx+1}/${engList.length}</div><div class="dilemma-text">${it.q}</div><div class="options-grid">${it.opts.map((o,i)=>`<button class="opt-btn" id="eopt-${i}" onclick="ansEng(${i})"><strong>${String.fromCharCode(65+i)})</strong> ${o}</button>`).join('')}</div><div id="eng-fact" class="fact-box hidden"></div><div class="action-row"><button id="eng-next" class="sec-btn hidden" onclick="nextEngQ()">Next ➡️</button></div>`;}
window.ansEng=function(i){const it=engList[engIdx];document.querySelectorAll('#eng-body .opt-btn').forEach(b=>b.disabled=true);if(i===it.ans){document.getElementById('eopt-'+i).classList.add('correct');engScore+=10;document.getElementById('eng-score').textContent='Skor: '+engScore;safePraise("Awesome baby! 🇬🇧✨");}else{document.getElementById('eopt-'+i).classList.add('wrong');document.getElementById('eopt-'+it.ans).classList.add('correct');}const f=document.getElementById('eng-fact');f.innerHTML=`<strong>💡 Note:</strong> ${it.fact}`;f.classList.remove('hidden');document.getElementById('eng-next').classList.remove('hidden');};

const DE_DATA=[["Almanca 'Alles Gute zum Geburtstag!' ne demektir?","Doğum günün kutlu olsun!","Günaydın!","İyi yolculuklar!",0,"4 Aralık için en güzel Almanca cümle! 🎂"],["'Guten Abend' ne zaman söylenir?","İyi akşamlar","Günaydın","Hoşça kal",0,"Guten Morgen (Günaydın), Guten Tag (İyi günler), Guten Abend (İyi akşamlar)."],["'Wie geht es dir?' sorusunun anlamı nedir?","Nasılsın?","Adın ne?","Nerelisin?",0,"Cevap: 'Mir geht es gut, danke!'"],["Almanca 'siebenundzwanzig' hangi sayıdır?","27","17","72",0,"7 ve 20 = 27 (Yeni yaşın! ✨)."],["'Der Anfang ist das Ende' (Dark) ne demektir?","Başlangıç sondur","Zaman her şeydir","Gece karanlıktır",0,"Anfang = Başlangıç, Ende = Son."],["'die Zeit' ne anlama gelir?","Zaman","Yağmur","Orman",0,"'Zeit' = Zaman (Love n Time!)."],["'die Katze' hangi hayvandır?","Kedi","Köpek","Kuş",0,"Van Kedisi = die Van-Katze! 🐱"],["'Ich liebe dich' ne demektir?","Seni seviyorum","Seni özledim","Sen haklısın",0,"En bilinen romantik Almanca cümle. 💛"],["'Mittwoch' haftanın hangi günüdür?","Çarşamba","Pazartesi","Cuma",0,"Kelime anlamı 'hafta ortası' demektir."],["'Tschüss!' ne zaman kullanılır?","Görüşürüz / Hoşça kal","Merhaba","Lütfen",0,"Günlük dilde samimi vedalaşma."],["'Danke schön' karşılığı 'Rica ederim' nasıl denir?","Bitte schön","Entschuldigung","Guten Appetit",0,"Bitte = Lütfen / Rica ederim."],["'der Regen' ne anlama gelir?","Yağmur","Güneş","Kar",0,"Winden'de hiç dinmeyen şey! 🌧️"],["'der Kaffee' ve 'der Tee' sırasıyla nedir?","Kahve ve Çay","Su ve Süt","Ekmek ve Peynir",0,"Ich trinke gern Tee = Çay içmeyi severim."],["'Ich bin 27 Jahre alt' ne demektir?","27 yaşındayım","27 gün kaldı","27 kitap okudum",0,"'bin' = sein fiilinin 'ich' çekimidir."],["'die Nacht' ne demektir?","Gece","Sabah","Öğle",0,"Gute Nacht = İyi geceler! 🌙"],["'der Schmetterling' hangi canlıdır?","Kelebek","Arı","Martı",0,"The Butterfly Effect = Der Schmetterlingseffekt! 🦋"],["'blau' ve 'gelb' hangi renklerdir?","Mavi ve Sarı","Kırmızı ve Yeşil","Siyah ve Beyaz",0,"Jonas'ın yağmurluğu = gelb (sarı)."],["'Wo wohnst du?' sorusu neyi sorar?","Nerede yaşıyorsun?","Ne iş yapıyorsun?","Saat kaç?",0,"wohnen = yaşamak."],["'Entschuldigung' ne anlama gelir?","Affedersiniz / Özür dilerim","Tebrikler","Afiyet olsun",0,"Kibar özür / dikkat çekme."],["'Irgendwie, irgendwo, irgendwann' ne demektir?","Bir şekilde, bir yerde, bir zaman","Burada, şimdi, daima","Dün, bugün, yarın",0,"Nena'nın efsane şarkısının adı! 🎶"]].map(x=>({q:x[0],opts:[x[1],x[2],x[3]],ans:x[4],fact:x[5]}));
let deList=[],deIdx=0,deScore=0;
window.initDeQuiz=function(){deList=[...DE_DATA].sort(()=>Math.random()-.5);deIdx=0;deScore=0;document.getElementById('de-score').textContent='Skor: 0';renderDeQ();};
window.nextDeQ=function(){deIdx++;renderDeQ();};
function renderDeQ(){const b=document.getElementById('de-body');if(deIdx>=deList.length){b.innerHTML=safeReward('initDeQuiz()');safePraise("🇩🇪 Sehr gut bebeğim!");return;}const it=deList[deIdx];b.innerHTML=`<div style="font-size:.82rem;color:var(--gold);margin-bottom:6px">Frage ${deIdx+1}/${deList.length}</div><div class="dilemma-text">${it.q}</div><div class="options-grid">${it.opts.map((o,i)=>`<button class="opt-btn" id="dopt-${i}" onclick="ansDe(${i})"><strong>${String.fromCharCode(65+i)})</strong> ${o}</button>`).join('')}</div><div id="de-fact" class="fact-box hidden"></div><div class="action-row"><button id="de-next" class="sec-btn hidden" onclick="nextDeQ()">Weiter ➡️</button></div>`;}
window.ansDe=function(i){const it=deList[deIdx];document.querySelectorAll('#de-body .opt-btn').forEach(b=>b.disabled=true);if(i===it.ans){document.getElementById('dopt-'+i).classList.add('correct');deScore+=10;document.getElementById('de-score').textContent='Skor: '+deScore;safePraise("Wunderbar! 🇩🇪💛");}else{document.getElementById('dopt-'+i).classList.add('wrong');document.getElementById('dopt-'+it.ans).classList.add('correct');}const f=document.getElementById('de-fact');f.innerHTML=`<strong>💡 İpucu:</strong> ${it.fact}`;f.classList.remove('hidden');document.getElementById('de-next').classList.remove('hidden');};

let colLvl=1,colMiss=0;
window.initColorTest=function(){colLvl=1;colMiss=0;renderColorTest();};
function renderColorTest(){
  document.getElementById('col-lvl').textContent=`Seviye: ${Math.min(colLvl,15)} / 15`;const b=document.getElementById('col-body');
  if(colLvl>15){const rk=colMiss<=2?"🦅 Şahin Gözü (Kusursuz!)":(colMiss<=5?"🎨 Tasarımcı Gözü":"✨ Keskin Gözler");b.innerHTML=`<div class="dilemma-card" style="text-align:center"><h3>${rk}</h3><p>15 seviyenin tamamını sadece ${colMiss} hata ile geçtin!</p></div>${safeReward('initColorTest()')}`;safePraise("🎨 Renk Avcısını bitirdin!");return;}
  const sz=colLvl<=2?2:(colLvl<=6?3:(colLvl<=11?4:5)),h=Math.floor(Math.random()*360),diff=Math.max(4,22-colLvl),odd=Math.floor(Math.random()*sz*sz);
  const base=`hsl(${h},62%,48%)`,alt=`hsl(${h},62%,${48+(Math.random()>.5?diff:-diff)}%)`;
  b.innerHTML=`<p style="text-align:center;color:var(--muted);margin-bottom:8px">Farklı tondaki tek kareyi bul!</p><div class="color-grid" style="grid-template-columns:repeat(${sz},1fr)">${Array.from({length:sz*sz},(_,i)=>`<div class="color-tile" style="background:${i===odd?alt:base}" onclick="pickColor(${i===odd})"></div>`).join('')}</div>`;
}
window.pickColor=function(ok){if(ok){colLvl++;if(colLvl%4===0)safePraise("🎨 Gözlerin zehir gibi!");renderColorTest();}else{colMiss++;safePraise("Çok yakındı, tekrar bak bebeğim 👀");}};
})();
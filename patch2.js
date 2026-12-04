/* ===== FATİH & DOĞA • REIGNS 7/0 PRO (2.820+ KART • KONSEY • YAPILAR • YADİGÂR • GİZLİ KADER) — patch2.js v4 ===== */
(function(){
  if(window.__DF_PATCH2_V4__)return;
  window.__DF_PATCH2_V4__=true;

  /* 1. PERFORMANS, MODAL & GÖRSEL CSS (Sıfır blur, sıfır kasma) */
  const css=`
    .topbar,.glass{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
    .r70-card,.r70-meters{contain:layout style}
    .r70-m.danger .r70-ic{will-change:transform}
    #view-reigns70.hidden .r70-m.danger .r70-ic,
    body.r70-tab-hidden .r70-m.danger .r70-ic{animation:none!important}
    .r70-prev-bar{text-align:center;font-size:.78rem;font-weight:800;color:var(--gold);min-height:20px;margin:-2px 0 6px;letter-spacing:.2px}
    .r70-btn.is-prev{border-color:var(--gold)!important;background:rgba(246,196,83,.18)!important;box-shadow:0 0 0 1px rgba(246,196,83,.35)}
    .r70-card.r70-locked{pointer-events:none!important;opacity:.88}
    .r70-card.council{border-color:#f6c453!important;box-shadow:0 10px 26px rgba(246,196,83,.28)}
    .r70-card.build{border-color:#3ddc97!important;box-shadow:0 10px 26px rgba(61,220,151,.25)}
    .r70-btns.three{grid-template-columns:1fr!important}
    .r70-imp{display:inline-flex;align-items:center;gap:8px;margin-top:6px;padding:3px 9px;border-radius:999px;background:rgba(0,0,0,.34);border:1px solid rgba(255,255,255,.1);font-size:.75rem;font-weight:800}
    .r70-up{color:#3ddc97}
    .r70-dn{color:#ff5c77}
    .r70-exp-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;padding:7px 11px;border-radius:12px;background:rgba(84,160,255,.12);border:1px solid rgba(84,160,255,.35);font-size:.78rem;color:#dbeeff}
    .r70-exp-btns{display:flex;gap:5px;flex-wrap:wrap}
    .r70-exp-btn{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:4px 9px;font-size:.73rem;font-weight:700}
    .r70-exp-btn:hover{border-color:var(--gold);background:rgba(246,196,83,.18)}
    .r70-modal-bg{position:fixed;inset:0;background:rgba(7,5,16,.84);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px}
    .r70-modal{width:100%;max-width:560px;max-height:84vh;overflow-y:auto;background:linear-gradient(165deg,#221538,#120d22);border:2px solid var(--gold);border-radius:20px;padding:18px 16px;box-shadow:0 18px 45px rgba(0,0,0,.65);color:#f8f5ff}
    .r70-mhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;border-bottom:1px solid rgba(255,255,255,.12);padding-bottom:10px}
    .r70-mhead h3{color:var(--gold);font-size:1.08rem;margin:0}
    .r70-close{background:rgba(255,92,119,.22);color:#ffd5de;border:1px solid rgba(255,92,119,.45);border-radius:10px;padding:5px 11px;font-weight:800;font-size:.85rem}
    .r70-row.locked{opacity:.58;border-style:dashed}
  `;
  const st=document.createElement('style');
  st.id='df-patch2-v4-css';
  st.textContent=css;
  document.head.appendChild(st);

  document.addEventListener('visibilitychange',function(){
    document.body.classList.toggle('r70-tab-hidden',document.hidden);
  });

  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const reward=fn=>{try{if(typeof window.renderRngReward==='function')return window.renderRngReward(fn);}catch(e){}return '';};

  /* 2. NAVİGASYON, EKRAN ÜST ÜSTE BİNME & ARKA PLAN SAYAÇ KORUMASI */
  function closeR70Modal(){
    drawerOpen=false;
    const m=document.getElementById('r70-modal-bg');
    if(m)m.remove();
  }
  function hideAllSections(){
    closeR70Modal();
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
  }
  function stopAnyTimers(){
    try{if(typeof window.stopTimers==='function')window.stopTimers();}catch(e){}
  }

  const origShowView=window.showView;
  if(typeof origShowView==='function'){
    window.showView=function(id){
      stopAnyTimers();hideAllSections();
      try{origShowView.apply(this,arguments);}catch(e){}
      hideAllSections();
      const t=document.getElementById('view-'+id);if(t)t.classList.remove('hidden');
      const hb=document.getElementById('homeBtn');if(hb)hb.classList.toggle('hidden',id==='contract'||id==='hub');
      window.scrollTo(0,0);
    };
  }
  const origOpenGame=window.openGame;
  if(typeof origOpenGame==='function'){
    window.openGame=function(n){
      if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
      stopAnyTimers();hideAllSections();
      if(n==='reigns70'){
        const el=document.getElementById('view-reigns70');if(el)el.classList.remove('hidden');
        const hb=document.getElementById('homeBtn');if(hb)hb.classList.remove('hidden');
        window.scrollTo(0,0);
        if(window.R70)window.R70.open();
        return;
      }
      try{origOpenGame.apply(this,arguments);}catch(e){
        const el=document.getElementById('view-'+n);if(el)el.classList.remove('hidden');
      }
      window.scrollTo(0,0);
    };
  }
  const origGoHub=window.goHub;
  if(typeof origGoHub==='function'){
    window.goHub=function(){
      if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
      stopAnyTimers();
      const c=document.getElementById('view-contract');if(c&&!c.classList.contains('hidden'))return;
      hideAllSections();
      try{origGoHub.apply(this,arguments);}catch(e){}
      const h=document.getElementById('view-hub');if(h)h.classList.remove('hidden');
      const hb=document.getElementById('homeBtn');if(hb)hb.classList.add('hidden');
      window.scrollTo(0,0);
    };
  }

  /* 3. TEMEL SABİTLER VE PORTRE ÜRETİCİ */
  const METERS=[
    {k:'q',ic:'👑',n:'Kraliçelik',col:'#f6c453'},
    {k:'r',ic:'⛪',n:'Dindarlık',col:'#a57bff'},
    {k:'m',ic:'🍼',n:'Annelik',col:'#ff9ec2'},
    {k:'mo',ic:'💙',n:'Moritz',col:'#54a0ff'},
    {k:'ka',ic:'❤️',n:'Karl',col:'#ff5c77'},
    {k:'p',ic:'🌾',n:'Halk',col:'#3ddc97'}
  ];
  const M_IDX={q:0,r:1,m:2,mo:3,ka:4,p:5};
  const MONTHS=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  const SEASONS=["❄️ Kış","🌸 Bahar","☀️ Yaz","🍂 Güz"];

  const CHARS={
    moritz:{n:"Lord Moritz von Adler",role:"Kuzgunların Efendisi • Kalbinin Sığınağı",bg1:"#182848",bg2:"#0d1426",acc:"#54a0ff",sym:"🦅",hair:"#1a1c2c",cloak:"#1f2d4d",cr:0},
    karl:{n:"Prens Karl",role:"Şatonun Lordu • Oyuncu & Şefkatli",bg1:"#4a192c",bg2:"#1d0b16",acc:"#ff5c77",sym:"🍷",hair:"#9c6f44",cloak:"#6e1f3a",cr:1},
    alice:{n:"Alice",role:"Kızın • Şatonun Parlayan Yıldızı",bg1:"#4d2248",bg2:"#1e0f24",acc:"#ffb3c6",sym:"🌸",hair:"#8a5a3b",cloak:"#8c3b6d",cr:0},
    maria:{n:"Bilge Maria",role:"Şifacı & Eski Sırdaşın",bg1:"#183d33",bg2:"#0d201c",acc:"#3ddc97",sym:"🌿",hair:"#cbd5e1",cloak:"#215747",cr:0},
    nanny:{n:"Dadı Marta",role:"İkiz Oğullarının Bakıcısı",bg1:"#3e2a4d",bg2:"#1c1226",acc:"#f6c453",sym:"🍼",hair:"#b08968",cloak:"#5c3d73",cr:0},
    priest:{n:"Peder Anselm",role:"Şato Şapeli Başrahibi",bg1:"#331c54",bg2:"#150b26",acc:"#a57bff",sym:"⛪",hair:"#94a3b8",cloak:"#432371",cr:0},
    bishop:{n:"Piskopos Elçisi",role:"Yüksek Kilise Müfettişi",bg1:"#4c1d24",bg2:"#1a090d",acc:"#f6c453",sym:"✝️",hair:"#64748b",cloak:"#7f1d1d",cr:0},
    mayor:{n:"Muhtar Hans",role:"Vadi Köylülerinin Sözcüsü",bg1:"#3b2f1c",bg2:"#1a140c",acc:"#3ddc97",sym:"🌾",hair:"#7c5c3e",cloak:"#5e472a",cr:0},
    merchant:{n:"Tüccar Wilhelm",role:"Kuzey Denizi Filo Kaptanı",bg1:"#17374a",bg2:"#0b1b26",acc:"#f6c453",sym:"⚓",hair:"#5c4033",cloak:"#1d4e6b",cr:0},
    captain:{n:"Yüzbaşı Conrad",role:"Moritz'in Sadık Muhafız Başı",bg1:"#2b3040",bg2:"#11141c",acc:"#94a3b8",sym:"🛡️",hair:"#334155",cloak:"#3f4a63",cr:0},
    raven:{n:"Gözcü Otto",role:"Kuzgun Kulesi İstihbaratçısı",bg1:"#1f1b33",bg2:"#0d0b17",acc:"#a57bff",sym:"🐦‍⬛",hair:"#1e293b",cloak:"#312a4f",cr:0},
    bard:{n:"Ozan Lukas",role:"Diyarların Sesi & Hikâyeci",bg1:"#45263d",bg2:"#1d0e1a",acc:"#ff9f43",sym:"🎻",hair:"#8c5327",cloak:"#6b365e",cr:0},
    baron:{n:"Baron Heinrich",role:"Kuzey Sınırının Hırslı Komşusu",bg1:"#3b1f1f",bg2:"#170b0b",acc:"#ff5c77",sym:"⚔️",hair:"#475569",cloak:"#5c2323",cr:1},
    smith:{n:"Demirci Usta Georg",role:"Şato ve Köy Atölyesi Ustası",bg1:"#3d2414",bg2:"#1a0e08",acc:"#ff9f43",sym:"⚒️",hair:"#4a3525",cloak:"#5c371d",cr:0}
  };

  function makePortrait(ck){
    const c=CHARS[ck]||CHARS.moritz;
    const crown=c.cr?`<path d="M22 20 L25 11 L32 16 L39 11 L42 20 Z" fill="#f6c453"/>`:'';
    return `<svg viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="gp4_${ck}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c.bg1}"/><stop offset="100%" stop-color="${c.bg2}"/></linearGradient></defs><rect width="64" height="64" fill="url(#gp4_${ck})"/><circle cx="32" cy="30" r="24" fill="${c.acc}" opacity=".14"/><path d="M12 64 Q16 42 32 42 Q48 42 52 64 Z" fill="${c.cloak}"/><path d="M25 43 L32 52 L39 43" fill="none" stroke="${c.acc}" stroke-width="2" opacity=".8"/><circle cx="32" cy="28" r="11" fill="#f2d5be"/><path d="M20 27 Q21 14 32 14 Q43 14 44 27 Q40 21 32 21 Q24 21 20 27 Z" fill="${c.hair}"/>${crown}<circle cx="28" cy="28" r="1.4" fill="#1e1b2e"/><circle cx="36" cy="28" r="1.4" fill="#1e1b2e"/><path d="M29 33 Q32 35 35 33" fill="none" stroke="#8f5d47" stroke-width="1.4" stroke-linecap="round"/><rect x="42" y="42" width="19" height="19" rx="6" fill="rgba(10,8,20,.85)" stroke="${c.acc}" stroke-width="1.2"/><text x="51.5" y="55" font-size="11" text-anchor="middle">${c.sym}</text></svg>`;
  }

  function eff(upKey,upVal,dnKey,dnVal){return {u:upKey,uv:upVal,d:dnKey,dv:dnVal};}

  const ENDINGS={
    q_low:{t:"👑 Tahttan Düşen Taç",p:"Komşu baronlar otoritenin zayıfladığını düşünüp bir kış gecesi şatoyu kuşattı. Moritz ve Karl seni ve çocukları gizli geçitten kaçırırken taç geride kaldı.",mem:"m_taht",mt:"👑 Soyluların Zaafları",md:"+5 Kraliçelik başlangıcı ve Baron tuzaklarını önceden gören Deja Vu kartı."},
    q_high:{t:"👑 Demir El İsyanı",p:"Otoriten öylesine sertleşti ki en sadık adamlar bile fısıldaşmaya başladı. Bir şafak vakti meclis kapıları içeriden kilitlendi; aşırı güç kendi gölgesinde boğuldu.",mem:"m_denge",mt:"⚖️ Taç Dengesi",md:"Kraliçelik değişimleri daha dengeli işler; aşırı güç tuzağına kolay düşmezsin."},
    r_low:{t:"⛪ Engizisyonun Soğuk Rüzgârı",p:"Kilise fazlasıyla ihmal edildi. Müfettişler şatodaki 'geleceği bilen yabancı kadın' fısıltılarını büyütüp yargı fermanı çıkardı.",mem:"m_kilise",mt:"🕯️ Nazlı'nın Uyarı Notu",md:"Rahiplerin gizli niyetlerini okursun; özel Kilise Deja Vu kartı açılır."},
    r_high:{t:"⛪ Cübbelerin Gölgesi",p:"Kilise şatoda öylesine büyüdü ki artık ne Moritz'in kuzgunları ne Karl'ın sözü geçiyor. Şato sessiz bir manastıra dönüştürüldü.",mem:"m_laik",mt:"📜 Sınır Fermanı",md:"Peder Anselm'i nazikçe dengede tutarsın (+5 Dindarlık başlangıcı)."},
    m_low:{t:"🍼 Yuvanın Soğuyan Ocağı",p:"Taht işlerine dalıp yuvayı ihmal edince sert kışta hem ikizler hem Alice ağır bir kırgınlık geçirdi. Vicdanının ağırlığıyla tahtı bıraktın.",mem:"m_anne",mt:"🌸 Hemşirenin Sezgisi",md:"Çocuklarını her hastalıktan korursun (+6 Annelik başlangıcı & Deja Vu kartı)."},
    m_high:{t:"🍼 Tahttan Çekilen Anne",p:"Tüm dünyayı dışarıda bırakıp şatoyu sadece çocuk odasına indirdin. Dış diplomasi durunca komşu lordlar sınır köylerini tek tek aldı.",mem:"m_yuva",mt:"🏡 Yuva ve Taht Dengesi",md:"Alice ve Dadı Marta sana omuz verir; Annelik aşırıya kaçıp seni tahttan koparmaz."},
    mo_low:{t:"💙 Kuzgunların Sessizliği",p:"Moritz'in kalbindeki eski yalnızlık duvarı yeniden yükseldi. Bir gece yarısı seni incitmemek için tek kelime etmeden siyah pelerinini alıp ormana karıştı.",mem:"m_moritz",mt:"🦅 Moritz'in Yarası",md:"Moritz'in suskunluğunu tek bakışta anlarsın (+6 Moritz başlangıcı & Deja Vu kartı)."},
    mo_high:{t:"💙 Kıskançlığın Taş Kulesi",p:"Moritz'in sana olan koruma içgüdüsü öylesine büyüdü ki etrafındaki herkesi tehdit görmeye başladı. İki kuzen arasında eski kılıçlar çekildi.",mem:"m_siginak",mt:"💙 Huzurlu Sığınak",md:"Moritz'in kıskançlığını tek dokunuşla yatıştırırsın; Moritz barı artık 100'de taşmaz!"},
    ka_low:{t:"❤️ Kibirli Prensin Dönüşü",p:"Karl kendini yeniden fazlalık ve sevilmemiş hissetti. Eski soğuk, alaycı maskesini takıp ticaret gemisiyle Kuzey Denizi'ne açıldı.",mem:"m_karl",mt:"🍷 Karl'ın Kırılganlığı",md:"Karl'ın şakalarının ardındaki kalbi okursun (+6 Karl başlangıcı & Deja Vu kartı)."},
    ka_high:{t:"❤️ Şımarık Bir Skandal",p:"Karl seni şımartmak için tüm sınırları aştı; dev şölenler ve çılgın hediyeler hem hazineyi tüketti hem prenslikte büyük bir skandal kopardı.",mem:"m_kedi",mt:"🐱 Şömine Kedisinin Ayarı",md:"Karl'ı tatlı bir bakışla frenlersin; Karl barı artık 100'de taşmaz!"},
    p_low:{t:"🌾 Kıtlık ve Meşaleler",p:"Kış uzun sürdü, ambarlar boşaldı. Aç kalan vadi köylüleri bir gece ellerinde meşalelerle demir kapıya dayandı; taht salonu düştü.",mem:"m_bereket",mt:"🌾 Kış Ambarı Hesabı",md:"Kıtlığı aylar önceden görürsün (+6 Halk başlangıcı & özel bereket Deja Vu kartı)."},
    p_high:{t:"🌾 Altın Avcılarının İstilası",p:"Vadin öylesine zenginleşti ki açgözlü komşu dükler ordularını toplayıp şatona göz dikti. Savunmasız kalan zenginlik kuşatmayla son buldu.",mem:"m_sur",mt:"🛡️ Altın Surları",md:"Zenginliği akıllıca korursun; Halk barı 100'e yaklaşınca yumuşak frenler."}
  };

  const SAGAS={
    s_eng1:{ch:"raven",tag:"📜 Destan: İngiliz Gölgesi I",tx:"Gözcü Otto kırmızı balmumlu bir pusula uzatıyor: 'İngiltere'den yeni saray casusları Kuzey limanına inmiş Leydim! Eski hesapları kapatmak için Lord Moritz'in izini sürüyorlar.'",l:["Kuzgunlarla sessizce iz sür",eff('mo',7,'ka',5),"Moritz soğukkanlıca başını salladı; gözcüler limana dağıldı.","s_eng2","🦅 Kuzgun Ağı"],ri:["Tüm surlara ve köylere alarm ver",eff('q',7,'p',6),"Meşaleler yandı; şato demir gibi ama köylüler biraz ürktü.","s_eng2",null]},
    s_eng2:{ch:"captain",tag:"📜 Destan: İngiliz Gölgesi II",tx:"Yüzbaşı Conrad iki İngiliz casusu vadi hanında kıstırdığını bildiriyor. Üzerlerinden şatonun gizli krokisi ve yüksek bir ödül fermanı çıkmış!",l:["Moritz'le bizzat sorgula",eff('mo',7,'r',5),"Casus itiraf etti: İngiliz elçisi Baron Heinrich'le gizli ittifak kurmuş!","s_eng3",null],ri:["Sahte rota verip serbest bırak",eff('ka',7,'q',5),"Karl kahkaha attı: 'Şimdi haftalarca yanlış dağda dönsünler!'","s_eng3",null]},
    s_eng3:{ch:"baron",tag:"📜 Destan: İngiliz Gölgesi III",tx:"Komşu Baron Heinrich, yanında İngiliz elçisiyle şato kapısına dayandı! 'Lord Moritz'i teslim edin, yoksa baharda ordularımız bu vadiye iner!'",l:["Karl'ın gemi toplarını surlara çıkar",eff('q',8,'p',6),"Baron surlardaki parıltıyı görünce yüzü bembeyaz kesildi!","s_eng4",null],ri:["Elçiyi şömine başına davet edip diplomasi yap",eff('r',6,'ka',5),"Zekân ve asaletin İngiliz elçisini bile şaşırttı; zaman kazandınız.","s_eng4",null]},
    s_eng4:{ch:"karl",tag:"📜 Destan: İngiliz Gölgesi FİNAL",tx:"Zafer! İngiliz elçisi eli boş döndü, Baron tazminat yolladı. Karl kadehini kaldırıyor: 'Kraliçem, barışı nasıl kutlayalım?'",l:["Tazminatla vadi köylerine kış şenliği ver",eff('p',8,'q',4),"Bütün vadi 'Yaşasın Leydi Doğa!' diye inledi! (Destan Bitti)",null,"🏆 Barış Mimarları"],ri:["Ailemizle şömine başında huzurlu gece yap",eff('m',8,'r',4),"Alice ve ikizlerin kahkahaları arasında en tatlı kutlama!",null,"🏡 Şömine Huzuru"]},

    s_bro1:{ch:"bard",tag:"📜 Destan: Kayıp Kardeş I",tx:"Ozan Lukas türküsünü bitirip fısıldıyor: 'Leydim, güneydeki nehir kasabasında Lord Moritz'e ikizi kadar benzeyen bir demirci gördüm!'",l:["Moritz'e hemen söyle, umudunu saklama",eff('mo',8,'m',4),"Moritz'in gözlerinde yıllardır ilk kez o çocuksu ışık yandı!","s_bro2",null],ri:["Önce Conrad'ı gizlice yollayıp doğrulat",eff('q',6,'mo',4),"Temkinli hamle; Moritz'i boş yere incitmek istemedin.","s_bro2",null]},
    s_bro2:{ch:"moritz",tag:"📜 Destan: Kayıp Kardeş II",tx:"Haber doğru! Genç demircinin kolunda eski aile mührü var. Moritz tereddütle bakıyor: 'Ya beni hatırlamazsa, ya bunca yıl sonra öfkeliyse Doğa?'",l:["'Yanında ben de geleceğim Moritz'",eff('mo',8,'q',5),"Moritz gözleri dolarak alnından öptü; Thunder eyerlendi!","s_bro3",null],ri:["Onu şatoya şeref konuğu olarak davet et",eff('q',6,'ka',4),"Zarif ve güvenli davet; yuvadan ayrılmadan kavuşma!","s_bro3",null]},
    s_bro3:{ch:"alice",tag:"📜 Destan: Kayıp Kardeş III",tx:"Kavuşma günü! Genç demirci avluya girdiğinde Alice koşup elinden tutuyor: 'Sen Moritz babamın kayıp kardeşi misin? Gözlerin tıpkı onun gibi!'",l:["İki kardeşi baş başa bırakıp izle",eff('mo',7,'r',4),"Yirmi yıllık hasret tek bir kucaklaşmayla eriyip gitti...","s_bro4",null],ri:["Sıcak çay ve taze ekmek kokulu sofra kurdur",eff('m',7,'p',4),"Moritz sıcak ekmeğin kokusunu alınca gözyaşlarını tutamadı.","s_bro4",null]},
    s_bro4:{ch:"smith",tag:"📜 Destan: Kayıp Kardeş FİNAL",tx:"Moritz'in kardeşi şato atölyesinde Usta Georg ile çalışmak istiyor! Karl gülüyor: 'Ailemiz büyüdükçe büyüyor Doğa!'",l:["Şatonun baş ustası unvanı ve sıcak ev ver",eff('p',8,'ka',4),"Şatonun zırhları ve köyün sabanları en usta ellerde! (Destan Bitti)",null,"⚒️ Usta Demirhane"],ri:["Eski kasabasındaki borçlarını kapatıp özgür bırak",eff('r',7,'q',4),"Hem kardeşini hem eski kasabasını onurlandırdın!",null,null]},

    s_com1:{ch:"priest",tag:"📜 Destan: Kızıl Yıldız I",tx:"Gece gökyüzünde kızıl kuyruklu bir yıldız belirdi! Peder Anselm titreyerek geliyor: 'Köylüler bunu kıyamet alameti sanıp şapele doluştu.'",l:["Halka bunun doğal bir gök olayı olduğunu anlat",eff('p',7,'r',6),"Modern bilgin halkı sakinleştirdi ama rahipler kuşkulandı.","s_com2",null],ri:["Peder'le birlikte avluda barış duası yap",eff('r',7,'q',5),"Kilise seni göklere çıkardı, panik bir gecede dindi.","s_com2",null]},
    s_com2:{ch:"bishop",tag:"📜 Destan: Kızıl Yıldız II",tx:"Kızıl yıldız bahanesiyle yüksek Piskopos Elçisi şatoya geldi! 'Duyduğumuza göre şifacı Maria'nın yanında geleceği bilen bir kadın varmış. Kitaplarınızı göreceğim!'",l:["Nazlı'nın günlüğünü sakla, şifahaneyi gezdir",eff('r',7,'mo',5),"Elçi temizlik ve şifa düzenine hayran kaldı; şüpheleri azaldı!","s_com3",null],ri:["Karl'la şölen verip elçinin dikkatini dağıt",eff('ka',7,'r',5),"Karl'ın nadir şarapları elçiyi yumuşattı ama ertesi gün hâlâ tetikte.","s_com3",null]},
    s_com3:{ch:"maria",tag:"📜 Destan: Kızıl Yıldız III",tx:"Tam o hafta nehir köyünde ateşli salgın patladı! Maria fısıldıyor: 'Elçi bizi izliyor Doğa. Kaynar su ve kompres yaparsak can kurtarırız ama cadılık diyebilir.'",l:["İnsan hayatı önce gelir — modern müdahale yap!",eff('p',8,'r',6),"Ateş düştü, çocuklar kurtuldu! Elçi gözlerine inanamadı.","s_com4","🌿 Şifahane"],ri:["Tıbbi yöntemleri dualar ve otların ardına gizle",eff('r',7,'m',4),"Hem canlar kurtuldu hem elçi bunu 'ilahi şifa' sanıp kutsadı!","s_com4","🌿 Şifahane"]},
    s_com4:{ch:"bishop",tag:"📜 Destan: Kızıl Yıldız FİNAL",tx:"Salgın bitti, kızıl yıldız silindi. Piskopos Elçisi eğiliyor: 'Hakkınızda yanılmışım Leydi Doğa. Şatonuza hangi kilise imtiyazını yazayım?'",l:["'Şifahanemize dokunulmazlık fermanı verin'",eff('q',7,'ka',4),"Altın mühürlü ferman asıldı; şifacılık artık dokunulmaz! (Destan Bitti)",null,"📜 Şifa Fermanı"],ri:["'Köylülerin kilise vergisini bu kış affedin'",eff('p',8,'r',4),"Halk gözyaşlarıyla adını haykırdı!",null,null]},

    s_trd1:{ch:"merchant",tag:"📜 Destan: Kuzey Filosu I",tx:"Tüccar Wilhelm tuzlu ceketini silkeleyip geliyor: 'Prens Karl'ın iki gemisi Kuzey Denizi'nde korsan ablukasında! Fidye mi ödeyelim, filo mu çıkaralım?'",l:["Karl'ın hızlı kadırgalarıyla ablukayı yar!",eff('ka',8,'m',5),"Karl kılıcını kuşanıp gülümsedi: 'Deniz havası iyi gelecek!'","s_trd2",null],ri:["Tüccar loncasıyla anlaşıp ablukayı satın al",eff('q',6,'p',5),"Akıllıca bir hamle; tek damla kan akmadan yol açıldı.","s_trd2",null]},
    s_trd2:{ch:"karl",tag:"📜 Destan: Kuzey Filosu II",tx:"Filo zaferle döndü! Ambardan Venedik cam mercekleri, ipekler ve Doğu'dan çay yaprakları çıktı. Karl göz kırpıyor: 'İlk seçim kraliçemin!'",l:["İpekleri satıp köy yollarını yaptır, çayı ayır",eff('p',8,'ka',4),"Akşam şöminede çay içerken vadi zenginleşti!","s_trd3","⚓ Altın Filo"],ri:["Cam merceklerle kuleye gözlemevi kurdur",eff('mo',7,'r',5),"Alice ve Moritz bütün gece yıldız haritası çizdi!","s_trd3","🔭 Yıldız Kulesi"]},
    s_trd3:{ch:"merchant",tag:"📜 Destan: Kuzey Filosu III",tx:"Kuzey limanındaki tüccar loncası 10 yıllık özel baharat anlaşması istiyor ama liman vergisinde indirim talep ediyor.",l:["İndirimi ver, köylülere de ticaret payı ekle",eff('p',7,'q',5),"Hem Karl'ın filosu büyüdü hem köylüler zenginleşti!","s_trd4",null],ri:["Tam vergi iste, egemenlikten taviz verme",eff('q',7,'ka',5),"Lonca sert duruşuna saygı duyup şartlarını kabul etti.","s_trd4",null]},
    s_trd4:{ch:"mayor",tag:"📜 Destan: Kuzey Filosu FİNAL",tx:"Kuzey ticaretiyle vadi pazarı iki kat büyüdü! Muhtar Hans soruyor: 'Büyük bahar panayırı mı kuralım, okul ve taş değirmen mi yapalım?'",l:["Açık panayır kur, vadi diyarın kalbi olsun!",eff('ka',7,'r',4),"Her mevsim müzik ve renk vadine akmaya başladı! (Destan Bitti)",null,null],ri:["Çocuklara okul ve taş değirmen yaptır",eff('m',7,'q',4),"Hem eğitimli yeni nesil hem bereket! (Destan Bitti)",null,"📚 Vadi Okulu"]},

    s_fam1:{ch:"alice",tag:"📜 Destan: Yuvanın Yıldızları I",tx:"Alice büyüyüp zeki bir genç kıza dönüşüyor. Elinde iki tahta kılıç ve kitapla geliyor: 'Anneciğim, ikiz kardeşlerim hep peşimde! Onlara ne öğreteyim?'",l:["Hem kitap okumayı hem at binmeyi öğret",eff('m',7,'r',4),"Alice gururla gülümsedi; ikizler avluda ablasını izliyor!","s_fam2",null],ri:["Maria'nın yanında şifalı otları tanısınlar",eff('p',6,'ka',4),"Üç çocuk bahçede papatya toplarken şato huzurla doldu.","s_fam2",null]},
    s_fam2:{ch:"nanny",tag:"📜 Destan: Yuvanın Yıldızları II",tx:"Dadı Marta gülerek geliyor: 'Leydim! İkizlerden biri Moritz'in kuzgunlarına peynir yediriyor, diğeri Karl'ın haritasına gemi çiziyor!'",l:["Bırak kendi doğalarında büyüsünler",eff('m',8,'q',5),"Moritz ve Karl kapıdan bakışıp kahkaha attı: 'Tıpkı ikimiz!'","s_fam3",null],ri:["İkisine de şato adabı ve ortak ders koy",eff('q',7,'m',4),"Disiplinli ama sevgi dolu bir düzen kuruldu.","s_fam3",null]},
    s_fam3:{ch:"karl",tag:"📜 Destan: Yuvanın Yıldızları III",tx:"Karl ilk kez ikizleri ve Alice'i aynı anda Thunder'ın yanına götürüp binicilik öğretiyor ama büyük ikiz fazla cesur atlıyor!",l:["Bırak babalarının yanında cesaret kazansınlar",eff('ka',7,'m',5),"Karl ve Moritz çocukları havada yakalayıp kahkahaya boğuldu!","s_fam4",null],ri:["Hemşire refleksiyle hemen koruyucu kurallar koy",eff('m',7,'ka',5),"Karl gülümseyerek 'Anne otoritesi kazandı!' dedi.","s_fam4",null]},
    s_fam4:{ch:"alice",tag:"📜 Destan: Yuvanın Yıldızları FİNAL",tx:"Komşu bir dükten Alice için görkemli bir nişan teklifi geldi. Alice sana bakıyor: 'Anneciğim, ben kendi yolumu seçmek istiyorum.'",l:["'Sen özgürsün kızım; kalbin kime isterse!'",eff('m',8,'r',5),"Karl: 'Benim kızımı kimse zorlayamaz!' Alice sana sarıldı! (Destan Bitti)",null,"🌸 Özgür Alice"],ri:["'Önce dükü tanıyıp test edelim, son söz senin'",eff('q',7,'ka',4),"Hem diplomatik hem annece bir denge! (Destan Bitti)",null,null]},

    s_zmn1:{ch:"maria",tag:"📜 Destan: 7/0 Yankısı I",tx:"Dolunay gecesi Maria elinde Nazlı'nın günlüğüyle geliyor: 'Doğa, şato bahçesindeki kuru taşın altından tıpkı İngiltere'deki gibi soğuk bir rüzgâr esiyor.'",l:["Moritz'le gidip taşa bak, korkmadan yüzleş",eff('mo',7,'r',5),"Moritz elini sıkıca tuttu; taşın üstünde '7/0' izi parladı.","s_zmn2",null],ri:["Taşın üstüne gül fidanı dik, geçmişi kapat",eff('ka',7,'mo',4),"Karl küreği aldı: 'Evimiz burası, hiçbir yere gitmiyoruz!'","s_zmn2",null]},
    s_zmn2:{ch:"moritz",tag:"📜 Destan: 7/0 Yankısı II",tx:"O gece tuhaf bir rüya gördün: İstanbul'da martı sesleri... Uyandığında Moritz başucunda saçlarını okşuyor: 'Özlediğin günler oluyor mu Doğa?'",l:["'Bazen vapurları özlüyorum ama kalbim burada'",eff('mo',8,'q',4),"Moritz seni göğsüne çekip sabaha kadar saçlarını kokladı.","s_zmn3",null],ri:["'Burada kurduğumuz aile bütün çağlara bedel'",eff('m',7,'r',4),"Karl sabah kahvaltısını odaya getirdi; üçlü sıcak gülümseme!","s_zmn3",null]},
    s_zmn3:{ch:"raven",tag:"📜 Destan: 7/0 Yankısı III",tx:"Gözcü Otto bembeyaz bir kuzgunun ayağından garip bir kâğıt çıkarıyor: Üzerinde sadece modern rakamlarla '04.12' yazıyor!",l:["Nazlı'nın günlüğüne sakla, zamanın selamı bu",eff('mo',6,'r',5),"Kaderin seni buraya bilerek bıraktığını hissettin.","s_zmn4",null],ri:["Şöminede gülümseyerek yak: 'Bugünü yaşıyorum'",eff('r',6,'mo',4),"Külden yükselen kıvılcımlar en huzurlu geceyi aydınlattı.","s_zmn4",null]},
    s_zmn4:{ch:"karl",tag:"📜 Destan: 7/0 Yankısı FİNAL",tx:"4 Aralık yeniden geldi! Şömine gürül gürül yanıyor; Karl elinde sıcak çikolata, Moritz elinde yıldız broşu, Alice ve ikizler etrafında!",l:["İkisinin elini tutup 'Sonsuzluğa: 7/0!' de",eff('m',8,'q',4),"Kalbinde tanımsız ve sonsuz bir huzur! (Destan Bitti)",null,"✨ 7/0 Sonsuzluk"],ri:["Bugünü tüm vadi halkıyla bayram ilan et",eff('p',8,'r',4),"4 Aralık artık 'Kraliçe Doğa Günü' olarak kutlanıyor!",null,"🎂 4 Aralık Bayramı"]},

    s_trn1:{ch:"baron",tag:"📜 Destan: Büyük Turnuva I",tx:"Bahar açarken beş komşu baron şatonun çayırında büyük bir Şövalye Turnuvası düzenlemek istiyor. Karl heyecanlı, Moritz temkinli.",l:["Turnuvayı kabul et, güvenliği Moritz yönetsin",eff('ka',7,'p',5),"Hem şatonun şanı yayıldı hem kuzgun gözcüler hazır!","s_trn2",null],ri:["Sadece barış meclisi kur, dövüşü yasakla",eff('r',7,'ka',5),"Kilise ve halk bu medeni kararı alkışladı.","s_trn2",null]},
    s_trn2:{ch:"smith",tag:"📜 Destan: Büyük Turnuva II",tx:"Demirci Georg koşarak geliyor: 'Leydim, yabancı bir şövalyenin mızrak ucu kurallara aykırı keskinleştirilmiş! Hedefi Prens Karl olabilir!'",l:["Mızrağı herkesin önünde denetleyip diskalifiye et",eff('q',7,'r',4),"Karl tribüne dönüp sana öpücük gönderdi; hileci kovuldu!","s_trn3",null],ri:["Moritz'e haber ver, mızrağı geceden değiştirsin",eff('mo',7,'q',4),"Şövalye sahada rezil oldu; tek kavga bile çıkmadı!","s_trn3",null]},
    s_trn3:{ch:"bard",tag:"📜 Destan: Büyük Turnuva III",tx:"Akşam şöleninde kibirli bir baron 'Kadın sözüyle şato mu yönetilir?' diye laf atıyor!",l:["Zehir gibi zekânla onu herkesin önünde sustur",eff('q',8,'r',5),"Salon kahkahaya boğuldu; baron bir daha başını kaldıramadı!","s_trn4",null],ri:["Bırak Moritz'in bakışı ve Karl'ın kadehi cevap versin",eff('ka',7,'p',4),"İki kuzen aynı anda ayağa kalkınca baron anında özür diledi!","s_trn4",null]},
    s_trn4:{ch:"captain",tag:"📜 Destan: Büyük Turnuva FİNAL",tx:"Turnuva zaferle bitti! Beş lord senin arabuluculuğunla 'Kuzey Barış Paktı'nı imzalamaya hazır.",l:["Ortak ticaret ve salgın yardımlaşma maddesi ekle",eff('p',8,'q',4),"Vadin artık bölgenin barış ve şifa başkenti! (Destan Bitti)",null,"🕊️ Kuzey Paktı"],ri:["Şatonun sınırlarını dokunulmaz ilan eden mühür ekle",eff('q',8,'p',4),"Artık hiçbir ordu duvarlara yaklaşamaz! (Destan Bitti)",null,"🛡️ Demir Pakt"]},

    s_plg1:{ch:"mayor",tag:"📜 Destan: Beyaz Kış I",tx:"Doğu yolundan gelen kervanda ağır kış humması görüldü! Muhtar Hans soruyor: 'Kervanı kovalım mı, karantina çadırı mı kuralım?'",l:["Modern hemşirelik: Sıcak karantina çadırı kur!",eff('p',7,'q',5),"Hastalar izole edildi; köyde kimseye bulaşmadı!","s_plg2",null],ri:["Sıcak erzak bırakıp sınırı geçici kapat",eff('q',6,'p',5),"Köy korundu ama kervandakiler soğukta zorlandı.","s_plg2",null]},
    s_plg2:{ch:"maria",tag:"📜 Destan: Beyaz Kış II",tx:"Karantinada su kaynatıp temiz bez dağıttın. Genç bir rahip bunu görüp 'Leydi Doğa suyla büyü yapıyor' diye koşmuş!",l:["Peder'i çadıra getirip iyileşenleri göster",eff('r',7,'m',4),"Peder Anselm gözleriyle görünce eğilip özür diledi!","s_plg3",null],ri:["Moritz o genç rahiple kısa ve net konuşsun",eff('mo',7,'r',5),"Söylenti anında kesildi ama kilise mesafeli kaldı.","s_plg3",null]},
    s_plg3:{ch:"nanny",tag:"📜 Destan: Beyaz Kış III",tx:"Dadı Marta telaşlı: 'Leydim, çadıra gidip geliyorsunuz, ya hastalık ikizlere bulaşırsa? Bir süre çocuk odasından uzak mı dursanız?'",l:["Her dönüşte sıcak su ve sabunla arın, devam et",eff('p',6,'m',4),"Modern hijyen harika işledi; herkes güvende!","s_plg4",null],ri:["Çadırı Maria'ya devret, bu hafta çocuklarla kal",eff('m',8,'p',5),"İkizler ve Alice güvende; Maria işleri yürüttü.","s_plg4",null]},
    s_plg4:{ch:"mayor",tag:"📜 Destan: Beyaz Kış FİNAL",tx:"Karantina bitti, herkes iyileşti! Kervan başı teşekkür olarak nadir kitaplar ve altın bıraktı.",l:["Kitaplarla şatoda kütüphane kur, baharatı dağıt",eff('r',6,'ka',4),"Hem bilgi hem bereket vadine yerleşti! (Destan Bitti)",null,"💊 Şifacı Kraliçe"],ri:["Köye kalıcı taş hamam ve temiz çeşme yaptır",eff('p',8,'q',4),"Temiz su sayesinde vadi bir daha salgın görmedi! (Destan Bitti)",null,"⛲ Temiz Çeşme"]}
  };

  const DEJAVU=[
    {id:"dv_taht",req:"m_taht",ch:"baron",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Baron Heinrich'in bu akşam doğu surlarındaki zayıf noktayı ölçeceğini önceki yaşamından hatırlıyorsun!",l:["Doğu duvarına şimdiden ağır nöbet dik",eff('q',8,'p',4),"Baron surları görünce yüzü düştü; planı çöktü!"],ri:["'Doğu surlarını dün güçlendirdik' diye gülümse",eff('mo',7,'r',4),"Baron yutkundu: 'Aklımı mı okuyorsunuz Leydim?'"]},
    {id:"dv_denge",req:"m_denge",ch:"captain",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Önceki döngüde aşırı sert kararlar yüzünden meclisin kapılarını kilitlediklerini hatırlıyorsun. Conrad bugün ağır ceza öneriyor.",l:["Cezayı yumuşat, adaleti saygıyla kur",eff('p',8,'q',4),"Meclisteki herkes derin bir nefes alıp eğildi!"],ri:["Sadece liderleri uyar, halka af ilan et",eff('r',7,'q',4),"Tahtın hiç olmadığı kadar sevilen bir hale geldi."]},
    {id:"dv_kilise",req:"m_kilise",ch:"bishop",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Piskopos Elçisi cübbesinin altında sahte mühürlü suçlama fermanı saklıyor — önceki yaşamında seni bununla vurmuştu!",l:["Daha o açmadan sahte mührü ifşa et!",eff('r',8,'q',4),"Elçi bembeyaz oldu ve şatoyu terk etti!"],ri:["Moritz'e işaret ver, belgeyi yolda değiştirsin",eff('mo',8,'r',4),"Elçi keseyi açınca boş kâğıt çıktı; kriz bitti!"]},
    {id:"dv_laik",req:"m_laik",ch:"priest",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Peder Anselm'in şato muhafızlarının başına kendi rahip yardımcısını koymak isteyeceğini geçmiş hayattan biliyorsun.",l:["'Şapel sizindir, kılıçlar Moritz'indir' de",eff('q',7,'r',4),"Peder kesin ama zarif tonun karşısında geri çekildi."],ri:["Şapele kütüphane sözü verip asker işini kapat",eff('r',7,'ka',4),"Peder kitap hediyesine sevinip talebi unuttu!"]},
    {id:"dv_anne",req:"m_anne",ch:"maria",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Çocuk odasına sızan o soğuk kış öksürüğünün kaynağını hatırladın: Kuzey penceresindeki gizli taş çatlağı!",l:["Taş ustalarını hemen çağırıp çatlağı kapat",eff('m',8,'q',4),"İkizler ve Alice kışı tek öksürük olmadan geçirdi!"],ri:["Maria ile önleyici ıhlamur-bal kürü dağıt",eff('p',8,'r',4),"Hem çocukların hem vadi bebekleri sapasağlam!"]},
    {id:"dv_yuva",req:"m_yuva",ch:"alice",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Geçmiş döngüde dış dünyadan kopunca sınırların zayıfladığını hatırlıyorsun. Alice 'Meclise seninle girebilir miyim?' diyor.",l:["'Gel kızım, hem yuvamız bir arada hem taht güçlü!'",eff('q',7,'r',4),"Alice yanında otururken elçiler asaletinize hayran kaldı!"],ri:["'Toplantıyı hemen bitireyim, bütün öğleden sonra senin!'",eff('m',7,'ka',4),"Hem devlet işleri yürüdü hem yuvan sıcacık kaldı."]},
    {id:"dv_moritz",req:"m_moritz",ch:"moritz",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Moritz'in gözlerindeki o sessiz gölgeyi tanıdın — önceki hayatta kimseyi üzmemek için çekip gitmeden önce böyle bakmıştı.",l:["Tek kelime etmeden kollarına atılıp 'Gitme' de",eff('mo',9,'ka',4),"Moritz seni sıkıca sardı: 'Sen benim içimi görüyorsun...'"],ri:["Karl'ı da çağırıp üçlü açık yürekli sohbet yap",eff('ka',7,'q',4),"İki kuzen arasındaki görünmez bulutlar dağıldı!"]},
    {id:"dv_siginak",req:"m_siginak",ch:"moritz",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Moritz'in aşırı koruma içgüdüsünün Karl'la büyük kavgaya dönüştüğünü hatırlıyorsun. Koridorda sesler yükselmek üzere!",l:["İkisinin arasına girip Moritz'in elini kalbine koy",eff('mo',7,'q',4),"Gerilim saniyeler içinde kahkahaya döndü!"],ri:["İkisini de Alice'in akşam oyununa hakem tayin et",eff('m',8,'r',4),"Çocukların gülüşü bütün kıskançlıkları sildi!"]},
    {id:"dv_karl",req:"m_karl",ch:"karl",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Karl'ın yine o eski alaycı zırhını takıp gemisine kaçmaya hazırlandığını bir bakışta anladın!",l:["'Şatonun tembel kedisini bırakıp gidemezsin Prens'",eff('ka',9,'mo',4),"Karl'ın maskesi anında düştü, kahkahayla alnından öptü!"],ri:["Alice'i babasının çalışma odasına gönder",eff('m',8,'q',4),"Alice babasına sarılınca Karl'ın tüm kırgınlığı uçtu!"]},
    {id:"dv_kedi",req:"m_kedi",ch:"karl",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Karl yine bütün hazineyi bitirecek çılgın bir balo planlıyor — önceki hayatta bu skandalla taht sarsılmıştı!",l:["'Gösteriş değil, şöminede sıcak çikolata yeter'",eff('q',7,'ka',4),"Karl güldü: 'Haklısın kraliçem, hazineyi kurtardın!'"],ri:["Baloyu mütevazı bir köy hasat şenliğine çevir",eff('p',8,'r',4),"Hem Karl eğlendi hem bütün vadi seni alkışladı!"]},
    {id:"dv_bereket",req:"m_bereket",ch:"mayor",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Bu kışın iki kat sert geçeceğini ve vadi değirmenlerinin donacağını önceki yaşamından net hatırlıyorsun!",l:["Sonbahar bitmeden gizlice tüm ambarları doldurt",eff('p',9,'q',4),"Sert kışta komşular kıtlık çekerken vadin bolluk içinde!"],ri:["Tüccar Wilhelm'le şimdiden tahıl anlaşması yap",eff('ka',7,'r',4),"Karl hayran kaldı: 'Sen gerçek bir kâhinsin Doğa!'"]},
    {id:"dv_sur",req:"m_sur",ch:"captain",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Vadinin aşırı zenginliğinin açgözlü dükleri çektiğini geçmiş yaşamından biliyorsun. Altın konvoyları fazla gösterişli.",l:["Altınları sessiz gece kervanlarıyla taşıt",eff('mo',7,'p',4),"Komşu dükler hiçbir şey fark etmedi; vadin güvende."],ri:["Gelirin yarısını sınır kulelerine ayır",eff('q',8,'ka',4),"Artık kimse bu zenginliğe göz dikemez!"]}
  ];

  const TWISTS=[
    ["t0","Üstelik dışarıda bastıran tipi yüzünden yollar üç gün kapalı kalacak."," (kış stoklarını zorlayarak)"," (sıcak kalmayı seçerek)",1,-1],
    ["t1","Kapı eşiğinden bunu duyan Peder Anselm Kilise'nin gözünün üstünüzde olduğunu hatırlatıyor."," (Peder'e aldırmadan)"," (Peder'in rızasını gözetip)",0,1],
    ["t2","Köşede duran Karl muzipçe göz kırpıp 'Hazine benden, son söz kraliçemin!' diye fısıldıyor."," (Karl'ın cesaretiyle)"," (Karl'ı gülerek dizginleyip)",1,0],
    ["t3","Moritz haritanın başından başını kaldırıp 'Arkandayım ama bedelini iyi tart Doğa' diyor."," (Moritz'in uyarısına uyup)"," (içgüdüne güvenip)",0,0],
    ["t4","O sırada kapıdan bakan küçük Alice meraklı gözlerle 'Ben de yardım edebilir miyim Anneciğim?' diyor."," (Alice'i de katıp)"," (Alice'i oyuna gönderip)",-1,1],
    ["t5","Tam o gün komşu prenslikten iki elçi şatoda misafir olarak olan biteni izliyor."," (elçilere güç gösterip)"," (diplomatik zarafetle)",1,0],
    ["t6","Şato mutfağında ikizlerin akşam maması hazırlanırken bütün hizmetkârlar vereceğin kararı bekliyor."," (aile huzurunu öne alıp)"," (şato düzenini öne alıp)",0,0],
    ["t7","Üstelik vadi pazarında vergi haftası yaklaştığı için halkın kulağı şatodan çıkacak her sözde."," (halkın gönlünü alıp)"," (hazine disiplinini koruyup)",1,-1],
    ["t8","Maria elindeki ot sepetiyle geçerken 'Unutma kızım, bu çağda her adım yankı yapar' diye fısıldıyor."," (modern vicdanınla)"," (çağın kurallarıyla)",0,1],
    ["t9","Sınır kulelerinden gelen son kuzgun, kuzey baronlarının en ufak zayıflığı kolladığını yazmış."," (demir kararlılıkla)"," (akıllı manevrayla)",1,0],
    ["t10","Şöminenin çıtırtısı altında ikizlerden biri uyurken diğeri gülerek elini uzatıyor."," (çocukların gülüşüyle)"," (ciddi kraliçe tavrıyla)",-1,0],
    ["t11","Kuzey Denizi'nden yeni dönen tüccar gemileri limanda senin mührünü bekliyor."," (ticareti hızlandırıp)"," (yerli üreticiyi koruyup)",0,1],
    ["t12","Pazar çanları vadide yankılanırken köylüler şato avlusunda dilekçe kuyruğu oluşturmuş."," (herkesin önünde ilan edip)"," (kapalı mecliste halledip)",1,0],
    ["t13","Ahırlardan gelen kişneme sesiyle siyah aygır Thunder bile havadaki gerilimi hissetmiş gibi."," (hızlı ve cesurca)"," (sabırlı ve soğukkanlıca)",0,-1],
    ["t14","Ozan Lukas lavtasını kucağına almış; bu kararın yarın bütün diyarda türkü olacağı kesin."," (cömert bir jestle)"," (sade ve ölçülü biçimde)",1,0],
    ["t15","Dışarıda mevsim dönüyor; erzak depolarının yeniden sayılacağı kritik bir haftadasınız."," (gelecek mevsimi düşünüp)"," (bugünün derdini çözüp)",0,0],
    ["t16","Şato muhafızları ile köy gençleri arasında dün akşam ufak bir rekabet çıkmış, ortam hareketli."," (tatlıya bağlayarak)"," (keskin otoriteyle)",-1,1],
    ["t17","Gecenin sessizliğinde iki taşlı yıldız kolyen şömine ateşinde parlıyor."," (Moritz'in sakinliğiyle)"," (Karl'ın neşesiyle)",0,0],
    ["t18","Piskoposluktan gelen son mektup hâlâ masanın köşesinde mühürlü duruyor."," (Kilise'yi gözeterek)"," (bağımsızlığını koruyarak)",0,1],
    ["t19","Vadideki yaşlılar bu yılın 'Yedi Bölü Sıfır' kadar mucizevi geçeceğini konuşuyor."," (büyük vizyonla)"," (elindeki huzuru koruyup)",1,-1],
    ["t20","Şatonun yüksek burcunda kuzey rüzgârı bayrakları sertçe dalgalandırıyor."," (rüzgâra karşı durup)"," (akışına göre yön verip)",0,0],
    ["t21","Büyük salondaki şamdanlar yeni yakılmış, gölgeler taş duvarlarda uzuyor."," (açık ve net bir emirle)"," (gizli bir fısıltıyla)",1,0],
    ["t22","Vadiden gelen taze ekmek ve çam kokusu taş pencereden içeri doluyor."," (sıcak bir tebessümle)"," (resmi mühürle)",-1,0],
    ["t23","Ahırda Thunder'ın eyeri henüz çözülmemiş, her an yola çıkılabilecek bir gün."," (hemen harekete geçip)"," (bir gece daha bekleyip)",0,1],
    ["t24","Kütüphanede Nazlı'nın günlüğü masanın köşesinde sessizce duruyor."," (geçmişten ders alıp)"," (yeni bir sayfa açıp)",0,0],
    ["t25","Komşu köyün çanları akşam ayini için ağır ağır çalmaya başlamış."," (geleneklere saygıyla)"," (yenilikçi bir adımla)",0,1],
    ["t26","Avluda kar taneleri yavaşça taşlara inerken şato garip bir dinginliğe bürünmüş."," (sakin bir kararla)"," (cesur bir hamleyle)",-1,1],
    ["t27","Tüccar arabalarının tekerlek sesleri aşağı yoldan yankılanıyor."," (kârlı yolu seçip)"," (adil yolu seçip)",1,0],
    ["t28","Şöminenin önünde beyaz kedi Missy kıvrılmış, olan biteni tek gözüyle izliyor."," (tatlı bir şakayla)"," (ciddi bir kararla)",0,-1],
    ["t29","Yılın en uzun gecesi yaklaşırken herkes Kraliçe Doğa'nın bilgeliğine güveniyor."," (kalbinin sesini dinleyip)"," (aklının sesini dinleyip)",0,0]
  ];

  const BASE=[
    // MORITZ (7)
    ["mo1","moritz","Moritz şifreli sınır raporunu masaya koydu: 'Batı geçidinde kimliği belirsiz atlılar kamp kurmuş Doğa.'","Gizli gözcülerle iz sür",'mo','ka',"Moritz başını salladı: 'Sessiz bilgi kılıçtan keskindir.'","Barışçıl haberci gönder",'p','q',"Gelenler uzak bir ticaret kafilesi çıktı; gerilim bitti."],
    ["mo2","moritz","Moritz gece yarısı eski İngiltere kâbuslarından biriyle uyanmış, soğuk taş pencereden ormana bakıyor.","Arkadan sarılıp başını sırtına yasla",'mo','q',"Moritz derin bir nefes bıraktı; bütün gerginliği eridi.","Sıcak çay yapıp sabaha kadar yıldızları konuş",'m','ka',"Ağırbaşlı Lord Moritz o gece sadece senin için gülümsedi."],
    ["mo3","moritz","Moritz adalet divanında iki toprak beyinin nehir suyu kavgası için son hükmü sana bırakıyor.","Suyu köylülerin tarlalarına ortak paylaştır",'p','q',"Vadi halkı adaletine hayran kaldı; Moritz gururla gülümsedi.","Kanalı şato muhafızlarının kontrolüne al",'q','p',"Otoriten sarsılmaz hale geldi ama köylüler biraz söylendi."],
    ["mo4","moritz","Moritz kütüphanede Alice'e satranç öğretirken ikizler taşları devirip kahkaha atıyor; o da hiç kızmadan izliyor.","Yanlarına oturup ailece turnuva başlat",'m','q',"Şatonun en sıcak aile tablosu!","Moritz'e takıl: 'Kuzgunların efendisi çocuklara yenilmiş!'",'mo','r',"Moritz gözleri parlayarak seni yanağından öptü."],
    ["mo5","moritz","Moritz şatonun gizli kaçış tünellerini güçlendirmek için taş ustaları getirtmek istiyor.","Onayla, yuvanın güvenliği her şeyden önemli",'mo','p',"Gizli geçitler çelikle güçlendirildi; için artık tamamen rahat.","Mevcut kapıları onar, kalan altını köye harca",'p','mo',"Köylüler rahat nefes aldı, Karl tutumluluğunu alkışladı."],
    ["mo6","moritz","Moritz elinde iki taşlı yıldız kolyene bakıyor: 'Karl'la şömine başında çok güldünüz; içimden ufak bir kıskançlık geçti.'","'Dürüstlüğün beni her gün sana daha çok bağlıyor'",'mo','ka',"Moritz alnından öptü: 'Senden hiçbir şeyi gizleyemem.'","'İkinizin rengi ayrı ama gecenin sonunda hep seninleyim'",'ka','r',"Moritz'in yüzüne derin ve dingin bir huzur yerleşti."],
    ["mo7","moritz","Moritz eski bir Almanca şiir kitabı bulmuş, şömine başında sadece senin için okumak istiyor.","Başını göğsüne yaslayıp sabaha kadar dinle",'mo','q',"Ağırbaşlı Lord Moritz o gece sadece senin için şiirler okudu.","Alice ve Karl'ı da çağır, aile gecesi yap",'m','mo',"Şatonun en sıcak kış akşamı hafızalara kazındı."],

    // KARL (7)
    ["ka1","karl","Karl gümüş tepside sıcak çikolata ve böğürtlenle geliyor: 'Şatonun tembel kedisi, defterleri kapatıp at mı sürsek?'","Defteri kapat, Thunder'ı eyerleyelim!",'ka','q',"Karl kahkahayla elini öptü; rüzgârda harika bir öğleden sonra!","Önce köylülerin dilekçesini bitirelim Prens",'p','ka',"Karl göz kırptı: 'Akşam şömine başında ödeşiriz o zaman.'"],
    ["ka2","karl","Karl Venedik'ten zarif bir müzik kutusu getirmiş: 'Salonda şölen mi verelim, baş başa mı dinleyelim?'","Şömine başında baş başa dinleyelim",'ka','mo',"Karl şalını omuzlarına örtüp burnunun ucundan öptü; çok romantik!","Alice ve Moritz'i de çağır, birlikte dinleyelim",'m','ka',"Müzik kutusunun tınısında şatonun en huzurlu akşamı yaşandı."],
    ["ka3","karl","Karl avluda ikizler için tahta at oyarken parmağını hafifçe çizmiş ama çocuksu bir inatla saklıyor.","Hemşire otoritenle elini alıp bizzat pansuman yap",'ka','r',"Karl muzipçe sırıttı: 'Böyle bakacaksan her gün keserim elimi.'","Gülümseyip Maria'nın merhemini uzat",'m','ka',"Karl teşekkür edip oyma atları Alice'e hediye etti."],
    ["ka4","karl","Karl ticaret gelirleriyle komşu soylulara görkemli bir kış balosu düzenlemek istiyor.","Görkemli baloyu kur, diplomasi masada kazanılır",'q','p',"Bütün prenslik haftalarca şatonun ihtişamını konuştu!","Balo yerine köy meydanında halka açık şenlik yap",'p','q',"Karl başta şaşırdı ama halkla dans ederken çok eğlendi!"],
    ["ka5","karl","Karl eski bir rakibinin yük gemisini limanda ucuza kapatma fırsatı bulmuş: 'Hazinemiz taşar Doğa!'","Adil fiyattan al, kimsenin ahını alma",'r','ka',"Tüccarlar dürüstlüğüne hayran kalıp ömürlük dost oldu.","Fırsatı kullan, ticarette tereddüt olmaz",'ka','r',"Hazine doldu, Karl gururla gülümsedi ama fısıltılar çıktı."],
    ["ka6","karl","Karl terasta kar yağışını izlerken elini tutuyor: 'Alice'le barışmamı da, gerçekten sevmeyi de sana borçluyum.'","'Senin içindeki o sıcak kalbi ilk günden gördüm'",'ka','mo',"Karl gözleri parlayarak seni kucağına alıp döndürdü!","'Hep birlikte birbirimizi iyileştirdik Karl'",'m','q',"Karl başıyla onayladı; Moritz de kapıdan tebessümle izledi."],
    ["ka7","karl","Karl şato mahzenindeki en eski şarapları komşu dükün düğününe hediye yollamak istiyor.","Yolla Prens, güzel bir dostluk jesti olur",'q','r',"Komşu dük şatonun cömertliğini bütün diyara anlattı.","Şarap yerine vadi balı ve el yapımı kumaş yolla",'p','ka',"Köylülerin emeği taht salonlarında övgüyle anıldı!"],

    // ALICE (6)
    ["al1","alice","Alice elinde kömür kalemle çizdiği aile resmiyle geliyor: 'Anneciğim! Taht salonuna asabilir miyiz?'","Tahtın tam karşısına altın çerçeveyle asalım!",'m','q',"Alice havalara uçtu; gelen elçiler bile resme gülümseyerek baktı.","Aile odamızın baş köşesine asalım tatlım",'q','m',"Salon resmiyetini korudu, yuvanız ise sıcacık oldu."],
    ["al2","alice","Alice köydeki demircinin küçük kızını şato bahçesine oyun oynamaya çağırmış; bazı hizmetkârlar kaş çatıyor.","Harika yapmışsın kızım, bu şatoda herkes eşittir!",'p','q',"Köyde neşe patladı; Alice'in kalbi altın gibi büyüyor!","Hafta sonu oyun saati koyalım, derslerin aksamasın",'q','p',"Hem dostluk korundu hem şato düzeni bozulmadı."],
    ["al3","alice","Alice gizlice kuzgun kulesine çıkıp bir yavru kuşu beslemiş, üstü başı toz içinde sana gülümsüyor.","Kızma, birlikte ellerini yıkayıp kuşları tanıyalım",'m','r',"Moritz gülerek geldi: 'Kızımız geleceğin kuzgun efendisi!'","Yüksek kule tehlikeli, bir daha habersiz çıkma",'mo','m',"Alice başını eğip söz verdi, sonra boynuna sarıldı."],
    ["al4","alice","Alice babası Karl'la talim yaparken tahta kılıcı kırılmış; yeni talim kılıcı mı yoksa müzik dersi mi seçsin?","Demirciye en hafif talim kılıcını yaptır",'ka','r',"Karl gururla kızını alkışladı!","Kılıç yanında bir de arp dersi başlatalım",'r','ka',"Alice akşamları ikizlere harika ninniler çalmaya başladı."],
    ["al5","alice","Alice bahçede üşümüş beyaz bir yavru kedi bulup pelerinine sarmış: 'Adı Missy olsun, şöminede uyusun!'","Elbette tatlım, Missy artık şatonun prensesi!",'m','q',"Karl güldü: 'Şöminede artık iki şımarık kedi var!'","Ahırda Thunder'ın yanında sıcak yuva yapalım",'mo','m',"Thunder yeni minik arkadaşını hemen koruma altına aldı."],
    ["al6","alice","Alice akşam yemeğinde soruyor: 'Anneciğim, büyüyünce senin gibi şifacı mı olayım, yoksa şatoyu mu yöneteyim?'","'İkisini de yapabilirsin kızım, sınırın yok!'",'m','r',"Alice gözleri parlayarak sırtını dikleştirdi!","'Önce bilgelik ve sabır öğren, yolun kendiliğinden açılır'",'r','ka',"Peder Anselm bile bu cevabı takdirle başıyla onayladı."],

    // MARIA (6)
    ["ma1","maria","Maria temiz keten bezlerle geliyor: 'Doğa, steril sargıyı köy ebesine gösterirsek bebekler kurtulur ama rahipler konuşabilir.'","Öğret Maria, her bebek yaşamayı hak eder!",'p','r',"Köyde sağlıklı doğumlar arttı; anneler sana dua ediyor!","Sadece güvendiğin iki çırağa sessizce öğret",'r','p',"Kimsenin dikkatini çekmeden sessiz bir devrim başlattın."],
    ["ma2","maria","Maria sandıktan Nazlı'nın günlüğüne ait eski bir sabun tarifi çıkardı: 'Bütün vadide üretelim mi?'","Şatoda ve köyde sabun üretimi başlat!",'p','r',"Salgınlar yarıya düştü, üstelik Karl sabunları ihraç etti!","Sadece şato şifahanesi için gizlice üret",'r','p',"Şato tertemiz kaldı, kilise hiçbir şeyden şüphelenmedi."],
    ["ma3","maria","Maria dizlerinin kış soğuğunda ağrıdığını saklıyor ama şifahanede yürürken hafifçe aksıyor.","Hemen sıcak banyo ve dinlenme emri ver",'m','q',"Maria gözleri dolarak Türkçe fısıldadı: 'Allah razı olsun kızım.'","Ona iki genç yardımcı atayıp yükünü hafiflet",'q','p',"Şifahane hem büyüdü hem Maria rahat bir nefes aldı."],
    ["ma4","maria","Maria doğudan gelen kervanda nadir ateş düşürücü kökler bulmuş ama fiyatı oldukça yüksek.","Hazineyi aç, bütün sandığı şifahane için al",'p','ka',"Kış boyunca vadide tek bir ağır ateş vakası yaşanmadı.","Yarısını al, geri kalanını şato bahçesinde yetiştir",'ka','p',"Akılcı ve sürdürülebilir bir çözüm!"],
    ["ma5","maria","Maria fısıldıyor: 'Hizmetkârlardan biri uykunda Türkçe sayıkladığını duymuş; Peder'e anlatmasından korkuyorum.'","Hizmetkâra nazikçe 'Doğu'dan eski bir dua' de",'r','mo',"Hizmetkâr hayranlıkla başını eğdi; mesele anında kapandı!","Moritz'e söyle, hizmetkârı dış mutfağa kaydırsın",'mo','r',"Sırrın güvende kaldı ama şatoda küçük bir tedirginlik oldu."],
    ["ma6","maria","Maria ikizlerin diş çıkarma ateşi için soğuk bezle mi yoksa geleneksel ot lapasıyla mı ilerleyelim diye soruyor.","Modern hemşirelik: Ilık duş ve soğuk kompres",'m','r',"İkizlerin ateşi bir saatte düştü; Maria sana hayran kaldı!","İkisini birleştir: Ilık kompres + papatya çayı",'r','m',"Hem bilgece hem huzurlu; bebekler mışıl mışıl uyudu."],

    // DADI MARTA (5)
    ["na1","nanny","Dadı Marta iki kundakla geliyor: 'Leydim, hizmetçiler yine ikizlerin hangisi kimin oğlu diye fısıldaşıyor!'","'İkisi de benim, Moritz'in ve Karl'ın oğludur!' de",'q','r',"Dedikodular tek cümleyle bıçak gibi kesildi!","Gülümse ve ikisine de aynı yıldızlı battaniyeyi ör",'m','q',"İkizler yan yana uyurken şato huzurla doldu."],
    ["na2","nanny","Dadı Marta uykusuz gözlerle geldi: 'İkizler bütün gece diş yüzünden ağladı; sabah meclisini öğlene erteleyelim mi?'","Meclisi ertele, bu sabah sadece çocuklarımındır",'m','q',"İkizler senin kokunu alınca hemen sustu; kalbin huzur doldu.","Toplantıyı Moritz'le hızla bitirip hemen yanlarına koş",'q','m',"Hem devlet işleri yürüdü hem öğlene yuvana yetiştin."],
    ["na3","nanny","Dadı Marta ikizlerin bahçedeki gül fidanlarını yolduğunu gülerek haber veriyor.","Bırak oynasınlar, baharda yeni fidan dikeriz!",'m','ka',"Karl çocukların çamurlu ellerini görüp kahkahaya boğuldu!","Onlara özel yumuşak çimenli oyun köşesi yaptır",'ka','m',"Hem bahçe korundu hem şatonun en tatlı çocuk köşesi kuruldu."],
    ["na4","nanny","Dadı Marta komşu bir lorddan gelen ağır, gösterişli ipek bebek kıyafetlerini gösteriyor.","Teşekkür et ama çocuklara rahat pamuklu giydir",'m','q',"İkizler rahatça koşup oynadı; Maria bu kararı alkışladı.","Ziyaret günlerinde giydir, nazik bir jest olsun",'q','m',"Komşu lord jestini duyup sınır vergisini indirdi."],
    ["na5","nanny","Dadı Marta fısıldıyor: 'Alice geceleri ikizlerin beşiği başında masal anlatırken uyuyakalıyor.'","Gidip üçünün üstünü ört ve Alice'in alnından öp",'m','mo',"Şatonun en duygusal gecesi...","Alice'e 'Önce kendi uykunu al güzelim' de",'mo','m',"Alice gülümseyip senin yanında masal dinleyerek uyudu."],

    // PEDER ANSELM (6)
    ["pr1","priest","Peder Anselm huzuruna çıkıyor: 'Leydi Doğa, şatonun eski şapeli su akıtıyor. Onarım için altın bağışlar mısınız?'","Şapeli onar, yeni renkli vitraylar yaptır",'r','p',"Peder saygıyla eğildi; kilise desteği zirveye çıktı!","Önce köyün çatıları onarılsın, sonra şapele bakarız",'p','r',"Peder kaşlarını çattı ama köylüler sana minnetle baktı."],
    ["pr2","priest","Peder Anselm köydeki yaşlı bir bitki toplayıcısının otlarla merhem yaptığı için şikâyet edildiğini bildiriyor.","Adamı hemen himayene al, şifacılık suç değildir!",'p','r',"Halk merhametine hayran kaldı; Maria gururla gülümsedi.","Şato şifahanesine al, Peder'in gözetiminde çalışsın",'r','p',"İki tarafı da memnun eden kusursuz bir orta yol!"],
    ["pr3","priest","Peder Anselm Pazar ayinlerinin ardından köylülere bedava sıcak çorba ve ekmek dağıtılmasını öneriyor.","Harika fikir Peder, kazanlar şato mutfağından kurulsun!",'r','ka',"Hem kilise hem köylüler senin cömertliğini dualarla andı.","Sadece gerçekten muhtaç ailelerin listesini çıkarıp yolla",'q','r',"İsraf önlendi, yardım tam yerine ulaştı."],
    ["pr4","priest","Peder Anselm eski el yazmalarını çoğaltmak için şatoda küçük bir yazı odası kurmak istiyor.","Kur Peder, ilim ve kitap bu şatoya yakışır",'r','p',"Alice bile her gün yazı odasına gidip harfleri öğrenmeye başladı!","Şu an hazineyi kış erzakına ayıralım, baharda kurarız",'p','r',"Köy ambarı doldu ama Peder biraz bozuldu."],
    ["pr5","priest","Peder Anselm şatodaki müzik ve kahkaha gecelerinin bazı keşişlerce fazla neşeli bulunduğunu söylüyor.","'Neşe günah değildir Peder, bu yuvada kahkaha susmaz'",'ka','r',"Karl kadehini havaya kaldırdı! Halk da senin yanında.","Dini bayram gecelerinde sade ve sessiz olmaya söz ver",'r','ka',"Peder memnuniyetle başını eğdi; Kilise ile aranız kusursuz."],
    ["pr6","priest","Peder Anselm güneş tutulması söylentisi yüzünden köylülerin şapele sığındığını haber veriyor.","Halka gök olayını sakinçe anlatıp korkuyu dağıt",'q','r',"Güneş geri gelince halk bilgeliğine hayran kaldı!","Peder'le birlikte avluda huzur duası düzenle",'r','q',"Halk sakinleşti, kilise seni göklere çıkardı!"],

    // PİSKOPOS ELÇİSİ (6)
    ["bi1","bishop","Piskopos Elçisi mühürlü fermanla geldi: 'Yeni katedral inşaatı için her soylu şatodan ekstra bağış isteniyor.'","Bağışı öde, Kilise'nin dostluğunu güvenceye al",'r','p',"Elçi şatonu 'kutsal dost' ilan ederek ayrıldı.","Altın yerine taş ustalarımızı ve kereste desteği yolla",'q','r',"Hem hazine korundu hem elçi zekânı takdir etti!"],
    ["bi2","bishop","Piskopos Elçisi şatoda İngiltere'den gelen eski kitaplar olup olmadığını şüpheyle soruyor.","Sadece şifa ve astronomi kitaplarını güvenle göster",'r','mo',"Elçi düzenine hayran kaldı; hiçbir tehdit görmedi.","'Şatomun kütüphanesi özeldir, fermanınız var mı?' de",'q','r',"Elçi otoriten karşısında geri adım attı ama soğuk ayrıldı."],
    ["bi3","bishop","Piskopos Elçisi iki gezgin vaizin vadide halkı vergi vermemeye kışkırttığını söylüyor.","Kışkırtıcıları nazikçe vadi dışına çıkarın",'q','p',"Hem düzen korundu hem Kilise saygını takdir etti.","Önce vaizleri dinle, belki haklı bir şikâyetleri vardır",'p','r',"Halkın gerçek bir değirmen derdi ortaya çıktı; kriz çözüldü."],
    ["bi4","bishop","Piskopos Elçisi Alice'in çok zeki olduğunu duyup onu uzak manastır okuluna davet ediyor.","'Kızım bu şatoda, ailesinin yanında büyüyecek'",'m','r',"Alice sımsıkı boynuna sarıldı; Karl ve Moritz seni alkışladı!","'Teşekkürler, haftada bir rahip hoca şatoya gelip ders versin'",'r','m',"Hem ailen dağılmadı hem Kilise onurlandırıldı."],
    ["bi5","bishop","Piskopos Elçisi köy panayırındaki kukla tiyatrosunun fazla alaycı olduğunu öne sürüp yasaklanmasını istiyor.","Sanat ve mizah halka nefes aldırır, yasaklamıyorum",'p','r',"Köylüler kahkahalarla gösteriyi izledi; Karl seni alkışladı!","Sadece saygı sınırını aşan şakaları çıkaralım",'r','p',"Orta yol bulundu; oyun oynandı ama kimse incinmedi."],
    ["bi6","bishop","Piskopos Elçisi şatoya yüksek bir dini nişan takdim etmek için görkemli bir tören düzenlemek istiyor.","Töreni kabul et, şatonun saygınlığı artsın",'r','ka',"Bütün piskoposlukta şatonun adı övgüyle anıldı.","Gösterişli tören yerine fakirlere bağışla kutlayalım",'p','r',"Mütevazılığın halkın kalbini fethetti!"],

    // MUHTAR HANS (7)
    ["my1","mayor","Muhtar Hans kasketini ezerek geliyor: 'Nehir taştı, üç değirmenin çarkı kırıldı. Un öğütemezsek köy zorlanır.'","Şato ambarından karşılıksız un dağıt, ustaları yolla",'p','q',"Köylüler gözyaşlarıyla adını andı; şatonun sevgisi katlandı.","Yarı erzak ver, değirmenler bitince taksitle ödesinler",'q','p',"Adil ve dengeli bir anlaşma; hazine de köy de ayakta."],
    ["my2","mayor","Muhtar Hans gülerek geliyor: 'Elma ve bal rekoltesi rekor kırdı! Avluda sizin adınıza hasat şenliği yapalım mı?'","Kapıları sonuna kadar aç, sofraları birlikte kuralım!",'p','r',"Bütün vadi gece yarısına kadar ateş başında eğlendi!","Hasadın yarısını kış stoğu yapın, sade bir kutlama olsun",'q','p',"Moritz bu öngörüyü alkışladı; kış garantide."],
    ["my3","mayor","Muhtar Hans ormanda kurt sürülerinin arttığını ve koyun ağıllarına yaklaştığını bildiriyor.","Moritz ve Conrad'la güvenli sürek avı düzenle",'mo','p',"Kurtlar yüksek dağlara sürüldü; köylünün sürüsü güvende.","Ağıllara taş çit ve çoban köpekleri desteği ver",'p','mo',"Doğa zarar görmeden köyler korundu; Alice buna bayıldı!"],
    ["my4","mayor","Muhtar Hans iki köy kardeşinin mirastan kalan tek tarla için senin hakemliğini istediğini söylüyor.","Tarlayı bölme, ikisini ortak yapıp tohum desteği ver",'p','q',"İki kardeş barışıp birbirine sarıldı; adaletin dillere destan!","Büyüğe tarlayı, küçüğe şato atölyesinde çıraklık ver",'q','p',"İkisi de yeni hayatından memnun ayrıldı."],
    ["my5","mayor","Muhtar Hans köy köprüsünün ahşap ayaklarının çürüdüğünü, bahar selinde yıkılabileceğini haber veriyor.","Hemen sağlam kesme taştan kalıcı köprü yaptır",'p','ka',"Yüzyıl dayanacak 'Doğa Köprüsü' ticaretin kalbi oldu!","Ahşapları şimdilik onar, taş köprüyü gelecek yaza bırak",'ka','p',"Kısa vadede bütçe korundu ama baharda yeniden bakılacak."],
    ["my6","mayor","Muhtar Hans bu yıl vadiye yerleşmek isteyen on göçmen zanaatkâr ailesi için izin istiyor.","Kabul et, boş arazileri verip vadiyi büyüt",'p','q',"Yeni marangozlar ve dokumacılar vadiye renk kattı!","Önce güvenlik ve kefalet şartıyla yarısını kabul et",'q','p',"Düzen bozulmadan kontrollü bir büyüme sağlandı."],
    ["my7","mayor","Muhtar Hans köy fırınının bacası çöktüğü için ekmek fiyatlarının arttığını bildiriyor.","Şato fırınını halka aç, maliyeti şato üstlensin",'p','ka',"Kimse aç kalmadı; köyde bayram havası esti!","Fırını hızla onartıp ekmek fiyatına tavan koy",'q','p',"Piyasa dengelendi, fırsatçılar engellendi."],

    // TÜCCAR WİLHELM (6)
    ["me1","merchant","Tüccar Wilhelm parlak kumaşlar ve baharatla geldi: 'Bu kervanı size satarsam komşu baronlar çatlar!'","Al Wilhelm, şatoda ve köy pazarında bereket aksın",'ka','r',"Karl ve Wilhelm anlaşmayı el sıkışıp kutladı!","Sadece ilaç, tuz ve temel erzakları seçip al",'p','ka',"Gösteriş yerine gerçek ihtiyaçlar karşılandı; Moritz takdir etti."],
    ["me2","merchant","Tüccar Wilhelm uzak doğudan gelen cam saatler ve pusulalar getirmiş: 'Çok nadir eşyalar Leydi Doğa!'","Pusulaları al, Karl'ın gemilerine ve Alice'e ders olur",'ka','p',"Karl deniz haritalarını hemen çıkardı; Alice pusulaya bayıldı!","Bu parayla köylülere yeni pulluk ve tohum alalım",'p','ka',"Halk seni göklere çıkardı, tarlalar bereketlendi."],
    ["me3","merchant","Tüccar Wilhelm korsanlar yüzünden sigorta fiyatlarının fırladığını, ortak filo koruma fonu önerdiğini söylüyor.","Katıl, Karl'ın gemileriyle ortak koruma kuralım",'ka','q',"Kuzey Denizi'nin en güçlü ticaret ittifakı doğdu!","Kendi gemilerimizi kendimiz koruruz, dışa bağlanmayalım",'q','ka',"Bağımsız kaldınız; Moritz kendi gözcülerine güvendi."],
    ["me4","merchant","Tüccar Wilhelm fırtınada gemisi batan rakip bir mürettebatı kurtarıp getirmiş; onlara iş arıyor.","Limanda barınak ve iş ver, denizciler birbirini bırakmaz",'p','q',"Kurtarılan denizciler şatonun en sadık dostları oldu!","Yol harçlığı verip memleketlerine uğurla",'q','p',"Adil ve düzenli bir çözüm; kimse yük altında kalmadı."],
    ["me5","merchant","Tüccar Wilhelm şatonun meşhur yününü güney krallığına yüksek fiyattan ihraç etmek istiyor ama köyde yün azalabilir.","İhracata izin ver, gelen altınla kışı rahat geçiririz",'ka','p',"Hazine doldu, Karl yeni gemi planları çizmeye başladı!","Önce köyün kışlık ihtiyacı ayrılsın, fazlası satılsın",'p','ka',"Köylüler soğukta üşümedi, ihracat dengeli sürdü."],
    ["me6","merchant","Tüccar Wilhelm egzotik bir papağanı kafesiyle getirip Alice'e hediye etmek istiyor.","Kabul et, çocuklar bahçede çok eğlenir!",'m','r',"Papağan ertesi gün 'Kraliçe Doğa!' demeyi öğrendi!","Kafesli hayvan sevmiyoruz, yerine resimli kitap getir",'r','m',"Wilhelm bir sonraki seferde nadide el yazması masallar getirdi."],

    // YÜZBAŞI CONRAD (6)
    ["ca1","captain","Yüzbaşı Conrad diz çöküyor: 'Güney burcundaki nöbetçiler kışın üşüyor. Yeni yün pelerin ve ocak kurduralım mı?'","Hemen yaptır Conrad, nöbetçilerimiz üşümesin",'q','ka',"Muhafızların morali zirveye çıktı; şato hiç olmadığı kadar güvenli!","Nöbet sürelerini kısaltıp vardiya artır",'mo','q',"Bütçe harcamadan akıllı bir nöbet düzeni kuruldu."],
    ["ca2","captain","Yüzbaşı Conrad şato ormanında izinsiz geyik avlayan aç bir köylüyü yakalamış: 'Ceza mı verelim, affedelim mi?'","Belli ki ailesi aç; affet ve şato mutfağında iş ver",'p','q',"Köylü diz çöküp ağladı; merhametin bütün vadide konuşuldu!","Hafif kamu hizmeti ver: 1 hafta köy yolunu onarsın",'q','p',"Hem kanun korundu hem kimse ezilmedi."],
    ["ca3","captain","Yüzbaşı Conrad şato gençleri için haftalık okçuluk ve savunma talimi açmak istiyor.","Aç Conrad, vadi kendini koruyabilmeli",'q','p',"Birkaç ayda bölgenin en disiplinli savunma gücü kuruldu!","Sadece profesyonel muhafızlar talim yapsın, gençler tarlada kalsın",'p','q',"Hasat aksamadı, köylüler huzur içinde kaldı."],
    ["ca4","captain","Yüzbaşı Conrad gece devriyesinde duvar dibinde silahsız ama elinde eski harita olan bir dilenci yakalamış.","Moritz'le sakince konuştur, önemli haber taşıyor olabilir",'mo','r',"Meğer komşu baronun gizli geçit planını getiren bir kaçakmış!","Sıcak yemek verip sınır dışına güvenle çıkar",'r','mo',"Merhametli ama tedbirli bir karar."],
    ["ca5","captain","Yüzbaşı Conrad eski sur kapısının menteşelerinin paslandığını, demir kapı takılmasını öneriyor.","En sağlam demir kapıyı yaptır Conrad",'q','ka',"Şatonun girişi artık aşılmaz bir kaleye dönüştü!","Mevcut meşe kapıyı güçlendirip yağlayın, yeter",'ka','q',"Bütçe korundu, kapı sessizce çalışmaya başladı."],
    ["ca6","captain","Yüzbaşı Conrad şato muhafızlarına hafta sonu ailelerini ziyaret izni verilmesini rica ediyor.","İzin ver, yuvasını özleyen asker daha sadık olur",'m','q',"Muhafızlar şatoya iki kat şevkle döndü!","Sadece nöbetçi olmayan yarısına sırayla izin ver",'q','m',"Hem güvenlik aksamadı hem adalet sağlandı."],

    // GÖZCÜ OTTO (5)
    ["ra1","raven","Gözcü Otto yorgun bir kuzgunla geliyor: 'Güneydeki iki dük arasında savaş çıkmış! İkisi de ittifak istiyor.'","Tarafsız kal ve yaralılar için şifa çadırı teklif et",'r','ka',"İki dük de asaletin karşısında şatona dokunulmazlık tanıdı!","Karl'ın ticaret ortağı güney düküne lojistik destek ver",'ka','r',"Ticaret yolları açıldı ama kuzey dükü biraz gerildi."],
    ["ra2","raven","Gözcü Otto kulede yeni bir kuzgun güvercinliği kurmak istiyor: 'Haberler yarı sürede elimize ulaşır.'","Kur Otto, bilgi en büyük hazinedir",'mo','p',"Moritz'in istihbarat ağı artık kıtanın en hızlısı!","Mevcut kule yeter, bakım yapmakla yetinelim",'p','mo',"Sade ve dengeli bir bakım yapıldı."],
    ["ra3","raven","Gözcü Otto kuzey yolunda fırtınada mahsur kalmış bir yolcu kafilesini dürbünle fark etmiş.","Hemen Conrad ve atlılarla kurtarma ekibi çıkar!",'p','q',"Sekiz yolcu sağ salim kurtarıldı; şatonun ünü dağları aştı!","Fener kulesini yakıp yol bulmaları için işaret ver",'q','p',"Kafilenin yarısı ışığı takip edip köye ulaştı."],
    ["ra4","raven","Gözcü Otto Baron Heinrich'in mührünü taşıyan şifreli bir haberci kuş yakalamış.","Mektubu okuyun, sonra değiştirip yoluna devam ettirin",'mo','r',"Baron'un bir sonraki hamlesini haftalar önceden öğrendiniz!","Mektubu açmadan yak, casus oyununa girme",'r','mo',"Ellerin temiz kaldı ama Baron'un planı belirsiz."],
    ["ra5","raven","Gözcü Otto gece gökyüzünde çok parlak bir meteor yağmuru olacağını haber veriyor.","Çocukları ve bütün aileyi kule terasına çıkarıp izleyin",'m','q',"Alice ve ikizler hayatlarının en büyülü gecesini yaşadı!","Kule nöbetçilerine dikkatli olmalarını söyle, geceyi içeride geçir",'q','m',"Şato sakin ve güvende kaldı."],

    // OZAN LUKAS (5)
    ["bd1","bard","Ozan Lukas soruyor: 'Kış geceleri köy hanı çok sessiz. Şatonuzun desteğiyle her Cuma müzik gecesi yapalım mı?'","Destekle Lukas, kışın ruhu müzikle ısınır!",'p','r',"Bütün vadi neşelendi; Karl bile ara sıra uğrayıp dinliyor!","Sadece ayın ilk haftası yapalım, huzur bozulmasın",'r','p',"Hem Kilise memnun oldu hem köylüler eğlendi."],
    ["bd2","bard","Ozan Lukas komşu prenslikte senin hakkında 'Zamanı bilen gizemli Kraliçe' masalları anlatıldığını söylüyor.","Bu masalları 'Bilge ve Merhametli Leydi' türküsüne çevir",'r','q',"Dedikodular tehlikeli olmaktan çıkıp saygın bir efsaneye dönüştü!","Bırak konuşsunlar, gizemli olmak rakipleri korkutur",'q','r',"Komşu baronlar senden çekinmeye başladı ama rahipler kaş çattı."],
    ["bd3","bard","Ozan Lukas Alice ve ikizler için özel bir kış ninnisi bestelemiş; ilk kez büyük salonda çalmak istiyor.","Hemen şömine başında bütün aile dinleyelim!",'m','q',"Alice şarkıyı ezberledi, ikizler gülerek alkış tuttu!","Bunu 4 Aralık kutlamasına sakla, harika sürpriz olsun!",'ka','m',"Karl sürpriz fikrine bayıldı!"],
    ["bd4","bard","Ozan Lukas yetenekli ama yoksul bir ressamı getirmiş; ailenin dev tablosunu çizmek istiyor.","Yaptır, yüzyıllar sonraya bizden bir iz kalsın!",'m','p',"Şatonun büyük salonuna asılan tablo nefes kesici oldu!","Ressama köy şapelinin duvarlarını boyama işi ver",'r','m',"Hem ressam kazandı hem Peder Anselm sevinçten uçtu!"],
    ["bd5","bard","Ozan Lukas şato arşivindeki eski kahramanlık destanlarını kitap haline getirmek için izin istiyor.","İzin ver Lukas, tarihimizi geleceğe taşıyalım",'q','ka',"Şatonun kütüphanesi bölgenin en değerli arşivine dönüştü.","Sadece neşeli masalları derle, eski savaşları kurcalama",'ka','q',"Karl güldü: 'Savaş değil keyif kitabı olsun!'"],

    // BARON HEİNRİCH (5)
    ["br1","baron","Baron Heinrich kibirli bir mektupla geldi: 'Sınır ormanındaki kerestenin yarısı benim hakkımdır!'","Sert dur: 'Tek bir ağaç bile vermiyoruz Baron!'",'q','p',"Baron kararlı bakışların karşısında homurdanarak çekildi!","Ortak kereste ve yol geçiş anlaşması öner",'p','q',"Soğukkanlı diplomasinle kriz kârlı bir barışa dönüştü."],
    ["br2","baron","Baron Heinrich Karl'a eski aile arazileri için satranç ve şarap eşliğinde görüşme teklif ediyor.","Kabul et ama görüşme senin şatonda, Moritz'in gözünde olsun",'mo','ka',"Baron hiçbir oyun çeviremedi; adil bir sınır çizildi!","Nazikçe reddet, resmi elçilerle yazışın",'q','mo',"Risk sıfır ama Baron biraz gurur yaptı."],
    ["br3","baron","Baron Heinrich'in topraklarında kuraklık çıkınca bu kez yardım istemeye mecbur kalıp şatona geldi.","Kini bırak, komşuya adil fiyattan tahıl sat",'r','q',"Eski rakibin artık sana borçlu bir müttefike dönüştü!","Karşılığında kuzey geçidindeki vergiyi kalıcı kaldırtsın",'q','r',"Hem tahıl verdin hem vadine ömürlük ticaret özgürlüğü kazandın!"],
    ["br4","baron","Baron Heinrich kendi av köpeklerinden ikisini barış hediyesi olarak şatona yollamış.","Hediyeyi kabul et ama köpekleri ahırda Conrad eğitsin",'q','m',"Diplomatik jest karşılığını buldu, köpekler şatoya alıştı.","Nazikçe teşekkür edip yerine fidan takası öner",'m','q',"Çocukların bahçesi yeni elma ağaçlarıyla doldu!"],
    ["br5","baron","Baron Heinrich sınır nehrine yeni bir gümrük köprüsü kuracağını ve geçiş ücreti alacağını duyurdu.","Kendi kıyına ücretsiz alternatif sal ve köprü kurdur",'p','ka',"Baron'un köprüsü bomboş kaldı; herkes senin yolunu seçti!","Karl'ın filosuyla nehir yerine deniz ticaretini büyüt",'ka','p',"Deniz ticareti patladı, Baron kendi köprüsüyle baş başa kaldı!"],

    // DEMİRCİ USTA GEORG (5)
    ["sm1","smith","Demirci Georg geliyor: 'Yeni su çarkı körüğü icat ettim! Destek verirseniz üretim iki katına çıkar.'","Hemen destekle Georg, zanaat şatonun gücüdür!",'p','ka',"Köyün sabanları ve şatonun kılıçları bütün diyarda aranan marka oldu!","Önce sadece köy tarım aletleri için küçük deneme yap",'q','p',"Risksiz ve akıllı bir başlangıç; düzen korundu."],
    ["sm2","smith","Demirci Georg şato avlusuna kışın buzlanmayan demir korkuluklu merdivenler döşemek istiyor — özellikle çocuklar için.","Hemen yap Georg, Alice ve ikizlerin güvenliği her şeyden önemli!",'m','q',"Kışın tek bir kayma kazası bile yaşanmadı; Dadı Marta dua etti!","Sadece çocuk odası merdivenine yap, demiri surlara ayır",'q','m',"Hem çocuklar korundu hem sur kapıları güçlendi."],
    ["sm3","smith","Demirci Georg köydeki üç yetim genci çırak alıp meslek öğretmek için şatodan burs istiyor.","Bursunu şato üstlensin, üç gencin geleceği aydınlansın!",'p','q',"Köy halkı merhametine hayran kaldı; gençler harika ustalar oldu!","Onlara şato ahırında ve atölyede yarı zamanlı görev ver",'q','p',"Gençler hem çalışıp hem meslek öğrenerek kendi ayakları üstünde durdu."],
    ["sm4","smith","Demirci Georg Thunder için özel hafif kış nalları dövmüş; denemek için iznini istiyor.","Hemen tak Georg, Thunder karlı yollarda uçsun!",'mo','ka',"Moritz ve Thunder buzlu patikalarda rüzgâr gibi aktı!","Önce köyün yük arabalarının tekerlek demirlerini yenile",'p','mo',"Köylülerin kış taşımacılığı yarı yarıya kolaylaştı."],
    ["sm5","smith","Demirci Georg şato şapelinin eski çanının çatladığını, yenisini dökmek için bronz gerektiğini söylüyor.","En gür sesli yeni çanı döktür, vadiye umut çalsın",'r','p',"Yeni çanın berrak sesi bütün vadide huzurla yankılandı!","Çanı şimdilik onar, bronzu köy su borularına kullanalım",'p','r',"Köyün çeşmeleri buz tutmadan akmaya devam etti!"],

    // EKSTRA 10 DERİN KART (TOPLAM 80 TEMEL İKİLEM × 30 TWIST = 2.400 KART!)
    ["ex1","moritz","Moritz gece geç saatte çalışma odasında uykusuz kalmış; elinde hâlâ köy şikâyet defteri var.","Defteri elinden alıp başını dizine yatır",'mo','q',"Moritz gülümseyerek birkaç dakika içinde derin uykuya daldı.","İkiniz yan yana oturup defteri yarım saatte birlikte bitirin",'q','mo',"Sabaha tek bir çözülmemiş iş bile kalmadı!"],
    ["ex2","karl","Karl ikizlerin ilk kelimesini duyduğunu iddia edip heyecanla salona koşuyor: 'Bana baba dedi Doğa, yemin ederim!'","Kahkahayla alkışla: 'En çok sen hak ettin Karl!'",'ka','mo',"Karl gururdan bulutlara çıktı, ikizleri havaya kaldırıp öptü!","Gülümseyerek 'Moritz'e de dün aynısını dedi!' diye takıl",'mo','ka',"İki baba aynı anda gülüp yarışa tutuştu!"],
    ["ex3","alice","Alice kendi elleriyle Maria'dan öğrendiği lavanta keselerini dikip bütün şato yastıklarına koymak istiyor.","Harika fikir kızım, birlikte dikelim!",'m','q',"Bütün şato huzurlu lavanta kokusuyla doldu!","Keseleri köydeki yaşlılara hediye olarak dağıtalım",'p','m',"Köyün yaşlıları Alice'i gözyaşlarıyla kucakladı!"],
    ["ex4","maria","Maria şifahanede kullanılmak üzere temiz cam şişeler istiyor; Venedik'ten sipariş vermek masraflı.","Şişeleri getirt, temiz ilaç hayat kurtarır",'p','ka',"Şifahane Avrupa'nın en modern eczanesine dönüştü!","Köy çömlekçisine sırlı toprak kavanoz yaptır",'ka','p',"Hem para vadide kaldı hem çömlekçiler kazandı."],
    ["ex5","priest","Peder Anselm vadi çocuklarına hafta sonu okuma-yazma ve tarih dersi vermek için şapel bahçesini açmak istiyor.","Destekle Peder, kalem ve kâğıt şatodan!",'r','q',"Vadi çocukları hızla okumayı söktü; Peder çok mutlu!","Derslere Alice'in sevdiği doğa ve yıldız bilgisi de eklensin",'m','r',"Çocuklar hem okumayı hem gökyüzünü öğrenmeye başladı!"],
    ["ex6","mayor","Muhtar Hans şato duvarının dibindeki eski su kuyusunun kuruduğunu, yeni kuyu açılması gerektiğini söylüyor.","Şato ustalarıyla hemen derin bir taş kuyu açtır",'p','q',"Berrak kaynak suyu fışkırdı; bütün köy bayram etti!","Nehirden taş olukla temiz su hattı çekelim",'q','p',"Mühendislik harikası bir su yolu kuruldu!"],
    ["ex7","merchant","Tüccar Wilhelm güneydeki bir ressamdan Doğa'nın sevdiği deniz manzaralı tablolar getirmiş.","Büyük salona as, İstanbul denizini hatırlatsın",'ka','r',"Şömine başında dalgalara bakmak içini ısıttı!","Tabloları satıp gelirle şato kütüphanesine tıp kitabı al",'r','ka',"Maria yeni kitapları görünce sevinçten havalara uçtu."],
    ["ex8","captain","Yüzbaşı Conrad şato avlusunda kış geceleri fenerlerin sabaha kadar yanmasını öneriyor; yağ masrafı artacak.","Yansın Conrad, karanlıkta hiçbir gölge saklanamaz",'q','p',"Şato geceleri vadiden bir yıldız gibi parlamaya başladı!","Sadece kapı ve burçlarda yansın, yağı köyle paylaşalım",'p','q',"Köy evleri de bütün kış aydınlık kaldı."],
    ["ex9","bard","Ozan Lukas 4 Aralık şerefine köy çocukları için küçük bir kukla ve masal festivali düzenlemek istiyor.","Harika fikir, bütün masraf şatodan!",'m','q',"Alice ve ikizler ön sırada kahkahalarla alkış tuttu!","Festivalde köyün zanaatkârları da tezgâh açsın",'p','m',"Hem eğlence hem bereketli bir pazar günü oldu!"],
    ["ex10","smith","Demirci Georg şato şöminesi için ısıyı iki kat koruyan yeni bir döküm ızgara tasarlamış.","Bütün şato odalarına ve çocuk odasına yaptır",'m','ka',"Şato en sert tipide bile bahar gibi sıcak kaldı!","Aynısından köydeki yaşlıların evlerine de döktür",'p','m',"Vadide kimse kış soğuğunu hissetmedi!"]
  ];

  /* 4. YENİ MEKANİKLER: ŞATO YAPILARI, 3'LÜ KONSEY, YADİGÂRLAR, SEFERLER & BAŞARIMLAR */
  const BUILDINGS=[
    {id:"b_hosp",ic:"🌿",n:"Şifahane Kulesi",ch:"maria",tx:"Maria ve Usta Georg yeni bir taş Şifahane Kulesi planı getirdi: 'İnşa edersek hem salgınlarda Halk kaybı azalır hem çocuklarımız daha güvende olur.'",l:["Şifahane Kulesi'ni inşa et!",eff('p',6,'ka',5),"🌿 Şifahane Kulesi yükseldi! (Pasif: Halk ve Annelik kayıpları -1 azalır)"],ri:["Şimdilik mevcut şifahane yeter",eff('ka',5,'p',4),"Hazine korundu, inşaat ertelendi."]},
    {id:"b_raven",ic:"🦅",n:"Büyük Kuzgun Kulesi",ch:"raven",tx:"Gözcü Otto kuleyi iki kat büyütmek istiyor: 'Yeni Büyük Kuzgun Kulesi ile Kuzgun Görüşü çok daha hızlı yenilenir Leydim!'",l:["Büyük Kuzgun Kulesi'ni kur!",eff('mo',6,'p',5),"🦅 Büyük Kuzgun Kulesi açıldı! (Pasif: Kuzgun Görüşü 4 turda yenilenir)"],ri:["Mevcut kule şimdilik yeterli",eff('p',5,'mo',4),"Bütçe köylüye bırakıldı."]},
    {id:"b_granary",ic:"🌾",n:"Taş Tahıl Ambarı",ch:"mayor",tx:"Muhtar Hans dev bir Taş Tahıl Ambarı öneriyor: 'Kışın fırtınalar kopsa bile vadi halkı bir daha asla açlık korkusu yaşamaz!'",l:["Taş Tahıl Ambarı'nı yaptır!",eff('p',7,'q',5),"🌾 Taş Tahıl Ambarı doldu! (Pasif: Kış aylarında ekstra Halk koruması)"],ri:["Eski ahşap ambarları onar",eff('q',5,'p',4),"Hızlı ve düşük maliyetli bir bakım yapıldı."]},
    {id:"b_lib",ic:"📚",n:"Gizli Kütüphane",ch:"priest",tx:"Peder Anselm ve Moritz, şatonun en üst katına kitaplar ve haritalar için Gizli Kütüphane kurmayı teklif ediyor.",l:["Gizli Kütüphane'yi kur!",eff('r',6,'ka',5),"📚 Gizli Kütüphane açıldı! (Pasif: Her 8 turda +2 Kraliçelik verir)"],ri:["O katı misafir dairesi yapalım",eff('ka',5,'r',4),"Karl yeni misafir salonuna bayıldı."]}
  ];

  const COUNCILS=[
    {id:"co1",ch:"moritz",tag:"⚖️ Şato Konseyi (3 Öneri)",tx:"Büyük Konsey toplandı! Komşu prenslikte kıtlık çıkınca yüzlerce yolcu sınırına dayandı. Masadaki üç ses de farklı bir yol öneriyor:",
      l:["🦅 Moritz: 'Sınırda kontrollü kamp kur, güvenliği koru'",eff('mo',6,'p',4),"Moritz'in disiplinli planıyla düzen bozulmadan yardım sağlandı."],
      mid:["🍷 Karl: 'Zanaatkârları seçip vadi atölyelerine al'",eff('ka',6,'r',4),"Karl'ın hamlesiyle vadi üretimi bir gecede hızlandı!"],
      ri:["⛪ Peder: 'Şapel avlusunu açıp herkese sıcak aş dağıt'",eff('r',6,'q',4),"Kilise ve halk merhametini dualarla andı."]},
    {id:"co2",ch:"karl",tag:"⚖️ Şato Konseyi (3 Öneri)",tx:"Büyük Konsey toplandı! Kuzey Denizi'nden gelen ticaret gelirleri bu yıl beklenenden yüksek çıktı. Bu altını nasıl değerlendirelim?",
      l:["🦅 Moritz: 'Sur kulelerini ve kuzgun ağını güçlendir'",eff('q',6,'ka',4),"Şato artık bölgenin en sarsılmaz kalesi!"],
      mid:["🍷 Karl: 'Yeni bir ticaret gemisi daha inşa et'",eff('ka',7,'r',4),"Karl gülümsedi: 'Kuzey Denizi artık bizim!'"],
      ri:["🌿 Maria: 'Köyde ücretsiz çocuk şifahanesi aç'",eff('p',7,'q',4),"Vadi anneleri gözyaşlarıyla adını haykırdı!"]},
    {id:"co3",ch:"alice",tag:"⚖️ Şato Konseyi (3 Öneri)",tx:"Büyük Konsey toplandı! Alice ve ikizlerin eğitimi için üç farklı hoca şatoya başvuruda bulundu. Kimi seçelim?",
      l:["🦅 Moritz: 'Strateji, tarih ve harita ustası'",eff('mo',6,'m',4),"Çocuklar şimdiden satrançta herkesi zorluyor."],
      mid:["🍷 Karl: 'Denizcilik, müzik ve eskrim ustası'",eff('ka',6,'r',4),"Avluda her gün kahkahalar ve müzik yankılanıyor."],
      ri:["⛪ Peder: 'Felsefe, edebiyat ve şifa ustası'",eff('m',7,'q',4),"Alice hem bilge hem merhametli bir genç hanım oluyor."]},
    {id:"co4",ch:"baron",tag:"⚖️ Şato Konseyi (3 Öneri)",tx:"Büyük Konsey toplandı! Baron Heinrich ortak bir gümrük ve barış antlaşması yolladı ama şartları biraz kurnazca.",
      l:["🦅 Moritz: 'Gizli maddeleri silip sert karşı metin yolla'",eff('q',7,'ka',4),"Baron zekân karşısında geri adım attı."],
      mid:["🍷 Karl: 'Liman ticareti payı isteyip el sıkış'",eff('ka',6,'mo',4),"Kârlı bir ortaklık kuruldu; gemiler dolup taştı."],
      ri:["🌾 Hans: 'Köylülerin orman hakkını garantiye al'",eff('p',7,'q',4),"Köy halkı seni omuzlarında taşımaya hazır!"]},
    {id:"co5",ch:"priest",tag:"⚖️ Şato Konseyi (3 Öneri)",tx:"Büyük Konsey toplandı! Kış ortasında büyük bir ay tutulması bekleniyor; halk şimdiden heyecanlı.",
      l:["🦅 Moritz: 'Kulede gökyüzünü izleyip bilimle anlat'",eff('mo',6,'r',5),"Alice ve ikizler yıldızlara hayran kaldı."],
      mid:["🍷 Karl: 'Avluda sıcak şarap ve meşale şenliği kur'",eff('ka',6,'q',4),"Korku bir gecede unutulmaz bir kış festivaline dönüştü!"],
      ri:["⛪ Peder: 'Şapelde mum ışığında huzur ayini yap'",eff('r',7,'ka',4),"Vadide derin bir sükûnet ve saygı hâkim oldu."]},
    {id:"co6",ch:"maria",tag:"⚖️ Şato Konseyi (3 Öneri)",tx:"Büyük Konsey toplandı! Doğu'dan gelen nadir bir el yazması tıp kitabı açık artırmaya çıktı.",
      l:["🌿 Maria: 'Ne pahasına olursa olsun al, şifa her şeydir'",eff('m',6,'ka',4),"Şifahanen kıtanın en ileri bilgilerine kavuştu."],
      mid:["🦅 Moritz: 'Önce kopyasını gizlice incelet, sahte olmasın'",eff('q',6,'p',4),"Akılcı hamle; kitabın gerçek olduğu kanıtlandı."],
      ri:["🌾 Hans: 'O altınla köye yeni su değirmeni kur'",eff('p',7,'r',4),"Vadi halkı bolluk içinde bahara girdi."]}
  ];

  const RELICS={
    rel_star:{ic:"✨",n:"Yıldız Kolyesi",d:"Moritz & Karl barlarındaki düşüşleri -1 yumuşatır."},
    rel_diary:{ic:"📖",n:"Nazlı'nın Günlüğü",d:"Kilise kartlarında Dindarlık kaybını -1 yumuşatır."},
    rel_shoe:{ic:"🐴",n:"Thunder'ın Nalı",d:"Kraliçelik düşüşlerini -1 yumuşatır."},
    rel_bell:{ic:"🐱",n:"Missy'nin Çıngırağı",d:"Her 5 turda en düşük aşk barına +2 moral verir."}
  };

  const EXPEDITIONS={
    moritz:{n:"🦅 Moritz: Kuzey Keşfi",ch:"moritz",days:3,rew:eff('mo',7,'p',0),log:"🦅 Moritz Kuzey Keşfi'nden gizli haritalarla döndü! (+7 Moritz, +4 Kraliçelik)",bonusK:'q',bonusV:4},
    karl:{n:"⚓ Karl: Deniz Seferi",ch:"karl",days:3,rew:eff('ka',7,'p',0),log:"⚓ Karl'ın gemisi baharat ve hediyelerle döndü! (+7 Karl, +4 Halk)",bonusK:'p',bonusV:4},
    captain:{n:"🛡️ Conrad: Vadi Devriyesi",ch:"captain",days:3,rew:eff('p',6,'q',0),log:"🛡️ Conrad sınır yollarını temizleyip döndü! (+6 Halk, +4 Kraliçelik)",bonusK:'q',bonusV:4}
  };

  const ACHIEVEMENTS=[
    {id:"a_15",ic:"🌱",n:"İlk Kış",d:"Tek yaşamda 15 karara ulaş."},
    {id:"a_35",ic:"👑",n:"Bilge Kraliçe",d:"Tek yaşamda 35 karara ulaş."},
    {id:"a_55",ic:"🌟",n:"Efsane Hükümran",d:"Tek yaşamda 55 karara ulaş."},
    {id:"a_love",ic:"💞",n:"İki Kalbin Sahibi",d:"Moritz ve Karl barlarını aynı anda 75+ yap."},
    {id:"a_bal",ic:"⚖️",n:"Kusursuz Denge",d:"20. turdan sonra 6 barı aynı anda 35–65 arasında tut."},
    {id:"a_build",ic:"🏰",n:"Şato Mimarı",d:"Tek yaşamda en az 2 şato yapısı inşa et."},
    {id:"a_saga",ic:"📜",n:"Destan Yazarı",d:"En az 2 büyük destanı tamamla."},
    {id:"a_exp",ic:"🧭",n:"Kaşif Kraliçe",d:"Bir keşif seferini başarıyla tamamla."},
    {id:"a_mem4",ic:"🧠",n:"Zaman Yolcusu",d:"4 farklı geçmiş yaşam hatırası topla."},
    {id:"a_mem12",ic:"⏳",n:"7/0 Sonsuzluk",d:"12 farklı ölüm sonunun tamamını keşfet."}
  ];

  /* 5. DURUM, KAYIT & GİZLİ KADER RNG MOTORU */
  const STORE_META='r70_meta_v4',STORE_RUN='r70_run_v4',STORE_PRE='r70_pre_v4';
  let meta=null,run=null,curCard=null,drawerOpen=false,drawerTab='mem',ravenReveal=false,mariaShield=false;
  let decideLock=false,lockTimer=null,resetArmed=false,resetTimer=null;

  function loadMeta(){
    try{
      const m=JSON.parse(localStorage.getItem(STORE_META))||JSON.parse(localStorage.getItem('r70_meta_v3'))||JSON.parse(localStorage.getItem('r70_meta_v2'));
      if(m&&Array.isArray(m.mems)){
        if(!Array.isArray(m.achs))m.achs=[];
        if(!Array.isArray(m.deaths))m.deaths=[];
        return m;
      }
    }catch(e){}
    return {lives:1,bestTurns:0,mems:[],chronicle:[],seen:[],sagasDone:[],achs:[],deaths:[]};
  }
  function saveMeta(){try{localStorage.setItem(STORE_META,JSON.stringify(meta));}catch(e){}}

  function loadRun(){
    try{
      const r=JSON.parse(localStorage.getItem(STORE_RUN));
      if(!r||!r.vals)return null;
      ['q','r','m','mo','ka','p'].forEach(k=>{
        const v=Number(r.vals[k]);
        r.vals[k]=Number.isFinite(v)?Math.max(0,Math.min(100,Math.round(v))):50;
      });
      if(!Array.isArray(r.builds))r.builds=[];
      if(!Array.isArray(r.relics))r.relics=[];
      if(!Array.isArray(r.coUsed))r.coUsed=[];
      if(!Number.isFinite(r._fc))r._fc=rollFateCap();
      if(!r._fw)r._fw=rollFateWeak();
      const rawPre=localStorage.getItem(STORE_PRE);
      if(r.alive&&rawPre){
        const pre=JSON.parse(rawPre);
        if(pre&&pre.turn===r.turn){
          if(Array.isArray(pre.queue))r.queue=pre.queue;
          if(Array.isArray(pre.pendingSaga))r.pendingSaga=pre.pendingSaga;
          if(Array.isArray(pre.dvUsed))r.dvUsed=pre.dvUsed;
        }
      }
      return r;
    }catch(e){return null;}
  }
  function saveRun(){try{localStorage.setItem(STORE_RUN,JSON.stringify(run));}catch(e){}}
  function savePre(){
    if(!run||!run.alive)return;
    try{localStorage.setItem(STORE_PRE,JSON.stringify({turn:run.turn,queue:run.queue,pendingSaga:run.pendingSaga,dvUsed:run.dvUsed}));}catch(e){}
  }

  /* GİZLİ KADER ZARI: Oyuncuya hiç belli etmeden kısa (11-18), orta (22-38) veya uzun (48-68) ömür belirler */
  function rollFateCap(){
    const roll=Math.random();
    if(roll<0.25)return 7+Math.floor(Math.random()*6);    /* %25 Kısa / Ani Kader: ~10-18 kart */
    if(roll<0.60)return 20+Math.floor(Math.random()*16);  /* %35 Orta Kader: ~24-40 kart */
    return 46+Math.floor(Math.random()*20);               /* %40 Uzun / Destansı Kader: ~50-70 kart */
  }
  function rollFateWeak(){
    const ks=['q','r','m','mo','ka','p'];
    return ks[Math.floor(Math.random()*ks.length)];
  }

  function hasMem(id){return meta.mems.includes(id);}
  function unlockAch(id){
    if(!meta.achs.includes(id)){
      meta.achs.push(id);
      const a=ACHIEVEMENTS.find(x=>x.id===id);
      if(a)praise(`🏆 Başarım Açıldı: ${a.ic} ${a.n}!`);
    }
  }
  function grantRelic(id){
    if(!run.relics.includes(id)){
      run.relics.push(id);
      const rl=RELICS[id];
      if(rl)praise(`🎒 Yeni Yadigâr: ${rl.ic} ${rl.n}!`);
    }
  }

  function startNewRun(incLife){
    if(incLife)meta.lives++;
    const v={q:50,r:50,m:50,mo:50,ka:50,p:50};
    if(hasMem('m_taht'))v.q+=5;
    if(hasMem('m_laik'))v.r+=5;
    if(hasMem('m_anne'))v.m+=6;
    if(hasMem('m_moritz'))v.mo+=6;
    if(hasMem('m_karl'))v.ka+=6;
    if(hasMem('m_bereket'))v.p+=6;
    const sagaStarts=["s_eng1","s_bro1","s_com1","s_trd1","s_fam1","s_zmn1","s_trn1","s_plg1"].sort(()=>Math.random()-.5);
    run={
      turn:1,year:1467,month:0,vals:v,alive:true,deadKey:null,
      lastLog:"Ocak 1467. 4 Aralık'ın büyülü huzuru şatonun taş duvarlarına sinmiş. Her kararın 2 dengeyi etkiler — taht salonunun kapıları açılıyor, Kraliçem.",
      traits:[],builds:[],relics:[],coUsed:[],exp:null,
      queue:[],pendingSaga:sagaStarts,lastChar:"",
      cdRaven:0,cdKarl:0,cdMaria:0,dvUsed:[],
      _fc:rollFateCap(),_fw:rollFateWeak()
    };
    ravenReveal=false;mariaShield=false;curCard=null;decideLock=false;
    try{localStorage.removeItem(STORE_PRE);}catch(e){}
    saveMeta();saveRun();
    pickNextCard();
    render();
  }

  /* 6. KART SEÇİCİ (2.820+ KART • KONSEY • YAPI • DESTAN • DEJA VU • GİZLİ KADER AĞIRLIĞI) */
  function buildParamCard(b,tw){
    const cid=b[0]+'_'+tw[0];
    const lUp=Math.max(4,Math.min(8,6+tw[4])),lDn=Math.max(4,Math.min(7,5+Math.abs(tw[4])));
    const rUp=Math.max(4,Math.min(8,6+tw[5])),rDn=Math.max(4,Math.min(7,5+Math.abs(tw[5])));
    return {
      id:cid,ch:b[1],type:'court',tag:"Taht Salonu",
      tx:b[2]+" "+tw[1],
      l:[b[3]+tw[2],eff(b[4],lUp,b[5],lDn),b[6]],
      ri:[b[7]+tw[3],eff(b[8],rUp,b[9],rDn),b[10]]
    };
  }

  function pickNextCard(){
    if(!run||!run.alive)return;
    savePre();
    const awayCh=run.exp?run.exp.ch:null;

    /* 1. Gecikmeli Destan devamı */
    for(let i=0;i<run.queue.length;i++){
      if(run.queue[i].at<=run.turn){
        const sid=run.queue[i].id,sg=SAGAS[sid];
        if(sg&&sg.ch!==awayCh){
          run.queue.splice(i,1);
          curCard={id:sid,ch:sg.ch,type:'saga',tag:sg.tag,tx:sg.tx,l:sg.l,ri:sg.ri};
          run.lastChar=sg.ch;saveRun();return;
        }
      }
    }
    /* 2. Şato İnşası (Her 11. turda yeni yapı teklifi) */
    if(run.turn>=9&&run.turn%11===0){
      const avB=BUILDINGS.filter(b=>!run.builds.includes(b.id)&&b.ch!==awayCh);
      if(avB.length){
        const b=avB[Math.floor(Math.random()*avB.length)];
        curCard={id:b.id,ch:b.ch,type:'build',tag:"🏰 Şato İnşası",tx:b.tx,l:b.l,ri:b.ri,buildId:b.id};
        run.lastChar=b.ch;saveRun();return;
      }
    }
    /* 3. Şato Konseyi — 3 Kişilik Karar Masası (Her 14. turda) */
    if(run.turn>=12&&run.turn%14===0){
      const avC=COUNCILS.filter(c=>!run.coUsed.includes(c.id)&&c.ch!==awayCh);
      if(avC.length){
        const c=avC[Math.floor(Math.random()*avC.length)];
        run.coUsed.push(c.id);
        curCard={id:c.id,ch:c.ch,type:'council',tag:c.tag,tx:c.tx,l:c.l,mid:c.mid,ri:c.ri};
        run.lastChar=c.ch;saveRun();return;
      }
    }
    /* 4. Deja Vu kartı */
    if(meta.mems.length>0&&run.turn>=3&&run.turn%5===3){
      const av=DEJAVU.filter(d=>hasMem(d.req)&&!run.dvUsed.includes(d.id)&&d.ch!==awayCh);
      if(av.length){
        const d=av[Math.floor(Math.random()*av.length)];
        run.dvUsed.push(d.id);
        curCard={id:d.id,ch:d.ch,type:'dv',tag:"⏳ Geçmiş Hayat Hatırası",tx:d.tx,l:d.l,ri:d.ri};
        run.lastChar=d.ch;saveRun();return;
      }
    }
    /* 5. Yeni Destan başlat */
    if(run.pendingSaga.length>0&&(run.turn===2||(run.turn>4&&run.turn%7===0))){
      const sid=run.pendingSaga[0],sg=SAGAS[sid];
      if(sg&&sg.ch!==awayCh){
        run.pendingSaga.shift();
        curCard={id:sid,ch:sg.ch,type:'saga',tag:sg.tag,tx:sg.tx,l:sg.l,ri:sg.ri};
        run.lastChar=sg.ch;saveRun();return;
      }
    }

    /* 6. 2.760'lık Tekrarsız Havuz (Gizli kader eşiğine yaklaşılınca en kırılgan barı hedefleyen kartlara ince ağırlık) */
    const nearFate=run.turn>=run._fc-2;
    let targetK=run._fw;
    if(nearFate){
      let bestDist=99;
      ['q','r','m','mo','ka','p'].forEach(k=>{
        const dist=Math.min(run.vals[k],100-run.vals[k]);
        if(dist<bestDist){bestDist=dist;targetK=k;}
      });
    }

    const seenSet=new Set(meta.seen);
    let chosen=null;
    for(let tries=0;tries<180;tries++){
      const b=BASE[Math.floor(Math.random()*BASE.length)];
      if(b[1]===awayCh)continue;
      if(b[1]===run.lastChar&&tries<130)continue;
      if(nearFate&&tries<80&&b[4]!==targetK&&b[5]!==targetK&&b[8]!==targetK&&b[9]!==targetK)continue;
      const tw=TWISTS[Math.floor(Math.random()*TWISTS.length)];
      const cid=b[0]+'_'+tw[0];
      if(!seenSet.has(cid)){chosen=buildParamCard(b,tw);break;}
    }
    if(!chosen){
      meta.seen=[];saveMeta();
      const b=BASE.find(x=>x[1]!==awayCh)||BASE[0];
      chosen=buildParamCard(b,TWISTS[Math.floor(Math.random()*TWISTS.length)]);
    }
    curCard=chosen;run.lastChar=chosen.ch;saveRun();
  }

  /* 7. SADECE 2 DİNAMİĞİ ETKİLEYEN KARAR + GİZLİ KADER FİZİĞİ */
  function applyTwoEffect(ef){
    let dead=null;
    const pastFate=run.turn>=run._fc;
    const overTurns=Math.max(0,run.turn-run._fc);
    const pairs=[[ef.u,ef.uv],[ef.d,-ef.dv]];

    pairs.forEach(([k,delta])=>{
      let d=delta;
      /* Yapı & Yadigâr & Anı pasifleri */
      if(d<0){
        if(k==='q'&&run.relics.includes('rel_shoe'))d=Math.min(-1,d+1);
        if(k==='r'&&run.relics.includes('rel_diary'))d=Math.min(-1,d+1);
        if((k==='mo'||k==='ka')&&run.relics.includes('rel_star'))d=Math.min(-1,d+1);
        if((k==='p'||k==='m')&&run.builds.includes('b_hosp'))d=Math.min(-1,d+1);
        if(k==='p'&&run.builds.includes('b_granary')&&Math.floor(run.month/3)===0)d=Math.min(-1,d+1);
      }
      if(k==='q'&&hasMem('m_denge'))d=Math.round(d*0.85);
      if(k==='r'&&hasMem('m_laik'))d=Math.round(d*0.85);

      /* GİZLİ KADER DENGESİ (Oyuncuya asla gösterilmez):
         - Uzun kaderli bir yaşamın ilk 14 turunda şanssız erken ölümü hafifçe yumuşatır.
         - Kader eşiğine (run._fc) gelindiğinde uçlara yaklaşan barı doğal biçimde iter. */
      let nv=run.vals[k]+d;
      if(!pastFate&&run._fc>=42&&run.turn<14&&(nv<=0||nv>=100)){
        nv=nv<=0?6:94;
      }else if(pastFate){
        const nudge=Math.min(10,3+overTurns*2);
        if(d<0&&run.vals[k]<=38)nv-=nudge;
        else if(d>0&&run.vals[k]>=62)nv+=nudge;
        else if(overTurns>=3){
          if(run.vals[k]<=50)nv-=(nudge+2);
          else nv+=(nudge+2);
        }
      }

      if(k==='mo'&&hasMem('m_siginak')&&nv>=100&&overTurns<3)nv=94;
      if(k==='ka'&&hasMem('m_kedi')&&nv>=100&&overTurns<3)nv=94;
      if((nv<=0||nv>=100)&&mariaShield){
        nv=nv<=0?16:84;mariaShield=false;
        praise("🌿 Maria'nın Şifa Kalkanı seni felaketten kurtardı!");
      }
      run.vals[k]=Math.max(0,Math.min(100,nv));
      if(!dead){
        if(run.vals[k]<=0)dead=k+'_low';
        else if(run.vals[k]>=100)dead=k+'_high';
      }
    });
    return dead;
  }

  function checkProgressRewards(){
    if(run.turn>=15)unlockAch('a_15');
    if(run.turn>=35)unlockAch('a_35');
    if(run.turn>=55)unlockAch('a_55');
    if(run.vals.mo>=75&&run.vals.ka>=75)unlockAch('a_love');
    if(run.turn>=20&&['q','r','m','mo','ka','p'].every(k=>run.vals[k]>=35&&run.vals[k]<=65))unlockAch('a_bal');
    if(run.builds.length>=2)unlockAch('a_build');
    if(meta.sagasDone.length>=2)unlockAch('a_saga');
    if(meta.mems.length>=4)unlockAch('a_mem4');
    if(meta.deaths.length>=12)unlockAch('a_mem12');

    /* Yadigâr kilidi açma */
    if(run.turn>=12||(run.vals.mo>=65&&run.vals.ka>=65))grantRelic('rel_star');
    if(meta.sagasDone.length>=1)grantRelic('rel_diary');
    if(run.turn>=25)grantRelic('rel_shoe');
    if(run.vals.m>=70)grantRelic('rel_bell');
  }

  function decide(side,withSlide){
    if(decideLock||!run||!run.alive||!curCard)return;
    const ch=side==='l'?curCard.l:(side==='m'?curCard.mid:curCard.ri);
    if(!ch)return;
    decideLock=true;
    const card=document.getElementById('r70-card');
    if(card)card.classList.add('r70-locked');

    const finish=()=>{
      try{
        if(!meta.seen.includes(curCard.id))meta.seen.push(curCard.id);
        run.lastLog=ch[2];
        if(curCard.type==='build'&&side==='l'&&curCard.buildId&&!run.builds.includes(curCard.buildId)){
          run.builds.push(curCard.buildId);
          praise("🏰 Yeni Şato Yapısı Tamamlandı!");
        }
        if(ch[3])run.queue.push({id:ch[3],at:run.turn+Math.floor(Math.random()*2)+2});
        if(ch[4]&&!run.traits.includes(ch[4])){run.traits.push(ch[4]);praise(`✨ Yeni Kazanım: ${ch[4]}`);}
        if(curCard.type==='saga'&&!ch[3]&&!meta.sagasDone.includes(curCard.tag))meta.sagasDone.push(curCard.tag);

        const dead=applyTwoEffect(ch[1]);
        ravenReveal=false;
        if(run.cdRaven>0)run.cdRaven--;if(run.cdKarl>0)run.cdKarl--;if(run.cdMaria>0)run.cdMaria--;

        /* Pasif bonuslar: Missy'nin Çıngırağı (her 5 tur) & Gizli Kütüphane (her 8 tur) */
        if(!dead&&run.relics.includes('rel_bell')&&run.turn%5===0){
          const lowLove=run.vals.mo<=run.vals.ka?'mo':'ka';
          run.vals[lowLove]=Math.min(92,run.vals[lowLove]+2);
        }
        if(!dead&&run.builds.includes('b_lib')&&run.turn%8===0){
          run.vals.q=Math.min(92,run.vals.q+2);
        }

        /* Keşif Seferi dönüş kontrolü */
        if(!dead&&run.exp){
          run.exp.left--;
          if(run.exp.left<=0){
            const ex=EXPEDITIONS[run.exp.id];
            run.vals[ex.rew.u]=Math.min(94,run.vals[ex.rew.u]+ex.rew.uv);
            run.vals[ex.bonusK]=Math.min(94,run.vals[ex.bonusK]+ex.bonusV);
            run.lastLog=ex.log;
            praise(`🧭 ${ex.n} başarıyla tamamlandı!`);
            unlockAch('a_exp');
            run.exp=null;
          }
        }

        if(dead){
          run.alive=false;run.deadKey=dead;
          const end=ENDINGS[dead];
          const unlocked=!hasMem(end.mem);
          if(unlocked)meta.mems.push(end.mem);
          if(!meta.deaths.includes(dead))meta.deaths.push(dead);
          if(run.turn>meta.bestTurns)meta.bestTurns=run.turn;
          meta.chronicle.unshift({life:meta.lives,yr:`${MONTHS[run.month]} ${run.year}`,turns:run.turn,end:end.t,mem:end.mt});
          if(meta.chronicle.length>30)meta.chronicle.pop();
          checkProgressRewards();
          saveMeta();saveRun();
          render(unlocked);
          return;
        }

        run.turn++;
        run.month+=2;if(run.month>=12){run.month-=12;run.year++;praise(`🎂 Yeni Yıl: ${run.year}! Çocukların bir yaş daha büyüdü!`);}
        if(run.turn>meta.bestTurns)meta.bestTurns=run.turn;
        checkProgressRewards();
        saveMeta();saveRun();
        pickNextCard();
        render();
      }finally{
        clearTimeout(lockTimer);
        lockTimer=setTimeout(()=>{decideLock=false;},240);
      }
    };

    if(withSlide&&card){
      card.style.transform=side==='l'?'translateX(-260px) rotate(-16deg)':'translateX(260px) rotate(16deg)';
      setTimeout(finish,90);
    }else finish();
  }

  /* 8. YETENEKLER & KEŞİF SEFERLERİ */
  function useSkill(sk){
    if(!run||!run.alive)return;
    if(sk==='raven'){
      if(run.cdRaven>0)return;
      ravenReveal=true;
      run.cdRaven=run.builds.includes('b_raven')?4:6;
      praise("🦅 Kuzgunlar kesin sayısal etkileri (+ / -) ortaya çıkardı!");
    }else if(sk==='karl'){
      if(run.cdKarl>0)return;
      const keys=['q','r','m','mo','ka','p'];
      let minK=keys[0],maxK=keys[0];
      keys.forEach(k=>{if(run.vals[k]<run.vals[minK])minK=k;if(run.vals[k]>run.vals[maxK])maxK=k;});
      run.vals[minK]=Math.min(90,run.vals[minK]+10);
      run.vals[maxK]=Math.max(12,run.vals[maxK]-6);
      run.cdKarl=7;run.lastLog="🍷 Karl şömine başında sıcak bir mola düzenledi; en kritik denge toparlandı!";
      praise("🍷 Karl'ın molası dengeyi kurtardı!");
    }else if(sk==='maria'){
      if(run.cdMaria>0)return;
      mariaShield=true;run.cdMaria=8;praise("🌿 Maria'nın Şifa Kalkanı aktif! Bu turda düşüşten korunuyorsun.");
    }
    saveRun();render();
  }

  function startExp(id){
    if(!run||!run.alive||run.exp)return;
    const ex=EXPEDITIONS[id];if(!ex)return;
    run.exp={id,ch:ex.ch,left:ex.days};
    run.lastLog=`🧭 ${ex.n} başladı! ${ex.days} tur sonra ödüllerle dönecek.`;
    praise(`🧭 ${ex.n} yola çıktı!`);
    saveRun();render();
  }

  /* 9. ETKİ ROZETİ, ÖNİZLEME & YÖN KİLİTLİ SÜRÜKLEME */
  function effBadge(ef){
    const mu=METERS[M_IDX[ef.u]],md=METERS[M_IDX[ef.d]];
    const uTxt=ravenReveal?`+${ef.uv}`:'▲',dTxt=ravenReveal?`-${ef.dv}`:'▼';
    return `<span class="r70-imp"><span class="r70-up">${mu.ic} ${mu.n} ${uTxt}</span><span style="opacity:.4">|</span><span class="r70-dn">${md.ic} ${md.n} ${dTxt}</span></span>`;
  }

  function showPreview(side){
    if(!curCard||!run||!run.alive)return;
    const ef=side==='l'?curCard.l[1]:(side==='m'&&curCard.mid?curCard.mid[1]:(side==='r'?curCard.ri[1]:null));
    ['q','r','m','mo','ka','p'].forEach(k=>{
      const el=document.getElementById('r70-dot-'+k);if(!el)return;
      if(!ef){el.textContent='';return;}
      if(k===ef.u){el.textContent=ravenReveal?`+${ef.uv}`:'▲';el.style.color='#3ddc97';}
      else if(k===ef.d){el.textContent=ravenReveal?`-${ef.dv}`:'▼';el.style.color='#ff5c77';}
      else el.textContent='';
    });
    const btns=document.querySelectorAll('#r70-root .r70-btn');
    btns.forEach((b,idx)=>{
      const s=btns.length===3?(idx===0?'l':(idx===1?'m':'r')):(idx===0?'l':'r');
      b.classList.toggle('is-prev',side===s);
    });
    const bar=document.getElementById('r70-prev-bar');
    if(bar){
      if(!ef)bar.textContent='';
      else{
        const mu=METERS[M_IDX[ef.u]],md=METERS[M_IDX[ef.d]];
        const lbl=side==='l'?'⬅️ SOL:':(side==='m'?'⚖️ ORTA:':'➡️ SAĞ:');
        bar.innerHTML=`${lbl} <span class="r70-up">${mu.ic} ${mu.n} ▲</span> &nbsp;•&nbsp; <span class="r70-dn">${md.ic} ${md.n} ▼</span>`;
      }
    }
  }

  function bindDrag(){
    const card=document.getElementById('r70-card'),stL=document.getElementById('r70-st-l'),stR=document.getElementById('r70-st-r');
    if(!card)return;
    let active=false,sx=0,sy=0,dx=0,mode=0;
    card.onpointerdown=e=>{
      if(decideLock||e.target.closest('button'))return;
      active=true;sx=e.clientX;sy=e.clientY;dx=0;mode=0;
      try{card.setPointerCapture(e.pointerId);}catch(err){}
    };
    card.onpointermove=e=>{
      if(!active||decideLock)return;
      const mx=e.clientX-sx,my=e.clientY-sy;
      if(mode===0){
        if(Math.abs(mx)<10&&Math.abs(my)<10)return;
        mode=Math.abs(mx)>=Math.abs(my)?1:2;
        if(mode===1)card.classList.add('drag');
      }
      if(mode!==1)return;
      dx=mx;
      card.style.transform=`translateX(${dx}px) rotate(${Math.max(-16,Math.min(16,dx*0.06))}deg)`;
      const op=Math.min(1,Math.abs(dx)/75);
      if(dx<-16){if(stL)stL.style.opacity=op;if(stR)stR.style.opacity=0;showPreview('l');}
      else if(dx>16){if(stR)stR.style.opacity=op;if(stL)stL.style.opacity=0;showPreview('r');}
      else{if(stL)stL.style.opacity=0;if(stR)stR.style.opacity=0;showPreview(null);}
    };
    function endDrag(){
      if(!active)return;
      const wasH=mode===1;active=false;mode=0;card.classList.remove('drag');
      if(!wasH||decideLock){card.style.transform='';if(stL)stL.style.opacity=0;if(stR)stR.style.opacity=0;showPreview(null);return;}
      if(dx<-75)decide('l',true);
      else if(dx>75)decide('r',true);
      else{card.style.transform='';if(stL)stL.style.opacity=0;if(stR)stR.style.opacity=0;showPreview(null);}
    }
    card.onpointerup=endDrag;card.onpointercancel=endDrag;
  }

  /* 10. KRONİK, BAŞARIMLAR & 12/12 KADER KOLEKSİYONU MODALI */
  function renderModal(){
    let ex=document.getElementById('r70-modal-bg');
    if(!drawerOpen){if(ex)ex.remove();return;}
    const tabs=`<div class="cat-bar" style="margin-bottom:10px">
      <button class="pill-btn ${drawerTab==='mem'?'active':''}" onclick="R70.setTab('mem')">🧠 Anılar (${meta.mems.length}/12)</button>
      <button class="pill-btn ${drawerTab==='col'?'active':''}" onclick="R70.setTab('col')">💀 Kaderler (${meta.deaths.length}/12)</button>
      <button class="pill-btn ${drawerTab==='ach'?'active':''}" onclick="R70.setTab('ach')">🏆 Başarımlar (${meta.achs.length}/${ACHIEVEMENTS.length})</button>
      <button class="pill-btn ${drawerTab==='chr'?'active':''}" onclick="R70.setTab('chr')">📜 Hayatlar (${meta.chronicle.length})</button>
      <button class="pill-btn ${drawerTab==='stat'?'active':''}" onclick="R70.setTab('stat')">🏰 Şato</button>
    </div>`;
    let body='';
    if(drawerTab==='mem'){
      const all=Object.values(ENDINGS);
      body=meta.mems.length?`<div class="r70-list">${all.filter(e=>hasMem(e.mem)).map(e=>`<div class="r70-row"><strong style="color:var(--gold)">${e.mt}</strong><br>${e.md}</div>`).join('')}</div>`:`<p style="color:var(--muted)">Henüz geçmiş yaşam hatırası yok. Bir yaşamın sona erdiğinde Doğa o dersle yeni döngüye uyanır.</p>`;
    }else if(drawerTab==='col'){
      body=`<div class="r70-list">${Object.entries(ENDINGS).map(([k,e])=>{
        const got=meta.deaths.includes(k);
        const hint=k.endsWith('_low')?'0\'a düşerse':'100\'e ulaşırsa';
        const mk=METERS[M_IDX[k.split('_')[0]]];
        return got?`<div class="r70-row"><strong style="color:var(--gold)">✅ ${e.t}</strong><br>${e.p}</div>`:`<div class="r70-row locked"><strong>🔒 ???</strong><br><span style="color:var(--muted)">İpucu: ${mk.ic} ${mk.n} ${hint}...</span></div>`;
      }).join('')}</div>`;
    }else if(drawerTab==='ach'){
      body=`<div class="r70-list">${ACHIEVEMENTS.map(a=>{
        const got=meta.achs.includes(a.id);
        return `<div class="r70-row ${got?'':'locked'}"><strong style="color:${got?'var(--gold)':'var(--muted)'}">${got?'✅':'🔒'} ${a.ic} ${a.n}</strong><br>${a.d}</div>`;
      }).join('')}</div>`;
    }else if(drawerTab==='chr'){
      body=meta.chronicle.length?`<div class="r70-list">${meta.chronicle.map(c=>`<div class="r70-row"><strong>${c.life}. Yaşam (${c.yr} • ${c.turns} Karar):</strong> ${c.end}<br><span style="color:var(--purple)">Kazanılan Anı: ${c.mem}</span></div>`).join('')}</div>`:`<p style="color:var(--muted)">İlk yaşamın devam ediyor; şatonun tarihi şu an yazılıyor.</p>`;
    }else{
      const bTxt=run&&run.builds.length?run.builds.map(id=>{const b=BUILDINGS.find(x=>x.id===id);return b?`${b.ic} ${b.n}`:'';}).join(' • '):'Henüz yok';
      const rTxt=run&&run.relics.length?run.relics.map(id=>`${RELICS[id].ic} ${RELICS[id].n}`).join(' • '):'Henüz yok';
      body=`<div class="r70-row"><strong>Keşfedilen Benzersiz Kart:</strong> ${meta.seen.length} / ${(BASE.length*TWISTS.length+Object.keys(SAGAS).length+DEJAVU.length+BUILDINGS.length+COUNCILS.length).toLocaleString('tr-TR')}<br><strong>En Uzun Hükümranlık:</strong> ${meta.bestTurns} Karar<br><strong>Tamamlanan Destanlar:</strong> ${meta.sagasDone.length} / 8<br><strong>🏰 Şato Yapıları:</strong> ${bTxt}<br><strong>🎒 Yadigârlar:</strong> ${rTxt}</div>`;
    }
    const html=`<div class="r70-modal" onclick="event.stopPropagation()"><div class="r70-mhead"><h3>📜 7/0 Şato Kroniği & Koleksiyon</h3><button class="r70-close" onclick="R70.toggleDrawer()">✕ Kapat</button></div>${tabs}${body}</div>`;
    if(!ex){ex=document.createElement('div');ex.id='r70-modal-bg';ex.className='r70-modal-bg';ex.onclick=()=>R70.toggleDrawer();document.body.appendChild(ex);}
    ex.innerHTML=html;
  }

  /* 11. ANA EKRAN ÇİZİMİ */
  function render(justUnlocked){
    const root=document.getElementById('r70-root');if(!root||!run)return;
    const yrs=run.year-1467,aliceAge=6+yrs,twinAge=yrs,season=SEASONS[Math.floor(run.month/3)];

    const metersH=`<div class="r70-meters">${METERS.map(m=>{
      const v=run.vals[m.k],bad=v<=18||v>=82;
      return `<div class="r70-m ${bad?'danger':''}"><div class="r70-dot" id="r70-dot-${m.k}"></div><div class="r70-ic">${m.ic}</div><div class="r70-track"><div class="r70-fill" style="width:${v}%;background:${bad?'#ff5c77':m.col}"></div></div><div class="r70-lbl">${m.n}</div><div class="r70-val">${v}</div></div>`;
    }).join('')}</div><div id="r70-prev-bar" class="r70-prev-bar"></div>`;

    const topH=`<div class="r70-top"><span class="r70-date">${season} • ${MONTHS[run.month]} ${run.year} • ${meta.lives}. Yaşam</span><span class="r70-fam">🌸 Alice (${aliceAge}) • 🍼 İkizler (${twinAge}) • Kart ${run.turn}</span></div>`;

    if(!run.alive){
      const end=ENDINGS[run.deadKey]||ENDINGS.q_low;
      const rew=run.turn>=15?reward('R70.newCycle(true)'):'';
      root.innerHTML=`${topH}${metersH}<div class="r70-death"><h3>${end.t}</h3><p style="margin-bottom:10px">${end.p}</p><p style="font-size:.84rem;color:var(--muted)">Bu yaşamda <strong>${run.turn} karar</strong> boyunca (${run.year} yılına kadar) hüküm sürdün.</p><div class="r70-newmem"><strong style="color:var(--gold)">🧠 ${justUnlocked?'YENİ GEÇMİŞ YAŞAM HATIRASI KAZANILDI!':'HATIRA PEKİŞTİ:'} ${end.mt}</strong><br>${end.md}<br><em style="color:var(--rose)">"7/0 — Doğa gözlerini yeniden Ocak 1467 sabahına açıyor; ama bu kez kalbinde önceki yaşamın bilgisiyle..."</em></div><button class="primary-btn" style="max-width:290px" onclick="R70.newCycle(true)">⏳ Yeni Yaşamda Uyan (Farklı Kartlarla)</button></div>${rew}`;
      renderModal();return;
    }

    const ch=CHARS[curCard.ch]||CHARS.moritz;
    const cls=curCard.type==='dv'?'dv':(curCard.type==='saga'?'saga':(curCard.type==='council'?'council':(curCard.type==='build'?'build':'')));
    const skillsH=`<div class="r70-skills">
      <button class="r70-sk ${run.cdRaven===0?'ready':''}" ${run.cdRaven>0?'disabled':''} onclick="R70.skill('raven')">🦅 Kuzgun Görüşü<br>${ravenReveal?'Aktif (Sayılar Açık)':(run.cdRaven===0?'Hazır (+/- Sayı Gör)':`${run.cdRaven} tur`)}</button>
      <button class="r70-sk ${run.cdKarl===0?'ready':''}" ${run.cdKarl>0?'disabled':''} onclick="R70.skill('karl')">🍷 Karl'ın Molası<br>${run.cdKarl===0?'Hazır (Dengele)':`${run.cdKarl} tur`}</button>
      <button class="r70-sk ${run.cdMaria===0?'ready':''}" ${run.cdMaria>0?'disabled':''} onclick="R70.skill('maria')">🌿 Maria Kalkanı<br>${mariaShield?'🛡️ Aktif!':(run.cdMaria===0?'Hazır (Koruma)':`${run.cdMaria} tur`)}</button>
    </div>`;

    const expH=run.exp
      ?`<div class="r70-exp-bar"><span>🧭 <strong>${EXPEDITIONS[run.exp.id].n}</strong> devam ediyor — <strong>${run.exp.left} tur</strong> sonra ödülle dönecek!</span></div>`
      :`<div class="r70-exp-bar"><span>🧭 Keşif Seferi Gönder (3 tur):</span><div class="r70-exp-btns"><button class="r70-exp-btn" onclick="R70.exp('moritz')">🦅 Moritz</button><button class="r70-exp-btn" onclick="R70.exp('karl')">⚓ Karl</button><button class="r70-exp-btn" onclick="R70.exp('captain')">🛡️ Conrad</button></div></div>`;

    const allBadges=[
      ...run.builds.map(id=>{const b=BUILDINGS.find(x=>x.id===id);return b?`<span class="r70-tr">${b.ic} ${b.n}</span>`:'';}),
      ...run.relics.map(id=>`<span class="r70-tr mem">${RELICS[id].ic} ${RELICS[id].n}</span>`),
      ...run.traits.slice(-2).map(t=>`<span class="r70-tr">${t}</span>`)
    ];
    const traitsH=allBadges.length?`<div class="r70-traits">${allBadges.join('')}</div>`:'';

    const btnsH=curCard.mid
      ?`<div class="r70-btns three">
          <button class="r70-btn" onmouseenter="R70.prev('l')" onmouseleave="R70.prev(null)" onclick="R70.choose('l')"><small>⬅️ 1. ÖNERİ</small>${curCard.l[0]}<div>${effBadge(curCard.l[1])}</div></button>
          <button class="r70-btn" onmouseenter="R70.prev('m')" onmouseleave="R70.prev(null)" onclick="R70.choose('m')"><small>⚖️ 2. ÖNERİ</small>${curCard.mid[0]}<div>${effBadge(curCard.mid[1])}</div></button>
          <button class="r70-btn" onmouseenter="R70.prev('r')" onmouseleave="R70.prev(null)" onclick="R70.choose('r')"><small>3. ÖNERİ ➡️</small>${curCard.ri[0]}<div>${effBadge(curCard.ri[1])}</div></button>
        </div>`
      :`<div class="r70-btns">
          <button class="r70-btn" onmouseenter="R70.prev('l')" onmouseleave="R70.prev(null)" onclick="R70.choose('l')"><small>⬅️ SOLA KAYDIR</small>${curCard.l[0]}<div>${effBadge(curCard.l[1])}</div></button>
          <button class="r70-btn" onmouseenter="R70.prev('r')" onmouseleave="R70.prev(null)" onclick="R70.choose('r')"><small>SAĞA KAYDIR ➡️</small>${curCard.ri[0]}<div>${effBadge(curCard.ri[1])}</div></button>
        </div>`;

    root.innerHTML=`${topH}${metersH}${skillsH}${expH}${traitsH}<div class="r70-log">${run.lastLog}</div>
      <div class="r70-stage">
        <div id="r70-card" class="r70-card ${cls}">
          <div id="r70-st-l" class="r70-stamp l">⬅️ ${curCard.l[0]}</div>
          <div id="r70-st-r" class="r70-stamp r">${curCard.ri[0]} ➡️</div>
          <div class="r70-head">
            <div class="r70-svg">${makePortrait(curCard.ch)}</div>
            <div><div class="r70-cname">${ch.n} <span class="r70-tag ${curCard.type==='dv'?'dv':''}">${curCard.tag}</span></div><div class="r70-crole">${ch.role}</div></div>
          </div>
          <div class="r70-text">${curCard.tx}</div>
          <div class="r70-tip">👈 Kartı sola veya sağa sürükle • ya da aşağıdaki kararlara dokun 👉</div>
        </div>
      </div>${btnsH}`;
    bindDrag();
    renderModal();
  }

  /* 12. KLAVYE KONTROLÜ */
  document.addEventListener('keydown',function(e){
    const v=document.getElementById('view-reigns70');
    if(!v||v.classList.contains('hidden'))return;
    if(e.key==='Escape'&&drawerOpen){drawerOpen=false;renderModal();return;}
    if(drawerOpen)return;
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    const tag=document.activeElement&&document.activeElement.tagName;
    if(tag==='INPUT'||tag==='TEXTAREA')return;
    e.preventDefault();e.stopImmediatePropagation();
    if(e.repeat||decideLock||!run||!run.alive)return;
    decide(e.key==='ArrowLeft'?'l':'r',true);
  },true);

  /* 13. PUBLIC API & HUB GÜNCELLEME */
  function syncHeader(){
    const tag=document.querySelector('.gift-box[onclick*="reigns70"] .gift-tag');
    if(tag)tag.textContent="DEV OYUN • 7/0 Devamı • 2.814 Kart • Konsey & Yapılar";
    const sec=document.getElementById('view-reigns70');
    if(sec){
      const btns=sec.querySelectorAll('.sec-head button');
      btns.forEach(b=>{
        if(b.textContent.includes('Kronik'))b.onclick=()=>window.R70.toggleDrawer();
        if(b.textContent.includes('Yeni'))b.onclick=()=>window.R70.newCycle(false);
      });
    }
  }

  window.R70={
    open:function(){
      syncHeader();
      if(!meta)meta=loadMeta();
      if(!run)run=loadRun();
      if(!run)startNewRun(false);
      else{if(!curCard&&run.alive)pickNextCard();render();}
    },
    choose:function(side){decide(side,false);},
    prev:showPreview,
    skill:useSkill,
    exp:startExp,
    toggleDrawer:function(){if(!meta)meta=loadMeta();drawerOpen=!drawerOpen;renderModal();},
    setTab:function(t){drawerTab=t;renderModal();},
    newCycle:function(inc){
      if(inc===false&&!resetArmed&&run&&run.alive){
        resetArmed=true;
        praise("⚠️ Mevcut yaşam sıfırlanacak! Eminsen 'Yeni Döngü'ye tekrar bas.");
        const btn=document.querySelector('#view-reigns70 button[onclick*="newCycle"]');
        if(btn){btn.dataset.origTxt=btn.textContent;btn.textContent="⚠️ Emin misin? Tekrar Bas";btn.classList.add('active');}
        clearTimeout(resetTimer);
        resetTimer=setTimeout(()=>{
          resetArmed=false;
          if(btn&&btn.dataset.origTxt){btn.textContent=btn.dataset.origTxt;btn.classList.remove('active');}
        },3800);
        return;
      }
      resetArmed=false;clearTimeout(resetTimer);
      const btn=document.querySelector('#view-reigns70 button[onclick*="newCycle"]');
      if(btn&&btn.dataset.origTxt){btn.textContent=btn.dataset.origTxt;btn.classList.remove('active');}
      drawerOpen=false;renderModal();
      startNewRun(inc!==false);
    }
  };

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',syncHeader);
  else syncHeader();
})();

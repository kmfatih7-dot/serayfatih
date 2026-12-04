/* ===== 7/0: ŞATONUN KRALİÇESİ — REIGNS (ekstra2.js • 6 Dinamik • 1244 Tekrarsız Kart) ===== */
(function(){
  if(window.__R70_FULL__)return;
  window.__R70_FULL__=true;

  /* 1. HAFİF VE ŞIK GÖRSEL CSS (Sıfır blur, sıfır kasma) */
  const css=`
    .r70-wrap{max-width:590px;margin:0 auto}
    .r70-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:9px;padding:9px 13px;border-radius:14px;background:rgba(12,9,24,.78);border:1px solid rgba(246,196,83,.3);font-size:.8rem}
    .r70-date{font-weight:800;color:var(--gold)}
    .r70-fam{color:var(--rose);font-weight:700}
    .r70-meters{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:9px;background:rgba(10,8,20,.72);padding:10px 8px;border-radius:16px;border:1px solid var(--bd)}
    @media(max-width:480px){.r70-meters{grid-template-columns:repeat(3,1fr);gap:8px}}
    .r70-m{display:flex;flex-direction:column;align-items:center;gap:3px}
    .r70-dot{height:14px;font-size:.76rem;font-weight:900;line-height:14px;color:var(--gold)}
    .r70-ic{font-size:1.22rem;line-height:1.1}
    .r70-m.danger .r70-ic{animation:r70Warn .75s infinite}
    @keyframes r70Warn{0%,100%{transform:scale(1)}50%{transform:scale(1.22)}}
    .r70-track{width:100%;height:7px;background:rgba(255,255,255,.12);border-radius:99px;overflow:hidden}
    .r70-fill{height:100%;border-radius:99px;transition:width .24s ease}
    .r70-lbl{font-size:.66rem;color:var(--muted);font-weight:700;text-align:center}
    .r70-val{font-size:.63rem;color:rgba(255,255,255,.55);font-weight:700}
    .r70-skills{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:9px}
    .r70-sk{background:rgba(255,255,255,.06);border:1px solid var(--bd);color:#fff;border-radius:11px;padding:7px 6px;font-size:.73rem;font-weight:700;text-align:center;line-height:1.3}
    .r70-sk.ready{border-color:var(--gold);background:rgba(246,196,83,.14);color:#fff5d6}
    .r70-sk:disabled{opacity:.42;cursor:not-allowed}
    .r70-traits{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;justify-content:center}
    .r70-tr{font-size:.71rem;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(165,123,255,.18);border:1px solid rgba(165,123,255,.38);color:#e9deff}
    .r70-tr.mem{background:rgba(246,196,83,.16);border-color:rgba(246,196,83,.45);color:var(--gold)}
    .r70-log{background:rgba(255,255,255,.05);border-left:3px solid var(--pink);padding:9px 12px;border-radius:10px;font-size:.84rem;color:#ffeaf2;margin-bottom:9px;line-height:1.48}
    .r70-stage{position:relative;min-height:355px;display:flex;align-items:center;justify-content:center;margin:4px 0 9px;user-select:none}
    .r70-card{width:100%;background:linear-gradient(165deg,#27173f 0%,#161029 58%,#110c21 100%);border:2px solid rgba(246,196,83,.48);border-radius:22px;padding:17px 15px 16px;box-shadow:0 12px 26px rgba(0,0,0,.46);cursor:grab;touch-action:pan-y;transition:transform .16s ease,border-color .18s ease;position:relative;overflow:hidden}
    .r70-card.drag{cursor:grabbing;transition:none!important}
    .r70-card.saga{border-color:#ff7aa2;box-shadow:0 10px 24px rgba(255,122,162,.24)}
    .r70-card.dv{border-color:#a57bff;box-shadow:0 10px 24px rgba(165,123,255,.34)}
    .r70-stamp{position:absolute;top:0;left:0;right:0;padding:12px 14px;font-weight:800;font-size:.87rem;text-align:center;opacity:0;pointer-events:none;z-index:5;transition:opacity .08s}
    .r70-stamp.l{background:linear-gradient(135deg,rgba(122,82,220,.96),rgba(44,24,84,.98));color:#fff}
    .r70-stamp.r{background:linear-gradient(135deg,rgba(246,196,83,.96),rgba(255,122,162,.95));color:#14121d}
    .r70-head{display:flex;align-items:center;gap:12px;margin-bottom:11px}
    .r70-svg{width:64px;height:64px;border-radius:16px;border:2px solid rgba(246,196,83,.55);flex-shrink:0;overflow:hidden;background:#130e24}
    .r70-cname{font-weight:800;font-size:1.02rem;color:var(--gold);display:flex;align-items:center;flex-wrap:wrap;gap:6px}
    .r70-crole{font-size:.76rem;color:var(--rose);font-weight:600;margin-top:2px}
    .r70-tag{font-size:.67rem;padding:2px 8px;border-radius:999px;background:rgba(255,122,162,.22);color:#ffd5e4;font-weight:800}
    .r70-tag.dv{background:rgba(165,123,255,.34);color:#ede3ff}
    .r70-text{font-size:.96rem;line-height:1.68;color:#f8f5ff;min-height:122px;margin-bottom:10px;background:rgba(0,0,0,.24);padding:13px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.07)}
    .r70-tip{font-size:.73rem;color:var(--muted);text-align:center;opacity:.85}
    .r70-btns{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:6px}
    @media(max-width:500px){.r70-btns{grid-template-columns:1fr}}
    .r70-btn{background:rgba(255,255,255,.075);color:#fff;border:1px solid var(--bd);border-radius:14px;padding:12px 13px;font-size:.86rem;font-weight:700;text-align:left;line-height:1.4}
    .r70-btn:hover{border-color:var(--gold);background:rgba(246,196,83,.14)}
    .r70-btn small{display:block;font-size:.7rem;color:var(--gold);font-weight:800;margin-bottom:3px}
    .r70-death{background:linear-gradient(155deg,rgba(120,24,42,.56),rgba(24,16,44,.96));border:2px solid var(--red);border-radius:20px;padding:22px 16px;text-align:center}
    .r70-death h3{color:var(--gold);font-size:1.3rem;margin-bottom:8px}
    .r70-newmem{background:rgba(165,123,255,.18);border:1px solid var(--purple);border-radius:14px;padding:12px;margin:14px 0;text-align:left;font-size:.86rem}
    .r70-panel{background:rgba(13,10,26,.94);border:1px solid var(--purple);border-radius:16px;padding:14px;margin-top:12px;font-size:.84rem}
    .r70-list{display:grid;gap:7px;max-height:250px;overflow-y:auto;margin-top:8px}
    .r70-row{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);padding:8px 11px;border-radius:10px;font-size:.81rem}
  `;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const reward=fn=>{try{if(typeof window.renderRngReward==='function')return window.renderRngReward(fn);}catch(e){}return '';};

  /* 2. HUB KUTUSU VE EKRAN ENJEKSİYONU */
  const hubGrid=document.getElementById('hub-grid')||document.querySelector('#view-hub .boxes-grid');
  if(hubGrid&&!document.querySelector('.gift-box[onclick*="reigns70"]')){
    const b=document.createElement('button');b.className='gift-box';
    b.setAttribute('onclick',"openGame('reigns70')");
    b.innerHTML=`<div class="gift-icon">👑</div><span class="gift-tag">DEV OYUN • 7/0 Devamı • 1244 Kart • 6 Dinamik</span><h3>7/0: Şatonun Kraliçesi (Reigns)</h3><p>Ocak 1467'den sonsuzluğa! Doğa olarak Moritz, Karl, Alice, ikizler, rahipler ve halkı kaydırarak yönet; önceki hayatların hafızanda kalır!</p>`;
    hubGrid.prepend(b);
  }
  const host=document.getElementById('app-views')||document.querySelector('.container');
  if(host&&!document.getElementById('view-reigns70')){
    host.insertAdjacentHTML('beforeend',`<section id="view-reigns70" class="glass hidden"><div class="sec-head"><h2>👑 7/0: Şatonun Kraliçesi</h2><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="pill-btn" onclick="R70.toggleDrawer()">📜 Kronik & Anılar</button><button class="pill-btn" onclick="R70.newCycle(false)">🔄 Yeni Döngü</button></div></div><div id="r70-root" class="r70-wrap"></div></section>`);
  }

  const _origOpen=window.openGame;
  window.openGame=function(n){
    if(n==='reigns70'){
      document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
      const el=document.getElementById('view-reigns70');if(el)el.classList.remove('hidden');
      const hb=document.getElementById('homeBtn');if(hb)hb.classList.remove('hidden');
      window.scrollTo(0,0);
      R70.open();
      return;
    }
    if(typeof _origOpen==='function')_origOpen(n);
  };

  /* 3. 6 DİNAMİK VE 14 KARAKTER (AGNES KESİNLİKLE YOK) */
  const METERS=[
    {k:'q',ic:'👑',n:'Kraliçelik',col:'#f6c453'},
    {k:'r',ic:'⛪',n:'Dindarlık',col:'#a57bff'},
    {k:'m',ic:'🍼',n:'Annelik',col:'#ff9ec2'},
    {k:'mo',ic:'💙',n:'Moritz',col:'#54a0ff'},
    {k:'ka',ic:'❤️',n:'Karl',col:'#ff5c77'},
    {k:'p',ic:'🌾',n:'Halk',col:'#3ddc97'}
  ];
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
    return `<svg viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="g_${ck}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c.bg1}"/><stop offset="100%" stop-color="${c.bg2}"/></linearGradient></defs><rect width="64" height="64" fill="url(#g_${ck})"/><circle cx="32" cy="30" r="24" fill="${c.acc}" opacity=".14"/><path d="M12 64 Q16 42 32 42 Q48 42 52 64 Z" fill="${c.cloak}"/><path d="M25 43 L32 52 L39 43" fill="none" stroke="${c.acc}" stroke-width="2" opacity=".8"/><circle cx="32" cy="28" r="11" fill="#f2d5be"/><path d="M20 27 Q21 14 32 14 Q43 14 44 27 Q40 21 32 21 Q24 21 20 27 Z" fill="${c.hair}"/>${crown}<circle cx="28" cy="28" r="1.4" fill="#1e1b2e"/><circle cx="36" cy="28" r="1.4" fill="#1e1b2e"/><path d="M29 33 Q32 35 35 33" fill="none" stroke="#8f5d47" stroke-width="1.4" stroke-linecap="round"/><rect x="42" y="42" width="19" height="19" rx="6" fill="rgba(10,8,20,.85)" stroke="${c.acc}" stroke-width="1.2"/><text x="51.5" y="55" font-size="11" text-anchor="middle">${c.sym}</text></svg>`;
  }

  /* 4. 12 ÖLÜM SONU & KALICI GEÇMİŞ YAŞAM HATIRALARI */
  const ENDINGS={
    q_low:{t:"👑 Tahttan Düşen Taç",p:"Komşu baronlar ve saray soyluları otoritenin zayıfladığını düşünüp bir kış gecesi şatoyu kuşattı. Moritz ve Karl seni ve çocukları gizli geçitten kaçırırken taç geride kaldı.",mem:"m_taht",mt:"👑 Soyluların Zaafları",md:"+6 Kraliçelik başlangıcı ve Baron tuzaklarını önceden gören Deja Vu kartı."},
    q_high:{t:"👑 Demir El İsyanı",p:"Otoriten öylesine sertleşti ki en sadık adamlar bile fısıldaşmaya başladı. Bir şafak vakti meclis kapıları içeriden kilitlendi; aşırı güç kendi gölgesinde boğuldu.",mem:"m_denge",mt:"⚖️ Taç Dengesi",md:"Kraliçelik dalgalanmaları %20 yumuşar; aşırı otorite tuzağına kolay düşmezsin."},
    r_low:{t:"⛪ Engizisyonun Soğuk Rüzgârı",p:"Kilise fazlasıyla ihmal edildi. Müfettişler şatodaki 'geleceği bilen yabancı kadın' fısıltılarını büyütüp yargı fermanı çıkardı. Nazlı'nın günlüğündeki eski uyarı yankılandı...",mem:"m_kilise",mt:"🕯️ Nazlı'nın Uyarı Notu",md:"Rahiplerin gizli niyetlerini okursun; Dindarlık kartlarında ▲/▼ yön ipucu ve Deja Vu kartı açılır!"},
    r_high:{t:"⛪ Cübbelerin Gölgesi",p:"Kilise şatoda öylesine büyüdü ki artık ne Moritz'in kuzgunları ne Karl'ın sözü geçiyor. Şato sessiz bir manastıra dönüştürüldü, hükümranlığın sona erdi.",mem:"m_laik",mt:"📜 Sınır Fermanı",md:"Peder Anselm'i nazikçe dengede tutarsın (+6 Dindarlık başlangıcı & yumuşak dalgalanma)."},
    m_low:{t:"🍼 Yuvanın Soğuyan Ocağı",p:"Taht işlerine dalıp yuvayı ihmal edince sert kışta hem ikizler hem Alice ağır bir kırgınlık ve ateş geçirdi. Vicdanının ağırlığıyla tahtı bırakıp kendini şifahaneye kapattın.",mem:"m_anne",mt:"🌸 Hemşirenin Sezgisi",md:"Modern tıbbi sezgin güçlenir (+8 Annelik başlangıcı & özel çocuk şifa Deja Vu kartı)."},
    m_high:{t:"🍼 Tahttan Çekilen Anne",p:"Tüm dünyayı dışarıda bırakıp şatoyu sadece çocuk odasına indirdin. Dış diplomasi durunca komşu lordlar sınır köylerini tek tek elinden aldı.",mem:"m_yuva",mt:"🏡 Yuva ve Taht Dengesi",md:"Alice ve Dadı Marta sana omuz verir; Annelik aşırılığa kaçıp tahtı düşürmez."},
    mo_low:{t:"💙 Kuzgunların Sessizliği",p:"Moritz'in kalbindeki eski yalnızlık duvarı yeniden yükseldi. Bir gece yarısı seni incitmemek için tek kelime etmeden siyah pelerinini alıp karanlık ormana karıştı. O gidince şatonun ruhu da söndü.",mem:"m_moritz",mt:"🦅 Moritz'in Yarası",md:"Moritz'in suskunluğunu tek bakışta anlarsın (+8 Moritz başlangıcı, ▲/▼ aşk ipucu & Deja Vu)."},
    mo_high:{t:"💙 Kıskançlığın Taş Kulesi",p:"Moritz'in sana olan koruma içgüdüsü öylesine büyüdü ki etrafındaki herkesi tehdit görmeye başladı. İki kuzen arasında eski kılıçlar çekildi, şato ikiye bölündü.",mem:"m_siginak",mt:"💙 Huzurlu Sığınak",md:"Moritz'in kıskançlığını tek dokunuşla yatıştırırsın; Moritz barı artık 100'de taşmaz!"},
    ka_low:{t:"❤️ Kibirli Prensin Dönüşü",p:"Karl kendini yeniden fazlalık ve sevilmemiş hissetti. Eski soğuk, alaycı maskesini takıp ticaret gemisiyle Kuzey Denizi'ne açıldı; şatonun neşesi ve ticaret gücü onunla gitti.",mem:"m_karl",mt:"🍷 Karl'ın Kırılganlığı",md:"Karl'ın şakalarının ardındaki kalbi okursun (+8 Karl başlangıcı, ▲/▼ aşk ipucu & Deja Vu)."},
    ka_high:{t:"❤️ Şımarık Bir Skandal",p:"Karl seni şımartmak için tüm sınırları aştı; dev şölenler ve çılgın hediyeler hem hazineyi tüketti hem prenslikte büyük bir skandal kopardı. Taht meclisi dağıldı.",mem:"m_kedi",mt:"🐱 Şömine Kedisinin Ayarı",md:"Karl'ı tatlı bir bakışla frenlersin; Karl barı artık 100'de taşmaz!"},
    p_low:{t:"🌾 Kıtlık ve Meşaleler",p:"Kış uzun sürdü, ambarlar boşaldı. Aç kalan vadi köylüleri bir gece ellerinde meşalelerle demir kapıya dayandı; taht salonu düştü.",mem:"m_bereket",mt:"🌾 Kış Ambarı Hesabı",md:"Kıtlığı aylar önceden görürsün (+8 Halk başlangıcı & özel bereket Deja Vu kartı)."},
    p_high:{t:"🌾 Altın Avcılarının İstilası",p:"Vadin öylesine zenginleşti ki açgözlü komşu dükler ordularını toplayıp şatona göz dikti. Savunmasız kalan zenginlik büyük bir kuşatmayla son buldu.",mem:"m_sur",mt:"🛡️ Altın Surları",md:"Zenginliği gizlemeyi öğrendin; Halk barı 100'e yaklaşınca yumuşak frenler."}
  };

  /* 5. 8 ÇOK-BÖLÜMLÜ BÜYÜK DESTAN (32 EL YAPIMI HİKÂYE ZİNCİRİ KARTI) */
  const SAGAS={
    s_eng1:{ch:"raven",tag:"📜 Destan: İngiliz Gölgesi I",tx:"Kuzgun Kulesi'nden nefes nefese inen Otto, kırmızı balmumlu bir pusula uzatıyor: 'İngiltere'den yeni saray casusları Kuzey limanına inmiş Leydim! Eski hesapları kapatmak için Lord Moritz'in izini sürüyorlar.'",l:["Kuzgunlarla sessizce izlerini sür",[5,0,0,7,-2,3],"Moritz soğukkanlıca başını salladı; gözcüler limana dağıldı.","s_eng2","🦅 Kuzgun Ağı"],ri:["Tüm surlara ve köylere alarm ver",[8,-2,-4,3,4,-6],"Meşaleler yandı; şato demir gibi ama köylüler biraz ürktü.","s_eng2",null]},
    s_eng2:{ch:"captain",tag:"📜 Destan: İngiliz Gölgesi II",tx:"Yüzbaşı Conrad iki İngiliz casusu vadi hanında kıstırdığını bildiriyor. Üzerlerinden şatonun gizli krokisi ve yüksek bir altın ödül fermanı çıkmış!",l:["Moritz'le bizzat sorgula, arkasında kim var öğren",[7,-2,0,8,2,2],"Casus itiraf etti: İngiliz elçisi Baron Heinrich'le gizli ittifak kurmuş!","s_eng3",null],ri:["Sahte bir güney rotası verip serbest bırak",[6,2,2,4,7,3],"Karl kahkaha attı: 'Şimdi haftalarca yanlış dağda dönsünler!'","s_eng3",null]},
    s_eng3:{ch:"baron",tag:"📜 Destan: İngiliz Gölgesi III",tx:"Komşu Baron Heinrich, yanında İngiliz elçisiyle şato kapısına dayandı! 'Lord Moritz'i teslim edin, yoksa baharda ordularımız bu vadiyi haritadan siler!'",l:["Karl'ın gemi toplarını surlara çıkarıp rest çek",[10,-2,-2,6,9,-4],"Baron surlardaki parıltıyı görünce yüzü bembeyaz kesildi!","s_eng4",null],ri:["Elçiyi şömine başına davet edip diplomasi yap",[8,4,2,7,3,4],"Zekân ve asaletin İngiliz elçisini bile şaşırttı; zaman kazandınız.","s_eng4",null]},
    s_eng4:{ch:"karl",tag:"📜 Destan: İngiliz Gölgesi FİNAL",tx:"Zafer! Moritz'in gece harekâtı ve senin soğukkanlı diplomasinle İngiliz elçisi eli boş döndü, Baron tazminat yolladı. Karl kadehini kaldırıyor: 'Kraliçem, barışı nasıl kutlayalım?'",l:["Tazminat altınıyla vadi köylerine kış şenliği ver",[8,4,4,4,6,12],"Bütün vadi 'Yaşasın Leydi Doğa!' diye inledi! (Destan Bitti)",null,"🏆 Barış Mimarları"],ri:["Ailemizle şömine başında huzurlu bir akşam yap",[2,2,10,8,9,2],"Alice ve ikizlerin kahkahaları arasında en tatlı kutlama!",null,"🏡 Şömine Huzuru"]},

    s_bro1:{ch:"bard",tag:"📜 Destan: Kayıp Kardeş I",tx:"Ozan Lukas şömine başında türküsünü bitirdikten sonra yanına eğilip fısıldıyor: 'Leydim, güneydeki nehir kasabasında Lord Moritz'e ikizi kadar benzeyen bir demirci gördüm!'",l:["Moritz'e hemen söyle, umudunu saklama",[2,0,2,10,0,2],"Moritz'in gözlerinde yıllardır ilk kez o çocuksu ışık yandı!","s_bro2",null],ri:["Önce Yüzbaşı Conrad'ı gizlice yollayıp doğrulat",[6,0,2,5,3,2],"Temkinli hamle; Moritz'i boş yere incitmek istemedin.","s_bro2",null]},
    s_bro2:{ch:"moritz",tag:"📜 Destan: Kayıp Kardeş II",tx:"Haber doğru! Genç demircinin kolunda Moritz'in çocukluk evinin eski aile mührü var. Moritz heyecanla ama tereddütle bakıyor: 'Ya beni hatırlamazsa, ya bunca yıl sonra öfkeliyse Doğa?'",l:["'Yanında ben de geleceğim Moritz, elini hiç bırakmam'",[0,0,-4,12,-2,2],"Moritz gözleri dolarak alnından öptü; Thunder eyerlendi!","s_bro3",null],ri:["Onu şatoya şeref konuğu olarak davet eden mektup yaz",[6,2,4,8,4,4],"Zarif ve güvenli davet; yuvadan ayrılmadan kavuşma!","s_bro3",null]},
    s_bro3:{ch:"alice",tag:"📜 Destan: Kayıp Kardeş III",tx:"Kavuşma günü! Genç demirci avluya girdiğinde Alice koşup elinden tutuyor: 'Sen Moritz babamın kayıp kardeşi misin? Gözlerin tıpkı onun gibi!'",l:["İki kardeşi baş başa bırakıp bahçeden gülümseyerek izle",[2,2,6,11,3,2],"Yirmi yıllık hasret tek bir kucaklaşmayla eriyip gitti...","s_bro4",null],ri:["Hemen sıcak çay ve taze ekmek kokulu bir sofra kurdur",[4,2,8,10,5,6],"Moritz sıcak ekmeğin kokusunu alınca gözyaşlarını tutamadı.","s_bro4",null]},
    s_bro4:{ch:"smith",tag:"📜 Destan: Kayıp Kardeş FİNAL",tx:"Moritz'in kardeşi şato atölyesinde Usta Georg ile birlikte çalışmak istiyor! Karl kahkaha atıyor: 'Ailemiz büyüdükçe büyüyor Doğa; yakında yeni kule dikeceğiz!'",l:["Ona şatonun baş ustası unvanı ve sıcak bir ev ver",[8,2,4,10,4,10],"Şatonun zırhları ve köyün sabanları artık en usta ellerde! (Destan Bitti)",null,"⚒️ Usta Demirhane"],ri:["Eski kasabasındaki borçlarını kapatıp kendi yolunu seçtir",[4,6,4,9,6,8],"Hem kardeşini hem eski kasabasını onurlandırdın; Moritz sana hayran!",null,null]},

    s_com1:{ch:"priest",tag:"📜 Destan: Kızıl Yıldız I",tx:"Gece gökyüzünde kızıl kuyruklu bir yıldız belirdi! Peder Anselm titreyerek geliyor: 'Köylüler bunun kıyamet alameti olduğunu sanıp şapele doluştu. Ne buyurursunuz Leydim?'",l:["Halka bunun zararsız bir gök olayı olduğunu anlat",[6,-9,2,6,3,9],"Modern bilgin halkı sakinleştirdi ama rahipler kuşkulanmaya başladı.","s_com2",null],ri:["Peder'le birlikte avluda barış ve şükür duası yap",[4,10,2,-2,0,7],"Kilise seni göklere çıkardı, panik bir gecede dindi.","s_com2",null]},
    s_com2:{ch:"bishop",tag:"📜 Destan: Kızıl Yıldız II",tx:"Kızıl yıldız bahanesiyle yüksek Piskopos Elçisi şatoya geldi! 'Duyduğumuza göre şifacı Maria'nın yanında geleceği bilen bir kadın varmış. Kitaplarınızı teftiş edeceğim!'",l:["Nazlı'nın günlüğünü sakla, şifahaneyi bizzat gezdir",[7,8,0,6,3,4],"Elçi temizlik ve şifa düzenine hayran kaldı; şüpheleri azaldı!","s_com3",null],ri:["Karl'la birlikte şölen verip elçinin dikkatini dağıt",[5,-5,0,-2,10,2],"Karl'ın en nadir şarapları elçiyi yumuşattı ama ertesi gün hâlâ tetikte.","s_com3",null]},
    s_com3:{ch:"maria",tag:"📜 Destan: Kızıl Yıldız III",tx:"Tam o hafta nehir köyünde yüksek ateşli salgın patladı! Maria fısıldıyor: 'Elçi bizi izliyor Doğa. Kaynar su ve sirke kompresi uygularsak canları kurtarırız ama cadılık diye bağırabilir.'",l:["İnsan hayatı her şeyden önce gelir — modern müdahaleyi yap!",[6,-8,6,7,5,13],"Ateş düştü, çocuklar kurtuldu! Elçi gözlerine inanamayarak geri çekildi.","s_com4","🌿 Şifahane"],ri:["Tıbbi yöntemleri dualar ve şifalı otların ardına gizle",[5,8,4,6,2,8],"Hem canlar kurtuldu hem elçi bunu 'ilahi şifa' sanıp kutsadı!","s_com4","🌿 Şifahane"]},
    s_com4:{ch:"bishop",tag:"📜 Destan: Kızıl Yıldız FİNAL",tx:"Salgın bitti, kızıl yıldız gökyüzünden silindi. Piskopos Elçisi ayrılmadan önce huzurunda eğiliyor: 'Hakkınızda yanılmışım Leydi Doğa. Şatonuza hangi kilise imtiyazını yazayım?'",l:["'Şifahanemize dokunulmazlık fermanı verin, yeter'",[8,10,4,6,2,10],"Altın mühürlü ferman asıldı; artık kimse şifacılığa dil uzatamaz! (Destan Bitti)",null,"📜 Şifa Fermanı"],ri:["'Köylülerin kilise vergisini bu kış affedin'",[6,6,2,4,4,14],"Halk gözyaşlarıyla adını haykırdı; Peder Anselm bile seni alkışladı!",null,null]},

    s_trd1:{ch:"merchant",tag:"📜 Destan: Kuzey Filosu I",tx:"Tüccar Wilhelm tuzlu ceketini silkeleyip geliyor: 'Prens Karl'ın iki gemisi Kuzey Denizi'nde korsan ablukasında! Fidye mi ödeyelim, silahlı filo mu çıkaralım?'",l:["Karl'ın hızlı kadırgalarıyla ablukayı yar!",[7,-2,-2,4,10,-4],"Karl kılıcını kuşanıp gülümsedi: 'Deniz havası bana iyi gelecek!'","s_trd2",null],ri:["Tüccar loncasıyla ittifak kurup ablukayı satın al",[6,2,2,6,4,-7],"Akıllıca bir ticaret hamlesi; tek damla kan akmadan yol açıldı.","s_trd2",null]},
    s_trd2:{ch:"karl",tag:"📜 Destan: Kuzey Filosu II",tx:"Filo zaferle döndü! Ambardan Venedik cam mercekleri, ipek kumaşlar ve Doğu'dan egzotik çay yaprakları çıktı. Karl göz kırpıyor: 'İlk seçim şatonun kraliçesinin!'",l:["Çayları şatoya ayır, ipekleri satıp köy yollarını yaptır",[8,2,2,6,6,11],"Akşam şöminede İstanbul kokulu çay içerken vadi zenginleşti!","s_trd3","⚓ Altın Filo"],ri:["Cam merceklerle kuleye dev bir gözlemevi kurdur",[7,-5,6,9,7,2],"Alice ve Moritz bütün gece yıldız haritası çizdi!","s_trd3","🔭 Yıldız Kulesi"]},
    s_trd3:{ch:"merchant",tag:"📜 Destan: Kuzey Filosu III",tx:"Kuzey limanındaki en büyük tüccar loncası, vadinle 10 yıllık özel baharat ve yün anlaşması istiyor ama şato limanından vergi indirimi talep ediyor.",l:["İndirimi ver ama vadi köylülerine de ticaret payı ekle",[7,2,2,6,8,9],"Hem Karl'ın filosu büyüdü hem köylüler zenginleşti!","s_trd4",null],ri:["Tam vergi iste, şatonun egemenliğinden taviz verme",[10,0,0,7,4,-4],"Lonca sert duruşuna saygı duyup şartlarını kabul etti.","s_trd4",null]},
    s_trd4:{ch:"mayor",tag:"📜 Destan: Kuzey Filosu FİNAL",tx:"Kuzey ticareti sayesinde vadi pazarı iki kat büyüdü! Muhtar Hans soruyor: 'Yabancı tüccarlara açık dev bir bahar panayırı mı kuralım, yoksa gelirle okul ve değirmen mi yapalım?'",l:["Açık panayır kur, vadi diyarın kalbi olsun!",[8,-2,2,4,8,12],"Her mevsim müzik, renk ve bereket vadine akmaya başladı! (Destan Bitti)",null,null],ri:["Gelirle çocuklara okul ve taş değirmen yaptır",[10,4,8,8,4,9],"Hem düzenli hazine hem eğitimli bir yeni nesil! (Destan Bitti)",null,"📚 Vadi Okulu"]},

    s_fam1:{ch:"alice",tag:"📜 Destan: Yuvanın Yıldızları I",tx:"Yıllar geçerken Alice zeki ve zarif bir genç kıza dönüşüyor. Elinde iki küçük tahta kılıç ve bir kitapla geliyor: 'Anneciğim, ikiz kardeşlerim hep peşimde! Onlara ne öğreteyim?'",l:["Hem kitap okumayı hem at binmeyi öğret güzelim",[4,2,12,6,8,2],"Alice gururla gülümsedi; ikizler avluda kahkahalarla ablasını izliyor!","s_fam2",null],ri:["Maria'nın yanında şifalı otları tanımayı öğretin",[2,4,11,5,3,6],"Üç çocuk bahçede papatya ve lavanta toplarken şato huzurla doldu.","s_fam2",null]},
    s_fam2:{ch:"nanny",tag:"📜 Destan: Yuvanın Yıldızları II",tx:"Dadı Marta gülerek geliyor: 'Leydim! İkizlerden biri Moritz'in kuzgunlarına gizlice peynir yediriyor, diğeri Karl'ın harita odasında gemi çiziyor! Biri ciddi, biri aşırı muzip!'",l:["Bırak kendi doğalarında büyüsünler, ikisi de harika",[2,0,12,8,8,0],"Moritz ve Karl kapıdan bakışıp kahkaha attı: 'Tıpkı ikimiz!'","s_fam3",null],ri:["İkisine de şato adabı ve ortak ders saati koy",[7,4,8,6,4,2],"Disiplinli ama sevgi dolu bir düzen kuruldu.","s_fam3",null]},
    s_fam3:{ch:"karl",tag:"📜 Destan: Yuvanın Yıldızları III",tx:"Karl ilk kez ikizleri ve Alice'i aynı anda Thunder'ın yanına götürüp binicilik öğretiyor ama büyük olan ikiz biraz fazla cesur atlıyor!",l:["Bırak babalarının yanında cesaret kazansınlar",[2,0,8,5,10,0],"Karl ve Moritz çocukları havada yakalayıp kahkahaya boğuldu!","s_fam4",null],ri:["Hemşire refleksiyle hemen koşup koruyucu kurallar koy",[4,0,11,6,3,2],"Karl gülümseyerek 'Anne otoritesi kazandı!' dedi.","s_fam4",null]},
    s_fam4:{ch:"alice",tag:"📜 Destan: Yuvanın Yıldızları FİNAL",tx:"Komşu bir dükten Alice için görkemli bir nişan teklifi mektubu geldi. Alice sana bakıyor: 'Anneciğim, benim yerime karar vermeyeceksin değil mi? Ben kendi yolumu seçmek istiyorum.'",l:["'Sen özgürsün kızım; kalbin kime isterse ona gider!'",[4,-4,14,9,10,4],"Karl: 'Benim kızımı kimse zorlayamaz!' Alice gözyaşlarıyla sana sarıldı! (Destan Bitti)",null,"🌸 Özgür Alice"],ri:["'Önce dükü tanıyıp zekâsını test edelim, son söz senin'",[8,4,10,7,5,2],"Hem diplomatik hem annece bir denge; Alice sana hayran oldu! (Destan Bitti)",null,null]},

    s_zmn1:{ch:"maria",tag:"📜 Destan: 7/0 Yankısı I",tx:"Dolunay gecesi Maria elinde Nazlı'nın günlüğüyle kapını çalıyor: 'Doğa, şato bahçesindeki kuru taşın altından tıpkı İngiltere'deki gibi soğuk bir rüzgâr esiyor. Zaman bizi yokluyor olabilir.'",l:["Moritz'le gidip taşa bak, korkmadan yüzleş",[4,-4,2,10,2,0],"Moritz elini sıkıca tuttu; taşın üstünde belli belirsiz '7/0' izi parladı.","s_zmn2",null],ri:["Taşın üstüne gül fidanı dik, geçmişin kapısını kapat",[4,4,6,6,8,2],"Karl küreği eline aldı: 'Evimiz burası, hiçbir yere gitmiyoruz!'","s_zmn2",null]},
    s_zmn2:{ch:"moritz",tag:"📜 Destan: 7/0 Yankısı II",tx:"O gece tuhaf bir rüya gördün: İstanbul'da martı sesleri ve hastane koridoru... Uyandığında Moritz başucunda saçlarını okşuyor: 'Özlediğin günler oluyor mu Doğa? Dürüst ol.'",l:["'Bazen annemi ve vapurları özlüyorum ama kalbim burada'",[0,0,6,12,4,0],"Moritz seni göğsüne çekip sabaha kadar saçlarını kokladı.","s_zmn3",null],ri:["'Şimdi burada kurduğumuz aile bütün çağlara bedel'",[2,2,8,10,8,0],"Karl sabah kahvaltısını odaya getirdi; üçlü sıcak bir gülümseme!","s_zmn3",null]},
    s_zmn3:{ch:"raven",tag:"📜 Destan: 7/0 Yankısı III",tx:"Gözcü Otto pencereye konan bembeyaz bir kuzgunun ayağından garip bir kâğıt çıkarıyor: Üzerinde sadece modern rakamlarla '04.12' yazıyor!",l:["Kâğıdı Nazlı'nın günlüğünün arasına sakla, zamanın selamı bu",[4,-4,4,8,4,0],"İçini garip bir sıcaklık kapladı; kaderin seni buraya bilerek bıraktığını hissettin.","s_zmn4",null],ri:["Şöminede gülümseyerek yak: 'Artık geleceği değil bugünü yaşıyorum'",[4,4,6,6,8,0],"Külden yükselen kıvılcımlar şatonun en huzurlu gecesini aydınlattı.","s_zmn4",null]},
    s_zmn4:{ch:"karl",tag:"📜 Destan: 7/0 Yankısı FİNAL",tx:"4 Aralık yeniden geldi! Şatonun büyük salonunda ateş gürül gürül yanıyor; Karl elinde sıcak çikolata, Moritz elinde yıldız broşu, Alice ve ikizler etrafında. Zamanın kuralı kırıldı!",l:["İkisinin elini aynı anda tutup 'Sonsuzluğa: 7/0!' de",[6,2,10,11,11,6],"Kar dışarıda sessizce yağarken kalbinde tanımsız ve sonsuz bir huzur! (Destan Bitti)",null,"✨ 7/0 Sonsuzluk"],ri:["Bu geceyi tüm şato ve vadi halkıyla bayram ilan et",[10,4,8,8,9,12],"4 Aralık artık bütün diyarda 'Kraliçe Doğa Günü' olarak kutlanıyor!",null,"🎂 4 Aralık Bayramı"]},

    s_trn1:{ch:"baron",tag:"📜 Destan: Büyük Turnuva I",tx:"Bahar açarken beş komşu baron şatonun çayırında büyük bir Şövalye Turnuvası ve Barış Meclisi düzenlemek istiyor. Karl heyecanlı, Moritz ise tuzak ihtimaline karşı temkinli.",l:["Turnuvayı kabul et ama güvenliği Moritz yönetsin",[9,2,0,7,8,4],"Hem şatonun şanı yayıldı hem her köşede kuzgun gözcüler hazır!","s_trn2",null],ri:["Sadece barış meclisi kur, kanlı mızrak dövüşünü yasakla",[7,6,4,8,-4,8],"Kilise ve halk bu medeni kararı alkışladı; baronlar şaşırdı.","s_trn2",null]},
    s_trn2:{ch:"smith",tag:"📜 Destan: Büyük Turnuva II",tx:"Demirci Usta Georg koşarak geliyor: 'Leydim, turnuvaya katılan yabancı şövalyelerden birinin mızrak ucu kurallara aykırı biçimde keskinleştirilmiş! Hedefi Prens Karl olabilir!'",l:["Mızrağı herkesten önce bizzat denetleyip şövalyeyi diskalifiye et",[10,2,0,6,11,4],"Karl tribüne dönüp sana abartılı bir öpücük gönderdi; hileci kovuldu!","s_trn3",null],ri:["Moritz'e sessizce haber ver, mızrağı geceden değiştirtsin",[6,0,0,10,8,2],"Şövalye sahada rezil oldu; tek bir kavga bile çıkmadı!","s_trn3",null]},
    s_trn3:{ch:"bard",tag:"📜 Destan: Büyük Turnuva III",tx:"Turnuvanın akşam şöleninde Ozan Lukas bütün baronların önünde senin bilgeliğini öven bir balad söylüyor; ama bir baron yüksek sesle 'Kadın sözüyle şato mu yönetilir?' diye laf atıyor!",l:["Zehir gibi zekânla onu herkesin önünde sustur",[12,-2,4,9,9,6],"Salon kahkahaya boğuldu; o baron bir daha başını kaldıramadı!","s_trn4",null],ri:["Bırak Moritz'in soğuk bakışı ve Karl'ın kadehi cevap versin",[7,2,2,10,10,2],"İki kuzen aynı anda ayağa kalkınca baron anında özür diledi!","s_trn4",null]},
    s_trn4:{ch:"captain",tag:"📜 Destan: Büyük Turnuva FİNAL",tx:"Turnuva zaferle bitti! Beş komşu lord senin arabuluculuğunla 'Kuzey Vadisi Barış Paktı'nı imzalamaya hazır. Paktın merkezine neyi koyalım?",l:["Ortak ticaret ve salgın yardımlaşma maddesi ekle",[10,4,4,6,8,12],"Vadin artık tüm bölgenin barış ve şifa başkenti oldu! (Destan Bitti)",null,"🕊️ Kuzey Paktı"],ri:["Şatonun sınırlarını dokunulmaz ilan eden özel mühür ekle",[12,2,2,10,6,4],"Artık hiçbir ordu şatonun duvarlarına yaklaşmaya cesaret edemez! (Destan Bitti)",null,"🛡️ Demir Pakt"]},

    s_plg1:{ch:"mayor",tag:"📜 Destan: Beyaz Kış I",tx:"Nehir dondu, doğu yolundan gelen bir kervanda ağır kış humması görüldü! Muhtar Hans korkuyla geliyor: 'Kervanı köyden kovalım mı, yoksa karantina kampı mı kuralım?'",l:["Modern hemşirelik kuralı: Ayrı ve sıcak karantina çadırı kur!",[7,2,4,6,2,11],"Hastalar izole edildi; köyde tek bir kişiye bile bulaşmadı!","s_plg2",null],ri:["Kervana sıcak erzak bırakıp sınırı geçici kapat",[6,-4,4,7,4,3],"Köy korundu ama kervandakiler soğukta biraz zorlandı.","s_plg2",null]},
    s_plg2:{ch:"maria",tag:"📜 Destan: Beyaz Kış II",tx:"Karantinadaki hastalara su kaynatıp temiz bez dağıttın. Genç bir rahip bunu görüp Peder Anselm'e 'Leydi Doğa suyla büyü yapıyor' diye koşmuş!",l:["Peder'i bizzat çadıra getirip nasıl iyileştiklerini göster",[6,9,2,4,2,8],"Peder Anselm gözleriyle görünce eğilip özür diledi!","s_plg3",null],ri:["Moritz'e söyle, o genç rahiple kısa ve net bir konuşma yapsın",[7,-6,0,9,3,4],"Söylenti anında kesildi ama kilise biraz mesafeli kaldı.","s_plg3",null]},
    s_plg3:{ch:"nanny",tag:"📜 Destan: Beyaz Kış III",tx:"Dadı Marta telaşlı: 'Leydim, şifahane çadırına gidip geliyorsunuz, ya hastalık ikizlere veya Alice'e bulaşırsa? Bir süre çocuk odasından uzak mı dursanız?'",l:["Her dönüşte sıcak su ve sabunla arın, çocukları riske atma",[4,2,11,6,4,6],"Modern hijyen harika işledi; hem hastalar hem çocukların güvende!","s_plg4",null],ri:["Çadırı Maria'ya devret, bu hafta tamamen çocuklarla kal",[-2,2,13,6,6,-4],"İkizler ve Alice güvende; Maria da işleri başarıyla yürüttü.","s_plg4",null]},
    s_plg4:{ch:"mayor",tag:"📜 Destan: Beyaz Kış FİNAL",tx:"Karantina bitti, kervandaki herkes iyileşti! Kervan başı teşekkür olarak nadir kitaplar ve altın baharatlar bıraktı. Halk seni 'Beyaz Kışın Şifacısı' diye çağırıyor!",l:["Baharatları halka dağıt, kitaplarla şatoda kütüphane kur",[8,6,6,9,4,11],"Hem bilgi hem bereket vadine yerleşti! (Destan Bitti)",null,"💊 Şifacı Kraliçe"],ri:["Gelirle köye kalıcı taş hamam ve temiz su çeşmesi yaptır",[9,4,4,6,6,14],"Temiz su sayesinde vadi bir daha hiç salgın görmedi! (Destan Bitti)",null,"⛲ Temiz Çeşme"]}
  };

  /* 6. 12 GEÇMİŞ YAŞAM (DEJA VU) KARTI — ÖNCEKİ ÖLÜMLERDEN HATIRLANAN BİLGİLER */
  const DEJAVU=[
    {id:"dv_taht",req:"m_taht",ch:"baron",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Baron Heinrich'in bu akşamki yemekte doğu surlarındaki zayıf noktayı ölçeceğini önceki yaşamından hatırlıyorsun!",l:["Doğu duvarına şimdiden ağır nöbet dikip Baron'u şaşırt",[12,0,0,8,6,4],"Baron pencereden surları görünce yüzü düştü; tüm planı çöktü!"],ri:["Baron'a 'Doğu surlarını dün güçlendirdik' diye gülümse",[10,2,2,6,8,2],"Baron şaşkınlıkla yutkundu: 'Aklımı mı okuyorsunuz Leydim?'"]},
    {id:"dv_denge",req:"m_denge",ch:"captain",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Önceki döngüde aşırı sert kararlar yüzünden meclisin kapılarını içeriden kilitlediklerini hatırlıyorsun. Bugün Conrad fazla sert bir vergi cezası öneriyor.",l:["Cezayı yumuşat, adaleti korkuyla değil saygıyla kur",[6,4,2,6,4,10],"Meclisteki herkes derin bir nefes alıp sadakatle eğildi!"],ri:["Sadece liderleri uyar, halka af ilan et",[4,6,2,5,5,12],"Tahtın hiç olmadığı kadar sağlam ve sevilen bir hale geldi."]},
    {id:"dv_kilise",req:"m_kilise",ch:"bishop",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Piskopos Elçisi cübbesinin altında sahte mühürlü bir suçlama fermanı saklıyor — önceki yaşamında seni bununla vurmuştu!",l:["Daha o açmadan sahte mührü herkesin önünde ifşa et!",[10,12,2,8,6,8],"Elçi bembeyaz oldu ve tek kelime edemeden şatoyu terk etti!"],ri:["Moritz'e sessizce işaret ver, belgeyi yolda değiştirsin",[8,6,2,12,4,4],"Elçi keseyi açınca içinden boş kâğıt çıktı; kriz doğmadan bitti!"]},
    {id:"dv_laik",req:"m_laik",ch:"priest",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Peder Anselm'in bu kez şato muhafızlarının başına kendi seçtiği bir rahip yardımcısı koymak isteyeceğini geçmiş hayattan biliyorsun.",l:["'Şapel sizindir Peder, ama kılıçlar Moritz'indir' diye sınır çiz",[10,2,0,10,4,4],"Peder kesin ama zarif tonun karşısında geri adım attı."],ri:["Şapele yeni kütüphane sözü verip asker işini kapat",[7,6,2,6,4,4],"Peder kitap hediyesine sevinip yetki talebini unuttu!"]},
    {id:"dv_anne",req:"m_anne",ch:"maria",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Önceki yaşamında çocuk odasına sızan o soğuk kış öksürüğünün kaynağını hatırladın: Kuzey penceresindeki gizli taş çatlağı!",l:["Taş ustalarını hemen çağırıp çatlağı kapat, şömineyi güçlendir",[4,0,14,6,6,2],"İkizler ve Alice bütün kışı tek bir öksürük olmadan geçirdi!"],ri:["Maria ile önleyici ıhlamur-bal kürü hazırlayıp köye de dağıt",[4,4,10,4,2,10],"Hem çocukların hem vadi bebekleri sapasağlam bahara çıktı!"]},
    {id:"dv_yuva",req:"m_yuva",ch:"alice",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Geçmiş döngüde dış dünyadan tamamen kopunca sınırların zayıfladığını hatırlıyorsun. Alice bugün 'Meclis toplantısına seninle girebilir miyim Anneciğim?' diyor.",l:["'Gel kızım, hem yuvamız bir arada olsun hem tahtımız güçlü!'",[9,2,10,7,7,4],"Alice yanında otururken tüm elçiler asaletinize hayran kaldı!"],ri:["'Önce kısa toplantıyı bitireyim, öğleden sonra bütün gün senin!'",[7,0,8,5,5,4],"Hem devlet işleri yürüdü hem yuvan sıcacık kaldı."]},
    {id:"dv_moritz",req:"m_moritz",ch:"moritz",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Moritz'in gözlerindeki o sessiz gölgeyi hemen tanıdın — önceki hayatta kimseyi üzmemek için gece yarısı çekip gitmeden önce de böyle bakmıştı.",l:["Daha tek kelime etmeden kollarına atılıp 'Sakın gitme' de",[2,0,4,15,2,2],"Moritz şaşkınlıkla donakaldı, sonra seni sıkıca sardı: 'Sen benim içimi görüyorsun...'"],ri:["Karl'ı da çağırıp üçlü açık yürekli bir sohbet başlat",[4,0,6,11,11,0],"İki kuzenin arasındaki görünmez bulutlar tamamen dağıldı!"]},
    {id:"dv_siginak",req:"m_siginak",ch:"moritz",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Önceki döngüde Moritz'in aşırı koruma içgüdüsünün Karl'la büyük bir kavgaya dönüştüğünü hatırlıyorsun. Şu an koridorda sesler yükselmek üzere!",l:["İkisinin arasına girip Moritz'in elini kalbine koy",[4,0,4,10,10,0],"Gerilim saniyeler içinde kahkahaya döndü; iki kuzen omuz omuza!"],ri:["İkisini de Alice'in akşam oyununa hakem tayin et",[2,0,10,8,8,0],"Çocukların gülüşü bütün eski kıskançlıkları sildi!"]},
    {id:"dv_karl",req:"m_karl",ch:"karl",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Karl'ın yine o eski alaycı zırhını takıp gemisine kaçmaya hazırlandığını bir bakışta anladın!",l:["'Şatonun tembel kedisini bırakıp gidemezsin Prens' diye gülümse",[2,0,4,2,15,0],"Karl'ın maskesi anında düştü, kahkahayla alnından öptü!"],ri:["Alice'i babasının çalışma odasına gönderip arayı ısıt",[2,0,12,2,12,0],"Alice babasına sarılınca Karl'ın tüm kırgınlığı uçup gitti!"]},
    {id:"dv_kedi",req:"m_kedi",ch:"karl",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Karl yine bütün hazineyi bitirecek çılgın bir balo planlıyor — önceki hayatta bu skandalla taht sarsılmıştı!",l:["'Gösteriş değil, şöminede sıcak çikolata ve senin gülüşün yeter'",[4,4,6,4,10,4],"Karl güldü: 'Haklısın kraliçem, hazineyi kurtardın!'"],ri:["Baloyu mütevazı bir köy hasat şenliğine çevir",[6,4,4,4,8,10],"Hem Karl eğlendi hem bütün vadi seni alkışladı!"]},
    {id:"dv_bereket",req:"m_bereket",ch:"mayor",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Bu kışın normalden iki kat sert geçeceğini ve vadi değirmenlerinin donacağını önceki yaşamından net hatırlıyorsun!",l:["Sonbahar bitmeden gizlice tüm ambarları iki kat doldurt",[8,2,4,6,4,15],"Sert kış vurduğunda komşular kıtlık çekerken vadin bolluk içinde kaldı!"],ri:["Tüccar Wilhelm'le şimdiden güney tahıl anlaşması imzala",[6,2,2,4,8,12],"Karl bu öngörüne hayran kaldı: 'Sen gerçek bir kâhinsin Doğa!'"]},
    {id:"dv_sur",req:"m_sur",ch:"captain",tx:"[⏳ GEÇMİŞ HAYAT HATIRASI] Vadinin aşırı zenginliğinin açgözlü dükleri çektiğini geçmiş yaşamından biliyorsun. Altın konvoyları bugün fazla gösterişli geçiyor.",l:["Altınları sessiz gece kervanlarıyla taşıt, gösterişi gizle",[8,0,0,8,4,8],"Komşu dükler hiçbir şey fark etmedi; vadin huzurla zenginleşti."],ri:["Gelirin yarısını sınır kulelerini güçlendirmeye ayır",[10,0,0,7,5,6],"Artık kimse bu zenginliğe göz dikmeye cesaret edemez!"]}
  ];

  /* 7. 60 ZENGİN TEMEL İKİLEM × 20 DİNAMİK KOMPLİKASYON (SEÇENEK & METİN DEĞİŞTİREN) = 1.200 BENZERSİZ KART! */
  // Her komplikasyon: [kod, hikayeEkCümlesi, solSeçenekEki, sağSeçenekEki, ekDeltaSol, ekDeltaSağ]
  const TWISTS=[
    ["t0","Üstelik dışarıda bastıran tipi yüzünden yollar üç gün kapalı kalacak."," (kış stoklarını zorlayarak)"," (sıcak kalmayı seçerek)",[0,0,1,0,0,-2],[0,0,1,1,0,1]],
    ["t1","Kapı eşiğinden bunu duyan Peder Anselm kaşlarını kaldırıp Kilise'nin gözünün üstünüzde olduğunu hatırlatıyor."," (Peder'i umursamadan)"," (Peder'in rızasını alarak)",[2,-3,0,1,1,1],[-1,4,0,-1,0,0]],
    ["t2","Köşede duran Karl muzipçe göz kırpıp 'Hazine benden, son söz kraliçemin!' diye fısıldıyor."," (Karl'ın cesaretiyle)"," (Karl'ı gülerek dizginleyip)",[0,-1,0,-1,3,1],[2,1,0,1,-1,1]],
    ["t3","Moritz ise haritanın başından başını kaldırıp sessizce 'Arkandayım ama bedelini iyi tart Doğa' diyor."," (Moritz'in uyarısına uyup)"," (içgüdüne güvenip)",[1,0,0,3,-1,0],[2,0,0,0,2,1]],
    ["t4","O sırada kapıdan bakan küçük Alice meraklı gözlerle 'Ben de yardım edebilir miyim Anneciğim?' diye soruyor."," (Alice'i de işin içine katıp)"," (Alice'i nazikçe oyuna gönderip)",[0,0,3,1,1,0],[2,0,-1,0,0,1]],
    ["t5","Tam o gün komşu prenslikten gelen iki elçi de şatoda misafir olarak olan biteni izliyor."," (elçilere gövde gösterisi yapıp)"," (diplomatik zarafetle)",[3,-1,0,0,2,-1],[2,2,0,2,0,1]],
    ["t6","Şato mutfağında ikizlerin akşam maması hazırlanırken bütün hizmetkârlar vereceğin kararı konuşuyor."," (aile huzurunu öne alıp)"," (şato düzenini öne alıp)",[-1,0,3,1,1,0],[3,0,-1,1,0,1]],
    ["t7","Üstelik vadi pazarında vergi toplama haftası yaklaştığı için halkın kulağı şatodan çıkacak her sözde."," (halkın gönlünü kazanarak)"," (hazine disiplinini koruyarak)",[0,0,0,0,-1,4],[3,0,0,1,2,-2]],
    ["t8","Maria elindeki şifalı ot sepetiyle yanından geçerken 'Unutma kızım, bu çağda her adım yankı yapar' diye fısıldıyor."," (modern vicdanını dinleyip)"," (çağın kurallarına uyup)",[1,-2,2,2,0,3],[2,3,0,0,1,-1]],
    ["t9","Sınır kulelerinden gelen son kuzgun, kuzeydeki baronların şatodaki en ufak zayıflığı kolladığını yazmış."," (demir gibi kararlılıkla)"," (akıllı bir manevrayla)",[4,-1,0,2,1,-1],[2,1,0,3,0,1]],
    ["t10","Şöminenin çıtırtısı altında ikiz oğullarından biri mışıl mışıl uyurken diğeri gülerek elini uzatıyor."," (çocukların gülüşünden güç alıp)"," (ciddi kraliçe tavrıyla)",[-1,0,4,1,2,0],[3,1,-1,1,0,0]],
    ["t11","Kuzey Denizi'nden yeni dönen tüccar gemileri limanda senin mührünü bekliyor."," (ticaretin önünü açarak)"," (yerli üreticiyi koruyarak)",[1,-1,0,-1,4,0],[1,1,0,1,-1,3]],
    ["t12","Pazar çanları vadide yankılanırken köylüler şatonun avlusunda dilekçe kuyruğu oluşturmuş."," (herkesin gözü önünde ilan edip)"," (kapalı mecliste halledip)",[2,1,0,0,1,3],[3,0,0,2,-1,-1]],
    ["t13","Ahırlardan gelen kişneme sesiyle siyah aygır Thunder bile sanki havadaki gerilimi hissetmiş gibi."," (hızlı ve cesur bir kararla)"," (sabırlı ve soğukkanlı biçimde)",[1,0,0,0,3,0],[2,1,0,3,-1,1]],
    ["t14","Ozan Lukas köşede lavtasını sessizce kucağına almış; bu kararın yarın bütün diyarda türkü olacağı kesin."," (efsane olacak cömertlikle)"," (sade ve gösterişsiz biçimde)",[1,0,1,0,3,2],[2,2,0,2,-1,0]],
    ["t15","Dışarıda mevsim dönüyor; erzak depolarının yeniden sayılacağı kritik bir haftadasınız."," (gelecek mevsimi düşünerek)"," (bugünün acil derdini çözerek)",[2,0,1,2,0,1],[0,1,1,0,1,3]],
    ["t16","Şato muhafızları ile köy gençleri arasında dün akşam ufak bir bilek güreşi rekabeti çıkmış, ortam zaten hareketli."," (rekabeti tatlıya bağlayarak)"," (keskin bir otorite koyarak)",[0,1,1,1,2,2],[4,-1,0,2,-1,-2]],
    ["t17","Gecenin sessizliğinde iki taşlı yıldız kolyen şömine ateşinde parlıyor; Moritz ve Karl ikisi de gözlerinin içine bakıyor."," (Moritz'in sakinliğine yaslanıp)"," (Karl'ın neşesine kulak verip)",[0,0,1,3,-1,0],[0,0,1,-1,3,0]],
    ["t18","Piskoposluktan gelen son mektup hâlâ masanın köşesinde mühürlü duruyor."," (Kilise'ye zeytin dalı uzatarak)"," (şatonun bağımsızlığını koruyarak)",[0,4,0,-1,0,1],[3,-3,0,2,2,0]],
    ["t19","Vadideki yaşlılar bu yılın 'Yedi Bölü Sıfır' kadar bereketli ve mucizevi geçeceğini konuşuyor."," (büyük bir vizyonla adım atıp)"," (elindeki huzuru koruyup)",[3,-1,0,1,2,2],[0,1,3,2,1,1]]
  ];

  // 60 Temel İkilem (14 Karakterin Hepsi Dengeli Dağılımlı — Agnes Kesinlikle Yok)
  // [id, ch, tx, lTxt, [q,r,m,mo,ka,p], lRes, rTxt, [q,r,m,mo,ka,p], rRes]
  const BASE=[
    // MORITZ (5)
    ["mo1","moritz","Lord Moritz kuzgunların getirdiği şifreli bir sınır raporunu masaya koydu: 'Batı geçidinde kimliği belirsiz atlılar kamp kurmuş Doğa. Gece gözcü mü çıkaralım, yoksa haberci mi yollayalım?'","Gizli gözcülerle iz sür",[4,0,0,6,-1,2],"Moritz başını salladı: 'Sessiz bilgi kılıçtan keskindir.'","Barışçıl haberci gönder",[3,3,1,2,2,5],"Gelenler uzak bir ticaret kafilesi çıktı; gerilim büyümeden bitti."],
    ["mo2","moritz","Lord Moritz gece yarısı eski İngiltere kâbuslarından biriyle uyanmış, soğuk taş pencereye yaslanıp karanlık ormanı izliyor.","Arkadan sarılıp başını sırtına yasla",[0,0,2,9,-1,0],"Moritz derin bir nefes bıraktı; bütün gerginliği eridi.","Sıcak çay yapıp sabaha kadar yıldızları konuş",[0,0,3,7,2,0],"Ağırbaşlı Lord Moritz o gece sadece senin için gülümsedi."],
    ["mo3","moritz","Lord Moritz adalet divanında iki toprak beyinin nehir suyu kavgası için son hükmü sana bırakıyor.","Suyu köylülerin tarlalarına ortak paylaştır",[6,2,0,5,-1,8],"Vadi halkı adaletine hayran kaldı; Moritz gururla gülümsedi.","Kanalı şato muhafızlarının kontrolüne al",[8,-2,0,6,2,-4],"Otoriten sarsılmaz hale geldi ama köylüler biraz söylendi."],
    ["mo4","moritz","Lord Moritz kütüphanede Alice'e satranç öğretirken ikizler tahtadaki taşları devirip kahkaha atıyor; o da hiç kızmadan izliyor.","Yanlarına oturup ailece turnuva başlat",[1,0,8,7,2,0],"Şatonun en sıcak aile tablosu!","Moritz'e takıl: 'Kuzgunların efendisi çocuklara yenilmiş!'",[0,0,5,7,3,0],"Moritz gözleri parlayarak seni yanağından öptü."],
    ["mo5","moritz","Lord Moritz şatonun gizli kaçış tünellerini güçlendirmek için taş ustaları getirtmek istiyor: 'Seni ve çocukları asla riske atamam.'","Onayla, yuvanın güvenliği her şeyden önemli",[5,-1,7,7,-1,-4],"Gizli geçitler çelikle güçlendirildi; için artık tamamen rahat.","Mevcut kapıları onar, kalan altını köye harca",[3,2,2,2,4,7],"Köylüler rahat nefes aldı, Karl tutumluluğunu alkışladı."],

    // KARL (5)
    ["ka1","karl","Prens Karl gümüş bir tepside sıcak çikolata ve böğürtlenle geliyor: 'Şatonun tembel kedisi, bugün sıkıcı vergi defterlerini kapatıp Thunder'la ormana mı çıksak?'","Defteri kapat, atları eyerleyelim!",[-4,0,3,-1,9,1],"Karl kahkahayla elini öptü; rüzgârda harika bir öğleden sonra!","Önce köylülerin dilekçesini bitirelim Prens",[7,1,-1,4,-4,6],"Karl göz kırptı: 'Akşam şömine başında ödeşiriz o zaman.'"],
    ["ka2","karl","Prens Karl Venedik'ten dönen gemisinden zarif bir müzik kutusu getirmiş: 'Sana küçük bir sürpriz Doğa; salonda şölen mi verelim, yoksa şömine başında baş başa mı dinleyelim?'","Şömine başında baş başa dinleyelim",[0,0,2,-3,10,0],"Karl şalını omuzlarına örtüp burnunun ucundan öptü; çok romantik!","Alice ve Moritz'i de çağır, hep birlikte dinleyelim",[1,0,7,5,6,0],"Müzik kutusunun tınısında şatonun en huzurlu akşamı yaşandı."],
    ["ka3","karl","Prens Karl avluda ikizler için iki küçük tahta at oyarken parmağını hafifçe çizmiş ama çocuksu bir inatla saklıyor.","Hemşire otoritenle elini alıp bizzat pansuman yap",[1,0,5,-1,9,0],"Karl muzipçe sırıttı: 'Böyle bakacaksan her gün keserim elimi.'","Gülümseyip Maria'nın merhemini uzat",[2,1,3,2,5,2],"Karl teşekkür edip oyma atları Alice'e hediye etti."],
    ["ka4","karl","Prens Karl ticaret gelirleriyle komşu soylulara görkemli bir kış balosu düzenlemek istiyor: 'Bütün diyar kraliçemizin zarafetini görsün!'","Görkemli baloyu kur, diplomasi masada kazanılır",[8,-3,0,-1,8,-5],"Bütün prenslik haftalarca şatonun ihtişamını konuştu!","Balo yerine köy meydanında halka açık şenlik yap",[5,3,3,3,3,10],"Karl başta şaşırdı ama halkla dans ederken çok eğlendi!"],
    ["ka5","karl","Prens Karl eski bir rakibinin yük gemisini limanda ucuza kapatma fırsatı bulmuş: 'Biraz keskin bir hamle ama hazinemiz taşar Doğa!'","Adil fiyattan al, kimsenin ahını alma",[5,5,2,5,-3,7],"Tüccarlar dürüstlüğüne hayran kalıp ömürlük dost oldu.","Fırsatı kullan, ticarette tereddüt olmaz",[7,-5,0,-1,8,-3],"Hazine doldu, Karl gururla gülümsedi ama fısıltılar çıktı."],

    // ALICE (5)
    ["al1","alice","Alice elinde kömür kalemle çizdiği aile resmiyle koşup geliyor: 'Anneciğim! Seni, Moritz'i, babamı ve ikiz kardeşlerimi çizdim! Taht salonuna asabilir miyiz?'","Tahtın tam karşısına altın çerçeveyle asalım!",[3,0,10,4,5,2],"Alice havalara uçtu; gelen elçiler bile resme gülümseyerek baktı.","Aile odamızın baş köşesine asalım tatlım",[4,1,8,5,3,0],"Salon resmiyetini korudu, yuvanız ise sıcacık oldu."],
    ["al2","alice","Alice köydeki demircinin küçük kızını şato bahçesine oyun oynamaya çağırmış; bazı soylu hizmetkârlar buna kaş çatıyor.","Harika yapmışsın kızım, bu şatoda herkes eşittir!",[3,2,8,3,3,8],"Köyde neşe patladı; Alice'in kalbi altın gibi büyüyor!","Hafta sonu oyun saati koyalım, derslerin aksamasın",[5,1,5,4,2,2],"Hem dostluk korundu hem şato düzeni bozulmadı."],
    ["al3","alice","Alice gizlice kuzgun kulesine çıkıp bir yavru kuşu beslemiş, üstü başı toz içinde sana bakıp masumca gülümsüyor.","Kızma, birlikte ellerini yıkayıp kuşları tanıyalım",[0,0,9,6,2,1],"Moritz gülerek geldi: 'Kızımız geleceğin kuzgun efendisi!'","Yüksek kule tehlikeli, bir daha habersiz çıkma",[4,0,6,3,3,0],"Alice başını eğip söz verdi, sonra boynuna sarıldı."],
    ["al4","alice","Alice babası Karl'la kılıç talimi yaparken tahta kılıcı kırılmış, şimdi yeni bir talim kılıcı mı yoksa arp dersi mi seçsin diye sana soruyor.","Demirciye en hafif talim kılıcını yaptır",[3,-1,8,3,8,2],"Karl gururla kızını alkışladı!","Kılıç yanında bir de müzik dersi başlatalım",[3,3,8,5,2,2],"Alice akşamları ikizlere harika ninniler çalmaya başladı."],
    ["al5","alice","Alice bahçede üşümüş beyaz bir yavru kedi bulup pelerinine sarmış: 'Anneciğim, şöminede uyuyabilir mi? Adı Missy olsun!'","Elbette tatlım, Missy artık şatonun prensesi!",[0,0,9,4,8,2],"Karl güldü: 'Şöminede artık iki şımarık kedi var!'","Ahırda Thunder'ın yanında sıcak yuva yapalım",[3,1,4,2,-2,3],"Thunder yeni minik arkadaşını hemen koruma altına aldı."],

    // MARIA (4)
    ["ma1","maria","Bilge Maria elinde kaynar su ve temiz keten bezlerle geliyor: 'Doğa, öğrettiğin steril sargıyı köy ebesine de gösterirsek doğumlarda hiç bebek kaybetmeyiz ama rahipler konuşabilir.'","Öğret Maria, her bebek yaşamayı hak eder!",[4,-6,7,4,1,10],"Köyde sağlıklı doğumlar arttı; anneler sana dua ediyor!","Sadece güvendiğin iki çırağa sessizce öğret",[2,3,5,5,0,5],"Kimsenin dikkatini çekmeden sessiz bir devrim başlattın."],
    ["ma2","maria","Bilge Maria sandıktan Nazlı'nın günlüğüne ait eski bir sabun tarifi çıkardı: 'Bunu bütün vadide üretirsek salgınları yarıya indiririz.'","Şatoda ve köyde sabun üretimi başlat!",[5,-3,5,4,5,10],"Salgınlar azaldı, üstelik Karl sabunları ihraç etti!","Sadece şato şifahanesi için gizlice üret",[3,3,3,3,2,2],"Şato tertemiz kaldı, kilise hiçbir şeyden şüphelenmedi."],
    ["ma3","maria","Bilge Maria dizlerinin kış soğuğunda ağrıdığını saklamaya çalışıyor ama şifahanede yürürken hafifçe aksıyor.","Hemen sıcak banyo ve dinlenme emri ver",[1,2,7,5,3,3],"Maria gözleri dolarak Türkçe fısıldadı: 'Allah senden razı olsun kızım.'","Ona iki genç yardımcı atayıp yükünü hafiflet",[6,2,3,3,2,6],"Şifahane hem büyüdü hem Maria rahat bir nefes aldı."],
    ["ma4","maria","Bilge Maria doğudan gelen kervanda nadir ateş düşürücü kökler bulmuş ama tüccar yüksek altın istiyor.","Hazineyi aç, bütün sandığı şifahane için al",[3,2,6,3,-5,9],"Kış boyunca vadide tek bir ağır ateş vakası yaşanmadı.","Yarısını al, geri kalanıyla şato bahçesinde yetiştir",[5,2,4,5,3,5],"Akılcı ve kalıcı bir çözüm!"],

    // DADI MARTA (4)
    ["na1","nanny","Dadı Marta elinde iki farklı kundakla geliyor: 'Leydim, ikizlerden biri sadece kılıç sesine, diğeri sadece ninniye gülüyor! Hizmetçiler yine kimin oğlu diye fısıldaşıyor.'","'İkisi de benim, Moritz'in ve Karl'ın oğludur!' de",[7,1,9,6,6,0],"Dedikodular tek cümleyle bıçak gibi kesildi!","Gülümse ve ikisine de aynı yıldızlı battaniyeyi ör",[1,0,9,4,4,2],"İkizler yan yana uyurken şato huzurla doldu."],
    ["na2","nanny","Dadı Marta uykusuz gözlerle geldi: 'İkizler bütün gece diş yüzünden ağladı Leydim; sabah meclisini öğlene erteleyelim mi?'","Meclisi ertele, bu sabah sadece çocuklarımındır",[-5,0,10,4,4,-2],"İkizler senin kokunu alınca hemen sustu; kalbin huzur doldu.","Toplantıyı Moritz'le hızla bitirip hemen yanlarına koş",[7,0,3,6,2,3],"Hem devlet işleri yürüdü hem öğlene yuvana yetiştin."],
    ["na3","nanny","Dadı Marta bebeklerin bahçedeki gül fidanlarını yolduğunu gülerek haber veriyor: 'Çok hareketli büyüyorlar Leydim!'","Bırak oynasınlar, baharda yeni fidan dikeriz!",[0,0,9,2,7,2],"Karl çocukların çamurlu ellerini görüp kahkahaya boğuldu!","Onlara özel yumuşak çimenli bir oyun köşesi yaptır",[4,0,8,5,3,3],"Hem bahçe korundu hem şatonun en tatlı çocuk köşesi kuruldu."],
    ["na4","nanny","Dadı Marta komşu bir lorddan gelen ağır, gösterişli ipek bebek kıyafetlerini gösteriyor: 'Çocukları bunlarla mı giydirelim?'","Teşekkür et ama çocuklara rahat pamuklu giydir",[3,0,9,5,1,3],"İkizler rahatça koşup oynadı; Maria bu kararı alkışladı.","Sadece ziyaret günlerinde giydir, nazik bir jest olsun",[7,1,3,2,6,0],"Komşu lord jestini duyup sınır vergisini indirdi."],

    // PEDER ANSELM (5)
    ["pr1","priest","Peder Anselm ellerini kavuşturup huzuruna çıkıyor: 'Leydi Doğa, şatonun eski şapeli su akıtıyor. Onarım için altın bağışlarsanız tüm diyarda dindarlığınız konuşulur.'","Şapeli onar, yeni renkli vitraylar yaptır",[3,10,0,-1,2,-6],"Peder saygıyla eğildi; kilise desteği zirveye çıktı!","Önce köyün çatıları onarılsın, sonra şapele bakarız",[3,-7,2,3,0,10],"Peder kaşlarını çattı ama köylüler sana minnetle baktı."],
    ["pr2","priest","Peder Anselm köydeki yaşlı bir bitki toplayıcısının otlarla merhem yaptığı için 'büyücü' diye şikâyet edildiğini bildiriyor.","Adamı hemen himayene al, şifacılık suç değildir!",[6,-8,3,6,2,9],"Halk merhametine hayran kaldı; Maria gururla gülümsedi.","Şato şifahanesine al, Peder'in gözetiminde çalışsın",[4,7,2,3,2,5],"İki tarafı da memnun eden kusursuz bir orta yol!"],
    ["pr3","priest","Peder Anselm şatoda Pazar ayinlerinin ardından köylülere bedava sıcak çorba ve ekmek dağıtılmasını öneriyor.","Harika fikir Peder, kazanlar şato mutfağından kurulsun!",[4,8,3,2,2,9],"Hem kilise hem köylüler senin cömertliğini dualarla andı.","Sadece gerçekten muhtaç ailelerin listesini çıkarıp yolla",[5,4,2,5,3,4],"İsraf önlendi, yardım tam yerine ulaştı."],
    ["pr4","priest","Peder Anselm eski Latince el yazmalarını çoğaltmak için şatoda küçük bir yazı odası (skriptoryum) kurmak istiyor.","Kur Peder, ilim ve kitap bu şatoya yakışır",[5,9,4,6,-2,2],"Alice bile her gün yazı odasına gidip harfleri öğrenmeye başladı!","Şu an hazineyi kış erzakına ayıralım, baharda kurarız",[3,-6,2,3,4,6],"Köy ambarı doldu ama Peder biraz bozuldu."],
    ["pr5","priest","Peder Anselm şatodaki müzik ve kahkaha gecelerinin bazı sert keşişlerce fazla neşeli bulunduğunu söylüyor.","'Neşe günah değildir Peder, bu yuvada kahkaha susmaz'",[5,-7,4,4,9,4],"Karl kadehini havaya kaldırdı! Halk da senin yanında.","Dini bayram gecelerinde sade ve sessiz olmaya söz ver",[3,9,1,3,-4,2],"Peder memnuniyetle başını eğdi; Kilise ile aranız kusursuz."],

    // PİSKOPOS ELÇİSİ (4)
    ["bi1","bishop","Piskopos Elçisi mühürlü bir fermanla geldi: 'Başpiskoposluk yeni katedral inşaatı için her soylu şatodan ekstra bağış talep ediyor.'","Bağışı öde, Kilise'nin dostluğunu güvenceye al",[3,10,0,-2,-3,-6],"Elçi şatonu 'kutsal dost' ilan ederek ayrıldı.","Altın yerine taş ustalarımızı ve kereste desteği yolla",[6,6,0,5,2,4],"Hem hazine korundu hem elçi zekânı takdir etti!"],
    ["bi2","bishop","Piskopos Elçisi şatoda İngiltere'den gelen eski kitaplar olup olmadığını soruyor; gözleri keskin ve şüpheci.","Sadece şifa ve astronomi kitaplarını güvenle göster",[6,7,0,4,2,2],"Elçi düzenine hayran kaldı; hiçbir tehdit görmedi.","'Şatomun kütüphanesi özeldir, izin fermanınız var mı?' de",[9,-8,0,8,4,1],"Elçi otoriten karşısında geri adım attı ama soğuk ayrıldı."],
    ["bi3","bishop","Piskopos Elçisi iki gezgin vaizin vadide halkı vergi vermemeye kışkırttığını ama onları tutuklamak için senin iznini beklediğini söylüyor.","Kışkırtıcıları nazikçe vadi dışına çıkarın",[8,5,0,6,2,2],"Hem düzen korundu hem Kilise saygını takdir etti.","Önce vaizleri dinle, belki haklı bir şikâyetleri vardır",[3,2,2,2,2,9],"Halkın gerçek bir değirmen derdi ortaya çıktı; kriz çözüldü."],
    ["bi4","bishop","Piskopos Elçisi Alice'in çok zeki olduğunu duyup onu manastır okulunda yatılı eğitime davet ediyor.","'Kızım bu şatoda, annesinin ve babalarının yanında büyüyecek'",[6,-5,10,6,7,0],"Alice sımsıkı boynuna sarıldı; Karl ve Moritz seni alkışladı!","'Teşekkürler, haftada bir rahip hoca şatoya gelip ders versin'",[5,7,6,4,2,2],"Hem ailen dağılmadı hem Kilise onurlandırıldı."],

    // MUHTAR HANS (5)
    ["my1","mayor","Muhtar Hans kasketini elinde çevirerek geliyor: 'Hanımım, nehir taştı, üç değirmenin çarkı kırıldı. Bu ay un öğütemezsek köylüler zor durumda kalacak.'","Şato ambarından karşılıksız un dağıt, ustaları yolla",[6,4,2,3,-4,11],"Köylüler gözyaşlarıyla adını andı; şatonun sevgisi katlandı.","Yarı erzak ver, değirmenler bitince taksitle ödesinler",[6,0,0,4,6,4],"Adil ve dengeli bir anlaşma; hazine de köy de ayakta."],
    ["my2","mayor","Muhtar Hans gülerek geliyor: 'Leydim, bu yıl elma ve bal rekoltesi rekor kırdı! Köylüler şato avlusunda sizin adınıza hasat şenliği yapmak istiyor.'","Kapıları sonuna kadar aç, sofraları birlikte kuralım!",[5,2,4,3,7,10],"Bütün vadi gece yarısına kadar ateş başında eğlendi!","Hasadın yarısını kış stoğu yapın, küçük bir kutlama yapalım",[6,2,2,6,-2,5],"Moritz bu öngörüyü alkışladı; kış garantide."],
    ["my3","mayor","Muhtar Hans ormanda kurt sürülerinin arttığını ve koyun ağıllarına yaklaştığını bildiriyor.","Moritz ve Conrad'la güvenli sürek avı düzenle",[7,0,-2,7,4,8],"Kurtlar yüksek dağlara sürüldü; köylünün sürüsü güvende.","Ağılların etrafına taş çit ve çoban köpekleri desteği ver",[4,3,3,4,2,9],"Doğa zarar görmeden köyler korundu; Alice buna bayıldı!"],
    ["my4","mayor","Muhtar Hans iki köy gencinin mirastan kalan tek bir tarla için mahkemeye çıktığını ve senin hakemliğini istediklerini söylüyor.","Tarlayı bölme, ikisini ortak yapıp tohum desteği ver",[7,4,2,6,2,9],"İki kardeş barışıp birbirine sarıldı; adaletin dillere destan!","Büyük olana tarlayı, küçüğüne şato atölyesinde çıraklık ver",[8,2,0,5,5,6],"İkisi de yeni hayatından memnun ayrıldı."],
    ["my5","mayor","Muhtar Hans köy köprüsünün ahşap ayaklarının çürüdüğünü, bahar selinde yıkılabileceğini haber veriyor.","Hemen sağlam kesme taştan kalıcı köprü yaptır",[8,2,2,6,-5,11],"Yüzyıl dayanacak 'Doğa Köprüsü' bütün ticaretin kalbi oldu!","Ahşapları şimdilik onar, taş köprüyü gelecek yaza bırak",[3,0,0,2,5,3],"Kısa vadede bütçe korundu ama gelecek bahar yeniden bakılacak."],

    // TÜCCAR WİLHELM (4)
    ["me1","merchant","Tüccar Wilhelm güverteden parlak kumaşlar ve baharat çuvallarıyla geldi: 'Leydim, bu kervanı doğrudan sizin şatonuza satarsam komşu baronlar kıskançlıktan çatlar!'","Al Wilhelm, şatoda ve köy pazarında bereket aksın",[6,0,2,2,8,6],"Karl ve Wilhelm anlaşmayı el sıkışıp kutladı!","Sadece ilaç, tuz ve temel erzakları seçip al",[5,2,4,6,-2,8],"Gösteriş yerine gerçek ihtiyaçlar karşılandı; Moritz takdir etti."],
    ["me2","merchant","Tüccar Wilhelm uzak doğudan gelen cam saatler ve pusulalar getirmiş: 'Çok nadir eşyalar Leydi Doğa!'","Pusulaları al, hem Karl'ın gemilerine hem Alice'e ders olur",[6,-2,5,6,8,-3],"Karl deniz haritalarını hemen çıkardı; Alice pusulaya bayıldı!","Bu parayla köylülere yeni pulluk ve tohum alalım",[4,3,2,4,-4,10],"Halk seni göklere çıkardı, tarlalar bereketlendi."],
    ["me3","merchant","Tüccar Wilhelm güney limanında korsanlar yüzünden sigorta fiyatlarının fırladığını, ortak filo koruma fonu önerdiğini söylüyor.","Katıl, Karl'ın gemileriyle ortak koruma kuralım",[8,0,0,5,8,-3],"Kuzey Denizi'nin en güçlü ticaret ittifakı doğdu!","Kendi gemilerimizi kendimiz koruruz, dışa bağlanmayalım",[6,0,0,7,4,3],"Bağımsız kaldınız; Moritz kendi gözcülerine güvendi."],
    ["me4","merchant","Tüccar Wilhelm fırtınada gemisi batan rakip bir tüccarın mürettebatını kurtarıp limana getirmiş; onlara iş ve barınak arıyor.","Limanda barınak ve iş ver, denizciler birbirini bırakmaz",[5,6,2,4,6,8],"Kurtarılan denizciler şatonun en sadık dostları oldu!","Yol harçlığı verip memleketlerine uğurla",[4,2,0,5,2,3],"Adil ve düzenli bir çözüm; kimse yük altında kalmadı."],

    // YÜZBAŞI CONRAD (4)
    ["ca1","captain","Yüzbaşı Conrad zırhıyla diz çöküyor: 'Leydim, şatonun güney burcundaki nöbetçiler kışın soğuktan üşüyor. Yeni yün pelerin ve sıcak ocak kurduralım mı?'","Hemen yaptır Conrad, nöbetçilerimiz üşümesin",[7,2,2,7,2,5],"Muhafızların morali zirveye çıktı; şato hiç olmadığı kadar güvenli!","Sadece nöbet sürelerini kısaltıp vardiya artır",[5,0,0,6,3,1],"Bütçe harcamadan akıllı bir nöbet düzeni kuruldu."],
    ["ca2","captain","Yüzbaşı Conrad ormanda şato arazisinde izinsiz geyik avlayan aç bir köylüyü yakalamış: 'Kanun gereği ağır ceza mı verelim, affedelim mi?'","Belli ki ailesi aç; affet ve şato mutfağında iş ver",[5,7,4,4,2,11],"Köylü diz çöküp ağladı; merhametin bütün vadide konuşuldu!","Hafif bir kamu hizmeti ver: 1 hafta köy yolunu onarsın",[8,2,0,7,2,4],"Hem kanun korundu hem kimse ezilmedi."],
    ["ca3","captain","Yüzbaşı Conrad şato gençleri için haftalık okçuluk ve savunma talimi açmak istiyor: 'Barış zamanı hazır olan savaş görmez Leydim.'","Aç Conrad, vadi kendini koruyabilmeli",[9,-1,-1,8,4,3],"Birkaç ayda bölgenin en disiplinli milis gücü kuruldu!","Sadece profesyonel muhafızlar talim yapsın, gençler tarlada kalsın",[4,2,2,3,2,7],"Hasat aksamadı, köylüler huzur içinde kaldı."],
    ["ca4","captain","Yüzbaşı Conrad gece devriyesinde şato duvarına yaklaşan gizemli bir dilenci yakalamış ama üzerinde silah yok, sadece eski bir harita var.","Moritz'le sakince konuştur, belki önemli bir haber taşıyordur",[5,3,0,8,2,4],"Meğer komşu baronun gizli geçit planını getiren bir kaçakmış!","Sıcak yemek verip sınır dışına güvenle çıkar",[4,5,2,2,2,5],"Merhametli ama tedbirli bir karar."],

    // GÖZCÜ OTTO (4)
    ["ra1","raven","Gözcü Otto elinde yorgun bir kuzgunla geliyor: 'Leydim, güneydeki iki dük arasında sınır savaşı çıkmış! Bize iki taraftan da ittifak mektubu geldi.'","Tarafsız kal ve yaralılar için şifa çadırı teklif et",[7,7,2,7,2,7],"İki dük de asaletin karşısında şatona dokunulmazlık tanıdı!","Karl'ın ticaret ortağı olan güney düküne lojistik destek ver",[7,-3,0,2,9,-2],"Ticaret yolları açıldı ama kuzey dükü biraz gerildi."],
    ["ra2","raven","Gözcü Otto kulede yeni bir kuzgun güvercinliği kurmak istiyor: 'Böylece bütün prenslikten haberler yarı sürede elimize ulaşır.'","Kur Otto, bilgi en büyük hazinedir",[8,-1,0,9,2,-3],"Moritz'in istihbarat ağı artık kıtanın en hızlısı!","Mevcut kule yeter, kuleyi tamir etmekle yetinelim",[4,1,0,3,3,4],"Sade ve dengeli bir bakım yapıldı."],
    ["ra3","raven","Gözcü Otto kuzey yolunda kaybolmuş bir yolcu kafilesinin fırtınada mahsur kaldığını kule dürbünüyle fark etmiş.","Hemen Conrad ve atlılarla kurtarma ekibi çıkar!",[7,6,2,6,4,9],"Sekiz yolcu sağ salim kurtarıldı; şatonun ünü dağları aştı!","Fener kulesini yakıp yol bulmaları için işaret ver",[4,2,0,4,2,4],"Kafilenin yarısı ışığı takip edip köye ulaştı."],
    ["ra4","raven","Gözcü Otto kuleye tırmanan gizli bir şifreli haberci kuş yakalamış; ayak halkası Baron Heinrich'in mührünü taşıyor.","Mektubu açıp okuyun, sonra değiştirip yoluna devam ettirin",[8,-2,0,10,4,2],"Baron'un bir sonraki hamlesini haftalar önceden öğrendiniz!","Mektubu açmadan yak, casus oyununa girme",[4,4,0,2,2,2],"Ellerin temiz kaldı ama Baron'un planı belirsiz."],

    // OZAN LUKAS (4)
    ["bd1","bard","Ozan Lukas lavtasını dizine koyup soruyor: 'Leydim, kış geceleri köy hanı çok sessiz. Şatonuzun desteğiyle her Cuma hikâye ve müzik gecesi yapalım mı?'","Destekle Lukas, kışın ruhu müzikle ısınır!",[4,0,4,3,8,10],"Bütün vadi neşelendi; Karl bile ara sıra uğrayıp türkü dinliyor!","Sadece ayın ilk haftası yapalım, huzur ve düzen bozulmasın",[5,4,2,5,2,4],"Hem Kilise memnun oldu hem köylüler eğlendi."],
    ["bd2","bard","Ozan Lukas komşu prenslikte senin hakkında 'Zamanı bilen gizemli Kraliçe' diye masallar anlatıldığını söylüyor.","Bu masalları 'Bilge ve Merhametli Leydi' türküsüne çevir",[7,6,2,6,2,6],"Dedikodular tehlikeli olmaktan çıkıp saygın bir efsaneye dönüştü!","Bırak konuşsunlar, gizemli olmak rakipleri korkutur",[8,-6,0,5,7,3],"Komşu baronlar senden çekinmeye başladı ama rahipler kaş çattı."],
    ["bd3","bard","Ozan Lukas Alice ve ikizler için özel bir ninni bestelemiş; ilk kez büyük salonda çalmak istiyor.","Hemen şömine başında bütün aile dinleyelim!",[1,2,10,7,7,2],"Alice şarkıyı ezberledi, ikizler gülerek alkış tuttu!","Bunu 4 Aralık kutlamasına sakla, harika sürpriz olsun!",[3,2,7,5,8,2],"Karl sürpriz fikrine bayıldı!"],
    ["bd4","bard","Ozan Lukas yolda tanıştığı yetenekli ama yoksul bir ressamı şatoya getirmiş; ailenin dev tablosunu çizmek istiyor.","Yaptır, yüzyıllar sonraya bizden bir iz kalsın!",[6,0,8,7,8,-4],"Şatonun büyük salonuna asılan tablo nefes kesici oldu!","Ressama köy şapelinin duvarlarını boyama işi ver",[4,9,0,2,2,7],"Hem ressam kazandı hem Peder Anselm sevinçten uçtu!"],

    // BARON HEİNRİCH (3)
    ["br1","baron","Baron Heinrich kibirli bir mektupla şatona geldi: 'Sınır ormanındaki kerestenin yarısı benim hakkımdır! Ya paylaşırsınız ya ticaret yolunuzu keserim!'","Sert dur: 'Tek bir ağaç bile vermiyoruz Baron!'",[10,-1,0,8,7,-4],"Baron kararlı bakışların karşısında homurdanarak çekildi!","Ortak kereste ve yol geçiş anlaşması öner",[7,2,0,5,6,5],"Soğukkanlı diplomasinle kriz kârlı bir barışa dönüştü."],
    ["br2","baron","Baron Heinrich bu kez yumuşamış gibi görünüp Karl'a eski aile arazileri için satranç ve şarap eşliğinde görüşme teklif ediyor.","Kabul et ama görüşme senin şatonda ve Moritz'in gözünde olsun",[8,0,0,9,6,2],"Baron hiçbir oyun çeviremedi; adil bir sınır çizildi!","Nazikçe reddet, resmi elçiler aracılığıyla yazışın",[6,2,0,6,-2,2],"Risk sıfır ama Baron biraz gurur yaptı."],
    ["br3","baron","Baron Heinrich'in topraklarında kuraklık çıkınca bu kez yardım istemeye mecbur kalıp şatona geldi.","Kini bırak, komşuya adil fiyattan tahıl sat",[8,6,2,5,6,7],"Eski rakibin artık sana borçlu bir müttefike dönüştü!","Karşılığında kuzey geçidindeki vergiyi kalıcı kaldırtsın",[10,-2,0,8,7,4],"Hem tahıl verdin hem vadine ömürlük ticaret özgürlüğü kazandın!"],

    // DEMİRCİ USTA GEORG (3)
    ["sm1","smith","Demirci Usta Georg alnındaki teri silerek geliyor: 'Leydim, yeni su çarkı körüğü icat ettim! Destek verirseniz hem zırh hem tarım aleti üretimimiz iki katına çıkar.'","Hemen destekle Georg, zanaat şatonun gücüdür!",[7,0,0,6,5,9],"Köyün sabanları ve şatonun kılıçları bütün diyarda aranan marka oldu!","Önce sadece köy tarım aletleri için küçük bir deneme yap",[4,1,0,4,2,7],"Risksiz ve akıllı bir başlangıç; köylüler çok memnun."],
    ["sm2","smith","Demirci Usta Georg şato avlusuna kışın buzlanmayan demir korkuluklu merdivenler döşemek istiyor — özellikle çocuklar için.","Hemen yap Georg, Alice ve ikizlerin güvenliği her şeyden önemli!",[3,0,10,6,6,3],"Kışın tek bir kayma kazası bile yaşanmadı; Dadı Marta dua etti!","Sadece çocuk odasının merdivenine yap, demiri surlara ayır",[7,0,5,7,2,1],"Hem çocuklar korundu hem sur kapıları güçlendi."],
    ["sm3","smith","Demirci Usta Georg köydeki üç yetim genci atölyesine çırak olarak alıp meslek öğretmek için şatodan küçük bir burs istiyor.","Bursunu şato üstlensin, üç gencin geleceği aydınlansın!",[5,7,6,5,3,10],"Köy halkı merhametine hayran kaldı; gençler harika ustalar oldu!","Onlara şato ahırında ve atölyede yarı zamanlı görev ver",[6,3,3,5,4,6],"Gençler hem çalışıp hem meslek öğrenerek kendi ayakları üstünde durdu."]
  ];

  /* 8. DURUM YÖNETİMİ & KALICI KAYIT */
  const STORE_META='r70_meta_v2',STORE_RUN='r70_run_v2';
  let meta=null,run=null,curCard=null,drawerOpen=false,drawerTab='mem',ravenReveal=false,mariaShield=false;

  function loadMeta(){
    try{const m=JSON.parse(localStorage.getItem(STORE_META));if(m&&Array.isArray(m.mems))return m;}catch(e){}
    return {lives:1,bestTurns:0,mems:[],chronicle:[],seen:[],sagasDone:[]};
  }
  function saveMeta(){try{localStorage.setItem(STORE_META,JSON.stringify(meta));}catch(e){}}
  function loadRun(){try{const r=JSON.parse(localStorage.getItem(STORE_RUN));if(r&&r.vals)return r;}catch(e){}return null;}
  function saveRun(){try{localStorage.setItem(STORE_RUN,JSON.stringify(run));}catch(e){}}

  function hasMem(id){return meta.mems.includes(id);}
  function startNewRun(incLife){
    if(incLife)meta.lives++;
    const v={q:50,r:50,m:50,mo:50,ka:50,p:50};
    if(hasMem('m_taht'))v.q+=6;
    if(hasMem('m_laik'))v.r+=6;
    if(hasMem('m_anne'))v.m+=8;
    if(hasMem('m_moritz'))v.mo+=8;
    if(hasMem('m_karl'))v.ka+=8;
    if(hasMem('m_bereket'))v.p+=8;
    const sagaStarts=["s_eng1","s_bro1","s_com1","s_trd1","s_fam1","s_zmn1","s_trn1","s_plg1"].sort(()=>Math.random()-.5);
    run={
      turn:1,year:1467,month:0,vals:v,alive:true,deadKey:null,
      lastLog:"Ocak 1467. 4 Aralık'ın büyülü huzuru şatonun taş duvarlarına sinmiş. Taht salonunun kapıları açılıyor — yeni yılın ilk ziyaretçisi huzurunda, Kraliçem.",
      traits:[],queue:[],pendingSaga:sagaStarts,lastChar:"",
      cdRaven:0,cdKarl:0,cdMaria:0,dvUsed:[]
    };
    ravenReveal=false;mariaShield=false;curCard=null;
    saveMeta();saveRun();
    pickNextCard();
    render();
  }

  /* 9. KART SEÇİCİ (1.244 TEKRARSIZ KART + DESTAN ZİNCİRİ + DEJA VU) */
  function buildParamCard(b,tw){
    const cid=b[0]+'_'+tw[0];
    const lD=b[4].map((x,i)=>x+tw[4][i]);
    const rD=b[7].map((x,i)=>x+tw[5][i]);
    return {
      id:cid,ch:b[1],type:'court',tag:"Taht Salonu",
      tx:b[2]+" "+tw[1],
      l:[b[3]+tw[2],lD,b[5]],
      ri:[b[6]+tw[3],rD,b[8]]
    };
  }

  function pickNextCard(){
    if(!run.alive)return;
    // 1. Öncelik: Gecikmeli Destan devamı (queue)
    for(let i=0;i<run.queue.length;i++){
      if(run.queue[i].at<=run.turn){
        const sid=run.queue.splice(i,1)[0].id;
        const sg=SAGAS[sid];
        if(sg){
          curCard={id:sid,ch:sg.ch,type:'saga',tag:sg.tag,tx:sg.tx,l:sg.l,ri:sg.ri};
          run.lastChar=sg.ch;saveRun();return;
        }
      }
    }
    // 2. Öncelik: Geçmiş Hayat (Deja Vu) kartı (eğer anı varsa, her ~6 turda şans)
    if(meta.mems.length>0&&run.turn>=3&&run.turn%5===3){
      const availDv=DEJAVU.filter(d=>hasMem(d.req)&&!run.dvUsed.includes(d.id));
      if(availDv.length){
        const d=availDv[Math.floor(Math.random()*availDv.length)];
        run.dvUsed.push(d.id);
        curCard={id:d.id,ch:d.ch,type:'dv',tag:"⏳ Geçmiş Hayat Hatırası",tx:d.tx,l:d.l,ri:d.ri};
        run.lastChar=d.ch;saveRun();return;
      }
    }
    // 3. Öncelik: Yeni Büyük Destan başlat (her ~7 turda bir)
    if(run.pendingSaga.length>0&&(run.turn===2||(run.turn>4&&run.turn%7===0))){
      const sid=run.pendingSaga.shift(),sg=SAGAS[sid];
      if(sg){
        curCard={id:sid,ch:sg.ch,type:'saga',tag:sg.tag,tx:sg.tx,l:sg.l,ri:sg.ri};
        run.lastChar=sg.ch;saveRun();return;
      }
    }
    // 4. Öncelik: 1.200'lük Tekrarsız Taht Salonu Havuzu (farklı karakter & görülmemiş kombinasyon)
    const seenSet=new Set(meta.seen);
    let chosen=null;
    // Önce son karakterden farklı ve hiç görülmemiş kombinasyon ara
    for(let tries=0;tries<140;tries++){
      const b=BASE[Math.floor(Math.random()*BASE.length)];
      if(b[1]===run.lastChar&&tries<100)continue;
      const tw=TWISTS[Math.floor(Math.random()*TWISTS.length)];
      const cid=b[0]+'_'+tw[0];
      if(!seenSet.has(cid)){chosen=buildParamCard(b,tw);break;}
    }
    // Eğer tüm 1200 kart görüldüyse havuzu tazele
    if(!chosen){
      meta.seen=[];saveMeta();
      const b=BASE[Math.floor(Math.random()*BASE.length)];
      const tw=TWISTS[Math.floor(Math.random()*TWISTS.length)];
      chosen=buildParamCard(b,tw);
    }
    curCard=chosen;run.lastChar=chosen.ch;saveRun();
  }

  /* 10. KARAR UYGULAMA, HAFIZA KORUMALARI VE ÖLÜM KONTROLÜ */
  function applyDelta(rawArr){
    const keys=['q','r','m','mo','ka','p'];
    let dead=null;
    keys.forEach((k,i)=>{
      let d=rawArr[i]||0;
      if(k==='q'&&hasMem('m_denge'))d=Math.round(d*0.8);
      if(k==='r'&&hasMem('m_laik'))d=Math.round(d*0.85);
      if(k==='m'&&hasMem('m_yuva')&&d>0&&run.vals[k]>75)d=Math.max(1,Math.round(d*0.5));
      if(k==='p'&&hasMem('m_sur')&&d>0&&run.vals[k]>78)d=Math.max(1,Math.round(d*0.5));
      let nv=run.vals[k]+d;
      if(k==='mo'&&hasMem('m_siginak')&&nv>=100)nv=94;
      if(k==='ka'&&hasMem('m_kedi')&&nv>=100)nv=94;
      if((nv<=0||nv>=100)&&mariaShield){
        nv=nv<=0?14:86;mariaShield=false;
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

  function decide(side){
    if(!run||!run.alive||!curCard)return;
    const ch=side==='l'?curCard.l:curCard.ri;
    if(!meta.seen.includes(curCard.id)){meta.seen.push(curCard.id);}
    run.lastLog=ch[2];
    if(ch[3])run.queue.push({id:ch[3],at:run.turn+Math.floor(Math.random()*2)+2});
    if(ch[4]&&!run.traits.includes(ch[4])){run.traits.push(ch[4]);praise(`✨ Yeni Kazanım: ${ch[4]}`);}
    if(curCard.type==='saga'&&!ch[3]&&!meta.sagasDone.includes(curCard.tag)){meta.sagasDone.push(curCard.tag);}

    const dead=applyDelta(ch[1]);
    ravenReveal=false;
    if(run.cdRaven>0)run.cdRaven--;if(run.cdKarl>0)run.cdKarl--;if(run.cdMaria>0)run.cdMaria--;

    if(dead){
      run.alive=false;run.deadKey=dead;
      const end=ENDINGS[dead];
      const unlocked=!hasMem(end.mem);
      if(unlocked)meta.mems.push(end.mem);
      if(run.turn>meta.bestTurns)meta.bestTurns=run.turn;
      meta.chronicle.unshift({life:meta.lives,yr:`${MONTHS[run.month]} ${run.year}`,turns:run.turn,end:end.t,mem:end.mt});
      if(meta.chronicle.length>25)meta.chronicle.pop();
      saveMeta();saveRun();
      render(unlocked);
      return;
    }

    run.turn++;
    run.month+=2;if(run.month>=12){run.month-=12;run.year++;praise(`🎂 Yeni Yıl: ${run.year}! Çocukların bir yaş daha büyüdü!`);}
    if(run.turn>meta.bestTurns)meta.bestTurns=run.turn;
    if(run.turn%15===0)praise(`👑 ${run.turn}. Karar! Şatonun efsane kraliçesi!`);
    saveMeta();saveRun();
    pickNextCard();
    render();
  }

  /* 11. 3 STRATEJİK ŞATO YETENEĞİ */
  function useSkill(sk){
    if(!run||!run.alive)return;
    if(sk==='raven'){
      if(run.cdRaven>0)return;
      ravenReveal=true;run.cdRaven=6;praise("🦅 Moritz'in kuzgunları kesin etkileri ortaya çıkardı!");
    } else if(sk==='karl'){
      if(run.cdKarl>0)return;
      const keys=['q','r','m','mo','ka','p'];
      let minK=keys[0],maxK=keys[0];
      keys.forEach(k=>{if(run.vals[k]<run.vals[minK])minK=k;if(run.vals[k]>run.vals[maxK])maxK=k;});
      run.vals[minK]=Math.min(92,run.vals[minK]+10);
      run.vals[maxK]=Math.max(12,run.vals[maxK]-6);
      run.cdKarl=7;run.lastLog="🍷 Karl şömine başında sıcak bir mola düzenledi; şatonun en zayıf dengesi toparlandı!";
      praise("🍷 Karl'ın şömine molası dengeyi kurtardı!");
    } else if(sk==='maria'){
      if(run.cdMaria>0)return;
      mariaShield=true;run.cdMaria=8;praise("🌿 Maria'nın Şifa Kalkanı aktif! Bu turda düşüşten korunuyorsun.");
    }
    saveRun();render();
  }

  /* 12. ÖNİZLEME NOKTALARI VE SÜRÜKLEME FİZİĞİ */
  function showPreview(side){
    if(!curCard||!run||!run.alive)return;
    const arr=side==='l'?curCard.l[1]:(side==='r'?curCard.ri[1]:null);
    const keys=['q','r','m','mo','ka','p'];
    keys.forEach((k,i)=>{
      const el=document.getElementById('r70-dot-'+k);if(!el)return;
      if(!arr||!arr[i]){el.textContent='';return;}
      const d=arr[i];
      const knowsDir=ravenReveal||(k==='r'&&hasMem('m_kilise'))||(k==='mo'&&hasMem('m_moritz'))||(k==='ka'&&hasMem('m_karl'));
      if(knowsDir){el.textContent=d>0?(d>=8?'▲▲':'▲'):(d<=-8?'▼▼':'▼');el.style.color=d>0?'#3ddc97':'#ff5c77';}
      else{el.textContent=Math.abs(d)>=8?'●':'•';el.style.color='#f6c453';}
    });
  }

  function bindDrag(){
    const card=document.getElementById('r70-card'),stL=document.getElementById('r70-st-l'),stR=document.getElementById('r70-st-r');
    if(!card)return;
    let sx=0,dx=0,dragging=false;
    card.onpointerdown=e=>{
      if(e.target.closest('button'))return;
      dragging=true;sx=e.clientX;dx=0;card.classList.add('drag');
      try{card.setPointerCapture(e.pointerId);}catch(err){}
    };
    card.onpointermove=e=>{
      if(!dragging)return;
      dx=e.clientX-sx;
      const rot=Math.max(-16,Math.min(16,dx*0.06));
      card.style.transform=`translateX(${dx}px) rotate(${rot}deg)`;
      const op=Math.min(1,Math.abs(dx)/75);
      if(dx<-14){stL.style.opacity=op;stR.style.opacity=0;showPreview('l');}
      else if(dx>14){stR.style.opacity=op;stL.style.opacity=0;showPreview('r');}
      else{stL.style.opacity=0;stR.style.opacity=0;showPreview(null);}
    };
    function finish(){
      if(!dragging)return;
      dragging=false;card.classList.remove('drag');
      if(dx<-75){card.style.transform='translateX(-280px) rotate(-18deg)';setTimeout(()=>decide('l'),110);}
      else if(dx>75){card.style.transform='translateX(280px) rotate(18deg)';setTimeout(()=>decide('r'),110);}
      else{card.style.transform='';stL.style.opacity=0;stR.style.opacity=0;showPreview(null);}
    }
    card.onpointerup=finish;card.onpointercancel=finish;
  }

  /* 13. ARAYÜZ ÇİZİMİ */
  function renderDrawer(){
    if(!drawerOpen)return '';
    const tabs=`<div class="cat-bar" style="margin-bottom:8px"><button class="pill-btn ${drawerTab==='mem'?'active':''}" onclick="R70.setTab('mem')">🧠 Anılar (${meta.mems.length}/12)</button><button class="pill-btn ${drawerTab==='chr'?'active':''}" onclick="R70.setTab('chr')">📜 Eski Hayatlar (${meta.chronicle.length})</button><button class="pill-btn ${drawerTab==='stat'?'active':''}" onclick="R70.setTab('stat')">🏰 İlerleme</button></div>`;
    let body='';
    if(drawerTab==='mem'){
      const allEnds=Object.values(ENDINGS);
      body=meta.mems.length?`<div class="r70-list">${allEnds.filter(e=>hasMem(e.mem)).map(e=>`<div class="r70-row"><strong style="color:var(--gold)">${e.mt}</strong><br>${e.md}</div>`).join('')}</div>`:`<p style="color:var(--muted)">Henüz geçmiş yaşam hatırası yok. İlk yaşamın sona erdiğinde Doğa o dersle yeni döngüye uyanacak.</p>`;
    } else if(drawerTab==='chr'){
      body=meta.chronicle.length?`<div class="r70-list">${meta.chronicle.map(c=>`<div class="r70-row"><strong>${c.life}. Yaşam (${c.yr} • ${c.turns} Karar):</strong> ${c.end}<br><span style="color:var(--purple)">Kazanılan Anı: ${c.mem}</span></div>`).join('')}</div>`:`<p style="color:var(--muted)">İlk yaşamın devam ediyor; tarih yazılıyor.</p>`;
    } else {
      body=`<div class="r70-row"><strong>Keşfedilen Benzersiz Kart:</strong> ${meta.seen.length} / 1.244<br><strong>En Uzun Hükümranlık:</strong> ${meta.bestTurns} Karar<br><strong>Tamamlanan Destanlar:</strong> ${meta.sagasDone.length} / 8<br><strong>Şato Kazanımları:</strong> ${run.traits.length?run.traits.join(' • '):'Henüz yok'}</div>`;
    }
    return `<div class="r70-panel">${tabs}${body}</div>`;
  }

  function render(justUnlocked){
    const root=document.getElementById('r70-root');if(!root||!run)return;
    const yrsPassed=run.year-1467;
    const aliceAge=6+yrsPassed,twinAge=yrsPassed;
    const season=SEASONS[Math.floor(run.month/3)];

    const metersH=`<div class="r70-meters">${METERS.map(m=>{
      const v=run.vals[m.k],bad=v<=18||v>=82;
      return `<div class="r70-m ${bad?'danger':''}"><div class="r70-dot" id="r70-dot-${m.k}"></div><div class="r70-ic">${m.ic}</div><div class="r70-track"><div class="r70-fill" style="width:${v}%;background:${bad?'#ff5c77':m.col}"></div></div><div class="r70-lbl">${m.n}</div><div class="r70-val">${v}</div></div>`;
    }).join('')}</div>`;

    const topH=`<div class="r70-top"><span class="r70-date">${season} • ${MONTHS[run.month]} ${run.year} • ${meta.lives}. Yaşam</span><span class="r70-fam">🌸 Alice (${aliceAge}) • 🍼 İkizler (${twinAge}) • Kart ${run.turn}</span></div>`;

    if(!run.alive){
      const end=ENDINGS[run.deadKey]||ENDINGS.q_low;
      const rew=run.turn>=15?reward('R70.newCycle(true)'):'';
      root.innerHTML=`${topH}${metersH}<div class="r70-death"><h3>${end.t}</h3><p style="margin-bottom:10px">${end.p}</p><p style="font-size:.84rem;color:var(--muted)">Bu yaşamda <strong>${run.turn} karar</strong> boyunca (${run.year} yılına kadar) hüküm sürdün.</p><div class="r70-newmem"><strong style="color:var(--gold)">🧠 ${justUnlocked?'YENİ GEÇMİŞ YAŞAM HATIRASI KAZANILDI!':'HATIRA PEKİŞTİ:'} ${end.mt}</strong><br>${end.md}<br><em style="color:var(--rose)">"7/0 — Doğa gözlerini yeniden Ocak 1467 sabahına açıyor; ama bu kez kalbinde önceki yaşamın bilgisiyle..."</em></div><button class="primary-btn" style="max-width:290px" onclick="R70.newCycle(true)">⏳ Yeni Yaşamda Uyan (Farklı Kartlarla)</button></div>${rew}${renderDrawer()}`;
      return;
    }

    const ch=CHARS[curCard.ch]||CHARS.moritz;
    const cls=curCard.type==='dv'?'dv':(curCard.type==='saga'?'saga':'');
    const skillsH=`<div class="r70-skills">
      <button class="r70-sk ${run.cdRaven===0?'ready':''}" ${run.cdRaven>0?'disabled':''} onclick="R70.skill('raven')">🦅 Kuzgun Görüşü<br>${run.cdRaven===0?'Hazır (▲/▼ Gör)':`${run.cdRaven} tur`}</button>
      <button class="r70-sk ${run.cdKarl===0?'ready':''}" ${run.cdKarl>0?'disabled':''} onclick="R70.skill('karl')">🍷 Karl'ın Molası<br>${run.cdKarl===0?'Hazır (Dengele)':`${run.cdKarl} tur`}</button>
      <button class="r70-sk ${run.cdMaria===0?'ready':''}" ${run.cdMaria>0?'disabled':''} onclick="R70.skill('maria')">🌿 Maria Kalkanı<br>${mariaShield?'🛡️ Aktif!':(run.cdMaria===0?'Hazır (Koruma)':`${run.cdMaria} tur`)}</button>
    </div>`;

    const traitsH=(run.traits.length||meta.mems.length)?`<div class="r70-traits">${meta.mems.slice(0,4).map(id=>{const e=Object.values(ENDINGS).find(x=>x.mem===id);return e?`<span class="r70-tr mem">${e.mt}</span>`:'';}).join('')}${run.traits.slice(-3).map(t=>`<span class="r70-tr">${t}</span>`).join('')}</div>`:'';

    root.innerHTML=`${topH}${metersH}${skillsH}${traitsH}<div class="r70-log">${run.lastLog}</div>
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
      </div>
      <div class="r70-btns">
        <button class="r70-btn" onmouseenter="R70.prev('l')" onmouseleave="R70.prev(null)" onclick="R70.choose('l')"><small>⬅️ SOLA KAYDIR</small>${curCard.l[0]}</button>
        <button class="r70-btn" onmouseenter="R70.prev('r')" onmouseleave="R70.prev(null)" onclick="R70.choose('r')"><small>SAĞA KAYDIR ➡️</small>${curCard.ri[0]}</button>
      </div>
      ${renderDrawer()}`;
    bindDrag();
    if(ravenReveal)showPreview('l');
  }

  /* 14. KLAVYE OK TUŞLARI & PUBLIC API */
  document.addEventListener('keydown',e=>{
    const v=document.getElementById('view-reigns70');
    if(!v||v.classList.contains('hidden')||!run||!run.alive)return;
    if(e.key==='ArrowLeft'){e.preventDefault();decide('l');}
    if(e.key==='ArrowRight'){e.preventDefault();decide('r');}
  });

  window.R70={
    open:function(){
      if(!meta)meta=loadMeta();
      if(!run)run=loadRun();
      if(!run)startNewRun(false);
      else{if(!curCard&&run.alive)pickNextCard();render();}
    },
    choose:decide,
    prev:showPreview,
    skill:useSkill,
    toggleDrawer:function(){drawerOpen=!drawerOpen;render();},
    setTab:function(t){drawerTab=t;render();},
    newCycle:function(inc){startNewRun(inc!==false);}
  };
})();
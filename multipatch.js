/* ============================================================================
   FATİH & DOĞA • NİHAİ MASTER MULTIPATCH & 10 OYUNLU ARENA (multipatch.js — v8.0 FİNAL)
   index.html'de EN SONA (<script src="multi.js"></script> altına) eklenir.

   10 ONLINE MULTIPLAYER OYUNU + SIFIR BUG / SIFIR DONMA + AYNI KODLA YENİDEN BAĞLANMA:
   1. 💣 İki Kişilik Bomba İmha Pro (25 Seviye • 10 Farklı Modül • İleri Dinamikler • +25sn Soğutma)
   2. 🕵️‍♂️ Gizli Ajan & Sabotajcı (40 Mekân • 160 Meslek • 4 dk Sayaç • Eleme & Tahmin Modu)
   3. 🎭 Pinokyo, Bahis & Çift Senaryosu (18 Gerçek Hayat Senaryosu + 14 İkilem + Rozet)
   4. 🚫 İki Kelime Yasak Düellosu (40 Konu • Gizli Tuzak Kelimeler • 90sn Sayaç • Ceza)
   5. ✍️ Birlikte Hikâye Yaz (Tek Kelime İpucuyla • 14 Tema • 8/12/16 Tur • Kopyalama)
   6. 🤥 Blöf Bilgi Yarışması (120 Zor/Tuhaf Soru • 3 Şık • 6 Soruluk Rastgele Turlar)
   7. 🏹 Mancınık — Kelime Paslaşma (16 Kategori • Çift Satranç Saati • İtiraz Sistemi)
   8. 🟩 Multiplayer Türkçe Wordle (Aynı 5 Harfli Kelime • Canlı Rakip İlerleme Çubuğu)
   9. 🔮 Telepati — Aynı Kelimeyi Söyle (16 Konu • Gizli Kilit & Anlık Eşleşme)
   10. 🎯 Kim Daha Yakın? (18 Sayısal Tahmin Düellosu • Tam İsabet Bonusu)
   + Karşı taraf odadan çıkıp aynı 4 haneli kodla geri girebilir; ikisi de çıkarsa kod sıfırlanır!
   + Anti-Lag/Anti-Donma Motoru, WebRTC Kararlılık/Yeniden Bağlanma, Dedektiflik, 3D Mimarlık, HayDay, Reigns & Tüm Site Bug Fixleri!
   ============================================================================ */
(function(){
  if(window.__DF_MULTIPATCH_V51__)return;
  window.__DF_MULTIPATCH_V51__=true;

  const praise=m=>{try{if(typeof window.showPraise==='function')window.showPraise(m);}catch(e){}};
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const trUp=s=>String(s||'').replace(/i/g,'İ').replace(/ı/g,'I').replace(/ğ/g,'Ğ').replace(/ü/g,'Ü').replace(/ş/g,'Ş').replace(/ö/g,'Ö').replace(/ç/g,'Ç').toUpperCase();

  window.addEventListener('unhandledrejection',e=>{
    console.warn('[MultiPatch v5] Promise uyarısı:',e&&e.reason);
  });

  const mpCss=`
    .mp-ping{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:99px;font-size:.7rem;font-weight:800;background:rgba(34,197,94,.16);color:#4ade80;border:1px solid rgba(34,197,94,.35)}
    .mp-ping.warn{background:rgba(245,158,11,.18);color:#fbbf24;border-color:rgba(245,158,11,.4)}
    .mp-ping.dead{background:rgba(239,68,68,.2);color:#f87171;border-color:rgba(239,68,68,.45)}
    .mp-clash-filter{width:100%;background:#0a101b;color:#f1f5f9;border:1.5px solid #334155;border-radius:10px;padding:7px 10px;font-size:.78rem;margin:6px 0}
    .mp-3d-recover{position:absolute;inset:0;background:rgba(15,23,42,.88);color:#f8fafc;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;z-index:20;text-align:center;padding:18px;border-radius:13px}
    .mp-wait-pill{background:rgba(56,189,248,.16);border:1px solid #38bdf8;color:#bae6fd;border-radius:9px;padding:7px 11px;font-size:.77rem;font-weight:700;margin-bottom:8px}
    .bm-sym-btn:disabled{opacity:.78;cursor:default}
    .bm-panic{animation:mpPanic 0.7s infinite alternate;border-color:#ef4444!important}
    @keyframes mpPanic{from{box-shadow:0 0 6px rgba(239,68,68,.35)}to{box-shadow:0 0 22px rgba(239,68,68,.9)}}
    .mp-react-bar{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px}
    .mp-react-btn{background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:99px;padding:3px 9px;font-size:.72rem;font-weight:700;cursor:pointer}
    .mp-react-btn:hover{border-color:#fbbf24;background:#263449}
    .tb-word-chip{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:10px;background:#1e293b;border:1.5px solid #475569;color:#f8fafc;font-size:.79rem;font-weight:800;cursor:pointer}
    .tb-word-chip.sel{background:#dc2626;border-color:#fca5a5;color:#fff}
    .tb-ban-box{background:rgba(239,68,68,.18);border:2px solid #ef4444;border-radius:14px;padding:12px;text-align:center;margin:8px 0}
    .tb-timer{font-family:'Courier New',monospace;font-size:1.75rem;font-weight:900;color:#38bdf8}
    .st-clue-box{background:linear-gradient(135deg,rgba(245,158,11,.18),rgba(236,72,153,.18));border:2px dashed #fbbf24;border-radius:14px;padding:13px;text-align:center;margin:10px 0}
    .st-clue-word{display:inline-block;font-size:1.55rem;font-weight:900;color:#fde047;letter-spacing:1px;margin-top:4px;padding:4px 14px;border-radius:10px;background:#0f172a;border:1.5px solid #f59e0b}
    .st-line{background:#1e293b;border-left:4px solid #38bdf8;border-radius:10px;padding:9px 11px;margin-bottom:7px;font-size:.84rem;line-height:1.55}
    .st-line.p2{border-left-color:#f472b6}
    .fb-opt{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;background:#1e293b;color:#f8fafc;border:1.5px solid #475569;border-radius:12px;padding:11px 13px;margin-top:7px;font-size:.86rem;font-weight:800;cursor:pointer;touch-action:manipulation}
    .fb-opt:hover:not(:disabled){border-color:#fbbf24;background:#263449}
    .fb-opt:disabled{opacity:.62;cursor:not-allowed}
    .fb-opt.real{background:rgba(34,197,94,.22);border-color:#22c55e;color:#dcfce7}
    .fb-opt.lie{background:rgba(239,68,68,.16);border-color:#f87171}
    .fb-badge{font-size:.7rem;padding:2px 8px;border-radius:99px;background:rgba(148,163,184,.2);color:#cbd5e1;white-space:nowrap}
    .cat-clocks{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
    .cat-clock{background:#0b111c;border:2px solid #334155;border-radius:12px;padding:10px;text-align:center}
    .cat-clock.active{border-color:#22c55e;box-shadow:0 0 14px rgba(34,197,94,.35)}
    .cat-clock.low{border-color:#ef4444;animation:mpPanic .7s infinite alternate}
    .cat-list{display:flex;flex-wrap:wrap;gap:5px;max-height:110px;overflow-y:auto;background:#0b111c;border:1px solid #1e293b;border-radius:10px;padding:8px;margin:8px 0}
    .cat-pill{background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:99px;padding:3px 9px;font-size:.74rem;font-weight:700}
    .mw-grid{display:grid;gap:5px;max-width:270px;margin:8px auto}
    .mw-row{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
    .mw-cell{height:44px;display:flex;align-items:center;justify-content:center;font-size:1.15rem;font-weight:900;border-radius:8px;background:#0f172a;border:2px solid #334155;color:#f8fafc}
    .mw-cell.g{background:#16a34a;border-color:#22c55e}
    .mw-cell.y{background:#ca8a04;border-color:#eab308}
    .mw-cell.b{background:#334155;border-color:#475569;color:#94a3b8}
    .bm-lvl-bar{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;align-items:center}
    .bm-lvl-btn{background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:7px;padding:3px 7px;font-size:.7rem;font-weight:800;cursor:pointer}
    .bm-lvl-btn.cur{background:#f59e0b;color:#0f172a;border-color:#fde047}
    .bm-meta-pills{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;font-size:.72rem}
    .bm-meta-pill{background:#1e293b;border:1px solid #475569;border-radius:7px;padding:2px 7px;color:#e2e8f0;font-weight:800}
    .bm-kp-disp{font-family:'Courier New',monospace;font-size:1.35rem;font-weight:900;letter-spacing:6px;background:#020617;color:#4ade80;border:1.5px solid #334155;border-radius:9px;padding:6px;text-align:center;margin:6px 0}
    .bm-kp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
    .bm-kp-btn{background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:7px 4px;font-size:.86rem;font-weight:900;cursor:pointer}
    .bm-kp-btn:hover:not(:disabled){border-color:#38bdf8;background:#263449}
    .bm-morse-box{background:#020617;border:1.5px solid #f59e0b;border-radius:10px;padding:8px;text-align:center;margin:6px 0}
    .bm-morse-sig{font-family:'Courier New',monospace;font-size:1.25rem;font-weight:900;color:#fde047;letter-spacing:3px}
    .bm-sw-row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}
    .bm-sw-btn{background:#0f172a;border:2px solid #475569;border-radius:10px;padding:8px 4px;color:#94a3b8;font-size:.74rem;font-weight:900;cursor:pointer;text-align:center}
    .bm-sw-btn.on{background:rgba(34,197,94,.22);border-color:#22c55e;color:#4ade80}
    .bm-valve-box{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:8px 0}
    .bm-valve-btn{background:#0f172a;border:1.5px solid #475569;border-radius:9px;padding:7px;color:#e2e8f0;font-size:.76rem;font-weight:800;cursor:pointer}
    .bm-valve-btn.sel{background:#0284c7;border-color:#38bdf8;color:#fff}
    .bm-man-card{background:#fffef0;border:1.5px solid #eab308;border-radius:11px;padding:9px 11px;margin-bottom:8px}
    .bm-man-card.active-mod{border-color:#16a34a;box-shadow:0 0 0 1px #22c55e}
    .mw-kb{display:grid;gap:5px;max-width:460px;margin:10px auto 0}
    .mw-kb-row{display:flex;justify-content:center;gap:4px}
    .mw-k{background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:7px;padding:9px 4px;min-width:26px;flex:1;max-width:38px;font-size:.8rem;font-weight:800;cursor:pointer;touch-action:manipulation}
    .mw-k.wide{max-width:58px;background:#334155;color:#fde047}
    .mw-k.g{background:#16a34a!important;border-color:#22c55e!important;color:#fff!important}
    .mw-k.y{background:#ca8a04!important;border-color:#eab308!important;color:#fff!important}
    .mw-k.b{background:#0f172a!important;border-color:#1e293b!important;color:#475569!important}
    .bm-lvl-btn.cleared{background:#14532d;color:#86efac;border-color:#22c55e}
    .bm-lvl-btn.cur{background:#f59e0b!important;color:#0f172a!important;border-color:#fde047!important}
    .bm-new-badge{display:inline-block;background:rgba(56,189,248,.18);border:1px solid #38bdf8;color:#bae6fd;border-radius:7px;padding:2px 8px;font-size:.7rem;font-weight:800;margin-top:4px}
    .bm-man-card.solved-mod{opacity:.6;border-color:#22c55e;background:#f0fdf4}
    .bm-col-tabs{display:flex;gap:5px;flex-wrap:wrap;margin:4px 0 6px}
    .bm-col-tab{background:#fef3c7;color:#713f12;border:1.5px solid #ca8a04;border-radius:7px;padding:3px 9px;font-size:.72rem;font-weight:800;cursor:pointer}
    .bm-col-tab.on{background:#ca8a04;color:#fff}
    .sp-filter{width:100%;background:#0b111c;color:#f8fafc;border:1.5px solid #334155;border-radius:9px;padding:7px 10px;font-size:.78rem;margin:6px 0}
    .bm-mem-disp{font-family:'Courier New',monospace;font-size:1.6rem;font-weight:900;background:#020617;color:#38bdf8;border:2px solid #0284c7;border-radius:10px;padding:6px;text-align:center;margin:5px 0}
    .bm-mem-row{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:6px}
    .bm-mem-btn{background:#1e293b;color:#f8fafc;border:1.5px solid #475569;border-radius:8px;padding:8px 4px;font-size:1rem;font-weight:900;cursor:pointer}
    .bm-mem-btn:hover:not(:disabled){border-color:#fde047;background:#263449}
    .bm-dial-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}
    .bm-dial-col{background:#020617;border:1.5px solid #475569;border-radius:9px;padding:4px;text-align:center;display:flex;flex-direction:column;gap:3px}
    .bm-dial-let{font-family:'Courier New',monospace;font-size:1.35rem;font-weight:900;color:#fde047;padding:2px 0}
    .bm-dial-arr{background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:2px;font-size:.72rem;font-weight:900;cursor:pointer}
    .bm-prog-pills{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0 8px}
    .bm-prog-pill{font-size:.69rem;font-weight:800;padding:2px 7px;border-radius:99px;background:#fef3c7;color:#713f12;border:1px solid #d97706}
    .bm-prog-pill.ok{background:#dcfce7;color:#166534;border-color:#22c55e;text-decoration:line-through;opacity:.72}
    .bm-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:6px 0}
    .bm-gcell{background:#0f172a;border:1.5px solid #475569;border-radius:8px;padding:7px 2px;font-size:.76rem;font-weight:900;color:#cbd5e1;cursor:pointer;text-align:center}
    .bm-gcell.mark{border-color:#38bdf8;background:rgba(56,189,248,.24);color:#38bdf8}
    .bm-gcell.hit{border-color:#22c55e;background:rgba(34,197,94,.26);color:#4ade80}
    .bm-volt-row{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#020617;border:1px solid #334155;border-radius:8px;padding:5px 8px;margin:4px 0;font-size:.82rem;font-weight:900}
    .bm-bio-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:6px 0}
    .bm-bio-btn{border-radius:8px;padding:8px 4px;font-size:.82rem;font-weight:900;color:#fff;border:2px solid rgba(255,255,255,.35);cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,.6)}
    .bm-bio-btn.hit{outline:3px solid #4ade80;opacity:.65}
    .bm-wof-disp{background:#020617;border:2px solid #a855f7;border-radius:10px;padding:10px 6px;text-align:center;font-size:1.18rem;font-weight:900;color:#fde047;letter-spacing:1px;min-height:42px;margin:5px 0}
    .bm-wof-grid{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}
    .bm-wof-btn{background:#1e293b;color:#f8fafc;border:1.5px solid #475569;border-radius:9px;padding:9px 4px;font-size:.82rem;font-weight:900;cursor:pointer;text-align:center}
    .bm-wof-btn:hover:not(:disabled){border-color:#fde047;background:#263449}
    .bm-core-box{background:#020617;border:2px solid #ef4444;border-radius:10px;padding:8px;text-align:center;margin:6px 0}
    .bm-diff-badge{display:inline-block;padding:2px 8px;border-radius:99px;font-size:.69rem;font-weight:900;margin-left:6px;background:rgba(245,158,11,.2);color:#fde047;border:1px solid #f59e0b}
    section.hidden,section.hidden *{animation-play-state:paused!important;transition:none!important}
    .mp-reconn-btn{background:#f59e0b;color:#0f172a;border:none;border-radius:99px;padding:3px 9px;font-size:.7rem;font-weight:900;cursor:pointer;margin-left:4px}
    .mp-reconn-btn:hover{background:#fde047}
  `;
  const st=document.createElement('style');
  st.id='df-multipatch-v51-css';
  st.textContent=mpCss;
  document.head.appendChild(st);

  function polishHubCard(){
    const b=document.querySelector('.gift-box[onclick*="multi1"]');
    if(b){
      b.innerHTML=`<div class="gift-icon">🌐</div><span class="gift-tag">ONLINE MULTIPLAYER • Oda Kodlu • 10 Oyun</span><h3>Fatih & Doğa Online Arena (2 Kişilik)</h3><p>4 haneli oda koduyla iki ayrı cihazdan bağlan! 💣 Bomba İmha, 🏹 Mancınık, 🟩 Türkçe Wordle, 🤥 120 Soruluk Blöf, ✍️ Tek Kelime Hikâye, 🕵️‍♂️ Gizli Ajan, 🎭 18 Çift Senaryosu, 🚫 2 Kelime Yasak, 🔮 Telepati ve 🎯 Kim Daha Yakın!</p>`;
    }
  }

  /* ==========================================================================
     BÖLÜM 1: MULTIPLAYER (MP1 v5.0 — 10 OYUN + YENİDEN BAĞLANMA + SIFIR BUG)
     ========================================================================== */
  let peerLoading=false;
  function loadPeerJS(cb){
    if(window.Peer){cb();return;}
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
      s.onload=()=>{peerLoading=false;cb();};
      s.onerror=next;
      document.head.appendChild(s);
    };
    next();
  }

  const SYMBOLS=[
    {id:"eye",n:"Antenli Göz",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><path d="M6 24 Q24 8 42 24 Q24 40 6 24Z" fill="none" stroke="#38bdf8" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="#fbbf24"/><line x1="24" y1="6" x2="24" y2="14" stroke="#f472b6" stroke-width="3"/><circle cx="24" cy="5" r="3" fill="#f472b6"/></svg>`},
    {id:"spiral",n:"Çift Salyangoz",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><path d="M24 24 m-14 0 a14 14 0 1 0 28 0 a10 10 0 1 0 -20 0 a6 6 0 1 0 12 0" fill="none" stroke="#a855f7" stroke-width="3.2" stroke-linecap="round"/><line x1="8" y1="40" x2="40" y2="8" stroke="#fde047" stroke-width="2" stroke-dasharray="4,3"/></svg>`},
    {id:"trident",n:"Üç Dişli Çatal",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><path d="M24 42 V10 M12 12 V24 Q24 30 36 24 V12" fill="none" stroke="#ef4444" stroke-width="3.4" stroke-linecap="round"/><circle cx="12" cy="10" r="3" fill="#fde047"/><circle cx="36" cy="10" r="3" fill="#fde047"/></svg>`},
    {id:"hourglass",n:"Kırık Kum Saati",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><path d="M12 8 H36 L24 24 L36 40 H12 L24 24 Z" fill="none" stroke="#22c55e" stroke-width="3"/><line x1="8" y1="24" x2="40" y2="24" stroke="#ef4444" stroke-width="2.5"/></svg>`},
    {id:"crown",n:"Ters Taç",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><path d="M8 14 L16 34 L24 20 L32 34 L40 14 Z" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linejoin="round"/><circle cx="24" cy="39" r="3.5" fill="#38bdf8"/></svg>`},
    {id:"ufo",n:"Bacaklı Ufo",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><ellipse cx="24" cy="22" rx="16" ry="7" fill="none" stroke="#38bdf8" stroke-width="3"/><path d="M16 17 Q24 6 32 17" fill="none" stroke="#f472b6" stroke-width="2.5"/><line x1="16" y1="29" x2="11" y2="40" stroke="#fde047" stroke-width="2.5"/><line x1="24" y1="29" x2="24" y2="41" stroke="#fde047" stroke-width="2.5"/><line x1="32" y1="29" x2="37" y2="40" stroke="#fde047" stroke-width="2.5"/></svg>`},
    {id:"spider",n:"Kare Örümcek",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><rect x="15" y="15" width="18" height="18" fill="none" stroke="#f97316" stroke-width="3"/><line x1="6" y1="10" x2="15" y2="18" stroke="#cbd5e1" stroke-width="2.5"/><line x1="42" y1="10" x2="33" y2="18" stroke="#cbd5e1" stroke-width="2.5"/><line x1="6" y1="38" x2="15" y2="30" stroke="#cbd5e1" stroke-width="2.5"/><line x1="42" y1="38" x2="33" y2="30" stroke="#cbd5e1" stroke-width="2.5"/></svg>`},
    {id:"key",n:"Çift Başlı Anahtar",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><circle cx="14" cy="24" r="7" fill="none" stroke="#fde047" stroke-width="3"/><circle cx="34" cy="24" r="7" fill="none" stroke="#fde047" stroke-width="3"/><line x1="21" y1="24" x2="27" y2="24" stroke="#ef4444" stroke-width="3.5"/><line x1="24" y1="14" x2="24" y2="34" stroke="#ef4444" stroke-width="3"/></svg>`},
    {id:"moon",n:"Çizgili Hilal",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><path d="M30 10 A15 15 0 1 0 30 38 A11 11 0 1 1 30 10 Z" fill="none" stroke="#fbbf24" stroke-width="3"/><line x1="10" y1="24" x2="38" y2="24" stroke="#38bdf8" stroke-width="2.5"/></svg>`},
    {id:"bolt",n:"Kafesli Şimşek",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><rect x="9" y="9" width="30" height="30" rx="6" fill="none" stroke="#94a3b8" stroke-width="2.5"/><path d="M26 11 L16 26 H25 L21 37 L33 21 H24 Z" fill="#fde047"/></svg>`},
    {id:"anchor",n:"Ters Çapa",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><line x1="24" y1="10" x2="24" y2="38" stroke="#38bdf8" stroke-width="3"/><path d="M12 20 Q24 6 36 20" fill="none" stroke="#f472b6" stroke-width="3"/><circle cx="24" cy="39" r="4" fill="none" stroke="#fbbf24" stroke-width="2.5"/></svg>`},
    {id:"atom",n:"Üçgen Atom",svg:`<svg width="44" height="44" viewBox="0 0 48 48"><polygon points="24,8 40,36 8,36" fill="none" stroke="#22c55e" stroke-width="3"/><circle cx="24" cy="26" r="5" fill="#ef4444"/><circle cx="24" cy="8" r="3" fill="#fde047"/></svg>`}
  ];
  const SYM_COLS={
    A:['eye','spiral','trident','hourglass','crown','ufo','spider','key','moon','bolt','anchor','atom'],
    B:['atom','anchor','key','eye','bolt','crown','spiral','moon','trident','spider','hourglass','ufo'],
    C:['ufo','bolt','spider','moon','atom','trident','anchor','hourglass','eye','key','crown','spiral']
  };
  const MORSE_WORDS=[
    {w:'SOS',code:'•••  ———  •••',freq:'3.515'},
    {w:'KOD',code:'—•—  ———  —••',freq:'3.525'},
    {w:'GÜÇ',code:'——•  ••—  —•—•',freq:'3.535'},
    {w:'SES',code:'•••  •  •••',freq:'3.545'},
    {w:'YEL',code:'—•——  •  •—••',freq:'3.555'},
    {w:'BİN',code:'—•••  ••  —•',freq:'3.565'},
    {w:'AŞK',code:'•—  ••••  —•—',freq:'3.575'},
    {w:'KÜL',code:'—•—  ••—  •—••',freq:'3.585'},
    {w:'ATE',code:'•—  —  •',freq:'3.595'}
  ];
  const DIAL_WORDS=['YOK','BOŞ','DUR','BAS','KOD','GÜÇ','SON','YOL','TAÇ','AŞK','GÖZ','ÇAY'];
  const DIAL_ALPHA='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
  const WOF_DISP=[
    {t:'EVET',pos:2,posN:'Sol Orta'},{t:'HAYIR',pos:5,posN:'Sağ Alt'},
    {t:'YOK',pos:0,posN:'Sol Üst'},{t:'BOŞ',pos:3,posN:'Sağ Orta'},
    {t:'HİÇBİR ŞEY',pos:1,posN:'Sağ Üst'},{t:'NE?',pos:4,posN:'Sol Alt'},
    {t:'NASIL',pos:3,posN:'Sağ Orta'},{t:'DUR',pos:2,posN:'Sol Orta'},
    {t:'TAMAM',pos:1,posN:'Sağ Üst'},{t:'SAĞ',pos:4,posN:'Sol Alt'},
    {t:'SOL',pos:5,posN:'Sağ Alt'},{t:'',pos:0,posN:'Sol Üst'}
  ];
  const WOF_LISTS={
    'EVET':['HAYIR','YOK','DUR','TAMAM','EVET'],
    'HAYIR':['EVET','BASMA','NE?','BOŞ','HAYIR'],
    'YOK':['BOŞ','NASIL','SAĞ','BAS','YOK'],
    'BOŞ':['YOK','SOL','HAYIR','DUR','BOŞ'],
    'NE?':['NASIL','TAMAM','EVET','BASMA','NE?'],
    'NASIL':['NE?','BAS','SAĞ','YOK','NASIL'],
    'DUR':['BAS','BASMA','SOL','EVET','DUR'],
    'BAS':['BASMA','DUR','BOŞ','NE?','BAS'],
    'BASMA':['BAS','EVET','NASIL','SAĞ','BASMA'],
    'TAMAM':['HAYIR','SOL','DUR','YOK','TAMAM'],
    'SAĞ':['SOL','TAMAM','BAS','HAYIR','SAĞ'],
    'SOL':['SAĞ','BOŞ','BASMA','NE?','SOL']
  };
  const WOF_POOL=Object.keys(WOF_LISTS);

  const SPY_LOCS=[{"n": "🚇 İstanbul Metrosu (M3 Bakırköy)", "roles": ["Vatman / Makinist", "İlk Kez İstanbul'a Gelen Yolcu", "İstasyon Güvenliği", "Kulaklıklı Öğrenci"], "qs": ["Burada ayakta durmak mı daha zor oturmak mı?", "İçerideki anons sesi sence nasıl?", "Buraya günde kaç kişi girip çıkıyordur?"]}, {"n": "⛴️ Boğaz Vapuru", "roles": ["Vapur Çaycısı", "Martılara Simit Atan Yolcu", "Vapur Kaptanı", "Bilet Kontrolörü"], "qs": ["Burada rüzgar ne taraftan esiyor?", "Elinde genelde sıcak bir şey olur mu?", "Buranın en sevdiğin sesi ne?"]}, {"n": "💍 Lüks Düğün Salonu", "roles": ["Düğün Fotoğrafçısı", "Takı Törenini Bekleyen Akraba", "Orkestra Solisti", "Organizasyon Şefi"], "qs": ["Burada müzik sesi ne kadar yüksek?", "İnsanlar buraya gelirken ne giyer?", "Burada en çok ne zaman alkış kopar?"]}, {"n": "🚀 Uzay İstasyonu", "roles": ["Kaptan Astronot", "Yerçekimsiz Ortam Bilimcisi", "Sistem Mühendisi", "Uzay Turisti"], "qs": ["Burada kahve içmek kolay mı?", "Dışarıya baktığında ne görüyorsun?", "Burada uyumak için neye ihtiyacın var?"]}, {"n": "🎭 Eski Tiyatro Kulisi", "roles": ["Başrol Oyuncusu", "Suflör / Kostümcü", "Sahne Amiri", "Işık Teknisyeni"], "qs": ["Burada en çok neden heyecanlanırsın?", "Işıklar kapanınca ne oluyor?", "Burada fısıldayarak mı konuşulur?"]}, {"n": "🎬 VIP Sinema Salonu", "roles": ["Mısır Yiyen Seyirci", "Projeksiyon Görevlisi", "Film Eleştirmeni", "Bilet Kontrol Görevlisi"], "qs": ["Burada telefonun ışığını açsan ne olur?", "Koltuklar ne kadar rahat?", "Burada en çok hangi koku var?"]}, {"n": "🏥 Hastane Acil Servisi", "roles": ["Nöbetçi Doktor", "Refakatçi", "Triyaj Hemşiresi", "Ambulans Şoförü"], "qs": ["Burada gece yarısı bile ışıklar yanar mı?", "İçerideki koku seni gerer mi?", "Burada beklemek ne kadar sürer?"]}, {"n": "🏔️ Kar Altında Dağ Oteli", "roles": ["Şömine Başındaki Misafir", "Resepsiyonist", "Kayak Eğitmeni", "Otel Aşçısı"], "qs": ["Dışarı çıkarken üstüne ne alırsın?", "Burada elektrik giderse ne yaparsın?", "İçeride sıcak bir içecek var mı?"]}, {"n": "☕ Moda Sahil Kafesi", "roles": ["Barista", "Pencere Kenarı Müşterisi", "Kafe Sahibi", "Tatlı Şefi"], "qs": ["Burada en çok hangi içecek sipariş edilir?", "Arka planda nasıl bir müzik çalar?", "Masalarda genelde neler durur?"]}, {"n": "🚢 Denizaltı", "roles": ["Sonar Operatörü", "Denizaltı Kaptanı", "Makine Mühendisi", "Torpido Subayı"], "qs": ["Burada dışarıyı görmek mümkün mü?", "Klostrofobin olsa burada durabilir misin?", "Burada en tehlikeli arıza nedir?"]}, {"n": "✈️ Uzun Mesafe Uçağı", "roles": ["Kabin Memuru", "Cam Kenarı Yolcusu", "Yardımcı Pilot", "Uykusuz İş İnsanı"], "qs": ["Burada yemekler nasıl servis edilir?", "Kemerini ne zaman bağlaman gerekir?", "Kulaklık takmadan burada durulur mu?"]}, {"n": "🏛️ Antikacı & Müze", "roles": ["Müze Bekçisi", "Tarih Meraklısı Ziyaretçi", "Sanat Küratörü", "Restorasyon Uzmanı"], "qs": ["Burada eşyalara dokunabilir misin?", "En eski parça kaç yıllıktır?", "Burada sessiz olmak şart mı?"]}, {"n": "🛒 Gece Açık Süpermarket", "roles": ["Gece Kasiyeri", "Saat 02:00'de Çikolata Alan Müşteri", "Raf Dizici", "Gece Güvenliği"], "qs": ["Burada rafların arasında kaybolur musun?", "İçerideki ışıklar gözünü yorar mı?", "Buradan eli boş çıkmak mümkün mü?"]}, {"n": "📚 İkinci El Sahaf Çarşısı", "roles": ["Yaşlı Sahaf", "Nadir Kitap Arayan Okur", "Üniversite Öğrencisi", "Koleksiyoner"], "qs": ["Burada koku seni geçmişe götürür mü?", "Aradığın şeyi hemen bulabilir misin?", "Burada sesini yükseltir misin?"]}, {"n": "🎡 Lunapark", "roles": ["Dönme Dolap Görevlisi", "Korkup Çığlık Atan Ziyaretçi", "Pamuk Şeker Satıcısı", "Bilet Gişecisi"], "qs": ["Burada başın döner mi?", "Akşamları buradaki ışıklar nasıl görünür?", "Burada yemek yemek mantıklı mı?"]}, {"n": "🏕️ Orman Kamp Alanı", "roles": ["Kamp Ateşi Yakan Rehber", "Çadır Kurmaya Çalışan Çift", "Doğa Fotoğrafçısı", "Orman Korucusu"], "qs": ["Burada telefon çeker mi?", "Gece dışarıdan garip sesler gelir mi?", "Sabah uyandığında ilk ne hissedersin?"]}, {"n": "⚖️ Ağır Ceza Mahkemesi", "roles": ["Savunma Avukatı", "Kıdemli Hâkim", "Mübaşir", "Görgü Tanığı"], "qs": ["Burada söz almadan konuşabilir misin?", "İçerideki hava sence ne kadar gergin?", "Burada herkes aynı kıyafeti mi giyer?"]}, {"n": "🏦 Merkez Bankası Kasası", "roles": ["Kasa Müdürü", "Zırhlı Araç Görevlisi", "Güvenlik Kamerası Operatörü", "Müfettiş"], "qs": ["Buraya elini kolunu sallayarak girebilir misin?", "İçerideki kapılar sence ne kadar kalın?", "Burada en çok ne sayılır?"]}, {"n": "💈 Mahalle Berber / Kuaför Salonu", "roles": ["Usta Kuaför", "Sıra Bekleyen Müşteri", "Çırak", "Düğün Hazırlığındaki Misafir"], "qs": ["Burada aynaya ne sıklıkla bakarsın?", "İçeride en çok hangi makine sesi duyulur?", "Burada sohbet hiç susar mı?"]}, {"n": "🚒 İtfaiye İstasyonu", "roles": ["İtfaiye Eri", "Araç Sürücüsü", "Telsiz Operatörü", "İstasyon Amiri"], "qs": ["Burada siren çalınca kaç saniyede çıkılır?", "İçerideki kıyafetler ağır mıdır?", "Burada uyurken bile tetikte olunur mu?"]}, {"n": "🧪 Gizli Kimya Laboratuvarı", "roles": ["Baş Kimyager", "Doktora Asistanı", "Numune Kuryesi", "Güvenlik Denetçisi"], "qs": ["Burada eldiven ve gözlük takmak şart mı?", "Yanlış bir şey karıştırırsan ne olur?", "İçerideki masalar neyle doludur?"]}, {"n": "📺 Canlı Yayın TV Stüdyosu", "roles": ["Haber Spikeri", "Kameraman", "Reji Yönetmeni", "Stüdyo Konuğu"], "qs": ["Burada kırmızı ışık yanınca ne olur?", "Tepede kaç tane spot lambası vardır?", "Burada yanlış bir kelime söylersen geri alabilir misin?"]}, {"n": "🏋️ Spor Salonu (Gym)", "roles": ["Personal Trainer", "Koşu Bandındaki Üye", "Resepsiyon Görevlisi", "Ağırlık Kaldıran Sporcu"], "qs": ["Burada müzik genelde nasıl çalar?", "İçeride en çok hangi eşya sıra bekletir?", "Buradan çıkınca insan nasıl hisseder?"]}, {"n": "🚂 Gece Yataklı Tren (Doğu Ekspresi)", "roles": ["Kondüktör", "Camdan Kar İzleyen Yolcu", "Yemekli Vagon Aşçısı", "Makinist"], "qs": ["Burada uyurken ritmik bir ses duyulur mu?", "Koridorlar ne kadar geniştir?", "Sabah perdeyi açınca ne görürsün?"]}, {"n": "🏟️ Derbi Maçı Stadyumu", "roles": ["Tribün Lideri", "Hakem", "Foto Muhabiri", "Büfe Satıcısı"], "qs": ["Burada yanındakiyle normal sesle konuşabilir misin?", "İçerideki en büyük coşku ne zaman yaşanır?", "Buraya kaç saat önceden gelmek gerekir?"]}, {"n": "🏨 5 Yıldızlı Sahil Oteli", "roles": ["Bellboy (Valiz Görevlisi)", "Açık Büfe Aşçısı", "Tatilci Misafir", "Havuz Cankurtaranı"], "qs": ["Burada sabah kahvaltısı ne kadar sürer?", "İnsanlar genelde neyle dolaşır?", "Burada en çok hangi saat kalabalık olur?"]}, {"n": "🎓 Üniversite Kütüphanesi (Vize Haftası)", "roles": ["Uykusuz Öğrenci", "Kütüphane Görevlisi", "Tez Yazan Araştırmacı", "Sessizlik Uyarısı Yapan Görevli"], "qs": ["Burada telefonun çalsa herkes nasıl bakar?", "Masalarda en çok hangi içecek bulunur?", "Burada saatlerin nasıl geçtiğini anlar mısın?"]}, {"n": "🐾 Veteriner Kliniği", "roles": ["Veteriner Hekim", "Kedi Taşıma Çantalı Sahip", "Klinik Asistanı", "Aşı Bekleyen Köpek Sahibi"], "qs": ["Buradaki misafirler içeri girerken mutlu mudur?", "Bekleme salonunda hangi sesler duyulur?", "Burada çalışanların sabrı nasıl olmalı?"]}, {"n": "🍕 İtalyan Restoranı Mutfağı", "roles": ["Baş Şef", "Taş Fırın Ustası", "Garson", "Bulaşıkçı"], "qs": ["Burada sıcaklık sence kaç derecedir?", "Siparişler yoğunlaşınca içeride ses yükselir mi?", "İçeriden dışarıya hangi koku yayılır?"]}, {"n": "🏝️ Issız Tropikal Ada", "roles": ["Kazazede Yolcu", "Hazine Avcısı", "Biyolog", "Kayıp Pilot"], "qs": ["Burada akşam olunca ışık nereden gelir?", "En çok neyin eksikliğini hissedersin?", "Burada saat kavramı önemli midir?"]}, {"n": "🎨 Sanat Galerisi Açılışı", "roles": ["Ressam", "Sanat Koleksiyoneri", "Garson", "Sanat Eleştirmeni"], "qs": ["Burada duvarlara ne kadar yakından bakılır?", "İnsanlar ellerinde genelde ne tutar?", "Burada sessiz fısıltılar mı olur?"]}, {"n": "🚢 Dev Yolcu Gemisi (Cruise)", "roles": ["Gemi Kaptanı", "Animatör", "Güverte Yolcusu", "Kamarot"], "qs": ["Burada sabah uyandığında farklı bir yerde olabilir misin?", "Gemi sallandığında ne hissedersin?", "İçeride kaybolmak mümkün mü?"]}, {"n": "🏛️ TBMM / Meclis Genel Kurulu", "roles": ["Milletvekili", "Stenograf (Tutanakçı)", "Meclis Başkanı", "Parlamento Muhabiri"], "qs": ["Burada kürsüye çıkmak heyecan verici midir?", "Oylama yapılırken içeride ne olur?", "Burada kıyafet kuralı var mıdır?"]}, {"n": "🎸 Rock Konseri Sahne Arkası", "roles": ["Solist", "Ses Mühendisi", "Sahne Güvenliği", "Menajer"], "qs": ["Burada kulak tıkacı gerekir mi?", "Sahneye çıkmadan 5 dakika önce ortam nasıldır?", "İçeride kaç tane kablo vardır?"]}, {"n": "🏖️ Ege Koyu Plajı", "roles": ["Cankurtaran", "Şezlong Görevlisi", "Güneşlenen Tatilci", "Dondurmacı"], "qs": ["Burada ayağın yanar mı?", "Öğle saatlerinde gölge bulmak kolay mı?", "Akşamüstü buranın havası nasıl değişir?"]}, {"n": "🏢 Gökdelen 45. Kat Ofisi", "roles": ["Şirket CEO'su", "Yazılım Mühendisi", "Çay/Kahve Servis Görevlisi", "Stajyer"], "qs": ["Pencereden aşağı bakınca ne hissedersin?", "Burada asansör beklemek uzun sürer mi?", "Cuma akşamı 18:00'de ortam nasıl olur?"]}, {"n": "🥐 Sabah 06:00 Mahalle Fırını", "roles": ["Hamur Ustası", "Kasa Görevlisi", "Sıcak Ekmek Bekleyen Müşteri", "Dağıtım Şoförü"], "qs": ["Buraya girince ilk ne kokusu alırsın?", "İçeride çalışanlar kaçta uyanıyordur?", "En çok hangi saatte kuyruk olur?"]}, {"n": "🎳 Bowling & Oyun Salonu", "roles": ["Salon Görevlisi", "İddialı Oyuncu", "Ayakkabı Değiştiren Misafir", "Kafeterya Çalışanı"], "qs": ["Burada kendi ayakkabınla oynayabilir misin?", "İçeride en çok hangi çarpma sesi duyulur?", "Skor tabelasına ne sıklıkla bakılır?"]}, {"n": "🚕 İstanbul Gece Taksisi", "roles": ["Taksi Şoförü", "Havalimanına Yetişen Yolcu", "Gece Vardiyası Çıkışındaki Yolcu", "Turist"], "qs": ["Burada sohbet genelde hangi konudan açılır?", "Gözün sürekli hangi ekrana kayar?", "Trafik sıkışınca içeride hava nasıl olur?"]}, {"n": "🏰 Tarihi Orta Çağ Şatosu (Turistik)", "roles": ["Turist Rehberi", "Tarihçi", "Bilet Görevlisi", "Fotoğraf Çeken Turist"], "qs": ["Buradaki duvarlar sence ne kadar eskidir?", "İçerisi yazın bile serin midir?", "Merdivenleri çıkmak yorucu mudur?"]}];

  const SPY_BLUFF_QS=[
    "Buraya genelde yalnız mı yoksa kalabalıkla mı gelinir?",
    "Buranın en belirgin kokusu veya sesi sence ne?",
    "Burada çalışanların en zorlandığı şey ne olabilir?",
    "Buraya gece yarısı gelsen açık bulur musun?"
  ];

  const DILEMMAS=[
    {q:"Sabah 04:00'te kapı çaldı, kargocu sana konuşan bir papağan teslim etti. İlk tepkin ne olur?",opts:["Papağana hemen Türkçe espri öğretirim","Kargocuyu yakalayıp 'Yanlış adres!' diye geri veririm","Balkondan salarım, özgür kalsın","İsim koyup beraber çay demlerim"]},
    {q:"Birlikte ıssız bir adaya düştük ama valizden sadece tek bir saçma eşya çıktı. Hangisi çıksa en çok işimize yarar?",opts:["Sınırsız şarjlı ama sadece 1990'lar pop çalan hoparlör","Dev bir şişme flamingo","İçinde 50 paket çekirdek olan çuval","Sadece sıcak su çıkaran seyyar çaydanlık"]},
    {q:"Restoranda yemek yerken garson yanlışlıkla masamıza 10.000 TL'lik dev bir ıstakoz tabağı getirdi. Ne yaparsın?",opts:["Hiç bozuntuya vermeden 'Aa evet bizimki!' deyip gömerim","Hemen garsonu çağırıp dürüstçe geri gönderirim","Fotoğrafını çekip story attıktan sonra geri gönderirim","Yan masaya 'Bizden size ikram' diye gönderirim"]},
    {q:"Zaman makinesi icat ettin ama sadece 5 dakikalığına geçmişe gidebiliyorsun. Nereye gidersin?",opts:["İlk tanıştığımız / konuştuğumuz ana gizlice bakmaya","2010 yılına gidip kendime Bitcoin al diye bağırmaya","Dinozorlarla selfie çekip dönmeye","Dün yediğim o efsane yemeği bir daha yemeye"]},
    {q:"Bir günlüğüne görünmez olsan ilk yapacağın şey ne olur?",opts:["Sevgilimin yanına gidip eşyalarını 2 santim kaydırıp delirtmek","Bedava uçağa binip Tokyo'ya uçmak","En sevdiğim kafenin mutfağına girip gizlice tatlı yemek","Sinemada en iyi koltuğa biletsiz oturmak"]},
    {q:"Birlikte korku filmi izlerken evin elektriği aniden kesildi! İlk kim ne yapar?",opts:["Telefonun fenerini yüzüme tutup diğerini korkuturum","Hiç kımıldamadan battaniyenin altına saklanırım","'Ben sigortaya bakayım' deyip cesurca kapıya yürürüm","'Kesin apartman yöneticisi faturayı ödemedi' diye söylenir dururum"]},
    {q:"Tatil için havalimanına geldik ama ikimizin bavulu tamamen başkasınınkiyle karışmış! Ne yaparsın?",opts:["Bavuldaki en komik kıyafeti giyip defile yaparım","Hemen havayolu bankosunda dedektif gibi iz sürerim","'Boş ver, yeni kıyafet alışverişi bahanesi!' derim","Bavulun sahibini bulup kahve içmeye davet ederim"]},
    {q:"Bir sabah uyandın ve dünyadaki bütün kediler Türkçe konuşmaya başlamış. İlk ne sorarsın?",opts:["'Gece 3'te koridorda kime koşuyorsunuz?' diye sorarım","'Bizi gerçekten seviyor musunuz yoksa sadece mama mı?'","'Gizli kedi konseyinin başkanı kim?'","Hemen Missy'ye en sevdiği dedikoduyu sorarım"]},
    {q:"Büyük bir ikramiye kazandın ama parayı sadece 24 saat içinde ikimiz için harcamak zorundasın. İlk hamlen ne olur?",opts:["Hemen deniz manzaralı bir evin anahtarını alırım","Dünya turu için 10 farklı ülkeye açık uçak bileti alırım","İkimizin adına dev bir kedi-kitap kafesi açarım","Yarısını altına yatırır, kalanıyla sabaha kadar yemek yerim"]},
    {q:"Birlikte ilk kez yemek yapacağız ama ikimiz de tarifi yanlış okuyup tuz yerine şeker koyduk. Ne yaparsın?",opts:["'Yeni nesil tatlı-tuzlu füzyon mutfak' deyip ciddiyetle yerim","Gülme krizine girip hemen dışarıdan lahmacun söylerim","Üstüne bol baharat basıp kurtarmaya çalışırım","Suçu direkt tarifi yazan siteye atıp puanını 1 yıldız yaparım"]},
    {q:"Uzun bir araba yolculuğunda navigasyon bizi dağ başında hiç bilmediğimiz şirin bir köye çıkardı. Ne yaparsın?",opts:["'Kader bizi buraya getirdi' deyip köy kahvesinde çay içerim","Hemen haritayı açıp en kısa ana yol rotasını çıkarırım","Köydeki kedileri sevmekten yola çıkmayı 2 saat ertelerim","Manzarayı görüp burada bir gece pansiyonda kalalım derim"]},
    {q:"Sevgilinle girdiğin bir iddiayı kaybettin ve karşı taraf sana 1 günlük 'komik kural' koyacak. Hangisini seçersin?",opts:["Gün boyu her cümlenin sonuna 'efendim' eklemek","Tüm gün müzik seçimini tamamen ona bırakmak","İstediği 3 yemeği şikâyet etmeden yapmak","Bir hafta boyunca telefon duvar kağıdına onun seçtiği komik pozu koymak"]},
    {q:"İkimiz bir dizinin içine ışınlandık ama sadece yan karakteriz. İlk ne yaparsın?",opts:["Başrollerin yaptığı bütün saçma hataları yüzlerine söylerim","Hiç olaya karışmadan arka planda ücretsiz kahve içerim","Senaryoyu gizlice değiştirip ikimizi başrol yaparım","Kötü karakterle anlaşıp gizli sırrı çözerim"]},
    {q:"Yağmurlu bir Pazar sabahı ikimizin de hiçbir işi yok, telefonlar uçak modunda. İdeal gün akışın hangisi?",opts:["Geç kahvaltı + battaniye altında dizi/film maratonu","Şemsiyeyi alıp sahilde yürüyüş + sıcak kahve","Mutfakta sıfırdan büyük bir akşam yemeği hazırlamak","Saatlerce iki kişilik oyun oynayıp tatlı rekabet yapmak"]}
  ];

  const SCENARIOS=[
    {t:"🚇 Bakırköy Metrosu'nda İlk Buluşma!",p:"İlk defa İstanbul Bakırköy'e senin için geldim; elimde valizle metro istasyonundan çıkıp turnikelerde seni gördüğüm o ilk saniyede ne oldu? (İlk bakış, ilk söz veya ilk sarılma — devamını yaz!)"},
    {t:"✈️ Havalimanında Beklenen Karşılama",p:"Uçaktan inip kapıdan çıktım, kalabalığın arasında seni arıyorum. Tam o an beni fark ettiğinde ne yaptın ve aramızda geçen ilk cümle ne oldu?"},
    {t:"🌧️ Boğaz'da Ani Sağanak Baskını",p:"Moda sahilinde yürürken bir anda bardaktan boşalırcasına yağmur başladı, şemsiyemiz yok ve ikimiz de sırılsıklam olduk. Sığındığımız o küçük yerde ne yaptık?"},
    {t:"🛒 İlk Ortak Market Alışverişi",p:"Aynı eve çıktığımız ilk hafta 'sadece eksik temel şeyleri alacağız' diye markete girdik ama kasaya geldiğimizde sepet tamamen dolmuştu... Sepetteki en saçma 3 şey neydi ve kasada ne konuştuk?"},
    {t:"🍳 Gece 02:00 Mutfak Macerası",p:"Gece ikide ikimiz de kurt gibi acıktık ama dolapta çok az malzeme var. Mutfağa girip birlikte ortaya çıkardığımız o efsane (ya da facia) gece yemeğinde neler yaşandı?"},
    {t:"⛴️ Vapurda Martı Baskını",p:"Kadıköy–Beşiktaş vapurunda dışarıda oturup çay-simit keyfi yaparken dev bir martı tam elimizdeki simide dalış yaptı... O saniyede kim nasıl tepki verdi?"},
    {t:"🚗 İstanbul Trafiğinde Mahsur Kaldık",p:"Akşam yemeğine yetişmeye çalışırken köprü trafiğinde 1 saat kıpırdamadan kaldık. Radyoda bizim şarkı çalmaya başladı... Arabanın içinde o 1 saati nasıl efsaneye çevirdik?"},
    {t:"🎬 Sinemada Yanlış Salon!",p:"Biletleri kontrol etmeden karanlık sinema salonuna daldık, mısırları açtık ama perde açıldığında hiç beklemediğimiz bambaşka bir film başladı... Çıktık mı, yoksa sonuna kadar izleyip dalga mı geçtik?"},
    {t:"🏨 İlk Ortak Tatilde Oda Karışıklığı",p:"Tatil için otele vardık ama resepsiyon rezervasyonu karıştırmış; elimizde bavullarla lobide kaldık. O krizi birlikte nasıl komik bir anıya dönüştürdük?"},
    {t:"🕯️ Evde Elektrikler Kesildi",p:"Akşam tam en heyecanlı yerde evin elektrikleri kesildi, internet de gitti. Mumları yakıp salonda oturduk; o gece sabaha kadar ne konuştuk veya ne oynadık?"},
    {t:"🎂 Doğum Günü Sürprizi Az Kalsın Patlıyordu!",p:"Birimiz diğerine gizlice doğum günü sürprizi hazırlarken kargocu yanlış zamanda kapıyı çaldı! Sürprizi kurtarmak için uydurulan o absürt bahane neydi?"},
    {t:"📚 İkinci El Kitapçı Keşfi",p:"Yağmurlu bir günde dar bir sokaktaki eski sahafa girdik. Bir kitabın arasından 1995 tarihli eski bir not düştü... O notta ne yazıyordu ve ne yaptık?"},
    {t:"🗺️ Tokyo Metrosunda Kaybolduk!",p:"Yıllar sonra gerçekten Tokyo'ya gittik, Shinjuku istasyonunda yanlış trene bindik ve kapılar kapandığında ikimiz de haritaya bakıp gülmeye başladık... İlk indiğimiz durakta ne yaptık?"},
    {t:"🐱 Missy & Kont'un Büyük Kaçışı!",p:"Gelecek evimizde akşam film izlerken Missy ile Kont mutfak kapısını açıp sofradaki her şeyi ele geçirdi... İkisini yakalamaya çalışırken evde neler oldu?"},
    {t:"🛋️ İlk Evimizin Mobilya Kurulumu",p:"Yeni evimiz için aldığımız dev kitaplığın kutusunu açtık, içinden 200 vida ve anlaşılmaz bir kılavuz çıktı. 2 saat sonra ortaya nasıl bir şey çıktı ve ilk kim pes etti?"},
    {t:"🌅 Uzun Yol & Gün Doğumu Molası",p:"Gece yarısı plansızca yola çıktık, sabaha karşı deniz kenarında küçük bir çay bahçesinde durduk. Termostan çay doldururken birbirimize verdiğimiz o söz neydi?"},
    {t:"🍽️ Aileyle İlk Büyük Akşam Yemeği",p:"İki tarafın da heyecanlı olduğu ilk büyük aile yemeğinde masanın altından gizlice el ele tutuşup bakıştığımız o komik an nasıl yaşandı?"},
    {t:"🏡 5 Yıl Sonra Kendi Evimizde İlk Sabah",p:"5 yıl sonra kendi evimizde, güneş salona vururken uyandık. Mutfaktan çay kokusu geliyor... O sabahın ilk 10 dakikasını anlat!"}
  ];

  const TABOO_TOPICS=[{"t": "🚇 Bakırköy Metrosu & İlk Buluşma", "traps": ["metro", "valiz", "sarılma", "heyecan"], "bait": "'İstasyondan çıkınca ilk elinde ne vardı, nasıl hissettin?' diye sor!"}, {"t": "☕ Pazar Sabahı Kahvaltısı", "traps": ["çay", "yumurta", "ekmek", "peynir"], "bait": "'Sofrada olmazsa olmaz sıcak içecek ne?' diye tuzak kur!"}, {"t": "🎬 Sinema & Dizi Gecesi", "traps": ["film", "mısır", "ekran", "izlemek"], "bait": "'Karanlık salonda elinde ne yiyorsun?' diye sor!"}, {"t": "🌧️ İstanbul'da Yağmurlu Gün", "traps": ["yağmur", "şemsiye", "trafik", "ıslanmak"], "bait": "'Dışarı çıkarken eline ne alıyorsun?' diye sıkıştır!"}, {"t": "🐱 Evcil Hayvan / Kedi Bakımı", "traps": ["kedi", "mama", "tüy", "pati"], "bait": "'Sabah seni nasıl uyandırıyor?' diye sor!"}, {"t": "✈️ Tatil Valizi Hazırlama", "traps": ["bavul", "uçak", "deniz", "otel"], "bait": "'Kıyafetleri neyin içine koyuyorsun?' diye tuzak kur!"}, {"t": "🍳 Mutfakta Yemek Yapmak", "traps": ["yemek", "tuz", "ocak", "tava"], "bait": "'Malzemeleri neyin içinde pişiriyorsun?' diye sor!"}, {"t": "🎮 Online Oyun & Rekabet", "traps": ["oyun", "kazanmak", "klavye", "mouse"], "bait": "'Maçta kaybettiğinde neye basıyorsun?' diye sor!"}, {"t": "📱 İnternet & Elektrik Kesintisi", "traps": ["telefon", "şarj", "internet", "karanlık"], "bait": "'Işıklar gidince elin ilk neye gidiyor?' diye sor!"}, {"t": "🎂 Doğum Günü Kutlaması", "traps": ["pasta", "mum", "hediye", "dilek"], "bait": "'Üflemeden önce ne tutuyorsun?' diye tuzak kur!"}, {"t": "⛴️ Boğaz'da Vapur Yolculuğu", "traps": ["vapur", "martı", "simit", "deniz"], "bait": "'Gökyüzündeki kuşlara ne atıyorsun?' diye sor!"}, {"t": "🛒 Süpermarket Alışverişi", "traps": ["sepet", "kasa", "para", "çikolata"], "bait": "'Ödemeyi nerede yapıyorsun?' diye sor!"}, {"t": "🚗 Uzun Araba Yolculuğu", "traps": ["araba", "yol", "müzik", "mola"], "bait": "'Sıkılmamak için içeride ne açıyorsun?' diye sor!"}, {"t": "🏡 Hayalimizdeki Gelecek Evi", "traps": ["ev", "salon", "balkon", "oda"], "bait": "'Akşamları oturup çay içtiğimiz yer neresi?' diye sor!"}, {"t": "🏥 Hastane & Doktor Ziyareti", "traps": ["doktor", "ilaç", "iğne", "hasta"], "bait": "'Muayene bitince eczaneden ne alıyorsun?' diye sor!"}, {"t": "📚 Sınav Haftası & Ders Çalışma", "traps": ["sınav", "kitap", "kahve", "uyku"], "bait": "'Gece ayakta kalmak için ne içiyorsun?' diye sor!"}, {"t": "🏖️ Yaz Tatili & Plaj Günü", "traps": ["güneş", "kum", "havlu", "yüzmek"], "bait": "'Sudan çıkınca neye sarınıyorsun?' diye sor!"}, {"t": "❄️ Karlı Kış Günü", "traps": ["kar", "soğuk", "mont", "kardan adam"], "bait": "'Dışarı çıkarken üstüne kalın ne giyiyorsun?' diye sor!"}, {"t": "💍 Düğün & Kına Gecesi", "traps": ["gelin", "damat", "dans", "takı"], "bait": "'Müzik başlayınca pistte ne yapılıyor?' diye sor!"}, {"t": "🍕 Gece 02:00 Yemek Siparişi", "traps": ["pizza", "kurye", "açlık", "sipariş"], "bait": "'Kapıyı çalıp sıcak kutuyu getiren kim?' diye sor!"}, {"t": "🎸 Canlı Konser & Festival", "traps": ["şarkı", "sahne", "kalabalık", "alkış"], "bait": "'Sanatçı nerede durup söylüyor?' diye sor!"}, {"t": "🏋️ Spor Salonuna Yazılmak", "traps": ["spor", "ağırlık", "ter", "koşu"], "bait": "'İlk gün en çok hangi alette yoruluyorsun?' diye sor!"}, {"t": "💈 Kuaför / Berber Koltuğu", "traps": ["saç", "makas", "ayna", "boya"], "bait": "'Kesilirken karşıda neye bakıyorsun?' diye sor!"}, {"t": "🏕️ Ormanda Çadır Kampı", "traps": ["çadır", "ateş", "orman", "uyku tulumu"], "bait": "'Gece ısınmak için ortada ne yakıyorsun?' diye sor!"}, {"t": "🏫 Lise Yılları & Okul Anıları", "traps": ["öğretmen", "tahta", "teneffüs", "zil"], "bait": "'Dersin bittiğini nereden anlıyorsun?' diye sor!"}, {"t": "☕ Kafe'de İlk Randevu", "traps": ["kahve", "masa", "hesap", "sohbet"], "bait": "'Kalkarken garsondan ne istiyorsun?' diye sor!"}, {"t": "📦 Kargo Beklemek", "traps": ["kargo", "kutu", "kapı", "teslimat"], "bait": "'Zil çalınca eline ne veriyorlar?' diye sor!"}, {"t": "🧹 Bayram & Bahar Temizliği", "traps": ["süpürge", "toz", "cam", "halı"], "bait": "'Yerleri neyle çekiyorsun?' diye sor!"}, {"t": "🎡 Lunaparkta Bir Akşam", "traps": ["dönme dolap", "korku", "bilet", "hız"], "bait": "'En tepeden şehre bakılan oyuncak hangisi?' diye sor!"}, {"t": "🎨 Müze & Sergi Gezmek", "traps": ["tablo", "resim", "tarih", "fotoğraf"], "bait": "'Duvarlarda asılı duran eserlere ne denir?' diye sor!"}, {"t": "🚂 Doğu Ekspresi Tren Yolculuğu", "traps": ["tren", "pencere", "vagon", "ray"], "bait": "'Dışarıdaki kar manzarasına nereden bakıyorsun?' diye sor!"}, {"t": "📱 Sosyal Medya & Story Atmak", "traps": ["beğeni", "yorum", "takip", "fotoğraf"], "bait": "'Paylaşım yapınca insanlar altına ne yazıyor?' diye sor!"}, {"t": "🍰 Tatlı Krizine Girmek", "traps": ["şeker", "çikolata", "dondurma", "baklava"], "bait": "'Canın en çok hangi kakaolu şeyi çekiyor?' diye sor!"}, {"t": "🛫 Yurt Dışına Çıkmak (Tokyo/Roma)", "traps": ["pasaport", "vize", "uçak", "dil"], "bait": "'Havalimanı kontrolünde polise hangi defteri gösteriyorsun?' diye sor!"}, {"t": "📺 Eski Türk Dizileri & Nostalji", "traps": ["dizi", "bölüm", "televizyon", "reklam"], "bait": "'En heyecanlı yerde araya ne giriyor?' diye sor!"}, {"t": "🛌 Pazartesi Sabahı Uyanmak", "traps": ["alarm", "yatak", "uyku", "iş"], "bait": "'Seni sabah 7'de çalıp uyandıran ne?' diye sor!"}, {"t": "🎁 Yılbaşı Gecesi & Tombala", "traps": ["yılbaşı", "ağaç", "hediye", "sayı"], "bait": "'Kartonun üstüne çekilen neyi kapatıyorsun?' diye sor!"}, {"t": "🚲 Sahilde Bisiklet Sürmek", "traps": ["bisiklet", "pedal", "rüzgar", "deniz"], "bait": "'İlerlemek için ayağınla neyi çeviriyorsun?' diye sor!"}, {"t": "📸 Fotoğraf Çekimi & Poz Vermek", "traps": ["kamera", "gülümse", "ışık", "poz"], "bait": "'Çekim anında yüzünle ne yapıyorsun?' diye sor!"}, {"t": "🪴 Evde Bitki & Çiçek Bakımı", "traps": ["saksı", "su", "toprak", "yaprak"], "bait": "'Kurumasın diye haftada bir ne döküyorsun?' diye sor!"}];

  const TABOO_PENALTIES=[
    "😂 Ceza: Sonraki turda her cümlenin sonuna 'efendim' ekle!",
    "🎭 Ceza: 10 saniye boyunca robot sesiyle konuş!",
    "💖 Ceza: Karşı tarafa hemen 1 içten iltifat et!",
    "🕵️ Ceza: Bir sonraki anlatımda 'şey' kelimesini de kullanma!"
  ];

  const STORY_THEMES=["🚇 Bakırköy Metrosu'nda Başlayan Gizli Ajan Macerası", "🏝️ Issız Adada Tek Çaydanlıkla Hayatta Kalma", "🚀 Mars'ta Açılan İlk Türk Çay Bahçesi", "🐱 Gece Yarısı Konuşmaya Başlayan Missy & Kont'un Büyük Planı", "🏰 1467'de Şatoda Kaybolan Altın Yüzüğün Sırrı", "✈️ Yanlış Uçağa Binip Tokyo'ya İndik", "🍳 Gece 02:00'de Başlayan ve İtfaiyeyle Biten Romantik Yemek", "🕰️ Zaman Makinesini Yanlışlıkla 1999'a Ayarladık", "🎬 Korku Filminin İçine Işınlanan Çift", "⛴️ Boğaz Vapurunda Martıların Büyük İsyanı", "🛒 Gece Yarısı Süpermarkette Kilitli Kaldık", "🎩 Dünyanın En Beceriksiz İki Hırsızının Müze Soygunu", "🌧️ Şemsiyesiz Yağmurda Sığındığımız Gizemli Sahaf", "🏡 5 Yıl Sonra Yeni Evimizin Gizli Bodrum Kapısı"];
  const FIBBAGE_QS=[["Bir ahtapotun vücudunda toplam kaç adet beyin (1 merkez + kollardaki mini beyinler) bulunur?", "9"], ["Eyfel Kulesi yazın sıcak havalarda genleşme yüzünden kışa göre yaklaşık kaç santimetre uzar?", "15 cm"], ["Dünyanın en uzun süren ve 335 yıl boyunca tek bir kurşun bile atılmadan biten savaşı kaç yılında barışla sonuçlandı?", "1986"], ["Bir insan ömrü boyunca ortalama kaç yılını sadece uyuyarak geçirir?", "26 yıl"], ["Jüpiter gezegeninde bir gün (kendi ekseni etrafında dönüş) yaklaşık kaç saat sürer?", "10 saat"], ["Bir zürafanın dili ortalama kaç santimetre uzunluğundadır?", "45 cm"], ["Büyük bir karınca süper kolonisi ortalama kaç milyon karıncaya kadar çıkabilir?", "300 milyon"], ["Tarihteki en kısa savaş (İngiltere - Zanzibar, 1896) tam olarak kaç dakika sürmüştür?", "38 dakika"], ["Orta boy bir kümülüs bulutunun ortalama ağırlığı yaklaşık kaç tondur?", "500 ton"], ["İnsan vücudundaki tüm kan damarları uç uca eklense yaklaşık kaç bin kilometre eder?", "100 bin km"], ["Bir salyangoz kesintisiz en fazla kaç yıl boyunca uyuyabilir?", "3 yıl"], ["Satrançta sadece ilk 4 hamleden sonra oluşabilecek olası tahta dizilimi sayısı yaklaşık kaç milyardır?", "318 milyar"], ["Bir çita 0'dan 100 km/s hıza kaç saniyede çıkabilir?", "3 saniye"], ["Dünyanın en derin noktası Mariana Çukuru'nun derinliği yaklaşık kaç metredir?", "10.984 metre"], ["Bir mavi balinanın kalbi ortalama kaç kilogram ağırlığındadır?", "180 kg"], ["Bir insanın burnu bilimsel araştırmalara göre yaklaşık kaç farklı kokuyu ayırt edebilir?", "1 trilyon"], ["Venüs gezegeninde bir gün, Dünya günü cinsinden yaklaşık kaç gün sürer?", "243 gün"], ["Bir arı sadece 1 kilogram bal üretebilmek için yaklaşık kaç milyon çiçeğe konmak zorundadır?", "4 milyon"], ["İnsan beyninde saniyede ortalama kaç bin kimyasal reaksiyon gerçekleşir?", "100 bin"], ["Dünyanın en uzun kesintisiz trafik sıkışıklığı (2010, Çin) kaç gün sürmüştür?", "12 gün"], ["Bir denizatı günde ortalama kaç adet küçük karides yiyebilir?", "3.000"], ["Tarihte kaydedilen en uzun hıçkırık krizi (Charles Osborne) tam kaç yıl sürmüştür?", "68 yıl"], ["Bir deve susuz kaldığında tek seferde yaklaşık kaç litre su içebilir?", "135 litre"], ["Dünya'dan Ay'a saatte 100 km hızla giden bir arabayla hiç durmadan gitmek kaç ay sürerdi?", "5 ay"], ["Bir insan gözünün çözünürlüğü kamera cinsinden yaklaşık kaç megapiksel olarak hesaplanır?", "576 megapiksel"], ["Bir şimşek çaktığında sıcaklığı yaklaşık kaç derece santigrata ulaşır?", "30.000 derece"], ["Antarktika'daki buz tabakasının en kalın noktası yaklaşık kaç kilometredir?", "4,8 km"], ["Bir köpekbalığı ömrü boyunca yaklaşık kaç adet diş döküp yenisini çıkarır?", "30.000"], ["Güneş'in içine yaklaşık kaç adet Dünya sığabilir?", "1,3 milyon"], ["Bir insan ömrü boyunca ortalama kaç bin litre tükürük üretir?", "25 bin litre"], ["1932 yılında Avustralya ordusu makineli tüfeklerle hangi hayvana karşı savaş açıp yenilmiştir?", "Emu kuşu"], ["1800'lerin başında ABD'de ketçap ilk olarak ne olarak satılıyordu?", "İshal ilacı"], ["İsviçre'de sosyal hayvan olduğu için yasalar gereği tek başına beslenmesi yasak olan hayvan hangisidir?", "Gine domuzu"], ["Antik Roma'da insanlar dişlerini beyazlatmak ve ağız çalkalamak için hangi tuhaf sıvıyı kullanırdı?", "İdrar"], ["Fransa'da 1954'te çıkarılan bir belediye yasasına göre Châteauneuf-du-Pape kasabasına neyin inmesi hâlâ yasaktır?", "UFO (Uçan daire)"], ["Orta Çağ Avrupa'sında fareler veya domuzlar suç işlediğinde onlara ne yapılırdı?", "Avukat tutup mahkemede yargılanırdı"], ["Napolyon Bonapart bir av partisinde hangi hayvan sürüsünün saldırısına uğrayıp arabasına kaçmıştır?", "Tavşan sürüsü"], ["1904 Olimpiyatları'nda maratonu 1. bitiren Fred Lorz'un diskalifiye edilme sebebi neydi?", "Yolun yarısını arabayla gitmesi"], ["Antik Mısır'da firavunlar sinekleri kendilerinden uzak tutmak için kölelerin vücuduna ne sürdürürdü?", "Bal"], ["İngiltere'de Parlamento binasının içinde yasalar gereği yapılması teknik olarak yasak olan şey nedir?", "Ölmek"], ["19. yüzyılda Viktorya döneminde insanlar partilerde hangi meyveyi zenginlik göstergesi olarak kiralayıp kolunda gezdirirdi?", "Ananas"], ["Roma İmparatoru Caligula'nın konsül (senatör) yapmaya çalıştığı en sevdiği varlık neydi?", "Atı Incitatus"], ["1997 yılında Alaska'daki Talkeetna kasabasının belediye başkanı seçilen ve 20 yıl görev yapan kimdi?", "Stubbs adlı bir kedi"], ["Japonya'da 17. yüzyılda samurayların kılıç keskinliğini test etmek için yasal sayılan 'Tsujigiri' neydi?", "Yoldan geçen yabancıda denemek"], ["1960'larda CIA'in Sovyetleri dinlemek için 20 milyon dolar harcayıp eğittiği ama ilk görevde araba çarpan casus hayvan neydi?", "Kedi (Acoustic Kitty)"], ["Singapur'da 1992'den beri tıbbi gerekçe dışında satılması ve ithal edilmesi yasak olan gündelik şey nedir?", "Sakız"], ["Venedik'te 1600'lerde veba doktorlarının taktığı uzun gagalı maskelerin içi neyle doldurulurdu?", "Kuru çiçek ve baharat"], ["1912'de Fransız terzi Franz Reichelt, kendi diktiği hangi icadı Eyfel Kulesi'nden atlayarak test etmeye çalışmıştır?", "Paraşüt ceket"], ["İtalya'nın Eraclea şehrinde plajda yapılması belediye kararıyla yasaklanan çocuk aktivitesi nedir?", "Kumdan kale yapmak"], ["Antik Yunan'da birine elma atmak ne anlama gelirdi?", "Evlenme teklifi"], ["1830'larda İngiltere'de trenlerin hızı 50 km'yi geçince bazı doktorlar kadın yolcuların başına ne geleceğini iddia etmişti?", "Rahimlerinin yerinden fırlayacağını"], ["1977'de uzaya gönderilen Voyager Altın Plağı'na Dünya'dan hangi tuhaf romantik kayıt da eklenmiştir?", "Bir kadının aşıkken beyin dalgaları"], ["Osmanlı'da 17. yüzyılda IV. Murad döneminde gece sokakta ne olmadan dışarı çıkmak yasaktı?", "Fener"], ["Kanada'da bir dönem radyo istasyonlarının çaldığı müziklerin en az yüzde kaçının Kanadalı sanatçılara ait olması zorunluydu?", "%35"], ["1908'de Paris'te düzenlenen ilginç bir yarışmada itfaiyeciler neyi kurtarma yarışı yapmıştır?", "Canlı kedileri"], ["1945'te ABD'de başı kesildikten sonra 18 ay daha yaşamaya devam edip ülke turuna çıkarılan hayvan hangisiydi?", "Mike adlı horoz"], ["Danimarka'da 25 yaşına gelip hâlâ evlenmemiş kişilere arkadaşları sokakta ne döker?", "Tarçın"], ["İspanya'da 2000'lerde bir kadın hangi gök cisminin resmi tapusunu noterden kendi üzerine tescil ettirdiğini iddia etmiştir?", "Güneş"], ["Eski Vikingler bulutlu havalarda yönlerini bulmak için 'Güneş Taşı' dedikleri hangi minerali kullanırdı?", "İzlanda kalsiti (Kristal)"], ["1969'da Ay'a inen astronotların ABD gümrük beyan formuna yazdıkları eşya neydi?", "Ay taşı ve Ay tozu"], ["Vombat (Wombat) adlı Avustralyalı hayvanın dışkısı hangi geometrik şekildedir?", "Küp"], ["Uzayda astronotların ağlaması durumunda gözyaşlarına ne olur?", "Yüzlerinde su topu gibi birikir"], ["Su aygırlarının güneşten korunmak için derilerinden salgıladığı ter hangi renktedir?", "Pembe / Kırmızı"], ["Muz botanik bilimine göre bir 'üzümsü meyve' (berry) iken, hangisi botanik olarak berry DEĞİLDİR?", "Çilek"], ["Köpekbalıkları Dünya'da hangi dev kara canlısından (veya bitkiden) bile daha uzun süredir yaşamaktadır?", "Ağaçlardan"], ["İnsan DNA'sı yaklaşık yüzde kaç oranında bir muzun DNA'sıyla ortak genlere sahiptir?", "%60"], ["Kutup ayılarının tüyleri aslında beyaz değildir; derileri hangi renktedir?", "Siyah"], ["Bir karidesin kalbi vücudunun tam olarak neresinde bulunur?", "Kafasında"], ["Dünyada hem uçabilen hem de geriye doğru uçabilen tek kuş türü hangisidir?", "Sinek kuşu"], ["İnsan vücudunda doğduğumuz andan ölene kadar neredeyse hiç büyümeden aynı boyutta kalan kısım hangisidir?", "Göz korneası"], ["Flamingolar doğduklarında aslında hangi renkte olurlar?", "Gri / Beyaz"], ["Kelebekler tat alma duyularını vücutlarının hangi bölgesinde taşır?", "Ayaklarında"], ["Bal bozulmadan binlerce yıl dayanabilir; bunun ana sebebi nedir?", "Çok düşük nemi ve asidik yapısı"], ["Satürn ve Jüpiter gezegenlerinin atmosferinde yağmur olarak ne yağdığı tahmin edilmektedir?", "Elmas"], ["Deniz samurları uyurken akıntıyla birbirlerinden ayrılmamak için ne yaparlar?", "El ele tutuşurlar"], ["İnsan midesindeki asit hangi metal nesneyi bile eritebilecek kadar güçlüdür?", "Jilet bıçağını"], ["Bir devekuşunun gözü, kendi vücudundaki hangi organından daha büyüktür?", "Beyninden"], ["Koalaların parmak izleri, hangi canlının parmak izleriyle mikroskop altında bile karıştırılacak kadar aynıdır?", "İnsan"], ["Yunuslar okyanusta birbirlerini çağırmak için ne kullanırlar?", "Kendilerine özel ıslık isimleri"], ["Kediler hangi tadı biyolojik olarak hiç algılayamazlar?", "Tatlı (Şekerli)"], ["Bir insan uzayda korumasız kalırsa donmadan önce vücudundaki suya ne olur?", "Kaynamaya başlar"], ["Tardigrad (Su Ayısı) adlı mikroskobik canlı hangisinde bile hayatta kalabilir?", "Uzay boşluğunda"], ["Zürafaların boynunda kaç adet kemik (omur) bulunur?", "7 (İnsanla aynı)"], ["Kargalar kendilerine kötülük yapan bir insanın yüzünü yaklaşık kaç yıl unutmaz ve diğer kargalara anlatır?", "Ömür boyu (5-17 yıl)"], ["Bir elmanın hacminin yaklaşık yüzde kaçı aslında sadece havadır?", "%25"], ["Penguenler eşlerine evlenme teklifi etmek için onlara ne hediye ederler?", "En düzgün çakıl taşını"], ["İnsan vücudundaki ağırlığına oranla en güçlü basıncı uygulayan kas hangisidir?", "Çene kası (Masseter)"], ["Ahtapotların kanı demir yerine bakır içerdiği için hangi renktedir?", "Mavi"], ["Güneş'ten çıkan bir fotonun Güneş'in çekirdeğinden yüzeyine ulaşması yaklaşık kaç yıl sürer?", "100 bin yıl"], ["Karıncalar günde ortalama kaç kez, kaç dakikalık mikro uykulara dalarlar?", "250 kez, 1 dakikalık"], ["Japonca 'Tsundoku' kelimesi hangi çok tanıdık alışkanlığı anlatır?", "Kitap alıp okumadan üst üste yığmak"], ["Almanca 'Backpfeifengesicht' kelimesinin tam Türkçe anlamı nedir?", "Tokatlık surat"], ["Norveç'in kuzeyindeki Svalbard adasında soğuk yüzünden yasalarla yasaklanan şey nedir?", "Ölmek / Gömülmek"], ["Dünyada en fazla zaman dilimine (12 farklı saat dilimi) sahip ülke hangisidir?", "Fransa"], ["Kanada'nın toplam yüzölçümünde, dünyanın geri kalanındaki tüm ülkelerin toplamından daha fazla bulunan şey nedir?", "Göl sayısı"], ["İzlanda'da nüfusun azlığı yüzünden geliştirilen flört uygulaması ne işe yarar?", "Telefonları tokuşturup akrabalık testi yapar"], ["Japonya'da bir tren şirketi, treni sadece 20 saniye erken kalktığında ne yapmıştır?", "Resmi özür açıklaması yayınlamıştır"], ["Dünyanın en kısa ticari uçak seferi (İskoçya'daki iki ada arası) kaç dakika sürer?", "1,5 dakika (90 saniye)"], ["İsveç'te 1996'da bir çift yeni doğan oğullarına protesto amacıyla hangi garip ismi koymaya çalışmıştır?", "Brfxxccxxmnpcccclllmmnprxvclmnckssqlbb11116"], ["Bhutan Krallığı, ülkenin başarısını Gayri Safi Milli Hasıla yerine hangi resmi endeksle ölçer?", "Gayri Safi Milli Mutluluk"], ["Rusya'nın toplam yüzölçümü, Güneş Sistemi'ndeki hangi cüce gezegenin toplam yüzey alanından daha büyüktür?", "Plüton"], ["İskoçya'nın resmi ulusal hayvanı hangisidir?", "Tek boynuzlu at (Unicorn)"], ["Japonya'da 'Kuchisabishii' kelimesi tam olarak neyi ifade eder?", "Aç değilken ağzı yalnız hissettiği için yemek yemek"], ["Oxford Üniversitesi hangi kadim uygarlığın imparatorluğundan bile daha eskidir?", "Aztek İmparatorluğu"], ["Avustralya kıtası her yıl tektonik hareketle kuzeye doğru yaklaşık kaç santimetre kaymaktadır?", "7 cm"], ["İspanyolca 'Sobremesa' kelimesi yemekten sonraki hangi güzel anı anlatır?", "Sofradan kalkmadan uzun uzun sohbet etmek"], ["Finlandiya'da nüfustan neredeyse daha fazla olan (yaklaşık 3 milyon adet) yapı hangisidir?", "Sauna"], ["Dünyanın en eski kesintisiz hizmet veren oteli (Nishiyama Onsen Keiunkan, Japonya) hangi yılda açılmıştır?", "MS 705"], ["İngilizce 'Hippopotomonstrosesquippedaliophobia' kelimesi ironik biçimde ne korkusudur?", "Uzun kelimelerden korkma"], ["Japonya'daki Okunoshima adası tamamen hangi sevimli hayvanlarla doludur?", "Tavşanlar"], ["Meksika'da 'Xoloitzcuintli' olarak bilinen antik canlı nedir?", "Tüysüz köpek ırkı"], ["Güney Kore'de 14 Nisan 'Kara Gün'de (Black Day) sevgilisi olmayanlar toplanıp ne yerler?", "Siyah soslu erişte"], ["Almanca 'Kummerspeck' kelimesi kelimesi kelimesine 'üzüntü pastırması' demektir; anlamı nedir?", "Üzüntüden yemek yiyip alınan kilolar"], ["Brezilya'daki Ilha da Queimada Grande adasına sivillerin girmesi neden kesinlikle yasaktır?", "Metrekareye düşen zehirli yılan yoğunluğu"], ["Yeni Zelanda'da koyun sayısı insan nüfusunun yaklaşık kaç katıdır?", "5 katı"], ["Tayland'ın başkenti Bangkok'un resmi törensel adı toplam kaç harften oluşur?", "168 harf"], ["Japonya'da 'Inemuri' geleneği iş yerinde veya metroda ne yapmanın saygı göstergesi sayılmasıdır?", "Çok çalışmaktan yorgun düşüp kestirmek"], ["Avrupa'da hiç sivrisinek bulunmayan tek ülke hangisidir?", "İzlanda"], ["Dünyanın en büyük çölü (kutup çölleri dahil) hangisidir?", "Antarktika"], ["İtalyanca 'Gattara' kelimesi hangi özel kişiyi tanımlamak için kullanılır?", "Sokak kedilerine bakan kedi teyzesi"]];
  const CATAPULT_CATS=[{"t": "💄 Makyaj & Kozmetik Malzemeleri", "ex": "rimel, allık, ruj, kapatıcı..."}, {"t": "🍳 Türk Kahvaltısı Sofrası", "ex": "menemen, zeytin, simit, bal..."}, {"t": "🏙️ İstanbul Semtleri & İlçeleri", "ex": "bakırköy, kadıköy, moda, beşiktaş..."}, {"t": "🐾 Hayvanlar Alemi", "ex": "kedi, penguen, zürafa, ahtapot..."}, {"t": "🍰 Tatlılar & Pastalar", "ex": "baklava, tiramisu, sütlaç, waffle..."}, {"t": "👕 Kıyafet & Aksesuar", "ex": "kazak, trençkot, kolye, çizme..."}, {"t": "🍽️ Mutfak Eşyaları & Gereçleri", "ex": "tava, kepçe, süzgeç, çaydanlık..."}, {"t": "🌍 Dünya Ülkeleri", "ex": "japonya, italya, norveç, brezilya..."}, {"t": "🍎 Meyve & Sebzeler", "ex": "çilek, avokado, mandalina, enginar..."}, {"t": "🎬 Dizi & Film Kavramları", "ex": "gerilim, komedi, bilimkurgu, sahne..."}, {"t": "🛋️ Ev Eşyaları & Mobilyalar", "ex": "koltuk, abajur, kitaplık, perde..."}, {"t": "🏖️ Yaz Tatili & Plaj Eşyaları", "ex": "şemsiye, güneş kremi, havlu, gözlük..."}, {"t": "🎸 Müzik Aletleri", "ex": "keman, piyano, gitar, bateri..."}, {"t": "🩺 Meslekler", "ex": "mimar, hemşire, avukat, kaptan..."}, {"t": "🚗 Türkiye Şehirleri", "ex": "van, izmir, eskişehir, mardin..."}, {"t": "☕ İçecekler (Sıcak & Soğuk)", "ex": "çay, limonata, sahlep, espresso..."}];
  const MP_WORDLE_WORDS=["ABİDE", "ACABA", "ACEMİ", "ACILI", "ADALE", "ADRES", "AFYON", "AHLAK", "AHŞAP", "AKICI", "AKREP", "AKŞAM", "ALARM", "ALBÜM", "ALKOL", "ALMAN", "ALTIN", "ALÇAK", "AMBAR", "AMPUL", "ANCAK", "ANKET", "ANLAM", "ANTİK", "APART", "ARABA", "ARAMA", "ARAZİ", "ARIZA", "ARMUT", "ARŞİV", "ASKER", "ASLAN", "ASTAR", "ATLAS", "ATLET", "AVİZE", "AYDIN", "AYLIK", "AYRAN", "AYRIM", "AŞAMA", "AŞURE", "BACAK", "BADEM", "BAGAJ", "BAHAR", "BAHÇE", "BAHİS", "BAKIM", "BAKIR", "BAKIŞ", "BAKLA", "BALIK", "BALON", "BALTA", "BAMYA", "BANKA", "BANYO", "BARAJ", "BARIŞ", "BARUT", "BASIK", "BASIN", "BASKI", "BATAK", "BAVUL", "BAYAN", "BAYAT", "BAYIR", "BEBEK", "BEDEL", "BEDEN", "BEKAR", "BEKÇİ", "BELGE", "BELKİ", "BELLİ", "BENCE", "BESTE", "BESİN", "BEYAZ", "BEYİN", "BEŞİK", "BLOKE", "BOMBA", "BORSA", "BOYUT", "BOZUK", "BUGÜN", "BUHAR", "BUKET", "BULUT", "BURUN", "BUTİK", "BUÇUK", "BÖCEK", "BÖLGE", "BÖLÜM", "BÖREK", "BÜTÜN", "BÜYÜK", "BİBER", "BİDON", "BİLEK", "BİLET", "BİLGİ", "BİLİM", "BİNİŞ", "BİREY", "BİRİM", "BİTKİ", "BİTİŞ", "BİÇİM", "CADDE", "CANLI", "CEBİR", "CEKET", "CEMRE", "CESET", "CESUR", "CEVAP", "CEVİZ", "CEZVE", "CÜMLE", "CİDDİ", "CİHAZ", "CİVAR", "DAKİK", "DALGA", "DALIŞ", "DAMAK", "DAMAR", "DAMAT", "DAMGA", "DAMLA", "DARBE", "DAVET", "DAVUL", "DAYAK", "DAİMA", "DAİRE", "DEKOR", "DELİK", "DEMET", "DEMİR", "DENEY", "DENGE", "DENİZ", "DERGİ", "DERYA", "DERİN", "DESEN", "DESTE", "DETAY", "DEVAM", "DEVRE", "DEVİR", "DEĞER", "DEĞİL", "DOKUZ", "DOLAP", "DOLGU", "DOLMA", "DOMUZ", "DONMA", "DONUK", "DOSYA", "DOYUM", "DOĞAL", "DOĞAN", "DOĞMA", "DOĞRU", "DOĞUM", "DOĞUŞ", "DUDAK", "DUMAN", "DURAK", "DURMA", "DURUM", "DURUŞ", "DUVAK", "DUVAR", "DUYAR", "DUYGU", "DUYMA", "DUYUM", "DÖKÜM", "DÖNEM", "DÖNER", "DÖNME", "DÖNÜŞ", "DÖVME", "DÖVİZ", "DÖŞEK", "DÜMEN", "DÜNYA", "DÜNÜR", "DÜRÜM", "DÜZEN", "DÜZEY", "DÜĞME", "DÜĞÜM", "DÜĞÜN", "DÜŞES", "DÜŞME", "DÜŞÜK", "DÜŞÜN", "DÜŞÜŞ", "DİKEN", "DİKEY", "DİLEK", "DİLİM", "DİNAR", "DİREK", "DİREN", "DİSKO", "DİVAN", "DİYAR", "DİYET", "DİZEL", "DİZİN", "DİŞÇİ", "EBEDİ", "EFKAR", "EGZOZ", "EKLEM", "EKMEK", "EKRAN", "EKSEN", "EKSİK", "ELBET", "ELDEN", "ELEME", "ELMAS", "EMLAK", "EMSAL", "EMZİK", "ENDER", "ENFES", "ENGEL", "ENGİN", "ENKAZ", "ENLEM", "ERDEM", "ERGEN", "ERGİN", "ERKAN", "ERKEK", "ERKEN", "ERMEK", "ERZAK", "ERİME", "ESANS", "ESKİZ", "ESMEK", "ESMER", "ESNAF", "ESNEK", "ESPRİ", "ESRAR", "ESTET", "ETKEN", "ETKİN", "ETLİK", "ETMEK", "ETMEN", "ETRAF", "EVLAT", "EVLİK", "EVRAK", "EVREN", "EVRİM", "EVVEL", "EYVAH", "EZBER", "EZELİ", "EZMEK", "EŞARP", "EŞKAL", "EŞLİK", "EŞSİZ", "FACİA", "FAHRİ", "FAKAT", "FAKİR", "FALAN", "FALCI", "FALEZ", "FALSO", "FANTA", "FANUS", "FARAŞ", "FASIL", "FATİH", "FAUNA", "FAYDA", "FAZLA", "FENER", "FERAH", "FERDİ", "FESAT", "FETVA", "FETİH", "FIKIH", "FIKRA", "FIRIN", "FIRKA", "FIRÇA", "FITIK", "FLAMA", "FLORA", "FLÖRT", "FOKUS", "FOLYO", "FONDA", "FONDÜ", "FORMA", "FORSA", "FORTE", "FORUM", "FOSİL", "FRANK", "FRENK", "FRESK", "FUAYE", "FULAR", "FULYA", "FUNDA", "FURYA", "FÜNYE", "FÜSUN", "FÜZEN", "FİBER", "FİDAN", "FİDYE", "FİGÜR", "FİKİR", "FİLAN", "FİLET", "FİLİZ", "FİNAL", "FİNCE", "FİRAR", "FİRMA", "FİSKE", "FİTNE", "FİTİL", "FİYAT", "FİZİK", "FİŞEK", "GAFİL", "GALAT", "GALON", "GALOP", "GALOŞ", "GALİP", "GAMLI", "GAMZE", "GARAJ", "GARİP", "GAVUR", "GAYDA", "GAYET", "GAYRİ", "GAZAP", "GAZEL", "GAZLI", "GAZOZ", "GEDİK", "GELEN", "GELME", "GELİN", "GELİR", "GELİŞ", "GENEL", "GENİZ", "GENİŞ", "GEREK", "GEREÇ", "GERGİ", "GERME", "GERİM", "GERİŞ", "GEYİK", "GEYŞA", "GEZME", "GEZİŞ", "GEÇEN", "GEÇER", "GEÇME", "GEÇİM", "GEÇİT", "GEÇİŞ", "GICIK", "GICIR", "GIDIK", "GIPTA", "GONCA", "GORİL", "GOTİK", "GRİZU", "GUATR", "GUGUK", "GURME", "GURUP", "GURUR", "GUSTO", "GÖBEK", "GÖKÇE", "GÖLET", "GÖLGE", "GÖMME", "GÖMÜŞ", "GÖNEN", "GÖNYE", "GÖNÜL", "GÖREV", "GÖRGÜ", "GÖRME", "GÖRÜŞ", "GÖVDE", "GÖZCÜ", "GÖZDE", "GÖZLÜ", "GÖÇER", "GÖÇME", "GÖĞÜS", "GÜBRE", "GÜDÜK", "GÜFTE", "GÜLEÇ", "GÜLLE", "GÜLME", "GÜLÜŞ", "GÜMÜŞ", "GÜNAH", "GÜNCE", "GÜNDE", "GÜNEY", "GÜNEŞ", "GÜNLÜ", "GÜPÜR", "GÜREŞ", "GÜRUH", "GÜVEN", "GÜVEÇ", "GÜZEL", "GÜÇLÜ", "GÜĞÜM", "GİDER", "GİDON", "GİDİŞ", "GİRDİ", "GİREN", "GİRME", "GİRİŞ", "GİTAR", "GİTME", "GİYME", "GİYSİ", "GİYİM", "GİYİŞ", "GİZEM", "GİZLİ", "HABER", "HACİM", "HADİS", "HAFIZ", "HAFİF", "HAKAN", "HAKEM", "HAKLI", "HAKİM", "HALAT", "HALAY", "HALEF", "HALEN", "HALKA", "HAMAK", "HAMAL", "HAMAM", "HAMLE", "HAMUR", "HANGİ", "HANIM", "HAPİS", "HARAP", "HARBİ", "HAREM", "HARİÇ", "HASAR", "HASAT", "HASIR", "HASTA", "HASİS", "HATAY", "HATIR", "HATTA", "HAVAN", "HAVLU", "HAVUZ", "HAVUÇ", "HAYAL", "HAYAT", "HAYIR", "HAYLİ", "HAYTA", "HAZAR", "HAZIM", "HAZIR", "HAZNE", "HAZİN", "HEDEF", "HEDER", "HELAL", "HELVA", "HEMEN", "HEYBE", "HEYET", "HIRKA", "HIZIR", "HIZLI", "HIZMA", "HOKKA", "HOROZ", "HOTEL", "HOŞAF", "HUKUK", "HUMMA", "HUMUS", "HURDA", "HURMA", "HUSUS", "HUZUR", "HÜCRE", "HÜCUM", "HÜNER", "HÜZÜN", "HİCAP", "HİCAZ", "HİCİV", "HİLAF", "HİLAL", "HİNDİ", "HİPPİ", "HİSAR", "HİSSE", "HİTAP", "IRGAT", "IRMAK", "ISLAH", "ISLAK", "ISLIK", "ISRAR", "IŞIMA", "JAPON", "JARSE", "JETON", "JOKER", "JOKEY", "JÜPON", "JİLET", "KABAK", "KABAN", "KABLO", "KABUK", "KABUL", "KABUS", "KABZA", "KABİL", "KABİN", "KABİR", "KADEH", "KADEM", "KADER", "KADIN", "KADRO", "KADİM", "KADİR", "KAFES", "KAFUR", "KAFİR", "KAHIR", "KAHVE", "KAHYA", "KAHİN", "KAKAO", "KAKMA", "KALAN", "KALAS", "KALAY", "KALBİ", "KALEM", "KALFA", "KALIK", "KALIM", "KALIN", "KALIP", "KALIT", "KALIŞ", "KALMA", "KALÇA", "KAMER", "KAMIŞ", "KAMUS", "KAMÇI", "KAMİL", "KANAL", "KANAT", "KANCA", "KANIK", "KANIT", "KANIŞ", "KANLI", "KANMA", "KANON", "KANTO", "KANUN", "KAPAK", "KAPAN", "KAPIŞ", "KAPLI", "KAPMA", "KAPUT", "KARAR", "KARGA", "KARGI", "KARGO", "KARIK", "KARIN", "KARIŞ", "KARLI", "KARMA", "KARNE", "KARŞI", "KASAP", "KASEM", "KASET", "KASIK", "KASIM", "KASIR", "KASIT", "KASKO", "KASLI", "KASMA", "KASTİ", "KASİS", "KATAR", "KATIK", "KATIM", "KATIR", "KATKI", "KATLI", "KATMA", "KATİL", "KATİP", "KAVAK", "KAVAL", "KAVGA", "KAVUK", "KAVUN", "KAVİM", "KAVİS", "KAYAK", "KAYAN", "KAYAÇ", "KAYGI", "KAYIK", "KAYIN", "KAYIP", "KAYIT", "KAYIŞ", "KAYMA", "KAYRA", "KAZAK", "KAZAN", "KAZIK", "KAZIM", "KAZMA", "KAÇAK", "KAÇAR", "KAÇIK", "KAÇIŞ", "KAÇMA", "KAĞAN", "KAĞIT", "KAĞNI", "KAİDE", "KAŞAR", "KAŞIK", "KAŞLI", "KAŞİF", "KEBAP", "KEDER", "KEFAL", "KEFEN", "KEFİL", "KEFİR", "KEKİK", "KELAM", "KELEK", "KELEM", "KELEŞ", "KELLE", "KEMAL", "KEMAN", "KEMER", "KEMİK", "KENAR", "KENDİ", "KENET", "KEPEK", "KEPEZ", "KEPÇE", "KEREM", "KERTE", "KERİH", "KERİM", "KERİZ", "KESAT", "KESEK", "KESEN", "KESER", "KESKİ", "KESME", "KESİF", "KESİK", "KESİM", "KESİN", "KESİR", "KESİT", "KESİŞ", "KETEN", "KETON", "KETUM", "KEYFİ", "KEYİF", "KEŞAN", "KEŞKE", "KEŞİF", "KEŞİŞ", "KIBLE", "KIDEM", "KILIF", "KILIK", "KILIŞ", "KILLI", "KILMA", "KIMIZ", "KINIK", "KINLI", "KIPIK", "KIRAN", "KIRAT", "KIRAÇ", "KIRCI", "KIRIK", "KIRIM", "KIRKI", "KIRMA", "KISAS", "KISIK", "KISIM", "KISIR", "KISIT", "KISIŞ", "KISKA", "KISKI", "KISMA", "KISMİ", "KISSA", "KITAL", "KITIK", "KITIR", "KIVAM", "KIYAK", "KIYAM", "KIYAS", "KIYIK", "KIYIM", "KIYIŞ", "KIYMA", "KIZAK", "KIZAN", "KIZIK", "KIZIL", "KIZIŞ", "KIZMA", "KIŞIN", "KIŞLA", "KLAPA", "KLİMA", "KLİPS", "KLİŞE", "KOALA", "KOBAY", "KOBRA", "KOKET", "KOKMA", "KOKOŞ", "KOKUŞ", "KOLAJ", "KOLAN", "KOLAY", "KOLCU", "KOLEJ", "KOLLU", "KOLON", "KOLYE", "KOLİK", "KOMBİ", "KOMUT", "KOMÜN", "KOMİK", "KOMŞU", "KONAK", "KONDU", "KONMA", "KONUK", "KONUM", "KONUT", "KONUŞ", "KONYA", "KONİK", "KOPMA", "KOPUK", "KOPUZ", "KOPUŞ", "KOPYA", "KOPÇA", "KORAL", "KORKU", "KORNA", "KORNO", "KORSE", "KORUK", "KORUN", "KOTON", "KOVAN", "KOVMA", "KOVUK", "KOVUŞ", "KOYAK", "KOYMA", "KOYUN", "KOYUŞ", "KOZAK", "KOZAN", "KOÇAK", "KOÇAN", "KOĞUŞ", "KOŞMA", "KOŞUK", "KOŞUL", "KOŞUM", "KOŞUN", "KRAMP", "KRANK", "KREDİ", "KREMA", "KROKİ", "KROŞE", "KRİKO", "KUBBE", "KUBUR", "KUCAK", "KUDUZ", "KUKLA", "KULAK", "KULAÇ", "KULÜP", "KULİS", "KUMAR", "KUMAŞ", "KUMCU", "KUMLA", "KUMLU", "KUMRU", "KUPLE", "KUPON", "KUPÜR", "KURAK", "KURAL", "KURAM", "KURGU", "KURMA", "KURNA", "KURUL", "KURUM", "KURUT", "KURUŞ", "KURYE", "KUSMA", "KUSUR", "KUTLU", "KUTUP", "KUZEN", "KUZEY", "KUŞAK", "KUŞET", "KUŞKU", "KUŞÇU", "KÖFTE", "KÖHNE", "KÖKEN", "KÖKLÜ", "KÖMÜR", "KÖPEK", "KÖPRÜ", "KÖPÜK", "KÖRPE", "KÖRÜK", "KÖSEM", "KÖTEK", "KÖYLÜ", "KÖÇEK", "KÖŞEK", "KÜBİK", "KÜFLÜ", "KÜFÜR", "KÜKRE", "KÜLAH", "KÜLEK", "KÜLLÜ", "KÜLLİ", "KÜLOT", "KÜLÇE", "KÜMES", "KÜNDE", "KÜNYE", "KÜREK", "KÜRSÜ", "KÜSKÜ", "KÜSME", "KÜSPE", "KÜSUR", "KÜTLE", "KÜTLÜ", "KÜTÜK", "KÜVET", "KÜÇÜK", "KİBAR", "KİBİR", "KİLER", "KİLLİ", "KİLİM", "KİLİS", "KİLİT", "KİMSE", "KİMYA", "KİNCİ", "KİNLİ", "KİNİN", "KİRAZ", "KİREÇ", "KİRLİ", "KİRPİ", "KİRVE", "KİRİL", "KİRİŞ", "KİTAP", "KİTLE", "KİTİN", "LADEN", "LADES", "LADİN", "LAFIZ", "LAGÜN", "LAHZA", "LAHİT", "LAKAP", "LAKİN", "LAMBA", "LANET", "LANSE", "LARVA", "LATİF", "LATİN", "LAVAJ", "LAVAŞ", "LAVTA", "LAVUK", "LAYIK", "LAZCA", "LAZER", "LAZIM", "LAÇKA", "LAĞIM", "LEHÇE", "LEHİM", "LENFA", "LENTO", "LEPRA", "LEVHA", "LEVYE", "LEYDİ", "LEZİZ", "LEĞEN", "LOBUT", "LODOS", "LOGOS", "LOJİK", "LOKAL", "LOKMA", "LOKUM", "LONCA", "LOTUS", "LOŞÇA", "LÜFER", "LÜGAT", "LÜMEN", "LÜTUF", "LÜZUM", "LİBAS", "LİBRE", "LİDER", "LİFLİ", "LİKEN", "LİKÖR", "LİKİT", "LİMAN", "LİMBO", "LİMON", "LİMİT", "LİPİT", "LİRET", "LİRİK", "LİSAN", "LİSTE", "LİTRE", "LİVAR", "LİZOL", "MABET", "MABUT", "MACAR", "MACUN", "MADAM", "MADDE", "MADDİ", "MADEM", "MADEN", "MAFYA", "MAFİŞ", "MAGMA", "MAHAL", "MAHFİ", "MAHUR", "MAHUT", "MAHYA", "MAHİR", "MAJÖR", "MAKAK", "MAKAM", "MAKAS", "MAKAT", "MAKET", "MAKRO", "MAKSİ", "MAKUL", "MAKUS", "MALAK", "MALCA", "MALEN", "MALUL", "MALUM", "MALİK", "MAMAK", "MAMBO", "MAMUL", "MAMUR", "MAMUT", "MANAS", "MANAT", "MANAV", "MANCA", "MANDA", "MANEJ", "MANEN", "MANGA", "MANGO", "MANTO", "MANTİ", "MANİA", "MAPUS", "MARAL", "MARAZ", "MARKA", "MARKE", "MARKİ", "MARON", "MARTI", "MARUF", "MARUL", "MARUZ", "MASAJ", "MASAL", "MASAT", "MASKE", "MASON", "MASUM", "MASUN", "MASÖR", "MASÖZ", "MASİF", "MATAH", "MATBU", "MATEM", "MATLA", "MATUF", "MATİZ", "MAVNA", "MAVRA", "MAVİŞ", "MAYIN", "MAYIS", "MAYNA", "MAZOT", "MAZUR", "MAŞER", "MAŞUK", "MEBUS", "MECAL", "MECAZ", "MECMU", "MECRA", "MEDAR", "MEDET", "MEDYA", "MEHDİ", "MEHİL", "MEKAN", "MEKİK", "MELAL", "MELAS", "MELEK", "MELEZ", "MELON", "MELUL", "MELUN", "MELİK", "MEMBA", "MEMNU", "MEMUR", "MENFA", "MENFİ", "MENŞE", "MERAK", "MERAM", "MERCİ", "MERMİ", "MERİH", "MERİÇ", "MESAJ", "MESEL", "MESUL", "MESUT", "MESİH", "METAL", "METAN", "METOT", "METRE", "METRO", "METİL", "METİN", "MEVKİ", "MEVLA", "MEVTA", "MEVZU", "MEVZİ", "MEYAN", "MEYUS", "MEYVE", "MEYİL", "MEZAR", "MEZAT", "MEZON", "MEZRA", "MEZUN", "MEĞER", "MEŞRU", "MEŞİN", "MICIR", "MISIR", "MISRA", "MOBİL", "MODEL", "MODEM", "MODÜL", "MOLLA", "MOLOZ", "MONTE", "MOPET", "MORAL", "MORTO", "MORUK", "MOTEL", "MOTOR", "MOTTO", "MOTİF", "MOĞOL", "MUCUK", "MUCİP", "MUCİT", "MUFİT", "MUHAL", "MUHAT", "MUHİK", "MUHİP", "MUHİT", "MUKUS", "MUKİM", "MUMCU", "MUMLU", "MUMYA", "MUNİS", "MURAT", "MURİS", "MUSKA", "MUSON", "MUTAT", "MUTLU", "MUZIR", "MUZİP", "MUĞLA", "MUŞLU", "MUŞTA", "MUŞTU", "MÖBLE", "MÖSYÖ", "MÜBAH", "MÜDÜR", "MÜFTÜ", "MÜFİT", "MÜHRE", "MÜHÜR", "MÜHİM", "MÜJDE", "MÜLGA", "MÜLKİ", "MÜMİN", "MÜRAİ", "MÜRUR", "MÜRİT", "MÜZİK", "MÜŞİR", "MİDYE", "MİKRO", "MİLAS", "MİLAT", "MİLLİ", "MİLİM", "MİLİS", "MİMAR", "MİMİK", "MİNÖR", "MİNİK", "MİRAS", "MİRAÇ", "MİRZA", "MİSAK", "MİSAL", "MİSİL", "MİTOS", "MİTOZ", "MİTİL", "MİYAR", "MİYAV", "MİYOM", "MİYOP", "MİZAH", "MİZAN", "MİZAÇ", "NABIZ", "NACAK", "NADAN", "NADAS", "NADİM", "NADİR", "NAFTA", "NAFİZ", "NAHOŞ", "NAHİF", "NAHİV", "NAKDİ", "NAKIL", "NAKIT", "NAKLİ", "NAKİL", "NAKİP", "NAKİT", "NAKŞİ", "NALAN", "NALIN", "NALÇA", "NAMAZ", "NAMLI", "NAMLU", "NAMUS", "NANİK", "NARİN", "NASIL", "NASIP", "NASIR", "NASİP", "NASİR", "NATÜR", "NAZAL", "NAZAR", "NAZIM", "NAZIR", "NAZLI", "NAZİK", "NAZİL", "NAZİR", "NAÇAR", "NAÇİZ", "NAĞME", "NAŞİR", "NEBAT", "NECAT", "NECİP", "NEDEN", "NEDİM", "NEFER", "NEFES", "NEFİR", "NEFİS", "NEHİR", "NEKES", "NELİK", "NEMLİ", "NESEP", "NESNE", "NESİH", "NESİL", "NESİM", "NESİR", "NEVİR", "NEZLE", "NEZİF", "NEZİH", "NEZİR", "NEŞET", "NEŞİR", "NODÜL", "NOHUT", "NOKTA", "NOTAM", "NOTER", "NURLU", "NUTUK", "NÖBET", "NÖRON", "NÜANS", "NÜFUS", "NÜFUZ", "NÜKTE", "NÜSHA", "NİCEL", "NİFAK", "NİHAN", "NİHAİ", "NİKAH", "NİKEL", "NİMET", "NİNNİ", "NİPEL", "NİSAN", "NİSPİ", "NİTEL", "NİYAZ", "NİYET", "NİZAM", "NİZİP", "NİÇİN", "NİĞDE", "NİŞAN", "OBRUK", "OFANS", "OFSET", "OJELİ", "OKSİT", "OKTAN", "OKTAV", "OKUMA", "OLASI", "OLGUN", "OLMAK", "OLMAZ", "OLMUŞ", "OMLET", "ONAMA", "ONLAR", "ONLUK", "ONMAK", "ONSUZ", "OPERA", "OPTİK", "ORADA", "ORALI", "ORASI", "ORAYA", "ORGAN", "ORMAN", "ORTAK", "ORTAM", "ORTAÇ", "OTLAK", "OTLUK", "OVALI", "OVMAK", "OYALI", "OYMAK", "OĞLAK", "OĞLAN", "PABUÇ", "PADOK", "PAFTA", "PAKET", "PALAN", "PALAZ", "PALET", "PALTO", "PAMUK", "PANDA", "PANEL", "PANİK", "PAPAZ", "PAPEL", "PARAF", "PARKA", "PARKE", "PARSA", "PARTİ", "PARÇA", "PASAJ", "PASAK", "PASLI", "PASTA", "PASÖR", "PASİF", "PATEN", "PATİK", "PAYDA", "PAYET", "PAZAR", "PEDAL", "PEDER", "PELTE", "PELÜŞ", "PELİN", "PEMBE", "PENSE", "PENYE", "PENÇE", "PERDE", "PERMA", "PERON", "PERUK", "PETEK", "PEYDA", "PEŞİN", "PIHTI", "PINAR", "PLAKA", "PLASE", "PLATO", "PLATİ", "PLAZA", "POKER", "POLAR", "POLAT", "POLEN", "POLKA", "POLİS", "POMAT", "POMPA", "PONZA", "POPÇU", "PORTE", "PORTO", "POSTA", "POTİN", "POYRA", "POŞET", "PRENS", "PRESE", "PROJE", "PROVA", "PRUVA", "PRİNT", "PUDRA", "PUFLA", "PULLU", "PUNTO", "PUSAT", "PUSET", "PUSLU", "PUSMA", "PÜRÜZ", "PÜTÜR", "PİKAJ", "PİKAP", "PİLAV", "PİLLİ", "PİLOT", "PİLİÇ", "PİNTİ", "PİPET", "PİSİK", "PİTON", "PİYAZ", "PİYES", "PİYON", "PİZZA", "PİŞME", "PİŞTİ", "PİŞİK", "RACON", "RADAR", "RADDE", "RADON", "RADYO", "RAFLI", "RAFYA", "RAGBİ", "RAHAT", "RAHLE", "RAHİM", "RAHİP", "RAKAM", "RAKET", "RAKIM", "RAKOR", "RAKUN", "RAKİP", "RALLİ", "RAMAK", "RAMPA", "RANDA", "RANZA", "RAPOR", "RASAT", "RASPA", "RASYO", "RAUNT", "RAYİÇ", "RECEP", "REFAH", "REFLÜ", "REFÜJ", "REFİK", "REHİN", "REJİM", "REKAT", "REKOR", "REMİL", "REMİZ", "RENDE", "RESMİ", "RESUL", "RESİF", "RESİM", "REVAK", "REVAN", "REVAÇ", "REVİR", "REYÖN", "REZİL", "REÇEL", "REŞİT", "ROBOT", "RODAJ", "ROKET", "ROMAN", "ROMEN", "ROSTO", "ROTOR", "ROZET", "RUBAİ", "RUBLE", "RUGAN", "RUHEN", "RUHLU", "RUJLU", "RULET", "RUMBA", "RUMCA", "RUMUZ", "RUSÇA", "RUTİN", "RÖFLE", "RÖGAR", "RÖTAR", "RÖTUŞ", "RÜKÜŞ", "RÜSVA", "RÜTBE", "RİCAT", "RİJİT", "RİMEL", "RİTİM", "RİYAL", "SABAH", "SABAN", "SABIK", "SABIR", "SABUN", "SABİT", "SADAK", "SADET", "SADIK", "SADME", "SAFHA", "SAFRA", "SAFÇA", "SAFİR", "SAHAF", "SAHAN", "SAHNE", "SAHRA", "SAHUR", "SAHİH", "SAHİL", "SAHİP", "SAKAL", "SAKAR", "SAKAT", "SAKIN", "SAKIZ", "SAKLI", "SAKSI", "SAKİN", "SALAK", "SALAM", "SALAT", "SALAŞ", "SALEP", "SALGI", "SALIK", "SALLI", "SALMA", "SALON", "SALSA", "SALTA", "SALTO", "SALVO", "SALYA", "SALÇA", "SALİM", "SAMAN", "SAMBA", "SAMUR", "SANAL", "SANAT", "SANCI", "SANEM", "SANIK", "SANKİ", "SANLI", "SANMA", "SANRI", "SAPAK", "SAPAN", "SAPIK", "SAPLI", "SAPMA", "SARAY", "SARGI", "SARIK", "SARIM", "SARIŞ", "SARMA", "SATEN", "SATIH", "SATIM", "SATIR", "SATIŞ", "SATMA", "SAUNA", "SAVAK", "SAVAN", "SAVAŞ", "SAVCI", "SAVMA", "SAVUR", "SAYAÇ", "SAYFA", "SAYGI", "SAYIM", "SAYIN", "SAYIŞ", "SAYMA", "SAZAN", "SAZCI", "SAZLI", "SAÇAK", "SAÇIK", "SAÇIŞ", "SAÇLI", "SAÇMA", "SAĞCI", "SAĞIM", "SAĞIN", "SAĞIR", "SAĞMA", "SEANS", "SEBAT", "SEBEP", "SEBZE", "SEBİL", "SECDE", "SEDEF", "SEDYE", "SEDİR", "SEFER", "SEFİL", "SEFİR", "SEHER", "SEHPA", "SEKME", "SEKSİ", "SEKTE", "SEKİL", "SEKİZ", "SELAM", "SELEF", "SELEN", "SELVİ", "SELİM", "SELİS", "SEMAH", "SEMEN", "SEMER", "SEMİH", "SEMİZ", "SENCE", "SENET", "SEPET", "SEPYA", "SERAP", "SEREN", "SERGİ", "SERME", "SERUM", "SERVİ", "SERÇE", "SERİM", "SERİN", "SESLİ", "SETRE", "SEVAP", "SEVDA", "SEVER", "SEVGİ", "SEVME", "SEVİM", "SEVİŞ", "SEYİR", "SEYİS", "SEYİT", "SEZGİ", "SEZME", "SEZON", "SEÇKİ", "SEÇME", "SEÇİM", "SEÇİŞ", "SICAK", "SIFAT", "SIFIR", "SIHHİ", "SIKIM", "SIKMA", "SIKÇA", "SINAV", "SINAİ", "SINIF", "SINIK", "SINIR", "SINMA", "SIRAT", "SIRIK", "SIRIM", "SIRLI", "SIRMA", "SIRÇA", "SISKA", "SITMA", "SIVIK", "SIZAK", "SIZIŞ", "SIZMA", "SIÇAN", "SIÇMA", "SIĞIN", "SIĞIR", "SIĞMA", "SKALA", "SLAYT", "SOFRA", "SOFTA", "SOKAK", "SOKET", "SOKMA", "SOKUM", "SOKUŞ", "SOLAK", "SOLCU", "SOLMA", "SOLUK", "SOLUŞ", "SOMON", "SOMUN", "SOMUT", "SONAR", "SONAT", "SONDA", "SONLU", "SONRA", "SONUÇ", "SORGU", "SORMA", "SORTİ", "SORUM", "SORUN", "SORUŞ", "SOSİS", "SOYLU", "SOYMA", "SOYUM", "SOYUT", "SOĞAN", "SOĞUK", "SPAZM", "SPREY", "STANT", "STATÜ", "STENO", "STENT", "STRES", "STREÇ", "STİLO", "SUARE", "SUBAY", "SUCUK", "SUCUL", "SUDAK", "SUDAN", "SUFLE", "SUKUT", "SULAK", "SULUK", "SUMAK", "SUNAK", "SUNMA", "SUNTA", "SUNUM", "SUNUŞ", "SUPAP", "SURAT", "SURET", "SUSAK", "SUSAM", "SUSKU", "SUSMA", "SUSTA", "SUSUZ", "SUÇLU", "SÖKME", "SÖKÜK", "SÖKÜM", "SÖNME", "SÖNÜK", "SÖNÜŞ", "SÖVME", "SÖZCE", "SÖZCÜ", "SÖZDE", "SÖZEL", "SÖZLÜ", "SÖĞÜT", "SÖĞÜŞ", "SÜBUT", "SÜBYE", "SÜKSE", "SÜKUN", "SÜKUT", "SÜLÜK", "SÜLÜN", "SÜMEN", "SÜMER", "SÜMÜK", "SÜNGÜ", "SÜNME", "SÜNNİ", "SÜPER", "SÜRAT", "SÜREK", "SÜREÇ", "SÜRGÜ", "SÜRME", "SÜRUR", "SÜRÜM", "SÜRÜŞ", "SÜSEN", "SÜSLÜ", "SÜSME", "SÜTLÜ", "SÜTRE", "SÜTUN", "SÜTÇÜ", "SÜZEK", "SÜZGÜ", "SÜZME", "SÜZÜK", "SÜZÜŞ", "SİBOP", "SİCİL", "SİCİM", "SİFON", "SİHİR", "SİKKE", "SİLAH", "SİLGİ", "SİLLE", "SİLME", "SİLİK", "SİLİŞ", "SİMGE", "SİMYA", "SİMİT", "SİNEK", "SİNME", "SİNOP", "SİNSİ", "SİNÜS", "SİNİK", "SİNİR", "SİPER", "SİREN", "SİRKE", "SİROZ", "SİSLİ", "SİTEM", "SİTİL", "SİVAS", "SİVRİ", "SİVİL", "SİYAH", "SİYER", "SİZCE", "SİĞİL", "SİİRT", "TABAK", "TABAN", "TABLA", "TABLO", "TABUR", "TABUT", "TABYA", "TABİP", "TABİR", "TABİİ", "TACİR", "TACİZ", "TADIM", "TADİL", "TAFRA", "TAFTA", "TAHIL", "TAHIN", "TAHTA", "TAHİN", "TAKAS", "TAKAT", "TAKIK", "TAKIM", "TAKKE", "TAKLA", "TAKMA", "TAKOZ", "TAKSİ", "TAKVA", "TAKİP", "TALAN", "TALAS", "TALAŞ", "TALEP", "TALİH", "TALİM", "TALİP", "TAMAH", "TAMAM", "TAMİR", "TANGO", "TANIK", "TANIM", "TANIT", "TANIŞ", "TANRI", "TAPMA", "TAPİR", "TARAF", "TARAK", "TARAŞ", "TARIM", "TARLA", "TARTI", "TARİF", "TARİH", "TARİK", "TASAR", "TASMA", "TATAR", "TATLI", "TATMA", "TATİL", "TAVAF", "TAVAN", "TAVIR", "TAVLA", "TAVLI", "TAVUK", "TAVUS", "TAVİZ", "TAYFA", "TAYIN", "TAYİN", "TAZİM", "TAÇLI", "TAŞIM", "TAŞIT", "TAŞLI", "TAŞMA", "TAŞRA", "TAŞÇI", "TECİL", "TEHİR", "TEKEL", "TEKER", "TEKKE", "TEKLİ", "TEKME", "TEKNE", "TEKST", "TEKİL", "TEKİN", "TEKİR", "TELAŞ", "TELEF", "TELEK", "TELLİ", "TELSİ", "TELVE", "TELİF", "TEMAS", "TEMEL", "TEMPO", "TEMİN", "TEMİZ", "TENHA", "TENOR", "TENTE", "TENYA", "TENİS", "TEORİ", "TEPKE", "TEPKİ", "TEPME", "TEPSİ", "TEPİK", "TEPİŞ", "TERAS", "TEREK", "TERFİ", "TERKİ", "TERLİ", "TERME", "TERZİ", "TERÖR", "TERİM", "TESTİ", "TESİR", "TESİS", "TETİK", "TEVİL", "TEYEL", "TEYZE", "TEYİT", "TEZAT", "TEZEK", "TEĞET", "TEİST", "TEİZM", "TEŞNE", "TIBBİ", "TIFIL", "TIKAÇ", "TIKIM", "TIKIR", "TIKIZ", "TIKMA", "TIMAR", "TINAZ", "TINMA", "TIPKI", "TIRAŞ", "TIRIL", "TOHUM", "TOKAT", "TOKAÇ", "TOKLU", "TOLGA", "TOMAR", "TONAJ", "TONER", "TONLA", "TONOZ", "TONİK", "TOPAK", "TOPAL", "TOPAZ", "TOPAÇ", "TOPLA", "TOPLU", "TOPUK", "TOPUZ", "TOPÇU", "TOPİK", "TORBA", "TORNA", "TORTU", "TORUN", "TORİK", "TOSUN", "TOTAL", "TOTEM", "TOZAN", "TOZLU", "TOZMA", "TRAFO", "TRANS", "TROMP", "TRÖST", "TRİKO", "TUFAN", "TUGAY", "TUHAF", "TULUK", "TULUM", "TUMBA", "TUNİK", "TURAN", "TURBA", "TURBO", "TURNA", "TURNE", "TURTA", "TURŞU", "TUTAK", "TUTAM", "TUTAR", "TUTAÇ", "TUTKU", "TUTMA", "TUTUK", "TUTUM", "TUTUŞ", "TUVAL", "TUZAK", "TUZCU", "TUZLA", "TUZLU", "TUĞLA", "TUĞRA", "TÖREL", "TÖREN", "TÖRPÜ", "TÖVBE", "TÜFEK", "TÜMCE", "TÜMEL", "TÜMEN", "TÜMÖR", "TÜNEK", "TÜNEL", "TÜPLÜ", "TÜPÇÜ", "TÜRBE", "TÜREL", "TÜREV", "TÜRKÜ", "TÜRKİ", "TÜRLÜ", "TÜTME", "TÜTSÜ", "TÜTÜN", "TÜYLÜ", "TÜYME", "TÜZEL", "TÜZÜK", "TİFÜS", "TİLKİ", "TİNER", "TİPİK", "TİRAJ", "TİRAN", "TİRAT", "TİRİT", "TİTAN", "TİTİZ", "UCUBE", "UKALA", "ULAMA", "ULEMA", "ULUFE", "ULUSU", "UMMAN", "UMRAN", "UNSUR", "UNVAN", "URBAN", "URGAN", "USANÇ", "USARE", "USKUR", "UTANÇ", "UTMAK", "UYARI", "UYGAR", "UYGUN", "UYGUR", "UYMAK", "UYMAZ", "UYSAL", "UYUMA", "UZAMA", "UZLET", "UZMAN", "UÇARI", "UÇKUR", "UÇMAK", "UÇMAN", "UÇSUZ", "UÇUCU", "UĞRAK", "UĞRAŞ", "UĞRUN", "VACİP", "VAGON", "VAHİM", "VAHİT", "VAHİY", "VAHŞİ", "VAKAR", "VAKFE", "VAKIA", "VAKIF", "VAKUM", "VAKUR", "VAKİT", "VALÖR", "VALİZ", "VANLI", "VAPUR", "VARAK", "VARAN", "VARGI", "VARIŞ", "VARMA", "VAROŞ", "VARTA", "VARİL", "VARİS", "VASAT", "VASIF", "VASIL", "VATAN", "VATKA", "VATOZ", "VAŞAK", "VECİH", "VECİZ", "VEDİA", "VEFAT", "VEHİM", "VEKİL", "VELET", "VELUR", "VENÜS", "VERDİ", "VEREM", "VEREV", "VERGİ", "VERME", "VERİM", "VERİŞ", "VEZNE", "VEZİN", "VEZİR", "VICIK", "VOKAL", "VOLAN", "VOLTA", "VOTKA", "VURGU", "VURMA", "VURUK", "VURUŞ", "VUSUL", "VÜCUT", "VİDEO", "VİLLA", "VİRAJ", "VİRAL", "VİRAN", "VİRÜS", "VİSAL", "VİSKİ", "VİTES", "VİYOL", "VİZON", "VİZÖR", "VİŞNE", "YABAN", "YAFTA", "YAHNİ", "YAHUT", "YAKIM", "YAKIN", "YAKIT", "YAKIŞ", "YAKMA", "YAKUT", "YALAK", "YALAN", "YALAZ", "YALIM", "YALIN", "YALIZ", "YALPA", "YAMAK", "YAMAN", "YAMAÇ", "YAMUK", "YANAK", "YANAL", "YANAY", "YANCI", "YANGI", "YANIK", "YANIT", "YANIŞ", "YANKI", "YANLI", "YANMA", "YANSI", "YAPAK", "YAPAY", "YAPIK", "YAPIM", "YAPIT", "YAPIŞ", "YAPMA", "YARAN", "YARAR", "YARAŞ", "YAREN", "YARGI", "YARIK", "YARIM", "YARIN", "YARIŞ", "YARMA", "YASAK", "YASAL", "YASLI", "YASMA", "YASSI", "YASİN", "YATAK", "YATAY", "YATIK", "YATIM", "YATIR", "YATIŞ", "YATMA", "YATSI", "YAVAN", "YAVAŞ", "YAVER", "YAVRU", "YAVUZ", "YAYAN", "YAYGI", "YAYIK", "YAYIM", "YAYIN", "YAYIŞ", "YAYLA", "YAYLI", "YAYMA", "YAZAR", "YAZGI", "YAZIK", "YAZIM", "YAZIN", "YAZIR", "YAZIT", "YAZIŞ", "YAZMA", "YAĞCI", "YAĞIR", "YAĞIZ", "YAĞIŞ", "YAĞLI", "YAĞMA", "YAŞAM", "YAŞIT", "YAŞLI", "YAŞÇA", "YEDEK", "YEDME", "YEKTA", "YEKUN", "YELEK", "YELME", "YEMCİ", "YEMEK", "YEMİN", "YEMİŞ", "YENGE", "YENGİ", "YENME", "YENİK", "YEREL", "YERGİ", "YERLİ", "YERME", "YETKE", "YETKİ", "YETME", "YETİK", "YETİM", "YEĞEN", "YEĞİN", "YEŞİL", "YEŞİM", "YIKIK", "YIKIM", "YIKIŞ", "YIKMA", "YILAN", "YILGI", "YILIK", "YILKI", "YILMA", "YIĞIN", "YIĞIŞ", "YIĞMA", "YOBAZ", "YOKSA", "YOKUŞ", "YOLAK", "YOLCU", "YOLLU", "YOLMA", "YOLUK", "YONCA", "YONGA", "YONMA", "YONTU", "YORMA", "YORTU", "YORUM", "YOSMA", "YOSUN", "YOĞUN", "YUDUM", "YUFKA", "YULAF", "YULAR", "YUMAK", "YUMMA", "YUMRU", "YUMUK", "YUNAN", "YUNUS", "YURDU", "YUTAK", "YUTMA", "YUTUM", "YUTUŞ", "YUVAK", "YUVAR", "YÖNLÜ", "YÖRÜK", "YÜKLÜ", "YÜKÇÜ", "YÜKÜM", "YÜKÜN", "YÜNLÜ", "YÜREK", "YÜRÜK", "YÜZDE", "YÜZER", "YÜZEY", "YÜZLÜ", "YÜZME", "YÜZÜK", "YÜZÜŞ", "YİRMİ", "YİTME", "YİTİK", "YİTİM", "YİTİŞ", "YİYİM", "YİYİŞ", "YİĞİT", "ZABİT", "ZAFER", "ZAHİR", "ZAHİT", "ZALİM", "ZAMAN", "ZAMLI", "ZAMME", "ZAMİR", "ZANLI", "ZARAR", "ZARİF", "ZATEN", "ZAYIF", "ZAĞAR", "ZEBRA", "ZEBUN", "ZEBUR", "ZEHİR", "ZEKAT", "ZELİL", "ZEMİN", "ZENCİ", "ZENNE", "ZERDE", "ZERRE", "ZEVAL", "ZEVAT", "ZEVCE", "ZEYİL", "ZIBIN", "ZIHLI", "ZIMBA", "ZIMNİ", "ZIPIR", "ZIPKA", "ZIRVA", "ZOMBİ", "ZORBA", "ZORCA", "ZORLA", "ZORLU", "ZUHUR", "ZULÜM", "ZURNA", "ZÜHAL", "ZÜHRE", "ZÜKAM", "ZÜLAL", "ZÜLÜF", "ZÜMRE", "ZÜPPE", "ZİFAF", "ZİFOS", "ZİFİR", "ZİGON", "ZİGOT", "ZİHNİ", "ZİHİN", "ZİKİR", "ZİLLİ", "ZİMMİ", "ZİNDE", "ZİRAİ", "ZİRVE", "ZİYAN", "ÇABUK", "ÇADIR", "ÇAKIL", "ÇAKIR", "ÇAKMA", "ÇALGI", "ÇALMA", "ÇAMUR", "ÇANAK", "ÇANTA", "ÇAPAK", "ÇARIK", "ÇARŞI", "ÇATAL", "ÇATIK", "ÇAVUŞ", "ÇAYCI", "ÇAYIR", "ÇEKİM", "ÇEKİÇ", "ÇELİK", "ÇEMEN", "ÇEREZ", "ÇETİN", "ÇEVRE", "ÇEVİK", "ÇEYİZ", "ÇEŞME", "ÇEŞİT", "ÇIKIK", "ÇIKMA", "ÇINAR", "ÇIRAK", "ÇOBAN", "ÇOCUK", "ÇORAP", "ÇORBA", "ÇUKUR", "ÇUVAL", "ÇÖKÜŞ", "ÇİFTE", "ÇİLEK", "ÇİMEN", "ÇİNKO", "ÇİZGİ", "ÇİZME", "ÇİZİK", "ÇİÇEK", "ÖBÜRÜ", "ÖDEME", "ÖDLEK", "ÖDÜNÇ", "ÖKSÜZ", "ÖLGÜN", "ÖLMEK", "ÖLMEZ", "ÖLMÜŞ", "ÖLÇEK", "ÖLÇER", "ÖLÇME", "ÖLÇÜM", "ÖLÇÜT", "ÖNCEL", "ÖNCÜL", "ÖNDER", "ÖNERİ", "ÖNLEM", "ÖNLÜK", "ÖPMEK", "ÖRDEK", "ÖRGÜN", "ÖRGÜT", "ÖRMEK", "ÖRNEK", "ÖRTME", "ÖRTÜK", "ÖRTÜŞ", "ÖRÜCÜ", "ÖRÜLÜ", "ÖTEKİ", "ÖTMEK", "ÖTÜRÜ", "ÖVMEK", "ÖVÜNÇ", "ÖZBEK", "ÖZDEN", "ÖZDEŞ", "ÖZENÇ", "ÖZERK", "ÖZGÜL", "ÖZGÜN", "ÖZGÜR", "ÖZLEM", "ÖZLÜK", "ÖZNEL", "ÖĞLEN", "ÜCRET", "ÜLFET", "ÜLKER", "ÜLSER", "ÜMMET", "ÜMRAN", "ÜNLEM", "ÜNSÜZ", "ÜNİTE", "ÜREME", "ÜRGÜP", "ÜRKEK", "ÜRKME", "ÜRKÜŞ", "ÜRYAN", "ÜRÜME", "ÜSLUP", "ÜSTAT", "ÜSTEL", "ÜSTÜN", "ÜTMEK", "ÜTÜCÜ", "ÜTÜLÜ", "ÜZERE", "ÜZGÜN", "ÜZMEK", "ÜZÜCÜ", "ÜÇGEN", "ÜÇGÜL", "ÜÇLÜK", "ÜŞENÇ", "ÜŞMEK", "ÜŞÜME", "İBARE", "İBLİS", "İBRAZ", "İBRET", "İDAME", "İDARE", "İDMAN", "İFADE", "İFFET", "İFLAH", "İFLAS", "İFRAT", "İFRİT", "İFTAR", "İHALE", "İHBAR", "İHLAL", "İHLAS", "İHMAL", "İHRAM", "İHRAÇ", "İHSAN", "İHTAR", "İKAME", "İKBAL", "İKLİM", "İKMAL", "İKRAM", "İKRAR", "İKSİR", "İKİLİ", "İLAHİ", "İLAVE", "İLERİ", "İLETİ", "İLGEÇ", "İLHAK", "İLHAM", "İLHAN", "İLKEL", "İLKİN", "İLLET", "İLMEK", "İLMİK", "İMALE", "İMBAT", "İMBİK", "İMDAT", "İMECE", "İMKAN", "İMLEÇ", "İMREN", "İMSAK", "İNANÇ", "İNCİK", "İNCİL", "İNCİR", "İNFAZ", "İNKAR", "İNMEK", "İNSAF", "İNSAN", "İNÖNÜ", "İPLİK", "İPSİZ", "İPTAL", "İPUCU", "İRADE", "İRFAN", "İRMİK", "İRONİ", "İSHAL", "İSKAN", "İSKOÇ", "İSLAM", "İSLAV", "İSMEN", "İSMET", "İSNAT", "İSPAT", "İSRAF", "İSTEK", "İSTEM", "İSTER", "İSTOP", "İSTİF", "İSYAN", "İTAAT", "İTHAF", "İTHAL", "İTHAM", "İTLAF", "İTMEK", "İTİCİ", "İTİNA", "İVEDİ", "İYİCE", "İZALE", "İZHAR", "İZLEK", "İZLEM", "İZLEV", "İZMİR", "İZMİT", "İZNİK", "İZOLE", "İZZET", "İÇERİ", "İÇKİN", "İÇLİK", "İÇMEK", "İÇSEL", "İÇSİZ", "İÇTEN", "İŞGAL", "İŞKİL", "İŞLEK", "İŞLEM", "İŞLEV", "İŞLİK", "İŞMAR", "İŞSİZ", "İŞTAH", "ŞABAN", "ŞAFAK", "ŞAHIS", "ŞAHSİ", "ŞAHİN", "ŞAHİT", "ŞAKAK", "ŞAMAN", "ŞAMAR", "ŞANLI", "ŞAPEL", "ŞAPKA", "ŞARAP", "ŞARKI", "ŞATIR", "ŞAYAN", "ŞAYET", "ŞAİBE", "ŞAİRE", "ŞAŞAA", "ŞAŞMA", "ŞEBEK", "ŞEFİK", "ŞEHLA", "ŞEHİR", "ŞEHİT", "ŞEKEL", "ŞEKER", "ŞEKLİ", "ŞEKİL", "ŞEREF", "ŞERİF", "ŞERİK", "ŞERİT", "ŞINAV", "ŞOFÖR", "ŞOSET", "ŞOVEN", "ŞUBAT", "ŞUNCA", "ŞURUP", "ŞÖLEN", "ŞÖYLE", "ŞÜKÜR", "ŞÜPHE", "ŞİFON", "ŞİFRE", "ŞİLEP", "ŞİLTE", "ŞİMAL", "ŞİMDİ", "ŞİRİN", "ŞİŞKO", "ŞİŞLİ", "ŞİŞME", "ŞİŞİK"];
  const TELEPATHY_PROMPTS=["🎨 İlk aklına gelen RENK", "☕ Kahvaltıda olmazsa olmaz 1 ŞEY", "🏙️ İstanbul deyince ilk akla gelen SEMT", "🍎 İlk aklına gelen MEYVE", "🐾 İlk aklına gelen HAYVAN", "🍰 Canın tatlı çekince ilk aklına gelen TATLI", "🌍 Birlikte gitmek isteyeceğimiz 1 ÜLKE", "🎬 En sevilen FİLM TÜRÜ", "🌦️ En güzel MEVSİM", "🥤 Sıcak havada içilecek en iyi İÇECEK", "🎵 Bir MÜZİK ALETİ", "🏖️ Tatil deyince ilk akla gelen ŞEHİR", "🛋️ Evde en çok vakit geçirilen ODA", "🍕 Gece acıkınca söylenecek YEMEK", "🎁 En güzel HEDİYE fikri", "🌸 İlk aklına gelen ÇİÇEK"];
  const CLOSEST_QS=[["Türkiye'de toplam kaç adet ilçe bulunmaktadır?", 973, "ilçe"], ["İstanbul Boğazı'nın en dar noktası yaklaşık kaç metredir?", 698, "metre"], ["Van Gölü'nün deniz seviyesinden yüksekliği (rakımı) kaç metredir?", 1646, "metre"], ["Eyfel Kulesi'nin tepesindeki antenle birlikte toplam yüksekliği kaç metredir?", 330, "metre"], ["Bir insan kalbi günde ortalama kaç bin kez atar? (Bin cinsinden, örn: 100)", 100, "bin kez"], ["Dünyanın en yüksek dağı Everest'in yüksekliği kaç metredir?", 8849, "metre"], ["İstanbul ile Tokyo arası kuş uçuşu yaklaşık kaç kilometredir?", 8950, "km"], ["Bir maraton koşusunun resmi mesafesi tam kaç kilometredir?", 42, "km"], ["Birleşmiş Milletler'e üye kaç ülke vardır?", 193, "ülke"], ["Yetişkin bir insan vücudunda toplam kaç kemik bulunur?", 206, "kemik"], ["Ay'ın Dünya'ya ortalama uzaklığı kaç bin kilometredir?", 384, "bin km"], ["Galata Kulesi'nin yüksekliği yaklaşık kaç metredir?", 63, "metre"], ["Bir satranç tahtasında toplam kaç adet kare bulunur?", 64, "kare"], ["Türkiye'nin toplam kara sınırı uzunluğu yaklaşık kaç kilometredir?", 2875, "km"], ["Bir yıl içinde toplam kaç saat vardır?", 8760, "saat"], ["Standart bir piyano klavyesinde toplam kaç tuş bulunur?", 88, "tuş"], ["Kız Kulesi'nin yüksekliği yaklaşık kaç metredir?", 23, "metre"], ["Dünya'nın ekvatordan çevresi yaklaşık kaç kilometredir?", 40075, "km"]];

  const TR_STOP=new Set(["ve","bir","bu","şu","o","da","de","ki","mi","mı","mu","mü","ile","için","ama","fakat","çok","daha","en","gibi","kadar","sonra","önce","diye","her","hiç","ben","sen","biz","siz","var","yok","oldu","olur","etti","dedi","veya","çünkü","zaten","bile","sadece","hem","ya","ne","nasıl","neden","şey","bana","sana","ona","beni","seni","onu","olan","olarak","bunu","şunu","bize","size","tüm","bütün","kendi","artık"]);
  function pickClueWord(text){
    const raw=String(text||'').replace(/[.,!?;:"'()\[\]{}«»…\-—]/g,' ').trim();
    const words=raw.split(/\s+/).filter(Boolean);
    if(!words.length)return '...';
    const good=words.filter(w=>w.length>=4&&!TR_STOP.has(w.toLocaleLowerCase('tr-TR')));
    const pool=good.length?good:words.slice().sort((a,b)=>b.length-a.length).slice(0,2);
    return pool[Math.floor(Math.random()*pool.length)];
  }
  function normAns(s){
    return String(s||'').trim().toLocaleLowerCase('tr-TR').replace(/[.,!?;:"'()\-]/g,'').replace(/\s+/g,' ');
  }
  function evalWordle(guess,target){
    const g=Array.from(trUp(guess)),t=Array.from(trUp(target));
    const res=['b','b','b','b','b'],used=[false,false,false,false,false];
    for(let i=0;i<5;i++){if(g[i]===t[i]){res[i]='g';used[i]=true;}}
    for(let i=0;i<5;i++){
      if(res[i]==='g')continue;
      for(let j=0;j<5;j++){if(!used[j]&&g[i]===t[j]){res[i]='y';used[j]=true;break;}}
    }
    return res;
  }
  function fbDeterministicOpts(fbState){
    const q=FIBBAGE_QS[fbState.qIdx];
    const sameBluff=normAns(fbState.b1)===normAns(fbState.b2);
    const arr=[{id:'h',txt:fbState.b1},{id:'g',txt:sameBluff?(fbState.b2+' (2)'):fbState.b2},{id:'real',txt:q[1]}];
    const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
    const p=perms[Math.abs((fbState.seed||1)+(fbState.step||0)*7+fbState.qIdx)%6];
    return [arr[p[0]],arr[p[1]],arr[p[2]]];
  }

  let peer=null,conn=null,isHost=false,roomCode='',myName='Fatih',otherName='Doğa';
  let statusText='Bağlı değil',activeGame='menu',chatLog=[];
  let bomb=null,bombTimer=null,bombLastTickMs=0,bombActLock=0,bombManCol='A',bombCleared=(()=>{try{const x=JSON.parse(localStorage.getItem('df_bomb_cleared')||'[]');return Array.isArray(x)?x:[];}catch(e){return[];}})();
  let spy=null,spyTimer=null,spyLocalCrossed=[],spyLastHost=null,spyScore={h:0,g:0},spyUsedLocs=[],spyMode='cross',spyQuery='';
  let pk=null;
  let taboo=null,tabooTimer=null,tabooLastTickMs=0,tabooLocalSel=[],tabooUsed=[];
  let story=null;
  let fb=null,fbUsed=[];
  let cat=null,catTimer=null,catLastTickMs=0,catUsed=[];
  let wd=null,wdUsed=[];
  let tele=null;
  let cls=null;
  let connectTimeout=null,pingTimer=null,lastPong=0,pingMs=0,roomBusy=false,mpAudioCtx=null,lastStartMs=0,lastStartGame='',catActLock=0,mpActLock=0,lastRenderedGame='menu';

  function playSfx(kind){
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      if(!mpAudioCtx)mpAudioCtx=new AC();
      if(mpAudioCtx.state==='suspended')mpAudioCtx.resume();
      const now=mpAudioCtx.currentTime;
      const tone=(freq,dur,type,gainVal,delay)=>{
        const o=mpAudioCtx.createOscillator(),g=mpAudioCtx.createGain();
        o.type=type||'sine';o.frequency.setValueAtTime(freq,now+(delay||0));
        g.gain.setValueAtTime(gainVal||0.06,now+(delay||0));
        g.gain.exponentialRampToValueAtTime(0.0008,now+(delay||0)+dur);
        o.connect(g);g.connect(mpAudioCtx.destination);
        o.start(now+(delay||0));o.stop(now+(delay||0)+dur+0.02);
      };
      if(kind==='ok'){tone(660,0.09,'triangle',0.07,0);tone(880,0.14,'triangle',0.07,0.08);}
      else if(kind==='err'){tone(180,0.18,'sawtooth',0.08,0);tone(140,0.22,'sawtooth',0.08,0.12);}
      else if(kind==='win'){tone(523,0.11,'triangle',0.08,0);tone(659,0.11,'triangle',0.08,0.1);tone(784,0.14,'triangle',0.08,0.2);tone(1046,0.28,'triangle',0.09,0.32);}
      else if(kind==='boom'){tone(110,0.45,'sawtooth',0.12,0);tone(65,0.55,'square',0.1,0.12);}
      else if(kind==='tick'){tone(920,0.04,'sine',0.035,0);}
    }catch(e){}
  }

  function isConnected(){return Boolean(conn&&conn.open);}
  function clearConnectTimer(){if(connectTimeout){clearTimeout(connectTimeout);connectTimeout=null;}}
  function stopPing(){if(pingTimer){clearInterval(pingTimer);pingTimer=null;}}
  function stopBombClock(){if(bombTimer){clearInterval(bombTimer);bombTimer=null;}}
  function stopSpyClock(){if(spyTimer){clearInterval(spyTimer);spyTimer=null;}}
  function stopTabooClock(){if(tabooTimer){clearInterval(tabooTimer);tabooTimer=null;}}
  function stopCatClock(){if(catTimer){clearInterval(catTimer);catTimer=null;}}
  function stopAllGameClocks(){stopBombClock();stopSpyClock();stopTabooClock();stopCatClock();}

  function cleanupPeer(){
    clearConnectTimer();stopPing();stopAllGameClocks();
    if(conn){try{conn.close();}catch(e){}}
    if(peer){try{peer.destroy();}catch(e){}}
    conn=null;peer=null;
  }

  function send(obj){
    if(!conn||!conn.open)return false;
    try{conn.send(obj);return true;}catch(e){console.warn('[MP8 Send]',e);return false;}
  }

  function startPing(){
    stopPing();lastPong=Date.now();
    pingTimer=setInterval(()=>{
      if(!isConnected()){stopPing();return;}
      updatePingBadge(Date.now()-lastPong);
      send({type:'PING',t:Date.now()});
    },4500);
  }

  function updatePingBadge(age){
    const el=document.getElementById('mp-ping-badge');if(!el)return;
    const rc=document.getElementById('mp-reconn-btn');
    if(age>12000){
      el.className='mp-ping dead';el.textContent='🔴 Bağlantı Zayıf';
      if(rc)rc.style.display='inline-block';
    }else if(age>7000){
      el.className='mp-ping warn';el.textContent='🟡 Bekleniyor...';
      if(rc)rc.style.display='none';
    }else{
      el.className='mp-ping';el.textContent=`🟢 ${pingMs>0?pingMs+'ms':'Canlı'}`;
      if(rc)rc.style.display='none';
    }
  }

  function updateChatOnly(){
    const list=document.getElementById('mp-chat-list');
    if(!list){renderMP();return;}
    list.innerHTML=chatLog.length
      ?chatLog.map(c=>`<div><strong style="color:#fbbf24">${esc(c.who)}:</strong> ${esc(c.txt)}</div>`).join('')
      :'<span style="color:#64748b">💬 Hızlı sohbet / tepki gönderebilirsin...</span>';
    list.scrollTop=list.scrollHeight;
  }

  function updateBombTimerDOM(){
    if(!bomb)return;
    const mm=String(Math.floor(bomb.timeLeft/60)).padStart(2,'0');
    const ss=String(bomb.timeLeft%60).padStart(2,'0');
    const el=document.getElementById('mp-bm-timer');if(el)el.textContent=`${mm}:${ss}`;
    const box=document.getElementById('mp-bm-top');if(box)box.classList.toggle('bm-panic',bomb.timeLeft<=25&&bomb.status==='playing');
    if(bomb.status==='playing'&&bomb.timeLeft>0&&bomb.timeLeft<=15)playSfx('tick');
  }

  function startBombClock(){
    stopBombClock();
    if(!isHost)return;
    bombLastTickMs=Date.now();
    bombTimer=setInterval(()=>{
      if(!bomb||bomb.status!=='playing'||activeGame!=='bomb'||!isConnected()){stopBombClock();return;}
      const now=Date.now(),elapsed=Math.min(3,Math.max(1,Math.floor((now-bombLastTickMs)/1000)));
      bombLastTickMs=now;
      bomb.timeLeft=Math.max(0,bomb.timeLeft-elapsed);
      if(bomb.timeLeft<=0){bomb.rev=(bomb.rev||0)+1;bomb.status='boom';playSfx('boom');stopBombClock();send({type:'BOMB_SYNC',state:bomb});renderMP();}
      else{send({type:'BOMB_TICK',timeLeft:bomb.timeLeft,rev:bomb.rev||0,gid:bomb.gid||0});updateBombTimerDOM();}
    },1000);
  }

  function updateSpyTimerDOM(){
    if(!spy)return;
    const mm=String(Math.floor((spy.timeLeft||0)/60)).padStart(2,'0');
    const ss=String((spy.timeLeft||0)%60).padStart(2,'0');
    const el=document.getElementById('mp-spy-timer');if(el)el.textContent=`⏱️ ${mm}:${ss}`;
  }
  function startSpyClock(){
    stopSpyClock();
    if(!isHost)return;
    spyTimer=setInterval(()=>{
      if(!spy||spy.result||activeGame!=='spy'||!isConnected()){stopSpyClock();return;}
      if(spy.timeLeft>0){
        spy.timeLeft=Math.max(0,spy.timeLeft-1);
        send({type:'SPY_TICK',timeLeft:spy.timeLeft});updateSpyTimerDOM();
        if(spy.timeLeft===0)praise('⏰ Sorgu süresi doldu! Casus son tahminini yapmalı!');
      }
    },1000);
  }

  function updateTabooTimerDOM(){
    if(!taboo)return;
    const el=document.getElementById('mp-tb-timer');if(el)el.textContent=`⏱️ ${taboo.timeLeft}sn`;
  }
  function startTabooClock(){
    stopTabooClock();
    if(!isHost)return;
    tabooLastTickMs=Date.now();
    tabooTimer=setInterval(()=>{
      if(!taboo||taboo.phase!=='play'||activeGame!=='taboo'||!isConnected()){stopTabooClock();return;}
      const now=Date.now(),elapsed=Math.min(4,Math.max(1,Math.floor((now-tabooLastTickMs)/1000)));
      tabooLastTickMs=now;
      taboo.timeLeft=Math.max(0,taboo.timeLeft-elapsed);
      if(taboo.timeLeft<=0){
        taboo.phase='done';taboo.winSpeaker=true;
        if(taboo.speakerIsHost)taboo.s1+=20;else taboo.s2+=20;
        taboo.resMsg='🛡️ SÜRE DOLDU! Anlatıcı 2 yasak kelimeyi de söylemeden kurtuldu! (+20 puan)';
        stopTabooClock();send({type:'TABOO_SYNC',state:taboo});renderMP();
      }else{send({type:'TABOO_TICK',timeLeft:taboo.timeLeft});updateTabooTimerDOM();}
    },1000);
  }

  function updateCatClocksDOM(){
    if(!cat)return;
    const e1=document.getElementById('mp-cat-t1'),e2=document.getElementById('mp-cat-t2');
    if(e1)e1.textContent=`${cat.t1}sn`;
    if(e2)e2.textContent=`${cat.t2}sn`;
    const c1=document.getElementById('mp-cat-c1'),c2=document.getElementById('mp-cat-c2');
    if(c1)c1.classList.toggle('low',cat.turnIsHost&&cat.t1<=10&&!cat.done);
    if(c2)c2.classList.toggle('low',!cat.turnIsHost&&cat.t2<=10&&!cat.done);
  }
  function startCatClock(){
    stopCatClock();
    if(!isHost)return;
    catLastTickMs=Date.now();
    catTimer=setInterval(()=>{
      if(!cat||cat.done||activeGame!=='catapult'||!isConnected()){stopCatClock();return;}
      const now=Date.now(),elapsed=Math.min(4,Math.max(1,Math.floor((now-catLastTickMs)/1000)));
      catLastTickMs=now;
      if(cat.turnIsHost)cat.t1=Math.max(0,cat.t1-elapsed);
      else cat.t2=Math.max(0,cat.t2-elapsed);
      if(cat.t1<=0||cat.t2<=0){
        cat.done=true;stopCatClock();
        const hostLost=(cat.t1<=0);
        if(hostLost)cat.s2+=1;else cat.s1+=1;
        cat.resMsg=hostLost?`🏹 SÜRE BİTTİ! ${otherName} bu eli kazandı!`:`🏹 SÜRE BİTTİ! ${myName} bu eli kazandı!`;
        send({type:'CAT_SYNC',state:cat});renderMP();
      }else{
        send({type:'CAT_TICK',t1:cat.t1,t2:cat.t2});updateCatClocksDOM();
      }
    },1000);
  }

  function restartActiveClockIfHost(){
    if(!isHost||!isConnected())return;
    if(activeGame==='bomb'&&bomb&&bomb.status==='playing')startBombClock();
    else if(activeGame==='spy'&&spy&&!spy.result)startSpyClock();
    else if(activeGame==='taboo'&&taboo&&taboo.phase==='play')startTabooClock();
    else if(activeGame==='catapult'&&cat&&!cat.done)startCatClock();
  }

  /* BOMBA AKSİYONLARI (20 SEVİYE • 8 MODÜL • ZERO-LAG MİKRO DOM + SFX) */
  function shuffleArr(a){return a.slice().sort(()=>Math.random()-0.5);}
  function shuffleDifferent(a){
    if(a.length<=1)return a.slice();
    for(let t=0;t<8;t++){
      const cand=shuffleArr(a);
      if(cand.some((v,i)=>v!==a[i]))return cand;
    }
    return a.slice(1).concat(a[0]);
  }
  function isMinorBombAct(act){
    if(!act)return false;
    if(act.kind==='kp'&&act.val!=='OK')return true;
    if(act.kind==='morse'&&act.dir&&!act.submit)return true;
    if(act.kind==='sw'&&typeof act.i==='number'&&!act.submit)return true;
    if(act.kind==='valve'&&act.dir&&!act.submit)return true;
    if(act.kind==='dial'&&typeof act.col==='number'&&!act.submit)return true;
    if(act.kind==='volt'&&act.which&&!act.submit)return true;
    return false;
  }
  function updateMinorBombDOM(act){
    if(!bomb)return false;
    if(act.kind==='kp'&&bomb.m5){
      const el=document.getElementById('bm-kp-disp');if(!el)return false;
      el.textContent=(bomb.m5.inp||'').padEnd(4,'_');return true;
    }
    if(act.kind==='morse'&&bomb.m6){
      const el=document.getElementById('bm-morse-freq');if(!el)return false;
      el.textContent=MORSE_WORDS[bomb.m6.idx].freq+' MHz';return true;
    }
    if(act.kind==='sw'&&bomb.m7&&typeof act.i==='number'){
      const el=document.getElementById('bm-sw-'+act.i);if(!el)return false;
      const on=bomb.m7.cur[act.i];
      el.classList.toggle('on',on);
      el.innerHTML=`${act.i+1}<br>${on?'AÇIK':'KAPALI'}`;
      return true;
    }
    if(act.kind==='valve'&&bomb.m8){
      ['KUZEY','DOĞU','GÜNEY','BATI'].forEach(d=>{
        const el=document.getElementById('bm-vlv-'+d);
        if(el)el.classList.toggle('sel',bomb.m8.cur===d);
      });
      return Boolean(document.getElementById('bm-vlv-KUZEY'));
    }
    if(act.kind==='dial'&&bomb.m10&&typeof act.col==='number'){
      const el=document.getElementById('bm-dial-'+act.col);if(!el)return false;
      el.textContent=bomb.m10.cols[act.col][bomb.m10.idx[act.col]];return true;
    }
    if(act.kind==='volt'&&bomb.m12){
      const eA=document.getElementById('bm-va'),eB=document.getElementById('bm-vb');
      if(!eA||!eB)return false;
      eA.textContent=bomb.m12.curA;eB.textContent=bomb.m12.curB;return true;
    }
    return false;
  }
  function applyBombAction(act){
    if(!bomb||bomb.status!=='playing'||!act)return false;
    if(act.gid&&bomb.gid&&act.gid!==bomb.gid)return false;
    let changed=false;const prevStrikes=bomb.strikes;
    if(act.kind==='cut'&&bomb.m1&&!bomb.m1.done){
      const i=act.i;if(!bomb.m1.wires[i]||bomb.m1.wires[i].cut)return false;
      bomb.m1.wires[i].cut=true;changed=true;
      if(i===bomb.m1.ans){bomb.m1.done=true;playSfx('ok');praise('✅ Modül 1 (Kablolar) imha edildi!');}
      else{bomb.strikes++;playSfx('err');praise('❌ YANLIŞ KABLO! +1 Hata!');}
    }else if(act.kind==='sym'&&bomb.m2&&!bomb.m2.done){
      if(bomb.m2.order.indexOf(act.sid)<bomb.m2.step)return false;
      changed=true;
      if(bomb.m2.order[bomb.m2.step]===act.sid){
        bomb.m2.step++;playSfx('ok');
        if(bomb.m2.step>=4){bomb.m2.done=true;praise('✅ Modül 2 (Semboller) çözüldü!');}
      }else{
        bomb.strikes++;bomb.m2.step=0;playSfx('err');
        if(act.nextSyms&&Array.isArray(act.nextSyms))bomb.m2.syms=act.nextSyms;
        praise('❌ YANLIŞ SEMBOL SIRASI! Sıra sıfırlandı & semboller karıştı! +1 Hata!');
      }
    }else if(act.kind==='btn'&&bomb.m3&&!bomb.m3.done){
      changed=true;
      const tBtn=(typeof act.sec==='number')?act.sec:bomb.timeLeft;
      const secOk=(act.btn!=='even')||(tBtn%2===0);
      if(act.btn===bomb.m3.ans&&secOk){bomb.m3.done=true;playSfx('ok');praise('✅ Modül 3 (Acil Buton) çözüldü!');}
      else{bomb.strikes++;playSfx('err');praise(act.btn==='even'&&!secOk?'❌ SÜRE ÇİFT DEĞİLDİ! +1 Hata!':'❌ YANLIŞ BUTON AKSİYONU! +1 Hata!');}
    }else if(act.kind==='stroop'&&bomb.m4&&!bomb.m4.done){
      changed=true;
      const curSt=bomb.m4.stages?bomb.m4.stages[bomb.m4.step]:bomb.m4;
      if(act.pick===curSt.ans){
        if(bomb.m4.stages&&bomb.m4.step+1<bomb.m4.stages.length){
          bomb.m4.step++;playSfx('ok');praise(`✅ Renk-Yazı ${bomb.m4.step}/${bomb.m4.stages.length} doğru! Sonraki kelime açıldı!`);
        }else{
          bomb.m4.done=true;playSfx('ok');praise('✅ Modül 4 (Renk-Yazı) çözüldü!');
        }
      }else{bomb.strikes++;playSfx('err');praise('❌ YANLIŞ RENK/YAZI! +1 Hata!');}
    }else if(act.kind==='kp'&&bomb.m5&&!bomb.m5.done){
      if(act.val==='CLR'){if(!bomb.m5.inp)return false;bomb.m5.inp='';changed=true;}
      else if(act.val==='OK'){
        if(typeof act.inp==='string'&&act.inp.length===4)bomb.m5.inp=act.inp;
        if(bomb.m5.inp.length<4){praise('Önce 4 haneli şifreyi gir!');return false;}
        changed=true;
        if(bomb.m5.inp===bomb.m5.ans){bomb.m5.done=true;playSfx('ok');praise('✅ Modül 5 (4 Haneli Şifre) çözüldü!');}
        else{bomb.strikes++;bomb.m5.inp='';playSfx('err');praise('❌ YANLIŞ ŞİFRE! +1 Hata!');}
      }else if(bomb.m5.inp.length<4){bomb.m5.inp+=String(act.val);changed=true;}
    }else if(act.kind==='morse'&&bomb.m6&&!bomb.m6.done){
      if(act.dir){
        bomb.m6.idx=(bomb.m6.idx+act.dir+MORSE_WORDS.length)%MORSE_WORDS.length;changed=true;
      }else if(act.submit){
        if(typeof act.idx==='number')bomb.m6.idx=act.idx;
        changed=true;
        if(MORSE_WORDS[bomb.m6.idx].freq===bomb.m6.ansFreq){bomb.m6.done=true;playSfx('ok');praise('✅ Modül 6 (Mors Frekansı) çözüldü!');}
        else{bomb.strikes++;playSfx('err');praise('❌ YANLIŞ FREKANS! +1 Hata!');}
      }
    }else if(act.kind==='sw'&&bomb.m7&&!bomb.m7.done){
      if(typeof act.i==='number'&&act.i>=0&&act.i<4){bomb.m7.cur[act.i]=!bomb.m7.cur[act.i];changed=true;}
      else if(act.submit){
        if(Array.isArray(act.cur)&&act.cur.length===4)bomb.m7.cur=act.cur.slice();
        changed=true;
        const ok=bomb.m7.cur.every((v,idx)=>v===bomb.m7.ans[idx]);
        if(ok){bomb.m7.done=true;playSfx('ok');praise('✅ Modül 7 (4 Şalter Paneli) çözüldü!');}
        else{bomb.strikes++;playSfx('err');praise('❌ YANLIŞ ŞALTER KOMBİNASYONU! +1 Hata!');}
      }
    }else if(act.kind==='valve'&&bomb.m8&&!bomb.m8.done){
      if(act.dir){bomb.m8.cur=act.dir;changed=true;}
      else if(act.submit){
        if(typeof act.cur==='string'&&act.cur)bomb.m8.cur=act.cur;
        if(!bomb.m8.cur){praise('Önce bir yön (Kuzey/Doğu/Güney/Batı) seç!');return false;}
        changed=true;
        if(bomb.m8.cur===bomb.m8.ans){bomb.m8.done=true;playSfx('ok');praise('✅ Modül 8 (Basınç Vanası) kilitlendi!');}
        else{bomb.strikes++;playSfx('err');praise('❌ YANLIŞ VANA YÖNÜ! +1 Hata!');}
      }
    }else if(act.kind==='mem'&&bomb.m9&&!bomb.m9.done){
      const st=bomb.m9.stage,cur=bomb.m9.stages[st];
      if(!cur)return false;
      changed=true;
      const pressedLabel=cur.btns[act.pos];
      if(act.pos===cur.ansPos){
        bomb.m9.hist.push({pos:act.pos,lbl:pressedLabel});
        bomb.m9.stage++;playSfx('ok');
        if(bomb.m9.stage>=bomb.m9.stages.length){bomb.m9.done=true;praise('✅ Modül 9 (Hafıza Paneli) çözüldü!');}
      }else{
        bomb.strikes++;bomb.m9.stage=0;bomb.m9.hist=[];playSfx('err');
        praise('❌ YANLIŞ HAFIZA TUŞU! Aşama 1\'e döndü! +1 Hata!');
      }
    }else if(act.kind==='dial'&&bomb.m10&&!bomb.m10.done){
      if(typeof act.col==='number'&&act.dir){
        const len=bomb.m10.cols[act.col].length;
        bomb.m10.idx[act.col]=(bomb.m10.idx[act.col]+act.dir+len)%len;changed=true;
      }else if(act.submit){
        if(Array.isArray(act.idx)&&act.idx.length===3)bomb.m10.idx=act.idx.slice();
        changed=true;
        const word=[0,1,2].map(c=>bomb.m10.cols[c][bomb.m10.idx[c]]).join('');
        if(word===bomb.m10.ans){bomb.m10.done=true;playSfx('ok');praise('✅ Modül 10 (Harf Çarkı) kilitlendi!');}
        else{bomb.strikes++;playSfx('err');praise('❌ YANLIŞ 3 HARFLİ KELİME! +1 Hata!');}
      }
    }else if(act.kind==='grid'&&bomb.m11&&!bomb.m11.done){
      changed=true;
      if(bomb.m11.seq[bomb.m11.step]===act.cell){
        bomb.m11.step++;playSfx('ok');
        if(bomb.m11.step>=bomb.m11.seq.length){bomb.m11.done=true;praise('✅ Modül 11 (Koordinat Kilidi) çözüldü!');}
      }else{
        bomb.strikes++;bomb.m11.step=0;playSfx('err');praise('❌ YANLIŞ KOORDİNAT! Sıra sıfırlandı +1 Hata!');
      }
    }else if(act.kind==='volt'&&bomb.m12&&!bomb.m12.done){
      if(act.which==='A'){bomb.m12.curA=Math.max(1,Math.min(5,bomb.m12.curA+act.dir));changed=true;}
      else if(act.which==='B'){bomb.m12.curB=Math.max(1,Math.min(5,bomb.m12.curB+act.dir));changed=true;}
      else if(act.submit){
        if(typeof act.curA==='number')bomb.m12.curA=act.curA;
        if(typeof act.curB==='number')bomb.m12.curB=act.curB;
        changed=true;
        if(bomb.m12.curA===bomb.m12.ansA&&bomb.m12.curB===bomb.m12.ansB){bomb.m12.done=true;playSfx('ok');praise('✅ Modül 12 (Voltaj Dengeleyici) kilitlendi!');}
        else{bomb.strikes++;playSfx('err');praise('❌ YANLIŞ VOLTAJ AYARI! +1 Hata!');}
      }
    }else if(act.kind==='bio'&&bomb.m13&&!bomb.m13.done){
      changed=true;
      if(bomb.m13.pair[bomb.m13.step]===act.code){
        bomb.m13.step++;playSfx('ok');
        if(bomb.m13.step>=2){bomb.m13.done=true;praise('✅ Modül 13 (Biyokilit Çifti) açıldı!');}
      }else{
        bomb.strikes++;bomb.m13.step=0;playSfx('err');praise('❌ YANLIŞ BİYOKİLİT KODU! Sıra sıfırlandı +1 Hata!');
      }
    }else if(act.kind==='core'&&bomb.m14&&!bomb.m14.done){
      changed=true;
      const tCore=(typeof act.sec==='number')?act.sec:bomb.timeLeft;
      const ld=tCore%10,r=bomb.m14.rule;
      const ok=(r==='even'&&ld%2===0)||(r==='odd'&&ld%2===1)||(r==='five'&&(ld===0||ld===5))||(r==='three'&&(ld%3===0));
      if(ok){bomb.m14.done=true;playSfx('ok');praise('☢️ Modül 14 (Çekirdek) tam zamanında kilitlendi!');}
      else{bomb.strikes++;playSfx('err');praise(`❌ YANLIŞ SANİYE (:${ld})! +1 Hata!`);}
    }else if(act.kind==='wof'&&bomb.m15&&!bomb.m15.done){
      const cur=bomb.m15.stages[bomb.m15.step];
      if(!cur)return false;
      changed=true;
      if(act.word===cur.ans){
        bomb.m15.step++;playSfx('ok');
        if(bomb.m15.step>=bomb.m15.stages.length){bomb.m15.done=true;praise('✅ Modül 15 (Ne Yazıyor?) çözüldü!');}
        else praise(`🗣️ Doğru (${bomb.m15.step}/${bomb.m15.stages.length})! Yeni kelime geldi!`);
      }else{
        bomb.strikes++;bomb.m15.step=0;playSfx('err');
        praise('❌ YANLIŞ KELİME! Ne Yazıyor? 1. aşamaya döndü +1 Hata!');
      }
    }else if(act.kind==='cool'&&!bomb.coolUsed){
      const addS=bomb.lvl>=26?15:20;
      bomb.coolUsed=true;bomb.timeLeft+=addS;changed=true;playSfx('ok');praise(`❄️ +${addS} saniye Acil Soğutma uygulandı!`);
    }
    if(!changed)return false;
    if(bomb.strikePenalty&&bomb.strikes>prevStrikes){
      bomb.timeLeft=Math.max(0,bomb.timeLeft-bomb.strikePenalty);
      updateBombTimerDOM();
    }
    const allMods=[bomb.m1,bomb.m2,bomb.m3,bomb.m4,bomb.m5,bomb.m6,bomb.m7,bomb.m8,bomb.m9,bomb.m10,bomb.m11,bomb.m12,bomb.m13,bomb.m14,bomb.m15].filter(Boolean);
    if(allMods.every(m=>m.done)){
      bomb.status='win';stopBombClock();playSfx('win');
      if(!bombCleared.includes(bomb.lvl)){bombCleared.push(bomb.lvl);try{localStorage.setItem('df_bomb_cleared',JSON.stringify(bombCleared));}catch(e){}}
    }else if(bomb.strikes>=bomb.maxStrikes||bomb.timeLeft<=0){
      bomb.status='boom';stopBombClock();playSfx('boom');
    }
    return true;
  }
  function isBombDefuser(){
    return Boolean(bomb&&((isHost&&bomb.defuserIsHost)||(!isHost&&!bomb.defuserIsHost)));
  }
  function commitBombAct(act){
    if(!bomb||bomb.status!=='playing')return;
    if(act.kind==='cool'){if(isBombDefuser())return;}
    else{if(!isBombDefuser())return;}
    act.gid=bomb.gid;
    const minor=isMinorBombAct(act);
    if(!applyBombAction(act))return;
    if(!minor)bomb.rev=(bomb.rev||0)+1;
    if(isHost&&!minor){
      send({type:'BOMB_SYNC',state:bomb});
    }else{
      send({type:'BOMB_ACT',act});
    }
    if(minor&&updateMinorBombDOM(act))return;
    renderMP();
  }

  function pkResolveSafe(){
    if(!pk||pk.revealed||pk.ansPick===null||pk.guessPick===null)return;
    pk.revealed=true;
    const basePts=10*(pk.bet||1),guesserIsHost=!pk.ansIsHost;
    let winGuesser=false,award=basePts;
    if(pk.isPinokyo&&pk.calledLie){winGuesser=true;award=basePts*2;pk.roundMsg=`🤥 TAM İSABET! Pinokyo yalanı yakalandı! (+${award} puan)`;}
    else if(pk.isPinokyo&&!pk.calledLie){winGuesser=false;award=basePts;pk.roundMsg=`😈 PİNOKYO KAZANDI! Yalanı yutturdu! (+${award} puan)`;}
    else if(!pk.isPinokyo&&pk.ansPick===pk.guessPick){winGuesser=true;award=basePts;pk.roundMsg=`💖 RUH EŞİ TAHMİNİ! (+${award} puan)`;}
    else{winGuesser=false;award=basePts;pk.roundMsg=`😂 TAHMİN TUTMADI! Savunma zamanı! (+${award} puan)`;}
    if(winGuesser){if(guesserIsHost)pk.s1+=award;else pk.s2+=award;}
    else{if(pk.ansIsHost)pk.s1+=award;else pk.s2+=award;}
  }
  function applyPkAction(act){
    if(!pk)return;
    if(act.kind==='ans'&&pk.ansPick===null){pk.ansPick=act.val;pkResolveSafe();}
    else if(act.kind==='guess'&&pk.guessPick===null){pk.bet=act.bet||1;pk.calledLie=Boolean(act.calledLie);pk.guessPick=act.val;pkResolveSafe();}
    else if(act.kind==='scen'){if(act.fromHost)pk.t1=act.txt;else pk.t2=act.txt;}
    else if(act.kind==='scVote'){if(act.fromHost&&!pk.v1){pk.v1=act.badge;pk.s2+=10;}else if(!act.fromHost&&!pk.v2){pk.v2=act.badge;pk.s1+=10;}}
    else if(act.kind==='next'){pk.idx=act.idx;pk.ansIsHost=act.ansIsHost;pk.isPinokyo=act.isPinokyo;pk.ansPick=null;pk.guessPick=null;pk.bet=1;pk.calledLie=false;pk.revealed=false;pk.roundMsg='';}
    else if(act.kind==='nextScen'){pk.scIdx=act.scIdx;pk.t1='';pk.t2='';pk.v1='';pk.v2='';}
  }

  function applyStoryAction(act){
    if(!story)return;
    if(act.kind==='add'&&!story.done&&story.lines.length===act.turn){
      story.lines.push({fromHost:act.fromHost,txt:act.txt,clueOut:act.clueOut});
      story.lastClue=act.clueOut;story.turnIsHost=!story.turnIsHost;
      if(story.lines.length>=story.maxTurns)story.done=true;
    }else if(act.kind==='finish'&&!story.done){story.done=true;}
    else if(act.kind==='extend'){story.maxTurns=Math.min(30,act.newMax||(story.maxTurns+4));story.done=false;}
  }

  function fbResolveSafe(){
    if(!fb||fb.phase!=='vote'||!fb.v1||!fb.v2)return;
    fb.phase='reveal';
    let hAdd=0,gAdd=0,notes=[];
    if(fb.v1==='real'){hAdd+=20;notes.push(`🎯 ${isHost?myName:otherName} doğru cevabı bildi! (+20)`);}
    else if(fb.v1==='g'){gAdd+=15;notes.push(`😈 ${isHost?otherName:myName}, ${isHost?myName:otherName}'ı yalanıyla kandırdı! (+15)`);}
    if(fb.v2==='real'){gAdd+=20;notes.push(`🎯 ${isHost?otherName:myName} doğru cevabı bildi! (+20)`);}
    else if(fb.v2==='h'){hAdd+=15;notes.push(`😈 ${isHost?myName:otherName}, ${isHost?otherName:myName}'ı yalanıyla kandırdı! (+15)`);}
    fb.s1+=hAdd;fb.s2+=gAdd;fb.r1+=hAdd;fb.r2+=gAdd;fb.roundNotes=notes;
  }
  function applyFbAction(act){
    if(!fb)return;
    if(act.kind==='bluff'&&fb.phase==='bluff'){
      if(act.fromHost&&!fb.b1)fb.b1=act.txt;else if(!act.fromHost&&!fb.b2)fb.b2=act.txt;
      if(fb.b1&&fb.b2){fb.opts=fbDeterministicOpts(fb);fb.phase='vote';}
    }else if(act.kind==='vote'&&fb.phase==='vote'){
      if(act.fromHost&&!fb.v1)fb.v1=act.optId;else if(!act.fromHost&&!fb.v2)fb.v2=act.optId;
      fbResolveSafe();
    }else if(act.kind==='next'){
      if(act.step>=fb.roundQs.length)fb.phase='summary';
      else{fb.step=act.step;fb.qIdx=fb.roundQs[fb.step];fb.phase='bluff';fb.b1='';fb.b2='';fb.v1='';fb.v2='';fb.opts=[];fb.roundNotes=[];}
    }
  }

  /* 🏹 MANCINIK AKSİYONLARI */
  function applyCatAction(act){
    if(!cat||cat.done)return;
    if(act.kind==='word'&&cat.turnIsHost===act.fromHost){
      const wNorm=normAns(act.word);
      if(cat.words.some(x=>normAns(x.w)===wNorm))return;
      cat.words.push({fromHost:act.fromHost,w:act.word});
      cat.turnIsHost=!cat.turnIsHost;
      catLastTickMs=Date.now();
    }else if(act.kind==='reject'&&cat.words.length>0){
      const last=cat.words.pop();
      cat.turnIsHost=last.fromHost;
      if(last.fromHost)cat.t1=Math.max(1,cat.t1-3);else cat.t2=Math.max(1,cat.t2-3);
      praise(`❌ "${last.w}" reddedildi! Sıra geri döndü (-3sn)`);
    }
  }

  /* 🟩 WORDLE AKSİYONLARI */
  function applyWdAction(act){
    if(!wd)return;
    if(act.kind==='guess'){
      const arr=act.fromHost?wd.g1:wd.g2;
      const done=act.fromHost?wd.d1:wd.d2;
      if(done||arr.length>=6)return;
      const ev=evalWordle(act.word,wd.word);
      arr.push({w:trUp(act.word),ev});
      const won=ev.every(x=>x==='g');
      if(won||arr.length>=6){
        if(act.fromHost){wd.d1=true;wd.w1=won;}else{wd.d2=true;wd.w2=won;}
        if(won&&!wd.winner){
          wd.winner=act.fromHost?'h':'g';
          if(act.fromHost)wd.s1+=1;else wd.s2+=1;
        }
      }
    }
  }

  /* 🔮 TELEPATİ AKSİYONLARI */
  function applyTeleAction(act){
    if(!tele)return;
    if(act.kind==='ans'&&!tele.revealed){
      if(act.fromHost&&!tele.a1)tele.a1=act.txt;
      else if(!act.fromHost&&!tele.a2)tele.a2=act.txt;
      if(tele.a1&&tele.a2){
        tele.revealed=true;
        if(normAns(tele.a1)===normAns(tele.a2)){tele.matched=true;tele.score+=25;tele.streak+=1;}
        else{tele.matched=false;tele.streak=0;}
      }
    }else if(act.kind==='close'&&tele.revealed&&!tele.matched&&!tele.closeUsed){
      tele.closeUsed=true;tele.score+=10;
    }else if(act.kind==='next'){
      tele.idx=act.idx;tele.a1='';tele.a2='';tele.revealed=false;tele.matched=false;tele.closeUsed=false;
    }
  }

  /* 🎯 KİM DAHA YAKIN AKSİYONLARI */
  function applyClsAction(act){
    if(!cls)return;
    if(act.kind==='ans'&&!cls.revealed){
      if(act.fromHost&&cls.g1===null)cls.g1=act.val;
      else if(!act.fromHost&&cls.g2===null)cls.g2=act.val;
      if(cls.g1!==null&&cls.g2!==null){
        cls.revealed=true;
        const real=CLOSEST_QS[cls.idx%CLOSEST_QS.length][1];
        const d1=Math.abs(cls.g1-real),d2=Math.abs(cls.g2-real);
        if(d1<d2){const pts=d1===0?30:15;cls.s1+=pts;cls.resMsg=`🎯 ${isHost?myName:otherName} daha yakın! (+${pts})`;}
        else if(d2<d1){const pts=d2===0?30:15;cls.s2+=pts;cls.resMsg=`🎯 ${isHost?otherName:myName} daha yakın! (+${pts})`;}
        else{cls.s1+=10;cls.s2+=10;cls.resMsg='🤝 İkiniz de eşit uzaklıktasınız! (+10/+10)';}
      }
    }else if(act.kind==='next'){
      cls.idx=act.idx;cls.g1=null;cls.g2=null;cls.revealed=false;cls.resMsg='';
    }
  }

  /* 25 SEVİYELİ DEV BOMBA OLUŞTURUCU (3 -> 10 MODÜL • TÜM MODÜLLERDE ZENGİN DİNAMİKLER) */
  function createBombState(defuserIsHost,lvl){
    lvl=Math.max(1,Math.min(50,Number(lvl)||1));
    const letters=['X','K','M'];
    const serLet=letters[Math.floor(Math.random()*letters.length)];
    const serNum=Math.floor(10+Math.random()*89);
    const serial='TR-'+serNum+serLet;
    const lastDigit=serNum%10;
    const firstDigit=Math.floor(serNum/10);
    const batteries=Math.floor(Math.random()*(lvl>=6?4:3))+1;
    const indicators=['FRK','CAR','SIG','BOB'];
    const indicator=indicators[Math.floor(Math.random()*indicators.length)];
    const ports=['USB','RJ45','HDMI','YOK'];
    const port=ports[Math.floor(Math.random()*ports.length)];

    /* SÜRAT / ADRENALİN SEVİYELERİ: Daha az veya orta sayıda modül ama ÇOK KISA SÜRE! */
    const sprintMap={
      19:{t:65,mods:5,note:'⚡ SÜRAT BOMBASI! Sadece 65 saniyede 5 modül!'},
      24:{t:72,mods:6,note:'⚡ SÜRAT BOMBASI! 72 saniyede 6 modül — nefes alma!'},
      29:{t:78,mods:7,note:'⚡ SÜRAT BOMBASI! 78 saniyede 7 modül!'},
      34:{t:82,mods:7,note:'⚡ SÜRAT BOMBASI! 82 saniyede 7 zorlu modül!'},
      39:{t:88,mods:8,note:'⚡ SÜRAT BOMBASI! 88 saniyede 8 modül + 2 hata hakkı!'},
      44:{t:75,mods:7,note:'🔥 TEK HATA SÜRATİ! 75sn • 7 modül • 1 hata = PATLAMA!'},
      48:{t:95,mods:9,note:'🔥 FİNAL ÖNCESİ SÜRAT! 95sn • 9 modül • 1 hata = PATLAMA!'}
    };
    const isSprint=Boolean(sprintMap[lvl]);

    /* ÇOK DAHA KISA VE ADRENALİN DOLU 50 SEVİYE SÜRE TABLOSU */
    const times=[0,
      95,90,80, 105,100, 115,110, 125,120, 135,
      130,145,140,135,155, 148,140,135,65,130,
      125,120,115,72,118, 130,128,125,78,138,
      135,132,130,82,145, 142,138,135,88,152,
      148,142,138,75,145, 140,135,95,145,165
    ];
    const maxStrikes=(lvl>=42&&lvl<50)?1:(lvl>=21?2:3);
    const strikePenalty=lvl>=31?15:(lvl>=18?10:0);
    const wireCount=lvl<=4?4:(lvl<=10?5:6);
    const usePatterns=lvl>=5;
    const useBlackWire=lvl>=27;

    /* MODÜL 1: 4/5/6 KABLO (Sv.5+ Desenli, Sv.27+ Siyah Kablo + RJ45 Kuralı!) */
    const wCols=[
      {id:'red',hex:'#ef4444',n:'Kırmızı'},{id:'blue',hex:'#3b82f6',n:'Mavi'},
      {id:'yellow',hex:'#eab308',n:'Sarı'},{id:'white',hex:'#f8fafc',n:'Beyaz'},
      {id:'purple',hex:'#a855f7',n:'Mor'}
    ];
    if(useBlackWire)wCols.push({id:'black',hex:'#020617',n:'Siyah'});
    const wires=[];
    for(let i=0;i<wireCount;i++){
      let pat='solid';
      if(usePatterns){const rp=Math.random();pat=rp<0.5?'solid':(rp<0.78?'striped':'dotted');}
      wires.push({...wCols[Math.floor(Math.random()*wCols.length)],cut:false,pat});
    }
    const blackIdx=wires.findIndex(w=>w.id==='black');
    const stripedIdxs=wires.map((w,i)=>w.pat==='striped'?i:-1).filter(i=>i>=0);
    const dottedIdxs=wires.map((w,i)=>w.pat==='dotted'?i:-1).filter(i=>i>=0);
    const redCount=wires.filter(w=>w.id==='red').length;
    const blueCount=wires.filter(w=>w.id==='blue').length;
    let wireAns=0;
    if(useBlackWire&&blackIdx>=0&&port==='RJ45')wireAns=blackIdx>0?(blackIdx-1):(wireCount-1);
    else if(usePatterns&&stripedIdxs.length>=2)wireAns=stripedIdxs[0];
    else if(usePatterns&&dottedIdxs.length===1)wireAns=dottedIdxs[0];
    else if(redCount>=2)wireAns=wires.map(w=>w.id).lastIndexOf('red');
    else if(wires[wireCount-1].id==='yellow'&&redCount===0)wireAns=0;
    else if(blueCount===1)wireAns=wires.findIndex(w=>w.id==='blue');
    else if(lastDigit%2===0)wireAns=Math.min(2,wireCount-1);
    else wireAns=wireCount-1;

    /* MODÜL 2: 12 SEMBOLLÜ & 3 SÜTUNLU KARIŞIK SEMBOLLER (Sv.28+ FRK/BOB ise TERS SIRA 12→1!) */
    const symColKey=lvl<=3?'A':(serLet==='X'?'A':(serLet==='K'?'B':'C'));
    const orderRef=SYM_COLS[symColKey];
    const pickedSyms=shuffleArr(SYMBOLS).slice(0,4);
    const symRev=(lvl>=28&&(indicator==='FRK'||indicator==='BOB'));
    const symOrder=pickedSyms.slice().sort((a,b)=>symRev?(orderRef.indexOf(b.id)-orderRef.indexOf(a.id)):(orderRef.indexOf(a.id)-orderRef.indexOf(b.id))).map(s=>s.id);
    const shuffledDisplay=shuffleArr(pickedSyms.map(s=>s.id));

    /* MODÜL 3: BÜYÜK ACİL BUTON (Sv.26+ 4. Aksiyon: Çift Saniyede Bas!) */
    const bCols=[{id:'red',hex:'#dc2626',n:'Kırmızı'},{id:'blue',hex:'#2563eb',n:'Mavi'},{id:'yellow',hex:'#eab308',n:'Sarı'},{id:'green',hex:'#16a34a',n:'Yeşil'}];
    const bTexts=['PATLAT','TUT','BEKLE','BASMA','BAS','DUR','EVET','HAYIR'];
    const stripCols=[{id:'red',hex:'#ef4444',n:'KIRMIZI'},{id:'blue',hex:'#38bdf8',n:'MAVİ'},{id:'yellow',hex:'#facc15',n:'SARI'},{id:'white',hex:'#f8fafc',n:'BEYAZ'}];
    const btnCol=bCols[Math.floor(Math.random()*bCols.length)];
    const btnText=bTexts[Math.floor(Math.random()*bTexts.length)];
    const strip=lvl>=7?stripCols[Math.floor(Math.random()*stripCols.length)]:null;
    let btnAns='hold';
    if(lvl>=26&&(btnCol.id==='green'||(strip&&strip.id==='yellow')))btnAns='even';
    else if(lvl>=7&&strip.id==='red'&&port==='USB')btnAns='double';
    else if(lvl>=6&&indicator==='BOB'&&batteries>=3)btnAns='tap';
    else if(btnCol.id==='red'&&(btnText==='PATLAT'||btnText==='BASMA'))btnAns='tap';
    else if(batteries>=2&&(btnText==='TUT'||btnText==='DUR'))btnAns='hold';
    else if(btnCol.id==='blue'||btnText==='BEKLE'||btnText==='HAYIR')btnAns='double';

    /* MODÜL 4: RENK-YAZI (Sv.2+ • Sv.13+ 2 Aşama • Sv.29+ 3 Aşama!) */
    let m4=null;
    const allowMod=(reqLvl,modNum)=>isSprint?(modNum<=sprintMap[lvl].mods):(lvl>=reqLvl);
    if(allowMod(2,4)){
      const sCols=[{id:'red',hex:'#ef4444',n:'KIRMIZI'},{id:'blue',hex:'#3b82f6',n:'MAVİ'},{id:'green',hex:'#22c55e',n:'YEŞİL'},{id:'yellow',hex:'#eab308',n:'SARI'}];
      const makeStroop=()=>{
        const ink=sCols[Math.floor(Math.random()*sCols.length)];
        const word=sCols.filter(x=>x.id!==ink.id)[Math.floor(Math.random()*3)];
        const invert=(lvl>=8&&indicator==='FRK');
        let ans=(batteries%2===1)?word.id:ink.id;
        if(invert)ans=(ans===word.id)?ink.id:word.id;
        return {ink,word,ans};
      };
      const stCount=lvl>=29?3:(lvl>=13?2:1);
      if(stCount>1){
        const stages=[];
        for(let k=0;k<stCount;k++)stages.push(makeStroop());
        m4={stages,step:0,done:false};
      }else{
        const st1=makeStroop();
        m4={ink:st1.ink,word:st1.word,ans:st1.ans,done:false};
      }
    }

    /* MODÜL 5: 4 HANELİ ŞİFRE (Sv.4+ • Sv.14+ CAR Ters • Sv.32+ RJ45 ise her hane +1!) */
    let m5=null;
    if(allowMod(4,5)){
      const tagMap={FRK:3,CAR:5,SIG:7,BOB:9};
      let d1=(firstDigit+batteries)%10;
      let d2=(lastDigit+tagMap[indicator])%10;
      let d3=(port==='USB'?4:(port==='RJ45'?6:(port==='HDMI'?8:2)));
      let d4=(d1+d2+d3)%10;
      if(lvl>=32&&port==='RJ45'){d1=(d1+1)%10;d2=(d2+1)%10;d3=(d3+1)%10;d4=(d4+1)%10;}
      const rawPin=`${d1}${d2}${d3}${d4}`;
      const rev=(lvl>=14&&indicator==='CAR');
      const kpKeys=lvl>=22?shuffleArr(['1','2','3','4','5','6','7','8','9','0']):['1','2','3','4','5','6','7','8','9','0'];
      m5={ans:rev?rawPin.split('').reverse().join(''):rawPin,inp:'',keys:kpKeys,done:false};
    }

    /* MODÜL 6: MORS FREKANSI (Sv.6+ • Sv.14+ HDMI +1 • Sv.33+ BOB -1!) */
    let m6=null;
    if(allowMod(6,6)){
      const mwIdx=Math.floor(Math.random()*MORSE_WORDS.length);
      const mw=MORSE_WORDS[mwIdx];
      let shift=(lvl>=14&&port==='HDMI')?1:0;
      if(lvl>=33&&indicator==='BOB')shift-=1;
      const ansIdx=(mwIdx+shift+MORSE_WORDS.length)%MORSE_WORDS.length;
      const startIdx=(ansIdx+1+Math.floor(Math.random()*(MORSE_WORDS.length-1)))%MORSE_WORDS.length;
      m6={code:mw.code,word:mw.w,ansFreq:MORSE_WORDS[ansIdx].freq,idx:startIdx,done:false};
    }

    /* MODÜL 7: 4 ŞALTER (Sv.8+ • Sv.16+ SIG 1&4 ters • Sv.34+ CAR 2&3 ters!) */
    let m7=null;
    if(allowMod(8,7)){
      const ledCols=['red','blue','green'];
      const leds=[0,1,2].map(()=>ledCols[Math.floor(Math.random()*3)]);
      const invSig=(lvl>=16&&indicator==='SIG');
      const invCar=(lvl>=34&&indicator==='CAR');
      const computeSw=ls=>{
        const s1=ls.includes('red');
        const s2=ls.includes('blue')||port==='RJ45';
        const s3=ls.includes('green')&&batteries>=2;
        const s4=lastDigit%2===1;
        return [invSig?!s1:s1, invCar?!s2:s2, invCar?!s3:s3, invSig?!s4:s4];
      };
      let ans=computeSw(leds);
      if(!ans.some(Boolean)){leds[0]=invSig?'blue':'red';ans=computeSw(leds);}
      m7={leds,ans,cur:[false,false,false,false],done:false};
    }

    /* MODÜL 8: BASINÇ VANASI (Sv.10+ • Sv.17+ USB +1 kaydır) */
    let m8=null;
    if(allowMod(10,8)){
      const pressList=['DÜŞÜK','ORTA','YÜKSEK','KRİTİK'];
      const dirs=['KUZEY','DOĞU','GÜNEY','BATI'];
      const press=pressList[Math.floor(Math.random()*pressList.length)];
      let ans='KUZEY';
      if(press==='KRİTİK')ans=(batteries%2===0)?'BATI':'DOĞU';
      else if(press==='YÜKSEK')ans=(indicator==='CAR'||indicator==='SIG')?'GÜNEY':'KUZEY';
      else if(press==='ORTA')ans=(lastDigit>=5)?'DOĞU':'BATI';
      else ans='GÜNEY';
      if(lvl>=17&&port==='USB')ans=dirs[(dirs.indexOf(ans)+1)%4];
      m8={press,ans,cur:'',done:false};
    }

    /* MODÜL 9: HAFIZA PANELİ (Sv.12+ 3 Aşama • Sv.36+ 4 Aşama!) */
    let m9=null;
    if(allowMod(12,9)){
      const b1=shuffleArr([1,2,3,4]),d1=Math.floor(Math.random()*4)+1;
      const a1=d1===1?1:(d1===2?b1.indexOf(4):(d1===3?2:0));
      const l1=b1[a1];
      const b2=shuffleArr([1,2,3,4]),d2=Math.floor(Math.random()*4)+1;
      const a2=d2===1?b2.indexOf(l1):(d2===2?a1:(d2===3?0:b2.indexOf(2)));
      const l2=b2[a2];
      const b3=shuffleArr([1,2,3,4]),d3=Math.floor(Math.random()*4)+1;
      const a3=d3===1?b3.indexOf(l2):(d3===2?b3.indexOf(l1):(d3===3?a2:3));
      const l3=b3[a3];
      const stages=[{disp:d1,btns:b1,ansPos:a1},{disp:d2,btns:b2,ansPos:a2},{disp:d3,btns:b3,ansPos:a3}];
      if(lvl>=36){
        const b4=shuffleArr([1,2,3,4]),d4=Math.floor(Math.random()*4)+1;
        const a4=d4===1?a1:(d4===2?b4.indexOf(l3):(d4===3?a2:b4.indexOf(1)));
        stages.push({disp:d4,btns:b4,ansPos:a4});
      }
      m9={stage:0,hist:[],done:false,stages};
    }

    /* MODÜL 10: 3 HARFLİ ŞİFRE ÇARKI (Sv.15+) */
    let m10=null;
    if(allowMod(15,10)){
      const target=DIAL_WORDS[Math.floor(Math.random()*DIAL_WORDS.length)];
      const others=DIAL_WORDS.filter(w=>w!==target);
      let cols=[[],[],[]];
      for(let attempt=0;attempt<40;attempt++){
        cols=[0,1,2].map(c=>{
          const set=[target[c]];
          while(set.length<4){
            const ch=DIAL_ALPHA[Math.floor(Math.random()*DIAL_ALPHA.length)];
            if(!set.includes(ch))set.push(ch);
          }
          return shuffleArr(set);
        });
        const conflict=others.some(w=>cols[0].includes(w[0])&&cols[1].includes(w[1])&&cols[2].includes(w[2]));
        if(!conflict)break;
      }
      const startIdx=[0,1,2].map(c=>{
        const ansI=cols[c].indexOf(target[c]);
        return (ansI+1+Math.floor(Math.random()*3))%4;
      });
      m10={ans:target,cols,idx:startIdx,done:false};
    }

    /* YENİ MODÜL 11 (Sv.26+): 🧭 3x3 KOORDİNAT KİLİDİ */
    let m11=null;
    if(!isSprint&&lvl>=26){
      const GRID_RULES={
        A1:['B2','C3','A3'],A2:['C1','B2','A1'],A3:['B1','C2','C3'],
        B1:['A3','C2','B3'],B2:['A1','C3','B1'],B3:['C1','A2','B2'],
        C1:['B3','A2','C3'],C2:['A1','B3','C1'],C3:['B2','A1','A3']
      };
      const allCells=Object.keys(GRID_RULES);
      const mark=allCells[Math.floor(Math.random()*allCells.length)];
      const seqLen=lvl>=37?3:2;
      m11={mark,seq:GRID_RULES[mark].slice(0,seqLen),step:0,done:false};
    }

    /* YENİ MODÜL 12 (Sv.30+): 🧮 VOLTAJ DENGELEYİCİ (A & B BOBİNİ) */
    let m12=null;
    if(!isSprint&&lvl>=30){
      const vList=[240,360,480,600];
      const vCols=[{id:'KIRMIZI',hex:'#ef4444'},{id:'MAVİ',hex:'#38bdf8'},{id:'SARI',hex:'#facc15'}];
      const volt=vList[Math.floor(Math.random()*vList.length)];
      const vCol=vCols[Math.floor(Math.random()*vCols.length)];
      const baseA=volt===240?1:(volt===360?2:(volt===480?3:4));
      const ansA=((baseA+(vCol.id==='KIRMIZI'?1:(vCol.id==='MAVİ'?2:0))+batteries)%5)+1;
      const ansB=((lastDigit+(port==='USB'?1:(port==='HDMI'?2:3)))%5)+1;
      m12={volt,vCol,ansA,ansB,curA:1,curB:1,done:false};
    }

    /* YENİ MODÜL 13 (Sv.35+): 🧬 BİYOKİLİT ÇİFTİ (6 RENKLİ KOD) */
    let m13=null;
    if(!isSprint&&lvl>=35){
      const codes=[
        {c:'K1',hex:'#dc2626'},{c:'M2',hex:'#2563eb'},{c:'S3',hex:'#ca8a04'},
        {c:'Y4',hex:'#16a34a'},{c:'B5',hex:'#7c3aed'},{c:'P6',hex:'#db2777'}
      ];
      const pMap={
        FRK:port==='USB'?['K1','Y4']:['M2','P6'],
        CAR:port==='RJ45'?['S3','B5']:['Y4','K1'],
        SIG:lastDigit%2===0?['B5','M2']:['P6','S3'],
        BOB:batteries>=2?['K1','P6']:['M2','Y4']
      };
      m13={codes:shuffleArr(codes),pair:pMap[indicator],step:0,done:false};
    }

    /* YENİ MODÜL 14 (Sv.40+): ☢️ ÇEKİRDEK STABİLİZATÖR (SON SANİYE ZAMANLAMA!) */
    let m14=null;
    if(!isSprint&&lvl>=40){
      const cDefs=[
        {name:'ALFA',rule:'even',desc:'Süre son rakamı ÇİFT (0,2,4,6,8)'},
        {name:'BETA',rule:'odd',desc:'Süre son rakamı TEK (1,3,5,7,9)'},
        {name:'GAMA',rule:'five',desc:'Süre son rakamı 0 veya 5'},
        {name:'OMEGA',rule:'three',desc:'Süre son rakamı 3\'ün katı (0,3,6,9)'}
      ];
      const pick=cDefs[Math.floor(Math.random()*cDefs.length)];
      m14={name:pick.name,rule:pick.rule,done:false};
    }

    /* YENİ MODÜL 15 (Sv.3+): 🗣️ NE YAZIYOR? ("EVET / HAYIR / YOK / BOŞ" — ELRAENN MODU!) */
    let m15=null;
    if(!isSprint&&lvl>=3){
      const stCnt=lvl>=20?3:2;
      const stages=[];
      for(let k=0;k<stCnt;k++){
        const dObj=WOF_DISP[Math.floor(Math.random()*WOF_DISP.length)];
        const btns=shuffleArr(WOF_POOL).slice(0,6);
        const refWord=btns[dObj.pos];
        const ans=WOF_LISTS[refWord].find(w=>btns.includes(w))||refWord;
        stages.push({disp:dObj.t,btns,ans});
      }
      m15={stages,step:0,done:false};
    }

    const diffTag=isSprint?'⚡ SÜRAT'
      :(lvl<=5?'🟢 Hızlı Başlangıç':(lvl<=15?'🟡 Sıkı Orta':(lvl<=25?'🟠 Zorlu':(lvl<=39?'🔴 Usta':(lvl<50?'💀 Ölümcül':'👑 KIYAMET')))));
    const lvlNote=isSprint?sprintMap[lvl].note
      :lvl===1?'Hızlandırılmış Tempo: 95sn • 3 Temel Modül!'
      :lvl===3?'🗣️ YENİ EĞLENCELİ MODÜL: Ne Yazıyor? (EVET / HAYIR / YOK / BOŞ)!'
      :lvl===26?'🆕 YENİ MODÜL 11 (3x3 Koordinat) + Butonda Çift Saniye Kuralı!'
      :lvl===27?'🆕 Modül 1: Siyah Kablo + RJ45 Kuralı Eklendi!'
      :lvl===28?'🆕 Modül 2: FRK/BOB Etiketinde Semboller TERSTEN (12→1)!'
      :lvl===30?'🆕 YENİ MODÜL 12 (Voltaj Dengeleyici) Açıldı!'
      :lvl===31?'⚠️ Her Hata Artık -15 Saniye Götürür!'
      :lvl===32?'🆕 Modül 5: RJ45 Portunda Her Şifre Hanesi +1 Kayar!'
      :lvl===33?'🆕 Modül 6: BOB Etiketinde Mors 1 Frekans GERİ Kayar!'
      :lvl===34?'🆕 Modül 7: CAR Etiketinde Şalter 2 & 3 Tersine Döner!'
      :lvl===35?'🆕 YENİ MODÜL 13 (Biyokilit Çifti) Açıldı!'
      :lvl===36?'🆕 Modül 9 (Hafıza) Artık 4 Aşamalı!'
      :lvl===40?'☢️ YENİ MODÜL 14 (Çekirdek — Son Saniye Zamanlama Kilidi)!'
      :lvl===42?'💀 ÖLÜMCÜL MOD BAŞLADI: TEK HATA HAKKI (1 Hata = PATLAMA)!'
      :lvl===50?'👑 BÜYÜK FİNAL — TÜM 15 MODÜL • 165 SANİYE!'
      :`Seviye ${lvl}: Süre Baskısı & Karmaşık Kurallar!`;

    return {
      gid:Date.now()+Math.floor(Math.random()*9999),rev:1,defuserIsHost,lvl,isSprint,diffTag,lvlNote,serial,serLet,batteries,indicator,port,coolUsed:false,
      timeLeft:times[lvl]||130,
      strikes:0,maxStrikes,strikePenalty,status:'playing',
      m1:{wires,ans:wireAns,done:false,usePatterns,useBlackWire},
      m2:{syms:shuffledDisplay,order:symOrder,colKey:symColKey,rev:symRev,step:0,done:false},
      m3:{col:btnCol,text:btnText,strip,ans:btnAns,done:false},
      m4,m5,m6,m7,m8,m9,m10,m11,m12,m13,m14,m15
    };
  }

  function drawSixFibbageQs(){
    let pool=FIBBAGE_QS.map((_,i)=>i).filter(i=>!fbUsed.includes(i));
    if(pool.length<6){fbUsed=[];pool=FIBBAGE_QS.map((_,i)=>i);}
    pool.sort(()=>Math.random()-0.5);
    const chosen=pool.slice(0,6);fbUsed.push(...chosen);return chosen;
  }

  function hostStartGame(game,opts){
    opts=opts||{};
    const nowMs=Date.now();
    if(game!=='menu'&&game===lastStartGame&&nowMs-lastStartMs<420)return;
    lastStartGame=game;lastStartMs=nowMs;
    stopAllGameClocks();
    if(game==='menu'){activeGame='menu';send({type:'GOTO',game:'menu'});renderMP();return;}
    if(game==='bomb'){
      const defHost=opts.swap?(bomb?!bomb.defuserIsHost:true):true;
      bomb=createBombState(defHost,opts.lvl||1);bombManCol='A';
      activeGame='bomb';send({type:'GOTO',game:'bomb',state:bomb});startBombClock();renderMP();return;
    }
    if(game==='spy'){
      const nextSpy=(spyLastHost===null)?(Math.random()>0.5):!spyLastHost;spyLastHost=nextSpy;
      let sPool=SPY_LOCS.map((_,i)=>i).filter(i=>!spyUsedLocs.includes(i));if(!sPool.length){spyUsedLocs=[];sPool=SPY_LOCS.map((_,i)=>i);}const locIdx=sPool[Math.floor(Math.random()*sPool.length)];spyUsedLocs.push(locIdx);if(spyUsedLocs.length>15)spyUsedLocs.shift();const locObj=SPY_LOCS[locIdx];const rIdx=Math.floor(Math.random()*locObj.roles.length);spy={locIdx,roleIdx:rIdx,spyIsHost:nextSpy,timeLeft:240,jokerUsed:false,result:null,score:{...spyScore}};spyMode='cross';spyQuery='';
      spyLocalCrossed=[];activeGame='spy';send({type:'GOTO',game:'spy',state:spy});startSpyClock();renderMP();return;
    }
    if(game==='pinokyo'){
      const s1=pk?pk.s1:0,s2=pk?pk.s2:0;
      pk={mode:opts.mode||'scenario',idx:0,scIdx:0,s1,s2,ansIsHost:true,isPinokyo:Math.random()<0.45,ansPick:null,guessPick:null,bet:1,calledLie:false,revealed:false,roundMsg:'',t1:'',t2:'',v1:'',v2:''};
      activeGame='pinokyo';send({type:'GOTO',game:'pinokyo',state:pk});renderMP();return;
    }
    if(game==='taboo'){
      const s1=taboo?taboo.s1:0,s2=taboo?taboo.s2:0,nextSpk=taboo?!taboo.speakerIsHost:true;
      let tPool=TABOO_TOPICS.map((_,i)=>i).filter(i=>!tabooUsed.includes(i));if(!tPool.length){tabooUsed=[];tPool=TABOO_TOPICS.map((_,i)=>i);}const tIdx=tPool[Math.floor(Math.random()*tPool.length)];tabooUsed.push(tIdx);if(tabooUsed.length>18)tabooUsed.shift();
      taboo={topicIdx:tIdx,speakerIsHost:nextSpk,phase:'pick',banned:[],timeLeft:90,s1,s2,winSpeaker:false,resMsg:'',penalty:''};
      tabooLocalSel=[];activeGame='taboo';send({type:'GOTO',game:'taboo',state:taboo});renderMP();return;
    }
    if(game==='story'){
      const maxTurns=opts.maxTurns||(story?story.maxTurns:12);
      const tIdx=(typeof opts.tIdx==='number')?opts.tIdx:Math.floor(Math.random()*STORY_THEMES.length);
      story={theme:STORY_THEMES[tIdx%STORY_THEMES.length],themeIdx:tIdx%STORY_THEMES.length,maxTurns,turnIsHost:Math.random()>0.5,lines:[],lastClue:'',done:false};
      activeGame='story';send({type:'GOTO',game:'story',state:story});renderMP();return;
    }
    if(game==='fibbage'){
      const s1=fb?fb.s1:0,s2=fb?fb.s2:0,roundQs=drawSixFibbageQs();
      fb={roundQs,step:0,qIdx:roundQs[0],seed:Math.floor(Math.random()*1000),phase:'bluff',b1:'',b2:'',v1:'',v2:'',opts:[],roundNotes:[],s1,s2,r1:0,r2:0};
      activeGame='fibbage';send({type:'GOTO',game:'fibbage',state:fb});renderMP();return;
    }
    if(game==='catapult'){
      const s1=cat?cat.s1:0,s2=cat?cat.s2:0;
      let cPool=CATAPULT_CATS.map((_,i)=>i).filter(i=>!catUsed.includes(i));if(!cPool.length){catUsed=[];cPool=CATAPULT_CATS.map((_,i)=>i);}const cIdx=cPool[Math.floor(Math.random()*cPool.length)];catUsed.push(cIdx);if(catUsed.length>10)catUsed.shift();
      cat={catIdx:cIdx,turnIsHost:Math.random()>0.5,t1:45,t2:45,words:[],done:false,resMsg:'',s1,s2};
      activeGame='catapult';send({type:'GOTO',game:'catapult',state:cat});startCatClock();renderMP();return;
    }
    if(game==='wordle'){
      const s1=wd?wd.s1:0,s2=wd?wd.s2:0;
      let wPool=MP_WORDLE_WORDS.filter(w=>!wdUsed.includes(w));if(!wPool.length){wdUsed=[];wPool=MP_WORDLE_WORDS;}const word=wPool[Math.floor(Math.random()*wPool.length)];wdUsed.push(word);if(wdUsed.length>30)wdUsed.shift();
      wd={word,g1:[],g2:[],d1:false,d2:false,w1:false,w2:false,winner:'',s1,s2};
      activeGame='wordle';send({type:'GOTO',game:'wordle',state:wd});renderMP();return;
    }
    if(game==='telepathy'){
      const score=tele?tele.score:0,streak=tele?tele.streak:0;
      const idx=tele?(tele.idx+1)%TELEPATHY_PROMPTS.length:Math.floor(Math.random()*TELEPATHY_PROMPTS.length);
      tele={idx,a1:'',a2:'',revealed:false,matched:false,closeUsed:false,score,streak};
      activeGame='telepathy';send({type:'GOTO',game:'telepathy',state:tele});renderMP();return;
    }
    if(game==='closest'){
      const s1=cls?cls.s1:0,s2=cls?cls.s2:0;
      const idx=cls?(cls.idx+1)%CLOSEST_QS.length:Math.floor(Math.random()*CLOSEST_QS.length);
      cls={idx,g1:null,g2:null,revealed:false,resMsg:'',s1,s2};
      activeGame='closest';send({type:'GOTO',game:'closest',state:cls});renderMP();return;
    }
  }

  function hostResolveTabooCatch(idx){
    if(!taboo||taboo.phase!=='play')return;
    const caughtWord=taboo.banned[idx]||'Yasak kelime';
    stopTabooClock();taboo.phase='done';taboo.winSpeaker=false;
    if(taboo.speakerIsHost)taboo.s2+=15;else taboo.s1+=15;
    taboo.resMsg=`🚨 YAKALANDI! Anlatıcı "${caughtWord}" kelimesini ağzından kaçırdı! (+15 puan Avcıya)`;
    taboo.penalty=TABOO_PENALTIES[Math.floor(Math.random()*TABOO_PENALTIES.length)];
    send({type:'TABOO_SYNC',state:taboo});renderMP();
  }
  function hostResolveSpyGuess(idx){
    if(!spy||spy.result)return;
    const win=(idx===spy.locIdx);
    if(win){if(spy.spyIsHost)spyScore.h++;else spyScore.g++;spy.result='🕵️‍♂️ GİZLİ CASUS MEKÂNI DOĞRU TAHMİN EDİP KAZANDI!';}
    else{if(spy.spyIsHost)spyScore.g++;else spyScore.h++;spy.result='🛡️ CASUS YANLIŞ MEKÂN SEÇTİ! DİĞER OYUNCU KAZANDI!';}
    spy.score={...spyScore};stopSpyClock();send({type:'SPY_SYNC',state:spy});renderMP();
  }
  function hostResolveSpyCatch(){
    if(!spy||spy.result)return;
    if(spy.spyIsHost)spyScore.g++;else spyScore.h++;
    spy.score={...spyScore};stopSpyClock();
    spy.result='🚨 CASUS AÇIK VERDİ VE YAKALANDI! SAVUNAN OYUNCU KAZANDI!';
    send({type:'SPY_SYNC',state:spy});renderMP();
  }

  function pushFullSync(){
    send({type:'FULL_SYNC',activeGame,bomb,spy,pk,taboo,story,fb,cat,wd,tele,cls,spyScore,bombCleared,hostName:myName});
  }

  function handleData(d){
    if(!d||!d.type)return;
    lastPong=Date.now();
    if(d.type==='PING'){send({type:'PONG',t:d.t});return;}
    if(d.type==='PONG'){pingMs=Math.max(1,Date.now()-(d.t||Date.now()));updatePingBadge(0);return;}

    if(d.type==='HELLO'){
      otherName=String(d.name||'Partner').slice(0,24);
      praise(`🌐 ${otherName} odaya bağlandı!`);
      if(isHost&&activeGame!=='menu'){pushFullSync();restartActiveClockIfHost();}
      renderMP();
    }else if(d.type==='CHAT'){chatLog.push({who:otherName,txt:String(d.txt||'').slice(0,200)});if(chatLog.length>25)chatLog.shift();updateChatOnly();}
    else if(d.type==='REACT'){praise(`${otherName}: ${d.txt}`);chatLog.push({who:otherName,txt:d.txt});if(chatLog.length>25)chatLog.shift();updateChatOnly();}
    else if(d.type==='REQ_FULL_SYNC'){if(isHost)pushFullSync();}
    else if(d.type==='FULL_SYNC'){
      stopAllGameClocks();
      activeGame=d.activeGame||'menu';
      bomb=d.bomb||null;spy=d.spy||null;pk=d.pk||null;taboo=d.taboo||null;
      story=d.story||null;fb=d.fb||null;cat=d.cat||null;wd=d.wd||null;tele=d.tele||null;cls=d.cls||null;
      if(d.spyScore)spyScore=d.spyScore;
      if(Array.isArray(d.bombCleared))bombCleared=d.bombCleared;
      if(d.hostName&&!isHost)otherName=d.hostName;
      if(activeGame==='bomb'&&bomb&&bomb.status==='playing')startBombClock();
      if(activeGame==='spy'&&spy&&!spy.result)startSpyClock();
      if(activeGame==='taboo'&&taboo&&taboo.phase==='play')startTabooClock();
      if(activeGame==='catapult'&&cat&&!cat.done)startCatClock();
      praise('🔄 Ekranlar senkronize edildi!');renderMP();
    }else if(d.type==='REQ_START'){if(isHost)hostStartGame(d.game,d.opts);}
    else if(d.type==='REQ_PK_NEXT'){if(isHost&&pk&&pk.revealed&&pk.idx===d.curIdx){const act={kind:'next',idx:pk.idx+1,ansIsHost:!pk.ansIsHost,isPinokyo:Math.random()<0.45};applyPkAction(act);send({type:'PK_ACT',act});renderMP();}}
    else if(d.type==='REQ_PK_NEXT_SCEN'){if(isHost&&pk&&pk.scIdx===d.curScIdx){const nextIdx=d.rnd?Math.floor(Math.random()*SCENARIOS.length):(pk.scIdx+1)%SCENARIOS.length;const act={kind:'nextScen',scIdx:nextIdx};applyPkAction(act);send({type:'PK_ACT',act});renderMP();}}
    else if(d.type==='REQ_FB_NEXT'){if(isHost&&fb&&fb.phase==='reveal'&&fb.step===d.curStep){const act={kind:'next',step:fb.step+1};applyFbAction(act);send({type:'FB_ACT',act});renderMP();}}
    else if(d.type==='REQ_TB_CATCH'){if(isHost&&taboo&&taboo.phase==='play')hostResolveTabooCatch(d.idx);}
    else if(d.type==='REQ_SPY_GUESS'){if(isHost&&spy&&!spy.result)hostResolveSpyGuess(d.idx);}
    else if(d.type==='REQ_SPY_CATCH'){if(isHost&&spy&&!spy.result)hostResolveSpyCatch();}
    else if(d.type==='REQ_TELE_NEXT'){if(isHost&&tele&&tele.revealed&&tele.idx===d.curIdx){const act={kind:'next',idx:(tele.idx+1)%TELEPATHY_PROMPTS.length};applyTeleAction(act);send({type:'TELE_ACT',act});renderMP();}}
    else if(d.type==='REQ_CLS_NEXT'){if(isHost&&cls&&cls.revealed&&cls.idx===d.curIdx){const act={kind:'next',idx:(cls.idx+1)%CLOSEST_QS.length};applyClsAction(act);send({type:'CLS_ACT',act});renderMP();}}
    else if(d.type==='GOTO'){
      stopAllGameClocks();activeGame=d.game;
      if(d.state){
        if(d.game==='bomb'){bomb=d.state;bombManCol='A';}
        if(d.game==='spy'){spy=d.state;spyLocalCrossed=[];}
        if(d.game==='pinokyo')pk=d.state;
        if(d.game==='taboo'){taboo=d.state;tabooLocalSel=[];}
        if(d.game==='story')story=d.state;
        if(d.game==='fibbage')fb=d.state;
        if(d.game==='catapult')cat=d.state;
        if(d.game==='wordle')wd=d.state;
        if(d.game==='telepathy')tele=d.state;
        if(d.game==='closest')cls=d.state;
      }
      if(d.game==='bomb'&&bomb&&bomb.status==='playing')startBombClock();
      if(d.game==='spy'&&spy&&!spy.result)startSpyClock();
      if(d.game==='taboo'&&taboo&&taboo.phase==='play')startTabooClock();
      if(d.game==='catapult'&&cat&&!cat.done)startCatClock();
      renderMP();
    }else if(d.type==='BOMB_TICK'){
      if(bomb&&bomb.status==='playing'){
        if(d.gid&&bomb.gid&&d.gid!==bomb.gid)return;
        if(typeof d.rev==='number'&&(bomb.rev||0)>d.rev)return;
        bomb.timeLeft=d.timeLeft;updateBombTimerDOM();
      }
    }
    else if(d.type==='BOMB_ACT'){
      if(!applyBombAction(d.act))return;
      const minor=isMinorBombAct(d.act);
      if(!minor){
        bomb.rev=(bomb.rev||0)+1;
        if(isHost)send({type:'BOMB_SYNC',state:bomb});
      }
      const amDef=isBombDefuser();
      if(minor){
        if(amDef&&updateMinorBombDOM(d.act))return;
        if(!amDef)return;
      }
      renderMP();
    }
    else if(d.type==='BOMB_SYNC'){
      if(!d.state)return;
      const prevStatus=bomb?bomb.status:'';
      bomb=d.state;
      if(bomb.status==='win'&&prevStatus==='playing'){
        playSfx('win');
        if(!bombCleared.includes(bomb.lvl)){bombCleared.push(bomb.lvl);try{localStorage.setItem('df_bomb_cleared',JSON.stringify(bombCleared));}catch(e){}}
      }else if(bomb.status==='boom'&&prevStatus==='playing'){
        playSfx('boom');
      }
      if(bomb.status!=='playing')stopBombClock();
      renderMP();
    }
    else if(d.type==='SPY_TICK'){if(spy&&!spy.result){spy.timeLeft=d.timeLeft;updateSpyTimerDOM();}}
    else if(d.type==='SPY_SYNC'){spy=d.state;if(spy&&spy.score)spyScore=spy.score;if(spy&&spy.result)stopSpyClock();renderMP();}
    else if(d.type==='PK_ACT'){applyPkAction(d.act);renderMP();}
    else if(d.type==='PK_SYNC'){pk=d.state;renderMP();}
    else if(d.type==='TABOO_TICK'){if(taboo&&taboo.phase==='play'){taboo.timeLeft=d.timeLeft;updateTabooTimerDOM();}}
    else if(d.type==='TABOO_SYNC'){taboo=d.state;if(taboo&&taboo.phase==='play')startTabooClock();else stopTabooClock();renderMP();}
    else if(d.type==='STORY_ACT'){applyStoryAction(d.act);renderMP();}
    else if(d.type==='FB_ACT'){applyFbAction(d.act);renderMP();}
    else if(d.type==='SPY_JOKER'){if(spy)spy.jokerUsed=true;}
    else if(d.type==='CAT_TICK'){if(cat&&!cat.done){cat.t1=d.t1;cat.t2=d.t2;updateCatClocksDOM();}}
    else if(d.type==='CAT_ACT'){
      applyCatAction(d.act);
      if(isHost&&cat)send({type:'CAT_SYNC',state:cat});
      renderMP();
    }
    else if(d.type==='CAT_SYNC'){cat=d.state;if(cat&&cat.done)stopCatClock();renderMP();}
    else if(d.type==='WD_ACT'){
      const hadWinner=Boolean(wd&&wd.winner);
      applyWdAction(d.act);
      if(isHost&&wd&&(wd.winner||(wd.d1&&wd.d2)))send({type:'WD_SYNC',state:wd});
      const elOth=document.getElementById('mp-wd-oth');
      if(wd&&!wd.winner&&!(wd.d1&&wd.d2)&&!hadWinner&&elOth&&d.act&&d.act.fromHost!==isHost){
        const og=isHost?wd.g2:wd.g1;
        const prev=og.length?og.map(x=>x.ev.map(e=>e==='g'?'🟩':(e==='y'?'🟨':'⬛')).join('')).join(' &nbsp; '):'Henüz tahmin yok...';
        elOth.innerHTML=`<strong>${esc(otherName)}'nın İlerlemesi (${og.length}/6):</strong> ${prev}`;
        return;
      }
      renderMP();
    }
    else if(d.type==='WD_SYNC'){wd=d.state;renderMP();}
    else if(d.type==='TELE_ACT'){applyTeleAction(d.act);renderMP();}
    else if(d.type==='CLS_ACT'){applyClsAction(d.act);renderMP();}
  }

  function setupConn(c){
    const oldConn=conn;
    conn=c;
    if(oldConn&&oldConn!==c){try{oldConn.close();}catch(e){}}
    c.on('open',()=>{
      if(conn!==c)return;
      clearConnectTimer();statusText='Bağlandı!';
      send({type:'HELLO',name:myName});startPing();
      praise('🎉 Bağlantı kuruldu! Artık birlikte oynayabilirsiniz!');renderMP();
    });
    c.on('data',d=>{if(conn===c)handleData(d);});
    c.on('close',()=>{
      if(conn!==c)return;
      clearConnectTimer();stopPing();stopAllGameClocks();
      conn=null;
      if(isHost&&peer&&!peer.destroyed){
        /* HOST ODASI AÇIK KALIR! Misafir aynı 4 haneli kodla tekrar bağlanabilir! */
        statusText=`Karşı taraf ayrıldı — aynı kodla (#${roomCode}) tekrar katılabilir!`;
        praise(`⚠️ ${otherName} ayrıldı. Oda #${roomCode} hâlâ açık, tekrar katılabilir!`);
      }else{
        statusText=`Bağlantı kesildi — aynı kodla (#${roomCode||'----'}) tekrar katılabilirsin.`;
        roomCode='';
      }
      renderMP();
    });
    c.on('error',err=>{
      if(conn!==c)return;
      console.warn('[MP8 Conn Err]',err);
      if(!isConnected()){statusText='Bağlantı hatası oluştu';renderMP();}
    });
  }

  function renderBombWiresSVG(m1){
    const n=m1.wires.length,h=28+n*24;
    return `<svg viewBox="0 0 260 ${h}" style="width:100%;background:#0b111c;border-radius:10px;border:1px solid #334155">
      <rect x="26" y="8" width="14" height="${h-16}" rx="4" fill="#334155"/>
      <rect x="234" y="8" width="14" height="${h-16}" rx="4" fill="#334155"/>
      ${m1.wires.map((w,i)=>{
        const y=22+i*24;
        const click=m1.done||w.cut?'':`onclick="MP1.bombCut(${i})"`;
        if(w.cut){
          return `<text x="12" y="${y+4}" font-size="11" font-weight="900" fill="#94a3b8">${i+1}.</text>
                  <line x1="40" y1="${y}" x2="110" y2="${y-4}" stroke="${w.hex}" stroke-width="7" stroke-linecap="round"/>
                  <line x1="164" y1="${y+4}" x2="234" y2="${y}" stroke="${w.hex}" stroke-width="7" stroke-linecap="round"/>
                  <text x="137" y="${y+4}" text-anchor="middle" font-size="10" fill="#94a3b8">✂️ KESİLDİ</text>`;
        }
        const patOverlay=w.pat==='striped'
          ?`<path d="M40 ${y} Q137 ${y+(i%2?8:-8)} 234 ${y}" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-dasharray="10,10"/>`
          :(w.pat==='dotted'
            ?`<path d="M40 ${y} Q137 ${y+(i%2?8:-8)} 234 ${y}" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="1,13" stroke-linecap="round"/>`
            :'');
        return `<g style="cursor:pointer" ${click}>
          <text x="12" y="${y+4}" font-size="11" font-weight="900" fill="#fde047">${i+1}.</text>
          <path d="M40 ${y} Q137 ${y+(i%2?8:-8)} 234 ${y}" fill="none" stroke="${w.hex}" stroke-width="10" stroke-linecap="round"/>
          ${patOverlay}
          <circle cx="33" cy="${y}" r="4" fill="#94a3b8"/><circle cx="241" cy="${y}" r="4" fill="#94a3b8"/>
        </g>`;
      }).join('')}
    </svg>`;
  }

  function renderMP(){
    const root=document.getElementById('mp1-root');if(!root)return;
    const sameGame=(activeGame===lastRenderedGame);
    const savedScrollY=sameGame?(window.scrollY||window.pageYOffset||0):0;
    const oldChatEl=document.getElementById('mp-chat-list');
    const savedChatTop=oldChatEl?oldChatEl.scrollTop:0;
    lastRenderedGame=activeGame;
    const activeId=document.activeElement&&document.activeElement.id;
    const snapIds=['mp-chat-inp','pk-sc-inp','st-inp','fb-inp','tb-c1','tb-c2','cat-inp','wd-inp','tele-inp','cls-inp','mp-spy-filter'];
    const savedVals={},savedPos={};
    snapIds.forEach(id=>{
      const el=document.getElementById(id);
      if(el){savedVals[id]=el.value;if(typeof el.selectionStart==='number')savedPos[id]=el.selectionStart;}
    });

    if(!isConnected()){
      root.innerHTML=`<div class="mp-lobby">
        <div style="font-size:2.4rem;margin-bottom:4px">🌐</div>
        <h3 style="color:#38bdf8;margin-bottom:6px">2 Kişilik Online Oyun Odası (10 Oyun • v8.0 FİNAL)</h3>
        <p style="font-size:.82rem;color:#94a3b8;margin-bottom:12px">Biriniz <strong>Oda Kur</strong> deyip 4 haneli kodu söylesin, diğeriniz aynı kodu yazıp <strong>Katıl</strong> desin. Partnerin çıkarsa aynı kodla geri gelebilir!</p>
        <div style="margin-bottom:12px">
          <label style="font-size:.75rem;color:#94a3b8;display:block;margin-bottom:4px">Oyundaki Adın:</label>
          <input id="mp-name-inp" class="mp-inp" style="letter-spacing:1px;width:200px" value="${esc(myName)}" oninput="MP1.setName(this.value)"/>
        </div>
        ${roomCode?`<div>
          <div style="font-size:.78rem;color:#fbbf24;font-weight:800">${isHost?'ODA KODUNUZ (Partnerine söyle):':'BAĞLANILAN ODA:'}</div>
          <div class="mp-code-big">${esc(roomCode)}</div>
          <div style="font-size:.79rem;color:#cbd5e1;margin-bottom:10px">⏳ ${esc(statusText)}</div>
          <button type="button" class="mp-btn red" onclick="MP1.disconnect()">✕ Odayı Kapat & Kodu Sıfırla</button>
        </div>`:`
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px">
          <button type="button" class="mp-btn blue" onclick="MP1.createRoom()">✨ Yeni Oda Kur</button>
        </div>
        <div style="border-top:1px solid #334155;padding-top:14px">
          <div style="font-size:.78rem;color:#cbd5e1;margin-bottom:6px;font-weight:700">Veya Oda Koduyla Katıl:</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
            <input id="mp-join-inp" class="mp-inp" maxlength="4" placeholder="1234" inputmode="numeric" onkeydown="if(event.key==='Enter')MP1.joinRoom()"/>
            <button type="button" class="mp-btn pink" onclick="MP1.joinRoom()">🚀 Odaya Katıl</button>
          </div>
          ${statusText&&statusText!=='Bağlı değil'?`<div style="font-size:.76rem;color:#fca5a5;margin-top:8px">⚠️ ${esc(statusText)}</div>`:''}
        </div>`}
      </div>`;
      return;
    }

    const bar=`<div class="mp-status">
      <div><span class="mp-dot"></span><strong>Oda #${esc(roomCode)}</strong> • ${esc(myName)} & ${esc(otherName)} <span id="mp-ping-badge" class="mp-ping">🟢 ${pingMs>0?pingMs+'ms':'Canlı'}</span><button id="mp-reconn-btn" type="button" class="mp-reconn-btn" style="display:none" onclick="MP1.reconnectNow()">⚡ Yeniden Bağlan</button></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="mp-btn" style="padding:4px 9px;min-height:30px;font-size:.72rem" onclick="MP1.syncNow()">🔄 Senkronize Et</button>
        <button type="button" class="mp-btn" style="padding:4px 9px;min-height:30px;font-size:.72rem" onclick="MP1.backToArena()">🎮 10 Oyun Menüsü</button>
      </div>
    </div>`;

    let body='';
    if(activeGame==='menu'){
      body=`<div style="text-align:center;margin-bottom:10px">
        <h3 style="color:#fbbf24">🎮 Birlikte Oynayacağınız Online Oyunu Seçin (10 Oyun)</h3>
        <p style="font-size:.8rem;color:#94a3b8">Herhangi biriniz seçtiğinde oyun ikinizin ekranında aynı anda, tam senkron açılır!</p>
      </div>
      <div class="mp-grid3">
        <button type="button" class="mp-card" onclick="MP1.startBomb(1)">
          <span class="mp-tag">50 SEVİYE • 15 MODÜL • ELRAENN MODU</span>
          <strong style="font-size:1rem">💣 Bomba İmha Ekibi Pro</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">50 seviye, 15 modül (Elraenn Ne Yazıyor? dahil!), sürat bombaları, Koordinat, Voltaj, Biyokilit, Çekirdek ve tek hata modları!</p>
        </button>
        <button type="button" class="mp-card" style="border-color:#22c55e" onclick="MP1.startCatapult()">
          <span class="mp-tag" style="background:rgba(34,197,94,.2);color:#86efac;border-color:#22c55e">YENİ • MANCINIK • SÜRELİ</span>
          <strong style="font-size:1rem">🏹 Mancınık (Kelime Paslaşma)</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">16 kategori (Makyaj, Kahvaltı, İstanbul...)! Kelime yaz, sıra ona kaysın, onun süresi aksın! Süresi biten kaybeder!</p>
        </button>
        <button type="button" class="mp-card" style="border-color:#16a34a" onclick="MP1.startWordle()">
          <span class="mp-tag" style="background:rgba(22,163,74,.2);color:#bbf7d0;border-color:#16a34a">YENİ • TÜRKÇE • AYNI KELİME</span>
          <strong style="font-size:1rem">🟩 Multiplayer Türkçe Wordle</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">İkinize de aynı 5 harfli Türkçe kelime! Rakibinin renk ilerlemesini canlı görerek önce sen bul!</p>
        </button>
        <button type="button" class="mp-card" style="border-color:#a855f7" onclick="MP1.startFibbage()">
          <span class="mp-tag" style="background:rgba(168,85,247,.22);color:#e9d5ff;border-color:#a855f7">120 ZOR SORU • 3 ŞIK</span>
          <strong style="font-size:1rem">🤥 Blöf Bilgi Yarışması</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">Aşırı zor/tuhaf sorulara yalan cevap uydur; 3 şıktan doğruyu bul ve partnerini yalanınla kandır!</p>
        </button>
        <button type="button" class="mp-card" style="border-color:#f59e0b" onclick="MP1.startStory(12)">
          <span class="mp-tag" style="background:rgba(245,158,11,.2);color:#fde047;border-color:#f59e0b">14 TEMA • TEK KELİME İPUCU</span>
          <strong style="font-size:1rem">✍️ Birlikte Hikâye Yaz</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">Partnerinin cümlesinden sadece TEK kelime gör ve tahminle devam et; finalde kopmalık hikâye çıksın!</p>
        </button>
        <button type="button" class="mp-card" onclick="MP1.startPinokyo('scenario')">
          <span class="mp-tag">18 GERÇEK SENARYO + PİNOKYO</span>
          <strong style="font-size:1rem">🎭 Çift Senaryosu & Pinokyo</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">18 gerçekçi çift senaryosu + rozet oylaması ve 14 bahisli Pinokyo yalan ikilemi!</p>
        </button>
        <button type="button" class="mp-card" onclick="MP1.startSpy()">
          <span class="mp-tag">40 MEKÂN • 160 MESLEK</span>
          <strong style="font-size:1rem">🕵️‍♂️ Gizli Ajan & Sabotajcı</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">4 dakikalık sorgu sayacı, 40 farklı mekân, her mekânda 4 farklı meslek ve 6 yanlış eleme jokeri!</p>
        </button>
        <button type="button" class="mp-card" style="border-color:#ef4444" onclick="MP1.startTaboo()">
          <span class="mp-tag" style="background:rgba(239,68,68,.2);color:#fca5a5;border-color:#ef4444">40 KONU • 90 SN</span>
          <strong style="font-size:1rem">🚫 İki Kelime Yasak</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">Partnerinin bilmediği 2 yasak kelimeyi seç, tuzak sorularla ağzından kaçırmasını sağla!</p>
        </button>
        <button type="button" class="mp-card" style="border-color:#ec4899" onclick="MP1.startTelepathy()">
          <span class="mp-tag" style="background:rgba(236,72,153,.2);color:#fbcfe8;border-color:#ec4899">YENİ • HIZLI & TATLI</span>
          <strong style="font-size:1rem">🔮 Telepati (Aynı Kelime)</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">16 konuda aklınıza ilk gelen kelimeyi gizlice yazın; bakalım zihniniz kaç kez eşleşecek!</p>
        </button>
        <button type="button" class="mp-card" style="border-color:#38bdf8" onclick="MP1.startClosest()">
          <span class="mp-tag" style="background:rgba(56,189,248,.2);color:#bae6fd;border-color:#38bdf8">YENİ • SAYISAL DÜELLO</span>
          <strong style="font-size:1rem">🎯 Kim Daha Yakın?</strong>
          <p style="font-size:.76rem;color:#94a3b8;margin:0">18 ilginç sayısal soruda gerçek sayıya en yakın tahmini yapan puanı kapar!</p>
        </button>
      </div>`;
    }else if(activeGame==='bomb'&&bomb){
      const amDefuser=(isHost&&bomb.defuserIsHost)||(!isHost&&!bomb.defuserIsHost);
      const mm=String(Math.floor(bomb.timeLeft/60)).padStart(2,'0');
      const ss=String(bomb.timeLeft%60).padStart(2,'0');
      const strikes='❌'.repeat(bomb.strikes)+'⚪'.repeat(Math.max(0,bomb.maxStrikes-bomb.strikes));
      const allMods=[bomb.m1,bomb.m2,bomb.m3,bomb.m4,bomb.m5,bomb.m6,bomb.m7,bomb.m8,bomb.m9,bomb.m10,bomb.m11,bomb.m12,bomb.m13,bomb.m14,bomb.m15].filter(Boolean);
      const doneCnt=allMods.filter(m=>m.done).length;
      const lvlBar=`<div class="bm-lvl-bar"><span style="font-size:.7rem;color:#94a3b8;font-weight:800">Sv (1-50):</span>${Array.from({length:50},(_,i)=>{const lv=i+1,cl=bombCleared.includes(lv);return `<button type="button" class="bm-lvl-btn ${cl?'cleared':''} ${bomb.lvl===lv?'cur':''}" onclick="MP1.startBomb(${lv},false)">${lv}${cl?'✓':''}</button>`;}).join('')}</div>`;

      if(bomb.status==='win'||bomb.status==='boom'){
        const nextLvl=Math.min(50,bomb.lvl+1);
        body=`${lvlBar}<div style="text-align:center;padding:18px;border-radius:16px;background:${bomb.status==='win'?'rgba(34,197,94,.16)':'rgba(239,68,68,.18)'};border:2px solid ${bomb.status==='win'?'#22c55e':'#ef4444'}">
          <div style="font-size:3rem">${bomb.status==='win'?'🎉':'💥'}</div>
          <h3 style="color:${bomb.status==='win'?'#4ade80':'#fca5a5'}">${bomb.status==='win'?`SEVİYE ${bomb.lvl} İMHA EDİLDİ!`:`BOOOM! SEVİYE ${bomb.lvl} PATLADI!`}</h3>
          <p style="font-size:.85rem;color:#e2e8f0">${bomb.status==='win'?`Kalan süre: ${mm}:${ss} • Çözülen modül: ${doneCnt}/${allMods.length} — Efsane ekip!`:`Çözülen modül: ${doneCnt}/${allMods.length} — Süre çok kısaydı, rövanşı alın! 😂`}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
            <button type="button" class="mp-btn gold" onclick="MP1.startBomb(${bomb.lvl},true)">🔄 Rolleri Değiş & Tekrar (Sv.${bomb.lvl})</button>
            ${bomb.lvl<50?`<button type="button" class="mp-btn blue" onclick="MP1.startBomb(${nextLvl},false)">🔥 Seviye ${nextLvl}'e Geç!</button>`:''}
          </div>
        </div>`;
      }else if(amDefuser){
        const m4Cur=bomb.m4?(bomb.m4.stages?bomb.m4.stages[Math.min(bomb.m4.step||0,bomb.m4.stages.length-1)]:bomb.m4):null;
        const m4Html=bomb.m4?`<div class="bm-mod ${bomb.m4.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 4: Renk-Yazı ${bomb.m4.stages?`(${Math.min(bomb.m4.stages.length,bomb.m4.step+1)}/${bomb.m4.stages.length})`:'Çelişkisi'}</strong>
          <div style="text-align:center;font-size:1.5rem;font-weight:900;padding:9px;border-radius:10px;background:#0b111c;margin:5px 0;color:${m4Cur.ink.hex}">${m4Cur.word.n}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
            ${[['red','KIRMIZI','#2563eb'],['blue','MAVİ','#ca8a04'],['green','YEŞİL','#dc2626'],['yellow','SARI','#16a34a']].map(([cid,cn,trickBg])=>`<button type="button" class="mp-btn" style="${bomb.lvl>=10?`background:${trickBg};color:#fff;border-color:rgba(255,255,255,.35)`:''}" ${bomb.m4.done?'disabled':''} onclick="MP1.bombStroop('${cid}')">${cn}</button>`).join('')}
          </div>
        </div>`:'';

        const m5Html=bomb.m5?`<div class="bm-mod ${bomb.m5.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 5: 4 Haneli Şifre Paneli</strong>
          <div id="bm-kp-disp" class="bm-kp-disp">${(bomb.m5.inp||'').padEnd(4,'_')}</div>
          <div class="bm-kp-grid">
            ${(bomb.m5.keys?bomb.m5.keys.slice(0,9).concat(['CLR',bomb.m5.keys[9],'OK']):['1','2','3','4','5','6','7','8','9','CLR','0','OK']).map(k=>`<button type="button" class="bm-kp-btn" ${bomb.m5.done?'disabled':''} onclick="MP1.bombKp('${k}')">${k==='CLR'?'⌫':(k==='OK'?'✓':k)}</button>`).join('')}
          </div>
        </div>`:'';

        const m6Html=bomb.m6?`<div class="bm-mod ${bomb.m6.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 6: Mors / Sinyal Feneri</strong>
          <div class="bm-morse-box"><div style="font-size:.68rem;color:#94a3b8">Gelen Sinyal (Nokta=• Çizgi=—):</div><div class="bm-morse-sig">${bomb.m6.code}</div></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin:6px 0">
            <button type="button" class="mp-btn" ${bomb.m6.done?'disabled':''} onclick="MP1.bombMorse(-1)">◀</button>
            <strong id="bm-morse-freq" style="font-family:'Courier New',monospace;font-size:1.1rem;color:#38bdf8">${MORSE_WORDS[bomb.m6.idx].freq} MHz</strong>
            <button type="button" class="mp-btn" ${bomb.m6.done?'disabled':''} onclick="MP1.bombMorse(1)">▶</button>
          </div>
          <button type="button" class="mp-btn green" style="width:100%" ${bomb.m6.done?'disabled':''} onclick="MP1.bombMorseSubmit()">📡 Frekansı Gönder</button>
        </div>`:'';

        const m7Html=bomb.m7?`<div class="bm-mod ${bomb.m7.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 7: 4 Şalter Paneli</strong>
          <div style="text-align:center;font-size:1.2rem;background:#0b111c;border-radius:9px;padding:6px;margin:5px 0">LEDler: ${bomb.m7.leds.map(c=>c==='red'?'🔴':(c==='blue'?'🔵':'🟢')).join(' ')}</div>
          <div class="bm-sw-row">${bomb.m7.cur.map((on,idx)=>`<button id="bm-sw-${idx}" type="button" class="bm-sw-btn ${on?'on':''}" ${bomb.m7.done?'disabled':''} onclick="MP1.bombSw(${idx})">${idx+1}<br>${on?'AÇIK':'KAPALI'}</button>`).join('')}</div>
          <button type="button" class="mp-btn blue" style="width:100%" ${bomb.m7.done?'disabled':''} onclick="MP1.bombSwSubmit()">⚡ Şalterleri Onayla</button>
        </div>`:'';

        const m8Html=bomb.m8?`<div class="bm-mod ${bomb.m8.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 8: Basınç & Vana Kadranı</strong>
          <div style="text-align:center;font-size:.92rem;font-weight:900;background:#0b111c;color:#f87171;border-radius:9px;padding:6px;margin:5px 0">Basınç: ${bomb.m8.press}</div>
          <div class="bm-valve-box">${['KUZEY','DOĞU','GÜNEY','BATI'].map(d=>`<button id="bm-vlv-${d}" type="button" class="bm-valve-btn ${bomb.m8.cur===d?'sel':''}" ${bomb.m8.done?'disabled':''} onclick="MP1.bombValve('${d}')">🧭 ${d}</button>`).join('')}</div>
          <button type="button" class="mp-btn gold" style="width:100%" ${bomb.m8.done?'disabled':''} onclick="MP1.bombValveSubmit()">🔒 Vanayı Kilitle</button>
        </div>`:'';

        const m9Html=bomb.m9?`<div class="bm-mod ${bomb.m9.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 9: Hafıza Paneli (Aşama ${Math.min(bomb.m9.stages.length,bomb.m9.stage+1)}/${bomb.m9.stages.length})</strong>
          ${(bomb.m9.done||!bomb.m9.stages[bomb.m9.stage])?'<div style="text-align:center;color:#4ade80;font-weight:900;padding:12px">✅ TAMAMLANDI</div>':`
          <div class="bm-mem-disp">EKRAN: ${bomb.m9.stages[bomb.m9.stage].disp}</div>
          <div class="bm-mem-row">${bomb.m9.stages[bomb.m9.stage].btns.map((lbl,pos)=>`<button type="button" class="bm-mem-btn" onclick="MP1.bombMem(${pos})">${lbl}</button>`).join('')}</div>`}
        </div>`:'';

        const m10Html=bomb.m10?`<div class="bm-mod ${bomb.m10.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 10: 3 Harfli Şifre Çarkı</strong>
          <div class="bm-dial-grid">${[0,1,2].map(c=>`<div class="bm-dial-col">
            <button type="button" class="bm-dial-arr" ${bomb.m10.done?'disabled':''} onclick="MP1.bombDial(${c},-1)">▲</button>
            <div id="bm-dial-${c}" class="bm-dial-let">${bomb.m10.cols[c][bomb.m10.idx[c]]}</div>
            <button type="button" class="bm-dial-arr" ${bomb.m10.done?'disabled':''} onclick="MP1.bombDial(${c},1)">▼</button>
          </div>`).join('')}</div>
          <button type="button" class="mp-btn pink" style="width:100%" ${bomb.m10.done?'disabled':''} onclick="MP1.bombDialSubmit()">🔐 Kelimeyi Kilitle</button>
        </div>`:'';

        const m11Html=bomb.m11?`<div class="bm-mod ${bomb.m11.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 11: 3x3 Koordinat Kilidi (${bomb.m11.step}/${bomb.m11.seq.length})</strong>
          <p style="font-size:.7rem;color:#94a3b8;margin:2px 0 4px">Mavi işaretli hücreyi (<strong>${bomb.m11.mark}</strong>) söyle, gelen sıraya bas:</p>
          <div class="bm-grid3">${['A1','A2','A3','B1','B2','B3','C1','C2','C3'].map(cell=>{
            const hit=bomb.m11.seq.slice(0,bomb.m11.step).includes(cell);
            return `<button type="button" class="bm-gcell ${cell===bomb.m11.mark?'mark':''} ${hit?'hit':''}" ${bomb.m11.done?'disabled':''} onclick="MP1.bombGrid('${cell}')">${cell}</button>`;
          }).join('')}</div>
        </div>`:'';

        const m12Html=bomb.m12?`<div class="bm-mod ${bomb.m12.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 12: Voltaj Dengeleyici</strong>
          <div style="text-align:center;font-weight:900;background:#0b111c;border-radius:8px;padding:5px;margin:4px 0;color:${bomb.m12.vCol.hex}">${bomb.m12.volt}V • ${bomb.m12.vCol.id}</div>
          <div class="bm-volt-row"><span>Bobin A:</span><button type="button" class="bm-dial-arr" ${bomb.m12.done?'disabled':''} onclick="MP1.bombVolt('A',-1)">−</button><span id="bm-va" style="color:#fde047">${bomb.m12.curA}</span><button type="button" class="bm-dial-arr" ${bomb.m12.done?'disabled':''} onclick="MP1.bombVolt('A',1)">+</button></div>
          <div class="bm-volt-row"><span>Bobin B:</span><button type="button" class="bm-dial-arr" ${bomb.m12.done?'disabled':''} onclick="MP1.bombVolt('B',-1)">−</button><span id="bm-vb" style="color:#38bdf8">${bomb.m12.curB}</span><button type="button" class="bm-dial-arr" ${bomb.m12.done?'disabled':''} onclick="MP1.bombVolt('B',1)">+</button></div>
          <button type="button" class="mp-btn gold" style="width:100%;margin-top:4px" ${bomb.m12.done?'disabled':''} onclick="MP1.bombVoltSubmit()">⚡ Voltajı Kilitle</button>
        </div>`:'';

        const m13Html=bomb.m13?`<div class="bm-mod ${bomb.m13.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 13: Biyokilit Çifti (${bomb.m13.step}/2)</strong>
          <div class="bm-bio-grid">${bomb.m13.codes.map(x=>{
            const hit=bomb.m13.pair.slice(0,bomb.m13.step).includes(x.c);
            return `<button type="button" class="bm-bio-btn ${hit?'hit':''}" style="background:${x.hex}" ${bomb.m13.done?'disabled':''} onclick="MP1.bombBio('${x.c}')">${x.c}</button>`;
          }).join('')}</div>
        </div>`:'';

        const m14Html=bomb.m14?`<div class="bm-mod ${bomb.m14.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 14: ☢️ Çekirdek Zamanlayıcı</strong>
          <div class="bm-core-box"><div style="font-size:.7rem;color:#94a3b8">Çekirdek Kodu:</div><div style="font-size:1.35rem;font-weight:900;color:#f87171">${bomb.m14.name}</div></div>
          <button type="button" class="mp-btn red" style="width:100%" ${bomb.m14.done?'disabled':''} onclick="MP1.bombCore()">☢️ TAM ZAMANINDA KİLİTLE!</button>
        </div>`:'';

        const m15Cur=bomb.m15&&!bomb.m15.done?bomb.m15.stages[bomb.m15.step]:null;
        const m15Html=bomb.m15?`<div class="bm-mod ${bomb.m15.done?'done':''}">
          <div class="bm-mod-led"></div>
          <strong style="font-size:.84rem;color:#fbbf24">Modül 15: 🗣️ Ne Yazıyor? (${Math.min(bomb.m15.stages.length,bomb.m15.step+1)}/${bomb.m15.stages.length})</strong>
          ${(bomb.m15.done||!m15Cur)?'<div style="text-align:center;color:#4ade80;font-weight:900;padding:12px">✅ ÇÖZÜLDÜ!</div>':`
          <div class="bm-wof-disp">${m15Cur.disp?esc(m15Cur.disp):'<span style="opacity:.22;font-size:.75rem">( )</span>'}</div>
          <div class="bm-wof-grid">${m15Cur.btns.map(w=>`<button type="button" class="bm-wof-btn" onclick="MP1.bombWof('${w}')">${w}</button>`).join('')}</div>`}
        </div>`:'';

        body=`${lvlBar}<div id="mp-bm-top" class="bm-top ${bomb.timeLeft<=25?'bm-panic':''}">
          <div>
            <span style="font-size:.72rem;color:#94a3b8;display:block">ROLÜN: 💣 İMHA UZMANI (Seviye ${bomb.lvl}/50 • Modül: ${doneCnt}/${allMods.length})${bomb.diffTag?`<span class="bm-diff-badge">${bomb.diffTag}</span>`:""}</span>
            <div class="bm-meta-pills">
              <span class="bm-meta-pill">Seri: <strong style="color:#fde047">${bomb.serial}</strong></span>
              <span class="bm-meta-pill">Pil: ${'🔋'.repeat(bomb.batteries)} (${bomb.batteries})</span>
              <span class="bm-meta-pill">Etiket: <strong style="color:#38bdf8">${bomb.indicator}</strong></span>
              <span class="bm-meta-pill">Port: <strong style="color:#f472b6">${bomb.port}</strong></span>
            </div>
            ${bomb.lvlNote?`<div class="bm-new-badge">⚡ ${esc(bomb.lvlNote)}</div>`:''}
          </div>
          <div style="text-align:right"><div id="mp-bm-timer" class="bm-timer">${mm}:${ss}</div><div style="font-size:.78rem">Hata: ${strikes}</div></div>
        </div>
        <div class="bm-mods">
          <div class="bm-mod ${bomb.m1.done?'done':''}">
            <div class="bm-mod-led"></div>
            <strong style="font-size:.84rem;color:#fbbf24">Modül 1: ${bomb.m1.wires.length} Kablo ${bomb.m1.useBlackWire?'(Siyah Dahil!)':(bomb.m1.usePatterns?'(Desenli!)':'')}</strong>
            ${renderBombWiresSVG(bomb.m1)}
          </div>
          <div class="bm-mod ${bomb.m2.done?'done':''}">
            <div class="bm-mod-led"></div>
            <strong style="font-size:.84rem;color:#fbbf24">Modül 2: Tuhaf Semboller (${bomb.m2.step}/4)</strong>
            <div class="bm-sym-grid">${bomb.m2.syms.map(sid=>{
              const s=SYMBOLS.find(x=>x.id===sid);if(!s)return '';
              const hit=bomb.m2.order.indexOf(sid)<bomb.m2.step;
              return `<button type="button" class="bm-sym-btn ${hit?'hit':''}" ${hit||bomb.m2.done?'disabled':''} onclick="MP1.bombSym('${sid}')">${s.svg}</button>`;
            }).join('')}</div>
          </div>
          <div class="bm-mod ${bomb.m3.done?'done':''}">
            <div class="bm-mod-led"></div>
            <strong style="font-size:.84rem;color:#fbbf24">Modül 3: Büyük Acil Buton</strong>
            <div style="text-align:center;margin:9px 0">
              <div style="display:inline-flex;align-items:center;justify-content:center;width:92px;height:92px;border-radius:50%;background:${bomb.m3.col.hex};border:5px solid #e2e8f0;color:#fff;font-weight:900;font-size:.9rem;box-shadow:0 0 18px ${bomb.m3.col.hex}">${bomb.m3.text}</div>
              ${bomb.m3.strip?`<div style="margin-top:6px;font-size:.72rem;font-weight:900;color:${bomb.m3.strip.hex}">LED Şerit: ▬ ${bomb.m3.strip.n}</div>`:''}
            </div>
            <div style="display:flex;gap:5px;justify-content:center;flex-wrap:wrap">
              <button type="button" class="mp-btn" ${bomb.m3.done?'disabled':''} onclick="MP1.bombBtn('tap')">👆 Tek Bas</button>
              <button type="button" class="mp-btn" ${bomb.m3.done?'disabled':''} onclick="MP1.bombBtn('double')">✌️ Çift Bas</button>
              <button type="button" class="mp-btn" ${bomb.m3.done?'disabled':''} onclick="MP1.bombBtn('hold')">✋ Basılı Tut</button>
              ${bomb.lvl>=26?`<button type="button" class="mp-btn gold" ${bomb.m3.done?'disabled':''} onclick="MP1.bombBtn('even')">⏱️ Çift Saniyede</button>`:''}
            </div>
          </div>
          ${m4Html}${m5Html}${m6Html}${m7Html}${m8Html}${m9Html}${m10Html}${m11Html}${m12Html}${m15Html}${m13Html}${m14Html}
        </div>`;
      }else{
        const viewColKey=bomb.lvl<=3?'A':bombManCol;
        const colList=SYM_COLS[viewColKey]||SYM_COLS.A;
        const coolSec=bomb.lvl>=26?15:20;
        body=`${lvlBar}<div id="mp-bm-top" class="bm-top ${bomb.timeLeft<=25?'bm-panic':''}" style="border-color:#f59e0b">
          <div>
            <span style="font-size:.72rem;color:#fbbf24;display:block">ROLÜN: 📖 GİZLİ KILAVUZ UZMANI (Sv.${bomb.lvl}/50 • Çözülen: ${doneCnt}/${allMods.length})</span>
            <button type="button" class="mp-btn blue" style="margin-top:4px;padding:4px 10px;min-height:28px;font-size:.72rem" ${bomb.coolUsed?'disabled':''} onclick="MP1.bombCool()">${bomb.coolUsed?'❄️ Soğutma Kullanıldı':`❄️ +${coolSec}sn Acil Soğutma`}</button>
          </div>
          <div style="text-align:right"><div id="mp-bm-timer" class="bm-timer" style="color:#fbbf24">${mm}:${ss}</div><div style="font-size:.78rem">Hata: ${strikes}</div></div>
        </div>
        <div class="bm-manual">
          <h3 style="margin:0 0 4px;color:#713f12">📖 GİZLİ BOMBA İMHA KILAVUZU (v9.0 • 50 Seviye • ${allMods.length} Aktif Modül)</h3>
          <div class="bm-prog-pills">${[[1,bomb.m1],[2,bomb.m2],[3,bomb.m3],[4,bomb.m4],[5,bomb.m5],[6,bomb.m6],[7,bomb.m7],[8,bomb.m8],[9,bomb.m9],[10,bomb.m10],[11,bomb.m11],[12,bomb.m12],[13,bomb.m13],[14,bomb.m14],[15,bomb.m15]].filter(x=>x[1]).map(([num,m])=>`<span class="bm-prog-pill ${m.done?'ok':''}">M${num}${m.done?'✅':'⏳'}</span>`).join('')}</div>
          <div class="bm-man-card ${bomb.m1.done?'solved-mod':'active-mod'}">
            <h4>Modül 1: Kablo Kesme (1–${bomb.m1.wires.length}) ${bomb.m1.done?'✅':''}</h4>
            <ol style="margin:4px 0 0 18px;padding:0">
              ${bomb.m1.useBlackWire?`<li style="color:#991b1b"><strong>Sv.27+ Siyah Kablo:</strong> <strong>Siyah</strong> kablo varsa VE Port <strong>RJ45</strong> ise → ilk Siyahın <strong>hemen ÜSTÜNDEKİNİ</strong> (1. siyahsa EN ALTI) kes!</li>`:''}
              ${bomb.m1.usePatterns?`<li><strong>2+ Çizgili</strong> kablo varsa → <strong>İLK Çizgili</strong> kabloyu kes!</li>
              <li>Değilse; tam <strong>1 Benekli</strong> kablo varsa → <strong>o Benekli</strong> kabloyu kes!</li>`:''}
              <li><strong>2+ Kırmızı</strong> varsa → <strong>SON Kırmızı</strong> kabloyu kes!</li>
              <li>Değilse; <strong>EN ALT Sarı</strong> ve hiç Kırmızı yoksa → <strong>1. kabloyu</strong> kes!</li>
              <li>Değilse; tam <strong>1 Mavi</strong> varsa → <strong>o Mavi</strong> kabloyu kes!</li>
              <li>Değilse; <strong>Seri No son rakamı ÇİFT</strong> ise → <strong>3. kabloyu</strong>, değilse <strong>EN ALT kabloyu</strong> kes!</li>
            </ol>
          </div>
          <div class="bm-man-card ${bomb.m2.done?'solved-mod':'active-mod'}">
            <h4>Modül 2: Tuhaf Semboller ${bomb.m2.done?'✅':''}</h4>
            ${bomb.lvl>=28?'<div style="font-size:.73rem;color:#991b1b;font-weight:800">⚠️ Sv.28+ TERS KURAL: Etiket <strong>FRK</strong> veya <strong>BOB</strong> ise sütunu TERSTEN (12 → 1) bastır!</div>':''}
            ${bomb.lvl<=3?'<div style="font-size:.73rem;margin-bottom:5px;color:#713f12">Seviye 1–3: Her zaman <strong>Sütun A</strong> (1→12):</div>'
            :`<div class="bm-col-tabs">
                <button type="button" class="bm-col-tab ${viewColKey==='A'?'on':''}" onclick="MP1.bombManCol('A')">Son Harf X → A</button>
                <button type="button" class="bm-col-tab ${viewColKey==='B'?'on':''}" onclick="MP1.bombManCol('B')">Son Harf K → B</button>
                <button type="button" class="bm-col-tab ${viewColKey==='C'?'on':''}" onclick="MP1.bombManCol('C')">Son Harf M → C</button>
              </div>`}
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:5px">
              ${colList.map((sid,idx)=>{const s=SYMBOLS.find(x=>x.id===sid);if(!s)return '';return `<div style="background:#fff;border:1px solid #d4d4d8;border-radius:8px;padding:4px;display:flex;align-items:center;gap:5px;font-size:.72rem;font-weight:800"><span>${idx+1}.</span><div style="transform:scale(.62);width:28px;height:28px;display:flex;align-items:center;justify-content:center">${s.svg}</div><span>${s.n}</span></div>`;}).join('')}
            </div>
          </div>
          <div class="bm-man-card ${bomb.m3.done?'solved-mod':'active-mod'}">
            <h4>Modül 3: Büyük Acil Buton ${bomb.m3.done?'✅':''}</h4>
            <ol style="margin:4px 0 0 18px;padding:0">
              ${bomb.lvl>=26?`<li style="color:#991b1b"><strong>Sv.26+ Kural:</strong> Buton <strong>YEŞİL</strong> ise VEYA LED Şerit <strong>SARI</strong> ise → <strong>⏱️ ÇİFT SANİYEDE BAS!</strong></li>`:''}
              ${bomb.lvl>=7?`<li>LED Şerit <strong>KIRMIZI</strong> ve Port <strong>USB</strong> ise → <strong>ÇİFT BAS!</strong></li>`:''}
              ${bomb.lvl>=6?`<li>Etiket <strong>BOB</strong> ve <strong>3+ Pil</strong> varsa → <strong>TEK BAS!</strong></li>`:''}
              <li><strong>Kırmızı</strong> ve <strong>"PATLAT"</strong> veya <strong>"BASMA"</strong> yazıyorsa → <strong>TEK BAS!</strong></li>
              <li>Değilse; <strong>2+ Pil</strong> ve <strong>"TUT"</strong> veya <strong>"DUR"</strong> yazıyorsa → <strong>BASILI TUT!</strong></li>
              <li>Değilse; <strong>Mavi</strong> ise VEYA <strong>"BEKLE"</strong> / <strong>"HAYIR"</strong> yazıyorsa → <strong>ÇİFT BAS!</strong></li>
              <li>Diğer tüm durumlarda → <strong>BASILI TUT!</strong></li>
            </ol>
          </div>
          ${bomb.m15?`<div class="bm-man-card ${bomb.m15.done?'solved-mod':'active-mod'}">
            <h4>Modül 15: 🗣️ Ne Yazıyor? (${bomb.m15.stages.length} Aşama) ${bomb.m15.done?'✅':''}</h4>
            <div style="font-size:.71rem;color:#854d0e;margin-bottom:4px"><strong>1. Adım:</strong> Üst ekranda ne yazıyorsa aşağıdaki <strong>KONUM</strong>daki butonu okut:</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;font-size:.7rem;background:#fff;padding:5px;border-radius:7px;border:1px solid #d4d4d8;margin-bottom:5px">
              <div><strong>(Boş Ekran)</strong>→Sol Üst</div><div><strong>YOK</strong>→Sol Üst</div><div><strong>HİÇBİR ŞEY</strong>→Sağ Üst</div>
              <div><strong>TAMAM</strong>→Sağ Üst</div><div><strong>EVET</strong>→Sol Orta</div><div><strong>DUR</strong>→Sol Orta</div>
              <div><strong>BOŞ</strong>→Sağ Orta</div><div><strong>NASIL</strong>→Sağ Orta</div><div><strong>NE?</strong>→Sol Alt</div>
              <div><strong>SAĞ</strong>→Sol Alt</div><div><strong>HAYIR</strong>→Sağ Alt</div><div><strong>SOL</strong>→Sağ Alt</div>
            </div>
            <div style="font-size:.71rem;color:#854d0e;margin-bottom:3px"><strong>2. Adım:</strong> O konumdaki kelimenin satırında, partnerinin 6 butonunda geçen <strong>İLK KELİMEYE</strong> bastır:</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:3px;font-size:.69rem;background:#fff;padding:5px;border-radius:7px;border:1px solid #d4d4d8">
              ${Object.entries(WOF_LISTS).map(([k,arr])=>`<div><strong>${k}:</strong> ${arr.join(', ')}</div>`).join('')}
            </div>
          </div>`:''}
          ${bomb.m4?`<div class="bm-man-card ${bomb.m4.done?'solved-mod':'active-mod'}">
            <h4>Modül 4: Renk-Yazı ${bomb.m4.stages?`(${bomb.m4.stages.length} Aşama)`:''} ${bomb.m4.done?'✅':''}</h4>
            <p style="margin:3px 0 0"><strong>TEK Pil (1,3)</strong> → <strong>YAZAN KELİME</strong>; <strong>ÇİFT Pil (2,4)</strong> → <strong>MÜREKKEP RENGİ</strong>.${bomb.lvl>=8?' <strong>(Etiket FRK ise TERSİ!)</strong>':''}</p>
          </div>`:''}
          ${bomb.m5?`<div class="bm-man-card ${bomb.m5.done?'solved-mod':'active-mod'}">
            <h4>Modül 5: 4 Haneli Şifre ${bomb.m5.done?'✅':''}</h4>
            <div style="font-size:.72rem;color:#854d0e">(Son rakamı al!${bomb.lvl>=32?' <strong>⚠️ Sv.32+ RJ45 ise her haneye +1 ekle!</strong>':''}${bomb.lvl>=14?' <strong>⚠️ CAR ise TERSTEN tuşla!</strong>':''})</div>
            <ul style="margin:4px 0 0 18px;padding:0">
              <li><strong>1. Hane:</strong> Seri İLK rakam + Pil • <strong>2. Hane:</strong> Seri SON rakam + Etiket (FRK=3, CAR=5, SIG=7, BOB=9)</li>
              <li><strong>3. Hane:</strong> Port (USB=4, RJ45=6, HDMI=8, YOK=2) • <strong>4. Hane:</strong> İlk 3 hanenin toplamının SON rakamı!</li>
            </ul>
          </div>`:''}
          ${bomb.m6?`<div class="bm-man-card ${bomb.m6.done?'solved-mod':'active-mod'}">
            <h4>Modül 6: Mors Frekansı ${bomb.m6.done?'✅':''}</h4>
            ${bomb.lvl>=14?'<div style="font-size:.72rem;color:#991b1b;font-weight:800">⚠️ Port HDMI ise +1 SONRAKİ frekans!'+(bomb.lvl>=33?' • Sv.33+: Etiket BOB ise -1 ÖNCEKİ frekans!':'')+'</div>':''}
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:4px;font-size:.73rem;margin-top:4px">
              ${MORSE_WORDS.map(m=>`<div style="background:#fff;border:1px solid #d4d4d8;border-radius:7px;padding:4px 6px"><strong>${m.code}</strong> → <span style="color:#0369a1;font-weight:900">${m.freq} MHz</span></div>`).join('')}
            </div>
          </div>`:''}
          ${bomb.m7?`<div class="bm-man-card ${bomb.m7.done?'solved-mod':'active-mod'}">
            <h4>Modül 7: 4 Şalter ${bomb.m7.done?'✅':''}</h4>
            <ul style="margin:4px 0 0 18px;padding:0">
              <li><strong>1:</strong> 🔴 Kırmızı LED • <strong>2:</strong> 🔵 Mavi LED veya RJ45 • <strong>3:</strong> 🟢 Yeşil LED + 2+ Pil • <strong>4:</strong> Seri son rakam TEK</li>
              ${bomb.lvl>=16?'<li style="color:#991b1b"><strong>⚠️ SIG ise:</strong> Şalter 1 & 4 TERS!'+(bomb.lvl>=34?' • <strong>Sv.34+ CAR ise:</strong> Şalter 2 & 3 TERS!':'')+'</li>':''}
            </ul>
          </div>`:''}
          ${bomb.m8?`<div class="bm-man-card ${bomb.m8.done?'solved-mod':'active-mod'}">
            <h4>Modül 8: Basınç Vanası ${bomb.m8.done?'✅':''}</h4>
            <ul style="margin:4px 0 0 18px;padding:0">
              <li><strong>KRİTİK:</strong> Pil ÇİFT→BATI / TEK→DOĞU • <strong>YÜKSEK:</strong> CAR/SIG→GÜNEY / diğer→KUZEY</li>
              <li><strong>ORTA:</strong> Seri son 5+→DOĞU / diğer→BATI • <strong>DÜŞÜK:</strong> GÜNEY ${bomb.lvl>=17?'<strong>(⚠️ USB ise saat yönü +1 kaydır!)</strong>':''}</li>
            </ul>
          </div>`:''}
          ${bomb.m9?`<div class="bm-man-card ${bomb.m9.done?'solved-mod':'active-mod'}">
            <h4>Modül 9: Hafıza Paneli (${bomb.m9.stages.length} Aşama) ${bomb.m9.done?'✅':''}</h4>
            <ul style="margin:4px 0 0 18px;padding:0;font-size:.73rem">
              <li><strong>Aşama 1:</strong> 1→2.tuş • 2→"4" yazan • 3→3.tuş • 4→1.tuş</li>
              <li><strong>Aşama 2:</strong> 1→A1 yazısı • 2→A1 konumu • 3→1.tuş • 4→"2" yazan</li>
              <li><strong>Aşama 3:</strong> 1→A2 yazısı • 2→A1 yazısı • 3→A2 konumu • 4→4.tuş</li>
              ${bomb.m9.stages.length>=4?'<li style="color:#991b1b"><strong>Aşama 4:</strong> 1→A1 konumu • 2→A3 yazısı • 3→A2 konumu • 4→"1" yazan</li>':''}
            </ul>
          </div>`:''}
          ${bomb.m10?`<div class="bm-man-card ${bomb.m10.done?'solved-mod':'active-mod'}">
            <h4>Modül 10: 3 Harfli Çark ${bomb.m10.done?'✅':''}</h4>
            <div style="display:flex;gap:6px;flex-wrap:wrap">${DIAL_WORDS.map(w=>`<span style="background:#fff;border:1.5px solid #ca8a04;border-radius:7px;padding:3px 9px;font-weight:900;color:#713f12">${w}</span>`).join('')}</div>
          </div>`:''}
          ${bomb.m11?`<div class="bm-man-card ${bomb.m11.done?'solved-mod':'active-mod'}">
            <h4>Modül 11: 3x3 Koordinat Kilidi (${bomb.m11.seq.length} Adım) ${bomb.m11.done?'✅':''}</h4>
            <div style="font-size:.72rem;display:grid;grid-template-columns:repeat(3,1fr);gap:4px">
              <div><strong>A1:</strong> B2→C3→A3</div><div><strong>A2:</strong> C1→B2→A1</div><div><strong>A3:</strong> B1→C2→C3</div>
              <div><strong>B1:</strong> A3→C2→B3</div><div><strong>B2:</strong> A1→C3→B1</div><div><strong>B3:</strong> C1→A2→B2</div>
              <div><strong>C1:</strong> B3→A2→C3</div><div><strong>C2:</strong> A1→B3→C1</div><div><strong>C3:</strong> B2→A1→A3</div>
            </div>
            <div style="font-size:.7rem;color:#854d0e;margin-top:3px">Mavi hücreye göre ilk ${bomb.m11.seq.length} koordinatı sırayla bastır!</div>
          </div>`:''}
          ${bomb.m12?`<div class="bm-man-card ${bomb.m12.done?'solved-mod':'active-mod'}">
            <h4>Modül 12: Voltaj Dengeleyici ${bomb.m12.done?'✅':''}</h4>
            <ul style="margin:3px 0 0 18px;padding:0;font-size:.73rem">
              <li><strong>Bobin A:</strong> ((Voltaj Taban [240=1, 360=2, 480=3, 600=4] + Renk [KIRMIZI=1, MAVİ=2, SARI=0] + Pil) mod 5) + 1</li>
              <li><strong>Bobin B:</strong> ((Seri SON rakam + Port [USB=1, HDMI=2, RJ45/YOK=3]) mod 5) + 1</li>
            </ul>
          </div>`:''}
          ${bomb.m13?`<div class="bm-man-card ${bomb.m13.done?'solved-mod':'active-mod'}">
            <h4>Modül 13: Biyokilit Çifti (Sırayla 2 Kod) ${bomb.m13.done?'✅':''}</h4>
            <ul style="margin:3px 0 0 18px;padding:0;font-size:.73rem">
              <li><strong>FRK:</strong> USB→<strong>K1→Y4</strong> / diğer→<strong>M2→P6</strong> • <strong>CAR:</strong> RJ45→<strong>S3→B5</strong> / diğer→<strong>Y4→K1</strong></li>
              <li><strong>SIG:</strong> Seri son ÇİFT→<strong>B5→M2</strong> / TEK→<strong>P6→S3</strong> • <strong>BOB:</strong> 2+ Pil→<strong>K1→P6</strong> / 1 Pil→<strong>M2→Y4</strong></li>
            </ul>
          </div>`:''}
          ${bomb.m14?`<div class="bm-man-card ${bomb.m14.done?'solved-mod':'active-mod'}">
            <h4>Modül 14: ☢️ Çekirdek Zamanlayıcı ${bomb.m14.done?'✅':''}</h4>
            <div style="font-size:.74rem">Sayacın <strong>SON RAKAMI</strong> uyduğu anda bastır: <strong>ALFA</strong>→ÇİFT • <strong>BETA</strong>→TEK • <strong>GAMA</strong>→0 veya 5 • <strong>OMEGA</strong>→0, 3, 6 veya 9!</div>
          </div>`:''}
          ${bomb.strikePenalty?`<div style="background:#fee2e2;border:1.5px solid #ef4444;border-radius:9px;padding:6px 10px;font-size:.74rem;color:#991b1b;font-weight:800">⚡ UYARI: Her yanlış hamle +1 hata VE -${bomb.strikePenalty} saniye götürür! ${bomb.maxStrikes===1?'💀 TEK HATA = ANINDA PATLAMA!':''}</div>`:''}
        </div>`;
      }
    }else if(activeGame==='spy'&&spy){
      const amSpy=(isHost&&spy.spyIsHost)||(!isHost&&!spy.spyIsHost);
      const loc=SPY_LOCS[spy.locIdx];
      const myRole=amSpy?'🕵️‍♂️ GİZLİ CASUS (Mekânı ve mesleği bilmiyorsun!)':(loc.roles?loc.roles[spy.roleIdx%loc.roles.length]:(isHost?loc.r1:loc.r2));
      const shownQs=amSpy?SPY_BLUFF_QS:loc.qs;
      const sc=spy.score||spyScore;
      const smm=String(Math.floor((spy.timeLeft||0)/60)).padStart(2,'0');
      const sss=String((spy.timeLeft||0)%60).padStart(2,'0');
      body=`<div class="sp-secret">
        <div style="display:flex;justify-content:space-between;font-size:.74rem;color:#c7d2fe;font-weight:800;margin-bottom:4px;flex-wrap:wrap;gap:6px">
          <span id="mp-spy-timer">⏱️ ${smm}:${sss}</span>
          <span>Skor: ${esc(myName)} ${isHost?sc.h:sc.g} — ${esc(otherName)} ${isHost?sc.g:sc.h}</span>
        </div>
        <h3 style="color:${amSpy?'#f87171':'#fde047'};margin:6px 0">${amSpy?'🕵️‍♂️ SENSİN: GİZLİ CASUS!':'📍 MEKÂN: '+loc.n}</h3>
        <div style="font-size:.86rem;color:#f1f5f9">Rolün: <strong>${myRole}</strong></div>
      </div>
      ${spy.result?`<div style="padding:14px;border-radius:14px;background:rgba(34,197,94,.16);border:2px solid #22c55e;text-align:center;margin-bottom:10px">
        <h3 style="color:#4ade80">${esc(spy.result)}</h3>
        <p style="font-size:.82rem">Gerçek Mekân: <strong>${loc.n}</strong> • Casus: <strong>${esc(spy.spyIsHost?(isHost?myName:otherName):(isHost?otherName:myName))}</strong></p>
        <button type="button" class="mp-btn gold" onclick="MP1.startSpy()">🔄 Yeni Mekân & Rolleri Değiş</button>
      </div>`:`
      <div class="mp-panel" style="margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
          <strong style="font-size:.8rem;color:#fbbf24">${amSpy?'🎭 Casus Blöf Soruları:':'💡 Sorabileceğin Örnek Sorular:'}</strong>
          ${amSpy?`<button type="button" class="mp-btn gold" style="padding:4px 10px;min-height:30px;font-size:.72rem" ${spy.jokerUsed?'disabled':''} onclick="MP1.spyJoker()">${spy.jokerUsed?'🃏 Joker Kullanıldı':'🃏 6 Yanlış Mekânı Ele'}</button>`
          :`<button type="button" class="mp-btn red" style="padding:4px 10px;min-height:30px;font-size:.72rem" onclick="MP1.spyCatch()">🚨 Casusu Yakaladım!</button>`}
        </div>
        <ul style="font-size:.78rem;color:#cbd5e1;margin:6px 0 0 18px">${shownQs.map(q=>`<li>${q}</li>`).join('')}</ul>
      </div>
      <div class="mp-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
          <strong style="font-size:.8rem;color:#38bdf8">🗺️ Olası 40 Mekân (${40-spyLocalCrossed.length} kaldı)</strong>
          ${amSpy?`<div style="display:flex;gap:5px">
            <button type="button" class="mp-btn ${spyMode==='cross'?'blue':''}" style="padding:3px 9px;min-height:28px;font-size:.71rem" onclick="MP1.spySetMode('cross')">✏️ Eleme Modu</button>
            <button type="button" class="mp-btn ${spyMode==='guess'?'red':''}" style="padding:3px 9px;min-height:28px;font-size:.71rem" onclick="MP1.spySetMode('guess')">🎯 Son Tahmin Modu</button>
          </div>`:''}
        </div>
        <input id="mp-spy-filter" class="sp-filter" value="${esc(spyQuery)}" placeholder="🔍 40 mekân içinde hızlı ara (ör: metro, hastane, tren)..." oninput="MP1.spyFilter(this.value)"/>
        <div id="mp-spy-grid" class="sp-loc-grid">${SPY_LOCS.map((l,idx)=>{
          const hide=spyQuery&&!l.n.toLocaleLowerCase('tr-TR').includes(spyQuery.toLocaleLowerCase('tr-TR'));
          return `<button type="button" class="sp-loc ${spyLocalCrossed.includes(idx)?'crossed':''}" style="${hide?'display:none':''}" onclick="MP1.spyClickLoc(${idx},${amSpy})">${l.n}</button>`;
        }).join('')}</div>
      </div>`}`;
    }else if(activeGame==='pinokyo'&&pk){
      const modeTabs=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
        <button type="button" class="mp-btn ${pk.mode==='scenario'?'blue':''}" onclick="MP1.startPinokyo('scenario')">🚇 Gerçek Hayat Çift Senaryoları (18)</button>
        <button type="button" class="mp-btn ${pk.mode==='dilemma'?'pink':''}" onclick="MP1.startPinokyo('dilemma')">🤥 Pinokyo & Bahisli İkilem (14)</button>
      </div>`;
      if(pk.mode==='dilemma'){
        const d=DILEMMAS[pk.idx%DILEMMAS.length];
        const amAnswerer=(isHost&&pk.ansIsHost)||(!isHost&&!pk.ansIsHost);
        const myPinokyo=amAnswerer&&pk.isPinokyo;
        body=`${modeTabs}<div class="pk-box">
          <div style="display:flex;justify-content:space-between;font-size:.76rem;color:#fbbf24;font-weight:800;margin-bottom:6px">
            <span>Tur #${pk.idx+1} • ${amAnswerer?'🎤 CEVAPLAYAN SENSİN':'🔮 TAHMİN EDEN SENSİN'}</span>
            <span>Skor: ${esc(myName)} ${isHost?pk.s1:pk.s2} — ${esc(otherName)} ${isHost?pk.s2:pk.s1}</span>
          </div>
          ${myPinokyo?`<div style="background:rgba(239,68,68,.2);border:1.5px solid #ef4444;border-radius:10px;padding:8px;margin-bottom:8px;font-size:.78rem;color:#fecaca;font-weight:800">🤥 GİZLİ GÖREV (PİNOKYO TURU): Bu tur GERÇEK cevabını DEĞİL, en alakasız/komik şıkkı seç ve ciddi ciddi savun!</div>`:''}
          <h4 style="color:#f8fafc;margin:0 0 8px">${d.q}</h4>
          ${pk.revealed?`
            <div style="background:rgba(56,189,248,.14);border:1.5px solid #38bdf8;border-radius:12px;padding:11px;font-size:.82rem;line-height:1.55">
              <div>🎤 Cevaplayan seçti: <strong>${d.opts[pk.ansPick]}</strong> ${pk.isPinokyo?'<span style="color:#f87171">(🤥 PİNOKYO YALANIYDI!)</span>':'<span style="color:#4ade80">(😇 GERÇEK CEVAPTI!)</span>'}</div>
              <div>🔮 Tahmin eden seçti: <strong>${d.opts[pk.guessPick]}</strong> (Bahis: ${pk.bet}x ${pk.calledLie?'• 🤥 Yalan İhbarı Bastı!':''})</div>
              <div style="margin-top:6px;color:#fde047;font-weight:800">${esc(pk.roundMsg)}</div>
            </div>
            <button type="button" class="mp-btn gold" style="margin-top:10px;width:100%" onclick="MP1.pkNext()">➡️ Sıradaki Tur (Roller Değişir)</button>
          `:(amAnswerer?(pk.ansPick!==null?`<p style="color:#4ade80;font-weight:800">✅ Cevabını kilitledin! ${esc(otherName)} tahmin ediyor...</p>`:d.opts.map((o,i)=>`<button type="button" class="pk-opt" onclick="MP1.pkAnswer(${i})">${o}</button>`).join(''))
          :(pk.guessPick!==null?`<p style="color:#4ade80;font-weight:800">✅ Tahminini kilitledin! ${esc(otherName)} bekleniyor...</p>`:`
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;align-items:center">
              <span style="font-size:.74rem;color:#94a3b8">Bahis:</span>
              <button type="button" class="mp-btn ${pk.bet===1?'gold':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkBet(1)">1x</button>
              <button type="button" class="mp-btn ${pk.bet===2?'gold':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkBet(2)">2x</button>
              <button type="button" class="mp-btn ${pk.bet===3?'pink':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkBet(3)">3x</button>
              <button type="button" class="mp-btn ${pk.calledLie?'red':''}" style="padding:4px 9px;min-height:30px" onclick="MP1.pkToggleLie()">${pk.calledLie?'🤥 Yalan İhbarı AÇIK':'🤥 Pinokyo Şüphesi'}</button>
            </div>
            ${d.opts.map((o,i)=>`<button type="button" class="pk-opt" onclick="MP1.pkGuess(${i})">${o}</button>`).join('')}`))}
        </div>`;
      }else{
        const sc=SCENARIOS[pk.scIdx%SCENARIOS.length];
        const myTxt=isHost?pk.t1:pk.t2,othTxt=isHost?pk.t2:pk.t1,myVote=isHost?pk.v1:pk.v2;
        body=`${modeTabs}<div class="pk-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px">
            <span class="mp-tag">${sc.t} (${(pk.scIdx%SCENARIOS.length)+1}/${SCENARIOS.length})</span>
            <span style="font-size:.75rem;color:#fbbf24;font-weight:800">Skor: ${esc(myName)} ${isHost?pk.s1:pk.s2} — ${esc(otherName)} ${isHost?pk.s2:pk.s1}</span>
          </div>
          <p style="font-size:.87rem;color:#f1f5f9;line-height:1.58;margin:4px 0 8px">${sc.p}</p>
          ${pk.t1&&pk.t2?`
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:10px 0">
              <div style="background:#1e293b;border:1.5px solid #38bdf8;border-radius:12px;padding:10px"><strong style="color:#38bdf8">${esc(isHost?myName:otherName)} yazdı:</strong><p style="font-size:.82rem;margin:5px 0 0;white-space:pre-wrap">${esc(pk.t1)}</p>${pk.v2?`<div style="margin-top:6px;font-size:.73rem;color:#fde047;font-weight:800">Rozet: ${esc(pk.v2)} (+10)</div>`:''}</div>
              <div style="background:#1e293b;border:1.5px solid #f472b6;border-radius:12px;padding:10px"><strong style="color:#f472b6">${esc(isHost?otherName:myName)} yazdı:</strong><p style="font-size:.82rem;margin:5px 0 0;white-space:pre-wrap">${esc(pk.t2)}</p>${pk.v1?`<div style="margin-top:6px;font-size:.73rem;color:#fde047;font-weight:800">Rozet: ${esc(pk.v1)} (+10)</div>`:''}</div>
            </div>
            ${!myVote?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center">
              <span style="font-size:.75rem;color:#cbd5e1;font-weight:700">${esc(otherName)}'nın cevabına rozet ver (+10):</span>
              <button type="button" class="mp-btn" style="padding:4px 9px;min-height:30px;font-size:.73rem" onclick="MP1.pkVote('😂 Koptum')">😂 Koptum</button>
              <button type="button" class="mp-btn pink" style="padding:4px 9px;min-height:30px;font-size:.73rem" onclick="MP1.pkVote('💖 Çok Tatlı')">💖 Çok Tatlı</button>
              <button type="button" class="mp-btn blue" style="padding:4px 9px;min-height:30px;font-size:.73rem" onclick="MP1.pkVote('🤯 Ters Köşe')">🤯 Ters Köşe</button>
            </div>`:''}
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="mp-btn gold" style="flex:1" onclick="MP1.pkNextScenario(false)">🚇 Sıradaki Senaryo →</button>
              <button type="button" class="mp-btn" onclick="MP1.pkNextScenario(true)">🎲 Rastgele</button>
            </div>
          `:(myTxt?`<p style="color:#4ade80;font-weight:800">✅ Senaryonu gönderdin! ${esc(otherName)} yazıyor...</p>`:`
            ${othTxt?`<div class="mp-wait-pill">✍️ ${esc(otherName)} cevabını gönderdi! Metnin güvende!</div>`:''}
            <textarea id="pk-sc-inp" class="pk-textarea" placeholder="Aklına gelen en samimi, en tatlı veya en komik devamı yaz...">${esc(savedVals['pk-sc-inp']||'')}</textarea>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="mp-btn pink" style="flex:1" onclick="MP1.pkSendScenario()">💌 Senaryoyu Gönder & Karşılaştır</button>
              <button type="button" class="mp-btn" onclick="MP1.pkNextScenario(true)">🔀 Başka Senaryo</button>
            </div>`)}
        </div>`;
      }
    }else if(activeGame==='taboo'&&taboo){
      const tp=TABOO_TOPICS[taboo.topicIdx%TABOO_TOPICS.length];
      const amSpeaker=(isHost&&taboo.speakerIsHost)||(!isHost&&!taboo.speakerIsHost);
      body=`<div class="pk-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;font-size:.76rem;color:#fbbf24;font-weight:800">
          <span>🚫 İKİ KELİME YASAK • ${amSpeaker?'🎤 ANLATICI SENSİN':'🕵️ AVCI SENSİN'}</span>
          <span>Skor: ${esc(myName)} ${isHost?taboo.s1:taboo.s2} — ${esc(otherName)} ${isHost?taboo.s2:taboo.s1}</span>
        </div>
        <h3 style="color:#38bdf8;margin:0 0 8px">${tp.t}</h3>
        ${taboo.phase==='pick'?(amSpeaker?`
          <div class="mp-wait-pill">⏳ ${esc(otherName)} senin için 2 gizli yasak kelime seçiyor!</div>
        `:`
          <p style="font-size:.82rem;color:#cbd5e1;margin-bottom:8px">2 yasak kelime seç veya kendin yaz:</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${tp.traps.map(w=>`<button type="button" class="tb-word-chip ${tabooLocalSel.includes(w)?'sel':''}" onclick="MP1.tbToggleWord('${w}')">🚫 ${w}</button>`).join('')}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <input id="tb-c1" class="mp-inp" style="width:130px;letter-spacing:0;font-size:.82rem" value="${esc(savedVals['tb-c1']||'')}" placeholder="Özel yasak 1"/>
            <input id="tb-c2" class="mp-inp" style="width:130px;letter-spacing:0;font-size:.82rem" value="${esc(savedVals['tb-c2']||'')}" placeholder="Özel yasak 2"/>
          </div>
          <button type="button" class="mp-btn red" style="width:100%" onclick="MP1.tbLockWords()">🔒 Kilitle & 90sn Başlat!</button>
        `):taboo.phase==='play'?(amSpeaker?`
          <div style="text-align:center;padding:12px;background:#0b111c;border-radius:12px;border:1.5px solid #38bdf8">
            <div id="mp-tb-timer" class="tb-timer">⏱️ ${taboo.timeLeft}sn</div>
            <p style="font-size:.86rem;color:#f1f5f9;margin:8px 0">🎤 <strong>ŞİMDİ ANLAT!</strong> 90 saniye boyunca konuş; gizli 2 yasak kelimeyi ağzından kaçırma!</p>
          </div>
        `:`
          <div style="text-align:center;margin-bottom:8px"><div id="mp-tb-timer" class="tb-timer">⏱️ ${taboo.timeLeft}sn</div></div>
          <div class="tb-ban-box">
            <div style="font-size:1.25rem;font-weight:900;color:#fff;margin:6px 0">🚫 ${esc(taboo.banned[0])} &nbsp; • &nbsp; 🚫 ${esc(taboo.banned[1])}</div>
            <div style="font-size:.76rem;color:#fde047">🎯 Tuzak Önerisi: ${tp.bait}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="mp-btn red" style="flex:1" onclick="MP1.tbCatch(0)">🚨 "${esc(taboo.banned[0])}" DEDİ!</button>
            <button type="button" class="mp-btn red" style="flex:1" onclick="MP1.tbCatch(1)">🚨 "${esc(taboo.banned[1])}" DEDİ!</button>
          </div>
        `):`
          <div style="padding:14px;border-radius:14px;background:${taboo.winSpeaker?'rgba(34,197,94,.16)':'rgba(239,68,68,.18)'};border:2px solid ${taboo.winSpeaker?'#22c55e':'#ef4444'};text-align:center">
            <h3 style="color:${taboo.winSpeaker?'#4ade80':'#fca5a5'};margin:0 0 6px">${esc(taboo.resMsg)}</h3>
            <p style="font-size:.84rem;color:#f1f5f9">Gizli Yasak Kelimeler: <strong>${esc(taboo.banned.join(' • '))}</strong></p>
            ${taboo.penalty?`<p style="font-size:.82rem;color:#fde047;font-weight:800;margin:6px 0">${esc(taboo.penalty)}</p>`:''}
            <button type="button" class="mp-btn gold" style="margin-top:8px" onclick="MP1.startTaboo()">🔄 Yeni Konu & Rolleri Değiş</button>
          </div>
        `}
      </div>`;
    }else if(activeGame==='story'&&story){
      const myTurn=(isHost&&story.turnIsHost)||(!isHost&&!story.turnIsHost);
      const curNum=story.lines.length+1;
      body=`<div class="pk-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px">
          <span class="mp-tag" style="background:rgba(245,158,11,.2);color:#fde047;border-color:#f59e0b">✍️ BİRLİKTE HİKÂYE YAZ</span>
          <span style="font-size:.76rem;color:#fbbf24;font-weight:800">${story.done?`✅ Tamamlandı (${story.lines.length} Cümle)`:`Tur ${curNum} / ${story.maxTurns}`}</span>
        </div>
        <h3 style="color:#38bdf8;margin:4px 0 8px">Tema: ${esc(story.theme)}</h3>
        ${story.done?`
          <div style="margin:10px 0">${story.lines.map((ln,idx)=>{
            const writer=(isHost===ln.fromHost)?myName:otherName;
            return `<div class="st-line ${ln.fromHost?'':'p2'}"><strong style="color:${ln.fromHost?'#38bdf8':'#f472b6'}">${idx+1}. ${esc(writer)}:</strong> ${esc(ln.txt)}${idx<story.lines.length-1?` <span style="font-size:.7rem;color:#fbbf24;font-weight:800">→ [İpucu: "${esc(ln.clueOut)}"]</span>`:''}</div>`;
          }).join('')}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button type="button" class="mp-btn blue" onclick="MP1.storyCopy()">📋 Kopyala</button>
            <button type="button" class="mp-btn pink" onclick="MP1.storyExtend()">➕ +4 Tur Uzat</button>
            <button type="button" class="mp-btn gold" style="flex:1" onclick="MP1.startStory(12)">🔄 Yeni Tema</button>
          </div>
        `:`
          ${story.lines.length===0?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;align-items:center">
            <span style="font-size:.74rem;color:#94a3b8">Tur:</span>
            <button type="button" class="mp-btn ${story.maxTurns===8?'gold':''}" style="padding:3px 8px;min-height:28px;font-size:.72rem" onclick="MP1.startStory(8,${story.themeIdx})">8</button>
            <button type="button" class="mp-btn ${story.maxTurns===12?'gold':''}" style="padding:3px 8px;min-height:28px;font-size:.72rem" onclick="MP1.startStory(12,${story.themeIdx})">12</button>
            <button type="button" class="mp-btn ${story.maxTurns===16?'gold':''}" style="padding:3px 8px;min-height:28px;font-size:.72rem" onclick="MP1.startStory(16,${story.themeIdx})">16</button>
            <button type="button" class="mp-btn" style="padding:3px 8px;min-height:28px;font-size:.72rem" onclick="MP1.startStory(${story.maxTurns})">🔀 Tema Değiş</button>
          </div>`:''}
          ${myTurn?`
            ${story.lines.length>0?`<div class="st-clue-box"><div style="font-size:.76rem;color:#e2e8f0">🔎 ${esc(otherName)}'nın cümlesinden görebildiğin <strong>TEK KELİME</strong>:</div><div class="st-clue-word">"${esc(story.lastClue)}"</div></div>`:`<div class="mp-wait-pill">✍️ Hikâyeyi SEN başlatıyorsun!</div>`}
            <textarea id="st-inp" class="pk-textarea" placeholder="Hikâyenin ${curNum}. cümlesini yaz...">${esc(savedVals['st-inp']||'')}</textarea>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="mp-btn gold" style="flex:1" onclick="MP1.storySend()">📨 Gönder & Sırayı Devret</button>
              ${story.lines.length>=4?`<button type="button" class="mp-btn green" onclick="MP1.storyFinish()">📖 Bitir & Oku</button>`:''}
            </div>
          `:`<div class="mp-wait-pill">⏳ Sıra <strong>${esc(otherName)}</strong>'da! ${story.lines.length>0?`Ona giden ipucu: <strong>"${esc(story.lastClue)}"</strong>`:''}</div>
            ${story.lines.length>=4?`<button type="button" class="mp-btn green" style="width:100%" onclick="MP1.storyFinish()">📖 Hikâyeyi Bitir & Oku (${story.lines.length} cümle)</button>`:''}`}
        `}
      </div>`;
    }else if(activeGame==='fibbage'&&fb){
      const q=FIBBAGE_QS[fb.qIdx];
      const myBluff=isHost?fb.b1:fb.b2,othBluff=isHost?fb.b2:fb.b1,myVote=isHost?fb.v1:fb.v2,myId=isHost?'h':'g';
      body=`<div class="pk-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;font-size:.76rem;color:#fbbf24;font-weight:800">
          <span>🤥 BLÖF BİLGİ YARIŞMASI • ${fb.phase==='summary'?'🏆 TUR SONU':`Soru ${fb.step+1} / ${fb.roundQs.length}`}</span>
          <span>Skor: ${esc(myName)} ${isHost?fb.s1:fb.s2} — ${esc(otherName)} ${isHost?fb.s2:fb.s1}</span>
        </div>
        ${fb.phase==='summary'?`
          <div style="text-align:center;padding:16px;border-radius:14px;background:rgba(168,85,247,.16);border:2px solid #a855f7">
            <div style="font-size:2.6rem">🏆</div>
            <h3 style="color:#e9d5ff;margin:4px 0">6 Soruluk Blöf Turu Bitti!</h3>
            <p style="font-size:.88rem;color:#f1f5f9">Bu Tur: <strong>${esc(myName)} ${isHost?fb.r1:fb.r2}</strong> — <strong>${esc(otherName)} ${isHost?fb.r2:fb.r1}</strong></p>
            <button type="button" class="mp-btn gold" style="margin-top:10px;width:100%" onclick="MP1.startFibbage()">🔄 Yeni 6 Soruluk Rastgele Tur!</button>
          </div>
        `:`
          <div style="background:#1e293b;border:1.5px solid #a855f7;border-radius:12px;padding:12px;margin-bottom:10px">
            <h4 style="color:#f8fafc;margin:0;line-height:1.45">${esc(q[0])}</h4>
          </div>
          ${fb.phase==='bluff'?(myBluff?`<div class="mp-wait-pill">✅ Yalanın: <strong>"${esc(myBluff)}"</strong> • ${esc(otherName)} yazıyor...</div>`:`
            ${othBluff?`<div class="mp-wait-pill">✍️ ${esc(otherName)} yalanını kilitledi!</div>`:''}
            <input id="fb-inp" class="mp-inp" style="width:100%;letter-spacing:0;text-align:left;font-size:.88rem;margin-bottom:8px" maxlength="90" value="${esc(savedVals['fb-inp']||'')}" placeholder="İnandırıcı bir yalan cevap yaz..." onkeydown="if(event.key==='Enter')MP1.fbSendBluff()"/>
            <button type="button" class="mp-btn pink" style="width:100%" onclick="MP1.fbSendBluff()">🤥 Yalan Cevabımı Kilitle</button>
          `):fb.phase==='vote'?(myVote?`<div class="mp-wait-pill">✅ Seçimini yaptın! ${esc(otherName)} oy veriyor...</div>`:`
            <p style="font-size:.8rem;color:#fde047;font-weight:800;margin:0 0 4px">👇 GERÇEK CEVAP HANGİSİ? (Kendi yalanına basamazsın!)</p>
            ${fb.opts.map((o,idx)=>`<button type="button" class="fb-opt" ${o.id===myId?'disabled':''} onclick="MP1.fbVote('${o.id}')"><span>${idx+1}) ${esc(o.txt)}</span>${o.id===myId?'<span class="fb-badge">🎭 Senin Yalanın</span>':''}</button>`).join('')}
          `):`
            ${fb.opts.map(o=>{
              const isReal=o.id==='real';
              const owner=isReal?'✅ GERÇEK CEVAP':(o.id==='h'?`🤥 ${isHost?myName:otherName}'ın Yalanı`:`🤥 ${isHost?otherName:myName}'ın Yalanı`);
              const voters=[];if(fb.v1===o.id)voters.push(isHost?myName:otherName);if(fb.v2===o.id)voters.push(isHost?otherName:myName);
              return `<div class="fb-opt ${isReal?'real':'lie'}" style="cursor:default"><div><strong>${esc(o.txt)}</strong><div style="font-size:.72rem;color:#cbd5e1">${esc(owner)}</div></div>${voters.length?`<span class="fb-badge">Seçen: ${esc(voters.join(', '))}</span>`:''}</div>`;
            }).join('')}
            <div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(56,189,248,.14);font-size:.8rem;color:#fde047;font-weight:700">${(fb.roundNotes&&fb.roundNotes.length)?fb.roundNotes.map(n=>`<div>${esc(n)}</div>`).join(''):'😅 Kimse puan alamadı!'}</div>
            <button type="button" class="mp-btn gold" style="margin-top:10px;width:100%" onclick="MP1.fbNext()">${fb.step+1>=fb.roundQs.length?'🏆 Tur Sonucunu Gör':'➡️ Sıradaki Soru ('+(fb.step+2)+'/6)'}</button>
          `}
        `}
      </div>`;
    }else if(activeGame==='catapult'&&cat){
      /* 🏹 OYUN 7: MANCINIK — KELİME PASLAŞMA */
      const cObj=CATAPULT_CATS[cat.catIdx%CATAPULT_CATS.length];
      const myTurn=(isHost&&cat.turnIsHost)||(!isHost&&!cat.turnIsHost);
      const hName=isHost?myName:otherName,gName=isHost?otherName:myName;
      body=`<div class="pk-box">
        <div style="display:flex;justify-content:space-between;font-size:.76rem;color:#fbbf24;font-weight:800;margin-bottom:6px">
          <span>🏹 MANCINIK (KELİME PASLAŞMA)</span>
          <span>Skor: ${esc(hName)} ${cat.s1} — ${esc(gName)} ${cat.s2}</span>
        </div>
        <h3 style="color:#4ade80;margin:0 0 8px">${cObj.t}</h3>
        <div class="cat-clocks">
          <div id="mp-cat-c1" class="cat-clock ${cat.turnIsHost&&!cat.done?'active':''} ${cat.turnIsHost&&cat.t1<=10&&!cat.done?'low':''}">
            <div style="font-size:.74rem;color:#94a3b8">${esc(hName)} ${cat.turnIsHost&&!cat.done?'🔥 SIRA ONDA':''}</div>
            <div id="mp-cat-t1" class="tb-timer">${cat.t1}sn</div>
          </div>
          <div id="mp-cat-c2" class="cat-clock ${!cat.turnIsHost&&!cat.done?'active':''} ${!cat.turnIsHost&&cat.t2<=10&&!cat.done?'low':''}">
            <div style="font-size:.74rem;color:#94a3b8">${esc(gName)} ${!cat.turnIsHost&&!cat.done?'🔥 SIRA ONDA':''}</div>
            <div id="mp-cat-t2" class="tb-timer">${cat.t2}sn</div>
          </div>
        </div>
        <div class="cat-list">
          ${cat.words.length?cat.words.slice().reverse().map(x=>`<span class="cat-pill">${esc(x.w)}</span>`).join(''):`<span style="font-size:.76rem;color:#64748b">Örnek: ${cObj.ex}</span>`}
        </div>
        ${cat.done?`
          <div style="text-align:center;padding:12px;border-radius:12px;background:rgba(34,197,94,.16);border:2px solid #22c55e;margin-top:8px">
            <h3 style="color:#4ade80;margin:0 0 8px">${esc(cat.resMsg)}</h3>
            <button type="button" class="mp-btn gold" onclick="MP1.startCatapult()">🔄 Yeni Kategori & Yeni El</button>
          </div>
        `:(myTurn?`
          <div style="display:flex;gap:6px;margin-top:8px">
            <input id="cat-inp" class="mp-inp" style="flex:1;letter-spacing:0;text-align:left;font-size:.9rem" maxlength="40" value="${esc(savedVals['cat-inp']||'')}" placeholder="Kelime yaz ve Enter'a bas!" onkeydown="if(event.key==='Enter')MP1.catSend()"/>
            <button type="button" class="mp-btn green" onclick="MP1.catSend()">🏹 Gönder</button>
          </div>
          ${cat.words.length&&cat.words[cat.words.length-1].fromHost!==isHost?`<button type="button" class="mp-btn red" style="width:100%;margin-top:7px" onclick="MP1.catReject()">❌ "${esc(cat.words[cat.words.length-1].w)}" Alakasız! İtiraz Et (-3sn)</button>`:''}
        `:`
          <div class="mp-wait-pill">⏳ Sıra <strong>${esc(otherName)}</strong>'da! Süresi akıyor...</div>
        `)}
      </div>`;
    }else if(activeGame==='wordle'&&wd){
      /* 🟩 OYUN 8: MULTIPLAYER TÜRKÇE WORDLE + CANLI KLAVYE */
      const myG=isHost?wd.g1:wd.g2,othG=isHost?wd.g2:wd.g1;
      const myDone=isHost?wd.d1:wd.d2,bothDone=wd.d1&&wd.d2;
      const keyState={};
      const rank={b:1,y:2,g:3};
      myG.forEach(item=>{
        Array.from(item.w).forEach((ch,idx)=>{
          const st=item.ev[idx];
          if(!keyState[ch]||rank[st]>rank[keyState[ch]])keyState[ch]=st;
        });
      });
      const rows=[];
      for(let r=0;r<6;r++){
        const item=myG[r];
        const cells=[];
        for(let c=0;c<5;c++){
          const ch=item?item.w[c]:'';
          const cls=item?item.ev[c]:'';
          cells.push(`<div class="mw-cell ${cls}">${esc(ch)}</div>`);
        }
        rows.push(`<div class="mw-row">${cells.join('')}</div>`);
      }
      const kbRows=['ERTYUIOPĞÜ','ASDFGHJKLŞİ','ZCVBNMÖÇ'];
      const kbHtml=`<div class="mw-kb">${kbRows.map((line,ri)=>`<div class="mw-kb-row">${ri===2?`<button type="button" class="mw-k wide" onclick="MP1.wdGuess()">GİR</button>`:''}${Array.from(line).map(ch=>`<button type="button" class="mw-k ${keyState[ch]||''}" onclick="MP1.wdKey('${ch}')">${ch}</button>`).join('')}${ri===2?`<button type="button" class="mw-k wide" onclick="MP1.wdBack()">⌫</button>`:''}</div>`).join('')}</div>`;
      const othPreview=othG.length?othG.map(x=>x.ev.map(e=>e==='g'?'🟩':(e==='y'?'🟨':'⬛')).join('')).join(' &nbsp; '):'Henüz tahmin yok...';
      body=`<div class="pk-box">
        <div style="display:flex;justify-content:space-between;font-size:.76rem;color:#fbbf24;font-weight:800;margin-bottom:6px">
          <span>🟩 MULTIPLAYER TÜRKÇE WORDLE (${MP_WORDLE_WORDS.length}+ Kelime)</span>
          <span>Skor: ${esc(myName)} ${isHost?wd.s1:wd.s2} — ${esc(otherName)} ${isHost?wd.s2:wd.s1}</span>
        </div>
        <div id="mp-wd-oth" style="font-size:.75rem;color:#cbd5e1;background:#0b111c;border-radius:9px;padding:6px 10px;margin-bottom:8px">
          <strong>${esc(otherName)}'nın İlerlemesi (${othG.length}/6):</strong> ${othPreview}
        </div>
        <div class="mw-grid">${rows.join('')}</div>
        ${myDone||wd.winner?`
          <div style="text-align:center;margin-top:10px;padding:10px;border-radius:12px;background:rgba(34,197,94,.16);border:1.5px solid #22c55e">
            <div style="font-weight:800;color:#4ade80">${wd.winner?`🏆 Kazanan: ${esc(wd.winner===(isHost?'h':'g')?myName:otherName)}!`:(bothDone?'😅 İkiniz de bulamadınız!':'⏳ Partnerin bitiriyor...')}</div>
            ${(bothDone||wd.winner)?`<div style="font-size:.86rem;margin:4px 0">Gizli Kelime: <strong style="color:#fde047">${esc(wd.word)}</strong></div>
            <button type="button" class="mp-btn gold" style="margin-top:6px" onclick="MP1.startWordle()">🔄 Yeni 5 Harfli Kelime!</button>`:''}
          </div>
        `:`
          <div style="display:flex;gap:6px;max-width:290px;margin:10px auto 0">
            <input id="wd-inp" class="mp-inp" style="flex:1;text-transform:uppercase;letter-spacing:3px;font-size:1rem" maxlength="5" value="${esc(savedVals['wd-inp']||'')}" placeholder="5 HARF" onkeydown="if(event.key==='Enter')MP1.wdGuess()"/>
            <button type="button" class="mp-btn green" onclick="MP1.wdGuess()">Tahmin</button>
          </div>
          ${kbHtml}
        `}
      </div>`;
    }else if(activeGame==='telepathy'&&tele){
      /* 🔮 OYUN 9: TELEPATİ */
      const myA=isHost?tele.a1:tele.a2,othA=isHost?tele.a2:tele.a1;
      body=`<div class="pk-box">
        <div style="display:flex;justify-content:space-between;font-size:.76rem;color:#fbbf24;font-weight:800;margin-bottom:6px">
          <span>🔮 TELEPATİ (AYNI KELİMEYİ SÖYLE)</span>
          <span>Ortak Puan: ${tele.score} • Seri: 🔥${tele.streak}</span>
        </div>
        <h3 style="color:#f472b6;margin:4px 0 10px">${TELEPATHY_PROMPTS[tele.idx%TELEPATHY_PROMPTS.length]}</h3>
        ${tele.revealed?`
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;text-align:center">
            <div style="background:#1e293b;border:2px solid #38bdf8;border-radius:12px;padding:12px"><div style="font-size:.74rem;color:#38bdf8">${esc(isHost?myName:otherName)}</div><div style="font-size:1.2rem;font-weight:900;margin-top:4px">${esc(tele.a1)}</div></div>
            <div style="background:#1e293b;border:2px solid #f472b6;border-radius:12px;padding:12px"><div style="font-size:.74rem;color:#f472b6">${esc(isHost?otherName:myName)}</div><div style="font-size:1.2rem;font-weight:900;margin-top:4px">${esc(tele.a2)}</div></div>
          </div>
          <div style="text-align:center;font-weight:900;color:${tele.matched?'#4ade80':'#fde047'};margin-bottom:10px">
            ${tele.matched?'✨ TAM TELEPATİ! AYNI KELİMEYİ DÜŞÜNDÜNÜZ! (+25)':'😂 Farklı kelimeler çıktı!'}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${!tele.matched&&!tele.closeUsed?`<button type="button" class="mp-btn blue" onclick="MP1.teleClose()">🤝 Çok Yakın / Sayılır (+10)</button>`:''}
            <button type="button" class="mp-btn gold" style="flex:1" onclick="MP1.teleNext()">➡️ Sıradaki Telepati</button>
          </div>
        `:(myA?`<div class="mp-wait-pill">✅ Kelimeni kilitledin! ${esc(otherName)} düşünüyor...</div>`:`
          ${othA?`<div class="mp-wait-pill">✍️ ${esc(otherName)} kelimesini kilitledi!</div>`:''}
          <div style="display:flex;gap:6px">
            <input id="tele-inp" class="mp-inp" style="flex:1;letter-spacing:0;text-align:left;font-size:.9rem" maxlength="40" value="${esc(savedVals['tele-inp']||'')}" placeholder="Aklına ilk gelen kelime..." onkeydown="if(event.key==='Enter')MP1.teleSend()"/>
            <button type="button" class="mp-btn pink" onclick="MP1.teleSend()">🔮 Kilitle</button>
          </div>
        `)}
      </div>`;
    }else if(activeGame==='closest'&&cls){
      /* 🎯 OYUN 10: KİM DAHA YAKIN? */
      const cq=CLOSEST_QS[cls.idx%CLOSEST_QS.length];
      const myG=isHost?cls.g1:cls.g2,othG=isHost?cls.g2:cls.g1;
      body=`<div class="pk-box">
        <div style="display:flex;justify-content:space-between;font-size:.76rem;color:#fbbf24;font-weight:800;margin-bottom:6px">
          <span>🎯 KİM DAHA YAKIN? (SAYISAL DÜELLO)</span>
          <span>Skor: ${esc(myName)} ${isHost?cls.s1:cls.s2} — ${esc(otherName)} ${isHost?cls.s2:cls.s1}</span>
        </div>
        <h4 style="color:#f8fafc;margin:4px 0 10px">${cq[0]}</h4>
        ${cls.revealed?`
          <div style="text-align:center;padding:12px;border-radius:12px;background:rgba(56,189,248,.16);border:2px solid #38bdf8;margin-bottom:10px">
            <div style="font-size:.76rem;color:#bae6fd">GERÇEK CEVAP</div>
            <div style="font-size:1.6rem;font-weight:900;color:#fde047">${cq[1]} ${cq[2]}</div>
            <div style="font-size:.82rem;margin-top:6px">${esc(isHost?myName:otherName)}: <strong>${cls.g1}</strong> &nbsp; • &nbsp; ${esc(isHost?otherName:myName)}: <strong>${cls.g2}</strong></div>
            <div style="font-weight:800;color:#4ade80;margin-top:6px">${esc(cls.resMsg)}</div>
          </div>
          <button type="button" class="mp-btn gold" style="width:100%" onclick="MP1.clsNext()">➡️ Sıradaki Sayısal Soru</button>
        `:(myG!==null?`<div class="mp-wait-pill">✅ Tahminin (${myG}) kilitlendi! ${esc(otherName)} tahmin ediyor...</div>`:`
          ${othG!==null?`<div class="mp-wait-pill">✍️ ${esc(otherName)} tahminini kilitledi!</div>`:''}
          <div style="display:flex;gap:6px">
            <input id="cls-inp" class="mp-inp" type="number" style="flex:1;letter-spacing:0;text-align:left;font-size:.95rem" value="${esc(savedVals['cls-inp']||'')}" placeholder="Sayı yaz (${cq[2]})..." onkeydown="if(event.key==='Enter')MP1.clsSend()"/>
            <button type="button" class="mp-btn blue" onclick="MP1.clsSend()">🎯 Kilitle</button>
          </div>
        `)}
      </div>`;
    }

    const chatBox=`<div style="margin-top:10px;background:#0b111c;border:1px solid #1e293b;border-radius:12px;padding:8px 10px">
      <div class="mp-react-bar">
        ${['😂 Koptum','🤨 Yemezler','💣 Panik!','💖 Çok Tatlı','🧠 Zeka!'].map(r=>`<button type="button" class="mp-react-btn" onclick="MP1.react('${r}')">${r}</button>`).join('')}
      </div>
      <div id="mp-chat-list" style="max-height:76px;overflow-y:auto;font-size:.74rem;color:#cbd5e1">${chatLog.length?chatLog.map(c=>`<div><strong style="color:#fbbf24">${esc(c.who)}:</strong> ${esc(c.txt)}</div>`).join(''):'<span style="color:#64748b">💬 Hızlı sohbet / tepki gönderebilirsin...</span>'}</div>
      <div class="mp-chat"><input id="mp-chat-inp" value="${esc(savedVals['mp-chat-inp']||'')}" placeholder="Hızlı mesaj yaz..." onkeydown="if(event.key==='Enter')MP1.sendChat()"/><button type="button" class="mp-btn" style="padding:5px 10px;min-height:32px" onclick="MP1.sendChat()">Gönder</button></div>
    </div>`;

    root.innerHTML=`${bar}<div class="mp-panel">${body}</div>${chatBox}`;

    const newChatEl=document.getElementById('mp-chat-list');
    if(newChatEl)newChatEl.scrollTop=savedChatTop||newChatEl.scrollHeight;
    if(activeId&&snapIds.includes(activeId)){
      const restored=document.getElementById(activeId);
      if(restored){
        try{restored.focus({preventScroll:true});}catch(e){restored.focus();}
        const pos=savedPos[activeId];
        if(typeof pos==='number')try{restored.setSelectionRange(pos,pos);}catch(e){}
      }
    }
    if(sameGame&&savedScrollY>0&&Math.abs((window.scrollY||0)-savedScrollY)>12){
      try{window.scrollTo(0,savedScrollY);}catch(e){}
    }
  }

  window.MP1={
    open:function(){
      if(isConnected()){
        if(activeGame==='bomb'&&bomb&&bomb.status==='playing')startBombClock();
        if(activeGame==='spy'&&spy&&!spy.result)startSpyClock();
        if(activeGame==='taboo'&&taboo&&taboo.phase==='play')startTabooClock();
        if(activeGame==='catapult'&&cat&&!cat.done)startCatClock();
      }
      renderMP();
    },
    isConnected:isConnected,
    stopTimers:stopAllGameClocks,
    setName:function(v){myName=String(v||'').trim().slice(0,24)||'Oyuncu';},
    syncNow:function(){
      if(!isConnected()){praise('Önce odaya bağlan!');return;}
      if(isHost){pushFullSync();restartActiveClockIfHost();praise('🔄 Güncel durum partnere gönderildi!');}
      else{send({type:'REQ_FULL_SYNC'});praise('🔄 Odadan güncel durum isteniyor...');}
    },
    reconnectNow:function(){
      if(!roomCode){praise('Aktif oda kodu yok.');return;}
      if(isHost){
        if(peer&&peer.disconnected&&!peer.destroyed)try{peer.reconnect();}catch(e){}
        if(isConnected()){pushFullSync();restartActiveClockIfHost();praise('⚡ Yeniden senkronize edildi!');}
        else praise(`Oda #${roomCode} açık, partnerin tekrar katılabilir!`);
      }else{
        const savedCode=roomCode;roomBusy=false;cleanupPeer();roomCode=savedCode;isHost=false;statusText='Odaya yeniden bağlanılıyor...';renderMP();
        loadPeerJS(err=>{
          if(err){statusText='İnternet/PeerJS yüklenemedi!';renderMP();return;}
          peer=new window.Peer(undefined,{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun2.l.google.com:19302'}]}});
          clearConnectTimer();
          connectTimeout=setTimeout(()=>{if(!isConnected()){cleanupPeer();statusText='Zaman aşımı! Oda kodu kapanmış olabilir.';roomCode='';renderMP();}},12000);
          peer.on('open',()=>{const c=peer.connect('df-arena-'+savedCode,{reliable:true});setupConn(c);});
          peer.on('error',e=>{if(isConnected())return;cleanupPeer();statusText='Odaya tekrar bağlanılamadı.';roomCode='';renderMP();});
        });
      }
    },
    react:function(txt){chatLog.push({who:myName,txt});if(chatLog.length>25)chatLog.shift();send({type:'REACT',txt});updateChatOnly();},
    createRoom:function(){
      if(roomBusy)return;roomBusy=true;setTimeout(()=>{roomBusy=false;},1500);
      cleanupPeer();statusText='Oda açılıyor...';renderMP();
      loadPeerJS(err=>{
        if(err){statusText='İnternet/PeerJS yüklenemedi!';roomCode='';renderMP();return;}
        isHost=true;roomCode=String(Math.floor(1000+Math.random()*9000));
        statusText='Partnerinin katılması bekleniyor...';renderMP();
        peer=new window.Peer('df-arena-'+roomCode,{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun2.l.google.com:19302'}]}});
        peer.on('connection',setupConn);
        peer.on('disconnected',()=>{if(peer&&!peer.destroyed)try{peer.reconnect();}catch(e){}});
        peer.on('error',e=>{if(isConnected()){console.warn('[MP8 Signaling]',e&&e.type);return;}cleanupPeer();statusText=e.type==='unavailable-id'?'Bu oda kodu dolu, tekrar dene!':'Bağlantı hatası: '+e.type;roomCode='';renderMP();});
      });
    },
    joinRoom:function(){
      if(roomBusy)return;const inp=document.getElementById('mp-join-inp');
      const code=inp?inp.value.trim():'';
      if(!/^\d{4}$/.test(code)){praise('4 haneli sayısal oda kodunu yaz!');return;}
      roomBusy=true;setTimeout(()=>{roomBusy=false;},1500);
      cleanupPeer();roomCode=code;isHost=false;statusText='Odaya bağlanılıyor...';renderMP();
      loadPeerJS(err=>{
        if(err){statusText='İnternet/PeerJS yüklenemedi!';roomCode='';renderMP();return;}
        peer=new window.Peer(undefined,{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun2.l.google.com:19302'}]}});
        peer.on('disconnected',()=>{if(peer&&!peer.destroyed)try{peer.reconnect();}catch(e){}});
        clearConnectTimer();
        connectTimeout=setTimeout(()=>{if(!isConnected()){cleanupPeer();statusText='Zaman aşımı! Oda kodu yanlış veya oda kapanmış.';roomCode='';renderMP();}},12000);
        peer.on('open',()=>{const c=peer.connect('df-arena-'+roomCode,{reliable:true});setupConn(c);});
        peer.on('error',e=>{if(isConnected()){console.warn('[MP8 Signaling]',e&&e.type);return;}cleanupPeer();statusText='Oda bulunamadı! Kodu kontrol edip tekrar dene.';roomCode='';renderMP();});
      });
    },
    disconnect:function(){cleanupPeer();roomCode='';activeGame='menu';statusText='Bağlı değil';renderMP();},
    backToArena:function(){stopAllGameClocks();if(isHost)hostStartGame('menu');else send({type:'REQ_START',game:'menu'});},
    sendChat:function(){
      const inp=document.getElementById('mp-chat-inp');if(!inp||!inp.value.trim())return;
      const txt=inp.value.trim().slice(0,200);inp.value='';
      chatLog.push({who:myName,txt});if(chatLog.length>25)chatLog.shift();
      send({type:'CHAT',txt});updateChatOnly();
    },

    /* 1. BOMBA İMHA (20 SEVİYE • 8 MODÜL • ZERO-LAG) */
    startBomb:function(lvl,swap){if(isHost)hostStartGame('bomb',{lvl:lvl||1,swap:Boolean(swap)});else send({type:'REQ_START',game:'bomb',opts:{lvl:lvl||1,swap:Boolean(swap)}});},
    bombManCol:function(c){bombManCol=c;renderMP();},
    bombCut:function(i){const now=Date.now();if(now-bombActLock<280)return;bombActLock=now;commitBombAct({kind:'cut',i});},
    bombSym:function(sid){
      const now=Date.now();if(now-bombActLock<220)return;bombActLock=now;
      if(!bomb||bomb.status!=='playing'||!bomb.m2||bomb.m2.done)return;
      if(bomb.m2.order.indexOf(sid)<bomb.m2.step)return;
      const isWrong=bomb.m2.order[bomb.m2.step]!==sid;
      commitBombAct({kind:'sym',sid,nextSyms:isWrong?shuffleDifferent(bomb.m2.syms):null});
    },
    bombBtn:function(btn){const now=Date.now();if(now-bombActLock<280)return;bombActLock=now;commitBombAct({kind:'btn',btn,sec:bomb?bomb.timeLeft:undefined});},
    bombStroop:function(pick){const now=Date.now();if(now-bombActLock<280)return;bombActLock=now;commitBombAct({kind:'stroop',pick});},
    bombKp:function(val){const now=Date.now();if(now-bombActLock<90)return;bombActLock=now;commitBombAct({kind:'kp',val,inp:(val==='OK'&&bomb&&bomb.m5)?bomb.m5.inp:undefined});},
    bombMorse:function(dir){commitBombAct({kind:'morse',dir});},
    bombMorseSubmit:function(){const now=Date.now();if(now-bombActLock<280)return;bombActLock=now;commitBombAct({kind:'morse',submit:true,idx:(bomb&&bomb.m6)?bomb.m6.idx:undefined});},
    bombSw:function(i){commitBombAct({kind:'sw',i});},
    bombSwSubmit:function(){const now=Date.now();if(now-bombActLock<280)return;bombActLock=now;commitBombAct({kind:'sw',submit:true,cur:(bomb&&bomb.m7)?bomb.m7.cur.slice():undefined});},
    bombValve:function(dir){commitBombAct({kind:'valve',dir});},
    bombValveSubmit:function(){const now=Date.now();if(now-bombActLock<280)return;bombActLock=now;commitBombAct({kind:'valve',submit:true,cur:(bomb&&bomb.m8)?bomb.m8.cur:undefined});},
    bombMem:function(pos){const now=Date.now();if(now-bombActLock<240)return;bombActLock=now;commitBombAct({kind:'mem',pos});},
    bombDial:function(col,dir){commitBombAct({kind:'dial',col,dir});},
    bombDialSubmit:function(){const now=Date.now();if(now-bombActLock<280)return;bombActLock=now;commitBombAct({kind:'dial',submit:true,idx:(bomb&&bomb.m10)?bomb.m10.idx.slice():undefined});},
    bombCool:function(){if(!bomb||bomb.status!=='playing'||bomb.coolUsed)return;commitBombAct({kind:'cool'});},
    bombGrid:function(cell){const now=Date.now();if(now-bombActLock<200)return;bombActLock=now;commitBombAct({kind:'grid',cell});},
    bombVolt:function(which,dir){commitBombAct({kind:'volt',which,dir});},
    bombVoltSubmit:function(){const now=Date.now();if(now-bombActLock<260)return;bombActLock=now;commitBombAct({kind:'volt',submit:true,curA:(bomb&&bomb.m12)?bomb.m12.curA:undefined,curB:(bomb&&bomb.m12)?bomb.m12.curB:undefined});},
    bombBio:function(code){const now=Date.now();if(now-bombActLock<200)return;bombActLock=now;commitBombAct({kind:'bio',code});},
    bombCore:function(){const now=Date.now();if(now-bombActLock<260)return;bombActLock=now;commitBombAct({kind:'core',sec:bomb?bomb.timeLeft:undefined});},
    bombWof:function(word){const now=Date.now();if(now-bombActLock<220)return;bombActLock=now;commitBombAct({kind:'wof',word});},

    /* 2. GİZLİ AJAN (40 MEKÂN • ELEME & TAHMİN MODU + ARAMA) */
    startSpy:function(){if(isHost)hostStartGame('spy');else send({type:'REQ_START',game:'spy'});},
    spySetMode:function(m){spyMode=m;renderMP();},
    spyFilter:function(q){
      spyQuery=String(q||'');
      const grid=document.getElementById('mp-spy-grid');if(!grid)return;
      const low=spyQuery.trim().toLocaleLowerCase('tr-TR');
      Array.from(grid.children).forEach(btn=>{
        btn.style.display=(!low||btn.textContent.toLocaleLowerCase('tr-TR').includes(low))?'':'none';
      });
    },
    spyJoker:function(){
      if(!spy||spy.jokerUsed)return;spy.jokerUsed=true;
      const wrongIdxs=SPY_LOCS.map((_,i)=>i).filter(i=>i!==spy.locIdx&&!spyLocalCrossed.includes(i)).sort(()=>Math.random()-0.5).slice(0,6);
      spyLocalCrossed.push(...wrongIdxs);send({type:'SPY_JOKER'});praise('🃏 6 yanlış mekân elendi!');renderMP();
    },
    spyClickLoc:function(idx,amSpy){
      if(!spy||spy.result)return;
      if(amSpy&&spyMode==='guess'){
        if(!confirm(`🎯 Casus Tahmini: "${SPY_LOCS[idx].n}" olarak kilitlemek istediğine emin misin?`))return;
        if(isHost)hostResolveSpyGuess(idx);else send({type:'REQ_SPY_GUESS',idx});
      }else{
        if(spyLocalCrossed.includes(idx))spyLocalCrossed=spyLocalCrossed.filter(x=>x!==idx);else spyLocalCrossed.push(idx);
        renderMP();
      }
    },
    spyCatch:function(){if(!spy||spy.result)return;if(!confirm("🚨 Casusun blöfünü yakaladığına emin misin?"))return;if(isHost)hostResolveSpyCatch();else send({type:'REQ_SPY_CATCH'});},

    /* 3. PİNOKYO & SENARYO */
    startPinokyo:function(mode){if(isHost)hostStartGame('pinokyo',{mode:mode||'scenario'});else send({type:'REQ_START',game:'pinokyo',opts:{mode:mode||'scenario'}});},
    pkBet:function(b){if(!pk)return;pk.bet=b;renderMP();},
    pkToggleLie:function(){if(!pk)return;pk.calledLie=!pk.calledLie;renderMP();},
    pkAnswer:function(i){if(!pk||pk.ansPick!==null)return;const act={kind:'ans',val:i};applyPkAction(act);send({type:'PK_ACT',act});renderMP();},
    pkGuess:function(i){if(!pk||pk.guessPick!==null)return;const act={kind:'guess',val:i,bet:pk.bet||1,calledLie:Boolean(pk.calledLie)};applyPkAction(act);send({type:'PK_ACT',act});renderMP();},
    pkNext:function(){if(!pk||!pk.revealed)return;if(isHost){const act={kind:'next',idx:pk.idx+1,ansIsHost:!pk.ansIsHost,isPinokyo:Math.random()<0.45};applyPkAction(act);send({type:'PK_ACT',act});renderMP();}else send({type:'REQ_PK_NEXT',curIdx:pk.idx});},
    pkSendScenario:function(){const now=Date.now();if(now-mpActLock<260)return;mpActLock=now;const inp=document.getElementById('pk-sc-inp');if(!inp||!inp.value.trim())return;const txt=inp.value.trim().slice(0,600);inp.value='';const act={kind:'scen',fromHost:isHost,txt};applyPkAction(act);send({type:'PK_ACT',act});renderMP();},
    pkVote:function(badge){if(!pk)return;const act={kind:'scVote',fromHost:isHost,badge};applyPkAction(act);send({type:'PK_ACT',act});renderMP();},
    pkNextScenario:function(rnd){if(!pk)return;if(isHost){const nxt=rnd?Math.floor(Math.random()*SCENARIOS.length):(pk.scIdx+1)%SCENARIOS.length;const act={kind:'nextScen',scIdx:nxt};applyPkAction(act);send({type:'PK_ACT',act});renderMP();}else send({type:'REQ_PK_NEXT_SCEN',rnd:Boolean(rnd),curScIdx:pk.scIdx});},

    /* 4. İKİ KELİME YASAK (40 KONU • 90 SN • AYNI KELİME ENGELİ) */
    startTaboo:function(){if(isHost)hostStartGame('taboo');else send({type:'REQ_START',game:'taboo'});},
    tbToggleWord:function(w){if(tabooLocalSel.includes(w))tabooLocalSel=tabooLocalSel.filter(x=>x!==w);else if(tabooLocalSel.length<2)tabooLocalSel.push(w);else{tabooLocalSel.shift();tabooLocalSel.push(w);}renderMP();},
    tbLockWords:function(){
      if(!taboo||taboo.phase!=='pick')return;
      const c1=((document.getElementById('tb-c1')||{}).value||'').trim(),c2=((document.getElementById('tb-c2')||{}).value||'').trim();
      let words=[];
      const addUniq=w=>{if(w&&words.length<2&&!words.some(x=>normAns(x)===normAns(w)))words.push(w);};
      addUniq(c1);addUniq(c2);
      tabooLocalSel.forEach(addUniq);
      if(words.length<2){praise('2 farklı yasak kelime seç veya yaz!');return;}
      tabooLocalSel=[];taboo.banned=words.slice(0,2);taboo.phase='play';taboo.timeLeft=90;
      send({type:'TABOO_SYNC',state:taboo});startTabooClock();renderMP();
    },
    tbCatch:function(idx){if(!taboo||taboo.phase!=='play')return;if(isHost)hostResolveTabooCatch(idx);else send({type:'REQ_TB_CATCH',idx});},

    /* 5. BİRLİKTE HİKÂYE YAZ */
    startStory:function(maxTurns,tIdx){const opts={maxTurns:maxTurns||12};if(typeof tIdx==='number')opts.tIdx=tIdx;if(isHost)hostStartGame('story',opts);else send({type:'REQ_START',game:'story',opts});},
    storySend:function(){
      const now=Date.now();if(now-mpActLock<260)return;mpActLock=now;
      if(!story||story.done)return;if(!((isHost&&story.turnIsHost)||(!isHost&&!story.turnIsHost)))return;
      const inp=document.getElementById('st-inp');if(!inp||inp.value.trim().replace(/[.,!?;:\s]/g,'').length<3){praise('En az 3 harfli anlamlı bir cümle yaz!');return;}
      const txt=inp.value.trim().slice(0,400);inp.value='';
      const act={kind:'add',turn:story.lines.length,fromHost:isHost,txt,clueOut:pickClueWord(txt)};
      applyStoryAction(act);send({type:'STORY_ACT',act});renderMP();
    },
    storyFinish:function(){if(!story||story.done||story.lines.length<4)return;if(!confirm('📖 Hikâyeyi şimdi bitirip okumak istiyor musunuz?'))return;const act={kind:'finish'};applyStoryAction(act);send({type:'STORY_ACT',act});renderMP();},
    storyExtend:function(){if(!story||!story.done)return;const act={kind:'extend',newMax:Math.min(30,story.maxTurns+4)};applyStoryAction(act);send({type:'STORY_ACT',act});renderMP();},
    storyCopy:function(){
      if(!story||!story.lines.length)return;
      const txt=`${story.theme}\n\n`+story.lines.map((l,i)=>`${i+1}. ${(isHost===l.fromHost?myName:otherName)}: ${l.txt}`).join('\n');
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(()=>praise('📋 Hikâye panoya kopyalandı!')).catch(()=>{});}
      else{try{const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();praise('📋 Hikâye panoya kopyalandı!');}catch(e){}}
    },

    /* 6. BLÖF BİLGİ YARIŞMASI */
    startFibbage:function(){if(isHost)hostStartGame('fibbage');else send({type:'REQ_START',game:'fibbage'});},
    fbSendBluff:function(){
      const now=Date.now();if(now-mpActLock<260)return;mpActLock=now;
      if(!fb||fb.phase!=='bluff'||(isHost?fb.b1:fb.b2))return;
      const inp=document.getElementById('fb-inp');if(!inp||!inp.value.trim()){praise('Önce bir yalan cevap yaz!');return;}
      const txt=inp.value.trim().slice(0,90);
      if(normAns(txt)===normAns(FIBBAGE_QS[fb.qIdx][1])){praise('😱 Gerçek cevabı yazdın! Şimdi yalan bir cevap uydur!');return;}
      inp.value='';const act={kind:'bluff',fromHost:isHost,txt};applyFbAction(act);send({type:'FB_ACT',act});renderMP();
    },
    fbVote:function(optId){const now=Date.now();if(now-mpActLock<260)return;mpActLock=now;if(!fb||fb.phase!=='vote'||(isHost?fb.v1:fb.v2))return;if(optId===(isHost?'h':'g')){praise('Kendi yalanına oy veremezsin! 😂');return;}const act={kind:'vote',fromHost:isHost,optId};applyFbAction(act);send({type:'FB_ACT',act});renderMP();},
    fbNext:function(){if(!fb||fb.phase!=='reveal')return;if(isHost){const act={kind:'next',step:fb.step+1};applyFbAction(act);send({type:'FB_ACT',act});renderMP();}else send({type:'REQ_FB_NEXT',curStep:fb.step});},

    /* 7. MANCINIK */
    startCatapult:function(){if(isHost)hostStartGame('catapult');else send({type:'REQ_START',game:'catapult'});},
    catSend:function(){
      const now=Date.now();if(now-catActLock<220)return;catActLock=now;
      if(!cat||cat.done)return;if(!((isHost&&cat.turnIsHost)||(!isHost&&!cat.turnIsHost)))return;
      const inp=document.getElementById('cat-inp');const w=inp?inp.value.trim().slice(0,40):'';
      if(w.length<2){praise('En az 2 harfli bir kelime yaz!');return;}
      if(cat.words.some(x=>normAns(x.w)===normAns(w))){praise('⚠️ Bu kelime zaten söylendi! Başka bir şey yaz!');return;}
      inp.value='';
      const act={kind:'word',fromHost:isHost,word:w};
      applyCatAction(act);if(isHost)send({type:'CAT_SYNC',state:cat});else send({type:'CAT_ACT',act});renderMP();
    },
    catReject:function(){
      const now=Date.now();if(now-catActLock<350)return;catActLock=now;
      if(!cat||cat.done||!cat.words.length||cat.words[cat.words.length-1].fromHost===isHost)return;
      const act={kind:'reject'};applyCatAction(act);if(isHost)send({type:'CAT_SYNC',state:cat});else send({type:'CAT_ACT',act});renderMP();
    },

    /* 8. MULTIPLAYER WORDLE (MOBİL DOSTU SANAL KLAVYE + TEKRAR KONTROLÜ) */
    startWordle:function(){if(isHost)hostStartGame('wordle');else send({type:'REQ_START',game:'wordle'});},
    wdKey:function(ch){const inp=document.getElementById('wd-inp');if(inp&&inp.value.length<5)inp.value+=ch;},
    wdBack:function(){const inp=document.getElementById('wd-inp');if(inp&&inp.value.length>0)inp.value=inp.value.slice(0,-1);},
    wdGuess:function(){
      const now=Date.now();if(now-mpActLock<240)return;mpActLock=now;
      if(!wd||wd.winner)return;
      const myDone=isHost?wd.d1:wd.d2,myG=isHost?wd.g1:wd.g2;
      if(myDone)return;
      const inp=document.getElementById('wd-inp');const w=inp?trUp(inp.value.trim()):'';
      if(!/^[A-ZÇĞİÖŞÜ]{5}$/.test(w)){praise('Boşluksuz, sadece harflerden oluşan 5 harfli Türkçe kelime yaz!');return;}
      if(myG.some(x=>x.w===w)){praise('⚠️ Bu kelimeyi zaten denedin!');return;}
      inp.value='';
      const act={kind:'guess',fromHost:isHost,word:w};
      applyWdAction(act);if(isHost&&(wd.winner||(wd.d1&&wd.d2)))send({type:'WD_SYNC',state:wd});else send({type:'WD_ACT',act});renderMP();
    },

    /* 9. TELEPATİ */
    startTelepathy:function(){if(isHost)hostStartGame('telepathy');else send({type:'REQ_START',game:'telepathy'});},
    teleSend:function(){
      const now=Date.now();if(now-mpActLock<260)return;mpActLock=now;
      if(!tele||tele.revealed||(isHost?tele.a1:tele.a2))return;
      const inp=document.getElementById('tele-inp');const txt=inp?inp.value.trim().slice(0,40):'';
      if(!txt){praise('Bir kelime yaz!');return;}
      inp.value='';const act={kind:'ans',fromHost:isHost,txt};applyTeleAction(act);send({type:'TELE_ACT',act});renderMP();
    },
    teleClose:function(){if(!tele||!tele.revealed||tele.matched||tele.closeUsed)return;const act={kind:'close'};applyTeleAction(act);send({type:'TELE_ACT',act});renderMP();},
    teleNext:function(){if(!tele||!tele.revealed)return;if(isHost){const act={kind:'next',idx:(tele.idx+1)%TELEPATHY_PROMPTS.length};applyTeleAction(act);send({type:'TELE_ACT',act});renderMP();}else send({type:'REQ_TELE_NEXT',curIdx:tele.idx});},

    /* 10. KİM DAHA YAKIN */
    startClosest:function(){if(isHost)hostStartGame('closest');else send({type:'REQ_START',game:'closest'});},
    clsSend:function(){
      const now=Date.now();if(now-mpActLock<260)return;mpActLock=now;
      if(!cls||cls.revealed||(isHost?cls.g1!==null:cls.g2!==null))return;
      const inp=document.getElementById('cls-inp');const val=Number(inp?inp.value:'');
      if(!inp||inp.value===''||!Number.isFinite(val)||Math.abs(val)>1e12){praise('Geçerli bir sayı yaz!');return;}
      inp.value='';const act={kind:'ans',fromHost:isHost,val};applyClsAction(act);send({type:'CLS_ACT',act});renderMP();
    },
    clsNext:function(){if(!cls||!cls.revealed)return;if(isHost){const act={kind:'next',idx:(cls.idx+1)%CLOSEST_QS.length};applyClsAction(act);send({type:'CLS_ACT',act});renderMP();}else send({type:'REQ_CLS_NEXT',curIdx:cls.idx});}
  };

  /* ==========================================================================
     BÖLÜM 2: DEDEKTİFLİK (ek.js / EK1) — GECE YARISI SAAT + XSS + FİLTRE
     ========================================================================== */
  let savedClashQuery='';
  function timeToSortKey(tStr,hasEvening){
    const m=/^(\d{1,2}):(\d{2})/.exec(String(tStr||'').trim());
    if(!m)return 9999;let h=parseInt(m[1],10),min=parseInt(m[2],10);
    if(hasEvening&&h<6)h+=24;return h*60+min;
  }
  function patchDetective(){
    if(!window.EK1||window.EK1.__MP5_PATCHED__)return;
    window.EK1.__MP5_PATCHED__=true;
    const origAccuse=window.EK1.accuse;
    if(typeof origAccuse==='function'){window.EK1.accuse=function(){if(!confirm("⚖️ Bu kişiyi GERÇEK SUÇLU olarak ilan etmek istediğine emin misin?"))return;return origAccuse.apply(this,arguments);};}
    const origSaveNotes=window.EK1.saveNotes;
    if(typeof origSaveNotes==='function'){window.EK1.saveNotes=function(val){return origSaveNotes.call(this,String(val||'').replace(/<\/textarea/gi,'< /textarea'));};}
    const ekRoot=document.getElementById('ek1-root');
    if(ekRoot){
      new MutationObserver(()=>{
        const story=ekRoot.querySelector('.d4-story');
        if(story&&!story.dataset.mp5Clean){
          story.dataset.mp5Clean='1';
          story.textContent=story.textContent.replace(/8 kişiden biri/g,'10 kişiden biri').replace(/8 kişi vardı/g,'10 kişi vardı').replace(/8 kişi \(/g,'10 kişi (').replace(/8 tanığı/g,'10 tanığı').replace(/5 resmi belgeyi/g,'8 resmi belgeyi').replace(/5 belgeyi/g,'8 belgeyi');
        }
        const sol=ekRoot.querySelector('.d4-sol');
        if(sol&&!sol.dataset.mp5Clean){sol.dataset.mp5Clean='1';sol.textContent=sol.textContent.replace(/DİĞER 7 TANIK NEDEN SUÇSUZDU\?/g,'DİĞER TANIKLAR NEDEN SUÇSUZDU?');}
        const rows=Array.from(ekRoot.querySelectorAll('.d4-tl-row'));
        if(rows.length>1){
          const parent=rows[0].parentNode;
          if(parent&&!parent.dataset.mp5Sorted){
            const times=rows.map(r=>(r.querySelector('.d4-tl-time')||{}).textContent||'');
            if(times.some(t=>/^(1[89]|2[0-3]):/.test(t))&&times.some(t=>/^0[0-5]:/.test(t))){
              parent.dataset.mp5Sorted='1';
              rows.sort((a,b)=>timeToSortKey((a.querySelector('.d4-tl-time')||{}).textContent,true)-timeToSortKey((b.querySelector('.d4-tl-time')||{}).textContent,true));
              rows.forEach(r=>parent.appendChild(r));
            }
          }
        }
        const cgrid=ekRoot.querySelector('.d4-cgrid');
        if(cgrid&&!document.getElementById('mp-clash-search')){
          const inp=document.createElement('input');
          inp.id='mp-clash-search';inp.className='mp-clash-filter';inp.value=savedClashQuery;
          inp.placeholder='🔍 Tanık adı veya saatle filtrele (ör: Nermin, 21:09, asansör)...';
          const doFilter=()=>{const q=savedClashQuery.trim().toLocaleLowerCase('tr-TR');cgrid.querySelectorAll('.d4-ccard').forEach(card=>{card.style.display=(!q||card.textContent.toLocaleLowerCase('tr-TR').includes(q))?'':'none';});};
          inp.oninput=function(){savedClashQuery=this.value;doFilter();};
          cgrid.parentNode.insertBefore(inp,cgrid);if(savedClashQuery)doFilter();
        }
      }).observe(ekRoot,{childList:true,subtree:true});
    }
  }

  /* ==========================================================================
     BÖLÜM 3: 3D MİMARLIK (ARCH4) & HAYDAY (HD3) GÜVENLİK YAMALARI
     ========================================================================== */
  let stairLockUntil=0;
  function patchArchAndHayDay(){
    if(window.ARCH4&&!window.ARCH4.__MP5_GUARDED__){
      window.ARCH4.__MP5_GUARDED__=true;
      const origWalk=window.ARCH4.walkStairs;
      if(typeof origWalk==='function'){window.ARCH4.walkStairs=function(){const now=Date.now();if(now<stairLockUntil)return;stairLockUntil=now+1100;return origWalk.apply(this,arguments);};}
      const origPNG=window.ARCH4.exportPNG;
      if(typeof origPNG==='function'){window.ARCH4.exportPNG=function(){try{return origPNG.apply(this,arguments);}catch(e){praise("⚠️ 3D ekran hazır değil; önce bir ev projesi aç!");}};}
    }
    if(!window.__MP6_ARCH_KEY__){
      window.__MP6_ARCH_KEY__=true;
      document.addEventListener('keydown',function(e){
        const v=document.getElementById('view-arch4');if(!v||v.classList.contains('hidden'))return;
        const tag=document.activeElement&&document.activeElement.tagName;
        if(tag==='INPUT'||tag==='TEXTAREA')e.stopImmediatePropagation();
      },true);
    }
    const arRoot=document.getElementById('ar4-root');
    if(arRoot&&!arRoot.__mp6Obs){
      arRoot.__mp6Obs=true;
      new MutationObserver(()=>{
        const cv=arRoot.querySelector('#a3-vp canvas');
        if(cv&&!cv.__mp5CtxGuard){
          cv.__mp5CtxGuard=true;
          cv.addEventListener('webglcontextlost',e=>{
            e.preventDefault();const vp=document.getElementById('a3-vp');
            if(vp&&!vp.querySelector('.mp-3d-recover')){
              const ov=document.createElement('div');ov.className='mp-3d-recover';
              ov.innerHTML=`<div style="font-size:2rem">🔄</div><strong>3D Grafik Belleği Yenileniyor</strong><button type="button" class="a3-btn gold" onclick="this.parentNode.remove();ARCH4.open()">✨ 3D Sahneyi Geri Getir</button>`;
              vp.appendChild(ov);
            }
          },false);
        }
      }).observe(arRoot,{childList:true,subtree:true});
    }
    /* P3FIX artık sayfa yenilemeden canlı çalışır */
  }


  /* ==========================================================================
     BÖLÜM 3.5: TÜM SİTE BUG-FIX & PERFORMANS KALKANI (2048 • SIMON • MÜZİK • VISIBILITY)
     ========================================================================== */
  function patchAllOtherGames(){
    if(window.__MP8_SITE_PATCHED__)return;
    window.__MP8_SITE_PATCHED__=true;

    /* 1. Simon (ekstra.js): Eski flaş zamanlayıcıları temizlemeden yeniden başlamayı önle */
    if(typeof window.startSimon==='function'&&!window.startSimon.__mp8){
      const origStartSimon=window.startSimon;
      const wrapped=function(){
        if(typeof window.showSimonMenu==='function'){try{window.showSimonMenu();}catch(e){}}
        return origStartSimon.apply(this,arguments);
      };
      wrapped.__mp8=true;window.startSimon=wrapped;
    }

    /* 2. Birthday Glam 2048 (index.html): Tahta dolup hamle kalmayınca kilitlenmeyi çöz */
    if(typeof window.move2048==='function'&&!window.move2048.__mp8){
      const origMove2048=window.move2048;
      const wrapped2048=function(dir){
        const r=origMove2048.apply(this,arguments);
        try{
          const grid=document.getElementById('g2048-grid');
          const rew=document.getElementById('g2048-reward');
          if(grid&&rew&&grid.children.length===16){
            const vals=Array.from(grid.children).map(c=>{const d=c.querySelector('div:last-child');return d?Number(d.textContent)||0:0;});
            const hasEmpty=vals.some(v=>v===0);
            let canMerge=false;
            if(!hasEmpty){
              for(let i=0;i<4&&!canMerge;i++)for(let j=0;j<4&&!canMerge;j++){
                const v=vals[i*4+j];
                if((j<3&&vals[i*4+j+1]===v)||(i<3&&vals[(i+1)*4+j]===v))canMerge=true;
              }
              if(!canMerge&&!rew.innerHTML.includes('Hamle kalmadı')){
                rew.innerHTML=`<div class="fact-box" style="text-align:center">💖 Hamle kalmadı! Harika oynadın!<br><button class="sec-btn" style="margin-top:8px" onclick="init2048()">🔄 Yeni 2048 Başlat</button></div>`;
              }
            }
          }
        }catch(e){}
        return r;
      };
      wrapped2048.__mp8=true;window.move2048=wrapped2048;
    }

    /* 3. Fotoğraf & MP3 Blob URL Bellek Sızıntısı Önleme */
    let lastNenaUrl='',lastPuzUrl='';
    if(typeof window.loadLocalNena==='function'&&!window.loadLocalNena.__mp8){
      const origNena=window.loadLocalNena;
      const wNena=function(inp){
        const r=origNena.apply(this,arguments);
        try{
          const na=document.getElementById('nenaAudio');
          if(lastNenaUrl&&na&&na.src!==lastNenaUrl)URL.revokeObjectURL(lastNenaUrl);
          if(na&&na.src&&na.src.startsWith('blob:'))lastNenaUrl=na.src;
        }catch(e){}
        return r;
      };
      wNena.__mp8=true;window.loadLocalNena=wNena;
    }
    if(typeof window.loadPuzzlePhoto==='function'&&!window.loadPuzzlePhoto.__mp8){
      const origPuz=window.loadPuzzlePhoto;
      const wPuz=function(inp){
        const prev=lastPuzUrl;
        const r=origPuz.apply(this,arguments);
        try{
          const tile=document.querySelector('#puz-grid .puz-tile:not(.empty)');
          const bg=tile?tile.style.backgroundImage:'';
          const m=/blob:[^'")]+/.exec(bg);
          if(m){if(prev&&prev!==m[0])URL.revokeObjectURL(prev);lastPuzUrl=m[0];}
        }catch(e){}
        return r;
      };
      wPuz.__mp8=true;window.loadPuzzlePhoto=wPuz;
    }

    /* 4. Doğum Günü Müziği AudioContext Askıda Kalma (Suspended) Koruması */
    if(typeof window.toggleMusic==='function'&&!window.toggleMusic.__mp8){
      const origTM=window.toggleMusic;
      const wTM=function(){
        try{if(mpAudioCtx&&mpAudioCtx.state==='suspended')mpAudioCtx.resume();}catch(e){}
        return origTM.apply(this,arguments);
      };
      wTM.__mp8=true;window.toggleMusic=wTM;
    }

    /* 5. Telefon Uyku / Sekme Dönüşünde Online Oda Otomatik Senkronizasyon & Ping */
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden)return;
      if(isConnected()){
        send({type:'PING',t:Date.now()});
        if(isHost&&activeGame!=='menu'){pushFullSync();restartActiveClockIfHost();}
        else if(!isHost&&activeGame!=='menu'){send({type:'REQ_FULL_SYNC'});}
      }
    });
    window.addEventListener('online',()=>{
      if(peer&&peer.disconnected&&!peer.destroyed)try{peer.reconnect();}catch(e){}
      if(isConnected()){send({type:'PING',t:Date.now()});if(!isHost)send({type:'REQ_FULL_SYNC'});}
    });
  }

  /* ==========================================================================
     BÖLÜM 4: MERKEZİ EKRAN GEÇİŞİ & ARKA PLAN SAYAÇ TEMİZLİĞİ
     ========================================================================== */
  const _chainOpen=window.openGame,_chainGoHub=window.goHub;
  function stopAllMiniAndModals(){
    if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    document.querySelectorAll('.r70-modal-bg, .hd-modal-bg, #ek-modal-bg, #mp-modal-bg').forEach(m=>m.remove());
    if(window.MP1&&window.MP1.stopTimers)window.MP1.stopTimers();
    try{if(window.ARCH4&&typeof window.ARCH4.stop3DLoop==='function')window.ARCH4.stop3DLoop();}catch(e){}
    [['view-simon','showSimonMenu'],['view-whack','showWhackMenu'],['view-cafe','showCafeMenu'],['view-math','showMathMenu']].forEach(([vid,fn])=>{
      try{const el=document.getElementById(vid);if(el&&!el.classList.contains('hidden')&&typeof window[fn]==='function')window[fn]();}catch(e){}
    });
  }
  window.openGame=function(n){
    stopAllMiniAndModals();
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>s.classList.add('hidden'));
    if(n==='multi1'){
      const el=document.getElementById('view-multi1');if(el)el.classList.remove('hidden');
      const hb=document.getElementById('homeBtn');if(hb)hb.classList.remove('hidden');
      window.scrollTo(0,0);window.MP1.open();return;
    }
    if(typeof _chainOpen==='function'){try{_chainOpen(n);}catch(e){console.warn('[MultiPatch v5 openGame]',e);}}
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>{if(s.id==='view-'+n)s.classList.remove('hidden');else s.classList.add('hidden');});
    const hb=document.getElementById('homeBtn');if(hb)hb.classList.toggle('hidden',n==='contract'||n==='hub');
    window.scrollTo(0,0);
  };
  window.goHub=function(){
    const c=document.getElementById('view-contract');if(c&&!c.classList.contains('hidden'))return;
    stopAllMiniAndModals();
    if(typeof _chainGoHub==='function'){try{_chainGoHub();}catch(e){console.warn('[MultiPatch v5 goHub]',e);}}
    document.querySelectorAll('.container > section, #app-views > section').forEach(s=>{if(s.id==='view-hub')s.classList.remove('hidden');else s.classList.add('hidden');});
    const hb=document.getElementById('homeBtn');if(hb)hb.classList.add('hidden');
    window.scrollTo(0,0);
  };

  /* İki kişi de sayfadan çıkarsa oda/kod otomatik temizlenir */
  window.addEventListener('pagehide',()=>{
    try{if(isConnected())send({type:'CHAT',txt:'(Odadan ayrıldı)'});}catch(e){}
    try{cleanupPeer();}catch(e){}
  });

  function initMultiPatch(){polishHubCard();patchDetective();patchArchAndHayDay();patchAllOtherGames();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMultiPatch);
  else initMultiPatch();
  setTimeout(initMultiPatch,300);
})();

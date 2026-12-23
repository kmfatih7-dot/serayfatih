/* =========================================================
   SERAYLAND v6.0 — THE STUDIO EDITION (Master World Data)
   2-Story 24m×18m Villa, 52+ 3D Furniture & Decor, 8 Floors,
   8 Wall Paints, 3 Room Presets, Careers, Cooking, Greenhouse,
   Quests, Wardrobe, 18 NPCs, 12 Life Events, 16 Quiz Qs, 4 Pets
   ========================================================= */
window.SERAY_DATA = (() => {

  const ZONES = [
    {
      id: 'home', name: 'Beylikdüzü Mahalle & 2 Katlı Villamız', short: '🏡 Mahalle', icon: '🏡',
      desc: '24×18m 2 katlı mimari villanız, kış bahçesi serası, havuzlu arka bahçe, 5 farklı komşu evi, 34BZ Metrobüs ve Marmara.',
      mapPos: { x: 20, y: 54 }, skyDay: '#87ceeb', skySunset: '#e08e6d', skyNight: '#0c162d'
    },
    {
      id: 'school', name: 'Beylikdüzü İlkokulu & Akademi', short: '🏫 Okul', icon: '🏫',
      desc: 'Çocuğunuzu okula bırakın, öğretmenlerle görüşün, karne notlarını ve sanat/spor gelişimini takip edin.',
      mapPos: { x: 36, y: 28 }, skyDay: '#8cd3ec', skySunset: '#df9174', skyNight: '#111b33'
    },
    {
      id: 'market', name: 'İstanbul Süpermarket & Yılbaşı Çarşısı', short: '🛒 Market', icon: '🛒',
      desc: 'Yemek malzemeleri, yılbaşı ikramları, komşu hediyeleri ve özel lezzetler alın; esnafla sohbet edin.',
      mapPos: { x: 54, y: 44 }, skyDay: '#94d6e8', skySunset: '#e29876', skyNight: '#121c34'
    },
    {
      id: 'work', name: 'Teknopark & Doğa–Selin Kış Kafesi', short: '🏢 İş & Kafe', icon: '🏢',
      desc: 'Fatih’in Teknopark ofisi ve Doğa’nın Selin ile işlettiği Kış Kafesi. Terfi alın, vardiya yapın, ekip içi sosyalleşin.',
      mapPos: { x: 68, y: 28 }, skyDay: '#7fbce0', skySunset: '#d88b6e', skyNight: '#0e172c'
    },
    {
      id: 'coast', name: 'Bakırköy Sahil & Yılbaşı Meydanı', short: '🌊 Sahil', icon: '🌊',
      desc: 'Marmara kıyısında kar yağarken yürüyüş, kestaneci, sokak müzisyeni, dev yılbaşı ağacı ve romantik buluşmalar.',
      mapPos: { x: 80, y: 68 }, skyDay: '#74c0e8', skySunset: '#e6886c', skyNight: '#0a1428'
    }
  ];

  const FLOOR_THEMES = [
    { id: 'oak', name: 'Sıcak Meşe Parke', c1: '#c89b6e', c2: '#a6784e', pat: 'plank', price: 0 },
    { id: 'herringbone', name: 'Balıksırtı Lüks Parke', c1: '#c6935f', c2: '#9a6b3d', pat: 'herringbone', price: 1400 },
    { id: 'walnut', name: 'Koyu Ceviz Parke', c1: '#754c2e', c2: '#51321c', pat: 'plank', price: 900 },
    { id: 'marble', name: 'Calacatta Mermer', c1: '#f4f6f9', c2: '#cbd5e1', pat: 'marble', price: 1600 },
    { id: 'terrazzo', name: 'İtalyan Terrazzo', c1: '#f3eee8', c2: '#d6cdc2', pat: 'terrazzo', price: 1200 },
    { id: 'checker', name: 'Klasik Bistro Karo', c1: '#f8fafc', c2: '#334155', pat: 'check', price: 1000 },
    { id: 'cream', name: 'Krem Dokuma Halı', c1: '#f2e8dc', c2: '#dfd0be', pat: 'weave', price: 950 },
    { id: 'stone', name: 'Doğal Kayrak Taşı', c1: '#94a3b8', c2: '#64748b', pat: 'stone', price: 1100 },
  ];

  const WALL_THEMES = [
    { id: 'warm_cream', name: 'Sıcak Krem Sıva', c1: '#f5efe6', c2: '#e6dac8', pat: 'plaster', price: 0 },
    { id: 'sage', name: 'Adaçayı Yeşili', c1: '#cfe0d1', c2: '#b2cab5', pat: 'plaster', price: 650 },
    { id: 'terracotta', name: 'Sıcak Terracotta', c1: '#e0a48a', c2: '#c9866a', pat: 'plaster', price: 750 },
    { id: 'navy', name: 'Gece Laciverti', c1: '#233554', c2: '#1a2842', pat: 'plaster', price: 850 },
    { id: 'brick', name: 'Beyaz Loft Tuğla', c1: '#ede9e3', c2: '#dcd5cb', pat: 'brick', price: 1100 },
    { id: 'wood_slat', name: 'Akustik Ahşap Lambri', c1: '#b07d50', c2: '#6f4826', pat: 'slat', price: 1350 },
    { id: 'blush', name: 'Pastel Gül & Pudra', c1: '#f5dce4', c2: '#e7c1ce', pat: 'plaster', price: 700 },
    { id: 'marble_wall', name: 'Mermer Panel', c1: '#f1f5f9', c2: '#94a3b8', pat: 'marble', price: 1450 },
  ];

  const COLOR_SWATCHES = [
    '#991b1b', '#1e3a8a', '#065f46', '#92400e', '#475569', '#db2777',
    '#d97706', '#f8fafc', '#1e293b', '#7c3aed', '#0f766e', '#be123c'
  ];

  // 52 Yüksek Detaylı 3D Mobilya & Dekorasyon Kataloğu
  const FURNITURE = [
    // SALON (12)
    { id: 'lsofa', cat: 'salon', name: 'L Köşe Koltuk', icon: '🛋️', price: 2400, col: '#991b1b', deco: 18, action: 'relax', label: 'Koltukta Dinlen (+Enerji, +Eğlence)' },
    { id: 'chester', cat: 'salon', name: 'Chester Kanepe', icon: '🛋️', price: 2900, col: '#065f46', deco: 22, action: 'relax', label: 'Chester’da Keyif Yap' },
    { id: 'armchair', cat: 'salon', name: 'Berjer & Puf', icon: '🪑', price: 1100, col: '#d97706', deco: 10, action: 'relax', label: 'Kitap Oku & Dinlen' },
    { id: 'ctable', cat: 'salon', name: 'Mermer Orta Sehpa', icon: '🪵', price: 850, col: '#f8fafc', deco: 8, action: 'none' },
    { id: 'tvunit', cat: 'salon', name: 'Sinema TV Ünitesi', icon: '📺', price: 3200, col: '#1e293b', deco: 24, action: 'cinema', label: 'Canlı Ekran Paylaşımı Sinemasını Aç' },
    { id: 'fire', cat: 'salon', name: 'Taş Şömine (Canlı Alev)', icon: '🔥', price: 3800, col: '#64748b', deco: 30, action: 'warm', label: 'Şömine Başında Isın (+Mutluluk)' },
    { id: 'books', cat: 'salon', name: 'Dev Kütüphane', icon: '📚', price: 1800, col: '#78350f', deco: 16, action: 'study', label: 'Kitap Oku (+Eğlence, +XP)' },
    { id: 'piano', cat: 'salon', name: 'Kuyruklu Piyano', icon: '🎹', price: 4900, col: '#111827', deco: 35, action: 'piano', label: 'Piyano Ritim Oyununu Başlat!' },
    { id: 'rug', cat: 'salon', name: 'Büyük Salon Halısı', icon: '🧶', price: 950, col: '#991b1b', deco: 12, action: 'none' },
    { id: 'lamp', cat: 'salon', name: 'Sıcak Lambader', icon: '💡', price: 650, col: '#fde047', deco: 8, action: 'none' },
    { id: 'plant', cat: 'salon', name: 'Devetabanı Saksı Bitkisi', icon: '🪴', price: 550, col: '#15803d', deco: 10, action: 'none' },
    { id: 'artframe', cat: 'salon', name: 'Modern Şövale & Tablo', icon: '🖼️', price: 1250, col: '#db2777', deco: 16, action: 'study', label: 'Resim Yap & İlham Al (+Eğlence)' },

    // MUTFAK (8)
    { id: 'kitchen', cat: 'mutfak', name: 'Modern Mutfak Tezgahı', icon: '🍳', price: 3400, col: '#f8fafc', deco: 25, action: 'cook', label: 'Mutfak Tarif Defterini Aç!' },
    { id: 'island', cat: 'mutfak', name: 'Mutfak Adası & Tabure', icon: '🥂', price: 2600, col: '#334155', deco: 20, action: 'cook', label: 'Tezgahta Yemek Hazırla' },
    { id: 'dining', cat: 'mutfak', name: '6 Kişilik Yemek Masası', icon: '🍽️', price: 2400, col: '#78350f', deco: 20, action: 'eat', label: 'Ailece Sofraya Otur (+Tokluk, +İlişki)' },
    { id: 'fridge', cat: 'mutfak', name: 'Çift Kapılı Buzdolabı', icon: '🧊', price: 2200, col: '#e2e8f0', deco: 14, action: 'eat', label: 'Buzdolabından Atıştır' },
    { id: 'coffee', cat: 'mutfak', name: 'Espresso & Barista Köşesi', icon: '☕', price: 1650, col: '#92400e', deco: 15, action: 'coffee', label: 'Sıcak Kahve / Çay İç (+Enerji)' },
    { id: 'winebar', cat: 'mutfak', name: 'İçecek & Kahve Vitrin', icon: '🍷', price: 1900, col: '#451a03', deco: 16, action: 'coffee', label: 'Özel İçecek Hazırla (+Mutluluk)' },
    { id: 'dishcab', cat: 'mutfak', name: 'Camlı Mutfak Büfesi', icon: '🍽️', price: 1550, col: '#f8fafc', deco: 14, action: 'none' },
    { id: 'breakfast', cat: 'mutfak', name: 'Bistro Kahvaltı Masası', icon: '🥐', price: 1400, col: '#d97706', deco: 13, action: 'eat', label: 'Sıcak Kahvaltı Yap' },

    // YATAK & OFİS (9)
    { id: 'bed', cat: 'yatak', name: 'King Size Çift Yatak', icon: '🛏️', price: 2900, col: '#1e3a8a', deco: 24, action: 'sleep', label: 'Dinlen & Uyu (+100 Enerji)' },
    { id: 'canopybed', cat: 'yatak', name: 'Cibinlikli Lüks Yatak', icon: '👑', price: 4200, col: '#be123c', deco: 32, action: 'sleep', label: 'Lüks Uyku (+100 Enerji, +Aşk)' },
    { id: 'nightstand', cat: 'yatak', name: 'Abajurlu Komodin', icon: '🕯️', price: 650, col: '#92400e', deco: 7, action: 'none' },
    { id: 'wardrobe', cat: 'yatak', name: 'Aynalı Giyinme Dolabı', icon: '👗', price: 2100, col: '#f8fafc', deco: 16, action: 'wardrobe', label: 'Gardırop & Kıyafet Değiştir!' },
    { id: 'vanity', cat: 'yatak', name: 'Işıklı Makyaj Masası', icon: '💄', price: 1850, col: '#fce7f3', deco: 16, action: 'groom', label: 'Hazırlan (+Hijyen, +Mutluluk)' },
    { id: 'pc', cat: 'yatak', name: 'İkili Gaming & Teknopark PC', icon: '💻', price: 3600, col: '#1e293b', deco: 26, action: 'work', label: 'Evden Proje Yap (+₺950 & Kariyer XP)' },
    { id: 'archdesk', cat: 'yatak', name: 'Doğa’nın Mimari Çizim Masası', icon: '📐', price: 2300, col: '#d97706', deco: 20, action: 'work', label: 'Tasarım Çiz (+₺850 & XP)' },
    { id: 'treadmill', cat: 'yatak', name: 'Koşu Bandı & Fitness', icon: '🏃', price: 2500, col: '#334155', deco: 15, action: 'fitness', label: 'Spor Yap (+Mutluluk, +XP)' },
    { id: 'mirror', cat: 'yatak', name: 'Boy Aynası (Altın Çerçeve)', icon: '🪞', price: 850, col: '#f59e0b', deco: 10, action: 'wardrobe', label: 'Stilini Değiştir' },

    // BANYO (5)
    { id: 'tub', cat: 'banyo', name: 'Lüks Köpüklü Küvet', icon: '🛁', price: 2600, col: '#f8fafc', deco: 20, action: 'bath', label: 'Sıcak Köpük Banyosu (+Hijyen, +Mutluluk)' },
    { id: 'jacuzzi', cat: 'banyo', name: 'Işıklı Spa Jakuzi', icon: '🫧', price: 4800, col: '#0ea5e9', deco: 34, action: 'bath', label: 'Romantik Spa Keyfi (+Hijyen, +Aşk)' },
    { id: 'sink', cat: 'banyo', name: 'Çift Lavabo & LED Ayna', icon: '🪥', price: 1450, col: '#f1f5f9', deco: 12, action: 'bath', label: 'El Yüz Yıka (+Hijyen)' },
    { id: 'shower', cat: 'banyo', name: 'Cam Duşakabin', icon: '🚿', price: 1900, col: '#bae6fd', deco: 14, action: 'bath', label: 'Hızlı Sıcak Duş (+100 Hijyen)' },
    { id: 'laundry', cat: 'banyo', name: 'Çamaşır & Kurutma Ünitesi', icon: '🧺', price: 1600, col: '#e2e8f0', deco: 10, action: 'none' },

    // ÇOCUK ODASI (6)
    { id: 'crib', cat: 'cocuk', name: 'Bebek Beşiği', icon: '🍼', price: 1200, col: '#fce7f3', deco: 12, action: 'family', label: 'Aile & Çocuk Menüsünü Aç' },
    { id: 'kidsbed', cat: 'cocuk', name: 'Çocuk Yatağı', icon: '🧸', price: 1650, col: '#38bdf8', deco: 14, action: 'family', label: 'Çocukla İlgilen' },
    { id: 'kidsdesk', cat: 'cocuk', name: 'Çocuk Çalışma Masası', icon: '📐', price: 1350, col: '#f59e0b', deco: 12, action: 'homework', label: 'Çocuğun Ödevine Yardım Et (+Okul Notu)' },
    { id: 'toys', cat: 'cocuk', name: 'Oyuncak & Lego Köşesi', icon: '🚂', price: 900, col: '#ec4899', deco: 11, action: 'family', label: 'Çocukla Oyun Oyna' },
    { id: 'teepee', cat: 'cocuk', name: 'Işıklı Oyun Çadırı', icon: '⛺', price: 1150, col: '#f59e0b', deco: 14, action: 'family', label: 'Çadırda Masal Anlat' },
    { id: 'petbed', cat: 'cocuk', name: 'Evcil Hayvan Yatağı & Mama', icon: '🐾', price: 750, col: '#0f766e', deco: 10, action: 'fun', label: 'Evcil Hayvanlara Göz At' },

    // BAHÇE & TERAS (6)
    { id: 'pergola', cat: 'bahce', name: 'Işıklı Ahşap Pergola', icon: '🏛️', price: 3200, col: '#78350f', deco: 28, action: 'relax', label: 'Pergola Altında Keyif Yap' },
    { id: 'firepit', cat: 'bahce', name: 'Bahçe Ateş Çukuru & Oturma', icon: '🔥', price: 2400, col: '#475569', deco: 24, action: 'bbq', label: 'Ateş Başında Sohbet & Barbekü!' },
    { id: 'bbq', cat: 'bahce', name: 'Bahçe Barbekü & Mangal', icon: '🍖', price: 1700, col: '#334155', deco: 18, action: 'bbq', label: 'Komşularla Barbekü Partisi Başlat!' },
    { id: 'swing', cat: 'bahce', name: 'Bahçe Salıncağı', icon: '🪑', price: 1850, col: '#065f46', deco: 16, action: 'relax', label: 'Salıncakta Sallan (+Mutluluk)' },
    { id: 'patiotable', cat: 'bahce', name: 'Teras Şemsiyeli Masa', icon: '⛱️', price: 1500, col: '#991b1b', deco: 15, action: 'eat', label: 'Terasta Çay & Kurabiye' },
    { id: 'fountain', cat: 'bahce', name: 'Taş Bahçe Çeşmesi', icon: '⛲', price: 2600, col: '#cbd5e1', deco: 24, action: 'relax', label: 'Su Sesiyle Huzur Bul' },

    // MİMARİ YAPI & BÖLMELER (10)
    { id: 'arch_wall', cat: 'mimari', name: 'İç Bölme Duvarı (3m)', icon: '🧱', price: 650, col: '#f5efe6', deco: 10, action: 'none' },
    { id: 'arch_glass', cat: 'mimari', name: 'Loft Cam & Siyah Bölme', icon: '🪟', price: 1150, col: '#1e293b', deco: 18, action: 'none' },
    { id: 'arch_slat', cat: 'mimari', name: 'Akustik Ahşap Paravan', icon: '🪵', price: 950, col: '#92400e', deco: 16, action: 'none' },
    { id: 'arch_column', cat: 'mimari', name: 'Mermer & Altın Kolon', icon: '🏛️', price: 1200, col: '#f8fafc', deco: 18, action: 'none' },
    { id: 'arch_archway', cat: 'mimari', name: 'Kemerli Oda Geçişi', icon: '🚪', price: 1450, col: '#ede9e3', deco: 22, action: 'none' },
    { id: 'arch_chandelier', cat: 'mimari', name: 'Kristal Avize (Canlı Işık)', icon: '✨', price: 2100, col: '#fde047', deco: 28, action: 'none' },
    { id: 'arch_hedge', cat: 'mimari', name: 'Karlı Şimşir Bahçe Çiti', icon: '🌿', price: 550, col: '#15803d', deco: 12, action: 'none' },
    { id: 'arch_fence', cat: 'mimari', name: 'Modern Bahçe Çiti (3m)', icon: '🪵', price: 600, col: '#78350f', deco: 10, action: 'none' },
    { id: 'arch_deck', cat: 'mimari', name: 'Ahşap Teras Platformu', icon: '🟫', price: 800, col: '#a6784e', deco: 14, action: 'none' },
    { id: 'arch_planter', cat: 'mimari', name: 'Mimari Beton Saksı & Zeytin', icon: '🫒', price: 1050, col: '#64748b', deco: 18, action: 'none' },

    // YILBAŞI & ÖZEL (6)
    { id: 'xmas_tree', cat: 'yilbasi', name: 'Dev Süslü Yılbaşı Ağacı', icon: '🎄', price: 1900, col: '#15803d', deco: 26, action: 'festive', label: 'Yılbaşı Dileği Tut (+Mutluluk, +XP)' },
    { id: 'snowman', cat: 'yilbasi', name: 'Atkılı Kardan Adam', icon: '⛄', price: 600, col: '#f8fafc', deco: 12, action: 'festive', label: 'Kardan Adamla Fotoğraf Çek' },
    { id: 'aquarium', cat: 'yilbasi', name: 'Işıklı Dev Akvaryum', icon: '🐠', price: 2700, col: '#0ea5e9', deco: 25, action: 'relax', label: 'Balıkları İzle (+Huzur)' },
    { id: 'giftpile', cat: 'yilbasi', name: 'Yılbaşı Hediye Dağı', icon: '🎁', price: 850, col: '#e11d48', deco: 14, action: 'festive', label: 'Sürpriz Hediye Paketi!' },
    { id: 'djbooth', cat: 'yilbasi', name: 'Ev Partisi DJ Kabini', icon: '🎧', price: 3100, col: '#7c3aed', deco: 26, action: 'party', label: '3D Ev Partisini Başlat!' },
    { id: 'photoarch', cat: 'yilbasi', name: 'Işıklı Yılbaşı Fotoğraf Takı', icon: '✨', price: 1400, col: '#f59e0b', deco: 20, action: 'festive', label: 'Çift Fotoğrafı Çek (+Aşk)' },
  ];

  // 3 Tek-Tık Villa Dizilim Şablonu (Doğa ister boş başlasın, ister şablon yükleyip üstünde oynasın!)
  const VILLA_PRESETS = [
    {
      id: 'empty', name: '🧱 Sıfırdan Boş Villa', desc: 'Tüm mobilyaları kaldırır (ücret iadesiz sıfır başlangıç değil, %100 bütçe korur), baştan kendin dizersin.',
      floorTheme: 'oak', wallTheme: 'warm_cream', items: []
    },
    {
      id: 'cozy', name: '🎄 Sıcak İskandinav Başlangıç', desc: '1. Katta Salon + Mutfak + Yılbaşı Ağacı, 2. Katta Yatak Odası + Home Office hazır gelir!',
      floorTheme: 'herringbone', wallTheme: 'warm_cream',
      items: [
        { type: 'rug', x: -5.5, z: 3.5, rot: 0, col: '#991b1b', floor: 1 },
        { type: 'lsofa', x: -5.5, z: 5.5, rot: 2, col: '#991b1b', floor: 1 },
        { type: 'ctable', x: -5.5, z: 3.2, rot: 0, col: '#f8fafc', floor: 1 },
        { type: 'tvunit', x: -5.5, z: 0.2, rot: 0, col: '#1e293b', floor: 1 },
        { type: 'fire', x: -10.6, z: 3.5, rot: 1, col: '#64748b', floor: 1 },
        { type: 'xmas_tree', x: -9.5, z: 0.5, rot: 0, col: '#15803d', floor: 1 },
        { type: 'kitchen', x: 6.5, z: -2.2, rot: 0, col: '#f8fafc', floor: 1 },
        { type: 'fridge', x: 9.8, z: -2.2, rot: 0, col: '#e2e8f0', floor: 1 },
        { type: 'island', x: 6.5, z: 0.5, rot: 0, col: '#334155', floor: 1 },
        { type: 'dining', x: 6.5, z: 4.5, rot: 0, col: '#78350f', floor: 1 },
        { type: 'coffee', x: 10.2, z: 1.5, rot: 3, col: '#92400e', floor: 1 },
        { type: 'plant', x: -1.5, z: -2.2, rot: 0, col: '#15803d', floor: 1 },
        // 2. Kat
        { type: 'bed', x: -6.5, z: 1.5, rot: 0, col: '#1e3a8a', floor: 2 },
        { type: 'wardrobe', x: -10.2, z: 4.5, rot: 1, col: '#f8fafc', floor: 2 },
        { type: 'vanity', x: -3.5, z: 5.5, rot: 2, col: '#fce7f3', floor: 2 },
        { type: 'pc', x: 6.5, z: -1.5, rot: 0, col: '#1e293b', floor: 2 },
        { type: 'archdesk', x: 6.5, z: 4.5, rot: 2, col: '#d97706', floor: 2 },
        { type: 'tub', x: 1.5, z: -1.5, rot: 0, col: '#f8fafc', floor: 2 },
        { type: 'sink', x: 1.5, z: 1.8, rot: 2, col: '#f1f5f9', floor: 2 },
      ]
    },
    {
      id: 'luxury', name: '✨ Lüks Yılbaşı Malikanesi', desc: 'Piyano, DJ Kabini, Jakuzi, Cibinlikli Yatak ve Bahçe Pergolası ile tam donanımlı villa!',
      floorTheme: 'marble', wallTheme: 'sage',
      items: [
        { type: 'rug', x: -5.5, z: 3.5, rot: 0, col: '#065f46', floor: 1 },
        { type: 'chester', x: -5.5, z: 5.6, rot: 2, col: '#065f46', floor: 1 },
        { type: 'armchair', x: -8.5, z: 3.5, rot: 1, col: '#d97706', floor: 1 },
        { type: 'ctable', x: -5.5, z: 3.4, rot: 0, col: '#f8fafc', floor: 1 },
        { type: 'tvunit', x: -5.5, z: 0.0, rot: 0, col: '#1e293b', floor: 1 },
        { type: 'fire', x: -10.6, z: 3.5, rot: 1, col: '#64748b', floor: 1 },
        { type: 'piano', x: -2.0, z: 5.8, rot: 2, col: '#111827', floor: 1 },
        { type: 'xmas_tree', x: -9.8, z: -1.5, rot: 0, col: '#15803d', floor: 1 },
        { type: 'giftpile', x: -8.2, z: -1.5, rot: 0, col: '#e11d48', floor: 1 },
        { type: 'djbooth', x: 1.5, z: 6.2, rot: 2, col: '#7c3aed', floor: 1 },
        { type: 'kitchen', x: 6.5, z: -2.2, rot: 0, col: '#f8fafc', floor: 1 },
        { type: 'fridge', x: 9.8, z: -2.2, rot: 0, col: '#e2e8f0', floor: 1 },
        { type: 'island', x: 6.5, z: 0.6, rot: 0, col: '#334155', floor: 1 },
        { type: 'dining', x: 6.5, z: 4.5, rot: 0, col: '#78350f', floor: 1 },
        { type: 'aquarium', x: 10.3, z: 4.5, rot: 3, col: '#0ea5e9', floor: 1 },
        // 2. Kat
        { type: 'canopybed', x: -6.5, z: 1.8, rot: 0, col: '#be123c', floor: 2 },
        { type: 'wardrobe', x: -10.2, z: 5.0, rot: 1, col: '#f8fafc', floor: 2 },
        { type: 'vanity', x: -3.2, z: 5.5, rot: 2, col: '#fce7f3', floor: 2 },
        { type: 'pc', x: 7.0, z: -1.5, rot: 0, col: '#1e293b', floor: 2 },
        { type: 'archdesk', x: 7.0, z: 4.5, rot: 2, col: '#d97706', floor: 2 },
        { type: 'jacuzzi', x: 1.5, z: -1.2, rot: 0, col: '#0ea5e9', floor: 2 },
        { type: 'treadmill', x: 1.5, z: 5.2, rot: 0, col: '#334155', floor: 2 },
      ]
    }
  ];

  // 5 Farklı Döşeli Komşu Evi (Genişletilmiş Beylikdüzü Mahallesi)
  const NEIGHBOR_HOUSES = [
    { id: 'nh1', name: 'Mert’in Modern Loftu', ownerId: 'mert', x: -24, z: -15, w: 8, d: 6.5, wallCol: '#e2e8f0', roofCol: '#1e293b', trimCol: '#38bdf8' },
    { id: 'nh2', name: 'Selin’in Pastel Villası', ownerId: 'selin', x: 24, z: -15, w: 8, d: 6.5, wallCol: '#fdf2f8', roofCol: '#9d174d', trimCol: '#f472b6' },
    { id: 'nh3', name: 'Kemal & Aylin Taş Köşkü', ownerId: 'kemal', x: -26, z: 6, w: 8.5, d: 6.5, wallCol: '#fef3c7', roofCol: '#78350f', trimCol: '#d97706' },
    { id: 'nh4', name: 'Ece’nin Cam Atölyesi', ownerId: 'ece', x: 26, z: 6, w: 8, d: 6.5, wallCol: '#ecfdf5', roofCol: '#065f46', trimCol: '#34d399' },
    { id: 'nh5', name: 'Hakan & Defne Kış Evi', ownerId: 'hakan', x: 22, z: 21, w: 8, d: 6, wallCol: '#eff6ff', roofCol: '#1e3a8a', trimCol: '#60a5fa' },
  ];

  // KIŞ BAHÇESİ SERASI (6 Ekim Kasası)
  const GARDEN_CROPS = [
    { id: 'poinsettia', name: 'Yılbaşı Çiçeği', icon: '🌺', seedCost: 120, sellPrice: 480, growSec: 30, col: '#dc2626', desc: 'Kırmızı yapraklı şans çiçeği!' },
    { id: 'strawberry', name: 'Kış Çileği', icon: '🍓', seedCost: 160, sellPrice: 620, growSec: 40, col: '#e11d48', desc: 'Sera çileği — pastalarda harika!' },
    { id: 'rosemary', name: 'Taze Biberiye', icon: '🌿', seedCost: 90, sellPrice: 360, growSec: 25, col: '#16a34a', desc: 'Yılbaşı hindisine nefis koku verir.' },
    { id: 'lavender', name: 'Mor Lavanta', icon: '🪻', seedCost: 140, sellPrice: 540, growSec: 35, col: '#7c3aed', desc: 'Evin huzurunu ve mutluluğu artırır.' },
    { id: 'pumpkin', name: 'Bal Kabağı', icon: '🎃', seedCost: 180, sellPrice: 720, growSec: 45, col: '#ea580c', desc: 'Kış tatlısı ve çorba için birebir!' },
    { id: 'mint', name: 'Taze Nane', icon: '🍃', seedCost: 80, sellPrice: 320, growSec: 22, col: '#10b981', desc: 'Sıcak kış çaylarının yıldızı.' },
  ];

  // MUTFAK TARİF DEFTERİ (Evde Yemek Pişirme)
  const RECIPES = [
    { id: 'soup', name: 'Sıcak Balkabağı & Kış Çorbası', icon: '🥣', cost: 120, hunger: 55, hap: 18, love: 8, xp: 20, desc: 'Kar yağarken içini ısıtır.' },
    { id: 'cookies', name: 'Tarçınlı Yılbaşı Kurabiyesi', icon: '🍪', cost: 160, hunger: 35, hap: 28, love: 15, xp: 25, desc: 'Tüm evi mis gibi tarçın kokutur.' },
    { id: 'lasagna', name: 'Ev Yapımı İtalyan Lazanya', icon: '🍝', cost: 240, hunger: 85, hap: 25, love: 18, xp: 30, desc: 'Romantik akşam yemeği klasiği.' },
    { id: 'turkey', name: 'Yılbaşı Ziyafet Hindisi', icon: '🍗', cost: 480, hunger: 100, hap: 40, love: 25, soc: 25, xp: 55, desc: 'Aile & komşular için efsane sofra!' },
    { id: 'salep_home', name: 'Bol Tarçınlı Ev Salebi', icon: '☕', cost: 100, hunger: 25, hap: 22, energy: 30, xp: 18, desc: 'Şömine başında içmelik.' },
    { id: 'cheesecake', name: 'San Sebastian Cheesecake', icon: '🍰', cost: 220, hunger: 45, hap: 35, love: 20, xp: 28, desc: 'Doğa’nın Kış Kafesi gizli tarifi!' },
    { id: 'menemen', name: 'Pazar Kahvaltısı & Menemen', icon: '🍳', cost: 140, hunger: 70, hap: 24, energy: 25, love: 15, xp: 22, desc: 'Uzun İstanbul pazar sabahları.' },
    { id: 'hotchoc', name: 'Marshmallowlu Sıcak Çikolata', icon: '🍫', cost: 130, hunger: 30, hap: 30, love: 16, xp: 20, desc: 'Film izlerken vazgeçilmez.' },
  ];

  // KARİYER BASAMAKLARI (Terfi & Maaş Artışı)
  const CAREERS = {
    fatih: [
      { level: 1, title: 'Teknopark Yazılım Mühendisi', pay: 1150, xpNeed: 0, perk: 'İlk projeler & ekip uyumu' },
      { level: 2, title: 'Kıdemli Sistem Mimarı', pay: 1650, xpNeed: 100, perk: '+%40 vardiya geliri' },
      { level: 3, title: 'Yapay Zeka Takım Lideri', pay: 2250, xpNeed: 240, perk: 'Evden çalışınca ekstra prim' },
      { level: 4, title: 'Teknopark CTO & Ortak', pay: 3100, xpNeed: 420, perk: 'Büyük yılbaşı şirket primi' },
      { level: 5, title: 'İstanbul Tech Unicorn Kurucusu', pay: 4400, xpNeed: 680, perk: 'Zirve prestij & dev kazanç!' },
    ],
    doga: [
      { level: 1, title: 'Kış Kafesi Kurucu Ortağı', pay: 1150, xpNeed: 0, perk: 'Selin ile butik kahve & tatlılar' },
      { level: 2, title: 'Butik Pastane & Şef Tasarımcı', pay: 1650, xpNeed: 100, perk: 'Viral olan yılbaşı menüsü!' },
      { level: 3, title: 'İç Mimarlık & Kafe Kreatif Direktörü', pay: 2250, xpNeed: 240, perk: 'Dergilerde kapak röportajı' },
      { level: 4, title: 'İstanbul Kış Kafeleri Zincir Sahibi', pay: 3100, xpNeed: 420, perk: 'Bakırköy & Bebek şubeleri' },
      { level: 5, title: 'Seray Lifestyle & Tasarım İmparatoriçesi', pay: 4400, xpNeed: 680, perk: 'Zirve prestij & dev kazanç!' },
    ]
  };

  // GARDIROP & KIYAFET ÖZELLEŞTİRME
  const WARDROBE = {
    shirts: [
      { id: '#2563eb', name: 'Gece Mavisi Mont' },
      { id: '#ec4899', name: 'Gül Kurusu Kazak' },
      { id: '#991b1b', name: 'Yılbaşı Bordo Kaban' },
      { id: '#065f46', name: 'Zümrüt Yeşili Triko' },
      { id: '#1e293b', name: 'Siyah Şık Kaşe' },
      { id: '#d97706', name: 'Hardal Kışlık Mont' },
      { id: '#7c3aed', name: 'Lavanta Sweatshirt' },
      { id: '#f8fafc', name: 'Krem Yün Kazak' },
    ],
    scarves: [
      { id: '#ef4444', name: 'Kırmızı Ekose Atkı' },
      { id: '#facc15', name: 'Altın Sarısı Atkı' },
      { id: '#38bdf8', name: 'Buz Mavisi Atkı' },
      { id: '#f8fafc', name: 'Kar Beyazı Atkı' },
      { id: '#10b981', name: 'Çam Yeşili Atkı' },
      { id: 'none', name: 'Atkısız' },
    ],
    hairs: [
      { id: '#1e293b', name: 'Gece Siyahı' },
      { id: '#451a03', name: 'Sıcak Kestane' },
      { id: '#78350f', name: 'Karamele Yakın' },
      { id: '#b45309', name: 'Bal Kumral' },
      { id: '#991b1b', name: 'Kızıl Bakır' },
    ]
  };

  // GÜNLÜK GÖREVLER & BAŞARIMLAR (Oyuncuya sürekli hedef & ödül verir!)
  const QUESTS = [
    { id: 'q_furn3', title: 'Villaya 3D Mobilya Yerleştir', desc: 'Ev Diz modunda villana 3 farklı mobilya koy.', target: 3, rewardMoney: 1500, rewardXp: 45, stat: 'placedCount' },
    { id: 'q_talk2', title: 'Mahalleyle Kaynaş', desc: '2 farklı kişiyle Sims diyaloğu yap.', target: 2, rewardMoney: 900, rewardXp: 35, stat: 'talkCount' },
    { id: 'q_cook1', title: 'Evde Sıcak Yemek Pişir', desc: 'Mutfaktan 1 yemek tarifi hazırla.', target: 1, rewardMoney: 850, rewardXp: 30, stat: 'cookCount' },
    { id: 'q_crop1', title: 'Kış Bahçesinden Hasat', desc: 'Serada 1 bitki yetiştirip hasat et.', target: 1, rewardMoney: 1100, rewardXp: 40, stat: 'harvestCount' },
    { id: 'q_game1', title: 'Mini-Oyun Şampiyonu', desc: 'Eğlence Merkezinde 1 mini-oyun tamamla.', target: 1, rewardMoney: 1200, rewardXp: 45, stat: 'miniGameCount' },
    { id: 'q_work1', title: 'Kariyer Vardiya', desc: 'Kariyer panelinden 1 vardiya/proje tamamla.', target: 1, rewardMoney: 1000, rewardXp: 40, stat: 'workCount' },
    { id: 'q_party1', title: 'Yılbaşı Ev Partisi', desc: '3D Villanda 1 Ev Partisi başlat!', target: 1, rewardMoney: 1800, rewardXp: 60, stat: 'partyCount' },
    { id: 'q_pet1', title: 'Tüylü Dost Sahiplen', desc: 'Villana 1 adet 3D evcil hayvan sahiplen.', target: 1, rewardMoney: 1400, rewardXp: 50, stat: 'petCount' },
  ];

  // 16+ CANLI NPC
  const NPCS = [
    {
      id: 'mert', name: 'Mert Yılmaz', role: 'Komşu & Teknopark Ekip Arkadaşı', zone: 'home', homeX: -17, homeZ: -10,
      shirt: '#2563eb', hair: '#1e293b', isFemale: false,
      greeting: 'Selam dostum! Yeni yıl yaklaşırken bizim ekip projesi de hızlandı. Akşam kahve içip biraz muhabbet edelim mi?',
      choices: [
        { label: '☕ Harika fikir, bize gel kahve yapalım!', reply: 'Süpersin! Hemen geliyorum, kurabiye de getiririm.', rel: 12, soc: 14, hap: 8 },
        { label: '💻 Teknopark’taki yeni proje nasıl gidiyor?', reply: 'Harika ilerliyor, senin yazdığın modül çok beğenildi!', rel: 8, soc: 10, hap: 6, money: 450 },
        { label: '😂 Geçen gün Metrobüs’te yaşadığını anlatsana!', reply: 'Haha sorma ya, Söğütlüçeşme’ye kadar ayakta kahkaha attık!', rel: 10, soc: 12, hap: 12 },
        { label: '🎁 Yılbaşı hediyesi ver (₺250)', reply: 'Vay be, gerçekten çok ince düşünmüşsün! Çok teşekkürler!', rel: 22, soc: 15, hap: 10, cost: 250 }
      ]
    },
    {
      id: 'selin', name: 'Selin Arslan', role: 'Komşu & Doğa’nın Kafe Ortağı', zone: 'home', homeX: 17, homeZ: -10,
      shirt: '#ec4899', hair: '#451a03', isFemale: true,
      greeting: 'Canım merhaba! Kış Kafesi’ne tarçınlı sıcak çikolata menüsü ekledik, mahallede herkes bayıldı!',
      choices: [
        { label: '✨ Harikasın! Yeni yıl süslerini birlikte seçelim.', reply: 'Bayılırım! Kafeyi de evinizi de ışıl ışıl yaparız!', rel: 14, soc: 14, hap: 10 },
        { label: '🥐 Kafeden biraz tarçınlı çörek getirdin mi?', reply: 'Tabii ki! Sıcacık duruyor, afiyetle yiyin!', rel: 9, soc: 10, hap: 8, hunger: 20 },
        { label: '💬 Mahalledeki son dedikodular ne?', reply: 'Hakan Bey bahçeye dev kardan adam yapmış, Ece de resim sergisi açıyormuş!', rel: 10, soc: 14, hap: 9 },
        { label: '🎁 Küçük bir çiçek hediye et (₺250)', reply: 'Ay çok güzeller, hemen vazoya koyacağım!', rel: 22, soc: 15, hap: 12, cost: 250 }
      ]
    },
    {
      id: 'kemal', name: 'Kemal Amca', role: 'Emekli Kaptan & Komşu', zone: 'home', homeX: -19, homeZ: 6,
      shirt: '#b45309', hair: '#cbd5e1', isFemale: false,
      greeting: 'Hoş geldiniz gençler! Marmara’da bugün rüzgar sert ama 2 katlı villanız maşallah çok güzel şenleniyor.',
      choices: [
        { label: '⚓ Kaptan, eski Boğaz anılarından birini anlat!', reply: '84 kışında buzlar gelirken vapuru nasıl yanaştırdık bir bilsen...', rel: 12, soc: 14, hap: 10 },
        { label: '🔥 Hafta sonu bahçede barbekü yapalım mı?', reply: 'Aylin teyzen mezeleri yapar, ben de mangalı yakarım!', rel: 15, soc: 16, hap: 12 },
        { label: '🛠️ Evin bakımı için tavsiyen var mı?', reply: 'Kışın şömine bacasını temiz tutun, bir de terasa ışık asın!', rel: 8, soc: 10, hap: 6 }
      ]
    },
    {
      id: 'ece', name: 'Ece Demir', role: 'İç Mimar & Ressam Komşu', zone: 'home', homeX: 19, homeZ: 6,
      shirt: '#059669', hair: '#7c2d12', isFemale: true,
      greeting: 'Selam! Evinizin mimari çizgilerine bayıldım. Renk uyumu konusunda fikir istersen her zaman buradayım!',
      choices: [
        { label: '🎨 Sence salona hangi renk koltuk yakışır?', reply: 'Bordo veya zümrüt yeşili balıksırtı parkeyle müthiş durur!', rel: 12, soc: 12, hap: 10 },
        { label: '🖼️ Atölyendeki son tabloyu görebilir miyim?', reply: 'Tabii! Marmara’da kar yağışını çizdim, sana da hediye eskiz vereyim.', rel: 14, soc: 14, hap: 12 },
        { label: '🎁 Boya seti hediye et (₺250)', reply: 'İnanmıyorum, tam aradığım renklerdi! Çok mutlu oldum!', rel: 24, soc: 16, hap: 12, cost: 250 }
      ]
    },
    {
      id: 'hakan', name: 'Hakan Kaya', role: 'Müzisyen Komşu', zone: 'home', homeX: 16, homeZ: 18,
      shirt: '#4f46e5', hair: '#1e293b', isFemale: false,
      greeting: 'Hey komşu! Yılbaşı gecesi bahçede gitarla mini bir konser versek nasıl olur?',
      choices: [
        { label: '🎸 Süper olur! Nena ve Emir Can İğrek de çalarız!', reply: 'O listeye bayıldım! Akustik versiyonlarını şimdiden hazırlıyorum.', rel: 15, soc: 15, hap: 14 },
        { label: '🎵 Yeni besten nasıl gidiyor?', reply: 'İstanbul kışını anlatan çok tatlı bir melodi çıktı ortaya.', rel: 10, soc: 11, hap: 8 },
        { label: '☕ Gel sıcak salep içelim.', reply: 'Tarçını bol olsun, hemen geliyorum!', rel: 12, soc: 13, hap: 10 }
      ]
    },
    // OKUL
    {
      id: 'elif_ogretmen', name: 'Elif Öğretmen', role: 'Sınıf Öğretmeni (Beylikdüzü İlkokulu)', zone: 'school', homeX: -3, homeZ: 3,
      shirt: '#7c3aed', hair: '#3f230e', isFemale: true,
      greeting: 'Hoş geldiniz velimiz! Çocukların gelişimi, ödevleri ve sınıf etkinlikleri hakkında konuşabiliriz.',
      choices: [
        { label: '📊 Çocuğumuzun ders durumu nasıl?', reply: 'Çok meraklı ve arkadaşlarıyla uyumlu! Evde düzenli okuma yaparsanız karne notu uçar.', rel: 12, soc: 10, hap: 10, schoolBoost: 6 },
        { label: '🎨 Yılbaşı okul gösterisinde ne rolü var?', reply: 'Kış yıldızı rolünü aldı! Kostümünü hazırlamayı unutmayın.', rel: 14, soc: 12, hap: 12, schoolBoost: 5 },
        { label: '📚 Ekstra çalışma paketi al (₺300)', reply: 'Harika destek! Bu setle matematik ve sanat puanı hızla yükselir.', rel: 15, soc: 8, hap: 8, cost: 300, schoolBoost: 14 }
      ]
    },
    {
      id: 'mudur_tarik', name: 'Müdür Tarık Bey', role: 'Okul Müdürü', zone: 'school', homeX: 4, homeZ: 2,
      shirt: '#1e293b', hair: '#64748b', isFemale: false,
      greeting: 'Merhaba değerli velilerimiz! Beylikdüzü İlkokulu olarak yeni yıl bilim şenliğine hazırlanıyoruz.',
      choices: [
        { label: '🏆 Bilim şenliğine destek olalım!', reply: 'Ne güzel duyarlılık! Ailenizin adını onur panosuna yazıyorum.', rel: 15, soc: 12, hap: 10, schoolBoost: 8 },
        { label: '🏫 Okul servisi saatlerini sor', reply: 'Sabah 08:30’da kapınızdan alır, 15:30’da bırakır.', rel: 8, soc: 8, hap: 5 }
      ]
    },
    {
      id: 'veli_zeynep', name: 'Zeynep Hanım', role: 'Okul Velisi', zone: 'school', homeX: -7, homeZ: 6,
      shirt: '#db2777', hair: '#451a03', isFemale: true,
      greeting: 'Aa merhaba! Bizim çocuklar teneffüste çok iyi arkadaş olmuşlar, hafta sonu parka gidelim mi?',
      choices: [
        { label: '🛝 Tabii ki! Çocuklar bayılır.', reply: 'Süper, Cumartesi öğleden sonra haberleşiriz!', rel: 14, soc: 14, hap: 10 },
        { label: '☕ Çıkışta Doğa’nın kafesine geçelim!', reply: 'Aa evet, tarçınlı latteleri efsane!', rel: 12, soc: 12, hap: 10, money: 220 }
      ]
    },
    // MARKET
    {
      id: 'kasap_mehmet', name: 'Manav & Şef Mehmet', role: 'Süpermarket Taze Reyon Sorumlusu', zone: 'market', homeX: -6, homeZ: 4,
      shirt: '#16a34a', hair: '#1e293b', isFemale: false,
      greeting: 'Buyurun hoş geldiniz! Kış portakalı, kestane ve yılbaşı hindisi taze geldi!',
      choices: [
        { label: '🛒 Reyonları gez ve alışveriş yap', reply: 'Hemen alışveriş sepetini açıyorum, bol bereketli olsun!', rel: 8, soc: 8, hap: 6, openMarket: true },
        { label: '🍊 Bir dilim mandalina tadabilir miyim?', reply: 'Buyur afiyet olsun, bal gibi maşallah!', rel: 10, soc: 10, hap: 10, hunger: 15 }
      ]
    },
    {
      id: 'kasiyer_sude', name: 'Sude', role: 'Süpermarket Kasiyeri', zone: 'market', homeX: 5, homeZ: 4,
      shirt: '#ea580c', hair: '#7c2d12', isFemale: true,
      greeting: 'Hoş geldiniz! Yılbaşı indirimi başladı, sadakat kartınızla ekstra puan kazanabilirsiniz.',
      choices: [
        { label: '💳 Alışveriş listesini aç', reply: 'Buyurun, tüm indirimli ürünler ekranda!', rel: 8, soc: 8, hap: 6, openMarket: true },
        { label: '😊 Kolay gelsin, yılbaşı yoğunluğu nasıl?', reply: 'Teşekkür ederim! Herkes kestane ve çam ağacı süsü alıyor.', rel: 12, soc: 12, hap: 8 }
      ]
    },
    {
      id: 'musteri_can', name: 'Can', role: 'Mahalleden Alışveriş Yapan Komşu', zone: 'market', homeX: 0, homeZ: 7,
      shirt: '#0284c7', hair: '#1e293b', isFemale: false,
      greeting: 'Aa selam! Yılbaşı akşamı için hangi tatlıyı alsam karar veremedim, sence ne alayım?',
      choices: [
        { label: '🍰 Kesinlikle kestaneli pasta al!', reply: 'Süper fikir, hemen fırın reyonundan kapıyorum!', rel: 12, soc: 12, hap: 10 },
        { label: '☕ Bizim Kış Kafesi’nden al bence!', reply: 'Doğru ya, Doğa’nın kafesi çok daha güzel!', rel: 10, soc: 10, hap: 8, money: 260 }
      ]
    },
    // İŞ & KAFE
    {
      id: 'emre_mudur', name: 'Emre Bey', role: 'Teknopark Proje Direktörü', zone: 'work', homeX: -7, homeZ: 3,
      shirt: '#0f172a', hair: '#334155', isFemale: false,
      greeting: 'Hoş geldin! Yılbaşı öncesi büyük yazılım sürümünü canlıya alıyoruz, destek verirsen güzel prim var!',
      choices: [
        { label: '💻 Hemen 1 Sprint tamamla (+₺1.300)', reply: 'Mükemmel iş çıkardın! Prim hesabına yattı.', rel: 12, soc: 8, hap: 6, money: 1300, energy: -16 },
        { label: '☕ Ekiple kahve molası verelim mi?', reply: 'İyi fikir, biraz kafa dağıtmak hepimize iyi gelir.', rel: 14, soc: 15, hap: 10 }
      ]
    },
    {
      id: 'kafe_selin', name: 'Selin (Kafe Ortağı)', role: 'Doğa & Selin Kış Kafesi', zone: 'work', homeX: 7, homeZ: 3,
      shirt: '#e11d48', hair: '#451a03', isFemale: true,
      greeting: 'Canım kafenin önü yine tıklım tıklım! Gel birlikte birkaç sipariş çıkaralım, ciro harika!',
      choices: [
        { label: '☕ Kafe vardiyası yap (+₺1.250)', reply: 'Ellerine sağlık! Müşteriler latte sanatına bayıldı!', rel: 14, soc: 14, hap: 10, money: 1250, energy: -14 },
        { label: '🍰 Yeni yıl pastası dene (+Tokluk)', reply: 'Tarçınlı kreması tam kıvamında olmuş değil mi?', rel: 10, soc: 10, hap: 12, hunger: 30 }
      ]
    },
    {
      id: 'musteri_naz', name: 'Naz', role: 'Kış Kafesi Müdavimi', zone: 'work', homeX: 10, homeZ: 6,
      shirt: '#9333ea', hair: '#1e293b', isFemale: true,
      greeting: 'Merhaba! Buranın sıcak çikolatası tüm İstanbul’da bir numara, Instagram’da bile paylaştım!',
      choices: [
        { label: '💖 Çok teşekkürler, ikram kurabiye ver!', reply: 'Ay çok tatlısınız! Tüm arkadaşlarımı getireceğim!', rel: 16, soc: 14, hap: 12, money: 320 },
        { label: '📸 Yılbaşı ağacı önünde fotoğraf çekelim!', reply: 'Harika çıktı, hemen paylaşıyorum!', rel: 12, soc: 12, hap: 10 }
      ]
    },
    // SAHİL
    {
      id: 'kestaneci_ali', name: 'Kestaneci Ali Usta', role: 'Bakırköy Sahil Kestanecisi', zone: 'coast', homeX: -6, homeZ: 3,
      shirt: '#b91c1c', hair: '#475569', isFemale: false,
      greeting: 'Sıcak sıcak közde kestane var! Marmara rüzgarında elini ısıtır, buyurun gençler!',
      choices: [
        { label: '🌰 Bir kese sıcak kestane al (₺120)', reply: 'Afiyet şifa olsun, yeni yılınız kutlu olsun!', rel: 14, soc: 10, hap: 16, hunger: 30, cost: 120 },
        { label: '🗣️ Sahilde bugün hava nasıl usta?', reply: 'Kar hafiften atıştırıyor, vapur ışıkları şahane görünüyor!', rel: 10, soc: 12, hap: 8 }
      ]
    },
    {
      id: 'muzisyen_deniz', name: 'Sokak Müzisyeni Deniz', role: 'Bakırköy Sahil Gitaristi', zone: 'coast', homeX: 6, homeZ: 3,
      shirt: '#0d9488', hair: '#1e293b', isFemale: false,
      greeting: 'Selam! Marmara’ya karşı Emir Can İğrek ve Canozan çalıyorum, istek parça var mı?',
      choices: [
        { label: '🎵 "Sar Bu Şehri" çal lütfen! (₺100 bahşiş)', reply: 'Gelsin o zaman! İkiniz için çalıyorum...', rel: 18, soc: 14, hap: 20, love: 15, cost: 100 },
        { label: '👏 Harika çalıyorsun, alkışla!', reply: 'Çok sağ olun, güzel enerjiniz bana güç verdi!', rel: 12, soc: 12, hap: 12 }
      ]
    }
  ];

  // ÇOCUĞUN OTONOM SORULARI
  const CHILD_QUESTIONS = [
    {
      q: 'Anne/Baba! Okulda yılbaşı piyesinde yıldız oldum, provaya birlikte çalışalım mı?',
      choices: [
        { label: '🌟 Tabii ki! Hemen salonda prova yapalım!', reply: 'Yaşasın! En güzel yıldız ben olacağım!', grade: 8, hap: 14, love: 15, soc: 12 },
        { label: '🎨 Önce parlayan bir yıldız kostümü yapalım (₺200)', reply: 'Vaaay, ışıl ışıl oldu! Sizi çok seviyorum!', grade: 12, hap: 18, love: 18, cost: 200 },
        { label: '📖 Önce biraz dinlenip sonra çalışalım', reply: 'Tamam ama söz ver akşam çalışacağız!', grade: 4, hap: 6, love: 8 }
      ]
    },
    {
      q: 'Matematik ödevinde kesirleri anlamadım, bana anlatır mısın?',
      choices: [
        { label: '🍕 Pizzayı bölerek eğlenceli şekilde anlat!', reply: 'Aaa şimdi tamamen anladım! Çok kolaymış!', grade: 12, hap: 12, love: 12, energy: -8 },
        { label: '✏️ Birlikte deftere renkli çizimler yapalım', reply: 'Renkli kalemlerle çok güzel oldu, 100 alacağım!', grade: 10, hap: 10, love: 10, energy: -6 },
        { label: '🧸 Önce 10 dakika oyun oynayıp sonra bakalım', reply: 'Süper, sonra hemen çözeriz!', grade: 6, hap: 12, love: 10 }
      ]
    },
    {
      q: 'Kar yağıyor! Bahçede kardan adam yapıp sıcak çikolata içebilir miyiz?',
      choices: [
        { label: '⛄ Hadi atkıları takıp bahçeye çıkalım!', reply: 'Yuuhuu! Burnuna havuç da takalım!', grade: 4, hap: 20, love: 18, soc: 14 },
        { label: '☕ Önce mis gibi sıcak çikolata yapalım', reply: 'Marshmallow da koyalım mı?!', grade: 3, hap: 16, love: 15, soc: 10 }
      ]
    },
    {
      q: 'Büyüyünce sizin gibi hem kafe işletip hem oyun yapabilir miyim?',
      choices: [
        { label: '💖 İstediğin her şeyi başarabilirsin birtanem!', reply: 'Söz, ilk kafemin adını SERAYLAND Junior koyacağım!', grade: 8, hap: 18, love: 20, soc: 12 },
        { label: '💻 Şimdiden minik kodlama ve resim öğrenelim!', reply: 'Oley! Kendi çizimlerimi oyuna koyarım!', grade: 12, hap: 15, love: 16 }
      ]
    }
  ];

  // SÜPERMARKET ÜRÜNLERİ
  const MARKET_ITEMS = [
    { id: 'cinnamon', name: 'Tarçınlı Yılbaşı Çöreği', icon: '🥐', price: 140, desc: '+35 Tokluk, +15 Mutluluk', effect: { hunger: 35, happiness: 15 } },
    { id: 'salep', name: 'Sıcak Salep Termosu', icon: '☕', price: 120, desc: '+30 Enerji, +18 Mutluluk', effect: { energy: 30, happiness: 18 } },
    { id: 'chestnut', name: 'Közde Kestane Paketi', icon: '🌰', price: 160, desc: '+40 Tokluk, +20 Aşk', effect: { hunger: 40, love: 20 } },
    { id: 'chocolate', name: 'Belçika Sıcak Çikolata', icon: '🍫', price: 180, desc: '+25 Mutluluk, +20 Aşk', effect: { happiness: 25, love: 20 } },
    { id: 'flowers', name: 'Kış Buketi (Eşine Hediye)', icon: '💐', price: 320, desc: '+35 Aşk, +25 İlişki', effect: { love: 35, social: 25 } },
    { id: 'toybox', name: 'Eğitici Lego & Bilim Seti', icon: '🧩', price: 450, desc: 'Çocuğun okul notuna +10!', effect: { schoolBoost: 10, happiness: 15 } },
    { id: 'steak', name: 'Barbekü Mangal Seti', icon: '🥩', price: 380, desc: '+60 Tokluk, +25 İlişki', effect: { hunger: 60, social: 25 } },
    { id: 'champagne', name: 'Alkolsüz Yılbaşı Şampanyası', icon: '🥂', price: 290, desc: '+30 Mutluluk, +30 İlişki', effect: { happiness: 30, social: 30 } },
  ];

  // TATİL ROTALARI
  const VACATIONS = [
    { id: 'uludag', name: 'Uludağ Kış & Şömine', country: 'Bursa', icon: '⛷️', cost: 2800, activities: [{ name: 'Kayak & Teleferik', icon: '🎿' }, { name: 'Sucuk Ekmek & Şömine', icon: '🔥' }] },
    { id: 'kapadokya', name: 'Kapadokya Kar & Balon', country: 'Nevşehir', icon: '🎈', cost: 3800, activities: [{ name: 'Gün Doğumu Balonu', icon: '🌅' }, { name: 'Mağara Otel Akşamı', icon: '🕯️' }] },
    { id: 'paris', name: 'Paris Noel Işıkları', country: 'Fransa', icon: '🗼', cost: 7200, activities: [{ name: 'Eyfel Işık Şovu', icon: '✨' }, { name: 'Seine Nehri Turu', icon: '🚢' }] },
    { id: 'lapland', name: 'Lapland Kuzey Işıkları', country: 'Finlandiya', icon: '🌌', cost: 8900, activities: [{ name: 'Cam İglo’da Aurora', icon: '🌠' }, { name: 'Ren Geyiği Kızağı', icon: '🦌' }] },
  ];

  // RADYO & MÜZİK
  const RADIO_TRACKS = [
    { id: 'synth_jingle', title: 'Jingle Bells Caz (Anında Çalar)', tag: '🎄 Yılbaşı', type: 'synth', synthMode: 'jingle_jazz' },
    { id: 'synth_wish', title: 'We Wish You a Merry Christmas', tag: '❄️ Yılbaşı', type: 'synth', synthMode: 'wish_xmas' },
    { id: 'synth_lofi', title: 'İstanbul Kış Lo-Fi & Şömine', tag: '☕ Lo-Fi', type: 'synth', synthMode: 'istanbul_lofi' },
    { id: 'synth_silent', title: 'Silent Night Kar Masalı', tag: '✨ Gece', type: 'synth', synthMode: 'silent_snow' },
    { id: 'yt_nena', title: 'Nena — Irgendwie, Irgendwo, Irgendwann', tag: '⚡ 80s', type: 'youtube', ytId: 'oMHLkcc9I9c' },
    { id: 'yt_emircan1', title: 'Emir Can İğrek — Nalan', tag: '🎸 Türkçe', type: 'youtube', ytId: 'NZ926mNdt1w' },
    { id: 'yt_emircan2', title: 'Emir Can İğrek — Kor', tag: '🔥 Türkçe', type: 'youtube', ytId: 'IxCDE7xVRtg' },
    { id: 'yt_canozan1', title: 'Canozan — Sar Bu Şehri', tag: '🌊 İndie', type: 'youtube', ytId: 'FDtgFfFcC9Q' },
    { id: 'yt_canozan2', title: 'Canozan — Toprak Yağmura', tag: '🌧️ İndie', type: 'youtube', ytId: 'O0lYZPPTJcw' },
    { id: 'yt_xmasjazz', title: 'Christmas Jazz by the Fireplace', tag: '🎄 Caz', type: 'youtube', ytId: 'BDnXQbLjVzY' },
  ];

  const EMOTES = ['❤️', '🎄', '❄️', '☕', '🔥', '😂', '🥂', '🎵', '😘', '🎆'];

  // 12 CANLI İSTANBUL SÜRPRİZ OLAYI (27 Yaş Çift Mizahı)
  const LIFE_EVENTS = [
    {
      id: 'ev_metrobus', icon: '🚌', title: '34BZ Metrobüs Macerası!',
      text: 'Kar yağışı yüzünden Beylikdüzü’nde trafik durdu! Şoför anons yaptı: "Gençler yılbaşı trafiği, inip yürümek serbest!"',
      choices: [
        { label: '🚶‍♀️ El ele karda yürüyüp sıcak salep içelim! (-₺120)', reply: 'En romantik İstanbul akşamına dönüştü! (+25 Aşk, +20 Mutluluk)', cost: 120, love: 25, hap: 20, xp: 35 },
        { label: '🎧 Kulaklıkları paylaşıp Nena dinleyerek bekleyelim', reply: 'Zaman su gibi aktı, şoför bile şarkıya eşlik etti! (+18 Mutluluk)', hap: 18, soc: 12, xp: 25 },
        { label: '🚕 Sürpriz taksi çağırıp eve uçalım! (-₺350)', reply: 'Sıcacık eve 10 dakikada vardınız! (+15 Enerji)', cost: 350, energy: 15, hap: 14, xp: 20 }
      ]
    },
    {
      id: 'ev_viral', icon: '📸', title: 'Kış Kafesi TikTok’ta Viral Oldu!',
      text: 'Bir influencer Doğa’nın tarçınlı sıcak çikolatasını paylaştı — 1 saatte 400 bin izlenme! Kapıda sıra oluştu!',
      choices: [
        { label: '☕ Fatih de yardıma koşsun, tüm siparişleri çıkarın!', reply: 'İnanılmaz ekip ruhu! Kasaya tam +₺2.400 ciro girdi!', money: 2400, hap: 22, love: 15, energy: -12, xp: 55 },
        { label: '🎁 İlk 10 müşteriye kurabiye ikram et! (-₺200)', reply: 'Herkes 5 yıldız verdi, mahallede efsane oldunuz! (+₺1.600 & +20 İlişki)', cost: 200, money: 1600, soc: 20, hap: 18, xp: 45 }
      ]
    },
    {
      id: 'ev_komsu', icon: '🍲', title: 'Kapı Çaldı: Kemal Amca & Aylin Teyze!',
      text: 'Ellerinde dumanı tüten bir tepsi ev baklavası ve kestaneyle geldiler: "Gençler yeni yılınız şen olsun!"',
      choices: [
        { label: '🫖 Hemen içeri buyur et, çay demleyelim!', reply: '2 saat kahkahalı muhabbet döndü! (+30 İlişki, +25 Tokluk)', soc: 30, hunger: 25, hap: 20, xp: 35 },
        { label: '🎁 Biz de onlara özel kahve paketi hediye edelim (-₺180)', reply: 'Çok mutlu oldular, ertesi gün börek sözü verdiler! (+35 İlişki)', cost: 180, soc: 35, hap: 22, xp: 40 }
      ]
    },
    {
      id: 'ev_netflix', icon: '🍿', title: 'Gece 01:00 — "Bir Bölüm Daha mı?"',
      text: 'Dışarıda lapa lapa kar yağıyor, şömine çıtırdıyor. Dizinin en heyecanlı yerinde bölüm bitti!',
      choices: [
        { label: '🎬 1 bölüm daha aç, patlamış mısır patlat!', reply: 'Sabah uykusuz olsak da değdi, çok eğlendik! (+26 Mutluluk, +16 Aşk)', hap: 26, love: 16, energy: -10, xp: 30 },
        { label: '😴 Yarın erken kalkacağız, sarılıp uyuyalım', reply: 'Sabah dinç ve mutlu uyandınız! (+35 Enerji, +14 Aşk)', energy: 35, love: 14, hap: 12, xp: 25 }
      ]
    },
    {
      id: 'ev_bonus', icon: '💻', title: 'Teknopark’tan Yılbaşı Primi!',
      text: 'Fatih’in yazdığı yapay zeka modülü yılın en iyi projesi seçildi! Şirket yılbaşı ikramiyesi yatırıyor!',
      choices: [
        { label: '🍾 Harika! Eve yeni yıl dekoru & hediye alalım (+₺2.800)', reply: 'Hesaba +₺2.800 yattı! Evin eksiklerini tamamlama vakti!', money: 2800, hap: 25, xp: 50 },
        { label: '✈️ Tatil fonuna atalım & kutlama yemeği! (+₺2.200)', reply: 'İkiniz de havalara uçtunuz! (+₺2.200 & +25 Aşk)', money: 2200, love: 25, hap: 22, xp: 50 }
      ]
    },
    {
      id: 'ev_kedi', icon: '🐱', title: 'Pencere Önünde Üşüyen Sarman Kedi!',
      text: 'Kar yağarken pufuduk bir sarman kedi camınıza pati atıp miyavlıyor!',
      choices: [
        { label: '🥛 Hemen ılık süt, mama ve battaniye koy!', reply: 'Mırıl mırıl kucağınıza kıvrıldı, kalpler eridi! (+28 Mutluluk, +15 Aşk)', hap: 28, love: 15, xp: 35 },
        { label: '📸 Fotoğrafını çekip mahalle grubuna paylaş + mama ver', reply: 'Komşular da mama getirdi, kedi mahallenin maskotu oldu! (+22 İlişki)', soc: 22, hap: 20, xp: 30 }
      ]
    },
    {
      id: 'ev_ikea', icon: '🛋️', title: 'Hafta Sonu Ev Dekoru Krizi!',
      text: 'Mobilya mağazasından yeni raf aldınız ama kurulum kılavuzunda 3 vida artmış görünüyor...',
      choices: [
        { label: '🔧 Birlikte kahkaha atarak baştan kuralım!', reply: 'Taş gibi oldu! Evin havası anında değişti! (+20 Aşk, +35 XP)', love: 20, hap: 18, xp: 35 },
        { label: '☕ Önce kahve molası verip videodan bakalım', reply: '5 dakikada çözdünüz, süper ekip işi! (+15 Mutluluk, +15 Enerji)', hap: 15, energy: 15, xp: 25 }
      ]
    },
    {
      id: 'ev_sahil', icon: '🌊', title: 'Bakırköy Sahilde Sürpriz Kar Fırtınası!',
      text: 'Yürüyüşe çıktınız ama bir anda tipi bastırdı — her yer bembeyaz kartpostal gibi oldu!',
      choices: [
        { label: '❄️ Kartopu savaşı başlat!', reply: 'İkiniz de baştan ayağa kar oldunuz ama kahkahalar susmadı! (+30 Mutluluk, +20 Aşk)', hap: 30, love: 20, xp: 40 },
        { label: '☕ Hemen sahildeki sıcak çay bahçesine sığın (-₺100)', reply: 'Buharlı camın arkasından Marmara’yı izlemek paha biçilemez!', cost: 100, hap: 22, love: 18, energy: 15, xp: 30 }
      ]
    },
    {
      id: 'ev_piyango', icon: '🎟️', title: 'Yılbaşı Çeyrek Bileti!',
      text: 'Bakırköy Meydanı’nda Nimet Abla standının önünden geçiyorsunuz: "Şansınızı deneyin gençler!"',
      choices: [
        { label: '🍀 2 Bilet Al! (-₺200)', reply: 'Amorti + sürpriz ikramiye vurdu! Net +₺1.100 kazandınız!', cost: 200, money: 1100, hap: 25, xp: 35 },
        { label: '❤️ Bizim en büyük şansımız birbirimiz!', reply: 'Çok romantik bir an... (+25 Aşk, +15 Mutluluk)', love: 25, hap: 15, xp: 30 }
      ]
    },
    {
      id: 'ev_elektrik', icon: '🕯️', title: 'Mahallede 1 Saatlik Elektrik Kesintisi!',
      text: 'Karda tüm sokak karardı! Şömine ve mumlar hariç her yer karanlık.',
      choices: [
        { label: '🕯️ Mumları yakıp akustik müzik & sohbet gecesi!', reply: 'Telefonlar kapalı, saatlerce en güzel sohbeti ettiniz! (+30 Aşk, +24 Mutluluk)', love: 30, hap: 24, xp: 40 },
        { label: '🔦 Komşulara sıcak çay dağıt!', reply: 'Tüm sokak sizi alkışladı! (+28 İlişki)', soc: 28, hap: 18, xp: 35 }
      ]
    },
    {
      id: 'ev_cekilis', icon: '🎁', title: 'Mahalle Yılbaşı Çekilişi (Secret Santa)!',
      text: 'Selin ve Mert mahallede hediye çekilişi organize etti, bütçe ₺300!',
      choices: [
        { label: '🎨 El yapımı özel tasarım hediye hazırla! (-₺300)', reply: 'Herkes hediyene bayıldı, size de süper bir kahve seti çıktı! (+₺650 değer & +25 İlişki)', cost: 300, money: 650, soc: 25, hap: 22, xp: 40 },
        { label: '🍪 Kendi pişirdiğimiz kurabiye kutusu götürelim', reply: 'Sıcacık ve samimi! (+20 İlişki, +18 Mutluluk)', soc: 20, hap: 18, xp: 30 }
      ]
    },
    {
      id: 'ev_yemek', icon: '🍕', title: 'Akşam 20:30: "Bugün Ne Yesek?"',
      text: 'İkiniz de yorgunsunuz ve klasik 27 yaş çift sorusu gündemde: Ne yiyeceğiz?',
      choices: [
        { label: '🍳 Mutfağa girip birlikte makarna & salata yapalım!', reply: 'Hem eğlenceli hem hesaplı! (+35 Tokluk, +18 Aşk)', hunger: 35, love: 18, hap: 16, xp: 30 },
        { label: '🍣 Kendimizi şımartıp sipariş verelim! (-₺380)', reply: 'Sıfır bulaşık, maksimum keyif! (+50 Tokluk, +24 Mutluluk)', cost: 380, hunger: 50, hap: 24, xp: 25 }
      ]
    }
  ];

  // 16 "KİM DAHA ÇOK...?" (27 YAŞ ÇİFT OYUNU)
  const COUPLE_QUIZ = [
    { q: 'Gece 02:00’de "Acıktım, bir şeyler mi söylesek?" diyen kimdir?', a: '🧑‍💻 Kesin Fatih!', b: '👩‍🎨 %100 Doğa!', c: '🤝 İkimiz de aynı anda!' },
    { q: 'Ev dekorasyonunda koltuğun yerini haftada 3 kez değiştiren kimdir?', a: '👩‍🎨 Doğa (İç Mimar ruhu!)', b: '🧑‍💻 Fatih (Gizli düzen hastası)', c: '😂 Birlikte taşıyoruz!' },
    { q: 'Tatil bavulunu son gece 15 dakikada hazırlayan kimdir?', a: '🧑‍💻 Fatih (Klasik!)', b: '👩‍🎨 Doğa (Asla, 1 hafta önce hazır)', c: '✈️ İkimiz de son dakika!' },
    { q: 'Kafe menüsüne bakıp 10 dakika kararsız kaldıktan sonra yine aynı kahveyi seçen kim?', a: '👩‍🎨 Doğa!', b: '🧑‍💻 Fatih!', c: '☕ İkimiz de alışkanlık insanıyız!' },
    { q: 'Film seçerken Netflix’te 40 dakika gezinip sonunda uyuyakalan kim?', a: '🧑‍💻 Fatih 15. dakikada gider', b: '👩‍🎨 Doğa başını kaçırır', c: '🍿 İkimiz de fragman izleyip uyuruz!' },
    { q: 'Yılbaşı hediyesini gizleyemeyip 3 gün önceden ipucu veren kim?', a: '🧑‍💻 Fatih dayanamaz!', b: '👩‍🎨 Doğa heyecandan söyler!', c: '🎁 İkimiz de sürpriz bozarız!' },
    { q: 'İstanbul trafiğinde en yaratıcı söylenmeleri kim üretir?', a: '🧑‍💻 Fatih (34BZ gazisi)', b: '👩‍🎨 Doğa (Şık ama keskin)', c: '🚗 Arabada karaoke yapıp unuturuz!' },
    { q: 'Komşulara ilk çay davetini kim organize eder?', a: '👩‍🎨 Doğa (Ev sahibeliği 10/10)', b: '🧑‍💻 Fatih (Mangal başkanı)', c: '🏡 Birlikte harika ekibiz!' },
    { q: 'Sabah alarmı 5 kez erteleyen kimdir?', a: '🧑‍💻 Fatih ("5 dk daha...")', b: '👩‍🎨 Doğa (Yorganı bırakmaz)', c: '⏰ İkimiz de 08:59 ekibi!' },
    { q: 'Kedi görünce yolunu değiştirip 10 dakika seven kim?', a: '👩‍🎨 Doğa (Anında erir!)', b: '🧑‍💻 Fatih (Gizli kedi aşığı)', c: '🐱 İkimiz de pisi pisi!' },
    { q: 'Yeni yıl gecesi saat 00:00’da ilk kim sarılır?', a: '🧑‍💻 Fatih saniye sayar', b: '👩‍🎨 Doğa 23:59’da başlar', c: '🎆 Aynı anda havai fişek altında!' },
    { q: 'Hafta sonu kahvaltısında en çok menemen yiyen kim?', a: '🧑‍💻 Fatih ekmek banar', b: '👩‍🎨 Doğa çaktırmadan bitirir', c: '🍳 Tavayı sıyırırız!' },
    { q: 'Müzik listesinde Nena ve Emir Can İğrek’i ilk kim açar?', a: '🧑‍💻 Fatih DJ’lik yapar', b: '👩‍🎨 Doğa modu belirler', c: '🎵 Ortak playlist efsane!' },
    { q: 'Soğukta üşüdüm deyip diğerinin montunu kapan kim?', a: '👩‍🎨 Doğa (Klasik hak!)', b: '🧑‍💻 Fatih (Nadiren ama olur)', c: '🧣 Aynı atkıyı paylaşırız!' },
    { q: 'Markete "sadece süt alacağız" diye girip 4 poşetle çıkan kim?', a: '👩‍🎨 Doğa (Atıştırmalık radarı)', b: '🧑‍💻 Fatih (İndirim avcısı)', c: '🛒 İkimiz de sepeti doldururuz!' },
    { q: 'Bu oyunda villayı en havalı kimin dizeceği konusunda kim daha iddialı?', a: '👩‍🎨 Doğa — rakipsiz mimar!', b: '🧑‍💻 Fatih — gizli yetenek!', c: '🏆 İkimiz birlikte stüdyo kurarız!' }
  ];

  // BARİSTA MİNİ-OYUNU
  const BARISTA_ING = [
    { id: 'esp', name: 'Espresso', icon: '☕' },
    { id: 'milk', name: 'Sıcak Süt', icon: '🥛' },
    { id: 'choc', name: 'Çikolata', icon: '🍫' },
    { id: 'cinn', name: 'Tarçın', icon: '🌿' },
    { id: 'cream', name: 'Krema', icon: '🍦' },
    { id: 'cookie', name: 'Kurabiye', icon: '🍪' },
  ];
  const BARISTA_ORDERS = [
    { name: 'Tarçınlı Kış Latte', seq: ['esp', 'milk', 'cinn'], pay: 320 },
    { name: 'Yılbaşı Sıcak Çikolata', seq: ['milk', 'choc', 'cream'], pay: 360 },
    { name: 'Mocha & Kurabiye Seti', seq: ['esp', 'choc', 'milk', 'cookie'], pay: 480 },
    { name: 'Kremalı Tarçınlı Espresso', seq: ['esp', 'cinn', 'cream'], pay: 350 },
    { name: 'Doğa Special Karışım', seq: ['esp', 'milk', 'choc', 'cinn'], pay: 520 },
  ];

  // YILBAŞI ŞANS ÇARKIFELEĞİ
  const WHEEL_PRIZES = [
    { label: '+₺1.500', type: 'money', val: 1500, col: '#e84865' },
    { label: '🎆 +₺900 & Fişek', type: 'fireworks', val: 900, col: '#f59e0b' },
    { label: '+₺2.500', type: 'money', val: 2500, col: '#10b981' },
    { label: '💖 Full Enerji!', type: 'needs', val: 100, col: '#3b82f6' },
    { label: '🎉 Bedava Parti!', type: 'party', val: 700, col: '#8b5cf6' },
    { label: '💎 +₺4.500 JACKPOT!', type: 'money', val: 4500, col: '#eab308' },
  ];

  // 4 ADET 3D EVCİL HAYVAN
  const PETS = [
    { id: 'pamuk', name: 'Pamuk (Sarman Kedi)', icon: '🐱', kind: 'cat', col: '#f59e0b', price: 1400, desc: '3D villanda gezer, sevdikçe +20 Mutluluk verir!' },
    { id: 'kont', name: 'Kont (Golden Retriever)', icon: '🐶', kind: 'dog', col: '#d97706', price: 1900, desc: 'Neşeli köpeğin! Sevdikçe +20 Mutluluk & +12 Aşk!' },
    { id: 'tarcin', name: 'Tarçın (Tekir Kedi)', icon: '🐈', kind: 'cat', col: '#94a3b8', price: 1500, desc: 'Şömine başında uyumayı seven tatlı tekir!' },
    { id: 'mochi', name: 'Mochi (Pomeranian)', icon: '🐩', kind: 'dog', col: '#fef3c7', price: 2200, desc: 'Pufuduk kartopu gibi minik dost!' },
  ];

  const LEVEL_TITLES = [
    'Yeni Komşular', 'Sıcak Yuva', 'Mahalle Yıldızları', 'İstanbul İkonları',
    'Kış Kafesi Patronları', 'Beylikdüzü Efsaneleri', 'Altın Çift', 'SERAYLAND Kralları'
  ];

  // v7.0 DİNAMİK HAVA DURUMU & ATMOSFER MODLARI
  const WEATHER_MODES = [
    { id: 'snow', name: 'Hafif Kar', icon: '❄️', desc: 'Romantik İstanbul kar yağışı' },
    { id: 'blizzard', name: 'Tipi', icon: '🌨️', desc: 'Rüzgarlı yoğun kış fırtınası' },
    { id: 'clear_night', name: 'Yıldızlı Gece', icon: '🌌', desc: 'Berrak yıldızlı Marmara gecesi' },
    { id: 'sunset', name: 'Altın Gün Batımı', icon: '🌅', desc: 'Marmara üzerinde pembe-altın ufuk' },
    { id: 'cozy_fog', name: 'Boğaz Sisi', icon: '🌫️', desc: 'Sakin, puslu kış sabahı' },
  ];

  // v7.0 GİRİLEBİLİR KOMŞU EVİ İÇ MEKANLARI (5 Farklı Konsept!)
  const NEIGHBOR_INTERIORS = {
    selin: {
      npcId: 'selin', title: 'Selin\'in Boho Sanat & Kahve Loftu', icon: '🎨',
      floorTheme: 'herringbone', wallTheme: 'blush',
      activity: { label: '☕ Özel Filtre Kahve & Dedikodu', msg: 'Selin yeni çekirdek demledi, bol kahkahalı sohbet ettiniz!', soc: 28, hap: 18, energy: 15 },
      items: [
        { id: 'ns1', t: 'l_sofa', x: -3.5, z: 0.5, rot: 0, col: '#f43f5e' },
        { id: 'ns2', t: 'coffee_table', x: -3.5, z: 2.5, rot: 0, col: '#d97706' },
        { id: 'ns3', t: 'rug_persian', x: -3.5, z: 2.0, rot: 0, col: '#be123c' },
        { id: 'ns4', t: 'espresso_bar', x: 4.0, z: -2.8, rot: 0, col: '#78350f' },
        { id: 'ns5', t: 'bookshelf_tall', x: -5.8, z: -3.0, rot: 0, col: '#92400e' },
        { id: 'ns6', t: 'christmas_tree', x: 5.0, z: 2.2, rot: 0, col: '#15803d' },
        { id: 'ns7', t: 'monstera', x: -5.5, z: 3.0, rot: 0, col: '#16a34a' },
      ]
    },
    emre: {
      npcId: 'emre', title: 'Emre\'nin Modern Tech & Gamer Evi', icon: '🎮',
      floorTheme: 'walnut', wallTheme: 'navy',
      activity: { label: '🎮 Konsolda FIFA / Co-Op At', msg: 'Emre ile kıran kırana maç yaptınız, harika stres attınız!', soc: 24, fun: 32, hap: 16 },
      items: [
        { id: 'ne1', t: 'tv_cinema', x: 0, z: -3.2, rot: 0, col: '#0f172a' },
        { id: 'ne2', t: 'l_sofa', x: 0, z: 1.5, rot: 2, col: '#334155' },
        { id: 'ne3', t: 'pc_desk', x: 4.8, z: -2.0, rot: 3, col: '#1e293b' },
        { id: 'ne4', t: 'floor_lamp', x: -4.8, z: -2.8, rot: 0, col: '#38bdf8' },
        { id: 'ne5', t: 'rug_round', x: 0, z: 0.4, rot: 0, col: '#1d4ed8' },
        { id: 'ne6', t: 'piano', x: -4.8, z: 2.0, rot: 1, col: '#0f172a' },
      ]
    },
    ayse: {
      npcId: 'ayse', title: 'Ayşe Teyze\'nin Sıcak Türk Salonu', icon: '🥧',
      floorTheme: 'oak', wallTheme: 'warm_cream',
      activity: { label: '🥧 Ev Yapımı Börek & Demli Çay', msg: 'Ayşe Teyze\'nin ıspanaklı böreği ve ince belli çayı ilaç gibi geldi!', soc: 26, hunger: 45, hap: 20 },
      items: [
        { id: 'na1', t: 'fireplace', x: 0, z: -3.4, rot: 0, col: '#9a3412' },
        { id: 'na2', t: 'sofa_velvet', x: -3.5, z: 0.8, rot: 1, col: '#991b1b' },
        { id: 'na3', t: 'armchair', x: 3.2, z: 0.8, rot: 3, col: '#b45309' },
        { id: 'na4', t: 'dining_set', x: 3.8, z: -1.8, rot: 0, col: '#78350f' },
        { id: 'na5', t: 'rug_persian', x: 0, z: 0.6, rot: 0, col: '#991b1b' },
        { id: 'na6', t: 'christmas_tree', x: -5.2, z: -2.4, rot: 0, col: '#166534' },
      ]
    },
    kerem: {
      npcId: 'kerem', title: 'Kerem\'in Plak & Caz Kütüphanesi', icon: '🎷',
      floorTheme: 'walnut', wallTheme: 'brick',
      activity: { label: '🎷 Plak Dinle & Sıcak Şarap', msg: 'Kerem nadir bir caz plağı koydu, yılbaşı havasına girdiniz!', soc: 22, hap: 24, fun: 20 },
      items: [
        { id: 'nk1', t: 'bookshelf_tall', x: -4.5, z: -3.2, rot: 0, col: '#78350f' },
        { id: 'nk2', t: 'bookshelf_tall', x: -1.8, z: -3.2, rot: 0, col: '#78350f' },
        { id: 'nk3', t: 'piano', x: 3.8, z: -2.6, rot: 0, col: '#451a03' },
        { id: 'nk4', t: 'sofa_velvet', x: -2.5, z: 1.8, rot: 2, col: '#065f46' },
        { id: 'nk5', t: 'fireplace', x: 4.5, z: 1.5, rot: 3, col: '#7c2d12' },
        { id: 'nk6', t: 'floor_lamp', x: -5.2, z: 1.8, rot: 0, col: '#f59e0b' },
      ]
    },
    zeynep: {
      npcId: 'zeynep', title: 'Zeynep\'in İskandinav Pastane Evi', icon: '🥐',
      floorTheme: 'cream', wallTheme: 'sage',
      activity: { label: '🥐 Taze Kruvasan & Matcha', msg: 'Zeynep fırından yeni çıkmış tarçınlı rulo ikram etti!', soc: 25, hunger: 38, hap: 22 },
      items: [
        { id: 'nz1', t: 'kitchen_island', x: 3.2, z: -1.8, rot: 0, col: '#f8fafc' },
        { id: 'nz2', t: 'kitchen_stove', x: 5.2, z: -3.2, rot: 0, col: '#e2e8f0' },
        { id: 'nz3', t: 'dining_set', x: -3.2, z: -1.5, rot: 0, col: '#d6d3d1' },
        { id: 'nz4', t: 'l_sofa', x: -3.0, z: 2.2, rot: 2, col: '#a7f3d0' },
        { id: 'nz5', t: 'monstera', x: 5.0, z: 2.5, rot: 0, col: '#10b981' },
        { id: 'nz6', t: 'christmas_tree', x: 0.4, z: -3.0, rot: 0, col: '#15803d' },
      ]
    },
  };

  return {
    ZONES, FLOOR_THEMES, WALL_THEMES, COLOR_SWATCHES, FURNITURE, VILLA_PRESETS,
    NEIGHBOR_HOUSES, NEIGHBOR_INTERIORS, WEATHER_MODES, GARDEN_CROPS, RECIPES, CAREERS, WARDROBE, QUESTS,
    NPCS, CHILD_QUESTIONS, MARKET_ITEMS, VACATIONS, RADIO_TRACKS, EMOTES,
    LIFE_EVENTS, COUPLE_QUIZ, BARISTA_ING, BARISTA_ORDERS, WHEEL_PRIZES, PETS, LEVEL_TITLES
  };
})();

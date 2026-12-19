/* =========================================================
   DOGALAND v3.0 — Complete Steam-Grade Data Catalog
   38+ Ingredients (Kitchen Fridge + Bar Cooler),
   35 Recipes (Breakfast, Cafe, Stone Oven, Main, Alcoholic & Non-Alcoholic Bar),
   Midnight Bar Shift, Bar Stools, Upgrades & Chain Branches
   ========================================================= */

window.DOGALAND_DATA = (() => {
  const INGREDIENTS = {
    // === MUTFAK BUZDOLABI: SEBZE & KAHVALTILIK ===
    egg: { id: 'egg', name: 'Köy Yumurtası', emoji: '🥚', cost: 8, category: 'kitchen', sub: 'breakfast' },
    tomato: { id: 'tomato', name: 'Çeri Domates', emoji: '🍅', cost: 9, category: 'kitchen', sub: 'breakfast', chopTo: 'chopped_veg' },
    pepper: { id: 'pepper', name: 'Yeşil Biber', emoji: '🫑', cost: 7, category: 'kitchen', sub: 'breakfast', chopTo: 'chopped_veg' },
    mushroom: { id: 'mushroom', name: 'Kültür Mantarı', emoji: '🍄', cost: 14, category: 'kitchen', sub: 'breakfast', chopTo: 'sliced_mushroom' },
    potato: { id: 'potato', name: 'Taze Patates', emoji: '🥔', cost: 9, category: 'kitchen', sub: 'breakfast', chopTo: 'cut_fries' },
    cauliflower: { id: 'cauliflower', name: 'Taze Karnabahar', emoji: '🥦', cost: 16, category: 'kitchen', sub: 'breakfast' },
    avocado: { id: 'avocado', name: 'Olğun Avokado', emoji: '🥑', cost: 22, category: 'kitchen', sub: 'breakfast' },
    bread: { id: 'bread', name: 'Ekşi Maya Ekmek', emoji: '🍞', cost: 9, category: 'kitchen', sub: 'breakfast' },
    cheese: { id: 'cheese', name: 'Eski Kaşar', emoji: '🧀', cost: 15, category: 'kitchen', sub: 'breakfast' },
    butter: { id: 'butter', name: 'Yayık Tereyağı', emoji: '🧈', cost: 11, category: 'kitchen', sub: 'breakfast' },
    sucuk: { id: 'sucuk', name: 'Kasap Sucuk', emoji: '🥓', cost: 24, category: 'kitchen', sub: 'breakfast', chopTo: 'sliced_sucuk' },
    pastirma: { id: 'pastirma', name: 'Kayseri Pastırma', emoji: '🥩', cost: 34, category: 'kitchen', sub: 'breakfast' },

    // === MUTFAK BUZDOLABI: ET, BALIK & ANA YEMEK ===
    minced_meat: { id: 'minced_meat', name: 'Dana Kıyma', emoji: '🍖', cost: 32, category: 'kitchen', sub: 'meat' },
    chicken: { id: 'chicken', name: 'Tavuk Göğsü', emoji: '🍗', cost: 28, category: 'kitchen', sub: 'meat', chopTo: 'diced_chicken' },
    burger_patty: { id: 'burger_patty', name: 'Dry-Aged Köfte', emoji: '🍔', cost: 36, category: 'kitchen', sub: 'meat' },
    salmon: { id: 'salmon', name: 'Norveç Somonu', emoji: '🐟', cost: 58, category: 'kitchen', sub: 'meat' },
    steak: { id: 'steak', name: 'Antrikot Bonfile', emoji: '🥩', cost: 72, category: 'kitchen', sub: 'meat' },

    // === MUTFAK BUZDOLABI: HAMUR, SÜT & TATLI ===
    dough: { id: 'dough', name: 'Artizan Hamur', emoji: '🥟', cost: 12, category: 'kitchen', sub: 'bakery', chopTo: 'rolled_dough' },
    pasta: { id: 'pasta', name: 'Taze Fettuccine', emoji: '🍝', cost: 16, category: 'kitchen', sub: 'bakery' },
    cream: { id: 'cream', name: 'Süt Kreması', emoji: '🥣', cost: 16, category: 'kitchen', sub: 'bakery' },
    cake_mix: { id: 'cake_mix', name: 'Cheesecake Harcı', emoji: '🍰', cost: 25, category: 'kitchen', sub: 'bakery' },
    chocolate: { id: 'chocolate', name: 'Belçika Çikolatası', emoji: '🍫', cost: 20, category: 'kitchen', sub: 'bakery' },
    strawberry: { id: 'strawberry', name: 'Taze Çilek', emoji: '🍓', cost: 15, category: 'kitchen', sub: 'bakery' },
    sushi_rice: { id: 'sushi_rice', name: 'Pirinç / Sushi Pirinci', emoji: '🍚', cost: 14, category: 'kitchen', sub: 'bakery' },
    kadayif: { id: 'kadayif', name: 'Tel Kadayıf', emoji: '🧶', cost: 18, category: 'kitchen', sub: 'bakery' },
    pistachio: { id: 'pistachio', name: 'Antep Fıstığı', emoji: '🟢', cost: 26, category: 'kitchen', sub: 'bakery' },

    // === MUTFAK BUZDOLABI: KAFE & ÇAY ===
    tea_leaf: { id: 'tea_leaf', name: 'Rize Filiz Çayı', emoji: '🍃', cost: 5, category: 'kitchen', sub: 'cafe' },
    coffee_bean: { id: 'coffee_bean', name: 'Arabica Çekirdek', emoji: '☕', cost: 14, category: 'kitchen', sub: 'cafe' },
    milk: { id: 'milk', name: 'Günlük Süt', emoji: '🥛', cost: 10, category: 'kitchen', sub: 'cafe' },
    orange: { id: 'orange', name: 'Finike Portakalı', emoji: '🍊', cost: 11, category: 'kitchen', sub: 'cafe' },
    yogurt: { id: 'yogurt', name: 'Köy Yoğurdu', emoji: '🥣', cost: 10, category: 'kitchen', sub: 'cafe' },
    cola: { id: 'cola', name: 'Soğuk Kola', emoji: '🥤', cost: 14, category: 'kitchen', sub: 'cafe' },

    // === BAR BUZDOLABI: ALKOLLÜ İÇKİLER (Seviye 3 + Bar Dolabı) ===
    gin: { id: 'gin', name: 'Botanik Cin', emoji: '🍾', cost: 42, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },
    vodka: { id: 'vodka', name: 'Premium Votka', emoji: '🧊', cost: 38, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },
    rum: { id: 'rum', name: 'Beyaz Rom', emoji: '🏴‍☠️', cost: 40, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },
    tequila: { id: 'tequila', name: 'Altın Tekila', emoji: '🌵', cost: 44, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },
    whiskey: { id: 'whiskey', name: 'İskoç Viskisi', emoji: '🥃', cost: 54, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },
    aperol: { id: 'aperol', name: 'İtalyan Aperol', emoji: '🍊', cost: 40, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },
    liqueur: { id: 'liqueur', name: 'Kahve Likörü', emoji: '🤎', cost: 32, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },
    prosecco: { id: 'prosecco', name: 'Soğuk Prosecco', emoji: '🥂', cost: 46, category: 'bar_fridge', sub: 'alcohol', alcoholic: true },

    // === BAR BUZDOLABI: ALKOLSÜZ MİKSER & ŞURUPLAR ===
    tonic: { id: 'tonic', name: 'Buzlu Tonik', emoji: '🫧', cost: 12, category: 'bar_fridge', sub: 'mixer', alcoholic: false },
    ginger_beer: { id: 'ginger_beer', name: 'Zencefil Gazozu', emoji: '🫚', cost: 15, category: 'bar_fridge', sub: 'mixer', alcoholic: false },
    lemonade: { id: 'lemonade', name: 'Ev Yapımı Limonata', emoji: '🍋', cost: 14, category: 'bar_fridge', sub: 'mixer', alcoholic: false },
    berry_syrup: { id: 'berry_syrup', name: 'Orman Meyvesi Özü', emoji: '🫐', cost: 18, category: 'bar_fridge', sub: 'mixer', alcoholic: false },
    rose_syrup: { id: 'rose_syrup', name: 'Isparta Gül Özü', emoji: '🌹', cost: 20, category: 'bar_fridge', sub: 'mixer', alcoholic: false },
    mint_lime: { id: 'mint_lime', name: 'Taze Nane & Lime', emoji: '🌿', cost: 12, category: 'bar_fridge', sub: 'mixer', alcoholic: false },
    hibiscus: { id: 'hibiscus', name: 'Soğuk Hibiskus', emoji: '🌺', cost: 14, category: 'bar_fridge', sub: 'mixer', alcoholic: false },
    soda_ice: { id: 'soda_ice', name: 'Maden Suyu & Buz', emoji: '🥤', cost: 8, category: 'bar_fridge', sub: 'mixer', alcoholic: false },

    // === HAZIRLANMIŞ ARA ÜRÜNLER ===
    chopped_veg: { id: 'chopped_veg', name: 'Doğranmış Sebze', emoji: '🥗', cost: 0, category: 'prepped' },
    sliced_sucuk: { id: 'sliced_sucuk', name: 'Dilim Sucuk', emoji: '🔴', cost: 0, category: 'prepped' },
    sliced_mushroom: { id: 'sliced_mushroom', name: 'Dilim Mantar', emoji: '🍄', cost: 0, category: 'prepped' },
    cut_fries: { id: 'cut_fries', name: 'Dilim Patates', emoji: '🍟', cost: 0, category: 'prepped' },
    rolled_dough: { id: 'rolled_dough', name: 'Açılmış Hamur', emoji: '🫓', cost: 0, category: 'prepped' },
    diced_chicken: { id: 'diced_chicken', name: 'Küp Tavuk', emoji: '🍖', cost: 0, category: 'prepped' },
    dirty_plate: { id: 'dirty_plate', name: 'Kirli Tabak', emoji: '🍽️', cost: 0, category: 'misc' },
  };

  const CATEGORIES = {
    breakfast: { id: 'breakfast', label: '🍳 Kahvaltı & Tost' },
    cafe: { id: 'cafe', label: '☕ Kafe & Tatlı' },
    oven: { id: 'oven', label: '🔥 Taş Fırın' },
    main: { id: 'main', label: '🍽️ Ana Yemek' },
    bar_alc: { id: 'bar_alc', label: '🍸 Alkollü Bar' },
    bar_zero: { id: 'bar_zero', label: '🌿 Alkolsüz Bar' },
  };

  const RECIPES = [
    // === KAHVALTI & TOST ===
    {
      id: 'karisik_tost', name: 'Sucuklu & Kaşarlı Tost', emoji: '🥪',
      category: 'breakfast', station: 'toaster', lateNight: true,
      ingredients: ['bread', 'butter', 'cheese', 'sliced_sucuk'],
      price: 135, unlockCost: 0, starter: true,
      steps: ['Sucuğu Doğrama Tahtasında dilimle.', 'Tost Makinesinde sucukları cızırdat, ekmeğe tereyağı + kaşar diz, kapağı bastırıp altın çıtır renginde çıkar!']
    },
    {
      id: 'pastirmali_tost', name: 'Pastırmalı Bazlama Tost', emoji: '🥖',
      category: 'breakfast', station: 'toaster', lateNight: true,
      ingredients: ['bread', 'butter', 'cheese', 'pastirma'],
      price: 185, unlockCost: 2600, starter: false,
      steps: ['Buzdolabından Kayseri Pastırma al.', 'Tost Makinesinde pastırmayı hafif mühürle, bol kaşar ve tereyağı ile çıtır bastır!']
    },
    {
      id: 'menemen', name: 'Bakır Sahanda Menemen', emoji: '🍳',
      category: 'breakfast', station: 'stove',
      ingredients: ['chopped_veg', 'butter', 'egg'],
      price: 150, unlockCost: 0, starter: true,
      steps: ['Domates veya Biberi Doğrama Tahtasında doğra.', 'Bakır Ocakta sebzeyi sotele, 2 yumurtayı kırıp ateşi yeşil bölgede tutarak pişir!']
    },
    {
      id: 'sucuklu_yumurta', name: 'Sahanda Sucuklu Yumurta', emoji: '🥘',
      category: 'breakfast', station: 'stove',
      ingredients: ['sliced_sucuk', 'egg'],
      price: 160, unlockCost: 0, starter: true,
      steps: ['Sucuğu dilimle, bakır sahanda kızartıp yumurtaları kıvamında pişir.']
    },
    {
      id: 'avokado_tost', name: 'Avokadolu Poşe Yumurta', emoji: '🥑',
      category: 'breakfast', station: 'prep',
      ingredients: ['avocado', 'bread', 'egg'],
      price: 215, unlockCost: 3400, starter: false,
      steps: ['Hazırlık Tezgahında ekşi maya ekmek üstüne ezilmiş avokado ve poşe yumurta diz.']
    },
    {
      id: 'serpme_tabak', name: 'Dogaland Serpme Kahvaltı', emoji: '🧺',
      category: 'breakfast', station: 'prep',
      ingredients: ['chopped_veg', 'cheese', 'bread', 'egg', 'butter'],
      price: 270, unlockCost: 4200, starter: false,
      steps: ['Sebze doğra ve Hazırlık Tezgahında peynir, tereyağı, ekmek ve yumurtayla zengin tabak kur.']
    },
    {
      id: 'kruvasan', name: 'Tereyağlı Kruvasan', emoji: '🥐',
      category: 'breakfast', station: 'oven', requiresTier: 2,
      ingredients: ['rolled_dough', 'butter'],
      price: 155, unlockCost: 3800, starter: false,
      steps: ['Hamuru aç, Taş Fırında altın sarısı kabarana dek pişir.']
    },

    // === KAFE & TATLI ===
    {
      id: 'cay', name: 'İnce Belli Rize Çayı', emoji: '🫖',
      category: 'cafe', station: 'coffee',
      ingredients: ['tea_leaf'],
      price: 45, unlockCost: 0, starter: true,
      steps: ['Kahve & Çay Barında tam dem oranında ince belli bardağa doldur.']
    },
    {
      id: 'turk_kahvesi', name: 'Bol Köpüklü Türk Kahvesi', emoji: '☕',
      category: 'cafe', station: 'coffee',
      ingredients: ['coffee_bean'],
      price: 95, unlockCost: 0, starter: true,
      steps: ['Bakır cezvede köpüğü altın çizgide yakala!']
    },
    {
      id: 'latte', name: 'Kadife Caffe Latte', emoji: '🥛',
      category: 'cafe', station: 'coffee',
      ingredients: ['coffee_bean', 'milk'],
      price: 135, unlockCost: 1500, starter: false,
      steps: ['Espresso ve kadife süt köpüğünü yeşil çizgide birleştir.']
    },
    {
      id: 'portakal_suyu', name: 'Taze Sıkma Portakal', emoji: '🧃',
      category: 'cafe', station: 'coffee',
      ingredients: ['orange'],
      price: 115, unlockCost: 2200, starter: false,
      steps: ['Finike portakallarını taze sıkıp soğuk servis et.']
    },
    {
      id: 'iced_latte', name: 'Iced Caramel Latte', emoji: '🧋',
      category: 'cafe', station: 'coffee',
      ingredients: ['coffee_bean', 'milk', 'cream'],
      price: 165, unlockCost: 4200, starter: false,
      steps: ['Buzlu espresso, süt ve kremayı barista kıvamında hazırla.']
    },
    {
      id: 'waffle', name: 'Çilekli Belçika Waffle', emoji: '🧇',
      category: 'cafe', station: 'prep',
      ingredients: ['dough', 'chocolate', 'strawberry', 'cream'],
      price: 235, unlockCost: 5800, starter: false,
      steps: ['Hazırlık Tezgahında sıcak waffle üstüne Belçika çikolatası, taze çilek ve krema ekle.']
    },
    {
      id: 'san_sebastian', name: 'San Sebastian Cheesecake', emoji: '🍰',
      category: 'cafe', station: 'oven', requiresTier: 2,
      ingredients: ['cake_mix', 'cream', 'egg', 'chocolate'],
      price: 295, unlockCost: 11000, starter: false,
      steps: ['Taş Fırında üstü karamelize olana dek pişirip çikolata sosla servis et.']
    },
    {
      id: 'ayran', name: 'Bol Köpüklü Yayık Ayran', emoji: '🥛',
      category: 'cafe', station: 'coffee', lateNight: true,
      ingredients: ['yogurt'],
      price: 65, unlockCost: 600, starter: false,
      steps: ['Buzdolabından Köy Yoğurdu alıp İçecek Barında bol köpüklü yayık ayran çırp!']
    },
    {
      id: 'kola', name: 'Buzlu Kola', emoji: '🥤',
      category: 'cafe', station: 'coffee', lateNight: true,
      ingredients: ['cola'],
      price: 75, unlockCost: 900, starter: false,
      steps: ['Buzdolabından Soğuk Kola alıp İçecek Barında buzlu bardakta servis et!']
    },
    {
      id: 'muhallebi', name: 'Damla Sakızlı Muhallebi', emoji: '🍮',
      category: 'cafe', station: 'stove', lateNight: true,
      ingredients: ['milk', 'cream', 'pistachio'],
      price: 165, unlockCost: 2400, starter: false,
      steps: ['Bakır Ocakta süt ve kremayı ağır ağır kıvam alana kadar pişir, üstüne Antep fıstığı serp!']
    },
    {
      id: 'magnolia', name: 'Çilekli Muhallebili Magnolia', emoji: '🍓',
      category: 'cafe', station: 'prep', lateNight: true,
      ingredients: ['milk', 'cream', 'strawberry'],
      price: 210, unlockCost: 3900, starter: false,
      steps: ['Hazırlık Tezgahında ipeksi sütlü muhallebiyi taze çilek dilimleriyle kat kat kuplara diz!']
    },
    {
      id: 'firin_sutlac', name: 'Karamelize Fırın Sütlaç', emoji: '🥣',
      category: 'cafe', station: 'oven', requiresTier: 2, lateNight: true,
      ingredients: ['milk', 'sushi_rice', 'cream'],
      price: 195, unlockCost: 4200, starter: false,
      steps: ['Toprak güveçte sütlü pirinci Taş Fırında üzeri nar gibi kızarana kadar fırınla!']
    },
    {
      id: 'tiramisu', name: 'İtalyan Tiramisu', emoji: '🍰',
      category: 'cafe', station: 'prep', lateNight: true,
      ingredients: ['cake_mix', 'cream', 'coffee_bean', 'chocolate'],
      price: 245, unlockCost: 4800, starter: false,
      steps: ['Arabica espresso ile ıslatılmış pandispanya, mascarpone krema ve kakao dokunuşuyla hazırla!']
    },
    {
      id: 'sutlu_nuriye', name: 'Fındıklı & Sütlü Nuriye', emoji: '🍯',
      category: 'cafe', station: 'oven', requiresTier: 2, lateNight: true,
      ingredients: ['rolled_dough', 'milk', 'butter', 'pistachio'],
      price: 265, unlockCost: 6200, starter: false,
      steps: ['Hamuru aç, tereyağı ve fıstıkla Taş Fırında çıtırlaştır, hafif sütlü şerbetiyle taçlandır!']
    },
    {
      id: 'kunefe', name: 'Antep Fıstıklı Sıcak Künefe', emoji: '🧀',
      category: 'cafe', station: 'oven', requiresTier: 2, lateNight: true,
      ingredients: ['kadayif', 'cheese', 'pistachio', 'butter'],
      price: 285, unlockCost: 6800, starter: false,
      steps: ['Tel kadayıf ve uzayan peyniri tereyağlı tepside Taş Fırında kızart, bol Antep fıstığıyla sıcak çıkar!']
    },
    {
      id: 'baklava', name: 'Antep Fıstıklı Çıtır Baklava', emoji: '🥮',
      category: 'cafe', station: 'oven', requiresTier: 2, lateNight: true,
      ingredients: ['rolled_dough', 'butter', 'pistachio'],
      price: 310, unlockCost: 7600, starter: false,
      steps: ['İncecik açılmış hamuru tereyağı ve bol Antep fıstığıyla Taş Fırında altın çıtır pişir!']
    },

    // === TAŞ FIRIN ===
    {
      id: 'kasarli_pide', name: 'Kaşarlı Sucuklu Pide', emoji: '🫓',
      category: 'oven', station: 'oven', requiresTier: 2,
      ingredients: ['rolled_dough', 'cheese', 'sliced_sucuk'],
      price: 255, unlockCost: 5500, starter: false,
      steps: ['Hamuru aç, Taş Fırında kaşar & sucuk dizip nar gibi kızarınca kürekle çıkar.']
    },
    {
      id: 'lahmacun', name: 'Taş Fırın Lahmacun', emoji: '🌮',
      category: 'oven', station: 'oven', requiresTier: 2,
      ingredients: ['rolled_dough', 'minced_meat', 'chopped_veg'],
      price: 265, unlockCost: 6500, starter: false,
      steps: ['Açılmış hamuru kıymalı harçla fırına verip çıtırlaşma bölgesinde çıkar.']
    },
    {
      id: 'kiremit_mantar', name: 'Kiremitte Kaşarlı Mantar', emoji: '🍲',
      category: 'oven', station: 'oven', requiresTier: 2, lateNight: true,
      ingredients: ['sliced_mushroom', 'butter', 'cheese'],
      price: 225, unlockCost: 7200, starter: false,
      steps: ['Mantarı Doğrama Tahtasında dilimle, tereyağı ve kaşarla Taş Fırında fokurdat!']
    },
    {
      id: 'pizza', name: 'Dogaland Özel Pizza', emoji: '🍕',
      category: 'oven', station: 'oven', requiresTier: 2, lateNight: true,
      ingredients: ['rolled_dough', 'chopped_veg', 'cheese', 'sliced_sucuk'],
      price: 340, unlockCost: 9200, starter: false,
      steps: ['Hamuru aç, Taş Fırında altın kenarlı pişir.']
    },
    {
      id: 'truf_pizza', name: 'Trüflü Mantarlı Pizza', emoji: '🍄',
      category: 'oven', station: 'oven', requiresTier: 3, lateNight: true,
      ingredients: ['rolled_dough', 'sliced_mushroom', 'cheese', 'cream'],
      price: 410, unlockCost: 15500, starter: false,
      steps: ['Hamuru aç, mantar ve krema sosla Taş Fırında çıtır pişir.']
    },

    // === ANA YEMEK & ATIŞTIRMALIK ===
    {
      id: 'citir_patates', name: 'Baharatlı Çıtır Patates', emoji: '🍟',
      category: 'main', station: 'stove', lateNight: true,
      ingredients: ['cut_fries', 'butter', 'cheese'],
      price: 155, unlockCost: 2400, starter: false,
      steps: ['Patatesi Doğrama Tahtasında dilimle, Bakır Ocakta altın çıtır kızart! Gece barının favorisi.']
    },
    {
      id: 'tavuk_makarna', name: 'Kremalı Tavuklu Fettuccine', emoji: '🍝',
      category: 'main', station: 'stove',
      ingredients: ['diced_chicken', 'pasta', 'cream'],
      price: 315, unlockCost: 8000, starter: false,
      steps: ['Tavuğu doğra, ocakta krema ve fettuccine ile ideal ateşte çektir.']
    },
    {
      id: 'mantarli_makarna', name: 'Mantarlı Kremalı Penne', emoji: '🍜',
      category: 'main', station: 'stove',
      ingredients: ['sliced_mushroom', 'pasta', 'cream', 'cheese'],
      price: 295, unlockCost: 9500, starter: false,
      steps: ['Mantarı dilimle, krema ve kaşarla ocakta bağla.']
    },
    {
      id: 'dogaland_burger', name: 'Dogaland İmza Burger', emoji: '🍔',
      category: 'main', station: 'stove', lateNight: true,
      ingredients: ['burger_patty', 'bread', 'cheese', 'chopped_veg'],
      price: 360, unlockCost: 12500, starter: false,
      steps: ['Sebzeyi doğra, köfteyi ocakta mühürleyip peynir eriyince birleştir.']
    },
    {
      id: 'klasik_hamburger', name: 'Klasik Cheeseburger', emoji: '🍔',
      category: 'main', station: 'stove', lateNight: true,
      ingredients: ['burger_patty', 'bread', 'cheese'],
      price: 240, unlockCost: 2900, starter: false,
      steps: ['Bakır Ocakta sulu hamburger köftesini eriyen kaşar ve sıcak ekmekle hızlıca hazırla!']
    },
    {
      id: 'karnabahar_yemegi', name: 'Kıymalı Karnabahar Yemeği', emoji: '🥦',
      category: 'main', station: 'stove',
      ingredients: ['cauliflower', 'minced_meat', 'chopped_veg', 'butter'],
      price: 215, unlockCost: 3200, starter: false,
      steps: ['Sebzeyi doğra; Bakır Ocakta taze karnabahar, dana kıyma ve tereyağıyla ev yemeği tadında pişir!']
    },
    {
      id: 'sushi', name: 'Somonlu & Avokadolu Sushi', emoji: '🍣',
      category: 'main', station: 'prep', requiresTier: 2, lateNight: true,
      ingredients: ['sushi_rice', 'salmon', 'avocado'],
      price: 420, unlockCost: 9800, starter: false,
      steps: ['Hazırlık Tezgahında sushi pirinci, Norveç somonu ve olgun avokadoyu özenle sarıp dilimle!']
    },
    {
      id: 'izgara_somon', name: 'Tereyağlı Izgara Somon', emoji: '🐟',
      category: 'main', station: 'stove', requiresTier: 3,
      ingredients: ['salmon', 'butter', 'chopped_veg'],
      price: 490, unlockCost: 20000, starter: false,
      steps: ['Sebzeyi doğra, Norveç somonunu tereyağında nar gibi mühürle!']
    },
    {
      id: 'antrikot_steak', name: 'Tereyağlı Antrikot Steak', emoji: '🥩',
      category: 'main', station: 'stove', requiresTier: 3,
      ingredients: ['steak', 'butter', 'sliced_mushroom'],
      price: 590, unlockCost: 26000, starter: false,
      steps: ['Mantarı dilimle, antrikotu yüksek ateşte mühürleyip tereyağı ile dinlendir.']
    },

    // === ALKOLLÜ BAR (Seviye 3 + Bar İçecek Dolabı!) ===
    {
      id: 'mojito', name: 'Klasik Naneli Mojito', emoji: '🍹',
      category: 'bar_alc', station: 'bar', requiresBar: true, alcoholic: true, lateNight: true,
      ingredients: ['rum', 'mint_lime', 'soda_ice'],
      price: 345, unlockCost: 0, starter: false, autoUnlockWithBar: true,
      steps: ['Bar Dolabından Beyaz Rom + Nane & Lime + Soda & Buz seçip shakerda çalkala!']
    },
    {
      id: 'gin_tonic', name: 'Botanik Gin Tonic', emoji: '🍸',
      category: 'bar_alc', station: 'bar', requiresBar: true, alcoholic: true, lateNight: true,
      ingredients: ['gin', 'tonic', 'mint_lime'],
      price: 360, unlockCost: 0, starter: false, autoUnlockWithBar: true,
      steps: ['Bar Dolabından Botanik Cin + Buzlu Tonik + Nane & Lime seçip karıştır!']
    },
    {
      id: 'espresso_martini', name: 'Espresso Martini', emoji: '🥃',
      category: 'bar_alc', station: 'bar', requiresBar: true, alcoholic: true, lateNight: true,
      ingredients: ['vodka', 'liqueur', 'coffee_bean'],
      price: 445, unlockCost: 14000, starter: false,
      steps: ['Premium Votka + Kahve Likörü + taze espressoyu köpürene dek shakerda çalkala!']
    },
    {
      id: 'margarita', name: 'Frozen Lime Margarita', emoji: '🥂',
      category: 'bar_alc', station: 'bar', requiresBar: true, alcoholic: true, lateNight: true,
      ingredients: ['tequila', 'mint_lime', 'lemonade'],
      price: 410, unlockCost: 16500, starter: false,
      steps: ['Altın Tekila + Nane & Lime + Limonata ile buzlu shaker çalkala!']
    },
    {
      id: 'aperol_spritz', name: 'Dogaland Sunset Spritz', emoji: '🍷',
      category: 'bar_alc', station: 'bar', requiresBar: true, alcoholic: true, lateNight: true,
      ingredients: ['aperol', 'prosecco', 'soda_ice'],
      price: 395, unlockCost: 19000, starter: false,
      steps: ['İtalyan Aperol + Soğuk Prosecco + Soda & Buz ile gün batımı rengini yakala!']
    },
    {
      id: 'whiskey_sour', name: 'Smoky Whiskey Sour', emoji: '🥃',
      category: 'bar_alc', station: 'bar', requiresBar: true, alcoholic: true, lateNight: true,
      ingredients: ['whiskey', 'lemonade', 'soda_ice'],
      price: 485, unlockCost: 23000, starter: false,
      steps: ['İskoç Viskisi + Ev Yapımı Limonata + Buz ile güçlü shaker çalkala!']
    },
    {
      id: 'signature_doga', name: "Doğa'nın Özel Gül Kokteyli", emoji: '🌹',
      category: 'bar_alc', station: 'bar', requiresBar: true, alcoholic: true, lateNight: true,
      ingredients: ['gin', 'prosecco', 'rose_syrup'],
      price: 640, unlockCost: 35000, starter: false,
      steps: ['VIP İmza Kokteyl: Botanik Cin + Prosecco + Isparta Gül Özü!']
    },

    // === ALKOLSÜZ BAR / MOCKTAIL (Seviye 3 + Bar İçecek Dolabı!) ===
    {
      id: 'virgin_mojito', name: 'Virgin Naneli Mojito (Alkolsüz)', emoji: '🌿',
      category: 'bar_zero', station: 'bar', requiresBar: true, alcoholic: false, lateNight: true,
      ingredients: ['mint_lime', 'lemonade', 'soda_ice'],
      price: 210, unlockCost: 0, starter: false, autoUnlockWithBar: true,
      steps: ['Alkolsüz Ferahlık: Bar Dolabından Nane & Lime + Limonata + Soda & Buz karıştır!']
    },
    {
      id: 'berry_sunset', name: 'Berry Sunset Mocktail (Alkolsüz)', emoji: '🫐',
      category: 'bar_zero', station: 'bar', requiresBar: true, alcoholic: false, lateNight: true,
      ingredients: ['berry_syrup', 'lemonade', 'soda_ice'],
      price: 235, unlockCost: 9000, starter: false,
      steps: ['Orman Meyvesi Özü + Limonata + Soda & Buz ile rengarenk alkolsüz kokteyl!']
    },
    {
      id: 'ginger_fizz', name: 'Zencefilli Lime Fizz (Alkolsüz)', emoji: '🫚',
      category: 'bar_zero', station: 'bar', requiresBar: true, alcoholic: false, lateNight: true,
      ingredients: ['ginger_beer', 'mint_lime', 'tonic'],
      price: 225, unlockCost: 11000, starter: false,
      steps: ['Zencefil Gazozu + Nane & Lime + Buzlu Tonik ile keskin alkolsüz mix!']
    },
    {
      id: 'hibiscus_cooler', name: 'Gül & Hibiskus Cooler (Alkolsüz)', emoji: '🌺',
      category: 'bar_zero', station: 'bar', requiresBar: true, alcoholic: false, lateNight: true,
      ingredients: ['hibiscus', 'rose_syrup', 'soda_ice'],
      price: 255, unlockCost: 13500, starter: false,
      steps: ['Soğuk Hibiskus + Isparta Gül Özü + Soda & Buz ile imza alkolsüz serinlik!']
    },
  ];

  const VENUE_TIERS = [
    { tier: 1, name: 'Dogaland Mahalle Kahvaltıcısı & Kafe', cost: 0, tables: 3, dailyRent: 280, hasOven: false, hasOnline: false, hasBar: false, closeHour: 20, desc: 'Sıcak ahşap zeminli butik kafe! 3 masa, Tost Makinesi, Bakır Ocak ve Kahve Barı. Mesai: 08:00–20:00.' },
    { tier: 2, name: 'Dogaland Kafe, Taş Fırın & Express', cost: 18000, tables: 5, dailyRent: 680, hasOven: true, hasOnline: true, hasBar: false, closeHour: 22, desc: 'Taş Fırın, 5 masa, Online Sipariş, Çiftler (2 kişi) + 💐 Gülsemin Hanım & Nurten Hanım ücretsiz mutfak desteğine gelir!' },
    { tier: 3, name: 'Dogaland Bistro & Gece Kokteyl Barı', cost: 65000, tables: 8, dailyRent: 1450, hasOven: true, hasOnline: true, hasBar: true, closeHour: 26, desc: 'Neon Kokteyl Barı + 2 Bar Taburesi + 3–4 kişilik kalabalık masalar & Kasa Görevlisi açılır! Gece 02:00 mesaisi.' },
    { tier: 4, name: 'Dogaland Fine-Dining & Gece Lounge', cost: 220000, tables: 10, dailyRent: 3200, hasOven: true, hasOnline: true, hasBar: true, closeHour: 27, desc: '10 oturma alanı, VIP konuklar, Gastronomi Eleştirmenleri ve gece 03:00\'e kadar +%35 bahşiş prestiji!' },
    { tier: 5, name: 'Dogaland Zincir Restoran İmparatorluğu', cost: 750000, tables: 10, dailyRent: 6500, hasOven: true, hasOnline: true, hasBar: true, closeHour: 27, desc: 'İmparatorluk zirvesi! Tüm Türkiye şubeleri açılır ve marka değerin katlanır.' },
  ];

  const UPGRADES = [
    { id: 'fast_knife', tab: 'equipment', name: 'Şam Çeliği Şef Bıçağı', emoji: '🔪', cost: 2400, desc: 'Doğrama & hamur açma hamle sayısı %40 azalır.' },
    { id: 'pro_toaster', tab: 'equipment', name: 'Döküm Granit Tost Makinesi', emoji: '🥪', cost: 3200, desc: 'Tost ekmeği, sucuk ve pastırma %35 daha hızlı ve güvenli kızarır.' },
    { id: 'turbo_stove', tab: 'equipment', name: 'Bakır Profesyonel Ocak', emoji: '🔥', cost: 6200, desc: 'Ocak pişirme hızı %35 artar, yeşil kalite bölgesi genişler.' },
    { id: 'pro_espresso', tab: 'equipment', name: 'İtalyan Pirinç Espresso Makinesi', emoji: '☕', cost: 4800, desc: 'Kahve köpük bölgesi genişler, kalite puanı +%10 artar.' },
    { id: 'stone_oven_pro', tab: 'equipment', name: 'Turbo Odun Taş Fırını', emoji: '🧱', cost: 14500, requiresTier: 2, desc: 'Fırın yemekleri %35 daha hızlı ve çıtır pişer.' },
    { id: 'bar_fridge_upgrade', tab: 'equipment', name: 'Bar İçecek Dolabı & Soğutucu', emoji: '🧊', cost: 18000, requiresTier: 3, desc: 'ZORUNLU BAR EKİPMANI! Alkollü içkiler + alkolsüz mikserler için cam kapaklı LED soğutucuyu açar.' },
    { id: 'speed_shaker', tab: 'equipment', name: 'Kristal Miksoloji Shaker Seti', emoji: '🍸', cost: 22000, requiresTier: 3, desc: 'Kokteyl & mocktail çalkalama yarıya iner, bar bahşişi +%20 artar.' },
    { id: 'speed_shoes', tab: 'equipment', name: 'Ortopedik Şef Ayakkabısı', emoji: '👟', cost: 3800, desc: 'Fatih ve Doğa %22 daha hızlı yürür.' },
    { id: 'cozy_decor', tab: 'staff', name: 'Sıcak Avize & Zeytin Ağaçları', emoji: '🪴', cost: 5500, desc: 'Müşteri sabrı +%20 artar, kalite bahşişi +%15 yükselir.' },
    { id: 'acoustic_music', tab: 'staff', name: 'Plak Çalar & Gece DJ Kabini', emoji: '🎵', cost: 16000, desc: 'Müşteri akışı hızlanır, gece barında VIP & Eleştirmen şansı +%14 artar.' },
    { id: 'busboy_staff', tab: 'staff', name: 'Temizlik Görevlisi (₺220/gün)', emoji: '🧹', cost: 5500, dailyWage: 220, requiresTier: 2, desc: 'Kirli masalara koşup tabakları lavaboda yıkar, yere dökülen içecekleri paspaslar!' },
    { id: 'waiter_staff', tab: 'staff', name: 'Salon Garsonu (₺280/gün)', emoji: '🧾', cost: 8500, dailyWage: 280, requiresTier: 2, desc: 'Müşterilere menü verip sipariş alır ve ortak tezgahtaki hazır yemekleri servis eder!' },
    { id: 'cashier_staff', tab: 'staff', name: 'Kasa & Karşılama Görevlisi (₺340/gün)', emoji: '💼', cost: 12000, dailyWage: 340, requiresTier: 3, desc: 'Kasada durur; kapıdaki misafir ve grupları masalara oturtur, hesapları tahsil eder!' },
    { id: 'marketing_campaign', tab: 'staff', name: 'Gastronomi & Sosyal Medya Reklamı', emoji: '📣', cost: 42000, desc: 'Salon, gece barı ve online sipariş yoğunluğu kalıcı artar.' },
  ];

  const BRANCHES = [
    { id: 'branch_kadikoy', name: 'Dogaland Kadıköy (İstanbul)', emoji: '🌉', cost: 180000, dailyIncome: 4800, requiresTier: 4, desc: 'Moda sahilinde ikinci şube! Günlük net +₺4.800.' },
    { id: 'branch_alsancak', name: 'Dogaland Alsancak (İzmir)', emoji: '🌴', cost: 260000, dailyIncome: 7400, requiresTier: 4, desc: 'Kordon boyunda kahvaltı & kokteyl bistrosu. Günlük net +₺7.400.' },
    { id: 'branch_antalya', name: 'Dogaland Kaleiçi (Antalya)', emoji: '☀️', cost: 390000, dailyIncome: 11500, requiresTier: 5, desc: 'Turistik butik restoran & gece barı. Günlük net +₺11.500.' },
    { id: 'branch_ankara', name: 'Dogaland Tunalı (Ankara)', emoji: '🏛️', cost: 520000, dailyIncome: 16200, requiresTier: 5, desc: 'Fine-dining şubesi. Günlük net +₺16.200.' },
    { id: 'branch_bodrum', name: 'Dogaland Marina Lounge (Bodrum)', emoji: '⛵', cost: 850000, dailyIncome: 28000, requiresTier: 5, desc: 'İmparatorluğun tacı! Günlük net +₺28.000.' },
  ];

  // 1020x620 Sahne İstasyon Koordinatları
  const STATIONS = [
    { id: 'fridge', type: 'fridge', name: 'Mutfak Dolabı', x: 20, y: 24, w: 94, h: 66 },
    { id: 'prep', type: 'prep', name: 'Doğrama Tahtası', x: 126, y: 24, w: 104, h: 66 },
    { id: 'toaster', type: 'toaster', name: 'Tost Makinesi', x: 242, y: 24, w: 102, h: 66 },
    { id: 'stove1', type: 'stove', name: 'Bakır Ocak', x: 356, y: 24, w: 110, h: 66 },
    { id: 'oven', type: 'oven', name: 'Taş Fırın', x: 478, y: 24, w: 106, h: 66, requiresTier: 2 },
    { id: 'coffee', type: 'coffee', name: 'Kahve & Çay', x: 596, y: 24, w: 102, h: 66 },

    // Doğu Kanadı: Bar İçecek Dolabı + Neon Kokteyl Bar
    { id: 'bar_fridge', type: 'bar_fridge', name: 'Bar Dolabı', x: 752, y: 32, w: 86, h: 72, requiresTier: 3, requiresUpgrade: 'bar_fridge_upgrade' },
    { id: 'bar', type: 'bar', name: 'Neon Kokteyl Bar', x: 848, y: 32, w: 150, h: 72, requiresTier: 3 },

    // Orta Tezgah (Lavabo, Ortak Tezgah, Kasa/Karşılama, Online Paketleme)
    { id: 'sink', type: 'sink', name: 'Lavabo', x: 20, y: 158, w: 90, h: 56 },
    { id: 'pass', type: 'pass', name: 'Ortak Tezgah', x: 174, y: 160, w: 168, h: 54 },
    { id: 'register', type: 'register', name: 'Kasa & Karşılama', x: 396, y: 160, w: 156, h: 54 },
    { id: 'pack', type: 'pack', name: 'Online Paketleme', x: 594, y: 160, w: 118, h: 54, requiresTier: 2 },
  ];

  // 8 Salon Masası + 2 Bar Taburesi (Tier 3+)
  const TABLE_LAYOUT = [
    { id: 1, x: 90, y: 292, minTier: 1 },
    { id: 2, x: 288, y: 292, minTier: 1 },
    { id: 3, x: 488, y: 292, minTier: 1 },
    { id: 4, x: 690, y: 292, minTier: 2 },
    { id: 5, x: 874, y: 292, minTier: 2 },
    { id: 6, x: 140, y: 454, minTier: 3 },
    { id: 7, x: 344, y: 454, minTier: 4 },
    { id: 8, x: 650, y: 454, minTier: 4 },
    { id: 9, x: 785, y: 172, minTier: 3, isBarSeat: true },
    { id: 10, x: 905, y: 172, minTier: 3, isBarSeat: true },
  ];

  const CUSTOMER_APPEARANCES = [
    { skin: '#f6d2b0', hair: '#2c1d15', outfit: '#c94c4c', pants: '#2d3748' },
    { skin: '#ecc098', hair: '#6b3a1f', outfit: '#3b6998', pants: '#1f2937' },
    { skin: '#fde0c2', hair: '#d49a3a', outfit: '#3d8b6b', pants: '#2c2520' },
    { skin: '#d8a478', hair: '#181414', outfit: '#7c4d8b', pants: '#1e293b' },
    { skin: '#f6d2b0', hair: '#8d3b1b', outfit: '#d97736', pants: '#374151' },
    { skin: '#e8bc96', hair: '#3b332f', outfit: '#b85d7b', pants: '#26211e' },
    { skin: '#f5cfa8', hair: '#111827', outfit: '#0f766e', pants: '#1e293b' },
    { skin: '#e2b48c', hair: '#92400e', outfit: '#9333ea', pants: '#1f2937' },
  ];

  const CUSTOMER_NAMES = [
    'Mert', 'Zeynep', 'Kerem', 'Elif', 'Burak', 'Selin', 'Emre', 'Defne',
    'Can', 'İrem', 'Arda', 'Ece', 'Kaan', 'Melis', 'Oğuz', 'Deniz', 'Buse', 'Alp', 'Ceren', 'Umut'
  ];

  function getRecipe(id) { return RECIPES.find((r) => r.id === id) || null; }
  function getIngredient(id) { return INGREDIENTS[id] || null; }
  function getItemMeta(id) {
    if (!id) return null;
    if (INGREDIENTS[id]) return INGREDIENTS[id];
    const r = getRecipe(id);
    if (r) return { id: r.id, name: r.name, emoji: r.emoji, isDish: true, price: r.price, alcoholic: !!r.alcoholic };
    if (id.startsWith('bag:')) return { id, name: 'Online Kurye Paketi', emoji: '🛍️', isBag: true };
    return { id, name: id, emoji: '❓' };
  }
  function formatTL(amount) {
    const n = Math.round(amount || 0);
    return (n < 0 ? '-₺' : '₺') + Math.abs(n).toLocaleString('tr-TR');
  }
  function formatClock(clockMinutes) {
    const totalM = Math.floor(clockMinutes);
    const h = Math.floor(totalM / 60) % 24;
    const m = totalM % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  return {
    INGREDIENTS, CATEGORIES, RECIPES, VENUE_TIERS, UPGRADES, BRANCHES,
    STATIONS, TABLE_LAYOUT, CUSTOMER_APPEARANCES, CUSTOMER_NAMES,
    getRecipe, getIngredient, getItemMeta, formatTL, formatClock,
  };
})();

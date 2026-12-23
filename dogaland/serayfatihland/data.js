window.SF_DATA = (function () {
  // 1) 5 x 16'LIK "BU MU, O MU?" ELEME TURNUVALARI
  const TOURNAMENTS = [
    {
      id: 'ist_dates', title: 'İstanbul Avrupa En İyi Date', icon: '🌃', desc: '16 efsane İstanbul buluşma noktası kapışıyor!',
      items: [
        { name: 'Bebek Sahil Yürüyüşü', icon: '🌊', sub: 'Kahve elde Boğaz esintisi' },
        { name: 'Karaköy Butik Kafe', icon: '☕', sub: 'Üçüncü dalga kahve & tatlı' },
        { name: 'Galata Akşamı & Teras', icon: '🗼', sub: 'Işıklı sokaklar & manzara' },
        { name: 'Beylikdüzü West Marina', icon: '⛵', sub: 'Tekneler karşısında akşam yemeği' },
        { name: 'Bakırköy Sahil & Dondurma', icon: '🍦', sub: 'Gün batımında uzun yürüyüş' },
        { name: 'Arnavutköy Balık Keyfi', icon: '🐟', sub: 'Deniz kenarı meze & sohbet' },
        { name: 'Cihangir Kedili Kahve', icon: '🐱', sub: 'Sakin sokak & kahkaha' },
        { name: 'Florya Atatürk Ormanı', icon: '🌲', sub: 'Doğa yürüyüşü & piknik' },
        { name: 'Emirgan Korusu Kahvaltı', icon: '🥐', sub: 'Hafta sonu serpme şöleni' },
        { name: 'Nişantaşı Vitrin & Tatlı', icon: '🛍️', sub: 'Şık akşam gezmesi' },
        { name: 'Balat Renkli Sokaklar', icon: '📸', sub: 'Fotoğraf & antika keşfi' },
        { name: 'Yeniköy Boğaz Kahvaltısı', icon: '🍳', sub: 'Sakin pazar sabahı' },
        { name: 'Ortaköy Kumpir & Waffle', icon: '🧇', sub: 'Köprü ışıkları altında' },
        { name: 'İstinyePark IMAX Sinema', icon: '🎬', sub: 'Büyük boy mısır & film' },
        { name: 'Evde Şömine & Sıcak Şarap', icon: '🔥', sub: 'Battaniye + yılbaşı ışıkları' },
        { name: 'Boğaz Gece Tekne Turu', icon: '🛳️', sub: 'İki yaka ışıkları arasında' },
      ]
    },
    {
      id: 'food_cup', title: 'Yemek & Kahve Şampiyonası', icon: '🍽️', desc: 'Bu akşam ne yesek tartışmasına kesin çözüm!',
      items: [
        { name: 'Tereyağlı İskender', icon: '🥩', sub: 'Cızırdayan efsane' },
        { name: 'Suşi & Ramen Gecesi', icon: '🍣', sub: 'Soya soslu şık akşam' },
        { name: 'Odun Fırını Pizza', icon: '🍕', sub: 'İnce hamur, bol mozzarella' },
        { name: 'Dev Serpme Kahvaltı', icon: '🧀', sub: 'Sınırsız çay & sıcak pişi' },
        { name: 'Mersin Tantuni', icon: '🌯', sub: 'Bol limonlu, acılı' },
        { name: 'Sarımsaklı Ev Mantısı', icon: '🥟', sub: 'Naneli tereyağlı sos' },
        { name: 'Trüflü Smash Burger', icon: '🍔', sub: 'Çıtır patates eşliğinde' },
        { name: 'San Sebastian Cheesecake', icon: '🍰', sub: 'Akışkan Belçika çikolatası' },
        { name: 'Tarçınlı Kış Latte', icon: '☕', sub: 'Sıcacık yılbaşı kokusu' },
        { name: 'Zurna Hatay Dürüm', icon: '🌶️', sub: 'Gece yarısı kurtarıcısı' },
        { name: 'Kremalı Makarna & Şarap', icon: '🍝', sub: 'Romantik İtalyan akşamı' },
        { name: 'Fıstıklı Sıcak Künefe', icon: '🍯', sub: 'Kaymaklı final' },
        { name: 'Belçika Waffle', icon: '🧇', sub: 'Çilek + muz + fındık' },
        { name: 'Midye & Yarım Kokoreç', icon: '🥖', sub: 'Gece 01:00 İstanbul klasiği' },
        { name: 'Taze Kruvasan & Flat White', icon: '🥐', sub: 'Pazar sabahı lüksü' },
        { name: 'Mercimek Çorbası & Börek', icon: '🍲', sub: 'Kar yağarken en iyisi' },
      ]
    },
    {
      id: 'holiday_cup', title: 'Hayaldeki Çift Tatili', icon: '✈️', desc: 'Valizleri nereye topluyoruz?',
      items: [
        { name: 'Kapadokya Balon & Mağara Otel', icon: '🎈', sub: 'Gün doğumunda şömine' },
        { name: 'İtalya Amalfi & Positano', icon: '🍋', sub: 'Limon kokulu Akdeniz' },
        { name: 'Kaş & Kekova Tekne', icon: '⛵', sub: 'Turkuaz koylarda huzur' },
        { name: 'Paris Kış & Eyfel', icon: '🗼', sub: 'Kruvasan & romantizm' },
        { name: 'Lapland Kuzey Işıkları', icon: '🌌', sub: 'Cam igloda kar gecesi' },
        { name: 'Alaçatı & Çeşme Rüzgarı', icon: '🏖️', sub: 'Taş sokaklar & akşam yemeği' },
        { name: 'Viyana Noel Pazarları', icon: '🎄', sub: 'Sıcak şarap & ışıklar' },
        { name: 'Japonya Kiraz Çiçeği', icon: '🌸', sub: 'Kyoto & Tokyo macerası' },
        { name: 'Karadeniz Yayla Bungalov', icon: '🌲', sub: 'Sislerin üstünde kuymak' },
        { name: 'Yunan Adaları (Santorini)', icon: '🏛️', sub: 'Mavi-beyaz gün batımı' },
        { name: 'Uludağ Kayak & Şömine', icon: '⛷️', sub: 'Sucuk ekmek & sıcak çikolata' },
        { name: 'Bali Özel Havuzlu Villa', icon: '🌴', sub: 'Tropik kaçamak' },
        { name: 'Prag Masal Şehri', icon: '🏰', sub: 'Karlı taş köprüler' },
        { name: 'Bozburun Sakin Koylar', icon: '🐚', sub: 'Telefonsuz dinlenme' },
        { name: 'Roma & Floransa Sanat Turu', icon: '🍝', sub: 'Gelato & tarih' },
        { name: 'İsviçre Panoramik Tren', icon: '🚂', sub: 'Alplerin kalbinde' },
      ]
    },
    {
      id: 'watch_cup', title: 'Dizi & Film Gecesi Düellosu', icon: '🎬', desc: 'Battaniye altında bu gece ne açıyoruz?',
      items: [
        { name: 'Friends', icon: '☕', sub: 'Sonsuz konfor dizisi' },
        { name: 'How I Met Your Mother', icon: '☂️', sub: 'Sarı şemsiye nostaljisi' },
        { name: 'The Office', icon: '📎', sub: 'Kahkaha garantili' },
        { name: 'Harry Potter Maratonu', icon: '⚡', sub: 'Kış akşamlarının vazgeçilmezi' },
        { name: 'Yüzüklerin Efendisi', icon: '💍', sub: 'Extended 11 saatlik destan' },
        { name: 'Gibi', icon: '😂', sub: 'Yılmaz, İlkkan, Ersoy kaosu' },
        { name: 'Avrupa Yakası', icon: '🏙️', sub: 'İstanbul mizahı klasiği' },
        { name: 'Leyla ile Mecnun', icon: '🚢', sub: 'Absürt & duygusal' },
        { name: 'Interstellar', icon: '🌌', sub: 'Hans Zimmer & göz yaşları' },
        { name: 'Inception', icon: '🌀', sub: 'Beyin yakan başyapıt' },
        { name: 'Pride & Prejudice', icon: '💌', sub: 'Yağmurda romantizm' },
        { name: 'La La Land', icon: '🎹', sub: 'Müzik, dans ve hüzün' },
        { name: 'Brooklyn Nine-Nine', icon: '🚔', sub: 'Hızlı & tatlı komedi' },
        { name: 'Modern Family', icon: '🏡', sub: 'Sıcacık aile kahkahası' },
        { name: 'G.O.R.A.', icon: '🛸', sub: 'Replikleri ezbere bilinen' },
        { name: 'Klaus (Yılbaşı Animasyonu)', icon: '🎁', sub: 'İç ısıtan yılbaşı şaheseri' },
      ]
    },
    {
      id: 'ny_cup', title: 'Yılbaşı & Hafta Sonu Aktivitesi', icon: '🎄', desc: 'En keyifli çift aktivitesi hangisi?',
      items: [
        { name: 'Evde Tombala & Sıcak Şarap', icon: '🍷', sub: 'Klasik yılbaşı gecesi' },
        { name: 'Boğazda Havai Fişek İzleme', icon: '🎆', sub: '00:00 geri sayımı' },
        { name: 'Kar Altında Kahve Yürüyüşü', icon: '❄️', sub: 'El ele kış havası' },
        { name: 'Beraber Sıfırdan Yemek Yapma', icon: '👨‍🍳', sub: 'Müzik açık, mutfakta dans' },
        { name: 'Kutu Oyunu Turnuvası', icon: '🎲', sub: 'Tatlı rekabet' },
        { name: 'Canlı Müzik / Konser', icon: '🎸', sub: 'Emir Can İğrek / Canozan' },
        { name: 'Çift Spa & Masaj Günü', icon: '💆', sub: 'Tamamen yenilenme' },
        { name: 'IKEA & Ev Dekor Alışverişi', icon: '🛋️', sub: 'İsveç köfte + ev hayalleri' },
        { name: 'Gece Sahil Araba Sürüşü', icon: '🚗', sub: 'Müzik son ses, boş yollar' },
        { name: 'Battaniye + Film Maratonu', icon: '🍿', sub: 'Telefonlar uçak modunda' },
        { name: 'Evde Karaoke Gecesi', icon: '🎤', sub: '90lar Türkçe Pop' },
        { name: 'Seramik / Resim Atölyesi', icon: '🎨', sub: 'Birlikte el emeği anı' },
        { name: 'Bowling & Arcade Kapışması', icon: '🎳', sub: 'Kaybeden tatlı ısmarlar' },
        { name: 'Sabah 08:00 Kahvaltı Kaçamağı', icon: '☀️', sub: 'Şehir uyanmadan' },
        { name: 'Yılbaşı Ağacı Süsleme', icon: '🎄', sub: 'Işıklar + yılbaşı cazı' },
        { name: 'Şehirde Fotoğraf Turu', icon: '📷', sub: 'Birbirimizin en iyi kareleri' },
      ]
    }
  ];

  // 2) OK / NOK / AYRILIK SEBEBİ SWIPE KARTLARI (30 Senaryo)
  const SWIPE_CARDS = [
    { cat: '🍽️ Yemek', text: 'Sevgilin "Ben yemeyeceğim" deyip senin patateslerinin yarısını yiyor.' },
    { cat: '🎬 Dizi', text: 'Beraber başladığınız dizinin yeni bölümünü senden habersiz tek başına izlemiş.' },
    { cat: '📱 Mesaj', text: 'Mesajını görüp 3 saat boyunca Story atmaya devam edip cevap vermiyor.' },
    { cat: '⏰ Buluşma', text: 'Her buluşmaya istisnasız 20 dakika geç kalıyor ama çok tatlı özür diliyor.' },
    { cat: '🛏️ Ev Hayatı', text: 'Yatağın tam ortasında yatıp yorganın %80’ini kendine sarıyor.' },
    { cat: '🚗 Trafik', text: 'E-5 trafiğinde yan koltukta sürekli "Şuradan girseydin ya!" diye direktif veriyor.' },
    { cat: '📸 Sosyal Medya', text: 'Fotoğraf çekerken 47 kare çektirip sonunda hiçbirini beğenmiyor.' },
    { cat: '☕ Kahve', text: 'Sabah kahvesini içmeden önce kesinlikle konuşulamıyor, aksi oluyor.' },
    { cat: '🎁 Hediye', text: 'Yılbaşı hediyesi olarak romantik bir şey yerine çok mantıklı bir ev aleti alıyor.' },
    { cat: '🐾 Evcil Hayvan', text: 'Sokakta gördüğü her kedi ve köpeği 10 dakika sevmeden yürüyemiyor.' },
    { cat: '❄️ Sıcaklık', text: 'Kışın ortasında "Burası çok sıcak" deyip camı açıyor, sen donuyorsun.' },
    { cat: '🎵 Müzik', text: 'Arabada müzik kontrolünü asla bırakmıyor ve her şarkıyı 40. saniyede değiştiriyor.' },
    { cat: '🛍️ Alışveriş', text: 'Sadece 1 parça bakıp çıkacağız deyip AVM’de 3 saat gezdiriyor.' },
    { cat: '💤 Uyku', text: 'Gece 02:00’de "Acıktım, hadi tost yapalım mı?" diye seni uyandırıyor.' },
    { cat: '📱 Şifre', text: 'Telefon şifresini paylaşmak istemiyor ama saklayacak bir şeyi olmadığını söylüyor.' },
    { cat: '👨‍👩‍👧 Aile', text: 'Hafta sonu tüm planı son dakika iptal edip ailesiyle kahvaltıya gidiyor.' },
    { cat: '🎮 Oyun', text: 'Hafta sonu 4 saat aralıksız oyun oynuyor ama sonra sana harika akşam yemeği hazırlıyor.' },
    { cat: '💸 Hesap', text: 'Tatil planında her kuruşu Excel tablosunda kuruşu kuruşuna bütçeliyor.' },
    { cat: '🧹 Düzen', text: 'Bulaşık makinesini senin düzenine göre değil tamamen rastgele diziyor.' },
    { cat: '✈️ Tatil', text: 'Tatilde sabah 07:30’da alarm kurup "Müze gezeceğiz!" diye seni kaldırıyor.' },
    { cat: '🍕 Karar', text: '"Ne yiyelim?" sorusuna 20 dakika "Fark etmez" deyip her önerini reddediyor.' },
    { cat: '🎤 Şarkı', text: 'Evde temizlik yaparken son ses 90’lar pop açıp süpürgeyle konser veriyor.' },
    { cat: '💬 Tartışma', text: 'Tartışmanın en ciddi yerinde dayanamayıp kahkaha atmaya başlıyor.' },
    { cat: '🧥 Kıyafet', text: 'Senin en sevdiğin oversize sweatshirt’ünü alıp artık tamamen kendi kıyafeti yapıyor.' },
  ];

  // 3) KÖR SIRALAMA (BLIND RANKING 1-5) — 5 Paket
  const BLIND_DECKS = [
    {
      id: 'ist_life', title: 'İstanbul Avrupa Hayatı', icon: '🏙️',
      items: ['34BZ Metrobüs’te boş koltuk bulmak', 'Boğaz’da kar yağarken sıcak sahlep', 'E-5’te Cuma akşamı 18:30 trafiği', 'Pazar sabahı Bakırköy sahil yürüyüşü', 'Gece 01:00’de sıcak midye dolma', 'Beylikdüzü rüzgarında şemsiyenin ters dönmesi', 'Karaköy’de harika bir kahve keşfetmek', 'Vapurda martılara simit atmak', 'Yağmurda taksi bulamamak', 'Marmara gün batımını balkondan izlemek']
    },
    {
      id: 'couple_habits', title: 'Çift Alışkanlıkları', icon: '💑',
      items: ['Gece yarısı mutfakta gizlice atıştırmak', 'Aynı battaniyenin altında film izlemek', 'Birbirinin telefon galerisini karıştırıp gülmek', 'Pazar günü öğlene kadar uyumak', 'Beraber market arabası doldurmak', 'Arabada yüksek sesle düet yapmak', 'Yemek siparişi verirken 30 dk kararsız kalmak', 'Birbirine beklenmedik küçük hediye almak', 'Evde dans etmek', 'Uzun uzun gelecek hayalleri kurmak']
    },
    {
      id: 'breakfast', title: 'Türk Kahvaltısı Klasikleri', icon: '🍳',
      items: ['Sıcak Pişi', 'Tereyağlı Menemen', 'Bal & Kaymak', 'Çıtır Simit & Kaşar', 'Sucuklu Yumurta', 'İnce Belli Demli Çay', 'Sıcak Sigara Böreği', 'Acuka / Çemen', 'Kızarmış Patates', 'Mıhlama / Kuymak']
    },
    {
      id: 'ny_gifts', title: 'Yılbaşı Hediyeleri', icon: '🎁',
      items: ['Sürpriz Hafta Sonu Tatili', 'El Yazısı Uzun Aşk Mektubu', 'Ortak Fotoğraf Albümü', 'Sevdiği Parfüm', 'Şık Kışlık Atkı & Kazak', 'Konser Bileti (İki Kişilik)', 'Kahve Makinesi', 'Özel Tasarım Takı / Saat', 'Peluş Dev Ayı', 'Kendi Ellerle Hazırlanan Akşam Yemeği']
    },
    {
      id: 'weekend', title: 'Hafta Sonu Planları', icon: '✨',
      items: ['Tüm gün pijamayla film maratonu', 'Sabah erkenden sahilde kahvaltı', 'Yeni bir kafe keşfetmek', 'Evde beraber pasta/kurabiye yapmak', 'Arkadaşlarla kutu oyunu gecesi', 'AVM + Sinema + Burger', 'Spa & Masaj', 'Ev dekorasyonu değiştirip dizmek', 'Şehir dışına günübirlik kaçamak', 'Gece geç saatte dondurma/tatlı turu']
    }
  ];

  // 4) TIER LIST STÜDYOSU (S / A / B / C / D)
  const TIER_PACKS = [
    {
      id: 'semtler', title: 'İstanbul Semtleri', icon: '🗺️',
      items: ['Bebek', 'Karaköy', 'Beylikdüzü', 'Bakırköy', 'Kadıköy', 'Beşiktaş', 'Moda', 'Nişantaşı', 'Balat', 'Arnavutköy', 'Florya', 'Ortaköy']
    },
    {
      id: 'coffee_sweets', title: 'Kahve & Tatlılar', icon: '☕',
      items: ['San Sebastian', 'Tiramisu', 'Flat White', 'Türk Kahvesi', 'Künefe', 'Baklava', 'Iced Latte', 'Sıcak Çikolata', 'Kruvasan', 'Magnolia', 'Sahlep', 'Waffle']
    },
    {
      id: 'couple_acts', title: 'Çift Aktiviteleri', icon: '💘',
      items: ['Film Gecesi', 'Tatil Planlamak', 'Beraber Yemek Yapmak', 'Konser', 'IKEA Gezisi', 'Sahil Yürüyüşü', 'Kutu Oyunu', 'Kahve Turu', 'Ev Dizmek', 'Spa Günü', 'Fotoğraf Çekimi', 'Gece Sürüşü']
    },
    {
      id: 'age27', title: '27 Yaş Gerçekleri', icon: '🎂',
      items: ['23:00’te uykunun gelmesi', 'Güzel tencere görünce sevinmek', 'Evde kalmanın dışarı çıkmaktan cazip olması', 'Kahvesiz uyanamamak', 'Sırt ağrısı', 'Hafta sonu erken kalkıp kahvaltı yapmak', 'Kaliteli nevresim takımı heyecanı', 'Sessiz kafe aramak', 'Mutfak alışverişi keyfi', 'Eski şarkılara aşırı duygulanmak']
    }
  ];

  // 5) 2 OYUNCULU "BENİ NE KADAR TANIYORSUN?" DÜELLOSU (16 Soru + Ödüller)
  const DUEL_QUESTIONS = [
    { q: 'Çok stresli bir günün sonunda beni en hızlı ne rahatlatır?', opts: ['Sıcak kahve & uzun sohbet', 'Battaniye + dizi/film', 'Güzel bir yemek yemek', 'Dışarı çıkıp yürüyüş yapmak'] },
    { q: 'Pazar sabahı ideal uyanma ve kahvaltı planım hangisi?', opts: ['11:00’e kadar uyuyup evde kahvaltı', 'Erken kalkıp dışarıda serpme', 'Sadece kahve + kruvasan yeter', 'Yatakta kahvaltı keyfi'] },
    { q: 'Tatil seçme hakkı tamamen bende olsa ilk nereye gideriz?', opts: ['Deniz, güneş, sakin koylar', 'Avrupa şehir & kültür turu', 'Karlı dağ evi & şömine', 'Uzak Doğu / egzotik macera'] },
    { q: 'Sence benim en belirgin aşk dilim hangisi?', opts: ['Kaliteli zaman geçirmek', 'Fiziksel temas & sarılmak', 'Güzel sözler & iltifat', 'Düşünceli küçük jestler/hediyeler'] },
    { q: 'Restoranda menüye bakarken ben nasılımdır?', opts: ['2 dakikada hemen karar veririm', '15 dk düşünüp yine klasiği seçerim', 'Senin ne söylediğine göre seçerim', 'En değişik şeyi denemek isterim'] },
    { q: 'Yılbaşı gecesi benim için rüya gibi bir plan hangisi?', opts: ['İkimiz evde şömine, müzik & oyun', 'Boğazda şık yemek & havai fişek', 'Yakın arkadaşlarla ev partisi', 'Yurt dışında Noel pazarı'] },
    { q: 'Küçük bir tartışma sonrası beni en çabuk ne yumuşatır?', opts: ['Sıcacık sarılmak', 'Tatlı bir espri yapıp güldürmek', 'Açıkça oturup konuşmak', 'Sevdiğim kahve/tatlıyla gelmek'] },
    { q: 'Süper gücüm olsa hangisini seçerdim?', opts: ['Işınlanma (sıfır İstanbul trafiği!)', 'Zamanı durdurma', 'Zihin okuma', 'Uçabilmek'] },
    { q: 'Evimizi dizerken en çok hangi odaya özen gösteririm?', opts: ['Dev koltuklu sıcak Salon', 'Modern ada tezgahlı Mutfak', 'Huzurlu Ebeveyn Yatak Odası', 'Manzaralı Balkon & Kış Bahçesi'] },
    { q: 'Gece 00:30’da acıksak ilk aklıma gelen şey ne olur?', opts: ['Sıcak tost & çay', 'Burger / Pizza söylemek', 'Çikolata / Tatlı krizi', 'Su içip uyumak (sağlıklı mod)'] },
    { q: 'Film seçerken benim gizli favori türüm hangisi?', opts: ['Romantik komedi / Sıcak drama', 'Bilim kurgu / Gerilim', 'Kahkaha attıran komedi', 'Animasyon / Fantastik'] },
    { q: 'Birlikte yaşlanınca nerede yaşamak isterim?', opts: ['İstanbul’da deniz manzaralı villa', 'Ege’de bahçeli taş ev', 'Avrupa’da sakin bir şehir', 'Mevsimine göre gezen özgür hayat'] },
  ];

  const DUEL_PRIZES = [
    '💆 15 Dakika Omuz & Sırt Masajı',
    '☕ Yarın İstediğin Kahve & Tatlı Benden',
    '🎬 Bu Akşamki Filmi %100 Sen Seçiyorsun',
    '🍽️ İstediğin Akşam Yemeğini Ben Yapıyorum',
    '👑 1 Gün Boyunca "Haklısın Aşkım" Kartı',
    '🌃 Bu Hafta Sonu Sürpriz Date Planı'
  ];

  // 6) 4 GERÇEK İLİŞKİ & KİŞİLİK TESTİ
  const TESTS = [
    {
      id: 'love_lang', title: '5 Aşk Dili Analizi', icon: '💖', desc: 'Sevgiyi en çok hangi yolla hissediyorsun? 5 eksenli detaylı grafik!',
      axes: { words: '💬 Onay Sözleri', time: '⏳ Kaliteli Zaman', touch: '🤗 Fiziksel Temas', acts: '🛠️ Hizmet & Destek', gifts: '🎁 Düşünceli Hediyeler' },
      questions: [
        { q: 'Partnerin seni en çok ne yaptığında mutlu hissedersin?', opts: [
          { t: '"Seninle gurur duyuyorum, iyi ki varsın" dediğinde', a: 'words' },
          { t: 'Telefonları bırakıp saatlerce baş başa vakit geçirdiğimizde', a: 'time' },
          { t: 'Durup dururken gelip sımsıkı sarıldığında', a: 'touch' },
          { t: 'Ben yorgunken işi/yemeği düşünüp hallettiğinde', a: 'acts' }
        ]},
        { q: 'Bir yılbaşı gecesinde seni en çok ne duygulandırır?', opts: [
          { t: 'İçten yazılmış uzun bir mektup', a: 'words' },
          { t: 'Beni ne kadar tanıdığını gösteren küçük bir sürpriz hediye', a: 'gifts' },
          { t: 'Sadece ikimizin olduğu sakin, telefonuz bir akşam', a: 'time' },
          { t: 'Tüm gece el ele oturup sarılmak', a: 'touch' }
        ]},
        { q: 'Zor bir iş gününün ardından neye ihtiyacın olur?', opts: [
          { t: 'Beni dinlemesine ve motive edici sözler söylemesine', a: 'words' },
          { t: 'Sıcak bir kahve hazırlayıp önüme getirmesine', a: 'acts' },
          { t: 'Omzuna yaslanıp sessizce sarılmaya', a: 'touch' },
          { t: 'Beraber sevdiğimiz bir şeyi izleyip kafa dağıtmaya', a: 'time' }
        ]},
        { q: 'Bana sürpriz yapılacaksa hangisi kalbimi fetheder?', opts: [
          { t: 'Aylar önce bahsettiğim o küçük şeyi hatırlayıp alması', a: 'gifts' },
          { t: 'Benim yerime tüm hafta sonu planını organize etmesi', a: 'acts' },
          { t: 'Gözlerime bakıp beni neden sevdiğini anlatması', a: 'words' },
          { t: 'Hafta sonu şehirden kaçıp baş başa vakit geçirmemiz', a: 'time' }
        ]},
        { q: 'İlişkide seni en çok ne üzer?', opts: [
          { t: 'Yan yanayken bile telefona dalıp ilgilenmemesi', a: 'time' },
          { t: 'Özel günleri veya küçük jestleri unutması', a: 'gifts' },
          { t: 'Soğuk ve mesafeli durması, sarılmaması', a: 'touch' },
          { t: 'Emeğimi fark etmemesi veya takdir etmemesi', a: 'words' }
        ]},
        { q: 'Sen sevgini karşındakine en doğal nasıl gösterirsin?', opts: [
          { t: 'Hayatını kolaylaştıracak şeyler yaparak', a: 'acts' },
          { t: 'Sık sık dokunarak, elini tutarak, öperek', a: 'touch' },
          { t: 'Gördüğüm tatlı şeyleri ona alarak', a: 'gifts' },
          { t: 'Güzel mesajlar atıp sık sık iltifat ederek', a: 'words' }
        ]},
      ]
    },
    {
      id: 'archetype', title: 'Çift Arketipi Testi', icon: '👑', desc: 'Fatih & Doğa olarak hangi efsane çift tipisisiniz?',
      axes: { cozy: '🏡 Ev Kuşu Romantikler', explorer: '✈️ Spontane Kaşifler', foodie: '☕ Gurme & Kültür İkilisi', power: '🚀 Power Couple' },
      questions: [
        { q: 'Cuma akşamı saat 20:00 — ideal modunuz hangisi?', opts: [
          { t: 'Pijamalar, loş ışık, ev yapımı yemek ve dizi', a: 'cozy' },
          { t: 'Yeni açılan bir mekanı/kafeyi keşfetmeye çıkıyoruz', a: 'foodie' },
          { t: 'Aniden arabaya atlayıp sahile veya konser mekanına!', a: 'explorer' },
          { t: 'Haftanın kritiğini yapıp gelecek hedeflerimizi konuşuyoruz', a: 'power' }
        ]},
        { q: 'Birlikte en çok neye para harcamaktan hiç pişman olmazsınız?', opts: [
          { t: 'Evimizi güzelleştiren dekor & konfor eşyaları', a: 'cozy' },
          { t: 'Uçak bileti ve yeni şehirler görmek', a: 'explorer' },
          { t: 'Efsane kahveler, iyi restoranlar ve tatlılar', a: 'foodie' },
          { t: 'Kendi projelerimiz, yatırım ve gelişim', a: 'power' }
        ]},
        { q: 'Arkadaşlarınız sizi tek cümleyle nasıl anlatır?', opts: [
          { t: '"Onların evi o kadar sıcak ki gidesimiz gelmiyor"', a: 'cozy' },
          { t: '"Her hafta sonu başka bir yerdeler, enerjilerine yetişilmiyor"', a: 'explorer' },
          { t: '"İstanbul’daki en iyi mekanları her zaman onlar bilir"', a: 'foodie' },
          { t: '"Birbirini en çok büyüten, aşırı uyumlu bir ekip"', a: 'power' }
        ]},
        { q: 'Tatil bavulunuzda olmazsa olmaz şey?', opts: [
          { t: 'Rahat sweatshirt & kitap', a: 'cozy' },
          { t: 'Rahat yürüyüş ayakkabısı & kamera', a: 'explorer' },
          { t: 'Gidilecek restoranlar & kafeler listesi', a: 'foodie' },
          { t: 'Her şeyin dakikası dakikasına hazır planı', a: 'power' }
        ]},
        { q: '10 yıl sonraki hayal sahneniz hangisi?', opts: [
          { t: 'Bahçeli sıcak bir evde şömine başında ailece gülmek', a: 'cozy' },
          { t: 'Dünyanın yarısını gezmiş, duvarı fotoğraflarla dolu bir ev', a: 'explorer' },
          { t: 'Kendi butik kafemizde/mekanımızda dostları ağırlamak', a: 'foodie' },
          { t: 'Kariyerde ve hayatta tüm hayallerini gerçekleştirmiş özgür bir çift', a: 'power' }
        ]},
      ]
    },
    {
      id: 'istanbul27', title: '27 Yaş İstanbul Çift Uyumu', icon: '🌉', desc: 'İstanbul’un kaosunda aşkı nasıl yaşıyorsunuz?',
      axes: { chill: '🌊 Boğaz Huzuru', chaotic: '⚡ Tatlı Kaos & Mizah', luxury: '✨ Şık & Konforlu', local: '🏠 Mahalle Sıcaklığı' },
      questions: [
        { q: 'Cumartesi akşamı trafiği görünce tepkiniz?', opts: [
          { t: '"Boş ver, bizim sahilde yürüyüp eve dönelim"', a: 'local' },
          { t: 'Arabada konser vererek trafiği eğlenceye çeviririz', a: 'chaotic' },
          { t: 'Vapur / Marmaray ile denizi izleyerek gideriz', a: 'chill' },
          { t: 'Vale olan sakin, şık bir yere erken gideriz', a: 'luxury' }
        ]},
        { q: '27 yaşında sizi en çok heyecanlandıran şey?', opts: [
          { t: 'Kaliteli bir kahve makinesi & ev dekoru', a: 'luxury' },
          { t: 'Komşularla samimi sohbet ve sıcak bir semt', a: 'local' },
          { t: 'Hala çocuk gibi eğlenip kahkaha atabilmek', a: 'chaotic' },
          { t: 'Deniz kenarında sakin, telefonuz bir gün batımı', a: 'chill' }
        ]},
        { q: 'Evde misafir ağırlama tarzınız?', opts: [
          { t: 'Bol çeşit, sıcak çay, kahkaha dolu masa', a: 'local' },
          { t: 'Özenli sunum, peynir tabağı, hafif caz müziği', a: 'luxury' },
          { t: 'Kutu oyunları, iddialar ve sabaha kadar gırgır', a: 'chaotic' },
          { t: 'Az kişi, derin sohbet, huzurlu ortam', a: 'chill' }
        ]},
        { q: 'Yılbaşı gecesi 00:00’da ne yapıyorsunuz?', opts: [
          { t: 'Balkonda havai fişek izleyip yeni yıl dileği tutuyoruz', a: 'chill' },
          { t: 'Evde dans edip deli gibi fotoğraf çekiyoruz', a: 'chaotic' },
          { t: 'Özel hazırlanmış şık bir sofrada kadeh kaldırıyoruz', a: 'luxury' },
          { t: 'Sevdiklerimizle sıcacık tombala oynuyoruz', a: 'local' }
        ]},
      ]
    }
  ];

  // 7) 48 DERİN & FLÖRTÖZ KONUŞMA KARTI (4 Isı Seviyesi)
  const CONV_CARDS = {
    sweet: [
      'Benimle ilgili ilk fark edip hoşuna giden detay neydi?',
      'Birlikte geçirdiğimiz hangi sıradan gün aslında senin en güzel anılarından biri?',
      'Beni düşündüğünde aklına gelen ilk şarkı hangisi?',
      'Sana kendimi en çok güvende ve sevilmiş hissettirdiğim an hangisiydi?',
      'Benim küçük alışkanlıklarımdan hangisi seni gizlice gülümsetiyor?',
      'İkimizin bir filmi çekilse adı ne olurdu?',
      'Şu an dünyanın herhangi bir yerinde kahve içebilsek neresi olsun isterdin?',
      'Bana daha sık söylemek istediğin ama bazen unuttuğun bir şey var mı?',
      'Birlikte yaşlandığımızda pazar sabahlarımız nasıl geçecek sence?',
      'Senin gözünde bizim ilişkimizin süper gücü ne?',
      'Benimle tanıştıktan sonra hayatında değişen en güzel şey ne oldu?',
      'Şu an bana tek cümlelik bir yeni yıl dileği dilesen ne olurdu?'
    ],
    fun: [
      'Birlikte bir yarışma programına katılsak hangi konuda kesin birinci oluruz, hangisinde ilk turda eleniriz?',
      'Benim telefonumda en komik fotoğrafım hangisi sence?',
      'İkimiz bir kafe açsak adı ne olurdu ve imza içeceğimiz ne olurdu?',
      'Bir günlüğüne rollerimizi değiştirsek benim yerimde ilk ne yapardın?',
      'Zombi kıyameti kopsa ikimizden hangisi planı yapar, hangisi ilk panikler?',
      'Birlikte yaptığımız en absürt ama hala gülerek anlattığımız şey ne?',
      'Beni 3 emojiyle özetlesen hangilerini seçerdin?',
      'Sence ben hangi dizi karakterine en çok benziyorum?',
      'Milyoner olsak ilk yapacağımız en saçma lüks harcama ne olurdu?',
      'Birbirimize henüz itiraf etmediğimiz komik bir ilk izlenim var mı?',
      'Araba yolculuğunda DJ kim olmalı ve yasaklı şarkılar hangileri?',
      'İkimiz de 80 yaşında olunca en çok ne konusunda tatlı tatlı atışırız?'
    ],
    deep: [
      'Önümüzdeki 3 yıl içinde birlikte mutlaka başarmak istediğin en büyük hayalin ne?',
      'Seni en çok ne zaman tam anlamıyla anlaşılmış hissediyorsun?',
      'Çocukluğundan bugüne taşıdığın ve bizim ailemizde de yaşatmak istediğin bir gelenek var mı?',
      'Hayatta seni en çok korkutan ama benim yanındayken daha hafifleyen şey ne?',
      'Benden aldığın ve hiç unutamadığın en anlamlı destek neydi?',
      'İlişkimizde daha da büyütmek istediğin bir alan var mı?',
      'Sence gerçek mutluluk büyük anlarda mı yoksa küçük günlük rutinlerde mi gizli?',
      'Birbirimizin en zor gününde neye ihtiyacımız olduğunu yeterince iyi biliyor muyuz?',
      '10 yıl sonraki Fatih & Doğa’ya bir not bıraksan ne yazardın?',
      'Hayatında "İyi ki risk almışım" dediğin en büyük karar neydi?',
      'Ev kavramı senin için tam olarak ne ifade ediyor?',
      'Bu yıl ikimiz için en çok neye şükrediyorsun?'
    ],
    spicy: [
      'Bende seni fiziksel olarak en çok çeken ve ilk dikkatini çeken şey ne?',
      'Birlikte geçirdiğimiz en romantik ve unutulmaz gece hangisiydi?',
      'Beni en çekici bulduğun kıyafet veya tarzım hangisi?',
      'Sadece ikimizin olduğu bir hafta sonu kaçamağında hiçbir kural olmasa ne yapardık?',
      'Sana en çok dokunmamı veya öpmemi sevdiğin an hangisi?',
      'Bana karşı en cesur fantezin veya "Bunu mutlaka yapalım" dediğin romantik bir plan var mı?',
      'İlk öpücüğümüzden aklında kalan en net his neydi?',
      'Beni en hızlı nasıl baştan çıkarabileceğini düşünüyorsun?',
      'Birlikte evde baş başayken en sevdiğin yakınlaşma anı hangisi?',
      'Bana kulağıma fısıldasan hoşuma gidecek o cümle ne olurdu?',
      'Gece geç saatte sadece ikimiz kaldığımızda ortamı en çok ne ısıtır?',
      'Bu akşam için bana tek bir cesur görev versen ne olurdu?'
    ]
  };

  // 8) İSTANBUL DATE PLANLAYICI & KARAR ÇARKI
  const DATE_PLANS = {
    romantic: {
      beylikduzu: ['West Marina’da deniz kenarı şık akşam yemeği', 'Sahil boyunca el ele yılbaşı ışıkları yürüyüşü', 'Evde şömine/mum ışığında sıcak şarap & müzik'],
      bakirkoy: ['Florya sahilde gün batımı izleme', 'Sakin bir İtalyan restoranında makarna & sohbet', 'Sahil kafesinde San Sebastian & Türk kahvesi'],
      bogaz: ['Bebek - Arnavutköy sahilinde akşam yürüyüşü', 'Boğaz manzaralı masada meze & balık keyfi', 'Ortaköy’de ışıklara karşı sıcak sahlep'],
      home: ['Birlikte sıfırdan kremalı makarna & salata hazırlama', 'Loş ışıkta yılbaşı cazı eşliğinde yemek', 'Battaniye altında romantik film + masaj']
    },
    fun: {
      beylikduzu: ['Bowling veya arcade salonunda tatlı rekabet (kaybeden tatlı alır!)', 'Smash burger & çıtır patates ziyafeti', 'Arabada son ses müzikle gece sahil turu'],
      bakirkoy: ['Capacity / Carousel IMAX sinema & büyük boy mısır', 'Sokak lezzetleri & tantuni/midye turu', 'Evde SerayFatihLand 16’lık turnuva kapışması'],
      bogaz: ['Karaköy & Galata sokaklarında fotoğraf avı', 'Canlı müzikli bir mekanda Emir Can İğrek / indie gecesi', 'Gece yarısı waffle & kahve finali'],
      home: ['Evde 90’lar Türkçe Pop Karaoke + dans', 'Kutu oyunu & OK/NOK kartları kapışması', 'Gece 01:00’de mutfakta özel tost şöleni']
    },
    cozy: {
      beylikduzu: ['Yaşam Vadisi’nde huzurlu kış yürüyüşü', 'Sıcak mercimek çorbası + çıtır börek keyfi', 'Butik kafede tarçınlı latte & sohbet kartları'],
      bakirkoy: ['Atatürk Ormanı’nda kahve eşliğinde doğa yürüyüşü', 'Sıcak bir kitap-kafede saatlerce muhabbet', 'Evde sıcak duş + Harry Potter maratonu'],
      bogaz: ['Cihangir’de kedili butik kafede uzun kahvaltı', 'Balat’ta antika & plak dükkanı gezisi', 'Vapurda çay & simit eşliğinde gün batımı'],
      home: ['Beraber tarçınlı kurabiye & sıcak çikolata yapma', 'Telefonlar uçak modunda 48 Sohbet Kartı gecesi', 'Yılbaşı ağacı ışıkları altında film & uyku']
    }
  };

  const WHEEL_PRESETS = {
    dinner: ['🍕 Pizza', '🍔 Burger', '🍣 Suşi', '🥩 İskender', '🍝 Makarna', '🌯 Tantuni', '🥟 Ev Mantısı', '🍳 Kahvaltı'],
    activity: ['🎬 Film Gecesi', '☕ Kahve Turu', '🚗 Sahil Sürüşü', '🎲 Kutu Oyunu', '👨‍🍳 Beraber Yemek', '💆 Masaj Gecesi', '🎤 Karaoke', '🛍️ Ev Alışverişi'],
    whoPays: ['💳 Fatih Ismarlar', '💳 Doğa Ismarlar', '🤝 Ortak Hesap', '🎲 Taş Kağıt Makas', '☕ Kahve Fatih, Tatlı Doğa', '💖 Kazanan Seçer']
  };

  // 9) KİM DAHA ÇOK...? (30 Komik & Gerçekçi 27 Yaş Çift Sorusu)
  const MOST_LIKELY = [
    'Kim daha çok sabah alarmını 5 kez erteleyip sonra "Geç kaldık!" diye panikler?',
    'Kim daha çok E-5 trafiğinde yan koltuktan gizlice şoförlüğe karışır?',
    'Kim daha çok "Ben tatlı yemeyeceğim" deyip diğerinin tatlısının yarısını yer?',
    'Kim daha çok dizi izlerken ilk 15 dakikada uyuyakalır?',
    'Kim daha çok IKEA’da "Sadece mum bakıp çıkacağız" deyip araba doldurur?',
    'Kim daha çok tartışmanın en ciddi yerinde dayanamayıp güler?',
    'Kim daha çok sokakta gördüğü her kediyi 10 dakika sever?',
    'Kim daha çok gece 01:00’de "Hadi tost/makarna yapalım" diye mutfağa girer?',
    'Kim daha çok fotoğraf çekilirken "Bir tane daha çek, ışık kötü" der?',
    'Kim daha çok yılbaşı hediyesini günler öncesinden dayanamayıp belli eder?',
    'Kim daha çok telefon şarjı %3’te gezip yine de şarja takmaz?',
    'Kim daha çok tatil valizini 3 gün önceden düzenli şekilde hazırlar?',
    'Kim daha çok film seçerken 40 dakika fragman izleyip sonunda Friends açar?',
    'Kim daha çok kışın ortasında bile "Burası çok sıcak" deyip cam açar?',
    'Kim daha çok ilk "Seni seviyorum"u veya romantik mesajı beklenmedik anda atar?',
    'Kim daha çok arabada DJ koltuğunu asla bırakmaz?',
    'Kim daha çok restoranda yanlış sipariş gelince "Olsun ya yerim, söylemeyelim" der?',
    'Kim daha çok sürpriz bir hafta sonu kaçamağı planlar?',
    'Kim daha çok evde temizlik yaparken son ses müzik açıp konser verir?',
    'Kim daha çok "Kesin buradan dönülüyor" deyip yolu 15 dakika uzatır?',
    'Kim daha çok sabah kahvesini içmeden önce kesinlikle konuşulmaz olur?',
    'Kim daha çok duygusal bir film sahnesinde gizlice gözünü siler?',
    'Kim daha çok mutfakta yeni bir tarif denerken ortalığı savaş alanına çevirir?',
    'Kim daha çok 27 yaşında güzel bir tencere/nevresim görünce aşırı heyecanlanır?',
  ];

  // 10) ÇİZ & BİL (DRAW & GUESS) — 36 İstanbul & Çift Kelimesi
  const DRAW_WORDS = [
    { w: 'Galata Kulesi', cat: 'İstanbul' }, { w: 'Metrobüs', cat: 'İstanbul' }, { w: 'Vapur & Martı', cat: 'İstanbul' },
    { w: 'Boğaz Köprüsü', cat: 'İstanbul' }, { w: 'Simit & Çay', cat: 'Lezzet' }, { w: 'İskender Kebap', cat: 'Lezzet' },
    { w: 'San Sebastian', cat: 'Tatlı' }, { w: 'Kruvasan', cat: 'Lezzet' }, { w: 'Künefe', cat: 'Tatlı' },
    { w: 'Suşi', cat: 'Lezzet' }, { w: 'Tarçınlı Latte', cat: 'İçecek' }, { w: 'Yılbaşı Ağacı', cat: 'Yılbaşı' },
    { w: 'Kardan Adam', cat: 'Kış' }, { w: 'Şömine', cat: 'Ev' }, { w: 'Havai Fişek', cat: 'Yılbaşı' },
    { w: 'Hediye Paketi', cat: 'Yılbaşı' }, { w: 'Sarman Kedi', cat: 'Hayvan' }, { w: 'Golden Köpek', cat: 'Hayvan' },
    { w: 'Piyano', cat: 'Müzik' }, { w: 'Sıcak Hava Balonu', cat: 'Tatil' }, { w: 'Uçak Bileti', cat: 'Tatil' },
    { w: 'Sinema Mısırı', cat: 'Keyif' }, { w: 'Kahve Makinesi', cat: 'Ev' }, { w: 'L Koltuk', cat: 'Ev' },
    { w: 'Güneş Gözlüğü', cat: 'Stil' }, { w: 'Kışlık Atkı', cat: 'Kış' }, { w: 'Aşk Mektubu', cat: 'Romantik' },
    { w: 'Yüzük', cat: 'Romantik' }, { w: 'Mum Işığında Akşam', cat: 'Romantik' }, { w: 'Pizza Dilimi', cat: 'Lezzet' },
    { w: 'Waffle', cat: 'Tatlı' }, { w: 'Kamp Çadırı', cat: 'Tatil' }, { w: 'Gitar', cat: 'Müzik' },
    { w: 'Bisiklet', cat: 'Aktivite' }, { w: 'Fotoğraf Makinesi', cat: 'Aktivite' }, { w: 'Dondurma', cat: 'Tatlı' },
  ];

  // 11) 2 DOĞRU 1 YALAN ÖRNEK İLHAM ŞABLONLARI
  const TRUTH_LIE_IDEAS = [
    'Çocukken yaptığım en komik yaramazlık...',
    'Kimseye söylemediğim gizli bir yeteneğim...',
    'En sevdiğim ama itiraf etmediğim bir yemek/dizi...',
    'Seninle ilk tanıştığımızda aklımdan geçen bir düşünce...',
    'Hayatımda yaşadığım en absürt İstanbul anısı...',
    'Gelecekte mutlaka yapmak istediğim çılgın bir hayal...'
  ];

  // 12) ZİHİN DALGASI (WAVELENGTH TELEPATİ SPEKTRUMU — 20 Çift Ekseni)
  const WAVELENGTH_SPECTRUMS = [
    ['Soğuk Kahve 🧊', 'Kaynar Çay ☕'],
    ['Masum Beyaz Yalan 😇', 'Affedilmez Sır 🔥'],
    ['Ucuz Ama Efsane 🪙', 'Pahalı Ama Boş 💸'],
    ['İlk Buluşma İçin Korkunç 😬', 'İlk Buluşma İçin Mükemmel 💘'],
    ['Tam Pazar Miskinliği 🛋️', 'Yüksek Adrenalin 🎢'],
    ['Klişe Ama Romantik 🌹', 'Aşırı Orijinal ✨'],
    ['Gizli Suçlu Zevk 🍫', 'Gururla Savunulur 🏆'],
    ['Sabah 07:00 İnsanı 🌅', 'Gece 03:00 Baykuşu 🦉'],
    ['Sadece Fatih Sever 💙', 'Sadece Doğa Sever 💖'],
    ['Evde Pijama Konforu 🧸', 'Kırmızı Halı Şıklığı 👗'],
    ['Hafif Tatlı Kıskançlık 😏', 'Tam Kaos Alarmı 🚨'],
    ['Kısa Hafta Sonu Kaçamağı 🚗', '1 Aylık Dünya Turu ✈️'],
    ['Aşırı Mantıklı Karar 🧠', 'Tamamen Kalpten Karar ❤️'],
    ['20’lerin Başı Enerjisi ⚡', '27 Yaş Huzuru 🕯️'],
    ['Küçük Ama Anlamlı Hediye 💌', 'Dev Sürpriz Gösterisi 🎆'],
    ['Sessiz Sahil Yürüyüşü 🌊', 'Son Ses Konser Gecesi 🎤'],
    ['Hemen Affedilir 🤝', '3 Gün Trip Sebebi 😤'],
    ['Sıradan Bir Salı 📅', 'Yılbaşı Gecesi Büyüsü 🎄']
  ];

  // 13) EMOJİ SİNEMA & ŞARKI TAHMİNİ (24 Kült Film, Dizi & Şarkı)
  const EMOJI_PUZZLES = [
    { e: '🚢❄️💎🎻💔', ans: 'Titanic', cat: 'Film', hint: '1997, buzdağı ve Jack & Rose' },
    { e: '🧙‍♂️💍🌋👁️🦅', ans: 'Yüzüklerin Efendisi', cat: 'Film', hint: 'Mordor’a yürüyen Yüzük Kardeşliği' },
    { e: '⚡👓🦉🏰🪄', ans: 'Harry Potter', cat: 'Film', hint: 'Hogwarts ekspresi ve sağ kalan çocuk' },
    { e: '☕🏙️🛋️6️⃣🦞', ans: 'Friends', cat: 'Dizi', hint: 'Central Perk kafesi ve 6 yakın arkadaş' },
    { e: '🌀💤🏢🔫⏳', ans: 'Inception', cat: 'Film', hint: 'Rüya içinde rüya ve dönen topaç' },
    { e: '🚀🕳️🪐📚⌚', ans: 'Interstellar', cat: 'Film', hint: 'Kara delik, zaman genişlemesi ve kitaplık' },
    { e: '👨‍🔬🚐💎🧪💵', ans: 'Breaking Bad', cat: 'Dizi', hint: 'Kimya öğretmeni Walter White' },
    { e: '🎭🏦💰🔴🎶', ans: 'La Casa de Papel', cat: 'Dizi', hint: 'Dali maskeleri ve Bella Ciao' },
    { e: '💃🕺🌃🎹⭐', ans: 'La La Land', cat: 'Film', hint: 'Los Angeles, caz piyanisti ve oyuncu' },
    { e: '🦁👑🌅🐗🐒', ans: 'Aslan Kral', cat: 'Animasyon', hint: 'Simba ve Hakuna Matata' },
    { e: '🎈🏠👴👦🐕', ans: 'Yukarı Bak (Up)', cat: 'Animasyon', hint: 'Binlerce balonla uçan ev' },
    { e: '🕷️🧑🕸️🏙️📸', ans: 'Spider-Man', cat: 'Film', hint: 'Büyük güç büyük sorumluluk getirir' },
    { e: '🧛‍♂️🌲🌧️🐺🍎', ans: 'Alacakaranlık (Twilight)', cat: 'Film', hint: 'Forks kasabası, Edward & Bella' },
    { e: '🕶️💊💻🥋🟢', ans: 'The Matrix', cat: 'Film', hint: 'Kırmızı hap mı mavi hap mı?' },
    { e: '🧠😢😡😀😰', ans: 'Ters Yüz (Inside Out)', cat: 'Animasyon', hint: 'Zihindeki duygular kumanda masasında' },
    { e: '🍝👨🏽‍🍳🐀🇫🇷⭐', ans: 'Ratatouille', cat: 'Animasyon', hint: 'Paris’te aşçılık yapan şef fare' },
    { e: '🕰️🏝️✈️❓🐻‍❄️', ans: 'Lost', cat: 'Dizi', hint: 'Gizemli ada ve 4 8 15 16 23 42' },
    { e: '👑🐉⚔️❄️🐺', ans: 'Game of Thrones', cat: 'Dizi', hint: 'Kış geliyor ve Demir Taht' },
    { e: '☂️💛🎺🗽🍻', ans: 'How I Met Your Mother', cat: 'Dizi', hint: 'Sarı şemsiye ve mavi korna' },
    { e: '🏝️🔥💎🧠🎭', ans: 'Shutter Island', cat: 'Film', hint: 'Leonardo DiCaprio’lu ters köşe akıl hastanesi' },
    { e: '🎸🌧️💔🌃🎶', ans: 'Duman - Senden Daha Güzel', cat: 'Şarkı', hint: 'Türkçe rock klasiği: Kimseyi görmedim ben...' },
    { e: '🌟🌙❤️🌊🎤', ans: 'Tarkan - Kuzu Kuzu', cat: 'Şarkı', hint: 'İşte geldim buradayım...' },
    { e: '🚂🌫️📖❄️🧣', ans: 'Kutup Ekspresi', cat: 'Film', hint: 'Yılbaşı gecesi Kuzey Kutbu’na giden tren' },
    { e: '👦🏠🎄😱🏃‍♂️', ans: 'Evde Tek Başına', cat: 'Film', hint: 'Kevin yılbaşında evde unutulur' }
  ];

  // 14) 5 SANİYE KURALI — ÇİFT VERSİYONU (30 Hızlı & Kahkahalı Soru)
  const FIVE_SEC_PROMPTS = [
    'Doğa’nın asla hayır diyemeyeceği 3 tatlı veya kahve!',
    'Fatih’in sabah uyandığında yaptığı ilk 3 şey!',
    'İstanbul’da kış akşamı gidilecek 3 güzel semt!',
    'Birlikte izlemek istediğimiz 3 film veya dizi!',
    'Yılbaşı sofrasında mutlaka olması gereken 3 şey!',
    'IKEA’ya girince sepete mutlaka atılan 3 şey!',
    'Birlikte tatile gitmek istediğimiz 3 şehir veya ülke!',
    'Gece 01:00’de acıkınca yenebilecek 3 efsane şey!',
    'Romantik bir akşamın 3 olmazsa olmazı!',
    'Sevgiline anında alabileceğin 3 tatlı sürpriz!',
    'E-5 trafiğinde sıkışınca yapılacak 3 şey!',
    '27 yaşında insanı mutlu eden 3 yetişkin şeyi!',
    'Evde pazar sabahı kahvaltısının 3 başrolü!',
    'Kar yağarken dışarıda yapılacak 3 eğlenceli şey!',
    'Biriyle ilk tanıştığında dikkatini çeken 3 özellik!',
    'Arabada son ses söylenecek 3 Türkçe şarkı!',
    'Kızgınken seni 5 saniyede yumuşatan 3 şey!',
    'Birlikte kuracağımız evde mutlaka olacak 3 köşe!',
    'İkimizin ortak en sevdiği 3 aktivite!',
    'Sıcak bir kış içeceğinin 3 alternatifi!',
    'Sevgilinin telefonunda kesin bulunan 3 uygulama!',
    'Birlikte fotoğraf çekilecek 3 İstanbul noktası!',
    'Bizi en çok güldüren 3 komik durum veya alışkanlık!',
    'Tatil valizine koymayı en çok unuttuğumuz 3 şey!'
  ];

  // 15) ŞİFRE ÇÖZ: ORTAK KELİME (30 Gizli Kelime)
  const CODENAME_WORDS = [
    { w: 'BOĞAZ', cat: 'İstanbul' }, { w: 'ŞÖMİNE', cat: 'Kış' }, { w: 'VAPUR', cat: 'İstanbul' },
    { w: 'KRUVASAN', cat: 'Lezzet' }, { w: 'YILBAŞI', cat: 'Özel' }, { w: 'GALATA', cat: 'İstanbul' },
    { w: 'LATTE', cat: 'Kahve' }, { w: 'PİYANO', cat: 'Müzik' }, { w: 'KARAVAN', cat: 'Tatil' },
    { w: 'KÜNEFE', cat: 'Tatlı' }, { w: 'MUM IŞIĞI', cat: 'Romantik' }, { w: 'BALON', cat: 'Kapadokya' },
    { w: 'SARMAN', cat: 'Kedi' }, { w: 'SİNEMA', cat: 'Date' }, { w: 'SAHLEP', cat: 'Kış' },
    { w: 'MARİNA', cat: 'Beylikdüzü' }, { w: 'FLORYA', cat: 'Bakırköy' }, { w: 'KARDAN ADAM', cat: 'Kış' },
    { w: 'BATTANİYE', cat: 'Ev' }, { w: 'HAVAİ FİŞEK', cat: 'Kutlama' }, { w: 'SİMİT', cat: 'Sabah' },
    { w: 'KARAOKE', cat: 'Eğlence' }, { w: 'KAMP', cat: 'Doğa' }, { w: 'ESPRESSO', cat: 'Kahve' },
    { w: 'YÜZÜK', cat: 'Aşk' }, { w: 'GÜN BATIMI', cat: 'Manzara' }, { w: 'PIZZA', cat: 'Lezzet' },
    { w: 'ATKI', cat: 'Kış' }, { w: 'HEDİYE', cat: 'Sürpriz' }, { w: 'YAĞMUR', cat: 'Hava' }
  ];

  // 16) HIZLI ÇİFT TRİVİA (18 Şıklı & Süreli Soru)
  const TRIVIA_QUESTIONS = [
    { cat: 'İstanbul', q: 'Galata Kulesi hangi yıl Cenevizliler tarafından inşa edilmiştir?', opts: ['1348', '1453', '1512', '1204'], ans: 0 },
    { cat: 'Sinema', q: 'Christopher Nolan’ın "Inception" filminde rüya kontrolü için Cobb’un totemi nedir?', opts: ['Zar', 'Topaç', 'Satranç Taşı', 'Madeni Para'], ans: 1 },
    { cat: 'Gastronomi', q: 'Meşhur "San Sebastian Cheesecake" aslen hangi ülkenin Bask bölgesinden çıkar?', opts: ['İtalya', 'Fransa', 'İspanya', 'Portekiz'], ans: 2 },
    { cat: 'Müzik', q: 'Friends dizisinin ikonik açılış şarkısı "I’ll Be There for You" hangi gruba aittir?', opts: ['The Rembrandts', 'Oasis', 'Coldplay', 'R.E.M.'], ans: 0 },
    { cat: 'İstanbul', q: 'İstanbul Boğazı’nın en dar noktası hangi iki semt arasındadır?', opts: ['Beşiktaş - Üsküdar', 'Rumeli Hisarı - Anadolu Hisarı', 'Bebek - Kandilli', 'Ortaköy - Beylerbeyi'], ans: 1 },
    { cat: 'Dünya', q: 'Japonya’da kiraz çiçeği (Sakura) mevsimini izleme geleneğine ne ad verilir?', opts: ['Origami', 'Hanami', 'Ikigai', 'Kintsugi'], ans: 1 },
    { cat: 'Kahve', q: 'Flat White kahvesinin kökeni hangi iki ülke arasında tatlı bir tartışma konusudur?', opts: ['İtalya & Fransa', 'Avustralya & Yeni Zelanda', 'Brezilya & Kolombiya', 'ABD & Kanada'], ans: 1 },
    { cat: 'Sinema', q: 'Yüzüklerin Efendisi üçlemesinin tamamı hangi ülkede çekilmiştir?', opts: ['İskoçya', 'İzlanda', 'Yeni Zelanda', 'Norveç'], ans: 2 },
    { cat: 'Bilim', q: 'Güneş sistemimizde kendi ekseni etrafında diğerlerinden ters yönde dönen gezegen hangisidir?', opts: ['Mars', 'Venüs', 'Jüpiter', 'Satürn'], ans: 1 },
    { cat: 'İstanbul', q: 'Yerebatan Sarnıcı’nın ünlü ters duran baş heykeli hangi mitolojik figüre aittir?', opts: ['Athena', 'Poseidon', 'Medusa', 'Artemis'], ans: 2 },
    { cat: 'Gastronomi', q: 'Orijinal İtalyan Tiramisu tarifinde kullanılan peynir hangisidir?', opts: ['Ricotta', 'Mascarpone', 'Mozzarella', 'Parmesan'], ans: 1 },
    { cat: 'Pop Kültür', q: 'Harry Potter evreninde Hogwarts’a giden tren hangi perondan kalkar?', opts: ['Peron 7 ¾', 'Peron 9 ¾', 'Peron 10 ½', 'Peron 8 ¼'], ans: 1 },
    { cat: 'Seyahat', q: 'Kuzey Işıkları’nı (Aurora Borealis) görmek için en popüler Avrupa şehirlerinden biri hangisidir?', opts: ['Tromsø', 'Lizbon', 'Atina', 'Milano'], ans: 0 },
    { cat: 'Müzik', q: 'Standart bir akustik piyanoda toplam kaç tuş bulunur?', opts: ['76', '84', '88', '92'], ans: 2 },
    { cat: 'İstanbul', q: 'Prens Adaları arasında yüzölçümü bakımından en büyük ada hangisidir?', opts: ['Heybeliada', 'Burgazada', 'Kınalıada', 'Büyükada'], ans: 3 },
    { cat: 'Sinema', q: 'Studio Ghibli’nin Oscar kazanan efsane animasyon filmi hangisidir?', opts: ['Ruhların Kaçışı (Spirited Away)', 'Yürüyen Şato', 'Komşum Totoro', 'Prenses Mononoke'], ans: 0 },
    { cat: 'Genel', q: 'Satranç oyununda tahtada toplam kaç kare vardır?', opts: ['48', '56', '64', '72'], ans: 2 },
    { cat: 'Gastronomi', q: 'Dünyanın en pahalı baharatı olan "Safran" hangi çiçekten elde edilir?', opts: ['Lavanta', 'Çiğdem (Crocus)', 'Yasemin', 'Orkide'], ans: 1 }
  ];

  return {
    TOURNAMENTS, SWIPE_CARDS, BLIND_DECKS, TIER_PACKS, DUEL_QUESTIONS, DUEL_PRIZES,
    TESTS, CONV_CARDS, DATE_PLANS, WHEEL_PRESETS, MOST_LIKELY, DRAW_WORDS, TRUTH_LIE_IDEAS,
    WAVELENGTH_SPECTRUMS, EMOJI_PUZZLES, FIVE_SEC_PROMPTS, CODENAME_WORDS, TRIVIA_QUESTIONS
  };
})();

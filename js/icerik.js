/*
  PORTFOLYO İÇERİĞİ — güncelleme yapacağın TEK dosya burası.
  - Yeni proje: PROJELER listesine bir blok ekle, görselini img/<id>.webp olarak koy.
  - Sıra: listedeki sıra sitede ve PDF'te aynen kullanılır.
  - "pdf: false" yazarsan proje sitede görünür ama PDF'e girmez.
  - "galeri": proje açılınca görünen ek görseller (pafta, plan, kesit, analiz…). Sırayla listelenir.
    Her öğe ya sadece dosya yolu ("img/galeri/x/1.webp") ya da [yol, "Görsel adı"] olabilir; ad, görselin altında yazar.
    Görselleri img/galeri/<id>/ klasörüne koy. Küçük önizleme için aynı adla "-k" ekli dosya (1-k.webp) varsa o kullanılır, yoksa büyüğü.
  Tasarım (css/site.css) ve kod (js/site.js) bu dosyadan beslenir; onlara dokunmana gerek yok.
*/
window.PORTFOLYO = {
  kisi: {
    ad: "Aleyna Altunok",
    unvan: "Mimar / BIM Uzmanı",
    durum: "İstanbul · Kayseri · Seyahat engeli yok",
    giris: "İkon Proje'de mimar olarak çalışıyorum. Konutlardan kamu binalarına, kentsel dönüşümden villa projelerine kadar konsept, vaziyet planı, BIM modeli ve görselleştirme aşamalarında yer alıyorum.",
    foto: "img/aleyna.webp",
    dogum_tarihi: "02.03.2000", /* GG.AA.YYYY — yaş bundan otomatik hesaplanır */
    /* Künye: "{yas}" yazan yere güncel yaş gelir */
    kunye: [
      ["Unvan", "Mimar / BIM Uzmanı"],
      ["Yaş", "{yas}"],
      ["Projeler", "10 seçili iş · 2019–2024"],
      ["Sertifika", "ODTÜ BIM Uzmanı"],
      ["İngilizce", "PTE Academic 53"]
    ]
  },

  hakkimda: [
    "2023'te Cumhuriyet Üniversitesi Mimarlık bölümünden mezun oldum. Bitirme projem Urbaniva'da Kızılırmak kıyısında kentin buluşma noktası olacak bir kültür merkezi tasarladım.",
    "Stajlarımı Kayseri'de İkon Proje'de ve İstanbul'da GAD'de yaptım. Mart 2023'ten beri İkon Proje'de mimar olarak çalışıyorum. Teknopark, kentsel dönüşüm, belediye hizmet binası ve villa projelerinde görev aldım. Ofisin takvim, katalog ve kimlik kartı gibi kurumsal tasarımlarını da hazırladım.",
    "ODTÜ'nün 60 saatlik Yapı Bilgi Modelleme Uzmanı programını tamamladım."
  ],

  diller: ["Türkçe · Ana dil", "İngilizce · C1"],

  deneyim: [
    { tarih: "Mar 2023 – Günümüz", guncel: true, rol: "Mimar", yer: "İkon Proje · Kayseri",
      not: "ER-TEK Erciyes Teknopark, İBB Belediye Hizmet Binası, Matvita Villa Kompleksi, kurumsal tasarım" },
    { tarih: "Oca 2023 – Mar 2023", rol: "Stajyer Mimar", yer: "GAD · İstanbul",
      not: "Globa Balmumcu, Bodrum Bitez villa görselleştirmesi" },
    { tarih: "Tem 2022 – Eyl 2022", rol: "Stajyer Mimar", yer: "İkon Proje · Kayseri",
      not: "Develi Kentsel Dönüşüm, Küçükçalık Sosyal Yaşam Merkezi" }
  ],

  egitim: [
    { tarih: "2019 – 2023", rol: "Mimarlık, Lisans", yer: "Cumhuriyet Üniversitesi" },
    { tarih: "2014 – 2018", rol: "Lise", yer: "AGÜV TOBB Tekden Lisesi" }
  ],

  /* Filtre düğmeleri: anahtar → görünen ad. Projelerdeki "kat" alanı bu anahtarlardan biri olmalı. */
  kategoriler: { mesleki: "Mesleki", akademik: "Akademik", grafik: "Kurumsal tasarım" },

  projeler: [
    { id: "urbaniva", kat: "akademik", baslik: "Urbaniva", alt: "Kent Metafiziği · Bitirme Projesi", yil: "Proje 4002",
      tur: "Kültür merkezi", konum: "Sivas", durum: "Akademik", etiketler: ["Bitirme", "Kentsel analiz", "Render"],
      galeri: ["img/galeri/urbaniva/1.webp", "img/galeri/urbaniva/2.webp"],
      aciklama: "Kızılırmak kıyısında, kentin buluşma ihtiyacına cevap veren bir kültür ve sanat merkezi. Proje, yerleşmenin metafiziğinden yola çıkıyor: insanın bir yere yerleşmesi, huzur bulma ve dünyayı yeniden kurma çabası olarak ele alınıyor. Gösteri salonu, kentsel plaza, atölyeler, sergi salonları ve kütüphane tarihsel gelişim ve nehir analizleri üzerine kurgulandı." },
    { id: "degerlitas", kat: "akademik", baslik: "Değerli Taş", alt: "Şehrin Su Hafızası: Değirmen", yil: "Proje 4001",
      tur: "Kentsel bellek", konum: "Sivas", durum: "Akademik", etiketler: ["Analiz paftası", "Konsept", "İllüstrasyon"],
      galeri: [
        ["img/galeri/degerlitas/1.webp", "Analiz paftası"],
        ["img/galeri/degerlitas/2.webp", "Hazne Batıran"],
        ["img/galeri/degerlitas/3.webp", "Paşa Fabrikası"],
        ["img/galeri/degerlitas/4.webp", "Paşabahçe"],
        ["img/galeri/degerlitas/5.webp", "Taş Köprü"],
        ["img/galeri/degerlitas/6.webp", "Seferbey"],
        ["img/galeri/degerlitas/7.webp", "Halisbey"],
        ["img/galeri/degerlitas/8.webp", "Değirmen"],
        ["img/galeri/degerlitas/9.webp", "Apartman"],
        ["img/galeri/degerlitas/10.webp", "Akdeğirmen"]
      ],
      aciklama: "Sivas merkezindeki eski değirmenlerin yerlerini korumak ve suyun önemini hatırlatmak için, değirmen konumlarını işaret eden soyut elemanlar tasarlandı. Bir zamanlar akan dereler bugün kurumuş, değirmenlerin çoğundan iz kalmamış. Proje, değirmenlerin manevi ve işlevsel değerine dikkat çekerek gelecek kuşaklarda merak uyandırmayı amaçlıyor." },
    { id: "ertek", kat: "mesleki", baslik: "ER-TEK", alt: "Erciyes Teknopark · İkon Proje", yil: "2023",
      tur: "Teknopark / Ofis", konum: "Kayseri", durum: "Konsept", etiketler: ["Vaziyet planı", "Kütle", "Render"],
      galeri: ["img/galeri/ertek/1.webp", "img/galeri/ertek/2.webp"],
      aciklama: "Erciyes Teknopark için ofis kuleleri, AR-GE binaları, ofis blokları ve villa ofislerden oluşan bir kampüs önerisi. Vaziyet planı ve kütle yerleşimiyle birlikte kampüsün dış mekân görselleri hazırlandı." },
    { id: "develi", kat: "mesleki", baslik: "Develi Kentsel Dönüşüm", alt: "Kentsel Dönüşüm · İkon Proje", yil: "2022",
      tur: "Kentsel dönüşüm", konum: "Develi, Kayseri", durum: "Konsept", etiketler: ["Konut", "Kat planları", "Vaziyet planı"],
      galeri: [
        ["img/galeri/develi/1.webp", "Bölgesel ulaşım analizi"],
        ["img/galeri/develi/2.webp", "Alan analizi"],
        ["img/galeri/develi/3.webp", "Proje alanı"],
        ["img/galeri/develi/4.webp", "Etap ve proje alanı"],
        "img/galeri/develi/5.webp",
        ["img/galeri/develi/6.webp", "Vaziyet planı"],
        ["img/galeri/develi/7.webp", "Kütle diyagramı"],
        ["img/galeri/develi/8.webp", "Normal kat planı"],
        ["img/galeri/develi/9.webp", "Daire planı"],
        ["img/galeri/develi/10.webp", "Daire planı"]
      ],
      aciklama: "Develi için Z+5 ve Z+7 katlı konut bloklarından oluşan kentsel dönüşüm projesi. Bölgesel ulaşım analizi, etap ve proje alanı çalışması, vaziyet planı, kütle diyagramları, normal kat planı ve mobilyalı daire planları hazırlandı." },
    { id: "ibb", kat: "mesleki", baslik: "İBB", alt: "Belediye Hizmet Binası · İkon Proje", yil: "2023",
      tur: "Kamu / Sosyal", konum: "İstanbul", durum: "Konsept", etiketler: ["Kamu", "Kat şemaları", "Render"],
      galeri: ["img/galeri/ibb/1.webp", "img/galeri/ibb/2.webp"],
      aciklama: "İstanbul Büyükşehir Belediyesi için hizmet binası önerisi. Bodrum ve normal katlar için renk kodlu fonksiyon şemaları, kat kat aksonometrik diyagramlar, peyzajlı vaziyet aksonometrisi ve kent dokusu içinde görselleştirme yapıldı." },
    { id: "matvita", kat: "mesleki", baslik: "Mat Vita", alt: "Villa Projesi · İkon Proje", yil: "2023",
      tur: "Konut / Villa", konum: "Kayseri", durum: "Konsept", etiketler: ["Villa", "İç mekân", "Malzeme panosu"],
      galeri: ["img/galeri/matvita/1.webp", "img/galeri/matvita/2.webp"],
      aciklama: "Dört villadan oluşan bir villa kompleksi. Taş, ahşap ve koyu metal cepheli dış mekân görselleri; salon, giriş holü ve yemek alanı iç mekân görselleri; malzeme panosu; vaziyet, bodrum, zemin ve normal kat planları hazırlandı." },
    { id: "kucukcalik", kat: "mesleki", baslik: "Küçükçalık", alt: "Sosyal Yaşam Merkezi · İkon Proje", yil: "2022",
      tur: "Kentsel dönüşüm", konum: "Kayseri", durum: "Konsept", etiketler: ["Sosyal tesis", "Meydan", "Kolaj"],
      galeri: [
        ["img/galeri/kucukcalik/1.webp", "Vaziyet planı"],
        ["img/galeri/kucukcalik/6.webp", "Analiz ve diyagramlar"],
        ["img/galeri/kucukcalik/2.webp", "Perspektif"],
        ["img/galeri/kucukcalik/3.webp", "Perspektif"],
        ["img/galeri/kucukcalik/4.webp", "Perspektif"],
        ["img/galeri/kucukcalik/5.webp", "Perspektif"]
      ],
      aciklama: "Çevresindeki dokuya açılan bir meydan etrafında kurgulanan sosyal yaşam merkezi. Alan analizi, kütle ve fonksiyon diyagramları, vaziyet planı ve kolaj tekniğiyle hazırlanmış perspektif ve sokak siluetleri çalışıldı." },
    { id: "ikon", kat: "grafik", baslik: "İkon Proje Kurumsal", alt: "Kurumsal Tasarım · İkon Proje", yil: "2024",
      tur: "Kurumsal tasarım", konum: "İkon Proje", durum: "Uygulandı", etiketler: ["Takvim", "Proje kataloğu", "Kimlik kartı"],
      galeri: [
        ["img/galeri/ikon/1.webp", "Proje katalogları"],
        ["img/galeri/ikon/2.webp", "Proje katalogları"],
        ["img/galeri/ikon/3.webp", "Proje kataloğu"],
        ["img/galeri/ikon/4.webp", "Proje kataloğu"],
        ["img/galeri/ikon/5.webp", "Proje kataloğu"],
        ["img/galeri/ikon/6.webp", "Proje kataloğu"],
        ["img/galeri/ikon/7.webp", "2024 masa takvimi"],
        ["img/galeri/ikon/8.webp", "2024 masa takvimi"],
        ["img/galeri/ikon/9.webp", "2024 masa takvimi"],
        ["img/galeri/ikon/10.webp", "Kimlik kartı"],
        ["img/galeri/ikon/11.webp", "Kimlik kartı"],
        ["img/galeri/ikon/12.webp", "Günlük planlayıcı"],
        ["img/galeri/ikon/13.webp", "Günlük planlayıcı"]
      ],
      aciklama: "İkon Proje için 2024 masa takvimi, ofis projelerini tanıtan proje katalogları (İYTE B2 AR-GE Merkezi, Bornova Öğretmen Evi, Develi Kentsel Dönüşüm ve diğerleri), personel kimlik kartı ve günlük planlayıcı tasarlandı." },
    { id: "globa", kat: "mesleki", baslik: "Globa", alt: "Kentsel Dönüşüm · GAD", yil: "2023",
      tur: "Kentsel dönüşüm", konum: "Balmumcu, İstanbul", durum: "Görselleştirme", etiketler: ["Analiz paftası", "Görselleştirme"],
      galeri: ["img/galeri/globa/1.webp"],
      aciklama: "GAD için İstanbul Balmumcu'daki Globa projesinin konum, ulaşım, fiziki durum, imar durumu ve yeşil alan endeksi analizlerini içeren sunum paftaları hazırlandı; konsept proje görünümleri ve kesit yerleşimi düzenlendi." },
    { id: "bitez", kat: "mesleki", baslik: "Bodrum Bitez", alt: "Villa · GAD", yil: "2023",
      tur: "Konut / Villa", konum: "Bitez, Bodrum", durum: "Görselleştirme", etiketler: ["Plan render", "Villa"],
      galeri: ["img/galeri/bitez/1.webp"],
      aciklama: "GAD için Bodrum Bitez'deki villanın bodrum ve zemin kat planları; mahal listesi ve alan hesaplarıyla birlikte renkli ve mobilyalı plan görselleri olarak hazırlandı." }
  ],

  sertifikalar: {
    one_cikan: {
      veren: "ODTÜ Sürekli Eğitim Merkezi",
      baslik: "Yapı Bilgi Modelleme (BIM) Uzmanı Sertifika Programı",
      not: "60 saatlik program · 6 Kasım – 20 Aralık 2023",
      gorsel: "img/odtu-bim.webp",
      belge_no: "ODT.UEB.S2300037.359",
      dogrula: "https://sem.metu.edu.tr/sertifika-sorgulama.html"
    },
    dil: {
      veren: "Pearson", baslik: "PTE Academic", genel: 53,
      not: "Genel puan · Sınav: 6 Temmuz 2025 · Geçerlilik: 6 Temmuz 2027",
      puanlar: [["Dinleme", 50], ["Okuma", 56], ["Konuşma", 71], ["Yazma", 45]]
    },
    diger: [
      { veren: "Autodesk", baslik: "Autodesk Certified", not: "Autodesk yazılım sertifikası" },
      { veren: "Eğitim", baslik: "Design Thinking", not: "Tasarım odaklı düşünme eğitimi" }
    ]
  },

  /* [ad, seviye yazısı, yüzde] */
  yazilimlar: [
    ["Revit", "İleri", 85], ["AutoCAD", "İleri", 90], ["Adobe (Ps, Ai, Id)", "İleri", 90], ["SketchUp", "İyi", 70],
    ["Lumion", "İyi", 60], ["V-Ray", "İyi", 60], ["Word", "İyi", 60], ["Navisworks", "Orta", 40]
  ],

  iletisim: {
    baslik: "", /* boş bırakılırsa başlık görünmez */
    eposta: "arch.aleynaaltunok@gmail.com",
    telefon: "+90 505 125 34 34",
    linkedin: { adres: "https://www.linkedin.com/in/aleynaaltunok-bb0908249/", yazi: "linkedin.com/in/aleynaaltunok" },
    konum: "İstanbul · Kayseri, Türkiye"
  }
};

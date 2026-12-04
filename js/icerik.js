/*
  PORTFOLYO İÇERİĞİ — güncelleme yapacağın TEK dosya burası. Site dili: İngilizce.
  - Yeni proje: projeler listesine bir blok ekle, kapak görselini img/<id>.webp olarak koy.
  - Sıra: listedeki sıra sitede ve PDF'te aynen kullanılır.
  - "pdf: false" yazarsan proje sitede görünür ama PDF'e girmez.
  - "galeri": proje açılınca görünen ek görseller (plan, kesit, analiz, perspektif…). Sırayla listelenir.
    Her öğe ya sadece dosya yolu ("img/galeri/x/1.webp") ya da [yol, "Görsel adı"] olabilir; ad, görselin altında yazar.
    Görselleri img/galeri/<id>/ klasörüne koy. Küçük önizleme için aynı adla "-k" ekli dosya (1-k.webp) varsa o kullanılır, yoksa büyüğü.
  - Arayüz yazıları (menü, düğmeler) en alttaki "arayuz" bölümünde.
  Tasarım (css/site.css) ve kod (js/site.js) bu dosyadan beslenir; onlara dokunmana gerek yok.
*/
window.PORTFOLYO = {
  kisi: {
    ad: "Aleyna Altunok",
    unvan: "Architect / BIM Specialist",
    durum: "Istanbul · Kayseri · Open to relocation",
    giris: "I work as an architect at İkon Proje. From housing to public buildings and from urban transformation to villas, I take part in concept design, site planning, BIM modelling and visualisation.",
    foto: "img/aleyna.webp",
    dogum_tarihi: "02.03.2000", /* GG.AA.YYYY — yaş bundan otomatik hesaplanır */
    /* Künye: "{yas}" yazan yere güncel yaş gelir */
    kunye: [
      ["Title", "Architect / BIM Specialist"],
      ["Age", "{yas}"],
      ["Projects", "10 selected works · 2019–2024"],
      ["Certificate", "METU BIM Specialist"],
      ["English", "PTE Academic 53"]
    ]
  },

  hakkimda: [
    "I graduated from the Department of Architecture at Sivas Cumhuriyet University in 2023. For my graduation project, Urbaniva, I designed a cultural centre on the banks of the Kızılırmak river as a new meeting point for the city.",
    "I completed my internships at İkon Proje in Kayseri and at GAD in Istanbul. Since March 2023 I have been working as an architect at İkon Proje, on technopark, urban transformation, municipal service building and villa projects. I also designed the office's corporate materials, including calendars, catalogues and ID cards.",
    "I completed METU's 60-hour Building Information Modelling (BIM) Specialist programme."
  ],

  diller: ["Turkish · Native", "English · C1"],

  deneyim: [
    { tarih: "Mar 2023 – Present", guncel: true, rol: "Architect", yer: "İkon Proje · Kayseri",
      not: "ER-TEK Erciyes Technopark, İBB Municipal Service Building, Mat Vita villa complex, corporate design" },
    { tarih: "Jan 2023 – Mar 2023", rol: "Architectural Intern", yer: "GAD · Istanbul",
      not: "Globa Balmumcu, Bodrum Bitez villa visualisation" },
    { tarih: "Jul 2022 – Sep 2022", rol: "Architectural Intern", yer: "İkon Proje · Kayseri",
      not: "Develi Urban Transformation, Küçükçalık Social Life Centre" }
  ],

  egitim: [
    { tarih: "2019 – 2023", rol: "B.Arch, Architecture", yer: "Sivas Cumhuriyet University" },
    { tarih: "2014 – 2018", rol: "High School", yer: "AGÜV TOBB Tekden High School" }
  ],

  /* Filtre düğmeleri: anahtar → görünen ad. Projelerdeki "kat" alanı bu anahtarlardan biri olmalı. */
  kategoriler: { mesleki: "Professional", akademik: "Academic", grafik: "Corporate design" },

  projeler: [
    { id: "urbaniva", kat: "akademik", baslik: "Urbaniva", alt: "Urban Metaphysics · Graduation Project", yil: "Project 4002",
      tur: "Cultural centre", konum: "Sivas", durum: "Academic", etiketler: ["Graduation", "Urban analysis", "Render"],
      galeri: [
        ["img/galeri/urbaniva/1.webp", "Analysis boards"],
        ["img/galeri/urbaniva/2.webp", "Site analysis"],
        ["img/galeri/urbaniva/3.webp", "Users and urban functions"],
        ["img/galeri/urbaniva/4.webp", "Function relationship diagram"],
        ["img/galeri/urbaniva/5.webp", "Massing diagram"],
        ["img/galeri/urbaniva/6.webp", "Floor plans"]
      ],
      aciklama: "A cultural and arts centre on the banks of the Kızılırmak that answers the city's need for a place to meet. The project starts from the metaphysics of settlement: settling in a place is read as a search for peace and an effort to rebuild one's world. A performance hall, an urban plaza, workshops, exhibition halls and a library were organised around analyses of the city's historical development and the river." },
    { id: "degerlitas", kat: "akademik", baslik: "Precious Stone", alt: "The City's Water Memory: Mills", yil: "Project 4001",
      tur: "Urban memory", konum: "Sivas", durum: "Academic", etiketler: ["Analysis board", "Concept", "Illustration"],
      galeri: [
        ["img/galeri/degerlitas/1.webp", "Analysis board"],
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
      aciklama: "Abstract markers were designed to mark the sites of the old mills in central Sivas and to recall the importance of water. The streams that once flowed have dried up and most of the mills have left no trace. The project draws attention to the spiritual and functional value of the mills, aiming to spark curiosity in future generations." },
    { id: "ertek", kat: "mesleki", baslik: "ER-TEK", alt: "Erciyes Technopark · İkon Proje", yil: "2023",
      tur: "Technopark / Office", konum: "Kayseri", durum: "Concept", etiketler: ["Site plan", "Massing", "Render"],
      galeri: [
        ["img/galeri/ertek/1.webp", "Office towers"],
        ["img/galeri/ertek/2.webp", "Campus aerial view"],
        ["img/galeri/ertek/3.webp", "Site plan"]
      ],
      aciklama: "A campus proposal for Erciyes Technopark made up of office towers, R&D buildings, office blocks and villa offices. Alongside the site plan and massing layout, exterior visualisations of the campus were produced." },
    { id: "develi", kat: "mesleki", baslik: "Develi Urban Transformation", alt: "Urban Transformation · İkon Proje", yil: "2022",
      tur: "Urban transformation", konum: "Develi, Kayseri", durum: "Concept", etiketler: ["Housing", "Floor plans", "Site plan"],
      galeri: [
        ["img/galeri/develi/1.webp", "Regional transport analysis"],
        ["img/galeri/develi/2.webp", "Site analysis"],
        ["img/galeri/develi/3.webp", "Project area"],
        ["img/galeri/develi/4.webp", "Phasing and project area"],
        "img/galeri/develi/5.webp",
        ["img/galeri/develi/6.webp", "Site plan"],
        ["img/galeri/develi/7.webp", "Massing diagram"],
        ["img/galeri/develi/8.webp", "Typical floor plan"],
        ["img/galeri/develi/9.webp", "Apartment plan"],
        ["img/galeri/develi/10.webp", "Apartment plan"]
      ],
      aciklama: "An urban transformation project for Develi made up of 6- and 8-storey residential blocks. The work covered a regional transport analysis, phasing and project area studies, the site plan, massing diagrams, the typical floor plan and furnished apartment plans." },
    { id: "ibb", kat: "mesleki", baslik: "İBB", alt: "Municipal Service Building · İkon Proje", yil: "2023",
      tur: "Public / Civic", konum: "Istanbul", durum: "Concept", etiketler: ["Public", "Floor diagrams", "Render"],
      galeri: [
        ["img/galeri/ibb/1.webp", "Aerial view in the urban context"],
        ["img/galeri/ibb/2.webp", "Landscaped site axonometric"],
        ["img/galeri/ibb/3.webp", "Location and transport map"],
        ["img/galeri/ibb/4.webp", "Floor function diagrams"],
        ["img/galeri/ibb/5.webp", "Floor-by-floor axonometric"],
        ["img/galeri/ibb/6.webp", "Function diagram"],
        ["img/galeri/ibb/7.webp", "Function diagram"],
        ["img/galeri/ibb/8.webp", "Function diagram"],
        ["img/galeri/ibb/9.webp", "Function diagram"]
      ],
      aciklama: "A service building proposal for the Istanbul Metropolitan Municipality. The work included colour-coded function diagrams for the basement and upper floors, floor-by-floor axonometric diagrams, a landscaped site axonometric and visualisations within the urban fabric." },
    { id: "matvita", kat: "mesleki", baslik: "Mat Vita", alt: "Villa Project · İkon Proje", yil: "2023",
      tur: "Residential / Villa", konum: "Kayseri", durum: "Concept", etiketler: ["Villa", "Interior", "Material board"],
      galeri: [
        ["img/galeri/matvita/1.webp", "Interiors and material board"],
        ["img/galeri/matvita/2.webp", "Site plan"],
        ["img/galeri/matvita/3.webp", "Basement floor plan"],
        ["img/galeri/matvita/4.webp", "Ground floor plan"],
        ["img/galeri/matvita/5.webp", "Typical floor plan"]
      ],
      aciklama: "A complex of four villas. The work included exterior visualisations with stone, timber and dark metal façades; interior visualisations of the living room, entrance hall and dining area; a material board; and the site, basement, ground and typical floor plans." },
    { id: "kucukcalik", kat: "mesleki", baslik: "Küçükçalık", alt: "Social Life Centre · İkon Proje", yil: "2022",
      tur: "Urban transformation", konum: "Kayseri", durum: "Concept", etiketler: ["Social facility", "Public square", "Collage"],
      galeri: [
        ["img/galeri/kucukcalik/1.webp", "Site plan"],
        ["img/galeri/kucukcalik/6.webp", "Analysis and diagrams"],
        ["img/galeri/kucukcalik/2.webp", "Perspective"],
        ["img/galeri/kucukcalik/3.webp", "Perspective"],
        ["img/galeri/kucukcalik/4.webp", "Perspective"],
        ["img/galeri/kucukcalik/5.webp", "Perspective"]
      ],
      aciklama: "A social life centre organised around a public square that opens onto the surrounding urban fabric. The work covered site analysis, massing and function diagrams, the site plan, and collage-style perspectives and street elevations." },
    { id: "ikon", kat: "grafik", baslik: "İkon Proje Corporate", alt: "Corporate Design · İkon Proje", yil: "2024",
      tur: "Corporate design", konum: "İkon Proje", durum: "Realised", etiketler: ["Calendar", "Project catalogue", "ID card"],
      galeri: [
        ["img/galeri/ikon/1.webp", "Project catalogues"],
        ["img/galeri/ikon/2.webp", "Project catalogues"],
        ["img/galeri/ikon/3.webp", "Project catalogue"],
        ["img/galeri/ikon/4.webp", "Project catalogue"],
        ["img/galeri/ikon/5.webp", "Project catalogue"],
        ["img/galeri/ikon/6.webp", "Project catalogue"],
        ["img/galeri/ikon/7.webp", "2024 desk calendar"],
        ["img/galeri/ikon/8.webp", "2024 desk calendar"],
        ["img/galeri/ikon/9.webp", "2024 desk calendar"],
        ["img/galeri/ikon/10.webp", "Staff ID card"],
        ["img/galeri/ikon/11.webp", "Staff ID card"],
        ["img/galeri/ikon/12.webp", "Daily planner"],
        ["img/galeri/ikon/13.webp", "Daily planner"]
      ],
      aciklama: "For İkon Proje I designed the 2024 desk calendar, catalogues presenting the office's projects (İYTE B2 R&D Centre, Bornova Teachers' House, Develi Urban Transformation and others), the staff ID card and a daily planner." },
    { id: "globa", kat: "mesleki", baslik: "Globa", alt: "Urban Transformation · GAD", yil: "2023",
      tur: "Urban transformation", konum: "Balmumcu, Istanbul", durum: "Visualisation", etiketler: ["Analysis board", "Visualisation"],
      galeri: [
        ["img/galeri/globa/1.webp", "Presentation sheet: location and transport"],
        ["img/galeri/globa/2.webp", "Presentation sheet: site, zoning and green space"],
        ["img/galeri/globa/3.webp", "Presentation sheet: mixed-use programme"]
      ],
      aciklama: "For GAD, I prepared presentation sheets for the Globa project in Balmumcu, Istanbul, covering location, transport, existing conditions, zoning and green space index analyses, and laid out the concept views and section." },
    { id: "bitez", kat: "mesleki", baslik: "Bodrum Bitez", alt: "Villa · GAD", yil: "2023",
      tur: "Residential / Villa", konum: "Bitez, Bodrum", durum: "Visualisation", etiketler: ["Plan render", "Villa"],
      galeri: [
        ["img/galeri/bitez/1.webp", "Ground floor plan"],
        ["img/galeri/bitez/2.webp", "Basement floor plan"]
      ],
      aciklama: "For GAD, I produced coloured, furnished plan visualisations of the basement and ground floors of a villa in Bitez, Bodrum, complete with room schedules and area calculations." }
  ],

  sertifikalar: {
    one_cikan: {
      veren: "METU Continuing Education Centre",
      baslik: "Building Information Modelling (BIM) Specialist Certificate Programme",
      not: "60-hour programme · 6 November – 20 December 2023",
      gorsel: "img/odtu-bim.webp",
      belge_no: "ODT.UEB.S2300037.359",
      dogrula: "https://sem.metu.edu.tr/sertifika-sorgulama.html"
    },
    dil: {
      veren: "Pearson", baslik: "PTE Academic", genel: 53,
      not: "Overall score · Test date: 6 July 2025 · Valid until: 6 July 2027",
      puanlar: [["Listening", 50], ["Reading", 56], ["Speaking", 71], ["Writing", 45]]
    },
    diger: [
      { veren: "Autodesk", baslik: "Autodesk Certified", not: "Autodesk software certification" },
      { veren: "Training", baslik: "Design Thinking", not: "Design thinking training" }
    ]
  },

  /* [ad, seviye yazısı, yüzde] */
  yazilimlar: [
    ["Revit", "Advanced", 85], ["AutoCAD", "Advanced", 90], ["Adobe (Ps, Ai, Id)", "Advanced", 90], ["SketchUp", "Good", 70],
    ["Lumion", "Good", 60], ["V-Ray", "Good", 60], ["Word", "Good", 60], ["Navisworks", "Intermediate", 40]
  ],

  iletisim: {
    baslik: "", /* boş bırakılırsa başlık görünmez */
    eposta: "arch.aleynaaltunok@gmail.com",
    telefon: "+90 505 125 34 34",
    linkedin: { adres: "https://www.linkedin.com/in/aleynaaltunok-bb0908249/", yazi: "linkedin.com/in/aleynaaltunok" },
    konum: "Istanbul · Kayseri, Türkiye"
  },

  /* Arayüz yazıları (menü, başlıklar, düğmeler) */
  arayuz: {
    dil: "en",
    menu: { hakkimda: "About", sertifikalar: "Certificates", projeler: "Projects", iletisim: "Contact", tema: "Theme" },
    projeleri_gor: "View projects", iletisime_gec: "Get in touch",
    bolum: { hakkimda: "About", sertifikalar: "Certificates", yazilimlar: "Software", projeler: "Selected works" },
    yazilim_not: "Proficiency",
    etiket: { dil: "Languages", deneyim: "Experience", egitim: "Education" },
    hepsi: "All", filtre: "Filter projects", proje: "projects", tek_proje: "project", belge: "certificates",
    detay: "View details", kapat: "Close ✕", onceki_proje: "← Previous project", sonraki_proje: "Next project →",
    buyut: "Enlarge ↗", gorsel: "image", onceki_gorsel: "Previous image", sonraki_gorsel: "Next image",
    meta: { tur: "Type", yil: "Year", konum: "Location", durum: "Status" },
    belge_no: "Certificate no", dogrula: "Verify certificate ↗",
    iletisim: { eposta: "Email", telefon: "Phone", linkedin: "LinkedIn", konum: "Location", kopyala: "Copy", kopyalandi: "Copied" }
  }
};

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
    /* Künye: "{yas}" yazan yere güncel yaş, "{proje}" yazan yere proje sayısı gelir */
    kunye: [
      ["Title", "Architect / BIM Specialist"],
      ["Age", "{yas}"],
      ["Projects", "{proje} selected works"],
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
  kategoriler: { mesleki: "Professional", ic: "Interior", akademik: "Academic", grafik: "Corporate design" },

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
        ["img/galeri/ibb/2.webp", "Exterior view"],
        ["img/galeri/ibb/3.webp", "Exterior view"],
        ["img/galeri/ibb/4.webp", "Exterior view"],
        ["img/galeri/ibb/5.webp", "Aerial view"],
        ["img/galeri/ibb/6.webp", "Aerial view"],
        ["img/galeri/ibb/7.webp", "Site axonometric"],
        ["img/galeri/ibb/8.webp", "Site axonometric"],
        ["img/galeri/ibb/9.webp", "Site axonometric"],
        ["img/galeri/ibb/10.webp", "Location map"],
        ["img/galeri/ibb/11.webp", "Transport analysis"],
        ["img/galeri/ibb/12.webp", "Basement floor -4 plan"],
        ["img/galeri/ibb/13.webp", "Basement floor -3 plan"],
        ["img/galeri/ibb/14.webp", "Basement floor -2 plan"],
        ["img/galeri/ibb/15.webp", "Floor -1 plan"],
        ["img/galeri/ibb/16.webp", "Ground floor plan"],
        ["img/galeri/ibb/17.webp", "First floor plan"],
        ["img/galeri/ibb/18.webp", "Second floor plan"],
        ["img/galeri/ibb/19.webp", "Third floor plan"],
        ["img/galeri/ibb/20.webp", "Fourth floor plan"],
        ["img/galeri/ibb/21.webp", "Floor function diagrams"],
        ["img/galeri/ibb/22.webp", "Floor-by-floor axonometric"],
        ["img/galeri/ibb/23.webp", "Function diagram"],
        ["img/galeri/ibb/24.webp", "Function diagram"]
      ],
      aciklama: "A service building proposal for the Istanbul Metropolitan Municipality. The work included location and transport analyses, floor plans from the fourth basement level to the fourth floor, colour-coded function diagrams, floor-by-floor axonometrics, landscaped site axonometrics and visualisations within the urban fabric." },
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
      aciklama: "For GAD, I produced coloured, furnished plan visualisations of the basement and ground floors of a villa in Bitez, Bodrum, complete with room schedules and area calculations." },
    /* --- 6 Aralık 2026: PROJELER klasöründen eklenenler (yıl/konum/durum bilgisi eksik olanlar boş) --- */
    { id: "address-sahabiye", kat: "mesleki", baslik: "Address Sahabiye", alt: "Residential Towers", yil: "",
      tur: "Residential / High-rise", konum: "Sahabiye, Kayseri", durum: "", etiketler: ["Housing", "High-rise", "Render"],
      galeri: [
        ["img/galeri/address-sahabiye/2.webp", "Aerial view"],
        ["img/galeri/address-sahabiye/3.webp", "Aerial view"],
        ["img/galeri/address-sahabiye/4.webp", "Exterior view"],
        ["img/galeri/address-sahabiye/5.webp", "Exterior view"],
        ["img/galeri/address-sahabiye/6.webp", "Aerial view"],
        ["img/galeri/address-sahabiye/7.webp", "Night view"],
        ["img/galeri/address-sahabiye/8.webp", "Night view"],
        ["img/galeri/address-sahabiye/9.webp", "Exterior view"],
        ["img/galeri/address-sahabiye/10.webp", "Exterior view"],
        ["img/galeri/address-sahabiye/11.webp", "Rooftop"],
        ["img/galeri/address-sahabiye/12.webp", "Entrance lobby"],
        ["img/galeri/address-sahabiye/13.webp", "Swimming pool"],
        ["img/galeri/address-sahabiye/14.webp", "Café"],
        ["img/galeri/address-sahabiye/15.webp", "Café"],
        ["img/galeri/address-sahabiye/16.webp", "Café"],
        ["img/galeri/address-sahabiye/17.webp", "Café"]
      ],
      aciklama: "A residential high-rise development in Sahabiye, Kayseri. The visualisation set covers the towers at street level, aerial and night views, and the shared amenities: entrance lobby, swimming pool and café." },
    { id: "kayseri-station", kat: "mesleki", baslik: "Kayseri Station", alt: "Residential Development", yil: "",
      tur: "Residential / Mixed-use", konum: "Kayseri", durum: "", etiketler: ["Housing", "Landscape", "Apartment plans"],
      galeri: [
        ["img/galeri/kayseri-station/2.webp", "Exterior view"],
        ["img/galeri/kayseri-station/3.webp", "Courtyard at dusk"],
        ["img/galeri/kayseri-station/4.webp", "Exterior view"],
        ["img/galeri/kayseri-station/5.webp", "Aerial view"],
        ["img/galeri/kayseri-station/6.webp", "Aerial view"],
        ["img/galeri/kayseri-station/7.webp", "Aerial view"],
        ["img/galeri/kayseri-station/8.webp", "Block K apartment plan"],
        ["img/galeri/kayseri-station/9.webp", "Block K apartment plan"],
        ["img/galeri/kayseri-station/10.webp", "Block L apartment plan"],
        ["img/galeri/kayseri-station/11.webp", "Block L apartment plan"],
        ["img/galeri/kayseri-station/12.webp", "Block M apartment plan"],
        ["img/galeri/kayseri-station/13.webp", "Block M apartment plan"]
      ],
      aciklama: "A residential development in Kayseri with mid-rise blocks around landscaped courtyards. The work includes street-level, courtyard and aerial visualisations, and furnished apartment plans for blocks K, L and M." },
    { id: "tema", kat: "mesleki", baslik: "TEMA", alt: "Residential Development", yil: "",
      tur: "Residential", konum: "", durum: "", etiketler: ["Housing", "Site plan", "Floor plans"],
      galeri: [
        ["img/galeri/tema/2.webp", "Exterior view"],
        ["img/galeri/tema/3.webp", "Night view"],
        ["img/galeri/tema/4.webp", "Street view"],
        ["img/galeri/tema/5.webp", "Garden"],
        ["img/galeri/tema/6.webp", "Landscaped courtyard"],
        ["img/galeri/tema/7.webp", "Terrace"],
        ["img/galeri/tema/8.webp", "Entrance"],
        ["img/galeri/tema/9.webp", "Aerial view"],
        ["img/galeri/tema/10.webp", "Aerial view"],
        ["img/galeri/tema/11.webp", "Site analysis"],
        ["img/galeri/tema/12.webp", "Landmarks"],
        ["img/galeri/tema/13.webp", "Sun and wind analysis"],
        ["img/galeri/tema/14.webp", "Transport axes"],
        ["img/galeri/tema/15.webp", "Site key plan"],
        ["img/galeri/tema/16.webp", "Block A1 ground floor plan"],
        ["img/galeri/tema/17.webp", "Block A1 typical floor plan"],
        ["img/galeri/tema/18.webp", "Block B ground floor plan"],
        ["img/galeri/tema/19.webp", "Block C typical floor plan"],
        ["img/galeri/tema/20.webp", "Block D1 ground floor plan"],
        ["img/galeri/tema/21.webp", "Block F1 typical floor plan"]
      ],
      aciklama: "A residential development of mid-rise blocks arranged around a landscaped central garden. The work includes site analyses, the site key plan, ground and typical floor plans for several blocks, and day and night visualisations." },
    { id: "malatya-yakinca", kat: "mesleki", baslik: "Malatya Yakınca", alt: "Neighbourhood Renewal", yil: "",
      tur: "Residential / Urban renewal", konum: "Yakınca, Malatya", durum: "", etiketler: ["Housing", "Earthquake recovery", "Analysis"],
      galeri: [
        ["img/galeri/malatya-yakinca/2.webp", "Exterior view"],
        ["img/galeri/malatya-yakinca/3.webp", "Street view"],
        ["img/galeri/malatya-yakinca/4.webp", "Exterior view"],
        ["img/galeri/malatya-yakinca/5.webp", "Exterior view"],
        ["img/galeri/malatya-yakinca/6.webp", "Aerial view"],
        ["img/galeri/malatya-yakinca/7.webp", "Wider context analysis"],
        ["img/galeri/malatya-yakinca/8.webp", "Approach to the site"],
        ["img/galeri/malatya-yakinca/9.webp", "Earthquake risk analysis"],
        ["img/galeri/malatya-yakinca/10.webp", "Landmarks"],
        ["img/galeri/malatya-yakinca/11.webp", "Sun and wind analysis"],
        ["img/galeri/malatya-yakinca/12.webp", "Site plan"],
        ["img/galeri/malatya-yakinca/13.webp", "Block layout"],
        ["img/galeri/malatya-yakinca/14.webp", "Typical floor plan"]
      ],
      aciklama: "A neighbourhood-scale housing project in Yakınca, Malatya. The work covers wider-context, earthquake-risk and sun-and-wind analyses, the approach to the site, the site plan and typical floor plan, and exterior visualisations of the residential blocks." },
    { id: "hatay-bitisik", kat: "mesleki", baslik: "Hatay Bitişik", alt: "Neighbourhood Renewal", yil: "",
      tur: "Residential / Urban renewal", konum: "Hatay", durum: "", etiketler: ["Housing", "Earthquake recovery", "Floor plans"],
      galeri: [
        ["img/galeri/hatay-bitisik/2.webp", "Aerial view"],
        ["img/galeri/hatay-bitisik/3.webp", "Aerial view"],
        ["img/galeri/hatay-bitisik/4.webp", "Aerial view"],
        ["img/galeri/hatay-bitisik/5.webp", "Aerial view"],
        ["img/galeri/hatay-bitisik/6.webp", "Street view"],
        ["img/galeri/hatay-bitisik/7.webp", "Exterior view"],
        ["img/galeri/hatay-bitisik/8.webp", "Exterior view"],
        ["img/galeri/hatay-bitisik/9.webp", "Exterior view"],
        ["img/galeri/hatay-bitisik/10.webp", "Exterior view"],
        ["img/galeri/hatay-bitisik/11.webp", "Street view"],
        ["img/galeri/hatay-bitisik/12.webp", "Exterior view"],
        ["img/galeri/hatay-bitisik/13.webp", "Exterior view"],
        ["img/galeri/hatay-bitisik/14.webp", "Location and land use"],
        ["img/galeri/hatay-bitisik/15.webp", "Site analysis"],
        ["img/galeri/hatay-bitisik/16.webp", "Site analysis"],
        ["img/galeri/hatay-bitisik/17.webp", "Project overview"],
        ["img/galeri/hatay-bitisik/18.webp", "Sun and wind analysis"],
        ["img/galeri/hatay-bitisik/19.webp", "Topography analysis"],
        ["img/galeri/hatay-bitisik/20.webp", "Block A typical floor plan"],
        ["img/galeri/hatay-bitisik/21.webp", "Block B typical floor plan"],
        ["img/galeri/hatay-bitisik/22.webp", "Block C typical floor plan"],
        ["img/galeri/hatay-bitisik/23.webp", "Block D typical floor plan"],
        ["img/galeri/hatay-bitisik/24.webp", "Block E typical floor plan"]
      ],
      aciklama: "A housing project for the Bitişik neighbourhood in Hatay. The work includes location, land-use, topography and sun-and-wind analyses, typical floor plans for blocks A to E, and aerial and street-level visualisations." },
    { id: "iyte-g2-g5", kat: "mesleki", baslik: "İYTE G2–G5", alt: "Campus Buildings", yil: "",
      tur: "Education / Research", konum: "Urla, İzmir", durum: "", etiketler: ["Campus", "Analysis", "Render"],
      galeri: [
        ["img/galeri/iyte-g2-g5/2.webp", "Aerial view"],
        ["img/galeri/iyte-g2-g5/3.webp", "Aerial view"],
        ["img/galeri/iyte-g2-g5/4.webp", "Aerial view"],
        ["img/galeri/iyte-g2-g5/5.webp", "Entrance"],
        ["img/galeri/iyte-g2-g5/6.webp", "Exterior view"],
        ["img/galeri/iyte-g2-g5/7.webp", "Exterior view"],
        ["img/galeri/iyte-g2-g5/8.webp", "Exterior view"],
        ["img/galeri/iyte-g2-g5/9.webp", "Exterior view"],
        ["img/galeri/iyte-g2-g5/10.webp", "Aerial view"],
        ["img/galeri/iyte-g2-g5/11.webp", "Exterior view"],
        ["img/galeri/iyte-g2-g5/12.webp", "Exterior view"],
        ["img/galeri/iyte-g2-g5/13.webp", "Aerial view"],
        ["img/galeri/iyte-g2-g5/14.webp", "City context: İzmir"],
        ["img/galeri/iyte-g2-g5/15.webp", "Campus context"],
        ["img/galeri/iyte-g2-g5/16.webp", "Distance analysis"],
        ["img/galeri/iyte-g2-g5/17.webp", "Slope analysis"],
        ["img/galeri/iyte-g2-g5/18.webp", "Sun and wind analysis"],
        ["img/galeri/iyte-g2-g5/19.webp", "Site plan"],
        ["img/galeri/iyte-g2-g5/20.webp", "Ground floor plan"]
      ],
      aciklama: "A group of buildings (G2–G5) for the İzmir Institute of Technology campus. The work covers city-scale and site analyses (distances, slope, sun and wind), the site and ground floor plans, and aerial and eye-level visualisations." },
    { id: "ahievran", kat: "mesleki", baslik: "Ahievran", alt: "Residential and Commercial", yil: "",
      tur: "Mixed-use", konum: "", durum: "", etiketler: ["Housing", "Retail podium", "Render"],
      galeri: [
        ["img/galeri/ahievran/2.webp", "Exterior view"],
        ["img/galeri/ahievran/3.webp", "Aerial view"],
        ["img/galeri/ahievran/4.webp", "Pool terrace"],
        ["img/galeri/ahievran/5.webp", "Retail street"],
        ["img/galeri/ahievran/6.webp", "Aerial view"],
        ["img/galeri/ahievran/7.webp", "Aerial view"],
        ["img/galeri/ahievran/8.webp", "Corner view"],
        ["img/galeri/ahievran/9.webp", "Aerial view"],
        ["img/galeri/ahievran/10.webp", "Exterior view"]
      ],
      aciklama: "A mixed-use development of residential blocks above a continuous retail podium. The visualisations show the shopfronts, the podium terraces, the pool and the development from the air." },
    { id: "derince", kat: "mesleki", baslik: "Derince Barrier-Free Living Centre", alt: "Social Facility", yil: "",
      tur: "Public / Social", konum: "Derince, Kocaeli", durum: "", etiketler: ["Public", "Accessibility", "Render"],
      galeri: [
        ["img/galeri/derince/2.webp", "Aerial view"],
        ["img/galeri/derince/3.webp", "Entrance"],
        ["img/galeri/derince/4.webp", "Exterior view"],
        ["img/galeri/derince/5.webp", "Exterior view"],
        ["img/galeri/derince/6.webp", "Exterior view"],
        ["img/galeri/derince/7.webp", "Exterior view"]
      ],
      aciklama: "A barrier-free living centre in Derince, Kocaeli. The visualisations show the building from the air, its entrances and landscaped approach." },
    { id: "kocasinan-ozel-egitim", kat: "mesleki", baslik: "Kocasinan Special Education Centre", alt: "Education", yil: "",
      tur: "Education", konum: "Kocasinan, Kayseri", durum: "", etiketler: ["School", "Education", "Render"],
      galeri: [
        ["img/galeri/kocasinan-ozel-egitim/2.webp", "Schoolyard"],
        ["img/galeri/kocasinan-ozel-egitim/3.webp", "Schoolyard"],
        ["img/galeri/kocasinan-ozel-egitim/4.webp", "Aerial view"],
        ["img/galeri/kocasinan-ozel-egitim/5.webp", "Exterior view"],
        ["img/galeri/kocasinan-ozel-egitim/6.webp", "Exterior view"],
        ["img/galeri/kocasinan-ozel-egitim/7.webp", "Exterior view"]
      ],
      aciklama: "A special education centre in Kocasinan, Kayseri. The visualisations show the entrance, the schoolyard and the building from the air." },
    { id: "kecioren-anaokulu", kat: "mesleki", baslik: "Keçiören Kindergarten", alt: "Education", yil: "",
      tur: "Education", konum: "Keçiören, Ankara", durum: "", etiketler: ["School", "Kindergarten", "Render"],
      galeri: [
        ["img/galeri/kecioren-anaokulu/2.webp", "Entrance"],
        ["img/galeri/kecioren-anaokulu/3.webp", "Exterior view"],
        ["img/galeri/kecioren-anaokulu/4.webp", "Exterior view"],
        ["img/galeri/kecioren-anaokulu/5.webp", "Playground"],
        ["img/galeri/kecioren-anaokulu/6.webp", "Aerial view"],
        ["img/galeri/kecioren-anaokulu/7.webp", "Aerial view"],
        ["img/galeri/kecioren-anaokulu/8.webp", "Aerial view"],
        ["img/galeri/kecioren-anaokulu/9.webp", "Aerial view"],
        ["img/galeri/kecioren-anaokulu/10.webp", "Site plan"]
      ],
      aciklama: "A kindergarten in Keçiören, Ankara, with a colourful façade and play areas. The visualisations show the building at street level, the playground and the site from the air." },
    { id: "didim-hotel", kat: "mesleki", baslik: "Didim Hotel", alt: "Resort Hotel", yil: "",
      tur: "Hospitality", konum: "Didim", durum: "", etiketler: ["Hotel", "Resort", "Render"],
      galeri: [
        ["img/galeri/didim-hotel/2.webp", "Entrance"],
        ["img/galeri/didim-hotel/3.webp", "Pool"],
        ["img/galeri/didim-hotel/4.webp", "Aerial view"],
        ["img/galeri/didim-hotel/5.webp", "Terrace"],
        ["img/galeri/didim-hotel/6.webp", "Exterior view"],
        ["img/galeri/didim-hotel/7.webp", "Shopping arcade"]
      ],
      aciklama: "A low-rise resort hotel in Didim. The visualisations show the pool terraces, the entrance, the beachfront from the air and the shopping arcade." },
    { id: "kums-mall", kat: "mesleki", baslik: "Kumsmall", alt: "Kayseri International Furniture Centre", yil: "",
      tur: "Commercial / Retail", konum: "Kayseri", durum: "", etiketler: ["Shopping centre", "Render", "Interior"],
      galeri: [
        ["img/galeri/kums-mall/2.webp", "Aerial view"],
        ["img/galeri/kums-mall/3.webp", "Entrance plaza"],
        ["img/galeri/kums-mall/4.webp", "Exterior view"],
        ["img/galeri/kums-mall/5.webp", "Entrance"],
        ["img/galeri/kums-mall/6.webp", "Exterior view"],
        ["img/galeri/kums-mall/7.webp", "Exterior view"],
        ["img/galeri/kums-mall/8.webp", "Interior"],
        ["img/galeri/kums-mall/9.webp", "Interior"],
        ["img/galeri/kums-mall/10.webp", "Interior"]
      ],
      aciklama: "Kayseri International Furniture Centre (Kumsmall), a large retail building. The visualisations show the façades, the entrance plaza and the building from the air, alongside interior views." },
    { id: "qmall-eskisehir", kat: "mesleki", baslik: "QMall", alt: "Shopping Centre", yil: "",
      tur: "Commercial / Retail", konum: "Eskişehir", durum: "", etiketler: ["Shopping centre", "Massing", "Render"],
      galeri: [
        ["img/galeri/qmall-eskisehir/2.webp", "Exterior view"],
        ["img/galeri/qmall-eskisehir/3.webp", "Exterior view"],
        ["img/galeri/qmall-eskisehir/4.webp", "Exterior view"],
        ["img/galeri/qmall-eskisehir/5.webp", "Exterior view"],
        ["img/galeri/qmall-eskisehir/6.webp", "Exterior view"],
        ["img/galeri/qmall-eskisehir/7.webp", "Street view"],
        ["img/galeri/qmall-eskisehir/8.webp", "Massing studies"]
      ],
      aciklama: "A shopping centre in Eskişehir with a glazed market hall and a brick tower. The work includes massing studies and street-level visualisations." },
    { id: "ildem-avm", kat: "mesleki", baslik: "İldem Park", alt: "Shopping Centre", yil: "",
      tur: "Commercial / Retail", konum: "", durum: "", etiketler: ["Shopping centre", "Interior", "Render"],
      galeri: [
        ["img/galeri/ildem-avm/2.webp", "Exterior view"],
        ["img/galeri/ildem-avm/3.webp", "Aerial view"],
        ["img/galeri/ildem-avm/4.webp", "Exterior view"],
        ["img/galeri/ildem-avm/5.webp", "Exterior view"],
        ["img/galeri/ildem-avm/6.webp", "Night view"],
        ["img/galeri/ildem-avm/7.webp", "Food court"],
        ["img/galeri/ildem-avm/8.webp", "Atrium"],
        ["img/galeri/ildem-avm/9.webp", "Atrium"]
      ],
      aciklama: "A shopping centre with a sculptural roof and turquoise façade panels. The visualisations show the building from the street and the air, as well as the interior atrium and food court." },
    { id: "woxx-avm", kat: "mesleki", baslik: "Woxx", alt: "Shopping Centre", yil: "",
      tur: "Commercial / Retail", konum: "", durum: "", etiketler: ["Retail", "Render"],
      galeri: [
        ["img/galeri/woxx-avm/2.webp", "Exterior view"],
        ["img/galeri/woxx-avm/3.webp", "Exterior view"],
        ["img/galeri/woxx-avm/4.webp", "Exterior view"],
        ["img/galeri/woxx-avm/5.webp", "Exterior view"]
      ],
      aciklama: "A two-storey retail building with terraces and a cantilevered roof. Exterior visualisations of the shopfronts and the corner entrance." },
    { id: "sumer-towers", kat: "mesleki", baslik: "Sümer Towers", alt: "Residential Towers", yil: "",
      tur: "Residential / Mixed-use", konum: "", durum: "", etiketler: ["High-rise", "Retail podium", "Render"],
      galeri: [
        ["img/galeri/sumer-towers/2.webp", "Sunset view"],
        ["img/galeri/sumer-towers/3.webp", "Exterior view"],
        ["img/galeri/sumer-towers/4.webp", "Exterior view"],
        ["img/galeri/sumer-towers/5.webp", "Night view"]
      ],
      aciklama: "Two residential towers above a commercial podium. Exterior visualisations at different times of day." },
    { id: "vadi-residence", kat: "mesleki", baslik: "Vadi Residence", alt: "Residential Development", yil: "",
      tur: "Residential", konum: "", durum: "", etiketler: ["Housing", "Landscape", "Render"],
      galeri: [
        ["img/galeri/vadi-residence/2.webp", "Exterior view"],
        ["img/galeri/vadi-residence/3.webp", "Exterior view"],
        ["img/galeri/vadi-residence/4.webp", "Exterior view"],
        ["img/galeri/vadi-residence/5.webp", "Exterior view"],
        ["img/galeri/vadi-residence/6.webp", "Pool"],
        ["img/galeri/vadi-residence/7.webp", "Pool"],
        ["img/galeri/vadi-residence/8.webp", "Exterior view"]
      ],
      aciklama: "A residential development of terraced blocks along a landscaped valley with water features. The visualisations show the blocks, the landscape and the pools." },
    { id: "office-a-plus", kat: "mesleki", baslik: "Office A Plus", alt: "Office Tower", yil: "",
      tur: "Office", konum: "", durum: "", etiketler: ["Office", "High-rise", "Render"],
      galeri: [
        ["img/galeri/office-a-plus/2.webp", "Exterior view"],
        ["img/galeri/office-a-plus/3.webp", "Exterior view"],
        ["img/galeri/office-a-plus/4.webp", "Exterior view"],
        ["img/galeri/office-a-plus/5.webp", "Exterior view"],
        ["img/galeri/office-a-plus/6.webp", "Exterior view"],
        ["img/galeri/office-a-plus/7.webp", "Night view"],
        ["img/galeri/office-a-plus/8.webp", "Entrance"]
      ],
      aciklama: "An office tower with stepped, curved floor plates and terraces. Exterior visualisations from street level and above." },
    { id: "mahmuz-plaza", kat: "mesleki", baslik: "Mahmuz Plaza", alt: "Office Building", yil: "",
      tur: "Office / Commercial", konum: "", durum: "", etiketler: ["Office", "Render"],
      galeri: [
        ["img/galeri/mahmuz-plaza/2.webp", "Exterior view"],
        ["img/galeri/mahmuz-plaza/3.webp", "Exterior view"],
        ["img/galeri/mahmuz-plaza/4.webp", "Exterior view"],
        ["img/galeri/mahmuz-plaza/5.webp", "Aerial view"],
        ["img/galeri/mahmuz-plaza/6.webp", "Aerial view"]
      ],
      aciklama: "A corner office building with a glazed ground floor. Evening and aerial visualisations." },
    { id: "mega-metal", kat: "mesleki", baslik: "Mega Metal", alt: "Office Building", yil: "",
      tur: "Office", konum: "", durum: "", etiketler: ["Office", "Render"],
      galeri: [
        ["img/galeri/mega-metal/2.webp", "Exterior view"],
        ["img/galeri/mega-metal/3.webp", "Exterior view"]
      ],
      aciklama: "An office building with a glazed façade and timber-clad upper floor. Exterior visualisations from the street." },
    { id: "sf-house", kat: "mesleki", baslik: "S&F House", alt: "Residential Building", yil: "",
      tur: "Residential", konum: "", durum: "", etiketler: ["Housing", "Render"],
      galeri: [
        ["img/galeri/sf-house/2.webp", "Exterior view"],
        ["img/galeri/sf-house/3.webp", "Aerial view"]
      ],
      aciklama: "A mid-rise residential building with brick and dark metal façades. Street-level and aerial visualisations." },
    { id: "proje-500", kat: "mesleki", baslik: "Villa", alt: "Private Residence", yil: "",
      tur: "Residential / Villa", konum: "", durum: "", etiketler: ["Villa", "Render"],
      galeri: [
        ["img/galeri/proje-500/2.webp", "Entrance"],
        ["img/galeri/proje-500/3.webp", "Entrance"],
        ["img/galeri/proje-500/4.webp", "Exterior view"],
        ["img/galeri/proje-500/5.webp", "Exterior view"],
        ["img/galeri/proje-500/6.webp", "Aerial view"]
      ],
      aciklama: "A private villa with a curved roof line, terraces and a landscaped garden. Exterior and aerial visualisations." },
    { id: "gumruk", kat: "mesleki", baslik: "Customs Building", alt: "Public Building", yil: "",
      tur: "Public", konum: "", durum: "", etiketler: ["Public", "Render"],
      galeri: [
        
      ],
      aciklama: "An exterior visualisation of a customs building." },
    { id: "nikah-salonu", kat: "ic", baslik: "Melikgazi Wedding Hall", alt: "Interior Design", yil: "",
      tur: "Interior / Public", konum: "Melikgazi, Kayseri", durum: "", etiketler: ["Interior", "Public", "Render"],
      galeri: [
        ["img/galeri/nikah-salonu/2.webp", "Interior"],
        ["img/galeri/nikah-salonu/3.webp", "Interior"],
        ["img/galeri/nikah-salonu/4.webp", "Interior"],
        ["img/galeri/nikah-salonu/5.webp", "Interior"],
        ["img/galeri/nikah-salonu/6.webp", "Interior"],
        ["img/galeri/nikah-salonu/7.webp", "Interior"],
        ["img/galeri/nikah-salonu/8.webp", "Interior"],
        ["img/galeri/nikah-salonu/9.webp", "Corridor"]
      ],
      aciklama: "Interior design for a civil wedding hall in Melikgazi, Kayseri: waiting lounges with timber slats and a backlit ceiling, ceremony areas and circulation." },
    { id: "el-doria", kat: "ic", baslik: "El-Doria Hotel", alt: "Hotel Lobby", yil: "",
      tur: "Interior / Hospitality", konum: "", durum: "", etiketler: ["Interior", "Hotel", "Render"],
      galeri: [
        ["img/galeri/el-doria/2.webp", "Lobby"],
        ["img/galeri/el-doria/3.webp", "Lobby"]
      ],
      aciklama: "Interior visualisations of a hotel lobby with marble floors, timber columns and lounge seating." },
    { id: "imece-ofis", kat: "ic", baslik: "İmece Office", alt: "Office Interior", yil: "",
      tur: "Interior / Office", konum: "", durum: "", etiketler: ["Interior", "Office", "Render"],
      galeri: [
        ["img/galeri/imece-ofis/2.webp", "Reception"],
        ["img/galeri/imece-ofis/3.webp", "Lounge"],
        ["img/galeri/imece-ofis/4.webp", "Meeting area"],
        ["img/galeri/imece-ofis/5.webp", "Reception"]
      ],
      aciklama: "Interior design for an office: reception, waiting lounge and meeting areas." },
    { id: "qatar-hotel", kat: "ic", baslik: "Qatar Hotel", alt: "Bathroom Design", yil: "",
      tur: "Interior / Hospitality", konum: "Qatar", durum: "", etiketler: ["Interior", "Hotel", "Render"],
      galeri: [
        ["img/galeri/qatar-hotel/2.webp", "Bathroom"]
      ],
      aciklama: "Interior visualisations of a hotel bathroom with marble finishes and brass fittings." }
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

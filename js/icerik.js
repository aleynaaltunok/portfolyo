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
      not: "Site, base (massing) and façade modelling, presentations and revisions as part of the project team on residential, education, hospitality, commercial and public projects; ER-TEK Erciyes Technopark, İBB Municipal Service Building, Mat Vita villa complex; corporate design" },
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
    { id: "bitez", kat: "mesleki", baslik: "Bodrum Bitez", alt: "Villa · GAD", yil: "2023",
      tur: "Residential / Villa", konum: "Bitez, Bodrum", durum: "Visualisation", etiketler: ["Plan render", "Villa"],
      galeri: [
        ["img/galeri/bitez/1.webp", "Ground floor plan"],
        ["img/galeri/bitez/2.webp", "Basement floor plan"]
      ],
      aciklama: "For GAD, I produced coloured, furnished plan visualisations of the basement and ground floors of a villa in Bitez, Bodrum, complete with room schedules and area calculations." },
    /* --- 6 Aralık 2026: PROJELER klasöründen eklenenler. "gorev": projedeki görevim (pencerede "My role" olarak görünür) --- */
    { id: "kayseri-station", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Kayseri Station", alt: "Residential Development", yil: "",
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
    { id: "tema", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "TEMA", alt: "Residential Development", yil: "",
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
    { id: "hatay-bitisik", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Hatay Bitişik", alt: "Neighbourhood Renewal", yil: "",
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
    { id: "ahievran", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Ahievran", alt: "Residential and Commercial", yil: "",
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
    { id: "derince", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Derince Barrier-Free Living Centre", alt: "Social Facility", yil: "",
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
    { id: "kecioren-anaokulu", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Keçiören Kindergarten", alt: "Education", yil: "",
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
    { id: "didim-hotel", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Didim Hotel", alt: "Resort Hotel", yil: "",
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
    { id: "woxx-avm", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Woxx", alt: "Shopping Centre", yil: "",
      tur: "Commercial / Retail", konum: "", durum: "", etiketler: ["Retail", "Render"],
      galeri: [
        ["img/galeri/woxx-avm/2.webp", "Exterior view"],
        ["img/galeri/woxx-avm/3.webp", "Exterior view"],
        ["img/galeri/woxx-avm/4.webp", "Exterior view"],
        ["img/galeri/woxx-avm/5.webp", "Exterior view"]
      ],
      aciklama: "A two-storey retail building with terraces and a cantilevered roof. Exterior visualisations of the shopfronts and the corner entrance." },
    { id: "mega-metal", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Mega Metal", alt: "Office Building", yil: "",
      tur: "Office", konum: "", durum: "", etiketler: ["Office", "Render"],
      galeri: [
        ["img/galeri/mega-metal/2.webp", "Exterior view"],
        ["img/galeri/mega-metal/3.webp", "Exterior view"]
      ],
      aciklama: "An office building with a glazed façade and timber-clad upper floor. Exterior visualisations from the street." },
    { id: "sf-house", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "S&F House", alt: "Residential Building", yil: "",
      tur: "Residential", konum: "", durum: "", etiketler: ["Housing", "Render"],
      galeri: [
        ["img/galeri/sf-house/2.webp", "Exterior view"],
        ["img/galeri/sf-house/3.webp", "Aerial view"]
      ],
      aciklama: "A mid-rise residential building with brick and dark metal façades. Street-level and aerial visualisations." },
    { id: "proje-500", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Villa", alt: "Private Residence", yil: "",
      tur: "Residential / Villa", konum: "", durum: "", etiketler: ["Villa", "Render"],
      galeri: [
        ["img/galeri/proje-500/2.webp", "Entrance"],
        ["img/galeri/proje-500/3.webp", "Entrance"],
        ["img/galeri/proje-500/4.webp", "Exterior view"],
        ["img/galeri/proje-500/5.webp", "Exterior view"],
        ["img/galeri/proje-500/6.webp", "Aerial view"]
      ],
      aciklama: "A private villa with a curved roof line, terraces and a landscaped garden. Exterior and aerial visualisations." },
    { id: "imece-ofis", kat: "ic", gorev: "Draft interior model and renders", baslik: "İmece Office", alt: "Office Interior", yil: "",
      tur: "Interior / Office", konum: "", durum: "Realised", etiketler: ["Interior", "Office", "Render"],
      galeri: [
        ["img/galeri/imece-ofis/2.webp", "Reception"],
        ["img/galeri/imece-ofis/3.webp", "Lounge"],
        ["img/galeri/imece-ofis/4.webp", "Meeting area"],
        ["img/galeri/imece-ofis/5.webp", "Reception"]
      ],
      aciklama: "Interior design for an office: reception, waiting lounge and meeting areas. I prepared the draft interior model and the renders, and the office was built one-to-one as visualised." }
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
    meta: { tur: "Type", yil: "Year", konum: "Location", durum: "Status", gorev: "My role" },
    belge_no: "Certificate no", dogrula: "Verify certificate ↗",
    iletisim: { eposta: "Email", telefon: "Phone", linkedin: "LinkedIn", konum: "Location", kopyala: "Copy", kopyalandi: "Copied" }
  }
};

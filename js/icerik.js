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
      ["English", "PTE Academic 53 · IELTS 5.5"]
    ]
  },

  hakkimda: [
    "I graduated from the Department of Architecture at Sivas Cumhuriyet University in 2023. For my graduation project, Urbaniva, I designed a cultural centre on the banks of the Kızılırmak river as a new meeting point for the city.",
    "I completed my internships at İkon Proje in Kayseri and at GAD in Istanbul. Since March 2023 I have been working as an architect at İkon Proje, on technopark, urban transformation, municipal service building and villa projects. I also designed the office's corporate materials, including calendars, catalogues and ID cards.",
    "I completed METU's 60-hour Building Information Modelling (BIM) Specialist programme."
  ],

  diller: ["Turkish · Native", "English · B2"],

  deneyim: [
    { tarih: "Mar 2023 – Present", guncel: true, rol: "Architect", yer: "İkon Proje · Kayseri",
      not: "Site, base (massing) and façade modelling, presentations and revisions as part of the project team on residential, education, hospitality, commercial and public projects; İBB Municipal Service Building, Mat Vita villa complex, Hatay earthquake housing; corporate design, social media, website, office portfolio and exhibition stand design" },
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
    { id: "degerlitas", kat: "akademik", varsayilan_grup: "konsept", kapak_grup: "analiz", baslik: "Precious Stone", alt: "The City's Water Memory: Mills", yil: "Project 4001",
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
    { id: "bim-metu", kat: "akademik", baslik: "BIM-Based Project Delivery", alt: "METU BIM Specialist Certificate Programme", yil: "2023–2024",
      tur: "BIM coordination", konum: "METU Continuing Education Centre", durum: "Certified",
      gorev: "Individual certification project: modelling, model federation, clash detection, quantity take-off and 4D simulation",
      etiketler: ["Revit", "Navisworks", "Clash detection", "4D", "Quantity take-off"],
      galeri: [
        ["img/galeri/bim-metu/2.webp", "Clash located in Revit via Navisworks SwitchBack"],
        ["img/galeri/bim-metu/3.webp", "Clash resolved in the Revit model"],
        ["img/galeri/bim-metu/4.webp", "Delivery list"],
        ["img/galeri/bim-metu/5.webp", "METU BIM Specialist certificate"]
      ],
      aciklama: "The final project of METU's BIM Specialist certificate programme. Architectural, structural, HVAC and plumbing models were built from scratch in Revit, each linked to the architectural model, with disconnect issues resolved in the HVAC and plumbing systems. The models were federated in Navisworks (Revit models as NWC, the structural model as IFC) and clashes between structure and HVAC were detected; a selected clash was located in Revit through Navisworks SwitchBack and resolved. A quantity take-off with calculated cost parameters was prepared for the Level 1 beams (concrete in m³, plaster in m²) using 2023 unit prices, and a 4D construction simulation of the structural model was produced with TimeLiner." },
    { id: "ibb", kat: "mesleki", baslik: "Municipal Service Building", alt: "İBB · İkon Proje", yil: "2023",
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
    { id: "ikon", kat: "grafik", baslik: "İkon Proje Corporate", alt: "Corporate Design & Communication · İkon Proje", yil: "2024",
      tur: "Corporate design", konum: "İkon Proje", durum: "Realised", gorev: "Corporate design, social media, website design and editing, office portfolio preparation and printing, exhibition stand design", etiketler: ["Catalogues", "Social media", "Website", "Exhibition stands", "Print"],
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
        ["img/galeri/ikon/13.webp", "Daily planner"],
        ["img/galeri/ikon/14.webp", "Printed project portfolios"],
        ["img/galeri/ikon/15.webp", "Exhibition stand design"]
      ],
      aciklama: "Alongside architectural work, I handle İkon Proje's corporate design and communication: the 2024 desk calendar, catalogues presenting the office's projects (İYTE B2 R&D Centre, Bornova Teachers' House, Develi Urban Transformation and others), the staff ID card and daily planner, social media designs, building and editing the office website, preparing and printing the office portfolio, and exhibition stand designs." },
    { id: "bitez", kat: "mesleki", baslik: "Bodrum Bitez", alt: "Villa · GAD", yil: "2023",
      tur: "Residential / Villa", konum: "Bitez, Bodrum", durum: "Visualisation", etiketler: ["Plan render", "Villa"],
      galeri: [
        ["img/galeri/bitez/1.webp", "Ground floor plan"],
        ["img/galeri/bitez/2.webp", "Basement floor plan"]
      ],
      aciklama: "For GAD, I produced coloured, furnished plan visualisations of the basement and ground floors of a villa in Bitez, Bodrum, complete with room schedules and area calculations." },
    /* --- 6 Aralık 2026: PROJELER klasöründen eklenenler. "gorev": projedeki görevim (pencerede "My role" olarak görünür) --- */
    { id: "gulvadi", kat: "mesleki", ek_kat: ["ic"], gorev: "Interior design, modelling, renders and presentation of the shopping mall interior", baslik: "Gülvadi Isparta", alt: "Shopping Mall at the Isparta Terminal · İkon Proje", yil: "2026",
      tur: "Commercial / Shopping mall", konum: "Isparta", durum: "", etiketler: ["Shopping mall", "Interior design", "Render"],
      galeri: [
        ["img/galeri/gulvadi/1.webp", "Tower and terminal"],
        ["img/galeri/gulvadi/2.webp", "Central dome atrium"],
        ["img/galeri/gulvadi/3.webp", "Central dome atrium"],
        ["img/galeri/gulvadi/4.webp", "Entrance and reception"],
        ["img/galeri/gulvadi/5.webp", "Shopping arcade"],
        ["img/galeri/gulvadi/6.webp", "Shopping arcade"],
        ["img/galeri/gulvadi/7.webp", "Shopping arcade"],
        ["img/galeri/gulvadi/8.webp", "Shopping arcade"],
        ["img/galeri/gulvadi/9.webp", "Shopping arcade"],
        ["img/galeri/gulvadi/10.webp", "Market hall under the dome"],
        ["img/galeri/gulvadi/11.webp", "Market hall"],
        ["img/galeri/gulvadi/12.webp", "Market hall seating"],
        ["img/galeri/gulvadi/13.webp", "Food court galleries"],
        ["img/galeri/gulvadi/14.webp", "Food court galleries"],
        ["img/galeri/gulvadi/15.webp", "Market hall and arcade"],
        ["img/galeri/gulvadi/16.webp", "General ground floor plan"],
        ["img/galeri/gulvadi/17.webp", "Tower — ground floor plan"],
        ["img/galeri/gulvadi/18.webp", "Tower — 1st floor plan"],
        ["img/galeri/gulvadi/19.webp", "Tower — 2nd floor plan"],
        ["img/galeri/gulvadi/20.webp", "Tower — 9th floor plan"],
        ["img/galeri/gulvadi/21.webp", "Tower — 12th floor plan"],
        ["img/galeri/gulvadi/22.webp", "Tower — 15th floor plan"],
        ["img/galeri/gulvadi/23.webp", "Tower — 17th floor plan"],
        ["img/galeri/gulvadi/24.webp", "Tower — 19th floor plan"]
      ],
      aciklama: "A shopping mall built alongside the Isparta bus terminal, with domed halls and an observation tower. I designed the mall interior and produced its model, renders and presentation: a skylit shopping arcade with arched shopfronts and landscaped seating islands, a central dome atrium for events and displays, an entrance hall with reception, and a market hall with bakery counters and two-storey food court galleries. The floor plans of the mall and the tower are also included." },
    { id: "akyuzler", kat: "mesleki", gorev: "Draft plan development, modelling and renders", baslik: "Akyüzler Mixed-Use", alt: "Mixed-Use Development · İkon Proje", yil: "2026",
      tur: "Mixed-use / Residential and retail", konum: "Yozgat", durum: "", etiketler: ["Mixed-use", "Retail podium", "Render"],
      galeri: [
        ["img/galeri/akyuzler/1.webp", "Retail frontage"],
        ["img/galeri/akyuzler/2.webp", "Aerial view"],
        ["img/galeri/akyuzler/3.webp", "Aerial view"],
        ["img/galeri/akyuzler/4.webp", "Exterior view"],
        ["img/galeri/akyuzler/5.webp", "Aerial view"],
        ["img/galeri/akyuzler/6.webp", "Retail street"],
        ["img/galeri/akyuzler/7.webp", "Podium terrace"],
        ["img/galeri/akyuzler/8.webp", "Courtyard and parking"],
        ["img/galeri/akyuzler/9.webp", "Plaza"],
        ["img/galeri/akyuzler/10.webp", "Covered entrance"],
        ["img/galeri/akyuzler/11.webp", "Covered entrance"],
        ["img/galeri/akyuzler/12.webp", "Retail frontage"],
        ["img/galeri/akyuzler/13.webp", "Courtyard"],
        ["img/galeri/akyuzler/14.webp", "Aerial view"],
        ["img/galeri/akyuzler/15.webp", "Aerial view"],
        ["img/galeri/akyuzler/16.webp", "Exterior view"],
        ["img/galeri/akyuzler/17.webp", "Aerial view"],
        ["img/galeri/akyuzler/18.webp", "Podium garden"],
        ["img/galeri/akyuzler/19.webp", "Playground"],
        ["img/galeri/akyuzler/20.webp", "Exterior view"],
        ["img/galeri/akyuzler/21.webp", "Exterior view"],
        ["img/galeri/akyuzler/22.webp", "Exterior view"],
        ["img/galeri/akyuzler/23.webp", "Exterior view"],
        ["img/galeri/akyuzler/24.webp", "Basement floor plan (draft)"],
        ["img/galeri/akyuzler/25.webp", "Ground floor plan (draft)"],
        ["img/galeri/akyuzler/26.webp", "First floor plan (draft)"],
        ["img/galeri/akyuzler/27.webp", "Roof plan (draft)"],
        ["img/galeri/akyuzler/28.webp", "Concept sketch"]
      ],
      aciklama: "A mixed-use development in Yozgat with residential towers above a two-storey retail podium of shops and cafés, landscaped podium terraces, courtyards and a playground. I developed the draft floor plans (basement, ground, first floor and roof) and produced the model and renders, from street-level and aerial views to the plaza, the covered entrances and the podium gardens." },
    { id: "kusadasi", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Kuşadası Hotel", alt: "Hotel with Sea View · İkon Proje", yil: "2026",
      tur: "Hospitality / Hotel", konum: "Kuşadası, Aydın", durum: "", etiketler: ["Hotel", "Sea view", "Render"],
      galeri: [
        ["img/galeri/kusadasi/1.webp", "Aerial view"],
        ["img/galeri/kusadasi/2.webp", "Aerial view"],
        ["img/galeri/kusadasi/3.webp", "Street view"],
        ["img/galeri/kusadasi/4.webp", "Street view"],
        ["img/galeri/kusadasi/5.webp", "Pool terrace"],
        ["img/galeri/kusadasi/6.webp", "Sea-view terrace"],
        ["img/galeri/kusadasi/7.webp", "Exterior view"],
        ["img/galeri/kusadasi/8.webp", "Basement -2 floor plan"],
        ["img/galeri/kusadasi/9.webp", "Basement -1 floor plan"],
        ["img/galeri/kusadasi/10.webp", "Ground floor plan"],
        ["img/galeri/kusadasi/11.webp", "First floor plan"],
        ["img/galeri/kusadasi/12.webp", "Second floor plan"],
        ["img/galeri/kusadasi/13.webp", "Third floor plan"],
        ["img/galeri/kusadasi/14.webp", "Fourth floor plan"],
        ["img/galeri/kusadasi/15.webp", "Fifth floor plan"],
        ["img/galeri/kusadasi/16.webp", "Concept sketch"]
      ],
      aciklama: "A terraced hotel stepping down a sloping site in Kuşadası, with curved white balcony bands, a courtyard pool and sea-view terraces. The presentation includes aerial and street-level renders and floor plans from the two basement levels up to the fifth floor." },
    { id: "buyukkilic", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Büyükkılıç Primary School Conference Hall", alt: "Conference Hall · İkon Proje", yil: "2026",
      tur: "Educational / Conference hall", konum: "Kayseri", durum: "", etiketler: ["Education", "Conference hall", "Render"],
      galeri: [
        ["img/galeri/buyukkilic/1.webp", "Aerial view"],
        ["img/galeri/buyukkilic/2.webp", "Aerial view"],
        ["img/galeri/buyukkilic/3.webp", "Aerial view"],
        ["img/galeri/buyukkilic/4.webp", "Conference hall exterior"],
        ["img/galeri/buyukkilic/5.webp", "Conference hall entrance"],
        ["img/galeri/buyukkilic/6.webp", "Rooftop playground"],
        ["img/galeri/buyukkilic/7.webp", "Site plan, ground level"],
        ["img/galeri/buyukkilic/8.webp", "Site plan, roof level"],
        ["img/galeri/buyukkilic/9.webp", "Concept sketch"]
      ],
      aciklama: "A conference hall added to Büyükkılıç Primary School in Kayseri, with a raked auditorium and stage, a foyer, and a rooftop playground above the new wing. The presentation includes aerial and eye-level renders and site plans at ground and roof level." },
    { id: "sorgun", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Tuncmall Sorgun", alt: "Shopping Mall · İkon Proje", yil: "2026",
      tur: "Commercial / Shopping mall", konum: "Sorgun, Yozgat", durum: "", etiketler: ["Shopping mall", "Façade", "Render"],
      galeri: [
        ["img/galeri/sorgun/1.webp", "Street view"],
        ["img/galeri/sorgun/2.webp", "Street view"],
        ["img/galeri/sorgun/3.webp", "Main entrance"],
        ["img/galeri/sorgun/4.webp", "Street view"],
        ["img/galeri/sorgun/5.webp", "Side entrance"],
        ["img/galeri/sorgun/6.webp", "Aerial view"],
        ["img/galeri/sorgun/7.webp", "Aerial view"],
        ["img/galeri/sorgun/8.webp", "Aerial view"],
        ["img/galeri/sorgun/9.webp", "Main entrance plaza"],
        ["img/galeri/sorgun/10.webp", "Dusk view"],
        ["img/galeri/sorgun/11.webp", "Dusk view"],
        ["img/galeri/sorgun/12.webp", "Main entrance at dusk"],
        ["img/galeri/sorgun/13.webp", "Dusk view"],
        ["img/galeri/sorgun/14.webp", "Dusk view"],
        ["img/galeri/sorgun/15.webp", "Aerial view at dusk"],
        ["img/galeri/sorgun/16.webp", "Aerial view at night"],
        ["img/galeri/sorgun/17.webp", "Entrance plaza at dusk"],
        ["img/galeri/sorgun/18.webp", "Basement floor plan"],
        ["img/galeri/sorgun/19.webp", "Ground floor plan"],
        ["img/galeri/sorgun/20.webp", "First floor plan"],
        ["img/galeri/sorgun/21.webp", "Roof plan"],
        ["img/galeri/sorgun/22.webp", "Parcel information"],
        ["img/galeri/sorgun/23.webp", "Context analysis"],
        ["img/galeri/sorgun/24.webp", "Context analysis, wind"],
        ["img/galeri/sorgun/25.webp", "Location and transport analysis"],
        ["img/galeri/sorgun/26.webp", "Concept sketch"]
      ],
      aciklama: "A shopping mall on a 13,900 m² parcel beside the Yozgat–Sorgun road, with two retail levels, a basement car park and a rooftop terrace. Timber-toned louvres wrap the façade and a tall glazed entrance plaza marks the main approach. The presentation includes context and parcel analyses, floor plans from the basement to the roof, and day, dusk and aerial renders." },
    { id: "hom38", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "HOM38", alt: "Commercial Centre · İkon Proje", yil: "2026",
      tur: "Commercial / Mixed-use", konum: "", durum: "", etiketler: ["Commercial", "Night views", "Render"],
      galeri: [
        ["img/galeri/hom38/1.webp", "Exterior view"],
        ["img/galeri/hom38/2.webp", "Street view at night"],
        ["img/galeri/hom38/3.webp", "Street view at night"],
        ["img/galeri/hom38/4.webp", "Main entrance"],
        ["img/galeri/hom38/5.webp", "Aerial view"],
        ["img/galeri/hom38/6.webp", "Canopy and plaza"],
        ["img/galeri/hom38/7.webp", "Terraces"],
        ["img/galeri/hom38/8.webp", "Exterior view"],
        ["img/galeri/hom38/9.webp", "Main entrance"],
        ["img/galeri/hom38/10.webp", "Canopy and plaza"],
        ["img/galeri/hom38/11.webp", "Canopy detail"],
        ["img/galeri/hom38/12.webp", "Arcade"],
        ["img/galeri/hom38/13.webp", "Aerial view"]
      ],
      aciklama: "A commercial centre organised around a plaza beneath a tree-like lattice canopy, with terraced restaurants and shops on several levels. The presentation includes street-level and aerial night views and close-ups of the canopy and arcades." },
    { id: "guzelbahce", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Güzelbahçe Villas", alt: "Villa Development · İkon Proje", yil: "2026",
      tur: "Residential / Villa", konum: "Güzelbahçe, İzmir", durum: "", etiketler: ["Villa", "Site plan", "Floor plans"],
      galeri: [
        ["img/galeri/guzelbahce/1.webp", "Garden view"],
        ["img/galeri/guzelbahce/2.webp", "Pool terrace"],
        ["img/galeri/guzelbahce/3.webp", "Street view"],
        ["img/galeri/guzelbahce/4.webp", "Street view"],
        ["img/galeri/guzelbahce/5.webp", "Street view"],
        ["img/galeri/guzelbahce/6.webp", "Aerial view"],
        ["img/galeri/guzelbahce/7.webp", "Aerial view"],
        ["img/galeri/guzelbahce/8.webp", "Aerial view"],
        ["img/galeri/guzelbahce/9.webp", "Wider context analysis"],
        ["img/galeri/guzelbahce/10.webp", "Site plan"],
        ["img/galeri/guzelbahce/11.webp", "4.5+1 Type 1 — ground floor plan"],
        ["img/galeri/guzelbahce/12.webp", "4.5+1 Type 1 — first floor plan"],
        ["img/galeri/guzelbahce/13.webp", "4+1 Type 1 — ground floor plan"],
        ["img/galeri/guzelbahce/14.webp", "4+1 Type 1 — first floor plan"]
      ],
      aciklama: "A development of two-storey villas with private pools in Güzelbahçe, İzmir. The presentation covers the wider context analysis, the site plan, ground and first floor plans of the 4.5+1 and 4+1 villa types, and garden, street and aerial visualisations." },
    { id: "ovacik", kat: "mesleki", kapak_grup: "konsept", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Ovacık Housing", alt: "Residential Tower · İkon Proje", yil: "2026",
      tur: "Residential / High-rise", konum: "Ovacık, Keçiören, Ankara", durum: "", etiketler: ["Housing", "High-rise", "Apartment plans"],
      galeri: [
        ["img/galeri/ovacik/1.webp", "Concept sketch"],
        ["img/galeri/ovacik/2.webp", "Parcel and site photos"],
        ["img/galeri/ovacik/3.webp", "Close context analysis"],
        ["img/galeri/ovacik/4.webp", "Typical floor plan"],
        ["img/galeri/ovacik/5.webp", "4+1 Type 1 apartment plan"],
        ["img/galeri/ovacik/6.webp", "4+1 Type 2 apartment plan"],
        ["img/galeri/ovacik/7.webp", "4+1 Type 2 apartment plan (alternative balcony)"]
      ],
      aciklama: "A residential tower (ground floor + 14 storeys) on a 4,154 m² parcel in Ovacık, Keçiören, Ankara. The presentation covers the parcel information and site photos, the close context analysis, the massing study, the typical floor plan and furnished 4+1 apartment types." },
    { id: "kumslife", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Kumslife", alt: "Mass Housing Project · İkon Proje", yil: "",
      tur: "Residential / Mass housing", konum: "", durum: "", etiketler: ["Housing", "Landscape", "Render"],
      galeri: [
        ["img/galeri/kumslife/1.webp", "Central garden and social facility"],
        ["img/galeri/kumslife/2.webp", "Sports courts and blocks"]
      ],
      aciklama: "A mass housing project of mid- and high-rise residential blocks with a retail frontage, arranged around a landscaped central garden with a social facility, pools, playgrounds and sports courts." },
    { id: "syria-masterplan", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Syria Masterplan", alt: "Masterplan · İkon Proje", yil: "",
      tur: "Urban design / Masterplan", konum: "Syria", durum: "", etiketler: ["Masterplan", "Housing", "Urban design"],
      galeri: [
        ["img/galeri/syria-masterplan/1.webp", "Alternative 2"]
      ],
      aciklama: "A residential masterplan for Syria developed in two alternatives (the first shown as a night view): a grid of perimeter blocks around courtyards with a central mosque and boulevards, and a layout of residential towers and mid-rise blocks around public facilities." },
    { id: "kayseri-station", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Kayseri Station", alt: "Residential Development · İkon Proje", yil: "",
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
    { id: "tema", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "TEMA", alt: "Residential Development · İkon Proje", yil: "",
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
    { id: "hatay-bitisik", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Hatay Earthquake Housing", alt: "Bitişik Neighbourhood · Post-earthquake Housing · İkon Proje", yil: "",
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
      aciklama: "A post-earthquake housing project for the Bitişik neighbourhood in Hatay. The work includes location, land-use, topography and sun-and-wind analyses, typical floor plans for blocks A to E, and aerial and street-level visualisations." },
    { id: "ahievran", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Ahievran Kaytown", alt: "Residential and Commercial · İkon Proje", yil: "",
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
    { id: "derince", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Derince Barrier-Free Living Centre", alt: "Social Facility · İkon Proje", yil: "",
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
    { id: "kecioren-anaokulu", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Keçiören Kindergarten", alt: "Education · İkon Proje", yil: "",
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
    { id: "didim-hotel", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Didim Hotel", alt: "Resort Hotel · İkon Proje", yil: "",
      tur: "Hospitality", konum: "Didim", durum: "", etiketler: ["Hotel", "Resort", "Render"],
      galeri: [
        ["img/galeri/didim-hotel/1.webp", "Aerial view"],
        ["img/galeri/didim-hotel/2.webp", "Aerial view"],
        ["img/galeri/didim-hotel/3.webp", "Aerial view"],
        ["img/galeri/didim-hotel/4.webp", "Aerial view"],
        ["img/galeri/didim-hotel/5.webp", "Pool terrace"],
        ["img/galeri/didim-hotel/6.webp", "Entrance"],
        ["img/galeri/didim-hotel/7.webp", "Lounge terrace"],
        ["img/galeri/didim-hotel/8.webp", "Shops and parking"],
        ["img/galeri/didim-hotel/9.webp", "Street view"],
        ["img/galeri/didim-hotel/10.webp", "Pool and sea view"],
        ["img/galeri/didim-hotel/11.webp", "Shopping arcade"],
        ["img/galeri/didim-hotel/12.webp", "Location and transport analysis"],
        ["img/galeri/didim-hotel/13.webp", "Site analysis"],
        ["img/galeri/didim-hotel/14.webp", "Massing analysis"],
        ["img/galeri/didim-hotel/15.webp", "Function diagram"],
        ["img/galeri/didim-hotel/16.webp", "Basement floor plan"],
        ["img/galeri/didim-hotel/17.webp", "Ground floor plan"],
        ["img/galeri/didim-hotel/18.webp", "First floor plan"]
      ],
      aciklama: "A resort hotel and social facility in Didim with a shopping arcade along the street. The presentation covers location, site and massing analyses, function diagrams, basement, ground and first floor plans, and visualisations of the pool terraces, the beachfront from the air and the shopping arcade." },
    { id: "woxx-avm", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Woxx AVM", alt: "Shopping Centre · İkon Proje", yil: "",
      tur: "Commercial / Retail", konum: "", durum: "", etiketler: ["Retail", "Render"],
      galeri: [
        ["img/galeri/woxx-avm/2.webp", "Exterior view"],
        ["img/galeri/woxx-avm/3.webp", "Exterior view"],
        ["img/galeri/woxx-avm/4.webp", "Exterior view"],
        ["img/galeri/woxx-avm/5.webp", "Exterior view"]
      ],
      aciklama: "A two-storey retail building with terraces and a cantilevered roof. Exterior visualisations of the shopfronts and the corner entrance." },
    { id: "mega-metal", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "Mega Metal", alt: "Office Building · İkon Proje", yil: "",
      tur: "Office", konum: "", durum: "", etiketler: ["Office", "Render"],
      galeri: [
        ["img/galeri/mega-metal/2.webp", "Exterior view"],
        ["img/galeri/mega-metal/3.webp", "Exterior view"]
      ],
      aciklama: "An office building with a glazed façade and timber-clad upper floor. Exterior visualisations from the street." },
    { id: "sf-house", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "S&F House", alt: "Residential Building · İkon Proje", yil: "",
      tur: "Residential", konum: "", durum: "", etiketler: ["Housing", "Render"],
      galeri: [
        ["img/galeri/sf-house/2.webp", "Exterior view"],
        ["img/galeri/sf-house/3.webp", "Aerial view"]
      ],
      aciklama: "A mid-rise residential building with brick and dark metal façades. Street-level and aerial visualisations." },
    { id: "proje-500", kat: "mesleki", gorev: "Site model, base (massing) and façade modelling, and the presentation and revision process, as part of the project team", baslik: "M.S Villa", alt: "Private Residence · İkon Proje", yil: "",
      tur: "Residential / Villa", konum: "", durum: "", etiketler: ["Villa", "Render"],
      galeri: [
        ["img/galeri/proje-500/2.webp", "Entrance"],
        ["img/galeri/proje-500/3.webp", "Entrance"],
        ["img/galeri/proje-500/4.webp", "Exterior view"],
        ["img/galeri/proje-500/5.webp", "Exterior view"],
        ["img/galeri/proje-500/6.webp", "Aerial view"]
      ],
      aciklama: "A private villa with a curved roof line, terraces and a landscaped garden. Exterior and aerial visualisations." },
    { id: "imece-ofis", kat: "ic", gorev: "Draft interior model and renders", baslik: "İmece Office", alt: "Office Interior · İkon Proje", yil: "",
      tur: "Interior / Office", konum: "", durum: "Realised", etiketler: ["Interior", "Office", "Render"],
      galeri: [
        ["img/galeri/imece-ofis/1.webp", "Floor plan"],
        ["img/galeri/imece-ofis/2.webp", "Reception"],
        ["img/galeri/imece-ofis/3.webp", "Reception"],
        ["img/galeri/imece-ofis/4.webp", "Waiting lounge"],
        ["img/galeri/imece-ofis/5.webp", "Lounge"],
        ["img/galeri/imece-ofis/6.webp", "Meeting rooms"],
        ["img/galeri/imece-ofis/7.webp", "Entrance"]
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
    dil: [{
      veren: "Pearson", baslik: "PTE Academic", genel: 53,
      not: "Overall score · Test date: 6 July 2025 · Valid until: 6 July 2027",
      puanlar: [["Listening", 50], ["Reading", 56], ["Speaking", 71], ["Writing", 45]]
    }, {
      veren: "IELTS", baslik: "IELTS", genel: "5.5",
      not: "Overall band score",
      puanlar: [["Listening", "5"], ["Reading", "5.5"], ["Speaking", "5.5"], ["Writing", "6"]]
    }],
    diger: [
      { veren: "Autodesk Authorized Training Center · METU MATPUM", baslik: "Building Information Modelling — Navisworks Manage 2024",
        not: "Certificate of completion · 24 January 2024 · 17–24 hours", gorsel: "img/autodesk-navisworks.webp",
        belge_no: "EM304283097741725377063" },
      { veren: "Training", baslik: "Design Thinking", not: "Design thinking training" }
    ]
  },

  /* Yazılımlar: gruplar halinde, seviye yazılmaz. ikon: bim | model | render | grafik */
  yazilimlar: [
    { grup: "BIM & Coordination", ikon: "bim", liste: ["Revit", "Navisworks"] },
    { grup: "CAD & 3D Modelling", ikon: "model", liste: ["AutoCAD", "SketchUp", "Rhino"] },
    { grup: "Visualisation", ikon: "render", liste: ["D5", "Lumion", "V-Ray"] },
    { grup: "Graphic & Office", ikon: "grafik", liste: ["Adobe (Ps, Ai, Id)", "Affinity", "Word"] }
  ],

  iletisim: {
    baslik: "", /* boş bırakılırsa başlık görünmez */
    eposta: "arch.aleynaaltunok@gmail.com",
    telefon: "+90 505 125 34 34",
    linkedin: { adres: "https://www.linkedin.com/in/aleynaaltunok-bb0908249/", yazi: "linkedin.com/in/aleynaaltunok" },
    site: { adres: "https://aleynaaltunok.github.io/portfolyo/", yazi: "aleynaaltunok.github.io/portfolyo" },
    konum: "Istanbul · Kayseri, Türkiye"
  },

  /* Arayüz yazıları (menü, başlıklar, düğmeler) */
  arayuz: {
    dil: "en",
    menu: { hakkimda: "About", sertifikalar: "Certificates", projeler: "Projects", iletisim: "Contact", tema: "Theme" },
    online_portfolyo: "Online portfolio — scan or click to view every project and image",
    projeleri_gor: "View projects", iletisime_gec: "Get in touch",
    bolum: { hakkimda: "About", sertifikalar: "Certificates", yazilimlar: "Software", projeler: "Selected works" },
    yazilim_not: "",
    etiket: { dil: "Languages", deneyim: "Experience", egitim: "Education" },
    hepsi: "All", filtre: "Filter projects", proje: "projects", tek_proje: "project", belge: "certificates",
    detay: "View details", kapat: "Close ✕", onceki_proje: "← Previous project", sonraki_proje: "Next project →",
    buyut: "Enlarge ↗", gorsel: "image", onceki_gorsel: "Previous image", sonraki_gorsel: "Next image",
    gruplar: { render: "Renders", gorsel: "Visuals", vaziyet: "Site plan", plan: "Plans", analiz: "Analysis", konsept: "Concept graphics" },
    meta: { tur: "Type", yil: "Year", konum: "Location", durum: "Status", gorev: "My role" },
    belge_no: "Certificate no", dogrula: "Verify certificate ↗",
    iletisim: { eposta: "Email", telefon: "Phone", linkedin: "LinkedIn", site: "Website", konum: "Location", kopyala: "Copy", kopyalandi: "Copied" }
  }
};

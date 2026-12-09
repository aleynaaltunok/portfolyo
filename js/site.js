/* Sayfayı js/icerik.js içindeki window.PORTFOLYO verisinden kurar. İçerik değişikliği için bu dosyaya dokunma. */
(function () {
  var D = window.PORTFOLYO;
  var T = D.arayuz || {};
  /* Arayüz yazısı: t("meta.tur") → T.meta.tur */
  function t(k, yedek) { var v = k.split(".").reduce(function (o, x) { return o && o[x]; }, T); return v == null ? yedek : v; }
  if (T.dil) document.documentElement.lang = T.dil;
  document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.dataset.t, el.textContent); });
  document.querySelectorAll("[data-t-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.tAria, el.getAttribute("aria-label"))); });
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* Görsel yoksa (henüz img/ klasörüne konmadıysa) pafta ızgaralı yer tutucu göster */
  function gorsel(src, alt, eager) {
    return '<img data-ph src="' + esc(src) + '" alt="' + esc(alt) + '"' + (eager ? "" : ' loading="lazy"') + ">";
  }
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "IMG" || !t.hasAttribute("data-ph")) return;
    var d = document.createElement("div"); d.className = "ph"; d.textContent = t.alt;
    var s = document.createElement("small"); s.textContent = t.getAttribute("src"); d.appendChild(s);
    t.replaceWith(d);
  }, true);

  /* --- Giriş --- */
  var K = D.kisi;
  document.title = K.ad + " · " + K.unvan;
  $("logo").insertBefore(document.createTextNode(K.ad), $("logo").firstChild);
  document.querySelectorAll("[data-ad]").forEach(function (el) { el.textContent = K.ad; });
  $("h-durum").textContent = K.durum;
  $("h-unvan").textContent = K.unvan;
  $("h-giris").textContent = K.giris;
  var foto = $("h-foto");
  foto.alt = K.ad; foto.src = K.foto;
  foto.onerror = function () { foto.remove(); };
  /* Yaş: doğum tarihinden bugüne göre hesaplanır, her yıl kendiliğinden artar */
  function yas(t) {
    var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(t || ""); if (!m) return "";
    var d = +m[1], a = +m[2], y = +m[3], n = new Date();
    var r = n.getFullYear() - y;
    if (n.getMonth() + 1 < a || (n.getMonth() + 1 === a && n.getDate() < d)) r--;
    return String(r);
  }
  var kunye = K.kunye.map(function (r) { return [r[0], String(r[1]).replace("{yas}", yas(K.dogum_tarihi)).replace("{proje}", D.projeler.length)]; });
  $("h-kunye").style.setProperty("--n", kunye.length);
  $("h-kunye").innerHTML = kunye.map(function (r) {
    return '<li><span class="k">' + esc(r[0]) + '</span><span class="v">' + esc(r[1]) + "</span></li>";
  }).join("");

  /* --- Projeler --- */
  var P = D.projeler, shown = P.slice(), aktif = "hepsi";
  var filters = $("filters");
  filters.innerHTML = '<button type="button" data-f="hepsi" aria-pressed="true">' + esc(t("hepsi", "All")) + '</button>' +
    Object.keys(D.kategoriler).map(function (k) {
      return '<button type="button" data-f="' + esc(k) + '" aria-pressed="false">' + esc(D.kategoriler[k]) + "</button>";
    }).join("");

  /* PDF için: projenin galeri görselleri, künyenin altında ızgara halinde (ekranda gizli) */
  /* Görsel grupları: Renders, Site plan, Plans, Analysis, Concept graphics (ve kurumsal işler için Visuals).
     Grup, görsel adından anlaşılır; istenirse galeri öğesine 3. eleman olarak yazılabilir: ["yol", "Ad", "plan"] */
  var GRUP_SIRA = ["render", "gorsel", "vaziyet", "plan", "analiz", "konsept"];
  function grupBul(p, ad, acik) {
    if (acik) return acik;
    var c = (ad || "").toLowerCase();
    if (/site plan|site key plan|block layout|site axonometric/.test(c)) return "vaziyet";
    if (/analys|context|map\b|landmark|transport|topograph|location|approach|sun and wind|land use|overview|parcel/.test(c)) return "analiz";
    if (/diagram|massing|concept|sketch|function|axonometric|studies|users and|relationship/.test(c)) return "konsept";
    if (/plan\b/.test(c)) return "plan";
    return p.varsayilan_grup || (p.kat === "grafik" || p.id === "bim-metu" ? "gorsel" : "render");
  }
  function grupAdi(g) { return t("gruplar." + g, g); }
  function ogeler(p) {
    return (p.galeri || []).map(function (x, i) {
      var o = Array.isArray(x) ? { src: x[0], ad: x[1] || "", g: x[2] } : { src: x, ad: "" };
      o.g = grupBul(p, o.ad, o.g); o.i = i; return o;
    });
  }
  function sirala(list) {
    return list.slice().sort(function (a, b) { return (GRUP_SIRA.indexOf(a.g) - GRUP_SIRA.indexOf(b.g)) || (a.i - b.i); });
  }
  /* PDF için: projenin galeri görselleri, künyenin altında gruplar halinde (her grup yeni satırdan, ilk görselde grup etiketi) */
  function printGal(p) {
    var list = sirala(ogeler(p));
    if (!list.length) return "";
    var n = list.length, c = n <= 2 ? n : n <= 6 ? 3 : n <= 12 ? 4 : 5;
    var cokGrup = list.some(function (o) { return o.g !== list[0].g; });
    var html = "", col = 0, cells = 0;
    list.forEach(function (o, k) {
      var yeni = k === 0 || o.g !== list[k - 1].g;
      if (yeni && cokGrup && col) { while (col < c) { html += '<i class="pg-fill"></i>'; col++; cells++; } col = 0; }
      html += '<figure class="pg"><img src="' + esc(kucuk(o.src)) + '" data-full="' + esc(o.src) + '" alt="" loading="lazy">' +
        (yeni && cokGrup ? "<figcaption>" + esc(grupAdi(o.g)) + "</figcaption>" : "") + "</figure>";
      col = (col + 1) % c; cells++;
    });
    var r = Math.ceil(cells / c);
    return '<div class="print-gal" style="--c:' + c + ";--r:" + r + '">' + html + "</div>";
  }
  /* Küçük önizleme (-k) yoksa büyük görsele dön */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.dataset.full && t.getAttribute("src") !== t.dataset.full) t.src = t.dataset.full;
  }, true);
  function render(f) {
    aktif = f;
    shown = P.filter(function (p) { return f === "hepsi" || p.kat === f || (p.ek_kat || []).indexOf(f) >= 0; });
    $("grid").innerHTML = shown.map(function (p, i) {
      var no = String(P.indexOf(p) + 1).padStart(2, "0");
      return '<button class="card' + (p.pdf === false ? " no-pdf" : "") + '" type="button" data-i="' + i + '">' +
        '<div class="thumb">' + gorsel("img/" + p.id + ".webp", p.baslik) + '<span class="no">' + no + '</span><span class="more">' + esc(t("detay", "View details")) + '</span></div>' +
        '<div class="meta"><h3>' + esc(p.baslik) + '</h3><span class="year">' + esc(p.yil) + "</span></div>" +
        '<div class="sub">' + esc(p.alt) + "</div>" +
        '<div class="info-print"><span>' + esc(p.tur) + "</span><span>" + esc(p.konum) + "</span><span>" + esc(p.durum) + "</span></div>" +
        '<p class="desc-print">' + esc(p.aciklama) + (p.gorev ? '<br><b>' + esc(t("meta.gorev", "My role")) + ':</b> ' + esc(p.gorev) : "") + "</p>" +
        '<div class="tags">' + p.etiketler.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
        printGal(p) +
        "</button>";
    }).join("");
    filters.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.f === f)); });
    $("count").textContent = shown.length + " " + (shown.length === 1 ? t("tek_proje", "project") : t("proje", "projects"));
  }
  filters.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) render(b.dataset.f); });
  render("hepsi");
  /* Yazdırırken/PDF'te tüm projeler görünsün */
  window.addEventListener("beforeprint", function () { if (aktif !== "hepsi") render("hepsi"); });

  /* Detay penceresi: kapak görseli + galeri (paftalar, planlar, kesitler…) */
  var modal = $("modal"), cur = 0, lastFocus = null, gList = [], gi = 0;
  function kucuk(src) { return src.replace(/\.(webp|jpe?g|png)$/i, "-k.$1"); }
  function showImg(i) {
    gi = (i + gList.length) % gList.length;
    var o = gList[gi], src = o.src, ad = o.ad, p = shown[cur];
    $("m-stage").innerHTML = gorsel(src, p.baslik + (ad ? " — " + ad : " — " + t("gorsel", "image") + " " + (gi + 1)), true);
    $("g-zoom").href = src;
    $("g-count").textContent = (gi + 1) + " / " + gList.length + " · " + grupAdi(o.g) + (ad && ad !== grupAdi(o.g) ? " — " + ad : "");
    var btns = $("g-strip").querySelectorAll("button");
    btns.forEach(function (b, k) { b.setAttribute("aria-current", String(k === gi)); });
    $("g-chips").querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.grp === o.g)); });
    if (btns[gi]) btns[gi].scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function fill(i) {
    cur = (i + shown.length) % shown.length;
    var p = shown[cur];
    /* Kapak + galeri, gruplara göre sıralı */
    var kapak = { src: "img/" + p.id + ".webp", ad: "", g: p.kapak_grup || grupBul(p, ""), i: -1, kapak: true };
    gList = sirala([kapak].concat(ogeler(p)));
    var multi = gList.length > 1;
    var gruplar = gList.map(function (o) { return o.g; }).filter(function (g, k, a) { return a.indexOf(g) === k; });
    $("g-prev").hidden = $("g-next").hidden = $("g-count").hidden = !multi;
    $("g-strip").hidden = !multi;
    $("g-chips").hidden = gruplar.length < 2;
    $("g-chips").innerHTML = gruplar.map(function (g) {
      var n = gList.filter(function (o) { return o.g === g; }).length;
      return '<button type="button" data-grp="' + g + '">' + esc(grupAdi(g)) + " <span>" + n + "</span></button>";
    }).join("");
    $("g-strip").innerHTML = multi ? gList.map(function (o, k) {
      var sep = gruplar.length > 1 && (k === 0 || o.g !== gList[k - 1].g) ? '<span class="g-sep">' + esc(grupAdi(o.g)) + "</span>" : "";
      return sep + '<button type="button" data-g="' + k + '" title="' + esc(o.ad) + '"><img src="' + esc(o.kapak ? o.src : kucuk(o.src)) + '" data-full="' + esc(o.src) + '" alt="' + esc(o.ad) + '" loading="lazy"></button>';
    }).join("") : "";
    showImg(0);
    $("m-title").textContent = p.baslik;
    $("m-sub").textContent = p.alt;
    $("m-desc").textContent = p.aciklama;
    $("m-meta").innerHTML = [[t("meta.tur", "Type"), p.tur], [t("meta.yil", "Year"), p.yil], [t("meta.konum", "Location"), p.konum], [t("meta.durum", "Status"), p.durum], [t("meta.gorev", "My role"), p.gorev]]
      .filter(function (r) { return r[1]; })
      .map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
    $("sheet").scrollTop = 0;
  }
  $("g-chips").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    for (var k = 0; k < gList.length; k++) if (gList[k].g === b.dataset.grp) { showImg(k); break; }
  });
  /* Küçük önizleme (-k) yoksa büyük görsele dön */
  $("g-strip").addEventListener("error", function (e) {
    var t = e.target; if (t.tagName === "IMG" && t.dataset.full && t.getAttribute("src") !== t.dataset.full) t.src = t.dataset.full;
  }, true);
  $("g-strip").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) showImg(+b.dataset.g); });
  $("g-prev").addEventListener("click", function () { showImg(gi - 1); });
  $("g-next").addEventListener("click", function () { showImg(gi + 1); });
  /* Dokunmatik: görselde sağa/sola kaydır */
  var tx = null;
  $("m-media").addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $("m-media").addEventListener("touchend", function (e) {
    if (tx === null || gList.length < 2) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 40) showImg(gi + (dx < 0 ? 1 : -1));
  });
  function open(i) { lastFocus = document.activeElement; fill(i); modal.hidden = false; document.body.classList.add("lock"); $("m-close").focus(); }
  function close() { modal.hidden = true; document.body.classList.remove("lock"); if (lastFocus) lastFocus.focus(); }
  $("grid").addEventListener("click", function (e) { var c = e.target.closest(".card"); if (c) open(+c.dataset.i); });
  $("m-close").addEventListener("click", close);
  $("m-prev").addEventListener("click", function () { fill(cur - 1); });
  $("m-next").addEventListener("click", function () { fill(cur + 1); });
  modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") showImg(gi - 1);
    if (e.key === "ArrowRight") showImg(gi + 1);
  });

  /* --- Hakkımda --- */
  $("a-metin").innerHTML = D.hakkimda.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  $("a-dil").innerHTML = D.diller.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
  function xp(list) {
    return list.map(function (x) {
      return '<li><span class="when' + (x.guncel ? " now" : "") + '">' + esc(x.tarih) + "</span><div><b>" + esc(x.rol) +
        '</b><span class="sub">' + esc(x.yer) + "</span>" + (x.not ? "<small>" + esc(x.not) + "</small>" : "") + "</div></li>";
    }).join("");
  }
  $("a-deneyim").innerHTML = xp(D.deneyim);
  $("a-egitim").innerHTML = xp(D.egitim);

  /* --- Sertifikalar --- */
  var S = D.sertifikalar, html = "", n = 0;
  if (S.one_cikan) {
    var o = S.one_cikan; n++;
    html += '<article class="cert feature"><span class="issuer">' + esc(o.veren) + "</span><h3>" + esc(o.baslik) + "</h3><p>" + esc(o.not) + "</p>" +
      (o.gorsel ? '<div class="doc">' + gorsel(o.gorsel, o.baslik) + "</div>" : "") +
      (o.belge_no ? '<span class="code">' + esc(t("belge_no", "Certificate no")) + ': ' + esc(o.belge_no) + "</span>" : "") +
      (o.dogrula ? '<a class="verify" href="' + esc(o.dogrula) + '" target="_blank" rel="noopener">' + esc(t("dogrula", "Verify ↗")) + '</a>' : "") + "</article>";
  }
  /* dil: tek nesne ya da dizi olabilir (PTE, IELTS…) */
  (Array.isArray(S.dil) ? S.dil : S.dil ? [S.dil] : []).forEach(function (d) {
    n++;
    html += '<article class="cert"><span class="issuer">' + esc(d.veren) + "</span><h3>" + esc(d.baslik) + '</h3><div class="overall"><b>' + esc(d.genel) +
      "</b><span>" + esc(d.not) + '</span></div><div class="scores">' +
      d.puanlar.map(function (s) { return "<div><b>" + esc(s[1]) + "</b><span>" + esc(s[0]) + "</span></div>"; }).join("") + "</div></article>";
  });
  if (S.diger && S.diger.length) {
    n += S.diger.length;
    var tamKart = S.diger.filter(function (c) { return c.gorsel; }), kucukKart = S.diger.filter(function (c) { return !c.gorsel; });
    html += tamKart.map(function (c) {
      return '<article class="cert"><span class="issuer">' + esc(c.veren) + "</span><h3>" + esc(c.baslik) + "</h3><p>" + esc(c.not) + "</p>" +
        '<div class="doc doc-wide">' + gorsel(c.gorsel, c.baslik) + "</div>" +
        (c.belge_no ? '<span class="code">' + esc(t("belge_no", "Certificate no")) + ": " + esc(c.belge_no) + "</span>" : "") + "</article>";
    }).join("");
    if (kucukKart.length) html += '<div class="mini">' + kucukKart.map(function (c) {
      return '<article class="cert"><span class="issuer">' + esc(c.veren) + "</span><h3>" + esc(c.baslik) + "</h3><p>" + esc(c.not) + "</p></article>";
    }).join("") + "</div>";
  }
  $("certs").innerHTML = html;
  $("s-sayi").textContent = n + " " + t("belge", "certificates");

  /* --- Yazılımlar --- */
  /* Yazılımlar: grup kartları, her grubun kendi çizgi ikonu (logo değil) */
  var IKON = {
    bim: '<path d="M4 9l8-5 8 5v6l-8 5-8-5z"/><path d="M4 9l8 5 8-5M12 14v6"/>',
    model: '<path d="M3 21l7-14 4 6 2-3 5 11z"/><circle cx="17" cy="6" r="2"/>',
    render: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    grafik: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'
  };
  $("soft").innerHTML = D.yazilimlar.map(function (g) {
    if (typeof g === "string" || Array.isArray(g)) return '<li class="sw-card"><ul><li>' + esc(Array.isArray(g) ? g[0] : g) + "</li></ul></li>";
    return '<li class="sw-card"><svg viewBox="0 0 24 24" aria-hidden="true">' + (IKON[g.ikon] || IKON.bim) + "</svg>" +
      '<span class="sw-grup">' + esc(g.grup) + "</span><ul>" + g.liste.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></li>";
  }).join("");

  /* --- İletişim --- */
  var C = D.iletisim;
  $("c-baslik").textContent = C.baslik || "";
  $("c-baslik").hidden = !C.baslik;
  var L = [];
  if (C.eposta) L.push('<div><span class="k">' + esc(t("iletisim.eposta", "Email")) + '</span><a class="v" id="c-mail" href="mailto:' + esc(C.eposta) + '">' + esc(C.eposta) + '</a><button type="button" data-copy="c-mail">' + esc(t("iletisim.kopyala", "Copy")) + '</button></div>');
  if (C.telefon) L.push('<div><span class="k">' + esc(t("iletisim.telefon", "Phone")) + '</span><a class="v" id="c-tel" href="tel:' + esc(C.telefon.replace(/\s/g, "")) + '">' + esc(C.telefon) + '</a><button type="button" data-copy="c-tel">' + esc(t("iletisim.kopyala", "Copy")) + '</button></div>');
  if (C.linkedin) L.push('<div><span class="k">' + esc(t("iletisim.linkedin", "LinkedIn")) + '</span><a class="v" href="' + esc(C.linkedin.adres) + '" target="_blank" rel="noopener">' + esc(C.linkedin.yazi) + "</a></div>");
  if (C.site) L.push('<div><span class="k">' + esc(t("iletisim.site", "Website")) + '</span><a class="v" href="' + esc(C.site.adres) + '" target="_blank" rel="noopener">' + esc(C.site.yazi) + "</a></div>");
  /* PDF kapağı: site bağlantısı ve QR kodu (yalnızca baskıda görünür) */
  if (C.site && $("h-site")) {
    $("h-site").href = C.site.adres;
    $("h-site").innerHTML = '<img src="img/qr-site.svg" alt="" width="90" height="90"><span><small>' + esc(t("online_portfolyo", "Online portfolio")) + "</small><b>" + esc(C.site.yazi) + "</b></span>";
  }
  if (C.konum) L.push('<div><span class="k">' + esc(t("iletisim.konum", "Location")) + '</span><span class="v">' + esc(C.konum) + "</span></div>");
  $("links").innerHTML = L.join("");
  $("c-alt").textContent = "© " + new Date().getFullYear() + " " + K.ad;

  $("links").addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]"); if (!b) return;
    var t = $(b.dataset.copy).textContent.trim();
    var done = function () { b.textContent = t("iletisim.kopyalandi", "Copied"); setTimeout(function () { b.textContent = t("iletisim.kopyala", "Copy"); }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () {});
  });

  /* --- Tema --- */
  $("themeBtn").addEventListener("click", function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
  });

  /* PDF düğmesi: yayınlanmış portfolyo.pdf yoksa (ör. bilgisayarda dosyayı çift tıklayıp açtıysan) yazdırma penceresini aç */
  $("pdfBtn").addEventListener("click", function (e) {
    if (location.protocol === "file:") { e.preventDefault(); window.print(); }
  });
})();

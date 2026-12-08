# Bu repoda çalışırken (Claude için notlar)

- Kullanıcı Türkçe konuşur; yanıtlar ve kod içi yorumlar Türkçe. **Sitenin dili İngilizce**: yeni içerik (proje metinleri, görsel adları) İngilizce yazılır; arayüz yazıları `js/icerik.js` → `arayuz`.
- İçerik değişiklikleri YALNIZCA `js/icerik.js` içinde yapılır (`window.PORTFOLYO`). `index.html` ve `js/site.js` içine metin gömme.
- Yeni proje: `projeler` dizisine nesne ekle. Alanlar: id, kat (kategoriler anahtarlarından biri), baslik, alt, yil, tur, konum, durum, etiketler[], galeri[], aciklama, isteğe bağlı pdf:false, isteğe bağlı ek_kat:[...] (proje başka kategori filtresinde de görünsün). Kapak `img/<id>.webp`.
- Galeri: eski portfolyo paftalarını (çift sayfa) olduğu gibi koyma; her plan/analiz/perspektifi tekil görsel olarak `img/galeri/<id>/N.webp` (+ `N-k.webp` önizleme) koy, `[yol, "English caption"]` olarak listele. Kaynak: kullanıcının `C:\Users\altun\OneDrive\Desktop\A.A` klasörü ya da PDF'ten `pdfimages` ile çıkarılan gömülü görseller (maske dosyalarına dikkat).
- Görseller WebP, proje görselleri yatay ~1600–2000 px genişlik, 300 KB altı hedef. Kullanıcı JPG/PNG verirse çevir ve yeniden boyutlandır.
- Tasarım değişikliği `css/site.css` içinde; PDF düzeni dosyanın sonundaki `@media print` bloğunda. Değişiklikten sonra `npm run pdf` ile PDF'i üretip sayfaları görsel olarak kontrol et (projeler sayfa ortasından bölünmemeli).
- Yayın: `main` dalına push → `.github/workflows/yayinla.yml` PDF'i üretir ve GitHub Pages'e yükler. `portfolyo.pdf` repoya commit edilmez (.gitignore).
- Kişisel iletişim bilgileri (telefon, e-posta) sitede herkese açık; kullanıcı istemedikçe yeni kişisel bilgi ekleme.

- Galeri grupları (Renders, Site plan, Plans, Analysis, Concept graphics, Visuals) görsel adından otomatik bulunur (`js/site.js` → `grupBul`). Gerekirse öğeye 3. eleman yazılır: `["yol", "Ad", "plan"]`. Projede `varsayilan_grup` ve `kapak_grup` alanları da kullanılabilir.
- Sunum paftalarından alınan görsellerde alttaki İkon Proje bilgi bandı kırpılmalı.

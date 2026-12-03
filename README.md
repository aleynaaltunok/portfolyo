# Aleyna Altunok — Portfolyo

Mimarlık portfolyosu: tek sayfalık web sitesi + otomatik üretilen A4 PDF.
İçerik tek bir dosyada durur; onu güncelleyince site ve PDF birlikte güncellenir.

```
index.html               Sayfa iskeleti (dokunmana gerek yok)
css/site.css             Tasarım + PDF (yazdırma) düzeni
js/icerik.js             ← TÜM METİNLER BURADA: projeler, deneyim, sertifikalar, iletişim
js/site.js               Sayfayı icerik.js'ten kuran kod
img/                     Fotoğraf ve proje görselleri (liste: img/BENIOKU.md)
scripts/pdf-olustur.mjs  Siteden A4 PDF üretir
.github/workflows/       Her güncellemede PDF'i üretip siteyi yayınlar
```

## 1. GitHub'a yükleme (bir kez)

1. github.com → **New repository** → ad: `portfolyo` (ya da `kullaniciadin.github.io` — o zaman adres doğrudan `https://kullaniciadin.github.io` olur). Public seç.
2. Repo sayfasında **Add file → Upload files** → bu klasörün **içindekileri** sürükle bırak (`.github` klasörü dahil; görünmüyorsa gizli dosyaları göster). **Commit changes**.
3. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. **Actions** sekmesinde "Siteyi ve PDF'i yayınla" iş akışı yeşil olunca site yayında:
   `https://kullaniciadin.github.io/portfolyo/` — PDF: `.../portfolyo/portfolyo.pdf`

## 2. Görselleri ekleme

`img/BENIOKU.md` dosyasındaki adlarla görselleri `img/` klasörüne yükle. Eksik görsel yerine ızgaralı yer tutucu görünür.

## 3. Güncel tutma

- **Yeni proje:** `js/icerik.js` → `projeler` listesine bir blok ekle (mevcut bir bloğu kopyala, `id`'yi değiştir), görseli `img/<id>.webp` olarak yükle.
- **Yeni iş / sertifika / yazılım:** aynı dosyada ilgili listeye bir satır ekle.
- **Projeyi PDF'ten çıkar ama sitede tut:** projeye `pdf: false` ekle.
- Değişikliği GitHub'a kaydettiğin (commit) an site ve PDF ~2 dakikada güncellenir.

İstersen bunları Claude'a yaptır: repoyu bağla ve "Şu projeyi ekle: …" de.

## Bilgisayarda deneme

`index.html`'e çift tıkla → site açılır. Menüdeki **PDF** düğmesi bilgisayarda yazdırma penceresini açar ("PDF olarak kaydet" seç; "Arka plan grafikleri" açık olsun).
Gerçek PDF'i yerelde üretmek için (Node.js kurulu olmalı):

```
npm install
npx playwright install chromium
npm run pdf
```

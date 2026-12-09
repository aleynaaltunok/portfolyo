// Siteden A4 PDF portfolyo üretir.
// Kullanım:  node scripts/pdf-olustur.mjs [kaynak klasör] [çıktı.pdf]
// Varsayılan: proje kökü → portfolyo.pdf
// GitHub'da her güncellemede otomatik çalışır (.github/workflows/yayinla.yml).
import { chromium } from "playwright";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const kok = resolve(process.argv[2] || ".");
const cikti = resolve(process.argv[3] || "portfolyo.pdf");

const browser = await chromium.launch({
  args: ["--allow-file-access-from-files"], // görselleri JPEG'e çevirebilmek için
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {})
});
const page = await browser.newPage();
await page.emulateMedia({ media: "print", colorScheme: "light" });
await page.goto(pathToFileURL(resolve(kok, "index.html")).href, { waitUntil: "networkidle" });

// Tembel yüklenen görselleri hemen yükle, fontları ve görselleri bekle
await page.evaluate(async () => {
  document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
  // PDF boyutunu küçült: WebP'ler PDF'e sıkıştırılmadan girer; onları 1600 px JPEG'e çevir
  await Promise.all([...document.images].filter((i) => i.naturalWidth).map((i) => {
    const s = Math.min(1, 1600 / i.naturalWidth);
    const c = document.createElement("canvas");
    c.width = Math.round(i.naturalWidth * s); c.height = Math.round(i.naturalHeight * s);
    const g = c.getContext("2d");
    g.drawImage(i, 0, 0, c.width, c.height);
    // Şeffaf görseller (ör. arka planı silinmiş portre) PNG kalır; diğerleri JPEG olur
    if (g.getImageData(0, 0, 1, 1).data[3] < 255) return 0;
    g.globalCompositeOperation = "destination-over"; g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    return new Promise((r) => { i.onload = r; i.src = c.toDataURL("image/jpeg", 0.82); });
  }));
});

// Alt bilgiye site adresi (icerik.js → iletisim.site)
const site = await page.evaluate(() => (window.PORTFOLYO.iletisim.site || {}).yazi || "");

await page.pdf({
  path: cikti,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate: `<div style="width:100%;font:8px monospace;color:#8892a6;padding:0 14mm;display:flex;justify-content:space-between"><span><span class="title"></span>${site ? " · " + site : ""}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`
});
await browser.close();
console.log("PDF hazır:", cikti);

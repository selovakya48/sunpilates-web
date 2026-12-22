# Pervin Taş Pilates — Website

Antalya Güzeloba'da birebir, reformer, hamile ve online Pilates dersleri için tek sayfalık, mobil uyumlu web sitesi.

## Çalıştırma

Dosyaları herhangi bir statik sunucuyla aç:

```powershell
# Bu klasördeyken
powershell -Command "Start-Process 'http://127.0.0.1:8765/'"
```

Önizleme duruyorsa `C:\Users\Vale\AppData\Local\Temp\opencode\serve-sunpilates.ps1` yeniden başlatılabilir. `index.html` doğrudan çift tıklanarak da açılabilir (messages kopyalama için `localhost` veya HTTPS gerekir).

## Dosyalar

- `index.html` — anlamsal HTML, meta/og etiketleri, `Person` JSON-LD, erişilebilir form
- `styles.css` — `DESIGN.md` / `design-tokens.json` token seti, mobile-first responsive düzen
- `script.js` — mobil menü, kaydırmaya bağlı "nefes alan çizgi", DM mesaj oluşturma ve kopyalama
- `preview-desktop.jpg`, `preview-mobile.jpg` — 1440px ve 390px tam sayfa önizlemeler

## İçerik kaynağı

Tüm metinler `@sunpilates.pt` Instagram profilinden ve paylaşımlarından alınmıştır:

- Bio: `@hangarbc`, Antalya ~ Güzeloba, Akdeniz Üniversitesi Besyo 2017, TCF | IPF Pilates, Hamile Pilatesi, "Esne, Parla, Güçlen 🔆", "Birebir ve online ders için Dm📩"
- Alıntılar: `DZ7VZQ3Iu1N` (23 Haziran 2026), `DhLcNa-ouxf` (20 Aralık 2026), `DgedVQbMXEZ` (2 Aralık 2026), `DgKKAEGoM76` (25 Kasım 2026)
- Kampanya bilgileri fiyat/saat uydurulmadan, yönlendirme Instagram DM üzerinden yapılacak şekilde bırakıldı

## Erişilebilirlik ve performans

- WCAG 2.2 AA: tüm metin/arka plan çiftleri ≥ 4.83:1 kontrast, klavye ile menü ve `details` kullanımı, `skip-link`, `aria-live` durum mesajı, `prefers-reduced-motion` desteği
- 390px ve 1440px'te yatay taşma yok; CSS+JS toplamı ~23 KB, tek harici font (Inter)

## Tamamlanması gerekenler (isteğe bağlı)

1. Eğitmen bölümündeki SVG yerine Pervin'in izinli gerçek portre fotoğrafı (`<img src="...">`, `alt="Pervin Taş"`).
2. Dilersen güncel kampanya metni (örn. 3 ay peşin → 4. ay %50) ayrı bir duyuru şeridi olarak eklenebilir; sabit fiyat girilmedi.
3. Canlı yayın için alan adı + statik host (Netlify / Cloudflare Pages / Vercel) bağlanabilir.

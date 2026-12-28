# Center Aero — Web Sitesi

Center Aero için tek sayfalık tanıtım sitesi. Next.js 16 (App Router), Tailwind CSS v4, `three`, `motion` ve `lucide-react` ile kuruldu. Bazı bileşen kalıpları 21st.dev'den uyarlandı (dosya başlarındaki notlara bakın).

## Çalıştırma

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # üretim derlemesi (statik)
npm run start      # üretim sunucusu
```

## Yapı

- `src/app/page.tsx` — bölümlerin sırası
- `src/lib/content.ts` — **tüm metinler** (EN / TR); `src/lib/links.ts` — adresler, e-postalar, telefon
- `src/components/journey/` — kaydırmayla ilerleyen açılış (three.js); süre ve bölümler `timeline.ts`
- `src/components/line/` — sayfadaki 3D çizgi figürler: `fleet.js` (uçaklar, helikopterler), `figures.js` (ürün grupları), `stage.js` (hepsini çizen tek WebGL sahnesi)
- `src/components/` — diğer bölümler; `site-chrome.tsx` üst çubuk ve alt bilgi
- İletişim formu ziyaretçinin e-posta programını dolu açar (parça: rfq@center.aero, stok: supply@centeraero.com)

## Yayın

- Kaynak kod: https://github.com/omersoylu/center-aero-website (dal: `main`)
- Barındırma: **Natro** (Sınırsız Pro Hosting, Plesk; alan adı `centeraero.com` ek alan adı olarak `trionaero.com` paketinde). SSL: Sectigo, `centeraero.com` + `www` için geçerli.
- DNS: Natro paneli → Hosting Yönetimi → Web Sitesi → DNS Yönetimi. `centeraero.com` A → 89.19.30.91, `www` CNAME → centeraero.com. MX/SPF/DKIM kayıtları e‑posta (kurumsaleposta.com) için, dokunmayın.

### Yeniden yayınlama (tek komut)

1. İlk kurulum: `.env.deploy.example` dosyasını `.env.deploy` adıyla kopyalayın ve Natro FTP bilgilerini girin (Natro paneli → Hosting Yönetimi → Web Sitesi (centeraero.com) → FTP Bilgisi). Bu dosya git'e girmez.
2. Yayınlamak için:

```bash
npm run deploy
```

Betik sırasıyla derler, `out/` klasörünü FTPS ile `/centeraero.com` dizinine yükler (eski `_next` klasörünü temizleyerek) ve canlı sayfadaki derleme damgasını yerel derlemeyle karşılaştırır.

Seçenekler: `npm run deploy -- --dry-run` (yüklemeden listele), `npm run deploy -- --skip-build` (mevcut `out/` klasörünü yükle). Sunucu FTPS kabul etmezse `.env.deploy` içinde `FTP_SECURE=false`.

### GitHub'a push ile otomatik yayın

`.github/workflows/deploy-natro.yml`, `main` dalına her push'ta siteyi derleyip Natro'ya FTPS ile yükler. Çalışması için GitHub'da **Settings → Secrets and variables → Actions → New repository secret** ile üç değer eklenmeli: `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD` (Natro → FTP Bilgisi). Secret'lar girilene kadar iş "atlandı" mesajıyla geçer, hata vermez.

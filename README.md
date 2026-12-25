# dreamobserver.dev

Uygulamaların tanıtım, destek ve gizlilik sayfaları. Sabit HTML üretilir; bağımlılık, çerez ve tarayıcı kodu yoktur.

```bash
npm run dev     # http://localhost:3000, değişiklikte yeniden üretir
npm run build   # dist/ klasörüne üretir (Cloudflare bunu çalıştırır)
```

- `src/registry.mjs`: uygulamaların sırası, renkleri, görsel açıklamaları ve mağaza bağlantıları
- `src/apps/<uygulama>.md`: uygulamaların Türkçe ve İngilizce metinleri, gizlilik politikası dahil
- `src/content.mjs`: sitenin genel metinleri ve e-posta
- `src/pages.mjs`, `src/art.mjs`, `src/styles.css`: şablonlar, çizim ve görünüm
- `public/img/<uygulama>/`: simge ve ekran görüntüleri

`npm run import`, metinleri ve görüntüleri `mobil/orkestra/gorseller` klasöründen yeniden alır; `src/apps` içinde elle yapılan değişikliğin üstüne yazar.

Uygulama yayımlanınca `registry.mjs` içindeki `ios` veya `android` alanına bağlantısını yazın; "Yakında" yazısının yerini alır. Bir uygulama yeni bir hizmete bağlanır veya izin isterse önce gizlilik metnini ve `updated` tarihini güncelleyin.

Her uygulamanın destek sayfası `/<uygulama>/`, gizlilik sayfası `/<uygulama>/privacy/` adresindedir. Türkçe sayfalar aynı adreslerin başına `/tr` eklenerek açılır.

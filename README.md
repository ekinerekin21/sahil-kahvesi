# Sahil Kahvesi

Responsive, dört sayfalı kafe web sitesi ödevi için hazırlanmış HTML, CSS ve JavaScript projesi.

## Sayfalar

- `index.html` — ana sayfa
- `menu.html` — arama, kategori ve vejetaryen filtreleri; sepet
- `hakkimizda.html` — kafe konsepti ve değerleri
- `iletisim.html` — istemci tarafında çalışan rezervasyon formu

## Çalıştırma

Dosyaları bir web sunucusu üzerinden açın. Visual Studio Code'da Live Server eklentisini kullanabilir veya proje klasöründe şu komutu çalıştırabilirsiniz:

```powershell
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın. JavaScript modülleri nedeniyle sayfaları `file://` adresinden açmak yerine yerel sunucu kullanılması önerilir.

## Özellikler ve modüller

- `css/site.css` — ortak responsive düzen ve açık/koyu tema
- `js/ortak.js` — tema tercihi, yıl ve ortak sepet rozeti
- `js/depolama.js` — JSON verilerini tarayıcı depolamasından okuma/yazma
- `js/anasayfa.js`, `js/menuSayfasi.js`, `js/hakkimizda.js`, `js/iletisimSayfasi.js` — sayfa giriş modülleri
- `js/menuVerisi.js` — örnek ürün kataloğu
- `js/sepet.js` — sepeti tarayıcı depolamasında saklama
- `js/menuEkrani.js` — menü filtreleri ve sepet arayüzü
- `js/rezervasyon.js` — tarayıcıda saklanan rezervasyon örneği

Tema, sepet ve rezervasyon verileri yalnızca bu tarayıcının `localStorage` alanında tutulur; sunucuya gönderilmez. Rezervasyon formu gerçek bir işletmeye bildirim yapmaz. Bu proje kurgusal bir kafe konseptidir.

## Görsel ve yazı tipi kaynakları

Projede harici görsel veya harici yazı tipi kullanılmıyor. Yazı tipi, ziyaretçinin cihazındaki `system-ui` yazı tipidir; ek görsel lisansı gerektiren bir varlık yoktur.

## Öğrenci notu

Kod taslağı AI yardımıyla oluşturulmuştur. Teslimden önce dosyaları gözden geçirip projeyi kendiniz çalıştırın, kendi ekran görüntülerinizi ve istenen raporu hazırlayın; dersin AI kullanımı açıklama kurallarına uyun. Bu README, kişisel çalışma raporunun veya GitHub Pages dağıtım kanıtının yerine geçmez.
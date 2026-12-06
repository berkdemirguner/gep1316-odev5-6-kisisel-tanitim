# GEP1316 | Ödev 5 ve Ödev 6

**Öğrenci:** Berk Demir Güner  
**Okul numarası:** 2482965  
**Ders:** GEP1316 – Kodlama Okuryazarlığı  
**Dönem:** 2026–2027 Güz

Bu depo, HTML/CSS ile kişisel tanıtım sayfası (Ödev 5) ve JavaScript etkileşimleri ile güvenlik incelemesini (Ödev 6) içerir.

## Canlı sayfa

Depo GitHub Pages ile yayımlandığında ana sayfa bu depodaki `index.html` dosyasından açılır.

## Depo yapısı

- `index.html`, `style.css`, `script.js`, `assets/`: GitHub Pages üzerinden yayınlanabilecek son, etkileşimli sayfa (Ödev 6).
- `Odev5/`: Ödev 5'in HTML/CSS kaynakları ve ekran görüntüleri.
- `Odev6/`: Ödev 6'nın HTML/CSS/JavaScript kaynakları ve test ekran görüntüleri.
- `docs/Odev5/`: Ödev 5 PDF raporu ve düzenlenebilir Word dosyası.
- `docs/Odev6/`: Ödev 6 PDF raporu ve düzenlenebilir Word dosyası.
- `screenshots/`: İki ödevin masaüstü, mobil ve etkileşim kanıtları.

## Yerelde çalıştırma

Depoyu bilgisayarınıza indirin ve `index.html` dosyasını güncel bir tarayıcıda açın. Sayfada açık/koyu tema düğmesini, form doğrulamasını ve havacılık bilgisi düğmesini deneyin.

Form bir eğitim demosudur: verileri herhangi bir sunucuya göndermez veya kaydetmez. Form alanları JavaScript ile istemci tarafında doğrulanır.

## GitHub Pages ile yayımlama

1. GitHub'da bu dosyaları içeren bir depo oluşturun.
2. Depo dosyalarını `main` dalının kök dizinine yükleyin.
3. Depoda **Settings → Pages** bölümünü açın.
4. **Build and deployment** altında **Deploy from a branch** seçin.
5. Branch olarak `main`, klasör olarak `/(root)` seçip **Save** düğmesine basın.
6. GitHub Pages adresi aynı bölümde göründüğünde raporlarınızdaki depo bağlantısı alanına GitHub depo URL'sini, gerekiyorsa canlı sayfa bağlantısını ekleyin.

## Erişilebilirlik ve güvenlik notları

Sayfada anlamlı HTML bölümleri, görsel alt metni, form etiketleri, klavye odağı ve mobil görünüm bulunur. Form geri bildirimlerinde `textContent` kullanılır; kullanıcı girdisi `innerHTML` ile HTML olarak eklenmez. Gerçek veri alan bir form için ayrıca sunucu tarafı doğrulama, HTTPS, veri minimizasyonu ve uygun aydınlatma süreçleri gerekir.

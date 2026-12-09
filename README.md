[README_DemirFilo_GitHub.md](https://github.com/user-attachments/files/36115575/README_DemirFilo_GitHub.md)
# DEMİR FİLO — Android Deniz Savaşı Simülasyonu

DEMİR FİLO, Three.js ile geliştirilmiş 3B deniz savaşı oyununu Android cihazlarda çalıştırmak üzere Capacitor kullanılarak paketleyen bir Android projesidir. Oyun arayüzü HTML, CSS ve JavaScript tabanlıdır; Android tarafı Capacitor köprüsü ve yerel Android projesi üzerinden çalışır.

> **Proje durumu:** Geliştirme aşamasındadır. Depodaki kaynak kod, mevcut APK ve Android Studio derleme yapılandırması geliştirme/test amaçlıdır. Her cihazda ve Android sürümünde aynı performansın sağlandığı garanti edilmez.

## Oyun içeriği

Mevcut oyun kaynağında yer alan özellikler:

- 3B deniz ortamı ve savaş gemisi modelleri (Three.js r128)
- Kaynak HTML'de tanımlı 20 gemilik filo/hangar sistemi
- 40 görevlik kampanya yapısı
- Gemi yükseltme ve ilerleme mekanikleri
- Top, füze ve torpido gibi silah sistemleri
- Helikopter, SİHA ve uçak operasyonlarına yönelik oyun mekanikleri
- Dokunmatik ve klavye kontrolleri
- Yatay ekran ve tam ekran Android görünümü
- Oyun ilerlemesinin cihazda saklanması

Oyun içeriği ve denge değerleri geliştirme sırasında değişebilir. Bu liste, kaynak kodda tanımlı özellikleri özetler; her özelliğin bütün cihazlarda ayrı ayrı test edildiği anlamına gelmez.

## Teknoloji altyapısı

| Bileşen | Kullanılan teknoloji |
|---|---|
| Android köprüsü | Capacitor 6.2.0 |
| Android uygulaması | Native Android proje (Gradle) |
| Oyun | HTML, CSS, JavaScript |
| 3B grafik | Three.js 0.128.0 (r128) |
| Paket yöneticisi | npm |
| Android derleme | Android Gradle Plugin 8.2.1, Gradle Wrapper 8.7 |
| Android namespace / application ID | `com.demirfilo.game` |

## Depo yapısı

```text
 demirfilo-android/
 ├── android/                 # Android Studio'da açılan yerel Android projesi
 ├── src/index.html           # Ana oyun kaynak HTML dosyası
 ├── www/                     # Capacitor web dağıtım dosyaları
 ├── scripts/                 # Web dosyalarını hazırlama ve Android ayar betikleri
 ├── package.json             # npm bağımlılıkları ve komutları
 ├── capacitor.config.json    # Capacitor uygulama yapılandırması
 ├── build_apk.bat            # Windows için APK derleme betiği
 └── build_apk.sh             # macOS/Linux için APK derleme betiği
```

## Gereksinimler

Geliştirme bilgisayarına aşağıdakiler kurulmalıdır:

1. **Node.js LTS** ve npm
2. **JDK 17** (Gradle/Android Gradle Plugin ile uyumlu Java sürümü)
3. **Android Studio**
4. Android Studio üzerinden kurulmuş Android SDK ve gerekli Android Build Tools bileşenleri

Android SDK konumu, yerel Android geliştirme ortamına göre Android Studio tarafından yapılandırılmalıdır. `local.properties` dosyası kişisel bilgisayar yolunu içerdiğinden Git deposuna eklenmemelidir.

## Android Studio ile açma

1. Depoyu bilgisayarınıza indirin veya klonlayın.
2. Proje kökündeki `demirfilo-android` klasörünü açın.
3. İlk kez web kaynaklarını yeniden hazırlayacaksanız proje kökünde terminal açıp şu komutları çalıştırın:

   ```bash
   npm install
   npm run sync
   ```

   `npm run sync`, `src/index.html` dosyasını `www/` içine hazırlar, Three.js dosyasını yerel paketten kopyalar ve Capacitor Android web varlıklarını senkronize eder.

4. Android Studio'da **File > Open** yolunu izleyin ve projenin `android/` klasörünü seçin.
5. Gradle senkronizasyonunun tamamlanmasını bekleyin.

> Yalnızca Android tarafında değişiklik yaptıysanız `npm run sync` her seferinde gerekli olmayabilir. Ancak `src/index.html` veya web kaynakları değiştiğinde Android projesini derlemeden önce senkronizasyonu yeniden çalıştırın.

## APK derleme

### Windows — otomatik betik

Proje kökünde `build_apk.bat` dosyasını çalıştırın. Betik; Node.js/JDK kontrolü, web varlıklarının hazırlanması, Capacitor senkronizasyonu ve Gradle debug APK derlemesi adımlarını yürütür.

Başarılı derlemeden sonra APK, proje kökünde `DemirFilo.apk` adıyla oluşturulur.

### Android Studio

1. Android Studio'da `android/` klasörünü açın.
2. Gradle senkronizasyonunun tamamlanmasını bekleyin.
3. **Build > Build Bundle(s) / APK(s) > Build APK(s)** yolunu seçin.
4. Debug APK, Android modülünün `app/build/outputs/apk/debug/` dizininde oluşturulur.

İlk derlemede Gradle ve Maven bağımlılıklarının indirilmesi için internet bağlantısı gerekebilir. Derleme tamamlandıktan sonra oyunun web çalışma dosyaları uygulama paketine eklenir.

## Çevrimdışı çalışma hakkında

`prepare-www.js` betiği Three.js kütüphanesini npm paketinden `www/three.min.js` konumuna kopyalar ve HTML içindeki CDN çağrısını yerel dosya çağrısına dönüştürür. Aynı betik Google Fonts bağlantılarını kaldırır; böylece oyun sistem yazı tiplerine geri döner. Bu düzenleme, oyunun temel web varlıklarının ağdan yüklenmesine olan ihtiyacı azaltır.

Android manifestinde INTERNET izni bulunması tek başına oyunun internet gerektirdiği anlamına gelmez. Bununla birlikte, çevrimdışı davranışın tüm cihazlarda ve bütün oyun akışlarında doğrulanması ayrıca test edilmelidir.

## Bilinen teknik notlar

- Mevcut `android/variables.gradle` dosyasında `minSdkVersion` 22, `compileSdkVersion` 34 ve `targetSdkVersion` 34 olarak tanımlıdır. Bunlar gelecekteki sürümlerde değiştirilebilir; Android 11/API 30 alt sınırı bu mevcut kaynak yapılandırmasında henüz uygulanmış değildir.
- Android Studio'da derleme için yerel Android SDK ve uygun JDK kurulumu gerekir.
- `src/index.html` ana oyun kaynağıdır. `www/` ve `android/app/src/main/assets/public/` altındaki web dosyaları hazırlama/senkronizasyon işlemiyle güncellenir.
- Depoda debug derleme çıktıları ve kişisel bilgisayar yolları tutulmamalıdır. `.gitignore` bu tür dosyaları dışarıda tutmak için kullanılır.
- Google Play'e yayınlamadan önce hedef SDK gereksinimleri, imzalı AAB üretimi, uygulama simgesi, gizlilik ve üçüncü taraf lisansları ayrıca ele alınmalıdır.

## Sürüm ve katkı

Bu depo, DEMİR FİLO Android sürümünün geliştirme kaynaklarını ve derleme yapılandırmasını takip etmek için kullanılır. Değişiklik yaparken mevcut çalışan sürümü koruyun, her anlamlı değişikliği ayrı bir commit ile kaydedin ve cihaz testlerinin sonuçlarını ilgili sürüm notlarında belirtin.

## Lisans ve üçüncü taraf bileşenler

Bu depoda özel bir açık kaynak lisansı henüz tanımlanmamıştır. Açıkça bir lisans eklenene kadar proje kaynaklarının yeniden kullanımı veya dağıtımı için hak verildiği varsayılmamalıdır. Capacitor, Three.js ve diğer üçüncü taraf bileşenler kendi lisans koşullarına tabidir.

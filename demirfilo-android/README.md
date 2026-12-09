# DEMİR FİLO — Android APK paketi (Capacitor)

Oyun (tek dosya HTML, Three.js) Capacitor ile Android uygulamasına çevrilir.
İnternetsiz çalışır, yatay ve tam ekran açılır, ilerleme telefonda saklanır.

## Gereksinimler (bilgisayarda bir kez kurulur)
1. **Node.js LTS** — https://nodejs.org
2. **Android Studio** — https://developer.android.com/studio
   (kurulumda "Android SDK" seçili olsun; JDK 17 ile birlikte gelir)
3. Windows'ta `JAVA_HOME` ayarlı değilse Android Studio'nun JDK'sını kullanın:
   `setx JAVA_HOME "C:\Program Files\Android\Android Studio\jbr"` (yeni terminal açın)

## APK üretme
- **Windows:** `build_apk.bat` dosyasına çift tıklayın.
- **Mac/Linux:** `./build_apk.sh`

İlk çalıştırma birkaç dakika sürer (npm ve Gradle paketleri iner).
Bitince klasörde **DemirFilo.apk** oluşur. Telefona kopyalayıp açın
(Ayarlar > "Bilinmeyen kaynaklardan yüklemeye izin ver").

## Oyunu güncelleme
`src/index.html` dosyasını yeni sürümle değiştirip yine `build_apk.bat` çalıştırın.
(Kayıtlar telefondaki uygulama verisinde durur; aynı paket adıyla güncellemede silinmez.)

## Google Play için (isteğe bağlı)
1. Android Studio'da `android/` klasörünü açın.
2. Build > Generate Signed Bundle / APK > **Android App Bundle (.aab)** seçin, kendi anahtarınızı (keystore) oluşturun.
3. Üretilen .aab dosyasını Play Console'a yükleyin. Paket adı: `com.demirfilo.game` (değiştirmek için `capacitor.config.json` içindeki `appId` — ilk `cap add`'den ÖNCE).
4. Uygulama simgesi için: `npm i -D @capacitor/assets`, `assets/icon.png` (1024×1024) koyup `npx capacitor-assets generate --android`.

## Sorun giderme
- "SDK location not found": Android Studio kurulu değilse kurun, veya `ANDROID_HOME` ortam değişkenini SDK klasörüne ayarlayın.
- "Unsupported class file / JDK": JDK 17 kullanın (yukarıdaki JAVA_HOME).
- Telefonda ağır geliyorsa oyunda Ayarlar > Grafik kalitesi > DÜŞÜK.

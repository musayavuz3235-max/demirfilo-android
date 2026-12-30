# Optik Puan Okuyucu

Açık uçlu yazılılarda soru puanlarını yuvarlak işaretli formdan kamerayla okuyan,
tamamen çevrimdışı Android uygulaması. INTERNET izni yoktur.

## Durum

| # | Aşama | Durum |
|---|---|---|
| 1 | Proje, veri modeli, sınıf ve öğrenci listesi, Excel/CSV içe aktarma | ✅ |
| 2 | Sınav tanımlama ve PDF form üretme | ✅ |
| 3 | Okuma motoru ve örnek görüntü testleri | gerçek kâğıtla deneniyor |
| 4 | Kamerayla seri okutma, kontrol ve düzeltme | bekliyor |
| 5 | Sonuçlar, .xlsx dışa aktarma ve paylaşma | bekliyor |
| 6 | Yedekleme, geri yükleme, release APK | bekliyor |

## Puan formu

**Sınavlar > sınav > Tüm sınıf için** her öğrenciye adlı, karekodlu bir A4 sayfa
üretir; **Boş yedek form**da numara yuvarlakla işaretlenir. PDF yazdırılabilir,
paylaşılabilir veya telefona kaydedilebilir.

- Köşelerdeki dört siyah kare okuma için gereklidir: kesilmesin, üstüne yazılmasın,
  zımba denk gelmesin.
- Yalnızca mümkün olan yuvarlaklar basılır (tam puan 5 ise onlar sütunu yoktur).
  Soru sayısı veya puanlar değişirse formlar yeniden basılmalıdır.
- Karekod ad taşımaz; yalnızca sınav anahtarı, öğrenci kimliği ve numarası vardır.

Formun ölçüleri `core/.../form/FormGeometry.kt` içindedir. PDF de okuma motoru da
aynı ölçüleri kullanır; değiştirirsen `FormCode.VERSION` de artmalıdır.

## Okuma nasıl karar veriyor?

**Sınavlar > sınav > Okumayı dene** ile bir form fotoğrafı okutulur; bu ekran hiçbir
notu kaydetmez. Temel kural: yanlış okumak, okuyamamaktan kötüdür.

- Fotoğraf reddedilir: dört köşe işareti görünmüyorsa, kâğıt düz değilse, çok
  uzaksa, karanlık veya bulanıksa, karekod okunmuyorsa ya da sınavın puanları form
  basıldıktan sonra değiştiyse.
- Satır sorulur: boşsa, onlar veya birler basamağı eksikse, çift işaret varsa, işaret
  silik, yarım, çarpılı, daire içinde veya karalanmışsa, puan tam puanı aşıyorsa ya da
  yuvarlaklar seçilemiyorsa.
- Tek bir satır bile belirsizse toplam hesaplanmaz.

Motor `core/.../scan` içindedir. Eşikler yapay fotoğraflarla ayarlandı; gerçek kalem
ve telefonla denendikçe yeniden bakılmalıdır.

## Android Studio ile açma (Windows)

1. Android Studio'yu güncel sürüme yükselt.
2. **Open** ile deponun kökünü değil, `optik-puan-okuyucu` klasörünü aç.
3. İstenirse eksik SDK bileşenlerini (Android SDK Platform 37) kur.
4. İmza için `keystore.properties` ve `optikpuan.keystore` dosyalarını bu klasöre koy
   (aşağıya bak).

## İmza anahtarı

Android, bir güncellemeyi ancak aynı anahtarla imzalanmışsa mevcut uygulamanın
üstüne kurar. Farklı anahtarla kurmak için uygulamayı silmek gerekir; bu da
**bütün veriyi siler**.

- `optikpuan.keystore` ve `keystore.properties` sana ayrıca gönderilir.
  Depoya eklenmez (depo herkese açık). İkisini de güvenli bir yerde sakla.
- Bu dosyalar klasörde yoksa derleme yine çalışır, ama Android'in geçici
  "debug" anahtarını kullanır.

## Release APK üretme

1. İki imza dosyasının `optik-puan-okuyucu` klasöründe olduğunu kontrol et.
2. Android Studio'da **Build > Select Build Variant** penceresinde `app` için
   `release` seç.
3. **Build > Build App Bundle(s) / APK(s) > Build APK(s)** (menü adı sürüme göre
   "Generate APKs" olabilir).
4. APK: `app/build/outputs/apk/release/app-release.apk`

Komut satırından (Android Studio'nun alt kısmındaki **Terminal**):

```
.\gradlew.bat assembleRelease
```

## Telefona kurma (Galaxy S22)

1. APK dosyasını telefona aktar ve **Dosyalarım** uygulamasından aç.
2. İstenirse "Bu kaynaktan izin ver" seçeneğini aç.
3. Kurulum engellenirse: **Ayarlar > Güvenlik ve gizlilik > Otomatik Engelleyici**
   seçeneğini kurulum süresince kapat, kurduktan sonra geri aç.

## Testler

```
.\gradlew.bat test
```

- `core`: Excel/CSV okuma, sütun algılama, form düzeni ve okuma motoru. Motor,
  döndürülmüş, eğik, gölgeli, bulanık, gürültülü ve kıvrık yapay fotoğraflarla
  sınanır; tek bir yanlış okuma testi düşürür. Uzun sınama:
  `.\gradlew.bat :core:test -PokumaDeneme=600`
- `app`: veritabanı ilişkileri ve sürüm yükseltme, ekran akışları (cihaz gerekmez). Ekran
  görüntüleri `app/build/screenshots` altına yazılır.

Telefon bağlıyken `.\gradlew.bat connectedDebugAndroidTest` motoru telefonda da
çalıştırır. Dikkat: bu komut testten sonra uygulamayı **verileriyle birlikte
kaldırır**; gerçek notların olduğu telefonda çalıştırma.

## Gizlilik

Gerçek öğrenci listelerini, yedekleri ve imza dosyalarını depoya ekleme.
`.gitignore` bunların yaygın uzantılarını zaten dışarıda tutar.

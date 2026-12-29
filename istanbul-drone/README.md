# İstanbul Kar Uçuşu

Karlı bir kış gününde İstanbul'un üzerinde drone uçurduğun 3B Android oyunu. Şehir gerçek harita verisinden kurulur: tarihi yarımada, Haliç, Boğaz, Galata, Üsküdar ve Ortaköy; yaklaşık 53 bin bina ve 24 bin ağaç. İnternet gerekmez.

## Gezilecek yerler

Sultanahmet Meydanı, Ayasofya, Sultanahmet Camii, Topkapı Sarayı, Gülhane Parkı, Eminönü, Süleymaniye Camii, İstanbul Üniversitesi (Beyazıt kapısı ve kulesi), Beyazıt Camii, Kapalıçarşı, Galata Kulesi, Kız Kulesi, 15 Temmuz Köprüsü ve Ortaköy Camii.

## Kumanda

| Dokunuş | Ne yapar |
| --- | --- |
| Şehirde bir yere dokun | Drone oraya kendisi uçar, engellerin üstünden aşar |
| Gökyüzüne dokun | O yöne gider |
| Sol kol | İleri, geri, yana |
| Sağ kol | Yüksel, alçal, sağa ve sola dön |
| Ekranı sürükle | Dön, yukarı ve aşağı bak |
| İki parmak | Yakınlaş, uzaklaş |
| Uçuş modu düğmesi | Sinema (yavaş), Normal, Spor (hızlı) |
| İniş düğmesi | En yakın piste kendisi iner |
| Harita | Listeden bir yer ya da haritada herhangi bir nokta seç |

Ayrıca üç kamera (takip, pilot, sinema), gündüz / akşam / gece, kar yoğunluğu, kar kristalleri, fotoğraf defteri ve iki halka parkuru var. Klavye (WASD, oklar, M, V, T, F, H) ve oyun kolu da çalışır.

## Simülasyon ve görevler

Drone pistten kalkar ve piste iner. Pil hızla, tırmanışla ve rüzgârla azalır; %10'da en yakın piste kendisi döner. Pistte pil dolar, çarpma hasarı onarılır. Ayarlardan "Serbest" seçilirse pil, rüzgâr ve hasar kapanır.

Altı görev (süre ve hasara göre üç yıldız), iki halka parkuru ve kendi kendine oynayan bir sinema turu vardır.

Görüntü ayarı Orta ve Yüksek iken güneş gölgesi, su yansıması, köşe gölgelenmesi ve ışık parlaması açıktır; Düşük'te yalnızca gölge kalır. Telefon yetişemezse oyun önce çözünürlüğü düşürür, sonra bu efektleri kapatır.

## APK derleme

Gerekenler: JDK 17 veya 21 ve Android SDK (platform 34, build-tools 34).

```
cd istanbul-drone/android
./gradlew assembleRelease        # Windows: gradlew.bat assembleRelease
```

APK `android/app/build/outputs/apk/release/app-release.apk` konumunda oluşur. Android Studio ile açmak için `istanbul-drone/android` klasörünü seç. Oyunun derlenmiş web dosyaları depoda hazırdır, Node.js gerekmez.

APK, derleyen bilgisayarın geliştirme anahtarıyla imzalanır. Başka bir bilgisayarda derlenen sürümü kurmak için önce eskisini kaldırmak gerekir. Play Store için kendi imza anahtarını tanımla.

En düşük sürüm Android 7.0. Telefonda OpenGL ES 3 ve güncel bir Android System WebView (84 ve üstü) olmalı.

## Oyunu değiştirme

```
cd istanbul-drone
npm install
npm run dev        # derler ve http://localhost:5180 adresinde açar
npm run build      # derler ve android/app/src/main/assets/www içine kopyalar
```

| Klasör | İçerik |
| --- | --- |
| `web/src` | Oyun kodu (three.js) |
| `web/static` | Sayfa, stil ve hazır harita verisi |
| `tools` | Harita verisini indirme ve dönüştürme, web paketleme |
| `android` | Android Studio projesi |

Harita verisini yeniden üretmek için:

```
pip install numpy pillow pyarrow scipy shapely
python3 tools/fetch_geo.py geo
python3 tools/build_geo.py geo
```

## Gerçeğe uygunluk

Bina yerleri, sokaklar, kıyı ve arazi gerçek veriden gelir. Ünlü yapılar elle, sadeleştirilerek modellendi. Diğer binaların yüksekliklerinin çoğu ve bütün cepheler tahminidir.

## Veri ve lisanslar

- Harita: © OpenStreetMap katkıcıları ve Microsoft, [Overture Maps Foundation](https://overturemaps.org) aracılığıyla, [ODbL](https://opendatacommons.org/licenses/odbl/) lisansıyla. `web/static/data` bu veriden türetilmiştir ve aynı lisansa tabidir.
- Yükseklik: Mapzen / AWS Terrain Tiles.
- three.js: MIT. Yazı tipleri Marcellus ve Saira Semi Condensed: SIL Open Font License 1.1.

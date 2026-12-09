@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
echo === DEMIR FILO - Android APK olusturucu ===
where node >nul 2>nul || (echo HATA: Node.js yuklu degil. https://nodejs.org adresinden LTS surumunu kurun. & pause & exit /b 1)

rem --- Uygun JDK (17-21) ara; Java 25 gibi yeni surumler Gradle'i bozuyor ---
set "JDKHOME="
for /f "usebackq delims=" %%i in (`node scripts\find-jdk.js`) do set "JDKHOME=%%i"
if not defined JDKHOME (
  echo Uygun JDK bulunamadi. JDK 17 kuruluyor ^(winget^)...
  winget install -e --id EclipseAdoptium.Temurin.17.JDK --accept-source-agreements --accept-package-agreements
  for /f "usebackq delims=" %%i in (`node scripts\find-jdk.js`) do set "JDKHOME=%%i"
)
if not defined JDKHOME (
  echo HATA: JDK 17 bulunamadi ve otomatik kurulamadi.
  echo Su adresten Temurin JDK 17 kurun: https://adoptium.net/temurin/releases/?version=17
  echo Kurduktan sonra bu dosyayi yeniden calistirin.
  pause & exit /b 1
)
set "JAVA_HOME=%JDKHOME%"
set "PATH=%JAVA_HOME%\bin;%PATH%"
echo Kullanilacak JDK: %JAVA_HOME%
"%JAVA_HOME%\bin\java.exe" -version

if not exist node_modules (
  echo [1/5] npm install...
  call npm install || (echo HATA: npm install basarisiz. & pause & exit /b 1)
) else echo [1/5] node_modules hazir.
echo [2/5] www hazirlaniyor...
call node scripts\prepare-www.js || (pause & exit /b 1)
if not exist android (
  echo [3/5] Android projesi ekleniyor...
  call npx cap add android || (echo HATA: cap add android basarisiz. & pause & exit /b 1)
) else echo [3/5] android klasoru hazir.
call node scripts\patch-android.js || (pause & exit /b 1)
echo [4/5] Senkronizasyon...
call npx cap sync android || (pause & exit /b 1)
echo [5/5] APK derleniyor (ilk seferde Gradle indirir, birkac dakika surebilir)...
cd android
call gradlew.bat --stop >nul 2>nul
call gradlew.bat assembleDebug || (echo HATA: Gradle derlemesi basarisiz. Ekrandaki ilk kirmizi hatayi gonderin. & cd .. & pause & exit /b 1)
cd ..
copy /Y android\app\build\outputs\apk\debug\app-debug.apk DemirFilo.apk >nul
echo.
echo TAMAM! APK: %cd%\DemirFilo.apk
echo Telefona kopyalayip kurun (Bilinmeyen kaynaklara izin vermeniz gerekir).
pause

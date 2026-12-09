#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
echo "=== DEMİR FİLO - Android APK oluşturucu ==="
command -v node >/dev/null || { echo "HATA: Node.js yüklü değil."; exit 1; }
[ -d node_modules ] || npm install
node scripts/prepare-www.js
[ -d android ] || npx cap add android
node scripts/patch-android.js
npx cap sync android
(cd android && ./gradlew assembleDebug)
cp android/app/build/outputs/apk/debug/app-debug.apk DemirFilo.apk
echo "TAMAM! APK: $(pwd)/DemirFilo.apk"

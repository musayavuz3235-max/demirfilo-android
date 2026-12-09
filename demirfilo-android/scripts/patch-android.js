// "npx cap add android" sonrası: yatay kilit, tam ekran, ekran açık kalsın, SDK yolu
const fs = require('fs');
const path = require('path');
const os = require('os');
const root = path.join(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf8'));
const pkg = cfg.appId;
const andr = path.join(root, 'android');
if (!fs.existsSync(andr)) { console.error('HATA: android/ klasörü yok. Önce "npx cap add android".'); process.exit(1); }

// 1) Manifest: yatay (sensör) kilit
const mf = path.join(andr, 'app', 'src', 'main', 'AndroidManifest.xml');
let m = fs.readFileSync(mf, 'utf8');
if (!m.includes('android:screenOrientation')) {
  m = m.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"');
  fs.writeFileSync(mf, m);
  console.log('Manifest: sensorLandscape eklendi.');
}

// 2) MainActivity: tam ekran (immersive), ekran açık, çentik alanı
const dir = path.join(andr, 'app', 'src', 'main', 'java', ...pkg.split('.'));
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'MainActivity.java'), `package ${pkg};

import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            getWindow().getAttributes().layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        }
        hideBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    private void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_FULLSCREEN
            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }
}
`);
console.log('MainActivity.java yazıldı (' + pkg + ').');

// 3) local.properties: Android SDK yolu
const lp = path.join(andr, 'local.properties');
if (!fs.existsSync(lp)) {
  const cands = [process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT,
    process.platform === 'win32' ? path.join(process.env.LOCALAPPDATA || '', 'Android', 'Sdk') : null,
    process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Android', 'sdk') : null,
    path.join(os.homedir(), 'Android', 'Sdk')].filter(Boolean);
  const sdk = cands.find(p => fs.existsSync(p));
  if (sdk) { fs.writeFileSync(lp, 'sdk.dir=' + sdk.replace(/\\/g, '\\\\').replace(/:/g, '\\:') + '\n'); console.log('SDK yolu: ' + sdk); }
  else console.warn('UYARI: Android SDK bulunamadı. Android Studio kurun veya ANDROID_HOME ayarlayın.');
}

// 3) Gradle: JDK 17-21 ile uyumlu surum + Gradle'in kullanacagi JDK'yi sabitle
const wp = path.join(andr, 'gradle', 'wrapper', 'gradle-wrapper.properties');
if (fs.existsSync(wp)) {
  let w = fs.readFileSync(wp, 'utf8');
  const w2 = w.replace(/gradle-[\d.]+-(bin|all)\.zip/, 'gradle-8.7-bin.zip');
  if (w2 !== w) { fs.writeFileSync(wp, w2); console.log('Gradle wrapper: 8.7 olarak ayarlandi.'); }
}
const gp = path.join(andr, 'gradle.properties');
if (fs.existsSync(gp) && process.env.JAVA_HOME) {
  let g = fs.readFileSync(gp, 'utf8').split(/\r?\n/).filter(l => !l.startsWith('org.gradle.java.home='));
  g.push('org.gradle.java.home=' + process.env.JAVA_HOME.replace(/\\/g, '/'));
  fs.writeFileSync(gp, g.join('\n') + '\n');
  console.log('gradle.properties: JDK sabitlendi -> ' + process.env.JAVA_HOME);
}

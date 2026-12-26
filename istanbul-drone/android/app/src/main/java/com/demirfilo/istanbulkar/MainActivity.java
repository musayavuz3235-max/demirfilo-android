package com.demirfilo.istanbulkar;

import android.Manifest;
import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import android.view.DisplayCutout;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.Collections;
import java.util.Locale;

/** Oyunu tam ekran bir WebView içinde, uygulamanın kendi dosyalarından çalıştırır. */
public class MainActivity extends Activity {
    private static final String TAG = "IstanbulKar";
    /** Google'ın uygulama içi dosyalar için ayırdığı adres; internete çıkmaz. */
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";

    private WebView web;
    private String insetsJs = "";

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }
        openGame();
        hideBars();
    }

    private void openGame() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(14, 32, 48));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setOnLongClickListener(v -> true); // uzun basınca metin seçme menüsü açılmasın
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true); // gezi defteri ve rekorlar
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                Log.d(TAG, m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
                return true;
            }
        });
        web.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 28) {
                DisplayCutout c = in.getDisplayCutout();
                float d = getResources().getDisplayMetrics().density;
                insetsJs = c == null ? cutoutJs(0, 0, 0, 0)
                        : cutoutJs(c.getSafeInsetLeft() / d, c.getSafeInsetTop() / d, c.getSafeInsetRight() / d, c.getSafeInsetBottom() / d);
                web.evaluateJavascript(insetsJs, null);
            }
            return v.onApplyWindowInsets(in);
        });
        setContentView(web);
        web.loadUrl(START);
    }

    /** Kamera deliğinin payını sayfadaki CSS değişkenlerine yazar. */
    private static String cutoutJs(float l, float t, float r, float b) {
        return String.format(Locale.US,
                "(function(s){s.setProperty('--cl','%.1fpx');s.setProperty('--ct','%.1fpx');s.setProperty('--cr','%.1fpx');s.setProperty('--cb','%.1fpx');})(document.documentElement.style)",
                l, t, r, b);
    }

    private class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest rq) {
            Uri u = rq.getUrl();
            String p = u.getPath();
            if (HOST.equals(u.getHost()) && p != null && !p.contains("..")) {
                if (p.equals("/")) p = "/index.html";
                try {
                    return new WebResourceResponse(mime(p), p.endsWith(".html") || p.endsWith(".js") || p.endsWith(".css") || p.endsWith(".json") ? "utf-8" : null,
                            200, "OK", Collections.singletonMap("Cache-Control", "no-cache"), getAssets().open("www" + p));
                } catch (IOException e) {
                    Log.w(TAG, "dosya yok: " + p);
                }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                    Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest rq) {
            return !HOST.equals(rq.getUrl().getHost()); // oyun dışına gezinme yok
        }

        @Override
        public void onPageFinished(WebView v, String url) {
            if (!insetsJs.isEmpty()) v.evaluateJavascript(insetsJs, null);
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            // Bellek azalınca sistem oyun sürecini kapatabilir: uygulama çökmesin, oyun yeniden açılsın
            Log.w(TAG, "oyun süreci kapandı, yeniden açılıyor");
            openGame();
            v.destroy();
            return true;
        }
    }

    private static String mime(String p) {
        switch (p.substring(p.lastIndexOf('.') + 1)) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "json": return "application/json";
            case "webp": return "image/webp";
            case "png": return "image/png";
            case "woff2": return "font/woff2";
            default: return "application/octet-stream";
        }
    }

    /** Oyunun window.Android üzerinden çağırdığı işlevler (ayrı bir iş parçacığında çalışır). */
    private class Bridge {
        @JavascriptInterface
        public void tick() {
            runOnUiThread(() -> getWindow().getDecorView().performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY));
        }

        @JavascriptInterface
        public boolean savePhoto(String dataUrl, String name) {
            int k = dataUrl == null ? -1 : dataUrl.indexOf("base64,");
            if (k < 0) return false;
            if (Build.VERSION.SDK_INT < 29 && checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, 1));
                return false; // izin verilince Kaydet'e yeniden basılır
            }
            ContentResolver r = getContentResolver();
            Uri item = null;
            try {
                byte[] jpg = Base64.decode(dataUrl.substring(k + 7), Base64.DEFAULT);
                ContentValues v = new ContentValues();
                v.put(MediaStore.Images.Media.DISPLAY_NAME, name);
                v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
                v.put(MediaStore.Images.Media.DATE_TAKEN, System.currentTimeMillis());
                if (Build.VERSION.SDK_INT >= 29) {
                    v.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/IstanbulKarUcusu");
                    v.put(MediaStore.Images.Media.IS_PENDING, 1);
                }
                item = r.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                if (item == null) return false;
                try (OutputStream o = r.openOutputStream(item)) {
                    if (o == null) throw new IOException("dosya açılamadı");
                    o.write(jpg);
                }
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues done = new ContentValues();
                    done.put(MediaStore.Images.Media.IS_PENDING, 0);
                    r.update(item, done, null, null);
                }
                return true;
            } catch (IOException | RuntimeException e) {
                Log.e(TAG, "fotoğraf kaydedilemedi", e);
                if (item != null) r.delete(item, null, null);
                return false;
            }
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.app&&app.back&&app.back())", v -> {
            if (!"true".equals(v)) finish();
        });
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        hideBars();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) hideBars();
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }
}

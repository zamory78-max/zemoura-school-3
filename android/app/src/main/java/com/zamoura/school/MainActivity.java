package com.zamoura.school;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

import java.util.Locale;

/** زمورة سكول — غلاف أندرويد يعرض التطبيق من الأصول ويربط النطق بمحرّك TextToSpeech في الهاتف. */
public class MainActivity extends Activity {
    private static final String START_URL = "https://appassets.androidplatform.net/assets/www/index.html";
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        tts = new TextToSpeech(this, status -> {
            ttsReady = (status == TextToSpeech.SUCCESS);
            if (ttsReady) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { callback(id, "done"); }
                    @Override public void onError(String id) { callback(id, "err"); }
                    @Override public void onStop(String id, boolean interrupted) { callback(id, "stop"); }
                });
            }
        });

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if ("appassets.androidplatform.net".equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });
        web.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        setContentView(web);
        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(START_URL);
    }

    private void callback(final String id, final String state) {
        runOnUiThread(() -> web.evaluateJavascript("window.__ttsCb&&window.__ttsCb('" + id + "','" + state + "')", null));
    }

    private Locale localeFor(String lang) {
        if ("ar".equals(lang)) return new Locale("ar");
        if ("fr".equals(lang)) return Locale.FRANCE;
        if ("en".equals(lang)) return Locale.UK;
        return Locale.getDefault();
    }

    private boolean available(String lang) {
        if (!ttsReady) return false;
        int r = tts.isLanguageAvailable(localeFor(lang));
        if (r < TextToSpeech.LANG_AVAILABLE && "en".equals(lang)) r = tts.isLanguageAvailable(Locale.US);
        return r >= TextToSpeech.LANG_AVAILABLE;
    }

    private class TtsBridge {
        @JavascriptInterface
        public boolean hasLang(String lang) { return available(lang); }

        @JavascriptInterface
        public void speak(String text, String lang, float rate, String id) {
            if (!ttsReady) { callback(id, "err"); return; }
            Locale loc = localeFor(lang);
            int r = tts.setLanguage(loc);
            if (r < TextToSpeech.LANG_AVAILABLE && "en".equals(lang)) tts.setLanguage(Locale.US);
            tts.setSpeechRate(Math.max(0.4f, Math.min(1.6f, rate)));
            tts.setPitch(1.05f);
            Bundle params = new Bundle();
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, id);
        }

        @JavascriptInterface
        public void stop() { if (ttsReady) tts.stop(); }

        @JavascriptInterface
        public void openSettings(String lang) {
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                    startActivity(i);
                } catch (Exception e) {
                    try { startActivity(new Intent("com.android.settings.TTS_SETTINGS")); } catch (Exception ignored) { }
                }
            });
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.appBack&&window.appBack())?'1':'0'", v -> {
            if (v == null || !v.contains("1")) MainActivity.super.onBackPressed();
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (ttsReady) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}

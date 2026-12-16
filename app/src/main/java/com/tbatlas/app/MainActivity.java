package com.tbatlas.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.res.AssetManager;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class MainActivity extends Activity {

    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + APP_HOST + "/index.html";
    private static final int DARK_BG_COLOR = Color.parseColor("#0B1120");
    private WebView webView;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private File mediaCacheDir;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        setTheme(R.style.AppTheme);
        super.onCreate(savedInstanceState);

        mediaCacheDir = new File(getFilesDir(), "atlas_media_cache");
        if (!mediaCacheDir.exists()) {
            //noinspection ResultOfMethodCallIgnored
            mediaCacheDir.mkdirs();
        }

        initTextToSpeech();

        getWindow().setBackgroundDrawable(new ColorDrawable(DARK_BG_COLOR));
        getWindow().getDecorView().setBackgroundColor(DARK_BG_COLOR);

        FrameLayout rootContainer = new FrameLayout(this);
        rootContainer.setBackgroundColor(DARK_BG_COLOR);
        rootContainer.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        webView = new WebView(this);
        webView.setBackgroundColor(DARK_BG_COLOR);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setGeolocationEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMediaPlaybackRequiresUserGesture(false);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            webView.setForceDarkAllowed(false);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            settings.setAlgorithmicDarkeningAllowed(false);
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            setLegacyForceDarkOff(settings);
        }

        webView.addJavascriptInterface(new AndroidTtsBridge(), "AndroidTTS");

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(
                    String origin,
                    GeolocationPermissions.Callback callback
            ) {
                callback.invoke(origin, true, false);
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(
                    WebView view,
                    WebResourceRequest request
            ) {
                Uri uri = request.getUrl();
                if (uri == null) {
                    return null;
                }
                String host = uri.getHost();
                if (APP_HOST.equalsIgnoreCase(host)) {
                    if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
                        return buildCorsPreflightResponse();
                    }
                    return serveFromAssets(uri.getPath(), request.getRequestHeaders());
                }
                if (host != null && (host.endsWith("wikimedia.org") || host.endsWith("wikipedia.org"))) {
                    if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
                        return buildCorsPreflightResponse();
                    }
                    return serveAndCacheWikimediaMedia(uri.toString());
                }
                return null;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                return uri == null || !APP_HOST.equalsIgnoreCase(uri.getHost());
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                view.setBackgroundColor(DARK_BG_COLOR);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                view.setBackgroundColor(DARK_BG_COLOR);
            }

            @Override
            public void onReceivedError(
                    WebView view,
                    WebResourceRequest request,
                    WebResourceError error
            ) {
                if (request != null && request.isForMainFrame()) {
                    loadDarkFallback(view);
                }
            }

            @SuppressLint("NewApi")
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                if (view != null) {
                    view.loadUrl(START_URL);
                }
                return true;
            }
        });

        rootContainer.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        setContentView(rootContainer);

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(START_URL);
        }
    }

    private void initTextToSpeech() {
        try {
            tts = new TextToSpeech(this, status -> {
                if (status == TextToSpeech.SUCCESS && tts != null) {
                    ttsReady = true;
                    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                        @Override
                        public void onStart(String utteranceId) {
                            // no-op
                        }

                        @Override
                        public void onDone(String utteranceId) {
                            notifyTtsJs(utteranceId);
                        }

                        @Override
                        @Deprecated
                        public void onError(String utteranceId) {
                            notifyTtsJs(utteranceId);
                        }

                        @Override
                        public void onError(String utteranceId, int errorCode) {
                            notifyTtsJs(utteranceId);
                        }
                    });
                }
            });
        } catch (Throwable ignored) {
            ttsReady = false;
        }
    }

    private void notifyTtsJs(String utteranceId) {
        if (webView == null || utteranceId == null) {
            return;
        }
        final String js = "window.__atlasAndroidTtsDone && window.__atlasAndroidTtsDone("
                + JSONObject.quote(utteranceId) + ");";
        webView.post(() -> {
            if (webView != null) {
                webView.evaluateJavascript(js, null);
            }
        });
    }

    private class AndroidTtsBridge {
        @JavascriptInterface
        public boolean isAvailable() {
            return ttsReady && tts != null;
        }

        @JavascriptInterface
        public void speak(String text, String langTag, String utteranceId) {
            if (!ttsReady || tts == null || text == null || text.trim().isEmpty()) {
                notifyTtsJs(utteranceId);
                return;
            }
            try {
                Locale targetLocale = "ar".equalsIgnoreCase(langTag) || (langTag != null && langTag.startsWith("ar"))
                        ? new Locale("ar")
                        : Locale.US;
                int res = tts.setLanguage(targetLocale);
                if (res == TextToSpeech.LANG_MISSING_DATA || res == TextToSpeech.LANG_NOT_SUPPORTED) {
                    tts.setLanguage(Locale.getDefault());
                }
                tts.setSpeechRate("ar".equalsIgnoreCase(langTag) ? 0.96f : 1.0f);
                Bundle params = new Bundle();
                params.putString(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, utteranceId);
                int status = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, utteranceId);
                if (status != TextToSpeech.SUCCESS) {
                    notifyTtsJs(utteranceId);
                }
            } catch (Throwable ignored) {
                notifyTtsJs(utteranceId);
            }
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) {
                try {
                    tts.stop();
                } catch (Throwable ignored) {
                    // ignore
                }
            }
        }
    }

    private WebResourceResponse buildCorsPreflightResponse() {
        Map<String, String> corsHeaders = new HashMap<>();
        corsHeaders.put("Access-Control-Allow-Origin", "*");
        corsHeaders.put("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
        corsHeaders.put("Access-Control-Allow-Headers", "*");
        corsHeaders.put("Cache-Control", "no-store");
        return new WebResourceResponse(
                "text/plain",
                "UTF-8",
                204,
                "No Content",
                corsHeaders,
                new ByteArrayInputStream(new byte[0])
        );
    }

    private WebResourceResponse serveAndCacheWikimediaMedia(String urlString) {
        String key = sha256Hex(urlString);
        File cachedFile = new File(mediaCacheDir, key + ".bin");
        File mimeFile = new File(mediaCacheDir, key + ".mime");

        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", "*");
        headers.put("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
        headers.put("Cache-Control", "public, max-age=15552000");

        if (cachedFile.exists() && cachedFile.length() > 0) {
            try {
                String cachedMime = readSmallText(mimeFile);
                if (cachedMime == null || cachedMime.isEmpty()) {
                    cachedMime = guessImageMimeFromUrl(urlString);
                }
                return new WebResourceResponse(
                        cachedMime,
                        null,
                        200,
                        "OK",
                        headers,
                        new FileInputStream(cachedFile)
                );
            } catch (IOException ignored) {
                // Fall through to network fetch
            }
        }

        HttpURLConnection conn = null;
        try {
            String currentUrl = urlString;
            for (int redirects = 0; redirects < 4; redirects++) {
                URL url = new URL(currentUrl);
                conn = (HttpURLConnection) url.openConnection();
                conn.setInstanceFollowRedirects(false);
                conn.setConnectTimeout(12000);
                conn.setReadTimeout(15000);
                conn.setRequestMethod("GET");
                conn.setRequestProperty("User-Agent", "CivilizationsAtlasAndroid/1.0 (https://tbatlas.app)");
                conn.setRequestProperty("Accept", "image/webp,image/jpeg,image/png,image/*,*/*;q=0.8");

                int code = conn.getResponseCode();
                if (code == HttpURLConnection.HTTP_MOVED_PERM
                        || code == HttpURLConnection.HTTP_MOVED_TEMP
                        || code == HttpURLConnection.HTTP_SEE_OTHER
                        || code == 307
                        || code == 308) {
                    String location = conn.getHeaderField("Location");
                    conn.disconnect();
                    if (location == null || location.isEmpty()) {
                        break;
                    }
                    currentUrl = new URL(url, location).toString();
                    continue;
                }

                if (code == HttpURLConnection.HTTP_OK) {
                    String contentType = conn.getContentType();
                    if (contentType != null && contentType.contains(";")) {
                        contentType = contentType.substring(0, contentType.indexOf(';')).trim();
                    }
                    if (contentType == null || !contentType.toLowerCase(Locale.ROOT).startsWith("image/")) {
                        conn.disconnect();
                        break;
                    }

                    File tmpFile = new File(mediaCacheDir, key + ".tmp");
                    try (InputStream in = conn.getInputStream();
                         FileOutputStream out = new FileOutputStream(tmpFile)) {
                        byte[] buf = new byte[16384];
                        int n;
                        while ((n = in.read(buf)) != -1) {
                            out.write(buf, 0, n);
                        }
                        out.flush();
                    }
                    conn.disconnect();

                    if (tmpFile.length() > 0) {
                        writeSmallText(mimeFile, contentType);
                        if (cachedFile.exists()) {
                            //noinspection ResultOfMethodCallIgnored
                            cachedFile.delete();
                        }
                        //noinspection ResultOfMethodCallIgnored
                        tmpFile.renameTo(cachedFile);
                        return new WebResourceResponse(
                                contentType,
                                null,
                                200,
                                "OK",
                                headers,
                                new FileInputStream(cachedFile)
                        );
                    }
                } else {
                    conn.disconnect();
                }
                break;
            }
        } catch (Throwable ignored) {
            if (conn != null) {
                try {
                    conn.disconnect();
                } catch (Throwable ignored2) {
                    // ignore
                }
            }
        }

        return new WebResourceResponse(
                "text/plain",
                "UTF-8",
                404,
                "Media Unavailable",
                headers,
                new ByteArrayInputStream(new byte[0])
        );
    }

    private String sha256Hex(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(digest.length * 2);
            for (byte b : digest) {
                sb.append(Character.forDigit((b >> 4) & 0xF, 16));
                sb.append(Character.forDigit(b & 0xF, 16));
            }
            return sb.toString();
        } catch (Throwable e) {
            return String.valueOf(input.hashCode());
        }
    }

    private String guessImageMimeFromUrl(String url) {
        String lower = url.toLowerCase(Locale.ROOT);
        if (lower.contains(".png")) return "image/png";
        if (lower.contains(".webp")) return "image/webp";
        return "image/jpeg";
    }

    private String readSmallText(File file) {
        if (!file.exists()) return null;
        try (FileInputStream in = new FileInputStream(file)) {
            byte[] data = new byte[(int) Math.min(file.length(), 128)];
            int len = in.read(data);
            return len > 0 ? new String(data, 0, len, StandardCharsets.UTF_8).trim() : null;
        } catch (IOException ignored) {
            return null;
        }
    }

    private void writeSmallText(File file, String value) {
        try (FileOutputStream out = new FileOutputStream(file)) {
            out.write(value.getBytes(StandardCharsets.UTF_8));
        } catch (IOException ignored) {
            // ignore
        }
    }

    private void loadDarkFallback(WebView view) {
        String html = "<!doctype html><html dir=\"rtl\" lang=\"ar\"><head><meta charset=\"utf-8\">"
                + "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
                + "<style>html,body{margin:0;height:100%;background:#0b1120;color:#f1f5f9;"
                + "display:flex;align-items:center;justify-content:center;font-family:sans-serif;}"
                + "button{background:#14b8a6;color:#020617;border:0;border-radius:12px;"
                + "padding:12px 24px;font-size:15px;font-weight:700;}</style></head>"
                + "<body><button onclick=\"location.replace('" + START_URL + "')\">إعادة فتح الأطلس</button>"
                + "</body></html>";
        view.loadDataWithBaseURL(
                START_URL,
                html,
                "text/html",
                StandardCharsets.UTF_8.name(),
                null
        );
    }

    private WebResourceResponse serveFromAssets(String rawPath, Map<String, String> reqHeaders) {
        String cleanPath = (rawPath == null || rawPath.isEmpty() || "/".equals(rawPath))
                ? "index.html"
                : rawPath.replaceFirst("^/+", "");

        AssetManager assets = getAssets();
        InputStream stream = openAssetOrNull(assets, "www/" + cleanPath);
        String resolvedPath = cleanPath;

        if (stream == null && !cleanPath.contains(".")) {
            stream = openAssetOrNull(assets, "www/index.html");
            resolvedPath = "index.html";
        }

        if (stream == null) {
            return new WebResourceResponse(
                    "text/plain",
                    "UTF-8",
                    404,
                    "Not Found",
                    null,
                    new ByteArrayInputStream(new byte[0])
            );
        }

        String mimeType = guessMimeType(resolvedPath);
        boolean isBinary = !mimeType.startsWith("text/")
                && !mimeType.equals("application/javascript")
                && !mimeType.equals("application/json")
                && !mimeType.equals("image/svg+xml");

        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", "*");
        headers.put("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
        headers.put("Accept-Ranges", "bytes");
        headers.put("Cache-Control", mimeType.startsWith("video/") || mimeType.startsWith("image/")
                ? "public, max-age=15552000"
                : "no-store, no-cache, must-revalidate");

        String rangeHeader = null;
        if (reqHeaders != null) {
            for (Map.Entry<String, String> e : reqHeaders.entrySet()) {
                if ("range".equalsIgnoreCase(e.getKey())) {
                    rangeHeader = e.getValue();
                    break;
                }
            }
        }

        if (rangeHeader != null && rangeHeader.toLowerCase(Locale.ROOT).startsWith("bytes=")) {
            try {
                byte[] allBytes = readAllBytes(stream);
                int total = allBytes.length;
                String spec = rangeHeader.substring(6).trim();
                int dash = spec.indexOf('-');
                int start = dash > 0 ? Integer.parseInt(spec.substring(0, dash).trim()) : 0;
                int end = (dash >= 0 && dash + 1 < spec.length())
                        ? Integer.parseInt(spec.substring(dash + 1).trim())
                        : total - 1;
                start = Math.max(0, Math.min(start, total - 1));
                end = Math.max(start, Math.min(end, total - 1));
                int sliceLen = (end - start) + 1;

                headers.put("Content-Range", "bytes " + start + "-" + end + "/" + total);
                headers.put("Content-Length", String.valueOf(sliceLen));
                return new WebResourceResponse(
                        mimeType,
                        isBinary ? null : "UTF-8",
                        206,
                        "Partial Content",
                        headers,
                        new ByteArrayInputStream(allBytes, start, sliceLen)
                );
            } catch (Throwable ignored) {
                try {
                    stream.close();
                } catch (IOException ignored2) {
                    // ignore
                }
                stream = openAssetOrNull(assets, "www/" + resolvedPath);
                if (stream == null) {
                    return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
                }
            }
        }

        return new WebResourceResponse(
                mimeType,
                isBinary ? null : "UTF-8",
                200,
                "OK",
                headers,
                stream
        );
    }

    private byte[] readAllBytes(InputStream in) throws IOException {
        try (InputStream source = in; java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream()) {
            byte[] chunk = new byte[16384];
            int n;
            while ((n = source.read(chunk)) != -1) {
                buffer.write(chunk, 0, n);
            }
            return buffer.toByteArray();
        }
    }

    private InputStream openAssetOrNull(AssetManager assets, String path) {
        try {
            return assets.open(path);
        } catch (IOException ignored) {
            return null;
        }
    }

    private String guessMimeType(String path) {
        String lower = path.toLowerCase(Locale.ROOT);
        if (lower.endsWith(".html")) return "text/html";
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".json") || lower.endsWith(".webmanifest")) return "application/json";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".mp4")) return "video/mp4";
        if (lower.endsWith(".webm")) return "video/webm";
        if (lower.endsWith(".ico")) return "image/x-icon";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".woff")) return "font/woff";
        if (lower.endsWith(".ttf")) return "font/ttf";
        return "application/octet-stream";
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) {
            webView.saveState(outState);
        }
    }

    @SuppressWarnings("deprecation")
    private void setLegacyForceDarkOff(WebSettings settings) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            settings.setForceDark(WebSettings.FORCE_DARK_OFF);
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Throwable ignored) {
                // ignore
            }
            tts = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}

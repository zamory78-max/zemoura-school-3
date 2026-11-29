# زمورة سكول 3

تطبيق تعليميّ لتلاميذ **التعليم الثانوي** في الجزائر (السنة الأولى ثانوي بجذعيها، والسنتان الثانية والثالثة تُضافان تباعاً): دروس مبسّطة، تمارين، ألعاب، وقراءة صوتيّة.

- `web/` — التطبيق (HTML/JS).
- `android/` — غلاف أندرويد (WebView).
- كلّ دفع إلى `main` يبني `zamoura-school-3.apk` وينشره في الإصدار `latest`.

الأسرار المطلوبة (Settings → Secrets → Actions): `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`، و`DOWNLOADS_TOKEN` (اختياري) لنشر الملف في apps-downloads.

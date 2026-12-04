# ফাইল ডক স্ক্যানার (File Doc Scanner)

ক্যামেরায় কাগজ স্ক্যান করুন, পাতা সোজা ও পরিষ্কার করুন, PDF বানিয়ে শেয়ার করুন। কোনো লাইসেন্স ফি, সাবস্ক্রিপশন বা লগইন নেই। UI-তে FileBox ব্র্যান্ডের লাল `#C8021C` ও সবুজ `#006B3F`।

> কোন ফিচার সত্যিই কাজ করে আর কোনটা শুধু UI, তা `docs/FEATURES.md` ফাইলে আছে। লাইভে দেওয়ার আগে সেটা পড়ে নিন।

## ফোল্ডার কাঠামো
```
www/                 ← পুরো অ্যাপ (এটাই লাইভ হয়)
  index.html         ← সব স্ক্রিনের মার্কআপ
  style.css          ← ব্র্যান্ড টোকেন ও সব স্টাইল
  app.js             ← সব লজিক (একটাই ফাইল)
  manifest.webmanifest, sw.js, icons/   ← PWA (ফোনে ইনস্টল ও অফলাইন)
tools/inline.py      ← www/ থেকে একটিমাত্র HTML বানায় (dist/)
docs/FEATURES.md     ← ফিচারের অবস্থা
capacitor.config.json, package.json     ← Android APK বানানোর জন্য
.github/workflows/
  pages.yml          ← push করলে স্বয়ংক্রিয়ভাবে লাইভ (GitHub Pages)
  android-apk.yml    ← হাতে চালিয়ে ডিবাগ APK বানানো
```

### `app.js`-এর ভেতরে কোথায় কী (খুঁজতে `/* ---------- … ---------- */` কমেন্ট দেখুন)
| অংশ | কাজ |
|---|---|
| `i18n` (`L()`, `tr()`) | বাংলা/ইংরেজি পরিবর্তন |
| `camera screen`, `camStart`, `grabFrame` | আসল ক্যামেরা |
| `import` (`fromFiles`) | গ্যালারি/ফাইল থেকে এক বা একাধিক ছবি |
| `edge detection` (`detectQuad`, `warp`) | কিনারা শনাক্ত ও পার্সপেক্টিভ সোজা |
| `filters` (`apply`) | পিক্সেল ফিল্টার |
| `editor` | ঘোরানো, ক্রপ, সাইন, মুছুন, পাতা |
| `permanent storage` (`DB`, `persist`, `loadDocs`) | IndexedDB সেভ |
| `PDF writer` (`pdfFromCanvases`), `shareDoc` | PDF তৈরি, ডাউনলোড, শেয়ার |
| `SECT`, `PG`, `runTool` | টুলস পেজ (বেশিরভাগ এখনো UI) |

## চালিয়ে দেখা (কম্পিউটারে)
```bash
npm run serve        # অথবা: python3 -m http.server 8080 --directory www
# ব্রাউজারে http://localhost:8080 খুলুন
```
`localhost` ছাড়া অন্য ঠিকানায় ক্যামেরা চলতে **HTTPS** লাগে।

## লাইভ করা: ধাপে ধাপে

### ১) ওয়েব অ্যাপ (সবচেয়ে সহজ, ফ্রি)
1. GitHub-এ নতুন repo বানিয়ে এই ফোল্ডারের সব ফাইল `main` ব্রাঞ্চে push করুন।
2. Repo → **Settings → Pages → Source: GitHub Actions**।
3. push করলেই `pages.yml` চলবে, কিছুক্ষণ পর `https://<ইউজারনেম>.github.io/<repo>/` এ লাইভ।
4. ফোনের Chrome-এ খুলে মেনু থেকে **Add to Home screen** দিলে অ্যাপের মতো ইনস্টল হবে।
5. নতুন সংস্করণ দিলে `www/sw.js`-এর `VERSION` (যেমন `fds-v2`) বদলে দিন, না হলে পুরনো ক্যাশ চলতে পারে।

### ২) Android APK
**GitHub-এ (কম্পিউটার ছাড়া):** Actions → **Build Android APK** → Run workflow → শেষে `file-doc-scanner-debug-apk` ডাউনলোড করে ফোনে ইনস্টল করুন।

**নিজের কম্পিউটারে:** Node 20, Java 17 ও Android Studio লাগবে।
```bash
npm install
npx cap add android
# android/app/src/main/AndroidManifest.xml এ যোগ করুন:
#   <uses-permission android:name="android.permission.CAMERA" />
npx cap sync android
npx cap open android      # Android Studio -> Build -> Build APK(s)
```
APK কাজ করছে কি না আগে আসল ফোনে যাচাই করুন (ক্যামেরা, সেভ, PDF শেয়ার)। এই workflow আমি এখনো চালিয়ে দেখিনি।

### ৩) Play Store
- Google Play Developer অ্যাকাউন্ট (এককালীন $25), সাইন করা **AAB** (Android Studio → Generate Signed Bundle), আইকন, স্ক্রিনশট ও প্রাইভেসি পলিসি লাগবে।
- প্রাইভেসি পলিসিতে লিখুন: ফাইল শুধু ফোনেই থাকে, সার্ভারে যায় না (বর্তমান কোড সত্যিই তাই করে)।
- সাইনিং কী (keystore) সুরক্ষিত রাখুন, হারালে আপডেট দেওয়া যাবে না।

## একটিমাত্র HTML ফাইল দরকার হলে
```bash
python3 tools/inline.py     # dist/file-doc-scanner-single.html
```

## ডেটা কোথায় থাকে
ব্রাউজার/অ্যাপের IndexedDB-তে (`filedocscanner` → `docs`)। প্রতিটি ফাইলে পাতার JPEG, ফিল্টারের নাম ও সইয়ের স্তর থাকে, তাই সেভ করা ফাইল আবার খুলে এডিট করা যায়। ব্রাউজারের "সাইট ডেটা মুছুন" করলে ফাইলও মুছে যায়।

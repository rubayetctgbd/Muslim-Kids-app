# MUSLIM KIDS — Android APK ও Google Play Store (TWA) গাইড

এই প্রজেক্টটি **Full-Stack Express + PWA + Trusted Web Activity (TWA)** মানদণ্ডে **`MUSLIM KIDS` (`com.muslimkids.app`)** এবং লাইভ ডোমেইন **`https://muslimkid.ai.studio/`**-এর জন্য সম্পূর্ণ প্রস্তুত করা হয়েছে।

---

## ১. অ্যাপ কনফিগারেশন (ইতিমধ্যে প্রস্তুত)
- **App Name / Launcher Name / PWA Name:** `MUSLIM KIDS`
- **Android Package Name:** `com.muslimkids.app`
- **Live Website URL:** `https://muslimkid.ai.studio/`
- **Version Name / Code:** `1.0.0` / `1`
- **Icons:** `public/pwa-192x192.png`, `public/pwa-512x512.png`, `public/pwa-maskable-512x512.png` (safe-zone padded), `public/apple-touch-icon.png` (180x180)
- **Splash Screen:** এমেরাল্ড ব্যাকগ্রাউন্ড (`#059669`), লোগো ও `MUSLIM KIDS` নাম
- **PWA Auto-Update:** `skipWaiting`, `clientsClaim`, `NetworkFirst` HTML, এবং `/api/health`, `/api/admin/*`, `/api/tts`, `/api/stories/generate`, `/.well-known/*`-এ `NetworkOnly` চালু আছে—ফলে ওয়েবসাইটে আপডেট দিলে APK ব্যবহারকারীরা স্বয়ংক্রিয়ভাবে নতুন ভার্সন দেখতে পাবেন।

---

## ২. APK তৈরি করার আগে আপনার কম্পিউটারে যা যা করবেন

### ধাপ ১: প্রয়োজনীয় সফটওয়্যার ইনস্টল করুন
- **Node.js** (v18 বা তার নতুন)
- **Java JDK 17** (যাতে `keytool` কমান্ড কাজ করে)
- **Bubblewrap CLI**:
  ```bash
  npm install -g @bubblewrap/cli
  ```

### ধাপ ২: নিরাপদ Signing Key (`android.keystore`) তৈরি করুন
নিরাপত্তার জন্য প্রাইভেট সাইনিং কী ZIP ফাইলে রাখা হয় না। প্রজেক্ট ফোল্ডারের root-এ টার্মিনাল খুলে চালান:
```bash
keytool -genkey -v -keystore android.keystore -alias muslimkids -keyalg RSA -keysize 2048 -validity 10000
```
- পাসওয়ার্ডটি নিরাপদে লিখে রাখুন এবং `android.keystore` ফাইলটির ব্যাকআপ নিন (পরবর্তীতে অ্যাপ আপডেট করতে এটিই লাগবে)।
- **SHA-256 fingerprint** বের করতে চালান:
```bash
keytool -list -v -keystore android.keystore -alias muslimkids
```

### ধাপ ৩: Digital Asset Links (`assetlinks.json`)-এ SHA-256 বসান
ব্রাউজার অ্যাড্রেস বার ছাড়া ফুল-স্ক্রিন TWA চালাতে আপনার আসল SHA-256 fingerprint যুক্ত করুন (কোনো ভুয়া fingerprint ব্যবহার করবেন না):

- **উপায় ক (রেকমেন্ডেড — কোনো রিবিল্ড লাগবে না):** সার্ভারের Secrets / Environment Variables-এ যোগ করুন:
  - `ANDROID_PACKAGE_NAME=com.muslimkids.app`
  - `ANDROID_SHA256_FINGERPRINT=AA:BB:CC:...` (একাধিক হলে কমা দিয়ে আলাদা করুন)
- **উপায় খ (ফাইলে সরাসরি):** `public/.well-known/assetlinks.json` ফাইলের `"sha256_cert_fingerprints": []` অ্যারেতে আপনার আসল fingerprint বসিয়ে পুনরায় বিল্ড ও ডিপ্লয় করুন।

### ধাপ ৪: APK ও Google Play AAB বিল্ড করুন
প্রজেক্ট ফোল্ডারের root-এ (`twa-manifest.json` যেখানে আছে) চালান:
```bash
bubblewrap build
```
সফল হলে তৈরি হবে:
- `app-release-signed.apk` — সরাসরি Android ফোনে ইনস্টল ও টেস্ট করার জন্য
- `app-release-bundle.aab` — Google Play Console-এ আপলোড করার জন্য

### ধাপ ৫: Google Play Console-এ আপলোড
1. Package Name **`com.muslimkids.app`** দিয়ে নতুন অ্যাপ তৈরি করুন।
2. `app-release-bundle.aab` আপলোড করুন।
3. Play Console → **App Integrity → App Signing** থেকে চূড়ান্ত **SHA-256 fingerprint** নিয়ে ধাপ ৩-এ আপডেট করুন।
4. **Privacy Policy URL:** `https://muslimkid.ai.studio/` (অ্যাপের সেটিংসে গোপনীয়তা নীতি যুক্ত আছে)।

---

## ৩. লাইভ Backend যাচাই (খুবই গুরুত্বপূর্ণ)
এই অ্যাপের গল্প, কুইজ, AI নতুন গল্প তৈরি, অডিও ও অ্যাডমিন প্যানেল **`server.js` (Express Backend)** থেকে চলে। শুধু HTML ফাইল নয়, নিচের কমান্ডে লাইভ Node.js সার্ভার চালু রাখুন (অথবা AI Studio Publish চালু রাখুন):
```bash
npm install
npm run build
npm start
```
Environment Secrets হিসেবে সেট রাখুন:
- `GEMINI_API_KEY` (গল্প তৈরি ও অডিওর জন্য)
- `ADMIN_PASSCODE` (অ্যাডমিন লগইনের জন্য)

সার্ভার চালু হলে এই লিংকগুলো পরীক্ষা করুন:
- `https://muslimkid.ai.studio/api/health` → `{ "ok": true, "status": "healthy" }`
- `https://muslimkid.ai.studio/manifest.webmanifest` → `MUSLIM KIDS` manifest JSON
- `https://muslimkid.ai.studio/.well-known/assetlinks.json` → Android Digital Asset Links JSON

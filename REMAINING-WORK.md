# মায়া AI — কাজের অবস্থা (Updated: 30 Dec 2026)

সব phase-এর **code complete** করা হয়েছে। এখন বাকি শুধু device test
আর model file — সেগুলো code দিয়ে হয় না, ফোন/GitHub থেকেই করতে হবে।

---

## ✅ Phase অনুযায়ী যা যা complete

### Phase 1 — ভিত্তি
- ✅ Compose chat UI (Level/XP header, permission button, Groq settings card)
- ✅ Brain connection (HybridBrain)

### Phase 2 — মায়ার হাত (Accessibility)
- ✅ Tap / Text খুঁজে tap / Type / Scroll / Global Home-Back-QuickSettings
- ✅ JSON action planner (Groq + Offline AI দুটোতেই)
- ✅ App launch + verify-retry (Phase 6-তে যোগ)

### Phase 3 — মায়ার চোখ
- ✅ Screenshot (Android 11+ takeScreenshot → Gallery/Pictures/Maya)
- ✅ **ScreenReader:** UI tree দিয়ে স্ক্রিনের লেখা পড়া + ফাঁকা হলে ML Kit OCR fallback
- ✅ **Offline AI:** `OnDeviceLlm` — MediaPipe LLM (Gemma) code সম্পূর্ণ
  ⏳ বাকি শুধু: ফোনে model file রাখা (`Android/data/com.maya/files/gemma.task`, 1–3 GB, 6GB+ RAM)

### Phase 4 — কান ও মুখ
- ✅ বাংলা Voice In (SpeechRecognizer bn-BD) + Voice Out (TTS)
- ✅ **Wake word "মায়া":** app খোলা থাকলে loop + **Foreground Service** (app বন্ধ থাকলেও)
- ✅ **Floating bubble** service (drag করা যায়, tap করলে app খোলে)
- ⏳ বাকি শুধু: আসল ফোনে OEM battery test (Samsung/Xiaomi service মেরে দিতে পারে)

### Phase 5 — অভ্যাস
- ✅ **Schedule:** WorkManager — "10 মিনিট পর WhatsApp খোলো"
- ✅ **Macro:** "ম্যাক্রো সেভ করো সকাল: ...; ..." → "ম্যাক্রো চালাও সকাল"
- ✅ **Auto-reply:** NotificationListener + WhatsApp auto-reply (default **OFF**, শুধু চালু বললেই)

### Phase 6 — স্মার্ট ব্রেইন
- ✅ **Room DB memory:** প্রতিটা সফল command history log
- ✅ **Multi-step:** "X করো তারপর Y করো" — ধাপে ধাপে, প্রতিটা Sensitive ধাপে আলাদা অনুমতি
- ✅ **Verify + retry:** fail হলে আবার চেষ্টা
- ✅ **ব্যবহার থেকে শেখা:** বেশি বলা command-এর হিসাব (habit)
- ✅ **Dynamic lookup:** ইনস্টল করা যেকোনো app label মিলিয়ে খোলা, Contact Book থেকে নাম্বার
- ✅ Groq-এ কথোপকথন memory (শেষ ৬টা exchange)

---

## ⏳ এখনো বাকি (code নয় — test/setup)

| কাজ | কেন বাকি |
|---|---|
| GitHub Actions থেকে APK বানিয়ে ফোনে install test | এখানে Android build-এর memory নেই; GitHub cloud-এ হবে |
| প্রতিটা command আসল ফোনে verify (WhatsApp UI বদলালে fix) | Device ছাড়া সম্ভব নয় |
| Gemma model file ফোনে রাখা | 1–3 GB file, GitHub/APK-তে তোলা যায় না |
| Groq key (ঐচ্ছিক) | groq.com থেকে তোমার নিজের key অ্যাপে বসানো |
| WakeWordService-এর battery exclude | OEM setting থেকে device-এ করে দেখতে হবে |

---

## 📝 Note
- কঠিন/লম্বা কাজ (local build, emulator) করার আগে **permission নেওয়া হবে** (তোমার নিয়ম মতো)।
- APK বানানোর পথ: **GitHub Actions** — repo-তে push → Actions → `maya-ai-debug-apk` download।
- এরপরের ধাপ: ফোনে একবার install করে বলো কোন command-এ আটকায়, ওটা ধরে fix করব।

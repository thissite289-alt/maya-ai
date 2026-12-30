# মায়া AI — Android অ্যাপ (Kotlin সোর্স)

ওয়েবসাইটের সিমুলেটরের হুবহু লজিকে বানানো আসল অ্যাপের সোর্স।
কমান্ড সেন্টারের রুল ইঞ্জিন, পারমিশন মডেল ও লেভেল সিস্টেম — সব এখানে
Kotlin এ বাস্তবায়িত।

## চালানোর ধাপ

### ⭐ GitHub দিয়ে APK বানানো (Android Studio লাগবে না)
1. পুরো project folder-টা GitHub repo-তে push করো (root-এ `.github/workflows/build-apk.yml` আছে)
2. Repo → **Actions** → **Build Maya AI APK** → Run workflow
3. শেষ হলে artifact **`maya-ai-debug-apk`** download করো → ফোনে install করো

### Android Studio দিয়ে (বিকল্প)
1. **Android Studio** (Ladybug বা নতুন) খোলো → `Open` → এই `android-app`
   ফোল্ডার সিলেক্ট করো → Gradle sync শেষ হতে দাও
   (Gradle wrapper এখন package-এই দেওয়া আছে — আলাদা করে বানাতে হবে না)
2. ফোনে **USB Debugging** চালু করে কানেক্ট করো (বা এমুলেটর)
3. **Run ▶** চাপো — অ্যাপ ফোনে ইনস্টল হবে
4. অ্যাপ খুলে **"পারমিশন সেটআপ"** চাপো, তারপর:
   - সেটিংস → Accessibility → **মায়া AI** → চালু করো
   - Overlay (অন্য অ্যাপের ওপর দেখানো) → Allow
   - Notification Access → Allow
5. চ্যাটে কমান্ড দাও: `WhatsApp খোলো`, `Wi-Fi বন্ধ করো`, `স্ক্রিনশট নাও`
   অথবা **🎙️ বলো** চেপে মুখে বলো (বাংলা চিনবে)।

## যা যা এই version-এ fix/complete করা হয়েছে (30 Dec 2026)

| # | কাজ | অবস্থা |
|---|---|---|
| A1 | `strings.xml`, `gradle.properties`, `.gitignore` যোগ | ✅ |
| A2 | Gradle wrapper (8.7) generate করে package-এ দেওয়া | ✅ |
| A3 | App icon (সব density) + Manifest-এ icon | ✅ |
| A4 | Sensitive action-এর **Permission Dialog** (Approve/Cancel) | ✅ |
| A5 | **Voice connect** — mic button, বাংলা STT, TTS জবাব | ✅ |
| A6 | **Screenshot আসলেই তোলে** (Android 11+ takeScreenshot → Gallery/Pictures/Maya) | ✅ |
| A7 | Wi-Fi/Bluetooth toggle — state দেখে ঠিকমতো on/off | ✅ |
| A8 | RuleEngine upgrade — contact fix, WhatsApp chat, TapText, Dial, বেশি app alias | ✅ |
| A9 | Groq key settings UI + **EncryptedSharedPreferences** | ✅ |
| A10 | NotificationListenerService যোগ | ✅ |
| A11 | **Wake word** — “মায়া” বলে ডাকলেই Maya বুঝবে (app খোলা থাকলে) | ✅ |
| A12 | Phase 3: স্ক্রিন পড়া (UI tree + ML Kit OCR) + MediaPipe Offline AI code | ✅* |
| A13 | Phase 4: WakeWord Foreground Service (app বন্ধ থাকলেও ডাক শুনবে) + floating bubble | ✅* |
| A14 | Phase 5: Schedule (WorkManager), Macro save/run, Notification auto-reply (default OFF) | ✅ |
| A15 | Phase 6: Room DB history, multi-step (“তারপর”), verify-retry, ব্যবহার থেকে শেখা, dynamic app/contact | ✅ |

## Groq ফ্রি API (ঐচ্ছিক — জটিল কমান্ডের জন্য)

1. groq.com → Sign Up (GitHub দিয়ে) → API Keys → Create API Key
2. অ্যাপের চ্যাট স্ক্রিনের **"Groq API Key"** card-এ key বসিয়ে **Key সেভ করো** চাপো
   — key encrypted store-এ থাকে, code/GitHub-এ যায় না
3. key না থাকলেও রুল ইঞ্জিনে বেসিক সব কাজ চলবে (API key ছাড়াই Maya চলে)

## কোড ম্যাপ

| ফাইল | কাজ |
|---|---|
| `MainActivity.kt` | চ্যাট UI + permission dialog + voice button + Groq settings |
| `brain/RuleEngine.kt` | AI ছাড়া কিওয়ার্ড ম্যাচিং (বাংলা সাপোর্ট) |
| `brain/HybridBrain.kt` | রুল → অফলাইন AI → Groq ফলব্যাক + পারমিশন/লেভেল গেট |
| `brain/GroqClient.kt` | ফ্রি ক্লাউড API (Llama 3.3 70B), encrypted key store |
| `brain/OnDeviceLlm.kt` | অফলাইন Gemma (MediaPipe) — Phase 3 এ model file দিয়ে connect হবে |
| `engine/MayaAccessibilityService.kt` | ট্যাপ/স্ক্রল/টাইপ/স্ক্রিন পড়া + আসল screenshot |
| `engine/ActionExecutor.kt` | প্ল্যান এক্সিকিউট + যাচাই (Wi-Fi state-fix, WhatsApp chat+send) |
| `engine/MayaNotificationService.kt` | Notification শোনা (সাম্প্রতিক তালিকা রাখে) |
| `security/PermissionHelper.kt` | ৬টি পারমিশন সেটআপ সহায়ক |
| `voice/VoiceIO.kt` | বাংলা STT + TTS |
| `data/MayaMemory.kt` | XP, লেভেল, স্কিল, পরিসংখ্যান |

\* Code complete — আসল ফোনে test + Offline AI-র জন্য model file (1–3 GB) ফোনে রাখা বাকি।

## Phase অনুযায়ী অবস্থা
- **Phase 1–2:** ✅ Chat UI, Brain, Accessibility হাত (tap/type/launch) সম্পূর্ণ
- **Phase 3:** ✅ Screenshot + ScreenReader (tree+OCR) + OnDeviceLlm (MediaPipe code) — model file লাগবে
- **Phase 4:** ✅ Voice (STT/TTS) + Wake word (activity loop + Foreground Service) + Bubble
- **Phase 5:** ✅ WorkManager schedule + Macro + Notification auto-reply
- **Phase 6:** ✅ Room DB memory + multi-step planning + verify-retry + habit learning + dynamic app/contact lookup

## এখনো বাকি (device/test নির্ভর)

- **আসল ফোনে test:** GitHub Actions APK install করে প্রতিটা command Samsung/Xiaomi ইত্যাদিতে verify করা
- **Gemma model file:** ফোনের `Android/data/com.maya/files/gemma.task`-এ রাখা (6GB+ RAM)
- **OEM battery:** WakeWordService-কে battery optimization থেকে exclude করা লাগতে পারে

⚠️ সতর্কতা: শুধু নিজের ফোনে ব্যবহারের জন্য। ব্যাংকিং পাসওয়ার্ড/OTP
ধরনের কাজ মায়া কখনো করবে না — কোডেও সেভাবেই ব্লক করা আছে।

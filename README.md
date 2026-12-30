# মায়া AI — সম্পূর্ণ প্রজেক্ট প্যাকেজ (A to Z) · Fixed Edition

তোমার নিজের ফোনের জন্য ফুল-কন্ট্রোল এআই এজেন্ট "মায়া" — শুরু থেকে শেষ পর্যন্ত সবকিছু এই প্যাকেজে আছে:
আমাদের পুরো কথোপকথন, সম্পূর্ণ প্ল্যান, আসল Android অ্যাপের Kotlin সোর্স কোড, আর এই ওয়েবসাইটের সোর্স।

> **30 Dec 2026 update:** আগের zip check করে পাওয়া সব বাকি কাজ এই edition-এ করা হয়েছে —
> Android build files (wrapper, strings, icon), permission dialog, voice connect,
> আসল screenshot, Wi-Fi fix, RuleEngine upgrade, Groq settings UI, notification service,
> আর website-এর duplicate copy সাফ করা। বিস্তারিত status টেবিল `android-app/README.md`-তে।

## প্যাকেজে যা যা আছে

```
maya-ai-final/
├── README.md                        ← তুমি এখানে আছো
├── docs/
│   ├── 01-conversation-summary.md   ← আমাদের A to Z কথোপকথন ও সব সিদ্ধান্ত
│   └── 02-full-plan.md              ← সম্পূর্ণ প্ল্যান: সম্ভাব্যতা, আর্কিটেকচার,
│                                      API ছাড়া উপায়, পারমিশন মডেল, রোডম্যাপ, FAQ
├── android-app/                     ← আসল Android অ্যাপ (Kotlin সোর্স)
│   ├── README.md                    ← Android Studio তে চালানোর ধাপ + fix status
│   ├── gradlew / gradle wrapper     ← ✅ এবার package-এই দেওয়া আছে
│   └── app/src/main/java/com/maya/  ← brain, engine, voice, security, data
└── website/                         ← প্ল্যান ওয়েবসাইটের সোর্স (React + Vite) — একটাই copy ✅
```

## দ্রুত শুরু

### ১) ওয়েবসাইটটা আবার চালাতে
```bash
cd website
npm install
npm run dev
```

### ২) আসল Android অ্যাপ বানাতে — GitHub দিয়ে (Android Studio লাগবে না) ⭐
1. এই পুরো folder-টা GitHub repo-তে push করো (নিচের ৩ নম্বর ধাপ)
2. Repo → **Actions** tab → **Build Maya AI APK** → Run workflow
3. Build শেষ হলে artifact **`maya-ai-debug-apk`** থেকে APK download করে ফোনে install করো
4. বিস্তারিত: `android-app/README.md` · Workflow file: `.github/workflows/build-apk.yml`

Android Studio দিয়েও বানানো যায় (Open → `android-app` → Run ▶), কিন্তু GitHub Actions-ই সহজ পথ।

### ৩) GitHub এ তুলতে
```bash
git init
git add .
git commit -m "Maya AI — full project A to Z (fixed edition)"
git remote add origin https://github.com/তোমারনাম/maya-ai.git
git push -u origin main
```

## মূল সিদ্ধান্তগুলো (কথোপকথন থেকে)

1. **সম্ভাব্যতা:** প্রায় ৯০% কাজ সম্ভব — Android Accessibility API দিয়েই।
   ব্যাংকিং পাসওয়ার্ড/OTP আর অন্যের ফোন — কখনো না (নিরাপত্তা)।
2. **API key ছাড়াই চলবে:** রুল ইঞ্জিন (আজ থেকে) + অফলাইন AI (MediaPipe/Gemma)
   + চাইলে Groq ফ্রি key। বিস্তারিত `docs/02-full-plan.md` তে।
3. **পারমিশন মডেল:** সেফ কাজ সরাসরি, সেনসিটিভ কাজে (মেসেজ/কল/ডিলিট/টাকা)
   আগে তোমার অনুমোদন, নিষিদ্ধ কাজে সরাসরি প্রত্যাখ্যান।
4. **শেখার মডেল:** লেভেল ১ → ৫, XP জমিয়ে আস্তে আস্তে পুরো ফোন শিখবে।

শুভকামনা! — মায়া টিম (তুমি + AI) 🤝

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2,
  Copy,
  Check,
  KeyRound,
  UserLock,
  Landmark,
  BatteryCharging,
  ChevronDown,
  Sparkles,
  ArrowUp,
  Terminal,
} from "lucide-react";
import { SectionHeading } from "./Sections";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

/* ================= STRUCTURE ================= */

const tree = `maya-ai/
├── app/
│   └── src/main/java/com/maya/
│       ├── MainActivity.kt          # অ্যাপের প্রবেশদ্বার
│       ├── ui/                      # Jetpack Compose স্ক্রিন
│       │   ├── ChatScreen.kt        #   চ্যাট ইন্টারফেস
│       │   ├── VoiceBubble.kt       #   ভাসমান ভয়েস বাবল
│       │   └── SettingsScreen.kt    #   পারমিশন সেটআপ
│       ├── brain/                   # মায়ার ব্রেইন
│       │   ├── AiClient.kt          #   Gemini/OpenAI API ক্লায়েন্ট
│       │   ├── PromptEngine.kt      #   সিস্টেম প্রম্পট
│       │   └── ActionPlanner.kt     #   JSON প্ল্যান পার্সার
│       ├── engine/                  # অটোমেশন ইঞ্জিন
│       │   ├── MayaAccessibility.kt #   AccessibilityService
│       │   ├── ActionExecutor.kt    #   ট্যাপ/স্ক্রল/টাইপ
│       │   └── ScreenReader.kt      #   স্ক্রিনশট + OCR
│       ├── voice/                   # ভয়েস
│       │   ├── SpeechInput.kt       #   STT (বাংলা/ইংরেজি)
│       │   └── SpeechOutput.kt      #   TTS উত্তর
│       ├── actions/                 # প্রি-বিল্ট স্কিল
│       │   ├── MessagingSkill.kt    #   মেসেজ/কল
│       │   ├── FileSkill.kt         #   ফাইল ম্যানেজ
│       │   └── SystemSkill.kt       #   Wi-Fi/সেটিং
│       └── data/                    # ডেটা লেয়ার
│           ├── MayaDatabase.kt      #   Room DB (মেমরি)
│           └── TaskScheduler.kt     #   WorkManager শিডিউল
├── gradle/
├── build.gradle.kts
└── README.md`;

export function Structure() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tree);
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="structure" className="relative py-24 lg:py-32">
      <div className="absolute top-1/4 -right-40 h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="GitHub প্রজেক্ট স্ট্রাকচার"
          title={
            <>
              কোডবেস <span className="text-gradient">কীভাবে সাজবে</span>
            </>
          }
          desc="প্রতিটা মডিউল আলাদা — brain, engine, voice, actions। যাতে যেকোনো অংশ আলাদা করে আপডেট বা টেস্ট করা যায়।"
        />

        <motion.div
          {...fadeUp}
          className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a14]"
        >
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-400/70" />
                <span className="h-3 w-3 rounded-full bg-amber-400/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
              </span>
              <span className="font-mono2 flex items-center gap-2 text-xs text-white/40">
                <FolderGit2 className="h-4 w-4 text-fuchsia-300" />
                github.com/yourname/maya-ai
              </span>
            </div>
            <button
              onClick={copy}
              className="flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-xs text-white/60 transition hover:border-fuchsia-400/40 hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "কপি হয়েছে!" : "কপি করো"}
            </button>
          </div>
          <pre className="font-mono2 overflow-x-auto p-6 text-[12.5px] leading-[1.75] text-white/65">
            {tree}
          </pre>
        </motion.div>

        {/* terminal commands */}
        <motion.div {...fadeUp} className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a14]">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3">
            <Terminal className="h-4 w-4 text-cyan-300" />
            <span className="font-mono2 text-xs text-white/40">শুরু করার কমান্ড</span>
          </div>
          <pre className="font-mono2 overflow-x-auto p-6 text-[12.5px] leading-[1.9] text-white/65">
{`# GitHub এ রিপো তৈরি
git init && git add . && git commit -m "Maya AI v1.0"
git remote add origin https://github.com/yourname/maya-ai.git
git push -u origin main

# Android Studio তে খুলে রান করো
./gradlew assembleDebug`}
          </pre>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= SECURITY ================= */

const security = [
  {
    icon: KeyRound,
    title: "API Key সুরক্ষা",
    text: "Key কখনো কোডে হার্ডকোড করো না। EncryptedSharedPreferences বা Firebase Remote Config ব্যবহার করো — যাতে GitHub এ লিক না হয়।",
  },
  {
    icon: UserLock,
    title: "শুধু নিজের ফোনে",
    text: "মায়া তোমার নিজের ফোনের জন্যই। অন্যের ডিভাইসে ব্যবহার করা অনৈতিক ও আইনত ঝুঁকিপূর্ণ — এটা সবসময় মনে রাখো।",
  },
  {
    icon: Landmark,
    title: "ব্যাংকিং সীমাবদ্ধতা",
    text: "পাসওয়ার্ড, OTP, ব্যাংকিং অ্যাপের তথ্য কখনো AI কে দিও না। মায়া নিজেও সেসব জায়গায় ঢুকবে না — এটা সেফটি ফিচার।",
  },
  {
    icon: BatteryCharging,
    title: "ব্যাটারি অপ্টিমাইজেশন",
    text: "২৪/৭ চলতে Foreground Service লাগবে। ব্যাটারি বাঁচাতে শুধু দরকারি মুহূর্তে স্ক্রিন দেখবে, সবসময় না।",
  },
];

export function Security() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="সিকিউরিটি ও সতর্কতা"
          title={
            <>
              পাওয়ারফুল টুল, <span className="text-gradient">দায়িত্বশীল ব্যবহার</span>
            </>
          }
          desc="মায়া তোমার ফোনের পূর্ণ নিয়ন্ত্রণ পাবে — তাই নিরাপত্তা ও নৈতিকতা দুটোই গুরুত্বপূর্ণ।"
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {security.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-3xl p-6 transition hover:border-amber-400/30"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-amber-400/20 bg-amber-400/[0.07]">
                <s.icon className="h-6 w-6 text-amber-300" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= FAQ ================= */

const faqs = [
  {
    q: "সেনসিটিভ কাজে মায়া কি আমার অনুমতি নেবে?",
    a: "অবশ্যই। মেসেজ পাঠানো, কল করা, ফাইল ডিলিট, লোকেশন শেয়ার, টাকা পাঠানো — এই ধরনের কাজের আগে মায়া তোমাকে ঠিক কী করতে যাচ্ছে দেখিয়ে অনুমোদন চাইবে। তুমি বাতিল করলে কিছুই হবে না। শুধু সেফ কাজগুলো (অ্যাপ খোলা, সেটিং বদলানো, স্ক্রিনশট) সরাসরি করে ফেলবে। উপরে কমান্ড সেন্টারে নিজে ট্রাই করে দেখো!",
  },
  {
    q: "মায়া কি আস্তে আস্তে নিজে শিখবে?",
    a: "হ্যাঁ। লেভেল সিস্টেমে মায়া শুরুতে শুধু বেসিক কাজ পারবে (অ্যাপ খোলা, সেটিং)। যত সফল কমান্ড হবে, XP পেয়ে লেভেল আপ করবে — প্রথমে স্ক্রিনশট/অ্যালার্ম, তারপর মেসেজ/কল, শেষে ফাইল ও পেমেন্ট সহায়তা। আসল অ্যাপে এর সাথে কথোপকথন মেমরি যোগ হবে, যাতে তোমার অভ্যাসও শিখে যায়।",
  },
  {
    q: "এটা কি সত্যিই ১০০% সব কাজ পারবে?",
    a: "না — প্রায় ৯০% পারবে। Android এর নিরাপত্তা ব্যবস্থা কিছু জায়গায় বাধা দেবে: ব্যাংকিং পাসওয়ার্ড, অন্যের ফোন, সিস্টেম-সিকিউরিটি ভাঙা। তবে দৈনন্দিন ৯০% কাজ — অ্যাপ, মেসেজ, ফাইল, সেটিং, ওয়েব — সবই পারবে।",
  },
  {
    q: "Play Store এ পাবলিশ করা যাবে?",
    a: "সরাসরি কঠিন। Google এর Accessibility নীতির কারণে এমন অ্যাপ Play Store এ অনুমোদন পায় না। তবে APK ফাইল বানিয়ে নিজের ফোনে সাইডলোড করলেই চলবে — নিজের ব্যবহারের জন্য এটাই সেরা পথ।",
  },
  {
    q: "API key ছাড়াই কি মায়া বানানো যাবে?",
    a: "হ্যাঁ, ১০০%! তিনটা উপায় আছে — (১) পিওর Kotlin রুল ইঞ্জিন, যেটা একদম AI ছাড়াই ৮০% দৈনন্দিন কমান্ড সামলায়; (২) অফলাইন AI মডেল (MediaPipe LLM / Gemini Nano) যা ফোনের ভেতরেই চলে; (৩) Groq বা OpenRouter এর ফ্রি API key, যা Gemini এর চেয়ে অনেক সহজে মেলে। উপরের 'API ছাড়া' সেকশনে বিস্তারিত আছে।",
  },
  {
    q: "আমার ফোনে অফলাইন AI চলবে?",
    a: "ফোনে যদি ৬GB বা তার বেশি RAM থাকে — হ্যাঁ, Gemma 2B বা Llama 3.2 3B এর মতো ছোট মডেল আরামে চলবে। ৪–৬GB RAM হলে রুল ইঞ্জিন + ছোট মডেল কম্বো নাও। ৪GB এর নিচে হলে পিওর রুল ইঞ্জিনই সেরা — সেটা ২GB RAM এর ফোনেও চলে।",
  },
  {
    q: "API এর খরচ কত হবে?",
    a: "Gemini API দিয়ে শুরু করলে প্রায় ফ্রি — ফ্রি টায়ারে দিনে ১৫০০ রিকোয়েস্ট পাওয়া যায়, যা ব্যক্তিগত ব্যবহারের জন্য যথেষ্ট। বেশি ব্যবহার হলে মাসে কয়েক ডলারেই চলে যাবে।",
  },
  {
    q: "সব ফোনে চলবে?",
    a: "হ্যাঁ — Android 8.0 (Oreo) বা তার উপরের সব ফোনে চলবে। Samsung, Xiaomi, Realme, Pixel, Vivo — সব ব্র্যান্ডেই Accessibility API থাকে।",
  },
  {
    q: "আমি কোডিং জানি না, তাহলে?",
    a: "কোনো সমস্যা নেই। এই প্ল্যান অনুযায়ী ধাপে ধাপে AI (ChatGPT/Claude) এর সাহায্যে কোড লিখতে পারবে, অথবা একজন Android ডেভেলপার নিয়োগ দিয়ে বানিয়ে নিতে পারো। শুরুটা GitHub রিপো দিয়ে করো।",
  },
  {
    q: "কতদিনে তৈরি হবে?",
    a: "নিয়মিত কাজ করলে প্রায় ৩ মাসে সম্পূর্ণ অ্যাপ। তবে ফেজ ২ শেষ হলেই (প্রায় ১ মাসে) মায়া মৌলিক কাজ শুরু করে দেবে — অ্যাপ খোলা, ট্যাপ, টাইপ।",
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-1/3 h-72 w-[500px] rounded-full bg-violet-600/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          kicker="সাধারণ প্রশ্ন"
          title={
            <>
              তোমার মনে <span className="text-gradient">যা যা ঘুরছে</span>
            </>
          }
        />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`overflow-hidden rounded-2xl border transition ${
                open === i ? "border-fuchsia-400/30 bg-fuchsia-500/[0.04]" : "border-white/[0.07] bg-white/[0.02]"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-lg font-semibold">{f.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-fuchsia-300 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-6 pb-6 leading-relaxed text-white/60">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= FOOTER ================= */

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] py-16">
      <div className="absolute -bottom-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-fuchsia-600/15 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="relative grid h-16 w-16 place-items-center rounded-3xl ring-conic p-[2px]">
            <span className="grid h-full w-full place-items-center rounded-[22px] bg-[#0c0c16]">
              <Sparkles className="h-8 w-8 text-fuchsia-300" />
            </span>
          </span>
          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            মায়া — <span className="text-gradient">তুমি বলবে, ও করবে</span>
          </h2>
          <p className="mt-3 max-w-xl text-white/50">
            তোমার API, তোমার ফোন, তোমার নিয়ন্ত্রণ। GitHub এ রিপো খুলে ফেজ ১ থেকে শুরু করো —
            ৩ মাসে তোমার নিজের এআই এজেন্ট তৈরি।
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#roadmap"
              className="rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 py-3 font-semibold text-white transition hover:brightness-110 hover:shadow-[0_0_40px_-8px_rgba(217,70,239,0.8)]"
            >
              রোডম্যাপে ফিরে যাও
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
              ওপরে যাও
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-sm text-white/35 sm:flex-row">
          <p>মায়া AI — সম্পূর্ণ প্ল্যান ও রোডম্যাপ</p>
          <p className="font-grotesk text-xs tracking-widest">MADE FOR YOUR ANDROID • KOTLIN • GEMINI API</p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hammer,
  Hand,
  Eye,
  AudioLines,
  Repeat2,
  BrainCircuit,
  Check,
  Mic,
  Smartphone,
  MessageSquareText,
  FolderOpen,
  ScanEye,
  CalendarClock,
  Globe2,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "./Sections";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

const phases = [
  {
    id: 1,
    icon: Hammer,
    title: "ভিত্তি তৈরি",
    duration: "সপ্তাহ ১–২",
    color: "from-violet-500 to-violet-400",
    textColor: "text-violet-300",
    desc: "GitHub এ Kotlin প্রজেক্ট সেটআপ, চ্যাট UI, আর তোমার API কানেকশন — মায়ার মুখ ও ব্রেইন তৈরি।",
    tasks: [
      "Android Studio প্রজেক্ট + GitHub রিপো",
      "Jetpack Compose চ্যাট UI",
      "Gemini API কানেকশন ও টেস্ট",
      "API Key সুরক্ষিত সংরক্ষণ",
    ],
  },
  {
    id: 2,
    icon: Hand,
    title: "মায়ার হাত",
    duration: "সপ্তাহ ৩–৪",
    color: "from-fuchsia-500 to-fuchsia-400",
    textColor: "text-fuchsia-300",
    desc: "AccessibilityService দিয়ে আসল অটোমেশন — ট্যাপ, স্ক্রল, টাইপ, অ্যাপ লঞ্চ। এটাই সবচেয়ে গুরুত্বপূর্ণ ফেজ।",
    tasks: [
      "AccessibilityService সেটআপ",
      "ট্যাপ / স্ক্রল / টাইপ অ্যাকশন",
      "অ্যাপ লঞ্চ ও ব্যাক নেভিগেশন",
      "JSON অ্যাকশন প্ল্যান এক্সিকিউটর",
    ],
  },
  {
    id: 3,
    icon: Eye,
    title: "মায়ার চোখ",
    duration: "সপ্তাহ ৫–৬",
    color: "from-cyan-500 to-cyan-400",
    textColor: "text-cyan-300",
    desc: "MediaProjection + ML Kit OCR দিয়ে স্ক্রিন দেখা ও পড়া — মায়া এখন স্ক্রিন বুঝতে পারবে।",
    tasks: [
      "স্ক্রিনশট ক্যাপচার (MediaProjection)",
      "ML Kit OCR দিয়ে লেখা পড়া",
      "UI Tree থেকে বাটন শনাক্তকরণ",
      "স্ক্রিন দেখে সিদ্ধান্ত নেওয়া",
    ],
  },
  {
    id: 4,
    icon: AudioLines,
    title: "কান ও মুখ",
    duration: "সপ্তাহ ৭",
    color: "from-emerald-500 to-emerald-400",
    textColor: "text-emerald-300",
    desc: "ভয়েস ইনপুট ও আউটপুট — বললেই শুনবে, উত্তরও মুখে বলবে। বাংলা ভয়েস সাপোর্ট সহ।",
    tasks: [
      "SpeechRecognizer (বাংলা + ইংরেজি)",
      "TextToSpeech উত্তর",
      "ওয়েক ওয়ার্ড ('মায়া' ডাকলেই জাগবে)",
      "ভাসমান ভয়েস বাবল",
    ],
  },
  {
    id: 5,
    icon: Repeat2,
    title: "মায়ার অভ্যাস",
    duration: "সপ্তাহ ৮–৯",
    color: "from-amber-500 to-amber-400",
    textColor: "text-amber-300",
    desc: "শিডিউল, ম্যাক্রো ও ব্যাকগ্রাউন্ড টাস্ক — রুটিন কাজ নিজে নিজে করবে, তুমি না বললেও।",
    tasks: [
      "WorkManager শিডিউল টাস্ক",
      "ম্যাক্রো রেকর্ডিং ও প্লেব্যাক",
      "সকালের রুটিন অটোমেশন",
      "নোটিফিকেশন মনিটরিং ও অটো-রিপ্লাই",
    ],
  },
  {
    id: 6,
    icon: BrainCircuit,
    title: "স্মার্ট ব্রেইন",
    duration: "সপ্তাহ ১০–১২",
    color: "from-rose-500 to-rose-400",
    textColor: "text-rose-300",
    desc: "মেমরি, কনটেক্সট ও মাল্টি-স্টেপ প্ল্যানিং — মায়া এখন সত্যিকারের এজেন্ট।",
    tasks: [
      "Room DB দিয়ে কথোপকথন মেমরি",
      "মাল্টি-স্টেপ জটিল প্ল্যানিং",
      "ভুল হলে নিজে সংশোধন",
      "ব্যবহার থেকে শেখা (লার্নিং)",
    ],
  },
];

export function Roadmap() {
  const [active, setActive] = useState(0);
  const phase = phases[active];

  return (
    <section id="roadmap" className="relative py-24 lg:py-32">
      <div className="absolute top-0 right-1/4 h-80 w-[600px] rounded-full bg-fuchsia-600/[0.08] blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="ডেভেলপমেন্ট রোডম্যাপ"
          title={
            <>
              ৬ ফেজে <span className="text-gradient">মায়া তৈরি</span>
            </>
          }
          desc="প্রায় ৩ মাসে সম্পূর্ণ অ্যাপ। প্রতিটা ফেজ শেষে GitHub এ কমিট — যাতে যেকোনো মুহূর্তে প্রোগ্রেস দেখা যায়। ফেজে ক্লিক করে বিস্তারিত দেখো।"
        />

        <motion.div {...fadeUp} className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          {/* phase list */}
          <div className="space-y-3">
            {phases.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  active === i
                    ? "border-fuchsia-400/40 bg-fuchsia-500/[0.07]"
                    : "border-white/[0.07] bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${p.color} text-white shadow-lg`}>
                  <p.icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-grotesk text-[10px] tracking-[0.25em] text-white/35">
                      PHASE 0{p.id}
                    </span>
                    <span className="text-[11px] text-white/40">{p.duration}</span>
                  </span>
                  <span className="block truncate text-lg font-bold">{p.title}</span>
                </span>
                <span className={`font-grotesk text-2xl font-bold ${active === i ? p.textColor : "text-white/15"}`}>
                  0{p.id}
                </span>
              </button>
            ))}
          </div>

          {/* detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="glass relative overflow-hidden rounded-3xl p-8"
            >
              <div className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${phase.color} opacity-15 blur-3xl`} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className={`font-grotesk rounded-full border border-white/10 px-3 py-1 text-xs ${phase.textColor}`}>
                    {phase.duration}
                  </span>
                  <phase.icon className={`h-10 w-10 ${phase.textColor}`} />
                </div>
                <h3 className="mt-5 text-3xl font-bold">
                  ফেজ ০{phase.id} — {phase.title}
                </h3>
                <p className="mt-3 leading-relaxed text-white/60">{phase.desc}</p>

                <ul className="mt-7 space-y-3">
                  {phase.tasks.map((t) => (
                    <li key={t} className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br ${phase.color}`}>
                        <Check className="h-3.5 w-3.5 text-white" />
                      </span>
                      <span className="text-[15px] text-white/80">{t}</span>
                    </li>
                  ))}
                </ul>

                {/* progress */}
                <div className="mt-8">
                  <div className="flex justify-between text-xs text-white/40">
                    <span>সামগ্রিক প্রোগ্রেস</span>
                    <span className="font-grotesk">{Math.round(((active + 1) / phases.length) * 100)}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${((active + 1) / phases.length) * 100}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r ${phase.color}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= FEATURES ================= */

const features = [
  { icon: Mic, title: "ভয়েস কন্ট্রোল", desc: "'মায়া, WhatsApp খোলো' — বললেই কাজ শুরু। বাংলা ও ইংরেজি দুটোই।", grad: "from-violet-500/25" },
  { icon: Smartphone, title: "অ্যাপ অটোমেশন", desc: "যেকোনো অ্যাপ খোলা, ট্যাপ, স্ক্রল, টাইপ — মানুষের মতো করে।", grad: "from-fuchsia-500/25" },
  { icon: MessageSquareText, title: "স্মার্ট মেসেজিং", desc: "মেসেজ পাঠানো, পড়া, উত্তর দেওয়া — WhatsApp, Messenger সব।", grad: "from-cyan-500/25" },
  { icon: FolderOpen, title: "ফাইল ম্যানেজার", desc: "ফাইল খোঁজা, সাজানো, কপি, ডিলিট — গ্যালারি থেকে ডকুমেন্ট।", grad: "from-emerald-500/25" },
  { icon: ScanEye, title: "স্ক্রিন রিডিং", desc: "স্ক্রিনের লেখা পড়ে বোঝে কোথায় কী আছে — OCR + UI Tree।", grad: "from-amber-500/25" },
  { icon: CalendarClock, title: "শিডিউল টাস্ক", desc: "সকালে অ্যালার্ম, রাতে Wi-Fi বন্ধ — রুটিন নিজে নিজে।", grad: "from-rose-500/25" },
  { icon: Globe2, title: "ওয়েব অটোমেশন", desc: "ওয়েবসাইটে লগইন, ফর্ম পূরণ, ডাউনলোড — ব্রাউজার কন্ট্রোল।", grad: "from-sky-500/25" },
  { icon: SlidersHorizontal, title: "সিস্টেম কন্ট্রোল", desc: "Wi-Fi, Bluetooth, ব্রাইটনেস, ভলিউম — সব সেটিং তোমার নির্দেশে।", grad: "from-indigo-500/25" },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="absolute bottom-0 -left-32 h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="ফিচারসমূহ"
          title={
            <>
              মায়া যা যা <span className="text-gradient">করতে পারবে</span>
            </>
          }
          desc="প্রতিটা ফিচার Accessibility Engine এর ওপর ভিত্তি করে — তাই একবার বানালে সব অ্যাপে কাজ করবে।"
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group glass relative overflow-hidden rounded-3xl p-6 transition hover:border-white/25"
            >
              <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${f.grad} to-transparent opacity-60`} />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#0c0c16]">
                  <f.icon className="h-6 w-6 text-fuchsia-300 transition group-hover:scale-110" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/50">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeUp}
          className="relative mt-10 overflow-hidden rounded-3xl border border-fuchsia-400/20 bg-gradient-to-r from-violet-500/[0.08] via-fuchsia-500/[0.08] to-cyan-500/[0.08] p-8 text-center"
        >
          <Sparkles className="mx-auto h-8 w-8 text-fuchsia-300" />
          <h3 className="mt-3 text-2xl font-bold">আরো অনেক কিছু...</h3>
          <p className="mx-auto mt-2 max-w-2xl text-white/55">
            ক্যামেরা দিয়ে ছবি তোলা, গান চালানো, ক্যালকুলেটর হিসাব, অনুবাদ, নোট লেখা,
            কন্টাক্ট খোঁজা — মায়া যতদিন চলবে, তত নতুন স্কিল শিখবে।
          </p>
        </motion.div>
      </div>
    </section>
  );
}

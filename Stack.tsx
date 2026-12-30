import { motion } from "framer-motion";
import {
  Code2,
  LayoutDashboard,
  MousePointerClick,
  BrainCircuit,
  ScanText,
  MonitorSmartphone,
  Database,
  AudioLines,
  KeyRound,
  Layers,
  BellRing,
  Eye,
  BarChart3,
  ShieldAlert,
} from "lucide-react";
import { SectionHeading } from "./Sections";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

const stack = [
  { icon: Code2, name: "Kotlin", role: "নেটিভ ল্যাঙ্গুয়েজ", desc: "Android এর অফিসিয়াল ভাষা — সবচেয়ে পাওয়ারফুল ও দ্রুত", tag: "CORE" },
  { icon: LayoutDashboard, name: "Jetpack Compose", role: "মডার্ন UI", desc: "সুন্দর চ্যাট ইন্টারফেস ও ভাসমান বাবল", tag: "UI" },
  { icon: MousePointerClick, name: "AccessibilityService", role: "অটোমেশন ইঞ্জিন", desc: "স্ক্রিনে ট্যাপ, স্ক্রল, টাইপ — মায়ার হাত", tag: "ENGINE" },
  { icon: BrainCircuit, name: "AI ব্রেইন (৩ অপশন)", role: "Groq ফ্রি / অফলাইন LLM / রুল", desc: "API key ছাড়াও চলে — MediaPipe, Groq বা পিওর Kotlin", tag: "AI" },
  { icon: ScanText, name: "ML Kit OCR", role: "স্ক্রিন রিডিং", desc: "স্ক্রিনের লেখা পড়ে বোঝে কোথায় ক্লিক করবে", tag: "VISION" },
  { icon: MonitorSmartphone, name: "MediaProjection", role: "স্ক্রিন দেখা", desc: "স্ক্রিনশট ও লাইভ স্ক্রিন মনিটরিং", tag: "VISION" },
  { icon: Database, name: "Room + WorkManager", role: "মেমরি ও টাস্ক", desc: "কথা মনে রাখা ও ব্যাকগ্রাউন্ড শিডিউল", tag: "DATA" },
  { icon: AudioLines, name: "SpeechRecognizer + TTS", role: "ভয়েস ইন/আউট", desc: "বললেই শুনবে, উত্তরও বলবে", tag: "VOICE" },
];

const permissions = [
  {
    icon: MousePointerClick,
    name: "Accessibility Service",
    why: "ট্যাপ, স্ক্রল, টাইপ — সবকিছুর মূল চাবি",
    level: "বাধ্যতামূলক",
    color: "text-violet-300 border-violet-400/25 bg-violet-400/[0.06]",
  },
  {
    icon: KeyRound,
    name: "Device Owner",
    why: "সিস্টেম-লেভেল কন্ট্রোল (Wi-Fi, সেটিং) — ঐচ্ছিক",
    level: "ঐচ্ছিক",
    color: "text-cyan-300 border-cyan-400/25 bg-cyan-400/[0.06]",
  },
  {
    icon: Layers,
    name: "Overlay Permission",
    why: "স্ক্রিনের ওপর ভাসমান চ্যাট বাবল ও বাটন",
    level: "বাধ্যতামূলক",
    color: "text-fuchsia-300 border-fuchsia-400/25 bg-fuchsia-400/[0.06]",
  },
  {
    icon: BellRing,
    name: "Notification Listener",
    why: "মেসেজ ও নোটিফিকেশন পড়া ও উত্তর দেওয়া",
    level: "বাধ্যতামূলক",
    color: "text-emerald-300 border-emerald-400/25 bg-emerald-400/[0.06]",
  },
  {
    icon: Eye,
    name: "Media Projection",
    why: "স্ক্রিন দেখা, স্ক্রিনশট নেওয়া",
    level: "বাধ্যতামূলক",
    color: "text-amber-300 border-amber-400/25 bg-amber-400/[0.06]",
  },
  {
    icon: BarChart3,
    name: "Usage Stats",
    why: "কোন অ্যাপ চলছে তা দেখা ও কনটেক্সট বোঝা",
    level: "ঐচ্ছিক",
    color: "text-rose-300 border-rose-400/25 bg-rose-400/[0.06]",
  },
];

export function TechStack() {
  return (
    <section id="stack" className="relative py-24 lg:py-32">
      <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="টেক স্ট্যাক"
          title={
            <>
              কোন প্রযুক্তি দিয়ে <span className="text-gradient">বানানো হবে</span>
            </>
          }
          desc="সবই অফিসিয়াল Android টুল — কোনো হ্যাক বা রুট ছাড়াই ৯০% কাজ হবে। GitHub এ Kotlin প্রজেক্ট হিসেবে সাজানো যাবে।"
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group glass relative overflow-hidden rounded-3xl p-6 transition hover:border-fuchsia-400/30 hover:bg-white/[0.05]"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-fuchsia-500/10 blur-2xl transition group-hover:bg-fuchsia-500/20" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                    <s.icon className="h-6 w-6 text-fuchsia-300" />
                  </span>
                  <span className="font-grotesk rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] tracking-widest text-white/40">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-grotesk mt-4 text-lg font-bold">{s.name}</h3>
                <p className="text-sm font-medium text-cyan-300/90">{s.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* permissions */}
        <motion.div {...fadeUp} className="mt-20">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-grotesk inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                পারমিশন সিস্টেম
              </span>
              <h3 className="mt-4 text-3xl font-bold tracking-tight">
                মায়ার <span className="text-gradient">৬টি চাবি</span>
              </h3>
              <p className="mt-2 max-w-xl text-white/55">
                Android নিরাপত্তার কারণে এই পারমিশনগুলো তোমাকে একবার ম্যানুয়ালি দিতে হবে —
                তারপর মায়া নিজে নিজে সব করবে।
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {permissions.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`rounded-3xl border p-5 ${p.color}`}
              >
                <div className="flex items-center justify-between">
                  <p.icon className="h-6 w-6" />
                  <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[11px] font-medium text-white/70">
                    {p.level}
                  </span>
                </div>
                <h4 className="font-grotesk mt-3 font-bold text-white">{p.name}</h4>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{p.why}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

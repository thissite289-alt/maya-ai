import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Mic,
  BrainCircuit,
  ListOrdered,
  Cog,
  BadgeCheck,
  MessageSquareText,
  MousePointerClick,
  FileSearch,
  Wifi,
  Camera,
  BellRing,
  Globe,
  AlarmClock,
  AudioLines,
  Lock,
  Store,
  KeyRound,
  Users,
  Coins,
  ArrowRight,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export function SectionHeading({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: React.ReactNode;
  desc?: string;
}) {
  return (
    <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
      <span className="font-grotesk inline-block rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-fuchsia-300">
        {kicker}
      </span>
      <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {desc && <p className="mt-4 text-lg leading-relaxed text-white/55">{desc}</p>}
    </motion.div>
  );
}

/* ================= POSSIBLE ================= */

const canDo = [
  { icon: MousePointerClick, text: "যেকোনো অ্যাপ খোলা ও বন্ধ করা" },
  { icon: MessageSquareText, text: "স্ক্রিনে ট্যাপ, স্ক্রল, টাইপ করা" },
  { icon: BellRing, text: "মেসেজ পাঠানো, কল করা, নোটিফিকেশন পড়া" },
  { icon: FileSearch, text: "ফাইল খোঁজা, কপি, মুভ, ডিলিট করা" },
  { icon: Wifi, text: "Wi-Fi, Bluetooth, ব্রাইটনেস, সেটিং বদলানো" },
  { icon: Camera, text: "স্ক্রিনশট নেওয়া ও স্ক্রিনের লেখা পড়া (OCR)" },
  { icon: Globe, text: "ওয়েবসাইটে লগইন, ফর্ম পূরণ, ডাউনলোড" },
  { icon: AlarmClock, text: "অ্যালার্ম, রিমাইন্ডার, শিডিউল টাস্ক" },
  { icon: AudioLines, text: "ভয়েস কমান্ডে সবকিছু চালানো" },
];

const cannotDo = [
  { icon: Lock, title: "ব্যাংকিং / পাসওয়ার্ড ভাঙা", text: "নিরাপত্তার কারণে পাসওয়ার্ড, OTP, ব্যাংকিং অ্যাপে AI ঢুকতে পারবে না — এটা ভালো, তোমার টাকাও সেফ।" },
  { icon: Users, title: "অন্যের ফোন কন্ট্রোল", text: "মায়া শুধু তোমার নিজের ফোনেই চলবে। অন্যের ডিভাইসে ব্যবহার অবৈধ।" },
  { icon: Store, title: "Play Store এ পাবলিশ", text: "Accessibility নীতির কারণে সরাসরি পাবলিশ কঠিন — APK সাইডলোড করে ইনস্টল করতে হবে।" },
  { icon: KeyRound, title: "সিস্টেম-লেভেল কিছু কাজ", text: "কিছু গভীর সিস্টেম কাজে Device Owner বা রুট লাগতে পারে — তবে ৯০% কাজ রুট ছাড়াই হবে।" },
  { icon: Coins, title: "API খরচ", text: "AI API এর খরচ আছে। তবে Gemini API এর ফ্রি টায়ার দিয়ে শুরু করা যায়।" },
];

export function Possible() {
  return (
    <section id="possible" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-72 w-[700px] rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="সৎ উত্তর"
          title={
            <>
              এটা কি <span className="text-gradient">সম্ভব?</span>
            </>
          }
          desc="হ্যাঁ — তবে সত্যিটা আগে জানো। Android এর Accessibility API হলো Google এর অফিসিয়াল সিস্টেম, যার মাধ্যমে যেকোনো অ্যাপ কন্ট্রোল করা যায়। এটাই মায়ার মূল শক্তি।"
        />

        {/* verdict */}
        <motion.div
          {...fadeUp}
          className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/[0.08] via-transparent to-fuchsia-500/[0.08] p-8 sm:p-10"
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-10">
            <div className="relative shrink-0">
              <div className="grid h-36 w-36 place-items-center rounded-full ring-conic p-[3px]">
                <div className="grid h-full w-full place-items-center rounded-full bg-[#0a0a14] text-center">
                  <div>
                    <p className="font-grotesk text-4xl font-bold text-gradient">৯০%</p>
                    <p className="text-[11px] text-white/50">সম্ভব</p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 -z-10 rounded-full bg-fuchsia-500/20 blur-2xl" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">প্রায় সব কাজই পারবে — শুধু নিরাপত্তার সীমা আছে</h3>
              <p className="mt-3 leading-relaxed text-white/55">
                তুমি যা বলবে, মায়া সেটাই করবে — অ্যাপ খোলা থেকে মেসেজ পাঠানো, ফাইল খোঁজা
                থেকে ওয়েবসাইটে ফর্ম পূরণ। শুধু ব্যাংকিং পাসওয়ার্ড, অন্যের ফোন আর
                সিস্টেম-সিকিউরিটি ভাঙা — এই জায়গাগুলোতে Android নিজেই বাধা দেবে,
                আর সেটা তোমার সুরক্ষার জন্যই।
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Accessibility API", "Device Owner", "Foreground Service", "AI API"].map((t) => (
                  <span key={t} className="font-grotesk rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/60">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* can */}
          <motion.div {...fadeUp} className="glass rounded-3xl p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400/15">
                <CheckCircle2 className="h-6 w-6 text-emerald-300" />
              </span>
              <div>
                <h3 className="text-xl font-bold">মায়া যা পারবে</h3>
                <p className="text-sm text-white/45">তুমি বললেই হবে</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {canDo.map((c) => (
                <li key={c.text} className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.04]">
                  <c.icon className="h-5 w-5 shrink-0 text-emerald-300" />
                  <span className="text-[15px] text-white/80">{c.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* cannot */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.12 }} className="glass rounded-3xl p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-rose-400/15">
                <XCircle className="h-6 w-6 text-rose-300" />
              </span>
              <div>
                <h3 className="text-xl font-bold">যা পারবে না / সীমাবদ্ধ</h3>
                <p className="text-sm text-white/45">সত্যিটা জেনে নাও</p>
              </div>
            </div>
            <ul className="mt-6 space-y-4">
              {cannotDo.map((c) => (
                <li key={c.title} className="flex gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-rose-400/20 bg-rose-400/[0.06]">
                    <c.icon className="h-5 w-5 text-rose-300" />
                  </span>
                  <div>
                    <p className="font-semibold text-white/90">{c.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/50">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ================= ARCHITECTURE ================= */

const flow = [
  {
    icon: Mic,
    step: "০১",
    title: "তুমি বলো",
    text: "ভয়েস বা টেক্সটে নির্দেশ দাও — 'WhatsApp খুলে রাহাতকে মেসেজ দাও'",
    color: "text-violet-300",
    ring: "from-violet-500/40",
  },
  {
    icon: BrainCircuit,
    step: "০২",
    title: "মায়া ব্রেইন",
    text: "তোমার ব্রেইন — ক্লাউড API বা ফোনের ভেতরের অফলাইন মডেল — নির্দেশ বুঝে চিন্তা করে",
    color: "text-fuchsia-300",
    ring: "from-fuchsia-500/40",
  },
  {
    icon: ListOrdered,
    step: "০৩",
    title: "অ্যাকশন প্ল্যান",
    text: "AI ধাপে ধাপে JSON ফরম্যাটে প্ল্যান সাজায়",
    color: "text-cyan-300",
    ring: "from-cyan-500/40",
  },
  {
    icon: Cog,
    step: "০৪",
    title: "অটোমেশন ইঞ্জিন",
    text: "Accessibility Service ট্যাপ, স্ক্রল, টাইপ করে এক্সিকিউট করে",
    color: "text-emerald-300",
    ring: "from-emerald-500/40",
  },
  {
    icon: BadgeCheck,
    step: "০৫",
    title: "যাচাই ও রিপোর্ট",
    text: "স্ক্রিন দেখে কাজ হয়েছে কিনা যাচাই করে তোমাকে জানায়",
    color: "text-amber-300",
    ring: "from-amber-500/40",
  },
];

export function Architecture() {
  return (
    <section id="architecture" className="relative py-24 lg:py-32">
      <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="কীভাবে কাজ করবে"
          title={
            <>
              মায়ার <span className="text-gradient">মস্তিষ্কের গঠন</span>
            </>
          }
          desc="তোমার কথা থেকে ফোনে কাজ পর্যন্ত — পুরো যাত্রা ৫ ধাপে। প্রতিটা ধাপ আলাদা মডিউলে, যাতে GitHub এ সহজে মেইনটেইন করা যায়।"
        />

        <div className="relative mt-16">
          {/* connector line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-violet-500/40 via-fuchsia-500/30 to-cyan-400/40 lg:block" />

          <div className="space-y-8 lg:space-y-0">
            {flow.map((f, i) => (
              <motion.div
                key={f.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={`relative flex lg:w-1/2 ${i % 2 === 0 ? "lg:pr-16" : "lg:ml-auto lg:pl-16"}`}
              >
                <div className={`glass w-full rounded-3xl p-6 transition hover:border-white/25 ${i % 2 === 0 ? "lg:text-right" : ""}`}>
                  <div className={`flex items-start gap-4 ${i % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                    <div className={`relative shrink-0 rounded-2xl bg-gradient-to-br ${f.ring} to-transparent p-[1.5px]`}>
                      <div className="grid h-14 w-14 place-items-center rounded-[14px] bg-[#0c0c16]">
                        <f.icon className={`h-7 w-7 ${f.color}`} />
                      </div>
                    </div>
                    <div>
                      <p className="font-grotesk text-xs font-semibold tracking-[0.3em] text-white/35">STEP {f.step}</p>
                      <h3 className="mt-1 text-xl font-bold">{f.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-white/55">{f.text}</p>
                    </div>
                  </div>
                </div>
                {/* node */}
                <span className={`absolute top-1/2 hidden h-4 w-4 -translate-y-1/2 rounded-full border-4 border-[#06060c] bg-fuchsia-400 lg:block ${i % 2 === 0 ? "-right-2" : "-left-2"}`} />
                {i < flow.length - 1 && (
                  <ArrowRight className={`absolute top-1/2 hidden -translate-y-1/2 rotate-90 text-fuchsia-400/60 lg:block ${i % 2 === 0 ? "-right-3" : "-left-3"}`} />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* code snippet */}
        <motion.div
          {...fadeUp}
          className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a14]"
        >
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-rose-400/70" />
            <span className="h-3 w-3 rounded-full bg-amber-400/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
            <span className="font-mono2 ml-3 text-xs text-white/40">ActionPlan.kt — AI এর প্ল্যান এমন দেখাবে</span>
          </div>
          <pre className="font-mono2 overflow-x-auto p-5 text-[13px] leading-relaxed text-white/70">
{`{
  "goal": "WhatsApp এ রাহাতকে মেসেজ পাঠানো",
  "steps": [
    { "action": "LAUNCH_APP",  "target": "WhatsApp" },
    { "action": "FIND",        "target": "রাহাত (চ্যাট)" },
    { "action": "TAP",         "target": "চ্যাট হেডার" },
    { "action": "TYPE",        "text": "আসসালামু আলাইকুম" },
    { "action": "TAP",         "target": "সেন্ড বাটন" },
    { "action": "VERIFY",      "expect": "মেসেজ ডেলিভার্ড" }
  ]
}`}
          </pre>
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  WifiOff,
  Braces,
  GitMerge,
  Check,
  Minus,
  Gauge,
  Smartphone,
  Coins,
  ShieldCheck,
  Zap,
  Server,
  KeyRound,
  Download,
  ArrowRight,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

/* ================= PATHS ================= */

const paths = [
  {
    num: "০১",
    icon: Cpu,
    title: "অফলাইন AI ব্রেইন",
    sub: "On-Device LLM",
    tagline: "ফোনের ভেতরেই AI চলে — কোনো key, কোনো সার্ভার, কোনো খরচ নেই",
    badge: "সবচেয়ে ফ্রি",
    badgeColor: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    accentText: "text-emerald-300",
    accentBorder: "border-emerald-400/40",
    accentBg: "bg-emerald-400/[0.07]",
    grad: "from-emerald-500 to-teal-400",
    cost: "৳০ — চিরকাল",
    net: "লাগবে না",
    brain: "মাঝারি–ভালো",
    phone: "৬GB+ RAM",
    pros: [
      "কোনো API key লাগবে না — আজীবন ফ্রি",
      "ইন্টারনেট ছাড়াই চলবে — গ্রামে, প্লেনে, সব জায়গায়",
      "১০০% প্রাইভেট — তোমার কথা ফোন থেকে বের হয় না",
    ],
    cons: ["ভালো ফোন লাগবে (৬GB+ RAM)", "জটিল বাক্যে ক্লাউড AI এর চেয়ে দুর্বল", "প্রথমবার ১–৩GB মডেল ডাউনলোড"],
    tools: [
      { name: "MediaPipe LLM", note: "Gemma 2B/4B — Google এর অফিসিয়াল, Kotlin এ সহজ" },
      { name: "Gemini Nano (AICore)", note: "Pixel 8+, Galaxy S24+ এ বিল্ট-ইন" },
      { name: "llama.cpp / MLC Chat", note: "Llama 3.2 3B, Phi-3 — যেকোনো ফোনে" },
    ],
    code: `// অফলাইন ব্রেইন — MediaPipe LLM (key লাগে না!)
val options = LlmInference.LlmInferenceOptions
    .builder()
    .setModelPath("/sdcard/maya/gemma-2b.task")
    .build()

val llm = LlmInference.createFromOptions(context, options)
val plan = llm.generateResponse(
    "নির্দেশ: \${userCommand} → JSON অ্যাকশন প্ল্যান দাও"
)`,
  },
  {
    num: "০২",
    icon: Server,
    title: "ফ্রি API টিয়ার",
    sub: "Free Cloud APIs",
    tagline: "Key লাগবে, কিন্তু ১০০% ফ্রি — Gemini না পেলে এগুলো নাও",
    badge: "সবচেয়ে স্মার্ট",
    badgeColor: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    accentText: "text-cyan-300",
    accentBorder: "border-cyan-400/40",
    accentBg: "bg-cyan-400/[0.07]",
    grad: "from-cyan-500 to-sky-400",
    cost: "৳০ (ফ্রি টিয়ার)",
    net: "লাগবে",
    brain: "সেরা",
    phone: "যেকোনো ফোন",
    pros: [
      "Gemini এর চেয়েও সহজ — Groq এ ২ মিনিটে key",
      "বড় ও স্মার্ট মডেল — জটিল নির্দেশও বোঝে",
      "যেকোনো ফোনে চলে — ফোনের RAM নিয়ে চিন্তা নেই",
    ],
    cons: ["ইন্টারনেট লাগবে", "ফ্রি লিমিট আছে (তবে ব্যক্তিগত ব্যবহারে যথেষ্ট)", "কথা সার্ভারে যায় — প্রাইভেসি কম"],
    tools: [
      { name: "Groq (সবচেয়ে সহজ)", note: "Llama 3.3 70B ফ্রি — groq.com এ GitHub দিয়ে সাইন আপ" },
      { name: "OpenRouter", note: "৩০+ ফ্রি মডেল, একটাই key — openrouter.ai" },
      { name: "Cloudflare Workers AI", note: "প্রতিদিন ১০,০০০ ফ্রি রিকোয়েস্ট" },
    ],
    code: `// Groq — Gemini এর মতোই, কিন্তু key ফ্রি ও সহজ
val request = Request.Builder()
    .url("https://api.groq.com/openai/v1/chat/completions")
    .addHeader("Authorization", "Bearer $GROQ_KEY")
    .post(body {
        model = "llama-3.3-70b-versatile"  // ফ্রি!
        messages = listOf(system, userCommand)
    })
    .build()`,
  },
  {
    num: "০৩",
    icon: Braces,
    title: "রুল ইঞ্জিন",
    sub: "Pure Kotlin Logic",
    tagline: "একদম AI ছাড়াই — কিওয়ার্ড ম্যাচিংয়ে ৮০% দৈনন্দিন কাজ চলে",
    badge: "যেকোনো ফোনে",
    badgeColor: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    accentText: "text-amber-300",
    accentBorder: "border-amber-400/40",
    accentBg: "bg-amber-400/[0.07]",
    grad: "from-amber-500 to-orange-400",
    cost: "৳০ — চিরকাল",
    net: "লাগবে না",
    brain: "বেসিক–মাঝারি",
    phone: "যেকোনো ফোন",
    pros: [
      "২GB RAM এর পুরনো ফোনেও চলবে",
      "মিলিসেকেন্ডে কাজ করে — AI এর চেয়ে ১০০ গুণ দ্রুত",
      "৫০টা টেমপ্লেটেই দৈনন্দিন ৮০% কমান্ড কভার হয়",
    ],
    cons: ["নতুন/জটিল বাক্য বুঝবে না", "প্রতিটা নতুন কমান্ড টাইপ নিজে লিখতে হয়", "কথোপকথন বা মেমরি নেই"],
    tools: [
      { name: "Intent Matcher", note: "\"খোলো + অ্যাপের নাম\" → অ্যাপ লঞ্চ" },
      { name: "Regex Templates", note: "\"মেসেজ দাও {নাম} কে {লেখা}\" → পাঠাও" },
      { name: "Fuzzy Match", note: "\"whatsap\" লিখলেও WhatsApp চিনবে" },
    ],
    code: `// RuleEngine.kt — শূন্য AI, শূন্য খরচ, পিওর Kotlin
fun match(cmd: String): Action? = when {
    cmd.has("খোলো", "whatsapp") ->
        Action.LaunchApp("com.whatsapp")

    cmd.template("মেসেজ দাও (.+) কে (.+)") ->
        Action.SendMessage(name = g1, text = g2)

    cmd.has("স্ক্রিনশট")    -> Action.Screenshot()
    cmd.has("wi-fi", "চালু") -> Action.ToggleWifi(true)
    else -> null  // বোঝা গেল না → AI এর কাছে পাঠাও
}`,
  },
  {
    num: "০৪",
    icon: GitMerge,
    title: "হাইব্রিড মোড",
    sub: "Rules + AI Fallback",
    tagline: "সহজ কাজে রুল (ফ্রি+দ্রুত), কঠিনে AI — আসল অ্যাসিস্ট্যান্টরা এভাবেই চলে",
    badge: "রেকমেন্ডেড",
    badgeColor: "border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-300",
    accentText: "text-fuchsia-300",
    accentBorder: "border-fuchsia-400/40",
    accentBg: "bg-fuchsia-400/[0.07]",
    grad: "from-fuchsia-500 to-violet-400",
    cost: "৳০–অল্প",
    net: "মাঝে মাঝে",
    brain: "সেরা ব্যালেন্স",
    phone: "৪GB+ RAM",
    pros: [
      "৮০% কমান্ড ফ্রিতে ও সাথে সাথে — খরচ প্রায় শূন্য",
      "ইন্টারনেট না থাকলেও বেসিক কাজ চলে",
      "পরে key পেলে শুধু এক লাইন বদলালেই আপগ্রেড",
    ],
    cons: ["দুইটা সিস্টেম মেইনটেইন করতে হয়", "কোন কাজ কোথায় যাবে ঠিক করার লজিক লাগে"],
    tools: [
      { name: "Step 1: Rules", note: "সহজ কমান্ড → সরাসরি অ্যাকশন (০ms খরচ)" },
      { name: "Step 2: On-device AI", note: "রুল ফেল করলে → Gemma 2B চেষ্টা করে" },
      { name: "Step 3: Cloud API", note: "খুব জটিল হলে → Groq/OpenRouter (ঐচ্ছিক)" },
    ],
    code: `// HybridBrain.kt — ৩ ধাপের ফলব্যাক
suspend fun think(cmd: String): ActionPlan {
    // ১) রুল ইঞ্জিন — ফ্রি ও তাৎক্ষণিক
    ruleEngine.match(cmd)?.let { return it.toPlan() }

    // ২) অফলাইন AI — key লাগে না
    if (onDeviceLlm.isReady())
        return onDeviceLlm.plan(cmd)

    // ৩) ক্লাউড — শুধু খুব জটিল হলে (ঐচ্ছিক)
    return cloudApi?.plan(cmd) ?: ActionPlan.askForClarification()
}`,
  },
];

/* ================= COMPARISON ================= */

const compareRows = [
  { label: "খরচ", icon: Coins, values: ["৳০ চিরকাল", "৳০ (লিমিটেড)", "৳০ চিরকাল", "৳০–সামান্য"] },
  { label: "ইন্টারনেট", icon: WifiOff, values: ["লাগবে না", "সবসময় লাগবে", "লাগবে না", "মাঝে মাঝে"] },
  { label: "বুদ্ধি", icon: Gauge, values: ["মাঝারি–ভালো", "সেরা", "বেসিক", "সেরা ব্যালেন্স"] },
  { label: "ফোন", icon: Smartphone, values: ["৬GB+ RAM", "যেকোনো", "যেকোনো", "৪GB+"] },
  { label: "গতি", icon: Zap, values: ["১–৩ সেকেন্ড", "১–২ সেকেন্ড", "তাৎক্ষণিক", "মিশ্র"] },
  { label: "প্রাইভেসি", icon: ShieldCheck, values: ["১০০%", "মাঝারি", "১০০%", "ভালো"] },
];

/* ================= WIZARD ================= */

type Rec = {
  title: string;
  icon: typeof Cpu;
  accentText: string;
  grad: string;
  why: string;
  steps: string[];
};

function getRec(ram: number, freeKey: boolean): Rec {
  if (ram === 0) {
    return {
      title: "রুল ইঞ্জিন (পথ ০৩)",
      icon: Braces,
      accentText: "text-amber-300",
      grad: "from-amber-500 to-orange-400",
      why: "তোমার ফোনে অন-ডিভাইস AI ভারী হবে, তাই পিওর Kotlin রুল ইঞ্জিন সেরা — ৫০টা টেমপ্লেটেই দৈনন্দিন ৮০% কাজ হবে, একদম ফ্রিতে।",
      steps: ["ফেজ ২ এর Accessibility ইঞ্জিন আগে বানাও", "৫০টা কমান্ড টেমপ্লেট লেখো", "ভয়েস → টেক্সট → রুল ম্যাচ → অ্যাকশন", "পরে ফোন বদলালে AI যোগ করো"],
    };
  }
  if (ram === 1) {
    return freeKey
      ? {
          title: "রুল + Groq ফ্রি API (পথ ০২+০৩)",
          icon: Server,
          accentText: "text-cyan-300",
          grad: "from-cyan-500 to-sky-400",
          why: "মাঝারি ফোনে সবচেয়ে ভালো কম্বো — সহজ কাজ রুল ইঞ্জিনে ফ্রি, জটিল কাজ Groq এর শক্তিশালী ফ্রি মডেলে।",
          steps: ["groq.com এ GitHub দিয়ে সাইন আপ (২ মিনিট)", "রুল ইঞ্জিন দিয়ে শুরু করো", "জটিল কমান্ড Groq API তে পাঠাও", "ফ্রি লিমিটে ব্যক্তিগত ব্যবহার যথেষ্ট"],
        }
      : {
          title: "রুল + ছোট অফলাইন মডেল (পথ ০৩+০১)",
          icon: Cpu,
          accentText: "text-emerald-300",
          grad: "from-emerald-500 to-teal-400",
          why: "key ছাড়া মাঝারি ফোনে — রুল ইঞ্জিন মূল কাজ করবে, সাথে Gemma 2B এর মতো ছোট মডেল জটিল বাক্য সামলাবে।",
          steps: ["রুল ইঞ্জিন দিয়ে শুরু", "MediaPipe LLM যোগ করো (Gemma 2B)", "রুল ফেল করলে মডেল চেষ্টা করবে", "সবকিছু অফলাইনে ও ফ্রিতে"],
        };
  }
  return freeKey
    ? {
        title: "ফুল হাইব্রিড (পথ ০৪)",
        icon: GitMerge,
        accentText: "text-fuchsia-300",
        grad: "from-fuchsia-500 to-violet-400",
        why: "শক্তিশালী ফোন + ফ্রি key — তুমি পাচ্ছো সেরা সেটআপ! রুল ইঞ্জিন + Groq ব্রেইন = খরচ প্রায় শূন্য, বুদ্ধি সর্বোচ্চ।",
        steps: ["Groq ফ্রি key নাও", "রুল ইঞ্জিন → Groq ফলব্যাক সাজাও", "পরে চাইলে অফলাইন মডেলও যোগ করো", "মায়া হবে সত্যিকারের স্মার্ট এজেন্ট"],
      }
    : {
        title: "অফলাইন AI হাইব্রিড (পথ ০৪+০১)",
        icon: Cpu,
        accentText: "text-emerald-300",
        grad: "from-emerald-500 to-teal-400",
        why: "তোমার ফোন যথেষ্ট শক্তিশালী — রুল ইঞ্জিন + অফলাইন Gemma/Llama মডেল দিয়ে সম্পূর্ণ ফ্রি, সম্পূর্ণ প্রাইভেট মায়া বানাও।",
        steps: ["MediaPipe LLM দিয়ে Gemma মডেল নামাও", "রুল ইঞ্জিন → অফলাইন AI ফলব্যাক", "ইন্টারনেট লাগবেই না", "API key? ওটা কী জিনিস! 😄"],
      };
}

export default function NoApi() {
  const [active, setActive] = useState(3);
  const [ram, setRam] = useState<number | null>(null);
  const [freeKey, setFreeKey] = useState<boolean | null>(null);
  const p = paths[active];
  const rec = ram !== null && freeKey !== null ? getRec(ram, freeKey) : null;

  return (
    <section id="no-api" className="relative py-24 lg:py-32 overflow-hidden">
      {/* distinct bg for this section */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/[0.12] to-transparent" />
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-emerald-500/[0.07] blur-[120px]" />
      <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-amber-500/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* heading — no gradient text, solid emerald accent */}
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <span className="font-grotesk inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-300">
            <KeyRound className="h-3.5 w-3.5" />
            API KEY সমস্যা? সমাধান আছে
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            API Key পাইছো না? <span className="text-emerald-300">কোনো সমস্যাই না</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/55">
            শুধু নিজের ফোনের জন্য মায়া বানাতে পেমেন্ট কার্ড বা কঠিন key লাগবেই না।
            নিচের ৪টা পথের যেকোনো একটা নাও — সবগুলোই ফ্রি।
          </p>
        </motion.div>

        {/* path tabs */}
        <div className="mt-14 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((path, i) => (
            <button
              key={path.num}
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                active === i
                  ? `${path.accentBorder} ${path.accentBg}`
                  : "border-white/[0.08] bg-white/[0.02] hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <path.icon className={`h-6 w-6 ${active === i ? path.accentText : "text-white/40"}`} />
                <span className={`font-grotesk text-3xl font-bold ${active === i ? path.accentText : "text-white/10"}`}>
                  {path.num}
                </span>
              </div>
              <p className="mt-3 text-lg font-bold leading-tight">{path.title}</p>
              <p className={`font-grotesk text-[11px] tracking-[0.2em] ${active === i ? path.accentText : "text-white/30"}`}>
                {path.sub.toUpperCase()}
              </p>
              <span
                className={`font-grotesk mt-3 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider ${path.badgeColor}`}
              >
                {path.badge}
              </span>
            </button>
          ))}
        </div>

        {/* detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
            className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_1fr]"
          >
            {/* left — info */}
            <div className="glass rounded-3xl p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${p.grad} text-white`}>
                  <p.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold">
                    পথ {p.num} — {p.title}
                  </h3>
                  <p className="text-sm text-white/50">{p.tagline}</p>
                </div>
              </div>

              {/* quick stats */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "খরচ", value: p.cost, icon: Coins },
                  { label: "ইন্টারনেট", value: p.net, icon: WifiOff },
                  { label: "বুদ্ধি", value: p.brain, icon: Gauge },
                  { label: "ফোন", value: p.phone, icon: Smartphone },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3">
                    <s.icon className={`h-4 w-4 ${p.accentText}`} />
                    <p className="mt-2 text-sm font-semibold leading-tight">{s.value}</p>
                    <p className="text-[11px] text-white/40">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> সুবিধা
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {p.pros.map((t) => (
                      <li key={t} className="flex gap-2 text-sm leading-relaxed text-white/65">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.accentText}`} /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-rose-300">
                    <XCircle className="h-4 w-4" /> সীমাবদ্ধতা
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {p.cons.map((t) => (
                      <li key={t} className="flex gap-2 text-sm leading-relaxed text-white/55">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-rose-300/70" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* tools */}
              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="text-sm font-semibold text-white/80">যা ব্যবহার করবে</p>
                <div className="mt-3 space-y-2">
                  {p.tools.map((t) => (
                    <div key={t.name} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
                      <Download className={`mt-0.5 h-4 w-4 shrink-0 ${p.accentText}`} />
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-white/45">{t.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* right — code */}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a14]">
              <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3">
                <span className="h-3 w-3 rounded-full bg-rose-400/70" />
                <span className="h-3 w-3 rounded-full bg-amber-400/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                <span className={`font-mono2 ml-3 text-xs ${p.accentText}`}>পথ {p.num} এর কোড</span>
              </div>
              <pre className="font-mono2 flex-1 overflow-x-auto p-5 text-[12.5px] leading-[1.8] text-white/70">
                {p.code}
              </pre>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* comparison table */}
        <motion.div {...fadeUp} className="mt-16">
          <h3 className="text-center text-2xl font-bold sm:text-3xl">
            চার পথের <span className="text-emerald-300">সরাসরি তুলনা</span>
          </h3>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="px-5 py-4 text-sm font-semibold text-white/50">বিষয়</th>
                  {paths.map((path, i) => (
                    <th key={path.num} className="px-5 py-4">
                      <span className={`flex items-center gap-2 text-sm font-bold ${path.accentText}`}>
                        <path.icon className="h-4 w-4" />
                        {path.title}
                      </span>
                      {i === 3 && (
                        <span className="font-grotesk mt-1 inline-block rounded-full bg-fuchsia-400/15 px-2 py-0.5 text-[9px] tracking-widest text-fuchsia-300">
                          BEST
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, ri) => (
                  <tr key={row.label} className={`border-b border-white/[0.05] ${ri % 2 === 0 ? "bg-white/[0.015]" : ""}`}>
                    <td className="px-5 py-3.5 text-sm font-medium text-white/70">
                      <span className="flex items-center gap-2">
                        <row.icon className="h-4 w-4 text-white/35" />
                        {row.label}
                      </span>
                    </td>
                    {row.values.map((v, vi) => (
                      <td key={vi} className="px-5 py-3.5 text-sm text-white/55">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* wizard */}
        <motion.div {...fadeUp} className="mx-auto mt-16 max-w-4xl">
          <div className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10">
            <div className="absolute -top-20 right-0 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.08]">
                  <HelpCircle className="h-6 w-6 text-emerald-300" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold">কোন পথটা <span className="text-emerald-300">তোমার জন্য?</span></h3>
                  <p className="text-sm text-white/50">২টা প্রশ্নের উত্তর দাও — সাথে সাথে রেকমেন্ডেশন পাও</p>
                </div>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-white/80">১। তোমার ফোনে কত RAM?</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["৪GB এর নিচে", "৪–৬GB", "৬GB বা বেশি"].map((label, i) => (
                      <button
                        key={label}
                        onClick={() => setRam(i)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                          ram === i
                            ? "bg-emerald-400 text-[#06060c]"
                            : "border border-white/15 text-white/60 hover:border-emerald-400/50 hover:text-white"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/80">২। Groq এর ফ্রি key নিতে পারবে? (২ মিনিটের কাজ)</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["হ্যাঁ, চেষ্টা করবো", "না, key ছাড়াই চাই"].map((label, i) => (
                      <button
                        key={label}
                        onClick={() => setFreeKey(i === 0)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                          freeKey === (i === 0)
                            ? "bg-emerald-400 text-[#06060c]"
                            : "border border-white/15 text-white/60 hover:border-emerald-400/50 hover:text-white"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {rec ? (
                  <motion.div
                    key={rec.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-7 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${rec.grad} text-white`}>
                        <rec.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">তোমার জন্য পারফেক্ট</p>
                        <h4 className={`text-xl font-bold ${rec.accentText}`}>{rec.title}</h4>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{rec.why}</p>
                    <ol className="mt-4 space-y-2">
                      {rec.steps.map((s, i) => (
                        <li key={s} className="flex items-start gap-3 text-sm text-white/75">
                          <span className={`font-grotesk grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br ${rec.grad} text-[11px] font-bold text-white`}>
                            {i + 1}
                          </span>
                          {s}
                        </li>
                      ))}
                    </ol>
                    <a
                      href="#roadmap"
                      className={`mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${rec.grad} px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110`}
                    >
                      রোডম্যাপ দিয়ে শুরু করো
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </motion.div>
                ) : (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-7 rounded-2xl border border-dashed border-white/15 px-6 py-5 text-center text-sm text-white/40"
                  >
                    উপরের ২টা প্রশ্নের উত্তর দিলেই তোমার ফোনের জন্য সেরা পথটা বলে দেবো
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* bottom reassurance */}
        <motion.div {...fadeUp} className="mx-auto mt-10 max-w-3xl text-center">
          <p className="leading-relaxed text-white/50">
            <span className="font-semibold text-emerald-300">মনে রাখো:</span> রুল ইঞ্জিন দিয়ে শুরু করলে{" "}
            <span className="text-white/80">আজ থেকেই</span> মায়া কাজ শুরু করতে পারবে — কোনো key, কোনো খরচ, কোনো
            ইন্টারনেট ছাড়াই। ব্রেইন পরে যেকোনো সময় আপগ্রেড করা যায়।
          </p>
        </motion.div>
      </div>
    </section>
  );
}

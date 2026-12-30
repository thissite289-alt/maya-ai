import { motion } from "framer-motion";
import {
  Download,
  PackageOpen,
  MessagesSquare,
  FileText,
  Code2,
  Globe,
  Check,
  ArrowRight,
  HardDriveDownload,
  FolderOpen,
  Rocket,
  FolderGit2,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

const contents = [
  {
    icon: MessagesSquare,
    color: "text-fuchsia-300",
    title: "01-conversation-summary.md",
    desc: "আমাদের পুরো কথোপকথন — তোমার আইডিয়া থেকে প্রতিটা সিদ্ধান্ত, ধাপে ধাপে সাজানো",
  },
  {
    icon: FileText,
    color: "text-cyan-300",
    title: "02-full-plan.md",
    desc: "সম্পূর্ণ প্ল্যান: সম্ভাব্যতা, আর্কিটেকচার, API ছাড়া ৪ পথ, পারমিশন ও লেভেল মডেল, রোডম্যাপ, FAQ",
  },
  {
    icon: Code2,
    color: "text-emerald-300",
    title: "android-app/ (Kotlin সোর্স)",
    desc: "আসল অ্যাপের কোড — RuleEngine, HybridBrain, AccessibilityService, GroqClient, PermissionHelper, VoiceIO, MayaMemory",
  },
  {
    icon: Globe,
    color: "text-amber-300",
    title: "website/ (এই সাইটের সোর্স)",
    desc: "React + Vite + Tailwind সোর্স — কমান্ড সেন্টার সিমুলেটরসহ পুরো ওয়েবসাইট",
  },
];

const nextSteps = [
  { icon: FolderOpen, text: "ZIP টা খুলে README.md পড়ো — পুরো ছবি পরিষ্কার হয়ে যাবে" },
  { icon: Code2, text: "Android Studio তে android-app ফোল্ডার খুলে নিজের ফোনে রান করো" },
  { icon: FolderGit2, text: "GitHub এ রিপো বানিয়ে সব পুশ করে রাখো — তোমার প্রজেক্ট, তোমার নিয়ন্ত্রণ" },
  { icon: Rocket, text: "রোডম্যাপের ফেজ ধরে একটা একটা ফিচার যোগ করে মায়াকে বড় করো" },
];

const tree = `maya-ai-a-to-z/
├── README.md                    ← শুরু এখান থেকে
├── 01-conversation-summary.md   ← আমাদের কথোপকথন A to Z
├── 02-full-plan.md              ← সম্পূর্ণ প্ল্যান
├── android-app/                 ← Kotlin অ্যাপ
│   ├── README.md
│   └── app/src/main/java/com/maya/
│       ├── MainActivity.kt
│       ├── brain/    RuleEngine · HybridBrain
│       │             GroqClient · OnDeviceLlm
│       ├── engine/   AccessibilityService
│       │             ActionExecutor
│       ├── voice/    VoiceIO
│       ├── security/ PermissionHelper
│       └── data/     MayaMemory
└── website/                     ← এই ওয়েবসাইটের সোর্স`;

export default function DownloadSection() {
  return (
    <section id="download" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/[0.15] to-transparent" />
      <div className="absolute left-1/2 top-10 h-80 w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <span className="font-grotesk inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-violet-300">
            <PackageOpen className="h-3.5 w-3.5" />
            সম্পূর্ণ প্যাকেজ
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            পুরো প্রজেক্ট <span className="text-violet-300">এক ক্লিকে ডাউনলোড</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/55">
            আমাদের কথোপকথন, সম্পূর্ণ প্ল্যান, আসল Kotlin অ্যাপের সোর্স কোড আর এই
            ওয়েবসাইটের সোর্স — <span className="text-white">A to Z সব এক ZIP এ</span>।
          </p>
        </motion.div>

        <motion.div {...fadeUp} className="mx-auto mt-12 max-w-4xl">
          <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />
            <div className="relative flex flex-col items-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-3xl bg-violet-500 text-white shadow-2xl">
                <HardDriveDownload className="h-10 w-10" />
              </span>
              <h3 className="font-grotesk mt-5 text-2xl font-bold">maya-ai-a-to-z.zip</h3>
              <p className="font-grotesk mt-1 text-sm text-white/45">~৯০ KB · ৫৬টি ফাইল · বাংলা ডকুমেন্ট + Kotlin সোর্স</p>

              <a
                href="downloads/maya-ai-a-to-z.zip"
                download="maya-ai-a-to-z.zip"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-violet-500 px-9 py-4 text-lg font-bold text-white transition hover:bg-violet-400 hover:shadow-[0_0_45px_-8px_rgba(139,92,246,0.8)]"
              >
                <Download className="h-6 w-6 transition-transform group-hover:translate-y-0.5" />
                ZIP ডাউনলোড করো
              </a>
              <p className="mt-3 text-xs text-white/35">এক ক্লিকেই নেমে যাবে — কোনো সাইন-আপ লাগবে না</p>
            </div>
          </div>
        </motion.div>

        <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2">
          {contents.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="glass flex gap-4 rounded-3xl p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                <c.icon className={`h-5 w-5 ${c.color}`} />
              </span>
              <div>
                <p className="font-grotesk text-sm font-bold">{c.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/50">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp} className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a14]">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-rose-400/70" />
            <span className="h-3 w-3 rounded-full bg-amber-400/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
            <span className="font-mono2 ml-3 text-xs text-white/40">ZIP এর ভেতরে যা পাবে</span>
          </div>
          <pre className="font-mono2 overflow-x-auto p-6 text-[12.5px] leading-[1.75] text-white/65">{tree}</pre>
        </motion.div>

        <motion.div {...fadeUp} className="mx-auto mt-8 max-w-5xl">
          <h3 className="text-center text-xl font-bold">ডাউনলোডের পর কী করবে?</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {nextSteps.map((s, i) => (
              <div key={s.text} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5">
                <span className="font-grotesk grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="flex items-start gap-2 text-sm leading-relaxed text-white/70">
                  <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                  {s.text}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-white/40">
            <Check className="h-4 w-4 text-emerald-300" />
            সবকিছু তোমার নিজের ফোন আর নিজের ব্যবহারের জন্য — নিরাপদে রাখো
            <ArrowRight className="h-4 w-4 text-white/25" />
          </p>
        </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Mic,
  Send,
  Check,
  Loader2,
  ChevronRight,
  Zap,
  ShieldCheck,
  Clock3,
  Smartphone,
  ArrowDown,
} from "lucide-react";

type Demo = {
  id: number;
  cmd: string;
  steps: string[];
  reply: string;
};

const DEMOS: Demo[] = [
  {
    id: 1,
    cmd: "WhatsApp খুলে রাহাতকে 'আসসালামু আলাইকুম, কাল দেখা হবে' মেসেজ দাও",
    steps: [
      "WhatsApp অ্যাপ লঞ্চ করছি",
      "চ্যাট লিস্টে 'রাহাত' খুঁজছি",
      "চ্যাট খুলে ফেললাম",
      "মেসেজ টাইপ করছি",
      "পাঠিয়ে দিলাম",
    ],
    reply: "হয়ে গেছে! রাহাতকে তোমার মেসেজ পাঠিয়ে দিয়েছি।",
  },
  {
    id: 2,
    cmd: "Wi-Fi চালু করে ব্রাইটনেস ৭০% করে দাও",
    steps: [
      "কুইক সেটিংস প্যানেল খুলছি",
      "Wi-Fi টগল অন করছি",
      "ব্রাইটনেস স্লাইডার ৭০% এ নিচ্ছি",
    ],
    reply: "দুটোই হয়ে গেছে — Wi-Fi অন, ব্রাইটনেস ৭০%।",
  },
  {
    id: 3,
    cmd: "কাল সকাল ৭টায় 'জিমে যাও' অ্যালার্ম দাও",
    steps: [
      "ঘড়ি (Clock) অ্যাপ খুলছি",
      "নতুন অ্যালার্ম তৈরি করছি",
      "সময় সেট করছি — ৭:০০ AM",
      "লেবেল দিচ্ছি 'জিমে যাও'",
    ],
    reply: "অ্যালার্ম সেট! কাল সকাল ৭টায় বাজবে।",
  },
  {
    id: 4,
    cmd: "স্ক্রিনশট নিয়ে গ্যালারিতে সেভ করো",
    steps: [
      "স্ক্রিন ক্যাপচার করছি",
      "ছবি প্রসেস করছি",
      "DCIM ফোল্ডারে সেভ করছি",
    ],
    reply: "স্ক্রিনশট নেওয়া ও সেভ করা শেষ!",
  },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function PhoneDemo() {
  const [active, setActive] = useState<Demo>(DEMOS[0]);
  const [phase, setPhase] = useState<"idle" | "typing" | "thinking" | "acting" | "done">("idle");
  const [typed, setTyped] = useState("");
  const [stepsDone, setStepsDone] = useState(0);
  const runId = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const run = async (demo: Demo) => {
    const id = ++runId.current;
    setActive(demo);
    setPhase("typing");
    setTyped("");
    setStepsDone(0);

    // typing effect
    for (let i = 1; i <= demo.cmd.length; i++) {
      if (runId.current !== id) return;
      setTyped(demo.cmd.slice(0, i));
      await sleep(18);
    }
    await sleep(350);
    if (runId.current !== id) return;

    setPhase("thinking");
    await sleep(1100);
    if (runId.current !== id) return;

    setPhase("acting");
    for (let s = 1; s <= demo.steps.length; s++) {
      if (runId.current !== id) return;
      setStepsDone(s);
      await sleep(620);
    }
    if (runId.current !== id) return;
    setPhase("done");
  };

  useEffect(() => {
    const t = setTimeout(() => run(DEMOS[0]), 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [typed, stepsDone, phase]);

  const busy = phase === "typing" || phase === "thinking" || phase === "acting";

  return (
    <div className="relative mx-auto w-[320px] sm:w-[360px]">
      {/* glow */}
      <div className="absolute -inset-10 rounded-[3rem] bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/20 to-cyan-400/20 blur-3xl" />
      <div className="absolute -top-6 -right-6 h-28 w-28 rounded-full border border-fuchsia-400/30 animate-pulse-ring" />

      <div className="relative rounded-[2.6rem] border border-white/15 bg-[#0a0a14] p-2.5 shadow-2xl">
        <div className="rounded-[2.1rem] bg-[#08080f] overflow-hidden">
          {/* status bar */}
          <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] text-white/50 font-grotesk">
            <span>9:41</span>
            <div className="h-5 w-24 rounded-full bg-black border border-white/10" />
            <span className="flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-cyan-300" /> 87%
            </span>
          </div>

          {/* Maya header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-white/5">
            <div className="relative grid h-10 w-10 place-items-center rounded-2xl ring-conic p-[2px]">
              <span className="grid h-full w-full place-items-center rounded-[14px] bg-[#0c0c16]">
                <Sparkles className="h-5 w-5 text-fuchsia-300" />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-[#08080f]" />
            </div>
            <div className="leading-tight">
              <p className="font-semibold">মায়া</p>
              <p className="text-[11px] text-emerald-300">অনলাইন • ফুল কন্ট্রোল মোড</p>
            </div>
            <Mic className="ml-auto h-5 w-5 text-white/40" />
          </div>

          {/* chat area */}
          <div ref={scrollRef} className="chat-scroll h-[330px] overflow-y-auto px-4 py-4 space-y-3">
            {/* user bubble */}
            <AnimatePresence>
              {typed && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-end"
                >
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-violet-500 to-fuchsia-500 px-4 py-2.5 text-[13px] leading-relaxed text-white shadow-lg">
                    {typed}
                    {phase === "typing" && <span className="typing-caret" />}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* thinking */}
            {phase === "thinking" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-white/50 text-xs px-1">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-fuchsia-300" />
                মায়া চিন্তা করছে...
              </motion.div>
            )}

            {/* action log */}
            {(phase === "acting" || phase === "done") && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-3"
              >
                <p className="font-grotesk text-[10px] uppercase tracking-[0.25em] text-cyan-300 mb-2">
                  Action Log
                </p>
                <ul className="space-y-1.5">
                  {active.steps.slice(0, stepsDone).map((s, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 text-[12px] text-white/75"
                    >
                      <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-400/20">
                        <Check className="h-2.5 w-2.5 text-emerald-300" />
                      </span>
                      {s}
                    </motion.li>
                  ))}
                  {phase === "acting" && stepsDone < active.steps.length && (
                    <li className="flex items-center gap-2 text-[12px] text-white/40">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-fuchsia-300" />
                      কাজ চলছে...
                    </li>
                  )}
                </ul>
              </motion.div>
            )}

            {/* reply */}
            {phase === "done" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-fuchsia-400/20 bg-fuchsia-500/10 px-4 py-2.5 text-[13px] leading-relaxed text-fuchsia-100">
                  {active.reply}
                </div>
              </motion.div>
            )}

            {phase === "idle" && (
              <p className="text-center text-xs text-white/30 pt-8">
                নিচের কমান্ডে ক্লিক করো — মায়া লাইভ কাজ করে দেখাবে
              </p>
            )}
          </div>

          {/* command chips */}
          <div className="border-t border-white/5 px-4 py-3">
            <div className="flex gap-2 overflow-x-auto pb-1 chat-scroll">
              {DEMOS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => !busy && run(d)}
                  disabled={busy}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] transition ${
                    active.id === d.id
                      ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white"
                      : "border border-white/15 text-white/60 hover:border-fuchsia-400/50 hover:text-white"
                  } ${busy ? "opacity-50" : ""}`}
                >
                  {d.cmd.split(" ").slice(0, 3).join(" ")}...
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5">
              <span className="text-xs text-white/35 flex-1">মায়াকে বলো...</span>
              <Mic className="h-4 w-4 text-fuchsia-300" />
              <Send className="h-4 w-4 text-white/40" />
            </div>
          </div>
        </div>
      </div>

      {/* floating badges */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-8 top-16 hidden sm:flex glass-strong items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs"
      >
        <ShieldCheck className="h-4 w-4 text-emerald-300" />
        Accessibility Engine
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-6 bottom-24 hidden sm:flex glass-strong items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs"
      >
        <Clock3 className="h-4 w-4 text-cyan-300" />
        ২৪/৭ ব্যাকগ্রাউন্ড
      </motion.div>
    </div>
  );
}

const stats = [
  { icon: Zap, value: "৯০%+", label: "কাজ সম্ভব" },
  { icon: Smartphone, value: "Android 8+", label: "সব ফোনে চলবে" },
  { icon: Clock3, value: "৬ ফেজ", label: "রোডম্যাপ" },
  { icon: ShieldCheck, value: "১০০%", label: "নিজের ফোনে" },
];

const marqueeItems = [
  "অ্যাপ খোলা", "মেসেজ পাঠানো", "কল করা", "ফাইল খোঁজা", "স্ক্রিনশট",
  "Wi-Fi কন্ট্রোল", "অ্যালার্ম", "ওয়েব ব্রাউজ", "নোটিফিকেশন পড়া",
  "ভয়েস কমান্ড", "সেটিং বদলানো", "স্ক্রল ও ট্যাপ",
  "অফলাইন AI ব্রেইন", "API key ছাড়াই ফ্রি", "রুল ইঞ্জিন",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* bg */}
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-fuchsia-600/15 blur-[120px]" />
      <div className="absolute bottom-0 -right-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-medium text-fuchsia-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-400" />
              </span>
              ফুল মোবাইল কন্ট্রোল • ANDROID AI AGENT
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
            >
              মায়া —<br />
              <span className="text-gradient">তুমি বলবে,</span>
              <br />
              বাকি সব ও করবে
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/60"
            >
              মায়া হলো তোমার ফোনের জন্য তৈরি একটি এআই এজেন্ট। ভয়েস বা টেক্সটে নির্দেশ
              দিলেই সে অ্যাপ খুলবে, মেসেজ পাঠাবে, ফাইল খুঁজবে, সেটিং বদলাবে —{" "}
              <span className="text-white font-medium">A to Z সব কাজ নিজে নিজে</span> করে
              ফেলবে। তোমার API, তোমার নিয়ন্ত্রণ।
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#command-center"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white transition hover:brightness-110 hover:shadow-[0_0_40px_-8px_rgba(217,70,239,0.8)]"
              >
                মায়াকে কমান্ড দাও
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#possible"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
              >
                এটা কি সম্ভব?
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl px-4 py-3.5">
                  <s.icon className="h-4 w-4 text-fuchsia-300" />
                  <p className="font-grotesk mt-2 text-lg font-bold leading-none">{s.value}</p>
                  <p className="mt-1 text-[11px] text-white/45">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* right — phone */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          >
            <PhoneDemo />
          </motion.div>
        </div>

        {/* marquee */}
        <div className="mask-fade-x mt-20 overflow-hidden">
          <div className="flex w-max animate-marquee gap-3">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={i}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/55"
              >
                <Sparkles className="h-3.5 w-3.5 text-fuchsia-300/70" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#possible" className="flex flex-col items-center gap-1 text-white/35 transition hover:text-white/70">
            <span className="text-xs">নিচে স্ক্রল করো</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

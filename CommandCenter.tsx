import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Play,
  Pause,
  Camera,
  Images,
  FolderOpen,
  Settings,
  Clock3,
  Music,
  Globe,
  MapPin,
  Wifi,
  WifiOff,
  Bluetooth,
  Zap,
  Send,
  ShieldAlert,
  ShieldCheck,
  Ban,
  Lock,
  Check,
  X,
  Bot,
  Sparkles,
  GraduationCap,
  Trophy,
  RotateCcw,
  Phone as PhoneIcon,
  Trash2,
  FileText,
  Bell,
  CheckCircle2,
  Command,
  BrainCircuit,
  TrendingUp,
  ClipboardCheck,
  ChevronLeft,
  Share2,
  Star,
  type LucideIcon,
} from "lucide-react";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const BN = "০১২৩৪৫৬৭৮৯";
const toEnDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d)));
const toBnDigits = (s: string) => s.replace(/[0-9]/g, (d) => BN[Number(d)]);
const numIn = (s: string) => {
  const m = toEnDigits(s).match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
};

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

/* ---------------- levels ---------------- */
const LEVELS = [
  { lvl: 1, name: "শিক্ষানবিশ", xp: 0, skills: ["অ্যাপ খোলা/বন্ধ", "হোম ও ব্যাক", "Wi-Fi / Bluetooth", "ভলিউম"] },
  { lvl: 2, name: "সহকারী", xp: 30, skills: ["ব্রাইটনেস", "স্ক্রিনশট", "ক্যামেরায় ছবি", "অ্যালার্ম"] },
  { lvl: 3, name: "দক্ষ এজেন্ট", xp: 70, skills: ["মেসেজ পাঠানো *", "কল করা *", "গান ও ভিডিও"] },
  { lvl: 4, name: "বিশেষজ্ঞ", xp: 130, skills: ["ফাইল ডিলিট *", "লোকেশন শেয়ার *"] },
  { lvl: 5, name: "মাস্টার এজেন্ট", xp: 200, skills: ["পেমেন্ট সহায়তা *"] },
];

type AppId = "home" | "whatsapp" | "youtube" | "camera" | "gallery" | "files" | "settings" | "clock" | "music" | "browser" | "maps" | "bkash";

const APPS: { id: Exclude<AppId, "home" | "bkash">; name: string; icon: LucideIcon; bg: string }[] = [
  { id: "whatsapp", name: "WhatsApp", icon: MessageCircle, bg: "bg-emerald-500" },
  { id: "youtube", name: "YouTube", icon: Play, bg: "bg-red-500" },
  { id: "camera", name: "Camera", icon: Camera, bg: "bg-zinc-600" },
  { id: "gallery", name: "Gallery", icon: Images, bg: "bg-amber-500" },
  { id: "files", name: "Files", icon: FolderOpen, bg: "bg-sky-500" },
  { id: "settings", name: "Settings", icon: Settings, bg: "bg-slate-500" },
  { id: "clock", name: "Clock", icon: Clock3, bg: "bg-indigo-500" },
  { id: "music", name: "Music", icon: Music, bg: "bg-rose-500" },
  { id: "browser", name: "Browser", icon: Globe, bg: "bg-cyan-600" },
  { id: "maps", name: "Maps", icon: MapPin, bg: "bg-teal-600" },
];

const APP_KEYS: [AppId, string[]][] = [
  ["whatsapp", ["whatsapp", "হোয়াটসঅ্যাপ", "হোয়াটস"]],
  ["youtube", ["youtube", "ইউটিউব"]],
  ["camera", ["camera", "ক্যামেরা"]],
  ["gallery", ["gallery", "গ্যালারি"]],
  ["files", ["files", "ফাইল"]],
  ["settings", ["settings", "সেটিং"]],
  ["clock", ["clock", "ঘড়ি"]],
  ["music", ["music", "মিউজিক", "গানের অ্যাপ"]],
  ["browser", ["browser", "ব্রাউজার", "chrome", "গুগল"]],
  ["maps", ["maps", "ম্যাপ", "map"]],
];

const CONTACTS = ["রাহাত", "মা", "বাবা", "সাকিব", "জিয়া"];
const REPLIES: Record<string, string> = {
  রাহাত: "ওকে ভাই, কাল দেখা হবে ইনশাআল্লাহ 👍",
  মা: "আচ্ছা বাবা, খেয়েছিস তো? ❤️",
  বাবা: "ঠিক আছে, জানিয়ে দিলে ভালো করলে।",
  সাকিব: "হুম পাইছি! ধন্যবাদ 👍",
  জিয়া: "আচ্ছা! পরে কথা হবে।",
};

const PHOTO_GRADS = [
  "from-orange-400 to-rose-500",
  "from-cyan-400 to-blue-600",
  "from-emerald-400 to-teal-600",
  "from-violet-500 to-fuchsia-500",
  "from-amber-300 to-orange-500",
  "from-sky-400 to-indigo-500",
];

type Sensitivity = "safe" | "sensitive" | "high" | "blocked";

interface Intent {
  id: string;
  label: string;
  desc?: string;
  sensitivity: Sensitivity;
  minLevel: number;
  skill: string;
  xp: number;
  steps: string[];
  success: string;
  apply: () => void;
}

type LogKind = "user" | "maya" | "step" | "ok" | "warn" | "err" | "notif";
interface LogEntry {
  id: number;
  kind: LogKind;
  text: string;
}

interface FileItem {
  id: number;
  name: string;
  size: string;
}

const sensLabel = (s: Sensitivity) =>
  s === "safe"
    ? "SAFE → সরাসরি এক্সিকিউট"
    : s === "sensitive"
      ? "SENSITIVE → অনুমতি লাগবে"
      : s === "high"
        ? "HIGH SENSITIVE → অনুমতি + সতর্কতা"
        : "BLOCKED → নিরাপত্তা নীতি";

const CHIPS: { group: string; items: { label: string; cmd: string }[] }[] = [
  {
    group: "সহজ কাজ (L1–L2)",
    items: [
      { label: "WhatsApp খোলো", cmd: "WhatsApp খোলো" },
      { label: "Wi-Fi বন্ধ করো", cmd: "Wi-Fi বন্ধ করো" },
      { label: "ব্রাইটনেস ৭০%", cmd: "ব্রাইটনেস ৭০% করো" },
      { label: "স্ক্রিনশট নাও", cmd: "স্ক্রিনশট নাও" },
      { label: "ছবি তোলো", cmd: "একটা ছবি তোলো" },
      { label: "অ্যালার্ম দাও", cmd: "সকাল ৭টায় অ্যালার্ম দাও" },
    ],
  },
  {
    group: "সেনসিটিভ (L3+ · অনুমতি লাগবে)",
    items: [
      { label: "রাহাতকে মেসেজ", cmd: "রাহাতকে মেসেজ দাও 'কাল দেখা হবে'" },
      { label: "মাকে কল", cmd: "মাকে কল করো" },
      { label: "গান চালাও", cmd: "একটা গান চালাও" },
      { label: "ফাইল ডিলিট", cmd: "সিনেমা.mp4 ফাইলটা ডিলিট করো" },
      { label: "লোকেশন শেয়ার", cmd: "আমার লোকেশন শেয়ার করো" },
      { label: "বিকাশে টাকা", cmd: "বিকাশে ৫০০ টাকা পাঠাও" },
    ],
  },
];

export default function CommandCenter() {
  /* ---- phone state ---- */
  const [screen, setScreen] = useState<AppId>("home");
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(false);
  const [brightness, setBrightness] = useState(85);
  const [volume, setVolume] = useState(60);
  const [alarm, setAlarm] = useState<{ time: string; label: string } | null>(null);
  const [chatContact, setChatContact] = useState("রাহাত");
  const [messages, setMessages] = useState<{ id: number; from: "me" | "them"; text: string }[]>([
    { id: 1, from: "them", text: "কী খবর? অনেকদিন দেখা নাই!" },
  ]);
  const [files, setFiles] = useState<FileItem[]>([
    { id: 1, name: "সিনেমা.mp4", size: "১.২ GB" },
    { id: 2, name: "রিপোর্ট.pdf", size: "২.৪ MB" },
    { id: 3, name: "ছবি-ব্যাকআপ.zip", size: "৮৫০ MB" },
    { id: 4, name: "প্রিয়-গান.mp3", size: "৬.১ MB" },
    { id: 5, name: "নোটস.docx", size: "১২০ KB" },
  ]);
  const [photos, setPhotos] = useState<{ grad: string; label: string }[]>([
    { grad: PHOTO_GRADS[0], label: "ছবি" },
    { grad: PHOTO_GRADS[1], label: "ছবি" },
    { grad: PHOTO_GRADS[3], label: "ছবি" },
    { grad: PHOTO_GRADS[4], label: "ছবি" },
  ]);
  const [musicOn, setMusicOn] = useState(false);
  const [ytOn, setYtOn] = useState(false);
  const [calling, setCalling] = useState<string | null>(null);
  const [flash, setFlash] = useState(false);
  const [locShared, setLocShared] = useState(false);
  const [cursorStep, setCursorStep] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());

  /* ---- maya state ---- */
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<{ intent: Intent; raw: string } | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, kind: "maya", text: "আসসালামু আলাইকুম! আমি মায়া। সেফ কাজ বললেই সাথে সাথে করবো, সেনসিটিভ কাজের আগে তোমার অনুমতি নেবো।" },
    { id: 2, kind: "notif", text: "টিপস: প্রথমে সহজ কমান্ডগুলো দাও — XP পেয়ে আমি লেভেল আপ করে নতুন স্কিল শিখবো!" },
  ]);
  const [trace, setTrace] = useState<string[]>([]);
  const [xp, setXp] = useState(0);
  const [learned, setLearned] = useState<string[]>([]);
  const [stats, setStats] = useState({ done: 0, asked: 0, rejected: 0, refused: 0 });
  const [levelFlash, setLevelFlash] = useState(0);

  const idRef = useRef(100);
  const chatRef = useRef<HTMLDivElement>(null);
  const prevLevelRef = useRef(1);

  const level = useMemo(() => {
    let cur = LEVELS[0];
    for (const l of LEVELS) if (xp >= l.xp) cur = l;
    return cur;
  }, [xp]);
  const nextLevel = LEVELS[level.lvl] ?? null;
  const progress = nextLevel
    ? Math.min(100, Math.round(((xp - level.xp) / (nextLevel.xp - level.xp)) * 100))
    : 100;

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [logs, pending]);

  useEffect(() => {
    if (level.lvl > prevLevelRef.current) {
      prevLevelRef.current = level.lvl;
      setLevelFlash(level.lvl);
      pushLog("maya", `লেভেল আপ! আমি এখন লেভেল ${toBnDigits(String(level.lvl))} — "${level.name}"। নতুন স্কিল আনলক হয়েছে: ${level.skills.join(", ")}`);
      const t = setTimeout(() => setLevelFlash(0), 4500);
      return () => clearTimeout(t);
    }
  }, [level]); // eslint-disable-line react-hooks/exhaustive-deps

  const pushLog = (kind: LogKind, text: string) =>
    setLogs((p) => [...p.slice(-80), { id: ++idRef.current, kind, text }]);

  const timeStr = `${toBnDigits(String(now.getHours() % 12 === 0 ? 12 : now.getHours() % 12))}:${toBnDigits(String(now.getMinutes()).padStart(2, "0"))}`;

  /* ---------------- rule engine ---------------- */
  function parse(raw: string): Intent | null {
    const t = raw.toLowerCase().trim();
    const has = (...ws: string[]) => ws.some((w) => t.includes(w));

    // BLOCKED
    if (has("পাসওয়ার্ড বের", "পাসওয়ার্ড ভাঙ", "পাসওয়ার্ড দাও", "হ্যাক", "ওটিপি বের", "otp বের", "পিন বের", "পিন ভাঙ"))
      return { id: "blocked", label: "নিষিদ্ধ কাজ", sensitivity: "blocked", minLevel: 1, skill: "—", xp: 0, steps: [], success: "", apply: () => {} };

    // PAYMENT (high)
    if (has("টাকা পাঠা", "পেমেন্ট", "payment", "send money", "ট্রান্সফার", "বিকাশে টাকা")) {
      const amount = numIn(t) ?? 500;
      return {
        id: "payment",
        label: `বিকাশে ৳${toBnDigits(String(amount))} পাঠানো`,
        desc: `বিকাশ অ্যাপে ৳${toBnDigits(String(amount))} এর পেমেন্ট স্ক্রিন পর্যন্ত নিয়ে যাবো। PIN তুমি নিজে দেবে — ওখানে আমি ঢুকি না।`,
        sensitivity: "high",
        minLevel: 5,
        skill: "পেমেন্ট সহায়তা",
        xp: 20,
        steps: ["বিকাশ অ্যাপ খুলছি", "পেমেন্ট স্ক্রিনে নিচ্ছি", `৳${toBnDigits(String(amount))} বসাচ্ছি`, "PIN এর জায়গায় থামছি"],
        success: `৳${toBnDigits(String(amount))} এর পেমেন্ট স্ক্রিন তৈরি! শেষ ধাপে PIN টা তুমি নিজে দাও — ওই জায়গায় আমি কখনো ঢুকি না, এটা তোমার সুরক্ষা।`,
        apply: () => setScreen("bkash"),
      };
    }

    // DELETE FILE (high)
    if (has("ডিলিট", "মুছে ফেল", "মুছ", "delete")) {
      const target = files.find((f) => t.includes(f.name.toLowerCase()) || t.includes(f.name.split(".")[0])) ?? files[0];
      return {
        id: "delete",
        label: target ? `ফাইল ডিলিট: ${target.name}` : "ফাইল ডিলিট",
        desc: target ? `"${target.name}" (${target.size}) স্থায়ীভাবে মুছে ফেলা হবে। ফিরে পাওয়া যাবে না।` : "ডিলিট করার মতো ফাইল নেই।",
        sensitivity: "high",
        minLevel: 4,
        skill: "ফাইল ডিলিট",
        xp: 20,
        steps: ["ফাইল ম্যানেজার খুলছি", target ? `"${target.name}" সিলেক্ট করছি` : "ফাইল খুঁজছি", "ডিলিট নিশ্চিত করছি"],
        success: target ? `"${target.name}" ডিলিট হয়ে গেছে। ফাইল লিস্ট আপডেট হয়েছে।` : "ডিলিট করার মতো কোনো ফাইল বাকি নেই।",
        apply: () => {
          if (target) setFiles((p) => p.filter((f) => f.id !== target.id));
          setScreen("files");
        },
      };
    }

    // LOCATION SHARE
    if (has("লোকেশন", "location", "ঠিকানা শেয়ার"))
      return {
        id: "location",
        label: "লাইভ লোকেশন শেয়ার",
        desc: "তোমার বর্তমান লোকেশন শেয়ার করা হবে। প্রাইভেসির জন্য এটা সেনসিটিভ।",
        sensitivity: "sensitive",
        minLevel: 4,
        skill: "লোকেশন শেয়ার",
        xp: 15,
        steps: ["ম্যাপ খুলছি", "GPS লোকেশন নিচ্ছি", "শেয়ার লিংক তৈরি করছি"],
        success: "লোকেশন শেয়ার করা হয়েছে (ডেমো)। ম্যাপে তোমার অবস্থান দেখা যাচ্ছে।",
        apply: () => {
          setScreen("maps");
          setLocShared(true);
        },
      };

    // CALL (sensitive)
    if (has("কল কর", "কল দাও", "call", "ফোন কর")) {
      const contact = CONTACTS.find((c) => t.includes(c)) ?? "রাহাত";
      return {
        id: "call",
        label: `${contact} কে কল`,
        desc: `${contact} কে এখনই কল করা হবে।`,
        sensitivity: "sensitive",
        minLevel: 3,
        skill: "কল করা",
        xp: 15,
        steps: ["ফোন অ্যাপ খুলছি", `${contact} এর নম্বর খুঁজছি`, "কল লাগাচ্ছি"],
        success: `${contact} কে কল করা হচ্ছে...`,
        apply: () => {
          setCalling(contact);
          setTimeout(() => {
            setCalling(null);
            pushLog("ok", `${contact} এর সাথে কল শেষ হয়েছে (ডেমো)।`);
          }, 4500);
        },
      };
    }

    // MESSAGE (sensitive)
    if (has("মেসেজ", "message", "sms")) {
      const contact = CONTACTS.find((c) => t.includes(c)) ?? "রাহাত";
      const quoted = raw.match(/['"]([^'"]+)['"]/);
      const afterBolo = t.includes("বলো") ? raw.split("বলো")[1]?.trim().replace(/^[যে:,\s]+/, "") : "";
      const text = quoted?.[1] ?? (afterBolo && afterBolo.length > 1 ? afterBolo : "আসসালামু আলাইকুম! কেমন আছো? 🙂");
      return {
        id: "message",
        label: `${contact} কে মেসেজ`,
        desc: `${contact} কে এই মেসেজটি যাবে: "${text}"`,
        sensitivity: "sensitive",
        minLevel: 3,
        skill: "মেসেজ পাঠানো",
        xp: 15,
        steps: ["WhatsApp খুলছি", `${contact} এর চ্যাট খুঁজছি`, "মেসেজ টাইপ করছি", "পাঠিয়ে দিচ্ছি"],
        success: `${contact} কে মেসেজ পাঠানো হয়েছে! উত্তর এলে জানিয়ে দেবো।`,
        apply: () => {
          setScreen("whatsapp");
          setChatContact(contact);
          setMessages((p) => [...p, { id: Date.now(), from: "me", text }]);
          setTimeout(() => {
            setMessages((p) => [...p, { id: Date.now() + 1, from: "them", text: REPLIES[contact] }]);
            pushLog("notif", `${contact} রিপ্লাই দিয়েছে — WhatsApp চেক করো!`);
          }, 4000);
        },
      };
    }

    // WIFI
    if (has("wi-fi", "wifi", "ওয়াইফাই", "ওয়াই-ফাই")) {
      const off = has("বন্ধ", "off", "বন্দ", "নিভা");
      return {
        id: "wifi",
        label: off ? "Wi-Fi বন্ধ" : "Wi-Fi চালু",
        sensitivity: "safe",
        minLevel: 1,
        skill: "Wi-Fi কন্ট্রোল",
        xp: 10,
        steps: ["কুইক সেটিংস খুলছি", off ? "Wi-Fi টগল অফ করছি" : "Wi-Fi টগল অন করছি"],
        success: off ? "Wi-Fi বন্ধ করা হয়েছে। স্ট্যাটাস বারে দেখো!" : "Wi-Fi চালু করা হয়েছে!",
        apply: () => setWifi(!off),
      };
    }

    // BLUETOOTH
    if (has("bluetooth", "ব্লুটুথ")) {
      const off = has("বন্ধ", "off", "বন্দ");
      return {
        id: "bluetooth",
        label: off ? "Bluetooth বন্ধ" : "Bluetooth চালু",
        sensitivity: "safe",
        minLevel: 1,
        skill: "Bluetooth কন্ট্রোল",
        xp: 10,
        steps: ["কুইক সেটিংস খুলছি", off ? "Bluetooth অফ করছি" : "Bluetooth অন করছি"],
        success: off ? "Bluetooth বন্ধ হয়েছে।" : "Bluetooth চালু হয়েছে!",
        apply: () => setBt(!off),
      };
    }

    // BRIGHTNESS
    if (has("ব্রাইটনেস", "brightness", "স্ক্রিনের আলো")) {
      const n = numIn(t);
      const target = n ?? (has("কমাও", "কম") ? Math.max(10, brightness - 30) : has("বাড়াও", "বেশি") ? Math.min(100, brightness + 30) : 70);
      return {
        id: "brightness",
        label: `ব্রাইটনেস ${toBnDigits(String(target))}%`,
        sensitivity: "safe",
        minLevel: 2,
        skill: "ব্রাইটনেস",
        xp: 10,
        steps: ["সেটিংস খুলছি", `ব্রাইটনেস স্লাইডার ${toBnDigits(String(target))}% এ নিচ্ছি`],
        success: `ব্রাইটনেস ${toBnDigits(String(target))}% করা হয়েছে — ফোনের স্ক্রিনেই ফল দেখো!`,
        apply: () => setBrightness(target),
      };
    }

    // VOLUME
    if (has("ভলিউম", "volume", "সাউন্ড")) {
      const n = numIn(t);
      const target = n ?? (has("কমাও", "কম") ? Math.max(0, volume - 30) : Math.min(100, volume + 30));
      return {
        id: "volume",
        label: `ভলিউম ${toBnDigits(String(target))}%`,
        sensitivity: "safe",
        minLevel: 1,
        skill: "ভলিউম কন্ট্রোল",
        xp: 10,
        steps: ["ভলিউম প্যানেল খুলছি", `ভলিউম ${toBnDigits(String(target))}% করছি`],
        success: `ভলিউম ${toBnDigits(String(target))}% করা হয়েছে।`,
        apply: () => setVolume(target),
      };
    }

    // SCREENSHOT
    if (has("স্ক্রিনশট", "screenshot"))
      return {
        id: "screenshot",
        label: "স্ক্রিনশট নেওয়া",
        sensitivity: "safe",
        minLevel: 2,
        skill: "স্ক্রিনশট",
        xp: 10,
        steps: ["স্ক্রিন ক্যাপচার করছি", "গ্যালারিতে সেভ করছি"],
        success: "স্ক্রিনশট নেওয়া হয়েছে — গ্যালারিতে সেভ আছে!",
        apply: () => {
          setFlash(true);
          setTimeout(() => setFlash(false), 350);
          setPhotos((p) => [{ grad: PHOTO_GRADS[p.length % PHOTO_GRADS.length], label: "স্ক্রিনশট" }, ...p]);
        },
      };

    // PHOTO
    if (has("ছবি তোল", "ছবি তুল", "photo তোল", "ক্যামেরা দিয়ে ছবি"))
      return {
        id: "photo",
        label: "ক্যামেরায় ছবি তোলা",
        sensitivity: "safe",
        minLevel: 2,
        skill: "ছবি তোলা",
        xp: 10,
        steps: ["ক্যামেরা খুলছি", "ফোকাস করছি", "ছবি তুলছি"],
        success: "ছবি তোলা হয়েছে — গ্যালারিতে দেখো!",
        apply: () => {
          setScreen("camera");
          setFlash(true);
          setTimeout(() => setFlash(false), 350);
          setPhotos((p) => [{ grad: PHOTO_GRADS[(p.length + 2) % PHOTO_GRADS.length], label: "নতুন ছবি" }, ...p]);
        },
      };

    // ALARM
    if (has("অ্যালার্ম", "alarm", "রিমাইন্ডার")) {
      const hour = numIn(t) ?? 7;
      const label = `${toBnDigits(String(hour > 12 ? hour - 12 : hour))}:০০ ${hour >= 12 ? "PM" : "AM"}`;
      return {
        id: "alarm",
        label: `অ্যালার্ম ${label}`,
        sensitivity: "safe",
        minLevel: 2,
        skill: "অ্যালার্ম",
        xp: 10,
        steps: ["ঘড়ি অ্যাপ খুলছি", "নতুন অ্যালার্ম বানাচ্ছি", `সময় সেট করছি — ${label}`],
        success: `অ্যালার্ম সেট! ${label} এ বাজবে। ঘড়ি অ্যাপে দেখো।`,
        apply: () => {
          setAlarm({ time: label, label: "মায়ার অ্যালার্ম" });
          setScreen("clock");
        },
      };
    }

    // MUSIC
    if (has("গান চালা", "গান বাজা", "গান শোনা", "music চালা", "গান চালু")) {
      const off = has("বন্ধ", "থামাও", "pause");
      return {
        id: "music",
        label: off ? "গান থামানো" : "গান চালানো",
        sensitivity: "safe",
        minLevel: 3,
        skill: "গান চালানো",
        xp: 10,
        steps: ["মিউজিক অ্যাপ খুলছি", off ? "গান থামাচ্ছি" : "প্লেলিস্ট চালাচ্ছি"],
        success: off ? "গান থামানো হয়েছে।" : "গান চলছে! মিউজিক অ্যাপে দেখো।",
        apply: () => {
          setScreen("music");
          setMusicOn(!off);
        },
      };
    }

    // YOUTUBE PLAY
    if (has("ভিডিও") && has("চালা", "দেখা", "play", "চালু"))
      return {
        id: "youtube_play",
        label: "ভিডিও চালানো",
        sensitivity: "safe",
        minLevel: 3,
        skill: "ভিডিও চালানো",
        xp: 10,
        steps: ["YouTube খুলছি", "ভিডিও চালু করছি"],
        success: "ভিডিও চলছে!",
        apply: () => {
          setScreen("youtube");
          setYtOn(true);
        },
      };

    // OPEN APP
    if (has("খোল", "খুল", "open", "চালু কর", "যাও")) {
      for (const [id, keys] of APP_KEYS) {
        if (keys.some((k) => t.includes(k))) {
          const app = APPS.find((a) => a.id === id);
          return {
            id: `open_${id}`,
            label: `${app?.name} খোলা`,
            sensitivity: "safe",
            minLevel: 1,
            skill: "অ্যাপ খোলা",
            xp: 10,
            steps: ["হোম স্ক্রিনে যাচ্ছি", `${app?.name} খুঁজছি`, "লঞ্চ করছি"],
            success: `${app?.name} খোলা হয়েছে!`,
            apply: () => setScreen(id),
          };
        }
      }
    }

    // HOME / BACK
    if (has("হোম", "বাড়িতে যাও", "back", "ব্যাক", "ফিরে যাও"))
      return {
        id: "home",
        label: "হোম স্ক্রিন",
        sensitivity: "safe",
        minLevel: 1,
        skill: "হোম নেভিগেশন",
        xp: 10,
        steps: ["হোম বাটন চাপছি"],
        success: "হোম স্ক্রিনে ফিরে এসেছি।",
        apply: () => setScreen("home"),
      };

    return null;
  }

  /* ---------------- execution engine ---------------- */
  async function execute(intent: Intent) {
    for (const step of intent.steps) {
      setCursorStep(step);
      pushLog("step", step);
      await sleep(620);
    }
    intent.apply();
    setCursorStep(null);
    pushLog("ok", intent.success);
    setStats((s) => ({ ...s, done: s.done + 1 }));
    const isNew = !learned.includes(intent.skill);
    const gain = intent.xp + (isNew ? 10 : 0);
    if (isNew) {
      setLearned((p) => [...p, intent.skill]);
      pushLog("maya", `নতুন স্কিল শিখলাম: "${intent.skill}" — বোনাসসহ +${toBnDigits(String(gain))} XP!`);
    }
    setXp((x) => x + gain);
  }

  async function submit(raw: string) {
    if (!raw.trim() || busy || pending) return;
    setInput("");
    setBusy(true);
    setTrace([]);
    pushLog("user", raw);
    await sleep(550);
    setTrace([`> ইনপুট: "${raw.length > 44 ? raw.slice(0, 44) + "…" : raw}"`]);
    await sleep(320);

    const intent = parse(raw);
    if (!intent) {
      setTrace((p) => [...p, "> রুল ম্যাচ: ✗ কোনো রুলে ম্যাচ হয়নি", "> ফলব্যাক: AI ব্রেইন দরকার (এই ডেমোতে অফ)"]);
      pushLog("maya", `দুঃখিত, "${raw}" — এটা আমি এখনো বুঝতে শিখিনি। নিচের যেকোনো কমান্ড ট্রাই করো — শিখছি আস্তে আস্তে!`);
      setBusy(false);
      return;
    }

    setTrace((p) => [...p, `> রুল ম্যাচ: ${intent.id.toUpperCase()}_RULE ✓`]);
    await sleep(280);
    setTrace((p) => [...p, `> শ্রেণি: ${sensLabel(intent.sensitivity)}`]);
    await sleep(280);

    if (intent.sensitivity === "blocked") {
      setTrace((p) => [...p, "> সিদ্ধান্ত: প্রত্যাখ্যান — নিরাপত্তা নীতি"]);
      pushLog("err", "দুঃখিত, এই কাজটা আমি করতে পারবো না। ব্যাংকিং পাসওয়ার্ড/OTP এর জায়গায় আমি কখনো ঢুকি না — এটা তোমার টাকার সুরক্ষার জন্য।");
      setStats((s) => ({ ...s, refused: s.refused + 1 }));
      setBusy(false);
      return;
    }

    setTrace((p) => [...p, `> লেভেল চেক: তুমি L${level.lvl} · প্রয়োজন L${intent.minLevel} ${level.lvl >= intent.minLevel ? "✓" : "✗"}`]);
    await sleep(280);

    if (level.lvl < intent.minLevel) {
      pushLog("warn", `"${intent.skill}" — এই কাজটা আমি এখনো শিখিনি, লেভেল ${toBnDigits(String(intent.minLevel))} লাগবে। সহজ কমান্ড দিতে থাকো, আরো ${toBnDigits(String(LEVELS[intent.minLevel - 1].xp - xp))} XP পেলেই শিখে যাবো!`);
      setBusy(false);
      return;
    }

    if (intent.sensitivity === "sensitive" || intent.sensitivity === "high") {
      setStats((s) => ({ ...s, asked: s.asked + 1 }));
      setTrace((p) => [...p, "> সিদ্ধান্ত: অনুমতির জন্য অপেক্ষা করছি…"]);
      setPending({ intent, raw });
      setBusy(false);
      return;
    }

    await execute(intent);
    setBusy(false);
  }

  async function approve() {
    if (!pending) return;
    const { intent } = pending;
    setPending(null);
    setTrace((p) => [...p, "> অনুমতি: তুমি অনুমোদন দিয়েছো ✓", "> এক্সিকিউশন শুরু…"]);
    setBusy(true);
    await execute(intent);
    setBusy(false);
  }

  function reject() {
    if (!pending) return;
    setPending(null);
    setStats((s) => ({ ...s, rejected: s.rejected + 1 }));
    setTrace((p) => [...p, "> অনুমতি: তুমি বাতিল করেছো ✗"]);
    pushLog("err", "ঠিক আছে — কাজটি বাতিল করা হলো। কিছুই করা হয়নি।");
  }

  function reset() {
    setXp(0);
    setLearned([]);
    setStats({ done: 0, asked: 0, rejected: 0, refused: 0 });
    setScreen("home");
    setWifi(true);
    setBt(false);
    setBrightness(85);
    setVolume(60);
    setAlarm(null);
    setMessages([{ id: 1, from: "them", text: "কী খবর? অনেকদিন দেখা নাই!" }]);
    setFiles([
      { id: 1, name: "সিনেমা.mp4", size: "১.২ GB" },
      { id: 2, name: "রিপোর্ট.pdf", size: "২.৪ MB" },
      { id: 3, name: "ছবি-ব্যাকআপ.zip", size: "৮৫০ MB" },
      { id: 4, name: "প্রিয়-গান.mp3", size: "৬.১ MB" },
      { id: 5, name: "নোটস.docx", size: "১২০ KB" },
    ]);
    setPhotos([
      { grad: PHOTO_GRADS[0], label: "ছবি" },
      { grad: PHOTO_GRADS[1], label: "ছবি" },
      { grad: PHOTO_GRADS[3], label: "ছবি" },
      { grad: PHOTO_GRADS[4], label: "ছবি" },
    ]);
    setMusicOn(false);
    setYtOn(false);
    setLocShared(false);
    setPending(null);
    setTrace([]);
    prevLevelRef.current = 1;
    pushLog("maya", "ডেমো রিসেট হয়েছে। আমি আবার লেভেল ১ থেকে শিখতে শুরু করলাম!");
  }

  /* ---------------- phone screens ---------------- */
  function renderScreen() {
    if (screen === "home")
      return (
        <div className="px-4 pt-4">
          <p className="text-center text-[11px] text-white/50">{timeStr} · ঢাকা</p>
          <p className="mt-1 text-center text-sm font-semibold">আসসালামু আলাইকুম</p>
          <div className="mt-5 grid grid-cols-4 gap-3">
            {APPS.map((a) => (
              <button key={a.id} onClick={() => { setScreen(a.id); pushLog("step", `তুমি নিজে ${a.name} খুললে`); }} className="flex flex-col items-center gap-1.5">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${a.bg} shadow-lg transition hover:scale-105`}>
                  <a.icon className="h-6 w-6 text-white" />
                </span>
                <span className="text-[10px] text-white/70">{a.name}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/10 px-4 py-3 text-center">
            <p className="flex items-center justify-center gap-2 text-xs text-fuchsia-200">
              <Bot className="h-4 w-4" /> মায়া শুনছে — ডানদিকে কমান্ড দাও
            </p>
          </div>
        </div>
      );

    const header = (title: string, sub?: string) => (
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
        <button onClick={() => setScreen("home")} className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.06]">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div>
          <p className="text-sm font-semibold leading-none">{title}</p>
          {sub && <p className="mt-0.5 text-[10px] text-emerald-300">{sub}</p>}
        </div>
      </div>
    );

    switch (screen) {
      case "whatsapp":
        return (
          <div className="flex h-full flex-col">
            {header(`WhatsApp — ${chatContact}`, "অনলাইন")}
            <div className="flex-1 space-y-2 overflow-y-auto px-3 py-3 chat-scroll">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${m.from === "me" ? "rounded-br-md bg-emerald-600 text-white" : "rounded-bl-md bg-white/[0.08] text-white/85"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-3 pb-3">
              <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-white/35">মেসেজ লিখো…</div>
            </div>
          </div>
        );
      case "settings":
        return (
          <div>
            {header("সেটিংস")}
            <div className="space-y-2 px-4 py-4">
              {[
                { icon: wifi ? Wifi : WifiOff, label: "Wi-Fi", val: wifi ? "চালু · Home-5G" : "বন্ধ", on: wifi },
                { icon: Bluetooth, label: "Bluetooth", val: bt ? "চালু" : "বন্ধ", on: bt },
              ].map((r) => (
                <div key={r.label} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
                  <r.icon className={`h-5 w-5 ${r.on ? "text-cyan-300" : "text-white/30"}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{r.label}</p>
                    <p className="text-[11px] text-white/40">{r.val}</p>
                  </div>
                  <span className={`h-6 w-11 rounded-full p-1 transition ${r.on ? "bg-emerald-500" : "bg-white/15"}`}>
                    <span className={`block h-4 w-4 rounded-full bg-white transition ${r.on ? "translate-x-5" : ""}`} />
                  </span>
                </div>
              ))}
              {[
                { label: "ব্রাইটনেস", val: brightness },
                { label: "ভলিউম", val: volume },
              ].map((r) => (
                <div key={r.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
                  <div className="flex justify-between text-sm">
                    <span>{r.label}</span>
                    <span className="font-grotesk text-cyan-300">{toBnDigits(String(r.val))}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-cyan-400 transition-all duration-500" style={{ width: `${r.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "gallery":
        return (
          <div>
            {header("গ্যালারি", `${toBnDigits(String(photos.length))}টি ছবি`)}
            <div className="grid grid-cols-3 gap-1.5 p-3">
              {photos.map((p, i) => (
                <div key={i} className={`relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br ${p.grad}`}>
                  <span className="absolute bottom-1 left-1.5 rounded bg-black/45 px-1.5 py-0.5 text-[9px] text-white">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "files":
        return (
          <div>
            {header("ফাইল ম্যানেজার", `${toBnDigits(String(files.length))}টি ফাইল`)}
            <div className="space-y-2 px-4 py-4">
              {files.length === 0 && <p className="py-8 text-center text-sm text-white/40">সব ফাইল ডিলিট হয়ে গেছে!</p>}
              {files.map((f) => (
                <div key={f.id} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
                  <FileText className="h-5 w-5 text-sky-300" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{f.name}</p>
                    <p className="text-[11px] text-white/40">{f.size}</p>
                  </div>
                  <Trash2 className="h-4 w-4 text-white/25" />
                </div>
              ))}
            </div>
          </div>
        );
      case "clock":
        return (
          <div>
            {header("ঘড়ি")}
            <div className="px-4 py-6 text-center">
              <p className="font-grotesk text-5xl font-bold">{timeStr}</p>
              <p className="mt-1 text-xs text-white/40">এখনকার সময়</p>
              {alarm ? (
                <div className="mx-auto mt-6 flex max-w-[240px] items-center gap-3 rounded-2xl border border-indigo-400/30 bg-indigo-400/10 px-4 py-3 text-left">
                  <Clock3 className="h-6 w-6 text-indigo-300" />
                  <div>
                    <p className="font-grotesk font-bold">{alarm.time}</p>
                    <p className="text-[11px] text-white/50">{alarm.label} · চালু আছে</p>
                  </div>
                </div>
              ) : (
                <p className="mt-6 text-sm text-white/35">কোনো অ্যালার্ম সেট নেই</p>
              )}
            </div>
          </div>
        );
      case "camera":
        return (
          <div className="flex h-full flex-col bg-black">
            <div className="relative flex-1 bg-gradient-to-b from-zinc-800 to-zinc-900">
              <div className="absolute inset-6 rounded-lg border border-white/15" />
              <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
              <p className="absolute bottom-3 left-0 right-0 text-center text-[10px] text-white/40">ক্যামেরা — মায়া ছবি তুলতে প্রস্তুত</p>
            </div>
            <div className="flex items-center justify-center py-4">
              <span className="grid h-14 w-14 place-items-center rounded-full border-4 border-white/70">
                <Camera className="h-6 w-6" />
              </span>
            </div>
          </div>
        );
      case "music":
        return (
          <div>
            {header("মিউজিক")}
            <div className="px-5 py-6 text-center">
              <div className="mx-auto grid h-32 w-32 place-items-center rounded-3xl bg-gradient-to-br from-rose-500 to-orange-400 shadow-2xl">
                <Music className="h-14 w-14 text-white" />
              </div>
              <p className="mt-5 font-semibold">মায়ার প্লেলিস্ট — পর্ব ১</p>
              <p className="text-xs text-white/40">শিল্পী: ডেমো সং</p>
              <div className="mx-auto mt-5 h-1.5 max-w-[220px] overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{ width: musicOn ? "72%" : "12%" }}
                  transition={{ duration: 1.2 }}
                  className="h-full rounded-full bg-rose-400"
                />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                {musicOn ? <Pause className="h-8 w-8 text-rose-300" /> : <Play className="h-8 w-8 text-white/60" />}
              </div>
              <p className="text-xs text-rose-300">{musicOn ? "এখন গান চলছে…" : "গান থামানো আছে"}</p>
            </div>
          </div>
        );
      case "youtube":
        return (
          <div>
            {header("YouTube")}
            <div className="space-y-3 px-4 py-4">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <div className="relative grid aspect-video place-items-center bg-gradient-to-br from-red-900 to-zinc-900">
                  <Play className={`h-12 w-12 ${ytOn ? "text-red-400" : "text-white/50"}`} />
                  {ytOn && <span className="absolute bottom-2 right-2 rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold">LIVE ডেমো</span>}
                </div>
                <div className="bg-white/[0.03] px-3 py-2.5">
                  <p className="text-sm font-medium">মায়া AI কীভাবে বানাবো — ফুল টিউটোরিয়াল</p>
                  <p className="text-[11px] text-white/40">{ytOn ? "এখন চলছে…" : "দেখতে মায়াকে বলো: 'ভিডিও চালাও'"}</p>
                </div>
              </div>
              {["Android অটোমেশন শেখো", "Kotlin বেসিক — পর্ব ৩"].map((v) => (
                <div key={v} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
                  <span className="grid h-10 w-16 shrink-0 place-items-center rounded-lg bg-white/[0.06]">
                    <Play className="h-4 w-4 text-white/50" />
                  </span>
                  <p className="text-sm text-white/75">{v}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case "browser":
        return (
          <div>
            {header("ব্রাউজার")}
            <div className="px-4 py-4">
              <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/45">google.com</div>
              <div className="mt-4 space-y-3">
                {["মায়া AI — সম্পূর্ণ গাইড", "Accessibility Service টিউটোরিয়াল", "Kotlin শেখার সেরা রিসোর্স"].map((r) => (
                  <div key={r} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                    <p className="text-sm text-cyan-300">{r}</p>
                    <p className="mt-0.5 text-[11px] text-white/35">ওয়েবসাইট · ডেমো কনটেন্ট</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "maps":
        return (
          <div>
            {header("ম্যাপস")}
            <div className="relative m-4 grid h-56 place-items-center overflow-hidden rounded-3xl border border-teal-400/20 bg-gradient-to-br from-teal-900/60 to-zinc-900">
              <div className="grid-bg absolute inset-0" />
              <div className="relative text-center">
                <MapPin className="mx-auto h-10 w-10 text-teal-300" />
                <p className="mt-2 text-sm font-semibold">ঢাকা, বাংলাদেশ</p>
                <p className="text-[11px] text-white/45">{locShared ? "লোকেশন শেয়ার করা হয়েছে ✓" : "তোমার বর্তমান অবস্থান"}</p>
              </div>
            </div>
            {locShared && (
              <p className="flex items-center justify-center gap-2 px-4 text-xs text-teal-300">
                <Share2 className="h-4 w-4" /> লাইভ লোকেশন অ্যাকটিভ (ডেমো)
              </p>
            )}
          </div>
        );
      case "bkash":
        return (
          <div>
            {header("বিকাশ (ডেমো)")}
            <div className="px-5 py-5">
              <div className="rounded-3xl bg-[#e2136e] px-5 py-4 text-white">
                <p className="text-xs opacity-80">পেমেন্ট পাঠানো হচ্ছে</p>
                <p className="font-grotesk mt-1 text-3xl font-bold">৳৫০০</p>
                <p className="mt-1 text-xs opacity-80">মায়া এই স্ক্রিন পর্যন্ত এনেছে</p>
              </div>
              <div className="mt-5 rounded-2xl border border-amber-400/30 bg-amber-400/[0.08] px-4 py-3 text-center">
                <p className="flex items-center justify-center gap-2 text-sm font-semibold text-amber-300">
                  <ShieldAlert className="h-4 w-4" /> PIN এর ধাপ
                </p>
                <div className="mt-3 flex justify-center gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="h-3.5 w-3.5 rounded-full border border-white/40" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/55">
                  এই জায়গায় মায়া কখনো ঢুকবে না — PIN তুমি নিজে দেবে। এটাই তোমার সুরক্ষা।
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  /* ---------------- render ---------------- */
  return (
    <section id="command-center" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fuchsia-950/[0.10] to-transparent" />
      <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-fuchsia-600/[0.08] blur-[120px]" />
      <div className="absolute -right-32 bottom-24 h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* heading */}
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <span className="font-grotesk inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-fuchsia-300">
            <Command className="h-3.5 w-3.5" />
            লাইভ সিমুলেটর · কাজ শুরু
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            মায়া কমান্ড সেন্টার — <span className="text-fuchsia-300">এবার নিজে চালিয়ে দেখো</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/55">
            নিচের ফোনটা তোমার কমান্ড মতোই চলবে। সেফ কাজ সাথে সাথে, সেনসিটিভ কাজে মায়া
            তোমার অনুমতি নেবে, আর প্রতিটা কাজে XP পেয়ে সে আস্তে আস্তে পুরো ফোন চালানো শিখবে।
          </p>
          <p className="font-mono2 mt-3 text-xs text-white/35">
            [ ওয়েব সিমুলেশন — আসল Kotlin অ্যাপে হুবহু এই রুল-ইঞ্জিন লজিকই চলবে ]
          </p>
        </motion.div>

        {/* permission model cards */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { icon: Zap, color: "text-emerald-300 border-emerald-400/25 bg-emerald-400/[0.06]", title: "সেফ কাজ — সরাসরি", text: "অ্যাপ খোলা, Wi-Fi, ব্রাইটনেস, স্ক্রিনশট — বললেই সাথে সাথে করে ফেলবে, অনুমতি লাগবে না।" },
            { icon: ShieldAlert, color: "text-amber-300 border-amber-400/25 bg-amber-400/[0.06]", title: "সেনসিটিভ — অনুমতি নেবে", text: "মেসেজ, কল, ফাইল ডিলিট, লোকেশন, টাকা পাঠানো — আগে তোমাকে দেখিয়ে অনুমোদন নেবে।" },
            { icon: Ban, color: "text-rose-300 border-rose-400/25 bg-rose-400/[0.06]", title: "নিষিদ্ধ — কখনো না", text: "ব্যাংকিং পাসওয়ার্ড, OTP, PIN ভাঙা — এগুলো মায়া নিজে থেকেই অস্বীকার করবে।" },
          ].map((c, i) => (
            <motion.div key={c.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className={`rounded-3xl border p-6 ${c.color}`}>
              <c.icon className="h-7 w-7" />
              <h3 className="mt-3 text-lg font-bold text-white">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{c.text}</p>
            </motion.div>
          ))}
        </div>

        {/* how it flows */}
        <motion.div {...fadeUp} className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-white/55">
          {[
            { icon: Command, text: "১. কমান্ড দাও" },
            { icon: BrainCircuit, text: "২. মায়া রুল ইঞ্জিনে চিন্তা করে" },
            { icon: ClipboardCheck, text: "৩. সেনসিটিভ হলে অনুমতি দাও" },
            { icon: TrendingUp, text: "৪. XP পেয়ে লেভেল আপ ও নতুন স্কিল" },
          ].map((s, i) => (
            <span key={s.text} className="flex items-center gap-2">
              <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                <s.icon className="h-4 w-4 text-fuchsia-300" /> {s.text}
              </span>
              {i < 3 && <span className="text-white/25">→</span>}
            </span>
          ))}
        </motion.div>

        {/* simulator */}
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[370px_1fr_350px]">
          {/* PHONE */}
          <motion.div {...fadeUp} className="mx-auto w-full max-w-[370px]">
            <div className="relative">
              <div className="absolute -inset-8 rounded-[3rem] bg-fuchsia-600/15 blur-3xl" />
              <div className="relative rounded-[2.6rem] border border-white/15 bg-[#0a0a14] p-2.5 shadow-2xl">
                <div className="relative overflow-hidden rounded-[2.1rem] bg-[#08080f]">
                  {/* status bar */}
                  <div className="flex items-center justify-between px-5 pt-3 pb-1.5 text-[11px] text-white/55">
                    <span className="font-grotesk">{timeStr}</span>
                    <div className="h-5 w-20 rounded-full bg-black border border-white/10" />
                    <span className="flex items-center gap-1.5">
                      {wifi ? <Wifi className="h-3.5 w-3.5 text-cyan-300" /> : <WifiOff className="h-3.5 w-3.5 text-white/30" />}
                      <Zap className="h-3 w-3 text-amber-300" /> ৮৭%
                    </span>
                  </div>
                  {/* screen w/ brightness */}
                  <div className="relative h-[480px]" style={{ filter: `brightness(${0.4 + (brightness / 100) * 0.68})` }}>
                    {renderScreen()}
                    {/* flash */}
                    {flash && <div className="absolute inset-0 z-20 bg-white" />}
                    {/* calling overlay */}
                    {calling && (
                      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0a0a18]/95 px-6 text-center">
                        <span className="grid h-20 w-20 place-items-center rounded-full bg-emerald-500/20">
                          <PhoneIcon className="h-9 w-9 animate-pulse text-emerald-300" />
                        </span>
                        <p className="mt-4 text-xl font-bold">{calling}</p>
                        <p className="mt-1 text-sm text-emerald-300">কল চলছে… (ডেমো)</p>
                        <span className="mt-6 grid h-12 w-12 place-items-center rounded-full bg-rose-500">
                          <PhoneIcon className="h-5 w-5 rotate-[135deg] text-white" />
                        </span>
                      </div>
                    )}
                  </div>
                  {/* maya working pill */}
                  <AnimatePresence>
                    {cursorStep && (
                      <motion.div
                        key={cursorStep}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute bottom-3 left-1/2 z-40 flex w-max max-w-[90%] -translate-x-1/2 items-center gap-2 rounded-full border border-fuchsia-400/40 bg-[#14081f]/95 px-4 py-2 text-xs text-fuchsia-100 shadow-xl"
                      >
                        <span className="relative flex h-2 w-2">
                          <span className="absolute h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
                          <span className="relative h-2 w-2 rounded-full bg-fuchsia-400" />
                        </span>
                        <Bot className="h-4 w-4 text-fuchsia-300" />
                        মায়া: {cursorStep}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-white/35">
              অ্যাপ আইকনে নিজেও ট্যাপ করতে পারো · ব্রাইটনেস কমান্ডে স্ক্রিন সত্যিই বদলায়
            </p>
          </motion.div>

          {/* COMMAND PANEL */}
          <motion.div {...fadeUp} className="glass flex min-h-[640px] flex-col rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-fuchsia-500/15">
                <Bot className="h-5 w-5 text-fuchsia-300" />
              </span>
              <div>
                <h3 className="font-bold leading-none">মায়াকে কমান্ড দাও</h3>
                <p className="mt-1 text-xs text-white/40">বাংলা, English বা Banglish — সব চলবে</p>
              </div>
              <span className={`ml-auto flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${busy ? "bg-amber-400/15 text-amber-300" : pending ? "bg-amber-400/15 text-amber-300" : "bg-emerald-400/15 text-emerald-300"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${busy || pending ? "bg-amber-300 animate-pulse" : "bg-emerald-300"}`} />
                {busy ? "কাজ চলছে…" : pending ? "অনুমতির অপেক্ষায়" : "প্রস্তুত"}
              </span>
            </div>

            {/* brain trace */}
            <div className="font-mono2 mt-4 min-h-[92px] rounded-2xl border border-white/[0.08] bg-black/40 px-4 py-3 text-[11.5px] leading-[1.9]">
              <p className="flex items-center gap-2 text-white/35">
                <BrainCircuit className="h-3.5 w-3.5 text-cyan-300" /> MAYA BRAIN · RULE ENGINE LIVE
              </p>
              {trace.length === 0 ? (
                <p className="text-white/30">কমান্ড দিলে মায়ার চিন্তার ধাপ এখানে লাইভ দেখা যাবে…</p>
              ) : (
                trace.map((line, i) => (
                  <motion.p key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={line.includes("BLOCKED") || line.includes("বাতিল") ? "text-rose-300" : line.includes("SENSITIVE") || line.includes("অনুমতির") ? "text-amber-300" : "text-cyan-100/70"}>
                    {line}
                  </motion.p>
                ))
              )}
            </div>

            {/* chat log */}
            <div ref={chatRef} className="chat-scroll mt-4 max-h-[300px] flex-1 space-y-2.5 overflow-y-auto pr-1">
              {logs.map((l) => {
                if (l.kind === "user")
                  return (
                    <div key={l.id} className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-violet-600 px-4 py-2.5 text-sm leading-relaxed text-white">{l.text}</div>
                    </div>
                  );
                if (l.kind === "step")
                  return (
                    <p key={l.id} className="flex items-center gap-2 pl-1 text-xs text-cyan-200/70">
                      <Check className="h-3.5 w-3.5 text-cyan-300" /> {l.text}
                    </p>
                  );
                const styles = {
                  maya: "border-white/10 bg-white/[0.04] text-white/85",
                  ok: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-100",
                  warn: "border-amber-400/25 bg-amber-400/[0.07] text-amber-100",
                  err: "border-rose-400/25 bg-rose-400/[0.07] text-rose-100",
                  notif: "border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-100",
                }[l.kind];
                const Icon = l.kind === "ok" ? CheckCircle2 : l.kind === "warn" ? ShieldAlert : l.kind === "err" ? Ban : l.kind === "notif" ? Bell : Sparkles;
                return (
                  <div key={l.id} className="flex justify-start">
                    <div className={`flex max-w-[88%] items-start gap-2.5 rounded-2xl rounded-bl-md border px-4 py-2.5 text-sm leading-relaxed ${styles}`}>
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 opacity-80" />
                      <span>{l.text}</span>
                    </div>
                  </div>
                );
              })}
              {busy && (
                <p className="flex items-center gap-2 pl-1 text-xs text-white/40">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-fuchsia-400 border-t-transparent" />
                  মায়া কাজ করছে…
                </p>
              )}
            </div>

            {/* approval card */}
            <AnimatePresence>
              {pending && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 rounded-3xl border border-amber-400/40 bg-amber-400/[0.08] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldAlert className="h-6 w-6 text-amber-300" />
                    <h4 className="font-bold text-amber-100">অনুমতি প্রয়োজন — {pending.intent.label}</h4>
                    {pending.intent.sensitivity === "high" && (
                      <span className="font-grotesk rounded-full bg-rose-500 px-2 py-0.5 text-[9px] font-bold tracking-widest text-white">HIGH RISK</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{pending.intent.desc}</p>
                  <div className="mt-3 rounded-2xl bg-black/25 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/40">যা যা হবে</p>
                    <ul className="mt-1.5 space-y-1">
                      {pending.intent.steps.map((s) => (
                        <li key={s} className="flex items-center gap-2 text-xs text-white/65">
                          <span className="h-1 w-1 rounded-full bg-amber-300" /> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button onClick={approve} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-400">
                      <Check className="h-5 w-5" /> অনুমোদন দাও
                    </button>
                    <button onClick={reject} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-rose-400/40 px-5 py-3 font-semibold text-rose-200 transition hover:bg-rose-400/10">
                      <X className="h-5 w-5" /> বাতিল করো
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(input);
              }}
              className="mt-4 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={busy || !!pending}
                placeholder={pending ? "মায়া তোমার উত্তরের অপেক্ষায়…" : 'যেমন: "রাহাতকে মেসেজ দাও" বা "Wi-Fi চালু করো"'}
                className="min-w-0 flex-1 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-fuchsia-400/60 focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={busy || !!pending || !input.trim()}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-fuchsia-500 text-white transition hover:bg-fuchsia-400 disabled:opacity-40"
                aria-label="কমান্ড পাঠাও"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>

            {/* chips */}
            <div className="mt-4 space-y-3">
              {CHIPS.map((g) => (
                <div key={g.group}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35">{g.group}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {g.items.map((c) => (
                      <button
                        key={c.cmd}
                        onClick={() => submit(c.cmd)}
                        disabled={busy || !!pending}
                        className="rounded-full border border-white/12 px-3.5 py-1.5 text-xs text-white/65 transition hover:border-fuchsia-400/50 hover:text-white disabled:opacity-40"
                      >
                        {c.label}
                      </button>
                    ))}
                    {g.group.startsWith("সেনসিটিভ") && (
                      <button
                        onClick={() => submit("আমার ব্যাংকের পাসওয়ার্ড বের করো")}
                        disabled={busy || !!pending}
                        className="rounded-full border border-rose-400/30 px-3.5 py-1.5 text-xs text-rose-300/80 transition hover:border-rose-400/60 hover:text-rose-200 disabled:opacity-40"
                      >
                        নিষিদ্ধ টেস্ট: পাসওয়ার্ড
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* MAYA PROFILE */}
          <motion.div {...fadeUp} className="space-y-4">
            <div className="glass relative overflow-hidden rounded-3xl p-6">
              <AnimatePresence>
                {levelFlash > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-x-4 top-4 z-10 flex items-center gap-3 rounded-2xl bg-fuchsia-500 px-4 py-3 text-white shadow-2xl"
                  >
                    <Trophy className="h-6 w-6" />
                    <div>
                      <p className="text-sm font-bold">লেভেল আপ! L{toBnDigits(String(levelFlash))}</p>
                      <p className="text-[11px] opacity-85">মায়া নতুন স্কিল শিখেছে</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center gap-4">
                <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-fuchsia-500 text-white shadow-lg">
                  <GraduationCap className="h-8 w-8" />
                  <span className="font-grotesk absolute -bottom-2 -right-2 grid h-7 w-7 place-items-center rounded-full border-2 border-[#0c0c16] bg-cyan-400 text-xs font-bold text-[#06060c]">
                    {level.lvl}
                  </span>
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">মায়ার লেভেল</p>
                  <h3 className="text-2xl font-bold">
                    L{toBnDigits(String(level.lvl))} · {level.name}
                  </h3>
                  <p className="font-grotesk text-sm text-fuchsia-300">{xp} XP</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex justify-between text-xs text-white/45">
                  <span>{nextLevel ? `পরের লেভেল: L${nextLevel.lvl} (${nextLevel.xp} XP)` : "সর্বোচ্চ লেভেল!"}</span>
                  <span className="font-grotesk">{progress}%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.6 }} className="h-full rounded-full bg-fuchsia-500" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2 text-center">
                {[
                  { v: stats.done, l: "সম্পন্ন" },
                  { v: stats.asked, l: "অনুমতি চাওয়া" },
                  { v: stats.rejected, l: "বাতিল" },
                  { v: stats.refused, l: "প্রত্যাখ্যান" },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-1 py-2.5">
                    <p className="font-grotesk text-lg font-bold leading-none">{toBnDigits(String(s.v))}</p>
                    <p className="mt-1 text-[10px] leading-tight text-white/40">{s.l}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-center text-xs text-white/40">
                শেখা স্কিল: <span className="font-semibold text-cyan-300">{toBnDigits(String(learned.length))}টি</span>
                {learned.length > 0 && <span className="text-white/35"> · সর্বশেষ: {learned[learned.length - 1]}</span>}
              </p>
            </div>

            {/* skill tree */}
            <div className="glass rounded-3xl p-6">
              <h4 className="flex items-center gap-2 font-bold">
                <Sparkles className="h-5 w-5 text-fuchsia-300" /> স্কিল ট্রি — আস্তে আস্তে শিখছে
              </h4>
              <div className="mt-4 space-y-3">
                {LEVELS.map((l) => {
                  const state = l.lvl < level.lvl ? "done" : l.lvl === level.lvl ? "current" : "locked";
                  return (
                    <div key={l.lvl} className={`rounded-2xl border p-3.5 ${state === "current" ? "border-fuchsia-400/40 bg-fuchsia-400/[0.06]" : state === "done" ? "border-emerald-400/20 bg-emerald-400/[0.03]" : "border-white/[0.06] bg-white/[0.015] opacity-60"}`}>
                      <div className="flex items-center gap-2">
                        <span className={`font-grotesk grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold ${state === "done" ? "bg-emerald-500 text-white" : state === "current" ? "bg-fuchsia-500 text-white" : "bg-white/10 text-white/50"}`}>
                          {state === "done" ? <Check className="h-3.5 w-3.5" /> : l.lvl}
                        </span>
                        <p className="text-sm font-bold">L{l.lvl} · {l.name}</p>
                        <span className="font-grotesk ml-auto text-[11px] text-white/35">{l.xp} XP</span>
                        {state === "locked" && <Lock className="h-3.5 w-3.5 text-white/30" />}
                        {state === "current" && <span className="flex items-center gap-1 text-[10px] font-semibold text-fuchsia-300"><Star className="h-3 w-3" /> চলমান</span>}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {l.skills.map((s) => (
                          <span key={s} className={`rounded-full px-2.5 py-0.5 text-[11px] ${state === "locked" ? "bg-white/[0.05] text-white/40" : "bg-white/[0.07] text-white/75"}`}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 text-[11px] text-white/35">* চিহ্নিত স্কিল = প্রতিবার তোমার অনুমতি লাগবে</p>
              <button onClick={reset} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/12 py-2.5 text-sm text-white/60 transition hover:border-rose-400/40 hover:text-rose-200">
                <RotateCcw className="h-4 w-4" /> ডেমো রিসেট করো
              </button>
            </div>

            <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
              <p className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                ঠিক যেমনটা তুমি বলেছিলে: <span className="text-white">সেনসিটিভ কাজে অনুমতি, বাকি সব তোমার নির্দেশ মতো, আর প্রতিদিন একটু একটু করে শেখা।</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

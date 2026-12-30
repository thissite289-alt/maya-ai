import { useEffect, useState } from "react";
import { Sparkles, Menu, X, FolderGit2 } from "lucide-react";

const links = [
  { label: "কমান্ড সেন্টার", href: "#command-center" },
  { label: "সম্ভব কি?", href: "#possible" },
  { label: "API ছাড়া", href: "#no-api" },
  { label: "আর্কিটেকচার", href: "#architecture" },
  { label: "টেক স্ট্যাক", href: "#stack" },
  { label: "রোডম্যাপ", href: "#roadmap" },
  { label: "ফিচার", href: "#features" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="relative grid h-10 w-10 place-items-center rounded-xl ring-conic p-[2px]">
            <span className="grid h-full w-full place-items-center rounded-[10px] bg-[#0c0c16]">
              <Sparkles className="h-5 w-5 text-fuchsia-300" />
            </span>
          </span>
          <span className="leading-none">
            <span className="block text-xl font-bold tracking-tight">
              মায়া <span className="text-gradient">AI</span>
            </span>
            <span className="font-grotesk block text-[10px] uppercase tracking-[0.3em] text-white/40">
              Maya Agent
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] text-white/65 transition hover:text-white hover:tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 hover:shadow-[0_0_30px_-6px_rgba(217,70,239,0.7)]"
          >
            <FolderGit2 className="h-4 w-4" />
            A to Z ডাউনলোড
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-xl glass text-white"
            aria-label="মেনু"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden glass-strong mx-4 mt-3 rounded-2xl p-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-white/80 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

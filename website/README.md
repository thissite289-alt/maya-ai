# মায়া AI — প্ল্যান ওয়েবসাইট (React + Vite + Tailwind)

এই ওয়েবসাইটেই পুরো প্ল্যান, API-ছাড়া গাইড, লাইভ কমান্ড সেন্টার
সিমুলেটর (রুল ইঞ্জিন + পারমিশন মডেল + লেভেল সিস্টেম) আছে।

## চালানো
```bash
npm install
npm run dev      # ডেভেলপমেন্ট
npm run build    # প্রোডাকশন বিল্ড (dist/index.html)
```

## গঠন
- src/App.tsx — সব সেকশনের সংযোগ
- src/components/Hero.tsx — ইন্টারঅ্যাক্টিভ ফোন ডেমো
- src/components/CommandCenter.tsx — লাইভ সিমুলেটর (আসল অ্যাপের লজিকের প্রোটোটাইপ)
- src/components/NoApi.tsx — API key ছাড়া ৪ পথ + উইজার্ড
- src/components/Sections.tsx / Stack.tsx / Roadmap.tsx / Misc.tsx — প্ল্যানের বাকি অংশ

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CommandCenter from "./components/CommandCenter";
import { Possible, Architecture } from "./components/Sections";
import NoApi from "./components/NoApi";
import { TechStack } from "./components/Stack";
import { Roadmap, Features } from "./components/Roadmap";
import { Structure, Security, FAQ, Footer } from "./components/Misc";
import DownloadSection from "./components/DownloadSection";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#06060c] text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <CommandCenter />
        <Possible />
        <NoApi />
        <Architecture />
        <TechStack />
        <Roadmap />
        <Features />
        <Structure />
        <Security />
        <FAQ />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
}

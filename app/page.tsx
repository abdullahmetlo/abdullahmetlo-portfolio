import JsonLd from "./components/JsonLd";
import { homeStructuredData } from "./lib/seo";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { DesktopBackground, DesktopPreviewRail } from "./components/DesktopOnly";
import {
  LazyAbout, LazyExperience, LazyCertifications, LazySkills,
  LazyProjects, LazyFaq, LazyContact, LazyFooter,
} from "./components/LazySections";

export default function Home() {
  return (
    <div className="relative min-h-svh bg-[#eef2f6] dark:bg-[#05070c] text-slate-800 dark:text-zinc-100 flex flex-col selection:bg-[#0072b1] selection:text-white overflow-x-hidden transition-colors duration-300">
      <JsonLd data={homeStructuredData()} />
      {/* Interactive mouse-tracking background (desktop pointers only) */}
      <DesktopBackground />

      {/* Atmospheric ambient mesh glow (smaller/cheaper blur on mobile) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-sky-200/25 dark:bg-[#0072b1]/10 blur-[80px] sm:blur-[180px] rounded-full" />
        <div className="hidden sm:block absolute top-1/2 right-10 w-[260px] h-[260px] sm:w-[500px] sm:h-[500px] bg-indigo-100/35 dark:bg-sky-500/10 blur-[80px] sm:blur-[180px] rounded-full" />
        <div className="hidden sm:block absolute bottom-0 left-10 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-blue-100/30 dark:bg-indigo-950/20 blur-[80px] sm:blur-[180px] rounded-full" />
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Left section preview rail (desktop) */}
      <DesktopPreviewRail />

      {/* Main Content Sections */}
      <main className="flex-1 relative z-10">
        <Hero />
        <LazyAbout />
        <LazyExperience />
        <LazyCertifications />
        <LazySkills />
        <LazyProjects />
        <LazyFaq />
        <LazyContact />
      </main>

      {/* Footer */}
      <LazyFooter />
    </div>
  );
}

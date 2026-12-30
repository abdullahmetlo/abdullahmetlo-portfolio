"use client";

import React, { useState, useEffect } from "react";
import { Mail, GraduationCap, Database, Code2, Cpu } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { isCoarseOrSmall } from "../lib/defer";

export default function AnimatedBanner() {
  const { profile } = portfolioData;

  const slides: {
    title: string;
    subtitle: string;
    tag: string;
    icon: typeof GraduationCap;
    gradient: string;
    accent: string;
    compact?: boolean;
  }[] = [
    {
      title: "Abdullah Metlo",
      subtitle: "CS Graduate • Swansea University",
      tag: "Data, Operations & Systems",
      icon: GraduationCap,
      gradient: "from-sky-300 via-white to-sky-200",
      accent: "#0072b1",
    },
    {
      title: "Python",
      subtitle: "Adaptive AI Tutor • 20% better in pilot",
      tag: "RL • BART • Django",
      compact: true,
      icon: Cpu,
      gradient: "from-sky-200 via-cyan-100 to-sky-300",
      accent: "#0284c7",
    },
    {
      title: "Data Analysis",
      subtitle: "SQL, Dashboards & Reporting",
      tag: "SQL • Power BI • Excel • Pandas",
      icon: Database,
      gradient: "from-cyan-200 via-white to-blue-200",
      accent: "#06b6d4",
    },
    {
      title: "Systems",
      subtitle: "Full-Stack Web Systems",
      tag: "Next.js • React • Node • Django",
      icon: Code2,
      gradient: "from-sky-100 via-white to-cyan-300",
      accent: "#0072b1",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = () => { if (!document.documentElement.classList.contains("intro-active")) setCurrentIndex((prev) => (prev + 1) % slides.length); };
    // Phone/coarse: start immediately (the old idle deferral plus the
    // intro-active suppression delayed the first rotation ~8s, so it
    // looked stuck) and rotate through the intro; pause in background.
    if (isCoarseOrSmall()) {
      const phoneTick = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
      let timer: ReturnType<typeof setInterval> | null = null;
      const sync = () => {
        if (!document.hidden && timer === null) timer = setInterval(phoneTick, 3200);
        if (document.hidden && timer !== null) { clearInterval(timer); timer = null; }
      };
      sync();
      document.addEventListener("visibilitychange", sync);
      return () => {
        document.removeEventListener("visibilitychange", sync);
        if (timer !== null) clearInterval(timer);
      };
    }
    const timer = setInterval(tick, 3200);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[currentIndex];
  const IconComponent = current.icon;

  return (
    <div
      onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
      title="Next banner slide"
      className="relative z-0 isolate h-44 sm:h-40 w-full overflow-hidden border-b border-slate-200/80 dark:border-zinc-800/60 bg-gradient-to-br from-[#005a8c] via-[#0072b1] to-[#043d63] select-none cursor-pointer touch-manipulation"
    >
      {/* Background Animated Gradient Mesh & Geometric Wave SVG */}
      <div className="absolute inset-0 opacity-35 bg-[radial-gradient(#ffffff_1.2px,transparent_1.2px)] [background-size:16px_16px]" />
      
      {/* Flowing Wave Vector Lines */}
      <svg
        className="banner-wave absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 500 150"
      >
        <path d="M0,70 C150,130 350,10 500,80 L500,150 L0,150 Z" fill="rgba(6, 182, 212, 0.25)" />
        <path d="M0,100 C180,40 320,130 500,90" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.2" fill="none" />
        <path d="M0,50 C120,110 380,30 500,70" stroke="rgba(186, 230, 253, 0.35)" strokeWidth="1" fill="none" />
      </svg>

      {/* Floating Ambient Glowing Blobs */}
      <div className="banner-blob absolute -right-8 -top-8 w-44 h-44 bg-cyan-400/25 rounded-full blur-2xl pointer-events-none"
      />
      <div className="banner-blob absolute -left-10 bottom-0 w-36 h-36 bg-sky-300/20 rounded-full blur-xl pointer-events-none"
      />

      {/* Top Right Email Pill Header */}
      <a href={`mailto:${profile.email}`} onClick={(e) => e.stopPropagation()} aria-label={`Email ${profile.email}`} className="absolute top-2.5 right-3.5 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono tracking-wider shadow-sm hover:underline underline-offset-2">
        <Mail className="w-3 h-3 text-sky-300" />
        <span className="max-w-[62vw] break-all text-left font-semibold leading-tight sm:max-w-none">
          {profile.email}
        </span>
      </a>

      {/* Central Animated Content Switcher */}
      <div className="relative h-full w-full flex flex-col justify-center items-center text-center px-4 pt-1 pb-14 sm:pb-14 z-10">
        
          <div key={currentIndex} className="banner-slide flex flex-col items-center">
            {/* Pill Tag */}
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white font-medium tracking-wide mb-1.5 shadow-sm ${current.compact ? "text-[9px]" : "text-[10px]"}`}>
              <IconComponent className="w-3 h-3 text-sky-200 animate-pulse" />
              <span>{current.tag}</span>
            </div>

            {/* Main rotating banner title */}
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow-md">
              <span className={`bg-gradient-to-r ${current.gradient} bg-clip-text text-transparent`}>
                {current.title}
              </span>
            </h2>

            {/* Subtitle */}
            <p className={`text-sky-100/90 font-medium tracking-wide drop-shadow-sm mt-0.5 max-w-[16rem] sm:max-w-sm leading-snug ${current.compact ? "text-[10px] sm:text-[11px]" : "text-[11px] sm:text-xs"}`}>
              {current.subtitle}
            </p>
          </div>
        

        {/* Carousel Indicator Dots */}
        <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-20">
          {slides.map((_, sIdx) => (
            <button
              key={sIdx}
              type="button"
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(sIdx); }}
              aria-label={`Go to slide ${sIdx + 1}`}
              aria-current={sIdx === currentIndex}
              className="flex h-9 items-center px-1.5 touch-manipulation"
            >
              <span className={`block transition-all duration-300 rounded-full ${sIdx === currentIndex ? "w-5 h-1.5 bg-white shadow-sm" : "w-1.5 h-1.5 bg-white/40"}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Vignette Overlay to blend with Card */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15 pointer-events-none" />
    </div>
  );
}

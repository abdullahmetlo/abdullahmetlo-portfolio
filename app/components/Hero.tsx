"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronDown,
  ArrowRight,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import LinkedInCard from "./LinkedInCard";
import HeroIntroZoom from "./HeroIntroZoom";
import { portfolioData } from "../data/portfolioData";

const GLYPHS = "!@#$%^&*<>[]{}|;:,.<>/?~0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// Decryption Solver for "Hello World!!"
function DecryptedHelloWorld({ text = "Hello World!!" }: { text?: string }) {
  const [displayText, setDisplayText] = useState("");

  const [started, setStarted] = useState(false);
  useEffect(() => {
    const go = () => setStarted(true);
    if (document.documentElement.classList.contains("intro-active")) {
      const on = () => go();
      window.addEventListener("hero-intro-returning", on, { once: true });
      return () => window.removeEventListener("hero-intro-returning", on);
    }
    go();
  }, []);
  useEffect(() => {
    if (!started) return;
    let iteration = 0;
    const maxIterations = 2;
    const speed = 30;

    const interval = setInterval(() => {
      const solvedLength = Math.floor(iteration / maxIterations);

      if (solvedLength >= text.length) {
        setDisplayText(text);
        clearInterval(interval);
        return;
      }

      let result = "";
      for (let i = 0; i < text.length; i++) {
        if (i < solvedLength) {
          result += text[i];
        } else if (text[i] === " " || text[i] === "\n") {
          result += text[i];
        } else {
          result += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setDisplayText(result);
      iteration++;
    }, speed);

    return () => clearInterval(interval);
  }, [text, started]);

  return <span>{displayText || text}</span>;
}

const ROTATING_PHRASES: string[] = [
  "an Analyst",
  "a Developer",
  "a Clean Code Advocate",
  "an Avid Reader",
  "a Gamer",
  "your next hire",
];

// "Hello, world!" taped scrapbook note. Rendered as a sibling of the
// typewriter (not inside it) so its position is anchored to the hero
// column and never shifts as the rotating phrase changes length.
function HelloWorldNote() {
  return (
    <div
      aria-label="Hello, world!"
      className="group relative ml-1 mb-5 w-fit -rotate-2 transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none"
    >
      {/* Tape strip */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 z-10 h-4 w-14 -translate-x-1/2 -rotate-3 border-x border-dashed border-sky-300/70 bg-sky-200/60 backdrop-blur-[2px] dark:border-sky-400/30 dark:bg-sky-400/20"
      />
      <div className="rounded-[4px] border border-slate-300/80 bg-[#fffdf4]/90 px-4 pb-2 pt-3 shadow-[3px_3px_0_rgba(0,114,177,0.28)] backdrop-blur-md dark:border-white/15 dark:bg-white/[0.07] dark:shadow-[3px_3px_0_rgba(56,189,248,0.35)]">
        <span
          aria-hidden="true"
          className="font-[family-name:var(--font-marker)] text-base tracking-wide text-slate-800 dark:text-zinc-100 sm:text-lg"
        >
          <DecryptedHelloWorld text="Hello, world!" />
        </span>
        {/* Hand-drawn style underline */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 6"
          preserveAspectRatio="none"
          className="mt-0.5 h-1.5 w-full text-[#0072b1]/70 dark:text-sky-400/70"
        >
          <path
            d="M2 4 C 40 1.5, 80 5, 118 3 S 152 2.5, 158 3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

// Infinite Typewriter Hook Component
function InfiniteTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const go = () => { setPhraseIndex(0); setCurrentText(""); setIsDeleting(false); setStarted(true); };
    if (document.documentElement.classList.contains("intro-active")) {
      const on = () => go();
      window.addEventListener("hero-intro-returning", on, { once: true });
      return () => window.removeEventListener("hero-intro-returning", on);
    }
    go();
  }, []);

  useEffect(() => {
    if (!started) return;
    const fullText = ROTATING_PHRASES[phraseIndex];

    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      // Typing forward
      if (currentText.length < fullText.length) {
        timeout = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        }, 75);
      } else {
        // Finished typing phrase, pause before backspacing
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    } else {
      // Backspacing
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length - 1));
        }, 40);
      } else {
        // Finished backspacing, rotate to next phrase
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, phraseIndex, started]);

  return (
    <div className="flex flex-col mb-7 text-left select-none">
      {/* Main Dynamic Headline: "I am [rotating text]" */}
      <h1 className="text-[clamp(1.25rem,6.8vw,1.875rem)] sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2] min-h-[2.25rem] sm:min-h-[2.7rem] xl:min-h-[3.6rem] w-full max-w-full flex flex-nowrap items-baseline gap-x-2 sm:gap-x-3 whitespace-nowrap">
        <span className="shrink-0">I am</span>
        <span className="text-[#0072b1] dark:text-sky-400 font-extrabold whitespace-nowrap">
          {currentText}
          {/* Blinking Typewriter Cursor, inline so it never orphans */}
          <span className="inline-block w-1 sm:w-1.5 h-[0.85em] ml-1.5 bg-[#0072b1] dark:bg-sky-400 animate-pulse align-middle rounded-full" />
        </span>
      </h1>
    </div>
  );
}

export default function Hero() {
  const { profile } = portfolioData;

  return (
    <section id="home" className="relative min-h-[94vh] pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden">
      {/* Ambient background light glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-[#0072b1]/15 blur-[140px] rounded-full -z-10 pointer-events-none" />
      <div className="hidden sm:block absolute -top-12 -left-20 w-96 h-96 bg-[#0072b1]/15 blur-[120px] rounded-full -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Column: Floating LinkedIn Profile Card */}
          <div className="hero-enter-left order-2 lg:order-1 lg:col-span-5 flex justify-center lg:justify-start">
            <HeroIntroZoom><LinkedInCard /></HeroIntroZoom>
          </div>

          {/* Right Column: Decrypted Hello World & Infinite Rotating Typewriter */}
          <div className="hero-copy hero-enter-right order-1 lg:order-2 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <HelloWorldNote />
            {/* Dynamic Infinite Typewriter Headline */}
            <InfiniteTypewriter />

          </div>
        </div>
      </div>

      {/* Floating Scroll-Down Indicator Button */}
      <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-20"
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group flex flex-col items-center gap-1.5 focus:outline-none"
          aria-label="Scroll to About section"
        >
          <div className="scroll-bounce w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border border-slate-200/90 dark:border-zinc-800/90 text-slate-500 dark:text-zinc-400 group-hover:text-[#0072b1] dark:group-hover:text-sky-400 group-hover:border-[#0072b1]/50 dark:group-hover:border-sky-400/50 shadow-md shadow-slate-200/50 dark:shadow-black/60 flex items-center justify-center transition-colors"
          >
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-0.5 transition-transform" />
          </div>
        </a>
      </div>
    </section>
  );
}

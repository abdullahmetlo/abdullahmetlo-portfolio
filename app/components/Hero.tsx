"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import LinkedInCard from "./LinkedInCard";
import { portfolioData } from "../data/portfolioData";
import { isCoarseOrSmall, whenIdle } from "../lib/defer";

const GLYPHS = "!@#$%^&*<>[]{}|;:,.<>/?~0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// Decryption Solver for "Hello World!!"
function DecryptedHelloWorld({ text = "Hello World!!" }: { text?: string }) {
  const [displayText, setDisplayText] = useState("");

  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (!isCoarseOrSmall()) { setStarted(true); return; }
    return whenIdle(() => setStarted(true));
  }, []);
  useEffect(() => {
    if (!started) return;
    let iteration = 0;
    const maxIterations = 2;
    const speed = 18;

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
  "a Data, Operations & Systems Analyst",
  "a Clean Code Advocate",
  "an Avid Reader",
  "a Gamer",
  "your next data and operations hire",
];

// Infinite Typewriter Hook Component
function InfiniteTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (!isCoarseOrSmall()) { setStarted(true); return; }
    return whenIdle(() => setStarted(true));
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
      {/* Decrypted "Hello World!!" Line */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0072b1]/10 dark:bg-sky-950/60 border border-[#0072b1]/25 dark:border-sky-800/40 text-[#0072b1] dark:text-sky-400 text-xs sm:text-sm font-mono font-bold w-fit mb-3 shadow-sm">
        <span className="inline-block w-2 h-2 rounded-full bg-[#0072b1] dark:bg-sky-400 animate-pulse" />
        <DecryptedHelloWorld text="Hello World!!" />
      </div>

      {/* Main Dynamic Headline: "I am [rotating text]" */}
      <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2] min-h-[90px] sm:min-h-[115px] flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span>I am</span>
        <span className="text-[#0072b1] dark:text-sky-400 font-extrabold">
          {currentText}
        </span>
        {/* Blinking Typewriter Cursor */}
        <span className="inline-block w-1 sm:w-1.5 h-7 sm:h-9 ml-0.5 bg-[#0072b1] dark:bg-sky-400 animate-pulse align-middle rounded-full" />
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
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <LinkedInCard />
          </motion.div>

          {/* Right Column: Decrypted Hello World & Infinite Rotating Typewriter */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Dynamic Infinite Typewriter Headline */}
            <InfiniteTypewriter />

            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-950/60 border border-emerald-500/30 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-bold w-fit mb-5 shadow-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available to start immediately · London
            </div>

            {/* Metrics strip */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 max-w-xl">
              {[
                "30,000 SKUs",
                "20,000 orders per week",
                "Dashboards used weekly by 15 colleagues",
                "Report automation: 4 hours to 30 minutes",
                "35% fewer reporting errors",
                "25% enquiry and registration lift",
              ].map((metric) => (
                <span
                  key={metric}
                  className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 text-[11px] sm:text-xs font-bold text-slate-700 dark:text-zinc-200 shadow-2xs"
                >
                  {metric}
                </span>
              ))}
            </div>



          </motion.div>
        </div>
      </div>

      {/* Floating Scroll-Down Indicator Button */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-20"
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
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border border-slate-200/90 dark:border-zinc-800/90 text-slate-500 dark:text-zinc-400 group-hover:text-[#0072b1] dark:group-hover:text-sky-400 group-hover:border-[#0072b1]/50 dark:group-hover:border-sky-400/50 shadow-md shadow-slate-200/50 dark:shadow-black/60 flex items-center justify-center transition-colors"
          >
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-0.5 transition-transform" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}

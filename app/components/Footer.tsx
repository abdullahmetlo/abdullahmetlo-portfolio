"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import ViewCvButton from "./ViewCvButton";

const ASCII_RAMP = "........:::=+xX#0369";

function makeAsciiPanel(mirrored = false) {
  const columns = 34;
  const rows = 18;
  return Array.from({ length: rows }, (_, y) =>
    Array.from({ length: columns }, (_, x) => {
      const px = mirrored ? columns - 1 - x : x;
      const nx = px / (columns - 1);
      const ny = y / (rows - 1);
      const arc = Math.abs(Math.hypot(nx - 0.08, (ny - 0.52) * 1.45) - 0.72);
      const wave = Math.sin(nx * 13 + ny * 5) * 0.08;
      const density = Math.max(0, 1 - arc * 2.35 + wave) * (0.35 + nx * 0.75);
      const index = Math.min(
        ASCII_RAMP.length - 1,
        Math.floor(density * ASCII_RAMP.length),
      );
      return ASCII_RAMP[index];
    }).join(""),
  );
}

export default function Footer() {
  const animatedRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const leftAscii = useMemo(() => makeAsciiPanel(false), []);
  const rightAscii = useMemo(() => makeAsciiPanel(true), []);
  const heading = "ABDULLAH METLO";

  useEffect(() => {
    const node = animatedRef.current;
    if (!node) return;
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setRevealed(true);
      observer.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
    const check = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) reveal();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { threshold: 0 },
    );
    observer.observe(node);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  const parallaxX = (pointer.x - 50) / 50;
  const parallaxY = (pointer.y - 50) / 50;

  return (
    <footer className="border-t border-slate-200 dark:border-zinc-900 bg-slate-100/90 dark:bg-black/90 pt-12 text-slate-600 dark:text-zinc-400 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Location */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0072b1]/10 border border-[#0072b1]/30 flex items-center justify-center font-mono font-bold text-xs text-[#0072b1] dark:text-sky-400">
              AM
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {portfolioData.profile.name}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-500 font-mono">
                BSc Computer Science • {portfolioData.profile.location}
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-zinc-400">
            <a
              href={portfolioData.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span className="text-slate-300 dark:text-zinc-700">•</span>
            <a
              href={portfolioData.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0072b1] dark:hover:text-sky-400 transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-slate-300 dark:text-zinc-700">•</span>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="hover:text-slate-900 dark:hover:text-zinc-200 transition-colors"
            >
              Email
            </a>
            <span className="text-slate-300 dark:text-zinc-700">•</span>
            <ViewCvButton className="inline-flex items-center gap-1.5 rounded-full border border-[#0072b1]/35 bg-white/70 px-3 py-1.5 font-semibold text-[#0072b1] shadow-sm transition-all hover:border-[#0072b1] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-sky-400/30 dark:bg-white/5 dark:text-sky-300 dark:hover:bg-white/10" />
          </div>

          {/* Copyright & Back to Top */}
          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-zinc-500">
            <span>
              © {new Date().getFullYear()} {portfolioData.profile.name}.
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors shadow-sm dark:shadow-none"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

          {/* Animated footer artwork, adapted natively in the site blue palette */}
          <div
            ref={animatedRef}
            onPointerMove={handlePointerMove}
            className="animated-footer relative mt-12 h-[320px] overflow-hidden rounded-t-[2rem] border border-b-0 border-sky-300/50 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.28),transparent_55%),linear-gradient(180deg,rgba(224,242,254,0.9),rgba(186,230,253,0.55)_55%,rgba(0,114,177,0.18))] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] [container-type:inline-size] dark:border-sky-500/20 dark:bg-[radial-gradient(circle_at_50%_0%,rgba(2,132,199,0.38),transparent_58%),linear-gradient(180deg,rgba(2,20,38,0.96),rgba(3,37,65,0.92)_58%,rgba(0,114,177,0.32))] sm:h-[380px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-45 [background-image:radial-gradient(rgba(0,114,177,0.35)_1px,transparent_1px)] [background-size:18px_18px] dark:opacity-30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/35 blur-3xl transition-[left,top] duration-300 ease-out dark:bg-sky-500/25"
              style={{ left: `${pointer.x}%`, top: `${pointer.y}%` }}
            />

            <pre
              aria-hidden="true"
              className={`absolute left-0 top-8 select-none font-mono text-[9px] leading-[1.05] tracking-[0.18em] text-[#0072b1]/55 transition-all duration-1000 ease-out dark:text-sky-300/45 sm:text-[11px] ${
                revealed ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
              }`}
              style={{
                transform: revealed
                  ? `translate3d(${parallaxX * -10}px, ${parallaxY * -6}px, 0)`
                  : undefined,
              }}
            >
              {leftAscii.join("\n")}
            </pre>
            <pre
              aria-hidden="true"
              className={`absolute right-0 top-8 select-none text-right font-mono text-[9px] leading-[1.05] tracking-[0.18em] text-[#0072b1]/55 transition-all delay-100 duration-1000 ease-out dark:text-sky-300/45 sm:text-[11px] ${
                revealed ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
              }`}
              style={{
                transform: revealed
                  ? `translate3d(${parallaxX * 10}px, ${parallaxY * -6}px, 0)`
                  : undefined,
              }}
            >
              {rightAscii.join("\n")}
            </pre>

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 z-10 box-border flex w-full translate-y-[48%] justify-center whitespace-nowrap px-[2.5%] text-center font-black uppercase leading-[0.78] tracking-[-0.06em]"
              style={{
                // No horizontal parallax: shifting sideways would clip the
                // first/last letters. 48% keeps roughly the top half of
                // the name visible above the panel's bottom edge.
                transform: "translate3d(0, 48%, 0)",
              }}
            >
              {heading.split("").map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className={`animated-footer-letter bg-gradient-to-b from-sky-400 via-[#0072b1] to-indigo-700 bg-clip-text text-[clamp(1.75rem,10cqw,7.75rem)] text-transparent drop-shadow-[0_10px_24px_rgba(0,114,177,0.22)] dark:from-sky-200 dark:via-sky-500 dark:to-blue-800 ${
                    revealed ? "is-revealed" : ""
                  }`}
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}
            </div>
          </div>
      </div>
    </footer>
  );
}

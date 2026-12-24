"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import CreepyGetInTouchButton from "./CreepyGetInTouchButton";
import ViewCvButton from "./ViewCvButton";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDiff = currentScrollY - lastScrollY.current;

      // Check if at the very top
      if (currentScrollY <= 20) {
        setIsTop(true);
        setIsVisible(true);
      } else {
        setIsTop(false);

        // Threshold of 6px to avoid micro jitter
        if (Math.abs(scrollDiff) > 6) {
          if (scrollDiff > 0 && currentScrollY > 80 && !isOpen) {
            // Scrolling down -> hide navbar (swipe up)
            setIsVisible(false);
          } else {
            // Scrolling up -> show navbar (swipe down)
            setIsVisible(true);
          }
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
        } ${!isTop
          ? "bg-white/55 dark:bg-zinc-950/50 backdrop-blur-xl backdrop-saturate-150 border-b border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] py-3"
          : "bg-white/35 dark:bg-zinc-950/30 backdrop-blur-xl backdrop-saturate-150 border-b border-white/40 dark:border-white/5 shadow-[0_4px_24px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.06)] py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Interactive Logo */}
          <a
            href="#"
            onMouseEnter={() => setIsLogoHovered(true)}
            onMouseLeave={() => setIsLogoHovered(false)}
            className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-[#0072b1] rounded-xl p-1.5 transition-all"
            aria-label="Abdullah Metlo Home"
          >
            {/* Glowing Icon Monogram */}
            <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-950 border border-[#0072b1]/40 flex items-center justify-center shadow-sm dark:shadow-lg dark:shadow-[#0072b1]/20 group-hover:border-[#0072b1] group-hover:shadow-md transition-all duration-300">
              <span className="font-mono font-bold text-sm bg-gradient-to-r from-sky-500 to-[#0072b1] bg-clip-text text-transparent">
                AM
              </span>
            </div>

            {/* Smooth Expanding Text Container */}
            <div className="flex items-baseline overflow-hidden font-mono tracking-tight text-sm sm:text-base">
              <motion.span
                initial={{ width: 0, opacity: 0, x: -10 }}
                animate={{
                  width: isLogoHovered ? "auto" : 0,
                  opacity: isLogoHovered ? 1 : 0,
                  x: isLogoHovered ? 0 : -10,
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden whitespace-nowrap text-slate-800 dark:text-zinc-300 font-semibold inline-block"
              >
                ABDULLAH&nbsp;
              </motion.span>
              <span className="text-[#0072b1] dark:text-sky-400 font-bold tracking-wider">
                METLO
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white/45 dark:bg-white/5 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/10 rounded-full px-4 py-1.5 shadow-[0_4px_20px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-white/10 rounded-full transition-all duration-150"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Socials, Theme Toggle & Action Button */}
          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />

            <a
              href={portfolioData.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-500 dark:text-zinc-400 hover:text-[#0072b1] dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <ViewCvButton className="inline-flex items-center gap-1.5 rounded-full border border-[#0072b1]/40 bg-white/55 px-3.5 py-2 text-xs font-semibold text-[#0072b1] shadow-sm backdrop-blur-xl transition-all hover:border-[#0072b1] hover:bg-white/85 focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-sky-400/30 dark:bg-white/5 dark:text-sky-300 dark:hover:bg-white/10" />
            <CreepyGetInTouchButton />
          </div>

          {/* Mobile Menu Button & Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-[#0072b1] rounded-lg bg-white/45 dark:bg-white/5 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white/60 dark:bg-zinc-950/55 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 dark:border-white/10 mt-3 px-6 py-5 mx-4 rounded-2xl shadow-[0_16px_40px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 text-sm font-medium text-slate-700 dark:text-zinc-300 hover:text-[#0072b1] dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-200 dark:border-zinc-800/80 flex items-center justify-between">
              <div className="flex gap-2">
                <a
                  href={portfolioData.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-900 rounded-lg"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={portfolioData.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-500 dark:text-zinc-400 hover:text-[#0072b1] dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-zinc-900 rounded-lg"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
              <div className="flex items-center gap-2">
                <ViewCvButton
                  onOpen={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1.5 border border-[#0072b1]/40 bg-white/70 text-[#0072b1] dark:border-sky-400/30 dark:bg-white/5 dark:text-sky-300 text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0072b1]"
                />
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1.5 bg-[#0072b1] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm"
                >
                  <span>Contact</span>
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

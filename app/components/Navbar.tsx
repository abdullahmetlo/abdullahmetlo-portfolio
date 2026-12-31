"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import ThemeToggle from "./ThemeToggle";
import CreepyGetInTouchButton from "./CreepyGetInTouchButton";
import ViewCvButton from "./ViewCvButton";
import { useSlidingIndicator } from "./useSlidingIndicator";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const desktopIndicator = useSlidingIndicator<HTMLElement>(hoveredLink ?? activeSection);
  const mobileIndicator = useSlidingIndicator<HTMLElement>(hoveredLink ?? activeSection);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    const ids = ["about", "experience", "skills", "certifications", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navStateBeforeCvRef = useRef<{
    isOpen: boolean;
    isTop: boolean;
    isVisible: boolean;
  } | null>(null);

  // CV modal opened from the navbar (desktop bar or mobile drawer):
  // snapshot nav state, hide the drawer while the modal is up, then
  // restore the snapshot exactly on close. The drawer stays mounted
  // (hidden, not unmounted) because the mobile ViewCvButton lives
  // inside it; unmounting it would kill the modal with it.
  const handleCvOpen = () => {
    navStateBeforeCvRef.current = { isOpen, isTop, isVisible };
    setIsCvOpen(true);
  };

  const handleCvClose = () => {
    const snapshot = navStateBeforeCvRef.current;
    navStateBeforeCvRef.current = null;
    setIsCvOpen(false);
    if (snapshot) {
      setIsOpen(snapshot.isOpen);
      setIsTop(snapshot.isTop);
      setIsVisible(snapshot.isVisible);
    }
    // Body was scroll-locked under the modal; resync so the first
    // scroll afterwards is not read as a large jump that hides the bar.
    lastScrollY.current = window.scrollY;
  };

  // Escape closes the mobile menu (unless the CV modal is open, in
  // which case Escape belongs to the modal and the menu underneath
  // must survive to be restored on CV close).
  useEffect(() => {
    if (!isOpen || isCvOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isCvOpen]);

  useEffect(() => {
    const handleScroll = () => {
      // Ignore scroll while the CV modal is open: nav state is
      // snapshotted and restored on close, not changed underneath it.
      if (isCvOpen) return;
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
  }, [isOpen, isCvOpen]);

  const navLinks = [
    { name: "About", href: "/#about", id: "about" },
    { name: "Experience", href: "/#experience", id: "experience" },
    { name: "Skills", href: "/#skills", id: "skills" },
    { name: "Certifications", href: "/#certifications", id: "certifications" },
    { name: "Projects", href: "/#projects", id: "projects" },
    { name: "Contact", href: "/#contact", id: "contact" },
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
          <Link
            href="/"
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
              <span className={`overflow-hidden whitespace-nowrap text-slate-800 dark:text-zinc-300 font-semibold inline-block transition-all duration-350 ease-out motion-reduce:transition-none ${isLogoHovered ? "max-w-[9ch] opacity-100 translate-x-0" : "max-w-0 opacity-0 -translate-x-2.5"}`}>ABDULLAH&nbsp;</span>
              <span className="text-[#0072b1] dark:text-sky-400 font-bold tracking-wider">
                METLO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            ref={desktopIndicator.containerRef}
            onMouseLeave={() => setHoveredLink(null)}
            className="relative hidden md:flex items-center gap-1 bg-white/45 dark:bg-white/5 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/10 rounded-full px-4 py-1.5 shadow-[0_4px_20px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-white/80 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-sky-400/20"
              style={desktopIndicator.style}
            />
            {navLinks.map((link) => (
              <a
                key={link.name}
                data-indicator-key={link.id}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.id)}
                onFocus={() => setHoveredLink(link.id)}
                onBlur={() => setHoveredLink(null)}
                aria-current={activeSection === link.id ? "true" : undefined}
                className={`relative z-10 px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${activeSection === link.id || hoveredLink === link.id ? "text-[#0072b1] dark:text-sky-300" : "text-slate-600 dark:text-zinc-300"}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Socials, pull-cord theme switch & Action Button */}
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
            <ViewCvButton onOpen={handleCvOpen} onClose={handleCvClose} className="inline-flex items-center gap-1.5 rounded-full border border-[#0072b1]/40 bg-white/55 px-3.5 py-2 text-xs font-semibold text-[#0072b1] shadow-sm backdrop-blur-xl transition-all hover:border-[#0072b1] hover:bg-white/85 focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-sky-400/30 dark:bg-white/5 dark:text-sky-300 dark:hover:bg-white/10" />
            <CreepyGetInTouchButton />
          </div>

          {/* Mobile Menu Button & Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-[#0072b1] rounded-lg bg-white/45 dark:bg-white/5 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer: kept mounted but hidden while the CV modal
          is open (its ViewCvButton owns the modal), then restored
          exactly as it was on CV close. */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          aria-hidden={isCvOpen || undefined}
          style={isCvOpen ? { display: "none" } : undefined}
          className="relative z-10 md:hidden bg-white/60 dark:bg-zinc-950/55 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 dark:border-white/10 mt-3 px-6 py-5 mx-4 rounded-2xl shadow-[0_16px_40px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <nav ref={mobileIndicator.containerRef} className="relative flex flex-col gap-2" onMouseLeave={() => setHoveredLink(null)}>
            <span
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-lg bg-[#0072b1]/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-sky-400/15"
              style={mobileIndicator.style}
            />
            {navLinks.map((link) => (
              <a
                key={link.name}
                data-indicator-key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                onMouseEnter={() => setHoveredLink(link.id)}
                onFocus={() => setHoveredLink(link.id)}
                onBlur={() => setHoveredLink(null)}
                aria-current={activeSection === link.id ? "true" : undefined}
                className={`relative z-10 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${activeSection === link.id || hoveredLink === link.id ? "text-[#0072b1] dark:text-sky-300" : "text-slate-700 dark:text-zinc-300"}`}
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
                  onOpen={handleCvOpen}
                  onClose={handleCvClose}
                  className="inline-flex items-center gap-1.5 border border-[#0072b1]/40 bg-white/70 text-[#0072b1] dark:border-sky-400/30 dark:bg-white/5 dark:text-sky-300 text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0072b1]"
                />
                <Link
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1.5 bg-[#0072b1] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm"
                >
                  <span>Contact</span>
                  <Mail className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

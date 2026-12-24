"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tv,
  Check,
  X,
  Compass,
  Gamepad2,
  Activity,
  Code2,
  ChevronLeft,
  ChevronRight,
  Pin,
  Clock,
  Calendar,
  Layers,
} from "lucide-react";
import ScrapbookPhoto from "./ScrapbookPhoto";

export default function About() {
  // Live dynamic clock and date for the header badge
  const [currentDateTime, setCurrentDateTime] = useState({
    dateStr: "",
    timeStr: "",
  });

  // Polaroid Carousel state
  const [polaroidIndex, setPolaroidIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: "long",
        month: "long",
        day: "numeric",
      };
      const dateFormatted = new Intl.DateTimeFormat("en-US", options).format(now);
      const timeFormatted = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

      setCurrentDateTime({
        dateStr: dateFormatted,
        timeStr: timeFormatted,
      });
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const polaroids = [
    {
      id: "badminton",
      title: "Badminton",
      subtitle: "Court Battles & Smashes",
      desc: "Fast rallies, sharp reflex drills, and competitive weekend matches.",
      caption: "Court Drills & Smashes • 21-18",
      tag: "SPORTS",
      badge: "COURT #04",
      comicSound: "💥 SMASH!!",
      creaseClass: "paper-crease-v2",
      icon: Activity,
      accentColor: "#0284c7",
      visualGraphic: (
        <div className="relative w-full h-36 bg-gradient-to-br from-[#e0f2fe] via-[#f0f9ff] to-[#bae6fd] rounded-xs overflow-hidden flex flex-col justify-between p-3 border border-sky-300/80 shadow-inner">
          <div className="flex justify-between items-start">
            <span className="px-1.5 py-0.5 rounded bg-sky-700 text-white font-mono text-[9px] font-bold tracking-wider shadow-xs">
              MATCH POINT
            </span>
            <span className="font-mono text-[10px] text-sky-900 font-bold">21 - 18</span>
          </div>
          {/* Badminton Court Lines & Shuttlecock Vector */}
          <div className="relative my-auto flex items-center justify-center">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" className="drop-shadow-sm">
              <ellipse cx="36" cy="36" rx="28" ry="18" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M22 46L50 26" stroke="#0369a1" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="50" cy="26" r="5" fill="#0284c7" />
              <path d="M46 22L54 30" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M18 50L26 42" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-sky-800 font-semibold">
            <span>RACKET: YONEX</span>
            <span>WEEKLY LEAGUE</span>
          </div>
        </div>
      ),
    },
    {
      id: "roadtrips",
      title: "Roadtrips",
      subtitle: "Open Roads & Detours",
      desc: "Scenic coastal routes, spontaneous midnight drives, and curated playlists.",
      caption: "Highway 1 Pitstop • 420 Miles",
      tag: "EXPLORATION",
      badge: "COASTAL ROUTE",
      comicSound: "🚗 VROOM!",
      creaseClass: "paper-crease-v5",
      icon: Compass,
      accentColor: "#d97706",
      visualGraphic: (
        <div className="relative w-full h-36 bg-gradient-to-br from-[#fef3c7] via-[#fffbeb] to-[#fde68a] rounded-xs overflow-hidden flex flex-col justify-between p-3 border border-amber-300/80 shadow-inner">
          <div className="flex justify-between items-start">
            <span className="px-1.5 py-0.5 rounded bg-amber-800 text-white font-mono text-[9px] font-bold tracking-wider shadow-xs">
              ROAD TRIP
            </span>
            <span className="font-mono text-[10px] text-amber-950 font-bold">420 MI</span>
          </div>
          {/* Roadtrip Highway Silhouette */}
          <div className="relative my-auto flex items-center justify-center">
            <svg width="84" height="60" viewBox="0 0 84 60" fill="none" className="drop-shadow-sm">
              <path d="M6 46C20 28 35 24 50 36C65 48 76 34 82 20" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="68" cy="18" r="8" fill="#f59e0b" opacity="0.6" />
              <path d="M28 54L38 42L48 54" fill="#b45309" opacity="0.4" />
              <path d="M46 54L56 38L66 54" fill="#b45309" opacity="0.5" />
            </svg>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-amber-900 font-semibold">
            <span>PITSTOP: COAST</span>
            <span>PLAYLIST ON LOOP</span>
          </div>
        </div>
      ),
    },
    {
      id: "gaming",
      title: "Gaming",
      subtitle: "Strategy & Open Worlds",
      desc: "Tactical decision making, immersive lore, and custom tactile mechanical builds.",
      caption: "Ranked Strategy • 144Hz Setup",
      tag: "TACTICS",
      badge: "LEVEL 99",
      comicSound: "🎮 GG WP!",
      creaseClass: "paper-crease-v3",
      icon: Gamepad2,
      accentColor: "#4f46e5",
      visualGraphic: (
        <div className="relative w-full h-36 bg-gradient-to-br from-[#e0e7ff] via-[#eef2ff] to-[#c7d2fe] rounded-xs overflow-hidden flex flex-col justify-between p-3 border border-indigo-300/80 shadow-inner">
          <div className="flex justify-between items-start">
            <span className="px-1.5 py-0.5 rounded bg-indigo-700 text-white font-mono text-[9px] font-bold tracking-wider shadow-xs">
              RANKED
            </span>
            <span className="font-mono text-[10px] text-indigo-950 font-bold">144 FPS</span>
          </div>
          {/* Gamepad / Tactile Visual */}
          <div className="relative my-auto flex items-center justify-center">
            <svg width="74" height="60" viewBox="0 0 74 60" fill="none" className="drop-shadow-sm">
              <rect x="8" y="14" width="58" height="34" rx="17" fill="#4f46e5" opacity="0.15" stroke="#4f46e5" strokeWidth="2" />
              <circle cx="24" cy="31" r="5" fill="#4338ca" />
              <circle cx="50" cy="27" r="3" fill="#6366f1" />
              <circle cx="56" cy="35" r="3" fill="#6366f1" />
              <path d="M21 31H27M24 28V34" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-indigo-900 font-semibold">
            <span>CUSTOM BUILD</span>
            <span>TACTILE SWITCHES</span>
          </div>
        </div>
      ),
    },
    {
      id: "creative-code",
      title: "Creative Tech",
      subtitle: "Canvas, Shaders & 3D",
      desc: "Building tactile web interactions, physics animations, and fluid responsive UI.",
      caption: "Creative Labs • 0 Errors",
      tag: "CRAFT",
      badge: "PASSION",
      comicSound: "⚡ BUILD!",
      creaseClass: "paper-crease-v1",
      icon: Code2,
      accentColor: "#059669",
      visualGraphic: (
        <div className="relative w-full h-36 bg-gradient-to-br from-[#d1fae5] via-[#ecfdf5] to-[#a7f3d0] rounded-xs overflow-hidden flex flex-col justify-between p-3 border border-emerald-300/80 shadow-inner">
          <div className="flex justify-between items-start">
            <span className="px-1.5 py-0.5 rounded bg-emerald-800 text-white font-mono text-[9px] font-bold tracking-wider shadow-xs">
              EXPERIMENT
            </span>
            <span className="font-mono text-[10px] text-emerald-950 font-bold">0 LINT ERR</span>
          </div>
          {/* Creative Code Nodes */}
          <div className="relative my-auto flex items-center justify-center">
            <svg width="74" height="60" viewBox="0 0 74 60" fill="none" className="drop-shadow-sm">
              <polygon points="37,8 65,22 65,46 37,56 9,46 9,22" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" fill="none" />
              <circle cx="37" cy="32" r="8" fill="#10b981" opacity="0.3" stroke="#059669" strokeWidth="1.5" />
              <circle cx="37" cy="8" r="3" fill="#047857" />
              <circle cx="65" cy="22" r="3" fill="#047857" />
              <circle cx="9" cy="22" r="3" fill="#047857" />
            </svg>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-emerald-900 font-semibold">
            <span>REACT 19 • FRAMER</span>
            <span>NEXT.JS TURBO</span>
          </div>
        </div>
      ),
    },
  ];

  const nextPolaroid = () => {
    setDirection(1);
    setPolaroidIndex((prev) => (prev + 1) % polaroids.length);
  };

  const prevPolaroid = () => {
    setDirection(-1);
    setPolaroidIndex((prev) => (prev - 1 + polaroids.length) % polaroids.length);
  };

  const watchlist = [
    { title: "Game of Thrones", note: "Epic worldbuilding & strategy", tag: "TV-MA", doodle: "⚔️ GOAT LORE", doodleColor: "text-amber-600 bg-amber-100" },
    { title: "Mr. Robot", note: "Cybersecurity & terminal realism", tag: "TV-MA", doodle: "👨‍💻 FSOCIETY", doodleColor: "text-emerald-700 bg-emerald-100" },
    { title: "Solo Leveling", note: "Peak progression & hype", tag: "ANIME", doodle: "🗡️ ARISE!!", doodleColor: "text-purple-700 bg-purple-100" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden select-none">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#0072b1]/10 dark:bg-[#0072b1]/20 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-20 bg-sky-500/10 dark:bg-[#0072b1]/15 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ======================================================== */}
        {/* SECTION HEADER: Editorial Title with Sharpie Chaos Doodles*/}
        {/* ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-dashed border-slate-300 dark:border-zinc-800 pb-8 relative">

          <div className="relative">
            {/* Playful Sharpie Comic Callout Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-rose-500 text-white font-[family-name:var(--font-marker)] text-xs uppercase tracking-wider rotate-[-3deg] shadow-sm mb-2">
              <span>✦ SCRAPBOOK DUMP ✦</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none relative inline-block">
              Get to <span className="text-[#0072b1] dark:text-sky-400 italic font-serif">know me</span>

              {/* Cyan Sharpie Marker Hand-Drawn Underline Under Title */}
              <svg width="220" height="14" viewBox="0 0 220 14" fill="none" className="text-sky-400 absolute -bottom-3 left-0 pointer-events-none">
                <path
                  d="M2 8C40 2 80 12 120 5C150 1 185 10 218 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-zinc-400 font-mono flex items-center gap-2">
              <span>A curated collage of passions, snapshots &amp; quirks.</span>

            </p>
          </div>

          {/* Live Date & Time Stamp Card (Warm Paper with Dog-Ear Crease v4 & Doodle Star) */}
          <motion.div
            whileHover={{ scale: 1.03, rotate: 0 }}
            initial={{ rotate: -1.5 }}
            className="self-start md:self-auto paper-bg-warm paper-crease-v4 border border-[#e2d8c3] p-3.5 rounded-xs shadow-[0_4px_16px_rgba(0,0,0,0.08)] relative"
          >
            <div className="washi-tape washi-tape-yellow w-16 -top-2.5 right-4 rotate-[-3deg]" />

            {/* Sharpie doodle star on timestamp */}
            <div className="absolute -top-3 -left-3 font-[family-name:var(--font-marker)] text-amber-500 text-sm rotate-[-12deg] pointer-events-none">
              ★ LIVE
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-slate-800 font-bold">
                <Calendar className="w-3.5 h-3.5 text-amber-700" />
                <span>{currentDateTime.dateStr || "Today"}</span>
              </div>
              <span className="text-amber-300">|</span>
              <div className="flex items-center gap-1.5 text-[#0072b1] font-extrabold">
                <Clock className="w-3.5 h-3.5" />
                <span>{currentDateTime.timeStr || "Live"}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ======================================================== */}
        {/* MAIN COLLAGE GRID: 3-Column Desktop / Mobile Collage     */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* ------------------------------------------------------ */}
          {/* LEFT COLUMN: Intro Sticky Note & Polaroid Carousel    */}
          {/* ------------------------------------------------------ */}
          <div className="lg:col-span-4 flex flex-col gap-8">

            {/* 1. INTRO CARD (Warm Paper Sticky Note with Marker Arrow Callout) */}
            <motion.div
              drag
              dragConstraints={{ left: -15, right: 15, top: -15, bottom: 15 }}
              dragElastic={0.15}
              whileDrag={{ scale: 1.02, zIndex: 40, cursor: "grabbing" }}
              whileHover={{ rotate: 0, scale: 1.01 }}
              initial={{ rotate: -2 }}
              className="relative w-full cursor-grab"
            >
              {/* Yellow Masking Tape at Top */}
              <div className="washi-tape washi-tape-yellow w-24 -top-3 left-8 rotate-[-2deg]" />

              <div className="w-full paper-bg-warm paper-crease-v1 border border-[#e2d8c3] p-6 rounded-xs shadow-[0_12px_30px_-8px_rgba(0,0,0,0.18)] text-slate-800 relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Pin className="w-4 h-4 text-rose-600 fill-rose-600/30" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600">
                      MEMO // #01
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-marker)] text-xs text-rose-600 px-2 py-0.5 rounded bg-rose-100 border border-rose-200 rotate-[3deg]">
                    #ME ✌️
                  </span>
                </div>

                {/* Main Intro Text with Marker Highlighter Highlight */}
                <p className="text-slate-800 font-sans text-sm sm:text-base leading-relaxed font-medium">
                  Hi! I&apos;m <strong className="text-[#0072b1] font-bold">Abdullah</strong>, a data, operations and systems analyst who loves building{" "}
                  <span className="relative inline-block px-1 bg-amber-200/80 rounded-xs font-semibold">creative web experiences</span>, solving tricky problems, and experimenting with cool tech.
                </p>

                {/* Red Pen Cheeky Annotation with Blue Sharpie Curved Arrow */}
                <div className="mt-5 pt-3 border-t border-dashed border-[#e2d8c3] relative">
                  <div className="text-xs font-mono text-rose-700 bg-rose-100/60 p-2.5 rounded-xs border border-rose-200 flex items-start gap-2">
                    <Pin className="w-4 h-4 text-rose-600 fill-rose-600/30" />
                    <span className="italic leading-snug">
                      &quot;has been kicked out of slack channels for using the word &apos;y&apos;all&apos;&quot;
                    </span>
                  </div>

                  {/* Sharpie Hand-Drawn Arrow & Note */}
                  <div className="mt-2 flex items-center justify-end gap-1 text-sky-600 font-[family-name:var(--font-marker)] text-xs rotate-[-3deg]">
                    <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
                      <path
                        d="M2 14C8 10 14 4 20 6M20 6L16 3M20 6L18 11"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>true story lol 💀</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. POLAROID CAROUSEL (Comic Burst Badges & Irregular Cutouts) */}
            <motion.div
              drag
              dragConstraints={{ left: -15, right: 15, top: -15, bottom: 15 }}
              dragElastic={0.15}
              whileDrag={{ scale: 1.02, zIndex: 40, cursor: "grabbing" }}
              whileHover={{ rotate: 0, scale: 1.01 }}
              initial={{ rotate: 1.5 }}
              className="relative paper-bg-warm border border-[#e2d8c3] p-5 rounded-xs shadow-[0_12px_30px_-8px_rgba(0,0,0,0.18)] cursor-grab text-slate-800"
            >
              {/* Paper Clip Top Right */}
              <div className="absolute -top-3.5 right-8 z-20 pointer-events-none">
                <svg width="22" height="32" viewBox="0 0 22 32" fill="none">
                  <path
                    d="M6 8V24C6 27.3137 8.68629 30 12 30C15.3137 30 18 27.3137 18 24V6C18 3.79086 16.2091 2 14 2C11.7909 2 10 3.79086 10 6V22C10 23.1046 10.8954 24 12 24C13.1046 24 14 23.1046 14 22V9"
                    stroke="#b45309"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="opacity-70"
                  />
                </svg>
              </div>

              {/* Header with Carousel Navigation */}
              <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#0072b1]" />
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-900">
                    POLAROIDS &amp; PASSIONS
                  </h3>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevPolaroid}
                    className="w-6 h-6 rounded-full bg-amber-200/80 hover:bg-amber-300 flex items-center justify-center text-slate-800 transition-colors cursor-pointer border border-amber-300"
                    title="Previous Polaroid"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] font-mono font-bold text-slate-600 min-w-[28px] text-center">
                    0{polaroidIndex + 1}/0{polaroids.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextPolaroid}
                    className="w-6 h-6 rounded-full bg-amber-200/80 hover:bg-amber-300 flex items-center justify-center text-slate-800 transition-colors cursor-pointer border border-amber-300"
                    title="Next Polaroid"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Irregular Polaroid Frame with Comic Sound Effect Badge */}
              <div
                onClick={nextPolaroid}
                className="relative cursor-pointer transition-transform hover:scale-[1.01]"
                title="Click to next slide"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={polaroids[polaroidIndex].id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 30 : -30, rotate: direction > 0 ? 4 : -4 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -30 : 30, rotate: direction > 0 ? -4 : 4 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={`relative paper-bg-warm ${polaroids[polaroidIndex].creaseClass} border-2 border-[#ded4bd] p-3 pb-4 rounded-xs shadow-md`}
                    style={{
                      // Irregular Scissor Cut / Asymmetrical Polygon Edges
                      clipPath:
                        polaroidIndex % 2 === 0
                          ? "polygon(1% 0.5%, 99% 1.5%, 98% 98.5%, 0.5% 99%)"
                          : "polygon(0.5% 2%, 99.5% 0.5%, 98.5% 99%, 1.5% 97.5%)",
                    }}
                  >
                    {/* Yellow Washi Tape on Individual Polaroid */}
                    <div className="washi-tape washi-tape-yellow w-16 -top-2 left-6 rotate-[-4deg]" />

                    {/* Comic Anime Sound Effect Badge in Top Right */}
                    <div className="absolute top-2 right-2 z-20 font-[family-name:var(--font-marker)] text-xs text-rose-600 bg-amber-300 px-2 py-0.5 rounded-xs rotate-[8deg] shadow-md border border-amber-500">
                      {polaroids[polaroidIndex].comicSound}
                    </div>

                    {/* Polaroid Graphic Container */}
                    <div className="relative mb-3 overflow-hidden rounded-xs">
                      {polaroids[polaroidIndex].visualGraphic}
                    </div>

                    {/* Polaroid Bottom Caption (Handwritten / Monospace Aesthetic) */}
                    <div className="px-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-slate-900">
                          {polaroids[polaroidIndex].title}
                        </h4>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#ebdcc2] text-slate-900 border border-[#ded4bd]">
                          {polaroids[polaroidIndex].badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 font-sans mt-1 leading-relaxed">
                        {polaroids[polaroidIndex].desc}
                      </p>
                      <div className="mt-2 text-[10px] font-mono text-slate-500 italic flex items-center justify-between">
                        <span>📍 {polaroids[polaroidIndex].caption}</span>
                        <span className="font-[family-name:var(--font-marker)] text-[10px] text-[#0072b1] rotate-[-2deg]">
                          TAP NEXT →
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dots Progress Indicator */}
              <div className="flex items-center justify-center gap-1.5 mt-3.5">
                {polaroids.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setDirection(i > polaroidIndex ? 1 : -1);
                      setPolaroidIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${polaroidIndex === i ? "w-6 bg-amber-600" : "w-1.5 bg-[#ded4bd] hover:bg-amber-400"
                      }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* ------------------------------------------------------ */}
          {/* CENTER COLUMN: Abdullah & The Great Pyramid Cutout    */}
          {/* ------------------------------------------------------ */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center my-auto">
            <ScrapbookPhoto />
          </div>

          {/* ------------------------------------------------------ */}
          {/* RIGHT COLUMN: Food & Bites, Watchlist                 */}
          {/* ------------------------------------------------------ */}
          <div className="lg:col-span-4 flex flex-col gap-8">

            {/* 3. FBT: FOOD & BITES (Warm Paper Tag with Comic Stamp & Marker Checkmarks) */}
            <motion.div
              drag
              dragConstraints={{ left: -15, right: 15, top: -15, bottom: 15 }}
              dragElastic={0.15}
              whileDrag={{ scale: 1.02, zIndex: 40, cursor: "grabbing" }}
              whileHover={{ rotate: 0, scale: 1.01 }}
              initial={{ rotate: 2 }}
              className="relative paper-bg-warm paper-crease-v3 border border-[#e2d8c3] p-5 rounded-xs shadow-[0_12px_30px_-8px_rgba(0,0,0,0.18)] cursor-grab text-slate-800"
            >
              {/* Yellow Washi Tape */}
              <div className="washi-tape washi-tape-yellow w-20 -top-3 right-8 rotate-[3deg]" />

              {/* Hand-Drawn Stamp Badge */}
              <div className="absolute -top-3 -left-3 font-[family-name:var(--font-marker)] text-[10px] text-emerald-700 bg-emerald-100 border border-emerald-400 px-2 py-0.5 rounded-xs rotate-[-8deg] shadow-xs">
                ✔ 100% CERTIFIED
              </div>

              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#e2d8c3] pb-3 mb-4 mt-1">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-900">
                  FBT • FOOD &amp; BITES
                </h3>
                <span className="text-[10px] font-mono font-bold text-slate-700 bg-[#ebdcc2] px-2 py-0.5 rounded-xs border border-[#ded4bd]">
                  PANTRY TAG
                </span>
              </div>

              {/* Likes & Dislikes */}
              <div className="space-y-3.5">
                {/* LIKES */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-wider">
                      <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
                      <span>VERIFIED LIKES</span>
                    </div>
                    <span className="font-[family-name:var(--font-marker)] text-[10px] text-emerald-600 rotate-[3deg]">
                      S-TIER
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {[
                      { name: "Burgers", desc: "Smashed patty, melted cheddar, brioche" },
                      { name: "Chocolate", desc: "Dark single-origin cacao" },
                      { name: "Good Coffee", desc: "Fresh espresso & pour-over" },
                    ].map((like) => (
                      <div
                        key={like.name}
                        className="flex items-start justify-between bg-[#ece3d3]/80 border border-[#ded4bd] px-3 py-1.5 rounded-xs"
                      >
                        <span className="text-xs font-mono font-bold text-slate-900">
                          {like.name}
                        </span>
                        <span className="text-[11px] font-mono text-slate-700">
                          {like.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DISLIKES */}
                <div className="pt-2.5 border-t border-dashed border-[#e2d8c3]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-rose-800 uppercase tracking-wider">
                      <X className="w-3.5 h-3.5 text-rose-700 stroke-[3]" />
                      <span>DISLIKES &amp; RED FLAGS</span>
                    </div>
                    <span className="font-[family-name:var(--font-marker)] text-[10px] text-rose-600 rotate-[-4deg]">
                      AVOID
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {[
                      { name: "Overcomplicated Recipes", desc: "37 steps for a sandwich" },
                      { name: "Slow Internet", desc: "2000ms ping & endless spinners" },
                    ].map((dislike) => (
                      <div
                        key={dislike.name}
                        className="flex items-start justify-between bg-rose-100/70 border border-rose-200/90 px-3 py-1.5 rounded-xs"
                      >
                        <span className="text-xs font-mono font-bold text-rose-950">
                          {dislike.name}
                        </span>
                        <span className="text-[11px] font-mono text-rose-900">
                          {dislike.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 4. WATCHLIST (Warm Paper Cinema Ticket with Sharpie Badges) */}
            <motion.div
              drag
              dragConstraints={{ left: -15, right: 15, top: -15, bottom: 15 }}
              dragElastic={0.15}
              whileDrag={{ scale: 1.02, zIndex: 40, cursor: "grabbing" }}
              whileHover={{ rotate: 0, scale: 1.01 }}
              initial={{ rotate: -1.5 }}
              className="relative paper-bg-warm paper-crease-v2 border border-[#e2d8c3] rounded-xs shadow-[0_12px_30px_-8px_rgba(0,0,0,0.18)] p-5 cursor-grab text-slate-800"
            >
              {/* Ticket Perforations at sides */}
              <div className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#eef2f6] dark:bg-[#05070c] border border-slate-300 dark:border-zinc-800" />
              <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#eef2f6] dark:bg-[#05070c] border border-slate-300 dark:border-zinc-800" />

              <div className="flex items-center justify-between border-b border-dashed border-[#ded4bd] pb-3 mb-3.5">
                <div className="flex items-center gap-2">
                  <Tv className="w-4 h-4 text-[#0072b1]" />
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-900">
                    WATCHLIST • ADMIT ONE
                  </h3>
                </div>
                <span className="font-[family-name:var(--font-marker)] text-xs text-rose-600 px-2 py-0.5 rounded bg-rose-100 border border-rose-300 rotate-[4deg]">
                  MUST WATCH!
                </span>
              </div>

              <div className="space-y-2">
                {watchlist.map((show, i) => (
                  <div
                    key={show.title}
                    className="flex items-center justify-between bg-[#ece3d3]/80 p-2.5 rounded-xs border border-[#ded4bd]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-[#0072b1]">
                        0{i + 1}
                      </span>
                      <div className="text-xs font-bold text-slate-900">
                        {show.title}
                      </div>
                    </div>

                    {/* Colorful Sharpie Marker Tag */}
                    <span className={`font-[family-name:var(--font-marker)] text-[10px] px-2 py-0.5 rounded-xs border border-black/10 rotate-[-1deg] ${show.doodleColor}`}>
                      {show.doodle}
                    </span>
                  </div>
                ))}
              </div>

              {/* Barcode Footer */}
              <div className="mt-3.5 pt-2 border-t border-[#ded4bd] flex items-center justify-between">
                <div className="h-4 flex items-center gap-[2px] opacity-60">
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 2].map((w, i) => (
                    <div
                      key={i}
                      className="bg-slate-900 h-full"
                      style={{ width: `${w * 1.5}px` }}
                    />
                  ))}
                </div>
                <span className="text-[9px] font-mono font-bold text-slate-600">
                  PASS #2026-DEV
                </span>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Search,
  Play,
  Bookmark,
  User,
  Star,
  Check,
  X,
  Compass,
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
  // Watchlist streaming-card state
  const [watchIndex, setWatchIndex] = useState(0);
  const [watchTab, setWatchTab] = useState("Trending");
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
      id: "running",
      title: "Running",
      subtitle: "South Asian Run Club",
      desc: "Community running sessions, member engagement and group coordination with South Asian Run Club.",
      caption: "South Asian Run Club",
      tag: "RUNNING",
      badge: "SARC",
      comicSound: "RUN!",
      creaseClass: "paper-crease-v2",
      icon: Activity,
      accentColor: "#0284c7",
      visualGraphic: (
        <div className="relative w-full h-56 rounded-xs overflow-hidden border border-[#ded4bd] shadow-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/polaroids/running-south-asian-run-club.jpg" alt="Abdullah running with two others in a park with South Asian Run Club" className="w-full h-full object-cover" />
        </div>
      ),
    },
    {
      id: "pen-y-fan",
      title: "Pen y Fan",
      subtitle: "886m Summit",
      desc: "At the summit marker on Pen y Fan, 886 metres.",
      caption: "Pen y Fan, 886m",
      tag: "EXPLORATION",
      badge: "886M",
      comicSound: "SUMMIT!",
      creaseClass: "paper-crease-v5",
      icon: Compass,
      accentColor: "#d97706",
      visualGraphic: (
        <div className="relative w-full h-56 rounded-xs overflow-hidden border border-[#ded4bd] shadow-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/polaroids/pen-y-fan-summit.jpg" alt="Abdullah at the Pen y Fan 886m summit marker" className="w-full h-full object-cover" />
        </div>
      ),
    },
    {
      id: "new-york-delorean",
      title: "New York",
      subtitle: "DeLorean, Times Square",
      desc: "In a DeLorean in Times Square, New York, in a Back to the Future t-shirt.",
      caption: "Times Square, New York",
      tag: "TRAVEL",
      badge: "NYC",
      comicSound: "88 MPH!",
      creaseClass: "paper-crease-v3",
      icon: Compass,
      accentColor: "#4f46e5",
      visualGraphic: (
        <div className="relative w-full h-56 rounded-xs overflow-hidden border border-[#ded4bd] shadow-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/polaroids/new-york-delorean.jpg" alt="Abdullah sitting in a DeLorean in Times Square, New York" className="w-full h-full object-cover" />
        </div>
      ),
    },
    {
      id: "creative-code",
      title: "Creative Tech",
      subtitle: "Coding & Building",
      desc: "Building tactile web interactions, physics animations, and fluid responsive UI.",
      caption: "Creative Labs",
      tag: "CRAFT",
      badge: "PASSION",
      comicSound: "BUILD!",
      creaseClass: "paper-crease-v1",
      icon: Code2,
      accentColor: "#059669",
      visualGraphic: (
        <div className="relative w-full h-56 bg-gradient-to-br from-[#d1fae5] via-[#ecfdf5] to-[#a7f3d0] rounded-xs overflow-hidden flex flex-col justify-between p-3 border border-emerald-300/80 shadow-inner">
          <div className="flex justify-between items-start">
            <span className="px-1.5 py-0.5 rounded bg-emerald-800 text-white font-mono text-[9px] font-bold tracking-wider shadow-xs">EXPERIMENT</span>
          </div>
          <div className="relative my-auto flex items-center justify-center">
            <svg width="74" height="60" viewBox="0 0 74 60" fill="none" className="drop-shadow-sm">
              <polygon points="37,8 65,22 65,46 37,56 9,46 9,22" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" fill="none" />
              <circle cx="37" cy="32" r="8" fill="#10b981" opacity="0.3" stroke="#059669" strokeWidth="1.5" />
              <circle cx="37" cy="8" r="3" fill="#047857" /><circle cx="65" cy="22" r="3" fill="#047857" /><circle cx="9" cy="22" r="3" fill="#047857" />
            </svg>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-emerald-900 font-semibold"><span>REACT • NEXT.JS</span><span>CODING</span></div>
        </div>
      ),
    }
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
    {
      title: "Game of Thrones",
      shortTitle: "GAME\nOF\nTHRONES",
      note: "Epic worldbuilding & strategy",
      year: 2011,
      genre: "Drama",
      rating: "9.2",
      runtime: "57m",
      posterClass: "from-[#2a1a08] via-[#57401a] to-[#0d0a06]",
      accentClass: "bg-amber-500/40",
      titleClass: "font-serif tracking-[0.18em] text-amber-100",
      tag: "TV-MA",
    },
    {
      title: "Mr. Robot",
      shortTitle: "mr.\nrobot_",
      note: "Cybersecurity & terminal realism",
      year: 2015,
      genre: "Thriller",
      rating: "8.5",
      runtime: "49m",
      posterClass: "from-[#02120c] via-[#063d2a] to-[#010604]",
      accentClass: "bg-emerald-500/40",
      titleClass: "font-mono lowercase tracking-tight text-emerald-300",
      tag: "TV-MA",
    },
    {
      title: "Solo Leveling",
      shortTitle: "SOLO\nLEVELING",
      note: "Peak progression & hype",
      year: 2024,
      genre: "Anime",
      rating: "8.3",
      runtime: "24m",
      posterClass: "from-[#160a33] via-[#4c1d95] to-[#070313]",
      accentClass: "bg-violet-500/40",
      titleClass: "font-black italic tracking-wide text-violet-100",
      tag: "ANIME",
    },
  ];

  const watchTabs = ["Trending", "New releases", "Top rated"];
  const activeShow = watchlist[watchIndex];
  const prevShowIndex = (watchIndex - 1 + watchlist.length) % watchlist.length;
  const nextShowIndex = (watchIndex + 1) % watchlist.length;
  const forYouOrder =
    watchTab === "New releases"
      ? [...watchlist].sort((a, b) => b.year - a.year)
      : watchTab === "Top rated"
        ? [...watchlist].sort((a, b) => Number(b.rating) - Number(a.rating))
        : watchlist;

  const selectWatchTab = (tab: string) => {
    setWatchTab(tab);
    if (tab === "New releases") setWatchIndex(2);
    else setWatchIndex(0);
  };

  const renderPoster = (show: (typeof watchlist)[number], textSize: string) => (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${show.posterClass} p-3`}>
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/15 blur-xl" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
      <span className="relative self-start rounded-full bg-black/45 px-1.5 py-0.5 text-[8px] font-bold tracking-widest text-white/90">
        {show.tag}
      </span>
      <span className={`relative whitespace-pre-line leading-[1.05] ${textSize} ${show.titleClass}`}>
        {show.shortTitle}
      </span>
      <span className="relative text-[8px] font-mono uppercase tracking-[0.2em] text-white/60">
        {show.year} · {show.genre}
      </span>
    </div>
  );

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
              <span>A curated collage of interests, snapshots and stories.</span>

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

            {/* 4. WATCHLIST (dark movie-streaming app card) */}
            <motion.div
              whileHover={{ rotate: 0, scale: 1.01 }}
              initial={{ rotate: -1.5 }}
              className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#050708] text-white shadow-[0_20px_45px_-12px_rgba(0,0,0,0.65)]"
            >
              {/* Blurred tint from the active poster */}
              <div className={`pointer-events-none absolute -top-16 left-1/2 h-56 w-72 -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500 ${activeShow.accentClass}`} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/50" />

              <div className="relative px-5 pb-4 pt-5">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">Watchlist</p>
                    <h3 className="text-lg font-extrabold tracking-tight">Must watch</h3>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/10">
                    <Search className="h-4 w-4 text-white/85" />
                  </span>
                </div>

                {/* Category tabs */}
                <div className="mt-4 flex gap-1.5" role="tablist" aria-label="Watchlist categories">
                  {watchTabs.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={watchTab === tab}
                      onClick={() => selectWatchTab(tab)}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                        watchTab === tab
                          ? "bg-white text-black"
                          : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Fanned poster carousel */}
                <div className="relative mt-5 flex items-center justify-center" style={{ perspective: "800px" }}>
                  <button
                    type="button"
                    onClick={() => setWatchIndex(prevShowIndex)}
                    aria-label={`Show ${watchlist[prevShowIndex].title}`}
                    className="absolute left-0 z-0 aspect-[2/3] w-24 cursor-pointer overflow-hidden rounded-2xl opacity-55 saturate-50 ring-1 ring-white/15 transition hover:opacity-80 sm:w-28"
                    style={{ transform: "rotate(-9deg) translateX(18%) scale(0.88)" }}
                  >
                    {renderPoster(watchlist[prevShowIndex], "text-[13px]")}
                  </button>

                  <AnimatePresence mode="wait">
                    <motion.button
                      key={activeShow.title}
                      type="button"
                      onClick={() => setWatchIndex(nextShowIndex)}
                      aria-label={`${activeShow.title}, tap for next`}
                      initial={{ opacity: 0, scale: 0.94, rotateY: 12 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.94, rotateY: -12 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative z-10 aspect-[2/3] w-36 cursor-pointer overflow-hidden rounded-2xl shadow-[0_24px_45px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/25 sm:w-40"
                    >
                      {renderPoster(activeShow, "text-[22px]")}
                      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-lg">
                        <Play className="ml-0.5 h-4 w-4 fill-black" />
                      </span>
                    </motion.button>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => setWatchIndex(nextShowIndex)}
                    aria-label={`Show ${watchlist[nextShowIndex].title}`}
                    className="absolute right-0 z-0 aspect-[2/3] w-24 cursor-pointer overflow-hidden rounded-2xl opacity-55 saturate-50 ring-1 ring-white/15 transition hover:opacity-80 sm:w-28"
                    style={{ transform: "rotate(9deg) translateX(-18%) scale(0.88)" }}
                  >
                    {renderPoster(watchlist[nextShowIndex], "text-[13px]")}
                  </button>
                </div>

                {/* Active title + metadata pills */}
                <div className="mt-5 text-center">
                  <p className="text-[11px] font-mono tracking-[0.25em] text-white/45">{activeShow.year}</p>
                  <h4 className="mt-1 text-xl font-extrabold tracking-tight">{activeShow.title}</h4>
                  <p className="mt-1 text-xs text-white/55">{activeShow.note}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-semibold">
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/85 ring-1 ring-white/10">{activeShow.genre}</span>
                    <span className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-white/85 ring-1 ring-white/10">
                      <Clock className="h-3 w-3" /> {activeShow.runtime}
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-black">
                      <Star className="h-3 w-3 fill-black" /> {activeShow.rating}
                    </span>
                  </div>

                  {/* Dots */}
                  <div className="mt-4 flex items-center justify-center gap-1.5">
                    {watchlist.map((show, i) => (
                      <button
                        key={show.title}
                        type="button"
                        onClick={() => setWatchIndex(i)}
                        aria-label={`Show ${show.title}`}
                        className={`h-1.5 cursor-pointer rounded-full transition-all ${watchIndex === i ? "w-6 bg-white" : "w-1.5 bg-white/30 hover:bg-white/60"}`}
                      />
                    ))}
                  </div>
                </div>

                {/* For you row */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-extrabold tracking-tight">For you</h5>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">{watchTab}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {forYouOrder.map((show) => {
                      const i = watchlist.indexOf(show);
                      return (
                        <button
                          key={show.title}
                          type="button"
                          onClick={() => setWatchIndex(i)}
                          className="group cursor-pointer text-left"
                          aria-label={`Show ${show.title}`}
                        >
                          <span className={`block aspect-[2/3] overflow-hidden rounded-xl ring-1 transition group-hover:ring-white/50 ${watchIndex === i ? "ring-white/70" : "ring-white/15"}`}>
                            {renderPoster(show, "text-[11px]")}
                          </span>
                          <span className="mt-1.5 block truncate text-[11px] font-bold leading-tight text-white/90">{show.title}</span>
                          <span className="mt-0.5 flex items-center gap-1 text-[10px] text-white/50">
                            <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                            {show.rating} · {show.year}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="mt-5 flex items-center justify-between rounded-full bg-white/[0.07] px-5 py-2.5 ring-1 ring-white/10">
                  {[
                    { icon: Home, label: "Home", active: false },
                    { icon: Search, label: "Search", active: false },
                    { icon: Play, label: "Watch", active: true },
                    { icon: Bookmark, label: "Saved", active: false },
                    { icon: User, label: "Profile", active: false },
                  ].map(({ icon: Icon, label, active }) => (
                    <span
                      key={label}
                      title={label}
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${active ? "bg-white text-black" : "text-white/55"}`}
                    >
                      <Icon className={`h-4 w-4 ${active ? "fill-black" : ""}`} />
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}

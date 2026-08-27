"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ScrapbookPhoto() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      drag
      dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
      dragElastic={0.2}
      whileDrag={{ scale: 1.03, zIndex: 40, cursor: "grabbing" }}
      whileHover={{ scale: 1.02, rotate: 0 }}
      initial={{ rotate: 1.5 }}
      animate={{ rotate: isHovered ? 0 : 1.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative cursor-grab select-none mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] group transition-shadow duration-300"
    >
      {/* Top Yellow Masking Tape */}
      <div className="washi-tape washi-tape-yellow w-28 -top-3 left-1/2 -translate-x-1/2 rotate-[-2deg] rounded-xs shadow-sm z-30" />

      {/* Decorative Safety Pin / Metal Clip (Top-Left) */}
      <div className="absolute -top-3.5 -left-2 z-30 pointer-events-none drop-shadow-md">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M8 26L24 10C25.5 8.5 28 9.5 28 11.5C28 12.5 27 14 25.5 15.5L13 28C10 31 5 29 4 25C3 21 6 16 10 12L22 2"
            stroke="#b45309"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-60"
          />
          <circle cx="23" cy="11" r="3" fill="#f59e0b" className="opacity-80" />
        </svg>
      </div>

      {/* Comic / Anime Sharpie Annotation 1: Pointing at Pyramid (Top-Right) */}
      <div className="absolute -top-7 -right-6 z-30 pointer-events-none flex flex-col items-center rotate-[8deg]">
        <span className="font-[family-name:var(--font-marker)] text-xs text-rose-600 dark:text-rose-400 font-bold tracking-wide drop-shadow-xs">
          4,500 yrs old!! 🏛️
        </span>
        <svg width="36" height="28" viewBox="0 0 36 28" fill="none" className="text-rose-500">
          <path
            d="M6 4C14 8 26 14 22 24M22 24L17 20M22 24L26 19"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Sharpie Sparkle / Doodle Burst (Top-Left on photo) */}
      <div className="absolute top-4 left-3 z-20 pointer-events-none text-sky-400 rotate-[-12deg]">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2L18 12L28 16L18 20L16 30L14 20L4 16L14 12L16 2Z"
            fill="currentColor"
            fillOpacity="0.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Outer Paper Cutout Frame with Torn Edge (Warm Textured Paper with Crease v1) */}
      <div className="relative paper-bg-warm paper-crease-v1 p-2.5 sm:p-3 pb-5 sm:pb-6 rounded-xs shadow-[0_20px_45px_-12px_rgba(0,0,0,0.35)] border border-[#e2d8c3] torn-cutout-border transition-all duration-300">
        
        {/* Photo Container with Jagged / Scissor-Cut Inner Border */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xs bg-slate-900 torn-edge shadow-inner">
          <Image
            src="/abdullah-pyramid.jpg"
            alt="Abdullah Metlo at the Great Pyramid of Giza"
            fill
            sizes="(max-width: 640px) 340px, (max-width: 1024px) 380px, 400px"
            className="object-cover object-[center_32%] filter contrast-[1.04] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
            priority
          />

          {/* Film Grain / Ambient Warm Light Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-amber-900/10 pointer-events-none" />

          {/* Comic Action Starburst Sticker (Bottom-Left on photo) */}
          <div className="absolute bottom-3 left-3 bg-amber-400 text-black px-2 py-0.5 rounded-xs font-[family-name:var(--font-marker)] text-[10px] uppercase font-bold tracking-wider rotate-[-6deg] shadow-md border border-black/30">
            ★ ADVENTURE MODE
          </div>
        </div>

        {/* Polaroid/Scrapbook Footer Caption - Sharpie Marker with Hand-Drawn Wavy Underline */}
        <div className="mt-3 px-1 flex flex-col items-center justify-center text-center">
          <span className="font-[family-name:var(--font-marker)] text-base sm:text-lg text-zinc-900 tracking-wide rotate-[-1.5deg] drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
            Great Pyramid of Giza, Egypt
          </span>
          {/* Red Sharpie Hand-Drawn Wavy Underline */}
          <svg width="180" height="12" viewBox="0 0 180 12" fill="none" className="text-rose-500 mt-0.5">
            <path
              d="M3 6C20 2 35 10 52 5C68 1 84 9 101 6C118 2 134 9 150 5C162 2 172 7 177 6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Decorative Bottom Stamp Badge */}
      <div className="absolute -bottom-4 -right-3 rotate-[-6deg] bg-amber-200 text-amber-950 border-2 border-dashed border-amber-500 px-3 py-1 rounded-xs text-[11px] font-mono font-bold uppercase tracking-widest shadow-md z-20 pointer-events-none">
        VERIFIED DEV
      </div>

      {/* Anime Lightning Doodle (Bottom-Left) */}
      <div className="absolute -bottom-3 -left-3 z-30 pointer-events-none rotate-[15deg]">
        <svg width="28" height="36" viewBox="0 0 28 36" fill="none">
          <path
            d="M16 2L4 18H14L10 34L24 16H14L16 2Z"
            fill="#fbbf24"
            stroke="#b45309"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </motion.div>
  );
}

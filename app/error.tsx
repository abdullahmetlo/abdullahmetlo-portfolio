"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  useEffect(() => {
    console.error("Application Runtime Error (HTTP 500 equivalent):", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-[#05070c] text-slate-800 dark:text-zinc-100 flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 blur-[160px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* Top Middle Logo with expanding hover animation */}
      <header className="absolute top-0 left-0 right-0 py-6 flex justify-center items-center z-20">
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
        </Link>
      </header>

      <div className="max-w-lg w-full text-center px-4 pt-16">
        {/* Status Code Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 dark:bg-red-950/40 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-mono font-bold tracking-wider uppercase mb-6 shadow-sm">
          <AlertTriangle className="w-4 h-4" />
          <span>HTTP 500 • Internal Application Error</span>
        </div>

        {/* Large 500 Display */}
        <h1 className="text-7xl sm:text-9xl font-black tracking-tighter bg-gradient-to-r from-red-600 via-rose-500 to-amber-600 dark:from-red-400 dark:via-rose-400 dark:to-amber-400 bg-clip-text text-transparent mb-4 select-none">
          500
        </h1>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
          Something Went Wrong
        </h2>

        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 mb-6 max-w-md mx-auto leading-relaxed">
          An unexpected error occurred during page rendering or execution.
        </p>

        {/* Digest / Debug Info Card */}
        {error?.digest && (
          <div className="bg-white/80 dark:bg-zinc-950/80 border border-slate-200/90 dark:border-zinc-800/90 rounded-2xl p-4 shadow-lg mb-8 text-left max-w-md mx-auto">
            <div className="text-[11px] font-mono text-slate-500 dark:text-zinc-500 mb-1">
              Error Reference ID:
            </div>
            <code className="text-xs font-mono text-slate-800 dark:text-zinc-300 break-all select-all">
              {error.digest}
            </code>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0072b1] to-sky-600 hover:from-[#005f94] hover:to-sky-500 text-white text-sm font-bold shadow-md shadow-[#0072b1]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-200/80 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white text-sm font-semibold hover:bg-slate-300/80 dark:hover:bg-zinc-800 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

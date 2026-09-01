"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  useEffect(() => {
    console.error("Critical Root Layout Error (HTTP 500 equivalent):", error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#05070c] text-zinc-100 flex flex-col items-center justify-center p-4 font-sans antialiased relative overflow-hidden">
        {/* Top Middle Logo with expanding hover animation */}
        <header className="absolute top-0 left-0 right-0 py-6 flex justify-center items-center z-20">
          <a
            href="/"
            onMouseEnter={() => setIsLogoHovered(true)}
            onMouseLeave={() => setIsLogoHovered(false)}
            className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-[#0072b1] rounded-xl p-1.5 transition-all"
            aria-label="Abdullah Metlo Home"
          >
            {/* Glowing Icon Monogram */}
            <div className="w-9 h-9 rounded-lg bg-zinc-950 border border-[#0072b1]/40 flex items-center justify-center shadow-lg shadow-[#0072b1]/20 group-hover:border-[#0072b1] group-hover:shadow-md transition-all duration-300">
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
                className="overflow-hidden whitespace-nowrap text-zinc-300 font-semibold inline-block"
              >
                ABDULLAH&nbsp;
              </motion.span>
              <span className="text-sky-400 font-bold tracking-wider">
                METLO
              </span>
            </div>
          </a>
        </header>

        <div className="max-w-lg w-full text-center px-4 pt-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/50 border border-red-500/30 text-red-400 text-xs font-mono font-bold tracking-wider uppercase mb-6">
            <AlertTriangle className="w-4 h-4" />
            <span>HTTP 500 • Critical System Error</span>
          </div>

          <h1 className="text-7xl sm:text-9xl font-black tracking-tighter bg-gradient-to-r from-red-400 via-rose-400 to-amber-400 bg-clip-text text-transparent mb-4">
            500
          </h1>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
            Critical Failure
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 mb-8 max-w-md mx-auto leading-relaxed">
            The application experienced a fatal error while rendering the root document.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => reset()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0072b1] to-sky-600 hover:from-[#005f94] hover:to-sky-500 text-white text-sm font-bold shadow-lg shadow-[#0072b1]/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Application</span>
            </button>

            <a
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white text-sm font-semibold hover:bg-zinc-800 transition-all"
            >
              Back to Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}

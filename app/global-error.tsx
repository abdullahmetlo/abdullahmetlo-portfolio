"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Critical Root Layout Error (HTTP 500 equivalent):", error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#05070c] text-zinc-100 flex flex-col items-center justify-center p-4 font-sans antialiased">
        <div className="max-w-lg w-full text-center px-4">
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

          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0072b1] to-sky-600 hover:from-[#005f94] hover:to-sky-500 text-white text-sm font-bold shadow-lg shadow-[#0072b1]/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Application</span>
          </button>
        </div>
      </body>
    </html>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, FolderOpen } from "lucide-react";

/**
 * Terminal 404, adapted natively from beUI's not-found/terminal block
 * (https://beui.dev/components/blocks/not-found/terminal).
 * A terminal types out a failed `cd` to the requested path, then a
 * `status 404` check, above the big status code and home link.
 * Colours matched to the site blue (#0072b1 / sky).
 */
export default function NotFound() {
  const pathname = usePathname() || "/page";
  const requestedPath =
    pathname.length > 42 ? `${pathname.slice(0, 42)}…` : pathname;

  const command = `cd ${requestedPath}`;
  const statusCommand = "status 404";

  // Typing sequence: command -> error line -> status command -> reveal.
  const [typedCommand, setTypedCommand] = useState("");
  const [showError, setShowError] = useState(false);
  const [typedStatus, setTypedStatus] = useState("");
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedCommand(command);
      setShowError(true);
      setTypedStatus(statusCommand);
      setRevealed(true);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    const charMs = 45;
    const startDelay = 350;

    for (let i = 1; i <= command.length; i++) {
      timers.push(
        setTimeout(() => setTypedCommand(command.slice(0, i)), startDelay + i * charMs)
      );
    }
    const errorAt = startDelay + command.length * charMs + 320;
    timers.push(setTimeout(() => setShowError(true), errorAt));

    const statusStart = errorAt + 550;
    for (let i = 1; i <= statusCommand.length; i++) {
      timers.push(
        setTimeout(
          () => setTypedStatus(statusCommand.slice(0, i)),
          statusStart + i * charMs
        )
      );
    }
    timers.push(
      setTimeout(
        () => setRevealed(true),
        statusStart + statusCommand.length * charMs + 350
      )
    );

    return () => timers.forEach(clearTimeout);
    // Run once on mount; the requested path does not change on this page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const typingCommand = typedCommand.length < command.length;
  const typingStatus = showError && typedStatus.length < statusCommand.length;

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-[#05070c] text-slate-800 dark:text-zinc-100 flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0072b1]/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/10 blur-[160px] rounded-full pointer-events-none" />

      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-xl"
      >
        {/* Terminal window */}
        <div className="rounded-2xl border border-[#0072b1]/30 dark:border-sky-400/25 bg-[#0a1622] shadow-2xl shadow-[#0072b1]/20 overflow-hidden">
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#0d1d2e] border-b border-sky-400/15">
            <span className="w-3 h-3 rounded-full bg-[#0072b1]" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-sky-400" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-sky-200/70" aria-hidden="true" />
            <span className="ml-2 font-mono text-xs text-sky-200/80">
              ~/abdullahmetlo
            </span>
          </div>

          {/* Terminal body */}
          <div
            className="px-5 py-5 font-mono text-sm leading-7 text-sky-100 min-h-[8.5rem]"
            aria-hidden="true"
          >
            <p className="break-all">
              <span className="text-sky-400 font-bold">$</span> {typedCommand}
              {typingCommand && (
                <span className="ml-0.5 inline-block w-2 h-4 translate-y-0.5 bg-sky-300 animate-pulse" />
              )}
            </p>
            {showError && (
              <p className="text-rose-300/90 break-all">
                cd: no such file or directory: {requestedPath}
              </p>
            )}
            {showError && (
              <p>
                <span className="text-sky-400 font-bold">$</span> {typedStatus}
                {(typingStatus || revealed) && (
                  <span className="ml-0.5 inline-block w-2 h-4 translate-y-0.5 bg-sky-300 animate-pulse" />
                )}
              </p>
            )}
          </div>
        </div>

        {/* Status block, revealed once the terminal finishes */}
        <motion.div
          initial={false}
          animate={
            revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mt-8"
          aria-hidden={!revealed}
        >
          <h1 className="text-7xl sm:text-8xl font-black tracking-tighter bg-gradient-to-r from-slate-900 via-[#0072b1] to-sky-500 dark:from-white dark:via-sky-400 dark:to-[#0072b1] bg-clip-text text-transparent select-none">
            404
          </h1>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Page not found
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
            The page you are looking for moved, vanished, or never existed.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              tabIndex={revealed ? undefined : -1}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0072b1] to-sky-600 hover:from-[#005f94] hover:to-sky-500 text-white text-sm font-bold shadow-md shadow-[#0072b1]/25 hover:scale-[1.02] active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#0072b1] focus:ring-offset-2 dark:focus:ring-offset-[#05070c]"
            >
              <Home className="w-4 h-4" />
              <span>Back home</span>
            </Link>
            <Link
              href="/#projects"
              tabIndex={revealed ? undefined : -1}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/80 dark:bg-zinc-950/80 border border-[#0072b1]/35 text-[#0072b1] dark:text-sky-300 text-sm font-bold hover:border-[#0072b1] hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#0072b1] focus:ring-offset-2 dark:focus:ring-offset-[#05070c]"
            >
              <FolderOpen className="w-4 h-4" />
              <span>Browse projects</span>
            </Link>
          </div>
        </motion.div>
      </motion.main>
    </div>
  );
}

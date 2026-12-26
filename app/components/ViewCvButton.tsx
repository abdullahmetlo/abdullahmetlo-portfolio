"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  Printer,
  Share2,
  X,
} from "lucide-react";

const CV_PATH = "/cv/Abdullah_Metlo_CV.pdf";

type ViewCvButtonProps = {
  className?: string;
  onOpen?: () => void;
};

export default function ViewCvButton({ className = "", onOpen }: ViewCvButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "copied" | "shared">("idle");
  const [isExpanded, setIsExpanded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const close = useCallback(() => {
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      setShareState("idle");
      setIsExpanded(false);
    }, 180);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [close, isOpen]);

  const open = () => {
    onOpen?.();
    setIsClosing(false);
    setIsOpen(true);
  };

  const share = async () => {
    const url = new URL(CV_PATH, window.location.origin).toString();
    const shareData = {
      title: "Abdullah Metlo CV",
      text: "Abdullah Metlo - Data, Operations & Systems Analyst CV",
      url,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareState("shared");
      } else {
        await navigator.clipboard.writeText(url);
        setShareState("copied");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setShareState("copied");
      } catch {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    }
  };

  const print = () => {
    try {
      const frameWindow = frameRef.current?.contentWindow;
      if (!frameWindow) throw new Error("CV preview is not ready");
      frameWindow.focus();
      frameWindow.print();
    } catch {
      window.open(CV_PATH, "_blank", "noopener,noreferrer");
    }
  };

  const toggleExpanded = async () => {
    const next = !isExpanded;
    setIsExpanded(next);
    // Native fullscreen where supported (desktop/Android). iOS Safari does
    // not support element fullscreen, so the expanded 100dvh layout above
    // is the reliable fallback and always applies.
    try {
      if (next && panelRef.current?.requestFullscreen) {
        await panelRef.current.requestFullscreen();
      } else if (!next && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback layout already applied.
    }
  };

  const actionClass =
    "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#0072b1] focus:ring-offset-2 dark:focus:ring-offset-zinc-950 sm:flex-none sm:px-4";
  const secondaryActionClass =
    "border border-white/60 bg-white/55 text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl hover:border-[#0072b1]/60 hover:bg-white/85 hover:text-[#0072b1] dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-sky-300";

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={className}
        aria-haspopup="dialog"
        aria-label="View Abdullah Metlo CV"
      >
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>View CV</span>
      </button>

      {isOpen &&
        createPortal(
          <div
            className={`cv-modal-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-[#022036]/55 backdrop-blur-xl backdrop-saturate-150 dark:bg-black/65 ${isExpanded ? "p-0 sm:items-stretch sm:p-0" : "p-0 sm:items-center sm:p-6"} ${
              isClosing ? "is-closing" : ""
            }`}
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <section
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cv-modal-title"
              className={`cv-modal-panel flex w-full flex-col overflow-hidden border border-white/60 bg-white/55 shadow-[0_32px_100px_rgba(2,32,54,0.45),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-zinc-950/50 dark:shadow-[0_32px_100px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] ${isExpanded ? "h-[100dvh] max-w-none rounded-none sm:h-[100dvh] sm:rounded-none" : "h-[94dvh] max-w-5xl rounded-t-[1.75rem] sm:h-[min(92dvh,980px)] sm:rounded-[1.75rem]"} ${
                isClosing ? "is-closing" : ""
              }`}
            >
              <header className="flex items-center justify-between gap-4 border-b border-white/50 bg-white/45 backdrop-blur-xl backdrop-saturate-150 px-4 py-3.5 dark:border-white/10 dark:bg-white/5 sm:px-6 sm:py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0072b1]/30 bg-white/55 text-[#0072b1] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl dark:border-sky-400/30 dark:bg-white/5 dark:text-sky-300">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="cv-modal-title"
                      className="truncate text-base font-bold text-slate-950 dark:text-white sm:text-lg"
                    >
                      Abdullah Metlo CV
                    </h2>
                    <p className="truncate text-xs text-slate-500 dark:text-zinc-400 sm:text-sm">
                      Data, Operations &amp; Systems Analyst
                    </p>
                  </div>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={close}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 bg-white/55 text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl transition-all hover:rotate-90 hover:border-[#0072b1]/50 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-sky-300"
                  aria-label="Close CV preview"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </header>

              <div className={`relative min-h-0 flex-1 bg-gradient-to-br from-sky-100/70 via-white/30 to-[#0072b1]/15 dark:from-sky-500/10 dark:via-white/5 dark:to-[#0072b1]/20 ${isExpanded ? "p-0 sm:p-0" : "p-2 sm:p-4"}`}>
                <iframe
                  ref={frameRef}
                  src={`${CV_PATH}#toolbar=0&navpanes=0&view=FitH`}
                  title="Abdullah Metlo CV preview"
                  className="h-full w-full rounded-xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.16)] dark:border-zinc-800"
                />
                <button
                  type="button"
                  onClick={toggleExpanded}
                  aria-pressed={isExpanded}
                  className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 shadow-[0_10px_24px_rgba(2,32,54,0.18),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl transition-all hover:border-[#0072b1]/50 hover:bg-white/90 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:text-sky-300 sm:right-6 sm:top-6"
                  aria-label={isExpanded ? "Exit CV fullscreen" : "View CV fullscreen"}
                  title={isExpanded ? "Exit fullscreen" : "View CV fullscreen"}
                >
                  {isExpanded ? (
                    <Minimize2 className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <footer className="border-t border-white/50 bg-white/45 backdrop-blur-xl backdrop-saturate-150 px-3 py-3 dark:border-white/10 dark:bg-white/5 sm:px-6 sm:py-4">
                <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-2.5">
                  <a
                    href={CV_PATH}
                    download="Abdullah_Metlo_CV.pdf"
                    className={`${actionClass} bg-gradient-to-r from-sky-500 to-[#0072b1] text-white shadow-[0_10px_24px_rgba(0,114,177,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] hover:from-sky-400 hover:to-[#005a8c]`}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={share}
                    className={`${actionClass} ${secondaryActionClass}`}
                    aria-live="polite"
                  >
                    {shareState === "idle" ? (
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    )}
                    {shareState === "copied"
                      ? "Link copied"
                      : shareState === "shared"
                        ? "Shared"
                        : "Share"}
                  </button>
                  <button
                    type="button"
                    onClick={print}
                    className={`${actionClass} ${secondaryActionClass}`}
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Print
                  </button>
                </div>
              </footer>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}

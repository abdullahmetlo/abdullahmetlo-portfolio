"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  Download,
  Maximize2,
  FileText,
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
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const close = useCallback(() => {
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      setShareState("idle");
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

  const actionClass =
    "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#0072b1] focus:ring-offset-2 dark:focus:ring-offset-zinc-950 sm:flex-none sm:px-4";
  const secondaryActionClass =
    "border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-[#0072b1]/50 hover:text-[#0072b1] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300";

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
            className={`cv-modal-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-md sm:items-center sm:p-6 ${
              isClosing ? "is-closing" : ""
            }`}
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="cv-modal-title"
              className={`cv-modal-panel flex h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[1.75rem] border border-white/60 bg-white shadow-[0_32px_100px_rgba(2,32,54,0.45)] dark:border-white/10 dark:bg-zinc-950 sm:h-[min(92dvh,980px)] sm:rounded-[1.75rem] ${
                isClosing ? "is-closing" : ""
              }`}
            >
              <header className="flex items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-950/90 sm:px-6 sm:py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0072b1]/10 text-[#0072b1] dark:bg-sky-400/10 dark:text-sky-300">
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
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:rotate-90 hover:border-[#0072b1]/50 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-sky-300"
                  aria-label="Close CV preview"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </header>

              <div className="relative min-h-0 flex-1 bg-slate-100 p-2 dark:bg-zinc-900 sm:p-4">
                <a
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open full CV"
                  title="Open full CV"
                  className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-[0_10px_28px_rgba(15,23,42,0.22)] backdrop-blur transition-all hover:scale-105 hover:border-[#0072b1]/50 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:text-sky-300 sm:right-6 sm:top-6"
                >
                  <Maximize2 className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
                <iframe
                  ref={frameRef}
                  src={`${CV_PATH}#toolbar=0&navpanes=0&view=FitH`}
                  title="Abdullah Metlo CV preview"
                  className="h-full w-full rounded-xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.16)] dark:border-zinc-800"
                />
              </div>

              <footer className="border-t border-slate-200/80 bg-white/95 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-950/95 sm:px-6 sm:py-4">
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-2.5">
                  <a
                    href={CV_PATH}
                    download="Abdullah_Metlo_CV.pdf"
                    className={`${actionClass} bg-[#0072b1] text-white shadow-[0_10px_24px_rgba(0,114,177,0.28)] hover:bg-[#005a8c]`}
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
                  <a
                    href={CV_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${actionClass} ${secondaryActionClass}`}
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    Open full
                  </a>
                </div>
              </footer>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}

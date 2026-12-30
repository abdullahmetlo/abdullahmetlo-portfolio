"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Printer,
  RotateCcw,
  Share2,
  X,
} from "lucide-react";

const CV_PATH = "/cv/Abdullah_Metlo_CV.pdf";
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 1.25;

const clampZoom = (value: number) =>
  Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));

// Shared across every View CV button so intent preloads pdf.js once.
// Nothing loads until hover, focus or touch signals the visitor may
// open the CV; the initial page stays free of the viewer chunk.
let pdfJsPromise: Promise<typeof import("pdfjs-dist")> | null = null;

function loadPdfJs() {
  if (!pdfJsPromise) {
    pdfJsPromise = import("pdfjs-dist")
      .then((pdfjs) => {
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        // Warm the worker file too, so opening does not wait on it.
        void fetch(pdfjs.GlobalWorkerOptions.workerSrc, {
          cache: "force-cache",
        }).catch(() => undefined);
        return pdfjs;
      })
      .catch((error) => {
        // Let a later open retry instead of caching the failure.
        pdfJsPromise = null;
        throw error;
      });
  }
  return pdfJsPromise;
}

function preloadPdfJs() {
  void loadPdfJs().catch(() => undefined);
}

type ViewCvButtonProps = {
  className?: string;
  onOpen?: () => void;
  onClose?: () => void;
};

export default function ViewCvButton({ className = "", onOpen, onClose }: ViewCvButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "copied" | "shared">("idle");
  const [isExpanded, setIsExpanded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [renderError, setRenderError] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const isClosingRef = useRef(false);
  const wasFullscreenRef = useRef(false);
  // Latest callback without making `close` (and its effect) unstable:
  // an inline onClose from Navbar must not re-run the open effect,
  // which would re-capture body overflow and steal focus back.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const zoomRef = useRef(1);

  // Zoom around the centre of the visible area so the part being read
  // stays in view; the sizer div gives the scroll container its pan area.
  const applyZoom = useCallback((next: number) => {
    const clamped = clampZoom(next);
    const viewport = viewportRef.current;
    const previous = zoomRef.current;
    if (clamped === previous) return;
    zoomRef.current = clamped;
    setZoom(clamped);
    if (!viewport) return;
    const centreX = (viewport.scrollLeft + viewport.clientWidth / 2) / previous;
    const centreY = (viewport.scrollTop + viewport.clientHeight / 2) / previous;
    requestAnimationFrame(() => {
      viewport.scrollLeft = centreX * clamped - viewport.clientWidth / 2;
      viewport.scrollTop = centreY * clamped - viewport.clientHeight / 2;
    });
  }, []);

  const close = useCallback(() => {
    // Idempotent: repeated Escape / backdrop clicks during the closing
    // animation must not queue a second restore.
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setIsClosing(true);
    if (document.fullscreenElement === panelRef.current) {
      document.exitFullscreen().catch(() => undefined);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setIsOpen(false);
      setIsClosing(false);
      isClosingRef.current = false;
      setShareState("idle");
      setIsExpanded(false);
      wasFullscreenRef.current = false;
      zoomRef.current = 1;
      setZoom(1);
      // Let the owner restore whatever surrounded the trigger (e.g.
      // Navbar menu/visibility) before focus returns to the trigger,
      // so the trigger is visible again when it receives focus.
      onCloseRef.current?.();
      requestAnimationFrame(() => {
        triggerRef.current?.focus({ preventScroll: true });
      });
    }, 180);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
      else if (event.key === "+" || event.key === "=") applyZoom(zoomRef.current * ZOOM_STEP);
      else if (event.key === "-" || event.key === "_") applyZoom(zoomRef.current / ZOOM_STEP);
      else if (event.key === "0") applyZoom(1);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [applyZoom, close, isOpen]);

  // Native fullscreen swallows the first Escape to exit fullscreen
  // (the keydown above may never fire). Sync the expanded state so
  // the toggle/layout do not claim fullscreen after that Escape;
  // a second Escape then closes the modal via the handler above.
  // The iOS expanded fallback never enters fullscreen, so it is
  // unaffected (wasFullscreenRef stays false there).
  useEffect(() => {
    if (!isOpen) return;
    const onFullscreenChange = () => {
      if (document.fullscreenElement === panelRef.current) {
        wasFullscreenRef.current = true;
      } else if (wasFullscreenRef.current) {
        wasFullscreenRef.current = false;
        setIsExpanded(false);
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [isOpen]);

  // Render PDF pages to canvas with pdf.js (lazy chunk, only on open).
  // iOS Safari renders a PDF iframe at its own page width and clips the
  // right edge regardless of iframe size/FitH, so scaling the iframe
  // could never un-clip it. Canvas pages fit the container width at
  // 100%, centre below 100%, and pan only above 100%.
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    let renderTimer: number | undefined;
    const tasks: { cancel: () => void }[] = [];

    const render = async () => {
      try {
        const pdfjs = await loadPdfJs();
        const doc = await pdfjs.getDocument(CV_PATH).promise;
        if (cancelled) return;
        setPageCount(doc.numPages);
        const container = pagesRef.current;
        const viewport = viewportRef.current;
        if (!container || !viewport) return;
        // Measure the laid-out sizer, not viewport.clientWidth * zoom:
        // the sizer's percentage width already resolves against the
        // scrollport content box (scrollbar and parent padding
        // excluded), so this is exactly the CSS width each canvas
        // will occupy at 100% / 80% / any zoom. Deriving it from the
        // viewport instead can disagree by the scrollbar width and
        // clip the right edge. The 280 floor only sharpens the
        // bitmap on narrow screens; CSS below still fits it to the
        // container, so it can never widen the page.
        const cssWidth = Math.max(
          280,
          container.clientWidth || viewport.clientWidth * zoomRef.current,
        );
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const scale = (cssWidth / base.width) * dpr;
          const pageViewport = page.getViewport({ scale });
          let pageWrap = container.children[n - 1] as HTMLDivElement | undefined;
          let canvas: HTMLCanvasElement | null = null;
          let linkLayer: HTMLDivElement | null = null;
          if (pageWrap) {
            canvas = pageWrap.querySelector("canvas");
            linkLayer = pageWrap.querySelector("[data-cv-link-layer]");
          }
          if (!pageWrap || !canvas || !linkLayer) {
            pageWrap = document.createElement("div");
            pageWrap.style.position = "relative";
            pageWrap.style.width = "100%";
            pageWrap.style.maxWidth = "100%";
            pageWrap.style.boxSizing = "border-box";

            canvas = document.createElement("canvas");
            canvas.className =
              "block h-auto w-full rounded-xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.16)] dark:border-zinc-800";
            canvas.setAttribute("role", "img");
            canvas.setAttribute("aria-label", `Abdullah Metlo CV page ${n}`);
            // Inline fit-width as well as the Tailwind classes: this
            // canvas is created imperatively, so its no-clip sizing
            // must not depend on utility generation for a JS string.
            // border-box keeps the 1px border inside the 100%.
            canvas.style.display = "block";
            canvas.style.width = "100%";
            canvas.style.maxWidth = "100%";
            canvas.style.height = "auto";
            canvas.style.boxSizing = "border-box";

            // Canvas rendering drops PDF link annotations, so recreate
            // them as real anchors over the page. The layer is inset
            // by the canvas border, making percentage coordinates
            // below line up with the rendered page content at every
            // zoom, fullscreen size and phone width.
            linkLayer = document.createElement("div");
            linkLayer.dataset.cvLinkLayer = "true";
            linkLayer.style.position = "absolute";
            linkLayer.style.top = "1px";
            linkLayer.style.right = "1px";
            linkLayer.style.bottom = "1px";
            linkLayer.style.left = "1px";
            linkLayer.style.borderRadius = "0.75rem";
            linkLayer.style.pointerEvents = "none";

            pageWrap.append(canvas, linkLayer);
            container.appendChild(pageWrap);
          }
          canvas.width = Math.floor(pageViewport.width);
          canvas.height = Math.floor(pageViewport.height);
          const context = canvas.getContext("2d");
          if (!context) continue;
          const task = page.render({ canvasContext: context, viewport: pageViewport });
          tasks.push(task);

          const annotations = await page
            .getAnnotations({ intent: "display" })
            .catch(() => []);
          if (cancelled) return;
          linkLayer.replaceChildren();
          for (const annotation of annotations) {
            if (annotation.subtype !== "Link" || !annotation.url || !annotation.rect) {
              continue;
            }
            let url: URL;
            try {
              url = new URL(annotation.url);
            } catch {
              continue;
            }
            if (!["http:", "https:", "mailto:"].includes(url.protocol)) continue;

            const [x1, y1, x2, y2] = base.convertToViewportRectangle(annotation.rect);
            const left = Math.min(x1, x2);
            const top = Math.min(y1, y2);
            const width = Math.abs(x2 - x1);
            const height = Math.abs(y2 - y1);
            if (!width || !height) continue;

            const link = document.createElement("a");
            link.href = url.toString();
            link.className = "cv-pdf-link";
            link.style.position = "absolute";
            link.style.left = `${(left / base.width) * 100}%`;
            link.style.top = `${(top / base.height) * 100}%`;
            link.style.width = `${(width / base.width) * 100}%`;
            link.style.height = `${(height / base.height) * 100}%`;
            link.style.pointerEvents = "auto";
            link.style.cursor = "pointer";
            link.style.borderRadius = "2px";
            const label =
              url.protocol === "mailto:"
                ? `Email ${url.pathname}`
                : url.hostname.includes("linkedin.com")
                  ? "Open Abdullah Metlo on LinkedIn"
                  : url.hostname.includes("github.com")
                    ? "Open Abdullah Metlo on GitHub"
                    : url.hostname.includes("abdullahmetlo.com")
                      ? "Open Abdullah Metlo portfolio"
                      : `Open ${url.hostname}`;
            link.setAttribute("aria-label", label);
            link.title = label;
            if (url.protocol !== "mailto:") {
              link.target = "_blank";
              link.rel = "noopener noreferrer";
            }
            linkLayer.appendChild(link);
          }
          await task.promise.catch(() => undefined);
        }
      } catch {
        if (!cancelled) setRenderError(true);
      }
    };

    renderTimer = window.setTimeout(render, 120);
    const onResize = () => {
      window.clearTimeout(renderTimer);
      renderTimer = window.setTimeout(render, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.clearTimeout(renderTimer);
      window.removeEventListener("resize", onResize);
      tasks.forEach((task) => task.cancel());
    };
  }, [isOpen, isExpanded, zoom]);

  // Ctrl/cmd-wheel (also trackpad pinch) and two-finger touch pinch.
  // Events over the PDF itself go to the native viewer, which zooms
  // internally; these handlers cover the surrounding viewport area,
  // and the +/- buttons work everywhere.
  useEffect(() => {
    if (!isOpen) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      applyZoom(zoomRef.current * Math.exp(-event.deltaY * 0.0015));
    };

    let pinchStartDistance = 0;
    let pinchStartZoom = 1;
    const touchDistance = (touches: TouchList) =>
      Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY,
      );
    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 2) return;
      pinchStartDistance = touchDistance(event.touches);
      pinchStartZoom = zoomRef.current;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 2 || pinchStartDistance === 0) return;
      event.preventDefault();
      applyZoom(pinchStartZoom * (touchDistance(event.touches) / pinchStartDistance));
    };
    const onTouchEnd = () => {
      pinchStartDistance = 0;
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    viewport.addEventListener("touchmove", onTouchMove, { passive: false });
    viewport.addEventListener("touchend", onTouchEnd);
    viewport.addEventListener("touchcancel", onTouchEnd);
    return () => {
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("touchstart", onTouchStart);
      viewport.removeEventListener("touchmove", onTouchMove);
      viewport.removeEventListener("touchend", onTouchEnd);
      viewport.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [applyZoom, isOpen]);

  const open = () => {
    onOpen?.();
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
    isClosingRef.current = false;
    setIsClosing(false);
    setRenderError(false);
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
    window.open(CV_PATH, "_blank", "noopener,noreferrer");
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
        ref={triggerRef}
        type="button"
        onClick={open}
        onMouseEnter={preloadPdfJs}
        onFocus={preloadPdfJs}
        onTouchStart={preloadPdfJs}
        className={className}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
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
                      className="break-words text-base font-bold leading-tight text-slate-950 dark:text-white sm:text-lg"
                    >
                      Abdullah Metlo CV
                    </h2>
                    <p className="break-words text-xs leading-snug text-slate-500 dark:text-zinc-400 sm:text-sm">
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
                <div
                  ref={viewportRef}
                  className="h-full w-full overflow-auto overscroll-contain"
                  // Reserve the scrollbar gutter up front so the
                  // sizer width measured before pages render is the
                  // same width it keeps once the scrollbar appears;
                  // otherwise 100% would shrink under a wider bitmap.
                  style={{ touchAction: "pan-x pan-y", scrollbarGutter: "stable" }}
                >
                  {renderError ? (
                    <div className="flex h-full items-center justify-center p-6 text-center">
                      <a
                        href={CV_PATH}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-[#0072b1] px-5 py-3 text-sm font-semibold text-white"
                      >
                        Open CV PDF
                      </a>
                    </div>
                  ) : (
                    <div
                      ref={pagesRef}
                      className="mx-auto flex flex-col gap-3"
                      // Fit-width centred: at 100% the sizer is exactly
                      // the scrollport content width, at 80% auto
                      // margins centre it with equal gutters, and only
                      // above 100% does it overflow for panning (auto
                      // margins then resolve to 0, so the left edge
                      // stays reachable). maxWidth caps any sub-pixel
                      // rounding at or below 100%.
                      style={{
                        width: `${zoom * 100}%`,
                        maxWidth: zoom <= 1 ? "100%" : "none",
                        marginInline: "auto",
                        boxSizing: "border-box",
                      }}
                      aria-label={
                        pageCount
                          ? `Abdullah Metlo CV preview, ${pageCount} pages`
                          : "Loading CV preview"
                      }
                    />
                  )}
                </div>
                <div
                  className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/60 bg-white/70 p-1 shadow-[0_10px_24px_rgba(2,32,54,0.18),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/60"
                  role="group"
                  aria-label="CV zoom controls"
                >
                  <button
                    type="button"
                    onClick={() => applyZoom(zoom / ZOOM_STEP)}
                    disabled={zoom <= MIN_ZOOM}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition-all hover:bg-white/90 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-sky-300"
                    aria-label="Zoom out CV"
                    title="Zoom out"
                  >
                    <Minus className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyZoom(1)}
                    className="inline-flex h-11 min-w-16 items-center justify-center rounded-full px-2 text-sm font-semibold tabular-nums text-slate-700 transition-all hover:bg-white/90 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-sky-300"
                    aria-label={`CV zoom ${Math.round(zoom * 100)} percent. Reset zoom`}
                    aria-live="polite"
                    title="Reset zoom to 100%"
                  >
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={() => applyZoom(zoom * ZOOM_STEP)}
                    disabled={zoom >= MAX_ZOOM}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition-all hover:bg-white/90 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-sky-300"
                    aria-label="Zoom in CV"
                    title="Zoom in"
                  >
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyZoom(1)}
                    disabled={zoom === 1}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition-all hover:bg-white/90 hover:text-[#0072b1] focus:outline-none focus:ring-2 focus:ring-[#0072b1] disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-sky-300"
                    aria-label="Reset CV zoom"
                    title="Reset zoom"
                  >
                    <RotateCcw className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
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

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Phase = "idle" | "zoom" | "hold" | "return" | "done";
type Box = { left: number; top: number; width: number; dx: number; dy: number; scale: number };

const KEY = "hero-card-intro-v2";
const ZOOM_MS = 750;
const HOLD_MS = 1400;

export default function HeroIntroZoom({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const started = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [box, setBox] = useState<Box | null>(null);
  const [big, setBig] = useState(false);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const finish = useCallback((instant = false) => {
    clear();
    try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    if (instant) { setPhase("done"); setBox(null); setBig(false); return; }
    setPhase("return");
    setBig(false);
    timers.current.push(window.setTimeout(() => { setPhase("done"); setBox(null); }, ZOOM_MS));
  }, []);

  useEffect(() => {
    if (started.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const force = new URLSearchParams(window.location.search).has("intro");
    try { if (!force && sessionStorage.getItem(KEY)) return; } catch { /* run anyway */ }
    started.current = true;
    let tries = 0;
    const attempt = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if ((!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) && tries++ < 20) {
        timers.current.push(window.setTimeout(attempt, 150));
        return;
      }
      if (!rect.width || !rect.height) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scale = Math.max(
        Math.min((vw * 0.97) / rect.width, (vh * 0.94) / rect.height),
        Math.min(1.5, (vh * 0.96) / rect.height),
      );
      setBox({
        left: rect.left, top: rect.top, width: rect.width,
        dx: vw / 2 - (rect.left + rect.width / 2),
        dy: vh / 2 - (rect.top + rect.height / 2),
        scale,
      });
      setPhase("zoom");
      // Next frame so the small state paints before transitioning big.
      requestAnimationFrame(() => requestAnimationFrame(() => setBig(true)));
      timers.current.push(window.setTimeout(() => setPhase("hold"), ZOOM_MS));
      timers.current.push(window.setTimeout(() => finish(), ZOOM_MS + HOLD_MS));
    };
    timers.current.push(window.setTimeout(attempt, 350));
    return clear;
  }, [finish]);

  const active = phase === "zoom" || phase === "hold" || phase === "return";

  useEffect(() => {
    if (!active) return;
    const dismiss = () => finish(true);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") finish(true); };
    window.addEventListener("wheel", dismiss, { passive: true, once: true });
    window.addEventListener("touchmove", dismiss, { passive: true, once: true });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchmove", dismiss);
      window.removeEventListener("keydown", key);
    };
  }, [active, finish]);

  return (
    <>
      <div ref={ref} className="relative w-full" style={{ visibility: active ? "hidden" : undefined }}>
        {children}
      </div>
      {active && box && createPortal(
        <div className="fixed inset-0 z-[90]" role="presentation" onClick={() => finish(true)}>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              opacity: big ? 1 : 0,
              transition: `opacity ${ZOOM_MS}ms ease, backdrop-filter ${ZOOM_MS}ms ease`,
              backdropFilter: big ? "blur(14px) saturate(1.4)" : "blur(0px)",
              WebkitBackdropFilter: big ? "blur(14px) saturate(1.4)" : "blur(0px)",
              background: "radial-gradient(120% 120% at 50% 40%, rgba(0,114,177,0.45), rgba(2,20,40,0.78) 70%)",
            }}
          />
          <div
            style={{
              position: "fixed",
              left: box.left, top: box.top, width: box.width,
              transformOrigin: "center center",
              transform: big
                ? `translate(${box.dx}px, ${box.dy}px) scale(${box.scale})`
                : "translate(0px, 0px) scale(1)",
              transition: `transform ${ZOOM_MS}ms cubic-bezier(0.22, 1, 0.36, 1), filter ${ZOOM_MS}ms ease`,
              filter: big
                ? "drop-shadow(0 30px 80px rgba(0,114,177,0.55)) saturate(1.15)"
                : "drop-shadow(0 0 0 rgba(0,114,177,0))",
              willChange: "transform",
              pointerEvents: "none",
            }}
          >
            {children}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

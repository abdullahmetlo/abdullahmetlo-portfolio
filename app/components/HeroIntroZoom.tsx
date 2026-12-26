"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Phase = "idle" | "black" | "reveal" | "hold" | "return" | "done";
type Box = { left: number; top: number; width: number; dx: number; dy: number; scale: number };

const KEY = "hero-card-intro-v8";
const BLACK_MS = 300;
const REVEAL_MS = 1100;
const HOLD_MS = 2000;
const RETURN_MS = 1400;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const RETURN_EASE = "cubic-bezier(0.22, 0.61, 0.21, 1)";

export default function HeroIntroZoom({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const started = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [box, setBox] = useState<Box | null>(null);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const finish = useCallback((instant = false) => {
    clear();
    document.documentElement.classList.add("intro-returning");
    try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    if (instant) { window.dispatchEvent(new Event("hero-intro-returning")); document.documentElement.classList.remove("intro-active","intro-returning"); window.dispatchEvent(new Event("hero-intro-done")); setPhase("done"); setBox(null); return; }
    window.dispatchEvent(new Event("hero-intro-returning")); setPhase("return");
    timers.current.push(window.setTimeout(() => { document.documentElement.classList.remove("intro-active","intro-returning"); window.dispatchEvent(new Event("hero-intro-done")); setPhase("done"); setBox(null); }, RETURN_MS));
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
      const scale = Math.min((vw * 0.76) / rect.width, (vh * 0.69) / rect.height, 1.04);
      setBox({
        left: rect.left, top: rect.top, width: rect.width,
        dx: vw / 2 - (rect.left + rect.width / 2),
        dy: vh / 2 - (rect.top + rect.height / 2),
        scale,
      });
      document.documentElement.classList.add("intro-active"); setPhase("black");
      timers.current.push(window.setTimeout(() => setPhase("reveal"), BLACK_MS));
      timers.current.push(window.setTimeout(() => setPhase("hold"), BLACK_MS + REVEAL_MS));
      timers.current.push(window.setTimeout(() => finish(), BLACK_MS + REVEAL_MS + HOLD_MS));
    };
    timers.current.push(window.setTimeout(attempt, 120));
    return clear;
  }, [finish]);

  const active = phase !== "idle" && phase !== "done";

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

  const centred = phase === "black" || phase === "reveal" || phase === "hold";
  const revealed = phase === "reveal" || phase === "hold";
  const cardScale = !box ? 1 : phase === "black" ? box.scale * 0.82 : revealed ? box.scale : 1;
  const duration = phase === "return" ? RETURN_MS : REVEAL_MS;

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
              opacity: phase === "return" ? 0 : 1,
              transition: `opacity ${duration}ms ease`, willChange: "opacity",
              backdropFilter: revealed ? "blur(10px) saturate(1.25)" : "blur(0px)",
              WebkitBackdropFilter: revealed ? "blur(10px) saturate(1.25)" : "blur(0px)",
              background: "radial-gradient(110% 110% at 50% 42%, rgba(0,114,177,0.22), rgba(0,0,0,0.96) 72%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black"
            style={{
              opacity: phase === "return" ? 0 : 0.97,
              transition: `opacity ${phase === "return" ? RETURN_MS : 200}ms ease`,
              pointerEvents: "none",
            }}
          />
          <p
            aria-hidden="true"
            className="absolute left-0 right-0 text-center text-white font-light tracking-[0.14em] uppercase text-[clamp(1.65rem,6vw,3.5rem)] leading-tight px-6"
            style={{
              top: "max(3.5vh, 24px)",
              opacity: revealed ? 1 : 0,
              transform: revealed ? "translateY(0)" : "translateY(10px)",
              transition: `opacity ${duration}ms ease, transform ${duration}ms ${EASE}`,
              textShadow: "0 2px 24px rgba(0,114,177,0.55)",
              pointerEvents: "none",
              willChange: "opacity, transform",
            }}
          >
            Welcome to Abdullah&rsquo;s Portfolio
          </p>
          <div
            aria-hidden="true"
            style={{
              position: "fixed",
              left: box.left, top: box.top, width: box.width,
              transformOrigin: "center center",
              transform: centred
                ? `translate(${box.dx}px, ${box.dy}px) scale(${cardScale})`
                : "translate(0px, 0px) scale(1)",
              opacity: phase === "black" ? 0 : 1,
              transition: `transform ${duration}ms ${phase === "return" ? RETURN_EASE : EASE}, opacity ${duration}ms ease`,
              filter: revealed
                ? "drop-shadow(0 24px 60px rgba(0,114,177,0.45)) saturate(1.08)"
                : "drop-shadow(0 0 0 rgba(0,114,177,0))",
              willChange: "transform, opacity",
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

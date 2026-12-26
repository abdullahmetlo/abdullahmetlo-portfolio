"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Phase = "idle" | "zoom" | "hold" | "return" | "done";

export default function HeroIntroZoom({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [transform, setTransform] = useState<string>("none");

  const finish = useCallback((instant = false) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (instant) {
      setTransform("none");
      setPhase("done");
      return;
    }
    setPhase("return");
    setTransform("none");
    timers.current.push(window.setTimeout(() => setPhase("done"), 560));
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("hero-card-intro")) return;
      sessionStorage.setItem("hero-card-intro", "1");
    } catch { /* private mode: still run once this mount */ }

    const start = window.setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const phone = vw < 640;
      const scale = Math.min(
        (vw * (phone ? 1.02 : 0.82)) / rect.width,
        (vh * 0.88) / rect.height,
        phone ? 1.18 : 1.65,
      );
      if (scale <= 1.03) return;
      const dx = vw / 2 - (rect.left + rect.width / 2);
      const dy = vh / 2 - (rect.top + rect.height / 2);
      setPhase("zoom");
      requestAnimationFrame(() => {
        setTransform(`translate(${dx}px, ${dy}px) scale(${scale})`);
      });
      timers.current.push(window.setTimeout(() => setPhase("hold"), 580));
      timers.current.push(window.setTimeout(() => finish(), 580 + 1100));
    }, 180);
    timers.current.push(start);
    return () => { timers.current.forEach(clearTimeout); };
  }, [finish]);

  useEffect(() => {
    if (phase !== "zoom" && phase !== "hold") return;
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
  }, [phase, finish]);

  const active = phase === "zoom" || phase === "hold" || phase === "return";

  useEffect(() => {
    if (!active) return;
    const main = document.querySelector<HTMLElement>("main");
    if (!main) return;
    const prev = main.style.zIndex;
    main.style.zIndex = "45";
    return () => { main.style.zIndex = prev; };
  }, [active]);

  return (
    <>
      {active && createPortal(
        <button
          type="button"
          aria-label="Skip intro"
          onClick={() => finish(true)}
          className="fixed inset-0 z-40 cursor-pointer bg-slate-950/45 backdrop-blur-[6px] transition-opacity duration-500"
          style={{ opacity: phase === "return" ? 0 : 1 }}
        />, document.body)}
      <div
        ref={ref}
        className="relative w-full"
        style={{
          transform,
          zIndex: active ? 50 : undefined,
          transition: phase === "idle" || phase === "done" ? undefined : "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: active ? "transform" : undefined,
        }}
        onClick={active ? () => finish(true) : undefined}
      >
        {children}
      </div>
    </>
  );
}

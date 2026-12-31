"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

/**
 * Pull-cord theme switch.
 *
 * A beaded cord dangles from the top of the nav (where the old
 * light/dark button sat). Dragging the handle swings it like a
 * pendulum and stretches the cord; pulling past the threshold
 * toggles the theme and the cord snaps back with spring overshoot.
 * A plain tap/click also toggles, and the handle is a real button
 * so keyboard users get the same switch. Theme persistence is
 * unchanged (ThemeContext + localStorage).
 */

// Geometry, in px relative to the 36x36 slot in the nav bar.
// The anchor sits above the slot so the cord appears to hang from
// the very top edge of the website; the handle rests just below
// the header.
const ANCHOR_Y = -22;
const REST_LENGTH = 106;
const MIN_LENGTH = 55;
const MAX_STRETCH = 64;
const PULL_THRESHOLD = 38;
const MAX_ANGLE = 1.1; // radians either side of vertical
const BEADS = 9;

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [grabbing, setGrabbing] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const beadRefs = useRef<(SVGCircleElement | null)[]>([]);
  const handleRef = useRef<HTMLButtonElement>(null);

  // Physics state lives in refs; rendering writes straight to the
  // DOM so the swing never re-renders React.
  const phys = useRef({
    theta: 0, // pendulum angle from vertical
    omega: 0, // angular velocity
    stretch: 0, // extra cord length beyond rest
    stretchVel: 0,
    dragging: false,
    toggledThisDrag: false,
    moved: 0,
    grabOffsetX: 0,
    grabOffsetY: 0,
    targetTheta: 0,
    targetStretch: 0,
    raf: 0,
    lastTime: 0,
    reducedMotion: false,
  });

  const isDark = theme === "dark";

  const render = () => {
    const p = phys.current;
    const length = REST_LENGTH + p.stretch;
    const hx = Math.sin(p.theta) * length;
    const hy = ANCHOR_Y + Math.cos(p.theta) * length;
    // Control point lags behind the swing so the cord bends.
    const cx = hx * 0.35 - clamp(p.omega * 16, -22, 22);
    const cy = (ANCHOR_Y + hy) / 2;
    const topY = hy - 15; // cord meets the top of the handle

    pathRef.current?.setAttribute(
      "d",
      `M 0 ${ANCHOR_Y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${hx.toFixed(1)} ${topY.toFixed(1)}`
    );
    for (let i = 0; i < BEADS; i++) {
      const bead = beadRefs.current[i];
      if (!bead) continue;
      const t = (i + 1) / (BEADS + 1);
      const mt = 1 - t;
      const bx = mt * mt * 0 + 2 * mt * t * cx + t * t * hx;
      const by = mt * mt * ANCHOR_Y + 2 * mt * t * cy + t * t * topY;
      bead.setAttribute("cx", bx.toFixed(1));
      bead.setAttribute("cy", by.toFixed(1));
    }
    if (handleRef.current) {
      const deg = (p.theta * 180) / Math.PI;
      handleRef.current.style.transform =
        `translate(calc(-50% + ${hx.toFixed(1)}px), calc(-50% + ${hy.toFixed(1)}px)) ` +
        `rotate(${deg.toFixed(2)}deg)`;
    }
  };

  const stopLoop = () => {
    if (phys.current.raf) cancelAnimationFrame(phys.current.raf);
    phys.current.raf = 0;
    phys.current.lastTime = 0;
  };

  const step = (time: number) => {
    const p = phys.current;
    const dt = p.lastTime
      ? clamp((time - p.lastTime) / 1000, 0.001, 0.05)
      : 0.016;
    p.lastTime = time;

    if (p.dragging) {
      // Follow the pointer with a little lag so it feels elastic,
      // and track velocity for the release fling.
      const prevTheta = p.theta;
      const prevStretch = p.stretch;
      const k = 1 - Math.exp(-dt * 22);
      p.theta += (p.targetTheta - p.theta) * k;
      p.stretch += (p.targetStretch - p.stretch) * k;
      p.omega = (p.theta - prevTheta) / dt;
      p.stretchVel = (p.stretch - prevStretch) / dt;
    } else {
      // Pendulum + stretch spring with overshoot on snap-back.
      const alpha = -30 * Math.sin(p.theta) - 1.7 * p.omega;
      p.omega += alpha * dt;
      p.theta += p.omega * dt;
      const stretchAcc = -190 * p.stretch - 13 * p.stretchVel;
      p.stretchVel += stretchAcc * dt;
      p.stretch += p.stretchVel * dt;

      const settled =
        Math.abs(p.theta) < 0.0015 &&
        Math.abs(p.omega) < 0.02 &&
        Math.abs(p.stretch) < 0.15 &&
        Math.abs(p.stretchVel) < 2;
      if (settled) {
        p.theta = 0;
        p.omega = 0;
        p.stretch = 0;
        p.stretchVel = 0;
        render();
        stopLoop();
        return;
      }
    }
    render();
    p.raf = requestAnimationFrame(step);
  };

  const startLoop = () => {
    if (!phys.current.raf) {
      phys.current.lastTime = 0;
      phys.current.raf = requestAnimationFrame(step);
    }
  };

  useEffect(() => {
    setMounted(true);
    const p = phys.current;
    p.reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    render();
    if (!p.reducedMotion) {
      // A gentle introductory sway so it reads as a hanging cord.
      p.omega = 0.55;
      startLoop();
    }
    return stopLoop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fireToggle = () => {
    toggleTheme();
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate?.(10);
    }
  };

  const pointerToCord = (clientX: number, clientY: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return null;
    // Pointer position relative to the anchor point.
    return {
      x: clientX - (rect.left + rect.width / 2),
      y: clientY - (rect.top + ANCHOR_Y),
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const p = phys.current;
    const pos = pointerToCord(e.clientX, e.clientY);
    if (!pos) return;
    const length = REST_LENGTH + p.stretch;
    p.grabOffsetX = pos.x - Math.sin(p.theta) * length;
    p.grabOffsetY = pos.y - Math.cos(p.theta) * length;
    p.dragging = true;
    p.toggledThisDrag = false;
    p.moved = 0;
    p.targetTheta = p.theta;
    p.targetStretch = p.stretch;
    setGrabbing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    startLoop();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const p = phys.current;
    if (!p.dragging) {
      // Brushing past the handle nudges the cord.
      if (!p.reducedMotion && e.pointerType === "mouse") {
        p.omega += clamp(e.movementX, -24, 24) * 0.0016;
        if (Math.abs(p.omega) > 0.02) startLoop();
      }
      return;
    }
    const pos = pointerToCord(e.clientX, e.clientY);
    if (!pos) return;
    const hx = pos.x - p.grabOffsetX;
    const hy = pos.y - p.grabOffsetY;
    const length = clamp(Math.hypot(hx, hy), MIN_LENGTH, REST_LENGTH + MAX_STRETCH);
    p.targetTheta = clamp(Math.atan2(hx, hy), -MAX_ANGLE, MAX_ANGLE);
    p.targetStretch = length - REST_LENGTH;
    p.moved = Math.max(p.moved, Math.abs(p.targetStretch), Math.abs(hx));

    if (!p.toggledThisDrag && p.targetStretch > PULL_THRESHOLD) {
      p.toggledThisDrag = true;
      fireToggle();
    }
  };

  const endDrag = () => {
    const p = phys.current;
    if (!p.dragging) return;
    p.dragging = false;
    setGrabbing(false);

    if (!p.toggledThisDrag && p.moved < 6) {
      // A plain tap/click counts as a pull.
      fireToggle();
      if (!p.reducedMotion) p.stretchVel += 240;
    }
    if (p.reducedMotion) {
      p.theta = 0;
      p.omega = 0;
      p.stretch = 0;
      p.stretchVel = 0;
      render();
      stopLoop();
      return;
    }
    // Release velocity carries into the swing/snap-back, capped so
    // a hard fling cannot spin the handle around the anchor.
    p.omega = clamp(p.omega, -6, 6);
    p.stretchVel = clamp(p.stretchVel, -520, 520);
    startLoop();
  };

  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Pointer clicks are handled by the drag logic; keyboard
    // activation (detail 0) toggles here.
    if (e.detail !== 0) return;
    fireToggle();
    const p = phys.current;
    if (!p.reducedMotion) {
      p.stretchVel += 240;
      p.omega += 0.35;
      startLoop();
    }
  };

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div ref={wrapRef} className="relative h-9 w-9 shrink-0">
      {/* Cord */}
      <svg
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[190px] w-[160px] -translate-x-1/2 overflow-visible"
        viewBox="-80 -30 160 190"
        fill="none"
      >
        <path
          ref={pathRef}
          d={`M 0 ${ANCHOR_Y} Q 0 24 0 ${ANCHOR_Y + REST_LENGTH - 15}`}
          className="stroke-slate-400 dark:stroke-zinc-500"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {Array.from({ length: BEADS }).map((_, i) => (
          <circle
            key={i}
            ref={(el) => {
              beadRefs.current[i] = el;
            }}
            r="2.1"
            className="fill-slate-400 dark:fill-zinc-500"
          />
        ))}
        {/* Ceiling mount */}
        <circle cx="0" cy={ANCHOR_Y} r="3" className="fill-[#0072b1] dark:fill-sky-400" />
      </svg>

      {/* Handle */}
      <button
        ref={handleRef}
        type="button"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={onClick}
        aria-label={label}
        aria-pressed={isDark}
        title={`Pull to ${label.toLowerCase()}`}
        data-pull-switch
        className={`absolute left-1/2 top-0 flex h-11 w-11 touch-none select-none items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1]/70 ${
          grabbing ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          transform: `translate(-50%, calc(-50% + ${ANCHOR_Y + REST_LENGTH}px))`,
          willChange: "transform",
        }}
      >
        <span
          className={`flex h-10 w-7 flex-col items-center justify-center gap-0.5 rounded-full border shadow-md backdrop-blur-xl transition-colors duration-200 ${
            isDark
              ? "border-sky-400/40 bg-zinc-900/90 shadow-sky-400/20"
              : "border-[#0072b1]/35 bg-white/90 shadow-slate-900/10"
          }`}
        >
          <span className="h-1 w-1 rounded-full bg-slate-400 dark:bg-zinc-500" />
          {mounted ? (
            <span key={theme} className="theme-pop flex items-center justify-center">
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#0072b1]" />
              )}
            </span>
          ) : (
            <span className="h-4 w-4" />
          )}
        </span>
      </button>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Creepy-button style adapted for the nav "Get in Touch" action:
 * a pair of eyes peeks out from behind the button on hover/focus and
 * the pupils track the pointer. Links to LinkedIn compose.
 */
export default function CreepyGetInTouchButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let frame = 0;
    const onPointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = buttonRef.current?.getBoundingClientRect();
        if (!rect) return;
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(distance / 120, 1);
        setPupil({
          x: (dx / distance) * 2.6 * reach,
          y: (dy / distance) * 2 * reach,
        });
      });
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <a
      ref={buttonRef}
      href="https://www.linkedin.com/messaging/compose/?recipient=abdullahmetlo"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get in touch on LinkedIn"
      className="group relative inline-flex rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
    >
      {/* Eyes hidden behind the button cover, revealed on hover/focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 flex -translate-x-1/2 translate-y-1 gap-1 opacity-0 transition-all duration-300 ease-out group-hover:-translate-y-[calc(100%-6px)] group-hover:opacity-100 group-focus-visible:-translate-y-[calc(100%-6px)] group-focus-visible:opacity-100"
      >
        {[0, 1].map((eye) => (
          <span
            key={eye}
            className="creepy-eye relative block h-4 w-4 overflow-hidden rounded-full border border-slate-300 bg-white shadow-sm dark:border-zinc-600"
          >
            <span
              className="absolute left-1/2 top-1/2 block h-1.5 w-1.5 rounded-full bg-slate-900"
              style={{
                transform: `translate(calc(-50% + ${pupil.x}px), calc(-50% + ${pupil.y}px))`,
              }}
            />
          </span>
        ))}
      </span>

      {/* Button cover tilts away to let the eyes peek over the top edge */}
      <span className="relative z-10 inline-flex origin-bottom-left items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0072b1] to-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 ease-out group-hover:-rotate-3 group-hover:translate-y-0.5 group-hover:from-[#005f94] group-hover:to-sky-500 group-hover:shadow-md group-focus-visible:-rotate-3 group-focus-visible:translate-y-0.5 dark:shadow-lg dark:shadow-[#0072b1]/25 group-active:scale-[0.98]">
        <span>Get in Touch</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </a>
  );
}

"use client";

import React from "react";

/**
 * Split-flap (flip board) display, adapted natively from
 * https://beui.dev/components/motion/split-flap — no package installed.
 * Each character sits on its own blue flap tile with a centre hinge;
 * when a character changes, its tile flips down to reveal the new one.
 */
export default function SplitFlap({
  value,
  label,
  tileClassName = "h-7 w-[1.35rem] text-sm",
}: {
  value: string;
  label: string;
  tileClassName?: string;
}) {
  return (
    <span role="img" aria-label={label} className="inline-flex items-center gap-[3px]">
      {value.split("").map((char, index) =>
        char === " " ? (
          <span key={`space-${index}`} aria-hidden="true" className="w-2" />
        ) : (
          <span
            key={`${index}-${char}`}
            aria-hidden="true"
            className={`split-flap-tile relative inline-flex items-center justify-center overflow-hidden rounded-[3px] bg-gradient-to-b from-sky-500 via-[#0072b1] to-[#005a8f] font-mono font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.25)] ${tileClassName}`}
            style={{ animationDelay: `${index * 35}ms` }}
          >
            {char}
            {/* Centre hinge line */}
            <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#003d5f]/70 shadow-[0_1px_0_rgba(255,255,255,0.25)]" />
          </span>
        ),
      )}
    </span>
  );
}

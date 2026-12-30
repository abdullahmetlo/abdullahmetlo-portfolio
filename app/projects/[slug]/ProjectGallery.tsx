"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type GalleryShot = { src: string; alt: string };

export default function ProjectGallery({ title, shots }: { title: string; shots: GalleryShot[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const count = shots.length;
  const multi = count > 1;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  );

  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [index]);

  if (count === 0) return null;

  const arrowClass =
    "absolute top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-slate-950/55 text-white shadow-lg backdrop-blur-md transition hover:bg-[#0072b1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300";

  return (
    <div>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${title} screenshots`}
        tabIndex={multi ? 0 : undefined}
        onKeyDown={(e) => {
          if (!multi) return;
          if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
          if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
          if (e.key === "Home") { e.preventDefault(); go(0); }
          if (e.key === "End") { e.preventDefault(); go(count - 1); }
        }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (!multi || touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
        }}
        className="relative aspect-video touch-pan-y overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1] dark:border-zinc-800/90 dark:shadow-black/60"
      >
        {/* Sliding track: whole image fits (object-contain, no crop,
            tall screenshots included) and slides between pictures. */}
        <div
          className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {shots.map((shot, i) => (
            <div key={shot.src} className="relative h-full w-full shrink-0" aria-hidden={i !== index}>
              <Image
                src={shot.src}
                alt={i === index ? shot.alt : ""}
                fill
                sizes="(max-width: 768px) 100vw, 1088px"
                loading={i === 0 ? "eager" : "lazy"}
                priority={i === 0}
                draggable={false}
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {multi && (
          <>
            <button type="button" aria-label="Previous screenshot" onClick={() => go(index - 1)} className={`${arrowClass} left-3`}>
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Next screenshot" onClick={() => go(index + 1)} className={`${arrowClass} right-3`}>
              <ChevronRight className="h-6 w-6" />
            </button>
            <span aria-live="polite" className="absolute bottom-3 right-3 z-20 rounded-full bg-slate-950/60 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-md">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {multi && (
        <div className="mt-3 flex items-stretch gap-2">
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => go(index - 1)}
            className="flex w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:border-[#0072b1]/60 hover:text-[#0072b1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-sky-400"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex flex-1 snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]" role="group" aria-label="Choose screenshot">
            {shots.map((shot, i) => (
              <button
                key={shot.src}
                ref={(el) => { thumbRefs.current[i] = el; }}
                type="button"
                aria-label={`Show screenshot ${i + 1} of ${count}: ${shot.alt}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className={`relative aspect-video w-28 shrink-0 snap-start overflow-hidden rounded-lg bg-slate-950 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1] sm:w-36 ${
                  i === index
                    ? "ring-2 ring-[#0072b1] ring-offset-2 ring-offset-white dark:ring-sky-400 dark:ring-offset-zinc-950"
                    : "opacity-60 ring-1 ring-slate-300/70 hover:opacity-100 dark:ring-zinc-700"
                }`}
              >
                <Image src={shot.src} alt="" fill sizes="144px" loading="lazy" draggable={false} className="object-contain" />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => go(index + 1)}
            className="flex w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:border-[#0072b1]/60 hover:text-[#0072b1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-sky-400"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}

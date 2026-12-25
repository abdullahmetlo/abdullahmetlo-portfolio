"use client";

import { useEffect, useState } from "react";

/**
 * Left section navigation rail with hover previews,
 * adapted natively from beUI preview-rail
 * (https://beui.dev/components/motion/preview-rail).
 * No package installed; site blue (#0072b1) + glass to match the nav.
 */
const ITEMS = [
  { id: "home", label: "Home", description: "Data, Operations & Systems Analyst, based in London." },
  { id: "about", label: "About", description: "Polaroids, passions, watchlist and the scrapbook." },
  { id: "experience", label: "Experience", description: "SAJAK, King Fahd Center, CleanSpotGlobal and Swansea." },
  { id: "certifications", label: "Certifications", description: "AWS, Cisco, Power BI and Generative AI credentials." },
  { id: "skills", label: "Skills", description: "SQL, Power BI, Excel and the full tech stack." },
  { id: "projects", label: "Projects", description: "Eredi Academy, ELARA, Tutor AI and more." },
  { id: "faq", label: "FAQ", description: "Roles, location, start date, sponsorship and strongest tools." },
  { id: "contact", label: "Contact", description: "Send a message or connect on LinkedIn." },
] as const;

type SectionId = (typeof ITEMS)[number]["id"];

export default function PreviewRail() {
  const [activeId, setActiveId] = useState<SectionId>("home");
  const [hoveredId, setHoveredId] = useState<SectionId | null>(null);

  useEffect(() => {
    const sections = ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id as SectionId);
          }
        }
      },
      // Active = section crossing the upper-middle band of the viewport.
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 min-[1360px]:block"
    >
      {/* No pill/box background: lines + text only, per Abdullah */}
      <ul className="flex flex-col gap-1">
        {ITEMS.map((item) => {
          const isActive = activeId === item.id;
          const isHovered = hoveredId === item.id;
          const expanded = isActive || isHovered;
          return (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                aria-label={item.label}
                aria-current={isActive ? "true" : undefined}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                className="group flex h-9 items-center gap-2 rounded-xl px-2 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0072b1]"
              >
                {/* Rail tick: grows + turns site blue when active/hovered */}
                <span
                  aria-hidden="true"
                  className={`h-[3px] rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    expanded
                      ? "w-7 bg-[#0072b1]"
                      : "w-3.5 bg-slate-400/70 group-hover:bg-sky-500 dark:bg-zinc-500/70"
                  }`}
                />
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 motion-reduce:transition-none ${
                    expanded
                      ? "max-w-24 text-[#0072b1] opacity-100 dark:text-sky-300"
                      : "max-w-0 overflow-hidden text-slate-500 opacity-0 dark:text-zinc-400"
                  }`}
                >
                  {item.label}
                </span>
              </a>

              {/* Hover / focus preview card */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-full top-1/2 ml-3 w-56 -translate-y-1/2 rounded-2xl border border-white/60 bg-white/80 p-4 shadow-xl shadow-sky-900/15 backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none dark:border-white/10 dark:bg-[#0a101d]/85 dark:shadow-black/40 ${
                  isHovered
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-1 opacity-0"
                }`}
              >
                <span className="mb-2 block h-1 w-8 rounded-full bg-gradient-to-r from-[#0072b1] to-sky-400" />
                <p className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

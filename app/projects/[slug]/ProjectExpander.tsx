"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ProjectExpander({
  header,
  actions,
  children,
}: {
  header: React.ReactNode;
  actions: React.ReactNode;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const regionId = useId();

  return (
    <>
      <header className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xl dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-black/70 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-1 bg-[#0072b1]" />
        {header}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-zinc-900">
          {actions}
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={regionId}
            onClick={() => setExpanded((value) => !value)}
            className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#0072b1]/40 bg-[#0072b1]/10 px-4 py-2 text-sm font-bold text-[#0072b1] transition hover:bg-[#0072b1]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072b1] focus-visible:ring-offset-2 dark:border-sky-400/40 dark:bg-sky-400/10 dark:text-sky-400 dark:hover:bg-sky-400/20 dark:focus-visible:ring-sky-400"
          >
            {expanded ? "Show less" : "Read more"}
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </header>

      <div
        id={regionId}
        aria-hidden={!expanded}
        inert={!expanded}
        className="grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 motion-safe:ease-in-out"
        style={{
          gridTemplateRows: expanded ? "1fr" : "0fr",
          opacity: expanded ? 1 : 0,
        }}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </>
  );
}

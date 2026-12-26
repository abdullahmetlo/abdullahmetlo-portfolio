"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
const faqs = [
  { q: "What roles are you looking for?", a: "Roles across data and business analysis, operations and systems, and technical and product support." },
  { q: "Where are you based?", a: "London, UK. I can work hybrid or on-site in Greater London, or remote in the UK." },
  { q: "When can you start?", a: "Immediately." },
  { q: "Do you need sponsorship?", a: "No. I hold a British passport and have full right to work in the UK." },
  { q: "What are your strongest tools?", a: "SQL, Python, Excel and Git/GitHub, with strong Power BI and HubSpot." },
  {
    q: "How can I contact you?",
    a: (
      <>
        Use the contact form below, email{" "}
        <a
          href="mailto:abdullahmetlo@gmail.com"
          className="font-semibold text-[#0072b1] underline decoration-[#0072b1]/40 underline-offset-2 transition hover:decoration-[#0072b1] dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:decoration-sky-400"
        >
          abdullahmetlo@gmail.com
        </a>
        , or message me on LinkedIn.
      </>
    ),
  },
];
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
                  isOpen
                    ? "border-[#0072b1]/50 bg-gradient-to-br from-[#0072b1]/15 via-white/60 to-white/30 shadow-[0_18px_45px_-18px_rgba(0,114,177,0.55)] dark:from-[#0072b1]/25 dark:via-white/10 dark:to-white/[0.03]"
                    : "border-slate-200/80 bg-white/55 hover:border-[#0072b1]/35 hover:bg-white/75 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]"
                }`}
              >
                <span aria-hidden className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#00a6e6] to-[#0072b1] transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`} />
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 pl-6 text-left font-semibold text-slate-900 dark:text-white"
                >
                  {f.q}
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isOpen ? "rotate-180 border-[#0072b1]/40 bg-[#0072b1] text-white shadow-[0_8px_20px_-8px_rgba(0,114,177,0.9)]" : "border-slate-300/70 bg-white/50 text-[#0072b1] dark:border-white/15 dark:bg-white/5"}`}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <div className="mx-3 mb-3 ml-4 rounded-xl border border-white/60 bg-white/55 px-4 py-3.5 shadow-inner backdrop-blur-md dark:border-white/10 dark:bg-black/25">
                      <p className="leading-relaxed text-slate-700 dark:text-zinc-200">{f.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

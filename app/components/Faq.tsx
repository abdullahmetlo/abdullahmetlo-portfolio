"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
const faqs = [
  { q: "What roles are you looking for?", a: "Data Analyst, Operations Analyst, Systems Analyst and Technical & Systems Analyst roles." },
  { q: "Where are you based?", a: "London, UK. I can work hybrid or on-site in Greater London, or remote in the UK." },
  { q: "When can you start?", a: "Immediately." },
  { q: "Do you need sponsorship?", a: "No. I hold a British passport and have full right to work in the UK." },
  { q: "What are your strongest tools?", a: "SQL, Python, Excel and Git/GitHub, with strong Power BI and HubSpot." },
  { q: "How can I contact you?", a: "Use the contact form below, email abdullahmetlo@gmail.com, or message me on LinkedIn." },
];
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/70 dark:bg-white/5 backdrop-blur">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900 dark:text-white">
                {f.q}
                <ChevronDown className={`w-5 h-5 shrink-0 text-[#0072b1] transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <p className="px-5 pb-5 text-slate-600 dark:text-zinc-400">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

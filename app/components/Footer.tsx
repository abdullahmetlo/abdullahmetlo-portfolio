import React from "react";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import ViewCvButton from "./ViewCvButton";

export default function Footer() {

  return (
    <footer className="border-t border-slate-200 dark:border-zinc-900 bg-slate-100/90 dark:bg-black/90 py-12 text-slate-600 dark:text-zinc-400 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-x-6 gap-y-5 text-center md:text-left">
          {/* Brand & Location */}
          <div className="flex min-w-0 items-center justify-center gap-3 md:justify-start">
            <div className="w-8 h-8 rounded-lg bg-[#0072b1]/10 border border-[#0072b1]/30 flex items-center justify-center font-mono font-bold text-xs text-[#0072b1] dark:text-sky-400">
              AM
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {portfolioData.profile.name}
              </div>
              <div className="break-words text-xs leading-relaxed text-slate-500 dark:text-zinc-500 font-mono">
                {`BSc Computer Science • ${portfolioData.profile.location}`}
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-xs text-slate-600 dark:text-zinc-400">
            <a
              href={portfolioData.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span className="text-slate-300 dark:text-zinc-700">•</span>
            <a
              href={portfolioData.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0072b1] dark:hover:text-sky-400 transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-slate-300 dark:text-zinc-700">•</span>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="hover:text-slate-900 dark:hover:text-zinc-200 transition-colors"
            >
              Email
            </a>
            <span className="text-slate-300 dark:text-zinc-700">•</span>
            <ViewCvButton className="inline-flex items-center gap-1.5 rounded-full border border-[#0072b1]/35 bg-white/70 px-3 py-1.5 font-semibold text-[#0072b1] shadow-sm transition-all hover:border-[#0072b1] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072b1] dark:border-sky-400/30 dark:bg-white/5 dark:text-sky-300 dark:hover:bg-white/10" />
          </div>

          {/* Copyright & Back to Top */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-xs leading-relaxed text-slate-500 dark:text-zinc-500 md:justify-end">
            <span>
              {`© ${new Date().getFullYear()} ${portfolioData.profile.name}.`}
            </span>
            <a
              href="#home"
              className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors shadow-sm dark:shadow-none"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

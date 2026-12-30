"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioData, Project } from "../data/portfolioData";
import GitHubCalendar from "./GitHubCalendar";
import { useSlidingIndicator } from "./useSlidingIndicator";

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const indicator = useSlidingIndicator<HTMLDivElement>(hoveredCategory ?? selectedCategory);

  const categories = ["All", "Full-Stack", "Machine Learning"];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-12 sm:py-24 relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#0072b1]/15 blur-[140px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Systems & Applications
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            ref={indicator.containerRef}
            onMouseLeave={() => setHoveredCategory(null)}
            className="relative flex flex-wrap items-center gap-2 bg-white dark:bg-zinc-950/90 border border-slate-200 dark:border-zinc-800 p-1.5 rounded-xl self-start md:self-auto shadow-sm dark:shadow-none"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-lg bg-[#0072b1] shadow-md shadow-[#0072b1]/30 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={indicator.style}
            />
            {categories.map((cat) => (
              <button
                key={cat}
                data-indicator-key={cat}
                onClick={() => setSelectedCategory(cat)}
                onMouseEnter={() => setHoveredCategory(cat)}
                onFocus={() => setHoveredCategory(cat)}
                onBlur={() => setHoveredCategory(null)}
                aria-pressed={selectedCategory === cat}
                className={`relative z-10 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-200 cursor-pointer ${
                  (hoveredCategory ?? selectedCategory) === cat
                    ? "text-white"
                    : "text-slate-600 dark:text-zinc-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {/* md+: each card spans 5 subgrid rows (header, image, description,
            badge, tags) so rows align across a pair and the badge-to-tags
            gap is identical on every card. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-y-6 lg:gap-x-8">
          {filteredProjects.map((project: Project) => (
            <article
              key={project.id}
              className="group relative flex cursor-pointer flex-col justify-between md:grid md:row-span-5 md:grid-rows-subgrid overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0072b1]/50 hover:shadow-xl focus-within:border-[#0072b1]/70 dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-xl dark:shadow-black/80 dark:hover:border-[#0072b1]/50 sm:p-7"
            >
              {/* Stretched link: the whole card opens the project page.
                  It is the card's only interactive element, so there are
                  no nested links or buttons to compete with it. */}
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.title} project`}
                className="-inset-px absolute z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0072b1] dark:focus-visible:ring-sky-400"
              />

              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#0072b1] opacity-85 group-hover:h-1.5 transition-all duration-300" />

              <div className="mb-4 md:mb-0">
                <span className="inline-block text-[11px] font-mono font-semibold text-[#0072b1] dark:text-sky-400 mb-1.5">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#0072b1] dark:group-hover:text-sky-400 transition-colors">
                  {project.title}
                </h3>
              </div>

              {/* Project Screenshot / Image */}
              <div className="mb-4 md:mb-0">
                {project.image && (
                  <div className="relative block aspect-video w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900">
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>

              <p className="text-slate-700 dark:text-zinc-300 text-sm leading-relaxed mb-5 md:mb-0">
                {project.description}
              </p>

              {/* Metrics badge row: always rendered so cards without
                  metrics keep the same rhythm and gap to the tags. */}
              <div className="mb-6 md:mb-0">
                {project.metrics ? (
                  <div className="bg-slate-50 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 rounded-xl px-3.5 py-2 flex h-full items-center gap-2 text-xs text-slate-700 dark:text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0072b1] dark:bg-sky-400 shrink-0" />
                    <span className="font-mono text-[#0072b1] dark:text-sky-400 font-semibold">
                      {project.metrics}
                    </span>
                  </div>
                ) : (
                  <div aria-hidden="true" className="h-full min-h-[2.125rem]" />
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap content-start gap-1.5 pt-4 border-t border-slate-200 dark:border-zinc-900">
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-zinc-900/90 text-slate-700 dark:text-zinc-300 text-xs font-mono border border-slate-200 dark:border-zinc-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* GitHub contribution calendar, self-updating */}
        <GitHubCalendar />
      </div>
    </section>
  );
}

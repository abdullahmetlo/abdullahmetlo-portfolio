"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, ArrowUpRight, Maximize2, X } from "lucide-react";
import { portfolioData, Project } from "../data/portfolioData";
import GitHubCalendar from "./GitHubCalendar";

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedModalImage, setSelectedModalImage] = useState<{ src: string; title: string } | null>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const closeModal = useCallback(() => {
    setSelectedModalImage(null);
    requestAnimationFrame(() => {
      modalTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  // Screenshot lightbox: Escape closes, body scroll locks and is
  // restored to its previous value (not forced to "auto", which
  // would clobber another modal's lock), focus moves to Close.
  useEffect(() => {
    if (!selectedModalImage) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalCloseRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeModal, selectedModalImage]);

  const categories = ["All", "Full-Stack", "Machine Learning"];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-24 relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#0072b1]/15 blur-[140px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Systems & Applications
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-zinc-950/90 border border-slate-200 dark:border-zinc-800 p-1.5 rounded-xl self-start md:self-auto shadow-sm dark:shadow-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  selectedCategory === cat
                    ? "bg-[#0072b1] text-white font-bold shadow-md shadow-[#0072b1]/30"
                    : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project: Project) => (
            <div
              key={project.id}
              className="bg-white/85 dark:bg-zinc-950/85 border border-slate-200/90 dark:border-zinc-800/90 hover:border-[#0072b1]/50 dark:hover:border-[#0072b1]/50 rounded-2xl p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden shadow-lg dark:shadow-xl dark:shadow-black/80"
            >
              {/* Top Accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-1 bg-[#0072b1] opacity-85 group-hover:h-1.5 transition-all duration-300"
              />

              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="inline-block text-[11px] font-mono font-semibold text-[#0072b1] dark:text-sky-400 mb-1.5">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#0072b1] dark:group-hover:text-sky-400 transition-colors">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 break-all font-mono text-xs font-semibold text-[#0072b1] underline decoration-[#0072b1]/40 underline-offset-4 transition-colors hover:text-sky-600 hover:decoration-sky-600 dark:text-sky-400 dark:decoration-sky-400/40 dark:hover:text-sky-300 dark:hover:decoration-sky-300"
                        aria-label={`Visit ${project.title} at ${project.liveUrl}`}
                      >
                        <span>{project.liveUrl}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-2 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 text-slate-700 hover:text-[#0072b1] bg-slate-100/90 hover:bg-slate-200/90 dark:text-zinc-300 dark:hover:text-sky-400 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg transition-all flex items-center gap-1.5 text-xs font-semibold shadow-xs"
                        aria-label={`View ${project.title} source code on GitHub`}
                        title="View Source Code on GitHub"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 text-slate-700 hover:text-[#0072b1] bg-slate-100/90 hover:bg-slate-200/90 dark:text-zinc-300 dark:hover:text-sky-400 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg transition-all flex items-center gap-1.5 text-xs font-semibold shadow-xs"
                        aria-label="Live Demo"
                        title="Live Demo"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Optional Project Screenshot / Image */}
                {project.image && (
                  <button
                    type="button"
                    onClick={(e) => {
                      modalTriggerRef.current = e.currentTarget;
                      // Modal title is this project's exact title.
                      setSelectedModalImage({
                        src: project.image!,
                        title: project.title,
                      });
                    }}
                    aria-haspopup="dialog"
                    aria-label={`View ${project.title} screenshot`}
                    className="relative block aspect-video w-full rounded-xl overflow-hidden mb-4 border border-slate-200/80 dark:border-zinc-800/80 bg-slate-100 dark:bg-zinc-900 group/img cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0072b1]"
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                      className="object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                      loading="lazy"
                      />
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white text-xs font-semibold backdrop-blur-xs">
                      <Maximize2 className="w-4 h-4" />
                      <span>View Screenshot</span>
                    </div>
                  </button>
                )}

                <p className="text-slate-700 dark:text-zinc-300 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {project.metrics && (
                  <div className="bg-slate-50 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 rounded-xl px-3.5 py-2 mb-6 flex items-center gap-2 text-xs text-slate-700 dark:text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0072b1] dark:bg-sky-400 shrink-0" />
                    <span className="font-mono text-[#0072b1] dark:text-sky-400 font-semibold">
                      {project.metrics}
                    </span>
                  </div>
                )}
              </div>

              <Link
                href={`/projects/${project.slug}`}
                className="mb-5 inline-flex min-h-11 items-center gap-2 self-start rounded-lg bg-[#0072b1] px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-[#0072b1]/30 transition hover:bg-sky-700"
                aria-label={`Read the ${project.title} case study`}
              >
                Case study <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              {/* Tags */}
              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-zinc-900">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-zinc-900/90 text-slate-700 dark:text-zinc-300 text-xs font-mono border border-slate-200 dark:border-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub contribution calendar, self-updating */}
        <GitHubCalendar />
      </div>

      {/* Fullscreen Image Lightbox Modal */}
      {selectedModalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-screenshot-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800 bg-zinc-900/90">
              <h4
                id="project-screenshot-title"
                className="min-w-0 break-words pr-3 text-sm font-semibold leading-snug text-white font-mono"
              >
                {selectedModalImage.title}
              </h4>
              <button
                ref={modalCloseRef}
                type="button"
                onClick={closeModal}
                className="shrink-0 p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0072b1]"
                aria-label={`Close ${selectedModalImage.title} screenshot`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image Display */}
            <div className="p-3 sm:p-5 flex items-center justify-center bg-zinc-950 max-h-[80vh] overflow-auto">
              <img
                src={selectedModalImage.src}
                alt={`${selectedModalImage.title} screenshot`}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg border border-zinc-800/80 shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

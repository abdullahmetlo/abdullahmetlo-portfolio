"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Cpu } from "lucide-react";
import { useSlidingIndicator } from "./useSlidingIndicator";

interface TechItem {
  name: string;
  category: "Frontend" | "Backend" | "Data & ML" | "DevOps & Tools";
  iconSrc: string;
  isMonochrome?: boolean;
  // Dark brand artwork that disappears on dark tiles; shown on a
  // light chip in dark mode instead of distorting it with filters.
  lightBackdrop?: boolean;
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const indicator = useSlidingIndicator<HTMLDivElement>(hoveredCategory ?? activeCategory);
  const [gridInView, setGridInView] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // Staggered-grid entrance (adapted from Vengeance UI): tiles rise in
  // centre-out column waves the first time the grid scrolls into view.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setGridInView(true);
      observer.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
    // Fallback in case IntersectionObserver misses (tiles start at
    // opacity 0, so a missed trigger would hide the whole grid).
    const check = () => {
      const rect = grid.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) reveal();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      // Fire when the grid is properly into view, not at first pixel,
      // so the stagger is actually seen.
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(grid);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const categories = ["All", "Frontend", "Backend", "Data & ML", "DevOps & Tools"];

  // Ordered by importance (tool grades), least important at the bottom; all icons kept
  const techStack: TechItem[] = [
    { name: "SQL", category: "Data & ML", iconSrc: "/icons/tech/sql.svg" },
    {
      name: "Python",
      category: "Backend",
      iconSrc: "/icons/tech/python.svg",
    },
    { name: "Excel", category: "Data & ML", iconSrc: "/icons/tech/excel.svg" },
    {
      name: "Git",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/git.svg",
    },
    {
      name: "GitHub",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/github.svg",
      isMonochrome: true,
    },
    { name: "Power BI", category: "Data & ML", iconSrc: "/icons/tech/powerbi.svg" },
    { name: "HubSpot", category: "DevOps & Tools", iconSrc: "/icons/tech/hubspot.svg" },
    {
      name: "AWS",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/aws.svg",
      lightBackdrop: true,
    },
    { name: "MySQL", category: "Backend", iconSrc: "/icons/tech/mysql.svg", lightBackdrop: true },
    {
      name: "TypeScript",
      category: "Frontend",
      iconSrc: "/icons/tech/typescript.svg",
    },
    { name: "Notion", category: "DevOps & Tools", iconSrc: "/icons/tech/notion.svg", isMonochrome: true },
    { name: "Figma", category: "Frontend", iconSrc: "/icons/tech/figma.svg" },
    { name: "Miro", category: "DevOps & Tools", iconSrc: "/icons/tech/miro.svg" },
    { name: "Tableau", category: "Data & ML", iconSrc: "/icons/tech/tableau.svg" },
    { name: "dbt", category: "Data & ML", iconSrc: "/icons/tech/dbt.svg" },
    { name: "BigQuery", category: "Data & ML", iconSrc: "/icons/tech/googlebigquery.svg" },
    {
      name: "Docker",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/docker.svg",
    },
    {
      name: "Postman",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/postman.svg",
    },
    {
      name: "React",
      category: "Frontend",
      iconSrc: "/icons/tech/react.svg",
    },
    {
      name: "Next.js",
      category: "Frontend",
      iconSrc: "/icons/tech/nextjs.svg",
      isMonochrome: true,
    },
    {
      name: "Node.js",
      category: "Backend",
      iconSrc: "/icons/tech/nodejs.svg",
    },
    {
      name: "PostgreSQL",
      category: "Backend",
      iconSrc: "/icons/tech/postgresql.svg",
    },
    {
      name: "PyTorch",
      category: "Data & ML",
      iconSrc: "/icons/tech/pytorch.svg",
    },
    {
      name: "Scikit-Learn",
      category: "Data & ML",
      iconSrc: "/icons/tech/scikitlearn.svg",
    },
    {
      name: "Pandas",
      category: "Data & ML",
      iconSrc: "/icons/tech/pandas.svg",
      lightBackdrop: true,
    },
    {
      name: "Django",
      category: "Backend",
      iconSrc: "/icons/tech/django.svg",
      lightBackdrop: true,
    },
    {
      name: "FastAPI",
      category: "Backend",
      iconSrc: "/icons/tech/fastapi.svg",
    },
    {
      name: "JavaScript",
      category: "Frontend",
      iconSrc: "/icons/tech/javascript.svg",
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      iconSrc: "/icons/tech/tailwindcss.svg",
    },
    {
      name: "MongoDB",
      category: "Backend",
      iconSrc: "/icons/tech/mongodb.svg",
    },
    {
      name: "GCP",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/gcp.svg",
    },
    {
      name: "HTML5",
      category: "Frontend",
      iconSrc: "/icons/tech/html5.svg",
    },
    {
      name: "CSS3",
      category: "Frontend",
      iconSrc: "/icons/tech/css3.svg",
    },
    {
      name: "Firebase",
      category: "Backend",
      iconSrc: "/icons/tech/firebase.svg",
    },
    {
      name: "GraphQL",
      category: "Backend",
      iconSrc: "/icons/tech/graphql.svg",
    },
    {
      name: "Redux",
      category: "Frontend",
      iconSrc: "/icons/tech/redux.svg",
    },
    {
      name: "Linux",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/linux.png",
    },
    {
      name: "VS Code",
      category: "DevOps & Tools",
      iconSrc: "/icons/tech/vscode.svg",
    },
    { name: "Supabase", category: "Backend", iconSrc: "/icons/tech/supabase.svg" },
    { name: "Cloudflare", category: "DevOps & Tools", iconSrc: "/icons/tech/cloudflare.svg" },
    { name: "BeautifulSoup", category: "Data & ML", iconSrc: "/icons/tech/beautifulsoup.svg" },
    { name: "Laravel", category: "Backend", iconSrc: "/icons/tech/laravel.svg" },
    { name: "PHP", category: "Backend", iconSrc: "/icons/tech/php.svg", lightBackdrop: true },
    { name: "JUnit", category: "Backend", iconSrc: "/icons/tech/junit5.svg" },
    { name: "Premiere Pro", category: "DevOps & Tools", iconSrc: "/icons/tech/adobepremierepro.svg" },
  ];

  const filteredTech =
    activeCategory === "All"
      ? techStack
      : techStack.filter((t) => t.category === activeCategory);

  return (
    <section className="py-12 sm:py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0072b1]/10 dark:bg-[#0072b1]/15 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills &amp; Technologies
          </h2>
        </div>

        {/* Category Filter Pills (Instant, snappy switching) */}
        <div
          ref={indicator.containerRef}
          onMouseLeave={() => setHoveredCategory(null)}
          className="relative flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-10"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-[#0072b1] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={indicator.style}
          />
          {categories.map((cat) => {
            const isHighlighted = (hoveredCategory ?? activeCategory) === cat;
            return (
              <button
                key={cat}
                data-indicator-key={cat}
                onClick={() => setActiveCategory(cat)}
                onMouseEnter={() => setHoveredCategory(cat)}
                onFocus={() => setHoveredCategory(cat)}
                onBlur={() => setHoveredCategory(null)}
                aria-pressed={activeCategory === cat}
                className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-200 cursor-pointer ${isHighlighted
                    ? "text-white border-transparent"
                    : "bg-white/90 dark:bg-zinc-900/90 text-slate-600 dark:text-zinc-400 border-slate-200/80 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Instant-Read Icon Grid: Compact, Clean Squircle Tiles with Official Devicon Logos */}
        <div ref={gridRef} className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-2.5 sm:gap-3">
          {filteredTech.map((tech, index) => (
            <div
              key={`${activeCategory}-${tech.name}`}
              style={{
                animationDelay: `${Math.abs((index % 9) - 4) * 85 + Math.floor(index / 9) * 70}ms`,
              }}
              className={`skills-stagger-item ${gridInView ? "is-visible" : ""} bg-white/90 dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800/80 hover:border-[#0072b1]/50 dark:hover:border-sky-400/50 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center shadow-2xs hover:shadow-md transition-all duration-150 hover:-translate-y-0.5 group`}
            >
              {/* Official Vector Brand Logo */}
              <div className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center mb-1.5 transition-transform duration-150 group-hover:scale-110 relative ${tech.lightBackdrop ? "dark:bg-white/95 dark:rounded-lg dark:p-1 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)]" : ""}`}>
                <Image
                  src={tech.iconSrc}
                  alt={`${tech.name} logo`}
                  width={34}
                  height={34}
                  className={`w-7 h-7 sm:w-8 sm:h-8 object-contain ${tech.isMonochrome ? "dark:[filter:invert(1)_brightness(1.6)]" : ""
                    }`}
                  unoptimized
                  loading="lazy"
                />
              </div>

              {/* Clean Tech Name */}
              <span className={`w-full min-w-0 whitespace-nowrap font-bold leading-tight tracking-tight text-slate-800 transition-colors group-hover:text-[#0072b1] dark:text-zinc-200 dark:group-hover:text-sky-400 ${tech.name.length > 11 ? "text-[10px] sm:text-[11px]" : "text-[11px] sm:text-xs"}`}>
                {tech.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

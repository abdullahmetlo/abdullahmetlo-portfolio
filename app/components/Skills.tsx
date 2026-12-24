"use client";

import React from "react";

const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Data",
    skills: ["SQL", "Python", "Power BI", "Excel", "Pandas"],
  },
  {
    title: "Web",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Django"],
  },
  {
    title: "Backend & Data",
    skills: ["PostgreSQL", "Supabase", "MongoDB", "REST APIs"],
  },
  {
    title: "Tools & Cloud",
    skills: ["Git", "GitHub", "Docker", "AWS", "Cloudflare", "Linux"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0072b1]/10 dark:bg-[#0072b1]/15 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills &amp; Technologies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-white/90 dark:bg-zinc-950/90 border border-slate-200/90 dark:border-zinc-800/90 rounded-2xl p-5 sm:p-6 shadow-lg dark:shadow-xl dark:shadow-black/80 backdrop-blur-md relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0072b1] via-sky-400 to-cyan-400 opacity-60" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#0072b1] dark:text-sky-400 mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm font-medium text-slate-700 dark:text-zinc-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

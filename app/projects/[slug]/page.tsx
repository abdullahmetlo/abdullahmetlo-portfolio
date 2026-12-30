import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { portfolioData } from "../../data/portfolioData";
import { projectDetails } from "../../data/projectDetails";

const projects = portfolioData.projects;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const url = `https://www.abdullahmetlo.com/projects/${project.slug}`;
  return {
    title: `${project.title} | Abdullah Metlo`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "website",
      url,
      siteName: "Abdullah Metlo",
      title: `${project.title} | Abdullah Metlo`,
      description: project.description,
      images: project.image ? [{ url: project.image, alt: `${project.title} screenshot` }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Abdullah Metlo`,
      description: project.description,
      images: project.image ? [project.image] : undefined,
    },
  };
}

const panelClass =
  "rounded-2xl border border-white/60 bg-white/70 p-6 shadow-[0_8px_32px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-zinc-950/60 dark:shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-7";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={panelClass}>
      <h2 className="mb-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      <div className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0072b1] dark:bg-sky-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const detail = projectDetails[slug];
  if (!project || !detail) notFound();

  const otherProjects = projects.filter((item) => item.slug !== slug);
  const [heroShot, ...remainingShots] = detail.screenshots;

  return (
    <div id="home" className="relative flex min-h-svh flex-col overflow-x-hidden bg-[#eef2f6] text-slate-800 selection:bg-[#0072b1] selection:text-white transition-colors duration-300 dark:bg-[#05070c] dark:text-zinc-100">
      {/* Atmospheric ambient mesh glow, matching the homepage */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/4 top-0 h-[300px] w-[300px] rounded-full bg-sky-200/25 blur-[80px] dark:bg-[#0072b1]/10 sm:h-[600px] sm:w-[600px] sm:blur-[180px]" />
        <div className="absolute right-10 top-1/2 hidden h-[260px] w-[260px] rounded-full bg-indigo-100/35 blur-[80px] dark:bg-sky-500/10 sm:block sm:h-[500px] sm:w-[500px] sm:blur-[180px]" />
      </div>

      {/* Same main navigation as the homepage */}
      <Navbar />

      <main className="relative z-10 flex-1 px-4 pb-16 pt-28 sm:px-6 sm:pt-36 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/#projects"
            className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/60 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-xl transition hover:border-[#0072b1]/50 hover:text-[#0072b1] dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-100 dark:hover:text-sky-400"
          >
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>

          {/* Header: image first, title under the picture */}
          <header className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-zinc-950/60 dark:shadow-[0_12px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-8">
            {heroShot && (
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-lg dark:border-zinc-800/90 dark:bg-zinc-900 dark:shadow-black/60">
                <Image
                  src={heroShot.src}
                  alt={heroShot.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1088px"
                  className="object-cover object-top"
                  loading="eager"
                  priority
                />
              </div>
            )}
            <h1 className="mt-6 max-w-4xl text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{project.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 dark:text-zinc-300">{project.description}</p>
            {project.metrics && <p className="mt-3 font-mono text-sm font-semibold text-[#0072b1] dark:text-sky-400">{project.metrics}</p>}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.category !== "Full-Stack" && (
                <span className="rounded-md border border-[#0072b1]/40 bg-[#0072b1]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#0072b1] dark:border-sky-400/40 dark:bg-sky-400/10 dark:text-sky-400">{project.category}</span>
              )}
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">{tag}</span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-zinc-900">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0072b1] px-4 py-2 text-sm font-bold text-white shadow-md shadow-[#0072b1]/30 transition hover:bg-sky-700">
                  Live demo <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <Link href="/#contact" className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-[#0072b1]/50 hover:text-[#0072b1] dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:text-sky-400">
                Get in Touch
              </Link>
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/90 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-[#0072b1]/50 hover:text-[#0072b1] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:text-sky-400">
                  <Github className="h-4 w-4" /> GitHub
                </a>
              )}
            </div>
          </header>

          {/* Screenshot gallery */}
          {remainingShots.length > 0 && (
            <section aria-label={`${project.title} screenshots`} className="mt-8 grid gap-6 md:grid-cols-2">
              {remainingShots.map((shot) => (
                <div key={shot.src} className="relative aspect-video overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-lg dark:border-zinc-800/90 dark:bg-zinc-900 dark:shadow-black/60">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 576px"
                    className="object-cover object-top"
                    loading="lazy"
                  />
                </div>
              ))}
            </section>
          )}

          {/* Detail sections, always visible */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Section title="What it is"><p>{detail.what}</p></Section>
            <Section title="Why I built it"><p>{detail.why}</p></Section>
            <Section title="Key decisions"><BulletList items={detail.decisions} /></Section>
            <Section title="Limitations and evidence"><BulletList items={detail.limitations} /></Section>
          </div>

          <nav aria-label="More projects" className="mt-10">
            <h2 className="mb-3 text-base font-bold tracking-tight text-slate-900 dark:text-white">More projects</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group flex min-h-24 gap-3 overflow-hidden rounded-2xl border border-white/60 bg-white/70 p-3 shadow-[0_8px_24px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#0072b1]/50 dark:border-white/10 dark:bg-zinc-950/60 dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  {item.image && (
                    <span className="relative h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100 dark:border-zinc-800/90 dark:bg-zinc-900">
                      <Image
                        src={item.image}
                        alt={`${item.title} screenshot`}
                        fill
                        sizes="96px"
                        className="object-cover object-top transition duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm font-bold leading-snug text-slate-900 transition group-hover:text-[#0072b1] dark:text-white dark:group-hover:text-sky-400">
                      {item.title}
                    </span>
                    <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                      {item.description}
                    </span>
                    <span className="mt-2 flex flex-wrap gap-1">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] leading-none text-slate-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </main>

      <Footer />
    </div>
  );
}

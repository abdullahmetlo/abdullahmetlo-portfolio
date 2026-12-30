import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-lg dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-black/60 sm:p-7">
      <h2 className="mb-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      <div className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300">{children}</div>
    </section>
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
    <main className="relative overflow-x-clip px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="pointer-events-none absolute right-10 top-24 -z-10 h-96 w-96 rounded-full bg-[#0072b1]/15 blur-[140px]" />
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Project navigation" className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[#0072b1]/50 hover:text-[#0072b1] dark:border-zinc-800 dark:bg-zinc-950/85 dark:text-zinc-100 dark:hover:text-sky-400">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <Link href="/" className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
            ABDULLAH <span className="text-[#0072b1] dark:text-sky-400">METLO</span>
          </Link>
        </nav>

        <header className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xl dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-black/70 sm:p-8">
          <div className="absolute inset-x-0 top-0 h-1 bg-[#0072b1]" />
          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">{project.title}</h1>
          {heroShot && (
            <figure className="mt-6">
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
              <figcaption className="px-1 pt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{heroShot.caption}</figcaption>
            </figure>
          )}
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700 dark:text-zinc-300">{project.description}</p>
          {project.metrics && <p className="mt-3 font-mono text-sm font-semibold text-[#0072b1] dark:text-sky-400">{project.metrics}</p>}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.category !== "Full-Stack" && (
              <span className="rounded-md border border-[#0072b1]/40 bg-[#0072b1]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#0072b1] dark:border-sky-400/40 dark:bg-sky-400/10 dark:text-sky-400">{project.category}</span>
            )}
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">{tag}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-zinc-900">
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

        {remainingShots.length > 0 && (
          <section aria-label={`${project.title} screenshots`} className="mt-8 grid gap-6 md:grid-cols-2">
            {remainingShots.map((shot) => (
              <figure key={shot.src}>
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-lg dark:border-zinc-800/90 dark:bg-zinc-900 dark:shadow-black/60">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 576px"
                    className="object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-1 pt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{shot.caption}</figcaption>
              </figure>
            ))}
          </section>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Section title="What it is"><p>{detail.what}</p></Section>
          <Section title="Why I built it"><p>{detail.why}</p></Section>
          <Section title="My role"><p>{detail.role}</p></Section>
          <Section title="Key decisions">
            <ul className="space-y-2">
              {detail.decisions.map((item) => <li key={item} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0072b1] dark:bg-sky-400" /><span>{item}</span></li>)}
            </ul>
          </Section>
          <div className="lg:col-span-2">
            <Section title="Limitations and evidence">
              <ul className="space-y-2">
                {detail.limitations.map((item) => <li key={item} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0072b1] dark:bg-sky-400" /><span>{item}</span></li>)}
              </ul>
            </Section>
          </div>
        </div>

        <nav aria-label="More projects" className="mt-10 rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-lg dark:border-zinc-800/90 dark:bg-zinc-950/85 dark:shadow-black/60 sm:p-7">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">More projects</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((item) => (
              <Link key={item.slug} href={`/projects/${item.slug}`} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#0072b1]/50 hover:text-[#0072b1] dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:text-sky-400">
                {item.title}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}

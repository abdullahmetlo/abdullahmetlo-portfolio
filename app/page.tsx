import dynamic from "next/dynamic";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionSkeleton from "./components/SectionSkeleton";
import { DesktopBackground, DesktopPreviewRail } from "./components/DesktopOnly";

// Below-the-fold sections are code-split so their JS (framer-motion
// animations, forms, carousels) does not block first paint on mobile.
// SSR stays on, so the HTML/SEO content is unchanged.
// Canvas + preview rail are desktop-only: their JS chunks are not even
// fetched on phones (see DesktopOnly), instead of loading then no-oping.
const About = dynamic(() => import("./components/About"), {
  loading: () => <SectionSkeleton label="About" />,
});
const Experience = dynamic(() => import("./components/Experience"), {
  loading: () => <SectionSkeleton label="Experience" />,
});
const Skills = dynamic(() => import("./components/Skills"), {
  loading: () => <SectionSkeleton variant="grid" label="Skills" />,
});
const Certifications = dynamic(() => import("./components/Certifications"), {
  loading: () => <SectionSkeleton label="Certifications" />,
});
const Projects = dynamic(() => import("./components/Projects"), {
  loading: () => <SectionSkeleton label="Projects" />,
});
const Faq = dynamic(() => import("./components/Faq"), {
  loading: () => <SectionSkeleton label="FAQ" />,
});
const Contact = dynamic(() => import("./components/Contact"), {
  loading: () => <SectionSkeleton variant="form" label="Contact" />,
});
const Footer = dynamic(() => import("./components/Footer"), {
  loading: () => <SectionSkeleton variant="footer" label="Footer" />,
});

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#eef2f6] dark:bg-[#05070c] text-slate-800 dark:text-zinc-100 flex flex-col selection:bg-[#0072b1] selection:text-white overflow-x-hidden transition-colors duration-300">
      {/* Interactive mouse-tracking background (desktop pointers only) */}
      <DesktopBackground />

      {/* Atmospheric ambient mesh glow (smaller/cheaper blur on mobile) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-sky-200/25 dark:bg-[#0072b1]/10 blur-[80px] sm:blur-[180px] rounded-full" />
        <div className="hidden sm:block absolute top-1/2 right-10 w-[260px] h-[260px] sm:w-[500px] sm:h-[500px] bg-indigo-100/35 dark:bg-sky-500/10 blur-[80px] sm:blur-[180px] rounded-full" />
        <div className="hidden sm:block absolute bottom-0 left-10 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-blue-100/30 dark:bg-indigo-950/20 blur-[80px] sm:blur-[180px] rounded-full" />
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Left section preview rail (desktop) */}
      <DesktopPreviewRail />

      {/* Main Content Sections */}
      <main className="flex-1 relative z-10">
        <Hero />
        <About />
        <Experience />
        <Certifications />
        <Skills />
        <Projects />
        <Faq />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

"use client";

// Below-fold sections: JS chunk + render deferred until near viewport.
// Skeleton (blue-glass, layout-mirroring) shows meanwhile; wrapper keeps
// the anchor id + approximate height so nav jumps and scroll stay stable.
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentType } from "react";
import SectionSkeleton from "./SectionSkeleton";

function lazySection(
  loader: () => Promise<{ default: ComponentType }>,
  label: string,
  id: string,
  minHeight: number,
  variant?: "cards" | "grid" | "form" | "footer"
) {
  const Inner = dynamic(loader, {
    ssr: false,
    loading: () => <SectionSkeleton label={label} variant={variant} />,
  });
  return function Lazy() {
    const ref = useRef<HTMLDivElement>(null);
    const [near, setNear] = useState(false);
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setNear(true);
            io.disconnect();
          }
        },
        { rootMargin: "800px 0px" }
      );
      io.observe(el);
      return () => io.disconnect();
    }, []);
    return (
      <div ref={ref} id={id} style={near ? undefined : { minHeight }}>
        {near ? <Inner /> : <SectionSkeleton label={label} variant={variant} />}
      </div>
    );
  };
}

export const LazyAbout = lazySection(() => import("./About"), "About", "about", 1500);
export const LazyExperience = lazySection(() => import("./Experience"), "Experience", "experience", 1300);
export const LazyCertifications = lazySection(() => import("./Certifications"), "Certifications", "certifications", 650);
export const LazySkills = lazySection(() => import("./Skills"), "Skills", "skills", 950, "grid");
export const LazyProjects = lazySection(() => import("./Projects"), "Projects", "projects", 1300);
export const LazyFaq = lazySection(() => import("./Faq"), "FAQ", "faq", 750);
export const LazyContact = lazySection(() => import("./Contact"), "Contact", "contact", 950, "form");
export const LazyFooter = lazySection(() => import("./Footer"), "Footer", "footer", 220, "footer");

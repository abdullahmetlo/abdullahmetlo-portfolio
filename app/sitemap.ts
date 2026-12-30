import type { MetadataRoute } from "next";
import { portfolioData } from "./data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.abdullahmetlo.com";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...portfolioData.projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

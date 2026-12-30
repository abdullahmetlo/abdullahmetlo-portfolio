import type { MetadataRoute } from "next";
import { portfolioData } from "./data/portfolioData";
import { projectDetails } from "./data/projectDetails";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.abdullahmetlo.com";
  return [
    {
      url: base,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${base}/profile.webp`,
        ...portfolioData.projects.flatMap((project) =>
          project.image ? [`${base}${project.image}`] : []
        ),
      ],
      alternates: {
        languages: {
          "en-GB": base,
          "x-default": base,
        },
      },
    },
    ...portfolioData.projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: (projectDetails[project.slug]?.screenshots ?? []).map(
        (shot) => `${base}${shot.src}`
      ),
      alternates: {
        languages: {
          "en-GB": `${base}/projects/${project.slug}`,
          "x-default": `${base}/projects/${project.slug}`,
        },
      },
    })),
  ];
}

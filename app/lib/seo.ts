import { portfolioData } from "../data/portfolioData";
import { projectDetails } from "../data/projectDetails";

export const SITE_URL = "https://www.abdullahmetlo.com";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_PAGE_ID = `${SITE_URL}/#profile-page`;

export const SITE_DESCRIPTION =
  "London-based Data, Operations & Systems Analyst and Swansea Computer Science graduate. Portfolio of data, automation, AI review and systems projects.";

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Abdullah Metlo",
  url: SITE_URL,
  image: `${SITE_URL}/profile.webp`,
  email: "mailto:abdullahmetlo@gmail.com",
  jobTitle: "Data, Operations & Systems Analyst",
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: "London",
    addressCountry: "GB",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Swansea University",
    url: "https://www.swansea.ac.uk/",
  },
  sameAs: [
    "https://www.linkedin.com/in/abdullahmetlo/",
    "https://github.com/abdullahmetlo",
  ],
  knowsAbout: [
    "Data analysis",
    "Operations analysis",
    "Systems analysis",
    "SQL",
    "Python",
    "Excel",
    "Power BI",
    "HubSpot",
    "Workflow automation",
    "AI output evaluation",
    "Human review",
    "Data quality",
    "Data reconciliation",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "Abdullah Metlo",
  description: SITE_DESCRIPTION,
  inLanguage: "en-GB",
  publisher: { "@id": PERSON_ID },
  author: { "@id": PERSON_ID },
};

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      person,
      {
        "@type": "ProfilePage",
        "@id": PROFILE_PAGE_ID,
        url: SITE_URL,
        name: "Abdullah Metlo | Data, Operations & Systems Analyst",
        description: SITE_DESCRIPTION,
        inLanguage: "en-GB",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/profile.webp`,
          width: 640,
          height: 853,
          caption: "Abdullah Metlo",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Projects by Abdullah Metlo",
        numberOfItems: portfolioData.projects.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: portfolioData.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: `${SITE_URL}/projects/${project.slug}`,
        })),
      },
    ],
  };
}

export function projectStructuredData(slug: string) {
  const project = portfolioData.projects.find((item) => item.slug === slug);
  const detail = projectDetails[slug];
  if (!project || !detail) return null;

  const url = `${SITE_URL}/projects/${project.slug}`;
  const sameAs = [project.liveUrl, project.githubUrl].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      person,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${project.title} | Abdullah Metlo`,
        description: project.description,
        inLanguage: "en-GB",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#project` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: detail.screenshots[0]
          ? {
              "@type": "ImageObject",
              url: `${SITE_URL}${detail.screenshots[0].src}`,
              width: detail.screenshots[0].width,
              height: detail.screenshots[0].height,
              caption: detail.screenshots[0].alt,
            }
          : undefined,
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        url,
        name: project.title,
        headline: project.title,
        description: project.longDescription ?? project.description,
        abstract: detail.what,
        inLanguage: "en-GB",
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        keywords: project.tags.join(", "),
        ...(sameAs.length ? { sameAs } : {}),
        image: detail.screenshots.map((shot) => ({
          "@type": "ImageObject",
          url: `${SITE_URL}${shot.src}`,
          width: shot.width,
          height: shot.height,
          caption: shot.alt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Abdullah Metlo",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: url,
          },
        ],
      },
    ],
  };
}

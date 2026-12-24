export interface Project {
  id: string;
  title: string;
  category: "Full-Stack" | "Machine Learning" | "Data & Automation" | "Mobile & Web";
  description: string;
  longDescription?: string;
  image?: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  metrics?: string;
  accentColor?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  summary: string;
  bulletPoints: string[];
  metrics: string[];
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  image: string;
  description: string;
  skills: string[];
  iconType?: "aws" | "data" | "cloud" | "dev" | "ai" | "citi" | "cisco";
}

export const portfolioData = {
  profile: {
    name: "Abdullah Metlo",
    fullName: "ABDULLAH METLO",
    pronouns: "He/Him",
    headline:
      "Computer Science Graduate experienced in data analysis, e-commerce operations and systems.",
    pitch:
      "CS Graduate from Swansea University working across data analysis, e-commerce operations and systems, with full-stack web applications, automated web-scraping scripts, and adaptive machine learning systems as proof.",
    location: "London, UK",
    educationOrg: "Swansea University",
    educationDegree: "BSc (Hons) in Computer Science",
    currentRole: "Data, Operations & Systems Analyst",
    currentOrg: "Data, E-Commerce Operations & Systems",
    connectionsCount: "500+",
    followersCount: "1.5k",
    openToWorkRoles: [
      "Data Analyst",
      "Operations Analyst",
      "Systems Analyst",
      "Technical & Systems Analyst",
    ],
    email: "abdullahmetlo@gmail.com",
    github: "https://github.com/abdullahmetlo",
    linkedin: "https://www.linkedin.com/in/abdullahmetlo/",
    twitter: "https://twitter.com",
  },

  experience: [
    {
      id: "exp-1",
      role: "Data & E-Commerce Analyst",
      company: "SAJAK - E-commerce Retailer",
      location: "London, UK",
      period: "Jun 2025 - Present",
      summary:
        "Shared team role at a small UK e-commerce retailer with 30,000 active SKUs and 20,000 orders per week across Amazon, eBay, Etsy, Depop, Vinted and a direct storefront.",
      bulletPoints: [
        "Work as part of a small team under director and manager review, in weekly Scrum sprints, across sourcing, stock, listings and order operations for gifts, souvenirs, toys, clothing and kitchenware.",
        "Support multi-channel catalogue and stock controls across marketplaces and the direct storefront, including listing creation, taxonomy and attribute tuning.",
        "Use SQL, spreadsheets and CSV reconciliation for operational data checks and reporting, alongside SEO and Generative Engine Optimisation (GEO) work on product listings.",
        "Help with storefront quality checks on a Next.js, React, Tailwind CSS, Supabase and Cloudflare stack, and with customer and supplier communications and escalations.",
      ],
      metrics: [
        "30,000 Active SKUs",
        "20,000 Orders per Week",
        "Multi-Channel Marketplaces",
      ],
      skills: ["SQL", "Excel", "SEO / GEO", "Marketplace Operations", "Next.js", "Supabase", "Agile / Scrum"],
    },
    {
      id: "exp-2",
      role: "Web & Systems Development Intern",
      company: "King Fahd Center - Montessori & Daycare",
      location: "Remote / Al-Khobar, Saudi Arabia",
      period: "Jan 2024 - May 2025",
      summary:
        "Built a Montessori and daycare informational platform from scratch, with programme and admissions information, a chatbot and routed contact form. No payments or checkout.",
      bulletPoints: [
        "Parent enquiries and registrations rose by 25% following the redesign and live chat integration, with 100-200 local visitors in the measurement window.",
        "Built the platform alongside the tech team, with changes reviewed and signed off by the tech team manager.",
        "Added an interactive chatbot answering school hours, curriculum and services questions, with a structured contact form routing enquiries to customer service.",
      ],
      metrics: [
        "25% Enquiry & Registration Lift",
        "100-200 Local Visitors",
      ],
      skills: ["Next.js", "React", "Tailwind CSS", "Supabase", "Chatbot", "Responsive UI"],
    },
    {
      id: "exp-3",
      role: "Software & Systems Intern",
      company: "CleanSpotGlobal - Paid Clean-Toilet Marketplace",
      location: "Remote / San Francisco, USA",
      period: "Jan 2023 - Aug 2023",
      summary:
        "Internship with an early-stage startup building a paid clean-toilet marketplace and directory for London and San Francisco, working in a small team with shared ownership of board work.",
      bulletPoints: [
        "Built React and Bootstrap search and filtering on Python and Node REST APIs with MongoDB, including Google Maps API integration.",
        "Scraped and structured 400+ listings with BeautifulSoup to populate the directory.",
        "Worked with Docker on AWS (S3, ECS) and GitHub Actions as part of the team deployment workflow.",
      ],
      metrics: [
        "400+ Listings Scraped",
        "London & San Francisco Scope",
      ],
      skills: ["React", "Python", "Node.js", "MongoDB", "REST APIs", "Docker", "AWS"],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: "cert-aws-ccp",
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon Web Services (AWS)",
      issueDate: "Feb 2026",
      credentialUrl: "https://aws.amazon.com/verification",
      image: "/certificates/aws-cloud-practitioner.jpg",
      description:
        "Training in AWS Cloud fundamentals, core infrastructure services, security best practices, architectural principles, and cloud economics.",
      skills: ["AWS Cloud", "EC2", "S3", "IAM", "Cloud Security", "Cloud Architecture"],
      iconType: "aws",
    },
    {
      id: "cert-cisco-ds",
      title: "Data Science Essentials with Python",
      issuer: "Cisco Networking Academy",
      issueDate: "Nov 2024",
      credentialUrl: "https://www.credly.com/org/cisco",
      image: "/certificates/cisco-data-science.jpg",
      description:
        "Comprehensive training in foundational data analysis, statistical methods, pipeline transformation, and exploratory modelling.",
      skills: ["Data Analysis", "Python", "Statistical Modelling", "Data Transformation", "Pipelines"],
      iconType: "cisco",
    },
    {
      id: "cert-santander-powerbi",
      title: "Power BI Intermediate: Data Analysis and Modelling",
      issuer: "Santander Open Academy",
      issueDate: "Oct 2024",
      credentialUrl: "https://forage.com",
      image: "/certificates/santander-power-bi.jpg",
      description:
        "Engineered interactive executive dashboards, DAX queries, star schema data modelling, and business intelligence metrics.",
      skills: ["Power BI", "DAX", "Data Modelling", "Business Intelligence", "KPI Dashboards"],
      iconType: "data",
    },
    {
      id: "cert-linkedin-genai",
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft & LinkedIn",
      issueDate: "Jul 2024",
      credentialUrl: "https://www.linkedin.com/learning",
      image: "/certificates/linkedin-generative-ai.jpg",
      description:
        "Specialized coursework in LLM architectures, prompt engineering, agentic workflows, and ethical AI deployment pipelines.",
      skills: ["Generative AI", "LLMs", "Prompt Engineering", "Agentic Systems", "AI Ethics"],
      iconType: "ai",
    },
  ] as Certification[],

  projects: [
    {
      id: "proj-eredi-academy",
      title: "Eredi Academy: Exam Preparation Platform",
      category: "Full-Stack",
      description:
        "Online training and exam-preparation platform for the Saudi market, covering CompTIA Security+ and Network+, AWS Solutions Architect, PMI PMP, Cisco CCNA and BIM/Revit. Sole technical builder in a three-person team.",
      longDescription:
        "Built end to end with Next.js 16, React 19 and Tailwind CSS on Supabase (PostgreSQL with Row-Level Security), deployed on Cloudflare Workers with Stripe payments. Course delivery, learner access control and launch readiness, with no revenue or enrolment claims.",
      tags: ["Next.js 16", "React 19", "Tailwind CSS", "Supabase", "PostgreSQL", "Cloudflare Workers", "Stripe"],
      image: "/projects/eredi-preview.webp",
      liveUrl: "https://eredi.academy",
      featured: true,
      metrics: "Sole Technical Builder, Three-Person Team",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-tutorai",
      title: "TutorAi: Adaptive Learning System",
      category: "Machine Learning",
      description:
        "University final year project: an adaptive AI learning platform that gauges student cognitive load through real-time diagnostic testing and dynamically adjusts curriculum difficulty. Features cognitive strain tracking, personalized summaries, parent analytics, and engagement gamification.",
      longDescription:
        "Engineered an intelligent tutoring system that evaluates cognitive load, hint usage, and response patterns to modulate problem difficulty in real-time. Built with interactive math diagnostics, personalized student feedback, comprehensive parent monitoring metrics, and reward badge gamification systems to boost learning retention.",
      image: "/projects/tutorai-preview.webp",
      tags: ["AI / Machine Learning", "Adaptive Learning", "Python", "Parent Analytics", "Gamification", "EdTech"],
      githubUrl: "https://github.com/abdullahmetlo/TutorAi",
      featured: true,
      metrics: "Dynamic Cognitive Load Adaptation & Gamification",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-cleanspot",
      title: "CleanSpot: Restroom Finder Platform",
      category: "Full-Stack",
      description:
        "Paid clean-toilet marketplace and directory for London and San Francisco, built during a remote internship with the San Francisco startup CleanSpotGlobal (Jan-Aug 2023).",
      longDescription:
        "React and Bootstrap search and filtering on Python and Node REST APIs with MongoDB and Google Maps API. Scraped and structured 400+ listings with BeautifulSoup, with Docker on AWS (S3, ECS) and GitHub Actions in the team workflow.",
      image: "/projects/cleanspot-preview.jpg",
      tags: ["React", "Python", "Node.js", "MongoDB", "Google Maps API", "Docker", "AWS"],
      githubUrl: "https://github.com/abdullahmetlo/CleanSpot",
      featured: true,
      metrics: "400+ Listings Scraped & Structured",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-elara",
      title: "ELARA: Social Media Application",
      category: "Full-Stack",
      description:
        "Social media web application built with Laravel on Linux, featuring user authentication, profiles, posting, comments, likes and seeded relational test data.",
      longDescription:
        "Built with PHP Laravel, MySQL database schemas, and blade templating. Implemented relational data models for following and follower networks, media post feeds, interactions, secure user authentication, and responsive UI layouts.",
      tags: ["PHP", "Laravel", "MySQL", "MVC Architecture", "Linux", "REST APIs", "Social Platform"],
      image: "/projects/elara-preview.webp",
      githubUrl: "https://github.com/abdullahmetlo/cs-348-web-apps",
      featured: true,
      metrics: "Full MVC Architecture on Linux & MySQL",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-portfolio",
      title: "Personal Portfolio & Resume Platform",
      category: "Full-Stack",
      description:
        "Modern, high-performance portfolio and interactive CV built with Next.js 15, TypeScript, and Tailwind CSS. Features LinkedIn-style interactive experience, dynamic project categorisation, certification badges, and custom dark and light theme switching.",
      longDescription:
        "Designed with an accessible, mobile-first design system utilising Tailwind CSS, Lucide icons, glassmorphism aesthetics, dynamic filtering, and interactive modals to effectively communicate data, operations and systems achievements.",
      image: "/projects/portfolio-preview.webp",
      tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "React", "Lucide Icons", "Responsive UI"],
      githubUrl: "https://github.com/abdullahmetlo/abdullahmetlo-portfolio",
      featured: true,
      metrics: "Interactive Next.js 15 & Tailwind Architecture",
      accentColor: "from-[#0072b1] to-sky-500",
    },
  ] as Project[],
};

export interface Project {
  id: string;
  slug: string;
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
      "Computer Science Graduate experienced in data analysis, business operations and systems.",
    pitch:
      "CS Graduate from Swansea University working across data analysis, operations and systems: pricing and demand forecasting, dashboards used weekly by 15 colleagues, and automation that cut a manual report from 4 hours to 30 minutes.",
    location: "London, UK",
    educationOrg: "Swansea University",
    educationDegree: "BSc (Hons) in Computer Science",
    currentRole: "Data, Operations & Systems Analyst",
    currentOrg: "Data, Operations & Systems",
    connectionsCount: "LinkedIn",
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
        "Work in a small team under director and manager review, in weekly Scrum sprints, across sourcing, stock, listings and order operations for 30,000 SKUs and 20,000 orders per week.",
        "Produce 5-10 weekly stock and product reports and Power BI and Excel dashboards used by 15 marketing, stock and management colleagues for markdown and reorder decisions.",
        "Review pricing on 100-200 products monthly across a 100-150 supplier base, modelling contribution margin on fully loaded cost and forecasting seasonal and everyday demand.",
        "Automated a manual report with SQL and Python, cutting production time from 4 hours to 30 minutes, and standardised supplier data, reducing reporting errors by 35% and stockouts by 15%.",
        "Run HubSpot supplier pipelines and campaign tracking, triage 20-50 tickets weekly in Notion and Fellow resolving 95% within 24 hours, and help with storefront quality checks and listing SEO.",
      ],
      metrics: [],
      skills: ["SQL", "Python", "Excel", "Power BI", "HubSpot", "Notion", "Forecasting", "SEO / GEO", "Next.js", "Supabase", "Agile / Scrum"],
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
        "Agreed requirements with non-technical staff, published articles through a custom-built CMS, and ran keyword research, accessibility and mobile usability testing.",
        "Measured enquiries before and after launch and handled post-launch support queries weekly to almost every other day.",
      ],
      metrics: [
        "25% Enquiry & Registration Lift",
        "Around 200 Local Visitors",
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
        "Built QR purchase verification and before-and-after photo quality checks, contributed to analytics, monitoring and frontend and backend build in a roughly 10-person team.",
        "Demonstrated the service to local businesses, bringing in roughly 30 partner businesses, using Git branches, pull requests and code reviews before merges.",
      ],
      metrics: [
        "400+ Listings Scraped",
        "London & San Francisco Scope",
        "Roughly 30 Partner Businesses Brought In",
      ],
      skills: ["React", "Python", "Node.js", "MongoDB", "REST APIs", "Docker", "AWS"],
    },
    {
      id: "exp-4",
      role: "Student Ambassador & Representative",
      company: "Swansea University",
      location: "Swansea, UK",
      period: "Nov 2021 - Jun 2025",
      summary:
        "Open days, outreach and cohort feedback for prospective and current students.",
      bulletPoints: [
        "Helped plan and run open days for 80-100 visitors, leading groups of 15-30 students by department and briefing students and parents on schedules, lectures and next steps.",
        "Collected student feedback and reported it to senior staff for action, alongside welcoming and supporting visitors throughout the day.",
      ],
      metrics: ["80-100 Open-Day Visitors", "Groups of 15-30 Students"],
      skills: ["Stakeholder Engagement", "Event Operations", "Feedback Reporting"],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: "cert-aws-ccp",
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon Web Services (AWS)",
      issueDate: "Feb 2026",
      credentialUrl: "https://aws.amazon.com/verification",
      image: "/certificates/aws-cloud-practitioner.webp",
      description:
        "AWS Cloud Practitioner Essentials training covering cloud fundamentals, core services, security and cloud economics.",
      skills: ["AWS Cloud", "EC2", "S3", "IAM", "Cloud Security", "Cloud Architecture"],
      iconType: "aws",
    },
    {
      id: "cert-cisco-ds",
      title: "Data Science Essentials with Python",
      issuer: "Cisco Networking Academy",
      issueDate: "Nov 2024",
      credentialUrl: "https://www.credly.com/org/cisco",
      image: "/certificates/cisco-data-science.webp",
      description:
        "Foundational data analysis with Python, covering statistics, data preparation and exploratory analysis.",
      skills: ["Data Analysis", "Python", "Statistical Modelling", "Data Transformation", "Pipelines"],
      iconType: "cisco",
    },
    {
      id: "cert-santander-powerbi",
      title: "Power BI Intermediate: Data Analysis and Modelling",
      issuer: "Santander Open Academy",
      issueDate: "Oct 2024",
      credentialUrl: "https://forage.com",
      image: "/certificates/santander-power-bi.webp",
      description:
        "Power BI training in data modelling, DAX and building interactive dashboards for reporting.",
      skills: ["Power BI", "DAX", "Data Modelling", "Business Intelligence", "KPI Dashboards"],
      iconType: "data",
    },
    {
      id: "cert-linkedin-genai",
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft & LinkedIn",
      issueDate: "Jul 2024",
      credentialUrl: "https://www.linkedin.com/learning",
      image: "/certificates/linkedin-generative-ai.webp",
      description:
        "Coursework on generative AI basics, prompt writing and responsible use of AI tools.",
      skills: ["Generative AI", "Prompt Writing", "Responsible AI"],
      iconType: "ai",
    },
  ] as Certification[],

  projects: [
    {
      id: "proj-eredi-academy",
      slug: "eredi-academy",
      title: "Eredi Academy: Exam Preparation Platform",
      category: "Full-Stack",
      description:
        "Online training and exam-preparation platform for the Saudi market, covering CompTIA Security+ and Network+, AWS Solutions Architect, PMI PMP, Cisco CCNA and BIM/Revit.",
      longDescription:
        "Built end to end with Next.js 16, React 19 and Tailwind CSS on Supabase (PostgreSQL with Row-Level Security), deployed on Cloudflare Workers with hosting and DNS managed directly. Designed user roles and permissions, and building a custom learning management system so platform data stays within the company under Saudi data-protection requirements.",
      tags: ["Next.js 16", "React 19", "Tailwind CSS", "Supabase", "PostgreSQL", "Cloudflare Workers", "Stripe"],
      image: "/projects/eredi-preview.webp",
      liveUrl: "https://eredi.academy/",
      featured: true,
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-ai-output-evaluation-workbench",
      slug: "ai-output-evaluation-workbench",
      title: "AI Output Evaluation and Human Review Workbench",
      category: "Machine Learning",
      description:
        "Blind human review workbench for judging AI outputs against source facts, with calibration, adjudication and agreement analytics. Synthetic dataset.",
      longDescription:
        "A zero-install review workflow using clearly labelled synthetic cases and precomputed outputs. Reviewers score against source facts before the intended verdict and seed ratings are revealed, then inspect agreement, error patterns and threshold effects.",
      tags: ["React", "TypeScript", "Vite", "Python", "Human Review", "Agreement Analytics", "Synthetic Data"],
      image: "/projects/ai-evaluation-thumbnail.webp",
      liveUrl: "https://ai-output-evaluation-workbench.pages.dev",
      featured: true,
      metrics: "Live Demo, Synthetic Dataset",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-operations-reconciliation-hub",
      slug: "operations-reconciliation-hub",
      title: "Operations Data Quality and Reconciliation Hub",
      category: "Data & Automation",
      description:
        "Two-system reconciliation hub for orders and inventory, customers and CRM, invoices and payments, and staff records, with an exception queue and audit trail. Synthetic dataset.",
      longDescription:
        "A zero-install static application that validates synthetic records from two systems, applies deterministic matching and tolerance rules, flags duplicates and mismatches with reason codes, and exports an auditable exception queue. The same rules are also written as readable SQLite SQL.",
      tags: ["SQL", "Python", "React", "TypeScript", "Data Quality", "Exception Queue", "Synthetic Data"],
      image: "/projects/operations-reconciliation-thumbnail.webp",
      liveUrl: "https://operations-reconciliation-hub.pages.dev",
      featured: true,
      metrics: "Live Demo, Synthetic Dataset",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-tutorai",
      slug: "tutor-ai",
      title: "TutorAi: Adaptive Learning System",
      category: "Machine Learning",
      description:
        "University final year project: an adaptive AI tutoring system that adjusts problem difficulty based on student responses and cognitive load.",
      longDescription:
        "Engineered an intelligent tutoring system that evaluates cognitive load, hint usage, and response patterns to adjust problem difficulty as students answer. Piloted with five real students aged 7-21, measuring before-and-after learning improvement, with design decisions and changes documented throughout the dissertation.",
      image: "/projects/tutorai-preview.webp",
      tags: ["AI / Machine Learning", "Adaptive Learning", "Python", "Django", "Reinforcement Learning", "BART"],
      githubUrl: "https://github.com/abdullahmetlo/TutorAi",
      featured: true,
      metrics: "20% Better Adaptability in Pilot, Five Students Aged 7-21",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-cleanspot",
      slug: "cleanspot",
      title: "CleanSpot: Restroom Finder Platform",
      category: "Full-Stack",
      description:
        "Paid clean-toilet marketplace and directory for London and San Francisco, built during a remote internship with the San Francisco startup CleanSpotGlobal (Jan-Aug 2023).",
      longDescription:
        "React and Bootstrap search and filtering on Python and Node REST APIs with MongoDB and Google Maps API. Scraped and structured 400+ listings with BeautifulSoup, with Docker on AWS (S3, ECS) and GitHub Actions in the team workflow.",
      image: "/projects/cleanspot-preview.webp",
      tags: ["React", "Python", "Node.js", "MongoDB", "Google Maps API", "Docker", "AWS"],
      githubUrl: "https://github.com/abdullahmetlo/CleanSpot",
      featured: true,
      metrics: "400+ Listings Scraped & Structured",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-elara",
      slug: "elara",
      title: "ELARA: Social Media Application",
      category: "Full-Stack",
      description:
        "Social media web application built with Laravel on Linux, featuring user authentication, profiles, posting and seeded relational test data.",
      longDescription:
        "Built with PHP Laravel, MySQL database schemas, and blade templating. Implemented relational data models, post feeds, secure user authentication and responsive UI layouts.",
      tags: ["PHP", "Laravel", "MySQL", "MVC Architecture", "Linux", "REST APIs", "Social Platform"],
      image: "/projects/elara-preview.webp",
      githubUrl: "https://github.com/abdullahmetlo/cs-348-web-apps",
      featured: true,
      metrics: "Full MVC Architecture on Linux & MySQL",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-portfolio",
      slug: "personal-portfolio",
      title: "Personal Portfolio & Resume Platform",
      category: "Full-Stack",
      description:
        "Modern, high-performance portfolio and interactive CV built with Next.js, TypeScript, and Tailwind CSS. Features LinkedIn-style interactive experience, dynamic project categorisation, certification badges, and custom dark and light theme switching.",
      longDescription:
        "Designed with an accessible, mobile-first design system utilising Tailwind CSS, Lucide icons, glassmorphism aesthetics, dynamic filtering, and interactive modals to effectively communicate data, operations and systems achievements.",
      image: "/projects/portfolio-preview.webp",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Lucide Icons", "Responsive UI"],
      githubUrl: "https://github.com/abdullahmetlo/abdullahmetlo-portfolio",
      featured: true,
      metrics: "Interactive Next.js & Tailwind Architecture",
      accentColor: "from-[#0072b1] to-sky-500",
    },
  ] as Project[],
};

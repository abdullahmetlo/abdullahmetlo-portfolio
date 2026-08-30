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
      "Computer Science Graduate, Software Developer, Experienced in Data Analysis & Machine Learning.",
    pitch:
      "CS Graduate from Swansea University with full-stack experience deploying web applications, automated web-scraping scripts, and adaptive machine learning systems.",
    location: "London, UK",
    educationOrg: "Swansea University",
    educationDegree: "BSc (Hons) in Computer Science",
    currentRole: "Software Developer & Data Specialist",
    currentOrg: "Full-Stack & ML Engineering",
    connectionsCount: "500+",
    followersCount: "1.5k",
    openToWorkRoles: [
      "Software Developer",
      "Full-Stack Engineer",
      "Data Analyst / ML Engineer",
    ],
    email: "abdullahmetlo@gmail.com",
    github: "https://github.com/abdullahmetlo",
    linkedin: "https://www.linkedin.com/in/abdullahmetlo/",
    twitter: "https://twitter.com",
  },

  experience: [
    {
      id: "exp-1",
      role: "Assistant Web Developer",
      company: "SAJAK - E-commerce Platform",
      location: "London, UK",
      period: "Jun 2025 - May 2026",
      summary:
        "Supported 4,000+ weekly e-commerce transactions, automated product ingestion pipelines, and elevated search visibility across core web systems.",
      bulletPoints: [
        "Supported 4,000+ weekly e-commerce transactions and cut system downtime by 20% by debugging, deploying critical security patches, and maintaining core HTML, CSS, JavaScript, and SQL databases.",
        "Reduced manual input workflows by 40% by designing and implementing automated product upload scripts.",
        "Drove a 15% increase in web traffic by executing targeted SEO strategies that significantly elevated Google search rankings.",
        "Delivered features on time within an Agile environment, actively participating in weekly sprint reviews and stand-ups to align with team roadmap objectives.",
      ],
      metrics: [
        "4,000+ Monthly Transactions",
        "20% Downtime Reduction",
        "40% Manual Input Cut",
        "15% Web Traffic Boost",
      ],
      skills: ["JavaScript", "HTML", "CSS", "SQL", "SEO", "Agile / Scrum", "Automation"],
    },
    {
      id: "exp-2",
      role: "Trainee Software Engineer",
      company: "King Fahd Centre - Montessori & Daycare",
      location: "Remote / Al-Khobar, KSA",
      period: "Jan 2024 - May 2025",
      summary:
        "Modernised institutional digital branding with responsive UI engineering and boosted registration conversions through live chatbot.",
      bulletPoints: [
        "Boosted parent enquiries and registration submissions by 25% through the integration of a real-time live chat system.",
        "Modernised institutional digital branding by leading a full frontend redesign using HTML, CSS, and JavaScript, optimising cross-device navigation for visitors.",
        "Streamlined stakeholder communications by managing and pushing continuous content updates regarding mission, curriculum, and enrolment data.",
      ],
      metrics: [
        "25% Enquiry & Registration Boost",
        "Full Frontend Redesign",
      ],
      skills: ["JavaScript", "HTML", "CSS", "Chatbot", "Responsive UI", "Content Management"],
    },
    {
      id: "exp-3",
      role: "Software Developer / Full Stack Engineer (Intern)",
      company: "CleanSpotGlobal - Restroom Finder App",
      location: "Swansea, Wales, UK",
      period: "Feb 2025 - Mar 2025",
      summary:
        "Engineered real-time geolocation filtering with sub-second queries across 1,000+ locations and improved UX based on 50+ user reviews.",
      bulletPoints: [
        "Engineered and integrated dynamic real-time map filtering capabilities using HTML, CSS, JavaScript, and OpenStreetMap APIs, enabling sub-second geolocation queries across 1,000+ locations.",
        "Optimised web application performance and cross-device responsiveness, significantly elevating end-user accessibility and mobile load speeds.",
        "Implemented UX enhancements based on feedback from 50+ user reviews, resulting in a cleaner UI and higher user satisfaction.",
      ],
      metrics: [
        "Sub-Second Geolocation Queries",
        "1,000+ Mapped Locations",
        "50+ User Reviews Implemented",
      ],
      skills: ["JavaScript", "HTML", "CSS", "Geolocation APIs", "OpenStreetMap", "Mobile Optimisation"],
    },
    {
      id: "exp-4",
      role: "Vice President",
      company: "Pakistan Society (PakSoc) - Swansea University",
      location: "Swansea, UK",
      period: "Jul 2024 - Jun 2025",
      summary:
        "Elected to lead executive operations, manage £5,000+ budget allocation, and double membership engagement across campus events.",
      bulletPoints: [
        "Elected by university student body to lead executive operations, cross-society logistics, and cultural initiatives for 150+ members.",
        "Managed £5,000+ budget allocation, securing sponsorship partners and maintaining 100% financial transparency across 12+ major cultural events.",
        "Spearheaded digital marketing outreach, increasing attendance by 60% and doubling social media engagement across Instagram and LinkedIn.",
      ],
      metrics: [
        "150+ Active Members",
        "£5k+ Managed Budget",
        "60% Attendance Increase",
      ],
      skills: ["Leadership", "Event Management", "Budget Allocation", "Public Speaking", "Community Outreach"],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: "cert-aws-ccp",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      issueDate: "Feb 2026",
      credentialUrl: "https://aws.amazon.com/verification",
      image: "/certificates/aws-cloud-practitioner.jpg",
      description:
        "Validated overall understanding of AWS Cloud platform, core infrastructure services (EC2, S3, IAM, Lambda), security best practices, architectural principles, and cloud economics.",
      skills: ["AWS Cloud", "EC2", "S3", "IAM", "Cloud Security", "Cloud Architecture"],
      iconType: "aws",
    },
    {
      id: "cert-citi-swe",
      title: "Citi - Software Development Job Simulation",
      issuer: "Forage / Citi",
      issueDate: "Dec 2024",
      credentialUrl: "https://forage.com/verify/citi",
      image: "/certificates/citi-software-dev.png",
      description:
        "Engineered financial service components, implemented robust error logging, structured relational schemas for financial records, and designed automated unit testing suites.",
      skills: ["Java", "Spring Boot", "REST APIs", "Unit Testing", "Financial Systems Architecture"],
      iconType: "citi",
    },
    {
      id: "cert-cisco-ds",
      title: "Cisco Networking Academy - Data Analytics",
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
      title: "Santander - Power BI & Data Analytics Simulation",
      issuer: "Forage / Banco Santander",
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
      title: "Building Generative AI Skills",
      issuer: "LinkedIn Learning & Microsoft",
      issueDate: "Jul 2024",
      credentialUrl: "https://www.linkedin.com/learning",
      image: "/certificates/linkedin-generative-ai.png",
      description:
        "Specialized coursework in LLM architectures, prompt engineering, agentic workflows, and ethical AI deployment pipelines.",
      skills: ["Generative AI", "LLMs", "Prompt Engineering", "Agentic Systems", "AI Ethics"],
      iconType: "ai",
    },
  ] as Certification[],

  projects: [
    {
      id: "proj-tutorai",
      title: "TutorAi: Adaptive Learning System",
      category: "Machine Learning",
      description:
        "University final year project: an adaptive AI learning platform that gauges student cognitive load through real-time diagnostic testing and dynamically adjusts curriculum difficulty. Features cognitive strain tracking, personalized summaries, parent analytics, and engagement gamification.",
      longDescription:
        "Engineered an intelligent tutoring system that evaluates cognitive load, hint usage, and response patterns to modulate problem difficulty in real-time. Built with interactive math diagnostics, personalized student feedback, comprehensive parent monitoring metrics, and reward badge gamification systems to boost learning retention.",
      image: "/projects/tutorai-preview.png",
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
        "Startup platform built during university internship to help users quickly locate verified, hygienic restrooms nearby. Incentivises participating local commercial shops through a micro-fee model to provide clean facilities over neglected public options.",
      longDescription:
        "Developed real-time location mapping and fast spatial queries using OpenStreetMap APIs to deliver sub-second discovery across local areas. Integrated responsive mobile-first UI workflows and user feedback loops to refine the venue discovery experience.",
      image: "/projects/cleanspot-preview.jpg",
      tags: ["JavaScript", "Geolocation API", "OpenStreetMap", "Full-Stack", "Mobile Optimisation", "Startup"],
      githubUrl: "https://github.com/abdullahmetlo/CleanSpot",
      featured: true,
      metrics: "Sub-Second Geolocation Queries & Partner Incentives",
      accentColor: "from-[#0072b1] to-sky-500",
    },
    {
      id: "proj-eredi",
      title: "EREDI: Social Media Application",
      category: "Full-Stack",
      description:
        "Full-stack Instagram-style social media platform developed for university CS-348 Web Applications on a Linux environment using Laravel. Features user media feeds, profile management, interactive posts, comments, likes, and session-based authentication.",
      longDescription:
        "Built with PHP Laravel, MySQL database schemas, and blade templating. Implemented relational data models for following and follower networks, media post feeds, interactions, secure user authentication, and responsive UI layouts.",
      tags: ["PHP", "Laravel", "MySQL", "MVC Architecture", "Linux", "REST APIs", "Social Platform"],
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
        "Designed with an accessible, mobile-first design system utilising Tailwind CSS, Lucide icons, glassmorphism aesthetics, dynamic filtering, and interactive modals to effectively communicate software engineering and data analysis achievements.",
      image: "/projects/portfolio-preview.png",
      tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "React", "Lucide Icons", "Responsive UI"],
      githubUrl: "https://github.com/abdullahmetlo/abdullahmetlo-portfolio",
      featured: true,
      metrics: "Interactive Next.js 15 & Tailwind Architecture",
      accentColor: "from-[#0072b1] to-sky-500",
    },
  ] as Project[],
};

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectDetail {
  what: string;
  why: string;
  role: string;
  decisions: string[];
  limitations: string[];
  screenshots: ProjectScreenshot[];
}

export const projectDetails: Record<string, ProjectDetail> = {
  "eredi-academy": {
    what: "An online training and exam-preparation platform for the Saudi market, covering CompTIA Security+ and Network+, AWS Solutions Architect, PMI PMP, Cisco CCNA and BIM/Revit. The public site presents the certification tracks while the learning platform is being built.",
    why: "The project brings course discovery, learner access and platform operations into one system designed around Saudi data-protection requirements, rather than handing learner data to a separate learning management service.",
    role: "Responsible for building and deploying the platform end to end, including hosting and DNS.",
    decisions: [
      "Next.js 16, React 19 and Tailwind CSS for the application interface.",
      "Supabase PostgreSQL with Row-Level Security, user roles and permissions to separate learner, instructor and admin records.",
      "A custom learning management system so platform data stays within the company.",
      "Cloudflare Workers for deployment, with Stripe used for payment integration.",
    ],
    limitations: [
      "No users, customers, revenue or enrolment figures are claimed.",
      "The public website is not a demo of the full learning platform.",
      "Exam question structures, scoring and progress tracking are not claimed as Abdullah's design work.",
    ],
    screenshots: [
      { src: "/projects/eredi-preview.webp", alt: "Eredi Academy website homepage", caption: "Eredi Academy public website and certification tracks.", width: 1200, height: 593 },
    ],
  },
  "ai-output-evaluation-workbench": {
    what: "A blind human review workbench for judging AI outputs against source facts. Reviewers work through calibration and review cases, lock a score before seeing the intended verdict or seed ratings, then use adjudication and agreement analytics to inspect where judgement differs.",
    why: "AI output quality cannot be judged from a fluent answer alone. This project makes the review process structured and auditable: source facts first, blind scoring, a clear error taxonomy, then agreement and threshold analysis.",
    role: "Designed and built the static web application, synthetic dataset workflow, review screens, scoring logic, analytics views and automated checks.",
    decisions: [
      "Clearly labelled synthetic cases and precomputed outputs, so no real customer data or paid model API is involved.",
      "Blind review hides the fictional source, intended verdict and seed ratings until the reviewer locks a score.",
      "Calibration, adjudication, error tags, slice reporting and a threshold simulator show more than a single pass rate.",
      "React, TypeScript and Vite build a static site deployed free on Cloudflare Pages, with review state kept in the browser.",
    ],
    limitations: [
      "The dataset, outputs and seed ratings are synthetic. They do not measure a real model, employer workflow or workplace result.",
      "No users, revenue or production adoption are claimed.",
      "The GitHub repository is currently private, so the live demo is the public evidence route.",
    ],
    screenshots: [
      { src: "/projects/ai-evaluation-thumbnail.webp", alt: "AI Output Evaluation Workbench overview with synthetic data banner", caption: "Overview. Synthetic data is labelled before the review begins.", width: 1200, height: 675 },
      { src: "/projects/ai-evaluation-blind.webp", alt: "Blind case review screen with source identity hidden until the score is locked", caption: "Blind review. Source identity, intended verdict and seed ratings stay hidden until lock.", width: 1280, height: 3155 },
      { src: "/projects/ai-evaluation-revealed.webp", alt: "Revealed case review comparing the locked score with synthetic seed ratings", caption: "After locking, the fictional source, intended verdict and seed ratings are revealed for comparison.", width: 1280, height: 1848 },
      { src: "/projects/ai-evaluation-results.webp", alt: "Results dashboard with agreement metrics, error patterns and threshold analysis for synthetic cases", caption: "Results dashboard for agreement, error patterns, slices and threshold effects. Synthetic benchmark only.", width: 1280, height: 5436 },
      { src: "/projects/ai-evaluation-overview.webp", alt: "Full overview page of the AI Output Evaluation Workbench", caption: "Full overview page, including the review route and synthetic-data labelling.", width: 1280, height: 2404 },
    ],
  },
  "operations-reconciliation-hub": {
    what: "A static reconciliation hub that validates synthetic records from two systems across four scenario packs: orders and inventory, customers and CRM, invoices and payments, and staff records. It flags duplicates and mismatches with reason codes, presents an exception queue for human review, and keeps an append-only audit trail of every decision.",
    why: "Two systems often hold the same real-world record and drift apart through late updates, rounding, spelling variants, cancelled states, missing keys or duplicate rows. This project makes that reconciliation deterministic and inspectable: control totals first, exact matching with stated tolerances, possible matches flagged rather than auto-merged, then exception triage with a full audit trail.",
    role: "Designed and built the static web application, synthetic dataset generator, reconciliation engine, SQL checks and automated tests.",
    decisions: [
      "Four switchable scenario packs share one fixed reconciliation engine, so the same rules are proven on orders, customers, invoices and staff records.",
      "Control totals are computed before matching, and a variance badge shows pre-match differences honestly instead of a false balanced status.",
      "Exact-key matching with tolerance checks, duplicate isolation, status conflict detection and possible-match flagging with visible token overlap scores and edit distances. Possible matches never enter matched totals automatically.",
      "Six data quality dimensions (completeness, uniqueness, validity, accuracy, consistency and timeliness) are reported separately rather than as one composite score.",
      "Human review decisions persist in the browser with an append-only audit trail, and formula-safe CSV exports cover clean records, the exception queue and the audit log.",
      "The same rules are written as five readable SQLite SQL files, verified by contract tests across all four scenarios. React, TypeScript and Vite build the static site, deployed free on Cloudflare Pages.",
    ],
    limitations: [
      "Every record is synthetic and generated deterministically. No real company, customer, employee or payment data is used, and no workplace result is claimed.",
      "No users, revenue or production adoption are claimed.",
      "The GitHub repository is currently private, so the live demo is the public evidence route.",
    ],
    screenshots: [
      { src: "/projects/operations-reconciliation-thumbnail.webp", alt: "Operations Data Quality and Reconciliation Hub overview with synthetic data labelling", caption: "Overview. Synthetic data is labelled before reconciliation begins.", width: 1200, height: 675 },
      { src: "/projects/operations-reconciliation-overview.webp", alt: "Full overview page with scenario packs, control totals and data quality dimensions for synthetic records", caption: "Overview with scenario packs, control totals and data quality dimensions. Synthetic dataset.", width: 1280, height: 2579 },
      { src: "/projects/operations-reconciliation-queue.webp", alt: "Exception queue with reason codes, severity and review filters for synthetic records", caption: "Exception queue with reason codes, severity and review state.", width: 1280, height: 3773 },
      { src: "/projects/operations-reconciliation-record.webp", alt: "Record detail showing a possible match with token overlap score and edit distance", caption: "Possible match detail with visible scoring, never auto-merged.", width: 1280, height: 1876 },
      { src: "/projects/operations-reconciliation-results.webp", alt: "Results view with matched totals, exception outcomes and data quality dimensions", caption: "Results reconciled back to control totals. Synthetic benchmark only.", width: 1280, height: 3631 },
      { src: "/projects/operations-reconciliation-audit.webp", alt: "Append-only audit trail of human review decisions", caption: "Append-only audit trail of review decisions.", width: 1280, height: 957 },
    ],
  },
  "tutor-ai": {
    what: "A university final-year adaptive tutoring system that adjusts problem difficulty using student responses, hint usage and cognitive-load signals.",
    why: "The project tested whether difficulty could respond to the learner during a session instead of following one fixed sequence for everyone.",
    role: "Designed, built and documented the dissertation project, including the pilot and the changes made during development.",
    decisions: [
      "Python and Django for the application and tutoring workflow.",
      "Reinforcement learning and BART were used in the adaptive learning design recorded for the project.",
      "A pilot with five students aged 7-21 measured learning before and after use.",
      "Design decisions and progression were documented throughout the dissertation.",
    ],
    limitations: [
      "The pilot was small, with five students, so the 20% adaptability improvement is a pilot result rather than a general claim.",
      "There is no public live demo. The GitHub repository and portfolio screenshot are the public evidence routes.",
    ],
    screenshots: [
      { src: "/projects/tutorai-preview.webp", alt: "Tutor AI adaptive learning system interface", caption: "Tutor AI interface from the university project.", width: 1000, height: 478 },
    ],
  },
  cleanspot: {
    what: "A paid clean-toilet marketplace and directory for London and San Francisco, developed during a remote internship with CleanSpotGlobal from January to August 2023.",
    why: "The startup explored whether verified access to clean facilities could connect people who need a restroom with businesses willing to provide one.",
    role: "Software and systems intern in a small engineering team. The work was shared team work, not a solo build.",
    decisions: [
      "React and Bootstrap for search and filtering interfaces.",
      "Python and Node REST APIs with MongoDB for listing data.",
      "BeautifulSoup scraping structured more than 400 listings, with Google Maps API used for location features.",
      "Docker on AWS and GitHub Actions formed part of the team workflow.",
    ],
    limitations: [
      "This was internship work with shared ownership. The whole product and team board are not claimed as solo work.",
      "No live demo is linked. The public GitHub repository shows only part of the internship work, not the full platform described here.",
      "No percentage improvement is claimed for this role.",
    ],
    screenshots: [
      { src: "/projects/cleanspot-preview.webp", alt: "CleanSpot restroom finder platform interface", caption: "CleanSpot platform interface from the internship project.", width: 1000, height: 562 },
    ],
  },
  elara: {
    what: "A social media web application with user authentication, profiles, posting, post feeds and seeded relational test data.",
    why: "ELARA was built to practise a complete server-rendered web application: relational data, account flows, content posting and responsive pages working together.",
    role: "Built the university web application with Laravel on Linux, including the database schema and interface.",
    decisions: [
      "PHP Laravel and Blade templating for the MVC application structure.",
      "MySQL relational schemas for users, profiles and posts.",
      "Seeded relational test data to exercise feeds and account flows.",
      "Responsive layouts for desktop and smaller screens.",
    ],
    limitations: [
      "ELARA is a university project with seeded test data, not a public social network with real users.",
      "There is no live demo. The GitHub repository is the public evidence route.",
    ],
    screenshots: [
      { src: "/projects/elara-preview.webp", alt: "ELARA social media application interface", caption: "ELARA social media application interface.", width: 1000, height: 667 },
    ],
  },
  "personal-portfolio": {
    what: "This portfolio and interactive CV platform, presenting Abdullah's data, operations and systems experience, projects, certifications, skills and GitHub activity in one fast public site.",
    why: "Recruiters should be able to judge the evidence quickly on phone or desktop, open the CV without downloading it first, and follow live project links without the page becoming heavy.",
    role: "Designed, built, deployed and continues to iterate on the site, including content, performance, accessibility fixes, domain, hosting and contact-form wiring.",
    decisions: [
      "Next.js, TypeScript, React and Tailwind CSS with a blue glass design system.",
      "Below-fold sections load lazily, images use sized WebP files, and a repeatable check guards the initial JavaScript budget.",
      "The CV viewer renders PDF pages in the browser with zoom, download, share, print and clickable contact links.",
      "The GitHub contribution calendar updates from GitHub data and matches the portfolio blue theme.",
      "Free hosting and services are used, with the contact form delivered through a free email route.",
    ],
    limitations: [
      "Below-fold homepage content loads on approach rather than being fully server-rendered, a deliberate speed trade-off.",
      "Project pages only claim verified facts. No invented case studies, testimonials, users or revenue are shown.",
    ],
    screenshots: [
      { src: "/projects/portfolio-preview.webp", alt: "Abdullah Metlo portfolio homepage", caption: "Portfolio homepage and interactive profile presentation.", width: 1000, height: 489 },
    ],
  },
};

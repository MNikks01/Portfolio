// Work experience. Mirrors docs/career/work-experience.md.

export type Job = {
  company: string;
  role: string;
  period: string;
  color: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const jobs: Job[] = [
  {
    company: "Independent",
    role: "Product Engineer",
    period: "May 2026 — Present",
    color: "#F97316",
    location: "Nagpur, India · Remote",
    summary:
      "Building and open-sourcing backend products, with a focus on infrastructure for AI agents and public data.",
    highlights: [
      "Built and open-sourced 30+ Node.js/TypeScript products on GitHub, including approval gates, tool permissions and exactly-once actions for AI agents.",
      "Built and deployed LokDarpan, a public-records platform for India: 5,088 published figures from 30 national audit reports, and nightly collection of open tenders from 21 government portals.",
      "Built the AI Opportunity Intelligence Platform, which collects signals from across the AI ecosystem, groups them into trends and scores each one.",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Next.js",
      "Express",
      "Docker",
      "GitHub Actions",
      "Claude",
    ],
  },
  {
    company: "Mindfire Solutions",
    role: "Senior Software Engineer",
    period: "Aug 2025 — Apr 2026",
    color: "#8B5CF6",
    location: "India · Remote",
    summary:
      "Client project: a distributed accessibility-scanning platform for a US government-website and CMS provider. Also built the MCP server and CLI for Ignix UI.",
    highlights: [
      "Built Node.js/TypeScript services where the API publishes scan jobs to RabbitMQ and a pool of Puppeteer workers audits pages asynchronously, keeping large scans off the request path.",
      "Offloaded long-running tasks to BullMQ + Redis background jobs, improving API responsiveness under load.",
      "Migrated the legacy codebase to a Turborepo + pnpm monorepo with shared packages, cutting build times 30%.",
      "Built GitHub Actions CI/CD, cutting deployment errors ~50%, and set up Prometheus/Grafana monitoring.",
      "Deployed to AWS (EC2, RDS PostgreSQL, S3) with Docker Compose behind an Nginx reverse proxy.",
      "Built the Ignix UI MCP server and CLI, which let Cursor, Claude Code and other assistants install components from natural language, cutting manual UI setup ~70%.",
      "Introduced Jest + Supertest API tests and Playwright E2E tests, run in CI.",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "RabbitMQ",
      "BullMQ",
      "Puppeteer",
      "Docker",
      "AWS",
      "MCP",
      "Grafana",
    ],
  },
  {
    company: "Softronix",
    role: "MERN Stack Developer",
    period: "Feb 2021 — Jul 2025",
    color: "#00D4FF",
    location: "Nagpur, India",
    summary:
      "Built and maintained production web applications on the MERN stack, with PostgreSQL-backed services.",
    highlights: [
      "Designed REST and GraphQL APIs and cut latency ~40% on the heaviest read endpoints through query rewrites and indexing in MongoDB and PostgreSQL.",
      "Implemented JWT and OAuth authentication with role-based access control.",
      "Built real-time chat and live-update features with Socket.IO.",
    ],
    tech: [
      "React",
      "Node.js",
      "Express",
      "GraphQL",
      "MongoDB",
      "PostgreSQL",
      "Socket.IO",
    ],
  },
  {
    company: "ConnectEdApp",
    role: "Founder & Full Stack Engineer",
    period: "Jun 2022 — Dec 2024",
    color: "#10B981",
    location: "India · Startup",
    summary:
      "Founded, built and launched a school–parent communication platform, and ran product, engineering, sales and customer success single-handedly.",
    highlights: [
      "Built the full product solo: React Native app + React web app + Node/GraphQL backend, published on the Google Play Store.",
      "Validated the idea by talking directly to school administrators before building.",
      "Presented to 100+ administrators across 50+ schools and used the feedback to reshape the product.",
      "Owned the full loop: idea → validation → design → engineering → launch → sales → iteration.",
    ],
    tech: [
      "React",
      "React Native",
      "Node.js",
      "GraphQL",
      "Firebase",
      "Socket.IO",
      "Cloudinary",
    ],
  },
  {
    company: "RevoltCreations",
    role: "Business Development Manager",
    period: "Feb 2017 — Jan 2021",
    color: "#EC4899",
    location: "Navi Mumbai, India",
    summary:
      "Where it started — business, sales, and customers. The foundation that makes me an engineer who understands the buyer.",
    highlights: [
      "Drove a 50% revenue increase through partnerships, digital outreach and lead generation.",
      "Managed 10+ key client accounts with a customer retention rate above 90%.",
      "Learned how businesses buy, what they value, and how to sell — skills most engineers never build.",
    ],
    tech: [
      "Revenue Growth",
      "Sales",
      "Client Management",
      "Customer Communication",
      "Business Strategy",
    ],
  },
];

export type Degree = { degree: string; school: string; period: string };

export const education: Degree[] = [
  {
    degree: "Master of Business Administration (Finance)",
    school: "UDMS (Dr. BAMU), Aurangabad",
    period: "2014 — 2016",
  },
  {
    degree: "Bachelor of Engineering (Computer Science)",
    school: "Dr. Sau. KGIET Darapur, Amravati",
    period: "2009 — 2013",
  },
];

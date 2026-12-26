// Project cards. Mirrors docs/projects/*.md + docs/projects/project-index.md.
import { Cloud, Server, Sparkles } from "lucide-react";

export type Project = {
  name: string;
  role: string;
  summary: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  icon: typeof Sparkles;
  accent: string;
  architecture: string[];
  href?: string; // case study or public repo; no button without one
};

export const projects: Project[] = [
  {
    name: "ConnectEdApp",
    role: "Founder & Full Stack Engineer",
    summary:
      "A school–parent communication platform — real-time, mobile-first, and built from scratch.",
    tech: [
      "React Native",
      "React",
      "Node.js",
      "GraphQL",
      "Firebase",
      "Socket.IO",
    ],
    metrics: [
      { label: "Admin demos", value: "100+" },
      { label: "Schools", value: "50+" },
      { label: "Built solo", value: "0→1" },
    ],
    icon: Sparkles,
    accent: "#EC4899",
    architecture: [
      "Mobile",
      "GraphQL Gateway",
      "Auth",
      "Real-time",
      "Firebase",
    ],
    href: "/startup",
  },
  {
    name: "Revize Accessibility Platform",
    role: "Senior Engineer",
    summary:
      "Distributed accessibility scanning system — queue-driven workers, automated audits, and CI-integrated reports.",
    tech: [
      "TurboRepo",
      "Docker",
      "RabbitMQ",
      "PostgreSQL",
      "Redis",
      "CI/CD",
      "AWS",
    ],
    metrics: [
      { label: "Deploy errors", value: "−50%" },
      { label: "Build time", value: "−30%" },
      { label: "Scan pipeline", value: "Async" },
    ],
    icon: Server,
    accent: "#00D4FF",
    architecture: [
      "Client",
      "API Gateway",
      "Queue",
      "Scanner Workers",
      "Postgres",
      "Redis",
    ],
  },
  {
    name: "Ignix UI MCP Server",
    role: "Senior Engineer · Mindfire Solutions",
    summary:
      "The MCP server and CLI that let Cursor, VS Code/Copilot, Claude Code and Codex browse, search and install Ignix UI components from natural-language prompts. Open source.",
    tech: ["MCP", "AI Integration", "CLI Tooling", "TypeScript", "Registry"],
    metrics: [
      { label: "Setup effort", value: "−70%" },
      { label: "CLI downloads", value: "6K+" },
      { label: "AI clients", value: "4" },
    ],
    icon: Cloud,
    accent: "#8B5CF6",
    architecture: ["Editor", "MCP Server", "CLI", "Component Registry"],
    href: "https://github.com/mindfiredigital/ignix-ui",
  },
];

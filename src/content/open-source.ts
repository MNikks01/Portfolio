// Recent open-source products. Mirrors docs/projects/open-source.md.
// Each has a demo at public/projects/<slug>.gif and a still at <slug>.png.
export type OpenSourceProject = {
  slug: string; // also the GitHub repo name
  desc: string;
  tech: string[];
};

export const openSource: OpenSourceProject[] = [
  {
    slug: "agent-permit",
    desc: "A permission layer between AI agents and their tools. Policy rules decide whether a call runs, waits for a person or is refused, and every decision lands in a tamper-evident audit log.",
    tech: ["Open Policy Agent", "PostgreSQL", "Next.js"],
  },
  {
    slug: "agent-run-kit",
    desc: "A console for multi-step AI agents. Risky steps pause until a person approves them, reviewers watch runs live, and any run can be replayed.",
    tech: ["Event sourcing", "Server-Sent Events", "PostgreSQL"],
  },
  {
    slug: "erp-post-once",
    desc: "Posts AI agents' bill and payment decisions to an ERP exactly once, even when a request times out after the commit or a worker is killed mid-post.",
    tech: ["Idempotency", "Reconciliation", "PostgreSQL"],
  },
  {
    slug: "rls-prover",
    desc: "Tests Postgres row-level security against rules you write down. Every person tries every command, and everything is rolled back. A CLI and a GitHub Action.",
    tech: ["PostgreSQL", "Supabase", "CLI"],
  },
  {
    slug: "voice-agent-qa",
    desc: "Regression tests for voice agents in 11 Indian languages: scripted callers, word error rate, latency and an LLM judge, with a CI gate.",
    tech: ["LLM evaluation", "Speech", "CI gate"],
  },
  {
    slug: "quote-to-po",
    desc: "A procurement agent that reads supplier quotes from email and WhatsApp, ranks them on landed cost and drafts the purchase order.",
    tech: ["Structured output", "Claude", "PostgreSQL"],
  },
];

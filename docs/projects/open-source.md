# Recent open source

> Source of truth for the "Recent Open Source" group on `/work`
> (`OpenSource.tsx`); the first two also appear on `/building`. Content layer:
> `src/content/open-source.ts`. Demos: `public/projects/<slug>.gif`, with a
> `.png` still for reduced motion.

A selection from the 30+ TypeScript products published in late 2026. The rest are
on [GitHub](https://github.com/MNikks01). None has a hosted demo.

| Project                                                      | What it does                                                                                                                                                                             | Tech                                           |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| [agent-permit](https://github.com/MNikks01/agent-permit)     | A permission layer between AI agents and their tools. Policy rules decide whether a call runs, waits for a person or is refused, and every decision lands in a tamper-evident audit log. | Open Policy Agent, PostgreSQL, Next.js         |
| [agent-run-kit](https://github.com/MNikks01/agent-run-kit)   | A console for multi-step AI agents. Risky steps pause until a person approves them, reviewers watch runs live, and any run can be replayed.                                              | Event sourcing, Server-Sent Events, PostgreSQL |
| [erp-post-once](https://github.com/MNikks01/erp-post-once)   | Posts AI agents' bill and payment decisions to an ERP exactly once, even when a request times out after the commit or a worker is killed mid-post.                                       | Idempotency, Reconciliation, PostgreSQL        |
| [rls-prover](https://github.com/MNikks01/rls-prover)         | Tests Postgres row-level security against rules you write down. Every person tries every command, and everything is rolled back. A CLI and a GitHub Action.                              | PostgreSQL, Supabase, CLI                      |
| [voice-agent-qa](https://github.com/MNikks01/voice-agent-qa) | Regression tests for voice agents in 11 Indian languages: scripted callers, word error rate, latency and an LLM judge, with a CI gate.                                                   | LLM evaluation, Speech, CI gate                |
| [quote-to-po](https://github.com/MNikks01/quote-to-po)       | A procurement agent that reads supplier quotes from email and WhatsApp, ranks them on landed cost and drafts the purchase order.                                                         | Structured output, Claude, PostgreSQL          |

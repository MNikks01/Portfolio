# Skills — Backend

Category color: `#00D4FF`. Mirrors the `backend` category in `Skills.tsx`
(content: `src/content/skills.ts`).

| Skill               | Level | Proficiency | Last Used | Years | Used In                        | Notes                                                             |
| ------------------- | ----- | ----------- | --------- | ----- | ------------------------------ | ----------------------------------------------------------------- |
| Node.js             | 94    | Expert      | 2026      | 5+    | ConnectEdApp, Revize, Ignix UI | Primary backend runtime; APIs, workers, CLIs, MCP servers         |
| Express.js          | 93    | Expert      | 2026      | 5+    | ConnectEdApp, Softronix        | Default HTTP layer; middleware, auth, error handling patterns     |
| REST APIs           | 94    | Expert      | 2026      | 5+    | All                            | Versioning, pagination, predictable errors, idempotency           |
| GraphQL             | 88    | Proficient  | 2025      | 3+    | ConnectEdApp, Softronix        | Let one dev serve web + mobile from a single typed contract       |
| Microservices       | 86    | Proficient  | 2026      | 2+    | Revize                         | Clear boundaries, independent deploys; API isolated from workers  |
| Socket.IO           | 88    | Proficient  | 2025      | 3+    | ConnectEdApp, Softronix        | Real-time announcements/chat                                      |
| JWT                 | 90    | Advanced    | 2026      | 4+    | ConnectEdApp, Softronix        | Stateless auth, refresh rotation, role claims                     |
| OAuth               | 88    | Proficient  | 2025      | 3+    | Softronix                      | Third-party sign-in and SSO flows                                 |
| Auth & RBAC         | 88    | Proficient  | 2026      | 3+    | Softronix, Revize              | Role-based access, least-privilege by default                     |
| BullMQ              | 84    | Proficient  | 2025      | 2+    | Revize                         | Redis-backed jobs; chose RabbitMQ for the heavy scanning pipeline |
| RabbitMQ            | 84    | Proficient  | 2026      | 2+    | Revize                         | Backpressure, acks, retries — the core of Revize's reliability    |
| Webhooks            | 84    | Proficient  | 2025      | 3+    | ConnectEdApp                   | Inbound event handling with signature verification                |
| Cron Jobs           | 85    | Proficient  | 2025      | 3+    | Revize                         | Scheduled scans/cleanups; idempotent by design                    |
| Payments            | 80    | Working     | 2024      | 2+    | Softronix                      | Checkout + webhook reconciliation; not a recent focus             |
| File Processing     | 85    | Proficient  | 2025      | 3+    | ConnectEdApp, Revize           | Uploads, transforms (Cloudinary), report generation               |
| Distributed Systems | 84    | Proficient  | 2026      | 2+    | Revize                         | Design-for-failure: retries, idempotency, consistency trade-offs  |
| Idempotency         | —     | Proficient  | 2026      | <1    | erp-post-once                  | Exactly-once posting across timeouts and crashes                  |
| Postgres Job Queues | —     | Proficient  | 2026      | <1    | Open-source products           | `FOR UPDATE SKIP LOCKED` leases with retries                      |
| Server-Sent Events  | —     | Proficient  | 2026      | <1    | agent-run-kit                  | Resumable live streams over LISTEN/NOTIFY                         |

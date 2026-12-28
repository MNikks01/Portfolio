# Agent Platform

> Source of truth for the Agent Platform entry in the `/building` hub
> (`BuildingNow.tsx`) and its `/building/agent-platform` detail page
> (`ProjectDetail.tsx`). Content layer: `src/content/building.ts` (slug:
> `agent-platform`). Figures checked against the repository on 28 December 2026.

| Field    | Value                                                   |
| -------- | ------------------------------------------------------- |
| Role     | Creator / Architect                                     |
| Duration | December 2026 — Present                                 |
| Status   | In progress (v0.2.0 released, not ready for production) |
| Live     | None. It runs locally with Docker and is not hosted     |
| Accent   | `#14B8A6`                                               |
| Category | AI agent runtime & governance                           |
| Repo     | https://github.com/MNikks01/agent-platform              |

## Overview

A platform for running AI agents on engineering work, with tenant isolation, an
audit log and human approval underneath. Five agents share one runtime: Deep
Research, Software Engineering, Incident Response, Security Analyst and DevOps.

## Problem

- An agent that reads logs, repositories and clusters needs limits that hold even
  when the model is wrong or a page it reads contains instructions.
- Long runs meet crashed workers, lost queues and expired approvals. Without
  durable state, work is lost or an action happens twice.

## What it is

One TypeScript codebase with three processes: a Next.js web app, a Fastify API
and a worker that runs the agents. PostgreSQL holds all durable state; Redis only
wakes workers. An agent is a list of named steps. The model chooses within a
step, never the workflow.

## Key features

1. **One gate for every tool call** — tool list, input schema, budget, the
   person's current permission, the agent's mode and any approval are checked in
   code before a call runs.
2. **Human approval** — high-risk calls and every change wait for a person.
   Changing a parameter after approval blocks the call.
3. **Four modes per agent** — Restricted, Advisory, Assisted and Controlled, set
   per workspace. No model takes part in the decision.
4. **Runs that survive failures** — in the failure test, a worker was killed with
   40 runs open and all 40 finished after it returned.
5. **Tenant isolation in Postgres** — row-level security under the API's own
   access checks, with an append-only audit log.
6. **Evaluations graded in code** — each agent has its own test cases,
   including hostile content.

## Evidence

- Evaluations with one free model
  (`packages/agents/src/evaluation-results.json`): Security Analyst 8 of 8, Deep
  Research 6 of 6, DevOps 12 of 13, Incident Response 4 of 6, Software Engineering
  3 of 4. Together 33 of 37.
- Load test on one Mac (`docs/load-tests.md`): 200 people reading and 50 runs in
  progress for five minutes, with no failed requests and no lost runs.

## Limits

- No hosted version, and not ready for real users.
- The five agents only read or prepare work. None changes an outside system.
- Software Engineering has not yet run with a real model in its real sandbox.
- The default model has not been evaluated.
- The repository has no license, so do not call it open source.

## Tech stack

TypeScript · Node.js 26 · Next.js 16 · Fastify 5 · PostgreSQL 18 + Drizzle ·
Redis / BullMQ · Vercel AI SDK · OpenTelemetry · Docker.

## Next

A GitHub App for private repositories and pull requests, more real-model
evaluations, then a hosted deployment.

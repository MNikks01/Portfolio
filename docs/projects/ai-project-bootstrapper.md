# AI Project Bootstrapper

> Source of truth for the "AI Project Bootstrapper" entry in the `/building` hub (`BuildingNow.tsx`) + its `/building/[slug]` detail page (`ProjectDetail.tsx`).
> Content layer: `src/content/building.ts`.

| Field    | Value                              |
| -------- | ---------------------------------- |
| Role     | Creator / Architect                |
| Duration | 2026 — Present                     |
| Status   | Prototype (last updated June 2026) |
| Accent   | `#10B981`                          |
| Category | AI app scaffolding                 |

## Overview

A scaffold that is **production-grade and AI-agent-ready out of the box**.
Opinionated AI-app templates come with `CLAUDE.md`, `AGENTS.md`, evals,
observability, guardrails, and MCP config pre-wired, plus CI — so an AI app starts
right instead of accruing the same setup debt every time.

## Problem

`create-next-app` and friends aren't AI-ready or opinionated for AI apps;
v0 / bolt.new / Lovable generate apps but not production scaffolds; Yeoman/Nx are
powerful but not AI-aware and config-heavy.

## Differentiators

1. **Agent-context files baked in** (`CLAUDE.md`, `AGENTS.md`).
2. **Evals + observability + guardrails** pre-wired.
3. **MCP config + CI** out of the box.

## Competitive landscape

create-next-app / framework CLIs (not AI-ready), v0 / bolt.new / Lovable
(consistency, not production scaffold), Yeoman / Nx generators (not AI-aware).

## Strategic note

**Best as a ContextOS feature** — weak standalone monetization, strong as the
on-ramp that wires new projects into the platform from day one.

## Risks

Commoditization of scaffolding. Mitigation: ship as a ContextOS on-ramp rather
than a standalone paid product.

## Role in the platform family

The **on-ramp**. New projects start agent-ready and pre-connected to ContextOS,
Agent Monitoring, and Codebase Intelligence.

## Screenshots Location

`public/projects/ai-project-bootstrapper/` _(to be added — see
[`../portfolio/assets-plan.md`](../portfolio/assets-plan.md))_

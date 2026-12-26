# LokDarpan (लोकदर्पण)

> Source of truth for the LokDarpan entry in the `/building` hub
> (`BuildingNow.tsx`, rendered as the featured flagship card) + its
> `/building/[slug]` detail page (`ProjectDetail.tsx`). Content layer:
> `src/content/building.ts` (slug: `lokdarpan`).

| Field    | Value                                    |
| -------- | ---------------------------------------- |
| Role     | Founder & Architect                      |
| Duration | 2026 — Present                           |
| Status   | Live                                     |
| Accent   | `#F97316`                                |
| Category | Public-finance & governance intelligence |
| Repo     | https://github.com/MNikks01/LokDarpan    |
| Live     | https://lok-darpan-web-ft68.vercel.app   |

## Overview

LokDarpan is a public-finance and governance data platform for India, built entirely on official government records. Today it publishes audit figures cited to the page they came from, government boundaries, and open tenders, all explorable by place.

The goal is one traceable ledger from revenue and budget through tender and expenditure to completed work. Budget, project and spending data are not in it yet; they are added as sources allow.

It is explicitly not an anti-corruption or accusation engine, a legal authority, or a source of allegations. Every figure is traceable to an official source, and every observation is a neutral, factual statement.

## Problem

- Public-finance and infrastructure data in India is scattered across dozens of government portals, in incompatible formats, with no way to trace a rupee from the budget line that allocated it to the completed (or incomplete) work on the ground.
- Many of the records that matter are PDFs or scans, so a figure is hard to find and harder to cite.
- Any tool in this space has to be provably neutral: a mislabeled "anomaly" can read as an accusation, so the platform's credibility depends on discipline most dashboards never have to build.

## What it is

A pnpm monorepo: apps/web (the Next.js site and /api/v1), services/ingestion (collectors for audit reports, tender portals, administrative boundaries and more), services/ocr (Python and Tesseract, for scanned pages), shared packages for money, neutrality, contracts and domain logic, and 48 versioned migrations against Postgres + PostGIS.

Collection runs nightly on GitHub Actions. Raw files are kept in object storage by content hash, so a published figure can always be checked against the bytes it came from. A figure read from a scan is only a candidate until a person reviews it.

## Key features

- **Audit figures cited to the page** — 5,088 published figures from 30 reports by India's national auditor, each linked to the page it came from.
- **Open tenders, collected nightly** — Tenders from 21 government portals, placed on the map where the evidence allows it.
- **Money as bigint paise, never a float** — A national multi-year aggregate exceeds Number.MAX_SAFE_INTEGER; the money package makes silent precision loss structurally impossible.
- **Provenance-enforced rendering** — A <Figure> component cannot render a number without a provenance prop — it's a compile error, not a review note.
- **Neutrality enforced in the type system** — Observation text is typed as ServerText and can only originate from the API; a language gate blocks release on a forbidden-language hit, including Hindi and Marathi vocabulary.
- **Read-only by default** — The site reads the ledger as a database user that cannot write. Only the ingestion pipeline can change it.

## Tech stack

TypeScript · Next.js · PostgreSQL + PostGIS (Neon) · PL/pgSQL · Python · Tesseract OCR · Cloudflare R2 · pnpm workspaces · Vitest · GitHub Actions · Vercel. Apache-2.0 licensed.

## Differentiators

- Every published figure links back to the official document and page it came from.
- Specification-first discipline: binding legal and ethical rules were written before the ingestion code, because a factual error at this scope is a credibility failure, not a bug.
- Neutrality and provenance are enforced by the compiler and a CI language gate, not only by policy.
- About 1,800 automated tests, including integration tests against a real database.

## Status

Live, with 5,088 published figures from 30 national audit reports and nightly collection of open tenders from 21 portals. No budget or spending figures yet. Apache-2.0.

- **Live:** Map explorer, place and document pages, public API, audit figures from 30 reports, and nightly tender collection from 21 portals. 107 government sources are catalogued, 104 of them verified.
- **Next:** More sources as permissions allow, wider geography below district level, and pagination and an OpenAPI document for the API.
- **Later:** Budget, project and expenditure data, consistency checks along the full chain, and a mobile app.

Figures come from LokDarpan's own `.docs/00-overview/current-state.md`, reviewed
17 October 2026. Re-check it before quoting newer numbers.

## Role in the portfolio

The flagship: a standalone, public-interest platform, separate from the AI developer tools. It is the most demanding system I've built, in scope, rigor, and the neutrality and provenance the domain requires.

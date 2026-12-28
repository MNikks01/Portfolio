"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionCard from "./SectionCard";
import { projects, type ProjectStatus } from "@/content/building";
import { openSource } from "@/content/open-source";
import { site } from "@/content/site";

const MotionSectionCard = motion.create(SectionCard);

const statusStyles: Record<ProjectStatus, string> = {
  Live: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  "In progress":
    "border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan light:text-cyan-800",
  Prototype: "border-overlay/15 bg-overlay/5 text-muted",
};

export default function BuildingNow() {
  const featured = projects.find((p) => p.featured);
  const current = projects.filter(
    (p) => !p.featured && p.status !== "Prototype",
  );
  const prototypes = projects.filter((p) => p.status === "Prototype");

  return (
    <section id="now" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-40" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Currently Building"
          title={
            <>
              What I&apos;m <span className="text-gradient">building now</span>
            </>
          }
          description="Led by LokDarpan, my live public-records platform for India. Right now I am building Agent Platform, five engineering agents on one guarded runtime, alongside open-source tools for AI agents. Earlier prototypes are listed below, each with its own repo."
        />

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-overlay/10 bg-overlay/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Active &amp; shipping
        </div>

        {featured && <FeaturedCard project={featured} />}

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {current.map((p) => (
            <BuildCard
              key={p.slug}
              href={`/building/${p.slug}`}
              name={p.name}
              desc={p.tagline}
              label={p.status}
            />
          ))}
          {openSource.slice(0, 2).map((p) => (
            <BuildCard
              key={p.slug}
              href={`${site.social.github.url}/${p.slug}`}
              name={p.slug}
              desc={p.desc}
              label="Open source"
            />
          ))}
        </div>
        <Link
          href="/work#open-source"
          className="mt-6 inline-flex items-center gap-1 text-sm text-soft transition hover:text-ink"
        >
          More open source <ArrowUpRight className="h-4 w-4" />
        </Link>

        <h3 className="mt-16 font-display text-2xl font-semibold text-ink">
          Earlier prototypes
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          AI developer tools and a documentation platform from mid-2026.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {prototypes.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.slug}>
                <Link
                  href={`/building/${p.slug}`}
                  className="flex h-full items-center gap-3 rounded-2xl border border-overlay/10 bg-overlay/[0.03] p-4 transition hover:bg-overlay/[0.06]"
                >
                  <Icon
                    className="h-5 w-5 shrink-0"
                    style={{ color: p.color }}
                  />
                  <span>
                    <span className="block font-display font-semibold text-ink">
                      {p.name}
                    </span>
                    <span className="block text-xs text-muted">
                      {p.category}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function BuildCard({
  href,
  name,
  desc,
  label,
}: {
  href: string;
  name: string;
  desc: string;
  label: string;
}) {
  const external = href.startsWith("http");
  return (
    <SectionCard
      accent="#22D3EE"
      glowClassName="-right-10 -top-10 h-28 w-28 opacity-25 group-hover:opacity-50"
      className="p-0 hover:-translate-y-1"
    >
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="flex h-full flex-col p-6"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-cyan">
          {label}
        </span>
        <h3 className="mt-3 flex items-center gap-1 font-display text-lg font-semibold text-ink">
          {name}
          <ArrowUpRight className="h-4 w-4 shrink-0 text-faint transition group-hover:text-ink" />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
      </Link>
    </SectionCard>
  );
}

function FeaturedCard({ project }: { project: (typeof projects)[number] }) {
  const Icon = project.icon;
  const accent = project.color;

  return (
    <MotionSectionCard
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6 }}
      accent={accent}
      glowClassName="-right-16 -top-16 h-64 w-64 opacity-40 group-hover:opacity-60"
      className="mt-8 p-0 hover:-translate-y-1"
    >
      <Link
        href={`/building/${project.slug}`}
        className="flex h-full flex-col gap-8 p-7 md:flex-row md:items-stretch md:p-9"
      >
        {/* Left: identity */}
        <div className="flex flex-col md:w-1/2">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="grid h-14 w-14 place-items-center rounded-2xl"
              style={{
                background: `${accent}1f`,
                boxShadow: `inset 0 0 0 1px ${accent}55`,
              }}
            >
              <Icon className="h-7 w-7" style={{ color: accent }} />
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{
                borderColor: `${accent}55`,
                background: `${accent}14`,
                color: accent,
              }}
            >
              <Star className="h-3 w-3 fill-current" />
              {project.projectNo}
            </span>
          </div>

          <h3 className="mt-5 flex items-start gap-1.5 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
            {project.name}
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </h3>

          <p className="mt-4 text-pretty leading-relaxed text-soft">
            {project.tagline}
          </p>
          <p className="mt-3 text-pretty italic leading-relaxed text-muted">
            &ldquo;{project.oneLiner}&rdquo;
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] ${statusStyles[project.status]}`}
            >
              {project.status}
            </span>
            <span className="rounded-full border border-overlay/10 bg-overlay/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
              {project.category}
            </span>
          </div>
        </div>

        {/* Right: highlights */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:w-1/2">
          {project.features.slice(0, 4).map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-overlay/10 bg-overlay/[0.03] p-4"
            >
              <h4 className="font-display text-sm font-semibold text-ink">
                {f.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </Link>
    </MotionSectionCard>
  );
}

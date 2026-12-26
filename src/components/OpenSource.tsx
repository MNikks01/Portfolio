"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionCard from "./SectionCard";
import { openSource } from "@/content/open-source";
import { site } from "@/content/site";

const MotionSectionCard = motion.create(SectionCard);

export default function OpenSource() {
  return (
    <section id="open-source" className="section-pad relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Recent Open Source"
          title={
            <>
              Built in <span className="text-gradient">the open</span>
            </>
          }
          description="A selection from the 30+ TypeScript products I published in late 2026. Each has tests, CI and a recorded demo."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {openSource.map((p, i) => (
            <MotionSectionCard
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.06 }}
              accent="#22D3EE"
              glowClassName="-right-10 -top-10 h-28 w-28 opacity-20 group-hover:opacity-40"
              className="p-0 hover:-translate-y-1"
            >
              <a
                href={`${site.social.github.url}/${p.slug}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-full flex-col"
              >
                <picture>
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet={`/projects/${p.slug}.png`}
                  />
                  {/* next/image cannot swap an animated GIF for a still on reduced motion */}
                  <img
                    src={`/projects/${p.slug}.gif`}
                    alt={`Recorded demo of ${p.slug}`}
                    width={900}
                    height={540}
                    loading="lazy"
                    className="h-auto w-full border-b border-overlay/10"
                  />
                </picture>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="flex items-center gap-1 font-display text-lg font-semibold text-ink">
                    {p.slug}
                    <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.desc}
                  </p>
                  <span className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    {p.tech.join(" · ")}
                  </span>
                </div>
              </a>
            </MotionSectionCard>
          ))}
        </div>
      </div>
    </section>
  );
}

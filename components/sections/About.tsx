"use client";

import { ABOUT, SITE } from "@/lib/data";

export default function About() {
  return (
    <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="text-lg leading-relaxed text-ink/90 sm:text-xl">
          {ABOUT.heading}
        </p>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
          {ABOUT.paragraphs.map((p, i) => (
            <p
              key={i}
            >
              {p}
            </p>
          ))}
        </div>
        <a
          href={SITE.resumeUrl}
          download
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition hover:bg-accent/20 hover:shadow-glow"
        >
          Unduh CV
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {ABOUT.facts.map((fact, i) => (
          <div
            key={fact.label}
            className="glass rounded-xl p-4"
          >
            <p className="font-display text-2xl font-semibold text-gradient">
              {fact.value}
            </p>
            <p className="mt-1 eyebrow text-muted">{fact.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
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
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              {p}
            </motion.p>
          ))}
        </div>
        <a
          href={SITE.resumeUrl}
          download
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition hover:bg-accent/20 hover:shadow-glow"
        >
          Download Resume
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {ABOUT.facts.map((fact, i) => (
          <motion.div
            key={fact.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass rounded-xl p-4"
          >
            <p className="font-display text-2xl font-semibold text-gradient">
              {fact.value}
            </p>
            <p className="mt-1 eyebrow text-muted">{fact.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

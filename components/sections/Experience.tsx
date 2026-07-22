"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <div className="relative">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-ion/60 to-transparent sm:left-[9px]" />
      <ol className="space-y-10">
        {EXPERIENCE.map((exp, i) => (
          <motion.li
            key={exp.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative pl-8 sm:pl-10"
          >
            <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-void shadow-glow sm:h-4.5 sm:w-4.5" />
            <p className="eyebrow text-ion">{exp.period}</p>
            <h3 className="mt-1 font-display text-lg font-semibold sm:text-xl">
              {exp.role} <span className="text-muted">· {exp.company}</span>
            </h3>
            <p className="mt-0.5 text-xs text-muted">{exp.location}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">
              {exp.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

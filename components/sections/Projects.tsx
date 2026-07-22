"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github, Maximize2 } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { ProjectItem } from "@/lib/types";
import Modal from "@/components/ui/Modal";

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <motion.button
            key={project.id}
            onClick={() => setSelected(project)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-glass"
          >
            <div className="relative h-48 w-full overflow-hidden sm:h-56">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
              <span className="absolute right-3 top-3 rounded-full bg-void/70 p-2 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <Maximize2 size={16} className="text-accent" />
              </span>
            </div>
            <div className="p-5">
              <p className="eyebrow text-ion">{project.year}</p>
              <h3 className="mt-1 font-display text-lg font-semibold">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-white/5 px-2.5 py-1 text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="project-modal-title">
        {selected && (
          <div>
            <p className="eyebrow text-ion">{selected.year}</p>
            <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              {selected.title}
            </h3>

            <div className="relative mt-5 h-56 w-full overflow-hidden rounded-xl sm:h-80">
              <Image
                src={selected.image}
                alt={`${selected.title} screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 48rem"
                className="object-cover"
              />
            </div>

            {selected.video && (
              <iframe
                src={selected.video}
                title={`${selected.title} Demo`}
                className="mt-4 w-full aspect-video rounded-xl border border-line"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}

            <p className="mt-6 text-sm leading-relaxed text-ink/85 sm:text-base">
              {selected.description}
            </p>

            <div className="mt-5">
              <p className="eyebrow mb-2 text-muted">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-ion px-5 py-2.5 text-sm font-medium text-void transition hover:opacity-90"
                >
                  <ExternalLink size={16} /> Live Site
                </a>
              )}
              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-2.5 text-sm font-medium text-ink/90 transition hover:bg-white/10"
                >
                  <Github size={16} /> Source Code
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

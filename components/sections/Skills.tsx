"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Server, Palette, LucideIcon } from "lucide-react";
import { SKILLS } from "@/lib/data";
import ProgressBar from "@/components/ui/ProgressBar";

const ICON_MAP: Record<string, LucideIcon> = {
  "layout-template": LayoutTemplate,
  server: Server,
  palette: Palette,
};

export default function Skills() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SKILLS.map((group, gi) => {
        const Icon = ICON_MAP[group.icon] ?? LayoutTemplate;
        return (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: gi * 0.12 }}
            className="glass rounded-2xl p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded-lg bg-accent/10 p-2 text-accent">
                <Icon size={18} />
              </span>
              <h3 className="font-display text-lg font-semibold">{group.category}</h3>
            </div>
            <div className="space-y-4">
              {group.skills.map((skill, si) => (
                <ProgressBar
                  key={skill.name}
                  label={skill.name}
                  level={skill.level}
                  delay={si * 0.08}
                />
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Mail,
  Linkedin,
  Github,
  Instagram,
  LucideIcon,
  ArrowUpRight,
} from "lucide-react";
import { CONTACT_LINKS, SITE } from "@/lib/data";

const ICON_MAP: Record<string, LucideIcon> = {
  "message-circle": MessageCircle,
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

export default function Contact() {
  return (
    <div>
      <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
        Have a project in mind or just want to talk shop? My inbox — and my
        WhatsApp — are open. I typically reply within a day.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CONTACT_LINKS.map((link, i) => {
          const Icon = ICON_MAP[link.icon] ?? Mail;
          return (
            <motion.a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="group glass flex items-center justify-between rounded-xl p-4 transition hover:shadow-glow"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-accent/10 p-2.5 text-accent transition group-hover:bg-accent/20">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{link.label}</p>
                  <p className="text-xs text-muted">{link.value}</p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-muted opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
              />
            </motion.a>
          );
        })}
      </div>

      <p className="mt-8 text-xs text-muted">
        Prefer email? Reach me directly at{" "}
        <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">
          {SITE.email}
        </a>
        .
      </p>
    </div>
  );
}

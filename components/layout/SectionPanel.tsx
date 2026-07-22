"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface SectionPanelProps {
  open: boolean;
  title: string;
  eyebrow: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function SectionPanel({
  open,
  title,
  eyebrow,
  onClose,
  children,
}: SectionPanelProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto px-4 pb-16 pt-24 sm:pt-32"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            className="absolute inset-0 -z-10 bg-void/80 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.section
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: "transform, opacity" }}
            className="glass-strong relative w-full max-w-5xl rounded-3xl p-6 shadow-glass sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label="Close panel"
              className="absolute right-5 top-5 z-10 rounded-full bg-white/5 p-2 text-ink/80 transition hover:bg-white/10 hover:text-accent"
            >
              <X size={18} />
            </button>
            <p className="eyebrow text-ion">{eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              {title}
            </h2>
            <div className="mt-8">{children}</div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

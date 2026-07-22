"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import GalaxyClock from "@/components/ui/GalaxyClock";
import { motion } from "framer-motion";
import StarField from "@/components/ui/StarField";
import { SITE } from "@/lib/data";

const ROLES = [
  "Website Developer",
  "Network Engineer",
  "IT Support",
  "IoT Engineer",
];

function useTypingEffect(words: string[], speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 1.6);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function Hero({
  children,
  isPaused = false,
}: {
  children: React.ReactNode;
  isPaused?: boolean;
}) {
  const typed = useTypingEffect(ROLES);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-3 pt-6 sm:pb-4 sm:pt-8"
    >
      {/* Space background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0d1428_0%,_#05070c_65%)]" />
        <StarField paused={isPaused} />
        {/* Nebula glows */}
        <div className="absolute left-1/4 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-ion/20 blur-[100px]" />
        <div className="absolute right-1/4 top-1/2 h-72 w-72 translate-x-1/2 rounded-full bg-accent/20 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_#05070c_100%)]" />
      </div>

      {/* Top label */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="eyebrow shrink-0 text-center text-muted"
      >
        {SITE.location} · Available for projects · Open to work
      </motion.div>

      {/* Center: photo + name — sized by a fixed aspect ratio (recommend 3:4 or 4:5 portrait photos) 
          so enlarging is predictable, no floating motion, image stays still. */}
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-1">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[3/4] h-[48vh] max-h-[420px] w-auto sm:h-[54vh] sm:max-h-[480px] md:h-[60vh] md:max-h-[560px]"
        >
          <GalaxyClock />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="shrink-0 text-center font-display text-2xl font-semibold sm:text-4xl md:text-5xl"
        >
          {SITE.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-6 shrink-0 font-mono text-sm text-[#4be7ff] sm:text-base"
        >
          {typed}
          <span className="animate-pulse-glow">_</span>
        </motion.p>
      </div>

      {/* Nav below photo — sits flush at the bottom of the hero */}
      <div className="w-full shrink-0">{children}</div>
    </section>
  );
}

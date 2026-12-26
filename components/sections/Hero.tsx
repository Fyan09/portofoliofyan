"use client";

import { useEffect, useState } from "react";
import GalaxyClock from "@/components/ui/GalaxyClock";
import StarField from "@/components/ui/StarField";
import { SITE } from "@/lib/data";

const NONE = [""];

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

// Komponen sendiri supaya animasi ketik tidak me-render ulang seluruh Hero
function TypedRole({ paused }: { paused: boolean }) {
  const typed = useTypingEffect(paused ? NONE : ROLES);
  return (
    <p className="h-6 shrink-0 font-mono text-sm text-accent sm:text-base">
      {typed}
      <span className="animate-pulse-glow">_</span>
    </p>
  );
}

export default function Hero({
  children,
  isPaused = false,
}: {
  children: React.ReactNode;
  isPaused?: boolean;
}) {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-3 pt-6 sm:pb-4 sm:pt-8"
    >
      {/* Space background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,_#13254a_0%,_#05070c_70%)]" />
        <StarField />
      </div>

      {/* Top label */}
      <div className="animate-fade glass flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Terbuka untuk kerja, {SITE.location}
      </div>

      {/* Center: photo + name — sized by a fixed aspect ratio (recommend 3:4 or 4:5 portrait photos) 
          so enlarging is predictable, no floating motion, image stays still. */}
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-1">
        <div
          className="relative aspect-[3/4] h-[36vh] max-h-[420px] w-auto sm:h-[42vh] sm:max-h-[480px] md:h-[46vh] md:max-h-[560px]"
        >
          <GalaxyClock />
        </div>

        <h1
          className="shrink-0 text-center font-display text-2xl font-semibold sm:text-4xl md:text-5xl"
        >
          {SITE.name}
        </h1>

        <TypedRole paused={isPaused} />

        <p className="max-w-md shrink-0 text-center text-sm text-muted">{SITE.tagline}</p>
        {/* <a
          href={SITE.resumeUrl}
          download
          className="mt-2 shrink-0 rounded-full bg-accent px-5 py-2 text-sm font-medium text-void transition hover:opacity-90"
        >
          Unduh CV
        </a> */}
      </div>

      {/* Nav below photo — sits flush at the bottom of the hero */}
      <div className="w-full shrink-0">{children}</div>
    </section>
  );
}

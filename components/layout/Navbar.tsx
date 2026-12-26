"use client";

import { NAV_ITEMS } from "@/lib/data";
import { SectionId } from "@/lib/types";
import clsx from "clsx";

interface NavbarProps {
  activePanel: SectionId | null;
  onSelect: (id: SectionId) => void;
}

export default function Navbar({ activePanel, onSelect }: NavbarProps) {
  return (
    <nav
      aria-label="Primary"
      className="glass relative z-30 mx-auto flex w-fit max-w-[92vw] flex-wrap items-center justify-center gap-1 rounded-full px-2 py-2 shadow-glass sm:gap-1.5"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activePanel === item.id || (item.id === "home" && !activePanel);
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            aria-current={isActive ? "page" : undefined}
            className={clsx(
              "relative rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-300 sm:px-4 sm:text-sm",
              isActive ? "text-void" : "text-ink/80 hover:text-accent"
            )}
          >
            {isActive && (
              <span
                className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-ion"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

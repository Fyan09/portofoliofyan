"use client";

import { useCallback, useEffect, useState } from "react";
import { SectionId } from "@/lib/types";

export function usePanelController() {
  const [activePanel, setActivePanel] = useState<SectionId | null>(null);

  const open = useCallback((id: SectionId) => {
    if (id === "home") {
      setActivePanel(null);
      return;
    }
    setActivePanel(id);
  }, []);

  const close = useCallback(() => setActivePanel(null), []);

  const toggle = useCallback((id: SectionId) => {
    setActivePanel((current) => (current === id ? null : id));
  }, []);

  // Lock body scroll while a panel is open
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = activePanel ? "hidden" : original || "auto";
    return () => {
      document.body.style.overflow = original;
    };
  }, [activePanel]);

  // Close on Escape key
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [close]);

  return { activePanel, open, close, toggle };
}

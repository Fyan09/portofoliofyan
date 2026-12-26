"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  labelledBy?: string;
}

export default function Modal({ open, onClose, children, labelledBy }: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          className="animate-fade fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
        >
          <div
            className="absolute inset-0 bg-void/90"
            onClick={onClose}
          />
          <div
            className="animate-rise glass-strong relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 shadow-glass sm:p-8"
          >
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-4 top-4 z-20 rounded-full bg-white/5 p-2 text-ink/80 transition hover:bg-white/10 hover:text-accent"
            >
              <X size={18} />
            </button>
            {children}
          </div>
        </div>,
    document.body
  );
}

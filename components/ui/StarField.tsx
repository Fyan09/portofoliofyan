"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  r: number;
}

interface StarFieldProps {
  /** When true, the animation loop is fully stopped (no rAF, no CPU/GPU work). Use this while a modal/panel covers the canvas. */
  paused?: boolean;
}

/**
 * Lightweight canvas particle starfield.
 * - No external 3D library, keeps bundle small and Lighthouse score high.
 * - Reacts subtly to pointer movement for parallax depth.
 * - Skips animation loop entirely if user prefers reduced motion.
 * - Fully pauses the rAF loop when `paused` is true (e.g. covered by an overlay),
 *   since animating pixels nobody can see just burns battery/CPU for no benefit.
 */
export default function StarField({ paused = false }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let animationId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const canvasEl = canvasRef.current;
      if (!canvasEl) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvasEl.width = width * dpr;
      canvasEl.height = height * dpr;
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      ctx?.scale(dpr, dpr);

      const count = Math.min(140, Math.floor((width * height) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.4 + 0.3,
      }));
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const px = (pointerRef.current.x - 0.5) * 20;
      const py = (pointerRef.current.y - 0.5) * 20;

      for (const s of stars) {
        const offsetX = s.x + px * s.z;
        const offsetY = s.y + py * s.z;
        const twinkle = 0.5 + Math.sin(Date.now() * 0.001 * s.z + s.x) * 0.5;
        ctx.beginPath();
        ctx.arc(offsetX, offsetY, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,238,245,${0.25 + twinkle * 0.5 * s.z})`;
        ctx.fill();
      }
    }

    function loop() {
      draw();
      animationId = requestAnimationFrame(loop);
    }

    function handlePointerMove(e: PointerEvent) {
      pointerRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    if (!prefersReducedMotion && !paused) {
      animationId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationId);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * GalaxyClock
 * Galaksi berputar terus-menerus (CSS animation loop) dengan jam DIGITAL
 * di tengahnya (format HH:MM:SS) yang mengikuti waktu ASLI perangkat
 * pengguna, update tiap detik lewat setInterval + new Date().
 *
 * Dipakai sebagai pengganti <Image src={SITE.photo} .../> di Hero.tsx.
 * Taruh persis di posisi yang sama (di dalam div aspect-[3/4] yang sudah ada).
 */

function useNow() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}

const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export default function GalaxyClock() {
  const now = useNow();

  const pad = (n: number) => String(n).padStart(2, "0");
  const timeStr = now
    ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : "00:00:00";
  const dateStr = now
    ? `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]}`
    : "";

  return (
    <div className="gc-wrap">
      <div className="gc-spin">
      </div>

      <div className="gc-orbit gc-orbit-1">
        <div className="gc-planet p-cyan" />
      </div>
      <div className="gc-orbit gc-orbit-2">
        <div className="gc-planet p-blue" />
      </div>

      <div className="gc-face">
        <div className="gc-time">{timeStr}</div>
        <div className="gc-date">{dateStr}</div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .gc-wrap {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gc-spin {
          position: relative;
          width: 92%;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          overflow: hidden;
          background: radial-gradient(ellipse at 30% 30%, rgba(109,91,255,.45), transparent 55%), radial-gradient(ellipse at 72% 68%, rgba(47,214,255,.35), transparent 55%), #04060f;
          box-shadow: 0 0 60px 10px rgba(70, 160, 255, 0.15);
        }
        @keyframes gc-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .gc-orbit {
          position: absolute;
          inset: 4%;
          border-radius: 50%;
          border: 1px solid rgba(120, 220, 255, 0.12);
          animation: gc-spin linear infinite;
        }
        .gc-orbit-1 { animation-duration: 38s; }
        .gc-orbit-2 { inset: -4%; animation-duration: 65s; animation-direction: reverse; }
        .gc-planet {
          position: absolute;
          top: 50%;
          left: -5px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          box-shadow: 0 0 10px 3px currentColor;
        }
        .p-cyan { background: #4be7ff; color: #4be7ff; }
        .p-blue { background: #5b7bff; color: #5b7bff; top: 10%; left: auto; right: -5px; }

        .gc-face {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          width: 62%;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          background: rgba(3, 10, 20, 0.55);
          border: 2px solid rgba(120, 230, 255, 0.55);
          box-shadow:
            0 0 25px rgba(80, 220, 255, 0.45),
            inset 0 0 25px rgba(80, 220, 255, 0.25);
        }
        .gc-time {
          font-family: var(--font-mono), ui-monospace, Menlo, Consolas, monospace;
          font-size: clamp(16px, 3.2vh, 26px);
          font-weight: 700;
          letter-spacing: 1px;
          color: #d9f7ff;
          text-shadow: 0 0 12px rgba(120, 230, 255, 0.9), 0 0 30px rgba(80, 200, 255, 0.5);
        }
        .gc-date {
          font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
          font-size: clamp(9px, 2vw, 11px);
          letter-spacing: 0.5px;
          color: rgba(180, 230, 255, 0.75);
          text-transform: uppercase;
        }
      ` }} />
    </div>
  );
}
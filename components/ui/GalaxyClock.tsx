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

function useStars(count = 90) {
  const [stars, setStars] = useState<
    {
      id: number;
      top: number;
      left: number;
      size: number;
      delay: number;
    }[]
  >([]);

  useEffect(() => {
    setStars(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        delay: Math.random() * 4,
      }))
    );
  }, [count]);

  return stars;
}

const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export default function GalaxyClock() {
  const now = useNow();
  const stars = useStars(90);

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
        <div className="gc-nebula n1" />
        <div className="gc-nebula n2" />
        <div className="gc-nebula n3" />
        {stars.map((s) => (
          <div
            key={s.id}
            className="gc-star"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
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

      <style>{`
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
          background: radial-gradient(circle at center, #070b16 0%, #010103 72%);
          animation: gc-spin 50s linear infinite;
          box-shadow: 0 0 60px 10px rgba(70, 160, 255, 0.15);
        }
        @keyframes gc-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .gc-nebula {
          position: absolute;
          border-radius: 50%;
          filter: blur(16px);
          opacity: 0.6;
          mix-blend-mode: screen;
        }
        .n1 { width: 70%; height: 40%; top: 14%; left: 8%; background: linear-gradient(120deg,#6d5bff,#2fd6ff); transform: rotate(-20deg); }
        .n2 { width: 55%; height: 30%; bottom: 10%; right: 6%; background: linear-gradient(120deg,#b45bff,#4b8bff); transform: rotate(25deg); }
        .n3 { width: 42%; height: 55%; top: 18%; right: 12%; background: linear-gradient(160deg,#2fe6d0,#3a5bff); transform: rotate(60deg); }
        .gc-star {
          position: absolute;
          background: #fff;
          border-radius: 50%;
          animation: gc-twinkle 3s ease-in-out infinite;
        }
        @keyframes gc-twinkle {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 1; }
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
          backdrop-filter: blur(2px);
        }
        .gc-time {
          font-family: "JetBrains Mono", "Fira Code", ui-monospace, Menlo, Consolas, monospace;
          font-size: clamp(20px, 6vw, 30px);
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
      `}</style>
    </div>
  );
}
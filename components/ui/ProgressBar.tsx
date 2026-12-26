"use client";


interface ProgressBarProps {
  label: string;
  level: number;
  delay?: number;
}

export default function ProgressBar({ label, level, delay = 0 }: ProgressBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-ink/90">{label}</span>
        <span className="font-mono text-xs text-accent">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-ion" style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

"use client";

import { Pizza3D } from "./Scene";

/** Inline ring spinner (uses Tailwind's `animate-spin`). */
export function Spinner({
  className = "",
  size = 22,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={`inline-flex ${className}`}
      style={{ width: size, height: size }}
      role="status"
      aria-label="Loading"
    >
      <svg viewBox="0 0 24 24" className="h-full w-full animate-spin" fill="none">
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="3"
        />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/** Full-screen branded loading overlay with a spinning 3D pizza. */
export function LoadingScreen({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-bg/85 backdrop-blur">
      <div className="flex flex-col items-center gap-5">
        <Pizza3D size={96} />
        <p className="font-display text-sm font-semibold text-muted">{label}</p>
      </div>
    </div>
  );
}

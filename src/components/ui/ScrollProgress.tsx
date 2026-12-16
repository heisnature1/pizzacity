"use client";

import { useEffect, useState } from "react";

/** Slim brand-coloured progress bar that tracks page scroll. */
export function ScrollProgress() {
  const [w, setW] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setW(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
      <div
        className="h-full bg-gradient-to-r from-brand via-cheese to-brand transition-[width] duration-150 ease-out"
        style={{ width: `${w}%` }}
      />
    </div>
  );
}

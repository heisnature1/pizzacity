"use client";

import { PointerEvent, useRef, useState } from "react";

const PEPS = [
  { x: 38, y: 44 },
  { x: 62, y: 40 },
  { x: 50, y: 56 },
  { x: 40, y: 64 },
  { x: 64, y: 60 },
  { x: 50, y: 32 },
  { x: 30, y: 54 },
];

/** A CSS 3D pizza spinning on a turntable — purely decorative. */
export function Pizza3D({
  size = 120,
  spinning = true,
  className = "",
}: {
  size?: number;
  spinning?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`pizza-stage ${className}`}
      style={{ width: size, height: size * 0.72 }}
      aria-hidden="true"
    >
      <div className={`pizza ${spinning ? "pizza-spin" : ""}`}>
        <div className="pizza-crust" />
        <div className="pizza-cheese" />
        {PEPS.map((p, i) => (
          <span
            key={i}
            className="pizza-pep"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          />
        ))}
        <span className="pizza-basil" style={{ left: "47%", top: "48%" }} />
      </div>
    </div>
  );
}

/** Hero visual: a photo sitting in 3D space that tilts toward the cursor,
 *  with floating badges + a spinning pizza at different depths. */
export function HeroScene({ image, alt }: { image: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT({ rx: -py * 9, ry: px * 11 });
  }
  function onLeave() {
    setT({ rx: 0, ry: 0 });
  }

  return (
    <div
      ref={ref}
      className="perspective relative"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        className="preserve-3d relative transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${t.rx}deg) rotateY(${t.ry}deg)` }}
      >
        <div className="hero-photo overflow-hidden rounded-[2rem] border border-line shadow-2xl glow-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={alt}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div
          className="absolute -bottom-6 -left-6 hidden sm:block"
          style={{ transform: "translateZ(70px)" }}
        >
          <div className="rounded-2xl border border-line bg-surface px-4 py-3 shadow-xl animate-float-y">
            <p className="text-xs font-medium text-muted">Order in</p>
            <p className="font-display text-xl font-extrabold">3 taps ⚡</p>
          </div>
        </div>

        <div
          className="absolute -right-4 top-8 hidden sm:block"
          style={{ transform: "translateZ(50px)" }}
        >
          <div
            className="rounded-2xl border border-line bg-brand px-4 py-3 text-white shadow-xl animate-float-y"
            style={{ animationDelay: "1.2s" }}
          >
            <p className="font-display text-base font-extrabold">5-Year Promo</p>
            <p className="text-xs text-white/90">Love in the Box 💛</p>
          </div>
        </div>

        <div
          className="absolute -right-10 -bottom-10 hidden md:block"
          style={{ transform: "translateZ(95px)" }}
        >
          <div className="rounded-full border border-line bg-surface p-3 shadow-xl animate-float-3d">
            <Pizza3D size={96} />
          </div>
        </div>
      </div>
    </div>
  );
}

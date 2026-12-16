"use client";

import {
  CSSProperties,
  PointerEvent,
  ReactNode,
  useRef,
  useState,
} from "react";

/** Pointer-tracked 3D tilt with a moving glare highlight. */
export function TiltCard({
  children,
  className = "",
  max = 9,
  glare = true,
  scale = 1,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setT({
      rx: (0.5 - py) * max * 2,
      ry: (px - 0.5) * max * 2,
      gx: px * 100,
      gy: py * 100,
    });
  }
  function onLeave() {
    setT({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }

  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={
        {
          transform: `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale(${scale})`,
          "--gx": `${t.gx}%`,
          "--gy": `${t.gy}%`,
        } as CSSProperties
      }
    >
      {children}
      {glare && <span className="tilt-glare" />}
    </div>
  );
}

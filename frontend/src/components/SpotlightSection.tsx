"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type Props = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function SpotlightSection({ title, children, className }: Props) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      root.style.setProperty("--sx", `${x}%`);
      root.style.setProperty("--sy", `${y}%`);
    };
    root.addEventListener("pointermove", onMove);
    return () => root.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      ref={rootRef}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/12 bg-white/5 p-8 backdrop-blur-xl",
        className
      )}
      style={
        {
          // @ts-expect-error CSS variables
          "--sx": "30%",
          "--sy": "30%",
        } as React.CSSProperties
      }
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(520px 260px at var(--sx) var(--sy), rgba(255,255,255,0.16), transparent 60%)",
        }}
      />
      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-widest text-white/70">
          MANY MORE
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
          {title}
        </h3>
        <div className="mt-5">{children}</div>
      </div>
    </section>
  );
}


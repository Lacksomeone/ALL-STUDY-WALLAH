"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { ensureGsap } from "@/lib/gsapClient";

type Props = {
  items: string[];
  className?: string;
};

export function Marquee({ items, className }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const track = root.querySelector<HTMLElement>("[data-track]");
    if (!track) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const w = track.scrollWidth / 2;
      gsap.fromTo(
        track,
        { x: 0 },
        { x: -w, duration: 18, ease: "none", repeat: -1 }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  const doubled = [...items, ...items];

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/12 bg-white/5 backdrop-blur-xl",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/50 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/50 to-transparent" />
      <div data-track className="flex w-max items-center gap-3 py-4 pl-6">
        {doubled.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="brutal inline-flex items-center rounded-full bg-amber-200 px-4 py-2 text-xs font-black text-black"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}


"use client";

import { useEffect, useRef } from "react";
import { ensureGsap } from "@/lib/gsapClient";

type Stat = { label: string; value: number; suffix?: string };

const stats: Stat[] = [
  { label: "Students", value: 125000, suffix: "+" },
  { label: "Tests", value: 7800, suffix: "+" },
  { label: "Notes", value: 540, suffix: "+" },
  { label: "Doubts solved", value: 92000, suffix: "+" },
];

export function CountUpStats() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const gsap = ensureGsap();
    const nodes = root.querySelectorAll<HTMLElement>("[data-count]");

    const ctx = gsap.context(() => {
      nodes.forEach((el) => {
        const target = Number(el.dataset.countTarget || "0");
        const suffix = el.dataset.countSuffix || "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 80%" },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.v).toLocaleString("en-IN")}${suffix}`;
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="grid gap-4 md:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-2xl border border-white/12 bg-white/5 p-5 backdrop-blur-xl"
        >
          <p className="text-xs font-semibold tracking-widest text-white/60">
            {s.label.toUpperCase()}
          </p>
          <p
            data-count
            data-count-target={s.value}
            data-count-suffix={s.suffix || ""}
            className="mt-2 text-2xl font-semibold text-white"
          >
            0{s.suffix || ""}
          </p>
        </div>
      ))}
    </div>
  );
}


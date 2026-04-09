"use client";

import { useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/cn";
import { ensureGsap, ScrollTrigger } from "@/lib/gsapClient";

type Props = {
  text: string;
  className?: string;
  wordsClassName?: string;
};

export function TextReveal({ text, className, wordsClassName }: Props) {
  const rootRef = useRef<HTMLParagraphElement | null>(null);
  const words = useMemo(() => text.split(/\s+/g).filter(Boolean), [text]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const gsap = ensureGsap();
    const targets = root.querySelectorAll<HTMLElement>("[data-reveal-word]");

    gsap.set(targets, { opacity: 0, y: 14, filter: "blur(8px)" });

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.035,
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      });
    }, root);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [text]);

  return (
    <p ref={rootRef} className={cn("leading-relaxed", className)}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          data-reveal-word
          className={cn("inline-block will-change-transform", wordsClassName)}
        >
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}


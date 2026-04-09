"use client";

import { useEffect, useRef } from "react";
import { ensureGsap } from "@/lib/gsapClient";

const cards = [
  { title: "Live classes", desc: "Crisp + fast. Like PW batches." },
  { title: "Doubt support", desc: "Ask anytime, get answers." },
  { title: "Daily practice", desc: "Quizzes + PYQs + notes." },
  { title: "Weekly tests", desc: "Track improvement." },
  { title: "Mentorship", desc: "Guidance to score higher." },
];

export function HorizontalScrollCards() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const track = root.querySelector<HTMLElement>("[data-h-track]");
    if (!track) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      const amount = () => -(track.scrollWidth - root.clientWidth);
      gsap.to(track, {
        x: amount,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden rounded-3xl">
      <div className="neumorph rounded-3xl p-6">
        <p className="text-xs font-semibold tracking-widest text-white/70">
          SCROLL TRIGGERED (HORIZONTAL)
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          Scroll to slide cards
        </h3>
      </div>
      <div className="mt-5 overflow-hidden">
        <div data-h-track className="flex gap-4 pb-2 will-change-transform">
          {cards.map((c) => (
            <article
              key={c.title}
              className="brutal min-w-[280px] rounded-2xl bg-white p-5 text-black md:min-w-[340px]"
            >
              <h4 className="text-lg font-black">{c.title}</h4>
              <p className="mt-2 text-sm font-semibold text-black/70">{c.desc}</p>
              <div className="mt-4 rounded-xl bg-amber-200 px-4 py-3 text-xs font-black">
                PW-style motion + brutal cards
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


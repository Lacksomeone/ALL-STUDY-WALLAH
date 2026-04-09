"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { ensureGsap } from "@/lib/gsapClient";

type Props = {
  className?: string;
};

export function ParallaxHero({ className }: Props) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const gsap = ensureGsap();
    const blobs = root.querySelectorAll<HTMLElement>("[data-blob]");

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      root.style.setProperty("--mx", String(x));
      root.style.setProperty("--my", String(y));
    };

    root.addEventListener("pointermove", onMove);

    const ctx = gsap.context(() => {
      gsap.to(blobs, {
        yPercent: (i) => (i % 2 ? -18 : 18),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => {
      root.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/15 bg-black/30 p-8 shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl",
        className
      )}
      style={{
        // @ts-expect-error CSS variables
        "--mx": 0,
        "--my": 0,
      }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          data-blob
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-500/35 blur-3xl"
          style={{
            transform:
              "translate(calc(var(--mx) * 18px), calc(var(--my) * 18px))",
          }}
        />
        <div
          data-blob
          className="absolute -bottom-28 -right-28 h-96 w-96 rounded-full bg-cyan-400/30 blur-3xl"
          style={{
            transform:
              "translate(calc(var(--mx) * -22px), calc(var(--my) * -22px))",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_0%,rgba(255,255,255,0.10),transparent_70%)]" />
      </div>

      <div className="relative z-10 grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85"
          >
            <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_24px_rgba(190,242,100,0.75)]" />
            CBSE + PW inspired UI — animations on scroll
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="text-balance text-4xl font-semibold tracking-tight text-white md:text-5xl"
          >
            All Study Wallah
            <span className="block text-white/70">Learn smarter. Score higher.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl text-pretty text-base leading-7 text-white/70"
          >
            A PW-style study platform clone with glassmorphism, neumorphism, brutal
            cards, parallax, and scroll-triggered text reveals—powered by Firebase.
          </motion.p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#courses"
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black shadow-[0_10px_35px_rgba(255,255,255,0.15)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_55px_rgba(255,255,255,0.18)]"
            >
              Explore Courses
            </a>
            <a
              href="#demo"
              className="rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white/85 backdrop-blur transition hover:bg-white/10"
            >
              See Animations
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xl">
              <p className="text-xs font-semibold tracking-wide text-white/70">
                GLASSMORPH
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Premium dashboard feel
              </p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Blur + translucent layers + soft highlights.
              </p>
            </div>
            <div className="neumorph rounded-2xl p-5">
              <p className="text-xs font-semibold tracking-wide text-white/70">
                NEUMORPH
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Soft elevated surfaces
              </p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Subtle shadow pairs for depth.
              </p>
            </div>
            <div className="brutal rounded-2xl bg-amber-200 p-5 text-black sm:col-span-2">
              <p className="text-xs font-black tracking-widest">BRUTALISM</p>
              <p className="mt-2 text-xl font-black">Bold, loud, simple.</p>
              <p className="mt-2 text-sm font-semibold">
                Thick borders + offset shadows + high contrast.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


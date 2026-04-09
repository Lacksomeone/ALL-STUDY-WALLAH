"use client";

import { useEffect, useRef } from "react";
import { ensureGsap } from "@/lib/gsapClient";

const courses = [
  { title: "Class 10 — Science", tag: "Top picks", color: "bg-violet-200" },
  { title: "Class 10 — Maths", tag: "New", color: "bg-cyan-200" },
  { title: "Class 9 — Foundation", tag: "Batch", color: "bg-lime-200" },
  { title: "Boards Crash Course", tag: "Fast", color: "bg-amber-200" },
  { title: "Notes + PYQs", tag: "Free", color: "bg-pink-200" },
  { title: "Doubt Solving", tag: "Live", color: "bg-orange-200" },
];

export function CourseGrid() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const gsap = ensureGsap();
    const cards = root.querySelectorAll<HTMLElement>("[data-course-card]");

    gsap.set(cards, { opacity: 0, y: 18, rotateX: 10, transformOrigin: "50% 100%" });
    const ctx = gsap.context(() => {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: root,
          start: "top 75%",
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="grid gap-4 md:grid-cols-3">
      {courses.map((c) => (
        <article
          key={c.title}
          data-course-card
          className="brutal group rounded-2xl bg-white p-5 text-black"
        >
          <div className="flex items-center justify-between gap-3">
            <span className={`rounded-full px-3 py-1 text-xs font-black ${c.color}`}>
              {c.tag}
            </span>
            <span className="text-xs font-black tracking-widest text-black/60">
              CBSE
            </span>
          </div>
          <h3 className="mt-4 text-lg font-black leading-snug">{c.title}</h3>
          <p className="mt-2 text-sm font-semibold text-black/70">
            Lectures, notes, quizzes, and weekly tests—PW-like learning flow.
          </p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs font-black text-black/60">Starts soon</span>
            <a
              href="#lead"
              className="rounded-full border-2 border-black bg-amber-200 px-4 py-2 text-xs font-black transition group-hover:-translate-y-0.5"
            >
              Join
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}


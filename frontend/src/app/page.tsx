import { ParallaxHero } from "@/components/ParallaxHero";
import { TextReveal } from "@/components/TextReveal";
import { CourseGrid } from "@/components/CourseGrid";
import { LeadForm } from "@/components/LeadForm";
import { AuthControls } from "@/components/AuthControls";
import { Marquee } from "@/components/Marquee";
import { SpotlightSection } from "@/components/SpotlightSection";
import { HorizontalScrollCards } from "@/components/HorizontalScrollCards";
import { CountUpStats } from "@/components/CountUpStats";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_0%,rgba(168,85,247,0.22),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_90%_30%,rgba(34,211,238,0.18),transparent_60%)]" />
        <div className="absolute inset-0 noise opacity-[0.22]" />
      </div>

      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-3">
          <span className="brutal inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-200 text-base font-black text-black">
            ASW
          </span>
          <span className="text-sm font-semibold tracking-tight text-white/90">
            All Study Wallah
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-white/70 md:flex">
          <a className="hover:text-white" href="/videos">
            Videos
          </a>
          <a className="hover:text-white" href="#courses">
            Courses
          </a>
          <a className="hover:text-white" href="#demo">
            Animations
          </a>
          <a className="hover:text-white" href="#lead">
            Contact
          </a>
        </nav>
        <AuthControls />
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20">
        <ParallaxHero className="mt-2" />

        <div className="mt-8">
          <Marquee
            items={[
              "Glassmorphism",
              "Neumorphism",
              "Brutalism",
              "Parallax",
              "Text reveal",
              "ScrollTrigger",
              "PW-style motion",
            ]}
          />
        </div>

        <section id="courses" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Courses & Batches
            </h2>
            <p className="max-w-xl text-sm leading-6 text-white/65">
              Brutal cards + scroll-trigger entrance (GSAP ScrollTrigger).
            </p>
          </div>
          <div className="mt-6">
            <CourseGrid />
          </div>
        </section>

        <section id="demo" className="mt-16 grid gap-6 md:grid-cols-5 md:items-start">
          <div className="md:col-span-3">
            <div className="rounded-3xl border border-white/12 bg-white/5 p-7 backdrop-blur-xl">
              <p className="text-xs font-semibold tracking-widest text-white/70">
                TEXT REVEAL ON SCROLL
              </p>
              <TextReveal
                className="mt-4 text-lg text-white/85 md:text-xl"
                wordsClassName="pr-[2px]"
                text="This section reveals text as you scroll. It’s the same kind of scroll-trigger animation feel used in PW-style landing pages—smooth, premium, and readable."
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="neumorph rounded-3xl p-7">
              <p className="text-xs font-semibold tracking-widest text-white/70">
                NEUMORPH PANEL
              </p>
              <p className="mt-3 text-sm leading-6 text-white/65">
                Soft surfaces + paired shadows. Great for stats, pricing, or app UI.
              </p>
              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold text-white/70">Weekly tests</p>
                  <p className="mt-1 text-lg font-semibold text-white">Auto-evaluated</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs font-semibold text-white/70">Notes + PYQs</p>
                  <p className="mt-1 text-lg font-semibold text-white">Always available</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SpotlightSection title="Cursor spotlight + count-up stats">
            <CountUpStats />
          </SpotlightSection>
        </section>

        <section className="mt-16">
          <HorizontalScrollCards />
        </section>

        <section id="lead" className="mt-16">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-xl">
            <div className="grid gap-6 md:grid-cols-2 md:items-start">
              <div>
                <p className="text-xs font-semibold tracking-widest text-white/70">
                  FIREBASE CONNECTED
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                  Get a free callback
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  This form posts to your backend API, which stores leads in Firebase
                  Firestore (`leads` collection).
                </p>
              </div>
              <LeadForm />
            </div>
          </div>
        </section>

        <footer className="mt-14 pb-6 text-center text-xs text-white/45">
          Built for CBSE learners — All Study Wallah (PW-inspired clone)
        </footer>
      </main>
    </div>
  );
}

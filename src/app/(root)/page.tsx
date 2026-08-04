import Link from "next/link";
import type { Metadata } from "next";
import { gamesConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Cognitive Minds — Cognitive Games",
  description:
    "Train Switch, Grid, Digit, Motion, Inductive & Deductive challenges free online.",
};

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

const badge: Record<string, string> = {
  "switch-challenge": "Cognitive Flexibility",
  "digit-challenge": "Numerical Reasoning",
  "motion-challenge": "Pattern Tracking",
  "deductive-challenge": "Logical Reasoning",
  "inductive-challenge": "Abstract Reasoning",
  "grid-challenge": "Spatial Awareness",
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden font-body text-white">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed inset-0 h-full w-full object-cover"
        poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>
      {/* Dark navy tint for readability */}
      <div className="fixed inset-0 bg-[hsl(201,100%,13%)]/70 backdrop-blur-[2px]" />

      {/* Liquid glass nav */}
      <header className="sticky top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-6xl rounded-2xl">
        <nav className="liquid-glass flex h-14 items-center justify-between rounded-2xl px-5 text-white animate-fade-rise">
          <Link href="/" className="font-display text-2xl leading-none tracking-tight">
            Cognitive Minds
          </Link>
          <div className="hidden gap-6 text-sm font-medium text-white/80 md:flex">
            {gamesConfig.map((g) => (
              <Link
                key={g.slug}
                href={`/play/${g.slug}`}
                className="transition-colors hover:text-white"
              >
                {g.name.replace(" Challenge", "")}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 text-center md:pt-36">
        <p className="animate-fade-rise mb-4 text-xs font-medium uppercase tracking-[0.3em] text-white/60">
          Cognitive Training Dashboard
        </p>
        <h1 className="animate-fade-rise-delay font-display text-5xl leading-[1.05] text-white md:text-7xl">
          See your mind.
          <br />
          <span className="italic text-white/90">Shape your edge.</span>
        </h1>
        <p className="animate-fade-rise-delay-2 mt-6 max-w-xl text-base text-white/70 md:text-lg">
          Six cognitive challenges backed by real placement-test patterns.
          Train flexibility, reasoning, memory, and spatial awareness —
          free, in your browser.
        </p>
        <div className="animate-fade-rise-delay-3 mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`/play/switch-challenge`}
            className="liquid-glass rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Start training
          </Link>
          <Link
            href="#games"
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-white/40 hover:text-white"
          >
            Browse games
          </Link>
        </div>
      </section>

      {/* Games grid */}
      <section
        id="games"
        className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28"
      >
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">
              The Six
            </p>
            <h2 className="mt-2 font-display text-3xl text-white md:text-4xl">
              Cognitive Challenges
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gamesConfig.map((g, i) => (
            <Link
              key={g.slug}
              href={`/play/${g.slug}`}
              className="liquid-glass group animate-fade-rise rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${0.1 + i * 0.08}s` }}
            >
              <div className="mb-5 inline-flex rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-wider text-white/70">
                {badge[g.slug] ?? "Cognitive"}
              </div>
              <h3 className="font-display text-2xl text-white">
                {g.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {g.description.split(".")[0]}.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition group-hover:text-white">
                Play
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition group-hover:translate-x-0.5">
                  <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs text-white/40">
        <p>&copy; {new Date().getFullYear()} Cognitive Minds. Built for sharper minds.</p>
      </footer>
    </div>
  );
}

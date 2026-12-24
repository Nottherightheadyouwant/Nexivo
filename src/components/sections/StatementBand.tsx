"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const WORDS = [
  "No",
  "middlemen.",
  "No",
  "slow",
  "templates.",
  "Just",
  "fast",
  "sites",
  "and",
  "real",
  "growth",
  "—",
  "built",
  "1:1",
  "by",
  "founders",
  "in",
  "India",
  "&",
  "UK.",
];

const ACCENT_WORDS = new Set(["1:1", "India", "UK."]);

type Pillar = {
  id: string;
  label: string;
  tag: string;
  headline: string;
  payoff: string;
  activeClass: string;
  shadowClass: string;
  accentDot: string;
};

const PILLARS: Pillar[] = [
  {
    id: "websites",
    label: "Websites",
    tag: "Development",
    headline: "Fast-loading websites built to bring more calls and enquiries.",
    payoff:
      "Business sites, e-commerce stores, and redesigns built mobile-first — delivered in 10–21 days. Start with a ₹999 token.",
    activeClass: "bg-accent text-bg border-bg",
    shadowClass: "shadow-[5px_5px_0_#070709]",
    accentDot: "bg-accent",
  },
  {
    id: "seo",
    label: "SEO & Maps",
    tag: "Search & Local",
    headline: "Show up first when nearby buyers search what you sell.",
    payoff:
      "Local Google Maps ranking and national search visibility wired directly into your website structure.",
    activeClass: "bg-accent-sky text-fg border-bg",
    shadowClass: "shadow-[5px_5px_0_#070709]",
    accentDot: "bg-accent-sky",
  },
  {
    id: "ads",
    label: "Paid Ads",
    tag: "Google & Meta",
    headline: "Campaigns built for qualified enquiries — not vanity clicks.",
    payoff:
      "Google & Meta ad campaigns paired with sharp landing pages and conversion strategy.",
    activeClass: "bg-spark text-bg border-bg",
    shadowClass: "shadow-[5px_5px_0_#070709]",
    accentDot: "bg-spark",
  },
  {
    id: "content",
    label: "Reels & Content",
    tag: "Social & Copy",
    headline: "A feed and brand voice people actually stop scrolling for.",
    payoff:
      "Instagram reels, grid management, high-converting copywriting, and campaign banners under one roof.",
    activeClass: "bg-bg text-fg border-bg",
    shadowClass: "shadow-[5px_5px_0_#5FDBAE]",
    accentDot: "bg-fg",
  },
];

export function StatementBand() {
  const ref = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);

    if (prefersReducedMotion()) {
      return () => io.disconnect();
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stmt-word",
        { opacity: 0.85, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "center 55%",
            scrub: 0.35,
          },
        }
      );

      gsap.fromTo(
        ".stmt-pill-left",
        { x: -20, rotation: -5 },
        {
          x: 10,
          rotation: -2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        ".stmt-pill-right",
        { x: 20, rotation: 5 },
        {
          x: -10,
          rotation: 2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  // Gentle auto-cycle while visible (pauses on hover/tap/reduced motion)
  useEffect(() => {
    if (!inView || paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PILLARS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [inView, paused]);

  const active = PILLARS[activeIdx] ?? PILLARS[0];

  return (
    <section
      ref={ref}
      aria-label="Studio approach"
      className="relative -mt-6 overflow-x-clip bg-fg py-16 text-bg md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        {/* Drifting top pills — updated to India · UK */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="stmt-pill-left inline-flex items-center gap-2 rounded-full border-2 border-bg bg-spark px-4 py-1.5 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase shadow-[4px_4px_0_#070709]">
            Direct 1:1 Studio
          </span>
          <span className="stmt-pill-right inline-flex items-center gap-2 rounded-full border-2 border-bg bg-accent-sky px-4 py-1.5 font-mono text-[12px] font-bold tracking-[0.08em] text-fg uppercase shadow-[4px_4px_0_#070709]">
            India · UK
          </span>
        </div>

        {/* #1 — Concise high-impact scroll manifesto */}
        <p className="max-w-[20ch] font-display text-[clamp(1.9rem,4.7vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.04em] sm:max-w-none">
          {WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className={`stmt-word inline-block will-change-transform ${
                ACCENT_WORDS.has(word)
                  ? "underline decoration-accent decoration-[5px] underline-offset-[6px]"
                  : ""
              }`}
            >
              {word}
            </span>
          )).flatMap((node, idx) => (idx === 0 ? [node] : [" ", node]))}
        </p>

        {/* #4 — Interactive kinetic capability chips + live payoff stage */}
        <div
          className="mt-12 border-t-2 border-bg/12 pt-8 md:mt-14 md:pt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            role="tablist"
            aria-label="Explore what Nexivo delivers"
            className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3"
          >
            {PILLARS.map((pillar, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    setActiveIdx(idx);
                    setPaused(true);
                  }}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border-2 px-4 py-2.5 font-mono text-[12px] font-bold tracking-[0.07em] uppercase transition-[transform,background-color,color,box-shadow] duration-200 sm:px-5 sm:text-[12px] ${
                    selected
                      ? `-translate-y-0.5 ${pillar.activeClass} ${pillar.shadowClass}`
                      : "border-bg/20 bg-transparent text-bg/75 hover:border-bg hover:text-bg"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      selected ? "bg-current" : pillar.accentDot
                    }`}
                  />
                  {pillar.label}
                </button>
              );
            })}
          </div>

          {/* Swapping payoff card */}
          <div
            role="tabpanel"
            key={active.id}
            className="mt-6 flex flex-col justify-between gap-6 rounded-[20px] border-2 border-bg bg-bg p-5 text-fg shadow-[5px_5px_0_#3D5AFF] sm:rounded-[22px] sm:p-6 sm:shadow-[8px_8px_0_#3D5AFF] md:flex-row md:items-center md:p-8"
          >
            <div className="max-w-[60ch]">
              <div className="flex items-center gap-2.5 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
                <span className={`h-2 w-2 rounded-full ${active.accentDot}`} aria-hidden="true" />
                <span>{active.tag}</span>
                <span className="text-fg-subtle tabular-nums">
                  0{activeIdx + 1} / 0{PILLARS.length}
                </span>
              </div>
              <p className="mt-3 font-display text-[clamp(1.35rem,2.7vw,2rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-fg">
                {active.headline}
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.58] text-fg-muted md:text-[15px]">
                {active.payoff}
              </p>
            </div>

            <Link
              href="/#services"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase transition-colors hover:bg-fg"
            >
              See all services
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

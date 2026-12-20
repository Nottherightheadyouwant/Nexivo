"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const WORDS = [
  "No",
  "account",
  "managers.",
  "No",
  "bloated",
  "templates.",
  "You",
  "work",
  "1:1",
  "with",
  "the",
  "founders",
  "on",
  "a",
  "fast",
  "site",
  "built",
  "to",
  "convert",
  "—",
  "from",
  "₹7,000,",
  "live",
  "in",
  "10–21",
  "days.",
];

const ACCENT_WORDS = new Set(["1:1", "founders", "convert", "₹7,000,", "10–21", "days."]);

export function StatementBand() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stmt-word",
        { opacity: 0.16, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            end: "bottom 58%",
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        ".stmt-pill-left",
        { x: -24, rotation: -6 },
        {
          x: 12,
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
        { x: 24, rotation: 6 },
        {
          x: -12,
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

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Studio approach"
      className="relative -mt-6 overflow-x-clip bg-fg py-24 text-bg md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="stmt-pill-left inline-flex items-center gap-2 rounded-full border-2 border-bg bg-accent px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.08em] text-bg uppercase shadow-[4px_4px_0_#121210]">
            Direct 1:1 Studio
          </span>
          <span className="stmt-pill-right inline-flex items-center gap-2 rounded-full border-2 border-bg bg-bg px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.08em] text-accent-sky uppercase shadow-[4px_4px_0_#5FDBAE]">
            Ahmedabad · India
          </span>
        </div>

        <p className="font-display text-[clamp(2rem,5.4vw,4.35rem)] font-extrabold leading-[1.06] tracking-[-0.04em]">
          {WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className={`stmt-word mr-[0.26em] inline-block will-change-transform ${ACCENT_WORDS.has(word)
                ? "underline decoration-accent decoration-[5px] underline-offset-[6px]"
                : ""
                }`}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

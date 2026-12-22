"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { WORK } from "@/content";
import { prefersReducedMotion } from "@/lib/gsap";
import { Reveal } from "@/components/motion/Reveal";

const CARD_THEMES = [
  {
    bg: "bg-surface border-accent/55",
    badge: "bg-accent text-bg",
    glow: "from-accent/25 via-accent-sky/20 to-transparent",
    placeholderText: "text-accent",
  },
  {
    bg: "bg-accent-sky border-fg/20 text-fg",
    badge: "bg-fg text-bg",
    glow: "from-fg/20 via-accent/15 to-transparent",
    placeholderText: "text-fg",
  },
  {
    bg: "bg-fg text-bg border-bg/15",
    badge: "bg-spark text-bg",
    glow: "from-spark/25 via-transparent to-transparent",
    placeholderText: "text-bg",
  },
] as const;

type Project = (typeof WORK)[number];

function WorkCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const [tapped, setTapped] = useState(false);
  const theme = CARD_THEMES[index % CARD_THEMES.length];
  const isLight = index === 2;

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const onPointerLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = "";
  };

  const cardInner = (
    <article
      ref={cardRef}
      data-cursor={project.liveUrl ? "VISIT" : "VIEW"}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={() => {
        if (!project.liveUrl) setTapped((prev) => !prev);
      }}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform md:p-6 ${theme.bg}`}
    >
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border ${isLight ? "border-bg/15 bg-bg/[0.06]" : "border-fg/12 bg-bg/60"
          }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} website screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow}`}
            />
            <span
              className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11.5px] font-bold tracking-[0.07em] uppercase ${isLight
                ? "bg-bg/10 text-bg/75"
                : "border border-fg/15 bg-bg/80 text-fg-muted"
                }`}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Case study 0{index + 1}
            </span>
            <p
              className={`relative mt-4 font-display text-2xl font-extrabold leading-[0.98] tracking-[-0.04em] uppercase md:text-[26px] ${theme.placeholderText}`}
            >
              {project.name}
            </p>
          </div>
        )}

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-bg/90 px-4 py-2.5 font-mono text-[11.5px] font-bold tracking-[0.08em] text-fg uppercase backdrop-blur-md transition-transform duration-300 ${tapped
            ? "translate-y-0"
            : "translate-y-full group-hover:translate-y-0"
            }`}
        >
          <span>{project.category}</span>
          <span className="text-accent">0{index + 1} / 03</span>
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span
              className={`rounded-full px-3 py-1 font-mono text-[11.5px] font-bold tracking-[0.07em] uppercase ${theme.badge}`}
            >
              {project.category}
            </span>
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-300 group-hover:rotate-12 ${isLight
                ? "border-bg/20 bg-bg text-fg"
                : "border-fg/20 bg-bg/60 text-fg group-hover:border-accent group-hover:bg-accent group-hover:text-bg"
                }`}
              aria-hidden="true"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <h3 className="mt-4 font-display text-[22px] font-extrabold leading-[1.06] tracking-[-0.03em] uppercase md:text-[25px]">
            {project.name}
          </h3>
          <p
            className={`mt-2 text-[14px] leading-[1.55] md:text-[15px] ${isLight ? "text-bg/75" : index === 1 ? "text-fg/85" : "text-fg-muted"
              }`}
          >
            {project.summary}
          </p>
        </div>

        <p
          className={`border-t pt-3 font-mono text-[12px] tracking-[0.06em] uppercase ${isLight
            ? "border-bg/15 text-bg/60"
            : index === 1
              ? "border-fg/20 text-fg/75"
              : "border-fg/12 text-fg-subtle"
            }`}
        >
          {project.liveUrl ? "Open live project ↗" : "Private client project"}
        </p>
      </div>
    </article>
  );

  if (project.liveUrl) {
    return (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        {cardInner}
      </a>
    );
  }

  return cardInner;
}

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-x-clip border-t border-line bg-bg py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-sky/40 bg-accent-sky/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-cobalt-text uppercase">
              05 / Selected Work
            </span>
            <h2
              id="work-heading"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
            >
              Real builds.{" "}
              <span className="text-accent">Zero fluff.</span>
            </h2>
          </Reveal>

          <p className="max-w-[36ch] font-mono text-[12px] leading-[1.6] text-fg-muted">
            Three client projects across videography, retail
            inventory, and studio bookings. Two are public; the stock ledger is private.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
          {WORK.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08} className="h-full">
              <WorkCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

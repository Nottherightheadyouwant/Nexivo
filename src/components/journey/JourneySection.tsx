"use client";

import { useEffect, useRef, useState } from "react";
import { JOURNEY } from "@/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import {
  JourneyVisual,
  type JourneyStepId,
} from "@/components/journey/JourneyVisuals";

const MOOD_GLOWS = [
  "radial-gradient(65% 60% at 70% 45%, rgba(95,219,174,0.24), transparent 72%)",
  "radial-gradient(65% 60% at 65% 50%, rgba(61,90,255,0.28), transparent 72%)",
  "radial-gradient(65% 60% at 70% 40%, rgba(255,107,74,0.2), transparent 74%)",
  "radial-gradient(65% 60% at 60% 50%, rgba(95,219,174,0.26), transparent 72%)",
  "radial-gradient(65% 60% at 72% 48%, rgba(61,90,255,0.3), transparent 72%)",
  "radial-gradient(65% 60% at 68% 45%, rgba(95,219,174,0.32), transparent 72%)",
];

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const desktopRailRef = useRef<HTMLDivElement>(null);
  const desktopBarRef = useRef<HTMLDivElement>(null);
  const mobileTimelineRef = useRef<HTMLDivElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);

  const steps = JOURNEY.steps;
  const activeStep = steps[activeIndex] ?? steps[0];

  // Pause animated stage loops whenever Journey is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    // Desktop: the stage sticks with CSS (see .journey-track in globals.css) and this only reads progress.
    // The track's height is in the page from the first paint, so links to sections below land correctly.
    mm.add("(min-width: 1024px) and (min-height: 600px)", () => {
      const pinEl = desktopPinRef.current;
      if (!pinEl) return;

      const totalSteps = steps.length;
      const st = ScrollTrigger.create({
        trigger: pinEl,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = self.progress;
          if (desktopRailRef.current) {
            desktopRailRef.current.style.transform = `scaleY(${Math.max(0.04, p)})`;
          }
          if (desktopBarRef.current) {
            desktopBarRef.current.style.transform = `scaleX(${Math.max(0.05, p)})`;
          }
          const idx = Math.min(totalSteps - 1, Math.floor(p * totalSteps));
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });

      return () => st.kill();
    });

    // Mobile (< 1024px): unpinned vertical timeline
    mm.add("(max-width: 1023px)", () => {
      const timeline = mobileTimelineRef.current;
      if (!timeline) return;

      const st = ScrollTrigger.create({
        trigger: timeline,
        start: "top 68%",
        end: "bottom 65%",
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          if (mobileRailRef.current) {
            mobileRailRef.current.style.transform = `scaleY(${Math.max(0.04, p)})`;
          }
          if (mobileBarRef.current) {
            mobileBarRef.current.style.transform = `scaleX(${Math.max(0.05, p)})`;
          }
        },
      });

      const cards = timeline.querySelectorAll<HTMLElement>("[data-mobile-step]");
      const stepObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number((entry.target as HTMLElement).dataset.mobileStep);
              if (!Number.isNaN(idx)) setActiveIndex(idx);
            }
          });
        },
        { rootMargin: "-32% 0px -45% 0px", threshold: 0.1 }
      );
      cards.forEach((card) => stepObserver.observe(card));

      return () => {
        st.kill();
        stepObserver.disconnect();
      };
    });

    return () => mm.revert();
  }, [steps.length]);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    const pinEl = desktopPinRef.current;
    if (!pinEl || prefersReducedMotion()) return;
    const { ScrollTrigger } = getGsap();
    const st = ScrollTrigger.getAll().find((t) => t.trigger === pinEl);
    if (!st) return;
    const scrollTarget = st.start + (st.end - st.start) * ((idx + 0.15) / steps.length);
    window.scrollTo({ top: scrollTarget, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="relative overflow-x-clip border-t border-line bg-bg"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-16 md:px-8 md:pb-10 md:pt-20 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
              The Journey
            </span>
            <h2
              id="journey-heading"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.25rem,5.2vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
            >
              From first chat to{" "}
              <span className="text-cobalt-text">live growth.</span>
            </h2>
          </div>

          <div className="inline-flex w-fit shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-line-strong bg-surface px-4 py-2 font-mono text-[12px] font-semibold tracking-[0.06em] text-fg uppercase tabular-nums">
            <span className="dot-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {JOURNEY.deliveryWindow.label}
          </div>
        </div>
      </div>

      {/* DESKTOP (>= 1024px): Pinned interactive stage */}
      <div
        ref={desktopPinRef}
        className="journey-track relative hidden border-t border-line/70 lg:block"
      >
      <div className="journey-stage relative flex min-h-[560px] items-center overflow-hidden">
        {/* Dynamic chapter mood glow */}
        <div
          aria-hidden="true"
          style={{ background: MOOD_GLOWS[activeIndex] }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        />

        {/* Giant background watermark step number */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 bottom-[-4%] select-none font-display text-[clamp(14rem,28vw,25rem)] font-extrabold leading-none tracking-[-0.06em] text-fg/[0.035] tabular-nums"
        >
          {activeStep.index}
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-12 items-center gap-8 px-8 pb-6 pt-20 xl:gap-10 xl:px-12">
          {/* Left column: Glowing path + punchy interactive stops */}
          <div className="relative col-span-6 pl-10">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-line"
            />
            <div
              ref={desktopRailRef}
              aria-hidden="true"
              style={{
                transform: `scaleY(${Math.max(0.08, (activeIndex + 1) / steps.length)})`,
              }}
              className="journey-rail absolute bottom-4 left-[11px] top-4 w-[3px] origin-top rounded-full bg-gradient-to-b from-accent via-accent-sky to-spark will-change-transform"
            />

            <ol className="space-y-2">
              {steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx < activeIndex;
                return (
                  <li key={step.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[35px] top-[20px] h-3.5 w-3.5 rounded-full border-2 transition-[transform,background-color,border-color,box-shadow] duration-300 ${isActive
                        ? "scale-125 border-bg bg-accent shadow-[0_0_0_4px_rgba(95,219,174,0.28)]"
                        : isPassed
                          ? "border-accent bg-accent"
                          : "border-line-strong bg-bg"
                        }`}
                    />

                    <button
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={`w-full rounded-[16px] px-4 py-2.5 text-left transition-[opacity,transform,background-color,border-color] duration-300 xl:py-3 ${isActive
                        ? "translate-x-1 border border-accent/50 bg-surface/95 opacity-100 shadow-xl"
                        : "border border-transparent opacity-80 hover:opacity-100"
                        }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[12px] font-bold text-cobalt-text tabular-nums">
                            {step.index}
                          </span>
                          <span className="font-display text-[24px] font-extrabold tracking-[-0.03em] text-fg uppercase">
                            {step.title}
                          </span>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[12px] font-bold tracking-[0.06em] uppercase tabular-nums ${isActive
                            ? "bg-accent text-bg"
                            : "bg-surface-elevated text-fg-subtle"
                            }`}
                        >
                          {step.daysLabel}
                        </span>
                      </div>
                      <p className={isActive ? "mt-1.5 pl-[30px] text-[15px] leading-[1.5] text-fg-muted" : "sr-only"}>
                        {step.lines[0]} {step.lines[1]}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right column: Bold tactile UI-collage art stage + delivery meter */}
          <div className="col-span-6">
            <div className="relative overflow-hidden rounded-[24px] border border-line-strong bg-surface/90 shadow-2xl backdrop-blur-sm">
              <div
                aria-hidden="true"
                className="precision-grid pointer-events-none absolute inset-0 opacity-60"
              />

              {/* Top stage bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-line px-6 py-4">
                <span className="inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase tabular-nums">
                  <span className="dot-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                  Step {activeStep.index} / 0{steps.length} — {activeStep.title}
                </span>
                <span className="font-mono text-[12px] tracking-[0.06em] text-fg-subtle uppercase tabular-nums">
                  {activeStep.daysLabel}
                </span>
              </div>

              {/* Swapping kinetic art stages */}
              <div className="relative z-10 h-[270px] w-full xl:h-[310px]">
                {steps.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={step.id}
                      aria-hidden="true"
                      className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                        ? "scale-100 translate-y-0 opacity-100"
                        : "pointer-events-none scale-95 translate-y-5 opacity-0"
                        }`}
                    >
                      <JourneyVisual
                        id={step.id as JourneyStepId}
                        active={isActive && inView}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Delivery progress bar footer */}
              <div className="relative z-10 border-t border-line bg-bg/80 px-6 py-5">
                <div className="mb-2 flex items-center justify-between font-mono text-[12px] font-semibold tracking-[0.07em] uppercase tabular-nums">
                  <span className="text-fg-muted">Typical delivery timeline</span>
                  <span className="text-cobalt-text">
                    {JOURNEY.deliveryWindow.minDays}–{JOURNEY.deliveryWindow.maxDays} days
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-line">
                  <div
                    ref={desktopBarRef}
                    style={{ transform: `scaleX(${activeStep.progress})` }}
                    className="journey-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-accent via-accent-sky to-spark will-change-transform"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* MOBILE (< 1024px): Unpinned smooth vertical timeline */}
      <div className="px-5 pb-16 md:px-8 lg:hidden">
        <div aria-hidden="true" className="sticky top-[74px] z-20 mb-8 rounded-full border border-line-strong bg-bg/95 px-4 py-2.5 shadow-xl backdrop-blur-xl">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[12px] font-bold tracking-[0.06em] uppercase tabular-nums">
            <span className="text-accent">
              {activeStep.index} · {activeStep.title}
            </span>
            <span className="text-fg-muted">
              {JOURNEY.deliveryWindow.minDays}–{JOURNEY.deliveryWindow.maxDays} days
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div
              ref={mobileBarRef}
              style={{ transform: `scaleX(${activeStep.progress})` }}
              className="journey-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-accent to-accent-sky will-change-transform"
            />
          </div>
        </div>

        <div ref={mobileTimelineRef} className="relative pl-8 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[11px] top-3 w-[2px] rounded-full bg-line"
          />
          <div
            ref={mobileRailRef}
            aria-hidden="true"
            style={{ transform: "scaleY(0.16)" }}
            className="journey-rail absolute bottom-3 left-[11px] top-3 w-[3px] origin-top rounded-full bg-gradient-to-b from-accent via-accent-sky to-spark will-change-transform"
          />

          <ol className="space-y-12">
            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              return (
                <li
                  key={step.id}
                  data-mobile-step={idx}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-[transform,background-color,border-color] duration-300 ${isActive
                      ? "scale-125 border-bg bg-accent shadow-[0_0_0_4px_rgba(95,219,174,0.28)]"
                      : isPassed
                        ? "border-accent bg-accent"
                        : "border-line-strong bg-bg"
                      }`}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-bold text-cobalt-text tabular-nums">
                      {step.index}
                    </span>
                    <span className="rounded-full border border-line-strong bg-surface px-2.5 py-0.5 font-mono text-[12px] font-bold text-fg-muted uppercase tabular-nums">
                      {step.daysLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-fg-muted">
                    {step.lines[0]}
                  </p>
                  <p className="mt-0.5 text-[15px] leading-[1.55] text-fg-muted">
                    {step.lines[1]}
                  </p>

                  <div
                    aria-hidden="true"
                    className={`mt-4 min-h-[250px] overflow-hidden rounded-[20px] border bg-surface shadow-xl transition-colors duration-300 ${isActive ? "border-accent/60" : "border-line-strong"
                      }`}
                  >
                    <JourneyVisual
                      id={step.id as JourneyStepId}
                      active={isActive && inView}
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

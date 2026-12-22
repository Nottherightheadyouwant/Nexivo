"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

const SESSION_KEY = "nexivo_intro_seen_v1";

/**
 * Full-screen kinetic logo intro transition using the exact uploaded Nexivo. logo.
 * Splits the transparent PNG into Nex (0–53%), ivo (53–92.7%), and dot (92.7–100%).
 * Plays once per browser session, unlocks scroll immediately on finish, and skips on reduced motion.
 */
export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Skip instantly under reduced motion
    if (prefersReducedMotion()) {
      setVisible(false);
      return;
    }

    // Play once per session (reload on a fresh tab always shows it)
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage access errors in private browsing
    }

    const root = rootRef.current;
    if (!root) return;

    document.body.style.overflow = "hidden";
    const { gsap } = getGsap();

    const finish = () => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      document.body.style.overflow = "";
      setVisible(false);
    };

    const ctx = gsap.context(() => {
      const counter = { val: 0 };

      const tl = gsap.timeline({
        onComplete: finish,
      });
      tlRef.current = tl;

      // 1. Hairline mint scan sweeps across center
      tl.fromTo(
        ".intro-scan",
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, duration: 0.42, ease: "power3.inOut" }
      )
        .to(
          counter,
          {
            val: 100,
            duration: 1.05,
            ease: "power2.inOut",
            onUpdate: () => setPercent(Math.round(counter.val)),
          },
          0
        )
        // 2. "Nex" slams up cleanly
        .fromTo(
          ".intro-part-nex",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.52, ease: "power4.out" },
          0.2
        )
        // 3. "ivo" snaps in horizontally with mint energy
        .fromTo(
          ".intro-part-ivo",
          { xPercent: -14, opacity: 0, scale: 0.96 },
          {
            xPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 0.48,
            ease: "power4.out",
          },
          0.38
        )
        // 4. Bold mint period dot bounces in + shockwave ring
        .fromTo(
          ".intro-part-dot",
          { scale: 0, opacity: 0, yPercent: -65 },
          {
            scale: 1,
            opacity: 1,
            yPercent: 0,
            duration: 0.5,
            ease: "back.out(2.6)",
          },
          0.56
        )
        .fromTo(
          ".intro-dot-ring",
          { scale: 0.4, opacity: 0.9 },
          { scale: 3.4, opacity: 0, duration: 0.65, ease: "power2.out" },
          0.66
        )
        // Hide scanline cleanly once logo locks
        .to(".intro-scan", { opacity: 0, duration: 0.22 }, 0.68)
        // 5. Shimmer gleam sweeps across locked logo
        .fromTo(
          ".intro-sheen",
          { xPercent: -130, opacity: 0.85 },
          { xPercent: 230, opacity: 0.85, duration: 0.55, ease: "power2.inOut" },
          0.84
        )
        // 6. Brief crisp hold, then logo lifts & twin shutters peel apart to reveal Hero
        .to(
          ".intro-lockup",
          {
            scale: 1.08,
            opacity: 0,
            y: -14,
            duration: 0.34,
            ease: "power3.in",
          },
          1.28
        )
        .to(
          ".intro-chrome",
          { opacity: 0, duration: 0.22, ease: "power2.out" },
          1.24
        )
        .to(
          ".intro-curtain-top",
          { yPercent: -102, duration: 0.62, ease: "power4.inOut" },
          1.42
        )
        .to(
          ".intro-curtain-bottom",
          { yPercent: 102, duration: 0.62, ease: "power4.inOut" },
          1.42
        );
    }, root);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        tlRef.current?.progress(1);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  const skipIntro = () => {
    tlRef.current?.progress(1);
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Studio Nexivo loading animation"
      data-nosnippet
      className="intro-root fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Without JavaScript the intro could never finish, so hide it and show the page */}
      <noscript>
        <style>{`.intro-root{display:none!important}`}</style>
      </noscript>
      {/* Top pure-black shutter curtain matching logo background */}
      <div
        aria-hidden="true"
        className="intro-curtain-top absolute inset-x-0 top-0 h-[50.2%] border-b border-accent/55 bg-black will-change-transform"
      />
      {/* Bottom pure-black shutter curtain */}
      <div
        aria-hidden="true"
        className="intro-curtain-bottom absolute inset-x-0 bottom-0 h-[50.2%] border-t border-accent/55 bg-black will-change-transform"
      />

      {/* Centered real Nexivo. logo choreography */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center px-6">
        <div className="intro-lockup relative w-full max-w-[460px] will-change-transform md:max-w-[560px]">
          {/* Horizontal mint laser scan line */}
          <div
            aria-hidden="true"
            className="intro-scan absolute -bottom-5 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-accent to-accent-sky will-change-transform"
          />

          {/* Logo container maintaining exact 545:93 aspect ratio */}
          <div className="relative aspect-[545/93] w-full overflow-hidden">
            {/* Part 1: "Nex" (0% to 53.03%) */}
            <Image
              src="/images/logo.png"
              alt=""
              aria-hidden="true"
              width={545}
              height={93}
              priority
              draggable={false}
              className="intro-part-nex absolute inset-0 h-full w-full select-none object-contain will-change-transform"
              style={{ clipPath: "inset(0 46.9% 0 0)" }}
            />

            {/* Part 2: "ivo" (53.03% to 92.66%) */}
            <Image
              src="/images/logo.png"
              alt=""
              aria-hidden="true"
              width={545}
              height={93}
              priority
              draggable={false}
              className="intro-part-ivo absolute inset-0 h-full w-full select-none object-contain will-change-transform"
              style={{ clipPath: "inset(0 7.34% 0 53.03%)" }}
            />

            {/* Part 3: "." dot (92.66% to 100%) */}
            <Image
              src="/images/logo.png"
              alt=""
              aria-hidden="true"
              width={545}
              height={93}
              priority
              draggable={false}
              className="intro-part-dot absolute inset-0 h-full w-full select-none object-contain will-change-transform"
              style={{
                clipPath: "inset(0 0 0 92.66%)",
                transformOrigin: "96% 68%",
              }}
            />

            {/* Expanding mint shockwave ring centered on the dot */}
            <span
              aria-hidden="true"
              className="intro-dot-ring absolute right-[0.6%] top-[36%] h-9 w-9 rounded-full border-2 border-accent opacity-0 md:h-12 md:w-12"
            />

            {/* Diagonal light sheen sweep */}
            <div
              aria-hidden="true"
              className="intro-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 mix-blend-screen will-change-transform"
            />
          </div>
        </div>
      </div>

      {/* Subtle corner chrome: brand tagline, counter, skip button */}
      <div className="intro-chrome fixed inset-x-0 bottom-7 z-10 flex items-center justify-between px-6 font-mono text-[12px] tracking-[0.09em] text-fg-muted uppercase md:bottom-9 md:px-10">
        <span className="hidden sm:inline">Crafting digital presence that connects</span>
        <span aria-hidden="true" className="text-accent tabular-nums">{String(percent).padStart(2, "0")}%</span>
        <button
          type="button"
          onClick={skipIntro}
          className="rounded-full border border-line-strong px-3.5 py-1 text-[11.5px] font-bold tracking-[0.09em] text-fg transition-colors hover:border-accent hover:text-accent"
        >
          Skip
        </button>
      </div>
    </div>
  );
}

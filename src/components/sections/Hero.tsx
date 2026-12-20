"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HERO, PROOF_STRIP, SITE } from "@/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { MagneticButton } from "@/components/motion/MagneticButton";

function RotatingStamp() {
  return (
    <Link
      href="/#journey"
      aria-label="Scroll to how we work"
      className="group relative inline-flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-line-strong bg-bg/80 backdrop-blur-sm transition-colors hover:border-accent"
    >
      <svg
        viewBox="0 0 120 120"
        className="spin-slow h-full w-full p-1"
        aria-hidden="true"
      >
        <defs>
          <path
            id="nexivo-stamp-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#B0ADA3"
          fontSize="10.2"
          fontFamily="monospace"
          letterSpacing="2.4"
          className="uppercase"
        >
          <textPath href="#nexivo-stamp-circle">
            SCROLL TO EXPLORE • NEXIVO •
          </textPath>
        </text>
      </svg>
      <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-accent text-bg transition-transform duration-300 group-hover:scale-110">
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

function ShowcaseDeck() {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const { gsap } = getGsap();
    const rotX = gsap.quickTo(deck, "rotationX", { duration: 0.45, ease: "power3.out" });
    const rotY = gsap.quickTo(deck, "rotationY", { duration: 0.45, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = deck.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(nx * 14);
      rotX(-ny * 10);
    };
    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    deck.addEventListener("mousemove", onMove);
    deck.addEventListener("mouseleave", onLeave);
    return () => {
      deck.removeEventListener("mousemove", onMove);
      deck.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      style={{ perspective: "1100px" }}
      className="relative mx-auto w-full max-w-[410px] lg:max-w-none"
    >
      <div
        ref={deckRef}
        className="hero-deck relative h-[285px] w-full will-change-transform sm:h-[320px] lg:h-[365px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          data-deck-card="left"
          className="absolute left-0 top-0 w-[64%] -rotate-[7deg] overflow-hidden rounded-[18px] border border-fg/15 bg-fg p-4 text-bg shadow-2xl will-change-transform sm:p-5"
        >
          <div className="flex items-center justify-between font-mono text-[10px] font-semibold tracking-[0.08em] text-bg/65 uppercase">
            <span>03 / Booking</span>
            <span className="rounded-full bg-bg/10 px-2 py-0.5">Live site</span>
          </div>
          <p className="mt-3 font-display text-[15px] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-[17px]">
            Nails By Shalvi
          </p>
          <p className="mt-1 text-[11px] text-bg/70">Studio booking site</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-full bg-bg px-2.5 py-1 font-mono text-[9px] font-semibold text-fg uppercase">
              Book slot ↗
            </span>
          </div>
        </div>

        <div
          data-deck-card="right"
          className="absolute right-0 top-6 w-[64%] rotate-[7deg] overflow-hidden rounded-[18px] border border-accent-sky/40 bg-accent-navy p-4 text-fg shadow-2xl will-change-transform sm:p-5"
        >
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-accent-sky uppercase">
            <span>02 / Store</span>
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-[15px] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-[17px]">
            Shri Radhey
            <br />
            Book Depot
          </p>
          <p className="mt-1 text-[11px] text-fg/75">Online store + ledger</p>
          <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden="true">
            <div className="h-5 rounded-[5px] bg-fg/12" />
            <div className="h-5 rounded-[5px] bg-accent/35" />
            <div className="h-5 rounded-[5px] bg-accent-sky/30" />
          </div>
        </div>

        <div
          data-deck-card="front"
          className="absolute bottom-3 left-1/2 z-10 w-[78%] -translate-x-1/2 overflow-hidden rounded-[22px] border border-accent/60 bg-surface p-4 text-fg shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9)] will-change-transform sm:p-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent/25 blur-2xl"
          />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-bg uppercase">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured work
            </span>
            <span className="font-mono text-[10px] tracking-[0.08em] text-fg-muted uppercase tabular-nums">
              01 / 03
            </span>
          </div>

          <p className="relative mt-4 font-display text-[22px] font-extrabold leading-[1.0] tracking-[-0.035em] sm:text-[26px]">
            Reel
            <br />
            <span className="text-accent-sky">Crafterr</span>
          </p>
          <p className="relative mt-1.5 text-[12px] text-fg-muted">
            Videography platform — 1:1 custom build
          </p>

          <div className="relative mt-4 flex items-center justify-between border-t border-line pt-3">
            <div className="flex items-center gap-2 font-mono text-[10px] text-fg-muted uppercase">
              <span className="dot-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              10–21 days build
            </div>
            <Link
              href="/#journey"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-fg text-bg transition-transform hover:scale-110"
              aria-label="Explore our process"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          data-deck-card="badge"
          className="absolute -bottom-1 right-2 z-20 -rotate-3 rounded-full border-2 border-bg bg-accent-sky px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.06em] text-bg uppercase shadow-xl sm:right-4"
        >
          From ₹7,000
        </div>
      </div>
    </div>
  );
}

const RIBBON_ITEMS = [
  ...PROOF_STRIP.map((p) => p.name),
  "From ₹7,000",
  "10–21 Days",
  "1:1 Founders",
  "Ahmedabad · India",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ribbonPaused, setRibbonPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setRibbonPaused(!entry.isIntersecting),
      { rootMargin: "80px 0px" }
    );
    io.observe(el);

    if (prefersReducedMotion()) {
      return () => io.disconnect();
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-pop", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        clearProps: "transform",
      })
        .from(
          ".hero-headline-inner",
          {
            yPercent: 112,
            duration: 0.85,
            stagger: 0.075,
            clearProps: "transform",
          },
          "-=0.45"
        )
        .from(
          ".hero-deck",
          {
            y: 44,
            opacity: 0,
            scale: 0.94,
            duration: 0.8,
            clearProps: "transform",
          },
          "-=0.65"
        );

      gsap.to(".hero-drift-left", {
        x: -18,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      gsap.to(".hero-drift-right", {
        x: 18,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to('[data-deck-card="left"]', {
        x: -34,
        y: -18,
        rotation: -15,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      });
      gsap.to('[data-deck-card="right"]', {
        x: 34,
        y: -26,
        rotation: 14,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      });
      gsap.to('[data-deck-card="front"]', {
        y: -22,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      });
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const waUrl = buildWhatsAppUrl(HERO.whatsappMessage);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-20 md:pt-24"
    >
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_92%_75%_at_50%_26%,black_35%,transparent_100%)]"
      />
      <div aria-hidden="true" className="hero-spotlight pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-5 pb-8 pt-4 md:px-8 md:pb-10 md:pt-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <div className="hero-pop mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/12 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.07em] text-accent uppercase">
                <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {SITE.location.city}, {SITE.location.country}
              </span>
              <span className="rounded-full border border-line-strong bg-surface/80 px-3 py-1 font-mono text-[11px] tracking-[0.07em] text-fg-muted uppercase">
                1:1 with the founders
              </span>
            </div>

            <h1 className="font-display text-[clamp(1.95rem,7.6vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-fg uppercase lg:text-[clamp(2.55rem,4.15vw,4rem)]">
              <span className="hero-drift-left block will-change-transform">
                <span className="block overflow-hidden pb-[0.04em]">
                  <span className="hero-headline-inner block whitespace-nowrap">
                    Websites
                  </span>
                </span>
              </span>
              <span className="hero-drift-right block will-change-transform">
                <span className="block overflow-hidden pb-[0.04em]">
                  <span className="hero-headline-inner block whitespace-nowrap">
                    <span className="text-stroke-fg mr-2 md:mr-3">that</span>
                    <span className="text-accent">sell</span>
                  </span>
                </span>
              </span>
              <span className="hero-drift-left block will-change-transform">
                <span className="block overflow-hidden pb-[0.04em]">
                  <span className="hero-headline-inner block whitespace-nowrap">
                    before you
                  </span>
                </span>
              </span>
              <span className="hero-drift-right block will-change-transform">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span className="hero-headline-inner inline-flex items-baseline gap-2.5 whitespace-nowrap text-accent-sky">
                    speak.
                    <span
                      aria-hidden="true"
                      className="hidden h-2.5 w-2.5 rounded-full bg-accent md:inline-block"
                    />
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-pop mt-5 max-w-[48ch] text-[15px] leading-[1.58] text-fg-muted md:text-[17px]">
              {HERO.support}
            </p>

            <div className="hero-pop mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticButton>
                <Link
                  href="/#estimator"
                  onClick={() => trackEvent("estimate_click", { source: "hero" })}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase transition-colors hover:bg-accent-sky sm:w-auto"
                >
                  {HERO.primaryCta}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "hero" })}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-fg/25 bg-surface/70 px-6 font-mono text-[12px] font-semibold tracking-[0.08em] text-fg uppercase backdrop-blur-sm transition-colors hover:border-accent-sky hover:bg-fg hover:text-bg sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                {HERO.secondaryCta}
              </a>

              <div className="ml-auto hidden xl:block">
                <RotatingStamp />
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <ShowcaseDeck />
          </div>
        </div>
      </div>

      <div
        className="marquee-wrap relative z-20 -mx-2 mb-6 overflow-hidden border-y-2 border-bg bg-accent py-3.5 text-bg shadow-[0_14px_40px_-16px_rgba(95,219,174,0.65)] -rotate-[1.2deg] md:py-4"
        data-paused={ribbonPaused ? "true" : "false"}
      >
        <div className="marquee-track items-center gap-8">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              {RIBBON_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-8 whitespace-nowrap font-display text-[17px] font-extrabold tracking-[-0.02em] uppercase md:text-[22px]"
                >
                  <span>{item}</span>
                  <span className="h-2.5 w-2.5 rotate-45 bg-bg" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

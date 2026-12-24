"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();

    // Keep native touch inertia on mobile for smooth mid-range Android performance
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Handle same-page hash navigation smoothly
    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      const isSamePageHash =
        href.startsWith("#") ||
        (href.startsWith("/#") && window.location.pathname === "/");

      if (!isSamePageHash) return;

      const id = href.replace(/^\/?#/, "");
      if (!id || id === "main-content") return;

      const el = document.getElementById(id);
      if (!el) return;

      // Stop here, before Next's Link handler runs: two scrolls at once fought each other,
      // and a second click on the same hash did nothing at all.
      event.preventDefault();
      event.stopPropagation();
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      // Measured from the real scroll position, so it lands right however the page was scrolled
      const y = el.getBoundingClientRect().top + window.scrollY - pad - margin;
      lenis.scrollTo(Math.max(0, y), { force: true });
      if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
    };

    // Capture phase: runs before React's click handlers
    document.addEventListener("click", onAnchorClick, true);

    return () => {
      document.removeEventListener("click", onAnchorClick, true);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

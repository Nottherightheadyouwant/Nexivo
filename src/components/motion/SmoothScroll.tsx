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
      if (!id) return;

      const el = document.getElementById(id);
      if (!el) return;

      event.preventDefault();
      // Lenis already applies the CSS scroll-padding and scroll-margin, so no extra offset
      lenis.scrollTo(el);
      window.history.pushState(null, "", `#${id}`);
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

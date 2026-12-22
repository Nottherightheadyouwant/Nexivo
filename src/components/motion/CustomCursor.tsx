"use client";

import { useEffect, useRef, useState } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const { gsap } = getGsap();
    const dot = dotRef.current;
    const ring = ringRef.current;

    const xDot = dot ? gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" }) : null;
    const yDot = dot ? gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" }) : null;
    const xRing = ring ? gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" }) : null;
    const yRing = ring ? gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" }) : null;

    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        dot?.style.setProperty("opacity", "1");
        ring?.style.setProperty("opacity", "1");
      }
      xDot?.(e.clientX);
      yDot?.(e.clientY);
      xRing?.(e.clientX);
      yRing?.(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelTarget = target.closest<HTMLElement>("[data-cursor]");
      if (labelTarget?.dataset.cursor) {
        setLabel(labelTarget.dataset.cursor);
        ring?.setAttribute("data-state", "label");
        return;
      }

      const interactive = target.closest("a, button, [role='button'], [role='tab'], input, textarea, select");
      if (interactive) {
        setLabel("");
        ring?.setAttribute("data-state", "hover");
      } else {
        setLabel("");
        ring?.setAttribute("data-state", "default");
      }
    };

    const onLeave = () => {
      visible = false;
      dot?.style.setProperty("opacity", "0");
      ring?.style.setProperty("opacity", "0");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent opacity-0 transition-opacity duration-200 will-change-transform"
      />
      <div
        ref={ringRef}
        data-state="default"
        className="fixed left-0 top-0 flex h-8 w-8 -ml-4 -mt-4 items-center justify-center rounded-full border border-fg/40 opacity-0 transition-[width,height,margin,border-color,background-color,opacity] duration-200 will-change-transform data-[state=hover]:-ml-6 data-[state=hover]:-mt-6 data-[state=hover]:h-12 data-[state=hover]:w-12 data-[state=hover]:border-accent/80 data-[state=hover]:bg-accent/10 data-[state=label]:-ml-9 data-[state=label]:-mt-9 data-[state=label]:h-[4.5rem] data-[state=label]:w-[4.5rem] data-[state=label]:border-accent data-[state=label]:bg-bg/85"
      >
        {label ? (
          <span className="font-mono text-[11.5px] font-medium tracking-[0.14em] text-fg uppercase">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { Calculator, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { HERO } from "@/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

/**
 * Compact mobile-only sticky bottom quick-action pill.
 * Appears after scrolling past the hero for effortless one-thumb conversions.
 */
export function MobileDock() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(HERO.whatsappMessage);

  return (
    <div
      className={`fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-16 opacity-0"
      }`}
    >
      <div className="flex w-full max-w-[340px] items-center gap-2 rounded-full border border-line-strong bg-bg/92 p-1.5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <Link
          href="/#estimator"
          onClick={() => trackEvent("estimate_click", { source: "mobile_dock" })}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-surface-elevated px-4 font-mono text-[12px] font-bold tracking-[0.06em] text-fg uppercase"
        >
          <Calculator className="h-3.5 w-3.5 text-cobalt-text" aria-hidden="true" />
          Estimate
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_dock" })}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 font-mono text-[12px] font-bold tracking-[0.06em] text-bg uppercase"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

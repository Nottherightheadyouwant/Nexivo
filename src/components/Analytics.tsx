"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/content";

/**
 * Google Tag Manager (GTM-N64DNR9D, the same container as the old site; GA4 G-0CZB6VMWHG fires inside it).
 *
 * - Only runs on studionexivo.com, so previews and localhost never pollute the real reports.
 * - Only loads after the visitor accepts analytics cookies (needed for UK visitors under PECR / UK GDPR,
 *   and good practice under India's DPDP Act). Declining keeps the site cookie-free.
 * - The choice is remembered in localStorage; "Cookie settings" in the footer reopens the banner.
 */

const STORAGE_KEY = "nexivo_cookie_consent_v1";
export const OPEN_CONSENT_EVENT = "nexivo:open-cookie-settings";

type Choice = "granted" | "denied";

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // private mode: the choice lasts for this page view only
  }
}

function loadTagManager() {
  if (document.getElementById("nexivo-gtm")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "nexivo-gtm";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${SITE.gtmId}`;
  document.head.appendChild(script);
}

export function Analytics() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!(SITE.productionHosts as readonly string[]).includes(window.location.hostname)) return;

    const choice = readChoice();
    if (choice === "granted") loadTagManager();

    // First visit: let people read the page first. Ask after 5 seconds or the first scroll.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const ask = () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", ask);
      if (readChoice() === null) setShow(true);
    };
    if (choice === null) {
      timer = setTimeout(ask, 5000);
      window.addEventListener("scroll", ask, { passive: true, once: true });
    }

    const reopen = () => setShow(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", ask);
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
    };
  }, []);

  if (!show) return null;

  const decide = (choice: Choice) => {
    const before = readChoice();
    saveChoice(choice);
    setShow(false);
    if (choice === "granted") loadTagManager();
    // Turning analytics off after it was on: reload so the Google scripts are gone.
    if (choice === "denied" && before === "granted") window.location.reload();
  };

  return (
    // z-[85] keeps the banner under the site's custom mouse pointer (z-90), so the pointer stays visible over it.
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+88px)] z-[85] mx-auto max-w-[560px] rounded-[20px] border border-line-strong bg-surface-elevated p-5 shadow-[0_20px_60px_rgba(0,0,0,0.55)] md:bottom-6 md:left-6 md:right-auto md:mx-0"
    >
      <p className="text-[15px] leading-[1.55] text-fg">
        Can we use Google Analytics cookies to see which pages are useful? No ads, and nothing is sold.{" "}
        <Link href="/cookies" className="font-semibold text-accent underline underline-offset-4">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => decide("granted")}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-accent px-5 text-[14px] font-bold text-bg"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => decide("denied")}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-line-strong px-5 text-[14px] font-semibold text-fg"
        >
          No thanks
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      Cookie settings
    </button>
  );
}

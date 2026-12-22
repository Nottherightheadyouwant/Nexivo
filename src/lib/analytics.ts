import { SITE } from "@/content";

export type TrackedEvent = "estimate_click" | "whatsapp_click" | "form_submit";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    umami?: { track: (event: string, data?: Record<string, string>) => void };
    va?: (event: string, data?: Record<string, string>) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Lightweight, privacy-friendly event hook for core conversions.
 * Wire your chosen provider in SITE.analyticsProvider once selected.
 */
export function trackEvent(
  event: TrackedEvent,
  meta?: Record<string, string>
): void {
  if (typeof window === "undefined") return;

  // Google Tag Manager (only present after the visitor accepts analytics cookies).
  // In GTM, a "Custom Event" trigger on this name can send it to GA4 as a conversion.
  window.dataLayer?.push({ event, ...(meta ?? {}) });

  switch (SITE.analyticsProvider) {
    case "plausible":
      window.plausible?.(event, meta ? { props: meta } : undefined);
      break;
    case "umami":
      window.umami?.track(event, meta);
      break;
    case "vercel":
      window.va?.("event", { name: event, ...meta });
      break;
    case "none":
    default:
      if (process.env.NODE_ENV === "development") {
        console.debug("[analytics]", event, meta ?? {});
      }
      break;
  }
}

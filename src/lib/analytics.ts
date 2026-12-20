import { SITE } from "@/content";

export type TrackedEvent = "estimate_click" | "whatsapp_click";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    umami?: { track: (event: string, data?: Record<string, string>) => void };
    va?: (event: string, data?: Record<string, string>) => void;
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

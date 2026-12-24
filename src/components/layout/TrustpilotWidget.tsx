"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

type TrustpilotWindow = Window & {
  Trustpilot?: { loadFromElement: (el: HTMLElement, forceReload?: boolean) => void };
};

// Trustpilot "Review Collector" TrustBox (free plan). The bootstrap script only scans the page
// once, so after client-side navigation the widget is loaded again from its element.
export function TrustpilotWidget() {
  const ref = useRef<HTMLDivElement>(null);

  const load = () => {
    const tp = (window as TrustpilotWindow).Trustpilot;
    if (tp && ref.current) tp.loadFromElement(ref.current, true);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <Script
        src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
        strategy="lazyOnload"
        onReady={load}
      />
      <div
        ref={ref}
        className="trustpilot-widget w-full"
        data-locale="en-US"
        data-template-id="56278e9abfbbba0bdcd568bc"
        data-businessunit-id="6b2d5139a5702842b7ed5d97"
        data-style-height="52px"
        data-style-width="100%"
        data-theme="dark"
      >
        <a
          href="https://www.trustpilot.com/review/studionexivo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[14px] text-fg-muted transition-colors hover:text-accent"
        >
          Review us on Trustpilot
        </a>
      </div>
    </>
  );
}

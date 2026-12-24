"use client";

import Link from "next/link";
import { CookieSettingsButton } from "@/components/Analytics";
import { ArrowUp, ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef } from "react";
import { NAV_LINKS, SITE, HERO } from "@/content";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { TrustpilotWidget } from "./TrustpilotWidget";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = footerRef.current;
    const wrap = logoWrapRef.current;
    if (!el || !wrap || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: "inset(0 100% 0 0)", y: 24, opacity: 0.4 },
        {
          clipPath: "inset(0 0% 0 0)",
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const waUrl = buildWhatsAppUrl(HERO.whatsappMessage);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-x-clip border-t border-line bg-[#050507] pb-[max(7.5rem,calc(env(safe-area-inset-bottom)+6.5rem))] pt-16 text-fg md:pb-10 md:pt-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:pb-16">
          <div className="md:col-span-5">
            <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
              {SITE.name}
            </p>
            <p className="mt-3 max-w-[26ch] font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] text-fg md:text-3xl">
              {SITE.tagline}
            </p>
            <p className="mt-3 flex items-start gap-2 font-mono text-[12px] leading-[1.55] tracking-[0.05em] text-fg-subtle uppercase">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                {SITE.location.streetAddress
                  ? `${SITE.location.streetAddress}, `
                  : ""}
                {SITE.location.city}, {SITE.location.region}
                {SITE.location.postalCode ? ` ${SITE.location.postalCode}` : ""},{" "}
                {SITE.location.country} · {SITE.remoteNote}
              </span>
            </p>
            <p className="mt-2 font-mono text-[12px] tracking-[0.05em] text-fg-subtle">
              {SITE.openingHours} · {SITE.responsePromise}
            </p>
            <div className="mt-8">
              <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
                Find us on
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href="https://businessfirms.co/company/nexivo"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Studio Nexivo on BusinessFirms"
                  className="inline-flex h-[72px] items-center rounded-2xl border border-line bg-surface px-3 transition-colors hover:border-accent"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://businessfirms.co/images/bfirms-certified.png"
                    alt="Verified on BusinessFirms"
                    width={52}
                    height={57}
                    loading="lazy"
                    decoding="async"
                    className="h-[57px] w-auto"
                  />
                </a>
                <div className="flex h-[72px] w-[256px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface px-2 transition-colors hover:border-accent">
                  <TrustpilotWidget />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
                Navigate
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-fg-muted">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/audit"
                    className="transition-colors hover:text-accent"
                  >
                    Free Audit
                  </Link>
                </li>
                <li>
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-1 text-cobalt-text transition-colors hover:text-accent"
                  >
                    Request a call
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-fg-muted">
                <li>
                  <a
                    href={SITE.contact.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {SITE.contact.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] tracking-[-0.01em] break-all transition-colors hover:text-cobalt-text"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-cobalt-text" aria-hidden="true" />
                    {SITE.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <Instagram className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {SITE.contact.instagramHandle}
                  </a>
                </li>
                {SITE.contact.googleBusinessUrl ? (
                  <li>
                    <a
                      href={SITE.contact.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                    >
                      <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Google Business Profile
                    </a>
                  </li>
                ) : null}
                {SITE.contact.linkedinUrl ? (
                  <li>
                    <a
                      href={SITE.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-cobalt-text"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 text-cobalt-text" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="col-span-2 flex items-start justify-between gap-6 md:col-span-1 md:flex-col">
              <div>
                <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
                  Legal
                </p>
                <ul className="mt-4 space-y-2.5 text-[14px] text-fg-muted">
                  <li>
                    <Link
                      href="/terms"
                      className="transition-colors hover:text-accent"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="transition-colors hover:text-accent"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cookies"
                      className="transition-colors hover:text-accent"
                    >
                      Cookie Policy
                    </Link>
                  </li>
                  <li>
                    <CookieSettingsButton className="transition-colors hover:text-accent" />
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2 font-mono text-[12px] font-bold tracking-[0.07em] text-fg uppercase transition-colors hover:border-accent hover:text-accent"
              >
                Top
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Real oversized Nexivo. logo wipe-in reveal */}
        <div className="overflow-hidden border-t border-line pt-8 pb-4 md:pt-10">
          <div ref={logoWrapRef} className="mx-auto w-full will-change-transform">
            {/* Drawn as SVG text in the logo's font: always fills the width exactly and stays
                sharp at any size (the 545px logo image went blurry when stretched). */}
            <svg
              role="img"
              aria-label={SITE.name}
              viewBox="0 0 1000 190"
              className="block h-auto w-full select-none"
            >
              <text
                x="0"
                y="160"
                textLength="1000"
                lengthAdjust="spacingAndGlyphs"
                style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 210, letterSpacing: "-0.04em" }}
              >
                <tspan className="fill-fg">Nex</tspan>
                <tspan className="fill-accent">ivo.</tspan>
              </text>
            </svg>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-2 font-mono text-[12px] tracking-[0.06em] text-fg-subtle uppercase sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.contact.whatsappDisplay}</p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/content";

type LegalLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  activePath: "/terms" | "/privacy" | "/cookies";
  children: ReactNode;
};

const LEGAL_NAV = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Policy" },
] as const;

export function LegalLayout({
  eyebrow,
  title,
  description,
  activePath,
  children,
}: LegalLayoutProps) {
  return (
    <section className="relative min-h-[100svh] overflow-x-clip pb-24 pt-28 md:pt-36">
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_15%,black_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-[920px] px-5 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.06em] text-fg-muted uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to home
        </Link>

        <div className="mt-8 border-b border-line pb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
            {eyebrow}
          </span>
          <h1 className="mt-4 break-words font-display text-[clamp(1.65rem,4.6vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-fg uppercase">
            {title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.65] text-fg-muted md:text-[16px]">
            {description}
          </p>
          <p className="mt-4 font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase">
            Effective date: December 2026 · {SITE.name}
          </p>
        </div>

        {/* Switcher between legal documents */}
        <nav
          aria-label="Legal documents"
          className="mt-6 flex flex-wrap gap-2"
        >
          {LEGAL_NAV.map((item) => {
            const active = item.href === activePath;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full border px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.06em] uppercase transition-colors ${
                  active
                    ? "border-accent bg-accent text-bg"
                    : "border-line-strong bg-surface text-fg-muted hover:border-fg/40 hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 space-y-8 rounded-[24px] border border-line-strong bg-surface/90 p-6 text-[15px] leading-[1.72] text-fg-muted shadow-2xl md:p-10 [&_h2]:mb-2.5 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_h2]:text-fg [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-fg [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}

          <div className="border-t border-line pt-6">
            <h2>Contact regarding these policies</h2>
            <p>
              Questions about your data, project terms, or this site? Reach us
              directly at{" "}
              <a
                href={`mailto:${SITE.contact.email}`}
                className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                {SITE.contact.email}
              </a>{" "}
              or on WhatsApp at{" "}
              <span className="font-semibold text-fg tabular-nums">
                {SITE.contact.whatsappDisplay}
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

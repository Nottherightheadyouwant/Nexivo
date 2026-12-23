import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { HERO } from "@/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you were looking for could not be found. Head back to Studio Nexivo home, pricing, or chat with us on WhatsApp.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const waUrl = buildWhatsAppUrl(HERO.whatsappMessage);

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-x-clip px-5 pb-28 pt-28 md:px-8">
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_25%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-[640px] rounded-[26px] border border-line-strong bg-surface p-8 text-center shadow-2xl md:p-12">
        <span className="inline-flex items-center rounded-full border border-spark/50 bg-spark/12 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-spark uppercase tabular-nums">
          404 · Page Not Found
        </span>
        <h1 className="mt-5 font-display text-[clamp(2.2rem,5.5vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase">
          This page <span className="text-cobalt-text">moved.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-fg-muted">
          The link you opened doesn&apos;t exist anymore. Jump back home, check
          founding offer pricing, or message us directly.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-mono text-[12px] font-bold tracking-[0.07em] text-bg uppercase transition-colors hover:bg-fg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/pricing#estimate"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-bg px-6 font-mono text-[12px] font-bold tracking-[0.07em] text-fg uppercase transition-colors hover:border-accent"
          >
            See pricing
            <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-accent/45 bg-accent/10 px-6 font-mono text-[12px] font-bold tracking-[0.07em] text-accent uppercase transition-colors hover:bg-accent hover:text-bg"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

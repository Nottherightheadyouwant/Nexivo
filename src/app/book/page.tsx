import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookForm } from "@/components/sections/BookForm";
import { DELIVERY_WINDOW, FOUNDERS, SITE } from "@/content";

export const metadata: Metadata = {
  title: "Request a Call",
  description: `Request a 1:1 call with the founders of ${SITE.name}. ${SITE.responsePromise}.`,
  alternates: { canonical: `${SITE.url}/book` },
};

export default function BookPage() {
  return (
    <section className="relative min-h-[100svh] overflow-x-clip pb-28 pt-28 md:pb-20 md:pt-36">
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_15%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-5 md:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.06em] text-fg-muted uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to home
        </Link>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/12 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
              Request a call
            </span>
            <h1 className="mt-4 font-display text-[clamp(1.95rem,6vw,2.7rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-fg uppercase lg:text-[clamp(2rem,2.9vw,2.8rem)]">
              Talk 1:1 with{" "}
              <span className="text-cobalt-text">the founders.</span>
            </h1>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
              Pick a convenient date and time slot — no sales scripts, you speak
              directly with {FOUNDERS[0].name} and {FOUNDERS[1].name}.{" "}
              <strong className="text-fg">{SITE.responsePromise}.</strong>
            </p>

            <dl className="mt-8 space-y-3 rounded-[20px] border border-line bg-surface/80 p-5 text-[14px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase">
                  Starter websites
                </dt>
                <dd className="font-semibold text-fg tabular-nums">
                  ₹8,999 <span className="text-xs text-fg-subtle line-through">₹12,999</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase">
                  To start
                </dt>
                <dd className="font-semibold text-accent tabular-nums">
                  ₹999 token
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase">
                  Typical delivery
                </dt>
                <dd className="font-semibold text-fg tabular-nums">
                  {DELIVERY_WINDOW.short}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase">
                  Call / WhatsApp
                </dt>
                <dd className="font-semibold text-accent tabular-nums">
                  <a href={SITE.contact.phoneHref} className="hover:underline">
                    {SITE.contact.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase">
                  Hours
                </dt>
                <dd className="font-semibold text-fg">{SITE.openingHours}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase">
                  Email
                </dt>
                <dd className="break-all font-semibold text-fg">
                  {SITE.contact.email}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <BookForm />
          </div>
        </div>
      </div>
    </section>
  );
}

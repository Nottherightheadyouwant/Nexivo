import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookForm } from "@/components/sections/BookForm";
import { FOUNDERS, SITE } from "@/content";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book Consultation",
  description: `Book a 1:1 consultation call with the founders of ${SITE.name}, Ahmedabad, India.`,
};

export default function BookPage() {
  return (
    <section className="relative min-h-[100svh] overflow-x-clip pb-20 pt-28 md:pt-36">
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
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/12 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
              Book Consultation
            </span>
            <h1 className="mt-4 font-display text-[clamp(1.95rem,6vw,2.7rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-fg uppercase lg:text-[clamp(2rem,2.9vw,2.8rem)]">
              Talk 1:1 with{" "}
              <span className="text-cobalt-text">the founders.</span>
            </h1>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
              Tell us what you&apos;re building or trying to grow. No sales
              scripts — you speak straight with {FOUNDERS[0].name} and{" "}
              {FOUNDERS[1].name}.
            </p>

            <dl className="mt-8 space-y-3 rounded-[20px] border border-line bg-surface/80 p-5 text-[14px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-mono text-[12px] tracking-[0.06em] text-fg-subtle uppercase">
                  Starter websites
                </dt>
                <dd className="font-semibold text-fg tabular-nums">From ₹7,000</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[12px] tracking-[0.06em] text-fg-subtle uppercase">
                  Typical delivery
                </dt>
                <dd className="font-semibold text-fg tabular-nums">10 to 21 days</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[12px] tracking-[0.06em] text-fg-subtle uppercase">
                  WhatsApp
                </dt>
                <dd className="font-semibold text-accent tabular-nums">
                  {SITE.contact.whatsappDisplay}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-[12px] tracking-[0.06em] text-fg-subtle uppercase">
                  Email
                </dt>
                <dd className="font-semibold text-fg">{SITE.contact.email}</dd>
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

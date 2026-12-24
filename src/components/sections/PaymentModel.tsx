import Link from "next/link";
import { ArrowUpRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { ESTIMATOR, PAYMENT_MODEL } from "@/content";

type PaymentModelProps = {
  showLaunchBundle?: boolean;
};

export function PaymentModel({ showLaunchBundle = true }: PaymentModelProps) {
  const launchBundle = ESTIMATOR.packages.find((p) => p.id === "launch-bundle");

  return (
    <section
      id="payment-plan"
      aria-labelledby="payment-plan-heading"
      className="relative overflow-x-clip border-t border-line bg-surface/60 py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-spark/50 bg-spark/12 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.06em] text-spark uppercase">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {PAYMENT_MODEL.badge}
            </span>
            <h2
              id="payment-plan-heading"
              className="mt-4 max-w-[18ch] font-display text-[clamp(1.9rem,4.4vw,3.3rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-fg uppercase"
            >
              Start with <span className="text-accent">₹999 token.</span>{" "}
              <span className="text-cobalt-text">Pay as you approve.</span>
            </h2>
          </div>

          <p className="max-w-[38ch] text-[14px] leading-[1.55] text-fg-muted md:text-[15px]">
            No full upfront risk. You only pay the next step when you see real
            progress — and the domain stays in your name from day 1.
          </p>
        </div>

        {/* 3-step milestone strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-3">
          {PAYMENT_MODEL.milestones.map((item, idx) => (
            <div
              key={item.step}
              className={`rounded-[20px] border p-5 md:p-6 ${
                idx === 0
                  ? "border-accent/60 bg-bg shadow-[0_0_0_1px_rgba(95,219,174,0.2)]"
                  : idx === 1
                    ? "border-accent-sky/50 bg-bg"
                    : "border-line-strong bg-bg"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[12px] font-bold uppercase">
                <span className="text-fg-subtle tabular-nums">Step {item.step}</span>
                <span
                  className={
                    idx === 0
                      ? "text-accent"
                      : idx === 1
                        ? "text-cobalt-text"
                        : "text-spark"
                  }
                >
                  {item.label}
                </span>
              </div>
              <p className="mt-3 font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-none tracking-[-0.04em] text-fg tabular-nums">
                {item.amount}
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.55] text-fg-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Ownership, instalments, GST & care plan details */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PAYMENT_MODEL.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-[18px] border border-line bg-bg/80 p-5"
            >
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-[15px] font-bold leading-[1.25] text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-fg-muted">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlighted Launch Bundle */}
        {showLaunchBundle && launchBundle ? (
          <div className="mt-6 flex flex-col justify-between gap-6 rounded-[24px] border-2 border-bg bg-fg p-6 text-bg shadow-[5px_5px_0_#3D5AFF] sm:shadow-[8px_8px_0_#3D5AFF] md:flex-row md:items-center md:p-8">
            <div className="min-w-0 max-w-[58ch]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-spark px-3 py-1 font-mono text-[12px] font-bold tracking-[0.07em] text-bg uppercase">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Launch Bundle Highlight
              </span>
              <h3 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-bg">
                Standard Website + 3 months Local Growth
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-bg/80 md:text-[15px]">
                Dynamic website (up to 10 pages) plus 3 full months of SEO &amp;
                Google Maps management to start bringing steady local calls.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-bg/85">
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-accent-sky" aria-hidden="true" />
                  Free Google Business Profile
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-accent-sky" aria-hidden="true" />
                  Year 1 domain &amp; hosting included
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-accent-sky" aria-hidden="true" />
                  No GST charged
                </li>
              </ul>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
              <div className="flex flex-col items-start md:items-end">
                <span className="font-mono text-[13px] text-bg/55 line-through tabular-nums">
                  List {launchBundle.listPriceLabel}
                </span>
                <span className="font-display text-[clamp(2.2rem,4.5vw,3.1rem)] font-extrabold leading-none tracking-[-0.04em] text-bg tabular-nums">
                  {launchBundle.priceLabel}
                </span>
                <span className="mt-1 font-mono text-[12px] font-bold text-accent-sky uppercase">
                  Founding offer · Save ₹24,997
                </span>
              </div>

              <Link
                href="/pricing?package=launch-bundle#estimate"
                data-estimate-package="launch-bundle"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-bg px-6 font-mono text-[12px] font-bold tracking-[0.07em] text-fg uppercase transition-transform hover:scale-[1.02]"
              >
                Select in estimator
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

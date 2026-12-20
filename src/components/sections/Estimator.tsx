"use client";

import { Check, MessageCircle, Plus, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { ESTIMATOR } from "@/content";
import {
  buildEstimateWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/motion/Reveal";

export function Estimator() {
  const pkg = ESTIMATOR.packages[0];
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleAddOn = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const selectedAddOns = ESTIMATOR.addOns.filter((item) =>
      selectedIds.includes(item.id)
    );
    const addOnTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
    const total = pkg.price + addOnTotal;
    const minDays = Math.min(
      21,
      pkg.minDays + selectedAddOns.reduce((sum, item) => sum + item.extraMinDays, 0)
    );
    const maxDays = Math.min(
      21,
      pkg.maxDays + selectedAddOns.reduce((sum, item) => sum + item.extraMaxDays, 0)
    );
    return {
      selectedAddOns,
      total,
      minDays,
      maxDays: Math.max(minDays, maxDays),
    };
  }, [pkg, selectedIds]);

  const waUrl = buildWhatsAppUrl(
    buildEstimateWhatsAppMessage({
      packageName: pkg.name,
      packagePrice: pkg.price,
      selectedAddOns: calculation.selectedAddOns.map((a) => ({
        name: a.name,
        price: a.price,
      })),
      total: calculation.total,
      minDays: calculation.minDays,
      maxDays: calculation.maxDays,
    })
  );

  const deliveryPercent = Math.round((calculation.maxDays / 21) * 100);

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="relative overflow-x-clip border-t border-line bg-bg py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
                06 / Free Estimate Planner
              </span>
              <h2
                id="estimator-heading"
                className="mt-4 max-w-[14ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
              >
                Pick your scope.{" "}
                <span className="text-cobalt-text">See the number.</span>
              </h2>
              <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
                No surprise quotes. Start with our confirmed Starter Website and
                add only what you actually need — then send it straight to us on
                WhatsApp.
              </p>
            </Reveal>

            <div className="mt-8 rounded-[20px] border-2 border-accent bg-surface p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.07em] text-bg uppercase">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Base package
                  </span>
                  <h3 className="mt-3 font-display text-xl font-extrabold tracking-[-0.02em] text-fg uppercase md:text-2xl">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 max-w-[44ch] text-[14px] text-fg-muted">
                    {pkg.description}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-extrabold text-fg tabular-nums md:text-3xl">
                    {formatINR(pkg.price)}
                  </p>
                  <p className="font-mono text-[11px] text-cobalt-text uppercase tabular-nums">
                    {pkg.minDays}–{pkg.maxDays} days
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
                Optional add-ons
              </p>
              {selectedIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted uppercase transition-colors hover:text-accent"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Clear ({selectedIds.length})
                </button>
              ) : null}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ESTIMATOR.addOns.map((addon) => {
                const active = selectedIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleAddOn(addon.id)}
                    className={`group flex flex-col justify-between rounded-[18px] border p-4 text-left transition-[transform,border-color,background-color] duration-200 active:scale-[0.98] md:p-5 ${active
                      ? "border-accent-sky bg-accent-navy/45 text-fg shadow-[0_0_0_1px_rgba(124,196,245,0.4)]"
                      : "border-line-strong bg-surface text-fg hover:border-fg/35"
                      }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <span className="font-display text-[16px] font-bold leading-[1.2] tracking-[-0.015em]">
                        {addon.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${active
                          ? "border-accent bg-accent text-bg"
                          : "border-line-strong bg-bg text-fg-muted group-hover:border-accent"
                          }`}
                      >
                        {active ? (
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>

                    <p className="mt-2 text-[13px] leading-[1.45] text-fg-muted">
                      {addon.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[12px] tabular-nums">
                      <span className="font-bold text-cobalt-text">
                        +{formatINR(addon.price)}
                      </span>
                      <span className="text-[10px] text-fg-subtle uppercase">
                        {addon.extraMaxDays > 0
                          ? `+${addon.extraMinDays}–${addon.extraMaxDays}d`
                          : "Same window"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-[26px] border-2 border-bg bg-fg p-6 text-bg shadow-[10px_10px_0_#3D5AFF] md:p-8">
              <div className="flex items-center justify-between border-b-2 border-dashed border-bg/20 pb-4 font-mono text-[11px] font-bold tracking-[0.08em] uppercase">
                <span>Live Estimate</span>
                <span className="rounded-full bg-spark px-3 py-1 text-bg tabular-nums">
                  {calculation.minDays}–{calculation.maxDays} days
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] tracking-[0.08em] text-bg/65 uppercase">
                  Estimated total
                </p>
                <p className="mt-1 font-display text-[clamp(2.6rem,6vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em] text-bg">
                  <CountUp value={calculation.total} prefix="₹" duration={450} />
                </p>
              </div>

              <div className="mt-6">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.07em] text-bg/70 uppercase tabular-nums">
                  <span>Delivery window</span>
                  <span>
                    {calculation.minDays} to {calculation.maxDays} / 21 days max
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg/12">
                  <div
                    style={{ width: `${deliveryPercent}%` }}
                    className="h-full rounded-full bg-bg transition-[width] duration-300 ease-out"
                  />
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 border-t-2 border-dashed border-bg/20 pt-5 text-[14px]">
                <li className="flex items-center justify-between font-semibold">
                  <span>{pkg.name}</span>
                  <span className="tabular-nums">{formatINR(pkg.price)}</span>
                </li>
                {calculation.selectedAddOns.length === 0 ? (
                  <li className="font-mono text-[11px] text-bg/55 uppercase">
                    No add-ons selected yet
                  </li>
                ) : (
                  calculation.selectedAddOns.map((addon) => (
                    <li
                      key={addon.id}
                      className="flex items-center justify-between text-bg/80"
                    >
                      <span>+ {addon.name}</span>
                      <span className="font-medium tabular-nums">
                        {formatINR(addon.price)}
                      </span>
                    </li>
                  ))
                )}
              </ul>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent("estimate_click", {
                    source: "estimator_whatsapp",
                    total: String(calculation.total),
                  });
                  trackEvent("whatsapp_click", {
                    source: "estimator",
                    total: String(calculation.total),
                  });
                }}
                className="mt-7 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-bg px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-fg uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                Send estimate on WhatsApp
              </a>

              <p className="mt-3 text-center font-mono text-[10px] tracking-[0.04em] text-bg/60">
                Opens WhatsApp prefilled with your options — no login, no spam.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

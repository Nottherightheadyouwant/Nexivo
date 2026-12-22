"use client";

import { Check, MessageCircle, Plus, RotateCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { ESTIMATOR } from "@/content";
import { buildWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/motion/Reveal";

export function Estimator({ titleAs = "h2" }: { titleAs?: "h1" | "h2" } = {}) {
  const Title = titleAs;
  const [selectedPkgId, setSelectedPkgId] = useState<string>("starter");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const pkg =
    ESTIMATOR.packages.find((p) => p.id === selectedPkgId) ??
    ESTIMATOR.packages[0];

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
    const total = pkg.isCustom ? addOnTotal : pkg.price + addOnTotal;
    const minDays = Math.min(
      30,
      pkg.minDays + selectedAddOns.reduce((sum, item) => sum + item.extraMinDays, 0)
    );
    const maxDays = Math.min(
      30,
      pkg.maxDays + selectedAddOns.reduce((sum, item) => sum + item.extraMaxDays, 0)
    );
    return {
      selectedAddOns,
      total,
      minDays,
      maxDays: Math.max(minDays, maxDays),
    };
  }, [pkg, selectedIds]);

  const waMessage = useMemo(() => {
    const lines = [
      "Hi Studio Nexivo, I used the package & estimate planner:",
      "",
      `• Package: ${pkg.name} (${pkg.priceLabel})`,
    ];
    if (calculation.selectedAddOns.length > 0) {
      lines.push("• Add-ons:");
      for (const addon of calculation.selectedAddOns) {
        lines.push(`  - ${addon.name} (+${formatINR(addon.price)})`);
      }
    } else {
      lines.push("• Add-ons: None selected");
    }

    if (pkg.isCustom) {
      lines.push(
        "",
        `• Estimated add-ons: ${calculation.total > 0 ? formatINR(calculation.total) : "Custom quote"}`,
        "• Note: Custom scope based on catalogue size"
      );
    } else {
      lines.push(
        "",
        `• Estimated total: ${formatINR(calculation.total)}${pkg.isMonthly ? " (+ monthly package)" : ""}`,
        `• Typical window: ${calculation.minDays} to ${calculation.maxDays} days`
      );
    }

    lines.push("", "Could we discuss scope and timeline?");
    return lines.join("\n");
  }, [pkg, calculation]);

  const waUrl = buildWhatsAppUrl(waMessage);
  const deliveryPercent = Math.min(100, Math.round((calculation.maxDays / 21) * 100));

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="relative overflow-x-clip border-t border-line bg-bg py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 hidden h-72 w-72 rounded-full bg-accent/15 blur-3xl sm:block"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
            06 / Packages &amp; Estimate Planner
          </span>
          <Title
            id="estimator-heading"
            className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
          >
            Pick your package.{" "}
            <span className="text-cobalt-text">See the estimate.</span>
          </Title>
          <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
            Transparent starting pricing from studionexivo.com — choose any web
            or growth package, toggle optional add-ons, and send it straight to
            us on WhatsApp.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Packages + Add-ons */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
              1. Choose base package
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ESTIMATOR.packages.map((item) => {
                const selected = item.id === pkg.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedPkgId(item.id)}
                    className={`relative flex flex-col justify-between rounded-[18px] border p-4 text-left transition-[transform,border-color,background-color] duration-200 active:scale-[0.99] md:p-5 ${
                      selected
                        ? "border-accent bg-surface shadow-[0_0_0_1px_rgba(95,219,174,0.45)]"
                        : "border-line-strong bg-surface/65 hover:border-fg/35"
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-[17px] font-extrabold leading-[1.15] tracking-[-0.02em] text-fg">
                            {item.name}
                          </span>
                          {item.popular ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-spark px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.06em] text-bg uppercase">
                              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                              Popular
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-[12px] text-fg-subtle">
                          {item.bestFor}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          selected
                            ? "border-accent bg-accent text-bg"
                            : "border-line-strong bg-bg text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono tabular-nums">
                      <span
                        className={`text-[13px] font-bold ${
                          selected ? "text-accent" : "text-cobalt-text"
                        }`}
                      >
                        {item.priceLabel}
                      </span>
                      <span className="text-[11.5px] text-fg-subtle uppercase">
                        {item.isCustom
                          ? "Catalogue-based"
                          : item.minDays === item.maxDays
                            ? `~${item.minDays}d setup`
                            : `${item.minDays}–${item.maxDays}d setup`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected package inclusions */}
            <div className="mt-5 rounded-[18px] border border-line bg-surface/50 p-5">
              <p className="font-mono text-[11.5px] font-bold tracking-[0.08em] text-accent uppercase">
                Included in {pkg.name}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-[13px] text-fg-muted sm:grid-cols-2">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Add-ons */}
            <div className="mt-8 flex items-center justify-between">
              <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
                2. Optional add-ons
              </p>
              {selectedIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-fg-muted uppercase transition-colors hover:text-accent"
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
                    className={`group flex flex-col justify-between rounded-[18px] border p-4 text-left transition-[transform,border-color,background-color] duration-200 active:scale-[0.98] md:p-5 ${
                      active
                        ? "border-accent-sky bg-accent-navy/45 text-fg shadow-[0_0_0_1px_rgba(61,90,255,0.45)]"
                        : "border-line-strong bg-surface text-fg hover:border-fg/35"
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <span className="font-display text-[15px] font-bold leading-[1.2] tracking-[-0.015em]">
                        {addon.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          active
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
                      <span className="text-[11.5px] text-fg-subtle uppercase">
                        {addon.extraMaxDays > 0
                          ? `+${addon.extraMinDays}–${addon.extraMaxDays}d`
                          : "Same window"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 font-mono text-[12px] text-fg-subtle">
              Need standalone <span className="text-fg">{ESTIMATOR.standaloneContent.name}</span>?{" "}
              <span className="text-accent">{ESTIMATOR.standaloneContent.priceLabel}</span> —{" "}
              {ESTIMATOR.standaloneContent.note}
            </p>
          </div>

          {/* Right: Sticky perforated ticket summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-[22px] border-2 border-bg bg-fg p-5 text-bg shadow-[5px_5px_0_#3D5AFF] sm:rounded-[26px] sm:p-6 sm:shadow-[10px_10px_0_#3D5AFF] md:p-8">
              <div className="flex items-center justify-between border-b-2 border-dashed border-bg/20 pb-4 font-mono text-[12px] font-bold tracking-[0.08em] uppercase">
                <span>Live Estimate</span>
                <span className="rounded-full bg-spark px-3 py-1 text-bg tabular-nums">
                  {pkg.isCustom
                    ? "Custom scope"
                    : `${calculation.minDays}–${calculation.maxDays} days`}
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[12px] tracking-[0.08em] text-bg/65 uppercase">
                  {pkg.isCustom ? "Package + add-ons" : "Estimated total"}
                </p>
                {pkg.isCustom ? (
                  <p className="mt-1 font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-none tracking-[-0.03em] text-bg">
                    Custom
                    {calculation.total > 0 ? (
                      <span className="mt-1 block font-mono text-base font-bold text-bg/70">
                        + {formatINR(calculation.total)} add-ons
                      </span>
                    ) : null}
                  </p>
                ) : (
                  <p className="mt-1 font-display text-[clamp(2.5rem,5.5vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-bg">
                    <CountUp value={calculation.total} prefix="₹" duration={450} />
                    {pkg.isMonthly ? (
                      <span className="ml-1 font-mono text-sm font-bold text-bg/65">
                        /mo*
                      </span>
                    ) : null}
                  </p>
                )}
              </div>

              {!pkg.isCustom ? (
                <div className="mt-6">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11.5px] font-bold tracking-[0.07em] text-bg/70 uppercase tabular-nums">
                    <span>Typical window</span>
                    <span>
                      {calculation.minDays}–{calculation.maxDays} days
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg/12">
                    <div
                      style={{ width: `${deliveryPercent}%` }}
                      className="h-full rounded-full bg-bg transition-[width] duration-300 ease-out"
                    />
                  </div>
                </div>
              ) : null}

              <ul className="mt-6 space-y-2.5 border-t-2 border-dashed border-bg/20 pt-5 text-[14px]">
                <li className="flex items-center justify-between font-semibold">
                  <span>{pkg.name}</span>
                  <span className="tabular-nums">{pkg.priceLabel}</span>
                </li>
                {calculation.selectedAddOns.length === 0 ? (
                  <li className="font-mono text-[12px] text-bg/55 uppercase">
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
                    package: pkg.id,
                    total: String(calculation.total),
                  });
                  trackEvent("whatsapp_click", {
                    source: "estimator",
                    package: pkg.id,
                  });
                }}
                className="mt-7 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-bg px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-fg uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                Send estimate on WhatsApp
              </a>

              <p className="mt-3 text-center font-mono text-[11.5px] tracking-[0.04em] text-bg/60">
                {pkg.isMonthly
                  ? "*Add-ons are one-time unless marked monthly. Final scope confirmed on WhatsApp."
                  : "Opens WhatsApp prefilled with your package & add-ons."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Check, MessageCircle, Plus, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { DELIVERY_WINDOW, ESTIMATOR, FOUNDING_OFFER_BADGE } from "@/content";
import { calculateEstimate } from "@/lib/estimator";
import { buildWhatsAppUrl, formatINR } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

type GroupFilter = "all" | "website" | "monthly" | "bundle";

export function Estimator({ titleAs = "h2" }: { titleAs?: "h1" | "h2" } = {}) {
  const Title = titleAs;
  const [selectedPkgId, setSelectedPkgId] = useState<string>("starter");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<GroupFilter>("all");

  // "Select in estimator" links choose the package too, from another page or on this one
  useEffect(() => {
    const choose = (id: string | null | undefined) => {
      if (id && ESTIMATOR.packages.some((p) => p.id === id)) {
        setFilter("all");
        setSelectedPkgId(id);
      }
    };
    choose(new URLSearchParams(window.location.search).get("package"));
    const onClick = (e: MouseEvent) =>
      choose((e.target as HTMLElement | null)?.closest<HTMLElement>("[data-estimate-package]")?.dataset.estimatePackage);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const pkg =
    ESTIMATOR.packages.find((p) => p.id === selectedPkgId) ??
    ESTIMATOR.packages[0];

  const visiblePackages = useMemo(() => {
    if (filter === "all") return ESTIMATOR.packages;
    return ESTIMATOR.packages.filter((p) => p.kind === filter);
  }, [filter]);

  const toggleAddOn = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(
    () => calculateEstimate(pkg, ESTIMATOR.addOns, selectedIds),
    [pkg, selectedIds]
  );

  const waMessage = useMemo(() => {
    const lines = [
      "Hi Studio Nexivo, I used the founding offer estimate planner:",
      "",
      `• Package: ${pkg.name} (${pkg.priceLabel}, list ${pkg.listPriceLabel})`,
    ];
    if (calculation.selectedAddOns.length > 0) {
      lines.push("• Add-ons:");
      for (const addon of calculation.selectedAddOns) {
        lines.push(`  - ${addon.name} (+${formatINR(addon.price)})`);
      }
      lines.push(`• Add-ons subtotal: ${formatINR(calculation.addOnTotal)}`);
    } else {
      lines.push("• Add-ons: None selected");
    }

    lines.push(
      "",
      `• Estimated total: ${formatINR(calculation.total)}${pkg.isPlus ? "+" : ""}${pkg.isMonthly ? (calculation.selectedAddOns.length ? " for the first month" : " per month") : ""}`,
      ...(pkg.isMonthly ? [] : [`• Typical delivery: ${DELIVERY_WINDOW.short}`]),
      pkg.isMonthly
        ? "• Payment: monthly, in advance"
        : "• Payment model: ₹999 token → ₹3,000 after homepage design approval → balance on launch day",
      "",
      "Could we confirm scope and get started?"
    );
    return lines.join("\n");
  }, [pkg, calculation]);

  const waUrl = buildWhatsAppUrl(waMessage);

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="relative overflow-x-clip border-t border-line bg-bg py-16 md:py-20"
    >
      {/* Alias anchor so both /pricing#estimate and /pricing#estimator work */}
      <span id="estimate" className="absolute left-0 top-0" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 hidden h-72 w-72 rounded-full bg-accent/15 blur-3xl sm:block"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-spark/50 bg-spark/12 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.06em] text-spark uppercase">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {FOUNDING_OFFER_BADGE}
          </span>
          <Title
            id="estimator-heading"
            className="mt-4 max-w-[24ch] font-display text-[clamp(2.1rem,4vw,3.2rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
          >
            Pick your package.{" "}
            <span className="text-cobalt-text">See the exact total.</span>
          </Title>
          <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
            Founding price shown with regular list price struck through. Select
            any package and toggle optional add-ons — total updates instantly.
            No GST charged.
          </p>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Filter packages"
            className="mt-6 flex flex-wrap gap-2"
          >
            {(
              [
                { id: "all", label: "All packages (11)" },
                { id: "website", label: "Websites (4)" },
                { id: "bundle", label: "Launch Bundle" },
                { id: "monthly", label: "Monthly Growth (6)" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full border px-4 py-2 font-mono text-[12px] font-bold tracking-[0.06em] uppercase transition-colors ${
                    active
                      ? "border-accent bg-accent text-bg"
                      : "border-line-strong bg-surface text-fg-muted hover:border-fg/40 hover:text-fg"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Packages + Add-ons */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
              1. Choose base package
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {visiblePackages.map((item) => {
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
                        : item.highlight
                          ? "border-spark/60 bg-surface/90 hover:border-spark"
                          : "border-line-strong bg-surface/70 hover:border-fg/35"
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-display text-[17px] font-extrabold leading-[1.15] tracking-[-0.02em] text-fg">
                            {item.name}
                          </span>
                          {item.popular ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 font-mono text-[12px] font-bold tracking-[0.06em] text-bg uppercase">
                              Popular
                            </span>
                          ) : null}
                          {item.badge ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-spark px-2 py-0.5 font-mono text-[12px] font-bold tracking-[0.05em] text-bg uppercase">
                              {item.badge}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-[12px] leading-[1.4] text-fg-subtle">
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

                    <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-line pt-3 font-mono tabular-nums">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={`text-[15px] font-bold ${
                            selected ? "text-accent" : "text-cobalt-text"
                          }`}
                        >
                          {item.priceLabel}
                        </span>
                        <span className="text-[12px] text-fg-subtle line-through">
                          {item.listPriceLabel}
                        </span>
                      </div>
                      <span className="text-[12px] text-fg-subtle uppercase">
                        {item.isMonthly ? "Monthly" : DELIVERY_WINDOW.short}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected package inclusions */}
            <div className="mt-5 rounded-[18px] border border-line bg-surface/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
                  Included in {pkg.name}
                </p>
                {pkg.bonusNote ? (
                  <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[12px] font-bold text-accent uppercase">
                    Free Google Business Profile
                  </span>
                ) : null}
              </div>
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
                        ? "border-accent bg-accent/12 text-fg shadow-[0_0_0_1px_rgba(95,219,174,0.45)]"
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
                      <span className="font-bold text-accent">
                        +{formatINR(addon.price)}
                      </span>
                      <span className="text-[12px] text-fg-subtle uppercase">
                        {addon.isMonthly ? "Per month" : "One-time"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Care Plan note */}
            <div className="mt-5 flex items-start gap-3 rounded-[16px] border border-line bg-surface/50 p-4 text-[13px] text-fg-muted">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-text"
                aria-hidden="true"
              />
              <p>
                <strong className="text-fg">
                  {ESTIMATOR.carePlan.name}: {ESTIMATOR.carePlan.priceLabel}.
                </strong>{" "}
                {ESTIMATOR.carePlan.note}
              </p>
            </div>
          </div>

          {/* Right: Sticky perforated ticket summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-[22px] border-2 border-bg bg-fg p-5 text-bg shadow-[5px_5px_0_#3D5AFF] sm:rounded-[26px] sm:p-6 sm:shadow-[10px_10px_0_#3D5AFF] md:p-8">
              <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-bg/20 pb-4 font-mono text-[12px] font-bold tracking-[0.06em] uppercase">
                <span>Live Estimate</span>
                <span className="rounded-full bg-spark px-3 py-1 text-bg tabular-nums">
                  {pkg.isMonthly ? "Monthly plan" : DELIVERY_WINDOW.short}
                </span>
              </div>

              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-mono text-[12px] tracking-[0.08em] text-bg/65 uppercase">
                    {pkg.isMonthly && calculation.selectedAddOns.length > 0 ? "First month total" : "Founding total"}
                  </p>
                  {calculation.savings > 0 ? (
                    <span className="font-mono text-[12px] font-bold text-accent-sky uppercase tabular-nums">
                      Save {formatINR(calculation.savings)}
                    </span>
                  ) : null}
                </div>

                {/* Direct synchronous rendering guarantees total always equals pkg + add-ons */}
                <p
                  data-testid="estimator-total"
                  className="mt-1 font-display text-[clamp(2.5rem,5.5vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-bg tabular-nums"
                >
                  {formatINR(calculation.total)}
                  {pkg.isPlus ? "+" : ""}
                  {pkg.isMonthly && calculation.selectedAddOns.length === 0 ? (
                    <span className="ml-1 font-mono text-sm font-bold text-bg/65">
                      /mo*
                    </span>
                  ) : null}
                </p>

                <p className="mt-1.5 font-mono text-[12px] text-bg/55 line-through tabular-nums">
                  List total: {formatINR(calculation.listTotal)}
                  {pkg.isPlus ? "+" : ""}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t-2 border-dashed border-bg/20 pt-5 text-[14px]">
                <li className="flex items-center justify-between gap-2 font-semibold">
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
                      className="flex items-center justify-between gap-2 text-bg/85"
                    >
                      <span>+ {addon.name}</span>
                      <span className="font-semibold tabular-nums">
                        +{formatINR(addon.price)}
                      </span>
                    </li>
                  ))
                )}
              </ul>

              {/* Payment milestone reminder */}
              <div className="mt-5 rounded-[14px] border border-bg/15 bg-bg/[0.06] px-4 py-3 font-mono text-[12px] leading-[1.55] text-bg/80">
                 {pkg.isMonthly ? (
                  <>
                    <strong className="text-bg">Payment:</strong> monthly in advance, no GST. Add-ons are added to your first month.
                  </>
                ) : (
                  <>
                    <strong className="text-bg">Pay safely:</strong> ₹999 token → ₹3,000 after homepage design approval → balance on
                    launch day. UPI monthly instalments available. No GST.
                  </>
                )}
              </div>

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
                className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-bg px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-fg uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                Send estimate on WhatsApp
              </a>

              <p className="mt-3 text-center font-mono text-[12px] leading-[1.45] text-bg/60">
                {pkg.isMonthly
                  ? "*Monthly plan paid in advance; SEO min 3 months; ad spend paid directly to Google/Meta."
                  : "Founding offer — first 5 clients only, in exchange for a testimonial."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

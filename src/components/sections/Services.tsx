"use client";

import { ArrowUpRight, Globe, TrendingUp } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { SERVICES } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

type TabKey = "web" | "marketing";

export function Services() {
  const [activeTab, setActiveTab] = useState<TabKey>("web");
  const current = SERVICES[activeTab];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) => (prev === "web" ? "marketing" : "web"));
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip border-t border-line bg-bg py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_40%,black_25%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
              03 / Services
            </span>
            <h2
              id="services-heading"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
            >
              Build fast.{" "}
              <span className="text-stroke-fg">Grow</span>{" "}
              <span className="text-cobalt-text">louder.</span>
            </h2>
          </Reveal>

          <div
            role="tablist"
            aria-label="Service categories"
            className="inline-flex w-full rounded-full border border-line-strong bg-surface p-1.5 sm:w-auto"
          >
            {(
              [
                { key: "web", label: SERVICES.web.label, Icon: Globe },
                {
                  key: "marketing",
                  label: SERVICES.marketing.label,
                  Icon: TrendingUp,
                },
              ] as const
            ).map(({ key, label, Icon }) => {
              const selected = activeTab === key;
              return (
                <button
                  key={key}
                  id={`tab-${key}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${key}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(key)}
                  onKeyDown={onKeyDown}
                  className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.06em] uppercase transition-all duration-300 sm:flex-none sm:text-[12px] ${selected
                    ? "bg-accent text-bg shadow-[0_6px_22px_-8px_rgba(95,219,174,0.85)]"
                    : "text-fg-muted hover:text-fg"
                    }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          key={activeTab}
          className={`mt-10 grid gap-4 md:mt-12 md:gap-5 ${activeTab === "web"
            ? "grid-cols-1 md:grid-cols-3"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            }`}
        >
          {current.items.map((service, idx) => {
            const isHeroCard = activeTab === "marketing" && idx === 0;
            return (
              <article
                key={service.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] border p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1.5 md:p-7 ${isHeroCard
                  ? "border-accent/60 bg-fg text-bg shadow-[8px_8px_0_#5FDBAE] lg:col-span-2"
                  : "border-line-strong bg-surface text-fg hover:border-accent"
                  }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-[0.08em] uppercase tabular-nums ${isHeroCard
                      ? "bg-bg text-accent"
                      : "border border-line-strong bg-bg text-cobalt-text"
                      }`}
                  >
                    {service.tag}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${isHeroCard
                      ? "border-bg/20 bg-bg text-fg"
                      : "border-line-strong bg-bg text-fg-muted group-hover:border-accent group-hover:bg-accent group-hover:text-bg"
                      }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-8 md:mt-12">
                  <h3 className="font-display text-[22px] font-extrabold leading-[1.08] tracking-[-0.03em] uppercase md:text-[26px]">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-[44ch] text-[15px] leading-[1.58] ${isHeroCard ? "text-bg/80" : "text-fg-muted"
                      }`}
                  >
                    {service.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

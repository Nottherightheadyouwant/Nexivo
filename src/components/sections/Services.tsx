"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  PenTool,
  Search,
  Share2,
  Target,
  TrendingUp,
} from "lucide-react";
import { SERVICE_GROUPS } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

const ICON_MAP = {
  code: Code2,
  trending: TrendingUp,
  target: Target,
  search: Search,
  share: Share2,
  pen: PenTool,
} as const;

const GROUP_STYLES = {
  development: {
    labelClass: "text-accent",
    iconWrap: "border-accent/40 bg-accent/12 text-accent",
    cardHover: "hover:border-accent/70",
    priceClass: "text-accent border-accent/35 bg-accent/10",
  },
  marketing: {
    labelClass: "text-cobalt-text",
    iconWrap: "border-accent-sky/50 bg-accent-sky/18 text-cobalt-text",
    cardHover: "hover:border-accent-sky",
    priceClass: "text-cobalt-text border-accent-sky/40 bg-accent-sky/15",
  },
  seo: {
    labelClass: "text-spark",
    iconWrap: "border-spark/40 bg-spark/12 text-spark",
    cardHover: "hover:border-spark/70",
    priceClass: "text-spark border-spark/35 bg-spark/10",
  },
} as const;

const SERVICE_HREF: Record<string, string> = {
  "website-development": "/services/website-development",
  "digital-marketing": "/services/digital-marketing",
  "google-meta-ads": "/services/ads-management",
  "seo-maps": "/services/seo",
  "social-media-marketing": "/services/social-media",
  "content-creation": "/services/content-creation",
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip border-t border-line bg-bg py-16 md:py-20"
    >
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_40%,black_25%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
              Services &amp; Rates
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

          <Link
            href="/services"
            className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface px-5 py-2.5 font-mono text-[12px] font-bold tracking-[0.07em] text-fg uppercase transition-colors hover:border-accent hover:text-accent"
          >
            All service pages
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-14 lg:grid-cols-3 lg:gap-7">
          {SERVICE_GROUPS.map((group, gIdx) => {
            const theme = GROUP_STYLES[group.key];
            const isDev = group.key === "development";

            return (
              <Reveal key={group.key} delay={gIdx * 0.08} className="flex flex-col">
                <div className="mb-4 border-b border-line pb-3">
                  <p
                    className={`font-mono text-[12px] font-bold tracking-[0.12em] uppercase ${theme.labelClass}`}
                  >
                    {group.label}
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-3.5">
                  {group.items.map((service) => {
                    const Icon = ICON_MAP[service.icon];
                    return (
                      <Link
                        key={service.id}
                        href={SERVICE_HREF[service.id] ?? "/services"}
                        className={`group flex flex-col justify-between rounded-[20px] border border-line-strong bg-surface p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 md:p-6 ${
                          theme.cardHover
                        } ${isDev ? "h-full min-h-[250px]" : ""}`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border transition-transform duration-300 group-hover:scale-105 ${theme.iconWrap}`}
                            aria-hidden="true"
                          >
                            <Icon className="h-5 w-5" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-display text-[19px] font-extrabold leading-[1.12] tracking-[-0.025em] text-fg md:text-[21px]">
                                {service.title}
                              </h3>
                              <ArrowUpRight
                                className="mt-0.5 h-4 w-4 shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                                aria-hidden="true"
                              />
                            </div>
                            <p className="mt-1.5 text-[14px] leading-[1.5] text-fg-muted">
                              {service.subtitle}
                            </p>

                            {service.priceLabel ? (
                              <div className="mt-3 flex flex-wrap items-center gap-2 font-mono tabular-nums">
                                <span
                                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[12px] font-bold tracking-[0.06em] uppercase ${theme.priceClass}`}
                                >
                                  {service.priceLabel}
                                </span>
                                {service.listPriceLabel ? (
                                  <span className="text-[12px] text-fg-subtle line-through">
                                    {service.listPriceLabel}
                                  </span>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        </div>

                        {service.highlights ? (
                          <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-4">
                            {service.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-line-strong bg-bg px-3 py-1 font-mono text-[12px] font-semibold tracking-[0.06em] text-fg-muted uppercase"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

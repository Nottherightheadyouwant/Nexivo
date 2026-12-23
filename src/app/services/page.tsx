import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_PAGES } from "@/data/pages";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Services — Websites, SEO, Maps & Digital Marketing",
  description:
    "Explore Studio Nexivo services: Starter websites from ₹8,999, Standard ₹13,999, E-commerce ₹24,999, SEO + Maps ₹9,999/mo, Social media ₹9,999/mo, and Ads management ₹9,999/mo.",
  alternates: { canonical: `${SITE.url}/services` },
};

const ACCENT_MAP = {
  accent: "border-accent/45 hover:border-accent text-accent",
  sky: "border-accent-sky/50 hover:border-accent-sky text-cobalt-text",
  spark: "border-spark/45 hover:border-spark text-spark",
} as const;

export default function ServicesIndexPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
    ],
  };

  return (
    <section className="relative min-h-[100svh] overflow-x-clip pb-24 pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_20%,black_25%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
          Services
        </span>
        <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase">
          Everything to build &amp;{" "}
          <span className="text-cobalt-text">grow online.</span>
        </h1>
        <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.65] text-fg-muted md:text-[17px]">
          Direct 1:1 execution from our founders in Ahmedabad, India and the UK.
          Tap any service to see deliverables, setup window, and starting price.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PAGES.map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}`}
              className={`group flex h-full flex-col justify-between rounded-[22px] border bg-surface p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 md:p-7 ${ACCENT_MAP[svc.accent]}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[12px] font-bold tracking-[0.08em] uppercase">
                    {svc.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.03em] text-fg">
                  {svc.title}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-fg-muted">
                  {svc.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-line pt-4 font-mono text-[12px] tabular-nums">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold">{svc.priceLabel}</span>
                  <span className="text-[12px] text-fg-subtle line-through">
                    {svc.listPriceLabel}
                  </span>
                </div>
                <span className="text-[12px] text-fg-subtle uppercase">
                  {svc.setupLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { SERVICE_PAGES } from "@/data/pages";
import { SITE } from "@/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.description,
    alternates: { canonical: `${SITE.url}/services/${service.slug}` },
    openGraph: {
      title: `${service.seoTitle} | ${SITE.name}`,
      description: service.description,
      url: `${SITE.url}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) notFound();

  const waUrl = buildWhatsAppUrl(
    `Hi Studio Nexivo, I'm interested in ${service.title} (${service.priceLabel}). Could we discuss scope?`
  );

  const others = SERVICE_PAGES.filter((s) => s.slug !== service.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${SITE.url}/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.description,
        provider: {
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
        },
        areaServed: ["Ahmedabad", "Gujarat", "India", "London"],
      },
    ],
  };

  return (
    <section className="relative min-h-[100svh] overflow-x-clip pb-24 pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_20%,black_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-5 md:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.06em] text-fg-muted uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All services
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
              {service.category}
            </span>
            <h1 className="mt-4 break-words font-display text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-fg uppercase">
              {service.title}
            </h1>
            <p className="mt-3 font-display text-xl font-bold text-cobalt-text">
              {service.tagline}
            </p>
            <p className="mt-5 text-[16px] leading-[1.68] text-fg-muted">
              {service.description}
            </p>

            <div className="mt-8 rounded-[22px] border border-line-strong bg-surface p-6 md:p-7">
              <h2 className="font-mono text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
                What&apos;s included
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] text-fg">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.underTheHood && service.underTheHood.length > 0 ? (
              <details className="mt-5 rounded-[18px] border border-line bg-surface/55 p-5 text-[14px] text-fg-muted">
                <summary className="cursor-pointer font-mono text-[11px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
                  Under the hood (technical details)
                </summary>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  {service.underTheHood.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-[22px] border-2 border-bg bg-fg p-5 text-bg shadow-[5px_5px_0_#3D5AFF] sm:rounded-[24px] sm:p-6 sm:shadow-[10px_10px_0_#3D5AFF] md:p-8">
              <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-bg/65 uppercase">
                Founding price
              </p>
              <p className="mt-1 font-mono text-[13px] text-bg/55 line-through tabular-nums">
                List {service.listPriceLabel}
              </p>
              <p className="mt-1 font-display text-4xl font-extrabold tracking-[-0.04em] tabular-nums">
                {service.priceLabel}
              </p>
              <p className="mt-1 font-mono text-[11px] font-bold text-accent-sky uppercase">
                {service.setupLabel}
              </p>

              <div className="mt-6 border-t-2 border-dashed border-bg/20 pt-5">
                <p className="font-mono text-[10px] font-bold tracking-[0.08em] text-bg/60 uppercase">
                  Best suited for
                </p>
                <ul className="mt-3 space-y-2 text-[14px] font-medium text-bg/85">
                  {service.bestFor.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-bg px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-fg uppercase transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  {service.ctaLabel}
                </a>
                <Link
                  href="/pricing#estimate"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-bg/25 px-5 font-mono text-[11px] font-bold tracking-[0.07em] text-bg uppercase hover:bg-bg/10"
                >
                  Open full estimator
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-fg-subtle uppercase">
            Explore other services
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="rounded-full border border-line-strong bg-surface px-4 py-2 font-mono text-[11px] font-bold tracking-[0.06em] text-fg-muted uppercase transition-colors hover:border-accent hover:text-accent"
              >
                {o.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

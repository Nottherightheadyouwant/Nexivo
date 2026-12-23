import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { FOUNDING_OFFER_BADGE, SITE } from "@/content";
import { getService, SERVICES_LIST, serviceName } from "@/lib/site-data";
import {
  breadcrumbSchema,
  Container,
  CtaBand,
  Crumbs,
  FaqList,
  faqSchema,
  GhostLink,
  JsonLd,
  PageHeader,
  PageShell,
  WhatsAppButton,
} from "@/components/pages/PageParts";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SERVICES_LIST.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${serviceName(service)} in Ahmedabad`,
    description: service.subtitle,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${serviceName(service)} | ${SITE.name}`, description: service.subtitle, images: ["/opengraph-image"] },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = SERVICES_LIST.filter((s) => s.slug !== service.slug);
  const message = `Hi Studio Nexivo, I'm interested in ${serviceName(service)}. Can we talk?`;

  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: serviceName(service), path: `/services/${service.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.fullDesc,
            serviceType: serviceName(service),
            areaServed: ["India", "United Kingdom"],
            provider: { "@type": "LocalBusiness", name: SITE.name, url: SITE.url },
          },
          ...(service.faqs.length ? [faqSchema(service.faqs)] : []),
        ]}
      />
      <Container>
        <Crumbs items={[{ label: "Services", href: "/services" }, { label: serviceName(service) }]} />
        <PageHeader eyebrow={service.tag} title={service.title} intro={service.subtitle} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-[17px] leading-[1.7] text-fg-muted">{service.fullDesc}</p>

            <h2 className="mt-12 font-display text-[28px] font-extrabold tracking-[-0.03em] text-fg">What you get</h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3 rounded-[14px] border border-line bg-surface p-4 text-[15px] leading-[1.5] text-fg">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-[28px] font-extrabold tracking-[-0.03em] text-fg">How it works</h2>
            <ol className="mt-5 space-y-4">
              {service.process.map((step, idx) => (
                <li key={step.title} className="flex gap-4 rounded-[16px] border border-line p-5">
                  <span className="font-mono text-[13px] font-bold text-accent tabular-nums">{String(idx + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[17px] font-bold text-fg">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-[1.6] text-fg-muted">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            {service.underTheHood?.length ? (
              <details className="mt-8 rounded-[16px] border border-line p-5 text-[14px] text-fg-muted">
                <summary className="cursor-pointer font-semibold text-fg">Under the hood (for the technically curious)</summary>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.6]">
                  {service.underTheHood.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[22px] border border-line-strong bg-surface p-6 md:p-7 lg:sticky lg:top-28">
              <dl className="space-y-5">
                <div>
                  <dt className="text-[13px] text-fg-subtle">Price</dt>
                  <dd className="mt-1 text-[24px] font-bold leading-[1.25] text-fg">
                    {service.budget}
                    {service.listBudget ? <s className="ml-3 text-[16px] font-semibold text-fg-subtle">{service.listBudget}</s> : null}
                  </dd>
                  <dd className="mt-2 text-[13px] leading-[1.5] text-spark">{FOUNDING_OFFER_BADGE}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-fg-subtle">Timeline</dt>
                  <dd className="mt-1 text-[16px] font-semibold text-fg">{service.timeline}</dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-col gap-3">
                <WhatsAppButton message={message} label="Ask about this on WhatsApp" />
                <GhostLink href="/pricing">See all prices</GhostLink>
              </div>
            </div>
          </aside>
        </div>

        {service.faqs.length ? (
          <section className="mt-16">
            <h2 className="mb-6 font-display text-[28px] font-extrabold tracking-[-0.03em] text-fg">Questions people ask</h2>
            <FaqList faqs={service.faqs} />
          </section>
        ) : null}

        <section className="mt-16">
          <h2 className="mb-6 font-display text-[24px] font-extrabold tracking-[-0.03em] text-fg">Other services</h2>
          <ul className="flex flex-wrap gap-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/services/${other.slug}`}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-line-strong px-5 text-[14px] font-semibold text-fg hover:border-accent hover:text-accent"
                >
                  {serviceName(other)}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <CtaBand
          title={`Want to start with ${serviceName(service)}?`}
          text="Send us a message with what you do and where you are. You will talk to Jay or Saurav directly."
          message={message}
        />
      </Container>
    </PageShell>
  );
}

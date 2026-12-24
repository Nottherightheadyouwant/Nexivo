import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE } from "@/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Faq } from "@/lib/site-data";

/** Shared building blocks for the inner pages (services, pricing, blog, legal). */

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="relative overflow-x-clip bg-bg pb-24 pt-32 md:pt-40">{children}</div>;
}

export function Container({ children, narrow = false }: { children: ReactNode; narrow?: boolean }) {
  return (
    <div className={`mx-auto px-5 md:px-8 lg:px-12 ${narrow ? "max-w-[820px]" : "max-w-[1280px]"}`}>
      {children}
    </div>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-fg-subtle">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-accent">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-[44px] items-center hover:text-accent">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-fg-muted">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  accent,
  intro,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
}) {
  return (
    <header className="mb-12 md:mb-16">
      <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
        {eyebrow}
      </span>
      <h1 className="mt-5 max-w-[20ch] font-display text-[clamp(1.9rem,6vw,4.4rem)] font-extrabold leading-[1] tracking-[-0.04em] text-fg">
        {title} {accent ? <span className="text-accent">{accent}</span> : null}
      </h1>
      {intro ? <div className="mt-5 max-w-[62ch] text-[16px] leading-[1.65] text-fg-muted md:text-[18px]">{intro}</div> : null}
    </header>
  );
}

export function WhatsAppButton({ message, label = "Chat on WhatsApp" }: { message: string; label?: string }) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-bold text-bg transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle size={17} aria-hidden="true" /> {label}
    </a>
  );
}

export function GhostLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line-strong px-6 text-[15px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
    >
      {children} <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}

/** Accordion built on <details>, so it works without JavaScript and stays readable for search engines. */
export function FaqList({ faqs, headingLevel = 3 }: { faqs: { q: string; a: ReactNode }[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-surface">
      {faqs.map((faq) => (
        <details key={faq.q} className="group">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 md:px-6 [&::-webkit-details-marker]:hidden">
            <Heading className="text-[16px] font-semibold leading-[1.4] text-fg md:text-[17px]">{faq.q}</Heading>
            <span
              aria-hidden="true"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong text-accent transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="px-5 pb-5 text-[15px] leading-[1.65] text-fg-muted md:px-6">{faq.a}</div>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((item, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}

export function CtaBand({ title, text, message }: { title: string; text: string; message: string }) {
  return (
    <section className="mt-20 rounded-[28px] border border-line-strong bg-surface p-7 md:mt-24 md:p-12">
      <h2 className="max-w-[18ch] font-display break-words text-[clamp(1.5rem,4vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-fg">
        {title}
      </h2>
      <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.6] text-fg-muted">{text}</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton message={message} />
        <GhostLink href="/pricing#estimate">Get a free estimate</GhostLink>
      </div>
      <p className="mt-5 text-[13px] text-fg-subtle">{SITE.hoursDisplay}</p>
    </section>
  );
}

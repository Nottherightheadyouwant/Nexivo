import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/content";
import { Container, Crumbs, PageHeader, PageShell } from "@/components/pages/PageParts";

export const LEGAL_LAST_UPDATED = "20 December 2026";

const LEGAL_LINKS = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Policy" },
];

export function LegalPage({
  current,
  title,
  intro,
  sections,
}: {
  current: string;
  title: string;
  intro: string;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <PageShell>
      <Container narrow>
        <Crumbs items={[{ label: title }]} />
        <PageHeader eyebrow="Legal" title={title} intro={<p>Last updated: {LEGAL_LAST_UPDATED}. {intro}</p>} />
        <div className="space-y-10 text-[16px] leading-[1.75] text-fg-muted [&_a]:font-semibold [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_li]:mt-2 [&_strong]:text-fg [&_ul]:list-disc [&_ul]:pl-6">
          {sections.map((section, idx) => (
            <section key={section.heading}>
              <h2 className="mb-3 flex items-baseline gap-3 font-display text-[22px] font-extrabold tracking-[-0.02em] text-fg">
                <span className="font-mono text-[13px] text-accent">{String(idx + 1).padStart(2, "0")}</span>
                {section.heading}
              </h2>
              {section.body}
            </section>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-[14px] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-fg-subtle">
            Questions? Email <a className="font-semibold text-accent" href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {LEGAL_LINKS.filter((l) => l.href !== current).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-[44px] items-center text-fg-muted hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </PageShell>
  );
}

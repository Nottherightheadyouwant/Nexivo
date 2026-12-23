import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageShell } from "@/components/pages/PageParts";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description: "This page does not exist. Find our services, pricing and contact details instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageShell>
      <Container narrow>
        <p className="font-mono text-[13px] font-bold text-accent">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,6vw,4rem)] font-extrabold leading-[1] tracking-[-0.04em] text-fg">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 max-w-[50ch] text-[17px] leading-[1.6] text-fg-muted">
          It may have moved. These are the pages most people are looking for:
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {[
            ["/", "Home"],
            ["/services", "Services"],
            ["/pricing", "Pricing"],
            ["/blog", "Blog"],
            ["/contact", "Contact"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-line-strong px-5 font-semibold text-fg hover:border-accent hover:text-accent">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </PageShell>
  );
}

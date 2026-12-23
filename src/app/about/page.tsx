import type { Metadata } from "next";
import { Founders } from "@/components/sections/Founders";
import { PaymentModel } from "@/components/sections/PaymentModel";
import { Work } from "@/components/sections/Work";
import { JourneySection } from "@/components/journey/JourneySection";
import { FOUNDERS, SITE } from "@/content";

export const metadata: Metadata = {
  title: "About Us — India & London Founders",
  description:
    "Meet Jay (India Head) and Saurav (London Head), founders of Studio Nexivo. Direct 1:1 websites, SEO, and digital growth across India and London.",
  alternates: { canonical: `${SITE.url}/about` },
};

export default function AboutPage() {
  const hasCredentials = FOUNDERS.some((f) => Boolean(f.experienceNote));

  return (
    <div className="pt-16 md:pt-20">
      <Founders />
      <section
        aria-label="How we work with founders"
        className="border-t border-line bg-surface/50 py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[20px] border border-line bg-bg p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.07em] text-accent uppercase">
                Direct 1:1 Accountability
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-fg-muted">
                No junior handoffs or ticket queues. You speak directly with{" "}
                {FOUNDERS[0].name} and {FOUNDERS[1].name} from first message to
                launch day.
              </p>
            </div>
            <div className="rounded-[20px] border border-line bg-bg p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.07em] text-cobalt-text uppercase">
                Full Ownership Guarantee
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-fg-muted">
                Website hamesha aapki hai — your domain is registered in your
                own name from day 1 with transparent renewal pricing.
              </p>
            </div>
            <div className="rounded-[20px] border border-line bg-bg p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.07em] text-spark uppercase">
                Background &amp; Track Record
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-fg-muted">
                {hasCredentials
                  ? FOUNDERS.map((f) => f.experienceNote).filter(Boolean).join(" ")
                  : `Serving growing businesses from ${SITE.location.city}, ${SITE.location.country} and London — ${SITE.proof.projectsLaunched} live client projects showcased below.`}
              </p>
            </div>
          </div>
        </div>
      </section>
      <PaymentModel showLaunchBundle={false} />
      <JourneySection />
      <Work />
    </div>
  );
}

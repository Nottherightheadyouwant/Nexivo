import type { Metadata } from "next";
import { SITE, WORK } from "@/content";
import { Founders } from "@/components/sections/Founders";
import { breadcrumbSchema, Container, CtaBand, Crumbs, JsonLd, PageHeader } from "@/components/pages/PageParts";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Studio Nexivo is a two-founder web and SEO studio. Jay Parmar in Ahmedabad leads design and development; Saurav Vaghela in the UK leads SEO and growth.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-bg pt-32 md:pt-40">
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <Container>
        <Crumbs items={[{ label: "About" }]} />
        <PageHeader
          eyebrow="About"
          title="Two founders."
          accent="No middlemen."
          intro={
            <>
              <p>
                Studio Nexivo is a small studio run by Jay Parmar in Ahmedabad and Saurav Vaghela in the UK. Jay designs and builds the
                websites. Saurav looks after search, Google Maps and ads.
              </p>
              <p className="mt-4">
                We work with local businesses such as clinics, salons, shops and coaching classes. You talk to us directly, from the first
                message to launch and after.
              </p>
            </>
          }
        />
      </Container>
      <Founders />
      <Container>
        <ul className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["Direct with the founders", "No junior handoffs or ticket queues. You speak with Jay and Saurav from first message to launch day."],
            ["Website hamesha aapki hai", "Your domain is registered in your own name from day 1, and the renewal price is clear before you start."],
            ["Work you can see", `${SITE.proof.projectsLaunched} client projects so far: ${WORK.map((w) => w.name).join(", ")}.`],
          ].map(([title, text]) => (
            <li key={title} className="rounded-[20px] border border-line bg-surface p-6">
              <h2 className="text-[17px] font-bold text-fg">{title}</h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-fg-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
      <div className="pb-24">
        <Container>
          <CtaBand
            title="Want to work with us?"
            text="Tell us about your business on WhatsApp and we will reply within 2 working hours, Monday to Saturday."
            message="Hi Studio Nexivo, I'd like to talk about a project."
          />
        </Container>
      </div>
    </div>
  );
}

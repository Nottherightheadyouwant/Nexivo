import type { Metadata } from "next";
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
      <div className="pb-24">
        <Container>
          <CtaBand
            title="Want to work with us?"
            text="Tell us about your business on WhatsApp and we will reply Monday to Saturday."
            message="Hi Studio Nexivo, I'd like to talk about a project."
          />
        </Container>
      </div>
    </div>
  );
}

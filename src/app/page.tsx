import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StatementBand } from "@/components/sections/StatementBand";
import { Services } from "@/components/sections/Services";
import { JourneySection } from "@/components/journey/JourneySection";
import { Work } from "@/components/sections/Work";
import { PaymentModel } from "@/components/sections/PaymentModel";
import { Estimator } from "@/components/sections/Estimator";
import { AuditTool } from "@/components/sections/AuditTool";
import { Founders } from "@/components/sections/Founders";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatementBand />
      <Services />
      <PaymentModel />
      <JourneySection />
      <Work />
      <Estimator />
      <AuditTool />
      <Founders />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}

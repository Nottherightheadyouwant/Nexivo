import type { Metadata } from "next";
import { Estimator } from "@/components/sections/Estimator";
import { Faq } from "@/components/sections/Faq";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Pricing & Project Estimate Planner",
  description:
    "Transparent pricing for Studio Nexivo web development (Starter ₹7,000, Standard ₹12,000, Redesign from ₹8,000), SEO, ads, social media, and optional add-ons.",
  alternates: { canonical: `${SITE.url}/pricing` },
};

export default function PricingPage() {
  return (
    <div className="pt-16 md:pt-20">
      <Estimator titleAs="h1" />
      <Faq />
    </div>
  );
}

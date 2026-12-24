import type { Metadata } from "next";
import { Estimator } from "@/components/sections/Estimator";
import { PaymentModel } from "@/components/sections/PaymentModel";
import { Faq } from "@/components/sections/Faq";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Pricing & Founding Offer Estimate Planner",
  description:
    "Founding offer pricing for Studio Nexivo: Starter website ₹8,999 (list ₹12,999), Standard ₹13,999, Redesign ₹9,999+, E-commerce ₹24,999, SEO + Maps ₹9,999/mo, Launch Bundle ₹39,999. Start with ₹999 token.",
  alternates: { canonical: `${SITE.url}/pricing` },
};

export default function PricingPage() {
  return (
    <div className="pt-10 md:pt-12">
      <Estimator titleAs="h1" />
      <PaymentModel />
      <Faq />
    </div>
  );
}

import type { Metadata } from "next";
import { Founders } from "@/components/sections/Founders";
import { Work } from "@/components/sections/Work";
import { JourneySection } from "@/components/journey/JourneySection";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "About Us — India & London Founders",
  description:
    "Meet Jay (India Head) and Saurav (London Head), founders of Studio Nexivo. Direct 1:1 web design, SEO, and digital growth across India and London.",
  alternates: { canonical: `${SITE.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="pt-16 md:pt-20">
      <Founders />
      <JourneySection />
      <Work />
    </div>
  );
}

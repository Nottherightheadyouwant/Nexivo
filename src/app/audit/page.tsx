import type { Metadata } from "next";
import { AuditTool } from "@/components/sections/AuditTool";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Free Homepage Sample & Website Speed Check",
  description:
    "No website yet? Get a free homepage sample on WhatsApp. Already have a site? Run a free loading speed and Google SEO check.",
  alternates: { canonical: `${SITE.url}/audit` },
};

export default function AuditPage() {
  return (
    <div className="pt-16 md:pt-20">
      <AuditTool titleAs="h1" />
    </div>
  );
}

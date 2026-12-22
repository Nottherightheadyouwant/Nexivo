import type { Metadata } from "next";
import { AuditTool } from "@/components/sections/AuditTool";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Free Website Speed & SEO Audit",
  description:
    "Run a free Google PageSpeed Insights audit on your website for mobile or desktop — performance, accessibility, SEO, and Core Web Vitals.",
  alternates: { canonical: `${SITE.url}/audit` },
};

export default function AuditPage() {
  return (
    <div className="pt-16 md:pt-20">
      <AuditTool titleAs="h1" />
    </div>
  );
}

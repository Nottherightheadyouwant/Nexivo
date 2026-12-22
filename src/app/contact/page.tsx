import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Contact Studio Nexivo",
  description:
    "Contact Studio Nexivo in Ahmedabad, India & the UK via WhatsApp (+91 97244 70737), email (studio.nexivo@gmail.com), or our quick enquiry form.",
  alternates: { canonical: `${SITE.url}/contact` },
};

export default function ContactPage() {
  return (
    <div className="pt-16 md:pt-20">
      <Contact titleAs="h1" />
    </div>
  );
}

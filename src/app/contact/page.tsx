import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact Studio Nexivo in Ahmedabad, India & the UK via call or WhatsApp (${SITE.contact.whatsappDisplay}), email (${SITE.contact.email}), or our quick enquiry form. ${SITE.responsePromise}.`,
  alternates: { canonical: `${SITE.url}/contact` },
};

export default function ContactPage() {
  return (
    <div className="pt-16 md:pt-20">
      <Contact titleAs="h1" />
    </div>
  );
}

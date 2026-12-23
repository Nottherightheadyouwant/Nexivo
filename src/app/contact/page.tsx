import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Contact Studio Nexivo",
  description: `Contact Studio Nexivo in Ahmedabad, India & London via call or WhatsApp (${SITE.contact.whatsappDisplay}), email (${SITE.contact.email}), or our quick enquiry form. ${SITE.responsePromise}.`,
  alternates: { canonical: `${SITE.url}/contact` },
};

export default function ContactPage() {
  return (
    <div className="pt-16 md:pt-20">
      <Contact />
    </div>
  );
}

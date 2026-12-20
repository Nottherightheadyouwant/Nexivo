import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, and protects information submitted through studionexivo.com.`,
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      description="We collect only what is needed to respond to your enquiry or run a requested website audit. No accounts, no ad-tech tracking profiles, and we never sell your data."
      activePath="/privacy"
    >
      <section>
        <h2>1. Information you give us</h2>
        <p>
          When you submit our Contact form or Book Consultation form, we
          collect the details you type:
        </p>
        <ul>
          <li>Your name</li>
          <li>Your WhatsApp number or email address</li>
          <li>Project type, budget range, timeline, and message notes</li>
        </ul>
        <p className="mt-2">
          Form submissions are processed through <strong>Web3Forms</strong> and
          delivered directly to <strong>{SITE.contact.email}</strong>.
        </p>
      </section>

      <section>
        <h2>2. Free website audit requests</h2>
        <p>
          When you run the PageSpeed audit tool, the public website URL you
          enter is forwarded to <strong>Google PageSpeed Insights</strong> to
          retrieve Lighthouse scores and Core Web Vitals. We do not store your
          audited URLs in a database.
        </p>
      </section>

      <section>
        <h2>3. WhatsApp &amp; external communication</h2>
        <p>
          Clicking a WhatsApp button opens a prefilled chat with{" "}
          {SITE.contact.whatsappDisplay} inside WhatsApp. Messages sent on
          WhatsApp or Instagram are governed by Meta&apos;s own privacy terms.
        </p>
      </section>

      <section>
        <h2>4. How we use your information</h2>
        <ul>
          <li>To respond to your enquiry or consultation request 1:1</li>
          <li>To prepare project estimates, proposals, and delivery plans</li>
          <li>To maintain and improve website speed, reliability, and UX</li>
        </ul>
        <p className="mt-2">
          We <strong>do not sell, rent, or trade</strong> your personal
          information with third parties.
        </p>
      </section>

      <section>
        <h2>5. Data retention &amp; your rights</h2>
        <p>
          We keep enquiry emails only for as long as needed to handle your
          request, active project, or legal/accounting requirements. You may
          request access to, correction of, or deletion of your submitted
          contact details at any time by emailing{" "}
          <strong>{SITE.contact.email}</strong>.
        </p>
      </section>

      <section>
        <h2>6. Changes to this policy</h2>
        <p>
          We may update this Privacy Policy as our tools or services evolve. Any
          updates will be posted on this page with an updated effective date.
        </p>
      </section>
    </LegalLayout>
  );
}

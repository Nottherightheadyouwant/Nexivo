import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { SITE } from "@/content";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms & Conditions",
  description: `Terms and conditions governing use of the ${SITE.name} website, free tools, and services.`,
};

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal · Terms"
      title="Terms & Conditions"
      description="Clear terms covering the use of studionexivo.com, our free estimate planner and PageSpeed audit tool, and how project engagements work."
      activePath="/terms"
    >
      <section>
        <h2>1. About Studio Nexivo</h2>
        <p>
          This website is operated by <strong>{SITE.name}</strong>, a web
          design, SEO, and digital marketing studio based in Ahmedabad, India,
          serving clients across India and the UK. By accessing or using this
          site, you agree to these Terms &amp; Conditions.
        </p>
      </section>

      <section>
        <h2>2. Founding offer, estimates &amp; pricing</h2>
        <p>
          The free estimate planner calculates totals from our founding offer
          package prices plus any selected add-ons. Prices shown are final with
          no GST charged. Founding pricing applies to the first 5 clients only,
          in exchange for a testimonial.
        </p>
        <ul>
          <li>
            <strong>Website milestones:</strong> ₹999 token to start, ₹3,000
            after homepage design approval, and the remaining balance on launch
            day (or easy monthly UPI instalments where agreed).
          </li>
          <li>
            <strong>Monthly plans:</strong> Paid in advance. SEO + Maps (Local
            Growth) has a 3-month minimum. Ad spend is paid directly by the
            client to Google or Meta.
          </li>
          <li>
            <strong>Domain &amp; hosting:</strong> Year 1 included; domain is
            registered in the client&apos;s own name from day 1. Renewal is
            ~₹4,999/year with our Care Plan or payable directly to the
            registrar.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Project scope &amp; delivery</h2>
        <ul>
          <li>
            Standard delivery timelines (typically 10–21 days) depend on timely
            receipt of client copy, logos, brand assets, and feedback.
          </li>
          <li>
            Additional features, extra pages, or third-party integrations added
            after scope agreement may adjust cost and delivery dates.
          </li>
          <li>
            Clients are responsible for ensuring they hold rights to any text,
            images, logos, or media supplied to us for publication.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Free website audit tool</h2>
        <p>
          Our PageSpeed-based audit tool displays third-party diagnostic data
          returned by Google PageSpeed Insights. Scores fluctuate over time due
          to network conditions, hosting, and third-party scripts and are
          provided on an &ldquo;as-is&rdquo; informational basis.
        </p>
      </section>

      <section>
        <h2>5. Intellectual property</h2>
        <p>
          Unless agreed otherwise, all original branding, layout, copy, and code
          on this website belong to {SITE.name}. Ownership and usage rights for
          client deliverables transfer as defined in the written project
          agreement once full payment is completed.
        </p>
      </section>

      <section>
        <h2>6. External links &amp; liability</h2>
        <p>
          This site links to external services such as WhatsApp, Instagram, and
          client websites. We are not responsible for the content or practices
          of third-party platforms. To the maximum extent permitted by law,{" "}
          {SITE.name} is not liable for indirect or consequential losses arising
          from use of this site.
        </p>
      </section>

      <section>
        <h2>7. Governing law</h2>
        <p>
          These terms are governed by the laws of India, with courts in
          Ahmedabad, Gujarat having jurisdiction, without prejudice to mandatory
          consumer protections that may apply in your location.
        </p>
      </section>
    </LegalLayout>
  );
}

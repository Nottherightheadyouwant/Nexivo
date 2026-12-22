import type { Metadata } from "next";
import { SITE } from "@/content";
import { LegalPage } from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Studio Nexivo collects, uses and protects personal data, under India's Digital Personal Data Protection Act 2023 and UK data protection law.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const email = <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>;
  return (
    <LegalPage
      current="/privacy"
      title="Privacy Policy"
      intro={`This policy explains what personal data ${SITE.name} collects when you use studionexivo.com or contact us, why, and the choices you have.`}
      sections={[
        {
          heading: "Who we are",
          body: (
            <>
              <p>
                {SITE.name} is a web design and digital marketing studio run by two founders: Jay Parmar in {SITE.location.city},{" "}
                {SITE.location.region}, India, and Saurav Vaghela in the United Kingdom. We decide how the personal data described here
                is used.
              </p>
              <p className="mt-3">
                For any privacy question or complaint, contact our grievance officer, Saurav Vaghela, at {email}. We follow India&apos;s
                Digital Personal Data Protection Act, 2023 and, for visitors and clients in the UK, the UK GDPR and the Data Protection
                Act 2018.
              </p>
            </>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <ul>
              <li>
                <strong>Contact and consultation forms:</strong> your name, phone, WhatsApp number or email, the service you need, and
                your budget, timeline and message if you add them.
              </li>
              <li>
                <strong>WhatsApp, email and Instagram:</strong> your number or address and the messages you send us.
              </li>
              <li>
                <strong>Estimate planner:</strong> the options you pick stay in your browser unless you choose to send them to us on
                WhatsApp.
              </li>
              <li>
                <strong>Website audit tool:</strong> the website address you enter, which we pass to Google PageSpeed Insights to run the
                test. We do not store it.
              </li>
              <li>
                <strong>Analytics, only if you accept cookies:</strong> pages visited, approximate location, device and browser type,
                how you found the site, and clicks on buttons such as WhatsApp, collected by Google Analytics through Google Tag Manager.
              </li>
              <li>
                <strong>Technical logs:</strong> our host, Vercel, keeps standard server logs (such as IP address, browser and time of
                visit) for a short time to run and secure the site.
              </li>
            </ul>
          ),
        },
        {
          heading: "Why we use it, and on what basis",
          body: (
            <ul>
              <li>
                <strong>To reply to you and prepare quotes:</strong> because you asked us to (your consent, and for UK visitors also steps
                before a contract).
              </li>
              <li>
                <strong>To deliver projects we agree on:</strong> to perform our contract with you.
              </li>
              <li>
                <strong>To understand how the site is used:</strong> only with your consent through the cookie banner.
              </li>
              <li>
                <strong>To keep the site and forms secure and free of spam:</strong> our legitimate interest in running a safe website.
              </li>
            </ul>
          ),
        },
        {
          heading: "Who else handles your data",
          body: (
            <>
              <p>We never sell or rent your personal data. We use these services to run the website and reply to you:</p>
              <ul className="mt-3">
                <li><strong>Google:</strong> Google Sheets and Apps Script (where enquiries are saved), Gmail, Google Analytics and Tag Manager (only with consent), and PageSpeed Insights.</li>
                <li><strong>Web3Forms:</strong> emails form messages to us.</li>
                <li><strong>Vercel:</strong> hosts the website.</li>
                <li><strong>Meta (WhatsApp, Instagram):</strong> when you message us there.</li>
              </ul>
              <p className="mt-3">
                Some of these providers store data on servers outside India and the UK, including in the United States. They process it
                for us under their own terms and safeguards.
              </p>
            </>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <ul>
              <li>Enquiries that do not become projects: up to 24 months after our last message, then deleted.</li>
              <li>Client project records and invoices: as long as tax and accounting law requires (usually 6 to 8 years).</li>
              <li>Google Analytics data: 14 months.</li>
            </ul>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <>
              <p>
                You can ask for a copy or summary of the personal data we hold about you, ask us to correct, update or delete it, withdraw
                consent at any time (for example by changing your cookie choice with &ldquo;Cookie settings&rdquo; in the footer), and,
                under Indian law, nominate someone to act for you. UK visitors can also object to processing and ask us to restrict it.
              </p>
              <p className="mt-3">
                Email {email} and we will reply within 30 days. If you are unhappy with our answer, you can complain to the Data
                Protection Board of India, or in the UK to the Information Commissioner&apos;s Office (ico.org.uk).
              </p>
            </>
          ),
        },
        {
          heading: "Children",
          body: <p>Our services are for businesses. We do not knowingly collect data from anyone under 18.</p>,
        },
        {
          heading: "Changes to this policy",
          body: <p>If we change how we use personal data, we will update this page and the date at the top.</p>,
        },
      ]}
    />
  );
}

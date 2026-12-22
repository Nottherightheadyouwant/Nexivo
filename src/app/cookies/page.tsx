import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies and browser storage studionexivo.com uses, and how to change your choice.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage
      current="/cookies"
      title="Cookie Policy"
      intro="This page lists every cookie and piece of browser storage studionexivo.com uses."
      sections={[
        {
          heading: "Your choice",
          body: (
            <p>
              The first time you visit, a banner asks whether we may use analytics cookies. Nothing from Google loads until you press
              Accept. You can change your mind at any time with &ldquo;Cookie settings&rdquo; in the footer.
            </p>
          ),
        },
        {
          heading: "Analytics cookies (only if you accept)",
          body: (
            <ul>
              <li>
                <strong>Google Tag Manager and Google Analytics 4:</strong> count visits and show which pages and buttons are used, with
                cookies such as <code>_ga</code> and <code>_ga_*</code> that last up to 2 years.
              </li>
              <li>
                Tag Manager may also load other measurement tags we set up, such as Google Ads or Meta conversion tags, which can set
                their own cookies. They follow the same choice.
              </li>
            </ul>
          ),
        },
        {
          heading: "Storage the site needs (always on)",
          body: (
            <ul>
              <li>
                <strong>Cookie choice</strong> (<code>nexivo_cookie_consent_v1</code>, local storage): remembers your answer to the
                banner.
              </li>
              <li>
                <strong>Intro animation</strong> (<code>nexivo_intro_seen_v1</code>, session storage): stops the opening animation
                replaying on every page. It is deleted when you close the tab.
              </li>
              <li>
                <strong>Blog admin sign-in</strong> (<code>nexivo_admin</code> cookie): only set for the two founders when they sign in
                to edit the blog.
              </li>
            </ul>
          ),
        },
        {
          heading: "Third-party services",
          body: (
            <p>
              The audit tool sends the address you enter to Google PageSpeed Insights. WhatsApp, Instagram and the client websites we
              link to open in a new tab and follow their own cookie policies.
            </p>
          ),
        },
        {
          heading: "Managing cookies in your browser",
          body: (
            <p>
              You can also block or delete cookies in your browser settings, or install Google&apos;s{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                Analytics opt-out add-on
              </a>
              . The website works fully without analytics cookies.
            </p>
          ),
        },
      ]}
    />
  );
}

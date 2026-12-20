import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `How ${SITE.name} uses essential browser storage and cookies on studionexivo.com.`,
};

export default function CookiesPage() {
  return (
    <LegalLayout
      eyebrow="Legal · Cookies"
      title="Cookie Policy"
      description="We keep browser storage minimal. This site has no logins, no cross-site ad trackers, and uses only lightweight storage needed for smooth navigation."
      activePath="/cookies"
    >
      <section>
        <h2>1. What we store in your browser</h2>
        <ul>
          <li>
            <strong>Intro animation flag (`sessionStorage`):</strong> When you
            first open the site, a temporary key (<code>nexivo_intro_seen_v1</code>)
            is saved for that browser tab session only so the logo intro does
            not replay every time you navigate back to the home page. It is
            automatically cleared when you close the tab.
          </li>
          <li>
            <strong>No advertising or login cookies:</strong> {SITE.name} does
            not set user-authentication cookies, shopping-cart tracking cookies,
            or third-party retargeting cookies on this website.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Analytics</h2>
        <p>
          If privacy-friendly analytics are enabled (such as Vercel Analytics,
          Plausible, or Umami), they are used strictly to measure aggregate
          performance and core actions (estimate planner and WhatsApp clicks)
          without building personal profiles across sites.
        </p>
      </section>

      <section>
        <h2>3. Third-party services</h2>
        <p>
          External links and services triggered when you interact with them —
          such as <strong>WhatsApp</strong>, <strong>Instagram</strong>,{" "}
          <strong>Web3Forms</strong>, or{" "}
          <strong>Google PageSpeed Insights</strong> — operate under their own
          cookie and privacy policies.
        </p>
      </section>

      <section>
        <h2>4. Managing browser storage &amp; cookies</h2>
        <p>
          You can clear or block cookies and <code>sessionStorage</code> at any
          time through your browser settings. Blocking essential storage will
          not prevent you from reading the website, though the logo intro may
          replay on reloads.
        </p>
      </section>
    </LegalLayout>
  );
}

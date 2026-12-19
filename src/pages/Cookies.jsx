import React from 'react';
import { Cookie } from 'lucide-react';
import LegalPage from '../components/LegalPage';
import { listStyle } from '../components/legalStyles';
import { SITE } from '../config/site';

export default function Cookies() {
  const sections = [
    {
      heading: 'What are cookies?',
      body: (
        <p>
          Cookies are small text files a website saves in your browser. They help sites work and tell owners how their pages are used.
        </p>
      ),
    },
    {
      heading: 'Cookies we use',
      body: (
        <ul style={listStyle}>
          <li>
            <strong>Analytics cookies (Google Analytics, loaded through Google Tag Manager):</strong> count visits and show which pages
            are popular, using cookies such as <code>_ga</code>. This helps us improve the site.
          </li>
          <li>
            <strong>Other measurement tags:</strong> Google Tag Manager can also load tags we set up for measuring marketing, such as
            Google Ads or Meta conversion tags. Any of these may set their own cookies.
          </li>
        </ul>
      ),
    },
    {
      heading: 'Third-party services',
      body: (
        <p>
          Pages load fonts from Google Fonts, and the Website Health Check sends the address you enter to Google PageSpeed Insights.
          When you click a WhatsApp button, WhatsApp opens in a new tab and its own cookie policy applies.
        </p>
      ),
    },
    {
      heading: 'Managing cookies',
      body: (
        <p>
          You can block or delete cookies in your browser settings, and you can opt out of Google Analytics with Google's{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">browser add-on</a>.
          The website still works without analytics cookies.
        </p>
      ),
    },
  ];

  return (
    <LegalPage
      current="/cookies"
      icon={<Cookie size={16} />}
      eyebrow="Cookie Management"
      titleStart="Cookie"
      titleAccent="Policy"
      summary={`How ${SITE.url.replace('https://www.', '')} uses cookies.`}
      intro={`This page explains how ${SITE.name} uses cookies and similar technologies on this website.`}
      sections={sections}
      banner={{
        title: 'Questions about cookies?',
        text: 'We are happy to explain what we track and why.',
        cta: 'Email us',
        subject: 'Question about cookies',
      }}
    />
  );
}

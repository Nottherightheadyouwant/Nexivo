import React from 'react';
import { Lock } from 'lucide-react';
import LegalPage from '../components/LegalPage';
import { listStyle } from '../components/legalStyles';
import { SITE } from '../config/site';

export default function Privacy() {
  const sections = [
    {
      heading: 'Who we are',
      body: (
        <p>
          {SITE.name} is a web design and digital marketing studio based in {SITE.city}, {SITE.region}, India. We decide how the
          personal data described here is used, and we follow India's Digital Personal Data Protection Act, 2023. You can reach us
          about anything in this policy at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      ),
    },
    {
      heading: 'What we collect',
      body: (
        <ul style={listStyle}>
          <li><strong>Contact form:</strong> your name, phone or WhatsApp number, email address (optional), the service you need and your message.</li>
          <li><strong>Brochure form:</strong> your name and email address.</li>
          <li><strong>WhatsApp:</strong> when you message us, we receive your number and the messages you send.</li>
          <li><strong>Website Health Check:</strong> the website address you enter, which is sent to Google PageSpeed Insights to run the test. We do not store it.</li>
          <li><strong>Analytics:</strong> pages visited, rough location, device and browser details and how you arrived, collected by Google Analytics using cookies. See our <a href="/cookies">Cookie Policy</a>.</li>
        </ul>
      ),
    },
    {
      heading: 'How we use it',
      body: (
        <ul style={listStyle}>
          <li>To reply to your enquiry, send the brochure you asked for, and prepare quotes and proposals.</li>
          <li>To deliver and support projects we agree with you.</li>
          <li>To understand which pages are useful and improve the website.</li>
          <li>To keep the website and forms safe from spam and misuse.</li>
        </ul>
      ),
    },
    {
      heading: 'Where it is stored and who sees it',
      body: (
        <p>
          Form enquiries are saved to a private Google Sheet that only the founders can open, and brochure emails are sent through our
          email provider. We use Google (Analytics, PageSpeed Insights, Sheets), WhatsApp and our website host to run these services,
          and they process data for us under their own terms, sometimes on servers outside India. We never sell or rent your personal
          data.
        </p>
      ),
    },
    {
      heading: 'How long we keep it',
      body: (
        <p>
          We keep enquiry details for as long as we need them to talk to you about your project, and for up to 2 years after our last
          contact, unless the law requires us to keep them longer. Client project records are kept for as long as tax and accounting
          rules require.
        </p>
      ),
    },
    {
      heading: 'Your rights',
      body: (
        <p>
          You can ask us for a summary of the personal data we hold about you, ask us to correct or delete it, withdraw your consent at
          any time, and raise a complaint. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will reply within 30 days. If
          you are not happy with our answer, you can contact the Data Protection Board of India.
        </p>
      ),
    },
    {
      heading: 'Changes to this policy',
      body: (
        <p>
          If we change how we use personal data, we will update this page and the date at the top.
        </p>
      ),
    },
  ];

  return (
    <LegalPage
      current="/privacy"
      icon={<Lock size={16} />}
      eyebrow="Data Privacy & Protection"
      titleStart="Privacy"
      titleAccent="Policy"
      summary="How we collect, use and protect your personal data."
      intro={`This policy explains what personal data ${SITE.name} collects when you use ${SITE.url.replace('https://', '')} or contact us, and how we use it.`}
      sections={sections}
      banner={{
        title: 'Want to see, correct or delete your data?',
        text: 'Email us and we will handle your request within 30 days.',
        cta: 'Email us',
        subject: 'Privacy request',
      }}
    />
  );
}

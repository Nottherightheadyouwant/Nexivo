import React from 'react';
import { ShieldCheck } from 'lucide-react';
import LegalPage from '../components/LegalPage';
import { listStyle } from '../components/legalStyles';
import { SITE } from '../config/site';

export default function Terms() {
  const sections = [
    {
      heading: 'Acceptance of Terms',
      body: (
        <p>
          By using this website or approving a project estimate or proposal from {SITE.name}, you agree to these terms.
          If you do not agree, please do not use our website or services.
        </p>
      ),
    },
    {
      heading: 'Scope of Services & Deliverables',
      body: (
        <ul style={listStyle}>
          <li>{SITE.name} provides website design and development, search engine optimisation (SEO), paid advertising, social media and content services.</li>
          <li>The exact scope, deliverables, timeline and price for each project are set out in a written proposal or quote.</li>
          <li>Work requested outside the agreed scope is quoted separately before it starts.</li>
          <li>Prices, timelines and the estimator on this website are a guide. The written proposal is what applies.</li>
        </ul>
      ),
    },
    {
      heading: 'Payment Terms',
      body: (
        <ul style={listStyle}>
          <li>Website projects need a 50% advance to start, with the remaining 50% due after final review and before go-live, unless the proposal says otherwise.</li>
          <li>Invoices are payable within 7 calendar days unless agreed otherwise in writing.</li>
          <li>Advertising budgets paid to Google, Meta or other platforms are separate from our fees.</li>
        </ul>
      ),
    },
    {
      heading: 'Intellectual Property Rights',
      body: (
        <p>
          Once all project fees are paid, the custom code, layouts and creative assets made specifically for you belong to you.
          {SITE.name} keeps the rights to its general frameworks, reusable tools and third-party libraries.
        </p>
      ),
    },
    {
      heading: 'Results',
      body: (
        <p>
          We work hard to improve your website's speed, search visibility and leads, but rankings, traffic and sales depend on things
          outside our control, such as search engine updates and competition. We do not guarantee specific rankings or results unless
          a proposal says so in writing.
        </p>
      ),
    },
    {
      heading: 'Limitation of Liability',
      body: (
        <p>
          {SITE.name} is not liable for outages of third-party hosting, changes to search engine or advertising platform rules, or
          changes to external services and APIs that are outside our direct control.
        </p>
      ),
    },
    {
      heading: 'Governing Law',
      body: (
        <p>
          These terms are governed by the laws of India. Any dispute will be handled by the courts of {SITE.city}, {SITE.region}.
        </p>
      ),
    },
  ];

  return (
    <LegalPage
      current="/terms"
      icon={<ShieldCheck size={16} />}
      eyebrow="Legal & Governance"
      titleStart="Terms &"
      titleAccent="Conditions"
      summary="The terms that apply to this website and our services."
      intro={`Welcome to ${SITE.name}. These terms apply when you use ${SITE.url.replace('https://', '')} or work with us on a project.`}
      sections={sections}
      banner={{
        title: 'Questions about these terms?',
        text: 'Email us and we will be happy to explain anything.',
        cta: 'Email us',
        subject: 'Question about your terms',
      }}
    />
  );
}

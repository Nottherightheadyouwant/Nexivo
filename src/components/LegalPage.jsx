import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE } from '../config/site';

const LEGAL_LAST_UPDATED = '19 December 2026';

const LEGAL_LINKS = [
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/cookies', label: 'Cookie Policy' },
];

/** Shared layout for the Terms, Privacy and Cookie pages. */
export default function LegalPage({ icon, eyebrow, titleStart, titleAccent, summary, intro, sections, banner, current }) {
  return (
    <main>
      <section className="page-header">
        <div className="eyebrow">{icon} {eyebrow}</div>
        <h1 className="page-title">
          {titleStart} <span className="accent">{titleAccent}</span>
        </h1>
        <p className="page-desc">
          Last updated: {LEGAL_LAST_UPDATED} • {summary}
        </p>
      </section>

      <section style={{ paddingBottom: '6rem' }}>
        <div className="legal-container">
          <div className="legal-card">
            <p className="legal-intro-text">{intro}</p>

            <div className="legal-section-list">
              {sections.map((section, idx) => (
                <div className="legal-section-item" key={section.heading}>
                  <div className="legal-section-header">
                    <span className="legal-num-badge">{String(idx + 1).padStart(2, '0')}</span>
                    <h2 className="legal-section-heading">{section.heading}</h2>
                  </div>
                  <div className="legal-section-body">{section.body}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2.5rem', paddingTop: '1.75rem', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="legal-banner-box">
                <div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: '#ffffff', fontSize: '1rem', fontWeight: 700 }}>{banner.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(244,242,235,0.6)' }}>{banner.text}</p>
                </div>
                <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(banner.subject)}`} className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}>
                  {banner.cta}
                </a>
              </div>

              <div className="legal-footer-nav">
                <Link to="/" style={{ color: 'var(--teal-light)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                  <ArrowLeft size={16} /> Back to Home
                </Link>
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  {LEGAL_LINKS.filter((l) => l.to !== current).map((l) => (
                    <Link key={l.to} to={l.to} style={{ color: 'rgba(244,242,235,0.6)', textDecoration: 'none' }}>{l.label}</Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


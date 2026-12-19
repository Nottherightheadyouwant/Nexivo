import React, { useState } from 'react';
import {
  Search, Globe, Zap, ShieldCheck, CheckCircle2, XCircle, AlertTriangle,
  RefreshCw, MessageSquare, ExternalLink
} from 'lucide-react';
import { openWhatsApp } from '../config/site';

// Real website audit powered by Google PageSpeed Insights (Lighthouse, mobile).
// Optional: set VITE_PAGESPEED_API_KEY in Vercel for a higher daily quota.
// A free key comes from Google Cloud Console > APIs & Services > PageSpeed Insights API.
const PSI_ENDPOINT = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const PSI_KEY = import.meta.env.VITE_PAGESPEED_API_KEY || '';

const CATEGORY_LABELS = {
  performance: 'Performance',
  accessibility: 'Accessibility',
  'best-practices': 'Best Practices',
  seo: 'SEO',
};

// Lighthouse checks we show, in order. Only failing or warning ones are listed
// first; passing ones fill the rest so the report is never empty.
const KEY_AUDITS = [
  'is-on-https',
  'viewport',
  'document-title',
  'meta-description',
  'largest-contentful-paint',
  'first-contentful-paint',
  'total-blocking-time',
  'cumulative-layout-shift',
  'render-blocking-resources',
  'uses-optimized-images',
  'modern-image-formats',
  'uses-responsive-images',
  'unused-javascript',
  'image-alt',
  'link-text',
  'color-contrast',
  'font-size',
  'http-status-code',
  'is-crawlable',
  'robots-txt',
];

const STEPS = [
  'Loading your site on a simulated mobile phone...',
  'Measuring loading speed and layout stability...',
  'Checking SEO basics and accessibility...',
  'Reviewing images, scripts and best practices...',
  'Putting the report together...',
];

function normaliseUrl(raw) {
  let value = raw.trim();
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;
  try {
    const u = new URL(value);
    if (!u.hostname.includes('.')) return null;
    return u.toString();
  } catch {
    return null;
  }
}

function statusFor(score) {
  if (score === null || score === undefined) return 'info';
  if (score >= 0.9) return 'pass';
  if (score >= 0.5) return 'warn';
  return 'fail';
}

function colourFor(score) {
  if (score >= 90) return '#5DCAA5';
  if (score >= 50) return '#fbbf24';
  return '#ef4444';
}

function stripMarkdown(text = '') {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`/g, '');
}

function buildReport(data, requestedUrl) {
  const lh = data.lighthouseResult;
  const categories = Object.keys(CATEGORY_LABELS)
    .filter((key) => lh.categories[key])
    .map((key) => ({ key, label: CATEGORY_LABELS[key], score: Math.round((lh.categories[key].score || 0) * 100) }));

  const checks = KEY_AUDITS
    .map((id) => lh.audits[id])
    .filter((a) => a && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'manual' && a.score !== null)
    .map((a) => ({
      id: a.id,
      status: statusFor(a.score),
      title: a.title,
      desc: stripMarkdown(a.description).split('. ')[0] + '.',
      value: a.displayValue || '',
    }));

  const order = { fail: 0, warn: 1, pass: 2, info: 3 };
  checks.sort((a, b) => order[a.status] - order[b.status]);

  const performance = categories.find((c) => c.key === 'performance');
  const overall = performance ? performance.score : Math.round(categories.reduce((s, c) => s + c.score, 0) / categories.length);
  const host = new URL(lh.finalDisplayedUrl || lh.finalUrl || requestedUrl).hostname;

  return {
    isNew: false,
    score: overall,
    label:
      overall >= 90 ? 'Fast on mobile. Small improvements possible.'
        : overall >= 50 ? 'Needs work. Visitors on mobile wait longer than they should.'
          : 'Slow on mobile. This is likely costing you enquiries.',
    displayUrl: host,
    categories,
    checks: checks.slice(0, 10),
    fetchedAt: lh.fetchTime,
  };
}

const NEW_SITE_CHECKLIST = {
  isNew: true,
  score: null,
  label: 'No website yet. Here is what a good first site should cover.',
  displayUrl: 'No website yet',
  categories: [],
  checks: [
    { status: 'info', title: 'A page Google can find', desc: 'A website lets people who search for your service in your area find you, not only those who already know you.' },
    { status: 'info', title: 'One tap WhatsApp contact', desc: 'A clear WhatsApp button and phone number make it easy for mobile visitors to get in touch.' },
    { status: 'info', title: 'Google Business Profile', desc: 'Linking your site to a Google Business Profile helps you appear in Google Maps results.' },
    { status: 'info', title: 'Services, prices and past work in one place', desc: 'A simple site you can share as one link answers the usual questions before a customer calls.' },
  ],
};

export default function WebsiteHealthCheck({ triggerToast }) {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [auditResult, setAuditResult] = useState(null);
  const [error, setError] = useState('');

  const runAudit = async () => {
    setError('');
    const target = normaliseUrl(url);
    if (!target) {
      setError('Please enter a valid website address, for example mybusiness.in');
      return;
    }

    setIsAnalyzing(true);
    setAuditResult(null);
    setAnalysisStep(0);
    const timer = setInterval(() => {
      setAnalysisStep((s) => Math.min(s + 1, STEPS.length - 1));
    }, 4000);

    try {
      const params = new URLSearchParams({ url: target, strategy: 'mobile' });
      ['PERFORMANCE', 'ACCESSIBILITY', 'BEST_PRACTICES', 'SEO'].forEach((c) => params.append('category', c));
      if (PSI_KEY) params.set('key', PSI_KEY);

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 90000);
      const res = await fetch(`${PSI_ENDPOINT}?${params}`, { signal: controller.signal });
      clearTimeout(timeout);
      const data = await res.json();

      if (!res.ok || !data.lighthouseResult) {
        const msg = data?.error?.message || '';
        if (res.status === 429) {
          throw new Error('Google’s free testing limit has been reached for now. Please try again in a few minutes, or message us and we will run it for you.');
        }
        if (/unable to resolve|ERR_NAME_NOT_RESOLVED|DNS/i.test(msg)) {
          throw new Error('We could not reach that address. Please check the spelling.');
        }
        throw new Error('Google could not test that page right now. Please check the address or try again shortly.');
      }

      const report = buildReport(data, target);
      setAuditResult(report);
      if (triggerToast) triggerToast(`Audit completed for ${report.displayUrl}`);
    } catch (err) {
      if (err.name === 'AbortError') {
        setError('The test took too long. Some sites are slow to load for Google’s tester; please try again.');
      } else if (err instanceof TypeError) {
        setError('We could not reach Google’s testing service. Please check your connection and try again.');
      } else {
        setError(err.message);
      }
    } finally {
      clearInterval(timer);
      setIsAnalyzing(false);
    }
  };

  const showNewSiteChecklist = () => {
    setError('');
    setAuditResult(NEW_SITE_CHECKLIST);
  };

  const handleWhatsAppFix = () => {
    const target = auditResult && !auditResult.isNew
      ? `my site (${auditResult.displayUrl}, mobile performance ${auditResult.score}/100)`
      : 'a new website build';
    openWhatsApp(`Hi Nexivo! I ran the Website Health Check for ${target} on your website. I'd like to discuss improving it.`);
  };

  const handleReset = () => {
    setUrl('');
    setAuditResult(null);
    setError('');
    setIsAnalyzing(false);
  };

  const iconFor = (status) => {
    if (status === 'pass') return <CheckCircle2 size={20} color="#5DCAA5" aria-label="Passed" />;
    if (status === 'fail') return <XCircle size={20} color="#f87171" aria-label="Needs fixing" />;
    if (status === 'warn') return <AlertTriangle size={20} color="#fbbf24" aria-label="Could be better" />;
    return <Zap size={20} color="#38bdf8" aria-hidden="true" />;
  };

  const badgeFor = { pass: 'Passed', fail: 'Fix this', warn: 'Improve', info: 'Essential' };

  return (
    <div className="audit-wrapper">
      {/* INPUT FORM STAGE */}
      {!isAnalyzing && !auditResult && (
        <div className="glass-card audit-container">
          <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.4rem 0.9rem', borderRadius: '20px', background: 'rgba(93, 202, 165, 0.1)', border: '1px solid rgba(93, 202, 165, 0.25)', color: 'var(--teal-light)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.8rem' }}>
              <Zap size={15} /> Powered by Google PageSpeed Insights
            </div>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--offwhite)', marginBottom: '0.5rem' }}>
              Check What’s Holding Your Website Back
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'rgba(244,242,235,0.65)' }}>
              Enter your website address. Google tests it on a simulated mobile phone and we show the results in plain language. It takes about 20 to 40 seconds.
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); runAudit(); }} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(244,242,235,0.4)', display: 'flex', alignItems: 'center' }} aria-hidden="true">
                  <Globe size={18} />
                </div>
                <label htmlFor="audit-url" className="sr-only">Website address</label>
                <input
                  id="audit-url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="e.g. mybusiness.com or https://mysite.in"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'audit-error' : undefined}
                  className="audit-input"
                  style={{
                    width: '100%',
                    padding: '1rem 1rem 1rem 3rem',
                    borderRadius: '14px',
                    background: 'rgba(0,0,0,0.4)',
                    border: '1px solid var(--line-strong)',
                    color: '#ffffff',
                    fontSize: '0.98rem'
                  }}
                />
              </div>

              {error && (
                <p id="audit-error" role="alert" style={{ color: '#f87171', fontSize: '0.88rem', margin: 0 }}>
                  {error}
                </p>
              )}

              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                <button type="submit" className="btn-primary" style={{ flex: '1 1 200px', justifyContent: 'center' }}>
                  <Search size={18} /> Run Free Audit
                </button>
                <button type="button" onClick={showNewSiteChecklist} className="btn-outline" style={{ flex: '1 1 200px', justifyContent: 'center', fontSize: '0.85rem' }}>
                  I don't have a website yet
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* SCANNING STAGE */}
      {isAnalyzing && (
        <div className="glass-card audit-container" style={{ textAlign: 'center' }} aria-live="polite" aria-busy="true">
          <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(93, 202, 165, 0.12)', border: '1px solid rgba(93, 202, 165, 0.3)', marginBottom: '1.5rem' }}>
            <RefreshCw size={32} className="spin" style={{ color: 'var(--teal-light)' }} aria-hidden="true" />
          </div>
          <h4 style={{ fontSize: '1.25rem', color: 'var(--offwhite)', marginBottom: '0.8rem' }}>
            Google is testing your website...
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--teal-light)', fontWeight: 600, minHeight: '28px' }}>
            {STEPS[analysisStep]}
          </p>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden', marginTop: '1.5rem' }}>
            <div
              style={{
                height: '100%',
                width: `${((analysisStep + 1) / STEPS.length) * 100}%`,
                background: 'linear-gradient(90deg, #0284c7 0%, #5DCAA5 100%)',
                transition: 'width 0.6s ease'
              }}
            />
          </div>
        </div>
      )}

      {/* REPORT STAGE */}
      {!isAnalyzing && auditResult && (
        <div className="audit-results-wrap">
          <div className="audit-header-card">
            <div className="audit-header-top">
              <div className="audit-score-wrap">
                {auditResult.score !== null && (
                  <div className="audit-score-circle" style={{
                    background: `${colourFor(auditResult.score)}26`,
                    border: `2px solid ${colourFor(auditResult.score)}`
                  }}>
                    <span className="audit-score-num" style={{ color: colourFor(auditResult.score) }}>
                      {auditResult.score}
                    </span>
                    <span className="audit-score-max">/ 100</span>
                  </div>
                )}

                <div className="audit-domain-box">
                  <div className="audit-label-badge" style={{ color: auditResult.score === null ? '#38bdf8' : colourFor(auditResult.score) }}>
                    {auditResult.score !== null ? 'Mobile performance score' : 'Getting started'}
                  </div>
                  <h3 className="audit-domain-title">
                    {auditResult.displayUrl}
                    {!auditResult.isNew && (
                      <a href={`https://${auditResult.displayUrl}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${auditResult.displayUrl}`} style={{ color: 'rgba(244,242,235,0.4)', marginLeft: '6px' }}>
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'rgba(244,242,235,0.7)', margin: '0.3rem 0 0' }}>{auditResult.label}</p>
                </div>
              </div>

              <button onClick={handleReset} className="btn-outline audit-reset-btn">
                <RefreshCw size={14} /> Audit Another Site
              </button>
            </div>

            {auditResult.categories.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.8rem', marginTop: '1.4rem' }}>
                {auditResult.categories.map((c) => (
                  <div key={c.key} style={{ padding: '0.8rem 1rem', borderRadius: '12px', background: 'rgba(244,242,235,0.04)', border: '1px solid var(--line)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(244,242,235,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>{c.label}</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: colourFor(c.score) }}>{c.score}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="audit-checklist-section">
            <h4 className="audit-section-heading">
              <ShieldCheck size={20} color="#5DCAA5" />
              {auditResult.isNew ? 'Essentials for your first website:' : 'What Google found:'}
            </h4>
            <div className="audit-checklist">
              {auditResult.checks.map((item) => (
                <div key={item.id || item.title} className="audit-check-card">
                  <div className="audit-check-icon">{iconFor(item.status)}</div>
                  <div className="audit-check-body">
                    <div className="audit-check-header">
                      <h5 className="audit-check-title">
                        {item.title}{item.value ? ` (${item.value})` : ''}
                      </h5>
                      <span className={`audit-badge badge-${item.status}`}>{badgeFor[item.status]}</span>
                    </div>
                    <p className="audit-check-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            {!auditResult.isNew && (
              <p style={{ fontSize: '0.78rem', color: 'rgba(244,242,235,0.45)', marginTop: '1rem' }}>
                Results from Google PageSpeed Insights (Lighthouse, mobile test). Scores can vary a little between runs.
              </p>
            )}
          </div>

          <div className="audit-cta-box">
            <h3>Want help fixing this?</h3>
            <p>
              We build fast, mobile-friendly websites with clear WhatsApp contact. Send us your report and we will tell you what we would change first.
            </p>
            <button onClick={handleWhatsAppFix} className="btn-primary audit-cta-btn">
              <MessageSquare size={18} /> Discuss on WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

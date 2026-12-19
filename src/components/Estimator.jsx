import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE, openWhatsApp } from '../config/site';

const PROJECTS = [
  { label: 'Starter Website', cost: 7000, timeline: SITE.delivery.starter, monthly: false, website: true },
  { label: 'Standard Website', cost: 12000, timeline: SITE.delivery.standard, monthly: false, website: true },
  { label: 'Website Redesign', cost: 8000, timeline: SITE.delivery.standard, monthly: false, website: true },
  { label: 'Local SEO Boost', cost: 6999, timeline: 'Monthly, ongoing', monthly: true, website: false },
  { label: 'Google & Meta Ads', cost: 9999, timeline: 'Monthly, ongoing', monthly: true, website: false },
  { label: 'Social Media Pack', cost: 7499, timeline: 'Monthly, ongoing', monthly: true, website: false },
];

const ADDONS = [
  { key: 'cms', label: 'CMS integration (edit content yourself)', cost: 2000 },
  { key: 'speed', label: 'Speed optimisation pass (target 95+ score)', cost: 1500 },
  { key: 'maintenance', label: '1 month extended maintenance', cost: 2500 },
  { key: 'catalog', label: 'E-commerce product catalogue setup', cost: 3000 },
];

const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function Estimator({ triggerToast }) {
  const [selected, setSelected] = useState(0);
  const [toggles, setToggles] = useState({ cms: false, speed: false, maintenance: false, catalog: false });

  const project = PROJECTS[selected];
  const toggleAddon = (key) => setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  const addCost = project.website
    ? ADDONS.reduce((sum, item) => sum + (toggles[item.key] ? item.cost : 0), 0)
    : 0;
  const totalCost = project.cost + addCost;
  const pct = Math.min(100, (totalCost / 30000) * 100);
  const priceLabel = `${formatINR(totalCost)}${project.monthly ? ' / month' : ''}`;

  const handleBook = () => {
    const chosenAddons = project.website
      ? ADDONS.filter((a) => toggles[a.key]).map((a) => a.label)
      : [];
    openWhatsApp(
      `Hi Nexivo! I used the estimator on your website: ${project.label}` +
      (chosenAddons.length ? ` with ${chosenAddons.join(', ')}` : '') +
      `, estimated ${priceLabel} (${project.timeline}). I'd like to discuss this.`
    );
    if (triggerToast) triggerToast('WhatsApp chat opened with your estimate.');
  };

  return (
    <div className="estimator-panel">
      <div>
        <div className="field-label" id="estimator-package-label">Select Project Package</div>
        <div className="chip-row" role="radiogroup" aria-labelledby="estimator-package-label">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              role="radio"
              aria-checked={selected === idx}
              className={`chip ${selected === idx ? 'active' : ''}`}
              onClick={() => setSelected(idx)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {project.website ? (
          <>
            <div className="field-label" style={{ marginTop: '1.5rem' }}>Optional Add-ons</div>
            {ADDONS.map((a) => (
              <div key={a.key} className="toggle-row">
                <span id={`addon-${a.key}`}>{a.label} (+{formatINR(a.cost)})</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={toggles[a.key]}
                  aria-labelledby={`addon-${a.key}`}
                  className={`switch ${toggles[a.key] ? 'on' : ''}`}
                  onClick={() => toggleAddon(a.key)}
                >
                  <span className="knob" aria-hidden="true"></span>
                </button>
              </div>
            ))}
          </>
        ) : (
          <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'rgba(244,242,235,0.65)', lineHeight: 1.6 }}>
            This is a monthly service. The price shown is the starting monthly fee; ad spend paid to Google or Meta is separate.
          </p>
        )}
      </div>

      <div className="estimate-out">
        <div>
          <div className="field-label">Estimated Budget</div>
          <div className="estimate-big" aria-live="polite">
            {formatINR(totalCost)}{project.monthly && <span style={{ fontSize: '0.45em', fontWeight: 600, opacity: 0.7 }}> / month</span>}
          </div>
          <div className="estimate-line">
            <span>{project.monthly ? 'Billing' : 'Delivery Timeline'}</span>
            <span style={{ color: '#5DCAA5', fontWeight: '700' }}>{project.timeline}</span>
          </div>
          <div className="gauge-track" aria-hidden="true">
            <div className="gauge-fill" style={{ width: `${pct}%` }}></div>
          </div>
        </div>
        <button type="button" onClick={handleBook} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          Discuss on WhatsApp <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

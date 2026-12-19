import React, { useState, useId } from 'react';
import { GENERAL_FAQS } from '../data/faqs';

export default function FaqAccordion({ faqs = GENERAL_FAQS }) {
  const [openIdx, setOpenIdx] = useState(0);
  const baseId = useId();

  return (
    <div className="faq-list">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `${baseId}-faq-${idx}`;
        return (
          <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
            >
              <span>{faq.q}</span>
              <span className="icon" aria-hidden="true">+</span>
            </button>
            <div className="faq-answer" id={panelId} role="region">
              <p>{faq.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

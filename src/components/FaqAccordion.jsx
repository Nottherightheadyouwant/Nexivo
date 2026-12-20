import React, { useState, useId } from 'react';
import { GENERAL_FAQS } from '../data/faqs';

/**
 * faqs: [{ q, a }] where a is plain text, or [{ q, content }] where content is any React node.
 * headingLevel wraps each question in a heading (e.g. 3 for blog posts) so search engines see it.
 */
export default function FaqAccordion({ faqs = GENERAL_FAQS, headingLevel = null }) {
  const [openIdx, setOpenIdx] = useState(0);
  const baseId = useId();

  return (
    <div className="faq-list">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `${baseId}-faq-${idx}`;
        const question = (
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
        );
        return (
          <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
            {headingLevel ? (
              React.createElement(`h${headingLevel}`, { className: 'faq-heading' }, question)
            ) : question}
            <div className="faq-answer" id={panelId} role="region">
              {faq.content || <p>{faq.a}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

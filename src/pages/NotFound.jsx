import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { whatsappLink } from '../config/site';

export default function NotFound() {
  return (
    <main>
      <section className="page-header">
        <div className="eyebrow">Error 404</div>
        <h1 className="page-title">
          This page <span className="accent">doesn't exist.</span>
        </h1>
        <p className="page-desc">
          The link may be old or mistyped. Try one of these instead.
        </p>
        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn-primary">
            Back to Home <ArrowRight size={18} />
          </Link>
          <Link to="/services" className="btn-outline">Our Services</Link>
          <a
            href={whatsappLink("Hi Nexivo! I couldn't find a page on your website.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <MessageSquare size={16} /> Ask on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}

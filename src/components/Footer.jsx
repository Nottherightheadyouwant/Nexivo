import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

import { SITE, whatsappLink } from '../config/site';

export default function Footer() {
  const handleLogoClick = (e) => {
    if (window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer>
      <div className="footer-inner">
        <div>
          <Link to="/" onClick={handleLogoClick} className="footer-brand" style={{ cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>
            <span className="logo-brand-wrap">
              <span className="logo-white">Nex</span>
              <span className="logo-teal">ivo</span>
            </span>
          </Link>
          <div className="footer-loc"><MapPin size={16} /> Ahmedabad, India</div>
          <p style={{ fontSize: '0.85rem', color: 'rgba(244,242,235,0.5)', marginTop: '0.8rem', maxWidth: '280px' }}>
            Fast websites and digital marketing for growing businesses across India.
          </p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h5>Navigation</h5>
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/about">About Us</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h5>Legal</h5>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
          <div className="footer-col">
            <h5>Connect</h5>
            <a href={whatsappLink('Hi Nexivo! I would like to enquire about a website project.')} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <Link to="/contact">Book Consultation</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© {new Date().getFullYear()} Studio Nexivo. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/terms" style={{ color: 'rgba(244,242,235,0.5)', textDecoration: 'none' }}>Terms</Link>
          <Link to="/privacy" style={{ color: 'rgba(244,242,235,0.5)', textDecoration: 'none' }}>Privacy</Link>
          <Link to="/cookies" style={{ color: 'rgba(244,242,235,0.5)', textDecoration: 'none' }}>Cookies</Link>
        </div>
      </div>
    </footer>
  );
}

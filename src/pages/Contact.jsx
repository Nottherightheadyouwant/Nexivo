import React, { useState } from 'react';
import { Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { sendContactEmail } from '../utils/emailService';
import { submitToGoogleSheet } from '../utils/sheetService';
import { Link } from 'react-router-dom';
import { SITE, whatsappLink, openWhatsApp } from '../config/site';

export default function Contact({ triggerToast }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Business Website',
    message: '',
    honeypot: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return; // spam trap
    
    // Trigger zero-backend automated email sending asynchronously
    sendContactEmail(formData).catch(err => console.error('Contact email error:', err));

    // Trigger Google Sheet Lead Auto-Sync
    submitToGoogleSheet({
      ...formData,
      source: 'Contact Page Form'
    }).catch(err => console.error('Contact Google Sheet error:', err));

    const details = [
      `Hi Nexivo! My name is ${formData.name} (${formData.phone}${formData.email ? `, ${formData.email}` : ''}).`,
      `Interested in ${formData.service}.`,
      formData.message ? `Message: ${formData.message}` : '',
    ].filter(Boolean).join(' ');
    openWhatsApp(details);
    if (triggerToast) triggerToast('Thank you! Inquiry sent & opening WhatsApp chat...');
    setFormData({ name: '', phone: '', email: '', service: 'Business Website', message: '', honeypot: '' });
  };

  return (
    <main>
      <section className="page-header">
        <div className="eyebrow"><MessageSquare size={16} /> Quick replies on WhatsApp</div>
        <h1 className="page-title">
          Let's talk about your <span className="accent">next growth step.</span>
        </h1>
        <p className="page-desc">
          Have a question or ready to launch? Reach out via form or send a direct message on WhatsApp for instant reply.
        </p>
      </section>

      <section>
        <div className="contact-grid">
          <div>
            <div className="contact-info-item">
              <div className="contact-icon"><MapPin size={20} /></div>
              <div className="contact-details">
                <h5>Our Office</h5>
                <p>London, United Kingdom & Ahmedabad, India</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon"><MessageSquare size={20} /></div>
              <div className="contact-details">
                <h5>Instant WhatsApp</h5>
                <p><a href={whatsappLink("Hi Nexivo! I'd like to chat.")} target="_blank" rel="noopener noreferrer">{SITE.phoneDisplay}</a></p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon"><Mail size={20} /></div>
              <div className="contact-details">
                <h5>Email Inquiry</h5>
                <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              </div>
            </div>

            <div className="glass-card" style={{ marginTop: '2rem' }}>
              <h4 style={{ fontFamily: 'Plus Jakarta Sans', marginBottom: '0.5rem', color: '#5DCAA5' }}>Operating Hours</h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(244,242,235,0.65)' }}>
                {SITE.hoursDisplay}<br />
                Sunday: Emergency WhatsApp Support Available
              </p>
            </div>
          </div>

          <div className="contact-card">
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', marginBottom: '1.5rem', fontSize: '1.4rem' }}>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Your Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  className="form-control"
                  placeholder="e.g. Priya Shah"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-phone">Phone / WhatsApp Number *</label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className="form-control"
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  className="form-control"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-service">Service Needed</label>
                <select
                  id="contact-service"
                  className="form-control"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                >
                  <option value="Business Website">Business Website</option>
                  <option value="E-commerce Store">E-commerce Store</option>
                  <option value="Clinic Website">Clinic Website</option>
                  <option value="Meta & Google Ads">Meta & Google Ads</option>
                  <option value="Local SEO">Local SEO</option>
                  <option value="Social Media Management">Social Media Management</option>
                  <option value="Something Else">Something Else</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message / Project Details</label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  placeholder="Tell us a bit about your business and goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                <label htmlFor="contact-website">Website (leave blank)</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Send Message via WhatsApp <Send size={16} />
              </button>
              <p style={{ fontSize: '0.78rem', color: 'rgba(244,242,235,0.5)', marginTop: '0.9rem', lineHeight: 1.5 }}>
                Your details are saved so we can reply, and WhatsApp opens with your message ready to send.
                See our <Link to="/privacy" style={{ color: 'var(--teal-light)' }}>Privacy Policy</Link>.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
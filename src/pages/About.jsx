import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Zap, MapPin, MessageSquare, ArrowRight, Globe } from 'lucide-react';
import { openWhatsApp } from '../config/site';

export default function About() {
  const handleWhatsAppContact = (name) => {
    openWhatsApp(`Hi ${name}! I would like to chat about a website / digital marketing project for my business.`);
  };

  return (
    <main>
      {/* PAGE HEADER */}
      <section className="page-header">
        <div className="eyebrow"><Globe size={16} /> Ahmedabad, India & the UK</div>
        <h1 className="page-title">
          We don't build digital brochures. <br /><span className="accent">We build websites that bring in enquiries.</span>
        </h1>
        <p className="page-desc">
          Nexivo was created with a clear mission: replace generic, slow templates with fast websites and honest marketing that bring growing businesses real phone calls and enquiries.
        </p>
      </section>

      {/* MEET THE FOUNDERS SECTION */}
      <section style={{ paddingTop: '1rem' }}>
        <div className="section-head center" style={{ marginBottom: '2.5rem' }}>
          <div className="section-kicker">Leadership & Founders</div>
          <h2 className="section-title">Two founders, one small team.</h2>
          <p className="section-desc">Meet the people behind Nexivo. You work with us directly, from the first call to launch and beyond.</p>
        </div>

        <div className="grid-2 founder-grid" style={{ gap: '2rem' }}>
          {/* FOUNDER 1: JAY PARMAR */}
          <div className="glass-card founder-card">
            <div className="founder-img-wrap" style={{ position: 'relative', marginBottom: '1.8rem' }}>
              <div className="founder-img-container">
                <img
                  src="/team/jay-parmar.webp"
                  width="480"
                  height="853"
                  alt="Jay Parmar - Founder & Creative Director / Lead Developer at Nexivo"
                  style={{ width: '100%', height: '360px', objectFit: 'cover', objectPosition: '35% 55%', display: 'block' }}
                />
              </div>
              <div className="location-badge founder-badge">
                <MapPin size={13} /> Ahmedabad, India
              </div>
            </div>

            <div>
              <div className="section-kicker">Founder</div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.2rem', color: '#F4F2EB' }}>
                Jay Parmar
              </h3>
              <div style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--teal-light)', marginBottom: '1rem' }}>
                Founder & Creative Director @ Nexivo
              </div>

              <p style={{ fontSize: '0.92rem', color: 'rgba(244,242,235,0.78)', lineHeight: '1.65', marginBottom: '1.5rem' }}>
                "I co-founded Nexivo to give growing businesses a faster, more honest alternative to slow, traditional web agencies. Every site we build is made to load fast and turn visitors into real enquiries."
              </p>

              <div className="founder-actions">
                <button onClick={() => handleWhatsAppContact('Jay')} className="btn-primary" style={{ fontSize: '0.85rem', padding: '0.65rem 1.1rem' }}>
                  Connect with Jay <MessageSquare size={16} />
                </button>
                <Link to="/contact" className="btn-outline" style={{ fontSize: '0.85rem', padding: '0.65rem 1.1rem' }}>
                  Book Project <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          {/* FOUNDER 2: SAURAV VAGHELA */}
          <div className="glass-card founder-card" style={{ border: '1px solid rgba(55, 138, 221, 0.4)' }}>
            <div className="founder-img-wrap" style={{ position: 'relative', marginBottom: '1.8rem' }}>
              <div className="founder-img-container" style={{ border: '2px solid rgba(55, 138, 221, 0.4)' }}>
                <img
                  src="/team/saurav-vaghela.webp"
                  width="480"
                  height="726"
                  alt="Saurav Vaghela - Co-Founder & Technical Lead at Nexivo"
                  style={{ width: '100%', height: '360px', objectFit: 'cover', objectPosition: 'center 65%', display: 'block' }}
                />
              </div>
              <div className="location-badge founder-badge" style={{ border: '1px solid rgba(55, 138, 221, 0.4)', color: '#378ADD' }}>
                <MapPin size={13} /> United Kingdom
              </div>
            </div>

            <div>
              <div className="section-kicker" style={{ color: '#378ADD' }}>Co-Founder</div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.2rem', color: '#F4F2EB' }}>
                Saurav Vaghela
              </h3>
              <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#378ADD', marginBottom: '1rem' }}>
                Co-Founder & Technical Lead @ Nexivo
              </div>

              <p style={{ fontSize: '0.92rem', color: 'rgba(244,242,235,0.78)', lineHeight: '1.65', marginBottom: '1.5rem' }}>
                "Working from the UK, I lead digital strategy, SEO and performance marketing, helping our clients get found on Google and turn that visibility into enquiries."
              </p>

              <div className="founder-actions">
                <button onClick={() => handleWhatsAppContact('Saurav')} className="btn-primary" style={{ fontSize: '0.85rem', padding: '0.65rem 1.1rem', background: '#378ADD', borderColor: '#378ADD' }}>
                  Connect with Saurav <MessageSquare size={16} />
                </button>
                <Link to="/contact" className="btn-outline" style={{ fontSize: '0.85rem', padding: '0.65rem 1.1rem' }}>
                  Book Project <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section>
        <div className="grid-3">
          <div className="glass-card">
            <Target size={32} color="#5DCAA5" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', marginBottom: '0.6rem' }}>Conversion First</h3>
            <p style={{ color: 'rgba(244,242,235,0.6)', fontSize: '0.9rem' }}>
              Every pixel, button, and headline is engineered to guide your visitor to take action — whether booking an appointment or placing an order.
            </p>
          </div>
          <div className="glass-card">
            <Zap size={32} color="#378ADD" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', marginBottom: '0.6rem' }}>Fast Loading</h3>
            <p style={{ color: 'rgba(244,242,235,0.6)', fontSize: '0.9rem' }}>
              We build with a modern JavaScript stack (Vite + React) so pages load fast, even on mobile networks.
            </p>
          </div>
          <div className="glass-card">
            <ShieldCheck size={32} color="#5DCAA5" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', marginBottom: '0.6rem' }}>Zero Hidden Fees</h3>
            <p style={{ color: 'rgba(244,242,235,0.6)', fontSize: '0.9rem' }}>
              Transparent pricing, clear milestone deliverables, and full ownership of your domain, code, and accounts from day one.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE NEXIVO */}
      <section>
        <div className="section-head center">
          <div className="section-kicker">Why Choose Nexivo</div>
          <h2 className="section-title">Why businesses work with us.</h2>
        </div>
        <div className="grid-2">
          <div className="glass-card">
            <h4 style={{ fontFamily: 'Plus Jakarta Sans', color: '#5DCAA5', marginBottom: '0.5rem' }}>Founder-Led, Ahmedabad & UK</h4>
            <p style={{ fontSize: '0.92rem', color: 'rgba(244,242,235,0.65)' }}>
              With Jay in Ahmedabad and Saurav in the UK, we bring careful design standards to every project. You work directly with founders Jay Parmar and Saurav Vaghela, Monday to Saturday.
            </p>
          </div>
          <div className="glass-card">
            <h4 style={{ fontFamily: 'Plus Jakarta Sans', color: '#378ADD', marginBottom: '0.5rem' }}>Direct Instant WhatsApp & Lead Triggers</h4>
            <p style={{ fontSize: '0.92rem', color: 'rgba(244,242,235,0.65)' }}>
              Customers value quick replies. We build WhatsApp and direct contact buttons into every project so visitors can reach you in one tap.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

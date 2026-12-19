import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, MessageSquare, Clock, ArrowLeft } from 'lucide-react';
import FaqAccordion from '../components/FaqAccordion';
import NotFound from './NotFound';
import { servicesMap } from '../data/services';
import { openWhatsApp } from '../config/site';

export default function ServiceDetail() {
  const { serviceSlug } = useParams();
  const service = servicesMap[serviceSlug];

  if (!service) return <NotFound />;

  const handleEnquire = () => {
    openWhatsApp(`Hi Nexivo! I would like to enquire about your ${service.title} service.`);
  };

  return (
    <main>
      {/* HEADER BREADCRUMB & HERO */}
      <section className="page-header" style={{ textAlign: 'left', maxWidth: '1000px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem', fontSize: '0.88rem', color: 'rgba(244,242,235,0.5)' }}>
          <Link to="/services" style={{ color: 'var(--teal-light)', textDecoration: 'none' }}>Our Services</Link>
          <span>/</span>
          <span>{service.title}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(29, 158, 117, 0.15)', border: '1.5px solid var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {service.icon}
          </div>
          <div>
            <span className="metric-badge" style={{ position: 'static' }}>{service.tag} Overview</span>
            <h1 className="page-title" style={{ margin: '0.3rem 0 0', textAlign: 'left' }}>
              {service.title}
            </h1>
          </div>
        </div>

        <p className="page-desc" style={{ textAlign: 'left', margin: '0 0 2rem 0', maxWidth: '780px' }}>
          {service.subtitle}
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button onClick={handleEnquire} className="btn-primary">
            Book {service.title} Project <MessageSquare size={18} />
          </button>
          <Link to="/services" className="btn-outline">
            <ArrowLeft size={16} /> All Services
          </Link>
        </div>
      </section>

      {/* OVERVIEW & INVESTMENT SUMMARY CARD */}
      <section style={{ paddingTop: '1rem' }}>
        <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
          <div>
            <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
              Overview
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'rgba(244,242,235,0.75)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              {service.fullDesc}
            </p>

            <div className="glass-card" style={{ padding: '1.8rem', marginTop: '2rem' }}>
              <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--teal-light)', fontWeight: '700', marginBottom: '0.6rem' }}>
                Service Investment & Turnaround
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--offwhite)', marginBottom: '0.3rem' }}>
                {service.budget}
              </div>
              <div style={{ fontSize: '0.9rem', color: 'rgba(244,242,235,0.6)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={16} color="#5DCAA5" /> Timeline: {service.timeline}
              </div>
            </div>
          </div>

          {/* DELIVERABLES CHECKLIST */}
          <div className="glass-card" style={{ padding: '2.2rem' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', color: 'var(--teal-light)' }}>
              Complete Deliverables Checklist
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {service.deliverables.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.92rem', color: 'rgba(244,242,235,0.85)' }}>
                  <CheckCircle2 size={18} color="#5DCAA5" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-STEP EXECUTION PROCESS */}
      <section>
        <div className="section-head">
          <div className="section-kicker">Execution Roadmap</div>
          <h2 className="section-title">How We Deliver Your {service.title}</h2>
        </div>
        <div className="grid-2" style={{ gap: '1.5rem' }}>
          {service.process.map((p, idx) => (
            <div key={idx} className="glass-card">
              <div style={{ fontSize: '0.8rem', color: 'var(--sky)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
                {p.step}
              </div>
              <h4 style={{ fontSize: '1.15rem', color: 'var(--offwhite)', marginBottom: '0.5rem' }}>
                {p.title}
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(244,242,235,0.6)', lineHeight: '1.6' }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OTHER SERVICES QUICK NAV */}
      <section>
        <div className="section-head">
          <div className="section-kicker">Explore Other Services</div>
          <h2 className="section-title">Explore Our Full Range of Capabilities</h2>
        </div>
        <div className="grid-3" style={{ gap: '1.2rem' }}>
          {Object.values(servicesMap).filter(s => s.slug !== service.slug).slice(0, 3).map((other) => (
            <Link key={other.slug} to={`/services/${other.slug}`} className="service-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(29, 158, 117, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  {other.icon}
                </div>
                <h4 style={{ color: 'var(--offwhite)' }}>{other.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(244,242,235,0.6)' }}>{other.shortDesc}</p>
              </div>
              <div className="service-wa" style={{ color: 'var(--teal-light)', fontSize: '0.82rem', fontWeight: '700', marginTop: '1rem' }}>
                View Overview →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {service.faqs && service.faqs.length > 0 && (
        <section>
          <div className="section-head">
            <div className="section-kicker">Questions</div>
            <h2 className="section-title">{service.title} FAQs</h2>
          </div>
          <FaqAccordion faqs={service.faqs} />
        </section>
      )}

      {/* FINAL CTA SECTION */}
      <section style={{ textAlign: 'center', paddingBottom: '6rem' }}>
        <div className="glass-card" style={{ padding: '3.5rem 2rem', background: 'linear-gradient(135deg, rgba(29,158,117,0.12), rgba(55,138,221,0.08))', border: '1px solid var(--teal-light)' }}>
          <h2 className="section-title" style={{ margin: '0 auto 1rem' }}>
            Ready to launch your {service.title}?
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'rgba(244,242,235,0.7)', maxWidth: '560px', margin: '0 auto 2rem' }}>
            Lock in your project timeline today. Message us on WhatsApp and a founder will reply.
          </p>
          <button onClick={handleEnquire} className="btn-primary">
            Start {service.title} Project on WhatsApp <MessageSquare size={18} />
          </button>
        </div>
      </section>
    </main>
  );
}
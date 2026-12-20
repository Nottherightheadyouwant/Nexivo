import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, Clock, Calendar, MessageSquare, Copy, Check, ChevronRight
} from 'lucide-react';
import { getPostBySlug, getPublishedPosts, formatDate, getReadTime, splitFaq } from '../utils/blogStorage';
import FaqAccordion from '../components/FaqAccordion';
import { openWhatsApp, absoluteUrl } from '../config/site';
import NotFound from './NotFound';
import RichText from '../components/RichText';

export default function BlogDetail() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const post = getPostBySlug(slug, { includeDrafts: import.meta.env.DEV });
  if (!post) return <NotFound />;

  const { body, faqTitle, faqs } = splitFaq(post.blocks || []);
  const relatedPosts = getPublishedPosts().filter((p) => p.slug !== slug).slice(0, 3);
  const pageUrl = absoluteUrl(`/blog/${post.slug}`);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(pageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(`Check out this article by Studio Nexivo: ${post.title}\n${pageUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener');
  };

  const handleEnquire = () => {
    openWhatsApp(`Hello Nexivo team! I just read your article "${post.title}" and would like to consult on my project.`);
  };

  return (
    <main style={{ minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* BREADCRUMB & BACK LINK */}
      <section style={{ paddingTop: '8.5rem', paddingBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: 'rgba(244,242,235,0.5)', marginBottom: '1.5rem' }}>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={14} />
          <Link to="/blog" style={{ color: 'inherit', textDecoration: 'none' }}>Blog</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--teal-light)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '280px' }}>{post.title}</span>
        </div>

        <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--teal-light)', fontSize: '0.9rem', fontWeight: '600', textDecoration: 'none', marginBottom: '1.5rem' }}>
          <ArrowLeft size={16} /> Back to All Articles
        </Link>
      </section>

      {/* ARTICLE HEADER */}
      <section style={{ paddingTop: '0', paddingBottom: '3rem' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', padding: '0.3rem 0.8rem', borderRadius: '999px', background: 'rgba(93,202,165,0.15)', color: 'var(--teal-light)', textTransform: 'uppercase' }}>
              {post.category}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'rgba(244,242,235,0.6)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Calendar size={14} /> <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
            <span style={{ fontSize: '0.85rem', color: 'rgba(244,242,235,0.6)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Clock size={14} /> {getReadTime(post.blocks)}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: '800', lineHeight: '1.18', color: 'var(--offwhite)', marginBottom: '1.5rem' }}>
            {post.title}
          </h1>

          <p style={{ fontSize: '1.15rem', color: 'rgba(244,242,235,0.75)', lineHeight: '1.65', marginBottom: '2rem' }}>
            {post.excerpt}
          </p>

          {/* AUTHOR INFO & SHARE BUTTONS */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1.2rem 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <img src={post.authorAvatar} width="44" height="44" alt={post.author} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--line-strong)' }} />
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: '700', color: 'var(--offwhite)' }}>{post.author}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--teal-light)' }}>{post.authorRole || 'Author & Strategist'}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <button onClick={handleWhatsAppShare} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.5rem 1rem', borderRadius: '999px', background: 'rgba(37,211,102,0.15)', border: '1px solid rgba(37,211,102,0.3)', color: '#25D366', fontSize: '0.82rem', fontWeight: '600', cursor: 'pointer' }}>
                <MessageSquare size={14} /> Share on WhatsApp
              </button>
              <button onClick={handleCopyLink} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '0.5rem 1rem', borderRadius: '999px', background: 'var(--glass)', border: '1px solid var(--line-strong)', color: 'var(--offwhite)', fontSize: '0.82rem', fontWeight: '600', cursor: 'pointer' }}>
                {copied ? <Check size={14} color="#5DCAA5" /> : <Copy size={14} />} {copied ? 'Copied Link!' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED BANNER IMAGE */}
      {post.featuredImage && (
        <section style={{ paddingTop: '0', paddingBottom: '3rem' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--line)' }}>
            <img src={post.featuredImage} alt={post.featuredImageAlt || post.title} width="1200" height="630" fetchPriority="high" style={{ width: '100%', maxHeight: '480px', objectFit: 'cover', display: 'block' }} />
          </div>
        </section>
      )}

      {/* ARTICLE CONTENT BLOCKS */}
      <section style={{ paddingTop: '0', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          {body.map((block, idx) => {
            if (block.type === 'faq-placeholder') {
              return (
                <div key={idx} className="blog-faq">
                  <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '2.5rem', marginBottom: '1.2rem', color: 'var(--offwhite)', lineHeight: '1.28' }}>{faqTitle}</h2>
                  <FaqAccordion
                    headingLevel={3}
                    faqs={faqs.map((f) => ({
                      q: f.q,
                      content: f.blocks.map((b, i) => (
                        <p key={i}><RichText text={b.type === 'list' ? (b.items || []).join(' ') : b.text} /></p>
                      )),
                    }))}
                  />
                </div>
              );
            }
            if (block.type === 'heading') {
              const HeadingTag = block.level === 3 ? 'h3' : 'h2';
              return (
                <HeadingTag key={idx} style={{ fontSize: block.level === 3 ? '1.35rem' : '1.75rem', fontWeight: '800', marginTop: '2.5rem', marginBottom: '1.2rem', color: 'var(--offwhite)', lineHeight: '1.28' }}>
                  {block.text}
                </HeadingTag>
              );
            }
            if (block.type === 'quote') {
              return (
                <blockquote key={idx} style={{ margin: '2rem 0', padding: '1.5rem 2rem', borderRadius: '16px', background: 'rgba(29, 158, 117, 0.08)', borderLeft: '4px solid var(--teal-light)', color: 'var(--offwhite)', fontSize: '1.05rem', fontStyle: 'italic', lineHeight: '1.6' }}>
                  "<RichText text={block.text} />"
                </blockquote>
              );
            }
            if (block.type === 'list') {
              const ListTag = block.style === 'ordered' ? 'ol' : 'ul';
              return (
                <ListTag key={idx} style={{ margin: '1.2rem 0 1.8rem 1.5rem', color: 'rgba(244,242,235,0.8)', fontSize: '1.02rem', lineHeight: '1.8' }}>
                  {block.items && block.items.map((item, i) => (
                    <li key={i} style={{ marginBottom: '0.5rem' }}><RichText text={item} /></li>
                  ))}
                </ListTag>
              );
            }
            if (block.type === 'image') {
              return (
                <div key={idx} style={{ margin: '2rem 0', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--line)' }}>
                  <img src={block.src} alt={block.alt || ''} loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', display: 'block' }} />
                  {block.alt && <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'rgba(244,242,235,0.5)', padding: '0.5rem' }}>{block.alt}</p>}
                </div>
              );
            }
            if (block.type === 'code') {
              return (
                <pre key={idx} style={{ margin: '1.5rem 0', padding: '1.2rem', borderRadius: '12px', background: '#121615', border: '1px solid var(--line)', color: '#5DCAA5', fontSize: '0.88rem', overflowX: 'auto', fontFamily: 'monospace' }}>
                  <code>{block.text}</code>
                </pre>
              );
            }
            // Default text paragraph
            return (
              <p key={idx} style={{ fontSize: '1.05rem', color: 'rgba(244,242,235,0.8)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                <RichText text={block.text} />
              </p>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA BOX */}
      <section style={{ paddingTop: '0', paddingBottom: '5rem' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div className="glass-card" style={{ padding: '3rem 2rem', background: 'linear-gradient(135deg, rgba(29,158,117,0.14), rgba(55,138,221,0.08))', border: '1px solid var(--teal-light)', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--offwhite)', marginBottom: '1rem' }}>
              Ready to execute this growth strategy for your business?
            </h3>
            <p style={{ fontSize: '0.98rem', color: 'rgba(244,242,235,0.7)', maxWidth: '560px', margin: '0 auto 1.8rem' }}>
              Connect with Nexivo today. Get a customised website plan and SEO strategy. Message us on WhatsApp and a founder will reply.
            </p>
            <button onClick={handleEnquire} className="btn-primary">
              Start Project Inquiry on WhatsApp <MessageSquare size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      {relatedPosts.length > 0 && (
        <section style={{ paddingTop: '0' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--offwhite)', marginBottom: '1.8rem' }}>
              Related Insights
            </h3>
            <div className="grid-3" style={{ gap: '1.2rem' }}>
              {relatedPosts.map((rel) => (
                <div key={rel.id} className="service-card" style={{ padding: '0', overflow: 'hidden' }}>
                  <div style={{ height: '140px', overflow: 'hidden' }}>
                    <img src={rel.featuredImage} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1.2rem' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--teal-light)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                      {rel.category}
                    </div>
                    <h4 style={{ fontSize: '0.98rem', fontWeight: '700', lineHeight: '1.35', marginBottom: '0.8rem' }}>
                      <Link to={`/blog/${rel.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {rel.title}
                      </Link>
                    </h4>
                    <Link to={`/blog/${rel.slug}`} style={{ color: 'var(--teal-light)', fontSize: '0.8rem', fontWeight: '700', textDecoration: 'none' }}>
                      Read Article →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

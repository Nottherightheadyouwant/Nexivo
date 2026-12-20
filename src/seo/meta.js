// Per-page SEO: titles, descriptions, canonical URLs and structured data.
// Used in two places:
//   1. scripts/prerender.js writes these tags into each page's static HTML (what Google reads).
//   2. src/seo/useDocumentMeta.js keeps them in sync when visitors navigate inside the app.

import { SITE, absoluteUrl } from '../config/site';
import { servicesMap } from '../data/services';
import { GENERAL_FAQS } from '../data/faqs';
import { getPostBySlug, splitFaq, blockPlainText } from '../utils/blogStorage';

const STATIC_PAGES = {
  '/': {
    title: `${SITE.name} | Web Design, SEO & Digital Marketing Agency in Ahmedabad`,
    description:
      'Studio Nexivo builds fast, mobile-first websites and runs local SEO, Google Maps, Meta and Google Ads campaigns for growing businesses across India. Websites from ₹7,000.',
  },
  '/about': {
    title: `About Us | ${SITE.name}`,
    description:
      'Meet Jay Parmar and Saurav Vaghela, the founders of Studio Nexivo. We build fast websites and digital marketing campaigns for businesses across India.',
  },
  '/services': {
    title: `Services: Websites, SEO, Ads & Social Media | ${SITE.name}`,
    description:
      'Website development, local SEO and Google Maps optimisation, Google and Meta Ads, social media management and content creation from one Ahmedabad team.',
  },
  '/pricing': {
    title: `Pricing: Websites from ₹7,000 | ${SITE.name}`,
    description:
      'Clear, fixed pricing for websites, SEO, social media and paid ads. Starter websites from ₹7,000, SEO from ₹6,999/month. 50% advance, 50% on launch.',
  },
  '/contact': {
    title: `Contact Us | ${SITE.name}`,
    description: `Talk to Studio Nexivo about your website or marketing project. WhatsApp ${SITE.phoneDisplay}, email ${SITE.email}. ${SITE.hoursDisplay}.`,
  },
  '/blog': {
    title: `Blog: Web Design, SEO & Ads Insights | ${SITE.name}`,
    description:
      'Practical articles on website speed, local SEO, Google Maps ranking, and Google and Meta Ads for Indian businesses.',
  },
  '/terms': {
    title: `Terms & Conditions | ${SITE.name}`,
    description: 'The terms that apply when using the Studio Nexivo website and services.',
  },
  '/privacy': {
    title: `Privacy Policy | ${SITE.name}`,
    description: 'How Studio Nexivo collects, uses and protects your personal data.',
  },
  '/cookies': {
    title: `Cookie Policy | ${SITE.name}`,
    description: 'How the Studio Nexivo website uses cookies and similar technologies.',
  },
};

const NOT_FOUND = {
  title: `Page Not Found | ${SITE.name}`,
  description: 'The page you were looking for could not be found.',
  noindex: true,
};

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function blogFaqSchema(post) {
  const { faqs } = splitFaq(post.blocks || []);
  const items = faqs
    .map((f) => ({ q: f.q, a: f.blocks.map(blockPlainText).join(' ').trim() }))
    .filter((f) => f.q && f.a);
  return items.length ? [faqSchema(items)] : [];
}

function normalise(pathname) {
  if (!pathname) return '/';
  const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

/**
 * Returns { title, description, path, image, type, noindex, jsonLd[] } for a URL path.
 */
export function getPageMeta(pathname) {
  const path = normalise(pathname);
  const base = { path, image: absoluteUrl(SITE.ogImage), type: 'website', noindex: false, jsonLd: [] };

  if (STATIC_PAGES[path]) {
    const meta = { ...base, ...STATIC_PAGES[path] };
    if (path === '/pricing') {
      meta.jsonLd = [faqSchema(GENERAL_FAQS)];
    }
    return meta;
  }

  if (path === '/admin') {
    return { ...base, title: `Blog Admin | ${SITE.name}`, description: 'Studio Nexivo blog admin.', noindex: true };
  }

  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const service = servicesMap[serviceMatch[1]];
    if (!service) return { ...base, ...NOT_FOUND };
    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.subtitle,
        provider: { '@id': `${SITE.url}/#organization` },
        areaServed: 'IN',
        url: absoluteUrl(path),
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: service.title, path },
      ]),
    ];
    if (service.faqs && service.faqs.length) jsonLd.push(faqSchema(service.faqs));
    return {
      ...base,
      title: `${service.title} in Ahmedabad & across India | ${SITE.name}`,
      description: service.subtitle,
      jsonLd,
    };
  }

  const blogMatch = path.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const post = getPostBySlug(blogMatch[1]);
    if (!post) return { ...base, ...NOT_FOUND };
    const image = post.featuredImage ? absoluteUrl(post.featuredImage) : base.image;
    return {
      ...base,
      title: `${post.metaTitle || post.title} | ${SITE.name}`,
      description: post.metaDescription || post.excerpt,
      image,
      type: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.metaDescription || post.excerpt,
          image,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          author: { '@type': 'Person', name: post.author },
          publisher: { '@id': `${SITE.url}/#organization` },
          mainEntityOfPage: absoluteUrl(path),
        },
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path },
        ]),
        ...blogFaqSchema(post),
      ],
    };
  }

  return { ...base, ...NOT_FOUND };
}

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** The <head> tags for a page, as an HTML string (used by the prerender script). */
export function renderHeadTags(meta) {
  const url = absoluteUrl(meta.path);
  const tags = [
    `<title>${escapeText(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" data-page-meta />`,
    meta.noindex
      ? `<meta name="robots" content="noindex" data-page-meta />`
      : `<link rel="canonical" href="${escapeAttr(url)}" data-page-meta />`,
    `<meta property="og:type" content="${meta.type}" data-page-meta />`,
    `<meta property="og:url" content="${escapeAttr(url)}" data-page-meta />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" data-page-meta />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" data-page-meta />`,
    `<meta property="og:image" content="${escapeAttr(meta.image)}" data-page-meta />`,
    `<meta name="twitter:card" content="summary_large_image" data-page-meta />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" data-page-meta />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" data-page-meta />`,
    `<meta name="twitter:image" content="${escapeAttr(meta.image)}" data-page-meta />`,
    ...meta.jsonLd.map(
      (obj) =>
        `<script type="application/ld+json" data-page-meta>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`
    ),
  ];
  return tags.join('\n  ');
}

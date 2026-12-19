// Sitemap and pre-render route list for Nexivo.
// Built from the real service and blog data, so new posts and services
// are picked up automatically at build time.

import { SITE } from '../config/site';
import { serviceSlugs } from '../data/services';
import { getPublishedPosts } from './blogStorage';

const CORE_PAGES = [
  { url: '/', priority: '1.0', changefreq: 'weekly' },
  { url: '/services', priority: '0.9', changefreq: 'monthly' },
  { url: '/pricing', priority: '0.9', changefreq: 'monthly' },
  { url: '/blog', priority: '0.8', changefreq: 'weekly' },
  { url: '/about', priority: '0.7', changefreq: 'monthly' },
  { url: '/contact', priority: '0.8', changefreq: 'yearly' },
  { url: '/terms', priority: '0.2', changefreq: 'yearly' },
  { url: '/privacy', priority: '0.2', changefreq: 'yearly' },
  { url: '/cookies', priority: '0.2', changefreq: 'yearly' },
];

/** Every public route that should be pre-rendered and listed in the sitemap. */
export function getPublicRoutes() {
  const today = new Date().toISOString().split('T')[0];
  return [
    ...CORE_PAGES.map((p) => ({ ...p, lastmod: today })),
    ...serviceSlugs.map((slug) => ({
      url: `/services/${slug}`,
      priority: '0.9',
      changefreq: 'monthly',
      lastmod: today,
    })),
    ...getPublishedPosts().map((post) => ({
      url: `/blog/${post.slug}`,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: (post.updatedAt || post.publishedAt || today).split('T')[0],
    })),
  ];
}

export function generateSitemapXml() {
  const urls = getPublicRoutes()
    .map(
      (r) => `  <url>
    <loc>${SITE.url}${r.url === '/' ? '/' : r.url}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

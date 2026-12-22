import type { MetadataRoute } from "next";
import { SITE } from "@/content";
import { getPosts, SERVICES_LIST } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/blog`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE.url}/book`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/audit`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/cookies`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_LIST.map((s) => ({
    url: `${SITE.url}/services/${s.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // Read from src/content/posts.json, so posts from the blog automation and /admin appear automatically
  const blogRoutes: MetadataRoute.Sitemap = getPosts().map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt || p.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}

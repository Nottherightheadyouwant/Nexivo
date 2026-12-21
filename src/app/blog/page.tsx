import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/pages";
import { SITE } from "@/content";

export const metadata: Metadata = {
  title: "Blog — SEO, React Web Dev & Paid Ads Guides",
  description:
    "Actionable guides from Studio Nexivo on local SEO, Google Maps ranking, fast React websites, and high-ROAS Google & Meta Ads.",
  alternates: { canonical: `${SITE.url}/blog` },
};

export default function BlogIndexPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
    ],
  };

  return (
    <section className="relative min-h-[100svh] overflow-x-clip pb-24 pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_20%,black_25%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 md:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent-sky/45 bg-accent-sky/12 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-cobalt-text uppercase">
          Blog &amp; Guides
        </span>
        <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase">
          Playbooks that{" "}
          <span className="text-accent">actually rank.</span>
        </h1>
        <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-fg-muted md:text-[17px]">
          Short, practical reads from our India &amp; London founders on web
          speed, Google Maps ranking, and paid lead generation.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {BLOG_POSTS.map((post, idx) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col justify-between rounded-[22px] border border-line-strong bg-surface p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent md:p-7"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase">
                  <span className="text-accent">{post.category}</span>
                  <span className="text-fg-subtle">{post.readTime}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.12] tracking-[-0.025em] text-fg">
                  {post.title}
                </h2>
                <p className="mt-3 text-[14px] leading-[1.6] text-fg-muted">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] uppercase">
                <span className="text-fg-subtle tabular-nums">
                  0{idx + 1} · {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-fg group-hover:text-accent">
                  Read guide
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

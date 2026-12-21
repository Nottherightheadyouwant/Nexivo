import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/pages";
import { SITE } from "@/content";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `${SITE.url}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `${SITE.url}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${SITE.url}/blog/${post.slug}`,
          },
        ],
      },
      {
        "@type": "Article",
        headline: post.title,
        description: post.summary,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        publisher: {
          "@type": "Organization",
          name: SITE.name,
          logo: { "@type": "ImageObject", url: `${SITE.url}${SITE.logoPath}` },
        },
        mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
      },
    ],
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="relative min-h-[100svh] overflow-x-clip pb-24 pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_15%,black_25%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-[820px] px-5 md:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.06em] text-fg-muted uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All articles
        </Link>

        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase">
            <span className="rounded-full border border-accent/45 bg-accent/10 px-3 py-1 font-bold text-accent">
              {post.category}
            </span>
            <span className="text-fg-subtle">{post.readTime}</span>
            <span className="text-fg-subtle tabular-nums">{post.publishedAt}</span>
          </div>
          <h1 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-fg">
            {post.title}
          </h1>
          <p className="mt-4 text-[17px] leading-[1.6] text-fg-muted">
            {post.summary}
          </p>
        </header>

        <div className="mt-8 space-y-8 rounded-[24px] border border-line-strong bg-surface p-6 text-[16px] leading-[1.72] text-fg-muted md:p-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-fg">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="mt-3">
                  {p}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-fg/85">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <p className="text-[15px] font-medium text-fg">
              Want help applying this to your business?
            </p>
            <Link
              href="/pricing"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-accent px-5 font-mono text-[11px] font-bold tracking-[0.07em] text-bg uppercase transition-colors hover:bg-fg"
            >
              See packages
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/blog/${r.slug}`}
              className="rounded-[18px] border border-line bg-surface/60 p-5 transition-colors hover:border-accent"
            >
              <p className="font-mono text-[10px] font-bold tracking-[0.07em] text-accent uppercase">
                {r.category}
              </p>
              <p className="mt-2 font-display text-lg font-bold leading-[1.2] text-fg">
                {r.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

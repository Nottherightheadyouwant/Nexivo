import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getPosts, readingMinutes } from "@/lib/site-data";
import { breadcrumbSchema, Container, CtaBand, Crumbs, JsonLd, PageHeader, PageShell } from "@/components/pages/PageParts";

export const metadata: Metadata = {
  title: "Blog: Websites, SEO & Local Marketing Tips",
  description:
    "Practical guides on websites, Google Business Profile, local SEO and ads for small businesses in India, written by the Nexivo founders.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  const [lead, ...rest] = posts;

  return (
    <PageShell>
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }])} />
      <Container>
        <Crumbs items={[{ label: "Blog" }]} />
        <PageHeader
          eyebrow="Blog"
          title="Plain advice on getting"
          accent="found online."
          intro="Guides on websites, Google Maps, SEO and ads for small businesses."
        />

        {lead ? (
          <Link
            href={`/blog/${lead.slug}`}
            className="group mb-10 grid grid-cols-1 overflow-hidden rounded-[24px] border border-line bg-surface transition-colors hover:border-accent/60 lg:grid-cols-2"
          >
            {lead.featuredImage ? (
              <div className="relative aspect-[1200/630] w-full">
                <Image src={lead.featuredImage} alt={lead.featuredImageAlt || lead.title} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
              </div>
            ) : null}
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-[13px] font-semibold text-accent">
                {lead.category} · {readingMinutes(lead)} min read
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-fg group-hover:text-accent">
                {lead.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-fg-muted">{lead.excerpt}</p>
              <p className="mt-5 text-[13px] text-fg-subtle">
                {lead.author} · {formatDate(lead.publishedAt)}
              </p>
            </div>
          </Link>
        ) : (
          <p className="text-fg-muted">New posts are on the way.</p>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-surface transition-colors hover:border-accent/60"
            >
              {post.featuredImage ? (
                <div className="relative aspect-[1200/630] w-full">
                  <Image src={post.featuredImage} alt={post.featuredImageAlt || post.title} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[13px] font-semibold text-accent">
                  {post.category} · {readingMinutes(post)} min read
                </p>
                <h2 className="mt-2 text-[19px] font-bold leading-[1.3] text-fg group-hover:text-accent">{post.title}</h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-fg-muted">{post.excerpt}</p>
                <p className="mt-auto pt-5 text-[13px] text-fg-subtle">{formatDate(post.publishedAt)}</p>
              </div>
            </Link>
          ))}
        </div>

        <CtaBand
          title="Rather we just did it for you?"
          text="Websites from ₹8,999 (start with a ₹999 token) and Google Maps management from ₹4,999 a month, handled directly by the founders."
          message="Hi Studio Nexivo, I read your blog and I'd like some help with my business."
        />
      </Container>
    </PageShell>
  );
}

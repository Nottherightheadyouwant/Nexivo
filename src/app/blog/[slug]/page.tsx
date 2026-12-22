import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/content";
import {
  blockPlainText,
  formatDate,
  getPost,
  getPosts,
  readingMinutes,
  splitFaq,
  type PostBlock,
} from "@/lib/site-data";
import { RichText } from "@/components/pages/RichText";
import {
  breadcrumbSchema,
  Container,
  CtaBand,
  Crumbs,
  FaqList,
  faqSchema,
  JsonLd,
  PageShell,
} from "@/components/pages/PageParts";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author],
      images: post.featuredImage ? [{ url: post.featuredImage, width: 1200, height: 630, alt: post.featuredImageAlt || post.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "heading": {
      const id = block.text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      return block.level === 3 ? (
        <h3 id={id} className="mt-9 scroll-mt-28 text-[21px] font-bold leading-[1.3] text-fg">
          <RichText text={block.text} />
        </h3>
      ) : (
        <h2 id={id} className="mt-12 scroll-mt-28 font-display text-[clamp(1.6rem,3vw,2.1rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-fg">
          <RichText text={block.text} />
        </h2>
      );
    }
    case "quote":
      return (
        <blockquote className="my-8 border-l-4 border-accent pl-5 text-[19px] leading-[1.6] text-fg">
          <RichText text={block.text} />
        </blockquote>
      );
    case "list": {
      const Tag = block.style === "ordered" ? "ol" : "ul";
      return (
        <Tag className={`my-5 space-y-2.5 pl-6 text-[17px] leading-[1.7] text-fg-muted ${block.style === "ordered" ? "list-decimal" : "list-disc"} marker:text-accent`}>
          {block.items.map((item, idx) => (
            <li key={idx}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case "image": {
      const src = block.src || block.url;
      if (!src) return null;
      return (
        <figure className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={block.alt || ""} loading="lazy" className="w-full rounded-[18px] border border-line" />
          {block.caption ? <figcaption className="mt-2 text-[13px] text-fg-subtle">{block.caption}</figcaption> : null}
        </figure>
      );
    }
    default:
      return (
        <p className="my-5 text-[17px] leading-[1.75] text-fg-muted">
          <RichText text={block.text} />
        </p>
      );
  }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { before, after, faqTitle, faqs } = splitFaq(post.blocks);
  const faqPlain = faqs.map((f) => ({ q: f.q, a: f.blocks.map(blockPlainText).join(" ") }));
  const related = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const url = `${SITE.url}/blog/${post.slug}`;

  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.metaDescription || post.excerpt,
            image: post.featuredImage ? `${SITE.url}${post.featuredImage}` : undefined,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt || post.publishedAt,
            author: { "@type": "Person", name: post.author, jobTitle: post.authorRole },
            publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}${SITE.logoPath}` } },
            mainEntityOfPage: url,
            keywords: post.focusKeyword,
          },
          ...(faqPlain.length ? [faqSchema(faqPlain)] : []),
        ]}
      />
      <Container narrow>
        <Crumbs items={[{ label: "Blog", href: "/blog" }, { label: post.category }]} />
        <article>
          <header>
            <p className="text-[14px] font-semibold text-accent">
              {post.category} · {readingMinutes(post)} min read
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-fg">
              {post.title}
            </h1>
            <div className="mt-6 flex items-center gap-3">
              {post.authorAvatar ? (
                <Image src={post.authorAvatar} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
              ) : null}
              <div className="text-[14px]">
                <p className="font-semibold text-fg">{post.author}</p>
                <p className="text-fg-subtle">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </p>
              </div>
            </div>
          </header>

          {post.featuredImage ? (
            <div className="relative mt-8 aspect-[1200/630] w-full overflow-hidden rounded-[22px] border border-line">
              <Image src={post.featuredImage} alt={post.featuredImageAlt || post.title} fill priority sizes="(min-width: 820px) 760px, 100vw" className="object-cover" />
            </div>
          ) : null}

          <div className="mt-8">
            {before.map((block, idx) => (
              <Block key={block.id || idx} block={block} />
            ))}

            {faqs.length ? (
              <section className="mt-12" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="mb-6 font-display text-[clamp(1.6rem,3vw,2.1rem)] font-extrabold tracking-[-0.03em] text-fg">
                  {faqTitle}
                </h2>
                <FaqList
                  faqs={faqs.map((f) => ({
                    q: f.q,
                    a: f.blocks.map((b, i) => <Block key={b.id || i} block={b} />),
                  }))}
                />
              </section>
            ) : null}

            {after.map((block, idx) => (
              <Block key={block.id || idx} block={block} />
            ))}
          </div>
        </article>

        {related.length ? (
          <section className="mt-16 border-t border-line pt-10">
            <h2 className="mb-5 font-display text-[24px] font-extrabold tracking-[-0.03em] text-fg">Keep reading</h2>
            <ul className="space-y-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="flex min-h-[44px] items-center text-[16px] font-semibold text-fg hover:text-accent">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <CtaBand
          title="Want this done for your business?"
          text="We set up websites, Google Business Profiles and local SEO for small businesses. Message the founders directly."
          message={`Hi Studio Nexivo, I read "${post.title}" and I'd like some help.`}
        />
      </Container>
    </PageShell>
  );
}

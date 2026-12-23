/**
 * Content for the inner pages (services, pricing, blog), carried over from the
 * current live site so no page that Google already knows about disappears.
 * Blog posts live in src/content/posts.json, the same file the blog automation and
 * the /admin editor write to, so new posts appear here with no other change.
 */
import servicesJson from "@/data/services.json";
import faqsJson from "@/data/faqs.json";
import postsJson from "@/content/posts.json";

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  tag: string;
  title: string;
  shortTitle?: string;
  subtitle: string;
  fullDesc: string;
  deliverables: string[];
  process: { step: string; title: string; desc: string }[];
  budget: string;
  listBudget?: string;
  underTheHood?: string[];
  timeline: string;
  faqs: Faq[];
};

export type PricingTier = {
  name: string;
  desc: string;
  price: string;
  note: string;
  popular?: boolean;
  ribbon?: string;
  features: string[];
};

export type PricingCategory = { id: string; label: string };

export type PostBlock =
  | { id?: string; type: "text"; text: string }
  | { id?: string; type: "heading"; level?: number; text: string }
  | { id?: string; type: "quote"; text: string }
  | { id?: string; type: "list"; style?: "ordered" | "unordered"; items: string[] }
  | { id?: string; type: "image"; src?: string; url?: string; alt?: string; caption?: string };

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  status: string;
  featured?: boolean;
  publishedAt: string;
  updatedAt?: string;
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  blocks: PostBlock[];
};

export const SERVICES_LIST = servicesJson as Service[];
export const GENERAL_FAQS = faqsJson as Faq[];

export function getService(slug: string): Service | undefined {
  return SERVICES_LIST.find((service) => service.slug === slug);
}

export function serviceName(service: Service): string {
  return service.shortTitle || service.title;
}

export function getPosts(): Post[] {
  return (postsJson as Post[])
    .filter((post) => post.status === "published")
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

const FAQ_HEADING = /^(frequently asked questions|faqs?)$/i;

/** Pulls a "Frequently asked questions" section (an H2 followed by H3 questions) out of a post. */
export function splitFaq(blocks: PostBlock[]) {
  const isMain = (b: PostBlock) => b.type === "heading" && b.level !== 3;
  const start = blocks.findIndex(
    (b) => isMain(b) && FAQ_HEADING.test(("text" in b ? b.text : "").trim())
  );
  if (start === -1) return { before: blocks, after: [] as PostBlock[], faqTitle: null, faqs: [] as { q: string; blocks: PostBlock[] }[] };
  let end = blocks.findIndex((b, i) => i > start && isMain(b));
  if (end === -1) end = blocks.length;
  const faqs: { q: string; blocks: PostBlock[] }[] = [];
  for (const b of blocks.slice(start + 1, end)) {
    if (b.type === "heading") faqs.push({ q: b.text, blocks: [] });
    else if (faqs.length) faqs[faqs.length - 1].blocks.push(b);
  }
  if (!faqs.length) return { before: blocks, after: [] as PostBlock[], faqTitle: null, faqs };
  const first = blocks[start];
  return {
    before: blocks.slice(0, start),
    after: blocks.slice(end),
    faqTitle: first.type === "heading" ? first.text : "Frequently asked questions",
    faqs,
  };
}

/** Plain text for schema and reading time: drops the [text](url) and **bold** markers. */
export function plainText(raw: string): string {
  return raw.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
}

export function blockPlainText(b: PostBlock): string {
  if (b.type === "list") return plainText(b.items.join(" "));
  if (b.type === "image") return "";
  return plainText(b.text || "");
}

export function readingMinutes(post: Post): number {
  const words = post.blocks.map(blockPlainText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

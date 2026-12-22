import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Renders blog text with two simple markers, safely (no raw HTML is ever injected):
 *   [link text](/services/seo)            internal link
 *   [link text](https://example.com/page) external link, new tab
 *   **bold text**                         bold
 */
const TOKEN = /\[([^\]\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*\n]{1,300})\*\*/g;
const SITE_HOSTS = ["studionexivo.com", "www.studionexivo.com"];

function toInternalPath(url: string): string | null {
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const u = new URL(url);
    if (u.protocol === "https:" && SITE_HOSTS.includes(u.hostname)) {
      return `${u.pathname}${u.search}${u.hash}` || "/";
    }
  } catch {
    return null;
  }
  return null;
}

const linkClass = "font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent";

export function RichText({ text }: { text: string }) {
  if (!text) return null;
  const parts: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(TOKEN)) {
    const idx = match.index ?? 0;
    if (idx > last) parts.push(text.slice(last, idx));
    const [whole, label, url, bold] = match;
    if (bold) {
      parts.push(
        <strong key={key++} className="font-semibold text-fg">
          {bold}
        </strong>
      );
    } else {
      const internal = toInternalPath(url);
      if (internal) {
        parts.push(
          <Link key={key++} href={internal} className={linkClass}>
            {label}
          </Link>
        );
      } else if (/^https:\/\//.test(url)) {
        parts.push(
          <a key={key++} href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {label}
          </a>
        );
      } else {
        parts.push(whole);
      }
    }
    last = idx + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

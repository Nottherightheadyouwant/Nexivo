import React from 'react';
import { Link } from 'react-router-dom';

// Renders blog text with two simple markers, safely (no raw HTML is ever injected):
//   [link text](/services/seo)            -> internal link (same tab)
//   [link text](https://example.com/page) -> external link (new tab)
//   **bold text**                         -> bold
// Only site paths starting with "/" and https:// addresses become links; anything else stays plain text.

const TOKEN_SOURCE = /\[([^\]\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*\n]{1,300})\*\*/.source;
const SITE_HOSTS = ['studionexivo.com', 'www.studionexivo.com'];

function toInternalPath(url) {
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  try {
    const u = new URL(url);
    if (u.protocol === 'https:' && SITE_HOSTS.includes(u.hostname)) return `${u.pathname}${u.search}${u.hash}` || '/';
  } catch {
    return null;
  }
  return null;
}

export default function RichText({ text }) {
  if (!text) return null;
  const parts = [];
  let last = 0;
  let match;
  let key = 0;
  const token = new RegExp(TOKEN_SOURCE, 'g');
  while ((match = token.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [whole, label, url, bold] = match;
    if (bold) {
      parts.push(<strong key={key++}>{bold}</strong>);
    } else {
      const internal = toInternalPath(url);
      if (internal) {
        parts.push(<Link key={key++} to={internal} className="rich-link">{label}</Link>);
      } else if (/^https:\/\//.test(url)) {
        parts.push(
          <a key={key++} href={url} target="_blank" rel="noopener noreferrer" className="rich-link">{label}</a>
        );
      } else {
        parts.push(whole);
      }
    }
    last = match.index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

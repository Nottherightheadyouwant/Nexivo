// Blog content helpers for Nexivo.
//
// Posts live in src/content/posts.json, which is part of the codebase.
// That means every visitor sees the same posts, and every published post
// is pre-rendered to static HTML and added to the sitemap at build time.
//
// To write or edit posts: open https://www.studionexivo.com/admin and sign in with GitHub
// (only the founders' accounts are allowed). Saving commits posts.json to the repository
// and Vercel rebuilds the site. Running `npm run dev` gives the same editor locally.

// The old Vite dev-only editor API is not used in the Next.js site: the admin always talks to /api.
const LOCAL_DEV = false;
import postsData from '../content/posts.json';

function sortByDate(posts) {
  return [...posts].sort(
    (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)
  );
}

/** Every post, drafts included (used by the local editor). */
export function getAllPosts() {
  return sortByDate(postsData);
}

/** Published posts only (used by the public blog). */
export function getPublishedPosts() {
  return getAllPosts().filter((p) => p.status === 'published');
}

/** A published post by slug, or undefined. Drafts can be previewed with `npm run dev`. */
export function getPostBySlug(slug, { includeDrafts = false } = {}) {
  const pool = includeDrafts ? getAllPosts() : getPublishedPosts();
  return pool.find((p) => p.slug === slug);
}

// ---------- Admin editor ----------
// Live site: the editor talks to /api/posts, which checks the founder's GitHub login and
// commits posts.json to the repository (Vercel then rebuilds the site).
// Local development (npm run dev): it saves straight into src/content/posts.json instead.

const DEV_API = '/__nexivo/posts';
const LIVE_API = '/api/posts';

async function readError(res) {
  try {
    const data = await res.json();
    return data.error || `Request failed (${res.status})`;
  } catch {
    return `Request failed (${res.status})`;
  }
}

/** Who is signed in to the admin: { login } | { signedOut: true } | { notConfigured: [...] }. */
export async function getAdminSession() {
  if (LOCAL_DEV) return { login: 'local' };
  const res = await fetch('/api/auth/me', { credentials: 'same-origin', cache: 'no-store' });
  if (res.ok) return res.json();
  if (res.status === 503) {
    const data = await res.json().catch(() => ({}));
    return { notConfigured: data.missing || [] };
  }
  return { signedOut: true };
}

/** Loads every post, drafts included. Returns { posts, sha }. */
export async function loadAdminPosts() {
  if (LOCAL_DEV) return { posts: getAllPosts(), sha: null };
  const res = await fetch(LIVE_API, { credentials: 'same-origin', cache: 'no-store' });
  if (!res.ok) throw new Error(await readError(res));
  const data = await res.json();
  return { posts: sortByDate(data.posts), sha: data.sha };
}

async function writePosts(posts, sha, message) {
  if (LOCAL_DEV) {
    const res = await fetch(DEV_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(posts, null, 2),
    });
    if (!res.ok) throw new Error(`Saving failed (${res.status})`);
    return { posts: sortByDate(posts), sha: null };
  }
  const res = await fetch(LIVE_API, {
    method: 'PUT',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ posts, sha, message }),
  });
  if (!res.ok) throw new Error(await readError(res));
  const data = await res.json();
  return { posts: sortByDate(posts), sha: data.sha };
}

/** Adds or updates a post. Returns { posts, sha }. */
export async function savePost(postData, currentPosts, sha) {
  const posts = [...currentPosts];
  const existingIdx = posts.findIndex((p) => p.id === postData.id);
  const slugTaken = posts.some((p) => p.slug === postData.slug && p.id !== postData.id);
  if (slugTaken) {
    throw new Error(`Another post already uses the address /blog/${postData.slug}`);
  }

  const now = new Date().toISOString();
  const previous = existingIdx >= 0 ? posts[existingIdx] : {};
  const formattedPost = {
    ...postData,
    id: postData.id || `post-${Date.now()}`,
    slug: postData.slug || slugify(postData.title),
    publishedAt: previous.publishedAt || now,
    updatedAt: now,
  };

  if (existingIdx >= 0) {
    posts[existingIdx] = formattedPost;
  } else {
    posts.unshift(formattedPost);
  }

  const verb = existingIdx >= 0 ? 'Update' : 'Add';
  return writePosts(posts, sha, `Blog: ${verb} "${formattedPost.title}"`);
}

/** Deletes a post. Returns { posts, sha }. */
export async function deletePost(id, currentPosts, sha) {
  const target = currentPosts.find((p) => p.id === id);
  return writePosts(
    currentPosts.filter((p) => p.id !== id),
    sha,
    `Blog: Delete "${target ? target.title : id}"`
  );
}

// ---------- Formatting helpers ----------

export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getReadTime(blocksOrText) {
  let text = '';
  if (Array.isArray(blocksOrText)) {
    text = blocksOrText.map((b) => b.text || (b.items ? b.items.join(' ') : '')).join(' ');
  } else if (typeof blocksOrText === 'string') {
    text = blocksOrText;
  }
  // Drop link addresses and bold markers so they don't count as words.
  text = text.replace(/\]\([^)\s]*\)/g, ' ').replace(/[[\]*]/g, '');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    });
  } catch (e) {
    return dateStr;
  }
}

export const AUTHORS = {
  'Jay Parmar': { role: 'Founder & Creative Director', avatar: '/team/jay-parmar.webp' },
  'Saurav Vaghela': { role: 'Co-Founder & Technical Lead', avatar: '/team/saurav-vaghela.webp' },
};

const FAQ_HEADING = /^(frequently asked questions|faqs?)$/i;

/**
 * Splits a post's blocks at its "Frequently asked questions" H2.
 * Each H3 after it becomes a question; the blocks under it are the answer.
 * Returns { body, faqTitle, faqs: [{ q, blocks }] }; faqs is empty when the post has none.
 */
export function splitFaq(blocks = []) {
  const start = blocks.findIndex((b) => b.type === 'heading' && b.level !== 3 && FAQ_HEADING.test((b.text || '').trim()));
  if (start === -1) return { body: blocks, faqTitle: null, faqs: [] };
  let end = blocks.findIndex((b, i) => i > start && b.type === 'heading' && b.level !== 3);
  if (end === -1) end = blocks.length;
  const faqs = [];
  for (const b of blocks.slice(start + 1, end)) {
    if (b.type === 'heading') faqs.push({ q: b.text, blocks: [] });
    else if (faqs.length) faqs[faqs.length - 1].blocks.push(b);
  }
  if (!faqs.length) return { body: blocks, faqTitle: null, faqs: [] };
  return {
    body: [...blocks.slice(0, start), { type: 'faq-placeholder' }, ...blocks.slice(end)],
    faqTitle: blocks[start].text,
    faqs,
  };
}

/** Plain text of a block (link and bold markup removed), for structured data. */
export function blockPlainText(b) {
  const raw = b.type === 'list' ? (b.items || []).join(' ') : b.text || '';
  return raw.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
}

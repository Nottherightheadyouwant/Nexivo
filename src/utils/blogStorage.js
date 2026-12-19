// Blog content helpers for Nexivo.
//
// Posts live in src/content/posts.json, which is part of the codebase.
// That means every visitor sees the same posts, and every published post
// is pre-rendered to static HTML and added to the sitemap at build time.
//
// To write or edit posts: run `npm run dev` and open http://localhost:5173/admin.
// The local editor saves straight into src/content/posts.json. Commit and push
// that file and the live site updates on the next deploy. There is no admin
// page on the live site, so there is nothing for anyone to log in to.

import postsData from '../content/posts.json';

const BLOG_API = '/__nexivo/posts';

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

// ---------- Local editor (dev only) ----------

async function writePosts(posts) {
  if (!import.meta.env.DEV) {
    throw new Error('Posts can only be edited in the local editor (npm run dev).');
  }
  const res = await fetch(BLOG_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(posts, null, 2),
  });
  if (!res.ok) {
    throw new Error(`Saving failed (${res.status})`);
  }
  return sortByDate(posts);
}

export async function savePost(postData, currentPosts) {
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

  return writePosts(posts);
}

export async function deletePost(id, currentPosts) {
  return writePosts(currentPosts.filter((p) => p.id !== id));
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

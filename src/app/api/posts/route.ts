// Blog posts API for the founders' admin page.
//   GET  /api/posts  -> current src/content/posts.json from GitHub (drafts included)
//   PUT  /api/posts  -> validates and commits a new posts.json to GitHub as the signed-in founder.
// The commit triggers a normal Vercel deploy, so the post goes live about a minute later.
import type { NextRequest } from "next/server";
import { adminConfig, getSession, json, sameOrigin } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

const FILE_PATH = "src/content/posts.json";
const MAX_BYTES = 1_000_000;
const BLOCK_TYPES = new Set(["heading", "text", "quote", "list", "image", "code"]);

type Cfg = ReturnType<typeof adminConfig>;
type AnyPost = Record<string, unknown> & { blocks?: unknown };

function gh(path: string, token: string, init: RequestInit = {}) {
  return fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "nexivo-admin",
      ...((init.headers as Record<string, string>) || {}),
    },
  });
}

async function readFile(cfg: Cfg, token: string) {
  const res = await gh(`/repos/${cfg.repo}/contents/${FILE_PATH}?ref=${encodeURIComponent(cfg.branch)}`, token);
  if (!res.ok) throw new Error(`GitHub read failed (${res.status})`);
  const data = (await res.json()) as { content: string; sha: string };
  const posts = JSON.parse(Buffer.from(data.content, "base64").toString("utf8"));
  return { posts, sha: data.sha };
}

const isStr = (v: unknown, max: number): v is string => typeof v === "string" && v.length <= max;
const isUrl = (v: unknown) =>
  v === "" || v === undefined || (typeof v === "string" && v.length <= 2000 && /^(https:\/\/|\/)/.test(v));

function validate(posts: unknown): string | null {
  if (!Array.isArray(posts) || posts.length > 500) return "Expected a list of up to 500 posts.";
  const slugs = new Set<string>();
  for (const p of posts as AnyPost[]) {
    if (!p || typeof p !== "object") return "Every post must be an object.";
    if (!isStr(p.id, 100) || !p.id) return "Every post needs an id.";
    if (!isStr(p.title, 300) || !p.title.trim()) return "Every post needs a title.";
    if (!isStr(p.slug, 200) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) return `Invalid address for "${p.title}".`;
    if (slugs.has(p.slug)) return `Two posts use /blog/${p.slug}.`;
    slugs.add(p.slug);
    if (!["published", "draft"].includes(p.status as string)) return `Invalid status for "${p.title}".`;
    for (const f of ["excerpt", "metaTitle", "metaDescription", "focusKeyword", "category", "author", "authorRole", "featuredImageAlt"]) {
      if (p[f] !== undefined && !isStr(p[f], 2000)) return `Field ${f} is too long in "${p.title}".`;
    }
    if (!isUrl(p.featuredImage) || !isUrl(p.authorAvatar)) return `Images must be https:// links or site paths in "${p.title}".`;
    if (!Array.isArray(p.blocks) || p.blocks.length > 400) return `Content blocks missing in "${p.title}".`;
    for (const b of p.blocks as Record<string, unknown>[]) {
      if (!b || !BLOCK_TYPES.has(b.type as string)) return `Unknown content block in "${p.title}".`;
      if (b.text !== undefined && !isStr(b.text, 20000)) return `A block is too long in "${p.title}".`;
      if (b.items !== undefined && (!Array.isArray(b.items) || b.items.some((i) => !isStr(i, 2000))))
        return `Invalid list in "${p.title}".`;
      if (b.alt !== undefined && !isStr(b.alt, 300)) return `Image alt text is too long in "${p.title}".`;
      if (b.type === "image" && !isUrl(b.src)) return `Images must be https:// links or site paths in "${p.title}".`;
    }
  }
  return null;
}

export async function GET(req: NextRequest) {
  const cfg = adminConfig();
  if (cfg.missing.length) return json(503, { error: "not_configured", missing: cfg.missing });
  const session = getSession(req);
  if (!session) return json(401, { error: "signed_out" });
  try {
    const { posts, sha } = await readFile(cfg, session.githubToken);
    return json(200, { posts, sha });
  } catch {
    return json(502, { error: "Could not reach GitHub. Please try again." });
  }
}

export async function PUT(req: NextRequest) {
  const cfg = adminConfig();
  if (cfg.missing.length) return json(503, { error: "not_configured", missing: cfg.missing });
  const session = getSession(req);
  if (!session) return json(401, { error: "signed_out" });
  if (!sameOrigin(req, cfg.siteUrl)) return json(403, { error: "Bad origin" });

  let body: { posts?: unknown; sha?: string; message?: unknown };
  try {
    const raw = await req.text();
    if (raw.length > MAX_BYTES) return json(413, { error: "Could not read the posts." });
    body = JSON.parse(raw || "null");
  } catch {
    return json(400, { error: "Could not read the posts." });
  }

  const posts = body && body.posts;
  const problem = validate(posts);
  if (problem) return json(400, { error: problem });

  try {
    // Make sure nobody else saved in the meantime (both founders can edit).
    const current = await readFile(cfg, session.githubToken);
    if (body.sha && body.sha !== current.sha) {
      return json(409, { error: "The blog was changed by someone else since you opened it. Reload the editor and try again." });
    }

    const message = isStr(body.message, 200) && body.message ? body.message : "Blog: update posts";
    const content = Buffer.from(JSON.stringify(posts, null, 2) + "\n", "utf8").toString("base64");
    const put = await gh(`/repos/${cfg.repo}/contents/${FILE_PATH}`, session.githubToken, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: `${message} (via admin, ${session.login})`, content, sha: current.sha, branch: cfg.branch }),
    });
    if (!put.ok) {
      const detail =
        put.status === 403 || put.status === 404
          ? "Your GitHub account does not have write access to the repository."
          : `GitHub refused the save (${put.status}).`;
      return json(502, { error: detail });
    }
    const result = (await put.json()) as { content: { sha: string }; commit: { html_url: string } };
    return json(200, { ok: true, sha: result.content.sha, commit: result.commit.html_url });
  } catch {
    return json(502, { error: "Could not reach GitHub. Please try again." });
  }
}

// Shared helpers for the founders' blog admin (/admin): "Sign in with GitHub" and an
// encrypted session cookie. Same behaviour and environment variables as the old site,
// so the GitHub OAuth app and Vercel settings keep working unchanged.
import crypto from "node:crypto";
import type { NextRequest } from "next/server";

export const SESSION_COOKIE = "nexivo_admin";
export const STATE_COOKIE = "nexivo_oauth_state";
const SESSION_HOURS = 12;

export function adminConfig() {
  const missing = ["GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET", "SESSION_SECRET", "ADMIN_GITHUB_USERS"].filter(
    (k) => !process.env[k]
  );
  return {
    missing,
    clientId: process.env.GITHUB_CLIENT_ID || "",
    clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    secret: process.env.SESSION_SECRET || "",
    admins: (process.env.ADMIN_GITHUB_USERS || "")
      .split(",")
      .map((u) => u.trim().toLowerCase())
      .filter(Boolean),
    repo: process.env.GITHUB_REPO || "Nottherightheadyouwant/Nexivo",
    branch: process.env.GITHUB_BRANCH || "main",
    siteUrl: (process.env.SITE_URL || "https://www.studionexivo.com").replace(/\/$/, ""),
  };
}

function key(secret: string) {
  return crypto.createHash("sha256").update(secret).digest();
}

/** Encrypts and signs a small JSON payload (AES-256-GCM). */
export function seal(payload: unknown, secret: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key(secret), iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(payload), "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), data].map((b) => b.toString("base64url")).join(".");
}

export function unseal<T>(token: string, secret: string): T | null {
  try {
    const [iv, tag, data] = token.split(".").map((p) => Buffer.from(p, "base64url"));
    const decipher = crypto.createDecipheriv("aes-256-gcm", key(secret), iv);
    decipher.setAuthTag(tag);
    const json = Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

export const cookieOptions = (maxAge: number) => ({
  path: "/",
  httpOnly: true,
  secure: true,
  sameSite: "lax" as const,
  maxAge,
});

export function newSession(login: string, githubToken: string, secret: string) {
  const expires = Date.now() + SESSION_HOURS * 3600 * 1000;
  return { value: seal({ login, githubToken, expires }, secret), maxAge: SESSION_HOURS * 3600 };
}

type Session = { login: string; githubToken: string; expires: number };

/** Returns the signed-in founder's session, or null. */
export function getSession(req: NextRequest): Session | null {
  const cfg = adminConfig();
  if (cfg.missing.length) return null;
  const raw = req.cookies.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const session = unseal<Session>(raw, cfg.secret);
  if (!session || !session.login || session.expires < Date.now()) return null;
  if (!cfg.admins.includes(session.login.toLowerCase())) return null;
  return session;
}

export function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

/** Blocks cross-site writes: requests must come from the site itself. */
export function sameOrigin(req: NextRequest, siteUrl: string): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  return origin === siteUrl || origin === `https://${host}`;
}

export function requestHost(req: NextRequest): string {
  return req.headers.get("x-forwarded-host") || req.headers.get("host") || "www.studionexivo.com";
}

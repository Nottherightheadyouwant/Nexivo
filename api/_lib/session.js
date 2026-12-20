// Shared helpers for the admin login (Vercel serverless functions).
// Files in api/_lib are not exposed as URLs (Vercel skips names starting with "_").

import crypto from 'node:crypto';

export const SESSION_COOKIE = 'nexivo_admin';
export const STATE_COOKIE = 'nexivo_oauth_state';
const SESSION_HOURS = 12;

export function config() {
  const missing = ['GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET', 'SESSION_SECRET', 'ADMIN_GITHUB_USERS']
    .filter((k) => !process.env[k]);
  return {
    missing,
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    secret: process.env.SESSION_SECRET || '',
    admins: (process.env.ADMIN_GITHUB_USERS || '')
      .split(',')
      .map((u) => u.trim().toLowerCase())
      .filter(Boolean),
    repo: process.env.GITHUB_REPO || 'Nottherightheadyouwant/Nexivo',
    branch: process.env.GITHUB_BRANCH || 'main',
    siteUrl: (process.env.SITE_URL || 'https://www.studionexivo.com').replace(/\/$/, ''),
  };
}

function key(secret) {
  return crypto.createHash('sha256').update(secret).digest();
}

/** Encrypts and signs a small JSON payload (AES-256-GCM). */
export function seal(payload, secret) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key(secret), iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(payload), 'utf8'), cipher.final()]);
  return [iv, cipher.getAuthTag(), data].map((b) => b.toString('base64url')).join('.');
}

export function unseal(token, secret) {
  try {
    const [iv, tag, data] = token.split('.').map((p) => Buffer.from(p, 'base64url'));
    const decipher = crypto.createDecipheriv('aes-256-gcm', key(secret), iv);
    decipher.setAuthTag(tag);
    const json = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach((part) => {
    const i = part.indexOf('=');
    if (i > -1) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}

export function cookie(name, value, maxAgeSeconds) {
  return [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'Secure',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ].join('; ');
}

export function newSession(login, githubToken, secret) {
  const expires = Date.now() + SESSION_HOURS * 3600 * 1000;
  return { value: seal({ login, githubToken, expires }, secret), maxAge: SESSION_HOURS * 3600 };
}

/** Returns { login, githubToken } for a signed-in founder, or null. */
export function getSession(req) {
  const cfg = config();
  if (cfg.missing.length) return null;
  const raw = parseCookies(req)[SESSION_COOKIE];
  if (!raw) return null;
  const session = unseal(raw, cfg.secret);
  if (!session || !session.login || session.expires < Date.now()) return null;
  if (!cfg.admins.includes(session.login.toLowerCase())) return null;
  return session;
}

export function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

/** Blocks cross-site form posts: write requests must come from the site itself. */
export function sameOrigin(req, siteUrl) {
  const origin = req.headers.origin;
  if (!origin) return false;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return origin === siteUrl || origin === `https://${host}`;
}

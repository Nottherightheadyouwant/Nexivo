// Starts "Sign in with GitHub" for the blog admin.
import crypto from 'node:crypto';
import { config, cookie, STATE_COOKIE } from '../_lib/session.js';

export default function handler(req, res) {
  const cfg = config();
  if (cfg.missing.length) {
    res.statusCode = 500;
    res.end(`Admin login is not set up yet. Missing Vercel environment variables: ${cfg.missing.join(', ')}`);
    return;
  }
  const state = crypto.randomBytes(24).toString('base64url');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const params = new URLSearchParams({
    client_id: cfg.clientId,
    redirect_uri: `https://${host}/api/auth/callback`,
    scope: 'public_repo',
    state,
    allow_signup: 'false',
  });
  res.setHeader('Set-Cookie', cookie(STATE_COOKIE, state, 600));
  res.statusCode = 302;
  res.setHeader('Location', `https://github.com/login/oauth/authorize?${params}`);
  res.end();
}

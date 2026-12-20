// GitHub sends the founder back here after they approve the login.
import { config, cookie, parseCookies, newSession, SESSION_COOKIE, STATE_COOKIE } from '../_lib/session.js';

function finish(res, location, cookies = []) {
  res.setHeader('Set-Cookie', [cookie(STATE_COOKIE, '', 0), ...cookies]);
  res.statusCode = 302;
  res.setHeader('Location', location);
  res.end();
}

export default async function handler(req, res) {
  const cfg = config();
  const url = new URL(req.url, 'https://placeholder');
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const expected = parseCookies(req)[STATE_COOKIE];

  if (cfg.missing.length || !code || !state || !expected || state !== expected) {
    return finish(res, '/admin?error=login_failed');
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: cfg.clientId, client_secret: cfg.clientSecret, code }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) return finish(res, '/admin?error=login_failed');

    const userRes = await fetch('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${tokenData.access_token}`, 'User-Agent': 'nexivo-admin' },
    });
    const user = await userRes.json();
    if (!user.login || !cfg.admins.includes(user.login.toLowerCase())) {
      return finish(res, '/admin?error=not_allowed');
    }

    const session = newSession(user.login, tokenData.access_token, cfg.secret);
    return finish(res, '/admin', [cookie(SESSION_COOKIE, session.value, session.maxAge)]);
  } catch {
    return finish(res, '/admin?error=login_failed');
  }
}

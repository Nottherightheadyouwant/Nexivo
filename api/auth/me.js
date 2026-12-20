// Tells the admin page who is signed in.
import { config, getSession, sendJson } from '../_lib/session.js';

export default function handler(req, res) {
  const cfg = config();
  if (cfg.missing.length) return sendJson(res, 503, { error: 'not_configured', missing: cfg.missing });
  const session = getSession(req);
  if (!session) return sendJson(res, 401, { error: 'signed_out' });
  return sendJson(res, 200, { login: session.login });
}

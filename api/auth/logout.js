import { cookie, SESSION_COOKIE } from '../_lib/session.js';

export default function handler(req, res) {
  res.setHeader('Set-Cookie', cookie(SESSION_COOKIE, '', 0));
  res.statusCode = 302;
  res.setHeader('Location', '/admin');
  res.end();
}

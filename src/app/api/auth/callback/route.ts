// GitHub sends the founder back here after they approve the login.
import { NextRequest, NextResponse } from "next/server";
import { adminConfig, cookieOptions, newSession, SESSION_COOKIE, STATE_COOKIE } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

function finish(req: NextRequest, path: string, session?: { value: string; maxAge: number }) {
  const res = NextResponse.redirect(new URL(path, req.url), 302);
  res.cookies.set(STATE_COOKIE, "", cookieOptions(0));
  if (session) res.cookies.set(SESSION_COOKIE, session.value, cookieOptions(session.maxAge));
  return res;
}

export async function GET(req: NextRequest) {
  const cfg = adminConfig();
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const expected = req.cookies.get(STATE_COOKIE)?.value;

  if (cfg.missing.length || !code || !state || !expected || state !== expected) {
    return finish(req, "/admin?error=login_failed");
  }

  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: cfg.clientId, client_secret: cfg.clientSecret, code }),
    });
    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) return finish(req, "/admin?error=login_failed");

    const userRes = await fetch("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${tokenData.access_token}`, "User-Agent": "nexivo-admin" },
    });
    const user = (await userRes.json()) as { login?: string };
    if (!user.login || !cfg.admins.includes(user.login.toLowerCase())) {
      return finish(req, "/admin?error=not_allowed");
    }

    return finish(req, "/admin", newSession(user.login, tokenData.access_token, cfg.secret));
  } catch {
    return finish(req, "/admin?error=login_failed");
  }
}

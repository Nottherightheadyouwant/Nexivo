// Starts "Sign in with GitHub" for the blog admin.
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { adminConfig, cookieOptions, requestHost, STATE_COOKIE } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const cfg = adminConfig();
  if (cfg.missing.length) {
    return new Response(`Admin login is not set up yet. Missing Vercel environment variables: ${cfg.missing.join(", ")}`, {
      status: 500,
    });
  }
  const state = crypto.randomBytes(24).toString("base64url");
  const params = new URLSearchParams({
    client_id: cfg.clientId,
    redirect_uri: `https://${requestHost(req)}/api/auth/callback`,
    scope: "public_repo",
    state,
    allow_signup: "false",
  });
  const res = NextResponse.redirect(`https://github.com/login/oauth/authorize?${params}`, 302);
  res.cookies.set(STATE_COOKIE, state, cookieOptions(600));
  return res;
}

import { NextRequest, NextResponse } from "next/server";
import { cookieOptions, SESSION_COOKIE } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/admin", req.url), 302);
  res.cookies.set(SESSION_COOKIE, "", cookieOptions(0));
  return res;
}

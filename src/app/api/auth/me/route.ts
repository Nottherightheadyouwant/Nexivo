// Tells the admin page who is signed in.
import type { NextRequest } from "next/server";
import { adminConfig, getSession, json } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const cfg = adminConfig();
  if (cfg.missing.length) return json(503, { error: "not_configured", missing: cfg.missing });
  const session = getSession(req);
  if (!session) return json(401, { error: "signed_out" });
  return json(200, { login: session.login });
}

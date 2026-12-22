import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AuditCategory = {
  score: number | null;
};

type PageSpeedResponse = {
  lighthouseResult?: {
    finalUrl?: string;
    categories?: {
      performance?: AuditCategory;
      accessibility?: AuditCategory;
      seo?: AuditCategory;
      "best-practices"?: AuditCategory;
    };
    audits?: Record<string, { displayValue?: string; numericValue?: number }>;
  };
  error?: { message?: string };
};

function normalizeAndValidateUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    // Basic SSRF / invalid host rejection
    if (
      !host ||
      !host.includes(".") ||
      host === "localhost" ||
      host.endsWith(".local") ||
      /^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function toScore(category?: AuditCategory): number | null {
  if (typeof category?.score !== "number") return null;
  return Math.round(category.score * 100);
}

// Simple per-visitor limit so one person can't use up the shared PageSpeed quota.
// (Kept in memory per server instance: good enough to stop casual abuse.)
const hits = new Map<string, number[]>();
const LIMIT = 6;
const WINDOW_MS = 10 * 60 * 1000;

function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function GET(request: NextRequest) {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json(
      { error: "You've run a few audits already. Please wait a few minutes, or send us the URL on WhatsApp for a free manual check." },
      { status: 429 }
    );
  }

  const rawUrl = request.nextUrl.searchParams.get("url") ?? "";
  const strategy =
    request.nextUrl.searchParams.get("strategy") === "desktop"
      ? "desktop"
      : "mobile";

  const targetUrl = normalizeAndValidateUrl(rawUrl);
  if (!targetUrl) {
    return NextResponse.json(
      { error: "Enter a valid public website URL (e.g. example.com)." },
      { status: 400 }
    );
  }

  const endpoint = new URL(
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"
  );
  endpoint.searchParams.set("url", targetUrl);
  endpoint.searchParams.set("strategy", strategy);
  endpoint.searchParams.append("category", "performance");
  endpoint.searchParams.append("category", "accessibility");
  endpoint.searchParams.append("category", "seo");
  endpoint.searchParams.append("category", "best-practices");

  // VITE_PAGESPEED_API_KEY is the name the old site used on Vercel, so an existing key keeps working
  const apiKey = process.env.PAGESPEED_API_KEY || process.env.VITE_PAGESPEED_API_KEY;
  if (apiKey) {
    endpoint.searchParams.set("key", apiKey);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 28000);

  try {
    const res = await fetch(endpoint.toString(), {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    const data = (await res.json()) as PageSpeedResponse;

    if (!res.ok) {
      const rateLimited = res.status === 429;
      return NextResponse.json(
        {
          error: rateLimited
            ? "Google PageSpeed quota hit right now. Try again in a minute or send us the URL on WhatsApp for a free manual check."
            : data.error?.message ||
              "Could not audit this site right now. Make sure the URL is publicly reachable.",
        },
        { status: rateLimited ? 429 : 502 }
      );
    }

    const lr = data.lighthouseResult;
    const cats = lr?.categories;
    const audits = lr?.audits ?? {};

    return NextResponse.json({
      url: lr?.finalUrl ?? targetUrl,
      strategy,
      scores: {
        performance: toScore(cats?.performance),
        accessibility: toScore(cats?.accessibility),
        seo: toScore(cats?.seo),
        bestPractices: toScore(cats?.["best-practices"]),
      },
      metrics: {
        lcp: audits["largest-contentful-paint"]?.displayValue ?? "—",
        fcp: audits["first-contentful-paint"]?.displayValue ?? "—",
        cls: audits["cumulative-layout-shift"]?.displayValue ?? "—",
        tbt: audits["total-blocking-time"]?.displayValue ?? "—",
      },
    });
  } catch (err) {
    const aborted = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        error: aborted
          ? "The audit timed out. Slow sites often take longer — message us on WhatsApp and we'll review it directly."
          : "Unable to reach Google PageSpeed right now. Please try again shortly.",
      },
      { status: 504 }
    );
  } finally {
    clearTimeout(timeout);
  }
}

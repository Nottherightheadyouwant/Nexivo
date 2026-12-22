"use client";

import { ArrowUpRight, Gauge, Loader2, MessageCircle, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/motion/Reveal";

type AuditResult = {
  url: string;
  strategy: "mobile" | "desktop";
  scores: {
    performance: number | null;
    accessibility: number | null;
    seo: number | null;
    bestPractices: number | null;
  };
  metrics: {
    lcp: string;
    fcp: string;
    cls: string;
    tbt: string;
  };
};

function scoreColor(score: number | null): string {
  if (score === null) return "#888799";
  if (score >= 90) return "#5FDBAE";
  if (score >= 50) return "#3D5AFF";
  return "#FF6B4A";
}

function ScoreRing({ label, score }: { label: string; score: number | null }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const value = score ?? 0;
  const offset = circumference - (value / 100) * circumference;
  const color = scoreColor(score);

  return (
    <div className="flex flex-col items-center rounded-[18px] border border-line bg-bg/80 p-4">
      <div className="relative h-20 w-20">
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r={radius} fill="none" stroke="#252530" strokeWidth="6" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={score === null ? circumference : offset}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-display text-xl font-extrabold text-fg">
          {score === null ? "—" : <CountUp value={score} duration={650} />}
        </div>
      </div>
      <span className="mt-2 font-mono text-[11.5px] font-bold tracking-[0.07em] text-fg-muted uppercase">
        {label}
      </span>
    </div>
  );
}

export function AuditTool({ titleAs = "h2" }: { titleAs?: "h1" | "h2" } = {}) {
  const Title = titleAs;
  const [urlInput, setUrlInput] = useState("");
  const [strategy, setStrategy] = useState<"mobile" | "desktop">("mobile");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AuditResult | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    if (!cleaned) {
      setError("Paste a website URL to run the free PageSpeed check.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(
        `/api/audit?url=${encodeURIComponent(cleaned)}&strategy=${strategy}`
      );
      const data = (await res.json()) as AuditResult & { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not run the audit right now.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network issue while running the audit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fixWaUrl = buildWhatsAppUrl(
    result
      ? `Hi Studio Nexivo, I ran the free audit on ${result.url} (${result.strategy}): Performance ${result.scores.performance ?? "—"}, SEO ${result.scores.seo ?? "—"}. Can we improve it?`
      : "Hi Studio Nexivo, I'd like a free website speed & SEO audit for my site."
  );

  return (
    <section
      id="audit"
      aria-labelledby="audit-heading"
      className="relative overflow-x-clip border-t border-line bg-surface/60 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 md:px-8 lg:px-12">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-sky/40 bg-accent-sky/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-cobalt-text uppercase">
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            Free PageSpeed Audit
          </span>
          <Title
            id="audit-heading"
            className="mx-auto mt-4 max-w-[16ch] font-display text-[clamp(2.1rem,5vw,3.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
          >
            How fast is your{" "}
            <span className="text-accent">current site?</span>
          </Title>
          <p className="mx-auto mt-4 max-w-[52ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
            Drop your URL for a live Google PageSpeed snapshot — performance,
            accessibility, SEO, and Core Web Vitals.
          </p>
        </Reveal>

        <div className="mt-10 rounded-[26px] border border-line-strong bg-bg p-5 shadow-2xl md:p-7">
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="audit-url" className="sr-only">
              Website URL
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle"
                aria-hidden="true"
              />
              <input
                id="audit-url"
                type="url"
                inputMode="url"
                placeholder="yourbusiness.com"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="h-13 w-full rounded-full border border-line-strong bg-surface pl-11 pr-4 font-sans text-[15px] text-fg placeholder:text-fg-subtle focus:border-accent-sky focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2 sm:flex-nowrap">
              <select
                aria-label="Audit device strategy"
                value={strategy}
                onChange={(e) =>
                  setStrategy(e.target.value === "desktop" ? "desktop" : "mobile")
                }
                className="h-12 flex-1 rounded-full border border-line-strong bg-surface px-4 font-mono text-[12px] font-bold tracking-[0.06em] text-fg uppercase focus:border-accent-sky focus:outline-none sm:h-13 sm:flex-none"
              >
                <option value="mobile">Mobile</option>
                <option value="desktop">Desktop</option>
              </select>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-[52px] h-12 sm:flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase transition-colors hover:bg-fg disabled:cursor-wait disabled:opacity-75 sm:h-13 sm:flex-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Scanning
                  </>
                ) : (
                  <>
                    Run audit
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>

          {loading ? (
            <div className="mt-6 rounded-[18px] border border-line bg-surface/60 p-5 text-center">
              <p className="font-mono text-[12px] tracking-[0.06em] text-cobalt-text uppercase">
                Running live Google Lighthouse check ({strategy})…
              </p>
              <p className="mt-1 text-[13px] text-fg-muted">
                Usually takes 10–25 seconds depending on the site&apos;s speed.
              </p>
            </div>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[18px] border border-[#F28B82]/40 bg-[#F28B82]/10 p-5 sm:flex-row sm:items-center"
            >
              <p className="text-[14px] text-fg">{error}</p>
              <a
                href={fixWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "audit_fallback" })}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-fg px-4 py-2 font-mono text-[12px] font-bold tracking-[0.06em] text-bg uppercase"
              >
                Send URL on WhatsApp
              </a>
            </div>
          ) : null}

          {result ? (
            <div className="mt-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 font-mono text-[12px] tracking-[0.06em] text-fg-muted uppercase">
                <span className="truncate">{result.url}</span>
                <span className="rounded-full bg-surface px-3 py-1 text-accent">
                  {result.strategy} report
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <ScoreRing label="Performance" score={result.scores.performance} />
                <ScoreRing label="Accessibility" score={result.scores.accessibility} />
                <ScoreRing label="SEO" score={result.scores.seo} />
                <ScoreRing label="Best Practices" score={result.scores.bestPractices} />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "LCP", value: result.metrics.lcp },
                  { label: "FCP", value: result.metrics.fcp },
                  { label: "CLS", value: result.metrics.cls },
                  { label: "TBT", value: result.metrics.tbt },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[14px] border border-line bg-surface/80 px-4 py-3"
                  >
                    <p className="font-mono text-[11.5px] tracking-[0.07em] text-fg-subtle uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-fg tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start justify-between gap-4 rounded-[18px] border border-accent/45 bg-accent/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-lg font-extrabold text-fg">
                    Want a faster, higher-converting score?
                  </p>
                  <p className="text-[14px] text-fg-muted">
                    Speed optimisation starts at +₹1,500, redesigns from ₹7,000.
                  </p>
                </div>
                <a
                  href={fixWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { source: "audit_cta" })}
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-accent px-5 font-mono text-[12px] font-bold tracking-[0.07em] text-bg uppercase transition-colors hover:bg-fg"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Fix this with Nexivo
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

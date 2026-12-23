"use client";

import { ArrowUpRight, Gauge, Loader2, MessageCircle, Search, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { CountUp } from "@/components/ui/CountUp";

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
          {score === null ? "—" : <CountUp value={score} duration={500} />}
        </div>
      </div>
      <span className="mt-2 font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase">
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
      setError("Paste a website URL to run the free speed check.");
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
        setError(data.error || "Could not run the check right now.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network issue while running the check. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const sampleWaUrl = buildWhatsAppUrl(
    "Hi Studio Nexivo, I don't have a website yet. Could I get a free homepage sample?"
  );

  const fixWaUrl = buildWhatsAppUrl(
    result
      ? `Hi Studio Nexivo, I checked ${result.url} (${result.strategy}): Speed ${result.scores.performance ?? "—"}, Google SEO ${result.scores.seo ?? "—"}. Can you help make it faster and bring more calls?`
      : "Hi Studio Nexivo, I'd like help making my current website faster."
  );

  return (
    <section
      id="audit"
      aria-labelledby="audit-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-line bg-surface/60 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="precision-grid pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 md:px-8 lg:px-12">
        {/* PRIMARY: No website? Get a free homepage sample */}
        <div className="rounded-[26px] border-2 border-accent/60 bg-bg p-6 text-center shadow-[0_20px_60px_-25px_rgba(95,219,174,0.35)] md:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/12 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Free Homepage Sample
          </span>
          <Title
            id="audit-heading"
            className="mx-auto mt-4 max-w-[18ch] font-display text-[clamp(2rem,4.8vw,3.5rem)] font-extrabold leading-[1.0] tracking-[-0.04em] text-fg uppercase"
          >
            No website?{" "}
            <span className="text-accent">Get a free homepage sample.</span>
          </Title>
          <p className="mx-auto mt-4 max-w-[52ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
            Message us your business name and what you sell. We&apos;ll reply
            within 2 working hours and share a homepage preview before you
            commit — start later with just a ₹999 token.
          </p>

          <a
            href={sampleWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "free_sample_cta" })}
            className="mt-7 inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-accent px-8 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase transition-transform hover:scale-[1.02] hover:bg-fg active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Get free homepage sample on WhatsApp
          </a>
        </div>

        {/* SECONDARY: Already have a website? Free PageSpeed check */}
        <div className="mt-8 rounded-[26px] border border-line-strong bg-bg p-5 shadow-2xl md:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[12px] font-bold tracking-[0.08em] text-cobalt-text uppercase">
                <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                Already have a website? Free speed check
              </p>
              <p className="mt-1 text-[14px] text-fg-muted">
                See how fast your site opens on phones and how easy it is for
                customers to find on Google.
              </p>
            </div>
          </div>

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
                aria-label="Check device type"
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
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-fg/25 bg-surface-elevated px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-fg uppercase transition-colors hover:border-accent hover:bg-accent hover:text-bg disabled:cursor-wait disabled:opacity-75 sm:h-13 sm:flex-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Checking
                  </>
                ) : (
                  <>
                    Check speed
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>

          {loading ? (
            <div className="mt-6 rounded-[18px] border border-line bg-surface/60 p-5 text-center">
              <p className="font-mono text-[12px] tracking-[0.06em] text-cobalt-text uppercase">
                Checking your site speed ({strategy})…
              </p>
              <p className="mt-1 text-[13px] text-fg-muted">
                Usually takes 10–25 seconds.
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
                <ScoreRing label="Loading speed" score={result.scores.performance} />
                <ScoreRing label="Ease of use" score={result.scores.accessibility} />
                <ScoreRing label="Google SEO" score={result.scores.seo} />
                <ScoreRing label="Reliability" score={result.scores.bestPractices} />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 rounded-[18px] border border-accent/45 bg-accent/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-lg font-extrabold text-fg">
                    Want faster loading and more calls?
                  </p>
                  <p className="text-[14px] text-fg-muted">
                    Extra speed boost is +₹1,500. Full redesigns start at ₹9,999+
                    (list ₹14,999+).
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

"use client";

import Link from "next/link";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { FOUNDING_OFFER_BADGE, SITE, TESTIMONIALS } from "@/content";

export function Testimonials() {
  const hasGoogleRating = Boolean(SITE.proof.googleRating.trim());
  const hasGoogleReviewUrl = Boolean(SITE.contact.googleReviewUrl.trim());

  return (
    <section
      id="words"
      aria-labelledby="words-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-accent-sky py-20 text-fg md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-bg bg-accent px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase">
              Proof &amp; Client Words
            </span>
            <h2
              id="words-heading"
              className="mt-4 max-w-[16ch] font-display text-[clamp(2.1rem,5vw,3.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
            >
              Real builds.{" "}
              <span className="underline decoration-accent decoration-[5px] underline-offset-[6px]">
                Honest proof.
              </span>
            </h2>
          </div>

          <p className="max-w-[36ch] font-mono text-[12px] leading-[1.6] text-fg/90 uppercase">
            {FOUNDING_OFFER_BADGE}.
          </p>
        </div>

        {/* Proof summary strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] border-2 border-bg bg-bg p-5 text-fg shadow-[4px_4px_0_#5FDBAE]">
            <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
              Client projects
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold leading-none tracking-[-0.04em] tabular-nums">
              {SITE.proof.projectsLaunched}
            </p>
            <p className="mt-2 text-[13px] text-fg-muted">
              {SITE.proof.projectsNote}
            </p>
          </div>

          <div className="rounded-[20px] border-2 border-bg bg-bg p-5 text-fg shadow-[4px_4px_0_#FF6B4A]">
            <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-spark uppercase">
              Google reviews
            </p>
            {hasGoogleRating ? (
              <p className="mt-2 flex items-center gap-2 font-display text-3xl font-extrabold leading-none tabular-nums">
                <Star className="h-6 w-6 fill-spark text-spark" aria-hidden="true" />
                {SITE.proof.googleRating}
                {SITE.proof.googleReviewCount ? (
                  <span className="font-mono text-xs font-medium text-fg-muted">
                    ({SITE.proof.googleReviewCount})
                  </span>
                ) : null}
              </p>
            ) : (
              <p className="mt-2 font-display text-xl font-extrabold leading-[1.15] text-fg">
                Collecting founding reviews
              </p>
            )}
            {hasGoogleReviewUrl ? (
              <a
                href={SITE.contact.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-mono text-[12px] font-bold text-accent uppercase hover:underline"
              >
                Leave or view on Google
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-2 text-[13px] text-fg-muted">
                We are a new studio. Our first reviews are on the way.
              </p>
            )}
          </div>

          <div className="rounded-[20px] border-2 border-bg bg-fg p-5 text-bg shadow-[4px_4px_0_#070709]">
            <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-accent-sky uppercase">
              Founding client slots
            </p>
            <p className="mt-2 font-display text-2xl font-extrabold leading-[1.1] text-bg">
              First 5 clients only
            </p>
            <Link
              href="/pricing#estimate"
              className="mt-2.5 inline-flex items-center gap-1 font-mono text-[12px] font-bold text-accent-sky uppercase hover:underline"
            >
              Claim founding price
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Testimonials grid */}
        {TESTIMONIALS.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              className={`flex h-full flex-col justify-between rounded-[22px] border-2 border-bg p-5 sm:p-6 md:p-7 ${
                idx === 1
                  ? "bg-bg text-fg shadow-[5px_5px_0_#5FDBAE] sm:shadow-[8px_8px_0_#5FDBAE]"
                  : idx === 2
                    ? "bg-fg text-bg shadow-[5px_5px_0_#FF6B4A] sm:shadow-[8px_8px_0_#FF6B4A]"
                    : "bg-fg text-bg shadow-[5px_5px_0_#070709] sm:shadow-[8px_8px_0_#070709]"
              }`}
            >
              <div>
                <Quote className="h-7 w-7 text-accent" aria-hidden="true" />
                <blockquote className="mt-5 text-[16px] leading-[1.6] font-medium">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption
                className={`mt-6 border-t pt-4 font-mono text-[12px] tracking-[0.06em] uppercase ${
                  idx === 1
                    ? "border-line text-fg-subtle"
                    : "border-bg/15 text-bg/60"
                }`}
              >
                {item.author ? `${item.author} — ${item.context}` : "Client"}
              </figcaption>
            </figure>
          ))}
        </div>
        ) : (
          <div className="mt-8 rounded-[22px] border-2 border-dashed border-fg/50 p-6 md:mt-10 md:p-8">
            <Quote className="h-7 w-7 text-accent" aria-hidden="true" />
            <p className="mt-4 max-w-[40ch] font-display text-[22px] font-bold leading-[1.25]">
              Founding client reviews will appear here, word for word.
            </p>
            <p className="mt-2 max-w-[56ch] text-[15px] leading-[1.6]">
              We only publish feedback from real clients, with their permission. Until then, judge us by the work above.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

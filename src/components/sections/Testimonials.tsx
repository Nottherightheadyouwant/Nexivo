"use client";

import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  // Only real, client-approved quotes are shown. With none added in content.ts, the section stays hidden.
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section
      id="words"
      aria-labelledby="words-heading"
      className="relative overflow-x-clip bg-accent-sky py-20 text-fg md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-bg bg-accent px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase">
              09 / Client Words
            </span>
            <h2
              id="words-heading"
              className="mt-4 max-w-[15ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
            >
              Real feedback.{" "}
              <span className="underline decoration-accent decoration-[5px] underline-offset-[6px]">
                Word for word.
              </span>
            </h2>
          </Reveal>

          <p className="max-w-[34ch] font-mono text-[12px] leading-[1.6] text-fg/85 uppercase">
            Shared with permission from our clients.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const hasQuote = Boolean(item.quote.trim());
            return (
              <Reveal key={item.id} delay={idx * 0.08} className="h-full">
                <figure
                  className={`flex h-full flex-col justify-between rounded-[22px] border-2 border-bg p-5 sm:p-6 md:p-7 ${idx === 1
                    ? "bg-bg text-fg shadow-[5px_5px_0_#5FDBAE] sm:shadow-[8px_8px_0_#5FDBAE]"
                    : idx === 2
                      ? "bg-fg text-bg shadow-[5px_5px_0_#FF6B4A] sm:shadow-[8px_8px_0_#FF6B4A]"
                      : "bg-fg text-bg shadow-[5px_5px_0_#070709] sm:shadow-[8px_8px_0_#070709]"
                    }`}
                >
                  <div>
                    <Quote className="h-7 w-7 text-accent" aria-hidden="true" />
                    {hasQuote ? (
                      <blockquote className="mt-5 text-[16px] leading-[1.6] font-medium">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    ) : (
                      <div className="mt-5 space-y-2">
                        <p className="font-mono text-[12px] font-bold tracking-[0.07em] text-accent uppercase">
                          Client review 0{idx + 1}
                        </p>
                        <p
                          className={`text-[14px] leading-[1.55] ${idx === 1 ? "text-fg-muted" : "text-bg/70"
                            }`}
                        >
                          Reserved for verbatim quote #{idx + 1} from
                          studionexivo.com.
                        </p>
                      </div>
                    )}
                  </div>

                  <figcaption
                    className={`mt-6 border-t pt-4 font-mono text-[12px] tracking-[0.06em] uppercase ${idx === 1
                      ? "border-line text-fg-subtle"
                      : "border-bg/15 text-bg/60"
                      }`}
                  >
                    {item.author ? `${item.author} — ${item.context}` : "Verified client"}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

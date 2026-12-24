"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FOUNDERS } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

const MONOGRAMS = ["J", "S"] as const;

export function Founders() {
  return (
    <section
      id="founders"
      aria-labelledby="founders-heading"
      className="relative overflow-x-clip border-t border-line bg-bg py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
              The Founders
            </span>
            <h2
              id="founders-heading"
              className="mt-4 max-w-[14ch] font-display text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg uppercase"
            >
              No handoffs.{" "}
              <span className="text-cobalt-text">Work 1:1.</span>
            </h2>
          </Reveal>

          <Link
            href="/book"
            className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface px-5 py-2.5 font-mono text-[12px] font-bold tracking-[0.07em] text-fg uppercase transition-colors hover:border-accent hover:text-accent"
          >
            Book founder call
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2">
          {FOUNDERS.map((founder, idx) => {
            const isPrimary = idx === 0;
            return (
              <Reveal key={founder.name} delay={idx * 0.1}>
                <article
                  className={`group relative overflow-hidden rounded-[26px] border p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8 ${isPrimary
                    ? "border-accent/50 bg-surface"
                    : "border-accent-sky/40 bg-accent-navy/40"
                    }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[18px] border-2 font-display text-3xl font-extrabold tracking-[-0.06em] sm:h-24 sm:w-24 sm:rounded-[20px] sm:text-4xl md:h-28 md:w-28 md:text-5xl ${isPrimary
                        ? "border-bg bg-accent text-bg shadow-[4px_4px_0_#3D5AFF] sm:shadow-[6px_6px_0_#3D5AFF]"
                        : "border-bg bg-spark text-bg shadow-[4px_4px_0_#F5F2EB] sm:shadow-[6px_6px_0_#F5F2EB]"
                        }`}
                    >
                      {founder.image ? (
                        <Image
                          src={founder.image}
                          alt={founder.name}
                          fill
                          sizes="112px"
                          className={idx === 0 ? "object-cover" : "object-cover object-top"}
                        />
                      ) : (
                        <span aria-hidden="true">{MONOGRAMS[idx] ?? founder.name[0]}</span>
                      )}
                    </div>

                    <span className="rounded-full border border-fg/15 bg-bg/80 px-3 py-1 font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase">
                      1:1 Direct
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg uppercase md:text-4xl">
                    {founder.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[12px] font-bold tracking-[0.07em] text-fg uppercase">
                    {founder.locationHead}
                  </p>
                  <p
                    className={`mt-1.5 font-mono text-[12px] font-semibold tracking-[0.05em] uppercase ${isPrimary ? "text-accent" : "text-spark"
                      }`}
                  >
                    {founder.role}
                  </p>
                  <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-fg-muted">
                    {founder.note}
                  </p>
                  {founder.experienceNote ? (
                    <p className="mt-3 border-t border-line pt-3 text-[13px] leading-[1.55] text-fg-subtle">
                      {founder.experienceNote}
                    </p>
                  ) : null}
                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} on LinkedIn`}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-fg underline underline-offset-4 hover:text-accent"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

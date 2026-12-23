"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { FAQS } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-line bg-bg py-20 md:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-[960px] px-5 md:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-sky/40 bg-accent-sky/12 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-cobalt-text uppercase">
            FAQ / Quick Answers
          </span>
          <h2
            id="faq-heading"
            className="mx-auto mt-4 max-w-[16ch] font-display text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-fg uppercase"
          >
            Straight answers.{" "}
            <span className="text-accent">Zero fluff.</span>
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-line overflow-hidden rounded-[22px] border border-line-strong bg-surface md:mt-12">
          {FAQS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-btn-${idx}`}
                    onClick={() => setOpenIdx(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface-elevated md:px-7 md:py-6"
                  >
                    <span className="font-display text-[17px] font-bold leading-[1.25] tracking-[-0.015em] text-fg md:text-[19px]">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        open
                          ? "rotate-45 border-accent bg-accent text-bg"
                          : "border-line-strong bg-bg text-fg-muted"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  hidden={!open}
                  className="px-5 pb-6 text-[15px] leading-[1.68] text-fg-muted md:px-7"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight, Check, MapPin, MessageCircle, Search, Sparkles } from "lucide-react";
import type { JSX } from "react";

export type JourneyStepId = "talk" | "plan" | "design" | "build" | "launch" | "grow";

function TalkStage() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center gap-3 p-5 sm:p-7">
      {/* Founder chat bubble 1 */}
      <div
        data-live="float"
        className="max-w-[82%] self-start rounded-[18px] rounded-bl-[4px] border border-line-strong bg-bg px-4 py-3 shadow-xl"
      >
        <p className="font-mono text-[11.5px] tracking-[0.08em] text-accent uppercase">
          Jay · Founder
        </p>
        <p className="mt-1 text-[13px] font-medium text-fg sm:text-[14px]">
          Tell us what you sell and who needs to find you first.
        </p>
      </div>

      {/* Founder chat bubble 2 */}
      <div
        data-live="float-delay"
        className="max-w-[80%] self-end rounded-[18px] rounded-br-[4px] bg-accent px-4 py-3 text-bg shadow-xl"
      >
        <p className="font-mono text-[11.5px] font-bold tracking-[0.08em] text-bg/70 uppercase">
          Saurav · Growth
        </p>
        <p className="mt-1 text-[13px] font-semibold sm:text-[14px]">
          We&apos;ll map out search, ads, and launch goals on day one.
        </p>
      </div>

      {/* Voice / WhatsApp pulse chip */}
      <div className="mt-1 flex items-center justify-between gap-3 rounded-full border border-accent/40 bg-bg/90 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-[12px] tracking-[0.06em] text-fg uppercase">
            WhatsApp · +91 97244 70737
          </span>
        </div>
        <div className="flex items-center gap-1" aria-hidden="true">
          <span data-live="wave" className="h-3 w-1 rounded-full bg-accent" />
          <span data-live="wave" style={{ animationDelay: "0.2s" }} className="h-5 w-1 rounded-full bg-accent-sky" />
          <span data-live="wave" style={{ animationDelay: "0.4s" }} className="h-4 w-1 rounded-full bg-accent" />
          <span data-live="wave" style={{ animationDelay: "0.15s" }} className="h-2.5 w-1 rounded-full bg-fg/60" />
        </div>
      </div>
    </div>
  );
}

function PlanStage() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-5 sm:p-7">
      <div
        data-live="float"
        className="w-full max-w-[330px] -rotate-1 rounded-[18px] border-2 border-bg bg-fg p-4 text-bg shadow-[6px_6px_0_#5FDBAE] sm:-rotate-2 sm:rounded-[20px] sm:p-5 sm:shadow-[10px_10px_0_#5FDBAE]"
      >
        <div className="flex items-center justify-between border-b border-dashed border-bg/25 pb-3">
          <span className="font-mono text-[11.5px] font-bold tracking-[0.08em] uppercase">
            Nexivo Estimate Ticket
          </span>
          <span className="rounded-full bg-bg px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-accent uppercase tabular-nums">
            10–14 days
          </span>
        </div>

        <div className="mt-4 space-y-2.5 text-[13px] font-semibold">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" aria-hidden="true" />
              Starter Website
            </span>
            <span className="tabular-nums">₹7,000</span>
          </div>
          <div className="flex items-center justify-between text-bg/75">
            <span className="inline-flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-[3px] border border-bg/40" />
              CMS integration
            </span>
            <span className="tabular-nums">+₹2,000</span>
          </div>
          <div className="flex items-center justify-between text-bg/75">
            <span className="inline-flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-[3px] border border-bg/40" />
              Speed optimisation
            </span>
            <span className="tabular-nums">+₹1,500</span>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-dashed border-bg/25 pt-3">
          <span className="font-mono text-[11.5px] tracking-[0.08em] text-bg/65 uppercase">
            Scope locked
          </span>
          <span className="font-display text-2xl font-extrabold tracking-[-0.04em] tabular-nums">
            Clear date.
          </span>
        </div>
      </div>
    </div>
  );
}

function DesignStage() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between gap-4 p-5 sm:p-7">
      {/* Type specimen block */}
      <div className="flex items-start justify-between gap-3">
        <div
          data-live="float"
          className="rounded-[18px] border border-line-strong bg-bg px-5 py-3 shadow-xl"
        >
          <p className="font-display text-5xl font-extrabold leading-none tracking-[-0.06em] text-fg sm:text-6xl">
            Aa
          </p>
          <p className="mt-1 font-mono text-[11.5px] tracking-[0.08em] text-cobalt-text uppercase">
            Bold type direction
          </p>
        </div>

        {/* Swatch fan */}
        <div className="flex flex-col gap-2">
          <div className="flex gap-1.5">
            <span className="h-9 w-9 rounded-[10px] border border-fg/20 bg-bg" />
            <span className="h-9 w-9 rounded-[10px] bg-accent" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-9 w-9 rounded-[10px] bg-accent-sky" />
            <span className="h-9 w-9 rounded-[10px] bg-fg" />
          </div>
        </div>
      </div>

      {/* Layout wireframe card snapping into place */}
      <div
        data-live="float-delay"
        className="rounded-[16px] border border-accent/50 bg-accent-navy/45 p-4 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-bold tracking-[0.08em] text-cobalt-text uppercase">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Logo-matched system
          </span>
          <span className="rounded-full bg-fg px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-bg uppercase">
            1:1 review
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 h-8 rounded-[8px] bg-fg/85" />
          <div className="h-8 rounded-[8px] bg-accent" />
        </div>
      </div>
    </div>
  );
}

function BuildStage() {
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-3 p-5 sm:gap-5 sm:p-7">
      {/* Code block */}
      <div className="w-[56%] -rotate-2 rounded-[16px] border border-line-strong bg-[#0D0D0B] p-3.5 font-mono text-[11.5px] leading-[1.7] shadow-2xl sm:p-4 sm:text-[12px]">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="h-2 w-2 rounded-full bg-accent-sky" />
          <span className="h-2 w-2 rounded-full bg-fg/30" />
        </div>
        <p className="text-cobalt-text">&lt;Page speed=&quot;fast&quot;&gt;</p>
        <p className="pl-3 text-fg/85">&lt;MobileFirst /&gt;</p>
        <p className="pl-3 text-accent">&lt;SEO ready /&gt;</p>
        <p className="pl-3 text-fg/75">&lt;CMS optional /&gt;</p>
        <p className="text-cobalt-text">&lt;/Page&gt;</p>
      </div>

      {/* Live phone frame */}
      <div
        data-live="float"
        className="flex w-[40%] max-w-[140px] rotate-3 flex-col gap-2 rounded-[24px] border-2 border-accent bg-bg p-2.5 shadow-[0_20px_50px_-10px_rgba(95,219,174,0.45)]"
      >
        <div className="mx-auto h-1 w-8 rounded-full bg-line-strong" />
        <div className="h-12 rounded-[10px] bg-gradient-to-br from-accent to-accent-sky p-2">
          <div className="h-2 w-10 rounded-full bg-bg/70" />
          <div className="mt-1.5 h-2 w-6 rounded-full bg-bg/45" />
        </div>
        <div className="h-6 rounded-[7px] bg-surface-elevated" />
        <div className="h-7 rounded-full bg-fg text-center font-mono text-[9px] font-bold leading-7 text-bg uppercase">
          Tap CTA
        </div>
      </div>
    </div>
  );
}

function LaunchStage() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      {/* Concentric radar rings */}
      <span
        data-live="ping"
        aria-hidden="true"
        className="absolute h-28 w-28 rounded-full border-2 border-accent/65"
      />
      <span
        data-live="ping-delay"
        aria-hidden="true"
        className="absolute h-40 w-40 rounded-full border border-accent-sky/50"
      />

      {/* Center Go-Live pill */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-bg shadow-[0_0_40px_rgba(95,219,174,0.6)]">
          <ArrowUpRight className="h-8 w-8 stroke-[2.5]" aria-hidden="true" />
        </div>
        <span className="rounded-full bg-fg px-4 py-1.5 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase shadow-xl">
          Site is live
        </span>
      </div>

      {/* Corner stickers */}
      <span
        data-live="float"
        className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-bg px-3 py-1 font-mono text-[11.5px] font-bold text-cobalt-text uppercase"
      >
        <Search className="h-3 w-3" aria-hidden="true" />
        SEO Ready
      </span>
      <span
        data-live="float-delay"
        className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-bg px-3 py-1 font-mono text-[11.5px] font-bold text-accent uppercase"
      >
        <MapPin className="h-3 w-3" aria-hidden="true" />
        Maps Listed
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-accent px-3 py-1 font-mono text-[11.5px] font-bold text-bg uppercase">
        WhatsApp CTA
      </span>
    </div>
  );
}

function GrowStage() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-7">
      <div className="flex flex-wrap gap-2">
        {["SEO", "Google Ads", "Meta Ads", "Reels"].map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-line-strong bg-bg px-3 py-1 font-mono text-[11.5px] font-semibold tracking-[0.07em] text-fg-muted uppercase"
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Sequential rising bars anchored on a shared baseline */}
      <div className="pt-4">
        <div className="grid h-40 grid-cols-4 items-end gap-3 border-b border-line-strong pb-0">
          <div className="flex h-full items-end">
            <div
              data-live="grow-1"
              className="h-12 w-full rounded-t-[10px] border border-b-0 border-line-strong bg-surface-elevated will-change-transform"
            />
          </div>
          <div className="flex h-full items-end">
            <div
              data-live="grow-2"
              className="h-20 w-full rounded-t-[10px] border border-b-0 border-accent-sky/40 bg-accent-navy will-change-transform"
            />
          </div>
          <div className="flex h-full items-end">
            <div
              data-live="grow-3"
              className="h-28 w-full rounded-t-[10px] bg-accent/80 will-change-transform"
            />
          </div>
          <div className="flex h-full items-end">
            <div
              data-live="grow-4"
              className="h-40 w-full rounded-t-[10px] bg-gradient-to-t from-accent to-accent-sky shadow-[0_0_28px_rgba(95,219,174,0.35)] will-change-transform"
            />
          </div>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-3 text-center font-mono text-[9px] uppercase">
          <span className="text-fg-subtle">Base</span>
          <span className="text-fg-subtle">SEO</span>
          <span className="text-fg-subtle">Ads</span>
          <span className="font-bold text-cobalt-text">Scale</span>
        </div>
      </div>
    </div>
  );
}

const STAGE_MAP: Record<JourneyStepId, () => JSX.Element> = {
  talk: TalkStage,
  plan: PlanStage,
  design: DesignStage,
  build: BuildStage,
  launch: LaunchStage,
  grow: GrowStage,
};

export function JourneyVisual({
  id,
  active,
}: {
  id: JourneyStepId;
  active: boolean;
}) {
  const Stage = STAGE_MAP[id];
  return (
    <div
      className="j-stage h-full w-full"
      data-active={active ? "true" : "false"}
    >
      <Stage />
    </div>
  );
}

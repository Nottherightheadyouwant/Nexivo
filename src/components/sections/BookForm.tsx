"use client";

import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { submitWeb3Form } from "@/lib/web3forms";
import { trackEvent } from "@/lib/analytics";

const BUDGET_OPTIONS = ["Starter (₹7,000)", "₹7,000 – ₹12,500", "Custom / Growth"];
const TIMELINE_OPTIONS = ["10–14 days", "14–21 days", "Flexible"];

export function BookForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState("Business website");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const waUrl = buildWhatsAppUrl(
    [
      "Hi Studio Nexivo, I'd like to book a consultation:",
      name ? `• Name: ${name}` : "",
      `• Project: ${projectType}`,
      `• Budget: ${budget}`,
      `• Timeline: ${timeline}`,
      message ? `• Notes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setStatus({
        type: "error",
        text: "Please enter your name and WhatsApp number or email.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    const res = await submitWeb3Form({
      name: name.trim(),
      contact: contact.trim(),
      projectType,
      budget,
      timeline,
      message: message.trim() || "Consultation request",
      subject: `Consultation request — ${name.trim()} (${projectType})`,
      source: "Website consultation form",
      botcheck,
    });

    setSubmitting(false);

    if (res.ok) {
      trackEvent("form_submit", { source: "book" });
      setStatus({
        type: "success",
        text: "Consultation request received! Jay or Saurav will reach out directly.",
      });
      setName("");
      setContact("");
      setMessage("");
    } else {
      setStatus({ type: "error", text: res.error });
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[26px] border border-line-strong bg-surface p-6 shadow-2xl md:p-8"
    >
      <input
        type="checkbox"
        name="botcheck"
        checked={Boolean(botcheck)}
        onChange={(e) => setBotcheck(e.target.checked ? "1" : "")}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="book-name"
            className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
          >
            Your name
          </label>
          <input
            id="book-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="h-12 w-full rounded-[12px] border border-line-strong bg-bg px-4 text-[15px] text-fg placeholder:text-fg-subtle focus:border-accent-sky focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="book-contact"
            className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
          >
            WhatsApp or email
          </label>
          <input
            id="book-contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+91 ... or email"
            className="h-12 w-full rounded-[12px] border border-line-strong bg-bg px-4 text-[15px] text-fg placeholder:text-fg-subtle focus:border-accent-sky focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="book-type"
          className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
        >
          Project type
        </label>
        <select
          id="book-type"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className="h-12 w-full rounded-[12px] border border-line-strong bg-bg px-4 text-[15px] text-fg focus:border-accent-sky focus:outline-none"
        >
          <option>Business website</option>
          <option>E-commerce store</option>
          <option>Website redesign</option>
          <option>SEO &amp; Google Maps ranking</option>
          <option>Google &amp; Meta Ads</option>
          <option>Social media &amp; content</option>
        </select>
      </div>

      <div className="mt-5">
        <p className="mb-2 font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase">
          Budget range
        </p>
        <div className="flex flex-wrap gap-2">
          {BUDGET_OPTIONS.map((opt) => {
            const active = budget === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => setBudget(opt)}
                className={`rounded-full border px-4 py-2 font-mono text-[12px] font-bold tracking-[0.05em] uppercase transition-colors ${active
                  ? "border-accent bg-accent text-bg"
                  : "border-line-strong bg-bg text-fg-muted hover:border-fg/40 hover:text-fg"
                  }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase">
          Target timeline
        </p>
        <div className="flex flex-wrap gap-2">
          {TIMELINE_OPTIONS.map((opt) => {
            const active = timeline === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => setTimeline(opt)}
                className={`rounded-full border px-4 py-2 font-mono text-[12px] font-bold tracking-[0.05em] uppercase transition-colors ${active
                  ? "border-accent-sky bg-accent-sky text-fg"
                  : "border-line-strong bg-bg text-fg-muted hover:border-fg/40 hover:text-fg"
                  }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="book-notes"
          className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
        >
          Anything we should know? (optional)
        </label>
        <textarea
          id="book-notes"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Current website URL, goals, or preferred call time..."
          className="w-full rounded-[12px] border border-line-strong bg-bg p-4 text-[15px] text-fg placeholder:text-fg-subtle focus:border-accent-sky focus:outline-none"
        />
      </div>

      {status.type !== "idle" ? (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`mt-4 flex items-start gap-2.5 rounded-[12px] border p-3.5 text-[14px] ${status.type === "success"
            ? "border-accent/50 bg-accent/12 text-fg"
            : "border-[#F28B82]/40 bg-[#F28B82]/10 text-fg"
            }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          ) : null}
          <span>{status.text}</span>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[52px] h-13 sm:flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-bg uppercase transition-colors hover:bg-fg disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              Request consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "book_page" })}
          className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line-strong bg-bg px-6 font-mono text-[12px] font-bold tracking-[0.08em] text-fg uppercase transition-colors hover:border-accent hover:text-accent"
        >
          <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
          Book on WhatsApp
        </a>
      </div>
      <p className="mt-3 text-[13px] leading-[1.5] text-fg-subtle">
        We only use these details to reply to you. See our{" "}
        <a href="/privacy" className="underline underline-offset-4 hover:text-accent">Privacy Policy</a>.
      </p>
    </form>
  );
}

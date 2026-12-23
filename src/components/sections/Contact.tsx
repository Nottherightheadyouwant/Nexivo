"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { SITE } from "@/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { submitWeb3Form } from "@/lib/web3forms";
import { trackEvent } from "@/lib/analytics";

export function Contact({ titleAs = "h2" }: { titleAs?: "h1" | "h2" } = {}) {
  const Title = titleAs;
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState("Starter website (₹8,999)");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const waUrl = buildWhatsAppUrl(
    `Hi Studio Nexivo${name ? `, I'm ${name}` : ""}. I'd like to talk about: ${projectType}. ${message}`.trim()
  );

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setStatus({
        type: "error",
        text: "Please fill in your name, phone or email, and a quick line about your project.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    const res = await submitWeb3Form({
      name: name.trim(),
      contact: contact.trim(),
      projectType,
      message: message.trim(),
      subject: `New enquiry from ${name.trim()} — ${projectType}`,
      source: "Website contact form",
      botcheck,
    });

    setSubmitting(false);

    if (res.ok) {
      trackEvent("form_submit", { source: "contact" });
      setStatus({
        type: "success",
        text: "Message sent! Jay or Saurav will reply within 2 working hours.",
      });
      setName("");
      setContact("");
      setMessage("");
    } else {
      setStatus({ type: "error", text: res.error });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-line bg-bg py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-bold tracking-[0.08em] text-accent uppercase">
                Contact
              </span>
              <Title
                id="contact-heading"
                className="mt-4 font-display text-[clamp(1.95rem,6.5vw,2.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-fg uppercase lg:text-[clamp(2.1rem,3.1vw,2.95rem)]"
              >
                Let&apos;s build{" "}
                <span className="text-cobalt-text">something sharp.</span>
              </Title>
              <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-fg-muted md:text-[16px]">
                Talk directly with Jay or Saurav — call, WhatsApp, or send a
                short brief.{" "}
                <strong className="text-fg">{SITE.responsePromise}.</strong>
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {/* Primary WhatsApp CTA */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "contact" })}
                className="group flex items-center justify-between rounded-[18px] border border-accent/50 bg-accent/12 p-4 transition-colors hover:bg-accent hover:text-bg"
              >
                <div className="flex items-center gap-3.5">
                  <MessageCircle className="h-5 w-5 text-accent group-hover:text-bg" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[12px] tracking-[0.08em] text-fg-muted uppercase group-hover:text-bg/75">
                      WhatsApp (Fastest)
                    </p>
                    <p className="font-display text-lg font-bold tabular-nums">
                      {SITE.contact.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {/* Tap-to-call phone link */}
              <a
                href={SITE.contact.phoneHref}
                className="group flex items-center justify-between rounded-[18px] border border-line-strong bg-surface p-4 transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-3.5">
                  <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[12px] tracking-[0.08em] text-fg-subtle uppercase">
                      Tap to call
                    </p>
                    <p className="text-[15px] font-semibold text-fg tabular-nums">
                      {SITE.contact.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${SITE.contact.email}`}
                className="group flex items-center justify-between rounded-[18px] border border-line-strong bg-surface p-4 transition-colors hover:border-accent-sky"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="h-5 w-5 text-cobalt-text" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[12px] tracking-[0.08em] text-fg-subtle uppercase">
                      Email
                    </p>
                    <p className="break-all text-[14px] font-semibold text-fg sm:text-[15px]">
                      {SITE.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
              </a>

              <a
                href={SITE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[18px] border border-line-strong bg-surface p-4 transition-colors hover:border-accent-sky"
              >
                <div className="flex items-center gap-3.5">
                  <Instagram className="h-5 w-5 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[12px] tracking-[0.08em] text-fg-subtle uppercase">
                      Instagram
                    </p>
                    <p className="text-[15px] font-semibold text-fg">
                      {SITE.contact.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
              </a>

              {SITE.contact.googleBusinessUrl ? (
                <a
                  href={SITE.contact.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-[18px] border border-line-strong bg-surface p-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-3.5">
                    <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[12px] tracking-[0.08em] text-fg-subtle uppercase">
                        Google Business Profile
                      </p>
                      <p className="text-[15px] font-semibold text-fg">
                        View on Google Maps
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
                </a>
              ) : null}

              {SITE.contact.linkedinUrl ? (
                <a
                  href={SITE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-[18px] border border-line-strong bg-surface p-4 transition-colors hover:border-accent-sky"
                >
                  <div className="flex items-center gap-3.5">
                    <ArrowUpRight className="h-5 w-5 text-cobalt-text" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[12px] tracking-[0.08em] text-fg-subtle uppercase">
                        LinkedIn
                      </p>
                      <p className="text-[15px] font-semibold text-fg">
                        Studio Nexivo
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
                </a>
              ) : null}

              <div className="flex items-start gap-3.5 rounded-[18px] border border-line bg-surface/50 p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-fg-subtle" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[12px] tracking-[0.08em] text-fg-subtle uppercase">
                    Location
                  </p>
                  <p className="text-[15px] font-medium text-fg">
                    {SITE.location.streetAddress
                      ? `${SITE.location.streetAddress}, `
                      : ""}
                    {SITE.location.city}, {SITE.location.region}
                    {SITE.location.postalCode ? ` ${SITE.location.postalCode}` : ""},{" "}
                    {SITE.location.country}
                  </p>
                  <p className="mt-0.5 text-[13px] text-fg-muted">{SITE.remoteNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-[18px] border border-line bg-surface/50 p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[12px] tracking-[0.08em] text-fg-subtle uppercase">
                    Opening hours
                  </p>
                  <p className="text-[15px] font-medium text-fg">
                    {SITE.openingHours}
                  </p>
                  <p className="mt-0.5 text-[12px] text-accent">
                    {SITE.responsePromise}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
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
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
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
                    htmlFor="contact-reach"
                    className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
                  >
                    WhatsApp or email
                  </label>
                  <input
                    id="contact-reach"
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
                  htmlFor="contact-type"
                  className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
                >
                  What do you need?
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="h-12 w-full rounded-[12px] border border-line-strong bg-bg px-4 text-[15px] text-fg focus:border-accent-sky focus:outline-none"
                >
                  <option>Starter website (₹8,999)</option>
                  <option>Standard website (₹13,999)</option>
                  <option>Launch bundle (₹39,999)</option>
                  <option>Website redesign (₹9,999+)</option>
                  <option>E-commerce store (₹24,999)</option>
                  <option>Google Maps / SEO + Maps</option>
                  <option>Ads management (1 platform)</option>
                  <option>Social media &amp; content</option>
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[12px] font-bold tracking-[0.07em] text-fg-muted uppercase"
                >
                  Quick brief
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your business and what you want to launch..."
                  className="w-full rounded-[12px] border border-line-strong bg-bg p-4 text-[15px] text-fg placeholder:text-fg-subtle focus:border-accent-sky focus:outline-none"
                />
              </div>

              {status.type !== "idle" ? (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  className={`mt-4 flex items-start gap-2.5 rounded-[12px] border p-3.5 text-[14px] ${
                    status.type === "success"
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

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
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
                      Send message
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-center font-mono text-[12px] text-fg-subtle sm:text-left">
                {SITE.responsePromise} · {SITE.openingHours}
              </p>
              <p className="mt-3 text-[13px] leading-[1.5] text-fg-subtle">
        We only use these details to reply to you. See our{" "}
        <a href="/privacy" className="underline underline-offset-4 hover:text-accent">Privacy Policy</a>.
      </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

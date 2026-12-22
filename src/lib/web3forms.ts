import { SITE } from "@/content";

export type FormPayload = {
  name: string;
  contact: string;
  projectType: string;
  message: string;
  subject: string;
  budget?: string;
  timeline?: string;
  botcheck?: string;
  source?: string;
};

export type FormResult =
  | { ok: true }
  | { ok: false; missingKey?: boolean; error: string };

/**
 * Sends an enquiry to the founders.
 *
 * 1. Always saved to the same Google Sheet the old site used (Google Apps Script web app),
 *    so leads keep landing in one place after the redesign.
 * 2. Also emailed to studio.nexivo@gmail.com through Web3Forms (key in src/content.ts, or NEXT_PUBLIC_WEB3FORMS_KEY to override).
 */
export async function submitWeb3Form(payload: FormPayload): Promise<FormResult> {
  if (payload.botcheck) {
    return { ok: true };
  }

  const looksLikeEmail = payload.contact.includes("@");
  const details = [
    payload.budget ? `Budget: ${payload.budget}` : "",
    payload.timeline ? `Timeline: ${payload.timeline}` : "",
    payload.message,
  ]
    .filter(Boolean)
    .join(" | ");

  let saved = false;

  // 1. Google Sheet (same sheet and format as the old site)
  if (SITE.leadSheetUrl) {
    try {
      // no-cors: Apps Script answers with a redirect, so the response can't be read.
      await fetch(SITE.leadSheetUrl, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
          name: payload.name,
          email: looksLikeEmail ? payload.contact : "N/A",
          phone: looksLikeEmail ? "N/A" : payload.contact,
          service: payload.projectType,
          source: payload.source || "Nexivo Website Form",
          message: details.slice(0, 2000),
          website: "",
        }),
      });
      saved = true;
    } catch {
      saved = false;
    }
  }

  // 2. Email copy through Web3Forms
  const key = SITE.web3FormsKey;
  if (key) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: key,
          subject: payload.subject,
          from_name: `${SITE.name} Website`,
          name: payload.name,
          contact: payload.contact,
          // Lets "Reply" in Gmail go straight to the customer
          ...(looksLikeEmail ? { email: payload.contact, replyto: payload.contact } : {}),
          project_type: payload.projectType,
          ...(payload.budget ? { budget: payload.budget } : {}),
          ...(payload.timeline ? { timeline: payload.timeline } : {}),
          message: payload.message,
          botcheck: "",
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (res.ok && data.success) saved = true;
    } catch {
      // the Google Sheet copy still counts
    }
  }

  if (saved) return { ok: true };

  return {
    ok: false,
    missingKey: !SITE.leadSheetUrl && !key,
    error: "We couldn't send that right now. Please message us on WhatsApp instead, it reaches the founders directly.",
  };
}
